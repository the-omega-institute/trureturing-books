# Trace Norm of a Cauchy Corner with Unequal Sides {#sec-ou-cauchy-unequal-corner}

A true cell edge in the finite window divides a compression interval of the reference state into two adjacent intervals. In distance coordinates from the edge, the kernel of the block across the cut depends only on the sum of the two distances. We use the full trace-norm convention of the order-two Cauchy contrast. [Exact Model and Bloch Fibers](appendix-h-cauchy-crossover.md#sec-ou-cauchy-crossover-model)

Let $a>0$ and $L,R\in[0,\infty]$ with $m=\min(L,R)<\infty$. Write $M=\max(L,R)$ and let $H_b$ be the complex Lebesgue space $L^2(0,b)$, with $H_0=\{0\}$ and the open half-line $(0,\infty)$ for $b=\infty$. The operator $C_{a,L,R}\colon H_R\to H_L$ has kernel

$$
K_a(u,v)=\frac{1}{a-i(u+v)},\qquad 0<u<L,\quad 0<v<R.
$$

On the full-line space we restrict the input and extend the output by zero. The extended kernel vanishes outside the open rectangle, and finite endpoints are Lebesgue null sets. This realization preserves all nonzero singular values. The inner product is linear in its second argument. We write $\|\cdot\|_1$ for the full trace norm, the sum of the singular values. All logarithms are natural.

## Trace-Norm Bound for a Measurable Tail {#sec-ou-cauchy-tail}

When the input extends to a half-line, one estimate controls the tail beyond any finite threshold.

::: {.lemma #lem-ou-cauchy-corner-tail lean="D5/S3/Analytic/Fourier/CauchyCornerTail.cauchy_corner_tail_trace" title="Trace-norm bound for a measurable Cauchy tail"}

Let $a>0$, let $m,N\ge0$, and take a measurable set $J\subset(N,\infty)$. On complex Lebesgue $L^2(\mathbb R)$, let $T$ be the integral operator with kernel

$$
\mathbf 1_{(0,m)}(u)\,\mathbf 1_J(v)\,\frac1{a-i(u+v)}.
$$

The kernel is square integrable on $\mathbb R^2$, the operator $T$ is trace class, and

$$
\|T\|_1\le \sqrt{\pi}\sqrt{\frac{m}{a+N}}.
$$

:::

::: {.proof #pf-ou-cauchy-corner-tail}

Rotate the Laplace parameter by $\pi/4$ and split the positive time variable between the reciprocal weights $w^{-1/4}$ and $w^{1/4}$. Both factors have finite squared integrals. Integrating the longer-side factor over all of $(N,\infty)$ gives a Hilbert–Schmidt product bound determined by $a$, the threshold $N$, and the shorter length $m$. The full proof is checked by the Lean kernel.

:::

The same tail remains trace class through zero regularization when the input starts at a positive threshold.

::: {.lemma #lem-ou-cauchy-tail-regularizer-trace-norm lean="D5/S3/Analytic/Fourier/CauchyCornerTailContinuity.cauchy_corner_tail_regularizer_trace_norm" title="Trace-norm continuity of the Cauchy tail in the regularizer"}

Let $m\ge0$, $N>0$, and $a,c\in\mathbb R$. On complex Lebesgue $L^2(\mathbb R)$, let $D_r$ for $r\in\{a,c\}$ have kernel $(r-i(u+v))^{-1}$ on $(0,m)\times(N,\infty)$, extended by zero. Both kernels are square integrable and both operators are trace class. Their difference is trace class and satisfies

$$
\|D_a-D_c\|_1\le \frac{|a-c|}{2N}\sqrt{\frac{2m}{N+2m}}.
$$

:::

::: {.proof #pf-ou-cauchy-tail-regularizer-trace-norm}

On the support of either kernel, $|(r-i(u+v))^{-1}|\le v^{-1}$, which gives square integrability. For the difference, write the Laplace integrand at time $t>0$ as a product of the features $\sqrt t\,e^{-(N/2+u)t}$ and $\sqrt t\,e^{-(v-N/2)t}$ with the multiplier $i(e^{-iat}-e^{-ict})/t$. Its modulus is at most $|a-c|$ by the chord bound on the unit circle. The squared Hilbert–Schmidt norms of the two unweighted features are $m/[N(N+2m)]$ and $1/(2N)$. The product bound gives the stated trace-norm estimate. Comparing with $D_1$, which is trace class by the measurable-tail estimate, gives the individual trace-class witnesses. The full proof is checked by the Lean kernel.

:::

At zero regularization the trace norm has an exact value depending only on $m/N$.

::: {.lemma #lem-ou-cauchy-tail-zero-trace-norm lean="D5/S3/Analytic/Fourier/CauchyCornerTailZero.cauchy_corner_tail_zero_trace_norm" title="Exact trace norm of the Cauchy tail at zero"}

Let $m\ge0$ and $N>0$. On complex Lebesgue $L^2(\mathbb R)$ let $D_0$ have kernel $i/(u+v)$ on $(0,m)\times(N,\infty)$, extended by zero. The kernel is square integrable, and $D_0$ is trace class with
$$
\|D_0\|_1=\log\!\left(\sqrt{1+m/N}+\sqrt{m/N}\right)=\operatorname{arsinh}\sqrt{m/N}.
$$

:::

::: {.proof #pf-ou-cauchy-tail-zero-trace-norm}

For $m>0$, set $h=\sqrt{m(m+N)}$, $k=h-m$, and $b=(h+m)/(h-m)$. The substitutions $r=2h/(u+k)-1$ and $s=2h/(v-k)+1$ take the two active intervals onto $(1,b)$. Use the respective square-root Jacobians to weight the Laplace features $e^{-rt}$ and $e^{-st}$ for $t>0$. The resulting feature operators $F$ and $G$ satisfy $D_0=iF^*G$. Substitution shows that their two Gram operators on the time variable agree, $FF^*=GG^*$. Thus $(F^*G)^*(F^*G)=(G^*G)^2$ and $|D_0|=G^*G$. Integrating the squared input feature first in $t$ and then in $s$ gives $\operatorname{tr}(G^*G)=\int_1^b(2s)^{-1}\,ds=\tfrac12\log b$. Since $b=(\sqrt{1+m/N}+\sqrt{m/N})^2$, this gives the formula. For $m=0$ the output interval is empty, so the norm is zero. The full proof is checked by the Lean kernel.

:::

The squared Hilbert–Schmidt norm of the same tail gives an exact comparison across signed shifts.

::: {.lemma #lem-ou-cauchy-tail-first-squared-moment lean="D5/S3/Analytic/Fourier/CauchyCornerTailMoment.cauchy_corner_tail_first_squared_moment" title="First squared spectral moment of the Cauchy tail"}

Let $m\ge0$, $N>0$, and $a\in\mathbb R$. On complex Lebesgue $L^2(\mathbb R)$ let $D_a$ have kernel $1/(a-i(u+v))$ on $(0,m)\times(N,\infty)$, extended by zero. The kernel is square integrable for every $a$. Its Gram operator $D_a^*D_a$ is trace class. For $E(a)=\operatorname{Re}\operatorname{tr}(D_a^*D_a)$,
$$
E(a)=\int_0^m\!\int_N^\infty\frac{dv\,du}{(u+v)^2+a^2}, \qquad E(0)=\log(1+m/N).
$$
For all $a,c\in\mathbb R$,
$$
E(c)<E(a)\ \Longleftrightarrow\ m>0\ \text{and}\ |a|<|c|, \qquad E(c)=E(a)\ \Longleftrightarrow\ m=0\ \text{or}\ |a|=|c|.
$$
The quadratic remainder satisfies the following bound for every signed shift.
$$
0\le E(a)-E(0)+\frac{a^2}{6}\bigl[N^{-2}-(N+m)^{-2}\bigr] \le\frac{|a|^4}{20}\bigl[N^{-4}-(N+m)^{-4}\bigr].
$$

:::

::: {.proof #pf-ou-cauchy-tail-first-squared-moment}

The trace of the Gram operator equals the integral of the squared modulus of the kernel. The integrand depends on the shift through $a^2$. For $|a|<|c|$ the integrand at $a$ is strictly larger on the rectangle, which has positive measure when $m>0$. When $m=0$ the integral is zero at every shift.

Write $h=u+v$. The scalar identity
$$
\frac1{h^2+a^2}=\frac1{h^2}-\frac{a^2}{h^4} +\frac{a^4}{h^4(h^2+a^2)}
$$
bounds the last term between $0$ and $|a|^4/h^6$. Integrating $h^{-2}$, $h^{-4}$ and $h^{-6}$ first in $v$ and then in $u$ gives the logarithm and the two endpoint differences. The full proof is checked by the Lean kernel.

:::

For a nonzero real shift $a$, set $b=|a|$. In the cyclic trace integral, each edge pairs two consecutive output coordinates with one input coordinate. The identity $a-i(u+v)=-i(u+v+ia)$ makes the constant phases of the two factors on each edge cancel. Summing the edge phases gives the real-valued phase $-\operatorname{sgn}(a)\Theta$ of the cyclic product, with $\Theta$ defined below. The magnitude of each edge phase difference shrinks as its input moves farther from the cutoff. Around the whole cycle, the numbers of rising and falling edges control the attainable phase.

::: {.lemma #lem-ou-cauchy-tail-cycle-phase-range lean="D5/S3/Analytic/Fourier/CauchyCornerTailPhase.cauchy_corner_tail_phase_range" title="Exact cyclic phase range of the half-line Cauchy tail"}

Let $m,N,b>0$ and let $k\ge2$ be an integer. For $1\le i\le k$, take $0<u_i<m$ and $v_i>N$, and put $u_{k+1}=u_1$. Define
$$
\Theta(u,v)=\sum_{i=1}^k\left[
\arctan\frac{b}{u_i+v_i}-\arctan\frac{b}{u_{i+1}+v_i}
\right],
\qquad
q=\left\lfloor\frac{k}{2}\right\rfloor,\qquad
R=\arctan\frac{b}{N}-\arctan\frac{b}{N+m}.
$$
As these coordinates vary over the stated open intervals, the image of $\Theta$ is exactly $(-qR,qR)$.

:::

::: {.proof #pf-ou-cauchy-tail-cycle-phase-range}

Set every input to $N$ as a reference. The edge differences telescope, so the positive and negative variations have equal total magnitude. Each reference difference has magnitude at most $R$, and the smaller of the two sign classes has at most $q$ edges. Restoring the physical inputs $v_i>N$ preserves the sign of each nonzero edge and strictly decreases its magnitude. The total phase therefore lies inside the open interval.

Alternate the outputs between two levels approaching $0$ and $m$. Put inputs approaching $N$ on the $q$ rising edges before the cycle closes. Send the remaining inputs to infinity. This approaches $qR$, and exchanging the two input assignments approaches $-qR$. In odd degree there is one additional edge whose output coordinates agree. For any interior phase, choose two configurations close enough to the endpoints that their phases bracket the target. Interpolate linearly between the coordinates of the two configurations and apply the intermediate value theorem. The full proof is checked by the Lean kernel.

:::

At an imaginary shift, the two continued Cauchy factors of the alternating product give a real kernel. Let $N>0$, take $a=i(N-\delta)$ with $0\le\delta\le N$, and write $v=N+w$. The two denominators are $u+w+\delta$ and $2N+x+w-\delta$. The factorization below determines how the signs of the finite kernel minors depend on the coordinate orders.

::: {.lemma #lem-ou-cauchy-tail-ordered-minors lean="D5/S3/Analytic/Fourier/CauchyCornerTailOrderedMinors.cauchy_corner_tail_minor_factorization" title="Sign factorization of the Cauchy tail minors"}

Let $k\ge0$ and let $A,C$ be two $k$-tuples of positive real numbers. Write $V(Y)=\prod_{i<j}(Y_j-Y_i)$. Then
$$
\det\!\left[\int_0^\infty \frac{dw}{(A_i+w)(C_j+w)}\right]_{i,j=1}^{k} = V(A)V(C)\,J(A,C),\qquad J(A,C)>0,
$$
where
$$
J(A,C)=\frac1{k!}\int_{(0,\infty)^k}\frac{V(W)^2}{\displaystyle\prod_{i,j=1}^{k}(A_i+W_j)(C_i+W_j)}\,dW .
$$

:::

::: {.proof #pf-ou-cauchy-tail-ordered-minors}

Termwise integration of the product of two finite Cauchy determinant expansions gives $k!$ times the determinant on the left. The finite Cauchy formula supplies the two exterior difference products and $V(W)^2$. On the box $2i-1<W_i<2i$, the coordinates of $W$ are pairwise distinct. The integrand there is strictly positive, with positive denominators. The full proof is checked by the Lean kernel.

:::

The minor therefore has the sign of $V(A)V(C)$. A repeated entry in either tuple makes the minor vanish. For output and input coordinates $U,X$ that are each strictly increasing in $(0,m)$, set $A_i=U_i+\delta$ and $C_i=2N+X_i-\delta$ to get a strictly positive minor. This covers the endpoints $\delta=0$ and $\delta=N$.

### Log Curvature of the Ordered Minors {#sec-ou-cauchy-tail-minor-curvature}

Write the shift as $a=ib$ and let $b$ range over the full closed interval $[-N,N]$. Fix $N,m>0$ and an integer $k\ge1$, and write $\Omega_k(m)=\{0<u_1<\cdots<u_k<m\}$. For $U,X\in\Omega_k(m)$, set

$$
K_b(U,X)=\det\!\left[\int_0^\infty\frac{dw}{(N-b+U_i+w)(N+b+X_j+w)}\right]_{i,j=1}^k,\qquad L_{U,X}(b)=\log K_b(U,X).
$$

The sign factorization gives $K_b(U,X)>0$. For each fixed pair of tuples, the denominator offsets remain positive at $b=\pm N$, so the endpoint derivatives are ordinary real derivatives. Let $C_k=k^2(3k^2-1)/((4k^2-1)(N+m)^2)$.

::: {.theorem #thm-ou-cauchy-compound-sharp-curvature lean="D5/S3/Analytic/Fourier/CauchyCompoundSharpness.continuedCauchyCompound_curvature_sInf" title="Exact infimum of log curvature"}

The infimum of $L_{U,X}''(b)$ over $b\in[-N,N]$ and $U,X\in\Omega_k(m)$ is $C_k$.

:::

::: {.theorem #thm-ou-cauchy-tail-minor-curvature-sequences lean="D5/S3/Analytic/Fourier/CauchyCompoundSharpness.continuedCauchyCompound_minimizing_iff" title="Sequences approaching the curvature infimum"}

If $b_n\in[-N,N]$ and $U_n,X_n\in\Omega_k(m)$ for every $n$, then $L_{U_n,X_n}''(b_n)\to C_k$ if and only if $b_n\to0$ and every coordinate of both tuples tends to $m$.

:::

Under the tilted law in the compactified integral, the curvature is the mean of the second derivative in $b$ of the log reciprocal product plus the variance of its first derivative. A positive fourth moment controls the sum of squared offsets and forces the coalescence. Two identical, strictly increasing tuples can approach $m$ from below at zero shift, so admissible values approach the infimum.

::: {.theorem #thm-ou-cauchy-tail-minor-chord-modulus lean="D5/S3/Analytic/Fourier/CauchyCompoundSharpness.continuedCauchyCompound_chordModulus_isGreatest" title="Best common convexity modulus on the closed interval"}

The largest real $C$ for which $b\mapsto L_{U,X}(b)-Cb^2/2$ is convex on $[-N,N]$ for every $U,X\in\Omega_k(m)$ is $C_k$.

:::

::: {.theorem #thm-ou-cauchy-leading-spectral-products lean="D5/S3/Analytic/Fourier/CauchyCompound/LeadingSpectrum.continuedCauchyCompoundOp_leadingEigenvalueProducts" title="Leading eigenvalue products and strict log convexity"}

For $N,m>0$ and $b\in[-N,N]$, let $A_b$ act on complex $L^2(0,m)$ by the scalar kernel inside the determinant defining $K_b$. For $k\ge1$, let $T_{b,k}$ act by $K_b$ on complex $L^2(\Omega_k(m))$, with Lebesgue measure. In degree zero, $\Omega_0(m)$ consists of the empty tuple with unit mass. The empty determinant is $1$, so $T_{b,0}$ is the identity. The operator $A_b$ has strictly decreasing positive eigenvalues $\lambda_0(b),\lambda_1(b),\ldots$. After excluding the first $n$ of these values, every remaining spectral value has modulus at most $\lambda_n(b)$. For every $k\ge0$, the spectral radius of $T_{b,k}$ is $\Lambda_k(b)=\prod_{j<k}\lambda_j(b)$, with empty product $\Lambda_0(b)=1$. For each $k\ge1$, the function $b\mapsto\log\Lambda_k(b)-C_kb^2/2$ is strictly convex on $[-N,N]$.

:::

The same curvature floor governs the product of the leading eigenvalues. The proof uses the alternating subspace of the product space to identify the determinant operator and successively isolates the leading scalar eigenlines. Positive left and right eigenfunctions transfer the kernel inequality to the spectral radius.

Now set the output and input coordinates equal and approach the upper shift endpoint. Write $d=2N$ and $\delta=N-b$. Integrating the scalar kernel along the diagonal gives a quantity whose finite part can be evaluated directly.

::: {.theorem #thm-ou-cauchy-endpoint-operator-trace lean="D5/S3/Analytic/Fourier/CauchyEndpointTrace.window_operator_trace" title="Trace of the continued Cauchy window"}

For $N,m>0$ and $b\in[-N,N]$, extend the scalar kernel $K_b(u,x)=\int_0^\infty dw/[(N-b+u+w)(N+b+x+w)]$ by zero off $(0,m)^2$. The corresponding operator on complex Lebesgue $L^2(\mathbb R)$ factors as $B_-^*B_+$ with Hilbert–Schmidt factors, is trace class, and has trace $\int_0^m K_b(u,u)\,du$. For $e=1/4$ when $b\ge0$ and $e=-1/4$ otherwise, the two factors have kernels $w^e/(N-b+u+w)$ and $w^{-e}/(N+b+u+w)$ on $w>0$, $0<u<m$, extended by zero.

:::

::: {.theorem #thm-ou-cauchy-diagonal-finite-part lean="D5/S3/Analytic/Fourier/CauchyEndpointDiagonal.diagonalIntegral_loss_isBigO" title="Finite part of the Cauchy diagonal"}

Fix $N,m>0$. Let $A_\delta$ be the integral over $0<u<m$ of the scalar kernel on the diagonal at $b=N-\delta$, and let $I_0=m\log(1+d/m)+d\log(1+m/d)$. As $\delta\downarrow0$,
$$
A_0-A_\delta=\frac{\delta\log(N/\delta)}d +\delta\left(\frac{1+\log(m/N)+\log(1+m/d)}d-\frac{2I_0}{d^2}\right) +O\!\left(\delta^2(1+\log(N/\delta))\right).
$$

:::

The partial fractions reduce the diagonal kernel to $\log((d+u-\delta)/(u+\delta))/(d-2\delta)$. The logarithmic term comes from evaluating the primitive $v\log v-v$ at the lower endpoint of the shifted argument $u+\delta$. At the endpoint $\delta=0$, the diagonal kernel is $d^{-1}\log(1+d/u)$, so the following Mellin transform applies directly to this diagonal profile.

::: {.theorem #thm-ou-cauchy-positive-log-mellin lean="D5/S3/Analytic/Asymptotics/PositiveLogMellin.hasMellin_log_one_add_div" title="Mellin transform of a positive logarithmic ratio"}

If $a>0$ and $0<\operatorname{Re}s<1$, the integral $\int_0^\infty u^{s-1}\log(1+a/u)\,du$ converges absolutely and equals $\pi a^s/[s\sin(\pi s)]$. Here $a^s=\exp(s\log a)$.

:::

### Bounds for Real Regularization

Return to the real regularization parameter $a>0$. The tail estimate controls the error from the part of the longer side beyond the square. On the square, use the shifted Carleman operator for comparison. For $m\ge0$, let $S$ and $B_a$ be the Cauchy corner and shifted Carleman integral operators on the same complex Lebesgue space $L^2(\mathbb R)$. Their kernels on $(0,m)\times(0,m)$ are

$$
K_S(u,v)=\frac{1}{a-i(u+v)},\qquad K_{B_a}(u,v)=\frac{1}{a+u+v}.
$$

Both kernels are zero outside the open square.

::: {.lemma #lem-ou-cauchy-carleman-square-trace lean="D5/S3/Analytic/Fourier/CauchyCornerSquare.carleman_square_trace" title="Trace norm of the shifted Carleman square"}

Suppose $a>0$ and $m\ge0$. The kernel of $B_a$ is square integrable on $\mathbb R^2$, the operator $B_a$ is positive and trace class, and

$$
\|B_a\|_1=\frac12\log(1+2m/a).
$$

:::

::: {.proof #pf-ou-cauchy-carleman-square-trace}

Take the Laplace feature $e^{-(a/2+u)w}$ for $w>0$ and $0<u<m$, and zero elsewhere. The associated Hilbert–Schmidt operator $A$ gives the Gram factorization $B_a=A^*A$. The integral of the squared modulus of the feature equals $\operatorname{Tr}B_a=\|B_a\|_1$. Integrating in $w$ first gives $\int_0^m(a+2u)^{-1}\,du$. The full proof is checked by the Lean kernel.

:::

::: {.lemma #lem-ou-cauchy-square-comparison lean="D5/S3/Analytic/Fourier/CauchyCornerSquareComparison.cauchy_corner_square_comparison" title="Trace-norm comparison for the Cauchy square"}

Suppose $a>0$ and $m\ge0$. The kernels of $S$ and $B_a$ are both square integrable on $\mathbb R^2$. Both $S$ and $S-iB_a$ are trace class, and the following bounds hold simultaneously.

$$
\|S-iB_a\|_1\le\sqrt2,\qquad \left|\|S\|_1-\frac12\log(1+2m/a)\right|\le\sqrt2.
$$

:::

::: {.proof #pf-ou-cauchy-square-comparison}

The rotated Laplace representations of $S$ and $iB_a$ share the spatial exponential factors. Splitting the coefficient difference into two weights of equal modulus gives a product of two Hilbert–Schmidt operators. The coefficient estimate and the spatial integral bound the trace norm of the product by $\sqrt2$. The reverse triangle inequality and the Carleman trace-norm formula give the logarithmic estimate. The full proof is checked by the Lean kernel.

:::

Splitting the Laplace coefficient estimate at a fixed scaled time gives a smaller uniform constant.

::: {.lemma #lem-ou-cauchy-square-strict-upper lean="D5/S3/Analytic/Fourier/CauchyCornerSquareComparison.cauchy_corner_square_comparison_improved" title="An explicit sharper bound for the Cauchy square"}

Suppose $a>0$ and $m\ge0$. The kernels of $S$ and $B_a$ are square integrable, and $S$ and $S-iB_a$ are trace class. Put $U=\sqrt2(1-e^{-2}/2)$. Then

$$
\|S-iB_a\|_1\le U,\qquad
\left|\|S\|_1-\frac12\log(1+2m/a)\right|\le U,\qquad U<\sqrt2.
$$

:::

::: {.proof #pf-ou-cauchy-square-strict-upper}

In the rotated Laplace factorization, let $\rho=1/\sqrt2$. The modulus of the coefficient difference is at most $2e^{-\rho at}\min(\rho at,1)$. Integrating the two spatial factors bounds each squared Hilbert–Schmidt norm by the integral of $a e^{-\rho at}$ with half its mass density removed on $t>2/(\rho a)$. This gives $U$ and bounds the trace norm of the product. The reverse triangle inequality gives the logarithmic estimate. The full proof is checked by the Lean kernel.

:::

::: {.theorem #thm-ou-cauchy-square-logarithmic-finite-part lean="D5/S3/Analytic/Fourier/CauchyCornerFinitePart.cauchy_corner_finite_part" title="The logarithmic finite part of the symmetric Cauchy corner"}

On complex Lebesgue $L^2(\mathbb R)$, let $C_r$ have regularizer $1$ and kernel $(1-i(u+v))^{-1}$ on $(0,r)^2$, extended by zero. With $\|\cdot\|_1$ denoting the full trace norm, set

$$
F(r)=\|C_r\|_1-\frac12\log(1+2r),\qquad
h(x)=\frac{1}{\sqrt{1+4x^2}}-\frac{1}{1+2x}.
$$

Then $F(0)=0$. For every $0\le r\le R$,

$$
F(R)-F(r)\ge \int_r^R h(x)\,dx.
$$

If $r<R$, then $F(r)<F(R)$. As $r\to\infty$, $F(r)$ converges to some $d\in[0,\sqrt2]$.

:::

::: {.proof #pf-ou-cauchy-square-logarithmic-finite-part}

Compress $C_R$ to $(0,r)$ and to $(r,R)$. The two diagonal blocks have trace norms that sum to at most $\|C_R\|_1$. Multiply the block for the added interval by the phase $(1-2ix)/|1-2ix|$. The rotated Laplace factorization expresses the weighted block as a product of two Hilbert–Schmidt operators. Real polarization of the squared column sums and integration of the resulting product of kernels give its real trace as $\int_r^R(1+4x^2)^{-1/2}\,dx$. The phase multiplier is a contraction, so the real trace is bounded by the trace norm of the added block. Subtracting the logarithmic increment of the comparison operator gives the claimed integral bound. Since $h(x)>0$ for every $x>0$, the growth is strict. The square comparison gives the upper bound $\sqrt2$, so the monotone function has a finite limit. The full proof is checked by the Lean kernel.

:::

::: {.theorem #thm-ou-cauchy-finite-part-strict-upper lean="D5/S3/Analytic/Fourier/CauchyCornerFinitePart.cauchy_corner_finite_part_improved" title="A sharper upper bound for the Cauchy finite part"}

The centered trace norm $F(r)$ converges as $r\to\infty$ to a limit $d$ satisfying

$$
0\le d\le\sqrt2(1-e^{-2}/2).
$$

:::

::: {.proof #pf-ou-cauchy-finite-part-strict-upper}

The finite-part convergence theorem gives the limit. The strengthened square comparison at $a=1$ bounds $F(r)$ above for all $r\ge0$, so the bound passes to the limit. The full proof is checked by the Lean kernel.

:::

The next bound quantifies how far the finite truncation still lies below the limit.

::: {.theorem #thm-ou-cauchy-finite-part-residual lean="D5/S3/Analytic/Fourier/CauchyCornerFinitePartResidual.cauchy_corner_finite_part_residual" title="An explicit residual lower bound for the Cauchy corner finite part"}

Use $F(r)$ from the logarithmic finite-part theorem [@thm-ou-cauchy-square-logarithmic-finite-part] and put

$$
B(r)=\frac{\log 2-\operatorname{arsinh}(2r)+\log(1+2r)}{2}.
$$

There is a $d\in[\tfrac12\log 2,\sqrt2]$ such that $F(r)\to d$ as $r\to\infty$. For each $r\ge0$,

$$
0<B(r)\le d-F(r),\qquad
\lim_{r\to\infty}rB(r)=\frac14.
$$

:::

::: {.proof #pf-ou-cauchy-finite-part-residual}

Put $G(r)=\tfrac12\log 2-B(r)$. Differentiation gives the increment density in the logarithmic finite-part theorem, so $G(R)-G(r)\le F(R)-F(r)$ for $0\le r\le R$. For $r\ge0$, the inequality $\sqrt{1+4r^2}<2+2r$ gives $G(r)<\tfrac12\log 2$. Set $t=1/(2r)$. For $r>0$,

$$
B(r)=H(t),\qquad
H(t)=\frac12\log\frac{2(1+t)}{1+\sqrt{1+t^2}}.
$$

Since $H(0)=0$ and $H'(0)=1/2$, we have $G(r)\to\tfrac12\log 2$ and $rB(r)=H(t)/(2t)\to1/4$. Taking $R\to\infty$ in the increment inequality gives $B(r)\le d-F(r)$. Setting $r=0$ then gives $d\ge\tfrac12\log 2$. The full proof is checked by the Lean kernel.

:::

Fix real $a>0$ and $m\ge0$. On the complex Lebesgue space $L^2(\mathbb R)$, write $T_J$ for the integral operator with the zero-extended kernel

$$
\mathbf 1_{(0,m)}(u)\,\mathbf 1_J(v)\,\frac1{a-i(u+v)}.
$$

::: {.lemma #lem-ou-cauchy-rectangle-comparison lean="D5/S3/Analytic/Fourier/CauchyCornerRectangle.cauchy_corner_rectangle_comparison" title="Signed trace-norm comparison for a Cauchy rectangle"}

Suppose $a>0$ and $m\ge0$, and let $J$ be a measurable set with $(0,m)\subseteq J\subseteq(0,\infty)$. The kernel of $T_J$ is square integrable on $\mathbb R^2$, the operator $T_J$ is trace class, and

$$
-\sqrt2
\le \|T_J\|_1-\frac12\log(1+2m/a)
\le \sqrt2+\sqrt\pi\sqrt{\frac{m}{a+m}}.
$$

Taking $J=(0,M)$ with $m\le M<\infty$ gives the comparison for the zero-extended $C_{a,m,M}$. Taking $J=(0,\infty)$ gives the half-line case.

:::

::: {.proof #pf-ou-cauchy-rectangle-comparison}

The tail estimate at threshold $0$ gives square integrability of the kernel and trace class for $T_J$. Let $P$ be the orthogonal projection given by multiplication by the indicator of $(0,m)$. Since $(0,m)\subseteq J$, right compression gives $T_JP=S$. The ideal inequality for the trace norm and $\|P\|\le1$ give $\|S\|_1\le\|T_J\|_1$.

The inclusions give $J\cap(-\infty,m)=(0,m)$. Splitting the kernel in the input variable away from the null slice $v=m$ gives the operator equality $T_J=S+T_{J\cap(m,\infty)}$. The triangle inequality bounds the trace norm from above, with the tail term controlled by the tail estimate at threshold $m$. Splitting the absolute-value bound of the square comparison into its two one-sided bounds and applying the compression and tail estimates gives the signed bounds. The full proof is checked by the Lean kernel.

:::

::: {.lemma #lem-ou-cauchy-half-line-convergence lean="D5/S3/Analytic/Fourier/CauchyCornerRectangle.cauchy_corner_half_line_convergence" title="Trace-norm convergence of Cauchy half-line truncations"}

Suppose $a>0$ and $m\ge0$. The kernels of $T_{(0,\infty)}$ and of $T_{(0,N)}$ for every real $N$ are square integrable on $\mathbb R^2$, and the corresponding operators are trace class. For every real $N\ge0$, the kernel of $T_{(N,\infty)}$ is also square integrable, and the following operator equality on $L^2(\mathbb R)$ and full trace-norm bound hold.

$$
T_{(0,\infty)}-T_{(0,N)}=T_{(N,\infty)},\qquad
\|T_{(0,\infty)}-T_{(0,N)}\|_1
\le \sqrt\pi\sqrt{\frac{m}{a+N}}.
$$

For fixed $a$ and $m$, the truncations converge in full trace norm.

$$
\lim_{N\to+\infty}\|T_{(0,\infty)}-T_{(0,N)}\|_1=0.
$$

:::

::: {.proof #pf-ou-cauchy-half-line-convergence}

The tail estimate at threshold $0$ gives square integrability of the half-line and truncation kernels and trace class for the corresponding operators. For any $N\ge0$, split the half-line kernel at the input coordinate $v=N$. Since this slice has measure zero, the half-line operator is the sum of the truncation and the tail operator. The tail estimate at threshold $N$ gives square integrability of the tail kernel and the full trace-norm bound for the difference. With $a$ and $m$ fixed, the bound tends to zero as $N\to+\infty$, giving convergence in full trace norm. The full proof is checked by the Lean kernel.

:::

The full trace norm of the far tail is the error from truncating the input at $N$. A rank-one approximation gives the leading term. The second singular value also contributes to the first relative correction. [@lem-ou-cauchy-half-line-convergence]

::: {.lemma #lem-ou-cauchy-far-tail-correction lean="D5/S3/Analytic/Fourier/CauchyCornerTailCorrection.cauchy_corner_far_tail_correction" title="First relative trace-norm correction for a distant Cauchy tail"}

Suppose $a,m,N>0$ and $\tau=\sqrt{a^2+m^2}/N\le1/2$. On complex Lebesgue $L^2(\mathbb R)$, let $T$ be the integral operator with kernel

$$
K(u,v)=\frac{\mathbf 1_{(0,m)}(u)\,\mathbf 1_{(N,\infty)}(v)}{a-i(u+v)}.
$$

The kernel is square integrable and $T$ is trace class. Its full trace norm $n_N=\|T\|_1$ satisfies

$$
\left|\frac{n_N}{\sqrt{m/N}}-\left(1-\frac{m}{6N}\right)\right|
\le \frac{4(a^2+m^2)}{3N^2}.
$$

:::

::: {.proof #pf-ou-cauchy-far-tail-correction}

On the support rectangle put $z=u+ia$, so that $K=i/(v+z)$. Approximate $K$ by the kernel $i/v-iz/v^2$, which defines an operator $F$ of rank at most two. The residual kernel $R$ satisfies

$$
R+\frac{z}{v}R=\frac{iz^2}{v^3}.
$$

Extend each kernel by zero off the rectangle. The second term on the left corresponds to multiplying the residual operator on either side by the supported functions $z$ and $1/v$. The product of the multiplier norms is at most $\tau$. The right side is a rank-one kernel. Its trace norm is at most $\sqrt{m/N}\,\tau^2/\sqrt5$, using $|z|^2\le a^2+m^2$ and $\int_N^\infty v^{-6}\,dv=1/(5N^5)$. The trace ideal inequality controls the multiplier term, and $1-\tau\ge1/2$ gives

$$
\frac{\|T-F\|_1}{\sqrt{m/N}}\le \frac{2}{\sqrt5}\tau^2\le\tau^2.
$$

Use the normalized constant and centered coordinate on $(0,m)$ as an orthonormal basis for the output rows. The three input moments are $\int_N^\infty v^{-j}\,dv=N^{1-j}/(j-1)$ for $j=2,3,4$. Put $r=m/N$ and $b=a/N$. The two-row Gram matrix $G$ satisfies

$$
\operatorname{Tr}G=r\left(1-\frac r2+\frac{r^2}{9}+\frac{b^2}{3}\right),
\qquad \det G=\frac{r^4}{144}.
$$

Using $\|F\|_1^2=\operatorname{Tr}G+2\sqrt{\det G}$, the normalized norm $x=\|F\|_1/\sqrt{m/N}$ satisfies

$$
x^2-\left(1-\frac r6\right)^2=\frac{r^2}{12}+\frac{b^2}{3}.
$$

Since $r\le\tau\le1/2$, we have $x\ge1-r/6\ge11/12$. Dividing by $x+1-r/6\ge1$ gives $|x-(1-r/6)|\le\tau^2/3$. The reverse triangle inequality adds at most $\tau^2$ from the residual. The full proof is checked by the Lean kernel.

:::

**Hand derivation.** The half-line truncation identity gives $n_N=\|T_{(0,\infty)}-T_{(0,N)}\|_1$. For fixed $a,m>0$, the truncation error therefore has the expansion

$$
n_N=\sqrt m\,N^{-1/2}-\frac{m^{3/2}}6N^{-3/2}+O_{a,m}(N^{-5/2}).
$$

For $N\ge2\sqrt{a^2+m^2}$, the absolute remainder is at most $4\sqrt m(a^2+m^2)/(3N^{5/2})$. [@lem-ou-cauchy-half-line-convergence] [@lem-ou-cauchy-far-tail-correction]

Keeping one more term gives a second-order coefficient with separate contributions from the short width $m$ and the regularizer $a$.

::: {.lemma #lem-ou-cauchy-far-tail-second-correction lean="D5/S3/Analytic/Fourier/CauchyCornerTailSecondCorrection.cauchy_corner_far_tail_second_correction" title="Second relative trace-norm correction for a distant Cauchy tail"}

Suppose $a,m,N>0$ and $\delta=\sqrt{a^2+m^2}/N\le 1/8$. On complex Lebesgue $L^2(\mathbb R)$, let $T$ be the integral operator with kernel

$$
K(u,v)=\frac{\mathbf 1_{(0,m)}(u)\,\mathbf 1_{(N,\infty)}(v)}{a-i(u+v)}.
$$

The kernel is square integrable and $T$ is trace class. Its full trace norm $n_N=\|T\|_1$ satisfies

$$
\left|\frac{n_N}{\sqrt{m/N}}-
\left(1-\frac{m}{6N}+\frac{3m^2/40-a^2/6}{N^2}\right)\right|
\le 5\delta^3.
$$

:::

::: {.proof #pf-ou-cauchy-far-tail-second-correction}

On the support rectangle put $z=u+ia$. The zero-extended kernel $i/v-iz/v^2+iz^2/v^3$ defines an operator $F$ of rank at most three. The residual kernel $R$ satisfies

$$
R+\frac{z}{v}R=-\frac{iz^3}{v^4}.
$$

The right side is a rank-one kernel with trace norm at most $\sqrt{m/N}\,\delta^3$. The second term on the left corresponds to multiplication by the supported functions $z$ and $1/v$. The product of the multiplier norms is at most $\delta$. Hence $\|T-F\|_1/\sqrt{m/N}\le\delta^3/(1-\delta)\le 8\delta^3/7$.

Write $s_1,s_2,s_3$ for the first three singular values of $F/\sqrt{m/N}$. Put $p=\sum_j s_j$, $q=\sum_{j<k}s_js_k$, and $d=s_1s_2s_3$, and write $U=\sum_j s_j^2$ and $V=\sum_{j<k}s_j^2s_k^2$. Expanding the squares gives

$$
p^2=U+2q,\qquad q^2=V+2dp.
$$

For $j=0,1,2$, take the separated factors on their respective support intervals $(0,m)$ and $(N,\infty)$.

$$
f_j(u)=\frac{i}{\sqrt m}\left(\frac{z}{N}\right)^j,
\qquad g_j(v)=\frac{(-1)^j\sqrt N\,N^j}{v^{j+1}}.
$$

Extend both sets of factors by zero. The kernel of $F/\sqrt{m/N}$ is then $\sum_{j=0}^2 f_j(u)\overline{g_j(v)}$. Put $r=m/N$ and $b=a/N$. Changing variables to $t=u/m$ on the output side and $x=N/v$ on the input side gives the Gram matrix entries

$$
(G_{\mathrm{out}})_{jk}=\int_0^1\overline{(rt+ib)^j}(rt+ib)^k\,dt,
\qquad (G_{\mathrm{in}})_{jk}=\int_0^1(-x)^{j+k}\,dx=\frac{(-1)^{j+k}}{j+k+1}.
$$

For $B=G_{\mathrm{in}}G_{\mathrm{out}}$, we have $U=\operatorname{Re}\operatorname{Tr}B$, $V=(U^2-\operatorname{Re}\operatorname{Tr}(B^2))/2$, and $d^2=\det B$. Substituting these quantities into the two identities gives scalar estimates yielding $|p-(1-r/6+3r^2/40-b^2/6)|\le 3\delta^3$. The reverse triangle inequality adds the residual bound to give the stated $5\delta^3$ bound. The full proof is checked by the Lean kernel.

:::

**Hand derivation.** By the half-line truncation identity, the truncation error $n_N$ has the expansion below for fixed $a,m>0$.

$$
n_N=\sqrt m\,N^{-1/2}-\frac{m^{3/2}}6N^{-3/2}
+\sqrt m\left(\frac{3m^2}{40}-\frac{a^2}{6}\right)N^{-5/2}
+O_{a,m}(N^{-7/2}).
$$

For $N\ge8\sqrt{a^2+m^2}$, the absolute remainder is at most $5\sqrt m\,(a^2+m^2)^{3/2}N^{-7/2}$. [@lem-ou-cauchy-half-line-convergence] [@lem-ou-cauchy-far-tail-second-correction]

Centering the short interval gives an explicit approximation bound at every finite rank.

::: {.lemma #lem-ou-cauchy-centered-rank-approximation lean="D5/S3/Analytic/Fourier/CauchyCornerCenteredRank.cauchy_corner_centered_rank_approximation" title="Centered finite-rank approximation of a distant Cauchy tail"}

Suppose $a,m,N>0$, and let $k\ge0$ be an integer. On complex Lebesgue $L^2(\mathbb R)$, let $D$ be the integral operator with kernel $1/(a-i(u+v))$ on $(0,m)\times(N,\infty)$, extended by zero. Put

$$
S=N+\frac m2,\qquad q=\frac{m}{2\sqrt{a^2+S^2}},\qquad
H=\sqrt{\frac ma\arctan\frac aS}.
$$

The kernel is square integrable, $D$ is trace class, and $q<1$. There is a trace-class operator $Q$ of rank at most $k$ such that

$$
\|D-Q\|_1\le\frac{H q^k}{\sqrt{2k+1}(1-q)}.
$$

:::

::: {.proof #pf-ou-cauchy-centered-rank-approximation}

On the support, put $x=u-m/2$ and $z=v+m/2+ia$. The kernel is $i/(z+x)$. Take the sum of the first $k$ separated terms $i(-x)^jz^{-j-1}$, extending each term by zero. Each term has rank at most one, so their sum gives the required rank bound. The residual kernel $R$ satisfies

$$
R+\frac{x}{z}R=i(-x)^kz^{-k-1}.
$$

The product of the two multiplier norms is at most $q$. The squared output moment is $m(m/2)^{2k}/(2k+1)$, and the input inverse-square integral is $\arctan(a/S)/a$. Using $|z|\ge\sqrt{a^2+S^2}$ also, the operator on the right has trace norm at most $Hq^k/\sqrt{2k+1}$. The trace ideal inequality moves the multiplier term to the left of the estimate and gives the stated bound. The full proof is checked by the Lean kernel.

:::

::: {.lemma #lem-ou-cauchy-thin-leading lean="D5/S3/Analytic/Fourier/CauchyCornerThin.cauchy_corner_thin_leading" title="Leading trace-norm estimate for a thin Cauchy corner"}

Set the regularizer to $a=1$ and suppose $0\le r<1$. For $J=(0,s)$ with real $s\ge r$, set $\theta=\arctan s$. For $J=(0,\infty)$, set $\theta=\pi/2$. On the full-line complex Lebesgue space $L^2(\mathbb R)$, let $T$ be the integral operator with the zero-extended kernel

$$
\mathbf 1_{(0,r)}(u)\,\mathbf 1_J(v)\,\frac{1}{1-i(u+v)}.
$$

The kernel is square integrable on $\mathbb R^2$, the operator $T$ is trace class, and its full trace norm satisfies

$$
\left|\|T\|_1-\sqrt{r\theta}\right|
\le \frac{\sqrt{r\theta}\,r}{\sqrt3(1-r)}.
$$

For $r>0$ the relative error satisfies

$$
\left|\frac{\|T\|_1}{\sqrt{r\theta}}-1\right|
\le \frac{r}{\sqrt3(1-r)}.
$$

:::

::: {.proof #pf-ou-cauchy-thin-leading}

The tail estimate at threshold $0$ gives square integrability of the kernel and trace class for $T$. [@lem-ou-cauchy-corner-tail]

Put $b(v)=(1-iv)^{-1}$. Setting $u=0$ in the denominator gives the operator $T_0$ with kernel $\mathbf 1_{(0,r)}(u)\mathbf 1_J(v)b(v)$. The identity $\int_J |b(v)|^2\,dv=\int_J (1+v^2)^{-1}\,dv=\theta$ and the rank-one norm formula give $\|T_0\|_1=\sqrt{r\theta}$. Put $g(u)=iu\,\mathbf 1_{(0,r)}(u)$ and write $M_f$ for multiplication by $f$. For $D=T-T_0$, the scalar resolvent identity gives $D=M_g(T_0+D)M_b$.

The moment $\int_0^r u^2\,du=r^3/3$ gives $\|M_g T_0\|_1=\sqrt{\theta r^3/3}$. With $\|M_g\|\le r$ and $\|M_b\|\le1$, the trace-norm ideal inequality gives $\|D\|_1\le\sqrt{\theta r^3/3}+r\|D\|_1$. Rearranging and applying the reverse triangle inequality gives the absolute bound. At $r=0$ the output interval is empty and $T=0$. For $r>0$ we have $\theta>0$, so dividing by $\sqrt{r\theta}$ gives the relative bound. The full proof is checked by the Lean kernel.

:::

::: {.lemma #lem-ou-cauchy-thin-correction lean="D5/S3/Analytic/Fourier/CauchyCornerThinCorrection.cauchy_corner_thin_correction" title="First relative correction for a thin Cauchy corner"}

Set the regularizer to $a=1$ and suppose $0<r\le1/2$. For a finite longer side, take $J=(0,s)$ for real $s$ with $r\le s$ and set $\theta=\arctan s$. For a half-line longer side, take $J=(0,\infty)$ and set $\theta=\pi/2$. As in the leading estimate, let $T$ be the integral operator on the full-line complex Lebesgue space $L^2(\mathbb R)$ with kernel $(1-i(u+v))^{-1}$ on $(0,r)\times J$ and zero elsewhere. [@lem-ou-cauchy-thin-leading]

The kernel is square integrable on $\mathbb R^2$, the operator $T$ is trace class, and its full trace norm satisfies

$$
\left|\frac{\|T\|_1}{\sqrt{r\theta}}-1
-r\,\frac{-\sin^2\theta+\sqrt{(\theta^2-\sin^2\theta)/3}}{4\theta}\right|
\le 4r^2.
$$

:::

::: {.proof #pf-ou-cauchy-thin-correction}

Put $q(v)=(1-iv)^{-1}$ and $p(v)=i q(v)^2$. The first two terms in the short-side variable $u$, namely $q(v)$ and $up(v)$, give rank-one operators $T_0$ and $T_1$ after zero extension from $(0,r)\times J$. Put $F=T_0+T_1$. Orthonormalizing $1$ and $u$ on the output side gives the two row kernels $\sqrt r\,(q+rp/2)$ and $r^{3/2}p/\sqrt{12}$.

Write $B=\int_J|q|^2\,dv$, $D=\int_J|p|^2\,dv$, and $Z=\int_J\overline q\,p\,dv$. The trace of the rows' Gram matrix $G$ is the sum of their squared norms. Using the second row to remove the $p$ term from the first preserves the Gram determinant, giving

$$
\operatorname{Tr}G=rB+r^2\operatorname{Re}Z+\frac{r^3}{3}D,\qquad
\det G=\frac{r^4}{12}(BD-|Z|^2).
$$

The substitution $v=\tan t$ gives the upper integration limit $\theta$ in both cases. It yields $B=\theta$, $D=(\theta+\sin\theta\cos\theta)/2$, $\operatorname{Re}Z=-\sin^2\theta/2$, and $\operatorname{Im}Z=D$. Hence $BD-|Z|^2=(\theta^2-\sin^2\theta)/4$.

The two eigenvalues of $G$ give the squared singular values of $F$, so $\|F\|_1^2=\operatorname{Tr}G+2\sqrt{\det G}$. Put $E_0=\sqrt{r\theta}$ and let $k$ be twice the coefficient of the linear correction. Substituting the moments gives $(\|F\|_1/E_0)^2=1+rk+r^2D/(3\theta)$, with $|k|\le1/2$ and $0\le D/\theta\le1$. Comparing with $(1+rk/2)^2$ and dividing the difference by $\|F\|_1/E_0+1+rk/2$ bounds the linearization error by $2r^2$.

Applying the resolvent identity from the leading proof once more bounds the remainder by $\|T-F\|_1\le r\|T-T_0\|_1\le E_0 r^2/(\sqrt3(1-r))\le 2E_0r^2$. By the reverse triangle inequality, passing from $\|F\|_1/E_0$ to $\|T\|_1/E_0$ adds at most $2r^2$ to the error. The full proof is checked by the Lean kernel.

:::

::: {.lemma #lem-ou-cauchy-thin-deficit lean="D5/S3/Analytic/Fourier/CauchyCornerThinSign.cauchy_corner_thin_deficit" title="Relative trace-norm deficit for a thin Cauchy corner"}

Set the regularizer to $a=1$ and suppose the real numbers $r,\theta,\ell$ satisfy $0<r\le\ell/960$. For a finite longer side, take $J=(0,s)$ for real $s$ with $r\le s$, and set $\theta=\arctan s$ and $\ell=\min(s,1)$. For a half-line longer side, take $J=(0,\infty)$ and set $\theta=\pi/2$ and $\ell=1$.

On the full-line complex Lebesgue space $L^2(\mathbb R)$, let $T$ be the integral operator with the zero-extended kernel

$$
\mathbf 1_{(0,r)}(u)\,\mathbf 1_J(v)\,\frac{1}{1-i(u+v)}.
$$

The kernel is square integrable on $\mathbb R^2$, the operator $T$ is trace class, and its full trace norm satisfies

$$
\frac{r\ell}{240}
\le 1-\frac{\|T\|_1}{\sqrt{r\theta}}
\le \frac{r\ell}{2}.
$$

:::

::: {.proof #pf-ou-cauchy-thin-deficit}

For a finite longer side, integrating $(1+t^2)^{-1}\ge 1/2$ over $[0,\ell]$ gives $\theta\ge\ell/2$. For $s\le1$ we have $\arctan s\le s$. For $s>1$ we have $\arctan s<\pi/2<8/5$. On the half-line, $\ell=1$ and $1/2\le\pi/2<8/5$. Thus both cases give $0<\ell\le1$, $\ell/2\le\theta\le(8/5)\ell$, and $0<\theta\le\pi/2$.

The coefficient of $r$ in the first relative correction is $-b(\theta)$, where

$$
b(\theta)=\frac{\sin^2\theta-\sqrt{(\theta^2-\sin^2\theta)/3}}{4\theta}.
$$

The bounds $\theta-\theta^3/6\le\sin\theta\le\theta$ give $\theta^2-\sin^2\theta=(\theta-\sin\theta)(\theta+\sin\theta)\le\theta^4/3$, so the square root is at most $\theta^2/3$. Sine concavity gives the chord bound $\sin\theta\ge 2\theta/\pi$. Since $\pi^2<10$, we have $\sin^2\theta\ge(2/5)\theta^2$, so the numerator is at least $\theta^2/15$. The square root is nonnegative and $\sin^2\theta\le\theta^2$, so the numerator is at most $\theta^2$. Dividing by $4\theta$ and applying the angle bounds gives

$$
\frac{\theta}{60}\le b(\theta)\le\frac{\theta}{4},
\qquad
\frac{\ell}{120}\le b(\theta)\le\frac{2\ell}{5}.
$$

Since $r\le\ell/960\le1/2$, the estimate for the first relative correction gives square integrability of the kernel and trace class for $T$. Write $d=1-\|T\|_1/\sqrt{r\theta}$ for the relative deficit. The same estimate gives $|d-rb(\theta)|\le4r^2$. [@lem-ou-cauchy-thin-correction]

The thinness assumption makes the quadratic error at most half the linear deficit.

$$
4r^2\le\frac{r\ell}{240}\le\frac{rb(\theta)}{2}<rb(\theta).
$$

Thus $d\ge r\ell/120-r\ell/240=r\ell/240$ and $d\le 2r\ell/5+r\ell/240\le r\ell/2$. The full proof is checked by the Lean kernel.

:::

The preceding deficit bound requires $r\le\ell/960$. When both sides shrink together along the squares $r=s\le1$, the ratio $r/\ell$ stays at $1$. Separating both kernel variables gives a remainder that retains a factor of the shorter width $r$. This lets us compare it with a deficit of order $r(r+s)$. [@lem-ou-cauchy-thin-deficit]

::: {.lemma #lem-ou-cauchy-thin-joint lean="D5/S3/Analytic/Fourier/CauchyCornerThinJoint.cauchy_corner_thin_joint" title="Joint estimates for a Cauchy corner with two short sides"}

Set the regularizer to $a=1$. Let $r,s$ be real with $0<r\le s$ and $\delta=r+s\le1/2$. Write $E_0=\sqrt{r\arctan s}$. On the full-line complex Lebesgue space $L^2(\mathbb R)$, use the zero-extended kernel

$$
K(u,v)=\mathbf 1_{(0,r)}(u)\,\mathbf 1_{(0,s)}(v)\,\frac{1}{1-i(u+v)}.
$$

The kernel is square integrable on $\mathbb R^2$ with witness $h_K$. The integral operator $T$ determined by $K$ and $h_K$ is trace class with witness $h_T$. Its full trace norm $n=\|T\|_1$ satisfies all three bounds.

$$
\begin{aligned}
\left|\frac{n}{E_0}-\left(1-\frac{r\delta}{6}\right)\right|&\le 2\delta^4,\\
\left|\frac{n}{E_0}-\left(1-\frac{r\delta}{6}\right)\right|&\le 7r\delta^3,\\
\left|\frac{n}{\sqrt{rs}}-\left(1-\frac{r^2+rs+s^2}{6}\right)\right|&\le 3\delta^4.
\end{aligned}
$$

:::

::: {.proof #pf-ou-cauchy-thin-joint}

The leading estimate shows that the kernel is square integrable and $T$ is trace class. Under the present hypotheses it also gives $\|T\|_1\le 2E_0$. [@lem-ou-cauchy-thin-leading]

Put $q(x)=(1-ix)^{-1}$, $g(x)=xq(x)^2$, and $\kappa=uvq(u)q(v)$. Comparing $(1-iu)(1-iv)$ with $1-i(u+v)$ gives $(1+\kappa)K=q(u)q(v)$ on the rectangle. Rewrite this as $K=q(u)q(v)-\kappa K$ and apply it once more to the $K$ on the right to get

$$
K(u,v)=q(u)q(v)-g(u)g(v)+\kappa^2 K(u,v).
$$

Extend each term by zero off the rectangle. Let $F$ be the operator of rank at most two given by the first two terms. The remainder is $M_{(u q(u))^2}T M_{(v q(v))^2}$, where $M_f$ denotes multiplication by $f$ and each multiplier is zero off its own interval. Since $|q|\le1$, their operator norms are at most $r^2$ and $s^2$, respectively. The trace-norm ideal inequality gives $\|T-F\|_1\le r^2s^2\|T\|_1$. By the reverse triangle inequality, the two trace norms divided by $E_0$ differ by at most $2r^2s^2$.

Orthonormalize $q,g$ on the output side and use the two-row Gram identity from the first relative correction. On a side of length $t$, put $A_t=\arctan t$. The substitution $x=\tan y$ gives squared norms $A_t$ and $B_t=(A_t-\sin A_t\cos A_t)/2$ for $q$ and $g$, and inner product $\langle q,g\rangle=M_t+iB_t$ with $M_t=\sin^2 A_t/2$. The Gram determinant of this pair is $\Delta_t=(A_t^2-\sin^2 A_t)/4$. Write $G$ for the Gram matrix of the two rows. [@lem-ou-cauchy-thin-correction]

$$
\|F\|_1^2=\operatorname{Tr}G+2\sqrt{\det G}
=A_r A_s-2M_r M_s+3B_r B_s+2\sqrt{\Delta_r\Delta_s}.
$$

After division by $E_0^2$, the quadratic terms are $-r^2/3$ from the arctangent factor, $-rs/2$ from the real parts of the cross moments, and $rs/6$ from the determinant term. They sum to $-r\delta/3$. Put $H=1-r\delta/6$. The moment bounds give $3\delta^4/2$ and $6r\delta^3$ as two bounds on the absolute difference between $(\|F\|_1/E_0)^2$ and $H^2$. Dividing by $\|F\|_1/E_0+H\ge23/24$ and adding $2r^2s^2$ gives the first two estimates using $rs\le\delta^2/4$ and $s\le\delta$.

Changing the denominator to $\sqrt{rs}$ multiplies the ratio by $\sqrt{\arctan s/s}$. This factor lies between $0$ and $1$ and differs from $1-s^2/6$ by at most $s^4/5$. The approximation $(1-s^2/6)H$ adds $-s^2/6$ to the quadratic correction and has cross term $r\delta s^2/36$. The total error is thus at most $2\delta^4+s^4/5+r\delta s^2/36\le3\delta^4$. The full proof is checked by the Lean kernel.

:::

::: {.lemma #lem-ou-cauchy-thin-uniform-deficit lean="D5/S3/Analytic/Fourier/CauchyCornerThinJoint.cauchy_corner_thin_uniform_deficit" title="Uniform relative trace-norm deficit for a thin Cauchy corner"}

Set the regularizer to $a=1$. Let $r,\theta,\ell$ be real with $0<r\le1/19200$. For a finite longer side, take $J=(0,s)$ for real $s$ with $r\le s$, and set $\theta=\arctan s$ and $\ell=\min(s,1)$. For a half-line longer side, take $J=(0,\infty)$ and set $\theta=\pi/2$ and $\ell=1$. On the full-line complex Lebesgue space $L^2(\mathbb R)$, use the zero-extended kernel

$$
K(u,v)=\mathbf 1_{(0,r)}(u)\,\mathbf 1_J(v)\,\frac{1}{1-i(u+v)}.
$$

The kernel is square integrable on $\mathbb R^2$ with witness $h_K$. The integral operator $T$ determined by $K$ and $h_K$ is trace class with witness $h_T$, and its full trace norm satisfies

$$
\frac{r\ell}{240}
\le 1-\frac{\|T\|_1}{\sqrt{r\theta}}
\le \frac{r\ell}{2}.
$$

:::

::: {.proof #pf-ou-cauchy-thin-uniform-deficit}

For a finite longer side with $s\le1/20$, we have $\delta=r+s\le1/10$. The joint estimate supplies both witnesses. Here $E_0=\sqrt{r\theta}$, and we write $d=1-\|T\|_1/E_0$. The second bound and $7r\delta^3\le r\delta/12$ give

$$
\frac{r\delta}{12}\le d\le\frac{r\delta}{4}.
$$

Now $s\le\delta\le2s$ and $\ell=s$, giving $r\ell/240\le d\le r\ell/2$. [@lem-ou-cauchy-thin-joint]

For a finite longer side with $s>1/20$, we have $\ell=\min(s,1)\ge1/20$, so $r\le1/19200\le\ell/960$. For the half-line, $\ell=1$ also gives $r\le\ell/960$. In both cases the earlier deficit estimate under $r\le\ell/960$ supplies both witnesses and the desired interval bound. [@lem-ou-cauchy-thin-deficit]

The full proof is checked by the Lean kernel.

:::

The uniform lemma gives the same upper limit $1/19200$ on the shorter width for every allowed longer side. For a given $\ell$, the separation condition can allow larger $r$, reaching $1/960$ when $\ell=1$. Both new lemmas are stated in the coordinates with $a=1$. The Dilation and Transpose section of the written proof below handles general scales and exchange of the two sides. [@thm-ou-cauchy-unequal-corner]

::: {.theorem #thm-ou-cauchy-unequal-corner status="written-proof" proof="pf-ou-cauchy-unequal-corner" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H, Trace Norm of a Cauchy Corner with Unequal Sides and its proof" request="https://github.com/the-omega-institute/trureturing-requests/issues/2005" title="Uniform logarithmic estimate and thin-side expansion for a Cauchy corner with unequal sides"}

The operator $C_{a,L,R}$ is trace class and is zero when $m=0$. Put $r=m/a$ and $s=M/a$, with $\arctan(\infty)=\pi/2$. For all side lengths specified above,

$$
\left|\|C_{a,L,R}\|_1-\frac12\log(1+2r)\right|
\le \sqrt2+\sqrt\pi .
$$

For $0<r\le1/2$ put $E_0=\sqrt{r\arctan s}$. The following bound holds uniformly for $s\ge r$, including $s=\infty$.

$$
\left|\frac{\|C_{a,L,R}\|_1}{E_0}-1\right|
\le \frac{r}{\sqrt3(1-r)} .
$$

In the coordinates with $a=1$, let $q,p$ be the scalar kernels below. The notation $q$ here is local to the thin-side expansion. The cell function $q(b)$ retains its definition in the crossover model. [Crossover model](appendix-h-cauchy-crossover.md#sec-ou-cauchy-crossover-model)

$$
\begin{aligned}
q(v)&=(1-iv)^{-1}, & p(v)&=i q(v)^2,\\
B&=\int_0^s |q(v)|^2\,dv=\arctan s, &
D&=\int_0^s |p(v)|^2\,dv, &
Z&=\int_0^s \overline{q(v)}\,p(v)\,dv.
\end{aligned}
$$

The first relative correction in the thin-side expansion is

$$
\frac{\|C_{a,L,R}\|_1}{E_0}
=1+\frac r2\left[
\frac{\operatorname{Re}Z}{B}
+\frac1{\sqrt3}\sqrt{\frac D B-\frac{|Z|^2}{B^2}}\right]+O(r^2).
$$

The constant in $O(r^2)$ is absolute. The coefficient of $r$ is strictly negative at $s=\infty$, which rules out an $o(r)$ relative error for the leading term uniform in the longer side. This also holds when the longer side is restricted to finite lengths.

:::

::: {.proof #pf-ou-cauchy-unequal-corner}

loning gave the written proof of this theorem.

## Dilation and Transpose

When $m=0$ the rectangle is empty and the operator is zero. Take $m>0$ for the rest of the proof. At each value of the shorter variable, the integral of the squared modulus of the kernel in the longer variable is bounded by $\int_0^\infty(a^2+x^2)^{-1}\,dx=\pi/(2a)$. Thus the kernel is square integrable and the squared Hilbert–Schmidt norm is at most $m\pi/(2a)$.

For each positive side length $b$, the unitary $U_b\colon H_b\to H_{b/a}$ is given by $(U_b f)(x)=\sqrt a\,f(ax)$. The Jacobian factor $a$ cancels the factor $a$ in the denominator, giving

$$
U_L C_{a,L,R} U_R^*=C_{1,L/a,R/a}.
$$

Let $J_b$ be pointwise complex conjugation on $H_b$. Taking the adjoint exchanges the kernel variables and conjugates the kernel, so the transpose is $J_R C_{a,L,R}^*J_L=C_{a,R,L}$. Taking the adjoint and conjugating the input and output vectors in a singular value decomposition both preserve singular values. We can therefore place the shorter side on the output.

## Rotated Laplace Integral and the Tail of the Longer Side

Put $\zeta=(1+i)/\sqrt2$ and $\rho=\operatorname{Re}\zeta=1/\sqrt2$. Using $\overline\zeta/\zeta=-i$, direct integration gives

$$
\frac{1}{a-ix}
=\zeta\int_0^\infty e^{-a\zeta w}e^{-\overline\zeta xw}\,dw,\qquad x\ge0.
$$

For finite $N$ with $0\le N\le M$, apply this formula to $x=u+v$ on $(0,m)\times(N,M)$. The integrand is $\zeta e^{-a\zeta w}(f_w\otimes g_w)$, with $f_w(u)=e^{-\overline\zeta uw}$ and $g_w(v)=e^{-\zeta vw}$. The rank-one operator $f\otimes g$ sends $h$ to $f\langle g,h\rangle$, has kernel $f(u)\overline{g(v)}$, and has full trace norm $\|f\|_2\|g\|_2$. For $w>0$,

$$
\|f_w\|_2\le\sqrt m,\qquad
\|g_w\|_2\le
\left(\int_N^\infty e^{-2\rho vw}\,dv\right)^{1/2}
=\frac{e^{-\rho Nw}}{\sqrt{2\rho w}} .
$$

On each compact subinterval of $w>0$, the real exponential decay at its left endpoint dominates both vectors. Dominated convergence and the rank-one norm formula give continuity of the integrand in trace norm. The integral of its norm is bounded by

$$
\frac{\sqrt m}{\sqrt{2\rho}}\int_0^\infty
w^{-1/2}e^{-\rho(a+N)w}\,dw
=\sqrt\pi\,\sqrt{\frac{m}{a+N}},
$$

by the Gaussian integral and $2\rho^2=1$. The Bochner integral therefore converges in the trace class, including when $M=\infty$. Pair it with two bounded test functions of bounded support. The absolute value of the resulting integrand is bounded by the product of their absolute values times $e^{-\rho aw}$. This majorant is integrable, so Fubini's theorem gives the scalar kernel above. Density and square integrability of the kernel identify the operators. Taking $N=0$ proves trace class for the whole corner. The same bound for arbitrary measurable input tails is [@lem-ou-cauchy-corner-tail].

## Square Comparison and Compression

The Carleman trace-norm formula gives the leading logarithmic term, and the square comparison controls the difference between that term and the trace norm of the square Cauchy corner. Compression and the tail estimate then account for the excess length on the longer side. [@lem-ou-cauchy-carleman-square-trace] [@lem-ou-cauchy-square-comparison]

Let $S=C_{a,m,m}$ and let $B_a$ be the shifted Carleman operator on $H_m$ with kernel $(a+u+v)^{-1}$. Write $h_w(u)=e^{-wu}$. The real Laplace representation is

$$
B_a=\int_0^\infty e^{-aw}(h_w\otimes h_w)\,dw .
$$

The vectors are continuous for $w>0$, and the integrand has trace norm at most $me^{-aw}$. The integral converges in the trace class, and pairing with test functions as above identifies its kernel. The integrand is positive and has trace $e^{-aw}\|h_w\|_2^2$. Continuity of the trace in trace norm and Tonelli's theorem give

$$
\|B_a\|_1=\operatorname{Tr}B_a
=\int_0^m\int_0^\infty e^{-(a+2u)w}\,dw\,du
=\frac12\log(1+2m/a).
$$

Since $\zeta/\overline\zeta=i$, integrating the rank-one kernel $e^{-\overline\zeta(u+v)w}$ with scalar $\zeta e^{-a\overline\zeta w}$ gives $iB_a$. The preceding representation for $S$ uses the same rank-one kernel. The norm majorant $me^{-\rho aw}$ gives convergence and identification of the kernel by the same argument. Integrating the derivative of the exponential along the segment from $\overline\zeta$ to $\zeta$ gives

$$
|e^{-a\zeta w}-e^{-a\overline\zeta w}|
\le 2\rho aw\,e^{-\rho aw}.
$$

The rank-one kernel has trace norm $\int_0^m e^{-2\rho uw}\,du\le(2\rho w)^{-1}$, so

$$
\|S-iB_a\|_1\le\int_0^\infty a e^{-\rho aw}\,dw=\sqrt2.
$$

This comparison reuses the square argument for adjacent cells. [Trace Norm of the Adjacent-Cell Blocks](appendix-h-cauchy-crossover.md#sec-ou-cauchy-large-product-adjacent-blocks)

On $L^2(\mathbb R)$, write $P_I$ for the orthogonal projection given by multiplication by the indicator of an interval $I$. Set $C=C_{a,m,M}$. The identity $S=CP_{(0,m)}$ gives $\|S\|_1\le\|C\|_1$. Orthogonal projections contract the trace norm, as follows by applying the rank-one norm formula term by term to a singular value decomposition. The tail bound with $N=m$ gives

$$
0\le\|C\|_1-\|S\|_1
\le\sqrt\pi\,\sqrt{\frac{m}{a+m}} .
$$

The square comparison, the reverse triangle inequality, and $\|iB_a\|_1=\|B_a\|_1$ give the logarithmic estimate in the theorem.

Restricting either interval amounts to multiplying on that side by an orthogonal projection, so the trace norm increases under interval enlargement. For fixed $m$ and $N\to\infty$, the same tail bound gives trace-norm convergence of the zero-extended $C_{a,m,N}$ to $C_{a,m,\infty}$. More generally, when the two intervals increase to an allowed limiting rectangle, dominated convergence gives strong convergence of the two projections. Approximate the limiting corner by a finite-rank operator and apply the two projections to each of its rank-one terms. This gives trace-norm convergence for the finite-rank approximation. The triangle inequality and projection contractivity bound the remaining error by twice the approximation error, so the corners converge in trace norm to the limiting corner.

## Thin-Side Expansion and First Relative Correction

In the coordinates with $a=1$, take the rectangle $(0,r)\times(0,s)$ with $0<r\le1/2$. Since $|q(v)|\le1$, the kernel has the pointwise expansion

$$
\frac{1}{1-i(u+v)}
=\frac{q(v)}{1-iuq(v)}
=\sum_{k=0}^\infty u^k i^k q(v)^{k+1}.
$$

Let $T_k$ be the operator for the $k$th term. On $(0,s)$ we have $\|q^{k+1}\|_2\le\|q\|_2=\sqrt B$, including when $s=\infty$. Integrating $u^{2k}$ and using the rank-one norm formula gives

$$
\|T_k\|_1\le E_0\frac{r^k}{\sqrt{2k+1}},\qquad
\|T_0\|_1=E_0 .
$$

The operator series converges absolutely in trace norm. The sum of the absolute values of the scalar kernels is bounded by $|q(v)|/(1-r)$, which is square integrable on the rectangle. Dominated convergence gives the limit of the kernels in $L^2$, so the trace-norm sum is the Cauchy corner. The reverse triangle inequality yields

$$
\left|\|C_{1,r,s}\|_1-E_0\right|
\le\sum_{k\ge1}\|T_k\|_1
\le E_0\frac{r}{\sqrt3(1-r)} .
$$

Summing from $k=2$ bounds the remainder by $E_0r^2/(\sqrt5(1-r))$. Put $F=T_0+T_1$, with kernel $q+up$. In the orthonormal output vectors $1/\sqrt r$ and $\sqrt{12}(u-r/2)/r^{3/2}$, its two rows have scalar kernels

$$
\sqrt r\,(q+rp/2),\qquad \frac{r^{3/2}}{\sqrt{12}}\,p.
$$

The matrix $G$ of $FF^*$ on their span is the Gram matrix of the two rows. Each entry integrates one row times the complex conjugate of the other. The trace is the sum of their squared norms. Subtracting the appropriate multiple of the second row from the first removes its $p$ term and preserves the Gram determinant. Hence

$$
\operatorname{Tr}G=rB+r^2\operatorname{Re}Z+\frac{r^3}{3}D,\qquad
\det G=\frac{r^4}{12}(BD-|Z|^2).
$$

The two eigenvalues of $G$ are the squared singular values of $F$, with a zero included if needed. Squaring the sum of their square roots gives

$$
\frac{\|F\|_1^2}{rB}
=\frac{\operatorname{Tr}G+2\sqrt{\det G}}{rB}
=1+r\left[\frac{\operatorname{Re}Z}{B}
+\frac1{\sqrt3}\sqrt{\frac D B-\frac{|Z|^2}{B^2}}\right]
+\frac{r^2D}{3B}.
$$

Cauchy–Schwarz gives $|Z|^2\le BD$, and $|p|\le|q|$ gives $0\le D\le B$. The bracket lies between $-1$ and $1+1/\sqrt3$. For $0<r\le1/2$ the squared ratio is at least $1-r\ge1/2$ and has an absolute upper bound. Taylor expansion of the square root on this fixed interval gives the uniform expansion of $\|F\|_1/E_0$. The trace-norm bound on the terms with $k\ge2$ transfers the expansion to $\|C_{1,r,s}\|_1/E_0$.

At $s=\infty$, the substitution $v=\tan\theta$ gives $B=\pi/2$ and $D=\int_0^{\pi/2}\cos^2\theta\,d\theta=\pi/4$. Integrating $\overline q p=(-v+i)/(1+v^2)^2$ gives $Z=-1/2+i\pi/4$. The coefficient of $r$ is then

$$
\frac12\left[-\frac1\pi+\frac1{\sqrt3}\sqrt{\frac14-\frac1{\pi^2}}\right]<0 .
$$

Comparing the squares of the radical term and $1/\pi$ reduces the strict inequality to $\pi<4$, which follows from $\pi/4=\int_0^1(1+t^2)^{-1}\,dt<1$. The leading term's relative error on the half-line therefore has a nonzero linear term. As $s\to\infty$, the quantities $B,D,Z$ converge to their half-line values, so a sufficiently large fixed finite $s$ also gives a nonzero coefficient. This rules out a uniform $o(r)$ relative error over finite longer sides as well.

When $0<r\le s\to0$, the bound $0\le s-\arctan s\le s^3/3$ gives $\|C_{a,L,R}\|_1=\sqrt{rs}\,(1+O(r+s^2))$. When $r\to0$ and $s\to\infty$, finite $s$ satisfies $\pi/2-\arctan s=\int_s^\infty(1+t^2)^{-1}\,dt\le1/s$. Thus $\|C_{a,L,R}\|_1=\sqrt{\pi r/2}\,(1+O(r+1/s))$, where $1/\infty=0$. For fixed $s>0$, the leading multiple of $\sqrt r$ is $\sqrt{\arctan s}$, which increases strictly with $s$.

:::

## Costs of True Cell-Edge Cuts in the Finite Window

Use the exact cutoff-first order-two model with width parameter $A>0$. Let $I=(-1,1)$, let $P$ be multiplication by the indicator of $I$, and let $K_A$ be the full-line covariance multiplier with symbol $\mathbf1_{\{\xi>0\}}e^{-2\xi/A}$. The reference state is $\sigma=X/W$, where $X=(K_AP)^*(K_AP)=PK_A^2P$ and $W=\operatorname{Tr}X$. With Lebesgue measure in the $v$ coordinate, the unitary Fourier convention gives the kernel of $X$ on $I$. [Exact Model and Bloch Fibers](appendix-h-cauchy-crossover.md#sec-ou-cauchy-crossover-model)

$$
\frac1{2\pi}\int_0^\infty e^{-4\xi/A}e^{i\xi(v-v')}\,d\xi
=\frac1{2\pi(4/A-i(v-v'))}.
$$

This is a positive rank-one integral. The vectors $v\mapsto e^{i\xi v}$ depend continuously on $\xi$ in $L^2(I,dv)$ and have squared norm $2$. The integrand therefore has full trace norm $(1/\pi)e^{-4\xi/A}$ and integrating its trace gives $W=A/(4\pi)$. The change of coordinate $t=Av/4$ induces the unitary $f(v)\mapsto\sqrt{4/A}\,f(4t/A)$. Multiplying the kernel by the Jacobian factor $4/A$ and dividing by $W$ gives the kernel of $\sigma$ in the width-normalized coordinate

$$
\frac2A\,\frac1{1-i(t-t')},\qquad t,t'\in J_A=(-A/4,A/4).
$$

Cut a subinterval of $J_A$ at $t=c$. Let $L$ be the length on the right and $R$ the length on the left. Use $u=t-c$ on the right output and $v=c-t'$ on the left input. Translation and reflection preserve Lebesgue measure, and $t-t'=u+v$. Thus the upper right block with the factor $2/A$ removed is $C=C_{1,L,R}$. The reference state is self-adjoint, so the other block is its adjoint. On the direct sum of the right and left subspaces, the cut removes the operator

$$
\frac2A
\begin{pmatrix}0&C\\ C^*&0\end{pmatrix}.
$$

The square of the unscaled matrix is $\operatorname{diag}(CC^*,C^*C)$. Taking its positive square root and trace gives the exact full trace-norm cost $(4/A)\|C\|_1$ for this cut of the reference state. A zero length on either side gives zero cost. [Cauchy Cuts and Equal Cells](appendix-h-cauchy-finite-window.md#sec-ou-cauchy-finite-window-cuts)

The finite-window proof first cuts at the center, then selects the true cell edge on one half-window at which to discard the endpoint region. Put $d=1-|v|$, $z=\sqrt d$, and $h=\sqrt{\log(eA)/A}$. For $0<\ell\le1$, the ordinary cell edges are $z_j=e^{-j\ell/2}$ for $0\le j\le n$, with either floor convention below.

$$
n=\left\lfloor\frac{\log A-\log 2}{\ell}\right\rfloor
\qquad\text{or}\qquad
n=\left\lfloor\frac{\log A}{\ell}\right\rfloor .
$$

For sufficiently large $A$ we have $z_0=1>10h$, and either floor gives $z_n\le\sqrt{2e/A}<10h$. Let $z_*$ be the last edge with $z_j\ge10h$ in the decreasing sequence of edges. The next edge lies below $10h$, giving $10h\le z_*<10e^{\ell/2}h$. The endpoint side $z<z_*$ has $t$-length $m=Az_*^2/4$ and the rest of the half-window has length $M=A(1-z_*^2)/4$. For sufficiently large $A$ these are the shorter and longer lengths, respectively, and uniformly for $0<\ell\le1$,

$$
25\log(eA)\le m<25e\log(eA),\qquad M\sim A/4 .
$$

The full trace-norm cost of this single cut of the half-window is therefore

$$
\frac4A\|C_{1,L,R}\|_1
=\frac2A\log(1+2m)+O(A^{-1})
=\frac2A\log\log A+O(A^{-1}).
$$

On the same half-window, one can take $\ell=A^{-2}$ and cut at the first ordinary edge $d=e^{-\ell}$. Both floor conventions include this edge for sufficiently large $A$. The cell adjacent to the center has length $m=(A/4)(1-e^{-A^{-2}})$ and the rest of the half-window has length $M=(A/4)e^{-A^{-2}}$. Taylor expansion of the exponential gives $m=(4A)^{-1}(1+O(A^{-2}))$, and $M\sim A/4$. With $r=m$ and $s=M$, the thin-side estimate for a longer side tending to infinity gives the full trace-norm cost

$$
\frac4A\|C_{1,L,R}\|_1
=\sqrt{2\pi}\,A^{-3/2}\bigl(1+O(A^{-1})\bigr).
$$

Each of these costs measures one cell-edge cut of the reference state. The total finite-window error also involves the other cuts and the other approximation errors in the crossover proof. [Square-Root Distance Mesh and Reference Error](appendix-h-cauchy-finite-window.md#sec-ou-cauchy-finite-window-reference)

For finite side lengths, the [finite rectangle also has a geometric-mean bound](appendix-h-cauchy-finite-window.md#lem-ou-cauchy-corner-trace).
