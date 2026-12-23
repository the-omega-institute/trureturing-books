# Kernels for the Truncated Explicit Formula: Optimal Constants for Narrow Kernels and Order $N\log N$ for Wide Kernels {#sec-appm-explicit-truncation-kernels}

[Two remarks in §22.4](ch22-s04-critical-line-and-rh.md#rem-ch22-higher-order-bspline-certificate) use the frozen integrated explicit formula to decide, from the first $K$ zeros, whether each integer in $[2,N]$ is a prime power. The B-spline certificate there needs $K\sim\frac{e}{4\pi}N\log^2N$ zeros on the RH track. [@prob-ch22-truncated-explicit-remainder-resolution] asks how far this count can be lowered. This page gives three answers:

1. If the support of the kernel stays inside $[n-1,n+1]$, the leading constant drops from $\frac{e}{4\pi}$ to $\frac{1}{4\pi}$, and within the class of certificates described below it cannot be smaller.
2. If the support is widened and the neighbours are excluded by zeros of the kernel at the other integers, the order drops to $N\log N$ with leading constant $\frac12$.
3. On $[2,100]$ the thresholds drop from $1305$ (RH track) and $1920$ (unconditional track) to $199$ and $213$.

Everything on this page is a **manual derivation checked in interval arithmetic (`NUM`, not formalized in this book)**. The analytic starting point is that of the remarks in §22.4: the frozen [`U`](lean:D5/S3/Arith/Robin/CompleteMertensPeak.U), [`actual_integrated_explicit_formula`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula), [`actual_complex_pairWeight_hasSum`](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_complex_pairWeight_hasSum) and [`actual_height_gt_ten`](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_height_gt_ten); the RH track also uses [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis). The notation follows that remark: $\log$ is the natural logarithm, $R(T)$ is the remaining spectral mass of the zeros above height $T$, $C(T)=\sqrt{1+T^{-2}}$, and the half gap is $h_0=\frac12\log2$. The asymptotic statements use $R(T)\sim\frac{\log T}{\pi T}$ and the zero-counting formula from item 4 of the remark in §22.4; these come from the literature cited there and are not formalized in this book.

## The smooth explicit formula {#sec-appm-explicit-smooth-formula}

Let $\varphi$ be continuously differentiable with $\varphi'$ absolutely continuous and $\varphi''$ integrable, and let its support be a compact subset of $(1,\infty)$. Then

$$
\sum_{m}\frac{\Lambda(m)}{m}\varphi(m)=\int\Bigl(\frac1x-\frac{1}{x^2(x^2-1)}\Bigr)\varphi(x)\,dx-\sum_\rho Z(\rho),\qquad Z(\rho):=\int x^{\rho-2}\varphi(x)\,dx ,
$$

where the sum on the right runs over all nontrivial zeros with multiplicity. The derivation is as follows. By the definition of [`U`](lean:D5/S3/Arith/Robin/CompleteMertensPeak.U), $\sum_m\frac{\Lambda(m)}{m}(x-m)_+=U(x)+x\log x-(1+\gamma)x$. Multiply both sides by $\varphi''$ and integrate. On the left, two integrations by parts give $\int(x-m)_+\varphi''(x)\,dx=\varphi(m)$. On the right, insert the frozen integrated explicit formula $U(x)=\sum_\rho\frac{x^\rho}{\rho(1-\rho)}+\log(2\pi)-T(x)$: linear functions and constants integrate to zero against $\varphi''$, $\int x\log x\,\varphi''=\int\varphi/x$, $T''(x)=\sum_{m\ge1}x^{-2m-2}=\frac{1}{x^2(x^2-1)}$, and $\int x^\rho\varphi''=\rho(\rho-1)\int x^{\rho-2}\varphi$. The series over zeros may be interchanged with the integral because $\sum_\rho\lvert\rho(1-\rho)\rvert^{-1}$ converges and $\lvert x^\rho\rvert\le x$ is bounded on the support.

If $\varphi$ vanishes at every prime power in its support other than $n$, only $\frac{\Lambda(n)}{n}\varphi(n)$ remains on the left. The central difference of order $2q$ in §22.4 is a special case: the Peano kernel of the difference is the central B-spline $M_{2q}$, which corresponds to $\varphi(x)=c_q^{-1}M_{2q}\bigl(\frac{x-n}{\eta}\bigr)$.

**Truncation and certificates.** Suppose the zeros with the first $K$ positive ordinates $\gamma_1<\dots<\gamma_K$ are simple, lie on the critical line, and exhaust $0<\operatorname{Im}\rho\le\gamma_K$. Put $T=\gamma_K$ and define the truncated reconstruction $\Lambda_K(n):=\frac{n}{\varphi(n)}\bigl[\int(\frac1x-\frac{1}{x^2(x^2-1)})\varphi-\sum_{\lvert\gamma\rvert\le T}Z(\rho)\bigr]$. The error is the contribution of the discarded zeros. The inequality $\sum\lvert Z\rvert\le\sup\bigl(\lvert\rho(1-\rho)\rvert\lvert Z\rvert\bigr)\cdot\sum\lvert\rho(1-\rho)\rvert^{-1}$ applied to them gives two bounds:

$$
\lvert\Lambda(n)-\Lambda_K(n)\rvert\le\frac{n}{\lvert\varphi(n)\rvert}\,\mathsf S(T)\,R(T),\qquad \mathsf S(T):=\sup_{\gamma\ge T}\bigl(\tfrac14+\gamma^2\bigr)\bigl\lvert Z(\tfrac12+i\gamma)\bigr\rvert
$$

is the bound on the RH track; the unconditional track replaces $\mathsf S(T)$ by $\mathsf S_U(T):=\sup_{\gamma\ge T,\,0<\beta<1}(\gamma^2+\tfrac34)\lvert Z(\beta+i\gamma)\rvert$ and multiplies by $C(T)$. This uses $\lvert\rho(1-\rho)\rvert\le\gamma^2+\frac34$ and the inequality $\lvert\rho(1-\rho)\rvert^{-1}<C(T)\operatorname{Re}\bigl((\rho(1-\rho))^{-1}\bigr)$ from the remark in §22.4. The supremum runs over all real $\gamma\ge T$, because the certificate does not know where the higher zeros are. Bounds of this form are called supremum-times-mass certificates below.

## Narrow kernels: support inside $[n-1,n+1]$ {#sec-appm-explicit-narrow-kernels}

**The whole difference.** Item 2 of the remark in §22.4 takes absolute values at each difference node before summing, and so does not see the oscillation of $x^{i\gamma}$ across the support. To keep the cancellation, place the B-spline on the logarithmic scale: take $\varphi(x)=x^{1/2}W\bigl(\frac{\log x-c}{d}\bigr)$ with $W(u)=M_{2q}(qu)$, $c=\frac12\log(n^2-1)$ and $d=\frac12\log\frac{n+1}{n-1}$, whose support is exactly $[n-1,n+1]$. With $\widehat W(z)=\int W(u)e^{izu}\,du$ one has $Z(\beta+i\gamma)=d\,e^{(\beta-\frac12+i\gamma)c}\,\widehat W\bigl((\gamma-i(\beta-\tfrac12))d\bigr)$ and $\widehat W(z)=\frac1q\bigl(\frac{\sin(z/2q)}{z/2q}\bigr)^{2q}$. Taking absolute values term by term amounts to replacing $\lvert\sin\theta\rvert^{2q}$ by $1$. Write $m(\Theta)=\sup_{\theta\ge\Theta}\lvert\sin\theta/\theta\rvert$ and $F(\Theta)=-\log m(\Theta)/\Theta$. With $\Theta=\frac{Td}{2q}$ the exponential factor of the certificate is $m(\Theta)^{2q}=e^{-F(\Theta)Td}$. The supremum $F^\ast\approx0.5979$ of $F$ is attained at $\Theta^\ast\approx2.55$ (numerical scan), where $\sin\Theta/\Theta$ has fallen to the height of the first side lobe. Hence $T=\bigl(\frac{1}{2F^\ast}+o(1)\bigr)N\log N$ suffices, the number of zeros is $\bigl(\frac{1}{4\pi F^\ast}+o(1)\bigr)N\log^2N$ with $\frac{1}{4\pi F^\ast}\approx0.133$, and the unconditional track has $\frac{1}{2\pi F^\ast}\approx0.266$. Conversely, on the RH track every certificate of this family is at least $3n^{1/2}d^{-1}R(T)e^{-F^\ast Td}$ for every $q\ge1$ and every $T>0$. Since $W\le1$, the certificate is at least $n^{1/2}d\,R(T)\sup_{\gamma\ge T}\gamma^2\lvert\widehat W(\gamma d)\rvert$. If $q<(Td)^2/12$, take the maximum point of $\lvert\sin\theta/\theta\rvert$ on $[\Theta,\infty)$; the supremum is then at least $T^2q^{-1}e^{-F(\Theta)Td}\ge12d^{-2}e^{-F^\ast Td}$. If $q\ge(Td)^2/12$, take $\theta=\sqrt{3/q}\ge\Theta$; from $\sin\theta/\theta\ge1-\theta^2/6$ one gets $\lvert\sin\theta/\theta\rvert^{2q}\ge\frac14$, and the supremum is at least $3d^{-2}$. For this lower bound to fall below $h_0$ at the node $N$ one needs $T\ge\bigl(\frac{1}{2F^\ast}-o(1)\bigr)N\log N$. On the unconditional track the certificate is at least $(n^2-1)^{1/4}$ times the RH lower bound, which gives $\frac{1}{F^\ast}$. So with B-spline kernels these two constants cannot be lowered. The equally spaced difference operator of §22.4 gives the same thresholds on the finite intervals below; that its asymptotic rate is the same has been checked only to leading order: for $\gamma\asymp N\log N$ and $q\asymp\log N$ the phases at the two kinds of nodes differ by $O(\log N/N)$.

**The Kaiser–Bessel window.** Stay on the logarithmic scale and replace the window by $W_\alpha(u)=(1-u^2)\,I_2\bigl(\alpha\sqrt{1-u^2}\bigr)/I_2(\alpha)$ for $\lvert u\rvert\le1$, where $I_2$ is the modified Bessel function. It vanishes to second order at the endpoints, so the regularity conditions above hold. Its transform is elementary:

$$
\widehat W_\alpha(z)=\frac{2\alpha^2}{I_2(\alpha)}\,\mathcal G(\alpha^2-z^2),\qquad \mathcal G(s)=\frac{(1+3/s)\sinh\sqrt s-3\cosh\sqrt s/\sqrt s}{s\sqrt s}=\sum_{k\ge0}\frac{(s/2)^k}{k!\,(2k+5)!!}.
$$

Proof: write the points of the unit sphere in $\mathbb R^7$ as $(u,\sqrt{1-u^2}\,\omega)$ with $\omega\in S^5$; the surface measure is $(1-u^2)^2\,du\,d\omega$. Integrating over $\omega$ gives $I_2$ and a factor $(1-u^2)^{-1}$, and integrating over the whole sphere gives $I_{5/2}$, which is elementary. For real $\xi>\alpha$ put $y=\sqrt{\xi^2-\alpha^2}$; then $\lvert\widehat W_\alpha(\xi)\rvert\le\frac{2\alpha^2}{I_2(\alpha)}\min\bigl(\frac{1}{15},\frac{1+3/y+3/y^2}{y^3}\bigr)$. The amplitude $\frac{2\alpha^2}{I_2(\alpha)}$ is of size $\alpha^{5/2}e^{-\alpha}$, so with $\alpha=Td-y_0$ ($y_0$ fixed) the whole range $\gamma\ge T$ is pushed below $e^{-Td}$, whereas a B-spline reaches only $e^{-F^\ast Td}$. On the RH track the certificate is at most $C\,N^{1/2}(\log N)^{9/2}e^{-Td}$, so $T=(\frac12+o(1))N\log N$ and $K=(\frac{1}{4\pi}+o(1))N\log^2N$ suffice; on the unconditional track the prefactor carries another $N^{1/2}$, which gives $\frac{1}{2\pi}$.

**These two constants are optimal for narrow kernels.** Let $\varphi$ satisfy the regularity conditions above and have support in $[A,B]\subset(1,\infty)$; put $d:=\frac12\log(B/A)$ and let $n\in[A,B]$ with $\varphi(n)\ne0$. Then for every $T>0$,

$$
\mathsf S(T)\ge\frac{2\pi\,n^{-1/2}\lvert\varphi(n)\rvert}{D_d(T)},\qquad \mathsf S_U(T)\ge\frac{2\pi\,\lvert\varphi(n)\rvert}{D_d(T)},\qquad D_d(T):=\frac{e^{dT}\sqrt{2\pi T/d}}{\frac14+T^2}+\frac2T .
$$

The proof has two steps. The first is a lemma of Phragmén–Lindelöf type: if an entire function $H$ satisfies $\lvert H(z)\rvert\le M_1e^{d\lvert\operatorname{Im}z\rvert}$ and $\lvert H(x)\rvert\le m$ for real $\lvert x\rvert\ge T$, then $\lvert H(x)\rvert\le m\,e^{d\sqrt{T^2-x^2}}$ for $\lvert x\rvert<T$. Put $\Omega=\mathbb C\setminus\bigl((-\infty,-T]\cup[T,\infty)\bigr)$ and $h=\operatorname{Re}\sqrt{T^2-z^2}$ (principal branch). The function $h$ is harmonic and non-negative on $\Omega$, and $h\ge\lvert\operatorname{Im}z\rvert$: with $z=x+iy$ and $a=T^2-x^2$ one has $h^2=\frac12\bigl[(a+y^2)+\sqrt{(a+y^2)^2+4x^2y^2}\bigr]$, and $h^2\ge y^2$ reduces to $4y^2T^2\ge0$. So $u=\log\lvert H\rvert-dh-\log m$ is subharmonic on $\Omega$, bounded above by $\log(M_1/m)$, and has upper limit at most $0$ on the two rays. Now take $\zeta=\sqrt{(T+z)/(T-z)}$ (principal branch, mapping $\Omega$ onto the right half-plane) and $w=\log\bigl((1+\sqrt2)^2\lvert\zeta+1\rvert^2\lvert T-z\rvert/(2T)\bigr)$. Because $\zeta^2+1=\frac{2T}{T-z}$ and $\lvert\zeta\pm i\rvert\le(1+\sqrt2)\lvert\zeta+1\rvert$, the function $w$ is harmonic and non-negative on $\Omega$ and tends to $+\infty$ as $z\to\infty$. For each $\varepsilon>0$, $u-\varepsilon w$ tends to $-\infty$ at infinity, so $u\le\varepsilon w$ by the maximum principle; letting $\varepsilon\to0$ gives $u\le0$, which on $(-T,T)$ is the lemma. Second step: $\psi(v)=e^{-v/2}\varphi(e^v)$ has support of length $2d$ with midpoint $c$, and $\widehat\psi(\gamma)=\int\psi(v)e^{i\gamma v}\,dv=Z(\frac12+i\gamma)$. Apply the lemma to $H(z)=e^{-izc}\widehat\psi(z)$ with $m=\mathsf S(T)/(\frac14+T^2)$ and use $\sqrt{T^2-x^2}\le T-\frac{x^2}{2T}$ to get $\int_{-T}^{T}\lvert\widehat\psi\rvert\le\frac{\mathsf S(T)}{\frac14+T^2}e^{dT}\sqrt{2\pi T/d}$; the other part is $\int_{\lvert x\rvert\ge T}\lvert\widehat\psi\rvert\le2\mathsf S(T)/T$. Fourier inversion gives $2\pi\lvert\psi(\log n)\rvert\le\int\lvert\widehat\psi\rvert$, and $\psi(\log n)=n^{-1/2}\varphi(n)$. On the unconditional track repeat the argument for $\psi_\beta(v)=e^{(\beta-1)v}\varphi(e^v)$ and let $\beta\to1$.

For support inside $[n-1,n+1]$ one has $d\sim\frac1n$. At the node $N$, every supremum-times-mass certificate on the RH track is at least $2\pi\sqrt N\,R(T)/D_d(T)=(1+o(1))\sqrt{2/\pi}\,\sqrt T\log T\,e^{-T/N}$; for this to be below $h_0$ one needs $T\ge(\frac12-o(1))N\log N$, that is, $K\ge(\frac{1}{4\pi}-o(1))N\log^2N$. The unconditional track gives $\frac{1}{2\pi}$ in the same way. The Kaiser–Bessel window attains both constants. This lower bound does not cover certificates that use the positions of higher zeros.

## Wide kernels: zeros at the other integers {#sec-appm-explicit-wide-kernel}

A narrow kernel sees one unit on either side of the node, and to tell $n$ from $n\pm1$ its frequencies must reach $N\log N$. The smooth explicit formula only requires the kernel to vanish at the other prime powers, so the kernel may look further and vanish at the other integers. Near $x\approx n$ the local frequency of a zero $\gamma$ is $\gamma/n$, and a kernel that vanishes at all integers except $n$ has its spectrum concentrated near $\pi$, so the height needed is of order $\pi N$.

**The kernel and its tail bound.** For a node $n\ge2$ choose a parameter $\sigma>0$ and breakpoints $1<a<n_l<n<n_r<b$, and put

$$
Q(z)=\Bigl(\frac zn\Bigr)^2e^{-(z-n)^2/(2\sigma^2)}\,\frac{\sin\pi(z-n)}{\pi(z-n)},\qquad \varphi=\chi Q ,
$$

where $\chi$ equals $1$ on $[n_l,n_r]$ and $0$ outside $(a,b)$, and on the two transition intervals is a translated and rescaled copy of the quintic $10u^3-15u^4+6u^5$, so that it is twice continuously differentiable. Then $\varphi(n)=1$ and $\varphi$ vanishes at every other integer. For a zero $\rho=\beta+i\gamma$ with $\gamma>0$ and any $0<\theta<\pi/4$,

$$
\lvert\rho(1-\rho)\rvert\,\lvert Z(\rho)\rvert\le W(\gamma)\,e^{-\gamma\theta}A(\theta)+\varepsilon_E,\qquad A(\theta)=\frac{e^{E_{\max}}\,r_0^{\,b}}{n^2}\min\Bigl(1,\frac{1}{\pi n\sin\theta}\Bigr)\Bigl(\sqrt{\pi/\alpha}+\frac{1}{\alpha r_0}\Bigr),
$$

with $\alpha=\frac{\cos2\theta}{2\sigma^2}$, $r_0=\frac{n\cos\theta+\pi\sigma^2\sin\theta}{\cos2\theta}$, $E_{\max}=\alpha r_0^2-\frac{n^2}{2\sigma^2}$ and $\varepsilon_E=\int_0^\infty w(x)\,\lvert((1-\chi)Q)''(x)\rvert\,dx$. The RH track takes $W=\frac14+\gamma^2$, $r_0^{\,b}=r_0^{1/2}$ and $w=x^{1/2}$; the unconditional track takes $W=\gamma^2+\frac34$, $r_0^{\,b}=\max(1,r_0)$ and $w=\max(1,x)$.

Proof. On $(0,\infty)$ one has $\varphi=Q-(1-\chi)Q$, so $Z=M-E$ with $M=\int_0^\infty x^{\rho-2}Q$ and $E=\int_0^\infty x^{\rho-2}(1-\chi)Q$. Since $Q=O(x^3)$ as $x\to0$, both integrals converge absolutely. Two integrations by parts in $E$, with vanishing boundary terms, give $\rho(\rho-1)E=\int_0^\infty x^\rho((1-\chi)Q)''$, hence $\lvert\rho(1-\rho)\rvert\lvert E\rvert\le\varepsilon_E$. For $M$, the integrand is analytic in the sector $0\le\arg z\le\theta$, and on large arcs the Gaussian factor dominates $\lvert\sin\pi(z-n)\rvert\le e^{\pi\lvert z\rvert}$, so the path of integration can be turned to the ray $z=re^{i\theta}$. On this ray $\lvert z^{\rho-2}(z/n)^2\rvert=r^\beta e^{-\gamma\theta}/n^2$, and the modulus of the Gaussian factor is $\exp\bigl(-(r^2\cos2\theta-2nr\cos\theta+n^2)/(2\sigma^2)\bigr)$. Put $w_0=re^{i\theta}-n$: from $\frac{\sin\pi w_0}{\pi w_0}=\int_0^1\cos(\pi tw_0)\,dt$ and $\lvert w_0\rvert\ge n\sin\theta$, the modulus of the last factor is at most $e^{\pi r\sin\theta}\min\bigl(1,\frac{1}{\pi n\sin\theta}\bigr)$. The exponents combine to $-\alpha(r-r_0)^2+E_{\max}$. Then $r^\beta\le r_0^\beta(1+\lvert r-r_0\rvert/r_0)$ and $\int_{\mathbb R}(1+\lvert t\rvert/r_0)e^{-\alpha t^2}\,dt=\sqrt{\pi/\alpha}+\frac{1}{\alpha r_0}$ give $\lvert M\rvert\le e^{-\gamma\theta}A(\theta)$. A single rotation of the contour handles the whole nonlinear phase of $x^{i\gamma}$; no linearization of the phase is needed.

**Order and leading constant.** Take $\sigma^2=n/\pi$. Then $r_0=\frac{n}{\cos\theta-\sin\theta}$, $\alpha=\frac{\pi\cos2\theta}{2n}$ and $E_{\max}=\frac{\pi n\tan\theta}{1-\tan\theta}=\pi n(\theta+\theta^2+O(\theta^3))$, and the exponent is $-(\gamma-\pi n)\theta+\pi n\theta^2+O(n\theta^3)$: only the part of the height above $\pi n$ decays. Write $\lambda=\log N$ and

$$
g_N:=\sqrt{2\pi N(\lambda+\log\lambda+c)}\quad\text{(RH track, }c>2\log\tfrac{2}{\sqrt\pi\,h_0}\approx2.361\text{)},\qquad g_N:=\sqrt{4\pi N(\lambda+\tfrac12\log\lambda+c)}\quad\text{(unconditional track, }c>\log\tfrac{\sqrt2}{\sqrt\pi\,h_0}\approx0.834\text{)}.
$$

Then there is an $N_0$ such that for $N\ge N_0$ and $T\ge\pi N+g_N$ the certificate above is below $h_0$ for every $n\in[2,N]$. The number of zeros needed is therefore

$$
K=\tfrac12N\log N-\tfrac12(1+\log2)N+O\bigl(\sqrt N\log^{3/2}N\bigr),
$$

with the same leading term on both tracks. The main term is computed as follows. For nodes $n\ge46\lambda$ take the same $\theta_0=\frac{g_N}{2\pi N}$, start the cutoff at $n\pm2\sigma\sqrt\lambda$ and give the transition width $\sigma$. The prefactor $A(\theta_0)e^{-E_{\max}}$ is $(1+o(1))\frac{\sqrt2}{\pi n^2\theta_0}$, the right endpoint $n=N$ dominates the other nodes, and on the RH track the certificate is at most

$$
(1+o(1))\,\frac{2\sqrt2}{\pi}\cdot\frac{T\log T}{g_N}\,e^{-g_N^2/(4\pi N)}=(1+o(1))\,\frac{2}{\sqrt\pi}\,e^{-c/2},
$$

which is below $h_0$ when $c>2.361$. The unconditional track has an extra factor $\sqrt{r_0}\sim\sqrt N$, which the doubled exponent in $g_N$ absorbs. Nodes $n<46\lambda$ take $\sigma=\frac{n-1}{2(2\sqrt\lambda+1)}$ and $\theta=\frac{1}{10}$ and contribute at most $e^{-\pi N/10+O(\lambda^2)}$. The cutoff term $\varepsilon_E$ carries a factor $e^{-2\lambda}=N^{-2}$. No explicit value of $N_0$ is given here; finite intervals are handled separately by the interval arithmetic below.

## Finite thresholds {#sec-appm-explicit-thresholds}

The table lists numbers of zeros $K$ for which every integer node of $[2,N]$ has a certificate below $h_0$.

| Interval and track | B-spline, termwise (§22.4) | B-spline, whole difference | Kaiser–Bessel window | Lower bound for narrow kernels | Wide kernel |
| :--- | ---: | ---: | ---: | ---: | ---: |
| $[2,10]$, RH | $42$ | $26$ | $18$ | $6$ | $13$ |
| $[2,10]$, unconditional | $60$ | $44$ | $24$ | $11$ | $15$ |
| $[2,100]$, RH | $1305$ | $926$ | $582$ | $321$ | $199$ |
| $[2,100]$, unconditional | $1920$ | $1348$ | $825$ | $512$ | $213$ |
| $[2,1000]$, RH | | | | $7122$ | $2880$ |
| $[2,1000]$, unconditional | | | | $>9000$ | $2954$ |

How to read the table: the second column holds the thresholds of §22.4. The third, fourth and sixth columns hold values of $K$ at which the interval-arithmetic certificate passes; the parameters (spline order, $\alpha$, $\sigma$ and the cutoff width) were chosen from a small range, so these values suffice but are not minima of their classes. The third column uses the equally spaced difference operator of §22.4; the B-spline on the logarithmic scale gives $26$, $43$, $926$ and $1348$. The fifth column is a lower bound: at the node $N$, no supremum-times-mass certificate whose kernel is supported in $[N-1,N+1]$ can pass with fewer zeros than this; on $[2,1000]$ the unconditional track was computed only up to $9000$ zeros, and no such certificate can pass up to there. On $[2,100]$ and $[2,1000]$ the wide kernel lies below this lower bound, so lowering the order requires a wider support. Empty cells were not computed. [Verification program for narrow kernels](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/quantum-geometry/replay/explicit-truncation-narrow-kernel-certificate.py) · [Verification program for the wide kernel and the lower bound](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/quantum-geometry/replay/explicit-truncation-wide-kernel-certificate.py)

[@prob-ch22-truncated-explicit-remainder-resolution] also asks whether $6,8,9,10$ in $[2,10]$ can be separated near $K=10$. The node-by-node thresholds of the wide-kernel certificate are as follows.

| Node $n$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| RH track | $4$ | $4$ | $5$ | $6$ | $7$ | $9$ | $10$ | $12$ | $13$ |
| Unconditional track | $5$ | $5$ | $6$ | $7$ | $9$ | $10$ | $12$ | $13$ | $15$ |

How to read the table: each cell is the number of zeros at which the certificate of that node first falls below $h_0$; the certificate does not increase with $K$, so every larger $K$ passes as well. At $K=10$ the RH track already decides all nodes from $2$ to $8$, among them $6$, which is not a prime power; the nodes $9$ and $10$ need $12$ and $13$ zeros.

The certificate is more cautious than the true error. Direct quadrature with the same family of kernels ($\sigma^2=n/\pi$, cutoff starting at $n\pm4\sigma$, transition width $1.5\sigma$; for $n\le11$ the value of $\sigma$ is reduced so that the support stays in $(1,\infty)$) gives, for the largest truncation error over the $99$ nodes of $[2,100]$, the values $1.86$ at $K=100$, $0.41$ at $K=150$, $0.372$ at $K=153$, $0.331$ at $K=154$ and $1.5\times10^{-4}$ at $K=199$. The height $\pi N\approx314$ lies near the $147$th zero: the error drops only after this height is passed, and from the $154$th zero on it is below $h_0$. These numbers come from floating-point quadrature and are not a certificate.

## What remains open {#sec-appm-explicit-open}

- Whether the leading constant $\frac12$ is optimal. It has not been proved that every certificate using only the total spectral mass and the first $K$ zeros must use zeros up to height about $\pi N$.
- The gap between the finite thresholds and the true error ($199$ against $154$ on $[2,100]$) comes from the supremum over all higher $\gamma$. How much can be saved by bounding zero by zero, or by using cancellation between phases, has not been worked out.
- The number $N_0$ above has no explicit value.
- A kernel whose sum over zeros is exactly finite is impossible here: it would require the Fourier transform of $\psi(v)=e^{-v/2}\varphi(e^v)$ to have compact support, which makes $\psi$ entire; the frozen formula holds only for $x>1$, which requires $\psi$ to vanish for $v\le0$, and the only such entire function is zero.
