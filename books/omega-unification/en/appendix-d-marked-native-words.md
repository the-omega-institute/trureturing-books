# Marked Prime Frequencies in Native Gate Words

Use the [depth-$d$ native sign word](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words). For each $p$ in $2,3,5,7,11,13$, take the sign of $\cos(2^j\gamma\log p)$ at stages $0\le j<d$, with ties assigned positive. One positive ordinate $\gamma$ is retained throughout the word.

## Predicting a marked prime frequency from the native word {#ou-native-word-gain-outside-frequency}

`ARGUED` Draw a positive zeta ordinate through height $T$ with analytic multiplicity and use its six native phases to form $W_d$. Fix $0<\delta<2$ and let $m\le T^{2-\delta}$ be an integer with a prime factor outside $\{2,3,5,7,11,13\}$. For $Y_m=\cos(\gamma\log m)$, uniformly in the word and the mark, if $\log T\ge C_\delta 2^d$ then
$$
\bigl|\mathbb E_T[Y_m\mid W_d=w]\bigr|\le C'_\delta\frac{2^d}{\log T}.
$$
The optimal mean squared loss from observing the word improves on the zero predictor by at most $O_\delta((2^d/\log T)^2)$, for every $d\ge1$. This compares the two losses at the same finite-height sample.

Let $\mu$ be the empirical native phase law and $\nu$ the complex measure obtained by weighting it by $e^{i\gamma\log m}$. Then $|\nu|\le\mu$. Put $H=\lfloor\delta\log T/(2\log 30030)\rfloor$. In the Fourier box $\|k\|_\infty\le H$, each frequency of $\nu$ comes from $m\prod_p p^{k_p}$, or its inverse, written $X=A/B>1$ in lowest terms. The outside valuation keeps the ratio distinct from one, and $AB\le 30030^H m\le T^{2-\delta/2}$. The frozen classical Riemann hypothesis [@thm-ou-ch03-imported-rh] turns $X^\rho/\sqrt X$ into $X^{i\gamma}$. The [sharp-cutoff estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff), with the nearest-prime-power comparison from the six-prime gate law, gives unnormalized off-main error $O(\sqrt{AB}\log^2(3T))$. After dividing by $N(T)$ and summing the Fourier box, this is $O_\delta(T^{-\delta/4}\log^7 T)$. The exact prime-power main term can occur at most once in this box and contributes $O(1/\log T)$. Thus the product squared Fejér kernel $K$ of bandwidth $H$ gives $\nu*K$ a density bounded by $O_\delta(1/\log T)$. The same kernel gives $\mu*K$ a density $1+O_\delta(1/\log T)$ using the six geometric series of native prime-power modes.

For a single word, apply the preceding box argument with side $a=2^{-d-1}$. Domination by $\mu$ bounds the signed shift error for each box by $O(H^{-1}(a+H^{-1})^5)$, including the ties. The convolved term is $O_\delta(a^6/\log T)$. Sum over at most $64$ boxes and divide by the individual word mass, at least $64^{-d}/2$ for sufficiently large $C_\delta$. The resulting conditional mean is the optimal squared-loss predictor. Its mean square is exactly the reduction in loss. For smaller $\log T/2^d$, the trivial gain bound of one extends the estimate.

The absolute loss also depends on the mark's second moment. Applying the cutoff estimate directly at $X=m^2$ gives $\mathbb E_T Y_m^2=1/2+O(1/\log T+m\log T/T)$ for $2\le m\le T$. Thus the optimum loss is $1/2+O_\delta(1/\log T+(2^d/\log T)^2)$ for $m\le T/(\log T)^2$. For a complementary route bit with conditional success probabilities $(1\pm Y_m)/2$, the total variation distance of the two full records $(W_d,\text{bit})$ is $\mathbb E_T|\mathbb E_T[Y_m\mid W_d]|$. The same conditional estimate bounds that distance, including any common detector applied to the two records.

