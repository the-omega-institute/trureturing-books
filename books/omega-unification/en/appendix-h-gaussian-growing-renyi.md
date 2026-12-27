# Slowly Growing Rényi Orders of the Probability Window {#sec-ou-gaussian-tail-renyi-slow}

With classical RH [@thm-ou-ch03-imported-rh] as input, as in the [critical Gaussian tail window](appendix-h-gaussian-clock-readout.md#ou-actual-prime-tail-critical-rms), at each fixed physical half-width $A$, the Gaussian-tail cutoff limit gives the trace-one complex probability-window integral operator $P_A$. When the Rényi order grows with $A$, the whole-spectrum power sum admits a direct comparison. Here $\alpha\to\infty$ and $\alpha\log A/A\to0$. The neighboring regimes are the [fixed-order Rényi expansion](appendix-h-gaussian-clock-readout.md#sec-ou-gaussian-tail-renyi) and the [Airy heat trace](appendix-h-gaussian-clock-readout.md#sec-ou-gaussian-tail-renyi-airy-heat).

Write $\mu_1(A)=\|P_A\|$. Use $(U_A f)(u)=f(Au)/\sqrt2$ to transport $L^2([-A,A],dx/(2A))$ unitarily to $L^2([-1,1],du)$, and let $X_A=(A/(2\pi))U_AP_AU_A^*$ and $D=A/\alpha$. The written deduction gives
$$
\begin{aligned}
\operatorname{Tr}(X_A^\alpha)&\sim\frac{D}{2\pi},\\
\frac{\operatorname{Tr}(P_A^\alpha)}{\mu_1(A)^\alpha}&\sim\frac{D}{2\pi},\\
\mathcal H_\alpha(A)&=\log\frac{A}{2\pi}
+\frac{\log\alpha}{\alpha-1}+o(1/\alpha).
\end{aligned}
$$
The power trace normalized by the top eigenvalue diverges in this regime. At the Airy scale $\alpha(\log A)^{1/3}/A\to\tau>0$, the corresponding power trace converges to the finite $Z(\tau)$. [Full written proof](https://github.com/the-omega-institute/trureturing-books/issues/9569#issuecomment-7577033507)

On the unit window, $X_A$ is the compression of the angular Fourier multiplier $a_A(\xi)=\mathbf1_{\{\xi\ge0\}}e^{-2\xi/A}$. Extend each window vector by zero and use the normalized angular transform $\widehat q=(2\pi)^{-1/2}\mathcal F_{\rm ang}q$. The upper bound uses preservation of the total Fourier mass of a unit vector. The lower bound integrates squared coefficients against translates and modulations of one vector.

::: {.theorem #thm-ou-gaussian-tail-renyi-angular-plancherel title="Angular Plancherel on the real line" lean="D5/S3/Weil/ZetaGamma/FormCore/LineFourier.angular_extended_plancherel"}
Let $f:\mathbb R\to\mathbb C$ be integrable and belong to $L^2(\mathbb R)$, and set $\mathcal F_{\rm ang} f(\xi)=\int_{\mathbb R}e^{-i\xi u}f(u)\,du$. With extended nonnegative integrals,
$$
\int_{\mathbb R}|f(u)|^2\,du
=\frac1{2\pi}\int_{\mathbb R}|\mathcal F_{\rm ang} f(\xi)|^2\,d\xi.
$$
:::

Take a full orthonormal eigenbasis $(q_j)$ of $X_A$. Pointwise Parseval gives $\sum_j|\widehat q_j(\xi)|^2=1/\pi$. Scalar Jensen on each $|\widehat q_j|^2\,d\xi$, followed by summation and integration, gives $\operatorname{Tr}(X_A^\alpha)\le D/(2\pi)$. Equality holds at $\alpha=1$.

For the lower bound, choose the top eigenvector in a narrower window from the same operator family. Take $0<\epsilon<1$, $B=A\epsilon$ and $\Lambda(C)=\|X_C\|$. Dilate the unit top eigenvector of $X_B$ isometrically into $[-\epsilon,\epsilon]$ to obtain a unit vector $g$. It has a bounded representative because the kernel of $X_B$ is bounded and its top eigenvalue is positive. The kernel scaling gives $\langle g,X_Ag\rangle=\Lambda(B)$. For translation centers $|y|\le1-\epsilon$ and modulation frequencies $s\ge0$, the vector $g_{y,s}(u)=e^{isu}g(u-y)$ remains supported in the unit window, and
$$
a_A(\xi+s)\ge e^{-2s/A}a_A(\xi),
\qquad
\langle g_{y,s},X_Ag_{y,s}\rangle\ge e^{-2s/A}\Lambda(B).
$$
Apply angular Plancherel to $f\overline{g(\cdot-y)}$ and integrate in $y$. Over the full plane, the integral of $|\langle g_{y,s},f\rangle|^2$ against $dy\,ds/(2\pi)$ equals $\|f\|_2^2$. Restricting the integral to the chosen centers and frequencies only decreases it. A second use of scalar Jensen gives
$$
\frac{D}{2\pi}(1-\epsilon)\Lambda(A\epsilon)^\alpha
\le \operatorname{Tr}(X_A^\alpha)\le\frac{D}{2\pi}
\qquad (\alpha\ge1).
$$

The [finite-width deficit bound](appendix-h-gaussian-clock-readout.md#thm-ou-gaussian-tail-window-deficit) gives $1-\Lambda(C)\le 4n/C+(4/\pi)4^{-n}$ for every integer $n\ge1$. Put $h=\log(2+\alpha)$ and $\epsilon=\sqrt{h/D}$, and use $n=\lceil2h/\log4\rceil$. Since $1-t^\alpha\le\alpha(1-t)$ on $[0,1]$, the relative trace error satisfies
$$
0\le 1-\frac{2\pi}{D}\operatorname{Tr}(X_A^\alpha)
=O\bigl(\sqrt{h/D}+1/\alpha\bigr).
$$
At the full width $A$, the same deficit bound gives $\alpha(1-\Lambda(A))=O(\alpha\log A/A)=o(1)$. Thus $\Lambda(A)^\alpha\to1$, and division by $\Lambda(A)^\alpha$ gives the centered trace equivalent. Substitute $\operatorname{Tr}(P_A^\alpha)=(2\pi/A)^\alpha\operatorname{Tr}(X_A^\alpha)$ into the Rényi entropy definition and take logarithms to get the stated expansion.

## Gibbs States at Slowly Growing Orders {#sec-ou-gaussian-tail-renyi-slow-gibbs}

Compare two widths on the same unit window. For $A>0$ and real $\alpha\ge2$, keep $D=A/\alpha$ and put $T=\operatorname{Tr}(X_A^\alpha)$, $Q=D/(2\pi)$, and $\delta=1-T/Q$. The power-trace bound gives $0<T\le Q$. Define
$$
\rho_{A,\alpha}=\frac{X_A^\alpha}{T},\qquad
\sigma_D=\frac{X_D}{Q}=U_DP_DU_D^* .
$$
Both states act on $L^2([-1,1],du)$. The written proof gives
$$
\|\rho_{A,\alpha}-\sigma_D\|_1\le 2\sqrt{\delta}.
$$
For every bounded operator $B$, the difference between its expectations in the two states is at most $2\|B\|\sqrt{\delta}$. The comparison state $\sigma_D$ is a probability mixture of unit plane waves, each with constant spatial density $1/2$. Testing the trace-zero state difference against $2M_E-I$, where $M_E$ is the multiplication projection for a measurable set $E$, bounds the total variation distance from the spatial law of $\rho_{A,\alpha}$ to the uniform law by $\sqrt{\delta}$. The preceding power-trace error gives $\delta\to0$. [Full written proof](https://github.com/the-omega-institute/trureturing-books/issues/9576#issuecomment-7577450786)

The comparison comes from the Gram operators of two Hilbert–Schmidt maps. Let $V$ extend a unit-window vector by zero and take its normalized Fourier transform. The factors are $R=VX_A^{\alpha/2}$ and $S=M_{a_A^{\alpha/2}}V$, with $M_{a_A^{\alpha/2}}$ denoting multiplication by the symbol. Their Gram operators are $X_A^\alpha$ and $X_D$, since $a_A^\alpha=a_D$. On each unit eigenvector of $X_A$, scalar Jensen at order $\alpha/2$ bounds the real inner product of the two columns below by the squared norm of the left column. Summing over the basis gives a real Hilbert–Schmidt overlap $c\ge\sqrt{T/Q}$ for the unit factors $F=R/\sqrt{T}$ and $G=S/\sqrt{Q}$. Expanding the Gram difference with $F+G$ and $F-G$ and applying the Hilbert–Schmidt product bound gives $2\sqrt{1-c^2}\le2\sqrt{\delta}$.

When $\alpha\to\infty$ and $\alpha\log A/A\to0$, the von Neumann entropy of $\rho_{A,\alpha}$ satisfies
$$
-\operatorname{Tr}(\rho_{A,\alpha}\log\rho_{A,\alpha})
=\log\frac{A}{2\pi\alpha}+1+o(1).
$$
Write $f_A(r)=\log\operatorname{Tr}(X_A^r)$. Hölder gives convexity for $r>1$, and summable spectral powers control termwise differentiation there. The entropy is exactly $f_A(\alpha)-\alpha f_A'(\alpha)$. To obtain the constant $+1$, consider the derivative of $g_A(t)=f_A(t\alpha)-f_A(\alpha)$ at $t=1$.

::: {.theorem #thm-ou-gaussian-tail-renyi-convex-derivative-limit title="Derivative convergence of a pointwise convergent convex family at an interior point" lean="D5/S3/Analytic/Convexity/PointwiseDerivativeLimit.tendsto_deriv_of_convexOn"}
Let $\mathcal F$ be a filter on any index set, let $S\subseteq\mathbb R$, and take $x\in\operatorname{int}S$. Suppose the real-valued functions $F_i:\mathbb R\to\mathbb R$ are eventually convex on $S$ and differentiable at $x$ along $\mathcal F$. If $F_i(y)\to f(y)$ along $\mathcal F$ for each $y\in S$, and $f$ is differentiable at $x$, then $F_i'(x)\to f'(x)$ along $\mathcal F$.
:::

For each fixed $t\in(1/2,2)$, the order $t\alpha$ still satisfies the preceding growth condition, so $g_A(t)\to-\log t$. The functions $g_A$ are eventually convex on that interval and differentiable at $1$. The theorem gives $g_A'(1)=\alpha f_A'(\alpha)\to-1$. Substituting this limit and $f_A(\alpha)=\log(D/(2\pi))+o(1)$ into the entropy identity gives the expansion.
