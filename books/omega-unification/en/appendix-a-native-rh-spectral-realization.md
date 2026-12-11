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

## Exact native realization of short complete RH spectral Gram triples

`ARGUED` Let $K$, $M$, and the three overlaps $p=K(t)/M$, $q=K(s)/M$, $d=K(t+s)/M$ be as in the complete RH spectral translation theorem. For every sufficiently short pair of strictly positive intervals $t,s$, the complete spectral three-vertex Gram matrix is realized exactly by a single fixed globally compositional two-letter native gate schedule and its direct gate. The preparation varies with $(t,s)$. There are exactly two preparations in the canonical family modulo separate scalar sign and simultaneous imaginary sign, and both admit the same fixed regular physical mount. The assertion holds uniformly for arbitrarily unequal positive intervals.

### Generalized canonical inverse preparation

A sufficient domain for this exact realization is
$$
0<p,q,d<1,\qquad p+q-1<d<\min(p,q).
$$
Use the canonical vertices $U=(w,x,y,z)$, $V=(w,z,x,y)$ and $W=(w,y,-z,-x)$ with their ordinary signed dot products $p,q,d$. The existing exact algebraic fibres calculation extends beyond the product constraint by putting
$$
\alpha=(p-d)/2,\qquad \beta=(q-d)/2,\qquad c=(p+q)/2,\qquad \tau=yz.
$$
The three dot-product identities give
$$
xy=\tau-\beta,\qquad xz=\alpha-\tau,\qquad yz=\tau,\qquad w^2=c-\tau.
$$
Here $\alpha,\beta>0$, so $y,z$ are nonzero. If $p\ne q$ then $\alpha\ne\beta$ and $x$ is also nonzero. The inverse squares and unit-norm equation are
$$
x^2=\frac{(\tau-\beta)(\alpha-\tau)}{\tau},\quad
y^2=\frac{\tau(\tau-\beta)}{\alpha-\tau},\quad
z^2=\frac{\tau(\alpha-\tau)}{\tau-\beta},
$$
$$
S(\tau)=c-\tau+\frac{(\tau-\beta)(\alpha-\tau)}{\tau}
+\frac{\tau(\tau-\beta)}{\alpha-\tau}
+\frac{\tau(\alpha-\tau)}{\tau-\beta}=1.
$$
With $a=\max(\alpha,\beta)$ and $b=\min(\alpha,\beta)$, the positive-product interval is $b<\tau<a$. Also $c>a$ because $c-\alpha=(q+d)/2$ and $c-\beta=(p+d)/2$. On this interval the norm is
$$
S_+(\tau)=c+a+b-4\tau-\frac{ab}{\tau}
+\frac{a(a-b)}{a-\tau}+\frac{b(a-b)}{\tau-b}.
$$
Both endpoints diverge to $+\infty$. Its second derivative is
$$
S_+''(\tau)=-\frac{2ab}{\tau^3}
+\frac{2a(a-b)}{(a-\tau)^3}
+\frac{2b(a-b)}{(\tau-b)^3}>0.
$$
Indeed $(\tau-b)/\tau<(a-b)/a<1$, so cubing proves that the last positive term exceeds the magnitude of the first. At the midpoint,
$$
S_+((a+b)/2)=c+\frac{a^2+b^2}{a+b}<c+a<1.
$$
For example when $p>q$, $a=\alpha$ and $c+a=p+(q-d)/2<(1+p)/2<1$ by the assumed lower bound on $d$. Interchanging $p,q$ deals with the other ordering. Thus there are exactly two simple positive-product roots, one on either side of the unique minimum. Each yields a unit normal by choosing $y>0$ from the inverse square, $x=(\tau-\beta)/y$, $z=\tau/y$, and $w=\sqrt{c-\tau}$. Their products recover exactly $p,q,d$.

For $p=q=P$, let $a=(P-d)/2>0$. Positive product implies $y+z\ne0$, so $x(y+z)=0$ requires $x=0$ and $\tau=a$. The remaining equations are
$$
w^2=P-a,\qquad y^2+z^2=1-P+a,\qquad yz=a.
$$
Since $P>a$ and $1-P+a>2a$ by $P+a<1$, the squared coordinates $y^2,z^2$ are distinct positive roots of the quadratic with sum $1-P+a$ and product $a^2$. Their two assignments give exactly two positive-product preparations under the same sign convention.

### Exclusion of the negative-product branch for short RH intervals

