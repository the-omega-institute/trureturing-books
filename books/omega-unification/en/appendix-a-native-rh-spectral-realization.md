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

### Sharp physical-length distance to a right join on the reflection waist

Use RH and the complete corrected kernel $K$ above, with $M=K(0)$. For short positive $t,s$ let $p=K(t)/M,\ q=K(s)/M,\ d=K(t+s)/M$, and put $(\alpha,\beta,\gamma)=(\arccos p,\arccos q,\arccos d)$. Strict decrease of $K$ gives $0<\alpha,\beta<\gamma$, and the cusp calculation gives $d>pq$. The real Gram matrix of the three spectral stations is positive definite because the residual correlation $C(t,s)=(d-pq)/\sqrt{(1-p^2)(1-q^2)}$ tends uniformly to zero. Realize this Gram matrix by three imaginary unit normals at height zero. The minor normal arcs stay on the reflection waist, where actual length equals normal angle times the waist speed $\rho_0=1/\sqrt2-1/2$.

Measure the discrepancy by the largest change among the three actual lengths of the two folded legs and the direct leg, with all endpoint heights fixed at zero. Its exact minimum over acute right joins is $\rho_0 e(t,s)$, where $e$ is the unique small positive solution of
$$
\cos(\gamma+e)=\cos(\alpha-e)\cos(\beta-e).
$$
To verify this, let $f(x)=\cos(\gamma+x)-\cos(\alpha-x)\cos(\beta-x)$. It starts at $\Delta=d-pq>0$, and $f'(x)=-\sin(\gamma+x)-\sin(\alpha+\beta-2x)<0$ for $0\le x\le\min(\alpha,\beta)$ on a sufficiently short interval square. At $x=\min(\alpha,\beta)$ the other folded angle is $|\alpha-\beta|$, which is less than $\gamma+x$, so $f(x)<0$. Every acute candidate at maximum angle change $x<e$ has direct cosine at least $\cos(\gamma+x)$ and folded cosine product at most $\cos(\alpha-x)\cos(\beta-x)$. These bounds rule out a right join. At $x=e$ all three extreme angles are admissible. Their cosine product rule gives a Gram realization by three waist normals with orthogonal residual directions, so the bound is attained. All three monotone cosine bounds must be saturated, which makes the minimizing angle triple unique.

Write $\Sigma=\alpha+\beta+\gamma$. The uniform short-interval estimate $C(t,s)=o(1)$ gives $\Delta=o(\alpha\beta)$, hence $2\Delta/\Sigma=o(\min(\alpha,\beta))$. On $0\le x\le2\Delta/\Sigma$, the two sine terms in $f'(x)$ have sum $(1+o(1))\Sigma$ uniformly. This interval brackets the root, and integration yields $e=(1+o(1))\Delta/\Sigma$. The cusp equivalents give $\alpha^2\sim t\log(1/t)/M$ and $\beta^2\sim s\log(1/s)/M$. Also $\gamma^2\sim\alpha^2+\beta^2$ uniformly, by $1-d=(1-p)+(1-q)-(1-p)(1-q)-\Delta$.

For a positive interval bound $H\downarrow0$, use $\Delta\sim E(t,s)/M$ and $E(t,s)\le(\log2)\sqrt{ts}$. The resulting upper bound on $e$ is
$$
(1+o(1))\frac{\log2}{\sqrt{M\log(1/H)}}
\frac{\sqrt{ts}}{\sqrt t+\sqrt s+\sqrt{t+s}},
\qquad 0<t,s\le H .
$$
The last factor increases in each argument since its reciprocal is $1/\sqrt t+1/\sqrt s+\sqrt{1/t+1/s}$. Both the entropy bound and the angle equivalents give matching limits at $t=s=H$. Therefore the optimal waist discrepancy satisfies
$$
\lim_{H\downarrow0}\sqrt{\frac{\log(1/H)}{H}}\,
\sup_{0<t,s\le H}\rho_0e(t,s)
=\frac{\rho_0\log 2}{(2+\sqrt2)\sqrt M}.
$$
This concerns the continuous inverse-Gauss realization at fixed waist heights and the maximum norm on all three physical length measurements.

### Hopf readout at the closest waist right join

Choose positive imaginary orientation for both the spectral triple and its closest right join. The signed volumes are $D=\sin\alpha\sin\beta\sqrt{1-C(t,s)^2}$ and $D_*=\sin(\alpha-e)\sin(\beta-e)$. Removing the square root in $D$ changes the volume by $O(\Delta C)=o(\Delta)$ uniformly. The product-to-sum identity gives
$$
\sin\alpha\sin\beta-\sin(\alpha-e)\sin(\beta-e)
=\frac{\cos(\alpha+\beta-2e)-\cos(\alpha+\beta)}{2}
=(1+o(1))e(\alpha+\beta).
$$
Since $(\alpha+\beta)/\Sigma$ is bounded below, $D-D_*=(1+o(1))\Delta(\alpha+\beta)/\Sigma$ uniformly.

