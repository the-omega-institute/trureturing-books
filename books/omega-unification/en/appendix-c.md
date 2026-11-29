# Appendix C An Explicit Constant for the Fixed Haar Window

Let $W$ be the fixed four-phase acceptance region of Chapter 2. Let $A_W(T)$ count its accepted positive zero ordinates through height $T$, with multiplicity. Under RH the calculation in Section C.2 gives (PROVED / CERT)

$$
|A_W(T)-cm(T)|<4.98T\qquad(T\ge1),
$$

with $c=1/(4\pi^2)$ and $m(T)=T(\log(T/(2\pi))-1)$. The directional Vaaler upper limit is $\limsup_{T\to\infty}|A_W(T)-cm(T)|/T<0.087$. [#3467](https://github.com/the-omega-institute/trureturing-books/issues/3467#issuecomment-7253195459)

This bound applies to the [partial summation in Chapter 12](ch12-shared-arithmetic-clock.md#rem-ou-ch12-windowed-rate) at every starting height $H\ge1$. The size of the constant determines the height at which the resulting readout estimate becomes informative.

## C.1 The Landau Sum with a Sharp Height Cutoff {#the-landau-sum-with-a-sharp-height-cutoff}

Put $J_T(v)=\int_0^T e^{ivt}\,dt$. For $x>1$, let $q$ be the nearest prime power to $x$, with either choice allowed at a tie. For $T\ge2$,

$$
\left|\sum_{0<\gamma\le T}x^\rho+
 \frac{\Lambda(q)}{2\pi}J_T\bigl(\log(x/q)\bigr)\right|
\le 10^6\left[x\log^2(3xT)+\frac{\log(2T)}{\log x}\right],
$$

where $\rho=\beta+i\gamma$ is counted with multiplicity and $\Lambda$ is the von Mangoldt function. This estimate for the sum of powers holds unconditionally.

Set $\lambda=\log x$, $\sigma=1+1/\log(3x)$ and $s=\sigma+it$. The Hadamard product of the completed zeta function gives

$$
\sum_{\rho}\frac{\sigma-\beta}{(\sigma-\beta)^2+(t-\gamma)^2}
=\Re\left(\frac1s+\frac1{s-1}-\frac{\log\pi}{2}
 +\frac12\psi(s/2)+\frac{\zeta'}{\zeta}(s)\right).
$$

Multiply by $e^{i\lambda t}$, integrate over $[0,T]$, and rescale by $x^\sigma/\pi$. Each kernel on the left has whole-line Fourier integral $\pi e^{-(\sigma-\beta)\lambda}e^{i\lambda\gamma}$. Replace its finite integral by the whole-line value for $0<\gamma\le T$ and by zero otherwise. The explicit total-zero count gives at most $50\log(3+|u|)$ signed ordinates in a unit interval centered at $u$. For $|\gamma|\le2T$, the Poisson tail bounds each replacement error by $8/(1+|\gamma|)+8/(1+|\gamma-T|)$, including $\gamma=T$. Grouping by integer distances from the endpoints bounds their total by $1600\log(8T)(1+\log(4T))$. On $R<|\gamma|\le2R$, $R=2^{j+1}T$, there are at most $200R\log(4R)$ ordinates and each error is at most $8T/R^2$. These shells cost at most $1600(\log(8T)+\log2)$. The sum of both errors before rescaling is less than $10^5\log^2(2T)$. [Explicit count, Corollary 1.2](https://doi.org/10.1016/j.jnt.2021.06.032)

The real parts of the two pole terms decrease for $t\ge0$, and the real part of the digamma term increases. In the identity $\Re\psi(u+iv)-\psi(u)=\sum_{m\ge0}v^2/((m+u)((m+u)^2+v^2))$, split the sum at $\lceil T\rceil$ for $1/2\le u\le1$ and $0\le v\le T/2$. The variation is at most $5+\log(2T)$ and $|\psi(u)|<3$. Integration by parts bounds the integral of these terms and the constant term by $30(\log(3x)+\log(2T))/\lambda$ before rescaling.

Expanding $\Re(\zeta'/\zeta)$ gives $J_T(\lambda\pm\log n)$ with coefficient $-\Lambda(n)(x/n)^\sigma/(2\pi)$ for $n\ge2$. For the plus signs and for minus signs outside $[x/2,2x]$, use $|J_T(v)|\le2/|v|$ and $\sum_{n\ge2}\log n/n^\sigma\le(\sigma-1)^{-2}+(\log2)/(\sigma-1)$. The latter follows by integrating $\log(t+1)t^{-\sigma}$ on $[n-1,n]$. Retain $q$ in $[x/2,2x]$. Among the remaining prime powers, the $j$th closest lies at distance at least $j/2$. Here $|\log(x/n)|\ge|x-n|/(2x)$ and $(x/n)^\sigma\le4$, giving a total at most $32x\log(2x)(1+\log(2x+1))$. Finally, $|(x/q)^\sigma-1|\le8|\log(x/q)|$, so replacing the retained coefficient by $-\Lambda(q)/(2\pi)$ costs at most $16\log(2x)$. Combining these estimates with $x^\sigma\le ex$ gives the stated bound. [Uniform Landau formula](https://arxiv.org/abs/0805.2745)

## C.2 Bounds for the Brackets and Fourier Sums {#bounds-for-the-brackets-and-fourier-sums}

Use unit-period coordinates and the supremum distance on the torus. The threshold $F=\sin^2p\sin^2q|\sin v|$ has Lipschitz constant at most $6\pi$ on the three-dimensional base, with the angles in radians. A tube of radius $r$ about the seam $u=0$ has vertical width at most $2r$. The tube about the graph $u=F$ has width at most $2(1+6\pi)r$ in each vertical fiber. The tube about $\partial W$ thus has volume less than $42r$.

**One-sided error at a given fourth-phase bandwidth (hand derivation).** Let $e_K^+$ and $e_K^-$ be the infima of the $L^1$ distances from $\mathbf1_W$ to its pointwise majorants and minorants, respectively, for normalized Haar measure. Each vertical slice is a real trigonometric polynomial of degree at most $K$. Its coefficients may be arbitrary integrable functions of the base point. In this class $K e_K^\pm\to1$ on each side.

Fix a slice of height $0<f=F(p,q,v)<1$. For every integer $n>K$, the finite geometric sum gives exact quadrature on the points $j/n$ for $0\le j<n$. Continuity forces a majorant to be at least one on the closed arc $[0,f]$ and a minorant to be at most zero at both endpoints. Counting grid points therefore gives the respective lower bounds on the slice errors

$$
\frac{\lfloor nf\rfloor+1-nf}{n},
\qquad
\frac{nf-\lceil nf\rceil+1}{n}.
$$

For example, $K=4$, $n=5$ and $f=2/5$ give $1/5$ on both sides. Maximize each bound over $K<n\le K+\lfloor\sqrt K\rfloor$. For rational $f$, this block eventually contains a multiple of its denominator. For irrational $f$, density of the irrational rotation makes the largest circular gap among its first $\lfloor\sqrt K\rfloor$ multiples tend to zero. Translation by $Kf$ preserves these gaps, so each numerator can approach one. We have $K/n\to1$ uniformly in the block, and the slices $F=0,1$ have zero base measure. Bounded convergence applied to the two explicit lower bounds multiplied by $K$ gives a liminf of at least one on each side.

For the matching upper bound, take the periodic sawtooth $s(t)=t-1/2$ on $0<t<1$ and put $n=K+1$. Choose a real trigonometric polynomial $B$ of degree at most $n-1$ matching $s$ and its derivative at $j/n$ for $1\le j<n$, with $B(0)=1/2$. The homogeneous interpolation conditions impose $2n-1$ zeros counted with multiplicity, more than any nonzero polynomial of this degree can have. The $2n-1$ linear conditions thus determine $B$ uniquely. On $(0,1)$ the derivative $B'-1$ vanishes at the $n-1$ interpolation nodes. Since $(B-s)(1^-)=0$, Rolle's theorem supplies one more zero between each successive pair of nodes from the first one through $1$. The derivative has mean $-1$, and these exhaust its $2n-2$ possible zeros. The interior contacts of $B-s$ are double, and any additional contact would force another derivative zero by Rolle's theorem. Starting from $(B-s)(0^+)=1$ gives $B\ge s$, and grid quadrature gives $\int_0^1 B=1/(2n)$. The majorant $f+B(u-f)+B(-u)$ and minorant $f-B(f-u)-B(u)$ now have mean error exactly $1/n$ on each side. Indeed $s(u-f)-s(u)=\mathbf1_{[0,f)}(u)-f$ away from the endpoints. Continuity extends the bounds to both endpoints. The empty and full slices admit constant brackets.

A finite-bandwidth version bounds the base measure on which $F$ lies near a rational with small denominator. For $m=\lfloor K^{1/5}\rfloor\ge10$ it gives $K e_K^\pm\ge(1-3/m)(1-9/m)/(1+1/m)$. [Derivation of the finite-bandwidth estimate](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7250202388)

**One-sided error with a bandwidth bound in all four coordinates (hand derivation).** A steep part of the threshold graph can meet more horizontal slices than vertical ones. Let $E_K^\pm$ denote the two error infima above with the additional frequency restriction $\|k\|_\infty\le K$. Write $(p,q,v)=2\pi a$ and take derivatives in the unit-period base coordinates $a=(x,y,z)$. On each side,

$$
\liminf_{K\to\infty}K E_K^\pm\ \ge\
C_W=\frac12\left(1+\int_{\mathbb T^3}\max(1,|F_x|,|F_y|,|F_z|)\,da\right)>1.73005 .
$$

Each jump contributes half a grid spacing. Fix a coordinate direction. On almost every fiber the window is a finite union of arcs. Write $b_1,\ldots,b_J$ for their jump points and take a nonnegative trigonometric test polynomial $h$ of degree at most $d$ in this coordinate. To isolate the jump at $b_j$, put $v_j(t)=\cos^{2m}(\pi(t-b_j))$ and $w_j=v_j\prod_{\ell\ne j}(1-v_\ell)$. The sum of the $w_j$ is at most one (the probability of exactly one success in independent trials), and $w_j(b_j)\to1$. For a majorant $P$, a grid of $n=K+d+mJ+1$ points starting at $b_j$ integrates $Phw_j$ exactly. Continuity lets us count the occupied side at each jump. Cut the circle at $b_j$ and apply the composite trapezoidal rule to $hw_j\mathbf1_W$. At every other jump the weight and its first derivative vanish, giving an $O(n^{-2})$ quadrature error. At $b_j$ the trapezoidal rule uses the average of the two limits. Counting the full occupied value adds $h(b_j)w_j(b_j)/(2n)$. Sum over $j$, let $K\to\infty$, then let $m\to\infty$. This gives $\liminf K\int h(P-\mathbf1_W)\ge\sum_j h(b_j)/2$. For a minorant apply the argument to $1-P$ on the complement.

Integrate over the transverse coordinates using Fatou's lemma, once for each direction. Along a sequence approaching a finite liminf, the positive error measures multiplied by $K$ have bounded mass. Every weak limit dominates half the jump count times transverse measure in each direction, since squares of trigonometric polynomials approximate nonnegative continuous tests uniformly. Vertical slices give $da/2$ on each of the two surfaces, the seam and the graph. Along base coordinate $i$, the change of variables $u=F(a)$ on each monotone segment gives density $|F_i|/2$ on the graph relative to $da$. The seam meets the graph over a null set of base points. Partition the graph by which coordinate gives the largest density, count each piece once, and add the seam to obtain $C_W$.

Already $\int |F_x|\,da=4/\pi$ gives $C_W\ge1/2+2/\pi>1$. The numerical lower bound above uses rational quadrature on $128^3$ cells after folding the three angles into $[0,\pi/2]$. In each cell of width $s$, choose the component attaining the maximum at the midpoint and bound its mean over the entire cell. For the product of $\sin(2p)$, $\sin^2 q$ and $\sin v$, the exact cell averages of the factors give at least $(1-3s^2/8)$ times the midpoint value. The same bound holds for the other two derivatives. [Cell inequalities and rational calculation](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7250328452)

For $K\sim\alpha\log T$ with $\alpha>0$, the total count of positive zeros with multiplicity satisfies $N(T)\sim T\log T/(2\pi)$. With only the vertical bandwidth restricted, the optimal mean term is $(1+o(1))T/(2\pi\alpha)$ on each side. Estimating the mean term separately at the four-coordinate bandwidth gives $\liminf N(T)E_K^\pm/T\ge C_W/(2\pi\alpha)$ on each side. Whether four-coordinate brackets can attain $C_W$ remains open. The actual counting remainder used for the inverse-square tail law in Chapter 12 includes the signed contributions of the nonzero Fourier modes. An $o(T)$ remainder for the fixed window remains open.

For $K\ge1$ set $n=\lfloor K/2\rfloor+1$. Let $J$ be the product of four normalized squared Fejér kernels. The integral of each squared kernel before normalization is $(2n^2+1)/(3n)$. The inequality $\sin(\pi t)\ge2t$ for $0\le t\le1/2$ and a union bound give mass at most $\min(1,1/(4n^3r^3))$ outside the box of radius $r$. Put $\phi(z)=(1+n\,d(z,\partial W))^{-2}$. Then $|J*\mathbf1_W-\mathbf1_W|\le4\phi$. The box of radius $1/n$ has mass at least $3/4$, and shifts within this box preserve at least one-quarter of $\phi(z)$. Therefore $P_K^\pm=J*\mathbf1_W\pm32J*\phi$ bracket the indicator pointwise and have frequencies $\|k\|_\infty\le K$. The tube bound gives $\int\phi\le42/n$ and hence

$$
\|P_K^\pm-\mathbf1_W\|_1\le3024/K,\qquad
\|P_K^\pm-\mathbf1_W\|_2\le400/\sqrt K,\qquad
\|P_K^\pm\|_\infty\le33.
$$

The analogous brackets of degree $M-1$ bound the Fourier tail of $\mathbf1_W$. The coefficient $\ell^2$ norm of either degree-$K$ bracket on $M\le\|k\|_\infty<2M$ with $M\le K$ is at most $1000/\sqrt M$. For $M=1$, use the bound on the full norm.

Write $y=\log T\ge24000$ and $K=\lfloor y/12000\rfloor$. The field norm bound in Chapter 12 gives spacing greater than $2T^{-1/3}$ between distinct positive frequencies, $1/|\lambda_k|\le T^{1/6}$ for nonzero modes, and $e^{|\lambda_k|}\le T^{1/500}$. Under RH divide the Landau estimate by $\sqrt x$. After weighting by Fourier coefficients of total absolute mass at most $33(2K+1)^2$, the error terms and main terms with $|\lambda_k-\log q|\ge T^{-1/3}$ together cost at most $3\cdot10^{10}y^4e^{-2y/3}T<T$.

Each prime power matches at most one positive frequency close to resonance. In the shell $M=2^r$ there are at most $S=(5M)^4$ matching integers. Since $\log^2 n/n$ decreases for $n\ge S$, splitting at $S$ gives $\sum_q\Lambda(q)^2/q\le\log^2 S(2+\log S)$. Near resonance $1/x\le e/q$. Cauchy–Schwarz and the shell norm bound give a positive-frequency contribution divided by $T$ of at most $10^6(r+1)^2\,2^{-r/2}$ per shell. Negative frequencies contribute the conjugate. Since $\sum_{r\ge0}(r+1)^2\,2^{-r/2}<100$, the near-resonance terms cost at most $2\cdot10^8T$.

Here $K\ge y/24000$ and $N(T)\le Ty$, so the error in the constant term is at most $96\cdot10^6T$. Substituting $\mu(W)=1/(2\pi)$ and the explicit total-zero count adds less than $T$. For $1\le T\le e^{24000}$ the same count and $0\le A_W(T)\le N(T)$ already bound the error by $10^5T$, using $N(e)$ for $T<e$. Together these ranges give the coarse bound $10^9T$.

**Frequency separation and bandlimited brackets.** The window count depends on the spacing of the arithmetic frequencies and on the mean volume added or lost by each bracket. The mean bound $32\cdot42/n\le2688/K$, the count $N(T)\le Ty/(2\pi)$ and the factor $1/(2\pi)$ in the Landau term already give $1.2\times10^7T$. The following three estimates give

$$
\left|A_W(T)-\frac{T}{4\pi^2}\left(\log\frac{T}{2\pi}-1\right)\right|
\;\le\; 22{,}000\,T
\qquad (T \ge 1):
$$

1. *Unconditional Landau constant $5{,}000$ ($T \ge 2$):* Using Hasanalizade–Shen–Wong Corollary 1.2 gives at most $24\log(3+|u|)$ signed ordinates per unit interval and cuts the Appendix C.1 Landau prefactor $10^6$ by $200\times$ to $5{,}000$ unconditionally.
2. *Prime-valuation separation and expanded bandwidth:* Maximizing the $32$-embedding local prime exponents at $p = 3, 17$ over the $16$ unit-cube vertices gives exact maxima $32$ and $72$ ($A = 32\log 3 + 72\log 17 < 240$), proving $|\lambda_k| \ge 2^{-31} e^{-A\|k\|_\infty}$ ($k \ne 0$) and expanding the high-height bandwidth for $y = \log T \ge 10{,}000$ to $K = \lfloor y/500\rfloor$ (with near-resonance radius $h = e^{-0.975 y}$). Indeed, applying the bound to the difference of two modes gives spacing $\ge2^{-31}e^{-480K}>2h$.
3. *Exact Lipschitz constant and sharpened torus brackets:* The exact supremum-metric Lipschitz constant of $F$ is $32\pi/(5\sqrt{5})$ (attained at $a=b=4/5, c_v = 2/\sqrt{5}$), and averaged 1D variations tighten the radius-$r$ boundary tube measure from $42r$ to strictly $< 14r$ for $0 < r \le 1/8$ (weak equality at $r = 0$). Using $P_K^\pm = J*\mathbf{1}_W \pm \frac{400}{27}J*(5/3 + n\,d(\cdot,\partial W))^{-2}$ yields $\|P_K^\pm - \mathbf{1}_W\|_1 \le 2240/(9K)$, $\|P_K^\pm\|_\infty < 7$, and shell $\ell^2$ norm $\le 40/\sqrt{M}$. Summing the constant-term error ($< 20{,}849\,T$), the dyadic near-resonance sum ($< 994\,T$), and non-resonant/substitution terms ($< 2T$) gives $< 21{,}845\,T < 22{,}000\,T$ on $y \ge 10{,}000$ (with $1 \le T < e$ and $e \le T \le e^{10000}$ checked directly).

**Sharp boundary-tube bound for the fixed window (hand derivation).** In unit-period coordinates write $F=f(x)f(y)g(z)$, where $f(x)=\sin^2(2\pi x)$ and $g(z)=|\sin(2\pi z)|$. Let $V(r)$ be the normalized volume within supremum distance $r$ of $\partial W$. At each base point let $F_-,F_+$ be the extrema of $F$ on the box of radius $r$. In the vertical fiber the seam contributes the arc $[-r,r]$, and the graph contributes the arc from $F_--r$ to $F_++r$. For $0\le r\le1/2$ their union has length

$$
1-(F_--2r)_+-(1-F_+-2r)_+,\qquad t_+=\max(t,0).
$$

Both one-dimensional factors have total variation $4$. Taking the maximum over a radius-$r$ interval increases the mean by at most $4r$. Indeed, a move to the right gains at most the positive variation on the right half, and a move to the left gains at most the negative variation on the left half. Integrate over the center. The same estimate holds for the loss on taking minima. The factor means are $1/2$ and $2/\pi$, and the extrema of the product on a box factorize. For $r\le1/10$, at least one of $x,y$ lies within $r$ of a zero of $f$ on a fraction $1-(1-4r)^2$ of the base. There $F_-=0$ and the two arcs overlap by at least $2r$. Thus, with $C=6+16/\pi$,

$$
\begin{aligned}
V(r)&\le 4r+(1/2+4r)^2(2/\pi+4r)\\
&\quad -(1/2-4r)^2(2/\pi-4r)-2r[1-(1-4r)^2]\\
&=Cr-16r^2(1-10r)\le Cr .
\end{aligned}
$$

For $r\ge1/10$ use $V(r)\le1$. At almost every base point $0<F<1$ and $F$ is differentiable. For sufficiently small $r$ the arcs are disjoint and their total length divided by $r$ tends to $4+2\|\nabla F\|_1$. The Lipschitz bound dominates these quotients. Since $\int\|\nabla F\|_1=1+8/\pi$, dominated convergence gives $\lim_{r\downarrow0}V(r)/r=C$. Thus $C$ is the smallest coefficient valid at every radius.

**From the tube to the zero count (hand derivation).** Use the product kernel $J$ above with $n=\lfloor K/2\rfloor+1$. Write $\chi=\mathbf1_W$, $d=d(\cdot,\partial W)$ and $a=4^{-1/3}$. Set $E(0)=1$ and $E(t)=\min(1,1/(4t^3))$ for $t>0$. Only a shift across the boundary can change the indicator, so $|J*\chi-\chi|\le E(nd)$. Put $G=E((nd-1)_+)$. Shifts of size at most $1/n$ carry at least $3/4$ of the kernel mass. The triangle inequality gives $G\ge E(nd)$ after each such shift, with $d$ on the right evaluated at the original point. Hence

$$
P^\pm=J*\chi\ \pm\frac43 J*G
$$

bracket $\chi$ pointwise, including on the boundary. Integrating $V(r)\le Cr$ over the superlevel sets of $G$ and using $\int_0^\infty E(t)\,dt=3a/2$ bounds the one-sided mean error by

$$
\|P^\pm-\chi\|_1=\tfrac43\int G\le D/n,\qquad D=\tfrac43 C(1+3a/2)<28.77 .
$$

The absolute bracket error is at most $7/3$. On a shell $M\le\|k\|_\infty<2M$ with $M=2^j\le K$, subtract the convolution $J_{M-1}*\chi$ of degree at most $M-1$ (the subscript specifies its bandwidth). Its integrated squared error against $\chi$ is at most $(2C/M)\int_0^\infty E^2=12Ca/(5M)$. Parseval and the triangle inequality therefore bound the shell coefficient norm of $P^\pm$ by $(\sqrt{14D/3}+\sqrt{12Ca/5})/\sqrt M<16/\sqrt M$.

Take $y=\log T\ge10{,}000$, $K=\lfloor y/500\rfloor$ and $h=e^{-0.975y}$. Since $n>y/1000$ and $N(T)\le Ty/(2\pi)$, the mean contributes less than $4579T$ in error. The prime-valuation separation above lets each prime power $q$ match at most one positive frequency with $|\lambda_k-\log q|<h$. There are at most $S=(5M)^4$ matches per shell and $1/e^{\lambda_k}\le e^h/q$. For a real polynomial the positive and negative frequencies each carry half the squared shell norm. Cauchy–Schwarz bounds the near-resonant Landau terms of both signs together, divided by $T$, by

$$
\frac{16e^{h/2}}{\pi\sqrt2}
\sum_{j\ge0}2^{-j/2}\log S\,\sqrt{2+\log S}<795 .
$$

Here we used the bound on $\sum_q\Lambda(q)^2/q$ above. The numerical bound follows by summing a geometric series with $\log S\le6.44+2.78j$, $\sqrt{2+\log S}\le2.91+0.48j$ and $e^{h/2}<1.001$. For the other terms the $10^6$ estimate in C.1 suffices. Each component of the angular frequency vector has absolute value at most $\pi$, so $|\lambda_k|\le4\pi K$. Prime-valuation separation gives $1/|\lambda_k|\le e^{0.483y}$ for $k\ne0$, and away from resonance $|J_T|\le2/h$. Since $\|P^\pm\|_\infty\le7/3$, the absolute coefficient sum is at most $(7/3)(2K+1)^2<y^2$. Under RH, after division by $\sqrt{x}$ these terms cost at most

$$
y^2\big[10^6(4y^2e^{0.013y}+2ye^{0.483y})+2e^{0.975y}\big]<T .
$$

Replacing $\mu(W)N(T)$ by the main term at the start of the appendix costs less than $T$. For $1\le T\le e^{10000}$, use $0\le A_W(T)\le N(T)$ and the explicit total count in Chapter 12, using $N(e)$ for $T<e$, for an error below $2000T$. The two height ranges give $5400T$. [Replay of the valuations and error constants](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7247398648)

**Unconditional Landau constant $400$, small-frequency slab separation, $2730T$ global bound, and asymptotic $7.787T$ refinement (`PROVED / CERT / OPEN`, tracking `#3044`).** Refining all three ingredients cuts the global constant in half once more:

1. *Unconditional Landau constant $400$ ($T \ge 2$):* Using $19 + \log(3+|u|)$ signed ordinates per unit interval (from Hasanalizade–Shen–Wong Corollary 1.2 plus $\gamma_1 > 14$) together with the oscillating Poisson-tail bound $\min(\pi, 2/d, 4/(\lambda d^2))$ across the four endpoint sides lowers the unconditional C.1 Landau prefactor from $10^6$ (and $5{,}000$) to $400$ for all $x > 1, T \ge 2$.
2. *Small-frequency slab separation and $2730T$ global bound under RH:* For any $D \ge 97$ and $\|k\|_\infty \le D$ with $|\lambda_k| \le 1/2$, directed speed comparison forces $|k_1 + k_2| \le 3D/2$. On this normalized six-vertex slab the 32-embedding prime-valuation maxima at $p = 3, 17$ drop from $(32, 72)$ to $(28, 60)$ ($28\log 3 + 60\log 17 < 201$), giving $|\lambda_k| \ge 2^{-31} e^{-201D}$. For $y = \log T \ge 20{,}000$, taking $K = \lfloor y/205\rfloor \ge 97$ and $h = e^{-0.99y}$ keeps prime-power matching multiplicity $\le 16$ (and $1$ on every shell $M \le 16$). Pairing the squared-Fejér bracket $P_K^\pm = J*\mathbf{1}_W \pm J*\psi$ ($R = 5/4$, $m_0 = 109/125$; mean error $< 66/K$, shell norm $< 14/\sqrt{M}$, using the tube bound $\le 13.1r$ already implied by the sharp $6+16/\pi$ bound above) with the factorial bound $\sum_{q\le S}\Lambda(q)^2/q \le 2\log^2 S$ gives constant-term error $< 2176T$, dyadic resonant cost $< 550T$, and far + substitution cost $< 2T$—below $2730T$ on $y \ge 20{,}000$ (with $1 \le T \le e^{20000}$ checked directly from $0 \le A_W \le N$). The resulting strict weighted-tail envelope threshold is $H_{\mathrm{env}} = 2\pi\exp(32760\pi^2 - 1)$ ($\log(H_{\mathrm{env}}/(2\pi)) \in (323327.24, 323327.25)$), and the unweighted threshold $cm(T) > 2730T$ is $2\pi\exp(10920\pi^2 + 1)$ ($\log(T/(2\pi)) \in (107777.08, 107777.09)$).
3. *Asymptotic refinement under RH:* Baker–Wüstholz polynomial separation for the nonzero linear form in $i\theta_d$ combined with Gelfond–Schneider (ruling out $\lambda_k = \log q$ for every fixed $k \ne 0$) and bandwidth $K = \lfloor\alpha\log T\rfloor$ ($\alpha \uparrow 2/\|a\|_1$) yields $\limsup_{T\to\infty}|A_W(T) - c\,m(T)|/T \le \frac{33}{2\pi}\|a\|_1 < 7.787$ (without a finite onset; a global $o(T)$ bound remains `OPEN`).

**Joint-slab valuation, directed sharp-tube bracket, $674T$ global bound, and $2.353T$ asymptotic refinement (`PROVED / CERT / OPEN`, tracking `#3146`).** Optimizing the combined prime valuation, replacing the bracket by a directed sharp-tube profile, and clearing the first four Fourier shells cuts the global constant by a further factor of four:

1. *Joint prime valuation on the small-frequency slab:* Maximizing the *combined* convex sum $V_3(x)\log 3 + V_{17}(x)\log 17$ directly over the normalized slab $[-1, 1]^4 \cap \{|a\cdot x| \le 1/48\}$ (24 vertices, maximum in $[197.0738498192, 197.0738498193] < 197.1$; 12-vertex zero-slab maximum in $[193.6540948224, 193.6540948225]$) yields $|\lambda_k| \ge 2^{-31} e^{-197.1 D}$ for all $D \ge 24$ and $0 < \|k\|_\infty \le D$ with $|\lambda_k| \le 1/2$.
2. *Directed squared-Fejér bracket with sharp tube constant:* For $n = \lfloor K/2\rfloor + 1 \ge 13$, combining a 6401-point directed lower CDF for $S = n\|\mathrm{shift}\|_\infty$ (with uniform union tail $\Pr(S > s) \le \min(1, 1/(4s^3))$) with a four-step tail profile $\psi(s)$ ($R = 23/40$, $m_0 = 179/200$, certified across 320 rational cell comparisons) and the sharp boundary-tube bound $V(r) \le (6 + 16/\pi)r$ yields $2(6+16/\pi)\int_0^\infty\psi(s)\,ds < 19.934$, $\|\psi\|_\infty < 1.093$, $\int\Psi < 19.934/K$, $\|P_K^\pm\|_\infty < 3$, $\|\Psi\|_2^2 < 21.8/K$, and dyadic shell coefficient norm $\le j_n(M)(\sqrt{3/M} + \sqrt{21.8/K})$.
3. *Non-resonant small shells, $674T$ all-height constant, and $< 2.353$ limsup under RH:* Directed interval products over all $31^4 - 1 = 923{,}520$ modes $\|k\|_\infty \le 15$ ($k \ne 0$) certify $|e^{\lambda_k} - q| \ge 10^{-24}$ (minimum distance $> 2.195\times 10^{-10}$), eliminating all near prime-power resonances in shells $r = 0, 1, 2, 3$. For $y = \log T \ge 4900$, taking $K = \lfloor y/200\rfloor \ge 24$ and $h = e^{-0.992 y}$ gives mean cost $< 634.519\,T$, shell sum over $r \ge 4$ uniformly $< 38.55\,T$ (direct maximum $< 38.538\,T$ at $K = 124$), and Landau + off-resonance + substitution costs $< 0.003\,T$ (total $< 673.072\,T < 674\,T$), while $1 \le T \le e^{4900}$ stays below $666\,T$. The resulting strict weighted-tail envelope threshold drops to $H_{\mathrm{env}} = 2\pi\exp(8088\pi^2 - 1)$ ($\log(H_{\mathrm{env}}/(2\pi)) \in (79824.36, 79824.37)$), and the unweighted threshold $cm(T) > 674T$ drops to $2\pi\exp(2696\pi^2 + 1)$ ($\log(T/(2\pi)) \in (26609.45, 26609.46)$). Letting $K = \lfloor\alpha\log T\rfloor$ with $\alpha \uparrow 2/\|a\|_1$ under Baker–Wüstholz and Gelfond–Schneider gives $\limsup_{T\to\infty}|A_W(T) - c\,m(T)|/T \le \frac{19.934}{4\pi}\|a\|_1 < 2.353$ (a global $o(T)$ error remains `OPEN`).

**Three height ranges, intermediate lattice certificate, vertical Vaaler bracket, $175T$ global bound, and $< 0.543$ limsup (`PROVED / CERT / OPEN`, tracking `#3198`).** Splitting the height axis into three ranges and replacing the squared-Fejér bracket at large bandwidth by a vertical Vaaler bracket reduces the global bound nearly fourfold further: for $y = \log T \le 1000$, the explicit total-zero count and first-zero exclusion give error $< 144T$ ($< 143.825T$); for $1000 \le y \le 10^{33}$, integer lattice reduction at $Q = 10^{150}$ certifies $|\lambda_k| > 10^{-114}$ for all $0 < \|k\|_\infty \le 10^{35}$ (every exact Gram–Schmidt squared norm exceeds $387\times$ the forbidden bound), allowing $K = \lfloor y/30\rfloor$, matching radius $e^{-0.8y}$ (multiplicity $\mathfrak{m} = 1$), and the squared-Fejér bracket with error $< 170T$ ($< 168.507T$); for $y \ge 10^{33}$, taking $K = \lfloor y/205\rfloor \ge 10^{30}$ and radius $e^{-0.975y}$, smoothing $|\sin(2\pi v)|$ between $s^2/\sqrt{s^2+h^2}$ and $\sqrt{s^2+h^2}$ ($h = K^{-2/3}$), and applying vertical Vaaler corrections of degrees $K$ at the vertical seam and $\lfloor K/8\rfloor$ at the graph with directed complex-strip Fourier truncation bounds ($r = h/1000$, $|\Im b| \le 7.5r$) achieves one-sided mean error $< 4.6/K$ ($\|P_K^\pm - \chi\|_2^2 < 36/K$, $\|P_K^\pm\|_\infty < 5$) and total error $< 175T$ ($< 169.927T$). Both explicit Fourier ranges use the Landau constant $400$ on $1 < x \le T, \log T \ge 1000$ (with the C.1 $10^6$ bound for the asymptotic argument) and the $923{,}520$-mode non-resonance certificate for shells $r \le 3$. Under Baker–Wüstholz and Gelfond–Schneider, the vertical Vaaler bracket lowers the asymptotic bound to $\limsup_{T\to\infty}|A_W(T) - cm(T)|/T \le 4.6\|a\|_1/(4\pi) < 0.543$ ($< 0.542730$). The resulting Chapter 12 thresholds drop to $a = 700\pi^2$, $L_H \ge 1400\pi^2$ (one-sixth), $L_H \ge 2100\pi^2$ (one-third), $H_{\mathrm{env}} = 2\pi\exp(2100\pi^2 - 1)$ ($\log(H_{\mathrm{env}}/(2\pi)) \in (20725.16, 20725.17)$), and $T > 2\pi\exp(700\pi^2 + 1)$ ($\log(T/(2\pi)) \in (6909.72, 6909.73)$). A global $o(T)$ remainder remains `OPEN`.

**Two-lattice separation, single global Cauchy–Schwarz budget, $49T$ all-height bound, and $< 0.30$ directional Vaaler limsup (`PROVED / CERT / OPEN`, tracking `#3277`).** Replacing the high-bandwidth Vaaler step in the finite-height estimate by cube radius $K = \lfloor y \rfloor$ with matching radius $e^{-y/2}$ above $y = \log T = 360$ cuts the all-height constant more than threefold further: for $y \le 360$, the explicit total-zero count keeps the error below $49T$; for $y > 360$, two directed rational Gram–Schmidt lattice certificates ($D = 10^{20}, Q = 10^{88}$ with squared-length margin $> 350\times$, and $D = 10^{81}, Q = 10^{340}$ with margin $> 1.93\times 10^6\times$), the $923{,}520$-mode small-cube gap ($> 2.195\times 10^{-10}$), and an explicit Baker–Wüstholz bound (coefficient $< 1.380\times 10^{35}$, active for $y \ge 10^{80}$) keep prime-power matching multiplicity at most one across all heights. Applying Cauchy–Schwarz once to the entire Fejér correction alongside the explicit Landau and contour estimates yields a total normalized budget of $9.19 + 15 + 5 + 0.001 + 0.01 = 29.201 < 49$, establishing $|A_W(T) - cm(T)| \le 49T$ for every $T \ge 1$. For the asymptotic limit, projecting the smoothed vertical Vaaler brackets onto a Fourier slab aligned with the phase velocity vector $a$ lowers the bound to $\limsup_{T\to\infty}|A_W(T) - cm(T)|/T \le 0.288 < 0.30$ (independently $\le 0.28799957$). The resulting Chapter 12 thresholds drop to $a = 196\pi^2$, $L_H \ge 392\pi^2$ (one-sixth), $L_H \ge 588\pi^2$ (one-third), $H_{\mathrm{env}} = 2\pi\exp(588\pi^2 - 1)$, and $T > 2\pi\exp(196\pi^2 + 1)$. A global $o(T)$ remainder remains `OPEN`.

**All-height $12T$ bound and $<0.19334$ directional Vaaler limsup under RH (`PROVED / CERT / OPEN`, [proof & certificate supplement #3378](https://github.com/the-omega-institute/trureturing-books/issues/3378#issuecomment-7252135566)).** For $y=\log T\ge92$, cube radius $K=\lfloor y\rfloor$, and matching radius $e^{-0.55y}$, three directed rational LLL Gram–Schmidt certificates ($(D,Q)=(10^4,10^{23}),(10^{20},10^{88}),(10^{81},10^{340})$ with squared margins $>36.95$, $>350.37$, $>1.93\times10^6$) together with the Baker–Wüstholz bound ($<1.38\times10^{35}$, active for $y\ge10^{80}$) keep prime-power matching multiplicity at most one across all heights. A directed fixed-point interval product excludes matches across all $104{,}624$ active modes of radius $15$ (minimum integer gap $>5.95\times10^{-10}$). By binomial valuation iteration $\psi(t)\le\frac{23}{16}t$ ($t\ge128$) and partial summation from the $44$ prime powers through $128$, splitting at $8S$ (with direct elementary checks for $1\le S<16$) bounds the prime-power squared weight of any $S$ distinct matches by $1+\frac{27}{32}\log^2(8S)$.

A squared-Fejér bracket using $\sin(\pi t)\ge3t$ on $0\le t\le1/8$ and the three half-periods bounds the normalized mean, matched indicator, matched correction, Landau + unmatched error, and main-term substitution by $5.252+3.635+2.545+0.009+0.000001<11.45<12$ ($<11.64$ using the Section C.1 $10^4$ fallback Landau bound). For $1\le T\le e^{92}$, the explicit zero count gives error $<11.934T<12T$.

For the directional Vaaler projection, the unweighted sum of the two squared-sine derivative factors is maximized at $3\sqrt3/4$, bounding the three-base normalized graph slope by $\Omega=\sqrt{((3\sqrt3/4)a_2)^2+a_3^2}$. Projecting the separate smoothed seam and graph brackets onto the phase-frequency slab yields $\limsup_{T\to\infty}|A_W(T)-cm(T)|/T\le(2a_4+2\pi\Omega)/(8\pi)<0.19334$ ($\approx0.193339$), lowering the Chapter 12 tail thresholds to $a=48\pi^2$, $L_H\ge96\pi^2$, $L_H\ge144\pi^2$, $H_{\mathrm{env}}=2\pi\exp(144\pi^2-1)$, and $T>2\pi\exp(48\pi^2+1)$. A global $o(T)$ remainder remains `OPEN`.

**All-height and averaged-slope bounds under RH (PROVED / CERT / OPEN).** For $y=\log T\ge40$ use squared Fejér brackets of bandwidth $44$ on $40\le y<45$ and $K=2\lfloor5y/8\rfloor$ thereafter. Fourier damping controls the Landau error with either prefactor $400$ or $10^4$. In the radius-$63$ cube the directed sum of squared matched prime-power weights is below $0.014382$. The outer cube uses Cauchy–Schwarz and dyadic variation estimates. The explicit zero count and the first-zero exclusion cover the remaining heights. This gives $|A_W(T)-cm(T)|<4.98T$ for every $T\ge1$. [#3467](https://github.com/the-omega-institute/trureturing-books/issues/3467#issuecomment-7253195459)

A fixed smooth partition of unity in the three base coordinates permits a separate vertical Vaaler degree on each support. After phase-slab projection and refinement the graph cost uses $\int_{\mathbb T^3}|a\cdot\nabla F|$, giving the normalized upper limit at most $a_4/(4\pi)+\frac14\sqrt{3(a_1^2+a_2^2)/32+9a_3^2/128}<0.087$. The global $o(T)$ remainder remains OPEN. [#3467](https://github.com/the-omega-institute/trureturing-books/issues/3467#issuecomment-7253195459)

## C.3 Shrinking Windows for the Two Clocks {#sec-ou-appc-shrinking-windows}

**Hand derivation (ARGUED).** Let $D$ be a disc, square, or diamond in the normalized two-clock torus, obtained by scaling a fixed shape by $r$ and translating it. Put $L=\log T$ and $n=\lfloor\kappa L\rfloor$ for a sufficiently small fixed $\kappa>0$. For sufficiently small $r$ with $r\ge1/n$,

$$
\#\{0<\gamma\le T:\ b\gamma\bmod 1\in D\}
  = N(T)\mu(D)+O(Tr+TL^{-2}),
$$

where $b=(\theta_{724}-\theta_{244},\theta_{804}-\theta_{244})/(2\pi)$. The count includes multiplicities and the error is uniform in the window's position. As $\mu(D)\asymp r^2$, the relative error tends to zero whenever $r(T)\log T\to\infty$.

The width-$1/n$ boundary tube has area comparable to $r/n$. Convolve it with the slower-decaying kernel to obtain $0\le B\le1$ with mean $w_0\asymp r/n$. Smooth the indicator with the faster kernel and add or subtract a constant multiple of $B$ to form brackets $P^\pm$ of mean $\mu(D)+O(r/n)$. All three polynomials have a frequency box of radius $O(n)$ and are uniformly bounded on the real torus. Under an imaginary displacement $y$ in direction $b$, their second derivatives are bounded by $Cn^2e^{Cn|y|}B$, with $B$ evaluated at the real point. For the fast kernel, subtracting the indicator at the real point in the differentiated convolution restricts the displacements to those that can cross the boundary. The lower bound for $B$ uses the ball of radius $1/(2n)$ about a nearest boundary point, which lies within the tube. On the real line its first derivative also satisfies $|B'|\le CnB$. These constants are uniform in the scale and position of the window. [Boundary tube and bandlimited kernels](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7233283092)

**Landau sums at complex shifts.** Write $\lambda_k=2\pi k\cdot b$. Zero symmetry and conjugation reduce the sum to positive frequencies. For the nearest prime power $q\le L^A$, with $A$ any fixed constant, Baker's logarithmic-form estimate with algebraic coefficients gives $|\lambda_k-\log q|\ge\exp[-O_A((1+\log L)^C)]$. Use the two fixed purely imaginary clock logarithms and the real logarithm $\log q$, with coefficient $i$ on the latter. The form is nonzero because equality would identify the algebraic $e^{i\lambda_k}$ with $q^i$, which is transcendental by Gelfond–Schneider for $q>1$. Low prime powers therefore lie outside the $T^{-1/3}$ window around a matching frequency. For $q>L^A$ even a near match contributes at most $O_A(T\log L\,L^{-A/2})$ after normalization. There are $O(L^2)$ modes, so taking $A$ large suffices. Away from the near matches use $|J_T(v)|\le2/|v|$ and the existing power savings in the Landau error for small bandwidth. For $F=B,P^\pm$, the sum at complex shifts is consequently $N(T)\int F+O(TL^{-2})$. [Baker, *A sharpening of the bounds for linear forms in logarithms* (1972), p. 117](https://doi.org/10.4064/aa-21-1-117-129) · [Frequency and prime-power estimates in Chapter 12](ch12-shared-arithmetic-clock.md)

**The local weight in the mean square.** On each block $X\ge T^{3/4}$ put $\ell=\log X$, $W(t)=B(bt)$, and $F=\zeta M$, with the mollifier of Chapter 12 taken at length $X^{1/100}$. On a fixed interval $I$ within $[X/2,5X/2]$ the input to Green's identity is

$$
\int_I W(t)\,|F(\sigma+it)-1|^2\,dt
\ll Xw_0 e^{-c(\sigma-1/2)\ell},
\qquad 1/2+1/\ell\le\sigma\le2 .
$$

To retain $w_0$, first work up to $\sigma-1/2=C\log\ell/\ell$. In $|F-1|^2=|\zeta|^2|M|^2-2\Re(\zeta M)+1$, the zero Fourier mode of $W$ is $w_0$ times the ordinary mean square. The short mollifier cancels the first Dirichlet coefficients, and the sieve-weight bound and untwisted moment formula give $O(Xe^{-c_0(\sigma-1/2)\ell})$ for that ordinary mean square. For each nonzero mode, expand the quadratic term with both parts of the smoothed product approximate functional equation and truncate $mn$ at $X^{1+\eta}$ for small fixed $\eta>0$. The principal and dual amplitudes, including their $X$-scaled time derivatives, are both $O((mn)^{-1/2})$ on that range. The latter uses the factor $X^{1-2\sigma}$. After multiplying by $|M|^2$ and grouping reduced ratios $a/d$, the amplitudes and their scaled derivatives are bounded by $\ell^{O(1)}(ad)^{-1/2+\epsilon}$ for any fixed sufficiently small $\epsilon>0$ with $ad\le X^\rho$ for a fixed $\rho<2$. The linear term truncated at $10X$ and the constant use the same bound. Integration by parts at separated ratios and the algebraic logarithm bound at nearby small ratios give $O_D(X\ell^{-D})$ for each nonzero clock mode, for every fixed $D$. Since $|\widehat B(k)|\le w_0$ and there are $O(\ell^2)$ modes, their total is $O_D(Xw_0\ell^{-D})$ after increasing $D$. Pointwise truncation remainders retain $w_0$ via $\int_I W\ll Xw_0$, obtained by integrating the Fourier expansion using the clock frequency separation. [Untwisted estimate and product expansion](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7234629760) · [Local-weight nonzero modes](https://github.com/the-omega-institute/trureturing-books/issues/1733#issuecomment-7235395614)

For $\sigma-1/2>C\log\ell/\ell$, use $0\le W\le1$ and the ordinary bound. Choosing $c_0 C/2>2$ gives $e^{-c_0(\sigma-1/2)\ell/2}\ll \ell^{-2}\ll w_0$, since $r\ge1/n$ and $X\ge T^{3/4}$. In the near strip take $D>cC$ to absorb the power-saving error into the claimed exponential. This proves the local input over the full range.

**Weighted zero counts and real evaluation.** For $X\ge T^{3/4}$ and $u\ge2/L$, test Green's identity at $1/2+2u/3$. The line and area integrals are both $O(Xw_0e^{-cu\log X})$, and the test function at each counted zero is at least $u/3\ge2/(3L)$. Sum over the dyadic blocks. The zeros below $T^{3/4}$ contribute at most $O(T^{3/4}L)$. Since $w_0\gg L^{-2}$, choosing the decay constant $0<c_1<1/2$ absorbs this term and gives

$$
\sum_{0<\gamma\le T,\,\lvert\beta-1/2\rvert\ge u}
 B(b\gamma) \ll TLw_0e^{-c_1uL}\qquad(2/L\le u\le1/2).
$$

First-order terms cancel between symmetric zeros at each height. The inner strip contributes at most a quarter of the real-axis sum of $B$. Integrating $u^2e^{Cnu}$ against the outer tail and multiplying by $n^2$ gives $O(TLw_0)$. Apply this comparison to $B$ first to absorb the inner-strip error, then to the brackets $P^\pm$. The $O(N(T)r/n)$ error in their means and the error from the return to the real axis give the stated bound. [Weighted second moment and Green's identity](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7234629760) · [Dyadic height cutoff](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7234728563)

**Rotated ellipse windows (ARGUED).** Linearization at a simple blind point selects two principal axes whose directions depend on the layout. In radians let the closed ellipse $E$ have semiaxes $r/2\le s\le r\le r_0$ for a sufficiently small fixed $r_0$. Put $h=2\pi/n$ and take $s\ge C/L$ with $C$ fixed and large enough that $h\le s/2$. Mark the perimeter, of length at most $2\pi r$, at arclength intervals of at most $h/2$. Its $h$-neighborhood is covered by $O(r/h)$ balls of radius $2h$. Each ball is covered by a fixed number of balls of radius $h/2$. Through the center of each smaller ball draw the boundary of an auxiliary disc of radius $2h$. Its boundary tube of width $h$ contains the smaller ball. Projection to the torus preserves the cover. Convolving the indicator inequality with the same nonnegative slow kernel bounds the ellipse boundary weight pointwise by the sum of the disc boundary weights. Each disc weight has mean $O(h^2)$, so summing the weighted tail bounds above costs total mass $O((r/h)h^2)=O(rh)$.

Use the fast kernel on the fixed coordinate axes for every orientation. A displacement crossing the ellipse boundary must reach at least the distance to the nearest boundary point, and the ball of radius $h/2$ about that point lies in the tube. These two distance bounds give the same brackets and complex second-derivative estimate uniformly under rotation. Applying the modewise Landau estimate and the disc-weighted tail above, absorb the inner-strip error for the boundary weight first and then bracket the closed window. This gives

$$
\#\{0<\gamma\le T:2\pi b\gamma\bmod 2\pi\in E\}
=N(T)\frac{rs}{4\pi}+O(Tr).
$$

The phase is reduced modulo $2\pi$ in each coordinate. The count includes multiplicities and the implied constant is uniform in the center, orientation and admissible semiaxes. The bracket means cost $O(N(T)rh)$ and the return to the real axis costs $O(TLrh+TL^{-2})$. The resulting relative error is $O(1/(sL))$, which gives a bounded relative error at a fixed multiple $s=C/L$.

## C.4 Sharpness of the first-band rectangle bound {#sec-ou-appc-first-band-rectangle}

The rectangle, the mode tolerance $\delta$ and the constants $A$, $B$, $r_A$, $r_B$, and $R$ are defined in [Section 3.4.3](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-4-3).

To see sharpness, center the rectangle and average the measure over independent coordinate reflections. With $X=\cos(2\pi t_1)$ and $Y=\cos(2\pi t_2)$, the mode bounds reduce to the bounds on $\mathbb E X$, $\mathbb E Y$, and $\mathbb E(XY)$. Put $x=(1+X)/2$ and $y=(1+Y)/2$. The bilinear polynomial $xy-r_A(1-x)y-r_Bx(1-y)$ is at most $\mathbf 1_W$. On each rectangle outside $W$ this follows by checking the corners, and on the whole square the polynomial is at most one. In $X,Y$ coordinates its constant is $(1-R)/4$. When $R<1$, the three other coefficients are positive and sum to $(3+R)/4$, which gives the bound.

In cosine coordinates, put masses $1/(3+R)$, $(1+r_A)/(3+R)$, and $(1+r_B)/(3+R)$ at $(-1,-1)$, $(A,1)$, and $(1,B)$. Independent signs of the inverse cosine angles lift this law to the torus. These points avoid the open rectangle and the three moments equal $-e$, where $e=(1-R)/(3+R)$. If $e\ge0$ and $0\le\delta\le e$, mixing in mass $(e-\delta)/(1+e)$ at $(1,1)$ attains the bound. For $\delta\ge e\ge0$ the avoiding law suffices. If $e<0$, retain weight $1/(1-3e)$ on this law and put the rest on the uniform law over $(-1,-1),(-1,1),(1,-1)$. This makes all three moments zero. The lower bound applies to empirical measures of every sample size. Exact equality at a prescribed sample size also requires compatible atom weights.

### Equal-weight samples in the side-$2/3$ square {#sec-ou-appc-first-band-samples}

For the centered side-$2/3$ square at zero Fourier error, an equal-weight sample attains mass $1/12$ exactly when its size $N$ is divisible by twelve and repetitions are allowed. Equality in the bilinear bound forces every sample point into the torus preimages of $(1,1),(-1,-1),(-1/2,1),(1,-1/2)$ in cosine coordinates. These four cosine pairs give only six distinct points, so a distinct sample cannot attain $1/12$. The twelve-point extremizer uses one origin, three copies of $(1/2,1/2)$, and two copies of each of the four axis points with nonzero coordinate $\pm1/3$.

More generally, for $4\le N\le11$ the minimum number of hits is one if repetitions are allowed. It remains one for distinct samples through $N=10$ and becomes two at $N=11$. For one-hit constructions, write $G_{n,s}=\{(j/n,sj/n)\bmod 1:0\le j<n\}$. The grids $G_{4,2},G_{5,2},G_{6,2},G_{9,3}$ have exactly one hit and their eight sums vanish by geometric summation. In the following cases each listed cosine pair contributes all its distinct preimages on the torus. The repeated pair at $N=11$ is counted twice. The three cosine moments sum to zero in every row.

| $N$ | Cosine pairs |
|---:|:---|
| $7$ | $(1,1),(-1/2,1),(1,-3/4),(-1,-3/4)$ |
| $8$ | $(1,1),(-1,-1),(-2/3,1),(1/3,-1/2)$ |
| $10$ | $(1,1),(-1,-1),(1/2,-1/2),(-1/2,1/2)$ |
| $11$ | $(1,1),(-1,-1),(-1,-1),(-1/2,3/4),(3/4,-1/2)$ |

To see why a distinct eleven-point sample needs two hits, suppose there is just one. Let $a,b,c$ count points outside in only the first coordinate, only the second, and both. Thus $a+b+c=10$. The three polynomials $X+Y+2XY$, $X+2Y+2XY$, and $2X+Y+2XY$ all sum to zero. Their respective upper bounds on the hit region and the three exterior regions are $(4,-1/2,-1/2,0)$, $(5,1/2,-1,-1)$, and $(5,-1,1/2,-1)$ by the corner test. Consequently $a+b\le8$, $a\ge4$, and $b\ge4$. Equality in the first comparison forces both points counted by $c=2$ to be the unique torus point with $(X,Y)=(-1,-1)$. The disjoint union of $G_{6,2}$ and $G_{5,2}+(1/60,0)$ has eleven distinct points and two hits.

The eleven-point samples with one hit admit a complete classification. In angular coordinates let $A=2\pi/3$ and write $\mathcal O(s)$ for the four-point orbit of $(A,s)$ under $(x,y)\mapsto(-y,x)$. Besides the origin and two copies of $(\pi,\pi)$, the sample consists of $\mathcal O(m+d)$ and $\mathcal O(m-d)$, with multiplicity when the orbits coincide. Up to square symmetries the parameters are uniquely $0\le m\le\arccos(3/4)$ and $d=\arccos(3/(4\cos m))$. The sample has ten distinct locations until the upper endpoint, where the two orbits coincide and there are six distinct locations.

Equality in the first polynomial puts the other eight points on the four sides. The identity $\sum\sin x(\cos y+1/2)=0$ gives a sum of $5/2$ for $\cos y+1/2$ on each vertical side. Thus each side has exactly two points with free-coordinate cosine sum $3/2$. The same argument covers the horizontal sides. The axial sine equations and $\sum\sin x\sin y=0$ force the free-coordinate sine sums on the right, left, top, and bottom to be $r,-r,-r,r$. The nonzero sum of two unit complex numbers determines their unordered pair, so the four sides come from two quarter-turn orbits. For right-side angles $m\pm d$ the cosine condition is $2\cos m\cos d=3/2$. Each $\mathcal O(s)$ contributes $2\cos s-1$ to each axial Fourier sum and $-2\cos s$ to each diagonal sum. The three fixed entries complete the cancellation in all eight modes.

The equality family is quantitatively stable. For an eleven-point sample with exactly one hit, let $\delta$ be the largest modulus of its eight normalized Fourier coefficients. Let $D$ be its angular bottleneck distance to the equality family, matching with multiplicity. For sufficiently small $\delta$, two points lie near each side. Let $g$ be the largest half-gap between their free angles on any side. Then $D=O(\sqrt\delta/(g+\delta^{1/4}))$. The uniform exponent $1/4$ is sharp. For separated orbits the exponent improves to $1/2$, and its constant grows inversely with the orbit gap.

The polynomial deficit bounds squared displacements at the three fixed entries and normal displacements at the eight side entries. After projection to the sides, the four complex resultants differ by $O(\sqrt\delta)$. Projecting one resultant onto $3/2+i[-\sqrt7/2,\sqrt7/2]$ and recovering the half-gap from its cosine gives the bound. Near orbit collision, increasing the half-gap on two adjacent sides by $t$ and moving the origin and one corner entry cancels the first-order Fourier error. The residual Fourier error is $\Theta(t^4)$. Every exact sample has one common half-gap on all four sides, so $D\ge t/2$.
