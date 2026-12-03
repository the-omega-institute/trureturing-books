# Coherent sign pointers on the zero pi S routes

## A coherent sign pointer for the two equal-time routes {#ou-zero-pis-coherent-signed-pointer}

Assume the apparatus has an accessible orthogonal source $|\sigma,\gamma\rangle$ for the signs $\sigma\in\{+1,-1\}$ of a spectral magnitude $\gamma$. Use a two-dimensional route register $r\in\{S,O\}$, a four-state pointer $|r,\sigma\rangle$, and a clock qubit initialized in $|+_x\rangle$. Two controlled bit flips write the route and sign into the initialized pointer. The controls are the route and the sign factor of the source. The map is unitary since it permutes an orthonormal basis. For a countable magnitude register the construction acts separately on each basis magnitude. The pointer-controlled clock operation on branch $(r,\sigma,\gamma)$ is $\exp(-i(\varphi_r+\sigma\gamma t_r)Z/2)$, where $t_r$ is its calibrated duration and $\varphi_r$ the apparatus phase. This orthogonal block sum is unitary and retains both control registers.

Conditional Pauli $X,Y$ give the cosine and sine of $\varphi_r+\sigma\gamma t_r$. A zero-delay calibration reads $\varphi_r$ itself. After compensating that phase, the additional pointer-controlled bias $\sigma\pi/2$ changes the $X$ expectation on each branch to $-\sin(\gamma t_r)$. Thus subsequent sign pairing retains this quadrature. A fixed-magnitude source uses dimension $2\cdot2\cdot4\cdot2=32$ for the four registers. If the apparatus supplies an exact finite rational phase table $z$, the branch operation $\operatorname{diag}(1,z)$ also fixes the branch scalar, so it specifies an operation on coherent route superpositions as well as the conditional clock law.

