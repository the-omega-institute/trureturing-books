# The Airy Operator Limit of the Probability Window {#sec-ou-gaussian-tail-airy-operator}

The [growing-order Rényi heat trace](appendix-h-gaussian-clock-readout.md#sec-ou-gaussian-tail-renyi-airy-heat) gives the total weight of the Gaussian-window modes. Transport to a common Hilbert space gives the limiting operator and its Gibbs state.

The heat trace adds the weights of the individual modes. To compare entire operators and their observable readings, we also need to express modes from windows of different widths in a common coordinate. Keep the full-weight complex operator $P_A$ obtained in the preceding section by taking the Gaussian cutoff limit at fixed $A$. Let $\mathcal H_A=L^2([-A,A],dx/(2A);\mathbb C)$ and $\mathcal H=L^2(\mathbb R,d\rho;\mathbb C)$. Using the preceding $L,k,w$, define the transport from $\mathcal H_A$ to $\mathcal H$

$$
q(u)=2^{-1/2}f(Au),\qquad
g(t)=\operatorname{sech}(t)q(\tanh t),\qquad
d=\widehat g,\qquad
(V_A f)(\rho)=\sqrt w\,d(k+w\rho).
$$

The first step converts the probability measure to Lebesgue measure on $[-1,1]$. The second unfolds the interval onto the full line using $u=\tanh t$ and $du=\operatorname{sech}^2(t)\,dt$. The third uses the $L^2$ extension of the unitary angular-frequency Fourier transform $\widehat g(\xi)=(2\pi)^{-1/2}\int_{\mathbb R}e^{-i\xi t}g(t)\,dt$, and the final step shifts and rescales the frequency. Each step is a surjective isometry, so $V_A$ is unitary. We use the transformed frequency $d$, the coordinate in which the [higher readout modes](#sec-ou-gaussian-tail-airy-modes) converge to half-line Airy modes. Physical frequency is obtained by Fourier transforming the zero extension of $q$.

Let $H_D=-d^2/d\rho^2+\rho$ be the Dirichlet Airy operator on $L^2((0,\infty),d\rho;\mathbb C)$ and let $J$ extend functions from that space by zero into $\mathcal H$. Keep $\lambda_j=-a_j$ and set $c_A=A/L^{1/3}$. For $\operatorname{Re}z>0$, define

$$
T_A(z)=V_A\bigl(P_A/\mu_1(A)\bigr)^{zc_A}V_A^*,
\qquad
T(z)=J\exp\bigl[-2\pi^{-1/3}z(H_D-\lambda_1 I)\bigr]J^*.
$$

Complex powers use the real logarithm on positive eigenvalues and take the value zero at spectral point zero. The limiting operator has Airy heat weights on the positive half-line and acts as zero on the entire negative-half-line subspace. The written deduction gives holomorphy of both families in the trace norm $\|\cdot\|_1$ on $\operatorname{Re}z>0$, and for every nonempty compact subset $K$ of that half-plane and every fixed integer $m\ge0$,

$$
\lim_{A\to\infty}\sup_{z\in K}
\bigl\|T_A^{(m)}(z)-T^{(m)}(z)\bigr\|_1=0 .
$$

Write $\nu_{A,j}=-c_A\log(\mu_j(A)/\mu_1(A))$ and $\nu_j=2\pi^{-1/3}(\lambda_j-\lambda_1)$. Both are nonnegative, and $\nu_{A,j}\to\nu_j$ for fixed $j$. For any fixed first $N$ spectral indices, the adjacent gaps ensure simplicity of these eigenvalues at sufficiently large $A$. The corresponding transported rank-one projections $Q_{A,j}$ converge in operator norm to the projections $Q_j$ onto the zero-extended Airy modes. Each projection difference has rank at most two, so $\|Q_{A,j}-Q_j\|_1\le2\|Q_{A,j}-Q_j\|_{\mathrm{op}}$. The coefficients $(-\nu_{A,j})^m e^{-z\nu_{A,j}}$ converge uniformly on $K$ to their limiting coefficients, giving uniform trace-norm convergence of the finite spectral prefix.

Write $Z_A(t)=\sum_j e^{-t\nu_{A,j}}$ and keep the preceding $Z(t)=\sum_j e^{-t\nu_j}$. Let $\sigma=\min_{z\in K}\operatorname{Re}z>0$. For $x\ge0$, we have $|(-x)^m e^{-zx}|\le C_{m,\sigma}e^{-\sigma x/2}$, where $C_{m,\sigma}=\sup_{x\ge0}x^m e^{-\sigma x/2}<\infty$ (with $x^0=1$). The heat traces at each fixed width and for the limit are finite at every positive time. Hence the spectral series and the series of each fixed-order derivative converge absolutely and uniformly in trace norm on compact sets, establishing holomorphy and termwise differentiation. Subtracting the convergent first $N$ terms from the convergent full heat trace at half time $\sigma/2$ gives

$$
\lim_{A\to\infty}\sum_{j>N}e^{-(\sigma/2)\nu_{A,j}}
=\sum_{j>N}e^{-(\sigma/2)\nu_j}.
$$

In their respective Hilbert bases, the trace norms of diagonal operators are sums of the absolute diagonal coefficients. The derivative tails of both families are bounded by their heat-trace tails at half time multiplied by $C_{m,\sigma}$. Letting $A\to\infty$ and then $N\to\infty$ extends the convergence of the finite spectral prefix to the whole operator. As $t\downarrow0$, the limit family converges strongly to $JJ^*$, while $T_A(t)$ converges strongly to $I$ for each fixed $A$, so the uniform convergence above concerns times with positive real part.

For real time $t>0$, dividing each operator by its trace gives the transported Gibbs state $\rho_A(t)=T_A(t)/Z_A(t)=V_A P_A^{tc_A}V_A^*/\operatorname{Tr}(P_A^{tc_A})$ and the limit $\rho(t)=T(t)/Z(t)$. The pairing of bounded observables with trace-class operators controls the readings of these states.

::: {.theorem #thm-ou-gaussian-tail-airy-trace-pairing title="Trace pairing of bounded and trace-class operators" lean="D5/S3/Quantum/Analysis/TraceClass/Pairing.norm_tracePairingLinearMap_apply_le"}
Let $H$ be a complete complex inner product space, $B:H\to H$ a bounded complex-linear operator, and $X\in\mathfrak S_1(H)$ a trace-class operator (an element of $\mathrm{TraceClass}\,H$ carrying its trace-class witness, with the trace norm). Write the trace-pairing functional as $\Phi_B(X)=\operatorname{Tr}(BX)$, the functional `TraceClass.tracePairingLinearMap` at $B$. Then

$$
|\Phi_B(X)|\le\|B\|_{\mathrm{op}}\|X\|_1.
$$
:::

::: proof
The trace-class ideal property ensures that $BX$ is trace class. Bound the absolute value of the trace by the trace norm and use $\|BX\|_1\le\|B\|_{\mathrm{op}}\|X\|_1$. The full proof is checked by the Lean kernel.
:::

Taking $B=I$ bounds the difference of the traces by the trace norm of the operator difference. Since $Z_A(t),Z(t)\ge1$ and $\|T(t)\|_1=Z(t)$, we have $\|\rho_A(t)-\rho(t)\|_1\le2\|T_A(t)-T(t)\|_1\to0$. With $X=\rho_A(t)-\rho(t)$, the trace pairing gives

$$
|\operatorname{Tr}(B\rho_A(t))-\operatorname{Tr}(B\rho(t))|
\le\|B\|_{\mathrm{op}}\|\rho_A(t)-\rho(t)\|_1.
$$

Convergence is thus uniform over observables with $\|B\|_{\mathrm{op}}\le1$ on every compact interval of positive real times. In particular, take $B_-$ to be multiplication by $\mathbf 1_{\{\rho<0\}}$. The limiting state has zero mass on the negative half-line, and $0\le\operatorname{Tr}(B_-\rho_A(t))\le\|\rho_A(t)-\rho(t)\|_1$, so the mass of the transported state on the negative half-line tends uniformly to zero. The Gibbs weights are $e^{-t\nu_j}/Z(t)$, and the von Neumann entropy of the limiting state is $\log Z(t)-tZ'(t)/Z(t)$, with $0\log0=0$ for zero weights. The same formula holds at finite $A$ (using $Z_A$ in place of $Z$). Convergence of the heat trace and its first derivative therefore also gives uniform entropy convergence on compact intervals of positive real times. [Full written proof](https://github.com/the-omega-institute/trureturing-books/issues/9542#issuecomment-7574320488) · [Lean source of the trace pairing](https://github.com/the-omega-institute/trureturing/blob/cd20aca3becc9bd56f58abec4b03865ce8a77f2f/D5/S3/Quantum/Analysis/TraceClass/Pairing.lean#L109-L110) · [Frozen declaration](https://github.com/the-omega-institute/trureturing/blob/cd20aca3becc9bd56f58abec4b03865ce8a77f2f/Golden/Frozen/state/D5/S3/Quantum/Analysis/TraceClass/Pairing.lean.json)

