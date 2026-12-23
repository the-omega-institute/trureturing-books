# Order-Two Cauchy Contrast for a Finite Width–Spacing Product

As the window width parameter $A$ grows and the logarithmic depth spacing $\ell$ shrinks, the product $A\ell$ controls the pinching disturbance of the full-line reference state. In the ultrafine regime, the reference state and the crossing defect state each contribute two units in full trace norm. At a finite positive product, the reference contribution depends on the distance from the endpoint, while the defect contribution still tends to two. See [@thm-ou-order-two-ultrafine-contrast].

In coordinates where the Cauchy kernel has width one, an ordinary cell at distance $d$ from the endpoint approaches length $cd/4$, where $c=\lim A\ell$. Translation between equal cells gives a Bloch phase. Subtracting the one-cell compression in each fiber and averaging the full trace norm over phase gives the local reference coefficient. Averaging over distance within the window gives the reference contribution for the whole window.

## Exact Model and Bloch Fibers {#sec-ou-cauchy-crossover-model}

Remove the Gaussian cutoff at fixed $A$ and fixed window center, then remove the single full-weight carrier. With the window centered at the origin, the exact covariance on $L^2((-A,A),dy/(2A))$ has kernel $(1-i(y-y')/2)^{-1}$ relative to $dy'/(2A)$. All limits below start from this covariance. Logarithms are natural, and complex Hilbert space inner products are linear in the second argument. Write $\|Z\|_1=\operatorname{Tr}|Z|$ for the full trace norm and $\|L\|_2$ for the Hilbert–Schmidt norm. The half trace norm is $\tfrac12\|Z\|_1$. Use the unitary Fourier transform and its inverse

$$
\begin{aligned}
\widehat f(\xi)&=(2\pi)^{-1/2}\int_{\mathbb R}e^{-i\xi v}f(v)\,dv,\\
f(v)&=(2\pi)^{-1/2}\int_{\mathbb R}e^{i\xi v}\widehat f(\xi)\,d\xi .
\end{aligned}
$$

The two transforms extend to $L^2$. Let $H=\log A\ge6$, $a=2/A$, and $I=(-1,1)$. Let $P=P_I$ be multiplication by the indicator of $I$ on $L^2(\mathbb R)$. The input and state space is $L^2(I,dv)$, embedded in the full-line space by zero extension.

$$
\begin{aligned}
K_A&=\mathcal F^{-1}M_{\mathbf1_{\xi>0}e^{-a\xi}}\mathcal F,
& k_A(v-w)&=\frac1{2\pi(a-i(v-w))},\\
B&=PK_AP, & L_0&=K_AP,\qquad C=(1-P)K_AP,\\
X&=L_0^*L_0,\qquad G=C^*C, &
W&=\operatorname{Tr}X,\qquad g=\operatorname{Tr}G,\qquad T_2=\operatorname{Tr}B^2 .
\end{aligned}
$$

The reference state, defect state, and order-two contrast are

$$
\sigma=X/W,\qquad \eta=G/g,\qquad D=\sigma-B^2/T_2.
$$

At order two the contrast divisor is $2-1=1$. Take $0<\ell\le1$, use either of the following ordinary cell counts, and set $T=n\ell$.

$$
n=\left\lfloor\frac{H-\log 2}{\ell}\right\rfloor
\qquad\text{or}\qquad
n=\left\lfloor\frac H\ell\right\rfloor .
$$

On each half of $I$, set $d(v)=1-|v|$ and $s=-\log d(v)$. The ordinary cells are $j\ell\le s<(j+1)\ell$ for $0\le j<n$, and each half has its own tail cell $s\ge T$. Cell boundaries may be assigned up to null sets. Write $P_J$ for multiplication by the indicator of cell $J$. The pinching and its full trace-norm disturbance are

$$
\Pi Z=\sum_J P_J Z P_J,\qquad \Delta_Z=\|(1-\Pi)Z\|_1 .
$$

For $b>0$, let $C_0(b)$ be the compression of the kernel $k(t-t')=(1-i(t-t'))^{-1}$ to $L^2(0,b)$. Write $e_\xi(t)=e^{i\xi t}$ and $(f\otimes p)u=f\langle p,u\rangle$. On a cell of length $b$, $\|e_\xi\|^2=b$. The phase probability measure is $d\mu(\theta)=d\theta/(2\pi)$, and the Bloch symbol is $2\pi$-periodic.

$$
\begin{aligned}
\xi_j&=(\theta+2\pi j)/b,\\
F_b(\theta)&=\frac{2\pi}{b}\sum_{j\in\mathbb Z:\,\xi_j>0}
e^{-\xi_j}(e_{\xi_j}\otimes e_{\xi_j}),\\
q(b)&=\frac1b\int_0^{2\pi}\|F_b(\theta)-C_0(b)\|_1\,d\mu(\theta),\\
Q(c)&=\int_0^1 q(cd/4)\,dd\quad(0<c<\infty),\qquad Q(0)=2,\qquad Q(\infty)=0.
\end{aligned}
$$

For the defect state, use the multiplier $m_{\mathrm d}(\xi)=1/(4\cosh^2(\pi\xi))$. Its convolution kernel $k_{\mathrm d}$ has $k_{\mathrm d}(0)=1/(4\pi^2)$. Let $C_{\mathrm d,\ell}$ be the convolution compressed to $L^2(0,\ell)$ and write $\omega_j=(\theta+2\pi j)/\ell$.

$$
\begin{aligned}
F_{\mathrm d,\ell}(\theta)&=\frac1\ell\sum_{j\in\mathbb Z}m_{\mathrm d}(\omega_j)
(e_{\omega_j}\otimes e_{\omega_j}),\\
d_\ell&=\frac1{\ell k_{\mathrm d}(0)}
\int_0^{2\pi}\|F_{\mathrm d,\ell}(\theta)-C_{\mathrm d,\ell}\|_1\,d\mu(\theta).
\end{aligned}
$$

## Stability under a Change of Slab Coordinates {#sec-ou-cauchy-slab-gram}

::: {.lemma #lem-ou-cauchy-slab-gram title="Cauchy slab Gram stability under a small deformation" lean="D5/S3/Analytic/Fourier/CauchySlabGram.cauchy_slab_gram"}
Fix $a>0$, $\epsilon<1$, and an input interval $J=[l,h]$. Let $\varphi,j:\mathbb R\to\mathbb R$, with $j$ measurable, satisfy

$$
 |j(x)-1|\le\epsilon,\qquad
 |\varphi(x)-\varphi(y)-(x-y)|\le\epsilon|x-y|
 \quad(x,y\in\mathbb R).
$$

Use the kernels

$$
 K(x,y)=\frac{\mathbf 1_J(y)}{a-i(x-y)},\qquad
 L(x,y)=\frac{\mathbf 1_J(y)\sqrt{j(x)j(y)}}{a-i(\varphi(x)-\varphi(y))}.
$$

Both kernels belong to $L^2(\mathbb R^2)$. Their integral operators $U,V$ on complex $L^2(\mathbb R)$ satisfy

$$
 \|V-U\|_2^2\le\left(\frac{2\epsilon}{1-\epsilon}\right)^2\|U\|_2^2.
$$

The difference $V^*V-U^*U$ is trace class. If $\|V\|_2^2\le\|U\|_2^2$, then

$$
 \|V^*V-U^*U\|_1\le\frac{4\epsilon}{1-\epsilon}\|U\|_2^2.
$$
:::

::: {.proof #pf-ou-cauchy-slab-gram}
The weight bound implies $\epsilon\ge0$ and makes $j$ positive. The shift bound gives a Lipschitz constant $1+\epsilon$ for $\varphi$. The change in the numerator and the difference of the reciprocal denominators each contribute at most $\epsilon|K(x,y)|/(1-\epsilon)$. Integrating the squared kernel bound gives the Hilbert–Schmidt estimate. The identity $V^*V-U^*U=V^*(V-U)+(V-U)^*U$ gives trace-class membership and the trace-norm bound by the Hilbert–Schmidt product inequality. The full proof is checked by the Lean kernel.
:::

## Crossover Limit and Endpoint Criteria {#sec-ou-cauchy-crossover-theorem}

The [finite-window error bounds](appendix-h-cauchy-finite-window.md) quantify this limit at the actual product $x=A\ell$. For the local coefficient, the [strict decrease theorem](appendix-h-cauchy-finite-window.md#thm-ou-cauchy-cell-strict-decrease) gives a positive lower slope on every compact interval of cell widths.

::: {.theorem #thm-ou-order-two-cauchy-crossover title="Finite-product crossover for the order-two Cauchy contrast" status="written-proof" proof="pf-ou-order-two-cauchy-crossover" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H, Crossover Limit and Endpoint Criteria and its proof" request="https://github.com/the-omega-institute/trureturing-requests/issues/1989"}

In the cutoff-first model above, set $x=A\ell$. For $H\ge6$ and $0<\ell\le1$, the following estimates have absolute constants for both floor conventions.

$$
\begin{aligned}
|\Delta_\eta-d_\ell|&=O(H^{-1}),\qquad d_\ell\longrightarrow 2\quad(\ell\downarrow0),\\
0\le \Delta_\eta+\Delta_\sigma-\Delta_{\eta-\sigma}
&=O\!\left(\sqrt{\frac{\log(eH)}H}\right),\\
0\le \Delta_\sigma&\le C_*\frac{1+\log x}{\sqrt x}
\quad(x\ge1),\\
0\le 2-\Delta_\sigma&\le C_*\bigl[x\log(e/x)+A^{-1}\bigr]
\quad(0<x\le1).
\end{aligned}
$$

The cell function $q$ is continuous and nonincreasing on $(0,\infty)$, satisfies $0<q(b)<2$, and has limits $2$ at zero and $0$ at infinity. Along every sequence with $A\to\infty$, $\ell\to0$, and $A\ell\to c\in[0,\infty]$, the two floor conventions may alternate arbitrarily, and

$$
\begin{aligned}
\Delta_\sigma&\longrightarrow Q(c),\\
\frac AH\Delta_D&\longrightarrow \Phi(c)=\frac2\pi[2+Q(c)],\\
\frac AH\,\frac12\Delta_D&\longrightarrow \frac1\pi[2+Q(c)].
\end{aligned}
$$

The half trace-norm disturbances of $\sigma$ and $\eta$ tend to $Q(c)/2$ and $1$, respectively. The full trace-norm profile $\Phi$ is continuous on $[0,\infty]$, strictly decreasing on $(0,\infty)$, and takes the endpoint values $8/\pi$ and $4/\pi$. Along sequences with $A\to\infty$ and $\ell\to0$, $\frac AH\Delta_D\to8/\pi$ if and only if $A\ell\to0$, and $\frac AH\Delta_D\to4/\pi$ if and only if $A\ell\to\infty$. The half trace-norm criteria have values $4/\pi$ and $2/\pi$, respectively.
:::

::: {.proof #pf-ou-order-two-cauchy-crossover}
The proof is due to loning. Let $H=\log A\ge6$, $0<\ell\le1$, $a=2/A$, and $I=(-1,1)$. Take

$$
n=\left\lfloor\frac{H-\log 2}{\ell}\right\rfloor
\qquad\text{or}\qquad n=\left\lfloor\frac H\ell\right\rfloor,\qquad T=n\ell .
$$

On each half of $I$, use depth $s=-\log(1-|v|)$, with ordinary cells $j\ell\le s<(j+1)\ell$ for $0\le j<n$ and a separate tail cell $s\ge T$. Let $\Pi$ pinch to these cells. Throughout the proof, $\Delta_Z=\|(1-\Pi)Z\|_1$ with $\|Z\|_1=\operatorname{Tr}|Z|$.

The unitary from $L^2((-A,A),dy/(2A))$ to $L^2(I,dv)$ is $f\mapsto f(A\,\cdot)/\sqrt2$. Before normalization, the given covariance becomes the kernel relative to Lebesgue measure

$$
\tfrac12(1-iA(v-w)/2)^{-1}=(2\pi/A)k_A(v-w),
\qquad k_A(v-w)=[2\pi(a-i(v-w))]^{-1}.
$$

Inverting the one-sided multiplier $\mathbf1_{\xi>0}e^{-a\xi}$ under the unitary Fourier convention gives the kernel $k_A$ of $K_A$. The common factor $2\pi/A$ cancels in the normalized square. Write $P=P_I$, $L_0=K_AP$, $B=PK_AP$, $C=(1-P)K_AP$, $X=L_0^*L_0$, and $G=C^*C$. The normalizations are $\sigma=X/W$, $\eta=G/g$, and $D=\sigma-B^2/T_2$, where $W=\operatorname{Tr}X$, $g=\operatorname{Tr}G$, and $T_2=\operatorname{Tr}B^2$.

### Traces and Spatial Separation of the States {#sec-ou-cauchy-crossover-separation}

The two output projections are orthogonal, so $X=B^2+G$. For full-line output the squared kernel integral is the same at each input $v$. For output in $I$, the overlap of $I$ with its translate at displacement $0\le z\le2$ has length $2-z$. The two squared kernel integrals also establish trace-class membership of the Grams.

$$
\begin{aligned}
W&=\frac2{4\pi^2}\int_{\mathbb R}\frac{dz}{a^2+z^2}=\frac{A}{4\pi},\\
T_2&=\frac1{2\pi^2}\int_0^2\frac{2-z}{a^2+z^2}\,dz
=\frac{A\arctan A-\frac12\log(1+A^2)}{2\pi^2},\\
g&=\frac{A\arctan(1/A)+\frac12\log(1+A^2)}{2\pi^2}
=\frac{H+1+O(A^{-2})}{2\pi^2}.
\end{aligned}
$$

In particular, $g\ge H/(2\pi^2)$. Restricting the second integral to $0<z<a$ gives $T_2\gtrsim A$. Here and below, $\lesssim$ denotes an inequality up to an absolute multiplicative constant. Since $g/W=O(H/A)$ and $H/A=O(H^{-1})$, we have

$$
D=\frac g{T_2}(\eta-\sigma),\qquad r_A=\frac AH\frac g{T_2}=\frac2\pi+O(H^{-1}).
$$

For Hilbert–Schmidt factors with a common output space, $\|R^*S\|_1\le\|R\|_2\|S\|_2$. For finite-rank factors, pair the product with a bounded contraction and apply Hilbert–Schmidt Cauchy–Schwarz and trace-norm duality. Finite-rank approximation and completeness of the trace class give the general case. Adding and subtracting $R^*S$ gives

$$
\|R^*R-S^*S\|_1\le(\|R\|_2+\|S\|_2)\|R-S\|_2 .
$$

Averaging conjugations by the diagonal unitaries that assign independent signs to the cells gives $\Pi$. It therefore contracts the trace norm and preserves trace by cyclicity. It commutes with compression to any union of cells, and $1-\Pi$ has norm at most $2$, so $\Delta_Z\le2\operatorname{Tr}Z$ for $Z\ge0$.

Each tail has length $\beta=e^{-T}$. In the order of the two floor conventions, the floor error gives

$$
T=H+O(1),\qquad \beta/a\in[1,e^\ell)\quad\text{or}\quad [1/2,e^\ell/2).
$$

For a measurable input region $S$, the restricted trace of a Gram is $\operatorname{Tr}(P_S L^*L)=\|LP_S\|_2^2$. The full-line integral of the squared kernel of $L_0$ is $W/2$, so $\operatorname{Tr}(P_S\sigma)=|S|/2$. Integrating over the two exterior rays for $C$ gives the input density of $G$,

$$
\rho_G(v)=\frac1{4\pi^2}\left(\int_{1+v}^\infty\frac{dz}{a^2+z^2}
+\int_{1-v}^\infty\frac{dz}{a^2+z^2}\right)\lesssim (a+d(v))^{-1}.
$$

The last bound uses $(a^2+z^2)^{-1}\le2(a+z)^{-2}$. Set $r=\ell\lceil(\log H)/\ell\rceil$ and let $E$ project onto $s\ge r$ on both sides. Since $r<\log H+1\le H-\log 2-1<T$, the region is a union of whole cells. The density bound and $g\gtrsim H$ give

$$
\begin{aligned}
\epsilon_\eta&=\operatorname{Tr}((1-E)\eta)
\lesssim H^{-1}\int_{e^{-r}}^1\frac{dd}{a+d}\le C_*r/H,\\
\epsilon_\sigma&=\operatorname{Tr}(E\sigma)=e^{-r}\le H^{-1}.
\end{aligned}
$$

For a state $Z$ and a projection $R$, put $\epsilon=\operatorname{Tr}((1-R)Z)$. Split $Z$ into four blocks. The omitted diagonal block has trace $\epsilon$. Factoring the corner $RZ(1-R)$ through $Z^{1/2}$ and applying the Hilbert–Schmidt product bound gives trace norm at most $\sqrt{\epsilon(1-\epsilon)}$. Hence

$$
\|Z-RZR\|_1\le\epsilon+2\sqrt{\epsilon(1-\epsilon)} .
$$

Apply this estimate to $\eta$ with $R=E$ and to $\sigma$ with $R=1-E$, then apply $1-\Pi$, which at most doubles each error. The two compressed disturbances have orthogonal supports, so the trace norm of their difference is the sum of their norms. The triangle and reverse triangle inequalities give the nonnegative additive deficit $\Delta_\eta+\Delta_\sigma-\Delta_{\eta-\sigma}=O(\sqrt{\log(eH)/H})$.

### Bloch Coefficients and Trace-Norm Finite Sections {#sec-ou-cauchy-crossover-fibers}

Let $m$ be a bounded integrable nonnegative multiplier. The compression of its convolution operator to a finite interval $J$ is the Bochner integral of $m(\xi)(e_\xi\otimes e_\xi)/(2\pi)$ against $d\xi$. The integrand has integrable trace norm $|J|m(\xi)/(2\pi)$. Evaluating the weak kernel identifies the compression, whose trace is $|J|(2\pi)^{-1}\int_{\mathbb R}m$. For a cell of length $b$, define

$$
F_{m,b}(\theta)=\frac1b\sum_{j\in\mathbb Z}m(\xi_j)(e_{\xi_j}\otimes e_{\xi_j}),
\qquad \xi_j=(\theta+2\pi j)/b .
$$

The exponentials on the cell vary continuously in $L^2$ with frequency, so each summand is strongly measurable in the trace class. The substitution $\theta=b\xi-2\pi j$ tiles the frequency line by the alias intervals. The integral against $\mu$ of the sum of the trace norms is $b\int_{\mathbb R}m/(2\pi)$. The series thus converges in trace norm almost everywhere and in Bochner $L^1$. Both multipliers here decay exponentially, giving convergence at every phase. The vectors $b^{-1/2}e_{\xi_j}$ form the twisted Fourier orthonormal basis, with eigenvalues $m(\xi_j)$. Taking $m(\xi)=2\pi\mathbf1_{\xi>0}e^{-\xi}$ gives the convolution kernel $k$ and the symbol $F_b$.

Use the convention $\widehat F(p)=\int e^{-ip\theta}F(\theta)\,d\mu(\theta)$. Applying the same substitution to $F_{m,b}$, with $e^{-ip\theta}=e^{-ipb\xi}$ for integer $p$, gives the kernel of coefficient $p$

$$
\frac1{2\pi}\int_{\mathbb R}m(\xi)e^{i\xi(u-v-pb)}\,d\xi,\qquad 0<u,v<b.
$$

On $(0,Nb)$, the coordinate difference for block row $i$ and column $j$ is $(ib+u)-(jb+v)$. Thus the block is $\widehat F_{m,b}(j-i)$, and the zeroth coefficient is the one-cell compression. The reference coefficients fail to be absolutely summable in trace norm. Indeed, for the unit constant function $e=b^{-1/2}\mathbf1$ on the cell,

$$
p\langle e,\widehat F_b(p)e\rangle
=\frac1b\int_0^b\int_0^b\frac{p}{1-i(u-v-pb)}\,du\,dv
\longrightarrow -i\qquad (|p|\to\infty).
$$

The fraction converges uniformly to $1/(ib)$, giving a trace-norm lower bound of $1/(2|p|)$ for large $|p|$. We can control finite sections directly in Bochner $L^1$. Let $\mathcal U$ be the cell space, let $S$ be a Bochner $L^1(d\mu)$ function with values in $\mathcal S_1(\mathcal U)$, and put $T_N(S)_{ij}=\widehat S(j-i)$ for $0\le i,j<N$. With $v_N(\theta)=(e^{ij\theta})_{j=0}^{N-1}$, the block entries give

$$
\begin{aligned}
T_N(S)&=\int(v_N(\theta)\otimes v_N(\theta))\otimes S(\theta)\,d\mu(\theta),\\
\|T_N(S)\|_1&\le N\int\|S(\theta)\|_1\,d\mu(\theta).
\end{aligned}
$$

The outer tensor product is the operator tensor product of the rank-one matrix and $S(\theta)$. The matrix has entry $e^{i(i-j)\theta}$ in position $(i,j)$ and sole nonzero eigenvalue $N$, so the integrand has trace norm $N\|S(\theta)\|_1$.

First take a trigonometric polynomial $S=\sum_{|p|\le M}e^{ip\theta}S_p$, with $N>2M$. Replace each truncated shift that reads column $i+p$ in row $i$ by the cyclic shift modulo $N$. The difference has exactly $|p|$ wrap entries in distinct rows and columns, so it has $|p|$ singular values equal to one. The replacement costs at most $\sum_{|p|\le M}|p|\|S_p\|_1$ in trace norm. At $\theta_l=2\pi l/N$, the column vector $(N^{-1/2}e^{ij\theta_l})_{j=0}^{N-1}$ is an eigenvector of the cyclic shift with eigenvalue $e^{ip\theta_l}$. The cyclic operator therefore splits into the direct sum of $S(\theta_l)$. Its trace norm divided by $N$ is a Riemann sum for the continuous function $\|S(\theta)\|_1$, and the replacement error divided by $N$ tends to zero.

For general $S$, use the Fejér kernel $K_M(\alpha)=M^{-1}|\sum_{j=0}^{M-1}e^{ij\alpha}|^2$. It is nonnegative and integrates to one against $\mu$. At circular distance at least $\delta$ from zero, for $0<\delta<\pi$, the geometric sum gives $K_M\le 1/(M\sin^2(\delta/2))$. Translations are continuous in Bochner $L^1$. Approximate the integrable function by simple functions, and use regularity of Lebesgue measure to approximate their measurable sets by finite unions of arcs. Such unions have vanishing symmetric difference in measure with their small translates. Translation isometry passes this conclusion to $S$.

The convolution $S_M=\int K_M(\alpha)S(\cdot-\alpha)\,d\mu(\alpha)$ therefore exists in Bochner $L^1$. Fubini and the finite Fourier expansion of the kernel express $S_M$ as the polynomial with coefficients $(1-|p|/M)\widehat S(p)$ for $|p|<M$. Moreover,

$$
\|S_M-S\|_{L^1}\le
\int K_M(\alpha)\|S(\cdot-\alpha)-S\|_{L^1}\,d\mu(\alpha)\longrightarrow0 .
$$

Near zero the translation error is uniformly small. On the complementary region it is bounded by $2\|S\|_{L^1}$ and the kernel mass tends to zero. The quantity $\|S_M-S\|_{L^1}$ bounds the change in both the integrated norm and the finite-section trace norm divided by $N$. Consequently,

$$
\lim_{N\to\infty}\frac1N\|T_N(S)\|_1=\int\|S(\theta)\|_1\,d\mu(\theta).
$$

Let $q_N(b)$ be the disturbance of the kernel $k$ compressed to $(0,Nb)$ and pinched in its $N$ equal cells, divided by its trace $Nb$. The finite-section formula for $S=F_b-C_0(b)$ gives $q_N(b)\to q(b)$. To allow the cell length to vary with $N$, dilate unitarily to $(0,N)$, where the trace-normalized kernel is $N^{-1}k(b(u-v))$. The kernel comes from the rank-one average

$$
\frac1N\int_0^\infty p_b(\omega)(e_\omega\otimes e_\omega)\,d\omega,
\qquad p_b(\omega)=b^{-1}e^{-\omega/b}.
$$

Here $\|e_\omega\|^2=N$, and the unit-cell pinching is fixed. Bounding the difference of the two states in trace norm and applying the norm bound for $1-\Pi$ gives

$$
|q_N(b)-q_N(b')|\le2\int_0^\infty |p_b(\omega)-p_{b'}(\omega)|\,d\omega.
$$

For $b'$ in a compact neighborhood of $b>0$, the densities have a common integrable exponential majorant. Dominated convergence and the finite-section formula give continuity of $q$ and $q_N(b_N)\to q(b)$ whenever $N\to\infty$ and $b_N\to b>0$. Since $0\le q_N\le2$, we also have $0\le q\le2$.

Lean verifies [positive-width continuity of $q$](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhase.profile_continuousAt) from the logarithmic bound for the same trace-normalized phase mean.

### Uniform Defect-State Comparison {#sec-ou-cauchy-crossover-defect}

For $m=m_{\mathrm d}$ and $b=\ell$, the coefficient calculation above gives block kernels $k_{\mathrm d}(u-v-p\ell)$. These are the blocks in the logarithmic-depth theorem. Its proof squares the multiplier of the crossing convolution factor $h(z)=1/(4\pi\cosh(z/2))$ to obtain $m_{\mathrm d}$ and the continuously extended kernel $k_{\mathrm d}(z)=z/(8\pi^2\sinh(z/2))$. Thus $F_{\mathrm d,\ell}-C_{\mathrm d,\ell}$ and the off-diagonal symbol in that theorem have the same Fourier coefficients. Fejér approximation identifies them in Bochner $L^1$. The one-cell trace is $\ell k_{\mathrm d}(0)$ in both, so the coefficients $d_\ell$ agree. See [@thm-ou-order-two-critical-depth-disturbance].

The uniform finite-width comparison uses the same kernel, state normalizations, and floor conventions and gives $|\Delta_\eta-d_\ell|\lesssim H^{-1}$. The small-spacing expansion gives $d_\ell\to2$. Together with spatial separation and the trace ratio $r_A$, these estimates give the identity below. See [@thm-ou-order-two-uniform-width-small-spacing] and [@thm-ou-order-two-small-spacing-expansion].

$$
\frac AH\Delta_D=\frac2\pi(d_\ell+\Delta_\sigma)
+O\!\left(\sqrt{\frac{\log(eH)}H}\right).
$$

### From Equal Cells to Variable Physical Cells {#sec-ou-cauchy-crossover-slabs}

Set $t=Av/4$ and $J_A=(-A/4,A/4)$. The unitary is $f\mapsto(4/A)^{1/2}f(4\,\cdot/A)$. Squaring the multiplier of $K_A$ gives the kernel $[2\pi(2a-i(v-w))]^{-1}$ of $X$ in the $v$ coordinate. Since $2a=4/A$, the integration Jacobian $4/A$ gives the kernel $(2\pi)^{-1}k(t-t')$ in the $t$ coordinate. Dividing by $W=A/(4\pi)$ gives the kernel $(2/A)k(t-t')$ of $\sigma$. Let $\mathcal K_J$ be the compression of $k$ to any interval $J$, with trace $|J|$. Each ordinary cell on either half has length $(A/4)(1-e^{-\ell})e^{-j\ell}$.

First cut $J_A$ at an actual cell boundary. The corner from the left input to the right output, in distances $x,y\ge0$ from the cut, has kernel $k(x+y)$. With $\zeta=e^{i\pi/4}$,

$$
k(x+y)=\zeta\int_0^\infty e^{-\zeta u}
e^{-\bar\zeta xu}e^{-\bar\zeta yu}\,du .
$$

Integrating gives $\zeta/[\zeta+\bar\zeta(x+y)]$, and $\bar\zeta/\zeta=-i$. The product of the two $L^2$ norms of the distance exponentials is at most $C_*\min(A,1/u)$, by integrating their squared moduli $e^{-\sqrt2 xu}$ and $e^{-\sqrt2 yu}$. Use the conjugate of the input exponential as the input vector of the rank-one operator. Continuity in $L^2$ gives strong measurability, and the integrand has trace norm at most $C_*e^{-u/\sqrt2}\min(A,1/u)$. Splitting the integral at $1/A$ and $1$ gives $O(1+\log A)$. Weak pairing on the two finite intervals and Fubini identify the integral kernel. The reverse corner is its adjoint and has the same norm.

For any fixed finite set of cuts, the corresponding binary pinchings commute and their product is the pinching into consecutive slabs. Telescoping this product and applying contractivity bounds the change to $\mathcal K_{J_A}$ in trace norm by the sum of the cut costs. Multiplication by $2/A$ gives $o(1)$, and applying $1-\Pi$ at most doubles that error. Every cut is a cell boundary, so the disturbance after cutting is the sum of the slab disturbances.

Now take a slab $J$ of length $L$ consisting of $N$ consecutive cells of lengths $l_1,\dots,l_N$ in increasing $t$ order. Set $b=L/N$ and $\epsilon=\max_j|l_j/b-1|\le1/2$. Let $\varphi:J\to J$ map each equal cell affinely to the corresponding given cell in order. Extend it to an increasing bijection of the line with slope $1$ on both exterior rays. The input restriction of the unitary $U_\varphi f(x)=\sqrt{\varphi'(x)}f(\varphi(x))$ carries the given pinching to the equal-cell pinching.

The full-line convolution operator with kernel $k$ has square-root multiplier $\sqrt{2\pi}\,\mathbf1_{\xi>0}e^{-\xi/2}$. Its kernel and squared integral are

$$
l(z)=\frac1{\sqrt{2\pi}(1/2-iz)},\qquad
\int_{\mathbb R}|l(z)|^2\,dz=1.
$$

Let $L_J$ be this square-root factor with input in $J$ and output on the full line, so $\mathcal K_J=L_J^*L_J$. Transforming the output and input unitarily gives $L_J^\varphi$ with kernel

$$
\sqrt{\varphi'(x)\varphi'(y)}\,l(\varphi(x)-\varphi(y)),
\qquad x\in\mathbb R,\quad y\in J .
$$

Choose $j=\varphi'$ on the interiors of the affine pieces and set $j=1$ at their endpoints. Then $j$ is measurable and $|j(x)-1|\le\epsilon$ everywhere. Integrating $j-1$ between $x$ and $y$ gives the shift bound in [@lem-ou-cauchy-slab-gram]. Both factors have Hilbert–Schmidt norm $\sqrt L$. The original norm follows by integrating $|l|^2$ over the full output line and the interval $J$. Unitary conjugation on the input and output preserves the deformed norm. Apply the lemma with $a=1/2$ and multiply both kernels by $1/\sqrt{2\pi}$. This scales the squared Hilbert–Schmidt norms and the Gram trace-norm bound by the same factor $1/(2\pi)$, giving

$$
\|(L_J^\varphi)^*L_J^\varphi-L_J^*L_J\|_1
\le \frac{4\epsilon}{1-\epsilon}L .
$$

The unitary correspondence of the pinchings, the norm bound for $1-\Pi$, and translation invariance now bound the difference between the unnormalized slab disturbance and $Lq_N(b)$ by $O(\epsilon L)$.

Suppose $A\to\infty$ and $A\ell\to c\in(0,\infty)$. Fix $0<\delta<1$ and partition $[\delta,1]$ with mesh $h$ small compared with $\delta$. On each half-window replace every partition point $d_i$ by the actual cell edge $d_i'=e^{-\ell\lfloor-\log(d_i)/\ell\rfloor}$. For large $A$ these points are distinct and have depth at most $-\log\delta$, while $T\to\infty$. They are therefore ordinary cell edges, including $d_i'=1$ at the center. Each point moves by $O(\ell)$. Cutting at the center and the other edges leaves two endpoint slabs where $d\le\delta+O(\ell)$. The normalized trace per unit $t$-length is $2/A$, so the two slabs together have trace at most $\delta+O(\ell)$ and disturbance at most $2\delta+O(\ell)$ after cutting.

For a slab on one half-window corresponding to $[d_-,d_+]\subset[\delta,1]$, subtract the two integer depth indices and use the bound on endpoint movement to obtain

$$
\begin{aligned}
N&=\frac{\log(d_+/d_-)}{\ell}+O(1),\\
L&=\frac A4(d_+-d_-+O(\ell)),\\
b=\frac LN&\longrightarrow b_*=\frac c4\frac{d_+-d_-}{\log(d_+/d_-)} .
\end{aligned}
$$

The logarithmic mean $(d_+-d_-)/\log(d_+/d_-)$ lies between $d_-$ and $d_+$ because the log difference equals $\int_{d_-}^{d_+}d^{-1}\,dd$. Each outer cell distance in the slab lies between $d_--O(\ell)$ and $d_++O(\ell)$, and the cell lengths are these distances times a common positive factor. The mean cell length lies between the shortest and longest lengths, so $l_j/b=1+O(h/\delta)+o(1)$ on both halves, uniformly in the ordinary cells for the fixed partition. When $h/\delta$ is sufficiently small, the Gram comparison applies. The sum of the errors after multiplication by $2/A$ is $O(h/\delta)+o(1)$, since the total $t$-length is at most $A/2$.

Each slab has cell count tending to infinity, so $q_N(b)\to q(b_*)$. The weight $(2/A)L$ from each half tends to $(d_+-d_-)/2$. Including the cut and endpoint errors, the limit superior of the absolute difference between $\Delta_\sigma$ and $\sum(d_+-d_-)q(b_*)$ is at most $C_*h/\delta+2\delta$. For fixed $\delta$, let $h\to0$. Continuity of $q$ and the position of the logarithmic mean give convergence of the sum to $\int_\delta^1 q(cd/4)\,dd$. Then let $\delta\downarrow0$ and use $0\le q\le2$ to obtain $\Delta_\sigma\to Q(c)$. These estimates hold for both floors.

### Uniform Reference Bounds and the Cell Limits {#sec-ou-cauchy-crossover-reference}

First consider $x=A\ell\ge1$ in the $v$ coordinate. For each input cell $J$, retain only the output in that same cell of $L_0=K_AP$, defining $L_{\mathrm{in}}=\sum_J P_JL_0P_J$. The retained factors have orthogonal output spaces, so $L_{\mathrm{in}}^*L_{\mathrm{in}}$ is cell-diagonal. For a cell of length $h_0$, the omitted squared kernel integral is

$$
\frac1{4\pi^2}\int_0^{h_0}\left[
\int_t^\infty\frac{dz}{a^2+z^2}+
\int_{h_0-t}^\infty\frac{dz}{a^2+z^2}
\right]dt\le C_*\log(1+h_0/a).
$$

This integral includes output beyond the entire window. The bound follows from $(a^2+z^2)^{-1}\le2(a+z)^{-2}$. Each tail costs $O(1)$, and ordinary cells have lengths $h_j=(1-e^{-\ell})e^{-j\ell}\le\ell e^{-j\ell}$. The sum of the decreasing function $s\mapsto\log(1+xe^{-s})$ over $j\ell$ for $j\ge0$ is bounded by its first term plus its integral divided by $\ell$. Hence

$$
\begin{aligned}
\frac{\|L_0-L_{\mathrm{in}}\|_2^2}{W}
&\lesssim\frac{1+\log(1+x)}{A}
+\frac1x\int_0^\infty\log(1+xe^{-s})\,ds\\
&\lesssim\frac{(1+\log x)^2}{x}\qquad(x\ge1).
\end{aligned}
$$

For the last inequality, $x\le A$. The integral up to $\log x$ is bounded by $\log x\,\log(1+x)$, and beyond $\log x$ the integral of $xe^{-s}$ is $1$. Since $\|L_{\mathrm{in}}\|_2\le\sqrt W$ and $1-\Pi$ annihilates its Gram, the product bound gives $\Delta_\sigma\le4\|L_0-L_{\mathrm{in}}\|_2/\sqrt W$, proving the large-product bound.

Apply the same output restriction to the square-root kernel $l$ on an equal-cell interval. The full factor has squared norm $Nb$. The same two-ray integral with $a=1/2$ and the prefactor from $|l|^2$ bounds the omitted integral per cell by $C_*\log(1+b)$. Thus $q_N(b)\lesssim\sqrt{\log(1+b)/b}$ for every $N$. The finite-section limit gives $q(b)\to0$ as $b\to\infty$.

For $0<x\le1$, divide $I$ into $\lceil A\rceil$ equal intervals, each of length at most $a$. Let $J_m$ project onto piecewise polynomials of degree less than the integer $m\ge1$. Its rank is at most $m\lceil A\rceil$. The common input projection lemma applies to $L_0$ with full-line output. See [@lem-ou-cauchy-input-projection]. It gives

$$
\operatorname{Tr}((1-J_m)\sigma)=\|L_0(1-J_m)\|_2^2/W\le4^{-m}.
$$

The two tails have combined trace $\beta=O(A^{-1})$. Each positive ordinary block has operator norm at most its trace $h_j/2\le\ell/2$, so $\operatorname{Tr}(J_m\Pi\sigma)\lesssim xm+A^{-1}$. Pairing $\sigma-\Pi\sigma$ with the self-adjoint unitary $2J_m-1$ gives

$$
2-\Delta_\sigma\le2\bigl[\operatorname{Tr}((1-J_m)\sigma)
+\operatorname{Tr}(J_m\Pi\sigma)\bigr].
$$

Choose $m=\max(1,\lceil\log(1/x)/\log4\rceil)$. Then $4^{-m}\le x$ and $xm\lesssim x\log(e/x)$, giving the small-product bound.

For $0<\theta<2\pi$, the trace of the reference symbol is a geometric series. Write

$$
f_b(\theta)=\operatorname{Tr}F_b(\theta)=
\frac{2\pi e^{-\theta/b}}{1-e^{-2\pi/b}},\qquad
\int f_b\,d\mu=b=\operatorname{Tr}C_0(b).
$$

Taking the trace of the difference gives $q(b)\ge b^{-1}\int|f_b-b|\,d\mu>0$ because $f_b$ varies strictly on the open phase interval. The same lower bound equals $2-2\int\min(1,f_b/b)\,d\mu$. For every $\theta>0$, $f_b/b$ tends to zero as $b\downarrow0$. Dominated convergence and $q\le2$ give $q(b)\to2$.

The one-cell compression $C_0(b)$ is injective. If $\langle u,C_0(b)u\rangle=0$, the positive rank-one integral shows that the Fourier transform of the zero extension of $u$ vanishes almost everywhere on the positive frequencies. The extension is compactly supported, so differentiation under the integral extends its transform to an entire function. Continuity and the identity theorem make that transform identically zero, and Plancherel gives $u=0$.

For positive trace-class operators $U,V$, equality $\|U-V\|_1=\operatorname{Tr}U+\operatorname{Tr}V$ forces their supports to be orthogonal. Indeed, with $S=\operatorname{sign}(U-V)$, equality requires the two nonnegative quantities $\operatorname{Tr}((1-S)U)$ and $\operatorname{Tr}((1+S)V)$ to vanish. These are the squared Hilbert–Schmidt norms of $(1-S)^{1/2}U^{1/2}$ and $(1+S)^{1/2}V^{1/2}$, placing the supports in the $1$ and $-1$ eigenspaces of $S$. For $U=F_b(\theta)$ and $V=C_0(b)$, the first operator is nonzero for $0<\theta<2\pi$ and the second has full support. The triangle inequality is strict on that interval, and integrating gives $q(b)<2$.

Lean verifies the [strictly positive phase mean](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhase.profile_pos), the [strict upper bound](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhase.profile_lt_two), and the [right-hand limit at zero width](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhase.profile_tendsto_two) for the trace-normalized unit-cell field. The formal upper bound compares one alias to the continuous mixture over nearby frequencies.

### Schur Contraction and Strict Endpoint Criteria {#sec-ou-cauchy-crossover-endpoints}

In the unit-cell coordinates on $(0,N)$, take $b_2>b_1>0$ and set $\alpha=b_1/b_2$. Multiplying by both denominators gives

$$
\frac1{1-ib_2z}=\frac1{1-ib_1z}
\left(\alpha+\frac{1-\alpha}{1-ib_2z}\right).
$$

Set $M_su(y)=e^{ib_2sy}u(y)$ and define

$$
\mathcal A(Z)=\alpha Z+(1-\alpha)\int_0^\infty e^{-s}M_s ZM_s^*\,ds.
$$

Strong continuity of the modulation unitaries gives trace-norm continuity of conjugation on rank-one operators, and finite-rank approximation and unitary isometry extend it to the trace class. The Bochner integral exists and $\mathcal A$ contracts the trace norm as a probability average. Modulation commutes with every unit-cell projection, so $\mathcal A$ commutes with pinching. Weak pairing on the finite interval and Fubini show that $\mathcal A$ multiplies the kernel by the factor in parentheses above. It therefore sends $N^{-1}k(b_1(u-v))$ to $N^{-1}k(b_2(u-v))$ and gives $q_N(b_2)\le q_N(b_1)$. The finite-section limit gives monotonicity of $q$.

For $c>0$, substitution and continuity give

$$
Q(c)=\frac4c\int_0^{c/4}q(b)\,db,\qquad
Q'(c)=\frac{q(c/4)-Q(c)}{c}.
$$

On $0<b<c/4$, $q(b)\ge q(c/4)$. Since $q(b)\to2>q(c/4)$ as $b\downarrow0$, the inequality is strict on an initial interval of positive length. Thus the mean $Q(c)$ strictly exceeds $q(c/4)$, giving $Q'(c)<0$. The bound $0\le q\le2$, the two cell limits, and dominated convergence give continuity of $Q$ at $0$ and $\infty$, with values $2$ and $0$. For finite positive $c$ we have $0<Q(c)<2$.

The slab comparison proves the reference limit at finite positive product, and the uniform reference bounds give the limits at $c=0$ and $c=\infty$. Substituting these limits and $d_\ell\to2$ into the estimate for $\frac AH\Delta_D$ gives the full profile $\Phi$ and its half trace-norm version. The estimates apply uniformly to both floors and hence to sequences that alternate between them.

Finally, along any sequence with $A\to\infty$ and $\ell\to0$, every subsequence of $A\ell$ has a further subsequence converging in $[0,\infty]$, by compactness under $x\mapsto x/(1+x)$. If the scaled full trace-norm disturbance tends to $8/\pi$, strictness of the profile forces every such product limit to be zero, so $A\ell\to0$. If the scaled disturbance tends to $4/\pi$, every such product limit must be infinity, so $A\ell\to\infty$. The product limits already give the converse implications. Dividing by two gives the half trace-norm criteria.
:::

## Small-Product Endpoint Expansion {#sec-ou-cauchy-small-product-expansion}

The [higher-order expansion](appendix-h-cauchy-finite-window.md#thm-ou-cauchy-small-product-cubic) resolves the next two terms in the small-product deficit.

Use the cutoff-first, full-weight, single-carrier Cauchy model from [Exact Model and Bloch Fibers](#sec-ou-cauchy-crossover-model). At fixed $A$ and window center, first remove the Gaussian cutoff and then remove the carrier. The resulting exact covariance on $(-A,A)$ has kernel $(1-i(y-y')/2)^{-1}$ relative to $dy'/(2A)$. All logarithms are natural, and complex Hilbert space inner products are linear in the second argument. The full trace norm is $\|Z\|_1=\operatorname{Tr}|Z|$, and the half trace norm is $\tfrac12\|Z\|_1$.

Set $v=y/A$, $I=(-1,1)$, and $a=2/A$. Let $P=P_I$ be multiplication by the indicator of $I$. The full-line convolution operator $K_A$ has kernel $k_A(z)=[2\pi(a-iz)]^{-1}$ and multiplier $\mathbf1_{\xi>0}e^{-a\xi}$ under the unitary Fourier convention with forward phase $e^{-i\xi v}$. In $L^2(I,dv)$ the covariance is a positive scalar multiple of $B=PK_AP$. The reference state and order-two contrast use the same normalizations as before.

$$
X=PK_A^2P,\qquad
\sigma=\frac{X}{\operatorname{Tr}X},\qquad
D=\sigma-\frac{B^2}{\operatorname{Tr}B^2}.
$$

Take $H=\log A\ge6$ and $0<\ell\le1$. Use either floor for the ordinary cell count $n$.

$$
n=\left\lfloor\frac{H-\log 2}{\ell}\right\rfloor
\qquad\text{or}\qquad
n=\left\lfloor\frac H\ell\right\rfloor .
$$

On each half of $I$, set $d=1-|v|$ and $s=-\log d$. Use the ordinary cells $j\ell\le s<(j+1)\ell$ for $0\le j<n$ and a tail cell $s\ge n\ell$ on each half. Let $P_J$ be multiplication by the indicator of cell $J$. The pinching is $\Pi Z=\sum_J P_J Z P_J$ and its full trace-norm disturbance is $\Delta_Z=\|Z-\Pi Z\|_1$.

For $b>0$, transfer the Bloch symbol $F_b(\theta)$ and cell compression $C_0(b)$ unitarily to the unit cell, then divide by the cell trace $b$. Let $P_\alpha$ be the orthogonal projection onto the span of the unit vector $f_\alpha(u)=e^{i\alpha u}$ in $L^2((0,1),du)$. For $0<\theta<2\pi$, use the phase probability measure $d\mu(\theta)=d\theta/(2\pi)$. The same cell function $q$ is then given by

$$
\begin{aligned}
S_b(\theta)&=\frac{2\pi}{b}\sum_{j=0}^{\infty}
e^{-(\theta+2\pi j)/b}P_{\theta+2\pi j},\\
B_b&=\int_0^\infty e^{-s}P_{bs}\,ds,\\
q(b)&=\int_0^{2\pi}\|S_b(\theta)-B_b\|_1\,d\mu(\theta).
\end{aligned}
$$

The unitary $f\mapsto b^{1/2}f(b\,\cdot)$ sends a plane wave of frequency $\xi$ to $b^{1/2}e^{ib\xi u}$, so its rank-one outer product becomes $bP_{b\xi}$. Substituting the alias frequencies $(\theta+2\pi j)/b$ gives $S_b$. The kernel representation $(1-i(z-z'))^{-1}=\int_0^\infty e^{-s}e^{is(z-z')}\,ds$ gives $B_b$ after the same dilation and division by $b$. The geometric and exponential weights give trace-norm convergence of the series and integral.

The finite-product crossover theorem [@thm-ou-order-two-cauchy-crossover] gives the limits along $A\to\infty$, $\ell\to0$, and $A\ell\to c\in[0,\infty]$.

$$
\begin{aligned}
\Delta_\sigma&\longrightarrow Q(c),\\
\frac AH\Delta_D&\longrightarrow\Phi(c)=\frac2\pi\bigl(2+Q(c)\bigr),\\
Q(c)&=\int_0^1 q(cd/4)\,dd\qquad(0<c<\infty),
\end{aligned}
$$

Here $Q(0)=2$ and $Q(\infty)=0$. The two floors may alternate arbitrarily along the sequence.

::: {.theorem #thm-ou-cauchy-small-product-expansion title="Small-product endpoint expansion for the order-two Cauchy contrast" status="written-proof" proof="pf-ou-cauchy-small-product-expansion" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H, Small-Product Endpoint Expansion and its proof" request="https://github.com/the-omega-institute/trureturing-requests/issues/1992"}

In these normalizations, the cell deficit satisfies

$$
2-q(b)=\frac b\pi\left(\log\frac{2\pi}{b}+1\right)
+O\!\left(b^3\log^3(e/b)\right)
\qquad (b\downarrow0).
$$

For each fixed $c>0$, first take the crossover limit along $A\to\infty$, $\ell\to0$, and $A\ell\to c$, with either floor available at each step. Then, as $c\downarrow0$, the resulting full trace-norm profile satisfies

$$
\frac8\pi-\Phi(c)=
\frac{c}{4\pi^2}\left(\log\frac{8\pi}{c}+\frac32\right)
+O\!\left(c^3\log^3(e/c)\right).
$$

The scaled profile in the half trace norm is $\Phi(c)/2$, with endpoint deficit

$$
\frac4\pi-\frac{\Phi(c)}2=
\frac{c}{8\pi^2}\left(\log\frac{8\pi}{c}+\frac32\right)
+O\!\left(c^3\log^3(e/c)\right).
$$

:::

::: {.proof #pf-ou-cauchy-small-product-expansion}
The proof is due to loning.

### Higher Aliases and Projection at the Mean Frequency {#sec-ou-cauchy-small-product-aliases}

For positive trace-class operators $U,V$, set $G(U,V)=\operatorname{Tr}U+\operatorname{Tr}V-\|U-V\|_1$. The triangle inequality and $|\operatorname{Tr}(U-V)|\le\|U-V\|_1$ give $0\le G(U,V)\le 2\min(\operatorname{Tr}U,\operatorname{Tr}V)$.

Set $M=2\pi/b$, $y=\theta/b$, and $t=M e^{-y}$. Here $y\in(0,M)$ and $d\mu=b\,dy/(2\pi)$. Write $S_b(\theta)=tP_\theta+R_\theta$, where $R_\theta\ge0$ consists of the aliases with $j\ge1$. The intervals $(jM,(j+1)M)$ partition the positive half-line up to endpoints, so

$$
\begin{aligned}
\int_0^{2\pi}\operatorname{Tr} S_b(\theta)\,d\mu
&=\int_0^\infty e^{-y}\,dy=1,\\
\int_0^{2\pi}\operatorname{Tr}R_\theta\,d\mu
&=\int_M^\infty e^{-y}\,dy=e^{-M}.
\end{aligned}
$$

Since $\operatorname{Tr}B_b=1$, the deficit is exactly $\int G(S_b(\theta),B_b)\,d\mu$. For positive $R$, the reverse triangle inequality gives

$$
|G(U+R,V)-G(U,V)|\le\operatorname{Tr}R+\|R\|_1=2\operatorname{Tr}R.
$$

Dropping $R_\theta$ therefore changes the deficit by at most $2e^{-M}$.

On the unit cell, let $X$ act by multiplication by $u$ on $L^2(0,1)$. Since $P_\alpha=e^{i\alpha X}P_0e^{-i\alpha X}$ and $X$ is bounded, differentiating the exponentials in operator norm gives the trace-norm derivatives of $P_\alpha$ as $P_\alpha'=i[X,P_\alpha]$ and $P_\alpha''=-[X,[X,P_\alpha]]$. With $\|P_\alpha\|_1=1$ and $\|X\|=1$, the trace ideal inequality gives $\|P_\alpha''\|_1\le4\|X\|^2=4$. Taylor's formula with integral remainder yields

$$
\|P_{bs}-P_b-b(s-1)P_b'\|_1\le 2b^2(s-1)^2.
$$

Integrating against $e^{-s}\,ds$ cancels the linear term since $\int_0^\infty (s-1)e^{-s}\,ds=0$. The second centered moment is $\int_0^\infty (s-1)^2e^{-s}\,ds=1$, so $\|B_b-P_b\|_1\le2b^2$.

Both $B_b$ and $P_b$ have trace one. The reverse triangle inequality bounds the absolute difference between $G(tP_\theta,B_b)$ and $G(tP_\theta,P_b)$ by $2b^2$. Both values also lie in $[0,2\min(t,1)]$, so their absolute difference is at most $2\min(b^2,t)$. For small $b$, let $y_0=\log(M/b^2)>0$. Extend the nonnegative bound to $y\in(0,\infty)$ and split at $y_0$. The integrated error is at most

$$
\begin{aligned}
\frac b\pi\left(b^2y_0+\int_{y_0}^\infty M e^{-y}\,dy\right)
&=\frac{b^3}{\pi}\left(\log(M/b^2)+1\right)\\
&=O\!\left(b^3\log(e/b)\right).
\end{aligned}
$$

### Rank-One Comparison at the Crossing {#sec-ou-cauchy-small-product-crossing}

For unit vectors $v,w$ with rank-one projections $P_v,P_w$ and nonnegative weights $\lambda,\nu$, the trace norm is

$$
\|\lambda P_v-\nu P_w\|_1
=\sqrt{(\lambda-\nu)^2+4\lambda\nu\bigl(1-|\langle v,w\rangle|^2\bigr)}.
$$

A zero weight gives the other weight on both sides. If the vectors are collinear, the projections coincide and both sides are $|\lambda-\nu|$. In the remaining case both weights are positive and $v,w$ span a two-dimensional subspace. Write $w=\alpha v+\delta w_\perp$, where $w_\perp$ is a unit vector perpendicular to $v$, $\alpha=\langle v,w\rangle$, and $\delta^2=1-|\alpha|^2>0$. In this basis the difference has diagonal entries $\lambda-\nu|\alpha|^2$ and $-\nu\delta^2$, and off-diagonal entries of modulus $\nu|\alpha|\delta$. The matrix has trace $\lambda-\nu$ and determinant $-\lambda\nu\delta^2$. Its eigenvalues have opposite signs, so the sum of their absolute values equals the larger eigenvalue minus the smaller, which is the displayed square root. The operator vanishes on the orthogonal complement.

Apply the formula to $tP_\theta-P_b$ and set $\delta=(1-|\langle f_b,f_\theta\rangle|^2)^{1/2}$. The nearest-point property of orthogonal projection and $|e^{ix}-1|\le|x|$ give

$$
\delta=\|(1-P_b)f_\theta\|_2
\le\|f_\theta-f_b\|_2\le|\theta-b|=b|y-1|.
$$

Thus $G(tP_\theta,P_b)=2\min(t,1)-E$, where

$$
E=\sqrt{(t-1)^2+4t\delta^2}-|t-1|\ge0.
$$

The inequality $\sqrt{x^2+z^2}\le |x|+|z|$ gives $E\le2\sqrt t\,\delta$ everywhere. For $t\ne1$, rationalizing the difference gives a denominator of at least $2|t-1|$, so $E\le2t\delta^2/|t-1|$. At $t=1$, $E=2\delta$.

Set $L=\log M$ and $h=\log 2$. For sufficiently small $b$, $0<L-h<L+h<M$. On $t\ge2$, we have $t/(t-1)\le2$, so $E\le4b^2(y-1)^2$. Integrating over $0\le y\le L-h$ with $d\mu=b\,dy/(2\pi)$ gives $O(b^3(1+L)^3)$. On $t\le1/2$, the bound $1/(1-t)\le2$ gives $E\le4t b^2(y-1)^2$. Set $z=y-L$, so $t=e^{-z}$. The integral over $L+h\le y\le M$ is then bounded by

$$
\frac{2b^3}{\pi}\int_h^\infty e^{-z}(L+z-1)^2\,dz
=O\!\left(b^3(1+L)^2\right).
$$

On the crossing interval $|z|\le h$, let $r=b(1+L+h)$, so $\delta\le r$ and $1/2\le t\le2$. The mean-value theorem for $e^{-z}$ gives $|t-1|\ge |z|/2$. Thus $E\le 2\sqrt{2}\,r$ throughout the interval and $E\le 8r^2/|z|$ for $z\ne0$. For sufficiently small $b$, $0<r<h$. Use the linear bound on $|z|\le r$, including the crossing point, and the quadratic bound on $r<|z|\le h$. The resulting phase integral is

$$
\begin{aligned}
O\!\left(b r^2\left[1+\log(h/r)\right]\right)
&=O\!\left(b r^2\log(e/r)\right)\\
&=O\!\left(b^3\log^3(e/b)\right).
\end{aligned}
$$

The last step uses $b\le r=O(b\log(e/b))$. Including the two outer intervals gives $\int E\,d\mu=O(b^3\log^3(e/b))$.

The scalar term crosses at $y=L$, and its exact integral is

$$
\begin{aligned}
2\int_0^{2\pi}\min(t,1)\,d\mu
&=\frac b\pi\left(L+\int_L^M M e^{-y}\,dy\right)\\
&=\frac b\pi(L+1)-2e^{-M}.
\end{aligned}
$$

The two exponential errors, the error from replacing $B_b$ by $P_b$, and the integral of $E$ are all $O(b^3\log^3(e/b))$. This proves the expansion of $2-q(b)$.

### Integration over Physical Distance {#sec-ou-cauchy-small-product-physical-cells}

In the coordinate $Av/4$, the kernel of $\sigma$ is $(2/A)k$, where $k(z)=(1-iz)^{-1}$. The edge of an ordinary cell at $s=j\ell$ has distance $d=e^{-j\ell}$ from the adjacent window endpoint in the $v$ coordinate. The cell has width $(A/4)(1-e^{-\ell})d$ in the coordinate $Av/4$. In the crossover limit at fixed $c$, this gives the local width $cd/4$. The trace density $2/A$ gives each half-window the measure $dd/2$ in the distance coordinate and thus gives the measure $dd$ in $Q(c)$. Hence

$$
\frac8\pi-\Phi(c)=\frac2\pi\int_0^1 [2-q(cd/4)]\,dd .
$$

For small $c$, the cell remainder bound holds with one constant for every $b=cd/4$ with $0<d\le1$. Using $\log(e/b)=\log(4e/c)+\log(1/d)$ and $(x+y)^3\le4(x^3+y^3)$ for nonnegative $x,y$, the integrated remainder is $O(c^3\log^3(e/c))$. Both moments $\int_0^1 d^3\,dd$ and $\int_0^1 d^3\log^3(1/d)\,dd$ are finite, the latter by the substitution $d=e^{-z}$.

The leading integral uses $\int_0^1 d\,dd=\tfrac12$ and $\int_0^1 d\log(1/d)\,dd=\tfrac14$, the second by integration by parts. This gives

$$
\begin{aligned}
\frac{2}{\pi}\frac{c}{4\pi}
\int_0^1 d\left[\log\frac{8\pi}{c}+1+\log\frac1d\right]\,dd
&=\frac{c}{4\pi^2}\left[\log\frac{8\pi}{c}+\frac32\right].
\end{aligned}
$$

This gives the full trace-norm expansion of the limiting profile. Multiplying the entire deficit, including its remainder, by $\tfrac12$ gives the half trace-norm expansion.

:::

## Large-Product Endpoint Expansion {#sec-ou-cauchy-large-product-asymptotic}

As the finite-product parameter $c$ grows, the reference-state disturbance tends to zero. Its rate of decay comes from the Cauchy kernel between two adjacent cells. The adjacent-cell contribution has the same leading logarithm at every phase. Averaging over distance within the window gives a squared-logarithm correction.

Use the cutoff-first, full-weight, single-carrier Cauchy model. At each fixed $A$ and window center, first remove the Gaussian cutoff, then remove the carrier. Set $H=\log A\ge6$ and $I=(-1,1)$. The reference state is $\sigma=X/\operatorname{Tr}X$, the defect state is $\eta=G/\operatorname{Tr}G$, and the order-two contrast is $D=\sigma-B^2/\operatorname{Tr}B^2$. For $X$, $G$, and $B$, see [Exact Model and Bloch Fibers](#sec-ou-cauchy-crossover-model).

Take $0<\ell\le1$ and use either floor for the ordinary cell count $n$.

$$
n=\left\lfloor\frac{H-\log 2}{\ell}\right\rfloor
\qquad\text{or}\qquad
n=\left\lfloor\frac H\ell\right\rfloor .
$$

On each half of $I$, write $d=1-|v|$ and $s=-\log d$. The ordinary cells are $j\ell\le s<(j+1)\ell$ for $0\le j<n$, with a separate tail $s\ge n\ell$ on each half. If $P_J$ is multiplication by the indicator of cell $J$, the pinching is $\Pi Z=\sum_J P_JZP_J$ and its disturbance is $\Delta_Z=\|Z-\Pi Z\|_1$. The full trace norm is $\|Z\|_1=\operatorname{Tr}|Z|$, and the half trace norm is $\tfrac12\|Z\|_1$. All logarithms are natural.

For $\mathcal H_b=L^2((0,b),dx)$ with $b>0$, let $C_0(b)$ have kernel $k(x-y)$, where $k(s)=(1-is)^{-1}$. The inner product is linear in its second argument, and the rank-one operator $(f\otimes g)u=f\langle g,u\rangle$ has norm $\|f\otimes g\|_1=\|f\|_2\|g\|_2$, with vector $L^2$ norms on the right. Write $e_\xi(x)=e^{i\xi x}$. The model uses the $2\pi$-periodic Bloch symbol and phase probability measure

$$
\begin{aligned}
\xi_j&=(\theta+2\pi j)/b,\qquad d\mu(\theta)=\frac{d\theta}{2\pi},\\
F_b(\theta)&=\frac{2\pi}{b}\sum_{j\in\mathbb Z:\,\xi_j>0}
  e^{-\xi_j}(e_{\xi_j}\otimes e_{\xi_j}).
\end{aligned}
$$

At the phase seam $\theta=0\pmod{2\pi}$, the same strict condition $\xi_j>0$ applies. Define the cell function and its distance average by

$$
\begin{aligned}
q(b)&=\frac1b\int_0^{2\pi}\|F_b(\theta)-C_0(b)\|_1\,d\mu(\theta),\\
Q(c)&=\int_0^1 q(cd/4)\,dd=\frac4c\int_0^{c/4}q(b)\,db,\\
\Phi(c)&=\frac2\pi[2+Q(c)]\quad(0<c<\infty).
\end{aligned}
$$

The endpoint values are $q(0)=2$, $Q(0)=2$, and $Q(\infty)=0$, giving $\Phi(0)=8/\pi$ and $\Phi(\infty)=4/\pi$. For each fixed $0<c<\infty$, first take the physical crossover along $A\to\infty$, $\ell\to0$, and $A\ell\to c$. The two floors may alternate arbitrarily along the sequence. The finite-product crossover gives the following limits. See [@thm-ou-order-two-cauchy-crossover].

$$
\Delta_\eta\longrightarrow 2,\qquad
\Delta_\sigma\longrightarrow Q(c),\qquad
\frac AH\Delta_D\longrightarrow\Phi(c).
$$

::: {.theorem #thm-ou-cauchy-large-product-asymptotic title="Large-product endpoint expansion for the order-two Cauchy contrast" status="written-proof" proof="pf-ou-cauchy-large-product-asymptotic" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H, Large-Product Endpoint Expansion and its proof" request="https://github.com/the-omega-institute/trureturing-requests/issues/1993"}

For every $b\ge1$ the following bound holds with $C=\pi+6+8\sqrt2$.

$$
\sup_{\theta\in\mathbb R}
  \left|\|F_b(\theta)-C_0(b)\|_1-\log(1+b)\right|\le C .
$$

In particular, as $b\to\infty$ we have $q(b)=(\log b+O(1))/b$. Take the crossover limit first at each fixed positive $c$ as above. Then, as $c\to\infty$,

$$
\begin{aligned}
Q(c)&=\frac{2\log^2(c/4)}{c}
    +O\!\left(\frac{\log c}{c}\right),\\
\Phi(c)-\frac4\pi&=\frac{4\log^2(c/4)}{\pi c}
    +O\!\left(\frac{\log c}{c}\right).
\end{aligned}
$$

The half trace norm divides every disturbance and its expansion by two. The scaled half trace-norm profile is $\Phi(c)/2$, with endpoint $2/\pi$, and satisfies

$$
\frac{\Phi(c)}2-\frac2\pi=\frac{2\log^2(c/4)}{\pi c}
  +O\!\left(\frac{\log c}{c}\right).
$$

:::

::: {.proof #pf-ou-cauchy-large-product-asymptotic}
The proof is due to loning.

### Fourier Coefficients of the Bloch Symbol {#sec-ou-cauchy-large-product-fourier}

Dominated convergence gives continuity of $\xi\mapsto e_\xi$ in $\mathcal H_b$, and the rank-one norm formula gives continuity of $\xi\mapsto e_\xi\otimes e_\xi$ in trace norm. For $0<\theta<2\pi$ the sum runs over $j\ge0$. Since $\|e_\xi\|_2^2=b$, the trace norm of the $j$th summand, including the prefactor, is $2\pi e^{-(\theta+2\pi j)/b}$, bounded by the geometric majorant $2\pi e^{-2\pi j/b}$.

Extending each term continuously to the closed interval gives uniform trace-norm convergence of the $j\ge0$ series there. Thus $F_b$ is strongly measurable, is continuous on the open interval, and has one-sided limits. At $\theta=0$ the strict positive-frequency condition selects $j\ge1$. Shifting the indices by one in the series at $2\pi^-$ gives the same terms, so $F_b(0)=F_b(2\pi^-)$.

The substitution $\xi=(\theta+2\pi j)/b$ tiles the positive frequency axis apart from interval endpoints. Positivity makes the trace norm of the sum equal to the sum of the trace norms, so

$$
\int_0^{2\pi}\|F_b(\theta)\|_1\,d\mu(\theta)
=b\int_0^\infty e^{-\xi}\,d\xi=b .
$$

The symbol is therefore Bochner integrable in the trace class. Use the positive sign in the coefficient integral, so $C_n=\widehat F_b(-n)$ in the chapter’s Fourier notation. The integrated norm bound justifies termwise integration, and $e^{in\theta}=e^{inb\xi}$ on every tile.

$$
\begin{aligned}
C_n&=\int_0^{2\pi} e^{in\theta}F_b(\theta)\,d\mu(\theta)\\
   &=\int_0^\infty e^{-\xi}e^{inb\xi}(e_\xi\otimes e_\xi)\,d\xi,
\qquad n\in\mathbb Z .
\end{aligned}
$$

Pairing the integral with two vectors in $\mathcal H_b$ and using Fubini gives the kernel $\int_0^\infty e^{-\xi}e^{i\xi(nb+x-y)}\,d\xi=k(nb+x-y)$. Thus $C_0=C_0(b)$, $C_{-n}=C_n^*$, and $C_0(b)$ is positive with trace $b$.

### Higher Fourier Modes and the Phase Seam {#sec-ou-cauchy-large-product-seam}

Let $P$ be the projection onto the span of the constant unit vector $b^{-1/2}\mathbf1_{(0,b)}$, and let $M$ multiply by $x/b-1/2$. With $\alpha_n=b^{-1}-in$,

$$
\alpha_n C_n-i[M,C_n]=P .
$$

The left side multiplies the kernel by $(1-i(nb+x-y))/b$. The identity $(1-is)k(s)=1$ then gives the kernel of $P$, the constant $1/b$. Applying the rank-one norm formula to a singular-value decomposition gives $\|MC_n\|_1,\|C_nM\|_1\le\|M\|_{\rm op}\|C_n\|_1$. Since $\|M\|_{\rm op}\le1/2$, it follows that $\|[M,C_n]\|_1\le\|C_n\|_1$. Using $|\alpha_n|\ge |n|$ and $\|P\|_1=1$ gives, for $|n|\ge2$,

$$
\|C_n\|_1\le\frac1{|n|-1},\qquad
E_n=C_n-\frac{i}{n}P,\qquad
\|E_n\|_1\le\frac{1+b^{-1}}{|n|(|n|-1)} .
$$

The second bound follows from $-in E_n=i[M,C_n]-b^{-1}C_n$. The reciprocal of the denominator is a telescoping difference, so for $b\ge1$ we have $\sum_{|n|\ge2}\|E_n\|_1\le4$.

Let $\psi(\theta)=\pi-\theta$ for $0<\theta<2\pi$, with periodic seam value $\psi(0)=-\pi$. Its mean is zero. For $n\ne0$, integration by parts gives the coefficient $\int_0^{2\pi} e^{in\theta}\psi(\theta)\,d\mu(\theta)=i/n$. The terms of indices $1$ and $-1$ add to $ie^{-i\theta}-ie^{i\theta}=2\sin\theta$. Set

$$
S_b(\theta)=(\psi(\theta)-2\sin\theta)P+
   \sum_{|n|\ge2} e^{-in\theta}E_n .
$$

The remainder series converges uniformly in phase in trace norm. For $b\ge1$, $\sup_\theta\|S_b(\theta)\|_1\le\pi+6$. Its Fourier coefficients at $|n|\ge2$ are $C_n$, and the other three coefficients vanish.

The bounded trace-class-valued difference $F_b-C_0(b)-e^{-i\theta}C_1-e^{i\theta}C_1^*-S_b$ has all Fourier coefficients zero. Convolve it with the Fejér kernel.

$$
K_m(t)=\frac1m\left|\sum_{j=0}^{m-1}e^{ijt}\right|^2 .
$$

The finite Fourier expansion of the kernel makes each convolution zero. The kernel $K_m$ is nonnegative with integral one against $\mu$. When the circle distance from $t$ to zero is at least $\delta$, with $0<\delta<\pi$, it satisfies $K_m(t)\le1/(m\sin^2(\delta/2))$. At a continuity point of the difference, local continuity controls the trace-norm error on the $\delta$-neighborhood, and boundedness and the kernel estimate control the error on its complement. The convolution converges to the difference at that point, so the difference vanishes on $0<\theta<2\pi$. Each term takes its $2\pi^-$ limit at the seam. Thus for every phase,

$$
F_b(\theta)-C_0(b)=e^{-i\theta}C_1+e^{i\theta}C_1^*+S_b(\theta).
$$

### Trace Norm of the Adjacent-Cell Blocks {#sec-ou-cauchy-large-product-adjacent-blocks}

Put $R=b/2$, $\lambda=e^{-i\pi/4}$, and $\rho=1/\sqrt2$. Both $\lambda$ and $i\lambda$ have real part $\rho$. For $s\ge0$, direct integration gives

$$
k(s)=i\lambda\int_0^\infty e^{-\lambda r(s+i)}\,dr,\qquad
\frac1{1+s}=\lambda\int_0^\infty e^{-\lambda r(s+1)}\,dr .
$$

The kernel of $C_1$ is $k(b+x-y)$. Reflect the input coordinate by setting $v=b-y$ to obtain $k(x+v)$. Split the intervals for $x$ and $v$ at $R$. On each rectangle $J_x\times J_v$, the kernel $e^{-\lambda r(x+v)}$ gives a rank-one operator from two vectors, on $J_x$ the function $e^{-\lambda rx}$ and on $J_v$ the complex conjugate of $e^{-\lambda rv}$. Its trace norm is the product of their $L^2$ norms.

On the three rectangles outside $(0,R)^2$ at least one coordinate is at least $R$, and each interval has length $R$. Including the scalar factor $e^{-i\lambda r}$, the Bochner integral on each such rectangle has trace norm at most

$$
R\int_0^\infty e^{-\rho r(1+R)}\,dr
=\frac{R}{\rho(1+R)}\le\frac1\rho .
$$

In the original coordinates, $(0,R)^2$ corresponds to the block from the right half to the left half. Use the unitary $U:\mathcal H_b\to\mathcal H_R\oplus\mathcal H_R$ given by $(Uf)(x)=(f(x),f(b-x))$ for $0<x<R$. Then

$$
UC_1U^*=\begin{pmatrix}0&T_R\\0&0\end{pmatrix}+L_b,
\qquad \|L_b\|_1\le 3/\rho ,
$$

where $T_R$ on $(0,R)^2$ has kernel $k(x+v)$. Reflection and embedding the other three blocks in the direct sum preserve their trace norms, so their three bounds add.

Let $B_R$ on $(0,R)^2$ have kernel $(1+x+v)^{-1}$. It has the real Laplace representation below. Since $\|h_r\|_2^2\le R$, the integral converges in trace norm and defines a positive operator.

$$
B_R=\int_0^\infty e^{-r}(h_r\otimes h_r)\,dr,\qquad h_r(x)=e^{-rx}.
$$

Taking the trace and applying Tonelli's theorem gives

$$
\begin{aligned}
\operatorname{Tr}B_R
&=\int_0^\infty e^{-r}\int_0^R e^{-2rx}\,dx\,dr\\
&=\int_0^R\frac{dx}{1+2x}=\tfrac12\log(1+b).
\end{aligned}
$$

The complex Laplace representations for $T_R$ and $iB_R$ share the rank-one kernel $e^{-\lambda r(x+v)}$. For fixed $R$ its trace norm is at most $R$. The scalar weights both have modulus $e^{-\rho r}$, so both integrals converge in trace norm. Integrating the exponential along the line segment between $i\lambda$ and $\lambda$ gives

$$
|e^{-i\lambda r}-e^{-\lambda r}|
\le |i\lambda-\lambda|\,r e^{-\rho r}=2\rho r e^{-\rho r}.
$$

For $r>0$ the trace norm of the shared rank-one kernel is $\int_0^R e^{-2\rho rx}\,dx\le(2\rho r)^{-1}$. Hence

$$
\|T_R-iB_R\|_1\le\int_0^\infty e^{-\rho r}\,dr=\frac1\rho .
$$

Substituting the adjacent-cell block decomposition into the phase formula and replacing $T_R$ by $iB_R$ gives the matrix below. Its distance from $U(F_b(\theta)-C_0(b))U^*$ in trace norm is at most $\pi+6+8/\rho$. The term $S_b$ contributes at most $\pi+6$, and the other errors come from $L_b$, $T_R-iB_R$, and their adjoints.

$$
\begin{pmatrix}
0 & i e^{-i\theta}B_R\\
-i e^{i\theta}B_R & 0
\end{pmatrix}.
$$

The off-diagonal blocks are adjoints of one another, and the square is $\operatorname{diag}(B_R^2,B_R^2)$. Positivity of $B_R$ gives the absolute value $\operatorname{diag}(B_R,B_R)$, so the trace norm is exactly $2\operatorname{Tr}B_R=\log(1+b)$. The reverse triangle inequality gives the uniform bound with $C=\pi+6+8\sqrt2$.

### Averaging over Distance {#sec-ou-cauchy-large-product-distance}

Averaging the uniform bound against the probability measure $\mu$ gives $|bq(b)-\log(1+b)|\le C$. For $b\ge1$ we have $0\le\log(1+b)-\log b\le\log 2$, which gives $q(b)=(\log b+O(1))/b$.

Positivity and the trace formulas show that the phase mean of the trace of $F_b$ and the trace of $C_0(b)$ are both $b$, so for every $b>0$ we have $0\le q(b)\le2$. The function $q$ is continuous on $(0,\infty)$. Indeed, the unitary dilation $f(x)\mapsto \sqrt b\,f(bu)$ for $0<u<1$ sends $e_\xi$ to $\sqrt b\,e^{ib\xi u}$. On any compact interval in $(0,\infty)$, the dilated series for $b^{-1}F_b$ has a geometric trace-norm majorant uniform in phase. The dilated integral for $b^{-1}C_0(b)$ is dominated by $e^{-\xi}$. The terms depend continuously on $b$ in trace norm, so dominated convergence applies to each representation and then to the phase integral.

On $0<\theta<2\pi$, write the normalized phase trace as

$$
a_b(\theta)=\frac1b\operatorname{Tr}F_b(\theta)
=\frac{2\pi e^{-\theta/b}}{b(1-e^{-2\pi/b})}.
$$

As $b\downarrow0$, $a_b(\theta)$ tends pointwise to zero and its phase mean stays one. Taking the trace of the difference gives the lower bound $q(b)\ge\int |a_b-1|\,d\mu=2-2\int\min(1,a_b)\,d\mu$. Dominated convergence and the upper bound $q(b)\le2$ give $q(b)\to2$. Together with the large-cell limit $q(b)\to0$, dominated convergence in $d$ gives both endpoint values of $Q$.

For $c>4$ the integral of $q$ on $(0,1)$ is at most $2$, and the rest satisfies

$$
\begin{aligned}
\int_1^{c/4}q(b)\,db
&=\int_1^{c/4}\frac{\log b}{b}\,db
 +O\!\left(\int_1^{c/4}\frac{db}{b}\right)\\
&=\tfrac12\log^2(c/4)+O(\log(c/4)).
\end{aligned}
$$

Multiplying by $4/c$ gives the expansion for $Q(c)$. The identity $\Phi(c)-4/\pi=(2/\pi)Q(c)$ gives the full trace-norm expansion. Dividing the endpoint, leading term, and remainder by two gives the half trace-norm result.

:::
