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

::: {.theorem #thm-ou-right-localized-resolvent-trace-norm title="Trace-norm bound for the right-localized resolvent defect" lean="D5/S3/Quantum/Dynamics/ResolventCompression/LocalizedResolventTraceNorm.localized_resolvent_trace_norm"}
On a complex Hilbert space $\mathcal H$, let $K\ge0$ be bounded, $P=P^*=P^2$, $W=PWP$ be bounded, and $t>0$. All operators below act on $\mathcal H$, and $1$ is the identity on that space. Assume $J=(KW-WK)P$ is trace class and set

$$
R=(K+t1)^{-1},\qquad S=(PKP+t1)^{-1},\qquad D=P(R-S)P .
$$

Then $DW$ is trace class and

$$
DW=(SP-PR)JS,\qquad
\|DW\|_1\le \|PK(1-P)\|\,t^{-3}\,\|J\|_1 .
$$

:::

::: {.proof #pf-ou-right-localized-resolvent-trace-norm}
Write $T=K+t1$ and $T_P=PKP+t1$. From $W=PWP$ we obtain $J=TW-WT_P$ and $PTW=T_PW$. Since $S$ commutes with $P$, subtracting $PRJS=WS-PRW$ from $SPJS=WS-SW$ gives the mixed identity. Also $PT-T_PP=PK(1-P)$, so $SP-PR=S\,PK(1-P)R$. The trace ideal inequality and $\|S\|,\|R\|\le t^{-1}$ give the factor $t^{-3}$.
The full proof is checked by the Lean kernel.
:::

Take $K=K_A$, $P=M_I$, and $W=M_\phi$ for smooth $\phi$ supported in the window. The written commutator estimate splits $[K_A,M_\phi]$ into a weighted trace-class term and a Schatten $p$ remainder. Both terms have trace norm bounded independently of $A$, using $\|E\|_1\le\|E\|_p$ for the remainder when $0<p<1$. Right multiplication by $P$ preserves the bound, and $\|PK_A(1-P)\|\le1$. Thus [@thm-ou-right-localized-resolvent-trace-norm] gives the large-shift bound $O(t^{-3})$ for the right-localized product $DM_\phi$.

The written proof separately estimates $[D,M_\phi]$ and the small-shift behavior of $DM_\phi$. With $0<p<\min(1,\inf J)$, the small-shift trace-norm bounds are $O(t^{-1-p})$, so the divided resolvent integral handles order one and lower positive orders. Cross-cut tests from the half-line limit give the wide-window lower bounds. Continuity and a common cut give the bounds at bounded widths.

Every finite or countable measurable spatial partition preserves multiplication pairings exactly and preserves the leading half trace norm of \(D_r\). Its coefficient of \(\log A/A\) is \(r\mathcal J(F_r)/\pi\), where \(F_r(s)=(s^r-s)/(1-r)\), \(F_1(s)=-s\log s\), and \(\mathcal J(F)=\int_0^1 F(s)/(s(1-s))\,ds\). At order one the coefficient is \(\pi/6\). [Full written proof](https://github.com/the-omega-institute/trureturing-books/issues/9873#issuecomment-7612673925)

## The critical logarithmic-depth lattice at order two {#sec-ou-gaussian-tail-critical-depth-lattice}

On either side of the window, halving the distance to the endpoint adds $\log 2$ to the logarithmic depth. With fixed depth spacing $\ell$, successive cuts approach the endpoint by the factor $e^{-\ell}$. The two sides together have about $2\log A/\ell$ cuts, the critical scale from the preceding section. Discarding the measurement outcome erases the operator blocks between distinct cells. We compute the trace norm of those blocks taken together.

At fixed physical half-width $A$ and center, first take the Gaussian cutoff limit and use the single, full-weight positive Cauchy covariance after carrier removal. Its kernel on $L^2([-A,A],dx/(2A))$ is $(1-i(x-y)/2)^{-1}$. On the unit window $I=[-1,1]$, take $P=M_I$, $Q=1-P$, and $a=2/A$. Use the unitary Fourier transform with phase $e^{-iu\xi}$ and prefactor $(2\pi)^{-1/2}$. The whole-line operator $K_A$ has multiplier $\mathbf1_{\xi>0}e^{-a\xi}$ and convolution kernel $[2\pi(a-iw)]^{-1}$. Write $B=PK_AP$ and $C=QK_AP$ for the retained and crossing blocks. The unitary $U_A f(u)=f(Au)/\sqrt2$ transports the covariance to $(2\pi/A)B$. On the unit window set

$$
\begin{aligned}
X_2&=PK_A^2P=PK_{A/2}P,& W_2&=\operatorname{Tr}X_2,& T_2&=\operatorname{Tr}B^2,\\
G_2&=X_2-B^2=C^*C,& g_2&=\operatorname{Tr}G_2,& \eta_2&=G_2/g_2,\\
\sigma_2&=X_2/W_2,& \rho_2&=B^2/T_2,& D_2&=\sigma_2-\rho_2 .
\end{aligned}
$$

Here $D_2$ is also the divided two-width contrast used above, since $2-1=1$.

::: {.theorem #thm-ou-order-two-critical-depth-disturbance title="Order-two disturbance at fixed logarithmic-depth spacing" status="written-proof" proof="pf-ou-order-two-critical-depth-disturbance" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.2.3, Order-two disturbance at fixed logarithmic-depth spacing" request="https://github.com/the-omega-institute/trureturing-requests/issues/1974"}
In the model above, take $A>2$ and fix $\ell>0$ independently of $A$. Let $s=-\log(1-|u|)$, with natural logarithms. Use either floor convention

$$
n=\left\lfloor\frac{\log(A/2)}{\ell}\right\rfloor
\qquad\text{or}\qquad
n=\left\lfloor\frac{\log A}{\ell}\right\rfloor .
$$

On each side take the $n$ depth cells $j\ell\le s<(j+1)\ell$ ($0\le j<n$) and the tail cell $s\ge n\ell$. The center and endpoints are null sets. Define $\Pi_{A,\ell}(Y)=\sum_D M_DYM_D$, where $M_D$ is multiplication by the indicator of cell $D$.

Let $C_m$ on $L^2(0,\ell)$ have kernel $k(x-y-m\ell)$ for $m\in\mathbb Z$, where

$$
k(w)=\frac{w}{8\pi^2\sinh(w/2)},\qquad k(0)=\frac{1}{4\pi^2}.
$$

Define the off-diagonal operator-valued symbol and its normalized phase mean by

$$
L_\ell(\theta)=\sum_{m\ne0}e^{im\theta}C_m,\qquad
d_\ell=\frac{1}{\ell k(0)}\int_0^{2\pi}\|L_\ell(\theta)\|_1\,\frac{d\theta}{2\pi}.
$$

The series converges uniformly in trace norm, and $0<d_\ell<2$. For either floor convention, the full trace-norm disturbances as $A\to\infty$ satisfy

$$
\begin{aligned}
\|(1-\Pi_{A,\ell})\eta_2\|_1
&=d_\ell+O_\ell((\log A)^{-1/2}),\\
\|(1-\Pi_{A,\ell})D_2\|_1
&=\frac{\log A}{A}\left(\frac{2}{\pi}d_\ell+O_\ell((\log A)^{-1/2})\right).
\end{aligned}
$$

The leading half trace-norm coefficients on the same scales are $d_\ell/2$ and $d_\ell/\pi$, respectively. Taking $A\to\infty$ first to obtain $d_\ell$ and then varying the spacing gives $\lim_{\ell\downarrow0}d_\ell=2$ and $d_\ell=\Theta(1/\ell)$ as $\ell\to\infty$.
:::

::: {.proof #pf-ou-order-two-critical-depth-disturbance}
loning contributed the proof in this section.

The kernel of $K_AP$ is square integrable, so $X_2=(K_AP)^*(K_AP)$ and $B^2$ are trace class and their difference is the nonzero operator $C^*C$. Integration of the squared kernel of $K_AP$ in the Fourier representation gives $W_2=A/(4\pi)$. Multiplying the physical-window squared-kernel integral by $(A/(2\pi))^2$ gives

$$
T_2=\frac{A\arctan A-\tfrac12\log(1+A^2)}{2\pi^2},\qquad
g_2=W_2-T_2=\frac{\log A+1+O(A^{-2})}{2\pi^2}.
$$

Substituting $B^2=X_2-G_2$ gives $D_2=(g_2/T_2)(\eta_2-\sigma_2)$, with $g_2/T_2=(2/\pi)(\log A)/A\,(1+O((\log A)^{-1}))$. [Frozen squared-kernel integral](appendix-h-gaussian-clock-readout.md#thm-ou-gaussian-tail-kernel-square)

The pinching $\Pi_{A,\ell}$ is the composition of the $2n+1$ binary pinchings. Each cut removes a pair of adjoint blocks. Write $x,y\ge0$ for distances to the cut on opposite sides, $\alpha=4/A$, $\epsilon=\pm1$, and $\zeta=e^{i\epsilon\pi/4}$. The corresponding block of $X_2$ has kernel $[2\pi(\alpha-i\epsilon(x+y))]^{-1}$. It is the integral over $t>0$ of the rank-one kernel $(\zeta/2\pi)e^{-\zeta\alpha t}e^{-\bar\zeta xt}e^{-\bar\zeta yt}$. Both distance intervals have length at most $2$, so the integrand has trace norm at most $(2\pi)^{-1}e^{-\alpha t/\sqrt2}\min(2,1/(\sqrt2 t))$, whose integral is $O(1+\log A)$. Trace-norm contractivity of orthogonal pinching lets us sum the cut bounds. Dividing by $W_2$ gives $\|(1-\Pi_{A,\ell})\sigma_2\|_1=O_\ell((\log A)^2/A)$. [Frozen finite orthogonal pinching bound](#thm-ou-complete-finite-pinching)

Set $b=e^{-n\ell}$. Both floors give $n\ell=\log A+O_\ell(1)$ and $1/2\le b/a<e^\ell$. Measured from each endpoint, the inward and outward distances are $x\in(0,2)$ and $z>0$. The crossing kernels are $[2\pi(a\pm i(x+z))]^{-1}$. Replace them by their $a=0$ versions on $b<x<1$ and by zero elsewhere, giving the pair of model crossings $\widetilde C$. On $x<b$, $x>1$, and $b<x<1$, the squared Hilbert–Schmidt errors (omitting $(2\pi)^{-2}$) are bounded by $\pi b/(2a)$, $\log 2$, and $a^2/(6b^2)$, respectively. For the third bound, the difference of the reciprocals has modulus at most $a/(x+z)^2$. Each model crossing has squared Hilbert–Schmidt norm $(2\pi)^{-2}\int_b^1 dx/x=n\ell k(0)$. Apply the Hilbert–Schmidt product bound to $(C-\widetilde C)^*C+\widetilde C^*(C-\widetilde C)$ to get

$$
\|G_2-\widetilde C^*\widetilde C\|_1=O_\ell(\sqrt{\log A}).
$$

The rectangular maps can be placed in off-diagonal blocks of the appropriate Hilbert space direct sum to apply the product bound. Applying $1-\Pi_{A,\ell}$ at most doubles the error, which thus accounts for the tail cells and the blocks between sides. [Frozen trace-class product membership](#thm-ou-gaussian-hs-product-class) · [Frozen product norm bound](#thm-ou-gaussian-hs-product-bound)

The changes of variables $x=e^{-s}$ and $z=e^{-t}$ give the unitary Jacobian factors $e^{-s/2}$ and $e^{-t/2}$. Up to a constant phase, the model crossing kernel becomes $h(t-s)=1/[4\pi\cosh((t-s)/2)]$ on $0<s<n\ell$, $t\in\mathbb R$. With $q=e^w$, the convolution multiplier of $h$ is $(2\pi)^{-1}\int_0^\infty q^{-1/2-i\xi}/(1+q)\,dq=1/(2\cosh(\pi\xi))$. The Gram convolution multiplier is therefore $g(\xi)=1/(4\cosh^2(\pi\xi))$. Lean verifies the [Fourier multiplier of the continuous Hankel kernel](lean:D5/S3/Quantum/Analysis/Hankel/CarlemanFourier.continuousKernel_fourier). Returning to the positive distance coordinates gives the Gram kernel by direct integration,

$$
\frac{\sqrt{xy}}{4\pi^2}\int_0^\infty\frac{dz}{(x+z)(y+z)}
=\frac{\sqrt{xy}}{4\pi^2}\frac{\log y-\log x}{y-x}
=k(s-t),\qquad x=e^{-s},\quad y=e^{-t}.
$$

Continuous extension gives the diagonal value. The two input supports are orthogonal, as are the two exterior output spaces. The model Gram operator thus consists of two orthogonal copies of convolution by $k$ compressed to $(0,n\ell)$, with zero on the tail cells. Each copy has trace $n\ell k(0)$.

Write $I_j=(j\ell,(j+1)\ell)$. The coefficient $C_m$ is the integral over $t$ of rank-one operators with vectors $h(t-x)$ and $h(t-y-m\ell)$. By exponential decay of $h$, each vector has $L^2(0,\ell)$ norm at most a constant times $e^{-\operatorname{dist}(t,I_j)/2}$ for the corresponding cell index $j$. On the gap between the cells, the two distances add to $\gamma=(|m|-1)\ell$. Moving out from either facing edge, their sum grows at least as fast as the distance traveled. Integrating the two exponential tails gives $\|C_m\|_1\le c(\gamma+6)e^{-\gamma/2}$ for $m\ne0$, with absolute $c$. The single-cell Gram operator $C_0$ is positive and has trace $\ell k(0)$. Thus $\sum_m(1+|m|)\|C_m\|_1<\infty$, which also gives uniform trace-norm convergence of $L_\ell$.

The $(i,j)$ block of one copy after removing its diagonal cells is $C_{j-i}$ for $i\ne j$. The resulting operator is $T_n^{\rm off}=\sum_{m\ne0}S_m\otimes C_m$, where $(S_m f)_i=f_{i+m}$, with zero outside the index range. Replace $S_m$ by the cyclic shift $V_m$ modulo $n$. The difference has $\min(n,|m|)$ nonzero singular values, all equal to one. The trace-norm error from this replacement is therefore at most $\sum_{m\ne0}|m|\|C_m\|_1=O_\ell(1)$. The finite Fourier transform splits the cyclic operator into the blocks $L_\ell(2\pi p/n)$ for $0\le p<n$, each acting on the full cell space. The norm function has Lipschitz constant at most $\sum_m|m|\|C_m\|_1$, so the sum of the sampled norms differs from $n$ times the phase mean by $O_\ell(1)$. This gives $\|T_n^{\rm off}\|_1=n\ell k(0)d_\ell+O_\ell(1)$.

The strictly positive kernel of $C_1$ makes the first Fourier coefficient of $L_\ell$ nonzero, so $d_\ell>0$. Put $F_\theta=C_0+L_\ell(\theta)$. It is diagonal in the complete twisted Fourier basis $\ell^{-1/2}e^{i\omega_j x}$, where $\omega_j=(\theta+2\pi j)/\ell$ and $j\in\mathbb Z$. Replacing the integration variable in cell $m$ by $y+m\ell$ absorbs the phase $e^{im\theta}$ into the plane wave. The translated cells tile the line, giving eigenvalues $g(\omega_j)>0$. Thus $F_\theta$ is positive and injective. Taking traces termwise and averaging gives $\int_0^{2\pi}\operatorname{Tr}F_\theta\,d\theta/(2\pi)=\operatorname{Tr}C_0=\ell k(0)$. For the positive spectral projection $J$ of $F_\theta-C_0$, the positive and negative parts give

$$
\|F_\theta-C_0\|_1
=\operatorname{Tr}F_\theta+\operatorname{Tr}C_0
 -2\operatorname{Tr}((1-J)F_\theta)-2\operatorname{Tr}(JC_0).
$$

If $1-J\ne0$, positivity and injectivity of $F_\theta$ make the first subtracted trace strictly positive. If $J=1$, the second is strictly positive. Averaging gives $d_\ell<2$. The two model copies contribute $2n\ell k(0)d_\ell$ together, with error $O_\ell(\sqrt{\log A})$ in the physical Gram disturbance. Since $2n\ell k(0)=(\log A)/(2\pi^2)+O_\ell(1)$, division by $g_2$ proves the first asymptotic. For $D_2$, the reverse triangle inequality bounds the reference state's effect on the full trace norm, after multiplication by $g_2/T_2$, by $O_\ell((\log A)^3/A^2)$. Inserting the trace ratio proves the second asymptotic.

Put $t_\ell=\ell k(0)$. The triangle inequalities bound $\operatorname{Tr}F_\theta+t_\ell-\|F_\theta-C_0\|_1$ between zero and $2\min(\operatorname{Tr}F_\theta,t_\ell)$. Set $\delta=\sqrt{\ell}$ and use $2t_\ell$ on the phase arc within $\delta$ of $2\pi\mathbb Z$. Off the arc, unfold the integral using the frequencies $\omega_j$ and divide by $t_\ell$ to obtain

$$
0\le 2-d_\ell
\le \frac{2\delta}{\pi}+\frac{1}{\pi k(0)}\int_{|\xi|\ge\delta/\ell}g(\xi)\,d\xi
\longrightarrow0\qquad(\ell\downarrow0).
$$

For $\ell\ge1$, the exponential block estimate gives an absolute upper bound on $\sum_{m\ne0}\|C_m\|_1$. Test $C_1$ with the unit indicators of $[\ell-1,\ell]$ on output and $[0,1]$ on input. Then $\|C_1\|_1\ge\min_{[-2,0]}k>0$. The phase mean of the symbol norm bounds the norm of its first Fourier coefficient, so the mean has a positive lower bound independent of $\ell$. Division by $t_\ell$ gives $\Theta(1/\ell)$ at large spacing.
:::

The coefficient applies to the cutoff-first single-carrier covariance at order two and the specified equally spaced depth cells. The frozen declarations supply the squared-kernel integral, finite orthogonal pinching, and Hilbert–Schmidt product bounds. The homogeneous comparison, the Fourier limit on the cells, and the spacing bounds belong to the written proof.

As the cells narrow, the single-cell compression approaches a rank-one operator in the constant direction. The crossing of its weight with that of the central twisted Fourier mode sets the scale of the logarithmic term in the trace-norm deficit.

::: {.theorem #thm-ou-order-two-small-spacing-expansion title="Small-spacing expansion of the order-two logarithmic-depth lattice coefficient" status="written-proof" proof="pf-ou-order-two-small-spacing-expansion" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.2.3, Small-spacing expansion of the order-two logarithmic-depth lattice coefficient" request="https://github.com/the-omega-institute/trureturing-requests/issues/1983"}
Use the full-weight single-carrier Cauchy model of [@thm-ou-order-two-critical-depth-disturbance]. First take the Gaussian cutoff limit at fixed physical half-width $A$ and fixed window center. Then, for each fixed depth spacing $\ell>0$, send $A$ to infinity to obtain the full trace-norm coefficient $d_\ell$. Use either depth-cell count $\lfloor\log(A/2)/\ell\rfloor$ or $\lfloor\log A/\ell\rfloor$, with one tail cell on each side. For either convention, with $L=\log(1/\ell)$, the subsequent limit $\ell\downarrow0$ gives

$$
\begin{aligned}
2-d_\ell
={}&\frac{\ell}{\pi^2}\bigl[L+\log(4\pi^2)+1\bigr]-\frac{\ell^2}{4\pi^4}\\
&-\frac{7\ell^3L^3}{144\pi^4}+\frac{\ell^3L^2\log L}{24\pi^4}+O(\ell^3L^2).
\end{aligned}
$$

All logarithms are natural, and the remainder has an absolute constant. In the physical window, the full and half trace-norm coefficients of the disturbance of $\eta_2$ are $d_\ell$ and $d_\ell/2$, respectively. For the disturbance of $D_2$ on the scale $(\log A)/A$, the corresponding coefficients are $(2/\pi)d_\ell$ and $d_\ell/\pi$.
:::

::: {.proof #pf-ou-order-two-small-spacing-expansion}
loning contributed this proof.

**Cell compression and the twisted Fourier basis.** Keep $C_m$, $F_\theta=C_0+L_\ell(\theta)$, and $t_\ell=\ell k(0)=\ell/(4\pi^2)$. The fixed-spacing proof gives $k(s)=(2\pi)^{-1}\int_{\mathbb R}g(\xi)e^{i\xi s}\,d\xi$ with $g(\xi)=1/(4\cosh^2(\pi\xi))$. Transport the operators to $L^2(0,1)$ by the unitary map $f\mapsto\sqrt{\ell}\,f(\ell\,\cdot)$ and retain their names. For a unit vector $u$, write $P_u$ for the orthogonal projection onto its span. For real $\beta$, write $P_\beta$ for the projection onto $u_\beta(x)=e^{i\beta x}$. In the original cell, substituting $y+m\ell$ for the integration coordinate in $C_m$ absorbs the phase into the plane wave, and the translated cells tile the line. The orthonormal basis $\{u_{\theta+2\pi j}:j\in\mathbb Z\}$ thus diagonalizes $F_\theta$.

$$
F_\theta=\sum_{j\in\mathbb Z}g\!\left(\frac{\theta+2\pi j}{\ell}\right)P_{\theta+2\pi j},
\qquad
C_0=\frac{\ell}{2\pi}\int_{\mathbb R}g(\xi)P_{\ell\xi}\,d\xi.
$$

The function $g$ is even and $0<g(\xi)\le e^{-2\pi|\xi|}$, so the diagonal series converges in trace norm. The second expression is a Bochner integral in the trace class. The rank-one norm formula gives $\|P_\beta-P_\gamma\|_1\le2\|u_\beta-u_\gamma\|_2$, so the integrand is continuous in trace norm and its norm is bounded by the integrable function $g$. Testing against two vectors and using Fourier inversion and Fubini's theorem gives the kernel $\ell k(\ell(x-y))$. In particular, $C_0\ge0$ and $\operatorname{Tr}C_0=t_\ell$.

Let $X$ be the bounded operator of multiplication by $x$. Differentiating $P_\beta=e^{i\beta X}P_0e^{-i\beta X}$ in trace norm gives first derivative $i[X,P_0]$ at zero and second derivative $-e^{i\beta X}[X,[X,P_0]]e^{-i\beta X}$. The trace-class ideal inequality bounds the trace norm of the second derivative by $4\|X\|^2\|P_0\|_1\le4$. Taylor's formula bounds the remainder by $2\beta^2$, and evenness of $g$ cancels the linear term. Hence

$$
\varepsilon=\|C_0-t_\ell P_0\|_1
\le\frac{\ell^3}{\pi}\int_{\mathbb R}\xi^2g(\xi)\,d\xi=\frac{\ell^3}{24\pi^2}.
$$

Expanding $k(s)=s/(8\pi^2\sinh(s/2))$ at zero gives $k''(0)=-1/(48\pi^2)$. The exponential decay of $g$ permits two differentiations under the Fourier integral, so $\int_{\mathbb R}\xi^2g(\xi)\,d\xi=-2\pi k''(0)$.

**Higher modes and cell replacement.** Write $\langle h\rangle=(2\pi)^{-1}\int_{-\pi}^{\pi}h(\theta)\,d\theta$ for the phase mean, and set $\lambda=g(\theta/\ell)$ and $R_\theta=F_\theta-\lambda P_\theta\ge0$. The half-open intervals $[-\pi+2\pi j,\pi+2\pi j)$ tile the line. Removing $j=0$ leaves the complement of the central interval. Taking traces term by term and setting $\xi=(\theta+2\pi j)/\ell$ gives

$$
\langle\operatorname{Tr}F_\theta\rangle=\frac{\ell}{2\pi}\int_{\mathbb R}g(\xi)\,d\xi=t_\ell,
\qquad
\langle\operatorname{Tr}R_\theta\rangle=\frac{\ell}{2\pi}\int_{|\xi|\ge\pi/\ell}g(\xi)\,d\xi.
$$

For positive trace-class operators $B,D$, set $G(B,D)=\operatorname{Tr}B+\operatorname{Tr}D-\|B-D\|_1$. The triangle and reverse triangle inequalities give $0\le G(B,D)\le2\min(\operatorname{Tr}B,\operatorname{Tr}D)$. The fixed-spacing formula is then $2-d_\ell=t_\ell^{-1}\langle G(F_\theta,C_0)\rangle$. Removing $R_\theta$ decreases $G$ by at most $2\operatorname{Tr}R_\theta$, since the change in the trace equals $\|R_\theta\|_1$. The normalized error is at most $2[1-\tanh(\pi^2/\ell)]$, using $\int_{|\xi|\ge b}g(\xi)\,d\xi=(1-\tanh(\pi b))/(2\pi)$.

The equal traces of $C_0$ and $t_\ell P_0$ and the reverse triangle inequality bound the error of replacement in $G(\lambda P_\theta,\cdot)$ by $\varepsilon$. Both gaps lie in $[0,2\min(\lambda,t_\ell)]$, giving the pointwise error bound $\min(\varepsilon,2\lambda)$. For sufficiently small $\ell$, split the integral in $\xi=\theta/\ell$ at $|\xi|=2L/\pi$. Use $\varepsilon$ on the inner interval and $2g(\xi)$ on the outer intervals, extending the latter to infinity. The normalized error is at most

$$
\frac{\ell}{2\pi t_\ell}\left(\frac{4L}{\pi}\varepsilon+2\int_{|\xi|\ge 2L/\pi}g(\xi)\,d\xi\right)
\le\frac{\ell^3L}{3\pi^2}+\frac{4\ell^4}{1+\ell^4}.
$$

**Weighted projections and the crossing.** For unit vectors $u,v$ in a complex Hilbert space and nonnegative weights $a,b$, put $q=1-|\langle v,u\rangle|^2$. Then

$$
\|aP_u-bP_v\|_1=\sqrt{(a-b)^2+4abq}.
$$

If $q>0$, write $u=\alpha v+\sqrt q\,w$ with $\alpha=\langle v,u\rangle$, the inner product linear in its second argument, and $v,w$ orthonormal. The matrix in this basis has diagonal entries $a|\alpha|^2-b,\,aq$ and off-diagonal entries $a\alpha\sqrt q$ and its conjugate. Its trace is $a-b$ and its determinant is $-abq$. Its two eigenvalues have opposite signs or at least one is zero, so their absolute values sum to the square root of the discriminant. The operator vanishes on the orthogonal complement. If $q=0$, the operator is $(a-b)P_v$, which gives the same formula. For the classical determinant calculation for two pure states, see C. W. Helstrom (1971), [*Quantum Detection Theory*, NASA-CR-121784, chap. 2, sec. 2, p. 28](https://ntrs.nasa.gov/api/citations/19710027625/downloads/19710027625.pdf#page=28).

Set $x=|\theta|/\ell$ and $\mu(x)=g(x)/t_\ell$. The overlap of the cell plane waves gives $q(x)=1-\operatorname{sinc}^2(\ell x/2)$, where $\operatorname{sinc} z=\sin(z)/z$ and $\operatorname{sinc}0=1$. Aligning the projections gives a gap of $2\min(g(x),t_\ell)$. Its excess over $G(\lambda P_\theta,t_\ell P_0)$ is $t_\ell E(x)$, where

$$
E=\sqrt{(\mu-1)^2+4\mu q}-|\mu-1|,\qquad
E^2+2aE=4\mu q,\qquad a=|\mu-1|.
$$

Thus $0\le E\le2\sqrt{\mu q}$ and $E\le2\mu q/a$ when $a>0$. Let $\rho$ be the positive root of $g(\rho)=t_\ell$. For small $\ell$, strict decrease on the positive half-line gives a unique root, and

$$
\rho=\frac{1}{\pi}\operatorname{arcosh}\frac{1}{2\sqrt{t_\ell}}
=\frac{L}{2\pi}+O(1),\qquad
\tanh(\pi\rho)=\sqrt{1-4t_\ell}.
$$

Put $b=\pi/\ell$. Since $\rho<b$, extending the aligned scalar integral from $[-b,b]$ to the line adds exactly $\tau_\ell=(\ell/(\pi t_\ell))\int_{|\xi|\ge b}g(\xi)\,d\xi=2[1-\tanh(\pi^2/\ell)]$. Removing the higher modes also decreases the gap by a normalized amount in $[0,\tau_\ell]$. Combining the two signed changes with the cell replacement bound and evenness gives

$$
\begin{aligned}
2-d_\ell&=M-\frac{\ell}{\pi}\int_0^b E(x)\,dx+\mathcal R_\ell,\\
|\mathcal R_\ell|&\le\tau_\ell+\frac{\ell^3L}{3\pi^2}+\frac{4\ell^4}{1+\ell^4},\\
M&=\frac{\ell}{\pi t_\ell}\int_{\mathbb R}\min(g(\xi),t_\ell)\,d\xi
=\frac{2\ell}{\pi}\rho+\frac{\ell}{2\pi^2t_\ell}\bigl(1-\sqrt{1-4t_\ell}\bigr).
\end{aligned}
$$

The last equality follows by splitting the integral at $\pm\rho$. The factor $\ell/\pi$ in the phase mean accounts for both crossings.

Put $r=\ell\rho$, $h=(\log2)/(2\pi)$, and $c=1-e^{-\pi h}$. Take $\ell$ small enough that $\rho-h\ge1$, $\rho+h<b$, and $r<h$. Write $I_-,I_0,I_+$ for the integrals of $E$ over $[0,\rho-h]$, $[\rho-h,\rho+h]$, and $[\rho+h,b]$, respectively. The integral of $1-\cos(\ell x(u-v))$ over the unit square is $q(x)$. The second and fourth moments of $u-v$ are $1/6$ and $1/15$, so the cosine remainder bound and $|\sin z|\le |z|$ give

$$
0\le q(x)\le\min(1,\ell^2x^2/12),\qquad
|q(x)-\ell^2x^2/12|\le\ell^4x^4/360,\qquad
|q'(x)|\le\ell^2|x|/6.
$$

For $x\ge1$, $(\log g)'(x)=-2\pi\tanh(\pi x)\le-\pi$. Below the crossing strip, $\mu\ge e^{\pi h}$, so $\mu-1\ge c\mu$ and $E\le2q/c$. The identity $E^2+2aE=4\mu q$ gives

$$
|E-2q|\le\frac{2q+E^2/2}{\mu-1}\le\frac{2+2/c^2}{c}\frac{q}{\mu}.
$$

For $1\le x\le\rho-h$, $1/\mu(x)\le e^{-\pi(\rho-x)}$. On $[0,1]$, monotonicity gives $1/\mu(x)\le e^{-\pi(\rho-1)}$. Thus the integral of $1/\mu$ below the strip is at most $1+1/\pi$. Replacing $2q$ by $\ell^2x^2/6$ and extending the quadratic integral to $\rho$ gives

$$
\left|I_- -\frac{\ell^2\rho^3}{18}\right|
\le \left(\frac{(2+2/c^2)(1+1/\pi)}{12c}+\frac h6\right)r^2
+\frac{\ell^4\rho^5}{900}.
$$

The last term is $o(r^2)$ since $\ell^2\rho^3\to0$. In the upper tail, write $y=x-\rho\ge h$. Then $\mu\le e^{-\pi y}$, $1-\mu\ge c$, and $q(\rho+y)\le r^2(1+y)^2/12$. Hence

$$
0\le I_+\le\frac{r^2}{6c}\int_0^\infty e^{-\pi y}(1+y)^2\,dy
=\frac{r^2}{6c}\left(\frac1\pi+\frac2{\pi^2}+\frac2{\pi^3}\right).
$$

In the crossing strip, set $\delta=x-\rho$, $q_*=q(\rho)$, and $\kappa=2\pi\tanh(\pi\rho)$. The logarithmic derivative bounds give $1/2\le\mu\le2$ and $\pi/2\le|\mu'|\le4\pi$. Differentiating $\mu'=\mu(\log g)'$ gives $|\mu''|\le12\pi^2$. Consequently

$$
\frac{\pi}{2}|\delta|\le a\le4\pi|\delta|,\qquad
\bigl|a-\kappa|\delta|\bigr|\le6\pi^2\delta^2,\qquad \kappa\ge\pi.
$$

Here $x\le2\rho$, so $q\le r^2/3$. On $|\delta|<r$, $E\le2\sqrt{2/3}\,r$, and its integral is at most $4\sqrt{2/3}\,r^2$. On $r\le|\delta|\le h$, the quadratic identity and $E\le2\mu q/a$ give

$$
0\le\frac{2\mu q}{a}-E=\frac{E^2}{2a}
\le\frac{64}{9\pi^3}\frac{r^4}{|\delta|^3}.
$$

The integral of this error over both sides is at most $64r^2/(9\pi^3)$. We also have $|1/a-1/(\kappa|\delta|)|\le12$, $|q-q_*|\le(r^2/3)|\delta|$, and $q_*\le r^2/12$. Using $\mu q-q_*=\mu(q-q_*)+(\mu-1)q_*$ and then replacing the reciprocal yields

$$
\left|\frac{2\mu q}{a}-\frac{2q_*}{\kappa|\delta|}\right|
\le\left(\frac{10}{3}+\frac{8}{3\pi}\right)r^2.
$$

Integrating $1/|\delta|$ on both sides and combining the core and the two error bounds gives

$$
\left|I_0-\frac{4q_*}{\kappa}\log(h/r)\right|
\le\left(4\sqrt{\frac23}+\frac{64}{9\pi^3}
+2h\left(\frac{10}{3}+\frac{8}{3\pi}\right)\right)r^2.
$$

Since $q_*=r^2/12+O(r^4)$ and $\kappa=2\pi\sqrt{1-4t_\ell}$, this yields $I_0=(r^2/(6\pi))\log(1/r)+O(r^2)$. The fixed $\log h$ contributes $O(r^2)$, and replacing the coefficient costs $O((r^4+t_\ell r^2)\log(1/r))=O(r^2)$ because $r=O(\ell L)$ and $\log(1/r)\le L$.

Substituting $\rho=L/(2\pi)+O(1)$ and $\log(1/r)=L-\log L+O(1)$ into the sum of the three integrals gives

$$
\begin{aligned}
\frac{\ell}{\pi}\int_0^b E(x)\,dx
&=\frac{\ell^3\rho^3}{18\pi}
+\frac{\ell^3\rho^2}{6\pi^2}\log(1/r)+O(\ell^3\rho^2)\\
&=\frac{\ell^3L^3}{144\pi^4}
+\frac{\ell^3}{24\pi^4}(L^3-L^2\log L)
+O(\ell^3L^2).
\end{aligned}
$$

The identity $\cosh(\pi\rho)=1/(2\sqrt{t_\ell})$ gives

$$
\begin{aligned}
2\pi\rho&=\log(1/t_\ell)+2\log\frac{1+\sqrt{1-4t_\ell}}{2}
=\log(1/t_\ell)-2t_\ell+O(t_\ell^2),\\
\frac{1-\sqrt{1-4t_\ell}}{2t_\ell}&=1+t_\ell+O(t_\ell^2).
\end{aligned}
$$

Thus $M=(\ell/\pi^2)[\log(1/t_\ell)+1-t_\ell+O(t_\ell^2)]$. Substituting $t_\ell=\ell/(4\pi^2)$ and subtracting the phase-averaged correction from $M$ gives the stated coefficients and the $O(\ell^3L^2)$ remainder. The bound $\tau_\ell\le4e^{-2\pi^2/\ell}$ gives $\mathcal R_\ell=O(\ell^3L)$. All estimate constants are absolute.

In the physical window, the identity $D_2=(g_2/T_2)(\eta_2-\sigma_2)$ has trace ratio $g_2/T_2\sim(2/\pi)(\log A)/A$ at fixed $\ell$, and the disturbance of the reference state $\sigma_2$ tends to zero. For both floor conventions the fixed-spacing theorem thus gives the full trace-norm coefficients $d_\ell$ and $(2/\pi)d_\ell$. Dividing each by two gives the half trace-norm coefficients. The expansion applies to the coefficients obtained in these width limits.
:::

Using these coefficients when the spacing shrinks with the window width requires an estimate uniform in $\ell$. The error in the crossing kernel is concentrated near two depths, the center of the window and the end of the last complete cell. Slicing the exterior by depth bounds the trace-norm error of the Gram operator before normalization by an absolute constant.

::: {.lemma #lem-ou-localized-cross-gram-series title="Trace-norm convergence of a localized mixed Gram series" lean="D5/S3/Quantum/Analysis/TraceClass/LocalizedCrossGram.hasSum_localized_cross_gram"}
Fix a Hilbert basis $(b_i)$ of a complete complex Hilbert space $\mathcal H$, and let $R,S$ be bounded linear operators on $\mathcal H$. Let $(Q_j)_{j\in I}$ be a family of bounded linear operators indexed by a countable set $I$, with each $Q_j$ self-adjoint and idempotent. For each $x\in\mathcal H$, assume that $\sum_{j\in I}Q_jx$ converges unconditionally in norm to $x$.

Assume each $Q_jR$ and $Q_jS$ is Hilbert–Schmidt and the numbers $c_j=\|Q_jR\|_2\|Q_jS\|_2$ are summable, where $\|U\|_2^2=\sum_i\|Ub_i\|^2$. Then there is a family $(L_j)_{j\in I}$ of trace-class operators with underlying bounded operators $(Q_jR)^*(Q_jS)$. The operator $R^*S$ is trace class, and $\sum_{j\in I}L_j$ converges unconditionally in trace norm to $R^*S$. For every finite subset $F\subseteq I$,

$$
\left\|R^*S-\sum_{j\in F}L_j\right\|_1\le\sum_{j\in I\setminus F}c_j.
$$
:::

::: {.theorem #thm-ou-order-two-uniform-width-small-spacing title="Uniform finite-width comparison at order two for small spacing" status="written-proof" proof="pf-ou-order-two-uniform-width-small-spacing" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.2.3, Uniform finite-width comparison at order two for small spacing" request="https://github.com/the-omega-institute/trureturing-requests/issues/1987"}
First take the Gaussian cutoff limit at each fixed physical half-width $A$ and center. Use the single, full-weight positive Cauchy covariance after carrier removal and the lattice and symbol of [@thm-ou-order-two-critical-depth-disturbance]. Suppose $A\ge 2e^2$, $H=\log A$, and $0<\ell\le1$. Take $n=\lfloor\log(A/2)/\ell\rfloor$ or $n=\lfloor H/\ell\rfloor$. For the full trace-norm disturbance $\Delta_Y=\|(1-\Pi_{A,\ell})Y\|_1$, an absolute constant $c$ works for both floors in

$$
\begin{aligned}
|\Delta_{\eta_2}-d_\ell|&\le cH^{-1},\\
\left|\frac{A}{H}\Delta_{D_2}-\frac{2}{\pi}d_\ell\right|
&\le c\left[H^{-1}+\min\left(1,\frac{H^2}{A\ell}\right)\right].
\end{aligned}
$$

In the half trace-norm convention, the disturbances, comparison coefficients, and error bounds are halved.
:::

::: {.proof #pf-ou-order-two-uniform-width-small-spacing}
loning contributed this proof. Use the physical window operators above and write $T=n\ell$ and $b=e^{-T}$. Both floors give $T\ge1$, $|T-H|\le\log 2+1$, and $1/2\le b/a\le e$. All constants below are absolute.

**Slicing the crossing Gram operator.** Measured from either endpoint, the inward distance is $x=e^{-s}\in(0,2)$ and the outward distance is $z=e^{-u}>0$. Including the square-root Jacobians in the unitary coordinate changes gives the crossing kernel and its model

$$
c_\pm(u,s)=\frac{e^{-(u+s)/2}}{2\pi(a\pm i(e^{-s}+e^{-u}))},
\qquad \widetilde c_\pm(u,s)=\mp i h(u-s)\mathbf1_{(0,T)}(s),
\qquad h(w)=\frac1{4\pi\cosh(w/2)} .
$$

The plus sign is for the left endpoint. At either endpoint let $R=C_\pm-\widetilde C_\pm$. Write $w=e^{-s}+e^{-u}$. The modulus of the actual kernel relative to the homogeneous kernel is $w/\sqrt{a^2+w^2}$. On $0<s<T$, the modulus of their difference relative to the homogeneous kernel is $a/\sqrt{a^2+w^2}$. Since $w\asymp e^{-\min(s,u)}$ and $a\asymp e^{-T}$,

$$
|R(u,s)|\le c\,e^{-|s-u|/2}
\begin{cases}
1 & -\log 2<s<0,\\
e^{s-T} & 0<s<T,\\
\min(1,e^{T-\min(s,u)}) & T<s.
\end{cases}
$$

Square the bound and integrate over $s$. The first interval contributes at most $c e^{-|u|}$. On the second, $|s-u|+2(T-s)\ge |u-T|+T-s$ gives a bound of $c e^{-|u-T|}$. On the tail with $u\le T$, integrating $e^{u-s}$ gives $e^{u-T}$. For $v=u-T>0$, set $r=s-T$ and split at $r=v$. The two integrals, up to a constant, are $\int_0^v e^{-v-r}dr$ and $\int_v^\infty e^{-r-v}dr$, whose sum is at most $2e^{-v}$. The squared row integral is thus at most $c(e^{-|u|}+e^{-|u-T|})$.

Let $Q_j$ multiply by the indicator of the exterior depth interval $J_j=[j,j+1)$, and let $\|\cdot\|_2$ denote the Hilbert–Schmidt norm. The squared row integral gives

$$
\sum_{j\in\mathbb Z}\|Q_jR\|_2
\le c\sum_{j\in\mathbb Z}
\left(e^{-\operatorname{dist}(J_j,0)/2}+e^{-\operatorname{dist}(J_j,T)/2}\right)\le c,
\qquad \sup_j\|Q_j\widetilde C_\pm\|_2\le\|h\|_{L^2(\mathbb R)} .
$$

Translating by the integer part of either center leaves a geometric series on each side. Integrating the row bound also gives $\|R\|_2^2\le c$. The model operator has $\|\widetilde C_\pm\|_2^2=T\|h\|_{L^2(\mathbb R)}^2$, so both operators are bounded from the input space $\mathcal H=L^2((-\log 2,\infty))$ to the output space $\mathcal K=L^2(\mathbb R)$.

Extend the two operators to off-diagonal blocks on $\mathcal H\oplus\mathcal K$ by $(x,y)\mapsto(0,Rx)$ and $(x,y)\mapsto(0,\widetilde C_\pm x)$. Extend each output slice projection to $0\oplus Q_j$ and add the input projection $1_{\mathcal H}\oplus0$. Since the intervals $J_j$ partition the output axis, the finite sums of these self-adjoint idempotents, directed by inclusion, converge strongly to the identity on the direct sum. The added projection annihilates both extended operators, so its mixed term is zero. The extension preserves the Hilbert–Schmidt norms on the output slices, and the row estimates above show that these factors are Hilbert–Schmidt and their norm products are summable.

By [@lem-ou-localized-cross-gram-series], the mixed product equals the sum of the slice products in the input diagonal block. Restriction to $\mathcal H$ preserves the trace norms of those blocks. The Hilbert–Schmidt product inequality then gives the bound

$$
R^*\widetilde C_\pm=\sum_j(Q_jR)^*(Q_j\widetilde C_\pm),
\qquad
\sum_j\|(Q_jR)^*(Q_j\widetilde C_\pm)\|_1
\le\sum_j\|Q_jR\|_2\|Q_j\widetilde C_\pm\|_2\le c .
$$

The series converges absolutely in trace norm. The same lemma bounds the trace-norm error of each finite partial sum by the omitted terms in the scalar series of norm products.

The adjoint mixed term has the same bound, and $\|R^*R\|_1=\|R\|_2^2$. Adding these three terms bounds the Gram error at each endpoint. Pulling the Grams back to the common physical input and adding over the orthogonal exterior outputs gives $\|G_2-\widetilde C^*\widetilde C\|_1\le c$, where $\widetilde C$ is the pair of model crossings. The bound includes blocks across the center and blocks involving the tails. Finite pinching averages conjugations by the cell sign unitaries and contracts the trace norm. Hence $\Delta_{G_2}=\Delta_{\widetilde C^*\widetilde C}+O(1)$.

**Periodic comparison.** The Gram kernel of each model is $\int_{\mathbb R}h(u-s)h(u-t)\,du=k(s-t)$. In distance coordinates $x=e^{-s}$ and $y=e^{-t}$, integration gives $\sqrt{xy}(\log y-\log x)/(4\pi^2(y-x))$, with diagonal value $k(0)$. The model input supports on the two sides are orthogonal, so the model Gram is the direct sum of two copies of the convolution compression $K_T$ to $(0,T)$, extended by zero on the tails. The one-cell compression $C_0$ has trace $\ell\|h\|_{L^2(\mathbb R)}^2=\ell k(0)$.

The periodized operator $K_T^{\rm per}$ has kernel $\sum_{j\in\mathbb Z}k(x-y+jT)$. For $j\ge1$, the wrap is the compression of the half-line Hankel kernel $k(x+y+S)$, $S=(j-1)T$, composed with the input reflection $y\mapsto T-y$. The negative wrap is its adjoint. From $k(z)=(4\pi^2)^{-1}\sum_{q\ge0}z e^{-\alpha_q z}$ for $z>0$, with $\alpha_q=q+1/2$, take $v_q(x)=e^{-\alpha_q x}$ and $u_q(x)=xv_q(x)$. On the half-line the rank-one expansion is

$$
\frac1{4\pi^2}\sum_{q\ge0}e^{-\alpha_q S}
\bigl(u_q\otimes v_q+v_q\otimes u_q+S v_q\otimes v_q\bigr).
$$

Here $f\otimes p$ acts by $w\mapsto f\langle p,w\rangle$. From $\|v_q\|^2=(2\alpha_q)^{-1}$ and $\|u_q\|^2=2/(2\alpha_q)^3$, the $q$th term has trace norm at most $(4\pi^2)^{-1}e^{-\alpha_q S}[(\sqrt2\,\alpha_q^2)^{-1}+S/(2\alpha_q)]$. At $S=0$ the inverse-square sum converges. For $S>0$ there is exponential decay in $q$, and for $S\ge1$ the sum is bounded by $c(1+S)e^{-S/2}$. Testing on compact supports in the interior identifies the kernel by local uniform convergence. Compression and reflection do not increase the norm. Since $T\ge1$, summing over $S=(j-1)T$ gives $\|K_T^{\rm per}-K_T\|_1\le c$. The same estimate with $S=(|m|-1)\ell$ gives $\sum_m\|C_m\|_1<\infty$ for each fixed $\ell$.

Subtract the original cell diagonal $I_n\otimes C_0$ from both compressions. The periodized difference has $(i,j)$ block $\sum_{r\in\mathbb Z}C_{j-i+rn}-\mathbf1_{i=j}C_0$, so the diagonal wraps remain covered by the error bound. The vector $(n^{-1/2}e^{ij\theta_p})_{j=0}^{n-1}$, with $\theta_p=2\pi p/n$, gives the eigenvalue $e^{im\theta_p}$ for the cyclic shift $(V_m f)_i=f_{i+m\bmod n}$. The exact fibers are therefore $L_\ell(\theta_p)=F_{\theta_p}-C_0$, where $F_\theta=\sum_m e^{im\theta}C_m$. The trace norm of the periodized difference is $\sum_{p=0}^{n-1}\|L_\ell(\theta_p)\|_1$.

**Phase sampling.** Put $\beta_j=(\theta+2\pi j)/\ell$. For the orthonormal basis $\ell^{-1/2}e^{i\beta_j x}$, the identity $e^{im\theta}e^{i\beta_j y}=e^{i\beta_j(y+m\ell)}$ unfolds the cell integrals to the line. The convolution multiplier $g(\xi)=1/(4\cosh^2(\pi\xi))$ computed above gives the eigenvalues $g(\beta_j)$ of $F_\theta$. Thus $F_\theta\ge0$, and

$$
\int_0^{2\pi}\operatorname{Tr}F_\theta\,\frac{d\theta}{2\pi}
=\frac{\ell}{2\pi}\int_{\mathbb R}g(\xi)\,d\xi=\ell k(0),
\qquad d_\ell\le2 .
$$

Rescale the cell unitarily to $(0,1)$. Let $X$ be coordinate multiplication and $P_\gamma$ the rank-one projection onto the unit vector $e^{i\gamma x}$. Then $F_\theta=\sum_j g(\beta_j)P_{\theta+2\pi j}$. Since $P_{\theta+2\pi j}=e^{i\theta X}P_{2\pi j}e^{-i\theta X}$, the projection derivative is $i[X,P_{\theta+2\pi j}]$, of trace norm at most $2\|X\|$. Integrate the derivative bounds for finite sums and use the $\beta_j$ intervals to tile the frequency line. Exponential decay of $g$ gives trace-norm convergence at each point of a variation partition, so

$$
\operatorname{Var}_1(F)\le 2\|X\|\ell\int_{\mathbb R}g+\int_{\mathbb R}|g'|
=\ell/\pi+1/2 .
$$

The last integral uses evenness and monotonicity on the positive half-line. The [Lean proof of scalar variation](lean:D5/S3/Quantum/Analysis/Hankel/CarlemanSpectrumVariation.carlemanSpectrum_variation) verifies that the total variation of $g$ on the full frequency axis equals the integral of $|g'|$, with both equal to $1/2$. The [Lean estimate for the summed scalar changes](lean:D5/S3/Quantum/Analysis/Hankel/CarlemanPhaseVariation.carlemanSpectrum_phasePartitionVariation_le) bounds the sum of absolute differences between successive samples, summed over all integer modes, by $1/2$ on any nondecreasing finite phase partition with span at most one period. The bound is strict when the span is shorter than one period or $\ell=0$. The function $f(\theta)=\|F_\theta-C_0\|_1$ is periodic, and the reverse triangle inequality gives $\operatorname{Var}(f)\le\operatorname{Var}_1(F)$. On each interval $[\theta_p,\theta_{p+1}]$, with $\theta_n=2\pi$, the difference between the left sample and the interval mean is bounded by the variation on that interval. Hence

$$
\left|\sum_{p=0}^{n-1} f(\theta_p)-n\int_0^{2\pi}f(\theta)\,\frac{d\theta}{2\pi}\right|
\le \operatorname{Var}(f)\le c .
$$

Periodic comparison and sampling give $Tk(0)d_\ell+O(1)$ for the off-diagonal trace norm of one model copy. Including both copies and the physical Gram error gives $\Delta_{G_2}=2Tk(0)d_\ell+O(1)$.

**Normalization and the reference state.** Use the squared Fourier kernel of $K_AP$ and the triangular overlap weight for the distance difference $w$ in the unit window to obtain

$$
\begin{aligned}
W_2&=\frac{2}{2\pi}\int_0^\infty e^{-2a\xi}\,d\xi=\frac{A}{4\pi},\\
T_2&=\frac1{2\pi^2}\int_0^2\frac{2-w}{a^2+w^2}\,dw
=\frac{A\arctan A-\tfrac12\log(1+A^2)}{2\pi^2},\\
g_2&=\frac{A\arctan(1/A)+\tfrac12\log(1+A^2)}{2\pi^2}
=\frac{H+1+O(A^{-2})}{2\pi^2}.
\end{aligned}
$$

The squared integrals also give trace-class membership of the Grams. We have $g_2\ge H/(2\pi^2)$ and $T_2\gtrsim A$ by integrating on $0<w<a$, while $W_2$ bounds $T_2$ above. Since $T=H+O(1)$ and $d_\ell\le2$, dividing $\Delta_{G_2}$ by $g_2$ proves the first estimate. Also $T_2=W_2-g_2$ and $H/A=O(H^{-1})$ give $r_A=(A/H)(g_2/T_2)=2/\pi+O(H^{-1})$.

At a binary cut the distances $x,y$ to the cut run over intervals of length at most $2$. Take $\alpha=4/A$, $\epsilon=\pm1$, and $\zeta=e^{i\epsilon\pi/4}$. The crossing kernel $[2\pi(\alpha-i\epsilon(x+y))]^{-1}$ of $X_2$ has the rank-one integral representation

$$
\frac{\zeta}{2\pi}\int_0^\infty e^{-\zeta\alpha t}e^{-\bar\zeta xt}e^{-\bar\zeta yt}\,dt .
$$

The kernel in the integrand has trace norm at most $(2\pi)^{-1}e^{-\alpha t/\sqrt2}\min(2,1/(\sqrt2 t))$. Splitting the integral at $1$ and $1/\alpha$ gives $O(1+H)$, so the integral converges in trace norm and the scalar Laplace integral identifies the kernel. The adjoint corner has the same bound. The product of the $2n+1$ binary pinchings retains exactly the cell diagonal. Telescoping the product and using contractivity gives $\Delta_{\sigma_2}\le c(2n+1)(1+H)/A$. Positivity and unit trace also give $\Delta_{\sigma_2}\le2$. Using $n\le H/\ell$ yields $\Delta_{\sigma_2}\le c\min(1,H^2/(A\ell))$. The identity $D_2=(g_2/T_2)(\eta_2-\sigma_2)$ and the reverse triangle inequality give $|(A/H)\Delta_{D_2}-r_A\Delta_{\eta_2}|\le r_A\Delta_{\sigma_2}$. The defect estimate and the trace ratio now give the second bound.
:::

**Coefficients in the joint limit.** Let $A\to\infty$ and $\ell=\ell(A)\downarrow0$, with $L=\log(1/\ell)$. Write $p_\ell$ for the sum of the explicit $\ell L$, $\ell$, $\ell^2$, $\ell^3L^3$, and $\ell^3L^2\log L$ terms in the preceding proof, so $2-d_\ell=p_\ell+O(\ell^3L^2)$. See [@thm-ou-order-two-small-spacing-expansion]. The uniform width bounds give

$$
\begin{aligned}
2-\Delta_{\eta_2}&=p_\ell+O(\ell^3L^2+H^{-1}),\\
\frac4\pi-\frac AH\Delta_{D_2}
&=\frac2\pi p_\ell+O\!\left(\ell^3L^2+H^{-1}+\min(1,H^2/(A\ell))\right).
\end{aligned}
$$

For any listed term of scale $\varepsilon$, the condition $H\varepsilon\to\infty$ suffices to retain its coefficient and all preceding coefficients in both deficits. An eventual bound $H\ell^3L^2\ge c_0>0$ retains an absolute-order $O(\ell^3L^2)$ remainder in both, with constant $c(1+c_0^{-1})$ for the fixed lower bound $c_0$. Indeed, each term scale and the remainder scale are eventually bounded by a constant times $\sqrt\ell$. In each regime the corresponding scale times $H$ is bounded below, so $\ell\gtrsim H^{-2}$ along that path and the reference term is $O(H^4/A)=o(H^{-1})$. Under the remainder condition, $H^{-1}$ can be of the same order as $\ell^3L^2$. The half trace-norm deficits and their terms are halved.

The [ultrafine-spacing analysis](appendix-h-cauchy-ultrafine-contrast.md#sec-ou-order-two-ultrafine-contrast) resolves the separate regime $A\ell\to0$, where both normalized states contribute to the trace-norm disturbance.

At large spacing the calculation turns to the trace norm across the boundary between neighboring cells. The following self-adjoint dilation identity reduces a pair of adjoint crossing blocks to the trace norm of one block.

::: {.theorem #thm-ou-trace-class-dilation title="Trace norm of a self-adjoint dilation" lean="D5/S3/Quantum/Analysis/TraceClass/Dilation.traceClass_dilation"}
Let $H$ be a complete complex Hilbert space and $Y:H\to H$ a trace-class bounded linear operator. Its self-adjoint dilation $D(Y)$ (`dilation Y` in Lean) acts on the Hilbert direct sum $H\oplus H$ (`WithLp 2 (H × H)`) as the block operator

$$
D(Y)=\begin{pmatrix}0&Y^*\\Y&0\end{pmatrix}.
$$

Then $D(Y)$ is trace class and $\|D(Y)\|_1=2\|Y\|_1$.
:::

::: {.theorem #thm-ou-order-two-large-spacing-hankel title="The large-spacing Hankel coefficient at order two" status="written-proof" proof="pf-ou-order-two-large-spacing-hankel" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.2.3, The large-spacing Hankel coefficient at order two" request="https://github.com/the-omega-institute/trureturing-requests/issues/1976"}
Use the kernel $k$, the symbol $L_\ell(\theta)$ with phases $e^{im\theta}$, and the normalized phase mean $d_\ell$ from [@thm-ou-order-two-critical-depth-disturbance]. Let $H$ be the Hankel operator on $L^2(0,\infty)$ with kernel $k(x+y)$ relative to Lebesgue measure. Then $H$ is self-adjoint and trace class, with nonzero positive and negative parts. Its trace and trace norm satisfy

$$
\operatorname{Tr}H=\frac1{16}<\|H\|_1\le\frac1{8\sqrt2}.
$$

As $\ell\to\infty$, with absolute error constants,

$$
\begin{aligned}
\sup_\theta\big|\|L_\ell(\theta)\|_1-2\|H\|_1\big|
   &=O\big((1+\ell)e^{-\ell/4}\big),\\
\ell d_\ell&=K+O\big((1+\ell)e^{-\ell/4}\big),\qquad
K=8\pi^2\|H\|_1\in\left(\frac{\pi^2}{2},\frac{\pi^2}{\sqrt2}\right].
\end{aligned}
$$

In the cutoff-first, full-weight covariance model after carrier removal, use $\eta_2=G_2/g_2$ and $D_2=\sigma_2-\rho_2$. The order-two divided contrast has divisor $2-1=1$. Both floors $n=\lfloor\log(A/2)/\ell\rfloor$ and $n=\lfloor\log A/\ell\rfloor$ apply. Set $\delta_{\rm full}(Y)=\|(1-\Pi_{A,\ell})Y\|_1$ and $\delta_{\rm half}(Y)=\delta_{\rm full}(Y)/2$. The table gives each disturbance divided by its indicated scale. The limits agree when $A\to\infty$ first at each fixed $\ell>0$ and then $\ell\to\infty$, and when $A\to\infty$ with $\ell=\ell(A)\to\infty$ and $\ell=o(\sqrt{\log A})$.

| Operator | Scale | Full trace-norm coefficient | Half trace-norm coefficient |
| --- | --- | --- | --- |
| $\eta_2$ | $1/\ell$ | $K$ | $K/2$ |
| $D_2$ | $(\log A)/(A\ell)$ | $2K/\pi$ | $K/\pi$ |
:::

::: {.proof #pf-ou-order-two-large-spacing-hankel}
loning contributed this proof.

Lean verifies the [Hankel trace-norm bounds](lean:D5/S3/Quantum/Analysis/Hankel/LargeSpacingSymbol.originalOperator_traceNorm_bounds), the [uniform phase error at spacing at least one](lean:D5/S3/Quantum/Analysis/Hankel/LargeSpacingSymbol.finiteCellSymbol_uniform_Hankel_error), and the [normalized phase-average limit](lean:D5/S3/Quantum/Analysis/Hankel/LargeSpacingSymbol.normalizedCellDisturbance_large_spacing) for the cell model. It also verifies the [finite-section phase average estimate](lean:D5/S3/Quantum/Analysis/Hankel/FiniteSections/CyclicApproximation.finiteOffDiagonal_phaseMean_error) for a positive number of complete cells at spacing at least one.

**Trace and sign of the Hankel operator.** For $s>0$ the geometric expansion gives $k(s)=(4\pi^2)^{-1}\sum_{q\ge0}s e^{-\alpha_q s}$ with $\alpha_q=q+\tfrac12$. Put $f_\alpha(x)=e^{-\alpha x}$ and $g_\alpha(x)=xf_\alpha(x)$. Write $u\otimes v$ for the rank-one map $b\mapsto u\langle v,b\rangle$, with the inner product linear in the second argument. The operator series is

$$
H=\frac1{4\pi^2}\sum_{q\ge0}
(g_{\alpha_q}\otimes f_{\alpha_q}+f_{\alpha_q}\otimes g_{\alpha_q}).
$$

Integration gives $\|f_\alpha\|^2=1/(2\alpha)$, $\|g_\alpha\|^2=2/(2\alpha)^3$, and $\langle f_\alpha,g_\alpha\rangle=1/(2\alpha)^2$. Parseval for $x\mapsto x$ on $(-\pi,\pi)$, followed by keeping the odd terms, gives $\sum_{q\ge0}\alpha_q^{-2}=\pi^2/2$. The self-adjoint series thus converges absolutely in trace norm and gives

$$
\operatorname{Tr}H=\frac1{4\pi^2}\sum_q\frac1{2\alpha_q^2}=\frac1{16},\qquad
\|H\|_1\le\frac1{4\pi^2}\sum_q\frac1{\sqrt2\,\alpha_q^2}=\frac1{8\sqrt2}.
$$

The kernel series converges uniformly on compact rectangles in $(0,\infty)^2$, so pairing with compactly supported test vectors identifies the limit's kernel. Since $(\log k)''(s)=-s^{-2}+[4\sinh^2(s/2)]^{-1}<0$, distinct $u,v>0$ give $k(u+v)^2>k(2u)k(2v)$. Test with the indicators of two short intervals centered at $u,v$, each divided by its interval length. The matrix of pairings tends to $\big(k(u_i+u_j)\big)_{i,j=1}^2$ with $(u_1,u_2)=(u,v)$. Its determinant is negative, so sufficiently short intervals give a negative direction. The positive trace gives a positive direction as well. Thus for the negative part $H_-$ we have $\|H\|_1=\operatorname{Tr}H+2\operatorname{Tr}H_->\operatorname{Tr}H$.

Write $P_R=M_{(0,R)}$ and let $H_R$ be the compression to $(0,R)$. The difference between a rank-one term $u\otimes v$ and its compression is $(1-P_R)u\otimes v+P_Ru\otimes(1-P_R)v$. Translating the tails gives $\|(1-P_R)f_\alpha\|=e^{-\alpha R}\|f_\alpha\|$ and $\|(1-P_R)g_\alpha\|\le e^{-\alpha R}(\|g_\alpha\|+R\|f_\alpha\|)$. Consequently,

$$
\|H-P_RHP_R\|_1
\le \frac{e^{-R/2}}{4\pi^2}
\sum_{q\ge0}e^{-qR}\left(\frac{\sqrt2}{\alpha_q^2}+\frac R{\alpha_q}\right)
=O\big((1+R)e^{-R/2}\big)\qquad(R\ge\tfrac12).
$$

**Adjacent cells and their phases.** Let $h(w)=1/[4\pi\cosh(w/2)]$. For $x=e^{-s}$ and $y=e^{-s'}$ the substitution $z=e^{-t}$ gives

$$
\int_{\mathbb R}h(t-s)h(t-s')\,dt
=\frac{\sqrt{xy}}{4\pi^2}\int_0^\infty\frac{dz}{(x+z)(y+z)}
=k(s-s').
$$

Partial fractions give the last equality, with the integral equal to $1/x$ when $x=y$. Put $I_j=(j\ell,(j+1)\ell)$ and $v_j(t)(x)=h(t-x-j\ell)$ for $0<x<\ell$. Since $|h(w)|\le(2\pi)^{-1}e^{-|w|/2}$, we have $\|v_j(t)\|\le c e^{-\operatorname{dist}(t,I_j)/2}$ with $c=\sqrt2/(2\pi)$. The identity above yields the trace-norm integral $C_m=\int v_0(t)\otimes v_m(t)\,dt$. For $m\ne0$ put $d=(|m|-1)\ell$. The distances to the two cells sum to $d$ on the gap. After factoring out $e^{-d/2}$, the two cells contribute at most $2+2$ and the exterior rays at most $1+1$. Hence

$$
\|C_m\|_1\le c^2(d+6)e^{-d/2},\qquad
\sum_{|m|\ge2}\|C_m\|_1=O\big((1+\ell)e^{-\ell/2}\big)\quad(\ell\ge1).
$$

The second estimate follows by summing the geometric series. The first also gives $\sum_{m\ne0}(1+|m|)\|C_m\|_1<\infty$, bounded by an absolute constant for $\ell\ge1$. This gives uniform trace-norm convergence in phase.

Evenness gives $C_{-1}=C_1^*$. The kernel of $C_1$ is $k((\ell-x)+y)$, so $C_1=J_\ell H_\ell$ with $(J_\ell f)(x)=f(\ell-x)$. Set $R=\ell/2$ and replace $H_\ell$ by $H_R$ extended by zero. The total trace-norm error in the adjacent terms is at most $2\|H-P_RHP_R\|_1$. In the original coordinate on the first half and the reflected coordinate on the second half, the new sum is

$$
\begin{pmatrix}0&e^{-i\theta}H_R\\ e^{i\theta}H_R&0\end{pmatrix}.
$$

For the trace-class compression $H_R$ on $L^2(0,R)$, set $Y=e^{i\theta}H_R$. Self-adjointness of $H_R$ gives $Y^*=e^{-i\theta}H_R$, the upper-right block. Since $|e^{i\theta}|=1$, we have $\|Y\|_1=\|H_R\|_1$. By [@thm-ou-trace-class-dilation], the block operator is trace class and has trace norm exactly $2\|H_R\|_1$. The compression error also bounds $\big|\|H_R\|_1-\|H\|_1\big|$. Together with the distant-cell estimate this proves the uniform phase estimate. Averaging in phase gives $\mu_\ell$, and division by $k(0)=1/(4\pi^2)$ gives the expansion of $\ell d_\ell=\mu_\ell/k(0)$.

**Physical normalization.** The sequential limits follow from [@thm-ou-order-two-critical-depth-disturbance] and $\ell d_\ell\to K$. For the joint limit we need an error bound independent of spacing. Take $L=\log(A/2)$ and $N=\lfloor L/\ell\rfloor$. In the inward and outward distances $x\in(0,2)$ and $z>0$ at each endpoint, replace the kernel $[2\pi(a\pm i(x+z))]^{-1}$ of $C$ by its $a=0$ version with input restricted to $a<x<1$. Call the resulting pair of crossings $\widetilde C$. The squared Hilbert–Schmidt error per side, omitting the factor $(2\pi)^{-2}$, is at most

$$
\int_0^a\!\!\int_0^\infty \frac{dz\,dx}{a^2+(x+z)^2}
+\int_1^2\!\!\int_0^\infty \frac{dz\,dx}{(x+z)^2}
+\int_a^1\!\!\int_0^\infty \frac{a^2\,dz\,dx}{(x+z)^4}
\le\frac\pi2+\log 2+\frac16.
$$

Each model crossing has squared Hilbert–Schmidt norm $\int_a^1 dx/(4\pi^2x)=Lk(0)$. Expanding the Gram difference and applying the Hilbert–Schmidt product bound gives $\|G_2-\widetilde C^*\widetilde C\|_1=O(\sqrt{\log A})$. The pinching $\Pi_{A,\ell}$ averages unitary conjugations by independent signs on the cells, so $1-\Pi_{A,\ell}$ at most doubles the error. After the unitary substitutions $x=e^{-s}$ and $z=e^{-t}$, each model crossing has kernel $h(t-s)$ times a constant phase on $0<s<L$, $t\in\mathbb R$. The input supports and exterior output spaces on the two sides are orthogonal. The phases cancel in their separate Grams, leaving two copies of the kernel $k(s-s')$.

On the model support both floors give $N$ full cells and at most one partial cell $(N\ell,L)$. The piece lies in the physical tail when $n=N$ and in cell $N$ when $n>N$. Later cells miss the support. The pinching $\Pi_{A,\ell}$ retains the diagonal block of the partial cell, so applying $1-\Pi_{A,\ell}$ removes that block. The couplings to the full cells are input restrictions of $C_{N-j}$ for $0\le j<N$ and their adjoints, costing at most $2\sum_{m\ge1}\|C_m\|_1$ per side. For the full cells use the cyclic shift comparison of the fixed-spacing proof. Replacing shift $m$ costs at most $\min(N,|m|)\|C_m\|_1$ for its wrapped rows, giving total cost at most $M_\ell=\sum_{m\ne0}|m|\|C_m\|_1$. The Fourier phases are $e^{2\pi ipm/N}$ for $0\le p<N$, so the cyclic norm is $\sum_p\|L_\ell(2\pi p/N)\|_1$. The norm function is $M_\ell$-Lipschitz. Integrating over the sampling intervals bounds the difference from $N\mu_\ell$ by $\pi M_\ell$. Summing both sides and including the partial-cell and Gram errors gives

$$
\delta_{\rm full}(G_2)=2N\mu_\ell+O(\sqrt{\log A})\qquad(1\le\ell\le L),
$$

with an absolute error constant. The fixed-spacing proof bounds the disturbance of $X_2$ by $O(1+\log A)$ per cut. Dividing by $W_2=A/(4\pi)$ gives $\delta_{\rm full}(\sigma_2)=O((n+1)(1+\log A)/A)$ with a constant independent of spacing.

In the joint regime $N\sim\log A/\ell$ and $\sqrt{\log A}=o(N)$, so $\delta_{\rm full}(G_2)=4N\|H\|_1+o(N)$. Dividing by $g_2=(\log A+1+O(A^{-2}))/(2\pi^2)$ gives $\ell\delta_{\rm full}(\eta_2)\to K$. Since $D_2=(g_2/T_2)(\eta_2-\sigma_2)$, the reverse triangle inequality gives

$$
\left|\delta_{\rm full}(D_2)-\frac{g_2}{T_2}\delta_{\rm full}(\eta_2)\right|
\le \frac{g_2}{T_2}\delta_{\rm full}(\sigma_2).
$$

Here $n+1=O(\log A/\ell)$, so $\ell\delta_{\rm full}(\sigma_2)=O((\log A)^2/A)\to0$. Using $g_2/T_2\sim(2/\pi)\log A/A$ proves $(A\ell/\log A)\delta_{\rm full}(D_2)\to 2K/\pi$. In both regimes the half trace-norm coefficients are half the full ones.
:::

The trace formula above identifies the negative spectrum of $H$ as the source of the correction to $\pi^2/2$ in $K$. We can write that correction as a sum over the negative eigenvalues and ask which signs persist when we keep only the right tail $(R,\infty)$. The earlier compression $H_R$ keeps the interval $(0,R)$.

::: {.corollary #cor-ou-hankel-right-tail-inertia title="Positive, negative, and zero spectrum of the Hankel right-tail compression" lean="D5/S3/Quantum/Analysis/Hankel/RightTailInertia.right_tail_inertia D5/S3/Quantum/Analysis/Hankel/RightTailInertia.large_spacing_trace_expression_of_negative_spectrum"}
Let $H$ be the Hankel operator with kernel $k(x+y)$ from [@thm-ou-order-two-large-spacing-hankel]. For each finite $R\ge 0$, let $H^{>R}$ be the compression of $H$ to $L^2(R,\infty)$, with Lebesgue measure in all $L^2$ spaces. Then $H^{>R}$ is self-adjoint, trace class, and injective. It has infinitely many strictly positive and infinitely many strictly negative eigenvalues, counted with multiplicity. Zero belongs to the spectrum and is an accumulation point of eigenvalues from both sides. Its eigenspace is $\{0\}$.

At $R=0$, we have $H^{>0}=H$. The large-spacing coefficient satisfies

$$
K=\frac{\pi^2}{2}+16\pi^2\sum_{\lambda<0}|\lambda|,
$$

where the sum runs over the negative eigenvalues of $H$, counted with multiplicity. It has infinitely many terms and converges absolutely.
:::

::: {.proof #pf-ou-hankel-right-tail-inertia}
Lean verifies the right-tail spectrum and the negative spectral sum for the trace-norm expression $8\pi^2\|H\|_1$. [Right-tail spectrum](lean:D5/S3/Quantum/Analysis/Hankel/RightTailInertia.right_tail_inertia) · [Negative spectral sum](lean:D5/S3/Quantum/Analysis/Hankel/RightTailInertia.large_spacing_trace_expression_of_negative_spectrum)

loning contributed this proof.

**Weighted factorization.** Set $\mathcal H=L^2(0,\infty)$. Let $I_R:L^2(R,\infty)\to\mathcal H$ extend by zero and let $U_R:L^2(R,\infty)\to\mathcal H$ be the unitary translation $(U_Rv)(x)=v(x+R)$. Then $H^{>R}=I_R^*HI_R$, and $U_RH^{>R}U_R^{-1}$ has kernel $k(2R+x+y)$. Put $c=1/(4\pi^2)$, $\alpha_q=q+\tfrac12$ for $q\ge 0$, $f_q(x)=e^{-\alpha_q x}$, and $g_q(x)=xf_q(x)$. Take the inner product linear in its second argument and set $a_q=\langle f_q,u\rangle$ and $b_q=\langle g_q,u\rangle$. Define the weighted analysis map $A:\mathcal H\to\mathcal E=\ell^2(\mathbb N_0;\mathbb C^2)$ by

$$
Au=\bigl(a_q/\sqrt{\alpha_q},\,\sqrt{\alpha_q}b_q\bigr)_{q\ge 0}.
$$

Since $\|f_q\|^2=1/(2\alpha_q)$ and $\|g_q\|^2=1/(4\alpha_q^3)$, the squared norms of the two coordinate functionals in a block sum to $3/(4\alpha_q^2)$. This is summable over $q$, so $A$ is bounded. On $\mathcal E$, let $J_R$ be block diagonal with blocks

$$
J_{R,q}=e^{-2R\alpha_q}
\begin{pmatrix}2R\alpha_q&1\\1&0\end{pmatrix}.
$$

For $t_q=2R\alpha_q$, the diagonal and off-diagonal parts give $\|J_{R,q}\|\le e^{-t_q}(t_q+1)\le 1$. Each block is self-adjoint with determinant $-e^{-2t_q}<0$, so it has one positive and one negative eigenvalue. Invertibility of each block makes $J_R$ injective. The uniform bound gives a bounded self-adjoint direct sum.

Compress and translate the rank-one series from the preceding proof. Using $f_q(x+R)=e^{-R\alpha_q}f_q(x)$ and $g_q(x+R)=e^{-R\alpha_q}(g_q(x)+Rf_q(x))$ gives

$$
\begin{aligned}
U_RH^{>R}U_R^{-1}
 &=c\sum_{q\ge 0}e^{-2R\alpha_q}
 \bigl(2R f_q\otimes f_q+g_q\otimes f_q+f_q\otimes g_q\bigr)\\
 &=c A^*J_R A.
\end{aligned}
$$

Here $p\otimes v$ denotes $u\mapsto p\langle v,u\rangle$. The trace norm of the $q$th term is at most $c e^{-2R\alpha_q}(R/\alpha_q+1/(\sqrt2\,\alpha_q^2))$. The first part vanishes at $R=0$, and the exponential factor gives summability for $R>0$. Finite block multiplication gives the partial sums of the series. Since coordinate truncations of $Au$ converge in $\mathcal E$ for every $u$, the partial sums also converge on each vector to $cA^*J_RAu$. This identifies the trace-norm limit and proves self-adjointness and trace-class membership.

**Injectivity and dense range.** Suppose $Au=0$. With $t=e^{-x}$, put $v(t)=t^{-1/2}u(-\log t)$. The change of measure $dx=-dt/t$ gives a unitary map from $\mathcal H$ to $L^2(0,1)$ and yields

$$
a_q=\int_0^1 t^q v(t)\,dt=0\qquad(q\ge 0).
$$

Thus $v$ is orthogonal to every complex polynomial. Continuous functions are dense in $L^2(0,1)$, and each real and imaginary part can be approximated uniformly by polynomials. The polynomials are therefore dense, so $v=0$ and $u=0$.

For $z=(p_q,d_q)_{q\ge 0}\in\mathcal E$, the adjoint is given by the series

$$
(A^*z)(x)=\sum_{q\ge 0}\left(\frac{p_q}{\sqrt{\alpha_q}}+\sqrt{\alpha_q}\,d_q x\right)e^{-\alpha_q x}.
$$

By Cauchy–Schwarz, the sum of the $L^2$ norms of the individual coordinate terms is bounded by $\|z\|_{\mathcal E}(\sum_q 3/(4\alpha_q^2))^{1/2}$. The finite sums are the adjoint applied to finite coordinate truncations, so their $L^2$ limit is $A^*z$. On $[\varepsilon,M]$, where $0<\varepsilon<M<\infty$, the same inequality gives absolute uniform convergence using $\sum_q(\alpha_q^{-1}+M^2\alpha_q)e^{-2\varepsilon\alpha_q}<\infty$. The uniform limit agrees almost everywhere with the $L^2$ limit on each such interval and gives a continuous representative for $x>0$. If $A^*z=0$, this representative vanishes everywhere.

If $z\ne 0$, take the first index $j$ with $(p_j,d_j)\ne(0,0)$. Multiply the zero identity by $e^{\alpha_j x}$. The first term becomes $p_j/\sqrt{\alpha_j}+\sqrt{\alpha_j}d_j x$, and the remaining sum $r_j(x)$ satisfies, for $x\ge 1$,

$$
|r_j(x)|\le (1+x)e^{-x}\|z\|_{\mathcal E}
 \left(\sum_{m\ge 1}(\alpha_{j+m}^{-1}+\alpha_{j+m})e^{-2(m-1)}\right)^{1/2}.
$$

This follows by Cauchy–Schwarz on the remaining coordinates, since $\alpha_{j+m}-\alpha_j=m$ and $e^{-mx}\le e^{-x}e^{-(m-1)}$. The series under the square root converges. Dividing the identity by $x$ and taking $x\to\infty$ gives $d_j=0$. Taking the limit in the resulting identity gives $p_j=0$, a contradiction. Thus $A^*$ is injective, and $(\operatorname{ran}A)^\perp=\ker A^*=\{0\}$ gives dense range for $A$. The composition $A^*J_R A$ is injective because each factor is injective.

**Multiplicities of both signs.** Fix any $N\ge 1$ and $\sigma\in\{1,-1\}$. In each of the first $N$ blocks of $J_R$, take a unit eigenvector $w_i$ whose eigenvalue has sign $\sigma$, and extend by zero in the other blocks. The matrix $D_{ij}=\langle w_i,\sigma J_R w_j\rangle$ is positive diagonal with smallest diagonal entry $\delta>0$. Density lets us choose $u_i$ with $Au_i$ arbitrarily close to $w_i$. Boundedness of $J_R$ lets us arrange that $G_{ij}=\langle Au_i,\sigma J_R Au_j\rangle$ satisfies $\max_{i,j}|G_{ij}-D_{ij}|<\delta/(2N)$. For every $\eta\in\mathbb C^N$,

$$
\begin{aligned}
|\eta^*(G-D)\eta|
 &\le \max_{i,j}|G_{ij}-D_{ij}|\left(\sum_i|\eta_i|\right)^2
 \le \tfrac{\delta}{2}\|\eta\|^2,\\
\eta^*G\eta &\ge \tfrac{\delta}{2}\|\eta\|^2.
\end{aligned}
$$

The factorization gives $c\,\eta^*G\eta$ as the quadratic form of $\sigma U_RH^{>R}U_R^{-1}$ on $u=\sum_i\eta_i u_i$. For nonzero coefficients this is strictly positive, so the $u_i$ are independent and span an $N$-dimensional positive definite subspace. By the classical compact self-adjoint spectral theorem, take an orthonormal eigenbasis for $\sigma U_RH^{>R}U_R^{-1}$. Project orthogonally onto the closed span of the eigenvectors with strictly positive eigenvalues. The operator has nonpositive quadratic form on the kernel of this projection, so the projection is injective on the positive definite subspace, giving at least $N$ strictly positive eigenvalues counted with multiplicity. Both signs $\sigma$ and all $N$ are available, so $H^{>R}$ has infinitely many eigenvalues of each strict sign. Compactness gives finite multiplicity for every nonzero eigenvalue and allows those eigenvalues to accumulate only at zero. Hence zero is a spectral accumulation point from both sides, and injectivity gives the zero eigenspace $\{0\}$.

**The negative spectrum in the coefficient.** At $R=0$, the trace and trace norm of the self-adjoint trace-class operator are the sum of its eigenvalues and the sum of their absolute values, respectively. Subtraction gives $\|H\|_1-\operatorname{Tr}H=2\sum_{\lambda<0}|\lambda|$. Substituting $\operatorname{Tr}H=1/16$ and $K=8\pi^2\|H\|_1$ from the preceding theorem gives the formula. Trace-class membership gives absolute convergence, and the negative multiplicity supplies infinitely many terms.

Yafaev's Theorem 4.4 also gives the two sign counts. The shifted kernel $h_R(s)=k(2R+s)$ is bounded near zero and decays exponentially at infinity, so $h_R\in L^1(0,\infty)$. Thus $e^x h_R(e^x)$ is integrable and $h_R\in\mathcal Z'_+$. Its inverse Laplace distribution is $c\sum_q e^{-2R\alpha_q}(\delta'_{\alpha_q}+2R\delta_{\alpha_q})$. In the logarithmic coordinate the weights $e^{-2R\alpha_q}(\alpha_q^{-2}+2R\alpha_q^{-1})$ are summable, so the sign distribution is tempered by the bound in terms of the sup norms of a test function and its first derivative. In disjoint neighborhoods of isolated nodes, a real test function with value $1$ at the node can have its derivative chosen to make the pairing with its square have either strict sign. Theorem 4.4 transfers these sign indices to the Hankel form on its dense test domain. The injectivity argument above determines the zero eigenspace. [D. R. Yafaev, *Criteria for Hankel operators to be sign-definite*, Analysis & PDE 8(1), 183–221 (2015), Theorem 4.4](https://doi.org/10.2140/apde.2015.8.183)
:::