For the standard connection $A=(x\,dy-y\,dx)/(1+|z|^2)$ on the printed planar example, the outer upper semicircle of radius $R$, run from left to right, gives $\int_O A=-\pi R^2/(1+R^2)$. Reversal after $z\mapsto-z$ pairs the two $S$ halves and makes $\int_S A=0$. The relative horizontal phase $S/O$ is therefore $\exp(-i\pi R^2/(1+R^2))$, equal to $-i$ at $R=1$. With a fixed sign and common endpoint carrier, the balanced tagged route state in the basis $|O\rangle|O,\sigma\rangle$, $|S\rangle|S,\sigma\rangle$ has logical $Y$ expectation $-1$. This is a joint route-and-pointer measurement. A route-only $Y$ expectation vanishes when the orthogonal pointer is traced out. [The printed S-arc and connection](https://github.com/the-omega-institute/trureturing-books/blob/ec641113b65f8428f8901395dd8f69f5c6fd8fb5/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)

The critical-line chart has $|({\rho-1})/\rho|=1$ for both $\rho=1/2+i\gamma$ and its conjugate. Identical geometric carriers for those two signs are therefore consistent with the chart. Any sign pointer obtained from identical input states has identical output distributions. The extra operational premise in the construction above is access to the orthogonal sign-correlated source and its marking coupling. Matching durations with a shared spectral draw and compensated apparatus phases gives identical conditional clock states for the two routes. The geometric holonomy and the retained sign require their respective calibrations.

## The information available to the sign pointer {#ou-zero-pis-cayley-sign-interface}

Let $\rho_+$ and $\rho_-$ be the states of all accessible registers immediately before the sign is recorded. A fixed channel can write an exact orthogonal sign record precisely when the two supports are orthogonal. For necessity, pull the positive-sign effect back through the channel to $0\le E\le I$. Perfect recording gives $\operatorname{tr}((I-E)\rho_+)=\operatorname{tr}(E\rho_-)=0$. Positivity makes $I-E$ vanish on the positive support and $E$ vanish on the negative support, which lie in different eigenspaces of the self-adjoint $E$. For sufficiency let $Q_-$ be the negative support projection and $Q_+=I-Q_-$. The unitary $Q_+\otimes I+Q_-\otimes X$ writes the corresponding bit into an initialized pointer. Its use requires access to the indicated projectors.

The printed modulus at a critical-line zero is the same for both signs. For a richer input, grant the full conjugate Cayley states at real part $1/2$,
$$
c_\sigma=\frac{(1/2+i\sigma\gamma,\ -1/2+i\sigma\gamma)}{\sqrt{2(\gamma^2+1/4)}}.
$$
Their overlap modulus is $|4\gamma^2-1|/(4\gamma^2+1)$. It remains positive at every finite copy count if $\gamma\ne1/2$. The exact channel criterion therefore precludes an exact orthogonal pointer from these copies alone. A separately readable sign register does provide orthogonal support, even when the Cayley factors overlap. The zero-spectrum calculations here use the book's imported critical-line declaration. [Critical-line input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

## The copy scale for an approximate Cayley sign reading {#ou-zero-pis-cayley-copy-scale}

Use the full complex Cayley carrier at a common absolute ordinate $\gamma$, with equal sign priors and $n$ copies conditioned on that one draw. Draw $\gamma$ from the positive ordinates through $T$ with analytic multiplicity. If the magnitude is retained, the optimal sign contrast at $n/T^2\to \tau\in(0,\infty)$ tends to
$$
L(\tau)=\int_0^1 \sqrt{1-e^{-\tau/x^2}}\,dx.
$$
Here contrast means total variation for the optimal sign measurement, and equal-prior success is one half plus half the contrast. When the magnitude is erased the optimal contrast tends to a different function $U(\tau)$ described below. Both contrasts tend to zero for $n=o(T^2)$ and to one for $n/T^2\to\infty$.

The two pure Cayley states can be written in a fixed orthonormal basis as $(|0\rangle+\sigma |1\rangle/(2\gamma))/\sqrt{1+1/(4\gamma^2)}$. Their overlap modulus is $s_\gamma=|4\gamma^2-1|/(4\gamma^2+1)$. With a retained magnitude the conditional optimal contrast is $\sqrt{1-s_\gamma^{2n}}$. Since $\log s_\gamma=-1/(2\gamma^2)+O(\gamma^{-6})$ at large $\gamma$, this converges uniformly to $\sqrt{1-e^{-\tau/x^2}}$ on every $x=\gamma/T\in[\delta,1]$. The zero-count asymptotic gives $N(xT)/N(T)\to x$ for $x>0$. The discarded $x<\delta$ have limiting mass $\delta$, so letting $\delta$ decrease gives the integral.

For a single copy, erasing the magnitude leaves the optimal contrast unchanged. The even and odd excitation components each span one fixed ray and the corresponding coherence has the same sign for every $\gamma$. For two copies and $t=1/(2\gamma)$, the even vector is $(1,t^2)/(1+t^2)$ and the odd amplitude is $\sqrt2\,t/(1+t^2)$. Thus the erased contrast is
$$
2\sqrt2\,\sqrt{\bigl(\mathbb E[t/(1+t^2)^2]\bigr)^2+
                   \bigl(\mathbb E[t^3/(1+t^2)^2]\bigr)^2},
$$
and the retained contrast is $2\sqrt2\,\mathbb E[t\sqrt{1+t^4}/(1+t^2)^2]$. Equality holds exactly when the magnitude is almost surely constant, by the equality condition for the Euclidean norm of the mean of vectors with direction $(1,t^2)$.

For every fixed $n\ge2$ and a magnitude law supported on $\gamma>1/2$, erasure is strictly costly unless the magnitude is constant. For two parameters $t,s\in(0,1)$ let $E_n(w)=((1+w)^n+(1-w)^n)/2$ and $O_n(w)=((1+w)^n-(1-w)^n)/2$. The normalized even and odd excitation inner products are $E_n(ts)/\sqrt{E_n(t^2)E_n(s^2)}$ and $O_n(ts)/\sqrt{O_n(t^2)O_n(s^2)}$. Their ratio, odd divided by even, exceeds one for $t\ne s$. Indeed the logarithm of $O_n(w)/E_n(w)=\tanh(n\,\operatorname{arctanh}w)$ is strictly concave in $\log w$. Its derivative in $\log w$ is $n\sinh(2u)/\sinh(2nu)$ for $u=\operatorname{arctanh}w>0$, strictly decreasing because $x\coth x$ strictly increases. Equality in the trace-norm triangle inequality for erasure would require a common contraction carrying normalized even components to their odd partners, which would preserve these inner products. This argument applies to atoms and to continuous laws.

For arbitrary positive magnitudes, the same criterion gives all equality cases. Write $H(x)=\log(O_n(e^x)/E_n(e^x))$. Reflecting the binomial coefficients gives $H(-x)=H(x)$ for even $n$ and $H(-x)=-H(x)$ for odd $n$. At $x=0$ the derivative vanishes for $n\ge2$. The even case is strictly concave on the entire line, so equality requires a constant magnitude. In the odd case strict concavity on the negative line and strict convexity on the positive line exclude equality for two different points on either side. For a pair $-v,w$ with $0<v<w$, set $m=(w-v)/2$. Then $\tfrac12(H(w)-H(v))=\tfrac12\int_v^w H'(x)\,dx$ is larger than $\int_0^m H'(x)\,dx=H(m)$ by strict increase of $H'$ on the positive line. The reflected inequality handles $v>w$. Hence a nonconstant equality law for odd $n\ge3$ has support in $\{t,t^{-1}\}$ in the $t$ parameter. Conversely the two normalized Gram matrices agree at a reciprocal pair. An isometry between the spans of the two pairs attains the trace-norm bound. In terms of magnitudes, this allows a two-point support with product $1/4$.

For the erased magnitude, identify the normalized symmetric $n$-copy state with a sequence indexed by excitation number $k$ in $\ell^2(\mathbb N_0)$. For $z=\sqrt n/(2\gamma)$ its $k$-th coefficient is
$$
\binom nk^{1/2}(\sigma z/\sqrt n)^k(1+z^2/n)^{-n/2}\quad(0\le k\le n).
$$
On compact ranges of $z$, these vectors converge in norm uniformly to coherent vectors $|\sigma z\rangle=e^{-z^2/2}\sum_{k\ge0}(\sigma z)^k|k\rangle/\sqrt{k!}$. Indeed every fixed coefficient converges uniformly. The squared tails have uniform bound $z^2/K$ beyond excitation $K$ by the mean of the corresponding binomial or Poisson distribution. Vector convergence implies trace-norm convergence of the projectors. For $x\ge\delta$, $z$ converges uniformly to $\sqrt{\tau}/(2x)$ and the empirical law of $x$ converges to uniform measure. Integrate first on $[\delta,1]$, using the finite-dimensional truncations, and then let $\delta\downarrow0$. This proves trace-norm convergence of the two erased-magnitude states to
$$
\rho_\sigma^\tau=\int_0^1 |\sigma \sqrt{\tau}/(2x)\rangle\langle \sigma \sqrt{\tau}/(2x)|\,dx.
$$
If $P_e,P_o$ project onto even and odd excitation numbers, then $\rho_-^\tau$ is the parity conjugate of $\rho_+^\tau$. Thus $U(\tau)=\tfrac12\|\rho_+^\tau-\rho_-^\tau\|_1=2\|P_e\rho_+^\tau P_o\|_1$. Cutting off $x<\delta$ and then truncating the excitation number gives a finite matrix approximation, with trace-norm errors tending to zero by the same tail bounds.

Writing $a=\sqrt{\tau}/2$, the even–odd matrix entries take the explicit form
$$
\langle 2i|\rho_+^\tau|2j+1\rangle
=\frac{a\,\Gamma(i+j,a^2)}{2\sqrt{(2i)!(2j+1)!}}\qquad(i,j\ge0).
$$
Here $\Gamma$ is the upper incomplete gamma integral. This follows by substituting $z=a/x$ after multiplying the two coherent coefficients.

In fact $0<U(\tau)<L(\tau)<1$ for finite positive $\tau$. Positivity follows from the strictly positive matrix element between excitations zero and one. The labelled contrast is below one by its integrand. To prove the strict middle inequality, write the even–odd block as the integral of the rank-one matrices formed by the even and odd components of $|z\rangle$, $z=\sqrt{\tau}/(2x)$. Equality in the trace-norm triangle inequality would give a common contraction, from the trace-norm polar duality, carrying each normalized even component to its normalized odd component for almost every $z$. It would preserve all their pairwise inner products, since it preserves the norm of each such vector. The even and odd inner products, for two values $z,w>0$, are respectively
$$
\frac{\cosh(zw)}{\sqrt{\cosh(z^2)\cosh(w^2)}},\qquad
\frac{\sinh(zw)}{\sqrt{\sinh(z^2)\sinh(w^2)}}.
$$
The second is strictly larger when $z\ne w$. Indeed $s\mapsto\log\tanh(e^s)$ is strictly concave, with derivative $2e^s/\sinh(2e^s)$ strictly decreasing. Its midpoint inequality gives the claimed ratio. Therefore no such contraction exists.

Both $U(\tau)$ and $L(\tau)$ have the small-$\tau$ leading term $\sqrt{\tau}\log(1/\sqrt{\tau})+O(\sqrt{\tau})$. For $L$, split its integral at $x=\sqrt{\tau}$ and expand its integrand above that point as $\sqrt{\tau}/x+O(\tau^{3/2}/x^3)$. For $U$, the $0,1$ matrix element gives the lower bound $2\int_0^1 z e^{-z^2}\,dx$, with $z=\sqrt{\tau}/(2x)$, whose expansion yields the same leading term. The upper bound is $L$. For $n=o(T^2)$ the bound by the retained-magnitude contrast tends to zero by the first integral argument. For $n/T^2\to\infty$, measure each copy in the fixed $(|0\rangle\pm|1\rangle)/\sqrt2$ basis. Its signed mean has magnitude $4\gamma/(4\gamma^2+1)\gg 1/T$ on $\delta T\le\gamma\le T$. The majority error there tends to zero by Hoeffding. Letting $\delta\downarrow0$ proves convergence to perfect approximate recovery in both access regimes.

The loss $L(\tau)-U(\tau)$ has a strictly positive term of order $\sqrt{\tau}$. Write $e(z)=P_e|z\rangle$, $o(z)=P_o|z\rangle$, and use $e_\perp,o_\perp$ for their projections off $|0\rangle,|1\rangle$, respectively. Set
$$
D=\int_0^\infty |e_\perp(z)\rangle\langle o_\perp(z)|\,\frac{dz}{z^2}.
$$
As $a=\sqrt{\tau}/2\downarrow0$, the even–odd block divided by $a$ equals $\log(1/a)|0\rangle\langle1|+K+o(1)$ in trace norm, where
$$
K=\int_0^\infty \left(|e(z)\rangle\langle o(z)|
       -z\,\mathbf 1_{z<1}|0\rangle\langle1|\right)\frac{dz}{z^2}.
$$
Near zero the subtracted numerator is $O(z^3)$ in trace norm by its excitation expansion. At infinity the rank-one norm is at most $1/2$. The trace norm of $t|0\rangle\langle1|+K$ is $t+\operatorname{Re}\langle0|K|1\rangle+\|D\|_1+o(1)$ as $t\to\infty$. To see this, use left and right unitaries of the form $\exp(V/t)$ with bounded skew-adjoint $V$ to cancel the off-diagonal column and row of $K$ relative to the first coordinates. The remaining diagonal blocks have trace norm $|t+\langle0|K|1\rangle|+\|D\|_1$. The discarded terms have trace norm $O(1/t)$.

It follows that
$$
\lim_{\tau\downarrow0}\frac{L(\tau)-U(\tau)}{\sqrt{\tau}}
=\int_0^\infty
\bigl(\|e(z)\|\|o(z)\|-e_0(z)o_1(z)\bigr)\frac{dz}{z^2}-\|D\|_1>0.
$$
For strict positivity, bound $\|D\|_1$ by the integral of $\|e_\perp(z)\|\|o_\perp(z)\|$. The residual integrand is strictly positive by Cauchy–Schwarz on the two vectors of component norms, since the first-coordinate fractions $1/\sqrt{\cosh(z^2)}$ and $z/\sqrt{\sinh(z^2)}$ differ for every $z>0$.

For the uniform common-magnitude limit $X\sim\operatorname{Unif}(0,1)$, there are constants $c>0$ and $\delta=2^{-21}$ such that the contrast loss from erasing $X$ satisfies
$$
L(\tau)-U(\tau)\ge c\,e^{-(1-\delta)\tau}
$$
for all sufficiently large $\tau$. The labelled deficiency is $O(e^{-\tau}/\tau)$. The receiver and the coherent-state limit are the same as above.

Write $a=\sqrt{\tau}/2$ and $d\mu(z)=a\,dz/z^2$ on $z\ge a$. On $L^2(\mu)$ let $A,E$ have kernels $e^{-(z-w)^2/2}$ and $e^{-(z+w)^2/2}$, respectively. Define synthesis operators $S_j f=\sqrt2\int P_j|z\rangle f(z)\,d\mu(z)$ for the even and odd projections $P_j$. They are Hilbert–Schmidt because their vector-valued kernels have finite squared norm integral. The positive trace-class operators $S_e^*S_e=A+E$ and $S_o^*S_o=A-E$ are their Gram operators. Also $U(\tau)=\|S_e S_o^*\|_1$. Their polar decompositions give
$$
U(\tau)=\|(A+E)^{1/2}(A-E)^{1/2}\|_1 .
$$
Also $\operatorname{tr}A=1$. For a unit label vector $f$, write $\alpha=\langle f,Af\rangle$ and $\beta=\langle f,Ef\rangle$. Insert the projection onto $f$ and its complement between the square roots. The rank-one term has trace norm $\sqrt{\alpha^2-\beta^2}$. Hilbert–Schmidt Cauchy–Schwarz and the arithmetic–geometric mean bound the other term by $1-\alpha$. Thus
$$
1-U(\tau)\ge \alpha-\sqrt{\alpha^2-\beta^2}\ge \frac{\beta^2}{2\alpha}
$$
when $\alpha>0$.

Use $z=a(1+\eta u)$, $0\le u\le1$, for a fixed $0<\eta<1$. There $d\mu=\eta(1+\eta u)^{-2}\,du$. Put $f(z)=N(1+\eta u)^2 P_k(2u-1)$ on this interval and zero elsewhere, where $P_k$ is the Legendre polynomial and $N$ makes $f$ a unit vector. Since $\int_0^1P_k(2u-1)^2du=1/(2k+1)$, $N^2\asymp(2k+1)/\eta$. The weights cancel in both quadratic forms. If $R_k(u)=u^k(1-u)^k$, Rodrigues' formula and integration by parts in both variables put $k$ derivatives per variable on the kernel and the factor $R_k(u)R_k(v)/(k!)^2$ in the integrand. The boundary terms vanish.

For $A$, the differentiated kernel is bounded in absolute value by $(\eta a)^{2k}(2k-1)!!$, by the Fourier transform of a standard Gaussian. For $E$ the differentiated kernel equals $(\eta a)^{2k}\operatorname{He}_{2k}(t)e^{-t^2/2}$, with $t=a(2+\eta(u+v))$. The roots of the monic probabilists' Hermite polynomial $\operatorname{He}_{2k}$ have absolute value at most $2\sqrt{2k}$. This follows from the row-sum norm bound on the symmetric tridiagonal matrix with off-diagonals $\sqrt1,\ldots,\sqrt{2k-1}$. When $k\le a^2/8$, every factor $t-\text{root}$ is at least $a$. This bounds the differentiated kernel for $E$ below by $(\eta a)^{2k}a^{2k}e^{-2(1+\eta)^2 a^2}$. Using the beta integral $\int_0^1R_k=(k!)^2/(2k+1)!$, we obtain
$$
\frac{\beta^2}{2\alpha}\gg
 \eta(2k+1)\left(\frac{k!}{(2k+1)!}\right)^2
 \frac{(\eta^2 a^6)^k}{(2k-1)!!}e^{-4(1+\eta)^2a^2}
 \gg\frac{\eta}{k}
 \left(\frac{\eta^2 a^6}{18k^3}\right)^k e^{-4(1+\eta)^2a^2}.
$$
Here the second bound uses $(2k+1)!/k!\le(3k)^{k+1}$ and $(2k-1)!!\le(2k)^k$.

Take $\kappa=2^{-16}$, $\eta=\kappa/32$, and $k=\lfloor\kappa a^2\rfloor$. The power base is at least $32/9>2$. The extra exponent cost $8\eta+4\eta^2$ is at most $5\kappa/16$, while $k\log2\ge\kappa a^2/2-\log2$. Absorbing the polynomial factor yields $1-U(\tau)\gg e^{-(4-\kappa/8)a^2}$. Finally $1-L(\tau)\le\int_a^\infty e^{-4z^2}a\,dz/z^2\le e^{-4a^2}/(8a^2)$. Subtracting this smaller deficiency and using $\tau=4a^2$ gives the claimed exponent. The sharp exponential rate remains open.

The same loss lower bound transfers to growing budgets in the finite Cayley ensemble. Let $\lambda=1-2^{-21}$. For any fixed $c_0<1/\lambda$, there are $c>0$ and $\tau_0$ such that for all sufficiently large $T$ and all integers $n$ with $\tau_0\le\tau=n/T^2\le c_0\log T$, the loss between the labelled and erased finite-copy contrasts is at least $c e^{-\lambda\tau}$.

For a finite positive magnitude measure $\nu$, write $\Delta(\nu)=L_\nu-U_\nu$ using unnormalized contrasts. Both quantities scale linearly with the mass. In the even–odd block, $L_\nu$ is the integral of twice the individual trace norms, and $U_\nu$ is twice the trace norm of the integral. The triangle inequality gives $\Delta(\nu_1+\nu_2)\ge\Delta(\nu_1)+\Delta(\nu_2)$, with both terms on the right nonnegative. Restrict to the magnitudes $x=\gamma/T$ in the fixed interval $I=[(1+\eta)^{-1},1]$, with the $\eta$ from the exponential estimate.

On $I$ compare the empirical subprobability measure to the smooth measure with density
$$
g_T(x)=\frac{T}{2\pi N(T)}\log\!\left(\frac{Tx}{2\pi}\right).
$$
The Riemann–von Mangoldt formula and its $O(\log T)$ remainder give discrepancy $O(1/T)$ on every subinterval of $I$, including endpoints with analytic multiplicity. The density is bounded above and below by positive absolute constants for large $T$. Under $x=(1+\eta u)^{-1}$ the smooth measure has density $w_T(u)\asymp\eta$. For the preceding Gram argument with this subprobability measure, $\operatorname{tr} A$ is its mass $m$, so the projection bound is $m-U_\nu\ge\beta^2/(2\alpha)$. Use $f=N P_k(2u-1)/w_T(u)$ in place of the uniform-law vector. Normalization yields $N^2\asymp\eta(2k+1)$, and the weights cancel exactly. All the same derivative bounds hold. The labelled deficiency $m-L_\nu$ is $O(e^{-\tau}/\tau)$ by the upper density bound. Hence the smooth restricted coherent model has loss $\gg e^{-\lambda\tau}$ with a constant uniform in $T$.

The coherent projectors along $z=\sqrt{\tau}/(2x)$ have trace-norm variation $O(\sqrt\tau)$ on $I$. Indeed their trace distance is $2\sqrt{1-e^{-(z-w)^2}}\le2|z-w|$. Integration by parts with the interval discrepancy bounds the difference between the coherent erased contrasts of the empirical and smooth restricted laws by $O(\sqrt\tau/T)$. The labelled integrand is monotone and bounded by one, so its discrepancy cost is $O(1/T)$.

At each $x\in I$, the squared excitation amplitudes of the actual $n$-copy vector are binomial with parameter $p=z^2/(n+z^2)$. The coherent squared amplitudes are Poisson of mean $z^2$. The total variation distance is at most $np^2+|np-z^2|\le 2z^4/n$, by the binomial-to-Poisson bound and a Poisson coupling. The two amplitude vectors use the same coordinate signs. Their squared norm difference is bounded by twice the total variation distance, so the trace-norm difference of their projectors is $O(z^2/\sqrt n)=O(\sqrt\tau/T)$ uniformly on $I$. This transfers both contrasts to the actual finite-copy ensemble with the same error. Finally $\sqrt\tau/T=o(e^{-\lambda\tau})$ uniformly in the stated growing-budget range. The nonnegative-loss restriction inequality restores the full magnitude ensemble.
