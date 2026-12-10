# Unlabelled gap recovery through interval voids {#ou-zeta-unlabelled-void-recovery}

Use the [exact unlabelled ordinate experiment](appendix-g-paired-reciprocity-spectral-bands.md#ou-zeta-joint-gap-unlabelled-estimator) at fixed sufficiently narrow positive bandwidth $\epsilon$, with independent uniform scales $x\in[a,b]$ and normalized resolvent weights. Put $D=T\log T/(2\pi)$, $\ell=T^{-1/2}$ and $\rho_T(h)=1+\log(h/(2\pi))/\log T$. Allow unknown finite occurrence spectra with repetitions on the enlarged positive compact of the experiment. Assume a common cumulative count discrepancy $O(\log T)$ from $D\rho_T(h)\,dh$, maximum consecutive scaled ordinate gap $O(1/T)$ including target successors, and a common bound $M$ on the second gap moment of the cell-normalized joint target $\mu_T$. The target has uniform $x$ and conditional unit-mean gaps, with cell size comparable to $\ell$, as in the [finite-height transfer](appendix-g-arc-body-reflection-quotient.md#ou-zeta-finite-height-gap-transfer).

With $N$ independent exact unlabelled samples, uniform consistency in expected joint $W_1$ follows if
$$
 \log_+(D/N)=o(\sqrt{\log D}),\qquad \log_+(v)=\max(0,\log v).
$$
For instance $N=D\exp(- (\log D)^\alpha)$ suffices for every fixed $0<\alpha<1/2$. The theorem admits arbitrarily small positive gaps and repeated occurrences. Its counting and moment inputs include the actual finite-height zero-occurrence target under the frozen classical RH theorem. The exact sample access is as specified above.

## Poisson thinning and empty-interval tests

Use the known per-occurrence marginal $q_T(h)$ of the prior unlabelled theorem. Integration by parts on each band interval now replaces its $O(1)$ normalization error by $O(\log T)$, giving actual normalization $D C_\rho(x)+O(\log T)$, where $C_\rho(x)\asymp\sqrt\epsilon$. Integrating the known weights in $x$ gives the actual per-occurrence marginal $p_T(h)=q_T(h)(1+O(\log T/(D\sqrt\epsilon)))$. On the target interval and a sufficiently small fixed neighborhood, $q_T(h)\ge c/D$ for known $c>0$: one of the two band components intersects the scale interval in a length comparable to $\sqrt\epsilon$, by fixed narrow bandwidth and the margin condition of the preceding theorem. These estimates also hold for occurrences sharing the same coordinate.

Draw $P\sim\operatorname{Pois}(N/2)$ independently and use the first $P$ observations, returning a fixed unit-gap law if $P>N$. The latter event has probability $O(e^{-c_1N})$ by a Poisson Chernoff bound. In the coupling with an unlimited sequence, the $P$ observations form a Poisson point measure. Keep each sample in the target neighborhood with probability $\lambda/((N/2)q_T(h))$, where $\lambda=\min(1,cN/(2D))$, and discard samples elsewhere. The probability is at most one. For an interval in the neighborhood the thinned count $Y$ is Poisson with mean $u=0$ on a void and otherwise $\lambda m/2\le u\le2\lambda m$ for large $T$, where $m$ is the true count including multiplicities. Counts on disjoint intervals are independent.

Let $H_T(h)=D\int_{h_{\rm left}}^h\rho_T(z)\,dz$ be the count clock and write $z=H_T(h)$. For each fixed $s>0$, intervals $(z,z+s]$ starting in the target lie in the neighborhood for large $T$. The count discrepancy bounds their counts by $B_T=\lceil C_s\log D\rceil$, with a known common constant. Thus $u$ is either zero or belongs to $[a_0,U]$, where $a_0=\lambda/2$, $U=2\lambda B_T$. Put
$$
 P_k(u)=\frac{T_k((2u-U-a_0)/(U-a_0))}{T_k(-(U+a_0)/(U-a_0))}=\sum_{j=0}^k c_j u^j,
$$
with $T_k$ the first-kind Chebyshev polynomial. One has $P_k(0)=1$. Since the absolute denominator is $\cosh(k\operatorname{arcosh}(1+2/(4B_T-1)))\ge\tfrac12e^{c_2 k/\sqrt{B_T}}$, the polynomial is bounded on $[a_0,U]$ by $2e^{-c_2 k/\sqrt{B_T}}$. Define $f_k(j)=j!c_j$ for $0\le j\le k$ and zero otherwise. For a Poisson count, $\mathbb E f_k(Y)=e^{-u}P_k(u)$. The expectation is one at a void and has magnitude at most $2e^{-c_2k/\sqrt{B_T}}$ on every nonvoid interval, throughout its allowed continuum of means.

For complex $|u|=U$, the affine argument of $T_k$ has modulus at most $(3U+a_0)/(U-a_0)\le5$. The recurrence for $T_k$ bounds it by $12^k$ there. The denominator has magnitude at least one, so Cauchy's estimate gives $|c_j|\le12^k U^{-j}$ and
$$
 \|f_k\|_\infty\le12^k\max(1,k/U)^k.
$$
Write $L_D=\log D$ and $b_D=1+\log(1/\lambda)+\log(2+L_D)=o(\sqrt{L_D})$. Choose $k=\lfloor\sqrt{L_D}\sqrt{\sqrt{L_D}/b_D}\rfloor$ with minimum one. Then $k/\sqrt{B_T}\to\infty$ and $k(1+\log_+(k/U))=o(L_D)$, since $k\le L_D$ for large $D$ and the logarithm is $O(b_D)$. Thus the bias tends uniformly to zero and $\|f_k\|_\infty=D^{o(1)}$.

## Void integrals and the gap law

For bounded Lipschitz $\phi$ on $[a,b]$ and fixed $s\ge0$, define $L_{\phi,s}(\mu)=\int\phi(x)(g-s)_+\,\mu(dx,dg)$. The case $s=0$ is known from the conditional unit mean. For positive $s$, set
$$
 V_T(\phi,s)=\frac1{b-a}\int_{\sqrt a}^{\sqrt b}2h\phi(h^2)\mathbf1_{\{(H_T(h),H_T(h)+s]\text{ empty}\}}\,dh.
$$
Replace the void indicator by $f_k$ of the corresponding thinned sample count to obtain $\widehat V_T$. This random integral is measurable since the finite observed multiset defines a measurable step count function. In clock coordinates its weight is bounded by $C\|\phi\|_\infty/D$ on a region of length $O(D)$. The uniform polynomial estimate bounds the bias by $C\|\phi\|_\infty e^{-c k/\sqrt{B_T}}$. Counts of intervals with starting clocks more than $s$ apart are independent. For overlapping intervals the covariance is bounded by $4\|f_k\|_\infty^2$. Fubini gives
$$
 \operatorname{Var}(\widehat V_T)\le C_{\phi,s}\|f_k\|_\infty^2/D=D^{-1+o(1)}.
$$
Thus the estimate converges in mean absolute error uniformly to the true void integral on the unlimited-sequence Poisson coupling.

We compare the integral to $L_{\phi,s}(\mu_T)$. At most two partial boundary cells have scale mass $O(\ell)$, and their void and conditional stop-loss averages are bounded by one. On a full cell $A$ let $H_A=D\int_A\rho_T$, $w_A=|A^2|/(b-a)$ and $x_A$ be its squared midpoint. The clock integration weight differs from $\phi(x_A)w_A/H_A$ by $O_\phi(\ell/D)$, giving total error $O_\phi(\ell)$. The void length in the cell is the sum of $(l_j-s)_+$ for consecutive clock gaps $l_j=H_T(h_{j+1})-H_T(h_j)$ starting in the cell, up to the portions of the gaps crossing the two boundaries. Their combined size is $O(\log T)$ by the maximum-gap bound. Repeated ordinates have zero clock gap and contribute zero length. Thus the error divided by $H_A\asymp D\ell$ is $O(\log T/(D\ell))$.

The count is $n_A=H_A+O(\log T)$. The cell mean of $D$-scaled ordinate gaps is $m_A=D(|A|+O(1/T))/n_A$ by telescoping, including multiplicities. The mean-value theorem and smoothness of $\rho_T$ show that $D(h_{j+1}-h_j)/m_A$ differs from $l_j$ by relative $O(\ell+\log T/(D\ell))$, including equality at zero gaps. Since the total clock gaps starting in the cell equal $H_A+O(\log T)$, their average absolute difference has this same order. Apply the Lipschitz map $(g-s)_+$, replace $H_A$ by $n_A$ and $\phi(x_A)$ by $\phi(x)$ within the cell using the bounded first means, then sum with weights $w_A$. It follows that $V_T(\phi,s)=L_{\phi,s}(\mu_T)+o(1)$ uniformly for each fixed test.

## Consistency including the zero-gap atom

The probabilities on $[a,b]\times[0,\infty)$ with uniform $x$ marginal, overall mean gap one and second gap moment at most $M$ form a $W_1$-compact set $\mathcal C$. This follows from tightness and uniform integrability of the gap coordinate, and lower semicontinuity of the second moment. The targets lie in this set. Take a countable family $L_j=L_{\phi_j,s_j}$ with $s_j$ rational nonnegative and $\phi_j$ from a countable dense Lipschitz family (all pairs). Each is continuous on $\mathcal C$ by its at-most-linear growth. They separate laws: continuity in $s$ extends equality to all $s\ge0$, and the right derivative in $s$ of $L_{\phi,s}$ equals $-\int\phi(x)\mathbf1_{g>s}\,d\mu$. This determines the joint measures of positive tails, including $s=0$. The known $x$ marginal then determines the mass at zero gaps.

The metric $d_{\mathcal C}(\mu,\nu)=\sum_{j\ge1}2^{-j}\min(1,|L_j(\mu)-L_j(\nu)|)$ induces the $W_1$ topology on this compact set by continuity and separation. Choose a deterministic finite $1/T$-net in $W_1$ and minimize the finite weighted sum of these truncated discrepancies to the estimates of the first $\lfloor T\rfloor$ functionals, with fixed ties. For functionals whose fixed-$s$ interval bound or neighborhood is not yet available use an arbitrary fixed statistic. For each fixed index the mean truncated discrepancy tends uniformly to zero. The weighted tail beyond any fixed index is bounded by its geometric weight. The finite net approximation error also tends uniformly to zero by compactness and continuity, and the triangle inequality and minimization imply $\mathbb E d_{\mathcal C}(\widehat\mu,\mu_T)\to0$ uniformly. Uniform continuity of the inverse metric and bounded $W_1$ diameter upgrade this to the asserted expected $W_1$ consistency. Return the fixed unit-gap law on $P>N$; the unlimited coupling differs only on that exponentially small event with bounded loss. This concludes the sufficient sample-size theorem.
