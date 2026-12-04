# I.3 CM Prime Errors, Explicit Formulas, and Weil Positivity

[The Hecke frontier](appendix-b-hecke-frontier.md#sec-ou-appb-cubic-hecke) induces a nontrivial order-three class character of $K=\mathbb Q(\sqrt{-23})$ to the two-dimensional standard representation $\rho$ of $S_3$. Here we retain its power traces $b_\rho(p,m)$ on inertia invariants and express the same zero-control obstruction through prime errors, a smoothed explicit formula, and a Weil quadratic form. This continues [the compact proof's arithmetic interface](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge). All new analysis is manual (`ARGUED`); it does not extend the established Dirichlet GRH to these irreducible CM factors.

Put $\mathcal X_5=\{1,\nu,\chi_5,\bar\nu\}$, with $\nu(2)=i$. Twists always use primitive characters; in particular, $1$ has conductor $1$. The auxiliary set is $\mathcal R_X=\{X<r\le2X:r\text{ prime},\ r\equiv7\pmod{40}\}$. Write $\eta_r=\chi_{-r}$, $\rho_r=\rho\otimes\eta_r$, and $\Delta_r(x)=\sum_{p^m\le x,\ p^m\equiv1\ (\mathrm{mod}\ 5)}(b_\rho(p,m)-b_{\rho_r}(p,m))\log p$. The preceding finite-height zero selection has not controlled $\Delta_r$ for the same parameter at all scales.

## Quadratic Averages Retain the Fixed Arithmetic Term {#sec-ou-appb-cm-quadratic-averages}

The following is a manual derivation (`ARGUED`). For $x,X\ge2$ and $r\in\mathcal R_X$, group all unramified odd powers by their underlying prime, putting

$$
\begin{aligned}
c_p(x)&=(\log p)\sum_{\substack{m\ge1\text{ odd}\\p^m\le x}}b_\rho(p,m)
                    \qquad(p\equiv1\pmod5),\\
U(x)&=\sum_{\substack{p\le x\\p\equiv1\ (\mathrm{mod}\ 5)}}c_p(x),\\
T_r(x)&=\sum_{\substack{p\le x\\p\equiv1\ (\mathrm{mod}\ 5)}}c_p(x)\eta_r(p),\\
C_r(x)&=(\log r)\sum_{\substack{j\ge1\\r^{4j}\le x}}b_\rho(r,4j),\\
\Delta_r(x)&=U(x)-T_r(x)+C_r(x).
\end{aligned}
$$

The last line is exact. For $p\nmid5\cdot23r$, the quadratic mask vanishes on even powers. An odd $m$ is invertible on the unit group modulo $5$, so $p^m\equiv1$ requires exactly $p\equiv1$, and $\eta_r(p)^m=\eta_r(p)$. All powers of $5$ are excluded. At $23$, the selected exponents are $4j$; the unramified quadratic twist equals $1$ on these powers, so the two inertia-invariant lines contribute equally. At $r$, the twisted representation has no inertia invariants, while $r\equiv2\pmod5$, leaving exactly $C_r$ from the original representation. The unramified even-power cancellation cannot be applied here. Since $|b_\rho|\le2$,

$$
|C_r(x)|\le\tfrac12\log x,\qquad
C_r(x)=0\quad\text{if }x<X^4.
$$

Set $c_p(x)=0$ at all other primes. The coefficients are independent of $r$ and supported on odd primes. Using $|c_p(x)|\le2\log x$ and the Chebyshev bounds $\pi(x)\ll x/\log x$ and $\sum_{p^m\le x}\log p\ll x$ gives

$$
\sum_p|c_p(x)|^2\ll x\log x,\qquad
\sum_p|c_p(x)|\ll x.
$$

Thus Heath–Brown's [real-character large sieve, Theorem 1, p. 237](https://doi.org/10.4064/aa-72-3-235-275) gives directly, for every fixed $\varepsilon>0$,

$$
\begin{aligned}
\sum_{r\in\mathcal R_X}|\Delta_r(x)-U(x)-C_r(x)|^2
 &=\sum_{r\in\mathcal R_X}|T_r(x)|^2\\
 &\ll_\varepsilon(X+x)(Xx)^\varepsilon x\log x.
\end{aligned}
$$

There is no restriction $x<X^2$ here: the sieved indices are already squarefree primes, so no character value must be extracted from the square part of a general integer. The outer sum can still be enlarged to all odd squarefree integers up to $2X$. This is a second moment about $U+C_r$, rather than about zero.

The mean also retains $U$. Only this next step uses [the frozen Dirichlet GRH theorem in Chapter 3](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh). For each supported $p$, quadratic reciprocity gives $\eta_r(p)=(-1)^{(p-1)/2}(r/p)$. Character orthogonality modulo $40$ expresses its prime sum through Dirichlet characters of conductor dividing $40p$. All are nonprincipal because $p\nmid40$. Substituting the critical-line zero locations into the standard truncated explicit formula gives $\sum_{n\le t}\Lambda(n)\chi(n)\ll\sqrt t\log^2(40pt)$. Removing higher prime powers and partially summing against $1/\log r$ on $X<r\le2X$ gives a prime sum $\ll\sqrt X\log^2(40pX)/\log X$. Divide by $\#\mathcal R_X\sim X/(16\log X)$ and use the absolute coefficient sum above to obtain, uniformly for sufficiently large $X$,

$$
\begin{aligned}
\frac1{\#\mathcal R_X}\sum_{r\in\mathcal R_X}\eta_r(p)
 &\ll X^{-1/2}\log^2(40pX),\\
\frac1{\#\mathcal R_X}\sum_{r\in\mathcal R_X}\Delta_r(x)
 &=U(x)+\frac1{\#\mathcal R_X}\sum_{r\in\mathcal R_X}C_r(x)
   +O\!\left(\frac{x}{\sqrt X}\log^2(40xX)\right).
\end{aligned}
$$

To test the intersection with zero avoidance, fix $A\ge1$ and $\nu>0$, and set $X=x^A$. Then $C_r(x)=0$. The second moment and Markov's inequality give

$$
\frac{\#\{r\in\mathcal R_X:|T_r(x)|>x^{1/2+\nu}\}}
     {\#\mathcal R_X}
\ll_{A,\varepsilon}
x^{(A+1)\varepsilon-2\nu}(\log x)^2=o(1)
\quad\left(0<\varepsilon<\frac{2\nu}{A+1}\right).
$$

The proportion of parameters with bad zeros at fixed $\sigma>1/2,T$ also tends to zero. Hence every sufficiently large scale has an $r$ with no bad zero and with $\Delta_r(x)=U(x)+O(x^{1/2+\nu})$. This controls the discrepancy only at that scale, and the selected $r$ may depend on $x$. The sieve's arbitrarily small power loss also cannot simply be replaced by a fixed logarithmic loss.

The remaining $U$ is precisely the arithmetic part of the new zero problem. Write the full untwisted progression sum as

$$
\begin{aligned}
\Psi_{\rho,5}(x)&=\sum_{\substack{p^m\le x,\ m\ge1\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
                         b_\rho(p,m)\log p,\\
\Psi_{\rho,5}(x)-U(x)
 &=\sum_{\substack{p^m\le x,\ m\ge2\text{ even}\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
                         b_\rho(p,m)\log p
 =O(\sqrt{x}\log x).
\end{aligned}
$$

The final absolute bound follows by counting powers for each $p\le\sqrt x$ and retains the powers of $23$. If one first proves $U(x)=O(\sqrt{x}\log^2x)$ for all sufficiently large $x$, partial summation already makes $\mathcal P_{\rho,5}(s)$ holomorphic on $\operatorname{Re}s>1/2$. Its earlier residue is $-\frac14\sum_\lambda m_\lambda(s_0)$, with every multiplicity having the same sign. Thus this input itself excludes right-half-strip zeros of all four untwisted factors, including $L(s,\rho)$. Quadratic averaging has not established this input. To contradict a pole of the difference, one still needs an error bound as $x\to\infty$ for the same selected $r$; selecting anew at each scale and the Dirichlet GRH theorem do not supply it. [@thm-ou-appb-twist-polar-bridge] supplies selection for the Dirichlet family, while this dihedral extension still lacks the arithmetic control. A smoothed explicit formula makes this remaining arithmetic input precise.

## A Smoothed Explicit Formula for the Fixed Arithmetic Term {#sec-ou-appb-cm-smoothed-formula}
The obstruction above can be read directly from zeros. The following remains a manual derivation (`ARGUED`). Fix a real-valued $w\in C_c^\infty((1,2))$, let $x\ge2$, and define

$$
\begin{aligned}
W(s)&=\int_0^\infty w(u)u^{s-1}\,du,\\
\Psi_w(x)&=\sum_{\substack{p,\ m\ge1\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
 b_\rho(p,m)\log p\,w(p^m/x),\\
E_{5,w}(x)&=\frac{\log5}{2}\sum_{j\ge1}w(5^{2j}/x),\\
E_{23,w}(x)&=\log23\sum_{j\ge1}w(23^{4j}/x).
\end{aligned}
$$

$W$ is entire and decays faster than any power of the imaginary part in each bounded vertical strip. The removed local term $E_{5,w}$ corresponds to $C_5/4$. Only trivial $\lambda$ retains a factor at $5$, with trace $2$ on even powers. Averaging the four primitive factors at $23$ retains precisely $4\mid m$, and the resulting $E_{23,w}$ is already included in $\Psi_w$. Since the weight is supported in $(1,2)$, each local sum has at most one term and is $O_w(1)$. Inserting the same weight $w(p^m/x)$ into $U$ changes $\Psi_w$ only by the even-power contribution already bounded by $O_w(\sqrt{x}\log x)$.

At sufficiently large log scales, the two local sums have periods $P=2\log 5$ and $Q=4\log 23$. For a scale reading $A(x)$, set $a=1/4$, take a signed average of the normalized delayed readings $(xe^d)^{-a}A(xe^d)$, and multiply the result by $x^a$. For a delay measure $\mu$, this operation multiplies the scale Mellin reading by $\Phi(s-a)$, where $\Phi(r)=\int e^{rd}\,d\mu(d)$. Write $\delta_y$ for a point mass at $y$ and $\ast$ for convolution. Use

$$
\begin{aligned}
C_L&=\cosh(aL),&
K_L&=\frac{\delta_{-L}+\delta_L-2C_L\delta_0}{2(1+C_L)},\\
h_P(d)&=\frac{\sinh(a(P-|d|))}{a}\mathbf1_{\{|d|\le P\}},&
\nu&=\frac{h_P(d)\,dd}{2(1+C_P)}\ast K_Q.
\end{aligned}
$$

The measure $K_P\ast K_Q$ uses nine point readings and has total variation $1$. Since $Q>2P$, the three translated densities in $\nu$ have disjoint interiors, giving total variation $\tau=(C_P-1)/(a^2(1+C_P))$. Thus $\mu=(K_P\ast K_Q+\delta\nu)/(1+\tau\delta)$ also has total variation $1$ for $\delta\ge0$. The atomic multiplier is $B(r)=\prod_{L=P,Q}(\cosh(Lr)-C_L)/(1+C_L)$. The derivative jumps of $h_P$ give the density multiplier $B(r)/(r^2-a^2)$. The double zeros of $B$ at $r=\pm a$ leave a zero after division, so both parts cancel every Fourier mode of each period.

Set $b=\gamma/40$, using as calibration input the ordinate $\gamma$ of a classical $\zeta$ zero in $(14.1347251417346,14.1347251417348)$. On $b\le\operatorname{Re}r\le 2b$, $|\operatorname{Im}r|\le85b$, the minimum modulus of the nine-point multiplier lies in $(0.39367617,0.39367618)$. Adding the continuous component with $\delta=0.00044824485$ raises the minimum to $(0.39609105,0.39609107)$ with all delays still in $[-(P+Q),P+Q]$. Total variation stays at $1$, so a uniform error bound for the normalized inputs also bounds the error in their average. [Derivation and numerical verification of the delay filter](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264702189)

Use the fixed functions $L_\lambda=L(s,\rho\otimes\lambda)$ and their negative logarithmic derivatives $D_\lambda=-L'_\lambda/L_\lambda$ from [the preceding section](appendix-b-hecke-frontier.md). Their completion retains the full Gamma factor: $\Lambda_\lambda(s)=Q_\lambda^{s/2}\Gamma_{\mathbb C}(s)L_\lambda(s)$, where $Q_\lambda=23\cdot5^{2\mathbf1_{\lambda\ne1}}$. For these nontrivial primitive finite-order Hecke functions, classical continuation, the functional equation, and nonvanishing on $\operatorname{Re}s=1$ make $\Lambda_\lambda$ entire and nonzero at $0$. Thus each $L_\lambda$ has exactly a simple zero at $0$; the next pole of $\Gamma_{\mathbb C}$ is at $-1$. Mellin inversion and absolute convergence give

$$
\Psi_w(x)+E_{5,w}(x)
 =\frac1{8\pi i}\sum_{\lambda\in\mathcal X_5}
   \int_{(2)}D_\lambda(s)W(s)x^s\,ds.
$$

Here $\int_{(a)}$ runs upward from $a-i\infty$. Let $\mathcal Z_\lambda$ be the distinct zeros of $L_\lambda$ in the open critical strip, retaining multiplicity $m_\lambda(\varrho)$. Shift only the four $D_\lambda$ integrals, keeping $E_{5,w}$ explicit, to obtain

$$
\begin{aligned}
\Psi_w(x)&=-\frac14\sum_{\lambda\in\mathcal X_5}
 \sum_{\varrho\in\mathcal Z_\lambda}
 m_\lambda(\varrho)W(\varrho)x^\varrho
 -W(0)-E_{5,w}(x)+R_w(x),\\
R_w(x)&=\frac1{8\pi i}\sum_{\lambda\in\mathcal X_5}
 \int_{(-1/2)}D_\lambda(s)W(s)x^s\,ds
 =O_w(x^{-1/2}).
\end{aligned}
$$

Each zero has residue $-m_\lambda$; the four simple zeros at $0$ contribute $-W(0)$, and there is no pole main term from $s=1$. On the left line, the functional equation, Stirling's estimate, and the absolutely convergent logarithmic derivative at $\operatorname{Re}(1-s)=3/2$ give $D_\lambda(-1/2+it)\ll\log(2+|t|)$, proving the remainder bound. The classical zero count $O(H\log(H+2))$ and decay of $W$ give an absolutely convergent zero sum. The local bound of $O(\log(H+2))$ zeros in a unit height window allows truncation heights at distance $\gg1/\log(H+2)$ from all four zero sets; logarithmic derivatives there grow at most as a fixed power of the logarithm, so the horizontal integrals tend to zero. This also explains why shifting the contour of $\mathcal P_{\rho,5}$ directly after deleting local factors would require extra bookkeeping: $C_5$ has poles on the imaginary axis.

The missing arithmetic input now has a precise test-function target: **for each fixed** $w\in C_c^\infty((1,2))$, prove independently that

$$
|\Psi_w(x)|\ll_w\sqrt{x}\log^2(2x)\qquad(x\ge2).
$$

If this bound holds, the Mellin transform in the scale variable gives

$$
\int_0^\infty\Psi_w(x)x^{-s-1}\,dx
 =W(s)\mathcal P_{\rho,5}(s)\qquad(\operatorname{Re}s>1),
$$

and its left side is holomorphic on $\operatorname{Re}s>1/2$; the sum vanishes at small scales. For any hypothetical right-half-strip zero $s_0$, a sufficiently narrow nonnegative smooth bump inside $(1,2)$ makes $W(s_0)\ne0$. The same-sign multiplicity residue found above then survives the weight, contradicting holomorphy. Controlling just one weight that might satisfy $W(s_0)=0$, or only one selected scale with a weight changing with $x$, does not complete this step. Quadratic averaging and the Dirichlet GRH theorem have not supplied the required arithmetic bound for fixed weights at all scales; this is the zero-control input still needed for the four irreducible CM factors.

**A prime-sum example at discriminant $-87$ (manual derivation).** A smoothed transform can also turn known poles into lower bounds for oscillation. For the splitting field of $T^3-T^2+2T+1$, let $b(p)$ be the standard Frobenius trace at an unramified prime $p$. Apply the first Riesz weight and remove the square and cube main terms to obtain

$$
E(X)=\sum_{p\nmid87} b(p)\log p\,(1-p/X)_+ + \frac23X^{1/2}+\frac34X^{1/3}.
$$

The example uses classical RH [@thm-ou-ch03-imported-rh], Artin–Hecke factorization, and finite certificates for the first pole used. Set $s_k=1/4+ik\gamma/2$ and $d_k=s_k(s_k+1)$, where $\gamma\in(14.1347251417346,14.1347251417348)$ is the ordinate of a simple zeta zero. The square term gives residue $1/2$ at $s_1$ in the prime Dirichlet series. At $s_2$ only the terms with scales $1,2,3$ in Möbius inversion can have poles, so the residue lies in $\frac16\mathbb Z$ even when the other $L$-function zeros have arbitrary multiplicities.

After subtracting the square and cube contributions, the Mellin transform of $E$ is regular at every real point of $[1/4,\infty)$, including the endpoint. The conductor-$87$ sign and standard Artin factors are nonzero on the required real intervals, as follows from character partial sums and a positive theta Mellin integral, respectively. If $\epsilon E(X)\le AX^{1/4}$ eventually for $\epsilon=\pm1$, Landau’s theorem gives convergence of the Mellin transform of the nonnegative difference $AX^{1/4}-\epsilon E(X)$ on $\operatorname{Re}s>1/4$. Weight the difference by $hX^{-1/4-h-1}\,dX$ on that tail and map it to the circle by $\exp(-i\gamma\log X/2)$. As $h\downarrow0$ the first three moments tend to $A$, $z_1=-\epsilon/(2d_1)$, and $z_2=j/(6d_2)$ for an integer $j$. Integrating squared moduli of polynomials of degree at most two makes the moment matrix positive semidefinite. Eliminating its middle diagonal entry $A>0$ gives

$$
A^2\ge |z_1|^2,\qquad |A z_2-z_1^2|\le A^2-|z_1|^2.
$$

At $A=0.01127580$, the condition $|z_2|\le A$ allows only $|j|\le13$, and all 27 candidates fail the disk inequality. There are therefore arbitrarily large scales with $E(X)/X^{1/4}>0.01127580$ and arbitrarily large scales with $E(X)/X^{1/4}<-0.01127580$. This improves the bound $1/(2|d_1|)$ from $s_1$ alone by more than $14\%$. At $A=0.01127582$, only $j=-10$ passes the matrix test. [Derivation and interval verification](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263763672)

### Zero-ordinate mean squares and the prime-2 window at fixed arclength {#sec-ou-appb-fixed-arc-prime-background}

Can the spectral readings distinguish two preparations when both interpretations also share the same unsigned arc budget? Use the classical Riemann $\zeta$ function. By [@thm-ou-ch03-imported-rh], each nontrivial zero has the form $\rho=1/2+i\gamma$. The sums below run over $\gamma>0$, counting zeros with multiplicity. Use the [two-sided Gaussian prime clock](ch03-s04-s04-prime-frequency-clock-filters.md). In common constant-speed units set the total duration to $S=1/32$ and the bandwidth to $R=192$. The leg durations are $(S-d)/2,(S+d)/2$ with $d=k/(2R)$. In the unbiased sign preparation, the direct mean cosine minus the broken-route mean is $-(1-c)\sin((S-d)\gamma/2)\sin((S+d)\gamma/2)$, where $c$ is the correlation of the two signs. At setting $j$ weight each actual positive ordinate by $e^{-\gamma^2/(2jR^2)}$ and denote the normalized mean of $\cos(t\gamma)$ by $C_j(t)$. The weighted mean-square difference of the two readings is $(1-c)^2F_j$, where

$$
8F_j=2+C_j(2d)+C_j(2S)-2C_j(S-d)-2C_j(S+d).
$$

The explicit formula recovers these four window readings from the arithmetic side. At each center subtract the pole and gamma terms from the Gaussian prime-power reading, then normalize by the same corrected reading at the origin.

Use $k=2,c=0$ in the first preparation. For each candidate $k$ in the second preparation, choose $c$ to satisfy $(1-c)^2F_1(k)=F_1(2)$ and match the first mean square. The difference at the second setting has opposite signs at $k=0.50525$ and $0.50528$. Some preparation between those endpoints therefore agrees exactly at the first two settings, while the third readings differ by more than $0.01134$. On the arithmetic side all the centers lie in $[0,1/16]$, at distance at least $m=\log2-1/16$ from the nearest prime-power address. With Gaussian variance $v=1/(jR^2)$ the raw prime-power contribution is at most $8e^{-m^2/(2v)}/\sqrt{2\pi v}<10^{-3100}$. In this short-arc example the pole and gamma terms are essential to interpreting the measurable difference on the zero side. [Common-budget interval certificate, the five centers and error propagation](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7284336141)

Centering the same instrument at $\log2$ gives a direct reading of the prime 2. Let $\nu$ be the difference between the direct and broken increment laws, and let $\check\nu$ be its reflection. Use independent samples for each of the direct–direct, direct–broken, broken–direct and broken–broken pairings. Combining their smoothed readings with signs $+,-,-,+$ gives $P_v*\nu*\check\nu$. Normalize by the Gaussian peak height $(\log2)/\sqrt{4\pi v}$ of the prime 2. At the first bandwidth alone the two preparations that agreed at the first two zero settings now differ by more than $0.0120$. The next positive address is $\log3$. Across the entire displacement range, all the other prime powers and negative images together contribute a normalized error below $10^{-930}$ after factoring out $(1-c)^2$. This prime window still distinguishes the preparations with absolute errors of $0.006$ on each final reading. [Centered-window replay using interval multiplication](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7293657775)

#### How finely can a finite list of zero ordinates resolve a short-arc split? {#sec-ou-appb-parity-split-finite-ordinates}

To test how finely a finite set of spectral readings can resolve the duration shared by two orthogonal legs, compare the following even and odd preparations. Take $0<L<S\le1/32$ and leg durations $(S+d)/2,(S-d)/2$. Use the same native right gate to transport $i$ to $k$. Make an unbiased first spin measurement along $i$ and measure again along $j$. The signs disagree with probability $\beta=1/2$. Equal signs give a broken-route increment of $\pm S$, opposite signs give $\pm d$, and either sign is equally likely. Put $h=L/m$. For $k=0,\ldots,m$, one preparation takes $d=kh$ only at even $k$ and the other only at odd $k$, each with weights $\binom mk/2^{m-1}$ on its support.

The broken-route increment laws have total variation distance $\beta$ and first Wasserstein distance exactly $\beta L/m$. The latter is the least mean displacement needed to transport one law to the other. On grid interval $r$ the two cumulative probabilities for $d$ differ by $(-1)^r\binom{m-1}r/2^{m-1}$, whose absolute value integrates over the grid to $h$. Moving mass symmetrically on the positive and negative sides and leaving the common outer endpoints in place attains the stated distance. Conversely, taking absolute values can only shorten the transport cost. At every actual zero ordinate with $|\gamma|\le T$, the absolute difference of the cosine expectations is at most $2\beta(TL/(2m))^m$, by cancellation in the binomial $(1-e^{i\gamma h})^m$ throughout the band.

How much of the difference survives across a whole interval of smoothed readings near the prime two? Take $S=1/32,\ L=1/64,\ T=128,\ m=16$ and read the broken route with the symmetric prime-power heat trace at variance $192^{-2}$. On $[\log2-1/16,\log2+1/16]$ the expected traces differ by less than $2.54\cdot10^{-8}$ in units of the prime-two peak height. Over the whole frequency band the cosine difference is below $5.43\cdot10^{-20}$, while the transport distance of the increment laws is $1/2048$. The trace difference averages two normalized finite differences of order $m$. Cauchy's derivative estimate for the Gaussian-smoothed prime-power measure bounds the error on the interval by $\exp[-m\log(m)/2+O(m)]$. Thus no fixed positive power of the reading error uniformly controls transport distance over all hidden splits. [Positive-duration preparations, all-prime-power estimates and rational replay](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7285283272)

The way the instrument tunes its frequency also determines how far the uncertainty can shrink. If any real frequency in a fixed band is accessible, let $\epsilon$ bound the largest difference of the cosine readings and put $A=\log(1/\epsilon)$. At fixed support and bandwidth the largest transport distance compatible with that precision is of order $(\log A)/A$. The upper bound follows by approximating the Lipschitz test functions for transport distance with a grid of frequencies inside the band. If the instrument also reads a fixed bounded prime window, let $\epsilon$ bound both the bandwise cosine difference and the maximum heat-trace difference in that window in units of the prime-two peak height. The parity preparations still attain a lower bound of the same order. Exact agreement on an open prime window instead gives identical increment laws by [full-curve identification](ch03-s04-s04-prime-frequency-clock-filters.md).

If the instrument reads only the 42 positive zero ordinates below height 128, two preparations can agree exactly at every one of them. Take $h=1/2752$. For each ordinate $\gamma$, draw an independent variable with values $0,1,2$ in the proportions $1:2\cos(h\gamma):1$. Add two fair bits taking values $0,1$ and denote the sum by $K$. Condition one preparation on even $K$ and the other on odd $K$, setting $d=h|K-43|$. Holding all other draws fixed, the last bit selects the parity and shifts the inner endpoint by exactly one grid cell. At each specified ordinate the characteristic-function difference contains the vanishing factor $1-2\cos(h\gamma)e^{ih\gamma}+e^{2ih\gamma}$. With the same native gate and total duration, the broken-route laws still have transport distance $1/5504$. The two orthogonal preparations are exactly equivalent for these specified readings. [Bounds for continuous tuning and interval replay at 42 zeros](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7285408925)

The same class of preparations also admits a uniform upper bound. Let $D$ be the largest transport distance between two broken-route laws that agree at each of the 42 ordinates. As an entire function of squared frequency, the difference of their cosine transforms vanishes at zero and at 42 further nodes. Factoring out these 43 zeros bounds the differences of even moments of the inner endpoint laws by estimates on circles. Approximating the Lipschitz test functions for transport distance by cosine polynomials then gives $D\le0.00036095779$. [Transport upper bound for the 42 ordinates](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7286529445) A choice of 44 unequally spaced inner endpoints gives a stronger lower bound. On these nodes take a signed measure whose total mass and all 42 cosine moments vanish. Interval arithmetic certifies alternating signs. Normalizing the positive and negative parts gives $D>0.000255841182$, bringing the ratio of the bounds below $1.411$. The 43rd ordinate distinguishes this pair, with a difference of about $5.61\times10^{-145}$ in the cosine reading. [Nonuniform nodes and interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7287415752) For $N$ distinct positive ordinates retained up to $T$ with $LT\le N/4$, the largest possible transport ambiguity at fixed $\beta,L$ is of order $\beta L/N$ as $N$ grows. [Finite-list width bound and interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7285609116)

Returning to the four fixed twists, replacing the test weight by a convolution square expresses the same zero-control obstruction as the following quadratic positivity target.

## Weil Quadratic Tests for the Four Fixed Twists {#sec-ou-appb-cm-weil-tests}

A Weil test turns critical-line localization into nonnegativity for every test function; the explicit formula itself does not prove that nonnegativity. The following is a manual derivation for this example (`ARGUED`); see Lagarias, [*Li coefficients for automorphic L-functions*, Section 3](https://arxiv.org/abs/math/0404394), for the general spectral pairing. Take any complex-valued $f\in C_c^\infty(\mathbb R)$, without assuming evenness, and put

$$
\begin{aligned}
\widetilde f(u)&=\overline{f(-u)},\qquad C=f*\widetilde f,\\
F(s)&=\int_{\mathbb R}f(u)e^{(s-1/2)u}\,du,\\
H(s)&=\int_{\mathbb R}C(u)e^{(s-1/2)u}\,du
     =F(s)\overline{F(1-\bar s)},\\
C(0)&=\|f\|_2^2,\qquad C(-u)=\overline{C(u)},\\
\widehat f(t)&=F(1/2+it),\qquad H(1/2+it)=|\widehat f(t)|^2.
\end{aligned}
$$

Convolution uses $du$; the Fourier transform has positive exponent, so Plancherel has factor $1/(2\pi)$. Retain the primitive completion $\Lambda_\lambda(s)=Q_\lambda^{s/2}\Gamma_{\mathbb C}(s)L_\lambda(s)$ and write $\psi_\Gamma=\Gamma'/\Gamma$, distinguishing it from the class character $\psi$. Each twist still has one even and one odd archimedean component, so its Gamma factor is unchanged. Define

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)&=\frac14\sum_{\lambda\in\mathcal X_5}
 \sum_{\varrho\in\mathcal Z_\lambda}
 m_\lambda(\varrho)F(\varrho)\overline{F(1-\bar\varrho)},\\
\mathcal A(f)&=\left(\log23+\frac32\log5-2\log(2\pi)\right)\|f\|_2^2
 +\frac1\pi\int_{\mathbb R}|\widehat f(t)|^2
             \operatorname{Re}\psi_\Gamma(1/2+it)\,dt,\\
\mathcal P_5(C)&=\sum_{\substack{p,\ m\ge1\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
 \frac{b_\rho(p,m)\log p}{p^{m/2}}
 \bigl(C(m\log p)+C(-m\log p)\bigr),\\
\mathcal E_5(C)&=\frac{\log5}{2}\sum_{j\ge1}5^{-j}
 \bigl(C(2j\log5)+C(-2j\log5)\bigr).
\end{aligned}
$$

The zero sum converges absolutely: $F$ decays rapidly in vertical directions throughout the closed critical strip, and the zero count is $O(T\log(T+2))$. Compact support makes both prime-power sums finite. The full identity is

$$
\mathcal W_{\rho,5}(f)=\mathcal A(f)-\mathcal P_5(C)-\mathcal E_5(C).
$$

The proof makes each normalization explicit. The completions satisfy $\Lambda_\lambda(s)=\varepsilon_\lambda\Lambda_{\bar\lambda}(1-s)$, with $|\varepsilon_\lambda|=1$. Shift $\Lambda'_\lambda H/\Lambda_\lambda$ from $\operatorname{Re}s=c>1$ to $1-c$, and return the left line to the right using the functional equation. This gives

$$
\mathcal W_{\rho,5}(f)=\frac1{8\pi i}\sum_{\lambda\in\mathcal X_5}
 \int_{(c)}\left(
 \frac{\Lambda'_\lambda(s)}{\Lambda_\lambda(s)}H(s)
 +\frac{\Lambda'_{\bar\lambda}(s)}{\Lambda_{\bar\lambda}(s)}H(1-s)
 \right)\,ds.
$$

Choose truncation heights avoiding all zeros as above; rapid decay removes the horizontal edges. Expand $\Lambda'/\Lambda=\tfrac12\log Q_\lambda-\log(2\pi)+\psi_\Gamma+L'_\lambda/L_\lambda$ and integrate termwise. The conductor average is $\frac14\sum_\lambda\log Q_\lambda=\log23+\frac32\log5$. Move the Gamma integrals to the central line and substitute $t\mapsto-t$ in the second term, giving the real part and $1/\pi$ in $\mathcal A$. Bilateral Laplace inversion in the Euler terms gives $p^{-m/2}C(\pm m\log p)$. The dual character $\bar\lambda$ must remain; averaging over all four characters gives the same real projection coefficient on both sides.

At $p\ne5$, character orthogonality gives $\mathbf1_{p^m\equiv1\ (\mathrm{mod}\ 5)}b_\rho(p,m)$. At $5$, only the trivial primitive twist has a local factor, and $b_\rho(5,m)=1+(-1)^m$, so the average coefficient is $1/2$ on even powers, giving the separate $\mathcal E_5$. At $23$, use the one-dimensional inertia-invariant line, with $b_\rho(23,m)=1$. Its contribution, already included in $\mathcal P_5$, is

$$
\mathcal E_{23}(C)=\log23\sum_{j\ge1}23^{-2j}
 \bigl(C(4j\log23)+C(-4j\log23)\bigr).
$$

The term $\mathcal E_{23}$ is already counted in $\mathcal P_5$. The trivial zeros of $L_\lambda$ at $0,-1,\ldots$ cancel the Gamma poles, leaving entire completions. The term $-W(0)$ belongs to the preceding uncompleted formula. The constant root numbers have zero logarithmic derivative.

**A six-packet example for a single quartic twist (`ARGUED`).** Put $d=\log2$ and translate one real smooth unit $L^2$ packet by $0,d,\ldots,5d$. Take the packet's supporting interval to have length less than $\log(65/64)$. Use the amplitude vectors

$$
\frac{(4,i,-4,4i,-1,-4i)}{\sqrt{66}},\qquad
\frac{(2,-i,1,2i,1,i)}{\sqrt{12}}.
$$

Each probe fits in an interval of length $\log33$. The packet width allows overlap at prime-power delays only at $d,2d,\ldots,5d$, so in particular $C(\log27)=0$. At delay $kd$ the autocorrelation is $C(kd)=\sum_{j=0}^{5-k}a_{j+k}\bar a_j$. Both amplitude vectors give $C(d)=0$ and $C(3d)=i/2$. They give $C(5d)=-8i/33$ and $i/6$, respectively. For unit $L^2$ probes with this support length, equivalently $C(0)=1$, keeping the cube reading fixed and the autocorrelation zero at every prime delay caps the imaginary part of $C(5d)$ at $1/6$. The sign-reversed fifth-power reading of the first probe, $+8i/33$, is therefore unattainable under those constraints. [Derivation of the sharp bound and packet calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266142665)

The zero sum $\mathcal W_\nu$ of a single primitive twist $L_\nu$ retains the imaginary coefficients that cancel in the four-character average. For these two probes, only $8$ and $32$ contribute to the conjugation difference $\mathcal W_\nu(f)-\mathcal W_\nu(\bar f)$, which equals $-232/33$ and $-26/3$, respectively, in units of $\log2/\sqrt{32}$. By the critical-line theorem, the corresponding difference for $\zeta$ is zero because conjugate zeros on the critical line have equal multiplicities. [@thm-ou-ch03-imported-rh]

**Real-part error at the prime square (`MODEL / ARGUED`).** At $p=2$, take two model unitary local factors, each with three eigenvalues $-i$ and $\pm\sqrt{1-u^2/4}+iu/2$, whose product is $i$. Write $R_k,I_k$ for the real and imaginary parts of $(\log2)2^{-k/2}\Tr(U^k)$ and set $D_k=|\Delta I_k|$, where $\Delta$ takes the difference between the two factors. Put $y=(\sqrt{13}-3)/2$, $T=3+y$ and $0\le m\le1/10$, and take $u=m+\sqrt{T-4m^2}$ and $u=m-\sqrt{T-4m^2}$ for the two factors. The instrument reads the real channels at $2,4,8$ and the imaginary channels at $8,32$, with $D_1$ setting the error scale. Their real parts agree at $2$ and $8$. The only real-part gap is at $4$, with $h=|\Delta R_2|/D_1=\sqrt2 m$. Summing powers of the three eigenvalues gives

$$
\begin{aligned}
\frac{D_3}{D_1}&=\frac{y-m^2}{2},\\
\frac{D_5}{D_1}&=\frac{y}{2}-\frac{(2T+5)m^2-19m^4}{4}.
\end{aligned}
$$

Suppose the imaginary reading at $2$ is unavailable and we compare only the imaginary readings at $8$ and $32$. The cube gives the largest gap. Dividing by $D_1$ gives exactly $y/2-h^2/4$. Increasing $m$ from $0$ to $1/10$ lowers this ratio from about $0.151388$ to $0.146388$. At absolute error $3D_1/40$ per imaginary reading, the first pair is still distinguishable. For the second pair, once the real error budget at $4$ reaches half its gap there, the coordinatewise midpoints in these five observed channels fit both factors. [Derivation and numerical check of the quadratic loss](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7271572674)

**Squared meridian readings and phase offsets (`ARGUED`).** Take a real smooth unit $L^2$ packet $g$ supported on an interval of length less than $1/100$. Place its translates at $0,3d,5d$ with amplitudes $(1,a e^{3i\phi},b e^{5i\phi})/\sqrt2$, where $|a|^2+|b|^2=1$. With $\nu(2)=i$, the twisted traces at delays $\log4,\log8,\log32$ are $1,-2i,-i$. The conjugate twists have the same conductor and Gamma factor, and the real trace term also cancels, leaving

$$
O_{a,b}(\phi)=\mathcal W_{\bar\nu}(f)-\mathcal W_\nu(f)=\frac{\log 2}{2\sqrt2}\operatorname{Im}\bigl(4a e^{3i\phi}+b e^{5i\phi}\bigr).
$$

On a latitude of fixed tilt, suppose the meridian reading retains only $q=\cos^2\phi$. The azimuths $\pi/4$ and $3\pi/4$ both report $q=1/2$ and have chord length $\sqrt2\sin\theta$. Their odd sine harmonics agree, so their contrast values coincide even when the real coefficients $a,b$ are chosen from $q$. With calibrated offsets $a=4e^{-i\pi/8}/\sqrt{17}$ and $b=-e^{i\pi/8}/\sqrt{17}$, the same contrast distinguishes all four azimuths at $q=1/2$. At $\theta=\pi/3$, the minimum of the absolute contrast gap divided by chord length over the six pairs is $0.446492283014$ to the precision shown. This Weil contrast uses the full zero sums of the two twists. [Local traces, four-point gain, and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7268026173)

### Which nodes can reproduce a Weil moment? {#sec-ou-appb-weil-model-nodes}

**ARGUED / MODEL.** The zeta case illustrates the restriction imposed by a finite choice of nodes. With the critical-line theorem, the Guinand–Weil test $e^{-\tau u^2}(a+bu^2)^2$ with $\tau>0$ gives a weighted sum of squares on the squared ordinates $x=\gamma^2$. After grouping both signs of each ordinate, the node weight is the total analytic multiplicity times $e^{-\tau x}$. Reproducing all the square readings requires matching mass and the first two moments. Take the positive integers as model nodes with probabilities $(3/4)(1/4)^{x-1}$ and moments $1,4/3,20/9$. The averages of $x-2$ and $(x-1)(x-3)$ are $-2/3,-1/9$. Each polynomial is negative at just one positive integer, forcing any exact positive rule to retain both $1$ and $2$. The average of $(x-1)(x-2)$ is $2/9$, forcing a third node. Nodes $1,2,3$ with weights $7/9,1/9,1/9$ suffice. On the nonnegative real axis, nodes $1,8/3$ with weights $4/5,1/5$ give the same moments, and positive variance rules out a single node. [@thm-ou-ch03-imported-rh] · [Exact check and Gaussian-weight argument](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262192608) The shutter example instead sets $x=\gamma^2/(1251.085994+\gamma^2)$, weights each positive ordinate by its analytic multiplicity times $(1-x)^{19}$, and matches the first two moments after normalization. [@thm-ou-ch03-imported-rh]

**MODEL / CERT.** In a static product spacetime, take two piecewise geodesic routes on the round totally geodesic waist with the same endpoints, total length and constant subluminal speed. One turns at a right angle at time $1/2$ and the other at times $1/6,5/6$, in units of the total travel time. The click is the squared length of the projection of the current unit tangent onto the parallel-transported departure tangent line. Outside the travel interval, use the reading at the nearer endpoint. Both routes sample the same node and share a uniform shutter offset of half-width $0.0005$, independent of the node. Each route can retime the shutter center with a strictly increasing continuous clock that fixes the endpoints. Drift is the maximum absolute change in time. Assume the $35$ listed ordinates exhaust the positive ordinates below $113$, are simple, and lie within $3\times10^{-9}$ of their listed centers. If the observer keeps only the separate click rates, the least drift at which they agree is about $0.094855678$, using positive ordinates $1,2,14$ in increasing order. A missed two-turn click at the second node balances an extra one at the fourteenth, leaving about $0.0870\%$ of paired clicks unequal. The least drift giving agreement with probability one in paired trials is about $0.094862855$, using positive ordinates $1,2,4$. Each threshold can be attained with a single shared clock. At the first threshold, the full ordinate law still gives the one-turn route a click-rate advantage greater than $0.00745466$ for every allowed clock pair. [Waist parallel transport](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [Assumptions and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351844168) [How many ordinates support a waist report?](appendix-g-waist-spin-calibration.md#ou-waist-discrete-report-supports)

**MODEL / CERT.** Compare the equal-time one-turn and two-turn waist routes using the mirror with squared pointer chord $1764/48841$ per lap. Conditional on the selected ordinates, draw the lap counts independently across comparisons. Within a comparison the two arms share the draw $K=1+\operatorname{Binomial}(4,\gamma^2/(1024+\gamma^2))$. Use the reference arm's returned pointer and its perpendicular as the detector axes. Thresholding the smaller squared projection gives a click exactly when $K\ge3$. Draw positive zero ordinates with weights proportional to analytic multiplicity times $(1+\gamma^2/1024)^{-19}$. The first six comparisons share one draw. The final two reuse it with probability $q$ and otherwise share a fresh independent draw. Flip each click independently with probability $1/5$, then independently complement each block with probability $1/2$. Keep only the grand count. Assume the first fifteen positive zeros are simple, exhaust the zeros of positive ordinate below height $66$, and lie within $3\cdot10^{-9}$ of the listed centers. With reference $q=1/2$, ordinates $1,2,3,5$ match the entire count law at a fitted rate $0.5000040<q<0.5000041$. Every fit using at most three actual ordinates has total variation greater than $10^{-10}$ even with free $q$. With two low nodes, multiplying by the monic quadratic that vanishes on them leaves a positive measure on at most one high node. Its first three moments obey $r_0r_2=r_1^2$. [Equal-length waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [Zero inputs, moment derivation, and interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7343147856)

**MODEL.** To see what happens when the first and third ordinate moments are also preserved, consider five model ordinates $y=1,\ldots,5$. Put $q=e^{-t}$ and give the reference measure $\sigma$ weight $q^{y^2}$ at $y$. For sufficiently small $q>0$, a quadrature rule $\nu$ with three freely placed positive nodes and positive weights matches the moments of degrees $0,1,2,3,4,6$. This preserves the square readings for all linear polynomials in $y^2$.

Put $R(y)=(y-1)^2(y-2)^2(y-3)^2/12$. The fifth-degree term cancels in $R+y^5$, leaving only matched powers, so the fifth-moment excess is $\sigma(R)-\nu(R)$. Only ordinates $4$ and $5$ contribute to $\sigma(R)$. Linearizing the six matching equations puts the third quadrature node $(39/4)q^7+O(q^{14})$ above $3$, with weight $q^9+O(q^{16})$. To read off the displacement coefficient, use $D(y)=((y-3)(y-1)^2(y-2)^2+R(y))/4$. It uses only matched powers and vanishes at the first three ordinates, with derivative $1$ at $3$ and zero at the other two. The leading displacement coefficient is therefore $D(4)=39/4$.

The quadratic term of $R$ at $3$ is $(y-3)^2/3$, and the other two quadrature nodes contribute $O(q^{28})$ to $\nu(R)$. Combining the reference contributions with the node displacement gives $\nu(y^5)-\sigma(y^5)=3q^{16}-\frac{507}{16}q^{23}+48q^{25}+O(q^{28})$. The first omitted ordinate, $4$, supplies the leading term of the fifth-moment excess. The movement of the third node gives a negative correction that decays more slowly than the positive contribution of the second omitted ordinate, $5$. These moments describe a single draw. [Derivation and exact calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7270085359) [Sharing or redrawing spectral nodes across detectors](appendix-g-waist-spin-calibration.md#ou-waist-two-node-coupling)

**MODEL / ARGUED.** Node masses can also bound shutter readings on the waist. Under the stated zero-catalogue and exposure assumptions, each route may choose its own positive rule with absolute error at most $10^{-6}$ in each of the first three moments. At port errors up to $0.0055$, the probability of crossing the threshold is at least $0.00015576$ higher for the one-turn route than for the two-turn route. [Shutter thresholds and zero mass at the dimmer port](appendix-g-waist-spin-calibration.md#ou-waist-dimmer-shutter-ordinate-mass)

**MODEL.** If the moments need only be matched approximately, a fourth-moment cap can also change which nodes give the best fit. Use nonnegative integers $y$ as model nodes, omit $1$ from the fit, choose nonnegative weights $w_y$, impose the normalization $\sum_y w_y=1$, and impose $\sum_y w_y y^4\le B$. Set $C(y)=(8y(3-y),27y(y-2))$ and read $x=\sum_y w_y C(y)$. Reference weights $13/36,1/8,1/4,19/72$ at $0,1,2,3$ give the reading $(6,18)$. Measure squared error by $(x_1-6)^2+(x_2-18)^2/4$.

**ARGUED.** For $3\le B\le5$, a rule with at most two nodes must keep $0$. Using this node alone gives a larger error. With $2$ or $3$ as the second node, the best readings are $(B,0)$ and $(0,B)$, respectively. Their squared errors differ by $3B(B-4)/4$ in that order. A second node $y\ge4$ gives $x_1\le0$ and $x_2\le27B/32$, so its error exceeds that of the fit using $3$. The best second node therefore switches from $2$ to $3$ at $B=4$.

At every allowed integer node, $y^4-C_1(y)-C_2(y)=y(y-2)(y-3)(y+5)\ge0$, so every feasible reading satisfies $x_1+x_2\le B$. Over the same budget interval, the weighted projection of the reference reading onto this boundary is $((6+B)/5,(4B-6)/5)$. It is attained by dividing its first coordinate by $16$ for the weight at $2$ and its second by $81$ for the weight at $3$, and placing the remaining mass at $0$. All three weights are positive. At $B=4$, both two-node fits have squared error $85$. The three-node fit gives $(2,2)$ with squared error $80$. [Derivation and exact check of the switch](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7268488147) Requiring the quadrature on actual zero nodes to retain a signed signal from the path gives a different error bound. [Positive quadrature for waist shutters](appendix-g-fixed-clock-shutters.md#ou-weil-signed-shutter-quadrature)

Returning to Gaussian weights, we can read the three moments at several scales and use an independent first-scale mass calibration to compare positive rules in the presence of an affine background. Take shifted model nodes $y_j=j$ for $j\ge1$ and weights $w_j=32^{-j}$, with the mass at the lowest node $y_0=0$ fixed. Write $u=s-t$ and set $d=\log2$. At $u=0,d,2d$ read the value and first two derivatives of $F_\lambda(u)=\sum_{j\ge1}(w_j+\lambda b_j)e^{-uy_j}$ for $|\lambda|\le1$. The nine readings are compared modulo an affine function, and the separate first-scale mass reading is exact.

For a signed cubic response at zero mass change, impose $\sum_{j\ge1}b_j=0$ and take $b_j=-w_j$ for $j\ge8$. Match the nine readings of $\sum_{j\ge1}b_je^{-uy_j}$ to those of $-Au^3/6+\beta u$ to solve for the first seven $b_j$, the amplitude $A$ and the slope $\beta$. The first seven coefficients satisfy $|b_j|<w_j$. The reference at $\lambda=0$ already forces all seven nodes. For each of them, a linear combination of the eight calibrated readings has a positive reference average and is nonpositive at every other allowed excited node. A further combination vanishes at these seven nodes and is positive at every higher node, so at least one more node is needed.

Every tail weight has a factor of $1-\lambda$. Fit the reference tail once on $\{1,\ldots,7,z\}$, allowing a linear term. Multiply the fitted weights by $1-\lambda$ and add them to the populations at the first seven nodes. The scaled fit supplies the entire weight at the eighth node. For $z=8$ and $z=64$, the resulting weights are nonnegative throughout $[-1,1]$. At $\lambda=-1$ the weight at the eighth node lies in $(2.1464\times10^{-12},2.1465\times10^{-12})$ and $(8.0096\times10^{-17},8.0097\times10^{-17})$, respectively. It vanishes at $\lambda=1$. The fit allows new weights on the original model nodes. At node $64$, for example, the signed perturbation is about $8.55\times10^{79}$ times the original cap $w_{64}$. [Support and weight calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7265056701)

When the first-scale intercept is also unknown, the intercept and slope can both affect the order of mean crossings. Shift the original positive-integer model spectrum to $y=x-1$ and take unnormalized mass $Z(s)=2/(1-e^{-s})$, with $e^{-t}=1/32$ and $e^{-d}=31/32$. At $s=t,t+d,t+2d$, fit the value and first two derivatives of the same perturbed function $Z(s)+\delta+\beta(s-t)$. Use the nine-node supports $\{0,\ldots,8\}$ and $\{0,\ldots,7,9\}$, writing the fitted masses as $R_9,R_{10}$.

Compare each fitted mean $-R_k'/R_k$ with the ideal mean $-Z'/Z$. Denote the two central crossings near $(s-t)/d=1\pm1/\sqrt3$ by $c_{k,0},c_{k,1}$. In the $(\delta,\beta)$ plane, the two local tie boundaries are straight lines. Their intersection satisfies

$$
5.6137\times10^{-27}<\delta_*<5.6138\times10^{-27},\qquad -1.7480\times10^{-28}<\beta_*<-1.7479\times10^{-28}.
$$

Taking $(\delta,\beta)=\lambda(5.61375\times10^{-27},-1.74795\times10^{-28})$ preserves both orders $c_{9,i}<c_{10,i}$ at $\lambda=1/2$ and reverses both at $\lambda=3/2$. Both rules retain strictly positive weights in each case. With $u=e^{-(s-t)}$, the crossings are polynomial roots of $[(1-u/32)R_k(u)]'=0$, where the derivative is with respect to $u$. A rational interval calculation separates the two roots in each gap. Even with positive quadrature weights, preserving the crossing orders depends on controlling the intercept and slope jointly. [Calibration calculation and interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263478763)

The choice of probes also controls how errors enter square readings (`MODEL`). Put $y=\gamma^2-\min\gamma^2$. Read at Gaussian scales $t,t+d,t+2d,t+3d$ with $t,d>0$. Use the square factors $1,(1+y)^2,(1-y)^2$ at the fourth scale. Write $Z_k,Z_k^{\prime},Z_k^{\prime\prime}$ for the mass and its first two scale derivatives at scale $k$, starting at $k=0$. Independently calibrate the first-scale mass. Second derivatives, slope differences and second differences of the masses cancel the common affine background. The comparison below starts with the resulting corrected coordinates. In an idealized calibration, take the metric on square coefficients to be $K=\operatorname{diag}(1,1/2,1)$ and assume the corrected signal lies in $E=\operatorname{span}(e_1,e_2)$. After subtracting the reference and normalizing, the three rows form the matrix

$$
A=\begin{pmatrix}
1&0&0\\
1/2&1/\sqrt{2}&1/2\\
1/2&-1/\sqrt{2}&1/2
\end{pmatrix}.
$$

Let the corrected three-channel error $\xi$ and the added readout error $b$ share the budget $\|\xi\|^2+\|b\|^2\le\epsilon^2$. The report error is $A\xi+\lambda b$, where $\lambda>0$ is the added error scale. Put $W=AA^{\mathsf T}+\lambda^2 I$ and measure reports with the norm $\|W^{-1/2}\cdot\|$. The difference of the two tilted reports isolates the $e_2$ direction, which gives the minimum squared gain $1/(1+\lambda^2)$ on $E$. At $\lambda=10^{-6}$, the squared gain loss for these three probes is $1/1000000000001$. The smallest loss achievable by any pair of unit-normalized square probes with the same calibration and added-error scale lies in $(3.96900\times10^{-9},3.96901\times10^{-9})$.

In the finite model above, let the preparation map $(v_1,v_2)$ to $\sigma(v_1,v_2,0)$ with $\sigma>0$. At the reflected endpoints $(3/5,\pm4/5,0)$, the sum of the two tilted reports is $3\sigma/5$ in both cases. The $(1+y)^2$ report minus the $(1-y)^2$ report gives $\pm4\sqrt{2}\,\sigma/5$, respectively. Both tests are even in $\gamma$. [Square-probe gain calculation and exact check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266807327) For seven heat pairs on actual zeros sharing an unknown scale, one can also find exactly how much calibration response uniform amplification must retain. [The seven-pair calibration threshold](appendix-f-finite-cap-heat-traces.md#ou-seven-heat-pair-calibration)

**ARGUED / MODEL.** The actual Riemann $\zeta$ zeros give another signed reading. Start at $q_0=(4+3i)/5$ and apply the same quaternion gate $q\mapsto u q\bar u$ once and twice, with $u=(1+i+j+k)/2$. The Hopf reading $qi\bar q$ gives endpoints $v_1=(7i-24k)/25$ and $v_2=(7i+24j)/25$. Both project to $(7i+12j-12k)/25$ in the memory plane $M=\operatorname{span}(i,j-k)$, with squared share $337/625$. Their signed coefficients along $j+k$ are $b=\langle v,j+k\rangle/2=-12/25$ and $12/25$, respectively.

Set $d=\log4$ and $w=\log(5/4)$, take $p(x)=(1-4x^2/w^2)_+^5$ and set $g=(p''-p/4)/\|p''-p/4\|_2$. Encode the calibrated $b$ in the weights $(1\pm b)/2$ of two even tests $|\widehat g(t)|^2(1\pm\cos(dt))$, where $\widehat g(t)=\int g(x)e^{itx}\,dx$. Sum the mixture over both signs of the ordinates with analytic multiplicity and call the result $F(b)$. [@thm-ou-ch03-imported-rh]

Put $R(s)=\int g(x)g(x-s)\,dx$. Both pole terms in the explicit formula vanish because $\int g(x)e^{\pm x/2}\,dx=0$. The central correlation has support radius $w<\log 2$. The right-hand shifted correlation can give a nonzero $R(\log n-d)$ only for $16/5<n<5$, so the arithmetic slope comes entirely from $4=2^2$. The prime $5$ lies at the boundary where the correlation vanishes. The report is

$$
F(b)=F(0)-b\left(\frac{\log2}{2}+J\right),\qquad
J=\int_{d-w}^{d+w}\frac{e^{-s/2}R(s-d)}{1-e^{-2s}}\,ds.
$$

The Gamma correction satisfies $0<J\le 25\sqrt5\,w/924<1/64$. The unit-interval zero count limits the change in slope from $|\gamma|>10{,}000$ to less than $4\times10^{-8}$. The endpoint gap $F(-12/25)-F(12/25)$ lies in $(0.33247,0.34610)$ for both the full and the truncated reports. [Frozen unit-interval count](lean:D5/S3/Weil/ZeroData/ExplicitLargeHeightZeroCount.zetaZeroConfig_large_count_explicit)

The readout measures a coordinate along the fixed laboratory axis $j+k$. For $M'=\operatorname{span}(i,j+k)$, both endpoints still have squared share $337/625$, but their signed projections differ. If the apparatus retains only squared shares, the extra readout along that same axis leaves the choice of memory plane ambiguous. [Explicit formula, truncation bound, and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286062792)

### Direct Positivity in a Short Interval {#sec-ou-appb-cm-short-support}

Positivity for arbitrary support remains open, but the complete quadratic form can be controlled directly in a concrete short interval. The following is a manual derivation (`ARGUED`), using neither RH, Dirichlet GRH, nor the desired CM zero localization. If $f\in C_c^\infty(\mathbb R)$ has support contained in an interval of length $0<L\le4\log2$, then

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)&=\mathcal A(f)
 \ge\delta_0\|f\|_2^2,\\
\delta_0&=\log\!\left(\frac{9\cdot23\cdot5^{3/2}}{64\pi^2}\right)-2\gamma
 >\frac18.
\end{aligned}
$$

Here $\gamma$ is Euler's constant; $\delta_0$ is approximately $0.144101477$, and the rigorous bound does not depend on this decimal.

First check the arithmetic terms. The autocorrelation $C=f*\widetilde f$ vanishes for $|u|\ge L$, including the endpoints, since supports separated by their interval length can intersect only in a null set. Thus $\mathcal P_5$ can retain only prime powers $p^m<16$ with $p^m\equiv1\pmod5$; the only such prime power is $11$. But $(-23/11)=(-1/11)=-1$, so $11$ is inert in the quadratic resolvent, its $S_3$ Frobenius is a transposition, and the standard trace $b_\rho(11,1)=0$. The boundary $2^4=16$ also contributes nothing because $C(\pm L)=0$. The correction $\mathcal E_5$ starts at $5^2=25$, and the retained ramified term $\mathcal E_{23}$ starts at $23^4$, so both vanish. This proves that the complete identity on this support is indeed $\mathcal W_{\rho,5}=\mathcal A$, retaining all local factors.

The Gamma lower bound comes from energy outside the interval. Put

$$
\begin{aligned}
K(v)&=\frac{e^{-v/2}}{1-e^{-v}}
     =\frac1{2\sinh(v/2)}\qquad(v>0),\\
a_0&=\log23+\frac32\log5-2\log(2\pi)-2\gamma-4\log2.
\end{aligned}
$$

The classical digamma integral gives

$$
\begin{aligned}
\operatorname{Re}\psi_\Gamma(1/2+it)
 &=-\gamma-2\log2+
   \int_0^\infty K(v)(1-\cos(tv))\,dv,\\
\mathcal A(f)
 &=a_0\|f\|_2^2+
   \frac12\int_{\mathbb R}\int_{\mathbb R}
   K(|u-v|)|f(u)-f(v)|^2\,du\,dv.
\end{aligned}
$$

The second line follows from Plancherel and $\int|f(u+v)-f(u)|^2du=2(C(0)-\operatorname{Re}C(v))$. The kernel's value on the diagonal does not affect the integral. Smoothness makes the squared difference cancel its singularity near the diagonal, and exponential decay at infinity makes the energy finite.

Translating the supporting interval to $I=(0,L)$ leaves the form unchanged. Retain just the two parts of the energy crossing between $I$ and its complement to obtain

$$
\begin{aligned}
\mathcal A(f)&\ge a_0\|f\|_2^2+
 \int_0^L|f(u)|^2\bigl(h(u)+h(L-u)\bigr)\,du,\\
h(d)&=\int_d^\infty K(v)\,dv=\log\coth(d/4),\\
h''(d)&=\frac{\cosh(d/2)}{4\sinh^2(d/2)}>0.
\end{aligned}
$$

Convexity gives $h(u)+h(L-u)\ge2h(L/2)=2\log\coth(L/8)$. For $L\le4\log2$, this is at least $2\log3$, so $\mathcal A(f)\ge(a_0+2\log3)\|f\|_2^2=\delta_0\|f\|_2^2$. The factor $2$ comes from the exterior on both sides of the support. Using only the tail integral where $C(v)=0$ for $v\ge L$ would lose the positive margin needed here.

Finally, finite rational arithmetic certifies the sign of the margin. Write $H_{16}=\sum_{k=1}^{16}1/k$. The standard harmonic-number bound and positive logarithm series give

$$
\begin{aligned}
\gamma&<H_{16}-4\log2-\frac1{34}<\frac{29}{50},\\
\log(29/8)&>2\sum_{j=0}^3
 \frac{(21/37)^{2j+1}}{2j+1}>\frac{257}{200},\\
\frac{9\cdot23\cdot5^{3/2}}{64\pi^2}
 &>\frac{28175}{7744}>\frac{29}{8}.
\end{aligned}
$$

For the first line use $\log2>6931/10000$, obtained from the same four-term series with parameter $1/3$; the last line uses only $\sqrt5>20/9$ and $\pi<22/7$. Hence $\delta_0>257/200-2(29/50)=1/8$. This is a rigorous bound for the entire short-support test class, with no assumption on zero real parts and no restriction to real or even $f$.

The same exterior energy still proves positivity after the first nonzero prime-power term appears. More precisely, the manual argument above extends to every support interval of length $0<L\le\log19$, with

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)&\ge\delta_{19}\|f\|_2^2,\\
\delta_{19}&=a_0+2\log\coth\!\left(\frac{\log19}{8}\right)
 >\frac1{100}.
\end{aligned}
$$

The exact margin $\delta_{19}$ is approximately $0.033482833$. The key is to locate the autocorrelation at the prime-power displacement without assuming its sign.

Put $a=\log16$ and $L_*=\log19$. The stronger bound above covers $L\le a$, so consider $a<L\le L_*$. The only prime powers below $19$ congruent to $1$ modulo $5$ are $11$ and $16$; the term at $11$ still vanishes. The cubic $x^3-x-1$ defining this $S_3$ extension has no root modulo $2$, hence is irreducible there, so $\operatorname{Frob}_2$ is a three-cycle. Its standard eigenvalues are $\zeta_3,\zeta_3^{-1}$, giving $b_\rho(2,4)=\zeta_3^4+\zeta_3^{-4}=-1$. The local terms still begin at $25$ and $23^4$, so the complete identity becomes

$$
\mathcal W_{\rho,5}(f)
 =\mathcal A(f)+\frac{\log2}{2}\operatorname{Re}C(a).
$$

Translate the support into $(0,L)$ and write $d=L-a$. The autocorrelation pairs only narrow strips at the two ends:

$$
\begin{aligned}
E&=(0,d)\cup(a,L),\qquad c=\frac{\log2}{4},\\
C(a)&=\int_0^d f(u+a)\overline{f(u)}\,du,\\
|\operatorname{Re}C(a)|
 &\le\frac12\int_0^d\bigl(|f(u+a)|^2+|f(u)|^2\bigr)\,du
 =\frac12\int_E|f(u)|^2\,du.
\end{aligned}
$$

The strips are disjoint because $L_*<2a$. Put $V_L(u)=h(u)+h(L-u)$. Convexity gives $V_L(u)\ge2h(L/2)$ throughout the interval. On $E$, the distance to at least one endpoint is at most $d$. Since

$$
0<d\le\log(19/16)<\frac14,\qquad
h(d)=\log\coth(d/4)>\log(4/d)>\log16,
$$

and $h$ is positive and decreasing, the strips satisfy

$$
V_L(u)-c>\frac{15}{4}\log2
 >2\log3\ge2h(L/2).
$$

The middle strict inequality is equivalent to $2^{15}>3^8$; the last uses $L>a$. Thus subtracting the worst autocorrelation loss preserves the central lower bound of the exterior potential:

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)
 &\ge a_0\|f\|_2^2+
   \int_0^L\bigl(V_L(u)-c\mathbf1_E(u)\bigr)|f(u)|^2\,du\\
 &\ge\bigl(a_0+2h(L/2)\bigr)\|f\|_2^2
 \ge\delta_{19}\|f\|_2^2.
\end{aligned}
$$

Rational arithmetic also certifies the sign of the margin. Since $19\cdot11^4=278179<279841=23^4$, we have $19^{1/4}<23/11$ and therefore $\coth((\log19)/8)>17/6$. Combine the proved bound $\delta_0>1/8$ with $\log(1+t)<t-t^2/2+t^3/3$ for $t>0$ to obtain

$$
\begin{aligned}
\delta_{19}
 &=\delta_0+2\log\!\left(\frac{\coth((\log19)/8)}3\right)\\
 &>\frac18-2\log(18/17)\\
 &>\frac18-2\left(\frac1{17}-\frac1{2\cdot17^2}
                           +\frac1{3\cdot17^3}\right)
 =\frac{1259}{117912}>\frac1{100}.
\end{aligned}
$$

This extension controls the complete first arithmetic shift, while still covering only a restricted support class. It does not establish positivity for arbitrary support.

Interior energy and an interval-mean estimate control the complete quadratic form on longer supports. The following remains a manual derivation (`ARGUED`): for any complex-valued $f\in C_c^\infty(\mathbb R)$ supported in an interval of length $0<\ell\le\log251$,

$$
\mathcal W_{\rho,5}(f)\ge
\begin{cases}
 \|f\|_2^2/100,&0<\ell\le\log25,\\
 \|f\|_2^2/1000,&\log25<\ell\le\log251.
\end{cases}
$$

First consider $\log25$ and $\log31$, which use the same mean estimate. At the latter length, the support crosses the primitive local factor's first displacement at $25$, whose negative contribution must be retained. Translate a containing interval to $[0,L]$, taking $L=\log25$ or $\log31$. The only prime powers below $31$ congruent to $1\pmod5$ are $11,16$, with traces $0,-1$; the autocorrelation at the endpoint $31$ vanishes. The first term of $\mathcal E_5$ is at $25$, followed by $625$; the first term of $\mathcal E_{23}$ is at $23^4>31$. Thus the complete identity is

$$
\mathcal W_{\rho,5}(f)=\mathcal A(f)
 +\frac{\log2}{2}\operatorname{Re}C(\log16)
 -\frac{\log5}{5}\operatorname{Re}C(\log25).
$$

For $L=\log25$, the last term is exactly at the endpoint and equals zero. For $s\in\{\log16,\log25\}$, put $E_s=(0,L-s)\cup(s,L)$, taking $E_s=\varnothing$ if $s\ge L$. Each pair of strips is disjoint because $L<2\log16$, but the strips for different displacements are nested. Apply the preceding strip estimate separately to both autocorrelations, retaining the sum of their losses. Put

$$
\begin{aligned}
N&=\|f\|_2^2,\qquad m=L^{-1/2}\int_0^L f(u)\,du,\\
g(u)&=f(u)-m/\sqrt L\quad(u\in I=(0,L)),\\
\|g\|_{L^2(I)}^2&=N-|m|^2.
\end{aligned}
$$

Since $K$ decreases, retaining the interior energy gives

$$
\begin{aligned}
\frac12\int_I\int_I K(|u-v|)|f(u)-f(v)|^2\,du\,dv
 &\ge LK(L)(N-|m|^2),\\
\mathcal W_{\rho,5}(f)
 &\ge\int_0^L\left(a_0+V_L(u)
  -\frac{\log2}{4}\mathbf1_{E_{\log16}}(u)
  -\frac{\log5}{10}\mathbf1_{E_{\log25}}(u)\right)|f(u)|^2\,du\\
 &\quad+LK(L)(N-|m|^2).
\end{aligned}
$$

This does not require $g$ to vanish at the endpoints: interior differences cancel its mean. Choose $0<\beta\le LK(L)$ and write $t(u)=|2u/L-1|$. If a positive function $D$ satisfies

$$
\begin{aligned}
D(t(u))&\le\beta+a_0+V_L(u)-\varepsilon
 -\frac{\log2}{4}\mathbf1_{E_{\log16}}(u)
 -\frac{\log5}{10}\mathbf1_{E_{\log25}}(u),\\
J&=\int_0^L D(t(u))|f(u)|^2\,du,
\end{aligned}
$$

then $\mathcal W_{\rho,5}(f)-\varepsilon N\ge J-\beta|m|^2$. Under normalized interval measure, $t(u)$ is uniform on $[0,1]$; weighted Cauchy–Schwarz gives a common sufficient certificate

$$
\beta|m|^2\le qJ,\qquad
q=\beta\int_0^1\frac{dt}{D(t)}<1.
$$

**A quadratic potential certificate at length $\log25$.** Take $L=\log25$. The expansion
$h(x)=2\sum_{j\ge0}e^{-(2j+1)x/2}/(2j+1)$ shows that $h''$ is convex, so $V_L''(u)\ge2h''(L/2)$. Integrating twice from the center yields

$$
\begin{aligned}
V_L(u)&\ge2h(L/2)+h''(L/2)(u-L/2)^2\\
 &\ge2h(L/2)+t(u)^2,\\
h''(L/2)&=\frac{3\sqrt5}{16},\qquad
 \frac{3\sqrt5 L^2}{64}>\frac{16}{15}>1,\\
LK(L)&=\frac{5L}{24}>\frac23,\qquad
 a_0+2h(L/2)>-\frac3{20},\\
\frac{\log2}{4}&<\frac7{40},\qquad
 E_{\log16}\subset\{u:t(u)>5/7\}.
\end{aligned}
$$

Finite rational arithmetic proves these coarse bounds. The positive logarithm series gives
$\log5>2\sum_{j=0}^3(2/3)^{2j+1}/(2j+1)=122492/76545>8/5$, hence $L>16/5$; combining this with $\sqrt5>20/9$ gives the curvature bound. Since $\sqrt5<47/21$, we have $\coth(L/8)>34/13$, and therefore

$$
\begin{aligned}
a_0+2h(L/2)
 &>\frac18-2\log(39/34)\\
 &>\frac18-2\left(\frac5{34}-\frac{25}{2\cdot34^2}
                          +\frac{125}{3\cdot34^3}\right)
 =-\frac{17641}{117912}>-\frac3{20}.
\end{aligned}
$$

Also, $e^{7/10}>\sum_{j=0}^4(7/10)^j/j!>2$ proves the logarithm bound; $25^6<16^7$ proves the strip inclusion. Take $\beta=2/3$, $\varepsilon=1/100$, and define

$$
\begin{aligned}
D(t)&=\frac{38}{75}+t^2-\frac7{40}\mathbf1_{\{t>5/7\}},\\
D_i&=\frac{38}{75}+\left(\frac i7\right)^2
       -\frac7{40}\mathbf1_{\{i\ge5\}}\quad(0\le i\le6),\\
q&\le\sum_{i=0}^6\frac{2}{21D_i}<\frac{247}{250}<1.
\end{aligned}
$$

Here $38/75=2/3-3/20-1/100$, and $D>0$. On each cell $[i/7,(i+1)/7]$, $D(t)\ge D_i$ almost everywhere; the partition includes the potential's only jump. The final rational bound holds term by term:

| $i$ | Strict upper bound for $2/(21D_i)$ |
| --- | --- |
| $0$ | $188/1000$ |
| $1$ | $181/1000$ |
| $2$ | $162/1000$ |
| $3$ | $138/1000$ |
| $4$ | $115/1000$ |
| $5$ | $114/1000$ |
| $6$ | $90/1000$ |

These seven upper bounds sum to $247/250$, so the common certificate proves the $1/100$ margin for support lengths at most $\log25$.

**A logarithmic potential certificate at length $\log31$.** The quadratic potential bound no longer suffices here; retain more of the exterior potential's variation with position. First prove

$$
h''(x)\ge\frac1{x^2}\qquad(0<x\le4).
$$

Put $y=x/2\le2$. In the expansion of $y^2\cosh y-\sinh^2y$, the fourth-order term is $y^4/6$, and the sixth-order term is $-y^6/360$. From order eight onward, discard the positive contributions from $y^2\cosh y$. After division by $y^4$, the remaining negative majorant at $y=2$ starts at $16/315$, with successive ratio at most $8/45$. Hence

$$
y^2\cosh y-\sinh^2y
 \ge y^4\left(\frac16-\frac1{90}-\frac{16}{259}\right)>0,
$$

This gives the required second-derivative bound. Take $L=\log31<4$ and integrate
$V_L''(u)\ge u^{-2}+(L-u)^{-2}$ twice from the center to obtain

$$
V_L(u)\ge2h(L/2)-\log(1-t(u)^2).
$$

The following constants all have strict rational certificates:

$$
\begin{aligned}
LK(L)&=\frac{L\sqrt{31}}{30}>\frac{19}{30},\\
a_0+2h(L/2)&>-\frac{123}{500},\\
\frac{\log2}{4}&<\frac7{40},\qquad
\frac{\log5}{10}<\frac{81}{500},\\
E_{\log16}&\subset\{t>3/5\},\qquad
E_{\log25}\subset\{t>6/7\}.
\end{aligned}
$$

Indeed, $L=5\log2-\log(32/31)>5(6931/10000)-1/31>171/50$, together with $\sqrt{31}>50/9$, gives the first bound. The integer comparisons $16^5>31^4$ and $25^{14}>31^{13}$ give the two strip bounds; $e^{81/50}>\sum_{j=0}^5(81/50)^j/j!>5$ gives the new local-loss bound.

The central potential bound also uses no decimal approximations. Put $H_{128}=\sum_{k=1}^{128}1/k$. The harmonic-number bound and positive logarithm series give

$$
\begin{aligned}
\gamma&<H_{128}-7\log2-\frac1{258}<\frac{5773}{10000},\\
\log2&>2\sum_{j=0}^7\frac{(1/3)^{2j+1}}{2j+1},\\
\log(2481/1000)&>2\sum_{j=0}^4
 \frac{(1481/3481)^{2j+1}}{2j+1}>\frac{4543}{5000}.
\end{aligned}
$$

Also, $\sqrt5>559/250$, $\pi<22/7$, and $31\cdot25^4<59^4$, so $\coth(L/8)>42/17$. Thus

$$
\begin{aligned}
\frac{115\sqrt5}{64\pi^2}\coth^2(L/8)
 &>\frac{115(559/250)}{64(22/7)^2}\left(\frac{42}{17}\right)^2
 >\frac{2481}{1000},\\
a_0+2h(L/2)&>\frac{4543}{5000}-2\frac{5773}{10000}
 =-\frac{123}{500}.
\end{aligned}
$$

Take $\beta=19/30$, $\varepsilon=1/1000$. The positive expansion
$-\log(1-t^2)=\sum_{j\ge1}t^{2j}/j$ supplies an entirely rational sufficient lower bound

$$
\begin{aligned}
D(t)&=\frac{1159}{3000}+\sum_{j=1}^{10}\frac{t^{2j}}j
 -\frac7{40}\mathbf1_{\{t>3/5\}}
 -\frac{81}{500}\mathbf1_{\{t>6/7\}},\\
D_i&=\frac{1159}{3000}+\sum_{j=1}^{10}\frac{(i/70)^{2j}}j
 -\frac7{40}\mathbf1_{\{i\ge42\}}
 -\frac{81}{500}\mathbf1_{\{i\ge60\}},\\
q&\le\sum_{i=0}^{69}\frac{19}{2100D_i}<\frac{998567}{10^6}
 <\frac{999}{1000}<1.
\end{aligned}
$$

The constant satisfies $1159/3000=19/30-123/500-1/1000$. The function $D$ is positive: before the first strip its constant is already positive; for $t\ge3/5$, retaining $t^2$ and subtracting both maximal losses still gives a positive bound. On each cell $[i/70,(i+1)/70]$, $D(t)\ge D_i$ almost everywhere, and the partition includes both jumps at $3/5$ and $6/7$. Round each term upward to the next millionth, then group ten terms at a time to check the finite sum:

| Range of $i$ | Strict upper bound for $10^6\sum 19/(2100D_i)$ |
| --- | --- |
| $0$–$9$ | $230750$ |
| $10$–$19$ | $209745$ |
| $20$–$29$ | $174871$ |
| $30$–$39$ | $136269$ |
| $40$–$49$ | $118314$ |
| $50$–$59$ | $79624$ |
| $60$–$69$ | $48994$ |

These integers sum to $998567$. Hence $J-\beta|m|^2\ge(1-q)J\ge0$, proving the margin for the entire $\log31$ support class. Interior energy controls fluctuations; the logarithmic potential and weighted mean estimate absorb both arithmetic displacements, without assuming a sign for either autocorrelation or any zero real part. The stronger bounds $\delta_0$, $\delta_{19}$, and $1/100$ for shorter intervals remain valid; arbitrary-support positivity still requires the arithmetic input below.

**Length $\log331$: two-sided Schur losses and reflection blocks.** Once the interval length exceeds $\log256$, the displacement $\log16$ is less than half the length. Both shift directions then act in a central strip. Retaining both losses leaves each cell its own Gamma-energy budget for square completion. The following manual derivation (`ARGUED`) proves that every complex $f\in C_c^\infty(\mathbb R)$ supported in an interval of length $0<\ell\le\log331$ satisfies

$$
\mathcal W_{\rho,5}(f)\ge\frac1{1000}\|f\|_2^2.
$$

Choose a containing interval $[0,L]$ with $L=\log331$. The only prime powers below $331$ congruent to $1\pmod5$ are $11,16,31,41,61,71,81,101,121,131,151,181,191,211,241,251,256,271,281,311$. The trace at $11$ is $0$ and the power trace at $16$ is $-1$. The cubic $q(x)=x^3-x-1$ has no root at $31$ or $41$, so both traces are $-1$; one can check this using $x^{31}\equiv6x^2+6x+27$ and $x^{41}\equiv12x^2+2x-8\pmod q$, followed by a greatest-common-divisor calculation with $q$. At $61$ and $71$,

$$
\begin{aligned}
q(x)&\equiv(x+4)(x^2-4x+15)\pmod{61},\\
17^{30}&\equiv-1\pmod{61},\\
x^{71}&\equiv-7x^2+10x-19\pmod{(71,q)},\\
(13-7x)q(x)+(-x^2+31x+3)(-7x^2+9x-19)
 &\equiv1\pmod{71}.
\end{aligned}
$$

The quadratic discriminant modulo $61$ is the nonsquare $17$, so there is exactly one root and Frobenius is a transposition: $b_\rho(61,1)=0$. The identity modulo $71$ rules out a root, giving $b_\rho(71,1)=-1$. Modulo $3$, $q(0)=q(1)=q(2)=2$, so Frobenius is a three-cycle, whose fourth power is still a three-cycle: $b_\rho(3,4)=-1$. The term at $3^4=81$ therefore has coefficient $2\log3/9$. On the other hand,

$$
\begin{aligned}
q(x)&\equiv(x-20)(x-89)(x-93)\pmod{101},\\
 b_\rho(101,1)&=2,\qquad b_\rho(11,2)=2.
\end{aligned}
$$

The three distinct roots show that $101$ splits completely; the transposition at $11$ squares to the identity. Thus the coefficients at $101$ and $121$ are $-4\log101/\sqrt{101}$ and $-4\log11/11$, respectively, and both signs must be retained. At $131$ and $151$, the following identities rule out a root of the cubic:

$$
\begin{aligned}
x^{131}&\equiv-50x^2+9x-54\pmod{(131,q)},\\
(-28-32x)q(x)+(57x^2+40x-65)(-50x^2+8x-54)
 &\equiv1\pmod{131},\\
x^{151}&\equiv48x^2+3x-32\pmod{(151,q)},\\
(6-34x)q(x)+(7x^2-13x-71)(48x^2+2x-32)
 &\equiv1\pmod{151}.
\end{aligned}
$$

Hence $b_\rho(131,1)=b_\rho(151,1)=-1$, with coefficients $2\log131/\sqrt{131}$ and $2\log151/\sqrt{151}$, respectively.

At $181$ and $191$,

$$
\begin{aligned}
q(x)&\equiv(x-30)(x^2+30x-6)\pmod{181},\\
19^{90}&\equiv-1\pmod{181},\\
q(x)&\equiv(x-37)(x^2+37x+31)\pmod{191},\\
99^{95}&\equiv-1\pmod{191}.
\end{aligned}
$$

The quadratic discriminants are the nonsquares $19$ and $99$, respectively, and neither quadratic vanishes at the linear root. Thus both Frobenius elements are transpositions: $b_\rho(181,1)=b_\rho(191,1)=0$. They add no nonzero shift. At $211$ and $241$,

$$
\begin{aligned}
q(x)&\equiv(x-97)(x-120)(x-205)\pmod{211},\\
q(x)&\equiv(x-84)(x^2+84x+66)\pmod{241},\\
44^{120}&\equiv-1\pmod{241}.
\end{aligned}
$$

Thus $211$ splits completely, giving $b_\rho(211,1)=2$ and the negative coefficient $-4\log211/\sqrt{211}$. The quadratic discriminant at $241$ is the nonsquare $44$, giving $b_\rho(241,1)=0$. At the remaining interior prime powers,

$$
\begin{aligned}
q(x)&\equiv(x-42)(x^2+42x+6)\pmod{251},\\
234^{125}&\equiv-1\pmod{251},\\
q(x)&\equiv(x-46)(x-80)(x-145)\pmod{271},\\
b_\rho(251,1)&=0,\qquad b_\rho(2,8)=-1,\qquad b_\rho(271,1)=2.
\end{aligned}
$$

The discriminant at $251$ is the nonsquare $234$. Modulo $2$, the cubic is irreducible and Frobenius has order three; its eighth power is still a three-cycle. Thus $256$ contributes $\log2/8$, while the three distinct roots at $271$ give the negative coefficient $-4\log271/\sqrt{271}$. At $281$, $q(x)\equiv(x-129)(x^2+129x+61)\pmod{281}$; the quadratic discriminant is the nonsquare $99$, with $99^{140}\equiv-1\pmod{281}$, so $b_\rho(281,1)=0$. At $311$,

$$
\begin{aligned}
x^{311}&\equiv-86x^2-27x-150\pmod{(311,q)},\\
(-30x-141)q(x)+(-145x^2-81x-82)(-86x^2-28x-150)
 &\equiv1\pmod{311}.
\end{aligned}
$$

The second identity makes $q$ coprime to $x^{311}-x$, so the cubic has no root and $b_\rho(311,1)=-1$. The new coefficient is $2\log311/\sqrt{311}$. It multiplies an autocorrelation whose sign must still be retained. The autocorrelation at the endpoint $331$ vanishes. The primitive local correction $\mathcal E_5$ retains $25$, with its next term at $625$; $\mathcal E_{23}$ still contributes nothing. Thus the complete identity is

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)&=\mathcal A(f)+\sum_{j=1}^{14}a_j\operatorname{Re}C(s_j),\\
(s_1,s_2,s_3)&=(\log16,\log25,\log31),\\
(s_4,s_5,s_6)&=(\log41,\log71,\log81),\\
(s_7,s_8,s_9)&=(\log101,\log121,\log131),\\
(s_{10},s_{11},s_{12},s_{13})&=(\log151,\log211,\log256,\log271),\\
s_{14}&=\log311,\\
(a_1,a_2,a_3)&=\left(\frac{\log2}{2},-\frac{\log5}{5},
                         \frac{2\log31}{\sqrt{31}}\right),\\
(a_4,a_5,a_6)&=\left(\frac{2\log41}{\sqrt{41}},
                         \frac{2\log71}{\sqrt{71}},\frac{2\log3}{9}\right),\\
(a_7,a_8,a_9)&=\left(-\frac{4\log101}{\sqrt{101}},-\frac{4\log11}{11},\frac{2\log131}{\sqrt{131}}\right),\\
(a_{10},a_{11})&=\left(\frac{2\log151}{\sqrt{151}},-\frac{4\log211}{\sqrt{211}}\right),\\
(a_{12},a_{13})&=\left(\frac{\log2}{8},-\frac{4\log271}{\sqrt{271}}\right),\\
a_{14}&=\frac{2\log311}{\sqrt{311}}.
\end{aligned}
$$

Put $\varphi(x)=\sqrt Lf(Lx)$, extended by zero outside $(0,1)$, and set $d_j=s_j/L$. The self-adjoint operator on $L^2(0,1)$

$$
(T\varphi)(x)=\frac12\sum_{j=1}^{14}a_j
 \bigl(\varphi(x-d_j)+\varphi(x+d_j)\bigr)\qquad(0<x<1)
$$

has quadratic form equal to the fourteen autocorrelations. Here $16^2<331<25^2$, so $d_1<1/2$ and $d_j>1/2$ for $j\ge2$. Let $T_{\mathrm{abs}}$ replace the coefficients by their absolute values. Extend the following weight by zero outside $(0,1)$. On the left half,

$$
\begin{aligned}
w(x)&=e^{-3\min(x,1-x)},\\
\mu(x)&=\frac{(T_{\mathrm{abs}}w)(x)}{w(x)}\\
 &=\frac12\sum_{j=1}^{14}|a_j|\left(
 \mathbf1_{\{x<1-d_j\}}e^{3\max\{-d_j,2x+d_j-1\}}
 +\mathbf1_{\{x>d_j\}}e^{3d_j}\right)\quad(0<x<1/2),\\
2|r(x)r(y)|&\le
 |r(x)|^2\frac{w(y)}{w(x)}
 +|r(y)|^2\frac{w(x)}{w(y)},\\
|\langle Tr,r\rangle|&\le\int_0^1\mu(x)|r(x)|^2\,dx.
\end{aligned}
$$

Reflection gives $\mu(1-x)=\mu(x)$. For the positive shift, the exponent is $-3d_j$ before $x+d_j$ crosses the midpoint and $3(2x+d_j-1)$ afterward. The negative shift contributes $3d_j$ when $x>d_j$; only $j=1$ can do so on this half. Symmetric integration of the pointwise inequality proves the quadratic-form bound while retaining its dependence on position. Each approximation below has error less than $\delta=10^{-16}$, certified by the rational series enclosures that follow.

| $j$ | $10^{16}\bar d_j$ | $10^{16}\bar a_j$ |
| --- | --- | --- |
| $1$ | $4778580068283420$ | $3465735902799726$ |
| $2$ | $5547759657108021$ | $-3218875824868201$ |
| $3$ | $5918505935794495$ | $12335246180352702$ |
| $4$ | $6400372806014964$ | $11599250394033145$ |
| $5$ | $7346764752562112$ | $10117740585649326$ |
| $6$ | $7573870214922762$ | $2441360641484688$ |
| $7$ | $7954199170473380$ | $-18368866206232799$ |
| $8$ | $8265585490204819$ | $-8719619173812257$ |
| $9$ | $8402443741738251$ | $8518959356607758$ |
| $10$ | $8647324153376767$ | $8166008851250463$ |
| $11$ | $9223972672098860$ | $-14737484330935845$ |
| $12$ | $9557160136566840$ | $866433975699931$ |
| $13$ | $9655299079477390$ | $-13612179326860018$ |
| $14$ | $9892581538042511$ | $6509475919920861$ |

Sort $\{i/1024:0\le i\le1024\}\cup\{\bar d_j,1-\bar d_j:1\le j\le14\}$ as $t_0<\cdots<t_{1052}$. This gives $1052$ cells refined at arithmetic endpoints, without requiring the true shifts to align exactly with cell boundaries. Write

$$
\begin{aligned}
I_i&=(t_i,t_{i+1}),\qquad h_i=t_{i+1}-t_i,\qquad D=\operatorname{diag}(h_i),\\
\varphi&=p+r,\qquad p=\sum_{i=0}^{1051}z_i\mathbf1_{I_i},\qquad
 \int_{I_i}r=0,\\
\|\varphi\|_2^2&=z^*Dz+\|r\|_2^2.
\end{aligned}
$$

Using the unnormalized cell means $z_i$ keeps every matrix entry rational. The following finite recipe specifies the kernel and potential enclosures without listing $1052^2$ entries. Let $\lfloor y\rfloor_q=\lfloor qy\rfloor/q$. Let $L_-<L<L_+$ be outward logarithmic bounds with denominator $10^{18}$, and let $\log_-$ and $E_+$ denote logarithmic lower and exponential upper bounds at the same precision. They are obtained from

$$
\begin{aligned}
0\le\log y-2\sum_{k=0}^{17}\frac{w^{2k+1}}{2k+1}
 &\le\frac{2w^{37}}{37(1-w^2)},\quad
 w=\frac{y-1}{y+1},\quad1\le y\le2,\\
E_{32}(u)&=\sum_{k=0}^{32}\frac{u^k}{k!},\\
0\le e^u-E_{32}(u)&\le\frac{u^{33}}{33!(1-u/34)}\quad(0\le u<3).
\end{aligned}
$$

Reduce general positive rationals by powers of $2$ and combine with the enclosure of $\log2$; square roots use integer square comparisons. For negative exponential arguments, use $e^{-u}=1/e^u$ and reverse the enclosure endpoints. The earlier bounds $\gamma<5773/10000$ and $\pi<22/7$ give $a_0>-411/200$. Set

$$
\begin{aligned}
\Delta_{ik}&=\max(t_{i+1}-t_k,t_{k+1}-t_i),\qquad
 E_{ik}=E_+(L_+\Delta_{ik}/2),\\
k_{ik}&=\left\lfloor\frac{L_-}{E_{ik}-E_{ik}^{-1}}\right\rfloor_{10^6},\\
x_i&=\max(t_i,\min(1/2,t_{i+1})),\qquad e(y)=E_+(L_+y/2),\\
b(y)&=\log_-\frac{e(y)+1}{e(y)-1},\\
v_i&=\left\lfloor-\frac{411}{200}+b(x_i)+b(1-x_i)\right\rfloor_{10^5},\\
\gamma_i&=\sum_k h_k k_{ik},\qquad
 z^*Gz=\sum_{i<k}h_i h_k k_{ik}|z_i-z_k|^2.
\end{aligned}
$$

Then $k_{ik}<LK(L\Delta_{ik})$, and $v_i$ lies strictly below the minimum of $a_0+h(Lx)+h(L(1-x))$ on that cell; convexity places this minimum at the point $x_i$ nearest the center. Lowering the kernel on each cell pair and using the zero cell means gives

$$
\frac L2\int_0^1\!\int_0^1 K(L|x-y|)|\varphi(x)-\varphi(y)|^2\,dx\,dy
 \ge z^*Gz+\sum_i\gamma_i\|r\|_{L^2(I_i)}^2.
$$

We lower the original smooth function's energy directly, without splitting it into separate energies of $p$ and $r$; same-cell terms remain in $\gamma_i$. To control arithmetic losses cell by cell, put $(\ell_i,u_i)=(t_i,t_{i+1})$ on the left half, and $(\ell_i,u_i)=(1-t_{i+1},1-t_i)$ on the right. Write $\lceil y\rceil_q=\lceil qy\rceil/q$, and take

$$
\begin{aligned}
A_j&=|\bar a_j|+\delta,\qquad d_j^\pm=\bar d_j\pm\delta,\\
M_i^+&=\frac12\sum_{j:\ell_i<1-d_j^-}
 A_j E_+\!\left(3\max\{-d_j^-,2\min(u_i,1-d_j^-)+d_j^+-1\}\right),\\
M_i^-&=\frac12\sum_{j:u_i>d_j^-}A_j E_+(3d_j^+),\qquad
M_i=\lceil M_i^++M_i^-\rceil_{10^6},\\
\varepsilon&=\frac1{1000},\qquad
\beta_i=\lfloor v_i+\gamma_i-M_i-\varepsilon\rfloor_{100},\\
\beta_*&=\min_i\beta_i>\frac{33}{5}.
\end{aligned}
$$

This $M_i$ bounds $\mu$ throughout the cell: $M_i^+$ retains both midpoint branches of every possible positive shift, and $M_i^-$ retains every possible negative shift. Bound the varying exponent at the right endpoint of its active interval. This also covers the narrow strips between approximate and true endpoints. The last line is a direct finite rational calculation from these enclosures. Let $P$ project orthogonally onto cell constants, and define the cellwise weight and weighted matrices:

$$
\begin{aligned}
\beta(x)&=\sum_i\beta_i\mathbf1_{I_i}(x),\qquad
J=\operatorname{diag}\!\left(\frac1{h_i\beta_i}\right),\\
B_{ik}&=\langle T\mathbf1_{I_k},\mathbf1_{I_i}\rangle,\\
(C_\beta)_{ik}&=\int_0^1\frac{(T\mathbf1_{I_i})(x)(T\mathbf1_{I_k})(x)}{\beta(x)}\,dx,\\
\int_0^1\frac{|(I-P)Tp|^2}{\beta(x)}\,dx
 &=z^*(C_\beta-BJB)z,\\
\sum_i\beta_i\|r\|_{L^2(I_i)}^2+2\operatorname{Re}\langle Tp,r\rangle
 &\ge-z^*(C_\beta-BJB)z,\\
\mathcal W_{\rho,5}(f)-\varepsilon\|f\|_2^2
 &\ge z^*\left(G+\operatorname{diag}(h_i v_i)+B
       -C_\beta+BJB-\varepsilon D\right)z.
\end{aligned}
$$

Since $\beta$ is constant on each cell, it commutes with $P$. Weighted square completion gives exactly $C_\beta-BJB$. The entire defect must use this weight. Construct the rational shift matrices

$$
\begin{aligned}
(B_0)_{ik}&=\frac12\sum_{j=1}^{14}\sum_{\sigma=\pm1}
 \bar a_j\,|I_i\cap(I_k+\sigma\bar d_j)|,\\
\mathcal L_\beta(A)&=\sum_m\frac{|A\cap I_m|}{\beta_m},\\
(C_{\beta,0})_{ik}&=\frac14\sum_{j,l=1}^{14}\sum_{\sigma,\tau=\pm1}
 \bar a_j\bar a_l\,
 \mathcal L_\beta\bigl((I_i+\sigma\bar d_j)\cap(I_k+\tau\bar d_l)\bigr),\\
H&=G+\operatorname{diag}(h_i v_i)+B_0
       -C_{\beta,0}+B_0JB_0-\frac{11D}{10000}.
\end{aligned}
$$

An intersection has length $[\min(\text{right endpoints})-\max(\text{left endpoints})]_+$. The weighted length $\mathcal L_\beta$ is a difference of a piecewise linear primitive and is exactly rational. A single-shift overlap has error at most $\delta$, and a two-shift overlap at most $2\delta$; weighting multiplies these bounds by $1/\beta_*$. Put $n=1052$, $S=13$, and $h_*=\min_i h_i>1/3000000$. For the mass-normalized norm $\|M\|_D=\|D^{-1/2}MD^{-1/2}\|$, weighted row sums give

$$
\begin{aligned}
\|B-B_0\|_D&\le n(14+S/h_*)\delta=e_B<\frac1{200000},\\
e_C&=(28nS+2nS^2/h_*)\delta<\frac{11}{100000},\\
\|C_\beta-C_{\beta,0}\|_D&\le e_C/\beta_*,\\
\|B\|_D+\|B_0\|_D&<13,\\
e_B+\beta_*^{-1}(e_C+13e_B)&<\frac1{30000}<\frac1{10000}.
\end{aligned}
$$

Specifically, entry errors for $B$ are at most $14\delta\min(h_i,h_k)+S\delta$, and those for $C_\beta$ at most $(28S\delta\min(h_i,h_k)+2S^2\delta)/\beta_*$. Both coefficient sums are less than $S$. For $j\ge2$, the two active strips are disjoint, so each paired shift without its arithmetic coefficient has norm at most $1/2$. For $j=1$, the triangle inequality for the two truncated translations gives norm at most $1$. For both the true and rational coefficients, $\sum_j|a_j|<12268/1000$ and $|a_1|<347/1000$; hence the two operator norms sum to less than $12615/1000<13$. Since $D^{1/2}JD^{1/2}=\operatorname{diag}(1/\beta_i)$, the quadratic-product error is at most $13e_B/\beta_*$. Thus the extra $D/10000$ in $H$ covers the entire matrix approximation error.

Finally, decompose the rational matrix by reflection. The partition, potential, kernel, and weighted shift matrices are invariant under $x\mapsto1-x$, so $H$ commutes with reversal of the cell indices. Set

$$
\begin{aligned}
\iota(i)&=1051-i,\qquad H_{ik}=H_{\iota(i),\iota(k)},\\
(H_\pm)_{ik}&=H_{ik}\pm H_{i,\iota(k)}\qquad(0\le i,k\le525),\\
q_i^\pm&=\frac{z_i\pm z_{\iota(i)}}{\sqrt2},\\
z^*Hz&=(q^+)^*H_+q^++(q^-)^*H_-q^-.
\end{aligned}
$$

The transformation is unitary for complex coefficient vectors too. Thus $H$ is positive definite exactly when both real symmetric $526\times526$ matrices $H_+,H_-$ are positive definite; checking only the even block would be insufficient. Apply an ordered $LDL^{\mathsf T}$ decomposition to each block, with unit lower-triangular factors $U^\pm$:

$$
p_i^\pm=(H_\pm)_{ii}-\sum_{k<i}(U_{ik}^\pm)^2p_k^\pm,\qquad
U_{ji}^\pm=\frac{(H_\pm)_{ji}-\sum_{k<i}U_{jk}^\pm U_{ik}^\pm p_k^\pm}{p_i^\pm}\quad(j>i).
$$

Enclose each initial entry in a rational interval with denominator $10^{24}$, rounding outward after each multiplication, square, and division; accumulate sums in increasing index order. Squaring uses the exact range of the square function on the interval, and division is performed only when the denominator has a strictly positive lower endpoint. Interval induction therefore encloses every entry of the exact factorization. All pivot intervals in both blocks have width less than $10^{-8}$. In each indicated index range, every pivot interval has lower endpoint strictly greater than the corresponding integer divided by $10^6$:

| $i$ | $10^6p_i^+>$ | $10^6p_i^->$ |
| --- | --- | --- |
| $0\le i\le49$ | $4$ | $4$ |
| $50\le i\le99$ | $4943$ | $4943$ |
| $100\le i\le149$ | $5135$ | $5130$ |
| $150\le i\le199$ | $4265$ | $4271$ |
| $200\le i\le249$ | $5210$ | $5157$ |
| $250\le i\le299$ | $3419$ | $3410$ |
| $300\le i\le349$ | $9782$ | $9709$ |
| $350\le i\le399$ | $4345$ | $4335$ |
| $400\le i\le449$ | $647$ | $647$ |
| $450\le i\le499$ | $1057$ | $1058$ |
| $500\le i\le525$ | $7$ | $3641$ |

All pivots in both blocks are strictly positive, so $H$ is positive definite. Combining this with the full-space fluctuation estimate and matrix error bounds proves the margin for the entire $\log331$ support class. The unequal-cell mass matrix, all fourteen arithmetic signs, and the primitive correction at $25$ are retained. Reflection certifies both even and odd directions; the fluctuation estimate then covers every complex test function satisfying the support condition. Arbitrary-support positivity remains unproved. [Exact rational verifier and interval certificate](https://github.com/the-omega-institute/trureturing-books/issues/3731#issuecomment-7256973144)

### The Arithmetic Input Still Needed for Arbitrary Support

The exact sliding-window localization, the cost of a fixed margin, and the obstruction for every short window are developed in [CM Weil Localization and Short-Window Obstructions](appendix-b-cm-localization.md). That argument retains the full signed remainder and explains the arithmetic positivity still needed beyond finite support.