Use the calibrated three-ray port at phase $\pi/2$ with unit visibility, taking the waist normals as Bloch vectors. In the folded-arm convention the centered port probability is $D/(8|\mathcal B|)$, where $\mathcal B$ is the cyclic product. Its modulus is $\sqrt{(1+p)(1+q)(1+d)/8}$ and tends to one. The change in each overlap at the closest right join is $O(\Sigma e)=O(\Delta)$. Thus the denominator changes by $O(\Delta)$, which contributes $o(\Delta)$ to the probability because the volumes tend to zero. [Calibrated three-ray port](appendix-a-two-shape-tangent-clocks.md#ou-native-bargmann-ported-octant)

If $P$ and $P_*$ denote the two probabilities, this proves
$$
P-P_*=(1+o(1))\frac{\Delta(\alpha+\beta)}{8\Sigma},
\qquad
\lim_{H\downarrow0}\frac1H\sup_{0<t,s\le H}(P-P_*)
=\frac{\log2}{4(2+\sqrt2)M}.
$$
For the limit, use $\gamma\sim\sqrt{\alpha^2+\beta^2}$ and $\sqrt{\alpha^2+\beta^2}\ge(\alpha+\beta)/\sqrt2$ with the entropy bound. The equal pair $t=s=H$ attains the limiting constant.

### The physical-length distance at prescribed regular heights

`ARGUED` Use the complete RH spectral overlaps $p,q,d$ and set $(\alpha,\beta,\gamma)=(\arccos p,\arccos q,\arccos d)$. Let $(a,b,c)$ be the prescribed scalar heights at the three stations in a fixed compact part of the regular belt. Write
$$
\Delta=d-pq,\qquad \kappa=\frac{\Delta}{\sin\alpha\sin\beta},\qquad
r=1-b^2,\qquad u=\frac{a-pb}{\sin\alpha},\qquad v=\frac{c-qb}{\sin\beta}.
$$
The spectral triangle is realizable at these heights exactly when
$$
u^2-2\kappa uv+v^2\le r(1-\kappa^2).
$$
Indeed the unit residuals of the two endpoints relative to the middle normal have inner product $\kappa$. Their Gram matrix is $\bigl(\begin{smallmatrix}1&\kappa\\\kappa&1\end{smallmatrix}\bigr)$ and their scalar heights are $u,v$. The required squared projection of the height axis onto their span is $(u^2-2\kappa uv+v^2)/(1-\kappa^2)$. The middle normal adds $b^2$ to this squared projection. Any projection norm at most one can be completed by the fourth normal coordinate. For a right join the residuals are orthogonal and the condition at the new overlaps is $u'^2+v'^2\le r$.

Put $Q=u^2+v^2$, $S=u^2/\alpha+v^2/\beta$, and define
$$
B=\frac{\Delta}{\alpha+\beta+\gamma},\qquad
R=\frac{(Q-r)_+}{S},\qquad U=\max(B,R),
$$
with $R=0$ if $S=0$. Let $E$ be the smallest maximum change in the three physical arc lengths over regular acute right joins with the same heights. Uniformly over realizable heights in the compact belt and arbitrarily unequal short positive spectral intervals, $E\asymp U$. The first term can also be calculated from a linear program. For the three ordered height pairs $(h_i,k_i)=(a,b),(b,c),(a,c)$ and angles $\theta_i=\alpha,\beta,\gamma$, set
$$
\rho_b=\frac1{\sqrt2}-\frac1{2\sqrt r},\qquad
g_i=\frac{\rho_b^2}
{\sqrt{\rho_b^2+(1/2-\rho_b^2)(k_i-h_i)^2/(r\theta_i^2)}} .
$$
Then $E=E_{\rm lin}+o(U)$ uniformly, where $E_{\rm lin}$ is the minimum over angle corrections $x,y$ of
$$
\max\left\{g_1|x|,\ g_2|y|,\
g_3\frac{|\Delta+q\sin\alpha\,x+p\sin\beta\,y|}{\sin\gamma}\right\},
\qquad \frac{2u^2x}{\alpha}+\frac{2v^2y}{\beta}\ge Q-r .
$$

The cusp estimates give $\kappa=o(1)$, $\gamma\sim\sqrt{\alpha^2+\beta^2}$, and $B=o(\min(\alpha,\beta))$ uniformly. The additional bound $\Delta<\min(1-p,1-q)$ implies $\kappa=O(\min(\alpha,\beta)/\max(\alpha,\beta))$. Spectral feasibility gives $(Q-r)_+\le 2\kappa|uv|$. By $2|uv|\le S\sqrt{\alpha\beta}$, we obtain $R\le\kappa\sqrt{\alpha\beta}=o(\min(\alpha,\beta))$. Thus any perturbation of size $O(U)$ is small even relative to the shorter angle.

For such perturbations the residual of the first leg transforms exactly by
$$
u(\alpha+x)=u\frac{\sin\alpha}{\sin(\alpha+x)}
+b\frac{\cos\alpha-\cos(\alpha+x)}{\sin(\alpha+x)}.
$$
The corresponding formula for $v$ uses $\beta+y$. The first ratio is $1-x/\alpha+o(|x|/\alpha)$ uniformly and the second term is $O(|x|)$. It follows that the change in $Q$ is
$$
Q'-Q=-2u^2x/\alpha-2v^2y/\beta+o(US)+O(U).
$$
All implicit constants depend only on the compact belt and the bound on the perturbation relative to $U$. The direct right-join angle has correction $(\Delta+q\sin\alpha\,x+p\sin\beta\,y)/\sin\gamma+o(U)$. This follows by expanding $\cos(\alpha+x)\cos(\beta+y)$ about $pq$, and then the inverse cosine about $d$. The remainders are $O(U^2/\sin\gamma)=o(U)$ because the direct angular change is $O(U)$, $\gamma\asymp \alpha+\beta$, and $U=o(\min(\alpha,\beta))$.

For a leg with fixed endpoint heights $h,k$ and opening angle $\theta$, use normalized parameter $z\in[0,1]$ on its minor arc. Its height profile from great-circle interpolation is $(h\sin((1-z)\theta)+k\sin(z\theta))/\sin\theta$. Uniformly on a short arc this is $(1-z)h+zk+O(\theta^2)$, and its derivative in normal-angle time is $(k-h)/\theta+O(\theta)$. At fixed endpoints, $\partial_\theta h(z)=O(\theta)$ and $\theta\partial_\theta\dot h=-(k-h)/\theta+O(\theta)$. In the physical speed formula
$$
V^2=\rho(1-h^2)^2+\bigl(1/2-\rho(1-h^2)^2\bigr)\frac{\dot h^2}{1-h^2}
$$
the speed is bounded away from zero on the compact belt. Differentiating $\theta\int_0^1 V\,dz$ at fixed endpoints, the quadratic term in the leading slope cancels between $V$ and $\theta\partial_\theta V$. This gives $dL_i/d\theta_i=g_i+o(1)$ uniformly across $O(U)$ neighborhoods of the original angles. The height differences are $O(\alpha+\beta+\gamma)$ by the normal chord bound. All short candidate arcs stay in a slightly larger compact belt by $|\dot h|\le1$.

If $Q\le r$, retaining both folded overlaps and changing only the direct angle costs $O(B)$. If $Q>r$, increasing both folded angles by $R$ lowers $Q$ by $(2+o(1))RS$ because $S\ge r/\max(\alpha,\beta)$. It gives a feasible right join at cost $O(U)$. Conversely, a candidate of physical cost $e=O(U)$ has small angles. Its initial normal-angle segment remains in a compact belt, with speed bounded below, for a fixed angular distance or until the segment ends. Thus its length tending to zero forces its angle to tend to zero. The positive compact-belt slope of length in angle then makes all its angular perturbations $O(e)$. The cosine product condition requires $\Delta\lesssim e(\alpha+\beta+\gamma)$. The exact residual identity gives $|Q'-Q|=O(eS+e)$ by applying its expansion with the actual perturbation bound $O(e)$. When $Q>r$ we have $S\gtrsim1/\max(\alpha,\beta)$, so feasibility requires $Q-r\lesssim eS$. Taking the minimum proves $E\asymp U$.

The linear program has an $O(U)$ candidate by the same positive correction $(R,R)$ when $Q>r$, or $(0,0)$ otherwise. For an $O(U)$ candidate in either problem, the discrepancy between the exact and linearized rank conditions is $o(US)+O(U)$. If $Q\ge r/2$, then $S\gtrsim1/\max(\alpha,\beta)$ and increasing both angles by $o(U)$ absorbs this discrepancy in either direction. If $Q<r/2$, both conditions have slack because $US=o(1)$. In both cases the resulting change of the physical objective is $o(U)$. This proves the uniform formula for $E_{\rm lin}$. With a fixed positive gap $r-Q$, the half-plane is inactive and the three extremal length changes have signs $(-,-,+)$. In that case the formula reduces to
$$
E\sim\frac{\Delta}
{\sin\gamma/g_3+q\sin\alpha/g_1+p\sin\beta/g_2}.
$$

The second scale can dominate by an unbounded factor. Along short interval pairs with $\alpha/\beta=\xi\to0$, put $U_1=\sqrt\xi$, $U_2=\sqrt{1-\xi}$ and $F=1+\kappa U_1U_2$. Prescribe $b=0$, $a=\sqrt F\,U_1\sin\alpha$, and $c=\sqrt F\,U_2\sin\beta$. These heights tend to zero. For small $\xi$, $F(1-2\kappa U_1U_2)<1-\kappa^2$ because $\kappa=O(\xi)$ and $U_1U_2\sim\sqrt\xi$. Thus the spectral configuration has full imaginary rank. We have $Q=F$ and $S=F(2-\xi)/\beta$, so $R\sim\kappa\sqrt{\alpha\beta}/2$ while $B\sim\kappa\alpha/2$.

### The exact transition for equal intervals

Take $t=s$, $\alpha=\beta=\theta$, and prescribe $b=0$, $a=c=\sin\theta\sqrt{(1+\lambda\kappa)/2}$ for bounded $\lambda\le1$. This spectral triple is feasible, with full imaginary rank when $\lambda<1$. Set $G(x)=\arccos(\cos^2 x)$. Write $A(x)$ for the physical length at heights $(0,a)$ and opening angle $x$, and $J(y)$ for the length at heights $(a,a)$ and opening angle $y$. Let $x_*\in(G^{-1}(\gamma),\theta)$ be the unique solution of
$$
A(\theta)-A(x_*)=J(G(x_*))-J(\gamma).
$$
At the lower interval endpoint the right side is zero, and at the upper endpoint the left side is zero. Both length functions increase strictly. Near this interval the pair angles are feasible since $G^{-1}(\gamma)\sim\theta$ exceeds $\arcsin a\sim\theta/\sqrt2$. An error below the balanced value at $x_*$ would force both folded angles above $x_*$ and the direct angle below $G(x_*)$. This contradicts the direct cosine product. Thus $x_*$ gives the unique minimizing angle triple whenever the balanced configuration is feasible.

Let $x_{\min}=\arcsin\sqrt{2a^2}$. For any acute right join at these heights, the folded angles $x,y$ satisfy $a^2/\sin^2x+a^2/\sin^2y\le1$. With $X=\sin^2x$ and $Y=\sin^2y$, this implies $X+Y\ge4a^2$ and $(1-X)(1-Y)\le(1-2a^2)^2$. Hence the minimum feasible direct angle is $G(x_{\min})$, attained only at $x=y=x_{\min}$. If $x_*<x_{\min}\le\theta$, the direct increase at $x_{\min}$ exceeds the folded decrease by monotonicity and the defining balance at $x_*$. If $x_{\min}>\theta$, the direct increase starts positive at $\theta$ and its derivative in the balanced angle tends to $\sqrt2\,\rho_0$, where $\rho_0=1/\sqrt2-1/2$. The derivative of the folded increase tends to
$$
g_0=\frac{\rho_0^2}{\sqrt{(\rho_0^2+1/2)/2}}<\rho_0 .
$$
The direct increase therefore also dominates in this case. In every case the exact optimizing folded angle is $x_{\rm opt}=\max(x_*,x_{\min})$ on both legs, and $E=J(G(x_{\rm opt}))-J(\gamma)$.

The expansion $G(\theta)-\gamma\sim\kappa\theta/\sqrt2$ follows by the mean value theorem in the cosine difference $\Delta=\kappa\sin^2\theta$. The local length slopes give $(g_0+\sqrt2\rho_0)(\theta-x_*)\sim\rho_0\kappa\theta/\sqrt2$. In addition $x_{\min}-\theta=(\lambda/2+o(1))\kappa\theta$. The limiting transition is at $\lambda_*=-2/(2+\sqrt2 g_0/\rho_0)$, and
$$
\frac{E}{\kappa\theta}=\frac{\rho_0}{\sqrt2}
\max\left\{\frac{g_0}{g_0+\sqrt2\,\rho_0},\ 1+\lambda\right\}+o(1).
$$
The finite transition is given exactly by $(\sin^2 x_*/\sin^2\theta-1)/\kappa$. When the minimum direct angle is active the fitted imaginary Gram matrix has rank two.

At positive orientation the original and fitted volumes are
$$
D=\sin^2\theta\sqrt{(1-\lambda)\kappa(1-\kappa)},\qquad
D_*=\sin x_{\rm opt}\sqrt{\sin^2 x_{\rm opt}-2a^2}.
$$
For the $\pi/2$ port applied to the unit imaginary directions, both radius products and both Bargmann moduli tend to one. At fixed $\lambda<1$ the resulting probability difference is
$$
\frac{\theta^2\sqrt\kappa}{8}
\left(\sqrt{1-\lambda}-\sqrt{(\lambda_*-\lambda)_+}+o(1)\right).
$$
The coefficient is positive. In particular, at $t=s=H$ this port difference has order $H\sqrt{\log(1/H)}$ near the mounted rank transition.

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

### A native right-join obstruction at the same three heights

Use equal short RH spectral intervals $t=s=H$ and the published fixed mount $L_{\bar i}$ for gates $2002$, $55$ and $770$. Both canonical preparations have $x=0$ and $y,z>0$, so their ordered heights are $(0,z,y)$. Put $e=1-p$ and $\nu=(1+d-2p)/e$. The canonical inverse gives
$$
y^2+z^2=\frac{e(3-\nu)}2,\qquad
yz=\frac{e(1-\nu)}2,\qquad
y^2-3yz+z^2=e\nu.
$$
Here $y/z\to(3\pm\sqrt5)/2$, $\nu\sim 2\log2/\log(1/H)$ and $e\sim H\log(1/H)/(2M)$, by the cusp and mixed remainder estimates. In particular, $e=o(\nu)$.

Allow any variable seed and any two signed actions in the 288-element bilateral Hurwitz group generated by the native gates. Consider their three orbit vertices with exactly the prescribed heights, and suppose the folded normal length is at most $1/8$ and both legs are positive. Denote their adjacent overlaps by $p',q'$ and their direct overlap by $d'$. For sufficiently small $H$, the exact smallest value of $|d'-p'q'|$ in this class is
$$
4z^2(y-z)^2\asymp e^2 .
$$
Thus there is no native right join within this normal length bound. Continuous fixed-height right joins from the preceding comparison attain vanishing physical-length error. In the composite-native model, any regular exact right join at these heights must have at least one folded normal angle greater than $1/16$. Starting at height tending to zero, an initial segment of fixed small angular length has a positive lower bound on physical speed in a compact regular belt. Such a join therefore has a physical length error bounded below independently of $H$.

The finite-radius stabilizer bound gives a common fixed point $n$ of the two cumulative actions, with the seed at squared transverse radius at most $(5/3)(1/8)^2$. Choose $n$ with positive dot product with the seed. In the tangent coordinates $q=n(\sqrt{1-|v|^2}+v)$, the cumulative actions act by tetrahedral rotations $A,B$ of $v$. Neither is the identity and they are distinct, because the heights are distinct. If the two generate a cyclic subgroup, it has order three and the three vertices have equal overlaps $o$. Positive heights force $1-o\gtrsim e$ by the chord bound, and $d'-p'q'=o(1-o)\gtrsim e$ because the total angle is at most $1/8$. [Uniform finite-radius stabilizer bound](appendix-a-two-coarsenings-clock-and-frame.md#ou-native-stabilizer-plane-bound)

Otherwise their common stabilizer contains the Klein four subgroup of tetrahedral rotations. Its lift is $Q_8$, placing $n$ in the binary octahedral normalizer. From the radius bound the seed is within $\sqrt{(10/3)(1/8)^2}<1/2$ of $n$. The seed has height zero, and each nonzero real coordinate of a binary octahedral unit has magnitude at least $1/2$. Thus $n$ is purely imaginary. The height row for the tangent coordinates is $-(\operatorname{Im}n)^{\mathsf T}$. Under tetrahedral conjugation its possible values have representatives $m=(1,0,0)$ and $m=(1,1,0)/\sqrt2$. Each orbit has respectively six and twelve rows, including their negatives.

For either representative stack the three rows $m,mA,mB$. If they are dependent, a nonzero rational relation after removing their common scale must have a nonzero coefficient on at least one of the last two rows. The prescribed heights would then force $y$ or $z$ to vanish or their ratio to equal a fixed rational. For sufficiently small $H$ none of the finitely many rational relations can hold, since the limiting ratio is irrational. If the rows are independent, the height equations determine $v$ linearly in $(z,y)$. The chord deficits
$$
a'=\frac12|(I-A)v|^2,\qquad
b'=\frac12|(B-A)v|^2,\qquad
c'=\frac12|(B-I)v|^2
$$
are rational homogeneous quadratics in $y,z$. The common factor $1/\sqrt2$ of the second representative's rows contributes a factor $2$ to the squared chords. The signed defect is $P-a'b'$, where $P=a'+b'-c'$ equals the dot product of the two chords from the join.

If $P$ is nonzero at the limiting slope, then $|P-a'b'|\asymp e$. If a nonzero $P$ vanishes at that slope, it is a rational multiple of $y^2-3yz+z^2$ by irreducibility of the slope polynomial. Its defect has order $e\nu\gg e^2$. The remaining case $P\equiv0$ has defect $-a'b'$. The exact census checks the 110 ordered pairs of distinct nonidentity tetrahedral actions for each representative.

| Tangent height row | Dependent rows | Nonzero at limiting slope | Nonzero multiple of slope polynomial | Zero polynomial |
| --- | ---: | ---: | ---: | ---: |
| $(1,0,0)$ | 78 | 24 | 8 | 0 |
| $(1,1,0)/\sqrt2$ | 46 | 60 | 0 | 4 |

In each of the four zero-polynomial cases the two deficits are $2z^2$ and $2(y-z)^2$. The tangent vector from the height equations is $O(\sqrt e)$, so for small $H$ it determines the unit seed with positive scalar component in the frame based at $n$. Every tetrahedral rotation of the frame is induced by a signed bilateral native action because $n$ normalizes the Hurwitz units. These pairs are realizable, their arcs are regular near the waist and their normal lengths tend to zero. Their nonzero defects are of order $e^2$, strictly smaller than those in every other admissible branch, and they attain the stated minimum.

### Least height adjustment for an exact native right join

Allow changes in all three heights and measure the maximum absolute change. With the same short normal length bound, the smallest change needed to attain an exact native right join is asymptotic to
$$
\frac{2z^2(y-z)^2}{y}\sim\frac{e^{3/2}}{\sqrt2\,T^{3/2}},
\qquad T=\lim_{H\downarrow0}y/z\in\{(3-\sqrt5)/2,(3+\sqrt5)/2\}.
$$
An adjustment of size $O(e^{3/2})$ does not affect the stabilizer classification. The first height remains $o(1)$, and the finite-radius bound still forces a noncyclic anchor to have height zero. Dependent rows remain infeasible because their rational relations already have a nonzero discrepancy of order $\sqrt e$. For independent rows, the changes in the quadratic chord forms are $O(e^2)$. Hence the cases with defects of order $e$ or $e\nu$ cannot yield an exact right join after such an adjustment. Cyclic triples still have equal overlaps and positive defect.

In the four remaining cases write the adjusted heights as $(h,Z,Y)$. The exact replay gives
$$
a'=2(h^2+hZ+Z^2),\qquad
b'=2(h^2-hY+hZ+(Y-Z)^2),\qquad
P=2h(h+Y).
$$
At fixed $Z=z$, $Y=y$, the equation $P=a'b'$ has a positive root $h=(1+o(1))\,2z^2(y-z)^2/y$. In a neighborhood of this size its left side minus its right side has derivative $2y(1+o(1))$ in $h$, and its value at zero is $-4z^2(y-z)^2$. The full-rank height equations realize the root with two positive short legs. Conversely, at any exact right join with maximum height change $O(e^{3/2})$, these same formulas give $2hy=(1+o(1))4z^2(y-z)^2$, since $Z=z+O(e^{3/2})$ and $Y=y+O(e^{3/2})$. Thus the first height alone certifies the lower asymptotic bound. The simplification of the constant follows from $z^2\sim e/(2T)$ and $(y-z)^2\sim e/2$.

At this optimal height scale the first folded deficit is $2z^2(1+o(1))\sim e/T$. The corresponding first normal angle differs from the original spectral angle by $(|\!T^{-1/2}-1|+o(1))\sqrt{2e}$. Thus the native height correction does not preserve the original leg angles to the finer scale of the continuous fixed-height fit.

### When all three edges use single native letters

Consider the same short normal length bound and require each of the folded edges and the direct edge to be one of the 64 original letters. A letter fixing the anchor acts on the tangent coordinates by a third-turn, since its Hurwitz factors have scalar part $1/2$. In the quotient $A_4/V_4$ of the tetrahedral group by its Klein four subgroup, both cumulative rotations $A,B$ must have nonzero class and their classes must differ because the second edge acts by $BA^{-1}$. Conversely, at a binary octahedral anchor any third-turn in the tetrahedral group has a single-letter lift. Choose the right factor with real part $1/2$ and conjugate it by the anchor to obtain the left factor, which has the same real part and is also Hurwitz. This realizes the three edges and their composition as signed actions.

The exact census has 32 pairs for each of the two height rows under this restriction. For the coordinate height row it gives 24 polynomials nonzero at the limiting slope and eight equal to $y^2-3yz+z^2$. For the face-diagonal row it gives 16 dependent systems and 16 polynomials nonzero at the limiting slope. Thus at the exact heights the minimum absolute defect among literal triangles is $e\nu-e^2$, equal to the original spectral defect. The eight minimizing pairs have adjacent deficits $e,e$ there.

For the eight coordinate cases, write the adjusted heights as $(h,Z,Y)$. Their common polynomial and folded deficits are
$$
P=h^2+h(Y-Z)+Y^2-3YZ+Z^2,\qquad
a'=h^2-h(Y+Z)+Y^2-YZ+Z^2,\qquad
b'=h^2+h(Y+Z)+Y^2-YZ+Z^2.
$$
At the target the gradient of $P$ in $(h,Z,Y)$ is $(y-z,2z-3y,2y-3z)$. Its $\ell^1$ norm is $(3\sqrt2+o(1))\sqrt e$, using $y/z\to(3\pm\sqrt5)/2$ and $(y-z)^2\sim e/2$. For a maximum height change $O(\sqrt e\,\nu)$ the change of $P$ equals its gradient pairing up to $O(e\nu^2)$. The product $a'b'$ is $O(e^2)=o(e\nu)$. Cases with dependent rows remain inconsistent, while cases with a nonzero limiting polynomial retain their defect of order $e$. Consequently the least height change in the single-letter model is
$$
(1+o(1))\frac{\sqrt e\,\nu}{3\sqrt2}.
$$
The lower bound follows from the gradient norm. To attain it, move the three heights in the negative coordinatewise sign of the gradient. The initial defect is $e\nu-e^2>0$, and at any fixed factor greater than one times the proposed change it is negative for sufficiently small $H$. A root between these values is realized by the full-rank height equations, with $a',b'\sim e$. The corresponding three original letters give regular acute arcs.

### The native obstruction at every fixed spectral interval ratio

Fix a positive ratio $\lambda=t/s$ and let $s\downarrow0$. Use the canonical positive-product preparation in the published mount, so the three heights are $(x,z,y)$. Put $a=1-p$, $b=1-q$. Exact chord algebra gives
$$
a=x^2-xy-xz+y^2-yz+z^2,\quad
b=x^2+xy+xz+y^2-yz+z^2,\quad
N=x^2+xy-xz+y^2-3yz+z^2=1+d-p-q .
$$
The documented norm estimate makes $x,y,z=O(\sqrt{s\log(1/s)})$. Their scale is also bounded below by the chord identities. The cusp estimates give $a/b\to\lambda$, $a,b\asymp s\log(1/s)$, and $N\asymp s$ for each fixed $\lambda>0$. Every limiting direction therefore lies on $N=0$ with $a,b>0$.

The real conic $N=0$ is irreducible because its symmetric matrix has determinant $-1$. Writing $X=x-z$ and $Y=y-z$ gives $N=X^2+XY+Y^2+2Xz$. When $X=0$ the conic gives $Y=0$, and then $a=0$. All remaining directions are
$$
[x:y:z]=[k^2+k-1:k^2-k+1:k^2+k+1],
\qquad
\lambda=\frac{k^2-k+1}{k^2(k^2+k+1)},\quad k\ne0.
$$
This is the same $k=Y/X$ on the projective chart. There are finitely many real limiting directions for each fixed positive $\lambda$.

The common fixed point reduction from the equal-interval proof applies for total angles at most $1/8$ since all three heights tend to zero. A cyclic subgroup cannot produce an acute right join. For the two noncyclic height row representatives, a singular height matrix imposes a nonzero homogeneous rational linear relation on $(x,z,y)$, so it can survive only at finitely many points of the conic. For an invertible height matrix, the neighboring chord dot product $P$ for the candidate is a rational homogeneous quadratic in $x,z,y$. If $P$ is proportional to $N$ with nonzero factor, its value on the exact spectral data has order $s$, which exceeds the product of the two candidate deficits of order $s^2\log^2(1/s)$. If $P=0$ identically, the product of the two positive deficits again excludes rightness. All other $P$ can vanish only at finitely many limiting conic directions.

Thus the height-preserving obstruction holds at every fixed positive interval ratio outside a finite algebraic set. The proof at $\lambda=1$ separately resolves that ratio. A preliminary exact resultant calculation puts the positive exceptional candidates among the roots of the following polynomial factors, where the variable is $\lambda$.

- $\lambda-3$, $3\lambda-1$, $\lambda-1$
- $\lambda^3-6\lambda^2+5\lambda-4$, $\lambda^3-8\lambda^2+55\lambda-12$, $4\lambda^3-44\lambda^2+129\lambda-52$
- $3\lambda^3-16\lambda^2+265\lambda-400$, $\lambda^3-9\lambda^2+77\lambda-52$, $3\lambda^2-19\lambda+3$
- $4\lambda^3-9\lambda^2+5\lambda-1$, $\lambda^2-7\lambda+1$, $4\lambda^3-5\lambda^2+18\lambda-4$, $112\lambda^3+\lambda^2+7\lambda-3$

The elimination uses $a-\lambda b$ on the conic, after removing factors at $a b=0$. For a singular height matrix it uses the gcd of the substituted left nullspace relations. The list is an upper bound and may include roots with nonreal preimages. The exact replay checks all thirteen factors.

The next cusp term excludes every surviving fixed ratio. Write $\ell=\log(1/s)$ and use $(a/b,N/b)$ as local shape coordinates near each real conic point. They are analytic coordinates. Along the conic the derivative of $a/b$ is
$$
-\frac{2(k^4-k^3+k^2+k+1)}{k^3(k^2+k+1)^2}.
$$
Its numerator apart from the factor $-2$ is $(k^2-k/2)^2+3k^2/4+k+1>0$. Transverse to the conic, $N/b$ has nonzero differential because the conic is nonsingular and $b>0$. Fixing the chart $x-z=-2$ makes the map rational with algebraic Taylor coefficients at each limiting conic point for an exceptional algebraic ratio. Since its derivative is invertible, its local inverse also has algebraic Taylor coefficients.

For fixed $\lambda\ne1$, the cusp expansion gives
$$
\left(\frac{a}{b},\frac{N}{b}\right)
=(\lambda,0)+\frac1\ell
\left(-\lambda\log\lambda,\ (1+\lambda)\log(1+\lambda)-\lambda\log\lambda\right)
+O(\ell^{-2}).
$$
The slope of the vector in parentheses is transcendental for every positive algebraic ratio in the list other than one. Indeed $\lambda$ and $1+\lambda$ are multiplicatively independent for these ratios. The replay checks independence of their absolute field norms where the prime valuations of those norms have rank two. For each listed nonintegral $\lambda$ where the norm test is inconclusive, some finite valuation of $\lambda$ is negative. The same valuation of $1+\lambda$ is equal to that of $\lambda$. Any multiplicative relation would then have opposite exponents, but $\lambda/(1+\lambda)\in(0,1)$. For the monic factor $\lambda^2-7\lambda+1$, the norms are $1$ and $9$, which force the exponent of $1+\lambda$ to be zero. The last inconclusive factor is $\lambda^3-6\lambda^2+5\lambda-4$ with norms $4,16$. Any relation would force $1+\lambda=\lambda^2$, inconsistent with irreducible degree three. The Gelfond–Schneider theorem now gives transcendence of $\log(1+\lambda)/\log\lambda$, and the displayed slope is a nonconstant algebraic affine function of that quotient.

Take any nonzero rational linear height relation or quadratic chord expression after solving the height matrix. Restrict it to the chart $x-z=-2$ and express it with the analytic inverse above. Because the chart is open in the projective plane and the original polynomial is homogeneous, the expressed analytic function is nonzero. Its first nonzero Taylor term at the conic point is a homogeneous polynomial with algebraic coefficients, possibly constant. Its value on the cusp direction is nonzero, since the first coordinate is nonzero and the slope is transcendental. The result has absolute value asymptotic to a positive constant times $\ell^{-j}$ for some fixed integer $j\ge0$. Restoring the physical scale gives an exact nonzero linear discrepancy for a singular height matrix. For a nonsingular height matrix, the chord expression has magnitude comparable to $s\ell^{1-j}$, which exceeds $s^2\ell^2$ for small $s$. The latter bounds the product of the two deficits. An identically zero chord expression has signed defect equal to the negative product of the positive adjacent deficits.

Thus for every fixed $\lambda>0$, including one by the equal-interval proof, the prescribed canonical heights exclude exact short native right joins for sufficiently small $s$. The threshold in $s$ can depend on the ratio.

### Exact single-letter fits with a varying interval ratio

Allow the interval ratio to depend on $s$. Near the limiting shape $[x:y:z]=[1:1:3]$ at $\lambda_0=1/3$, take the purely imaginary anchor $n=-i$ and tangent seed $(x,y,-z)$. Apply the cumulative rotations $(v_1,v_2,v_3)\mapsto(-v_3,-v_1,v_2)$ and $(v_1,v_2,v_3)\mapsto(v_2,v_3,v_1)$. The resulting ordered heights are exactly $(x,z,y)$. Both rotations and the transition from the first rotated vertex to the second are third-turns. In the six-prime address convention the folded sequence is $210$ followed by $55$, and the direct letter is $15$.

For this candidate the adjacent chord dot product is $P=x^2+xy-3xz+y^2-yz+z^2$. In shape coordinates near $(a/b,N/b)=(1/3,0)$ its normalized first term is
$$
\frac{P}{b}=\frac32\left(\frac{a}{b}-\frac13\right)-\frac12\frac{N}{b}
+O\left(\left|\frac{a}{b}-\frac13\right|^2+\left|\frac{N}{b}\right|^2\right).
$$
For the calculation use $(x,y,z)=(k^2+k-1,k^2-k+1,k^2+k+1)-n_0(1,1,1)/4$ with $k=1,n_0=0$ at the limiting point. Then $N=n_0$, and the two candidate deficits divided by $b$ tend to $1$ and $1/3$.

Set $\lambda(s)=1/3+c/\ell$ with $\ell=\log(1/s)$. The $\ell^{-1}$ coefficient of $P/b$ vanishes at $c_*=(8\log2-6\log3)/9$. The normalized product of the two candidate deficits is $O(b)=o(\ell^{-1})$. The two values $c_*-\delta,c_*+\delta$ for any fixed $\delta>0$ therefore give opposite signs of the exact right-join defect for sufficiently small $s$. The local analytic shape inverse selects the positive-product canonical branch near $[1:1:3]$, continuously in $\lambda$. The intermediate value theorem yields an exact fixed-height single-letter right join with
$$
\frac{t}{s}=\frac13+\frac{8\log2-6\log3}{9\log(1/s)}
+o\!\left(\frac1{\log(1/s)}\right).
$$
Both folded angles are positive and tend to zero. The initial and final heights also tend to zero, and each arc is regular for small $s$.

### The seven varying-ratio branches with three single-letter edges

Fix the three heights of a positive-product canonical RH preparation in the published mount. Allow the spectral ratio $t/s$ to vary while it tends to a finite positive limit and the two folded normal angles tend to zero. Exactly seven ratio curves admit exact right joins with each of the two folded edges and the direct edge realized by one of the 64 original letters. The limiting ratios and their first corrections are given below. At all seven curves the first folded physical length changes at leading short-arc order.

Use the conic coordinates $(x,y,z)=(k^2+k-1,k^2-k+1,k^2+k+1)-n(1,1,1)/4$, with $x-z=-2$ and $N=n$. The ordered scalar heights are proportional to $(x,z,y)$. Let $\sigma>0$ be the physical scale of these coordinates, and write $a,b$ for the polynomial expressions for the source deficits in this chart. The actual source deficits are $\sigma^2a,\sigma^2b$ and $\sigma^2\asymp s\log(1/s)$. The limiting $k_0$ is real and nonzero, with ratio $\lambda_0=(k_0^2-k_0+1)/[k_0^2(k_0^2+k_0+1)]$. The chart is available at every limit with both deficits positive, by the conic reduction above.

The finite-radius stabilizer reduction applies along any such sequence. Cyclic triples have three equal overlaps and a positive right-join defect. The other anchors are purely imaginary binary octahedral units, since the angles shrink and the heights tend to zero. A single letter fixes the anchor through a third-turn. The cumulative rotations $A,B$ must therefore belong to opposite nontrivial classes in $A_4/V_4$. This gives 32 pairs for each of the coordinate and face-diagonal height rows.

Write $P$ for the dot product of the adjacent chords, and $a',b'$ for the adjacent deficits in the chart at scale one. For a full-rank height matrix, these are polynomials in $k,n$. The exact right equation is $P=\sigma^2 a'b'$. Of the 48 full-rank pairs, eight give $P=N$, for which $P$ stays of order $1/\log(1/s)$ at every finite positive limiting ratio. For the other pairs the conic roots away from $k=0$ are precisely the first four rows below, each a simple real root. The multiplicities count ordered action pairs at one representative of each height row. Within each of these four rows the pairs have identical polynomials $P,a',b'$.

| Conic factor | Height rank | Pairs | $\lambda_0$ approximately | $m$ |
| --- | ---: | ---: | ---: | --- |
| $k-1$ | 3 | 8 | $0.333333$ | $1/3$ |
| $2k^3+k^2+k+1$ | 3 | 8 | $5.184387$ | $(-336k^2+38k-133)/83$ |
| $2k^3+5k^2+3k+1$ | 3 | 4 | $0.733012$ | $(-630k^2-1297k-300)/59$ |
| $k^3+k^2+k+2$ | 3 | 4 | $1.546097$ | $(-29k^2+32k+1)/83$ |
| $k^2+3k-1$ | 2 | 4 | $0.162041,\ 6.171293$ | $(5k+14)/13$ |
| $k^2-k-1$ with $k=(1+\sqrt5)/2$ | 2 | 4 | $0.145898$ | $(3k-4)/5$ |

At rank two the height equation uses a compatibility relation and leaves one free tangent coordinate $u$ before scaling by $\sigma$. Eight of the 16 rank-two pairs have no real compatible conic point. The relation $x+z-y=0$ gives the two real roots in the fifth row. Modulo the relation at $n=0$, its chord polynomial equals $48k-16+(16k-8)u$ after a possible change of sign of $u$. It has exactly one finite simple root at each compatible point. One deficit is independent of $u$ and the other has degree two. The relation $x-z+y=0$ gives the two roots of the last quadratic. The discriminant of $P$ as a polynomial in $u$ is $448k+128$ at these roots. At the positive root the discriminant is positive and yields two simple tangent branches on the same ratio curve. At the negative root it is negative. Here the leading quadratic coefficients of $P,a',b'$ in $u$ are $16,8,8$. In both rank-two cases, the shrinking of the chords implies $\sigma u\to0$ since at least one chord has a nonzero coefficient of $u$. An unbounded $u$ then cannot satisfy $P=\sigma^2a'b'$. In the affine case the quotient $\sigma^2a'b'/P$ is $O(\sigma^2|u|)$ and in the quadratic case it is $O(\sigma^2u^2)$.

For each row let $m$ be the derivative of $a/b$ along the conic-root continuation with respect to $N/b$ at the listed point. At rank three the continuation uses $P=0$ to first order. At rank two it uses the exact height compatibility equation. Differentiating the chart gives the values in the table. The cusp expansion and its derivative give $(a/b,N/b)=(\lambda,0)+O(1/\log(1/s))$ in $C^1$ with respect to $\lambda=t/s$ on compact positive intervals. In the chart the inverse is analytic and $\sigma^2$ is the actual second deficit divided by $b$, so $\sigma^2$ and its $\lambda$ derivative are $O(s\log(1/s))$. The simple constraint roots then give exactly one local ratio for every sufficiently small $s$. At rank two the simple $u$ roots lift on that curve. The nonzero adjacent height gaps in the chart are $-2$ and $2k_0$, so all resulting legs are positive. Their vertices and arcs converge toward regular waist anchors.

Writing $\ell=\log(1/s)$ and $E(\lambda_0)=(1+\lambda_0)\log(1+\lambda_0)-\lambda_0\log\lambda_0$, every ratio curve satisfies
$$
\lambda(s)=\lambda_0+
\frac{\lambda_0\log\lambda_0+mE(\lambda_0)}{\ell}
+o(\ell^{-1}).
$$
In particular $k_0=1$ gives the curve near one third constructed above.

The symbolic replay verifies that $a'\ne a$ at each full-rank root by polynomial gcd. At each rank-two root it verifies that the equations for height compatibility, $P=0$, and $a'=a$ have no common solution. These tests preserve the real branches and also exclude equality over the algebraic closure. For any actual branch the first-leg height difference at scale one is $2$ in absolute value. Near a waist anchor the inverse-Gauss metric has squared scales $1/2$ in the height direction and $\rho_0^2$ in the angular directions. Thus the two first-leg lengths divided by $\sigma$ tend respectively to
$$
\sqrt{2\rho_0^2 a+(1/2-\rho_0^2)4}
\quad\text{and}\quad
\sqrt{2\rho_0^2 a'+(1/2-\rho_0^2)4}.
$$
They differ by a nonzero constant. The first reset-log reading also changes by $\sigma^2(a'-a)+o(\sigma^2)$. The repaired folded sum equals the direct reading exactly by the right overlap law. The preceding continuous fixed-height minimization has error of order $\sqrt{s/\log(1/s)}$ on these curves. Indeed its spectral scale has this order, and its additional rank scale is bounded by $\kappa\sqrt{\alpha\beta}=O(\sqrt{s/\log(1/s)})$ for the comparable intervals here. The single-letter fit has physical error of order $\sqrt{s\log(1/s)}$ already in the first leg.

### Directed Hopf reading on the curve near one third

For the mounted spectral data and the $210,55,15$ fit, the imaginary volumes are $\sigma^2 w V_{\rm RH}$ and $\sigma^2 W V_{\rm fit}$, where $w,W=1+O(\sigma^2)$ are the respective magnitudes along the imaginary anchor. The two quadratic factors $V_{\rm RH},V_{\rm fit}$ have values $8,-8$ at $(k,n)=(1,0)$. At the $\pi/2$ calibrated Hopf port the centered probability is the volume divided by eight, up to $O(\sigma^4)$, since the product of the three imaginary norms and the Bargmann modulus are both $1+O(\sigma^2)$. Therefore the directed spectral probability minus the fitted probability is $(2+o(1))\sigma^2$.

Quaternion conjugation fixes all heights, reverses the imaginary volume and exchanges the two Hurwitz factors of each native letter. Apply it to the fit to compare the same orientation. The exact replay gives
$$
V_{\rm RH}+V_{\rm fit}=(k-1)(12k^2+4k-3n+4).
$$
On the fit, $k-1=n/12+O(n^2+\sigma^2)$ by the right equation. The probability difference after this reflection is $(5/24+o(1))\sigma^2n$. Since $\sigma^2n=1+d-p-q\sim sE(1/3)/(2M)$, it is asymptotic to $5sE(1/3)/(48M)$.

### All short adaptive right joins in the composite native group

Under the same fixed-height conditions and with $t/s$ tending to a finite positive limit, allowing the 288 signed native actions gives 19 distinct local interval-ratio curves with 17 distinct limiting ratios. Seven curves admit three single-letter edges. The other 12 come from 11 full-rank conic roots and one rank-two compatibility curve. No branch retains the leading terms of both source leg lengths.

Use the scale-one chart and the equation $P=\sigma^2a'b'$ of the single-letter analysis. The remaining 156 ordered pairs across the two height rows consist of six rank-one coordinate-row systems, 72 rank-two coordinate-row systems, 30 rank-two face-diagonal systems and 48 full-rank face-diagonal systems. A pair with three single-letter edges was already included exactly when its two cumulative actions had opposite nonzero classes in $A_4/V_4$. The remaining pairs use at least one composite action at the common anchor.

In the full-rank systems the exact replay groups the nonzero real conic roots into the following factors. Each real root is simple and determines one local ratio curve. Pairs in the same row give the same tuple $P,a',b'$. The column $m$ has the meaning from the single-letter calculation, so the first logarithmic shift is $\lambda_0\log\lambda_0+mE(\lambda_0)$.

| Conic factor | Number of real roots | $m$ |
| --- | ---: | --- |
| $2k^3-k^2-k-1$ | 1 | $(836k^2-798k-308)/139$ |
| $k^2+k-1$ | 2 | $0$ |
| $4k^3+7k^2+3k+1$ | 1 | $(-4408k^2-5642k-52)/283$ |
| $2k^3+5k^2+k-1$ | 3 | $(2516k^2+4960k-1033)/458$ |
| $k^2-k-1$ | 2 | $(3k-4)/5$ |
| $k^3+k^2-k-2$ | 1 | $(-213k^2-107k+433)/118$ |
| $k^3-k^2+3k-4$ | 1 | $(-1375k^2+5759k-129)/9268$ |

Both roots of $k^2+k-1$ have $\lambda_0=1$. Here the exact chord expression is $P=(4k^2-n)x$ and $a/b-1=-2x(y+z)/b$. At a right fit substitute $x=\sigma^2 a'b'/(4k^2-n)$ and let $b_{\rm RH}=\sigma^2 b$ be the second source deficit. The replay gives the limiting coefficient
$$
\frac{(a/b)-1}{b_{\rm RH}}\longrightarrow -4k_0-7 .
$$
As $a/b$ equals one when $t/s=1$, and its derivative in $t/s$ tends uniformly to one, the same limit holds for $(t/s-1)/b_{\rm RH}$. This separates the two curves at the common limiting ratio. The positive root of $k^2-k-1$ shares its limiting ratio and first logarithmic drift with the single-letter rank-two curve. Its exact condition is $(4k^2-n)(x-z+y)=\sigma^2 a'b'$, while the single-letter rank-two compatibility equation is $x-z+y=0$. Because the legs are positive, these two curves are distinct. The remaining ratio factors are distinct irreducible factors in the replay.

No rank-one system has a compatible limiting point with $k\ne0$. Rank-two compatibility can hold only near $k=1$ or $k=-1$. At $k=1$ the compatibility equation fixes $k$ exactly and $P=n-4<0$. At $k=-1$ all the surviving systems have the same equation $n=4k(k+1)$. It gives limiting ratio three and $m=-3$. The finite free-parameter roots come from the following table, after changing the sign of $u$ where needed.

| Height row | Limiting polynomial $P(u)$ | Ordered pairs |
| --- | --- | ---: |
| Coordinate | $2(3u+7)$ | 8 |
| Coordinate | $2(u-1)(u+2)$ | 8 |
| Face diagonal | $8$ | 2 |
| Face diagonal | $4(4u+13)$ | 4 |
| Face diagonal | $4(4u^2+18u+19)$ | 4 |

Each nonconstant polynomial has simple real roots. They continue on the same compatible ratio curve, and the adjacent height gaps give positive legs. In the affine cases, one deficit is independent of $u$ and the other is quadratic in $u$. A root with unbounded $u$ would force $\sigma^2|u|$ to stay away from zero, impossible since the original tangent must shrink. In the quadratic cases the quotient of the leading coefficients in $\sigma^2a'b'/P$ is nonzero, giving a positive limit for $\sigma^2u^2$ at an unbounded root. In the face-diagonal constant case the product has degree two in $u$ and gives the same obstruction. The exact replay verifies the three corresponding limiting squared tangent norms $1,3/2,1/5$. They also exceed the finite-radius bound $5/192$ at total normal angle at most $1/8$.

The exact polynomial gcd tests exclude $a'=a$ and $b'=b$ simultaneously at every full-rank root. At every compatible rank-two root, adding these two equations to $P=0$ gives the unit ideal. Hence at least one of the adjacent normal angles and at least one of the actual leg lengths have a nonzero difference at order $\sigma\asymp\sqrt{s\log(1/s)}$, using the fixed-height waist metric comparison. The conclusion combines the 12 new curves with the seven single-letter curves and applies to sequences with a finite positive limiting ratio.

### Exact native fits at the two extreme RH ratios

Use the prescribed heights of the positive-product canonical RH preparations, in the same mount as above. Allow all 288 signed native actions and give the fitted pair of folded arcs total normal angle at most $1/8$. There are exactly two short right-fit ratio curves at $t/s\to0$ and four at $s/t\to0$. The folded word $105,110$ and direct address $5$ give the only curve at either extreme with one original letter on each edge.

Let $h=\max(t,s)$, $g=\min(t,s)/h$, $\ell=\log(1/h)$, $m=\log(1/g)$, and let $b_d,a_s$ be the dominant and small source deficits. Write $N=1+d-p-q$. The uniform cusp and its derivative give
$$
b_d\sim\frac{h\ell}{2M},\qquad \frac{a_s}{b_d}\sim g(1+m/\ell),\qquad
\frac{N}{a_s}\sim\frac m{\ell+m},\qquad \frac{a_s-N}{b_d}\sim g.
$$
Indeed $2E=t\log(1+s/t)+s\log(1+t/s)=gh(m+1+O(g))$ and $MN-E=O(gh^2)$. Also $M(a_s-N)=U(h+gh)-U(h)\sim gh\ell/2$ with $U=M-K$.

For $t$ short, the exact source forms have $a_s$ equal to half the sum of squared coordinate differences and $a_s+b_d=2(x^2+y^2+z^2-yz)$. Hence $a_s/b_d\to0$ forces the imaginary direction to the positive axis $x=y=z$. Use $X=x$, $\xi=y/X-1$ and $\zeta=z/X-1$. For $s$ short, apply $(x,y,z)\mapsto(-x,z,y)$ to the source forms, exchanging the adjacent deficits and preserving $N$. Use $X=-x$, $\xi=z/X-1$, $\zeta=y/X-1$. The **actual height triples** in the two charts are $X(1,1+\zeta,1+\xi)$ and $X(-1,1+\xi,1+\zeta)$. Both charts satisfy
$$
B=4+2\xi+2\zeta+\xi^2-\xi\zeta+\zeta^2,\quad
X^2=b_d/B,\quad \xi^2+\zeta^2-\xi\zeta=a_s/X^2,\quad
2(1+\xi)\zeta=(a_s-N)/X^2.
$$
Thus $X^2\sim h\ell/(8M)$, $\xi\sim\pm 2\sqrt{g(1+m/\ell)}$ and $\zeta\sim2g>0$, uniformly as $g,h\downarrow0$. The two norm roots from the inverse products straddle the product midpoint. The ratio of the two positive coordinates in the short-first chart increases strictly through one at this midpoint. Since $\zeta=o(|\xi|)$, the two roots give opposite signs of $\xi$.

### Candidate count and ratio scales

The finite-radius stabilizer argument again applies. The three distinct heights exclude coincident vertices. Cyclic triples have equal overlaps, which cannot obey the strict product rule. The two noncyclic height rows are $(1,0,0)$ and $(1,1,0)/\sqrt2$. Any singular height system imposes a nonzero affine relation in $\xi,\zeta$, whose leading nonzero term dominates since $\zeta>0$ and $\zeta=o(|\xi|)$. For each nonsingular system solve for its tangent linearly in the scale-one heights. Let $P$ be the chord dot product from the join and $a',b'$ the two adjacent half-squared chords at scale one. The exact right condition is $P=X^2a'b'$.

The symbolic replay checks every ordered pair among the eleven nonidentity tetrahedral rotations for both rows. It rejects a nonzero constant in $P$ or a negative $P$. Every other rejected case has $a'b'=O(\xi^2)$ and has either a nonzero $\xi$-linear term in $P$, $P\gtrsim\xi^2$, or $P=N/X^2$. The quadratic lower bounds use $\zeta/\xi^2\le1/2+o(1)$. In the last case $P/\xi^2\sim N/a_s\asymp m/(\ell+m)\gg X^2$. These cases cannot satisfy the right equation. The table gives the distinct remaining exact systems at the face-diagonal anchor $-(i+j)/\sqrt2$. A signed permutation specifies its signed output selection.

| Short interval | First cumulative rotation | Second cumulative rotation | $P_\xi(0,0)$ | $a'(0,0)b'(0,0)$ |
| --- | --- | --- | --- | --- |
| $t$ | $(-1,2,-3)$ | $(-3,-1,2)$ | $4$ | $8$ |
| $t$ | $(-3,1,-2)$ | $(-3,-1,2)$ | $2$ | $8$ |
| $s$ | $(-3,-1,2)$ | $(-3,1,-2)$ | $-2$ | $8$ |
| $s$ | $(-3,-1,2)$ | $(2,3,1)$ | $4$ | $12$ |
| $s$ | $(-3,1,-2)$ | $(-1,2,-3)$ | $0$ | $84$ |

In rows one through four write $c=a'(0,0)b'(0,0)/P_\xi(0,0)$. A root forces $\xi\sim cX^2$, hence $m/\ell\to2$ by taking logarithms and $g\sim c^2 h^2\ell^2/(768M^2)$. Conversely, set $g=C h^2\ell^2$ and choose $\operatorname{sgn}\xi=\operatorname{sgn} c$. The signed defect divided by $h\ell$ tends uniformly to $2|P_\xi(0,0)|\sqrt{3C}-a'(0,0)b'(0,0)/(8M)$. Its opposite signs across the proposed positive constant give a root by continuity.

In row five $P=2\zeta(1+\zeta)$, so $g\sim 21h\ell/(8M)$. Relative brackets about this constant give a root for each sign of $\xi$. The exact equation rewrites as
$$
\frac{a_s-N}{b_d^2}=\frac{a'b'(1+\xi)}{(1+\zeta)B^2}
=21/4+9\xi+O(\xi^2).
$$
Its left side strictly increases with $g$, giving distinct ratios for the two signs.

For uniqueness differentiate the two source form equations in $\xi,\zeta$ at fixed $h$. Their right-hand ratios $a_s/b_d$ and $(a_s-N)/b_d$ have logarithmic derivatives tending to one by the cusp derivative. The Jacobian has diagonal $2\xi+O(\xi^2),2+O(\xi)$ and off-diagonal $O(\xi),O(\zeta)$, respectively. Therefore $g\xi_g\sim \xi/2$, $g\zeta_g\sim\zeta$ and $g(X^2)_g=O(X^2|\xi|)$. The signed defect has a strict derivative of fixed sign in each root bracket, by the $\xi$ derivative in the first four rows and the $\zeta$ derivative in the fifth. Necessity of the ratio scales places all extreme solutions in these brackets.

The exact signed matrices in row four give $105,110$ and direct $5$. Every fitted smaller leg has order $\sqrt{h\ell}$, while the corresponding source leg has order $(h\ell)^{3/2}$ in rows one through four and $h\ell$ in the fifth. These are also the actual length orders since the arcs remain near the waist, where the inverse-Gauss speed is uniformly bounded above and below. The exact finite replay is `native-rh-extreme-ratio-linear-fits.py`.

The calibrated directed Hopf reading also separates the spectral triangle from row four. The unnormalized signed imaginary determinants, divided by $wX^2$ and $WX^2$ respectively, are
$$
\xi^2-\xi\zeta-\zeta^2-2\zeta,\qquad
-2\sqrt2\,\xi^2-2\sqrt2\,\xi\zeta-4\sqrt2\,\xi .
$$
Here $w,W\to1$ are the source and fit radial coordinates, and the replay verifies both determinant identities. On this curve $\xi\sim3X^2$ and $\zeta/\xi^2\to1/6$. The source determinant is asymptotic to $6X^6$ and the fitted determinant to $-12\sqrt2\,X^4$. The three imaginary norms and the modulus of the oriented cyclic product tend to one. At phase $\pi/2$ and unit visibility the source port probability minus the fitted probability is therefore asymptotic to $(3\sqrt2/2)X^4$. Quaternion conjugation changes the sign of the fit determinant and preserves its magnitude, so the absolute gap has the same first term after reflection.

In the common ambient registration the intrinsic tangent transport around each normal triangle has rotation magnitude equal to its spherical area. At the joining vertex, for adjacent angular lengths $a,b$ and angle $\gamma$, the area $\Phi$ satisfies $\tan(\Phi/2)=\tan(a/2)\tan(b/2)\sin\gamma/[1+\tan(a/2)\tan(b/2)\cos\gamma]$. The spectral join has $\cos\gamma=o(1)$ by the uniform residual Gram bound. Its two deficits are asymptotic to $4X^2$ and $9X^6$, so $\Phi_{\rm RH}\sim6X^4$. The fitted join has $\gamma=\pi/2$ and deficits asymptotic to $2X^2$ and $6X^2$, so $\Phi_{\rm fit}\sim2\sqrt3 X^2$. These different rotation magnitudes distinguish the intrinsic holonomies under any orthogonal frame identification.

### Intrinsic and spin transport on all short RH right fits

For the prescribed-height canonical RH preparations, every short native right fit from the preceding classifications changes the intrinsic closed-loop rotation angle. This holds on all nineteen finite-positive-ratio curves and all six extreme-ratio curves, including each gate realization on a curve. A change in this angle also changes the conjugacy class of its continuous spin lift.

The folded route followed by the reversed direct arc is a triangle of normals. The ambient parallel transport along the inverse-Gauss arcs agrees with round parallel transport along those normal arcs. The intrinsic rotation magnitude $\Phi$ is the area of the normal triangle. For adjacent normal angles $\alpha,\beta$ and interior angle $\gamma$ at the join, the exact spherical identity gives
$$
\tan(\Phi/2)=\frac{\tan(\alpha/2)\tan(\beta/2)\sin\gamma}
 {1+\tan(\alpha/2)\tan(\beta/2)\cos\gamma}.
$$
The spin lift starts at the identity along the path. On the shrinking loops its scalar part is $\cos(\Phi/2)$. [Intrinsic transport of inverse-Gauss arcs](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)

For a finite positive limiting ratio, use the scale-one conic chart from the classification. The source deficits are $\sigma^2a,\sigma^2b$ and the fitted deficits are $\sigma^2a',\sigma^2b'$. Here $\sigma^2n=1+d-p-q$ for the source overlaps and $\sigma^2=o(n)$ by the RH cusp. The source interior cosine is
$$
\frac{d-pq}{\sqrt{1-p^2}\sqrt{1-q^2}}=O(n).
$$
The fitted cosine is zero. Since all four scale-one deficits have positive limits, the angle formula gives
$$
\Phi_{\rm fit}-\Phi_{\rm RH}
=\sigma^2\bigl(\sqrt{a'b'}-\sqrt{ab}\bigr)+O(\sigma^2 n^2+\sigma^4).
$$
In particular the source angle has no term linear in the interior cosine at order $\sigma^2n$.

The exact finite replay substitutes $n=0$ into the chord equation $P=0$ for every full-rank height system. For each real nonzero limiting root it checks the irreducible factor against $a'b'-ab$. In the rank-two systems it also imposes the height compatibility polynomial and the limiting free-coordinate equation. The only equal leading products are the full-rank root $k=1$ and eight equivalent coordinate-row solutions at $k=-1$ with the corresponding finite free-coordinate root. In both cases the limiting product is $48$. The exact checks are recorded in `native-rh-transport-angles.py`.

At $k=1$, differentiating the full-rank equation $P=\sigma^2a'b'$ gives the first-order displacement $k-1=n/12+o(n)$. Along this displacement the product difference is $-4n+o(n)$. In the rank-two case, differentiate the compatibility equation $n=4k(k+1)$ and then the free-coordinate equation $P=0$ at the indicated root. The derivatives give $k+1=-n/4+o(n)$ and $a'b'-ab=-12n+o(n)$. The term $\sigma^2a'b'$ contributes $o(n)$ in both computations. Dividing the product differences by the sum of their square roots gives
$$
\Phi_{\rm fit}-\Phi_{\rm RH}\sim
\begin{cases}
-\sigma^2n/(2\sqrt3), & k=1,\\
-\sqrt3\,\sigma^2n/2, & k=-1\text{ with equal leading products}.
\end{cases}
$$
Thus the repeated leading products still give strictly different rotation angles on the short curves. The other finite limits have a nonzero difference already at order $\sigma^2$.

For the extreme ratios use the positive scale $X$ and the variables $\xi,\zeta$ of the axis charts. In both charts the dominant source deficit is asymptotic to $4X^2$ and the smaller one to $X^2\xi^2$. The uniform RH residual Gram estimate gives $\cos\gamma\to0$, so $\Phi_{\rm RH}\sim 2X^2|\xi|$. The fitted join is exactly right and has positive limiting scaled deficits, so $\Phi_{\rm fit}\sim X^2\sqrt{a'(0,0)b'(0,0)}$. The following coefficients use the order of the five systems in the extreme-ratio classification.

| System | Source angle equivalent | Fitted angle equivalent |
| --- | --- | --- |
| 1 | $4X^4$ | $2\sqrt2\,X^2$ |
| 2 | $8X^4$ | $2\sqrt2\,X^2$ |
| 3 | $8X^4$ | $2\sqrt2\,X^2$ |
| 4 | $6X^4$ | $2\sqrt3\,X^2$ |
| 5, either sign | $4\sqrt{42}\,X^3$ | $2\sqrt{21}\,X^2$ |

For the first four systems $\xi/X^2$ tends to $2,4,-4,3$, respectively. In the fifth system $g\sim21X^2$ and $\log(1/g)/\log(1/h)\to1$, so $\xi^2\sim168X^2$. These scales give the stated source coefficients. In every extreme case the distinct rotation magnitudes also distinguish the spin lifts under any orthogonal identification of the tangent frames.

### A uniform four-station RH obstruction to one-join transport

Take four successive stations at times $0,t_1,t_1+t_2,T=t_1+t_2+t_3$, with all $t_i>0$. Realize their normalized complete RH kernel as the signed Gram matrix of four unit quaternions $Q_0,Q_1,Q_2,Q_3$. Write $e_i=1-K(t_i)/M$ and $e=1-K(T)/M$. Mount the initial normal on the regular waist. For sufficiently short $T$ all prescribed minor normal arcs and their inverse-Gauss lifts stay in the regular belt.

Close the three-leg route by the reversed direct arc. Use the positive short-edge Spin lift on each edge in the path order $Q_0,Q_1,Q_2,Q_3,Q_0$. In a positively oriented tangent frame at $Q_0$, write the product as $(w,\mathbf v)$ and denote the unit departure tangent of the direct arc by $\hat n$. Uniformly over all positive $t_i$ with $T\downarrow0$,
$$
|\mathbf v\cdot\hat n|\sim\frac12\sqrt{\frac{e_1 e_2 e_3}{e}},
\qquad e\sim e_1+e_2+e_3 .
$$
Every two-leg route using minor normal arcs and the same signed endpoints has its return Spin vector orthogonal to $\hat n$. Thus the principal relative rotation angle is at least $2\arcsin|\mathbf v\cdot\hat n|$, which is strictly positive for every sufficiently short strict partition. This includes two-leg comparisons with one right join and the same direct logarithmic clock.

To prove the uniform estimate, set $\Delta_i=Q_i-Q_{i-1}$. The edge Gram entries are $\|\Delta_i\|^2=2e_i$. For two disjoint positive intervals of lengths $a,b$ with separation $d\ge0$, their increment inner product is
$$
\langle\Delta_i,\Delta_j\rangle
=-\frac1M\int_0^a\int_0^b K''(d+u+v)\,du\,dv .
$$
The cusp gives $K''(x)=1/(2x)+O(1)$. Integrating the singular term at $d=0$ gives $E(a,b)\le(\log2)\sqrt{ab}$, and increasing $d$ decreases that singular contribution. The normalization divides by $2\sqrt{e_ie_j}\gtrsim \sqrt{ab\log(1/a)\log(1/b)}$. Thus the normalized off-diagonal entries of the increment Gram matrix are $O(1/\log(1/T))$, uniformly in the ratios of the three intervals. Also $U=M-K$ is increasing and concave at short times, so $|\langle Q_0,\Delta_i\rangle|\le e_i$. The Gram matrix of $Q_0$ and the three normalized increments tends uniformly to the identity. This proves positive definiteness of the four-station Gram matrix for small $T$ and
$$
|\det(Q_0,Q_1,Q_2,Q_3)|\sim\sqrt{8e_1e_2e_3}.
$$
Summing the three increments proves the formula for $e$. With $c_i=1-e_i$ and $c=1-e$, the exact axial component formula is
$$
\mathbf v\cdot\hat n=\frac{(1+c)\det(Q_0,Q_1,Q_2,Q_3)}
{2\sqrt{(1+c)\prod_i(1+c_i)}\sqrt{1-c^2}}.
$$
The four-vertex identity applies with the cross overlaps free. For an explicit uniform error, put $\ell_T=\log(1/T)$, $s_e=\sum_i e_i$, and $b_T=(\log2+2T)/(\ell_T-2|c_0|-2)$ with $c_0$ the cusp coefficient. The off-diagonal increment correlations are in $[-b_T,0]$, hence $(1-2b_T)s_e\le e\le s_e$. If $C$ is their $3\times3$ normalized Gram and $\alpha$ is their normalized coupling to $Q_0$, then $\|\alpha\|^2\le s_e/2$. The four-dimensional normalized determinant $\mathcal D=\det C-\alpha^{\mathsf T}\operatorname{adj}(C)\alpha$ is between $1-[3b_T^2+2b_T^3+(s_e/2)(1+2b_T)^2]$ and one. The lower bound follows by expanding $\det C$ and bounding the norm of its adjugate. The upper bound is Hadamard's inequality. The exact ratio of the axial magnitude to $\tfrac12\sqrt{e_1e_2e_3/e}$ is $\sqrt{\mathcal D/\prod_i(1-e_i/2)}$. Thus the relative error is $O(\ell_T^{-2}+e)$ even when a leg shrinks faster than any power of $T$. [Exact four-vertex Spin formula](appendix-g-reflected-route-transport.md)

The two-leg loop lies in a great two-sphere through the direct arc. Its Spin vector is perpendicular to that two-sphere in the initial tangent space, and therefore to $\hat n$. For a unit quaternion of the form $(u,\mathbf a)$ with $\mathbf a\cdot\hat n=0$, the absolute scalar part of its relative product with $(w,\mathbf v)$ is bounded by $\sqrt{1-(\mathbf v\cdot\hat n)^2}$ by Cauchy–Schwarz. Taking twice the inverse cosine gives the relative rotation bound.

### Sharp comparison at fixed positive station fractions

Suppose $t_i/T\to r_i>0$, $\sum_i r_i=1$. Minimize the relative rotation angle over all continuously selectable two-leg right joins with the same endpoints and direct logarithmic clock. Write $S_2=\sum_{i<j}r_ir_j$, $S_3=r_1r_2r_3$, and $x_+=\max(0,x)$. The minimum $\Psi_{\min}$ satisfies
$$
\frac{\Psi_{\min}}e\longrightarrow
\sqrt{S_3+\bigl(\sqrt{S_2-S_3}-1/2\bigr)_+^2}.
$$

In the oriented quaternion frame with $Q_0=1$, let $\delta_i$ be the imaginary increments along the three legs and let $\delta_4=-\sum_{i=1}^3\delta_i$ close the route. Each $\delta_i$ is $O(\sqrt e)$. To second order, the imaginary part of the $j$th short-edge lift is $\delta_j/2+\sum_{i<j}\delta_i\times\delta_j/2$. Later lifts multiply on the left, so the multiplication terms contribute $-\sum_{i<j}\delta_i\times\delta_j/4$. The linear terms sum to zero. The terms involving $\delta_4$ sum to $(\sum_{i=1}^3\delta_i)\times\delta_4=0$. Hence
$$
\mathbf v=\tfrac14\sum_{1\le i<j\le3}\delta_i\times\delta_j+O(e^{3/2}).
$$
The normalized increments converge to an orthonormal triple in Gram data. Hence $\|\mathbf v\|/e\to\sqrt{S_2}/2$ and the previous axial identity gives $|\mathbf v\cdot\hat n|/e\to\sqrt{S_3}/2$. The transverse radius divided by $e$ tends to $\sqrt{S_2-S_3}/2$.

The two-leg right family has every transverse direction of its Spin vector. Its magnitude ranges from zero as a limit to $\sin\theta_{\max}$, with $\tan\theta_{\max}=(1-\sqrt c)/(1+\sqrt c)$ attained at equal legs. This follows from the right-triangle half-excess and the free circle of waypoints about the endpoints. In particular $\theta_{\max}\sim e/4$. For fixed positive station fractions the target transverse radius is positive at order $e$. A best two-leg comparison aligns that direction and uses the target transverse magnitude up to the cap at leading order. The near-identity relative rotation angle is twice the Euclidean difference of the Spin vector parts up to $O(e^2)$, uniformly in this disk. Minimizing the distance to the disk gives the displayed limit. The endpoint mounts can be taken within the same regular belt since both comparison legs have angles at most the direct angle.

The cap is active at leading order when $S_2-S_3>1/4$. Expanding the product and using $\sum_i r_i=1$ gives $\prod_i(1-r_i)=S_2-S_3$. Thus the cap adds a transverse discrepancy precisely when this product exceeds $1/4$.

The same asymptotic comparisons apply to an exact two-right-join repair of the three-leg route. Set $\tau_i=-\log(1-e_i)$ and multiply all three $\tau_i$ by $\lambda=-\log c/\sum_i\tau_i$. The new cosines $\widetilde c_i=\exp(-\lambda\tau_i)$ have product $c$, and $\lambda\to1$ uniformly. Each new deficit is therefore asymptotic to its own $e_i$, even if it is much smaller than $e$. These cosines have a positive definite product Gram realization. Start at a unit $Q_0$ and at step $i$ take the next vertex to be $\widetilde c_i$ times the preceding vertex plus $\sqrt{1-\widetilde c_i^2}$ times a unit vector perpendicular to all earlier vertices. The inner products on every contiguous block are the products of its cosines, so the two interior joins are right in the normal metric. A rotation fixing $Q_0$ aligns the last vertex to the original signed $Q_3$. The resulting loop has the same endpoint clock and the same asymptotic axial and transverse radii. Its sharp best one-join comparison consequently has the same leading relative angle.

The axial magnitude of the repair differs from that of the spectral route at the next order. For fixed positive limiting fractions, let $H(r)=-\sum_i r_i\log r_i$ and $\ell=\log(1/T)$. The cusp gives $\sum_i e_i-e\sim TH(r)/(2M)$, so $\lambda=1-H(r)/\ell+o(1/\ell)$. The normalized spectral increment Gram matrix, including $Q_0$, has diagonal one. Its off-diagonal entries are $O(1/\ell+\sqrt e)$, so its determinant is $1+O(\ell^{-2}+e)$. The repair has exact squared volume $\prod_i(1-\widetilde c_i^2)$, and each repaired deficit divided by its spectral deficit equals $\lambda(1+O(e))$. The axial identity has the same direct overlap in both cases and its ratio of other denominator factors is $1+O(e)$. Writing $z_{\rm RH}$ and $z_{\rm repair}$ for the absolute axial components, this gives $z_{\rm repair}/z_{\rm RH}=\lambda^{3/2}(1+O(\ell^{-2}+e))$ and
$$
z_{\rm RH}-z_{\rm repair}\sim \frac{3H(r)\sqrt{S_3}}{8M}T .
$$
The magnitude discrepancy persists under independent rotations about the common departure direction. For the native repair below with limiting ratios $1:2:1$, the coefficient is $9\log 2/(64\sqrt2\,M)$.

### RH clock schedules on the two exact native branches

The local classification of strict short native product-Gram paths gives two normal two-right-join families. One has limiting adjacent deficits in ratio $1:2:1$. The other has two equal outer deficits and a middle leg that shrinks cubically in the outer angular scale. Both middle adjoint actions are half-turns. We use these established families to select RH station schedules whose repaired Gram matrices are realized by exact signed native actions. [Local native classification](appendix-g-matched-clock-prime-readouts.md)

For the comparable family take a tangent seed $\sqrt{s}(1,k,z)$, with cumulative tetrahedral rotations given by the signed output selections $I,(-3,1,-2),(3,-1,-2),(-1,-2,3)$. The known branch in these coordinates has $k=1+s/2+O(s^2)$ and $z=3s/2+O(s^2)$. Its scaled half-squared chords $(a_1,a_2,a_3)$ tend to $(1,2,1)$ and $a_1=a_3$ exactly. Left multiplication by $\bar i$ mounts the station normals near the waist. The signed gate matrices in this mount give the successive interstation words $(39),(15,210),(15)$ in application order. Arc lengths and transport use the minor normal arc between each pair of stations. The middle word specifies the action between those stations. The replay independently checks the equations and the mounted matrices.

### Selecting RH intervals for the native repair

The direct native deficit on this branch is $2s(1+k^2)$, which has derivative four at $s=0$. For every sufficiently short RH span $T$, choose the unique small $s$ on the branch with $2s(1+k(s)^2)=1-K(T)/M$. Its outer clocks agree exactly. If their common value is $L_1=-\log(1-sa_1)$ and the middle clock is $L_2=-\log(1-sa_2)$, then $L_2/L_1=2+O(s)$.

Write the source clock on an interval of size $u$ as $\tau(u)=-\log(K(u)/M)$. For two equal outer RH intervals of size $a$ and a middle interval of size $b=T-2a$, the function $\tau(b)/\tau(a)$ increases continuously from zero to infinity as $b$ increases from zero to $T$. Choose its unique solution at $L_2/L_1$. Normalizing all three source clocks by their sum and rescaling to $-\log(K(T)/M)$ now gives exactly the three native clocks. Their all-subpath product therefore gives exactly the repaired RH Gram matrix. The RH cusp gives $b/a\to2$ and
$$
\frac ba=2+\frac{2\log2}{\log(1/a)}+o\!\left(\frac1{\log(1/a)}\right).
$$
Indeed for bounded positive $u=b/a$ the clock quotient is $u-u\log u/\log(1/a)+o(1/\log(1/a))$, while $s=O(T\log(1/T))$. This supplies a discrete exact normal two-right-join family for the repaired four-station RH clock, with fractions tending to $(1/4,1/2,1/4)$.

The cubic-middle family also has equal outer clocks. Use its first interior tangent vertex $(x,y,z)$ and the successive tangent directions $(z,x,y)$, $(x,y,z)$, $(x,-y,-z)$, $(z,-x,-y)$. In this choice $z\sim-x^3/2$ and $y\sim x^5/4$ by the known branch equations. The same waist mount gives the exact signed words $(15),(39,15),(210)$. The direct deficit is $2(x^2+y^2)$ and hence is locally invertible as a function of $x^2$. Match it to $e=1-K(T)/M$ as before. The two outer deficits are asymptotic to $x^2$ and the middle deficit is asymptotic to $x^6/2$. Therefore the ratio of the middle clock to an outer clock is asymptotic to $e^2/8$.

Again the monotone clock quotient gives a unique symmetric RH time partition. Let $g=b/a$, $\ell=\log(1/a)$ and $m=\log(1/g)$. Here $g\to0$, $a\sim T/2$ and $\tau(b)/\tau(a)\sim g(1+m/\ell)$. The required quotient $e^2/8$ is asymptotic to $a^2\ell^2/(8M^2)$. Taking logarithms gives $m/\ell\to2$ and hence
$$
b\sim\frac{T^3\log^2(1/T)}{192M^2}.
$$
Thus both geometric branches give discrete repairs of the complete RH clock law for every sufficiently small span. Their station schedules have different asymptotic scales.

On this thin repaired branch the least relative rotation against any continuous one-right-join route with the same endpoints and direct clock is asymptotic to $e^2/8$. Its axial Spin magnitude is asymptotic to $e^2/16$ by the product Gram determinant. To check sharpness, put $\delta=1-c_2=O(e^3)$ and $c=1-e$. The product rule and equal outer cosines give the squared scalar part
$$
w^2=\frac{(1+\sqrt{c/(1-\delta)})^2(2-\delta)}{4(1+c)}.
$$
At $\delta=0$ this is the squared scalar part of the balanced two-leg comparator at its maximal transverse radius. As a function of $\delta$ its derivative there is $O(e)$, so its change is $O(e^4)$. Removing the squared axial component also changes the squared transverse radius by only $O(e^4)$. The two transverse radii differ by $O(e^3)$ because each radius is asymptotic to $e/4$. Comparing with the balanced one-join route on the aligned transverse direction attains a relative angle asymptotic to twice the axial magnitude. The general axial lower bound proves sharpness.

The original spectral route on this thin schedule separates from its repair at a larger order. Write $p=K(a)/M$, $q=K(a+b)/M$, $c=K(T)/M$, and $D=2(1-p)-e$. The cusp and the thin schedule give $q-p=O(e^3)$ and $D\sim T\log 2/(2M)$. For the spectral triangle which skips the second interior station, the Gram determinant is
$$
(1-c)(1+c-2pq)-(p-q)^2=e(e+2D+O(e^2)).
$$
The angle formula $\tan(\Phi/2)=\sqrt{\det G}/(1+p+q+c)$ gives $\Phi=e/2+D/2+o(T)$. Restoring the omitted station adds one triangle with adjacent lengths $O(e^{3/2})$ and $O(\sqrt e)$, so its rotation changes the total magnitude by $O(e^2)=o(T)$. The repaired loop has angle $e/2+O(e^2)$ from its scalar part. Hence the spectral rotation exceeds the repaired rotation by
$$
\Phi_{\rm RH}-\Phi_{\rm repair}\sim\frac{\log 2}{4M}T.
$$
The same leading term is the best relative angle from the spectral loop to a same-clock one-right-join loop. The balanced one-join cap is $e/2+O(e^2)$ in rotation angle, and the spectral axial component is $O(e^2)$ by the uniform four-station estimate. Aligning the transverse directions attains the magnitude difference up to $O(e^2)$.

### Traversing the two middle letters as separate arcs

On the displayed mount the middle interstation arc has actual length $2\rho_0\sqrt s+o(\sqrt s)$, where $\rho_0=1/\sqrt2-1/2$. To traverse the middle action as two short original letters, each letter must fix the limiting waist anchor. The leading middle starting vector $(0,1,-1)$ has trivial tetrahedral stabilizer, so endpoint equality forces the product of the two adjoint rotations to equal the middle adjoint action. There are eight such ordered pairs. Their intermediate points have nonzero first imaginary coordinate $\pm1$ before the mount, which becomes a scalar height coefficient after mounting. The waist metric gives squared length coefficient $\rho_0^2\|D\|^2+(1/2-\rho_0^2)D_0^2$ for a mounted chord $D$.

The two shortest pairs at leading order are $(55,15)$ and $(39,143)$. They each have two chords of squared normal length coefficient two, while every other pair includes a chord of squared coefficient six. The minimum actual length of the two traversed arcs is therefore $2\sqrt{1/2+\rho_0^2}\sqrt s+o(\sqrt s)$, strictly greater at leading order than the single middle arc. Their normal triangles with the direct middle arc have spherical area $s+o(s)$, giving a change of that order in closed-loop tangent rotation.

The exact replay also gives $k=1+s/2+7s^2/4+O(s^3)$ and $z=3s/2+3s^2+O(s^3)$. For either shortest pair its direct middle overlap minus the product of its two overlaps is $3s^3+O(s^4)$. The split middle arc thus changes the additive logarithmic clock at cubic order even though its two leading normal chords are perpendicular.

### Native one-join comparators in the same signed orbit

In either displayed mount, the two internal stations of the original route are the only admissible waypoints of a two-leg native right join with the same endpoints. Any short candidate must approach the common fixed quaternion, so the action taking its initial normal to the waypoint belongs to the 12-element tetrahedral stabilizer. The replay excludes the eight other nontrivial waypoints by their first nonzero right-defect coefficients, with the two endpoints excluded by positive leg length. Each admissible waypoint simply retains one interior station. Both legs of these comparators are original letters. The pairs are $(39,143)$ and $(55,15)$ on the comparable branch, and $(15,55)$ and $(770,210)$ on the thin branch.

Their relative transport to the corresponding three-leg repair is the rotation of the omitted right triangle, up to conjugation by the shared arc. Either choice of waypoint gives the same rotation magnitude since the outer overlaps agree. If the omitted triangle has adjacent cosines $u,v$, this magnitude is $2\arctan\sqrt{(1-u)(1-v)/((1+u)(1+v))}$. On the comparable branch it is asymptotic to $e/(2\sqrt2)$, strictly above the continuous optimum $e\sqrt{9/16-3\sqrt2/8}$. On the thin branch it is asymptotic to $e^2/(4\sqrt2)$, compared with the continuous optimum $e^2/8$. The discrete constraint therefore increases the leading relative angle in both branches.

### Scalar-height obstruction on both native RH clock repairs

Consider either symmetric RH time schedule from the preceding section. Let $G_{\rm RH}$ be its four-station spectral Gram matrix and $G_{\rm N}$ its exact native product Gram repair. In the regular inverse-Gauss belt, the repair and the spectral data cannot have the same four scalar heights when the repair is mounted by signed native actions. This holds for all sufficiently small spans and allows any four-dimensional realization of the spectral data.

For a positive definite four-vertex Gram matrix $G$ in four dimensions, a column $h$ of prescribed scalar heights is realizable precisely when $h^{\mathsf T}G^{-1}h=1$. Indeed, the matrix of vertex rows $V$ is invertible, and $V^{-1}h$ must be the unit observation axis. The criterion is invariant under simultaneous invertible row operations on $V$ and $h$.

In coordinates at the native common fixed quaternion, write the physical scalar axis as $m=(m_0,\mathbf m)$. The local native classification places the anchor in the binary octahedral normalizer. Thus $m$ is one of the 24 projective unit rows given by the four coordinate axes, the eight rows $(1,\pm1,\pm1,\pm1)/2$, and the twelve rows $(e_i\pm e_j)/\sqrt2$ for $i<j$. The coordinate symmetries of the two branch representatives preserve this set.

### The first-order Gram test

Write $a,b,a$ for the intervals and $\ell=\log(1/a)$. Replace the vertex rows on each side by the initial vertex and the three consecutive differences, dividing each difference by its native chord norm. The transformed native Gram tends to the identity. The transformed spectral minus native Gram is $O(1/\ell)$. The initial-vertex couplings are $o(1/\ell)$, since for either Gram the pairing of the initial vertex with a short increment is bounded by its own deficit. The difference of inverse Gram matrices is minus the difference of Gram matrices up to $o(1/\ell)$. In the native tangent coordinates the height energy on the spectral side consequently satisfies
$$
h^{\mathsf T}G_{\rm RH}^{-1}h-1
=-\frac{\mathbf m^{\mathsf T}B\mathbf m}{\ell}+o(1/\ell).
$$

On the comparable branch, the repair scales the logarithmic clocks by $1-\frac{3\log2}{2\ell}+o(1/\ell)$. Write $H=3\log2/2$. The unnormalized increment Gram difference divided by $a/(2M)$ tends to a matrix with diagonal $(2H,4H,2H)$. The adjacent off-diagonal entries are $2\log2-3\log3$, and the outer pair entry is $6\log3-10\log2$. These entries follow from the mixed cusp integral for disjoint increments, with the middle gap tending to $2a$ for the outer pair. The unscaled native chords at the limit are $(-1,0,-1),(0,-2,0),(-1,0,1)$. Converting from these chords to the Cartesian tangent frame gives
$$
B_{\rm comp}=
\begin{pmatrix}
3\log3-\tfrac72\log2&\log2-\tfrac32\log3&0\\
\log2-\tfrac32\log3&\tfrac32\log2&0\\
0&0&\tfrac{13}2\log2-3\log3
\end{pmatrix}.
$$

On the cubic-middle branch, the clock scale is $1-\log2/\ell+o(1/\ell)$. In normalized increment coordinates, the outer covariance contributes $-\log2/\ell$ and the two covariances with the smaller middle increment are $o(1/\ell)$. The latter assertion follows from the bound $O(\sqrt{b/a}\log(a/b)/\ell)$ for those normalized covariances. The outer unit chord directions in the native tangent frame tend to $(e_1-e_2)/\sqrt2$ and $(-e_1-e_2)/\sqrt2$. Thus $B_{\rm thin}=(\log2)\operatorname{diag}(2,0,1)$.

The exact replay evaluates the first form on all 24 rows and gives positive values except for the scalar axis and the axis along $(e_1+e_2)/\sqrt2$. The second form vanishes only on the four projective rows in the plane spanned by $e_0,e_2$. The scalar axis is outside the regular belt at short scales. The mixed thin axes $(e_0\pm e_2)/\sqrt2$ have an endpoint outside the belt since their maximal absolute endpoint height is $(w+x)/\sqrt2>1/\sqrt2$, with $w=1-O(x^2)$.

### The exceptional chord-axis heights

Let $c$ be the common endpoint overlap, $e=1-c$, $p=K(a)/M$, $q=K(a+b)/M$. For the remaining axes the native and prescribed heights are antisymmetric under station reversal. Put $r=h_1-h_2-(h_0-h_3)(p-q)/e$. In the spectral realization the endpoint projection uses squared norm $(h_0-h_3)^2/(2e)$. Its orthogonal complement requires additional squared norm
$$
\frac{r^2}{2(1-K(b)/M)-2(p-q)^2/e}.
$$
The numerator is the height difference after removing the endpoint projection. The denominator is the squared norm of the middle chord perpendicular to the endpoint plane. Reversal makes the sum of the two interior residual vectors perpendicular to their difference, so this additional squared norm is exact.

In the comparable branch the exceptional axis is $(e_1+e_2)/\sqrt2$. The endpoint projection leaves squared norm $(k-1)^2/[2(1+k^2)]=O(s^2)$ in the native coordinates. Write $u$ and $v$ for the repaired outer and middle cosines. The native prediction for the antisymmetric interior height difference uses $u(1-v)$ in place of $p-q$. Their difference is asymptotic to $a(5\log2-3\log3)/(2M)$ by the cusp and the clock scaling. The native residual contributes $O(s^{3/2})$ to the height difference. With $s\sim a\ell/(2M)$, the spectral residual therefore has magnitude asymptotic to $\sqrt{s}\log(32/27)/(\sqrt2\,\ell)$. The denominator in the residual norm formula is asymptotic to $2s$. The required height energy exceeds one by an amount asymptotic to $\log^2(32/27)/(4\ell^2)$.

In the thin branch the remaining regular axis is $e_2$. The native heights are $(x,y,-y,-x)$ with $y\sim x^5/4$. The endpoint projection leaves squared norm $y^2/(x^2+y^2)=O(x^8)$. The thin schedule gives $1-K(b)/M\sim x^6/2$ and $p-q\sim x^6/6$, since $\log(1/b)/\ell\to3$. With $e\sim2x^2$ we get $r\sim x^5/3$ and the denominator is asymptotic to $x^6$. The required energy exceeds one by an amount asymptotic to $x^4/9$. Both exceptional axes thus give strict obstructions as well.

Keeping the endpoint heights fixed, the smallest maximum adjustment of the two interior heights is exactly $\tfrac12(|r|-\sqrt{Q\beta})$, where $Q$ is the denominator above and $\beta=1-(h_0-h_3)^2/(2e)$ is the remaining squared norm. Any admissible change must bring the antisymmetric residual into $[-\sqrt{Q\beta},\sqrt{Q\beta}]$. Opposite changes of equal magnitude bring it to the nearer endpoint of that interval and leave the symmetric residual zero. The resulting adjustments are asymptotic to $\sqrt{s}\log(32/27)/(2\sqrt2\,\ell)$ and $x^5/6$, respectively.

### Freely chosen observation axes

There are exact common height profiles if both geometric realizations may move continuously. Fix the first height to zero and form the two Schur complements for the other three heights over the initial unit vertex. They have the same terminal diagonal entry $1-c^2$. Their $(1,3)$ entries differ by $q-cp-(uv-cu)$. This is nonzero on both schedules. In the comparable case
$$
q-cp-(uv-cu)=-[(p-q)-u(1-v)]+e(p-u)
$$
has a strictly negative leading term from the mixed cusp. In the thin case the first term is $O(e^3)$ and the second is negative of order $e^2/\ell$. Therefore the difference of the two Schur complements is indefinite. Their inverse quadratic forms also have an indefinite difference, by congruence and inversion of positive definite matrices. A nonzero common level direction follows by continuity between positive and negative values, and scaling makes the common level one. That vector of heights has a unit observation axis for each realization. The endpoint projection of the two axes is the same once the signed endpoints are registered, so a rotation about the endpoint plane aligns the axes. All these heights are $O(\sqrt e)$ because the initial height is zero and the stations are close. The common profiles can therefore lie entirely in the regular belt.

An explicit continuous profile uses the two Schur complements $S,R$. Set $u=S e_3$, $v=R e_3$, $\delta=v-u$, $\alpha=\delta^{\mathsf T}S^{-1}\delta$ and $\beta=\delta^{\mathsf T}R^{-1}\delta$. For $J=S^{-1}-R^{-1}$, the common terminal diagonal gives $u^{\mathsf T}Ju=-\beta$, $u^{\mathsf T}Jv=0$ and $v^{\mathsf T}Jv=\alpha$. The vector $z=\sqrt\alpha\,u+\sqrt\beta\,v$ has positive terminal coordinate and $z^{\mathsf T}Jz=0$. Normalize $z$ by $\sqrt{z^{\mathsf T}S^{-1}z}$ to obtain the three remaining heights continuously in the total span.

For this explicit profile, the corresponding observation axis approaches the terminal departure direction. To see this, express the Schur complements in normalized increment coordinates. Their difference has operator norm $O(1/\ell)$ and each is uniformly positive definite there. The two terminal columns therefore differ by a relative $O(1/\ell)$ in the corresponding norm. The positive linear combination defining $z$ gives the same limiting direction as the terminal column. The normalized increment directions approach an orthonormal frame, so $\Delta h_i/\theta_i$ tends to the square root of the limiting deficit fraction of leg $i$. These ratios are $(1/2,1/\sqrt2,1/2)$ and $(1/\sqrt2,0,1/\sqrt2)$ on the two schedules.

The actual lengths still differ for every such common profile with first height zero. Write $\theta_i$ for the spectral opening angle on leg $i$, $\Delta h_i$ for the height increment, $\rho_0=1/\sqrt2-1/2$, and $\kappa=1/2-\rho_0^2$. Put $H=3\log2/2$ on the comparable schedule and $H=\log2$ on the thin schedule. The spectral actual length minus its repaired value has the uniform equivalent
$$
\frac{\rho_0^2 H\theta_i}{2\ell\sqrt{\rho_0^2+\kappa(\Delta h_i/\theta_i)^2}}.
$$
For a minor normal arc of angle $\theta$ and the same endpoint heights, the sine interpolation of height has angle derivative $\Delta h_i/\theta+O(\sqrt e\,\theta)$. The waist metric formula gives actual length $\sqrt{\rho_0^2\theta^2+\kappa(\Delta h_i)^2}+O(e\theta)$. The clock scaling gives $\theta_i^2-\widetilde\theta_i^2\sim H\theta_i^2/\ell$ for the repaired angle $\widetilde\theta_i$, including the smaller middle leg. Subtract the two square roots by dividing their squared difference by their sum. Since $e\ell\to0$ and $|\Delta h_i|\le\theta_i$, the error $O(e\theta_i)$ is negligible uniformly. Thus every folded leg has strictly greater actual length on the spectral side. The direct arc has the same endpoints and the same actual length.

With first height zero, any common profile must have a nonzero terminal height. More precisely, the smallest possible terminal height magnitude divided by $\sqrt{2e}$ tends to
$$
\frac{3\log3-2\log2}{\sqrt{(3\log3-2\log2)^2+(5\log2-3\log3)^2}}
$$
on the comparable branch and to one on the thin branch. For the comparable branch use tangent coordinates $(z,p,q)$ along $(e_1+e_2)/\sqrt2,(e_1-e_2)/\sqrt2,e_3$. Their first axis is the limiting endpoint chord up to sign. The first-order height equation becomes $A p^2+C q^2=Bzp$, with $A=3\log3-2\log2$, $B=5\log2-3\log3$ and $C=13\log2/2-3\log3$. Since $2C>A$, one has $A p^2+C q^2\ge A|p|\sqrt{p^2+q^2}$. If $p=0$ the equation forces $q=0$. Otherwise $|z|/\sqrt{p^2+q^2}\ge A/B$. Equality occurs at the simple null direction $q=0$, $p/z=B/A$. The exact height energy on the first-height-zero sphere, multiplied by $\ell$, converges uniformly to the negative of this quadratic form. The simple sign change along the circle $q=0$ gives exact nearby common axes. This proves the sharp limit. On the thin branch every limiting common axis is along its endpoint chord by $B_{\rm thin}$, and existence of common profiles was proved above. In both cases the terminal height is the endpoint chord length times the absolute projection onto its direction, so the two endpoints cannot both remain on the waist.

### Sharp finite prime-phase readout of the repaired four-station routes

Compare the spectral route and its exact native clock repair on either of the two symmetric RH schedules. Register their signed departure chord and choose the same sign of the oriented volume. Allow independent rotations of the frames about that chord. For a closed Spin lift $(w,\mathbf v)$ put $U=w\mathbf v$. At each selected positive critical-line ordinate, use the signs of the first twelve prime phase cosines to choose the two-beat gate row $b_j$. Its inversion-odd half-trace is $2b_j\cdot U$. The following collision radii give the smallest equal absolute error allowance permitting the two routes to produce a common report.

Write $d=\bigl||U_3|-|U'_3|\bigr|$ for the axial magnitude gap and $g=\bigl|\|U_\perp\|-\|U'_\perp\|\bigr|$ for the transverse radius gap. The seven actual ordinate indices $5,12,18,19,13,22,142$ attain the entire finite row envelope. Up to row signs they supply all four diagonal rows $(1,\pm1,\pm1)$ and the three rows $2e_i$. Every possible other row has entries of magnitude at most one or is a doubled coordinate row. Thus the half-gap between the two ideal odd panels at a fixed roll pair is
$$
\max\{2|x|,2|y|,2d,\ |x|+|y|+d\},
$$
where $(x,y)$ is the transverse vector difference. Its length can equal $g$ by aligning the transverse vectors along any chosen direction. Longer differences cannot improve the maximum since radial contraction decreases every transverse term. For $g\le d$, choose $(g,0)$ to attain radius $2d$. For $0\le d\le g$, choose $x\ge y\ge0$ and $x^2+y^2=g^2$. As $x$ increases from $g/\sqrt2$ to $g$, the term $2x$ increases and $x+y+d$ decreases. They meet at $x-y=d$, giving the exact radius
$$
d+\sqrt{2g^2-d^2}.
$$
The raw forward and inverse panel has the same leading radius on both schedules. Its even part changes by $O(e)$ times the size of the optimally rolled vector difference, by expanding $4\operatorname{Re}(q u_j)\operatorname{Re}(q v_j)$ at the identity with $w=\sqrt{1-|\mathbf v|^2}$. The odd terms give the lower bound. The exact finite row replay checks the seven indices with Arb and enumerates the entire two-beat family.

On the comparable branch let $s$ be the squared tangent scale, $a$ an outer time and $\ell=\log(1/a)$. The gaps are
$$
d\sim D\,s/\ell,\qquad g\sim G\,s/\ell,
\quad D=\frac{9\sqrt2}{16}\log2,\qquad
G=\sqrt2\left(\frac{49}{16}\log2-\frac32\log3\right).
$$
Indeed the four-station volume gives $D$ by the clock-scaling correction of the axial magnitude. For the transverse term, let $C$ be the Gram matrix of three imaginary increments in the departure tangent chart. With $b=(1,-1,1)^{\mathsf T}$, the squared norm of their quadratic Spin vector is $b^{\mathsf T}\operatorname{adj}(C)b/16$. In scale $s$, the native matrix tends to $\operatorname{diag}(2,4,2)$, with error $O(s)$, and the spectral perturbation at order $1/\ell$ is the increment difference in the fixed-height proof. The squared total radius difference is
$$
\left(\tfrac{39}{4}\log2-\tfrac92\log3\right)s^2/\ell+o(s^2/\ell).
$$
Subtract the squared axial difference $(9\log2/16)s^2/\ell+o(s^2/\ell)$ and divide by the sum of the transverse radii, asymptotic to $3s/\sqrt2$. This gives $G$. Higher-degree terms in the Spin expansion are $o(s/\ell)$ in the vector, and the factor $w$ contributes only higher-order terms. The replay checks the adjugate derivative symbolically. Since $G-D=\sqrt2\log(32/27)/2>0$, the full panel radius is asymptotic to $(D+\sqrt{2G^2-D^2})s/\ell$.

For the cubic-middle schedule, write $e=1-K(T)/M$. The spectral and repaired axial magnitudes are both asymptotic to $e^2/16$. Their ratio is governed by the same volume calculation as on the comparable branch. The normalized increment Gram determinant differs from one by $O(\ell^{-2}+e)$, uniformly in the ratios, and the repaired clock scale is $1-\log2/\ell+o(1/\ell)$. Thus
$$
d\sim\frac{3\log2}{32}\frac{e^2}{\ell}.
$$
The total rotation angle gap is asymptotic to $T\log2/(4M)$. Both Spin vectors have length of order $e$ and axial magnitude $O(e^2)$, so the transverse radius gap satisfies $g\sim T\log2/(8M)$. Since $d=o(g)$, the full panel radius is asymptotic to $\sqrt2\,T\log2/(8M)$. The two transverse readings at indices $13,22$ attain this leading value. The axial reading at $142$ retains the smaller signed discrepancy. The statements use the prescribed inverse-Gauss images of minor normal arcs, for which the body transport is exactly the normal transport. [Finite prime-phase readout and gate conventions](appendix-g-matched-clock-prime-readouts.md)

### Shortest attaining prefix and registration stability

Both schedules have $g>d>0$ at sufficiently small spans. The doubled axial row is therefore inactive in the full odd radius. The six rows at indices $5,12,13,18,19,22$ already attain it. The replay checks that every earlier row has first coordinate of magnitude at most one. An aligned transverse difference $(g,0)$ then bounds the radius of any earlier prefix by $g+d$. All four diagonal rows have appeared by index $19$, so prefixes $19$ through $21$ attain $g+d$. This proves that $22$ is the first attaining prefix both exactly for the odd panel and at leading order for the paired raw traces on either schedule.

Among subsets of the finite row family, the six types are necessary for exact odd attainment when $0<d<g$. With one doubled transverse row omitted, align the transverse difference along its coordinate to obtain radius at most $g+d$. If a diagonal row is omitted, choose the transverse signs so that this row gives the unique diagonal maximum at an optimum with $x-y=d$ and $x\ge y>0$. Move toward $x=y$ along the same circle. This strictly decreases the doubled-coordinate maximum, and all retained diagonal values were strictly below the original optimum. On the thin schedule, the two doubled transverse rows suffice at leading order. One row always permits a transverse orientation perpendicular to its transverse projection, leaving a radius at most $2d=o(g)$.

If the instruments can tilt their measured departure axes by at most $\eta$, the full odd radius changes by at most a constant times $e\eta$, since the row norms are bounded and each weighted Spin vector is $O(e)$. Tilts of $o(1/\ell)$ therefore preserve the registered leading radii. Even with arbitrary independent rotations of the frames, the full odd radius is
$$
\sqrt2\,\bigl||U|-|U'|\bigr|.
$$
Indeed, at a difference vector $v$ the full envelope $L$ bounds both $2\|v\|_\infty$ and $\|v\|_1$, so $\|v\|_2^2\le L^2/2$. The two vectors can be aligned with each other along a coordinate-plane diagonal, attaining the bound. The norm gap is strictly positive on both schedules, by the total squared radius difference on the comparable branch and the rotation-angle difference on the thin branch.

For comparable legs the transition occurs when $\eta\ell$ is of order one. If $\eta\ell\to t\ge0$, set $J=G+D/3$ and $\Delta=3t/\sqrt2$. In units of $s/\ell$, the signed axial gap ranges over $[D-\Delta,D+\Delta]$. Indeed each base transverse radius is asymptotic to $3s/(2\sqrt2)$, so its axial projection changes by at most that radius times $\eta$ to first order. All these changes are attained by tilting in a meridian. The signed transverse radius gap is $J-z/3$ at a signed axial gap $z$, since each base axial to transverse ratio tends to $1/3$. Apply the exact registered envelope to $(d,g)=(|z|,|J-z/3|)$ and minimize over the interval.

For $t\ge 3\log2/8$ this minimum is the vanishing-tilt plateau $\sqrt2 J$. Below the threshold, evaluate the envelope at $z=D-\Delta$ and $z=\min(D+\Delta,3J/4)$ and take the smaller value. For $z<0$ the envelope is at least $\sqrt2(J-z/3)$. On $[0,3J/4]$ it is $z+\sqrt{2(J-z/3)^2-z^2}$, strictly concave in the interior, with endpoint values $\sqrt2 J$ and $3J/2$. For $z\ge3J/4$ it is $2z$. Thus every strictly smaller tilt budget leaves a leading radius above $\sqrt2 J$. With arbitrary independent rotations, the comparable leading constant is $3J/\sqrt5$, since the unit direction has axial and transverse magnitudes $1/\sqrt{10}$ and $3/\sqrt{10}$ to leading order. On the thin schedule the registered and freely rotated radii have the same leading value for all tilt budgets.

### Height cost of two body-metric right joins from the waist {#ou-rh-waist-double-right-heights}

For either short RH schedule above, no continuous mounting of the exact product-Gram repair starting on the waist preserves the four spectral heights while making both inverse-Gauss joins right in the body metric. With signed endpoint heights held fixed, the least error in the normalized interior height data has an explicit leading term.

Write $Q_i=c_i Q_{i-1}+s_iE_i$ in the orthonormal frame $Q_0,E_1,E_2,E_3$, and write the height axis as $k_1E_1+k_2E_2+k_3E_3$. For orthogonal normal tangents the unequal inverse-Gauss scales reduce body-metric orthogonality to vanishing of the product of their height derivatives. At the two joins these products are $c_1 k_1k_2$ and $(c_2 k_2-s_1s_2 k_1)k_3$, using forward unit tangents. The first gives $k_1 k_2=0$. Since $c_2,s_1,s_2>0$, the second then forbids either remaining pair from being simultaneously nonzero. Thus the six axes are $\pm E_j$. The corresponding terminal heights are $\pm c_2c_3s_1$, $\pm c_3s_2$, and $\pm s_3$. At short spans every arc in these mounts stays in the regular belt because its normal distance from $Q_0$ is at most the sum of the small leg angles. [The two height-derivative products](appendix-a-arc-body-transport.md#ou-short-waist-native-replay)

Let $d_i=\|Q_i-Q_{i-1}\|$ and $x_i=(h_i-h_{i-1})/d_i$ for a repair mount. Apply the same transformation, with the same $d_i$, to the spectral rows and heights. In the resulting initial-vertex and increment coordinates the two Gram matrices tend to $I$, and their difference is $O(1/\ell)$ by the first-order Gram test above. The $i$th increment entry of the spectral Gram minus the repair Gram is $(1-p_i)/(1-c_i)-1=H/\ell+o(1/\ell)$, where $p_i=K(t_i-t_{i-1})/M$ and $H=3\log 2/2$ or $\log 2$ on the two schedules. This follows from the common log-clock rescaling, including the cubic middle leg. For source log-clock $v$ and scale $\lambda$, the mean value theorem gives $(e^{-\lambda v}-e^{-v})/(1-e^{-\lambda v})=(1-\lambda)(1+o(1))$ uniformly over the three legs.

For the mount $\pm E_j$ one has $x\to\pm e_j$ in increment coordinates, since $(Q_i-Q_{i-1})/d_i=E_i+O(d_i)$ uniformly. For the height column $(0,x)$, the inverse-Gram identity now gives spectral height energy $1-H/\ell+o(1/\ell)$. Indeed the inverse difference equals minus the Gram difference up to $o(1/\ell)$ in operator norm, and only its $j$th increment diagonal contributes at leading order. Spectral realization needs energy one. This argument uses only the normalized diagonal coefficient and the full $O(1/\ell)$ bound, so it applies on both branches including the collapsing leg.

For the least correction, measure a change of interior heights by the Euclidean norm of the three induced changes of the normalized increments. Let $S$ be the spectral Schur complement over the initial vertex in these coordinates and let $n=d/\|d\|$. Among spectral height profiles with the same signed endpoint heights, the possible increment changes $z$ satisfy $n\cdot z=0$ and $(x+z)^{\mathsf T}S^{-1}(x+z)=1$. Write $g=(I-nn^{\mathsf T})S^{-1}x$. Then $\|g\|\to\sqrt{1-r_j}$, where $r_j=\lim d_j^2/\sum_i d_i^2$. These fractions are $(1/4,1/2,1/4)$ and $(1/2,0,1/2)$, so this limit is positive in all six mounts.

The equation for $z$ is $2g\cdot z+z^{\mathsf T}S^{-1}z=H/\ell+o(1/\ell)$. Along $g/\|g\|$ the positive root realizes a correction of size $H/(2\ell\sqrt{1-r_j})+o(1/\ell)$. Any minimal correction is therefore $O(1/\ell)$, and Cauchy–Schwarz in the same equation gives the matching lower bound. Since the direct overlap is unchanged, the two endpoints and the height axis have identical Gram data in the two realizations once the signed endpoint heights are fixed. An orthogonal map thus registers the actual endpoints as well. The result compares inverse-Gauss images of minor normal arcs and uses the spectral input behind the two RH schedules, with RH supplied by the frozen theorem [@thm-ou-ch03-imported-rh].

In each of these six mounts, deleting either interior station gives a one-join route that retains the endpoint clock and has strictly smaller body length. At a retained $Q_1$, the outgoing shortcut direction lies in $\operatorname{span}(E_2,E_3)$. At a retained $Q_2$, the incoming shortcut direction lies in $\operatorname{span}(Q_0,Q_2)$. With height axis $\pm E_j$, each surviving right join therefore has an angular tangent. Product overlaps give the same direct clock.

For the length estimate, take gnomonic coordinates centered at the deleted right join. The two legs and their shortcut are straight segments from $Au$ to $0$ to $Bv$, and from $Au$ to $Bv$, where $A,B$ are the tangents of the two normal angles and $u,v$ the outgoing round unit directions toward the endpoints. Let $g_X$ be the pulled-back body metric. At zero, $g_0(u,v)=0$. With $a=A\|u\|_{g_0}$ and $b=B\|v\|_{g_0}$, the folded length minus the shortcut length is $a+b-\sqrt{a^2+b^2}+O(AB)$, uniformly in the ratio. To see the error bound, set $R(X,w)=\|w\|_{g_X}-\|w\|_{g_0}$, with $\partial_X R=O(\|w\|)$ and $\partial_w R=O(\|X\|)$ for $w\ne0$. For $B\le A$, differentiate its shortcut integral along $X=(1-t)Au+tBv$, $w=-Au+Bv$, in $B$. The derivative is $O(A)$, and at $B=0$ the integral equals the long-leg error. The short-leg error is $O(B^2)$, giving the claimed cancellation. Interchange the endpoints for $A<B$. The metric bounds are uniform near the waist. The leading gap is at least $(2-\sqrt2)\min(a,b)$, which dominates the remainder.

On the comparable schedule let $(l_1,l_2,l_3)=(1/2,1/\sqrt2,1/2)$ and $m_i=l_i/\sqrt2$ if $i=j$, $m_i=\rho_0 l_i$ otherwise. Collapsing legs $i,i+1$ gives a gap asymptotic to $\sqrt{2e}(m_i+m_{i+1}-\sqrt{m_i^2+m_{i+1}^2})$. On the thin schedule both shortcuts replace a pair containing the middle leg. The gap is asymptotic to its repaired normal angle times $1/\sqrt2$ for $j=2$, or $\rho_0$ for $j=1,3$. Indeed its direction tends to meridional for $j=2$ and angular otherwise, and $a+b-\sqrt{a^2+b^2}\sim\min(a,b)$ as the ratio tends to zero. These length differences are measured along the specified inverse-Gauss arcs.

## Exact common-randomness native realization of the short RH Gram orbit

`ARGUED / CERT` Use the complete corrected RH kernel $K$, mass $M=K(0)>0$ and loss $U=M-K$. The pinned local cusp gives $U'>0$ and $K''=1/(2x)+R''(x)>0$ on a sufficiently short positive interval, with $|R''|\le4$. Fix a span $H$ in this interval with $U(H)/M<2/3$. Choose a squared amplitude $\lambda$ satisfying $U(H)/M\le\lambda<2/3$.

Take $n=(i+j+k)/\sqrt3$, $r=(1+i+j+k)/2$ and $v_0=(i-j)/\sqrt2$, $v_j=\operatorname{Ad}(r)^jv_0$ for $j=0,1,2$. The three unit quaternions

$$q_j=n\bigl(\sqrt{1-\lambda}+\sqrt\lambda\,v_j\bigr)$$

have scalar coordinate zero because $n\cdot v_j=0$. Cyclic coordinate permutation gives $v_i\cdot v_j=-1/2$ for $i\ne j$, hence their signed overlaps are $1$ for equal labels and $1-3\lambda/2\in(0,1)$ for distinct labels. The diagonal letters with factors $(r,r)$ and $(\bar r,\bar r)$ have original six-prime addresses $30030$ and $1$. They fix $n$ and move the three labels in opposite cyclic directions. Every label change thus requires exactly one original letter. Its prescribed minor arc has scalar height zero throughout, is acute and strictly regular, and has actual length $(1/\sqrt2-1/2)\arccos(1-3\lambda/2)$. The replay `rh-native-random-grid-realization.py` verifies the exact quaternion identities, all transfers and all pairwise overlaps. [Original address](lean:D5/S3/Quantum/AURICOmega/HurwitzPrimeRegisterSplice.address)

For a grid width $a\in(0,H]$, choose a uniform shift $S\in[0,1)$ and independently a sequence $(Z_k)_{k\in\mathbb Z}$ of independent uniform labels in $\{0,1,2\}$. Use the right-continuous trajectory

$$q(t)=q_{Z_{\lfloor t/a+S\rfloor}},\qquad 0\le t\le H.$$

Two deterministic stations a distance $x$ apart lie in the same cell with probability $(1-x/a)_+$. In distinct cells their labels disagree with conditional probability $2/3$. Thus

$$\mathbb E[1-\langle q(t),q(s)\rangle\mid a]=\lambda\min(|t-s|/a,1).$$

Integration of $U'(t)=U'(H)+\int_t^H K''(a)\,da$ and Tonelli's theorem give

$$U(x)=xU'(H)+\int_0^H\min(x,a)K''(a)\,da,\qquad 0\le x\le H.$$

The integral is finite since $aK''(a)=1/2+O(a)$. Draw the grid width with density $aK''(a)/(M\lambda)$ on $(0,H)$ and atom of mass $HU'(H)/(M\lambda)$ at $H$. The total mass is $U(H)/(M\lambda)\le1$. Assign the remaining probability to a trajectory constant at one carrier state. This is a common probability space for every station, with the same random grid width, shift and full label sequence on each grid sample. The countably indexed floor-label map is measurable. Taking the expectation on this space gives the exact identity

$$\mathbb E\langle q(t),q(s)\rangle=K(t-s)/M,\qquad t,s\in[0,H].$$

Each sample has finitely many native gates because its width is positive, or because it is constant. Each random vector $q(t)$ is a unit element of $L^2$ of the common probability space with values in $\mathbb R^4$. Mapping finite linear combinations of the preceding full RH spectral translation vectors to the corresponding combinations of these $q(t)$ preserves their Gram matrix, so it extends to a real Hilbert isometry of the two closed spans. The grid construction uses instantaneous native operations at station log-time labels and retains the physical minor-arc length of each operation as separate data.

For $0<\eta<H$, remove widths $a<\eta$ and assign their mass to the constant trajectory. The resulting Gram error is nonnegative and equals $M^{-1}\int_0^\eta\min(x,a)K''(a)\,da$ at distance $x$. Its maximum is reached for $x\ge\eta$, namely

$$\delta(\eta)=M^{-1}\int_0^\eta aK''(a)\,da=\frac{U(\eta)-\eta U'(\eta)}M,\qquad \left|\delta(\eta)-\frac{\eta}{2M}\right|\le\frac{2\eta^2}M.$$

The second equality uses integration by parts and $xU'(x)\to0$. Since $K''>0$, this is a strictly increasing continuous function of $\eta$. For width $a$, the expected number of cell boundaries in $(0,H]$ is $H/a$. A boundary changes labels with probability $2/3$, so integration over the truncated width law gives the exact expected gate count

$$N_\eta=\frac{2H}{3M\lambda}\left[U'(H)+\int_\eta^H K''(a)\,da\right]=\frac{2H}{3M\lambda}U'(\eta).$$

The exact untruncated model has infinite expected count by $U'(\eta)\to\infty$, despite its almost-sure finite sample count. Since every switch has the same positive attached actual length for fixed $\lambda$, its expected total actual arc length is also infinite.

## Optimal expected count for arbitrary acute native station trajectories

`ARGUED` Let $\mathcal N_H(\delta)$ be the infimum of expected original acute gate counts among measurable common-randomness piecewise-constant native trajectories with finitely many operations per sample, allowing several operations at a jump, whose expected signed Gram entries approximate $K(t-s)/M$ uniformly within $\delta$ on $[0,H]^2$. Write $N$ for a competing sample's total count. In any interval $(s,t]$ containing $j$ operations, the endpoint deficit is at most $j$. For $j=0$ it is zero, for $j=1$ acuteness makes it less than one, and for $j\ge2$ every signed unit-vector deficit is at most two. Summing on the equally spaced $n$-interval partition and taking expectations gives the universal bound

$$\mathbb EN\ge n[U(H/n)/M-\delta],\qquad n\in\mathbb N_{>0}.$$

For sufficiently small $\delta$, choose the unique $\eta$ with $\delta(\eta)=\delta$. The continuous function $g(n)=n[U(H/n)/M-\delta]$ for real $n\ge1$ satisfies

$$g'(n)=\delta(H/n)-\delta,\qquad g''(n)=-\frac{(H/n)^2K''(H/n)}{Mn}.$$

It has unique maximum at $n_*=H/\eta$, with $g(n_*)=(H/M)U'(\eta)$. In the unit neighborhood of this point, $g''=O_H(\eta^2)$ by the explicit cusp. Taking the nearest positive integer yields $\mathcal N_H(\delta)\ge(H/M)U'(\eta)-O_H(\eta^2)$. The truncated construction, with $\lambda$ tending up to $2/3$ within the acute range, gives the upper bound $(H/M)U'(\eta)$ for the infimum. Thus the bounds differ by at most $O_H(\delta^2)$, and agree exactly when $H/\eta$ is an integer.

Because $\eta=2M\delta+O(\delta^2)$ and $U'(\eta)=\tfrac12\log(1/\eta)-\tfrac12-c_0+O(\eta)$, the optimal expected count has the precise asymptotic

$$\mathcal N_H(\delta)=\frac{H}{2M}\left[\log\frac1{2M\delta}-1-2c_0\right]+O_H(\delta).$$

In particular its sharp logarithmic coefficient is $H/(2M)$. The lower bound permits arbitrary dependencies among gates and retained random variables. With exact Gram data, letting $n\to\infty$ in the universal bound proves infinite expected count for every acute native trajectory law. The stochastic realization and its resource law use the retained common random variable and station log-time indices, complementing the deterministic four- and five-station obstructions.

### Exact stationary optimum

If the competing count process is stationary on the real line, its expected measure on an interval is proportional to its length whenever the expectation on $[0,H]$ is finite. Thus for any $x\in(0,H]$ the single-interval acute bound gives $\mathbb EN\ge H[U(x)/M-\delta]/x$. For $0<\delta<\delta(H)$ the ratio has derivative $(\delta-\delta(x))/x^2$, so its unique maximum is at $x=\eta$ and its maximum value is $U'(\eta)/M$. The uniform-shift grid process with a full independent label sequence on $\mathbb Z$ is stationary on $\mathbb R$. Time translation changes the shift modulo one and reindexes the labels by an integer depending on that shift, preserving their conditional law. Mixing the widths and constant path preserves stationarity. Hence the same truncated construction reaches the upper infimum under stationarity, and the exact stationary infimum is $HU'(\eta)/M$ for every $\delta\in(0,\delta(H))$.

The larger-error regime is also exact. If $\delta(H)\le\delta<U(H)/M$, the same ratio is maximized at $H$. To attain the infimum retain only the width $H$ atom with mass $(U(H)/M-\delta)/\lambda$, filling the remaining probability by the constant path. Its deficit on the whole span is $x[U(H)/M-\delta]/H$. The residual is nonnegative, increases to $\delta$ at $x=H$ because $U'$ decreases and $U'(H)/M\ge [U(H)/M-\delta]/H$, and its expected count tends to $U(H)/M-\delta$ as $\lambda\uparrow2/3$. For $\delta\ge U(H)/M$, the constant path alone gives zero. Together these cover all nonnegative stationary error tolerances, with infinite expectation at $\delta=0$.

### Sharp truncated resources and a heavy-tailed exact law

For every exact acute trajectory law, the sum of endpoint deficits on an equal $n$-interval partition lies below both its total operation count $N$ and $2n$. Therefore

$$\mathbb E\min(N,2n)\ge nU(H/n)/M\sim\frac{H}{2M}\log n.$$

This gives a sharp lower logarithmic scale for truncated expected counts. To realize the coefficient within strictly acute trajectories, allow the squared amplitude to depend on the sampled width. Choose a continuous $\lambda(a)$ on $(0,H]$ with $U(H)/M<\lambda(a)<2/3$ and $\lambda(a)\to2/3$ as $a\downarrow0$. Use the same carrier and uniform-label construction at that amplitude, and the width density $aK''(a)/(M\lambda(a))$ with the corresponding atom $HU'(H)/(M\lambda(H))$. The total probability still fits within one by the amplitude bound, and conditional deficits cancel the same $\lambda(a)$ factor. This gives exact Gram data and each sample uses one fixed triple of states. Its continuous width density tends to $3/(4M)$ at zero.

For a given width $a$ and shift, the number of boundaries is $H/a+O(1)$, with an error of at most one. The number of label changes is the sum of indicators of disagreement between successive independent uniform labels, of mean $2/3$ each. The indicators are independent at separation at least two, so the variance of this sum is $O(H/a+1)$. Setting $a=b/n$ for fixed $b>0$ and letting $n\to\infty$, the conditional count divided by $n$ therefore tends in probability to $2H/(3b)$. A count of at least $n>1$ requires $a\le H/(n-1)$, excluding the atom at $H$ for large $n$. Changing variables to $a=b/n$, the width density is bounded and the integral is supported in $b\le Hn/(n-1)$. Dominated convergence, apart from the single threshold $b=2H/3$, gives

$$n\mathbb P(N\ge n)\longrightarrow\frac{3}{4M}\cdot\frac{2H}{3}=\frac H{2M}.$$

Consequently $\mathbb E\min(N,n)\sim(H/(2M))\log n$, attaining the universal truncated lower coefficient. The count has finite positive moments of every order strictly below one and infinite moments of orders at least one, by summing its tail against the successive increments of $n^p$.

### Two-state carrier at sufficiently short spans

If $U(H)/M<1/2$, two of the three existing scalar-zero states already suffice. Denote the single-transfer deficit by $D=3\lambda/2\in(0,1)$ and choose $2U(H)/M<D<1$. Independent fair binary labels disagree with probability one half. The grid then contributes conditional deficit $(D/2)\min(x/a,1)$. With width density $2aK''(a)/(MD)$ and atom $2HU'(H)/(MD)$ at $H$, its expected Gram is exact. The reverse transfer is still the single original letter of address $1$ and the forward transfer is $30030$. The cutoff construction has expected count $HU'(\eta)/(MD)$, tending to the same optimal infimum as $D\uparrow1$. A one-label carrier has constant Gram equal to one, so two labels are minimal for the nonconstant short kernel under this construction. The same physical acute arc length formula applies to each transition with $D$ as its deficit.
