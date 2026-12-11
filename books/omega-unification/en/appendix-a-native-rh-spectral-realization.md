# Full RH spectral Gram data and native realizations

## Uniform short-interval orthogonality defect of the complete RH translation orbit

`ARGUED` Use RH and the complete background-corrected observer $K$ from the arithmetic kernel above. Let $M=K(0)>0$, and index all actual zero occurrences, including both signs and analytic multiplicities, by $k$. Put $\gamma_k=\operatorname{Im}\rho_k$ and $w_k=(1/4+\gamma_k^2)^{-1}$. The kernel identity gives
$$
K(x)=\sum_k w_k\cos(\gamma_k x),\qquad \sum_k w_k=M.
$$
This is the occurrence convention in `ActualKernelGlobalStrictPositivity.actual_cosine_hasSum`. Grouping conjugate occurrences gives the equivalent positive-ordinate weight $2/(1/4+\gamma^2)$. Define the real Hilbert unit vector $f(x)\in\ell^2(\mathbb N;\mathbb R^2)$ by the coordinate pairs $\sqrt{w_k/M}(\cos(\gamma_k x),\sin(\gamma_k x))$. Absolute summability gives $\langle f(x),f(y)\rangle=K(x-y)/M$. At consecutive vertices $f(-t),f(0),f(s)$ write
$$
p=K(t)/M,\qquad q=K(s)/M,\qquad d=K(t+s)/M\qquad(t,s>0).
$$
These overlaps are all in $(0,1)$ for sufficiently short positive intervals. The composition defect has a uniform asymptotic even as the ratio of the two intervals tends to zero or infinity. Define
$$
E(t,s)=\tfrac12[(t+s)\log(t+s)-t\log t-s\log s]>0.
$$
Then as $\max(t,s)\downarrow0$,
$$
M(d-pq)=E(t,s)(1+o(1)).
$$
The relative error tends to zero uniformly over all positive pairs. Accordingly $d>pq$ on a sufficiently small positive square, which precludes exact multiplicative composition on the full, unreset translation orbit.

### Uniform control of the cusp remainder

The source proof of `ActualKernelCusp.cusp_remainder_bound` gives
$$
K(x)=M+\tfrac{x}{2}\log x+c_0x+R(x),\qquad c_0=(\gamma_E-1+\log(2\pi))/2,\qquad |R(x)|\le2x^2
$$
on $0<x\le1/2$. Here $\gamma_E$ denotes Euler's constant. The same source establishes $R(0)=0$, continuity of $R$, and the derivative relations $R'=r_1$, $r_1'=r_2$, $r_1(x)\to0$ and $|r_2(x)|\le4$ on that interval. The private lemmas `hasDerivAt_R`, `hasDerivAt_r1`, `r1_limit`, `r2_bound` and `r1_bound` supply these facts in the existing source proof at library commit `b0a096f62db56e6c6723ee6f539660f1aaa70b2c`.

Extend $r_1$ continuously by $r_1(0)=0$. The mean value theorem gives its 4-Lipschitz bound on the entire closed half-unit interval. The continuous derivative extends to the endpoint since $R(x)=O(x^2)$. Thus for $t+s\le1/2$,
$$
|R(t+s)-R(t)-R(s)|=\left|\int_0^s[r_1(t+u)-r_1(u)]\,du\right|\le4ts.
$$
This product estimate controls the interaction of very unequal legs.

Set $U(x)=M-K(x)\ge0$, where nonnegativity follows from the positive spectral weights. Direct expansion yields
$$
\begin{aligned}
M(d-pq)&=K(t+s)-K(t)K(s)/M\\
&=E(t,s)+R(t+s)-R(t)-R(s)-U(t)U(s)/M.
\end{aligned}
$$
Assume $0<s\le t$, and put $\ell=\log(1/t)$, $b=\log(t/s)\ge0$, $B=|c_0|+1$, and $L=\ell+2B$. The cusp bound gives $0\le U(x)\le x(\log(1/x)/2+B)$. By concavity of $\log(1+x)$ on $[0,1]$,
$$
E(t,s)=\tfrac12[t\log(1+s/t)+s\log(1+t/s)]\ge\tfrac{s}{2}(\log2+b).
$$
It follows that whenever $L\ge\log2$,
$$
\frac{|R(t+s)-R(t)-R(s)|}{E(t,s)}\le\frac{8t}{\log2},\qquad
\frac{U(t)U(s)}{ME(t,s)}\le\frac{t L(L+b)}{2M(\log2+b)}\le\frac{t L^2}{2M\log2}.
$$
Both bounds tend to zero independently of $b\ge0$. Interchanging $t,s$ covers the other order. This proves the uniform relative equivalent and its strict positive sign. The cusp also gives $U(x)\sim x\log(1/x)/2$, so $0<K(x)<M$ on a short positive interval.

