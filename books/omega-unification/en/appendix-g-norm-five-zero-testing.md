# Testing two spectral preparations with hidden or disclosed ordinates {#ou-general-axis-hidden-zero-testing}

`MODEL / ARGUED` How many fresh observations distinguish two known spectral preparations? With the ordinate hidden, the exact experiment is a ternary sign experiment with erasures; its critical risk is Gaussian on the scale $K_Tp_T/\log^2T$. Recording the ordinate changes the consistency scale to $K_Tp_T$. The [prime calibration in Appendix A](appendix-a-ordered-mark-native-optimum.md#ou-ordered-fixed-fractran) already gives the hidden-ordinate sign risk, and [growing-prime calibration](appendix-a-ordered-mark-native-optimum.md#ou-ordered-growing-prime-calibration) gives sharp call constants in its preparation class. Here we use the norm-five fibers of the [companion-noise section](appendix-g-norm-five-general-axis.md#ou-general-axis-companion-noise) and the Landau profile of the [varying-settings section](appendix-g-norm-five-general-axis.md#ou-general-axis-varying-sampler) to compare two bases in one fixed observation contract.

**Sampling and recorded data.** Fix $T$ with $N(T)>0$, where $N(T)$ counts positive zero ordinates through $T$ with analytic multiplicity. One unknown hypothesis $i\in\{0,1\}$ is fixed for all $K\ge0$ trials, with equal prior probabilities. The two known hypotheses differ only in $x_{i,T}>1$. They share the primitive axis, depth $n\ge1$, companion, registered receiving frame, closed noise radius $\epsilon$, and coupling $a\in[0,1]$. Write

$$
M=6\cdot5^{n-1},\qquad R=R_{n,\epsilon},\qquad p=\frac{2R}{M}.
$$

On each trial independently draw a uniform ordinate from this multiplicity-counted roster, **with replacement**, then a fresh word with the conditional weights specified above: singleton weight $1/M$, and weights $(1\pm a\cos(\gamma\log x_{i,T}))/M$ on the guard-one/guard-zero representatives of every double fiber. The instrument records only the exact first directed axis $H_v(A)$ and the companion report $z$, with $\|z-W(A)\|_2\le\epsilon$. It records no integer state, guard, phase, timing, or ordinate. Noise may depend on the true word and may correlate across trials. The choice to sample independently with replacement is part of this model; it is different from drawing one word at each ordinate in the preceding section.

**Theorem (finite risk and hidden-ordinate boundary).** Define

$$
\theta_{i,T}=\frac a{N(T)}\sum_{0<\gamma\le T}\cos(\gamma\log x_{i,T}),\qquad
b_i=\frac{1+\theta_{i,T}}2.
$$

Let $R^*_{T,K}$ be the infimum over decision rules of the supremum over admissible noise of the equal-prior error. The robust decoder $Y=f_{n,\epsilon}(A)$ has probabilities

$$
\Pr_i(Y=0)=1-p,\qquad
\Pr_i(Y=+1)=\frac p2(1+\theta_{i,T}),\qquad
\Pr_i(Y=-1)=\frac p2(1-\theta_{i,T}).
$$

The raw experiment has exactly the same minimax risk as $K$ independent draws of this ternary variable. In particular, with $B_{j,b}(s)=\binom js b^s(1-b)^{j-s}$ interpreted as a binomial probability mass also at $b=0,1$,

$$
R^*_{T,K}=\frac12\sum_{j=0}^K\Pr\{J=j\}
\sum_{s=0}^j\min\{B_{j,b_0}(s),B_{j,b_1}(s)\},
\qquad J\sim\operatorname{Bin}(K,p).
$$

Conditionally on $J=j$, the number $S$ of positive signs has law $\operatorname{Bin}(j,b_i)$. This count formula includes $p=0$, $K=0$, and equal finite biases $\theta_{0,T}=\theta_{1,T}$, each giving risk $1/2$. Zero-probability counts are handled by their masses, without undefined log likelihoods.

For the asymptotic assertion assume the same [classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) and [C.1 estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) as above. Allow common geometry to vary with $T$, giving $p_T$, while $a$ stays fixed. For fixed prime powers $q_i>1$, take $x_{i,T}=q_i\exp(u_{i,T}/T)$ with $u_{i,T}\to u_i$. Then

$$
\theta_{i,T}\log T\longrightarrow\beta_i
=-\frac{a\Lambda(q_i)}{\sqrt{q_i}}\operatorname{sinc}(u_i),
\qquad \operatorname{sinc}(0)=1.
$$

A fixed non-prime-power base greater than one instead has $\beta_i=0$. If $\delta=\beta_1-\beta_0\ne0$, then, for $\kappa\in[0,\infty]$,

$$
\frac{K_Tp_T}{(\log T)^2}\longrightarrow\kappa
\quad\Longrightarrow\quad
R^*_{T,K_T}\longrightarrow
\Phi\!\left(-\frac{|\delta|\sqrt\kappa}{2}\right),
$$

where $\Phi$ is the standard normal distribution function, with values $1/2$ at $\kappa=0$ and $0$ at $\kappa=\infty$. Every finite positive $\kappa$ is attainable by rounding $K_T=\kappa(\log T)^2/p_T$ when $p_T>0$; zero and infinite limits are attainable as well. No asymptotic conclusion for equal $\beta_i$ is asserted here; the finite formula still applies.

**Proof, step 1: a common channel for the full raw record.** On a safe double fiber the closed companion balls are disjoint, so the robust sign is correct for every admissible report; all other fibers decode to zero. Thus decoding gives the stated independent ternary variables even under correlated noise, and a ternary Bayes rule supplies the upper bound on minimax risk.

For the lower bound use one common deterministic noise map: report the exact companion on singleton and safe fibers, and the midpoint of the two centers on every unsafe double fiber. The latter is admissible precisely because its half-chord is at most $\epsilon$. Under this map, conditional on either nonzero decoded sign, the raw record is uniform over the $R$ corresponding safe representatives. Conditional on zero, each singleton record has mass $(1/M)/(1-p)$ and each unsafe midpoint record has mass $(2/M)/(1-p)$. These conditional laws do not depend on $i$: the pair weights cancel on unsafe fibers and have the same sign factor on every safe fiber. When $R>0$ but a sign has zero probability (including $\theta_i=\pm1$), define its unused kernel branch to be the same uniform law on its $R$ representatives. At $p=0$ choose arbitrary unused nonzero branches; only the zero branch is needed. This is one common kernel from symbols to raw records. Applied independently in each trial it simulates the entire raw law under this admissible map. A raw decision rule therefore cannot beat ternary Bayes risk there. The matching upper and lower bounds prove equality, including against the larger class of correlated noises. Positions of nonzero symbols are hypothesis-independent, and sign order conditional on $(J,S)$ is uniform under both hypotheses; grouping the product masses gives the finite formula.

**Step 2: affinity and the two endpoints.** C.1, RH, and $N(T)\sim T\log T/(2\pi)$ give the displayed $\beta_i$. Put $\Delta=\theta_{1,T}-\theta_{0,T}$ and suppress $T$ temporarily. The exact one-trial affinity is

$$
A=1-p+\frac p2\left(\sqrt{(1+\theta_0)(1+\theta_1)}
+\sqrt{(1-\theta_0)(1-\theta_1)}\right).
$$

Rationalizing the two square-root differences gives

$$
\begin{aligned}
1-A&=\frac{p\Delta^2}{4}\left[
\frac1{(\sqrt{1+\theta_1}+\sqrt{1+\theta_0})^2}
+\frac1{(\sqrt{1-\theta_1}+\sqrt{1-\theta_0})^2}\right]\\
&=\frac{p\Delta^2}{8}(1+o(1)).
\end{aligned}
$$

The last line uses $\theta_i=O(1/\log T)$; it is uniform in $p$. For product laws $P,Q$, the Appendix A affinity inequalities read

$$
1-A^K\le\operatorname{TV}(P,Q)\le\sqrt{1-A^{2K}},\qquad
\frac{1-\sqrt{1-A^{2K}}}{2}\le R^*_{T,K}\le\frac{A^K}{2}.
$$

Since $\Delta\log T\to\delta$, $Kp\Delta^2\to\kappa\delta^2$. For $\kappa=0$, $A^K\to1$ and the lower bound tends to $1/2$; for $\kappa=\infty$, $A^K\to0$ and the upper bound tends to zero.

**Step 3: the Gaussian constant.** Suppose $0<\kappa<\infty$. Eventually $|\theta_i|<1$, so for a retained sign $s\in\{-1,1\}$ the log likelihood of hypothesis one against zero is

$$
\log\frac{1+s\theta_1}{1+s\theta_0}
=s\Delta-\frac{\theta_1^2-\theta_0^2}{2}
+O\!\left(|\Delta|\max_i|\theta_i|^2\right);
$$

an erased symbol contributes zero. With $U=\sum_{r=1}^K Y_r$, summing gives, under hypothesis $i$,

$$
L=\frac{2i-1}{2}J\Delta^2+\Delta(U-\theta_iJ)
+O\!\left(J|\Delta|\max_i|\theta_i|^2\right).
$$

Here $Kp\to\infty$ and $\operatorname{Var}(J)\le Kp$, hence $J/(Kp)\to1$ in probability. The remainder is $O_{\Pr}(1/\log T)$. The independent centered marked signs $Y_r-\theta_i|Y_r|$ have variance $p(1-\theta_i^2)$ and absolute value at most two. Dividing each by $\sqrt{Kp}$ bounds it by $2/\sqrt{Kp}\to0$, so scalar Lindeberg applies and their sum divided by $\sqrt{Kp}$ converges to a standard normal. Consequently

$$
L\ \xrightarrow{\mathrm d}
\mathcal N\!\left(\frac{2i-1}{2}\kappa\delta^2,\kappa\delta^2\right).
$$

The limiting laws have no atom at zero. Selecting hypothesis one for positive $L$, with any tie rule, yields the stated equal-prior limit. Rounding budgets changes $Kp/\log^2T$ by at most $p/\log^2T\to0$. Taking $K=0$ or rounding $(\log T)^3/p_T$ supplies the two endpoint examples.

**Step 4: what changes when the ordinate is disclosed.** Consider a second instrument that records $(\gamma,H_v(A),z)$ on each trial, with the same sampling and noise contract. It still records no other state, phase, or timing. Conditional on $\gamma$, step 1 gives the same common-channel reduction, now with conditional mean $a c_i(\gamma)$ for a retained sign, where

$$
c_i(\gamma)=\cos(\gamma\log x_{i,T}),\qquad
Z_T=\mathbb E_\gamma\bigl(c_1(\gamma)-c_0(\gamma)\bigr)^2.
$$

Take fixed centers $q_i>1$, not necessarily prime powers, and $x_{i,T}=q_i\exp(u_{i,T}/T)$ with bounded $u_{i,T}\to u_i$. Under the same RH and C.1 inputs,

$$
Z_T\longrightarrow
\begin{cases}
1,&q_0\ne q_1,\\
1-\operatorname{sinc}(u_1-u_0),&q_0=q_1.
\end{cases}
$$

To verify this limit, expand each $\cos^2$ as $(1+\cos(2\cdot))/2$ and $2c_0c_1$ as the sum of cosines at the sum and difference frequencies. C.1 divided by $\sqrt{x}N(T)$ makes every normalized cosine average tend to zero uniformly when the exponential of its positive frequency stays in a compact subset of $(1,\infty)$. Negative frequencies are treated by conjugation. This covers the squared and sum terms, and also the difference term when the centers differ. At a common center, that difference frequency is $(u_{1,T}-u_{0,T})/T$. The zero count gives $N(sT)/N(T)\to s$ for $0<s\le1$, so the multiplicity-weighted empirical distribution of $\gamma/T$ converges to uniform measure on $[0,1]$. Uniform convergence of the bounded-detuning cosine functions then gives $\int_0^1\cos((u_1-u_0)t)\,dt=\operatorname{sinc}(u_1-u_0)$, proving the formula.

For fixed $a>0$ and distinct limiting profiles (different centers, or a common center with $u_1\ne u_0$), this limit is positive, since $\operatorname{sinc}(u)<1$ for $u\ne0$. The following score uses only the disclosed record and robust decoding:

$$
V=(c_1-c_0)\left[Y-\frac a2(c_0+c_1)|Y|\right],\qquad
\mathbb E_iV=\frac{2i-1}{2}ap_TZ_T,\qquad
\mathbb E_iV^2\le16p_T.
$$

Indeed $\mathbb E_i(Y\mid\gamma)=ap_Tc_i$ and $\mathbb E_i(|Y|\mid\gamma)=p_T$ give the mean; $|c_1-c_0|\le2$ and the bracket has magnitude at most two on a retained sign, and is zero otherwise. Independent sampling makes these scores independent for every allowed noise, since the decoded signs are noise-independent. Selecting the sign of $\sum V$ has error at most $64/(a^2K_Tp_TZ_T^2)$ under either hypothesis, by Chebyshev. Thus $K_Tp_T\to\infty$ suffices uniformly over admissible noise.

It is also necessary for consistency in this model. The existing class counts give

$$
C_n\le\sum_{d=0}^{n-1}a_d=5^{n-1},\qquad
p_T=\frac{2R}{M}\le\frac{2C_n}{6\cdot5^{n-1}}\le\frac13.
$$

Under the common midpoint map, the event of $K$ erased symbols has probability $(1-p_T)^K$ and identical conditional raw laws under both hypotheses, including the disclosed ordinates: erasure probability $1-p_T$ is independent of $\gamma$. Therefore $R^*_{T,K}\ge(1-p_T)^K/2$ also for this instrument. Since $-\log(1-p)\le3p/2$ for $0\le p\le1/3$, a bounded subsequence of $K_Tp_T$ prevents risk from tending to zero. For positive rows and distinct profiles with $a>0$, disclosed-ordinate consistency is therefore equivalent to $K_Tp_T\to\infty$. For the hidden instrument with $\delta\ne0$, the affinity and Gaussian limits show instead that consistency is equivalent to $K_Tp_T/\log^2T\to\infty$ (apply them on bounded subsequences for necessity). At a common center with opposite nonzero detunings, the leading hidden means agree because sinc is even, yet the disclosed profiles remain distinct. The disclosed result applies there; the hidden unequal-$\beta$ theorem does not. If $a=0$, both instruments have identical laws under the common channel and minimax risk $1/2$ for every budget. Recording the ordinate is an additional model resource; these statistical conclusions do not construct a physical sampler or readout.

`CERT` **Finite probability control.** At $v=i,n=2,\epsilon=4/5$, $p=1/15$. Use rational surrogate biases $\theta_0=-1/5$, $\theta_1=1/3$. On denominator $450$, the common midpoint channel has 26 raw records: 20 singleton weights $(15,15)$, four erased midpoint weights $(30,30)$, one safe positive weight $(12,20)$, and one safe negative weight $(18,10)$, listing hypothesis-zero/one numerators. The ternary weights are $(420,420),(12,20),(18,10)$. For each $K=0,1,2,3,4$, enumerate raw sequences and ternary sequences, multiply their integer weights, sum the smaller of the two hypothesis products, and divide by $2\cdot450^K$. Grouping instead by $(J,S)$ in the displayed binomial formula gives exactly the same rational risk; at $K=1$ it is $221/450$. This recipe reproduces the finite control with integer arithmetic. It checks the probability reduction for these surrogate biases, without identifying them with an actual finite zeta roster or certifying the asymptotic theorem.