A geometric sum over the Fourier cube extends the first-harmonic range. Write $L=\log T$ and $P=30030$. For $2\le H\le L/(2\log P)$, the sum of normalized remainders is
$$
O\!\left(\frac{\sqrt m\,L}{T}\prod_{p\in\{2,3,5,7,11,13\}}\sum_{|k|\le H}p^{|k|/2}\right)
=O\!\left(\frac{\sqrt m\,P^{H/2}L}{T}\right).
$$
The individual-word bound is therefore $O(\min\{1,2^d/H+1/L+\sqrt m\,P^{H/2}L/T\})$. Here for $H<C2^d$ the unit bound suffices, and for larger $H$ the signed box and mass estimates apply. Put $R=\log(T^2/(mL^2))$ and take $H=\lfloor\min(L,R)/(2\log P)\rfloor$ when $H\ge2$. The last error term is at most $e^{-R/4}=O(1/H)$. In particular, for fixed $\eta>0$ and $m\le T^2/L^{2+\eta}$ the conditional estimate becomes $O_\eta(2^d/\log\log T)$. The squared-loss gain is bounded by its square. This extension holds relative to the empirical second moment at the same height.

### A joint reading can recover an odd relation between missing marks {#ou-shared-mark-odd-relation}

`ARGUED` Take a finite prime phase vector $\theta$ from one retained ordinate. The classical Riemann hypothesis [@thm-ou-ch03-imported-rh] turns the sharp-cutoff sum into unit phases, as in the preceding word bound. For each fixed nonzero frequency vector, unique factorization makes the rational ratio different from one and the normalized Landau sum tends to zero. Weyl's criterion gives the joint Haar limit. Let the calibrated full phase registers be $Y=B\theta$ for an integer valuation matrix $B$, and let $L=B^\top\mathbb Z^k$ be its integer row lattice.

For each target valuation $a_j$, prepare a sign bit $Z_j$ with conditional mean $\zeta\cos(2\pi a_j\cdot\theta)$, where $\zeta=\pm1$ is the same preparation sign for all bits. The route choices are conditionally independent given the shared ordinate. In the Haar limit, averaging a character over the fiber of $Y$ keeps it exactly when its valuation lies in $L$. This follows from the annihilator of $\ker B$, or from the diagonal form of an integer matrix. Expanding each cosine into two characters then shows that the two full laws of $(Y,Z_1,\dots,Z_r)$ agree exactly when there is no odd subset $S$ admitting signs $\epsilon_j\in\{\pm1\}$ with $\sum_{j\in S}\epsilon_j a_j\in L$. Indeed the Walsh coefficient for $S$ is the conditional product mean. Only coefficients of odd order change sign when $\zeta$ is reversed. For each $S$, the surviving characters have nonnegative multiplicities, so any surviving character gives a nonzero Walsh coefficient.

For distinct outside primes $q,p$, use $q,p,qp$ as the three marks and record only the six native registers. All three single-bit means vanish in the Haar limit. The triple product keeps exactly the two signed terms $a_q+a_p-a_{qp}=0$ and its negative. Its conditional mean is $\zeta/4$, so the two records have total variation $1/4$. Reading only the product $Z_1Z_2Z_3$ achieves the same value. A finite-height version for fixed $p,q$ and a retained depth-$d$ word has total variation $1/4+O_{p,q}((2^d+1)/\log T)$. To see it, apply the preceding signed-measure smoothing to each nonconstant rational frequency in the finite Walsh expansion. Its numerator and denominator are fixed and its outside valuation is nonzero. The constant triple terms contribute exactly the empirical word mass, and summing the signed errors across the word cells gives the stated bound. The shared ordinate is essential to the product mean in this experiment.

<a id="marked-clock-minimal-arc-four-marker-loop-phase"></a>

