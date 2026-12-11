# Fractional Trace Distance and Endpoint Depth {#sec-ou-gaussian-tail-fractional-distance}

Compare two states on the same unit window $I=[-1,1]$. The first is the trace-normalized power of the original probability window $P_A$. The second has physical half-width $A/\alpha$. Keep the unitary $U_A$ and normalization $X_A=(A/(2\pi))U_AP_AU_A^*$ from the [order-two state](appendix-h-gaussian-clock-readout.md#sec-ou-gaussian-tail-square-boundary). Remove the Gaussian cutoff at fixed $A$ before taking $A\to\infty$, with real $1<\alpha<2$ fixed. Put
$$
T=\operatorname{Tr}(X_A^\alpha),\qquad
W=\frac{A}{2\pi\alpha},\qquad
\rho_A=\frac{X_A^\alpha}{T},\qquad
\sigma_A=\frac{X_{A/\alpha}}{W}.
$$
The written proof gives
$$
\|\sigma_A-\rho_A\|_1\sim\frac{2\alpha c_\alpha}{\pi}\frac{\log A}{A},
\qquad
c_\alpha=\int_0^1\frac{1-s^{\alpha-1}}{1-s}\,ds.
$$
Choose any shrinking width $q_A$ with $\log(1/q_A)=o(\log A)$, for example $q_A=1/\log A$. The probability difference measured by the union of both endpoint strips is asymptotic to half the trace distance, which is also the leading total variation of the two spatial distributions. [Full written proof](https://github.com/the-omega-institute/trureturing-books/issues/9599#issuecomment-7579397118)

## The positive resolvent defect

::: {.theorem #thm-ou-complete-resolvent-remainder title="Compressed resolvent remainder on complete Hilbert spaces" lean="D5/S3/Quantum/Dynamics/ResolventCompression/CompleteResolventRemainder.compressed_resolvent_gram_remainder"}
Let \(F:\mathcal H\to\mathcal E\) be a bounded linear map between complete Hilbert spaces over the same real or complex scalar field, with \(FF^*=1\). Let \(S\) be bounded and self-adjoint on \(\mathcal H\), with \(S\ge a1\) for \(a>0\), and take \(u\ge0\). Define
\[
\begin{aligned}
Q&=1-F^*F,&R&=(S+u1)^{-1},&R_{\mathcal E}&=(FSF^*+u1)^{-1},\\
J&=QSF^*R_{\mathcal E},&D&=FRF^*-R_{\mathcal E}.
\end{aligned}
\]
Then \(D=J^*RJ\), \(0\le D\), and \(\|D\|\le\|QSF^*\|^2/(a+u)^3\).
:::

For the probability window take \(F\) to be restriction to the unit window. Its adjoint extends by zero, so \(F^*F=P\). Set \(S=K_A+t1\), \(a=t>0\), and \(u=0\). Since \(QF^*=0\), only \(K_A\) appears in the crossing factor. The exterior block \(R_{QQ}(t)\) belongs to the full-line inverse.

Let $K_A$ be the whole-line angular Fourier multiplier with symbol $a_A(s)=\mathbf1_{\{s\ge0\}}e^{-2s/A}$. Write $P$ for the spatial window projection and $Q=I-P$. On the retained space, $B=PK_AP=X_A$ and $PK_A^\alpha P=X_{A/\alpha}$. Put $C=QK_AP$ and $R_B(t)=(B+tI)^{-1}$. Let $R_{QQ}(t)$ denote the exterior block of the whole-line resolvent $(K_A+tI)^{-1}$. The resolvent remainder has the factorization
$$
P(K_A+tI)^{-1}P-R_B(t)=R_B(t)C^*R_{QQ}(t)C R_B(t).
$$
Both operators on the left act on the retained space. Integrate this positive remainder against $t^\alpha\sin(\pi(\alpha-1))\,dt/\pi$ to obtain $E_\alpha=X_{A/\alpha}-X_A^\alpha$. The scalar power integral gives the identity because the constant and linear terms cancel under compression.

## Measuring the two strips

Choose a cutoff $\chi$ that retains the region at distance at least $q_A$ from the endpoints. The square of the Hilbert–Schmidt norm of $C\chi$ grows at most as $\log(1/q_A)$. The commutator $[B,\chi]$ has a kernel containing $\chi(u)-\chi(v)$. It can be nonzero only when one variable lies in the strips. The Lipschitz bound cancels the kernel singularity on the diagonal, so the commutator's Hilbert–Schmidt norm stays bounded. Moving $\chi$ past $R_B(t)$ lets these two estimates bound the integral for $t\ge\varepsilon$. For $0<t<\varepsilon$, compare with the trace of the positive defect at any fixed order $1<\beta<\alpha$ and gain a factor $\varepsilon^{\alpha-\beta}$. The [fixed-order trace expansion](appendix-h-gaussian-clock-readout.md#sec-ou-gaussian-tail-renyi) gives $\operatorname{Tr}(E_\alpha)\sim c_\alpha\log A/(2\pi^2)$. The spatial mass of $\eta_A=E_\alpha/\operatorname{Tr}(E_\alpha)$ therefore concentrates equally at the two ends.

With $\delta_A=\operatorname{Tr}(E_\alpha)/W$, the identity $\sigma_A=(1-\delta_A)\rho_A+\delta_A\eta_A$ bounds the trace distance by $2\delta_A$. The spatial law of the comparison state is uniform. The two strips thus have probability tending to zero in $\sigma_A$ and to one in $\eta_A$. The probability difference between $\rho_A$ and $\sigma_A$ in the same projection is asymptotic to $\delta_A$, giving the matching lower bound.

## Logarithmic depth at the endpoints {#sec-ou-gaussian-tail-fractional-depth}

For the spatial readout \(u\) in the defect state \(\eta_A\), put \(d=1-|u|\) and \(U_A=\log(1/d)/\log A\). As \(A\to\infty\), the distribution function of \(U_A\) converges uniformly on the real line to that of the uniform law on \([0,1]\). Conjugate reflection \(f(u)\mapsto\overline{f(-u)}\) preserves the defect operator and divides the mass of each depth set equally between the two sides at every finite \(A\).

Let \(S_q=\{u:d\le q\}\) and let \(M_{S_q}\) be its multiplication projection. The uniform spatial law of the comparison state and the mixture identity give
\[
\frac{\operatorname{Tr}\bigl(M_{S_q}(\sigma_A-\rho_A)\bigr)}{\delta_A}
 =
1-\min\!\left(1,\frac{\log(1/q)}{\log A}\right)-q+o(1),
\qquad 0<q\le1 .
\]
The error is uniform in \(q\). With \(q=A^{-\theta}\) for \(0<\theta<1\), the two strips together capture a fraction \(1-\theta\) of the leading probability difference. A sequence of widths \(q_A\) captures the full leading difference exactly when \(q_A\to0\) and \(\log(1/q_A)=o(\log A)\).

Rescale the band at distance \(q\) to \(2q\) from one endpoint by \(q\). When \(q\to0\) and \(Aq\to\infty\), the multiplier tends to the projection onto positive frequencies and the spatial window tends to the half-line. A smooth cutoff controls the crossing kernel and its commutator, giving a limit for the localized squared Hilbert–Schmidt norm in the resolvent remainder at each fixed \(t>0\). Integrating over \(t\ge\varepsilon>0\) gives the same limiting mass for each band whose outer depth is twice its inner depth. Count the bands at fixed \(\varepsilon\), bound the omitted trace as \(\varepsilon\downarrow0\), and normalize with the total trace coefficient to obtain the uniform law. [Full written proof of the depth law](https://github.com/the-omega-institute/trureturing-books/issues/9599#issuecomment-7581606832)

## Derivative of the state difference at order one {#sec-ou-gaussian-tail-order-one-derivative}

On any fixed compact interval \(\mathcal I\subset(0,2)\), use a single continuous family of positive defects. Write \(K=K_A\), \(B=X_A\), and put
\[
G_r=\frac{PK^rP-B^r}{r-1}\quad(r\ne1),
\qquad
G_1=P(K\log K)P-B\log B.
\]
The power integrals on both sides and the logarithmic integral at \(r=1\) give \(G_r=k(r)\int_0^\infty t^r\Delta_A(t)\,dt\). Here \(\Delta_A(t)=P(K+tI)^{-1}P-(B+tI)^{-1}\) acts on the retained space, \(k(r)=\sin(\pi(r-1))/(\pi(r-1))\), and \(k(1)=1\). The normalized \(G_r\) still has a uniform logarithmic-depth limit, with error in the distribution function uniform in both order and depth.

Replace \(\alpha\) by \(r\) in the definitions of \(\rho_A,\sigma_A\) and write the states as \(\rho_r,\sigma_r\). At each fixed \(A\), the quotient \((\sigma_r-\rho_r)/(r-1)\) has the trace-norm limit
\[
D_1=\left.\frac{d}{dr}(\sigma_r-\rho_r)\right|_{r=1}
   =\frac{G_1-e_1\sigma_1}{A/(2\pi)},
\qquad e_1=\operatorname{Tr}(G_1).
\]
The states agree at \(r=1\). The derivative of their signed difference satisfies
\[
\frac12\|D_1\|_1\sim\frac{\pi}{6}\frac{\log A}{A}.
\]
The two endpoint strips of width \(1/\log A\) attain the leading value. The exact entropy identity is \(e_1/(A/(2\pi))=S_1(A)-\log(A/(2\pi))-1\). The same leading coefficient therefore appears in the correction to the von Neumann entropy. [Full written proof through order one](https://github.com/the-omega-institute/trureturing-books/issues/9599#issuecomment-7583089487)

## Approaching order \(2\) from either side {#sec-ou-gaussian-tail-order-two-bridge}

Set \(h=r-2\), write \(G_2=C^*C\) for the square defect, and put \(e_i=\operatorname{Tr}(G_i)\) for \(i=1,2\). The square defect is the trace-norm limit of \(t^3\Delta_A(t)\) as \(t\) grows. Extracting it from the integral gives a bound on both sides,
\[
  \|G_{2+h}-G_2\|_1\le |h|(2e_1+16e_2),
  \qquad |h|\le \tfrac12 .
\]
The positive integral at order one controls the small-\(t\) part. The bound \(\|t^3\Delta_A(t)-G_2\|_1\le 3e_2/t\) controls the large-\(t\) part. Both \(e_1\) and \(e_2\) are of order \(\log A\), so the normalized defects differ by \(O(|h|)\) in trace norm near order two. With the [square-defect depth law](appendix-h-gaussian-clock-readout.md#sec-ou-gaussian-tail-square-boundary), the logarithmic-depth distribution functions converge uniformly to the uniform law on every fixed range \([a,2]\) with \(0<a\le2\).

Along any \(r(A)\to2\), including approaches from above, the signed depth readout of \(G_r/e_r\) has the same limit. Let \(S_A\) be the union of the two endpoint strips of width \(1/\log A\). Then
\[
  \operatorname{Tr}\bigl(M_{S_A}(\sigma_r-\rho_r)\bigr)
  \sim \tfrac12\|\sigma_r-\rho_r\|_1
  \sim \frac{2}{\pi}\frac{\log A}{A}.
\]
The operators \(\rho_r,\sigma_r\) are states. For orders above two, the trace-norm comparison controls both the positive and negative parts of the defect. [Full written proof through order two](https://github.com/the-omega-institute/trureturing-books/issues/9599#issuecomment-7585828892)

## Fixed orders greater than two {#sec-ou-gaussian-tail-fixed-above-two}

Fix \(r>2\) and keep the common unit-window operators, states, and cutoff-first limit. Write \(E_r=PK_A^rP-B^r=(r-1)G_r\) and \(E_2=C^*C\). Define
\[
h_r(x)=\frac{1-x^{r-1}}{1-x},\qquad h_r(1)=r-1,\qquad
c_r=\int_0^1 h_r(s)\,ds .
\]
The written proof gives the positive operator approximation
\[
\left\|E_r-h_r(B)^{1/2}E_2h_r(B)^{1/2}\right\|_1=o(\log A).
\]
Consequently the trace of the negative part is \(o(\log A)\). The signed spatial measure of \(E_r\) divided by its trace still has a cumulative logarithmic-depth law converging uniformly to the uniform law on \([0,1]\). Conjugate reflection still divides the mass of each depth set equally between the two sides.

The union \(S_A\) of the endpoint strips of width \(1/\log A\) satisfies
\[
\operatorname{Tr}\bigl(M_{S_A}(\sigma_r-\rho_r)\bigr)
\sim \tfrac12\|\sigma_r-\rho_r\|_1
\sim\frac{r c_r}{\pi}\frac{\log A}{A}.
\]
For example, \(r=3\) gives \(c_3=3/2\) and leading coefficient \(9/(2\pi)\).

Two frozen Hilbert–Schmidt product estimates underlie the trace-norm bounds. On a common complete complex Hilbert space, the crossing maps can be treated as endomorphisms by extending them by zero.

::: {.theorem #thm-ou-gaussian-hs-product-class title="Hilbert–Schmidt products are trace class" lean="D5/S3/Quantum/Analysis/TraceClass/GeneralProduct.isTraceClass_mul_of_isHilbertSchmidt"}
If \(R,S\) are Hilbert–Schmidt operators on a complete complex Hilbert space, then \(RS\) is trace class.
:::

::: {.theorem #thm-ou-gaussian-hs-product-bound title="Trace-norm bound for a Hilbert–Schmidt product" lean="D5/S3/Quantum/Analysis/TraceClass/IdealNorm.traceNorm_mul_le_of_isHilbertSchmidt"}
Let \(R,S\) be Hilbert–Schmidt operators on a complete complex Hilbert space with \(RS\) trace class. For every Hilbert basis \((b_i)\),
\[
\|RS\|_1\le \left(\sum_i\|Rb_i\|^2\right)^{1/2}\left(\sum_i\|Sb_i\|^2\right)^{1/2}.
\]
:::

::: {.theorem #thm-ou-complete-trace-power-defect title="Trace-norm bound for the compressed power defect" lean="D5/S3/Quantum/Dynamics/PowerCompression/CompleteTracePowerDefect.compressed_power_defect_traceNorm_le"}
Let \(P\) be an orthogonal projection on a complete complex Hilbert space, \(S=S^*\) with \(\|S\|\le1\), and assume the crossing \(L=(1-P)SP\) is Hilbert–Schmidt. For every Hilbert basis \((b_i)\) and integer \(n\ge0\), the operator \(D_n\) is trace class and satisfies
\[
D_n=PS^nP-(PSP)^nP,\qquad
\|D_n\|_1\le\binom n2\sum_i\|L b_i\|^2.
\]
:::

At \(n=0\), the identity on the corner extends by zero to \(P\), giving zero defect. For positive powers the last \(P\) can be dropped. In the binomial series below take \(S=1-K_A\), so \(L=-C\) and \(PSP\) equals \(1-B\) on the window. Extending the compressed power defect by zero to the whole space preserves its trace norm, giving the same binomial coefficient bound for each integer-order term.

The crossing kernels \(C_n=QK_A^nP\) differ from \(C\) by a uniformly bounded Hilbert–Schmidt operator for each fixed integer \(n\). The compression recursion yields the trace-norm approximation for polynomial defects, and the binomial series extends it to each fixed real \(r>2\). Polynomial weights on the positive square defect allow the localized Hilbert–Schmidt limits of the crossing kernel and commutator to give the depth law by counting bands of twice the inner depth. The total square-defect trace uses the frozen squared-kernel integral in the [square-state result](appendix-h-gaussian-clock-readout.md#sec-ou-gaussian-tail-square-boundary). [Full written proof for fixed higher orders](https://github.com/the-omega-institute/trureturing-books/issues/9681#issuecomment-7589226377)

## Joint spectral-bin and endpoint-depth law {#sec-ou-gaussian-tail-spectral-depth}

Keep the fixed real order \(r>2\), and prepare the state \(H_r/\operatorname{Tr}(H_r)\), where \(H_r=h_r(B)^{1/2}E_2h_r(B)^{1/2}\) is the positive approximation above. Choose a fixed finite partition \((J_k)\) of \([0,1]\) into disjoint intervals and put \(F_k=\mathbf1_{J_k}(B)\). First measure the spectral bin with the Lüders instrument, which leaves the unnormalized state \(F_kH_rF_k/\operatorname{Tr}(H_r)\) for outcome \(k\). Next record the endpoint side \(\varepsilon\) and depth \(U_A\).

With \(S_{\varepsilon,t}=\{u:\operatorname{side}(u)=\varepsilon,\ U_A(u)\le t\}\) and \(F(t)=\min(1,\max(0,t))\), the written proof gives
\[
\frac{\operatorname{Tr}(M_{S_{\varepsilon,t}}F_kH_rF_k)}{\operatorname{Tr}H_r}
\longrightarrow \frac{F(t)}{2c_r}\int_{J_k}h_r(s)\,ds,
\]
uniformly in \(t\in\mathbb R\). The limiting spectral bin, side and logarithmic depth are independent. The bin weights come from the density \(h_r(s)/c_r\), and each side has probability \(1/2\). For \(r=3\), the lower and upper spectral halves carry limiting probabilities \(5/12\) and \(7/12\), respectively.

For a real polynomial \(p\), the one-side depth band at distance between \(q\) and \(2q\) from the endpoint, with \(q\to0\) and \(Aq\to\infty\), has limiting unnormalized mass \((\log 2)/(4\pi^2)\int_0^1p(s)^2\,ds\). To identify this coefficient, take the polynomial \(-s(1-s)p(s)^2\) in the fixed-polynomial compression trace formula. The same trace formula for arbitrary polynomial weights shows that the positive spectral measures \(J\mapsto\operatorname{Tr}(E_2\mathbf1_J(B))/\log A\) converge weakly to \(ds/(2\pi^2)\). Their limiting mass at interval boundaries is zero. Continuous cutoffs near those boundaries and the Hilbert–Schmidt product estimate extend the uniform depth limit to each sharp spectral bin.

The same joint limit holds for the signed pairing obtained with \(E_r/\operatorname{Tr}(E_r)\). For any bounded real function of the finite spectral bin, side and depth, of absolute value at most one, its corresponding sequential measurement operator is a contraction. The [frozen trace-pairing inequality](appendix-h-gaussian-airy-operator.md#thm-ou-gaussian-tail-airy-trace-pairing) bounds the discrepancy between the signed record and the prepared-state record by \(2\|E_r-H_r\|_1/\operatorname{Tr}(E_r)=o(1)\), uniformly over these functions. [Full written proof of the joint law](https://github.com/the-omega-institute/trureturing-books/issues/9721#issuecomment-7593310926)

## Full variation of the binned record {#sec-ou-gaussian-tail-depth-variation}

For the same fixed finite spectral partition, the preceding joint limit holds in full variation norm, defined by \(\|\nu\|_{\mathrm{var}}=\sup_{|f|\le1}|\int f\,d\nu|\) over bounded measurable real tests. Write \(\mathbb P_A\) for the record of the prepared positive proxy, and \(\mathbb S_A\) for the signed record of the normalized power defect. The limiting product record \(\Pi\) has sections
\[
\Pi(k,\varepsilon,V)=\frac{\int_{J_k}h_r(s)\,ds}{2c_r}\,|V\cap[0,1]|,
\]
where \(|\cdot|\) denotes Lebesgue measure. Then
\[
\|\mathbb P_A-\Pi\|_{\mathrm{var}}\to0,
\qquad \|\mathbb S_A-\Pi\|_{\mathrm{var}}\to0.
\]
In particular both limits control every bounded depth test, even if the test depends on \(A\).

In the rescaled half-line model, the local trace measure of the crossing operator weighted by a real polynomial \(p\) is invariant under positive dilations. Passing to the logarithm turns it into a translation-invariant locally finite measure. Its density in the inward coordinate \(x\) is
\[
\frac{1}{4\pi^2}\left(\int_0^1p(s)^2\,ds\right)\frac{dx}{x}.
\]
The whole localized crossing operator converges in Hilbert–Schmidt norm on each rescaled band. Its Gram operator therefore converges in trace norm, controlling all measurable subsets of the band. Summing these bounds over the interior depth bands, controlling the remaining tails by their total mass, and applying the spectral cutoff approximation proves the variation limit.

There is an exact obstruction to replacing the fixed bins by individual spectral values. The finite-width compressed operator is compact, so the exact spectral readout has countable support. Its continuous limiting spectral density assigns that support zero mass. The unbinned record and the continuous product measure have full variation distance \(2\) at every finite width where the normalized record is defined. The same value holds for the signed defect record because each individual eigenspace compression of the defect is positive by scalar spectral Jensen. [Full written proof](https://github.com/the-omega-institute/trureturing-books/issues/9735#issuecomment-7595197984)

## Reversing the two interval measurements {#sec-ou-gaussian-tail-reverse-depth}

Keep \(r>2\), the fixed finite spectral interval partition, and the positive state \(T=H_r/\operatorname{Tr}H_r\). Write \(F=\mathbf1_J(B)\) for a spectral bin and \(M=M_{\{\operatorname{side}=\varepsilon,\ U_A\in V\}}\) for a spatial side and depth interval \(V\). The two successive Lüders projections give branch operators \(MFTFM\) when the spectral bin is measured first and \(FMTMF\) when the spatial cell is measured first. Their trace weights have the same asymptotic value
\[
\frac{1}{2c_r}\left(\int_J h_r(s)\,ds\right)|V\cap[0,1]|+o(1).
\]
The error is uniform over both sides and all depth intervals, including intervals whose endpoints depend on \(A\). The two finite records therefore approach the same product law for a fixed number of depth intervals. With moving endpoints the product weights use the intervals at the current width.

Put \(X=C h_r(B)^{1/2}\), so \(H_r=X^*X\). The written proof obtains the weighted commutator estimate
\[
\|X[M,F]\|_2=o(\sqrt{\log A}).
\]
A smooth approximation to each cumulative depth cutoff has a uniformly bounded fractional Sobolev seminorm of order \(1/2\). The Cauchy kernel then controls its Hilbert–Schmidt commutator with \(B\). The discrepancy from the sharp cutoff is supported on a bounded number of depth bands and an interior region. The localized crossing estimates, polynomial approximation, and spectral boundary taper yield the displayed estimate uniformly in \(V\).

Using the Gram operators of \(XMF\) and \(XFM\), the trace-norm bound on Hilbert–Schmidt products strengthens the comparison to
\[
\|FMTMF-MFTFM\|_1=o(1).
\]
This also holds with \(T=E_r/\operatorname{Tr}E_r\) as a signed input. The branch operators retain their outcome weights. [Full written proof](https://github.com/the-omega-institute/trureturing-books/issues/9747#issuecomment-7596609215)

## Disturbance when the spectral outcome is discarded {#sec-ou-gaussian-tail-unread-spectral-pinching}

Partition \([0,1]\) into \(m_A\) disjoint intervals \(J_k\) and put \(F_k=\mathbf1_{J_k}(B)\). Measuring the spectral interval and discarding the outcome acts on an operator by \(\Pi_A(X)=\sum_k F_k X F_k\). This map preserves the trace, contracts the trace norm, and preserves the spectral marginal of \(B\) exactly.

::: {.theorem #thm-ou-complete-finite-pinching title="Trace norms of finite orthogonal pinching" lean="D5/S3/Quantum/Analysis/TraceClass/FinitePinching.norm_sum_compress_eq_and_le"}
Let \(X\) be any trace-class operator on a complete complex Hilbert space and \((F_k)\) a finite family of pairwise orthogonal self-adjoint projections. Each compressed block and the finite sum are trace class, and
\[
\left\|\sum_{k}F_k X F_k\right\|_1
=\sum_k\|F_k X F_k\|_1\le\|X\|_1.
\]
:::

The theorem allows incomplete and empty projection families. For the spectral partition here, the projections sum to the identity, so cyclicity of the trace also gives trace preservation.

Write \(T_2=E_2/\operatorname{Tr}E_2\), \(\nu_A(J)=\operatorname{Tr}(T_2\mathbf1_J(B))\), and define
\[
d_A=\sup_{0\le s\le1}|\nu_A([0,s])-s|,\qquad
\epsilon_A=\|[B,T_2]\|_1.
\]
The preceding spectral-measure limit gives \(d_A\to0\), and the Hilbert–Schmidt estimate for the difference of crossing kernels gives \(\epsilon_A=O((\log A)^{-1/2})\). Let \(N_\delta\) be the union in \([0,1]\) of the closed \(\delta\)-neighborhoods of all interval endpoints and of \(0,1\). The written proof gives a constant \(M<\infty\) such that for every \(\delta>0\),
\[
\|\Pi_A(T_2)-T_2\|_1\le 4\sqrt{\nu_A(N_\delta)}+2M\epsilon_A/\delta.
\]
A positive probability average of \(e^{itB}T_2e^{-itB}\) with compact Fourier support removes matrix entries at spectral gaps exceeding \(\delta\), at a cost of at most \(M\epsilon_A/\delta\). Removing the spectral projections in all endpoint neighborhoods then leaves zero matrix entries between different bins. The Hilbert–Schmidt product estimate controls the trace-norm error from removing the neighborhoods.

Since \(\nu_A(N_\delta)\le\min\{1,2(2m_A+2)(\delta+d_A)\}\), the trace-norm disturbance tends to zero uniformly in the cut locations whenever \(m_A=o(\sqrt{\log A})\) and \(m_A d_A\to0\). In particular any bounded number of spectral intervals may move with \(A\). The positive proxy \(H_r/\operatorname{Tr}H_r\) inherits the result because \(h_r(B)^{1/2}\) commutes with every spectral projection. The estimate \(\|E_r-H_r\|_1=o(\log A)\) and trace-norm contractivity transfer it to the signed operator \(E_r/\operatorname{Tr}E_r\) for fixed \(r>2\).

The original contrast of the two widths satisfies
\[
\|\Pi_A(\sigma_r-\rho_r)-(\sigma_r-\rho_r)\|_1=o(\log A/A),
\]
since \(\Pi_A\) fixes \(B^r\) exactly and \(\operatorname{Tr}(PK_A^rP)=A/(2\pi r)\). The leading coefficients of both the trace distance and the endpoint-strip measurement are consequently preserved.

There is an abstract obstruction to arbitrarily fine spectral partitions under the near-commutation and continuous limiting spectral measure hypotheses. Take \(2n\) equally spaced midpoint spectral values, and mix the equal superpositions of consecutive disjoint pairs of basis vectors with weights \(1/n\). The commutator trace norm is \(1/(2n)\) and the spectral cumulative error is \(1/(4n)\). Splitting each pair into two intervals gives trace-norm disturbance exactly \(1\). Along a dyadic sequence of refinements, a fixed partition into two Borel sets can also split the pairs. This example identifies the scope of the abstract hypotheses. [Full written proof](https://github.com/the-omega-institute/trureturing-books/issues/9785#issuecomment-7601891289)

## Sharp resolution threshold of spatial depth measurements {#sec-ou-gaussian-tail-sharp-spatial-pinching}

Fix a real order \(r\ge2\) and retain the cutoff-first convention. For a finite spatial interval partition \(\mathscr P\) of the unit window, define unread pinching by \(\Pi_{\mathscr P}(X)=\sum_{D\in\mathscr P}M_D X M_D\) and the disturbance by \(\mathcal D_{\mathscr P}(X)=\|X-\Pi_{\mathscr P}(X)\|_1\). Let \(k\) be the allowed number of interior cuts. Write
\[
Z_2=\frac{E_2}{\operatorname{Tr}E_2},\qquad Z_{H,r}=\frac{H_r}{\operatorname{Tr}H_r},\qquad Z_{E,r}=\frac{E_r}{\operatorname{Tr}E_r}.
\]
The written proof gives matching worst-case bounds. For each \(Z\in\{Z_2,Z_{H,r},Z_{E,r}\}\),
\[
\sup_{\mathscr P}\mathcal D_{\mathscr P}(Z)\asymp_r\min\{1,k/\log A\},\qquad k\ge1.
\]
With a common partition into at most \(m\ge2\) depth intervals on both sides, the same order holds with \(m\) in place of \(k\). The comparison constants are independent of the cut locations and their movement with \(A\). Thus the disturbance vanishes uniformly over these partitions exactly when the allowed number of depth intervals is \(o(\log A)\).

Expressing the separated rectangles of the crossing kernel as integrable rank-one Laplace integrals gives a uniform trace-norm bound for the off-diagonal blocks at a single spatial cut. Smooth multiplier commutators and localized binomial recursions extend this bound to the positive proxy and signed defect. Successive binary measurements accumulate the individual cut bounds by the trace-norm contraction in the [finite orthogonal pinching theorem](#thm-ou-complete-finite-pinching).


::: {.theorem #thm-ou-localized-trace-power-difference title="Trace-norm bound for localized power differences" lean="D5/S3/Quantum/Analysis/TraceClass/LocalizedPowerDifference.traceNorm_localized_power_difference_le"}
Let \(S,T\) be bounded contractions on a complete complex Hilbert space and \(W\) any bounded operator. Suppose \(D=(S-T)W\) and \(H=TW-WT\) are trace class. For each natural number \(n\), the operator \((S^n-T^n)W\) is trace class and satisfies
\[
\|(S^n-T^n)W\|_1\le n\|D\|_1+\binom n2\|S-T\|\,\|H\|_1.
\]
:::

Take \(S=1-K_A\), \(T=PSP+QSQ\), and \(W=\psi\), a smooth multiplier supported inside the window. The separated-rectangle and smooth-commutator estimates supply the two localized trace-class premises. Left multiplication by \(P\) and \(\|S-T\|\le2\) give the finite-power estimate in the spatial-cut proof.

The lower bound uses the actual half-line limit. Select dyadic depth bands within \([A^{-3/4},A^{-1/4}]\). The half-line defect compressed to a fixed band is a nonzero positive trace-class operator, so some cut in the band has a nonzero cross block. Rescale the corresponding pair of unit test vectors into each disjoint band. The uniform local limit allows their off-diagonal pairings to be added. Each selected cut contributes an unnormalized lower bound of constant order.

For the original two-width contrast \(\Xi_r=\sigma_r-\rho_r\), the sharp worst-case disturbance scale is
\[
\sup_{\mathscr P}\mathcal D_{\mathscr P}(\Xi_r)\asymp_r\frac{\log A}{A}\min\{1,k/\log A\}.
\]
Every finite measurable spatial partition preserves the expectation of every multiplication observable exactly, including the mass contrast in the endpoint strips. The leading strip contrast and trace-norm contractivity therefore give, uniformly over all such spatial partitions,
\[
\tfrac12\|\Pi_{\mathscr P}(\Xi_r)\|_1\sim\tfrac12\|\Xi_r\|_1\sim\frac{r c_r}{\pi}\frac{\log A}{A}.
\]
[Full written proof](https://github.com/the-omega-institute/trureturing-books/issues/9828#issuecomment-7607729896)

## Sharp spatial measurement threshold at fractional orders {#sec-ou-gaussian-tail-fractional-spatial-pinching}

For \(1<r\le2\) the defect \(E_r=PK_A^rP-B^r\) is positive and trace class. Write \(e_r=\operatorname{Tr}E_r\) and \(Z_r=E_r/e_r\). On each fixed compact order interval \(J=[1+\delta,2]\) with \(0<\delta\le1\), the written proof gives worst-case bounds uniform for \(r\in J\),
\[
\begin{aligned}
\sup_{\mathscr P}\mathcal D_{\mathscr P}(Z_r)&\asymp_J\min\{1,k/\log A\},\\
\sup_{\mathscr P}\mathcal D_{\mathscr P}(\Xi_r)&\asymp_J\frac{\log A}{A}\min\{1,k/\log A\}.
\end{aligned}
\]
The suprema range over interval partitions with at most \(k\ge1\) interior cuts. One partition attains both lower-bound scales for each \(A,r,k\). A common partition of both sides into at most \(m\ge2\) depth intervals has the same rates with \(m\) in place of \(k\). Uniform vanishing occurs exactly for budgets \(o(\log A)\).

::: {.theorem #thm-ou-truncated-localized-trace-power-difference title="Truncated-sum bound for localized power differences" lean="D5/S3/Quantum/Analysis/TraceClass/LocalizedPowerDifferenceTruncated.traceNorm_localized_power_difference_truncated_le"}
Let \(S,T\) be contractions on a complete complex Hilbert space and \(W\) a bounded operator. If \(D=(S-T)W\) and \(H=TW-WT\) are trace class, then \((S^n-T^n)W\) is trace class for every natural number \(n\), and
\[
\|(S^n-T^n)W\|_1
\le n\|D\|_1+\left(\sum_{i=0}^{n-1}\min\{2,i\|S-T\|\}\right)\|H\|_1.
\]
:::

For \(n\ge1\), the zeroth summand vanishes and each remaining summand is at most two, so the commutator coefficient is at most \(2(n-1)\). The binomial coefficients \(a_n(r)=(-1)^n\binom rn\) satisfy \(\sum_{n\ge1}n|a_n(r)|=2r\). Each spatial cut therefore has a constant trace-norm disturbance bound for the unnormalized defect, uniform in \(A\) and \(1<r\le2\). The nonzero positive trace-class band compression of the actual half-line limit supplies a cross-cut pairing. A finite family of test vectors covers the compact order interval, and the pairings across disjoint dyadic bands give the matching lower bounds.

Every finite measurable spatial partition still preserves the spatial marginal exactly. The normalized depth law through order one and the trace-norm bridge at order two give
\[
\tfrac12\|\Pi_{\mathscr P}(\Xi_r)\|_1\sim\tfrac12\|\Xi_r\|_1\sim\frac{r c_r}{\pi}\frac{\log A}{A}.
\]
These relative equivalents hold uniformly for all \(1<r\le2\) and finite measurable spatial partitions, including orders approaching one with \(A\). The order derivative at one requires further trace-class control. The written proof gives an abstract diagonal counterexample. [Full written proof](https://github.com/the-omega-institute/trureturing-books/issues/9851#issuecomment-7610095595)

## Spatial measurement threshold through order one {#sec-ou-gaussian-tail-entropy-spatial-pinching}

Fix a compact order interval \(J\subset(0,2]\). Use the divided defect \(G_r=(PK_A^rP-B^r)/(r-1)\) with \(G_1=P(K_A\log K_A)P-B\log B\). Write \(g_r=\operatorname{Tr}G_r\), \(\eta_r=G_r/g_r\), and \(D_r=(G_r-g_r\sigma_r)/T_r\) for the divided two-width contrast, with its trace-norm derivative value at order one.

Let \(\Lambda=1+\log A\) for \(A>1\). Over interval partitions with at most \(k\ge1\) cuts, the written proof gives the worst-case rates, uniformly for \(r\in J\),
\[
\begin{aligned}
\sup_{\mathscr P}\mathcal D_{\mathscr P}(\eta_r)&\asymp_J\min\{1,k/\Lambda\},\\
\sup_{\mathscr P}\mathcal D_{\mathscr P}(D_r)&\asymp_J\frac{\Lambda}{A}\min\{1,k/\Lambda\}.
\end{aligned}
\]
One partition gives both lower bounds. A common partition with at most \(m\ge2\) depth intervals on each side has the same rates with \(m\) in place of \(k\). The wide-window threshold remains \(o(\log A)\).

The proof decomposes the smooth multiplier commutator into a weighted trace-class term and a Schatten \(p\) remainder. With \(0<p<\min(1,\inf J)\), the localized compressed resolvent has trace norm \(O(t^{-1-p})\) at small shifts and \(O(t^{-3})\) at large shifts. The divided resolvent integral handles order one and lower positive orders. Cross-cut tests from the half-line limit give the wide-window lower bounds. Continuity and a common cut give the bounds at bounded widths.

Every finite or countable measurable spatial partition preserves multiplication pairings exactly and preserves the leading half trace norm of \(D_r\). Its coefficient of \(\log A/A\) is \(r\mathcal J(F_r)/\pi\), where \(F_r(s)=(s^r-s)/(1-r)\), \(F_1(s)=-s\log s\), and \(\mathcal J(F)=\int_0^1 F(s)/(s(1-s))\,ds\). At order one the coefficient is \(\pi/6\). [Full written proof](https://github.com/the-omega-institute/trureturing-books/issues/9873#issuecomment-7612673925)
