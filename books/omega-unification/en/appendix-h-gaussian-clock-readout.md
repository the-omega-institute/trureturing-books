# Reading the Overlap Clock from Gaussian Zero Tails

## The critical Gaussian tail window {#ou-actual-prime-tail-critical-rms}

Use the signed nontrivial zero ordinates with analytic multiplicity under the frozen RH input. Let $z=vH^2$ and take $H\to\infty$, $z\to\infty$, $vH\log(2+H)\to0$. The omitted Gaussian part of the signed prime formula is
$$
 D_H(t)=-2\operatorname{Re}\sum_{\gamma>H}m_\gamma e^{-v\gamma^2/2}e^{i\gamma t}.
$$
Write $A_H=2\sum_{\gamma>H}m_\gamma e^{-v\gamma^2/2}$. All sums exclude the cutoff itself. For fixed $A>0$ and fixed real center $\theta$, observe at $t=(z/H)(\theta+x)$ for $-A\le x\le A$. The actual omitted tail has the exact limiting normalized squared RMS
$$
 \lim \frac{1}{2A A_H^2}\int_{-A}^{A}|D_H((z/H)(\theta+x))|^2\,dx
 =\frac{\arctan(\theta+A)-\arctan(\theta-A)}{4A}.
$$
This compares the actual coefficients of the omitted tail. The pole and gamma backgrounds are separate terms of the explicit formula. [Signed Gaussian tail conventions](appendix-h-actual-theta-clock-errors.md#ou-gaussian-arithmetic-tail-nodes)

For the positive ordinates, put $r=2\beta H(\gamma-H)$ and normalize the weights $m_\gamma e^{-\beta\gamma^2}$ on $\gamma>H$ to a probability measure $\mu_{\beta,H}$. For either $\beta=v/2$ or $\beta=v$, its characteristic function converges to $(1-is)^{-1}$, uniformly for $s$ in compact intervals. Indeed the zero count is $N_+(u)=u(\log(u/(2\pi))-1)/(2\pi)+O(\log^2(2+u))$. Its smooth density in the $r$ variable contributes a factor $e^{-r-r^2/(4\beta H^2)}[1+\log(1+r/(2\beta H^2))/\log(H/(2\pi))]$. The relative error from replacing that density by $e^{-r}$ is $O(1/(\beta H^2))$ in total mass. Integration by parts for the strict Stieltjes tail bounds the remaining relative error by $O_B(\beta H\log(2+H))$ for $|s|\le B$. The boundary term at $H$ is included. Here differentiating the factor $e^{isr}$ adds at most $B$ times the same exponentially decaying bound. Normalization gives the asserted limit.

At $\beta=v/2$, the normalized omitted tail is
$$
 -\operatorname{Re}\!\left(e^{iz(\theta+x)}
              \widehat{\mu}_{v/2,H}(\theta+x)\right).
$$
Replace the characteristic function uniformly by $(1-i(\theta+x))^{-1}$. Squaring the real part leaves one half of the squared modulus plus a term with carrier $e^{2iz(\theta+x)}$. The latter has vanishing integral by integration by parts. The remaining integral gives the arctangent formula.

## The Hilbert perturbation norm at the same scale

For perturbation coefficients of squared norm $\sum_{|\gamma|>H}m_\gamma|c_\gamma|^2$, let the output be the signed Gaussian sum with coefficients $c_\gamma$, evaluated on this same window with the normalized RMS measure $dx/(2A)$. Write $S_H=\sum_{|\gamma|>H}m_\gamma e^{-v\gamma^2}$. If $T_H$ is this operator, then
$$
 \lim\frac{\|T_H\|^2}{S_H}=\frac12\|\mathcal P_A\|,\qquad
 (\mathcal P_A f)(x)=\int_{-A}^{A}\frac{f(y)}{1-i(x-y)/2}\frac{dy}{2A}.
$$
The finite-$H$ covariance kernel uses $\beta=v$. The center phase cancels in $T_HT_H^*$. Uniform characteristic-function convergence in $x-y$ reduces that normalized covariance in operator norm to one half of the sum of two modulated copies of $\mathcal P_A$, with conjugation for the negative ordinates. More explicitly, if $M_z$ multiplies by $e^{izx}$, the sum is $M_z\mathcal P_A M_z^*+M_{-z}\overline{\mathcal P_A}M_{-z}^*$. The kernel is continuous and positive as an integral of rank-one Fourier kernels against $e^{-r}\,dr$, so $\mathcal P_A$ and its square root are compact. Regard the sum as the product of a row of the two modulated square roots with its adjoint. The opposite product has diagonal blocks $\mathcal P_A$ and $\overline{\mathcal P_A}$. The off-diagonal block is $\mathcal P_A^{1/2}M_{-2z}\overline{\mathcal P_A}^{1/2}$ and tends to zero in norm. Indeed $M_{-2z}$ tends weakly to zero by Fourier decay, and the two compact factors can be approximated in norm by finite-rank operators. The norm of the block matrix tends to $\|\mathcal P_A\|$. The same norm holds on the real-output subspace because signed conjugate pairing gives a real form of the complex Hilbert operator.

### Gaussian-tail perturbations and continuous readout width {#sec-ou-gaussian-tail-window-width}

The Gaussian-tail model poses a related question about readout. As the continuous observation window widens, how much mean-square error can a coefficient perturbation of fixed squared norm produce? In the model, the scaled positive frequency offset $r$ above the cutoff has limiting weight $e^{-r}\,dr$ for $r\ge0$. The mode of frequency $r/2$ contributes the phase difference $r(x-y)/2$ between readout points $x,y$. Averaging its phase factor gives the covariance kernel $(1-i(x-y)/2)^{-1}$.

::: {.theorem #thm-ou-gaussian-tail-window-width title="Strict width comparison for the normalized Gaussian-tail perturbation operator" lean="D5/S3/Analytic/Fourier/CauchyWindowOperator.physical_window_operator_strict_comparison"}
For each $A>0$, let $P_A$ be the integral operator with kernel $(1-i(x-y)/2)^{-1}$ on complex $L^2([-A,A],dx/(2A))$, using the probability measure $dy/(2A)$ in the integral. Write $L(A)=\|P_A\|$. For every $0<A<B$,

$$
\frac{A}{B}L(A)<L(B)<L(A).
$$
:::

::: proof
To compare widths, rescale both windows to $[-1,1]$ with measure $du/2$. For a unit vector $f$ write $F_f(s)=\int_{-1}^1 f(u)e^{-isu}\,du/2$. Cauchy–Schwarz gives $|F_f|\le1$, and Plancherel gives $\int_{\mathbb R}|F_f(s)|^2\,ds=\pi$. Let $p_A(s)=(2/A)e^{-2s/A}$ for $s>0$, and zero for $s\le0$. The exponential integral for the kernel and Fubini's theorem give the quadratic form

$$
q_A(f)=\int_0^\infty p_A(s)|F_f(s)|^2\,ds.
$$

The form is nonnegative, and its supremum over unit vectors is $L(A)$. Testing the constant vector gives $L(A)>0$.

Put $c=A/B$. Integration gives $p_B=cp_A+(1-c)(p_A*p_B)$. For $t\ge0$ put $h_f(t)=\int_0^\infty p_A(s)|F_f(s+t)|^2\,ds$. Modulation preserves the norm of $f$, so $h_f(t)\le L(A)$. Tonelli and Plancherel give $\int_0^\infty h_f(t)\,dt\le\pi$. Take $R>\pi/L(A)$. The deficit of the convolution term from $L(A)$ is at least $p_B(R)(RL(A)-\pi)$, a positive bound uniform in the unit vector. The strict decrease thus survives taking the supremum.

For the other inequality, choose $0<2\delta<A L(A)$. On $s\ge\delta$ the weight $B p_B(s)$ is at least $e^{2\delta(1/A-1/B)}$ times $A p_A(s)$. The bound $|F_f|\le1$ limits the contribution of $[0,\delta]$ to $Aq_A(f)$ to $2\delta$. With $k=e^{2\delta(1/A-1/B)}-1$, this gives $Bq_B(f)\ge(1+k)Aq_A(f)-2k\delta$. Taking the supremum gives $BL(B)>AL(A)$.

The full proof is checked by the Lean kernel.
:::

The limiting worst-case squared gain decreases strictly as the half-width increases, with the ratio $L(B)/L(A)$ strictly above $A/B$. For the Gaussian tail of the zeros counted with analytic multiplicity, take the cutoff height $H\to\infty$, $vH^2\to\infty$, and $vH\log(2+H)\to0$, where $v$ is the Gaussian parameter. At each fixed half-width, the positive and negative frequencies give a normalized squared gain of $L(A)/2$ in this limit.

As $A\downarrow0$, the rescaled kernel converges uniformly to the constant $1$, so $L(A)\to1$. As $A\to\infty$, Plancherel gives $AL(A)\le2\pi$. Modulating a fixed unit vector by $e^{i\sqrt A u}$ shifts its frequencies by $\sqrt A$. Shifting back in the integral and applying dominated convergence gives $AL(A)\to2\pi$. The normalized squared gain of a wide window is therefore asymptotic to $\pi/A$.

### Saturation at short widths {#sec-ou-gaussian-tail-window-short}

The normalized limiting squared gain is $L(A)/2$. The next estimate gives its first two corrections near $A=0$.

::: {.theorem #thm-ou-gaussian-tail-window-short title="Two-sided short-window gain expansion" lean="D5/S3/Analytic/Fourier/CauchyWindowShort.physical_window_operator_short_expansion"}
For $0<A\le 1/2$, let $P_A$ be the physical probability-window operator defined above, and write $L(A)=\|P_A\|$ and $S(A)=1-A^2/12+19A^4/720$. Then

$$
S(A)-\frac{17}{560}A^6\le L(A)\le S(A)+\frac{35}{1728}A^6.
$$
:::

::: proof
Rescale the window to $[-1,1]$ with probability measure $du/2$. For $t=Au/2$ and $s=Aw/2$, the Cauchy denominator is $D-ts$, where $D=(1-it)(1+is)$. Expand its inverse through the second power of $ts/D$. The three retained terms give positive rank-one operators. Both $|D|$ and $|D-ts|$ are at least one, and $|ts|\le A^2/4$. The remaining kernel has absolute value at most $A^6/64$, which also bounds the remaining operator norm.

The leading rank-one vector has squared norm $1-A^2/12+A^4/80$ up to an error of sixth order. Its squared overlaps with the other two vectors contribute another $A^4/72$. A Rayleigh bound on the orthogonal complement of the leading vector controls the optimization error. Combining the lower and upper estimates gives the two displayed constants.
:::

At each fixed $A$ in the stated range, take the cutoff limit and divide both bounds by two. The normalized squared gain lies between $S(A)/2-(17/1120)A^6$ and $S(A)/2+(35/3456)A^6$. For the unmodulated constant input, the original Rayleigh quotient has second-order coefficient $-1/6$, obtained by averaging the second power of $A(u-w)/2$ against the probability window. The optimized coefficient is $-1/12$.

### A finite-width error bound {#sec-ou-gaussian-tail-window-deficit}

The limiting squared gain at half-width $A$ is $L(A)/2$. Its difference from the wide-window approximation $\pi/A$ is $D(A)/(2A)$, where $D(A)=2\pi-A L(A)$.

::: {.theorem #thm-ou-gaussian-tail-window-deficit title="Error of the wide-window Gaussian-tail gain" lean="D5/S3/Analytic/Fourier/CauchyWindowDeficit.physical_window_operator_deficit"}
Let $L(A)=\|P_A\|$ for the complex $L^2$ operator and probability window above. For every $A>0$ and every integer $n\ge 1$,
$$
2\pi-A(1-e^{-2\pi/A})\ \le\ D(A)\ \le\ \frac{8\pi n}{A}+8\cdot4^{-n}.
$$
:::

::: proof
On the unit window, the Fourier density of a unit vector has mass $\pi$ and is bounded by one. The weight $e^{-2s/A}$ decreases on the positive half-line. With equal total mass, filling $[0,\pi]$ at height one maximizes the weighted integral under these two constraints. This bounds the norm from above and gives the lower bound on $D(A)$.

For the reverse estimate, truncate $e^{-nu^2}$ to $[-1,1]$. Plancherel and the spatial and frequency tails of the Gaussian bound the mass lost from the frequency band $[-2n,2n]$. Modulation shifts the band to $[0,4n]$. Pairing opposite offsets about $2n$ retains at least the weight at the center. The resulting trial vector gives $A L(A)\ge 2\pi e^{-4n/A}(1-2e^{-2n})$. The bound $1-e^{-x}\le x$ and the exponential tail estimate give the stated upper bound.
:::

For $A\ge4$, choosing $n=\lceil\log_4 A\rceil$ bounds the error in the limiting squared gain by $(4\pi\lceil\log_4 A\rceil+4)/A^2$. This concerns the limiting gain obtained at each fixed $A$ under the cutoff assumptions above.

### The first wide-window correction {#sec-ou-gaussian-tail-wide-remainder}

The wide-window error has a logarithmic leading term. Write $D(A)=2\pi-A L(A)$ as above. As $A\to\infty$, the written estimate gives
$$
A D(A)=4\log A+O\bigl((\log A)^{1/3}\bigr),
\qquad
\frac{L(A)}2=\frac{\pi}{A}
-\frac{2\log A}{A^2}
+O\!\left(\frac{(\log A)^{1/3}}{A^2}\right).
$$
The Gaussian-tail cutoff limit is taken at each fixed $A$ before using this expansion in $A$.

The lower estimate for $D(A)$ uses the compressed Hilbert transform in the coordinate $x=\tanh t$ on the unit window. In the angular-frequency convention the negative-frequency weight in the new coordinate is $(1+e^{\pi\xi})^{-1}$. Shift the contour for the Fourier transfer by $-i\eta$ and retain its decay in $t$. The following angular integral controls the amplitude after the substitution $\sin v=\tanh t$.

::: {.theorem #thm-ou-sine-gaussian-integral title="Sine–Gaussian integral bound and equality" lean="D5/S3/Analytic/Fourier/SineGaussianIntegral.angularIntegral_le"}
For $b\ge0$, put $J(b)=\int_{-\pi/2}^{\pi/2}e^{-b\sin^2 v}\,dv$. Then $J(b)\le\pi/\sqrt{1+b}$, with equality precisely at $b=0$.
:::

::: proof
Differentiating $J$ with respect to $b$ gives minus the second sine moment with the same weight. Integrating the derivative in $v$ of $\sin v\cos v\,e^{-b\sin^2 v}$ relates that moment to $J$ and the fourth sine moment. As a result,
$$
\frac{d}{db}\bigl(\sqrt{1+b}\,J(b)\bigr)
=-\frac{b}{\sqrt{1+b}}\int_{-\pi/2}^{\pi/2}\sin^4 v\,e^{-b\sin^2 v}\,dv.
$$
This derivative is negative for $b>0$, and $J(0)=\pi$.
:::

In the contour estimate, $b=s\tan\eta$ at physical frequency $s\ge0$. The integral supplies a factor of order $(1+s\eta)^{-1/2}$. Integrating the resulting leakage over all cutoffs up to the threshold costs $O((\log A)^{1/3})$ with $\eta$ of order $(\log A)^{-1/3}$. For the upper estimate for $D(A)$, use a trial state with a compact Fourier envelope of width $w$ and a fixed Gaussian multiplier in the transformed coordinate. Modulation by $(\log A)/\pi+w$ bounds the negative-frequency mass by $O(A^{-1})$. The real-space localization and the modulation shift cost order $(\log A)/w^2+w$, giving the same remainder at $w=(\log A)^{1/3}$. [Written norm proof](https://github.com/the-omega-institute/trureturing-books/issues/9255#issuecomment-7541430656) · [Angular bound](https://github.com/the-omega-institute/trureturing-books/issues/9255#issuecomment-7541490788)

### The Airy coefficient in the wide-window gain {#sec-ou-gaussian-tail-airy}

The written proof determines the next term in the wide-window deficit. Let \(\lambda_D\) be the minimum unit-vector energy of \(-d^2/d\rho^2+\rho\) on \((0,\infty)\), with zero boundary value at \(\rho=0\). It is the absolute value of the greatest negative zero of the Airy function \(\operatorname{Ai}\). Then
$$
A D(A)=4\log A+4\pi^{2/3}\lambda_D(\log A)^{1/3}
+o\bigl((\log A)^{1/3}\bigr).
$$
The limiting squared gain is therefore
$$
\frac{L(A)}2=\frac{\pi}{A}-\frac{2\log A}{A^2}
-\frac{2\pi^{2/3}\lambda_D(\log A)^{1/3}}{A^2}
+o\!\left(\frac{(\log A)^{1/3}}{A^2}\right).
$$
The Gaussian-tail cutoff limit is taken at fixed \(A\).

In the coordinate \(x=\tanh t\), set \(k=(\log A-3\log\log A)/\pi\) and \(w=k^{1/3}\). Center and scale both frequency variables by \(k\) and \(w\). The cubic term of \(\tanh t\) produces the limiting Airy kernel \(\operatorname{Ai}(\rho-\sigma)\) from transformed frequency \(\rho\) to physical frequency \(\sigma\). Near-minimizers concentrate on \(\rho\ge0\). In the physical frequency, the contour bound controls the first negative moment, and the increasing exact exponential multiplier controls the mass far to the right. These two estimates preserve the unit norm of the limiting profile.

The weighted Airy identity expresses the limiting first spectral moment by two nonnegative heat differences. One has position weight \(\rho_+=\max(\rho,0)\). The other has frequency weight \(u^2\) and uses the Fourier transform of the exponentially damped profile. The following estimate passes to the limiting weighted energy.

::: {.theorem #thm-ou-gaussian-tail-heat-moment title="Limiting weighted energy from two heat differences" lean="D5/S3/Analytic/Fourier/HeatDifferenceMoments.weightedMoment_add_le_liminf"}
Let \(\mu\) be a measure on \(\mathbb R\), and let \(a,b\) be \(\mu\)-almost everywhere measurable nonnegative real weights. Let \(f,g,g_n\in L^2(\mu;\mathbb C)\) with \(g_n\to g\) in \(L^2\). For positive \(\gamma_n\to0\), write \(W_\gamma(z)=(1-e^{-\gamma z})/\gamma\) for \(z\ge0\). Then
$$
\int a|f|^2\,d\mu+\int b|g|^2\,d\mu
\le \liminf_{n\to\infty}
\left(\int W_{\gamma_n}(a)|f|^2\,d\mu
+\int W_{\gamma_n}(b)|g_n|^2\,d\mu\right).
$$
The moments and the lower limit are taken in the extended nonnegative reals.
:::

::: proof
Choose a subsequence along which the sum approaches its lower limit. Strong \(L^2\) convergence gives a further subsequence with almost-everywhere convergence. Since \(W_\gamma(z)\to z\) for each \(z\ge0\), Fatou's lemma applied to the sum gives the claimed bound. In the Airy proof use Lebesgue measure, \(a(\rho)=\rho_+\), and \(b(u)=u^2\). Plancherel gives strong \(L^2\) convergence of the damped Fourier transforms. The sum of heat differences tends to the first spectral moment.
:::

The finite second frequency moment gives a weak derivative in \(L^2(\mathbb R)\). The zero extension is therefore continuous and has zero trace at the origin. This gives the Dirichlet energy in the lower bound. For the matching upper bound, a smooth frequency envelope supported in \(\rho>0\), multiplied in \(t\) by a fixed Gaussian, gives the same energy in the limit. [Written proof](https://github.com/the-omega-institute/trureturing-books/issues/9292#issuecomment-7547448332) · [Airy integral identity](https://arxiv.org/pdf/0906.3666#page=21)

### Higher readout modes in a wide window {#sec-ou-gaussian-tail-airy-modes}

The written proof gives the wide-window expansion at every fixed spectral index. Write \(\mu_j(A)\) for the \(j\)-th largest eigenvalue of \(P_A\), counted with multiplicity, and write \(a_1>a_2>\cdots\) for the negative zeros of \(\operatorname{Ai}\). The Gaussian cutoff limit is taken at fixed \(A\), before \(A\) grows. For fixed \(j\ge1\) and \(L=\log A\),
$$
A[2\pi-A\mu_j(A)]
=4L+4\pi^{2/3}(-a_j)L^{1/3}+o(L^{1/3}),
$$
$$
\mu_j(A)-\mu_{j+1}(A)
=\frac{4\pi^{2/3}(a_j-a_{j+1})L^{1/3}}{A^2}
+o(L^{1/3}/A^2).
$$
Removing the first \(j-1\) readout modes leaves \(\mu_j(A)\) as the maximal Rayleigh quotient of \(P_A\). The positive adjacent gaps give a simple eigenvalue at each fixed index for sufficiently large \(A\).

Let \(k=(L-3\log L)/\pi\) and \(w=k^{1/3}\). The rescaled transformed-frequency profile at index \(j\) converges as a line in \(L^2(\mathbb R)\) to the zero extension of \(p_j(\rho)=\operatorname{Ai}(\rho+a_j)/|\operatorname{Ai}'(a_j)|\) for \(\rho>0\). Here convergence of lines means operator-norm convergence of their orthogonal projections. The rescaled physical-frequency line converges to the projection onto the Airy transfer of \(p_j\).

For the upper variational bound, map a fixed \(j\)-dimensional space of smooth envelopes to Gaussian-damped trial states. The norms and energies converge uniformly on the unit sphere of that trial space, by convergence of the Gram and form matrices. For the lower bound, extract a common subsequence for the first \(j\) eigenvectors. The bounded-energy compactness argument gives strong convergence and preserves their orthogonality. The limiting \(j\)-dimensional span has maximal Airy energy at least \(-a_j\).

::: {.theorem #thm-ou-gaussian-tail-airy-gap title="A spectral gap bounds the residual off the selected mode" lean="D5/S3/HilbertOperators/HilbertBasisRayleighGap.rayleigh_gap"}
Let \((e_i)_{i\ge0}\) be a Hilbert basis of a real or complex inner product space. Let \(w_i\in[0,\infty]\), let \(0\le a\le b<\infty\), and suppose \(w_k=a\) and \(w_i\ge b\) for \(i>k\). If \(\langle e_i,f\rangle=0\) for \(i<k\), then, in the extended nonnegative reals,
$$
\sum_{i\ge0}w_i|\langle e_i,f\rangle|^2
\ge a\|f\|^2+(b-a)\|f-\langle e_k,f\rangle e_k\|^2.
$$
When \(a<b\), the sum is at most \(a\|f\|^2\) precisely when \(f=\langle e_k,f\rangle e_k\).
:::

::: proof
Subtracting the \(k\)-th component leaves the coordinates with \(i>k\) unchanged and makes the \(k\)-th coordinate zero. The earlier coordinates vanish by assumption. Apply Parseval to the vector and to its residual. The weight \(a\) bounds the energy in all nonzero coordinates from below, and \(b-a\) is the extra lower bound on the later coordinates. A strictly positive gap forces the residual to vanish at the threshold. On the selected eigenline the energy equals the threshold.
:::

Apply the spectral gap estimate in the Dirichlet Airy basis. The first \(j-1\) coordinates vanish in the \(j\)-th limiting mode. Its energy is at most \(-a_j\), so the positive gap forces the residual off the \(j\)-th eigenline to vanish. The same limiting gain and mode hold if the earlier modes are removed by imposing orthogonality to the first \(j-1\) limiting profiles in the rescaled transformed frequency. [Written fixed-rank proof](https://github.com/the-omega-institute/trureturing-books/issues/9314#issuecomment-7551745410) · [Classical Dirichlet spectrum](https://arxiv.org/abs/2205.09275)

### How many modes retain the trace? {#sec-ou-gaussian-tail-trace-capture}

The complex operator \(P_A\) has trace one. In the unit probability window with measure \(du/2\), its quadratic form averages the Fourier energies \(|F_f(s)|^2\) with density \(r e^{-rs}\) on \(s>0\), where \(r=2/A\) and \(F_f(s)=\int_{-1}^1 f(u)e^{-isu}\,du/2\). Each Fourier phase has norm one. Parseval on an orthonormal basis and Tonelli give the trace as the integral of the density. As above, the Gaussian cutoff limit is taken at fixed \(A\) first.

Write \(S_k(A)=\sum_{j=1}^k\mu_j(A)\), with \(S_0(A)=0\). It is the largest fraction of the trace retained by an orthogonal projection onto \(k\) modes. Set \(T=2\pi/A\) and \(b=T/(e^T-1)\). The finite-width estimate for every integer \(k\ge 0\) is
$$
0\le 1-e^{-Tk}-S_k(A)
\le (1-b)(1-e^{-Tk})+\frac{2T}{\pi^2}\sum_{j=1}^k\frac{e^{-Tj}}{j}.
$$
The right side is bounded independently of \(k\) by \(E(T)=1-b+(2T/\pi^2)\log(1/(1-e^{-T}))=O(\log A/A)\) as \(A\to\infty\). In particular, if \(k/A\to c\ge0\), then \(S_k(A)\to1-e^{-2\pi c}\).

The Ky Fan variational formula gives \(S_k\) as the maximum sum of quadratic forms on an orthonormal \(k\)-frame. Its summed Fourier density is at most one by Bessel's inequality and has total mass \(k\pi\) by angular Plancherel. Against the decreasing exponential weight on the positive half-line, filling \((0,k\pi)\) to density one yields the upper bound. For the lower bound, use the orthonormal modes \(f_j(u)=e^{i\pi ju}\) with \(1\le j\le k\). Their Fourier profiles are \(\operatorname{sinc}(s-\pi j)\).

::: {.theorem #thm-ou-gaussian-tail-shifted-sinc-energy title="A lower bound for shifted sinc-square energy" lean="D5/S3/Analytic/Fourier/CauchyWindowSincTrace.shifted_sinc_sq_energy_ge"}
For every \(r,R>0\), with \(\operatorname{sinc}(0)=1\),
$$
r e^{-rR}\left(\pi-\frac{2}{R}\right)
\le \int_0^\infty r e^{-rs}\operatorname{sinc}^2(s-R)\,ds.
$$
:::

::: proof
In the energy integral, restrict to \(0<s<2R\) and pair the offsets \(s-R\) and \(R-s\). The average of their exponential factors after removing \(e^{-rR}\) is at least one. The full sinc-square mass is \(\pi\), and each tail outside \([-R,R]\) costs at most \(\int_R^\infty t^{-2}\,dt=1/R\).
:::

Apply the lower bound at \(r=2/A\) and \(R=\pi j\). The sum of the leading contributions is \(b(1-e^{-Tk})\). The remaining sum gives the displayed finite-width error.

For a fixed \(0<\varepsilon<1\), let \(K_\varepsilon(A)\) be the least rank retaining \(1-\varepsilon\). Once \(E(T)<\varepsilon\), its bounds are
$$
\left\lceil\frac{\log(1/\varepsilon)}{T}\right\rceil
\le K_\varepsilon(A)
\le \left\lceil\frac{\log(1/(\varepsilon-E(T)))}{T}\right\rceil.
$$
The bounds give \(K_\varepsilon(A)=A\log(1/\varepsilon)/(2\pi)+O_\varepsilon(\log A)\). For example, retaining half the trace takes \(A\log 2/(2\pi)+O(\log A)\) modes. The individual gain at proportional rank satisfies \(A\mu_k(A)\to2\pi e^{-2\pi c}\) when \(k/A\to c>0\). Ordered eigenvalues bound the gain between averages over neighboring blocks of \(\lfloor hA\rfloor\) modes. First take \(A\to\infty\) at fixed \(0<h<c\), then let \(h\downarrow0\). [Written proof](https://github.com/the-omega-institute/trureturing-books/issues/9349#issuecomment-7560954236) · [Ky Fan's variational principle](https://doi.org/10.1073/pnas.37.11.760)

### Why the logarithmic trace error is necessary {#sec-ou-gaussian-tail-trace-deficit}

Let \(d_k(A)=1-e^{-2\pi k/A}-S_k(A)\). The preceding estimate bounds it by \(O(\log A/A)\) uniformly in \(k\) as \(A\to\infty\). To obtain a lower bound, compare the second moment of the spectrum of \(P_A\) with that of the geometric comparison spectrum.

::: {.theorem #thm-ou-gaussian-tail-kernel-square title="The squared-kernel integral on the probability window" lean="D5/S3/Analytic/Fourier/CauchyWindowTraceSquare.physical_window_kernel_sq_integral"}
For \(A>0\), let \(\nu_A\) be the probability measure \(dx/(2A)\) on \([-A,A]\). Both integrals
$$
\iint\frac{d\nu_A(x)d\nu_A(y)}{1+((x-y)/2)^2},
\qquad
\iint \left|\frac{1}{1-i(x-y)/2}\right|^2\,d\nu_A(x)d\nu_A(y)
$$
equal \(2\arctan(A)/A-\log(1+A^2)/A^2\).
:::

::: proof
The modulus-squared integrand is the real Cauchy profile. Under the product measure, \(t=x-y\) has density \((2A-|t|)/(4A^2)\) on \([-2A,2A]\), from the overlap of the translated intervals. By evenness and the substitution \(t=2u\), the integral is \((2/A^2)\int_0^A(A-u)/(1+u^2)\,du\). The arctangent and logarithm primitives give the formula.
:::

Since \(P_A\) is self-adjoint, Parseval and Tonelli identify this integral with \(\operatorname{Tr}(P_A^2)=\sum_j\mu_j(A)^2\). For \(q=e^{-2\pi/A}\), the comparison eigenvalues \(v_j=(1-q)q^{j-1}\) have square sum \(\tanh(\pi/A)\). Their square sum exceeds the operator's by \(\Delta_A=(2\log A+2)/A^2+O(A^{-3})\). Summation by parts gives
$$
\Delta_A+\sum_{j\ge1}(v_j-\mu_j(A))^2
=2(1-q)\sum_{j\ge1}v_j d_j(A).
$$
The weights \(v_j\) sum to one. Since \(2(1-q)\sim4\pi/A\), the normalized worst-rank deficit satisfies
$$
\liminf_{A\to\infty}\frac{A}{\log A}\sup_{k\ge0}d_k(A)\ge\frac{1}{2\pi}.
$$
A fixed interval of ranks proportional to \(A\) contains a deficit of this order. To see this, place all but a small fraction of the geometric weight inside the interval and bound the outside contribution with the uniform upper estimate.

There is also a lower bound at every prescribed proportion \(k/A\to c>0\). Let \(\lambda_0=e^{-2\pi c}\). In Fourier coordinates, the spatial window gives a projection with sine kernel. Across the frequency jump at zero, the Hilbert–Schmidt norm squared between fixed adjacent frequency intervals grows as \(\log A/(2\pi^2)\). The threshold \(\lambda=e^{-2\pi k/A}\) gives positive weights on the two intervals. Comparing the overlap with the retained and discarded subspaces yields
$$
\liminf_{A\to\infty}\frac{A}{\log A}d_k(A)\ge\frac{\lambda_0(1-\lambda_0)}{\pi}.
$$
For any fixed \(0<\varepsilon<1\), apply this to ranks near \(\ell_A=A\log(1/\varepsilon)/(2\pi)\). At \(k=\lceil\ell_A+C\log A\rceil\), the geometric benchmark exceeds \(1-\varepsilon\) by \((2\pi\varepsilon C+o(1))\log A/A\). For \(C<(1-\varepsilon)/(2\pi^2)\) the deficit exceeds that amount at large \(A\). Hence
$$
\liminf_{A\to\infty}\frac{K_\varepsilon(A)-\ell_A}{\log A}\ge\frac{1-\varepsilon}{2\pi^2}.
$$
The preceding upper rank estimate gives the same logarithmic order. [Written proof](https://github.com/the-omega-institute/trureturing-books/issues/9362#issuecomment-7563195163)

### The Boundary Defect of the Squared State {#sec-ou-gaussian-tail-square-boundary}

Transport the probability window to $I=[-1,1]$ and write $X_A=(A/(2\pi))U_AP_AU_A^*$, where $(U_Af)(u)=f(Au)/\sqrt2$. Compare the trace-normalized square $\rho_A=X_A^2/T$ with the half-width state $\sigma_A=X_{A/2}/Q$, where $T=\operatorname{Tr}X_A^2$, $Q=A/(4\pi)$, and $\delta_A=1-T/Q$. The written proof gives
$$
\|\rho_A-\sigma_A\|_1\sim2\delta_A\sim\frac4\pi\frac{\log A}{A}.
$$
Let $\Pi$ multiply by $\mathbf1_I$ and let $K_A$ be the operator with angular multiplier $\mathbf1_{\{s\ge0\}}e^{-2s/A}$ on the line. The positive defect $E_A=X_{A/2}-X_A^2=\Pi K_A(1-\Pi)K_A\Pi$ has trace $Q-T=(\log A+1)/(2\pi^2)+O(A^{-2})$ by the squared-kernel integral above. With $\eta_A=E_A/(Q-T)$, the identity $\sigma_A=(1-\delta_A)\rho_A+\delta_A\eta_A$ gives the upper trace-norm bound $2\delta_A$.

The spatial defect density is proportional to $F_b(d)+F_b(2-d)$, where $d=1-|u|$, $b=2/A$, and $F_b(d)=\int_d^\infty(b^2+s^2)^{-1}\,ds$. It comes from integrating the kernel modulus squared over the exterior. Under the normalized defect, the distribution function of $-\log d/\log A$ is uniformly within $O(1/\log A)$ of the uniform law on $[0,1]$. The two sides have exactly equal mass and are independent of depth. The multiplication projection onto the two strips of width $1/\log A$ gives probability discrepancy asymptotic to $\delta_A$ and supplies the matching trace-norm lower bound. The optimal spatial projection also uses two endpoint strips, and spatial total variation is $\frac{2}{\pi A}(\log A-\log\log A-\log2+O(1/\log A))$. [Full written proof](https://github.com/the-omega-institute/trureturing-books/issues/9584#issuecomment-7578119658)

### The binary-entropy profile of the trace deficit {#sec-ou-gaussian-tail-trace-entropy}

The coefficient of the logarithmic error depends on how many modes are kept. Write \(T=2\pi/A\) and \(H(t)=-t\log t-(1-t)\log(1-t)\), with \(H(0)=H(1)=0\). After the Gaussian cutoff limit at fixed \(A\), the complex probability-window operator satisfies
$$
\sup_{k\in\mathbb{Z}_{\ge 0}}\left|\frac{A\,d_k(A)}{\log A}
-\frac{H(e^{-Tk})}{\pi}\right|\longrightarrow 0
\qquad (A\to\infty).
$$
The error here is absolute and uniform in the integer rank. The fixed-index Airy expansion gives the finer scale \(d_k(A)\sim4k\log A/A^2\) for each fixed \(k>0\).

To see where \(H\) appears, represent \(P_A/T\) as the spatial compression to \([-A,A]\) of the Fourier multiplier \(e^{-2\xi}\mathbf{1}_{\xi>0}\). At a threshold \(t\), the hinge \(f_t(s)=\max(s-t,0)\) counts only the portion of an eigenvalue above \(t\). The trace coefficient uses the chord joining \(f_t(0)\) and \(f_t(1)\).

::: {.theorem #thm-ou-gaussian-tail-hinge-entropy title="The hinge chord integral is negative binary entropy" lean="D5/S3/Analytic/Fourier/CauchyWindowHingeEntropy.hinge_chord_integral"}
For every \(t\in[0,1]\), the function
$$
s\longmapsto\frac{\max(s-t,0)-s(1-t)}{s(1-s)}
$$
is Lebesgue integrable on \((0,1)\) and its integral equals \(-H(t)\).
:::

::: proof
For \(0<t<1\), the quotient is \(-(1-t)/(1-s)\) on \(0<s<t\) and \(-t/s\) on \(t<s<1\). The denominators stay away from zero on their respective intervals. Integrating gives \((1-t)\log(1-t)+t\log t\). At \(t=0\) and \(t=1\) the numerator vanishes.
:::

The canonical Wiener–Hopf determinant gives the logarithmic trace coefficient for polynomials. The cross-window Schatten estimate allows the hinge to be smoothed uniformly in \(t\), including both endpoints. The bulk hinge objective after adding \(kt\) is \(T^{-1}(1-t+t\log t)+kt\). Its minimum is at \(t=e^{-Tk}\), and its curvature is at least \(1/T\) in the interior. The compressed hinge trace differs by \(O(\log A)\) uniformly in \(t\), so its minimizing threshold is within \(O(\sqrt{T\log A})\) of \(e^{-Tk}\), independently of \(k\). Comparing the two minima gives the stated profile. [Written proof](https://github.com/the-omega-institute/trureturing-books/issues/9403#issuecomment-7566251490) · [Canonical determinant](https://arxiv.org/pdf/2611.24656v1#page=18)

The largest deficit is asymptotic to \((\log 2/\pi)\log A/A\). A sequence of ranks comes within \(o(\log A/A)\) of it exactly when \(k/A\to \log 2/(2\pi)\), since \(H\) attains its unique maximum at \(1/2\). For each fixed \(0<\varepsilon<1\), the minimum rank retaining \(1-\varepsilon\) has the sharper expansion
$$
K_\varepsilon(A)=\frac{A}{2\pi}\log\frac1\varepsilon
+\frac{H(\varepsilon)}{2\pi^2\varepsilon}\log A+o_\varepsilon(\log A).
$$
In particular, retaining half the trace adds \((\log 2/\pi^2)\log A+o(\log A)\) modes to the leading rank \(A\log 2/(2\pi)\).

### Rényi spectral entropy of the probability window {#sec-ou-gaussian-tail-renyi}

The eigenvalues \(\mu_j(A)\) of the trace-one operator \(P_A\) form a sequence of probability weights. Take the Gaussian cutoff limit first at fixed \(A\). For \(\alpha>0\) and \(\alpha\ne1\), define
\(\mathcal H_\alpha(A)=\log(\sum_j\mu_j(A)^\alpha)/(1-\alpha)\).
At \(\alpha=1\), set \(\mathcal H_1(A)=-\sum_j\mu_j(A)\log\mu_j(A)\), with \(0\log 0=0\). These sums converge at each finite width \(A>0\).

As \(A\to\infty\),
$$
\mathcal H_\alpha(A)=\log\frac{A}{2\pi}+\frac{\log\alpha}{\alpha-1}
+C_\alpha\frac{\log A}{A}+o\!\left(\frac{\log A}{A}\right),
\qquad
C_\alpha=\frac{\alpha}{\pi}\int_0^1
\frac{1-s^{\alpha-1}}{(\alpha-1)(1-s)}\,ds.
$$
The remainder is uniform on each compact interval of positive orders. At order \(1\), the leading additive constant is \(1\), and the quotient in the integrand has the continuous extension \(-\log s/(1-s)\).

The proof takes the trace of \(F_\alpha(s)=(s^\alpha-s)/(1-\alpha)\), with \(F_1(s)=-s\log s\). For orders in a fixed compact positive interval, the only smoothing is near \(s=0\). The cross-window Schatten estimate controls the resulting trace error and gives trace class even below order one. Retaining the factor \(1-\alpha\) before expanding the logarithm gives a uniform remainder through order one. [Written proof](https://github.com/the-omega-institute/trureturing-books/issues/9461#issuecomment-7570697905)

::: {.theorem #thm-ou-gaussian-tail-bose-coefficient title="The Bose integral with a Gamma weight" lean="D5/S3/Arith/Robin/PrimePrefixMacroProfile.Bose.actual_prefix_q_integral_binding"}
For every real \(u>0\), the function
$$
t\longmapsto \frac{t}{1-e^{-t}}\frac{e^{-t}t^{u-1}}{\Gamma(u)}
$$
is Lebesgue integrable on \((0,\infty)\), and its integral equals \(u\,\operatorname{Re}\zeta(1+u)\).
:::

Take \(u=1\) and substitute \(s=e^{-t}\). Since \(\Gamma(1)=1\), the coefficient integral at order \(1\) becomes \(\int_0^\infty t/(e^t-1)\,dt=\zeta(2)=\pi^2/6\), giving \(C_1=\pi/6\). The integrand at order \(2\) is \(1\), giving \(C_2=2/\pi\). The squared-kernel formula above gives the same coefficient directly because \(\mathcal H_2(A)=-\log\operatorname{Tr}(P_A^2)\). The uniform remainder holds on fixed compact positive order intervals. Orders that grow with \(A\) can enter the regime governed by the largest eigenvalue.

### Growing-order Rényi entropy and the Airy heat trace {#sec-ou-gaussian-tail-renyi-airy-heat}

The preceding expansion applies on fixed compact intervals of positive orders. At the growing orders considered here, gaps from the largest eigenvalue determine the normalized power trace.

At fixed physical half-width $A$ and center $\theta$, first take the Gaussian cutoff limit $H\to\infty$, $z=vH^2\to\infty$, $vH\log(2+H)\to0$. On the positive ordinates $\gamma>H$, use probability weights proportional to $m_\gamma e^{-v\gamma^2}$, where $m_\gamma$ is the analytic multiplicity. Removing the carrier gives the original, full-weight complex probability-window operator $P_A$ on $L^2([-A,A],dx/(2A))$, with kernel $(1-i(x-y)/2)^{-1}$. This positive operator averages the rank-one projections onto the unit vectors $x\mapsto e^{irx/2}$ against $e^{-r}\,dr$ for $r\ge0$, so $\operatorname{Tr}P_A=1$. Take powers of this limiting operator and then let $A\to\infty$.

Set $L=\log A$ and order the eigenvalues as $\mu_1(A)\ge\mu_2(A)\ge\cdots>0$, counting complex multiplicities. Write $\lambda_j=-a_j$, where $a_1>a_2>\cdots$ are the negative zeros of $\operatorname{Ai}$. The $\lambda_j$ are the eigenvalues of the half-line operator $-d^2/d\rho^2+\rho$ with the Dirichlet condition at the origin. Define the heat trace centered at the lowest level by

$$
Z(\tau)=\sum_{j\ge1}\exp\!\bigl[-2\pi^{-1/3}\tau(\lambda_j-\lambda_1)\bigr].
$$

Keep the spectral-entropy notation $\mathcal H_\alpha(A)$ and write $\mathcal H_\infty(A)=-\log\mu_1(A)$. If $\alpha_A>0$ and $\alpha_A L^{1/3}/A\to\tau>0$, then

$$
\begin{aligned}
\frac{\operatorname{Tr}(P_A^{\alpha_A})}{\mu_1(A)^{\alpha_A}}
&\longrightarrow Z(\tau),\\
\frac{A}{L^{1/3}}\left(
\mathcal H_{\alpha_A}(A)-\frac{\alpha_A}{\alpha_A-1}\mathcal H_\infty(A)
\right)&\longrightarrow-\frac{\log Z(\tau)}{\tau}.
\end{aligned}
$$

At the exact order $\alpha_A=\tau A/L^{1/3}$, both limits are uniform on every compact subset of $(0,\infty)$. Factoring $\mu_1(A)^\alpha$ out of the power trace gives the entropy center. For $\alpha>1$, subtracting $\alpha\mathcal H_\infty(A)/(\alpha-1)$ leaves exactly the logarithm of the normalized power trace divided by $1-\alpha$. [Full written proof](https://github.com/the-omega-institute/trureturing-books/issues/9510#issuecomment-7572409562)

Passing from the fixed-index expansion to the full power trace requires a count of the modes near the top of the spectrum. For sufficiently large $A$, set

$$
k=\frac{L-3\log L}{\pi},\qquad w=k^{1/3},\qquad
m_j=\frac{A(2\pi-A\mu_j(A))}{4\pi},\qquad E_j=\frac{m_j-k}{w}.
$$

The earlier Airy expansion gives $E_j\to\lambda_j$ for each fixed $j$. The written proof uses two frequency truncations to count modes with $E_j\le E$. The following estimate converts the norm errors of those truncations into an upper bound on the count.

::: {.theorem #thm-ou-gaussian-tail-heat-trace-count title="Counting orthonormal modes from two truncation errors" lean="D5/S3/Quantum/Analysis/TraceClass/TruncationCount.card_mul_sq_retention_le_tsum"}
Let $H$ be a complete complex normed inner product space, $I$ a finite index set, $(v_i)_{i\in I}$ an orthonormal family in $H$, and $(h_j)_{j\in W}$ a Hilbert basis indexed by a subset $W\subseteq H$. Let $U,P,Q:H\to H$ be bounded complex-linear operators with $\|U\|\le1$ and $\|P\|\le1$. Take real numbers $a,b$ satisfying $a\ge0$, $b\ge0$ and $a+b\le1$. Assume that for every $i\in I$,

$$
\|Uv_i\|=1,\qquad \|v_i-Qv_i\|\le a,\qquad \|Uv_i-PUv_i\|\le b.
$$

If the real family $(\|PUQh_j\|^2)_{j\in W}$ is summable, then

$$
|I|(1-a-b)^2\le \sum_{j\in W}\|PUQh_j\|^2.
$$

Here $|I|$ is the cardinality of the finite set $I$, viewed as a real number in the inequality.
:::

Express the spectral modes in transformed frequency coordinates and let $U$ be the isometric transfer to physical frequency. The input projection $Q$ keeps $\xi\ge k$, and the output projection $P$ keeps $0\le s\le k+wR$, with $R$ a sufficiently large fixed multiple of $1+E$.

For $0\le E\le L^2$ and sufficiently large $A$, the written proof bounds the discarded input mass (squared norm) by $1/16$. For the untruncated transfer, the discarded output has mass at most $1/8$ on each of $s<0$ and $s>k+wR$. Adding the two output masses and taking square roots gives $a=1/4$ for the input and $b=1/2$ for the output. Each mode therefore retains norm at least $1/4$.

The contour estimate bounds the squared Hilbert–Schmidt norm of $PUQ$ by $O((1+E)^3)$. Applying the inequality to any finite orthonormal family of eigenvectors in this spectral span gives

$$
N_A(E)=\#\{j:E_j\le E\}\le C_2(1+E)^3,\qquad 0\le E\le L^2.
$$

The identity $\mu_j(A)=(2\pi/A)(1-2m_j/A)$ gives a bound valid across the spectrum

$$
\log\frac{\mu_j(A)}{\mu_1(A)}\le -\frac{2w}{A}(E_j-E_1).
$$

For fixed $j$, the limits $E_j\to\lambda_j$ and $w/L^{1/3}\to\pi^{-1/3}$ also give $(A/L^{1/3})\log(\mu_j/\mu_1)\to-2\pi^{-1/3}(\lambda_j-\lambda_1)$. Within $E_j\le L^2$, the count and the global logarithmic inequality give a summable bound $C e^{-c j^{1/3}}$ for the normalized power-trace terms, with constants independent of $A$ and uniform on any compact interval of positive $\tau$.

For $E_j>L^2$, factor $(\mu_j/\mu_1)^\alpha$ as the product of $(\mu_j/\mu_1)^{\alpha-1}$ and $\mu_j/\mu_1$, and apply the global logarithmic bound to the first factor. Trace one bounds the sum of these remaining factors by $1/\mu_1(A)=O(A)$. At $\alpha=\tau A/L^{1/3}$ with $\tau$ in any compact positive interval, $E_1$ stays bounded and $(\alpha-1)w/A$ stays bounded away from zero. The entire high-energy tail is therefore $O(Ae^{-cL^2})$. The count through $(\log A)^2$ and the trace-one normalization together extend the fixed-index limit to the full power trace.

### When the window shrinks with the cutoff {#sec-ou-gaussian-tail-signed-crossover}

Let $A,Z\in\mathbb R$ and let $R$ be a real offset with probability law $\mu$, finite second moment, mean $m$ and variance $\sigma^2$. On the unit probability window $[-1,1]$ with measure $du/2$, let $C$ be the complex integral operator with kernel
$$
C(u,w)=\int_{\mathbb R}\cos\bigl(A(Z+r/2)(u-w)\bigr)\,d\mu(r).
$$
For a physical half-width $A>0$, the coordinates $x=Au$ and $y=Aw$ carry the normalized measure $dx/(2A)$.

::: {.theorem #thm-ou-gaussian-tail-signed-covariance title="Mean-centered comparison for the signed gain" lean="D5/S3/Analytic/Fourier/SignedCosineCovariance.abs_norm_signedCovariance_sub_sinc_le"}
The operator norm satisfies
$$
\left|\|C\|-\frac{1+|\operatorname{sinc}(2AZ+Am)|}{2}\right|
\le \frac{1/3+1/\sqrt5}{8}\,A^2\sigma^2.
$$
Here $\operatorname{sinc}(0)=1$, and $\operatorname{sinc}(t)=\sin(t)/t$ for $t\ne0$.
:::

::: proof
At offset $m$, the two unit phase vectors are $u\mapsto e^{\pm i A(Z+m/2)u}$. Their overlap is $\operatorname{sinc}(2AZ+Am)$. The two-vector Gram matrix has eigenvalues $1\pm|\operatorname{sinc}(2AZ+Am)|$, and the covariance gives each phase vector weight $1/2$. Centering at $m$ cancels the average linear Taylor term. The remaining kernel is bounded in absolute value by $A^2\sigma^2(u-w)^2/8$. The operator with kernel $(u-w)^2$ has norm $1/3+1/\sqrt5$, obtained from its action on the span of $1,u,u^2$.
:::

In the positive Gaussian tail of this appendix, $Z=vH^2$ and $R=2vH(\gamma-H)$ for $\gamma>H$, under weights proportional to $m_\gamma e^{-v\gamma^2}$. The strict-tail moment estimate gives $m\to1$ and $\sigma^2\to1$ in the stated cutoff regime. For moments through order two, multiply the density by $r^j$ and apply the same Stieltjes integration by parts, with the right-continuous count at $H$. The smooth normalized moments tend to $j!$ by dominated convergence. [Moment derivation](https://github.com/the-omega-institute/trureturing-books/issues/9196#issuecomment-7533406339) Thus if $A\to0$ and $AZ\to\tau<\infty$, the normalized squared gain tends to $(1+|\operatorname{sinc}(2\tau)|)/2$. The value is $1$ at $\tau=0$ and $1/2$ at $\tau=k\pi/2$ for integers $k\ge1$. In particular, $v=H^{-3/2}$ and $A=H^{-1}$ give gain tending to $1$, while the function $L(A)/2$ from the fixed-width limit tends to $1/2$ along the same widths.

### Even and odd gains near a sinc zero {#sec-ou-gaussian-tail-sinc-parity}

At a nonzero zero of the sinc overlap, the even and odd trial modes each have gain $1/2$ in the deterministic reference. A random offset changes the two gains by different amounts. Write $t=A(Z+m/2)$, $X=R-m$ and $d=t-b$, where $b=n\pi/2$ with $n\ge1$. Reflection of the unit window preserves the covariance, so the full gain is the larger of the two sector gains.

For a fixed offset $u$, let $I_e(b,u)$ be the mean of $\cos(bx)\cos((b+u)x)$ under $dx/2$ on $[-1,1]$. Define $I_o(b,u)$ with the two sine factors. The even and odd reference vectors at frequency $b$ have squared norm $1/2$. The difference of the trial gains at frequency $b+u$ is therefore $2(I_e^2-I_o^2)$.

::: {.theorem #thm-ou-gaussian-tail-parity-gap title="Finite error in the parity trial gap" lean="D5/S3/Analytic/Fourier/GaussianParityTrialGap.abs_trial_gap_sub_quadratic_le"}
For $b>0$ with $\sin(2b)=0$ and every real $u$,
$$
\left|2\big(I_e(b,u)^2-I_o(b,u)^2\big)
-\cos(2b)\left(\frac{u}{b}-\frac{u^2}{2b^2}\right)\right|
\le \left(\frac{2}{3b}+\frac{7}{2b^3}\right)|u|^3 .
$$
:::

::: proof
The product-to-sum formulas give $I_e+I_o=\operatorname{sinc}(u)$ and $I_e-I_o=\operatorname{sinc}(2b+u)$. When $|u|\le b$, their doubled product equals $2\cos(2b)u\operatorname{sinc}(u)^2/(2b+u)$. The bounds $|\operatorname{sinc}(u)|\le1$ and $1-\operatorname{sinc}(u)\le u^2/6$ control replacement of the squared sinc by one. Expanding the remaining rational function through degree two gives a cubic remainder. On $|u|>b$, the absolute error is bounded by $2+|u|/b+u^2/(2b^2)\le 7|u|^3/(2b^3)$.
:::

Here the offset is $u=d+AX/2$. Let $k=2b$, $s=(-1)^n$, and suppose $d/A^2\to\kappa$, $\mathbb E X^2\to\sigma^2$, and the squared centered offsets are uniformly integrable as $A\to0$. The even and odd gains are
$$
g_{e,o}=\frac12+
 A^2\left[-\frac{\sigma^2}{24}+\frac{\sigma^2}{8k^2}
 \ \pm\ s\left(\frac{\kappa}{k}-\frac{\sigma^2}{4k^2}\right)\right]+o(A^2),
$$
with the plus sign for the even sector. A positive signed term gives even dominance and a negative term gives odd dominance for sufficiently small $A$.

For this expansion, the exact trial gain in each sector is the expectation of $\tfrac12(\operatorname{sinc}(u)\pm\operatorname{sinc}(k+u))^2$, by product-to-sum. Taylor expansion under the expectation gives the displayed two coefficients. Indeed its second-order remainder, divided by $u^2$, tends to zero at zero and is bounded, so uniform integrability controls large offsets. Each unperturbed sector is a positive rank-one operator with gap $1/2$. If its perturbation has norm $\varepsilon$, a unit trial vector with orthogonal component of norm $r$ has Rayleigh quotient at most its value along the reference vector plus $2\varepsilon r-(1/2-2\varepsilon)r^2$. Completing the square bounds the gain error by $O(\varepsilon^2)$. Here $\varepsilon=O(A^2)$ by mean centering and the phase detuning. This transfers the trial expansion to the true gains.

When the third absolute moment is finite, averaging the finite bound controls the signed gap directly. The quadratic part averages to $s[d/b-(d^2+A^2\operatorname{Var}(X)/4)/(2b^2)]$. Its error for the true gap is at most $(2/(3b)+7/(2b^3))\mathbb E|u|^3+4\varepsilon^2$ when $\varepsilon\le1/8$, since both gain errors from the Rayleigh estimate lie in $[0,4\varepsilon^2]$.

With bounded fourth moments and exact tuning $d=A^2\operatorname{Var}(X)/(4k)$, the gain difference is
$$
g_e-g_o =
\frac{sA^3\mathbb E X^3}{4}\left(\frac{1}{k^3}-\frac{1}{3k}\right)+O(A^4).
$$
This follows by expanding the exact trial difference $2\mathbb E[\operatorname{sinc}(u)\operatorname{sinc}(k+u)]$ one order further. The strict Gaussian tail has centered third moment tending to $2$, with bounded fourth moments by strict-tail Stieltjes integration. Under this tuning the even sector wins for odd $n$ and the odd one for even $n$. The tuning uses the actual mean and variance of the strict tail. [Derivation and examples](https://github.com/the-omega-institute/trureturing-books/issues/9221#issuecomment-7537751831)

## A calibrated readout of the matched geometric delay

The matched one-turn and two-turn paths have overlap-clock gap $K\log\rho$. Choose gain $z/(HK\log\rho)$ in the log-clock input and register the one-turn center at zero. The two-turn center is then one in the scaled window. At $A=1$ their limiting normalized squared energies are $\pi/8$ and $\arctan(2)/4$. Their difference is greater than $0.115$, as checked by the interval replay. This is a calibrated energy comparison of the signed tail on a log-clock interval. [Exact overlap-clock gap](appendix-g-zero-pis-signed-pointer.md#ou-zero-pis-literal-seam-turns)

## Finite-cutoff energy separation with calibration error {#ou-actual-prime-tail-finite-rms}

Keep the frozen RH input and use the actual signed Gaussian tail $D_H$ and its total absolute weight $A_H$. Take $H\ge10^8$, $z=vH^2\ge1000$, and $d=vH\le10^{-5}$. For $c=0,1$, sample at $t=d(b+g(c+x))$ with $x$ uniform on $[-1,1]$. The two centers model the registered one-turn and two-turn overlap clocks after scaling their gap $K\log\rho$ to one. Allow the common registration error $|b|\le0.01$ and relative gain error $|g-1|\le0.01$. With $E_c$ denoting the average of $|D_H(t)|^2/A_H^2$ on the corresponding window,
$$
 E_0-E_1>0.092.
$$
Even if each window has its own coefficient perturbation of weighted $\ell^2$ norm at most $0.01 A_H/\sqrt{S_H}$, the perturbed squared-energy difference exceeds $0.05$. A single normalized energy measurement also classifies the clock with threshold $0.335$. Under the stated errors the center-zero energy exceeds $0.36$ and the center-one energy lies below $0.31$, even when the two cases have different admissible registrations and gains.

Write $\ell=\log(H/(2\pi))$ and $M=\ell/(2\pi d)$. For $r=d(u-H)$, write $W_s(r)=e^{-r-r^2/(2z)}e^{isr}$. The strict positive-ordinate sum of $W_s(d(\gamma-H))$, with multiplicity, equals the smooth integral plus a Stieltjes remainder. Use the bound $|N_+(u)-u\log(u/(2\pi e))/(2\pi)|\le B(u)$ for $u\ge e$, where $B(u)=0.1038\log u+0.2573\log\log u+9.3675$. [Hasanalizade, Shen and Wong, Corollary 1.2](https://arxiv.org/abs/2107.06506)

After division by $M$, the smooth integral differs from $(1-is)^{-1}$ by at most $(1+1/\ell)/z$. Indeed its density relative to $e^{-r}dr$ is $e^{-r^2/(2z)}(1+\log(1+r/z)/\ell)$. Bound the two corrections by $r^2/(2z)$ and $r/(z\ell)$ and integrate. The derivative of $B$ with respect to $\log u$ is below one, so $B(H+r/d)\le B(H)+r/z$. Also $|W_s'(r)|\le e^{-r}(1+|s|+r/z)$. Integration by parts on $(H,\infty)$ includes the boundary term at $H$ with the right-continuous count $N_+(H)$. Its absolute contribution before division by $M$ is at most $B(H)$. Integrating the derivative bound gives the following total error for $|s|\le2.03$:
$$
 \epsilon=\frac{1+1/\ell}{z}
 +\frac{B(H)(2+2.03+1/z)+(1+2.03+2/z)/z}{M}.
$$
We have $\ell>16$ and $B(H)/\ell<3/4$ at $H=10^8$. The latter follows for all greater $H$ because the derivative of $B$ in $\log H$ is below $3/4$. The interval replay verifies $\epsilon<0.00126$ from these bounds. At $s=0$ the same estimate bounds the normalization, so the characteristic function of the normalized weights differs from $(1-is)^{-1}$ by at most $2\epsilon/(1-\epsilon)$.

At $s=b+g(c+x)$ the normalized real tail is the negative real part of this characteristic function times $e^{izs}$. Both characteristic functions have modulus at most one. Replacing the exact one in the squared energy costs at most $4\epsilon/(1-\epsilon)$ per window. Squaring the approximation leaves the mean of $m(s)=1/(2(1+s^2))$ and a carrier term. Since $|(1-is)^{-2}|\le1$ and $|((1-is)^{-2})'|\le2$, integration by parts on the interval of $s$ of length $2g$ bounds the carrier by $(2+4g)/(8gz)$. Because $|m'|<1/3$, the total change when moving the two means from $c+x$ to $b+g(c+x)$ is at most $(2|b|+\tfrac32|g-1|)/3$. Here the means of $|x|$ and $|1+x|$ are $1/2$ and $1$. Subtract the two cutoff errors and the calibration error from $\pi/8-\arctan(2)/4$. The resulting lower bound exceeds $0.092$.

For each perturbation, the covariance trace bound $\|T_H\|^2\le S_H$ gives a change of at most $0.01$ in the normalized output RMS norm. The unperturbed normalized output has RMS norm at most one by the triangle inequality for the signed tail. Thus each squared energy changes by at most $2(0.01)+(0.01)^2$. Subtracting twice this quantity from the finite-cutoff lower bound leaves more than $0.05$.

The same calculation applied to each center gives a uniform single-window threshold. Subtract the cutoff and perturbation errors and $(0.01+0.005)/3$ from $\pi/8$ for center zero. Add the cutoff and perturbation errors and $(0.01+0.01)/3$ to $\arctan(2)/4$ for center one. The interval replay checks the two bounds separately.

## Eight samples for the finite-cutoff energy threshold

Under the same cutoff, gain, registration, and coefficient bounds, four pairs of scalar tail readings suffice. Use midpoint nodes \(x_j=-1+(2j-1)/4\), \(1\le j\le4\), and sample at
$$
 t_{j,\pm}=d\left(b+g\left(c+x_j\pm\frac{\pi}{4z}\right)\right).
$$
Allow each timestamp to deviate by at most \(d/[500(z+1)]\). Average the eight squared heights after division by \(A_H^2\). Under those errors the resulting statistic exceeds \(0.338\) at center zero and is below \(0.333\) at center one. The same threshold \(0.335\) therefore applies.

Put \(s_j=b+g(c+x_j)\) and \(q(s)=(1-is)^{-1}\). The bounds on \(b\), \(g\) and \(z\) put all samples, including timestamp error, inside \(|s|\le2.03\). Replacing each exact normalized tail by \(-\operatorname{Re}(e^{izs}q(s))\) costs at most \(4\epsilon/(1-\epsilon)\) in each squared reading. For this replacement, the normalized amplitude is at most one and the derivative in \(s\) is at most \(z+1\), so timestamp error contributes at most \(0.004\) to the square. Next freeze \(q(s)\) at \(q(s_j)\) in the two readings of each pair. The bound \(|q'|\le1\) makes the squared-reading error at most \(g\pi/(2z)\).

The pair average with this frozen envelope equals \(m(s_j)=|q(s_j)|^2/2\) plus
$$
 \frac12\operatorname{Re}\!\left(e^{2izs_j}q(s_j)^2\right)\cos\!\left(\frac{\pi g}{2}\right).
$$
The absolute value of the extra term is at most \(\pi|g-1|/4\). Since \(|m''|\le1\), the four midpoint values of \(m(b+g(c+x))\) differ from its integral average by at most \(g^2/96\). Each coefficient perturbation contributes at most \(0.01\) to each normalized reading by Cauchy–Schwarz. Its effect on each square is therefore at most \(0.0201\). Adding these errors and the calibration error for each center gives the certified inequalities.

## Two samples distinguish the spectral clocks

For direct classification, sample the pair at the midpoint \(x=0\), with nominal offsets \(x_\pm=\pm\pi/(4z)\) and the same timestamp, registration, gain, and coefficient errors. Use the average of the two normalized squares. The frozen-envelope calculation now gives \(m(b+gc)\). Its difference from \(m(c)\) is at most \((|b|+c|g-1|)/3\). With \(m(0)=1/2\) and \(m(1)=1/4\), the replay gives an average above \(0.458\) for center zero and below \(0.296\) for center one. The threshold \(0.335\) works for this pair.

Two is the minimum for deterministic uniform classification under the stated registration uncertainty. Consider any single nominal sample \(x\in[-1,1]\), with \(g=1\) and exact timing and coefficients. For each \(c=0,1\) separately, the allowed \(b\) makes \(zs=z(b+c+x)\) range over an interval of length \(0.02z\ge20\). It contains both a phase with \(e^{izs}=1\) and a phase with \(e^{izs}=-1\). On this interval \(|s|\le2.01\) and
\[
 \operatorname{Re}\widehat{\mu}_{v/2,H}(s)
 \ge \frac{1}{1+2.01^2}-\frac{2\epsilon}{1-\epsilon}>0 .
\]
The exact normalized tail has opposite signs at those two phases. Its continuity gives a registration with zero height in each center case. A single reading can therefore return the same number under either clock.

## The exact registration equivalence on a continuous window

Allow the nominal center \(c\) to vary in \([0,1]\). In the same finite-cutoff range, two noiseless records
\[
 x\longmapsto \frac{D_H(d(b+g(c+x)))}{A_H}
\]
agree on an open interval if and only if their gains \(g\) and their registered intercepts \(h=b+gc\) agree. This holds for \(|b|\le0.01\) and \(0.99\le g\le1.01\). Thus the underlying center compatible with a continuous record is precisely
\[
 [0,1]\cap\left[\frac{h-0.01}{g},\frac{h+0.01}{g}\right].
\]

The Gaussian decay and the zero count make each record an entire function of \(x\), by locally uniform absolute convergence. Equality on an open real interval implies equality for every real \(x\). For any real frequency \(\omega\), average the record times \(e^{-i\omega x}\) over \([-X,X]\) and let \(X\) tend to infinity. Absolute summability permits the limit through the sum. A term survives precisely at its own frequency. The positive frequencies of the record are exactly \(dg\gamma\) for \(\gamma>H\), and the coefficient at each such frequency is a nonzero real weight times \(e^{id\gamma h}\). The least positive frequency determines \(g\). Equality of all coefficients at equal gain then implies \(d\gamma(h-h')\in2\pi\mathbb Z\) for every \(\gamma>H\).

If \(h\ne h'\), all omitted positive ordinates would lie in a lattice of spacing \(2\pi/(d|h-h'|)\). Here \(|h-h'|\le1.03\) and \(d\le10^{-5}\), so the spacing exceeds two. But the explicit \(B\) bound gives
\[
 \liminf_{U\to\infty}\frac{N_+(U+2)-N_+(U)}{\log U}
 \ \ge\ \frac1\pi-2(0.1038)>0.
\]
Indeed the smooth count contributes \(1/\pi\) after dividing by \(\log U\), and the two endpoint errors contribute at most \(2(0.1038)\) in the limit. Every sufficiently high interval \((U,U+2]\) therefore contains a positive ordinate. A lattice with spacing greater than two has infinitely many empty intervals of that length. This forces \(h=h'\). Conversely, equal gains and intercepts give identical arguments at each \(x\). Varying \(b\) through its full allowed range then gives the stated set of compatible centers.

## Stable intercept and carrier phase from three signed readings

Keep the finite cutoff \(H\ge10^8\), \(z\ge1000\), \(d\le10^{-5}\) and the same coefficient and timing bounds. Allow \(c\in[0,1]\), \(|b|\le0.01\), and \(0.99\le g\le1.01\). Write \(h=b+gc\) and \(s=h+0.34g\). Take normalized signed readings \(y_-,y_0,y_+\) at nominal window coordinates
$$
 x_- = 0.34-\frac{\pi}{2z},\qquad x_0=0.34,\qquad
 x_+=0.34+\frac{\pi}{2z}.
$$
Form \(Q=-y_0+i(y_+-y_-)/2\). Clip \(|Q|\) to the range of \(a(s)=(1+s^2)^{-1/2}\) on \([0.3266,1.3634]\) and solve \(a(\widehat s)=|Q|_{\mathrm{clipped}}\) there. Then \(\widehat h=\widehat s-0.34\) satisfies
$$
 |\widehat h-h|<0.065 .
$$
The same three readings give \(\arg Q\) within \(0.03\) radians of \(zs+\arctan s\) modulo \(2\pi\). Each compatible phase branch confines \(s\) to an interval of length at most \(0.06/z\). The bound for \(\widehat h\) allows unknown gain throughout its stated range.

Write the normalized perturbed real tail at argument \(s'\) as \(-\operatorname{Re}(e^{izs'}A(s'))\), where \(A\) includes the demodulated original tail \(\widehat\mu_{v/2,H}\) and the envelope of a single coefficient perturbation shared by the three readings. For \(r=d(\gamma-H)\), let \(\nu_p\) be the probability measure on \(\gamma>H\), weighted with multiplicity by \(\exp(-pr-pr^2/(2z))\), for \(p=1,2\). The Stieltjes bound below gives \(\mathbb E_{\nu_1}r<1.002\) and \(\mathbb E_{\nu_2}r^2<0.502\). Cauchy–Schwarz for the positive ordinates and their signed conjugate pairing gives the perturbation envelope and its derivative absolute bounds \(0.01\) and \(0.01\sqrt{\mathbb E_{\nu_2}r^2}\), respectively. Thus \(|A|\le1.01\), \(|A'|<1.01\), and \(|A(s')-(1-is')^{-1}|\le0.01+2\epsilon/(1-\epsilon)\) on the observed range. The same conclusion holds for the real part of a complex perturbation, because the signed conjugate projection contracts the weighted norm.

For the moment bounds, apply the strict-tail count to \(W_{p,k}(r)=r^k e^{-pr-pr^2/(2z)}\) and divide the unnormalized sum by \(M=\ell/(2\pi d)\). For \(k=0\), its smooth part is at least \(1/p-1/(p^2z)\), using \(e^{-pr^2/(2z)}\ge1-pr^2/(2z)\) and the positive density correction before this estimate. Its Stieltjes error is bounded by
$$
 \frac{1}{M}\left[B(H)+\int_0^\infty (B(H)+r/z)p(1+r/z)e^{-pr}\,dr\right].
$$
For \(k=1,2\), the smooth part is at most the integral of \(r^k e^{-pr}(1+r/(z\ell))\). The cutoff term is zero because \(W_{p,k}(0)=0\). Bound the remaining error with \((B(H)+r/z)/M\) times the integral density \(e^{-pr}(k r^{k-1}+p r^k+pr^{k+1}/z)\). Integrating the polynomial against the exponential gives the two normalized moment bounds with the same \(B(H)/\ell<3/4\) and \(\ell>16\) as above.

To recover the complex number, first evaluate the three exact perturbed readings with zero timing error. A timestamp change contributes at most \(1.01/500\) per normalized reading, since the real trace derivative in \(s'\) is bounded by \(1.01(z+1)\). Freeze the envelope at \(s\) for the two offset readings. Each freeze changes its real reading by at most \(\|A'\|_\infty g\pi/(2z)\). If \(B=e^{izs}A(s)\), the ideal frozen quadratures are \(-y_0=\operatorname{Re}B\) and \((y_+-y_-)/2=\operatorname{Im}B\sin(\pi g/2)\). The replay bounds
$$
 |Q-e^{izs}(1-is)^{-1}|
 \ \le\ \frac{2\epsilon}{1-\epsilon}+0.01
 +\frac{\sqrt2\cdot1.01}{500}
 +\|A'\|_\infty\frac{g\pi}{2z}
 +1.01\left(1-\cos\!\left(\frac{\pi\cdot0.01}{2}\right)\right).
$$
The derivative magnitude of \(a\) on the interval is at least \(0.28053\), since it is \(s/(1+s^2)^{3/2}\) with a single maximum. Clipping preserves the error bound for the modulus. The mean value theorem and \(|0.34(g-1)|\le0.0034\) then give the claimed error for \(h\). The argument of a complex number in a disk of radius \(e<|w|\) about \(w\) differs from that of \(w\) by at most \(\arcsin(e/|w|)\). Apply this to \(w=e^{izs}(1-is)^{-1}\) and the displayed bound. The phase-branch widths follow from the lower bound \(z\) for the derivative of \(zs+\arctan s\).

The same estimator gives \(|\widehat h-h|<0.08\) when each reading can have its own coefficient perturbation within the same budget. In this case freeze the original envelope \(\phi\). The individual coefficient errors change \(Q\) by at most \(\sqrt2\cdot0.01\) by the pointwise Cauchy–Schwarz bound. The exact unperturbed tail has derivative at most \(1.002(z+1)\) in the window argument, and \(|\phi'|<1.002\). Use these bounds for timing and envelope motion, and use \(|\phi|\le1\) in the quadrature loss. The replay verifies the new intercept error using the same slope floor.

## Exact carrier aliases for any fixed number of noisy readings

Fix a positive integer \(n\) and a relative coefficient allowance \(\kappa>0\). Take \(z\to\infty\) and \(vH\log(2+H)\to0\) in the critical-window regime. For all sufficiently large \(z\) in this regime, any deterministic protocol using at most \(n\) signed scalar readings in \([-1,1]\) has two admissible registered intercepts that give identical records. This includes protocols that adapt their times or stop according to earlier readings. The two cases can have exact timing, \(g=1\), and \(b=0\), with a single signed coefficient perturbation \(c\) in one case satisfying the relative budget \(\|c\|_{\ell^2(m)}\le\kappa A_H/\sqrt{S_H}\). Their intercepts differ by an integer number of carrier periods, with a separation bounded below by a positive constant depending only on \(n\) and \(\kappa\). In particular the worst-case intercept error of a fixed finite protocol stays bounded away from zero in this regime under fixed positive coefficient allowance.

Let \(\nu_1,\nu_2\) be the normalized measures used for the moment estimates above, and let \(\phi(s)=\int e^{irs}\,d\nu_1(r)\). Start with the unperturbed intercept \(h_0=1/2\). For \(0<\Delta\le1/4\) with \(z\Delta\in2\pi\mathbb Z\), choose \(h_1=h_0+\Delta\). Run the protocol on \(h_0\) and record its distinct sample nodes \(x_1,\ldots,x_m\), with \(m\le n\). Put \(s_j=h_1+x_j\). It suffices to interpolate the complex values
$$
 f(s_j)=\phi(s_j-\Delta)-\phi(s_j)
$$
by the demodulated perturbation \(P(s_j)\). Indeed the two carrier phases are identical at every common nominal node. Real parts therefore give the same scalar observations. The deterministic protocol then uses the same later nodes and reaches the same stopping decision.

Write the perturbation envelope as \(P(s)=\int u(r)e^{irs}\,d\nu_2(r)\). If \(w_\gamma=e^{-v\gamma^2/2}\), choose positive-ordinate coefficient changes \(c_\gamma=(A_H/S_H)w_\gamma u(d(\gamma-H))\), with conjugate changes on the negative ordinates. The weighted signed coefficient norm satisfies \(\|c\|_{\ell^2(m)}=(A_H/\sqrt{S_H})\|u\|_{L^2(\nu_2)}\). This follows by expanding the norm and using \(S_H/2=\sum_{\gamma>H}m_\gamma w_\gamma^2\). The envelope has precisely the required normalization.

To control the interpolation even when nodes approach one another, use the Newton divided differences on the ordered distinct nodes. For \(0\le k<m\), write \(\mathcal D_k F=[s_1,\ldots,s_{k+1}]F\) and \(v_k(r)=\mathcal D_k(e^{ir\,\cdot})\). The Hermite–Genocchi integral formula extends \(v_k(r)\) continuously in all nodes, including when they coincide. It also gives \(|\mathcal D_k f|\le \Delta\,\mathbb E_{\nu_1}r^{k+1}/k!\). Indeed differentiation \(k\) times gives
$$
 f^{(k)}(s)=\int (ir)^ke^{irs}(e^{-ir\Delta}-1)\,d\nu_1(r).
$$
For each fixed order the moments of \(\nu_1\) are bounded along the critical-window limit. The strict-tail integration by parts with \(r^j e^{-r-r^2/(2z)}\) gives this directly. After division by \(M\), the smooth \(j\)-th moment tends to \(j!\) by dominated convergence, and the remainder is \(O_j(vH\log(2+H))\) using the same derivative bound as in the preceding section. The mass tends to one on this normalization.

On \(0\le r\le1\), set \(G_{kj}=\int_0^1v_k(r)\overline{v_j(r)}\,d\nu_2(r)\). In the limit \(\nu_2\) has density \(2e^{-2r}\), by the critical-window characteristic-function limit at squared Gaussian weights. The limiting Gram matrix is positive definite for every ordered node tuple in \([-1,2]^m\), including coincidences. To see this, the divided difference annihilates all monomials below degree \(k\) and sends the monomial of degree \(k\) to one. Hence \(v_k(r)=(ir)^k/k!+O(r^{k+1})\) near zero. The least degree with a nonzero coefficient in any linear combination proves the functions are independent on \([0,1]\). Positivity of the density gives positive definiteness. Compactness of the node tuples gives a uniform positive lower bound for the limiting least eigenvalue, for each \(m\le n\). The actual Gram matrices converge to these limiting matrices uniformly over nodes. The functions \(v_k\overline{v_j}\) on the compact interval form a compact family in the uniform norm by continuity in the nodes. Weak convergence and the absence of atoms at the endpoints for the limit give convergence on each member after restriction to \([0,1]\), and a finite uniform net gives the uniform statement.

Take \(u=\mathbf1_{[0,1]}\sum_j\alpha_j\overline{v_j}\), with \(G\alpha=(\mathcal D_k f)_k\). Then \(\mathcal D_k P=\mathcal D_k f\) for every \(k\), which gives \(P(s_j)=f(s_j)\). The squared norm is \((\mathcal D f)^*G^{-1}(\mathcal D f)\). The uniform least-eigenvalue and moment bounds give a finite constant \(C_n>0\), independent of node choices, with \(\|u\|\le C_n\Delta\) for all sufficiently far along the critical-window limit. Set \(\delta=\min(1/4,\kappa/(2C_n))\) and take
$$
 \Delta=\frac{2\pi}{z}\left\lfloor\frac{\delta z}{2\pi}\right\rfloor .
$$
Eventually \(\delta/2\le\Delta\le\delta\), and the chosen perturbation fits the allowance. The common record forces at least one of the intercept estimates to err by \(\Delta/2\ge\delta/4\).

### An explicit collision for the three-reading estimator

Under the finite-cutoff hypotheses, take the three nominal coordinates from the intercept estimator and use \(g=1\). For intercepts \(1/2\) and \(1/2+\Delta\), with \(0<\Delta\le1/4\) and \(z\Delta\in2\pi\mathbb Z\), a shared signed coefficient perturbation of normalized norm less than \(25\Delta\) exactly matches the three readings. Thus \(z\ge16000\) makes one full carrier period indistinguishable within the \(0.01\) allowance. For \(z\ge32000\), choosing the largest multiple of \(2\pi/z\) at most \(0.0004\) gives a common record with intercept separation at least \(0.0002\).

Put \(a=\pi/(2z)\), and let \(s\) be the middle argument for the shifted intercept. For the three complex interpolation values, use their middle value \(D_0\), their central first difference \(D_1\) with divisor \(2a\), and their central second difference \(D_2\) with divisor \(a^2\). The independent combinations \(D_0,\ D_0+2iD_1,\ D_0+4iD_1-2D_2\) have frequency functions \(e^{irs}p_j(r)\), with
$$
 p_0=1,\qquad p_1=1-\frac{2\sin(ar)}a,\qquad
 p_2=1-\frac{4\sin(ar)}a+\frac{4(1-\cos(ar))}{a^2}.
$$
Here we use the whole measure \(\nu_2\) in the interpolation Gram matrix. At \(a=0\) and for the limiting exponential density \(2e^{-2r}\), the polynomials \(L_0=1,L_1=1-2r,L_2=1-4r+2r^2\) have identity Gram matrix. Taylor bounds give \(|p_1-L_1|\le a^2r^3/3\) and \(|p_2-L_2|\le a^2(2r^3/3+r^4/6)\).

The finite bounds follow from the strict-tail moment estimates. For the unnormalized \(k\)-th moment divided by \(M\), the smooth approximation is \(F_{p,k}=k!/p^{k+1}\). Its smooth error is at most \(pF_{p,k+2}/(2z)+F_{p,k+1}/(z\ell)\), and the Stieltjes error uses the derivative and cutoff bounds given above. If \(E_{p,k}\) is the sum of these two errors, normalization changes the bound to
$$
 \left|\mathbb E_{\nu_p}r^k-pF_{p,k}\right|
 \le \frac{E_{p,k}+pF_{p,k}E_{p,0}}{1/p-E_{p,0}} .
$$
The replay uses these enclosures through order eight. Applying them to \(L_iL_j\) and then applying Cauchy–Schwarz to the Taylor errors gives a maximum absolute row sum for \(G-I\) below \(0.23\), so its least eigenvalue exceeds \(0.77\).

Each target combination applied to \(f\) has absolute value at most \(\Delta\mathbb E_{\nu_1}(r|p_j(r)|)\). Bound the three absolute frequency functions by \(1,\ 1+2r,\ 1+4r+2r^2\), respectively. The replay bounds the Euclidean norm of these three moment bounds divided by the square root of the Gram lower bound by \(25\). Solving the Gram system on the whole measure gives the stated perturbation cost. The conjugate choice of negative-ordinate coefficients preserves a real output.

### Conversion to a fixed absolute coefficient budget

The mass calculations for \(\nu_1,\nu_2\) also give
$$
 A_H\sim 2e^{-z/2}M,\qquad S_H\sim e^{-z}M,\qquad
 \frac{A_H}{\sqrt{S_H}}\sim 2\sqrt M.
$$
Indeed the respective smooth masses after dividing by \(M\) and removing the exponential at the cutoff tend to \(1\) and \(1/2\). Thus a fixed absolute budget \(\|c\|_{\ell^2(m)}\le\kappa_{\rm abs}\) corresponds to the vanishing relative allowance \(\kappa_{\rm abs}\sqrt{S_H}/A_H\). For this budget the same proof supplies collisions at separation of order at least \(\kappa_{\rm abs}\sqrt{S_H}/A_H\) along any critical-window limit with \(z\sqrt{S_H}/A_H\to\infty\). In fact use \(\delta=\kappa_{\rm abs}\sqrt{S_H}/(2C_n A_H)\) in the carrier-period choice. Then the worst-case error is eventually at least \(\kappa_{\rm abs}\sqrt{S_H}/(8C_n A_H)\).

## A lower bound on the sample count for carrier-period accuracy

In the finite-cutoff range above, let \(n\) be a positive integer at most \(z\), let \(\kappa\) be the relative coefficient budget in the displayed norm inequality, and suppose
$$
 d\le \frac{65536^{-n}}{1600n^2},
 \qquad
 \frac{2\pi}{z}\,2^{12n^2}\le\kappa .
$$
Every deterministic protocol of at most \(n\) signed readings admits an exact collision separated by one carrier period \(2\pi/z\). In particular its worst-case intercept error is at least \(\pi/z\). Along a critical-window regime with \(d\le z^{-\alpha}\) for some fixed \(\alpha>0\) and fixed \(\kappa>0\), to achieve worst-case error strictly below \(\pi/z\) requires \(\Omega(\sqrt{\log z})\) samples.

Use the interpolation construction for \(h_0=1/2\) and \(h_1=1/2+2\pi/z\), but restrict the perturbation to \(0<r\le\rho=64^{-n}\). Let \(m\le n\) be the number of realized distinct nodes. Scale the \(k\)-th Newton functional by \(k!/(i\rho)^k\). After removing the common frequency phase \(e^{irh_1}\) from its representer, the scaled frequency function has the form
$$
 v_k(r)=(r/\rho)^k\,\mathbb E e^{ir\xi_k},\qquad 0\le k<m,
$$
where \(\xi_k\) is a convex combination of the nominal nodes in \([-1,1]\) with uniform simplex weights. Thus for \(t\in[0,1]\), \(|v_k(\rho t)-t^k|\le\rho\).

For a polynomial \(p(t)=\sum_{k=0}^{m-1}\beta_k t^k\), expand in the orthonormal shifted Legendre polynomials \(\sqrt{2j+1}P_j(2t-1)\). The coefficient at \(t^k\) in \(P_j(2t-1)\) is \((-1)^{j-k}\binom jk\binom{j+k}k\), of absolute value at most \(8^j\). Cauchy–Schwarz on the matrix of these normalized coefficients gives
$$
 \|\beta\|_2\le n\sqrt{2n}\,8^n\|p\|_{L^2[0,1]}
 \le 32^n\|p\|_{L^2[0,1]} .
$$
The representation error in the corresponding combination of \(v_k(\rho t)\) has \(L^2[0,1]\) norm at most \(\rho\sqrt n\|\beta\|_2\), which is at most \(32^{-n}\|\beta\|_2/2\). The squared norm of that combination is therefore at least \(32^{-2n}\|\beta\|_2^2/4\).

For the normalized Gram matrix on the truncated range, first divide the raw squared-weight sum by \(M\) and remove its exponential cutoff factor. The smooth measure on \([0,\rho]\) has density \(e^{-2r-r^2/z}(1+\log(1+r/z)/\ell)\) at least \(1/2\). Thus its Gram quadratic form is at least \(65536^{-n}\|\beta\|_2^2/8\). To bound the strict Stieltjes error, set \(Q(r)=|\sum_k\beta_k v_k(r)|^2\). We have \(Q\le n\|\beta\|_2^2\), and \(|Q'|\le 2n(n/\rho+1)\|\beta\|_2^2\). These bounds follow from \(|v_k|\le1\) and \(|v'_k|\le k/\rho+1\). Integrating by parts with \(e^{-2r-r^2/z}Q\) on \((0,\rho]\), the sum of endpoint absolute values and the integral of the absolute derivative is at most \(10n^2\|\beta\|_2^2\). Since \((B(H)+\rho/z)/M<2\pi d\), the error is at most \(100dn^2\|\beta\|_2^2\). Our bound on \(d\) leaves a lower bound \(65536^{-n}\|\beta\|_2^2/16\). The total squared-weight mass divided by \(M\) after removing the cutoff factor is below one by the same zeroth-moment bound. Hence the normalized Gram least eigenvalue is at least \(65536^{-n}/16\).

For \(1\le j\le n\le z\), the first-weight moments satisfy \(\mathbb E_{\nu_1}r^j<2j!\). In the preceding moment argument the unnormalized smooth numerator is at most \(j![1+(j+1)/(z\ell)]\). The Stieltjes upper error divided by \(j!M\) before normalization is bounded by
$$
 2\pi d\left[
 \frac{B(H)}{\ell}\left(2+\frac{j+1}{z}\right)
 +\frac{2j+1+(j+1)(j+2)/z}{z\ell}\right].
$$
These give a numerator below \(1.1j!\) after division by \(M\). The zeroth mass is above \(0.99\) on the same normalization. The scaled target divided differences thus have Euclidean norm at most \(2\sqrt n\,n!\rho^{-(n-1)}\Delta\) for shift \(\Delta\). Inverting the Gram system costs at most
$$
 8\sqrt n\,n!\,256^n64^{n(n-1)}\Delta
 \ \le\ 2^{12n^2}\Delta
$$
in the normalized coefficient norm. The claimed budget therefore allows the exact collision with \(\Delta=2\pi/z\). For any fixed \(\alpha>0\), the displayed bound on \(d\) holds eventually for all \(n\) up to a sufficiently small constant times \(\sqrt{\log z}\) when \(d\le z^{-\alpha}\). The budget inequality then holds over the same range, which gives the sample-count conclusion.

## A logarithmic sample-count lower bound

Under the same finite-cutoff hypotheses and relative coefficient budget \(\|c\|_{\ell^2(m)}\le\kappa A_H/\sqrt{S_H}\), let \(1\le n\le z\) be an integer. Suppose
$$
 d\le \frac{2^{-2571n}}{200n^2},
 \qquad
 \frac{2\pi}{z}\,2^{1288n}\le\kappa .
$$
Every deterministic protocol using at most \(n\) signed readings admits two records with identical readings and intercepts separated by \(2\pi/z\). Thus the worst-case intercept error is at least \(\pi/z\). In the regime \(d\le z^{-\alpha}\) for fixed \(\alpha>0\) and fixed \(\kappa>0\), worst-case error strictly below \(\pi/z\) requires \(\Omega(\log z)\) readings.

Use the same two intercepts \(h_0=1/2\) and \(h_1=h_0+2\pi/z\), now with perturbation frequencies \(0<r\le n\). If the first run realizes \(m\le n\) distinct nominal nodes \(x_1,\ldots,x_m\), scale the \(k\)-th Newton divided difference \(\mathcal D_k\) by \(k!/(in)^k\). Remove the common phase \(e^{irh_1}\) when bounding the Gram matrix. At \(r=nt\) the resulting functions are \(v_k(nt)=t^k\mathbb E[e^{int\xi_k}]\), with \(\xi_k\in[-1,1]\) the same uniform simplex combination of the first \(k+1\) nodes.

For any coefficient vector \(\beta\), let \(F(t)=\sum_{k=0}^{m-1}\beta_k v_k(nt)\) and let \(a_j\) be its Taylor coefficients. For the functional \(\mathcal L=\sum_k\beta_k k!(in)^{-k}\mathcal D_k\) on the nominal node coordinates, \(a_j=(in)^j\mathcal L(X^j)/j!\). The Newton polynomial \(P_k(X)=\prod_{\ell=1}^k(X-x_\ell)\) satisfies \(\mathcal D_u P_k=1\) for \(u=k\) and \(0\) for \(u\ne k\). Consequently
$$
 \beta_k=\sum_{j=0}^{k} a_j\,\frac{j!}{k!}(in)^{k-j}[X^j]P_k(X).
$$
Since \(|[X^j]P_k|\le\binom{k}{j}\), the inverse matrix entries are at most \(n^{k-j}/(k-j)!\) in absolute value. The \(\ell^1\) sum of this convolution bound is at most \(e^n\). It gives \(\|(a_0,\ldots,a_{m-1})\|_2\ge e^{-n}\|\beta\|_2\).

Take \(J=256n\) and truncate \(F\) at degree \(J-1\), obtaining \(F_{<J}\). The shifted Legendre coefficient bound gives
$$
 \|F_{<J}\|_{L^2[0,1]}\ge 32^{-J}e^{-n}\|\beta\|_2
 \ge 2^{-1282n}\|\beta\|_2 .
$$
The tail in each \(v_k(nt)\) is bounded uniformly in \(0\le t\le1\) by \(\sum_{l\ge J-k}n^l/l!\). For \(l\ge255n\), \(n^l/l!\le(en/l)^l\le 2^{-6l}\). The total remainder in \(F\) is at most \(2\sqrt n\,2^{-1530n}\|\beta\|_2\), which is below \(2^{-1282n}\|\beta\|_2/2\). Hence
$$
 \|F\|_{L^2[0,1]}\ge 2^{-1283n}\|\beta\|_2.
$$

The smooth squared-weight density on \([0,n]\) is at least \(e^{-2n-n^2/z}\ge2^{-5n}\) on the normalization by \(M\) after removal of the exponential cutoff factor. With \(dr=n\,dt\), the smooth Gram quadratic form is at least \(2^{-2571n}\|\beta\|_2^2\). For the Stieltjes error, the rephased functions satisfy \(|v_k|\le1\) and \(|v_k'|\le k/n+1\le2\) on \([0,n]\). Thus the squared modulus of their linear combination is bounded by \(n\|\beta\|_2^2\), and its absolute derivative by \(4n\|\beta\|_2^2\). The Gaussian density factor is at most one and has derivative of absolute value at most four. The two endpoint terms and the derivative integral on \((0,n]\) total at most \(10n^2\|\beta\|_2^2\) before multiplying by \((B(H)+n/z)/M<2\pi d\). The error is therefore at most \(100dn^2\|\beta\|_2^2\). The bound on \(d\) and the squared-weight mass bound give a least Gram eigenvalue at least \(2^{-2572n}\) after normalization.

For \(\Delta=2\pi/z\), the \(k\)-th scaled interpolation target has absolute value at most \(\Delta n^{-k}\mathbb E_{\nu_1}r^{k+1}\le2\Delta\). This uses \(\mathbb E_{\nu_1}r^{k+1}\le2(k+1)!\) and \((k+1)!\le n^k\). The normalized coefficient cost of the Gram solution is at most \(2\sqrt n\,2^{1286n}\Delta\le 2^{1288n}\Delta\). The real readings therefore coincide along the original deterministic run. For fixed \(\alpha,\kappa>0\), both hypotheses hold eventually for \(n\) up to a sufficiently small positive constant times \(\log z\) when \(d\le z^{-\alpha}\).

Use \(c_\gamma=(A_H/S_H)e^{-v\gamma^2/2}u(d(\gamma-H))\) for the positive ordinates and \(c_{-\gamma}=\overline{c_\gamma}\) for the negative ordinates. This construction accepts every complex \(u\) in the interpolation space and yields a real signed tail. The weighted signed coefficient norm is \((A_H/\sqrt{S_H})\|u\|_{L^2(
u_2)}\).

## A polynomial lower bound for carrier-period accuracy

Keep the finite-cutoff hypotheses and the relative coefficient allowance \(\|c\|_{\ell^2(m)}\le\kappa A_H/\sqrt{S_H}\). Let \(n\) be a positive integer with
$$
 4096n\le z,\qquad dn\le2^{-31},\qquad
 \frac{2\pi}{z}\,2^{20}n^{3/2}\le\kappa .
$$
Every deterministic protocol with at most \(n\) signed scalar readings has two identical records at intercepts separated by one carrier period \(2\pi/z\). The worst-case intercept error is at least \(\pi/z\). In particular, for fixed \(\alpha>0\) and \(\kappa>0\) with \(d\le z^{-\alpha}\), error strictly below \(\pi/z\) requires \(\Omega(z^{\min(\alpha,\,2/3)})\) readings.

### Relative control of the finite-cutoff Gram matrix

Use the preceding Newton functions \(v_k\), scaled by \(k!/(in)^k\) and with the common intercept phase removed. For a coefficient vector \(\beta\) of length \(m\le n\), put \(F(t)=\sum_k\beta_k v_k(nt)\) and \(W(t)=e^{-nt-n^2t^2/(2z)}F(t)\). Here \(\|\cdot\|_2\) on functions is the norm on \([0,1]\). The Newton and Legendre argument gives \(\|F\|_2\ge2^{-1283n}\|\beta\|_2\). On the real interval the Gaussian factor gives \(\|W\|_2\ge2^{-1286n}\|\beta\|_2\).

To control the counting error relative to \(\|W\|_2^2\), take the Taylor polynomial \(P\) of \(W\) of degree less than \(J=2048n\). On the complex circle \(|t|=2\), \(v_k(nt)=t^k\mathbb E[e^{int\xi_k}]\) and \(n\le z\) give \(|W(t)|\le \sqrt n\,2^n e^{6n}\|\beta\|_2\le2^{11n}\|\beta\|_2\). Cauchy's coefficient bounds give
$$
 \|W-P\|_\infty\le 2\cdot2^{11n-J}\|\beta\|_2,\qquad
 \|(W-P)'\|_\infty\le 2(J+1)2^{11n-J}\|\beta\|_2.
$$
Both are at most \(\|W\|_2\). Thus \(\|P\|_2\le2\|W\|_2\). The shifted orthonormal Legendre basis gives \(\|P\|_\infty\le J\|P\|_2\) and \(\|P'\|_2\le2J^2\|P\|_2\). For the first estimate, sum \(2j+1\) using \(|P_j|\le1\) on \([-1,1]\). For the second, the derivative of the \(j\)-th normalized shifted basis polynomial has squared norm \(2(2j+1)j(j+1)\). This follows by expanding \(P'_j\) in \(P_k\) on \([-1,1]\) using the endpoint values and integration by parts. The coefficients are \(2k+1\) for \(k<j\) of opposite parity, giving \(\int_{-1}^1(P'_j)^2=j(j+1)\). Cauchy–Schwarz then gives the derivative estimate. It follows that
$$
 \|W\|_\infty\le3J\|W\|_2,\qquad \|W'\|_2\le5J^2\|W\|_2 .
$$

On the range \(0<r\le n\), the smooth Gram form after division by \(M\) and removal of the exponential cutoff factor is at least \(n\|W\|_2^2\). For the Stieltjes error, use \(t=r/n\) and integrate \(|W(t)|^2\) against the count remainder. The two endpoints contribute at most \(18J^2\|W\|_2^2\). The derivative integral contributes at most \(2\|W'\|_2\|W\|_2\le10J^2\|W\|_2^2\). Multiplication by \((B(H)+n/z)/M<2\pi d\) bounds the total error by \(56\pi d J^2\|W\|_2^2\). This is at most \(\tfrac12 n\|W\|_2^2\) when \(dn\le2^{-31}\). The total squared-weight mass is at most one on this normalization. The Gram matrix on \((0,n]\) for \(\nu_2\) therefore has least eigenvalue at least \(2^{-2573n}\).

### Rephasing the main part of the tail

Write \(\mu=M^{-1}\sum_{\gamma>H}m_\gamma\delta_{d(\gamma-H)}\) and \(Z_p=\int e^{-pr-pr^2/(2z)}\,d\mu\), so \(d\nu_p=Z_p^{-1}e^{-pr-pr^2/(2z)}\,d\mu\), \(Z_1>0.99\), and \(Z_2<1\). For \(\Delta=2\pi/z\) the required envelope correction is
$$
 f(s)=\int (e^{-ir\Delta}-1)e^{irs}\,d\nu_1(r).
$$
Set \(R=4096n\) and use the part \(0<r\le R\) exactly by taking
$$
 u_0(r)=\mathbf1_{(0,R]}(r)\,\frac{Z_2}{Z_1}e^{r+r^2/(2z)}(e^{-ir\Delta}-1).
$$
Its squared \(L^2(\nu_2)\) norm is at most \((Z_2/Z_1^2)\Delta^2\int_{(0,R]}r^2\,d\mu\). Because \(R\le z\), the smooth density of \(\mu\) is at most two on this interval. Applying the count remainder to \(r^2\) incurs an error of at most \(4\pi d R^2\), including the endpoint at \(R\). The integral of \(r^2\) is therefore at most \(R^3\). This gives \(\|u_0\|_{L^2(\nu_2)}\le2\Delta R^{3/2}\).

The remaining correction from \(r>R\) only needs interpolation at the realized nodes. After scaling the \(k\)-th functional by \(k!/(in)^k\), its target has absolute value at most
$$
 \Delta e^{-R/2} n^{-k}\,\mathbb E_{\nu_1}[r^{k+1}e^{r/2}]
 \le \Delta e^{-R/2}2^{n+2}.
$$
For the last inequality the strict-tail moment estimate gives \(\mathbb E_{\nu_1}[r^j e^{r/2}]\le2^{j+2}j!\) for \(1\le j\le n\). Indeed apply the count bound to \(r^j e^{-r/2-r^2/(2z)}\). The smooth numerator divided by \(M\) is at most \(2^{j+1}j![1+2(j+1)/(z\ell)]\). The Stieltjes error as a multiple of \(2^{j+1}j!\) is at most
$$
 2\pi d\left[
 \frac{B(H)}{\ell}\left(1+\frac{2(j+1)}{z}\right)
 +\frac{2j+1+4(j+1)(j+2)/z}{z\ell}\right].
$$
Together with \(Z_1>0.99\) these bounds prove the tilted moment estimate. Also \((k+1)!\le n^k\).

Solve the residual interpolation on \((0,n]\) using the Gram eigenvalue bound above. Its solution \(u_1\) has norm at most \(2^{1287n}\sqrt n\,\Delta e^{-2048n}2^{n+2}\le\Delta\). Thus \(\|u_0+u_1\|\le(2R^{3/2}+1)\Delta\le 2^{20}n^{3/2}\Delta\), within the coefficient allowance. The envelope values coincide after rephasing at all realized samples. The carrier shift is an integer period, so the signed readings and deterministic adaptive decisions agree. The three hypotheses hold for all positive integers \(n\) up to a sufficiently small fixed multiple of \(z^{\min(\alpha,2/3)}\) under \(d\le z^{-\alpha}\), proving the final claim.

### Realization in the signed coefficient model

Use the positive-ordinate interpolation space of the carrier-alias construction. Put \(w_\gamma=e^{-v\gamma^2/2}\), \(r_\gamma=d(\gamma-H)\) for \(\gamma>H\), and \(u=u_0+u_1\). On the positive ordinates take \(c_\gamma=(A_H/S_H)w_\gamma u(r_\gamma)\). On the negative ordinates take \(c_{-\gamma}=\overline{c_\gamma}\). The symmetry of the weights and multiplicities gives
$$
\begin{aligned}
\sum_{|\gamma|>H}m_\gamma|c_\gamma|^2
 &=2\frac{A_H^2}{S_H^2}\sum_{\gamma>H}m_\gamma w_\gamma^2|u(r_\gamma)|^2\\
 &=\frac{A_H^2}{S_H}\int |u|^2\,d\nu_2 .
\end{aligned}
$$
Here \(\nu_2\) has masses \(2m_\gamma w_\gamma^2/S_H\) on the positive side. In particular the paired coefficients obey the stated signed budget with its original constant. Their change in the normalized signed reading is the real projection of \(e^{izs}P(s)\), with the same overall sign as the original reading and \(P(s)=\int u(r)e^{irs}\,d\nu_2(r)\). At each real \(s\) the negative-ordinate contribution is the conjugate of the positive-ordinate contribution. Thus matching the positive complex envelope suffices for the actual scalar reading.

Run the adaptive protocol on the unperturbed intercept \(h_0=1/2\) and take its realized distinct nominal nodes \(x_j\). Put \(h_1=h_0+\Delta\), \(g=1\), \(b=0\), and \(s_j=h_1+x_j\). Both intercepts are admissible by \(z\ge4096\). The interpolant has \(P(s_j)=\phi(s_j-\Delta)-\phi(s_j)\), where \(\phi\) is the unperturbed positive envelope. Since \(e^{iz(s_j-\Delta)}=e^{izs_j}\), the two complex carrier expressions agree at those nodes and their real projections agree. Induction on the sample order then reproduces the realized nodes and the stopping decision. The same paired coefficient sequence is used at every sample.

## The prime-window scale before spectral compensation

Let \(G_v(t)=(2\pi v)^{-1/2}e^{-t^2/(2v)}\) and let \(P_v\) be the Gaussian reading of the full bilateral measure with mass \(\Lambda(N)/\sqrt N\) at each of \(\pm\log N\). In the finite-cutoff critical window, uniformly for \(|s|\le2.03\), its uncorrected reading satisfies
$$
 0\le \frac{P_v(ds)}{A_H}\le 2\sqrt z\,e^{-2\cdot10^9 z}.
$$
This bound applies to the prime-power reading before subtracting the pole and gamma terms and the retained zero harmonics. [Bilateral prime-window normalization and explicit formula](ch03-s04-s04-prime-frequency-clock-filters.md)

To prove the bound, write \(t=ds\) and \(a=\log2-|t|\). Here \(a^2/2>0.24\) and \(a/v>2\), since \(d\le10^{-5}\) and \(v=d^2/z\le10^{-13}\). For either sign of \(\log N\), the squared distance to \(t\) is at least \((a+\log(N/2))^2\). Therefore the Gaussian exponential is bounded by \(e^{-a^2/(2v)}(2/N)^2\). The weight \(\Lambda(N)/\sqrt N\) is bounded by \(\log N/\sqrt N\le2/e<1\). Summing \(\sum_{N\ge2}N^{-2}\le1\) on both sides gives
$$
 P_v(t)\le 8v^{-1/2} e^{-0.24/v}.
$$
The strict-tail mass bound gives \(A_H=2M e^{-z/2}Z_1\) with \(Z_1>0.99\). Since \(d/\sqrt v=\sqrt z\) and \(M=\ell/(2\pi d)\) with \(\ell>16\), the preceding upper bound divided by \(A_H\) is at most \(2\sqrt z\,e^{z/2-0.24/v}\). Finally \(z/2-0.24/v\le-2\cdot10^9z\).

In particular, a raw prime reading with additive error budget \(2A_H\sqrt z\,e^{-2\cdot10^9z}\) or greater can report zero throughout the calibrated window for either route. For a compensated spectral reading, the explicit formula identifies \(D_H\) with \(P_v\) minus the pole and gamma background and the retained zero harmonics. The distinction between these measured quantities determines the error budget to which the spectral estimates apply.

## Continuous registration remains identifiable with shared coefficient perturbations

Keep a single fixed \(H,v\) in the finite-cutoff range, exact sample times, \(|b|\le0.01\), \(0\le c\le1\), and \(0.99\le g\le1.01\). Allow a common coefficient perturbation \(c_\gamma\) of finite weighted signed \(\ell^2\) norm, with conjugate pairing on negative ordinates. A complete signed record on any open interval determines \(g\), \(h=b+gc\), and every coefficient indexed by a distinct ordinate. The compatible values of the nominal center remain \([0,1]\cap[(h-0.01)/g,(h+0.01)/g]\).

Gaussian decay makes the perturbed record entire, by Cauchy–Schwarz and locally uniform absolute convergence. Thus equal records on an open interval agree for every real nominal time. As before, averaging against \(e^{-i\omega x}\) over increasingly long intervals determines each coefficient \(C(\omega)\) of the signed record. Finite weighted norm implies \(c_\gamma\to0\), since every multiplicity is at least one. In particular only finitely many positive frequency coefficients can vanish. At all sufficiently large positive frequencies \(\omega=dg\gamma\), the magnitude is \(m_\gamma e^{-v\gamma^2/2}|1+c_\gamma|/A_H\). The growth bound \(m_\gamma\le N_+(\gamma)=O(\gamma\log\gamma)\) gives
$$
 \lim_{\omega\to\infty,\ C(\omega)\ne0}
 \frac{-2\log |C(\omega)|}{\omega^2}
 =\frac{v}{d^2g^2}=\frac{1}{zg^2}.
$$
This determines the positive gain even when some frequencies near the cutoff have been removed by perturbation.

For two equal records, equality at a common gain now forces \(e^{id\gamma(h-h')}=(1+c'_\gamma)/(1+c_\gamma)\to1\) along the sufficiently large positive ordinates. If \(\tau=d(h-h')\ne0\), choose arbitrarily large \(U\) with \(\tau U\equiv\pi\bmod 2\pi\). Every sufficiently large \((U,U+2]\) contains an ordinate, by the explicit zero-count bound already used above. Since \(2|\tau|\le2.06\cdot10^{-5}\), the phases at these ordinates stay near \(-1\), contradicting convergence to one. Hence the registered intercepts agree. Equal Fourier coefficients at the same phase and gain then determine \(1+c_\gamma\), including the value zero at each missing frequency. The nominal-center interval follows by varying \(b\) while preserving \(h\).

### A stability bound even for continuous records

Let \(\Delta=2\pi/z\), fix \(\kappa>0\), and put \(R=\min\{z,(\kappa/(2\Delta))^{2/3}\}\). Suppose \(R\ge1\). There are two full records with signed coefficient allowance \(\|c\|_{\ell^2(m)}\le\kappa A_H/\sqrt{S_H}\), exact timing, \(b=0\), and \(g=1\), whose intercepts differ by \(\Delta\). Their normalized signed traces differ uniformly by at most
$$
 8\Delta e^{-R/2}.
$$
An additive uniform amplitude allowance of \(4\Delta e^{-R/2}\) is therefore sufficient to give them a common full record, by reporting the mean of the two traces.

Use the rephasing perturbation \(u_0\) on \(0<r\le R\) from the finite collision proof. Its norm is at most \(2\Delta R^{3/2}\le\kappa\). The carrier is unchanged by the full period, and the entire remaining difference has absolute value at most
$$
 \Delta\int_{r>R}r\,d\nu_1(r)
 \le \Delta e^{-R/2}\mathbb E_{\nu_1}[r e^{r/2}]
 \le 8\Delta e^{-R/2}.
$$
The tilted first-moment bound is uniform in the finite-cutoff range. For fixed \(\kappa\) and large \(z\) this gives \(R=(\kappa z/(4\pi))^{2/3}\). Hence stability at carrier-period precision can require an amplitude tolerance exponentially small in \(z^{2/3}\), including when the full continuous record is available.

## Sharp separation on the full real line

Fix relative coefficient budgets \(\kappa_0,\kappa_1\ge0\) with \(K=\kappa_0+\kappa_1>0\). Let \(z\to\infty\) and \(d\log(2+H)\to0\) within the finite-cutoff range. Set \(b=0\), \(g=1\), \(\Delta=2\pi/z\), \(h_0=1/2\), and \(h_1=h_0+\Delta\). Let \(\epsilon_*\) be the infimum of the uniform distance on the full real line between two normalized signed records at these intercepts, allowing each record its stated shared coefficient budget \(\|c^{(i)}\|_{\ell^2(m)}\le\kappa_i A_H/\sqrt{S_H}\). Then
$$
 R_*=\left(\frac{6K^2}{\Delta^2}\right)^{1/3},
 \qquad
 \lim\frac{-\log\epsilon_*}{R_*}=1 .
$$
The construction in the upper bound holds on every finite observation window. The lower bound uses observations on the full real line.

### The cost of cancelling a frequency interval

Use \(r=d(\gamma-H)\), the measure \(\mu\) and masses \(Z_p\) above, and \(d\nu_p=Z_p^{-1}e^{-pr-pr^2/(2z)}\,d\mu\). In this regime \(Z_1\to1\) and \(Z_2\to1/2\). Translate the nominal time by \(h_1\), writing \(s=x+h_1\). Since \(z\Delta=2\pi\), the normalized signed difference becomes the real part, with an overall minus sign, of the carrier \(e^{izs}\) times the transform of \((w+v)d\nu_2\), where
$$
 w(r)=\frac{Z_2}{Z_1}e^{r+r^2/(2z)}(e^{-ir\Delta}-1),
 \qquad
 v(r)=e^{-ir\Delta}u_0(r)-u_1(r).
$$
The envelopes \(u_i\) have norms at most \(\kappa_i\) in \(L^2(\nu_2)\) by the signed coefficient conversion. Hence \(\|v\|\le K\). Conversely, every \(v\) in that ball can be written in the displayed form by splitting it in the proportions \(\kappa_0/K\) and \(\kappa_1/K\), with the required phase in \(u_0\).

If \(R\) is a fixed positive multiple of \(R_*\), then \(R\to\infty\), \(R/z\to0\), and \(\Delta R\to0\). For any fixed continuously differentiable \(\chi\) on \([0,1]\), the measure in \(y=r/R\) on \(0<y\le1\), normalized by \(R\), integrates \(\chi\) to \(\int_0^1\chi(y)\,dy+o(1)\). Indeed the smooth density in \(r\) is \(1+\log(1+r/z)/\ell\). Integration by parts bounds the absolute error in the unnormalized integral by \((B(H)+R/z)(2\|\chi\|_\infty+\int_0^1|\chi'(y)|\,dy)/M\). Consequently,
$$
 \int_{(0,R]}|w(r)|^2\chi(r/R)\,d\nu_2(r)
 =\frac{\Delta^2 R^3}{2}\left(\int_0^1y^2\chi(y)\,dy+o(1)\right).
$$
Here the Gaussian weights cancel exactly in \(|w|^2d\nu_2\) and \(|e^{-ir\Delta}-1|^2=(r\Delta)^2(1+o(1))\) uniformly for \(0<r\le R\).

For \(0<\eta<1\), choose \(R=(1-\eta)R_*\) and \(v=-w\mathbf1_{(0,R]}\). The norm tends to \(K(1-\eta)^{3/2}\), so the two budgets suffice. The uniform difference is bounded by \(\Delta\int_{r>R}r\,d\nu_1(r)\le C\Delta(R+1)e^{-R}\). For this bound the smooth density gives the integral of \(r e^{-r}(1+r/(z\ell))\) on \(r>R\). Integration by parts for the count remainder uses the derivative bound \((1+r+r^2/z)e^{-r}\) and the endpoint contribution at \(R\). The inequality \(B(H+r/d)\le B(H)+r/z\), together with \(R\le z\), bounds that error by \(C d(R+1)e^{-R}\). The mass \(Z_1\) stays bounded below.

### A separating Fourier test

Choose \(R=(1+\eta)R_*\). Take a fixed smooth function \(\chi\) supported in \((0,1)\) with \(0\le\chi\le1\), sufficiently close to one in the weighted integral that \(3(1+\eta)^3\int_0^1y^2\chi(y)^2\,dy>1\). Set \(a(r)=w(r)\chi(r/R)\). The norm formula shows that \(\|a\|\) eventually exceeds \(K\) by a fixed positive amount. For any admissible difference envelope,
$$
 \operatorname{Re}\int(w+v)\overline a\,d\nu_2
 \ \ge\ \|a\|^2-K\|a\|.
$$
Indeed \(0\le\chi^2\le\chi\), and Cauchy–Schwarz bounds the contribution of \(v\).

Take the inverse Fourier transform \(L\) of \(Q\) defined by \(Q(z+r)=\overline{a(r)}\) for \(0<r<R\), and zero elsewhere. With the convention \(\int L(s)e^{i\omega s}\,ds=Q(\omega)\), integrating the real signed difference against \(L\) recovers \(-\tfrac12\int(w+v)\overline a\,d\nu_2\). The negative-frequency part contributes zero because \(Q\) is supported above \(z\). All spectra are absolutely summable. The transform bound from the integral formula and two integrations by parts gives \(\|L\|_1\le(\|Q\|_1+\|Q''\|_1)/\pi\). On the support of \(Q\), the exponential factor of \(w\) is bounded by \(e^{R+R^2/(2z)}\) and its first two derivatives cost a constant multiple since \(R/z\le1\). Thus \(\|L\|_1\le C_\chi R e^{R+R^2/(2z)}\), with \(R^2/z=o(R)\). The positive lower bound for the recovered scalar gives \(\epsilon_*\ge\exp(-(1+\eta)R_*+o(R_*))\). The construction gives \(\epsilon_*\le\exp(-(1-\eta)R_*+o(R_*))\). Letting \(\eta\) decrease to zero proves the limit.

## The same exponential order on a finite window

Use the two intercepts, budgets, and \(R_*\) from the full-line result. Let \(\epsilon_I\) be the infimum of the uniform distance when the record is observed on the nominal interval \([-1,1]\). Then
$$
 \liminf\frac{-\log\epsilon_I}{R_*}\ge1,\qquad
 \limsup\frac{-\log\epsilon_I}{R_*}\le\frac{9}{4\theta},
 \qquad
 \theta=\frac{\sqrt3}{3(\cosh(4\pi)+1/2)}>0 .
$$
In particular the finite-window distance is \(\exp[-\Theta(z^{2/3})]\) for fixed \(K>0\). The first inequality follows by restricting the earlier full-line construction.

### Propagation into a fixed strip

For a pair of admissible records, write \(D(s)\) for the signed difference after translation by \(h_1\), and put \(F(\zeta)=e^{-iz\zeta}D(\zeta)\) for complex \(\zeta\). These are entire by the Gaussian decay. At \(\zeta=t-iy\), with \(0\le y\le3/4\), the positive-frequency term of \(F\) has envelope \((w+v)e^{yr}d\nu_2\). Its absolute integral is at most
$$
 2\int e^{3r/4}\,d\nu_1(r)
 +K\left(\int e^{3r/2}\,d\nu_2(r)\right)^{1/2}.
$$
The negative-frequency term has the factor \(e^{-(2z+r)y}\) and is bounded by the untilted integrals \(\int d
u_1=\int d
u_2=1\) and Cauchy–Schwarz. Both tilted masses in this bound are uniformly bounded by the strict-tail count. After multiplication by the tilt, their Gaussian weight has a linear decay rate of \(1/4\) or \(1/2\), respectively. The smooth integrals are bounded by the exponential integrals with density factor \(1+r/(z\ell)\). The count remainder is bounded by integration by parts against the same rates and a polynomial of degree at most two. The masses \(Z_1,Z_2\) stay bounded below. In particular \(|F|\le C_K\) throughout the closed strip, with \(C_K\ge1\).

If the measured distance is \(\epsilon\) on \([-1,1]\), the top boundary of the strip has \(|F|\le\epsilon\) on \([h_1-1,h_1+1]\), which contains \([0,1]\). Apply the harmonic-measure form of the two-constants theorem to the subharmonic function \(\log|F|\) in the strip of height \(3/4\), with its limiting interpretation at zeros. The bound on the entire strip supplies a finite constant on the remainder of the boundary. At the line of depth \(a=1/2\), the harmonic measure of \([0,1]\) at \(|t|\le2\) is at least \(\theta\). In fact the top-boundary Poisson kernel is \(\sin(\pi a/B)/(2B[\cosh(\pi(t-x)/B)-\cos(\pi a/B)])\) for \(B=3/4\). On the indicated interval \(|t-x|\le3\), so its integral over \(0\le x\le1\) has the stated lower bound. Thus \(|F(t-ia)|\le C_K^{1-\theta}\epsilon^\theta\) for \(|t|\le2\). For \(\epsilon\ge C_K\) the claimed lower bound is immediate.

### A test concentrated inside the propagated window

Set \(R=2R_*\) and let
$$
 \chi_R(r)=\frac1{\sqrt{2\pi R}}\int_0^R e^{-(r-u)^2/(2R)}\,du,\qquad
 q(r)=\frac{Z_2}{Z_1}(e^{ir\Delta}-1)e^{r/2+r^2/(2z)}\chi_R(r)
$$
for all real \(r\). The factor \(\chi_R\) lies in \([0,1]\) and tends uniformly to one on \([R/4,3R/4]\). For \(A(r)=w(r)\chi_R(r)\) at \(r>0\), the cancellation of the Gaussian weights and the strict count estimate show \(\|A\|_{L^2(\nu_2)}^2\ge(13/4+o(1))K^2\). In fact the contribution from this central subinterval alone is, to relative error \(o(1)\), \((\Delta^2 R^3/2)\int_{1/4}^{3/4}y^2\,dy=(13/4)K^2\). Thus \(\operatorname{Re}\int(w+v)\overline A\,d\nu_2\) is bounded below by a fixed positive constant, using \(\chi_R^2\le\chi_R\) as before.

Since \(R<z\) eventually, the Gaussian decay of \(\chi_R\) dominates \(e^{r^2/(2z)}\) at both ends of the real line. In particular \(q\) and its derivatives are integrable and \(A\in L^2(
u_2)\). Define \(L\) by \(\int L(t)e^{iut}\,dt=q(u)\). The negative contribution when integrating \(F(t-ia)L(t)\) uses \(q(-2z-r)\) and is \(o(1)\). For \(u<0\) we have \(\chi_R(u)\le\sqrt{R/(2\pi)}\,e^{-u^2/(2R)}\), so \(|q(u)|\le C\sqrt R\) once \(R<z\). The additional factor \(e^{-(2z+r)a}\) then proves the estimate. The positive contribution is precisely \(-\tfrac12\int(w+v)\overline A\,d\nu_2\), since \(q(r)e^{ar}=\overline A(r)\) at \(r>0\). The absolute value of the total integral is therefore bounded below uniformly.

For the size of \(L\), complete the square in each Gaussian of \(\chi_R\) before taking the inverse Fourier transform. The variance in frequency is \(V=(1/R-1/z)^{-1}\). For integration parameter \(u\in[0,R]\), the Gaussian prefactor is at most \(e^{9V/8}\) because the linear term has coefficient \(1/2+u/R\le3/2\). The multiplier \(e^{ir\Delta}-1\) gives the difference of two kernels centered at \(\Delta\) and zero. Since \(V/R\to1\), this gives the pointwise majorant
$$
 |L(t)|\le C R e^{9V/8}
 \left(e^{-V(t-\Delta)^2/2}+e^{-Vt^2/2}\right).
$$
Consequently \(\|L\|_1\le C\sqrt R e^{9V/8}\), and \(\int_{|t|>2}|L(t)|\,dt=o(1)\). For the latter use \(|t-\Delta|\ge7/4\) outside \([-2,2]\) for large \(z\), and \(49/32>9/8\). Combining the bound on \(F\) on the propagated interval with its uniform strip bound outside it, the separating integral has absolute value at most \(C_K^{1-\theta}\epsilon^\theta\|L\|_1+o(1)\). The positive lower bound gives \(-\log\epsilon\le(9/(4\theta)+o(1))R_*\), uniformly over admissible pairs. This proves the finite-window limit bounds.

### Consequence for an amplitude-error budget

The full-line and finite-window arguments apply to any sequence \(\Delta=2\pi j/z\to0\) with positive integers \(j\). This gives \(R_*\to\infty\), \(R_*/z\to0\), and \(R_*\Delta\to0\), which are the properties used in the proof.

Let \(E\to0\) be an additional uniform additive amplitude error on the normalized traces, with \(\log(1/E)=o(z^{2/3})\). Take \(\Delta\) to be the greatest carrier-period multiple at most \(K(\log(1/E))^{-3/2}\). The hypothesis makes the rounding negligible, so \(R_*\sim 6^{1/3}\log(1/E)\). The full-line construction yields a pair with trace distance \(o(E)\) and intercept distance asymptotic to \(K(\log(1/E))^{-3/2}\). Reporting the average of the two traces gives the same observations within the allowed error. Thus the worst-case intercept error is at least \((1/2+o(1))K(\log(1/E))^{-3/2}\). Conversely, among carrier-period shifts \(\Delta\to0\), the finite-window lower bound forces \(\Delta=O(K(\log(1/E))^{-3/2})\) for any such pair whose trace distance is at most \(2E\).

### A smaller finite-window exponent constant

The same argument improves the upper limit for \(-\log\epsilon_I/R_*\) to
$$
 \Omega_0^{-1},\qquad
 \Omega_0=\frac12\left(\tanh\frac{\pi}{4}+\tanh\frac{3\pi}{4}\right).
$$
In particular \(\Omega_0^{-1}<1.23\). This holds for the same fixed pair of reference intercepts and for the small carrier-period shifts above.

Fix \(0<\beta<1/16\), take strip height \(B=1-\beta^2\), line depth \(a=1-\beta\), and propagation radius \(L=\sqrt\beta\). The analytic strip bound is uniform for fixed \(\beta\), since the tilted weights still decay at linear rates \(1-B\) and \(2(1-B)\). For all large \(z\), the top observed interval contains \([-1/2+\sqrt\beta,3/2-\sqrt\beta]\). Let \(\theta_\beta\) be the least harmonic measure of that interval over \(|t|\le L\) at depth \(a\). In the strip Poisson kernel, \(\sin(\pi a/B)/\beta\to\pi\) and \(\cos(\pi a/B)\to-1\). The kernel divided by \(\beta\) thus tends uniformly on the bounded coordinates in question to \(\pi/[2(\cosh(\pi x)+1)]\). Integrating over the limiting interval gives \(\theta_\beta/\beta\to\Omega_0\).

Choose any fixed \(\eta>0\), now take \(R=(1+\eta)R_*\) and use a Gaussian of variance \(4R\) in the smoothed cutoff \(\chi_R\). The continuous norm lower estimate on any interior subinterval of \([0,R]\), followed by expanding that subinterval to \([0,R]\), gives \(\liminf \|w\chi_R\|\ge K(1+\eta)^{3/2}>K\). In the multiplier \(q\) the linear factor \(r/2\) becomes \(\beta r\). In each Gaussian, put \(\sigma^2=4R\) and \(V=(1/\sigma^2-1/z)^{-1}\). The exact pre-exponential logarithm is
$$
 \frac V2\left(\beta+\frac{u}{\sigma^2}\right)^2-\frac{u^2}{2\sigma^2},
 \qquad 0\le u\le R .
$$
It is increasing in \(u\), and its maximum is \((\beta+2\beta^2+o(1))R\) since \(V/\sigma^2\to1\). The integrated Fourier kernel therefore has \(L^1\) norm at most \(\exp[(\beta+2\beta^2+o(1))R]\). Outside \([-L,L]\) the two Gaussian factors centered at \(0,\Delta\) give the extra exponent \(-(2\beta+o(1))R\). Since \(\beta+2\beta^2<2\beta\), the outside integral tends to zero. The negative frequencies still contribute \(o(1)\) by \(4R<z\) and the exponential damping at depth \(a\).

Applying the separating integral with this strip gives
$$
 \limsup\frac{-\log\epsilon_I}{R_*}
 \le (1+\eta)\frac{\beta+2\beta^2}{\theta_\beta}.
$$
After the limit in the finite-cutoff sequence, let \(\eta\) and \(\beta\) decrease to zero. This gives the claimed constant.

### A linear number of fixed readings preserves the binary separation

For the pair of carrier-period hypotheses in this section, let \(J=\lceil4z\rceil\), \(N=8J\), and sample at \(x_j=\cos(\pi j/N)\), \(0\le j\le N\). These nodes give a uniform separation of at least \(\tfrac12e^{-1.23R_*}\) between the two noiseless sample vectors for all sufficiently large \(z\), with each record allowed its shared coefficient perturbation. Thus no two such explanations fit the same measurements at a per-reading additive error strictly below \(\tfrac14e^{-1.23R_*}\).

In fact a norm estimate applies to every pair of allowed signed traces, including variable \(g\), on the nominal interval. Let \(f\) be their difference. On the Bernstein ellipse of radius \(3/2\) around \([-1,1]\), the imaginary part of \(x\) is at most \(5/12\) in magnitude. Since \(g\le1.01\), the imaginary part of \(h+gx\) is at most \(1/2\) in magnitude. The Gaussian-tail and Cauchy–Schwarz estimates with tilt \(1/2\) then give \(|f(x)|\le C_K e^{z/2}\), where \(C_K\) is uniform over the admissible perturbations and registrations. The Chebyshev polynomial truncation \(P\) of degree \(J\) has
$$
 \|f-P\|_\infty\le4C_K e^{z/2}(3/2)^{-J}\le 4C_K e^{-z}.
$$
This follows by expanding \(f((w+w^{-1})/2)\) on the ellipse and applying Cauchy's coefficient bound. The last inequality uses \(4\log(3/2)>3/2\).

The trigonometric polynomial \(P(\cos\theta)\) has degree at most \(J\). Bernstein's inequality bounds its derivative by \(J\|P\|_\infty\). Every point of \([0,\pi]\) is within \(\pi/(2N)\) of a sampled angle, so \(\max_j|P(x_j)|\ge(1-\pi/16)\|P\|_\infty\). Consequently
$$
 \max_j |f(x_j)|\ge\tfrac34\|f\|_{\infty,[-1,1]}-8C_K e^{-z}.
$$
For the two carrier-period hypotheses we already have \(\|f\|_\infty\ge e^{-1.23R_*}\) eventually. Since \(R_*=O(z^{2/3})\), the polynomial approximation error is negligible on that scale. This proves the claimed finite separation and error budget.

## An effective finite-grid certificate for unknown gain

Fix \(H,v\) in the finite-cutoff range and the shared relative budget \(\kappa\). Assume certified real data for the strict cutoff and finite ordinate enclosures, including multiplicities, so that Gaussian sums can be evaluated with rigorous remainder bounds. The method below terminates for any prescribed positive intercept accuracy and allows \(0.99\le g\le1.01\). Its returned grid size depends on the fixed spectral input.

Write a normalized signed trace with parameters \(p=(h,g)\) as \(f_p+L_g u\), with \(f_p\) its unperturbed trace and \(L_g\) the linear map from the real Hilbert space of weighted conjugate-paired coefficients with \(\|u\|\le\kappa\). This representation absorbs the intercept phase by an isometry. On a finite grid \(X=(x_1,\ldots,x_N)\), the row covariance \(G_g=L_g L_g^*\) has entries
$$
 (G_g)_{ij}=\frac1{S_H}\sum_{|\gamma|>H}m_\gamma e^{-v\gamma^2}
 \cos\!\big(dg\gamma(x_i-x_j)\big).
$$
For another parameter \(q=(h',g')\), put \(a=(f_p-f_q)|_X\) and \(B(u,w)=(L_gu-L_{g'}w)|_X\). Then
$$
 Q_X(p,q)=a^\mathsf T(2I+G_g+G_{g'})^{-1}a
 =\min_{u,w}\left(\|u\|^2+\|w\|^2+\tfrac12\|a-B(u,w)\|^2\right).
$$
Completing the square gives the minimizer \(B^*(2I+BB^*)^{-1}a\). Any common reported vector with per-reading additive error \(\sigma\) therefore implies \(Q_X\le2\kappa^2+2N\sigma^2\).

For fixed target intercept diameter \(\eta>0\), use nested dyadic grids \(X_r\) in \([-1,1]\). When \(|h-h'|\ge\eta/2\), \(Q_{X_r}(p,q)\) increases to infinity. Otherwise bounded minimum values give a weak limit of the minimizing coefficient pairs. Its residual has a bounded squared sum over all distinct dyadic nodes, by passing to the limit on each finite grid. Since the residual is continuous, a nonzero residual on any interval would violate that bound. The resulting continuous equality at distinct intercepts contradicts the continuous identifiability proved above. The divergence is uniform over the compact set of parameter pairs with \(|h-h'|\ge\eta/2\), since the continuous superlevel sets are nested and cover it.

For a finite search, enclose \(B_1=(d/A_H)\sum m_\gamma|\gamma|e^{-v\gamma^2/2}\) and \(B_2=(d/\sqrt{S_H})(\sum m_\gamma\gamma^2e^{-v\gamma^2})^{1/2}\) from above. These bound, respectively, the coordinate derivatives of \(f_p\) and the gain derivative of one row of \(L_g\) on \([-1,1]\). With \(C\ge1+B_1+B_2\), if the four coordinates of \(p,q\) change by at most \(\delta\), then \(\sqrt{Q_X}\) changes by at most \(4NC\delta\). To see this, evaluate one minimizer in the other variational expression and then reverse their roles. The norm of either minimizing pair is at most \(2\sqrt N\). The data difference changes by at most \(4\sqrt N B_1\delta\), and the row map changes by at most \(\sqrt{2N}B_2\delta\) in operator norm.

At grid level \(r\), use a finite parameter mesh of coordinate radius \(\delta_r=2^{-3r}/(1+C)\). Obtain a rigorous lower bound \(m_r\) on the mesh minimum of \(\sqrt{Q_{X_r}}\) over \(|h-h'|\ge\eta-2\delta_r\) to precision \(2^{-r}\). Stop when \(m_r-4N_rC\delta_r>\sqrt2\kappa\). Uniform divergence proves termination, and the strict margin supplies the admissible amplitude error by the inequality for \(Q_X\). At exact times the feasible intercepts form a nonempty compact set of diameter less than \(\eta\). Its interval midpoint has error less than \(\eta/2\), and it can be enclosed using the regularized residual \((y-f_p)^\mathsf T(I+G_g)^{-1}(y-f_p)\) and parameter boxes with rigorous numerical bounds. This gives a finite certificate conditional on the stated certified spectral inputs.

## Gain recovery from logarithmically many signed readings

Keep the finite-cutoff range with \(z\ge1000\), a common relative coefficient perturbation of norm at most \(0.01\), and the registration ranges \(h=b+gc\in[-0.01,1.02]\), \(g\in[0.99,1.01]\). Allow an error of at most \(1/[500(z+1)]\) in the scaled argument of each reading and additive error of at most \(0.001\) in each normalized signed amplitude. A fixed set of \(O(\log z)\) signed scalar readings on the nominal interval \([-1,1]\) gives a gain estimate with error less than \(0.081/z\). Under the stated additive error this accuracy has a matching deterministic lower bound on the order of the reading count. Even a complete record with permitted timing errors has worst-case gain error at least \(1/[500(z+1)]\).

For any nominal center \(x\) for which its two offsets \(x\pm\pi/(2z)\) are in the interval, use the three-reading complex statistic \(Q=-y_0+i(y_+-y_-)/2\). At its central argument \(s=h+gx\) the common perturbed envelope \(A\) obeys the earlier bounds \(|A|\le1.01\), \(|A'|<1.01\), and \(|A(s)-(1-is)^{-1}|\le 0.01+2\epsilon/(1-\epsilon)\). In particular \(|s|\le2.03\). For the distance between \(Q\) and \(e^{izs}A(s)\), the same quadrature estimate without the envelope-model term applies, with an added \(\sqrt2\cdot0.001\) for amplitude error. The interval replay gives angular error below \(0.015\) radians relative to \(e^{izs}A(s)\). The envelope-model error changes the argument by less than \(0.03\) radians relative to \((1-is)^{-1}\). Each triplet therefore supplies the argument of \(zs+\arctan s\) modulo \(2\pi\) with error below \(0.045\) radians. Use a further triplet at \(x=0.34\) for an intercept estimate \(\widehat h\). The added amplitude error grows the earlier intercept bound by at most \(\sqrt2\cdot0.001/0.28053\), so after clipping we have \(|\widehat h-h|<0.07\).

Put \(T=1-2/z\) and take the fixed base center \(x_a=-T\). Choose baselines \(\ell\) starting at \(1/z\), doubling until the last baseline is clipped to \(2T\). For each baseline take a triplet at \(x_b=x_a+\ell\), reusing the base triplet. All nominal offsets lie in \([-1,1]\). The argument of \(Q(x_b)\overline{Q(x_a)}\) is, modulo \(2\pi\), within \(0.16\) radians of
$$
 \Phi_\ell(g)=zg\ell+\arctan(\widehat h+g x_b)-\arctan(\widehat h+g x_a).
$$
The two angle errors sum to at most \(0.09\), and the derivative of the arctangent difference in \(h\) has absolute value at most one. For the derivative in \(g\), the arctangent term is the difference of \(x/(1+(\widehat h+gx)^2)\) at the two centers. Writing \(s=\widehat h+gx\), that derivative is \((1+s^2)^{-1}-2gx\,s/(1+s^2)^2\). Since \(|gx|\le1.01\), its magnitude is at most \(1+1.01\cdot3\sqrt3/8<2\). Consequently \((z-2)\ell\le\Phi_\ell'(g)\le(z+2)\ell\).

At the first baseline choose the lift of the observed angle closest to \(\Phi_\ell(1)\). The correct lift is within \(0.16+(z+2)\ell\cdot0.01<\pi\) of that prediction. At any baseline, clip the lifted reading to the range of \(\Phi_\ell\) on \([0.99,1.01]\) and invert \(\Phi_\ell\) there. Its resulting estimate lies within \(0.16/((z-2)\ell)\) of \(g\). Use that estimate in the prediction for the next baseline. Since the length grows by at most a factor of two, the correct lift is within \(0.16[1+2(z+2)/(z-2)]<\pi\) of its prediction. This verifies all lifts inductively. At the final baseline the error bound is \(0.16/[2T(z-2)]<0.081/z\).

For a lower bound on the reading count, fix \(h=1/2\) with zero coefficient and timing errors. The compensated unperturbed readings lie in \([-1,1]\). An admissible additive error can round each answer to the closest multiple of \(0.002\), leaving at most 1001 possible readings at each step. There are \(\lfloor z/10\rfloor+1\) gains in the allowed interval spaced by \(0.2/z\). Any deterministic rule with worst-case error below \(0.081/z\) needs distinct rounded transcripts for all these gains. Even allowing early stopping, an \(n\)-reading rule has at most \(1002^n\) transcripts, giving the logarithmic lower bound.

For the timing-error ambiguity set \(\tau=1/[500(z+1)]\). The two gains \(1+\tau\) and \(1-\tau\) at the same \(h=1/2\) admit the per-reading timing errors \(-\tau x\) and \(+\tau x\), respectively. Both then read the same argument \(h+x\) at every nominal coordinate. They may both use zero coefficient and amplitude perturbations. The gain ambiguity therefore gives the stated lower bound for the worst-case error.