**Can four adjacent fringe measurements put a lower bound on a loop phase?** `MODEL` Add a fourth direction to the [three-marker experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-minimal-arc-clock-compatibility-overlap). In the order $e_1,e_2,-e_1,-e_2$, assign each direction a normalized pure marker $\psi_j$. Each pair of opposite markers is orthogonal. The four adjacent overlaps $g_j=\langle\psi_j,\psi_{j+1}\rangle$, with indices modulo four, have common modulus $v>0$. Use a principal value for the phase $\Phi=\arg\prod_j g_j$ of the four-point Bargmann product. Changing the phase convention of any marker leaves the product invariant.

`ARGUED` Rephase the four markers so that every adjacent overlap is $v e^{i\Phi/4}$. The resulting Gram matrix is circulant. Its Fourier modes have eigenvalues $1\pm2v\cos(\Phi/4)$ and $1\pm2v\sin(\Phi/4)$. Positive semidefiniteness suffices to realize a Gram matrix by four vectors, giving the precise feasible region

$$
 v\le\frac{1}{2\cos(|\Phi|/4)},\qquad |\Phi|\le\pi .
$$

For measured common visibility $v>1/2$, the four fringe contrasts alone yield $|\Phi|\ge4\arccos(1/(2v))$ under the stated calibrations. At zero loop phase the greatest possible $v$ is $1/2$, with a rank-three Gram matrix at equality. Measuring $v=1/\sqrt2$ forces phase $\pi$ modulo $2\pi$. The two-mode markers $\psi_j=(|0\rangle+i^j|1\rangle)/\sqrt2$ achieve it with adjacent-overlap product $-1/4$. This loop quantity uses the coherent readouts of four markers and requires calibrated orthogonality of the two opposite pairs.

<a id="marked-clock-minimal-arc-rh-spectral-marker-loop"></a>