### Sharp normalized approach to orthogonality

Remove the intermediate-state component from the two endpoints, forming $u=f(-t)-p f(0)$ and $v=f(s)-q f(0)$. Their angle cosine is
$$
C(t,s)=\frac{\langle u,v\rangle}{\|u\|\|v\|}=\frac{d-pq}{\sqrt{(1-p^2)(1-q^2)}}>0.
$$
Since $1-p^2=(U(t)/M)(2-U(t)/M)$ and the analogous formula holds for $q$, the adjacent squared residual norms have uniform equivalents $t\log(1/t)/M$ and $s\log(1/s)/M$. Hence
$$
C(t,s)=(1+o(1))\frac{E(t,s)}{\sqrt{ts\log(1/t)\log(1/s)}}.
$$
The relative equivalent is uniform on the same positive short-interval squares.

The homogeneous entropy inequality
$$
E(t,s)\le(\log2)\sqrt{ts}
$$
is sharp, with equality exactly when $t=s$. To verify it, by symmetry set $x=t/s\ge1$ and $g(x)=2\log2\sqrt{x}-[(x+1)\log(x+1)-x\log x]$. We have $g(1)=0$ and $g'(x)=\log2/\sqrt{x}-\log(1+1/x)\ge0$. Indeed $\log(1+y)/\sqrt y$ is strictly increasing on $0<y\le1$, because the sign of its derivative is the sign of $2y/(1+y)-\log(1+y)$, a function with limit zero at zero and derivative $(1-y)/(1+y)^2\ge0$. Thus $g'(x)>0$ for $x>1$.

For $0<t,s\le h$, both logarithms in the denominator of $C$ are at least $\log(1/h)$, and the entropy inequality supplies the upper limit. Taking $t=s=h$, for which $E(h,h)=h\log2$, supplies a matching lower limit. Consequently
$$
\lim_{h\downarrow0}\log(1/h)\sup_{0<t,s\le h}C(t,s)=\log2.
$$
The residual legs converge uniformly to orthogonality at this sharp logarithmic rate. At exact multiplicative composition their residuals have zero inner product, so the canonical composition differs from the unreset RH translation geometry at every sufficiently short nonzero pair of intervals.

### Exact distance to native compositional overlap data

Let $\Delta=d-pq>0$ and let
$$
\mathcal S=\{(p',q',p'q'):0<p',q'<1\}.
$$
The canonical positive-product preparation established in the exact algebraic fibres theorem realizes every such strict ordered pair, including the equal-overlap degeneration. Thus this set is precisely the strict compositional unit-normal overlap data. The metric here is the maximum absolute error in the three scalar overlaps. By the derivative expression $K'(x)=(\log x+1)/2+c_0+r_1(x)$ and $|r_1(x)|\le4x$, $K$ is strictly decreasing on a sufficiently small positive interval. For sufficiently short $t,s>0$, therefore $d<\min(p,q)$. It follows from $d<p$ and $d<q$ that $0<\Delta<\min(1-p,1-q)$.

The exact distance is
$$
\delta(t,s)=\operatorname{dist}_{\infty}((p,q,d),\mathcal S)
=\frac{2\Delta}{1+p+q+\sqrt{(1+p+q)^2+4\Delta}}.
$$
Indeed $\delta$ is the positive root of $\delta^2+(1+p+q)\delta-\Delta=0$, equivalently $(p+\delta)(q+\delta)=d-\delta$. Since $0<\delta<\Delta$, the triple $(p+\delta,q+\delta,d-\delta)$ belongs to $\mathcal S$ and realizes this error. Any strictly smaller maximum reading change $\eta$ would imply $d-\eta\le p'q'\le(p+\eta)(q+\eta)$, which contradicts strict monotonicity of the quadratic in $\eta\ge0$.

Because $p,q\to1$ uniformly, the defect equivalent gives
$$
\delta(t,s)=(1+o(1))\frac{E(t,s)}{3M},\qquad
\lim_{h\downarrow0}\frac{\sup_{0<t,s\le h}\delta(t,s)}{h}=\frac{\log2}{3M}.
$$
The supremum limit again uses the sharp entropy inequality and the equal pair $t=s=h$. The absolute overlap correction has linear short-scale order, whereas the angle normalization divides by the shrinking adjacent residual norms. These results compare the full RH spectral Gram translation orbit with canonical compositional overlap data. A map to a specific mounted finite-dimensional physical path would require an additional realization or calibration theorem.
