# C.6 Zero Real-Part Weights and Phase Cancellation

Fix $X=e^\lambda>1$ and assume the von Mangoldt function satisfies $\Lambda(X)=0$, so $X$ is not a prime power. Write $\rho=\beta+i\gamma$ and $\delta_\rho=\beta-1/2$, and count zeros with multiplicity. The weighted sum $W_\lambda$, the unweighted sum $S_\lambda$, and their difference $C_\lambda=W_\lambda-S_\lambda$ are defined in [§3.2](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2).

For the actual zeta zeros, retaining the real-part weights recovers the endpoint term on average over heights without using RH. Let $S(t)$ be the argument term in the Riemann–von Mangoldt formula. Away from zero ordinates, $N(t)=1+\vartheta(t)/\pi+S(t)$, with $\vartheta$ the Riemann–Siegel theta function. Subtract the smooth endpoint term from the weighted sum

$$
R_X(t)=\sum_{0<\gamma\le t} X^{\rho-1/2}
       -\frac{e^{it\lambda}}{2\pi i\lambda}\log\frac{t}{2\pi}.
$$

A direct derivation (`ARGUED`) gives

$$
\frac1U\int_U^{2U}\bigl|e^{-it\lambda}R_X(t)-S(t)\bigr|^2\,dt=O_X(1),
\qquad
\frac1U\int_U^{2U}|R_X(t)|^2\,dt\sim\frac{\log\log U}{2\pi^2}.
$$