**Can changing the observation delays reverse a loop phase when all four directions carry the same zero spectrum?** `MODEL` Take the two-mode markers $\psi_j=(|0\rangle+i^j|1\rangle)/\sqrt2$ from the [four-direction experiment](#marked-clock-minimal-arc-four-marker-loop-phase) and add a spectral register. Using the book's [frozen classical RH declaration](https://github.com/the-omega-institute/trureturing/blob/3d1bd3def6806395390d4c4b684ffc6942076ee3/D5/S3/Zeros/GRH.lean), retain the first $H\ge1$ conjugate pairs or the full spectrum. The pair at positive ordinate $\gamma_j$ has weight $w_j=2/(1+\gamma_j^2)$, divided equally between the signs and normalized over the retained pairs to give $\mu_H$. In $L^2(\mu_H)$ put $\chi_t(\Gamma)=e^{i\Gamma t}$. The real even transform $M_H(t)=\mathbb E_{\mu_H}\cos(\Gamma t)$ gives $\langle\chi_a,\chi_b\rangle=M_H(b-a)$. Prepare $\psi_j\otimes\chi_{t_j}$ on direction $j$ and use the same cutoff around the loop. The $t_j$ are calibrated delays on the spectral register.

`ARGUED` Put $s=3/20$. The delays $(0,s,0,s)$ give four-point Bargmann product $-M_H(s)^4/4$. Changing the delays to $(0,s,2s,3s)$ gives $-M_H(s)^3M_H(3s)/4$ because the closing delay difference is $-3s$. Both opposite-direction overlaps stay zero. `CERT` Every nonempty prefix and the full spectrum satisfy $M_H(s)<-0.19$ and $M_H(3s)>0.12$. The first product is negative with magnitude above $0.0003258$, and the second is positive with magnitude above $0.0002057$. Their loop phases are $\pi$ and $0$ modulo $2\pi$.

For verification, enclose each of the first $10142$ tabulated positive ordinates within $3\cdot10^{-9}$. Using outward rounding accumulate $Z_n=\sum_{j\le n}w_j$ and the two sums $\sum_{j\le n}w_j\cos(t\gamma_j)$. Dividing for every prefix gives $M_n(s)<-0.20960$ and $M_n(3s)>0.14030$. For longer prefixes and the full spectrum, use the [total spectral mass bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four) $Z_\infty<0.04614$. Enlarge each numerator by $[-R,R]$, where $R=0.04614-\inf Z_{10142}<0.000271$, and divide by $[\inf Z_{10142},0.04614]$. The stated sign bounds follow. The two delay schedules use identical geometric directions and differ in the spectral correlations of their markers. [Odlyzko's table and its accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="marked-clock-minimal-arc-rh-spectral-loop-errors"></a>

**Can the two loops be distinguished when each delay drifts and a small part of the spectrum has asymmetric frequencies?** `MODEL` In the [four-marker zero-spectrum experiment](#marked-clock-minimal-arc-rh-spectral-marker-loop), let each controlled delay depart from its specified value by at most $0.0005$. Each lag can then be in error by up to $0.001$. Use the spectral law $(1-\eta)\mu_H+\eta\nu$, where $0\le\eta\le0.01$ and $\nu$ is any probability law on real frequencies. Use one common law around each loop, set $s=3/20$, and keep the ideal two-mode direction markers.

`CERT` Every nonempty prefix and the complete spectrum have $M_H<-0.11$ on $[s-0.001,s+0.001]$ and $M_H>0.045$ on $[3s-0.001,3s+0.001]$. Use the table and total mass bound from the preceding experiment, substituting the indicated closed interval for the lag in every cosine. For the first $10142$ prefixes the short-lag upper bound is $-0.12294$ and the long-lag lower bound is $0.05530$. Including all possible omitted mass still gives respective bounds of $-0.11636$ and $0.04911$ for longer prefixes and the full spectrum.

`ARGUED` The contaminated characteristic function lies in the complex disk of radius $\eta$ about $(1-\eta)M_H$. A short lag has modulus at least $l_1=0.0989$ and angular deviation from the negative real axis at most $\alpha=\arcsin(0.01/(0.99\cdot0.11))$. A long lag has modulus at least $l_3=0.03455$ and deviation from the positive real axis at most $\beta=\arcsin(0.01/(0.99\cdot0.045))$. A negative lag conjugates the characteristic function and obeys the same angular bound. Write $G_{\rm alt},G_{\rm stair}$ for the actual four-point products. Four short factors versus three short factors and one long factor give

$$
 \Re G_{\rm alt}\le-\tfrac14 l_1^4\cos(4\alpha)<-2\cdot10^{-5},
 \qquad
 \Re G_{\rm stair}\ge\tfrac14 l_1^3l_3\cos(3\alpha+\beta)>7\cdot10^{-6}.
$$

The sign of the real part therefore distinguishes the two settings even with an absolute estimation error of up to $7\cdot10^{-6}$ throughout these delay and contamination ranges. The phase itself may shift continuously under those errors.

<a id="marked-clock-minimal-arc-sharp-spectral-staircase"></a>

**How large a positive loop reading can an arbitrary common frequency spectrum produce with the four direction markers calibrated?** `MODEL` Use the markers and recombination from the [four-direction zero-spectrum experiment](#marked-clock-minimal-arc-rh-spectral-marker-loop). Allow any probability law on real frequencies in the spectral register. At fixed $s>0$ let $m_j=\mathbb E e^{ijs\Gamma}$ and $A=|m_1|$. Alternating delays give $G_{\rm alt}=-A^4/4$, and staircase delays give $G_{\rm stair}=-m_1^3\overline{m_3}/4$. Shifting every frequency by a common constant preserves both products because the signed lags sum to zero. A single frequency gives $-1/4$ in both settings.

`ARGUED` For $A>0$, put $\delta=\arg m_1$ and $X=\cos(s\Gamma-\delta)$. Then $\mathbb EX=A$. The triple-angle formula gives $C=\Re(e^{-3i\delta}m_3)=\mathbb E(4X^3-3X)$, so $\Re G_{\rm stair}=-A^3C/4$. At fixed $A$ the exact attainable interval for $C$ is $[\ell(A),1]$, where

$$
 \ell(A)=
 \begin{cases}
 -1,&0\le A\le1/2,\\
 4A^3-3A,&1/2\le A\le1 .
 \end{cases}
$$

The lower convex envelope of $T_3(x)=4x^3-3x$ on $[-1,1]$ is constant at $-1$ from $-1$ to $1/2$ and agrees with $T_3$ thereafter. Mixing $X=-1,1/2$ attains the minimum for means up to $1/2$. For larger means take $X=A$. Mixing $X=-1/2,1$ attains the maximum at every $A\in[0,1]$. For each selected $X$, assign the phases $\pm\arccos X$ with equal probabilities. This realizes the required moments, and mixing the two extremal preparations gives the full interval. At $A=0$ both loop products vanish.

A positive staircase real part is possible exactly when $0<A<\sqrt3/2$. Thus an alternating reading with $|G_{\rm alt}|\ge9/64$ excludes a positive real part under the staircase delays in this calibration. Over all spectral laws the largest positive real part is $1/16$. On $1/2\le A\le\sqrt3/2$ the objective is $(3A^4-4A^6)/4$ and peaks at $A=1/\sqrt2$. The other intervals give smaller values. Equal masses at frequencies $\pm\pi/(4s)$ attain the bound.

<a id="marked-clock-minimal-arc-closed-lag-moment-disk"></a>

**Can an additional triangular loop determine whether several lag readings fit one spectrum?** `MODEL` At spacing $s>0$ write $m_j=\mathbb E e^{ijs\Gamma}$. The alternating setting measures $A=|m_1|$. On the spectral register alone, a triangle with times $0,s,2s$ measures the complex product $T=m_1^2\overline{m_2}$. The calibrated four-direction staircase measures $Q=-4G_{\rm stair}=m_1^3\overline{m_3}$. All three readings cancel a common frequency translation. [Direction markers and spectral register](#marked-clock-minimal-arc-rh-spectral-marker-loop)

`ARGUED` For $0<A<1$, set $b=\overline T/A^2$ and $d=\overline Q/A^3$. These are the second and third moments after rotation of the first moment onto the positive real axis. Define

$$
 u=\frac{b-A^2}{1-A^2},\qquad
 c=A^3+(1-A^2)(2Au-Au^2),\qquad
 R=(1-A^2)(1-|u|^2).
$$

The three observations come from a common frequency law exactly when $|u|\le1$ and $|d-c|\le R$. To obtain the disk, take four delay states $v_0,\dots,v_3$ with Gram superdiagonals $A,b,d$. Project $v_0,v_3$ onto $\operatorname{span}(v_1,v_2)$. The projected inner product is $c$ and both residuals have squared norm $R$. Their inner product $d-c$ yields the stated conditions. Conversely, residuals with that inner product exist throughout the disk. The resulting Gram matrix has a frequency realization. Mapping $v_0,v_1,v_2$ to $v_1,v_2,v_3$ preserves their inner products. Extend this isometry to a unitary on the span of the four vectors. Its spectral decomposition with weights given by the squared components of $v_0$ uses at most four frequencies. [Toeplitz dimension test for finite clock records](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-finite-clock-resolution)

For $A=1/2$ and $b=-1/2$ the disk reduces to the single value $d=-1$, attained by equiprobable phases $\pm\pi/3$. At $b=1/4$ its center is $1/8$ and radius $3/4$. The individually attainable value $d=1$ is inconsistent with this triangular reading. The boundary $A=1$ requires $T=Q=1$, and $A=0$ requires $T=Q=0$. The test decides existence of a frequency law. Frequencies retain their $2\pi/s$ sampling ambiguity.

## Finite bandlimited preparations near the square of the height {#ou-bandlimited-native-marked-words}

`ARGUED` Use the real zero ordinates supplied by the frozen classical Riemann hypothesis [@thm-ou-ch03-imported-rh]. On the signed spectrum choose a height scale $T$ and nonnegative weight
$$
w_T(t)=\frac{t^2+1/4}{T^2}\operatorname{sinc}^{8}\!\left(\frac{t}{8T}\right).
$$
Retain one ordinate for the six cosine-sign registers throughout the word. For the marked bound take an integer $2\le m\le T^2(\log T)^2$ with at least one outside prime divisor. The weight is even, has angular Fourier support $[-1/T,1/T]$, and vanishes at the two poles $t=\pm i/2$ in the explicit formula. The total zero weight $Z_T$ is of order $T\log T$ by its zero-frequency gamma integral, after scaling $t=T u$. The Fourier transform of the weight is bounded by $O(T)$. [Guinand–Weil normalization](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-background-kernel)

For a nontrivial rational frequency $X=A/B>1$, use the even test $w_T(t)\cos(t\log X)$. The pole terms vanish. The normalized gamma integral is $O(1/(T\log X))$ by integration by parts, since the derivative of the weighted gamma density has $L^1$ norm $O(\log T)$. In the native Fourier cube $\|k\|_\infty\le H\le\log T/(2\log 30030)$, the denominator before possible inversion is at most $30030^H$. If $X<2$, this gives $A\le2\cdot30030^H$ and $\log X\ge1/A$. Thus all the gamma terms sum to $O(H^6 30030^H/T)$.

The prime sum uses only integers $n$ with $|\log(n/X)|\le1/T$. A nonexact term has $|\log(n/X)|\ge1/(2A)$ and can occur only if $X\ge\sqrt T/2$ on this band. Up to $X=T^{3/2}$ their normalized weight per mode is $O(T^{-1/4})$ by counting integers. Exact prime-power terms sum to $O(1/\log T)$ by the same valuation argument as before. For $X\ge T^{3/2}$ the interval has length comparable to $X/T$. Brun–Titchmarsh bounds its prime count by $O(X/(T\log T))$, and higher prime powers contribute $o(X/T)$ in von Mangoldt weight by spacing of powers. The normalized prime weight is then $O(\sqrt X/(T\log T))$ per mode. A geometric sum over the marked cube bounds these large-frequency terms by $O(\sqrt m\,30030^{H/2}/(T\log T))$. [The short-interval prime bound, modulus one](https://doi.org/10.1112/S0025579300004708)

Apply the preceding word-box argument to the unmarked and marked laws at this height scale. Writing $L=\log T$, the conditional cosine is bounded in absolute value by $O(\min\{1,,2^d/H+1/L+\sqrt m\,30030^{H/2}/(TL)\})$. For each fixed $\eta>0$ and $m\le T^2L^{2-\eta}$, choose $H$ of order $\log\log T$ with a sufficiently small constant depending on $\eta$. The bound is $O_\eta(\min\{1,2^d/\log\log T\})$.

There is a word-local truncation estimate. For $2^d\le c\log T$ the mass of each word under every scale $S\ge T$ is comparable to $64^{-d}$. On $S<|t|\le2S$, the weight $w_S$ is bounded below and $w_T$ is $O((S/T)^{-6})$. The discarded weight conditioned on each word after omitting $|t|>UT$ is therefore $O(U^{-5}(1+\log U/\log T))$, by dyadic summation and $Z_S/Z_T\asymp S\log S/(T\log T)$. Renormalizing the retained sample changes its conditional mean by at most twice that tail. At maximum included height $Q$, choose $U=(\log\log Q)^{1/5}$ and $T=Q/U$. This gives $O_\eta(\min\{1,2^d/\log\log Q\})$ uniformly for $m\le Q^2(\log Q)^{2-\eta}$ at the finite weighted sample. The improvement in squared loss over the zero predictor is at most the square of this bound.
