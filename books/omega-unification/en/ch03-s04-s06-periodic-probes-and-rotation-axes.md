# G.4 Periodic Probes and Rotation Axes

The [repeated S-arc readings](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-s-arc-repeated-observations) record a phase modulo its period. Which arithmetic observations survive this identification? After treating rotations about one axis, the calculation compares independent and coupled choices of axes.

## G.4.1 Arithmetic probes on a projective phase {#periodic-ou-projective-periodic-harmonics}

`ARGUED` Which arithmetic probe is a well-defined function of the projective transport phase? Write $F(t)=\mathbb E e^{it\Gamma}$ for the full centered Poisson distribution of signed zero ordinates, with positive weight at each ordinate. We have $|F(t)|<1$ at every fixed $t\ne0$. To see this take $x=e^{|t|}>1$. Landau's fixed-$x$ explicit formula gives

$$
\sum_{0<\gamma\leq T}e^{i|t|\gamma}
=-\frac{\Lambda(x)T}{2\pi\sqrt x}+O_x(\log T),
$$

where $\rho=1/2+i\gamma$ by the classical RH theorem [@thm-ou-ch03-imported-rh]. Here $\Lambda(x)$ vanishes except at integer prime powers. Division by the positive-ordinate count $N(T)\sim T\log T/(2\pi)$ makes the mean tend to zero. The phases therefore cannot all agree. With strictly positive Poisson weights, equality in the complex triangle inequality would require precisely that agreement. The fixed-frequency formula is equation (1) in [Gonek's paper](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf).

`MODEL` In an apparatus that retains only $e^{2i\Phi}$, angles $\Phi$ and $\Phi+\pi$ give the same input. The proposed gain $F(2\kappa\Phi)$ with $\kappa>0$ assigns them different readings already at $\Phi=0$, since $F(0)=1$ and $|F(2\pi\kappa)|<1$. It requires an unwrapped phase or a branch convention. A coupling to the measured chord gives the loss $1-\Re F(2\kappa|\sin\Phi|)$. This is a function of the projective observation, and it vanishes exactly at $\Phi\in\pi\mathbb Z$. For $\Phi=n\pi+h$ with $h\to0$, its leading loss is $A_{\rm P}\kappa|h|\log(1/|h|)$ by the paired-zero cusp. Thus the chord-coupled probe tests the same equality as the projective transport and has a calculable short-angle response.

`MODEL` A different coupling implements the arithmetic phase directly as integer harmonics of the measured circle. Put $\theta=2\Phi$, $Y=\kappa\Gamma$ and write $Y=n+r$, with $n=\lfloor Y\rfloor$ and $0\leq r<1$. Conditional on the sampled ordinate, read the harmonic $N=n$ with probability $1-r$ and $N=n+1$ with probability $r$. This uses only $(e^{i\theta})^N$. Its phase response $H(\theta)=\mathbb E e^{iN\theta}$ is $2\pi$-periodic with nonnegative Fourier weights $\Pr(N=j)=\mathbb E(1-|Y-j|)_+$, where $u_+=\max(u,0)$.

`ARGUED` This is the unique conditional integer law of minimum squared error among those with mean $Y$. Fix the ordinate. The expectation of $(N-n)(N-n-1)$ is nonnegative and gives $\mathbb E[(N-Y)^2\mid Y]\geq r(1-r)$. Equality forces support on the two adjacent integers, and the mean fixes their probabilities. Taylor's remainder for the exponential, with the conditional linear term canceled, gives the distribution-free bounds

$$
|H(\theta)-F(\kappa\theta)|
\leq \tfrac12\theta^2\,\mathbb E[r(1-r)]
\leq\theta^2/8 .
$$

This conditional argument only uses the bounded rounding error. Thus the new circular response retains the full-spectrum short-angle loss with leading coefficient $A_{\rm P}\kappa/2$ multiplying $|\theta|\log(1/|\theta|)$.

At least one positive-weight ordinate has $Y$ nonintegral, since otherwise $F(2\pi\kappa)$ would equal one. Its two neighboring integer modes both have positive weights. Hence $|H(\theta)|=1$ holds exactly at $\theta\in2\pi\mathbb Z$, by equality in the triangle inequality. With this particular unbiased calibration, the periodic arithmetic detector has the same exact identity test as projective transport. Minimum conditional variance singles out the interpolation only within the specified class of integer-valued readouts.

The neighboring modes also certify finite-resolution separation on the whole measured circle. Write $p_j=\Pr(N=j)$ and $B_1=\sum_j p_jp_{j+1}>0$. Expanding the squared visibility into pairs of modes gives

$$
1-|H(\theta)|^2
=\sum_{j,k}p_jp_k[1-\cos((j-k)\theta)]
\geq B_1|e^{i\theta}-1|^2 .
$$

Every term is nonnegative, and the ordered pairs at distance one alone give the lower bound. The coefficient is observable through $B_1=(2\pi)^{-1}\int_0^{2\pi}|H(\theta)|^2\cos\theta\,d\theta$. Thus a squared-visibility loss of at most $\varepsilon$ puts the projective chord within $\sqrt{\varepsilon/B_1}$ of identity. A finite-band preparation retains the same type of bound whenever it keeps a pair of neighboring positive weights, using its own normalized $B_1$.

The first correction introduced by the interpolation is also measurable. The bounded conditional rounding error gives

$$
\lim_{\theta\to0}\frac{H(\theta)-F(\kappa\theta)}{\theta^2}
=-\tfrac12\,\mathbb E[r(1-r)],\qquad
\mathbb E[r(1-r)]=\tfrac16-\frac1{\pi^2}\sum_{j\geq1}\frac{\Re F(2\pi j\kappa)}{j^2}.
$$

For the limit, factor out the unit phasor $e^{iY\theta}$ inside each conditional expectation, then use the preceding quadratic bound and dominated convergence. The second identity is the absolutely convergent Fourier series of $r(1-r)$, extended periodically from $[0,1]$. Truncating the series after $J$ terms gives absolute error at most $1/(\pi^2J)$ in the variance. These relations use the positive Poisson law without requiring a finite second moment for its ordinates.

`MODEL` How does the periodic arithmetic probe compose when a path is split at a junction? Keep the same sampled $Y=n+r$ and write $h_Y(x)=e^{inx}(1-r+re^{ix})$. If both legs use the same rounded integer, the conditional transfer is $h_Y(x+y)$. Independent rounding on the two legs instead gives $h_Y(x)h_Y(y)$. Their exact difference is

$$
h_Y(x+y)-h_Y(x)h_Y(y)
=r(1-r)e^{in(x+y)}(1-e^{ix})(1-e^{iy}).
$$

The difference can thus be tested on a closed out-and-back path with phase increments $x,-x$. With one integer kept through the return its visibility is one. Rounding independently on the two legs while keeping the ordinate gives conditional visibility $1-4r(1-r)\sin^2(x/2)$.

`ARGUED` Repeat this path $m$ times. Keep the ordinate through the experiment and refresh only the rounding on every leg. If $x\to0$ and $mx^2\to\lambda>0$, the mean visibility tends to $\mathbb E e^{-\lambda r(1-r)}$ by bounded convergence. If instead the ordinate and rounding are both redrawn independently on every leg, the visibility is $|H(x)|^{2m}$. Its single-pair loss is asymptotic to $A_{\rm P}\kappa |x|\log(1/|x|)$ for the full centered Poisson preparation. Thus on the preceding quadratic scale it tends to zero. On the finer scale $m|x|\log(1/|x|)\to\lambda$ the latter visibility tends to $e^{-A_{\rm P}\kappa\lambda}$, while the protocol refreshing only the rounding tends to one. The geometric path closes exactly in each case. These different readouts test which random choice persists through the junction.

`ARGUED` Fix the observation section with normal $m=(0,1,2)$ and start at $e_1=(1,0,0)$ on the great circle $C=\{v:\|v\|=1,\ m\cdot v=0\}$. Choose rational $t,h$ with $t^4+5h^2=1$ and $0<|t|<1$. At each tick the endpoint becomes $w=R(v)=t^2v+h(m\times v)$. The turn on the circle has angle $\theta$ with $\cos\theta=t^2$ and $\sin\theta=\sqrt5h$. The actual step is a positive $90^\circ$ rotation about the rational unit axis $a=[t(v+w)+v\times w]/(1+t^2)$. Since $v\cdot w=t^2$, we get $\|a\|=1$ and $a\cdot v=t$. The quarter-turn formula then gives $a\times v+ta=w$. Recompute the axis from the current endpoint at each tick. The path between ticks may leave the section. [One-step construction](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298342225)

First fix the angle and let the observation window grow. If $e^{i\theta}$ were a root of unity, $2t^2$ would be a rational algebraic integer strictly between $0$ and $2$. Its only possible value would be $1$, which is impossible for rational $t$. Thus $\theta/(2\pi)$ is irrational. Vinogradov's equidistribution theorem along the primes gives equidistribution of $p\theta/(2\pi)$ modulo $1$. The equal-weight average of any continuous $f$ over the prime ticks $R^p(e_1)$ therefore tends to the integral of $f$ against normalized arc length on $C$. The result is unconditional. [I. M. Vinogradov, *The Method of Trigonometrical Sums in the Theory of Numbers* (Dover, 2004 reprint of the 1954 edition), Chapter XI](https://books.google.com/books?id=VT0sA-gE6f4C) · [Quantitative interval counts in R. C. Vaughan, *On the distribution of αp modulo 1* (1977), Corollary 2.2, p. 136](https://personal.science.psu.edu/rcv4/personal/Publications/on_the_distribution_of_p_modulo_1.pdf#page=2)

Now fix the integer $N\ge2$ first and choose one reachable angle on the same section for the whole window. The first harmonic satisfies

$$
\sup_{\theta}\left|\frac{1}{\pi(N)}\sum_{p\le N}e^{ip\theta}\right|=1 ,
$$

where the sum runs over primes and $\pi(N)$ counts them. The triangle inequality gives the upper bound. To approach it, take $P=(25/4,75/8)$ on the elliptic curve $y^2=x^3-25x$. At a point with $k=v_2(x)<0$, the curve equation gives $2v_2(y)=3k$. The doubling formula $(x^2+25)^2/(4y^2)$ has valuation $k-2$. The successive doublings of $P$ therefore have strictly decreasing valuations of $x$, so $P$ has infinite order. Choose a convergent subsequence of distinct multiples of $P$ on the compact real projective curve. Differences of consecutive terms approach the identity at infinity, so their affine $x$-coordinates tend to $+\infty$. Put $A=x^2+10x-25$ and $B=x^2-10x-25$. The identity $A^4-B^4=80y^2(x^2+25)^2$ gives a sequence of reachable angles by setting $t=B/A$ and $h=4y(x^2+25)/A^2$, with $0<t<1$ and $t\to1$. At each prime tick in the window, $|e^{ip\theta}-1|\le N|e^{i\theta}-1|$, so the mean can approach $1$ arbitrarily closely. For $N\ge3$ the phases at prime ticks $2$ and $3$ differ, so the modulus stays strictly below $1$ for each allowed angle. [Written proof and exact examples](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299385731)

For example, take $(t,h)=(1/3,4/9)$. In the orthonormal frame $e_1,(m\times e_1)/\sqrt5$ of the section, each tick multiplies the complex coordinate by $(1+4\sqrt{-5})/9$. Write the coordinate at tick $n$ as $(a_n+b_n\sqrt{-5})/9^n$. Starting at $(1,0)$, apply $(a,b)\mapsto(a-20b,4a+b)$ to get real parts $-79/81$ and $-239/729$ at ticks $2$ and $3$. Thus the real part of the first harmonic at $N=3$ is $-475/729$.

`ARGUED` On the same section, write $z=t^2+i\sqrt5\,h$ and let $D$ be the least common denominator of $t^2,h$. Fix $A>0$. For each $N$, consider all reachable angles with $D\le N^A$, holding the chosen angle fixed throughout the window. As $N$ grows, the fraction of prime ticks in a half-open arc approaches its normalized length uniformly over these angles and all half-open arcs. This is unconditional. The slow turns above let the first-harmonic modulus exceed any fixed threshold $0<\varepsilon<1$ in each finite window. The least denominator $D_{\min}(N,\varepsilon)$ for which the modulus is at least that threshold satisfies $D_{\min}(N,\varepsilon)/N^A\to\infty$ for every fixed $A>0$. [Derivation of the arc limit and least-denominator bound](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300890938)

If the mean of a fixed harmonic $k$ stays bounded away from zero in modulus along a sequence of growing windows, prime exponential-sum estimates first put the phase of $z^k$, in turns, close to a rational with small denominator. The Ramanujan factor in the Siegel–Walfisz main term restricts these denominators to a finite set. Thus $z$ must lie within $O((\log N)^{20}/N)$ of one of finitely many roots of unity. Taking $t>0$, send $z$ to $(-5t^2,25th)$ on the same elliptic curve. Each relevant root of unity gives an algebraic point on the curve. The distance between the two curve points is at most a constant times the square root of the chord distance on the circle. The logarithmic height of the rational point's $x$-coordinate is at most $\log(5D)$. After fixing the root along a subsequence, Siegel's approximation theorem for elliptic curves makes the logarithm of the inverse distance $o(\log N)$, though the approximation requires at least $(\tfrac12-o(1))\log N$. This argument gives an asymptotic limit. It supplies no computable uniform starting window for a prescribed tolerance or denominator budget, even with the GRH counting estimate below. Every fixed harmonic therefore tends to zero uniformly, and the Erdős–Turán inequality turns these limits into a bound for all arcs. [Montgomery and Vaughan, *Multiplicative Number Theory II: Primes and Sieves*, linked Penn State MATH 571 course edition, Lemma 18.2 and equation (18.7)](https://personal.science.psu.edu/rcv4/571s25/montgomery-vaughanII.pdf#page=120) · [Silverman, *The Arithmetic of Elliptic Curves*, 2nd ed. (2009), Theorem IX.3.1](https://www.math.ens.psl.eu/~obenoist/refs/Silverman.pdf#page=290) · [Erdős–Turán inequality, Theorem F.3](https://personal.science.psu.edu/rcv4/571s25/montgomery-vaughanII.pdf#page=386)

For the major-arc count, classical Dirichlet GRH also supplies a route to a square-root error bound. The statement `LFunction_eq_zero_re` puts the zeros of Dirichlet $L$-functions in the open critical strip on the line with real part $1/2$. With that input, Ernvall-Hytönen and Palojärvi’s Corollary 2 gives an error of $O(\sqrt u\log N)$ for the number of primes up to $u$ in each reduced residue class modulo $q$ once $N$ is large, for $3\le q\le(\log N)^{20}$ and $\sqrt N\le u\le N$. The residue-class bound comes from the paper’s written proof. Partial summation, the passage to the elliptic curve, and the uniformity over all arcs are likewise written derivations. [Dirichlet GRH in §3.1](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Ernvall-Hytönen and Palojärvi, *Explicit bound for the number of primes in arithmetic progressions assuming the Generalized Riemann Hypothesis*, arXiv v4 (2022), Corollary 2](https://arxiv.org/pdf/2003.01925v4#page=2)

Here the endpoints at integer prime ticks carry equal weights. The character reading modulo $3$ for a fixed native bilateral gate uses prime powers with weights $\Lambda(p^k)=\log p$. Classical RH and Dirichlet GRH [@thm-ou-ch03-imported-rh] control the corresponding zero terms in its explicit formula. The derivation appears in [Prime Frequencies and Clock Filtering](ch03-s04-s04-prime-frequency-clock-filters.md). [Original worked example](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298667721)

### How can two observed cell labels select a Dirichlet character? {#ou-chair-two-label-gram-characters}

`MODEL` Keep the root's oriented origin and equatorial frame in the nested Chair44 corner supertiles. At shell index $n$, read the unit cell with lower corner $(1,1,n)$. Number the cells from $n=0$ and keep the odd shells. Assign nonnegative rational gains $u,t,v$ to labels $21,78,83$, respectively. Write $f(n)$ for the gain, with zero at even indices. Read the label at the original integer shell and feed the scales $n$ and $1/n$ into the same Gram pivot $[1:1:r]$. Add its two readings $w(r)=2/(r^2+2)$ and subtract the limiting background $1$. [Cell registration](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.md#one-chair44-label-reads-the-identity-class-for-four-dirichlet-functions) · [Gain setting](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7373188271) · [Reciprocal readout](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372960360)

`CERT` On this registered column, the substitution table keeps the four coarse states within that set as it reads the higher bits. Enumerating the lowest three bits from each of the four states gives the same period-eight word $(27,21,22,83,27,78,77,83)$. [Four-state input table](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.md#period-from-the-original-substitution) · [Exact check of the lowest three bits](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.py#L17-L31)

`ARGUED` Putting the terms over a common denominator gives the paired weight $h(n)=w(n)+w(1/n)-1=3n^2/((n^2+2)(2n^2+1))=3/(2n^2)+O(n^{-4})$. [Paired weight identity](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372960360)

`ARGUED` The gains on residues $1,3,5,7$ are $(u,v,t,v)$. Orthogonal projection onto the odd sign rows of the principal character $\chi_0$ modulo eight and of $\chi_{-4},\chi_8,\chi_{-8}$ gives coefficients $(u+2v+t,u-2v+t,u-t,u-t)/4$, in that order. All characters are zero on even arguments. Write $c_0$ for the first coefficient and define

$$
E_f(x)=\sum_{n>x}\Lambda(n)f(n)h(n)-\frac{3c_0}{2x}.
$$

For a fixed nonzero gain setting with $u\ge t$ and $u+t\ge2v$, each bound $E_f(x)\ge-Cx^{-3/2}\log^2(2x)$ and $E_f(x)\le Cx^{-3/2}\log^2(2x)$ is individually equivalent to the critical-line condition for every associated primitive $L$-function whose coefficient is positive. Each bound asks for some $C>0$ and all sufficiently large real $x$. If both gain inequalities are strict, all four coefficients are positive. Substituting $(u,t,v)=(3,1,2)$ gives zero coefficient to the conductor-four character. Substituting $(1,1,0)$ gives zero coefficients to both conductor-eight characters. [Gain range and boundary derivation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7373188271)

`ARGUED` For the forward estimate, the fixed-modulus explicit formula estimates the prime-power sum, and partial summation gives the tail estimate. For the converse, extract the logarithmic derivatives from the leading term of the paired weight. Their residues at shared zeros add with the same sign. Put $y=s+2$. On the real axis, positive block sums give nonvanishing for the three nonprincipal $L$-functions. The principal $L$-function modulo eight is $(1-2^{-y})\zeta(y)$. The Euler product gives nonvanishing for $y>1$, and the alternating $\eta$ series gives nonvanishing for $0<y<1$. Centering cancels the principal pole at $y=1$. Apply Landau's nonnegativity theorem for the real abscissa of convergence to either compensated sign of the error, and use the primitive functional equations to obtain the critical-line condition. [Proof of the one-sided criterion](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7373188271) · [Frozen Dirichlet critical-line theorem](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)

`MODEL` To select the two conductor-eight characters separately, let a filter read the labels at odd shell index $n$ and at $n+2$, in that order. The two filters accept only $\{(21,83),(83,21)\}$ and $\{(21,83),(83,78)\}$, respectively. An accepted pair gets gain one and every other pair gets gain zero. Both the von Mangoldt weight $\Lambda(n)$ and the paired weight $h(n)$ use the original index $n$. [Two-cell readout model](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7373342734)

`CERT` Use the registered period-eight word $(27,21,22,83,27,78,77,83)$ as input and enumerate the ordered pairs on $1,3,5,7\bmod8$. At offset two the pairs are $(21,83),(83,78),(78,83),(83,21)$, in that order. At each of offsets zero and one, residues $3$ and $7$ give the same pair. Periodicity extends the enumeration to every odd shell on this registered column. [Fixed periodic word and certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.md) · [Exact recomputation in the comment's final Python block](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7373342734)

`ARGUED` With the first label read at $n$, two cells is therefore the shortest forward offset that resolves all odd classes. On the same periodic word, the filters select residues $\{1,7\}$ and $\{1,3\}$, with respective indicators $g=(\chi_0+\chi_8)/2$ and $g=(\chi_0+\chi_{-8})/2$. Both principal coefficients are $1/2$, so subtract $3/(4x)$ from the tail $\sum_{n>x}\Lambda(n)g(n)h(n)$. Both character expansions have nonnegative coefficients, so the explicit formula and Landau argument above apply. Either one-sided bound is individually equivalent to the conjunction of classical RH and the critical-line condition for the selected primitive conductor-eight function. With frozen classical RH as input, each bound is equivalent to the selected primitive function's critical-line condition. [Filters and masks](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7373342734) · [Real-axis check for the principal character and Landau argument](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.md#a-positive-arc-dirichlet-criterion-from-the-observed-label) · [Frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

### Can a finite prime menu provide a uniform separation margin? {#periodic-ou-finite-prime-margin}

`MODEL` Fix finitely many distinct primes $P=\{p_0,\ldots,p_d\}$ and retain only the phase ratios $F_j(\gamma)=e^{4i\gamma\log(p_j/p_0)}$ at a common positive ordinate $\gamma$. Compare two ordinates by the maximum chord distance over all pairwise phase ratios:

$$
D_P(\gamma,\gamma')=\max_{p,q\in P}\left|e^{4i(\gamma-\gamma')\log(p/q)}-1\right|.
$$

`ARGUED` Let $\Omega_+$ be the set of distinct positive ordinates of actual nontrivial zeros. The zero count is finite at bounded height, whereas the asymptotic $N(T)\sim T\log T/(2\pi)$ used at the start of this section is unbounded; hence $\Omega_+$ is unbounded. For every $\varepsilon,L>0$ and $H\geq0$, there are $H<\gamma<\gamma'$ in $\Omega_+$ with $\gamma'-\gamma>L$ and $D_P(\gamma,\gamma')<\varepsilon$. Simplicity is unnecessary. This compactness step also does not require RH, although the spectral clock above retains the classical RH input.

Choose an integer $Q>4\pi/\varepsilon$ and divide each baseline phase argument into $Q$ half-open intervals, giving $Q^d$ boxes. One box has an unbounded set of ordinates as its preimage: otherwise the union of finitely many bounded preimages would be bounded. Choose $\gamma>H$ in this box and then $\gamma'>\gamma+L$ in the same box. Each baseline phase chord is strictly less than $2\pi/Q$. Every pairwise ratio is a quotient of two baseline phases, so its chord difference is at most the sum of the two baseline chord differences, strictly less than $4\pi/Q<\varepsilon$. This proof gives no effective upper height for the pair. [Finite phase boxes on actual zero ordinates](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7357742199)

`ARGUED` Exact identification can still hold. With three distinct primes, the two baseline complex phases are already injective on real ordinates. Equal readings make the ordinate difference produce whole turns at both $4\log(p_1/p_0)$ and $4\log(p_2/p_0)$. A nonzero difference would make their logarithmic ratio rational, contradicting unique factorization for distinct primes. Thus a finite catalogue of distinct positive ordinates can have a positive minimum separation, while the infimum over all actual ordinates is zero, even after imposing any height threshold and a gap exceeding $L$. This limits the global noise tolerance of the specified finite menu. It does not limit the identification of finite timing records by the full spectral average below, or provide an error bound for the original throat probabilities.

### Which Dirichlet functions can one decorated Chair44 label observe? {#ou-chair-column-dirichlet-criterion}

`MODEL` On the positive corner column of the nested native Chair44 supertiles register each octant shell $v_n=(1,1,n)$ to the unit cell with that lower corner. Across a change of tile transport the root point and both oriented equatorial basis vectors. The signed determinant then reads $n$, and the short arc from $v_n$ to $v_{n+1}$, multiplied by $\sqrt2$, is $A_n=\int_n^{n+1}2/(t^2+2)\,dt$. Actual contact poses preserve these measurements. On native panel 16 two legal neighbors share all eight complementary relief features while expressing the root normal in opposite local directions. The choice of root and the neighbor registration specify the observation. [Actual contact geometry and strict integer identities](https://github.com/the-omega-institute/trureturing-experiments/blob/afd4dc75fc86b54d9e177b9765ab32eb5d2a997b/experiments/ch39-omega-research/replay/native-axis-order/chair-contact-shells.md) · [Octant shell construction](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7370393542)

`CERT` At every level above the lowest, the two horizontal digits of the column are zero. According to the pinned substitution data the four reachable parent labels are $21,22,77,78$. Their respective pairs of children for vertical digit zero or one are $(21,22),(78,77),(78,77),(21,22)$. At the lowest level both horizontal digits are one, giving $(27,21),(22,83),(77,83),(27,78)$. The last three substitutions send every coarser state to the eight-periodic column word

$$
(27,21,22,83,27,78,77,83).
$$

Starting at $n=0$, label $21$ therefore means precisely $n\equiv1\pmod8$. In a fresh strict Lean 4.35.0 kernel, the finite automaton roots `Omega.ChairColumn.period_eight` and `Omega.ChairColumn.label_identity` replay through $49$ declarations with zero axioms. The imported modules are `OmegaInit.Prelude`, `OmegaInit.Core` and `OmegaChairColumn`. The computation of its table uses the original geometry. [Certificate, table and replay](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.md) · [Proof roots](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/OmegaChairColumn.lean) · [Replay entry](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/ReplayChairColumn.lean) · [Strict proof sources under `strict/OmegaInit`](https://github.com/the-omega-institute/trureturing/tree/3c2b40898227cb21e1bb59aaa3060dec83c488d8/strict/OmegaInit) · [Clean build and complete Column replay](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7377348993) · [Transition table](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.py)

`ARGUED` Weight the observed positive arcs by $\Lambda(n)$ and keep only label $21$. Set

$$
E(x)=\sum_{n>x,\,n\equiv1\bmod8}\Lambda(n)A_n-\frac1{2x}.
$$

Each of the two bounds $E(x)\ge-Cx^{-3/2}\log^2(2x)$ and $E(x)\le Cx^{-3/2}\log^2(2x)$, for some $C>0$ and all sufficiently large $x$, is equivalent to the condition that all nontrivial zeros of the four primitive Dirichlet functions associated with the characters modulo eight lie on $\Re u=1/2$. The frozen Dirichlet result in [@thm-ou-ch03-imported-rh] supplies the analytic input for the forward estimate. The fixed-modulus progression estimate and partial summation give the stated error. Replacing $2/(n^2+2)$ by the measured arc changes the tail by $O(x^{-2})$.

For the converse extend the four characters by zero on even integers. Their sum at an odd integer is four times the label indicator. In the Dirichlet transform of the weighted arcs, the singular part is $-\tfrac12\sum_{\chi\bmod8}L'(s+2,\chi)/L(s+2,\chi)$, since $A_n=2n^{-2}+O(n^{-3})$. Zeros in common add their multiplicities. The three nonprincipal sign rows at $1,3,5,7$ have positive block sums against $t^{-u}$ for real $u>0$, by monotonicity for $(1,-1,1,-1),(1,1,-1,-1)$ and strict convexity for $(1,-1,-1,1)$. For the principal character, $L(u,\chi_0)=(1-2^{-u})\zeta(u)$. The factor $1-2^{-u}$ is positive for real $u>0$. The alternating eta series gives $\zeta(u)<0$ for $0<u<1$, and the Euler product gives $\zeta(u)>0$ for $u>1$. Subtracting $1/(2x)$ cancels the principal pole at $s=-1$, and the Mellin transform is regular on the real interval $s>-3/2$. Under either one-sided bound, Landau's positivity argument applied to the compensated error extends its holomorphy throughout $\Re s>-3/2$. An off-line zero to the right would leave a pole there. Functional-equation symmetry gives the critical-line conclusion. This equivalence uses the registered shell, its observed label, the von Mangoldt weight and the positive arc. [Detailed transform and real-axis check](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.md) · [One-sided tail method](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7369913243) · [Research and verification](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362754846)

The paired Gram readout uses the same period-eight column word and the same one-sided Landau converse. The gains on labels $21,78,83$ are $(u,t,v)=(1,0,0)$, so only the class $n\equiv1\pmod8$ contributes. For the paired weight $h(n)=3n^2/((n^2+2)(2n^2+1))$, define its centered tail by $E_f(x)=\sum_{n>x,\,n\equiv1\bmod8}\Lambda(n)h(n)-3/(8x)$. Since $h(n)-\tfrac34 A_n=O(n^{-3})$, the Chebyshev bound gives $E_f(x)=\tfrac34 E(x)+O(x^{-2})$ at this gain. The lower bounds for the two readouts are therefore equivalent, as are the upper bounds. [Paired Gram gains and conductor selection in PR #5582](https://github.com/the-omega-institute/trureturing-books/blob/bbb39451f9d2221b799bc948923919650fb8e4fd/books/omega-unification/en/ch03-s04-s06-periodic-probes-and-rotation-axes.md?plain=1#L85-L107)

### What can a spectral clock recover from intermediate time markers? {#periodic-ou-finite-timed-markers}

`MODEL` Give the two routes a common time origin and rate. At elapsed times $t_j$ let the instrument add known complex amplitudes $c_j$ to its record. Combine all amplitudes at a repeated time to obtain a finite measure $\mu=\sum_j c_j\delta_{t_j}$. In one comparison both routes use the same signed zero ordinate $\Gamma$ from the centered Poisson preparation, which gives positive mass to every ordinate. A phase-stable instrument returns $A_\mu(\Gamma)=\sum_j c_j e^{i\Gamma t_j}$. An intensity instrument returns $|A_\mu(\Gamma)|^2$. Compare either pair of returns at the common ordinate before averaging the squared difference. The [phase transport at a right junction](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-right-phase-transport) supplies the direct and broken routes compared below.

`ARGUED` The coherent comparison has zero mean-square difference exactly when the two finite measures coincide. For distinct real times $s_j$ and complex $b_j$, the frozen classical RH input and Landau's fixed-frequency estimate from the beginning of this section imply
$$
\frac1{N(T)}\sum_{0<\gamma\le T}\left|\sum_j b_j e^{i\gamma s_j}\right|^2
\longrightarrow\sum_j |b_j|^2 .
$$
Indeed for $s_j\ne s_k$ the cross term involves a phase sum of size $O_{s_j-s_k}(T)$, while $N(T)\sim T\log T/(2\pi)$ counts the positive ordinates with multiplicity. Zero mean-square difference under the Poisson weights forces equality at every ordinate. Applying this limit to the atoms of $\mu-\nu$ proves the claim. [Landau estimate for the spectral phase](#periodic-ou-projective-periodic-harmonics) · [Frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis)

For the intensity comparison, define $\widetilde\mu(E)=\overline{\mu(-E)}$. The intensity is the amplitude of $\mu*\widetilde\mu$, with coefficients $c_j\overline{c_k}$ at differences $t_j-t_k$. The same proof shows that zero mean-square intensity difference is equivalent to equality of the two autocorrelation measures. If one direct arc and two orthogonal legs have common endpoints and duration $T$, identical markers only at times $0,T$ give identical readings in both channels. A positive marker at the junction $0<s<T$, together with positive endpoint markers, creates the positive lag $s$ in the two-leg autocorrelation. The direct record has only the lags $0,\pm T$, so the intensity channel also distinguishes the marked junction. On a regular time grid, the expansion of the squared modulus into pairs also has a frozen Lean proof. [Finite-signal autocorrelation identity](lean:D5/S0/Asymptotics/Interference/FiniteAutocorrelation.finite_autocorrelation_normSq)

`CERT` Longer time lists can share every lag. Take unit amplitudes at the times in either of Bloom's two sets, scaled by any $\varepsilon>0$,
$$
\varepsilon(0,1,4,10,12,17),\qquad
\varepsilon(0,1,8,11,13,17).
$$
Both have the positive differences $\varepsilon\{1,2,\ldots,13,16,17\}$, each once. They have common endpoints, and reflection about the temporal midpoint does not map one list to the other. Their intensities agree at every frequency.

`ARGUED` The unweighted positive-zero average of their squared amplitude difference tends to $6$ for every fixed $\varepsilon>0$, since exactly six coefficients of the difference measure have magnitude one.

`CERT` At $\varepsilon=1/7$, evaluating at the first positive zero with $192$-bit intervals gives an amplitude separation in $(2.25904,2.25906)$.

`ARGUED` For the centered Poisson law write $1-\Re F(t)\sim c|t|\log(1/|t|)$ as $t\to0$. If $d_i$ are the signed coefficients at the unscaled times $x_i$, then $\sum_i d_i=0$ and $-\sum_{i,j}d_i d_j|x_i-x_j|=12$. Expanding the weighted mean square over these finitely many delays gives a separation of $12c\varepsilon\log(1/\varepsilon)(1+o(1))$ as $\varepsilon\downarrow0$. These two finite timing records illustrate the readout ambiguity without requiring prescribed native paths through all six times. [Bloom's six-point example](https://www.sciencedirect.com/science/article/pii/0097316577900139) · [Poisson clock at short delays](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)

### How much exposure must the origin receive to keep one spinor sign for the whole record? {#ou-common-lift-origin-attention}

`MODEL` Compare one direct route with two orthogonal legs and retain readings at departure, the junction, and arrival. Suppose both routes share one signed zero $\gamma$ per comparison and their calibrated relative phases are $0,y,2y$, with $y=s\gamma$ and relative clock delay $s$ per interval. Give the three exposures nonnegative weights $a,b,c$ summing to one. The observer can choose one sign for the whole record. With $A(y)=a+b\cos y+c\cos(2y)$, the weighted squared chord is $2(1-A)$ for the positive sign and $2(1-|A|)$ for the better sign. Thus the positive sign is always optimal exactly when $A(y)\ge0$ at every phase. At $y=2\pi/3$ both nonconstant cosines equal $-1/2$, so $a\ge1/3$. The weights $(a,b,c)=(1/3,4/9,2/9)$ attain this bound because $A(y)=(1+2\cos y)^2/9$.

::: {.proposition #prop-ou-common-lift-origin title="Least origin weight for equally spaced readings" lean="D5/S3/Geometry/UnitQuaternions/Holonomy/PositiveLagFrameDesign.common_lift_origin_floor D5/S3/Geometry/UnitQuaternions/Holonomy/PositiveLagFrameDesign.common_lift_origin_equality"}
Let $n\ge1$ and let $a_0,\ldots,a_n$ be nonnegative weights summing to one. If $A(y)=\sum_{k=0}^n a_k\cos(ky)$ is nonnegative on the real line, then $a_0\ge 1/(n+1)$. Equality holds precisely for $a_0=1/(n+1)$ and $a_k=2(n+1-k)/(n+1)^2$ for $1\le k\le n$.
:::

Average $A$ at the $n+1$ equally spaced phases $2\pi j/(n+1)$. Every nonconstant harmonic averages to zero, giving mean $a_0$. The value at phase zero is one and the other values are nonnegative, proving the bound. At equality the other $n$ phases are minima where both the value and the derivative vanish. Write $A$ as a Laurent polynomial in $z=e^{iy}$ and multiply by $z^n$. The resulting polynomial of degree at most $2n$ has at least a double root at each nontrivial $(n+1)$st root of unity. Its value at $z=1$ is one, so these conditions determine it uniquely. Expanding $\left|(1+e^{iy}+\cdots+e^{iny})/(n+1)\right|^2$ gives the stated coefficients and verifies nonnegativity.

How can the 64 gate addresses of §38.18 schedule eight readings? Number the three bits on each side in the same order to obtain $i,j\in\{0,\ldots,7\}$. Use each ordered address once and assign it to reading $|i-j|$. The eight readings receive $(8,14,12,10,8,6,4,2)$ addresses and attain $a_0=8/64$. The assignment of an address difference to an exposure time is a choice of clock calibration. The same Fejér kernel enters the Mangoldt positivity criterion in Chapter 3. [Fejér gap criterion](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap) · [Lean count of the addresses per reading](lean:D5/S3/Geometry/UnitQuaternions/Holonomy/PositiveLagFrameDesign.eight_exposure_address_counts) · [Lean proof of the normalized schedule and its sharp origin weight](lean:D5/S3/Geometry/UnitQuaternions/Holonomy/PositiveLagFrameDesign.eight_exposure_schedule_attains)

The complete centered Poisson zero clock can detect when the sign choice matters. If $A$ is negative on an open interval, fixing the positive sign incurs an extra mean loss $4\mathbb E\max(0,-A(s\gamma))$. For any fixed $s\ne0$, the Landau estimate in this section makes the zero-counting mean of $e^{ims\gamma}$ tend to zero for every nonzero integer $m$. By Weyl's criterion the phases $s\gamma$ are equidistributed modulo $2\pi$. Some positive-weight zero therefore lies in the interval and the extra loss is strictly positive. A finite catalogue can see only positive scores near the origin for a whole interval of short delays. [Landau estimate](#periodic-ou-projective-periodic-harmonics)

### Can total intensity detect direction after the zero label and sign are erased? {#ou-broadband-current-readout}

`MODEL` Move a little probability around the trigram triangle $0\to1\to2\to0$ and subtract the same amount on its reverse edges. Both endpoint marginals and every address-pair cosine reading stay fixed. Specifically, let the joint law $P_{ij}$ have uniform left and right marginals, $P_{ii}=1/64$, and $P_{ij}+P_{ji}=1/32$ for $i\ne j$. The directed differences $D_{ij}=P_{ij}-P_{ji}$ balance at each vertex. Their 21 independent coordinates are $d=(D_{ij})_{1\le i<j\le7}$. Each coordinate carries flow around $0\to i\to j\to0$, and balance determines the seven remaining edges. All 21 coordinates admit independent small changes near the uniform joint law.

Set the clock times to $t_i=2^i-1$ for $0\le i\le7$. At each signed zero ordinate $\gamma$ the observer coherently sums the address amplitudes $A=\sum_{ij}P_{ij}e^{i(t_j-t_i)\gamma}=C+iB$. The specified symmetric weights determine the real part $C$. The imaginary part is $B=\sum_e d_e f_e$, where cycle $e=(i,j)$ contributes $f_e(\gamma)=\sin(t_i\gamma)+\sin((t_j-t_i)\gamma)-\sin(t_j\gamma)$. Transposing $P$ reverses $B$ and preserves the intensity $C^2+B^2$ at every ordinate. Now allow the instrument to add a calibrated reference amplitude on the same draw before averaging the intensity over the complete centered signed Poisson zero clock of width $1/2$.

::: {.proposition #prop-ou-broadband-intensity title="Total intensity readings needed to recover directed differences" status="written-proof" proof="pf-ou-broadband-intensity" source="Omega Unification G.4, coherent reference intensities" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/1560"}
In this model, fix the coherent references in advance and measure one total intensity per reference. The minimum number of readings for unique recovery of every feasible $d$ is 21.
:::

::: {.proof #pf-ou-broadband-intensity}
Put $G_{eh}=\mathbb E[f_e f_h]$. All positive lags $t_j-t_i=2^i(2^{j-i}-1)$ are distinct, so each cycle has a frequency on its edge away from the origin that no other cycle uses. The $f_e$ are linearly independent. Every nonzero real linear combination is a trigonometric polynomial that is nonzero on an open interval. The Landau estimate and Weyl's criterion give equidistribution of the positive ordinates modulo $2\pi$. Each positive ordinate has positive Poisson weight, proving that $G$ is positive definite. [Landau estimate](#periodic-ou-projective-periodic-harmonics)

The reference $-i\sum_e r_e f_e$ yields $I_r=\mathbb EC^2+(d-r)^TG(d-r)$. Each $i\sin(k\gamma)$ is half the difference of two opposite-delay amplitudes. Translating the signal and reference together makes every delay nonnegative. Using standard coordinate vectors choose $r_1=e_1$ and $r_j=e_1+e_j$ for $2\le j\le21$. Suppose two feasible currents $d,d'$ give the same readings. Write $\bar d=(d+d')/2$ and $q=G(d-d')$. The intensity differences give $(\bar d-r_j)^Tq=0$. Subtracting the first equation gives $q_j=0$ for $j>1$. Since $|\bar d_1|\le1/32$, the first equation gives $q_1=0$, hence $d=d'$. Conversely, all fixed additive coherent references give intensities with the same quadratic part $d^TGd$. At an interior feasible point, fewer than 21 readings admit a nonzero direction in which all their linear variations vanish. Two sufficiently small opposite displacements have equal quadratic increments and therefore give identical intensities.
:::

`CERT` A partial Gram matrix formed with the first 2,469 positive ordinates and their full-spectrum pair weights has smallest eigenvalue greater than $427801/4194304$ by interval Cholesky factorization. The omitted matrices are positive semidefinite, so the complete matrix satisfies $\|G^{-1}\|_2<9.805$. This bounds error amplification from the linear readings $Gd$ to the directed differences. For the raw intensities above, if each reading differs by at most $\epsilon$ between two feasible models, the same difference equations give $\|d-d'\|_2\le45.31\epsilon$. [Error derivation](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7432415218) · [Interval replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7432440446)

## G.4.2 From a single phase axis to arbitrary frame rotations {#periodic-ou-periodic-so3-extension}

For the comparison of one turn with two, start with the [native words and constant-speed clock](#periodic-ou-native-orthogonal-turn-clock), then apply the [spinor-sphere right-angle criterion](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner) to a particular input. When the two legs have different observers, the [cost of coupling their axis laws](#periodic-ou-axis-law-transport) quantifies the residual loss.

`ARGUED` Let an axis probe have response $H(\theta)=\sum_{j\in\mathbb Z}p_j e^{ij\theta}$ with nonnegative weights summing to one. When can these same readings describe rotations about every axis through a continuous, conjugation-invariant positive-definite function $K$ on $SO(3)$? Positive definiteness requires the matrix with entries $K(A_i^{-1}A_j)$ to be positive semidefinite for every finite list of frame rotations. The extension exists exactly when

$$
p_{-j}=p_j,\qquad p_j\geq p_{j+1}\quad(j\geq0).
$$

When it exists it is unique, since every rotation is conjugate to one on the calibrated axis.

Indeed a normalized central positive-definite function on a compact group is a probability mixture of normalized irreducible characters. The integer-spin $\ell$ character of $SO(3)$ restricted to one axis is $\chi_\ell(\theta)=\sum_{j=-\ell}^{\ell}e^{ij\theta}$. These are the compact-group character expansion and the rotation character formula, respectively. [Compact-group expansion, Proposition 4.1](https://www.jstage.jst.go.jp/article/jmath/60/4/60_4_1187/_pdf) · [Rotation characters, equation (1.2.1)](https://math.berkeley.edu/~fengt/249C_2017.pdf)

If $w_\ell$ is the mixture weight of $\chi_\ell/(2\ell+1)$, the axis weights are $p_j=\sum_{\ell\geq|j|}w_\ell/(2\ell+1)$. Conversely set $w_\ell=(2\ell+1)(p_\ell-p_{\ell+1})$. Under the displayed conditions these are nonnegative, the axis sum telescopes back to each $p_j$, and summing over $j$ gives total mixture weight one. For the rounded paired-zero law of the preceding experiment, let $\gamma_1$ be the least positive ordinate. Whenever $\kappa\gamma_1\geq1$, the sampled integer has $p_0=0$ and some nonzero mode has positive weight. This axis calibration consequently has no central positive-definite extension at that gain. An apparatus retaining an oriented reference axis can still implement its circle response.

`MODEL` An isotropic preparation can instead use the rounded harmonic to select a whole angular momentum multiplet. Sample the signed ordinate, perform the preceding unbiased rounding of $Y=\kappa\Gamma$ to $N$, and set $L=|N|$. Give the $2L+1$ magnetic modes equal weights. A frame rotation of principal angle $\theta$ then has response

$$
K(\theta)=\mathbb E\!\left[\frac{1}{2L+1}\sum_{j=-L}^{L}\cos(j\theta)\right].
$$

This is central and positive definite by its character mixture. With $c=\mathbb E[\mathbf1_{\{L\geq1\}}/(2L+1)]>0$, the terms $j=\pm1$ alone give $1-K(\theta)\geq2c(1-\cos\theta)$. The relative return of two arbitrary frame transports therefore gives unit response precisely when the transported rotations agree.

`ARGUED` The isotropic coupling changes the short-angle coefficient of the paired-zero projection. Put $\operatorname{sinc}(x)=\sin(x)/x$, with value one at zero. The normalized character is $\operatorname{sinc}((L+1/2)\theta)/\operatorname{sinc}(\theta/2)$. Since $|L+1/2-|Y||\leq3/2$ and $\operatorname{sinc}(x)=\int_0^1\cos(ux)\,du$ is Lipschitz, the numerator after averaging differs from $\int_0^1\Re F(\kappa u\theta)\,du$ by $O(|\theta|)$. The denominator is $1+O(\theta^2)$. Integrating the paired-zero cusp gives

$$
1-K(\theta)\sim \frac{A_{\rm P}\kappa}{4}\,|\theta|\log(1/|\theta|).
$$

Indeed $\int_0^1u\,du=1/2$ and $u\log(1/u)$ is integrable. Compared at the same gain, the equiweighted multiplet gives half the axial coefficient. Doubling $\kappa$ in this multiplet preparation matches the axial leading coefficient. The complete rotation response still depends on which preparation is used.

`MODEL / ARGUED` Can this paired-zero instrument read the order of the two calibrated corner transports? Suppose an unknown reduced word $W$ has length at most $d\ge1$. Compare it with each candidate $V$ by applying the inverse reference transport in the same frame and measuring $K(V^{-1}W)$. A correct candidate gives $1$. For a different word the relative principal angle is at least $a_d=2\arcsin(17^{-d})$, by the integer quaternion separation. Reading each arm separately can lose the order, as the example of $AB$ and $BA$ below shows. [Recovering the two-corner word from its frame](ch02-quaternion-clocks-and-haar-zeros.md#ou-norm17-corner-decoding)

Define $m_d=\min_{a_d\le\theta\le\pi}(1-K(\theta))$. The $j=\pm1$ modes give the explicit bound $m_d\ge4c\,17^{-2d}$. At fixed positive gain the full paired-zero multiplet gives a stronger asymptotic. With $C=A_{\rm P}\kappa/4$ as above,
$$
m_d\sim 2C\,d\log(17)\,17^{-d}.
$$
Indeed the loss is strictly positive away from zero. Near zero it is asymptotic to $C\theta\log(1/\theta)$, whose leading term is increasing there. Bounding the loss above at $a_d$ and below on $[a_d,\pi]$ gives the claimed equivalent. This minimizes over all angles in the interval, and supplies a lower bound for the actual catalogue. At fixed finite height keep whole multiplets, with positive probability of at least one $L\ge1$. This retains both $j=\pm1$ with positive weight, giving a strictly positive loss throughout $(0,\pi]$. Then $\mathbb E j^2>0$ and the corresponding minimum satisfies $m_d\sim 2\mathbb E j^2\,17^{-2d}$ by Taylor expansion.

For words of length at most one, the empty word and four letters give exactly three nonzero relative angles, $\phi=2\arctan(1/4)$, $2\phi$ and $2\arccos(16/17)$. The last comes from the inner product $16/17$ of lifts on different axes. Calibrating the losses at these three angles gives the exact catalogue minimum.

For a detector with click probability $(1-K)/2$ and independent repeats on each comparison, a correct reference never clicks. Retain every candidate with zero clicks after $r$ trials. There are $M=2\cdot3^d-1$ reduced words including the empty one. A union bound puts the probability of retaining any wrong one at most $(M-1)\exp(-r m_d/2)$. For a fixed error target, $O(17^d)$ trials **per reference** suffice in the full preparation, with $O(d\,17^{2d})$ sufficient at fixed finite cutoff. These guarantees use the specified detector without background clicks. The constants depend on the gain and the preparation.

### Does folding the actual zero ordinates at the principal angle preserve positive definiteness? {#periodic-ou-finite-zero-angle-fold}

`MODEL` Retain the positive zeta ordinates through a finite height and combine repetitions into weights $w_j>0$. The [frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) fixes the real part of the zeros. Their ordinates $\gamma_j$ and the chosen gain $g>0$ give the distinct frequencies $\lambda_j=g\gamma_j$. Feed the principal angle $\theta(t)=\arccos(\cos t)$ of a rotation about one fixed axis into the unrounded spectrum. The response $K(t)=c+\sum_jw_j\cos(\lambda_j\theta(t))$ is periodic and agrees with the original cosine sum, including its constant $c$, throughout $|t|\le\pi$.

`ARGUED` For any integer $n>\max_j\lambda_j$, the complex Fourier coefficient is
$$
 \widehat K(n)=\frac1\pi\int_0^\pi K(t)\cos(nt)\,dt
 =\frac{(-1)^n}{\pi}\sum_j\frac{w_j\lambda_j\sin(\pi\lambda_j)}{\lambda_j^2-n^2}.
$$
This follows by integrating the product of two cosines. Each noninteger $\lambda_j$ gives a distinct pole with nonzero residue in the rational function of $n^2$ on the right after the factor $(-1)^n/\pi$ is removed. If any such frequency occurs, the rational function has a fixed nonzero sign for all sufficiently large $n$. The Fourier coefficients then alternate in sign, whereas positive definiteness on the circle requires every coefficient to be nonnegative. An added constant changes only the zero mode, and any nonzero real rescaling of the common contrast still leaves negative coefficients. The argument uses the frequencies at the specified gain and requires no arithmetic hypothesis about ratios of zero ordinates.

If all $\lambda_j$ are integers and $c\ge0$, the axis response is positive definite. For these integer frequencies the zero mode also makes $c\ge0$ necessary. Its Fourier masses are $p_0=c$ and $p_{\pm m}=w_j/2$ at each retained integer $m=\lambda_j$, with zero mass at missing modes. Dividing by $K(0)$ normalizes the masses. A conjugation-invariant positive-definite extension to $SO(3)$ exists precisely when $p_0\ge p_1\ge p_2\ge\cdots$, by the [axis character criterion](#periodic-ou-periodic-so3-extension). For one pair with normalized response $1-v+v\cos(m\theta)$, $0\le v\le1$, mode $m=1$ therefore allows visibility through $v=2/3$. For any $m\ge2$ the intervening missing mode forces $v=0$.

`CERT` At unit gain retain only the first zero pair and take $c=0$, $w_1=1$. Use five rotations about the calibrated axis at $t_j=2\pi j/5$, $0\le j<5$. The matrix $K(t_j-t_k)/5$ has eigenvector $(e^{4\pi i j/5})_j$. Its eigenvalue is
$$
 \frac{1+2\cos(4\pi/5)\cos(2\pi\gamma_1/5)
        +2\cos(8\pi/5)\cos(4\pi\gamma_1/5)}5.
$$
Using $\gamma_1\in14.134725142\pm0.000000003$ gives an eigenvalue between $-0.020616$ and $-0.020615$. The same five rotations detect the failure at every positive visibility after adding a constant, since the test vector sums to zero. [First positive zero ordinate](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

`ARGUED` Which observation can distinguish doing two frame transports in opposite orders? Let $A,B$ be rotations through principal angles $a,b$ about axes with angle $\beta$. The two products $AB$ and $BA$ are conjugate, so every central spectrometer gives $K(AB)=K(BA)$ when each arm is read on its own. Comparing the arms in a common frame instead samples $K((BA)^{-1}AB)$. Put

$$
h=\sin(a/2)\sin(b/2)|\sin\beta|,\qquad
\Theta=2\arccos|1-2h^2|.
$$

Then $\Theta$ is the principal angle of the relative rotation. Indeed the real part of the commutator of the unit quaternion lifts is $1-2|\operatorname{Im}q_A\times\operatorname{Im}q_B|^2$. One way to see this is that $q_Aq_B-q_Bq_A$ has imaginary part twice this cross product and scalar part zero. Its squared norm is twice one minus the scalar product of the two unit outputs. Passing to the projective rotation takes the absolute value of that scalar product.

The isotropic multiplet has $K(\Theta)=1$ exactly when $h=0$ or $h=1$. The first case is a trivial leg or parallel axes. The second requires two half-turns about orthogonal axes. Their projective transports commute, while the signed lifts in opposite orders differ by sign, as $ij=k$ and $ji=-k$ illustrate. At a fixed nonparallel axis angle and with both leg angles shrinking, $\Theta\sim ab|\sin\beta|$. The measured loss is then asymptotic to $(A_{\rm P}\kappa/4)\,ab|\sin\beta|\log[1/(ab|\sin\beta|)]$. This calculation uses an arm comparison before taking the central readout and the specified paired-zero isotropic preparation.

`MODEL` Compare applying a rotation and its inverse with two ways of changing the frame. With one fixed conjugating frame both actions cancel exactly. Now conjugate the two specified rotations independently by uniform rotations of space, keeping the same sampled integer spin $L$. The two applied rotations then have independently randomized axes. Write $u_\ell=\chi_\ell/(2\ell+1)$. Averaging the matrix of the conjugated first action in spin $\ell$ gives $u_\ell(\theta)I$, since it commutes with every rotation and has the trace of the original action. Independence and the same calculation for the inverse give mean return $B(\theta)=\mathbb E[u_L(\theta)^2]$. A third protocol multiplies two scalar one-leg readouts with independently drawn sectors, giving $K(\theta)^2$.

`ARGUED` The two randomized protocols have distinct cusp coefficients. In the shared sector the squared normalized character differs by $O(|\theta|)$, uniformly in the ordinate and rounding, from $\operatorname{sinc}(|Y|\theta)^2$. Let $U,V$ be independent uniform variables on $[-1,1]$. Then $\operatorname{sinc}(x)^2=\mathbb E\cos((U+V)x)$. Their sum has density $(2-|w|)/4$ on $[-2,2]$ and $\mathbb E|U+V|=2/3$. Integration of the axial cusp gives

$$
1-B(\theta)\sim \frac{A_{\rm P}\kappa}{3}|\theta|\log(1/|\theta|),\qquad
1-K(\theta)^2\sim \frac{A_{\rm P}\kappa}{2}|\theta|\log(1/|\theta|).
$$

The coefficient is zero for the original common-frame cancellation. Thus the three coefficients distinguish the specified protocols within this model of the full zero spectrum. Independent frame conjugations generally change the product of the applied rotations, whereas independent sector sampling changes the averaging rule for the observations.

`MODEL` Replace the uniform spatial conjugations by uniform native tetrahedral frame changes, implemented as words of bilateral Hurwitz gates. Start with an axis along $i$ and conjugate the forward and inverse rotations independently. Each oriented axis is uniform on the six signed coordinate axes. For a common sampled spin sector the resulting average is

$$
B_{\rm T}(\theta)=\tfrac16+\tfrac16K(2\theta)+\tfrac23K(\psi),\qquad
\psi=2\arccos(\cos^2(\theta/2)).
$$

Here $K(2\theta)$ denotes the value on the rotation through that angle, using its periodic extension. Of the axis pairs, probability $1/6$ gives the same direction and exact cancellation, $1/6$ gives opposite directions, and $2/3$ gives orthogonal directions. In the last case the quaternion product has scalar part $\cos^2(\theta/2)$. Since $\psi\sim\sqrt2|\theta|$, the cusp coefficient of $1-B_{\rm T}$ is $A_{\rm P}\kappa(1+2\sqrt2)/12$. This differs from the coefficient $A_{\rm P}\kappa/3$ for uniform spatial conjugations, even though both axis distributions have second moment $I/3$.

There is an exact finite-angle test as well. At $\theta=\pi$ the three unoriented coordinate half-turns are equiprobable. Within a fixed spin $\ell$, put $v=(-1)^\ell/(2\ell+1)=u_\ell(\pi)$. The native mean is $1/3+2v/3$ and the uniform spatial mean is $v^2$. Their difference is $(1-v)(1+3v)/3$. It vanishes at $\ell=0,1$ and is positive at every $\ell\geq2$. In particular the spin-two readings are $7/15$ and $1/25$. For the full rounded zero law positive mass occurs at spins at least two, so this half-turn test separates the two randomized-frame procedures.

`ARGUED` The native and continuous frame distributions agree in a different refinement experiment. Draw the spin $\ell$ once for the whole run, apply $m$ forward and inverse pairs with fresh independent frame conjugations on every leg, and read the normalized trace at the very end. For the six native signed axes a single averaged action in this sector is

$$
T_\ell(\theta)=\tfrac13\sum_{j=1}^3\cos(\theta J_j)
=I-\tfrac16\ell(\ell+1)\theta^2 I+O_\ell(\theta^4),
$$

where the Hermitian spin generators obey $\sum_j J_j^2=\ell(\ell+1)I$. The inverse action has the same average. Independence gives $T_\ell(\theta)^{2m}$ for the mean product. Uniform spatial conjugation gives the scalar operator $u_\ell(\theta)^{2m}I$ with the same second-order coefficient per leg. If $m\theta^2\to\lambda>0$ as $\theta\to0$, both procedures give the same limiting mean return

$$
\mathbb E\exp[-\lambda L(L+1)/3].
$$

The sectorwise error constant may grow with $\ell$. Bounded convergence applies after taking each fixed-sector limit because the averaged unitary matrices are contractions.

If a new spin is drawn for every pair and the independent scalar pair returns are multiplied, the two visibilities are instead $B_{\rm T}(\theta)^m$ and $B(\theta)^m$. On the scale $m|\theta|\log(1/|\theta|)\to\lambda$ these tend to $\exp[-\lambda A_{\rm P}\kappa(1+2\sqrt2)/12]$ and $\exp[-\lambda A_{\rm P}\kappa/3]$. Keeping one spin for the full run gives limit one on this finer scale because $m\theta^2\to0$. The comparison specifies both the distribution of frame orientations and the point at which the arithmetic sector is refreshed.

### Can transformed neighboring arc readings determine their place in the column? {#ou-projective-arc-column-coordinate}

`MODEL` Let a straight column of ray endpoints advance by a unit of axial pitch per step. Write $d>0$ for its transverse distance from the root divided by this pitch. At dimensionless height $u\ge0$ the neighboring rays in their plane can be represented by $(d,u),(d,u+1)$. Their angle $\theta^d(u)$ has cotangent $C_d(u)=(u(u+1)+d^2)/d$. At the actual octant corner column $(1,1,n)$ one has $d=\sqrt2$. Suppose the same unknown element of $\mathrm{PGL}_2(\mathbb R)$ acts on every cotangent and the observer records the resulting projective point. This model includes possible infinite readings and either orientation of the projectivity. [Registered octant geometry](https://github.com/the-omega-institute/trureturing-experiments/blob/afd4dc75fc86b54d9e177b9765ab32eb5d2a997b/experiments/ch39-omega-research/replay/native-axis-order/chair-contact-shells.md)

`ARGUED` For four consecutive observations take their cross-ratio $R(a,b,c,d)=[c,a][d,b]/([c,b][d,a])$, where brackets denote homogeneous determinants. Its value is

$$
r(u)=\frac43-\frac1{3(u+2)^2}.
$$

It is strictly increasing and identifies the lower anchor $u$. Reversing the four readings preserves their cross-ratio, and projective triple transitivity lets either direction realize the same record. Three readings admit every feasible anchor. For five readings, take the cross-ratios on the first and last four. Their order distinguishes $(r(u),r(u+1))$ from $(r(u+1),r(u))$, recovering the direction as well. For an integer anchor $0\le n\le N$, suppose each computed cross-ratio has absolute error at most the same radius, with every pair of errors allowed. In the maximum norm the sharp uniform decoding threshold is half the closest pair spacing,

$$
\frac{2N+5}{6(N+2)^2(N+3)^2}.
$$

The error radius must be strictly smaller. At equality the midpoint of the two opposite-direction codes at $N$ is compatible with both. With positive indices the first arc has weight $\Lambda(n)$ forward or $\Lambda(n+4)$ in reverse. Two strict OmegaMath roots verify the cleared cross-ratio and the constant squared cross-product length through 166 declarations with zero axioms. In the strict Lean 4.35.0 library, the integer roots are `Omega.ChairProjective.arc_cross_ratio`, `Omega.ChairProjective.constant_ground_separation` for the reference column. The proof modules `OmegaChairProjective` and `OmegaChairRadius` both directly import `OmegaInit.Data.Int.Basic` and `OmegaMath.Algebra.Quaternion.Polynomial`. Each host driver imports `OmegaChecks.InitPort.StrictReplay` and loads the respective proof module at runtime. [Registration, ambiguity and error model](https://github.com/the-omega-institute/trureturing-experiments/blob/cfa27d6fce02506ababb20e0449323d2ea1089c9/experiments/ch39-omega-research/replay/native-axis-order/chair-projective-arcs.md) · [Roots](https://github.com/the-omega-institute/trureturing-experiments/blob/cfa27d6fce02506ababb20e0449323d2ea1089c9/experiments/ch39-omega-research/replay/native-axis-order/OmegaChairProjective.lean) · [Replay](https://github.com/the-omega-institute/trureturing-experiments/blob/cfa27d6fce02506ababb20e0449323d2ea1089c9/experiments/ch39-omega-research/replay/native-axis-order/ReplayChairProjective.lean) · [Source build and Projective import closure](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7377348993) · [Strict library](https://github.com/the-omega-institute/trureturing/tree/3c2b40898227cb21e1bb59aaa3060dec83c488d8)

`ARGUED` The entire projective record can agree at any two radii $d,e>0$, since $C_e=(d/e)C_d+(e^2-d^2)/e$. A calibrated metric cotangent at known positive $u$ leaves the candidates $d$ and $u(u+1)/d$. At $u=2$, radii two and three both give cotangent five. At $u=3$, the values are eight and seven. More generally $a(u)=u(u+1)$ gives $d=(a(v)-a(u))/(C_d(v)-C_d(u))$ from any distinct nonnegative registered $u,v$. The two strict integer roots verify the one-reading alternatives and uniqueness from two distinct products through 192 declarations with zero axioms. In the strict Lean 4.35.0 library, the integer roots are `Omega.ChairRadius.one_reading_fibers`, `Omega.ChairRadius.two_calibrations_recover_radius` for the denominator-cleared equalities. [Metric fibers and strict replay](https://github.com/the-omega-institute/trureturing-experiments/blob/90770dd66631fdb1f2a475ff0897f97b96dc7208/experiments/ch39-omega-research/replay/native-axis-order/chair-transverse-radius.md) · [Roots](https://github.com/the-omega-institute/trureturing-experiments/blob/90770dd66631fdb1f2a475ff0897f97b96dc7208/experiments/ch39-omega-research/replay/native-axis-order/OmegaChairRadius.lean) · [Replay](https://github.com/the-omega-institute/trureturing-experiments/blob/90770dd66631fdb1f2a475ff0897f97b96dc7208/experiments/ch39-omega-research/replay/native-axis-order/ReplayChairRadius.lean) · [Source build and Radius import closure](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7377348993)

`ARGUED` To compare the geometric change in the prime clock, assign the same $n\equiv1\bmod8$ marks to each positive-radius column and sum $\Lambda(n)\theta^d(n)/d$ over $n>x$, calling the result $P_d(x)$. The native Chair44 label 21 supplies this mark at the reference radius. [Registered column and its one-sided criterion](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.md) In the integral $\theta^d(n)/d=\int_n^{n+1}(t^2+d^2)^{-1}\,dt$, subtracting the version for $e$ gives $(e^2-d^2)n^{-4}+O_{d,e}(n^{-5})$. The fixed-progression prime number theorem yields

$$
P_d(x)-P_e(x)=\frac{e^2-d^2}{12x^3}+o_{d,e}(x^{-3}).
$$

Fix $d>0$ and put $E_d(x)=P_d(x)-1/(4x)$. For all sufficiently large real $x$, either $E_d(x)\ge-Cx^{-3/2}\log^2(2x)$ or $E_d(x)\le Cx^{-3/2}\log^2(2x)$, taken separately with some $C>0$, is equivalent to every nontrivial zero of the primitive Dirichlet functions associated with the four characters modulo eight lying on the critical line. The reference label-21 tail is $2P_{\sqrt2}(x)$, and $P_d(x)-P_{\sqrt2}(x)=O_d(x^{-3})$ transfers each bound. The forward implication uses the frozen Dirichlet input of [@thm-ou-ch03-imported-rh] and the fixed-modulus progression estimate. The third-order difference measures a geometric parameter that the projective record leaves free. [Arithmetic comparison](https://github.com/the-omega-institute/trureturing-experiments/blob/90770dd66631fdb1f2a475ff0897f97b96dc7208/experiments/ch39-omega-research/replay/native-axis-order/chair-transverse-radius.md) · [Native label and Dirichlet criterion](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.md) · [Research correspondence](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362754846)

### What rotation information can five fixed directions recover? {#periodic-ou-five-fixed-angular-probes}

`MODEL` An instrument prepares labelled unit directions $t$ in a common frame and retains only the spherical angle $\alpha_t$ between the two final directions for each route comparison. For a relative rotation with principal angle $\delta\in[0,\pi]$ and unit axis $n$, put $p=\sin(\delta/2)n$. The axial component stays fixed. The perpendicular component sweeps a chord equal to its length times $2\sin(\delta/2)$. Hence $h_t=\sin^2(\alpha_t/2)=\|p\|^2-(p\cdot t)^2$. A rotation and its inverse give the same readings, leaving the global sign of $p$ unobservable. With fixed directions this is real phase retrieval from lengths of orthogonal projections in three dimensions. [Edidin on phase retrieval by projections, §5](https://arxiv.org/pdf/1506.00674#page=9)

`ARGUED` For unknown principal angle, five fixed directions are the minimum for recovering every $p$ up to sign. Begin with the four cube diagonals $(\pm1,\pm1,\pm1)/\sqrt3$ whose sign product is positive. For two candidate inputs $p,q$, let $D=pp^\mathsf T-qq^\mathsf T$. Equality of their four readings gives $\operatorname{tr}D-t^\mathsf TDt=0$. Summing gives $\operatorname{tr}D=0$. Multiplying by each pair of coordinate signs before summing shows that all three off-diagonal entries vanish. Write $w_i$ for the squared coordinates of a fifth direction $a$. Its reading adds $\sum_iw_iD_{ii}=0$. If the weights are distinct, the diagonal of $D$ is proportional to $(w_2-w_3,w_3-w_1,w_1-w_2)$. This vector has three nonzero entries, whereas the difference of two rank-one matrices has rank at most two. Thus $D=0$. Conversely, if $w_i=w_j$, rotations through the same angle about coordinate axes $i$ and $j$ give the same five readings. At a fixed nonzero principal angle the fifth reading separates coordinate axes $i,j$ by $\sin^2(\delta/2)|w_i-w_j|$. To maximize the smallest separation over these axis pairs, sort the weights in ascending order. If both successive gaps are at least $b$, their sum constraint gives $1=\sum_iw_i\ge3b$. The choice $(0,1/3,2/3)$ attains $b=1/3$.

Any four fixed directions admit a pair of indistinguishable inputs. The real symmetric three-by-three matrices form a six-dimensional space, so the common kernel of four linear readings has dimension at least two. On the unit circle in a two-dimensional kernel plane, the determinant takes opposite values at antipodes and therefore vanishes at some nonzero $D$. If at least two directions are nonparallel, $\sum_t(I-tt^\mathsf T)$ is positive definite. A nonzero kernel element cannot be positive or negative semidefinite. The singular $D$ therefore has one positive and one negative eigenvalue, giving a factorization $pp^\mathsf T-qq^\mathsf T$. Scaling both vectors to have norms at most one yields two realizable rotations distinct even up to inversion. If all directions are parallel, every rotation about their common line has the same readings as the identity.

`MODEL` What geometric information survives if the apparatus reads each of the five directions through the phases of paired zeta zeros? The terminal chord for label $t_i$ is $q_i=2\sin(\alpha_i/2)=2\|p\|\sqrt{1-(n\cdot t_i)^2}$. Introduce a common instrument gain $g>0$ and a delay control $\lambda>0$. Suppose the apparatus maps the chord to the delay $g\lambda q_i$ and records the loss $Y_i(\lambda)=1-\Re F(g\lambda q_i)$ from the full centered Poisson preparation of signed zero ordinates. By the [frozen critical-line theorem in Chapter 3](ch03-riemann-zeros-fejer-and-landau.md), every nontrivial zero of the Riemann zeta function lies on the critical line. The spectral weights, the coupling from chord to delay, and the shared gain specify the instrument. [Frozen declaration](https://github.com/the-omega-institute/trureturing/blob/51b3225a38a341ff6436cd5f8851868f0d52d311/D5/S3/Zeros/GRH.lean#L18) · [Short-delay formula for signed ordinates](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)

The short-delay formula gives $1-\Re F(x)=C|x|[\log(1/|x|)+B]+O(x^2\log^2(1/|x|))$, with $C=A_{\rm P}/2>0$ and $B=1-\gamma_{\rm E}-\log(2\pi)$. Let $Y_0$ be a reference reading for a known chord $q_0>0$ at the same gain. For $q_i>0$ put $L=\log(1/\lambda)$. As $\lambda\downarrow0$,
$$
\frac{Y_i}{Y_0}=\frac{q_i}{q_0}
\left[1+\frac{\log(q_0/q_i)}{L+B-\log(gq_0)}+O(\lambda L)\right].
$$
Substitute the cusp expansions in numerator and denominator, whose leading term is $Cg\lambda q_0L$ for the reference. If $q_i=0$, its loss is identically zero. The limiting ratios from a scan with a reference recover all five chords. Without a reference, take any nonzero rotation and normalize the four tetrahedral $Y_i^2$ by their sum. Their limits are $3[1-(n\cdot t_i)^2]/8$, recovering the set of unoriented axes compatible with the four directions. Choose the fifth direction with pairwise distinct squared coordinates as above. Normalizing its squared loss by the same sum selects a single axis line. With unknown overall gain, scaling $p$ by $k>0$ and dividing $g$ by $k$ leaves every point on every scan unchanged provided $k\|p\|\le1$. Thus the ambiguity in the absolute angle persists at every delay. For the [native direct-arc and right-corner example](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-small-native-latitude-trace), the ratio of the $(+++)$ and $(-+-)$ spectral losses tends to $\sqrt{117/37}$.

`ARGUED` The five readings also give an inverse error bound on the entire unit ball. Fix $a=(0,1,\sqrt2)/\sqrt3$ and write $\mathcal A(D)_t=\langle I-tt^\mathsf T,D\rangle_{\!F}$ for the entrywise matrix inner product. Measure the five errors in $h_t$ by their Euclidean norm. The unit matrix vector $K=\operatorname{diag}(-1,2,-1)/\sqrt6$ spans the kernel. The row Gram entries are $1+(t_i\cdot t_j)^2$. Its tetrahedral block has diagonal $2$ and off-diagonal $10/9$. Combine the first four rows into their normalized sum and three orthogonal sign contrasts. Only the $yz$ contrast couples to the fifth row. In the sum, $yz$, and fifth coordinates the remaining block is
$$
\begin{pmatrix}16/3&0&8/3\\0&8/9&4\sqrt2/9\\8/3&4\sqrt2/9&2\end{pmatrix}.
$$
The other two eigenvalues are $8/9$. Subtracting $I/9$ from the displayed block gives successive leading minors $47/9,329/81,19/243$, all positive. Thus $\mathcal A$ retains at least one third of the input norm on the orthogonal complement of its kernel.

Two actual rotations give $D=pp^\mathsf T-qq^\mathsf T$ of rank at most two. Choose a unit $v$ with $Dv=0$ and put $P=I-vv^\mathsf T$. Then $|\langle D,K\rangle_{\!F}|=|\langle D,KP\rangle_{\!F}|\le\|D\|_F\sqrt{1-\|Kv\|^2}\le\sqrt{5/6}\|D\|_F$. This gives the observable bound
$$
\|pp^\mathsf T-qq^\mathsf T\|_F\le3\sqrt6\,\|h(p)-h(q)\|_2 .
$$
Put $e=\min(\|p-q\|,\|p+q\|)$. With $a_0=\|p\|$, $b_0=\|q\|$ and $c=|p\cdot q|$, expansion gives $2\|D\|_F^2-e^4=(a_0^2-b_0^2)^2+4c\,e^2\ge0$. If $a_0,b_0\ge\rho>0$, then $\|D\|_F^2=(a_0-b_0)^2(a_0+b_0)^2+2(a_0b_0-c)(a_0b_0+c)\ge\rho^2e^2$. The unoriented vector thus has a linear error bound away from the identity. Taking $q=0$ and sending $p$ to zero on a fixed ray makes every reading proportional to $\|p\|^2$, proving sharpness of the square-root exponent on the full ball. The noise units here are those of the reported squared half-angle sines.

`ARGUED` Restrict the instrument to ordinates $|\gamma|\le T$ and renormalize their weights. The same paths now give a different short-delay ratio. Require positive retained mass with $\mu_2=\mathbb E_T\gamma^2>0$ and put $\mu_4=\mathbb E_T\gamma^4$, $x_i=g\lambda q_i$, and $U_i=\mu_2x_i^2/2$. For $Y_i^{(T)}=\mathbb E_T(1-\cos(x_i\gamma))$, the quadratic and quartic cosine bounds give
$$
U_i-\mu_4x_i^4/24\ \le\ Y_i^{(T)}\ \le\ U_i .
$$
For $q_i,q_0>0$ set $b_j=x_j^2\mu_4/(12\mu_2)\le (Tx_j)^2/12$. If $b_0<1$, then
$$
1-b_i\le \frac{Y_i^{(T)}/Y_0^{(T)}}{(q_i/q_0)^2}\le\frac1{1-b_0}.
$$
For example, if $Tg\lambda q_j\le1/2$ on both channels, the displayed ratio lies in $[47/48,48/47]$. This bound uses only the bandwidth and the common gain. Along a scan with $\lambda T\to0$, $Y_i^{(T)}/Y_0^{(T)}$ tends to the squared chord ratio. In this regime normalizing the four raw tetrahedral losses by their sum recovers the normalized directional readings above.

Sending $T$ to infinity first, at fixed delay, gives convergence of the conditional expectations of the bounded cosine to the full-spectrum readings. Then shortening the delay gives the limit $q_i/q_0$. Shortening the delay first at fixed finite bandwidth and then increasing the bandwidth gives $(q_i/q_0)^2$. For the native right-corner example the two ordered limits are $\sqrt{117/37}$ and $117/37$, respectively. In both comparisons the paths and their transports stay fixed. The difference comes from how many zero ordinates the instrument retains as the delay shrinks.

`ARGUED` For a bandwidth satisfying $\lambda T\to\tau\in(0,\infty)$, let $b=gq_0\tau$ and $r=q_i/q_0>0$. The centered Poisson preparation gives
$$
\lim\frac{Y_i^{(T)}}{Y_0^{(T)}}=r\,\frac{J(rb)}{J(b)},\qquad
J(b)=\frac2\pi\int_0^b\frac{1-\cos u}{u^2}\,du.
$$
After pairing with multiplicity, the weight at each positive ordinate $\gamma$ is proportional to $1/(a^2+\gamma^2)$ for fixed $a>0$. Put $s=g\lambda q_j$. Replacing this factor by $1/\gamma^2$ in the unnormalized deficit incurs $O(s^2)$, using $1-\cos(s\gamma)\le s^2\gamma^2/2$ and $\sum_{\gamma>0}1/\gamma^2<\infty$. For the remaining sum use the smooth zero-count density $\log(t/(2\pi))/(2\pi)$. When $sT$ tends to a positive finite limit, integrating the counting remainder $O(\log(2+t))$ by parts gives an error $O(s^2\log(1/s))$. Indeed the kernel is $s^2 f(st)$ with $f(u)=(1-\cos u)/u^2$ and bounded derivative on the relevant compact interval. Substituting $u=st$ in the smooth integral gives the leading term $s\log(1/s)J(sT)/4$ with remainder $O(s)$. The common weight and normalization factors cancel in the ratio. The limits $J(b)\sim b/\pi$ at zero and $J(\infty)=1$ give the two endpoint ratios above. [Derivation of the bandwidth integral](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-exposure-shrinking-arc-counts)

This ratio can change direction as bandwidth increases, even for fixed paths. For $r=\sqrt{117/37}>1$, $J'(2\pi)=0$ and $J'(2\pi r)>0$, giving a positive derivative of the ratio at $b=2\pi$. Yet its limits at zero and infinity are $r^2>r$. Hence one positive directional ratio can correspond to different effective bandwidths.

`CERT` Using $J(b)=(2/\pi)[\operatorname{Si}(b)-(1-\cos b)/b]$, interval arithmetic at $2\pi-0.1,2\pi,2\pi+0.1,4\pi$ gives the respective enclosures $(1.86553,1.86555)$, $(1.86718,1.86720)$, $(1.86847,1.86849)$, $(1.81924,1.81927)$. In particular the ratio $1.866$ admits a bandwidth parameter in each of $(2\pi-0.1,2\pi)$ and $(2\pi+0.1,4\pi)$.

`MODEL` A calibrated reference turn can resolve the sense once the axis line has been recovered. Write the two transports as $R_1,R_2$ and the relative rotation in the input frame as $Q=R_1^{-1}R_2$. Apply a known rotation $U$ to the labelled input directions on the second route before departure, with directed axis $u$ and angle $\theta$. The relative rotation becomes $QU$. Applying the same rotation at the common endpoint of both routes leaves the relative rotation equal to $Q$. The instrument thus requires an extra operation on one arm.

`ARGUED` Compare the candidates $QU$ and $Q^{-1}U$. The four tetrahedral readings give $B=1-3\sum_i h_i/8$, the squared cosine of the corresponding principal half-angle. Representatives of the two candidate rotations are $(\cos(\delta/2),\pm\sin(\delta/2)n)$. Multiplying by the reference rotor and squaring the scalar part gives
$$
B_+-B_-=-\sin\theta\,\sin\delta\,(n\cdot u).
$$
For $0<\delta<\pi$ and $\sin\theta\ne0$, choose the coordinate axis with the largest absolute projection onto the recovered line. A single reference operation then gives $|B_+-B_-|\ge|\sin\theta\sin\delta|/\sqrt3$. The quarter turn $\theta=\pi/2$ maximizes the gap. If reference axes must be chosen in advance, three linearly independent axes with quarter turns cover every non-self-inverse rotation. If only the scalar score B is retained for each reference operation, any two fixed reference axes leave opposite rotation senses indistinguishable for rotations about their common perpendicular. For the right-corner example set $\delta=2\arctan(1/5)$, $n=(-1,8,-4)/9$, $u=(0,1,0)$ and $\theta=\pi/2$. The two scores are $1369/4212$ and $2809/4212$, giving an absolute gap of $40/117$.

`ARGUED` Which five directions suffice if the instrument uses only the three coordinate axes and the four tetrahedral directions of §38.18? Reversing the prepared unit vector $t$ preserves the reading, so seven lines account for all sign choices. Use $h_t=\|p\|^2-(p\cdot t)^2$ as above to compare the two frame transports. Among the $\binom75=21$ choices, precisely $12$ recover every $p$ up to sign. They are the sets with two coordinate axes and three tetrahedral directions.

Classify the sets by the number of coordinate axes. With one coordinate axis and all four diagonals, rotations through the same angle about the other two axes remain indistinguishable. With three coordinate axes and two diagonals, equality of the three coordinate readings forces the diagonal of the candidate outer-product difference $D$ to vanish. Write $(u,v,w)=(D_{12},D_{13},D_{23})$. Each diagonal adds one equation with coefficients $(s_xs_y,s_xs_z,s_ys_z)$. Two distinct sign rows agree in one position and oppose in the other two. Their common nullspace has zero in the first position of agreement and allows two nonzero entries of equal or opposite signs in the other positions. The resulting $D$ has $\det D=2uvw=0$ and is nonzero with trace zero. Its positive and negative eigenvalues supply a pair of distinct inputs, which can be scaled into the unit ball.

For the remaining sets, coordinate permutations and coordinate sign changes reduce the choice to axes $x,y$ and omission of the $(+++)$ direction. The sign changes can have positive sign product and preserve the tetrahedral set. With $T=\operatorname{tr}D$, the first two readings force diagonal entries $(T,T,-T)$. The three retained diagonals then force all three off-diagonal entries to equal $-T$. This leaves only
$$
D=T\begin{pmatrix}1&-1&-1\\-1&1&-1\\-1&-1&-1\end{pmatrix}.
$$
The constant matrix has determinant $-4$. An outer-product difference has rank at most two, forcing $T=0$ and recovering a unique input up to sign. The count refers to the seven lines available to the instrument when preparing and reading directions in a common frame.

### What can finite shell measurements establish when a Chair44 detector misreads? {#ou-chair-shell-detector-windows}

`MODEL` Use the registered Chair44 corner column and its normalized forward arc $A_n$ at the anchor $v_n=(1,1,n)$. In these units $A_n=\int_n^{n+1}2/(t^2+2)\,dt=\sqrt2\,\angle(v_n,v_{n+1})$. Starting at $n=0$, the labels repeat $(27,21,22,83,27,78,77,83)$. Read three consecutive cell labels in either direction, with all cells on the $n\ge0$ column. The forward arc always runs from $n$ to $n+1$, including for a reverse label record. `ARGUED` The counts of distinct ordered words of one, two and three consecutive labels in the two directions are $6,14,16$. Three exact labels thus determine the direction and starting residue. For $1\le N\le8$ these labels already determine the anchor in $[1,N]$. For an anchor in $[1,N]$, the sharp uniform additive arc error allowing recovery of the absolute index is strictly below $(A_{N-8}-A_N)/2$ when $N\ge9$ and three labels are known. The bound is half the minimum separation over all possible records and permits forward label windows beyond the largest anchor. Its asymptotic is $16/N^3$. With fixed registration, exact labels and a known unit-pitch counter, deterministic absolute arc errors $O(n^{-5/2}\log^2(2n))$ preserve either eventual one-sided bound of order $x^{-3/2}\log^2(2x)$ on the von Mangoldt weighted label-21 tail after subtracting $1/(2x)$. Coherent errors $\pm n^{-p}$ with $2<p<5/2$ change the tail over label 21 by an amount asymptotic to $\pm x^{1-p}/(4(p-1))$. [Calibration, range and sharp moduli](https://github.com/the-omega-institute/trureturing-experiments/blob/b7cb0c2405d1635b38246836ef05e993e6334eb4/experiments/ch39-omega-research/replay/native-axis-order/chair-column-calibration.md)

`ARGUED` For a detector with exact indices and arcs, write $B_n$ for acceptance. At odd indices let the respective fixed acceptance probabilities for labels 21, 78 and 83 be $a,b,c$. Allow arbitrary probabilities at even shells and assume distinct readings are independent. If $1-a,b,c\le\delta<1/3$, the expected odd acceptance rate has four positive character coefficients, with numerators $a+b+2c,a+b-2c,a-b,a-b$ and denominator four. At $(a,b,c)=(2/3,0,1/3)$ the conductor-four coefficient vanishes. For strictly positive coefficients, contributions from common zeros have the same residue sign in the sum of logarithmic derivatives. In each dyadic shell block the centered sum has variance $O(2^{-3j}(j+1))$. The maximal inequality and Borel–Cantelli bound its tail fluctuations for all large cutoffs almost surely by $O(x^{-3/2}\log^{1+\epsilon}(2x))$, for fixed $0<\epsilon<1$. The three strict OmegaMath roots check the integer margin and endpoint identities through 171 declarations with zero axioms. Under Lean 4.35.0 the module imports `OmegaInit.Data.Int.Basic` and `OmegaMath.Algebra.Quaternion.Polynomial`. Its roots are `Omega.ChairSensor.four_margin`, `Omega.ChairSensor.eight_margin`, `Omega.ChairSensor.one_third_witness`. [Rate assumptions, probability argument and replay](https://github.com/the-omega-institute/trureturing-experiments/blob/97cd1c0b0011df75de32a329509db64b84d50336/experiments/ch39-omega-research/replay/native-axis-order/chair-stochastic-labels.md) · [Roots](https://github.com/the-omega-institute/trureturing-experiments/blob/97cd1c0b0011df75de32a329509db64b84d50336/experiments/ch39-omega-research/replay/native-axis-order/OmegaChairSensor.lean) · [Replay](https://github.com/the-omega-institute/trureturing-experiments/blob/97cd1c0b0011df75de32a329509db64b84d50336/experiments/ch39-omega-research/replay/native-axis-order/ReplayChairSensor.lean) · [Strict library](https://github.com/the-omega-institute/trureturing/tree/3c2b40898227cb21e1bb59aaa3060dec83c488d8) · [Sensor import closure and source-only replay](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7377348993)

For one such history put $u_n=\Lambda(n)A_nB_n$. At a sample scale $x$, take a signed difference of the masses in two successive finite windows,

$$
F(x)=\sum_{x<n\le2x}u_n-2\sum_{2x<n\le4x}u_n.
$$

Sample at $\mathcal G=\{m^2,2m^2:m\ge1,\ m\in\mathbb N\}$. Either eventual one-sided bound $F(x)\ge-Cx^{-3/2}\log^2(2x)$ or $F(x)\le Cx^{-3/2}\log^2(2x)$ on these scales is individually equivalent almost surely to the condition that all nontrivial zeros of the Dirichlet $L$-functions of the four primitive characters inducing the characters modulo eight (conductors $1,4,8,8$) lie on $\Re s=1/2$. For either sign the bound must hold with some finite $C>0$ at every sample scale above a threshold, both of which may depend on the history. The exact label-21 detector gives the deterministic case. The statistic uses neither the numerical acceptance rates nor an infinite tail at a single sample. Up to scale $X$ it uses $\lfloor\sqrt X\rfloor+\lfloor\sqrt{X/2}\rfloor$ distinct starting scales. For these prime-weighted arcs, the bound on individual shells also lets either square family suffice by itself. A displacement of $O(\sqrt x)$ crosses shells of individual mass $O(x^{-2}\log(2x))$ at each of the three endpoints.

Indeed, let $T(x)=\sum_{n>x}u_n$. The fixed-progression prime number theorem and the fluctuation estimate give $xT(x)\to L=(a+b+2c)/2$. Then $F(x)=T(x)-3T(2x)+2T(4x)$ cancels the unknown contribution $L/x$. With $t_j=T(2^jx)$, the exact identity

$$
\sum_{j=0}^{N-1}(2^{j+1}-1)F(2^jx)=t_0-(2^{N+1}-1)t_N+(2^{N+1}-2)t_{N+1}
$$

has limit $T(x)-L/x$. The coefficients are positive and the weighted sum of the error scales is $O(x^{-3/2}\log^2(2x))$. Doubling preserves the sample set, giving the corresponding one-sided tail bound at every sufficiently large square. Monotonicity places the intervening tail between its endpoint values. Across consecutive squares the change in $L/x$ is $O(x^{-3/2})$. The one-sided Dirichlet converse now applies. In the other direction zero localization in [@thm-ou-ch03-imported-rh], the fixed-modulus prime number theorem under GRH and partial summation give the two-sided tail estimate that bounds these signed differences. The two strict roots check the integer identities for finite inversion at every truncation and background cancellation through 175 declarations with zero axioms. Under Lean 4.35.0 the module imports `OmegaInit.Data.Int.Basic` and `OmegaMath.Algebra.Quaternion.Polynomial`. Its roots are `Omega.ChairDyadic.finite_inversion`, `Omega.ChairDyadic.cancel_background`. [Two-window proof and strict replay](https://github.com/the-omega-institute/trureturing-experiments/blob/c84fb82f8f997b347a848a2ab3a6ac0d2efcfb47/experiments/ch39-omega-research/replay/native-axis-order/chair-dyadic-contrast.md) · [Roots](https://github.com/the-omega-institute/trureturing-experiments/blob/c84fb82f8f997b347a848a2ab3a6ac0d2efcfb47/experiments/ch39-omega-research/replay/native-axis-order/OmegaChairDyadic.lean) · [Replay](https://github.com/the-omega-institute/trureturing-experiments/blob/c84fb82f8f997b347a848a2ab3a6ac0d2efcfb47/experiments/ch39-omega-research/replay/native-axis-order/ReplayChairDyadic.lean) · [Dirichlet converse](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.md) · [Strict library](https://github.com/the-omega-institute/trureturing/tree/3c2b40898227cb21e1bb59aaa3060dec83c488d8) · [Dyadic import closure and source-only replay](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7377348993) · [Research correspondence](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362754846)

### How many angular readings survive missing or incorrect records? {#ou-native-frame-angular-record-errors}

Compare a [direct arc and two orthogonal legs](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-direct-broken-frame-alias). Suppose the same relative frame rotation can be prepared repeatedly. On each trial the instrument reports the angle between one chosen unit vector transported along the two routes. Use the [three coordinate rays and four body diagonals](#periodic-ou-five-fixed-angular-probes). Choose the number of trials on each ray in advance. We ask to recover an arbitrary relative rotation up to inversion. All correctly retained angles are read exactly.

For these seven rays a subset distinguishes all such rotations precisely when it contains at least two coordinate rays and three diagonals. The successful five-ray sets above prove sufficiency. Rotations of the same nonzero angle about coordinate axes $i$ and $j$ have identical readings on all diagonals and on the third coordinate axis. For a pair of retained diagonals choose coordinates in which their lines are $(1,1,1)$ and $(1,1,-1)$. Compare equal-angle rotations about the unit vectors proportional to $(1,-1,1)$ and $(1,-1,-1)$. Their squared projections agree on the three coordinates and on the two retained diagonals. They differ on both other diagonals. Signed permutations produce such a pair for any choice of two retained diagonals.

Sort the three coordinate repetition counts as $c_1\le c_2\le c_3$, and the four diagonal counts as $b_1\le b_2\le b_3\le b_4$, allowing zero counts. The least number of trial positions on which distinct inverse classes differ is
$$
d_{\min}=\min(c_1+c_2,\ b_1+b_2).
$$
Indeed, the agreeing rays must omit at least two coordinate rays or at least two diagonals. The examples above attain each bound by choosing the two least-repeated rays as the differing pair. This also covers an inadequate set of probes, for which $d_{\min}=0$.

Suppose at most $e$ entries are marked missing and at most $r$ of the remaining entries report arbitrary incorrect angles. Uniform recovery is possible exactly when $d_{\min}\ge L=2r+e+1$. After deleting the marked entries, distinct lists then still differ in more than $2r$ places. Below the threshold, erase up to $e$ positions of disagreement in a closest pair of lists and split the remaining disagreements into two sets of size at most $r$. A received list can match each candidate within its error allowance.

For $L=2k$ the smallest total number of trials is $7k$. For $L=2k+1$ it is $7k+5$. In each family of $m$ rays, let $a$ be the smallest count. If $a\le\lfloor L/2\rfloor$, the other $m-1$ counts must be at least $L-a$, giving a total of at least $a+(m-1)(L-a)$, minimized on this range at its largest $a$. Larger $a$ makes every count at least $\lceil L/2\rceil$. Thus for even $L$ use $k$ trials per ray. For odd $L$ use $k$ on one ray of each family and $k+1$ on all others. Seven trials tolerate one marked loss. Twelve tolerate one incorrect angle at an unknown position. These counts concern repeatable rotations and errors in individual records. A calibration bias shared by a whole ray changes that error model.

What angular precision remains if honest records also have measurement noise? Use the same repetitions, with $d_{\min}>2r+e$, and report $h_v=\sin^2(\beta_v/2)$ for the measured separation $\beta_v$. Allow each honest record absolute error at most $\varepsilon$ in $h_v$. Take two rotations consistent with one received list, represented by $x,y$ as in the [five-direction construction](#periodic-ou-five-fixed-angular-probes). Delete the marked entries and the suspect records in either fit. This removes at most $e+2r$ trials. The surviving rays still contain two coordinate axes and three diagonals. On those five rays the two predicted losses differ by at most $2\varepsilon$ each.

Set $D=xx^\mathsf{T}-yy^\mathsf{T}$, $P_v=I-vv^\mathsf{T}$ and $\mathcal A(D)_v=\operatorname{tr}(P_vD)$ on a surviving set of five rays. Their Gram matrix has entries $1+(v\cdot w)^2$. In the coordinate and diagonal groups the contrast eigenvalues are $1$ and $8/9$ (twice), respectively. On the two normalized group means the block is
$$
\begin{pmatrix}3&4\sqrt6/3\\4\sqrt6/3&38/9\end{pmatrix}.
$$
Its determinant is $2$ and its smaller eigenvalue is $\ell=(65-\sqrt{3577})/18$. Signed permutations give the same spectrum for every successful native set of five.

For the representative set in the preceding calculation the kernel matrix has eigenvalues $2,1,-2$. Normalize it to $K$ of Frobenius norm one. Then $\|Kw\|\ge1/3$ for every unit $w$. Take a unit vector in the null space of $D$, which has rank at most two. With $P=I-ww^\mathsf{T}$, the identity $DP=D$ gives $|\langle D,K\rangle_F|\le\|D\|_F\|KP\|_F\le\sqrt{8/9}\|D\|_F$. The component perpendicular to $K$ therefore has norm at least $\|D\|_F/3$. Combining the Gram bound with the five honest comparisons gives
$$
\|xx^\mathsf{T}-yy^\mathsf{T}\|_F\le\frac3{\sqrt\ell}\|\mathcal A(D)\|_2
\le6\sqrt{5/\ell}\,\varepsilon.
$$
To read the half-angle vector error from this matrix bound, choose the sign of $y$ so that $x\cdot y\ge0$. Put $r=\|x\|$, $s=\|y\|$, $b=x+y$ and $d=\|x-y\|$. Expanding $2D=b(x-y)^\mathsf T+(x-y)b^\mathsf T$ gives $2\|D\|_F^2=\|b\|^2d^2+[b\cdot(x-y)]^2$. Since $\|b\|\ge d$, this yields $d\le2^{1/4}\sqrt{\|D\|_F}$. If $r,s\ge m>0$, then $\|b\|^2\ge2m^2$ and $d\le\|D\|_F/m$. For nonzero $r,s$ the smaller angle $\gamma$ between the two unoriented axis lines satisfies $\|D\|_F^2=(r^2-s^2)^2+2r^2s^2\sin^2\gamma$. Thus $\sin\gamma\le\|D\|_F/(\sqrt2\,rs)$. The identity rotation has no distinguished axis.

For the principal rotation angles $\theta=2\arcsin r$ and $\phi=2\arcsin s$, the largest-eigenvalue bound gives $|r^2-s^2|\le\|D\|_{\rm op}$. Also $|r^2-s^2|=\sin((\theta+\phi)/2)\sin(|\theta-\phi|/2)\ge\sin^2(|\theta-\phi|/2)$ for $\theta,\phi\in[0,\pi]$. Consequently $|\theta-\phi|\le2\arcsin\sqrt{\min(1,\|D\|_{\rm op})}$. At a common unit axis $n$, take $x=n$ and $y=\sqrt{1-\xi}\,n$ with $0<\xi<1$. Every reported loss changes by at most $\xi$, while the principal angles differ by exactly $2\arcsin\sqrt\xi$. The analogous square-root loss at the identity occurs for $x=0$, $y=\sqrt{\xi}\,n$. Repetition under a deterministic error bound permits the same error on every trial. On an interior band $m\le r,s\le M<1$ with $m>0$, differentiation of $2\arcsin\sqrt z$ instead gives the linear angle bound $|\theta-\phi|\le\|D\|_{\rm op}/[m\sqrt{1-M^2}]$.

### How does a spectral clock record a right-angle junction? {#periodic-ou-spectral-clock-corners}

`MODEL` The spectral reading gives a direct test of additivity for one direct traverse and two orthogonal legs. Let two short arcs of lengths $a,b$ meet at a right angle on the unit sphere, and let their direct shortcut have length $c$, with all three lengths in the acute range. Spherical Pythagoras gives $\cos c=\cos a\cos b$, so the geometric clock $-K\log\cos c$ equals the sum of the two leg times exactly. Now let an observation use the endpoint chord $2\sin(a/2)$ of each recorded leg times a fixed gain $g>0$ as the zero-spectrum delay. For two observations add the separate losses. Write $u=4\sin^2(a/2)$ and $v=4\sin^2(b/2)$. The squared chord of the direct leg is exactly $u+v-uv/2$.

At a fixed finite band $T$, put $f(x)=\mathbb E_T[1-\cos(g\gamma\sqrt x)]$ and require positive second moment $\mu_2$. If $gT\sqrt{u+v}\le\pi/2$, then $f$ is concave on $[0,u+v]$ and $f'(x)\ge\mu_2g^2/\pi$. Indeed $f'(x)=(g^2/2)\mathbb E_T[\gamma^2\operatorname{sinc}(g\gamma\sqrt x)]$, and on the relevant nonnegative interval the sinc function decreases from one and is at least $2/\pi$. Concavity and $f(0)=0$ give $f(u)+f(v)\ge f(u+v)$. The derivative bound then yields
$$
f(u)+f(v)-f(u+v-uv/2)\ \ge\ \mu_2g^2uv/(2\pi).
$$
More precisely the left side equals $(\mu_2g^2/4+\mu_4g^4/12)uv+O_{T,g}(uv(u+v))$. Substitute $f(x)=\mu_2g^2x/2-\mu_4g^4x^2/24+O(x^3)$ for the leading terms. Finite bandwidth makes $f$ analytic at zero. The difference vanishes when either variable is zero, so its remainder of total degree at least three contains a factor $uv$. Thus the losses for the two recording protocols differ for positive short arcs.

Now shrink equal legs $a=b$ to zero. With fixed finite bandwidth the direct loss divided by the sum of the equal-leg losses tends to one. In the full centered Poisson preparation of paired zeros the leading loss is proportional to chord length times the logarithm of its reciprocal, and the same ratio tends to $1/\sqrt2$. The two calculations use the same endpoints and logarithmic elapsed time and take frozen classical RH as the spectral input. The bandwidth and the choice to record losses separately on each leg specify the additivity being tested.

`ARGUED` The finite-band spectral loss admits a calibrated clock that adds exactly. Suppose the retained spectral weights and gain $g$ are known, and take $0<X<2$ with $gT\sqrt X\le\pi/2$. Restrict the squared chord to $0\le x\le X$. The sinc derivative above gives $\mu_2g^2/\pi\le f'(x)\le\mu_2g^2/2$, so a single loss $z=f(x)$ determines $x$. Write $x\oplus y=x+y-xy/2$. If a continuous scale $H$ is required to satisfy $H(f(x\oplus y))=H(f(x))+H(f(y))$ on every admissible orthogonal concatenation, its form on the entire reading interval must be
$$
H(z)=-K\log\!\left(1-\frac{f^{-1}(z)}2\right).
$$
Indeed $1-(x\oplus y)/2=(1-x/2)(1-y/2)$. In the variable $t=-\log(1-x/2)$, the requirement is the continuous additive equation on a bounded interval. Divide the interval into equal parts and use density of the rationals to obtain $Kt$ throughout. Assigning a positive time to any nonzero reference arc fixes $K>0$.

The derivative also bounds the effect of calibration on errors. At $z=f(x)$ one has $H'(z)=K/[(2-x)f'(x)]$, bounded below by $K/(\mu_2g^2)$ and above by $L_H=\pi K/[\mu_2g^2(2-X)]$. Suppose the three raw readings for the shortcut and two legs have absolute error at most $\epsilon$ each. Clip each reading to $[0,f(X)]$ before changing scale. The resulting discrepancy between the direct time and the sum of the two leg times is at most $3L_H\epsilon$ whenever $x,y,x\oplus y$ are in the calibrated interval. This gives separate calculations of the strict difference between raw losses, the exact calibrated time, and the discrepancy permitted by noise in the same model.

`ARGUED` The calibrated time difference can also measure departure from a right corner. Suppose the two positive leg lengths $a,b$ are known independently and all edges lie in the acute calibration range. Let $\theta$ be the interior angle at the junction between the outgoing tangents to the start and end. The spherical cosine law gives $\cos c=\cos a\cos b+\sin a\sin b\cos\theta$. Therefore the three-clock discrepancy $\Delta=T(a)+T(b)-T(c)$ satisfies
$$
\Delta=K\log(1+\tan a\tan b\cos\theta),\qquad
\cos\theta=\frac{e^{\Delta/K}-1}{\tan a\tan b}.
$$
In this noiseless model time is additive exactly at a right interior angle. If the three raw spectral losses each have absolute error at most $\epsilon$ and the measured calibrated discrepancy is zero, the preceding bound gives $|\Delta|\le E=3L_H\epsilon$. Hence $\cos\theta$ lies in $[(e^{-E/K}-1)/P,(e^{E/K}-1)/P]\cap[-1,1]$, where $P=\tan a\tan b$.

Hold the gain, bandwidth and scale fixed and shrink equal legs $a=b=h$ to zero. Then $\epsilon=o(h^2)$ suffices to infer $\theta\to\pi/2$ from compatible clock readings. There is a matching obstruction. Compare two preparations with these same known leg lengths whose corner cosines are zero and a fixed small $d>0$. Their two separate leg readings agree. By the cosine law, the two direct squared chords differ by $2d\sin^2h$. Hence the raw direct losses differ by at most $\mu_2g^2d\sin^2h$. If $\epsilon\ge ch^2$ along a subsequence for some $c>0$, choose $0<d<\min(1,2c/(\mu_2g^2))$. The two direct loss intervals overlap, and their midpoint can serve as a common direct reading. All three noisy readings can therefore agree exactly. The identifiability bound uses an absolute error allowance that can vary independently for each reading.

`ARGUED` With the full paired spectrum, a ratio of raw readings on equal short legs estimates the corner angle without absolute gain calibration. Let $a=b=h$ and $d=\cos\theta\in[-1,1]$. The cosine law gives direct chord $q_c=\sin h\sqrt{2(1-d)}$ and single-leg chord $q_a=2\sin(h/2)$. Use a common fixed positive gain $g$. Put $s=g\sin h$ and $L=\log(1/s)$. The centered Poisson short-delay expansion gives $[1-\Re F(sv)]/(CsL)=v+O(1/L)$ uniformly for $0\le v\le2$. This includes $v=0$, since $v\log v$ extends continuously there and stays bounded on the interval. The two channels have $v=\sqrt{2(1-d)}$ and $v=1/\cos(h/2)$, respectively. Their losses satisfy
$$
Y_c/Y_a=\sqrt{2(1-d)}+O(1/L+h^2)
$$
uniformly over all corner angles. Suppose each raw loss has absolute error at most $\epsilon=o(h\log(1/h))$. The measured denominator is eventually positive. Clip the measured ratio to $[0,2]$ to obtain $r$. Then $1-r^2/2$ estimates the corner cosine with error $O(1/L+h^2+\epsilon/(hL))$. This uses the same gain on both channels even when its value is unknown.

The noise order is necessary for uniform distinction of right corners from fixed alternatives. With the spectrum and gain held fixed, compare a right angle and a small positive fixed cosine $d$. The leg readings agree. Dividing the difference of the direct losses by $h\log(1/h)$ gives the limit $Cg[\sqrt{2(1-d)}-\sqrt2]$. If $\epsilon\ge c h\log(1/h)$ along a subsequence for some $c>0$, choose $d>0$ small enough that this constant has magnitude below $2c$. The two angles then admit identical noisy readings on that subsequence. Under independently bounded channel errors, the right-angle resolution scale is therefore $h\log(1/h)$ for the full spectrum and $h^2$ at fixed finite bandwidth.

`ARGUED` The full spectrum also admits an exactly additive clock near the cusp, before the first prime-power position. Fix centered Poisson width $\eta>0$ with normalization $Z$, and write $D(s)=1-F_\eta(s)$ and $C=\eta/(2Z)$. There are no prime-power atoms on $0<s<\log2$. Restricting the [positive-delay explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) to this open interval gives the classical differential equation
$$
D''(s)=-\eta^2F_\eta(s)+\frac{\eta}{Z}\left[2\cosh(s/2)-\frac{e^{-s/2}}{1-e^{-2s}}\right]=-\frac{C}{s}+O(1).
$$
Here $|F_\eta|\le1$ and the background term is $e^{s/2}/(2\sinh s)=1/(2s)+O(1)$. Hence $D'(s)-C\log(1/s)$ has a finite right-hand limit at zero and differs from it by $O(s)$. Integrating with $D(0)=0$ and comparing the coefficient with the zero-count cusp expansion gives $D'(s)=C[\log(1/s)+B-1]+O(s)$. Thus some $s_*$ in $(0,\log2)$ makes $D$ strictly increasing on $[0,s_*]$. The differential equation is used on positive delays, with a logarithmically divergent derivative at zero.

For a known gain $g>0$, a full-spectrum loss $z=D(g\sqrt x)$ now determines the squared chord on the range $x<2$ and $g\sqrt x\le s_*$. A positive time unit $K$ fixes the continuous scale that adds exactly under orthogonal concatenation. Here it is
$$
H(z)=-K\log\!\left(1-\frac{(D^{-1}(z))^2}{2g^2}\right),\qquad
H(z)\sim\frac{Kz^2}{2g^2 C^2\log^2(1/z)}\quad(z\downarrow0).
$$
Indeed $z\sim Cs\log(1/s)$ implies $\log(1/z)/\log(1/s)\to1$ and then $D^{-1}(z)\sim z/[C\log(1/z)]$. Differentiating at positive losses gives $H'(z)\sim Kz/[g^2C^2\log^2(1/z)]$. Thus the local slope of the calibrated clock in raw loss units tends to zero at a rate fixed by this spectral preparation.

`CERT` For $\eta=1/2$ one can certify a calibration interval with explicit endpoints. Here $2Z=2+\gamma_{\rm E}-\log(4\pi)$. For $0<s\le1/8<\log2$, use $\sinh s\ge s$ and the exponential mean value theorem to obtain
$$
\frac{e^{s/2}}{2\sinh s}-\frac{1}{2s}
\le \frac{e^{s/2}-1}{2s}\le \frac{e^{1/16}}4 .
$$
Substitution in the positive-delay differential equation and $|F|\le1$ give $D''(s)+C/s\ge M=(2-e^{1/16}/4)/(2Z)-1/4$. Integrating from the known derivative constant at zero yields
$$
D'(s)\ge C[\log(1/s)-\gamma_{\rm E}-\log(2\pi)]+Ms .
$$
Since $M<8C$, the right side decreases on the entire interval. Evaluating its lower endpoint in value at $s=1/8$ with $200$-bit interval arithmetic gives $1.02758<m<1.02759$ for this lower bound $m$. In units with $g=K=1$, the calibration reaches time $\log(128/127)$. The identity $H'(D(s))=s/[(1-s^2/2)D'(s)]$ gives $0\le H'<16/(127\times1.02758)<0.12261$, with a one-sided derivative at zero. Thus on the actual reading interval $[0,D(1/8)]$, an absolute raw-loss error of $0.001$ gives calibrated time error at most $0.00012261$, including readings first clipped to that interval.

`CERT` At width $\eta=1/2$, how far from zero can a single full-spectrum loss determine the delay? Put $x=e^s$ and let $\gamma_{\rm E}$ denote Euler's constant. On $0<s<\log 2$ one has $ZF(s)=E(x)/(4\sqrt x)$, where
$$
E(x)=(x-1)\log(x-1)-(x+1)\log(x+1)-2(x-1)\log x+2x(1+\gamma_{\rm E})+2-2\log(2\pi).
$$
This expression can be checked directly. For $G=E(e^s)/(4e^{s/2})$ it gives $G''-G/4=-\cosh(s/2)+e^{s/2}/(4\sinh s)$, with $G(0+)=Z$ and $G'(s)=(\log s+\gamma_{\rm E}+\log(2\pi))/4+o(1)$. Two solutions with these data differ by a linear combination of $e^{s/2}$ and $e^{-s/2}$ with zero value and slope at the origin, so they coincide.

To count every turn, write the equation for $y=D'$ as $y''-\eta^2y=(\eta/Z)B'(s)$ with $B=2\cosh(s/2)-e^{s/2}/(2\sinh s)$. Between successive logarithms of prime powers $B'>0$, since $\coth s>1/2$. Set $h=e^{-\eta s}y$. Then $(e^{2\eta s}h')'>0$, and Rolle's theorem gives at most two distinct zeros of $y$ in each such interval, including the interval before the first prime. Evaluating the expression above at rational decimal endpoints in $200$-bit interval arithmetic gives signs $+,-$ for $D'$ at the ends of $(0.15256548578,0.15256548581)$ and $-,+$ at the ends of $(0.46403133169,0.46403133172)$. These intervals therefore contain the only local maximum $s_1$ and local minimum $s_2$ in the open interval. Their losses satisfy $1.20888<D(s_1)<1.20889$ and $0.85845<D(s_2)<0.85846$.

The maximal interval of strict increase starting at zero is $[0,s_1]$. Over the entire $[0,\log 2]$ the same reading $D=1$ occurs at exactly three delays, in $(0.06377,0.06378)$, $(0.31518,0.31519)$ and $(0.58885,0.58886)$. Substitution in $E$ gives opposite signs for $D-1$ at each pair of endpoints. At known gain $g$ these delays represent three distinct arc lengths whenever all three lie in the instrument's range. The timing information in a single loss reading depends on the observation interval.

`ARGUED` Does the threefold ambiguity of a single spectral loss allow a direct route and two orthogonal legs to have equal raw clock readings? Keep the half-width full spectrum and let $u\ge v>0$ be the chord delays of the two acute spherical legs at one common gain $g$. Write $w$ for the direct chord delay and $L=\log2$. If $w\le L$, the separately recorded leg losses satisfy the uniform bound
$$
D(u)+D(v)-D(w)>0.49\,v.
$$
Indeed $w^2=u^2+v^2-u^2v^2/(2g^2)$, and acuteness gives $u\le w\le\sqrt{u^2+v^2}$. In particular $w-u\le(\sqrt2-1)v$.

For $u\le1/8$, all three delays lie below $0.18$. On this interval $D''=-F/4+B/(2Z)<0$, using $|F|\le1$ and $B(s)\le B(0.18)<-Z/2$. Concavity from $D(0)=0$ gives $D(u)+D(v)\ge(u+v)D(w)/w$ and $D(w)/w\ge D(0.18)/0.18$. The gap exceeds $3.89v$ by substitution. For $v\le1/8\le u$, the slope $y=D'$ is less than $5$ on $[1/8,L)$. Both endpoint slopes, using the left slope at $L$, are below $5$, and a positive interior maximum would contradict $y''-y/4=B'/(2Z)>0$. Thus the gap is at least $[8D(1/8)-5(\sqrt2-1)]v>7.48v$. Finally, for $v\ge1/8$ the two turns and the endpoint bounds give $0.85845<D(t)<1.37523$ throughout $[1/8,L]$. The gap exceeds $2(0.85845)-1.37523>0.49L\ge0.49v$.

In the same geometry the logarithmic time adds exactly. The bound applies when the detector records one raw loss on each leg and adds them. If all three losses have absolute errors at most $\epsilon$, even the sign of the measured excess is guaranteed when $3\epsilon\le0.49v$. A leg of zero delay gives exact equality.

`ARGUED` A native gate family puts three observables on the same shrinking right triangle. Use the [bilateral half-turn words on the spinor sphere](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner), starting at $q_t=(1+ti+tj+t^2k)/(1+t^2)$ for $0<t<1$. Each leg has length $\ell=2\arctan t$ and the shortcut has length $d=\arccos(\cos^2\ell)$. The paths share endpoints and logarithmic time. For the orientation and reference Hopf connection specified there, the loop integral is $J=-\ell\cos\ell+d/\sqrt{1+\cos^2\ell}=(2/3)\ell^3+O(\ell^5)$. Define the excess of separately recorded spectral losses by $\Delta=2D(u)-D(w)$ with $u=2g\sin(\ell/2)$ and $w=\sqrt2g\sin\ell$ at fixed common gain $g>0$. The full-spectrum cusp gives $\Delta\sim Cg(2-\sqrt2)\ell\log(1/\ell)$. Eliminating the arc length yields
$$
\lim_{t\downarrow0}\frac{\Delta}{|J|^{1/3}\log(1/|J|)}
=\frac{Cg(2-\sqrt2)}{3}\left(\frac32\right)^{1/3}.
$$
This compares the signed connection integral and the spectral loss at that specified preparation and orientation. The factor $1/3$ comes from $\log(1/|J|)\sim3\log(1/\ell)$.

`CERT` At $t=g=1/2$ the two delays are $u=1/\sqrt5$ and $w=\sqrt8/5$, both below $\log2$. Substitution in the elementary half-width solution with $200$-bit interval arithmetic gives $0.77091<\Delta<0.77092$, $-0.26170<D'(u)<-0.26169$ and $1.89257<D'(w)<1.89258$. Here $0.47478<J<0.47479$ and the common logarithmic time is $K\log(25/9)$. As $t$ increases locally at fixed gain both delays increase, since $\ell$ increases in the acute range. Each separate leg reading therefore decreases while the direct reading increases. The same prescribed motion admits these opposite slopes in the stated detector model.

`ARGUED` The prime contribution can also be read at finite delay from a finite arithmetic sum. Keep $\eta=1/2$, $x=e^s>1$. Continue the elementary expression $G_0(s)=E(e^s)/(4e^{s/2})$ above to all $s>0$. It solves the smooth part of the differential equation throughout the positive half-line. At $s=\log n$ the [positive-delay explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives $ZF$ a slope jump of $\Lambda(n)/(2\sqrt n)$. The response to each jump vanishes up to its position and solves the homogeneous equation afterwards. Consequently
$$
ZF(s)-G_0(s)=\sum_{2\le n\le x}\frac{\Lambda(n)}{\sqrt n}\sinh\!\left(\frac{s-\log n}{2}\right)
=\frac{1}{2\sqrt x}\sum_{2\le n\le x}\Lambda(n)(x/n-1).
$$
At each prime power the incoming summand starts at zero. On compact delay intervals the sum is finite. Subtracting the sum cancels every slope jump. Put $c_0=1-\gamma_{\rm E}-\log(2\pi)$. Both $ZF(s)$ and $G_0(s)$ have expansion $Z+(s/4)\log s-c_0s/4+o(s)$ at zero. The remaining homogeneous solution is $o(s)$ there, so both its coefficients vanish. This also bounds inversion on each interval between logarithms of consecutive prime powers. Four delays at one level would force at least three distinct zeros of $D'$ by Rolle's theorem, exceeding the two-zero bound above.

Let $\psi(x)=\sum_{n\le x}\Lambda(n)$, with the value just after each jump. The rescaled difference $R(x)=2[ZF(\log x)-G_0(\log x)]/\sqrt x$ equals $\int_1^x\psi(t)t^{-2}\,dt$, since the integral of each summand begins at $n$. Thus $R$ is continuous and nondecreasing and $x^2R'_+(x)=\psi(x)$ for every $x>1$, including prime powers. The averaging that smooths the prime staircase is explicit, as is the one-sided derivative that recovers its jumps.

`MODEL` A prime-power counter can use the geometric clock directly. Measure an acute arc of length $a$ in units $t=-\log\cos a$. Start the counter at a real coordinate $A\ge5000$, advance to $B=Ae^t$, and record $P_A(t)=\sum_{A<n\le B}\Lambda(n)/n$. Geometric times add at a right-angle junction. When the second leg takes over the first leg's terminal coordinate, the two readings satisfy $P_A(t)+P_{Ae^t}(u)=P_A(t+u)$ exactly. The half-open intervals count a prime power at the common boundary once. Carrying the counter coordinate across the junction is an instrument choice.

`ARGUED` How wide a window makes the mean reading per unit time approach one? Write $E(x)=\psi(x)-x$. The frozen Chebyshev estimate gives $|E(x)|\le(7/8)\sqrt{x}\log^2 x$ for real $x\ge5000$. The frozen classical theorem supplies its RH argument. Partial summation gives $P_A(t)-t=E(B)/B-E(A)/A+\int_A^B E(x)x^{-2}\,dx$. Integrating the error bound gives
$$
|P_A(t)-t|\le\frac78\left(\frac{3\log^2 A+8\log A+16}{\sqrt A}
-\frac{\log^2 B+8\log B+16}{\sqrt B}\right).
$$
An antiderivative of $x^{-3/2}\log^2x$ is $-2(\log^2x+4\log x+8)/\sqrt x$. The absolute error therefore tends uniformly to zero over $t\ge0$ as $A\to\infty$. For positive windows varying with $A$, the condition $t\sqrt A/\log^2 A\to\infty$ suffices for $P_A(t)/t\to1$. [Frozen Chebyshev estimate](https://github.com/the-omega-institute/trureturing/blob/c6e33789b62838156275034ddf2ce5a2fd8edc47/D5/S3/Weil/Mertens/Cryptids/Schoenfeld.lean#L45) · [Frozen classical RH](https://github.com/the-omega-institute/trureturing/blob/c6e33789b62838156275034ddf2ce5a2fd8edc47/D5/S3/Zeros/GRH.lean#L18)

A junction at a power of two tests a much narrower window. Put $q=2^k$ with $k\ge13$, $A=q-1/2$ and $t=\log(q/A)$. Two equal legs of length $\arccos(e^{-t})$ can meet at a right angle. The first window contains only $q$, and $q<q^2/A<q+1$ leaves the next carried window empty. The shortcut registers $(\log2)/q$. Resetting both legs to $A$ counts that jump twice. For repeated observations with a fixed total time scale $S>0$, take $N=\lfloor S/t\rfloor$ equal exposures. As $k\to\infty$, $Nt\to S$ and $qt\to1/2$. The carried reading $P_A(Nt)$ tends to $S$, while the reset sum $N(\log2)/q$ tends to $2(\log2)S$. The choice of record carried across each junction can affect the total even in the limit of fine time slices.

`MODEL` Can the mean of a single exposure reveal a coordinate reset? Near the same prime power $q=2^k$, set $t=(\log2)/(2q)$ and choose $0<d_q<t$. Use two reset coordinates $A_\pm=q\exp(-t\pm d_q)$. Both lie in $(q-1,q)$ since $q e^{-2t}>q-\log2>q-1$. The positive choice crosses $q$ and stops short of the next integer since $q e^{d_q}<q+1$. The negative choice ends below $q$. The two readings are $2t$ and zero, even when the positive perturbation $d_q$ tends arbitrarily rapidly to zero.

Choose the first sign with equal probabilities. At each subsequent exposure, independently decide with probability $\rho_N$ to draw a fresh fair sign. Otherwise retain the previous sign. Fix $S>0$, put $N=\lfloor S/t\rfloor$ and write $Y_N$ for the total reading. Each exposure has marginal mean $t$. Two signs separated by $h$ exposures remain correlated only when all intervening refresh decisions keep the old sign. Thus $\mathbb EY_N=Nt$ and
$$
\operatorname{Var}(Y_N)=t^2\left[N+2\sum_{h=1}^{N-1}(N-h)(1-\rho_N)^h\right].
$$

If $N\rho_N\to\lambda<\infty$, the sum with weights $(N-h)/N^2$ is a Riemann sum, giving $\operatorname{Var}(Y_N)/S^2\to2\int_0^1(1-x)e^{-\lambda x}\,dx$. This equals $2(\lambda-1+e^{-\lambda})/\lambda^2$ at $\lambda>0$ and one at $\lambda=0$. If $N\rho_N\to\infty$, summing the geometric series gives $\operatorname{Var}(Y_N)\le t^2N(1+2/\rho_N)\to0$. Conversely, any bounded subsequence of $N\rho_N$ has a convergent subsequence on which the integral is strictly positive. Thus $Y_N$ converges to $S$ in mean square exactly when $N\rho_N\to\infty$. Choosing either coordinate once and then carrying it forward gives the limit $S$ for both starting choices by the uniform bound above. These comparisons concern repeated exposures of equal duration. Coordinate resets and sign refreshes specify the physical preparation.

`ARGUED` The same preparation gives a second way to measure memory. For $N\ge1$, count the records at either extreme, $Y_N=0$ or $Y_N=2Nt$. A refresh changes a fair sign with probability $1/2$. Equivalently, start with a fair sign and independently flip it at each boundary with probability $\rho_N/2$. This gives the same transition probabilities. The number $K$ of actual flips is binomial with parameters $N-1,\rho_N/2$, independent of the first sign. The total probability of the two extreme readings is exactly $(1-\rho_N/2)^{N-1}$, split equally. When $N\rho_N\to\lambda<\infty$, their combined probability tends to $e^{-\lambda/2}$.

For the readings between the extremes, condition on $K=m\ge1$. The $m$ flip boundaries form a uniformly chosen subset of the $N-1$ available boundaries. At fixed $m$, dividing the successive run lengths by $N$ gives in the limit the spacings of $m$ uniform order statistics, with joint density $m!$ on the unit simplex in its first $m$ coordinates. Write $i=\lceil(m+1)/2\rceil$ and $j=\lfloor(m+1)/2\rfloor$. For a positive initial sign the fraction $Y_N/(2Nt)$ is the total length of the $i$ positive runs. Integrating the constant density at fixed fraction $x$ gives the beta density proportional to $x^{i-1}(1-x)^{j-1}$. A negative initial sign exchanges $i,j$. Mixing these two laws equally and mixing over the limiting Poisson flip count of mean $\lambda/2$ gives the full limiting distribution, with the extreme readings assigned to $m=0$. One or two actual flips each yield a uniform limiting fraction after averaging over the first sign. Thus the record histogram contains a memory measurement even when the average of every individual exposure is calibrated.

`MODEL` How does a paired-zero phase detector see the fluctuations of the prime counter? Refresh the sign independently on every exposure, keeping the same dyadic windows and $N=\lfloor S/t\rfloor$. Compare the counter with a reference clock reporting the geometric time $Nt$. The time difference is $\delta=t\sum_{j=1}^N X_j$ with independent fair signs $X_j$. Assign both arms the same signed zeta ordinate $\gamma$, sampled independently of the signs, and read their relative phase $e^{i\omega\gamma\delta}$ at a fixed gain $\omega\ne0$. For the centered Poisson preparation of half-width $1/2$, put $D(s)=1-\mathbb E_\gamma\cos(s\gamma)$ and let $C>0$ be its short-delay cusp coefficient. The mean real-part loss $L_N=\mathbb E D(\omega\delta)$ satisfies
$$
L_N=1-\mathbb E_\gamma\cos(\omega t\gamma)^N,\qquad
L_N\sim\frac{C|\omega|S}{\sqrt{2\pi N}}\log N .
$$

`ARGUED` Conditioning on the ordinate gives the exact expression by independence. For the asymptotic, write $Z_N=\sum_j X_j/\sqrt N$ and $h=|\omega|t\sqrt N$. Then $h\sim|\omega|S/\sqrt N$. The central limit theorem and $\mathbb E Z_N^2=1$ give $\mathbb E|Z_N|\to\sqrt{2/\pi}$. Also $\mathbb E[|Z_N|\,|\log|Z_N||]$ is bounded uniformly, taking $0\log0=0$, since $x|\log x|$ is bounded on $[0,1]$ and at most $x^2$ above one. For any fixed small $b>0$, the probability of $h|Z_N|>b$ is at most $h^2/b^2$. Its contribution to the loss, bounded by two, is $O(h^2)$, and its contribution to $\mathbb E|Z_N|$ is at most $h/b$. On the remaining interval apply $D(s)\sim C|s|\log(1/|s|)$, taking $b$ small enough for any prescribed relative accuracy. This gives $L_N\sim Ch\log(1/h)\sqrt{2/\pi}$.

For fixed finite bandwidth with positive second moment $\mu_2$, the quadratic expansion instead gives $L_N\sim\mu_2\omega^2 S^2/(2N)$. Indeed $\mathbb E Z_N^4=3-2/N$ bounds the fourth-order error by $O(h^4)$ for a fixed cutoff. If a single sign is retained throughout, the corresponding full-spectrum loss tends to $D(\omega S)$, positive at every $|\omega|S>0$. Indeed Landau's phase sum divided by the count of positive zeros tends to zero at each fixed nonzero delay, so the positive-mass phases cannot all agree. [Phase test with all signed ordinates](ch03-s04-poisson-preparations-and-clock-readouts.md) These predictions compare the same geometric time with three choices of which records the detector retains.

`ARGUED` How much zero bandwidth is needed to recover half of the full loss in this reset experiment? Retain $0<\gamma\le T$ with multiplicity and normalize the weights $a_\gamma=(1/4+\gamma^2)^{-1}$ to sum to one within the window. Call the resulting loss $L_{N,T}$ and keep $h=|\omega|t\sqrt N$. If $hT\to b\in(0,\infty)$, then
$$
\lim\frac{L_{N,T}}{L_N}
=\sqrt{\frac2\pi}\int_0^b\frac{1-e^{-v^2/2}}{v^2}\,dv
=\operatorname{erf}(b/\sqrt2)-\sqrt{\frac2\pi}\,\frac{1-e^{-b^2/2}}{b}.
$$
The integrand extends to $1/2$ at zero and is positive at every finite $v$. Thus the limiting fraction determines $b$ uniquely. Since $h\sim|\omega|S/\sqrt N$, the required height grows as $\sqrt N$.

`CERT` At half recovery the unique solution is in $(1.47040228435,1.47040228437)$, by direct interval evaluation of the last expression.

To see how the zero count enters, write $N_0(y)$ for the number of positive ordinates through $y$ with multiplicity. For fixed $x>0$, $N_0(x/h)\sim x\log(1/h)/(2\pi h)$. Thus the measures placing mass $2\pi h/\log(1/h)$ at each $h\gamma$ converge on compact intervals to ordinary length. In the retained sum the numerator at $v=h\gamma$ is $1-\cos(v/\sqrt N)^N$. Dividing by $v^2$ gives functions converging uniformly on each compact to $(1-e^{-v^2/2})/v^2$, including zero, by the expansion of $\log\cos(v/\sqrt N)$. Replacing $a_\gamma$ by $\gamma^{-2}$ before summation costs $O(h^2)$, using $1-\cos(h\gamma/\sqrt N)^N\le h^2\gamma^2/2$ and $\sum_{\gamma>0}\gamma^{-2}<\infty$. The unnormalized sum is therefore asymptotic to $h\log(1/h)/(2\pi)$ times the displayed integral without its prefactor. Its normalizer tends to $Z=\sum_{\gamma>0}a_\gamma$. Substituting $C=1/(4Z)$ in the full-spectrum loss above gives the claimed ratio. Integration by parts gives the error-function expression and the limits zero and one at the two ends. For cutoffs tending to infinity with $hT\to0$ or $hT\to\infty$, the same limits follow by bounding the unnormalized positive sums by those at fixed $hT$.

`MODEL` The same prime-power junction can be prepared using rational spinors and the [bilateral half-turn words of §38.18](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner). Let $q=4^m$ for $m\ge7$, set $r=2^{-m-1}$ and $x=r^2=1/(4q)$, and prepare $(1+ri+rj+r^2k)/(1+r^2)$. The $C_i,C_j$ route and the $C_k$ route have identical final spinors. Connect the successive states by short great-circle arcs. The broken route has an exact right corner and equal leg lengths $\ell=2\arctan r$. Each leg takes logarithmic time $\tau=-\log\cos\ell=2\operatorname{artanh}x$ in units $K=1$. The direct arc takes $2\tau$.

Choose the rational starting coordinate $A=qe^{-\tau}=q(4q-1)/(4q+1)$. Then $q-1<A<q$ and $q<qe^\tau<q+1$. The first leg reaches $q$ exactly and the second carried window is empty. Acquire $M=\lfloor S/(2\tau)\rfloor$ identical comparisons at fixed $0<S<2\pi$, preparing the same spinor anew each time. A counter whose coordinate persists on each arm through the entire acquisition gives exactly $P_A(2M\tau)$ on both arms. This tends to $S$ by the uniform Chebyshev bound above. Reset the counter to $A$ on every recorded arc instead. Each direct acquisition now sees the jump $(\log2)/q$ once, and each broken acquisition sees it twice. Since $q\tau\to1/2$, the two reset totals tend to $(\log2)S$ and $2(\log2)S$ respectively.

`ARGUED` Transport can be compared on the same preparations by replaying the oriented loop from the common base, along the broken route and back along the direct route. Within each fixed preparation every replay acts about the same tangent-frame axis. The round Levi-Civita angle per replay is the spherical excess $\alpha=2\arctan x$ of the equal-leg right triangle. Hence the accumulated angle $M\alpha$ tends to $S/2$, using $\alpha/\tau\to1$. The restriction on $S$ keeps that limit inside the principal-angle interval. For the reference Hopf connection and orientation of the linked calculation, the loop integral is $J=(2/3)\ell^3+O(\ell^5)$. Since $\tau\sim\ell^2/2$, the accumulated integral $MJ$ tends to zero. The elapsed acquisition time on each route is $2M\tau$. Since $M=\lfloor S/(2\tau)\rfloor$, the gap satisfies $0\le S-2M\tau<2\tau$, so both elapsed times tend to the target $S$. The additional return arc belongs to the separate loop-transport measurement. This family gives the endpoint, elapsed time, two counting protocols and two transports for the same sequence of shrinking native corners.

`ARGUED` What changes if the instrument counts only primes? Set $Q_A(t)=\sum_{A<p\le B}(\log p)/p$ where $B=Ae^t$. The contribution of higher powers has an expansion uniform in $B\ge A$ as $A\to\infty$,
$$
P_A(t)-Q_A(t)=A^{-1/2}-B^{-1/2}
+\tfrac12(A^{-2/3}-B^{-2/3})+O(A^{-3/4}\log^2 A).
$$
In particular, for fixed $t>0$, $\sqrt A(P_A(t)-Q_A(t))\to1-e^{-t/2}$. Both carried counters have the same smooth time limit. Their leading difference measures the prime squares.

Indeed $\theta(y)=\sum_{p\le y}\log p=y+O(\sqrt y\log^2y)$. This follows from the frozen estimate for $\psi$ above, since primes $p\le\sqrt y$ each contribute at most $\log y$ to $\psi(y)-\theta(y)$. For $k=2,3$, summation by parts gives
$$
\sum_{p>y}\frac{\log p}{p^k}
=-\frac{\theta(y)}{y^k}+k\int_y^\infty\frac{\theta(v)}{v^{k+1}}\,dv
=\frac{y^{1-k}}{k-1}+O(y^{1/2-k}\log^2 y).
$$
Take $y=A^{1/k}$. For $k\ge4$, sum over all exponents first. Each prime $p\le A^{1/4}$ contributes at most $2\log p/A$ from powers above $A$. Above $A^{1/4}$ each prime contributes at most $2\log p/p^4$. Summing these bounds over integers gives $O(A^{-3/4}\log A)$. Subtract the tail at $B$ from the tail at $A$ to obtain the window expansion, with the error uniform for $B\ge A$.

At the native junction $q=4^m$ above, the prime-only counter gives zero on every individually reset arc because the only integer it could record is composite. A junction centered at a genuine prime can instead greatly amplify the reset reading. Let $p$ increase through primes, take $A=p-1/2$ and give each exposure time $t=\log(p/A)$. Its window contains just $p$. With $N=\lfloor S/t\rfloor$ and $S>0$ fixed, the reset total is $N\log p/p\sim2S\log p$, whereas the continuously carried total tends to $S$. This latter construction uses freely chosen exposure times. It quantifies the difference between a smooth count over a carried window and repeatedly reading a single prime.

`ARGUED` The same divergence at genuine primes is attainable with rational native spinors over a range of starting coordinates. For any prime $p\ge5003$ put $n=\lceil\sqrt p\rceil$, $r=1/(2n)$ and use the native right corner above. Its per-leg counter multiplier is $v=e^\tau=(4n^2+1)/(4n^2-1)$. The exact set of $A$ for which $p$ is the only integer in the full window and falls on the first leg is
$$
\max(p-1,p/v)\le A<\min(p,(p+1)/v^2).
$$
The first lower bound excludes $p-1$ under the half-open convention, and the second includes $p$ by the first endpoint. The two upper bounds exclude a start at $p$ and exclude the next integer from the full window.

In particular the whole interval $p-3/8\le A\le p-1/8$ works. On it, $(p-3/8)(v-1)>3/8$ follows from $n<\sqrt p+1$ and $p>6\sqrt p+15/4$. Also $p(v^2-1)=16pn^2/(4n^2-1)^2\le(1-1/(4n^2))^{-2}<9/8$. Thus even the smaller first endpoint exceeds $p$ and the larger final endpoint is below $p+1$. As $p$ increases, $p(v-1)\to1/2$ and $p(v^2-1)\to1$, so the width of the exact interval tends to $1/2$.

Repeat the two-route comparison $M=\lfloor S/(2\tau)\rfloor$ times as for the powers of four. Since $p\tau\to1/2$, a reset on every recorded arc gives direct and broken totals asymptotic to $S\log p$ and $2S\log p$. The counter carrying its coordinate through the acquisition tends to $S$ on both routes, uniformly for these starting coordinates. The spinors are rational at every $p$. In particular the divergence persists with an absolute starting-coordinate tolerance of $1/8$ about $p-1/4$.

`MODEL` Another observer may choose a different unit fiber direction $n=(n_i,n_j,n_k)$ at the same rational native corner. Calibrate the phase of its signed Hopf integral as $e^{iMJ_n}$ and read the round-frame rotation as $e^{iM\alpha}$ using the positive loop orientation. These are scalar readings of two specified transports. Take $0<S<\pi$. In the [three-component loop calculation](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner), $J_n=n\cdot V$ where, putting $f=d/\sqrt{1+\cos^2\ell}$,
$$
V=(f-\ell\cos\ell,\ f\cos\ell-\ell,\ \ell\sin\ell).
$$
In the repeated experiment the limit is uniform over observer directions,
$$
MJ_n\longrightarrow S n_k,\qquad M\alpha\longrightarrow S/2 .
$$
Indeed $M=S/\ell^2+O_S(1)$ and $V=\ell^2 k+O(\ell^3)$. The limiting signed phases agree precisely on the latitude $n_k=1/2$, since the range of possible angle differences excludes nonzero multiples of $2\pi$. If the observer reports only the magnitude of the principal angle, agreement occurs at $|n_k|=1/2$.

`ARGUED` At any sufficiently small fixed $\ell>0$, the directions giving exact equality of the lifted single-loop readings obey $n\cdot V=\alpha$. They form a circle since $\alpha/|V|=1/2+O(\ell^2)$. Can one direction stay on these circles as the arcs shrink? For a fixed $n$ with $n_k=1/2$, the expansion of the three components gives
$$
M(J_n-\alpha)=\frac S3(2n_i-n_j)\ell+O_S(\ell^2).
$$
The first-order discrepancy vanishes only for $(n_i,n_j)=\pm\sqrt{3/20}(1,2)$. At those directions $n_i V_i+n_j V_j=O(\ell^5)$. Meanwhile $V_k/2=\ell^2/2-\ell^4/12+O(\ell^6)$ and $\alpha=2\arctan(\tan^2(\ell/2))=\ell^2/2+\ell^4/12+O(\ell^6)$. The repeated discrepancy is consequently $-S\ell^2/6+O_S(\ell^3)$. Every fixed direction therefore distinguishes the two signed readings at sufficiently small positive scales, including directions where their limits agree. The gate endpoints and both carried counters, $P_A$ for prime powers and $Q_A$ for primes, are independent of this fiber calibration.

`MODEL` Could a mixture of native directions reproduce the round-frame phase? Allow the three coordinate lines and the four tetrahedral lines of §38.18 in both orientations. Select one direction for an entire sequence of $M$ replays. Its vertical component belongs to $\{-1,-1/\sqrt3,0,1/\sqrt3,1\}$. At fixed $0<S<\pi$ the possible mean complex phases in the limit form the convex hull of the five points $e^{iS n_k}$. The target is $z=e^{iS/2}$. Its distance from that hull is
$$
d(S)=2\sin(S/4)\sin\!\left[\tfrac S2(1/\sqrt3-1/2)\right]>0 .
$$
Indeed the target lies on the empty circular arc from $1$ to $e^{i\beta}$, with $\beta=S/\sqrt3$. Rotate by $-\beta/2$. The joining chord is on the line with real part $\cos(\beta/2)$, and the target has real part $\cos(S/2-\beta/2)$. Its imaginary part lies between the two chord endpoints, so the perpendicular projection attains the distance. Every other native phase lies on the inner side of the chord. Subtracting the real parts gives the displayed value. The finite set of limiting phases also gives convergence of the finite-scale hulls, since moving every vertex by at most $\epsilon$ moves each mixture by at most $\epsilon$. In the limiting experiment with a complex error disk of radius $\epsilon$ on each prediction, the smallest radius at which the predictions can meet is $d(S)/2$.

Among individual signed directions the smallest circular angular error is $(1/\sqrt3-1/2)S$, attained at $n_k=1/\sqrt3$. The largest absolute unwrapped error is $3S/2$, so every nonzero wrap has size at least $2\pi-3S/2>\pi/2$. For a mixture, the perpendicular projection onto the chord is obtained by placing probability $[1+\sin((S-\beta)/2)/\sin(\beta/2)]/2$ on $e^{i\beta}$ and the rest on $1$. This matches the rotated imaginary coordinate exactly.

One can already match the **mean lifted angle** by choosing $n_k=1/\sqrt3$ with probability $\sqrt3/2$ and $n_k=0$ otherwise. The resulting mean complex phase has the positive separation just calculated as a lower bound. If the apparatus independently redraws this direction on **every replay**, the limiting complex mean changes. In that case $\mathbb E\exp(i\sum_{j=1}^M J_{n_j})=(\mathbb E e^{iJ_n})^M$. Each integral is $O(\ell^2)$ uniformly and $M\mathbb EJ_n\to S/2$. The expansion at zero gives $M\log\mathbb E e^{iJ_n}=iM\mathbb EJ_n+O(M\ell^4)\to iS/2$. Redrawing at each replay can therefore reproduce the round-frame phase in the limit. Both counters and the logarithmic clock use the same paths under the two direction-sampling rules.

`MODEL` Two native directions also suffice to track the lifted round-frame angle throughout an acquisition. At each replay record the Hopf scalar either along $i$ or along $w=(i+j+k)/\sqrt3$, always using the same reference axes and summing the chosen real readings. Write $a=J_i$, $b=J_w$ and $H=b-a=\ell^2/\sqrt3+O(\ell^3)$. Since $\alpha=\ell^2/2+O(\ell^4)$ and $a=O(\ell^3)$, sufficiently small positive legs give $a<\alpha<b$. Set $p=(\alpha-a)/H$. After $j$ loops choose the cumulative number of $w$ readings to be $k_j=\lfloor jp+1/2\rfloor$. Successive counts differ by zero or one, so this is feasible. The lifted discrepancy at every prefix is $H(k_j-jp)$ with magnitude at most $H/2$. For a prescribed $j$ this attains the minimum possible discrepancy $H\,\operatorname{dist}(jp,\mathbb Z)$ in magnitude.

Read the final discrepancy using one shared paired-zero ordinate at gain $g>0$. Under this rounding rule $D(gH(k_M-Mp))=O(\ell^2\log(1/\ell))$ in the full centered Poisson preparation and $O(\ell^4)$ at fixed finite bandwidth. Now choose $w$ independently on each replay with the same probability $p$. The count $K$ is binomial with parameters $M,p$ and the discrepancy is $\delta=H(K-Mp)$. Its mean is zero and its standard deviation satisfies
$$
\sigma_\ell\sim c_S\ell,\qquad c_S=\sqrt{S p_0(1-p_0)/3},\qquad p_0=\sqrt3/2 .
$$
Indeed $M\sim S/\ell^2$ and $p\to p_0$. The standardized binomial converges to a standard normal since $p_0$ is interior to $(0,1)$, and its fourth moment stays bounded. The absolute first moment and the short-delay argument used above for fair signs therefore give $\mathbb E D(g\delta)\sim Cg c_S\sqrt{2/\pi}\,\ell\log(1/\ell)$ for the full detector. For a fixed finite band with second moment $\mu_2>0$, the quadratic expansion gives $\mathbb E D(g\delta)\sim\mu_2g^2 c_S^2\ell^2/2$. The switch here selects a scalar record for each replay. The detector gain and the geometric transports are common to the two sampling rules.

For the unmodified loss $D$, the first prime gives a sharp local maximum at $s=\log2$. The smooth solution gives $4.87136<D'(\log2-)<4.87137$. Subtracting $\log2/(2Z\sqrt2)$ gives $-5.73947<D'(\log2+)<-5.73945$. Both one-sided slopes were enclosed with $200$-bit interval arithmetic. The smooth local maximum already found before $\log2$ and this prime-power maximum have different signatures in a delay scan.

`CERT` The positive excess before the first prime can change sign when the gain is increased. Keep the same two native half-turn words and fix the rational input $t=5/6$. Now $\cos\ell=11/61$, the leg delay is $u=10g/\sqrt{61}$ and the direct delay is $ku$ with $k=\sqrt{72/61}$. The paths, their logarithmic times, and their reference Hopf transport all stay fixed as the detector gain $g$ varies. In particular the signed integral above satisfies $1.26329<J<1.26330$ throughout.

Write $A(u)=2D(u)-D(ku)$. Substituting the finite prime sum at width $1/2$ with $200$-bit interval arithmetic gives
$$
0.07530<A(1.78)<0.07532,\quad
-0.01437<A(1.79)<-0.01435,\quad
0.05358<A(1.80)<0.05360.
$$
The leg sum involves $n=2,3,4,5$ throughout. The direct sum acquires $n=7$ as $u$ passes $(\log7)/k\in(1.79110,1.79111)$. Both sums are continuous there. The change in $A'$ from the left to the right at that point is $k\log7/(2Z\sqrt7)>0$. Evaluating at the endpoints of two narrower gain intervals gives opposite signs in each. Thus there is a gain in $(1.39676,1.39677)$ and another in $(1.40107,1.40109)$ at which the direct spectral loss equals the sum of the two separate leg losses. The two equalities occur on opposite sides of the direct prime crossing. They give exact scalar agreement with a nonzero route-dependent Hopf integral on the same native triangle.

`ARGUED` On the same triangle at $t=5/6$, exact agreements recur at positive gains with a finite upper bound on the gaps. The full spectrum $F(u)$ is a cosine series with positive weights summing to one. For any tolerance retain finitely many weighted ordinates with arbitrarily small tail mass. For $F(u)$ and $F(ku)$ together keep the frequencies $\gamma,k\gamma$. Shifts $\tau$ that return all these finitely many phases close to their starting values are relatively dense. The closure of the phase orbit in a finite torus is a compact group. Translates of an identity neighborhood by orbit elements cover this group. Take a finite subcover and let $a,b$ be the least and greatest times used. For any time $x$ there is some $t_j\in[a,b]$ for which the phases at $x-t_j$ lie in the identity neighborhood. Every interval of length $b-a$ therefore contains such a return.

Choose the tail mass and phase neighborhood small enough that these shifts satisfy $|A(u+\tau)-A(u)|<0.007$ for all $u$. Each discarded cosine changes by at most twice its weight, and a common phase tolerance controls the retained terms. The signs at the three sample points above are $+,-,+$ and survive every such shift. By continuity, each translated window contains two distinct exact zeros. Rescaling by $g=u\sqrt{61}/10$ gives the claim in gain units. This argument uses the orbit closure of the actual zero ordinates and allows rational relations among them. The gap bound depends on the finite cover and has no numerical value specified here.

`ARGUED` Exact scalar agreement can also occur on arbitrarily short rational native triangles if the gain may be chosen for each triangle. Put $k=\sqrt{1+\cos\ell}=\sqrt{2/(1+t^2)}$ and $A_k(u)=2D(u)-D(ku)$ for $1<k<\sqrt2$. Let $V$ be the rational span of the signed zero ordinates and $E=\{v/w:v,w\in V,\ w\ne0\}$. Both sets are countable. Fix $k\notin E$ and put $L=\log2$. For any finite list $\gamma_j$, an integer relation $\sum m_j\gamma_j+k\sum n_j\gamma_j=0$ implies that the two sums vanish separately. Hence the target phases $1$ for frequencies $\gamma_j$ and $e^{i\gamma_jL}$ for $k\gamma_j$ satisfy every character relation of their joint orbit. The continuous Kronecker theorem puts this target in the orbit closure, reachable arbitrarily closely at arbitrarily large positive times. [Devin, §4.1](https://arxiv.org/pdf/1706.06394#page=17)

Choose the finite list to leave arbitrarily small tail mass. Then along a sequence of leg delays $u$ the two full readings tend simultaneously to $D(u)\to0$ and $D(ku)\to D(L)>1.37522$. Thus $A_k$ takes a negative value. Near zero, $A_k(u)\sim C(2-k)u\log(1/u)>0$, which forces an exact agreement at some positive gain.

The set of $k$ admitting a negative value is open by continuity at its witnessing $u$, and its complement lies in the countable set $E$. Its inverse image under the continuous bijection $t\mapsto k$ with continuous inverse is open and dense in $(0,1)$. Every open subinterval of native input parameters consequently contains rational $t$ admitting an exact agreement. This argument proves existence for rational spinors without having to decide membership in $E$ for a particular rational input. For any sequence of these agreements with $\ell\downarrow0$, the positive pre-prime excess forces $w=\sqrt2 g\sin\ell>\log2$. Therefore the gains must diverge at least as fast as $(\log2)/(\sqrt2\sin\ell)$. At bounded gain the short-arc separation persists.

### G.4.2.3 At what delay can the raw losses first agree? {#periodic-ou-first-agreement}

`CERT` What is the earliest direct delay at which an acute equal-leg right corner can have exactly additive raw losses? Allow the gain and the real input $0<t<1$ of the native family to vary. For a given direct delay $w$, the available leg delays are $w/\sqrt2<u<w$. The first agreement occurs at
$$
1.94259358<w_*<1.94259361,\qquad 1.78075836935<u_*<1.78075836937.
$$
Thus the direct channel has passed the atoms at $\log2,\log3,\log4,\log5$ and has yet to reach $\log7$. The threshold is attained, since $k=w_*/u_*$ lies strictly between $1$ and $\sqrt2$. The corresponding $t=\sqrt{2/k^2-1}$ lies in $(0.82501,0.82502)$ and $g=u_*\sqrt{1+t^2}/(2t)$ in $(1.39911,1.39912)$.

Here are bounds for reproducing the minimization. The pre-prime inequality handles $w\le\log2$. For larger delays use cells $I_i=[i,i+1]/2048$ and the finite prime formula above. Enclose $D$ on each cell by its midpoint value plus or minus $\sup_{I_i}|D'|/4096$. On a cell meeting an atom include the ranges of the active and inactive terms, using the two one-sided slopes. The mean-value bound follows by integration through the atom. At $200$ bits, for every $1419\le i\le3891$ and $\lfloor7071i/10000\rfloor\le j\le i$, twice the lower bound for $D(I_j)$ exceeds the upper bound for $D(I_i)$ by more than $0.01$. These indices include every feasible $u$ when $\log2\le w\le1.90$, because $0.7071<1/\sqrt2$.

For $1.90\le w\le1.945$, every feasible $u$ lies in cells $2751$ through $3983$. Outside the central cells $3604$ through $3685$ the loss is above $0.710$. On cells $3603$ through $3686$ the finite formula gives $D''>40$, and the two stated endpoints for $u_*$ bracket opposite signs of $D'$. Thus the minimum over this extended search interval is $D(u_*)<0.707$, and $u_*$ is feasible for every $w$ in the final range. There $D'(w)>6$. The enclosed values of $D$ at the two stated endpoints for $w_*$ bracket $2D(u_*)$, proving both attainment and absence of earlier agreement. The threshold concerns equal-leg corners in the specified spectral detector.

`CERT` Allow arbitrary positive acute leg lengths at the same gain. The earliest direct delay for exact agreement is still $w_*$. At that delay equality forces the two leg delays to coincide. To check this, order them as $u\ge v>0$. For $\log2\le w\le1.945$ and $v<1/8$ we have $u\ge w/\sqrt2>0.48$. The preceding finite formula on cells $980$ through $3983$ bounds every one-sided slope from above by $12$. Integrating from $u$ to $w$ and using $w-u\le(\sqrt2-1)v$ gives $D(w)-D(u)<5v$. Concavity at the origin gives $D(v)\ge8D(1/8)v>9.55v$, leaving a strictly positive excess.

For $v\ge1/8$ extend the same midpoint calculation down to cell $256$. In each direct cell $1419\le i\le3891$ the comparison $2\inf D(I_j)-\sup D(I_i)>0.01$ now holds for **every** $256\le j\le i$. Both leg readings therefore exceed half the direct loss for $\log2\le w\le1.90$. On the last range $1.90\le w\le1.945$, extending the lower endpoint of the minimum search to $1/8$ adds only cells with $D>0.710$. The global minimum of $D$ on $[1/8,1.945]$ is unique at $u_*$. Up to $w_*$ the inequality $D(w)\le2D(u_*)$ now applies to every pair of legs in this range. At $w=w_*$ both must equal $u_*$ to attain equality. The construction above realizes that pair. Uniqueness here refers to the leg delays at the first agreement and allows rotations of the triangle.

`CERT` For the native corner at $t=5/6$, can the same three measurements detect two agreements if the instrument retains finitely many zero pairs? Take the first $N$ pairs in order of positive ordinate, counting multiplicity. Write $m_j=(1/4+\gamma_j^2)^{-1}$ and $B_N=\sum_{j=1}^N m_j$. The excess for the renormalized finite preparation is
$$
A_N(u)=B_N^{-1}\sum_{j=1}^N m_j[1-2\cos(\gamma_j u)+\cos(k\gamma_j u)],\qquad k=\sqrt{72/61}.
$$
At $u=1.78,1.79,1.80$ the full spectrum gives signs $+,-,+$. Checking successive prefixes, this three-point pattern first appears at $N=452$, disappears for $453\le N\le456$, and holds for every $N\ge457$. For each prefix with these signs, continuity gives at least one exact agreement in each of the two adjacent sample intervals. The count concerns detection by these three specified samples. [FLINT's zero enclosures](https://flintlib.org/doc/acb_dirichlet/index.html#zeros-of-the-riemann-zeta-function)

For $1\le N\le7680$ the consecutive zeros and three weighted sums were enclosed at $120$ bits. For example, at $N=512$ the three excesses lie in $(0.02779,0.02780)$, $(-0.06706,-0.06705)$ and $(0.00414,0.00415)$. A tail estimate covers all larger prefixes. Put $\tau_N=1-B_N/Z$, where $Z=1+(\gamma_{\rm E}-\log(4\pi))/2$. If $T_N$ denotes the excess for the normalized omitted spectrum, then $A=(1-\tau_N)A_N+\tau_N T_N$, where $-2\le T_N\le4$. At $N=7680$ the tail is less than $0.00713$ and decreases thereafter. The lower bounds $0.07530,0.05358$ at the two positive full-spectrum samples exceed $4\tau_N$, and the middle upper bound $-0.01435$ lies below $-2\tau_N$. These inequalities force the three finite-spectrum signs. Each finite cosine sum is analytic. The three samples detect the two agreements even in a preparation that is smooth through the direct $\log7$ crossing.

`ARGUED` Near the first agreement at $w_*$, how tightly does observing additivity constrain the two leg lengths? Allow the common gain to vary with the preparation. Put $a=D''(u_*)$ and $b=D'(w_*)$. Both delays lie strictly between prime-power locations, where $D$ is analytic, and $a,b>0$. For a leg delay $q$ near $u_*$ set
$$
X(q)=\operatorname{sgn}(q-u_*)\sqrt{2\{D(q)-D(u_*)\}/a},\qquad X(u_*)=0.
$$
Taylor expansion gives $X'(u_*)=1$ and hence a local inverse. Fix a direct delay $w$ just above $w_*$. In these coordinates exact spectral agreement is the circle $X(u)^2+X(v)^2=2[D(w)-D(w_*)]/a$. Nearby triples satisfy $\max(u,v)<w<\sqrt{u^2+v^2}$. Choosing $g^2=u^2v^2/[2(u^2+v^2-w^2)]$ realizes the corresponding acute right corner. Along these agreeing preparations as $w\downarrow w_*$,
$$
\frac{(u-u_*)^2+(v-u_*)^2}{w-w_*}\longrightarrow \frac{2b}{a}.
$$
Substitution of the delay enclosures into the finite prime sum gives $0.33786<2b/a<0.33787$. The allowable departure of the leg delays from the common minimizing delay therefore scales as $\sqrt{w-w_*}$.

Suppose the direct delay is set exactly to $w_*$ and both leg delays lie in the central interval above where $D''>40$. Each leg loss exceeds the minimum by at least $20(q-u_*)^2$. If the three loss readings each have absolute error at most $\epsilon$ and their measured discrepancy vanishes, then $(u-u_*)^2+(v-u_*)^2\le3\epsilon/20$. The direct delay setting is known independently of the three noisy loss readings.

`ARGUED` Fixing the gain cuts the preceding family of agreements down to a single curve near the first contact. Write $U=u_*$, $W=w_*$, $G$ for the gain there, $a=D''(U)$ and $b=D'(W)$. Parametrize the two leg delays by $u=U+m+h$ and $v=U+m-h$. Their direct delay is the positive square root $w_g$ of $u^2+v^2-u^2v^2/(2g^2)$. Put
$$
p=\frac{2U(1-U^2/(2G^2))}{W},\qquad q=\frac{2+U^2/G^2}{2W},\qquad r=\frac{U^4}{2WG^3}.
$$
These are the coefficients of $m,h^2,g-G$ in $w_g-W$ at contact. The residual $D(u)+D(v)-D(w_g)$ has partial derivative $-bp<0$ in $m$. Its zero set therefore determines $m$ analytically from $g,h$ near the contact. Exchanging the legs makes this solution even in $h$.

At $g=G$, the leg sum expands to $2D(U)+ah^2+O(h^4)$ along this solution. Equating it with the direct loss gives
$$
m=\frac{a/b-q}{p}h^2+O(h^4),\qquad w_G=W+(a/b)h^2+O(h^4).
$$
Consequently, for each $w$ just above $W$, the two ordered solutions at this gain differ only by interchanging the leg delays. Their absolute difference is asymptotic to $2\sqrt{b/a}\sqrt{w-W}$, with $0.82202<2\sqrt{b/a}<0.82203$.

At nearby gains the first agreement still lies on the equal-leg branch. Indeed its direct delay on the solution curve is even in $h$ and its second derivative in $h$ stays positive near contact. The global first-agreement bound rules out earlier branches far from contact. Any competing sequence as $g\to G$ would have $w\to W$. The short-leg bound excludes $v<1/8$ after ordering the legs, and compactness plus uniqueness at $W$ forces both delays to tend to $U$. On the equal-leg branch $m=-(r/p)(g-G)+O((g-G)^2)$ and $D(w_g)=2D(U+m)$. The first agreeing direct delay therefore satisfies
$$
w_{\min}(g)=W+\frac{a}{b}\left(\frac rp\right)^2(g-G)^2+O(|g-G|^3),\qquad
43.5601<\frac{a}{b}\left(\frac rp\right)^2<43.5603.
$$
The bounds follow from the same $200$-bit delay enclosures. Both expansions concern an adjustable preparation with the same specified gain on each of its three readings.

`ARGUED` What does transporting a frame reveal at the very first scalar agreement? Use the round unit spinor sphere and its Levi-Civita connection. The agreeing legs have the same length $\ell$ and $\cos\ell=c=(W/U)^2-1$. The two arcs and their shortcut lie on the great two-sphere cut out by the linear span of the three vertices. Its constant unit normal in that span's orthogonal complement is tangent to the spinor sphere and parallel along all three arcs. On the tangent two-plane, parallel transport around this geodesic triangle rotates through its spherical excess. For a right triangle with equal legs the solid-angle formula gives the principal angle
$$
\alpha=2\arctan\frac{\sin^2\ell}{1+2\cos\ell+\cos^2\ell}
=2\arctan\frac{1-c}{1+c},\qquad 1.19523<\alpha<1.19524 .
$$
Indeed the numerator in the solid-angle formula is the absolute determinant of the three unit vertices in their span. The denominator is one plus their three pairwise inner products. This angle applies to every orientation of the first agreeing triangle in the round geometry.

`MODEL` Send four labelled unit tetrahedral directions along each route from the same frame, and compare the directions at the common endpoint. For relative rotation axis $n$ and unit test direction $e$, the angular separation $\beta_e$ obeys $\sin(\beta_e/2)=\sin(\alpha/2)\sqrt{1-(n\cdot e)^2}$. The tetrahedral second moments give $\sum_e(n\cdot e)^2=4/3$, so some separation is at least $2\arcsin(\sqrt{2/3}\sin(\alpha/2))$. A coordinate-axis orientation of $n$ attains this bound for every tetrahedral direction. With arbitrary triangle orientation and independently bounded angular errors on each reported direction, the sharp per-direction error threshold is therefore
$$
\epsilon_*=\arcsin(\sqrt{2/3}\sin(\alpha/2)),\qquad 0.47734<\epsilon_*<0.47735\ \text{radians}.
$$
Below it at least one pair of error caps is disjoint. At equality, at the worst orientation, the two routes can report a common midpoint for each labelled direction. The interval bounds use the full-clock enclosures for $U,W$. They describe a tangent-frame experiment with this specified connection and readout.

### G.4.2.4 How does a finite zero spectrum shift the first agreement? {#periodic-ou-truncated-first-agreement}

`ARGUED` How accurately can a finite zero spectrum locate this first agreement? Require each leg delay to be at least $1/8$ and let $\tau$ be the omitted Poisson probability. Renormalize the remaining spectrum and assume $0<\tau\le10^{-4}$. Its earliest agreeing direct delay $W_N$ over this range exists and obeys
$$
|W_N-W|\le\tau,\qquad (u-U)^2+(v-U)^2\le0.9\tau
$$
for any minimizing pair of leg delays. These guarantees require only the missing probability and the full-clock estimates above.

Indeed the excess for one ordinate is $1-\cos(\gamma u)-\cos(\gamma v)+\cos(\gamma w)\in[-2,4]$. Splitting the full distribution into its retained and omitted parts bounds the difference between the finite and full excesses by $6\tau$ at every triple. For $w\le\log2$ the full excess exceeds $0.49/8$. Up to $1.90$ the later grid bound gives more than $0.01$. Both margins exceed $6\tau$. In the final interval, for $w<W-\tau$ the full excess is at least $D(W)-D(w)>6\tau$, using the minimum at $U$ and $D'>6$. Conversely, hold $u=v=U$ and vary the gain and arc lengths to pass through $w=W\pm\tau$. Both configurations are acute and feasible. The full excess has opposite signs with absolute value greater than $6\tau$ at the two endpoints, so continuity gives a finite-spectrum agreement between them.

For any finite agreement in this last window, the full excess has absolute value at most $6\tau$ and $|D(w)-D(W)|\le12\tau$. Thus $[D(u)-D(U)]+[D(v)-D(U)]\le18\tau$. Outside the central cells the loss is above $0.710$, whereas $D(U)<0.7061$. The bound on $\tau$ forces both legs inside the central cells, where $D''>40$ gives the squared-distance estimate. In particular both legs lie within $0.01$ of $U$. For the resulting closed box, $\max(u,v)<w<\sqrt{u^2+v^2}$, so the positive gain recovered from the three delays realizes an acute corner throughout. The finite agreements form a closed subset of this compact box and attain their least direct delay. The lower cutoff $1/8$ specifies the range of this bandwidth guarantee.

`ARGUED` For cutoffs in zero height, the preceding localization can be proved even if the shorter leg may approach zero. Write $T$ for the largest allowed positive ordinate, $B_T$ for its retained mass before normalization, $N(T)$ for the count with multiplicity and $\tau_T=1-B_T/Z$. Partial summation of $N(T)\sim T\log T/(2\pi)$ gives $\tau_T=O(\log T/T)$ and
$$
\sup_s |D_T'(s)|\le B_T^{-1}\sum_{0<\gamma\le T}\frac{\gamma}{1/4+\gamma^2}=O(\log^2T).
$$
Search down to direct delay $\delta_T=(\log T)^2/\sqrt T$. For all sufficiently large $T$, the earliest agreement with $w\ge\delta_T$ is within $\tau_T$ of $W$, and each minimizing pair satisfies $(u-U)^2+(v-U)^2\le0.9\tau_T$.

To see why shorter legs add no earlier agreements in this scan, order $u\ge v$ and take $v<1/8$ and $\delta_T\le w\le1.945$. If $v\ge13\tau_T$, the full excess is greater than $0.49v$ before the first prime, and greater than $4.55v$ on the remaining range by the short-leg estimate. Subtracting $6\tau_T$ preserves positivity. For $v<13\tau_T$, all ordinates up to $\sqrt T$ satisfy $\gamma v\le1$ eventually. Using $1-\cos x\ge x^2/4$ in this band and $\gamma^2/(1/4+\gamma^2)$ bounded below there by a fixed positive constant gives $D_T(v)\ge c v^2 N(\sqrt T)$ with $c>0$. On the other hand $w-u\le v^2/(2u)$ and $u\ge\delta_T/\sqrt2$, so $D_T(w)-D_T(u)\le C_1v^2\sqrt T$. The count $N(\sqrt T)$ grows on the order of $\sqrt T\log T$, and the excess is positive uniformly over these legs. The longer-leg minimum and its quantitative localization follow from the preceding estimate on $v\ge1/8$.

`ARGUED` It remains to exclude agreements with $0<w<\delta_T$ for all sufficiently large cutoffs $T$. Count each positive ordinate $\gamma$ with multiplicity and assign each occurrence the Poisson weight $a_\gamma=(1/4+\gamma^2)^{-1}$. Write $\operatorname{Si}(y)=\int_0^y\sin z\,dz/z$. For any sequence $T\to\infty$ order the positive legs $u\ge v$. There are three possible limiting regimes after passage to subsequences.

If $wT$ is bounded, put $V_T=\sum_{0<\gamma\le T}\gamma^2a_\gamma$ over positive ordinates. The probability measures on $z=\gamma/T$ with weights $\gamma^2a_\gamma/V_T$ converge weakly to the uniform law on $[0,1]$. Indeed $\gamma^2a_\gamma\to1$ and $N(cT)/N(T)\to c$ for $0<c\le1$. The functions $B_TT^2 D_T(\sqrt x/T)/V_T$ are averages of $(1-\cos(z\sqrt x))/z^2$. The kernel and its first two $x$-derivatives extend continuously to $z=0$ and $x=0$. Hence these averages and their first two derivatives converge uniformly on each compact $x$-interval to
$$
H(x)=\sqrt x\,\operatorname{Si}(\sqrt x)-(1-\cos\sqrt x).
$$
For $y=\sqrt x>0$, $H'(x)=\operatorname{Si}(y)/(2y)>0$ and $H''(x)=(\sin y-\operatorname{Si}(y))/(4y^3)<0$. On $(0,\pi]$, the derivative of $\operatorname{Si}(y)-\sin y$ is positive because $\sin y-y\cos y$ starts at zero and has derivative $y\sin y>0$ in the interior. On $y\ge\pi$, successive even-$\pi$ minima of $\operatorname{Si}$ increase, by pairing a positive lobe with the next negative lobe and using the decreasing weight $1/z$. The first such minimum is greater than one. Integration by parts gives $|\int_{2\pi}^\infty\sin z\,dz/z|\le1/\pi$, while the Dirichlet integral equals $\pi/2$. At $x=0$ the limits of the two derivatives are $1/2$ and $-1/36$. The finite-band functions are thus increasing and strictly concave on any fixed compact for large $T$. Since $(wT)^2\le(uT)^2+(vT)^2$, strict concavity from zero gives positive loss excess, even as $v/u\to0$.

If $uT\to\infty$, the derivative has a uniform estimate on $u\le s\le w<\delta_T$,
$$
D_T'(s)=\frac{\log(1/s)\operatorname{Si}(sT)}{2\pi B_T}+O(1+s\log^2 T).
$$
To see this, integrate $\gamma a_\gamma\sin(s\gamma)$ against the zero count. Above a fixed height, replacing $\gamma a_\gamma$ by $1/\gamma$ costs $O(1)$ by absolute summability of the difference. Replace $dN(t)$ by $[\log(t/2\pi)/(2\pi)]dt$. Integration by parts against the $O(\log t)$ counting remainder costs $O(1+s\log^2 T)$, including endpoints. Set $z=st$ in the density integral. The partial integrals of $(\log z)\sin z/z$ are uniformly bounded by integrability at zero and Dirichlet's test at infinity, which gives the formula. Here $\delta_T\log^2 T\to0$. Consequently $D_T'(s)=(C+o(1))\log(1/s)$ uniformly on this interval, with $C=1/(4Z)$, since $\operatorname{Si}(sT)\to\pi/2$ uniformly.

For bounded $vT$ and $uT\to\infty$, let $M$ bound $vT$. Ordinates below $T/(2+M)$ give $D_T(v)\ge c_M v^2T\log T$ by the same positive quadratic bound. Meanwhile the derivative estimate and $w-u\le v^2/(2u)$ give $D_T(w)-D_T(u)=O(v^2\log T/u)=o(D_T(v))$. Finally if $vT\to\infty$, omission and renormalization give $|D_T(v)-D(v)|\le2\tau_T$. Since $\log(1/v)\ge\log(1/\delta_T)\sim\frac12\log T$, this error is $o(v\log(1/v))$. The full cusp gives $D_T(v)\sim Cv\log(1/v)$, whereas $w-u\le(\sqrt2-1)v$ bounds the direct increment by $(\sqrt2-1+o(1))Cv\log(1/v)$. This rules out a sequence of small-delay agreements in all three regimes. Thus, for all sufficiently large height cutoffs, the bounds $|W_T-W|\le\tau_T$ and $(u-U)^2+(v-U)^2\le0.9\tau_T$ hold for the global earliest agreement over all positive acute legs. The argument gives an asymptotic bandwidth guarantee.

### G.4.2.5 Which frame observations survive repeated route substitutions? {#periodic-ou-frame-substitutions}

`ARGUED` Suppose the first spectrally agreeing pair of routes is treated as interchangeable under path concatenation. What information could then remain in a scalar depending only on the final transported frame? Express all relative transports in one calibrated tangent frame. First allow every spatial orientation of the triangle. Its relative Levi-Civita rotations are all the $R_n(\alpha)$ with unit axis $n$ and the same angle $1.19523<\alpha<1.19524$. Reversing the axis supplies the inverse. These rotations generate the entire rotation group, and exactly three factors suffice in the worst case.

To see the count, compose a rotation about $n$ with an inverse rotation about $m$. The scalar part of its unit quaternion is $\cos^2(\alpha/2)+\sin^2(\alpha/2)\,n\cdot m$. It varies from $\cos\alpha$ to one. Since $2\alpha<\pi$, the attainable principal angles cover $[0,2\alpha]$. A common change of axes puts any nonzero resulting angle on any prescribed axis. For a target angle $\theta>2\alpha$ use one factor of angle $\alpha$ about the target axis and realize $\theta-\alpha$ about that same axis with two more. This works up to $\theta=\pi$ because $3\alpha>\pi$. A half-turn requires at least three factors.

In a model that identifies these comparisons after **every** preceding rotation $Q$, the observation $f$ must satisfy $f(QR_n(\alpha))=f(Q)$ for all $Q,n$. The factorization forces $f$ to be constant on $SO(3)$. More quantitatively, if one replacement changes a real observation by at most $\epsilon$ in any context, any two final frame readings differ by at most $3\epsilon$. Applying the same identification after arbitrary frame transports is a separate experiment from comparing one scalar loss at a single preparation.

`ARGUED` The native tetrahedral frame changes give a different precise consequence for a **continuous** transport observation. Put the initial tangent space in the reference frame at the unit spinor and rotate the entire comparison relative to the observer by the proper tetrahedral group $\mathcal T$ of Hurwitz conjugations. For the original axis $n$ the relative rotations now have axes $gn$, $g\in\mathcal T$, and retain the angle $\alpha$ computed above. Their orbit contains at least two nonparallel lines. In fact the tetrahedral average of $(gn)(gn)^{\mathsf T}$ is $I/3$. The coordinate half turns kill the off-diagonal entries and a cyclic coordinate permutation equates the diagonal entries.

Let $H$ be the closure in $SO(3)$ of the subgroup generated by these rotations. Since $\pi/3<\alpha<2\pi/5$, each generator has order at least six or infinite order. The finite rotation groups are cyclic, dihedral, tetrahedral, octahedral and icosahedral. In a cyclic or dihedral group the rotations of order greater than two have a common axis, and in the remaining three groups the maximal orders are three, four and five. Hence $H$ is infinite. Its Lie algebra has positive dimension since it is a compact closed Lie subgroup. Under the cross-product description of the Lie bracket in $\mathfrak{so}(3)$ there is no two-dimensional subalgebra. If the dimension were one, each element of $H$ would preserve its axis line by conjugation. A rotation through an angle strictly between zero and $\pi$ preserves only its own real axis line, contradicting the two nonparallel axes. Thus $H=SO(3)$.

If $f(QR_{gn}(\alpha))=f(Q)$ for all frames $Q$ and all these native orientations, the same equation also holds for inverse generators and their products. Continuity then forces $f$ to be constant. The continuity matters for this discrete set of allowed substitutions. Its finite words form a countable subgroup, and the indicator of that subgroup is an invariant discontinuous function. The preparation assumption is that the whole comparison can be oriented by a native frame change and used after any prior frame transport.

At the rational native corner $t=1/2$, each route has the same endpoint and logarithmic duration. Appending the direct return gives $I$ or $H_k$, a rotation about $k$ through a signed angle of magnitude $\theta=2\arctan(1/4)$. The unit phase $e^{i\theta}=(15+8i)/17$ has infinite order because the only roots of unity in $\mathbb Q(i)$ are $1,-1,i,-i$. With only a terminal substitution about $k$, a continuous reading obeys $F(R)=F(RH_k)$ for every initial frame $R$. Powers of $H_k$ are dense in the circle $C_k$ of rotations fixing $k$. Its orbits $RC_k$ consist exactly of the frames with the same vector $Rk$, so every such reading factors through this direction. [Direct and broken native routes](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-direct-broken-biased-trace)

For substitution inside a longer word, the continuation matters. If $B$ is a permitted suffix, replacing $AIB$ by $AH_kB$ gives the terminal generator $B^{-1}H_kB$ at $R=AB$. Conjugation by the native rotor $(1+i+j+k)/2$ cycles the three coordinate axes. If this relabeling is available as a suffix in the common frame space, the same substitution rule imposes invariance under a second perpendicular axial circle. Euler-angle decomposition then makes the reading constant on $SO(3)$. The calculation uses arbitrarily many repetitions and identifies precisely how the allowed positions of a single replacement affect the surviving frame information.

`ARGUED` How strong is this approximate compositional invariance if the observer has angular Lipschitz constant $L$? Use the principal-angle distance on $SO(3)$ and permit arbitrary orientations as in the three-factor calculation. Suppose a single allowed substitution changes a real reading by at most $\epsilon$. The largest possible oscillation over all such $L$-Lipschitz observations is exactly
$$
\min\{\pi L,\;2\epsilon+L(\pi-2\alpha),\;3\epsilon\}.
$$
To prove sharpness, allow two kinds of moves. Charge $\epsilon$ for one rotation from the angle-$\alpha$ class $K$, and $L$ times the angular distance for any other displacement. The least total cost between two frame states bounds their reading difference. This cost itself, measured from a fixed origin, is an admissible real reading by the triangle inequality.

For a target of angle $\theta$, the cost is the least of $L\theta$, $\epsilon+L|\theta-\alpha|$, $2\epsilon+L(\theta-2\alpha)_+$ and $3\epsilon$, where $x_+=\max(x,0)$. Conjugation preserves the allowed class and the angular distance, so the unrestricted moves can be moved past the class moves and combined at no extra cost. The sets reachable in zero through three class moves have respective angle ranges $\{0\},\{\alpha\},[0,2\alpha],[0,\pi]$. Distances to these sets are attained by matching the target axis. For $\theta\le2\alpha$ the cost is bounded by both $L\pi$ and $2\epsilon$. Above $2\alpha$ it increases weakly to its value at $\pi$. There the one-move cost is dominated by the zero-move cost if $\epsilon\ge L\alpha$, and by the two-move cost otherwise. A half-turn realizes the displayed maximum. This gives a sharp comparison between angular sensitivity and the error assigned to treating one broken route as interchangeable with its shortcut.

`MODEL` For a quantitative check using the native frames, align the initial rotation axis with a coordinate axis and choose a fresh uniform tetrahedral conjugation for each substitution. Each relative rotation has angle $\alpha$ and its axis is uniform among the six signed coordinate axes. Let $P$ average the resulting action on functions of a unit tangent vector. Write $c_1=\cos\alpha$. Linear directional readings have eigenvalue $\lambda_1=(1+2c_1)/3$. Indeed the mean rotation matrix is scalar by the coordinate half turns and cyclic permutation, and its trace is $1+2c_1$.

For a quadratic reading $e^{\mathsf T}Xe$, take $X$ symmetric and traceless to remove the constant. On diagonal traceless matrices $P$ has eigenvalue $\lambda_d=c_1^2$. For example its first diagonal entry is $[(1+2c_1^2)X_{11}+(1-c_1^2)(X_{22}+X_{33})]/3=c_1^2X_{11}$. On off-diagonal matrices the eigenvalue is $\lambda_o=(2c_1+2c_1^2-1)/3$. For an $xy$ term, rotation about $x$ or $y$ supplies $c_1$ and rotation about $z$ supplies $\cos(2\alpha)$ after averaging the two signs. The angle enclosure gives $\lambda_1\in(0.57786,0.57787)$, $\lambda_d\in(0.13453,0.13455)$ and $\lambda_o\in(0.00088,0.00090)$. Independent repetitions raise each of these eigenvalues to the corresponding power.

For a real reading $f$ of degree at most two, prepare $e$ uniformly on the unit two-sphere and draw the native rotation $R$ independently as above. The three nonconstant subspaces are orthogonal in the spherical mean. Expanding the square gives
$$
\mathbb E\,|f(Re)-f(e)|^2\ \ge\ 2(1-\lambda_1)\operatorname{Var}(f(e)),\qquad
0.84427<2(1-\lambda_1)<0.84428 .
$$
Linear readings attain equality. A small mean squared change under this specified ensemble therefore bounds how much any such low-degree frame reading can vary across directions.

`CERT` On a nearby native preparation the off-diagonal quadratic reading can be erased **exactly** in one averaging step while the two routes give exactly the same raw spectral loss. Choose $c_0=(\sqrt3-1)/2$ and set $\cos\alpha=c_0$. Then $2c_0+2c_0^2-1=0$. On the equal-leg family the geometric angle is $\alpha=2\arctan(t^2)$, so set $t^2=\sqrt{(1-c_0)/(1+c_0)}$ and $k=\sqrt{2/(1+t^2)}$. This is a real preparation using the same pair of native gate words. The other two eigenvalues are $\lambda_1=1/\sqrt3$ and $\lambda_d=c_0^2>0$.

Use this fixed $t$, vary the common gain, and evaluate $2D(u)-D(ku)$ at $u=1.78107925046$ and $1.78107925048$. The finite prime formula with $200$-bit intervals gives a positive value at the first endpoint and a negative value at the second. At an intervening exact agreement the direct delay $w=ku$ satisfies $5.8\times10^{-7}<w-W<6.3\times10^{-7}$, using the enclosure of $W$ above. Thus in this model a small change of preparation and gain can give both exact spectral agreement and zero mean in every off-diagonal quadratic frame channel. The underlying rotation angle is positive and the linear and diagonal quadratic channels retain a signal for inputs in their respective subspaces.

## G.4.3 Which choice of axes gives the largest loss on an inverse pair? {#periodic-ou-axis-cusp-maximum}

`MODEL` Place the two oriented unit axes at a common origin. The closer their tips, the closer the composition of a forward and a reverse turn through the same angle comes to the identity. Draw $X,Y$ independently from a probability law $\mu$ on the sphere. Keep one arithmetic spin for the pair and let $B_\mu$ be the mean terminal trace. At small angles the relative rotation angle is exactly $\Theta=4\arcsin(|X-Y||\sin(\theta/2)|/2)$. Substitution into the [isotropic multiplet cusp](#periodic-ou-periodic-so3-extension) gives

$$
D(\mu)=\mathbb E|X-Y|,\qquad
\lim_{\theta\to0}\frac{1-B_\mu(\theta)}{|\theta|\log(1/|\theta|)}
=\frac{A_{\rm P}\kappa}{4}D(\mu).
$$

Pairs with $X=Y$ contribute zero. For the other chords, $\Theta/|\theta|$ converges uniformly to $|X-Y|$. Boundedness of $r|\log r|$ on $0<r\leq2$ allows passage to the limit under the expectation.

`ARGUED` Among all independent choices from a common law, the uniform surface probability $\sigma$ uniquely attains $D=4/3$. Put $F_{\mu,u}(t)=\Pr(u\cdot X\leq t)$. The spherical cap identity of Stolarsky takes the form

$$
\frac43-D(\mu)=4\int_{S^2}\int_{-1}^1
  \left[F_{\mu,u}(t)-\frac{t+1}{2}\right]^2\,dt\,d\sigma(u).
$$

Indeed, $\int|u\cdot v|\,d\sigma(u)=|v|/2$. Write the distance between projections as the integral of the indicator that they fall on opposite sides of a threshold. Expanding for the signed measure $\mu-\sigma$ of total mass zero gives the displayed square. Each uniform projection is uniform on $[-1,1]$, and the mean chord distance from any fixed point is $4/3$. Equality forces almost every directional projection to agree with the uniform sphere's projection. Continuity of the characteristic function in the direction gives agreement for every projection, hence $\mu=\sigma$. This uniqueness concerns the loss measured with two independently chosen axes. [Bilyk, Dai & Matzke](https://arxiv.org/abs/1611.04420)

## G.4.4 Which native frames give the smallest loss? {#periodic-ou-native-axis-cusp-minimum}

`ARGUED` Suppose the axis law has zero mean and isotropic second moment, so $\mathbb EX=0$ and $\mathbb E[XX^\top]=I/3$. Take four alternating corners of a cube centered at the origin and normalize them. Equal mass on these four directions gives the regular tetrahedron as a reference law. For any independent axes $X,Y$ obeying the moment conditions, write $t=X\cdot Y$. Then $\mathbb Et=0$ and $\mathbb Et^2=1/3$, the latter from $\mathrm{tr}[(I/3)^2]$. The following remainder is nonnegative,

$$
\sqrt{2-2t}-\sqrt{\tfrac83}\,(3v^2-v^4)/2
=\sqrt{\tfrac83}\,v(v-1)^2(v+2)/2,\qquad
v=\sqrt{3(1-t)/4}.
$$

and $\mathbb Ev^2=\mathbb Ev^4=3/4$, giving $D(\mu)\geq\sqrt{3/2}$. Equality requires each pair of support points to coincide or have dot product $-1/3$. The almost-sure conclusion extends to the whole support by continuity and nonnegativity of the remainder. At any support point $x$, integrating $\int x\cdot y\,d\mu(y)=0$ gives $\mu(\{x\})=1/4$. Thus there are exactly four equal masses and the regular tetrahedron is the unique shape attaining the bound, up to rotation.

If the law also gives equal weight to every set and its antipodal image, then $t$ and $-t$ have the same distribution. The right side below is the chord joining the endpoints of the strictly concave function $s\mapsto\sqrt{1+\sqrt{1-s}}$ on $[0,1]$. Hence

$$
\frac{\sqrt{2-2t}+\sqrt{2+2t}}2
=\sqrt{1+\sqrt{1-t^2}}\ \geq\ (1-t^2)\sqrt2+t^2 .
$$

Averaging gives $D(\mu)\geq(1+2\sqrt2)/3$. Equality requires $t^2\in\{0,1\}$, so the support consists of mutually orthogonal lines. Isotropy requires exactly three lines of mass $1/3$ each, and antipodal symmetry assigns mass $1/6$ to each direction. Both configurations are native tetrahedral rotation orbits, starting at a body diagonal or a coordinate axis, respectively. Their second moments agree. Each orbit minimizes the leading inverse-pair loss in its specified class of axis laws.

## G.4.5 Can two observers recover the inverse pair by sharing their random frames? {#periodic-ou-axis-law-transport}

`MODEL` Allow the two legs to share randomness, with axis laws $\mu,\nu$. Let $\pi$ be the joint distribution of their axis choices and $\Pi(\mu,\nu)$ the set of couplings with these marginals. Keep one spin for the pair and read at its endpoint. The relative-angle formula holds for each pair, so the small-angle loss satisfies

$$
\lim_{\theta\to0}\frac{1-B_\pi(\theta)}{|\theta|\log(1/|\theta|)}
=\frac{A_{\rm P}\kappa}{4}\int |x-y|\,d\pi(x,y),\qquad
\min_{\pi\in\Pi(\mu,\nu)}\int |x-y|\,d\pi(x,y)=W_1(\mu,\nu).
$$

Here $W_1$ uses the Euclidean chord between tips on the sphere as transport cost. Compactness of the sphere and continuity of the cost give attainment. The minimum vanishes exactly when $\mu=\nu$, in which case each draw can use $Y=X$. For a specified coupling, the loss coefficient vanishes exactly when $Y=X$ almost surely. To realize cancellation the observers must coordinate individual choices of axis as well as their frequency tables.

`ARGUED` The cost can be computed directly for two native orbits in §38.18. Use the four equally likely regular tetrahedral directions $(\pm1,\pm1,\pm1)/\sqrt3$ with positive sign product on the forward leg, and the six equally likely signed coordinate axes on the reverse leg, in aligned coordinate frames. Every dot product is $\pm1/\sqrt3$, giving exactly two possible chord lengths,

$$
d_-=\sqrt{2-2/\sqrt3},\qquad d_+=\sqrt{2+2/\sqrt3}.
$$

Given a tetrahedral vertex, choose one of the three coordinate directions whose sign matches that vertex, uniformly. The cost is always $d_-$. Each coordinate direction matches exactly two vertices, so the reverse leg has the required uniform marginal. Choosing the opposite signs instead always costs $d_+$. The minimum, independent, and maximum loss factors are therefore $d_-$, $(d_-+d_+)/2$, and $d_+$. Even optimal coordination leaves a positive leading coefficient for these distinct orbits.

## Clock calibration for one turn and two orthogonal turns {#periodic-ou-direct-orthogonal-calibration}

### One clock for two rotations about orthogonal axes {#periodic-ou-native-orthogonal-turn-clock}

`MODEL` Give the one-step and two-step comparison an explicit frame calibration. The single leg turns through $0<\theta\leq\pi$ in time $T$ at constant angular speed about a freely chosen axis. The other path uses the same speed and total time, turning for half the time about each of the perpendicular coordinate axes $i,j$. Start both at the same frame and measure the relative rotation of their endpoints. Orthogonality here refers to the two oriented rotation axes. The discrete gates of §38.18 supply reference directions and the angle along each leg is continuously adjustable.

`ARGUED` The real part of the quaternion for the two legs is $\cos^2(\theta/4)$, giving principal angle $\beta$. Choosing the composite axis for the single leg attains the minimum relative angle $\delta_{\min}$. The reverse triangle inequality for rotation distance supplies the lower bound for every axis. Explicitly,

$$
\beta(\theta)=2\arccos(\cos^2(\theta/4)),\qquad
\delta_{\min}=\theta-\beta(\theta)
\sim (1-1/\sqrt2)\theta .
$$

Since $\cos^2(\theta/4)=(1+\cos(\theta/2))/2>\cos(\theta/2)$, a positive gap remains at every positive angle. For the full-spectrum Poisson preparation with unbiased harmonic rounding and equal weights across each angular-momentum multiplet, take $K$ from the [isotropic multiplet readout](#periodic-ou-periodic-so3-extension). Then $[1-K(\delta_{\min})]/[\theta\log(1/\theta)]$ tends to $(A_{\rm P}\kappa/4)(1-1/\sqrt2)$. The geometric gap is determined before a Riemann zero is sampled.

For matching endpoints alone, assign angle $\alpha$ to each orthogonal leg and use the composite axis for the single turn. Then

$$
\alpha=2\arccos\sqrt{\cos(\theta/2)},\qquad
q_j(\alpha)q_i(\alpha)=c^2+sc(i+j)-s^2 k,\quad
c=\cos(\alpha/2),\ s=\sin(\alpha/2).
$$

Now $2\alpha/\theta\to\sqrt2$. At fixed angular speed the total duration of the two legs divided by the duration of the single leg also tends to $\sqrt2$. Within $0<\alpha<\pi$, the composite axis is a body diagonal exactly at $\alpha=\pi/2$, when $\theta=2\pi/3$. At $\alpha=\pi$ it is the coordinate axis $-k$. Matching these directions is a geometric check. Implementing a particular intermediate angle with a single native discrete gate requires a separate gate-word check.

`ARGUED` At the endpoint $\alpha=\pi$ the equivalence can be tested with the addresses of §38.18 itself. Write $C_u(q)=u q u^{-1}$ and use native gates with equal left and right rotors. Execute each address pair from left to right,

$$
W_i=(1,33),\qquad W_j=(1,65),\qquad W_k=(1,14).
$$

giving $-i,-j,-k$ in both rotor factors, respectively. Executing $W_i$ and then $W_j$ gives $(-j)(-i)=-k$ on each side, exactly as for $W_k$. Reversing the order gives $(-i)(-j)=k$. Both orders act as the same $C_k(q)$ on every input quaternion, while an observer who can track one rotor factor's sign can distinguish them. Enumeration of the eight diagonal addresses gives eight two-instruction realizations of each coordinate half-turn conjugation within this set. Every elementary gate has order three, so the order-two coordinate half-turn needs at least two instructions.

`MODEL` If every address takes a common duration $\tau>0$, the direct program $W_k$ takes $2\tau$ on the instruction clock and the two-leg program takes $4\tau$. These words witness endpoint gate equivalence for a single turn and a pair about orthogonal axes. Measuring a single-sided lift, instruction time, or an intermediate vertex adds an observable absent from the endpoint action.

`ARGUED` The same gates test whether the endpoint and the instruction clock can be matched together. Flipping every sign in the six lines inverts both rotor factors. Address $n$ thus has inverse address $30030/n$. Compare the following two four-instruction programs,

$$
(1,33,1,65),\qquad(1,14,30030,1).
$$

The first turns about $i$ and then about $j$, through a half-turn each. The second turns through a half-turn about $k$ and applies a gate followed by its inverse. Both have the signed rotor pair $(-k,-k)$ and finish at $4\tau$ for a common instruction duration $\tau$. Any address followed by its inverse can fill the last two slots of the second program, giving $64$ ordered paddings with the same endpoint and duration.

For the rational input $q=(3+4i)/5$, the first route returns to $q$ at $2\tau$, while the second reaches $(3-4i)/5$. Their real inner product is $-7/25$, so even after identifying overall signs the projective midpoint distance is $\arccos(7/25)>0$. The terminal state and total instruction time give identical observations for the two programs. A midpoint reading distinguishes them. Padding inserts an observable excursion and its return into the route. The unpadded single constant-speed arc has its own duration.

### Can the nineteen-site shell realize equal clock readings with shortest lifts? {#periodic-ou-fixed-shell-log-clock-gap}

Use the [nineteen-site shell of Chapter One](ch01-behrend-shell-and-frequencies.md#def-ou-ch01-behrend-shell), with squared radius $R=867$, retaining edges of squared chord length at most $804$. On each edge choose the shortest rotor generating the spherical rotation, take its spinor angle $\alpha$ to be half the central angle, and use the clock $T(\alpha)=-K\log\cos\alpha$ with $K>0$. For the direct route $AC$ and the broken route $ABC$ on a retained triangle, let $x,y,z$ be the squared chord lengths of $AB,BC,AC$ in that order. No triple gives equal clock readings under this prescription.

`ARGUED` The half-angle identity $\cos^2\alpha=1-x/(4R)$ gives

$$
\frac{T_{AB}+T_{BC}-T_{AC}}{K}=-\frac12\log r,\qquad
r=\frac{(4R-x)(4R-y)}{4R(4R-z)}.
$$

If $r=1$, then $4R(x+y-z)=xy$, so $3\cdot17^2$ divides $xy$. The only retained squared chords divisible by $17$ are $68,136,544$. Each contains a single factor of $17$ and none is divisible by $3$. Each chord would therefore have to supply one factor of $17$, leaving the product without a factor of $3$. The same divisibility obstruction rules out a right angle at $B$ on the spherical shell triangle, whose condition is $2R(x+y-z)=xy$.

`CERT` Exact comparison gives the size of the gap. Enumerate all triples of shell vertices and retain the $529$ whose three edges satisfy the chord bound. Taking each vertex as the middle site gives $1587$ comparisons. The least value of $\max(r,1/r)$ for the rational numbers above is $868/867$, attained in $6$ cases. The least absolute clock discrepancy is therefore $(K/2)\log(868/867)$. One witness is $A=(1,5,29), B=(13,13,23), C=(17,7,23)$ with $(x,y,z)=(244,52,296)$. This quantifies the restriction imposed by the fixed discrete shell, shortest lifts and the chosen timing law.
