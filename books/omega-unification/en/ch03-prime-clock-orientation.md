# Orientation and recovery in the Gaussian prime clock

## When orientation averaging hides triple masks {#ou-prime-orientation}

We vary the window of the [prime frequency clock](ch03-s04-s04-prime-frequency-clock-filters.md).

Assume RH for the prime interpretation of the pole- and gamma-subtracted explicit formula. Put $C(t)=R_{\sigma^2}(t)/R_{\sigma^2}(0)$. This is the mean of $\cos(t\gamma)$ on positive ordinates with multiplicity and weights $\exp(-\sigma^2\gamma^2/2)$. The following spectral estimates use only ordinate counting. The model uses commuting planar phases and unrestricted history orientations. It does not establish equality of native gate records.

Draw one common ordinate for six slots and an independent mask $M$. Each selected slot contributes $h\gamma$ plus $\pi$ if masked. For histories $S,S'$ put $H=S\triangle S'$ and $j=|S|-|S'|$. A signed mass change $f$ changes the real overlap by
$$
F(H)C(jh),\qquad F(H)=\sum_M(-1)^{|M\cap H|}f(M).
$$
Common slots cancel. On level $k=|H|$ put $b_i=2^{-k}\binom{k}{i}$ and $c_i=C((2i-k)h)$. Use counting norm on inputs and uniform RMS over difference sets on outputs, with uniform independent orientations of the differing slots. By Walsh Parseval the signed averaged multiplier and the retained RMS gain are
$$
\lambda_k=\sum_i b_i c_i,\qquad r_k=\sqrt{\sum_i b_i c_i^2}.
$$

**First cancellation.** As $\sigma\downarrow0$ write $L=\log(1/\sigma)$ and $A=\sqrt{\pi/2}$. The first positive zero $h=\sigma u$ of $\lambda_3=(3C(h)+C(3h))/4$ satisfies
$$
u^2=B+o(1),\qquad B=2\log L+\log(2\log L)-2\log(10A/9).
$$
Indeed, with $w(y)=e^{-y^2/2}$ set $D(x)=2\pi\sigma\sum_{\gamma>0}w(\sigma\gamma)\cos(x\sigma\gamma)$. The Riemann–von Mangoldt count with remainder $O(\log(2+T))$ gives
$$
D(x)=A(L-\log(2\pi))e^{-x^2/2}+J(x)+O(\sigma(1+|x|)(1+L)),
\qquad J(x)=\int_0^\infty w(y)\log y\cos(xy)\,dy .
$$
Integrate the remainder by parts against the scaled test function. Its derivative in $y$ is bounded by $(y+|x|)w(y)$ and the count remainder vanishes at zero. Integrating $J$ by parts gives $-xJ(x)\to A^2$ as $x\to+\infty$. The sine transform of $w'\log y$ vanishes by integrability, while that of $w/y$ starts at zero and has derivative $Ae^{-x^2/2}$.

At $x^2=B+s$ for bounded $s$ and positive $x$,
$$
x(3D(x)+D(3x))=\tfrac{10}{3}A^2(e^{-s/2}-1)+o(1).
$$
Thus a zero lies between the squared offsets $\pm\epsilon$ for each fixed $\epsilon>0$. Earlier zeros cannot persist. Bounded arguments have positive Gaussian leading term. For unbounded arguments below $B-\epsilon$ in squared scale, $xe^{-x^2/2}$ decreases eventually, so the first Gaussian contribution alone dominates the two negative tails by a factor at least $e^{\epsilon/2}+o(1)$. The scaled remainder tends uniformly to zero there.

**Sharp clock correction.** Set $a=A/(Lu)$, $h_s=\sigma\sqrt{u^2+s}$ and $y=(10/9)e^{-s/2}$. Since $D(0)\sim AL$, for fixed $s$ we have $C(h_s)/a\to y-1$ and $C(mh_s)/a\to-1/m$ for each fixed integer $m\ge2$. Even multipliers tend to the positive central binomial probability. Consequently
$$
(\lambda_1,\lambda_3,\lambda_5)/a\ \longrightarrow\
(y-1,\tfrac34(y-10/9),\tfrac58(y-89/75)).
$$
At the original zero only level three disappears for small $\sigma$. There $r_3=\sqrt3|C(h)|\sim a/\sqrt{27}$ and the smallest retained gain is asymptotic to $a/9$ since all odd harmonic magnitudes through five are at least this large to leading order, with equality at one. To match that minimum to leading order after averaging, all three limiting magnitudes must reach $1/9$. Their open failure intervals overlap with union $(8/9,307/225)$. The nearest admissible fixed squared offset is therefore
$$
s=-2\log(307/250),
$$
since $307/250<5/4$. The resulting inverse norm is asymptotic to $9Lu/A$. Thus a smooth observer can have an ill-conditioned inverse even when the exact cancellation has been removed.

