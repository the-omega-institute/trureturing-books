# Global RH spectral realizations and observations

Do the complete signed RH reading $F=K/M$ (with $M=K(0)>0$) and the squared reading $h=F^2$ differ under the global necessary tests for finite native orbits?
Their spectral measures differ, and their generated discrete additive groups may differ, but the two tests over all real additive maps are separately equivalent: corresponding small-lag lower limits are exactly doubled, and the first absolute moments are finite or infinite together.
The key is to match every map on the two actual frequency groups before comparing the convolution spectra.
We first prove the general finite-orbit constraint, then give this full comparison and its zero-frequency consequences, and finally distinguish observations at finite gate vertices from continuous traversal of native arcs and its costs.
RH, the complete spectral expansion, the zero count and the cusp expansion are existing mathematical inputs; the comparison here is an `ARGUED` written derivation.

## Global pure-point constraints for finite native orbits

`ARGUED` Use the original signed gates $Q\mapsto lQ\bar r$. Their factors lie in the group of 24 Hurwitz units, so every sample started from one quaternion remains in a finite orbit under the bilateral group. The initial quaternion may vary with the sample. In a global law, let $Q(t)$ denote the random unit quaternion at each $t\in\mathbb R$, and suppose its signed Gram kernel is stationary and pure point:
$$
\mathbb E\langle Q(s),Q(t)\rangle
=\int e^{i(t-s)\gamma}\,d\mu(\gamma),\qquad
\mu=\sum_{\gamma\in\Sigma}m_\gamma\,\delta_\gamma,\quad
m_\gamma>0,\quad \sum_\gamma m_\gamma=1.
$$
Here $\Sigma$ is a countable symmetric set and the masses are symmetric. For the complete RH kernel, the signed frequencies and masses come from `ActualKernelGlobalStrictPositivity.actual_cosine_hasSum` after grouping equal ordinates and dividing by $M=K(0)$. Write $\Lambda=\operatorname{span}_{\mathbb Z}\Sigma$.

### A necessary condition for every additive map on the frequencies

For any homomorphism $a:\Lambda\to\mathbb R$ whose restriction to $\Sigma$ is nonzero, a finite-orbit realization as above requires
$$
\liminf_{u\downarrow0}\frac{1}{u}
\sum_{\gamma\in\Sigma}m_\gamma[1-\cos(u a(\gamma))]>0.
$$
In particular
$$
\sum_{\gamma\in\Sigma}m_\gamma|a(\gamma)|=\infty .
$$

To prove the condition, complexify the $L^2$ space of random quaternion coordinates. The map $e_t(\gamma)=e^{it\gamma}\mapsto Q(t)$ extends to an isometry from $L^2(\mu)$ to the closed complex span of the observed random vectors, by the Gram identity. The exponentials are total in $L^2(\mu)$, since a vector orthogonal to all of them yields a finite complex measure with identically zero Fourier transform. Take $F_\gamma$ to be the image of the indicator of $\{\gamma\}$. These vectors are mutually orthogonal, $\|F_\gamma\|_2^2=m_\gamma$, $F_{-\gamma}=\overline{F_\gamma}$, and $Q(t)=\sum_\gamma e^{it\gamma}F_\gamma$ in $L^2$.

The time characters $\gamma\mapsto e^{it\gamma}$ are dense in the compact character group $\widehat\Lambda$ of the discrete group $\Lambda$. Indeed a proper closed subgroup of a compact abelian group has a nontrivial annihilator, whereas a frequency $\lambda\in\Lambda$ with $e^{it\lambda}=1$ for every real $t$ must equal zero. Countability makes $\widehat\Lambda$ metrizable. Define
$$
Q_a(t)=\sum_{\gamma\in\Sigma}e^{it a(\gamma)}F_\gamma.
$$
For each fixed $t$ the phase is a character of $\Lambda$. Approximating it by time characters gives $L^2$ convergence of the corresponding original $Q(t_j)$ to $Q_a(t)$, by orthogonality and dominated convergence. An almost surely convergent subsequence places $Q_a(t)$ in the same finite sample orbit as $Q(0)$, because that orbit is closed. This holds simultaneously on any prescribed countable set of times.

Let $\Delta_a(u)=\sum_\gamma m_\gamma[1-\cos(u a(\gamma))]$. Orthogonality gives $\mathbb E\|Q_a(t+u)-Q_a(t)\|^2=2\Delta_a(u)$, independently of $t$, and gives $L^2$ continuity of $Q_a$. Let $d$ be the minimum separation between distinct states in the finite sample orbit. It is a positive random variable, with the convention $d=+\infty$ for a singleton. It is measurable by taking finitely many pairwise distances and excluding the zero distances. If $u_j\downarrow0$ and $\Delta_a(u_j)/u_j\to0$, fix $T>0$ and set $n_j=\lfloor T/u_j\rfloor$. On $\{d\ge\epsilon\}$, a change between $Q_a(0)$ and $Q_a(n_j u_j)$ entails an adjacent change of size at least $\epsilon$ somewhere along that partition. A union bound and the second moment of the adjacent differences give probability at most $2n_j\Delta_a(u_j)/\epsilon^2$. It tends to zero. By $L^2$ continuity at $T$, $Q_a(T)=Q_a(0)$ almost surely on $\{d\ge\epsilon\}$. Letting $\epsilon\downarrow0$ gives equality almost surely. For a nonzero $a$ on $\Sigma$, take $T>0$ such that some supported $T a(\gamma)$ lies outside $2\pi\mathbb Z$. Then $\mathbb E\|Q_a(T)-Q_a(0)\|^2=2\Delta_a(T)>0$, a contradiction. The first-moment claim follows by dominated convergence since $(1-\cos(ub))/u\le |b|$ and the quotient tends to zero for each real $b$.

This proof uses the finite orbit condition and the exact global two-point identity. It only requires the prescribed processes $Q(t)$ at deterministic times. The underlying rephased families may use different time grids and no path regularity of those families is assumed.

### Comparing the additive tests for the original and squared spectra

We now instantiate the general spectrum above. Let $I$ index every signed nontrivial zero occurrence, retaining analytic multiplicity.
The existing RH spectral input supplies real nonzero ordinates $\gamma_k$ and

$$
\begin{aligned}
w_k&=(1/4+\gamma_k^2)^{-1},\qquad p_k=w_k/M,\\
M&=\sum_{k\in I}w_k\in(0,\infty),\\
\mu&=\sum_{k\in I}p_k\delta_{\gamma_k}
=\sum_{\gamma\in\Sigma}m_\gamma\delta_\gamma,\\
m_\gamma&=\sum_{\gamma_k=\gamma}p_k,\\
F(t)&=K(t)/M=\int e^{it\gamma}\,d\mu(\gamma).
\end{aligned}
$$

Here $\Sigma$ always means the set of positive-mass atoms, without taking a topological closure; $\mu$ is symmetric, has total mass one, and has $\mu(\{0\})=0$.
If a signed ordinate has multiplicity $r_\gamma$, then $m_\gamma=r_\gamma/[M(1/4+\gamma^2)]$.
The conjugate-pair mass per positive ordinate occurrence remains $a_\gamma/M=2/[M(1/4+\gamma^2)]$, as used below.
These definitions leave $K$, the weights, $M$ and the entire real time domain unchanged.

The squared reading has precisely the spectral probability $\mu_2=\mu*\mu$. Explicitly,

$$
\begin{aligned}
\Sigma_2&=\Sigma+\Sigma,\qquad
\mu_2=\sum_{\lambda\in\Sigma_2}n_\lambda\delta_\lambda,\\
n_\lambda&=\sum_{\substack{\gamma,\eta\in\Sigma\\\gamma+\eta=\lambda}}m_\gamma m_\eta\\
&=\frac{1}{M^2}\sum_{\substack{k,l\in I\\\gamma_k+\gamma_l=\lambda}}w_kw_l,\\
\int e^{it\lambda}\,d\mu_2(\lambda)&=F(t)^2=h(t).
\end{aligned}
$$

The original series converges uniformly and absolutely by $\sum_kp_k=1$, and the product series is controlled by $\sum_{k,l}p_kp_l=1$, so multiplication and regrouping by equal frequency sums are valid.
Tonelli gives $\sum_\lambda n_\lambda=1$; every pair of supported atoms contributes positive mass, making the atomic set exactly $\Sigma_2$.
Negating both frequencies also gives $n_{-\lambda}=n_\lambda$, so the squared spectrum is symmetric.
The formula includes all ordered occurrence pairs: multiplicities $r_\gamma,r_\eta$ give $r_\gamma r_\eta$ cross terms, and pairing one ordinate with itself gives $r_\gamma^2$ terms.
Different ordinate pairs with the same sum also contribute in full. There is no deletion, cancellation or renormalization.

In particular, the squared spectrum has zero-frequency mass

$$
\begin{aligned}
\kappa&=\mu_2(\{0\})=\sum_{\gamma\in\Sigma}m_\gamma^2
=\frac12\sum_{\gamma>0}\beta_\gamma^2,\\
\beta_\gamma&=2m_\gamma,\qquad \sum_{\gamma>0}\beta_\gamma=1.
\end{aligned}
$$

Thus $0<\kappa\le1/2$, with $\kappa=1/2$ exactly when the original spectrum consists of one conjugate frequency pair.
Indeed $1-\sum\beta_\gamma^2=\sum_{\gamma\ne\eta>0}\beta_\gamma\beta_\eta$, whose terms are nonnegative.
The given cumulative zero count is unbounded, whereas bounded heights contain finitely many occurrences and each analytic multiplicity is finite. The actual complete spectrum therefore has infinitely many distinct positive ordinates, yielding $0<\kappa<1/2$.
This is a statement about spectral mass. The zero atom remains in the probability $\mu_2$ of total mass one.

Next consider the actual discrete groups

$$
\Lambda=\operatorname{span}_{\mathbb Z}\Sigma,\qquad
\Lambda_2=\operatorname{span}_{\mathbb Z}\Sigma_2.
$$

Both are treated as discrete algebraic groups. Even if they are dense in the usual real topology, the maps below need not be continuous in that topology.
Fix $\gamma_*\in\Sigma$. Symmetry and
$\gamma+\eta=(\gamma-\gamma_*)+(\eta-\gamma_*)+2\gamma_*$ give

$$
\Lambda_2=\operatorname{span}_{\mathbb Z}
\bigl(\{\gamma-\gamma_*:\gamma\in\Sigma\}\cup\{2\gamma_*\}\bigr),
\qquad 2\Lambda\subseteq\Lambda_2\subseteq\Lambda.
$$

Hence $\Lambda/\Lambda_2$ is generated by the common coset of every supported frequency, and that coset has order at most two.
More explicitly, $\Lambda_2$ consists exactly of elements admitting an expression $\sum_j z_j\gamma_j$ with even coefficient sum: pair sums have even total, and the converse follows by expressing such a combination in the displayed differences and $2\gamma_*$.
It follows that $\Lambda_2=\Lambda$ exactly when there is a finite integer relation $\sum_jz_j\gamma_j=0$ with odd $\sum_jz_j$.
An odd relation kills the only possible order-two coset; conversely, expressing $\gamma_*$ as an integer combination of pair sums and moving terms gives an odd relation.
When no such relation exists, coefficient sum modulo two defines a well-defined surjection $\varepsilon:\Lambda\to\mathbb Z/2\mathbb Z$ whose kernel is exactly $\Lambda_2$, so the index is two.
We do not select either case for the actual zeta ordinates.

Although the groups may differ, all real additive maps have a canonical correspondence:

$$
\begin{aligned}
\operatorname{Hom}(\Lambda,\mathbb R)&\longrightarrow
\operatorname{Hom}(\Lambda_2,\mathbb R),\\
a&\longmapsto b=a|_{\Lambda_2},\\
a(\lambda)&=\tfrac12 b(2\lambda)\qquad (\lambda\in\Lambda).
\end{aligned}
$$

The last line gives the inverse. It is defined by $2\Lambda\subseteq\Lambda_2$, is additive, and recovers $b$ on $\Lambda_2$ because $b(2\lambda)=2b(\lambda)$ there.
Every extension must satisfy $2a(\lambda)=b(2\lambda)$, proving uniqueness.
If $a(\gamma)\ne0$, then $2\gamma\in\Sigma_2$ and $b(2\gamma)=2a(\gamma)\ne0$; if $a$ vanishes on $\Sigma$, it vanishes on all of $\Lambda$.
This bijection therefore matches exactly the maps that are nonzero on the support, as required by each test.
The groups also have the same rational span $V$. Clearing finitely many denominators writes every $v\in V$ as $v=\lambda/n$ for $\lambda\in\Lambda$ and a positive integer $n$.
Every map extends uniquely to a rational-linear map on $V$ by assigning $a(\lambda)/n$, with independence of representation verified by cross-multiplication.
Prescribed ordinate values $\gamma\mapsto x_\gamma$ define an allowed map exactly when they preserve every actual integer relation.
For the converse, set $a(\sum_jz_j\gamma_j)=\sum_jz_jx_{\gamma_j}$. The difference of two representations is a relation, so this value is well-defined and additive.
Multiplicity increases mass, not the freedom to assign values independently.
The correspondence uses unique division by two in the real additive group; it does not identify the groups themselves.

