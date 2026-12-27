# Prime residues for the observer quotient

The exact logarithmic centers and the angular coefficients are defined in the preceding analysis of the observer quotient. This appendix follows their arithmetic sum through the midpoint representation and the contour at the shifted zeta zeros. [Prime intervals for the transverse Fourier pairing](appendix-a-native-observer-normalizer.md#ou-native-prime-normalizer-microscopic-prime)

## The exact midpoint of the radical

On the logarithmic band, the centered packet can use the coefficient $C_{\sqrt{\operatorname{rad}(n)}}(\operatorname{rad}(n))$ at every integer product, with arbitrary inverse-logarithmic accuracy after normalization. Write $g(n)=n/\operatorname{rad}(n)$. If $g(n)>L^K$, then $n$ has a square divisor $h^2$ with $h\ge\sqrt{g(n)}$. The earlier absolute square-divisor estimate removes these integers to the desired precision by choosing fixed $K$ large enough. Both the original and the midpoint coefficient are bounded by $O(Ld_3(n))$.

The reciprocal short-$m$ estimate, with weight $\log k$ or one, remains power-small under $r\mid mk$ for any $r$ bounded by a fixed power of $L$ when the cutoff is $T$ times fixed logarithmic powers. To prove this, split at $j=\gcd(m,r)$, put $k=(r/j)b$, and use the unrounded center $xj/r$ in the Poisson step. The logarithm gains the constant $\log(r/j)$. In the Möbius convolution split write $m=\prod_i F_i$ with at most three factors. The predicate $\gcd(m,r)=j$ depends only on the tuple $\gcd(F_i,r)$. Finite Möbius inversion on the divisor lattice expands it into a polylogarithmically bounded linear combination of $\prod_i\mathbf1_{d_i\mid F_i}$. Rescaling each $F_i$ by $d_i\mid r$ preserves unweighted factors and changes scales only by fixed powers of $L$. The reciprocal phase size stays the same because both the center and the product scale are divided by $\prod_i d_i$. All bounds in the short-$m$ proof have fixed power margins at $M=T$ times logarithmic powers. For example its two weighted terms $M^{5/12}/(xj/r)^{1/4}$ and $M^{5/8}/((xj/r)T)^{1/4}$ have sizes $T^{-1/12+o(1)}$ and $T^{-1/8+o(1)}$. The Poisson errors and the other terms remain power-small under the same changes.

For each $g\le L^K$, the exact indicator of $g(n)=g$ is $\mathbf1_{g\operatorname{rad}(g)\mid n}\mu^2(n/g)$, interpreted as zero outside the divisibility condition. Expand the squarefree indicator over $h^2\mid n/g$. Truncate at $h\le L^J$ with $J$ large enough, since the same absolute square-divisor pair estimate absorbs the tail even after summing all $g$. Each remaining modulus is $r=g\,\operatorname{lcm}(\operatorname{rad}(g),h^2)$, bounded by a fixed power of $L$. The restricted short-$m$ estimate therefore applies to the whole fixed-$g$ packet. The full unweighted convolution still vanishes pointwise at $n>1$. One can subtract $\log B_g$ from the long weight with $B_g=\sqrt{xg}$ and $D_g=x/B_g$. In exchanging $m>D_g$ for $k\le B_g$, both endpoint widths are polylogarithmic and the changed centered log weights are $O(L^{12}/T)$. First choose the common $B=D=\sqrt x$ using the published unrestricted short-$m$ estimate and the same endpoint count. Applying the divisibility argument at this common cutoff proves the change on each full fixed-$g$ packet.

The exact relation $C_B(n)=C_{B/g(n)}(\operatorname{rad}(n))$ follows because a nonzero $\mu(n/k)$ forces $g(n)\mid k$. Put $R=\operatorname{rad}(n)$ and $f_R(v)=\sum_{d\mid R,d\le v}\mu(d)\log(d/v)$. Its slopes in $\log v$ have magnitude at most $2^{\omega(R)}$. Changing $B_g/g$ to $\sqrt R$ therefore costs at most $2^{\omega(R)}|\log(x/n)|/2$ per product, which is power-small after absolute counting and normalization. The discarded large $g$ can now be restored by the same square-divisor bound.

For $R$ with at least two prime factors, complementing divisors gives $f_R(v)=\mu(R)f_R(R/v)$. Thus all odd $\omega(R)\ge3$ coefficients vanish at the exact midpoint, with no upper bound on $\omega(R)$. If $P>\sqrt R$ divides $R$, only divisors of $R/P$ occur and the coefficient is $-\Lambda(R/P)$ when $R/P>1$. For even $\omega(R)\ge4$ and $R=PS$ with $P$ its largest prime, splitting divisors by $P$ and reflecting $f_S$ gives the exact coefficient $-2 f_S(\sqrt R/P)$. If $\sqrt R/L^J\le P\le\sqrt R$, for fixed $J$, only divisors $d\le L^J$ enter. The bound is $O(\log L)$ times their count. Fix $g,d$ and apply the one-prime version of the preceding reciprocal lattice sieve to $n=gdPb$, with $b$ unrestricted. It gives $O(x/(gdTL))$ prime attachments per unit bin and dyadic scale. Summing $g,d$ harmonically, the scales, and the kernel bins gives $O((\sqrt X/T)(\log L)^6/L^3)$ after the original angular progression bound, hence $o(V_L)$ through $X=T^2L^{2-\epsilon}$. The remaining even products may therefore be restricted to $P<\sqrt R/L^J$ for any fixed $J$.

The complete midpoint coefficient also has the exact integral expression, valid for $n>1$,
$$
 C_{\sqrt R}(R)=\frac{\Lambda(n)}{2}
 +\frac1{2\pi}\int_0^\infty
       \Re\prod_{p\mid n}(p^{-iu}-p^{iu})\,\frac{du}{u^2}.
$$
Indeed $f_R(v)$ equals half the full sum of $\mu(d)(\log(d/v)-|\log(d/v)|)$. The full logarithm sum is $-\Lambda(R)$. At $v=\sqrt R$, insert the cosine integral for $|\log(d^2/R)|$. The constant part cancels by $\sum_{d\mid R}\mu(d)=0$, and the cosine sum factors into the displayed product. Its real part vanishes for odd $\omega(R)$. Also $\Lambda(R)=\Lambda(n)$ and $-\mu(R)\Lambda(R)=\Lambda(R)$.

Write $A_u(n)=\prod_{p\mid n}(p^{-iu}-p^{iu})$. For $\Re s>1$ its Dirichlet series is $\zeta(s+iu)/\zeta(s-iu)$ times an Euler product with local factors $1+O(p^{-2\Re s})$, uniformly in $u$. This follows by matching the linear term $p^{-s}(p^{-iu}-p^{iu})$. The real part in the arithmetic coefficient uses the half-sum of shifts $u$ and $-u$. The $u$ integral can be restricted to $L^{-C}\le u\le L^C$ at any desired inverse-logarithmic precision by increasing fixed $C$. On unit bins Shiu bounds the absolute sum of $2^{\omega(n)}$ by $O((x/T)L)$. The large-$u$ tail gains $L^{-C}$, and for the small-$u$ tail the two sine factors give the additional bound $O(u^2 L^2)$ on the product divided by $2^{\omega(n)}$. The original compact kernel and azimuth progression then preserve these tail estimates. With the zero-free region given by [the frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), Mellin inversion shifts the two ratios to the right of the critical line. Their pole heights $\pm u$ lie below the positive Gevrey height trim, making the residue terms negligible. The remaining integral retains the original center phases and azimuth coefficients.

More precisely, write $R_X=\sqrt X/T$. The contribution of $u\le U_-\le1/L$, divided by $V_L$, is $O(R_X U_-L\log L)$. Use the multiplicative weight $f(p^a)=\min(8,2\log p/L)$, which satisfies $|\Re A_u(n)|\le(uL)^2f(n)$ on the compact window, and $\sum_{p\le 2x}f(p)/p=O(1)$. Shiu and the original progression give the stated bound.

For the upper tail, let $\kappa_0=4/\pi$, the mean of $2|\sin|$ over a period, and use $f_u(p^a)=2|\sin(u\log p)|$. Uniformly for $u\le L^D$ with fixed $D$, split the prime harmonic sum at $L^{2D+4}$. The small primes cost at most $2\log\log L+O_D(1)$. Above this point the RH prime count and partial summation give, to $O(1)$, the integral of $2|\sin(uv)|\,dv/v$ from $(2D+4)\log L$ to $\log(2x)$. The part with $uv\le1$ is bounded. On the rest, the zero-mean part has a bounded primitive after rescaling by $u$, giving an upper bound $\kappa_0\log(L/\log L)+O_D(1)$. Shiu, the kernel bins, and the original progression therefore bound the contribution over $U_+\le u\le L^D$, relative to $V_L$, by $O(R_X L^{\kappa_0-1}(\log L)^{3-\kappa_0}/U_+)$. The previously established absolute tail handles $u>L^D$. In particular for $X\le T^2L^{2-\epsilon}$ one can retain just $L^{-2+\epsilon/2-\nu}\le u\le L^{4/\pi-\epsilon/2+\nu}$ for fixed $0<\epsilon<2$ and $\nu>0$.

The remaining continuous contour can also be moved to $\Re s=1/4+\delta$, with fixed $0<\delta<1/12$. With $q=p^{-s}$, $\alpha=p^{-iu}$, $\beta=p^{iu}$, the Euler remainder above has coefficients $1-\alpha^2+\alpha-\beta$ at $q^2$ and $2-\alpha^2-\beta^2$ at $q^3$. Extract the factors
$$
\frac{\zeta(2s)\zeta(2s+iu)}{\zeta(2s+2iu)\zeta(2s-iu)}
\frac{\zeta(3s)^2}{\zeta(3s+2iu)\zeta(3s-2iu)} .
$$
The remaining local factors are $1+O(p^{-4\Re s})$. On the left line the functional equation reflects the original ratio to the right of the critical line, and the two- and three-fold arguments also lie to its right. The normalized left-line error is $x^{-1/4+\delta}T^{o(1)}$. Choose denominator heights near $\pm T^{1/3}$ and $\pm T^2$ avoiding zeros, and translate the edges by $\pm u$ for the two ratios. Such heights have a polynomial bound for the reciprocal on the strip by averaging the sum of $\log^+(1/|t-\gamma|)$ over nearby zero ordinates and integrating the local partial-fraction formula. The Gevrey weight makes the horizontal edges and the grouped low-height residues negligible. The remaining terms are the exact residues of $x^s H_T(s)\zeta(s\pm iu)E_{\pm u}(s)/\zeta(s\mp iu)$ at $s=\rho\pm iu$, where $H_T$ is the Mellin weight of the compact kernel. Each direction has weight $du/(4\pi u^2)$. The remaining signed sum retains the original azimuth coefficients and includes the exact zero multiplicities.

## The integer midpoint gives the pure ζ quotient

First choose the common $B=D=\sqrt x$ in the logarithmic band. The existing short-$m$ bound applies. The centered cutoff exchange occurs on polylogarithmically wide strips of $m,k$ near $\sqrt x$, with changed log weights $O(L^{12}/T)$. For each $n$ in the compact packet the slope of $C_B(n)$ in $\log B$ has magnitude at most $d_2(n)$. Thus replacing $\sqrt x$ by $\sqrt n$ inside the arithmetic coefficient costs at most $d_2(n)|\log(x/n)|/2$ per product, a power-small error after counting and normalizing.

Write $b_u(n)=\sum_{d\mid n}\mu(d)e^{iu\log(d^2/n)}$. The complete midpoint coefficient has the exact form
$$
 C_{\sqrt n}(n)=\frac{\Lambda(n)}{2}+\frac1{2\pi}\int_0^\infty \Re b_u(n)\,\frac{du}{u^2}
 \qquad(n>1).
$$
Indeed the half-sum of $\mu(d)(\log(d/\sqrt n)-|\log(d/\sqrt n)|)$ over all divisors equals the restricted lower sum. Its first part is $-\Lambda(n)/2$, and the cosine formula for the absolute value supplies the integral with positive sign. Complementing the divisors to express $C_{\sqrt n}(n)$ adds $\Lambda(n)$. The series of $b_u$ is exactly $\zeta(s+iu)/\zeta(s-iu)$ for $\Re s>1$. This gives a pure quotient for the full signed packet.

At $p^a$, $a\ge1$, the coefficient is $p^{-iu(a-1)}(p^{-iu}-p^{iu})$. Consequently $|b_u(n)|=|A_u(n)|$ and the same upper shift cutoff applies. For $u\le1/L$, the earlier bound for the real part also transfers. At least two prime factors give two small sine factors. At prime powers the real part gains the additional sine of $u\log(n/\operatorname{rad}(n))$, and at primes it vanishes. The logarithmic shift interval above therefore remains valid. The contour for the pure quotient may now be taken to any fixed negative half-integer. The functional equation bounds the ratios on that line, and the trivial-zero and other low-height poles are grouped in the Gevrey tail. At a simple zero the retained one-sign expression is $x^{\rho+iu}H_T(\rho+iu)\zeta(\rho+2iu)/\zeta'(\rho)$. At a multiple zero use the exact residue of the pure quotient.

For $u\le U\le1/L$ and $\omega(n)\ge j$ with fixed $j\ge2$, the local bound gives $|\Re b_u(n)|\le(uL)^j f(n)$ with $f(p^a)=\min(8,2\log p/L)$. Shiu and the original progression bound the integrated contribution relative to $V_L$ by $O((\sqrt X/T)(UL)^{j-1}\log L)$. For $\omega(n)=3$ the extra radical-quotient sine gives the same bound with $j=4$. Prime powers contribute negligibly by counting roots. When $\omega(n)=2$ and $n$ is not squarefree, first delete a large radical quotient using the square-divisor bound. Only $n=Pp^a$ with prime $P$, $a\ge2$, and $p^a$ polylogarithmic remains. Its integrated weight is $O(U\log p\log P)$, and Shiu at $x/p^a$ plus $\sum\log p/p^a<\infty$ gives relative bound $O((\sqrt X/T)U\log L)$. Thus through $X\le T^2 L^{2-\epsilon}$ and $U\le L^{-(4-\epsilon/2)/3-\nu}$, for fixed $0<\epsilon<2$ and $\nu>0$, this low-shift part reduces to squarefree semiprimes. Their exact integrated weight is $-4\int\sin(u\log p)\sin(u\log P)\,du/u^2$ over the retained endpoints. The existing endpoint sieve applies to that weight by its bound $O(UL\log p)$ for $p<P$. The remaining signed estimate concerns their intermediate factor sizes and the higher shifts.

A smoothed midpoint covers every original center in any fixed polynomial range. Choose an even smooth function $\phi$ of mass one supported on $[-1,1]$, put $h=T^{-1/4}$ and $\phi_h(v)=\phi(v/h)/h$, and replace $|v|$ in the midpoint by $A_h(v)=(|\cdot|*\phi_h)(v)$. The new coefficient is $\frac14\sum_{mk=n}\mu(m)[\log(k/m)-A_h(\log(k/m))]$. Its difference from the exact midpoint is $O(hd_2(n))$, which is power-small in the compact sum when $x\ll T^2$. At larger $x$ use its difference from $\Lambda(n)$, with inner weight $w_h(v)=(v+A_h(v))/4$. This weight is zero for $v\le-h$. Thus on the compact support $m\le\sqrt x\exp((h+L^{12}/T)/2)$ and the cofactor scale $x/m$ is larger than a sufficiently large constant times $T$ once $x\ge C_0T^2$. In the preceding nonstationary Poisson proof the added amplitude has $j$th derivative $O_j(L^C h^{-j})$ in the scaled cofactor. The phase derivative is bounded below by a constant times $T/\operatorname{poly}(L)+|\ell|x/m$ on its fixed scaled support. Repeated integration by parts absorbs the loss $h^{-j}$ and saves arbitrary powers for every fixed polynomial ceiling on $x$.

Evenness of $\phi$ inserts precisely $\widehat\phi(hu)$ in the pure quotient integral by the cosine formula for $A_h$. At $x\le T^{P_0}$ for any fixed $P_0$, the two-sine bound and the compact support remove $u<T^{-M}$ for sufficiently large fixed $M$. Rapid decay of $\widehat\phi$ removes $u>T^{1/4+\delta}$ for fixed $0<\delta<1/12$ to arbitrary power precision. The shifted low poles still fall in the Gevrey tail, and the high-zero residue weight is $\widehat\phi(hu)\,du/(4\pi u^2)$ in each direction. This extends the pure residue representation to the entire original angular support. With inverse-logarithmic accuracy at the bounded critical centers, one may instead take a compact Gevrey-2 $\phi$ and $h=L^{-B_0}$ for sufficiently large fixed $B_0$. Shiu on unit bins bounds the new midpoint error, and $\widehat\phi(hu)\ll\exp(-c\sqrt{hu})$ then permits $u\le L^{B_0+2+\nu}$ for any fixed $\nu>0$ at every polynomially bounded center.

## A signed bound for large shifts

The full pure-quotient integral admits a fixed upper shift bound on the whole polynomial angular support. In every fixed logarithmic band $x\le T^2L^{C_0}$, it suffices to keep $u\le O(L^{-1}(\log L)^{1+\kappa})$ for any fixed $\kappa>0$. Both truncations have arbitrary inverse-logarithmic accuracy with the original centers and azimuth coefficients.

On the logarithmic band use the compact midpoint smoothing above and a smooth dyadic shift partition. A shift piece of scale $U$ gives, after integrating the cosine in $\Re b_u(n)$,
$$
 \frac{G_U(w)}U,\qquad
 G_U(w)=\int a(v)\widehat\phi(hUv)\cos(Uvw)\,\frac{dv}{v^2},
 \qquad w=\log(m/k).
$$
Here $a$ is supported on a fixed compact positive interval. Choose the density and cutoff in a fixed compact Gevrey class of order $1<s<1+\kappa$. The derivative estimates for the scaled multiplier are uniform in $hU$. In fact the $j$th derivative of $\widehat\phi(zv)$ is $z^j$ times the transform of $t^j\phi(t)$. Integrating by parts $j$ times gains $(zv)^{-j}$, and Leibniz's formula bounds the differentiated amplitude by $C^{j+1}(j!)^s$. Thus $G_U(w)\ll\exp(-c(U|w|)^{1/s})$ and $G_U'(w)\ll U$ uniformly.

Use a smooth balancing cutoff supported at $|w|\le\delta L$ for sufficiently small fixed $\delta>0$, with a plateau on half this interval. Outside the plateau the exponential factor is smaller than all inverse powers of $L$ once $U\ge L^{-1}(\log L)^{1+\kappa}$. The Shiu bound on unit bins gives $O((x/T)L\log L)$ for the compact absolute $d_2$ sum, so the far imbalance, including the factor $1/U$, is negligible after normalization and original angular summation.

In the balanced region put $v=T\log(mk/x)$, so $w=\log(m^2/x)-v/T$. The balanced multiplier $G_U(w)/U$ has derivative $O(1+1/(UL))$ with the cutoff included. Hence it can be frozen at $\log(m^2/x)$ on the integer packet with error $O(L^{12}/T)$ per pair. On a dyadic $m$ scale $M$ there are $O(M+xL^{12}/T)$ pairs. The support gives $M\ll\sqrt{x}T^{\delta/2}$, so the normalized freeze error saves a fixed power. The remaining sum is the established unit-weight short-$m$ packet with a smooth multiplier of polylogarithmic variation in $m$. Its range is below the original strengthened cutoff by a power. Partial summation over the dyadic intervals therefore gives a power saving for the balanced part. The cutoff preceding the Poisson step is retained with the same nonstationary estimate.

At higher centers use the convolution of $N=\lfloor c\log(x/T^2)\rfloor$ copies of a fixed even compact density, where $0<c<1$. The support $[-N,N]$ keeps the complementary cofactor scale at least $\sqrt{x}e^{-N/2-o(1)}$, so the same nonstationary midpoint transport applies. Its shift weight is $\widehat\phi(u)^N$. Select a fixed $U_*$ with $q=\sup_{u\ge U_*}|\widehat\phi(u)|$ and $c\log(1/q)>1/2$. The Shiu absolute compact bound then makes the upper tail $O((x/T^2)^{-\eta_1}\log L)$ for some fixed $\eta_1>0$. Increasing $C_0$ reaches any prescribed inverse-logarithmic accuracy on $x\ge T^2L^{C_0}$ with this same $U_*$. At bounded critical centers the earlier lower tail also permits $u\ge L^{-1}(\log L)^{-1-\kappa}$. The remaining signed estimate has the original angular weights on these retained shifts.

### From the positive-height zero sum to even arithmetic moments

Let $\Phi(s)=H_T(s)\sum_m a_m x_m^{s-1/2}$ use the original positive-height compact kernel and coefficients. Fix an upper shift bound $U_*>0$ and a polynomial center range $T^\beta\le x_m\le T^C$, with $0<\beta<C$ fixed. Choose admissible unshifted denominator heights $h_0\in[T^{1/3},T^{1/3}+1]$ and $h_1\in[T^2,T^2+1]$ by the same logarithm-sum average as above. Denote the paired residue sum over $h_0<\Im\rho<h_1$ by $P_{\rm clip}(u)$. For each sign $\epsilon=\pm1$, put $s=w+\epsilon iu$. The integrand on the corresponding rectangle is then
$$
 \Phi(w+\epsilon iu)\frac{\zeta(w+2\epsilon iu)}{\zeta(w)}.
$$
The numerator pole lies below $h_0$ throughout $|\Re u|\le U_*+1$, $|\Im u|\le\eta=1/16$, and the denominator ordinates in the rectangle are fixed. For real $u$ the $s$-variable edges are shifted by $\epsilon u$. The contour uses the actual pole order at each denominator zero, accounting for any cancellation by a numerator zero.

Use vertical edges at $3/2$ and $-D-1/2$ for a fixed positive integer $D$. The ordinary fixed-strip zeta bounds and the reciprocal bound at the good heights control the horizontal integrands by a polynomial in $T$. Left of $-1/2$ the reciprocal bound also follows from the functional equation. The tilted Gevrey kernel makes the horizontal integrals and the complementary portions of both vertical lines smaller than any fixed negative power of $T$, uniformly on the shift strip. Bounded shifts do not affect the height gap. For $|t|$ beyond a fixed multiple of $T^2$, integration by parts gives the integrable decay.

On the full left line, the functional equation and Stirling's formula give $\left|\zeta(w+2\epsilon iu)/\zeta(w)\right|\ll_{D,U_*}(2+|t|)^{4\eta}$. The reflected arguments are in the region of absolute convergence and the compact portion of the edge stays away from the trivial zeros. The $L^1$ norm of $H_T(w+\epsilon iu)(2+|t|)^{4\eta}$ there is $O_{D,U_*}(T^{4\eta}L^{C_D})$ by integration by parts in the compact kernel, whose fixed derivative norms are polylogarithmic. The factor $x_m^{-D-1+\eta}$ thus makes the full left integral $O_{N,U_*,\beta}(T^{-N}\sum_m|a_m|)$ on choosing $D$ large enough for the prescribed $N$.

Return the full right line to $\Re s=3/2$ after changing variables. All shifted zeta arguments stay to the right of one along this translation. Its paired Mellin integral equals
$$
 {\mathcal{A}}(u)=2\sum_m\frac{a_m}{\sqrt{x_m}}\sum_n
 K(T\log(n/x_m))\sum_{d\mid n}\mu(d)\cos(u\log(d^2/n)).
$$
The difference $P_{\mathrm{clip}}-{\mathcal{A}}$ is even and holomorphic on the shift strip. Its value at zero vanishes. The contour then integrates the entire function $2\Phi$, and the Dirichlet side has support only at $n=1$, outside the compact window for large $T$. Cauchy's estimate at zero and the uniform error elsewhere give
$$
 P_{\mathrm{clip}}(u)={\mathcal{A}}(u)+O_{N,U_*,\beta}(u^2T^{-N}\sum_m|a_m|)
 \qquad (|u|\le U_*).
$$
This error is integrable against $du/u^2$ down to zero. The same fixed shift range covers the high centers with the convolution cutoff.

In the logarithmic center band $T^2/L^4\le x_m\le T^2L^C$, take retained endpoints $0\le u_0\le U\ll L^{-1}(\log L)^{1+\kappa}$ and the original midpoint multiplier $W$, with $|W|\le1$. Write $M_{2j}(n)=\sum_{d\mid n}\mu(d)\log^{2j}(d^2/n)$. Since $\log n\le3L$ on the compact packet, Taylor's formula for each real cosine gives an error at most $2d_2(n)(3Lu)^m/m!$ after terms through order $2J$, where $m=2J+2$. After integrating against $W(u)\,du/u^2$ this costs at most $2d_2(n)U^{-1}(3LU)^m/((m-1)m!)$. Write $U^{-1}(3LU)^m=3L(3LU)^{m-1}$. Taking $m-1\ge6e LU$ bounds the factorial ratio by $2^{-(m-1)}$. Taking also $m-1\ge c_A\log L$ absorbs the compact $d_2$ sum and the polynomial azimuth bound at any prescribed inverse-logarithmic accuracy. Hence $J=O_A(LU+\log L)$ terms suffice. Each $M_{2j}$ occurs with the exact coefficient $2(-1)^j/(2j)!$ times $\int_{u_0}^{U}W(u)u^{2j-2}\,du$.

For $n>1$ put $r=\omega(n)$, $\ell_p=\log p$, and $\delta=\log(n/\operatorname{rad}(n))$. The generating function for the divisor moments is $(-2)^r e^{-\delta z}\prod_{p\mid n}\sinh(\ell_p z)$. Its even part is $2^r\prod_{p\mid n}\sinh(\ell_p z)$ times $\cosh(\delta z)$ for even $r$ or $\sinh(\delta z)$ for odd $r$. All even moments are nonnegative. For $j\ge1$ they are positive exactly when $r\le2j$ and either $r$ is even or $\delta>0$. In degree two this recovers $M_2=4(\Lambda*\Lambda)$. The signed compact kernel and complex azimuth coefficients remain in each arithmetic sum.

#### Squarefree support and the two-prime endpoints

Take $T^2/L^4\le x\le X\le T^2L^{2-\epsilon}$ with $0<\epsilon<2$, and write $R_X=\sqrt X/T$ and $V_L=L^{-2}\log L$. Put $g=n/\operatorname{rad}(n)$ and $f_u(p^a)=2|\sin(u\log p)|$ multiplicatively. The factorization $b_u(n)=(-2i)^{\omega(n)}e^{-iu\log g}\prod_{p\mid n}\sin(u\log p)$ makes the paired coefficient vanish on squarefree $n$ with odd $\omega(n)$.

The original weighted square-divisor estimate deletes $g>L^B$ at arbitrary inverse-logarithmic precision for large fixed $B$. In fact $n$ has a square divisor $d^2\ge g$, and the integrated weight is $O(Ld_2(n))$ by subtracting $1$ inside each cosine and integrating $\min(1,(3Lu)^2)/u^2$. For $g\le L^B$, each $p^a\parallel n$ with $a\ge2$ satisfies $p^a\le L^{2B}$. Prime powers alone have integrated weight $O(UL^2)$ by the two-sine bound. Counting roots for each exponent gives $O(L+\sqrt x/T)$ prime powers per unit bin and hence a power saving after normalization.

In each other nonsquarefree term, write $n=p^a m$ with $a\ge2$, $m>1$ and $p\nmid m$. Upper bound by summing over all such decompositions. For $u\le1/L$, use $f_u(m)\le (uL)f_L(m)$ with $f_L(p^a)=\min(8,2\log p/L)$. The prime harmonic sum for $f_L$ is $O(1)$. For $u\ge1/L$, splitting the prime harmonic sum of $f_u$ at $e^{1/u}$ gives the upper bound $2\log(1+uL)+O(1)$. On each unit bin at $x/p^a$, Shiu's bound for $f_u(m)$ is consequently $O(x(1+uL)^2/(p^a TL))$ in the upper range. The factor at $p$ satisfies $\sum_{p,a\ge2}f_u(p)/p^a\ll u$ on both ranges. The lower range therefore gives an integrated weight per bin $O(x/(TL))$. The upper range costs $O((x/(TL))\int_{1/L}^U(1+uL)^2\,du/u)$ when $U\ge1/L$. Summing kernel bins and applying the original angular progression and normalization gives $O(V_L(R_X/L)\log L(1+UL)^2)=o(V_L)$. These estimates hold with any retained subinterval and $|W|\le1$.

For squarefree $n=pq$ the paired coefficient is $-8\sin(u\log p)\sin(u\log q)$, so the integral has modulus at most $8U\log p\log q$.

Put $W_1=L^{\epsilon/2}/(\log L)^{2+\kappa+\eta}$ for any fixed $\eta>0$. For $p\le q$ the same Shiu estimate deletes $p\le e^{W_1}$ using the harmonic sum $\sum_{p\le e^{W_1}}\log p/p=O(W_1)$. At the other endpoint $p\ge T e^{-W_1}$, the reciprocal Selberg bound above gives $O(x/(TL^2))$ pairs per unit bin and dyadic block, uniformly for $p\ge T^{2/3}$. There are $O(1+W_1+\log L)$ blocks. The integrated weight, kernel bins and original angular progression give $O(V_L U R_X(1+W_1+\log L)\log L)=o(V_L)$. The remaining signed sums have squarefree support. They consist of semiprimes with an intermediate smaller factor and products of an even number of distinct primes at least four.

### Deletions from the logarithms of marked prime factors

Keep the original coefficients, kernel and normalization on $T^2/L^4\le x\le X\le T^2L^{2-\epsilon}$, with $0<\epsilon<2$, $R_X=\sqrt X/T$ and $V_L=L^{-2}\log L$. The retained interval satisfies $U\ll L^{-1}(\log L)^{1+\kappa}$ and $|W(u)|\le1$. On the squarefree support write $f_u(p^a)=2|\sin(u\log p)|$ multiplicatively, so $|2\Re b_u(n)|\le2f_u(n)$.

Fix $r\ge1$ and $0<\eta<1$. Let $\mathcal P_i$ be prime sets with $H_i=\sum_{p\in\mathcal P_i}(\log p)/p$. Consider integers admitting a tuple of distinct prime factors $p_i\in\mathcal P_i$ whose product $d$ satisfies $d\le T^{1-\eta}$. The original normalized sum over this class is
$$
 O_{r,\eta}\!\left(V_L R_X\log L\,(1+UL)^{r-1+4/\pi}
                      \prod_{i=1}^r\frac{H_i}{L}\right).
$$
For each representation $n=dm$ the cofactor $m>1$ is coprime to $d$. In a unit logarithmic bin its interval is at $y\asymp x/d$ with length $\asymp y/T$, at least a fixed power of $y$ since $y\gg T^{1+\eta}/L^4$. Thus Shiu's estimate is uniform in the marked tuple. For $u\le1/L$ use $f_u(m)\le (uL)f_L(m)$, where $f_L(p^a)=\min(8,2\log p/L)$ has bounded prime harmonic sum. For $u\ge1/L$, the prime harmonic sum of $f_u$ is at most $(4/\pi)\log(1+uL)+O(1)$. Primes up to $e^{1/u}$ cost $O(1)$ by the logarithm-weighted prime harmonic bound. On the interval above $e^{1/u}$, the RH prime-counting estimate and partial summation replace the sum by $\int_{1/u}^{\log(2y)}2|\sin(uv)|\,dv/v$ with uniformly bounded error. The periodic function $2|\sin t|$ has mean $4/\pi$ and its mean-zero part has a bounded primitive.

For each marked factor, sum $f_u(p_i)/p_i\le2u(\log p_i)/p_i$. Multiplicativity and Shiu bound the total mass in one bin by $(x/(TL))u^r\prod H_i$ times $O_r(uL)$ on the lower shift interval or $O_r((1+uL)^{4/\pi})$ on the upper one. Integrating against $|W(u)|du/u^2$ costs $O_r(L^{1-r}(1+UL)^{r-1+4/\pi})$ after the $u^r$ factor. The kernel bins cost $O(\log L)$. Division by $\sqrt x$, the original $T/N(T)$ normalization and the progression bound for $c_x$ give the displayed estimate. The absolute upper bound can count multiple representations of the same integer.

The conclusion yields a deletion criterion using the logarithms alone. For every fixed $r$ and $\delta>0$, a squarefree integer containing $r$ distinct prime factors satisfying
$$
 \prod_{i=1}^r\log p_i\le Z,\qquad
 1\le Z\ll \frac{L^{r-1+\epsilon/2}}
                  {(\log L)^{\,r+(r-1+4/\pi)(1+\kappa)+\delta}}
$$
belongs to a class of contribution $o(V_L)$. First impose the marking cap $d\le T^{1-\eta}$ and divide each $\log p_i$ into dyadic bins starting at $\log 2$. The prime harmonic mass of the $k$th bin is $O(2^k)$. Summing products of these masses over the boxes with product at most a fixed multiple of $Z$ gives $O_r(Z(1+\log(2Z))^{r-1})$ by grouping the bin indices by their sum. The bound above then saves $(\log L)^{-\delta}$. To treat a tuple above the cap, discard its largest logarithm. For a tuple of size $k$ this logarithm is at least $(1-\eta)L/k$. Repeat while the cap fails. At size one the remaining logarithm would be $O_r(Z/L^{r-1})=o(L)$, so the process stops with at least one factor. At the stopping size $k$ the normalized threshold is $O_r(Z/L^{r-k})/L^k$, and both logarithmic losses are at most those for $r$. The sum over the possible stopping sizes proves the criterion.

In particular, two distinct prime factors below $\exp(L^{1/2+\epsilon/4-\delta})$ suffice for deletion for fixed $0<\delta<1/2+\epsilon/4$. The single-marked-factor bound also deletes a collection of thin intermediate factor ranges if their total prime harmonic mass satisfies the $r=1$ threshold and the marked primes are at most $T^{1-\eta}$.

### Exact midpoint weight for four primes

For a squarefree product of four primes let $a\le b\le c\le d$ be their logarithms. Its complete sharp midpoint coefficient is
$$
 C_{\sqrt n}(n)=\min\{2a,\max(0,a+b+c-d)\}.
$$
To verify it, write $B_\ell=\mathbf 1_{[-\ell,\ell]}$, $F=B_a*B_b$, $G=B_c*B_d$ and $H=F*G$. With the angular Fourier convention $\widehat B_\ell(u)=2\sin(\ell u)/u$, one has $2\Re b_u(n)=2u^4\widehat H(u)$. The midpoint identity and Fourier inversion give $C_{\sqrt n}(n)=-H''(0)/2$. The derivatives $F'$ and $G'$ are odd and equal to $-1$ on the respective positive intervals $(b-a,b+a)$ and $(d-c,d+c)$, vanishing elsewhere on the positive axis. Their convolution is the continuous second derivative $H''$. At zero it is negative twice the intersection length of the intervals, which is the stated formula. The coefficient is positive precisely when the largest prime is smaller than the product of the other three.

The same Fourier inversion for any even number $r$ of distinct primes gives $C_{\sqrt n}(n)=-H^{(r-2)}(0)/2$, where $H$ is the convolution of their $r$ indicator intervals. The four-prime sign is specific to that count. At six primes the weights for $(2,3,5,7,11,13)$ and $(2,3,5,7,11,2297)$ are $\tfrac12\log(13^4/(2^8 3^4 5^4))<0$ and $\log(2310/2297)>0$, respectively. The two values follow by including exactly the divisors $k$ with $k^2\le n$ in the defining finite sum.

For the four-prime class complete midpoint smoothing by an even probability density on $[-h,h]$ changes each weight by at most $4h$. This follows by applying the $h$ bound for smoothing the absolute value to the sixteen divisor terms. Unit-bin counting and the original angular normalization give total error $O(V_LhR_X\log L)$. Identifying the independently truncated shift integral of this class requires its own tail bound. The formula evaluates the exact complete arithmetic coefficient.

The weight is also the length of the set of $\lambda\ge0$ for which all four primes lie in $[e^{\lambda/2},\sqrt n\,e^{-\lambda/2}]$. In a packet at $x$, replacing $\sqrt n$ by $\sqrt x$ changes this length by at most $|\log(n/x)|$ and gives a power-small total error. Set $P_j(x,\lambda;t)=\sum_{e^{\lambda/2}\le p\le\sqrt x e^{-\lambda/2}} p^{-ijt}$. Newton's identities express the sum over distinct four-prime products as
$$
 E_4(x,\lambda;t)=\frac{P_1^4-6P_1^2P_2+3P_2^2+8P_1P_3-6P_4}{24}.
$$
For the original symbol $K(v)=\int w(r)e^{-irv}\,dr$, the complete four-prime packet at $x$ is $T^{-1}\int_0^{(\log x)/2}\int_{\mathbb R}w(t/T)x^{it}E_4(x,\lambda;t)\,dt\,d\lambda$ to the stated freezing error before summing the original angular coefficients. Each product is counted once. The signed sum retains the exact center in both the prime interval and the height phase.

### Complementary divisor gaps

For an even squarefree product with prime logarithms $\ell_i$, let $a,b$ be any pair. For each choice of the other signs let $H$ be their signed log sum and let $\epsilon_*$ be their sign product. The exact sharp midpoint formula is
$$
 C_{\sqrt n}(n)=-\frac12\sum_{\rm complement}\epsilon_*
       \left|[-a,a]\cap[-H-b,-H+b]\right|.
$$
Indeed the coefficient is $-1/4$ times the signed sum of $|\log(d^2/n)|$ over all divisors. At fixed complement signs, the second centered difference of $|H|$ of widths $2a,2b$ equals twice the interval intersection. This follows by integrating the distributional second derivative $2\delta_0$. A nonzero sharp coefficient therefore requires, for every pair, a complementary divisor $d$ of $R=n/(p_ip_j)$ with $|\log(d^2/R)|<a+b$. At a given pair the overlap is at most $(a+b-|H|)_+$.

The same test gives a deletion for the retained shifts with a gap. Fix the Gevrey order $1<s<1+\kappa$ and take $B=L/(\log L)^\theta$ with $0<\theta<1+\kappa-s$. Suppose some pair satisfies $|H|\ge a+b+B$ for every complementary choice. Then the sharp coefficient vanishes and every divisor phase has modulus at least $B$. The complete smoothing on $[-h,h]$ preserves these absolute values. On each dyadic omitted scale $U_j\ge U\asymp L^{-1}(\log L)^{1+\kappa}$, the uniform Gevrey bound gives $O(U_j^{-1}e^{-c(U_jB)^{1/s}})$ per divisor phase. It sums to arbitrary inverse-logarithmic accuracy even after the compact $d_2$ bound and the original angular sum. The gap condition requires at least four factors. At $0\le u\le1/L$ the sine product is bounded by $(uL)^4 f_L(n)$ with bounded prime harmonic sum for $f_L$. Shiu and integration to $u_0$ bound the normalized lower tail by $O(V_L R_X\log L\,(u_0L)^3)$. For $u_0\le L^{-2+\epsilon/2-\nu}$ and fixed $\nu>0$ this is $o(V_L)$. The whole deletion uses the original shift interval and its angular weights.

For six prime factors with logarithms within bounded errors of $(0.01,0.01,0.22,0.31,0.62,0.83)L$, the first pair has sum $0.02L+O(1)$. The closest subset sums of the four remaining logarithms to their half-total are $0.93L$ and $1.05L$ up to bounded errors. Hence their signed log gaps are at least $0.12L+O(1)$. All prime logarithms have order $L$ and the largest is below the half-total. Such sizes can be realized by distinct primes in fixed-ratio intervals. This gives a gap deletion beyond the dominant-prime and small-log conditions.

### Joint mean square for the intermediate prime factors

Keep the original compact kernel $K(v)=\int w(r)e^{-irv}\,dr$, with $0\le w\le1$, $A=L^{12}$, $a_0=L^{-6}$, and $K$ supported on $[-A,A]$. In one shell $X\le x_m<2X$ of the original centers put $A_a(t)=\sum_m a_m x_m^{-1/2+it}$ and $\sigma(a)^2=\sum_m|a_m|^2$. Take the actual smaller and larger prime intervals inside $[M,2M)$ and $[Q,2Q)$, with $MQ\asymp X$. Assume $e^W\ll M\ll T e^{-W}$, where $W/\log L\to\infty$ and $W=o(L)$. This includes the remaining intermediate factors. Let $P'_M$ and $Q'_Q$ be the physical-height derivatives of the corresponding unweighted prime polynomials.

Expanding $\int w(t/T)|A_a(t)P'_M(t+\alpha)|^2\,dt$ leaves only pairs whose center and prime ratios agree to logarithmic precision $A/T$. For distinct centers and a ratio $k=x_n/x_m$ or its reciprocal, this requires $|p'-kp|\le\delta=CMA/T$. Choose a coprime approximation $f/q$ with $1\le q\le D=\lfloor\sqrt{T/A}\rfloor$ and $\theta=qk-f$ of modulus at most $1/D$. If $q\ge e^{W/4}$, split the possible $p$ into blocks of at most $q$ consecutive integers. In each block the progression has rational step $f/q$ up to displacement at most $1/D$ from its offset. The distinct rational residues give $O(q\delta+q/D+1)$ candidates per block. The total is $O(M e^{-cW})$ for some fixed $c>0$, using $q\delta\le D\delta\ll M\sqrt{A/T}$ and $M\gg e^W$.

For $q<e^{W/4}$, put $j=qp'-fp$. Then $|j-\theta p|\le q\delta=o(1)$. If $j=0$, primality and $p>q$ force $q=f=1$ and $p'=p$. The original fixed-frame separation $|\log(x_m/x_n)|\gg L^{-C_0}$ excludes $|k-1|\le1/D$ for distinct centers. Thus $j\ne0$, and any candidate gives $M|\theta|\gg1$. There are $O(M|\theta|)$ possible $j$. Each imposes one residue class modulo $q$ and an interval for $p$ of length $O(q\delta/|\theta|)$. Summing gives $O(M|\theta|+M\delta)=O(M e^{-cW})$. For equal centers the only surviving terms have $p=p'$. Since the center count and prime logarithmic weights are bounded by powers of $L$, the joint norm is
$$
 T(1-a_0)\left(\sum_m\frac{|a_m|^2}{x_m}\right)
             \left(\sum_{p}(\log p)^2\right)
 +O\!\left(\frac{TM}X e^{-c'W}\sigma(a)^2\right)
$$
for a fixed $c'>0$. The shifts and sharp prime subintervals preserve this bound.

Applying [the frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) gives the long-factor bound $\int w(t/T)|Q'_Q(t+\beta)|^2\,dt\ll TQL^2$. To prove this, on the logarithmic line restrict the signed measure with atoms $\Lambda(n)$ at $\log n$ and density $-e^y$ to the chosen long box. Convolving by the indicator of a symmetric interval of radius $s=c_1/T$, with a small fixed $c_1>0$, multiplies the transform by a factor of modulus at least a constant times $T^{-1}$ for $|t|\le3T$. Plancherel bounds the height integral by $T^2$ times the integral of the squared short multiplicative increments. In the interior the explicit formula expresses these increments as zero terms $e^{y/2}m_\gamma e^{i\gamma y}(e^{s\rho}-e^{-s\rho})/\rho$ and a negligible trivial contribution. Their coefficient bound is $O(\min(s,(1+|\gamma|)^{-1}))$ before multiplicity. A smooth majorant in $y$ has a summable Fourier kernel between unit ordinate intervals. Thus the interior squared integral is bounded by
$$
 O\!\left(Q\sum_{k\in\mathbb Z}\log^2(2+|k|)
                    \min(s,(1+|k|)^{-1})^2\right)
      =O(QL^2/T).
$$
This bound also justifies the mean-square convergence of the zero expansion. The two clipped interval edges contribute $O(Q^2L^2/T^3)$ by counting integers. The restored density has squared norm $O(Q^2L^6/T)$ in $a_0T/2\le t\le2T$, absorbed since $Q/T^2\ll L^2e^{-W}$. Higher prime powers cost $O(\sqrt Q)$ pointwise by Chebyshev and summation over their exponents. The Gevrey weight deals with all exterior heights by $T e^{-c_2L^3}$ times the trivial square bound. All these estimates are uniform for $|\alpha|,|\beta|\le U_*$ on the retained shift interval.

The original angular coefficients also have a sharper square bound within each logarithmic interval. In a fixed chart family, every dyadic scale $s$ has coefficient size $O(L^{-2})$ and the broad frequency bounds $|m_{\rm long}|\ll 1/s$, $|j|\ll Ls$. For two scales $s\le v$, the number of common broad pairs is $O((1+1/v)(1+Ls))=O(Ls/v)$ by the fixed trim. With the broad pair fixed, $\log x_m$ progresses by the fixed short-axis prime logarithm. A logarithmic interval of length $H$ contains $O(1+H)$ such indices. The absolute inner product of the two restricted coefficient arrays is therefore $O((1+H)s/(vL^3))$. Sum over dyadic ratios and apply Cauchy–Schwarz across the fixed number of chart families to get
$$
 \sum_{\log x_m\in I}|a_m|^2\ll \frac{(1+|I|)\log L}{L^3}
$$
for an interval $I$ in the logarithmic center. In particular $\sigma(a)^2\ll(\log L)/L^3$ on one shell.

Cauchy–Schwarz between the two prime norms now gives
$$
 \left|\int w(t/T)A_a(t)P'_M(t+\alpha)Q'_Q(t+\beta)\,dt\right|
 \ll T L\sqrt{\log(2M)}\,\sigma(a)
 \ll T\sqrt{\frac{\log(2M)\log L}{L}}
 \ll T\sqrt{\log L}.
$$
The signed aggregate across boxes at the original centers still requires further cancellation to reach $o(V_L)$.

#### Signed deletion at the small end

Take $Z=o(L^{1/3})$. In the original center band through $T^2L^{2-\epsilon}$, the semiprimes $n=pq$, $p<q$, with $\log p\le Z$, contribute $o(V_L)$. The exact sharp midpoint weight of this class is $-\log p$, by summing the divisors $1,p$ up to $\sqrt n$. First take $W=(\log L)^2$. Shiu at $x/p$ for $p\le e^W$ gives $O(x/(pTL))$ primes in every unit logarithmic bin. Summing $\log p/p$, applying the original kernel and angular progression, and multiplying by $T/N(T)$ give $O(V_L R_X W\log L/L)=o(V_L)$.

For $e^W<p\le e^Z$, group the larger prime in absolute dyadic intervals $[Q,2Q)$. At each actual center $x_m$, restrict $p$ to the primes $\mathcal P_m(Q)$ in $[x_m e^{-A/T}/(2Q),x_m e^{A/T}/Q]$ that satisfy these endpoints. This keeps every supported product. Use the short polynomial
$$
 F_Q(t)=\sum_m\frac{a_m}{\sqrt{x_m}}
               \sum_{p\in\mathcal P_m(Q)}\log p\,
               e^{it(\log x_m-\log p)}.
$$
For a nonempty interval put $M_m=x_m/Q$. The mixed matching condition for distinct centers is the one above with tolerance $\delta_n=C M_nA/T$ and a $p$ interval of length $O(M_m)$. Since $M_n/M_m$ is at most a fixed power of $L$, the large-denominator residual block term $D\delta_n$ is $O(M_m L^6\sqrt{A/T})$. The small-denominator count is $O(M_m/D+M_m\delta_n)$ by the same exclusion of a zero integer difference. Thus the number of mixed matches is $O(M_m e^{-cW})$. In the weighted norm their normalization is $T/Q$ times polynomial powers of $L$, absorbed by the exponential. On the diagonal, Chebyshev gives $\sum_{p\in\mathcal P_m(Q)}(\log p)^2\ll M_m Z$. Writing $\sigma_{\rm all}^2=\sum_m |a_m|^2$ over the entire center band gives $\int w(t/T)|F_Q(t)|^2\,dt\ll (TZ/Q)\sigma_{\rm all}^2$.

Abel summation by $1/\log q$ and the RH long-factor bound on every subinterval of $[Q,2Q)$ give the unweighted prime polynomial norm $O(\sqrt{TQ})$, since $\log Q\asymp L$. Each $Q$ box therefore costs $O((T/N(T))\sqrt Z\,\sigma_{\rm all})$ in the actual signed sum. The logarithmic center band has width $O(\log L)$, so the angular square estimate gives $\sigma_{\rm all}^2\ll(\log L)^2/L^3$. There are $O(Z+\log L)$ absolute $Q$ boxes. If $Z\ge W$, the resulting total is $O(V_L Z^{3/2}/\sqrt L)=o(V_L)$. The case $Z<W$ is already covered by the preceding Shiu bound.

This deletion also applies to the smoothly retained shift representation on this subfamily. Each of the four divisor arguments $\log(d^2/n)$ has modulus $\gg L$, so convolution by the even midpoint density supported in $[-h,h]$ preserves the complete sharp absolute value there. On a dyadic upper-tail scale $U_j\ge U\asymp L^{-1}(\log L)^{1+\kappa}$, the original uniform Gevrey estimate of order $1<s<1+\kappa$ gives error $O(U_j^{-1}e^{-c(U_jL)^{1/s}})$ for each cosine. Summing gives arbitrary inverse-logarithmic accuracy, including the original center and angular sum. If the lower end is truncated at $u_0$, the pointwise bound by $O(u_0 L\log p)$ for the integrated omitted weight gives total $O(V_L R_X u_0 Z\log L)$ by Shiu. This is $o(V_L)$ at the prescribed lower cutoff $u_0\le L^{-2+\epsilon/2-\nu}$ for every fixed $\nu>0$.

#### Transfer of the long prime factor to the zeros

Keep the original centers $T^2L^{-4}\le x_m\le T^2L^C$, their complex angular coefficients $a_m$, and the directed height kernel $K(v)=\int w(r)e^{-irv}\,dr$ supported on $[-A,A]$, where $A=L^{12}$ and $L=\log T$. Let $\mathcal P$ be any subset of the surviving smaller primes with $p\le M\le T e^{-W}$, where $W/\log L\to\infty$ and $W=o(L)$. On the supported product window, $q>p$ because $x_m/p^2\ge e^{2W}L^{-4}$. Each selected semiprime is counted once.

Let $\eta(u)$ be the actual midpoint multiplier on the retained positive interval $[u_0,U]$. Write
$$
 c_\eta(a,b)=-\frac{2}{\pi}\int_{u_0}^U\eta(u)\sin(ua)\sin(ub)\frac{du}{u^2},
 \qquad Y_{mp}=\frac{x_m}{p},\qquad
 h_{mp}=\frac{c_\eta(\log p,\log Y_{mp})}{\log Y_{mp}} .
$$
The local coefficient is $c_\eta$ because $b_u(pq)=-4\sin(u\log p)\sin(u\log q)$ and the midpoint multiplies its real part by $du/(2\pi u^2)$. Pairing both shift signs gives the same coefficient with $du/(4\pi u^2)$. With the full unsmoothed positive interval it recovers $-\log p$ for $p<q$. In the transfer we keep $\eta$ and both endpoints.

Let
$$
 S_\eta=\sum_m \frac{a_m}{\sqrt{x_m}}\sum_{p\in\mathcal P}\sum_{q\ {\rm prime}}
       K(T\log(pq/x_m))\,c_\eta(\log p,\log q).
$$
On the support, $|\log q-\log Y_{mp}|\le A/T$ and $\log Y_{mp}\asymp L$. The bounds $|c_\eta(a,b)|\ll Uab$ and $|\partial_b c_\eta(a,b)|\ll Ua$ follow from the two sines and $|\eta|\le1$. Thus replacing $c_\eta(\log p,\log q)$ by $h_{mp}\log q$ makes an error $O(A L^D/T)$ per term for a fixed $D$. For fixed $m,p$ there are $O(1+AY_{mp}/T)$ integers in the window. After the center normalization and summation the replacement costs $T^{-1}$ times a fixed power of $L$, since $\sum_m|a_m|$ is bounded by a power of $L$.

Now extend the long-prime logarithmic sum to all integers weighted by $\Lambda$. For each exponent $k\ge2$, its extra terms number $O(1+AY_{mp}^{1/k}/T)$ by counting all integer roots. There are $O(L)$ exponents, and $\sum_{p\le M}p^{-1/2}\ll\sqrt M$. The total extra contribution is bounded by a power of $L$ times $M/\sqrt{\min_m x_m}+\sqrt M/T$. This is $O_B(L^{-B})$ for any fixed $B$.

For $H_T(s)=T^{-1}\int_{-A}^A K(v)e^{sv/T}\,dv$, Mellin inversion gives
$$
 \sum_n\Lambda(n) K(T\log(n/Y))
 =YH_T(1)-\sum_\rho m_\rho Y^\rho H_T(\rho)
         -\sum_{k\ge1}Y^{-2k}H_T(-2k).
$$
The compact smooth test has Mellin transform $Y^sH_T(s)$, rapidly decreasing on vertical lines. The residues of $-\zeta'/\zeta$ give the displayed signs and multiplicities. The test is supported above $1$, which makes the trivial-zero series geometrically convergent. That series is bounded by $O((A/T)Y^{-2}e^{2A/T})$ here. The pole at $1$ is negligible because $K$ uses the original Gevrey height window beginning at $a_0=L^{-6}$. On scaling $v=Az$ in $H_T(1)$, the Fourier transform of the compact envelope times $e^{Az/T}$ is bounded at frequencies $Ar\ge Aa_0$ by a power of $L$ times $\exp(-c\sqrt{Aa_0})=\exp(-cL^3)$. Both terms remain $O_B(L^{-B})$ after summation.

Under the classical RH theorem used above, $\rho=1/2+i\gamma$. Fourier inversion gives
$$
 H_T(1/2+i\gamma)=\frac{2\pi}{T}w(\gamma/T)
       +O\!\left(\frac{L^{D'}}{T^2}(1+|\gamma|/T)^{-2}\right)
$$
for some fixed $D'$. The error is the Fourier transform of $K(v)(e^{v/(2T)}-1)/T$. Two integrations by parts give the decay, and the local zero count $O(\log(2+|\gamma|))$ makes its sum $O(L^{D'+1}/T)$. Multiplying by the absolute inner bound of a power of $L$ times $\sqrt M$ preserves arbitrary inverse-logarithmic accuracy. The Gevrey tails of $w$ for $\gamma\le0$ and $\gamma>2T$ are negligible by the same local zero count. The directed kernel selects the positive-height weight $w(\gamma/T)$.

It follows that $S_\eta=-(2\pi/T)Z_\eta+O_B(L^{-B})$, where
$$
 Z_\eta=\sum_{0<\gamma\le2T}m_\gamma w(\gamma/T)
       \sum_m a_m e^{i\gamma\log x_m}
       \sum_{p\in\mathcal P} h_{mp}p^{-1/2-i\gamma}.
$$
The physical contribution, with the original sharp multiplicity-counted $N(T)$, is $-T\,\Re S_\eta/(\pi N(T))=2\Re Z_\eta/N(T)+O_B(L^{-B})$. For this semiprime family the estimate still needed at the scale $V_L=L^{-2}\log L$ is $\Re Z_\eta=o(T\log L/L)$. It concerns the signed aggregate at the actual frequencies $\log(x_m/p)$ with their original azimuthal phases.

#### Separating the center and short-prime coefficients

For any fixed $D>0$ the last zero sum is, up to $O_D(TL^{-D})$, a sum of finitely many products of a center polynomial and a short-prime polynomial, evaluated at the same zero. To see this, set
$$
 d_m=\log(x_m/T^2),\qquad b_p=2L-\log p,\qquad
 h_j(p)=\left.\frac{1}{j!}\partial_b^j
   \frac{c_\eta(\log p,b)}{b}\right|_{b=b_p}.
$$
Here $d_m=O(\log L)$, and the interval between $b_p$ and $b_p+d_m$ has $b\asymp L$. For $j\ge1$, differentiating under the integral and using $|\sin(ua)|\le ua$ gives $|\partial_b^j c_\eta(a,b)|\ll_j aU^j$. Together with $|c_\eta(a,b)|\ll Uab$, this bounds the $j$th derivative of the ratio by $O_j(L^{-j}(1+UL)^{j+1})$ for $0<a\le L$. The order-$J$ Taylor remainder $r_{mp}=h_{mp}-\sum_{j<J}d_m^j h_j(p)$ is $O_J(L^{-J}(\log L)^{C_J})$ for a fixed $C_J$.

Estimate this remainder first on the arithmetic side with the long factor weighted by $\Lambda$. For any array $(r_{mp})$ the absolute value of its centered packet is bounded by
$$
 O\!\left(\max_{m,p}|r_{mp}|\,L\sum_m\frac{|a_m|}{\sqrt{x_m}}
        \left(M+\frac{Ax_m}{T}\sum_{p\le M}\frac1p\right)\right).
$$
This counts all integers in the kernel window and uses $\Lambda(n)\le\log n=O(L)$ there. The factor after the maximum is bounded by a fixed power of $L$, independently of $J$. Taking $J$ large enough gives $O_D(L^{-D})$. The explicit formula and the directed height estimate above apply to this same bounded array. Transferring back gives
$$
 Z_\eta=\sum_{j<J}\sum_{0<\gamma\le2T} m_\gamma w(\gamma/T)
     \left(\sum_m a_m d_m^j e^{i\gamma\log x_m}\right)
     \left(\sum_{p\in\mathcal P} h_j(p)p^{-1/2-i\gamma}\right)
       +O_D(TL^{-D}).
$$
The Taylor order depends on the fixed desired precision and band constants. The center polynomials retain the complex azimuthal coefficients. The remaining signed estimate concerns the resulting products with the same physical ordinates in both factors.

For $e^W\le p\le Te^{-W}$, retaining $j=0,1$ suffices at the scale of interest. The first-order remainder $r_{mp}=h_{mp}-h_0(p)-d_mh_1(p)$ has uniform size $R\ll L^{-2}(\log L)^{C_2}$. In each center shell $[X,2X)$ and long-factor interval $[Q,2Q)$, take the short primes in a fixed constant-factor interval about $M=X/Q$ intersected with $\mathcal P$. This retains every product supported by $K$. The joint short-factor mean-square estimate applies to the coefficients $a_m r_{mp}/\sqrt{x_m}$ since its count of close frequencies is independent of the coefficients. Its bound is $O((TM/X)R^2\sigma_X^2)$ for $\sigma_X^2=\sum_{X\le x_m<2X}|a_m|^2$. The long $\Lambda$ mean square is $O(TQL^2)$ by the same RH estimate before prime powers were removed. Every contributing interval satisfies $Q/T^2\ll L^C e^{-W}$, as required for that estimate.

The physical-height integral includes a factor $1/T$, so Cauchy–Schwarz costs $O(LR\sigma_X)$ for one arithmetic box. There are $O(L\log L)$ boxes and $\sigma_X^2\ll\log L/L^3$. The total is $O(L^{-3/2}(\log L)^{C_3})=o(\log L/L)$. The explicit formula transfers this to $o(T\log L/L)$ in $Z_\eta$. The remaining signed estimate uses the real part of the sum of the two products with $j=0,1$ at the shared ordinates.

#### Dispersed short-prime windows

Keep the original centers, angular coefficients, kernel and retained multiplier in the long-factor transfer. Let $L=\log T$ and $V_L=L^{-2}\log L$. Select short primes with logarithms in a union of $J$ disjoint intervals in $[Z,B]$, of total length $W$. Assume $Z/\log L\to\infty$, $B=o(L)$, $J\le L^D$ and $W\ge L^{-D}$ for a fixed $D$. The selection can also be a fixed subset of these primes. Define
$$
 R_*=\min\{B-Z+1+\log L,\;W+J(1+\log L)\}.
$$
The retained physical contribution satisfies
$$
 |E_\eta|\ll V_L(UL)\sqrt{B/L}\sqrt{R_*W}.
$$
The same bound before taking the real part gives $|Z_\eta|\ll(T\log L/L)(UL)\sqrt{B/L}\sqrt{R_*W}+O_N(TL^{-N})$ after the directed transfer, for every fixed $N>0$.

The short-prime norm also gives a bound directly in terms of the selected prime set $\mathcal P$. Let $R$ be the number of active absolute long-prime bins $[Q,2Q)$ and put $H_2(\mathcal P)=\sum_{p\in\mathcal P}(\log p)^2/p$. For center $x_m$, the contributing short primes lie in
$$
 \mathcal P_m(Q)=\mathcal P\cap[x_m e^{-A/T}/(2Q),x_m e^{A/T}/Q].
$$
The diagonal in the short-factor squared norm is bounded by
$$
 \frac{T}{Q}\sum_m|a_m|^2D_{mQ},\qquad
 D_{mQ}=\frac Q{x_m}\sum_{p\in\mathcal P_m(Q)}(\log p)^2.
$$
For fixed $m,p$, the allowable $\log Q$ span $\log2+2A/T$, so $p$ occurs in boundedly many bins. There $Q/x_m\ll1/p$, and thus $\sum_Q D_{mQ}\ll H_2(\mathcal P)$. The whole-strip off-diagonal estimate applies to the selected primes by the same absolute close-pair count. It contributes at most $(T/Q)e^{-cZ}\sigma_{\rm all}^2$, absorbing the polynomial factors into the exponential. Taking Cauchy–Schwarz over the long-prime bins gives
$$
 |E_\eta|\ll V_L(UL)\sqrt{\frac{R\bigl(H_2(\mathcal P)+R e^{-cZ}\bigr)}{L}}.
$$
Here each bin uses the long-prime mean square $O(TQL^2)$ and the exact two-sine integral against the retained multiplier. The normalization uses $\sigma_{\rm all}^2\ll(\log L)^2/L^3$ and the original sharp zero count. Throughout, $p\le e^B=T^{o(1)}$, and the original directed long-factor transfer applies with gap parameter $Z/4$.

The possible $\log Q$ lie in the Minkowski difference of the log-center interval and the selected windows, enlarged by a fixed constant. Counting the grid of spacing $\log2$ gives $O(R_*)$ bins, using either the whole span or the sum of the enlarged window lengths. The frozen theorem `riemannHypothesis` in `D5.S3.Zeros.GRH` supplies the RH hypothesis of `ConjectureMachines.Semantics.Riemann.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le`. Removing prime powers gives $\vartheta(x)=x+O(\sqrt{x}\log^2 x)$. Partial summation shows that the sum of $(\log p)/p$ over a log interval $[z,z+\delta]$ is $\delta+O((1+z^2)e^{-z/2})$. Consequently $H_2(\mathcal P)\ll BW$, since $J$ and $W^{-1}$ are polynomial in $L$. The exponential error is absorbed as well, giving the claimed window bound.

For example, take $J=\lfloor\sqrt L\rfloor$ disjoint intervals of length $L^{-1}$ starting at $\sqrt L+j$ for integers $0\le j<J$. Each contains the logarithm of a prime by the same $\vartheta$ estimate. Here $B\asymp\sqrt L$, $R_*\ll\sqrt L$, and $W\asymp L^{-1/2}$. This dispersed selection contributes $O(V_LL^{-1/4}(\log L)^{1+\kappa})=o(V_L)$ when $UL\ll(\log L)^{1+\kappa}$.

#### Averaging the long-factor mean squares

Applying [the frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) to Montgomery’s restricted-band theorem lets us average the long-factor squares over the full logarithmic range. Count zeros with multiplicity. Choose a smooth function supported in $(-1,1)$ that is the convolution of a nonzero nonnegative smooth function with its reflection. Its Fourier transform is nonnegative and bounded away from zero near the origin. Testing Montgomery's weighted pair statistic against this function gives
$$
 \sum_{\substack{0<\gamma,\gamma'\le H\\|\gamma-\gamma'|\le c/\log H}}
 m_\gamma m_{\gamma'}\ll H\log H
$$
for a fixed $c>0$. The factor $4/(4+(\gamma-\gamma')^2)$ is bounded below on the counted pairs. The test uses the Dirac mass and the density $|\alpha|$ inside the proved band. [Montgomery's restricted-band theorem](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

Put $s=c_0/T$ for a fixed sufficiently small $c_0>0$. For $y\in[0,3L]$ the zero term of the centered multiplicative increment, divided by $e^{y/2}$, is up to sign
$$
 A_T(y)=\sum_\gamma m_\gamma e^{i\gamma y}
          \frac{e^{s(1/2+i\gamma)}-e^{-s(1/2+i\gamma)}}{1/2+i\gamma}.
$$
Its squared integral is $O(L^2/T)$. For a height block bounded by $H$ with coefficients $O(H^{-1})$, majorize $[0,3L]$ by a smooth bump of width $O(L)$. Its Fourier kernel is $O(L(1+L|\gamma-\gamma'|)^{-2})$. Group ordinates in bins of length $1/L$. If $n_j$ are the multiplicity counts, summing the kernel costs at most $O(LH^{-2}\sum_j n_j^2)$ by the summability of $(1+|j-k|)^{-2}$. Split each bin further into at most $O(1+\log H/L)$ intervals of length at most $c/\log H$. The close-pair bound gives $\sum_j n_j^2\ll (1+\log H/L)H\log H$. This argument applies to each sign, with the two signs joined by the triangle inequality in $L^2$. The first height block up to $T$ has coefficients $O(T^{-1})$. For the remaining dyadic blocks the coefficients are $O(H^{-1})$ with $H=2^kT$. Summing the square roots gives $O(L/\sqrt T)$ and justifies the series in $L^2$.

Let $B_Q(t)=\sum_{Q\le n<2Q}\Lambda(n)n^{-it}$ for disjoint dyadic intervals with $T e^W/L^4\ll Q\ll T^2L^C e^{-W}$. Then
$$
 \sum_Q\frac1Q\int_{\mathbb R}w(t/T)|B_Q(t)|^2\,dt\ll TL^2 .
$$
To prove this, restrict the signed measure $d\psi(e^y)-e^y\,dy$ to each interval in $y=\log n$ and convolve with $\mathbf1_{[-s,s]}$. The Fourier multiplier has modulus $\gg T^{-1}$ on $|t|\le3T$, so Plancherel costs $O(T^2)$. Away from the two ends of a box, the increment divided by $e^{y/2}$ is $-A_T(y)$ plus the negligible trivial-zero term. After division by $Q$, the disjoint interiors therefore cost $O(T^2\int_0^{3L}|A_T(y)|^2dy)$. Each clipped end has width $O(T^{-1})$ and mass $O(L(1+Q/T))$ by counting all integers. Its total cost per box is $O(L^2(T/Q+1+Q/T))$, summable over the indicated boxes. The density term restored in $B_Q$ has transform $O(Q/(1+|t|))$. On the effective height range $a_0T/2\le t\le2T$ it contributes $O(Q/(a_0T))$ after division by $Q$. Summing these costs is $O(TL^2)$ since $W/\log L\to\infty$. The Gevrey tails outside this height range, including $|t|>3T$ in the Plancherel comparison, absorb the trivial polynomial bounds.

For a long box $Q$, keep all original centers together. At center $x_m$, put $M_m=x_m/Q$ and retain the short primes in a fixed constant-factor interval about $M_m$, intersected with $\mathcal P$. This covers all products supported by $K$. Let $R_{mQ}$ bound the absolute short weight on that interval. The diagonal short count is $O(M_m/\log M_m)$ by the elementary prime upper bound. For distinct centers, the mixed collision estimate above gives $O(M_m e^{-cW})$, uniformly when $M_n/M_m$ is a fixed power of $L$ in either direction. After the factors $x_m^{-1/2}x_n^{-1/2}$, this costs $Q^{-1}e^{-cW}$ times a power of $L$. Use $2uv\le u^2+v^2$ on the products of the weighted coefficients $|a_m|R_{mQ}$ and absorb the polynomial number of centers and the factor $\log M_m$ in that exponential. Thus the weighted short square is bounded by
$$
 O\!\left(\frac{T}{Q}\sum_m \frac{|a_m|^2R_{mQ}^2}{\log M_m}\right),
$$
where the sum runs over nonempty short intervals. Cauchy–Schwarz in height and then in $Q$, including the factor $1/T$ from the height integral, bounds the arithmetic packet by
$$
 O\!\left(L\left(\sum_m |a_m|^2\sum_Q \frac{R_{mQ}^2}{\log M_m}\right)^{1/2}\right).
$$
The full center band has logarithmic width $O(\log L)$, so $\sigma_{\rm all}^2=\sum_m|a_m|^2\ll(\log L)^2/L^3$. Using the first derivative bound for $h_{mp}-h_0(p)$ gives $R_{mQ}\ll L^{-1}(\log L)^C$. For each $m$, the dyadic $Q$ give $\sum_Q1/\log M_m=O(\log L)$. The difference is $O(L^{-3/2}(\log L)^{C'})=o(\log L/L)$ on the arithmetic side. Transferring back, only the $j=0$ product is needed at precision $o(T\log L/L)$.

The actual retained midpoint multiplier is $\eta(u)=\widehat\phi(hu)$ on its interval. Its supremum and total variation are $O(1)$, since the integral of $|h\widehat\phi'(hu)|$ there is $O(hU)$. The same bound holds with an additional cutoff of uniformly bounded variation. For real $v$, the primitive of $\sin(vu)/u$ on a positive interval is uniformly bounded by the Dirichlet integral. Integration by parts therefore bounds $\int_{u_0}^U\eta(u)\sin(vu)\,du/u$ uniformly. The sum-and-difference sine identities give $|\partial_a c_\eta|+|\partial_b c_\eta|\ll1$, and $c_\eta(0,b)=0$ gives $|c_\eta(a,b)|\ll a$. These formulas also hold at $u_0=0$ by continuity.

The original retained shifts admit deletion of $\log p\le Z$ for every $Z=o(\sqrt L)$ on $T^2/L^4\le x_m\le T^2L^{2-\epsilon}$, with fixed $0<\epsilon<2$. On this band the established small-end estimate removes $\log p\le W=(\log L)^2$. For the part above $W$, in the full band $T^2/L^4\le x_m\le T^2L^C$, the midpoint bound gives $R_{mQ}\ll\log M_m/L$, and for each $m$ the sum of $\log M_m$ over contributing dyadic boxes is $O(Z^2)$. The arithmetic packet is therefore $O(Z\log L/L^{3/2})$, which contributes $o(V_L)$ after the original normalization. The remaining signed real part of the $j=0$ product uses the actual centers and the original multiplier.

The same bound also treats translated bands beyond the small end. On $Z\le\log p\le Z+H$, with $W\le Z$ and $Z+H\le L-W$, each fixed center has $O(H+1)$ nonempty long boxes and $\log M_m\ll Z+H$ there. With $R_{mQ}\ll\log M_m/L$, the normalized contribution is
$$
 O\!\left(V_L\sqrt{\frac{(Z+H)(H+1)}{L}}\right).
$$
For example, $Z=L^{2/3}$ and $H=L^{1/6}$ give $O(V_LL^{-1/12})$ on a nonempty band beyond the small-end deletion. The actual centers, azimuthal coefficients and retained shifts enter the estimate. The remaining open bound must control wider intermediate ranges or their signed aggregate.

#### Short-prime pairs at nearby logarithmic addresses {#ou-native-prime-near-short-pairs}

In the $j=0$ term keep the original center $x$, weight $h_0(p)$, and directed kernel $K$. Let $\mathcal P$ be any selection in $[e^W,Te^{-W}]$, with $W/\log L\to\infty$, $W=o(L)$, and $L=\log T$. The long-prime transfer applies at $Y=x/p$. Define the contribution from each smaller prime by
$$
 A_p(x)=\frac{h_0(p)}{\sqrt x}\sum_{q\ {\rm prime}}\log q\,K(T\log(pq/x)).
$$
Uniformly for $T^2L^{-4}\le x\le T^2L^C$ and $0\le \tau\le1$, the part of the squared packet with nearby smaller primes satisfies
$$
 \sum_{\substack{p,p'\in\mathcal P\\|\log(p/p')|\le\tau}}
      |A_p(x)\overline{A_{p'}(x)}|
 \ll \tau L^3+(1+W)^2e^{-W}.
$$
In particular the equal smaller primes, including pairs with different cofactors, cost less than every fixed inverse power of $L$. The same holds for the whole band $\tau=e^{-W}$.

To prove this, write
$$
 F(t)=\sum_{0<\gamma\le2T}m_\gamma w(\gamma/T)e^{i\gamma t}.
$$
The directed explicit formula at each $Y=x/p$ gives
$$
 A_p(x)=\frac{h_0(p)}{\sqrt p}
 \left[-\frac{2\pi}{T}F(\log(x/p))
       +O\big(L^{C_1}(Y^{-1/2}+T^{-1})\big)\right]
$$
for a fixed $C_1$. Here the error inside the brackets uses the full von Mangoldt sum first. The Mellin coefficient error sums to $O(L^{C_1}/T)$ after normalization by $\sqrt Y$. The pole and trivial zeros fit the same bound. Removing the higher prime powers costs $O(L^{C_1}(Y^{-1/2}+T^{-1}))$ by counting integer roots in the supported product window. This transfer uses RH and all original ordinates and multiplicities in the directed range.

For an interval $I$ of bounded length, uniform in its position,
$$
 \int_I |F^{(j)}(t)|^2\,dt\ll T^{2j+1}L^2,\qquad j=0,1.
$$
Majorize the indicator by a translated smooth compactly supported function. Its Fourier transform has absolute value $O((1+|\gamma-\gamma'|)^{-2})$. The unit-interval zero count bounds the row sum of this weight against $m_{\gamma'}$ by $O(L)$ uniformly in $\gamma$. Applying $2|a b|\le |a|^2+|b|^2$ to the two spectral coefficients and using the bounded height weight and $\sum m_\gamma\ll TL$ gives the bound.

In a dyadic interval $P\le p<2P$, the sample points $t_p=\log(x/p)$ lie in an interval of length $\log2$ and are separated by at least $1/(2P+1)\gg T^{-1}$. Intervals of radius $c/T$ about them are disjoint with a fixed $c>0$. The one-dimensional Sobolev inequality on each such interval gives $|F(t_p)|^2\ll T\int |F|^2+T^{-1}\int |F'|^2$ on that interval. Sum them and use the fixed-length bounds to get $\sum_p |F(t_p)|^2\ll T^2L^2$. Since $|h_0(p)|\ll\log p/L$, this proves
$$
 \sum_{P\le p<2P}|A_p(x)|^2\ll\frac{(\log(2P))^2}{P}.
$$
The pointwise formula error fits this same estimate. After squaring it suffices that $L^{2C_1}(P^2/x+P/T^2)$ stays bounded, which follows from $P\le Te^{-W}$ and the lower bound on $x$.

For a fixed $p$, the logarithmic neighborhood has at most $O(1+\tau p)$ integer candidates $p'$. Applying $2|A_p A_{p'}|\le |A_p|^2+|A_{p'}|^2$ on this symmetric set and summing the dyadic estimate proves the displayed result. The sum of $(\log(2P))^2$ over all dyadic intervals is $O(L^3)$, and the sum of $(\log(2P))^2/P$ from $P\asymp e^W$ onwards is $O((1+W)^2e^{-W})$.

For $\tau\ge e^{-W/2}$ the prime-in-interval upper bound improves the degree to $O(\tau p/\log p)$, since the logarithm of the interval length is at least a fixed fraction of $\log p$. Summing the dyadic estimate now gives $O(\tau L^2)$. For smaller $\tau$, monotonicity applies with $e^{-W/2}$ in its place. Thus another upper bound valid throughout the range is $O((\tau+e^{-W/2})L^2)$.

The same bound holds with the original coefficient $c_\eta(\log p,\log q)$ in place of $h_0(p)\log q$. First freeze only the long-prime address at $Y=x/p$, taking $h_{xp}=c_\eta(\log p,\log Y)/\log Y$. The proof of the dyadic estimate uses only $|h_{xp}|\ll\log p/L$. Putting the original coefficient back costs $O(L^{C_2}T^{-1}x^{-1/2}(1+Ax/(pT)))$ for each $p$ by the coefficient derivative bound and integer counting in the product window. The square sum of these errors on a dyadic block is $O(L^{C_3}(P/(T^2x)+x/(T^4P)))$, which fits the same block estimate.

If the square is already restricted to product shifts $|pq-p'q'|>D$ with $D\le T^{1-\delta}$ and fixed $\delta>0$, the conclusion for this short-prime neighborhood still holds after summing the cofactors. For each supported product $n=pq$, at most $2D+1$ integers $n'$ are excluded. The smaller-prime representation is unique because $q>p$, and the individual coefficients are $O(L)$. Since $|K(v)|\ll(1+|v|)^{-1}$, unit bins give $\sum_n|K(T\log(n/x))|\ll(1+x/T)\log(2+A)$ on the supported window. Thus the excluded pairs contribute $O(L^2(D+1)\log(2+A)/T)$ to the normalized square, including under any fixed restriction on $(p,p')$.

The result controls these ordered pairs after summing all their original long cofactors, while each center and its direction stay fixed. Summing this bound against $|a_m|$ is still arbitrarily small in inverse-logarithmic scale for $\tau=e^{-W}$. More generally, $\tau=L^{-4-\nu}$ with fixed $\nu>0$ costs $o(\log L/L^2)$ in the weighted square bound. The signed contribution outside this larger band remains to be estimated.

#### Translated long-cofactor bands between actual centers {#ou-native-prime-translated-cofactor-bands}

The close-pair estimate extends to shifted logarithmic bands and to two different actual centers. Write
$$
 b_i(p,q)=x_i^{-1/2}c_\eta(\log p,\log q)K(T\log(pq/x_i)),
 \qquad A_p(x_i)=\sum_{q\ {\rm prime}} b_i(p,q).
$$
Keep the short-prime range $e^W\le p,p'\le Te^{-W}$ and the center range from the long-factor transfer. For any real offset $d$ and $0\le\tau\le1$,
$$
 \left|\sum_{\substack{p,p',q,q'\ {\rm prime}\\
       |\log(q'/q)-d|\le\tau}} b_i(p,q)\overline{b_j(p',q')}\right|
 \ll L^2(\tau+e^{-W/2}).
$$
The estimate is uniform in both centers and the offset. Either center can have its own short-prime selection. In particular $d=0$ removes logarithmically close long cofactors in the combined square, including equal cofactors at different centers.

First consider a translated short-prime condition $|\log(p'/p)-s|\le\tau$. In fixed dyadic boxes $p\asymp P$, $p'\asymp P'$, each $p$ has at most $O(\tau P'/\log P')$ eligible $p'$ for $\tau\ge e^{-W/2}$. Each $p'$ has at most $O(\tau P/\log P)$ eligible $p$. These follow from the prime-in-interval upper bound, since each interval may be enlarged to length comparable to $\tau P'$ or $\tau P$, whose logarithm remains a fixed fraction of the logarithm of the scale. Cauchy–Schwarz over the eligible pairs and the dyadic square bound above give a contribution to $\sum |A_p(x_i)A_{p'}(x_j)|$ of at most
$$
 C\tau\sqrt{\log(2P)\log(2P')}.
$$
For a fixed $s$, each dyadic box meets only a bounded number of translated boxes and there are $O(L)$ dyadic scales. Summing gives $O(\tau L^2)$, and monotonicity in the band width covers $\tau<e^{-W/2}$.

For the exact cofactor condition, put $u=T\log(pq/x_i)$ and $u'=T\log(p'q'/x_j)$. On the product windows,
$$
 \log(q'/q)=\log(x_j/x_i)-\log(p'/p)+(u'-u)/T,\qquad |u|,|u'|\le A.
$$
Use the translated short-prime band with $s=\log(x_j/x_i)-d$. The exact and substituted indicators can differ only within $2A/T$ of its two boundaries. For every $p$, these neighborhoods contain at most a bounded number of integers $p'$ in the allowed range, since their lengths are $O(Ae^{-W})$. The reverse degree has the same bound. The absolute cofactor sum at fixed $p$ is $\sum_q|b_i(p,q)|\ll L^{C_0}/p$ for a fixed $C_0$, by the integer count $O(1+Ax_i/(pT))$ and the original logarithmic coefficient bound. Its squared sum over $p\ge e^W$ is $O(L^{2C_0}e^{-W})$, using all integers. Cauchy–Schwarz on the boundary pairs thus shows that the error from the sharp cofactor restriction is smaller than every fixed inverse power of $L$, and it fits the stated $L^2e^{-W/2}$ term.

One may also restrict to $|pq-p'q'|>D$ with $D\le T^{1-\delta}$ for fixed $\delta>0$. For each first product, at most $2D+1$ integer second products are lost and the smaller-prime representation is unique. The same unit-bin estimate for the first kernel as above and the polynomial-in-$L$ ratio of the two centers give an absolute cost $O(L^{C_1}(D+1)/T)$. This applies to the exact cofactor condition and to every pair of centers.

The bound retains multiplication by the original complex coefficients $a_i\overline{a_j}$ in the combined square. Its error after summation is at most $O(L^2(\tau+e^{-W/2})(\sum_i|a_i|)^2)$. Thus $\tau=L^{-4-\nu}$ with fixed $\nu>0$ makes this part $o((\log L/L)^2)$ on the stated angular coefficient mass. The interval offsets may differ between center pairs. The remaining signed sum in the combined square involves long-cofactor pairs outside these exact bands.

##### Wider bands from the full sampling interval

The close-reference estimate can use a single zero square integral over the whole logarithmic interval. For the directed sum $F$ above and every interval $I$ of length $O(L)$,
$$
 \int_I |F^{(j)}(y)|^2\,dy\ll T^{2j+1}L^2,\qquad j=0,1.
$$
Use a translated smooth majorant of width $O(L)$ and Fourier kernel $O(L(1+L|\gamma-\gamma'|)^{-2})$. In bins of length $1/L$, the sum of the squared multiplicity counts is $O(TL)$ by the Montgomery close-pair estimate above. A bounded subdivision of each bin suffices to use the stated close-pair radius. Summing the kernel between bins gives the estimate, including the factors $\gamma^j$ for the derivative.

Take any family in which all sample points $\log(x_i/p)$ are separated by at least a fixed multiple of $T^{-1}$. Disjoint intervals of radius $c/T$ and the preceding Sobolev sampling bound give a total sampled square of $F$ of size $O(T^2L^2)$. All the samples lie in an interval of length $O(L)$. By the long-factor transfer and its midpoint replacement,
$$
 \sum_{i,p}\frac{p}{(\log p)^2}|A_p(x_i)|^2\ll1 .
$$
The errors in the transfer remain negligible here even after the polynomial number of centers is included. For one center the normalized squared explicit-formula errors sum to at most $L^{O(1)}(M^2/x_i+M/T^2)$ for $M=\max p$. The corresponding midpoint replacement errors sum to at most $L^{O(1)}(M^2/(T^2x_i)+x_i\log(2M)/T^4)$. Both follow from integer counts and $|h_{ip}|\ll\log p/L$, as in the local bounds.

For the translated short-prime band, let $\tau_+=\max(\tau,e^{-W/2})$. For a fixed $p$ and a given second center, the eligible $p'$ have $\sum_{p'}(\log p')/p'\ll\tau_+$ by the same prime-in-interval upper bound. The reverse bound holds for each $p'$. Apply the weighted inequality $2uv\le u^2+v^2$ with the weight $p/\log p$ on the first squared magnitude and $p'/\log p'$ on the second. If $C_a=\sum_i|a_i|$, the angularly weighted short band then costs at most
$$
 C\tau_+ C_a\sum_i |a_i|\sum_p\frac p{\log p}|A_p(x_i)|^2 .
$$
This bound permits separate offsets for every ordered center pair. The exact long-factor band has the same bound with the exponentially small boundary error from above added.

Within one center, the sample separation always holds in the original surviving range. Thus the band costs $O(\tau_+ L C_a^2)$. The original angular construction gives $C_a\ll(\log L)^2/L$ and $a_*=\max_i|a_i|\ll(\log L)/L^2$. Indeed each scale has $O(L)$ broad pairs and coefficients $O(L^{-2})$, with $O(\log L)$ short-axis positions per broad pair in the retained logarithmic interval. There are $O(\log L)$ scales. Consequently $\tau=L^{-1-\nu}$, for any fixed $\nu>0$, already makes the cost $o((\log L/L)^2)$ on the whole surviving range.

For $\max p\le T^{1-\delta}$ with fixed $\delta>0$, the sample separation holds across each fixed short-axis family. For a fixed positive trim, both broad indices have size $O(L^{1-\epsilon_0})$ for some $\epsilon_0>0$, by the dyadic support. The short indices of any two centers with the same short axis then differ by $O(L^{1-\epsilon_0})$ as well, since all retained $\log x_i$ lie in an interval of width $O(\log L)$. Thus $x_i/x_j=A_0/B_0$ has numerator and denominator bounded by $\exp(O(L^{1-\epsilon_0}))$ and supported on the fixed basis primes. The short primes eventually lie outside that basis. The sample addresses are distinct unless both $x_i=x_j$ and $p=p'$. Any distinct ratio $A_0p'/(B_0p)$ has logarithmic distance from $1$ at least $c/(\max(A_0,B_0)\max p)\gg T^{-1}$. If a center belongs to multiple families, assign it to one of them after combining its coefficients. There are only a fixed number of families.

Apply the sampled estimate to each family. The band bound improves to $O(\tau_+ L C_a a_*)$ plus the boundary error. In particular $\tau=(\log L)^{-1-\nu}$ costs $o((\log L/L)^2)$ in both the central and subpower intermediate bands. The argument preserves the complex angular weights and the directed product kernels. It only estimates the indicated part of their original squared sum.

#### Common translations of the actual logarithmic centers {#ou-native-prime-common-center-average}

Let $S(u)$ be the retained semiprime packet with centers $x_i e^u$, the same complex angular coefficients $a_i$, the same prime selections, and the original directed $K$ and midpoint coefficients. In particular $S(0)$ is the fixed-center packet. Write $H_2=\sum_p(\log p)^2/p$ over the common ambient short-prime selection, $C_a=\sum_i|a_i|$, and $\sigma_a^2=\sum_i|a_i|^2$. For every fixed $B>0$, put $\Delta=L^B/T$. Then
$$
 \frac1{2\Delta}\int_{-\Delta}^{\Delta}|S(u)|^2\,du
 \ll \frac{H_2C_a^2}{T\Delta}+O_N(L^{-N}).
$$
When $\max p\le T^{1-\delta}$ for fixed $\delta>0$, the same estimate holds with $\sigma_a^2$ in place of $C_a^2$. The same bounds hold on translated intervals of this length within a fixed bounded interval of $u$.

Use the directed long-factor formula at $y_{ip}+u$, where $y_{ip}=\log(x_i/p)$. The arithmetic packet is, up to $O_N(L^{-N})$ uniformly in $u$,
$$
 -\frac{2\pi}{T}
 \sum_{i,p}\frac{a_i h_{ip}(u)}{\sqrt p}\,F(y_{ip}+u),\qquad
 h_{ip}(u)=\frac{c_\eta(\log p,y_{ip}+u)}{y_{ip}+u}.
$$
The absolute errors in the long-factor transfer and the midpoint replacement have the same bounds on these shifted centers. The frozen coefficient in each long-prime window satisfies $|h_{ip}(u)|\ll\log p/L$. For each center, Cauchy–Schwarz in $p$ costs $H_2/L^2$. The intervals $y_{ip}+[-\Delta,\Delta]$ are disjoint because successive integer short primes have logarithmic spacing at least a constant times $1/\max p$ and $\Delta \max p=o(1)$. The full-range estimate $\int_I|F(y)|^2\,dy\ll TL^2$ on a logarithmic interval of length $O(L)$ therefore bounds their integrated sum. Normalize by $2\Delta$ and combine the centers by the triangle inequality in the averaged $L^2$ norm. This proves the bound with $C_a^2$.

Under the polynomial gap $\max p\le T^{1-\delta}$, distinct samples in each fixed short-axis family have logarithmic distance $\gg\exp(-O(L^{1-\epsilon_0}))/\max p$ by the rational separation above. This is much larger than $\Delta$. In each family apply Cauchy–Schwarz once over the combined list $(i,p)$, at cost $(H_2/L^2)\sum_i|a_i|^2$ in that family. The full integral of $|F|^2$ again controls all disjoint translated sample intervals. Combining the fixed number of families gives the stated improvement.

The squared goal for the arithmetic packet is $o((\log L/L)^2)$. The averaged bound reaches it for $B>2$ on the whole retained range and $B>1$ on the central band. For short primes with $\log p\le C L^{2/3}$ and fixed $C$, one has $H_2\ll L^{4/3}$ and $B>1/3$ suffices. The bounds on the original angular coefficients used here are $C_a\ll(\log L)^2/L$ and $\sigma_a^2\ll(\log L)^2/L^3$. With the sharp original zero count the resulting physical scale is $V_L=(\log L)/L^2$. The translated close-cofactor deletion applies uniformly in $u$, since the ratios of the centers do not change. Subtracting those contributions gives the same averaged signed saving for the remaining squared packet outside the corresponding bands.

The fixed displacement requires a local estimate over a window of order $1/T$. For example let $\psi$ be a fixed nonzero smooth nonnegative function supported in $(1/2,1)$, and set $f_T(u)=\int\psi(r)e^{iTru}\,dr$. Its value at zero is fixed and positive, while its normalized squared integral on $[-\Delta,\Delta]$ is of order $(T\Delta)^{-1}$ by Fourier scaling. Positive-height spectral support therefore allows concentration that saturates the loss from converting an average of this width into a pointwise bound. For the actual transferred packet $S^0$, a sufficient fixed-center estimate is
$$
 T\int_{|u|\le c/T}\bigl(|S^0(u)|^2+T^{-2}|\partial_u S^0(u)|^2\bigr)\,du
     =o((\log L/L)^2)
$$
for a fixed $c>0$, by the one-dimensional point evaluation inequality. The common-translation bounds establish the estimates above at larger widths.

##### Averaging a selected set of exact lags

For $\max p\le T^{1/2-\delta}$, the common translation of width $\Delta=T^{-1/2}$ also controls any fixed selection of ordered short-prime and center pairs in the original quadratic packet. Its signed average against a smooth unit-mass window $\Delta^{-1}\chi(u/\Delta)$ is $O(T^{-1/4}L^{C_0})$ for a fixed $C_0$. The selection can, for example, require the actual rational address lag to lie outside the deleted bands. For a restriction on the exact long cofactor ratio, the same conclusion holds with the earlier $O_N(L^{-N})$ error for each fixed-width band boundary.

To see this, put
$$
 C_\Delta(y,d)=\frac1{T^2}\int_{\mathbb R}
 \frac1\Delta\chi\!\left(\frac{u}{\Delta}\right)
           F(y+u+d)\overline{F(y+u)}\,du .
$$
The smooth function $\chi$ has fixed compact support. The coefficient of $e^{i\gamma d}$, per occurrence of $\gamma$, has absolute value $O(L/(T^2\Delta))$. Indeed its sum over $\gamma'$ uses the factor $\widehat\chi(\Delta(\gamma-\gamma'))$. The unit-interval zero count is $O(L)$, and rapid decay sums these intervals over a width $O(1/\Delta)$. A $y$ derivative costs one further factor $\Delta^{-1}$ in this estimate, and a $d$ derivative costs $O(T)$. The full-interval Montgomery estimate applied in $d$ therefore gives
$$
 \int_J|\partial_d^j\partial_y^k C_\Delta(y,d)|^2\,dd
      \ll T^{2j-3}L^4\Delta^{-2-2k}
      \quad (j,k=0,1)
$$
uniformly in $y$ for $|J|=O(L)$. The one-dimensional point evaluation bound on a scale $\Delta$ in $y$, integrating the resulting terms over its $O(L)$ range, gives
$$
 \int_J\sup_y|\partial_d^j C_\Delta(y,d)|^2\,dd
        \ll T^{2j-3}L^5\Delta^{-3}.
$$
For any set $\mathcal D$ of lags separated by a fixed multiple of $1/T$, disjoint intervals of this length in $d$ give
$$
 \sum_{d\in\mathcal D}\sup_y|C_\Delta(y,d)|^2\ll\frac{L^5}{T^2\Delta^3}.
$$

The exact lags are $d=\log(x_i/x_j)+\log(p'/p)$. Consider one ordered pair of short-axis families. For different lags the ratio of their exponentials is supported on the fixed basis primes times a ratio of two products of short primes. Its reduced numerator and denominator are at most $\exp(O(L^{1-\epsilon_0}))(\max p)^2$ by the same-family center-height bound. Hence distinct lags satisfy the required separation. Equal lags determine the center ratio and the reduced short-prime ratio separately, by valuations at the disjoint prime sets.

For each center ratio $r$, set $B_r=\sum_{x_i/x_j=r}|a_i a_j|$. Convolution on the multiplicative lattice of the fixed basis primes gives $\|B\|_2\le C_a\sigma_a$. The squared-summable weights of distinct short-prime ratios are bounded in norm by $O(H_2/L^2)$, using $|h_{ip}|\ll\log p/L$ and uniqueness of $p'/p$ for $p\ne p'$. The single class $p=p'$ also costs $O(H_2/L^2)$. Thus the grouped lag weights have $\ell^2$ norm at most $O(C_a\sigma_a H_2/L^2)$. Removing arbitrary pairs only reduces this absolute norm. Cauchy–Schwarz with the sampled covariance bound gives $O(T^{-1/4}L^{C_0})$ at $\Delta=T^{-1/2}$, summing the fixed number of family pairs.

The midpoint coefficient can be frozen for this argument at the unshifted $y_{ip}$ before applying the transfer. Its change per supported product is $O(L^C(\Delta+A/T))$ by the existing midpoint derivative bound. The absolute integer counts give total replacement error $O(L^C(\Delta+(\max p)/T))$ over all $(i,p)$. The sum of absolute packet contributions is polylogarithmic in $T$ by the same counts. Consequently replacing each factor in a selected quadratic sum preserves the stated power bound. Passing from a rational-lag mask to a restriction on the exact cofactor ratio adds the earlier boundary error, uniformly in $u$, because the common translation cancels from center ratios.

#### The weighted mass of selected short primes

Let $L=\log T$ and $V_L=L^{-2}\log L$. Use the original centers $x_m$, angular coefficients $a_m$, directed kernel, and retained midpoint multiplier $\eta$. For a fixed selection $\mathcal P$ of short primes with $e^W\le p\le T e^{-W}$, where $W/\log L\to\infty$ and $W=o(L)$, write $H_2(\mathcal P)=\sum_{p\in\mathcal P}(\log p)^2/p$. The physical contribution satisfies
$$
 |E_\eta|\ll V_L\sqrt{H_2(\mathcal P)/L}+O_N(L^{-N})
$$
for every fixed $N>0$. The directed zero statistic satisfies $|Z_\eta|\ll (T\log L/L)\sqrt{H_2(\mathcal P)/L}+O_N(TL^{-N})$.

Use the long-factor transfer's coefficient $h_{mp}=c_\eta(\log p,\log(x_m/p))/\log(x_m/p)$. The bounded variation of the actual retained multiplier gives $|c_\eta(a,b)|\ll a$, as above, so $|h_{mp}|\ll(\log p)/L$. Replace the midpoint coefficient on the support of the kernel by $h_{mp}\log q$, with the already estimated $O_N(L^{-N})$ packet error. For each absolute dyadic long bin $[Q,2Q)$ put
$$
 F_Q(t)=\sum_m \frac{a_m}{\sqrt{x_m}}\sum_{p\in\mathcal P_m(Q)}h_{mp}e^{it\log(x_m/p)},\qquad
 G_Q(t)=\sum_{\substack{Q\le q<2Q\\q\ {\mathrm{prime}}}}(\log q)q^{-it},
$$
where $\mathcal P_m(Q)$ intersects the selection with $[x_m e^{-A/T}/(2Q),x_m e^{A/T}/Q]$. The packet is $T^{-1}\sum_Q\int w(t/T)F_Q(t)G_Q(t)\,dt$ up to that error.

Write $\|f\|_w^2=\int w(t/T)|f(t)|^2dt$. On the diagonal of $Q\|F_Q\|_w^2$, each fixed pair $(m,p)$ occurs in boundedly many bins, since the allowable $\log Q$ span $\log 2+2A/T$. In each such bin $Q/x_m\ll1/p$. The total diagonal over bins is therefore $O(TL^{-2}\sigma_{\rm all}^2 H_2(\mathcal P))$. The mixed-center estimate applies uniformly to these center-dependent prime intervals, since their scale ratios are bounded by powers of $L$. With $|h_{mp}|\ll1$ it costs $O(T\sigma_{\rm all}^2 e^{-cW})$ after summing the $O(L)$ bins and absorbing powers of $L$. Hence the sum of the short-factor squares, weighted by $Q$, is $O(TL^{-2}\sigma_{\rm all}^2(H_2(\mathcal P)+e^{-c'W}))$.

The averaged long-factor estimate gives $\sum_Q Q^{-1}\|G_Q\|_w^2\ll TL^2$. In passing from $\Lambda$ to primes, the prime-power part is $O(\sqrt Q)$ pointwise and costs $O(T)$ per bin after division by $Q$, hence $O(TL)$ in total. Applying Cauchy–Schwarz to the two weighted sums of squares bounds the complex packet by $O(\sigma_{\rm all}\sqrt{H_2(\mathcal P)})+O_N(L^{-N})$. Apply $\sigma_{\rm all}^2\ll(\log L)^2/L^3$, the original $T/(\pi N(T))$ normalization, and the directed long-factor transfer. These give the two stated estimates.

The same calculation allows a separate set $\mathcal P_m$ at each center, with the common prime bounds and independent of the long prime. Apply the diagonal estimate to each actual set and use the mixed-pair count for their ambient intervals. The resulting physical bound is
$$
 |E_\eta|\ll L^{-1}\left(\sum_m |a_m|^2 H_2(\mathcal P_m)\right)^{1/2}+O_N(L^{-N}).
$$
The long-factor transfer applies to the sum with these sets because its estimates hold termwise in the center and short prime.

For the Chebyshev estimate, the frozen theorem `riemannHypothesis` in `D5.S3.Zeros.GRH` supplies the RH hypothesis of `ConjectureMachines.Semantics.Riemann.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le`. Removing prime powers gives $\vartheta(x)=x+O(\sqrt x\log^2 x)$. Partial summation gives mass $\delta+O((1+z^2)e^{-z/2})$ for the sum of $(\log p)/p$ over a log interval $[z,z+\delta]$.

Fix $\delta>0$ and select primes whose logarithms lie in $J=\lfloor L/3\rfloor$ disjoint intervals of width $L^{-1-\delta}$, with left endpoints $L/3+j$ for $0\le j<J$. The intervals span the scales from $T^{1/3}$ to $T^{2/3}$. The Chebyshev estimate gives positive prime mass in each interval and $H_2(\mathcal P)\ll L^{1-\delta}$. Their total physical contribution is $O(V_LL^{-\delta/2})$.

#### Full short-prime blocks at the fixed center {#ou-native-prime-fixed-center-good-blocks}

Fix $0<\kappa_1<\kappa_2<1$ and $0<\varepsilon<1/2$. Divide $[\kappa_1L,\kappa_2L]$ into full blocks $I_j$ of logarithmic width $H=L^{1/2-\varepsilon}$ and a possible end interval. Each full block uses all its short primes, all the original centers, and the original directed kernel and angular coefficients. Outside a proportion $O(L^{-\varepsilon})$ of the full blocks, the individual physical contribution at the exact centers is $O(V_LL^{-\varepsilon/2})$, where $V_L=(\log L)/L^2$. The same bound holds uniformly on a common displacement of size $c/T$ for fixed $c$. For the transferred zero packet, the bound before physical normalization also holds for its derivative divided by $T$.

For a block $I_j$, let $J_j$ contain the addresses $y_{ip}=\log(x_i/p)$ for $\log p\in I_j$ and all real shifts of these addresses by at most $(c+1)/T$. Take $J_j$ to be the interval from subtracting $I_j$ from the range of the logarithmic centers, followed by the stated padding. The center range has width $O(\log L)=o(H)$, so these $J_j$ have bounded overlap. With $F$ the original positive-height sum, put
$$
 M_j=\frac1{TL^2}\int_{J_j} (|F(y)|^2+T^{-2}|F'(y)|^2+T^{-4}|F''(y)|^2)\,dy.
$$
The full-interval estimate gives $\sum_jM_j\ll1$. The same smooth majorant and local pair count apply to the second derivative because the original Fourier ordinates used in the transfer satisfy $0<\gamma\le2T$, so two derivatives cost at most $(2T)^2$ on the spectral coefficients.

Disjoint point-evaluation intervals of radius a fixed small multiple of $1/T$ around the actual addresses in each fixed short-axis family give
$$
 \frac1{T^2}\sum_{i,p}|F(y_{ip}+u)|^2+
 \frac1{T^4}\sum_{i,p}|F'(y_{ip}+u)|^2\ll L^2 M_j
 \qquad (|u|\le c/T).
$$
Here the rational separation within each family is much larger than $1/T$ on the fixed central prime range. Across the finite number of families sum the bounds, retaining the same complex angular weights. In the zero transfer the multiplier satisfies $|h_{ip}|\ll\log p/L$. It can be frozen at $u=0$ throughout this displacement since its first derivative is bounded by a fixed power of $L$, and the difference is $O(T^{-1/2}L^C)$ after summation using the elementary zero count and $\sum_{p\le T}p^{-1/2}=O(\sqrt T)$. The derivative of the exact transferred packet divided by $T$ has the same error from this freezing, using the same count and $|\gamma|\le2T$.

Cauchy–Schwarz now bounds the transferred packet divided by $T$, or its first derivative in $Tu$ divided by $T$, by
$$
 \ll \sigma_a\sqrt{M_j H_2(I_j)}+O_N(L^{-N}),\qquad
 H_2(I_j)=\sum_{\log p\in I_j}(\log p)^2/p\ll LH .
$$
The last bound follows by partial summation from the Chebyshev prime bound on each dyadic interval. For all but $O(L^{-\varepsilon})$ of the proportion of full blocks, $M_j\ll L^\varepsilon H/L$ by the bound on the total mass and the number of blocks $\asymp L/H$. Apply $\sigma_a\ll (\log L)/L^{3/2}$ and the physical normalization of order $L^{-1}$ for the packet already divided by $T$. The relative bound is $O(L^{\varepsilon/2}H/\sqrt L)=O(L^{-\varepsilon/2})$. The exceptional blocks are defined by actual zero energy. A signed estimate after summing the entire central interval remains open.

## Finite prime means and quantitative nonidentifiability {#native-prime-finite-mean-nullspace}

Use the full signed prime-power measure from [the prime frequency filters](ch03-s04-s04-prime-frequency-clock-filters.md),
$$
 \sigma=\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}
 (\delta_{\log n}+\delta_{-\log n}),\qquad
 P_v=\sigma*g_v,\quad
 g_v(y)=(2\pi v)^{-1/2}e^{-y^2/(2v)}.
$$
The scalar mean of an increment law is $F_{\mu,v}(t)=\int P_v(t-x)d\mu(x)$. Fix $m$ probe settings $(v_j,t_j)$ with positive known variance, $r$ additional continuous linear calibration means, and $0<h<\log(3/2)/2$. Put $k=m+r$.

There are even smooth probability densities supported strictly inside $(-h,h)$ having identical finite data, including all calibrations, with total variation distance one and Wasserstein-one distance at least $h/[2(k+3)]$. In fact choose $N=k+2$ disjoint even smooth probability bumps $b_i$ centered at $\pm ih/(N+1)$ and supported within radius $h/[4(N+1)]$ of these centers. Distinct bump supports have gap $\Delta=h/[2(N+1)]$. Form a real matrix with $N$ columns indexed by the bumps. Its first row is all ones, and the other $k$ rows contain the probe means and calibration integrals of each bump. A nonzero null vector $c$ has zero sum. Normalize its positive and negative parts by their shared mass and use them as the two bump mixtures. The nullspace gives identical data, the disjoint supports give total variation one, and their separation gives Wasserstein distance at least $\Delta$. Thus the worst-case reconstruction error from such exact means is at least $1/2$ in total variation and $h/[4(k+3)]$ in Wasserstein-one distance.

Each bump mixture is even, so identifying reflected laws leaves the same ambiguity. Their full mean curves nevertheless differ on every nonempty open interval at every fixed $v>0$. To see this, let $\nu$ be their difference. The complex Gaussian sum $(\sigma*\nu*g_v)(z)$ is entire by local uniform convergence, since its tails are dominated by $e^{-(\log n)^2/(2v)+O(\log n)}$ times the prime-power coefficients. If the full curve vanished on an open real interval, it would vanish identically. At $z=iv\xi$, completing the square extracts the Fourier transform of the finite signed measure $e^{-y^2/(2v)}d(\sigma*\nu)(y)$, up to a nonzero scalar. Fourier uniqueness implies $\sigma*\nu=0$. But inside $(\log2-h,\log2+h)$ this convolution has just the translate of $\nu$ with positive coefficient $\log2/\sqrt2$, by the support restriction. This is nonzero. The argument retains both signs and every prime power.

### Adaptive finite scalar queries

The total-variation obstruction persists at the same sharp constant for arbitrary deterministic adaptive protocols of finitely many exact mean queries. To see this, allow any $N>k+1$ such even disjoint bumps and run the protocol at the uniform mixture of the $N$ bumps. This fixes the transcript and the chosen kernels. Form the same matrix using these kernels and the fixed calibration means. Its kernel has dimension at least $N-k-1$. The intersection of this kernel with the cube $[-1,1]^N$ is a compact polytope of that dimension. At any vertex at least that many linearly independent coordinate inequalities must be active, otherwise the point could be moved along a nonzero line preserving its active constraints. Hence there is a null vector $c$ in the cube with $\sum_i|c_i|\ge N-k-1$.

Use the two mixtures of weights $(1+c_i)/N$ and $(1-c_i)/N$. They are nonnegative probabilities because the null vector has zero sum. They have the same calibration means and, inductively, the same adaptive transcript as the baseline uniform mixture. Their total variation distance is $\|c\|_1/N\ge1-(k+1)/N$. Since $N$ can be arbitrarily large for every finite protocol, its worst total variation estimation error is at least $1/2$. Also the gap between the bump supports gives Wasserstein-one distance at least $\Delta\|c\|_1/N$. Taking $N=2(k+1)$ gives worst Wasserstein-one error at least
$$
 \frac{h}{8(2k+3)}.
$$
For the transport lower bound, the function equal to $\Delta$ on positive-coefficient supports and zero on negative-coefficient supports is one-Lipschitz there and extends to the interval. Applying the dual characterization of Wasserstein distance proves the estimate even when the two mixtures share common mass. These bounds are valid at zero electronic noise and therefore continue to hold under any larger error allowance.

### Exact expectations identifiable from finite means

On the space of all probability laws on the support interval, a continuous expectation of $q(x)$ is determined by fixed finite probe and calibration functions $K_1,\ldots,K_k$ exactly when $q$ belongs to the real span of $1,K_1,\ldots,K_k$. For even laws use even parts of the functions. Sufficiency is linearity. For necessity, on their finite-dimensional span extended by an independent $q$, evaluations at points span the dual. Choose a functional annihilating the former span and giving value one on $q$. Represent it by a finite linear combination of evaluations and split its associated zero-mass signed atomic measure into its normalized positive and negative parts. Their data agree while the $q$ expectations differ. This identifies the full finite-mean quotient on probability laws. All these results concern the stated scalar mean model, and the complete-curve separation is proved directly on the prime side.

### Matching finite-query transport recovery {#native-prime-finite-mean-matching-upper}

The Wasserstein lower bound has matching order for even laws. Write $t_0=\log2$, $d=\log(3/2)$ and $a_0=\log2/\sqrt2$. For $0<h<d/2$ and $m\ge1$, take precisely the $m$ nonadaptive settings

$$
t_j=t_0,\qquad v_j=\frac{h^2}{2j},\qquad
M_j(\mu)=\sqrt{2\pi v_j}\,F_{\mu,v_j}(t_0),\quad 1\le j\le m.
$$

There is a constant $C$ independent of $m$ and $h$ such that for two even probability laws $\mu,\widetilde\mu$ on $[-h,h]$,

$$
W_1(\mu,\widetilde\mu)\le
\frac{Ch}{m(a-b)}+Ch\,7^m\max_{1\le j\le m}|M_j(\mu)-M_j(\widetilde\mu)|,
\qquad
a=e^{-1},\quad b=e^{-(d/h-1)^2}.
$$

In particular exact $m$-mean minimax error is $\Theta(h/m)$ uniformly for $0<h\le d/3$ with no extra calibration. For fixed $h<d/2$ the same order holds with an $h$-dependent constant. The bound applies to all even probability laws, including singular laws. Given exact data choose any even law in its nonempty feasible set. With errors at most $\epsilon$ in the normalized means, select any even law satisfying the same tolerance. The pairwise bound then uses $2\epsilon$. A feasible law can be chosen supported on at most $m+1$ absolute radii by Carathéodory's theorem applied to the continuous mean vector on $[0,h]$. This proves an estimator existence result with finite support. Fixed additional calibration means can only reduce the feasible set.

For the proof push the positive measure $d(\sigma*\mu)(z)$ forward by $y=e^{-(t_0-z)^2/h^2}$ to a measure on $(0,1]$, denoted $\lambda_\mu$. It may have infinite mass. Its weighted measure $d\eta_\mu(y)=y\,d\lambda_\mu(y)$ is finite, and

$$
\int y^{j-1}d\eta_\mu=M_j(\mu)\quad (j\ge1).
$$

To bound its mass uniformly in $h<d/2$ and in the law, note that the prime-two branch contributes at most $a_0$. For any other signed prime-power position $z_n$, $|z_n-t_0|\ge d$, hence $y\le\exp[-(2|z_n-t_0|/d-1)^2]$ throughout its translate by $[-h,h]$. This bound, summed with its prime-power coefficients, converges since the Gaussian in $\log n$ dominates all inverse powers of $n$. Thus $\eta_\mu([0,1])\le C_0$. Crucially the target branch lies at $a\le y\le1$, while every other signed branch lies at $0<y\le b<a$. The full prime measure is retained.

Let $f$ be an even one-Lipschitz test with $f(0)=0$. On $[a,1]$ set $H(y)=f(h\sqrt{-\log y})/y$, on $[0,b]$ set $H=0$, and interpolate linearly on $[b,a]$. Then $\|H\|_\infty\le eh$ and exactly

$$
a_0\int f\,d\mu=\int H\,d\eta_\mu.
$$

Although the square root can have an unbounded derivative in $y$ at one, the even periodic function $L(\theta)=H((1+\cos\theta)/2)$ is Lipschitz with constant at most $C h/(a-b)$. Indeed on the target segment the angular map is $h\sqrt{-2\log\cos(\theta/2)}$ for $0\le\theta\le2\arccos\sqrt a$. Its derivative extends continuously at zero with value $h/2$ and is bounded by $Ch$ on this compact segment. Multiplication by $1/y$ has bounded Lipschitz constant there. On the transition segment use the linear slope at most $eh/(a-b)$ and $|dy/d\theta|\le1/2$. Reflection and periodic extension preserve the resulting Lipschitz bound.

For $m\ge3$ set $N=\lfloor(m+1)/2\rfloor$. Convolve $L$ with the positive normalized periodic Jackson kernel proportional to $(\sin(N\theta/2)/\sin(\theta/2))^4$. It is an even trigonometric polynomial of degree $2N-2\le m-1$ with unit integral. Its first absolute angular moment is $O(1/N)$: the integral of the unnormalized kernel is bounded below by $cN^3$ on $|\theta|\le1/N$, and the integral with factor $|\theta|$ is $O(N^2)$ using $\min(N,C/|\theta|)^4$ and splitting at $1/N$. Thus the convolution is $p((1+\cos\theta)/2)$ for a real polynomial $p$ of degree at most $m-1$ and

$$
\|H-p\|_\infty\le\frac{Ch}{m(a-b)},\qquad \|p\|_\infty\le eh.
$$

For $m<3$ the constant polynomial suffices with an enlarged universal constant. Write $p(y)=\sum_{i=0}^{m-1}p_i y^i$. The Chebyshev expansion has coefficients of magnitude at most $2eh$ by integrating the cosine expansion. The monomial coefficient sum of $T_i(2y-1)$ is at most $7^i$, by the recurrence $T_{i+1}=(4y-2)T_i-T_{i-1}$ and initial sums $1,3$. Therefore $\sum_i|p_i|\le C h7^m$. In the integral difference of $H$ against the two weighted measures, the uniform approximation remainder is at most $2C_0\|H-p\|_\infty$ and the polynomial part at most $\sum_i|p_i|\max_j|M_j(\mu)-M_j(\widetilde\mu)|$. Divide by $a_0$ and take the Kantorovich dual supremum. Symmetrization preserves the Lipschitz bound and all expectation differences for even laws, so even tests suffice. This proves the claim. The adaptive lower bound above with $r=0$ proves matching order at exact data. The exponentially increasing noise term gives a quantitative sufficient accuracy condition for the stated variance design.

For a bounded-variation density class, a corresponding total-variation upper bound follows. If both feasible densities, extended by zero, have variation at most $V$, write their difference as $g$ and its cumulative integral as $G$. The one-dimensional transport identity gives $\|G\|_1=W_1$. For a fixed smooth compactly supported unit mollifier $\varphi$ with dilation $\varphi_\delta$, the translation inequality gives $\|g-g*\varphi_\delta\|_1\le C\delta V$. Also $\|g*\varphi_\delta\|_1=\|G*\varphi_\delta'\|_1\le CW_1/\delta$. Optimizing yields
$$
d_{\rm TV}(\mu,\widetilde\mu)\le C\sqrt{V W_1(\mu,\widetilde\mu)}.
$$
Choose a feasible law within the density class to obtain $O(\sqrt{Vh/m})$ exact-data error uniformly for $h\le d/3$. The noisy bound follows by inserting the displayed transport bound. This is a sufficient rate for the stated variation class.

### Sharp finite-mean total variation rate for bounded-variation laws {#native-prime-finite-mean-bv-rate}

For $V\ge1/h$ let $\mathcal C_{h,V}$ consist of even probability densities supported on $[-h,h]$ whose zero extensions have total variation at most $V$. Use the inverse-variance probes $v_j=h^2/(2j)$ at $t_0=\log2$ from the previous section. With $a=e^{-1}$ and the normalized means $M_j$, there is a universal constant $C$ for $0<h<\log(3/2)/2$ such that two densities in this class satisfy

$$
d_{\rm TV}(\mu,\widetilde\mu)\le
C\left(\frac{hV}{m}+7^m\max_{1\le j\le m}|M_j(\mu)-M_j(\widetilde\mu)|\right).
$$

Moreover for any deterministic adaptive protocol of $m$ exact scalar mean queries and $r$ fixed continuous linear calibrations, its worst total-variation reconstruction error on $\mathcal C_{h,V}$ is at least

$$
c\min\left\{1,\frac{hV-1}{m+r+1}\right\}.
$$

Consequently without extra calibrations, for $hV\ge2$ the exact minimax rate is $\Theta(\min\{1,hV/m\})$ uniformly over the stated support range. The lower bound records the slack above the smallest possible variation, $1/h$. All bounds use the complete two-sided prime-power measure.

To prove the upper bound use the weighted measure $\eta_\mu$ in the preceding section, where $y=e^{-(t_0-z)^2/h^2}$ for the convolved position $z$. Push this measure to the circle using $\theta=\arccos(2y-1)$ and distribute its mass equally on the two angles $\pm\theta$. For a density $\rho$ the resulting measure has an even density $q_\rho(\theta)$. Its Fourier coefficients obey

$$
\widehat q_\rho(k)=\int T_{|k|}(2y-1)d\eta_\mu(y),\qquad
\widehat q_\rho(k)=\int_{-\pi}^{\pi}e^{-ik\theta}q_\rho(\theta)d\theta.
$$

Here $T_k$ is the Chebyshev polynomial, so the coefficients for $|k|<m$ are linear combinations of the measured normalized means. We show that the periodic variation of $q_\rho$ is at most $ChV$, uniformly over the full prime measure.

For a signed prime-power center $z_n$ of weight $w_n$, let $u=|z_n+x-t_0|/h$. Along a monotone branch the angle is $2\arccos(e^{-u^2/2})$. Dilation, the Jacobian and the factor $y$ give an angular density $w_n h J(u)\rho(x)$ before the symmetric splitting, with

$$
J(u)=\frac{e^{-u^2/2}\sqrt{1-e^{-u^2}}}{2u},\qquad J(0)=1/2.
$$

This function is nonnegative and decreasing since $e^{-u^2/2}$ and $(1-e^{-u^2})/u^2$ are decreasing. For $z_n\ne t_0$, the sign inside the absolute value is fixed over $[-h,h]$. The variation of the branch density, including the zero-extension endpoints, is bounded by $Cw_n h V J((|z_n-t_0|-h)/h)$, using invariance of variation under monotone reparameterization, the product inequality, and $\|\rho\|_\infty\le V/2$. The latter inequality follows by moving from zero outside the support to a near-maximal value and back to zero. The reflected half-circle has the same bound. The target branch at $z_n=t_0$ folds the even density at zero and doubles its contribution on $[0,\pi]$ before splitting. The angular factor $J$ is decreasing and bounded, and the even extension across zero has no jump. Its variation is also bounded by $C w_2 hV$. For the other branches $J(u)\le \tfrac12e^{-u^2/2}$ and $u\ge2|z_n-t_0|/d-1$, $d=\log(3/2)$. The weighted sum converges by Gaussian decay in $\log n$. Hence the sum of angular densities converges in $L^1$ and total variation is at most $ChV$ by lower semicontinuity.

Put $q=q_\rho-q_{\widetilde\rho}$ and convolve on the circle with the positive unit-integral Jackson kernel of degree at most $m-1$ from the preceding proof. The angular translation inequality and its first moment bound give $\|q-q*J_m\|_1\le ChV/m$. In exact data, every Fourier coefficient of $q$ of order $|k|<m$ is zero, hence $q*J_m=0$. For noisy data, the shifted Chebyshev coefficient sum bound $7^{|k|}$ gives $|\widehat q(k)|\le7^{|k|}\max_j|\Delta M_j|$. The normalized Jackson kernel has Fourier coefficients of magnitude at most one and none outside $|k|<m$. Fourier inversion of its finite expansion gives $\|q*J_m\|_1\le C7^m\max_j|\Delta M_j|$. The arc $|\theta|\le2\arccos\sqrt a$ contains only the target branch by the strict prime-two gap. There the angular change of variables and the evenness of both laws imply that the integral of $|q|$ is $w_2\int_{-h}^h e^{-x^2/h^2}|\rho(x)-\widetilde\rho(x)|dx\ge w_2a\|\rho-\widetilde\rho\|_1$. Combining the two convolution estimates gives the asserted upper bound. An estimator selects a compatible density within the variation class. For data errors at most $\epsilon$ in normalized means one uses $2\epsilon$ in the pairwise bound.

For the lower bound write $k=m+r$ and $N=2(k+1)$. Use the disjoint smooth even probability bumps $b_i$ from the adaptive construction above. Each has variation at most $C_b N/h$ for an absolute constant $C_b$ fixed by the normalized bump shape. The uniform density $u_h=(2h)^{-1}\mathbf1_{[-h,h]}$ has variation $1/h$. Set $t=\min\{1,(hV-1)/(C_b N)\}$ and run the protocol at the baseline $(1-t)u_h+tN^{-1}\sum_i b_i$. Its transcript fixes the $m+r$ functions. The same cube-nullspace argument gives $c_i\in[-1,1]$ with zero sum, all linear measurements zero and $\sum_i|c_i|\ge N-(k+1)=N/2$. The two alternatives

$$
\rho_\pm=(1-t)u_h+\frac{t}{N}\sum_i(1\pm c_i)b_i
$$

are nonnegative and normalized, with variation at most $1/h+t C_bN/h\le V$. They share the baseline calibration and sequential transcript. Disjoint supports of the bumps give total-variation distance $t\sum_i|c_i|/N\ge t/2$. The estimator therefore incurs error at least $t/4$ on one of the alternatives. Finally $N=2(k+1)$ gives the claimed lower order. Every density in the class has variation at least $1/h$ by the supremum bound and normalization, so this slack is meaningful. Once $hV\ge2$, $hV-1\ge hV/2$ and the upper bound capped by one matches the lower bound for $r=0$.

### Sharp noise barrier for the fixed-center inverse-variance family {#native-prime-fixed-center-noise-rate}

Allow at most $m$ queries at $t=t_0$ with arbitrary real inverse-variance parameter $j=h^2/(2v)\ge1$. Assume each normalized mean has deterministic absolute error at most $0<\epsilon\le1/2$. Put $\ell=1+\log(1/\epsilon)$ and $Q=\min\{m,\ell\}$. Without extra calibrations the minimax Wasserstein-one error on all even laws on $[-h,h]$ is $\Theta(h/Q)$ uniformly for $h\le d/3$. For the bounded-variation class above with $hV\ge2$, the minimax total-variation error is $\Theta(\min\{1,hV/Q\})$ uniformly for $h<d/2$. These lower bounds hold even for adaptive selection of the inverse variance within the given family.

For the upper bounds use only the first $q$ integer moments, with $q=\min\{m,\max(1,\lfloor\log(1/\epsilon)/(2\log7)\rfloor)\}$. Then $q$ is comparable to $Q$, and for sufficiently small $\epsilon$ the noise amplification $7^q\epsilon\le\sqrt\epsilon=O(1/q)$. For the remaining bounded interval of $\epsilon$ the diameter bounds $2h$ and one suffice. Insert this choice into the preceding two estimates.

For the noise lower bound, work with the positive absolute radius $x=hu$ restricted to $1/2\le u\le3/4$. The normalized probe function on an even shell is

$$
L_{j,h}(u)=\frac12\sum_n w_n
\left(e^{-j(D_n+u)^2}+e^{-j(D_n-u)^2}\right),
\qquad D_n=(z_n-t_0)/h .
$$

The sum includes both signs of every prime-power center. On the complex disk $|u-5/8|\le1/4$, $3/8\le\Re u\le7/8$, $|\Im u|\le1/4$. For the target $D_n=0$ the real part of $u^2$ is at least $5/64>0$. For every other center $|D_n|\ge d/h>2$, and $\Re(D_n\pm u)^2\ge(|D_n|-7/8)^2-1/16$. Hence the sum is holomorphic on the disk interior and uniformly bounded up to its boundary, independently of $j\ge1$ and $h<d/2$. The other-center bound is summable against $w_n$ even after replacing $|D_n|$ by $2|z_n-t_0|/d$, by Gaussian decay in $\log n$. Cauchy's coefficient estimate on the disk gives a degree-$L$ Taylor polynomial in $u-5/8$ with error at most $C2^{-L}$ on $[1/2,3/4]$, uniformly in $j,h$, since this interval has radius $1/8$.

Take $L+2$ smooth even probability bumps with their positive-radius supports disjoint and separated by $ch/(L+2)$ inside $[h/2,3h/4]$, and their reflections at negative radii. The $L+1$ functions $1,u,\ldots,u^L$ on the absolute radius yield a nonzero null vector on the bump integrals, with zero coefficient sum. Normalizing its positive and negative parts yields two probability densities $\mu_+,\mu_-$ sharing all these polynomial means. Their supports are disjoint, their Wasserstein distance is at least $ch/(L+2)$, and each variation is at most $C_b(L+2)/h$. Their normalized prime means differ at most $2C2^{-L}$ for every allowed $j$. Choose $L=\lceil C_1\ell\rceil$ with an absolute $C_1$ large enough that this bound is at most $2\epsilon$. The midpoint of their normalized mean values at every probe is an admissible noisy response for both. Even an adaptive sequence has the same transcript on these responses. Hence the worst Wasserstein error is at least $ch/\ell$.

For the bounded-variation class replace the two alternatives by $(1-t)u_h+t\mu_\pm$, with $t=\min\{1,(hV-1)/(C_b(L+2))\}$ and uniform density $u_h$. They have variation at most $V$, total-variation distance $t$, and their mean differences only decrease. This gives a worst total-variation error at least $c\min\{1,(hV-1)/\ell\}$. Independently the exact-query adaptive lower bounds remain valid at every noise allowance. Taking their maximum with these noise lower bounds yields the asserted rates. The logarithmic noise barrier concerns the fixed-center normalized-mean family; a protocol free to change the probe center has a different design space.

### Moving-center probes and polynomial noise recovery {#native-prime-moving-center-bv-rate}

Allow $t\in[t_0-h,t_0+h]$, $0<v\le h^2/2$, with deterministic absolute error at most $\epsilon$ in the normalized reading $M_{t,v}=\sqrt{2\pi v}F_{\mu,v}(t)$. For $0<h\le d/3$ and $hV\ge2$, the minimax total-variation error on $\mathcal C_{h,V}$, under at most $m\ge1$ queries, satisfies

$$
R_{m,\epsilon}\asymp\min\left\{1,\frac{hV}{m}+\sqrt{hV\epsilon}\right\},
\qquad 0\le\epsilon\le1/2.
$$

The constants are universal. The upper bound uses a nonadaptive grid and the lower bound permits adaptive choices of both center and variance.

For the upper bound, divide $[-h,h]$ into $q\le m$ equal cells of length $\Delta=2h/q$, with midpoints $x_i$. Set $s=h/q$ and query $(t_0+x_i,s^2/2)$. Write $g=\rho-\widetilde\rho$ for two compatible densities in the BV class, and $G_s$ for the normalized Gaussian of variance $s^2/2$. The target prime-two contribution to their normalized data difference is $w_2\sqrt\pi s\,(G_s*g)(x_i)$. For every non-target signed prime-power center $z_n$, the distance from the query to its translate by an increment in $[-h,h]$ is at least $|z_n-t_0|-2h$. Since $h\le d/3$, its normalized Gaussian factor is bounded by $\exp(-q^2(3|z_n-t_0|/d-2)^2)$. The weighted sum of these terms is $O(e^{-c q^2})$ uniformly, because $3|z_n-t_0|/d-2\ge1$ and the remaining Gaussian in $\log n$ is summable. Therefore compatibility implies

$$
\max_i |(G_s*g)(x_i)|\le C s^{-1}(\epsilon+e^{-c q^2}).
$$

The BV translation estimate gives $\|g-G_s*g\|_1\le CVs$. Also $\operatorname{Var}(G_s*g)\le2V$. On each cell the integral of the deviation from its midpoint value is at most $\Delta$ times the variation on the cell. The interior cell sample integrals are thus at most $2h\max_i|(G_s*g)(x_i)|+2V\Delta$. Applying these inequalities on the support of $g$ yields

$$
\|g\|_1\le C(hV/q+q\epsilon+qe^{-cq^2})\le C(hV/q+q\epsilon).
$$

We used $hV\ge2$ in absorbing the last term. Choosing any compatible density in the class defines a recovery rule. For $\epsilon>0$ use $q=\min\{m,\lceil\sqrt{hV/\epsilon}\rceil\}$, and for $\epsilon=0$ use $q=m$. Capping the TV radius at one proves the upper bound.

For the noise lower bound put $B=hV-1\ge1$. For any positive integer $k$ take even densities

$$
\rho_\pm(x)=\frac1{2h}\pm A\cos(k\pi x/h)
\quad (|x|\le h),
\qquad
A=\min\left\{\frac1{4h},\frac{V-1/h}{6k}\right\},
$$

extended by zero. They are nonnegative probabilities with variation at most $1/h+(4k+2)A\le V$. The interior variation is $4kA$, and the boundary jumps sum to at most $1/h+2A$. Their TV distance is $4Ah/\pi$. For every admissible query the normalized prime kernel as a function of $x$ is $\sum_n w_n\exp(-(t-z_n-x)^2/(2v))$. Its variation on $[-h,h]$ is at most a universal constant. The target term has variation at most $2w_2$. Every other term is monotone on the interval and its variation is bounded by its Gaussian supremum there. The same distance and summability argument as for the grid bounds the sum uniformly, now using $v\le h^2/2$.

The cumulative integral of $\rho_+-\rho_-$ is $2Ah\sin(k\pi x/h)/(k\pi)$ on the interval and zero outside. Integration by parts therefore bounds the difference in **every** admissible normalized readout by $CAh/k$. If $B\epsilon\le1$, choose $k=\lceil C_1\sqrt{B/\epsilon}\rceil$, and otherwise choose $k=\lceil C_1/\epsilon\rceil$, with a sufficiently large absolute $C_1$. Then the readout difference is at most $2\epsilon$, and $Ah\ge c\min\{1,\sqrt{B\epsilon}\}$. The common midpoint response at each query is admissible for both laws, including along an adaptive transcript. The triangle inequality forces worst-case TV error at least half their separation. The exact adaptive lower bound from the BV theorem also applies, giving $c\min\{1,B/m\}$. Their maximum is comparable to the claimed rate since $B\le hV\le2B$.

Moving the center thus permits a polynomial noisy TV rate on this density class, while the preceding fixed-center family has the logarithmic rate. Both results retain the entire positive and negative prime-power catalogue with their original coefficients.