**Which changes disappear?** The averaged kernel is precisely the $\binom63=20$ dimensional level-three space, equivalently the kernel of cube adjacency with eigenvalues $6-2k$. Restrict inputs to triples. Adjacency there splits into down and up incidence maps $D_-,D_+$, mutual adjoints across successive levels. On level $k$ of the subset lattice, $D_-D_+-D_+D_-=(6-2k)I$ by cancellation of distinct-bit exchanges. Thus on triples the two images have equal norm, and on pairs the up map is injective. The down map from triples has rank 15, leaving $20-15=5$ invisible dimensions. For example choose one slot from each consecutive pair and give each resulting triple sign $(-1)^{\#\text{ even slots chosen}}$. Each pair incidence sums to zero. The positive and negative halves give two disjoint uniform laws on four masks each with identical averaged data. Keeping the single bit distinguishing $|j|=1$ from $|j|=3$ on triple differences preserves the entire retained gain there.

### The first finite-window correction {#ou-orientation-correction}

For all sufficiently small $\sigma$ let $s_\sigma$ be the offset of least absolute value at which the averaged minimum gain reaches the original retained minimum. With $s_0=-2\log(307/250)$,
$$
s_\sigma=s_0+\kappa u^{-2}+O(u^{-4}),\qquad
\kappa=\frac{2}{10(307/225)}
\left(\frac{820}{81}\frac{307}{250}-10-\frac5{27}-\frac1{125}
+\frac{s_0}2(10+5/3+1/5)-\frac{16}{81}\right).
$$
In particular $-0.058100<\kappa<-0.058099$, so the leading offset alone falls short. The replay uses eight terms of the inverse hyperbolic tangent series at $57/557$ and a geometric tail.

Indeed integration by parts gives $J'+xJ=-A\int_0^x e^{-t^2/2}\,dt$. Thus $J=-A^2(x^{-1}+x^{-3})+O(x^{-5})$. Substitution leaves a residual $O(x^{-4})$ in the equation. Integrating against $e^{(t^2-x^2)/2}$ from one to $x$ gains one inverse power by splitting at $x/2$. The equation also gives derivative error $O(x^{-4})$. Differentiating the count remainder costs only a factor polynomial in $x$ by the same Gaussian estimate.

Put $q=u^{-2}$ and $E_m=uD(m\sqrt{u^2+s})/A^2$. Uniformly on compact offset intervals, including one derivative in $s$,
$$
E_m=\mathbf1_{m=1}e^{-s/2}(10/9+82q/81)-1/m+q(s/(2m)-1/m^3)+O(q^2)
$$
for $m=1,3,5$. The Gaussian coefficient follows from $3E_1(0)+E_3(0)=0$, as the higher Gaussian harmonics are negligible. The normalization is common to every gain. The original minimum is exactly level one for small windows by strict leading gaps. Near $s_0$ only the fifth level binds, so solve
$$
10E_1(s)+5E_3(s)+E_5(s)=16E_1(0).
$$
The left derivative tends at $s_0$ to $-5(307/225)$, giving local uniqueness and the stated correction by substitution. Uniform convergence and the strict gap between the two limiting escape distances exclude every nearer competitor outside that neighborhood.

### Three positive cutoffs preserve the correction {#ou-orientation-cutoffs}

The finite-window coefficient can be recovered from finitely many ordinates without knowing $u$ beforehand. Set
$$
Y=\sqrt{2\log L},\quad U=\sqrt B,\quad d=\pi/U,\quad Y_j=Y+jd,\quad
p_j=\binom2j e^{(Y_j^2-Y^2)/2}/Z,\quad j=0,1,2,
$$
where $Z$ makes the weights sum to one. Average the **unnormalized** Gaussian sums cut at $Y_j/\sigma$ with these probabilities, then divide by the resulting zero-time sum. This gives a positive law. The first triple zero of this law has squared scaled location $u^2+O(u^{-4})$. Relative to its own zero and retained minimum the same expansion for $s_\sigma$ holds through the displayed correction.

To see this, take $x=\sqrt{u^2+s}$ with bounded $s$. In the units of $E_m$ the count remainder for each omitted tail and its first offset derivative is $O(\sigma(1+L)\operatorname{poly}(u))$, by the same integration by parts including the cutoff boundary. In the smooth density $L+\log(y/(2\pi))$ the logarithmic part contributes $O((1+\log Y)/L)$ since $e^{-Y^2/2}=1/L$ and $u/Y\to1$. Both errors are smaller than any fixed inverse power of $u$.

For the constant density part use complex exponentials and substitute $y=Y_j+z/Y$ separately in each tail. Up to taking a real part, the combined scaled tail is
$$
\frac{u e^{imxY}}{A^2YZ}\int_0^\infty
e^{-z-z^2/(2Y^2)+imxz/Y}
\left(1-e^{-dz/Y+im(x-U)d}\right)^2\,dz .
$$
Indeed $e^{imUd}=-1$ for odd $m$. Each factor in parentheses is $O((1+z)u^{-2})$ because $x-U=O(1/u)$. Its offset derivative is $O(u^{-2})$. The other differentiated phases cost at most $O(1+z)$, giving $O(u^{-4})$ also in the first derivative. This proves the asserted precision for all three odd harmonics simultaneously. The even gains keep their positive limits since the absolute removed mass relative to the full mass is $O(1/(LY))$.

For the first-root assertion the limiting scaled triple equation has a simple zero at offset zero. The derivative estimate gives local uniqueness and the stated displacement. An earlier root with unbounded negative offset is impossible since the scaled absolute tail is uniformly bounded while the Gaussian main term dominates there. For diverging arguments this follows by multiplying by the argument as in the first cancellation proof. Bounded arguments follow directly. The common normalization cancels in the gain comparison, so the simple fifth-level crossing moves by only $O(u^{-4})$ as well.

### Minimum number and span of positive cutoffs {#ou-prime-cutoff-span}

Fix an integer $n\ge1$. Mix unnormalized cutoffs at $(Y+t/U)/\sigma$ using a probability law on $0\le t\le H$ with $H$ fixed. The law may depend on $\sigma$ but must be common to all offsets $s$ in a fixed interval of positive length. Require only that the real omitted first harmonic in $E_1$ units be uniformly $O(u^{-2n})$ there. Then $H\ge n\pi$ and at least $n+1$ heights are necessary for all sufficiently small windows. Both bounds are attained together. This does not impose a lower bound on schemes testing only a single root or using a different baseline.

Indeed take $t=j\pi$ for $0\le j\le n$ with probabilities proportional to
$$
\binom nj\exp\left(((Y+j\pi/U)^2-Y^2)/2\right).
$$
The preceding integral has the same parenthesis raised to power $n$, giving the required error even with one offset derivative for every fixed odd harmonic.

For necessity multiply the mixing law by $\exp(-Yt/U-t^2/(2U^2))$ to obtain a positive measure $\mu$ of mass bounded above and away from zero. Write $M_j=\int t^j e^{it}\,d\mu(t)$. Up to the same negligible counting and logarithmic errors, the real omitted term is
$$
\frac{u}{A^2Y}\Re\left[e^{ixY}\int_0^\infty e^{-z-z^2/(2Y^2)+ixz/Y}
\int e^{it}\exp(qtD_s(z))\,d\mu(t)\,dz\right],
\qquad D_s(z)=u^2\left(-\frac z{UY}+i\frac{x-U}{U}\right).
$$
Expand the last exponential through degree $n-1$. Its integrated remainder is $O(q^n)$ by the nonpositive real part and $|D_s(z)|=O(1+z)$. Removing the common phase $e^{iuY}$, the complex coefficient functions multiplying $q^j M_j$ inside the real part converge uniformly to
$$
e^{is/2}P_j(s),\qquad
P_j(s)=\frac1{j!}\int_0^\infty e^{-(1-i)z}(-z+is/2)^j\,dz .
$$
This follows by dominated convergence uniformly on the compact interval, since $u^2-B=o(1)$. These polynomials have exact degrees $j$. Their modulated real and imaginary parts are jointly linearly independent over the reals. Otherwise $e^{is/2}P(s)$ would be purely imaginary for some nonzero polynomial on an interval, making $e^{is}$ rational there and hence by analytic continuation, impossible. Compactness of the coefficient unit sphere gives a uniform lower norm bound also for the perturbed maps. Thus $M_j=O(q^{n-j})$ for $j<n$.

Every weak limit has positive mass and annihilates these complex moments. Support on at most $n$ points is impossible by Vandermonde inversion, and that support bound is closed under weak limits on the compact interval. If $H\le n\pi$, integrate the nonnegative function
$$
\sin t\prod_{k=1}^{n-1}(k\pi-t)
$$
Its integral vanishes by the imaginary moments. Hence only the nodes $j\pi$ remain, requiring the full span. On this grid the alternating binomial identity and rank $n$ force the limiting masses of $\mu$ to be proportional to $\binom nj$. Undoing the weight, the original probabilities converge weakly to masses proportional to $\binom nj e^{j\pi}$. In particular the three-height design is asymptotically forced at minimum span for $n=2$.

The same lower bound applies to the limiting width of the actual support. Along a subsequence attaining its lower limit, take a further subsequence on which both endpoints and the weighted measures converge. Translate the limiting left endpoint to zero. The complex moments still vanish by binomial expansion and multiplication by a constant phase, so the width is at least $n\pi$. In physical height units this gives minimum asymptotic span $n\pi/(\sigma U)$ within the bounded phase model.

### Finite-window rigidity {#ou-prime-cutoff-rigidity}

Write $W$ for the actual phase width. Then $W\ge n\pi-O(q)$. More precisely, translate the support to start at zero and normalize the translated $\mu$ to mass one. When $W\le n\pi$, split it into nearest-node cells about $a_j=j\pi$, breaking ties arbitrarily. For cell mass $p_j^*$, first displacement moment $b_j$ and second displacement moment $c_j$ (integrals over the cell without division by its mass),
$$
p_j^*=2^{-n}\binom nj+O(q),\qquad b_j=O(q),\qquad c_j=O(q).
$$
With exactly $n+1$ heights each lies within $O(q)$ of its own node. Constants depend on the uniform error budget. These estimates concern the reweighted measure.

Indeed translation and normalization preserve the moment orders by the binomial formula. The nonnegative sine product above has simple endpoint zeros and double interior zeros. Its integral is $O(q)$, so it controls every second moment and both endpoint absolute first moments by compactness. Taylor expansion of the imaginary moments now gives
$$
\sum_{j=0}^n(-1)^j a_j^k b_j=O(q),\qquad 0\le k<n .
$$
Since $b_0=O(q)$, Vandermonde inversion gives the other first moments. Expanding the real parts gives the same system for the masses, with total mass one fixing the binomial solution up to $O(q)$. In particular $|b_n|\ge(n\pi-W)p_n^*$, proving the width bound. Every cell has positive mass for small windows, so the minimum count forces one point per cell.

Both scales matter. Replacing the spacing $\pi$ by $\pi-cq$ for fixed $c>0$ and compensating the Gaussian weights as before still gives $O(q^n)$ error, since each odd phase factor changes by $O(q)$. Thus the width deficit can be of order $q$. With extra points and $n\ge2$, take reweighted masses $1,1$ at $0,2\pi$ and $\sec\delta$ at each of $\pi\pm\delta$, with $\delta=\sqrt q$. The zeroth complex moment vanishes and the first is $-2i\delta\tan\delta$. Convolve with $n-2$ copies of the two-point measure of unit masses at $0,\pi$. The transform gains a zero of order $n-2$ at frequency one, so the required moment orders hold. Undo the Gaussian weight and normalize. The preceding Taylor estimate gives the same uniform tail order, although an interior cell has second moment of order $q$ and individual displacements of order $\sqrt q$.

### Which grid deformations preserve the error order? {#ou-prime-cutoff-differences}

Keep the bounded positive cutoff model with exactly $n+1$ heights and $W\le n\pi$. Translate the leftmost phase to zero. Index the points in increasing order and write their locations and normalized reweighted masses as
$$
t_j=j\pi+\delta_j,\qquad p_j^*=2^{-n}\binom nj(1+\eta_j).
$$
The uniform real first harmonic tail bound $O(q^n)$ on the fixed interval is equivalent to
$$
\Delta^r\delta_0=O(q^r),\qquad \Delta^r\eta_0=O(q^r),\qquad 1\le r\le n,
$$
where $\Delta$ is the forward difference. In particular all spacings equal $W/n+O(q^2)$. To first order only a common change of spacing and a linear tilt of relative masses are possible.

Indeed the moment criterion is equivalent to the tail bound by the two directions of the exponential expansion. Translation and its inverse preserve the orders. Put $w_j=2^{-n}\binom nj$ and consider
$$
\sum_j(-1)^jw_j(1+\eta_j)e^{i\delta_j}(j\pi+\delta_j)^k=O(q^{n-k}),\qquad 0\le k<n .
$$
Under the difference bounds both sequences are $O(q)$ since $\delta_0=0$ and $\sum w_j\eta_j=0$. In the Newton basis $\binom jr$ their degree $r$ coefficients are $O(q^r)$. Expand the exponential through order $n-1$. A product of total Newton degree $d$ from the perturbations has size $O(q^d)$ and after including the unperturbed powers has polynomial degree at most $d+k$. Thus terms with $d<n-k$ cancel and the rest have the required order.

Conversely the preceding rigidity estimate starts both sequences at $O(q)$. Suppose for some $1\le r<n$ that coefficients of degrees $d\ge1$ are $O(q^{\min(d,r)})$. For $k<n-r$ all nonlinear terms are $O(q^{r+1})$ after summation. Indeed terms using a degree at least $r$ have an extra perturbation factor of order $O(q)$, and terms using only smaller degrees either cancel or have total degree at least $r+1$. Take imaginary parts first. The linear contribution is the alternating weighted moment of $\delta_j(j\pi)^k$. Hence it is $O(q^{r+1})$. The real linear contribution from moving the nodes is already controlled by the preceding moment with exponent $k-1$ when $k>0$, so the same bounds hold for $\eta_j(j\pi)^k$. The common nullspace of these $n-r$ moment rows consists exactly of polynomial sequences of degree at most $r$, by binomial cancellation and Vandermonde rank. A fixed linear inverse on the higher Newton coefficients gives $O(q^{r+1})$ for all of them. This closes the induction without assuming power series in the window parameter.

Explicitly, after removing row factors the matrix entry is $\sum_j(-1)^j\binom nj j^k\binom jd$. It vanishes for $k+d<n$ and equals $(-1)^n n!/d!$ for $k+d=n$ by the leading coefficient formula for finite differences. Reversing the higher-degree columns therefore gives triangular inversion at every step.

### How many real tail measurements suffice? {#ou-prime-real-probes}

Let $R(s)$ denote the real omitted first harmonic in $E_1$ units. Fix a compact offset interval $I$ of positive length. Choose $2n$ offsets $s_\ell=s_b+\ell d$ in $I$, starting at $\ell=0$, with fixed $d\notin2\pi\mathbb Z$. For a common positive cutoff law as above,
$$
\sup_{s\in I}|R(s)|\le C\left(\max_\ell |R(s_\ell)|+q^n\right).
$$
The constant is independent of the law and small window, but can depend on the sampling grid. These are measurements of the omitted signal, requiring a reference. Raw truncated sums alone do not provide them.

Indeed write $z_j=e^{iuY}q^j M_j$ for $0\le j<n$. The preceding expansion expresses $R$ up to uniform $O(q^n)$ as a real linear map of $z$ with limiting functions proportional to $\Re(e^{is/2}P(s))$ for complex polynomials of degree below $n$. Sampling these functions gives sequences of the form
$$
\rho^\ell Q(\ell)+\bar\rho^\ell\overline{Q(\ell)},\qquad \rho=e^{id/2}.
$$
The two bases are distinct. The sequence satisfies the monic order-$2n$ recurrence with characteristic polynomial $(X-\rho)^n(X-\bar\rho)^n$. If the first $2n$ entries vanish, all subsequent ones vanish. Applying the forward shift minus $\bar\rho$ a total of $n$ times kills the second component and acts invertibly on the first by triangularity. Thus $Q=0$. Uniform convergence of the coefficient functions keeps the sampled inverse bounded and proves the inequality.

**Sharpness with room to move.** For $H>n\pi$, fewer than $2n$ preselected offsets in $I$ cannot guarantee that error order, even with exactly $n+1$ positive heights. The offsets may vary with the window. To see this, put normalized reweighted masses $2^{-n}\binom nj$ at $a+j\pi$ strictly inside the phase interval. The first $n$ complex moments vanish. Keeping the first location fixed, vary the other $n$ locations and the $n$ free masses. The moment map has invertible real derivative. After removing the phase $e^{ia}$ the imaginary rows involve only location changes, with a Vandermonde matrix times nonzero signed masses. Once those changes vanish, the real rows force mass changes proportional to the binomial vector, hence zero by normalization. The inverse function theorem realizes a fixed neighborhood of zero in moment space. Undoing the reweighting and normalizing multiplies the moments by a common positive scalar bounded above and below.

For each window choose a real unit vector in the kernel of the sampled coefficient map before taking its limit. Prescribe $z$ along this vector with length $\epsilon q^{n-1}$. The corresponding normalized moments have magnitudes at most $\epsilon$, so a fixed small $\epsilon>0$ suffices. The common scalar leaves the kernel unchanged. All sampled errors are $O(q^n)$ while the uniform lower norm bound on $I$ gives a supremum at least $c q^{n-1}$ for some $c>0$. For a fixed grid with singular limiting map, let $\alpha$ be the sampled norm on a limiting unit null vector for the current map. Take length $\epsilon q^n/(q+\alpha)$ instead. The sampled errors are still $O(q^n)$ but the supremum divided by $q^n$ diverges since $\alpha\to0$. In particular spacing $d\in2\pi\mathbb Z$ collapses the limiting rank to at most $n$.

### Sharpness at the minimum allowed span {#ou-prime-probe-boundary}

The same $2n$ lower bound holds for $H=n\pi$, even for $n+1$ positive nodes. Here the support must lie inside the closed interval. Its right endpoint may move inward.

Use the same local inverse with $a=0$, temporarily allowing the last point to move beyond $n\pi$. Denote its position by $T$ as a function of the normalized moments. If all moments are real and small, $T=n\pi$ because varying the masses alone realizes the real moment vector. Moreover
$$
\left.\frac{\partial T}{\partial\Im M_{n-1}}\right|_0
=\frac{(-1)^n2^n}{\pi^{n-1}(n-1)!}.
$$
Indeed combine the imaginary rows with the coefficients of the monic polynomial $\prod_{j=1}^{n-1}(t-j\pi)$. This kills every movable node but the last. The derivative therefore keeps its sign and stays away from zero in a fixed neighborhood.

Choose the sign of the null vector in the previous construction so the highest imaginary moment moves the last node inward or leaves it fixed when all lower imaginary moments are zero. Restoring those lower moments moves it by at most $O(\epsilon q)$ since the prescribed length is at most $\epsilon q^{n-1}$. If necessary correct only $\Im M_{n-1}$ by $O(\epsilon q)$ in the inward direction. This changes the scaled vector by $O(\epsilon q^n)$, preserving the sampled error bound and the lower bound on the interval supremum. The same argument works for the singular limiting grid since its prescribed length divided by $q^n$ diverges. For $n=1$ there are no lower moments to restore.

### Fixing both endpoints saves one measurement {#ou-prime-fixed-ends}

Suppose the law has exactly $n+1$ distinct positive nodes and the extreme phases are fixed at $0,n\pi$. The sharp number of preselected real tail measurements is $2n-1$ if the selection can depend on the window. If one grid must work for all sufficiently small windows, it remains $2n$.

Indeed take the monic polynomial of degree $n-1$ with the interior nodes as roots. Multiplying by $\sin t$ gives zero on the whole support. Its coefficients are uniformly bounded even if nodes approach each other. For $w_j=q^j M_j$ this gives
$$
|\Im w_{n-1}|\le Cq\sum_{j<n-1}|w_j| .
$$
Thus the possible vectors lie within $O(q)|w|$ of the fixed real hyperplane $V$ defined by $\Im w_{n-1}=0$. For $n=1$ the empty product is one.

Use the earlier nonsingular $2n$ grid. For each window restrict the limiting sampling matrix to $e^{iUY}V$ and choose the $2n-1$ rows maximizing the absolute determinant in an orthonormal basis. The maximum is bounded below by compactness of the phase circle and full column rank. Since $(u-U)Y=o(1)$, this selection uses only the known window and retains a uniform lower norm bound on the actual vectors for all small windows. The same supremum estimate follows.

For sharpness, normalized moments with the last imaginary component omitted are local coordinates near the binomial law with both endpoints fixed. The imaginary rows through degree $n-2$ invert the interior displacements by Vandermonde, and the real rows invert the free masses. Thus a small vector in $V$ of norm at most $\epsilon q^{n-1}$ can be prescribed in the scaled coordinates up to the omitted component, which costs $O(\epsilon q^n)$ by the displayed inequality. Fewer than $2n-1$ rows leave a unit null direction on $V$ after incorporating the current rotation. Use the previous kernel construction at this length.

Finally any fixed grid of $2n-1$ rows has a limiting unit null vector in the full space. Some rotation of $V$ contains it. The continuous phase $UY$ tends to infinity, so along a sequence of windows the actual rotations approach that rotation. The sampled norm on the corresponding unit vector in $V$ tends to zero. The singular-grid scaling above still works with the omitted component error, ruling out a uniform guarantee on that grid.

### Computing the reference without the full spectrum {#ou-prime-computable-reference}

Use the known center $x=\sqrt{B+s}$ and scale the omitted first harmonic by $U/A^2$ in place of $u/A^2$. Call the result $R_B(s)$. All sample-count arguments still apply since $B-u^2=o(1)$ and $U/u\to1$. Let $\widetilde C$ denote the normalized reading of the cutoff mixture. Given a measurement $c$ of $\widetilde C(\sigma x)$, form
$$
\widehat R_B(s)=\frac{UL}{A}(e^{-x^2/2}-c)
-U\sum_{j=0}^{n-1}\frac{(2j-1)!!}{x^{2j+1}},
\qquad (-1)!!=1 .
$$
On any fixed compact interval, for $|c-\widetilde C(\sigma x)|\le\eta$,
$$
|\widehat R_B(s)-R_B(s)|\le O(U^{-2n})+\frac{UL}{A}\eta .
$$

Indeed the equation for $J$ gives the displayed inverse powers with multiplier $-A^2$ and remainder $O(x^{-2n-1})$. Substitution cancels successive terms by the double factorial recurrence, leaving residual $O(x^{-2n})$ before integration. The count error and the Gaussian term containing $\log(2\pi)$ are negligible on this scale. The removed mass in $D$ units is $O(1/Y)$, so the retained zero-time sum is $AL+O(1)$ and the retained numerator is $O(1/U)$. Replacing that denominator by $AL$ in the reconstruction therefore costs $O(1/L)$ after scaling.

Thus the finite tests can use normalized readings and an analytic reference. Precision $\eta=O(1/(LU^{2n+1}))$ suffices for the same error order. The linear gain $UL/A$ is exact for perturbations of this estimator. The bound is asymptotic and does not supply a numerical cutoff for a given tolerance.

### A finite tolerance certificate {#ou-prime-hard-reference}

For an alternative with an explicit tolerance, suppose the retained zero-time mass $Z$ in $D$ units is known. Take $T\ge4096$ above all mixture cutoffs and write $D_T$ for the sum defining $D$ through height $T$. Use $U(D_T(x)-Zc)/A^2$ to estimate $R_B(s)$. With $z=\sigma T$ the absolute error is at most
$$
4Ue^{-z^2/2}\left(z\log T+\frac{\log T+1}{z}+\frac1{z^3}\right)+4Uz\log T\,\eta .
$$
Indeed the [zero-count bound](ch03-s04-s09-zero-readouts-and-prime-smoothing.md) $N_+(y)\le y\log y$ gives $Z\le2\pi z\log T$. Integrate the omitted weight by parts and drop the nonpositive boundary term. The scaled tail is at most $4U\int_z^\infty v^2\log(v/\sigma)e^{-v^2/2}\,dv$. Integrate once more, using $ve^{-v^2/2}$ as the differentiated factor up to sign. The remaining integral of $(1+\log(v/\sigma))e^{-v^2/2}$ is bounded using $1\le v/z$ and another integration by parts.

For $\sigma=1/1024$, the three cutoffs above lie below $T=8192$. At $\eta=10^{-13}$ the two contributions are below $7.94\cdot10^{-12}$ and $6.16\cdot10^{-11}$ respectively. This uniform budget assumes exact finite sums. For absolute evaluation errors $\delta_D,\delta_Z$ add $U(\delta_D+(1+\eta)\delta_Z)/A^2$. The replay certifies the bounds without enumerating ordinates.