Fix corresponding $a,b$ and write $\xi_a=a_*\mu$ for the image measure. It is a symmetric probability, retaining all image collisions, including atoms mapped to zero.
Since $b(\gamma+\eta)=a(\gamma)+a(\eta)$, the same nonnegative double sum proves $b_*\mu_2=\xi_a*\xi_a$.
Its atoms and zero-frequency mass are explicitly

$$
\xi_a(\{x\})=\sum_{a(\gamma)=x}m_\gamma,\qquad
(b_*\mu_2)(\{0\})=\sum_{x\in a(\Sigma)}\xi_a(\{x\})^2.
$$

The second identity groups all ordered pairs with $a(\gamma)+a(\eta)=0$ and uses $\xi_a(\{-x\})=\xi_a(\{x\})$. It includes frequencies that were not opposite before the map but have opposite images.
Define

$$
\begin{aligned}
\varphi_a(u)&=\sum_\gamma m_\gamma\cos(u a(\gamma)),\\
\Delta_a(u)&=1-\varphi_a(u),\\
\Delta^{(2)}_b(u)&=\sum_\lambda n_\lambda[1-\cos(u b(\lambda))]\\
&=1-\varphi_a(u)^2\\
&=(1+\varphi_a(u))\Delta_a(u)
=2\Delta_a(u)-\Delta_a(u)^2.
\end{aligned}
$$

Symmetry makes $\varphi_a$ real with $|\varphi_a|\le1$.
Each $a(\gamma)$ is a finite real number, so dominated convergence and total mass one give $\varphi_a(u)\to1$, without requiring a finite first moment or topological continuity of $a$.
For any $0<\epsilon<2$, all sufficiently small positive $u$ satisfy

$$
(2-\epsilon)\frac{\Delta_a(u)}u
\le\frac{\Delta^{(2)}_b(u)}u
\le(2+\epsilon)\frac{\Delta_a(u)}u.
$$

All quotients are nonnegative. Taking lower limits and then $\epsilon\downarrow0$ gives

$$
\liminf_{u\downarrow0}\frac{\Delta^{(2)}_b(u)}u
=2\liminf_{u\downarrow0}\frac{\Delta_a(u)}u
\quad\text{in }[0,+\infty].
$$

If the original lower limit is zero, the upper bound forces zero; for a finite positive value, the two bounds give twice that value; for infinity, the lower bound forces infinity.
The conclusion holds for each matched map, without interchanging the universal map quantifier and the limit.

The first absolute moments require a separate comparison. Write

$$
J_a=\sum_\gamma m_\gamma|a(\gamma)|,\qquad
J^{(2)}_b=\sum_\lambda n_\lambda|b(\lambda)|.
$$

Let $X,Y$ be the coordinates under the product measure $\xi_a\times\xi_a$. Tonelli gives $J^{(2)}_b=\mathbb E|X+Y|$, and symmetry gives $\mathbb E|X+Y|=\mathbb E|X-Y|$.
The pointwise identity $(|x+y|+|x-y|)/2=\max(|x|,|y|)$ follows in two cases: if $|x|\ge|y|$, the numerator sums to $2|x|$; otherwise interchange $x,y$.
It follows that

$$
J^{(2)}_b=\mathbb E\max(|X|,|Y|),\qquad
J_a\le J^{(2)}_b\le2J_a.
$$

These nonnegative integral identities and inequalities allow infinite values. The product measure is an integral representation of convolution, not an independence assumption on zero phases or a native process construction.
They immediately imply $J_a<\infty\iff J^{(2)}_b<\infty$ and $J_a=\infty\iff J^{(2)}_b=\infty$.

If $J_a=0$, positivity of the masses forces $a$ to vanish on the support, and both moments are zero.
If $0<J_a<\infty$, then $J^{(2)}_b=J_a$ exactly when $|a(\gamma)|$ is the same constant $c>0$ at every supported atom.
Indeed the difference is $\mathbb E(|Y|-|X|)_+$. If it vanishes, each positive-mass ordered pair has its magnitudes ordered in that direction; reversing the pair forces equality. The converse follows directly from the maximum formula for constant magnitude.

Still in the finite-moment case, $2J_a-J^{(2)}_b=\mathbb E\min(|X|,|Y|)$. A positive-mass diagonal pair with $a(\gamma)\ne0$ makes this strictly positive.
Thus a nonzero map satisfies $J_a\le J^{(2)}_b<2J_a$, and the finite upper equality occurs only for the zero map.
In the nonzero constant-magnitude case, $\xi_a=(\delta_c+\delta_{-c})/2$, so $\varphi_a(u)=\cos(cu)$ and both deficits divided by $u$ tend to zero.

If $J_a=\infty$, both moments are infinite; no subtraction or strict comparison of them is made.

Let $\mathcal P(\theta)$ mean that the spectral probability $\theta$ passes the positive-lower-limit test for every real additive map nonzero on its support, and let $\mathcal A(\theta)$ mean that all such maps have divergent first absolute moment.
Each test uses the discrete group generated by its own spectrum. The map bijection gives the separate equivalences

$$
\mathcal P(\mu)\iff\mathcal P(\mu_2),\qquad
\mathcal A(\mu)\iff\mathcal A(\mu_2).
$$

Use restriction from the original spectrum to the square, and unique extension in the other direction. The factor-two formula transfers positive lower limits, and the two-sided moment bounds transfer divergence.
Failure witnesses also match in both directions: failure of the lower-limit test is precisely an eligible map with lower limit zero, and failure of the moment test is precisely an eligible map with finite moment.
For either spectrum, a finite moment gives convergence of the deficit divided by $u$ to zero, by $0\le(1-\cos(ux))/u\le|x|$, pointwise convergence to zero, and dominated convergence.
Hence $\mathcal P$ implies $\mathcal A$; no converse from divergent moment to positive lower limit is asserted here.
The zero map is excluded on both sides and has identically zero deficits and moments. If a general spectrum degenerates to $\delta_0$, both groups are zero and both universal tests are vacuous; the actual RH spectrum is not this case.

For the actual data, the complete spectral input supplies each hypothesis: nonempty countable symmetric support, positive masses and normalization. The comparison therefore needs neither simple zeros nor an independence assumption.
Put $U=M-K$. Ordinary scalings $a(\lambda)=c\lambda$, $c\ne0$, do pass the positive-lower-limit test. The given cusp and evenness yield

$$
\frac{\Delta_a(u)}u
=\frac{U(|c|u)}{Mu}
=\frac{|c|}{2M}\log(1/u)+O_c(1)\longrightarrow\infty.
$$

The corresponding squared-spectrum lower limit is also infinite, and both moments diverge.
The test over all abstract maps still requires a decision: does there exist a nonzero assignment $\gamma\mapsto x_\gamma$ preserving every relation $\sum_jz_j\gamma_j=0\Rightarrow\sum_jz_jx_{\gamma_j}=0$, but with weighted-deficit lower limit zero or with $\sum_\gamma m_\gamma|x_\gamma|$ finite?
No such actual witness, or proof of its absence, is given here. Ordinary scalings do not replace this universal question. Existence of an actual odd relation is likewise undecided, but does not affect the proved correspondence.

Reusing the finite-orbit constraint above, an exact global signed Gram realization of either reading in that model would force its spectrum to pass both tests, and hence force the other spectrum to pass them too.
Any valid failure witness excludes both readings within that finite-orbit class. Passing the tests provides neither native realization, a positive ladder decomposition, nor a classification of all global obstructions.
The hypothesis places each sample in one finite orbit of the original bilateral Hurwitz gate group.
Local finiteness of acute steps on an arbitrary $S^3$ path does not supply this global finite-orbit condition. The continuous arc-interior observations below use a different observation class.

Write $\widehat\theta(t)=\int e^{it\lambda}\,d\theta(\lambda)$. Both spectra give real positive semidefinite Gram kernels. For finitely many real coefficients $c_j$ and real times $t_j$,

$$
\sum_{i,j}c_ic_j\widehat\theta(t_i-t_j)
=\int\left|\sum_jc_je^{it_j\lambda}\right|^2d\theta(\lambda)\ge0,
\qquad \theta\in\{\mu,\mu_2\}.
$$

The exchanges are bounded by $(\sum_j|c_j|)^2$. This Gram positivity differs from pointwise scalar nonnegativity; $h\ge0$ follows separately from squaring.
The cusp gives $0<F(t)<1$ for sufficiently small positive lags, so $F,h$ are continuous nonconstant real functions. The intermediate value theorem puts a nondegenerate interval in each range, so neither is a rational-valued reading on the whole real time domain.
Allowing rational coefficients in Gram tests changes none of this and establishes no rank statement over the rationals.
The time heap remains $[s,t,u]=s-t+u=u-t+s$, so squaring the reading leaves its outer-slot commutativity unchanged.
These spectral comparisons supply no native controls, physical zero modes, full Law III or physical unification claim.

### Obstructions and the stationary observable factor

A finite-support spectrum with any nonzero frequency is impossible, by taking $a(\lambda)=\lambda$. More generally, if a supported positive $\gamma_0$ lies outside the rational span of the remaining positive frequencies, there is a rational-linear map on their span together with $\gamma_0$ sending $\gamma_0$ to $1$ and vanishing on the others. Its restriction to $\Lambda$ gives a finite first moment and contradicts the condition. In particular, rational independence of the positive support would exclude a nonconstant full realization. The stronger first-moment test also rules out frequency maps that remain active on infinitely many ordinates whenever their weighted first moment is finite. Its application to the full zeta spectrum depends on the actual additive relations among ordinates.

For a stationary process, the factor generated by all observations is a pure-point factor of the time-shift action. To verify this, regard the coordinate eigencomponents $F_\gamma$ as eigenfunctions of the complexified shift on the observable $L^2$ space. The coordinate observables lie in the closed span of eigenfunctions of frequencies in $\Lambda$. That span contains every bounded product of its bounded elements. Indeed truncate eigenfunctions by invariant functions of their absolute values to obtain bounded eigenfunctions. Approximate one factor at a time in $L^2$ by finite sums of bounded eigenfunctions, and use that products add the frequencies. Bounded coordinate polynomials of finitely many observations are dense in the path-generated $L^2$ space, since finite coordinate distributions have compact support. Thus any scalar cylinder observable has pure-point spectrum supported on $\Lambda$. Its autocorrelation is Bohr almost periodic. Eigenfrequencies of products of components belong to sums of the original frequencies, furnishing the constraints for higher-order observations.

There is also an orbitwise consequence when the target has no zero atom. The averages $T^{-1}\int_0^T Q(t)\,dt$ tend to zero in $L^2$ by the frequency expansion and dominated convergence. Each such average belongs almost surely to the convex hull of the finite sample orbit, by taking $L^2$ limits of convex combinations at deterministic times. Passing to an almost surely convergent subsequence shows that this orbit has zero in its convex hull.

The squared spectrum requires a different zero-frequency conclusion. For a hypothetical finite-orbit realization with target $\theta\in\{\mu,\mu_2\}$, let $Z_\lambda$ denote its orthogonal frequency components, with $\|Z_\lambda\|_{L^2}^2=\theta(\{\lambda\})$; put $Z_0=0$ if there is no zero atom.
For the original spectrum these are the $F_\gamma$ above. The Gram identity supplies $L^2$ continuity, so the time average exists as an $L^2$ Bochner integral and

$$
\frac1T\int_0^TQ(t)\,dt
=Z_0+\sum_{\lambda\ne0}
\frac{e^{iT\lambda}-1}{iT\lambda}Z_\lambda
\longrightarrow Z_0\quad\text{in }L^2.
$$

The nonzero-frequency multipliers have modulus at most one and tend to zero term by term, so orthogonality and total mass one prove the limit.
For each fixed $T$, Riemann convex combinations at deterministic times approximate the integral in $L^2$. An almost surely convergent subsequence and closedness of the finite sample orbit's convex hull put that average in the hull almost surely.
Now take positive integer $T$ and a further almost surely convergent subsequence to obtain $Z_0\in\operatorname{conv}O$ almost surely, where $O$ is the sample orbit of that realization.
The argument uses only countably many deterministic times and needs no sample-path integrability or continuity.
For the original spectrum, $\mathbb E\|Z_0\|^2=0$ recovers $0\in\operatorname{conv}O$.
For the square it gives $\mathbb E\|Z_0\|^2=\kappa$, rather than the pointwise identity $\|Z_0\|^2=\kappa$; it also does not exclude zero from the hull.
These are conclusions about the respective hypothetical realizations, not one common constructed orbit. The zero mass contributes nothing to an additive deficit or moment because maps send zero to zero, but it still determines this expected squared norm and cannot be removed and renormalized away.

