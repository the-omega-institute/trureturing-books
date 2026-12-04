# Testing two spectral preparations with hidden or disclosed ordinates {#ou-general-axis-hidden-zero-testing}

`MODEL / ARGUED` How many fresh observations distinguish two known spectral preparations? With the ordinate hidden, the exact experiment is a ternary sign experiment with erasures; its critical risk is Gaussian on the scale $K_Tp_T/\log^2T$. Recording the ordinate changes the consistency scale to $K_Tp_T$. In the [rare-retention limit below](#ou-general-axis-zero-poisson-risks), we give exact Poisson risk series for the disclosed ordinate and the specified comparison bit. For fixed prime powers over different primes, $a>0$, $p_T\to0$ and $K_Tp_T\to\lambda>0$, every fixed finite alphabet has a uniform positive asymptotic risk gap from the full ordinate, even for encoders varying with $T$ and using independent private randomness on each trial. For fixed $0<a<1$ and $0<\lambda<\infty$, the [sharp alphabet rate](#ou-general-axis-zero-label-rate) is $L^{-1}$ when encoding precedes the robust sign; [observing the sign first](#ou-general-axis-zero-sign-aware-labels) reduces the optimal gap to order $L^{-2}$ and gives actual fixed-$L$ limits for both experiments and a deterministic interval optimum conditional on the sign. An [endpoint extension](#ou-general-axis-zero-sign-aware-endpoint) establishes both rates at $a=1$. These results fix $L$ first; the final [uniform cutoff comparison](#ou-general-axis-zero-joint-cutoff) proves the sharp phase transport rate $1/\log T$ and sufficient ranges in which growing $L$ preserves the risk orders. The [prime calibration in Appendix A](appendix-a-ordered-mark-native-optimum.md#ou-ordered-fixed-fractran) already gives the hidden-ordinate sign risk, and [growing-prime calibration](appendix-a-ordered-mark-native-optimum.md#ou-ordered-growing-prime-calibration) gives sharp call constants in its preparation class. Here we use the norm-five fibers of the [companion-noise section](appendix-g-norm-five-general-axis.md#ou-general-axis-companion-noise) and the Landau profile of the [varying-settings section](appendix-g-norm-five-general-axis.md#ou-general-axis-varying-sampler) to compare two bases in one fixed observation contract.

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

For the asymptotic assertion combine the critical-line location from [the frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) with the [C.1 estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) as above. Allow common geometry to vary with $T$, giving $p_T$, while $a$ stays fixed. For fixed prime powers $q_i>1$, take $x_{i,T}=q_i\exp(u_{i,T}/T)$ with $u_{i,T}\to u_i$. Then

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

## Finite interval labels and one phase-contrast bit {#ou-general-axis-zero-height-labels}

`MODEL / ARGUED` An interval label retains an average phase contrast within each height band. A comparison bit can instead retain the sign of the pointwise contrast. We keep the independent, with-replacement draws, shared geometry and noise of the [hidden/disclosed experiment](#ou-general-axis-hidden-zero-testing), including its robust $Y$, and the candidate curves $c_i(\gamma)=\cos(\gamma\log x_{i,T})$. The [guard and phase-weight model](appendix-g-norm-five-general-axis.md#ou-general-axis-guard-and-landau) specifies these curves; a new label is an additional recorded resource.

**Theorem (finite labels and phase contrast).** Let $B=B_T(\gamma)$ be a known deterministic finite-valued label, with the same encoding under both hypotheses. Conditioning on $B$, the common midpoint kernel in step 1 above recovers the raw first-axis/companion channels from $(B,Y)$ under its least favorable noise map. It does not recover the latent ordinate. Thus their $K$-trial Bayes risk equals the minimax risk of recording $(B,H_v(A),z)$.

For a fixed partition $0=t_0<t_1<\cdots<t_m=1$, set $I_j=(t_{j-1},t_j]$, $w_j=t_j-t_{j-1}>0$, and record $B=j$ when $\gamma/T\in I_j$. Write

$$
N_j(T)=N(t_jT)-N(t_{j-1}T),\qquad
\pi_j=\frac{N_j(T)}{N(T)},\qquad
\theta_{i,j}=a\mathbb E[c_i(\gamma)\mid B=j],\qquad
b_{i,j}=\frac{1+\theta_{i,j}}2.
$$

At $\pi_j=0$, choose arbitrary unused $\theta_{i,j}\in[-1,1]$. Then $\pi_j\to w_j$ by the zero count, and the exact one-trial law is

$$
P_i(B=j,Y=s)=\frac{p\pi_j}{2}(1+s\theta_{i,j})\quad(s=\pm1),\qquad
P_i(B=j,Y=0)=\pi_j(1-p).
$$

Let $J_j$ count active signs in bin $j$, and $J_{\mathrm e}$ count all erasures. These counts are hypothesis-independent:

$$
(J_1,\ldots,J_m,J_{\mathrm e})\sim
\operatorname{Multinomial}(K;p\pi_1,\ldots,p\pi_m,1-p).
$$

Given these counts, the positive counts are independent $S_j\sim\operatorname{Bin}(J_j,b_{i,j})$. With the binomial mass $B_{k,b}(s)$ defined above, the exact minimax risk is

$$
R^{*,B}_{T,K}=\frac12\mathbb E_J
\sum_{s_1=0}^{J_1}\cdots\sum_{s_m=0}^{J_m}
\min\left\{\prod_{j=1}^m B_{J_j,b_{0,j}}(s_j),
\prod_{j=1}^m B_{J_j,b_{1,j}}(s_j)\right\}.
$$

This includes zero weights, $p=0$, $K=0$, and equal conditional biases. Erased bin labels carry no hypothesis information; conditional on erasure they have the common probabilities $\pi_j$.

Use the same critical-line location and [C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff). For fixed prime powers $q_i$, take $x_{i,T}=q_i\exp(u_{i,T}/T)$ with $u_{i,T}\to u_i$, and put $A_i=a\Lambda(q_i)/\sqrt{q_i}$. A candidate with a fixed non-prime-power base has $A_i=0$ instead. In that case its $u_i$ may be set to zero. Then

$$
\log T\,\theta_{i,j}\longrightarrow
-\frac{A_i}{w_j}\int_{I_j}\cos(u_i t)\,dt.
$$

Define the continuous limiting contrast and its bin averages by

$$
f(t)=A_0\cos(u_0t)-A_1\cos(u_1t),\qquad
d_j=\frac1{w_j}\int_{I_j}f(t)\,dt,\qquad
E=\sum_{j=1}^m w_jd_j^2.
$$

For every $\kappa\in[0,\infty)$, including $E=0$,

$$
\frac{K_Tp_T}{\log^2T}\longrightarrow\kappa
\quad\Longrightarrow\quad
R^{*,B}_{T,K_T}\longrightarrow\Phi\!\left(-\frac{\sqrt{\kappa E}}2\right).
$$

If this ratio tends to infinity and $E>0$, the risk tends to zero. When all bin averages agree to leading order ($E=0$), no conclusion at a diverging ratio is asserted.

**Proof for interval labels.** Condition the step-1 reduction on each label: its safe representatives and erased raw records have the same common conditional kernels, with $\theta_i$ replaced by $\theta_{i,j}$. Unused branches can again be assigned arbitrarily. The kernel outputs the raw channels, leaving the label unchanged; no ordinate is simulated. Robust decoding gives the matching upper bound for every allowed correlated noise. Under the midpoint map, the common bin labels, positions and orders can be grouped by the active counts and positive counts, giving the finite formula.

For each positive fixed endpoint $t_j$, apply C.1 at height $t_jT$ to the **same** $x_{i,T}$, use the critical-line location from [the frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) to take real parts and divide by $\sqrt{x_{i,T}}$. Subtract the endpoint sums. The main term is

$$
-\frac{a\Lambda(q_i)T}{2\pi\sqrt{x_{i,T}}}
\int_{t_{j-1}}^{t_j}\cos(u_{i,T}t)\,dt.
$$

At cutoff zero both the zero sum and its integral vanish exactly; no C.1 estimate at height zero is needed. The finitely many positive endpoints have errors $O(\log^2T)$ before normalization. Since $N_j(T)\sim w_jT\log T/(2\pi)$, division by $N_j(T)$ proves the conditional limit and $\theta_{i,j}=O(1/\log T)$ uniformly over the fixed bins. For a fixed non-prime-power $x$, the nearest-prime-power frequency $\log(x/q)$ is nonzero and its endpoint integrals are bounded, so the same limit is zero.

Put $\Delta_j=\theta_{1,j}-\theta_{0,j}$ and $D_T=\sum_j\pi_j\Delta_j^2$. Then $\log^2T\,D_T\to E$. Summing the rationalized affinity identity from step 2 over bins gives the one-trial affinity $\mathcal A_T$:

$$
1-\mathcal A_T=\frac p8\sum_j\pi_j\Delta_j^2(1+o(1))
=\frac p8D_T(1+o(1)).
$$

The relative error is uniform over these fixed bins and over $p$, with zero differences contributing exactly zero. The earlier product-affinity bounds prove the limit $1/2$ when $KpD_T\to0$ (in particular any finite $\kappa$ with $E=0$), and consistency when $KpD_T\to\infty$.

For $0<\kappa E<\infty$, let $\ell$ be the one-trial log likelihood of hypothesis one against zero: it is zero on erasure and equals $\log((1+s\theta_{1,j})/(1+s\theta_{0,j}))$ on $(j,s)$. Eventually all conditional biases are interior. To check its moments directly, for $h_i=\theta_{i,j}$ and $d=h_1-h_0$, differentiate the conditional mean with respect to the other bias:

$$
\begin{aligned}
\mathbb E_0[\ell\mid j,\mathrm{active}]
&=-\int_{h_0}^{h_1}\frac{v-h_0}{1-v^2}\,dv
=-\frac{d^2}{2}(1+O(\log^{-2}T)),\\
\mathbb E_1[\ell\mid j,\mathrm{active}]
&=\int_{h_0}^{h_1}\frac{h_1-v}{1-v^2}\,dv
=\frac{d^2}{2}(1+O(\log^{-2}T)),\\
\operatorname{Var}_i(\ell\mid j,\mathrm{active})
&=(1-h_i^2)\bigl(\operatorname{arctanh}h_1-
\operatorname{arctanh}h_0\bigr)^2
=d^2(1+O(\log^{-2}T)).
\end{aligned}
$$

These formulas also hold for negative $d$, using oriented integrals. Conditional means are $O(d^2)$; the variance of their mixture across bins and erasure is $O(p\sum_j\pi_j\Delta_j^4)=O(pD_T/\log^2T)$, hence also $O(p/\log^4T)$. Conditioning therefore yields

$$
\mathbb E_i\ell=\frac{2i-1}{2}pD_T(1+o(1)),\qquad
\operatorname{Var}_i\ell=pD_T(1+o(1)).
$$

Taylor expansion of the log gives $|\ell-\mathbb E_i\ell|=O(1/\log T)$ uniformly, including erasure. The total variance tends to $\kappa E>0$, so these centered independent bounded increments satisfy scalar Lindeberg. Consequently their sum has limiting law $\mathcal N((2i-1)\kappa E/2,\kappa E)$. Thresholding at zero gives the stated Gaussian risk. This completes the finite-$\kappa$ cases and, with affinity, the asserted infinite case.

**Refining intervals and a single split.** Cauchy--Schwarz on every subdivided interval shows that refinement increases $E$: these are the squared $L^2[0,1]$ norms of the interval-average projections of $f$. Uniform continuity of $f$ gives

$$
E\longrightarrow\int_0^1 f(t)^2\,dt
\quad\text{as the mesh of fixed partitions tends to zero}.
$$

This is a limit of energies after the fixed-partition asymptotics, not a claim for partitions varying with $T$. For a single monotone split at $r\in(0,1)$, set $F(r)=\int_0^r f(t)\,dt$ and $M_f=F(1)$ (distinct from the word count $M$ above). Then

$$
E=\frac{F(r)^2}{r}+\frac{(M_f-F(r))^2}{1-r}
=M_f^2+\frac{[F(r)-rM_f]^2}{r(1-r)}.
$$

At the same prime-power center, $A_0=A_1=A$, $u_0=\pi$, $u_1=2\pi$ give $f(t)=A(\cos\pi t-\cos2\pi t)$, $M_f=0$, and $F(1/2)=A/\pi$. Thus the split $r=1/2$ gives $E=4A^2/\pi^2$, whereas the unlabelled leading contrast is zero.

For exact opposite detunings $x_\pm=q\exp(\pm u/T)$ at the same prime-power center and fixed $u$, $f$ is identically zero on every fixed partition. More precisely, the two C.1 cosine main terms have the same integral on each bin; their inverse-square-root prefactors differ by $O(1/T)$. Their normalized errors are $O(\log T/T)$. Hence

$$
\Delta_j=O(\log T/T),\qquad
\frac{K_Tp_T(\log T)^2}{T^2}\longrightarrow0
\quad\Longrightarrow\quad R^{*,B}_{T,K_T}\longrightarrow\frac12.
$$

Indeed the prefactor contribution after normalization is $O(1/(T\log T))$, and the errors dominate; the affinity lower bound applies. This is a one-sided lower-budget conclusion.

**One comparison bit.** Now use the deterministic, generally nonmonotone label

$$
B=\boldsymbol1\{c_1(\gamma)\ge c_0(\gamma)\},\qquad
\Delta(\gamma)=c_1(\gamma)-c_0(\gamma).
$$

Here $\Delta$ is the pointwise curve difference, not the preceding conditional bias difference. For the same least favorable midpoint model, its one-trial total variation preserves exactly that of the full disclosed-height experiment:

$$
\operatorname{TV}(P_0^{B,Y},P_1^{B,Y})
=\frac{ap}{2}\sum_{b=0}^1
\left|\mathbb E_\gamma[\boldsymbol1\{B=b\}\Delta]\right|
=\frac{ap}{2}\mathbb E_\gamma|\Delta|
=\operatorname{TV}(P_0^{\gamma,Y},P_1^{\gamma,Y}).
$$

To see this, each signed mass difference in class $b$ is $sap\mathbb E[\boldsymbol1\{B=b\}\Delta]/2$; the erased masses agree. Summing absolute differences and dividing by two gives the first equality. The sign of $\Delta$ is constant in each class, proving the second; ties contribute zero. The conditional raw-channel kernels give the same one-trial optimal minimax Bayes errors. This equality makes no claim of exact sufficiency for multiple trials.

For an explicit consistent rule use $W=(2B-1)Y$ and its known means $\mu_i=\mathbb E_iW$. Then

$$
\mu_1-\mu_0=ap_T\mathbb E_\gamma|\Delta|,\qquad
\operatorname{Var}_i W\le\mathbb E_iW^2=p_T,\qquad
\mathbb E_\gamma|\Delta|\ge\frac12\mathbb E_\gamma\Delta^2.
$$

The last inequality uses $|\Delta|\le2$. Compare $\sum_{k=1}^K W_k$ with $K(\mu_0+\mu_1)/2$, choosing one above the threshold. Chebyshev bounds either error by $4/[Ka^2p_T(\mathbb E|\Delta|)^2]$. For fixed $a>0$ and the separated profiles with positive limiting $\mathbb E\Delta^2$ established in step 4, consistency is therefore equivalent to $K_Tp_T\to\infty$: sufficiency follows from this bound, and necessity from the same all-erased lower bound $(1-p_T)^K/2$ and $p_T\le1/3$. At $a=0$ the risk remains $1/2$.

The bit encoder uses both known candidate curves and the phase roster. Unlike a monotone interval label, it separates pointwise signs before averaging, so opposite detunings can remain distinguishable. This is an information comparison within the specified observation model, without a physical construction of the label encoder.

## Poisson risks under rare retention and the finite-alphabet gap {#ou-general-axis-zero-poisson-risks}

`MODEL / ARGUED` **Theorem.** Fix prime powers $q_0,q_1>1$ over different primes, take $x_{i,T}=q_i$ and fix $a\in(0,1]$. Keep this page's registered exact first axis, common geometry, ambient adversarial companion radius, and fresh independent sampling with replacement. Geometry may vary with $T$, but the two hypotheses in a row share the depth, frame and noise bound, without an additional shared unknown nuisance parameter. Combine the critical-line location from [the frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) with [C.1's fixed-real-$x$ estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff). Suppose

$$
p_T\longrightarrow0,\qquad K_Tp_T\longrightarrow\lambda\in[0,\infty).
$$

Distinguish three instruments. The disclosed instrument records $(\gamma,H_v(A),z)$, the label instrument records $(B,H_v(A),z)$, and the existing hidden instrument records only $(H_v(A),z)$. Both of the first two retain the same signed-word geometry and additionally disclose the ordinate or its chosen label. The full risk $R^{*,\gamma}_{T,K_T}$ below refers specifically to the first instrument. Write $R^{*,B}_{T,K_T}$ for the comparison-bit instrument, with

$$
B=\boldsymbol1\{\cos(\gamma\log q_1)\ge\cos(\gamma\log q_0)\}.
$$

Let $h$ be normalized product Haar measure on $\mathbb T^2=(\mathbb R/2\pi\mathbb Z)^2$. Write $U_i=\gamma\log q_i\bmod2\pi$ for the roster phases and $S=Y\in\{-1,1\}$ for a retained sign. In the limiting formulas, $U=(U_0,U_1)$ has law $h$. For $u=(u_0,u_1)$ and $s\in\{-1,1\}$, define the retained-mark densities and their $m$-mark risk by

$$
g_i(u,s)=\frac{1+sa\cos u_i}{2},\qquad
r_m^\gamma=\frac12\sum_{s\in\{-1,1\}^m}
\int_{(\mathbb T^2)^m}\min\left\{\prod_{j=1}^m g_0(u_j,s_j),
\prod_{j=1}^m g_1(u_j,s_j)\right\}\,dh^{\otimes m}.
$$

Empty products and zero-fold integrals are one. Also put

$$
\eta=\frac{4a}{\pi^2},\qquad d_i=\frac{1+(2i-1)\eta}{2},\qquad
r_m^B=\frac12\sum_{t=0}^m\min\{B_{m,d_0}(t),B_{m,d_1}(t)\}.
$$

Then the two exact minimax risks satisfy

$$
\begin{aligned}
R^{*,\gamma}_{T,K_T}&\longrightarrow
\mathcal R_\gamma(\lambda)=e^{-\lambda}\sum_{m=0}^{\infty}\frac{\lambda^m}{m!}r_m^\gamma,\\
R^{*,B}_{T,K_T}&\longrightarrow
\mathcal R_B(\lambda)=e^{-\lambda}\sum_{m=0}^{\infty}\frac{\lambda^m}{m!}r_m^B.
\end{aligned}
$$

For every $m$, $r_m^\gamma\le r_m^B$. We have $r_0^\gamma=r_0^B=1/2$, $r_1^\gamma=r_1^B=(1-\eta)/2$, and $\mathcal R_\gamma(\lambda)<\mathcal R_B(\lambda)$ for every $\lambda>0$. At $\lambda=0$ both limits are $1/2$. If instead $a=0$, all finite-budget and limiting risks are $1/2$.

More generally, fix any integer $L\ge1$. At each $T$, allow any common kernel $Q_T(\ell\mid\gamma)$ encoding the ordinate as $\ell\in\{1,\ldots,L\}$ before observing $Y$, with fresh private randomness and independent use of the same kernel on each trial, without adaptation. Let $R^{*,Q_T}_{T,K_T}$ be the risk of recording $(\ell,H_v(A),z)$. For $a>0$ and $\lambda>0$, there is a $\delta_L>0$ independent of these kernels such that

$$
\liminf_{T\to\infty}\bigl(R^{*,Q_T}_{T,K_T}-R^{*,\gamma}_{T,K_T}\bigr)\ge\delta_L.
$$

The kernels need not converge. This assertion concerns the stated common per-trial encoders with independent randomization. It does not identify the specified comparison bit as the best binary design for repeated testing.

**Proof. Exact reduction of raw records.** Explicitly reuse the common midpoint kernel from step 1. Report the midpoint of the two centers on unsafe double fibers and exact centers on singleton and safe fibers, all within the same ambient noise bound. At each $\gamma$, all $R$ safe representatives of sign $s$ have the factor $(1+sa\cos(\gamma\log q_i))/M$. Hence, under this map, for each such representative $r$,

$$
P_i(r,B=b,Y=s)=\frac{P_i(B=b,Y=s)}R\qquad(s=\pm1),
$$

also conditionally on $\gamma$, and likewise for a randomized label $\ell$. Use step 1's convention on zero-mass branches. Unsafe pair weights cancel, so erasure has probability $1-p_T$ independent of $\gamma$, and its conditional raw kernel is hypothesis-independent. Thus the same reverse kernel recovers the full raw records from the corresponding side data and $Y$, without another nuisance parameter. Under this fixed deterministic least-favorable map the records are iid. For arbitrary admissible, possibly correlated noise, deterministic robust decoding still yields the same iid data. The decoding upper bound and common-kernel lower bound therefore coincide. The exact minimax risks of the disclosed and label experiments are their Bayes risks with the respective side data and $Y$.

The retained count $J_T\sim\operatorname{Bin}(K_T,p_T)$ is hypothesis-independent. Given $J_T=m$, retained marks are iid, and erased marks and retention positions are ancillary. Conditional on the two cosine phases, the precise ordinate is also ancillary, since its likelihood depends on those phases only through $g_i$. Discarding this remaining precision in the ordinate therefore leaves the full risk unchanged.

**Phase limit and Poisson summation.** Define the normalized cutoff-roster phase measure

$$
\mu_T=\frac1{N(T)}\sum_{0<\gamma\le T}
\delta_{(\gamma\log q_0,\gamma\log q_1)\bmod2\pi}.
$$

For any nonzero integer pair $(k,l)$, unique prime factorization gives $x=q_0^kq_1^l\ne1$. For $x>1$, RH turns $x^\rho$ into $\sqrt x\,e^{i\gamma\log x}$. The integral main term in C.1 is $O_{k,l}(T)$ and its fixed-$x$ remainder is $O_{k,l}(\log^2T)$. The unnormalized exponential sum is therefore $O_{k,l}(T)$. For $x<1$, conjugate the sum for $1/x$. Dividing by $N(T)\sim T\log T/(2\pi)$ makes every nontrivial character average tend to zero. Uniform density of trigonometric polynomials in continuous functions proves $\mu_T\Rightarrow h$. Retention is independent of $\gamma$, so retained marks have the same phase limit.

For fixed $m$, the full-risk integrand is continuous in the phases, and weak convergence of the fixed tensor product $\mu_T^{\otimes m}\Rightarrow h^{\otimes m}$ gives $r_m^\gamma$. The comparison bit's discontinuity boundary $\cos u_0=\cos u_1$ is Haar null. Thus each one-mark cell mass, also weighted by the bounded continuous density $g_i$, converges. Products of the finitely many cell masses give the bit's fixed-$m$ limit. We have $J_T\Rightarrow\operatorname{Pois}(\lambda)$, including $\lambda=0$, which also follows directly from $\mathbb E J_T\to0$. The risk contribution from $m>M$ is at most $\Pr(J_T>M)/2\le\mathbb E J_T/[2(M+1)]$. The expectations are bounded. Take the limit at fixed $M$ and then let $M\to\infty$ to obtain both series and the zero endpoint.

**Closed form for the comparison bit.** In the Haar limit, put $D=(2B-1)S$ for a retained mark. Simultaneously negating both cosines and flipping $S$ preserves the marked law under each hypothesis, flips $B$, and leaves $D$ unchanged. Thus under each hypothesis $B$ is fair and independent of $D$. Exchanging the two phase coordinates further gives

$$
\mathbb E_iD=(2i-1)\eta,\qquad
\eta=\frac a2\mathbb E_h|\cos U_0-\cos U_1|.
$$

To evaluate this expectation, take two independent Haar-uniform angles $\alpha,\beta$. The integer map $(\alpha,\beta)\mapsto(\alpha+\beta,\alpha-\beta)$ is a surjective torus homomorphism, so it pushes Haar measure to Haar measure. The absolute cosine difference becomes $2|\sin\alpha\sin\beta|$, whose mean is $2(2/\pi)^2=8/\pi^2$. Hence $\eta=4a/\pi^2$. The number of positive $D$ values among $m$ marks is $\operatorname{Bin}(m,d_i)$, and the independent fair $B$ values can be discarded, giving $r_m^B$. The preceding section's one-mark total-variation identity gives $r_1^\gamma=r_1^B$. The following general argument supplies strictness for repeated marks.

**Uniform gap for every fixed finite alphabet.** Define

$$
\mu_{\ell,T}(U)=\mathbb E_\gamma\!\left[\boldsymbol1\{(U_0,U_1)\in U\}Q_T(\ell\mid\gamma)\right],
\qquad \sum_{\ell=1}^L\mu_{\ell,T}=\mu_T.
$$

For two retained marks with signs $+,-$, the difference of actual likelihood products is

$$
F(u,v)=g_1(u,+)g_1(v,-)-g_0(u,+)g_0(v,-).
$$

At $\cos u_0=-b_j,\cos u_1=b_j$ and $\cos v_0=-b_k,\cos v_1=b_k$, direct expansion gives $F(u,v)=a(b_j-b_k)/2$. Choose $L+1$ distinct $b_j\in(1/4,3/4)$ and disjoint open phase neighborhoods $U_j$ about these points, with Haar-null boundaries. Continuity and the finite number of ordered pairs allow simultaneous shrinking so that on every $U_j\times U_k$, $j\ne k$, the function $F$ has the sign of $b_j-b_k$ and $|F|\ge c>0$. This includes reversed orders and $a=1$. Put $u_* =\min_j h(U_j)>0$. Weak convergence gives $\mu_T(U_j)\ge u_*/2$ for all sufficiently large $T$. Some label in each neighborhood has mass at least $u_*/(2L)$. By the pigeonhole principle, two distinct neighborhoods $U_j,U_k$ share such a label $\ell$.

Adding independent $Q_T$ labels to the full data $(\gamma,S)$ preserves its Bayes risk. Summing the submeasure products over all label pairs gives $\mu_T^{\otimes2}$. Thus full and label risks can be compared cell by cell even when the encoder depends on ordinate precision beyond the phases. In the two-mark cell $((\ell,+),(\ell,-))$, independent use of the same encoder gives the phase reference measure $\mu_{\ell,T}\otimes\mu_{\ell,T}$. The rectangles $U_j\times U_k$ and $U_k\times U_j$ make the positive and negative parts of the signed density integral each at least $c u_*^2/(4L^2)$. Summing over the cell loses at least this amount of total variation, by the strict triangle inequality between $\int|F|$ and $|\int F|$. Thus the two-mark Bayes risk rises by at least

$$
\varepsilon_L=\frac{c u_*^2}{8L^2}>0.
$$

At all other retained counts, label processing cannot lower error. The same minimax kernel has already removed the extra raw reports. Consequently

$$
\liminf_{T\to\infty}(R^{*,Q_T}_{T,K_T}-R^{*,\gamma}_{T,K_T})
\ge e^{-\lambda}\frac{\lambda^2}{2}\varepsilon_L>0.
$$

Taking $L=2$ gives the specified comparison bit's strict Poisson gap without a separate strictness proof. This bit does mix different magnitudes in the same cell $B_1=B_2=1$, $S_1=+,S_2=-$. At $m=0$ the risk is $1/2$. At $a=0$ all $g_i$ agree, which proves the remaining degenerate cases as well.

**Geometric realization with positive retention.** The [terminal-class construction in the varying-settings section](appendix-g-norm-five-general-axis.md#ou-general-axis-varying-sampler) retains only the terminal class at successive strict sine records, giving $p_T=(5/3)5^{-n_T}$. Along a fixed nontrivial axis, choose increasing record depths $n_T\to\infty$ and take the maximum earlier half-chord as the radius. This gives positive $p_T\to0$. For any finite $\lambda>0$, choose $K_T=\operatorname{round}(\lambda/p_T)$. Rounding changes $K_Tp_T$ by at most $p_T/2$. For $\lambda=0$, take $K_T=0$. Here the adjustable trial budget realizes the target, without requiring the geometric masses themselves to approximate an arbitrary continuous target.

## Sharp risk rate for finite-label observations {#ou-general-axis-zero-label-rate}

`MODEL / ARGUED` **Proposition (sharp finite-alphabet rate).** Keep the observation experiment of the [preceding section](#ou-general-axis-zero-poisson-risks), fix two prime powers over distinct base primes, $0<a<1$ and $0<\lambda<\infty$, and let $0<p_T\to0$ and $K_Tp_T\to\lambda$. Frozen classical RH is used here only through the cutoff phase limit $\mu_T\Rightarrow h$ already established there. At each cutoff, take the infimum over common $L$-label encoding kernels applied independently on each trial before the robust sign is observed, and define

$$
\Delta_{T,L}=\inf_Q\left(R^{*,Q}_{T,K_T}-R^{*,\gamma}_{T,K_T}\right).
$$

There are constants $0<c(a,\lambda)\le C(a,\lambda)<\infty$ such that all sufficiently large fixed integers $L$ satisfy

$$
\frac{c(a,\lambda)}L
\le\liminf_{T\to\infty}\Delta_{T,L}
\le\limsup_{T\to\infty}\Delta_{T,L}
\le\frac{C(a,\lambda)}L.
$$

A deterministic phase partition fixed across cutoffs achieves the upper estimate. The lower bound allows encoders varying with $T$ and independent private randomness on each trial. The order of limits fixes $L$ before $T\to\infty$ and then compares these bounds as $L$ increases. A budget of order $\varepsilon^{-1}$ is necessary and sufficient to make the limiting superior of the optimal risk gap at most $\varepsilon$ as $\varepsilon\downarrow0$, with constants depending on $a,\lambda$. The sharp rate at $a=1$ lies outside this proposition; the [endpoint extension below](#ou-general-axis-zero-sign-aware-endpoint) proves it separately.

**Proof. Limit transfer at fixed alphabet size.** Reuse the preceding common-midpoint minimax reduction and retained-count decomposition. Write $r_{m,T}^{Q_T}$ and $r_{m,T}^{\gamma}$ for the label and full risks conditional on $J_T=m$. Data processing makes the gap nonnegative at every count, so

$$
R^{*,Q_T}_{T,K_T}-R^{*,\gamma}_{T,K_T}
\ge\Pr(J_T=2)\left(r_{2,T}^{Q_T}-r_{2,T}^{\gamma}\right),
\qquad
\Pr(J_T=2)\longrightarrow e^{-\lambda}\frac{\lambda^2}{2}.
$$

Along any sequence of cutoffs and encoders, consider the preceding section's $L$ phase submeasures $\mu_{\ell,T}$. Weak compactness of finite measures on the compact torus gives a common subsequence on which each converges to $\mu_\ell$. Since $\sum_\ell\mu_{\ell,T}=\mu_T\Rightarrow h$, we have $\sum_\ell\mu_\ell=h$, hence

$$
d\mu_\ell=q_\ell\,dh,\qquad q_\ell\ge0,\qquad
\sum_{\ell=1}^Lq_\ell=1\quad h\text{-almost everywhere}.
$$

The one-mark label/sign masses are $\int g_i(u,s)\,d\mu_{\ell,T}(u)$ and converge because $g_i$ is continuous. Independent encoding makes the two-mark masses their products; finite sums and minima therefore give convergence of the label two-mark risk. The full two-mark risk converges by the preceding proof. It consequently suffices to prove a uniform two-mark lower bound for all such Haar kernels. For the infimum, along cutoffs realizing $\liminf_T\Delta_{T,L}$ choose encoders within $o_T(1)$ of it and then extract this subsequence. For the fixed deterministic partition below, cell boundaries are Haar null, so each fixed-count risk converges; the preceding tail bound for binomial counts with bounded means then permits Poisson summation.

**Density of the log likelihood.** Work henceforth under $H_0$ in the Haar limit. Put $x=\cos u_0$ and $y=\cos u_1$. The sign $S$ is fair. Conditional on $S=s$, $x$ has density $(1+sax)$ times the arcsine density $[\pi\sqrt{1-x^2}]^{-1}$, while $y$ is an independent arcsine variable. Define

$$
R_s(x,y)=\frac{1+say}{1+sax},\qquad Z=\log R_S(x,y),
\qquad D=\log\frac{1+a}{1-a}.
$$

For $s=+$, the density of $\log(1+ay)$ is

$$
p(t)=\frac{e^t}{a\pi\sqrt{1-((e^t-1)/a)^2}},
\qquad \log(1-a)<t<\log(1+a),
$$

extended by zero outside this interval; the tilted density of $\log(1+ax)$ is $k(t)=e^tp(t)$. For $s=-$, reflecting both $x,y$ gives the same law of $Z$. Because $a<1$, both endpoints are finite and the endpoint singularities of $p,k$ are inverse square roots, so both belong to $L^{4/3}(\mathbb R)$. Young's convolution inequality gives

$$
f_Z=p*\check k\in L^2(\mathbb R),\qquad \check k(t)=k(-t).
$$

On every compact subinterval of the support interior $(-D,D)$, $f_Z$ has a uniform positive lower bound: $p,k$ are bounded below by positive constants on their support interiors, and the two intervals in the convolution have uniformly positive overlap length on that compact subinterval. For the log-likelihood sum $W_m=Z_1+\cdots+Z_m$ of $m\ge2$ independent marks, Cauchy--Schwarz yields

$$
\|f_{W_m}\|_\infty\le\|f_Z*f_Z\|_\infty
\le\|f_Z\|_2^2=:B_a<\infty,
$$

since convolving with further probability distributions cannot increase the $L^\infty$ norm.

**Deterministic upper bound and low counts.** Take $n=\lfloor\sqrt{L/2}\rfloor$, divide $[-1,1]^2$ into $n^2$ equal squares, and split cells along the comparison diagonal $x=y$. Use half-open cells with a fixed boundary convention. This requires at most $2n^2\le L$ labels; leave unused labels empty. Each label records the sign of $y-x$ up to the fixed tie convention. At $m=0$ the risk is exactly $1/2$. At $m=1$ the optimal likelihood decision has sign $\operatorname{sign}(S(y-x))$, which the label and observed sign retain, so its risk equals the full risk exactly.

Fix a representative in the closure of each nonempty cell. Since

$$
\left|\frac{d}{dz}\log(1\pm az)\right|\le\frac{a}{1-a}
\qquad(-1\le z\le1),
$$

each possible signed log ratio differs between the true point and its representative by at most $C_a/n$, with $C_a$ depending only on $a$. For $m\ge2$, sum the log ratios evaluated at the label representatives with the actual signs, and threshold at zero. A disagreement with the full likelihood test requires $|W_m|\le C_am/n$. For any event $E$ of disagreement with the full optimal test, the equal-prior excess risk is exactly

$$
\frac12\mathbb E_0\left[|e^{W_m}-1|\boldsymbol1_E\right].
$$

Integrate using $|e^w-1|\le |w|e^{|w|}$ and the density bound above. The optimal label decision performs at least as well as this representative test, so

$$
0\le r_m^Q-r_m^\gamma
\le C_a'\left(\frac mn\right)^2e^{C_am/n}
\le\frac{C_a'}{n^2}m^2e^{C_am}\qquad(m\ge2).
$$

The series $\sum_{m\ge2}e^{-\lambda}\lambda^m m^2e^{C_am}/m!$ is finite, and $n$ is comparable to $\sqrt L$. This gives the Haar Poisson risk gap an upper bound $C(a,\lambda)/L$. Fixed-count convergence for this fixed partition and the binomial tail bound transfer it to $\limsup_T\Delta_{T,L}$.

**Positive curvature for the two-mark lower bound.** Take any Haar kernel $q_1,\ldots,q_L$. Choose a small closed rectangle $P\subset(-1,1)^2$ separated from $x=y$. Refine the experiment by disclosing the second mark in full and the first mark's patch-membership bit; disclose the first mark in full outside $P$, and retain its sign and label inside $P$. Here phase membership in $P$ means membership of its cosine coordinates. This experiment is more informative than two labels: at disclosed phases, missing labels can be sampled from $q_\ell$ with independent private draws. It can also be generated from two full marks. Its gap from full observation therefore lower bounds the two-label gap.

For every sign and label, define the $H_0$ submeasure on $P$, its mass, and its mean by

$$
d\nu_{s,\ell}(u)=g_0(u,s)q_\ell(u)\boldsymbol1_P(u)\,dh(u),
\qquad w_{s,\ell}=\nu_{s,\ell}(\mathbb T^2),\qquad
b_{s,\ell}=\frac1{w_{s,\ell}}\int R_s\,d\nu_{s,\ell}
\quad(w_{s,\ell}>0).
$$

For zero mass choose any fixed $b_{s,\ell}$ in the same compact interval specified below. Let $V$ be the likelihood ratio of the independent second full mark under $H_0$, so $V=e^Z$. After refinement, the conditional likelihood ratio inside $P$ given $(s,\ell)$ is $b_{s,\ell}V$. Put $\Phi(t)=\mathbb E_0|tV-1|$. The equal-prior risk formula gives the refined experiment's gap from the full experiment exactly as

$$
\frac14\sum_{s,\ell}\left[
\int\Phi(R_s)\,d\nu_{s,\ell}
-w_{s,\ell}\Phi(b_{s,\ell})\right].
$$

The density lower bound gives $f_V(v)=f_Z(\log v)/v$ a uniform positive lower bound on every compact subinterval of $(e^{-D},e^D)$. Since $P$ lies inside the coordinate square, a compact interval $I\subset(e^{-D},e^D)$ contains both ranges $R_s(P)$ and all their means. Differentiating the threshold integral gives, almost everywhere,

$$
\Phi''(t)=\frac{2f_V(1/t)}{t^3}\ge\kappa_a>0\qquad(t\in I).
$$

Here $1/I$ is also a compact subinterval of $(e^{-D},e^D)$; the same integral formula makes $\Phi'$ locally absolutely continuous, so the bound indeed gives uniform strong convexity on $I$. Apply strong convexity about each mean; the linear term integrates to zero. The gap is thus at least

$$
c_a\sum_{s,\ell}\int(R_s-b_{s,\ell})^2\,d\nu_{s,\ell}.
$$

Since $g_0\ge(1-a)/2$, both sign weights dominate the same $q_\ell h$. Write $\mathcal F=(R_+,R_-)$ and $b_\ell=(b_{+,\ell},b_{-,\ell})$. Using $\sum_\ell q_\ell=1$ further bounds the gap below by

$$
c_a'\int_P\sum_{\ell=1}^Lq_\ell(u)
\|\mathcal F(x,y)-b_\ell\|^2\,dh(u)
\ge c_a'\int_P\min_{1\le\ell\le L}
\|\mathcal F(x,y)-b_\ell\|^2\,dh(u).
$$

**Two-dimensional area and the uniform lower bound.** Direct differentiation gives

$$
\det\frac{\partial(R_+,R_-)}{\partial(x,y)}
=\frac{2a^3(y-x)}{(1-a^2x^2)^2}.
$$

Around any interior point off the diagonal, choose the preceding $P$ small enough that the map and its inverse are smooth on this closed patch and the absolute Jacobian has positive lower and finite upper bounds. The Haar cosine-coordinate density is

$$
\frac1{\pi^2\sqrt{1-x^2}\sqrt{1-y^2}},
$$

which also has a positive lower bound on $P$. By change of variables, the pushforward under $\mathcal F$ of Haar measure restricted to $P$ dominates a positive constant times area on some disk $D_0$ inside the image. Fix $P,D_0$ depending only on $a$, and write $A=|D_0|>0$. For any $L$ reconstruction points $b_\ell$, the $L$ disks centered at them with radius $\rho=\sqrt{A/(2\pi L)}$ cover at most $A/2$ of $D_0$. At least $A/2$ of its area therefore remains at distance at least $\rho$ from every reconstruction point, giving

$$
\int_{D_0}\min_\ell\|z-b_\ell\|^2\,dz
\ge\frac A2\rho^2=\frac{A^2}{4\pi L}.
$$

Consequently $r_2^Q-r_2^\gamma\ge\widetilde c_a/L$ uniformly over all stochastic kernels, including zero-mass labels. The fixed-$L$ weak-limit transfer and nonnegative contributions of the other counts yield

$$
\liminf_{T\to\infty}\Delta_{T,L}
\ge e^{-\lambda}\frac{\lambda^2}{2}\frac{\widetilde c_a}{L}.
$$

Together with the deterministic upper bound, this proves the stated rate.

## Labels after the robust sign: limits and interval optimization {#ou-general-axis-zero-sign-aware-labels}

`MODEL / ARGUED` **Proposition (sharp sign-first rate and fixed-alphabet limits).** Keep the [preceding proposition's](#ou-general-axis-zero-label-rate) distinct base primes, fixed $0<a<1$, $0<\lambda<\infty$, $0<p_T\to0$ and $K_Tp_T\to\lambda$. Now obtain the robust decoding $Y$ first. On $Y=s\in\{-1,1\}$, output $\ell\in\{1,\ldots,L\}$ using a common kernel $Q_T(\ell\mid\gamma,s)$; on $Y=0$, output only fixed erasure metadata. The kernel uses only the ordinate and robust sign, with independent use of the same kernel and fresh private randomness on every trial at each cutoff, without adaptation. No latent unsafe-fiber sign is used on an erasure. The raw record still includes $(H_v(A),z)$, hence still reveals $Y$: $L$ counts labels available for either sign, with the already visible sign counted separately.

Write the optimal raw equal-prior minimax risks of the preceding and new experiments as

$$
\mathsf P_{T,L}=\inf_{Q_T(\ell\mid\gamma)}R^{*,Q_T}_{T,K_T},\qquad
\mathsf A_{T,L}=\inf_{Q_T(\ell\mid\gamma,s)}R^{*,Q_T}_{T,K_T}.
$$

To specify their limits, for Haar kernels $q_{s,\ell}(u)\ge0$, $\sum_\ell q_{s,\ell}=1$, define

$$
\alpha_i(s,\ell)=\int g_i(u,s)q_{s,\ell}(u)\,dh(u),\qquad
\mathcal F_\lambda(\alpha)=\frac{e^{-\lambda}}2
\sum_{m=0}^{\infty}\frac{\lambda^m}{m!}
\sum_{(s_j,\ell_j)_{j=1}^m}
\min\left\{\prod_{j=1}^m\alpha_0(s_j,\ell_j),
\prod_{j=1}^m\alpha_1(s_j,\ell_j)\right\}.
$$

Use the same empty-product convention. Let $\mathsf A_L$ be the minimum over these kernels, and $\mathsf P_L$ the minimum with the additional constraint $q_{+,\ell}=q_{-,\ell}$. Both minima are attained, and for every fixed $L\ge1$ the actual limits exist:

$$
\mathsf A_{T,L}\longrightarrow\mathsf A_L,\qquad
\mathsf P_{T,L}\longrightarrow\mathsf P_L.
$$

Relative to the same fully disclosed limit $\mathcal R_\gamma(\lambda)$, put $d_L^{\rm post}=\mathsf A_L-\mathcal R_\gamma(\lambda)$ and $d_L^{\rm pre}=\mathsf P_L-\mathcal R_\gamma(\lambda)$. For all sufficiently large $L$, positive constants depending only on $a,\lambda$ give

$$
\frac{c}{L^2}\le d_L^{\rm post}\le\frac{C}{L^2},\qquad
\frac{c'}L\le d_L^{\rm pre}\le\frac{C'}L.
$$

The lower bounds are uniform over arbitrary cutoff-dependent stochastic kernels. There is also an exact comparison at every cutoff and in the limit:

$$
\mathsf P_{T,L^2}\le\mathsf A_{T,L}\le\mathsf P_{T,L},\qquad
d_{L^2}^{\rm pre}\le d_L^{\rm post}\le d_L^{\rm pre}.
$$

The new experiment's Haar optimum can be chosen as deterministic scalar interval encoding. Specifically, put $Z_s(u)=\log(g_1(u,s)/g_0(u,s))$ and use the preceding $D=\log((1+a)/(1-a))$. Choose ordered thresholds separately for each sign:

$$
-D=t_{s,0}\le t_{s,1}\le\cdots\le t_{s,L}=D,\qquad
\alpha_i^{\boldsymbol t}(s,\ell)
=\int_{\{t_{s,\ell-1}<Z_s\le t_{s,\ell}\}}g_i(u,s)\,dh(u).
$$

Fix an endpoint convention; all these boundaries are Haar null. The finite-dimensional formula is

$$
\mathsf A_L=\min_{\boldsymbol t_+,\boldsymbol t_-}
\mathcal F_\lambda(\alpha^{\boldsymbol t}).
$$

The two signs may use different threshold sets; repeated thresholds give empty cells.

**Proof. Raw records and retention.** Under the same midpoint noise map already used on this page, conditional on each ordinate $\gamma$, hypothesis $i$ and safe sign $s$, the raw safe report is uniform on that sign's $R$ representatives. This conditional law is the same for every $\gamma,i$. Since the new label uses only $(\gamma,s)$ and independent randomness, conditioning additionally on the label leaves the same uniform law. Erasure has probability $1-p_T$, independent of the ordinate and hypothesis; its common conditional raw law has the singleton masses $(1/M)/(1-p_T)$ and unsafe midpoint masses $(2/M)/(1-p_T)$ from step 1. The new encoder writes only fixed metadata there. Define zero-mass branches arbitrarily. Thus one common reverse kernel recovers the raw reports under this map from $(Y,\ell)$, without recovering an ordinate or a latent unsafe sign.

For arbitrary admissible correlated noise, robust decoding and independent encoding give the same independent trial law and hence a minimax upper bound. The fixed midpoint map and reverse kernel give the matching lower bound. This proves equality of raw minimax and reduced Bayes risks. Retention remains independent of the ordinate, with $J_T\sim\operatorname{Bin}(K_T,p_T)$. Given $J_T=m$, retained marks are iid with one-mark masses $\mathbb E_\gamma[g_i(U,s)Q_T(\ell\mid\gamma,s)]$. Erased data and retention positions are ancillary. The preceding pre-sign experiment's random labels on erasures also have a common conditional law and can be discarded.

**Compactness, recovery and actual limits.** For any sequence of new encoders define the phase submeasures

$$
\mu_{s,\ell,T}(E)=\mathbb E_\gamma[
\boldsymbol1_{\{U\in E\}}Q_T(\ell\mid\gamma,s)],\qquad
\sum_{\ell=1}^L\mu_{s,\ell,T}=\mu_T\quad(s=\pm1).
$$

Weak compactness on the compact torus gives a jointly convergent subsequence. For each sign the limiting submeasures sum to $h$, so they are $q_{s,\ell}h$. The pre-sign experiment uses the same submeasures for both signs and retains $q_{+,\ell}=q_{-,\ell}$ in the limit. Continuity of $g_i$ gives convergence of all one-mark masses. Independence makes fixed-count sequence masses their products and the risks finite sums of minima. The uniform tail bound $\Pr(J_T>M)/2\le\mathbb E J_T/[2(M+1)]$ then upgrades convergence to the whole Poisson risk. Extracting from near-minimizers gives the lower limits of both optimal risks at least their Haar infima. The same compactness argument applies directly to Haar submeasures summing to $h$. Uniform control of the risk-series tails shows that both Haar infima are attained.

For recovery, an arbitrary measurable kernel cannot simply be assumed to converge when evaluated on the discrete roster. Take finite torus partitions with mesh tending to zero and Haar-null boundaries, and replace each $q_{s,\ell}$ by its Haar average on each cell. These averages remain probability kernels and converge in $L^1(h)$: first approximate by continuous functions and then use their uniform continuity to control the mesh error. Boundedness of $g_i$ gives convergence of the one-mark masses and Poisson risks. For each fixed partition, use this cell-constant kernel on the roster phases. Haar-null boundaries and $\mu_T\Rightarrow h$ give convergence of all its one-mark masses, followed by the same count-tail argument. First let $T\to\infty$ and then refine the partition. The upper limits of the optimal risks are at most the Haar minima. Cell averaging preserves the pre-sign equality constraint. This proves the actual fixed-$L$ limits; RH enters only through the established $\mu_T\Rightarrow h$.

**Exact paired-label simulation and the lower bound.** Every pre-sign kernel is a post-sign kernel ignoring $s$, so $\mathsf A_{T,L}\le\mathsf P_{T,L}$. For the converse comparison, given $\gamma$ independently pre-draw one label for each possible sign before observing it, using the common $L^2$-label kernel

$$
\widetilde Q_T((\ell_+,\ell_-)\mid\gamma)
=Q_T(\ell_+\mid\gamma,+)Q_T(\ell_-\mid\gamma,-).
$$

After observing a safe sign $s$, retain only $\ell_s$. On erasure discard both labels and output fixed metadata. This simulates the new encoder exactly and uses independent fresh randomness on each trial. The reduced experiment and its raw reverse kernel agree, so $\mathsf P_{T,L^2}\le\mathsf A_{T,L}$. This explicitly pays an $L^2$ alphabet budget to simulate one post-sign label. Take fixed-$L$ limits and apply the preceding proposition's $d_N^{\rm pre}\ge c'/N$ at $N=L^2$ to obtain $d_L^{\rm post}\ge c'/L^2$. The compactness proof also shows that every cutoff-dependent encoder sequence has limiting inferior risk gap at least $d_L^{\rm post}$.

**Scalar grid upper bound.** Put $n=\lfloor L/2\rfloor$ and divide each of $[-D,0]$ and $[0,D]$ into $n$ equal intervals. The label records the interval of the actual $Z_s$ and uses a representative preserving its sign. At most $2n\le L$ labels are needed. Fix a zero convention; at $Z_s=0$ either decision has zero excess loss. There is no loss at $m=0$, and at $m=1$ the label preserves the optimal likelihood decision. For $m\ge2$ the representative sum differs from the true $W_m$ by at most $mD/n$. The preceding proof's $\|f_{W_m}\|_\infty\le B_a$ and excess-risk identity give

$$
0\le r_m^Q-r_m^\gamma
\le C_a\frac{m^2}{n^2}e^{mD/n}.
$$

Its Poisson-weighted sum is $O_{a,\lambda}(n^{-2})$. These fixed phase cells have Haar-null boundaries and so also admit direct cutoff recovery. Together with the paired-simulation lower bound this proves the sharp post-sign $L^{-2}$ rate. The pre-sign $L^{-1}$ rate follows from the preceding proposition and the actual limits just proved.

**Why deterministic intervals are optimal.** Fix a sign and, under the Haar $H_0$ conditional law, write $X=R_s=e^{Z_s}$. Its distribution is continuous and $\mathbb E_0(X\mid S=s)=1$. For an arbitrary randomized label let $w_\ell$ be its conditional mass and $b_\ell$ its conditional mean on positive-mass labels. Renumber so that $b_1\le\cdots\le b_L$, omitting zero masses. Put $A_k=\sum_{\ell\le k}w_\ell$ and assign successive increasing quantile intervals of $X$ masses $w_\ell$, with means $c_\ell$. Each new prefix takes the smallest $A_k$ mass, whence

$$
E_k:=\sum_{\ell\le k}w_\ell(c_\ell-b_\ell)\le0,
\qquad E_L=0.
$$

Indeed the old prefix has selection weight between zero and one with integral $A_k$. On either side of the corresponding quantile $v$, the product of $(X-v)$ and the difference between this weight and the smallest-value interval indicator is nonnegative. Integration proves the prefix inequality. For a convex function $\phi$, choose nondecreasing subgradients $d_\ell$ at the old means $b_\ell$. Convexity and summation by parts give

$$
\sum_\ell w_\ell[\phi(c_\ell)-\phi(b_\ell)]
\ge\sum_\ell d_\ell w_\ell(c_\ell-b_\ell)
=\sum_{k<L}(d_k-d_{k+1})E_k\ge0.
$$

Thus the new conditional means dominate the old ones in convex order. The sign is fair under both hypotheses, so the likelihood ratio of $(s,\ell)$ is exactly this conditional mean. Conditional on the product $V\ge0$ of all other independent mark likelihood ratios, $t\mapsto|tV-1|$ is convex. Replacing the marks independently one at a time, and rearranging separately for each sign, cannot decrease $\mathbb E_0|\prod_jR_j-1|$ at any $m$. The equal-prior risk $1/2-\mathbb E_0|\prod_jR_j-1|/4$ therefore cannot increase. The same rearrangement works at every count and hence in the Poisson sum. Quantile intervals are precisely threshold intervals of $Z_s$. The threshold simplices are compact, atomless boundaries make the one-mark masses continuous, and the risk series converges uniformly. Its minimum is consequently attained in the displayed finite-dimensional domain.

Fixing $L$ before the cutoff limit and then taking a tolerance $\varepsilon\downarrow0$, the necessary and sufficient label orders are $\varepsilon^{-1/2}$ after the sign and $\varepsilon^{-1}$ before it. These are information costs in this observation model; they give neither a physical encoder construction nor joint $T,L$ growth assertions.

### Endpoint $a=1$: unbounded log likelihood {#ou-general-axis-zero-sign-aware-endpoint}

`MODEL / ARGUED` **Extension.** At fixed $a=1$ and $0<\lambda<\infty$, both actual fixed-$L$ limits, attainment, the paired simulation, and the sharp rates above remain valid. The post-sign optimum still has deterministic thresholds separately for each sign, now with outer endpoints $-\infty,+\infty$.

**Density and local lower bound.** Under $H_0,S=+$ the densities of $\log(1+y)$ and $\log(1+x)$ are respectively

$$
p(t)=\frac{e^{t/2}}{\pi\sqrt{2-e^t}},\qquad
k(t)=e^tp(t),\qquad t<\log2.
$$

Extend by zero outside this interval. The upper-end singularities are inverse square roots, and the lower tails decay as $e^{t/2}$ and $e^{3t/2}$, so $p,k\in L^{4/3}$. Hence $f_Z=p*\check k\in L^2$ and the sum densities remain uniformly bounded for $m\ge2$. On any compact $z$ interval, restrict the convolution to a common interior $t$ interval where both factors have positive lower bounds. Thus $f_Z$ is uniformly positive on every compact interval. For $r\ge1$ and $t<\log2$,

$$
p(t-r)\le C e^{(t-r)/2},\qquad
k(t-r)\le C e^{3(t-r)/2}.
$$

Apply these to $f_Z(-r)=\int p(t-r)k(t)\,dt$ and $f_Z(r)=\int p(t)k(t-r)\,dt$. The remaining exponential moments are finite, giving $f_Z(-r)\le Ce^{-r/2}$ and $f_Z(r)\le Ce^{-3r/2}$. Exchanging $x,y$ changes $H_0$ to $H_1$ and negates $Z$. Thus both hypotheses satisfy $\Pr_i(|Z|>M)\le Ce^{-M/2}$, and the $H_0$ one-mark density is bounded on $|z|\ge1$.

The pre-sign two-mark lower bound needs only the preceding proof's fixed interior patch $P$ off the diagonal: $g_0(u,s)\ge(1-\max_P|x|)/2>0$, both ratio ranges are finite and positive, and the Jacobian is nonzero. The density lower bound just proved still makes $\Phi$ uniformly strongly convex there. All subsequent change-of-variable and area estimates apply, giving $d_L^{\rm pre}\ge c/L$. Paired simulation then gives $d_L^{\rm post}\ge c/L^2$.

**Nonuniform scalar grid upper bound.** For sufficiently large $L$, put

$$
n=\lfloor L/2\rfloor,\quad b=\lceil\sqrt n\rceil,\quad
K=n-b,\quad M=n/b-1,\quad z_k=\frac{k}{n-k}\ (0\le k\le K).
$$

On each half-axis use $K$ finite intervals with endpoints $z_0,\ldots,z_K=M$ and one terminal interval beyond $M$, reflecting on the negative half-axis. There are $2(K+1)\le L$ labels, with representatives preserving sign. The width $d(z)$ of the finite cell containing $z$ satisfies

$$
d(z)\le1,\qquad d(z)\le\frac{2(1+|z|)^2}{n},\qquad
\mathbb E_0[d(Z)^2\boldsymbol1_{\{|Z|<M\}}]\le Cn^{-2}.
$$

The first two bounds follow from $z_{k+1}-z_k=n/[(n-k-1)(n-k)]$ and $b^2\ge n$; the last uses the finite fourth moment from the exponential tails. Without terminal marks, disagreement requires $|W_m|\le\sum_jd(Z_j)$, so $|W_m|\le m d(Z_j)$ for some $j$. For $m\ge3$, condition on that mark. The sum of the other $m-1$ log likelihoods has density at most the same constant $B$. In the excess loss, $|e^{W_m}-1|\le e^m|W_m|$, whose integral on each such band is at most $C e^m m^2\mathbb E_0d(Z)^2$. Summing over the $m$ candidate marks gives $Cm^3e^m/n^2$.

At $m=2$, if both $|Z_j|\le3$, the total width is $O(1/n)$ and the bounded full $W_2$ density gives $O(n^{-2})$. If some $|Z_j|>3$, disagreement and $d\le1$ imply $|W_2|\le2$, hence both $|Z_j|>1$. In either candidate band, condition on one mark and use the bounded density of the other restricted to $|Z|>1$. Integrating $|W_2|$ and then the squared width again gives $O(n^{-2})$. Terminal events cost at most half the sum of their probabilities under the two hypotheses, hence at most $Cm e^{-M/2}$. At $m=0,1$ sign preservation gives no loss. Since $M$ is comparable to $\sqrt n$, Poisson summation gives $d_L^{\rm post}\le C_\lambda/L^2$. Paired simulation with $\lfloor\sqrt L\rfloor$ post-sign labels then gives $d_L^{\rm pre}\le C_\lambda/L$.

Finally, the fixed-$L$ compactness and recovery proof uses only bounded continuous $g_i$, so it remains valid at $a=1$. Ratios zero or infinite form Haar-null sets. On the cutoff roster define finite threshold cells by the sign of $g_1-e^t g_0$, assign infinite ratios to the corresponding terminal cell, and assign labels arbitrarily when both densities vanish. Phase-cell boundaries are Haar null, so no boundedness assumption on singular roster log likelihoods is needed. The interval rearrangement requires only integrable positive ratios and their means and therefore still applies. Parameterizing thresholds by cumulative quantile probabilities gives compact simplices; integrability of $g_i$ makes cell masses continuous and yields an attained threshold optimum. At $a=0$ or $\lambda=0$ the zero-gap degeneracies remain as stated earlier.

## Uniform cutoff comparison and growing alphabets {#ou-general-axis-zero-joint-cutoff}

`MODEL / ARGUED` We now allow the label budget to grow with the roster cutoff. Fix $q_i=p_i^{e_i}>1$, where $p_0\ne p_1$ are primes and $e_i\ge1$ are integers, and keep $x_{i,T}=q_i$, this page's raw norm-five noise contract, common independent randomized encoders, and robust sign. Write $\lambda_T=K_Tp_T$ and $J_T\sim\operatorname{Bin}(K_T,p_T)$. Every comparison below gives the cutoff and Haar experiments **the same actual binomial count**. Let $\mathsf H_{T,L}^{\rm pre},\mathsf H_{T,L}^{\rm post},\mathsf H_T^{\rm full}$ denote the three optimal risks after replacing the retained phase law $\mu_T$ by $h$; on the cutoff side write $\mathsf P_{T,L},\mathsf A_{T,L},\mathsf G_T=R^{*,\gamma}_{T,K_T}$. For $o\in\{\mathrm{pre},\mathrm{post}\}$, set $\mathsf R_{T,L}^{o}=\mathsf P_{T,L},\mathsf A_{T,L}$ respectively, and define

$$
\Delta_{T,L}^{o}=\mathsf R_{T,L}^{o}-\mathsf G_T,\qquad
\Delta_{h,T,L}^{o}=\mathsf H_{T,L}^{o}-\mathsf H_T^{\rm full},\qquad
\alpha_{\rm pre}=1,\quad\alpha_{\rm post}=2.
$$

Take the torus metric $d$ to be the $\ell^1$ or sup norm of shortest angular distances in radians, and let $W_1$ be the minimum expected distance. Constants below may depend on these two fixed prime powers and the metric. Frozen [classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) and [C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) give

$$
w_T:=W_1(\mu_T,h)=\Theta_{q_0,q_1}(1/\log T).
$$

For every $L\ge1$, $K_T\ge0$, $a\in[0,1]$, and either encoding order, uniformly,

$$
\begin{aligned}
|\mathsf R_{T,L}^{o}-\mathsf H_{T,L}^{o}|&\le a\lambda_Tw_T/2,&
|\mathsf G_T-\mathsf H_T^{\rm full}|&\le a\lambda_Tw_T/2,\\
|\Delta_{T,L}^{o}-\Delta_{h,T,L}^{o}|&\le a\lambda_Tw_T.
\end{aligned}
$$

If $0<p_T\to0$ and $\lambda_T\to\lambda\in(0,\infty)$, then for fixed $a\in(0,1]$ both gaps are $\Theta_{a,\lambda}(L^{-\alpha_o})$ whenever $L^{\alpha_o}=o(\log T)$; a sufficiently small fixed multiple $L^{\alpha_o}\le c\log T$ also suffices. No quantitative rate of convergence of $p_T$ or $\lambda_T$ is required. For fixed $0<a<1$ there is a stronger finite-resolution estimate: with $\rho_T=C_{q_0,q_1}/\log T$, for each finite $\Lambda$, $\lambda_T\le\Lambda$, and sufficiently large $L,T$,

$$
\begin{aligned}
\Delta_{T,L}^{o}&\le C_{a,\Lambda}
 \left(L^{-\alpha_o}+\rho_TL^{-\alpha_o/2}\right),\\
\Delta_{T,L}^{o}&\ge\Pr(J_T=2)
 \left(c_aL^{-\alpha_o}-C_a\rho_T^2\right).
\end{aligned}
$$

Thus in the stated rare-retention limit, for $0<a<1$ the sharp risk orders persist for $L\le c(\log T)^2$ before the sign and $L\le c\log T$ after it, with sufficiently small $c>0$. The phase order $1/\log T$ is sharp; these alphabet ranges are sufficient conditions, with no necessity assertion. At $a=1$ the first transport comparison and its smaller growth range apply. At $a=0$ all risks are exactly $1/2$ and all gaps vanish.

**Landau estimates throughout the frequency box, with summation.** Take $H=\lfloor c_0\log T\rfloor$, where $c_0>0$ is small enough that $H(\log q_0+\log q_1)\le\frac14\log T$. For $0<\|k\|_\infty\le H$, invert $q_0^{k_0}q_1^{k_1}$ if necessary and write it as a reduced fraction $x=A/B>1$. Then the integers $A,B\le T^{1/4}$ and $\log x\ge(A-B)/A\ge1/A$. A positive power of $2$ lies in $[x,2x]$, so the nearest prime power $Q\le2x$. Denote C.1's oscillatory integral by $\mathcal J_T(v)=\int_0^T e^{ivt}\,dt$. If $x\ne Q$, then

$$
|\log(x/Q)|\ge\frac{|A-QB|}{\max(A,QB)}\ge\frac1{2A},\qquad
|\mathcal J_T(\log(x/Q))|\le4A.
$$

For every real $x>1$ and $T\ge2$, the error in the C.1 sum with the nearest prime power $Q$ is bounded by $10^6[x\log^2(3xT)+\log(2T)/\log x]$. Here $x\le A\le T^{1/4}$ and $1/\log x\le A$, so this error is $O(T^{1/4}\log^2T)$. The nonresonant integral above is $O(A)$, with $\Lambda(Q)\le\log(2x)$. Apply RH and divide by $\sqrt xN(T)$ to get the formula uniformly over the box.

$$
\widehat\mu_T(k)=
-\frac{T}{2\pi N(T)}
\begin{cases}
(\log p_0)q_0^{-|k_0|/2},&k_1=0,\\
(\log p_1)q_1^{-|k_1|/2},&k_0=0,\\
0,&k_0k_1\ne0
\end{cases}
+O_{q_0,q_1}(T^{-3/4}\log T).
$$

Unique factorization puts exact prime-power resonances only on the two coordinate axes. Conjugation handles the inverted frequencies. Here $\widehat\mu_T(k)=\int e^{ik\cdot u}\,d\mu_T(u)$. Individual convergence of characters alone would not control a density: there are $O(H^2)$ frequencies, and their absolute remainders sum to $O(H^2T^{-3/4}\log T)$; the axial main terms sum to $O(T/N(T))$ because $\sum_{j\ge1}q_i^{-j/2}<\infty$.

**Smoothing and the sharp $W_1$ order.** With circle Haar measure, put

$$
F_n(t)=\frac1n\left|\sum_{j=0}^{n-1}e^{ijt}\right|^2,\qquad
k_n=F_n^2/\int F_n^2,\qquad n=\lfloor H/2\rfloor.
$$

The identity $F_n(t)=\sin^2(nt/2)/(n\sin^2(t/2))$, the inequality $|\sin(t/2)|\ge d(t,0)/\pi$, and $F_n\le n$ give $F_n\le Cn(1+nd(t,0))^{-2}$; also $F_n\ge cn$ when $d(t,0)\le1/n$. Integration gives $cn\le\int F_n^2\le Cn$, hence

$$
k_n(t)\le Cn(1+nd(t,0))^{-4},\qquad
k_n(t)\ge cn\ (d(t,0)\le1/n),\qquad
\int d(t,0)k_n(t)\,dt/(2\pi)\le C/n.
$$

The product kernel $\mathcal K_n(u)=k_n(u_0)k_n(u_1)$ is nonnegative, integrates to one, has Fourier support in $\|k\|_\infty\le2(n-1)\le H$, and has every Fourier coefficient bounded in absolute value by one. The absolute summation above therefore gives the smoothed density

$$
f_T=\mu_T*\mathcal K_n,\qquad
\|f_T-1\|_\infty
\le C\left(T/N(T)+H^2T^{-3/4}\log T\right)=O(1/\log T).
$$

Add independent product-kernel jitter to $U\sim\mu_T$, at expected distance $O(1/n)$. Couple the common part of $f_Th$ and Haar identically, and transport the remaining mass at cost at most the torus diameter times $\operatorname{TV}(f_Th,h)\le\|f_T-1\|_\infty/2$. This constructs a coupling of cost $O(1/\log T)$. For the matching lower bound, $\cos u_0$ is $1$-Lipschitz in either metric, and the fixed-frequency formula and zero count give

$$
\int\cos u_0\,d\mu_T
=-\frac{\log p_0}{\sqrt{q_0}\log T}+o(1/\log T),\qquad
\int\cos u_0\,dh=0.
$$

Every coupling costs at least the absolute difference of these expectations.

**Risk transport independent of the label budget.** First average any ordinate encoder conditional on the phase, obtaining $Q_s(\ell\mid u)$ without changing the experiment, since $g_i$ depends only on phase and sign. The pre-sign constraint is $Q_+=Q_-$. For a coupling $(U,V)$ of any two reference phase laws, define the common target encoder $\overline Q_s(\ell\mid V)=\mathbb E[Q_s(\ell\mid U)\mid V]$; it preserves that constraint. Under $H_i$, the one-mark output laws differ in total variation by at most

$$
\frac12\mathbb E\sum_{s,\ell}
|g_i(U,s)-g_i(V,s)|Q_s(\ell\mid U)
=\frac a2\mathbb E|\cos U_i-\cos V_i|
\le\frac a2\mathbb E d(U,V).
$$

For full disclosure, augment each observation to $(U,V,S)$ using the coupling conditional on its disclosed phase, independently of the sign. The enlarged experiment and its original have the same risk because each generates the other by a common kernel. The two enlarged laws have densities $g_i(U,s)$ and $g_i(V,s)$ relative to the coupling times counting measure on $s$. Integrating their absolute difference gives the same bound. Conditional on the observed common count $m$, independent tensorization multiplies it by at most $m$; averaging gives $a\lambda_T\mathbb E d(U,V)/2$. The change in equal-prior risk is at most the average of the two hypotheses' total-variation errors. Reverse the coupling's conditional kernels and take infima over encoders and couplings to prove the three risk bounds; subtract to obtain the gap bound. The [raw-record reductions above](#ou-general-axis-zero-sign-aware-labels) apply at each cutoff. Robust decoding precedes any use of the raw reports in the reduced decision rule. Under the admissible midpoint map, conditional on a safe sign the raw report is uniform over its $R$ representatives at each ordinate and under both hypotheses. Conditioning on either type of label preserves that law. Erasure has a common conditional report law and supplies no hypothesis information. These reductions give the stated equal-prior raw minimax risks.

If one additionally compares to a fixed $\operatorname{Pois}(\lambda)$ count, add at most $\frac12\operatorname{TV}(\operatorname{Bin}(K_T,p_T),\operatorname{Pois}(\lambda))$ to each risk error, where

$$
\operatorname{TV}(\operatorname{Bin}(K_T,p_T),\operatorname{Pois}(\lambda))
\le K_Tp_T^2+|\lambda_T-\lambda|.
$$

The first term follows by coupling individual Bernoulli and Poisson variables and tensorizing; the second follows by adding an independent Poisson count with the difference of the means. Conditional risks lie in $[0,1/2]$, giving the factor $1/2$. Growing alphabets do not require this step: the preceding Haar conditional upper bounds hold simultaneously for one encoder, and the actual binomial count satisfies

$$
\mathbb E e^{tJ_T}=(1+p_T(e^t-1))^{K_T}
\le\exp(\lambda_T(e^t-1))\quad(t\ge0).
$$

Thus the preceding polynomial-times-exponential bounds in $m$ remain summable, giving $CL^{-\alpha_o}$; the two-mark lower bound is $c_a\Pr(J_T=2)L^{-\alpha_o}$. The nonuniform grid at $a=1$ also satisfies this summability condition. Under rare retention with mean tending to a positive finite value, $\Pr(J_T=2)\to e^{-\lambda}\lambda^2/2>0$. The risk transport bound now gives the smaller growth range for every $a\in(0,1]$, including sufficiently small fixed multiples.

**A finite-resolution law with bounded displacement.** Fix $0<a<1$ for the rest of the proof. The lower bound on $\mathcal K_n$ near zero and $f_T\le2$ imply that every square of side $1/n$ has $\mu_T$ mass at most $C/n^2$: evaluate the convolution at its center. Cover the torus by a grid of such squares relative to any center $v$, shortening the cells at the seam. The product decay estimate gives

$$
\int_{\|u-v\|_\infty>K_0/n}\mathcal K_n(v-u)\,d\mu_T(u)
\le C\sum_{\max(|j_0|,|j_1|)>K_0-2}
\prod_{i=0}^1(1+|j_i|)^{-4}\le CK_0^{-3}.
$$

Choose a sufficiently large fixed $K_0$, truncate the kernel to $\|u\|_\infty\le K_0/n$, and normalize. Its normalizing mass has a positive constant lower bound. Since $f_T\ge1/2$, the tail estimate bounds the truncated convolution density above and below by positive constants. Adding this independent truncated jitter to $U$ gives $V$ with law $\nu_T$ satisfying

$$
c h\le\nu_T\le C h,\qquad d(U,V)\le\rho_T=C_{q_0,q_1}/\log T.
$$

This couples to a measure comparable to Haar. Since $g_i\ge(1-a)/2$, lifting the coupling under $H_i$, by multiplying it by $g_i(U,s)$, makes the marginal law of $(V,S)$ bounded above and below by positive constant multiples of the Haar marked law $g_i(v,s)h(dv)$. Both the log ratio $Z_s$ and reciprocal ratio $1/R_s$ are globally Lipschitz on the torus.

**Finite-resolution upper bound.** After the sign, use the preceding uniform $Z_s$ grid with a boundary at zero, giving one-mark error at most $C_a/L$ and no loss at $m=0,1$. Write $W_m(U,S)=\sum_jZ_{s_j}(U_j)$. For $m\ge2$, disagreement of the representative and full tests requires $|W_m(U,S)|\le C_am/L$, while $|W_m(V,S)-W_m(U,S)|\le C_am\rho_T$. The lifted law is at most $C_a^m$ times the product of the Haar $H_0$ marked law. Under that law the [log-likelihood density bound above](#ou-general-axis-zero-label-rate) applies to every count $m\ge2$, including $m=2$, with the same constant $B_a$. Consequently

$$
\Pr_0\{|W_m(U,S)|\le C_am/L\}
\le C_a^m B_a C_am(\rho_T+L^{-1}).
$$

On the disagreement band the excess-risk integrand $|e^{W_m(U,S)}-1|/2$ is at most $C_amL^{-1}e^{C_am/L}$. Multiply the two bounds and sum using the binomial exponential moments to obtain the post-sign bound $C_{a,\Lambda}(L^{-2}+\rho_T/L)$. Exact paired simulation with $\lfloor\sqrt L\rfloor$ post-sign labels gives the pre-sign bound $C_{a,\Lambda}(L^{-1}+\rho_T/\sqrt L)$.

**Curvature for two discrete marks.** Choose the preceding fixed interior cosine-coordinate patch $P$, off $x=y$, with nonzero Jacobian. Disclose the second mark fully and the first mark's membership in $P$; outside $P$ disclose the first mark fully, and inside retain only its sign and label. Let $V_2=R_{S_2}(U_2)$ be the second mark's likelihood ratio, and let $\eta_T$ be the law of $1/V_2$ under $H_1$. Changing measure by $dP_1=V_2dP_0$ gives exactly

$$
\Phi_T(r)=\mathbb E_0|rV_2-1|=\int|r-t|\,d\eta_T(t).
$$

Choose a compact interval $I\subset(e^{-D},e^D)$ containing both ranges $R_s(P)$ and every cell mean, with room at the endpoints. Under Haar $H_1$, exchanging the two phase coordinates sends the reciprocal likelihood ratio to the likelihood ratio under Haar $H_0$. The preceding $H_0$ density of $Z_S$ is bounded below on the compact set $\log I\subset(-D,D)$, and exponentiation therefore gives a positive lower density on $I$. With the Lipschitz bound and domination of the Haar marked law this gives, for every subinterval $A\subset I$,

$$
\eta_T(A)\ge c_a(|A|-C_a\rho_T)_+.
$$

Indeed, shrink each end of $A$ by $C_a\rho_T$. A reciprocal ratio at phase $V$ in this smaller interval forces the ratio at phase $U$ into $A$; integrate the Haar density lower bound over the smaller interval.

For $r,b\in I$, take any supporting slope $d_b\in\partial\Phi_T(b)$. Each absolute-value Bregman remainder is nonnegative; knots $t$ in the middle half between $r$ and $b$ contribute at least $|r-b|/2$. The interval-mass estimate yields

$$
\Phi_T(r)-\Phi_T(b)-(r-b)d_b
\ge c_a|r-b|^2-C_a\rho_T^2.
$$

This includes an atom at $t=b$: choose its slope in $[-1,1]$ to represent the supporting slope, and its remainder stays nonnegative. More explicitly, the initial bound is $c|r-b|(|r-b|/2-C\rho_T)_+$, and completing the square gives the displayed estimate.

For each sign and label take the mean $b_{s,\ell}$ under the cutoff $H_0$ submeasure $d\nu_{s,\ell}=g_0(u,s)Q(\ell\mid u)\boldsymbol1_P\,d\mu_T$; choose any value in $I$ for zero-mass cells. Integration cancels the linear terms. The errors are weighted by cell masses summing to at most one, giving no factor $L\rho_T^2$. The preceding exact risk-gap formula and $g_0\ge(1-a)/2$ therefore bound the pre-sign two-mark gap below by

$$
c_a\int_P\min_{\ell\le L}
\|\mathcal F(u)-b_\ell\|^2\,d\mu_T(u)-C_a\rho_T^2,
\quad \mathcal F=(R_+,R_-),\quad b_\ell=(b_{+,\ell},b_{-,\ell}).
$$

Take a smaller fixed interior patch $P'\subset\operatorname{int}P$. If the cosine coordinates of $V$ lie in $P'$, then $U$ lies in $P$ for large $T$. The Lipschitz bound on $\mathcal F$ and $\operatorname{dist}(z,B)^2\ge\frac12\operatorname{dist}(z',B)^2-\|z-z'\|^2$ bound the integral below by $c\int_{P'}\min_\ell\|\mathcal F(v)-b_\ell\|^2\,dh(v)-C_a\rho_T^2$. The preceding Jacobian and disk-covering argument on $P'$ gives $c_a/L$. Thus the pre-sign two-mark lower bound is $c_a/L-C_a\rho_T^2$; exact paired simulation at $L^2$ gives the post-sign bound $c_a/L^2-C_a\rho_T^2$. Every other count contributes a nonnegative gap. Multiplying by the actual $\Pr(J_T=2)$ proves the stated lower bound. Finally, making $\rho_TL^{\alpha_o/2}$ a sufficiently small constant controls both bounds and gives the larger sufficient growth ranges.

## Finite-height proof for the six-prime gate addresses {#ou-six-prime-address-cutoff-proof}

Use the randomized preparation, visible record $Y$, active dimension $d$, and observed count $J_T$ of the six-prime chapter. The active cosine vector is $X(u)$ and the likelihood ratio of one mark is $r_y(X(u))$. The chapter proves the bounded Haar log-likelihood density and the Haar grid upper bound. [Preparation and risk bounds](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-address-rank-risk)

For the two-mark lower bound use convexity. Let $R_2$ be the second full mark's likelihood ratio and $\eta$ the law of $1/R_2$ under $H_1$. Changing measure gives

$$
\Phi(r)=\mathbb E_0|rR_2-1|=\int|r-t|\,d\eta(t).
$$

If $R_2$ has density $g$ under $H_0$, then $\eta$ has density $g(1/t)/t^3$, bounded below near $1$. Choose a compact interval $I$ containing $1$ in this neighborhood. Thus $\Phi''\ge c_a>0$ in the distributional sense. The two-mark Bayes risk is $1/2-\mathbb E_0|R_1R_2-1|/4$; replacing the first ratio by its cell mean loses exactly one quarter of the corresponding Jensen gap for $\Phi$.

Choose a sufficiently small central cosine box $P\subset(-1,1)^d$ such that every $r_y(P)$ lies in $\operatorname{int}I$. Reveal the second mark fully and the first mark's membership in $P$. Outside $P$ reveal the first mark fully as well; inside retain its $Y$ and label. This refines the label experiment, so its gap lower bounds the original gap. Before the address, each label's $H_0$ cosine mean $c_\ell$ inside $P$ is independent of $y$. Consequently

$$
\sum_y\pi_y|r_y(x)-r_y(c_\ell)|^2
=\beta^2(x-c_\ell)^\top K(x-c_\ell).
$$

Choose arbitrary centers for empty cells. The least active eigenvalue of $K$ is positive, and the Haar cosine density is bounded below on $P$. Even for randomized encoders, the loss is therefore at least $c_a\int_P\min_{\ell\le L}\|x-c_\ell\|^2\,dx$. The union of $L$ balls of radius $r$ has volume at most $Lv_dr^d$. Set this equal to $|P|/2$; the uncovered half contributes at least $r^2|P|/2$, giving $c_aL^{-2/d}$. After the address, fix one positive-mass first-mark cell $y$ and make the same refinement on a small interval of $r_y$. Its scalar density is bounded below, so the one-dimensional covering argument gives $c_aL^{-2}$. Data processing gives nonnegative loss at every other count. Multiplying by $\Pr(J_T=2)$ proves the Haar lower bound.

**Phase control at finite height.** For the $d=3$ or $6$ active primes let $\mu_T$ be the actual angular law, $h_d$ torus Haar, and $N(T)$ the positive-ordinate count with analytic multiplicity. Use the sup norm of shortest coordinate angular distances as the torus metric. Take $H=\lfloor c_0\log T\rfloor$ with $H\sum\log p_j\le\frac14\log T$. Each nonzero frequency $\|k\|_\infty\le H$ gives a prime product; invert it if necessary to write $z=A_0/B_0>1$ with $A_0,B_0\le T^{1/4}$. Then $\log z\ge1/A_0$. If $Q$ is C.1's nearest prime power and $z\ne Q$,

$$
|\log(z/Q)|\ge(2A_0)^{-1},\qquad
\left|\int_0^T e^{it\log(z/Q)}\,dt\right|\le4A_0.
$$

For every real $z>1$ and $T\ge2$, C.1 gives the uniform remainder $10^6[z\log^2(3zT)+\log(2T)/\log z]$ for the nearest prime power. Here $z\le A_0\le T^{1/4}$ and $1/\log z\le A_0$, so the remainder is $O(T^{1/4}\log^2T)$. Applying RH and dividing by $\sqrt zN(T)$ gives remainder $O(T^{-3/4}\log T)$ per mode. Unique factorization confines resonance to the individual prime axes; the main term on axis $j$ is $-T(\log p_j)p_j^{-|k_j|/2}/(2\pi N(T))$. Absolute summation over $O(H^d)$ remainders and the geometric axial series gives

$$
O\bigl(H^dT^{-3/4}\log T+1/\log T\bigr)=O(1/\log T).
$$

Use Appendix G's normalized squared Fejér kernel $k_n=F_n^2/\int F_n^2$, $n=\lfloor H/2\rfloor$, and its $d$-fold product. Its Fourier coefficients have absolute value at most one and support in the frequency box. Hence $f_T=\mu_T*k_n^{\otimes d}$ satisfies $\|f_T-1\|_\infty=O(1/\log T)$. The one-dimensional bounds $k_n(t)\le Cn(1+n|t|)^{-4}$, $k_n(t)\ge cn$ for $|t|\le1/n$, and first moment $O(1/n)$ apply in every coordinate. They give $W_1(\mu_T,h_d)=O(1/\log T)$. The mean of $\cos u_j$ along a fixed prime axis is $-(\log p_j)/(\sqrt{p_j}\log T)+o(1/\log T)$, supplying the matching lower bound.

We also need bounded displacement. The kernel lower bound near zero and $f_T\le2$ bound the mass of every box of side $1/n$ by $C/n^d$. Summing over such boxes bounds the product-kernel convolution tail outside $\|\cdot\|_\infty>M/n$ by

$$
C\sum_{\max|j_k|>M-2}\prod_{k=1}^d(1+|j_k|)^{-4}\le CM^{-3}.
$$

Choose fixed $M$ so that $CM^{-3}\le1/4$. Before normalization the truncated convolution lies between $1/4$ and $2$, since $1/2\le f_T\le2$. The mass of the truncated kernel is bounded below by its mass on the cube of radius $1/n$. Normalize this truncated kernel. This couples $(U,V)$ with $U\sim\mu_T$, $V\sim\nu_T$, $c h_d\le\nu_T\le C h_d$, and $\|U-V\|_\infty\le\rho_T$. Lift the coupling under the hypotheses by $r_y(U)$ or $1$. The bounds $r_y\in[1-a,1+a]$ make the resulting marked law at $V$ comparable above and below to the corresponding Haar law.

Put $W_m(U,Y)=\sum_{j=1}^m\log r_{Y_j}(X(U_j))$. For the grids defined in the chapter, actual test disagreement still requires $|W_m(U,Y)|\le C_am\delta$. Jitter changes the log score by at most $C_am\rho_T$, so this event has probability at most $C_a^m m(\delta+\rho_T)$. The excess-risk integrand remains at most $C_a^m m\delta$. Summing with the same binomial exponential moments proves the finite-height upper bound $C_{a,\Lambda}(\delta^2+\rho_T\delta)$.

For the lower bound let $\eta_T$ be the actual second mark's inverse likelihood ratio law under $H_1$. The reciprocal map is Lipschitz; domination of the lifted laws and the positive Haar density give, for every subinterval $B\subset I$,

$$
\eta_T(B)\ge c_a(|B|-C_a\rho_T)_+.
$$

Indeed, shrink both endpoints by $C_a\rho_T$. An inverse ratio at $V$ in that smaller interval forces the inverse ratio at $U$ into $B$. Put $\Phi_T(r)=\int|r-t|\,d\eta_T(t)$. For $r,b\in I$ and any supporting slope $d_b\in\partial\Phi_T(b)$, every absolute-value Bregman remainder is nonnegative. Knots in the middle half between $r$ and $b$ contribute at least $|r-b|/2$, giving

$$
\Phi_T(r)-\Phi_T(b)-(r-b)d_b
\ge c_a|r-b|^2-C_a\rho_T^2.
$$

This includes atoms: at $t=b$ choose the corresponding slope in $[-1,1]$, leaving a nonnegative remainder. Take each label's actual $H_0$ cell mean and integrate, cancelling the linear terms. The errors are weighted by cell masses totaling at most one, with no factor $L\rho_T^2$. Before the address use the same $K$ identity. Choose a smaller central box $P'\Subset P$; $X(V)\in P'$ forces $X(U)\in P$ for large $T$. For any center set $\mathcal B$,

$$
\operatorname{dist}(X(U),\mathcal B)^2
\ge\tfrac12\operatorname{dist}(X(V),\mathcal B)^2-C_a\rho_T^2.
$$

The domination $\nu_T\ge c h_d$ and the box-covering lower bound give $c_aL^{-2/d}-C_a\rho_T^2$. After the address fix a positive-mass $y$ and a positive-length interval $I'$ strictly inside the refinement interval. If $Y=y$ and $r_y(X(V))\in I'$, the Lipschitz bound puts $r_y(X(U))$ in the refinement interval for large $T$. Apply the scalar squared-distance bound and the positive Haar ratio density on $I'$, obtaining $c_aL^{-2}-C_a\rho_T^2$. This proves the actual two-mark bound; multiply by the actual $\Pr(J_T=2)$.

Finally, convergence of a fixed encoder does not alone establish convergence of optimal risks. For a phase coupling transport any source encoder to $\overline Q(\ell\mid V)=\mathbb E[Q(\ell\mid U)\mid V]$, separately for each $y$ after the address. This preserves the pre-address constraint. The $H_0$ output laws agree, while the $H_1$ one-mark total-variation error is at most $C_a\mathbb E\|U-V\|$. Full observations can be commonly augmented to $(U,V,Y)$ with the same estimate. Independent tensorization and averaging the count bound each optimal-risk error by $C_a\lambda_T W_1(\mu_T,h_d)$, uniformly in $L$; reverse transport and take infima for both inequalities. The count total variation from $\operatorname{Pois}(\lambda)$ is at most $K_Tp_T^2+|\lambda_T-\lambda|$, changing each risk by at most half this amount. Thus the actual optimal values converge for fixed $L$. Also $\Pr(J_T=2)\to e^{-\lambda}\lambda^2/2>0$; taking $\rho_TL^{q_o/2}$ sufficiently small gives the stated joint ranges.
