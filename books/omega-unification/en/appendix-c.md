# Appendix C An Explicit Constant for the Fixed Haar Window

Let $W$ be the fixed four-phase acceptance region of Chapter 2. Let $A_W(T)$ count its accepted positive zero ordinates through height $T$, with multiplicity. Section C.2 gives $|A_W(T)-cm(T)|<4.65T$ for every $T\ge1$, with $c=1/(4\pi^2)$ and $m(T)=T(\log(T/(2\pi))-1)$ (PROVED / CERT). [The two-clock experiment and film in Chapter 2](ch02-quaternion-clocks-and-haar-zeros.md) introduce the clocks used for the Haar-window count.

The directional Vaaler and flow-line Beurling estimates give $\limsup_{T\to\infty}|A_W(T)-cm(T)|/T<0.059273$ (sharpening $<0.060$ and proving the leading longitudinal error constant). The all-height constant applies to [partial summation in Chapter 12](ch12-shared-arithmetic-clock.md#rem-ou-ch12-windowed-rate) for every $H\ge1$. [#3533](https://github.com/the-omega-institute/trureturing-books/issues/3533#issuecomment-7254185013) · [#3645](https://github.com/the-omega-institute/trureturing-books/issues/3645#issuecomment-7256352925)

## C.1 The Landau Sum with a Sharp Height Cutoff {#the-landau-sum-with-a-sharp-height-cutoff}

Put $J_T(v)=\int_0^T e^{ivt}\,dt$. For $x>1$, let $q$ be the nearest prime power to $x$, with either choice allowed at a tie. For $T\ge2$,

$$
\left|\sum_{0<\gamma\le T}x^\rho+
 \frac{\Lambda(q)}{2\pi}J_T\bigl(\log(x/q)\bigr)\right|
\le 10^6\left[x\log^2(3xT)+\frac{\log(2T)}{\log x}\right],
$$

where $\rho=\beta+i\gamma$ is counted with multiplicity and $\Lambda$ is the von Mangoldt function. This estimate for the sum of powers holds unconditionally.

Set $\lambda=\log x$, $\sigma=1+1/\log(3x)$ and $s=\sigma+it$. The Hadamard product of the completed zeta function gives

$$
\sum_{\rho}\frac{\sigma-\beta}{(\sigma-\beta)^2+(t-\gamma)^2}
=\Re\left(\frac1s+\frac1{s-1}-\frac{\log\pi}{2}
 +\frac12\psi(s/2)+\frac{\zeta'}{\zeta}(s)\right).
$$

Multiply by $e^{i\lambda t}$, integrate over $[0,T]$, and rescale by $x^\sigma/\pi$. Each kernel on the left has whole-line Fourier integral $\pi e^{-(\sigma-\beta)\lambda}e^{i\lambda\gamma}$. Replace its finite integral by the whole-line value for $0<\gamma\le T$ and by zero otherwise. The explicit total-zero count gives at most $50\log(3+|u|)$ signed ordinates in a unit interval centered at $u$. For $|\gamma|\le2T$, the Poisson tail bounds each replacement error by $8/(1+|\gamma|)+8/(1+|\gamma-T|)$, including $\gamma=T$. Grouping by integer distances from the endpoints bounds their total by $1600\log(8T)(1+\log(4T))$. On $R<|\gamma|\le2R$, $R=2^{j+1}T$, there are at most $200R\log(4R)$ ordinates and each error is at most $8T/R^2$. These shells cost at most $1600(\log(8T)+\log2)$. The sum of both errors before rescaling is less than $10^5\log^2(2T)$. [Explicit count, Corollary 1.2](https://doi.org/10.1016/j.jnt.2021.06.032)

The real parts of the two pole terms decrease for $t\ge0$, and the real part of the digamma term increases. In the identity $\Re\psi(u+iv)-\psi(u)=\sum_{m\ge0}v^2/((m+u)((m+u)^2+v^2))$, split the sum at $\lceil T\rceil$ for $1/2\le u\le1$ and $0\le v\le T/2$. The variation is at most $5+\log(2T)$ and $|\psi(u)|<3$. Integration by parts bounds the integral of these terms and the constant term by $30(\log(3x)+\log(2T))/\lambda$ before rescaling.

Expanding $\Re(\zeta'/\zeta)$ gives, for each integer $n\ge2$, the two terms $J_T(\lambda\pm\log n)$ with coefficients $-\Lambda(n)(x/n)^\sigma/(2\pi)$. For all plus signs and for minus signs outside $[x/2,2x]$, use $|J_T(v)|\le2/|v|$ and sum with $\sum_{n\ge2}\log n/n^\sigma\le(\sigma-1)^{-2}+(\log2)/(\sigma-1)$. The latter bound follows by integrating $\log(t+1)t^{-\sigma}$ on $[n-1,n]$.

Retain the nearest prime power $q$ in $[x/2,2x]$. The $j$th closest remaining prime power lies at least $j/2$ from $x$. Here $|\log(x/n)|\ge|x-n|/(2x)$ and $(x/n)^\sigma\le4$, for a total of at most $32x\log(2x)(1+\log(2x+1))$. Since $|(x/q)^\sigma-1|\le8|\log(x/q)|$, replacing the retained coefficient by $-\Lambda(q)/(2\pi)$ adds at most $16\log(2x)$ to the error. Combining the estimates with $x^\sigma\le ex$ gives the sharp-cutoff bound. The uniform formula with a big-O remainder appears in (1.6) of the cited paper. The numerical constant above comes from the estimates in this section. [Ford, Soundararajan and Zaharescu, p. 4, (1.6)](https://arxiv.org/pdf/0805.2745#page=4) The same formula gives a bound uniform in the detector origins. Fix a prime $p$ and take every phase $\{\gamma\log p/(2\pi)\}$ for $0<\gamma\le T$, with multiplicity. For each fixed integer $m\ge1$, put $x=p^m$. By the [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis), the $m$th Fourier average is $\sum x^\rho/(\sqrt{x}\,N(T))$. The fixed-$x$ Landau sum has main term $-T\Lambda(x)/(2\pi)$, while $N(T)\sim T\log T/(2\pi)$. All nonconstant Fourier averages tend to zero, so Weyl’s criterion gives arc discrepancy $D_T\to0$. In the shutter experiment on waist routes with the same terminal spinor, each exposure-time distribution function evaluates rotated arcs for either the cyclic or the triangular shutter. Each time quantile differs from its uniform counterpart by at most $D_T$. For $0<e\le1/8$, expose the [one-turn and two-turn waist routes with equal terminal spinors after geodesic closure](https://github.com/the-omega-institute/trureturing-books/blob/f7eadafaf566c1717c8ab6ee21b38eecd0d61796/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4) at the same constant speed. The active segment of the first route has reading density greater than $0.4802$, and the two active segments of the second have densities greater than $1.0268$ and $0.2793$. The normalized prefix slope on each active segment is the reciprocal density, and it is zero on a plateau. The segments join continuously, giving global Lipschitz bounds $2.1$ and $3.6$. [Interval proof for the three densities](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7366617343) These bounds give a common-law error radius within $(2.1+3.6)D_T/2=2.85D_T$ of the uniform-exposure radius simultaneously for every pair of origins. Set $e_T=\arctan(\log2/T)$. The uniform-exposure radius tends to $1/8$, and so does the empirical radius. [Shutter quantile bound and measured phase discrepancy](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7367149219) There is also an unconditional convergence rate. Star discrepancy $D^*$ uses intervals anchored at zero, so every arc has discrepancy at most $2D^*$. For each fixed $p$, Fujii gives $D^*=O_p(\log\log T/\log T)$ unconditionally, and Hlawka gives $O_p(1/\log T)$ under RH. The uniform radius is $1/8-(1+\sqrt2)e^2/16+O(e^4)$. The empirical radius therefore differs from $1/8$ by the corresponding upper bound, uniformly in the installations. [Sources for the discrepancy bounds and expansion of the radius](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7367293468)

**A prime-power reading from two clicks at a shared phase.** Fix a window width $h>0$. Choose whether a record is active, with probability $\eta_h(t)>0$ that may vary with the width and clock reading. Conditional on activity, draw a nontrivial zero ordinate from both signs with probability proportional to its analytic multiplicity times $G_h(\gamma)=2(\cosh h-\cos(h\gamma))/(1+\gamma^2)$. An active record shares $V_t=(1-\cos(t\gamma))/2$ between its trials. Other records use $V=0$. The active fraction may be unknown. Expectations of $V_t$ below use this conditional distribution. Use the same route throughout each experiment. Conditional on the shared state, draw the co-mounted gate independently for each trial and draw a fresh Bernoulli outcome using its click probability. The direct and broken routes have conditional probabilities $a\pm bV$, with $a=5/9,b=2/9$. For the count $K$ in two trials, put $q_1=\mathbb E[K]/2$ and $q_2=\Pr(K=2)$. When $q_1\ne a$, either route gives

$$
S_h(t)=\frac{q_2-2a q_1+a^2}{b|q_1-a|}=\frac{\mathbb E V_t^2}{\mathbb E V_t}.
$$

The numerator is $b^2\eta_h(t)\mathbb E V_t^2$ and the denominator is $b^2\eta_h(t)\mathbb E V_t$. For example, equal active weights on $1/4,3/4$ give $(5/16)/(1/2)=5/8$ at every positive active fraction. [Conditional click probabilities on the two routes](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291281377)

`ARGUED` Write $\Delta_h(t)=\sum_\gamma G_h(\gamma)(1-\cos(t\gamma))$. The double-angle identity gives $S_h=1-\Delta_h(2t)/(4\Delta_h(t))$. The [classical RH theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) gives $\rho=1/2+i\gamma$ for every nontrivial zero. At $x=e^h$ each term in the Landau sum has the form $x^\rho=\sqrt x\,e^{ih\gamma}$. Taking real parts and applying partial summation to the Landau sum above and the zero count gives, for fixed $h$ and $C_0=1-\gamma_{\rm E}-\log(2\pi)$,

$$
\Delta_h(t)=t\cosh h\,(\log(1/t)+C_0)+t e^{-h/2}\Lambda(e^h)+O_h(t^2\log^3(2/t)).
$$

To bound the remainder, put $g_t(y)=(1-\cos(ty))/(1+y^2)$. After subtracting the continuous main terms, the positive zero count and the cosine-weighted count at fixed $e^h$ have cumulative errors $O(\log(2+y))$ and $O_h(\log^2(2+y))$, respectively. On $1\le y\le1/t$ one has $|g_t^\prime(y)|\ll t^2/y$, and above $1/t$ one has $|g_t^\prime(y)|\ll t/y^2+1/y^3$. Integrating these bounds against the cumulative errors gives $O_h(t^2\log^3(2/t))$ in total. Replacing the denominator by $y^2$ in the smooth integrals and extending them to zero costs $O_h(t^2)$. With $u=ty$, the integral of $(1-\cos u)/u^2$ is $\pi/2$ and its integral weighted by $\log u$ is $(1-\gamma_{\rm E})\pi/2$. [Fixed-frequency Landau formula](https://doi.org/10.1007/BF02418819)

Set $W_h(t)=\log2/(2S_h(t)-1)$. Substitution gives $W_h(t)=\log(1/t)+C_0+e^{-h/2}\Lambda(e^h)/\cosh h+o(1)$. Read two fixed widths $h,k$ at the same clock scale tending to zero. The limit of $W_h-W_k$ is the difference between their prime-power coefficients, even when their active fractions vary independently. A reference at $e^k=6$ has $\Lambda(6)=0$. With separate clocks satisfying $t_h/t_k\to c>0$, the limit acquires an additive $-\log c$. Here $q_1,q_2$ are population probabilities. An experiment must resolve the nonzero offset $|q_1-a|$. The local gain from an error in $S_h$ to an error in $W_h$ is $2\log2/(2S_h-1)^2$, asymptotic to $2\log^2(1/t)/\log2$ as $t\downarrow0$. [Landau asymptotics, a prime-side numerical check, and the error gain](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292490325)

When a prime-phase shutter selects the ordinates, ordinary and squared Fejér noise give the same leading clock shift. The ordinary kernel also gives a correction proportional to $\log\log T/\log T$. With the same clock readings, a half-period exposure can still distinguish oriented transport through the correlation of a tag with the real phase. For the two positively oriented waist routes, the registered analyzer and the specified editing budgets, the gap between population means exceeds $2.33\times10^{-10}$ after reporting error. [Oriented areas, shutter and error bounds](appendix-g-fixed-clock-shutters.md#ou-half-aperture-signed-zero-tags)

**Heat-phase examples for equal-time routes (`MODEL / ARGUED`, interval bounds `CERT`).** Use the equal-time waist routes whose angular pointers have inner product $47959/48841$. In the common bisector frame their fourth phases have offsets $-t$ and $+t$, with $t=4\arg((220+21i)/221)$. Using [@thm-ou-ch03-imported-rh], draw $\Gamma_1$ from the signed zero ordinates with weights $m_\gamma e^{-\gamma^2/H^2}$, where $m_\gamma$ is analytic multiplicity. Set $\Gamma_2=-\Gamma_1$ with probability $\alpha$ and otherwise draw $\Gamma_2$ independently from the same law. In the tagged preparation, add $(\log2+2/H)(\Gamma_2-\Gamma_1)$ to the fourth phase, along with independent normalized Fejér noise of degree $\lfloor\log_2(H)/2\rfloor$. [Equal-time routes and pointer separation](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

Independently of the route phase, choose the mounting axis uniformly from $\pm\pi/4$. Record its tag and two labeled triples of phases, one reading the route phase and the other the mounting axis. Identify records under common rotation and simultaneous conjugation. At most one of the six channels may fail arbitrarily, and every other channel has circular error at most $\eta$. The median of the nine cross-triple circular distances lies within $2\eta$ of the true folded angle. Each route fits one $\alpha$ for both mountings. Let $p_H(\eta)$ be the smallest tag-error budget per route that allows a common population law of the reports. Put $h=2\sqrt{\pi}\sum_\gamma m_\gamma e^{-\gamma^2/H^2}/H$ and use $\eta=\lambda/(4h^2)$.

Gaussian partial summation of the Landau sum at $x=2^m$ gives $b_m=(\log2)2^{-m/2}e^{-m^2}$. Set $\beta=h\alpha$. At the $+\pi/4$ mounting, multiply the difference of the routes' conditional folded cumulative distributions by $\pi h^2$. The result tends to $G_\beta(w)=-4\sum_{m\ge1}\sin(m\pi/4)\sin(mt)(b_m^2-\beta b_{2m})\sin(mw)/m$. Near the optimal fits in this example, $G_\beta$ has one positive peak and one negative trough. The fit minimizing their separation remains optimal up to $\lambda\approx5.5456981183\times10^{-5}$. The fit then changes with the budget so that the positive peak equals $\lambda$. If the negative trough has depth $D$, the remaining limiting tag cost is $(D-\lambda)/(2\pi)$. This branch is strictly convex and reaches zero at $\lambda\approx5.5457934040\times10^{-5}$. At the intermediate budget $\lambda=5.54575\times10^{-5}$, the limit of $h^2p_H(\lambda/(4h^2))$ lies between $1.3815\times10^{-10}$ and $1.3819\times10^{-10}$. [Population coupling derivation and rational interval check](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369842776)

**Quadrant readout with the setting label erased (`MODEL / ARGUED`, limiting coefficient bounds `CERT`).** In a second preparation, replace $2/H$ by $s/H$, choosing $s=2,\sqrt{4+2\log2}$ independently and uniformly and discarding the setting. The two routes fit the probabilities $k_\pm/h$ of opposite ordinates separately, with $0\le k_\pm\le h$. Independently reflect the phase by $x\mapsto\pi-x$ with probability $(1-q)/2$, where $0\le q\le1$. Fix the mount at $\pi/2$, take three readings of each phase and retain the same one-channel fault and honest-error budget. Subtract the circular median of the mount from that of the phase, add $\pi/2$ and record only the quadrant. Both routes use one reporting rule that may depend on the reflected phase and be calibrated to the two laws in advance, with access to neither route nor setting label. Circular medians bound the corrected phase displacement by $\delta=2\eta$. For the scaled difference of the effective phase densities $D=(\pi h^2/2)(f_+-f_-)$ and $\Phi'=D$, with $\delta<\pi/4$, the possible reported primitive levels at cut $c$ range from $\Phi(c-\delta)+\int_{c-\delta}^{c+\delta}\min(0,D(x))\,dx$ to $\Phi(c-\delta)+\int_{c-\delta}^{c+\delta}\max(0,D(x))\,dx$. The four cut intervals must intersect. To compute the error scale near complete orientation erasure, put $d_m(s)=(\log2)2^{-m/2}e^{-m^2s^2/4}$ and $e_m(k)=\frac12\sum_s(d_m(s)^2-kd_{2m}(s))\sin(mt)$. In the limit the clean semicircle balance is $\sum_{m\ {\rm odd}}e_m(k_*)/m=0$, with $k_*\approx6.146044$. The clean difference between the two kinds of cuts is $qG$, where $G=2\sum_{m\equiv2\pmod4}e_m(k_*)/m\approx1.4726115\times10^{-5}$. At $q=0$ the residual vertical-cut density is $W=\sum_m e_m(k_*)\sin(m\pi/2)\approx-5.5565104\times10^{-10}$, giving a leading displacement allowance of $\delta|W|$. Comparing separate fits still gives a common fit and a deterministic sign-based reporting rule at the first match. For sufficiently large $H$ and sufficiently small positive $q$, the least per-reading error is $\eta_H(q)=Cq+O(q^2+q/\log H)$, where $C=G/(2|W|)$ and $13251.22<C<13251.24$ in radians. For example, at $q=10^{-10}$ the leading limiting term is about $1.3251\times10^{-6}$ radians. For sufficiently large $H$, complete erasure at $q=0$ allows equality with zero error. Keeping only the second harmonic $q\sin(2x)$ gives a threshold of $\pi/12$ for every positive $q$. The residual odd harmonics change the scale near the erasure endpoint. The asymptotic formula leaves the effective ranges of finite height and positive $q$ unspecified. Frequency estimation also requires independent repetitions under fixed preparation and calibration. [Cut intervals, fit comparison and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7376584690)

<a id="ou-overlapping-prime-power-windows"></a>

**Error in two readings with overlapping frequency windows (manual derivation).** The two settings in [local prime-power recovery](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#ou-local-prime-power-recovery) use half-width $B=\log(9/8)$. Let $p_m(v)$ be the density of the mean of $m$ independent uniform variables on $[-1,1]$, for $m=4,6$. In the angular-frequency convention $\widehat h(u)=\int h(t)e^{-iut}\,dt$, convolution and Fourier inversion give
$F_m(v)=p_m(v)/p_m(0)$ and $K_m(t)=B\operatorname{sinc}^m(Bt/m)/(2\pi p_m(0))$, where $\operatorname{sinc}(x)=\sin(x)/x$ with value one at zero. The integral of $K_m$ is one and its transform is $F_m(u/B)$. For $c=c_L=\log8+B/4$ or $c=c_R=\log9-B/4$, use the even test $h_c=2K_m\cos(ct)$. Its transform is $F_m((u-c)/B)$ at positive frequencies, with even extension to negative frequencies. The positive windows have union $[\log8-3B/4,\log9+3B/4]$. The inequalities $8^7>7^4\,9^3$ and $10^4\,8^3>9^7$ place its endpoints between $\log7$ and $\log8$, and between $\log9$ and $\log10$, respectively.

The [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) writes each nontrivial zero as $1/2+i\gamma$. Sum over the ordinates of both signs with multiplicity. Put $A(h)=h(i/2)+h(-i/2)+(2\pi)^{-1}\int_{\mathbb R}h(t)[\Re(\Gamma'/\Gamma)(1/4+it/2)-\log\pi]\,dt$. The explicit formula gives the two readings $Y_c=\pi[A(h_c)-\sum_\gamma h_c(\gamma)]$ as $\sum_{n\ge2}\Lambda(n)n^{-1/2}F_m((\log n-c)/B)$. The tests are entire and decay as $O((1+|\Re t|)^{-m})$ on every fixed horizontal strip. [Guinand–Weil explicit formula, Proposition 5](https://doi.org/10.1007/s00209-021-02820-9)

Apply inclusion and exclusion to the simplex $\sum_jx_j\le m(1+v)/2$ in the cube $[0,1]^m$ and differentiate to get
$p_m(v)=\frac{m}{2(m-1)!}\sum_{k=0}^m(-1)^k\binom mk[m(1+v)/2-k]_+^{m-1}$. Thus $p_4(0)=4/3$ and $p_6(0)=33/20$. Write $a=F_m(1/4)$ and $b=F_m(3/4)$. The fourth and sixth powers give $(a,b)=(23/32,1/32)$ and $(6719/11264,81/22528)$, respectively. The labelled readout matrix has rows $(a,b)$ and $(b,a)$. Its forward and inverse norms in the maximum norm are $a+b$ and $G_m=1/(a-b)$. Opposite errors in the two readings attain the inverse bound.

Take an integer $H\ge2$. Cover the two-sided shell $2^jH<|\gamma|\le2^{j+1}H$ by $2\cdot2^jH$ unit intervals. Use the count $50\log(3+|u|)$ from this section, the bound $\pi|h_c(t)|\le B(m/B)^m/[p_m(0)|t|^m]$, and $\log(3+2^{j+1}H)\le\log(3+2H)+j\log2$. Omitting $|\gamma|>H$ changes each reading by at most $D_m(H)=\frac{100m^m}{p_m(0)(BH)^{m-1}}\left[\frac{\log(3+2H)}{1-r}+\frac{r\log2}{(1-r)^2}\right]$, where $r=2^{1-m}$.

An additional absolute error of at most $\eta$ per reading scaled by $\pi$ gives a weight error of at most $G_m[\eta+D_m(H)]$ in the maximum norm. When $G_4D_4>G_6D_6$, these bounds cross at $\eta_*=(G_4D_4-G_6D_6)/(G_6-G_4)$. The sixth power gives the tighter bound below the crossover, and the fourth power above it. At $H=4096$, $D_4\approx0.001780319$, $D_6\approx0.000001009$, and $0.01115<\eta_*<0.01116$.

**Controlling the tail by the mass outside the gate.** Put $\delta=B/16$, $g(t)=3\delta\operatorname{sinc}^4(\delta t/4)/(8\pi)$, and $W_H(t)=\int_{-H/2}^{H/2}g(t-s)\,ds$. The even density $g$ is nonnegative and integrates to one. Apply the same explicit formula to $h_cW_H$, updating both the pole and gamma terms. The spectrum is the convolution of the transform of $h_c$ with $\widehat W_H/(2\pi)$, where $\widehat W_H(v)=2\sin(Hv/2)F_4(v/\delta)/v$ extends continuously to zero. The positive windows now have union $[\log8-13B/16,\log9+13B/16]\subset(\log7,\log10)$, so the two readings still isolate the prime-power masses at $8$ and $9$. The inclusive height cutoff $H$ gives a tail bound $\lambda_HD_m(H)$ per reading, where $\lambda_H=(1-J_0)/2$ and $J_0=W_H(0)$. For $|t|>H$, the interval that defines $W_H(t)$ lies beyond one end of the gate, so it contains at most half the mass outside the gate. Integrating with $\sin^4\le1$ gives $\lambda_H<\min\{1/2,256/[\pi(\delta H)^3]\}$. The fourth and sixth powers thus give tail bounds of orders $O(H^{-6}\log H)$ and $O(H^{-8}\log H)$, respectively.

The calibration matrix is still symmetric, with rows $(a_H,b_H)$ and $(b_H,a_H)$. Set $J_2=-2g'(H/2)$ and $J_4=2g'''(H/2)$. At $v=1/4,3/4$ the entries are $\sum_{0\le 2k<m}F_m^{(2k)}(v)J_{2k}/((2k)!B^{2k})$. Expand the convolution on a single spline piece and use Fourier inversion for the even moments. For $H\ge4096$, both entries are positive and the relative change of their gap from $a-b$ is less than $1/101$. To check this, use $x=\delta H/8\ge32/9$ in $1-J_0\le1/(\pi x^3)$ and bound the explicit derivatives of $g$ term by term for $J_2,J_4$. The forward gain in the maximum norm is $a_H+b_H$ and the inverse gain is $G_{m,H}=1/(a_H-b_H)\le1.01G_m$. Opposite errors attain the inverse gain. The labelled readings identify both weights, and erasing the labels identifies their unordered pair.

With the same per-reading error $\eta$, compare the two kernels using $G_{m,H}(\eta+\lambda_HD_m)$. At $H=4096$, $\lambda_H\approx0.00142912$ and the fourth- and sixth-power inverse gains are about $1.45871$ and $1.69144$. The bounds on the weight error due to truncation alone are about $3.71138\times10^{-6}$ and $2.43885\times10^{-9}$, respectively. The two bounds cross at $\eta\approx1.59368\times10^{-5}$, with the sixth power giving the tighter guarantee below it and the fourth power above it.

<a id="ou-prime-two-short-arc-calibration"></a>

**Calibrating short arcs at the prime 2 (derivation and interval certificate).** Fix the variance of the [two-sided Gaussian prime-power trace](ch03-s04-s04-prime-frequency-clock-filters.md) at $v=192^{-2}$ and center the window at $\log2$. The two positive durations have known sum $S=1/32$. Put $d=|a-b|$, and let $\beta=(1-c)/2$ be the probability of opposite signs in the unbiased spin preparation. Shift the same trace by the direct and broken increments and write $D(t)$ for the difference of their expectations. The difference of the increment laws is $\beta(U_S-U_d)$, where $U_r$ puts equal weight at $\pm r$. Divide by the peak height $H=(\log2)/\sqrt{4\pi v}$ of the prime 2 and read $M_0=D(\log2)/H$ and $M_2=[vD''(\log2)+D(\log2)]/H$. Consider first the positive peak at the prime 2 alone. Put $y=d^2/v$ and $Y=S^2/v=36$. At displacement $d$ the Gaussian contributes the factor $e^{-y/2}$, and applying $v\partial_t^2+1$ gives $ye^{-y/2}$. For $\beta>0$ the common preparation probability cancels in the ratio of the second reading to the first, giving

$$
Q_0(y)=Y-\frac{Y-y}{1-e^{-(Y-y)/2}}.
$$

The slope lies between $1/2$ and $1$, so this ratio determines $y$. Adding all other prime powers and negative images changes the slope by less than $10^{-760}$ throughout $0\le y<36$. Once $d$ is known, substitution into the peak reading recovers $\beta$ and the unordered pair of durations. The preparation with equal signs on every trial has $\beta=0$ and gives two zero readings. The slope controls the error in recovering $y$ from the ratio. Errors on the instrument readings also depend on the denominator $|M_0|$, which tends to zero if the probability of opposite signs or the duration of one leg tends to zero. [Full prime-power curvature bound, degenerate preparations and numerical inversion](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7284548887)

An instrument reporting ordinary smoothed values can instead measure the signed difference at $\log2$ and one window width to its right, at $\log2+\sqrt v$. Call the normalized readings $m_0,m_1$. A single fixed center returns the unknown probability $\beta$ times a continuous function, so a change of $\beta$ can compensate for a change in the split. Two centers suffice. For $\beta>0$, the ratio $2(e^{1/2}m_1-m_0)/m_0$ is strictly increasing throughout $0\le y<36$, and recovering $y$ from this ratio has gain below $3.00001$. For example, $y=1,\beta=1/2$ and $y=2,\beta\approx0.82436$ can give exactly the same peak reading, while their normalized readings one width to the right differ by about $0.11682$.

If the total duration is known only to be at most $1/32$, there is one more unknown. Move one window width to the right again. The three ordinary readings now suffice. Set $y=(a-b)^2/v$ and $Y=(a+b)^2/v$. On the squared-displacement axis the preparation is represented by $\beta(\delta_Y-\delta_y)$. The difference of two preparations agreeing at the three centers has at most four support points, zero total mass and three zero readings. For the isolated peak at the prime 2, the four columns of values reduce to $1,x,x^2,\exp[(\operatorname{arcosh}x)^2/2]$ using $x=\cosh\sqrt z$ for a generic squared displacement $z$. The last function has strictly positive third derivative. With all the other prime powers included, the Wronskians of the successive initial sets of columns stay positive on the whole interval. The evaluation matrix at four distinct positions is therefore invertible. The difference measure vanishes, so the three centers determine the unordered legs and the probability of opposite signs for $\beta>0$. For $(y,Y,\beta)=(1,9,1/2)$ one can find another preparation with $Y=16$ which agrees exactly at the first two centers, while the normalized third readings differ by more than $0.0848$. [Four-point invertibility, the minimum number of centers and a two-center ambiguity](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7284729743)

Two fixed scalar window readings depend continuously on the three parameters $(y,Y,\beta)$ on an open set. If the pair were injective, adjoining a constant zero would give a continuous injection from that open set into $\mathbb R^3$ with image in a plane, contradicting invariance of domain. Three exact ordinary readings therefore attain the lower bound. The [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) lets the Guinand–Weil explicit formula express the same smoothed readings through real-ordinate phases and the pole and gamma terms. The inversion uses the stated preparation law.


<a id="ou-prime-reversed-clock-scans"></a>

**Canceling first-order clock drift by reversing a scan (`MODEL / ARGUED / CERT`).** If the window centers drift with time, the order of the same six readings can change which preparations the observer can distinguish. Set $h=1/1024$ and assign masses $1/6$ and $1/6\pm d_j$ at $\pm jh$ ($j=1,2,3$) in the two preparations, where $d=(5,-4,1)/60$. They have the same absolute displacement law and signed mean. Convolve the difference from the fair preparation with $\sum_{m\ge2}\Lambda(m)m^{-1/2}\delta_{\log m}$ and the unit-height kernel $(1-u^2/w^2)_+^6$ of half-width $w=1/16$. For bin $i$, subtract the window at $\log(5/2)+ih+\delta_t$ from the one at $\log2+ih+\delta_t$ and divide by $(\log2)/\sqrt2$. The fair reference and both windows share the offset $\delta_t=\delta+\beta t$ for each reading, with $|\beta|\le h/2$ and six ticks $t=-5,-3,-1,1,3,5$. Each scan subtracts the first bin from the third, and the instrument reports the average of the two scans.

If both scans use order $(1,2,3)$, the slope $\beta=-h/2$ makes the three effective centers coincide within each scan, so the preparations can give the same exact report. Reversing the second scan to $(3,2,1)$ places the two ticks of each bin symmetrically about the midpoint, making their average even in $\beta$. Within the radius below, the bright window contains only the prime power $2$ and the dark window contains no integer address. Write $x=\delta/h$, $b=\beta/h$, and $f(u)=\sum_j d_j[(1-(u-j)^2/64^2)^6-(1-(u+j)^2/64^2)^6]$. The signal is $[f(x+3+b)+f(x+3-b)-f(x+1+5b)-f(x+1-5b)]/2$. Moments zero through four of the preparation difference vanish, leaving a polynomial of degree seven and a strictly positive signal at zero misalignment. The construction uses Stepanov's step of arranging low-order vanishing and checking nondegeneracy. [Fixed guide, §3.1](https://github.com/the-omega-institute/riemann-hypothesis-book/blob/7fe3e8cd6906a12c5dc4158d5c8e7842cc2cda0c/books/riemann-hypothesis/zh/ch03-differentiating-integers.md#sec-ch03-stepanov)

After reference subtraction, the normalized error $e$ of each scan satisfies $e^\top\operatorname{diag}(9,15/4,2/3)e\le10^{-28}$, and errors may be correlated across scans. The dual norm gives a maximum absolute error of $10^{-14}\sqrt{29/18}$ for the averaged report. The [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) makes the zero terms of the positive-delay explicit formula real-frequency phases. Including every ordinate $|\gamma|\le2^{18}$ leaves a combined report error below $1.1\times10^{-19}$ from the spectral tail and the analytic background approximation. Rational polynomial bounds give strictly disjoint report sets for $|\delta|\le0.012956711486$. Increasing the radius by $10^{-12}$ lets the two reports share a midpoint at zero slope. This grid bound uses the stated preparations and error model. Mapping geometric routes to these delay laws and verifying the actual catalogue and instrument errors require independent calibration. [Rational certificate and tail estimate](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7296617550)
<a id="ou-prime-sarc-weak-ruler"></a>

**Weak ruler readings through a prime window (manual derivation).** On the radius-$1/4$ Taiji S arc, let $s\in[-\pi/4,\pi/4]$ be signed arclength from the join $J$. In a common tangent frame, take an oriented ruler $v_\theta=(\cos\theta,-\sin\theta)$ from a nonempty closed interval $I\subset(0,\pi/2)$. Write $p_\theta(s)=v_\theta\cdot(\gamma(s)-J)$. Feed $bp_\theta(s)$ to the main text's smoothed prime score $R_Q$. The input lies in $[-2,2]$ for $0<b\le4$. Take $Q\ge4096$, including $Q=\infty$. The report is $(T(s)/4,\lambda R_Q(bp_\theta(s)))$ for $\lambda>0$. Take the larger of the Euclidean tangent difference and the absolute score difference. Let $G_Q(\lambda)$ be the infimum of this distance divided by $|s-t|$ for distinct signed arclengths, with an independently admissible angle for each candidate. [Angular bounds for the Taiji S-arc ruler](https://github.com/the-omega-institute/trureturing-books/blob/fb133afb1b4be34db2375829d30cd41afaf5649b/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)

For $u\ge0$, put $m(u)=\min_{\theta\in I}p_\theta(u)$. This minimum exists, is $1$-Lipschitz, is at most $u$, and has a positive linear lower bound from the angular calibration. Reflection preserves the tangent and reverses position. At each reflected pair use the same angle to attain $m(u)$, and set
$$
M_Q=\inf_{0<u\le\pi/4}\frac{R_Q(bm(u))-R_Q(-bm(u))}{2u}.
$$
The main text bounds the secant slopes by $[c,3c]$. Put $K=3cb$ and $k=2/\pi$. Then
$$
\frac{\lambda M_Q}{1+\lambda K/k}\le G_Q(\lambda)\le\lambda M_Q.
$$
The reflected pairs give the upper bound. For an opposite-arm pair with magnitudes $u,v$, set $w=(u+v)/2$ and $d=|u-v|/(u+v)$. By monotonicity the ruler gap is smallest when the candidates use $m(u)$ and $-m(v)$. Each anchored score increment is $K$-Lipschitz. Moving both arguments to $w$ changes their sum by at most $K|u-v|$. After division by arclength separation, the ruler term is at least $\lambda(M_Q-Kd)$ and the tangent chord at least $kd$. Their maximum gives the lower bound. On the same arm, the tangent alone guarantees at least $k$. Since $M_Q\le K$, this also gives the required lower bound. Thus $G_Q(\lambda)/\lambda$ tends to $M_Q$ as $\lambda$ decreases to zero.

Write $\beta_Q=\sup_{[-2,2]}|R_Q'-R_\infty'|$. The spectral tail estimate in the main text gives $\beta_Q=O(Q^{-2}\log Q)$. It changes the reflected secant infimum by at most $b\beta_Q$. When $\lambda K\le k$, opposite-arm pairs already give an infimum at most $k$, and the same-arm tangent bound suffices. Every opposite-arm pair differs in its inputs by at most $b|s-t|$, giving $|G_Q(\lambda)-G_\infty(\lambda)|\le\lambda b\beta_Q$. For example, the monotone control $R(x)=x+x^3/6$ has whole-window mean slope $5/3$. With $b=1$ and an exactly balanced ruler, secants approaching the join have limiting slope $1$ and determine $M=2/\sqrt{\pi^2+4}$. Classical RH supplies the actual critical-line zeros in the arithmetic expression for $R_Q$. The instrument model specifies the conversion from position to lag. [Full derivation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7297273860)

<a id="ou-unequal-fold-clock-minimax"></a>

**Unequal legs and inverse error (manual derivation).** Let $a,b$ be the short leg angles of the [equal-clock right fold](ch03-s04-s09-zero-readouts-and-prime-smoothing.md). Fix $w=\cos a\cos b\in(0,1)$ and dimensionless total clock time $\tau=-\log w$. The absolute difference between the leg times is $\delta=|\log\cos a-\log\cos b|\in[0,\tau]$. The endpoint $\tau$ represents a collapsed leg. Write $p,r=\cos(a/2),\sin(a/2)$ and $q,s=\cos(b/2),\sin(b/2)$. Take the pivot $i$, with endpoint lifts $z=p-rj$, $e=q+sk$ and base endpoints $A=H_i(z)$, $C=H_i(e)$. The direct route ends at $(1-CA)z/\sqrt{2(1+w)}$ and the fold ends at $e$. Using $Az=zi$ and $\bar e C=i\bar e$ gives $\bar e(1-CA)z=2(pq-rs i)$. The magnitude of the relative phase therefore has tangent $rs/(pq)$ and changes sign for the reflected fold. Both routes use the same initial lift.

Write $C_0=\operatorname{sech}(\tau/2)$. In the registered frame, the two fold orientations give contrasts
$$
X(\delta)=\frac{\cos a+\cos b}{1+w}=C_0\cosh(\delta/2),
\qquad Y_\pm(\delta)=\pm\sqrt{1-X(\delta)^2}.
$$
Inverting $X$ gives $\delta$ and the unordered leg times $(\tau\pm\delta)/2$. The sign of the sine identifies the orientation of a nondegenerate fold. A fold agrees with the direct reference $(1,0)$ only at $\delta=\tau$.

Use the main text's smoothed prime score $F_Q(\delta)=R_Q(X(\delta))$ with full-spectrum normalization and common secant bounds $[c,3c]$ for $Q\ge4096$, including $Q=\infty$. Given absolute reporting error at most $\epsilon$, the minimax error $E_Q(\epsilon)$ for estimating $\delta$ is half the largest separation of two candidates that can give the same report. Equivalently, take the largest $h$ for which some pair with $0\le t\le t+h\le\tau$ satisfies $F_Q(t+h)-F_Q(t)\le2\epsilon$, and divide it by two. The midpoint of the compatible parameter interval gives the upper bound. The midpoint of the two scores gives the lower witness.

For fixed $\tau>0$ and sufficiently small $\epsilon$, a farthest compatible pair starts at the equal split $\delta=0$. The two squared sinc windows bound $R_Q''$ uniformly in $Q$, because the second derivative series has a tail controlled by $|\gamma|^{-2}$. Thus $F_Q''(0)=C_0 R_Q'(C_0)/4>0$, and $F_Q$ is strictly convex on a common neighborhood of zero. For a short interval starting in the first half of that neighborhood, convexity places the smallest gap at the equal split. For intervals starting farther away, $F_Q'\ge c X'$ has a common positive lower bound. An interval of small length there gives a first-order score gap, whereas the interval starting at the equal split gives a second-order gap. Using $F_Q(h)-F_Q(0)=C_0 R_Q'(C_0)h^2/8+O_\tau(h^4)$ yields
$$
E_Q(\epsilon)=2\sqrt{\frac{\epsilon}{C_0 R_Q'(C_0)}}+O_\tau(\epsilon^{3/2}).
$$
This holds uniformly for $Q\ge4096$. The square-root amplification occurs in inversion. The forward reading has vanishing first derivative at the equal split.

For $Q\ge2^{20}$ the whole function $F_Q$ is strictly convex. Write $d_{\rm win}=6g$ for the inner tent width and $\rho_Q=1-Y/Q$. On $0\le x\le1$ the prime term is affine. The second derivative of the background is bounded using the inner tent's second derivative measure, whose total variation is $4/d_{\rm win}^2$, and the main text's $|B|\le2$. For the spectral tail, differentiate twice and sum by parts using the count of positive and negative zeros. This gives
$$
\frac{\sup_{[0,1]}|R_Q''|}{c}
\le \frac{16g}{A_2}+\frac{128(\log Q+1)}{g A_2\,\rho_Q^2 Q}<1.
$$
Using $0.0253<g<0.02535$, $A_2>0.49$, $Y<73$, and $\log(2^{20})+1<14.87$ gives a bound below $0.975$ at $Q=2^{20}$. The second term decreases with $Q$. Since $(X')^2/X''=(X^2-C_0^2)/X<1$, the bound together with $R_Q'\ge c$ yields strict convexity. A farthest compatible pair starts at the equal split for every $\epsilon\ge0$, so
$$
E_Q(\epsilon)=\operatorname{arcosh}\left(
\frac{R_Q^{-1}(\min\{R_Q(1),R_Q(C_0)+2\epsilon\})}{C_0}
\right).
$$
Take the inverse on the scores corresponding to $[C_0,1]$. The frozen classical RH theorem supplies actual critical-line zeros for the prime window. The sphere, horizontal lifts and conversion from the position contrast to lag are specified by the instrument model. [Convexity bound and full derivation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7297799161)

<a id="ou-unequal-fold-clock-uncertainty"></a>

**Uncertainty in both clock and prime score (manual derivation).** Keep the unequal-leg model and let the total time $t$ range over $[a,b]$, with $0\le a\le b<\infty$. The total-clock report and the prime score $R_Q(x)$ have absolute errors bounded by $\eta,\epsilon$, respectively. For a feasible report, clip the clock interval to $[a,b]$ to get $[l,u]$. Clip the score interval to $[R_Q(\operatorname{sech}(b/2)),R_Q(1)]$ and invert it to get $[x_-,x_+]$. Since $\cosh(\delta/2)=x\cosh(t/2)$, the compatible interval for $\delta$ is
$$
\left[2\operatorname{arcosh}\max\{1,x_-\cosh(l/2)\},\
2\operatorname{arcosh}\bigl(x_+\cosh(u/2)\bigr)\right].
$$
The continuous product fills the interval between the corner values of the rectangle. Restricting it to $[1,\infty)$ gives real $\delta$, and $x\le1$ ensures $\delta\le t$. The interval midpoint minimizes the worst error for that report.

For $Q\ge2^{20}$, set $A_\epsilon(x)=R_Q^{-1}(\min\{R_Q(1),R_Q(x)+2\epsilon\})$ and $t_*=\max\{a,b-2\eta\}$. The global minimax inverse error is
$$
E_Q(\eta,\epsilon)
=\operatorname{arcosh}\!\left(\cosh(b/2)A_\epsilon(\operatorname{sech}(t_*/2))\right).
$$
A farthest compatible pair starts at the equal split with total time $t_*$. The other candidate has total time $b$. Two candidates can give a common report precisely when their total times differ by at most $2\eta$ and their scores by at most $2\epsilon$. Fix the candidate with the smaller imbalance. Increasing the other candidate's total time also increases its imbalance at any fixed $x_2$, so take $t_2=\min(b,t_1+2\eta)\ge t_1$ and $x_2=A_\epsilon(x_1)$. Before clipping, the derivative bounds above give $|(\log R_Q')'|<1$, hence $xA_\epsilon'(x)\le A_\epsilon(x)$. Substituting $x_1=\cosh(\delta_1/2)/\cosh(t_1/2)$ into the formula for $\delta_2$ and differentiating gives $d\delta_2/d\delta_1\le1$. The separation is therefore largest at $\delta_1=0$.

At that split $x_1=\operatorname{sech}(t_1/2)$. On the range $t_2=t_1+2\eta$, the product $A_\epsilon(x_1)\cosh(t_2/2)$ is nondecreasing in $t_1$, since $x_1A_\epsilon'(x_1)/A_\epsilon(x_1)\le1$ and $\tanh(t_2/2)\ge\tanh(t_1/2)$. When $t_2=b$ it is nonincreasing in $t_1$, so the maximum occurs at $t_*=t_1$. The coordinatewise midpoint of the two reports gives the matching lower witness. For $a<b$ and errors tending to zero, the leading terms of the squared risk are $2\eta\tanh(b/2)+4\epsilon/[C_b R_Q'(C_b)]$, where $C_b=\operatorname{sech}(b/2)$. Total-clock error and score error both enter the square-root inverse. [Full derivation for the two errors](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298051663)

<a id="ou-fold-phase-reference-margin"></a>

**Distinguishing direct routes and folds with an uncertain phase reference (manual derivation).** In the same spherical model, take total clock time $t\in[a,b]$ and imbalance $0\le\delta\le\kappa t$, with $0<a\le b<\infty$ and $0\le\kappa<1$. The previous cosine contrast gives the full interval $[m,M]$ of positive fold angles, where
$$
m=\arccos\frac{\cosh(\kappa a/2)}{\cosh(a/2)},\qquad
M=\arccos\operatorname{sech}(b/2)<\pi/2.
$$
The ratio $\cosh(\kappa t/2)/\cosh(t/2)$ decreases in $t$, and continuity on the parameter domain fills the angles between the two extrema. The direct angle is zero and the reflected fold reverses the angle. Allow a reference offset in $[-\eta,\eta]$ for each candidate, with $\eta\ge0$. For $\eta\ge m/2$, direct and folded routes can produce the same registered angle $m/2$ at the same total clock time $a$. For $\eta<m/2$, the sine separates all three labels. The magnitude of the direct sine is at most $\sin\eta$ and the positive fold sine is at least $\sin(m-\eta)$, with opposite signs for the negative fold. Comparing the endpoints gives the positive lower bound since $m+M<\pi$.

Put $G=m-2\eta>0$ and $D=M+\eta$. A unit projection direction $\phi$ gives the prime-window score $F_{\phi,Q}(\psi)=R_Q(\cos(\psi-\phi))$ for registered angle $\psi$. Let $\Delta_Q$ be the largest minimum score gap between labels over all projection directions, and put
$$
K_Q=\max_{-1\le x\le1}\sqrt{1-x^2}\,R_Q'(x).
$$
The absolute angular derivative for any direction is at most $K_Q$. The admissible pair $\eta,m-\eta$ for the direct and positive folded routes therefore gives $\Delta_Q\le K_QG$. At an $x$ attaining the maximum, choose $\phi=\arccos x$. Then $F_{\phi,Q}'(0)=K_Q$ and $F_{\phi,Q}''(0)=0$. With sufficiently small $D$, this direction gives a strictly increasing score throughout the registered angle interval.

The two squared sinc windows give a uniformly bounded third derivative on $[-1,1]$. Put $v=\gamma-Y$ and use $d=6g$ and $s(x)=\log2+3g+gx$. The third derivative introduces $g^3v^3\sin(s(x)v)$. Multiplying by the windows turns it into a linear combination of $\sin(tv)/v$, with $t=s(x)+jd+kg$ and $j,k\in\{-1,0,1\}$. The frequencies lie strictly between $\log(3/2)$ and $\log3$ and stay at least $g$ from $\log2$. The uniform Landau formula and classical RH therefore give $\sum_{0<\gamma\le T}e^{it\gamma}=O(\log(eT))$ on these bands. Summation by parts against $(\gamma-Y)^{-1}$, and conjugation for negative ordinates, bound the third derivative uniformly and give its cutoff tail $O(\log(eQ)/Q)$. Terms with $\gamma$ near $Y$ are evaluated before expanding the sinc windows.

By the chain rule, $F_{\phi,Q}'''$ is uniformly bounded. At the maximizing axis, integrating from $F_{\phi,Q}''(0)=0$ bounds the slope loss by $C\psi^2$. For sufficiently small $D$, the smallest score gap is attained at one of the two adjacent pairs. It integrates the slope over $[\eta,m-\eta]$ or $[-m+\eta,-\eta]$. The mean of $\psi^2$ on either interval equals $(m^2-m\eta+\eta^2)/3$. Consequently,
$$
0\le K_Q-\frac{\Delta_Q}{G}\le C'(m^2-m\eta+\eta^2).
$$
This estimate is uniform for $Q\ge4096$, including $Q=\infty$, and for $G>0$ arbitrarily close to zero.

The same bound holds for every $m\le1/16$ and $m\le M<\pi/2$. In units of the prime-term slope $q_0$, the background slope contributes less than $0.07025$ on $[-1,1]$. The cutoff contributes less than $0.08457$ for $Q\ge4096$. The background estimate expands $B(u)$ into real exponentials and evaluates their complex moments under both tents. Hence $|R_Q'/q_0-1|<31/200$. At a maximizing axis, comparison with $\phi=\pi/2$ gives $\sin\phi\ge169/231>\sin(\pi/4+1/32)$. Thus both $\phi$ and $\pi-\phi$ are above the midpoint $(m+M)/2$ of the positive fold interval. The two folds have their nearest scores at the inner endpoints, and the direct score increases on its interval. The same two adjacent integrals control the gap with $M$ anywhere in the stated range. [Slope bounds, interval replay and endpoint comparison](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298977368)

The absolute reporting error must be less than $\Delta_Q/2$ to guarantee classification. At equality the midpoint score makes the closest labels ambiguous. The earlier derivative tail gives $|K_Q-K_\infty|=O(Q^{-2}\log Q)$. The prime window uses the frozen classical RH theorem. The spherical lift, oriented reference, and projection-to-lag conversion are model data. [Original gap comparison](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298470481) · [Landau estimate and cutoff proof](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298792066)

<a id="ou-prime-window-sine-axis-tilt"></a>

**The prime window shifts the best direction away from the sine axis (manual derivation with interval checks).** Use the unit-area tent $T_d(u)=(d-|u|)_+/d^2$, full-spectrum normalization, and $c=gA_2/(2d^2MS)>0$ from the main text. In a neighborhood of $x=0$, the inner centers are between $L$ and $L+d$, so the sole prime term is affine. Put $J(k)=\int_{-1}^1(1-|v|)B(L+g(k+v))\cos(Yg(k+v))\,dv$. The second derivative of the tent places weights $1,-2,1$ divided by $d^2$ at $-d,0,d$. Since $s(0)=L+3g$ and $d=6g$, differentiating twice in $x$ contributes $g^2$ and gives
$$
\frac{R_\infty''(0)}{c}
=\frac{2g}{A_2}\bigl[J(-3)-2J(3)+J(9)\bigr].
$$
Freezing the background $B$ at each center reduces the integral to $B(L+gk)\cos(Ygk)\operatorname{sinc}^2(Yg/2)$, where $\operatorname{sinc}(u)=\sin(u)/u$. The tent has first absolute moment $1/3$ and $|B'|<11/5$ on the three supports, so freezing changes each integral by at most $11g/15$. The three centered approximations lie in $[0.568,0.571]$, $[0.688,0.691]$, and $[-0.741,-0.737]$, respectively. Including the freezing errors still bounds the bracket above by $-1.46$. The earlier second-derivative tail bound, divided by $c$, is below $0.147$ at $Q=2^{20}$ and decreases thereafter. Using its explicit upper bound and a rational lower bound on $2g/A_2$ gives $R_Q''(0)<-0.003c$ for $Q\ge2^{20}$. Hence $\sqrt{1-x^2}R_Q'(x)$ has negative derivative at $x=0$. Increasing the projection angle $\phi$ slightly above $\pi/2$ gives $x=\cos\phi<0$ and improves the leading normalized minimum score gap in a narrow angle band. [Interval checks and spectral tail derivation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298673477)

The same curvature gives a finite-angle comparison. Set $u=m-\eta$ and $\mu=1/1000$. If $0<u\le2^{-11}$ radians and $G=m-2\eta>0$, then for every $Q\ge2^{20}$, including $Q=\infty$, a fixed tilt of $\tau=1/12000$ radians above $\pi/2$ increases the smallest gap between the three labels by at least $cG/24000000$. The bound restricts the fold angle $u$ closest to the direct interval. The outer fold angle $D=M+\eta$ can exceed $\pi/2$.

On $|x|\le2^{-10}$ the three arguments of $J$ in the display all shift by $x$, and the prime term remains affine. The bounds $|B|<2$ and $|B'|<11/5$ give $|J'|\le g(11/5+2Y)$, so $|R_\infty''(x)-R_\infty''(0)|\le2c|x|$. Adding this variation to the full-spectrum curvature bound at zero and the uniform cutoff tail gives $R_Q''(x)\le-\mu c$. At a trial tilt $t\in[0,\tau]$ the projection is $\sin(\psi-t)$. Since $D+u+2t<\pi$, the positive and negative fold endpoints that face the direct interval still come from $u$ and $-u$, respectively. The right and left gaps are the respective integrals of $f(\psi-t)$ and $f(-\psi-t)$ over $\psi\in[\eta,u]$, where $f(y)=\cos y\,R_Q'(\sin y)$.

On the sine axis the curvature bound makes the left gap at least $\mu cmG/4$ larger than the right. Using $R_Q'\le3c$, we have $f'\le-\mu c/2$ in the right gap integral and $f'\le(3u-\mu/2)c$ in the left. After tilting by $\tau=\mu/12$, both gaps exceed the original right gap by at least $\mu c\tau G/2$, using $m\ge u$ for the left gap. Thus the threshold for absolute score error that guarantees classification increases by at least $cG/48000000$. [Finite-angle derivation and interval checks](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298997641)

<a id="ou-fold-reflection-quotient"></a>

**Distinguishing a direct route from either reflected fold (manual derivation).** Merge the two orientations into a single fold label by identifying the registered angles $\psi$ and $-\psi$. Since $R_Q$ is strictly increasing, a single unit projection $R_Q(\cos(\psi-\phi))$ is reflection invariant exactly at $\phi=0$ or $\pi$ modulo $2\pi$. At a nonzero fold angle the two reflected projections differ by $2\sin\psi\sin\phi$. Set $u=m-\eta$. For either of these axes the facing cosine inputs differ by $\cos\eta-\cos u=2\sin(m/2)\sin(G/2)$. The secant bounds $[c,3c]$ make the smallest score gap of order $cmG$. More generally, for an even twice continuously differentiable scalar $H$ on $[-u,u]$ with $|H''|\le L$, evenness gives $H'(0)=0$. The minimum gap between labels is at most $|H(u)-H(\eta)|\le LmG/2$.

Read both opposite sine axes and reflection exchanges the two observations. The sorted pair is $(R_Q(-s),R_Q(s))$ with $s=|\sin\psi|$. The facing inputs are $s_d=\sin\eta$ and $s_f=\sin u$. Even when the outer registered angle exceeds $\pi/2$, $D+u=M+m<\pi$ ensures $\sin D\ge\sin u$. With an absolute error bound on each component, the distance of two reports is the largest coordinate difference after sorting. The two coordinates are decreasing and increasing, respectively, so the minimum distance between labels is exactly
$$
\Delta_{\rm pair}=\max\{R_Q(-s_d)-R_Q(-s_f),\,R_Q(s_f)-R_Q(s_d)\}.
$$
Component errors strictly below $\Delta_{\rm pair}/2$ guarantee classification. At equality the midpoint of the facing pairs is a common report. Since $s_f-s_d=2\cos(m/2)\sin(G/2)$, the pair gap is of order $cG$. Keeping the larger of the two scores also gives a reflection-invariant scalar gap of that order. This scalar has a cusp at zero angle. [Facing endpoints and the exact error threshold](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299285412)

<a id="ou-fold-hopf-line-phase"></a>

**One Hopf probe for the three fold labels (manual derivation).** In the real unit-quaternion model, let $q_D e^{i\psi/2}$ be the spinor at registered angle $\psi$ relative to the common direct reference $q_D$. Retain the three continuous angle bands and write $z=(i\cdot n)^2$ for the probe axis $n$. The dot product of its two Hopf vectors is $z+(1-z)\cos(\psi-\psi')$. The different-label angle differences in absolute value form $[G,D+\eta]\cup[2u,2D]$. Their largest and smallest cosines are $A=\cos G$ and $B=\cos(\min\{2D,\pi\})$. In fact $2u<\pi$ and $2D+G<2\pi$, so the cosine on the returning side of $\pi$ stays below $\cos G$.

For oriented vectors the minimum spherical angle is $\arccos(z+(1-z)A)$ and is largest at $z=0$, where it equals $G$. For unoriented lines the minimum acute angle is $\arccos\max\{|z+(1-z)A|,|z+(1-z)B|\}$. If $-B\le A$, the perpendicular setting $z=0$ also gives $G$. If $-B>A$, the two absolute values balance at
$$
z_*=\frac{-A-B}{2-A-B},\qquad d_*=\arccos\frac{A-B}{2-A-B}.
$$
Each minimum is attained in the real bands. Independent angular errors strictly below half the corresponding minimum guarantee classification. At equality a geodesic midpoint in the real report space is a common report.

Reading the coordinate axis $i$ after a native bilateral gate is equivalent to reading $\bar R i R$ before the gate, followed by a common rotation by its left factor. The right factors signed-permute coordinate axes, producing only $z=0$ or $z=1$ even for a word of gates. The perpendicular setting gives the oriented optimum. For $D\ge\pi/2$ it identifies the two lines at $\psi=\pm\pi/2$, and the parallel setting is constant. A freely calibrated probe in this real model attains $d_*=2\arctan(\sin(G/2))$ in that range. [Native bilateral gates and the Hopf model](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)

For $0<z<1$, choose the representative with $i\cdot n>0$. In the reference frame with axes along the registered fiber, the transverse part of $n$, and its quarter turn, the ideal vector has coordinates $(\sqrt z,\sqrt{1-z}\cos\psi,\sqrt{1-z}\sin\psi)$. Its line projector $P$ gives $P_{31}=\sqrt{z(1-z)}\sin\psi$. A projective angular error at most $\epsilon\in[0,\pi/2]$ changes $P$ by at most $\sin\epsilon$ in operator norm. Divide $P_{31}$ by $\sqrt{z(1-z)}$, clip to $[-1,1]$, and apply $R_Q$. The score error is at most $3c\sin\epsilon/\sqrt{z(1-z)}$. For $D\ge\pi/2$, the two lines at $\psi=\pm\pi/2$ show that every exact decoder of this score has Lipschitz constant at least $c/\sqrt{z(1-z)}$ in projector norm. At the optimal line setting the normalized score gain is of order $1/G$, and the raw line gap is of order $G$. The prime score uses the frozen classical RH theorem. Probe calibration and the common spinor lift are geometric model inputs. [Derivation, rational phase scope, and sources](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299647236)

<a id="ou-fold-hopf-sine-budget"></a>

**Choosing a probe under a sine-recovery budget (manual derivation).** In the real model with $D\ge\pi/2$, the smallest Lipschitz constant for recovering $\sin\psi$ is exactly $1/\sqrt{z(1-z)}$. The projector entry with clipping gives the upper bound. The same two folded lines give the lower bound, with sine values differing by $2$. A budget of at most $K$ requires $K\ge2$ and confines $z$ to $[z_-,1-z_-]$, where $z_-=(1-\sqrt{1-4/K^2})/2$. The line gap grows up to $z_*$ and then decreases. Since $z_*<1/3$, the best setting and gap under this constraint are
$$
z_K=\max\{z_*,z_-\},\qquad d_K=\arccos\bigl(\cos G+z_K(1-\cos G)\bigr).
$$
At $K=2$, take $z=1/2$. The line gap is $2\arcsin(\sin(G/2)/\sqrt2)$, of order $G$. The rational unit axis $(3i+4j)/5$ gives $z=9/25$, sine-recovery constant $25/12$, and line gap $2\arcsin((4/5)\sin(G/2))$. The prime score has Lipschitz constant at most $25c/4$ for this axis. Both settings bound the score error gain independently of the angle-band gap $G$. [Constrained optimum and rational probe derivation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299843480)

<a id="ou-fold-native-line-signed-score"></a>

**Native line reports with a signed score (manual derivation).** Two distinct coordinate-axis Hopf lines determine the third. Equal readings force the relative spinor to preserve all three coordinate lines, so the fibers of the full coordinate report are $qQ_8$, where $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$. Native gate words permute these axes and rotate the output by a common rotation. Inputs in one fiber remain indistinguishable even when the gate settings are selected adaptively from earlier readings. On the registered phase circle this identifies angles congruent modulo $\pi$. The folded phases $\psi=\pm\pi/2$ collide whenever $D\ge\pi/2$.

In the real model, first read the line of the transverse Hopf vector $v$ with angular error at most $\epsilon\in[0,\pi/2]$. Choose a unit representative $w$ of the reported line, and calibrate a second prime score to the signed inner product $v\cdot w$ in the shared frame. Write $\delta$ for its absolute score error bound. The closest scores of the two signs are $R_Q(\pm\cos\epsilon)$. Their midpoint provides an orientation threshold. The two reports guarantee classification exactly when $\epsilon<G/2$ and $\delta<[R_Q(\cos\epsilon)-R_Q(-\cos\epsilon)]/2$. At the angular bound the midpoint of the vectors at $\eta,u$ gives one line and one score. At the score bound the antipodal vectors at $\pm\pi/2$ can share a line tilted by $\epsilon$ and the midpoint of their scores. The second reading uses a lag calibrated to the selected real inner product. [Fibers, error thresholds, and equality witnesses](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300193677)

**Height weights near the prime-$2$ resonance (manual derivation).** First, in a fixed Hopf frame, compare the quarter great circle from the pole $e_3$ to the equatorial point $e_1$ with the path that continues through a perpendicular quarter turn to $e_2$. The projection weights onto the polar axis and its orthogonal complement are $(0,1)$ at both endpoints. If the instrument independently calibrates equatorial azimuth $\phi$ to nominal detuning $z_0=2\pi+4\phi$, the two routes correspond to $2\pi$ and $4\pi$, respectively. [Frozen declaration in Section 3.1](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

Take $H=2^{60}$ and $c=3H/2$. On $(H,2H]$ use the box weight $w_B(t)=1$ or the tent weight $w_T(t)=2-4|t-c|/H$, with zero weight outside the band. Both integrate to $H$ over height. For actual detuning $z$, set $x=\exp(\log 2+z/H)$. Coherently sum the weighted positive zeros with multiplicity and read $R_w(z)=-2\pi\,\Re(e^{-izc/H}\sum_{\gamma>0}m_\gamma w(\gamma)x^{1/2+i\gamma})/(H\log 2)$. The center phase reference for this signed reading tracks the actual detuning.

Near the two settings the closest prime power is $2$. Partial summation of the bound above gives two endpoint terms for the box and a total variation of $4$ for the tent. The continuous profiles are $\operatorname{sinc}(z/2)$ and $\operatorname{sinc}^2(z/4)$, where $\operatorname{sinc}(u)=\sin(u)/u$. The box profile vanishes at both nominal detunings. The tent profile takes the values $4/\pi^2$ and $0$, respectively. If $|z-z_0|\le1/4$, the box reading has magnitude less than $0.042$, so either route can report zero with absolute detector error at most $1/8$. With the same errors, the tent report exceeds $0.248$ for one turn and lies below $0.127$ for two. The threshold $1/5$ distinguishes the routes. [Sharp-cutoff transfer and interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7278568401)

A complex mean gives a second way to use the height weight, with the same detuning for both routes. On the round waist, take routes with right-angle bends and angular legs $3\pi/8,3\pi/8$ and $\pi/8,\pi/2,\pi/8$. Both bends of the two-turn route are to the same side. Align the ordered endpoints and close both routes along the same shortest geodesic. Choose the configuration in which the two oriented areas have the same sign. Write $\Delta$ for the signed transport angle of the one-turn route minus that of the two-turn route. For $v=\sin(\pi/8)$ the area magnitudes are $A=2\arctan((1-v)/(1+v))$ and $B=2\arctan v$, so $|\Delta|=|A-B|$. Reflecting just one route through the plane of the endpoints gives opposite area signs and $|\Delta|=A+B=\pi/2$. Then $e^{12i\Delta}=e^{-12i\Delta}=1$ and the two complex means below coincide. [Transport on the round waist](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

At each labeled endpoint $j=p,q$, probe the same pointer at analyzer angles $0$ and $\pi/8$. If $u$ is the smaller of the two unordered squared projections at an analyzer, $2(1-2u)^2-1$ gives the real component of $z_j=e^{4i\theta_j}$ at the first analyzer and the imaginary component at the second. A common mounting angle cancels in $Q=z_q/z_p$. Take $p=100000000000031$, $q=109050773266529$, and $\lambda=4\log(q/p)$. The instrument is calibrated to $Q=e^{i(\lambda\gamma+6r\Delta+\epsilon)}$, with $r=1$ for one turn and $r=-1$ for two. Assume that $\mathbb E[e^{2i\epsilon}\mid\gamma,r,H]=b_2$ is common to both routes and window choices, with $|b_2|\ge0.95$.

Center the window at $T=2^{64}$ and sample positive zero ordinates in proportion to their multiplicities times the window weight. With $y=(\gamma-T)/H$ on $|y|\le1$, compare the symmetric quartic $(1-y^2)^2$ with the weight $(1-y^2)^2(1+y)$. The weights vanish outside the window. Write $d=\log 2-2\lambda$ and let $F$ be the cosine transform of the symmetric quartic normalized to $F(0)=1$. The odd part adds the quadrature $iF'(dH)$ to the centered prime-$2$ profile $F(dH)$. The squared modulus $F^2+(F')^2$ is nonincreasing since its derivative is $-12(F')^2/u$ at transform argument $u>0$.

Both weights have height integral $I=16H/15$. The explicit zero count bounds their multiplicity-weighted mass $W$ by $6.69I<W<6.81I$. For $x=(q/p)^8$ and $|V-T|\le3.2\times10^{12}$, the inclusive prefix $\sum_{0<\gamma\le V}m_\gamma e^{i\gamma\log x}$ has prime-$2$ term $-(\log2)/(2\pi\sqrt x)\int_0^V e^{-idt}\,dt$. In the signed cutoff estimate the near and far zero tails together cost at most $1600(47^2+48)$, the pole and digamma terms at most $30\cdot48/0.69$, and the other frequencies and the coefficient replacement at most $61$. Their sum is below $6\times10^6$. The weights vanish at both edges, so partial summation multiplies this bound by the total variation of the weight. Divide by $W$ to bound the error in the normalized arithmetic mean. At the largest half-width $F(dH)<-0.0404$, so the tilted profile has modulus above $0.0404$ throughout the sweep. With complex mean error at most $10^{-4}$ per route, the tilted reports of $\mathbb E[Q^2]$ differ by more than $0.00062$ for every shared half-width $10^{12}\le H\le3.2\times10^{12}$. At $H=2.57\times10^{12}$ the tilted gap exceeds $0.0013$ and the symmetric gap is below $0.000203$. The comparison uses the complex reports with the same calibration. [Signed Landau remainder and numerical bounds](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7365327640)

**Four complex readings with independently moving edges (model, derivation and rational certificate).** Use the equal-length one- and two-turn routes with common endpoints on the round waist. They start together in an ultrastatic spacetime and travel along geodesic legs at the same constant subluminal speed, with instantaneous turns and no dwell. With the same initial signed normal component of their unit pointers, the two routes have equal squared projections onto the waist-normal line and its complement, and equal coordinate and proper elapsed times. The controller separately measures the absolute inner product $j$ of the transported departure tangent and the arrival tangent. It gives $0$ for one turn and $1$ for two. Put $T=2^{64}$, $\Delta=\log(3/2)$ and $c_\pm=T+b\pm j\pi/(2\Delta)+\delta_\pm$, with $|b|\le2900$ and $|\delta_\pm|\le1.44$. Keep the row labels $\pm$ and prime labels $q=2,3$. Each cell has nominal edges $T\pm3059$. Each edge can move independently by up to $63$ and can include or exclude an ordinate exactly on it. [Common endpoints and the turn reading](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

Use the critical-line theorem [@thm-ou-ch03-imported-rh] and set $w_c(t)=\bigl[(3048^2-(t-T)^2)/(3048^2-(c-T)^2)\bigr]^2\operatorname{sinc}^{12}((t-c)/42)$. Sum $-w_c(\gamma)e^{i(\log q+s)(\gamma-c)}$ over the realized window with analytic multiplicity and divide by $(\log q)\int_{\mathbb R}w_c(t)\,dt/(2\pi\sqrt q)$. Both columns of a row share the detuning $|s|\le0.00447$. Add an error of modulus at most $0.1$ to each normalized value, then multiply by arbitrary nonzero complex row and column gains. Each candidate route can fit its own offsets and gains. For example, with edges at $T-2996$ and $T+3122$, the bound charges the entire weight of a zero at the left edge if that edge is open. Bounding the count in a unit bin centered at $u$ by $1.6\log(3+|u|)+6$ gives a normalized omitted weight below $1.122\times10^{-4}$. The sum over the full line has main term $z_c(s)e^{-ic\log q}$ with $|z_c(s)|>0.99557$. The combined errors from the pole, the gamma factor and the prime power $4$ are below $10^{-16}$. Thus the four normalized cells before gains lie within $\epsilon=0.1+1.122\times10^{-4}+10^{-16}$ of their main terms and are nonzero. The gains cancel in $C=Y_{-,2}Y_{+,3}/(Y_{-,3}Y_{+,2})$. Its argument differs from $-j\pi$ modulo $2\pi$ by at most $2\Delta\cdot1.44+4\arcsin(\epsilon/0.99557)<\pi/2-0.000136$. The score $\operatorname{Re}(C/|C|)$ exceeds $0.00013$ for one turn and is below $-0.00013$ for two. [Zero count, closed-ray error bound and rational check](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7385584983)

**Locating a shifted window with two coherent readings (manual derivation).** Count positive ordinates with analytic multiplicity $m_\gamma$. Put $H=2^{64}$ and $a=\log 2/(2\pi\sqrt2)$ and take the normalized coherent sum in the unknown right-closed window $W_u=(H(1+u),H(2+u)]$. Here $|u|\le1/8$, and both settings use the same window, frequency scale, and phase reference. The instrument multiplies the entire sum by the azimuthal factor $e^{i\phi}$ and reports the complex reading with error of modulus at most $10^{-7}$.

$$
R_z(\phi,u)=-\frac{e^{i\phi}}{aH}
\sum_{\gamma\in W_u}m_\gamma e^{i(\log 2+z/H)\gamma}.
$$

Set $x=2e^{z/H}$. Subtract the inclusive Landau sums at the two edges and retain the resonance at the prime $2$. The continuous approximation is $e^{-z/(2H)}\operatorname{sinc}(z/2)e^{i(\phi+z(3/2+u))}$, where $\operatorname{sinc}(v)=\sin(v)/v$ takes value one at zero. At $z=0,\pi$ both edges satisfy $T\le17H/8$, $x<2.01$, $\log(3xT)<48$, $\log(2T)<48$ and $\log x>0.69$. Since $1/(a\sqrt{x})<10$, the two normalized remainders together have modulus at most $E=2\cdot10^7(2.01\cdot48^2+48/0.69)/H<5.1\times10^{-9}$. Applying the same subtraction at $z=0$ to $(7H/8,9H/8]$ and $(15H/8,17H/8]$ gives modulus $(9H/8-7H/8)/H=(17H/8-15H/8)/H=1/4$ for the normalized main term in each band. The same two-edge error $E<1/4$ excludes an empty sum in either band.

At $z=\pi$, $(\phi,u)=(0,1/8)$ and $(\pi/4,-1/8)$ have the same main term, with phase $13\pi/8$ modulo $2\pi$. The midpoint of the two actual readings is an admissible report for both. With this setting alone, the worst-case estimation error in $u$ is therefore at least $1/8$, attained by always estimating zero. At resonance $z=0$, the two main terms are $1$ and $e^{i\pi/4}$, and the corresponding report disks are disjoint. With both reports $Y_0,Y_\pi$, the principal argument $\operatorname{Arg}(iY_\pi/Y_0)/\pi$ estimates $u$. With $\eta=10^{-7}+E$, the ideal amplitudes are $1$ and greater than $0.63$. The two angular errors give a total displacement error at most $[\eta/(1-\eta)+\eta/(0.63-\eta)]/\pi<9\times10^{-8}$. At the fixed polar angle used below, the squared norms of the polar and complementary projections agree for these two azimuths. [Remainder bound, error propagation, and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7285715091)

**Intensity readings from five height windows (manual derivation / `CERT`).** Set $H=2^{80}$ and divide $(H,2H]$ into five right-closed windows $(t_{j-1},t_j]$. At detuning $z\in[\pi,3\pi]$, let $P_j(z)$ be the squared modulus of the normalized coherent sum above with $\phi=0$ and the $j$th window in place of $W_u$. At least four channels satisfy $Y_j=b+gP_j(z)+e_j$ and $|e_j|\le g\eta$, with a common unknown background $b\in\mathbb R$ and gain $g>0$. The remaining channel may report any value. Each candidate detuning may fit its own background and gain.

A window of width fraction $\ell$ has continuous intensity profile $I_\ell(z)=2(1-\cos(z\ell))/z^2$. By the critical-line theorem [@thm-ou-ch03-imported-rh], divide the sharp-cutoff sum of $x^\rho$ by $\sqrt{x}$. For $x=2e^{z/H}$ and $T\in[H,2H]$, the resulting coherent prefix differs from its prime-$2$ integral by at most $M=5\,308\,500\,000$. Subtracting the two prefixes costs at most $2M/(aH)$. As $a>1/15$ and $1-e^{-z/(2H)}<5/H$, the normalized amplitude differs from its continuous window integral by at most $\delta=(30M+5)/H$. To control the derivative, remove the common phase $e^{3iz/2}$ from both amplitudes. Differentiation weights each term by $i(t/H-3/2)$ at height $t$. The two endpoint moduli plus the total variation of this weight are at most two, so partial summation gives the same error $\delta$ for the dephased derivative. The continuous amplitude and its derivative have moduli at most $1$ and $1/2$. Thus $|P_j-I_{\ell_j}|\le(2+\delta)\delta$ and $|P_j^\prime-I_{\ell_j}^\prime|\le(3+2\delta)\delta$, both below $10^{-12}$. The ratio bounds below include both errors. With width fractions $(29,19,4,19,29)/100$, the four flanking windows have just two continuous intensity levels. The wider flanks stay brighter throughout the detuning interval. Fit a positive gain and background so the two levels read $1$ and $0$, use the allowed errors to absorb the difference between the discrete spectrum and the continuous profile, and set the center report to $0$. When $\eta\ge10^{-12}$, the same report $(1,0,0,0,1)$ is compatible with every detuning in the interval.

Now use width fractions $(2,3,4,5,6)/20$. Any two explanations share at least three good channels. Label those channels $i,j,k$ in order of increasing width and take the ratio $(Y_j-Y_i)/(Y_k-Y_i)$ to eliminate the background and gain. For these widths every triple has total intensity span $D=P_k-P_i$ greater than $7/500$, and the derivative of the ideal ratio $(P_j-P_i)/D$ with respect to $z$ is greater than $19/5000$. At $\eta=10^{-6}$ the successive intensity gaps preserve the order, and the observed ratio differs from the ideal ratio by at most $2\eta/D$. The midpoint of the range of compatible detunings has error at most $5/133$ radians. Fitting with the continuous profiles increases the error budget by $10^{-12}$ and still leaves a compatible span below $0.076$ radians.

On a sphere with a fixed frame and polar angle $\theta=\pi/3$, the squared projections of the normalized endpoint onto the polar axis and its orthogonal complement are $(1/4,3/4)$ at every azimuth. For the intensity readings, independently calibrate $z=2\pi+2\phi$. Moving from azimuth $0$ to $1/8$ radian changes $z$ from $2\pi$ to $2\pi+1/4$. The symmetric windows permit a common intensity report. The distinct widths separate these two endpoints at the stated tolerance. [Sharp-cutoff transfer and interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7268818218) Two routes with the same endpoint can also eliminate their common gain from four power readings. [Three shutters and four power readings at a registered height bin](appendix-a-window-cutoffs-and-path-memory.md#ou-registered-height-four-shutters)

**Phase readings from five packed height windows (manual derivation).** Continue to use the critical-line theorem [@thm-ou-ch03-imported-rh]. Set $H=2^{48}$ and choose centers $c_j=c_0+j/9$ for $j=0,\ldots,4$, with $19/18\le c_0\le3/2$. The $j$th right-closed window has edges $H(c_j\pm1/18)$. At $\phi=0$ use the normalized reading $R_z$ on this window, multiplying each summand by $(1-18^2(\gamma/H-c_j)^2)^2$. Read its phase with the leading minus sign already included in $R_z$. The five channels share an unknown phase rotation. At least four reports are within circular angular distance $\eta$ of the rotated phases. Each candidate can fit its own rotation and designate one arbitrary report.

Independently calibrate $z=8\phi-4\pi$ on $0\le\phi\le\pi$. Take the endpoints $\phi=0,\pi$, corresponding to $z=-4\pi,4\pi$. For these endpoints to share a report, at least three labels must be good for both candidates. The relative rotation must bring their three phase differences within $2\eta$ of zero. In the continuous profile, the differences on labels $0,2,4$ have lifts $0,-2\pi/9,-4\pi/9$ after removing a common angle. Their shortest containing arc has length $4\pi/9$, the least among the triples. Centering this arc and taking the midpoint of each pair of predicted phases gives a common report at $\eta=\pi/9$. Each remaining channel takes its predicted phase from one of the two candidates.

The weight vanishes to order two at both edges. Inserting it into the Landau contour bounds the difference of each actual phase from its continuous phase $c_jz$ by $1.1\times10^{-28}$ radians. The least tolerance at which the endpoints share a report therefore lies within $1.1\times10^{-28}$ radians of $\pi/9$. Sliding the pack from the bottom to the top of the height band changes this threshold by less than $2.2\times10^{-28}$ radians. The endpoints still have the same axial and complementary weights. The phase readout assumes a calibrated frequency scale, coherent preparation with the prescribed weights, and the stated detector error bound. [Contour estimate and phase calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7272769495)

**Five coherent powers with centered timing jitter (manual derivation / `CERT`).** Use the same right-closed band $(H,2H]$, now with $H\ge2^{70}$ and $|z|\le3\pi$. Set $\beta(x)=30x^2(1-x)^2$ on $[0,1]$ and zero elsewhere. Form amplitudes $L(t),M(t),R(t)$ by summing the coherently normalized terms above at detuning $t$, each weighted by $4\beta(8(\gamma/H-1-q))$ with $q=9/32,13/32,19/32$, respectively. Each of the five reports $Y_0,Y_+,Y_-,Y_L,Y_f$ averages the squared modulus of one amplitude in this list.

$$
L+R,\qquad L+iR,\qquad L-iR,\qquad L,\qquad L+e^{i\alpha}M.
$$

The amplitudes are all evaluated at $t=z+\xi$ under one law per preparation, with $\mathbb E\xi=0$ and $|\xi|\le r$. The five reports within each preparation share a background and a positive gain. When comparing preparations, fit these two calibration parameters independently for each candidate. Let $P=(Y_++Y_-)/2-Y_L$. Dividing $D=(2Y_0-Y_+-Y_-+i(Y_--Y_+))/4$ and $S=(2Y_f-Y_+-Y_-)/4$ by $P$ removes both calibration parameters. Write the two ratios as $V=D/P$ and $Q=S/P$.

For the continuous profiles, the linear response of $(\arg V,\log|V|,Q)$ to detuning, variance, and third moment at zero jitter has determinant $d^3(d^2-e^2)e\sin(ez+\alpha)/12$, where $d=5/16$ and $e=1/8$ are differences of window centers. The sharp-cutoff estimate keeps a single simple zero near the center for $\alpha=0$. For $\alpha=\pi/2$, it keeps the determinant positive throughout the chart.

To see what the zero costs, let $\xi/r$ take $-1$ and $1/2$ with probabilities $1/3$ and $2/3$, or reflect that law. Both laws are centered with variance $1/2$, and their third moments are $-1/4$ and $1/4$. With the fifth amplitude in phase, adjusting the detunings and one variance near the zero yields exactly the same calibrated powers. The coefficient of $r^3$ in the detuning separation is between $0.008415$ and $0.008420$. The in-phase setting has cubic worst-case detuning error across the chart. Advancing only the fifth relative phase by a quarter turn makes the third moment recoverable to leading order. The sharp worst-case detuning error for exact mean powers is then of order $r^4$ as $r\to0$. With errors bounded by $\eta$ times the common gain per mean power, fitting the actual finite-height profiles gives $O(r^4+\eta)$ uniformly on the stated detuning interval for sufficiently large $H$ and small $r$. The fifth-order Taylor remainder is uniform there. The phase coordinate separates detunings beyond the local inversion neighborhoods, and the quarter-turn Jacobian has a uniform positive lower bound inside them. Replacing the finite-height profiles by the limiting ones adds $O(\log^2(H)/H)$. [Derivation and independent numerical bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7270475029)

**Scale calibration from three intensity readings (manual derivation / `CERT`).** Now set $H=2^{80}$. Weight the positive ordinates in $H<\gamma\le16H$ by inverse squares, counting multiplicity. Put $W=\sum\gamma^{-2}$ and write the coherent return amplitude as $Z(u)=W^{-1}\sum\gamma^{-2}e^{i\gamma u}$. Suppose the instrument has an increasing affine phase law $u(t)$, and both resonance intensities share an unknown additive background $B$ and positive gain $G$. In the nearest-prime-power regions labeled $p=2,3$, choose $t_2<t_3$ so that $h_p=H(\log p-u(t_p))$ satisfies $|h_p|\le r=10^{-3}$. Write $h=h_3$, $\delta=h_2-h_3$, and $\Delta=\log(3/2)$. The phase increment between these times is $\Delta+\delta/H$.

Let $m=15/16$, $F(z)=|m^{-1}\int_1^{16}v^{-2}e^{izv}\,dv|^2$, $g=2(\log 3)^2/(3(\log 2)^2)$, and $\ell=1/(H\Delta)$. Schedule three readings near labels $(2,2,3)$ at normalized offsets $(x_0,x_1,x_2)=(0.08419753,0.34103169,0.64609933)$, with the $j$th time given by $t_p+x_j(t_3-t_2)/(H\Delta)$. Partial summation of the Landau estimate above approximates the actual intensity $G|Z|^2$ by $\beta f_j$, where $\beta=G[\log(2)m/(2\pi\sqrt{2}HW)]^2>0$, $f_j=a_jF(x_j-h+\lambda_j\delta)$, $a=(1,1,g)$, and $\lambda=(\ell x_0-1,\ell x_1-1,\ell x_2)$. The approximation error per reading is less than $10^{-11}\beta$.

The ratio $(Y_2-Y_0)/(Y_1-Y_0)$ eliminates the common background and gain in the ideal model. Write its ideal value as $R(h,\delta)=(f_2-f_0)/(f_1-f_0)$. Within $4.8\times10^{-9}$ of the displayed offsets there is an exact triple at which $R_h=R_{hh}=R_{h\delta}=0$ and $R_\delta\ne0$ at the origin. Using the ideal profile at this exact triple, clip the observed ratio to the range of $R(0,\cdot)$ on $[-2r,2r]$ and invert for the increment. The common-center error cancels through second order, giving an ideal noiseless error less than $1/3000000$ at the exact offsets.

Even with the displayed decimal scheduling offsets, if the difference between the actual zero spectrum and continuous profile, detector error, and additional timing error together cost at most $10^{-5}\beta$ per reading, the interval calculation gives $|\widehat\delta-\delta|<1/40000$. With an independently measured physical separation $d_t=t_3-t_2$ between the pilot times, the slope estimate $(\Delta+\widehat\delta/H)/d_t$ has absolute error below $1/(40000Hd_t)$. [Calibration derivation and interval certificate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264750010)

**Alternating bright-reference exposures.** Use the same zero band and signal times, with the two detectors' exact dark means supplied by a separate exposure. Take four bright-reference readings at spacing $d$, swapping the inputs each time. Assume the two configurations share a log illumination contrast $c$ at each time and that $c'$ has Lipschitz constant at most $M$. After dark subtraction the log ratios are $r_i=\log(Y_i/X_i)=\log\kappa+(-1)^i c(id)$, where $\kappa$ is the stable detector efficiency ratio. The common brightness may vary between exposures.

Weight the four log ratios by $(1,3,3,1)/8$. The error is one eighth of the difference between adjacent second differences. Each second difference integrates $c''$ against a triangular kernel, and the difference of those kernels changes sign at the midpoint. Taking $c''=M$ on the first half and $c''=-M$ on the second attains the worst-case error $3Md^2/16$. The best three readings at the same spacing leave an error of $Md^2/4$. For independent Poisson streams with the same cost per unit dose and negligible switching overhead, allocate the fixed reference dose in these proportions. This preserves the leading variance of the equal-input reference at matched nominal brightness and zero contrast.

The three signal readings share a stable gain and use a lossless, frequency-independent splitter. In the exact-mean model, record only the transmitted branch at the first two signal exposures, each at known transmission $1/T$. At the third exposure record both branches, with transmission $(1+e)/T$ and $|e|\le10^{-5}$. Subtract the dark means and add the transmitted rate to the complementary rate corrected for detector efficiency to recover the total signal rate. At $T=1.00001$, generate the data at $h=\delta=0$ and invert the actual spectral profiles locally. Taking the worst case over the allowed $e$ and reference contrasts, the feasible half-width in $\delta$ on this local inverse branch has leading term approximately $2.7922\times10^{-6}Md^2$. With $Md^2=10^{-3}$, that term is about $2.7922\times10^{-9}$. [Curvature bound, indistinguishable data, and interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266235068)

Applying this calibration to the shared clock of Chapter 12 requires independent identification of the spectral realization, weight preparation, detector law, and common physical scale.

**Two SWAP readings near resonance (hand derivation `ARGUED`, interval bounds `CERT`).** At a fixed height cutoff, nearby prime powers also control a pair of SWAP readings. Use the critical-line theorem [@thm-ou-ch03-imported-rh]. Use the cosine-cubed window of Chapter 3, §3.2. For each signed ordinate $|\gamma_i|\le8192$, counted with analytic multiplicity, write its weight as $w_i$. Use the same density matrix $\rho$ at both settings, with diagonal $p_i=q_iw_i/\sum_j q_jw_j$ and $1/2\le q_i\le3/2$. In each trial prepare two independent copies and apply $U(t)=\operatorname{diag}(e^{it\gamma_i})$ to one. The probability of the symmetric SWAP outcome is $S(t)=(1+\operatorname{Tr}(\rho U(t)\rho U(t)^*))/2$. [Window weights in Chapter 3](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

Set $c_0=(\log14)/2$. For the unknown branch $\sigma=\pm1$, the calibrated log-dilations are $t_\pm=(\sigma\pm1)c_0+\delta_\pm$, with $|\delta_\pm|\le1/1024$. The setting near zero retains a large phase overlap. The far setting is near $\pm\log14$. On taking the positive frequency, its band misses the prime powers. Doubling the frequency brings only $193,197,199$ into range, with the two outer primes confined to the edge of the window. The second harmonic bounds the far-side cosine's second moment through $\cos^2u=(1+\cos2u)/2$. Both settings share the same weight normalization. Both purity thresholds allow an absolute error of up to $0.033$ in each probability reading. With the elementary second-moment bound $1$, the calculation gives a sufficient purity threshold of $0.827766$. The second harmonic lowers it to $0.751747$.

For example, when $\operatorname{Tr}(\rho^2)\ge4/5$, the signed difference obeys $\sigma[S(t_-)-S(t_+)]\ge0.114253$. An error of up to $0.033$ in each probability leaves a signed difference of at least $0.048253$, so the sign of the measured difference identifies the branch. A single unshifted reading is even in $t$. A diagonal $\rho$ gives the same reading at every setting. [Explicit-formula bounds and rational check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7265705446)

**A shared omission set at an integer clock (hand derivation, `ARGUED`).** Use [@thm-ou-ch03-imported-rh] for the critical-line input and take an integer $N\ge3$. Set $t=(N(\log N)^{3/5})^{-1}$ and $s=\log N/(\pi MN)$, where $M=2+\gamma_{\mathrm{EM}}-\log(4\pi)$. The Li probability of a positive ordinate $\gamma$ of analytic multiplicity $m_\gamma$ is $2m_\gamma/[M(\gamma^2+1/4)]$. The two readings omit the same whole ordinates, of total probability at most $st^{3/2}$, and renormalize the retained law. The Fejér reading $X_N$ is the retained mean of $|N^{-1}\sum_{j=0}^{N-1}c_\gamma^{2j}|^2$ divided by $s$, with $c_\gamma=(\rho-1)/\rho$ and $\rho=1/2+i\gamma$.

Let $y>2$ solve $ye^{-y/2}=2/N$. Give equal weight to the two normalized complete Mangoldt readings $e^{-u/2}U(e^u)$ at $u=y\pm1/(2N)$. For each retained ordinate, allow the same free phase offset in both spectral cosines, keeping the remainder terms of the integrated formula. Subtract the maximum over these phases from $M$ and multiply the gap by $4\pi e^{y/2}/y^2$ to obtain the second reading $Y_N$. [Integrated explicit formula](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula)

The sharp-cutoff formula relates the Fourier error in counting a narrow band to the modes $k/N$ close to $\log q$. Group by reduced denominator and prime power, and sum the von Mangoldt weights in each group. On a set of integers of natural density one, this gives a limiting density of $3/(2\pi)$ in the local coordinates $v=N/(\gamma\sqrt{t})$ and $w=\operatorname{dist}(\gamma/N,(2\mathbb Z+1)\pi)/t$, after dividing Li mass by $st^{3/2}$. With weights $3$ and $2$, the local omission cost divided by $t$ tends to $v^2+w$. Its sublevel at $z$ has mass

$$
\frac{3}{2\pi}\int_0^{\sqrt z}(z-v^2)\,dv=\frac{z^{3/2}}{\pi}.
$$

Filling a unit of mass from the lowest cost up gives a cutoff of $\pi^{2/3}$ and a mean cost of $3\pi^{2/3}/5$. To pass from fractional filling to whole ordinates, measure mass in Li probability divided by $s$, so the omission budget is $t^{3/2}$. For fixed sufficiently large $q_0$, reserve ordinates with $N^2/2\le\gamma\le N^2$ and $\operatorname{dist}(\gamma/N,(2\mathbb Z+1)\pi)\le q_0t$. On the same density-one sequence, the rectangle count gives the reserve mass as $\sim 2q_0t/(\pi N)$, enough to replace a boundary atom of mass $O(t/N)$. In the reserve each atom weighs $O(N^{-3})$ and costs $O(t)$ per unit mass. Drop the last fractionally filled atom and refill with whole atoms from the reserve to within $O(N^{-3})$ of the budget. The additional cost is $O(t^2/N+N^{-3})=o(t^{5/2})$. Each reading optimized on its own can fill a unit of mass where its cost is arbitrarily small on this scale. Using a common set of ordinates to optimize $3X_N+2Y_N$ therefore costs an excess asymptotic to $(3\pi^{2/3}/5)t^{5/2}$ over the weighted optima from separate sets. [Derivation and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264889291)

**An endpoint example with two bandwidths.** Use [@thm-ou-ch03-imported-rh] for the critical-line input and count positive zeros with their analytic multiplicities $m_\gamma$. Set $\ell=\log2$ and $B=\log K/20$. Fix either $\alpha=1/3$ or $\alpha=-1/3$, and draw one integer $k$ uniformly from $K,\ldots,2K$ for both endpoints and both bandwidths. Set $U=2\pi(k+\alpha)/\ell$, use the right-closed window $(T_1,T_2]=(U,2U+\tau]$, and write $d=2\pi/(T_2-T_1)$.

Use the kernel $K_0(x)=3(\sin(x/4)/(x/4))^4/(8\pi)$, taking the sine ratio to be $1$ at the origin. The weighted cutoff corrections at bandwidths $B$ and $2B$ combine into $F(x)=x\int_x^{2x}K_0(y)\,dy$. The real endpoint readings are

$$
V_c=\sum_{\gamma>0}m_\gamma F\bigl(B(\gamma-T_c)\bigr)
\int_1^2\cos\bigl((\ell+ud)(\gamma-T_c)\bigr)\,du,\qquad c=1,2.
$$

Write $W_c=V_c-\mathbb E_K V_c$. The explicit formula gives $(4\pi B/9)^3\mathbb E_K[W_1^2W_2]=C(\tau)+O(B^{-1})$, uniformly on $0\le\tau\le1$. The two lower-endpoint log frequencies balance the doubled frequency from the upper endpoint, leaving powers of a single odd prime. With $r_p=p^{-3/2}e^{i\tau\log p}$ this gives

$$
C(\tau)=6\ell^3-2-2\Re\sum_{p>2}(\log p)^3
\sum_{m\ge1}\left(2m-1+\frac{2}{p-1}\right)r_p^m,
$$

Here $p$ runs over odd primes. Interval arithmetic gives $C(0.292431)<0<C(0.292434)$, and the slope and curvature bounds place the first positive root $\tau_*$ in this bracket, with $91<C'(\tau)<92$ throughout. Since $F(0)=0$ and the zero sums converge locally uniformly, the readings stay continuous when the upper endpoint passes through a multiple zero. For sufficiently large $K$, some $\tau_K$ in the bracket makes the empirical mixed third moment exactly zero, with $|\tau_K-\tau_*|=O(1/\log K)$. [Derivation and interval replay](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264162461)

**A first-order phase correction with three bandwidths (hand derivation).** Keep the shared integer block, and the right-closed endpoints. Take $K=\lceil e^{49200}\rceil$ and $b=2112$. Set $D(x)=\mathbf1_{x>0}-\int_{-\infty}^x K_0(y)\,dy$ and $G(x)=x[-D(x)+9D(2x)-8D(4x)]$. In the endpoint formula replace $F(Bs)$ by $G(bs)$ at $s=\gamma-T_c$. Scale the readings by $4\pi b/9$ and retain $0<\gamma\le100K$ in the main zero sum. At each endpoint average two linear exposures before forming the mixed third moment. Their fractional offsets in the second frequency are $r_c(k)\pm h_c(k)$, with $|h_c(k)|\le1$, $|r_c(k)|\le R$, total variation at most $2R$ for each $r_c$ on the block, and $R\le e^{-b/8}/[50(50000b\log(104K))^{3/2}]$.

Let $X,Y$ be the two nominal endpoint readings, let $E$ average over the shared integer block, and write $Z^\circ=Z-EZ$. Separately prescribe the recordwise perturbation $(X,Y)\mapsto(X+\epsilon Xr_1,Y+\epsilon Yr_2)$. The first-order correction is the derivative at $\epsilon=0$ of $E[((X+\epsilon Xr_1)^\circ)^2(Y+\epsilon Yr_2)^\circ]$. Applying it to an exposure with a frequency offset requires a calibration relating that offset to these two record perturbations. To calculate its arithmetic proxy, average over the product of prime phases. Comparing that proxy to the empirical integer-block derivative also requires a deterministic bound on their difference. In the product calculation use the same prime cutoff $\log p\le260+\xi$ at both endpoints, where $\xi$ is the sum of $198$ independent uniform variables on $[0,1/198]$. A prime then has the same omission probability in the variance, covariance, and mixed third moment. To see the degree-five term in the flat part of the Fourier band, set $t=\log p$ and $x=p^{-1/2}$, and let $\theta$ denote the uniform phase at the lower endpoint. Its first and third harmonics pair with the first harmonic at the upper endpoint. For either order of the lower harmonics the phase average is

$$
\mathbb E_\theta[\cos\theta\cos(3\theta)\cos(2\theta+\tau t)]
=\tfrac14\cos(\tau t).
$$

The two orders and the three harmonic amplitudes give $-4t^3x^5\cos(\tau t)$. Evaluating the correction with finitely many auxiliary zeros also requires a bound on the tail of the zero sum. For $g(s)=e^{s/2}\sum_j\mu(j)f(js)$, substituting $t=js$ in its cosine transform gives frequency $\gamma/j$ in the $j$th term. For example, in the low variance profile of this smoothing window, take the 642nd positive zero $\gamma\approx991.374294$ and $j=2$, and put $u=(1-1/(2j)+i\gamma/j)/198$. The single uniform-density factor $\lvert(1-e^{-u})/u\rvert$ is approximately $0.75714$, above $1/3$. A uniform precision guarantee at this cutoff therefore requires a tail bound covering all of these dilated frequencies. [Frequency calculation and interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7268343021)

### Complete prime tails and predetermined rational Robin certificates {#sec-ou-appc-robin-explicit-precision}

**Manual deduction (`ARGUED`).** Fixed-window estimates control selected spectral readings. Using the complete prime tail answers a different precision question: for each $n>5040$, can one prescribe a finite index at which the existing rational judge succeeds? We give such an index, without restricting prime rank or exponents. Write $\sigma(n)=\sum_{d\mid n}d$, let $\omega(n)$ count distinct prime factors, let $\gamma$ be Euler's constant, and define

$$
\mu(n)=\gamma+\log\log\log n-\log(\sigma(n)/n),\qquad
\Delta(n)=e^\gamma n\log\log n-\sigma(n).
$$

We prove $\mu(n)>1/(4000n)$ and $\Delta(n)>1/4000$, then construct a successful certificate with index at most $400000(n+1)^2$. We also give an index depending only on a bound for $\omega(n)$. These are finite index bounds, without a practical running-time claim.

**Sources and dependencies.** [Levent Alpöge's frozen classical RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis), through [`RHSharpActualEnvelope.on_line`][ou-rh-line], places every actual zero on real part $1/2$. We use it in three places: the existing all-integer positivity theorem `effective_robin_margin` ensures attainment of a perturbed minimum; the Abel and root estimates for the large prime band provide a uniform arithmetic reserve; and `actual_weighted_tail_lower` bounds the complete weighted tail. [Chapter 22's full-rank interface](https://github.com/the-omega-institute/trureturing-books/blob/cc677c03d6ede9b1c446fd12213a074834accbc6/books/quantum-geometry/en/ch22-s04-critical-line-and-rh.md#thm-robin-of-rh) already gives the original Robin inequality. The addition here is a predetermined successful precision. The frozen RH and effective Robin declarations record `{Classical.choice, Quot.sound, propext}`. The perturbation and index construction below are additional written mathematics, not new frozen declarations or an `axioms=[]` proof.

**1. Two uniform reserves extracted from the actual proof.** For $z\ge100$, put

$$
\begin{aligned}
D(z)&=\sqrt z\log z,&P_z&=\{p\text{ prime}:p\le z,\ p^2>2z\},\\
w_p&=\frac{p-2}{2(p-1)p^2},&B(z)&=D(z)\sum_{p\in P_z}w_p,\\
A(z)&=\frac1{20}\left(1+\frac1{\log z}\right)+\frac2{\sqrt z},&
C(z)&=\frac{1+1/\log z}{8z\sqrt z}.
\end{aligned}
$$

The five closed intervals in [`EffectivePrimeBandCertificates.interval_certificate`][ou-band] use the following $(L,U,r,\ell;P)$. On each interval, $P\subseteq P_z$, $r\le\sqrt z$, $\ell\le\log z$, and every omitted prime weight is nonnegative:

- $(100,144,10,115129/25000;\ \{17,19,23,29,31,37,41,43\})$;
- $(144,264,12,24849/5000;\ \{23,29,31,37,41,43,47,53,59,61,67,71,73\})$;
- $(264,800,16,557593/100000;\ \{41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137\})$;
- $(800,2000,28,33423/5000;\ \{67,71,73,79,83,89,97,101,103,107\})$;
- $(2000,10000,44,760089/100000;\ \{149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277\})$.

Each row has $r^2\le L$, and every listed prime satisfies $p\le L$ and $2U<p^2$. The source's eight-term atanh certificates supply the logarithm bounds. Exact rational subtraction gives, in each row,

$$
r\ell\sum_{p\in P}w_p-\left[\frac1{20}(1+1/\ell)+\frac2r+
\frac{1+1/\ell}{8Lr}\right]>\frac1{1000}.
$$

Retaining this difference in the proof of `interval_certificate` covers $100\le z\le10000$. For $z\ge10000$, `normalized_square_band` in [`RobinEffectiveLargeBand`][ou-large], together with $w_p\ge(49/100)p^{-2}$, gives $B(z)\ge17692481023/192060000000$. Its `cutoff_geometry` gives $\log z\ge9$ and $\sqrt z\ge100$, so

$$
B(z)-A(z)-C(z)\ge\frac{17692481023}{192060000000}
-\left[\frac1{20}\frac{10}{9}+\frac2{100}+\frac{10/9}{8\cdot10000\cdot100}\right]
=\frac{265104529}{16005000000}>\frac1{1000}.
$$

This uses the actual cutoff $10000$ and the $j=2,4,6,10$ weighted corrections in `RobinEffectiveAbel`. It retains inequalities inside the proof rather than reading a quantitative claim into its positivity statement.

The second reserve is

$$
n>5040,\quad \log n\le101\quad\Longrightarrow\quad\mu(n)>1/4000.
$$

First retain $\sigma(n)/n<(89/50)\log\log n$ in the existing proof for at most eight prime factors. The normal-form table in [`FewDistinctPrimes`][ou-few] gives $\sigma(m)/m\le K/100$ on twelve intervals, with a lower bound $\ell$ for the logarithm of the logarithm at each left endpoint and $K/100\le(89/50)\ell$. Its twelve pairs $(K,\ell)$ are

$$
\begin{gathered}
(381,1071/500),(395,111/50),(411,1157/500),(425,2389/1000),\\
(436,2451/1000),(452,2541/1000),(471,53/20),(490,1379/500),\\
(513,577/200),(530,149/50),(549,386/125),(568,639/200).
\end{gathered}
$$

They cover the original normal-form intervals with successive left endpoints $5040,10080,25200,55440,110880,332640,1441440,7207200,61261200,367567200,3491888400,41902660800$, up to $10^{12}$. The saturation branch $m\ge10^{12}$ uses $(K,\ell)=(585,3317/1000)$. The normal form has $m\le n$ and no smaller divisor ratio, so the bound transfers to the original integer. If $m\le5040$ and $n\ge6000$, use $403/105<(89/50)(54/25)$. If $5040<n<6000$ has a prime factor $p\ge13$, the existing coprime split into $p^a$ and a cofactor below $462$ gives $\sigma(n)/n\le169/48<(89/50)(1071/500)$.

The remaining $11$-smooth branch uses the seven rows of [`ElevenSmooth.finish`][ou-eleven]: $(K,\ell)=(375,1071/500),(387,111/50),(406,229/100),(419,1179/500),(426,121/50),(440,62/25),(455,259/100)$, with left endpoints $5040,10000,20000,40000,80000,160000,640000$; from $4194304$ onward use $77/16<(89/50)(271/100)$. When $v_{11}=0$, the three rows of [`SevenSmooth`][ou-seven] on $[5040,10000)$, $[10000,20000)$, and $[20000,131072)$ have divisor-ratio ceilings $381/100,197/50,407/100$, paired with strict logarithm lower bounds $1071/500,111/50,229/100$, respectively; the saturation branch from $131072$ uses $35/8<(89/50)(123/50)$. Here the second coordinate denotes the existing strict logarithm bound. Every row holds before replacing the coefficient by $e^\gamma$.

The source bound $\gamma>5772155/10000000$ and the first six exponential terms give $e^\gamma>1781/1000$. Therefore the entire at-most-eight-prime domain satisfies

$$
\mu(n)>\log(1781/1780)\ge1/1781>1/4000,
$$

using $\log(1+t)\ge t/(1+t)$. The coefficient $89/50$ is used here for the finite base. The full-rank target retains $e^\gamma$. The [Gronwall lower envelope in Chapter 22](https://github.com/the-omega-institute/trureturing-books/blob/cc677c03d6ede9b1c446fd12213a074834accbc6/books/quantum-geometry/en/ch22-s04-critical-line-and-rh.md#rem-robin-criterion-literature) supplies arbitrarily large violations of any fixed smaller coefficient: choose $\varepsilon>0$ with $(1-\varepsilon)e^\gamma>89/50$.

The rest of the finite-height argument uses [`RobinRow01`][ou-row01] and [`EffectiveRobinTangentRows`][ou-rows]. Write $J_q(m)=W(m)-q\log m$, where $W(m)=\log(\sigma(m)/m)$, and $\theta(H)=\gamma+\log\log H$. Row 01 has optimizer $R=321253732800$ and price $q_0=2565510579241/250000000000000$, with $\theta(H)-q_0H-J_{q_0}(R)>1/80$ on $22\le H\le36$. For $q\ge q_0$, every strict or maximal optimizer endpoint $E>5040$ divides $R$. If it has at least nine prime factors, it has exactly the nine primes of $R$, so $223092870\mid E$; otherwise the preceding bound applies. In the nine-prime case, $q\ge q_b$ would force $E\mid55440$, a contradiction, where $q_b$ is the original boundary price. Thus $q<q_b$, giving $5040\mid E$ and then $5354228880=\operatorname{lcm}(5040,223092870)\mid E$. Hence $22<\log E<36$, and the Row 01 support gives $\mu(E)>1/80$.

The concavity inequality in [`ActualRobinInterval.optimizer_interval_transfer`][ou-interval] preserves the minimum of the two endpoint reserves, including coincident endpoints and simultaneous prime-layer ties. Its `coverage_above_5040` first covers $n\le55440$, where there are at most eight prime factors. For $55440<n\le R$, let $B\le n\le U$ be the same-price endpoints. If $q\ge q_0$, apply the endpoint bound just obtained. If $q<q_0$, cross-price divisibility gives $R\mid B$; since $B\le n\le R$, this forces $n=R$. The common reserve $1/4000$ therefore holds for all $5040<n\le R$; this argument retains quantitative endpoint reserves rather than transferring positivity alone.

The remaining heights are covered by three support lines: Row 01 covers $[22,36]$, Row 02 covers $[36,70]$, and Row 03 covers $[70,101]$. The latter two prices are $9793/2000000$ and $54619/25000000$, with objective upper bounds $2093793/1250000$ and $233587/125000$. Retaining their rational logarithm bounds gives the four endpoint differences

$$
22517/10000000,\quad11981/2000000,\quad21507/10000000,\quad214953/12500000,
$$

all greater than $1/4000$. Concavity of $\theta$ and full-integer objective support preserve the endpoint minimum throughout each closed interval. Since $\log R>22$, no lower-height gap remains when $n>R$. This completes every boundary case of the second reserve.

**2. Attainment of the perturbed minimum.** Put $c=1/4000$ and $F(n)=\mu(n)-c/n$, always on integers $n>5040$. Suppose $F\le0$ somewhere. If there are no negative values, an equality witness is already a global minimum. If $F(n_0)=a<0$, the existing effective Robin theorem gives $\mu(m)>0$ for every $m>5040$, so $F(m)>-c/m>a/2$ whenever $m>2c/(-a)$. A finite integer segment containing $n_0$ and extending beyond this bound therefore has a minimum $N$ that is also global, with $F(N)\le0$. The finite-height reserve forces $H=\log N>101$. This hypothetical minimum never enters the certificate formula.

**3. Support over every positive integer at the new price.** Put

$$
\phi(h)=\gamma+\log\log h-ce^{-h},\qquad
q=\phi'(H)=\frac1{H\log H}+ce^{-H}>0.
$$

For $h>1$, $\phi''(h)=-(\log h+1)/(h^2(\log h)^2)-ce^{-h}<0$. Combining $F(N)\le F(m)$ with strict tangency gives $J_q(m)<J_q(N)$ for every $m>5040$ distinct from $N$. This includes distinct integers with equal $F$ values.

Let $B_0=55440$ and $q_b$ be the original boundary optimizer and price whose full-positive-integer support is used in [`ActualBalancedExtremizer`][ou-minimum]. Since $e^{101}>101^3/6>55440$, we have $B_0<N$. Combining $J_q(B_0)<J_q(N)$ with $J_{q_b}(N)\le J_{q_b}(B_0)$ gives

$$
0<J_q(N)-J_q(B_0)\le(q_b-q)(\log N-\log B_0),
$$

so $q<q_b$. For every $1\le m\le5040$,

$$
J_q(m)-J_q(B_0)=J_{q_b}(m)-J_{q_b}(B_0)
 +(q_b-q)(\log m-\log B_0)<0.
$$

Thus $N$ is the unique optimizer over **all positive integers**, including $m=1$. Optimality of the existing strict and maximal layer inventories identifies both with $N$. If a prime-layer marginal equalled $q$, the strict inventory would exclude that layer and the maximal inventory would include it, contradicting equality of their integers. All layer ties are therefore excluded. We have not applied the old failure selector, whose premise is the original $\mu\le0$.

Explicitly, for a prime $p$ and $k\ge1$, define the layer marginal

$$
m_{p,k}=\frac{\log[(1-p^{-(k+1)})/(1-p^{-k})]}{\log p}.
$$

The objective $J_q(m)$ is the sum of $(m_{p,k}-q)\log p$ over its occupied layers. For fixed $p$, the marginals strictly decrease with $k$, and $0<m_{p,k}\le1/(p^k\log p)$: the added term $p^{-k}$ divided by the preceding geometric sum is at most $p^{-k}$, so apply $\log(1+x)\le x$. For $q>0$ only finitely many layers are nonnegative. First $p\log p\le1/q$ bounds the primes, then each $k$ is bounded. The strict inventory includes every layer with $m_{p,k}>q$, and the maximal inventory includes every layer with $m_{p,k}\ge q$; both select a prefix on each prime axis. Maximizing each of these finitely many positive contributions and excluding every negative contribution proves that both integers optimize $J_q$ over all positive integers. Thus using the existing inventories introduces no additional optimizer-existence or reachability premise.

**4. Cutoff, support, and the wider curvature allowance.** Set $f(t)=\log(1+1/t)/\log t$. It is continuous and strictly decreasing for $t>1$ ([`ActualBalancedCutoff.firstLayerPrice_strictAnti`][ou-cutoff]). Clearly $f(H)<1/(H\log H)<q$. Using $\log(1+x)>2x/(2+x)$ gives

$$
f(H-1)>\frac1{(H-1/2)\log H}>
\frac1{H\log H}+\frac1{2H^2\log H}>q.
$$

The last step follows from $e^H>H^3/6$ and $12c\log H<H$, the latter following from $12c<1$ and $\log H<H$. Continuity and strict monotonicity give a unique $z\in(H-1,H)$ with $f(z)=q$. The first-layer marginal is $f(p)$, so the maximal inventory includes that layer exactly when $q\le f(p)$, equivalently $p\le z$. Thus $N$ has exactly the prime support $P(N)=\{p\text{ prime}:p\le\lfloor z\rfloor\}$. A prime $z$ would give a tie already excluded above.

Put $a=H-z\in(0,1)$, so $z>100$, and set

$$
\mathcal K=\log\log z+\frac a{z\log z}-\log\log(z+a).
$$

The original half-unit shift must now be widened to a unit shift. Put $u=a/z$ and $v=\log(1+u)/\log z$, so $0\le v\le u/\log z$. Applying $\log(1+x)\ge x-x^2/2$ twice gives

$$
\begin{aligned}
0<\mathcal K&\le\frac u{\log z}-\frac{u-u^2/2}{\log z}+\frac{u^2}{2(\log z)^2}\\
&=\frac{a^2(\log z+1)}{2z^2(\log z)^2},\\
D(z)\mathcal K&<4C(z).
\end{aligned}
$$

Strict tangency gives positivity. The quadratic upper bound is the intermediate inequality `hquad` in [`CurvatureCorrectedArithmeticSurplus`][ou-curvature]: its derivation does not use $a<1/2$, which enters only the subsequent old constant. Here $a^2<1$ pays for four times the curvature allowance.

**5. The original margin at the same integer.** Under $z\ge4$, $N>0$, and the exact prime support above, [`CompleteSignedLedger.robin_margin_eq_complete_signed_ledger`][ou-ledger] gives

$$
\mu(N)=T(z)+S(z,N)-\mathcal K.
$$

Here $T(z)=\int_z^\infty(\psi(t)-t)(\log t+1)/(t^2(\log t)^2)\,dt$ is the complete weighted tail. The full arithmetic surplus $S(z,N)$ is [`EffectivePrimeSquareSurplus.arithmeticSurplus`][ou-surplus]: the Euler-layer tail plus $(\log N-\psi(z))/(z\log z)$ minus the complete prime-power residual. Here $\psi(t)=\sum_{p^k\le t}\log p$. More explicitly, writing $v_p(N)$ for the prime valuation,

$$
\begin{aligned}
\tau(N)&=-\sum_{p\mid N}\log(1-p^{-v_p(N)-1}),\\
R(z)&=\sum_{p\le z}\ \sum_{\substack{k\ge2\\p^k>z}}\frac1{kp^k},\\
S(z,N)&=\tau(N)+\frac{\log N-\psi(z)}{z\log z}-R(z).
\end{aligned}
$$

The outer sums run over primes, and each inner sum converges absolutely since $p\ge2$. The identity retains every prime-power layer. The source's `prime_band_le_full_surplus` gives $D(z)S(z,N)\ge B(z)$, while the actual weighted zero estimate [`actual_weighted_tail_lower`][ou-weighted] gives $D(z)T(z)\ge-A(z)$. Consequently

$$
D(z)\mu(N)>B(z)-A(z)-4C(z)>\frac1{1000}-3C(z)>
\frac{17}{32000}.
$$

Indeed $z>100$, $\log z>4$, and $\sqrt z>10$, so $C(z)<1/6400$. But $F(N)\le0$ gives $\mu(N)\le c/N$, and $D(z)<z^2<H^2<e^H=N$, giving $D(z)\mu(N)<c=8/32000$, a contradiction. Hence $\mu(n)>1/(4000n)$ for every $n>5040$, with equality failures included. The original additive normalization is

$$
\Delta(n)=\sigma(n)(e^{\mu(n)}-1)\ge\sigma(n)\mu(n)>1/4000,
$$

since $\sigma(n)\ge n$. The quantities $\mu$ and $\Delta$ are different margins.

**6. Explicit rational inputs for the existing judge.** Take $s=100000(n+1)^2$ and $K=4s$. For rational $1\le x\le s$, let $k$ be the greatest $0\le i\le s$ with $2^i\le x$, and put $y=x/2^k$. Since $2^s>s$, we have $k<s$ and $1\le y<2$. Define

$$
\begin{aligned}
T_K(y)&=2\sum_{j=0}^{K-1}\frac{((y-1)/(y+1))^{2j+1}}{2j+1},\\
L_s(x)&=k[T_K(3/2)+T_K(4/3)]+T_K(y),\\
U_s(x)&=L_s(x)+(2k+1)9^{-K}.
\end{aligned}
$$

[`RobinRationalBasis.log_expansion_remainder_bound`][ou-rational] gives $0\le\log y-T_K(y)\le9^{-K}$ by substituting $0\le t<1/3$ in its remainder $2t^{2K+1}/((2K+1)(1-t^2))$. The identity $\log2=\log(3/2)+\log(4/3)$ removes the error floor of a fixed decimal bracket. Thus $L_s(x)\le\log x\le U_s(x)$. Since $9^K\ge K^2$ and $k\le s$, the width is at most $3/(16s)$. The integer-power inequality follows by induction from $K=1$; no large power needs evaluation.

With $H_s=\sum_{j=1}^s1/j$, construct

$$
\begin{aligned}
\Gamma&=[H_s-U_s(s)-1/(2s),\ H_s-L_s(s)-1/(2(s+1))],\\
a_n&=L_s(n),\quad b_n=U_s(n),\\
\Lambda&=[L_s(a_n),\ U_s(b_n)].
\end{aligned}
$$

The same source's `eulerMascheroni_remainder_bounds` gives $1/(2(s+1))<H_s-\log s-\gamma<1/(2s)$. Thus $\Gamma$ contains $\gamma$ and $0\le\gamma-\Gamma.lower<1/s$. Since $n>5040$, we have $1<a_n\le b_n<n\le s$: use $\log n>\log5040>2$, width less than $1$, and $\log n<n-1$. Every nested call is therefore in the stated domain. The derivative of $\log$ on $[a_n,b_n]$ is at most $1$, so $\Lambda$ contains $\log\log n$, with downward error at most the sum of two logarithm widths, $3/(8s)<1/s$. The bounds $\gamma>5772155/10000000$ and $\log\log n>1071/500$ make both lower endpoints nonnegative, with $g=\Gamma.lower\in[0,1]$.

Put $E=\sum_{j<K}g^j/j!$, $\ell=\Lambda.lower$, and $L=\log\log n$. Successive exponential tail terms have ratio at most $1/(K+1)$, so $0\le e^g-E\le2/K!\le1/(2s)$, using $K!\ge K=4s$. Together with $e^\gamma<3$ and the mean value theorem, this yields $0\le e^\gamma-E<4/s$. Therefore

$$
0\le e^\gamma nL-En\ell<\frac{n(4n+3)}s\le\frac7{100000},\qquad
En\ell-\sigma(n)>\frac1{4000}-\frac7{100000}=\frac9{50000}>0.
$$

Here $0\le E<3$ and $0<L<n$. The existing `RobinPositiveJudge n K Γ Λ` checks exactly the two endpoint orderings, nonnegativity of the two lower endpoints, and $\sigma(n)<\operatorname{expPartial}(g,K)n\ell$; its `expPartial` is precisely $E$. All conjuncts hold, with index $K=400000(n+1)^2$. The harmonic term count and each series term count are bounded by this index. The construction is a total finite formula, not a search until success.

**7. A finite head and saturation tail depending only on rank.** For any $r\in\mathbb N$, put

$$
B_r=2^{\,2^{\,4(2^r+1)}},\qquad K_r=400000(B_r+1)^2.
$$

For an input $n>5040$ with $\omega(n)\le r$, if $n<B_r$, use Step 6 with the common values $s=100000(B_r+1)^2$ and $K=K_r$. The same error bound remains below $7/100000$. If $n\ge B_r$, take $\Gamma=[0,1]$, $\Lambda=[2^r+1,n]$, and `terms` $=1$. The finite Euler product gives

$$
\frac{\sigma(n)}n=\prod_{p\mid n}\sum_{j=0}^{v_p(n)}p^{-j}
\le\prod_{p\mid n}\frac p{p-1}\le2^{\omega(n)}\le2^r.
$$

This is the existing `factor_repr`/`geomProd_le` saturation argument applied to an arbitrary finite prime support, with no exponent cap. Also $\log2>2/3$ and $\log\log2>-1$, so $\log\log B_r=4(2^r+1)\log2+\log\log2>2^r+1$. The brackets are valid, $\operatorname{expPartial}(0,1)=1$, and $\sigma(n)\le2^rn<n(2^r+1)$ makes the judge succeed. There are no inputs with $r=0$ and $n>5040$; equality $n=B_r$ uses the tail branch. The construction handles the supplied integer directly, without enumerating the integers below $B_r$. Every finite rank is covered. Strict zero-axiom formalization remains `OPEN`, and the four physical zero-fit obligations remain at `0/4`.

[ou-rh-line]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Weil/Mertens/IntegratedExplicit/RHSharpActualEnvelope.lean
[ou-band]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/PriceRecord/Effective/EffectivePrimeBandCertificates.lean
[ou-large]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/PriceRecord/Effective/RobinEffectiveLargeBand.lean
[ou-few]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/FewDistinctPrimes.lean
[ou-eleven]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/ElevenSmooth.lean
[ou-seven]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/SevenSmooth.lean
[ou-row01]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/Finite/RobinRow01.lean
[ou-rows]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/Finite/EffectiveRobinTangentRows.lean
[ou-interval]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/ActualRobinInterval.lean
[ou-minimum]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/PriceRecord/ActualBalancedExtremizer.lean
[ou-cutoff]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/PriceRecord/ActualBalancedCutoff.lean
[ou-curvature]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/PriceRecord/CurvatureCorrectedArithmeticSurplus.lean
[ou-ledger]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/PriceRecord/CompleteSignedLedger.lean
[ou-surplus]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/PriceRecord/Effective/EffectivePrimeSquareSurplus.lean
[ou-weighted]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Weil/Mertens/IntegratedExplicit/RobinActualWeightedBound.lean
[ou-rational]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/GoldenResource/RobinRationalBasis.lean

## C.2 Bounds for the Brackets and Fourier Sums {#bounds-for-the-brackets-and-fourier-sums}

Use unit-period coordinates and the supremum distance on the torus. The threshold $F=\sin^2p\sin^2q|\sin v|$ has Lipschitz constant at most $6\pi$ on the three-dimensional base, with the angles in radians. A tube of radius $r$ about the seam $u=0$ has vertical width at most $2r$. The tube about the graph $u=F$ has width at most $2(1+6\pi)r$ in each vertical fiber. The tube about $\partial W$ thus has volume less than $42r$.

**One-sided error at a given fourth-phase bandwidth (hand derivation).** Let $e_K^+$ and $e_K^-$ be the infima of the $L^1$ distances from $\mathbf1_W$ to its pointwise majorants and minorants, respectively, for normalized Haar measure. Each vertical slice is a real trigonometric polynomial of degree at most $K$. Its coefficients may be arbitrary integrable functions of the base point. In this class $K e_K^\pm\to1$ on each side.

Fix a slice of height $0<f=F(p,q,v)<1$. For every integer $n>K$, the finite geometric sum gives exact quadrature on the points $j/n$ for $0\le j<n$. Continuity forces a majorant to be at least one on the closed arc $[0,f]$ and a minorant to be at most zero at both endpoints. Counting grid points therefore gives the respective lower bounds on the slice errors

$$
\frac{\lfloor nf\rfloor+1-nf}{n},
\qquad
\frac{nf-\lceil nf\rceil+1}{n}.
$$

For example, $K=4$, $n=5$ and $f=2/5$ give $1/5$ on both sides. Maximize each bound over $K<n\le K+\lfloor\sqrt K\rfloor$. For rational $f$, this block eventually contains a multiple of its denominator. For irrational $f$, density of the irrational rotation makes the largest circular gap among its first $\lfloor\sqrt K\rfloor$ multiples tend to zero. Translation by $Kf$ preserves these gaps, so each numerator can approach one. We have $K/n\to1$ uniformly in the block, and the slices $F=0,1$ have zero base measure. Bounded convergence applied to the two explicit lower bounds multiplied by $K$ gives a liminf of at least one on each side.

For the matching upper bound, take the periodic sawtooth $s(t)=t-1/2$ on $0<t<1$ and put $n=K+1$. Choose a real trigonometric polynomial $B$ of degree at most $n-1$ matching $s$ and its derivative at $j/n$ for $1\le j<n$, with $B(0)=1/2$. The homogeneous interpolation conditions impose $2n-1$ zeros counted with multiplicity, more than any nonzero polynomial of this degree can have. The $2n-1$ linear conditions thus determine $B$ uniquely. On $(0,1)$ the derivative $B'-1$ vanishes at the $n-1$ interpolation nodes. Since $(B-s)(1^-)=0$, Rolle's theorem supplies one more zero between each successive pair of nodes from the first one through $1$. The derivative has mean $-1$, and these exhaust its $2n-2$ possible zeros. The interior contacts of $B-s$ are double, and any additional contact would force another derivative zero by Rolle's theorem. Starting from $(B-s)(0^+)=1$ gives $B\ge s$, and grid quadrature gives $\int_0^1 B=1/(2n)$. The majorant $f+B(u-f)+B(-u)$ and minorant $f-B(f-u)-B(u)$ now have mean error exactly $1/n$ on each side. Indeed $s(u-f)-s(u)=\mathbf1_{[0,f)}(u)-f$ away from the endpoints. Continuity extends the bounds to both endpoints. The empty and full slices admit constant brackets.

A finite-bandwidth version bounds the base measure on which $F$ lies near a rational with small denominator. For $m=\lfloor K^{1/5}\rfloor\ge10$ it gives $K e_K^\pm\ge(1-3/m)(1-9/m)/(1+1/m)$. [Derivation of the finite-bandwidth estimate](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7250202388)

**One-sided error with a bandwidth bound in all four coordinates (hand derivation).** A steep part of the threshold graph can meet more horizontal slices than vertical ones. Let $E_K^\pm$ denote the two error infima above with the additional frequency restriction $\|k\|_\infty\le K$. Write $(p,q,v)=2\pi a$ and take derivatives in the unit-period base coordinates $a=(x,y,z)$. On each side,

$$
\liminf_{K\to\infty}K E_K^\pm\ \ge\
C_W=\frac12\left(1+\int_{\mathbb T^3}\max(1,|F_x|,|F_y|,|F_z|)\,da\right)>1.73005 .
$$

Each jump contributes half a grid spacing. Fix a coordinate direction. On almost every fiber the window is a finite union of arcs. Write $b_1,\ldots,b_J$ for their jump points and take a nonnegative trigonometric test polynomial $h$ of degree at most $d$ in this coordinate. To isolate the jump at $b_j$, put $v_j(t)=\cos^{2m}(\pi(t-b_j))$ and $w_j=v_j\prod_{\ell\ne j}(1-v_\ell)$. The sum of the $w_j$ is at most one (the probability of exactly one success in independent trials), and $w_j(b_j)\to1$. For a majorant $P$, a grid of $n=K+d+mJ+1$ points starting at $b_j$ integrates $Phw_j$ exactly. Continuity lets us count the occupied side at each jump. Cut the circle at $b_j$ and apply the composite trapezoidal rule to $hw_j\mathbf1_W$. At every other jump the weight and its first derivative vanish, giving an $O(n^{-2})$ quadrature error. At $b_j$ the trapezoidal rule uses the average of the two limits. Counting the full occupied value adds $h(b_j)w_j(b_j)/(2n)$. Sum over $j$, let $K\to\infty$, then let $m\to\infty$. This gives $\liminf K\int h(P-\mathbf1_W)\ge\sum_j h(b_j)/2$. For a minorant apply the argument to $1-P$ on the complement.

Integrate over the transverse coordinates using Fatou's lemma, once for each direction. Along a sequence approaching a finite liminf, the positive error measures multiplied by $K$ have bounded mass. Every weak limit dominates half the jump count times transverse measure in each direction, since squares of trigonometric polynomials approximate nonnegative continuous tests uniformly. Vertical slices give $da/2$ on each of the two surfaces, the seam and the graph. Along base coordinate $i$, the change of variables $u=F(a)$ on each monotone segment gives density $|F_i|/2$ on the graph relative to $da$. The seam meets the graph over a null set of base points. Partition the graph by which coordinate gives the largest density, count each piece once, and add the seam to obtain $C_W$.

Already $\int |F_x|\,da=4/\pi$ gives $C_W\ge1/2+2/\pi>1$. The numerical lower bound above uses rational quadrature on $128^3$ cells after folding the three angles into $[0,\pi/2]$. In each cell of width $s$, choose the component attaining the maximum at the midpoint and bound its mean over the entire cell. For the product of $\sin(2p)$, $\sin^2 q$ and $\sin v$, the exact cell averages of the factors give at least $(1-3s^2/8)$ times the midpoint value. The same bound holds for the other two derivatives. [Cell inequalities and rational calculation](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7250328452)

For $K\sim\alpha\log T$ with $\alpha>0$, the total count of positive zeros with multiplicity satisfies $N(T)\sim T\log T/(2\pi)$. With only the vertical bandwidth restricted, the optimal mean term is $(1+o(1))T/(2\pi\alpha)$ on each side. Estimating the mean term separately at the four-coordinate bandwidth gives $\liminf N(T)E_K^\pm/T\ge C_W/(2\pi\alpha)$ on each side. Whether four-coordinate brackets can attain $C_W$ remains open. The actual counting remainder used for the inverse-square tail law in Chapter 12 includes the signed contributions of the nonzero Fourier modes. An $o(T)$ remainder for the fixed window remains open.

For $K\ge1$ set $n=\lfloor K/2\rfloor+1$. Let $J$ be the product of four normalized squared Fejér kernels. The integral of each squared kernel before normalization is $(2n^2+1)/(3n)$. The inequality $\sin(\pi t)\ge2t$ for $0\le t\le1/2$ and a union bound give mass at most $\min(1,1/(4n^3r^3))$ outside the box of radius $r$. Put $\phi(z)=(1+n\,d(z,\partial W))^{-2}$. Then $|J*\mathbf1_W-\mathbf1_W|\le4\phi$. The box of radius $1/n$ has mass at least $3/4$, and shifts within this box preserve at least one-quarter of $\phi(z)$. Therefore $P_K^\pm=J*\mathbf1_W\pm32J*\phi$ bracket the indicator pointwise and have frequencies $\|k\|_\infty\le K$. The tube bound gives $\int\phi\le42/n$ and hence

$$
\|P_K^\pm-\mathbf1_W\|_1\le3024/K,\qquad
\|P_K^\pm-\mathbf1_W\|_2\le400/\sqrt K,\qquad
\|P_K^\pm\|_\infty\le33.
$$

The analogous brackets of degree $M-1$ bound the Fourier tail of $\mathbf1_W$. The coefficient $\ell^2$ norm of either degree-$K$ bracket on $M\le\|k\|_\infty<2M$ with $M\le K$ is at most $1000/\sqrt M$. For $M=1$, use the bound on the full norm.

Write $y=\log T\ge24000$ and $K=\lfloor y/12000\rfloor$. The field norm bound in Chapter 12 gives spacing greater than $2T^{-1/3}$ between distinct positive frequencies, $1/|\lambda_k|\le T^{1/6}$ for nonzero modes, and $e^{|\lambda_k|}\le T^{1/500}$. Use the critical-line theorem and divide the Landau estimate by $\sqrt x$. After weighting by Fourier coefficients of total absolute mass at most $33(2K+1)^2$, the error terms and main terms with $|\lambda_k-\log q|\ge T^{-1/3}$ together cost at most $3\cdot10^{10}y^4e^{-2y/3}T<T$.

Each prime power matches at most one positive frequency close to resonance. In the shell $M=2^r$ there are at most $S=(5M)^4$ matching integers. Since $\log^2 n/n$ decreases for $n\ge S$, splitting at $S$ gives $\sum_q\Lambda(q)^2/q\le\log^2 S(2+\log S)$. Near resonance $1/x\le e/q$. Cauchy–Schwarz and the shell norm bound give a positive-frequency contribution divided by $T$ of at most $10^6(r+1)^2\,2^{-r/2}$ per shell. Negative frequencies contribute the conjugate. Since $\sum_{r\ge0}(r+1)^2\,2^{-r/2}<100$, the near-resonance terms cost at most $2\cdot10^8T$.

Here $K\ge y/24000$ and $N(T)\le Ty$, so the error in the constant term is at most $96\cdot10^6T$. Substituting $\mu(W)=1/(2\pi)$ and the explicit total-zero count adds less than $T$. For $1\le T\le e^{24000}$ the same count and $0\le A_W(T)\le N(T)$ already bound the error by $10^5T$, using $N(e)$ for $T<e$. Together these ranges give the coarse bound $10^9T$.

**Six-prime gain windows.** Both fits retain the labels $p=2,3,5,7,11,13$ and may each replace one reading in each of the gain-$1$ and gain-$2$ rows. The honest circular error is at most $49/3456$ turns. Write $w=49/1728$ and $r_p=2(\gamma-U)\log p/\pi-b_p\bmod 1$, where $U$ is the reference zero ordinate and $b_p$ is the calibration phase. Take the gain-$2$ difference to be $2r_p-v_p$, with $v_p=0,1/6,\ldots,5/6$ in prime order. In each row four differences within $w$ of the same relative installation phase $h$ suffice. Use circular midpoints on those four labels and assign one remaining reading to each fit. Set $c=47/576$, $\delta=10^{-5}$ and $h=c+\delta$. The shared labels $\{2,3,5,7\}$ and $\{2,3,11,13\}$ give box widths $\ell_p=(1/288-\delta)/2,\delta/2,2w,2w,w,w$ in prime order. Under the critical-line theorem, $\log T\ge3770785$ and $U\le T/2$ give at least $\tfrac25(\prod_p\ell_p)(N(T)-N(T/2))$ compatible zero occurrences in $(T/2,T]$ for each calibration. With the raw rate ratios $\log p/\log 3$, a separate test with fixed calibration permits a new $h$ at the second reading, with $|h|\le c+\delta$ each time. For a lag $633.816+v$ in prime-$3$ periods with $|v|\le\delta/256$, every block of $4942532255706445$ complete passages permits a first reading chosen before $v$ is known. One calibration has no compatible pair in the first $350000000000000$ passages throughout that lag band. At sufficiently high starting height, the short-interval count in Chapter 12 supplies two actual ordinates in the certified intervals. [Critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Zero count and narrower windows](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7367591108) · [Lag calculation and zero selection](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7373354844)

**A triggered passage with a common rate offset (MODEL / CERT).** Keep the two shared label sets and start on the section $r_3=c+w$. Use $h=c+t$ and read at $u=n+s$ prime-$3$ periods, with $n\ge1$ integral and $0<t\le1/58752$, $t/2<s<t$. Set $D=370\log3-363\log2-6\log5-\log11$ and advance phase $p$ at rate $1+(130-e)\log(p/3)/D$. Choose $n,s,t$ before the constant detuning $e$ and the phase errors are known. Take $|e-5.2043\times10^{-8}|\le R$, error at most $10^{-6}$ turns before gain at each nontrigger clock, and an exact prime-$3$ trigger. A hit must tolerate the entire detuning and error range. Both half-turn lifts are available independently at $11$ and $13$. For the launch phases in order $(2,5,7,11,13)$, let $J,K$ be the scalar products modulo one with $(12,0,-4,-8,-18)$ and $(1474,0,22,-314,1250)$. At $R=7.4726\times10^{-13}$ every prescribed $J$ admits a launch in its fiber and a choice of $n,s,t$ giving a hit by passage $265000000000$. For every prescribed pair $(J,K)$ such choices exist in its joint fiber by passage $360000000000$. In both cases the launch and timing are fixed before the detuning and phase errors are revealed. At this radius, the target $J=4895065/8388608$, $K=0.617546$ requires more than $350000000000$ passages. At $R=7.4727\times10^{-13}$ it is unreachable. At that larger radius the same $J$ with $K=0.56975$ reaches the window on passage $1$. The counts use periods of the offset clock. [Gain inequalities and exact rational certificate](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7380489109)

**Frequency separation and bandlimited brackets.** Returning to the fixed Haar window, frequency spacing and the mean bracket error control its count. The mean bound $32\cdot42/n\le2688/K$, the count $N(T)\le Ty/(2\pi)$ and the factor $1/(2\pi)$ in the Landau term already give $1.2\times10^7T$. The following three estimates give

$$
\left|A_W(T)-\frac{T}{4\pi^2}\left(\log\frac{T}{2\pi}-1\right)\right|
\;\le\; 22{,}000\,T
\qquad (T \ge 1):
$$

1. *Unconditional Landau constant $5{,}000$ ($T \ge 2$):* Using Hasanalizade–Shen–Wong Corollary 1.2 gives at most $24\log(3+|u|)$ signed ordinates per unit interval and cuts the Appendix C.1 Landau prefactor $10^6$ by $200\times$ to $5{,}000$ unconditionally.
2. *Prime-valuation separation and expanded bandwidth:* Maximizing the $32$-embedding local prime exponents at $p = 3, 17$ over the $16$ unit-cube vertices gives exact maxima $32$ and $72$ ($A = 32\log 3 + 72\log 17 < 240$), proving $|\lambda_k| \ge 2^{-31} e^{-A\|k\|_\infty}$ ($k \ne 0$) and expanding the high-height bandwidth for $y = \log T \ge 10{,}000$ to $K = \lfloor y/500\rfloor$ (with near-resonance radius $h = e^{-0.975 y}$). Indeed, applying the bound to the difference of two modes gives spacing $\ge2^{-31}e^{-480K}>2h$.
3. *Exact Lipschitz constant and sharpened torus brackets:* The exact supremum-metric Lipschitz constant of $F$ is $32\pi/(5\sqrt{5})$ (attained at $a=b=4/5, c_v = 2/\sqrt{5}$), and averaged 1D variations tighten the radius-$r$ boundary tube measure from $42r$ to strictly $< 14r$ for $0 < r \le 1/8$ (weak equality at $r = 0$). Using $P_K^\pm = J*\mathbf{1}_W \pm \frac{400}{27}J*(5/3 + n\,d(\cdot,\partial W))^{-2}$ yields $\|P_K^\pm - \mathbf{1}_W\|_1 \le 2240/(9K)$, $\|P_K^\pm\|_\infty < 7$, and shell $\ell^2$ norm $\le 40/\sqrt{M}$. Summing the constant-term error ($< 20{,}849\,T$), the dyadic near-resonance sum ($< 994\,T$), and non-resonant/substitution terms ($< 2T$) gives $< 21{,}845\,T < 22{,}000\,T$ on $y \ge 10{,}000$ (with $1 \le T < e$ and $e \le T \le e^{10000}$ checked directly).

**Sharp boundary-tube bound for the fixed window (hand derivation).** In unit-period coordinates write $F=f(x)f(y)g(z)$, where $f(x)=\sin^2(2\pi x)$ and $g(z)=|\sin(2\pi z)|$. Let $V(r)$ be the normalized volume within supremum distance $r$ of $\partial W$. At each base point let $F_-,F_+$ be the extrema of $F$ on the box of radius $r$. In the vertical fiber the seam contributes the arc $[-r,r]$, and the graph contributes the arc from $F_--r$ to $F_++r$. For $0\le r\le1/2$ their union has length

$$
1-(F_--2r)_+-(1-F_+-2r)_+,\qquad t_+=\max(t,0).
$$

Both one-dimensional factors have total variation $4$. Taking the maximum over a radius-$r$ interval increases the mean by at most $4r$. Indeed, a move to the right gains at most the positive variation on the right half, and a move to the left gains at most the negative variation on the left half. Integrate over the center. The same estimate holds for the loss on taking minima. The factor means are $1/2$ and $2/\pi$, and the extrema of the product on a box factorize. For $r\le1/10$, at least one of $x,y$ lies within $r$ of a zero of $f$ on a fraction $1-(1-4r)^2$ of the base. There $F_-=0$ and the two arcs overlap by at least $2r$. Thus, with $C=6+16/\pi$,

$$
\begin{aligned}
V(r)&\le 4r+(1/2+4r)^2(2/\pi+4r)\\
&\quad -(1/2-4r)^2(2/\pi-4r)-2r[1-(1-4r)^2]\\
&=Cr-16r^2(1-10r)\le Cr .
\end{aligned}
$$

For $r\ge1/10$ use $V(r)\le1$. At almost every base point $0<F<1$ and $F$ is differentiable. For sufficiently small $r$ the arcs are disjoint and their total length divided by $r$ tends to $4+2\|\nabla F\|_1$. The Lipschitz bound dominates these quotients. Since $\int\|\nabla F\|_1=1+8/\pi$, dominated convergence gives $\lim_{r\downarrow0}V(r)/r=C$. Thus $C$ is the smallest coefficient valid at every radius.

**From the tube to the zero count (hand derivation).** Use the product kernel $J$ above with $n=\lfloor K/2\rfloor+1$. Write $\chi=\mathbf1_W$, $d=d(\cdot,\partial W)$ and $a=4^{-1/3}$. Set $E(0)=1$ and $E(t)=\min(1,1/(4t^3))$ for $t>0$. Only a shift across the boundary can change the indicator, so $|J*\chi-\chi|\le E(nd)$. Put $G=E((nd-1)_+)$. Shifts of size at most $1/n$ carry at least $3/4$ of the kernel mass. The triangle inequality gives $G\ge E(nd)$ after each such shift, with $d$ on the right evaluated at the original point. Hence

$$
P^\pm=J*\chi\ \pm\frac43 J*G
$$

bracket $\chi$ pointwise, including on the boundary. Integrating $V(r)\le Cr$ over the superlevel sets of $G$ and using $\int_0^\infty E(t)\,dt=3a/2$ bounds the one-sided mean error by

$$
\|P^\pm-\chi\|_1=\tfrac43\int G\le D/n,\qquad D=\tfrac43 C(1+3a/2)<28.77 .
$$

The absolute bracket error is at most $7/3$. On a shell $M\le\|k\|_\infty<2M$ with $M=2^j\le K$, subtract the convolution $J_{M-1}*\chi$ of degree at most $M-1$ (the subscript specifies its bandwidth). Its integrated squared error against $\chi$ is at most $(2C/M)\int_0^\infty E^2=12Ca/(5M)$. Parseval and the triangle inequality therefore bound the shell coefficient norm of $P^\pm$ by $(\sqrt{14D/3}+\sqrt{12Ca/5})/\sqrt M<16/\sqrt M$.

Take $y=\log T\ge10{,}000$, $K=\lfloor y/500\rfloor$ and $h=e^{-0.975y}$. Since $n>y/1000$ and $N(T)\le Ty/(2\pi)$, the mean contributes less than $4579T$ in error. The prime-valuation separation above lets each prime power $q$ match at most one positive frequency with $|\lambda_k-\log q|<h$. There are at most $S=(5M)^4$ matches per shell and $1/e^{\lambda_k}\le e^h/q$. For a real polynomial the positive and negative frequencies each carry half the squared shell norm. Cauchy–Schwarz bounds the near-resonant Landau terms of both signs together, divided by $T$, by

$$
\frac{16e^{h/2}}{\pi\sqrt2}
\sum_{j\ge0}2^{-j/2}\log S\,\sqrt{2+\log S}<795 .
$$

Here we used the bound on $\sum_q\Lambda(q)^2/q$ above. The numerical bound follows by summing a geometric series with $\log S\le6.44+2.78j$, $\sqrt{2+\log S}\le2.91+0.48j$ and $e^{h/2}<1.001$. For the other terms the $10^6$ estimate in C.1 suffices. Each component of the angular frequency vector has absolute value at most $\pi$, so $|\lambda_k|\le4\pi K$. Prime-valuation separation gives $1/|\lambda_k|\le e^{0.483y}$ for $k\ne0$, and away from resonance $|J_T|\le2/h$. Since $\|P^\pm\|_\infty\le7/3$, the absolute coefficient sum is at most $(7/3)(2K+1)^2<y^2$. After division by $\sqrt{x}$ these terms cost at most

$$
y^2\big[10^6(4y^2e^{0.013y}+2ye^{0.483y})+2e^{0.975y}\big]<T .
$$

Replacing $\mu(W)N(T)$ by the main term at the start of the appendix costs less than $T$. For $1\le T\le e^{10000}$, use $0\le A_W(T)\le N(T)$ and the explicit total count in Chapter 12, using $N(e)$ for $T<e$, for an error below $2000T$. The two height ranges give $5400T$. [Replay of the valuations and error constants](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7247398648)

**Unconditional Landau constant $400$, small-frequency slab separation, $2730T$ global bound, and asymptotic $7.787T$ refinement (`PROVED / CERT / OPEN`, tracking `#3044`).** Refining all three ingredients cuts the global constant in half once more:

1. *Unconditional Landau constant $400$ ($T \ge 2$):* Using $19 + \log(3+|u|)$ signed ordinates per unit interval (from Hasanalizade–Shen–Wong Corollary 1.2 plus $\gamma_1 > 14$) together with the oscillating Poisson-tail bound $\min(\pi, 2/d, 4/(\lambda d^2))$ across the four endpoint sides lowers the unconditional C.1 Landau prefactor from $10^6$ (and $5{,}000$) to $400$ for all $x > 1, T \ge 2$.
2. *Small-frequency slab separation and $2730T$ global bound:* For any $D \ge 97$ and $\|k\|_\infty \le D$ with $|\lambda_k| \le 1/2$, directed speed comparison forces $|k_1 + k_2| \le 3D/2$. On this normalized six-vertex slab the 32-embedding prime-valuation maxima at $p = 3, 17$ drop from $(32, 72)$ to $(28, 60)$ ($28\log 3 + 60\log 17 < 201$), giving $|\lambda_k| \ge 2^{-31} e^{-201D}$. For $y = \log T \ge 20{,}000$, taking $K = \lfloor y/205\rfloor \ge 97$ and $h = e^{-0.99y}$ keeps prime-power matching multiplicity $\le 16$ (and $1$ on every shell $M \le 16$). Pairing the squared-Fejér bracket $P_K^\pm = J*\mathbf{1}_W \pm J*\psi$ ($R = 5/4$, $m_0 = 109/125$; mean error $< 66/K$, shell norm $< 14/\sqrt{M}$, using the tube bound $\le 13.1r$ already implied by the sharp $6+16/\pi$ bound above) with the factorial bound $\sum_{q\le S}\Lambda(q)^2/q \le 2\log^2 S$ gives constant-term error $< 2176T$, dyadic resonant cost $< 550T$, and far + substitution cost $< 2T$—below $2730T$ on $y \ge 20{,}000$ (with $1 \le T \le e^{20000}$ checked directly from $0 \le A_W \le N$). The resulting strict weighted-tail envelope threshold is $H_{\mathrm{env}} = 2\pi\exp(32760\pi^2 - 1)$ ($\log(H_{\mathrm{env}}/(2\pi)) \in (323327.24, 323327.25)$), and the unweighted threshold $cm(T) > 2730T$ is $2\pi\exp(10920\pi^2 + 1)$ ($\log(T/(2\pi)) \in (107777.08, 107777.09)$).
3. *Asymptotic refinement:* Baker–Wüstholz polynomial separation for the nonzero linear form in $i\theta_d$ combined with Gelfond–Schneider (ruling out $\lambda_k = \log q$ for every fixed $k \ne 0$) and bandwidth $K = \lfloor\alpha\log T\rfloor$ ($\alpha \uparrow 2/\|a\|_1$) yields $\limsup_{T\to\infty}|A_W(T) - c\,m(T)|/T \le \frac{33}{2\pi}\|a\|_1 < 7.787$ (without a finite onset; a global $o(T)$ bound remains `OPEN`).

**Joint-slab valuation, directed sharp-tube bracket, $674T$ global bound, and $2.353T$ asymptotic refinement (`PROVED / CERT / OPEN`, tracking `#3146`).** Optimizing the combined prime valuation, replacing the bracket by a directed sharp-tube profile, and clearing the first four Fourier shells cuts the global constant by a further factor of four:

1. *Joint prime valuation on the small-frequency slab:* Maximizing the *combined* convex sum $V_3(x)\log 3 + V_{17}(x)\log 17$ directly over the normalized slab $[-1, 1]^4 \cap \{|a\cdot x| \le 1/48\}$ (24 vertices, maximum in $[197.0738498192, 197.0738498193] < 197.1$; 12-vertex zero-slab maximum in $[193.6540948224, 193.6540948225]$) yields $|\lambda_k| \ge 2^{-31} e^{-197.1 D}$ for all $D \ge 24$ and $0 < \|k\|_\infty \le D$ with $|\lambda_k| \le 1/2$.
2. *Directed squared-Fejér bracket with sharp tube constant:* For $n = \lfloor K/2\rfloor + 1 \ge 13$, combining a 6401-point directed lower CDF for $S = n\|\mathrm{shift}\|_\infty$ (with uniform union tail $\Pr(S > s) \le \min(1, 1/(4s^3))$) with a four-step tail profile $\psi(s)$ ($R = 23/40$, $m_0 = 179/200$, certified across 320 rational cell comparisons) and the sharp boundary-tube bound $V(r) \le (6 + 16/\pi)r$ yields $2(6+16/\pi)\int_0^\infty\psi(s)\,ds < 19.934$, $\|\psi\|_\infty < 1.093$, $\int\Psi < 19.934/K$, $\|P_K^\pm\|_\infty < 3$, $\|\Psi\|_2^2 < 21.8/K$, and dyadic shell coefficient norm $\le j_n(M)(\sqrt{3/M} + \sqrt{21.8/K})$.
3. *Non-resonant small shells, $674T$ all-height constant, and $< 2.353$ limsup:* Directed interval products over all $31^4 - 1 = 923{,}520$ modes $\|k\|_\infty \le 15$ ($k \ne 0$) certify $|e^{\lambda_k} - q| \ge 10^{-24}$ (minimum distance $> 2.195\times 10^{-10}$), eliminating all near prime-power resonances in shells $r = 0, 1, 2, 3$. For $y = \log T \ge 4900$, taking $K = \lfloor y/200\rfloor \ge 24$ and $h = e^{-0.992 y}$ gives mean cost $< 634.519\,T$, shell sum over $r \ge 4$ uniformly $< 38.55\,T$ (direct maximum $< 38.538\,T$ at $K = 124$), and Landau + off-resonance + substitution costs $< 0.003\,T$ (total $< 673.072\,T < 674\,T$), while $1 \le T \le e^{4900}$ stays below $666\,T$. The resulting strict weighted-tail envelope threshold drops to $H_{\mathrm{env}} = 2\pi\exp(8088\pi^2 - 1)$ ($\log(H_{\mathrm{env}}/(2\pi)) \in (79824.36, 79824.37)$), and the unweighted threshold $cm(T) > 674T$ drops to $2\pi\exp(2696\pi^2 + 1)$ ($\log(T/(2\pi)) \in (26609.45, 26609.46)$). Letting $K = \lfloor\alpha\log T\rfloor$ with $\alpha \uparrow 2/\|a\|_1$ under Baker–Wüstholz and Gelfond–Schneider gives $\limsup_{T\to\infty}|A_W(T) - c\,m(T)|/T \le \frac{19.934}{4\pi}\|a\|_1 < 2.353$ (a global $o(T)$ error remains `OPEN`).

**Three height ranges, intermediate lattice certificate, vertical Vaaler bracket, $175T$ global bound, and $< 0.543$ limsup (`PROVED / CERT / OPEN`, tracking `#3198`).** Splitting the height axis into three ranges and replacing the squared-Fejér bracket at large bandwidth by a vertical Vaaler bracket reduces the global bound nearly fourfold further: for $y = \log T \le 1000$, the explicit total-zero count and first-zero exclusion give error $< 144T$ ($< 143.825T$); for $1000 \le y \le 10^{33}$, integer lattice reduction at $Q = 10^{150}$ certifies $|\lambda_k| > 10^{-114}$ for all $0 < \|k\|_\infty \le 10^{35}$ (every exact Gram–Schmidt squared norm exceeds $387\times$ the forbidden bound), allowing $K = \lfloor y/30\rfloor$, matching radius $e^{-0.8y}$ (multiplicity $\mathfrak{m} = 1$), and the squared-Fejér bracket with error $< 170T$ ($< 168.507T$); for $y \ge 10^{33}$, taking $K = \lfloor y/205\rfloor \ge 10^{30}$ and radius $e^{-0.975y}$, smoothing $|\sin(2\pi v)|$ between $s^2/\sqrt{s^2+h^2}$ and $\sqrt{s^2+h^2}$ ($h = K^{-2/3}$), and applying vertical Vaaler corrections of degrees $K$ at the vertical seam and $\lfloor K/8\rfloor$ at the graph with directed complex-strip Fourier truncation bounds ($r = h/1000$, $|\Im b| \le 7.5r$) achieves one-sided mean error $< 4.6/K$ ($\|P_K^\pm - \chi\|_2^2 < 36/K$, $\|P_K^\pm\|_\infty < 5$) and total error $< 175T$ ($< 169.927T$). Both explicit Fourier ranges use the Landau constant $400$ on $1 < x \le T, \log T \ge 1000$ (with the C.1 $10^6$ bound for the asymptotic argument) and the $923{,}520$-mode non-resonance certificate for shells $r \le 3$. Under Baker–Wüstholz and Gelfond–Schneider, the vertical Vaaler bracket lowers the asymptotic bound to $\limsup_{T\to\infty}|A_W(T) - cm(T)|/T \le 4.6\|a\|_1/(4\pi) < 0.543$ ($< 0.542730$). The resulting Chapter 12 thresholds drop to $a = 700\pi^2$, $L_H \ge 1400\pi^2$ (one-sixth), $L_H \ge 2100\pi^2$ (one-third), $H_{\mathrm{env}} = 2\pi\exp(2100\pi^2 - 1)$ ($\log(H_{\mathrm{env}}/(2\pi)) \in (20725.16, 20725.17)$), and $T > 2\pi\exp(700\pi^2 + 1)$ ($\log(T/(2\pi)) \in (6909.72, 6909.73)$). A global $o(T)$ remainder remains `OPEN`.

**Two-lattice separation, single global Cauchy–Schwarz budget, $49T$ all-height bound, and $< 0.30$ directional Vaaler limsup (`PROVED / CERT / OPEN`, tracking `#3277`).** Replacing the high-bandwidth Vaaler step in the finite-height estimate by cube radius $K = \lfloor y \rfloor$ with matching radius $e^{-y/2}$ above $y = \log T = 360$ cuts the all-height constant more than threefold further: for $y \le 360$, the explicit total-zero count keeps the error below $49T$; for $y > 360$, two directed rational Gram–Schmidt lattice certificates ($D = 10^{20}, Q = 10^{88}$ with squared-length margin $> 350\times$, and $D = 10^{81}, Q = 10^{340}$ with margin $> 1.93\times 10^6\times$), the $923{,}520$-mode small-cube gap ($> 2.195\times 10^{-10}$), and an explicit Baker–Wüstholz bound (coefficient $< 1.380\times 10^{35}$, active for $y \ge 10^{80}$) keep prime-power matching multiplicity at most one across all heights. Applying Cauchy–Schwarz once to the entire Fejér correction alongside the explicit Landau and contour estimates yields a total normalized budget of $9.19 + 15 + 5 + 0.001 + 0.01 = 29.201 < 49$, establishing $|A_W(T) - cm(T)| \le 49T$ for every $T \ge 1$. For the asymptotic limit, projecting the smoothed vertical Vaaler brackets onto a Fourier slab aligned with the phase velocity vector $a$ lowers the bound to $\limsup_{T\to\infty}|A_W(T) - cm(T)|/T \le 0.288 < 0.30$ (independently $\le 0.28799957$). The resulting Chapter 12 thresholds drop to $a = 196\pi^2$, $L_H \ge 392\pi^2$ (one-sixth), $L_H \ge 588\pi^2$ (one-third), $H_{\mathrm{env}} = 2\pi\exp(588\pi^2 - 1)$, and $T > 2\pi\exp(196\pi^2 + 1)$. A global $o(T)$ remainder remains `OPEN`.

**All-height $12T$ bound and $<0.19334$ directional Vaaler limsup (`PROVED / CERT / OPEN`, [proof & certificate supplement #3378](https://github.com/the-omega-institute/trureturing-books/issues/3378#issuecomment-7252135566)).** For $y=\log T\ge92$, cube radius $K=\lfloor y\rfloor$, and matching radius $e^{-0.55y}$, three directed rational LLL Gram–Schmidt certificates ($(D,Q)=(10^4,10^{23}),(10^{20},10^{88}),(10^{81},10^{340})$ with squared margins $>36.95$, $>350.37$, $>1.93\times10^6$) together with the Baker–Wüstholz bound ($<1.38\times10^{35}$, active for $y\ge10^{80}$) keep prime-power matching multiplicity at most one across all heights. A directed fixed-point interval product excludes matches across all $104{,}624$ active modes of radius $15$ (minimum integer gap $>5.95\times10^{-10}$). By binomial valuation iteration $\psi(t)\le\frac{23}{16}t$ ($t\ge128$) and partial summation from the $44$ prime powers through $128$, splitting at $8S$ (with direct elementary checks for $1\le S<16$) bounds the prime-power squared weight of any $S$ distinct matches by $1+\frac{27}{32}\log^2(8S)$.

A squared-Fejér bracket using $\sin(\pi t)\ge3t$ on $0\le t\le1/8$ and the three half-periods bounds the normalized mean, matched indicator, matched correction, Landau + unmatched error, and main-term substitution by $5.252+3.635+2.545+0.009+0.000001<11.45<12$ ($<11.64$ using the Section C.1 $10^4$ fallback Landau bound). For $1\le T\le e^{92}$, the explicit zero count gives error $<11.934T<12T$.

For the directional Vaaler projection, the unweighted sum of the two squared-sine derivative factors is maximized at $3\sqrt3/4$, bounding the three-base normalized graph slope by $\Omega=\sqrt{((3\sqrt3/4)a_2)^2+a_3^2}$. Projecting the separate smoothed seam and graph brackets onto the phase-frequency slab yields $\limsup_{T\to\infty}|A_W(T)-cm(T)|/T\le(2a_4+2\pi\Omega)/(8\pi)<0.19334$ ($\approx0.193339$), lowering the Chapter 12 tail thresholds to $a=48\pi^2$, $L_H\ge96\pi^2$, $L_H\ge144\pi^2$, $H_{\mathrm{env}}=2\pi\exp(144\pi^2-1)$, and $T>2\pi\exp(48\pi^2+1)$. A global $o(T)$ remainder remains `OPEN`.

**All-height and signed directional bounds (PROVED / CERT / OPEN).** For $y=\log T\ge37$ use squared Fejér brackets with bandwidth $44$ for $37\le y<45$ and $K=2\lfloor5y/8\rfloor$ thereafter. Coordinate-slice Parseval improves the squared Fourier tail bound on the indicator, and the inner cube retains its directed weight bound. The Landau estimate admits both prefactors $400$ and $10^4$. The explicit zero count covers the remaining heights and gives the combined bound $|A_W(T)-cm(T)|<4.65T$ for $T\ge1$.

Local Vaaler degrees use the signed normal velocity of the graph in the phase slab. The seam and graph together give $\limsup_{T\to\infty}|A_W(T)-cm(T)|/T\le(a_4+\int_{\mathbb T^3}|a_4-D_aF|)/(8\pi)<0.060$. The integral uses analytic averaging in the third base coordinate and directed two-dimensional quadrature. The all-height $2.5T$ bound and the $o(T)$ remainder remain OPEN. [#3533](https://github.com/the-omega-institute/trureturing-books/issues/3533#issuecomment-7254185013)

**Sharp longitudinal mean error and limsup (PROVED / CERT / OPEN).** In unit-period coordinates put $\mathcal J=a_4+\int_{\mathbb T^3}|a_4-D_aF|$. For one-sided pointwise trigonometric brackets supported on $|a\cdot k|\le R$, the optimal mean error on either side is $(\mathcal J/2+o(1))/R$. Flow-line Beurling brackets attain the leading constant and local quadrature at each transverse crossing gives the lower bound, with arbitrary transverse bandwidth. The sharp-height Landau estimate for ordinates gives $\limsup_{T\to\infty}|A_W(T)-cm(T)|/T\le\mathcal J/(8\pi)<0.059273$. When $R\le(2+o(1))\log T$, the separately bounded mean term has a positive normalized lower limit. The actual $o(T)$ remainder remains OPEN. [#3645](https://github.com/the-omega-institute/trureturing-books/issues/3645#issuecomment-7256352925)

**Explicit Landau and finite-height estimates (PROVED / CERT).** In Section C.1 the error is below $216x\log^2(3xT)+180\log(2T)/\log x$ for $x>1$ and $T\ge2$. The total-zero estimate and sparse-band majorants give $|A_W(T)-cm(T)|<2.5T$ on $1\le T\le\exp(51)$, including use of the $10^4$ fallback Landau prefactor in the Fourier range. An explicit bridge to the asymptotic range remains OPEN. [#3645](https://github.com/the-omega-institute/trureturing-books/issues/3645#issuecomment-7256352925)

Canceling the weighted corrections at the first three odd harmonics still leaves a sharp-threshold reading above one quarter (finite synthetic spectrum, `CERT`). Take the two-clock gap $\lambda=\theta_{804}-\theta_{724}$ and put $P=2\pi/\lambda$. In the right-closed window $(P,2P]$, place reflected pairs only at heights $2P$ and $3P/2$. The real parts of a pair are $1/2\pm\delta_j$, where $\cosh(\lambda\delta_j)=x_j=1+j/32768$ for $1\le j\le9$. As $\cos\theta_{804}>1/2$, the sine stays below $7/8$ between the two angles, so $\lambda>(80/1734)(8/7)$. This gives $\cosh(\lambda/2)\ge 1+\lambda^2/8>x_9$, placing all nine offsets in $(0,1/2)$.

Let $n_j$ be the difference in the pair counts at offset $\delta_j$, with the higher height counted positively. The two heights have equal total pair counts and phases $+1$ and $-1$ at every odd harmonic. The Chebyshev recurrence in *OMEGA Math* §5.4 gives $\cosh(m\lambda\delta_j)=T_m(x_j)$. Vanishing weighted corrections in the window at $\lambda,3\lambda,5\lambda$, together with the equal totals, is therefore equivalent to zero signed moments of degrees $0,1,3,5$. [Chebyshev recurrence](https://github.com/the-omega-institute/trureturing-books/blob/c443a6569b412f043587ae69ac5ba629723496d4/books/omega-math/en/ch05-rational-cayley-rotations.md#thm-ch05-chebyshev-heap-recurrence)

At the strict threshold $\delta>\delta_4$, sum $e^{i\lambda\gamma}$ over the selected zeros to the right of the critical line. Divide its absolute value by the total number of reflected pairs, assuming at least one pair in the window. The maximum is $10741514625/37594727653$, strictly between $0.2857186444$ and $0.2857186445$. Set $f_j=\mathbf{1}_{j>4}$. The certificate gives a polynomial $p$ in the span of $1,x,x^3,x^5$ for which $|f_j-p(x_j)|$ at all nine nodes is at most this fraction. The zero moments let us subtract $\sum_j n_j p(x_j)$ inside the numerator $\left|\sum_j n_j f_j\right|$. The pair count is at least $\sum_j|n_j|$, which gives the upper bound. An integer configuration supported at $j=2,4,5,7,9$ attains the bound because the error at each occupied node has the required magnitude and the sign of $n_j$. The fraction applies to this finite model on the prescribed grid and two heights. [Integer configuration, dual coefficients, and rational replay](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7252159013)

**Four odd harmonics and a second-harmonic budget (finite synthetic spectrum, `CERT`).** In the same right-closed window, let $C_m$ be the weighted phase sum minus the unweighted phase sum at frequency $m\lambda$, both counted over individual points with multiplicity. Label the height $2P$ by $\sigma=+1$ and $3P/2$ by $\sigma=-1$. Each pair contributes $2\sigma^m(T_m(x_j)-1)$ to $C_m$. Requiring $C_7=0$ as well extends the zero-moment conditions to degrees $0,1,3,5,7$.

Let $N>0$ be the total number of reflected pairs and $F=\sum_j n_j f_j/N$ the signed threshold reading. When all four odd corrections vanish, the sharp maximum of $|F|$ is

$$
M=\frac{285296915941807632656375}{1102694809221591940413222}
\in(0.2587269964,\,0.2587269965).
$$

In the polynomial certificate above, add $x^7$ to the span for $p$ and set the residuals $f_j-p(x_j)$ at nodes $1,2,4,5,7,9$ to $(-M,M,-M,M,-M,M)$, respectively. All nine residuals have absolute value at most $M$. Solving the five zero-moment equations on those six nodes and clearing denominators gives an integer vector that can be taken with the same signs. Assigning each nonzero difference to just the height indicated by its sign attains $F=M>1/4$. [Four-odd-harmonic certificate and integer configuration](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7252737667)

At the second harmonic, both heights have phase $+1$. Let $u_j^\sigma$ be the fraction of the $N$ pairs in cell $(\sigma,j)$, so $\sum_j u_j^\sigma=1/2$ at each height. From $T_2(x)=2x^2-1$, the correction per point is $C_2/(2N)=\sum_{\sigma,j}r_j u_j^\sigma$, where $r_j=2(x_j^2-1)$. Exchanging the multiplicities at the two heights reverses $F$ and preserves $C_2$, so the quarter-strength requirement can be written as $F\ge1/4$.

Take $q$ in the span of $x^d-x_1^d$ for $d=1,3,5,7$. On the five support nodes other than node $1$, use the corresponding sign $\sigma_j$ to solve $q(x_j)+wf_j=\sigma_j(r_j-r_1)$. Exact rational substitution gives $w>0$ and $r_j\ge r_1+\sigma(q(x_j)+wf_j)$ in all eighteen cells. Weighting by $u_j^\sigma$ and summing cancels $q$ by the zero moments, giving

$$
\begin{aligned}
\frac{C_2}{2N}&\ge r_1+wF\ge r_1+w/4\\
&=\frac{76514068813210299055261806913}{153167615452465602672789028864000}.
\end{aligned}
$$

To attain the bound, start from the integer configuration for $M$, with $A$ pairs and threshold numerator $G$, so $G/A=M$. Add $(4G-A)/2$ pairs at offset $\delta_1$ at each height, doubling the initial multiplicities first if needed. The added cells satisfy $q(x_1)=f_1=0$, and the original occupied cells also attain the pointwise bound. The additions preserve the odd cancellations and the threshold numerator while giving $N=4G$, so $F=1/4$ and the bound is attained. The two half-mass equations, four zero moments, and threshold equality fix the normalized masses on the seven equality cells. Thus every attaining integer configuration is a positive integer multiple of one primitive configuration, up to exchanging the heights. This minimum lies strictly between $0.0004995446$ and $0.0004995447$, above the per-point budget of $1/2048$. [Integer multiplicities, dual coefficients, and cellwise slacks](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7273618573)

How much error in the four odd corrections can the second-harmonic budget absorb before a quarter-strength reading becomes possible? Write $g_m=C_m/(2N)$ and $I=\{1,3,5,7\}$. With $g_2\le1/2048$, the least $\max_{m\in I}|g_m|$ compatible with $|F|\ge1/4$ is

$$
\varepsilon_*=
\frac{46580240175149133005104050651}{9233546547509178490576878545832347974725591040}
\approx 5.04467\times10^{-18}.
$$

Write the same $q$ as $\sum_{m\in I}a_m(T_m(x)-T_m(x_1))$ and put $L=\sum_{m\in I}|a_m|$. Sum the same eighteen cell inequalities with their weights and exchange the heights if needed so that $F\ge0$. This gives $g_2\ge r_1+wF+\sum_{m\in I}a_mg_m\ge r_1+wF-L\max_{m\in I}|g_m|$. The required tolerance is therefore at least $(r_1+w/4-1/2048)/L$, the value above.

For equality, set all four readings to $g_m=-\varepsilon_*\operatorname{sgn}(a_m)$. On the seven cells $(-,1),(+,1),(+,2),(-,4),(+,5),(-,7),(+,9)$, solve the two half-mass equations, the four reading equations, and $F=1/4$. In that order the column for cell $(\sigma,j)$ is $(\mathbf 1_{\sigma=-1},\mathbf 1_{\sigma=+1},(\sigma(T_m(x_j)-1))_{m\in I},\sigma f_j)^\mathsf{T}$. Rational elimination gives seven strictly positive shares, the smallest in $(0.00653,0.00654)$. Clearing the denominators produces integer pair counts. All seven cells attain equality in the cell inequalities, so $g_2=1/2048$. This threshold concerns the even budget and the signed threshold reading of this synthetic spectrum on the specified grid.

## C.3 Shrinking Windows for the Two Clocks {#sec-ou-appc-shrinking-windows}

**Hand derivation (ARGUED).** Let $D$ be a disc, square, or diamond in the normalized two-clock torus, obtained by scaling a fixed shape by $r$ and translating it. Put $L=\log T$ and $n=\lfloor\kappa L\rfloor$ for a sufficiently small fixed $\kappa>0$. For sufficiently small $r$ with $r\ge1/n$,

$$
\#\{0<\gamma\le T:\ b\gamma\bmod 1\in D\}
  = N(T)\mu(D)+O(Tr+TL^{-2}),
$$

where $b=(\theta_{724}-\theta_{244},\theta_{804}-\theta_{244})/(2\pi)$. The count includes multiplicities and the error is uniform in the window's position. As $\mu(D)\asymp r^2$, the relative error tends to zero whenever $r(T)\log T\to\infty$.

The width-$1/n$ boundary tube has area comparable to $r/n$. Convolve it with the slower-decaying kernel to obtain $0\le B\le1$ with mean $w_0\asymp r/n$. Smooth the indicator with the faster kernel and add or subtract a constant multiple of $B$ to form brackets $P^\pm$ of mean $\mu(D)+O(r/n)$. All three polynomials have a frequency box of radius $O(n)$ and are uniformly bounded on the real torus. Under an imaginary displacement $y$ in direction $b$, their second derivatives are bounded by $Cn^2e^{Cn|y|}B$, with $B$ evaluated at the real point. For the fast kernel, subtracting the indicator at the real point in the differentiated convolution restricts the displacements to those that can cross the boundary. The lower bound for $B$ uses the ball of radius $1/(2n)$ about a nearest boundary point, which lies within the tube. On the real line its first derivative also satisfies $|B'|\le CnB$. These constants are uniform in the scale and position of the window. [Boundary tube and bandlimited kernels](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7233283092)

**Landau sums at complex shifts.** Write $\lambda_k=2\pi k\cdot b$. Zero symmetry and conjugation reduce the sum to positive frequencies. For the nearest prime power $q\le L^A$, with $A$ any fixed constant, Baker's logarithmic-form estimate with algebraic coefficients gives $|\lambda_k-\log q|\ge\exp[-O_A((1+\log L)^C)]$. Use the two fixed purely imaginary clock logarithms and the real logarithm $\log q$, with coefficient $i$ on the latter. The form is nonzero because equality would identify the algebraic $e^{i\lambda_k}$ with $q^i$, which is transcendental by Gelfond–Schneider for $q>1$. Low prime powers therefore lie outside the $T^{-1/3}$ window around a matching frequency. For $q>L^A$ even a near match contributes at most $O_A(T\log L\,L^{-A/2})$ after normalization. There are $O(L^2)$ modes, so taking $A$ large suffices. Away from the near matches use $|J_T(v)|\le2/|v|$ and the existing power savings in the Landau error for small bandwidth. For $F=B,P^\pm$, the sum at complex shifts is consequently $N(T)\int F+O(TL^{-2})$. [Baker, *A sharpening of the bounds for linear forms in logarithms* (1972), p. 117](https://doi.org/10.4064/aa-21-1-117-129) · [Frequency and prime-power estimates in Chapter 12](ch12-shared-arithmetic-clock.md)

**The local weight in the mean square.** On each block $X\ge T^{3/4}$ put $\ell=\log X$, $W(t)=B(bt)$, and $F=\zeta M$, with the mollifier of Chapter 12 taken at length $X^{1/100}$. On a fixed interval $I$ within $[X/2,5X/2]$ the input to Green's identity is

$$
\int_I W(t)\,|F(\sigma+it)-1|^2\,dt
\ll Xw_0 e^{-c(\sigma-1/2)\ell},
\qquad 1/2+1/\ell\le\sigma\le2 .
$$

To retain $w_0$, first work up to $\sigma-1/2=C\log\ell/\ell$. In $|F-1|^2=|\zeta|^2|M|^2-2\Re(\zeta M)+1$, the zero Fourier mode of $W$ is $w_0$ times the ordinary mean square. The short mollifier cancels the first Dirichlet coefficients, and the sieve-weight bound and untwisted moment formula give $O(Xe^{-c_0(\sigma-1/2)\ell})$ for that ordinary mean square. For each nonzero mode, expand the quadratic term with both parts of the smoothed product approximate functional equation and truncate $mn$ at $X^{1+\eta}$ for small fixed $\eta>0$. The principal and dual amplitudes, including their $X$-scaled time derivatives, are both $O((mn)^{-1/2})$ on that range. The latter uses the factor $X^{1-2\sigma}$. After multiplying by $|M|^2$ and grouping reduced ratios $a/d$, the amplitudes and their scaled derivatives are bounded by $\ell^{O(1)}(ad)^{-1/2+\epsilon}$ for any fixed sufficiently small $\epsilon>0$ with $ad\le X^\rho$ for a fixed $\rho<2$. The linear term truncated at $10X$ and the constant use the same bound. Integration by parts at separated ratios and the algebraic logarithm bound at nearby small ratios give $O_D(X\ell^{-D})$ for each nonzero clock mode, for every fixed $D$. Since $|\widehat B(k)|\le w_0$ and there are $O(\ell^2)$ modes, their total is $O_D(Xw_0\ell^{-D})$ after increasing $D$. Pointwise truncation remainders retain $w_0$ via $\int_I W\ll Xw_0$, obtained by integrating the Fourier expansion using the clock frequency separation. [Untwisted estimate and product expansion](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7234629760) · [Local-weight nonzero modes](https://github.com/the-omega-institute/trureturing-books/issues/1733#issuecomment-7235395614)

For $\sigma-1/2>C\log\ell/\ell$, use $0\le W\le1$ and the ordinary bound. Choosing $c_0 C/2>2$ gives $e^{-c_0(\sigma-1/2)\ell/2}\ll \ell^{-2}\ll w_0$, since $r\ge1/n$ and $X\ge T^{3/4}$. In the near strip take $D>cC$ to absorb the power-saving error into the claimed exponential. This proves the local input over the full range.

**Weighted zero counts and real evaluation.** For $X\ge T^{3/4}$ and $u\ge2/L$, test Green's identity at $1/2+2u/3$. The line and area integrals are both $O(Xw_0e^{-cu\log X})$, and the test function at each counted zero is at least $u/3\ge2/(3L)$. Sum over the dyadic blocks. The zeros below $T^{3/4}$ contribute at most $O(T^{3/4}L)$. Since $w_0\gg L^{-2}$, choosing the decay constant $0<c_1<1/2$ absorbs this term and gives

$$
\sum_{0<\gamma\le T,\,\lvert\beta-1/2\rvert\ge u}
 B(b\gamma) \ll TLw_0e^{-c_1uL}\qquad(2/L\le u\le1/2).
$$

First-order terms cancel between symmetric zeros at each height. The inner strip contributes at most a quarter of the real-axis sum of $B$. Integrating $u^2e^{Cnu}$ against the outer tail and multiplying by $n^2$ gives $O(TLw_0)$. Apply the comparison to $B$ first to absorb the inner-strip error, then to the brackets $P^\pm$. The error $O(N(T)r/n)$ in their means and the return to the real axis together cost $O(Tr+TL^{-2})$. [Weighted second moment and Green's identity](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7234629760) · [Dyadic height cutoff](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7234728563)

**Two lag hypotheses in one zero window (`MODEL / ARGUED`).** Use the waist analyzer's quadrupled phase. Erase prime $2$ and keep the labels of the six pairs from $\{3,5\}$ to $\{7,11,13\}$ and of the two settings. By [@thm-ou-ch03-imported-rh], the actual nontrivial zeros lie on the critical line. Draw one positive zero ordinate uniformly with multiplicity from $H<\gamma\le2H$ and reuse it for every reading. For a predetermined clock origin $\Delta_H$, put $v_p=4\log(p/3)$ and $\lambda_{pq}=v_q-v_p$. At setting $s$, the $2\times2$ Toeplitz determinant for pair $(p,q)$ is $(1-\cos((\gamma+\Delta_H+s)\lambda_{pq}))/2$. Set $a=1/32$ and compare settings $(0,a)$ and $(h,h+3a)$ with the same $|h|\le R$ at both settings. A common report exists when a single set of readings differs from each prediction by at most $\varepsilon$ in every determinant. [Unordered ports on the waist](appendix-a-waist-equal-time-designs.md#ou-waist-route-clock-port-roles)

Each family has $16$ phase centers, the first at $h=0$ and the second at $h=-1/16$. Divide the phase displacement near a center by $2\varepsilon$. Each edge gives a strip, and the strips intersect in $P=\{x:x_3=0,\ |x_q-x_p|\le1/\sin(a\lambda_{pq})\}$. With a common origin, the scaled compatibility region at each center tends to $P$. At $R=1/16$, the two families sweep along $-v$ over parameter intervals $[-b,b]$ and $[0,b]$, where $b=1/\max_{p,q}(\lambda_{pq}\sin(2a\lambda_{pq}))$. Slicing parallel to $v$ shows that the extra volume is proportional to the length of the interval.

Take $\varepsilon=(\log H)^{-1/2}$ in each window. Referencing the phases to prime $3$ makes the positive rational associated with each nonzero integer frequency nonintegral. The sharp-cutoff Landau estimate controls those frequencies across a logarithmic bandwidth. Bandlimited box brackets turn the four-dimensional volumes into probabilities in the same zero window. With a common origin the probability is asymptotic to $16\operatorname{vol}_4(P)\varepsilon^4/\pi^4$. With $|h|\le1/16$, the ratio to the common-origin probability tends to about $3.80247$. The ratio compares lag hypotheses. With matched mountings and clocks, the two perpendicular arrivals have identical unordered shares. [Single-window derivation and volume calculation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369933916)

**Transverse calibration for linked clocks (hand derivation).** Fix a three-erasure layout and a closed angle box. For every common deficit $0\le\delta\le10^{-8}$, suppose the box has a unique ordinary-station blind point $\theta_0(\delta)$ in its interior, with rank fourteen and an invertible real Jacobian of the readout determinant. The two boxes for the fixed layout in Chapter 7 meet these conditions. Use physical clock angles $h$ measured from the blind point at the current deficit. Let $B(h,\delta)$ be the ordinary-station readout and $p(h,\delta)$ the pole row. Write $t=\eta^2$ and let $\lambda(h,t,\delta)$ be the lowest eigenvalue of $B^*B+t p^*p$. The free minimum in the box lets the clocks vary independently. The linked scan uses a short segment of fixed length along the common-height direction within the same box. Its center moves with the transverse offset $z$, and the blind point lies in the interior of the segment at zero offset. Each scan holds $\delta$ fixed. [Two-box certificate](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7238582634) · [Common-height direction](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-1)

The common spectral gap makes the light-band projections analytic in the clock angles and deficit. Project a fixed local frame onto the light band and multiply it on the right by the inverse square root of its positive Gram matrix to obtain an analytic orthonormal frame. The implicit function theorem gives an analytic blind point as a function of the deficit, with a local extension past each endpoint of the deficit interval. The lowest eigenvalue is simple at the blind point, giving a local analytic branch in $(h,t,\delta)$. Let $u,v$ be unit left and right null vectors at the blind point and set $c_\delta=|pv|>0$. Define $h^{\mathsf T}M_\delta h=|u^*DB[h]v|^2$, with $DB$ evaluated at the blind point. The invertible determinant Jacobian makes $M_\delta$ positive definite because $\operatorname{adj}B$ is a nonzero multiple of $vu^*$. At zero gain the lowest unit eigenvector $v(h)$ can be differentiated with $Dv[h]=-B^+DB[h]v$, where $B^+$ is the Moore–Penrose inverse. Thus $B(h)v(h)=u u^*DB[h]v+O(\|h\|^2)$ and $\lambda(h,0,\delta)=h^{\mathsf T}M_\delta h+O(\|h\|^3)$.

Write the clock angle as $h=zn+yw$, with $w$ the normalized direction of $(\theta_{724}-\theta_{244},\theta_{804}-\theta_{244})$ and $n$ its unit normal. The free stationary point solves $\nabla_h\lambda=0$, and the stationary point at fixed $z$ solves $\partial_y\lambda=0$. At $t=z=0$, their derivatives are $2M_\delta$ and $2w^{\mathsf T}M_\delta w$, respectively. This gives an analytic free angle $h_f(t,\delta)=O(t)$ and analytic scan coordinate $y_s(z,t,\delta)=O(|z|+|t|)$. Outside a neighborhood of the blind point, the zero-gain squared reading in the box has a positive lower bound. Test readings at the blind point and at nearby points on the scan then force both minima into the interior of their respective domains for sufficiently small $z,t$, where they are given by these stationary points. The distance to the box boundary, separation of the lowest root, and smallest eigenvalue of $M_\delta$ all have positive lower bounds on the compact deficit interval. The neighborhoods and remainder bounds can therefore be chosen uniformly.

Set $F(z,t,\delta)=\lambda(zn+y_s w,t,\delta)$ and $z_f=n^{\mathsf T}h_f$. At $z_f$ we have $F_z=0$. Implicit differentiation of the tangential stationarity equation gives $F_{zz}=\lambda_{zz}-\lambda_{zy}^2/\lambda_{yy}$, the Schur complement of the angle Hessian after eliminating the tangential variable. Write $D_\delta=n^{\mathsf T}M_\delta^{-1}n$, so $F_{zz}(0,0,\delta)=2/D_\delta$. Integrating twice in $z$ gives the exact excess in the squared reading

$$
F(z,t,\delta)-F(z_f,t,\delta)=(z-z_f)^2 J(z,t,\delta), \qquad J=\int_0^1(1-s)F_{zz}(z_f+s(z-z_f),t,\delta)\,ds .
$$

The factor $J$ is positive and analytic, with $J(0,0,\delta)=1/D_\delta$. The scan minimum equals the free minimum precisely when the scan segment contains the free minimizing angle. [Positive-block minimization in OMEGA MATH](https://github.com/the-omega-institute/trureturing-books/blob/b13e90384cc1836301cae0544c606526c03b194d/books/omega-math/en/ch12-algebraic-extensions-and-schur-positivity.md#thm-ch12-schur-minimum)

To compute the calibration, write $\lambda=f_0+t f_1+t^2 f_2+O(t^3)$, with $f_0=\lambda(h,0,\delta)$ and $f_1=|p v(h)|^2$. In the shifted matrix $B^*B+t p^*p-\lambda I$, use $v(h)$ as the exterior coordinate and its orthogonal complement as the positive interior block. Schur elimination gives $f_2=-f_1 p_Q K^{-1}p_Q^*$, where $Q=v(h)^\perp$, $p_Q=p|_Q$, and $K=(B^*B-f_0 I)|_Q$. For $h_f=ta+t^2b+O(t^3)$, expansion of the free stationarity equation gives $2M_\delta a=-\nabla f_1$ and $2M_\delta b=-D^3 f_0[a,a,\cdot]/2-D^2 f_1 a-\nabla f_2$, with all derivatives evaluated at the blind point. Let $\alpha(\delta)=n^{\mathsf T}a$ and $\beta(\delta)=n^{\mathsf T}b$. When $z=O(t)$, each minimum squared reading divided by $t$ tends to $c_\delta^2$. Dividing the excess in the squared reading by the sum of the amplitude readings gives the effect of reusing the zero-deficit calibration $z=t\alpha(0)$

$$
m_s-m_f=\frac{\eta^3}{2c_\delta D_\delta}\bigl(1+O(\eta^2)\bigr)
\bigl[\alpha(0)-\alpha(\delta)-\eta^2\beta(\delta)+O(\eta^4)\bigr]^2 .
$$

A fixed deficit that changes $\alpha$ gives a cubic leading term. If $\delta/\eta^2\to\kappa$, the limit after division by $\eta^7$ is $(\kappa\alpha'(0)+\beta(0))^2/(2c_0D_0)$. When $\alpha'(0)\ne0$, the equation $\alpha(0)=z_f(t,\delta)/t$ has a unique analytic branch $\delta_*(t)=-t\beta(0)/\alpha'(0)+O(t^2)$ near the origin. If $-\beta(0)/\alpha'(0)>0$, this branch lies in the allowed deficit interval for sufficiently small positive gain. Integrating the deficit derivative of $\alpha(0)-z_f(t,\delta)/t$ from $\delta_*(t)$ to $\delta$ factors out $\delta-\delta_*(t)$ and leaves an analytic factor equal to $-\alpha'(0)$ at the origin. Along $z=t\alpha(0)$, each minimum squared reading is $t$ times a positive analytic function tending to $c_\delta^2$, so $(m_s+m_f)/\eta$ is also positive and analytic. The amplitude excess is therefore exactly $\eta^3(\delta-\delta_*(\eta^2))^2$ times a positive analytic factor whose value at $(t,\delta)=(0,0)$ is $\alpha'(0)^2/(2c_0D_0)$. Locally, at small positive gain, equality holds only on this branch. At zero gain the reused setting has $z=0$ and both readings vanish at every allowed deficit. The coefficient signs in the two boxes still require interval bounds. The continuous scan requires anchoring the segment at the current blind point and shifting it transversely. Whether discrete zero heights can supply both operations remains open.

Suppose each scan is still anchored at its own blind point, but its offset $z=tX$ must be shared across all allowed deficits. Write $k_\delta=(2c_\delta D_\delta)^{-1/2}$. On any bounded interval of $X$, division of the amplitude excess by $\eta^3$ gives $k_\delta^2(X-\alpha(\delta))^2+O(t)$ uniformly. It suffices to compare $X$ between the extreme values of $z_f(t,\delta)/t$, since each scan excess decreases to its own minimum and then increases. Bounding the square root of the leading term by $R$ requires a common point in the closed intervals $[\alpha(\delta)-R/k_\delta,\alpha(\delta)+R/k_\delta]$. Comparing each left endpoint with every right endpoint gives the smallest radius

$$
R_*=\max_{\delta,\delta'}
\frac{|\alpha(\delta)-\alpha(\delta')|}{1/k_\delta+1/k_{\delta'}} .
$$

If $R_*>0$, a maximizing pair touches at exactly one point, which gives the unique leading-order choice of $X$. If $R_*=0$, the common center gives that choice. The optimal worst-case amplitude excess for a shared offset is therefore $\eta^3 R_*^2+O(\eta^5)$. Reusing the zero-deficit setting $X=\alpha(0)$ gives the leading coefficient $\max_\delta k_\delta^2|\alpha(\delta)-\alpha(0)|^2$. For shrinking deficit intervals $[0,d]$, if $\alpha'(0)\ne0$, the ratio of the two leading coefficients tends to $1/4$. The gain limit is taken first in this comparison. A numerical optimal offset for either box still requires interval bounds.

**Near-minimum windows for the pole-assisted reading (hand derivation).** Return to the [three-erasure layouts in Chapter 7](ch07-chiral-three-generations.md#sec-ch07-spectral-gap). Write $\lambda_\eta(\theta,\delta,M)$ for the minimum squared reading with the pole retained and one ordinary station removed from each of three different cyclic orbits in layout $M$. The inputs are unit vectors in the direct sum of the five light spaces, with a common station and phase reference. The two clock angles are in physical radians. The gain $\eta\in(0,\infty)$ multiplies the pole amplitude, and $\eta=\infty$ restricts the minimization to pole-silent inputs. Let $\Lambda_\eta=\min_{\theta,M}\lambda_\eta(\theta,0,M)$ and choose a minimizing layout $M_*$ and angle pair $\theta_*$. The angular radius and error bounds below are uniform in the gain.

Work in the direct sum of five nineteen-station spaces with light-band projection $P$. Let $e$ equal $1$ at each charge's pole and zero elsewhere, so the pole amplitude is $e^*x$ and $\|e\|=\sqrt5$. Write $R$ for the Gram operator of the ordinary readings. Stationwise Cauchy–Schwarz gives $0\preceq R\preceq5I$. The spectral gap makes $P$ smooth, and the certified bound $\|Pe\|>0.467$ makes the pole-silent light projection continuous as well. Compactness gives minimizers in both problems. The pole-silent trial input gives $0\le\Lambda_\eta<W^2$, where $W=5.434\times10^{-6}$. [Pole-row bound](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7248952496) · [Pole-silent trial input](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7249076824)

**The cost of a fixed pole amplitude at strong gain (hand derivation).** Fix any allowed common deficit $\delta$ and continue to take extrema over the full torus and all 540 layouts with one erasure in each of three different orbits. Set $p=e^*|_{\operatorname{ran}P}$, $n=\|Pe\|$ and $v=Pe/n$, and write $B$ for the ordinary-station matrix. Let $s=\eta^2$, $\lambda_s=m(\eta,\delta)^2$, and let $P_s(r)$ be the minimum squared reading over unit inputs subject to $s|px|=r$. For a pole-silent unit direction $u$, put $\Delta=\|Bu\|^2-d^2$, $a=|\langle Bv,Bu\rangle|/n$ and $A=\max_{\Delta=0}a=\sqrt K$. These directions and backgrounds form a compact set. With $n_0=0.467$, $L=5$ and $M_0=L/n_0$, we have $n\ge n_0$, $\|B\|^2\le L$ and $a\le M_0$.

Write a unit input as $\sqrt{1-|\alpha|^2}\,u+\alpha v$ and choose the phase for cancellation at $|\alpha|=r/(sn)$. For this background and $u$, the scaled squared reading $Q$ satisfies

$$
s(Q-d^2)=s\Delta+r^2-2ra\sqrt{1-\frac{r^2}{s^2n^2}}
+\frac{r^2}{sn^2}(\|Bv\|^2-\|Bu\|^2).
$$

On $0\le r\le H$ this differs from $s\Delta+r^2-2ra$ by at most $E_s(H)=LH^2/(sn_0^2)+2M_0H^3/(s^2n_0^2)$. For any feasible $r$, the right-hand side is at least $r^2/2-2M_0r$ when $s\ge2L/n_0^2$. Since $\lambda_s\le d^2$, any global minimizing input has $r\le4M_0$. Take $H=\max(r_{\max},4M_0)$ and $s\ge H/n_0$ so the whole radius interval is feasible at every background. The leading quadratic takes its minimum in $r$ at $r=a$. Write $U_s(r)=\max(2r(a-A)-s\Delta)$ and $V_s=\max(a^2-A^2-s\Delta)$, with both maxima taken over the silent unit directions and backgrounds. Minimizing at fixed and free radius gives

$$
\left|s(P_s(r)-\lambda_s)-(r-A)^2-(V_s-U_s(r))\right|\le 2E_s(H)
\qquad(0\le r\le r_{\max}).
$$

Both maxima are nonnegative, and $U_s(0)=0$. If $(a-A)_+\le C\Delta^\alpha$ with $0<\alpha\le1/2$, use $a^2-A^2\le2M_0(a-A)_+$ and maximize $k y^\alpha-sy$ over $y\ge0$ to obtain $U_s(r),V_s=O_{r_{\max}}(s^{-\alpha/(1-\alpha)})$. Conversely, suppose the profile error is $O_{r_{\max}}(s^{-\beta})$ on some $[0,r_{\max}]$, $r_{\max}>0$, with $0<\beta\le1$. Evaluating at $r=0$ and then at $r=r_{\max}$ gives $V_s,U_s(r_{\max})=O_{r_{\max}}(s^{-\beta})$. It follows that $2r_{\max}(a-A)_+\le s\Delta+O_{r_{\max}}(s^{-\beta})$. At small $\Delta>0$ take $s=\Delta^{-1/(1+\beta)}$ to get the growth bound with $\alpha=\beta/(1+\beta)$. The definition of $A$ covers $\Delta=0$, and enlarging the constant covers the remaining values of $\Delta$.

The nineteen-station model guarantees a positive growth exponent. Write each unit clock in real and imaginary coordinates and impose the unit-circle equations. Replace negative charge powers on the circle by positive powers of the conjugate, so the real and imaginary parts of each magnetic Laplacian $L_q$ are polynomials in those coordinates. Put $c=9.1425$. The equations $P_q=P_q^*=P_q^2$, $\operatorname{tr}P_q=3$, $[P_q,L_q]=0$ and the inequality $(cI-L_q)(2P_q-I)\succ0$ determine the spectral projection uniquely. Positive definiteness can be expressed by leading principal minors. The common gap ensures that these conditions select exactly the three light lines together. Use $P=\bigoplus_qP_q$ and write the normalization as $n^2=\|Pe\|^2$, $n>0$, $nv=Pe$. Absolute values can use nonnegative square-root variables. The silence condition, ordinary readings and coupling therefore admit finite real polynomial descriptions.

Let $g(t)=\max_{\Delta\le t}(a-A)_+$ for $t\ge0$. A feasible maximizer and a universal upper bound describe its graph. Quantifier elimination over real closed fields makes this graph a Boolean combination of finitely many polynomial sign conditions. Compactness and the definition of $A$ give $g(t)\to0$. The graph has empty interior, so at least one nonzero defining polynomial vanishes at every graph point. Otherwise all signs would be constant in a neighborhood. Multiply these polynomials and remove the highest common power of $t$ to get $F(t,g(t))=0$ for $t>0$ with $F(0,y)$ a nonzero polynomial. Continuity gives $F(0,0)=0$. If this root has multiplicity $m\ge1$, then $|F(0,y)|\ge c_1 y^m$ at small $y\ge0$, while $F(t,y)-F(0,y)=O(t)$ uniformly on a small rectangle. Thus $g(t)=O(t^{1/m})$. Taking $\alpha=\min(1/m,1/2)$ gives a positive power rate. The exponent and constants here are for a fixed deficit. [Quantifier elimination over real closed fields](https://www.ucpress.edu/books/a-decision-method-for-elementary-algebra-and-geometry/epub-pdf)

Return to zero deficit and vary the angles to study the near-minimum window with the pole amplitude free.

The pole is fixed by the cyclic permutation, so only the trivial-character projection $P_{\mathrm{inv}}$ enters $e^*P$. This block admits a larger gap. Take the invariant trial vector that is zero at the three permutations of $(13,13,23)$ and one at the other sixteen stations. Its Rayleigh quotient is independent of the clocks. Use edges with squared chord length at most $804$ and write $u_{ab}$ for the zero-clock unit link phase of Chapter 7. Each of the 48 edges crossing the boundary of the inner stations contributes one. Edges between inner stations contribute zero. Each remaining edge contributes $2-2\Re(u_{ab}^q)$. Dividing by $16$ gives, in charge order $1,2,-3,-4,6$, enclosures of width $10^{-7}$ with left endpoints $3.7591573,3.0388967,3.8321414,3.1548411,3.3456143$, all strictly below $3.85$. To reproduce the enclosures, for each non-pole edge put $o=(17,17,17)$, $A=867+o\cdot a+a\cdot b+b\cdot o$, and $D=\det(o,a,b)$. The real part is $\sqrt{867A^2/(867A^2+D^2)}$, with a sign reversal at squared chord length $200$. It is one on pole edges. Enclose each square root by consecutive rationals of denominator $10^{18}$, and evaluate $\Re(u_{ab}^q)=T_{|q|}(\Re u_{ab})$ using $T_{j+1}=2xT_j-T_{j-1}$, $T_0=1,T_1=x$. Each character block has a single light line and all heavy energies are above $9.6$. Thus the trivial block has a separation of at least $5.75$, while the others use $0.915$.

Along the angular path $\theta_*+th$ with $\|h\|_1=1$, each clock-edge class is bipartite with degrees two on the inner side and one on the outer side. The row and column sum bound gives $\|H_q'\|<8.5$ and $\|H_q''\|<51$, since each class contributes at most $\sqrt2|qh_j|$ and $\sqrt2 q^2h_j^2$, respectively. Integrating the resolvent derivatives on the vertical midline of a gap of width $g$ gives $\|P'\|\le8.5/g$ and $\|P''\|\le51/g+8(8.5)^2/(\pi g^2)$. Indeed, on this line $\|G(y)\|\le((g/2)^2+y^2)^{-1/2}$, and the integrands are $GH'G$ and $GH''G+2GH'GH'G$. After differentiation the distant part of the closing contour vanishes. The two gap widths give the derivative bounds $(9.3,280)$ for the full projection and $(1.48,15)$ for the trivial block.

Let $x$ be a unit minimizer at $(\theta_*,M_*)$ and put $a(t)=P(t)e/\|P(t)e\|^2$. The transported trial input $z(t)=x+(I-a(t)e^*)(P(t)-P(0))x$ lies in the light band and preserves $e^*z(t)=e^*x$. Write $v=z-x$. At $t=0$, $P'(0)x$ is orthogonal to the light band and the correction is along $a(0)$. Hence

$$
\|v'(0)\|^2\le 9.3^2+(2.25\cdot1.48/0.467)^2<11.72^2,\qquad
\|v(t)-tv'(0)\|\le 231t^2.
$$

For the second bound, expand $P(t)-P(0)$ at zero. The full-band remainder is at most $140t^2$. The action of $e^*$ uses only the trivial block, so the correction from the remainder is at most $2.25\cdot(15/2)t^2/0.467$. The real derivative of $y\mapsto y/\|y\|^2$ has norm $1/\|y\|^2$, so $\|a'\|<16$. The cross term from varying $a$ is at most $16\cdot2.25\cdot1.48t^2$. The three constants sum to less than $231$.

Let $S=R-\Lambda_\eta I$. Subtract $\Lambda_\eta$ from the trial's squared Rayleigh quotient. Its numerator is $2\Re\langle Sx,v(t)\rangle+v(t)^*Sv(t)$ because the pole term cancels. The numerator is zero at the center and nonnegative on both sides, so $\Re\langle Sx,v'(0)\rangle=0$. Also $R^2\preceq5R$ gives $\|Sx\|\le\sqrt5 W+W^2$. With $r_0=1/4000$ and $Z=11.72+231r_0$, for $|t|\le r_0$ this yields

$$
0\le\lambda_\eta(\theta_*+th,0,M_*)-\Lambda_\eta \le\frac{5Z^2+462(2.25W+W^2)}{(1-r_0Z)^2}\,t^2 \le700t^2 .
$$

Use the same pole-preserving correction when the deficit varies. Each of the three softened edges contributes a Laplacian of norm at most $2$, so $\|\partial_\delta P\|\le6/0.915<7$. Correcting a unit minimizer at one endpoint to a trial at the other changes the input by less than $41|\Delta\delta|$. The starting minimum lies in $[0,5]$, so the same quotient expansion bounds the one-sided error by $5(2+41|\Delta\delta|)41|\Delta\delta|/(1-41|\Delta\delta|)^2$. Interchanging the endpoints gives an absolute error of at most $500|\Delta\delta|$. Taking the minimum over layouts preserves this bound.

Write $\ell_\eta(\gamma)=\min_M\lambda_\eta(2\pi b\gamma,\delta(\gamma),M)$, with angles read modulo the torus and actual common deficit $\delta(\gamma)=O(\gamma^{-2})$. Suppose $\varepsilon(T)\downarrow0$ and $\sqrt{\varepsilon(T)}\log T\to\infty$. At each $T$ the two sides of the comparison may use any common gain $\eta(T)\in(0,\infty]$. For fixed $0<\tau<1$, center a diamond at $\theta_*$ with radius $r=\sqrt{(1-\tau)\varepsilon(T)/700}$ in radians. After discarding $\gamma<\sqrt T$, the deficit error is $O(T^{-1})=o(\varepsilon(T))$, and all zeros in the window satisfy $|\ell_\eta(\gamma)-\Lambda_\eta|<\varepsilon(T)$. The normalized window area is $r^2/(2\pi^2)$. By the center-uniform count above, both the error $O(Tr+T(\log T)^{-2})$ and the discarded $O(\sqrt T\log T)$ are $o(N(T)\varepsilon(T))$. Letting $\tau\downarrow0$, the lower limit of the near-minimum zero count, with multiplicities, divided by $N(T)\varepsilon(T)$ is at least $1/(1400\pi^2)$. The classification of the minimizing angles and a matching upper count remain open.

**Local counting at weak pole gain (`ARGUED`).** Fix [the three-erasure layout with two blind boxes in Chapter 7](ch07-chiral-three-generations.md#sec-ch07-spectral-gap) and take one closed box $D$ at a time. Write $B$ for the fifteen ordinary-station rows and $p$ for the pole row, acting on the fifteen-dimensional light space of the five charges. Let $m_\eta(\theta,\delta)$ be the smallest singular value of the stack of $B$ and $\eta p$, and put $m_D(\eta)=\min_{\theta\in D}m_\eta(\theta,0)$. At the zero-deficit blind angle $\theta_0$, take unit left and right null vectors $u,v$ of $B$ and set $c=|pv|>0$ and $Jh=u^*D_\theta B[h]v$. Measure angular offsets $h$ in physical radians and use real and imaginary parts as coordinates on $\mathbb C$. The invertible determinant Jacobian at the simple blind point makes $J$ an invertible real linear map. Fix $\kappa>0$ and use a single gain $\eta=\eta(T)\to0$ with $\eta^4\log T\to\infty$ for each count. Among $0<\gamma\le T$, count only the zeros whose actual phase lies in $D$ and satisfies $|m_\eta(\theta(\gamma),\delta(\gamma))-m_D(\eta)|\le\kappa\eta^7$. Counting with multiplicity gives

$$
N(T)\eta^8\left(\frac{\kappa c}{2\pi|\det_{\mathbb R}J|}+o(1)\right).
$$

Put $t=\eta^2$ and $\lambda=m_\eta^2$. The common spectral gap gives a local analytic light frame, and rank fourteen makes $\lambda$ a simple eigenvalue at $(\theta_0,0,0)$. Split the input space into $v$ and $v^\perp$. At $t=\delta=0$, eliminate $v^\perp$ from $B^*B-\lambda I$. To leading order this removes exactly the component of $D_\theta B[h]v$ in $\operatorname{ran}B$, leaving $\lambda(\theta_0+h,0,0)=|Jh|^2+O(\|h\|^3)$. At the blind angle the derivative of $\lambda$ with respect to $t$ is $c^2$. [Schur complement minimum theorem in Chapter 12 of OMEGA Math](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least)

The angular Hessian is $2J^\mathsf TJ$, so the stationarity equation gives an analytic free minimizing angle $\theta_f(t)=\theta_0+O(t)$. Take a fixed small open ball about the blind point whose closure lies inside the box. For small gain, the angular Hessian stays positive definite throughout the ball. The rest of the closed box is compact and contains no blind point, so the continuous zero-gain reading has a uniform positive lower bound there. Adding the pole row cannot lower that bound, while the trial input $v$ at the blind angle gives a reading of at most $\eta c$. For sufficiently small gain, the box minimum therefore occurs at the unique stationary point in the ball, and $m_D(\eta)=\eta(c+O(t))$. Near it, the squared excess is $|J(\theta-\theta_f)|^2$ up to $O((t+\|\theta-\theta_f\|)\|\theta-\theta_f\|^2)$. After discarding $\gamma<\sqrt T$, the deficit is $O(T^{-1})=o(\eta^8)$. The squared readout matrix has a uniform derivative bound in the deficit, so its smallest eigenvalue changes by at most this order. The upper amplitude tolerance raises the squared threshold above $m_D(\eta)^2$ by $(2\kappa c+o(1))\eta^8$. The lower amplitude tolerance is automatic because the zero-deficit squared reading is at least the box minimum and the deficit can reduce it by only $o(\eta^8)$.

Positive definiteness first confines the qualifying phases to $\theta_f+O(\eta^4)$. Divide the offsets by $\eta^4$. The resulting window lies between $|Jh|^2\le 2\kappa c-\epsilon$ and $|Jh|^2\le 2\kappa c+\epsilon$ for any fixed $0<\epsilon<2\kappa c$. Approximate each ellipse by fixed inner and outer square grids, and apply the center-uniform square count above to each square. Its side is a fixed multiple of $\eta^4$, so the total error is $o(N(T)\eta^8)$. Shrinking the inner squares slightly prevents double counting. Refining the grids and sending $\epsilon\downarrow0$ gives the area in radians $2\pi\kappa c/|\det_{\mathbb R}J|$, which is divided by the torus area $(2\pi)^2$. The discarded zeros number at most $O(\sqrt T\log T)=o(N(T)\eta^8)$. This gives the asymptotic for each closed box. Classifying the blind points outside the boxes and the minimizing angles across all layouts remains open.

**Rotated ellipse windows (ARGUED).** Linearization at a simple blind point selects two principal axes whose directions depend on the layout. In radians let the closed ellipse $E$ have semiaxes $r/2\le s\le r\le r_0$ for a sufficiently small fixed $r_0$. Put $h=2\pi/n$ and take $s\ge C/L$ with $C$ fixed and large enough that $h\le s/2$. Mark the perimeter, of length at most $2\pi r$, at arclength intervals of at most $h/2$. Its $h$-neighborhood is covered by $O(r/h)$ balls of radius $2h$. Each ball is covered by a fixed number of balls of radius $h/2$. Through the center of each smaller ball draw the boundary of an auxiliary disc of radius $2h$. Its boundary tube of width $h$ contains the smaller ball. Projection to the torus preserves the cover. Convolving the indicator inequality with the same nonnegative slow kernel bounds the ellipse boundary weight pointwise by the sum of the disc boundary weights. Each disc weight has mean $O(h^2)$, so summing the weighted tail bounds above costs total mass $O((r/h)h^2)=O(rh)$.

Use the fast kernel on the fixed coordinate axes for every orientation. A displacement crossing the ellipse boundary must reach at least the distance to the nearest boundary point, and the ball of radius $h/2$ about that point lies in the tube. These two distance bounds give the same brackets and complex second-derivative estimate uniformly under rotation. Applying the modewise Landau estimate and the disc-weighted tail above, absorb the inner-strip error for the boundary weight first and then bracket the closed window. This gives

$$
\#\{0<\gamma\le T:2\pi b\gamma\bmod 2\pi\in E\} =N(T)\frac{rs}{4\pi}+O(Tr).
$$

The phase is reduced modulo $2\pi$ in each coordinate. The count includes multiplicities and the implied constant is uniform in the center, orientation and admissible semiaxes. The bracket means cost $O(N(T)rh)$ and the return to the real axis costs $O(TLrh+TL^{-2})$. The resulting relative error is $O(1/(sL))$, which gives a bounded relative error at a fixed multiple $s=C/L$.

### Recovering the clock-rate distribution from a cutoff scan {#sec-ou-cutoff-rate-inversion}

Use the [short-delay Poisson preparation](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp). In the scaling $H|t|\to\lambda>0$ of height cutoff and delay, let $K(x)=(2/\pi)\int_0^x(1-\cos y)y^{-2}\,dy$. The bounded positive rate $U$ has mean one and is independent of the sampled zero ordinate.

`ARGUED` Can a scan of the frequency cutoff recover the distribution of clock rates? Write $C(\lambda)=\mathbb E[UK(\lambda U)]$ for the normalized leading coefficient above. Differentiating the integral at its upper endpoint gives

$$
\mathbb E\cos(\lambda U)=1-\frac{\pi}{2}\lambda^2 C'(\lambda).
$$

Exact knowledge of the coefficient curve on any open interval therefore determines the law of the bounded positive rate. Boundedness makes the cosine transform entire. Its derivatives at the origin give all even moments. The moments determine the law of $U^2$ on its compact support, and its positive square root recovers $U$. This argument uses exact values of the limiting coefficient curve.

For any $m$ specified positive cutoff parameters there are two different positive rate laws of mean $1$ that give the same coefficient at all of them. Choose $m+3$ distinct, equally spaced positive rates $v_j$ symmetrically about $1$ and begin with uniform weights. The matrix with rows $1,v_j$ and each $v_jK(\lambda_i v_j)$ has rank at most $m+2$. Adding or subtracting a sufficiently small multiple of any nonzero null vector from the weights preserves positivity and every specified reading.

`CERT` For example take $v=(1/2,3/4,5/4,3/2)$ and calibrate at $\lambda=\pi/2$. In the three-row matrix just described, number columns from $0$ and let $w_j$ be $(-1)^j$ times the determinant after deleting column $j$. Use the two sets of weights $1/4\pm w_j/(4\sum_k|w_k|)$. At $\lambda=\pi$ the coefficient for the plus sign exceeds that for the minus sign by between $0.00465$ and $0.00466$.

### Recovering a signed clock from two distance origins {#ou-appc-folded-clock-origins}

If the instrument erases the sign of a clock increment, can a second origin recover its direction? Let $x\in[-S,S]$, and write $D_c\mu$ for the law of the recorded distance $|x-c|$. At either origin the exact prime heat trace on an open interval of window centers first recovers this distance law. Measure at the origins $0$ and $a>0$ and put $N=\lceil S/a\rceil$. For the signed difference $\kappa$ of two preparations,
$$
\|\kappa\|_{\rm TV}\le (N-1)\|D_0\kappa\|_{\rm TV}+N\|D_a\kappa\|_{\rm TV}.
$$
Each coefficient is optimal. If each of the two distances between reports is bounded by $\eta$, the worst gain for recovering direction is $2N-1$. At $S=1/32,\ a=1/256$ the gain is 15. If the origin can be placed at $a\ge S$, a single reading there preserves all directional information.

Lifting each distance to both sides of its origin with equal weights gives $(I+R_c)\kappa/2$, where $R_c$ is reflection about $c$. The alternating word with $N$ copies of $R_a$ and $N-1$ copies of $R_0$ is $R_{Na}$. The original support and its final reflection share at most a fixed point, so $\|(I+R_{Na})\kappa\|_{\rm TV}=2\|\kappa\|_{\rm TV}$. Telescoping the alternating word gives the bound. Chains of atoms spaced by $2a$ and their sign-reversed mirror images attain the lower bounds. One origin cancels a whole chain, leaving only the ends visible at the other. This gain measures the cost of recovering direction once the distance laws have been recovered. [Reflection chains, sharp bounds and rational replay](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7286702320)

If error is measured by the distance traveled by probability mass, put $E_c=W_1(D_c\mu,D_c\nu)$. The signed clock laws still satisfy $W_1(\mu,\nu)\le(N-1)E_0+NE_a$, and each coefficient is sharp. On the line, $W_1$ is the area between the two cumulative distribution functions. The interiors of the original and reflected support intervals are disjoint, and each cumulative difference vanishes outside its own interval, so their areas add. To attain the bound, replace every signed atom of a sharp example by the same narrow symmetric second difference centered at that atom and scaled by its mass. Each cluster costs an amount proportional to the absolute mass to transport, and mirror clusters still cancel in pairs after folding.

This also quantifies the effect of finite precision in the frequency readings. Suppose both origins report cosine expectations throughout a fixed band $[-T,T]$ with $T>0$. They may also report a Gaussian prime heat trace on a fixed bounded interval of window centers. Fix the arc, origins, band and window parameters, and put $A=\log(1/\epsilon)$. As $\epsilon\to0$, the greatest possible transport distance between clock laws whose readings all differ by at most $\epsilon$ is of order $(\log A)/A$. Inverting the two folded laws and applying the bound above gives the upper estimate. On a short interval that avoids both origins, each absolute distance is a translation or a reflection of the clock coordinate. Alternating binomial point masses on this interval attain the same order at both origins simultaneously. [Transport bound and finite-band examples](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7286774030)

When the origins can be arbitrarily close, spacing and direction have different accuracies. Suppose the three settings $0,+b,-b$ are labeled, with $0<b<S$ unknown. Compare two preparations whose full distance laws differ by at most $\epsilon$ in $W_1$ at each setting. Adding and subtracting their second moments recovers $b^2$. As $\epsilon\to0$, the greatest ambiguity in the spacing is $(2+o(1))\sqrt{S\epsilon}$. The signed clock laws can still be the full diameter $2S$ apart. Take deterministic increments $+S,-S$ and a common $b<\epsilon/2$. The outer readings each differ by only $2b$. A uniform error bound on the direction of a direct or broken route therefore requires a positive lower bound on the spacing. [Sharp square-root coefficient and a directional counterexample](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7287161695)

## C.4 Sharpness of the first-band rectangle bound {#sec-ou-appc-first-band-rectangle}

The rectangle, the mode tolerance $\delta$ and the constants $A$, $B$, $r_A$, $r_B$, and $R$ are defined in [Section 3.4.3](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-4-3).

To see sharpness, center the rectangle and average the measure over independent coordinate reflections. With $X=\cos(2\pi t_1)$ and $Y=\cos(2\pi t_2)$, the mode bounds reduce to the bounds on $\mathbb E X$, $\mathbb E Y$, and $\mathbb E(XY)$. Put $x=(1+X)/2$ and $y=(1+Y)/2$. The bilinear polynomial $xy-r_A(1-x)y-r_Bx(1-y)$ is at most $\mathbf 1_W$. On each rectangle outside $W$ this follows by checking the corners, and on the whole square the polynomial is at most one. In $X,Y$ coordinates its constant is $(1-R)/4$. When $R<1$, the three other coefficients are positive and sum to $(3+R)/4$, which gives the bound.

In cosine coordinates, put masses $1/(3+R)$, $(1+r_A)/(3+R)$, and $(1+r_B)/(3+R)$ at $(-1,-1)$, $(A,1)$, and $(1,B)$. Independent signs of the inverse cosine angles lift this law to the torus. These points avoid the open rectangle and the three moments equal $-e$, where $e=(1-R)/(3+R)$. If $e\ge0$ and $0\le\delta\le e$, mixing in mass $(e-\delta)/(1+e)$ at $(1,1)$ attains the bound. For $\delta\ge e\ge0$ the avoiding law suffices. If $e<0$, retain weight $1/(1-3e)$ on this law and put the rest on the uniform law over $(-1,-1),(-1,1),(1,-1)$. This makes all three moments zero. The lower bound applies to empirical measures of every sample size. Exact equality at a prescribed sample size also requires compatible atom weights.

### Equal-weight samples in the side-$2/3$ square {#sec-ou-appc-first-band-samples}

For the centered open square of side $2/3$, boundary points are excluded. At zero first-band Fourier error, an equal-weight sample of size $N$ can attain mass $1/12$ if and only if $N$ is divisible by twelve and repeated points are allowed. Equality in the bilinear bound forces every sample point into the torus preimages of $(1,1),(-1,-1),(-1/2,1),(1,-1/2)$ in cosine coordinates. These four cosine pairs give only six distinct points, so a distinct sample cannot attain $1/12$. The twelve-point extremizer uses one origin, three copies of $(1/2,1/2)$, and two copies of each of the four axis points with nonzero coordinate $\pm1/3$.

For $4\le N\le11$ the least hit count is one when repeats are allowed. Requiring distinct points raises it to two for $N=11$. The parameter table, the complete eleven-point equality family and its stability are given in [the detailed calculation](appendix-c-band-stability-and-flux.md#first-band-small-samples-calculations).

**All sample sizes and stability.** Zero first-band error is possible exactly for $N\ge4$. The repeated minimum is $\lceil N/12\rceil$, and the distinct minimum is $\lceil N/12\rceil+\mathbf1_{N\bmod12\in\{0,11\}}$. In particular two distinct hits suffice through $N=22$ and three are necessary at $N=23$. At $N=12k-1$ with zero Fourier error, the three corner inequalities force every $k$-hit sample to repeat the corner. Rational interval certificates supply the final two-hit seeds, and an invertible Fourier Jacobian lets these seeds absorb arbitrarily small distinct perturbations of the extremal blocks. For $N=12k$ with exactly $k$ hits and normalized first-band error at most $\delta$, the angular bottleneck distance to the unique extremal multiset is $O_N(\sqrt\delta)$. Splitting two corner copies in opposite directions shows the exponent $1/2$ is sharp. [#3747](https://github.com/the-omega-institute/trureturing-books/issues/3747#issuecomment-7258450369)

## C.5 Threshold switches for the nineteen-zero window {#sec-ou-appc-harmonic-switches}

[Read the nineteen-zero threshold derivation](appendix-c-band-stability-and-flux.md#sec-ou-appc-harmonic-switches-details).