### Independent shifted grids cannot give the full kernel on the line

The shifted independent-label grids realize the kernel on a short span. For a global stationary mixture of those grids with positive finite widths, the conditional correlation is $\|\bar q\|^2+(1-\|\bar q\|^2)(1-|t|/a)_+$, where $a$ is the width and $\bar q$ is the conditional label mean. Each conditional correlation has a limit as $|t|\to\infty$. Bounded convergence gives a limit for any probability mixture, including constant paths. The normalized complete RH kernel is nonconstant by its cusp and Bohr almost periodic by uniform absolute convergence of its cosine series. Any Bohr almost periodic function having a limit at positive infinity is constant. For each fixed time use arbitrarily large almost periods with error tending to zero and evaluate at the translated times. This excludes a global extension by the independent-label grid mixture independent of ordinate relations.

### Exact global harmonic examples and a sufficient spectral condition

Fix $\omega>0$. On a period circle take six successive constant scalar-zero unit normals with numerators
$$
(i+j),\quad(i+k),\quad(-j+k),\quad(-i-j),\quad(-i-k),\quad(j-k),
$$
each divided by $\sqrt2$. They form a regular hexagon. The six original gate addresses around it are $(1,910,462,1,910,462)$. Each edge has positive overlap $1/2$ and remains at zero scalar height throughout its minor arc. Advance the phase at rate $\omega/(2\pi)$ in turns per time unit and choose the initial phase uniformly. The resulting stationary process has a finite number of gates in every bounded interval.

Let $C_r=\sum_{j=0}^5q_j e^{-2\pi i r j/6}/6$ be the finite Fourier coefficients of the six labels. The recurrence $q_{j+2}-q_{j+1}+q_j=0$ confines their support to $r\equiv\pm1\bmod6$. Parseval and the reality of the labels give $\|C_1\|^2=\|C_{-1}\|^2=1/2$. For the periodic step function, integrating cell by cell multiplies $C_n$ by $6(1-e^{-2\pi in/6})/(2\pi in)$ for $n\ne0$. Thus the combined mass at the conjugate pair $\pm n\omega$ is exactly
$$
\frac{9}{\pi^2 n^2}\qquad(n\ge1,\ n\equiv\pm1\bmod6),
$$
and all other masses vanish. In particular the zero atom vanishes. Taking just the opposite endpoints $q_0$ and $-q_0$ gives another example. Alternate them on half-periods and execute the three-letter macro $(1,910,462)$ or its inverse at each flip. The usual two constant arc integrations of the binary square wave give the combined mass $8/(\pi^2 n^2)$ at odd $n\ge1$, zero elsewhere.

A probability mixture of these periodic laws over fundamental frequencies gives exactly the corresponding mixture of their spectral measures. A constant process can supply any added zero-frequency mass. Hence a target symmetric probability measure admitting such a positive ladder decomposition is globally realizable in this native model. Every ladder used with positive mixture mass must contribute only to its support. The construction gives a sufficient criterion and concrete arithmetic spectra. For the complete RH spectrum the necessary additive condition and this sufficient ladder condition remain separate tests.

## Exact global RH Gram data from a continuously traversed native circle

`ARGUED` Let $K$ be the complete corrected RH kernel, $M=K(0)>0$, and $U=M-K$. For positive ordinates counted with analytic multiplicity, write $a_\gamma=2/(\gamma^2+1/4)$. The complete cosine expansion gives $K(x)=\sum_{\gamma>0}a_\gamma\cos(\gamma x)$ and $\sum_{\gamma>0}a_\gamma=M$.

The six scalar-zero native normals have numerators
$$
i+j,\qquad i+k,\qquad -j+k,\qquad -i-j,\qquad -i-k,\qquad j-k
$$
and denominator $\sqrt2$. Index them cyclically as $q_0,\ldots,q_5$. Their original gate addresses are $(1,910,462,1,910,462)$. We have $\langle q_0,q_1\rangle=1/2$ and $q_{j+2}=q_{j+1}-q_j$. Set $u=q_0$ and $v=(2q_1-q_0)/\sqrt3$. These are orthonormal pure imaginary quaternions, and
$$
q_j=u\cos(j\pi/3)+v\sin(j\pi/3).
$$
Consequently the six prescribed minor arcs are the six successive sectors of the great circle $q(\theta)=u\cos\theta+v\sin\theta$. Each sector has normal angle $\pi/3$, scalar height zero throughout, and actual length $\rho_0\pi/3$, where $\rho_0=1/\sqrt2-1/2$. The symbolic gate and arc replay checks all six endpoint transitions and the circle parametrization.

Draw an ordinate $\Gamma$ once per sample with masses $a_\gamma/M$. Independently draw $\Phi$ uniformly modulo $2\pi$. At every real station time use the continuous normal
$$
Q(t)=q(\Phi+\Gamma t).
$$
For each sample the normal follows the prescribed arcs in order and has constant actual speed $\rho_0\Gamma$. A bounded station interval meets finitely many sectors. The uniform phase remains uniform conditional on $\Gamma$ when time is shifted, proving stationarity of the path law. Orthonormality gives $\langle Q(s),Q(t)\rangle=\cos(\Gamma(t-s))$, so
$$
\mathbb E\langle Q(s),Q(t)\rangle=K(t-s)/M
\qquad(s,t\in\mathbb R).
$$
This identity gives a real Hilbert isometry between the closed span of the complete spectral translation vectors and the closed span of the corresponding $Q(t)$ in $L^2$. The trajectory includes observations inside the gate arcs. The six gate vertices specify the sectors and the observation space contains the full circle.

Every constant-speed circle law that realizes this exact global Gram kernel has the same absolute angular speed law. Indeed its cosine transform determines the finite symmetric measure obtained by equally splitting each positive angular speed between the two signs, with any speed-zero mass retained at zero. Fourier uniqueness then determines the original law on $[0,\infty)$. The first moment argument below gives infinite expected actual length on every span $H>0$ for an exact law.

## Least expected length in the constant-speed circle class

For a probability law $\nu$ on angular speeds in $[0,\infty)$, let $C_\nu(x)=\int\cos(\gamma x)\,d\nu(\gamma)$ and $m_1(\nu)=\int\gamma\,d\nu(\gamma)$. With uniform initial phase this law uses the same six sectors at the sampled constant speed. Zero speed gives a constant path. The expected actual length on the fixed span $H>0$ is $H\rho_0m_1(\nu)$. Define $\mathcal L_H(\delta)$ to be its infimum over laws satisfying $\sup_{0\le x\le H}|C_\nu(x)-K(x)/M|\le\delta$. As $\delta\downarrow0$, writing $D=\log(1/\delta)$, one has
$$
\mathcal L_H(\delta)
=\frac{H\rho_0}{2\pi M}\bigl(D+\log D\bigr)^2+O_H(D).
$$
In particular the leading coefficient of $\log^2(1/\delta)$ is $H\rho_0/(2\pi M)$.

For the lower bound, nonnegative integration gives
$$
\int_0^\infty\frac{1-\cos y}{y^2}\,dy
=\int_0^\infty t\left(\int_0^\infty e^{-ty}(1-\cos y)\,dy\right)dt
=\int_0^\infty\frac{dt}{1+t^2}=\frac{\pi}{2}.
$$
Tonelli's theorem and scaling therefore give the identity, including infinite values,
$$
m_1(\nu)=\frac{2}{\pi}\int_0^\infty\frac{1-C_\nu(x)}{x^2}\,dx.
$$
Fix $h_0\in(0,\min(H,1/2)]$. For small positive $\delta$ set $b=\delta/D<h_0$. On $[b,h_0]$ the error bound gives $1-C_\nu(x)\ge U(x)/M-\delta$. Use $U(x)=\frac x2\log(1/x)-c_0x+O(x^2)$ to get
$$
m_1(\nu)\ge \frac{\log^2(1/b)}{2\pi M}
-O_H(\log(1/b))-\frac{2\delta}{\pi b}.
$$
Here $\log(1/b)=D+\log D$ and $\delta/b=D$. The bound is uniform in the admissible law. At $\delta=0$, integration over $[b,h_0]$ and then $b\downarrow0$ proves that the first moment is infinite.

For the upper bound, let $N_+(T)$ count the positive ordinates up to $T$ with multiplicity. The pinned cumulative Riemann–von Mangoldt estimate gives
$$
N_+(T)=B(T)+O(\log^2T),\qquad
B(T)=\frac{T}{2\pi}\left(\log\frac{T}{2\pi}-1\right).
$$
Since $N_+(T)=O(T\log T)$, Stieltjes partial summation with $w(t)=2/(t^2+1/4)$ gives
$$
R_T=\sum_{\gamma>T}a_\gamma=O(\log T/T).
$$
Indeed $w(t)N_+(t)\to0$ and $\int_T^\infty |w'(t)|N_+(t)\,dt=O(\log T/T)$. With $f(t)=2t/(t^2+1/4)$ the same summation gives
$$
\sum_{\gamma\le T}\gamma a_\gamma
=\frac{\log^2T}{2\pi}+O(\log T).
$$
For this formula, integrate $f(t)B'(t)$ from a fixed positive lower endpoint. We have $f(t)=2/t+O(t^{-3})$ and $B'(t)=\log(t/(2\pi))/(2\pi)$. The cumulative remainder contributes a bounded quantity because $f(T)O(\log^2T)=O(\log^2T/T)$ and $\int^\infty |f'(t)|\log^2t\,dt<\infty$. This calculation accounts for all analytic occurrences through $N_+$.

Retain each target mass with $\gamma\le T$ and put the omitted probability $R_T/M$ at zero speed. The new cosine transform exceeds the target by a nonnegative quantity bounded by $2R_T/M$ for every real argument. Choose $T=A D/\delta$ with a sufficiently large fixed $A$. This meets the required tolerance. Its first moment is
$$
\frac{1}{M}\sum_{\gamma\le T}\gamma a_\gamma
=\frac{(D+\log D)^2}{2\pi M}+O(D),
$$
because $\log T=D+\log D+\log A$. Multiplying the matching first moment bounds by $H\rho_0$ proves the stated infimum asymptotic. The lower estimate uses only lags in $[0,H]$, and the same upper law approximates uniformly on the whole real line.

## Comparing costs with all stationary forward-circle laws {#sec-rh-stationary-class-comparison}

`ARGUED` A constant-speed law draws one speed per sample.
Allowing a sample to dwell, vary its speed and keep winding forward on the same circle can reduce the least cost.
Keep the complete $F=K/M$, actual radius $\rho_0$, original real station time, six forward sectors and uniform error on the whole $[0,H]$.
Let $V_H(\delta)$ be the infimum of expected actual length over all real-shift-stationary Borel laws on continuous circle paths
with locally absolutely continuous nondecreasing real lifts and finite samplewise compact-span travel.
Arbitrary latent dependence, unbounded nonnegative variable speeds and infinite means are allowed.
Actual length counts every full turn and cannot be replaced by a spectral first moment for this full class.

[Stationary forward-circle approximation and actual cost](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-periodic)
proves that every finite-mean law admits finite stationary periodic piecewise linear lift mixtures
whose correlations converge uniformly on the same $[0,H]$ and whose mean actual rates converge in both directions.
For every fixed $H>0$ and $\delta>0$, finite-cost strict feasibility and convex slack equate
the closed and strict infima over the full and finite periodic classes.
The [signed lag-measure dual](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-dual)
attains its maximum at positive tolerance, without implying a primal minimizer or a finitely supported multiplier.

