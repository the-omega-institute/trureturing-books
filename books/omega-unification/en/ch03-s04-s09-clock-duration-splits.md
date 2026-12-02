# Identifying ordered clock rates from duration splits

Vary the relative leg durations while keeping the marginal rate law fixed. The resulting reading can distinguish features of the joint preparation.

<a id="jump-clock-grid-split-reconstruction"></a>

**How can one duration ratio identify which clock rate followed which?** `MODEL` Calibrate both legs to the same equally spaced catalogue $x_i=a+i(b-a)/(m-1)$, $0\le i<m$, where $m\ge2$, $0<a<b\le1$ and $b/a<\log3/\log2$. The ordered pair $(i,j)$ has unknown probability $p_{ij}$. Share one independently sampled zero across the two steps and scan the master delay $t$ at fixed split. Give the first leg duration $t/(m+1)$ and the second $mt/(m+1)$. Their effective rate is
$$
S_{ij}=\frac{x_i+mx_j}{m+1}=a+(i+mj)\Delta,\qquad \Delta=\frac{b-a}{m^2-1}.
$$
The index $i+mj$ takes every value from $0$ through $m^2-1$ exactly once.

`ARGUED` At $t_{ij}=\log2/S_{ij}$, only this pair reaches the first prime, and all physical delays are below $\log3$. The full mean’s slope therefore jumps by $J S_{ij}p_{ij}$, where $J=(\log2)/\sqrt2$. Dividing by the known factor recovers this cell probability, including a zero probability. For any duration ratio all $m^2$ effective rates lie in $[a,b]$, so their smallest separation is at most $\Delta$. The specified ratio attains the bound. In master delay the closest pair occurs at the fast end, with separation $(\log2)\Delta/[b(b-\Delta)]$.

`CERT` Take $m=4,\ a=2/3,\ b=5/6$. At duration ratio $1:4$, the sixteen effective rates are spaced by $1/90$ and the closest two kinks are more than $0.0112$ apart. Use the [three-point window](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-prime-parity) of half-width $0.003$ at each setting. All physical delays lie in $[0.5,1]$ and the absolute smooth curvature is below four. If each mean has error at most $10^{-6}$, each recovered $p_{ij}$ has absolute error at most $(4\cdot0.003+4\cdot10^{-6}/0.003)/(aJ)<0.041$. This one duration ratio requires a scan across sixteen kinks.

<a id="jump-clock-exchangeable-split-alias"></a>

**If the two legs are exchangeable, can a full equal-duration spectrum tell how their clocks are paired?** `MODEL` Take rates $x_i=2/3+i/18$ for $0\le i\le3$. Each preparation draws an ordered index pair $(i,j)$. Its law is symmetric in the two legs. The detector reads the effective rate through the phase accumulated at one common zero frequency drawn independently of the indices.

`ARGUED` Expand $H(z,w)=(z-1)(w-1)(z-w)^2$, with coefficients $h_{ij}$ of $z^iw^j$. Prepare two populations with respective probabilities $\max(h_{ij},0)/6$ and $\max(-h_{ij},0)/6$. Each has total mass one and is symmetric. The identities $H(z,1)=H(1,w)=0$ give the same single-leg marginals, and $H(z,z)=0$ gives the same distribution of $i+j$. The equal-duration effective rates thus have identical laws, including the exact full-spectrum mean at every delay. Four rates are the minimum needed for this exchangeable ambiguity on a single equally spaced catalogue. The generating polynomial of any such difference must be divisible by $z-1,w-1,z-w$. Symmetry makes the quotient after division by $z-w$ antisymmetric, so it vanishes again on the diagonal. A nonzero difference therefore has degree at least three in each variable.

`CERT` Give the legs durations $t/3,2t/3$. The effective rate becomes $s_k=2/3+k/54$ with $k=i+2j$. The coefficient of $z^6$ in $H(z,z^2)$ is $-3$, so the probability difference at $s_6=7/9$ is $-1/2$. At $t_*=9\log2/7$ only this rate reaches the first prime, giving a slope jump difference of $-7\log2/(18\sqrt2)$, first minus second. Take a three-point window of half-width $0.005$. The nearest other kink lies more than $0.020$ away, and all physical delays lie in $[0.5,1]$. With absolute errors at most $10^{-5}$ per raw mean, the jump error is at most $0.028$ for each population, leaving an observed difference of magnitude greater than $0.13$. [Three-point jump error](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-prime-parity)