Here the bandwidth is fixed at $B=1$. The unconditional Guinand–Weil formula samples at the complex ordinates $\gamma-i(\beta-1/2)$. When the sharp window is restored, the reflected zeros $\beta+i\gamma$ and $1-\beta+i\gamma$ at the same height cancel the linear terms in the complex shift. The remaining endpoint errors are weighted by $(\beta-1/2)^2$. Selberg's zero-density bound gives $\sum_{0<\gamma\le U}(\beta-1/2)^2=O(U/\log U)$. Localizing these weights with a kernel that decays cubically away from the endpoints gives a height average of $O(1/\log U)$ and a pointwise bound of $O(\log U)$ for the moving endpoint. Their product bounds the mean square. The lower-endpoint error is uniformly bounded. [Carneiro and Milinovich, *On Littlewood's Estimate for the Modulus of the Zeta Function on the Critical Line* (2024), Lemma 4](https://arxiv.org/pdf/2403.17803v1#page=5) · [Simonič, *Explicit Zero Density Estimate for the Riemann Zeta-Function Near the Critical Line* (2019), Eq. (3)](https://arxiv.org/pdf/1910.08274v2)

On the real axis, integration by parts against the zero-counting formula isolates the upper-endpoint term $e^{it\lambda}S(t)$. The remaining terms consist of bounded terms and a convolution of $S_1(t)=\int_0^t S(u)\,du$ against a finite measure. The measure has an atom at zero and a density that decays cubically. Selberg's mean-square bound for $S_1$ controls the convolution, and his second moment for $S$ supplies the asymptotic constant. Thus for fixed $\varepsilon>0$, the fraction of heights in $[U,2U]$ with error greater than $\varepsilon\log t$ is at most $O_X(\varepsilon^{-2}\log\log U/(\log U)^2)$. A bound at every height requires further control of the error at those exceptional heights.  [Selberg (1946), Theorems 6 and 7, as stated by Chirre and Quesada-Herrera in *The Second Moment of $S_n(t)$ on the Riemann Hypothesis* (2021), Eqs. (1.4)–(1.5)](https://arxiv.org/pdf/2006.08503v2#page=2)

Keeping the imaginary part of the complex readings reveals a higher-order endpoint fluctuation (direct derivation, `ARGUED`). By the critical-line theorem [@thm-ou-ch03-imported-rh], every nontrivial zero has real-part weight one. Fix $h=\log 6$ and set $U_j(T)=e^{-ijhT}R_{6^j}(T)$ for $j=1,2$, with a shared right-closed cutoff $T$. Let $S_n$ denote the standardized $n$-fold primitive of $S$, with the integration constants in Carneiro and Chirre's Eq. (1.1). The third primitive also has the horizontal-integral representation $S_3(t)=-\frac{1}{2\pi}\int_{1/2}^\infty(\sigma-1/2)^2\log|\zeta(\sigma+it)|\,d\sigma$. At every sufficiently large real height $T$,

$$
\operatorname{Im}\bigl(U_2(T)-2U_1(T)\bigr)
=6h^3S_3(T)+O_h\!\left(\frac{\log T}{(\log\log T)^6}\right).
$$

First convolve the window in zero height with a real, even, rapidly decaying kernel $K$ of bandwidth one, with $\int K=1$. Write $q(u)=\mathbf1_{u>0}-\int_{-\infty}^uK(v)\,dv$, whose jump at zero is one. The oscillatory integrals for prime powers in the bands are uniformly bounded because both $6$ and $36$ have two distinct prime factors. Restoring the sharp window leaves a shared real endpoint term $S(T+)$, which disappears in the imaginary parts. The resulting convolution kernel is $(qF)'$, where $F(u)=\sin(2hu)-2\sin(hu)$. Its derivatives of orders zero through two and of order four vanish at zero, while $F'''(0)=-6h^3$. Three integrations by parts produce $6h^3S_3(T)$. Integrating the density term twice more allows the pointwise bound for $S_5$ and the kernel's decay to control the remainder. The derivation also applies when the cutoff is exactly a zero ordinate.

If the complex error in each reading has modulus at most $\varepsilon$, dividing by $6h^3$ gives a measurement error of at most $\varepsilon/(2h^3)$, in addition to the analytic remainder in the formula. Opposite imaginary errors attain this measurement bound. [Carneiro and Chirre, *Bounding $S_n(t)$ on the Riemann Hypothesis*, Theorem 1 and Lemma 2](https://arxiv.org/pdf/1702.04099#page=2)

With classical RH from [@thm-ou-ch03-imported-rh], a common right-closed cutoff allows both leading endpoint fluctuations to cancel (hand derivation, `ARGUED`). Set $h=\log 6$ and $U_j(T)=e^{-ijhT}R_{6^j}(T)$ for $j=1,2,3$. Let $S_2$ be the standard second primitive of the argument term, with $S_2'=S_1^{\mathrm{std}}$, $S_2(0)=1/8$, and $S_1^{\mathrm{std}}(t)=\pi^{-1}\int_{1/2}^\infty\log|\zeta(\sigma+it)|\,d\sigma$. For every sufficiently large real height $T$,

$$
U_1(T)-2U_2(T)+U_3(T)
=-2h^2S_2(T)+O_h\!\left(\frac{\log T}{(\log\log T)^4}\right).
$$

The three readings share the upper-endpoint term $S(T+)$, which cancels. Write $q(u)$ for the step at the moving endpoint minus its smoothed value, so its jump at zero is one. After rotating the phases back, the combined convolution kernel is $(qF)'$, where $F(u)=e^{ihu}(1-e^{ihu})^2$. Since $F(0)=F'(0)=0$, two integrations by parts give a single atomic term $F''(0)S_2(T)=-2h^2S_2(T)$. Integrating the density term by parts once more bounds the remainder by the pointwise estimate for $S_3$ and cubic kernel decay. With bandwidth one, the prime side sees only the finitely many prime powers with $|\log n-jh|<1$. Each oscillatory integral is uniformly bounded because $6^j$ has two distinct prime factors. If each complex reading has error of modulus at most $\varepsilon$, the second difference has error of modulus at most $4\varepsilon$. Equality occurs when the errors on the outer channels agree and the middle error has the opposite sign. [Carneiro and Chirre, *Bounding $S_n(t)$ on the Riemann Hypothesis*, Eq. (1.1), Theorem 1, and Lemma 2](https://arxiv.org/pdf/1702.04099#page=2)

By the classical critical-line theorem [@thm-ou-ch03-imported-rh], every nontrivial zero has real part $1/2$, so its real-part weight is one. The argument term can then be isolated at every sufficiently large real height (direct derivation, `ARGUED`). Write $S(T+)$ for the right limit so that it counts multiplicity in the same way as the right-closed window. At a fixed nonresonant frequency $\lambda=\log X$,

$$
e^{-i\lambda T}R_X(T)=S(T+)+O_X\left(\frac{\log T}{(\log\log T)^2}\right).
$$

Use the unit-integral even kernel $K(u)=\frac{3}{8\pi}(\sin(u/4)/(u/4))^4$, with bandwidth one. Set $q(u)=\mathbf1_{u>0}-\int_{-\infty}^uK(v)\,dv$. The hard window minus its smoothed version is $q(x)-q(x-T)$. The prime-power side of the Guinand–Weil formula retains only terms with $|\pm\log n-\lambda|\le1$. The time integral of each term is at most $2/|\lambda\mp\log n|$ in modulus. Since $\Lambda(X)=0$, the prime-power and pole terms together contribute $O_X(1)$. In restoring the hard window, integration by parts against the counting formula gives $S(T+)$ at the moving endpoint. The remaining moving term integrates the odd extension of the argument against $L(u)=e^{i\lambda u}(i\lambda q(u)-K(u))$. A second integration by parts integrates the even extension of $S_1$, evaluated at $T+u$, against the finite measure $-dL(u)$. Its atom at zero is $-i\lambda\delta_0$ and its continuous part decays as $(1+|u|)^{-3}$. On $|u|\le T/2$ apply the pointwise bound for $S_1$ that follows from the classical critical-line theorem. The outer portion contributes $O_X(T^{-2}\log T)$. At a zero ordinate, the phase-demodulated hard sum and $S(T+)$ both jump by the full multiplicity at that height. [The RH input in Section 3.1](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Carneiro, Chandee, and Milinovich, Theorem 1](https://arxiv.org/pdf/1309.1526#page=2)

Demodulating and subtracting two fixed nonresonant readings at the same cutoff cancels the common argument term. Both readings use the same multiplicity convention. If each has absolute error at most $\eta$, the additional error in their difference is at most $2\eta$.

**Comparing adjacent rank windows (hand derivation, `ARGUED / CERT`).** List the positive ordinates $\gamma_r$ with analytic multiplicity. At start $a$, give the three lag-two gaps $\gamma_{a+j+2}-\gamma_{a+j}$ for $j=1,2,3$ weights $1/4,1/2,1/4$, then move the start to $a+1$. With $a=1$, the first window minus the second gives $[2(\gamma_4+\gamma_5)-\gamma_2-\gamma_3-\gamma_6-\gamma_7]/4$. The difference lies in $[0.54551825,0.54552225]$. Reusing the same height error for each rank occurrence makes the maximum contrast error twice the per-occurrence bound. [Positive-ordinate enclosures](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

Taking the ratio of the labelled phasors $e^{4i\gamma_r\log 17}$ and $e^{4i\gamma_r\log 2}$ cancels the common phase at each exposure. Its period in height is $P=2\pi/(4\log(17/2))$. Predict each gap phase from the enclosure centers. With zero linear drift and at most $1/5$ turn of error in each ratio phase, the prediction error of at most $2\cdot10^{-6}/P$ turns and the combined endpoint error of at most $2/5$ turn add to less than half a turn. The lift nearest the prediction is therefore unique. The resulting error in the height contrast is at most $2P/5<0.32$, so the order remains detectable. [Rank-block derivation and interval check](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7367869653)

In the waist model the apparatus can assign one window to each of the two equal-length routes. When the terminal pointers are reflections across the memory line and use the same window, both squared projections and the spectral reading agree. [Equal-length waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

<a id="ou-landau-three-imaginary-endpoint"></a>

**One frequency, three cutoffs (direct derivation, `ARGUED`).** To recover the multiplicity at a cutoff $T$, fix a nonresonant frequency $\lambda=\log X>0$, place two more cutoffs at $a<T<b$, and use the imaginary readings $v(t)=\operatorname{Im}\sum_{0<\gamma\le t} e^{-i\lambda(t-\gamma)}$ after demodulation and subtraction of the known smooth background. The critical-line theorem sets the real-part weight of each actual zero to one. An atom admitted exactly at $T$ enters as a real number, so $v(T)$ alone misses it. Put $\alpha=\lambda(T-a)$ and $\beta=\lambda(b-T)$, both in $(0,\pi/2]$, with $a>0$. Apart from the center, $(a,b]$ contains at most a known integer $M\ge0$ copies counted with multiplicity, each at distance at least $d>0$ from $T$. Write $\delta=\lambda d$, $k(\theta)=\sin(\max(\theta-\delta,0))/\sin\theta$, and $B=M\max(k(\alpha),k(\beta))$. Round a noninteger count bound down first.

Rotate $Z(t)=\sum_{0<\gamma\le t}e^{-i\lambda(t-\gamma)}$ back to $a$ and forward to $b$ from $T$, then take imaginary parts. The two equations cancel $\operatorname{Re}Z(T)$ and give

$$
D(v)=\frac{-v(a)+v(T)\cos\alpha}{\sin\alpha}
+\frac{-v(b)+v(T)\cos\beta}{\sin\beta}=m+r,\qquad 0\le r\le B.
$$

Here $m$ is the multiplicity at $T$. To get $r$, sum the multiplicities in $(a,T)$ with weights $\sin(\lambda(\gamma-a))/\sin\alpha$ and those in $(T,b]$ with weights $\sin(\lambda(b-\gamma))/\sin\beta$. An atom at $a$ belongs to the earlier state, and one at $b$ contributes zero. With error at most $\eta$ per reading, the error in $D$ is at most $G\eta$, where $G=\cot(\alpha/2)+\cot(\beta/2)$. Look for nonnegative integers in the closed interval $[D(\widetilde v)-G\eta-B,D(\widetilde v)+G\eta]$. If $B+2G\eta<1$, there is at most one. An application to actual zeros requires independently established $M$ and $d$.

`MODEL` In the synthetic integer spectrum, allow an arbitrary complex initial state $Z(a)$ and independently movable local atoms.

`ARGUED` With these preparations the interval gives every feasible multiplicity. To realize every initial state by an integer history on positive ordinates, $a\ge2\pi/\lambda$ suffices. Place all $M$ copies at one movable ordinate on the side with the larger $k$. The sine weight varies continuously up to its maximum, and an empty tail gives zero. The two real coordinates of the initial state fit the first two readings since $\sin\alpha>0$, and $D$ then fixes the third. Thus when $B<1$, the reading bands for adjacent multiplicities are $(1-B)/G$ apart, with equality along $(-1,1,-1)$. The midpoint of two closest true readings fits both at error radius $(1-B)/(2G)$. When $B\ge1$, even exact readings can agree.

Fix the total span $\alpha+\beta$, isolation distance, and count bound. If symmetric cutoffs are admissible and their error threshold is positive, they uniquely maximize it. Since $k(\theta)$ is nondecreasing, symmetry minimizes $B$. Strict convexity of $\cot(\theta/2)$ also makes $G$ strictly smallest there. For example, take cosine-sine pairs $(3/5,4/5)$ and $(4/5,3/5)$ on the left and right, $M=1$, and $\sin\delta=7/25$ with $\delta<\pi/2$. Then $B=3/4$, $G=5$, and the threshold is $1/40$. With the same total span split evenly, the threshold is $2(\sqrt2-1)/25$.

**Optimal window length for an integer endpoint reading (hand derivation, `ARGUED`).** A single channel can retain the jump at the cutoff. By [@thm-ou-ch03-imported-rh], the real-part weight of each zero is one. Multiplying the jump of the right-closed hard sum at $T$ by $e^{-i\lambda T}$ gives the analytic multiplicity $J$ at that ordinate. Consider a local readout with phase origin $T$ and a calibrated subtraction of the response to the left of $T$. Write $x=\gamma-T$. Take the causal difference kernel $k(s)=e^{-as}-e^{-bs}$ for $s\ge0$ and zero for $s<0$, with $0<a<b$. The real reading at delay $u$ is $Jk(u)+\int k(u-x)\cos(\lambda x)\,\mathrm d\mu_+(x)$, where $\mu_+$ is a model spectrum of integer multiplicities on $x>0$. The two exponential weights use a fixed spectrum, as do the [positive heat traces in Chapter 5](ch05-kinetic-trace-and-uv-ceilings.md#def-ou-ch05-kinetic-trace). Here the exponent uses an ordinate delay. In Chapter 5 it uses squared mass.

Suppose $\mu_+((0,s])\le Ms^\alpha$, where $M,\alpha>0$, and set $d=M^{-1/\alpha}$. The first and second right-hand atoms can arrive no earlier than $d$ and $2^{1/\alpha}d$, respectively. Suppose $d<\log(b/a)/(b-a)$ and write $A=e^{-ad}$, $B=e^{-bd}$ and $c=|\cos(\lambda d)|$. If $0<c<(bB-aA)/(b-a)$, set

$$
t_p=d+\frac{1}{b-a}\log\frac{b(B-c)}{a(A-c)} .
$$

Require $t_p\le2^{1/\alpha}d$ and suppose $\cos(\lambda x)$ has a fixed weak sign and magnitude at most $c$ throughout $[d,t_p]$. For any window length $H\ge d$, put $h=\min(H,t_p)$. The minimum uniform distance between records with different endpoint multiplicities is

$$
D_H=k(h)-c\,k(h-d).
$$

Exact integer recovery is guaranteed precisely when the pointwise absolute error bound is strictly less than $D_H/2$. As the window extends beyond $d$, the distance increases up to $t_p$ and stays constant thereafter.

At $h$, at most one right-hand atom contributes. Since $t_p\le\log(b/a)/(b-a)$, the kernel increases over the required delays. Its fixed sign and the increase of the kernel put its reading in a one-sided interval of length $c\,k(h-d)$, so a single reading gives the stated separation bound. Subtracting the midpoint of the tail interval, dividing by $k(h)$ and rounding gives exact recovery below the sharp threshold. Take two spectra with adjacent multiplicities and put one atom at $d$ in whichever spectrum reduces the difference. Their difference is $k(u)$ for $u\le d$ and $(A-c)e^{-a(u-d)}-(B-c)e^{-b(u-d)}$ thereafter. Since $0<c<(bB-aA)/(b-a)<B<A$, the latter stays positive. Differentiation gives its unique peak at $t_p$, followed by decay. The midpoint of the two records is compatible with both at error radius $D_H/2$.

For example, take $b=2a$, $\lambda=\log(3/2)$, $\lambda d=\pi/3$, $e^{-ad}=41/50$ and $\alpha=1$. Then $t_p<3d/2$ and both the phase and counting conditions hold. With $z=e^{-a(u-d)}$, the quadratic $(8/25)z-(431/2500)z^2$ peaks at $z=400/431$. The minimum distance grows from $369/2500$ at $H=d$ to $64/431$ at $H=t_p$. This sharp value applies to the model class defined by the envelope. Applying it to actual zeros requires independent checks of the local counts and the phase window. [Endpoint research](https://github.com/the-omega-institute/trureturing-books/issues/1927)

**When does a longer window help recover integer multiplicity? (`MODEL / ARGUED`).** At a cutoff $T$, the critical-line theorem makes the jump of $R_X$, multiplied by $e^{-i\lambda T}$, equal to the analytic multiplicity $J$. Suppose the response from before the cutoff has been calibrated and subtracted. Compare positive integer atomic spectra on the right satisfying $\mu_+((0,s])\le Ms^\alpha$, where $M,\alpha>0$ and the bound holds throughout the observation window. The delay is $x=\gamma-T>0$. Use a common phase to measure
$$
F(u)=Jk(u)+\int_{(0,u]}k(u-x)\cos(\lambda x)\,d\mu_+(x),
\qquad
k(s)=
\begin{cases}
e^{-as}-e^{-bs},&s\ge 0,\\
0,&s<0,
\end{cases}
\quad 0<a<b .
$$

Put $d=M^{-1/\alpha}<\log(b/a)/(b-a)$. The integer count bound excludes atoms from $(0,d)$, and $k(0)=0$, so $F(d)=Jk(d)$. On $[0,d]$, the minimum uniform distance between records with different endpoint counts is $k(d)$, attained by adjacent counts with empty right tails. The single-sample inverse amplifies error by $1/k(d)$. Rounding guarantees recovery at error strictly below $k(d)/2$.

For any extended window $[0,H]$ with $H>d$, this minimum distance is still $k(d)$ if and only if $|\cos(\lambda d)|\ge k'(d)/(b-a)$. To attain equality, take adjacent endpoint counts and give one spectrum an extra atom at delay $d$, choosing the spectrum according to the sign of the cosine. Write $A=e^{-ad}$, $B=e^{-bd}$ and $c=|\cos(\lambda d)|$. At delay $d+w$ the signed difference is $(A-c)e^{-aw}+(c-B)e^{-bw}$. For $c\le A$ above the stated threshold, this difference is nonnegative and decreases with $w$. For $c>A$, its positive values are bounded by the difference at $c=A$. Its negative values are bounded below by the difference at $c=1$, whose minimum has magnitude at most $(1-a/b)(1-A)(a/b)^{a/(b-a)}\le A-B$. The last inequality follows from $A\ge(a/b)^{a/(b-a)}$ and convexity of $z^{b/a}$. The uniform distance is therefore $k(d)$, and the closed error balls meet at radius $k(d)/2$.

If $c<k'(d)/(b-a)$, take $v>0$ small enough that $r=d+v\le H$ and $Mr^\alpha<2$. At most one right atom contributes to each record at $r$. The cosine keeps its sign on $[d,r]$, so the contributions lie in an interval of length $\ell(r)=\max_{d\le x\le r}|\cos(\lambda x)|k(r-x)$. Readings for adjacent endpoint counts are separated at $r$ by at least
$$
k(r)-\ell(r)=k(d)+[k'(d)-(b-a)c]v+O(v^2)>k(d).
$$
On the short window $[0,r]$, adjacent counts and one right atom attaining $\ell(r)$ realize this distance. The record difference increases before the atom enters, and its derivative after entry tends uniformly to the positive value $k'(d)-(b-a)c$, so its maximum is at $r$. For $ad=\log(4/3)$, $b=2a$ and $\alpha=1$, the noise radius on $[0,d]$ is $3/32$. If $\lambda d=2\pi/3$, it stays $3/32$ for every $H>d$. If $\lambda d=\pi/2$ and $e^{-a(r-d)}=99/100$, then $k(r)=30591/160000$ and the range of right-tail contributions has length less than $11/17500$. The sharp noise radius on $[0,r]$ is thus greater than $213433/2240000$. The guarantee uses the common phase, the calibrated response from before the cutoff, and the independently specified bound on right-hand counts.

The same $S_1$ gives a horizontal integral for the error from dropping the real-part weights. Set $J(t)=\int_{1/2}^{\infty}\log|\zeta(\sigma+it)|\,d\sigma$. At the fixed nonresonant frequency, a direct derivation (`ARGUED`) gives the following formula with the upper endpoint included.

$$
\sum_{0<\gamma\le T}\bigl(e^{\lambda\delta_\rho}-1\bigr)e^{i\lambda\gamma}
=\frac{\lambda^2}{\pi}\int_3^T e^{i\lambda t}J(t)\,dt+O_\lambda(\log T).
$$

Reflection at each ordinate turns the left side into twice a weighted count to the right of the critical line, with weight $g(x)=\cosh(\lambda x)-1$ for $x=\beta-1/2>0$. Extend $g$ by zero for $x\le0$. Both $g$ and $g'$ vanish at zero, so the critical line contributes no boundary distribution. Test the distributional Laplacian of $\log|\zeta|$ against $e^{i\lambda t}g(x)$. The bulk coefficient follows from $g''-\lambda^2g=\lambda^2$ for $x>0$. At the right edge $\sigma=2$, both the boundary term and the tail of $J$ for $\sigma\ge2$ have absolutely convergent Euler series. Nonresonance bounds their phase integrals uniformly. The local estimate for the logarithmic derivative bounds the horizontal boundary terms by $O_\lambda(\log T)$. Taking the right-hand limit in height includes the full multiplicities at that height. [Titchmarsh, *The Theory of the Riemann Zeta-Function*, second edition, §9.6(A)](https://sites.math.rutgers.edu/~zeilberg/EM18/TitchmarshZeta.pdf) · [Boundary calculation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7239241148)

The Cauchy–Riemann equations give $J(t)/\pi=S_1(t)+\mathrm{const}$. Bounding the weight correction by $O_\lambda(\log T)$ is therefore equivalent to bounding $\int_3^T e^{i\lambda t}S_1(t)\,dt$ on that scale. This requires cancellation across the height interval.

Averaging over a fixed compact frequency interval $I\subset\mathbb R$ gives a quantitative bound on this cancellation. For $U\ge3$, a hand derivation (`ARGUED`) yields

$$
\int_I\max_{0\le T\le U}|C_\lambda(T)|^2\,d\lambda
\ll_I \frac{U}{(\log U)^2}.
$$

Group the ordinates into unit intervals and let $B_j$ be the sum of $\delta_\rho^2$ in group $j$. Each group contains $O(\log U)$ zeros. Integrating Selberg's density estimate gives $\sum_{\gamma\le U}\delta_\rho^4\ll U/(\log U)^3$, so $\sum_j B_j^2\ll U/(\log U)^2$. Expanding the phase within each group and the hyperbolic cosine weight in power series gives Fourier polynomials with the group index as the integer frequency and coefficients bounded by $B_j$ times summable factors. The Carleson–Hunt maximal inequality bounds all partial sums over complete groups. The group containing the cutoff is bounded by its own mass and includes any ordinates at the upper endpoint. [Simonič, Eqs. (1) and (3)](https://arxiv.org/pdf/1910.08274v2#page=1) · [Oberlin et al., Theorem 1.1](https://arxiv.org/pdf/0910.1555#page=2) · [Derivation and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7239462563)

The frequencies in $I$ for which the modulus of the correction exceeds $A>0$ at some $T\le U$ therefore form a set of measure $O_I(U/(A^2(\log U)^2))$. Applying Borel–Cantelli at dyadic heights gives $C_\lambda(T)=O_{\lambda,\varepsilon}(\sqrt T/(\log T)^{1/2-\varepsilon})$ for each $\varepsilon>0$ and almost every $\lambda$, along all real heights. The prescribed shell modes form a countable set and still require estimates at individual frequencies.

The phase boundary for a fixed-frequency estimate is explicit in the same synthetic spectrum. Take $\gamma_k=2\pi k$, $m_k=\lfloor\log(2\pi k)\rfloor$, and $\delta_k=2/\log(2\pi k)$, with $m_k$ reflected zeros at each ordinate. Set $u=1/\log T$ and $T=2\pi N$. Every $\gamma_k\le T$ then has $\delta_k>u$, so

$$
D_\lambda(u,T)=\sum_{k=16}^{N}m_k e^{2\pi i\lambda k}.
$$

For $\lambda\notin\mathbb Z$, the geometric partial sums have modulus at most $2/|1-e^{2\pi i\lambda}|$. Abel summation against the monotone sequence $m_k$ therefore gives $D_\lambda(u,T)=O_\lambda(\log T)$. For $\lambda\in\mathbb Z$, the phase is exactly resonant and

$$
D_\lambda(u,T)=\sum_{k=16}^{N}\lfloor\log(2\pi k)\rfloor
=\frac{T}{2\pi}\log T+O(T).
$$

The model still has only $O(\log T)$ zeros in each unit-height interval. Moreover, $\mathbf 1_{\{\delta_k>v\}}\le e^{1/2}(2\pi k)^{-v/4}$, so for $0\le v\le1/2$ its off-line count is $O(T^{1-v/4}\log T)$ and has the Selberg-type density order used above. Thus the counting, reflection, and density inputs permit both logarithmic phase sums at noninteger frequencies and $T\log T$ resonance at integer frequencies. They cannot by themselves imply the prescribed-frequency bound $O_\lambda(T)$. For the actual zeta problem with $\lambda=\log X$ and $\Lambda(X)=0$, additional arithmetic information on the ordinates is still required. [Phase boundary derivation and computation](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7239588238)

At a fixed frequency, smooth weights can cancel phases that a sharp threshold retains. Write $D_\lambda(u,T)=\sum_{0<\gamma\le T,\ \beta>1/2+u}e^{i\lambda\gamma}$. The lattice above shows how resonance occurs. The sharp threshold can still retain a phase sum of order $T\log T$ even when $W_\lambda(T)$ and $S_\lambda(T)$ both follow the same smooth endpoint term to within $O_\lambda(1)$.

For any fixed $\lambda>0$, construct a second reflected spectrum (hand derivation, `ARGUED`). In each period of length $2\pi/\lambda$, distribute zeros in groups of four on an equally spaced grid, using the smooth Riemann–von Mangoldt main term to set the count. At each grid point with phase in $(0,\pi/2]$, assign one pair the offsets $\pm b$. At its opposite phase, assign two pairs the offsets $\pm a$. Choose $a,b$ so that $\cosh(\lambda b)-1=2(\cosh(\lambda a)-1)$. The two groups then cancel exactly in $C_\lambda$. Moving one critical-line zero slightly to the left of each period's right endpoint supplies the smooth endpoint increment for the unweighted sum. The counting error is $O_\lambda(1)$, the off-line count satisfies the same Selberg-type bound, and $C_\lambda(T)=O_\lambda(1/\log T)$.

If $t_+$ denotes a period's right endpoint, take $b=6/(5\log t_+)$. Then $a<0.9/\log t_+$ in all sufficiently high periods. At $u=1/\log T$, the larger offsets enter the sum from every complete period, while the smaller offsets can enter only from periods with $t_+<T^{0.9}$. Summing the grid phases in the first quadrant gives

$$
D_\lambda(1/\log T,T)=\frac{1+i}{16\pi^2}\,T\log T+O_\lambda(T).
$$

A finite synthetic spectrum with two heights and nine offsets gives an exact test (`CERT`). Even with zero weighted corrections at $\lambda,3\lambda,5\lambda,7\lambda$, the magnitude of the phase sum at the strict cut $\delta>\delta_4$ can exceed $1/4$ of the total pair count. At $2\lambda$ both heights have phase $+1$, so their corrections add. With those four cancellations imposed, a second-harmonic correction of at most $1/2048$ per point in the window keeps the normalized reading below $1/4$ in magnitude. The sharp maxima for three and four odd harmonics and the sharp lower bound at the second harmonic are in [Appendix C.2](appendix-c.md#bounds-for-the-brackets-and-fourier-sums).

For the actual zeta spectrum, one can study the smooth bulk integral directly to bound the weight correction at a specified frequency. A sharp-threshold bound also needs control of how the phase depends on the size of the offset. The collision estimate in [§3.3](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-3) requires control of ordinate sums across a frequency band that grows with height. [Reflected construction, endpoint derivation, and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240037839)

## Three timed readings and a three-band clock sweep {#sec-ou-timed-readings-and-triangular-sweep}

Both calculations use the classical RH theorem [@thm-ou-ch03-imported-rh] to write every nontrivial zero as $1/2+i\gamma$ with real $\gamma$. Take the complete arithmetic remainder $U$ and first Li mass $M$ from the Fejér criterion in §3.1. [Fejér criterion and notation](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap)

**A bound on the diameter of failures with three readings (hand derivation, `ARGUED`).** Use these same $U$ and $M$. Set $d(y)=ye^{-y/2}$ and $A(y)=yd(y)$, with common drift $q(y)=A(y)/(65536M)$. Take nominal offsets $s_j=-1/4,0,1/4$ with weights $p_j=1/4,1/2,1/4$. Read at $t_j(y)=y+q(y)+d(y)(s_j+e_j(y))$, allowing each $e_j(y)\to0$, and keep the gains $e^{-s_jd(y)/2}$.

The combined reading is $V(y)=E(y)+\sum_j p_j e^{-s_jd(y)/2}U(e^{t_j(y)})$, with upward error $E(y)\le y^2/192$. Let $S_Y$ be the set of times in $[Y,Y+1]$ for which $M e^{y/2}-V(y)<y^2/32$.

On the spectral-deficit scale $A(y)$, the threshold, upward error and common drift give a budget $L=1/32+1/192+1/131072$. For two failures $u\le v$ in one window, let $r$ be a subsequential limit of $(v-u)/d(u)$ as $Y\to\infty$. At scaled frequency $\xi$, the three weights give $P(\xi)=(1+\cos(\xi/4))/2$, and averaging the two times contributes a phase factor of modulus $|\cos(r\xi/2)|$. The prime-power ramps have upward derivative jumps. For $G(t)=e^{-t/2}U(e^t)$ this gives $G''\ge G/4-e^{t/2}$ in distributions. Let $F(b)$ be the weighted average of the six deficits $M-G$ translated by $bd(u)$, divided by $A(u)$. The two failures give $F(0)\le L+o(1)$. Because $d(u)^2e^{u/2}=A(u)$, the distributional bound gives $F^{\prime\prime}(b)\le1+o(1)$ on bounded intervals. Applying concavity after subtracting $(1+o(1))b^2/2$ gives $F(0)\ge[F(-h)+2F(0)+F(h)]/4-h^2/4-o(1)$. The three translates supply the multiplier $(1+\cos(h\xi))/2$. On scaling $\xi=\gamma d(u)$, the zero-count measure weighted by $2m_\gamma/[(1/4+\gamma^2)A(u)]$ tends locally to $d\xi/(2\pi\xi^2)$. The phase deficit is $O(\min(\xi^2,1))$, so partial summation controls both tails. This yields the necessary condition $B_h(r)\le L$, where

$$
B_h(r)=\frac{1}{2\pi}\int_0^\infty
\frac{1-P(\xi)\frac{1+\cos(h\xi)}2|\cos(r\xi/2)|}{\xi^2}\,d\xi-\frac{h^2}{4}.
$$

The normalized separations of the failures are bounded, so a subsequence realizes their limsup. With phases alone, take $h=0$. The globally increasing bound $B_0$ first rules out ratios above its crossing with $L$, leaving the relevant linear pieces of the midpoint bound on the remaining interval. The piece of $B_0$ crossing $L$ is $B_0(r)=(23/240+3r/20)/\pi$. With $h=1/16$, the crossing piece is $B_{1/16}(r)=(11/105+39r/280)/\pi-1/1024$. Solving these two equations lowers the bound on $\limsup_{Y\to\infty}\operatorname{diam}(S_Y)/d(Y)$ from approximately $0.124852448524$ to $0.092380309724$, a reduction of more than $26\%$. The shifts enter the derivation, which uses the same three observations. [Derivation, assumptions, and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262824801)

The same three weights can also be used for a continuous clock sweep (hand derivation, `ARGUED`). Choose $z\in[-1,1]$ so the reciprocal clock setting is proportional to $1+ez$, with $0<e<1$. Assign weights $1/4,1/2,1/4$ to triangular densities centered at $-2/3,0,2/3$, each of half-width $1/3$. Lengthen the symmetric delay in the outer two bands and shorten it by the same amount in the center band. The two settings have equal weight and the same mean reciprocal clock setting.

At the nominal delay, hold each frequency's phase fixed. Average the equal-gain pair at each setting and then average across the sweep. Let $X$ be the half-delay phase at $z=0$ and set $s=eX$. Each triangular density is the convolution of two uniform densities of half-width $1/6$, so the envelope over the common phase is $|\cos X|\cos^2(s/3)\operatorname{sinc}^2(s/6)$, where $\operatorname{sinc}u=\sin(u)/u$ with value $1$ at zero. Uniform sampling of the reciprocal clock on the same interval gives $|\cos X\operatorname{sinc}s|$. For $X=720\pi$ and $e=5/288$, the ratio is $27(2-\sqrt3)/(50\pi)$, about $4.606\%$. The squared factor gives an $O(s^{-2})$ high-frequency envelope. Weight each positive zero by its first Li mass. Let the integer $N$ tend to infinity with $e=(\log N)/N$, $1\le L_N=o(\log N)$ and $t=1/(NL_N)$. For an ordinate of multiplicity $m_\gamma$, write $p_\gamma=2m_\gamma/[M(\gamma^2+1/4)]$, where $M=2+\gamma_{\rm E}-\log(4\pi)$. Use an omission budget $b=t^{3/2}$ in the rescaled measure $\nu_N\{\gamma\}=p_\gamma/s_N$, with $s_N=(\log N)/(\pi MN)$. Combine this reciprocal-clock envelope with the geometric-sum bound for the Fejér reading. The band $N/b\le\gamma\le2N/b$ has rescaled mass $(5/4+o(1))b$ by the zero count in §3.2. The realized half-delay is $(1+d\eta(z))(1+ez)/[2N(1-e^2)]$, with $\eta=+1$ on the outer bands and $-1$ on the center band, so $X=\gamma/[2N(1-e^2)]$. Let $C_d$ be the sweep average of the cosine of $\gamma$ times this half-delay, and set $c_\gamma=(\rho-1)/\rho$ for $\rho=1/2+i\gamma$. The two gains are $f_N=|N^{-1}\sum_{j=0}^{N-1}c_\gamma^{2j}|^2$ and $1-|C_d|$. For fixed $\lambda,\mu>0$ combine them as $\lambda f_N+\mu(2\log N/y_N)(1-|C_d|)$, where $y_N>2$ solves $y_Ne^{-y_N/2}=2/N$. Write $x=\gamma/N$. The Fejér double sum and $1-\cos v\le v^2/2$ give $1-f_N\le1/(3x^2)$. On $1/b\le x\le2/b$, the squared sinc bounds the sweep modulus by $O((b/e)^2)$ uniformly for the allowed delay perturbations. The band has more than $b$ mass, and its largest whole ordinate has mass $O(b^2/N)$ by the unit-height count. Include successive whole ordinates until the next would exceed the budget. This single choice leaves $b-m=O(b^2/N)$ for omitted mass $m$, independently of the delay. After subtracting the reference, the numerator is the sum of the losses on this set plus a bounded coefficient times $b-m$. The retained normalization $1-s_Nm$ tends to one. At any relative delay perturbation $|d|\le\kappa b$ with fixed $\kappa$, hold each ordinate’s phase common across the sweep and supply the mask-independent arithmetic remainder at the realized settings. Relative to spending the full budget at maximal combined weight, the excess in the retained, renormalized score for this shared choice is uniformly $O(b(b/e)^2)=o(bt)$. [Amplitude calculation and omission bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266643445)