For every fixed $H>0$ the [logarithmic construction](appendix-a-native-rh-all-horizon-circle-cost.md#sec-rh-all-horizon-cost)
gives strictly feasible continuous path laws. Combining it with the full-class lower bound and comparing with the constant-speed result above,
we obtain, with $D=\log(1/\delta)$,

$$
V_H(\delta)=\Theta_H(D),\qquad
\mathcal L_H(\delta)=\frac{H\rho_0}{2\pi M}(D+\log D)^2+O_H(D).
$$

On the [nonempty range guaranteed by the actual derivatives](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-horizon),
$0<H\le H_{\rm grid}$, let $\alpha\in(\pi/2,\pi)$ satisfy $\tan(\alpha/2)=\alpha$
and put $\kappa_{\rm circ}=(1-\cos\alpha)/\alpha$. Then

$$
V_H(\delta)=\frac{H\rho_0}{2M\kappa_{\rm circ}}D+o_H(D),\qquad
\frac{D V_H(\delta)}{\mathcal L_H(\delta)}\longrightarrow\frac\pi{\kappa_{\rm circ}}.
$$

Here $\kappa_{\rm circ}$ is the geometric loss constant,
distinct from the squared spectral mass $\kappa$ above.
The [complete upper-bound proof](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-sharp)
uses finite rotating blocks, a logarithmic taper and a nonnegative residual density,
with positive transition duration in every competing law.
The [binary benchmark](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-binary) retains its own exact cost expansion.
The local value remainder proved here is $o_H(D)$.
The optimal general-horizon coefficient, small-positive-tolerance minimizers and uniqueness,
a bounded value remainder or second term, and the inner dual atom extremum remain unresolved.
At zero tolerance the full class is exactly feasible but every feasible law has infinite expected actual length;
the constant-path zero-cost threshold and strict boundary are proved in the [tolerance analysis](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-slack).
[Gaussian model mixtures, fixed thresholds and forward grids](appendix-a-native-rh-gaussian-mixtures.md)
gives actual path costs for that subclass and, under the four stated count assumptions,
finite-window error floors and a necessary population of coarse grids.
The following speed-cap and proper-time results retain their respective constant-speed scope.

## A sharp speed order for constant-speed native circles

`ARGUED` On the six-sector native circle let $\nu$ be a probability law for the constant angular speed chosen per sample, with uniform initial phase. Its expected Gram kernel is $C_\nu(x)=\int\cos(\gamma x)\,d\nu(\gamma)$. Fix $H>0$ and let $T_H(\delta)$ be the infimum of caps $T$ for which some $\nu$ supported on $[0,T]$ gives $\sup_{|x|\le H}|C_\nu(x)-K(x)/M|\le\delta$. The corresponding actual speed cap is $\rho_0 T_H(\delta)$, where $\rho_0=1/\sqrt2-1/2$. Then
$$
\frac{\log(4/3)}{2\pi M}\le
\liminf_{\delta\downarrow0}\frac{\delta T_H(\delta)}{\log(1/\delta)}
\le
\limsup_{\delta\downarrow0}\frac{\delta T_H(\delta)}{\log(1/\delta)}
\le\frac{2}{\pi M}.
$$

Set $f(y)=(1-|y-2|)_++(1-|y+2|)_+$. This test vanishes on $[-1,1]$ and is supported on $[-3,-1]\cup[1,3]$. Its inverse under the convention $\widehat\psi(y)=\int_{\mathbb R}e^{-ixy}\psi(x)\,dx$ is
$$
\psi(x)=\frac{2\cos(2x)(1-\cos x)}{\pi x^2},
$$
with the continuous value at zero. This follows by convolving two indicators of $[-1/2,1/2]$ and translating the resulting tent to $\pm2$. Both transforms are integrable. The cosine loss integral gives $\|\psi\|_1\le2$. For $\psi_T(x)=T\psi(Tx)$ the same norm bound holds, and the pointwise estimate $|\psi(x)|\le4/(\pi x^2)$ gives
$$
\int_{|x|>H}|\psi_T(x)|\,dx\le\frac8{\pi TH}.
$$
The symmetric extension of an admissible law $\nu$ gives zero mass when tested against $f(\gamma/T)$. Let $\mu$ be the symmetric probability measure of the normalized RH kernel, with pair mass $2/[M(\gamma^2+1/4)]$ per positive ordinate occurrence. Fourier inversion, Fubini, the approximation on $[-H,H]$, and the bound of two on the absolute difference of the kernels everywhere give
$$
\int f(\gamma/T)\,d\mu(\gamma)
\le 2\delta+\frac{16}{\pi TH}.
$$

The pinned cumulative count of positive ordinates, with multiplicity, has main term $B(u)=u(\log(u/(2\pi))-1)/(2\pi)$ and residual $O(\log^2u)$. On $[T,3T]$ the test weight $2f(u/T)/(u^2+1/4)$ is continuous, is zero at both endpoints, and has piecewise derivative $O(T^{-3})$. Stieltjes integration by parts of the residual gives $O(\log^2T/T^2)$. Integration against $B'(u)\,du$ gives
$$
\int f(\gamma/T)\,d\mu(\gamma)
=\frac{\log T}{\pi M T}
\int_1^3\frac{f(y)}{y^2}\,dy+O(T^{-1})
=\frac{\log(4/3)}{\pi M}\frac{\log T}{T}+O(T^{-1}).
$$
If admissible $T$ stayed bounded along $\delta\downarrow0$, then $1-C_\nu(x)\le T^2x^2/2$ would contradict $1-K(x)/M\sim x\log(1/x)/(2M)$ at a sufficiently small fixed $x\in(0,H]$. Thus $T$ tends to infinity and
$$
2\delta T\ge\frac{\log(4/3)}{\pi M}\log T-O_H(1).
$$
This first bounds $\delta T$ away from zero, then gives $\log T\ge\log(1/\delta)+O(1)$. Applying these inequalities to caps approaching the infimum yields the lower coefficient.

For the upper coefficient, partial summation gives $R_T=\sum_{\gamma>T}2/(\gamma^2+1/4)\sim\log T/(\pi T)$. One can integrate the weight against $B'(u)\,du$ on $(T,\infty)$ and bound the residual by $O(\log^2T/T^2)$. Move the omitted probability $R_T/M$ to angular speed zero. The new Gram kernel has discrepancy at most $2R_T/M$ for all real lags. For any fixed $A>2/(\pi M)$, the cap $T=A\log(1/\delta)/\delta$ therefore meets tolerance $\delta$ at sufficiently small $\delta$. This supplies the upper coefficient.

## Proper-time RH correlation and its bounded coordinate spectrum

`ARGUED` Use the established ultrastatic metric $-c^2dt^2+g_B$ with $c>0$. On the six-sector native circle the actual arclength element is $\rho_0|d\theta|$. Draw $\Gamma$ with the complete RH positive ordinate law and draw an independent uniform phase $\Phi$. Assign the phase $\theta(\tau)=\Phi+\Gamma\tau$ to the sample's proper time $\tau$, and synchronize $\tau=0$ and $t=0$ on each sample.

The metric identity $c^2d\tau^2=c^2dt^2-\rho_0^2d\theta^2$ gives the unique future-directed time relation
$$
t=\tau\sqrt{1+(\rho_0\Gamma/c)^2}.
$$
Let $B=c/\rho_0$. The coordinate angular speed is
$$
\Omega=\frac{\Gamma}{\sqrt{1+(\Gamma/B)^2}}\in(0,B).
$$
Thus the trajectory traverses the same native arcs and is timelike for every finite $\Gamma$. Its path law is stationary in either clock separately, since shifting that clock translates a conditionally uniform phase. In proper time the expected Gram kernel is exactly $K(x)/M$. In coordinate time it is $\mathbb E\cos(x\Omega)$, the cosine transform of the pushforward of the same ordinate law by the speed map.

The coordinate law is supported on a bounded interval and its cosine transform has an entire extension. Its loss at small lag is
$$
1-\mathbb E\cos(x\Omega)=\tfrac12\mathbb E(\Omega^2)x^2+O(B^4x^4).
$$
The proper-time loss is $1-K(x)/M\sim x\log(1/x)/(2M)$ for $x\downarrow0$. It therefore exceeds the coordinate-time loss for all sufficiently small positive $x$. The expected coordinate-time arclength on a span $H$ is $H\rho_0\mathbb E\Omega<cH$, whereas the expected proper-time arclength on any positive span is infinite by the divergent first moment of $\Gamma$.

There is no atom at $B$. For $0<\epsilon<B$, invert the speed map to obtain the exact mass in the open endpoint layer
$$
\mathbb P(\Omega>B-\epsilon)=\frac1M\sum_{\gamma>T_\epsilon}a_\gamma,\qquad
T_\epsilon=\frac{B-\epsilon}{\sqrt{1-(1-\epsilon/B)^2}} .
$$
Here $T_\epsilon\sim B^{3/2}/\sqrt{2\epsilon}$. The positive ordinate tail $R_T\sim\log T/(\pi T)$ therefore gives
$$
\mathbb P(\Omega>B-\epsilon)
\sim\frac{\sqrt{\epsilon}\log(1/\epsilon)}{\sqrt2\,\pi M B^{3/2}}
\qquad(\epsilon\downarrow0).
$$
The law is still pure point. Its positive frequencies accumulate at $B$ with the stated mass asymptotic.

### Uniform margin below the light speed and mean elapsed time

A uniform coordinate speed cap $\beta c$ with $0<\beta<1$ is equivalent to the proper angular speed cap $T=B\beta/\sqrt{1-\beta^2}$. Thus the supremum of feasible margins $1-\beta$ at proper-time Gram tolerance $\delta$ on a fixed span $H$ is
$$
1-\frac{T_H(\delta)}{\sqrt{B^2+T_H(\delta)^2}}
=\Theta_H\!\left(\left[\frac{\delta}{\log(1/\delta)}\right]^2\right).
$$
This follows from the two-sided angular cap estimate and the expansion of the left side as $B^2/(2T_H(\delta)^2)$ when $T_H(\delta)\to\infty$.

For a fixed proper duration $H$, the sample's coordinate time elapsed is $H\sqrt{1+(\Gamma/B)^2}$. Its difference from $H\Gamma/B$ lies in $[0,H]$. The least mean coordinate time elapsed over proper-time Gram approximations on that span therefore has the same asymptotic as the mean arclength infimum divided by $c$, up to an additive term bounded by $H$. With $D=\log(1/\delta)$ it is
$$
\frac{H}{2\pi MB}(D+\log D)^2+O_H(D).
$$
The exact proper-time RH law requires infinite mean coordinate time elapsed on every positive proper duration.

## Local synchronization of the proper and coordinate clocks

`ARGUED` On the signed native circle, use the same random initial phase and the same positive RH ordinate $\Gamma$ for both clock readings. The law of $\Gamma$ has mass $a_\gamma/M$ per positive ordinate occurrence, where $a_\gamma=2/(\gamma^2+1/4)$ and $M=K(0)$. Let $B=c/\rho_0$ and $\Omega=\Gamma/\sqrt{1+(\Gamma/B)^2}$ as in the ultrastatic proper-time model. The expected cross-clock overlap is
$$
S(\tau,t)=\mathbb E\cos(\Gamma\tau-\Omega t).
$$
Write $m_2=\mathbb E\Omega^2>0$ and $L=\log(1/\tau)$. For any fixed $r>0$, and all sufficiently small $\tau>0$, there is a unique maximizer $t_*(\tau)$ of $S(\tau,\cdot)$ on $[-r,r]$. It is positive and interior, with
$$
t_*(\tau)=\frac{B}{2\pi M m_2}\,\tau L^2+O(\tau L).
$$
The improvement over reading at $t=0$ and the remaining loss are
$$
\begin{aligned}
S(\tau,t_*)-S(\tau,0)
&=\frac{B^2}{8\pi^2 M^2m_2}\,\tau^2 L^4+O(\tau^2 L^3),\\
1-S(\tau,t_*)
&=\frac{U(\tau)}{M}
-\frac{B^2}{8\pi^2 M^2m_2}\,\tau^2 L^4+O(\tau^2 L^3)
\sim\frac{\tau L}{2M},
\end{aligned}
$$
where $U=M-K$. The positive optimizer is also the unique maximizer on $[0,r]$.

### The initial coordinate derivative

Since $0<\Omega<B$, all coordinate-time derivatives can be taken under the expectation. In particular
$$
A(\tau)=\partial_t S(\tau,0)=\mathbb E[\Omega\sin(\Gamma\tau)].
$$
Set $X=1/\tau$. The positive-ordinate count with multiplicity gives $N_+(X)=O(X\log X)$. The weighted partial summation estimates for the native circle are
$$
\mathbb P(\Gamma>X)=O(\log X/X),\qquad
\mathbb E[\Gamma\,\mathbf1_{\Gamma\le X}]
=\frac{\log^2 X}{2\pi M}+O(\log X).
$$
For the truncated third moment, $\gamma^3a_\gamma\le2\gamma$ gives $\mathbb E[\Gamma^3\mathbf1_{\Gamma\le X}]=O(X^2\log X)$. Thus omitting $\Gamma>X$ costs $O(\tau L)$ in $A(\tau)$, and replacing $\sin(\Gamma\tau)$ by $\Gamma\tau$ on $\Gamma\le X$ costs $O(\tau^3 X^2\log X)=O(\tau L)$. Since $B-\Omega=O_B(\Gamma^{-2})$ at infinity, the function $\Gamma(B-\Omega)$ is bounded and replacing $\Omega$ by $B$ in the truncated first moment costs $O(\tau)$. Combining these estimates gives
$$
A(\tau)=\frac{B}{2\pi M}\tau L^2+O(\tau L)>0
$$
for sufficiently small $\tau>0$.

### Uniform coordinate curvature and optimal overlap

Put $D(\tau,t)=-\partial_t^2 S(\tau,t)=\mathbb E[\Omega^2\cos(\Gamma\tau-\Omega t)]$. For real $a,b$ the circle chord triangle inequality gives
$$
1-\cos(a-b)\le 2(1-\cos a)+2(1-\cos b).
$$
Since $\mathbb E[1-\cos(\Gamma\tau)]=U(\tau)/M$ and $\Omega^4\le B^2\Omega^2$, we obtain the uniform bound
$$
0\le m_2-D(\tau,t)\le 2B^2U(\tau)/M+B^2m_2t^2.
$$
On any fixed $[-r_0,r_0]$ with $0<r_0\le1/(2B)$, the curvature satisfies $m_2/2\le D(\tau,t)\le m_2$ for sufficiently small $\tau$. The first derivative decreases strictly across this interval. It is positive at zero, and
$$
\partial_t S(\tau,r_0)=A(\tau)-\int_0^{r_0}D(\tau,u)\,du<0
$$
for sufficiently small $\tau$. There is therefore exactly one critical point in this interval and it is the maximizer. The identity $A(\tau)=\int_0^{t_*}D(\tau,u)\,du$ first gives $A(\tau)/m_2\le t_*\le 2A(\tau)/m_2$. On that range, $U(\tau)/M=O(\tau L)$ and $t_*^2=O(\tau^2L^4)=o(\tau L)$, so $D(\tau,u)=m_2+O(\tau L)$ uniformly for $0\le u\le t_*$. Consequently
$$
t_*=\frac{A(\tau)}{m_2}\bigl(1+O(\tau L)\bigr),\qquad
S(\tau,t_*)-S(\tau,0)
=\int_0^{t_*}uD(\tau,u)\,du
=\frac{A(\tau)^2}{2m_2}\bigl(1+O(\tau L)\bigr).
$$
Substitution of the first derivative asymptotic proves the formulas. The identity $S(\tau,0)=K(\tau)/M$ gives the remaining loss. More explicitly, the pinned cusp with linear coefficient $c_0$ gives
$$
1-S(\tau,t_*)=\frac{\tau L}{2M}-\frac{c_0\tau}{M}
-\frac{B^2}{8\pi^2 M^2m_2}\tau^2L^4+O(\tau^2L^3).
$$

To see uniqueness on any fixed $[-r,r]$, take $r_0=\min(r,1/(2B))$. For each fixed $t\ne0$, $S(0,t)<1$. Equality would require all distinct compressed ordinates to lie in $(2\pi/t)\mathbb Z$, even though they form an infinite bounded set. Thus $S(0,t)$ stays uniformly below one on the compact set $r_0\le |t|\le r$. Also $\sup_t|S(\tau,t)-S(0,t)|\le(\mathbb E|e^{i\Gamma\tau}-1|^2)^{1/2}=\sqrt{2U(\tau)/M}$. Since $S(\tau,0)\to1$, any maximizer on $[-r,r]$ lies in the interval of strict concavity for sufficiently small $\tau$.

### Lower-order synchronization coefficients

`ARGUED` Use $A(\tau)=\partial_t S(\tau,0)$, $m_2=\mathbb E\Omega^2$, $L=\log(1/\tau)$, and $d=\log(2\pi)$. The positive-ordinate count $N_+$ includes analytic multiplicities. The cumulative Riemann–von Mangoldt bound gives
$$
N_+(u)=\frac{u}{2\pi}(\log u-d-1)+O(\log^2 u).
$$
Put $n(u)=(\log u-d)/(2\pi)$ and $g_B(u)=2u\Omega(u)/(u^2+1/4)$, where $\Omega(u)=u/\sqrt{1+(u/B)^2}$. The finite part
$$
C_B=\lim_{T\to\infty}\left[
\sum_{0<\gamma\le T}g_B(\gamma)-\frac{B}{2\pi}(\log T)^2
+\frac{Bd}{\pi}\log T\right]
$$
exists with error $O_B(\log^2 T/T)$. Indeed $g_B(u)=2B/u+O_B(u^{-3})$ and $g'_B(u)=O_B(u^{-2})$. For $u\ge1$, the count residual $E(u)=N_+(u)-u(\log u-d-1)/(2\pi)$ is $O(\log^2(2u))$. Integration by parts on $(T,R]$ shows that the tail of $\int g_B\,dE$ is bounded by $|g_B(T)E(T)|+\int_T^\infty |g'_B(u)E(u)|\,du=O_B(\log^2 T/T)$. The other residual $(g_B(u)-2B/u)n(u)$ is absolutely integrable at infinity. The reference primitive is the integral of $(2B/u)n(u)$ from $1$ to $T$, and all occurrences at or below $1$ contribute directly to $C_B$.

Let $F_B(u)$ be the cumulative residual after subtracting $(2B/u)n(u)\,du$ on $[1,\infty)$ from the measure with atom weights $g_B(\gamma)$. Thus $F_B(0)=0$ and $F_B(u)-C_B=O_B(\log^2(2u)/u)$ for $u\ge1$. For $k(v)=\sin v/v$, with $k(0)=1$, integration by parts gives
$$
\int_0^\infty k(\tau u)\,dF_B(u)
=C_B-\int_0^\infty (F_B(u)-C_B)\tau k'(\tau u)\,du
=C_B+O_B(\tau L^2).
$$
The upper boundary vanishes since $F_B$ is bounded and $k$ decays. Using $|k'(v)|=O(v)$ for $v\le1$ and $|k'(v)|\le2/v$ for $v\ge1$, the three ranges $[0,1]$, $[1,1/\tau]$, and $[1/\tau,\infty)$ contribute respectively $O_B(\tau^2)$, $O_B(\tau L^2)$, and $O_B(\tau L^2)$ to the absolutely convergent derivative integral.

The reference term in $MA(\tau)/\tau$ is
$$
\frac B\pi\int_\tau^\infty \frac{\sin x}{x^2}(\log x+L-d)\,dx .
$$
For $0<s<1$, integration by parts and the Laplace-regularized cosine integral give
$$
\int_0^\infty x^{s-2}\sin x\,dx=\frac{\Gamma(s)\cos(\pi s/2)}{1-s}.
$$
Subtracting $1/s$ corresponds to subtracting $\mathbf 1_{(0,1)}(x)/x$ from $\sin x/x^2$ before Mellin weighting. This yields a function analytic near $s=0$. Its constant and linear coefficients are
$$
c_1=1-\gamma_E,\qquad c_2=1-\gamma_E+\frac{\gamma_E^2}{2}-\frac{\pi^2}{24}.
$$
Hence the integrals of $\sin x/x^2$ and $(\sin x/x^2)\log x$ over $[\tau,\infty)$ are $L+c_1+O(\tau^2)$ and $-L^2/2+c_2+O(\tau^2L)$, respectively. Putting
$$
P_B(L)=\frac{L^2}{2}+(c_1-d)L+c_2-dc_1+\frac{\pi C_B}{B}
$$
gives
$$
A(\tau)=\frac{B\tau}{\pi M}P_B(L)+O_B(\tau^2L^2).
$$

Along the interval $0\le t\le t_*(\tau)=O_B(\tau L^2)$, the uniform curvature estimate gives $-\partial_t^2 S(\tau,t)=m_2+O_B(\tau L)$. The stationarity and gain integrals at the unique local maximizer therefore yield
$$
\begin{aligned}
t_*(\tau)&=\frac{B\tau}{\pi M m_2}P_B(L)+O_B(\tau^2 L^3),\\
S(\tau,t_*)-S(\tau,0)
&=\frac{B^2\tau^2}{2\pi^2 M^2m_2}P_B(L)^2+O_B(\tau^3 L^5).
\end{aligned}
$$
In particular the squared polynomial gives all five logarithmic coefficients of the gain at order $\tau^2$. Subtracting that gain from the exact loss $U(\tau)/M$ gives the optimized loss, which still has leading term $\tau L/(2M)$.

## Recovering synchronization coefficients from the complete prime kernel

`ARGUED` Let $K$ be the corrected arithmetic kernel, $M=K(0)$, and $a_\gamma=2/(\gamma^2+1/4)$ for each positive zero ordinate occurrence. Use the repository's frozen [Riemann hypothesis](https://github.com/the-omega-institute/trureturing/blob/f502f1537f064bbb9b04ea7f9192ac11ed073b7e/D5/S3/Zeros/GRH.lean#L18) to put the zero phases on the real axis. The [integrated explicit formula](https://github.com/the-omega-institute/trureturing/blob/f502f1537f064bbb9b04ea7f9192ac11ed073b7e/D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.lean#L280) then gives $K(t)=\sum_{\gamma>0}a_\gamma\cos(\gamma t)$ after pairing conjugates. The series includes analytic multiplicities and $\sum a_\gamma=M$. The arithmetic expression for $K$ retains all Mangoldt ramps and the trivial-zero correction.

For $b>0$ define
$$
H(b)=b\int_0^\infty e^{-bt}(M-K(t))\,dt
=\sum_{\gamma>0}\frac{a_\gamma\gamma^2}{\gamma^2+b^2},
\qquad H(0)=M.
$$
The interchange follows from $0\le 1-\cos(\gamma t)\le 2$ and the finite mass. With $B=c/\rho_0$ and $\Omega=\Gamma/\sqrt{1+(\Gamma/B)^2}$, the coordinate curvature in the local synchronization theorem is exactly
$$
m_2(B)=\mathbb{E}\Omega^2=\frac{B^2H(B)}{M}.
$$
For a second evaluation, put $R(b)=b^{-1}(\xi'/\xi)(1/2+b)$. The [positive square resolvent](https://github.com/the-omega-institute/trureturing/blob/f502f1537f064bbb9b04ea7f9192ac11ed073b7e/D5/S3/Zeros/Resolvent/XiSquareExteriorRemainder.lean#L353), evaluated at $w=-ib$ and composed with $\xi(1/2+iw)$, gives $R(b)=\sum_{\gamma>0}2/(\gamma^2+b^2)$. Partial fractions give
$$
H(b)=\frac{b^2R(b)-M/4}{b^2-1/4}\quad (b\ne 1/2),\qquad
H(1/2)=M+\tfrac14R'(1/2).
$$
The value at $1/2$ follows by continuity and $R(1/2)=M$. For $b>1/2$, evaluation of $\xi'/\xi$ on $s=1/2+b$ uses the absolutely convergent series $\zeta'/\zeta(s)=-\sum_{n\ge2}\Lambda(n)n^{-s}$ together with the logarithmic derivative of the completion factors. The arithmetic-kernel integral defines the same $H$ on the entire positive half-line.

### The finite synchronization constant

Write $d=\log(2\pi)$ and keep the sharp ordinate cutoff in
$$
C_B=\lim_{T\to\infty}\left[\sum_{0<\gamma\le T}
a_\gamma\gamma\Omega(\gamma)-\frac{B}{2\pi}\log^2 T+
\frac{Bd}{\pi}\log T\right].
$$
It has the following absolutely convergent arithmetic expression:
$$
\frac{C_B}{B}=\frac{2}{\pi}\left[
\int_0^1 H(\sqrt{B^2+u^2})\,du+
\int_1^\infty\left(H(\sqrt{B^2+u^2})-\frac{\log u-d}{2u}\right)du
\right]-\frac{\pi}{8}.
$$
The frozen [quadratic cusp bound](https://github.com/the-omega-institute/trureturing/blob/f502f1537f064bbb9b04ea7f9192ac11ed073b7e/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelCusp.lean#L337) gives
$$
M-K(t)=\tfrac12t\log(1/t)-\tfrac12(\gamma_E-1+d)t+O(t^2).
$$
In the Laplace integral, the change $x=bt$ and $\int_0^\infty xe^{-x}\log x\,dx=1-\gamma_E$ give $H(b)=(\log b-d)/(2b)+O(b^{-2})$. The error follows by integrating the explicit $O(t^2)$ remainder on $0<t\le 1/2$ and using $|K(t)|\le M$ beyond that interval. Therefore the second integrand is $O_B(u^{-2})$ at infinity.

To check the cutoff adjustment, set $s_\gamma=\sqrt{\gamma^2+B^2}$ and $W_B(x)=\sum_{s_\gamma\le x}a_\gamma\gamma^2/s_\gamma$. Partial summation with the multiplicity-preserving count $N_+(T)=T(\log T-d-1)/(2\pi)+O(\log^2(2T))$ gives
$$
W_B(x)=\frac{\log^2 x}{2\pi}-\frac{d\log x}{\pi}
+\frac{C_B}{B}+O_B(\log^2(2x)/x).
$$
Indeed, $a_\gamma\gamma^2/s_\gamma=2/\gamma+O_B(\gamma^{-3})$, with derivative $O_B(\gamma^{-2})$ as a function of the ordinate. The boundary term and the tail integral against the counting residual are both $O_B(\log^2(2x)/x)$. Changing the ordinate cutoff from $x$ to $\sqrt{x^2-B^2}$ changes the main terms by $O_B(x^{-2}\log x)$.

Tonelli's theorem gives
$$
\frac2\pi\int_0^T H(\sqrt{B^2+u^2})\,du
=\sum_\gamma\frac{a_\gamma\gamma^2}{s_\gamma}\frac2\pi\arctan(T/s_\gamma)
=\frac2\pi\int_0^\infty\frac{W_B(Tv)}{1+v^2}\,dv.
$$
Under this probability density, $\log v$ has mean zero and variance $\pi^2/4$, from $\mathbb{E}v^z=\sec(\pi z/2)$ for $|z|<1$. Integrating the quadratic therefore adds $\pi/8$ to $C_B/B$. For $Tv\ge1$, the integrated residual is $O_B(\log^3 T/T)$ by splitting at $v=1$ and integrating $\log^2(2Tv)/(Tv)$. For $Tv<1$, $W_B$ is bounded and the residual contributes $O_B(T^{-1}\int_0^1(1+|\log x|^2)dx)$. Removing the cutoff polynomial and the extra $\pi/8$ gives the stated formula.

For large $B$, these transforms give
$$
m_2(B)=\frac{B}{2M}(\log B-d)+\frac{7-M}{4M}+o(1),\qquad
\frac{C_B}{B}=-\frac{\log^2(B/2)}{2\pi}+
\frac{d}{\pi}\log(B/2)-\frac{\pi}{12}+\frac{7-M}{4B}+o(B^{-1}).
$$
The frozen [quadratic cusp limit](https://github.com/the-omega-institute/trureturing/blob/f502f1537f064bbb9b04ea7f9192ac11ed073b7e/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelCusp.lean#L183) gives coefficient $(M-7)/8$ in $K(t)$ at order $t^2$. Laplace scaling refines the expansion to $H(b)=(\log b-d)/(2b)+(7-M)/(4b^2)+o(b^{-2})$. Integrating the second term at $b=\sqrt{B^2+u^2}$ with factor $2/\pi$ gives $(7-M)/(4B)$. The remainder integrates to $o(B^{-1})$ because $b\ge B$. For the leading term substitute $u=B\sinh v$. For $r=\operatorname{arsinh}(T/B)$, the remaining primitive divided by $\pi$ is
$$
\frac{1}{\pi}\left[\frac{r^2}{2}+(\log(B/2)-d)r+
\int_0^r\log(1+e^{-2v})\,dv\right].
$$
The last integral tends to $\pi^2/24$ by an absolutely integrable exponential series. Insert $r=\log T-\log(B/2)+o(1/\log T)$, remove the cutoff terms and subtract $\pi/8$.

### Stability of the arithmetic readout

For two corrected cosine kernels of the same mass $M$, a uniform difference at most $\epsilon$ changes $m_2(B)$ by at most $B^2\epsilon/M$. If the kernels have the same cusp terms and their difference also satisfies $|K_1(t)-K_2(t)|\le L t^2$ on the positive half-line, the integral formula gives
$$
|C_{B,1}/B-C_{B,2}/B|
\le\frac2\pi\int_0^\infty\min\!\left(\epsilon,\frac{2L}{B^2+u^2}\right)du
\le\frac4\pi\sqrt{2L\epsilon}.
$$
The same conclusion applies when each finite part is defined by the same sharp-cutoff subtraction and the reference-cutoff comparison above holds. Uniform kernel error by itself gives no such control on this spectral class. Move a mass $\delta$ from one fixed positive ordinate $\gamma_0$ to a new frequency $G$. The cosine kernel changes by at most $2\delta$ and both leading cusp terms are preserved, since the perturbation is analytic and vanishes to order two at zero. The finite part $C_B/B$ changes by
$$
\delta\left(\frac{G^2}{\sqrt{G^2+B^2}}-\frac{\gamma_0^2}{\sqrt{\gamma_0^2+B^2}}\right),
$$
which grows without bound as $G\to\infty$ with $\delta$ fixed. This example varies the positive spectral law while preserving the reference cusp and mass. For fixed $B,L>0$, take $\delta=\epsilon/2$ and $G=\sqrt{2L/\delta-\gamma_0^2}$ as $\epsilon$ decreases to zero. The inequality $|1-\cos x|\le x^2/2$ then yields the quadratic bound $Lt^2$, and the change in $C_B/B$ is asymptotic to $\sqrt{L\epsilon}$. Thus the square-root rate is sharp in its exponent even for perturbations of the actual kernel within the positive spectral class.

## Recovering prime powers from the synchronization coefficients

`ARGUED` The dependence on the speed parameter $B$ distinguishes every signed arithmetic term in the clock calculation. Keep the total mass $M$ fixed at $K(0)$ and let $K_{\rm bg}$ be the explicitly known part of the corrected kernel obtained by subtracting all Mangoldt ramps. The complete ramp formula gives, for $t\ge0$,
$$
K(t)=K_{\rm bg}(t)+\sum_{n\ge2}K_n(t),\qquad
K_n(t)=\Lambda(n)\left(\frac{e^{t/2}}n-e^{-t/2}\right)\mathbf1_{t\ge\log n}.
$$
[complete ramp formula](https://github.com/the-omega-institute/trureturing/blob/f502f1537f064bbb9b04ea7f9192ac11ed073b7e/D5/S3/Weil/Mertens/IntegratedExplicit/CompleteMangoldtLaplace.lean#L81)

The background retains the elementary and trivial-zero terms and has the same expansion at zero as $K$. For $b>1/2$ the contribution of a nonzero ramp to $H(b)=b\int_0^\infty e^{-bt}(M-K(t))dt$ is
$$
-F_n(b),\qquad F_n(b)=\frac{b\,\Lambda(n)n^{-b-1/2}}{b^2-1/4}.
$$
To integrate the ramp, evaluate the exponentials from $\log n$ to infinity. Their integrals differ by $n^{-b-1/2}((b-1/2)^{-1}-(b+1/2)^{-1})$ before multiplication by $b\Lambda(n)$. The separated ramp integral diverges when $b\le1/2$. For $b>1/2$, Tonelli applies to the positive terms and $\Lambda(n)\le\log n$ gives convergence. The contribution to $m_2(B)$ is $-B^2F_n(B)/M$.

Let $J_B=C_B/B$ and define $J_{\rm bg}(B)$ by the same convergent formula with $K_{\rm bg}$. For $B>1/2$ the positive difference $P(B)=J_{\rm bg}(B)-J_B$ is
$$
P(B)=\sum_{n\ge2}P_n(B),\qquad
P_n(B)=\frac{2\Lambda(n)}{\pi\sqrt n}
 \int_0^\infty\frac{B^2\cosh^2 v}{B^2\cosh^2 v-1/4}\,
              e^{-B\log(n)\cosh v}\,dv .
$$
Indeed $P=(2/\pi)\int_0^\infty \sum_n F_n(\sqrt{B^2+u^2})du$. Substitute $u=B\sinh v$. The positive integrals converge collectively. For $a>0$ use $\cosh v\ge1+v^2/2$ to bound the integral of $e^{-a\cosh v}$ by $e^{-a}\sqrt{\pi/(2a)}$. The rational factor stays between $1$ and $(1-1/(4B^2))^{-1}$. The resulting series is bounded by a constant depending on $B$ times $\sum_{n\ge2}n^{-B-1/2}\sqrt{\log n}$. The full corrected kernel still defines $J_B$ for all $B>0$.

### Exact inversion and first omitted prime power

Write $F=\sum_n F_n$. Changing variables to $y=B^2+u^2$ gives
$$
P(\sqrt{x})=\frac1\pi\int_x^\infty\frac{F(\sqrt{y})}{\sqrt{y-x}}\,dy,\qquad x>1/4.
$$
Apply the same half-order integral once more. Tonelli and $\int_x^y((y-v)(v-x))^{-1/2}\,dv=\pi$ give
$$
\int_x^\infty\frac{P(\sqrt v)}{\sqrt{v-x}}\,dv=\int_x^\infty F(\sqrt{y})\,dy.
$$
Taking the negative derivative in $x$ recovers $F(\sqrt{x})$, since $F$ is continuous by uniform convergence on compact subintervals of $b>1/2$. This recovers the absolutely convergent Dirichlet series $\sum_n\Lambda(n)n^{-s}$ for every real $s>1$. The first index of a nonzero coefficient is determined by the exponential decay rate at infinity, and multiplication by its exponential factor gives the coefficient. Subtract that exact term and repeat to recover the full sequence of weights.

The synchronization curve also displays this ordering before inversion. For fixed $n$ with $\Lambda(n)>0$, substitute $v=w/\sqrt{B\log n}$ in $P_n(B)$. The rational factor tends uniformly to one and the Gaussian argument for $\mathcal K_0$ gives
$$
P_n(B)\sim \sqrt{\frac{2}{\pi B}}\frac{\Lambda(n)}{\sqrt{n\log n}}\,n^{-B}.
$$
Suppose the exact responses of all prime powers smaller than $q$ have been subtracted and $q$ is the first remaining power. If $r>q$ is the next power, the relative contribution from $n\ge r$ is $O((q/r)^B)$. To see this, fix $B_0>1/2$ and majorize the tail for $B\ge\max(B_0,1)$ by a constant times
$$
B^{-1/2}r^{-(B-B_0)}
       \sum_{n\ge r}\frac{\Lambda(n)n^{-B_0-1/2}}{\sqrt{\log n}}.
$$
The leading coefficient and the decay rate can therefore be read off from the residual $P_{\ge q}$:
$$
-\lim_{B\to\infty}\frac{\log P_{\ge q}(B)}B=\log q,\qquad
\lim_{B\to\infty}\sqrt{\frac{\pi B}2}\,q^BP_{\ge q}(B)
 =\frac{\Lambda(q)}{\sqrt{q\log q}}.
$$
This recovers the prime-power signature of the complete kernel from exact data across speed parameters. Each subtraction uses the full response of the earlier term.

## Prime response from a bounded range of speeds

`ARGUED` Subtract the known clock background and any exactly known coefficients at indices less than $q\ge2$. Write $0\le a_n\le\log n$ for the remaining coefficients and put
$$
g(x)=\frac{\sqrt x}{x-1/4},\qquad f(x)=g(x)\sum_{n\ge q}a_n n^{-\sqrt x-1/2},\qquad
p(x)=P_{\ge q}(\sqrt x)=\frac1\pi\int_x^\infty\frac{f(y)}{\sqrt{y-x}}\,dy.
$$
The complete Mangoldt ramp specializes this model to $a_n=\Lambda(n)$. Suppose the remaining measured curve $\widetilde p(B^2)$ is measurable on $[b_0,L]$, with $1/2<b_0<L$ and pointwise error at most $\epsilon$. This error includes any uncertainty in subtracting the background.

Set $V=L^2$. For $b_0^2\le x-h<x+h<V$, define
$$
A_V(u)=\int_u^V\frac{\widetilde p(v)}{\sqrt{v-u}}\,dv,\qquad
\widehat f(x)=\frac{A_V(x-h)-A_V(x+h)}{2h}.
$$
Let $M_2$ be the second derivative at $x-h$ of the envelope obtained from $f$ by setting $a_n=\log n$. Write $U=\widetilde p(V)+\epsilon$, $d=V-x-h$, and $\ell=\log q$. Then
$$
\widehat f-E_{\mathrm{noise}}-E_{\mathrm{cut}}-M_2h^2/6
\ \le\ f(x)\ \le\ \widehat f+E_{\mathrm{noise}},
$$
where
$$
E_{\mathrm{noise}}
=\frac{\epsilon}{h}\bigl(2\sqrt{2h}+\sqrt{V-x-h}-\sqrt{V-x+h}\bigr)
\le 2\sqrt{2}\,\epsilon h^{-1/2},
\qquad
E_{\mathrm{cut}}
=U\min\left\{d^{-1/2},\frac{L/\ell+1/\ell^2}{d^{3/2}}\right\}.
$$

The full second Abel integral is $\int_u^\infty f(y)\,dy$. Its symmetric difference is the average of $f$ on $[x-h,x+h]$. To bound the averaging error, expand $g(y)=\sum_{k\ge0}4^{-k}y^{-k-1/2}$. Each summand and each $n^{-\sqrt y}$ has nonincreasing magnitude for its zeroth, first, and second derivatives, with signs $+,-,+$. The product rule therefore gives $0\le f''(y)\le M_2$ on the averaging interval. All series and their first two derivatives converge uniformly on compact subsets of $y>1/4$, by comparison with $n^{-\sigma-1/2}$ times a fixed power of $\log n$ for some $\sigma>1/2$. Convexity and Taylor's formula place the average between $f(x)$ and $f(x)+M_2h^2/6$.

The omitted Abel integral $T(u)=\int_V^\infty p(v)(v-u)^{-1/2}\,dv$ increases with $u$. Omitting it increases the estimate by $(T(x+h)-T(x-h))/(2h)$, which is at most $\tfrac12\int_V^\infty p(v)(v-x-h)^{-3/2}\,dv$. In the positive hyperbolic-cosine representation of the clock response, the rational factor $B^2\cosh^2 w/(B^2\cosh^2 w-1/4)$ decreases with $B$. The exponential at index $n\ge q$ decreases by a ratio at most $\exp(-(B-L)\log q)$ for $B\ge L$. Thus $p(v)\le U\exp(-\ell(\sqrt v-L))$ for $v\ge V$. Bounding the exponential by one yields the first cutoff bound. Bounding the denominator by $d^{-3/2}$ and substituting $v=B^2$ yields the second. The noise kernel is positive on $[x-h,x+h)$ and negative on $(x+h,V]$. Its exact $L^1$ norm gives $E_{\mathrm{noise}}$, and noise with opposite signs on those two intervals attains it. For a fixed interior $x$, choosing $h$ proportional to $\epsilon^{2/5}$ gives a combined noise and averaging error $O(\epsilon^{4/5})$ as $\epsilon$ decreases. The cutoff error is accounted for by $E_{\mathrm{cut}}$.

Finite samples at squared speeds $v_0=b_0^2<\cdots<v_m=V$ also suffice to compute a bound. If the readings are $y_i$ with error at most $\epsilon$, monotonicity gives $y_{i+1}-\epsilon\le p(v)\le y_i+\epsilon$ on $[v_i,v_{i+1}]$. Use the constant $(y_i+y_{i+1})/2$ on each interval and its error bound $\epsilon+(y_i-y_{i+1})/2$ in the noise integral. The interval weights are integrals of the difference of two inverse square roots and can be evaluated exactly by splitting at $x-h$ and $x+h$. The endpoint bound remains $U=y_m+\epsilon$.

To bound an individual coefficient, put $b=\sqrt x$ and $W=q^{b+1/2}f(x)/g(x)$. Scale the two bounds on $f$ by the same positive factor to obtain $W^-\le W\le W^+$. If all remaining indices above $q$ are at least $r>q$, then
$$
\max\left(0,W^--\sum_{n\ge r}(\log n)(q/n)^{b+1/2}\right)
\ \le\ a_q\ \le\ \min(\log q,W^+).
$$
The sum is bounded by its first term plus its integral from $r$ to infinity, since $(\log t)t^{-b-1/2}$ decreases for $t\ge3$. A second interior speed also bounds the tail. If $b_1<b_2$ give intervals $[W_i^-,W_i^+]$ and $\rho=(q/r)^{b_2-b_1}$, then
$$
a_q\ge\frac{W_2^- -\rho W_1^+}{1-\rho},\qquad a_q\le W_2^+.
$$
Indeed, termwise comparison gives $0\le W_2-a_q\le\rho(W_1-a_q)$.

Exact continuous data on any open speed interval identify the sequence in this coefficient class. The hyperbolic-cosine integral is holomorphic in $\operatorname{Re}B>1/2$. On compact subsets with $\operatorname{Re}B\ge\sigma>1/2$, the rational factor has magnitude at most $(1-1/(4\sigma^2))^{-1}$, and the Gaussian majorant from the clock inversion at real speed $\sigma$ bounds the series of integrals. The identity theorem gives the curve on the whole real half-line $B>1/2$. Full Abel inversion and Dirichlet coefficient uniqueness then give the sequence.

### A coefficient bound at fixed maximum speed

Suppose two sequences in the coefficient class agree below $q$, each fits the same data to within $\epsilon$ on $[b_0,L]$, and their difference above $q$ is supported at indices at least $r>q$. One may always take $r=q+1$. Fix $1/2<\sigma<b_0$ and define
$$
M=\sqrt{\frac{2}{\pi\sigma}}\frac{q^\sigma}{1-1/(4\sigma^2)}
         \sum_{n\ge q}\sqrt{\log n}\,n^{-\sigma-1/2},
\quad
\tau=\log\frac{M}{2q^L\epsilon},
\quad
c=\frac{2(b_0-\sigma)}{1+\log\!\big(4(L-\sigma)/(L-b_0)\big)} .
$$
For $0<2q^L\epsilon<M$, every real $B>L$ with $B\log q\ge1$ gives
$$
|a_q-a'_q|
\le \frac{\pi e\sqrt{q\log q}}{2}\,M\sqrt B
      \left(\exp\!\left(-\frac{c\tau}{B+L-2\sigma}\right)
                        +(q/r)^{B-\sigma}\right).
$$
Let $\eta=\log(r/q)$ and choose $B=\sqrt{c\tau/\eta}$ for sufficiently large $\tau$. Since $B^2/(B+L-2\sigma)\ge B-(L-2\sigma)$, the diameter of the feasible coefficient set is $O(\tau^{1/4}\exp(-\sqrt{c\eta\tau}))$ for fixed speed interval and $q,r,\sigma$.

To prove the estimate, write $R(z)=e^{z\log q}(P_{\ge q}(z)-P'_{\ge q}(z))$. The Gaussian bound gives $|R|\le M$ on the closed half-plane $\operatorname{Re}z\ge\sigma$. Indeed, for $n\ge q$ the factor $(q/n)^{\operatorname{Re}z}$ is bounded above by $(q/n)^\sigma$. On the measured interval, $|R|\le 2q^L\epsilon$. In the open half-plane slit along $[b_0,L]$, use the harmonic function
$$
w(z)=\frac1D\int_{b_0}^L\log\left|\frac{z+t-2\sigma}{z-t}\right|\,dt,
\qquad
D=(L-b_0)\left(1+\log\frac{4(L-\sigma)}{L-b_0}\right).
$$
It vanishes on the vertical boundary and tends uniformly to zero at infinity. On the slit, its continuous boundary values are at most one. For this, use $|z+t-2\sigma|\le2(L-\sigma)$ there and maximize the integral of $-\log|z-t|$ at the midpoint. The maximum principle for $\log(|R|/M)+\tau w$ gives $|R(z)|\le M e^{-\tau w(z)}$. On the real axis at $B>L$, the integrand is $\log(1+2(t-\sigma)/(B-t))\ge 2(b_0-\sigma)/(B+L-2\sigma)$. Hence $w(B)\ge c/(B+L-2\sigma)$.

At real $B$, the part of $R$ at indices $n\ge r$ has absolute value at most $M(q/r)^{B-\sigma}$ by the same Gaussian majorant. The unit-weight response at $q$ obeys $q^B\kappa_q(B)\ge 2e^{-1}/(\pi\sqrt{qB\log q})$. In its hyperbolic-cosine integral, restrict to $0\le v\le(B\log q)^{-1/2}\le1$, use $\cosh v\le1+v^2$, and bound the rational factor below by one. Dividing the bound for $R$ and its tail by this lower bound gives the result.

### Simultaneous bounds for an initial block of coefficients

Two responses in the class that fit the same data on $[b_0,L]$ can also be compared through any fixed index $N\ge2$ with no common prefix assumed. Take $q=2$ in $M$ and $\tau$ above. At $B+j$, for $0\le j\le N-2$, split their difference as
$$
P(B+j)-P'(B+j)
=\sum_{n=2}^{N}\frac{\kappa_n(B+j)}{\kappa_n(B)}\,\kappa_n(B)(a_n-a'_n)
 +\sum_{n>N}\kappa_n(B+j)(a_n-a'_n).
$$
For each $n$ in the finite block, the large-$B$ asymptotic from the clock inversion gives $\kappa_n(B+j)/\kappa_n(B)\to n^{-j}$. The limiting matrix is Vandermonde on the distinct numbers $1/2,\ldots,1/N$. Its inverse and the inverses for sufficiently large $B$ are bounded in the maximum row-sum norm.

The continuation bound with $q=2$ controls the left-hand side for all these rows by $M2^{-B}\exp(-c\tau/(B+N-2+L-2\sigma))$. The Gaussian bound controls the tail in every row by a constant times $B^{-1/2}(N+1)^{-B}$. Apply the bounded matrix inverse and then use the lower bound on $\kappa_n(B)$. Uniformly for $2\le n\le N$, this gives
$$
|a_n-a'_n|
\le C_N\left[
  \sqrt B\,(n/2)^B\exp\left(-\frac{c\tau}{B+N-2+L-2\sigma}\right)
  +(n/(N+1))^B\right],
$$
with $C_N$ depending on the fixed speeds and $\sigma$. For large $\tau$, take $B=\sqrt{c\tau/\log((N+1)/2)}$. The diameter in the maximum norm of the feasible initial block is
$$
O\left(\tau^{1/4}\exp\left[
-\log((N+1)/N)\sqrt{\frac{c\tau}{\log((N+1)/2)}}
\right]\right).
$$
This estimate compares sequences compatible with the measured interval. The values at $B+j$ enter only through analytic continuation.

### Exact ambiguity at finitely many speeds

In the positive coefficient class, any finite list of distinct speeds $B_i>1/2$ admits responses that exactly match the Mangoldt response at every listed speed while changing $a_q$ at any specified index $q$. The changes can be supported on $q$ and finitely many larger indices and can be arbitrarily small.

Write $\kappa_n(B)$ for the response with unit weight at $n$. At each fixed $B>1/2$,
$$
\kappa_n(B)\sim \sqrt{\frac{2}{\pi B}}\,
   \frac{(1-1/(4B^2))^{-1}}{\sqrt{\log n}}\,n^{-B-1/2}
\qquad(n\to\infty).
$$
In the hyperbolic-cosine integral take $v=w/\sqrt{B\log n}$. The Gaussian majorant applies and the rational factor tends to $(1-1/(4B^2))^{-1}$. Let $v_n=(\kappa_n(B_i))_i$. For every nonzero real vector $d$, the sign of $d\cdot v_n$ is eventually the sign of the nonzero $d_i$ at the smallest corresponding $B_i$.

At the Mangoldt weights, positive increments at non-prime-powers and negative increments at primes are permitted. Given any nonzero $d$, one of these two sets supplies an index $n>q$ whose permitted signed vector has strictly negative dot product with $d$. Both sets are unbounded. The resulting open subsets of the unit sphere of directions $d$ have a finite subcover. The finitely many signed vectors giving that subcover have zero in the interior of their convex hull, by hyperplane separation. Their positive cone is therefore all of the response space. Fix a permitted sign $s=1$ or $-1$ at $q$. Represent $-s v_q$ by a nonnegative combination of those tail vectors. Multiplying this combination and the change at $q$ by a sufficiently small positive scalar keeps every coefficient in $[0,\log n]$ and gives zero change at all listed speeds. The ambiguity applies to this coefficient class, with the exact Mangoldt sequence as one of the alternatives.

Uniform noise gives a resolution limit over the same positive coefficient class. Consider two sequences differing only by a change $\alpha$ at $q$, where $0<\alpha\le\log q$. Their maximum separation on $[b_0,L]$ is $\alpha\kappa_q(b_0)$, where $\kappa_q$ is the response with unit weight at $q$. The Gaussian bound gives
$$
\alpha\kappa_q(b_0)
\le \alpha\sqrt{\frac{2}{\pi b_0}}(1-1/(4b_0^2))^{-1}\frac{q^{-b_0-1/2}}{\sqrt{\log q}}.
$$
If the right-hand side is at most $2\epsilon$, the midpoint curve is compatible with both coefficient sequences. Every estimator then has worst-case coefficient error at least $\alpha/2$ on this class. In the arithmetic application, the reconstruction intervals apply to the exact Mangoldt coefficients in the RH clock identity.

## How the prime coefficient uncertainty decreases with the number of speeds

`ARGUED` Keep the coefficient class and the interval $[b_0,L]$ of the bounded-speed inversion. For two candidate responses let $R(z)=2^z(P(z)-P'(z))$. Fix $1/2<\sigma<b_0$ and use the preceding bound $|R(z)|\le M$ on $\operatorname{Re}z\ge\sigma$, with $q=2$. For $m$ distinct speeds $B_i$ in the interval set
$$
b_i(z)=\frac{z-B_i}{z+B_i-2\sigma},\qquad
\Xi_m=\sum_{i=1}^m\prod_{j\ne i}|b_j(B_i)|^{-1},\qquad
\gamma=2(b_0-\sigma).
$$
If each candidate fits the same readings to error at most $\epsilon$, put $E=2^{L+1}\epsilon$. For every $B>L$,
$$
|R(B)|\le E\Xi_m+(M+E\Xi_m)
 \exp\!\left(-\frac{\gamma m}{B+L-2\sigma}\right).
$$

Each $b_i$ has magnitude at most one in the half-plane, magnitude one on its boundary, and a simple zero at $B_i$. Interpolate the observed differences by the holomorphic function
$$
I(z)=\sum_i R(B_i)\prod_{j\ne i}\frac{b_j(z)}{b_j(B_i)} .
$$
It agrees with $R$ at the samples, and $|I|\le E\Xi_m$ throughout the half-plane. Divide $R-I$ by $\prod_i b_i$, filling the removable singularities at the samples. The maximum principle bounds the quotient by $M+E\Xi_m$. On the vertical boundary the factors have unit magnitude, and on large circular arcs of the half-plane the finite product tends uniformly to one. For $B>L$ each factor satisfies
$$
0<b_i(B)=1-\frac{2(B_i-\sigma)}{B+B_i-2\sigma}
 \le\exp\!\left(-\frac{\gamma}{B+L-2\sigma}\right).
$$
Multiplying the bounds proves the estimate. One may replace $\gamma$ by $2(m^{-1}\sum_i B_i-\sigma)$ by summing the individual numerators before bounding them. For exact data $E=0$, the estimate holds for every placement of the $m$ distinct speeds.

One explicit placement controls the noise factor. Let $h=(L-b_0)/2$ and use $B_i=(b_0+L)/2+h\cos\theta_i$ with $\theta_i=(2i-1)\pi/(2m)$. The monic polynomial with these roots is $h^m2^{1-m}T_m((z-(b_0+L)/2)/h)$. Its derivative at $B_i$ has absolute value $m(h/2)^{m-1}/\sin\theta_i$. In the products defining $\Xi_m$, each numerator $B_i+B_j-2\sigma$ is at most $2(L-\sigma)$. Consequently $\Xi_m\le A^{m-1}$, where $A=8(L-\sigma)/(L-b_0)$. For $0<E<M$, choose $m=1+\lfloor\log(M/E)/(2\log A)\rfloor$. Then $E\Xi_m\le\sqrt{ME}$ and $E\Xi_m\le M A^{-(m-1)}$.

For any fixed coefficient block $2,\ldots,N$, combine this bound at $B,B+1,\ldots,B+N-2$ with the bounded Vandermonde inverse. Write $\eta=\log((N+1)/2)$, $d=\log((N+1)/N)$, $C=N-2+L-2\sigma$, and $B_*=\sqrt{\gamma m/\eta}$. For large $m$ take $B=B_*-C/2-\log B_* /(4\eta)$. The inequality $B_*^2/(B+C)\ge 2B_*-(B+C)$ gives $\eta B-\gamma m/(B+C)\le-\tfrac12\log B_*$. After dividing the first term by $e^{-dB}$, its factor $\sqrt B\exp(\eta B-\gamma m/(B+C))$ is bounded. The Gaussian tail term is already $O(e^{-dB})$. In the exact case the maximum-norm diameter of the feasible block is therefore
$$
O\!\left(m^{d/(8\eta)}\exp\left[-d\sqrt{\frac{\gamma m}{\eta}}\right]\right).
$$
The same bound holds for the indicated noisy sampling design as $E$ decreases. The additional interpolation term in a coefficient bound is at most a fixed constant times $\sqrt B(N/2)^B M A^{-(m-1)}$, which decays faster than the displayed rate. Thus the exact finite-sample ambiguity can decrease as the number of readings increases, and logarithmically many selected speeds suffice for this bound under bounded noise.

The same balancing sharpens the preceding continuous-data bound. Let $H_0=1+\log(4(L-\sigma)/(L-b_0))$ and $G=(L+b_0-2\sigma)/H_0$. In the integral for the slit barrier, use $\log((B+t-2\sigma)/(B-t))=2\operatorname{artanh}((t-\sigma)/(B-\sigma))\ge 2(t-\sigma)/(B-\sigma)$. This gives $w(B)\ge G/(B-\sigma)$. In the finite-block estimate replace $\gamma m$ by $G\tau$ and $C$ by $N-2-\sigma$. The resulting rate is $O(\tau^{d/(8\eta)}\exp(-d\sqrt{G\tau/\eta}))$ with the same definitions of $d$ and $\eta$.

### A finite ambiguity using only one tail index per reading

For $m$ increasing speeds, the exact ambiguity around the Mangoldt coefficients can be supported on the target index $q$ and $m$ larger indices. Choose a permitted sign $s$ at $q$. For large integer $T$, take $n_i$ in $[T^i,2T^i]$ for $1\le i\le m$. Choose a prime when $-s(-1)^{i-1}$ is negative, and a multiple of six when it is positive. Bertrand's postulate supplies the primes, and every sufficiently large interval contains a multiple of six.

For the matrix with columns $v_{n_i}=(\kappa_{n_i}(B_j))_j$, the large-index asymptotic gives each entry, after positive column scaling, as $T^{-iB_j}$ times a positive factor bounded above and below as $T$ increases. The reverse permutation uniquely minimizes $\sum_j B_j i_j$ over permutations $(i_j)_j$, by the rearrangement inequality. Its determinant term therefore dominates all others. In a Cramer numerator with $v_q$ replacing column $i$, move that column first. It has exponent zero, and the remaining exponents are strictly increasing. The sorted numerator again has the sign of the reverse permutation. Undoing the move gives the sign $(-1)^{i-1}$ for the corresponding coefficient of $v_q$ in this basis. Thus the corrections realizing $-sv_q$ have precisely the chosen permitted signs. Multiply the target change and the corrections by a sufficiently small positive number to stay within the coefficient bounds. The responses agree exactly at the $m$ given speeds.

## Which speed readings determine the zero weights

`ARGUED` Take symmetric positive laws of the same mass $M$ on the actual zero ordinates. Let $\{B_n\}$ be a set of distinct positive speeds with $B_n\to\infty$. Exact readings of the coordinate curvature $m_2(B_n)$ determine the law if and only if $\sum_n B_n^{-1}=\infty$. In the convergent case there are positive reweightings arbitrarily close to the actual law with the same zero support, the same curvature at every measured speed, and the same proper-time kernel on any prescribed finite window. A bounded infinite set of distinct speeds also determines the law.

### Uniqueness

Let $\nu$ be the signed difference of two laws of the same mass, $k(t)=\int\cos(t\gamma)d\nu(\gamma)$, and $h(b)=\int\gamma^2/(\gamma^2+b^2)d\nu(\gamma)$. The curvature difference at $B$ is $B^2h(B)/M$. For real $b>0$, cancellation of the common mass gives
$$
\frac{h(b)}b=-\int_0^\infty e^{-bt}k(t)\,dt .
$$
The right side is holomorphic on $\operatorname{Re}b>0$ and bounded by $\|\nu\|_{\rm TV}/\delta$ on $\operatorname{Re}b>\delta$. Map the latter half-plane to the unit disk by $z=(b-\delta-1)/(b-\delta+1)$. The images of all sufficiently large $B_n$ satisfy $1-|z_n|=2/(B_n-\delta+1)$. When $\sum B_n^{-1}=\infty$, these zeros violate the Blaschke condition for a nonzero bounded holomorphic function. Hence equality at the measured speeds gives $h\equiv0$. Laplace and Fourier uniqueness give $\nu=0$.

A bounded infinite set of speeds has an accumulation point. If it is positive, apply the identity theorem directly. If it is zero, use the lowest positive actual ordinate $\gamma_{\min}>0$. The function $h$ extends across zero on $|b|<\gamma_{\min}$ by the power series for $(1+b^2/\gamma^2)^{-1}$.

### Positive reweightings with the same sparse readings

Suppose $\sum B_n^{-1}<\infty$. From the preceding construction choose a nonzero rapidly decaying signed change $\nu$ on the actual support whose transform $\phi$ vanishes on $[-A-1,A+1]$. Select a frequency $\gamma_*$ at which its weight is nonzero. Choose $N$ so that $\sum_{n>N}4/B_n<\min(1,\pi/(2|\gamma_*|))$. For $n>N$ let $u_n$ be the uniform probability on $[-2/B_n,2/B_n]$. For $m>N$ form
$$
\phi_m=\prod_{j=1}^{m}(1-B_j^{-2}\partial_t^2)
  \left(\phi * (u_{N+1}*u_{N+1})*\cdots*(u_m*u_m)\right).
$$
The convolutions enlarge the support by at most $\sum_{n>N}4/B_n$, so $\phi_m$ vanishes on $[-A,A]$. All derivatives are bounded. Integration by parts on the positive half-line multiplies its Laplace transform by $1-b^2/B_j^2$ for each differential factor, since the function and all its derivatives vanish at zero. The transform is therefore zero at every $B_j$ with $j\le m$.

At frequency $\gamma$ the multiplier of $\nu$ is
$$
\prod_{j=1}^N(1+\gamma^2/B_j^2)
 \prod_{n=N+1}^m(1+\gamma^2/B_n^2)\operatorname{sinc}^2(2\gamma/B_n),
\qquad \operatorname{sinc}(x)=\frac{\sin x}{x}.
$$
Each factor of the second product lies in $[0,1]$. To check this, if $|x|\ge1/\sqrt3$, use $\operatorname{sinc}^2(2x)\le1/(4x^2)$. Otherwise the alternating Taylor estimate gives $0\le\operatorname{sinc}(2x)\le1-(28/45)x^2\le(1+x^2)^{-1/2}$. The last inequality follows from the tangent lower bound for the convex function $(1+y)^{-1/2}$ at $y=0$. The infinite product thus converges at each frequency. At $\gamma_*$ every tail factor is positive by the choice of $N$, and each differs from one by $O_{\gamma_*}(B_n^{-2})$, making its limit positive.

The finite polynomial in the first product preserves summability with all absolute weights because $\nu$ decays rapidly. Dominated convergence yields a nonzero signed limit on the actual support, with convergence in total variation and uniform convergence of the transforms. This limit vanishes on the prescribed window and its Laplace transform vanishes at every $B_n$. Its mass is zero and its weight ratio to the actual law is bounded. Adding an arbitrarily small nonzero multiple keeps all weights strictly positive and preserves the curvature readings.

The construction also preserves any finite list of additional finite-part readings. Choose $N$ with $\sum_{n>N}6/B_n<1$ and replace the widths $2/B_n$ by $c/B_n$ for a common $c\in[2,3]$. Avoid the countable set of $c$ at which a sinc factor vanishes at an actual ordinate. The factor bound still holds by monotonicity of sinc on $[0,\sqrt3]$ and the same large-argument bound. The limiting multiplier is then positive at every actual ordinate. There is an infinite-dimensional space of initial signed changes because the finite-frequency exclusion in the synthesis construction imposes only finitely many linear conditions. A common dilation of the smooth compactly supported convolution can avoid its Fourier zeros at all selected ordinates, leaving that space infinite dimensional. The tail multiplier is injective on this space. Each additional finite-part reading imposes one linear condition, so an admissible nonzero limit survives any finite list.

### Readings of the renormalized coefficient

For laws whose difference satisfies $\int|\gamma|d|\nu|<\infty$, the same uniqueness argument applies to the renormalized readings $C_B/B$ on a bounded infinite speed set or an unbounded set with $\sum B_n^{-1}=\infty$. The difference of the readings is
$$
j(B)=\int\frac{\gamma^2}{\sqrt{\gamma^2+B^2}}d\nu(\gamma).
$$
Use the principal square root on $\operatorname{Re}B>0$. On $\operatorname{Re}B>\delta$, for $|\gamma|\le2|B|$ the absolute integrand is at most $2|B||\gamma|/\delta$, using $|\gamma^2+B^2|=|B+i\gamma||B-i\gamma|$. For $|\gamma|>2|B|$ it is at most $2|\gamma|$. Consequently $j(B)/(1+B)$ is bounded and holomorphic on each shifted half-plane. The positive frequency gap again permits an extension across zero. Apply Blaschke or the identity theorem to obtain $j\equiv0$.

The integral for $z^{-1/2}$ writes $j(B)$ as the Laplace transform in $B^2$ of $q^{-1/2}\int\gamma^2e^{-q\gamma^2}d\nu/\sqrt\pi$. Absolute convergence follows from $\int|\gamma|d|\nu|<\infty$. Laplace uniqueness gives $\int\gamma^2e^{-q\gamma^2}d\nu=0$ for every $q>0$. For each $q_0>0$, push $\gamma^2e^{-q_0\gamma^2}d\nu$ to $x=\gamma^2$ and apply Laplace uniqueness again to that finite measure. Symmetry and the positive frequency gap give $\nu=0$. The converse construction above concerns curvature readings.