The short RH cusp theorem gives $pq<d<\min(p,q)$ uniformly, so it lies in the sufficient domain. Set $\kappa=1+d-p-q>0$. The exact cusp cancellation gives
$$
M\kappa=E(t,s)+R(t+s)-R(t)-R(s).
$$
The entropy bound $E(t,s)\le(\log2)\sqrt{ts}$ and the mixed remainder bound $|R(t+s)-R(t)-R(s)|\le4ts$ give $\kappa=O(\sqrt{ts})$ uniformly. Moreover for $h=t+s$ sufficiently small, the known derivative relation implies
$$
-K'(u)\ge \tfrac12\log(1/h)-B_0\qquad(0<u\le h)
$$
with a fixed constant $B_0$ (one may take $B_0=1+|c_0|$ when $h\le1/8$). Integrating the derivative over $[t,t+s]$ and $[s,s+t]$ respectively yields
$$
\alpha\ge\frac{s}{2M}\bigl[\tfrac12\log(1/h)-B_0\bigr],\qquad
\beta\ge\frac{t}{2M}\bigl[\tfrac12\log(1/h)-B_0\bigr].
$$
Consequently $\kappa/\sqrt{\alpha\beta}\to0$ uniformly over positive $(t,s)$ as $t+s\downarrow0$.

On the negative-product branch $\tau=-r<0$, the same unit-norm identity from the canonical inverse becomes
$$
S_-(r)=c+\alpha+\beta+4r+\frac{\alpha\beta}{r}
+\frac{(\alpha-\beta)^2 r}{(r+\alpha)(r+\beta)}.
$$
Since $c+\alpha+\beta=p+q-d=1-\kappa$, the arithmetic-geometric mean inequality gives
$$
S_-(r)\ge1-\kappa+4\sqrt{\alpha\beta}>1
$$
for every $r>0$ when $h$ is sufficiently small. This formula also applies when $\alpha=\beta$, since $\tau<0$ keeps all inverse denominators nonzero. It excludes the entire negative-product branch. Together with $yz\ne0$ and the positive-product count this establishes the claimed exact two preparations.

### A fixed mounted gate schedule with regular physical arcs

For either positive-product preparation use the fixed unit left mount $L_{\bar i}:Q\mapsto\bar i Q$. The resulting vertices are
$$
A=(x,-w,z,-y),\qquad B=(z,-w,y,-x),\qquad C=(y,-w,-x,z).
$$
With the original six-prime address convention (positive signs encoded by presence of the corresponding prime), their exact gate relations are
$$
2002(A)=B,\qquad 55(B)=C,\qquad 770(A)=C.
$$
The left and right factors of the first gate are respectively $(1+i-j-k)/2$ and $(1+i+j+k)/2$. Those of the second are $(1-i-j+k)/2$ and $(1-i+j-k)/2$. Their ordered products are the direct gate's factors $(1+i-j+k)/2$ and $(1+i+j-k)/2$. Hence the equalities hold as a signed operator composition on every quaternion as well as on the prepared normal. Left multiplication by $\bar i$ preserves all dot products.

For the small RH interval square the imaginary squared norm satisfies
$$
m^2=x^2+y^2+z^2=1-c+\tau\le1-c+\max(\alpha,\beta)\longrightarrow0
$$
uniformly. At the mounted vertices the physical scalar heights are $x,z,y$, each of absolute value at most $m$. An edge with positive overlap $o$ traces its normal minor arc by the normalized affine chord. Its height at parameter $0\le\lambda\le1$ has absolute value bounded by
$$
\left|\frac{(1-\lambda)a_0+\lambda b_0}{\sqrt{1-2(1-o)\lambda(1-\lambda)}}\right|
\le\sqrt{2}\,m
$$
where $a_0,b_0$ are the edge's endpoint heights. The squared height is therefore at most $2m^2<1/2$ for sufficiently short positive intervals. All three prescribed inverse-Gauss arcs are strictly regular under this same fixed mount and are valid acute physical edges. The Gram matrices of $A,B,C$ and the three original Hilbert spectral vertices agree exactly, hence the linear correspondence of their spans is a real isometry for each such triple.

The endpoint gate identity here is global independently of the preparation. Multiplicative reset-log clock equality would additionally require $d=pq$, while the actual complete RH spectral Gram data satisfy $d>pq$. Their exact realization therefore locates the discrepancy in the clock composition rule. All conclusions concern the real unit-normal preparations of the specified three-vertex tests, and the full-orbit realization remains a separate question.