<a id="jump-clock-splice-joint-law"></a>

**If the two rates can vary continuously, how many duration splits identify their joint distribution?** `MODEL` Draw an ordered pair $(X_1,X_2)$ on $[0,1]^2$ and use the same independent zero on both legs. Give them durations $wt,(1-w)t$, holding the clock preparation fixed. The exact delay curve is $\mathbb E Y(tS_w)$, where $S_w=wX_1+(1-w)X_2$. The [logarithmic coefficient inversion](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) gives the distribution of $S_w$ from any open interval inside $0<t<\log2$. Each split here uses an interval of exact means.

`ARGUED` Any infinite set of distinct splits suffices. For $n\ge1$,
$$
\mathbb E S_w^n=\sum_{j=0}^n\binom nj w^j(1-w)^{n-j}\,\mathbb E[X_1^jX_2^{n-j}].
$$
The right side is a polynomial of degree at most $n$ in $w$, fixed by its values at $n+1$ distinct splits. The basis functions are independent because division by $(1-w)^n$ gives powers of $w/(1-w)$. This recovers all mixed moments degree by degree, and polynomial approximation on the compact square determines the joint law.

Conversely, for any finite list of predetermined splits there are two different joint distributions with identical complete curves at every setting, even when both individual marginals are supplied. Add $0,1$ to the listed splits. For each $w$ choose a short nonzero vector $v_w$ perpendicular to $(w,1-w)$. Convolve the signed measures $\delta_{v_w/2}-\delta_{-v_w/2}$ and translate the result by $(1/2,1/2)$. Short enough vectors keep the support inside the square. In each listed projection at least one factor projects to zero, so the convolution does also. The convolution itself is nonzero because a sufficiently small Fourier frequency perpendicular to none of the vectors makes every sine factor nonzero. Normalize the positive and negative parts separately to obtain the two populations. [One duration ratio on a finite equally spaced catalogue](#jump-clock-grid-split-reconstruction)

<a id="jump-clock-split-selection-control"></a>

**How can an observer check whether changing the duration split changes the preparation?** `MODEL` The [joint-law reconstruction from many splits](#jump-clock-splice-joint-law) holds the joint preparation fixed. There are exchangeable clock populations varying smoothly with the split $w$ for which both marginals and the effective rate $S_w=wX_1+(1-w)X_2$ agree with those of two independent uniform clocks at every setting.

`ARGUED` Choose a nonzero smooth compactly supported function $h$ in the open unit square, symmetric under exchange of coordinates. Set $D_w=(1-w)\partial_x-w\partial_y$ and put
$$
k_w=\partial_x\partial_y D_wD_{1-w}h,\qquad p_w(x,y)=1+\epsilon k_w(x,y).
$$
The $k_w$ are uniformly bounded, so a single sufficiently small $\epsilon>0$ makes every $p_w$ nonnegative. The derivatives $\partial_x\partial_y$ preserve both uniform marginals. Exchanging the coordinates reverses the signs of both directional factors, leaving the density symmetric. Every smooth test function satisfies $D_wg(wx+(1-w)y)=0$. Integration by parts gives $\int g(S_w)k_w=0$, so the entire delay scan at any one setting agrees with the independent preparation. Yet
$$
D_wD_{1-w}=-\partial_x\partial_y+w(1-w)(\partial_x+\partial_y)^2 .
$$
The term with variable coefficient $w(1-w)$ is nonzero. Every nonzero directional derivative is injective on smooth compactly supported functions, since a function with zero derivative along every parallel line is constant there and vanishes outside its support.

A control is available if the instrument can read $S_w$ and $S_v$ on the same reusable pair of clocks, preserving the pair through both readings. For $w\ne v$,
$$
X_1=\frac{(1-v)S_w-(1-w)S_v}{w-v},\qquad
X_2=\frac{wS_v-vS_w}{w-v}.
$$
If both readings have absolute error at most $\eta$, each recovered rate has absolute error at most $\eta\max(2-w-v,w+v)/|w-v|$. At $w=1/3,v=2/3$ the factor is three. This control uses paired observations of individual clocks.
