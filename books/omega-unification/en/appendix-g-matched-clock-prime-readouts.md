# Reading Matched-Clock Returns with Prime Phases

The two registered loops share their endpoints, length, proper time and closed-loop trace. Compare their readouts with one fixed mount for each route. Each instrument can tilt by up to $\eta$ and has free azimuth. Their unperturbed axes lie at latitudes $0$ and $\lambda=\arcsin\sqrt{405317/30313442}$. The positive common scalar part satisfies $w^2=405000/405317$. At zero tilt the maximum absolute inner product of registered Spin lifts is $M=w^2+(1-w^2)\cos\lambda$. The original transport calculation also gives the formula for general fixed-axis registration. [Endpoint tangents and frame transport](appendix-a-arc-body-transport.md#ou-equal-clock-route-frame-details)

## Registration and rotation error

`ARGUED` How much error makes the two registered returns consistent with one report? The registration acts by conjugation in a common input/output frame. With the matched pair’s maximum spin overlap $M$, the sharp common-report radius in operator norm is $\sqrt{1-M^2}$ for arbitrary real matrices. The triangle inequality gives the lower bound and the arithmetic midpoint of the closest pair attains it. If the report must be a rotation, the radius is $\sqrt{2(1-M)}$. Operator distance between rotations is $2\sin(\theta/2)$ as a function of their principal relative angle $\theta$. The angle triangle inequality forces at least half the closest angle $2\arccos M$, and the shortest rotation geodesic gives an attaining midpoint. In Frobenius norm both radii gain a factor $\sqrt2$, since the difference of any two rotations has two equal nonzero singular values when they differ. For arbitrary matrices the Frobenius result follows by taking the midpoint again. In the actual pair these operator radii are about $0.003239223869$ and $0.003239228118$, respectively. In general, reflections fixing $n$ replace $|ww'+aa'|$ in $M$ by $|ww'|+|aa'|$: a reflection $H$ acts on the axial vector by $(\det H)H$, which reverses its longitudinal component and still allows any transverse azimuth.

The same argument gives the exact joint tradeoff with the independent tilt bound $\eta$. Write $P=w^2=405000/405317$, $s=1-P$, and $\tau=\max(0,\lambda-2\eta)$. The nearest relative angle of the axes as unoriented lines is exactly $\tau$. The absolute latitudes relative to the reported tangent can each move by at most $\eta$. Their absolute difference lower-bounds the angle between their lines, because absolute latitude is spherical distance to the equator and is invariant under reversing the axis. To attain the limit, move each axis toward the other on the same meridian, tilting by at most $\eta$. This gives positively aligned representatives with dot product $\cos\tau$. For any other registration, $|P+s(u_1\cdot u_2)|\le P+s\cos\tau$. Thus replace $M$ by $P+s\cos\tau$ in the two radius formulas. The noiseless limit occurs at $\eta=\lambda/2$, as in the axial gate test for the matched pair.

If a rotation report must also have the exact common trace, both comparison lifts and the report lift can take the same positive scalar part $w$. Every report axis as a line is at angle at least $\tau/2$ from at least one allowed axis, by the triangle inequality for the angle between lines. Its absolute lift inner product with that return is at most $K=P+s\cos(\tau/2)$. The axis midway between the closest positively aligned axes attains both bounds at once. The sharp operator radius in this trace-constrained rotation model is therefore $2\sqrt{1-K^2}$. At zero tilt it lies in $(0.00324058708,0.00324058709)$. The arithmetic midpoint for arbitrary matrices already preserves the trace, so imposing the trace there leaves its radius unchanged.

A finite trace tolerance interpolates between the two rotation models. Let $x\in I\subseteq[0,1]$ be the permitted nonnegative scalar part of the report lift, where the closed interval $I$ comes from its normalized trace $(4x^2-1)/3$. The preceding line-angle bound and bisector construction still apply for each $x$. Put $c_*=\cos(\tau/2)$ and $U=P+s c_*^2$. The largest achievable smaller overlap is the maximum over $I$ of $w x+\sqrt{s}\,c_*\sqrt{1-x^2}$. It is attained by clipping $w/\sqrt U$ to $I$, since this function increases to its unconstrained maximum at that point and decreases afterward. Call the clipped overlap $L$. The joint operator radius is $2\sqrt{1-L^2}$. For a symmetric trace tolerance about the exact common trace, the unrestricted rotation radius is already attained when the tolerance reaches $4P(1/U-1)/3$.

## Inversion-odd traces at actual zeros

`ARGUED / CERT` The first two positive zeros already distinguish the matched routes when the instrument keeps only the part of the gate trace that changes sign under reversing the closed loop. Keep one fixed mounting per route through all marked exposures. At each selected zero, measure the signed trace once on the forward loop and once on its inverse. If $q=(w,\mathbf x)$ is the positive-scalar loop lift and $(u_j,v_j)$ are the two-beat gate factors specified by the signs of the first twelve prime-phase cosines, put $T_j(q)=4\operatorname{Re}(qu_j)\operatorname{Re}(qv_j)$. The frozen RH supplies the unit phases $p^{\rho-1/2}=e^{i\gamma\log p}$. The half-difference $(T_j(q)-T_j(q^{-1}))/2$ is $2w\,b_j\cdot\mathbf x$, where $b_j=-2(u_{j,0}\operatorname{Im}v_j+v_{j,0}\operatorname{Im}u_j)$. The terms of even degree in $\mathbf x$ cancel. A constant offset within each pair also cancels. Closed absolute errors of radius $e$ in the two raw traces give exactly the interval $[-e,e]$ of possible errors in their half-difference. Distances between reports below refer to the vector of these half-differences.

Use the preceding mounting allowance $0\le\eta<\lambda/2$ with independent tilts for the two routes. Write $s=\sqrt{1-w^2}$ and set
$$
d=s\,[\sin(\lambda-\eta)-\sin\eta],\qquad
R=s\,[\cos\eta-\cos(\lambda-\eta)]=d\tan(\lambda/2).
$$
Write $(x,y,z)$ for the three-leg imaginary vector minus the two-leg one. The positive three-leg axial orientation gives $z\ge d$, and the difference of horizontal radii gives $\sqrt{x^2+y^2}\ge R$. Both closest latitudes can be attained. At those latitudes the horizontal difference can point in any direction and have any length between $R$ and $s[\cos\eta+\cos(\lambda-\eta)]$, by changing the relative azimuth. If $B_N$ stacks $b_j$ for the first $N$ positive zeros, the common-report radius is $w\min\|B_N(x,y,z)\|_\infty$ over these mountings. A closest pair attains it using the report midpoint.

The exact radii for $N=1$, $2$–$4$, $5$–$6$, $7$–$18$, $19$–$141$, and $N\ge142$ are, respectively, $0$, $wR/\sqrt2$, $wd/2$, $wd$, $w(d+R)$, and $2wd$. The first row measures only $y$, and both routes can give zero. Rows one and two give the horizontal lower bound $R/\sqrt2$. Through row four, the witness $(R/\sqrt2,-R/\sqrt2,d)$ also cancels the sum row. Row five adds $z-x-y$ up to sign, and with row four gives $z\le |x+y|+|z-x-y|$. The witness $(d/4,d/4,d)$ attains the lower bound $d/2$. Its horizontal length is feasible since $R/d=\tan(\lambda/2)<1/(2\sqrt2)$ and the maximum horizontal length divided by $d$ is $\cot((\lambda-2\eta)/2)$. Row seven adds $z$. The witness $(R,0,d)$ attains $d$ through index $17$, and $(R/\sqrt2,-R/\sqrt2,d)$ attains it at $18$, when $z+x+y$ also appears. Index $19$ completes the four signed rows $z\pm x\pm y$. Their maximum magnitude is $z+|x|+|y|\ge d+R$. At $(R,0,d)$ every row through $141$ is at most $d+R$. The first row of magnitude $2$ in the axial coefficient occurs at $142$ and is $2z$ up to sign. In the complete two-beat gate family, each axial row with axial coefficient of magnitude $2$ is purely axial. The other nonzero axial coefficients and their transverse coefficients have magnitude at most $1$, and transverse-only coefficients have magnitude at most $2$. Thus the same witness attains $2d$ for all later prefixes. At $\eta\ge\lambda/2$ the mounted loop lifts can agree, giving radius zero for every prefix.

The interval calculation certifies the address signs at the first 142 actual positive zeros and checks the row restrictions over the full native family. With exact alignment the positive radii above are approximately $0.000132598$, $0.001616263$, $0.003232527$, $0.003420048$, and $0.006465053$ in raw trace units. With three degrees of tilt per mount they are approximately $0.0000127895$, $0.0001558941$, $0.0003117883$, $0.0003298754$, and $0.0006235766$. [Zero address and native row certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/eaa0e2a5df00704042f2952dfbe63517a513105a/experiments/ch39-omega-research/replay/matched-return-odd-zero.py)

## The raw forward and inverse traces

`ARGUED / CERT` Retaining the raw pair of traces at each of the first two positive zeros gives a larger tolerance than keeping their half-differences. Denote the two mounted loop vectors by $(x_i,y_i,z_i)$ and write $h_i=(x_i,y_i)$ and $m_i=x_i+y_i$. At zero one the two traces are $2y_i(\mp w+m_i-z_i)$. At zero two they are $2x_i(\pm w+m_i+z_i)$. Thus the half of the largest raw-trace difference for fixed mounts is
$$
F=\max\{w|y_2-y_1|+|\Delta[y(m-z)]|,\quad
          w|x_2-x_1|+|\Delta[x(m+z)]|\},
$$
where $\Delta$ subtracts the two-leg value from the three-leg value. Equal closed error balls first meet at the minimum of $F$. Zero one alone admits an exact collision by taking $y_i=0$ on both loops.

For $0\le\eta<\lambda/2$ as above, let $r_a=s\cos\eta$, $r_b=s\cos(\lambda-\eta)$, $z_a=s\sin\eta$, and $z_b=s\sin(\lambda-\eta)$. The raw radius $e_{\rm raw}$ satisfies
$$
\frac{d\,s\cos(\lambda+\eta)}{\sqrt2\,[1+s(4+\sin\eta)/w]}
\ \le e_{\rm raw}\le\frac{wR+r_bz_b-r_az_a}{\sqrt2}.
$$
For the lower bound, $w\|h_2-h_1\|_\infty\le F$, and $\|(m_2h_2-m_1h_1)\|_\infty\le4s\|h_2-h_1\|_\infty$. Split the difference of $z_i h_i$ as $(z_2-z_1)h_2+z_1(h_2-h_1)$. Its first term has norm at least $d\,s\cos(\lambda+\eta)/\sqrt2$. Combine the bounds with $|z_1|\le s\sin\eta$ and the fact that the two even differences have maximum magnitude at most $F$. The upper bound uses the closest latitudes and chooses both horizontal projections along $(1,-1)/\sqrt2$, so $m_i=0$. In this small-latitude range $r_bz_b>r_az_a$.

For fixed $0<w<1$ in the spin observation model and $\eta=\kappa\lambda$ with $0\le\kappa<1/2$, these raw bounds have order $\lambda$ as $\lambda\to0$. The two-zero half-difference radius $wR/\sqrt2$ has order $\lambda^2$. At the actual matched pair with exact endpoint alignment, interval subdivision places the raw radius in $(0.00019526,0.00019528)$. It is enough to search the first roll over one full turn and the second relative roll in $[-0.02,0.02]$ radians. For a pair with $F\le0.00019528$, the first two odd readings bound the squared horizontal difference by $2(0.00019528/w)^2$. The chord identity gives the contribution $4r_ar_b\sin^2(\delta/2)$ from the principal relative roll $\delta$, and the interval check rules out $|\delta|\ge0.02$. The subdivision bounds $F$ below on the remaining rectangle. The rolls $0.71859$ and $0.71845339$ radians give the upper enclosure. [Zero address and native row certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/e8080c7d1e61ffb0f681e4e0d4914a9da686f2a1/experiments/ch39-omega-research/replay/matched-return-raw-zero.py)

The complete raw trace panel reaches $2wd$ first at zero $142$. To see the upper bound, use the closest latitudes and the witness with vector difference $\Delta\mathbf x=(R,0,d)$. For any two-beat gate the odd contribution to the half-gap is at most $w(d+R)$ unless its normalized row is $\pm 2$ times the axial unit vector. The even contribution is at most $2\|\mathbf x_2\mathbf x_2^{\mathsf T}-\mathbf x_1\mathbf x_1^{\mathsf T}\|_{\rm op}\le4s\sqrt{d^2+R^2}$, by expanding the difference of outer products. For the actual pair $w(1+R/d)+4s\sqrt{1+(R/d)^2}<2w$. An axial coefficient of magnitude two requires one gate factor to be a scalar unit and the other to be the signed axial unit. Indeed any nonscalar Hurwitz unit either has scalar part zero or has all four coordinates of magnitude one half. Such a purely axial maximal row has zero even contribution to the gap, and at $142$ it gives the lower bound $2wd$ in every mounting. The same witness keeps every earlier full raw prefix strictly below $2wd$ when $d>0$.

## Recovering the return vector with prime weights

`MODEL / ARGUED / CERT` A measured odd trace can retain the first three prime phase cosines while discarding its two-beat gate label and zero index. Use the same mount for the whole panel. At the selected zero height $\gamma_j$, record $Z_j=(T_j(q)-T_j(q^{-1}))/2$ and the weights $t_j=(\cos(\gamma_j\log 2),\cos(\gamma_j\log 3),\cos(\gamma_j\log 5))$. Report three averages $N^{-1}\sum_j t_j Z_j=2w B_N\mathbf x$ with $B_N=N^{-1}\sum_j t_j b_j^{\mathsf T}$.

The [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) gives $\rho=1/2+i\gamma$ and hence the unit prime phases $p^{\rho-1/2}=e^{i\gamma\log p}$. For a nonzero integer frequency vector $m$ in the twelve prime phases, $\prod p^{m_p}\ne1$ by unique factorization. The fixed-frequency Landau formula at the ratio or its reciprocal gives a zero sum of order $O_m(T)$, while the positive zero count grows as $T\log T/(2\pi)$. Weyl's criterion gives the uniform measure on the twelve-torus. The gate rule is discontinuous only where a cosine is zero, a null set for this measure. The first-degree Walsh coefficients of the normalized row $b$ for the first trigram are $-e_k/8$, where $e_k$ is the corresponding imaginary coordinate vector. In fact, with each trigram lift $(1,a)/2$, the left product has scalar $(1-c\cdot a)/4$ and vector $(a+c+c\times a)/4$. The right product uses the other two trigrams. Substitution in $b=-2(u_0\operatorname{Im}v+v_0\operatorname{Im}u)$ gives the coefficient. A cosine weight kills all terms with independent sign bits other than its chosen bit. Its mean with the chosen sign is the mean of $|\cos|$, which is $2/\pi$. Thus
$$
B_N\longrightarrow -I/(4\pi),\qquad 2wB_N\mathbf x\longrightarrow -w\mathbf x/(2\pi).
$$

The finite matrix for the first five actual positive zeros has smallest singular value greater than $0.1231$. At prefixes 142 and 512 the corresponding bounds are $0.04484$ and $0.06335$. These bounds are certified by Sylvester's criterion for $B_N^{\mathsf T}B_N$ minus the squared bound times $I$. At any certified prefix a Euclidean error $e$ in the three reported averages permits inversion error at most $e/(2w\sigma_{\min}(B_N))$. For the actual matched pair and independent mounts within $\eta<\lambda/2$, the two sets of average reports are separated by at least $2w\sigma_{\min}(B_N)\sqrt{d^2+R^2}$. Reversing the sign convention for the trace changes the sign of the recovery matrix and preserves these bounds. [Zero address and native row certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/4e4336c37529ad8f5907886aa62efe524dcb0ed3/experiments/ch39-omega-research/replay/matched-return-prime-demodulation.py)

## Sharp bounded-error radii

`ARGUED / CERT` Suppose each raw signed trace has independent bounded additive error of radius $e$, and the observer retains the three prime-weighted half-difference averages. The half-difference at each zero can have any error in $[-e,e]$. Write $p_j=B_N^{-1}t_j/N$ and $K_N=\sum_{j\le N}[-p_j,p_j]$, the set of all sums of those scaled columns with coefficients in $[-1,1]$. After applying $B_N^{-1}$, the two possible reports meet exactly when $w\Delta\mathbf x\in eK_N$ for an admissible mounted difference $\Delta\mathbf x$. This uses the symmetry of the error set and the attainable report midpoint.

Put $J_N=\sum_j|(p_j)_z|$. The lower bound $wd/J_N$ follows from the axial coordinate of $\Delta\mathbf x$ being at least $d$. The point $v_N=J_N^{-1}\sum_j\operatorname{sgn}((p_j)_z)p_j$ has axial coordinate one. If its horizontal length lies in $[R/d,\cot((\lambda-2\eta)/2)]$, the closest latitudes realize $dv_N$, and the lower bound is sharp. In the replay, the horizontal lengths for $N=5,142,512$ are approximately $0.76709,0.51023,0.10704$. Each exceeds $R/d=\tan(\lambda/2)$ and lies below $\cot(\lambda/2)$. Thus the formula holds for all $0\le\eta<\lambda/2$ at these prefixes. At exact alignment the individual raw error radii are approximately $0.00135089604$, $0.00031802202$, and $0.00037814798$. These prefix values show that keeping more zeros in the same three averages can reduce tolerance to bounded per-reading errors.

The same error model has a sharp large-catalogue limit. The support function of $K_N$ is $N^{-1}\sum_j|u\cdot B_N^{-1}t_j|$. The torus limit above and $B_N\to-I/(4\pi)$ give uniform convergence on the unit sphere to $4\pi\,\mathbb E|u\cdot X|$, with $X_i=\cos\theta_i$ for independent uniform angles. Uniformity follows from the bounded columns and a finite net on the sphere. The limit is strictly positive on that sphere, so the associated gauges converge uniformly on compact sets. Consequently the finite-catalogue collision radii converge to the minimum of the limiting gauge over mounted differences, multiplied by $w$.

Write $t=R/d$ and $H_\phi(s)=\mathbb E|X_3+s(\cos\phi\,X_1+\sin\phi\,X_2)|$. For $0\le s\le1/\sqrt2$, the support $H_\phi(s)$ is largest in the horizontal diagonal direction. Indeed, conditioning on the difference of the first two angles makes $\cos\phi\,X_1+\sin\phi\,X_2$ a cosine with squared amplitude $1+\sin(2\phi)\cos(\theta_1-\theta_2)$. Each even moment is largest when $|\sin(2\phi)|=1$. For $|y|\le1$, the function $\mathbb E|X_3+y|=(2/\pi)(\sqrt{1-y^2}+y\arcsin y)$ has nonnegative even coefficients, so the moment comparison gives the support comparison. Testing polar vectors with horizontal direction parallel to the mounted difference gives the lower bound
$$
wd\max_{0\le s\le1/\sqrt2}\frac{1+ts}{4\pi H_{\pi/4}(s)}.
$$

The nearest latitudes realize $(R/\sqrt2,R/\sqrt2,d)$. For this diagonal difference, unconditional symmetry and averaging the polar vector with its horizontal coordinate swap reduce the gauge maximum to diagonal polar vectors with nonnegative coordinates. Normalize their axial component to one and use $s$ for their horizontal norm. At $s_0=1/\sqrt2$, $H'_{\pi/4}(s_0)\ge s_0/\pi$ by $\arcsin y\ge y$ for $y\ge0$, applied after pairing signs. Also $H_{\pi/4}(s_0)\le\sqrt{3/4}$ by its second moment. Since $t<0.06$, the derivative numerator $tH-(1+ts)H'$ is negative at $s_0$ and is nonincreasing by convexity. This also covers purely horizontal polar vectors by passing to the limit $s\to\infty$. The displayed lower bound is therefore attained.

For the diagonal support put $F(s)=(\pi/2)H_{\pi/4}(s)$. The even moments of the horizontal diagonal variable are $\binom{2k}{k}^2/8^k$. Integrating the power series for $(1-y^2)^{-1/2}$ twice gives the coefficient of $s^{2k}$ in $F$ as that moment times $\binom{2k-2}{k-1}/[4^{k-1}(2k-1)2k]$. Interval evaluation with a geometric tail encloses the maximizer between $0.11534409120$ and $0.11534409122$. At exact alignment the limiting raw error radius lies in $(0.0004054193686,0.0004054193688)$. All of these thresholds refer to the readout that discards the individual zero labels after forming the three averages.

Among three bounded, Riemann-integrable weights that each depend only on their own prime phase, have mean zero, and have nonzero correlation with its sign bit, the sign weights are optimal in this limiting error model. Write $S_i=\operatorname{sgn}\cos\theta_i$ and $c_i=\mathbb E[f_i(\theta_i)S_i]$. Averaging the other nine phase signs gives $\mathbb E[b\mid\theta_1,\theta_2,\theta_3]=-S/8$. The limiting calibration matrix for weights $f_i$ is therefore $-\operatorname{diag}(c_i)/8$. After inversion the error support function is $8\mathbb E|\sum_i u_if_i/c_i|$. Since $\mathbb E[f_i/c_i\mid S]=S_i$, Jensen's inequality bounds it below by $8\mathbb E|\sum_i u_i S_i|$. Sign weights attain this support simultaneously for every $u$. Their limiting error body is thus contained in every error body from this separable class. Inclusion orders the collision radii in the opposite direction.

Averaging the eight sign patterns gives $\mathbb E|u\cdot S|=\max(\|u\|_\infty,\|u\|_1/2)$. In particular the dual constraint for the gauge is $\|u\|_\infty\le1$ and $\|u\|_1\le2$ after the factor eight is removed. The gauge is the sum of the largest two absolute coordinates divided by eight. Every mounted difference has gauge at least $(d+R/\sqrt2)/8$, since $z\ge d$ and the larger horizontal absolute coordinate is at least $R/\sqrt2$. The diagonal difference at the nearest latitudes attains it, since $R<d$. The optimal separable-weight collision radius is $w(d+R/\sqrt2)/8$, or approximately $0.00042064053577$ at exact alignment.

The same optimum holds when each of the three weights depends jointly on the first three prime phases. Write $T$ for the column of weights and $C=\mathbb E[TS^{\mathsf T}]$. First suppose $C$ is invertible. Normalize to $P=C^{-1}T$ so that $\mathbb E[PS^{\mathsf T}]=I$. The inverse noise body has support $8\mathbb E|u\cdot P|$. Conditioning $P$ on $S$ and then replacing the resulting vector function by its odd part under $S\mapsto-S$ can only decrease the support. The linear Walsh coefficients remain those of $S$. The only other odd term on the three-sign cube is cubic, so the new vector function is $P_\beta(S)=S+\beta S_1S_2S_3$ for some $\beta\in\mathbb R^3$. Let $L_\beta$ denote the noise body of $P_\beta$ with the factor eight removed. It contains $0$, the signed coordinate units, and $\beta$, by using coefficient functions $0$, $\pm S_i$, and $S_1S_2S_3$.

For $a,b\in\{-1,1\}$, put $q=((a,b)+ab\beta_\perp,1+ab\beta_z)$. The body contains $e_z-q/2$. Starting with the coefficient $S_3$ produces $e_z$. Flipping it on the one antipodal pair with $S_3S_1=a$ and $S_3S_2=b$ subtracts $q/2$ because the pair has mass $1/4$. Choose $ab$ so that $ab\beta_z=-|\beta_z|$, and take the member of the two opposite choices $(a,b)$ with $\|q_\perp\|\ge\sqrt2$.

If $|\beta_z|\le1$, set $\rho=1+tq_z/\|q_\perp\|\le1+t/\sqrt2$ and $\tau=2t/(\rho\|q_\perp\|)\le1$. Then $\rho(e_z-\tau q/2)$ has axial coordinate one and horizontal length $t$, so it is the normalized difference of two nearest-latitude mountings. For $1<|\beta_z|<2$, scaling $e_z-q/2$ to axial coordinate one gives a point in $L_\beta$ with horizontal length at least $\sqrt2/3$. The segment from $e_z$ attains horizontal length $t$. If $|\beta_z|\ge2$, combine $\operatorname{sgn}(\beta_z)\beta$ with a signed horizontal coordinate unit using weights $1/|\beta_z|$ and $1-1/|\beta_z|$. Choose the unit sign so it reinforces the corresponding horizontal component. This point has axial coordinate one and horizontal length at least $1/2$, and the same segment argument applies. Since $t<0.06$, in every case the mounted difference lies in $(1+t/\sqrt2)L_\beta$ after scaling by $d$. The original inverse noise body contains $8L_\beta$, so the joint weights cannot exceed the sign-weight radius.

For singular $C$, mix the weights with an arbitrarily small positive multiple of $S$, choosing multiples off the finite set where $C+\varepsilon I$ is singular. In the original report coordinates both the signal matrix and the noise body depend continuously on those weights in uniform norm. The latter follows by bounding the change in its support function. Compactness of the mounted difference set and passage to the limit give the same upper bound on the radius. Riemann-integrable weights give these population report and noise bodies as zero-catalogue limits.

If the weights can see all twelve prime phases, three averages attain the full-panel radius $2wd$. For coordinate $i$ use the weight $\operatorname{sgn}(b_i)\mathbf1_{b=\pm2e_i}$. The two-beat gate family gives positive mass $p_i$ to each such axial class. The $i$th ideal mean is $4wp_ix_i$, and its per-route error is at most $ep_i$. From the axial mean and $\Delta x_3\ge d$, a common report therefore requires $e\ge2wd$. The nearest-latitude difference $(R,0,d)$ gives equality by choosing opposite error profiles, since every uncompressed row on that witness has magnitude at most $2d$.

Every prime phase is required to reach that ceiling within this coordinate-visibility model. If a phase is hidden, pair the native sign strings in each visible class by flipping the sign of one hidden phase. An axial row of magnitude two requires one product factor to be scalar and the other to be a signed axial unit. In terms of successive trigram signs $a,c$, the scalar configuration has $c\cdot a=-3$, and a pure axial unit has $c\cdot a=1$. Flipping any bit in the pair of trigrams changes $c\cdot a$ and breaks the required type. The other product factor is fixed, so their roles cannot exchange. At most half the completions in any visible class give an axial row of magnitude two. On $(R,0,d)$ the other rows have magnitude at most $d+R$. Thus the magnitude of every conditional ideal row on this witness is at most $(3d+R)/2$. The adversary cancels all weighted differences by using opposite error profiles equal to $w$ times that conditional row, with the sign chosen to cancel the signal. This gives an upper bound $w(3d+R)/2$ on the common-report radius whenever a phase is hidden, even when the observer retains the entire conditional mean. For $\eta<\lambda/2$ one has $R<d$, so this bound lies strictly below $2wd$. [Zero address and native row certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/8aadba2b963172d626ea2a342373eafb60ec331c/experiments/ch39-omega-research/replay/matched-return-prime-noise.py)

## One hidden prime phase

The following optimization takes place on the Haar torus for all bounded measurable weights. For a fixed weight whose product with each gate row is Riemann integrable, Weyl's criterion also identifies the corresponding infinite-prefix signal average. The sign-class indicator weights used to attain the bounds have that property.

`ARGUED / CERT` Hiding exactly one phase gives a sharp radius when the visible conditional means are retained. For each of the twelve choices of hidden phase, the conditional rows, oriented to have positive axial coefficient, include $(\pm 1/2,\pm 1/2,3/2)$ with all four horizontal sign choices. These rows follow by averaging the two native rows for each hidden sign, enumerating all $2^{12}$ addresses by the exact Hamilton products. A negative axial row may be used with its overall sign reversed, which preserves the absolute error radius.

On any mounted difference $(x,y,z)$ the maximum over those four row magnitudes is $(3z+|x|+|y|)/2\ge (3d+R)/2$. The nearest-latitude difference $(R,0,d)$ attains the upper bound proved above. Thus the radius for the whole conditional report is exactly $w(3d+R)/2$, regardless of which phase is hidden. Four averages suffice to attain it. Each average selects a visible sign class realizing one of the four rows, with an overall sign if required. The class probability multiplies both the signal and its error tolerance and cancels in the radius.

Three specified combinations of the four class means also have a sharp radius. After normalizing each mean by its class probability and orienting the rows, keep the mean over the four horizontal signs and the two means weighted by the respective horizontal signs. The omitted direction is parity, the product of those signs. Put $c=3z/2$, $a=x/2$, and $b=y/2$. In raw-error units divided by $w$, the distance to a common report is the minimum over $k\in\mathbb R$ of
$$
\max\bigl(|c+k|+|a+b|,\ |c-k|+|a-b|\bigr).
$$
This uses the full cube of class-mean errors before keeping the three combinations. Averaging the two entries gives a lower bound $c+\max(|a|,|b|)$. At the nearest-latitude diagonal difference $(R/\sqrt2,R/\sqrt2,d)$, take $k=(|a-b|-|a+b|)/2$. Both $c+k$ and $c-k$ are positive and the two entries agree, attaining the lower bound. Thus these three means have sharp radius $w(3d+R/\sqrt2)/2$.

`ARGUED / CERT` In the Haar-torus model, three fixed bounded measurable weights of the visible phases have optimal radius $w(3d+R/\sqrt2)/2$ when one phase is hidden. The preceding three sign combinations attain it. For the universal upper bound, index the $2^{11}$ visible sign classes by $j$. Each report induces one vector of signed integrals of its weight over the classes, even when the weight varies inside a class. For an upper bound the adversary may use a constant error on each class. The resulting space $L$ of report coefficient vectors has dimension at most three. Reverse coefficient and error signs in the classes whose axial row coefficient is negative, and write $a_j$ for the resulting oriented conditional row.

For these classwise errors, the radius at a fixed mounted difference $v$, in units of $w$, is
$$
\max_{\ell\in L,\ \|\ell\|_1\le1}\sum_j \ell_j (a_j\cdot v).
$$
Indeed, the reports vanish on $\ker L$, the common nullspace of all coefficient vectors, and the radius is the $\ell^\infty$ distance from the ideal vector $(a_j\cdot v)_j$ to $\ker L$. Duality gives the formula. Opposite raw errors on the two routes realize every classwise perturbation of the normalized half-difference.

Use the four feasible differences $v_{\sigma,\tau}=(\sigma R/\sqrt2,\tau R/\sqrt2,d)$, where $\sigma,\tau\in\{-1,1\}$. Mount both routes at their closest latitudes on a common meridian. Rotating that meridian around the reported tangent realizes each of the four horizontal directions with the same lengths $R$ and $d$. Put $c=3d/2$ and $g=R/\sqrt2$. For each difference, the class group $G_{\sigma,\tau}=\{j:a_j=(\sigma/2,\tau/2,3/2)\}$ gives value $c+g$. Outside that group every value has absolute magnitude at most $c$. For axial coefficient $3/2$ this follows from the top-row list, and for smaller axial coefficient the bound is $d+2\sqrt2 R<c$ by $R/d<1/8$. These bounds are uniform across the twelve choices of hidden phase.

If $\ell$ of $\ell^1$ norm at most one gives more than $c+g/2$ at its difference, then its signed coefficient sum on the matching group is greater than $1/2$. In fact, if $P$ and $Q$ are the positive and absolute negative masses on the group, the value is at most $(c+g)(P-Q)+c(1-P-Q)\le c+g(P-Q)$. Suppose all four differences had radius greater than $c+g/2$. Choose one exceeding vector in $L$ for each difference and sum its coefficients separately on the four disjoint groups. The four resulting vectors in $\mathbb R^4$ form the rows of a strictly diagonally dominant matrix. Its diagonal entry is greater than $1/2$ and its off-diagonal absolute row sum is less than $1/2$. The matrix has rank four, whereas the group-sum image of $L$ has dimension at most three. Thus one of the four differences permits collision by radius $w(c+g/2)$.

`ARGUED / CERT` With one or two fixed weights of the visible phases, the Haar-torus optimum is $3wd/2$. To see the upper bound, let $A\ell=\sum_j\ell_j a_j$ on the report coefficient space $L$ above. The image $H=A(L)$ has dimension at most two. The horizontal projections of the vectors in $H$ with axial coordinate zero span at most a line when $H$ contains a vector with nonzero axial coordinate. Choose a horizontal unit vector $u$ perpendicular to that line. There is a real $\kappa$ such that $u\cdot (A\ell)_\perp=\kappa (A\ell)_z$ throughout $L$. Put $M=\max_{\ell\in L,\ \|\ell\|_1\le1}|(A\ell)_z|$. At the two feasible differences $(\pm Ru,d)$ the radii in units of $w$ are $|d\pm R\kappa|M$. The smaller is bounded by $\max(dM,R|\kappa|M)$. The row bounds give $dM\le3d/2$ and $R|\kappa|M\le2\sqrt2R<3d/2$. If all image vectors have axial coordinate zero, either one of the same nearest-latitude differences has radius at most $2\sqrt2R$ for an arbitrary horizontal unit $u$.

One report attains $3wd/2$ by selecting any class with oriented row $(0,0,3/2)$. The exact enumeration finds such a class for every hidden phase. Thus the optimal radii for one or two, three, and four or more weights are respectively $3wd/2$, $w(3d+R/\sqrt2)/2$, and $w(3d+R)/2$.

`ARGUED / CERT` For a finite prefix of actual ordinates, a weight chosen for that prefix can attain the full-panel radius even when only two exact prime angles are visible. Let the visible primes be $p\ne q$. Two different ordinates $\gamma$ and $\gamma'$ cannot agree modulo $2\pi$ in both coordinates. Such agreement would give $(\gamma-\gamma')\log p=2\pi m$ and $(\gamma-\gamma')\log q=2\pi n$ for nonzero integers $m,n$, contrary to unique factorization. Thus the visible angle pairs for distinct ordinates are distinct. If an ordinate occurs with multiplicity, all its copies have the same row.

For any prefix containing ordinate 142, center a continuous weight with values in $[0,1]$ at the two visible angles of that ordinate. Set the weight to one there and zero outside a ball that excludes all other visible angle pairs in the prefix. The exact ordinate replay gives normalized odd row $(0,0,\pm2)$ at 142. The report therefore has collision radius $2wd$. Its weight selects only this axial observation, where every mounted difference has $z\ge d$. The feasible difference $(R,0,d)$ gives the full-panel upper bound. This construction uses the locations of the observed phase pairs and permits the weight to depend on the prefix. The Haar-torus optimum above uses fixed weights and phase classes of positive measure. [Zero address and native row certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/c571f0a71b2d78663b48ce42ff1530dfbe8defd3/experiments/ch39-omega-research/replay/matched-return-one-hidden-phase.py)

## When a finite zero prefix first attains the full axial radius {#ou-one-hidden-axial-prefix}

Use the first $N\le512$ actual positive critical-line ordinates and the signs of their cosine phases on the first twelve primes. Hide any one sign coordinate. Each report averages the forward-minus-inverse half-differences with a fixed bounded weight on the remaining eleven-sign classes. Each raw trace has independent error bounded by $e$. Keep the mounted-return geometry with $0\le\eta<\lambda/2$. Put $d=r(\sin(\lambda-\eta)-\sin\eta)$ and $R=r(\cos\eta-\cos(\lambda-\eta))$, where $r^2=317/405317$, $w^2=405000/405317$, and $\sin^2\lambda=405317/30313442$.

For every hidden prime, the first prefix at which a single report attains radius $2wd$ is $N=142$. The radius remains $2wd$ through $N=512$ for each of the eleven hidden primes besides $7$. With $7$ hidden it is exactly $3wd/2$ for $181\le N\le206$ and $2wd$ in the rest of $142\le N\le512$. The same values are optimal over all collections of fixed bounded visible-sign weights.

Write $A_C=(x_C,y_C,z_C)$ for the empirical mean of the native normalized rows in an occupied visible class $C$. For a mounted difference $V$ the half-gap of the class mean is $w A_C\cdot V$. Constant errors within each class realize the full independent error cube on the class means. Thus at a common $V$ the inequalities $w|A_C\cdot V|\le e$ for all classes give a simultaneous collision for every weighted report. The mounted differences satisfy $V_z\ge d$ and include $V=(R,0,d)$. Since $R/d=\tan(\lambda/2)<1/8$, this witness bounds the radius above by

$$
wd\max_C\left(|z_C|+\frac18|x_C|\right).
$$

A purely axial class $(0,0,\pm c)$ gives the lower bound $cwd$ with one class indicator. The closest latitudes attain $V_z=d$, so its own radius is exactly $cwd$.

The Arb replay certifies all 6144 sign decisions at 160 bits. It evaluates the existing integer Hamilton row at each sign word, groups rows by the eleven visible signs, and tests the displayed upper bound with rational arithmetic for all twelve choices and all 512 prefixes. It certifies an axial class with $c=2$ at every stated full-radius prefix and one with $c=3/2$ throughout the interruption. The first two rows with axial magnitude two occur at indices $142$ and $207$. When hiding $7$, the class of index $142$ receives the second row $(0,0,1)$ at index $181$. Its empirical mean becomes $(0,0,3/2)$. The class of index $207$ restores the full radius. The report weight is allowed to depend on the known prefix length and the hidden coordinate.

### Shorter prefixes and their minimum report counts

Before index $142$, the best radii with one sign hidden still equal the full half-difference panel radii. The five intervals $N=1$, $2$–$4$, $5$–$6$, $7$–$18$, and $19$–$141$ give $0$, $wR/\sqrt2$, $wd/2$, $wd$, and $w(d+R)$, respectively. The positive radii require respectively two, one, one and four reports.

The full panel supplies the upper bounds because a collision of all individual half-differences gives a collision of any aggregate. The replay checks the attaining rows in occupied visible classes, up to overall signs. Through $N=4$, the two pure horizontal classes attain $wR/\sqrt2$ once both appear. A single report then has a horizontal row, and rotating the closest-latitude difference perpendicular to it gives zero. At $N=5$–$6$, average the oriented class means on $x+y$ and $z-x-y$ to measure $z/2$. At $N=7$–$18$, a pure axial class measures $z$. From $19$ to $141$, four classes realize $z\pm x\pm y$. Their largest magnitude is $z+|x|+|y|$ and reaches its minimum $d+R$ at $(R,0,d)$.

To see why four reports are necessary on the last interval, orient the empirical class rows to have $z_C\ge0$. For a family of reports let $L$ be the span of their coefficients on class means, including the known class frequencies. The collision radius at $V$, divided by $w$, is

$$
\max_{\ell\in L,\ \|\ell\|_1\le1}\sum_C\ell_C A_C\cdot V .
$$

Indeed the class-mean error cube gives the distance from the signal vector to the common kernel of the reports in the supremum norm, whose dual is the displayed maximum. At each $V_\pm=(\pm R,0,d)$, the only rows that can attain absolute reading $d+R$ have $z_C=1$, $x_C=\pm1$, and positive reading. For the individual rows before $142$ this follows from their checked coefficient bounds. Averaging in a class preserves equality only when all constituents attain equality with the same overall sign. Every maximizing $\ell$ must therefore be a nonnegative vector of norm one supported on these classes for its chosen sign.

The coefficient set $L\cap\{\|\ell\|_1\le1\}$ is a polytope with finitely many vertices. For sufficiently small angles $\theta$ in the feasible difference $(\pm R\cos\theta,R\sin\theta,d)$, only vertices maximizing at $V_\pm$ can reach $d+R$. On those vertices the score is $d+R\cos\theta+R\sin\theta\sum_C\ell_Cy_C$. To attain $d+R$ on both sides of $\theta=0$ requires one maximizing vertex with a strictly positive transverse coefficient and another with a strictly negative coefficient. These are independent because each is nonnegative and has norm one. The class supports at $V_+$ and $V_-$ are disjoint, so the two pairs force $\dim L\ge4$.

## Two hidden prime phases

`ARGUED / CERT` Hiding two prime phases gives seven families of conditional gate rows. Work in the Haar product model with independent bounded errors in each forward and inverse trace. Write the twelve signs in four trigram blocks $a,b,c,d$ in the order used above. The native row is
$$
b_i=-\frac{(CA)_0(DB)_i+(DB)_0(CA)_i}{8},\qquad A=(1,a),\quad B=(1,b),\quad C=(1,c),\quad D=(1,d).
$$
This expression is multilinear in the separate signs. Averaging over the four completions of a hidden pair therefore amounts to setting the two signs to zero. Orient each conditional row to have nonnegative axial coordinate. The replay checks the zero-substitution identity for all $66\cdot 1024$ conditional classes, and gives the following top axial coefficient $c_*$, centered horizontal inradius $q$, and minimum number of fixed bounded weights attaining the full conditional radius $w(c_*d+qR)$.

| Family | Hidden pairs | $c_*$ | $q$ | Minimum weights |
| --- | ---: | ---: | ---: | ---: |
| A | 4 | $1$ | $1/\sqrt2$ | 4 |
| B | 4 | $1$ | $1/2$ | 4 |
| C | 36 | $5/4$ | $1/2$ | 4 |
| D | 10 | $3/2$ | $0$ | 1 |
| E | 4 | $1$ | $3/4$ | 6 |
| F | 4 | $1$ | $1/2$ | 4 |
| G | 4 | $1$ | $3/4$ | 6 |

Two signs in one trigram have types A, B or F according as their coordinates are $xy,xz,yz$. Signs in different product factors $CA$ and $DB$ have type C. For signs in different trigrams within the same product, coordinate pairs $xx,xy,yx,yy,zz$ have type D, pairs $xz,zx$ have type E, and pairs $yz,zy$ have type G. The top horizontal hulls are centrally symmetric. A has vertices $(\pm1,0),(0,\pm1)$. B has $(0,\pm1),(\pm1/2,\pm1/2)$ and F exchanges axes. C is the square $(\pm1/2,\pm1/2)$. D is the origin. E has vertices $(\pm1,\pm1/2),(\pm1/2,\pm3/4)$ and G exchanges axes. Pairs of signs in these vertex lists vary independently.

For any mounted difference $(x,y,z)$, the top rows give magnitude at least $c_*z+q\sqrt{x^2+y^2}\ge c_*d+qR$. The closest mounting circle includes every horizontal direction. Choose a direction normal to a closest edge of the hull, or any direction in type D. At this witness the top rows have magnitude at most $c_*d+qR$. Every lower row has axial coefficient at most $c_*-1/4$ and horizontal norm at most $2\sqrt2$, and $2\sqrt2 R<d/4$. Its magnitude is strictly below $c_*d$. This proves the full radius.

To retain it with fixed bounded weights, let $L$ be their coefficient space on visible sign classes. With classwise constant errors, each witness radius in units of $w$ is the maximum ideal contrast over $L\cap\{\|\ell\|_1\le1\}$. The actual radius can be smaller when the weights vary within classes. At the normal of a closest edge with $q>0$, equality requires active vectors to have norm one and nonnegative coefficients supported on that edge. As the normal rotates slightly in either direction, at least one active vertex of the coefficient polytope must have positive tangent reading and one negative. If, for example, all active tangent readings were nonnegative, a small negative rotation would make each active value $c_*d+R(q\cos\theta+b\sin\theta)$ strictly smaller, with all inactive vertices still below threshold. The two active vectors are independent. The opposite edge has disjoint support and yields two more independent vectors. Thus four weights are necessary. The four axis vertices of A and the four sign corners of B, C and F each attain their corresponding radius. The single axial class in D attains $3wd/2$.

In E, the closest edges are $y=\pm3/4$. The four independent vectors just obtained are supported on their classes, where $|x|\le1/2$. If $L$ has dimension at most five, its projection outside those classes has dimension at most one. Normalize a generator of that projection to have $\ell^1$ norm one. Its signals on the mounted differences $(\pm R,0,d)$ are $U\pm V$ with $|U|\le d$ and $|V|\le2R$. At one of those differences the magnitude is at most $d$. At that same difference each inside coefficient contributes at most $d+R/2$ per unit of absolute mass. Hence the witness radius is at most $w(d+R/2)$, contradicting retention of the full radius. If the projection vanishes the same inside bound suffices. Six reports attain the full radius by taking the four rows at $(\pm1/2,\pm3/4)$ and two averaged rows $(\pm1,0)$ from the respective vertical pairs of top vertices. The resulting hexagon has inradius $3/4$, with its oblique edges at distance $3/\sqrt{13}$. The proof for G exchanges axes. [Exact two-hidden-phase row replay](https://github.com/the-omega-institute/trureturing-experiments/blob/6209f30f68961524eb17002d8e0f6cf1e13c2e50/experiments/ch39-omega-research/replay/matched-return-two-hidden-faces.py)

`ARGUED / CERT` For the two-hidden-phase tables of types A and C, the sharp radii with three fixed bounded weights are $w(d+R/2)$ and $w(5d/4+R/(2\sqrt2))$. In either type the other axial rows have magnitude strictly below $cd$ on the circle of closest mounting differences, with $c=1$ or $5/4$ respectively. One or two weights have optimal radius $wcd$. Indeed the dimension-two upper bound from the one-hidden-phase case depends only on the top axial coefficient and the horizontal bound. A tangentially balanced average over the four top vertices attains $wcd$.

For the three-weight upper bound we can replace convex combinations of the four top vertices by their vertex coefficients. Each oriented top row has axial coefficient $c$. Replace its coefficient in a dual vector by the same coefficient times a convex decomposition into the four vertices. The linear replacement preserves signal at every mounted difference, contracts the $\ell^1$ norm, and takes the report space to a space of dimension at most three. Keep all lower rows as separate coordinates. For A, the top vertices are $(\pm1,0),(0,\pm1)$ and the top center is their average. For C, the top vertices are $(\pm1/2,\pm1/2)$ and any top row $(a,b)$ has coefficient $(1/2+\sigma a)(1/2+\tau b)$ on vertex $(\sigma/2,\tau/2)$.

For A, use the four cardinal points of the closest mounting circle. At each point precisely one vertex has reading $cd+R$, and every other retained coordinate has absolute reading at most $cd$. For C, use the four diagonal points. They have the same property with the excess $R/\sqrt2$. Write the excess as $g$. A dual vector of $\ell^1$ norm at most one exceeding $cd+g/2$ must have coefficient greater than $1/2$ at the unique maximizing vertex. Such a vector for each of the four witnesses would give four linearly independent projections onto the vertex coordinates by strict diagonal dominance. Therefore at least one witness permits collision by $w(cd+g/2)$.

For A, order the four selected readings $z+x,z-x,z+y,z-y$. Keep the overall mean and the two opposite-pair differences, dropping the direction $(1,1,-1,-1)$. The induced error radius at a fixed difference, divided by $w$, is the minimum over $k$ of $\max(|z+k|+|x|,|z-k|+|y|)$. It is at least $z+(|x|+|y|)/2\ge d+R/2$. At $(R,0,d)$ the choice $k=-R/2$ attains equality. For C, retain the same three Walsh means as for one hidden phase, applied to the four sign-corner rows at axial coefficient $5/4$. Optimizing the missing parity coordinate gives the lower bound $5z/4+\max(|x|,|y|)/2$. The closest diagonal realizes $5d/4+R/(2\sqrt2)$ with equality. The bounds use independent bounded errors in the original forward and inverse traces and their actual induced errors in the means.

## Small horizontal clearance with three means

`ARGUED` The three-weight radius for type B and its transpose F has a sharp first-order coefficient as the ratio $t=R/d$ tends to zero in the same mounting model. More generally, keep the finite native row table fixed, normalize $d=1$, and let $t$ tend to zero through mounting models in which all differences satisfy $z\ge1$ and $\sqrt{x^2+y^2}\ge t$, and the full closest-difference circle $(tu,1)$ is feasible for horizontal unit vectors $u$. Let $r_*$ be the largest radius of a centered horizontal disk admitting a nonnegative affine lift to probability vectors on the top axial rows. If $r_*>0$, the optimized three-weight radius in units of $w$ is
$$
c_*+r_*t+o(t).
$$
A lift gives three fixed weights whose span represents every point in the disk with coefficient norm one. The resulting ideal contrasts reach $c_*z+r_*\sqrt{x^2+y^2}$ at each mounted difference, yielding the lower bound.

For the upper coefficient, choose three-dimensional report spaces within $o(t_n)$ of the optimum along a sequence $t_n\downarrow0$ and take a convergent subsequence of these spaces in the finite-dimensional Grassmannian. Let $r$ be the limiting excess divided by $t_n$. At each fixed unit direction $u$ choose a maximizing dual vector $\ell_n$ of norm at most one for classwise constant errors. Write its axial and horizontal images as $a_n$ and $h_n$. The value is $a_n+t_nu\cdot h_n$. Since $a_n\le c_*$ and the horizontal images are bounded, one has $a_n\to c_*$ and $\liminf u\cdot h_n\ge r$. A convergent subsequence of vectors has limit in the limiting report space, with axial image $c_*$. Equality in the axial bound forces a nonnegative probability vector supported on the top rows. Thus the horizontal image of this probability slice has support at least $r$ in every direction. By convex separation it contains the centered disk of radius $r$. When $r>0$ the linear map to total mass and two horizontal coordinates has rank three, so its inverse on the limiting space gives an affine lift of this disk. Therefore $r\le r_*$.

For B take one representative from each antipodal pair, $p_1=(0,1)$, $p_2=(1/2,1/2)$, $p_3=(1/2,-1/2)$. Write $r_0=(1+\sqrt3)^{-1}$ and set $b_1=(0,(1-1/\sqrt3)/2)$ and $b_{2,3}=(1/2,\pm1/(2\sqrt3))$. The six probabilities $r_0|b_i|\pm b_i\cdot X$ lift the disk $|X|\le r_0$, by $2r_0\sum_i|b_i|=1$ and $2\sum_i p_i b_i^{\mathsf T}=I$. To prove optimality of the lift, write arbitrary affine probabilities as $a_j+b_j\cdot X$. Their identities give $\sum a_j=1$, $\sum p_j b_j^{\mathsf T}=I$, and $a_j\ge r|b_j|$. The matrix $D=\operatorname{diag}(\sqrt3,1)$ satisfies $|D^{\mathsf T}p_j|\le1$ on all top rows. Taking the trace after multiplying the second identity by $D$ gives $1+\sqrt3\le\sum|b_j|\le1/r$. Thus $r_*=r_0$. The actual matched pair fixes $t=\tan(\lambda/2)$. For that positive ratio the construction gives a lower bound and the unrestricted exact radius remains open.

`ARGUED` An explicit quadratic upper remainder follows in the same setting. Let $H$ bound the horizontal norms of all oriented rows, let $\delta>0$ be the difference between the maximal axial coefficient $c_*$ and the largest lower axial coefficient, and let $n$ count the distinct top horizontal rows. Assume $0<t\le\delta/(2H)$. For a fixed report space with radius at least $w(c_*+qt)$ in $d=1$ units and $q\ge0$, choose a dual vector $\ell$ at each closest difference $(tu,1)$. Its axial image $a$ satisfies $c_*-a\le Ht$. The sum of the absolute coefficients on the lower rows is at most $(c_*-a)/\delta$, and the sum of the absolute negative coefficients on the top rows is at most $(c_*-a)/(2c_*)$. Both estimates follow by subtracting the axial image from $c_*\|\ell\|_1$.

Let $m$ be the signed coefficient sum on the top rows. From the axial image, $m\ge 1-Ht/\delta\ge1/2$. Delete the lower coefficients, divide the top coefficients by $m$, and aggregate equal horizontal rows. The resulting vector has sum one and every coordinate is at least $-Ht/c_*$. Its horizontal image has support at least $q-H^2t/\delta$ in the chosen direction if this bound is positive. Indeed the full horizontal reading is at least $q$, the lower contribution has absolute value at most $H^2t/\delta$, and $m\le1$. All these vectors lie in the image of the same report space under the linear map deleting and aggregating coefficients, a space of dimension at most three.

If $r=q-H^2t/\delta>0$, the convex hull of these normalized vectors, with its closure, projects onto a set containing the centered disk of radius $r$. The same rank-three inverse produces affine coefficients $a_j+b_j\cdot X$ summing to one on that disk and bounded below by $-Ht/c_*$. For a dual matrix $D$ with $|D^{\mathsf T}p_j|\le1$ on the top rows, tracing the affine identity gives
$$
r\operatorname{tr}D\le r\sum_j|b_j|\le 1+nHt/c_*.
$$
In B/F, use the matrix above and its transpose under exchanging axes, with $n=7$, $H=2\sqrt2$, $c_*=1$ and $\delta=1/4$. Together with the affine construction this gives, for $0<t\le1/(16\sqrt2)$,
$$
1+r_0t\ \le\ \frac{\rho_3(t)}w\ \le\
1+r_0t+\bigl(32+14\sqrt2\,r_0\bigr)t^2 .
$$
The upper bound also holds when $r\le0$, directly from its definition. This yields the first-order coefficient with a uniform quadratic remainder over the fixed-weight designs.

## Finite zero counts and their limiting readout radii

`ARGUED / CERT` For the first 512 actual positive zeros, the exact decision of whether hiding a specified pair of phases preserves radius $2wd$ reduces to an axial sign-class test. In a visible sign class, write $m_j$ for the average of its observed native rows. On the feasible difference $(R,0,d)$ the magnitude of every native row reading is at most $2d$. Equality occurs only for the two rows $(0,0,\pm2)$, because the other rows satisfy $|b_z|+(3/50)|b_x|<2$ and $R/d<3/50$. An average can attain magnitude $2d$ on that witness only if all its entries are the same signed axial row. Such a class is also sufficient. Its single normalized indicator mean gives magnitude $2z\ge2d$ at every mounted difference. Thus this test characterizes the ceiling for any positive report budget in the visible-sign model. If it fails, even the full empirical conditional report admits a common reading at a strictly smaller radius.

The interval replay checks every sign of every zero used and verifies all $66\cdot512$ pair and prefix decisions. At prefix 142, 62 pairs attain the ceiling. Among the pairs that ever miss it between 142 and 512, the last failure is at prefix 279, for the hidden phases of primes 3 and 31. Every pair attains the ceiling at every prefix from 280 to 512.

`ARGUED` For a large cutoff $T$, consider all full twelve-sign frequencies, counting zero multiplicity. Write their masses as $2^{-12}(1+e_b)$ and assume $\max_b|e_b|\le\epsilon<1$. In a class of visible signs, the mean $m$ of the completion deviations $e_b$ gives the relative class mass $1+m$. Its empirical completion probabilities are proportional to $1+e_b$. The total variation from uniform completions is at most
$$
\frac{\epsilon^2-m^2}{2\epsilon(1+m)}
\ \le\
\frac{\epsilon}{1+\sqrt{1-\epsilon^2}}.
$$
Indeed the chord upper bound for $|e_b-m|$ on $[-\epsilon,\epsilon]$ has mean $(\epsilon^2-m^2)/\epsilon$. Maximizing the ratio over $m$ gives the second inequality. At $\epsilon=0$ the variation is zero.

Let $D$ be the largest Euclidean diameter of the native rows within a visible class. Each empirical conditional row differs from its Haar row by at most $D\epsilon/(1+\sqrt{1-\epsilon^2})$. This follows by decomposing the probability difference into its equal positive and negative masses and comparing convex averages of the native rows. For each fixed normalized coefficient space, the quotient dual formula bounds the change in the radius at a mounted difference by $w$ times the largest absolute change in a class reading. Every difference has norm at most $2s$, with $s=\sqrt{1-w^2}$. Taking the infimum over mountings and the supremum over coefficient spaces of dimension at most $k$ gives the same uniform bound for every optimal $k$-mean radius. All visible classes occur when $\epsilon<1$, so probability normalization is available in each class. For one hidden phase the squared diameter is always 3. For two hidden phases the possible squared diameters are 8, 9 and 12.

For the actual sharp height cutoff, these relative errors satisfy $\epsilon=O(1/\log T)$. Use the frozen classical RH theorem to turn the sharp-cutoff Landau sum into a sum of unit phases. Let $P$ be the product of the first twelve primes and use the product squared Fejér kernel with bandwidth $H=\lfloor\log T/(2\log P)\rfloor$. In the Fourier box, a nonzero mode has rational frequency $A/B$ with $AB\le P^H$, using its reciprocal when necessary. The Landau remainder $O(\sqrt{AB}\log^2(3T))$ before dividing by the zero count is summable over this box with $o(1/\log T)$ normalized error. The exact prime-power terms lie on the coordinate axes, where geometric decay also gives $O(1/\log T)$. Thus the smoothed law has density $1+O(1/\log T)$. The positive-mass kernel neighborhood of width $H^{-1}$ gives a bound on unsmoothed boundary strips, and shifting each coordinate gives $O(H^{-1})$ error for each sign box. The constants are uniform over the fixed twelve-sign table. The finite optimum for every fixed budget of sign means therefore approaches its Haar optimum at rate $O(1/\log T)$. [Sharp-cutoff Landau estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) · [Boundary-strip argument](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words) [Certified sign-prefix replay](https://github.com/the-omega-institute/trureturing-experiments/blob/a643c08cc3eaa12cd7c3c7a8d4f231427bbcb1ca/experiments/ch39-omega-research/replay/matched-return-two-hidden-axial-prefix.py)

## Sharp conditional radii at the first 512 zeros

`ARGUED / CERT` Retain every nonempty visible sign class after hiding two phases. Its normalized odd reading has ideal row equal to the empirical mean of the native rows in that class. Independent errors in the raw forward and inverse traces give the full cube of class-mean errors because a suitable constant error can be used in each disjoint class. Use the same fixed mounts across all readings.

For every hidden pair and every prefix from 1 through 18, the required horizontal, axial and signed corner rows of the full-panel calculation are preserved. The same witnesses therefore give the full-panel radii. From 19 through 141, the full conditional radius is $w(d+R)$ except for the entries in the following table. In its last column write the radius as $w(d+qR)$.

| Hidden primes | Prefixes | $q$ |
| --- | ---: | ---: |
| 7 and 17 | 68–78 | $1/\sqrt2$ |
| 13 and 23 | 44–78 | $\sqrt{2/5}$ |
| 31 and 37 | 23–25 | $0$ |
| 31 and 37 | 26–59 | $1/\sqrt5$ |
| 31 and 37 | 60–87 | $1/\sqrt2$ |

For these entries orient rows upward and take the horizontal convex hull of the rows at axial height one. It contains the origin and has centered inradius $q$. The maximum reading is at least $z+q\sqrt{x^2+y^2}$. A normal of the nearest supporting edge gives a feasible closest mounting difference with value $d+qR$. Every lower row has axial height at most $1/2$ and horizontal length at most $2\sqrt2$, so at this witness its magnitude is below $d$.

From prefix 142 through 512 there are 909 pair-and-prefix entries below $2wd$. In 567 of them the largest axial height is $3/2$ and a pure axial class at that height is present. An axis-aligned closest difference gives an upper bound $3wd/2$, matching the one-class lower bound. In 140 entries the unique highest row has axial height $3/2$ and horizontal component $p$ with $\|p\|_\infty=1/2$. The four rows $(\pm1,\pm1,1)$ also occur. With $S=|x|+|y|$, the maximum reading is at least $\max(3z/2-S/2,z+S)\ge4z/3$. An axial-latitude witness with horizontal length $d/3$ attains equality, as checked against every empirical row. One mean also attains it. Give mass $2/3$ to the highest row and mass $1/3$ to a convex average of the four corner rows whose horizontal component is $-2p$. The resulting row is $(0,0,4/3)$.

In the remaining 202 entries the top axial height is one and the four corner rows occur. They give $w(d+R)$, attained at $(R,0,d)$ because $|b_z|+|b_x|\le2$ for all native rows and therefore for all empirical rows. Four means are necessary to retain this radius. On the two opposite horizontal axis directions, only the top rows on the respective extreme edges reach the threshold. Rotating each direction slightly to either side requires two independent coefficient vectors supported on that edge, by the tangent-sign argument above. The edges have disjoint class support. Four corner means attain the bound. The replay evaluates the convex hull or the exact mounting witnesses for every prefix, using the same interval-certified signs. [Exact prefix replay](https://github.com/the-omega-institute/trureturing-experiments/blob/930f76bac3b3c83f78b3a0862666fc65580bfedc/experiments/ch39-omega-research/replay/matched-return-two-hidden-exact-prefix.py)

## Polynomial feasibility for three means at the actual mounting ratio

`ARGUED / CERT` For B/F, let $t=R/d$, let $p_j$ be the six noncentral top horizontal rows, and normalize $d=1$. Below the top axial face, all rows have reading of magnitude less than one on the closest mounting circle. The top center has reading one. For any three weights guaranteeing a radius $q>1$ in units of $w$, deleting those classes and aggregating duplicate top rows preserves a guarantee of at least $q$. In fact at each direction the deleted mass contributes at most its $\ell^1$ norm, so the retained normalized coefficient vector must still reach $q$. On the six remaining rows, a norm-one witness at $(tu,1)$ with image $(Z,X)$ satisfies $Z\le1$, $|X|\le1$. A value $Z+t u\cdot X>1$ implies $Z>0$ and $u\cdot X>0$, and hence the same witness works at every larger $z\ge1$ and horizontal length at least $t$ in that direction.

Let $M$ have columns $(1,p_j)$. If the physical image of a report space has a nonzero equation $aZ+b\cdot X=0$, choose a direction parallel to $b$ with sign such that the reading has magnitude $|Z||1-t|a|/|b||$. The bound $|Z|\le\min(1,|b|/|a|)$ for $a\ne0$ shows this magnitude is at most one. If $a=0$ it is $|Z|$. If $b=0$ it is at most $t$. Thus a guarantee $q>1$ requires rank three under $M$. Write its coefficient space as the image of the unique right inverse $C$ on that space, so $MC=I_3$. This leaves nine free real coordinates. Write row $j$ of $C$ as $(a_j,b_j)$. The induced noise body for these three weights is $K=C^{\mathsf T}[-1,1]^6$.

The guarantee $q$ is equivalent to the horizontal section of $qK$ at axial coordinate one lying within the disk of radius $t$. Indeed $(1,0)$ is interior to $qK$ because $C^{\mathsf T}\mathbf1=(1,0)$ and $q>1$. If the section contains a point beyond the disk, the segment from $(1,0)$ passes through a feasible closest mounting witness in the interior of $qK$. Conversely a closest mounting witness interior to $qK$ would let the section extend beyond the disk. The section is the projection of the intersection of the error cube $[-q,q]^6$ and the hyperplane with normal $(a_j)_j$. Its vertices are covered by saturating five cube coordinates and solving for one pivot. For each pivot with $a_j\ne0$ and each of the 32 sign patterns $\varepsilon_i$ of the other coordinates, put $A=\sum_{i\ne j}\varepsilon_i a_i$ and $B=\sum_{i\ne j}\varepsilon_i b_i$. The exact test is
$$
(1-qA)^2\le q^2 a_j^2
\quad\Longrightarrow\quad
\|q a_jB+(1-qA)b_j\|^2\le t^2 a_j^2.
$$
This gives 192 polynomial implications, with no discretization of mounting angles.

Write $q=1+rt$ and $\alpha=(\sqrt3-1)/2$. A direct upper bound is
$$
t r^2+(1-t+\alpha t/2)r\le\alpha(1+t/2).
$$
For any $b_i\ne0$, use a unit coefficient witness in direction $-b_i/\|b_i\|$, with image $(Z,X)$. It has $q-t\le Z\le1$ and negative coefficient mass at most $(1-Z)/2$. Its $i$th coefficient therefore gives
$$
a_i\ge r\|b_i\|+\left(\frac{q\|b_i\|}{t}-\frac12\right)\frac{1-Z}{Z}.
$$
The same bound on negative mass covers $b_i=0$ using any direction. Put $\kappa=t/(2q)$ and $\epsilon=(1-q+t)/(2(q-t))$. At least three $b_i$ have norm at least $\kappa$. Otherwise choose $u$ perpendicular to a largest $b_i$. Since $\sum b_i=0$, the projection onto $u$ of any second large row has magnitude bounded by the sum for the four small rows. Consequently $1=\sum_i(u\cdot p_i)(u\cdot b_i)\le8\kappa<1$, since $4t<1$. Summing the coefficient bound loses at most $3\epsilon$. Taking trace against $D=\operatorname{diag}(\sqrt3,1)$ in $\sum_i p_i b_i^{\mathsf T}=I_2$ gives $r(1+\sqrt3)\le1+3\epsilon$. Rearrangement gives the displayed inequality. The rational replay verifies the lower design and shows that at the actual ratio the optimum coefficient lies between $1144/3125$ and $0.38629361818486820$. For F exchange horizontal coordinates. [Polynomial feasibility replay](https://github.com/the-omega-institute/trureturing-experiments/blob/a643c08cc3eaa12cd7c3c7a8d4f231427bbcb1ca/experiments/ch39-omega-research/replay/matched-return-two-hidden-polynomial-bound.py)

For the particular rational design, the exact coefficient is $965/2636$. The cube-section test gives equality at horizontal direction $(0,-1)$ at the physical ratio. Its remaining section vertices lie strictly inside the disk. [Exact radii replays](https://github.com/the-omega-institute/trureturing-experiments/blob/930f76bac3b3c83f78b3a0862666fc65580bfedc/experiments/ch39-omega-research/replay/matched-return-two-hidden-exact-design.py)

## A restriction on symmetrizing the three-mean design

`ARGUED` In the six-row B/F formulation, requiring the report space to be invariant under both horizontal coordinate reflections makes the exact optimum equal to the affine coefficient $\alpha=(\sqrt3-1)/2$ for $0<t\le3/50$. In particular, the signed design at the actual mounting ratio achieves a strictly larger radius than every report space with both symmetries.

Work with B. Let $C$ be the unique right inverse associated with a report space of resistance greater than one. Invariance and uniqueness force its coefficients on physical inputs $(Z,X,Y)$ to have two forms. The vertical pair has coefficients $aZ\pm bY$. The four corners have coefficients $cZ+\sigma X/2+\tau vY$ for $\sigma,\tau=\pm1$. The equations $MC=I$ give
$$
2a+4c=1,\qquad b+v=1/2.
$$
For a proposed radius $1+rt$ with $r>\alpha$, choose the norm-one witness at each of the following mounting directions. Such a witness has $0<Z\le1$ because the horizontal row norms are at most one and $t<1$.

Put $D=\sqrt{1/4+v^2}$. The sum of the four corner magnitudes is at least $2(|c|Z+|X|/2+|vY|)$. This follows by applying the triangle inequality to the four signed terms. The vertical pair contributes at least $2|a|Z$. Thus the direction $(1/2,|v|)/D$ gives
$$
1+rt\le Z+\frac{t}{D}\left(\frac12-(|a|+|c|)Z\right).
$$
If its right-hand coefficient of $Z$ is nonpositive, the right side is at most $t/(2D)\le t<1$. Otherwise $Z\le1$ gives $rD\le1/2-|a|-|c|$.

Since $r>\alpha>183/500$ and $D\ge1/2$, one has $|a|+|c|<317/1000$. This forces $0\le c<273/1000$ by $a=1/2-2c$. For all such $a,c$, $|a|+|c|\ge1/4$, so $D<125/183$. The rational inequality $(125/183)^2-1/4<(467/1000)^2$ gives $|v|<467/1000$. Consequently $|b|>33/1000$ and $2ct<|b|$. For the vertical direction, the pair contributes at least $2|bY|$ and the corners at least $4cZ$. The inequality $1+rt\le Z+t(1-4cZ)/(2|b|)$ now has positive coefficient of $Z$. It gives $r|b|\le1/2-2c=a$, in particular $a>0$. The corner bound becomes $rD\le c$.

Those two inequalities give a nonnegative affine lift of the centered disk of radius $r$ to the six coefficients at $Z=1$. The preceding trace test for $D_{\rm lift}=\operatorname{diag}(\sqrt3,1)$ gives $r\le\alpha$, a contradiction. The earlier affine construction with radius $\alpha$ has both reflection symmetries and attains the bound. F exchanges axes.

The improved rational B/F design preserves horizontal reflection in the first coordinate and attains exactly $386001/1054400$, exceeding $965/2636$ by $1/1054400$. The supporting section vertex again occurs in direction $(0,-1)$. [Exact design replay](https://github.com/the-omega-institute/trureturing-experiments/blob/8abc0cd964d4ea17f5c78826e15b1ec0278057f9/experiments/ch39-omega-research/replay/matched-return-two-hidden-exact-design.py)

## An exact feasibility test for five means

`ARGUED / CERT` The E/G five-mean problem can be expressed using eight rows and a five-dimensional polytope. Normalize $d=1$ and write $t=R/d$. At each closest mounting difference every lower axial row has magnitude below one. A report guaranteeing more than $w$ can discard those rows. In its $\ell^1$ dual description, the discarded coefficients contribute at most their absolute mass. Therefore the normalized retained coefficients still give the lower bound in each direction. Each retained top row is a convex combination of the eight vertices of the top face. Moving its coefficients to those vertices preserves its physical image and contracts the $\ell^1$ norm. On the eight vertices, a witness giving a value above one at $(1,tu)$ has positive axial image and positive horizontal image in direction $u$, since the axial magnitude is at most one and the horizontal norm at most $\sqrt5/2$. Thus the same witness also works at every allowed mounting with larger axial and horizontal lengths in that direction.

Let $L\subset\mathbb R^8$ be the space of coefficients of the five means. It suffices to consider dimension five, since enlarging a report space keeps all its previous contrasts. Write $L^\perp=\operatorname{im} A$ with $A$ an $8$ by $3$ matrix of rank three. Denote the lists of horizontal row coordinates by $p_x,p_y$. A common report at closest axial difference one and horizontal difference $(x,y)$ is possible at radius $qw$ precisely when some $v\in\mathbb R^3$ satisfies
$$
\|\mathbf1+x p_x+y p_y+Av\|_\infty\le q.
$$
This retains the common correlated error cube. The physical image of $L$ has rank three for any design with guarantee $q>1$. If that image obeyed $aZ+b\cdot X=0$ with $b\ne0$, the adverse direction parallel to $b$ would give at most $|Z|\,|1-t|a|/\|b\||\le1$, using $|Z|\le1$ and $\|X\|\le\sqrt5/2$. If $b=0$, only the horizontal contribution, at most $t\sqrt5/2$, remains. In particular $[p_x,p_y,A]$ has column rank five and the displayed slab intersection is bounded.

Since the origin lies in the interior for $q>1$, a guarantee of $qw$ is equivalent to the horizontal projection of this polytope lying in the disk of radius $t$. A vertex fixes any five independent slab rows to signed endpoints. Testing all $\binom85 2^5=1792$ choices therefore gives an exact finite criterion. After choosing a nonsingular three-row minor in $A$ and normalizing it to the identity, the global feasibility problem has fifteen free parameters in each such chart.

An explicit kernel certificate gives at least $q=1+(14621/20000)t$ at the physical ratio. In E order the horizontal positions as $(\pm1,1/2),(\pm1/2,3/4),(\pm1,-1/2),(\pm1/2,-3/4)$ with the positive sign first in each pair. The three kernel columns are determined by the following four-entry lists divided by $10^6$:
$$
(-1016,184,-13684883,10^6),\quad
(-183292,10^6,378246,0),\quad
(32,0,-13919673,10^6).
$$
Duplicate each entry of the first list within its pair. Put each entry of the other two lists on the positive position and its negative on the negative position. A basis of the orthogonal complement of the three kernel columns gives the five class-constant means. For G transpose the horizontal coordinates. [Kernel replay](https://github.com/the-omega-institute/trureturing-experiments/blob/8abc0cd964d4ea17f5c78826e15b1ec0278057f9/experiments/ch39-omega-research/replay/matched-return-five-means-section.py)

For this fixed design the exact critical radius is $w(d+cR)$ with $c\approx0.731073168209539302$. Set $M=[p_x,p_y,A]$ and $P=\{v\in\mathbb R^5\mid Mv\le\mathbf1\}$. The positive row weights $(43054649,43054649,43054649,43054649,4997504,4997504,68426079,68426079)$ annihilate $M$ on the left. Thus each recession direction satisfies $Mv=0$ and is zero by rank five, so $P$ is bounded. For each of the 56 five-row subsets $I$, retain $M_I^{-1}\mathbf1$ if $M_I$ is invertible and all eight of its readings are at most one. All eighteen retained vertices have readings greater than $-31$. Their largest squared horizontal norm is
$$
B^2=\frac{577066415191500000^2+2510190848556069396^2}{1883001495013697953^2},\qquad c=1/B.
$$
For $0<\alpha\le1/15$ the slab at $q=1+\alpha$ equals $\alpha P$. Its upper bounds define $\alpha P$ and the lower bounds follow from $1-31\alpha\ge-1-\alpha$. The actual ratio satisfies $t/B<1/15$. At $\alpha=t/B$ a maximizing vertex produces a collision in an attainable direction on the closest mounting circle. Below that value the projection lies strictly inside the circle. The positive axial and horizontal dual witness extends separation to larger mountings.

Changing the three kernel lists to $(1054,-176,-1752575,100000)$, $(-19245,100000,75557,0)$, and $(23,0,-1740715,100000)$, each divided by $10^5$, raises the coefficient to $0.731221232234484858\ldots$. The same 56 row sets give 18 retained vertices, all with readings above $-39$, and maximum squared horizontal norm $3426256229730717265685428245129/1831966066415008125973018166596$. The critical $\alpha$ lies below $1/19$, so the lower slab inequalities hold at every retained vertex.

For any five-mean space, $c\le r_*=(1+\sqrt{41})/10$. Use the four singleton groups $(\pm1/2,\pm3/4)$ and the two pairs $(\pm1,\pm1/2)$ grouped by the first sign. Give the singleton groups weight one and the pairs weight $k=(\sqrt{41}-1)/5$. Test the four signed unit directions $(\pm a,\pm b)$ with $a=(\sqrt{41}-4)/15$, $b=2(\sqrt{41}+1)/15$, and the two horizontal axis directions. In test $i$, let $H_i$ be the common horizontal score of its own group and put $\delta_i=t(H_i-r_*)/k_i>0$, where $k_i$ is its weight. Every other group's raw score lies in $(0,1+r_*t-\delta_i k_g]$. The exact upper endpoints follow from the competing corner average $3b/4=r_*$, the competing pair average $(kH_i+a+b/2)/(1+k)=r_*$ on a corner test, and the corner average $(1+k/2)/(1+k)=r_*$ on an axis test. An $\ell^1$ witness beating $1+r_*t$ must have its own weighted group sum strictly larger than the sum of the absolute values of its other weighted group sums. The six witness columns would therefore be strictly diagonally dominant. Their rank would be six, contradicting the five available means. The global optimum remains between the two certified values. [Exact group replay](https://github.com/the-omega-institute/trureturing-experiments/blob/aa893a9eaef657cdd570d48edf2089733d733d20/experiments/ch39-omega-research/replay/matched-return-two-hidden-five-mean-design.py)

## Thin matched returns from intrinsic geodesics

`ARGUED` Two- and three-leg routes made of short geodesics of the induced body metric can share their endpoints, physical length, reset normal-overlap clock and principal closed-return angle. Their respective one and two forward joins are right for both the physical and normal short geodesics. The routes admit a thin family with distinct signed return latitudes and mounting ratio $R/d\to0$. The same endpoint-registered native gate table applies at every scale.

Use the regular body near its reflection waist. Put $D=1/\sqrt2$, $r=D-1/2$ and $C=D^2/r^2-1=5+4\sqrt2$. In normal tangent coordinates at the waist, divide the body metric by $r^2$. Its value there is the round inner product plus $C$ times the product of the meridional components. Fix any $0<a<(1+C)^{-1/2}=1-1/\sqrt2$. We set the third leg's scale coefficient to one. The short-scale parameter is $\epsilon>0$, and $b$ is the middle leg's scale coefficient.

### A three-variable matching problem

In an ambient orthonormal basis $(N_1,V,E_2,E_3)$ choose the three-leg vertex normals
$$
N_0=\cos(\epsilon a)N_1-\sin(\epsilon a)V,\qquad
N_2=\cos(\epsilon b)N_1+\sin(\epsilon b)E_2,\qquad
N_3=\cos(\epsilon)N_2+\sin(\epsilon)E_3 .
$$
The meridian axis in this basis is $K=\cos\alpha\,V+\sin\alpha\,E_3$. Equivalently rotate the configuration into the fixed physical waist perpendicular to its given meridian axis. Write the pulled-back metric as
$$
g=D^2\,d\lambda^2+(D\cos\lambda-1/2)^2 g_{S^2},\qquad
N=\sin\lambda\,K+\cos\lambda\,\omega,\quad \omega\in S^2\subset K^\perp.
$$
It is analytic on the regular belt and invariant under latitude reflection and every orthogonal map of $K^\perp$. A geodesic with ordered endpoints fixed by an isometry is pointwise fixed by it whenever that geodesic is unique in the local convex neighborhood. The waist is fixed by latitude reflection. The angular section associated with a plane $L\subset K^\perp$ is fixed by the reflection of $K^\perp$ in $L$.

For the present vertices let $J=-\sin\alpha\,V+\cos\alpha\,E_3$. The projections of $N_0,N_3$ to $K^\perp$ are respectively in $\operatorname{span}(N_1,J)$ and $\operatorname{span}(N_2,J)$, because the projections of $V,E_3$ are $-\sin\alpha\,J,\cos\alpha\,J$. The short physical outer legs are fixed by the reflections in those two angular planes. Their angular tangent lines at $N_1$ and $N_2$ are both along $J$. The short middle leg is fixed by latitude reflection and lies in the waist circle in $\operatorname{span}(N_1,E_2)$. Its tangent is perpendicular to $J$ and has zero meridional component. The metric above then gives both physical right joins exactly. Ordered orthogonal residuals ensure all contiguous cosine products, with endpoint overlap $H=\cos(\epsilon a)\cos(\epsilon b)\cos\epsilon$.

For the two-leg route take its first normal angle to be $\epsilon p$, where $p$ is near $a$. Set its second normal angle to $q$ by $\cos q=H/\cos(\epsilon p)$. Choose the branch with $q/\epsilon$ tending to $\sqrt{S_2-p^2}$, where $S_2=a^2+b^2+1$. This quotient extends analytically at $\epsilon=0$ because $1-H/\cos(\epsilon p)$ has a factor $\epsilon^2$ with positive remaining limit. The possible intermediate normals form the circle with angular distances $\epsilon p,q$ from the common endpoints. It has an analytic local bearing coordinate $\theta$ through $\epsilon=0$ after dividing its displacement by $\epsilon$. For example, from $N_0$ the unit direction has dot $\sin(\epsilon p)\cos q/\sqrt{1-H^2}$ with the chord direction $n=(N_3-HN_0)/\sqrt{1-H^2}$, and can be rotated around $n$. Choose smooth orthonormal directions transverse to $n$ in the tangent space at $N_0$. The cosine-product equation makes every such normal corner right. Take the actual legs to be the physical short geodesics between these vertices. Use the same short physical geodesic back from $N_3$ to $N_0$ to close both returns.

The endpoint displacement divided by $\epsilon$ tends to $S=aV+bE_2+E_3$ in the waist tangent space. Write $U$ and $S-U$ for the pair displacements at this scale. Then $|U|=p$ and $U\cdot S=p^2$. Put $Z=K\cdot S=a\cos\alpha+\sin\alpha$ and $S_h=S-ZK$. If $0<p<|S_h|$ and $Z\ne0$, the two conditions $|U|=p$, $U\cdot S=p^2$ admit a $K\cdot U=0$ solution at which the bearing derivative of $K\cdot U$ is nonzero. Indeed in the horizontal plane this is the intersection of the circle of radius $p$ with the line $U\cdot S_h=p^2$, which cuts that circle transversely. Equivalently the plane $K\cdot U=0$ cuts the bearing circle transversely. At this solution $K\cdot(S-U)=Z$. The actual rightness equation, divided by $r^2\epsilon^2$, extends analytically and has limiting value $C(K\cdot U)(K\cdot(S-U))$ using the two forward tangents. The derivative in $\theta$ is nonzero when the strict inequalities hold.

Write $T_2,T_3$ for the traces of the actual closed tangent returns. Then
$$
\frac{4(T_3-T_2)}{\epsilon^4}\ \longrightarrow\
p^2(S_2-p^2)-(a^2+a^2b^2+b^2).
$$
To derive this limit, transport along the Gauss image of each physical leg. The connection on the tangent hyperplanes $N^\perp$ is the spherical Levi-Civita connection, since both transports are the ambient derivative projected to these hyperplanes. Use round normal coordinates at $N_1$. Inversion of these coordinates about zero is a body isometry because it preserves the magnitude of the latitude and acts by an orthogonal angular change. Thus both Christoffel arrays vanish there. The short physical and normal geodesics between the same vertices have coordinates and first derivatives differing by $O(\epsilon^3)$ on a unit affine parameter interval. Each geodesic has speed $O(\epsilon)$, its coordinate acceleration is $O(\epsilon^3)$, and the two paths have matching boundary values. In a radial parallel frame the connection coefficients are $O(\epsilon)$ with bounded first derivatives. The resulting change in each transport matrix is $O(\epsilon^4)$, uniformly for $b$ near zero. The comparison also holds on the common closing leg. For a polygon in this chart the leading rotation vector is the oriented Euclidean area vector, by the curvature of the unit sphere. For the pair this is $\epsilon^2 U\times(S-U)/2$. For the triple it is one half of $\epsilon^2$ times the sum of the three pairwise cross products of $aV,bE_2,E_3$. The displayed limit follows from $T=1+2\cos\Omega$ for principal angle $\Omega$. The transport matrices are analytic and differ from the identity by $O(\epsilon^2)$. In particular the analytic traces have no terms below order four in their differences from 3, by orthogonality. This justifies division by $\epsilon^4$.

On the branch with horizontal first displacement, the limiting value of the difference in physical length, pair minus triple, divided by $r\epsilon$, is
$$
E(p,\alpha,b)=p+\sqrt{S_2-p^2+C Z^2}
-\sqrt{a^2+C a^2\cos^2\alpha}-b-\sqrt{1+C\sin^2\alpha}.
$$
All nonmiddle leg lengths are $\epsilon$ times analytic functions for $\epsilon>0$ near the given endpoint parameters. For the middle waist leg use its signed expression $r\epsilon b$ as the analytic continuation through $b=0$. Thus the divided length difference extends analytically in both $\epsilon,b$. After solving the rightness equation for $\theta$, its value at $\epsilon=0$ is the displayed expression.

### Solving the matching equations

Set $b=0$ temporarily. Trace equality at leading order has the solution $p=a$, whose derivative in $p$ is $2a(1-a^2)\ne0$. To locate the length root for the full stated range of $a$, write $u=\cos\alpha$, $v=\sin\alpha$, $A=\sqrt{1+C u^2}$, $B=\sqrt{1+C v^2}$, $W=\sqrt{1+C(v+au)^2}$. Let $f_a=u/(A+1)-v/(B-a)$. Rationalizing $E(a,\alpha,0)=W-B-a(A-1)$ gives
$$
E(a,\alpha,0)=
\frac{-2a C u(B-a) f_a}{W+B+a(A-1)}.
$$
The full derivative is $f_a'=-v/[A(A+1)]-u(1/B-a)/(B-a)^2$. Since $a<1/\sqrt{1+C}\le 1/B$, both terms are strictly negative on $(0,\pi/4)$. The endpoint values of $f_a$ have opposite signs. At zero its second term vanishes, and at $\pi/4$ one has $u=v$, $A=B$ and $B-a<A+1$. The corresponding interior zero of $E$ is simple. At the root $u(B-a)=v(A+1)$ implies $Z=au+v=Bu-Av$. The squares of $Bu$ and $Av$ differ by $u^2-v^2>0$, and their sum exceeds $u+v$. Thus $0<Z<u-v<1$. This gives $|S_h|^2=a^2+1-Z^2>a^2$, so the transverse bearing solution exists.

The boundary-value and transport estimates hold on a common small chart for all nearby parameters. The physical and round metrics are analytic and uniformly positive there. The derivative in velocity of each short exponential at zero is the identity. Applying the analytic implicit function theorem to this exponential, with the starting point and metric parameter allowed to vary, gives analytic affine initial velocities for endpoints near coincidence, including coincident midpoint vertices at $b=0$. These velocities vanish at $\epsilon=0$. The exact rightness numerator is a product of two such velocities evaluated in the varying analytic metric, and is divisible by $\epsilon^2$. The Gauss derivative, projected transport equation and an analytic local orthonormal frame give analytic transport through the same coincidences. The coefficient comparison above uses the uniform bound
$$
\|A(x_{\rm phys})\dot x_{\rm phys}-A(x_{\rm round})\dot x_{\rm round}\|
\leq C_1|x_{\rm phys}-x_{\rm round}|\,|\dot x_{\rm phys}|
 C_2|x_{\rm round}|\,|\dot x_{\rm phys}-\dot x_{\rm round}|
=O(\epsilon^4)
$$
for the spherical connection form $A$ in the radial frame. The constants bound the first derivatives of $A$ and its growth from zero. Integrating the linear transport equation bounds the leg matrix difference by the same order. No estimate divides by any leg length, so the bound also covers the degenerating middle edge.

At $(\epsilon,b)=(0,0)$ the three divided matching equations have a nonsingular Jacobian in $(\theta,p,\alpha)$. First eliminate the rightness equation using its bearing derivative. The divided trace has the nonzero $p$ derivative computed above and is independent of $\alpha$ at $\epsilon=0$. After these eliminations the divided length derivative in $\alpha$ is the nonzero derivative at the simple length zero. The analytic implicit function theorem supplies exact $\theta,p,\alpha$ as functions of $(\epsilon,b)$. Take $b=\epsilon$ and sufficiently small $\epsilon>0$. All forward legs are strictly positive, with the middle normal and physical legs of lengths $\epsilon^2$ and $r\epsilon^2$. All vertices and short geodesics lie in a common regular convex neighborhood. Exact length equality gives equal elapsed and proper times at any fixed common subluminal speed in the ultrastatic model. The shared endpoint overlap $H$ also equals each route's product of successive normal overlaps, so the reset records agree exactly.

### Signed latitude and the raw gate scale

Let $\lambda_2,\lambda_3$ be the signed latitudes of the actual rotation axes relative to the common oriented normal chord $n$ at departure. The normal-minor triangle axis is perpendicular to $n$. For the normal orthogonal-residual triple with leg-angle sines $s_i$, cosines $c_i$ and rotation $\Omega_3$, orient its basis so its axial component is positive. The round closed-transport formula is
$$
2\sin\Omega_3\, \widehat n_3\cdot n
=\frac{s_1s_2s_3}{\sqrt{1-H^2}}.
$$
Here $\widehat n_3$ is the oriented rotation axis. The leading area norm gives $2\sin\Omega_3/\epsilon^2\to a$ for $b=\epsilon$, and $\sqrt{1-H^2}/\epsilon\to\sqrt{1+a^2}$. The intrinsic and normal return rotations differ by $O(\epsilon^4)$ as above, and their skew vectors have nonzero leading norm of order $\epsilon^2$. Hence their unit axes differ by $O(\epsilon^2)$. More precisely, analyticity of the divided skew vector and chord norm gives
$$
\lambda_2=O(\epsilon^2),\qquad
\lambda_3=\frac{\epsilon}{\sqrt{1+a^2}}+O(\epsilon^2).
$$
The common positive-scalar lift has imaginary radius $\sigma=\sin(\Omega/2)=a\epsilon^2/4+O(\epsilon^3)$. With exact endpoint alignment and freely rolled mounts put
$$
d=\sigma(\sin\lambda_3-\sin\lambda_2),\qquad
R=\sigma(\cos\lambda_2-\cos\lambda_3).
$$
Both are positive for small $\epsilon$. Every allowed difference of imaginary vectors has axial component $d$ and horizontal length at least $R$. Identically directed transverse projections attain the minimum and jointly rolling them traverses the whole closest circle. In particular
$$
d=\frac{a\,\epsilon^3}{4\sqrt{1+a^2}}+O(\epsilon^4),\qquad
R=\frac{a\,\epsilon^4}{8(1+a^2)}+O(\epsilon^5),\qquad
\frac{R}{d}=\tan\!\left(\frac{\lambda_2+\lambda_3}{2}\right)
=\frac{\epsilon}{2\sqrt{1+a^2}}+O(\epsilon^2).
$$
The zero-selected native gate row remains $b_j=-2(u_{j,0}\operatorname{Im}v_j+v_{j,0}\operatorname{Im}u_j)$ in the endpoint-adapted frame, by the inversion-odd trace $2w b_j\cdot\mathbf x$ for lift $(w,\mathbf x)$. Its coefficients depend only on the two native gate factors. This identifies the conditional readout problem for the realized thin family. In particular the previously proved B/F Haar three-mean limit gives $w[d+(\frac{\sqrt3-1}{2}+o(1))R]$. The common scalar $w$ tends to one, the axial signal has order three, and the first horizontal improvement has order four. The RH input supplies the unit prime phases for the fixed address rule.

### The role of the endpoint frame

For every sufficiently small scale the two returns belong to the same conjugacy class under the whole rotation group of the three-dimensional tangent space, because their principal angles agree. For the subgroup fixing the oriented chord $n$, the orbit of the positive-scalar lift is determined by $(w,\mathbf x\cdot n)$. Indeed these two coordinates fix the transverse radius, and a roll sends any nonzero transverse vector to any other of that radius. The difference of the second invariant for these two returns is exactly $d>0$.

In exact endpoint alignment the minimum operator distance between the two mounted rotation matrices is $2\sqrt{1-M^2}$, with $M=w^2+\sigma^2\cos(\lambda_3-\lambda_2)$. The formula follows by maximizing the absolute inner product of the Spin lifts over both rolls. For these small rotations the inner product is positive for every roll, and aligned transverse axes maximize it. The common-report radius for unconstrained matrix reports is $\sqrt{1-M^2}$ by the triangle inequality and the midpoint of a minimizing pair. The native pure axial row of size two at the 142nd positive zero has a sharp inversion-odd common-report radius $2wd$. A constant error on each of the two raw measurements can realize either endpoint of the half-difference error interval by using opposite error signs. In particular both the matrix and pure axial models see the cubic term, even though the trace agrees exactly.

All estimates are for fixed positive $a$ and uniform over the remaining nearby parameters before taking $b=\epsilon$. The construction uses real normal positions and ordinary short geodesics. Exact rational marks and realization of the forward edges by native gate words are additional open conditions. [Induced geodesic and clock conventions](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-induced-geodesic-matched-orthogonal-clocks) · [Round signed transport formula](appendix-a-arc-body-transport.md#ou-short-orthogonal-signed-spin-clock) · [Geodesic shooting replay](https://github.com/the-omega-institute/trureturing-experiments/blob/2e45df9428f1408c6717c5af8b8aa3b0591b11c9/experiments/ch39-omega-research/replay/intrinsic-thin-matched-geodesics.py)

## Accumulation points of short native right joins

`ARGUED` The matched geodesics above use the native alphabet for readout. Requiring the alphabet to generate the vertices imposes a further restriction. Consider nondegenerate routes whose signed vertices lie in one native Hurwitz orbit with a seed allowed to vary. If the normal leg lengths of exact right two-leg corners tend to zero, each accumulation point of the vertices lies in the binary octahedral group $2O$. For such a sequence of three-leg routes with all contiguous overlap products exact, the relative words at a limiting seed must generate its full tetrahedral stabilizer. If an intermediate vertex is on the physical waist, the accumulation points are among the eighteen purely imaginary elements of $2O$.

The group of signed native actions is the finite bilateral Hurwitz group, with elements $q\mapsto u q\bar v$ for $u,v\in 2T$ modulo simultaneous signs. After sending the starting vertex to the seed, pass to a subsequence with every relative word fixed. All vertices converge to the same point $x$, so each of these relative words fixes $x$. In the tangent coordinates $x(\sqrt{1-|z|^2}+z)$ with $z$ imaginary, every action fixing $x$ is exactly an orthogonal rotation of $z$. Its rotation group is the image of $2T\cap x^{-1}2T x$ modulo the center, a subgroup of $A_4$.

Suppose the group generated by the chosen words is cyclic. All of its point orbits lie on circles in parallel two-planes, at radius $\rho$ about the fixed axis in the tangent coordinates. A sequence converging to $x$ has $\rho\to0$. Write $a=1-\cos\theta$, $b=1-\cos\phi$ and $c=1-\cos(\theta-\phi)$, where $\theta,\phi$ are the two fixed nonidentity displacements in angle from the middle vertex to its neighbors. The three dot products are $1-\rho^2 a$, $1-\rho^2 b$ and $1-\rho^2 c$. The exact product condition is
$$
a+b-c=\rho^2 ab .
$$
Since $a,b>0$ are fixed along the subsequence, this equality has at most one positive radius and cannot hold as $\rho$ tends to zero. The argument also applies if a route uses only a cyclic subgroup of a larger point stabilizer.

Every noncyclic subgroup of $A_4$ contains its Klein four subgroup. The three nonidentity elements of that subgroup rotate by $\pi$ about the three coordinate axes. Its lift is $Q_8$, the unique quaternion subgroup of that order in $2T$. If $x^{-1}2T x$ shares it with $2T$, conjugation by $x$ permutes the three unoriented axes. This places $x$ in the binary octahedral normalizer $2O$, which normalizes $2T$. On the waist, the purely imaginary elements of $2O$ are the signed coordinate units and the twelve signed normalized sums of two distinct coordinate units.

For the three-leg assertion, the noncyclic proper subgroup of $A_4$ is the Klein four. A three-leg chain with all contiguous products and strictly positive acute angles has four different vertices. For the Klein four orbit they exhaust its four points. Write these points $z_0,z_1,z_2,z_3$ in the order of the route. The relative element between the first and second points is the same as between the third and fourth. The relative element between the second and third is the same as between the first and fourth, because the product of all four group elements is the identity. Thus the two outer overlaps both equal $u$ and the middle and endpoint overlaps both equal $v$. Product matching would force $v=u^2v$ with $0<u,v<1$. This excludes the Klein four and leaves the full tetrahedral group.

The vertex reduction is sharp for a single normal right join. At a normalizer seed $x$ apply the two different coordinate half-turns fixing $x$ to the middle vertex $x(\sqrt{1-|z|^2}+z)$, with $z=(t,t,s)$ and $s=(1-\sqrt{1-4t^2})/2$. The two neighbors have respective overlap deficiencies $2(t^2+s^2)$ and $2(t^2+s^2)$ from the middle, and their mutual deficiency is $4t^2$. The right equation reduces to $s^2=(t^2+s^2)^2$, which holds exactly. Small positive $t$ gives distinct vertices and short positive acute legs. For the physical-waist three-leg problem, the remaining search can therefore use the eighteen waist limits and relative words generating $A_4$.

### Local classification for all three leg lengths

Let $v_i$ be the four tangent coordinates near a limiting normalizer seed. They have the same norm and the same scalar coordinate on the unit sphere. Write $U_i=v_i-v_{i-1}$, $L_i=|U_i|$ and $L=\max L_i$. For $i<j$ the full overlap law gives
$$
U_i\cdot U_j=-(1-c_i)(1-c_j)\prod_{i<k<j}c_k,\qquad 1-c_i=L_i^2/2 .
$$
The normalized directions $U_i/L_i$ therefore approach an orthonormal frame, even when some $L_i/L$ tend to zero. Equal norms of $v_i,v_{i-1}$ give $v_{i-1}\cdot U_i=-L_i^2/2$. Substituting $v_{i-1}=v_0+\sum_{k<i}U_k$ bounds each projection of $v_0+v_3$ onto $U_i/L_i$ by $O(L_i L^2)$. Hence $v_0+v_3=O(L^3)$. Since $L\le 2|v_0|$, their limiting normalized directions are antipodal.

The word carrying $v_0$ to $v_3$ must be a half-turn. Signed coordinate permutations preserve the tetrahedral action. After one such change, the endpoint action is $C=(-1,-2,3)$, and the limiting direction is proportional to $(1,t,0)$ with $0\le t\le1$. Here a triple of signed indices denotes a signed permutation of input coordinates. Write the exact initial direction as $(1,t,z)$, the other actions as $A,B$, and the initial tangent vector as $x(1,t,z)$ with $x>0$. Write $R=x^2$. If $\delta_{ij}$ is half the squared distance of the corresponding unscaled vertices, the three equations are
$$
\begin{split}
\delta_{01}+\delta_{12}-\delta_{02}&=R\delta_{01}\delta_{12},\\
\delta_{12}+\delta_{23}-\delta_{13}&=R\delta_{12}\delta_{23},\\
\delta_{01}+\delta_{12}+\delta_{23}-\delta_{03}
&=R(\delta_{01}\delta_{12}+\delta_{12}\delta_{23}+\delta_{01}\delta_{23})
-R^2\delta_{01}\delta_{12}\delta_{23}.
\end{split}
$$
There are 90 ordered pairs $(A,B)$ after removing the identity and $C$. The replay evaluates these explicit quadratic deficits for the twelve signed even coordinate rotations.

For $0<t\le1$, the equations at $z=R=0$ allow only $t=1$ and $t=(3-\sqrt5)/2$. All surviving leading routes have positive leg lengths. The Jacobian in $(t,z,R)$ is invertible in all four cases at the smaller root and in eight of the twelve cases at $t=1$. Each such solution with $R=0$ is locally isolated. The four remaining cases are conjugate by swapping the first two coordinates and reversing the third. Take
$$
v_0/x=(1,t,z),\quad v_1/x=(z,1,t),\quad v_2/x=(-z,-1,t),\quad v_3/x=(-1,-t,z).
$$
The first two equations coincide. The first gives
$$
R=\frac{-t+z^2-z+1}{(1+z^2)(t^2-tz-t+z^2-z+1)}.
$$
After this substitution the endpoint equation has numerator $t^3-t^2z^2-tz^3-tz^2+tz+z^4+z^2-1$. At $(t,z)=(1,0)$ its partial derivatives are $3,1$. It gives $dt/dz=-1/3$ and $dR/dz=-2/3$ there. This produces an analytic family for positive small $R$, with $t=1+R/2+O(R^2)$ and $z=-3R/2+O(R^2)$. The normal lengths are asymptotic to $\sqrt2\,x,2x,\sqrt2\,x$, respectively.

At $t=0$ the replay groups the 25 possible pairs into five classes under signed coordinate conjugation and route reversal. In three classes it solves the first corner for $R$ and eliminates $t$ between the remaining corner and endpoint numerators. The resultants are a power of $z$ times a polynomial nonzero at zero. This forces $z=0$ locally and then $t=0$, where a leg has zero length. The class with both outer legs collapsing forces $z^2=t^2$ and $R=1/(2(1+t^2))$. The fifth class has exactly the middle leg collapsing and is the cubic family below. Thus every sequence of shrinking positive native triples with the full overlap law lies, after the finite coordinate and word symmetries, in one of the two analytic families.

For the three eliminated classes, the leading terms of those resultants and the corresponding remaining corner numerators at $z=0$ can be read directly from the exact replay.

| $(A,B)$ | Leading resultant term | Corner numerator at $z=0$ |
| --- | --- | --- |
| $((-3,-1,2),(-1,2,-3))$ | $-32768z^3$ | $-2t(t+1)(t^2-t-1)$ |
| $((-3,-1,2),(3,-1,-2))$ | $-4096z^3$ | $4t^3$ |
| $((-2,-3,1),(-1,2,-3))$ | $16384z^4$ | $-2t^2(t^2-t-1)$ |

The first corner can be solved for $R$ on every positive-length route in these classes because its coefficient is the product of two consecutive strictly positive deficits.

### Induced rightness on the comparable-length family

The comparable-length family also excludes simultaneous induced rightness near every regular limit of the arc body. Use the latitude derivative comparison established below. Let $m$ be the coefficients of $v\mapsto\operatorname{Re}(q_*v)$ in these coordinates. The leading outer latitude differences from the respective joins are proportional to $(m_1-m_3)x$ and $(-m_1-m_3)x$. The middle latitude difference is proportional to $-2m_2x$. At an off-waist regular octahedral limit, all three $m_i$ are nonzero. At least one join then has outer and middle rates both of order $x$. The physical-to-normal ratio of their product tends to one, while the eliminated rightness equation requires a strictly smaller limit. The same argument covers waist limits with $m_2\ne0$ and $(m_1,m_3)\ne(0,0)$.

For a waist limit with $m_2=0$, the height increments through the middle from the two joins are $\pm3m_1x^3+O(x^5)$, because $z=-3x^2/2+O(x^4)$. The common leading latitude is $m_3x$ and the middle angular displacement is asymptotic to $2x$. For the metric indexed by $\kappa=1,\eta$, the initial middle latitude rates are $(\pm3m_1+2\kappa m_3)x^3+o(x^3)$. This follows from the latitude equation with equal leading endpoint latitudes and the same integral estimate used below. At a join with an outer rate of order $x$, the coefficient of the difference between the physical middle rate and $\eta^2$ times the normal middle rate is
$$
(1-\eta^2)\left(\pm3m_1+\frac{2\eta}{1+\eta}m_3\right).
$$
For the relevant octahedral waist vectors one of $m_1,m_3$ vanishes or they have equal absolute value. The displayed coefficient is nonzero in all cases. Thus at least one join cannot satisfy both rightness equations.

For the final case $m=(0,\pm1,0)$, the middle latitude rate has order $x$. From either join toward the outer endpoint, the latitude increment is $m_2x^3/2+O(x^5)$, the leading latitude is $m_2x$, and the angular displacement is asymptotic to $\sqrt2\,x$. The initial outer latitude rate is $(1/2+\kappa)m_2x^3+o(x^3)$. The rightness comparison therefore requires $1/2+\eta=(3/2)\eta^2$, whereas their difference is $(1-\eta)(1+3\eta)/2>0$. This excludes simultaneous induced rightness in the comparable-length family. Together with the cubic-family obstruction, it excludes all shrinking native triples with two simultaneous normal and induced right joins and the full overlap law at regular limits.

### The thin middle leg has cubic order

Suppose in addition that the two outer normal lengths are comparable to each other, while the middle length is little-oh of either outer length. All three tend to zero. Write the starting point of the middle leg in tangent coordinates as $v$ and the four tangent vertices as $Av,v,Gv,Cv$. Pass to a subsequence with $v/|v|\to n$. The shorter middle leg implies $Gn=n$. If either outer normalized displacement tends to zero, comparability makes both tend to zero, so $A,G,C$ all fix the tangent direction $n$. A finite group of tangent rotations fixing a direction is cyclic, contradicting the preceding result. Thus both outer displacement vectors have nonzero limits after dividing by $|v|$.

The full overlap law gives the exact outer-chord dot
$$
(q_1-q_0)\cdot(q_3-q_2)=-c_2(1-c_1)(1-c_3),
$$
where $q_i$ are the spherical vertices and $c_i$ the consecutive overlaps. Consequently $(An-n)\cdot(Cn-n)=0$. If $G$ is a third-turn, $n$ is a tetrahedral diagonal, and its orbit is the four vertices of a regular tetrahedron. Different nonzero chords from any one vertex of that tetrahedron have strictly positive dot. Hence $G$ is a coordinate half-turn. Its axis has a six-point octahedral orbit. Two nonzero chords from one vertex of that orbit are perpendicular exactly when their two other endpoints are opposite equatorial vertices. Conjugating coordinates by a signed permutation preserving $A_4$, put $n=e_1$, $An=e_2$ and $Cn=-e_2$.

Use shifted tangent coordinates $v=(x,y,z)$, where $x>0$ tends to zero and $y,z=o(x)$. The three rotations have forms
$$
Gv=(x,-y,-z),\qquad Av=(h z,x,h y),\qquad Cv=(k z,-x,-k y),\qquad h,k\in\{-1,1\}.
$$
These are all the sign choices since the two nontrivial permutations sending $e_1$ to an equatorial axis of the tetrahedral action are the two three-cycles, and the choice of the equatorial axis fixes which cycle is used. Put $t=y^2+z^2$. The middle overlap is $c_2=1-2t$. Direct dot products give
$$
c_1=1-x^2-t+x(y+hz)+hyz,\quad
c_3=1-x^2-t+x(y+kz)+kyz.
$$
Both right-corner conditions are equivalent to $y(x+hz)=tc_1$ and $y(x+kz)=tc_3$. If $z=0$, then $y\ne0$ gives $x=yc_1$, contrary to $y=o(x)$. If $h\ne k$, subtraction and $z\ne0$ give $y=t(x+y)$. Together with the first corner this gives $(x+y)(x+hz)=c_1$, whose sides tend to zero and one. Thus $k=h$, yielding exact equality of both outer lengths.

The endpoint overlap is now $1-2(x^2+y^2)$. Write $u=1-c_1=(x^2-hxz)/(1-t)$, using the first corner equation. The full endpoint product is equivalent to
$$
2hxz-2z^2+2tu+(1-2t)u^2=0 .
$$
Indeed the endpoint equation reads $1-2(x^2+y^2)=(1-2t)(1-u)^2$, and $x^2-u=h xz-tu$. From the first corner $y=O(t/x)$, so $y=o(\sqrt t)$ and $t\sim z^2$. Since $u\sim x^2$, the endpoint equation forces $z\sim-hx^3/2$ and then $y\sim x^5/4$. The outer normal angles are each asymptotic to $\sqrt2\,x$, and the middle normal angle is asymptotic to $x^3$. Thus if $\ell$ is either outer angle, the middle angle is asymptotic to $\ell^3/(2\sqrt2)$.

These normals exist on an analytic native branch. Substitute $z=x^3Z$, $y=x^5Y$. Divide the first corner equation by $x^6$ and the full endpoint equation by $x^4$. Their limiting equations are $Y-Z^2=0$ and $2hZ+1=0$, with nonsingular Jacobian in $(Y,Z)$. The analytic implicit function theorem gives the branch with $Z(0)=-h/2$ and $Y(0)=1/4$. It has positive acute normal lengths for small positive $x$. Both short joint conditions and the full product hold exactly.

There is also an exact waist obstruction for this regime. If the two intermediate points lie on the physical waist, the limiting seed $q_*$ is purely imaginary. In the signed-permuted tangent coordinates just used, write $m\ne0$ for the fixed coefficients of the functional $v\mapsto-\operatorname{Re}(q_*v)$. The two waist equations are $m_1x+m_2y+m_3z=0$ and $m_1x-m_2y-m_3z=0$. They imply $m_1=0$ and $m_2 y+m_3 z=0$. Since $z\ne0$ and $y/z\to0$, the latter gives $m_3=0$. As $y\ne0$ it also gives $m_2=0$, a contradiction. Thus the middle leg of the cubic native branch requires at least one intermediate vertex off the waist. The equal-trace intrinsic waist construction has unequal outer coefficients $(a,1)$ and a quadratic middle angle $\epsilon^2$. Matching an intrinsic one-turn route to the off-waist native cubic branch is a further question.

### Obstruction to simultaneous normal and physical rightness at regular limits

In fact no sequence on this cubic native branch can have both joins right for the induced-metric short geodesics while converging to a regular point of the arc body. All vertices remain in one regular convex chart near such a limit. Let $m$ now denote the coefficients of $v\mapsto\operatorname{Re}(q_*v)$. For all four tangent vertices the remaining real coordinate in $q_*(\sqrt{1-|v|^2}+v)$ is identical, so differences of heights are differences of $m\cdot v$. The latitude map is $\arcsin$ of this height and its derivative is finite and positive near the regular limit.

For each incident geodesic, use the angular section of its two endpoints, with normal and physical metrics normalized to $d\lambda^2+f_\kappa(\lambda)^2d\varphi^2$, $f_\kappa(\lambda)=\kappa+\cos\lambda-1$, $\kappa=1,\eta=r/D$. Reflection makes the angular heading at each endpoint the same line in both metrics. On the unit affine interval the latitudinal derivative at the initial point has the form
$$
V_\kappa=\Delta\lambda-\int_0^1(1-t)f_\kappa(\lambda)f_\kappa'(\lambda)\varphi'(t)^2\,dt .
$$
Clairaut's equation gives $\varphi'(t)=\phi(1+o(1))$ uniformly in the interval for angular displacement $\phi$, since the radius stays uniformly close to its positive value at the limit. The outer arcs have angular length $O(x)$ and the middle arc has angular length $O(x^3)$. The latitude derivative errors are consequently $O(x^2),O(x^6)$ in a regular chart, or $O(x^3),O(x^7)$ when the limit is on the waist. For the waist bounds use $|\lambda|=O(x)$ by smooth dependence on the endpoints. More generally, when both endpoint latitudes are $O(x^3)$, the whole latitude is $O(x^3)$, since the zero-latitude geodesic stays on the waist and the two-endpoint dependence is smooth.

Suppose at one join both rightness equations hold. Write $V_{\kappa,o},V_{\kappa,m}$ for the initial latitude rates toward its outer and middle neighbors, with the same orientation in both metrics. Eliminate the angular dot product to give
$$
V_{\eta,o}V_{\eta,m}=\mu V_{1,o}V_{1,m},\qquad
\mu\ \longrightarrow\ \frac{f_\eta(\lambda_*)^2}{f_1(\lambda_*)^2}<1
$$
at the limit latitude $\lambda_*$, by the ratio of angular rates and of squared radii. When one angular displacement vanishes, both products are zero if both rightness equations hold, and the displayed relation still applies with any positive multiplier having that limit.

Up to a common nonzero derivative and signs, the leading outer height differences from the respective joins are $(m_2-m_1)x$ and $(-m_2-m_1)x$. The height increment across the middle starts with $-2(m_2y+m_3z)$. At an off-waist regular limit in $2O$ the real part is $\pm1/2$ and all three components of $m$ are nonzero, even after the signed permutation. At least one outer latitude rate has nonzero leading term of order $x$, and the middle rate has leading term of order $x^3$ because $z\sim-hx^3/2$. At that join the product ratio tends to one by the derivative bounds, contradicting the required multiplier.

At a waist limit, when $m_3\ne0$ and $(m_1,m_2)\ne(0,0)$, the same argument applies. When $m_3=0$ and $m_2\ne0$, the middle leading term instead has order $x^5$ by $y\sim x^5/4$, still above the $O(x^7)$ error. When $m_3$ is the only nonzero coefficient, all endpoint latitudes are $O(x^3)$. The outer error sharpens to $O(x^5)$. The outer and middle latitude differences both have order $x^3$, and again the product ratio tends to one.

Finally if $m_1$ is the only nonzero coefficient, the middle endpoints have exactly equal latitude $\lambda\sim m_1x$. Their angular displacement $\phi$ is nonzero and has order $x^3$. Along each middle geodesic the latitude stays $\lambda+O(x\phi^2)$, by the acceleration estimate with equal boundary values. Hence its initial rate toward the other endpoint in either direction is $(\kappa/2)\lambda\phi^2(1+o(1))$ by the integral formula, since $f_\kappa'(\lambda)=-\sin\lambda$. An outer latitude difference has order $x$. The product ratio now tends to $\eta$, while the rightness equation requires $\eta^2$. This excludes the last regular-limit case for the cubic family.

At an exact normal right join the physical tangent dot is $D^2(V_{\eta,o}V_{\eta,m}-\mu V_{1,o}V_{1,m})$. The product of physical affine speeds is of order $x^4$, since the regular metric is uniformly equivalent to the normal metric. The preceding cases give absolute physical angle cosines at at least one join of order one for a mixed meridian with $m_3\ne0$, order $x^2$ for $m_3=0,m_2\ne0$ or a meridian along $e_3$, and order $x^4$ for a meridian along $e_1$. In the last case let $m_1=\pm1$ by the unit waist convention. The middle angular displacement is asymptotic to $x^3$. At each join the outer and middle physical speeds are asymptotic to $D\sqrt{1+\eta^2}\,x$ and $D\eta x^3$. From their latitude rates the physical cosine in absolute value is therefore
$$
\frac{1-\eta}{2\sqrt{1+\eta^2}}x^4+o(x^4).
$$
These axis-aligned waist limits occur among the Hurwitz units, so fourth order is attained by the native normal branch. Equivalently its leading cosine error in the outer normal angle $\ell$ is $(1-\eta)\ell^4/(8\sqrt{1+\eta^2})$.

### Limits at the tips of the regular belt

Consider shortest induced geodesics in the open regular belt. The physical radius in the normalized metric is $f_\eta(\lambda)=\cos\lambda-1/\sqrt2$. Reflect latitude so the limiting tip is at $\lambda_*=\pi/4$. At each octahedral tip the linear height functional on tangent coordinates is proportional to a single coordinate, with a fixed sign. The common real part contributed by $\sqrt{1-|v_0|^2}$ lies below the tip height by order $x^2$. A positive height increment of order $x$ at any vertex therefore puts that vertex outside the regular belt.

For the comparable-length family, the leading antipodal endpoints $(1,1,0)$ and $(-1,-1,0)$ force the third coordinate to be the height functional. Its sign must make the two middle vertices deeper in the belt. For the cubic family in the coordinates $Av,v,Gv,Cv$, the second coordinate is excluded by the two outer vertices. The first coordinate is possible with the sign making both middle vertices deeper. The third coordinate is also possible with either sign, with all four vertices at depth of order $x^2$. These exhaust the tip configurations.

The same minimizing interpretation works in the metric completion. For endpoints near the upper tip, let $d$ be the smaller latitude depth, and let $\phi$ be their two-sphere angular displacement. A path through the upper tip has length at least $|\Delta\lambda|+2d$ in the normalized metric. A path moving in latitude and using the angular arc at the shallower height has length at most $|\Delta\lambda|+d\phi$, since $|f_\eta'|\le1$ and $f_\eta$ vanishes at the tip. Here $\phi\to0$, so a shortest path avoids the tip. The other tip has a fixed positive distance in latitude. The completion is a compact length space, so these short minimizing segments are realized in its smooth interior.

A minimizing physical segment uses the shortest angular arc on the two-sphere. If its angular projection had excess angular length, one could keep the same latitude function and replace the angular projection by the shortest arc at a proportionally reduced angular speed. The radius stays positive, so that replacement decreases length strictly. Thus the initial angular directions of the physical and normal segments lie on the same oriented angular arcs. A physical segment with a competitor of length $o(1)$ stays near the tip since its normalized speed bounds absolute latitude speed from above. There $f_\eta f_\eta'<0$, so the latitude is concave. From the deeper endpoint of any incident leg, this gives $f_\eta(\lambda(t))\le f_\eta(\lambda(0))$. Clairaut's equation gives
$$
\varphi'_\eta(0)=
\frac{\phi}{f_\eta(\lambda(0))^2\int_0^1f_\eta(\lambda(t))^{-2}\,dt}
\le\phi
$$
from that endpoint, where $\phi$ is the angular displacement. The round angular rates there are $\phi(1+o(1))$. At a normal right corner the eliminated physical rightness equation therefore has multiplier $\mu=O(f_\eta(\lambda(0))^2)$ when both incident segments start at a deeper endpoint. A segment with zero angular displacement contributes zero angular inner product and gives the same required relation whenever both corner equations hold.

In the comparable-length family and in the first-coordinate tip case of the cubic family, the two middle endpoints have exactly equal latitude at depth of order $x$. In the comparable template their third coordinates are both $xt$. In the cubic template the vertex order is $(Av,v,Gv,Cv)$, so the middle endpoints are $v,Gv$, whose first coordinates are both $x$. All four vertices in each template share their scalar contribution to latitude. The outer endpoints are shallower at depth of order $x^2$. Along a middle minimizing segment, a constant-latitude competitor has length $O(x\phi)$. The latitude therefore stays within $O(x\phi)$ of its endpoints, so the physical angular rate is $\phi(1+o(1))$ uniformly and $f_\eta(\lambda(t))$ is of order $x$. The integral formula for the equal-latitude segment gives physical initial latitude rate of order $x\phi^2$, whereas the round initial rate is of order $\phi^2$. From either join the physical outer rate is at least its positive net latitude increment, of order $x$, by concavity. The round outer rate is $O(x)$, as its latitude increment is $O(x)$ and its curvature term is $O(x^2)$. Thus the physical product has magnitude at least a constant times $x^2\phi^2$. The required product after elimination is $O(x^3\phi^2)$ because $\mu=O(x^2)$. The middle angular displacement is positive in both branches, of order $x$ in the comparable-length family and $x^3$ in the cubic family, giving a contradiction.

In the third-coordinate tip case of the cubic family, all depths are of order $x^2$. At both joins the outer and middle latitude differences are each of order $x^3$, since $z\sim-hx^3/2$ and $y\sim x^5/4$. The angular displacements of these legs are $O(x)$ and $O(x^3)$ respectively, as the angular projection from the unit normal is smooth near the tip. A path first moving in latitude and then following the angular arc has length $O(x^3)$ for either leg. The physical geodesic's latitude stays within $O(x^3)$ of its endpoint values, so the physical radii have order $x^2$ and the initial angular rates are $\phi(1+o(1))$. The latitude derivative errors from the integral formula are $O(x^4)$ and $O(x^8)$ respectively. Both physical rates have order $x^3$. The round rates are $O(x^2)$ and $O(x^3)$. The eliminated rightness multiplier is $O(x^4)$, giving a required product of order at most $x^9$ against a physical product of order $x^6$. This excludes the final tip case.

Consequently there is a positive normal-length threshold below which a three-leg native route with the full overlap law and shortest induced geodesic segments cannot have both induced joins right. Otherwise a sequence of routes with all three lengths tending to zero would have a convergent seed subsequence. The regular-limit and tip arguments exclude every such subsequence.

### Rational markings on the cubic normal branch

The analytic cubic native branch has no sequence of projectively rational markings with positive scales tending to zero. Set $s=y/x$, $w=hz/x$, $L=s^2+w^2$ and $D_0=1+s^2+w^2-w-s-sw$. The exact corner equations give $c=c_1=c_3=s(1+w)/L$ and $x^2=(1-c)/D_0$. For nonzero sufficiently small $x$ the denominators are nonzero and $0<c<1$. Substitution in $1-2x^2(1+s^2)=(1-2x^2L)c^2$ gives
$$
(1+c)D_0=2(1+s^2-Lc^2).
$$
Multiplying the difference by $L$ yields the plane quartic
$$
F(s,w)=-s^4+s^2w^2+s^2w-sw^2+s+w^4-w^3-w^2=0 .
$$
Its affine Jacobian ideal has reduced Gröbner basis $(s-1,w-1)$. The determinant of the Hessian there is $-48$, so the sole affine singularity is an ordinary node. At infinity the leading binary form is $-s^4+s^2w^2+w^4$, with no point at $[1:0:0]$ and no repeated root on $w=1$. These checks hold over an algebraic closure. The projective quartic is geometrically irreducible. Otherwise repeated components would yield infinitely many singular points, or distinct components would have total intersection multiplicity at least three by Bézout. The single ordinary node allows intersection multiplicity one between its two transverse branches. The normalization therefore has genus $3-1=2$.

Each limiting seed in $2O$ is projectively rational. Left multiplication by its inverse preserves rational rays because its homogeneous quaternion coordinates are rational up to one common real scale. Thus a projectively rational intermediate vertex gives rational slopes $s,w$ after the signed coordinate permutation. Faltings's finiteness theorem applied to the smooth projective normalization gives finitely many rational points on the quartic, with its one singular point treated separately. Along the cubic small-scale branch $w\sim-x^2/2$ is nonzero and tends to zero. A finite set of rational slope pairs cannot contain such a sequence. This argument gives a neighborhood exclusion for rational markings by finiteness, with no explicit cutoff.

The same quartic arises for the comparable-length family after swapping the first two coordinates. The endpoint equation has numerator $F(t,z)$ and denominator $t^2+z^2$ in those coordinates, as verified by the replay, near $(t,z)=(1,0)$. The slopes vary along the family since the transverse derivative of the scale is nonzero. Thus the geometric finiteness argument applies to both local families and excludes every sequence of shrinking positive native triples with the full overlap law and rational ray markings.

Projection from the node gives an explicit hyperelliptic model for computing that cutoff. Substitute $s=1+j$, $w=1+t j$. After dropping the double intersection $j=0$, the remaining quadratic is $A j^2+B j+C=0$, with $A=t^4+t^2-1$, $B=3t^3+t^2+3t-4$, $C=2t^2+4t-4$. Setting $Y=2A j+B$ gives
$$
Y^2=t(t^2-t+1)(t^3-9t^2+17t-8).
$$
The sextic is squarefree. The small real cubic branch has $t=(w-1)/(s-1)\to1$. The point $(t,Y)=(1,1)$ corresponds to the limiting slope pair $(s,w)=(0,0)$.

For a rational $t=n/d$ near 1 with coprime positive $n,d$, put $Q=n^2-nd+d^2$ and $P=n^3-9n^2d+17nd^2-8d^3$. The square condition is that $nQP$ be a square in the integers. The quadratic $Q$ is always odd, $\gcd(n,Q)=1$, and $P\equiv8nd^2\bmod Q$, so $\gcd(Q,P)=1$. Also $\gcd(n,P)\mid8$. Near 1 both $n$ and $P$ are positive. Therefore $Q$ is a square and $n,P$ have the same squarefree part in $\{1,2\}$. This reduces a rational cutoff calculation to two square conditions for each of two squarefree parts.

### Complete rational point calculation for both families

Set $X=1-t$ and $Y=2y+X^3+1$. The hyperelliptic equation becomes
$$
y^2+(X^3+1)y=X^5-2X^4+X^3-X.
$$
This is LMFDB 8796.a.140736.1. Its proved complete rational point list consists of two points at infinity and the five affine $(t,Y)$ pairs $(0,0)$, $(1,\pm1)$ and $(8/5,\pm112/125)$. Thus the cubic projection has the explicit rational gap $1<t<8/5$. For the comparable-length family the same projection approaches infinity, with no finite rational $t$ of absolute value greater than $8/5$. The database marks this record as having all rational points and documents the use of Magma's hyperelliptic rational-point routines. [Curve and complete list](https://www.lmfdb.org/Genus2Curve/Q/8796/a/140736/1) · [Computation sources](https://www.lmfdb.org/Genus2Curve/Q/Source).

Substitution of the five affine points into $j=(Y-B)/(2A)$, $s=1+j$, $w=1+tj$ gives
$$
(-1,1),\quad(0,0),\quad(-1,-1),\quad(1/11,-5/11),\quad(-9/461,-291/461).
$$
The vertical line of projection has $s=1$ and $F(1,w)=w(w-1)^2(w+1)$. This adds $(1,0)$, $(1,-1)$ and the node $(1,1)$. For each of the two native templates the common outer overlap is $c=s(1+w)/(s^2+w^2)$ and the scale is $x^2=(1-c)/D_0$. The slope pairs with $s^2+w^2=0$ or $D_0=0$ collapse a leg. The other candidates with $c\le0$ or $c\ge1$ fail the strict acute positive-length condition. The sole remaining pair is $(1/11,-5/11)$. It gives
$$
c=3/13,\qquad c_2=39/49,\qquad x^2=605/1274,\qquad |v|^2=15/26.
$$
The rational-slope realisation therefore has two outer normal angles $\arccos(3/13)$. A rational homogeneous marking would require $x/\sqrt{1-|v|^2}$ to be rational because the limiting seed is projectively rational. Its square is $55/49$, which has odd valuation at 5. Both native templates therefore exclude projectively rational markings for positive acute routes. The replay checks the change of variables, inverse point map and rational arithmetic on the database list. [Exact native route classification replay](https://github.com/the-omega-institute/trureturing-experiments/blob/91233aab2dee31b2466ef63116b7d5177ce80ff6/experiments/ch39-omega-research/replay/native-short-right-stabilizer.py)

## An explicit normal-angle radius for native triples

Let the four signed vertices belong to a single bilateral Hurwitz orbit. Assume that the three normal angles are positive and at most $\epsilon_0=2^{-26}$ radians, and that every contiguous overlap equals the product of its consecutive overlaps. Then the route lies in one of the two native normal families just described, up to signed coordinate changes and reversal. It follows from the complete rational point list already used for those families that such a route cannot carry a projectively rational marking.

### Reduction to the tetrahedral chart

Let $p_0$ be the first vertex and let $H$ be generated by three native actions taking it to the remaining vertices. Their displacements at $p_0$ are at most $3\epsilon_0$. The signed bilateral group has order $288$. Every $h\in H$ can be written as at most $287$ generators or inverses by taking a shortest path in the Cayley graph. Orthogonality and telescoping give $|hp_0-p_0|\le861\epsilon_0$. The average of the orbit is a nonzero $H$-fixed vector within $861\epsilon_0$ of $p_0$. Normalize it to a unit quaternion $q_*$. The stabilizer of a unit quaternion embeds in $A_4$ by its tangent action. Exact acute overlap products make the four vertices distinct, excluding the cyclic subgroups of orders at most three. The Klein four calculation above excludes order four. Thus $H$ has order twelve, $q_*$ belongs to $2O$, and the four vertices have coordinates $q_*(a+v_i)$ with $a>0$ and all $|v_i|=r$.

Put $U_i=v_i-v_{i-1}$ and $L=\max_i|U_i|\le\epsilon_0$. The three unit chords have Gram matrix with smallest eigenvalue at least $1-L^2/2$. For $W=v_0+v_3$, the exact chord identity above gives $|W\cdot U_i|/|U_i|\le L^3/2$. It follows that
$$
|W|\le\frac{\sqrt3 L^3}{2\sqrt{1-L^2/2}}<r,
$$
where $L\le2r$. An identity or a third-turn $C$ would give $|(I+C)v_0|\ge r$. The endpoint action is therefore a half-turn. Put it into the form $(-1,-2,3)$ and use signed coordinate changes to express $v_0=x(1,t,z)$ with $x>0$ and $0\le t\le1$. With $R=x^2$, the endpoint chord length $2x\sqrt{1+t^2}$ is at least $L$. Substituting in the bound on $W=(0,0,2xz)$ yields $|z|\le(3/2)\epsilon_0^2$. Also $2R(1+t^2)=1-c_1c_2c_3\le(3/2)\epsilon_0^2$, so $R\le(3/4)\epsilon_0^2$.

### Exact exclusion and branch selection

Write $F(t,z,R)$ for the three polynomial overlap residuals in the local classification. Set $\rho=2^{-16}$. For each of the ninety word pairs the replay computes the monic gcd $g$ of the three leading polynomials $F_i(t,0,0)$ and Bézout weights with total coefficient norm at most one. The weighted coefficient bound on each $F_i(t,z,R)-F_i(t,0,0)$ is less than $2^{14}\epsilon_0^2$ under the chart bounds. Thus any solution has $|g(t)|<2^{14}\epsilon_0^2$. The gcds without a root on $[0,1]$ are bounded below there by $3/4$. The other gcds are $t^2$, $t(t+1)$, $t(t-1)$, $t-1$, and $t^2-3t+1$. For each, $|g(t)|\ge(3/4)d^2$, with $d$ the distance to its roots in $[0,1]$. As $2^{14}\epsilon_0^2<(3/4)(\rho/4)^2$, every solution enters the $\rho/4$ neighborhood of one of its own leading roots $0,1,(3-\sqrt5)/2$.

At the twelve nonsingular positive roots the replay bounds the inverse Jacobian norm by $3$ and the Hessian row-sum bound by $15000$. In a cube of radius $\rho$, a displacement of maximum norm $d$ from the root has overlap residual norm at least $(1/3-7500\rho)d>d/5$. Hence the positive-scale route cannot belong to one of those twelve sectors.

For the three eliminated collapsed classes, the replay removes the lowest power of $z$ from each resultant. Its constant coefficient has absolute value respectively $32768,4096,16384$. The remaining coefficient norms are $10190848,307200,3784704$. Multiplying each by $\rho$ gives a number smaller than the corresponding constant. The resultants force $z=0$ and the axis numerators above force $t=0$. At these chart centers there is a zero leg. The class with both outer legs collapsing instead forces $R=1/(2(1+t^2))$, inconsistent with the bound on $R$.

The remaining four comparable-length sectors reduce to the stated representative by coordinate conjugation. A swap at $t$ near one sends $(t,z,R)$ to $(1/t,z/t,Rt^2)$, keeping the solution in the $\rho$ cube. The four cubic-middle sectors reduce to their representative by sign changes and reversal. For each representative $F_1=F_2$. Take $f=(F_1,F_3)$ and $J_0=D_{(t,z)}f$ at its base $(t,z,R)=(1,0,0)$ or $(0,0,0)$. The exact coefficient bounds give $\|I-J_0^{-1}D_{(t,z)}f\|_\infty<1/2$ throughout the $\rho$ cube. The displacement of its center under the map $(t,z)\mapsto(t,z)-J_0^{-1}f$ has maximum norm less than $\rho/2$ for $|R|\le\rho/16$. Thus the map is a contraction of the closed square into itself at every such $R$. The unique zero there is the analytic branch through the base, since the derivative stays invertible. The chart scale bounds guarantee $R<\rho/16$. This establishes the explicit classification across all ninety word pairs. The bound concerns the normal angles of signed native routes with exact overlap products.

## An explicit induced right-angle gap at the tips

Let a signed native triple have positive normal angles at most $2^{-26}$ radians and satisfy all contiguous overlap products. Use the normal-angle classification to write its vertices in one of the two exact branches with scale $x>0$. Suppose that its normalizer seed is at a tip and that all four vertices belong to the open belt. For the two shortest induced geodesics incident at either joint, let $C$ be the signed cosine of their outgoing tangents and let $\ell$ be the common outer normal angle. Then
$$
C\ \ge\ \frac{x^3}{4096}\ \ge\ \frac{\ell^3}{2^{21}} .
$$
In particular both joints have a positive induced angle cosine, despite exact normal rightness. The estimate applies to every shortest choice of the incident legs in these tip configurations.

### Endpoint bounds

The normal classification gives $x\le2^{-26}$. Interchanging the first two chart coordinates rescales $x$ by the original slope $t\le1$. In the cubic representative the permutation $(2,-3,1)$ sends the initial vertex of the middle-first template $(z,x,y)$ to $(x,-y,z)$, so its scale is the same as in the classification. The exact branch check verifies the bounds
$$
t=1+x^2 A,\quad z=x^2 B,\quad
|A-\tfrac12|, |B+\tfrac32|\le\tfrac1{16}
$$
on the comparable branch, and
$$
y=x^5 Y,\quad z=x^3 Z,\quad
|Y-\tfrac14|, |Z+\tfrac12|\le\tfrac1{16}
$$
on the cubic branch. For the first check substitute the scaled slopes in $(F_1,F_3)$ and divide by $R=x^2$. For the second check use the cubic word chart $t=-R^2Y$, $z_{\mathrm{chart}}=RZ$ and divide its two residuals by $-2R^2$ and $-R$. The resulting polynomials have invertible $(A,B)$ and $(Y,Z)$ derivatives at their central zeros at $R=0$. On the displayed squares, multiplication by the inverse central derivative followed by subtraction from the identity gives a fixed-point map with derivative norm less than $1/2$. Its center displacement is less than $1/32$. The script bounds both quantities by rational coefficient sums for $0\le R\le2^{-52}$. Unique solutions in the squares therefore agree with the classified branches.

Reflect latitude to the upper tip and put $d=\pi/4-\lambda$, $c=1/\sqrt2$. The normalized physical radius is $F(d)=\cos(\pi/4-d)-c$ and the round radius is $f(d)=F(d)+c$. For $0\le d\le1/8$ we have $d/2\le F(d)\le d$ and $1/2\le F'(d)\le1$. At a tip the height functional is $\sigma c$ times a single tangent coordinate, where $\sigma=\pm1$. Write $b_i=1-\sqrt{1-|v_i|^2}-\sigma(v_i)_j$ at vertex $i$. Its height is $c(1-b_i)$ and its depth is $\arcsin(c)-\arcsin(c(1-b_i))$. On $0\le b_i\le1/8$ the derivative of depth with respect to $b_i$ lies between $1/2$ and $1$. The endpoint boxes imply the following bounds.

- In the comparable branch the only admissible direction is $-c e_3$. The two joins share depth $D\in[x/4,4x]$. The outer endpoints have positive depth at most $4x^2$.
- In the cubic branch the direction $-c e_1$ has the same depth bounds. The joints have equal first coordinate $x$.
- In the cubic branch the directions $\pm c e_3$ give all depths in $[x^2/8,2x^2]$. The third coordinates in route order are $(y,z,-z,-y)$. Since $z<0<y$, both outward depth increments have the same sign at each joint. The outer increment has magnitude between $x^3/8$ and $x^3$, and the middle increment has magnitude between $x^3/4$ and $2x^3$.

For the depth bounds use $|v|^2/2\le1-\sqrt{1-|v|^2}\le |v|^2$ and $|v|^2\le(3/2)x^2$ on the cubic branch. Any unlisted direction gives some vertex a height above $c$, since a favorable coordinate has magnitude at least $x/2$ and the scalar deficit is at most $4x^2$. In both branches each normal chord is at most $4x$. The angular span between two endpoints is at most four times their normal chord. Indeed the squared difference of the imaginary parts is $(f_0-f_1)^2+f_0 f_1|\omega_0-\omega_1|^2$, with $f_i\ge1/2$, and the spherical arc angle is at most twice the angular chord. Thus each outer angular span is at most $16x$. The cubic middle span is at most $8x^3$ by its exact normal chord $2\sqrt{y^2+z^2}$.

The signed-axis replay evaluates all six height directions in each template. For the comparable branch the leading exposed coordinates in the only admissible direction $-e_3$ are $(0,-1,-1,0)$ after division by $x$. For the cubic branch the same pattern occurs for $-e_1$, while both signs of $e_3$ have the zero pattern and are shallow. Each excluded direction has a leading positive coordinate at a vertex. The actual exposed coordinate there exceeds $x/2$, while the common scalar deficit is at most $4x^2$. In the deep cases the two middle exposed coordinates coincide exactly, and each adverse outer correction has size at most $(25/16)x^3$. For the shallow cases the exact coordinate differences divided by $x^3$ have the same sign at either join. Their magnitudes are in $(1/4,1)$ for the outer leg and $(1/2,2)$ for the middle leg. Together with the depth derivative bound these inequalities give the stated finite depth intervals.

### Shortest intrinsic legs

A radial segment followed by the angular arc at the shallower depth costs at most $|\Delta d|+F(d_{\min})\Phi$, with $\Phi$ the angular span. The path through the nearby tip costs at least $|\Delta d|+2d_{\min}$. Since $\Phi<1/2$, a minimizer in the compact metric completion avoids the tip, and the small competitor length excludes the other tip. The length also bounds the depth excursion, so every minimizing leg stays in $0<d<1/8$. A shortest path follows the shortest angular arc, because keeping the depth function and reducing excess angular length gives a shorter competitor. This identifies the angular headings with those of the round great-circle legs. The round legs remain within $24x$ of the tip latitude by their competitors of length at most $20x$, so their round radius stays in $[1/2,1]$.

The compact metric completion can be constructed from the closed depth interval times $S^2$ by collapsing the sphere at each tip. The radial and angular competitor shows that this quotient is a continuous image of the compact product in its length metric, so every endpoint pair has a shortest path. For an interior path with nonzero angular length, let $a(t)$ be its accumulated angular length. Replacing its angular projection by the endpoint shortest spherical arc at parameter $a(t)/a(1)$ leaves depth unchanged and multiplies its angular speed by the ratio of the endpoint spherical distance to $a(1)$. If the original angular length was excessive, length decreases strictly because the radius is positive. The resulting common angular heading and the bound $|\Delta d(t)|\le L$ from any endpoint hold for every minimizer. Thus the radius envelopes used below follow from length competitors and the Lipschitz bound on the radius along the entire path.

For an affine geodesic parametrized on $[0,1]$ write $V=\dot d(0)$, $W(t)=\dot\phi(t)$ and $G$ for either radius. The geodesic equations give
$$
G(d(t))^2W(t)=\text{constant},\qquad
V=\Delta d-\int_0^1(1-t)G(d(t))G'(d(t))W(t)^2\,dt.
$$
Thus in the round metric $\Phi/4\le W(t)\le4\Phi$ and the rate correction has absolute value at most $8\Phi^2$. The corresponding signed physical dot is the product of its initial depth rates plus the angular term $F(d_0)^2 W_o(0)W_m(0)\cos\alpha$. Here $\alpha$ is the angle between angular headings whenever both are defined. Affine speeds equal the leg lengths in the normalized metric.

For the two cases with equal middle depth $D$, the physical depth function is convex, so on both legs from a joint $W(0)\le\Phi$. The outer depth rate toward its endpoint is negative, with magnitude at least $D/2$. For the middle angular span $\beta$, a constant-depth competitor confines the middle radius to $[F(D)/2,F(D)]$. In fact its length is $F(D)\beta$, depth varies by at most that much, and the radius is 1-Lipschitz. Then $W(t)\ge\beta/4$ and the physical middle depth rate is negative with magnitude at least $F(D)\beta^2/128$. The positive product of the physical depth rates is at least $D^2\beta^2/512$.

Round rightness determines the angular term through the negative product of the round depth rates. Those rates have magnitudes at most $2D$ and $8\beta^2$, since $8(16x)^2\le D$. The angular ratio between physical and round products is at most $64D^2$ by the angular speed bounds and $F(D)\le D$. If an angular span is zero the angular term vanishes directly. The magnitude of the angular term is therefore at most $1024D^3\beta^2\le D^2\beta^2/1024$. The physical length product is at most $2D^2\beta$. We obtain $C\ge\beta/2048$. Equal latitude gives $\beta$ at least the middle normal chord, which is at least $2x$ on the comparable branch and $(7/8)x^3$ on the cubic branch.

For the shallow cubic positions, the outer and middle competitors have lengths at most $40x^3$ and $3x^3$. Depth stays in $[x^2/16,3x^2]$. Along each leg the radius differs from its initial value by at most $40x^3$ and the initial radius is at least $x^2/16$, so the ratio of extrema is at most two. Hence $W(t)\le4\Phi$. The rate error is at most $24x^2\Phi^2\le6144x^4<x^3/16$. Both physical depth rates retain the common sign of the increments and have magnitudes at least $x^3/16$ and $x^3/8$. The angular term is bounded by $8192x^8\le x^6/256$. Dividing the resulting dot lower bound $x^6/256$ by the length product at most $120x^6$ gives $C\ge1/30720$. Combining the two cases yields $C\ge x^3/4096$. Finally a normal chord of at most $4x$ gives $\ell\le8x$.

### Critical-line Cayley phase as the overlap clock

For a positive ordinate $\gamma$ of a nontrivial zero, the frozen Riemann hypothesis gives $\rho=1/2+i\gamma$. Its unit Cayley ratio is
$$
\frac{\rho-1}{\rho}=\frac{\gamma^2-1/4+i\gamma}{\gamma^2+1/4}.
$$
For $\gamma\ge1$, its positive principal half-angle cosine is $H_\gamma=\gamma/\sqrt{\gamma^2+1/4}$. Impose $H=H_\gamma$ on the common endpoint overlap, which sets the dimensionless reset clock to $-\log H_\gamma$. This choice calibrates the overlap using the actual zero phase. [Frozen Riemann hypothesis](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Cayley unit-circle criterion](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line)

In each exact branch $H=1-2x^2(1+t_{\mathrm{chart}}^2)$, where $t_{\mathrm{chart}}=t$ on the comparable branch and $t_{\mathrm{chart}}=-x^4Y$ on the cubic branch. For each of the admissible tip directions the curve of overlaps is continuous for $0\le x\le2^{-29}$. It starts at $1$ and its endpoint deficit is at least $2^{-57}$. Every positive zero ordinate $\gamma\ge2^{29}$ has $0<1-H_\gamma<1/(8\gamma^2)\le2^{-61}$. The intermediate value theorem realizes that calibration on both branches with positive acute legs of normal angles at most $2^{-26}$. All admissible tip directions keep the vertices in the open belt at those scales.

For $\gamma\ge1$, put $u=\sqrt{\gamma^2+1/4}$. Since $u\le(9/8)\gamma$ and $u(u+\gamma)<3\gamma^2$, the calibrated deficit obeys $1-H_\gamma=1/[4u(u+\gamma)]>1/(12\gamma^2)$. The branch boxes give $1-H\le5x^2$, hence $x>1/(8\gamma)$ when $H=H_\gamma$. At either joint of either calibrated tip branch this yields the finite spectral bound
$$
C\ \ge\ 2^{-21}\gamma^{-3}.
$$

## An explicit quartic gap on the cubic waist axis

Consider the cubic branch with waist seed whose height functional is, up to reflection, the first tangent coordinate. For $0<x\le2^{-26}$, each signed induced cosine from shortest legs satisfies
$$
C\ \le\ -\frac{x^4}{128}\ \le\ -\frac{\ell^4}{2^{19}} .
$$
At a Cayley overlap calibrated to a zero ordinate $\gamma\ge2^{29}$ this gives $C\le-2^{-19}\gamma^{-4}$. The two joints are therefore obtuse in the induced metric in this waist configuration. The sign is opposite to the tip configurations.

The middle endpoints have equal latitude $A=\arcsin x$. The outer endpoint of either incident leg has latitude $\arcsin z$ with $z<0$. Write $\Delta=\arcsin z-A$, so $x\le|\Delta|\le2x$. Let $\beta$ be the middle angular span, which obeys $(7/8)x^3\le\beta\le8x^3$. As before each outer angular span $\Phi$ is at most $16x$. Use the normalized radius $f_\kappa(\lambda)=\kappa+\cos\lambda-1$ for $\kappa=1,\eta$, where $\eta=1-1/\sqrt2\in(1/4,1/3)$.

A radial plus angular competitor on any leg has length at most $20x$. In the physical completion this confines all minimizers away from the tips and inside $|\lambda|\le32x$. The same bound holds for the round legs. In this region $0\le1-\cos\lambda\le512x^2$, so $f_\kappa/\kappa$ lies in $[1-2048x^2,1]$. Clairaut's equation consequently bounds $W/\Phi$ between $999/1000$ and $1001/1000$ for any leg with nonzero angular span $\Phi$. The outer initial latitude rate differs from $\Delta$ by at most $64x\Phi^2\le2^{14}x^3$. Thus the ratio of that rate to $\Delta$ is in $[99/100,101/100]$.

The constant-latitude competitor for the middle leg has length at most $\kappa\beta$. On that leg $|\sin\lambda-x|\le8x^3$ by the length bound and the Lipschitz bound for sine. Its initial latitude rate is positive and is the integral of $(1-t)f_\kappa(\lambda)\sin\lambda\,W(t)^2$ on $[0,1]$. From the relative bounds on all three factors, the ratio of this rate to $\kappa x\beta^2/2$ lies in $[99/100,101/100]$.

Set $M=|\Delta|x\beta^2/2$. The physical product of the two latitude rates is at most $-\eta(99/100)^2M$. Round rightness replaces the physical angular term by the negative of the round rate product times a nonnegative multiplier, at most $(9/8)\eta^2$. This follows from the relative bounds on angular rates and the ratio $f_\eta(A)^2/f_1(A)^2$. If the outer angular span is zero, the angular term vanishes. Since $\eta<1/3$, the total physical dot is therefore at most
$$
-M\bigl[\eta(99/100)^2-\tfrac98\eta^2(101/100)^2\bigr]\ \le\ -\eta M/2.
$$
The product of physical affine speeds is at most $18x\,\eta\beta$. The signed cosine is at most $-x\beta/72\le-x^4/128$. Using $\ell\le8x$ and the calibrated lower bound $x>1/(8\gamma)$ gives the remaining inequalities.

## An explicit gap at regular off-waist seeds

For either exact branch, take a regular binary-octahedral seed with nonzero real part. For $0<x\le2^{-26}$, each shortest induced join satisfies
$$
|C|\ \ge\ \frac{x}{2^{19}}\ \ge\ \frac{\ell}{2^{22}} .
$$
At the common Cayley overlap of a positive zero ordinate $\gamma\ge2^{29}$ the lower bound is $2^{-22}\gamma^{-1}$. This includes the join whose outer latitude increment cancels to first order.

Reflect latitude so the real part of the seed is $1/2$. Then $\lambda_*=\pi/6$ and the height functional has three signed components of magnitude $1/2$. Put $s=3$ on the cubic branch and $s=1$ on the comparable branch. The exact vertex coordinates and the scaled branch boxes imply
$$
|\Delta_m|\ge x^s/4,\qquad
|\Delta_o|\ge x/2\ \text{at one join},\qquad
|\Delta_o|\le4x^3\ \text{at the other},
$$
where $\Delta_m,\Delta_o$ are the net latitude changes. For the cubic middle increment the height difference has magnitude at least $|z|-|y|$, and for the comparable middle increment it is at least $x(1-|z|)$. For each outer leg the noncanceling height difference is $\pm x$ plus a term of magnitude at most $4x^3$. At the canceled join the remaining height difference is bounded by $|z|+|y|$ on the cubic branch and by $x|t-1|$ on the comparable one. The derivative of arcsine is in $[1,2]$ on this set of endpoint heights. The angular spans are at most $16x$ for the outer leg and $16x^s$ for the middle leg. The outer normal chord is at least $x$ even at the canceled join, where its squared length is
$$
4\sin^2(\Delta_o/2)+ f_1(\lambda_0) f_1(\lambda_1)|\omega_0-\omega_1|^2 .
$$
It follows that the canceled outer angular span satisfies $\Phi_o^2\ge x^2/2$.

The round and normalized physical radii at $\lambda_*$ are $g_1=\sqrt3/2$ and $g_\eta=g_1-1/\sqrt2$. They satisfy $g_\eta>1/8$ and $k=g_\eta/g_1<1/4$. Endpoints satisfy $|\lambda-\lambda_*|\le5x$ by the height formula. The radial and angular competitors have lengths at most $24x$ for both metrics. This bounds every shortest path to $|\lambda-\lambda_*|\le32x$, so all shortest physical legs are interior. The length bounds are $24x$ for the outer leg and $24x^s$ for the middle leg, by the normal chords and the latitude bounds. In the whole neighborhood the ratio of either radius to its value at the seed lies in $[1-256x,1+256x]$ and $\sin\lambda/(1/2)$ lies in $[1-64x,1+64x]$. Clairaut's equation then gives $999/1000\le W/\Phi\le1001/1000$ on a leg of nonzero angular span $\Phi$. The multiplier for the physical angular term after eliminating the normal angular term by exact round rightness is at most $(9/8)k^2$.

For either metric the middle initial latitude rate differs from $\Delta_m$ by at most $2(16x^s)^2$. Its ratio to $\Delta_m$ belongs to $[99/100,101/100]$. At the noncanceling join the same relative bound holds for the outer rate, because its error is at most $2(16x)^2$. The magnitude of the physical tangent dot is at least $|\Delta_o\Delta_m|/2$ after the angular elimination. If a relevant angular span vanishes, the angular term is zero and the same lower bound holds.

At the canceled join let $M=|\Delta_m|\Phi_o^2/4$. The outer initial latitude rate divided by $g_\kappa\Phi_o^2/4$ lies in $[98/100,102/100]$ for either metric. Indeed the acceleration integrand after factoring out $g_\kappa\Phi_o^2/2$ has the three factors $f_\kappa/g_\kappa$, $\sin\lambda/(1/2)$, and $(W/\Phi_o)^2$ with the preceding relative bounds. Also $|\Delta_o|\le4x^3$ is less than one hundredth of $g_\kappa\Phi_o^2/4$. The magnitude of the physical tangent dot after the angular elimination is at least
$$
g_\eta M\bigl[(98/100)(99/100)-\tfrac98 k(102/100)(101/100)\bigr]\ \ge\ g_\eta M/2 .
$$
These dot bounds give absolute cosines at least $1/9216$ at the noncanceling join and $x/(512\cdot576)$ at the canceled one, since the speed product is at most $576x^{1+s}$. Both imply the stated uniform bound.

## A uniform induced right-angle gap on all native short triples

Suppose the four signed vertices belong to a single bilateral Hurwitz orbit, the normal angles are positive and at most $2^{-26}$ radians, and all contiguous overlaps are exact products. Suppose the vertices lie in the open belt, and use shortest induced geodesics for the legs. Let $x$ denote the scale of the classified branch, $\ell$ the common outer normal angle, $H$ the endpoint overlap, and $T=-\log H$. At each of the two joints the signed induced cosine $C$ satisfies
$$
|C|\ge 2^{-17}x^4,\qquad |C|\ge 2^{-29}\ell^4,\qquad |C|\ge 2^{-24}T^2.
$$
For any actual positive zero ordinate $\gamma\ge2^{29}$, setting $H$ to the principal Cayley half-angle cosine gives $|C|\ge 2^{-29}\gamma^{-4}$. The calibrated branches exist at each admissible normalized seed and direction by the same endpoint-overlap argument as at the tips. The normal joins are exactly right throughout this calibration.

### Uniform latitude-rate estimate on the waist

The tip and regular off-waist cases already give $|C|\ge2^{-17}x^4$ on their respective domains. The remaining seeds are purely imaginary. Their height functional is a signed coordinate or a signed sum of two coordinates divided by $\sqrt2$. Write $h_i=m\cdot v_i$ for vertex height, $L=|v_j-v_i|$ for the normal chord of an oriented leg, $H_0=\max(|h_i|,|h_j|)$, and $Q=L^2-(h_j-h_i)^2$. Use the round and physical radii $f_\kappa=\kappa+\cos\lambda-1$ for $\kappa=1,\eta$. At the start of each leg the affine latitude rate is
$$
V_\kappa=h_j-h_i+\frac{\kappa}{6}(2h_i+h_j)Q+E_\kappa,\qquad
|E_\kappa|\le2^{22}x^2\bigl(|h_j-h_i|+H_0L^2\bigr).
$$

Indeed the endpoints satisfy $|h_i|\le2x$. Their latitude separation is at most $2L$, and their angular span $\Phi$ is at most $4L$. The radial and angular competitor of length at most $6L$ places every shortest leg in $|\lambda|\le32x$, since $L\le4x$. The angles between the angular headings are common to both metrics. The radius ratio $f_\kappa/\kappa$ lies in $[1-2048x^2,1]$. For $\Phi>0$, Clairaut's equation bounds $|W/\Phi-1|$ by $2^{14}x^2$ and $|(f_\kappa/\kappa)(W/\Phi)^2-1|$ by $2^{16}x^2$.

Write $M=\sup|\lambda|$ on a leg. The bound $|\lambda''|\le4M\Phi^2$ and the bound $1/8$ on the supremum norm of the second derivative inverse with zero endpoint values give $M\le2H_0+M\Phi^2/2$, hence $M\le4H_0$. The affine speed is its length, at most $6L$. Differentiating $h=\sin\lambda$ twice gives $|h''|\le4H_0(36L^2+4\Phi^2)\le400H_0L^2$. Thus $h$ differs from its linear interpolation by at most $50H_0L^2\le800H_0x^2$. Its average against $(1-t)\,dt$ equals $(2h_i+h_j)/6$ up to half that last error.

The angular chord identity gives $\bigl|2(1-\cos\Phi)-Q\bigr|\le48x^2L^2$. Here the product of the endpoint round radii is at least $1-8x^2$, and their difference is at most $4x|h_j-h_i|$. Also $0\le\Phi^2-2(1-\cos\Phi)\le\Phi^4/12$. As $\Phi\le4L\le16x$, we obtain $|\Phi^2-Q|\le512x^2L^2$. Finally $\Delta\lambda-(h_j-h_i)$ has absolute value at most $8x^2|h_j-h_i|$ by the derivative of arcsine. Inserting the bounds in $V_\kappa=\Delta\lambda+\int_0^1(1-t)f_\kappa(\lambda)\sin\lambda\,W^2\,dt$ gives the stated remainder. When $\Phi=0$ the integral is zero and the same estimate follows from the arcsine bound.

### Verification across the finite waist directions

The exact replay tightens both scaled branch boxes to radius $2^{-16}$ about their centers $(A,B)=(1/2,-3/2)$ and $(Y,Z)=(1/4,-1/2)$. For each of the eighteen waist directions of each branch, it encloses both outgoing latitude rates at both joints. In each leg it first removes the lowest possible power of $x$ of $h_j-h_i$ and $H_0L^2$. It then bounds the remaining polynomials by sums of absolute coefficients on the scaled box and includes the explicit remainder. All coefficient bounds use rational arithmetic, with $\sqrt2$ enclosed between $1414213562373095/10^{15}$ and $1414213562373096/10^{15}$.

Exact round rightness replaces the physical angular term by minus the product of the round latitude rates times a multiplier $\mu$. The radius and angular speed ratios imply $\mu/\eta^2\in[999/1000,1001/1000]$. If an angular span vanishes both angular terms are zero and the round product is zero by round rightness. Each interval for the rescaled physical dot lies at distance greater than $1/128$ from zero. When the rescaling power is $p+q$ for the two rates, the speed product is at most $576x^{1+s}$, with $s=1$ on the comparable branch and $s=3$ on the cubic branch. The replay checks $0\le p+q-1-s\le4$. The respective counts at powers $0,2,4$ are $32,28,12$ over the $72$ joins. Hence every waist cosine satisfies $|C|\ge2^{-17}x^4$.

Use $\ell\le8x$ for the length bound. The overlap formula gives $1-H\le5x^2$ and $H\ge1/2$, so $T\le2(1-H)\le10x^2$. This gives the quadratic bound in the additive reset clock. For the Cayley calibration, $x>1/(8\gamma)$ gives the ordinate bound. [Exact waist replay](https://github.com/the-omega-institute/trureturing-experiments/blob/ce95fce2db88e21bbdd5241297cbcd5532530f00/experiments/ch39-omega-research/replay/native-waist-induced-gap.py)

## Signed native approximation of the matched short route

Fix $0<a\le 1/4$ and $0<\epsilon\le a/100$. Take four signed unit normals $q_0,q_1,q_2,q_3$ with normal leg angles $a\epsilon,\epsilon^2,\epsilon$ and all contiguous cosine products exact. The three-leg member of the matched-geodesic construction has these parameters. For any four signed vertices $p_0,p_1,p_2,p_3$ in one bilateral Hurwitz orbit with $p_1\ne p_2$,
$$
\max_i |p_i-q_i|>\frac{a\epsilon}{100}.
$$
Here the distance is the Euclidean chord in signed quaternion coordinates. The assertion includes route vertices produced by words of arbitrary length in the 64-gate alphabet. It imposes no rightness or overlap equations on the approximating vertices.

### A quantitative reduction to the tetrahedral stabilizer

Consider a native action $g(p)=u p\bar v$ with $u,v\in2T$. If $|g(p)-p|\le1/5$, then $\Re u=\Re v$. Indeed $|g(p)-p|=|u-pv\bar p|$, and the closest two Hurwitz units with distinct real parts, allowing arbitrary rotations of their imaginary parts, have chord at least $\sqrt{2-\sqrt3}>1/5$. At equal real parts a nonidentity $g$ has nonzero imaginary factors, with the same norm $s_g=\sqrt3/2$ or $1$. Hence it prescribes a directed axis correspondence $a\mapsto c$ and
$$
|g(p)-p|=s_g|\operatorname{Ad}_p a-c|.
$$
The two axes in the correspondence are either both signed coordinate axes or both signed body diagonals. For two such correspondences $a\mapsto c$ and $b\mapsto d$ with chord displacements at most $L\le1/5$, their dot products agree exactly. The discrepancy is bounded by $L(s_g^{-1}+s_h^{-1})$. The minimum positive gaps between allowed dot values are $1$, $2/\sqrt3$ and $2/3$ for two coordinate axes, a mixed pair and two diagonals, respectively. Each gap exceeds the discrepancy bound for its pair.

If $a,b$ are collinear, then $c,d$ have the same signed collinearity. Choose a unit quaternion sending their common directed axis exactly to its target. The conjugated orbit of the two relative words is a cyclic orbit about that axis, with order at most three. Two nonzero chords from one vertex to distinct neighbors make an angle of $60^\circ$. Chords to a repeated neighbor agree. Thus their normalized dot is at least $1/2$.

If the axis pair is independent, there is an octahedral rotation sending $(a,b)$ to $(c,d)$. For two coordinate axes extend the ordered signed pair by its cross product. For a mixed pair, choose the signs so that the diagonal goes to its target and use the remaining two coordinate positions to adjust permutation parity. For two diagonals, match their sign-agreement patterns, then use two coordinate positions with the same agreement pattern to choose parity. In both cases the signed permutation can be orientation preserving. Let $p_*$ be its binary lift, with sign chosen so that $\Re(\bar p_* p)\ge0$. Both words fix $p_*$. For $w=\Im(\bar p_*p)$, the elementary quaternion rotation identity gives
$$
4|w|^2(1-|a\cdot b|)
\le |\operatorname{Ad}_p a-c|^2+|\operatorname{Ad}_p b-d|^2 .
$$
In fact the sum of squared projections on $a,b$ of a unit rotation axis is at most $1+|a\cdot b|$. For the three types of independent pairs the resulting bound for $|w|^2/L^2$ is respectively $1/2$, $7/[12(1-1/\sqrt3)]$ and $1$. All are at most $36/25$. Consequently
$$
|p-p_*|=\sqrt{\frac{2}{1+\sqrt{1-|w|^2}}}|w|\le \frac54 L
$$
when $L\le1/5$. Every other native word $k$ with $|k(p)-p|\le 2L$ also fixes $p_*$. Its displacement there is bounded by $2|p-p_*|+2L\le9/10$, whereas every nonidentity displacement at a binary octahedral point is at least $1$. The latter fact follows from $\bar p_*k(p_*)\in2T$.

### The unequal outer lengths give a first-order bound

Suppose all four vertices fit within $\delta=a\epsilon/100$. Use $p_1$ as native seed and write $p_0=A p_1$, $p_2=G p_1$ and $p_3=C p_1$. Put $U_0=q_0-q_1$, $V_0=q_3-q_2$. Their lengths are at least $(99/100)a\epsilon$ and $(99/100)\epsilon$. The full cosine-product law gives
$$
\frac{|U_0\cdot V_0|}{|U_0||V_0|}
\le \frac{|U_0||V_0|}{4}\le \frac{a\epsilon^2}{4}<\frac1{100}.
$$
The perturbations from these to $p_0-p_1$ and $p_3-p_1$ have norms at most $2\delta$ and $2\delta+\epsilon^2$. Their chord lengths and the middle chord length are at most $L=2\epsilon<1/5$. The two long comparison chords have normalized dot of magnitude less than $1/2$. For this and the estimates below, perturbing either ideal chord by at most $a\epsilon/10$ makes its relative norm error at most $10/99<1/9$. The perturbed cosine is bounded by
$$
\frac{1/100+2/9+1/81}{(1-1/9)^2}<\frac12.
$$
The two long comparison words therefore have independent axes by the cyclic case above, and all three words fix a common binary octahedral $p_*$. In its tangent coordinates they act by tetrahedral rotations.

Write $z=\Im(\bar p_*p_1)$. Since $G p_1\ne p_1$, its rotation is a nonidentity half-turn or third-turn. Let $z_\parallel$ be the projection onto its fixed axis. Then
$$
|z-z_\parallel|\le \frac{|p_2-p_1|}{\sqrt3}
\le \frac{2\delta+\epsilon^2}{\sqrt3}.
$$
Left multiplication by $\bar p_*$ preserves Euclidean chord distances. Replacing the conjugated two long chords by $(A-I)z_\parallel$ and $(C-I)z_\parallel$ adds at most $2(2\delta+\epsilon^2)/\sqrt3$ to the preceding errors. Both total errors are at most $(2\delta+\epsilon^2)(1+2/\sqrt3)<a\epsilon/10$. In particular both resulting chords are nonzero and have absolute cosine strictly below $1/2$.

If $G$ is a third-turn, its fixed-axis orbit consists of four tetrahedral vertices, with angle cosine at least $1/2$ between any two nonzero chords from one vertex. If $G$ is a half-turn, the axis orbit consists of the six signed coordinate axes. In that orbit the only nonzero chord pair from one vertex with absolute cosine below $1/2$ ends at two opposite equatorial vertices. The two chords then have equal lengths. Here the first chord has length at most $(11/10)a\epsilon$ and the other at least $(99/100)\epsilon-(a/10)\epsilon$, which are strictly separated for $a\le1/4$. This proves the bound.

The positive middle step is essential to the scale of this estimate. For the target family, replacing $q_2$ with $q_1$ incurs error at most $\epsilon^2$ and removes the constraint coming from the axis of a moving native middle vertex.

### A test using critical-line ordinates

Use the same signed reference $q_1$ for both routes and form the relative normal quaternion $u_i=\bar q_1q_i$ or $\bar q_1p_i$. Work in the positive chart $u=(\sqrt{1-|v|^2},v)$ with $|v|\le1/4$. The actual-zero gate panel can be used as a measurement of each of these relative quaternions at the vertices. Keep the chart frame and the prime order fixed. With the RH input, zeros numbered 1, 2 and 7 have inversion-odd rows equal up to signs to the three coordinate rows. Their half-differences are the components, up to those known signs and order, of $F(v)=2\sqrt{1-|v|^2}\,v$.

Throughout the chart the symmetric derivative of $F$ is at least $(7/4)I$. Its radial eigenvalue is $2(1-2|v|^2)/\sqrt{1-|v|^2}$, and the two transverse eigenvalues are $2\sqrt{1-|v|^2}$. Integrating along a chord of the chart gives $|F(v)-F(v')|\ge(7/4)|v-v'|$. The chart map from $v$ to $u$ has Lipschitz constant $4/\sqrt{15}$. Therefore $|F(v)-F(v')|\ge(3/2)|u-u'|$. A common panel with absolute error at most $e$ per forward/inverse trace entails $|F(v)-F(v')|\le2\sqrt3\,e$ at every vertex. It cannot fit both routes when $e\le a\epsilon/250$, since this gives chord error at most $(4/\sqrt3)e<a\epsilon/100$. This is a vertex observation using the same gate dictionary as the closed transport readings. It distinguishes the unequal-outer matched route from positive-step native approximations in the stated chart.

To include arbitrary projective preparations, add ordinate 193. Its two native factors are both the identity, giving the raw trace $4(\Re u)^2$. For the target route, $|\bar q_1q_i-1|\le2\epsilon$, so its trace is at least $4(1-4\epsilon^2)$. If the reports coincide within $e\le a\epsilon/250$, the approximating trace exceeds $15/4$. Thus it has a uniquely chosen positive lift in the chart $|v|<1/4$. The three odd readings are invariant under replacing $u$ by $-u$. The positive lifts of the approximating vertices still belong to one native orbit, which already contains both signs. If the middle projective vertices are distinct, the signed positive lifts have a nonzero middle step and the chord bound applies. The four ordinates therefore give the same separation margin without a chart assumption on the approximating ray preparations. [Approximation replay](https://github.com/the-omega-institute/trureturing-experiments/blob/bffac6586d18280f7d9f950357a144148fd33f66/experiments/ch39-omega-research/replay/native-approximation-gap.py)

## Stability of the signed gap under registered zero readouts

Fix a short signed native triple on either classified branch at scale $0<x\le2^{-26}$, at any admissible seed. Register all observations in the same absolute frame using the first joint as the fixed quaternion reference. Suppose a second four-vertex route fits the same reports from positive zero indices $1,2,7,193$, within $e$ per forward or inverse trace for each route. If $e\le2^{-35}x^7$, the second route has the same induced cosine sign at each joint, with absolute cosine at least $2^{-18}x^4$. Each route uses shortest induced legs. The second route may have arbitrary vertices. For a target calibrated at actual zero ordinate $\gamma\ge2^{29}$, the sufficient trace error is $e\le2^{-56}\gamma^{-7}$. Interpret the fitted route using positive lifts relative to the fixed reference.

### Regular-belt stability

The identity trace at index 193 selects the positive lift in the shared chart $|v|<1/4$. Indeed the target relative normals are within $4x$ of the reference, so its identity trace is at least $4(1-16x^2)$. The three odd trace combinations then bound the chord distance between the two lifts at each vertex by $4e/\sqrt3<3e$. Denote a bound on these vertex chord errors by $\delta$. We prove the cosine estimate for $\delta\le2^{-33}x^7$.

In the fixed Gauss coordinates write a normal as $(\sin\lambda,\cos\lambda\,n)$ with $|n|=1$. A vertex chord perturbation at most $\delta$ changes $\lambda$ by at most $2\delta$ and $n$ by at most $2\delta$, since the round radius at every endpoint exceeds $1/2$. Consequently the spherical angular span $\Phi$ of each leg changes by at most $8\delta$. All endpoint latitudes are within $6x$ of the seed latitude $\lambda_*$, which is $0$ or $\pm\pi/6$. The maximum normal chord of a perturbed leg is at most $5x$. The radial and angular competitor of length at most six times its normal chord confines all shortest legs to $|\lambda-\lambda_*|\le48x$. This keeps the minimizing paths interior and ensures $1/8\le f(\lambda)\le1$ for the physical radius $f(\lambda)=\cos\lambda-1/\sqrt2$. All angular spans satisfy $\Phi\le32x$.

For a physical leg with affine parameter $t\in[0,1]$ put $I=\int_0^1 f(\lambda(t))^{-2}\,dt$. Clairaut's equation gives the latitude acceleration as the functional
$$
\mathcal F(\lambda,\Phi)(t)
=\frac{f'(\lambda(t))}{f(\lambda(t))^{3}}\frac{\Phi^2}{I^2}.
$$
The equation also holds with zero angular momentum. If the two latitude curves differ by $d_\infty$ in supremum norm then $|I-\tilde I|\le1024d_\infty$. On this band $|f'f^{-3}|\le512$ and its derivative is bounded by $12800$. Since $I,\tilde I\ge1$, the acceleration difference is at most
$$
2^{21}(32x)^2 d_\infty + 512|\Phi^2-\tilde\Phi^2|
\le d_\infty/4+\delta .
$$
Subtract the endpoint interpolants and use the inverse second derivative norm $1/8$. We obtain $d_\infty\le2\delta+(d_\infty/4+\delta)/8$, which gives $d_\infty\le3\delta$. The latitude integral gives a difference at most $5\delta$ in the initial latitude rates. These estimates hold for any choice of shortest legs.

At a common initial vertex parameter, represent the physical initial tangent in $\mathbb R\oplus\mathbb R^3$ by
$$
\left(V,\ \frac{\log_{n_i}(n_j)}{I f(\lambda_i)}\right),\qquad
\log_{n_i}(n_j)=\frac{\Phi}{\sin\Phi}\bigl(n_j-(n_i\cdot n_j)n_i\bigr),
$$
where the expression extends continuously at $\Phi=0$. This representation gives the physical tangent inner products for any two incident legs. On $[0,1/4]$, $\Phi/\sin\Phi\le2$ and its derivative is at most $1$. The difference of the angular logarithms is therefore at most $24\delta$ by the two direction differences and the angular span difference. The scalar prefactor is at most $8$ and its change is at most $2^{15}\delta$ using the bounds on $I$ and $f$. As each angular logarithm has norm at most $32x$, the entire initial tangent changes by at most $2^9\delta$.

Along the target legs the physical metric is at least $1/64$ times the round metric as quadratic forms, and each target normal chord is at least $x^3/2$ by the branch boxes. Each target initial speed is thus at least $x^3/16$. The perturbed legs remain distinct since $2\delta<x^3/2$. Normalizing tangents changes their difference by at most twice the unnormalized difference divided by the target speed. Summing the two normalized tangent differences bounds the change of cosine at each joint by $2^{15}\delta/x^3\le2^{-18}x^4$. The target gap is at least $2^{-17}x^4$, so its sign is retained. Finally the Cayley calibration gives $x>1/(8\gamma)$, yielding the stated trace threshold.

### Stability at the tips

The same trace threshold works for a target whose seed lies at a tip. Reflect to the upper tip and use depth $d=\pi/4-\lambda$. A vertex perturbation changes endpoint depth by at most $2\delta$, angular spans by at most $8\delta$, and angular logarithms by at most $24\delta$. These estimates use the round radius, which exceeds $1/2$ at the endpoints. With $\delta\le2^{-33}x^7$ the fitted positive lifts remain in the open belt. The depth and angular competitors exclude either tip from every shortest segment, exactly as for the target. Every segment stays at depths below $1/8$. The exact branch boxes give every target endpoint depth at least $x^2/8$, since the common scalar deficit is at least $x^2/2$ and every adverse outer or shallow correction is at most $(25/16)x^3$.

For a target whose middle endpoints share the deeper depth $D$, write $\beta$ for its middle angular span. Then $D\in[x/4,4x]$ and $\beta\ge(7/8)x^3$. The fitted depth at either join is in $[(15/16)D,(17/16)D]$, its outer endpoint has depth at most $D/4$, and its middle span lies in $[3\beta/4,5\beta/4]$. The fitted outer depth rate is negative with magnitude at least $D/2$ by convexity of depth. Write $\beta'$ for the fitted middle span and $F_0$ for its physical radius at the current join. A constant-depth angular arc followed by a radial segment bounds its length by $F_0\beta'+4\delta$. The entire radius on this middle leg lies in $[(7/8)F_0,(9/8)F_0]$, since depth excursion is bounded by length and $F$ is 1-Lipschitz. Clairaut gives $W(t)\ge\beta'/2$ everywhere and $W(0)/\beta'\le2$. The depth acceleration integral is at least $D\beta'^2/128$. Since $4\delta\le D\beta'^2/256$, the middle initial depth rate is negative with magnitude at least $D\beta^2/512$.

Let $L_o,L_m$ denote the target outer and middle angular logarithms from the join in $\mathbb R^3$. Exact target round rightness gives $|L_o\cdot L_m|\le1024D\beta^2$, by the round rate bounds and $W/\Phi\ge1/4$. This inequality also holds for zero angular span. The fitted logarithm dot differs by at most $1024x\delta$. Its physical angular contribution is the fitted dot times $F(d_0)^2(W_o(0)/\Phi_o)(W_m(0)/\beta')$, with the zero-span product interpreted by continuity. The outer ratio is at most one because the join is deeper than the outer endpoint, and the middle ratio is at most two. The fitted angular contribution is therefore bounded in absolute value by $8192D^3\beta^2\le D^2\beta^2/2048$. The positive depth-rate product is at least $D^2\beta^2/1024$. Using the outer and middle length bounds $2D$ and $3D\beta$ gives a positive fitted cosine at least $\beta/12288\ge x^3/2^{15}$.

For the shallow cubic directions the fitted endpoint depths lie in $[x^2/16,3x^2]$. The net depth changes retain their common sign at either join and have magnitudes at least $x^3/16$ and $x^3/8$ for outer and middle legs. Their respective angular spans are at most $32x$ and $16x^3$, and their length competitors cost at most $100x^3$ and $4x^3$. In particular all depths on the legs are at most $4x^2$. Their initial radius is at least $x^2/32$ and its variation along either leg is at most $100x^3$, so the ratio of extrema is at most two. The acceleration estimate with $W\le4\Phi$ bounds the depth-rate error by $2^{15}x^4$. The two initial depth rates retain the common sign and the product is at least $x^6/512$. The angular term has absolute value at most $73728x^8\le x^6/1024$. The resulting cosine is at least $1/(1024\cdot400)$, which exceeds $x^3/2^{15}$. Thus every fitted tip joint keeps the positive sign and satisfies the same uniform lower bound $2^{-18}x^4$ as in the regular-belt result.

## Scale of registered trace distinguishability

In the four-zero panel, write $s=1$ for the comparable-leg branch and $s=3$ for the cubic-middle branch. At a regular waist join, let $j\in\{0,2,4\}$ be the power certified for that join by the exact waist calculation. At a regular off-waist join, put $j=0$ if its outer latitude increment has a nonzero linear term, and $j=1$ if that term cancels. Under the same registration and positive-lift conventions, sufficient error bounds per trace and per route are
$$
\begin{array}{ll}
e\le 2^{-37}x^{s+j} & \text{regular join},\\
e\le 2^{-37}x^{1+2s} & \text{tip with equally deep target middle endpoints},\\
e\le 2^{-37}x^3 & \text{shallow cubic tip}.
\end{array}
$$
The signed cosine of every fitted shortest join then has the target sign. To guarantee both signs, take the smaller of the bounds at the two joins. In the waist census, the comparable branch has $16,16,4$ joins at powers $0,2,4$. The cubic branch has $16,12,8$.

The regular tangent stability estimate applies with $\delta\le x^s/16$. Each normal chord is at least $x^s/2$ and the initial speed at least $x^s/16$. The short-leg confinement and acceleration estimates still hold because $\delta\le x/16$. Thus the cosine change is at most $2^{15}\delta/x^s$. At waist joins the rescaled dot certificate gives $|C|\ge2^{-17}x^j$, and the two off-waist bounds give $|C|\ge2^{-19}x^j$. Put $\delta<3e\le2^{-35}x^{s+j}$ to retain the sign. At a deep tip the constants in the stability proof use $\beta\ge (7/8)x^s$ and $D\ge x/4$. In particular $4\delta\le D(\beta')^2/256$ and $x\delta\le D\beta^2$ for $\delta\le2^{-35}x^{1+2s}$. The depth and angular-span intervals remain valid at that tolerance. At a shallow tip $\delta\le2^{-35}x^3$ preserves the depth and increment intervals, so the same product comparison applies.

### Sharp branchwise powers

For each branch there are waist mountings where an error of order $x^{s+4}$ allows opposite signs at the first join. These examples leave both endpoints and the reference vertex fixed. Hence they preserve the exact common endpoint overlap $H$, including under Cayley calibration. The comparison is with arbitrary fitted positive vertex lifts and shortest induced legs.

Use the cubic waist direction $e_1$ and the comparable waist direction $(e_1+e_3)/\sqrt2$, in the exact templates above. At the join from vertex 1, let $\Phi_o,\Phi_m$ be the outer and middle angular spans. The exact replay gives $\Phi_o\ge x/2$ and $\Phi_m\ge x^s/2$. It checks the lower bounds by using $\Phi^2\ge L^2-(\Delta h)^2-(\Delta f_1)^2$ and $|\Delta f_1|\le4x|\Delta h|$. It also bounds the round and physical products of initial latitude rates by $16x^{s+5}$ each by rescaling the exact waist intervals. Exact round rightness gives a bound $32x^{s+5}$ on the absolute physical affine dot.

For the two angular headings let $\theta$ be their oriented angle on the angular sphere at vertex 1. The physical affine dot is $P+G\cos\theta$, where $P$ is the product of its latitude rates and $G=f(\lambda_1)^2W_o(0)W_m(0)\ge x^{1+s}/1024$. Thus $|\cos\theta|\le48\cdot1024\,x^4<1/4$. Rotate the angular direction of vertex 2 around the unit angular vector at vertex 1 through angle $\alpha$ with $|\alpha|=2^{18}x^4$. Keep the latitude and angular span to vertex 1 fixed. Angular rotation is an isometry of the warped metric. The new middle leg has the same initial latitude rate, angular rate, and speed, with its heading rotated by $\alpha$. All other data at the first join are fixed. Throughout the rotation $|\sin(\theta+\alpha')|\ge1/2$. Choose the rotation direction to oppose the target affine dot. The dot changes in magnitude by at least $G|\alpha|/2>32x^{s+5}$ in that direction, so the fitted sign is opposite.

The normal chord shift of vertex 2 is at most $\Phi_m|\alpha|\le2^{22}x^{s+4}$. Every raw forward or inverse gate trace has Lipschitz constant $8$ on unit lifts, by expanding the difference of the two scalar-factor products. The midpoint of the two trace vectors therefore fits both routes at per-trace error at most $2^{24}x^{s+4}$. The sufficient bounds and these opposite-sign witnesses give sharp uniform powers $x^5$ and $x^7$ for the comparable and cubic branches. At a calibrated ordinate $\gamma\ge2^{29}$ we have $1/(8\gamma)<x<1/(4\gamma)$. The corresponding uniform powers are $\gamma^{-5}$ and $\gamma^{-7}$. [Exact readout-scale replay](https://github.com/the-omega-institute/trureturing-experiments/blob/d422d0d3465dae3aa1d113c05c026bf867b151b7/experiments/ch39-omega-research/replay/native-readout-orders.py)

## When the fitted route preserves every normal overlap

Consider a fitted route with the full signed Gram matrix of the target and with the first joint fixed at the registered reference $q_1$. Write $c_i=\cos\ell_i$, $s_i=\sin\ell_i>0$ for the consecutive normal angles, and let $w_i$ be the component of $q_i$ perpendicular to $q_1$. The exact contiguous overlap law gives the orthonormal basis
$$
e_o=\frac{w_0}{s_1},\qquad
e_m=\frac{w_2}{s_2},\qquad
e_f=\frac{w_3-c_3w_2}{s_3}
$$
of $q_1^\perp$. In fact $w_0$ is orthogonal to both $w_2,w_3$ and $w_2\cdot w_3=c_3s_2^2$. The last squared norm is $s_3^2$ because $q_1\cdot q_3=c_2c_3$. The same basis construction works for the fitted vertices. They therefore come from one orthogonal map $R$ on $q_1^\perp$ extended to fix $q_1$.

Let $\delta$ bound the vertex chord perturbations and put $m=\min(s_1,s_3)$. We have $|(R-I)e_o|\le\delta/m$ and $|(R-I)e_f|\le2\delta/m$. If $\det R=-1$, the cross product of these two basis vectors gives $|Re_m+e_m|\le3\delta/m$. Combining this with $|Re_m-e_m|\le\delta/s_2$ yields
$$
\delta\ge \frac{2}{3/m+1/s_2}.
$$
Reflection in the plane generated by $e_o,e_f$ attains a maximum vertex chord perturbation of $2s_2$, so the orientation ambiguity has scale $s_2$ when the middle angle is small. If $\det R=1$, the same cross-product bound gives $|(R-I)e_m|\le3\delta/m$ and hence $\|R-I\|_{\mathrm{op}}\le4\delta/m$. In that range each chord vector of length $L$ changes by at most $4\delta L/m$. In particular the very short middle chord rotates coherently with the outer two, with a relative error bound set by the outer scale.

For the two native branches above, $m\ge x/2$ and $s_2\ge x^s/4$. At $\delta\le x^s/16$ only the orientation-preserving case is possible, and every chord vector changes by at most $8\delta L/x$. This full-Gram estimate applies below the scale at which the two orientations can be confused. The earlier opposite-sign witnesses preserve the common endpoint clock, and their individual angular rotation is available in that larger class of fitted routes.

### Improved readout tolerance on the regular belt

For a regular seed and full signed Gram fits fixing $q_1$, the cosine perturbation at either shortest join is at most $2^{16}\delta/x$. Here $\delta\le x^s/16$ bounds the vertex chord errors. Consequently a sufficient per-trace tolerance is $e\le2^{-38}\min(x^{j+1},x^s)$ for the join power $j$ of the preceding table. In particular $e\le2^{-38}x^5$ guarantees both signs on either regular branch.

To prove the perturbation bound write $\omega=\|R-I\|_{\rm op}\le8\delta/x$ and consider a leg of normal chord length $L$. It changes as a vector by at most $\omega L$, and each vertex moves by at most $4x\omega$ since $R$ fixes $q_1$. The corresponding latitude increment changes by at most $3\omega L$. Indeed the derivative and second derivative of arcsine on the endpoint height range are bounded by $2$ and $4$. Integrating the derivative over the chord of the two endpoint heights gives the bound $[2+16x]\omega L$.

For the same estimate on angular directions, differentiate $v\mapsto v/|v|$ on the imaginary parts of the normals. On the convex neighborhood of the legs and their perturbations we have $|v|\ge1/2$, so the derivative and second derivative are bounded by $2$ and $12$. Integrating the derivative on each chord shows that the angular chord vector changes by at most $[2+48x]\omega L\le3\omega L$. Its spherical span changes by at most $6\omega L$. Writing $D=n_j-n_i$ gives the logarithm formula with tangential component $D+|D|^2n_i/2$. The spans are at most $4L$ in both routes because the normal chords have exactly the same length. With the bounds on $\Phi/\sin\Phi$ and its derivative, the angular logarithm changes by at most $16\omega L$.

Use the Clairaut acceleration formula from the regular stability proof. The two latitude curves differ by at most $3\delta\le12x\omega$ if the estimate is applied with the actual maximum vertex error, which is at most $4x\omega$. The difference of accelerations is therefore at most
$$
2^{21}(4L)^2\,12x\omega+512(8L)(6\omega L)\le 2^{15}\omega L^2.
$$
The initial latitude rate changes by at most $[3+2^{14}L]\omega L\le4\omega L$. The scalar prefactor $(If)^{-1}$ in the initial angular velocity is at most $8$ and its change is at most $2^{15}(4x\omega)$. Thus the full initial tangent changes by at most $256\omega L$. Since the target speed is at least $L/8$, each normalized tangent changes by at most $4096\omega$. The two contributions to the cosine sum to at most $8192\omega\le2^{16}\delta/x$. Finally $\delta<3e$ and $|C|\ge2^{-19}x^j$ give the sign claim. This result uses the exact Gram constraint to scale the tangent comparison by the length of each leg.

### Branchwise guarantees including the tips

The full-Gram trace tolerance can be increased to $e\le2^{-42}x^{s+2}$ for both signs at all admissible seeds. Thus the comparable branch admits a sufficient tolerance of order $x^3$, and the cubic branch one of order $x^5$. Use $\delta<3e\le2^{-40}x^{s+2}$. The regular-belt argument already suffices for the cubic branch and for every comparable join with gap power at most two.

For the four comparable waist joins with power four, the exact replay gives rate powers $p=q=3$. Both metrics have both initial latitude rates bounded by $16x^3$. The bound $4\omega L\le128\delta$ on perturbing any latitude rate gives changes at most $2^{-33}x^3$. Full Gram preservation keeps exact round rightness at the fitted join. For both routes the radius and angular-speed estimates give $|\mu/\eta^2-1|\le2^{18}x^2$, by using the waist radius ratio $1-8192x^2\le f_\kappa/\kappa\le1$ throughout $|\lambda|\le48x$. In the exact physical dot $V_oV_m-\mu V_{{\rm round},o}V_{{\rm round},m}$, the total change is at most $(68\cdot2^{-33}+2^{27}x^2)x^6<x^6/256$. The original dot is separated from zero by more than $x^6/128$. This preserves the sign.

The comparable tips and the shallow cubic tips follow from the endpoint-only bounds. At a deep cubic tip the longitude and latitude chord estimates used for coherent rotation still hold, since the endpoint round radius exceeds $1/2$ and the physical radius enters neither estimate. Thus the middle depth increment changes by at most $3\omega L_m\le48\delta x^2$. It was zero at the target. With $\delta\le2^{-40}x^5$, this is less than $D(\beta')^2/256$ using $D\ge x/4$ and $\beta'\ge3\beta/4\ge(21/32)x^3$. The same depth confinement and initial-rate lower bound therefore apply. The coherent angular logarithm estimate bounds the perturbation of their dot product by $2^{14}\omega x^4\le2^{17}\delta x^3\le D\beta^2$. The positive depth product dominates the angular term as before.

### Sharp powers with the full signed Gram matrix

The powers $x^3$ and $x^5$ are sharp even if the fitted route keeps the signed Gram matrix and fixes $q_1$. Use the two waist witnesses above. Denote the real-coordinate functional on the ambient four-dimensional space by $h$. In $q_1^\perp$ its projection has length $\sqrt{1-h(q_1)^2}=1+O(x^2)$. Rotate the entire Gram frame about $q_1$ so the pullback of this projected functional tilts by an angle $\theta$ toward a unit vector converging to $e_2$ in the comparable template and to $e_3$ in the cubic template. Such a vector is obtained by projecting the indicated tangent coordinate onto the common perpendicular space of $q_1$ and the real-coordinate vector, then normalizing. The projection converges to the indicated coordinate because that coordinate is perpendicular to the limiting height functional in each witness. Every other vertex moves by at most $4x|\theta|$. Round rightness and the endpoint overlap remain exact.

On the comparable branch take $\theta=d x^2$ for constant $d$. The leading normal chords from $q_1$ toward the outer neighbor and middle neighbor are $x(1,0,-1)$ and $-2xe_2$. The tilt therefore leaves the leading cubic outer latitude increment unchanged and adds $-2d x^3+o(x^3)$ to the middle increment. The leading angular spans are still $\sqrt2\,x$ and $2x$, and the leading endpoint heights on both legs are $x/\sqrt2$. The latitude-rate estimate gives, for $\kappa=1,\eta$,
$$
V_{\kappa,o}=\frac{\kappa-1/2}{\sqrt2}x^3+o(x^3),\qquad
V_{\kappa,m}=\left(\frac{3+2\kappa}{\sqrt2}-2d\right)x^3+o(x^3).
$$
Since $\mu\to\eta^2$, the coefficient of $x^6$ in the physical dot becomes
$$
-\frac{(1-\eta)(3-\eta)}4+\frac{(1-\eta)^2}{\sqrt2}\,d.
$$
It is negative at $d=0$ and positive at $d=4$.

On the cubic branch take $\theta=d x^4$. The middle chord is $x^3e_3+o(x^3)$. The tilt adds $d x^7+o(x^7)$ to its originally zero latitude increment. Its angular span is still asymptotic to $x^3$, both endpoint heights are asymptotic to $x$, and the outer latitude rate is still asymptotic to $-x$. The rate estimate gives $V_{\kappa,m}=(d+\kappa/2)x^7+o(x^7)$. The coefficient of $x^8$ in the physical dot is
$$
-\frac{\eta(1-\eta)}2-(1-\eta^2)d .
$$
It is negative at $d=0$ and positive at $d=-1$. In both examples the normal chords and $q_1$ are preserved, so the four-zero trace vectors at the original and rotated route have a common midpoint report with per-trace error at most $16x|\theta|$. These are opposite-sign fits for all sufficiently small $x>0$. At the actual-zero Cayley calibration the sharp full-Gram powers are therefore $\gamma^{-3}$ and $\gamma^{-5}$.

### Fixing the endpoints individually

If the fit also fixes $q_0$ and $q_3$ individually, its full Gram freedom reduces to the identity and reflection in the plane $\operatorname{span}(e_o,c_3s_2e_m+s_3e_f)$ in $q_1^\perp$. With $D=(s_3^2+c_3^2s_2^2)^{1/2}$, the reflecting normal is $n=(s_3e_m-c_3s_2e_f)/D$. The reflection moves only $q_2$, by chord $2s_2s_3/D$. Since $s_2\ge x^s/4$, $s_2\le4x$ and $s_3\ge x/2$, that chord exceeds $x^s/18$. Thus $e\le x^s/128$ selects the target itself by the four-zero reconstruction.

The reflection can flip a sign at this scale. Use the two previous waist directions. The reflected height change of $q_2$ is
$$
-2s_2s_3\,[s_3h(e_m)-c_3s_2h(e_f)]/D^2 .
$$
In the comparable example $s_2\sim 2x$, $s_3\sim\sqrt2\,x$, $h(e_m)=O(x^2)$ and $h(e_f)\to-1$. The change is $-(4\sqrt2/3)x+o(x)$. Both reflected middle initial latitude rates have that leading term. The outer leg is fixed, so its eliminated rate has leading coefficient $-(1-\eta)^2/(2\sqrt2)$ at order $x^3$. The resulting physical dot is positive at order $x^4$, opposite to the original sign. In the cubic example $s_2\sim x^3$, $s_3\sim\sqrt2\,x$, $h(e_m)=O(x^4)$ and $h(e_f)\to-1/\sqrt2$. The reflected change is $-x^5+o(x^5)$, which dominates the original middle rates of order $x^7$. The outer rates are asymptotic to $-x$, so the reflected physical dot is $(1-\eta^2)x^6+o(x^6)>0$. The trace midpoint costs at most $4$ times the reflecting chord. Hence with both endpoints fixed the sharp powers are $x$ and $x^3$, or $\gamma^{-1}$ and $\gamma^{-3}$ after calibration.

With those three vertices fixed, the sign of $\det(q_1,q_0,q_2,q_3)$ labels the two configurations. Its magnitude is $s_1s_2s_3$ by the orthonormal basis above, and the reflected middle vertex reverses its sign. Write $\mathbf n$ for the reflecting normal in the registered quaternion coordinates. At the first joint let $w$ be the three signed coordinate half-differences from zero indices $1,2,7$ for the middle vertex. After undoing their known signs and order, $w$ is $2c_2$ times the middle relative imaginary vector. Projecting $w$ onto $\mathbf n$ cancels the component common to the two configurations. The three odd readings alone have exact common-report threshold
$$
e_{\rm odd}=2 c_2s_2s_3\,\|\mathbf n\|_\infty/D .
$$
The two odd vectors differ by $4c_2s_2s_3\mathbf n/D$, so their closed coordinate error boxes first touch at their midpoint. The extra scalar trace at zero 193 is equal on the two lifts. With raw forward and inverse traces the tolerance for confusing the two configurations lies between $e_{\rm odd}$ and $8s_2s_3/D$, by taking odd differences for the lower bound and raw trace midpoints for the upper bound.
