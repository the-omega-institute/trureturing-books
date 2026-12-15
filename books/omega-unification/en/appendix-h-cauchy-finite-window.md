# Finite-Window Error in the Order-Two Cauchy Contrast {#sec-ou-cauchy-finite-window-rate}

The preceding chapter gives the small- and large-product expansions of the crossover curve. In a finite window, the reference coefficient is $Q(x)$ at the actual product $x=A\ell$, and the defect coefficient at the given spacing is $d_\ell$. A finite-section estimate for equal cells leads to uniform error bounds for both contributions to the order-two contrast. After the finite-window trace-norm estimates, we examine the finite endpoint expansion at the equal cut and the left-jet variation at a moving cut before returning to the cost of cuts at true cell edges.

This chapter uses the notation of the [exact model and Bloch fibers](appendix-h-cauchy-crossover.md#sec-ou-cauchy-crossover-model).

::: {.lemma #lem-ou-cauchy-corner-trace title="Trace norm of a rectangular Cauchy corner" lean="D5/S3/Analytic/Fourier/CauchyCornerTrace.cauchy_corner_trace"}
Let $a>0$ and let $L,R\ge0$ be finite. On complex Lebesgue $L^2(\mathbb R)$, let $C_{a,L,R}$ be the integral operator with kernel

$$
\frac{\mathbf 1_{(0,L)}(u)\mathbf 1_{(0,R)}(v)}{a-i(u+v)}.
$$

The kernel belongs to $L^2(\mathbb R^2)$, the operator is trace class, and

$$
\|C_{a,L,R}\|_1
\le \frac{1}{\sqrt 2}
 \sqrt{\log(1+2L/a)\log(1+2R/a)} .
$$
:::

::: {.proof #pf-ou-cauchy-corner-trace}
A rotation of the Laplace parameter by $\pi/4$ factors the corner into two Hilbert–Schmidt integral operators, up to a unit complex scalar. The two squared Hilbert–Schmidt norms are $\log(1+2L/a)/\sqrt2$ and $\log(1+2R/a)/\sqrt2$. The trace-norm product bound gives the displayed estimate. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-cauchy-finite-window-rate status="written-proof" proof="pf-ou-cauchy-finite-window-rate" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H, Finite-Window Error in the Order-Two Cauchy Contrast and its proof" request="https://github.com/the-omega-institute/trureturing-requests/issues/1997" title="Finite-window error bounds for the order-two Cauchy contrast"}

Use the exact cutoff-first, full-weight, single-carrier Cauchy model and its $q,Q,d_\ell,\sigma,\eta,D,\Pi$. For a positive integer $N$ and $b>0$, let $\mathcal K_J$ be the convolution compression to $J$ with kernel $k(t-t')=(1-i(t-t'))^{-1}$, and let $\Pi_{N,b}$ pinch $(0,Nb)$ into $N$ equal cells. Write

$$
L=Nb,\qquad q_N(b)=\frac{\|(1-\Pi_{N,b})\mathcal K_{(0,Nb)}\|_1}{Nb}.
$$

There is an absolute constant $C$ such that for every such $b,N$,

$$
0\le L[q(b)-q_N(b)]\le C\log(1+L),\qquad
q(b)\le\min\left(2,\frac{C\log(1+b)}b\right).
$$

Take $H=\log A\ge6$, $0<\ell\le1$, and either $n=\lfloor(H-\log 2)/\ell\rfloor$ or $n=\lfloor H/\ell\rfloor$. Put $h=\sqrt{\log(eA)/A}$ and $R_H=\log(eH)/H$. For both floors and the entire range $0<x=A\ell\le A$,

$$
\begin{aligned}
|\Delta_\sigma-Q(x)|&\le Ch,\\
0\le\Delta_\eta+\Delta_\sigma-\Delta_{\eta-\sigma}&\le C R_H,\\
0\le 2-d_\ell&\le C\ell\log(e/\ell).
\end{aligned}
$$

Here $\Delta_Z=\|(1-\Pi)Z\|_1$ uses the full trace norm. The order-two contrast satisfies the full- and half-norm bounds

$$
\begin{aligned}
\left|\frac AH\Delta_D-\frac2\pi[d_\ell+Q(x)]\right|&\le C R_H,\\
\left|\frac AH\frac{\Delta_D}{2}-\frac1\pi[d_\ell+Q(x)]\right|&\le \frac C2 R_H .
\end{aligned}
$$

Using $\Phi(x)=\frac2\pi[2+Q(x)]$ and $\Phi(x)/2$ as the respective profiles increases the error bounds by at most $\frac2\pi(2-d_\ell)$ and $\frac1\pi(2-d_\ell)$. In particular, the full-norm error with $\Phi(x)$ is at most $C[R_H+(x/A)\log(eA/x)]$, and the half-norm error has half this bound. In the half-norm versions of the equal-cell and two-state estimates, all disturbances, comparison coefficients and error bounds are halved, including $q_N,q,Q,d_\ell$ and the constant profile value $2$. All implicit constants in $O(\cdot)$ and $\lesssim$ are absolute.

:::

::: {.proof #pf-ou-cauchy-finite-window-rate}

loning gave the written proof of this theorem. The argument uses the Fourier convention and state normalizations in [Exact Model and Bloch Fibers](appendix-h-cauchy-crossover.md#sec-ou-cauchy-crossover-model).

## Cauchy Cuts and Equal Cells {#sec-ou-cauchy-finite-window-cuts}

The positive rank-one integral from $k(u)=\int_0^\infty e^{-\xi}e^{i\xi u}\,d\xi$ gives $\operatorname{Tr}\mathcal K_J=|J|$. A finite pinching averages unitary conjugations by independent signs on the cells, so it contracts the trace norm and $1-\Pi$ has norm at most two. This gives $0\le q_N(b)\le2$ and bounds the disturbance of any positive $Z$ by $2\operatorname{Tr}Z$.

For any resolvent parameter $a>0$, take a right output interval of length $L$ and a left input interval of length $R$ adjacent at a cut. In distances $u,v$ from the cut, let $C_{a,L,R}$ be the operator with kernel $(a-i(u+v))^{-1}$. With $\zeta=(1+i)/\sqrt2$ and $\rho=\operatorname{Re}\zeta=1/\sqrt2$,

$$
\frac1{a-i(u+v)}
=\zeta\int_0^\infty e^{-a\zeta w}e^{-\bar\zeta uw}e^{-\bar\zeta vw}\,dw .
$$

Here $\bar\zeta/\zeta=-i$ and the decay exponent has positive real part. Let $U_L:L^2(0,L)\to L^2(0,\infty)$ have kernel $e^{-(a\bar\zeta/2+\zeta u)w}$ and $V_R:L^2(0,R)\to L^2(0,\infty)$ have kernel $e^{-(a\zeta/2+\bar\zeta v)w}$. The adjoint conjugates the first exponential in $U_L^*V_R$, so $C_{a,L,R}=\zeta U_L^*V_R$. Taking squared moduli and integrating in $w$ first gives

$$
\begin{aligned}
\|U_L\|_2^2
&=\int_0^L\int_0^\infty e^{-\rho(a+2u)w}\,dw\,du\\
&=\int_0^L\frac{du}{\rho(a+2u)}
=\frac1{2\rho}\log(1+2L/a)=\frac1{\sqrt2}\log(1+2L/a).
\end{aligned}
$$

The energy $\|V_R\|_2^2$ has the same formula with $R$ in place of $L$. The finite squared integrals make both factors Hilbert–Schmidt. Equivalently the product is an integral of rank-one operators in $w$, with the conjugates of the $U_L$ and $V_R$ kernels as output and input vectors, respectively. Applying Cauchy–Schwarz in $w$ to the product of the two vector norms gives a bound whose square is the product of the two scalar squared-norm integrals above. The vectors vary continuously in $L^2$ with $w$, so the rank-one integrand is strongly measurable. The integral thus converges in trace norm, and weak testing and Fubini identify its kernel. Since $|\zeta|=1$,

$$
\|C_{a,L,R}\|_1\le\|U_L\|_2\|V_R\|_2
=\frac1{\sqrt2}\sqrt{\log(1+2L/a)\log(1+2R/a)} .
$$

A binary pinching removes the corner and its adjoint. The square of the removed self-adjoint block matrix is $\operatorname{diag}(C_{a,L,R}^*C_{a,L,R},C_{a,L,R}C_{a,L,R}^*)$, so its trace norm is twice the single corner norm. For several cuts, cut inside the current intervals in succession and add the costs.

Split a section of $2N$ equal cells at its midpoint. Applying the midpoint pinching to the original disturbance gives the direct sum of two $N$-cell disturbances because the midpoint aligns with a cell edge. Contractivity makes the loss in disturbance norm nonnegative. The difference of the two disturbed operators consists of exactly the two blocks removed at the midpoint. Apply [@lem-ou-cauchy-corner-trace] with $a=1$ and both side lengths equal to $L=Nb$. This gives

$$
0\le 2L[q_{2N}(b)-q_N(b)]\le\sqrt2\log(1+2L).
$$

In the [trace-norm finite-section formula](appendix-h-cauchy-crossover.md#sec-ou-cauchy-crossover-fibers), row $i$, column $j$ uses Fourier coefficient $j-i$ of $F_b-C_0(b)$, and $q_M(b)\to q(b)$ for fixed $b$. Taking the limit along $M=2^jN$ first gives $0\le q_N(b)\le q(b)\le2$. For $L\ge1$, telescoping the upper bounds along the same sequence gives

$$
0\le L[q(b)-q_N(b)]
\le\frac1{\sqrt2}\sum_{j\ge0}2^{-j}\log(1+2^{j+1}L)
\le C\log(1+L).
$$

The last step uses $\log(1+2^{j+1}L)\le\log(1+L)+(j+1)\log 2$. For $L<1$, the loss is bounded by $2L\le4\log(1+L)$. Taking $N=1$, for which $q_1(b)=0$, gives the length bound on $q(b)$.

The dilation in the same finite-section argument gives $|q_N(b)-q_N(b')|\le2\|p_b-p_{b'}\|_{L^1(0,\infty)}$, where $p_b(\omega)=b^{-1}e^{-\omega/b}$. The unit-cell pinching is fixed and the density averages rank-one states of trace one. The derivative in $\log b$ is $(\omega/b-1)p_b(\omega)$, of $L^1$ norm $\int_0^\infty |y-1|e^{-y}dy=2/e$. Integrate in $\log b$ and pass to the fixed-width limit at both arguments to get

$$
|q(b)-q(b')|\le(4/e)|\log(b/b')|.
$$

## Square-Root Distance Mesh and Reference Error {#sec-ou-cauchy-finite-window-reference}

In $t=Av/4$ the reference state is $(2/A)\mathcal K_{J_A}$, where $J_A=(-A/4,A/4)$. The kernel of $X$ in $v$ is $[2\pi(4/A-i(v-v'))]^{-1}$. The integration Jacobian $4/A$ and division by $W=A/(4\pi)$ give the factor $2/A$. Each physical cell edge has side lengths at most $A/2$. With $a=1$, [@lem-ou-cauchy-corner-trace] gives a cost of $O(\log(eA)/A)$ per cut after counting both corners and including the normalization. Applying $1-\Pi$ to the error costs at most another factor of two. Cuts at actual cell edges leave a direct sum of slab disturbances.

Let a slab $J$ consist of $N$ cells with lengths $l_i$, total length $L$, mean $b=L/N$, and $\varepsilon=\max_i|l_i/b-1|\le1/2$. The increasing piecewise affine map $\varphi$ takes equal cells to actual cells, fixing the endpoints of $J$, and extends by the identity. Let $j$ be the slope on each open piece and take $j=1$ at corners. Then $|j-1|\le\varepsilon$, and integrating $j-1$ gives $|\varphi(u)-\varphi(v)-(u-v)|\le\varepsilon|u-v|$. The unitary $U_\varphi f=\sqrt j\,f\circ\varphi$ carries the actual cell projections to the equal ones.

The square-root convolution factor for $k$, with input in $J$ and output on the full line, has kernel $\mathbf1_J(v)\lambda(u-v)$, where

$$
\lambda(z)=\frac1{\sqrt{2\pi}(1/2-iz)},\qquad
\int_{\mathbb R}|\lambda(z)|^2\,dz=1 .
$$

Its Gram is $\mathcal K_J$ because the square-root multiplier is $\sqrt{2\pi}\mathbf1_{\xi>0}e^{-\xi/2}$. Conjugating the factor on output and input gives kernel $\mathbf1_J(v)\sqrt{j(u)j(v)}\,\lambda(\varphi(u)-\varphi(v))$. Its Gram is $U_\varphi\mathcal K_J U_\varphi^*$. The squared Hilbert–Schmidt norms are both $L$, by the full-line integral and unitary invariance, respectively. In [@lem-ou-cauchy-slab-gram] take resolvent parameter $1/2$ and multiply both kernels by $1/\sqrt{2\pi}$. This scales the squared factor energies and the Gram norm by $1/(2\pi)$. The resulting Gram difference has trace norm at most $4\varepsilon L/(1-\varepsilon)$. The unitary correspondence of the pinchings, the norm bound for $1-\Pi$, and translation invariance then bound the error between the unnormalized actual disturbance and $Lq_N(b)$ by $8\varepsilon L/(1-\varepsilon)$.

If $10h\ge1$, both quantities are in $[0,2]$, so $|\Delta_\sigma-Q(x)|\le2\le20h$. Suppose $10h<1$. Put $T=n\ell$, $\beta=e^{-T}$ and $z=\sqrt d$, with existing edges $z_j=e^{-j\ell/2}$ for $0\le j\le n$. With the model parameter $a=2/A$, the floors give $\beta/a\in[1,e^\ell)$ and $[1/2,e^\ell/2)$, respectively, so $z_n=\sqrt\beta\le\sqrt{2e/A}<10h$. On each half retain the cells from $z_0=1$ down to the last edge $z_*\ge10h$. Its successor is below $10h$, so $z_*<10e^{\ell/2}h$. After cutting, discard the two endpoint regions $z<z_*$, of combined trace $z_*^2$. Their combined disturbance and the omitted integral in $Q(x)$ are each at most $2z_*^2=O(h^2)$. This covers $z_*=1$, when no cells are retained.

On each half isolate every retained cell with $z$ decrement greater than $h$. The decrements $(1-e^{-\ell/2})z_j$ decrease with $j$, so these singletons come first and there are at most $1/h$ of them. Group the remaining cells by taking the longest available consecutive group of total decrement at most $h$ each time. Two consecutive groups have combined decrement greater than $h$ because the first cell of the second group would otherwise fit in the first. Pairing successive groups gives at most $2/h+1$ groups. With the center and the discarded-region boundaries included, there are $O(1/h)$ cuts, at total cost $O(\log(eA)/(Ah))=O(h)$.

For a retained slab with edges $z_-<z_+$, set $d_\pm=z_\pm^2$ and $\delta=z_+-z_-$. There are $N$ cells with $N\ell=\log(d_+/d_-)$, so

$$
L=\frac A4(d_+-d_-),\qquad
b=\frac x4\frac{d_+-d_-}{\log(d_+/d_-)},\qquad
\frac{2L}{A}=\frac{d_+-d_-}{2}.
$$

The logarithmic mean in $b$ is between $d_-$ and $d_+$ because the log difference is $\int_{d_-}^{d_+}d^{-1}\,dd$. For a group with $\delta\le h$, the ratio of the longest to the shortest cell is at most $d_+/d_-$ by the geometric progression of cell lengths. Since $z_-\ge10h$,

$$
\varepsilon\le (z_+/z_-)^2-1
\le(2+1/10)\delta/z_-\le1/2,\qquad
|\log((xd/4)/b)|\le2\delta/z_-\quad(d_-\le d\le d_+).
$$

The last bound uses $\log(d_+/d_-)=2\log(1+\delta/z_-)$. By the Gram comparison the physical slab disturbance differs from $(2L/A)q_N(b)$ by $O((d_+-d_-)\delta/z_-)=O(\delta^2)$. Passing from $q_N(b)$ to $q(b)$ costs at most $(2C/A)\log(1+L)$. Then the logarithmic modulus bounds the error from replacing $(2L/A)q(b)$ by $\tfrac12\int_{d_-}^{d_+}q(xd/4)\,dd$ by $O(\delta^2)$ as well. On each half $\sum\delta\le1$ and each group has $\delta\le h$, so the squared-decrement errors sum to $O(h)$. The finite-section error is at most $C\log(eA)/A$ per group, including arbitrarily short groups.

A singleton of decrement greater than $h$ has zero internal disturbance after cutting, and $b=L$. Since $d_+/d_-=e^\ell\le e$, the argument $xd/4$ lies in $[L/e,eL]$. The length bound from $N=1$ gives

$$
\frac12\int_{d_-}^{d_+}q(xd/4)\,dd
\le\frac{2L}{A}\sup_{L/e\le w\le eL}q(w)
\le\frac C A\log(1+L).
$$

The last bound uses $L/w\le e$ and $\log(1+eL)\le e\log(1+L)$. Each singleton likewise costs $O(\log(eA)/A)$. The half-weight integrals on the two halves sum to the retained part of $Q(x)$. Adding the costs of the cuts, discarded regions, and retained slabs yields $|\Delta_\sigma-Q(x)|\le Ch$.

## State Separation and the Defect Coefficient {#sec-ou-cauchy-finite-window-contrast}

Use the [trace formulas](appendix-h-cauchy-crossover.md#sec-ou-cauchy-crossover-separation). The identities $X=B^2+G$ and $T_2=W-g$ give

$$
\begin{aligned}
g&=\frac{A\arctan(1/A)+\tfrac12\log(1+A^2)}{2\pi^2}
=\frac{H+1+O(A^{-2})}{2\pi^2},\\
D&=\frac g{T_2}(\eta-\sigma),\qquad
\frac AH\frac g{T_2}=\frac2\pi+O(H^{-1}).
\end{aligned}
$$

Here $g\ge H/(2\pi^2)$ and $T_2\gtrsim A$. In logarithmic depth coordinates, let $\widetilde G$ be the direct sum of the two convolution compressions to $(0,T)$ with kernel $k_{\mathrm d}(u)=u/(8\pi^2\sinh(u/2))$, extended by zero on the tails. The proof of the uniform finite-width comparison gives $\|G-\widetilde G\|_1\le C$ and $\Delta_G=2Tk_{\mathrm d}(0)d_\ell+O(1)$. With $T=H+O(1)$, $k_{\mathrm d}(0)=1/(4\pi^2)$ and $0\le d_\ell\le2$, this gives $|\Delta_\eta-d_\ell|\le C/H$. See [@thm-ou-order-two-uniform-width-small-spacing].

Put $r=\ell\lceil(\log H)/\ell\rceil$ and let $E$ project onto $s\ge r$ on both halves. Since $\log H\le r<\log H+1\le H-\log 2-1\le T$, this region is a union of cells. The trace of $\sigma$ per unit $v$-length is $1/2$, and the trace density of $G$ satisfies $\rho_G(v)\lesssim (a+d)^{-1}$ with $a=2/A$. The density bound follows by integrating $(4\pi^2)^{-1}(a^2+z^2)^{-1}$ over the two exterior rays and using $(a^2+z^2)^{-1}\le2(a+z)^{-2}$. Consequently,

$$
\operatorname{Tr}(E\sigma)=e^{-r},\qquad
\operatorname{Tr}((1-E)\eta)\le\frac C H\int_{e^{-r}}^1\frac{dd}{a+d}\le Cr/H .
$$

The two actual cuts at depth $r$ give a cut reference state with zero block between $E$ and $1-E$. Compressing the cut error to that block gives $\|E\sigma(1-E)\|_1\le C\log(eA)/A$. For each depth interval of $\widetilde G$, in distances $u,v$ from the cut the crossing kernel is

$$
k_{\mathrm d}(u+v)=\frac1{4\pi^2}\sum_{j\ge0}(u+v)e^{-(j+1/2)(u+v)}.
$$

This is the geometric expansion of $1/\sinh((u+v)/2)$. For $\alpha=j+1/2$, the $j$th term splits into two rank-one terms using $e^{-\alpha u}$ and $u e^{-\alpha u}$. Their half-line $L^2$ norms are $(2\alpha)^{-1/2}$ and $1/(2\alpha^{3/2})$, respectively, so the trace norms are bounded by a summable $C\alpha^{-2}$. Pairing with compactly supported tests in the open half-lines identifies the kernel of the trace-norm convergent series. Compression to the actual intervals and addition over both halves give $\|E\widetilde G(1-E)\|_1\le C$. Including $\|G-\widetilde G\|_1$ and dividing by $g$ gives $\|E\eta(1-E)\|_1\le C/H$.

Adding each omitted diagonal trace and both crossing trace norms gives

$$
\begin{aligned}
\|\eta-E\eta E\|_1&\le C(1+r)/H,\\
\|\sigma-(1-E)\sigma(1-E)\|_1&\le e^{-r}+C\log(eA)/A .
\end{aligned}
$$

Write $U=(1-\Pi)\eta$ and $V=(1-\Pi)\sigma$, with $U_0,V_0$ the disturbances after the respective compressions. As $E$ is a union of whole cells, $U_0,V_0$ have orthogonal supports and $\|U_0-V_0\|_1=\|U_0\|_1+\|V_0\|_1$. The triangle and reverse triangle inequalities give

$$
0\le\|U\|_1+\|V\|_1-\|U-V\|_1
\le2(\|U-U_0\|_1+\|V-V_0\|_1).
$$

Using the norm bound for $1-\Pi$, together with $e^{-r}\le H^{-1}$ and $\log(eA)/A=(1+H)e^{-H}=O(H^{-1})$, bounds the right side by $O(R_H)$.

To bound $2-d_\ell$, put $\delta_\theta=\operatorname{dist}(\theta,2\pi\mathbb Z)$. The defect symbol is a positive alias sum with $m_{\mathrm d}(\xi)\le e^{-2\pi|\xi|}$. Each exponential has squared norm $\ell$, which cancels the factor $1/\ell$ in the symbol. Summing the geometric bounds in the two directions of the alias lattice gives

$$
\frac{\operatorname{Tr}F_{\mathrm d,\ell}(\theta)}{\ell k_{\mathrm d}(0)}
\le\frac{2e^{-2\pi\delta_\theta/\ell}}{\ell k_{\mathrm d}(0)(1-e^{-4\pi^2/\ell})}
\le\frac C\ell e^{-2\pi\delta_\theta/\ell}.
$$

The aliases tile the frequency line, giving phase mean trace $\ell k_{\mathrm d}(0)$, the same as the cell compression trace. For positive $S_1,S_2$, the inequality $\|S_1-S_2\|_1\ge|\operatorname{Tr}S_1-\operatorname{Tr}S_2|$ bounds the deficit from the sum of traces by twice the smaller trace. Hence $2-d_\ell$ is nonnegative and at most twice the phase average of $\min(1,(C/\ell)e^{-2\pi\delta_\theta/\ell})$. The density of $\delta_\theta$ on $(0,\pi)$ is $1/\pi$. With $C\ge1$, extend the integral to the half-line and split at $\delta=\ell\log(C/\ell)/(2\pi)$ to get

$$
\int_0^\infty \min\left(1,\frac C\ell e^{-2\pi\delta/\ell}\right)d\delta
=\frac{\ell}{2\pi}[1+\log(C/\ell)] .
$$

This gives $0\le 2-d_\ell\le C\ell\log(e/\ell)$. Near additivity, the defect comparison, and the reference bound give $\Delta_{\eta-\sigma}=d_\ell+Q(x)+O(R_H)$ because $h=\sqrt{(1+H)e^{-H}}\lesssim H^{-1}$. Multiplying by $(A/H)g/T_2$ and using $0\le d_\ell,Q(x)\le2$ proves the full-norm contrast bound. Division by two gives the half-norm bound. Replacing $d_\ell$ by $2$ increases the full-norm profile by exactly $(2/\pi)(2-d_\ell)$ and the half-norm profile by half that amount.

:::

## Coordinates and Differential Intertwining for the Separated Cauchy Kernel {#sec-ou-cauchy-chart-intertwining}

The equal-cut endpoint expansion comes from the separated real Cauchy model. For $a,d,m>0$, the physical kernel is $-2\pi i/(d+x-u+2a)$, with output coordinate $0<u<a$ and input coordinate $0<x<m$. Set $w=d+2a+x$ and use the coordinates $p=2-u/a$ and $y=(w-2a)^{-1}$. The resulting intervals are $(1,2)$ and $((d+m)^{-1},d^{-1})$. Multiplying by $\sqrt a$ on the output side and by $y^{-1}$ on the input side makes the changes of variables unitary on $L^2$. The transformed integral kernel is $-2\pi i\sqrt a\,K_a(p,y)$, where $K_a(p,y)=(1+apy)^{-1}$.

The divergence-form differential expression $D_{P,V}$ acts on a function of $z$ by

$$
(D_{P,V}f)(z)=(P f')'(z)+V(z)f(z).
$$

The leading coefficients in the output and input coordinates have four factors each. Together with their respective potentials they are

$$
\begin{aligned}
P_{\mathrm{out}}(z)&=(z-1)(z-2)(d+az)(d+m+az),\\
P_{\mathrm{in}}(z)&=(dz-1)((d+m)z-1)(1+az)(1+2az),\\
V_{\mathrm{out}}(z)&=a(2d+m)(z-3/4)+2a^2(z-3/4)^2,\\
V_{\mathrm{in}}(z)&=3a\bigl(d(d+m)z-(2d+m)/4\bigr)\\
&\quad+a^2\bigl(4d(d+m)z^2-2(2d+m)z+9/8\bigr).
\end{aligned}
$$

On the physical rectangle, the same differential expression is transformed into each set of coordinates. Subtracting the scalar $2((2d+m)/4)^2$ in each chart gives the coefficients above with the common factor $d(d+m)$ still present. Dividing both expressions by that factor gives leading coefficients with endpoint factors $(p-1)(p-2)$ and $(y-(d+m)^{-1})(y-d^{-1})$, respectively.

::: {.theorem #thm-ou-cauchy-chart-kernel-intertwining title="Pointwise differential intertwining in normalized Cauchy coordinates" lean="D5/S3/Analytic/Fourier/CauchyDifferentialKernel.chartKernel_intertwines"}
For all real $a,d,m,p,y$ with $1+apy\ne0$, the following pointwise identity holds.

$$
\bigl(D_{P_{\mathrm{out}},V_{\mathrm{out}}}K_a(\cdot,y)\bigr)(p)
=\bigl(D_{P_{\mathrm{in}},V_{\mathrm{in}}}K_a(p,\cdot)\bigr)(y).
$$

This includes $y=0$, where the denominator is $1$.
:::

::: {.proof #pf-ou-cauchy-chart-kernel-intertwining}
With either coordinate fixed, the kernel is the reciprocal of an affine function of the other coordinate. After differentiation, put both sides over $(1+apy)^3$. Substituting the coefficients above gives the same polynomial numerator on both sides.

The full proof is checked by the Lean kernel.
:::

To pass from the pointwise identity to integral intertwining on the zero-flux domains, the endpoint conditions $P f'\to0$ must eliminate the boundary terms in Green's formula, and the integral operator and its adjoint must each map the source domain into the target domain. Further formalization covers commutation of the output Gram operator on the output domain, invariance of the leading rank-$k$ left singular subspace, and analyticity of its graph over the first $k$ Legendre modes. It also covers the finite banded Riccati recurrence that uniquely determines the graph's Taylor coefficients, the support bound that these coefficients vanish when the degree gap exceeds the Taylor order, and transfer of the comparison to the physical operator. See [formalization request #2084](https://github.com/the-omega-institute/trureturing-requests/issues/2084).

The equal-cut assignment below concerns aperture degrees in the corresponding finite endpoint expansion.

## Finite Endpoint Assignments at the Equal Cut {#sec-ou-cauchy-endpoint-assignment}

In the separated real Cauchy model at the equal cut, we seek the smallest aperture degree among the assignment terms of the finite endpoint expansion.

At the analytic equal cut, powers of the aperture parameter $t$ grade the terms in the endpoint expansion of a finite minor. An assignment term selects distinct channels and pairs them with the row offsets and the column offsets separately. Channels are ordered by denominator level, with $L_m,U_m,O_m$ at each level $m$ in that order. Channel $i\ge0$ has level $m(i)=\lfloor i/3\rfloor$ and reduced slope $g(i)=\lfloor 2i/3\rfloor$, so the slopes at level $m$ are $2m,2m,2m+1$.

Let the exterior rank $n$ be any nonnegative integer. Let $S,R,C$ be strictly increasing lists of natural numbers for the selected channel indices, row offsets, and column offsets, respectively. Each list is indexed by $0\le a<n$. The independent permutations $\sigma,\tau$ send row and column offset positions, respectively, to positions in $S$. The aperture degree of an assignment term is

$$
\begin{aligned}
\mathcal A(S,R,C,\sigma,\tau)
&=2\sum_{a<n}m(S_a)
 +\sum_{a<n}R_a\bigl(1+g(S_{\sigma(a)})\bigr)\\
&\quad+\sum_{a<n}C_a\bigl(1+g(S_{\tau(a)})\bigr).
\end{aligned}
$$

The $1$ in each weight $1+g$ accounts for the aperture degree of the outer offset factor. Write $I_a=a$ for the initial list of length $n$. Define the offset and level excesses by

$$
E(R,C)=\sum_{a<n}\bigl((R_a-a)+(C_a-a)\bigr),
\qquad
B(S)=\sum_{a<n}m(S_a)-\sum_{a<n}m(a).
$$

Subtraction is truncated in the natural numbers. Write $n=3j+s$, where $j=\lfloor n/3\rfloor$ and $s\in\{0,1,2\}$, and define

$$
N(n)=
\begin{cases}
3j(j+1)(2j-1), & s=0,\\
j(6j^2+9j+1), & s=1,\\
6j^3+15j^2+9j+2, & s=2.
\end{cases}
$$

::: {.theorem #thm-ou-cauchy-equal-cut-assignment-minimum title="Minimum aperture degree for equal-cut endpoint assignments" lean="D5/S3/Analytic/Fourier/CauchyEqualCutEndpointAssignment.endpoint_assignment_minimum"}
Let $\rho$ be the reversal permutation, $\rho(a)=n-1-a$. For all strictly increasing lists $S,R,C$ as above and every pair of permutations $\sigma,\tau$,

$$
N(n)+E(R,C)+2B(S)
\le \mathcal A(S,R,C,\rho,\rho)
\le \mathcal A(S,R,C,\sigma,\tau).
$$

The canonical channel prefix and the initial offsets on both sides attain the global minimum, with $\mathcal A(I,I,I,\rho,\rho)=N(n)$. At rank zero the lists are empty, the empty set has one permutation, and the degree and both excesses are zero.
:::

::: {.proof #pf-ou-cauchy-equal-cut-assignment-minimum}
The reduced slope is nondecreasing in the channel index. On each side, the rearrangement inequality pairs the increasing offsets with the nonincreasing weights, giving the reverse assignment as a minimizer. Each strictly increasing list of natural numbers dominates $I$ entry by entry, so each reversed weight is at least its prefix counterpart. The weights are at least one, so every unit of offset excess adds at least one to the degree. Every unit of level excess adds two.

Write $P(n)$ for the canonical assignment degree. Appending a channel raises the offsets of the earlier channels by one on each side and assigns the new channel offset zero. Thus $P(n+1)-P(n)=2\bigl(m(n)+n+\sum_{a<n}g(a)\bigr)$. Starting at $P(0)=0$ and grouping the slopes $2m,2m,2m+1$ by level yields the three formulas for $N(n)$.

The full proof is checked by the Lean kernel.
:::

## Finite Channel Assignments for Moving Cuts on Positive Rays {#sec-ou-cauchy-positive-ray-channel-assignment}

At the equal cut, a channel index records the family and denominator level, and reversing the index order puts the slopes in nonincreasing order. Along a moving-cut ray $\varepsilon=tw$ with $t\downarrow0$ and $w>0$, orthogonal polynomial expansion of the interval averages adds a degree index within each family and level. The two right slivers have half-width $wt^2$ and the left sliver has half-width $wt/2$, so the same polynomial degree contributes different powers of the aperture on the two sides.

Write $L_{m,h}$ and $U_{m,h}$ for the right-hand families at the two reciprocal endpoints and $O_{m,h}$ for the left sliver family. The natural numbers $m$ and $h$ are the denominator expansion level and the interval orthogonal polynomial degree, respectively. The base $\beta(\gamma)$ is the part of the aperture degree independent of the offsets. The slope $q(\gamma)$ is the full aperture degree per unit of row or column offset, including the unit contributed by the outer factor in the equal-cut model.

| Channel $\gamma$ | Base $\beta(\gamma)$ | Slope $q(\gamma)$ |
| --- | --- | --- |
| $L_{m,h},\,U_{m,h}$ | $2m+4h$ | $2m+1$ |
| $O_{m,h}$ | $2m+2h$ | $2m+2$ |

For a channel list $\gamma=(\gamma_a)_{0\le a<n}$ of any natural length $n$, let $R,C$ be strictly increasing lists of natural row and column offsets. The permutations $\pi,\tau$ map the offset positions on their respective sides to positions in the channel list. Use the initial offsets $I_a=a$ and the offset excess $E(R,C)=\sum_{a<n}((R_a-a)+(C_a-a))$ from the equal-cut model. The assignment cost is

$$
\begin{aligned}
\mathcal W_\gamma(R,C;\pi,\tau)
&=\sum_{a<n}\beta(\gamma_a)+\sum_{a<n}R_a q(\gamma_{\pi(a)})\\
&\quad+\sum_{a<n}C_a q(\gamma_{\tau(a)}).
\end{aligned}
$$

Let $p$ count channels of slope at least three and $s$ count channels of slope two. The remaining $d=n-p-s$ channels have slope one. For any natural numbers $p,s$ with $p+s\le n$, define the count bound

$$
\begin{aligned}
B_n(p,s)={}&2p+3p(p-1)\\
&+s(s-1)+2s(2p+s-1)\\
&+4\sum_{j<d}\left\lfloor\frac j2\right\rfloor+d(n+p+s-1).
\end{aligned}
$$

Subtraction is truncated in the natural numbers, and empty sums are zero.

::: {.theorem #thm-ou-cauchy-positive-ray-weighted-assignment-bound title="Weighted assignment bound on a positive ray" lean="D5/S3/Analytic/Fourier/CauchyPositiveRayChannelGrading.weighted_assignment_bound"}
For any $n\in\mathbb N$, suppose the channels in $\gamma$ are pairwise distinct, $R,C$ are strictly increasing, and $\pi,\tau$ are arbitrary permutations. If the permutation $\sigma$ makes $a\mapsto q(\gamma_{\sigma(a)})$ nonincreasing, then

$$
\begin{aligned}
B_n(p,s)&\le \mathcal W_\gamma(I,I;\sigma,\sigma),\\
\mathcal W_\gamma(I,I;\sigma,\sigma)+E(R,C)
&\le \mathcal W_\gamma(R,C;\sigma,\sigma),\\
\mathcal W_\gamma(R,C;\sigma,\sigma)&\le \mathcal W_\gamma(R,C;\pi,\tau).
\end{aligned}
$$

Equality in the third inequality holds exactly when both $a\mapsto q(\gamma_{\pi(a)})$ and $a\mapsto q(\gamma_{\tau(a)})$ are nonincreasing. Channels of the same slope can be permuted independently on each side.
:::

::: {.proof #pf-ou-cauchy-positive-ray-weighted-assignment-bound}
On either side, if a larger offset carries a strictly larger slope, exchanging the two channels lowers the cost by the product of the offset difference and the slope difference. Thus the side costs are minimized exactly by nonincreasing slope assignments. A strictly increasing list of naturals dominates $I$ entry by entry. Every slope is at least one, so replacing the initial offsets by $R,C$ adds at least $E(R,C)$.

Sorting puts the channels into three consecutive blocks with slopes at least three, exactly two, and exactly one, respectively. The first block has base at least two and slope at least three per channel. The second contains only $O_{0,h}$ and has cheapest distinct bases $0,2,\ldots,2(s-1)$. The third has two channels at each base $4h$, giving a base sum of at least $4\sum_{j<d}\lfloor j/2\rfloor$. Adding the three base bounds and the slope charges at the initial offsets on both sides gives $B_n(p,s)$.

The full proof is checked by the Lean kernel.
:::

At fixed exterior degree, we can therefore compare count pairs first and then check which channels can occupy the corresponding positions.

::: {.theorem #thm-ou-cauchy-positive-ray-exterior-assignment-minima title="Positive-ray assignment minima at exterior degrees six through ten" lean="D5/S3/Analytic/Fourier/CauchyPositiveRayChannelGrading.exterior_assignment_minima"}
Let $n\in\{6,7,8,9,10\}$, with $M_n$ and the corresponding count pairs given below.

| Exterior degree $n$ | $M_n$ | Attaining $(p,s)$ |
| ---: | ---: | --- |
| 6 | 42 | $(0,2),\ (1,1)$ |
| 7 | 60 | $(1,2)$ |
| 8 | 82 | $(1,2)$ |
| 9 | 106 | $(1,2)$ |
| 10 | 134 | $(1,3),\ (2,2)$ |

1. For all natural numbers $p,s$ with $p+s\le n$, we have $M_n\le B_n(p,s)$, with $B_n(p,s)=M_n$ exactly for the pairs in the row for $n$.
2. For any list $\gamma$ of pairwise distinct channels, strictly increasing natural offset lists $R,C$, and permutations $\pi,\tau$, we have $M_n+E(R,C)\le\mathcal W_\gamma(R,C;\pi,\tau)$.
3. For every count pair in the row for $n$, there is a list $\gamma$ of $n$ pairwise distinct channels in nonincreasing slope order, with $p$ slopes at least three and $s$ slopes equal to two, such that $\mathcal W_\gamma(I,I;\mathrm{id},\mathrm{id})=M_n$.
:::

::: {.proof #pf-ou-cauchy-positive-ray-exterior-assignment-minima}
Fix $u=p+s$ and write $B_n(p,s)$ as a quadratic in $p$ over the integers. The term that depends on $p$ is $2p(p+1-u)$, minimized at the integers in $0\le p\le u$ closest to $(u-1)/2$. After minimizing over $p$, the forward difference in $u$ is $4u-2\lfloor u/2\rfloor-4\lfloor(n-u-1)/2\rfloor$ and is strictly increasing. It changes from negative to positive across the respective minimizing values $u=2,3,3,3,4$. Substitution gives the five rows. Sorting any assignment and applying the preceding theorem then gives the bound with offset excess.

For each listed $(p,s)$, take the first $p$ entries of $(L_{1,0},U_{1,0})$, follow them with $O_{0,0},\ldots,O_{0,s-1}$, and take the first $d=n-p-s$ entries of $(L_{0,0},U_{0,0},L_{0,1},U_{0,1},\ldots)$ to complete the list. The three blocks have slopes three, two, and one, respectively. Each block attains its base bound, so the initial offsets and the identity permutations give cost $B_n(p,s)=M_n$.

The full proof is checked by the Lean kernel.
:::

These frozen results bound the aperture degrees of finite assignment terms and exhibit terms attaining the bounds. The channel expansion for the moving operators, signed leading coefficients, operator norm expansions, and singular-subspace projectors belong to the wider formalization request. [Formalization request #2090](https://github.com/the-omega-institute/trureturing-requests/issues/2090)

## First Variation of the Left Legendre Jets {#sec-ou-cauchy-left-jet-variation}

Endpoint assignments determine aperture degrees. Along a moving cut, we also need first-order coefficients. In a slope-two left block with the same offsets on both sides, moving the center raises the order of each jet by one in the differentiated column. Among consecutive jet columns, only replacing the last column can leave a nonzero determinant.

Let $m=n+1$ for $n\in\mathbb N$ and index rows and columns by $0,\ldots,m-1$. For a tuple of nodes $x=(x_i)_{0\le i<m}$, write

$$
F_h(x)=\frac{1}{h!}\prod_{v=0}^{h-1}\bigl(x-v(v+1)\bigr)
\quad(h\in\mathbb N),\qquad E(x)_{ih}=F_h(x_i).
$$

Write $E(x)[h\gets y]$ for the matrix obtained by replacing column $h$ in place with the vector $y$.

::: {.theorem #thm-ou-cauchy-left-jet-det-replace-last title="Last-column replacement for consecutive jet determinants" lean="D5/S3/Analytic/Fourier/CauchyCompound/LeftJetVariation.det_replace_last"}
For every $n\in\mathbb N$ and every $x\in\mathbb R^m$, where $m=n+1$,

$$
\det\bigl(E(x)[m-1\gets (F_m(x_i))_i]\bigr)
=\left(\frac{1}{m}\sum_i x_i-\frac{m^2-1}{3}\right)\det E(x).
$$

The nodes may repeat.
:::

::: {.proof #pf-ou-cauchy-left-jet-det-replace-last}
Subtract the node polynomial $\prod_i(X-x_i)$ from $m!F_m$ and divide by $m!$. This preserves the values of $F_m$ at all nodes and leaves a polynomial of degree at most $m-1$. The coefficient of degree $m-1$ is $(\sum_i x_i-\sum_{v=0}^{m-1}v(v+1))/m!$. Lower-degree terms give linear combinations of existing columns, and $F_{m-1}$ has leading coefficient $1/(m-1)!$. Comparing coefficients at that degree gives the identity, including when $\det E(x)=0$.

The full proof is checked by the Lean kernel.
:::

For real $k,w$ and a common tuple of real offsets $j=(j_i)_{0\le i<m}$, the row and column nodes are

$$
x_i^+=(k+j_i)(k+j_i+1),\qquad x_i^-=(k-1-j_i)(k-j_i).
$$

Write $B_k(j)=\det E(x^+)\det E(x^-)$. For real speed $a$, the one-sided variation is $V(x,a)=\sum_h\det\bigl(E(x)[h\gets (a F_{h+1}(x_i))_i]\bigr)$, where $0\le h<m$. The product variation at opposite velocities is

$$
M_{k,w}(j)=V(x^+,w/2)\det E(x^-)+\det E(x^+)V(x^-,-w/2).
$$

::: {.theorem #thm-ou-cauchy-left-midpoint-variation title="Left-block variation at opposite midpoint velocities" lean="D5/S3/Analytic/Fourier/CauchyCompound/LeftJetVariation.left_midpoint_variation"}
For every $n\in\mathbb N$, every $k,w\in\mathbb R$, and every $j\in\mathbb R^m$, where $m=n+1$,

$$
M_{k,w}(j)=\frac{w}{2m}\left(\sum_i(x_i^+-x_i^-)\right)B_k(j).
$$

The product identity includes singular blocks.
:::

::: {.proof #pf-ou-cauchy-left-midpoint-variation}
Each earlier replacement is a multiple of the next column, leaving only the last-column terms. Apply [@thm-ou-cauchy-left-jet-det-replace-last] to both. The common offset $(m^2-1)/3$ cancels because the velocities have opposite signs.

The full proof is checked by the Lean kernel.
:::

Along $\varepsilon=tw$, set $b(t)=1-wt$. The left sliver has midpoint $(1+b)/2$ in the coordinate $v$. The row coordinate is $q=v/b$, and the column coordinate is $q=v$, giving the exact centers and velocities

$$
\begin{aligned}
c_+(t)&=\frac{1+b(t)}{2b(t)}, & c_+'(0)&=w/2,\\
c_-(t)&=\frac{1+b(t)}2, & c_-'(0)&=-w/2.
\end{aligned}
$$

At $b(t)=0$, set $c_+(t)=0$ under Lean's convention for division by zero. For degrees $d=(d_i)_i$ in $\mathbb N$, use the phase-removed profile $f_d(q)=P_d(2q-1)=(-1)^dP_d(1-2q)$ with $P_d(1)=1$. Write $G(d,c)_{ih}=f_{d_i}^{(h)}(c)$ for the jet matrix. The Legendre frames are fixed and the projection moments, aperture factors, and row factors are extracted, so only the centers vary with $t$.

::: {.theorem #thm-ou-cauchy-moving-left-midpoint-derivative title="Derivative of the jet product at the exact left centers" lean="D5/S3/Analytic/Fourier/CauchyCompound/LeftJetVariation.moving_left_midpoint_derivative"}
Take any $n,k\in\mathbb N$, $w\in\mathbb R$, and $m=n+1$ natural offsets $j_i<k$. Set $d_i^+=k+j_i$ and $d_i^-=k-1-j_i$, with truncated natural subtraction. The real-variable function

$$
t\longmapsto \det G(d^+,c_+(t))\,\det G(d^-,c_-(t))
$$

is differentiable at $t=0$ with derivative $M_{k,w}(j)$, with $k$ and the offsets cast to real numbers.
:::

::: {.proof #pf-ou-cauchy-moving-left-midpoint-derivative}
Both centers equal $1$ at zero. The Legendre expansion at the endpoint gives $f_d^{(h)}(1)=F_h(d(d+1))$. By the chain rule the derivative of a jet of order $h$ is the center velocity times the jet of order $h+1$. Multilinearity gives the sum of column replacements on each side, and the product rule gives $M_{k,w}(j)$.

The full proof is checked by the Lean kernel.
:::

To include the supplied rates, let $\ell_j=-(k+j+\tfrac12)w-\tfrac{3S}{2}(2j+1)$ be the logarithmic variation of the divided singular-factor ratio in equation (11). In the Cauchy model, $S=L+U$ is the sum of the reciprocal endpoints. The supplied diagonal frame, row dilation, and split density rates contribute $Sm^2/2$, $wm(m-1)/2$, and $wm/2$, respectively. Define the centered coefficient using these inputs.

$$
C_{k,S,w}(j)=M_{k,w}(j)+
\left(\sum_i\ell_{j_i}+\frac{(S+w)m^2}{2}\right)B_k(j).
$$

::: {.theorem #thm-ou-cauchy-surviving-left-block-variations title="Variations of the three-jet and two-jet left blocks" lean="D5/S3/Analytic/Fourier/CauchyCompound/LeftJetVariation.surviving_left_block_variations"}
For all $k,S,w\in\mathbb R$, set $J_3=(1,2,3)$ and $J_2=(2,3)$. Then

$$
\begin{aligned}
M_{k,w}(J_3)&=5kw\,B_k(J_3),\\
M_{k,w}(J_2)&=6kw\,B_k(J_2),\\
C_{k,S,w}(J_3)&=\bigl(-18S+(2k-3)w\bigr)B_k(J_3),\\
C_{k,S,w}(J_2)&=\bigl(-16S+(4k-4)w\bigr)B_k(J_2).
\end{aligned}
$$
:::

::: {.proof #pf-ou-cauchy-surviving-left-block-variations}
The node difference is $2k(2j_i+1)$. The means of $2j_i+1$ on the two tuples are $5$ and $6$. Substitute them in [@thm-ou-cauchy-left-midpoint-variation] for the midpoint terms and add the supplied rate sums for the centered coefficients.

The full proof is checked by the Lean kernel.
:::

These identities supply the slope-two left-block terms within equations (10)–(11). The full exterior coefficients, cancellation rays, and singular modes belong to the broader formalization problem. [Formalization request #2092](https://github.com/the-omega-institute/trureturing-requests/issues/2092)

## Costs of True Cell-Edge Cuts in the Finite Window {#sec-ou-cauchy-true-cell-edge-costs}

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

The square of the unscaled matrix is $\operatorname{diag}(CC^*,C^*C)$. Taking its positive square root and trace gives the exact full trace-norm cost $(4/A)\|C\|_1$ for this cut of the reference state. A zero length on either side gives zero cost. [Cauchy Cuts and Equal Cells](#sec-ou-cauchy-finite-window-cuts)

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

Applying the unequal-corner estimates in [@thm-ou-cauchy-unequal-corner] gives the full trace-norm cost of this single cut of the half-window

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

Each of these costs measures one cell-edge cut of the reference state. The total finite-window error also involves the other cuts and the other approximation errors in the crossover proof. [Square-Root Distance Mesh and Reference Error](#sec-ou-cauchy-finite-window-reference)

For finite side lengths, the [finite rectangle also has a geometric-mean bound](#lem-ou-cauchy-corner-trace).

## Strict Decrease of the Equal-Cell Cauchy Profile {#sec-ou-cauchy-cell-strict-decrease}

The finite-window estimate compares the finite-section quantity $q_N(b)$ with the phase-averaged profile $q(b)$ at the same cell width. To see how the profile responds to a change in width, compare $q(b_1)$ and $q(b_2)$ before taking the spatial average $Q(x)=\int_0^1 q(xd/4)\,dd$. On rescaling the same Bloch fibers to the unit cell, averaging over phase shifts and modulations produces a strict trace-norm loss at each phase. This loss yields two-sided local bounds for the change in the profile. [Exact Model and Bloch Fibers](appendix-h-cauchy-crossover.md#sec-ou-cauchy-crossover-model)

::: {.theorem #thm-ou-cauchy-cell-strict-decrease lean="D5/S3/Quantum/Analysis/Hankel/CauchyCellPhaseL1.phaseAverageL1_apply_ae D5/S3/Quantum/Analysis/Hankel/CauchyCellPhaseL1.phaseAverageL1_contraction D5/S3/Quantum/Analysis/Hankel/CauchyCellScaleMixture.modulatedPhaseSample_exponential_integrable D5/S3/Quantum/Analysis/Hankel/CauchyCellScaleMixture.equalCellCircleField_scale_mixture D5/S3/Quantum/Analysis/Hankel/CauchyCellWidthStrict.incoming_exponential_strict D5/S3/Quantum/Analysis/Hankel/CauchyCellWidthModulus.phaseTriangleGap_pos D5/S3/Quantum/Analysis/Hankel/CauchyCellWidthModulus.phaseGap_joint_continuous D5/S3/Quantum/Analysis/Hankel/CauchyCellWidthModulus.profile_drop_bounds D5/S3/Quantum/Analysis/Hankel/CauchyCellWidthModulus.profile_quantitative" title="Strict decrease and slope bounds for the exact equal-cell Cauchy profile"}

Use Lebesgue measure on $H=L^2(0,1)$ and take the inner product linear in the second argument. Write $\mathcal S_1(H)$ for the trace class and $\|\cdot\|_1$ for the full trace norm. Use representatives $\theta\in[0,2\pi)$ and probability measure $d\mu(\theta)=d\theta/(2\pi)$ on $\mathbb T=\mathbb R/(2\pi\mathbb Z)$. For operator fields, write $\|S\|_{L^1}=\int_{\mathbb T}\|S(\theta)\|_1\,d\mu(\theta)$.

Let $P_t$ be the orthogonal projection onto the span of the unit vector $u\mapsto e^{itu}$ and let $M_tf(u)=e^{itu}f(u)$. For $b>0$ take $p_b(t)=b^{-1}e^{-t/b}$ for $t>0$ and $p_b(t)=0$ for $t\le0$. The exact equal-cell profile has the following unit-cell representation.

$$
\begin{aligned}
R_b(\theta)&=2\pi\sum_{j\in\mathbb Z}p_b(\theta+2\pi j)P_{\theta+2\pi j},\\
C_b&=\int_{\mathbb R}p_b(t)P_t\,dt,\\
S_b&=R_b-C_b,\qquad q(b)=\|S_b\|_{L^1}.
\end{aligned}
$$

For $c>0$, averaging against the exponential density $p_c$ defines a bounded real-linear operator $T_c$ of norm at most one on $L^1(\mathbb T;\mathcal S_1(H))$. For any integrable representative $S$, the following Bochner integral represents $T_c S$ at almost every phase.

$$
(T_c S)(\theta)=\int_0^\infty p_c(t)M_t S(\theta-t\bmod 2\pi)M_t^*\,dt .
$$

With the canonical values of the fields above, the integral is defined at every phase. For all $b,c>0$ and every $\theta\in\mathbb T$, including the seam $\theta=0$, we have

$$
\|(T_c S_b)(\theta)\|_1
<\int_0^\infty p_c(t)\|S_b(\theta-t\bmod 2\pi)\|_1\,dt .
$$

Thus the loss $G(b,c)=q(b)-\|T_c S_b\|_{L^1}$ is strictly positive and jointly continuous in $(b,c)$.

For $0<b_1<b_2$, put $\alpha=b_1/b_2$. The exact identity $S_{b_2}=\alpha S_{b_1}+(1-\alpha)T_{b_2}S_{b_1}$ holds at every phase, and

$$
0<\frac{b_2-b_1}{b_2}G(b_1,b_2)
\le q(b_1)-q(b_2)
\le \frac4e\log\frac{b_2}{b_1}.
$$

For each $0<a<B<\infty$, put $m_{a,B}=\min_{(b,c)\in[a,B]^2}G(b,c)>0$. For $a\le b_1<b_2\le B$,

$$
\frac{m_{a,B}}{B}(b_2-b_1)
\le q(b_1)-q(b_2)
\le\frac{4}{ea}(b_2-b_1).
$$

Consequently $q$ is locally absolutely continuous on $(0,\infty)$, with

$$
\frac{m_{a,B}}{B}\le -q'(b)\le\frac{4}{ea}
\qquad\text{a.e. } b\in(a,B).
$$

:::

::: {.proof #pf-ou-cauchy-cell-strict-decrease}
Haar invariance and Bochner integration give the phase-averaging contraction. Equality for the canonical signed field would require one norming contraction for all recurrent balanced-phase samples. Fourier separation rules that out. The signed scale mixture turns the strict loss into a lower bound, and the density variation supplies the upper bound and the local slope estimates.

The full proof is checked by the Lean kernel.
:::


loning gave the written proof of this theorem.

### Unit-Cell Rescaling and the Phase Seam {#sec-ou-cauchy-cell-strict-seam}

In the original cell $L^2(0,b)$, write $e_\xi(x)=e^{i\xi x}$ and use $f\otimes g$ for the operator $h\mapsto f\langle g,h\rangle$. The one-cell compression and exact Bloch symbol are

$$
\begin{aligned}
C_0(b)&=\int_0^\infty e^{-\xi}(e_\xi\otimes e_\xi)\,d\xi,\\
F_b(\theta)&=\frac{2\pi}{b}\sum_{\xi_j>0}e^{-\xi_j}(e_{\xi_j}\otimes e_{\xi_j}),\\
\xi_j&=\frac{\theta+2\pi j}{b},\qquad j\in\mathbb Z .
\end{aligned}
$$

Integrating $e^{-\xi}e^{i\xi(x-y)}$ gives the compression kernel $(1-i(x-y))^{-1}$ relative to $dy$. Each $e_\xi\otimes e_\xi$ has trace and trace norm $b$, so the compression is a trace-class Bochner integral with $\operatorname{Tr}C_0(b)=b$. The original profile is $b^{-1}\int_{\mathbb T}\|F_b(\theta)-C_0(b)\|_1\,d\mu(\theta)$.

The unitary $U_b f(u)=\sqrt b\,f(bu)$ sends $e_\xi\otimes e_\xi$ to $bP_{b\xi}$ by conjugation. Conjugating $F_b$ and dividing by $b$ gives $R_b$. Doing the same for $C_0(b)$ and substituting $t=b\xi$, $d\xi=dt/b$, gives $C_b$. Unitary invariance of the trace norm then gives the stated normalization.

The bound $\|M_s-M_t\|_{\mathrm{op}}\le |s-t|$ follows from $0<u<1$. Together with the trace-class ideal inequality and unitary invariance, it gives joint trace-norm continuity of $(t,A)\mapsto M_t A M_t^*$, and hence continuity of $P_t=M_tP_0M_t^*$. Each alias summand is Borel. On $[0,2\pi)$, the terms with negative indices vanish and each term with $j\ge0$ has trace norm at most $(2\pi/b)e^{-2\pi j/b}$. The series converges uniformly there, and

$$
\sup_\theta\|R_b(\theta)\|_1\le\frac{2\pi/b}{1-e^{-2\pi/b}},
\qquad
\|C_b\|_1=\operatorname{Tr}C_b=1.
$$

The sum is trace-norm continuous on the open arc $(0,2\pi)$ and periodic by reindexing the integer aliases. At the seam $\theta=0$, the zero-frequency term vanishes because $p_b(0)=0$. The same geometric majorant gives the one-sided limits in trace norm. As $\theta\uparrow2\pi$, reindexing $j\ge0$ as $j+1\ge1$ gives the limit $R_b(0)$. As $\theta\downarrow0$, the limit is $R_b(0)+(2\pi/b)P_0$. Taking the series value at the seam gives a periodic Borel field.

The intervals $[2\pi j,2\pi(j+1))$ tile the frequency line. Integrating the series term by term over the phase circle therefore gives $\int_{\mathbb T}R_b\,d\mu=C_b$. The integrals of the summand norms add up to $\int_{\mathbb R}p_b(t)\,dt=1$, so this is an equality of Bochner integrals. It follows that $\int_{\mathbb T}\operatorname{Tr}R_b\,d\mu=1$. Positivity of $R_b$ and $C_b$ then gives $q(b)\le2$.

### Phase and Modulation Averaging {#sec-ou-cauchy-cell-strict-averaging}

The trace class on $H$ is separable, so a field in Bochner $L^1$ has a Borel representative after modification on a phase null set. The integrand of $T_c$ is jointly strongly measurable by measurability of circular subtraction and continuity of unitary conjugation. Since $p_c$ integrates to one, unitary invariance of the trace norm and translation invariance of Haar measure give

$$
\int_{\mathbb T}\int_0^\infty p_c(t)\|S(\theta-t\bmod 2\pi)\|_1\,dt\,d\mu(\theta)
=\|S\|_{L^1}.
$$

Bochner Fubini gives a measurable field of integrals defined almost everywhere, and the triangle inequality proves contraction. Applying the same estimate to the difference of two representatives shows that they give the same $L^1$ element. The canonical fields $R_b,C_b,S_b$ are uniformly bounded, so their integrals exist at every $\theta$. Conjugation and integration preserve positivity. Haar invariance and unitary invariance of the trace preserve the phase-integrated trace.

For positive cell width and any probability measure on the modulation frequency, Lean verifies [Bochner integrability on the product measure](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhaseAveraging.modulatedPhaseSample_integrable), [equality of the integrated sample norm with the original profile](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhaseAveraging.phaseAverage_integral_norm), and [contraction of the phase-averaged trace norm](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhaseAveraging.phaseAverage_norm_le_profile) for the canonical signed field.

For $b_2>b_1>0$ and $r>0$, convolution on the frequency line gives

$$
\begin{aligned}
(p_{b_2}*p_{b_1})(r)
&=\frac{e^{-r/b_2}}{b_1b_2}\int_0^r e^{-s(1/b_1-1/b_2)}\,ds\\
&=\frac{e^{-r/b_2}-e^{-r/b_1}}{b_2-b_1}.
\end{aligned}
$$

Both densities vanish on the nonpositive half-line, so the convolution vanishes for $r\le0$, including $r=0$. Substituting $\alpha=b_1/b_2$ gives the pointwise identity on the whole line

$$
p_{b_2}=\alpha p_{b_1}+(1-\alpha)(p_{b_2}*p_{b_1}).
$$

Fix $\theta\in[0,2\pi)$ and $t>0$. Choose the integer $k$ with $\phi=\theta-t-2\pi k\in[0,2\pi)$. Then

$$
\begin{aligned}
\phi+2\pi j&=\theta+2\pi(j-k)-t,\\
M_tP_{\phi+2\pi j}M_t^*&=P_{\theta+2\pi(j-k)} .
\end{aligned}
$$

As $j$ runs over $\mathbb Z$, so does $j-k$. For fixed $\theta$, the values of $t$ with incoming phase $\phi=0$ form a countable null set. The reindexing holds there as well, since the zero incoming frequency has coefficient $p_b(0)=0$ in both indexings. At $t=0$ the weight $p_c(0)$ is zero. Integrating gives

$$
(T_c R_b)(\theta)
=2\pi\sum_{j\in\mathbb Z}(p_c*p_b)(\theta+2\pi j)P_{\theta+2\pi j}.
$$

The coefficients are nonnegative, so the sum of the trace norms before integration is bounded by $\sup_\phi\|R_b(\phi)\|_1$. This bound is integrable against $p_c(t)\,dt$ and justifies interchanging the sum and integral in trace norm at each target phase. At the target seam $\theta=0$, the zero alias has coefficient $(p_c*p_b)(0)=0$. For the constant field, $M_tP_sM_t^*=P_{t+s}$ and the double integral has trace-norm majorant $p_c(t)p_b(s)$. Bochner Fubini gives

$$
T_c C_b=\int_{\mathbb R}(p_c*p_b)(r)P_r\,dr.
$$

Applying the scalar mixture to the formulas for $R_b$ and $C_b$ and subtracting gives the field identity at every phase.

### The Phase of Equal Trace {#sec-ou-cauchy-cell-strict-crossing}

For $0<\phi<2\pi$, the geometric series gives

$$
\operatorname{Tr}R_b(\phi)=\frac{(2\pi/b)e^{-\phi/b}}{1-e^{-2\pi/b}}.
$$

This function is continuous and strictly decreasing, with phase mean one. Its values on the open arc lie strictly between the endpoint limits, so the left endpoint limit is strictly above one and the right endpoint limit strictly below one. There is a unique $\phi_*\in(0,2\pi)$ with $\operatorname{Tr}S_b(\phi_*)=0$.

Lean verifies the [geometric alias-mass formula](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellMass.aliasMass_eq_geometric), the [explicit crossing equation](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellMass.aliasMass_eq_one_iff), and the [unique interior crossing](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellMass.exists_unique_aliasMass_eq_one).

At that phase both kernels extend continuously to $[0,1]^2$. The alias kernels $e^{i(\phi_*+2\pi j)(u-v)}$ have modulus one and the weights are summable, so the kernel series for $R_b(\phi_*)$ converges uniformly. Integrating gives the kernel $(1-ib(u-v))^{-1}$ for $C_b$. At $(u,v)=(1,0)$ all aliases have phase factor $e^{i\phi_*}$ and their weights sum to one. The two kernel values there are

$$
e^{i\phi_*},\qquad (1-ib)^{-1}.
$$

Lean verifies the [continuous kernel transform](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellMass.integral_density_exp_I) and the [strict modulus inequality at unit lag](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellMass.equalMass_kernel_separation).

Their moduli differ for $b>0$. If the operators were equal, their Hilbert–Schmidt kernels would agree almost everywhere, hence everywhere on the open square by continuity and on the closed square by taking limits. Thus $A_*=S_b(\phi_*)$ is a nonzero self-adjoint trace-class operator of trace zero. Its positive and negative parts $(A_*)_+$ and $(A_*)_-$ both have positive trace.

Lean checks the [signed trace](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellOscillation.trace_equalCellOscillation_eq), [self-adjointness](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellOscillation.equalCellOscillation_selfAdjoint), and [operator nonvanishing](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellEndpointProbe.equalCellOscillation_ne_zero) at every real phase. At the equal-mass phase the signed trace is zero.

For a measurable set $E\subset(0,1)$, let $Q_E$ multiply by $\mathbf 1_E$. Then $\operatorname{Tr}(Q_E P_t)=\langle e^{it\cdot},Q_Ee^{it\cdot}\rangle=|E|$. Applying this identity to the alias sum and the compression integral gives $\operatorname{Tr}(Q_E A_*)=|E|(\operatorname{Tr}R_b(\phi_*)-1)=0$.

Lean also verifies the [localized trace formula](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellLocalizedTrace.localized_trace_equalCellOscillation) for every measurable set.

Let $f_j,g_k$ be orthonormal eigenvectors of the positive and negative parts for their strictly positive eigenvalues $\lambda_j,\nu_k$, respectively. The eigenvalues are summable, so both spectral series converge in trace norm and can be paired with $Q_E$ term by term. By Tonelli, the diagonal densities

$$
\rho_+(u)=\sum_j\lambda_j|f_j(u)|^2,\qquad
\rho_-(u)=\sum_k\nu_k|g_k(u)|^2
$$

are integrable and satisfy $\int_E\rho_\pm=\operatorname{Tr}(Q_E(A_*)_\pm)$. These localized traces agree for every $E$, so $\rho_+=\rho_-$ almost everywhere. Their common integral is positive. Up to a null set, the set where both densities are positive is covered by the countably many intersections $\{|f_j|>0\}\cap\{|g_k|>0\}$. At least one intersection has positive measure. For the corresponding $f=f_j$ and $g=g_k$, Cauchy–Schwarz gives $h=\overline f\,g\in L^1(0,1)$, and the overlap makes $h$ nonzero in that space.

### Strict Loss at Every Target Phase {#sec-ou-cauchy-cell-strict-phase-loss}

Fix $b,c>0$ and any $\theta\in\mathbb T$. Put $A(t)=M_t S_b(\theta-t\bmod 2\pi)M_t^*$ and $X=(T_c S_b)(\theta)$. Both are self-adjoint. Suppose $\|X\|_1=\int_0^\infty p_c(t)\|A(t)\|_1\,dt$. The fixed self-adjoint contraction $D=\operatorname{sign}(X)$, with value zero on $\ker X$, satisfies $\operatorname{Tr}(DX)=\|X\|_1$. For any self-adjoint trace-class $A=A_+-A_-$ we have

$$
\|A\|_1-\operatorname{Tr}(DA)
=\operatorname{Tr}((I-D)A_+)+\operatorname{Tr}((I+D)A_-)\ge0.
$$

By cyclicity of the trace, the terms on the right are the squared Hilbert–Schmidt norms of $(I-D)^{1/2}A_+^{1/2}$ and $(I+D)^{1/2}A_-^{1/2}$, respectively. Equality forces $D=I$ on the closure of the range of $A_+$ and $D=-I$ on the closure of the range of $A_-$. Pair the Bochner integral defining $X$ with $D$. The assumed equality makes the integral of this nonnegative deficit for $A(t)$ against $p_c(t)\,dt$ zero. Since $p_c(t)>0$ for all $t>0$, the deficit vanishes for Lebesgue-almost every $t>0$.

Choose $t_0\in(0,2\pi]$ with $\theta-t_0\equiv\phi_*\pmod{2\pi}$, taking $t_0=2\pi$ when $\theta=\phi_*$. At each $t_n=t_0+2\pi n$ for $n\ge0$, the incoming phase is $\phi_*$. In a neighborhood of $t_n$ within the positive half-line, the incoming phase stays in the open arc $(0,2\pi)$. Continuity of $R_b$ and of unitary conjugation gives trace-norm continuity of $A(t)$ there. The deficit is then continuous there, so its almost-everywhere vanishing implies that it is zero at $t_n$.

At every $t_n$, the equality condition places $M_{t_n}f$ in the $+1$ eigenspace of the same $D$ and $M_{t_n}g$ in its $-1$ eigenspace. These eigenspaces are orthogonal by self-adjointness, so for all $n,m\ge0$,

$$
0=\langle M_{t_n}f,M_{t_m}g\rangle
=\int_0^1 e^{2\pi i(m-n)u}h(u)\,du.
$$

The differences $m-n$ run over all integers, so all Fourier coefficients of $h$ on $\mathbb R/\mathbb Z$ vanish. Each Fejér mean is a finite Fourier sum with those coefficients and is therefore zero. Continuity of translations in $L^1$ and concentration of the normalized Fejér kernels at zero imply convergence of these means to $h$ in $L^1$. Thus $h=0$ almost everywhere, contradicting the positive-measure overlap of $f$ and $g$.

The triangle inequality is therefore strict at each target phase. The scalar loss is measurable by Fubini and measurability of the field norms. Integrating it and using Haar invariance gives $q(b)-\|T_c S_b\|_{L^1}=G(b,c)>0$.

### Quantitative Bounds and the Almost-Everywhere Derivative {#sec-ou-cauchy-cell-strict-bounds}

The exact mixture and the triangle inequality in Bochner $L^1$ give

$$
\begin{aligned}
q(b_2)
&\le \alpha q(b_1)+(1-\alpha)\|T_{b_2}S_{b_1}\|_{L^1}\\
&=q(b_1)-\frac{b_2-b_1}{b_2}G(b_1,b_2).
\end{aligned}
$$

To bound the effect of changes in the densities, tile the frequency line in the alias estimate and integrate the bound for the difference of compressions. Both use $\|P_t\|_1=1$ and together give the first estimate below. The second follows from the triangle inequality under the integral and Haar invariance.

$$
\begin{aligned}
\|S_b-S_{b'}\|_{L^1}
&\le 2\|p_b-p_{b'}\|_{L^1(\mathbb R)},\\
\|(T_c-T_{c'})S\|_{L^1}
&\le \|p_c-p_{c'}\|_{L^1(\mathbb R)}\|S\|_{L^1}.
\end{aligned}
$$

For $t>0$, the density derivative is $\partial_b p_b(t)=b^{-2}e^{-t/b}(t/b-1)$. It is zero for $t\le0$. On each compact parameter interval $[a,B]\subset(0,\infty)$, its absolute value for $t>0$ is bounded by $a^{-2}e^{-t/B}(1+t/a)$. This integrable majorant permits differentiation in $L^1(\mathbb R)$ by dominated convergence of the local difference quotients. Substituting $x=t/b$ gives

$$
\|\partial_b p_b\|_{L^1(\mathbb R)}
=\frac1b\int_0^\infty e^{-x}|x-1|\,dx=\frac{2}{eb}.
$$

Split at $x=1$ and integrate the derivatives of $xe^{-x}$ and $-xe^{-x}$, respectively, to get $1/e$ from each interval. The scalar fundamental theorem of calculus and Tonelli give $\|p_{b_2}-p_{b_1}\|_{L^1(\mathbb R)}\le(2/e)\log(b_2/b_1)$. The reverse triangle inequality and the first density estimate give the logarithmic upper bound for $q(b_1)-q(b_2)$.

Lean verifies the [phase-averaged field bound](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhase.circleField_density_dist_le), the [logarithmic density bound](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellDensityVariation.density_L1_scale_bound), and the phase mean's [ordered](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhase.profile_log_dist_le) and [symmetric](lean:D5/S3/Quantum/Analysis/Hankel/CauchyCellPhase.profile_log_dist_le_abs) logarithmic bounds.

Contraction and the reverse triangle inequality give

$$
|G(b,c)-G(b',c')|
\le 2\|S_b-S_{b'}\|_{L^1}
+q(b')\|p_c-p_{c'}\|_{L^1(\mathbb R)}.
$$

By the density estimates and $q(b')\le2$, the right side tends to zero as $(b',c')\to(b,c)$. Thus $G$ is jointly continuous and attains a strictly positive minimum $m_{a,B}$ on $[a,B]^2$. Using $b_2\le B$ in the lower bound and $\log(b_2/b_1)=\int_{b_1}^{b_2}db/b\le(b_2-b_1)/a$ in the upper bound gives the two linear bounds.

The upper bound makes $q$ Lipschitz on each such interval, hence absolutely continuous there and differentiable almost everywhere in its interior. Taking limits in the two finite-difference bounds at differentiability points proves the asserted bounds on $-q'$.


## Higher-Order Terms at the Small-Product Endpoint {#sec-ou-cauchy-small-product-cubic}

In the phase coordinate $y=\theta/b$, the scalar weight of the first alias falls to $1$ at $y=L=\log(2\pi/b)$. Away from the crossing, the overlap correction in the rank-one comparison contains the reciprocal of the weight gap. Near the crossing, the exact square root cuts off this growth on a scale of order $bL$. The bulk and both sides of the crossing contribute to the cubic term. The logarithmic integral on the two sides also produces a $\log L$ term. See the [preceding chapter’s small-product proof](appendix-h-cauchy-crossover.md#pf-ou-cauchy-small-product-expansion).

Use the same cutoff-first, full-weight, single-carrier order-two Cauchy model. At fixed $A$ and window center, first remove the Gaussian cutoff and then remove the carrier. Write $H=\log A$ and take the ordinary cell count $n$ to be $\lfloor(H-\log 2)/\ell\rfloor$ or $\lfloor H/\ell\rfloor$. Keep the forward Fourier phase $e^{-i\xi v}$, the phase probability measure $d\mu=d\theta/(2\pi)$, and the unit-cell trace normalization $q(b)=\int_0^{2\pi}\|R_b(\theta)-C_b\|_1\,d\mu$. The inner product is linear in its second argument, the full trace norm is $\|Z\|_1=\operatorname{Tr}|Z|$, and the half trace norm is $\tfrac12\|Z\|_1$. All logarithms are natural. See the [model and notation at the small-product endpoint](appendix-h-cauchy-crossover.md#sec-ou-cauchy-small-product-expansion).

::: {.theorem #thm-ou-cauchy-small-product-cubic title="Cubic logarithmic terms at the Cauchy small-product endpoint" status="written-proof" proof="pf-ou-cauchy-small-product-cubic" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H, Higher-Order Terms at the Small-Product Endpoint and its proof" request="https://github.com/the-omega-institute/trureturing-requests/issues/2000"}

Let $L=\log(2\pi/b)$. As $b\downarrow0$, the cell deficit satisfies

$$
\begin{aligned}
2-q(b)
&=\frac b\pi(L+1)-\frac{7b^3L^3}{36\pi}
  +\frac{b^3L^2\log L}{6\pi}+O(b^3L^2).
\end{aligned}
$$

For each fixed $c>0$, first take the crossover limit along $A\to\infty$, $\ell\to0$, and $A\ell\to c$. The two floors may alternate arbitrarily along the sequence. Let $Q(c)$ be the limiting reference disturbance and $\Phi(c)$ the limiting full trace-norm contrast disturbance scaled by $A/H$. Then let $c\downarrow0$ and set $L_c=\log(8\pi/c)$. The endpoint deficits for the reference profile and the full and half trace-norm contrast profiles are

$$
\begin{aligned}
2-Q(c)
&=\frac{c}{8\pi}\left(L_c+\frac32\right)
  -\frac{7c^3L_c^3}{9216\pi}
  +\frac{c^3L_c^2\log L_c}{1536\pi}+O(c^3L_c^2),\\
\frac8\pi-\Phi(c)
&=\frac{c}{4\pi^2}\left(L_c+\frac32\right)
  -\frac{7c^3L_c^3}{4608\pi^2}
  +\frac{c^3L_c^2\log L_c}{768\pi^2}+O(c^3L_c^2),\\
\frac4\pi-\frac{\Phi(c)}2
&=\frac{c}{8\pi^2}\left(L_c+\frac32\right)
  -\frac{7c^3L_c^3}{9216\pi^2}
  +\frac{c^3L_c^2\log L_c}{1536\pi^2}+O(c^3L_c^2).
\end{aligned}
$$

:::

::: {.proof #pf-ou-cauchy-small-product-cubic}
The proof is due to loning.

### The Exact First-Alias Correction {#sec-ou-cauchy-small-product-cubic-reduction}

Keep $M=2\pi/b$, $y=\theta/b$, $t=Me^{-y}$, and $z=y-L$, so $t=e^{-z}$ and $d\mu=b\,dy/(2\pi)$. For positive trace-class operators, use $\mathcal G(U,V)=\operatorname{Tr}U+\operatorname{Tr}V-\|U-V\|_1$. Since $\int\operatorname{Tr}R_b\,d\mu=\operatorname{Tr}C_b=1$, the deficit $2-q(b)$ is $\int \mathcal G(R_b,C_b)\,d\mu$. Keeping only the first alias $tP_\theta$ costs at most $2e^{-M}$ in the integral. Replacing $C_b$ by the projection $P_b$ at the mean frequency then costs at most $2\min(b^2,t)$ at each phase, which integrates to $O(b^3L)$. Both bounds follow from the [preceding chapter’s alias and mean-frequency estimates](appendix-h-cauchy-crossover.md#sec-ou-cauchy-small-product-aliases).

Write $f_\alpha(u)=e^{i\alpha u}$ for the unit vector defining the unit-cell projection $P_\alpha$ and let $\delta=(1-|\langle f_b,f_\theta\rangle|^2)^{1/2}$. The preceding rank-one formula gives $\mathcal G(tP_\theta,P_b)=2\min(t,1)-E$, where $E=\sqrt{(t-1)^2+4t\delta^2}-|t-1|$, with $\delta\le b|y-1|$ and $0\le E\le2\sqrt t\,\delta$. The scalar term integrates to $(b/\pi)(L+1)-2e^{-M}$. The single point at the phase seam carries zero mass. See the [rank-one comparison at the crossing](appendix-h-cauchy-crossover.md#sec-ou-cauchy-small-product-crossing).

Keeping the exact correction gives

$$
2-q(b)=\frac b\pi(L+1)-\frac b{2\pi}\int_0^M E\,dy+O(b^3L).
$$

Set $\beta=\theta-b=b(y-1)$. Direct integration gives $\langle f_b,f_\theta\rangle=e^{i\beta/2}\operatorname{sinc}(\beta/2)$, with $\operatorname{sinc}(x)=\sin(x)/x$ extended by $1$ at zero. Writing the squared overlap as a cosine integral over the unit square gives

$$
\begin{aligned}
\delta^2
 &=\int_0^1\int_0^1[1-\cos(\beta(u-v))]\,du\,dv\\
 &=\frac{\beta^2}{12}+R(\beta),\qquad
 |R(\beta)|\le\frac{|\beta|^4}{360}.
\end{aligned}
$$

Indeed, the quadratic Taylor remainder for $1-\cos x$ is bounded by $|x|^4/24$, and the second and fourth moments of $|u-v|$ on the square are $1/6$ and $1/15$. The second derivative of $\sqrt{1+x}$ lies between $-1/4$ and $0$ for $x\ge0$. For $t\ne1$, Taylor’s formula at zero with $x=4t\delta^2/(t-1)^2$ therefore gives the quadratic approximation with its error bound

$$
0\le \frac{2t\delta^2}{|t-1|}-E
\le\frac{2t^2\delta^4}{|t-1|^3}.
$$

### The Bulk and the Crossing {#sec-ou-cauchy-small-product-cubic-crossing}

Put $r=bL$. For sufficiently small $b$, we have $L>2$, $r<1$, and $L+1<M$. All error constants below are absolute. In the bulk $0\le y\le L-1$, we have $t\ge e$, so $t/(t-1)=1+O(e^{y-L})$ and $t^2/(t-1)^3=O(e^{y-L})$. Here $\delta\le r$ and $\int_0^{L-1}e^{y-L}\,dy\le1$. The integrated error of the quadratic approximation is $O(r^4)$, and replacing $t/(t-1)$ by $1$ costs $O(r^2)$. The integrated overlap remainder is $O(b^4L^5)=O(r^2)$ since $b=2\pi e^{-L}$. Thus

$$
\int_0^{L-1}E\,dy
=\frac{b^2}{6}\int_0^{L-1}(y-1)^2\,dy+O(r^2)
=\frac{b^2L^3}{18}+O(r^2).
$$

In the inner interval $|z|<r$, the weight $t$ is bounded and $\delta=O(r)$. The bound $E\le2\sqrt t\,\delta$ gives $E=O(r)$, including at $t=1$. The interval has length $2r$, so its contribution is $O(r^2)$.

On the left flank $-1\le z\le-r$ and on the right flank $r\le z\le1$, Taylor expansion of the exponential and $|e^z-1|\ge e^{-1}|z|$ give the first estimate below. The second follows from $y-1=L+z-1$ and the overlap expansion.

$$
\begin{aligned}
\frac{t}{|t-1|}
 &=\frac1{|e^z-1|}=\frac1{|z|}+O(1),\\
\delta^2
 &=\frac{r^2}{12}+O(r^2/L+r^4).
\end{aligned}
$$

Here $t$ is bounded and the mean-value theorem gives $|t-1|\ge e^{-1}|z|$. The integrated quadratic approximation error on each flank is $O(r^4\int_r^1 s^{-3}\,ds)=O(r^2)$. Replacing the weight ratio by $1/|z|$ in the main term costs $O(r^2)$ in the integral. Replacing $\delta^2$ by $r^2/12$ then costs $O((r^2/L+r^4)\log(1/r))=O(r^2)$ per flank, since $\log(1/r)=L-\log L-\log(2\pi)$ and $r^2L\to0$. Each flank therefore contributes $(r^2/6)\log(1/r)+O(r^2)$, for a total of $(r^2/3)\log(1/r)+O(r^2)$.

In the upper tail $L+1\le y\le M$, use $1-t\ge1-e^{-1}$, $\delta\le b|y-1|$, and the quadratic upper bound to obtain

$$
\int_{L+1}^{M}E\,dy
 \le C b^2\int_1^\infty e^{-z}(L+z-1)^2\,dz=O(r^2).
$$

The zeroth and second exponential moments are finite, which gives the bound over the entire tail. Summing over the intervals gives

$$
\begin{aligned}
\int_0^M E\,dy
 &=\frac{b^2L^3}{18}+\frac{b^2L^2}{3}\log(1/r)+O(b^2L^2)\\
 &=\frac{7b^2L^3}{18}-\frac{b^2L^2}{3}\log L+O(b^2L^2).
\end{aligned}
$$

The cell deficit multiplies this integral by $-b/(2\pi)$. This gives the two cubic coefficients and the $O(b^3L^2)$ remainder, which also absorbs the inherited $O(b^3L)$ error.

### Averaging over Physical Distance {#sec-ou-cauchy-small-product-cubic-average}

In the crossover limit at fixed positive $c$, $\Delta_\sigma\to Q(c)$ and $(A/H)\Delta_D\to\Phi(c)=(2/\pi)(2+Q(c))$. At distance $d=1-|v|$ from the adjacent window endpoint, an ordinary cell has width $(A/4)(1-e^{-\ell})d$ in the coordinate $Av/4$. This tends to $cd/4$. The trace density $2/A$ in that coordinate gives $dd/2$ on each half-window, for a combined measure $dd$. Hence $2-Q(c)=\int_0^1[2-q(cd/4)]\,dd$. This uses [@thm-ou-order-two-cauchy-crossover] and the [preceding chapter’s distance normalization](appendix-h-cauchy-crossover.md#sec-ou-cauchy-small-product-physical-cells).

For $0<d\le1$, substitute $b=cd/4$ and write $w=\log(1/d)$, so $L=L_c+w$. For small enough $c$, a single constant bounds the cell remainder throughout the distance interval. Divided by $c^3L_c^2$, that remainder is bounded by $C d^3(1+w)^2$. For $L_c\ge1$, the binomial formula gives $|(L_c+w)^3-L_c^3|\le C L_c^2(w+w^2+w^3)$. For $F(x)=x^2\log x$ and $x\ge1$ we have $0\le F'(x)\le3x^2$, so $|F(L_c+w)-F(L_c)|\le3L_c^2w(1+w)^2$. With the factor $b^3=c^3d^3/64$, both replacement errors integrate to $O(c^3L_c^2)$ because $d^3\,dd$ becomes $e^{-4w}\,dw$ after the substitution and reversal of limits. Since $\int_0^1 d^3\,dd=1/4$, averaging multiplies each cubic cell coefficient by $1/256$.

The moments $\int_0^1 d\,dd=1/2$ and $\int_0^1 d\log(1/d)\,dd=1/4$ give the exact leading integral

$$
\frac{c}{4\pi}\int_0^1 d\left(L_c+1+\log\frac1d\right)\,dd
=\frac{c}{8\pi}\left(L_c+\frac32\right).
$$

This gives the expansion of $2-Q(c)$. The identity $8/\pi-\Phi(c)=(2/\pi)(2-Q(c))$ gives the full trace-norm contrast deficit. Multiplying its entire expansion by $1/2$ gives the half trace-norm contrast deficit. Both expansions take $c\downarrow0$ after the crossover limit at each fixed $c>0$.
:::
