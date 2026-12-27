# Orientation and recovery in the Gaussian prime clock

## When orientation averaging hides triple masks {#ou-prime-orientation}

We vary the window of the [prime frequency clock](ch03-s04-s04-prime-frequency-clock-filters.md).

By classical RH [@thm-ou-ch03-imported-rh] the zeros lie on the critical line, and the pole- and gamma-subtracted explicit formula supplies the prime interpretation. Put $C(t)=R_{\sigma^2}(t)/R_{\sigma^2}(0)$. This is the mean of $\cos(t\gamma)$ on positive ordinates with multiplicity and weights $\exp(-\sigma^2\gamma^2/2)$. The following spectral estimates use only ordinate counting. The model uses commuting planar phases and unrestricted history orientations. It does not establish equality of native gate records.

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
\sum_{j=0}^n(-1)^j a_j^k b_j=O(q),\qquad 0\le k< n .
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
\sum_j(-1)^jw_j(1+\eta_j)e^{i\delta_j}(j\pi+\delta_j)^k=O(q^{n-k}),\qquad 0\le k< n .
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

### A finite three-cutoff recovery experiment {#ou-prime-actual}

Keep $\sigma=1/1024$ and the three positive cutoff weights. Arb at 100-bit precision counts 8049 positive ordinates through 8192. The three prefixes contain 1530, 2987 and 4549 ordinates. Enclose the first 8050 zeros in order, checking the critical real part, strict separation and cutoff comparisons. At $x=U,3U,5U$ the finite reference calculation above has interval radius below $10^{-20}$ before adding measurement noise and the omitted tail.

For the mixed law write $M_k(x)=\mathbb E\cos^k(x\sigma\gamma)$. Averaging the orientations independently gives precisely these multipliers. The first positive root $x_*$ of $M_3$ and the smallest retained gain $g=M_1(x_*)$ satisfy
$$
1.9407126129574<x_*<1.9407126129576,\qquad
0.016283259352<g<0.016283259353 .
$$
Bisect $[0,U]$ 45 times by sign. Verify negative derivative on the final bracket. On the preceding interval bisect until the interval value is positive or the derivative is negative and the right endpoint is positive. This takes nine nodes. Even moments at contact exceed $g$ and the absolute third and fifth harmonic readings exceed $g$, proving the retained minimum by the RMS formula. The retained triple gain lies in $(0.02820343251,0.02820343252)$.

The two nearest recovery points $x_-,x_+$ on either side satisfy
$$
-0.447267573<x_-^2-x_*^2<-0.447267571,\qquad
0.492917233<x_+^2-x_*^2<0.492917235 .
$$
Solve $M_5(x_-)=g$ and $M_1(x_+)=-g$ by 33 bisections within $x_*\pm0.16$. Check every other absolute multiplier exceeds $g$ at each respective endpoint. Throughout the intervening interval the first, third and fifth moments decrease strictly by interval differentiation, using 1, 5 and 7 subdivision nodes respectively. Since $-g<M_5(x_*)<0$, level five prevents recovery on the open left segment and level one on the open right segment. Thus shortening is optimal for this finite mixture.

### Restoring the full Gaussian spectrum {#ou-prime-full-recovery}

At the same $\sigma=1/1024$, use all positive ordinates with Gaussian weight. Write $x_\infty$ for the first positive third-level zero and $g_\infty$ for the smallest retained gain there. The enclosures are
$$
1.9407137356<x_\infty<1.9407137358,\qquad
0.0162832968<g_\infty<0.0162832970 .
$$
Thus $1.1226\cdot10^{-6}<x_\infty-x_*<1.1229\cdot10^{-6}$. For the two nearest recovery offsets in squared scaled time we obtain
$$
-0.44725929<s_-<-0.44725927,\qquad
0.4929218<s_+<0.4929220 .
$$
The shorter correction remains on the left.

To certify this, write $v=\sigma\gamma$. In $D$ units the omitted mass and first absolute $v$ moment above 8192 are at most
$$
E_0=4\pi e^{-32}\cdot66,\qquad E_1=4\pi e^{-32}(512+24+3/8).
$$
Indeed $\log(v/\sigma)\le2v$ for $v\ge8$. Apply the count bound by parts to $v^j e^{-v^2/2}$ for $j=0,1$, dropping the negative boundary term. The resulting bound is $4\pi\int_8^\infty v^{3+j}e^{-v^2/2}\,dv$. Gaussian integration by parts and $\int_8^\infty e^{-v^2/2}\,dv\le e^{-32}/8$ give the constants. Enlarge the numerator of each cosine power by $\pm E_0$, its derivative by $\pm kE_1$, and its denominator by $[0,E_0]$.

Bracket each root within $10^{-4}$ of the corresponding mixture value. Bisect up to 25 times, retaining the bracket whenever a sign is undecided. The preceding first-root exclusion again takes nine nodes. The monotonicity checks take 1, 5 and 7 nodes for powers one, three and five. All inactive tests remain strict at the recovery points and the same active levels determine both thresholds.

### Stability under a change of window {#ou-prime-window-band}

For the full Gaussian law let $\sigma=b/1024$ with $0.99995\le b\le1.00005$. Uniformly on this closed interval, the first third-level zero and both nearest recovery points satisfy
$$
1.9406<x_\infty<1.9408,\qquad
1.818<x_-<1.826,\qquad 2.060<x_+<2.068 .
$$
Thus $x_-^2+x_+^2>2x_\infty^2$ throughout, so shortening still wins in squared scaled time. The active constraints are again level five on the left and level one on the right.

The cutoff remains 8192. In the two tail bounds replace $8$ by $a=8\min b$, giving $4\pi e^{-a^2/2}$ times $a^2+2$ and $a^3+3a+3/a$ respectively. For the endpoint signs and the gain at the root, bound the finite numerator by its value at $b=1$ plus $b-1$ times an interval derivative. With $v=\sigma\gamma$, $z=xv$ and $G=2\pi\sigma e^{-v^2/2}$, each derivative is
$$
\partial_b(G\cos^k z)=\frac Gb\cos^{k-1}z\big((1-v^2)\cos z-kz\sin z\big).
$$
Sum before multiplying by the common perturbation. Add the uniform tail afterwards. The denominator uses direct interval evaluation. As above, nine nodes certify positivity before the left bracket and 1, 5 and 7 nodes certify strict decrease across all three brackets for the odd levels. Direct interval tests verify every inactive inequality.

Throughout this band widening the window moves the first cancellation earlier in scaled time but later in physical time.
$$
-0.123<x_\infty'(b)<-0.106,\qquad
0.001775<\frac{d}{db}\left(\frac{b x_\infty(b)}{1024}\right)<0.001792 .
$$

Write $F=\sum G\cos^3 z$. Gaussian decay and the zero count bound give uniform absolute convergence of both first derivative series on the bracket. Let $E_0,E_1$ denote the two tail bounds above. For the second moment the same integration by parts, dropping the negative boundary term and using $v^3-2v\le v^3$, gives
$$
E_2=4\pi\int_a^\infty v^5 e^{-v^2/2}\,dv=4\pi e^{-a^2/2}(a^4+4a^2+8).
$$
Thus the omitted part of $F_b$ has modulus at most $(E_0+E_2+3|x|E_1)/\min b$. Since $F_x<0$, implicit differentiation gives $x_\infty'=-F_b/F_x$. Evaluating on the entire root bracket and applying the product rule yields both bounds.

Set $r=x_\infty$ and $s_\pm=x_\pm^2-r^2$. Both recovery points move earlier in scaled time and later in physical time. Both squared-time distances grow, with the shorter left distance growing faster throughout this band.
$$
-0.0052<s_-'<-0.0046,\quad 0.0042<s_+'<0.0048,\quad (s_-+s_+)'<0.
$$

Write $F_k=\sum G\cos^k z$, $(p,q)=\nabla_{b,x}F_1(b,r)$ and $(B_\pm,X_\pm)=\nabla_{b,x}F_k(b,x_\pm)$, taking $(k,\epsilon)=(5,1)$ on the left and $(1,-1)$ on the right. Cancel the common mass in $F_k(b,x_\pm)=\epsilon F_1(b,r)$. Differentiation gives
$$
x_\pm'=\frac{\epsilon(p+q r')-B_\pm}{X_\pm},\qquad
\frac{(s_-+s_+)'}2=(L-H)p-LB_--HB_++((L-H)q-2r)r',
$$
where $L=x_-/X_-$ and $H=x_+/X_+$. Collecting shared terms before interval evaluation resolves the last sign.

First tighten each bracket by the mean value bound $x(b)\in x(1)+(b-1)[x']$, once for the root and twice for each recovery point. For each finite gradient use its value at $(1,x(1))$ plus the interval Hessian on the enclosing rectangle applied to $(b-1,x-x(1))$. Add the full gradient tails only afterwards, bounded respectively by $(E_0+E_2+k|x|E_1)/\min b$ and $kE_1$. Substitution certifies the inequalities above and $x_\pm'<0<x_\pm+b x_\pm'$.

### A reversal of the nearer recovery side {#ou-prime-switch}

Keep $\sigma=b/1024$ and the full Gaussian law. There is exactly one tie inside the following interval.
$$
I=[28.602408,28.602410],\qquad D=x_-^2+x_+^2-2r^2,\qquad -0.00217<D'(b)<-0.00213 .
$$
The left endpoint has $D>0$ and the right endpoint has $D<0$. Thus shortening wins before the tie and lengthening afterwards within $I$.

The first root and the two recoveries still satisfy the same three equations. Here $|M_1(5r)|<g=M_1(r)$, yet the fifth retained gain exceeds $g$. Indeed $M_1(3r)=-3g$ by triple cancellation, so the first and third frequencies alone contribute $(10+5\cdot9)g^2/16$ to its square. The third retained gain is $\sqrt3g$ and each even RMS dominates its mean, checked above $g$.

For reproduction use 100-bit Arb with the 278 positive ordinates through 512. For $t=512,1024,2048$ check $N_+(2t)<t\log t$ to extend the count bound down to 512. Use the same tails with $a=512\min\sigma$. Bracket $(r,x_-,x_+)$ about $(1.33344150238,1.14714727421,1.49672496213)$ with radii $(5,50,50)10^{-7}$. Verify positivity of the third moment before the left bracket, negative odd derivatives across the brackets and all inactive inequalities as before. Apply the implicit formulas throughout and repeat the endpoint sign tests with radii $(2,20,20)10^{-12}$ around the endpoint centers in the replay.

### First reversal from the reference window {#ou-prime-cover}

In fact $D>0$ throughout $1\le b\le28.602408$. Hence the tie just isolated is the first one starting at the reference window. No assertion about $0<b<1$ is needed here.

Partition geometrically with ratio 1.05, clipping the last block. In each block take $B$ just below its lower endpoint and use
$$
H=((b/B)^2-1)/2,\quad y=bx/B,\quad v=B\gamma/1024,\quad
C(t,H)=\sum w e^{-Hv^2}\cos(tv),\quad w=2\pi(B/1024)e^{-v^2/2}.
$$
Then $0\le H<0.052$ and $C_H=C_{tt}$. Recover the unnormalized moments by the binomial cosine expansion at multiples of $y$. The common mass factor cancels. Interval Newton inclusion for all three equations uses a center minus the residual there divided by the derivative interval on the box, strictly inside that box. Verify third-moment positivity up to the left bracket, negative odd derivatives across all brackets, and every inactive gain inequality as above. Bisect until each cell gives either positive $(b/B)^2D$ or a strictly negative derivative of that quantity in $H$ by implicit differentiation. Starting with the verified positive right endpoint, move backwards. The roots agree at shared boundaries by the first-root and nearest-recovery properties. Only the sign passes between blocks.

For reproducibility, take the initial zero segment below 8300 divided by the block's lower endpoint. Extend the count check to 256 by doubling. At the last included ordinate $a=v>8$, the previous second-moment tail bounds all three readings $C,C_t,C_{tt}$. In the finite part replace ordinates by midpoints with errors below $10^{-19}$. For $|t|<25$, $v<9$ and $d=0,1,2$, the derivative in $v$ of each weighted term of $\partial_t^d C$ has modulus below $10^4$ by the product rule. Fewer than 9000 terms and $B/1024<0.03$ give total error below $10^{-12}$.

Put $A_j=\sum wv^{2j}$ for this finite midpoint sum. Expand in $H$ through degree ten, bounding the eleventh derivative by $A_{11}+A_{12}$. For coefficient derivatives of order $m=d+2j$ in $t$, expand around a half-integer $c$ through degree 19. Bound derivative $m+20$ by the sum of the two adjacent even moments bracketing its order. Obtain the center derivatives of order $i$ from the degree 439 Taylor polynomial at zero using 448-bit arithmetic, adding $A_{220}|c|^{440-i}/(440-i)!$ for the remainder. All subsequent interval tests use 100 bits.

### When level six takes over {#ou-prime-six}

For $28.602410\le b\le56$ the shorter recovery in squared time stays on the right, determined by level one. On the left the active level changes exactly once, from five to six, at
$$
55.51344<b_c<55.51346.
$$
Both bind at equality. This separates a change in the limiting observation from a change in the optimal direction.

Write $\ell$ for the continuation of the level-five candidate and $h$ for the right recovery. The retained minimum remains $g=M_1(r)<1/2$. Indeed for even $k=2,4,6$ the zero frequency alone gives squared RMS at least $\binom{k}{k/2}2^{-k}\ge5/16$. The odd bounds at triple cancellation apply unchanged.

Continue the preceding interval cover using cutoff numerator 9000, extending the count check to 128. Fewer than 300 ordinates per block and $B/1024<0.055$ keep the midpoint error below $10^{-12}$. Propagate negativity of $\ell^2+h^2-2r^2$ forwards using direct signs or negative derivatives in the block coordinates. Check all previous recovery inequalities except level six at $\ell$. There the slack $M_6(\ell)-g$ is positive through $b=55$. On the final block $[55,56]$ its unnormalized version has negative derivative in $H$ by implicit differentiation, and opposite signs at the displayed endpoints.

In the final block extend the odd monotonicity test left by $0.01$ in $y$ from the candidate. On this extension the sixth moment decreases strictly and starts above threshold. Once the slack turns negative, the sixth crossing is therefore the nearest admissible left point. Indeed the odd moments there exceed threshold and $M_2\ge M_4\ge M_6$. Moving the left point farther out preserves the right advantage. The two left branches meet with different slopes since the slack derivative is nonzero and the spatial derivative of level six, $\partial_y M_6$, is strictly negative.

### A second reversal with both levels fixed {#ou-prime-return}

On $56\le b\le80$ the left recovery stays at level six. The right recovery passes from one to six at $b_R$. The right side stays nearer until $b_2$, then the left wins again.
$$
66.58152<b_R<66.58154,\qquad 77.55256<b_2<77.55258 .
$$
Thus identical active levels on both sides allow opposite orderings in squared time.

Use the same cover, extending the count bound to 64. With $B/1024<0.08$ and fewer than 300 terms the midpoint allowance still suffices. Check the first triple zero and retained minimum as before. Write $p$ for the descending sixth crossing on the left. All odd moments exceed $g$ there. Between $p$ and $r$ subdivide until each box has sixth moment below $g$ or negative sixth-moment slope. Starting at equality this excludes every closer point.

On the right $M_1$ decreases to $-g$ at $h$, excluding earlier recovery. Through $b=66$ the other levels pass strictly there. From $b=66$ also enclose the rising sixth crossing $q$ and verify positive sixth-moment slope between $h$ and $q$. On $[66,67]$ the first moment decreases between them and both candidates satisfy $M_3,M_5<-g$. Thus the right recovery is $\max(h,q)$. The unnormalized slack of level six at $h$ decreases strictly in $H$ and changes sign across the first bracket. From $67$ onwards $q>h$ and all odd moments at $q$ lie below $-g$.

Check $p^2+h^2<2r^2$ through $67$. From $66$ the difference $p^2+q^2-2r^2$ is negative through $77$ and positive from $78$. In the intervening block its expression in $y$ coordinates increases strictly in $H$ by implicit differentiation and crosses zero in the second bracket. Both transitions are unique.

### Stable order and movable event locations {#ou-prime-movable}

With classical RH as input, multiply each Gaussian weight by $1+u_\gamma$, constant across windows. For sufficiently small $\|u\|_\infty$ the four events on $[1,80]$ retain their order and types. Yet all four locations can be prescribed independently in a neighborhood of their original values, even with any fixed finite list of cosine readings at positive windows outside the four original event windows held exactly fixed. This changes the observation law only.

Indeed Gaussian domination gives uniform control in $C^1$ on compact rectangles. At either tie the first root and both recovery crossings are simple, all inactive tests are strict and the distance difference crosses transversely. At either handoff the two competing crossings are simple and their slopes differ, with a strict distance preference. Locally take the farther of the two competing thresholds on that side. Away from these neighborhoods the strict margins persist by compactness. In detail, remove small neighborhoods of the first root and nearest crossings, where the derivative signs control the branches. On the remaining closed intervening intervals the third moment before its first zero is positive, and between the root and either recovery the minimum absolute moment minus the target is negative. Each applicable strict inequality has uniform margin. A finite cover in the window parameter suffices.

For each fixed reading preserve its numerator and mass, retaining $m$ distinct rows after removing duplicates. At each proposed event window prescribe the following five unnormalized moments, evaluated at the **original** scaled positions. Write $F_k(x)$ for the weighted numerator, including $F_0$ for mass. Preserve $F_0,F_1(r),F_3(r)$ at their original event values. Also preserve the two entries in the corresponding row below, writing $l,h$ for the original left and right recoveries.
$$
\begin{array}{c|cc}
1& F_5(l)&F_1(h)\\
2& F_5(l)&F_6(l)\\
3& F_1(h)&F_6(h)\\
4& F_6(l)&F_6(h)
\end{array}
$$
The resulting equations are linear in the multipliers. By local stability these equalities realize exactly the requested events.

To see full rank at the original windows, within each window strip the common Gaussian. The central rows span frequencies $0,r,3r$ in units of $\sigma$. In row one $5l>3r>h>r$ by the tie brackets. In row two the fifth power has frequency $l<r$ and the sixth has at least one of $2l,4l,6l$ outside the central set. In row three $r<h<3r$ since $F_1(3r)=-3F_1(r)$ and $h$ is the first crossing of $-F_1(r)$ after $r$. Here $6h$ is largest. In row four remove the largest frequency $6h$ first, then at least one of $2l,4l,6l$ is new.

For distinct windows order the Gaussian rates increasingly. After division by the slowest Gaussian, its cosine polynomial must tend to zero along the ordinates in any vanishing relation. Landau's fixed-argument formula and classical RH give
$$
\sum_{0<\gamma\le T}e^{it\gamma}=O_t(T)\qquad(t\ne0)
$$
by taking the argument $\exp(|t|)$ and conjugating if necessary. Since $N_+(T)\sim T\log T/(2\pi)$, the mean square along these ordinates tends to the sum of squares of the distinct exponential coefficients. Thus this polynomial vanishes identically. Repeat for every rate.

Consequently one can select $m+20$ ordinate columns even beyond any fixed finite prefix. The minor remains invertible nearby. Solve on these columns alone, leaving all other multipliers one. Continuity gives positive multipliers arbitrarily close to one for sufficiently small displacements. The size of that neighborhood may depend on the prefix and readings.

### Exact identification at sampled event windows {#ou-prime-identify}

Allow finite measurements even at the original event windows. A normalized cosine reading of value $c$ at position $t$ fixes the linear residual $F_1(t)-cF_0=0$ at its own window. Also allow fixed linear combinations of normalized readings within one window, cleared of their common denominator. Let $V$ span these measurement rows in the multiplier variables. For one event write its two table entries as $A_i(x_i)$ and choose signs $s_i$ so that $A_i(x_i)=s_iF_1(r)$ at the original event.

The event stays exactly at its original window under every sufficiently small data-preserving perturbation if and only if $V$ contains all three rows
$$
F_3(r),\qquad A_1(x_1)-s_1 F_1(r),\qquad A_2(x_2)-s_2 F_1(r).
$$
Indeed these rows suffice by branch uniqueness. They are independent by the preceding rank proof, so three tailored scalar contrasts are necessary and sufficient when designed from the known event. Other windows cannot supply a missing row.

For necessity, if containment fails, choose a finitely supported data-preserving direction with nonzero residual vector $(a,d_1,d_2)$ by column rank. First vary the four spatial slopes $P=F_3'(r),Q=F_1'(r),S_i=A_i'(x_i)$ independently near their original values while keeping all measured and event values fixed. This is possible because differentiating each cosine polynomial in the ordinate gives the spatial derivative row times its positive position divided by the ordinate, after stripping the Gaussian. Independence modulo constants gives independent sine polynomials. In a relation with value rows, strip the slowest Gaussian and divide by the ordinate. The Landau mean-square argument kills the sine terms, then the undivided relation kills the value terms. Repeat across windows and select a finite minor.

At such a perturbed base, differentiation along the chosen direction at the original window gives
$$
\dot r=-a/P,\qquad \dot x_i=(s_i Q\dot r-d_i)/S_i .
$$
Use the event function $J=x_1^2+x_2^2-2r^2$ for a tie and $J=x_1-x_2$ for a handoff. Both partials in the crossing positions are nonzero. If $\dot J$ vanished for all nearby slope choices, varying each $S_i$ separately would force both numerators to vanish identically. Varying $Q$ then gives $a=d_1=d_2=0$, a contradiction. Thus arbitrarily near the original law there are data-preserving perturbations moving the event in either direction by transversality.

For individual normalized cosine readings the sharp counts in chronological order are $6,8,6,8$. Start with $r,3r$ and include the positive harmonics of each table entry, namely $x,3x,5x$ for level five, $2x,4x,6x$ for six and $x$ for one. At each event the listed frequencies are pairwise separated by more than $0.001$ in scaled coordinates. This follows by repeating the interval Newton and branch tests over the four event brackets with cutoff 512. Every listed frequency occurs with nonzero coefficient in some required row, so omitting it violates containment. Conversely the listed readings span all three rows since the constant coefficient is fixed by vanishing at the original law. Thus fixing all four events takes 28 individual readings or 12 tailored contrasts in this local design.

### Sharp local amplification {#ou-prime-amplification}

Measure absolute error in $b$ against the maximum absolute change of the three residuals divided by mass, or of the individual normalized cosine readings. Keep all sampling positions and windows fixed. Write $J_b$ for the total derivative along the unperturbed crossing branches with respect to window parameter $b$. Set
$$
W_i=J_{x_i}/S_i,\qquad B=\sum_i s_i W_i,\qquad
R=(J_r+BQ)/P,\qquad L=F_0/|J_b|.
$$
The sharp local constants for these two data norms are respectively
$$
K_c=L\left(|R|+\sum_i|W_i|\right),\qquad
K_f=L\left(|3R/4-B|+|R|/4+\sum_i m_i|W_i|\right),
$$
where $m_i=11/16$ at level six and $m_i=1$ otherwise. In chronological order the 100-bit interval tests give
$$
\begin{array}{c|cc}
 & K_c & K_f\\
1&(8931,8951)&(9145,9166)\\
2&(1206,1209)&(760,762)\\
3&(1176,1179)&(704,706)\\
4&(1655,1659)&(1121,1124)
\end{array}
$$

Indeed the event displacement differential is $(Ra+\sum_i W_i d_i)/J_b$ by the preceding formulas. For the normalized residuals multiply the coefficients by mass. In the individual readings the shared fundamental contributes $3R/4-B$ before this factor, the third harmonic contributes $R/4$, and the other terms have disjoint support. Their nonconstant binomial coefficients sum to one except at level six, where the constant uses $5/16$.

For either data vector $z$ of changes the absolute displacement is bounded by $(K+O(\|u\|_\infty))\|z\|_\infty$ with its corresponding constant. To see uniformity even for near cancellations, solve the three root equations and the event equation jointly in the four positions including the window. At the original positions the perturbed residual vector is the perturbed mass times the three normalized residuals, with zero event entry. Integrate the Jacobian on the segment to the perturbed solution. Its inverse differs from the original inverse by $O(\|u\|_\infty)$ by Gaussian domination, smooth dependence and $P S_1 S_2 J_b\ne0$. Finally the full row rank realizes the maximizing coefficient signs by finite weight variations to first order. This proves sharpness for local law perturbations.

### A common precision budget {#ou-prime-budget}

Consider the linearized experiment. Let $z$ collect changes in distinct normalized cosine readings, grouped by window. The four event differentials $v_e\cdot z$ have disjoint supports. Allow measurement rows $\|a_j\|_1\le1$ with positive precisions $\sum_j p_j=N$. The error model is a weighted Euclidean ball. The optimal worst absolute event error satisfies
$$
\inf\ \sup_{\sum_j p_j(a_j\cdot z)^2\le1}\ \max_e |v_e\cdot z|
=\sqrt{\sum_e K_e^2/N},\qquad K_e=\|v_e\|_1 .
$$

Indeed put $t_e=\sum_j p_j(a_j\cdot\operatorname{sgn}v_e)^2$ with signs zero off support. Then $\sum_e t_e\le N$ by disjointness and row normalization. Testing each sign direction gives the lower bound $\max_e K_e/\sqrt{t_e}$, infinite if any denominator vanishes. The Landau rank argument permits all such infinitesimal changes. Allocate $N_e=NK_e^2/\sum_f K_f^2$ to event $e$, split proportionally to the absolute coefficients among its individual readings. Cauchy–Schwarz gives equality.

Twelve designed contrasts attain the same bound while retaining exact local identification. In each three-dimensional residual row space complete $v_e$ to a basis with $u,w$. Split it into $v_e/3+\delta u,v_e/3+\delta w,v_e/3-\delta(u+w)$. The interval checks give nonzero coefficients throughout the event support, so for small positive $\delta$ these independent pieces have matching signs. Their norms sum to $K_e$. Normalize each by its norm and split $N_e$ in proportion to those norms. The same inequality applies.

At $N=1$ the optimum lies in $(9272,9292)$ with $0.9727<N_1/N<0.9730$. Restricting instead to the original three residual rows per event, each normalized by its coefficient norm, replaces $K_e$ by $L(|R|+\sum_i(1+m_i)|W_i|)$ because the residual coordinates are independent. The corresponding optimum lies in $(13822,13852)$. These bounds concern the stated local budget model.

### A finite perturbation radius {#ou-prime-finite-radius}

Let $\tau=\|u\|_\infty/10^{-10}\le1$. Around each original event take radii $(10^{-6},10^{-6},10^{-6},10^{-5})$ in $(r,x_1,x_2,b)$ and use the maximum norm scaled by those radii. Each box contains exactly one solution of the corresponding four equations. Its window displacement satisfies
$$
|\Delta b_e|\le 1.37\cdot10^{-6}\tau,\qquad
|\Delta b_e-(1+\theta_e)v_e\cdot z|\le3.84\cdot10^{-8}\tau ,
$$
where $\theta_e$ is the relative mass change at the original window, so $|\theta_e|\le10^{-10}\tau$. For either optimal design above, $|v_e\cdot z|$ is bounded by $9292\sqrt{\sum_j p_j(a_j\cdot z)^2/N}$. This certificate is local to the four boxes.

Take the three unnormalized residuals followed by $J$ as system $G$. Enclose its Jacobian $A$ over the enlarged position and window intervals, multiplying each finite weight by $[1-10^{-10},1+10^{-10}]$ and enlarging the tail by the upper multiplier. Use the inverse $C$ of the midpoint matrix. The replay verifies $\|I-CA\|<0.014$ and $\|CG(y_0)\|\le0.135\tau$ at the original event $y_0$, using component bounds $F_0\|u\|_\infty(1,2,2,0)$ with original mass. It repeats first-root and recovery exclusions and strict inactive tests throughout the enclosures. Thus the iteration $y\mapsto y-CG(y)$ contracts into the box and gives scaled displacement at most $0.135\tau/0.986$.

Both the inverse of the integrated perturbed Jacobian and the original inverse, applied to the same initial residual, differ from the preconditioned residual by at most $0.014\cdot0.135\tau/0.986$ in scaled norm. Subtract the two solutions of these linear systems and restore the window scale. The negative original inverse gives the linear reading formula multiplied by the perturbed-to-original mass ratio, proving the second bound.

The same boxes give a quadratic refinement.
$$
|\Delta b_e-(1+\theta_e)v_e\cdot z|\le c_e\tau^2,\qquad
(c_1,c_2,c_3,c_4)=(1.25\cdot10^{-9},9.5\cdot10^{-11},8\cdot10^{-11},9.3\cdot10^{-11}).
$$

In the first three scaled rows the initial shift bound plus $0.137$ times the defect row sum is below $0.017$. Thus the spatial and window displacements are bounded by $X\tau,Y\tau$ with $X=1.7\cdot10^{-8},Y=1.37\cdot10^{-6}$. For each numerator let $D$ with subscripts denote absolute termwise derivative bounds over the box, covering original and perturbed weights. Use the product rule with the first two phase derivatives of the cosine power bounded by $k,k^2$. For moments through order four the fourth-moment tail suffices, obtained as before with polynomial $a^6+6a^4+24a^2+48$.

Expand the perturbed equations in position about the original event, retaining the original Jacobian. The derivative change at the center and the second-order remainder together cost at most the following per numerator, after factoring out $\tau^2$.
$$
10^{-10}(X D_x+Y D_b)+(X^2D_{xx}+2XYD_{xb}+Y^2D_{bb})/2.
$$
Sum these bounds within each residual. For the event equation use $4X^2$ at ties and zero at handoffs. Applying the entrywise absolute preconditioner to this vector, taking the scaled maximum norm and multiplying by $10^{-5}/0.986$ bounds the window component after inversion of the original Jacobian. The replay verifies the four constants above.

### Excluding additional events {#ou-prime-global}

For any fixed sequence of relative weight changes with $\|u\|_\infty\le10^{-10}$ there are exactly two distance ties and two changes of active recovery level on $[1,80]$. The four local solutions above exhaust them.

Repeat the heat cover with cutoff numerator 8300 below $28$ and 9000 thereafter. Write $E$ for the second-moment tail bound plus the midpoint allowance. Increase the radius for each of $C,C_t,C_{tt}$ by
$$
10^{-10}(A_0+A_1+E).
$$
Indeed $v^d e^{-Hv^2}\le1+v^2$ for $d=0,1,2$, and on the omitted tail each is bounded by $v^2$. The heat identity still holds because each multiplier is independent of the window.

The replay checks the first root, retained minimum and recovery exclusions across 95 blocks. In block coordinates the squared difference decreases strictly in $H$ on $[28,29]$ and increases strictly on $[77,78]$. The unnormalized sixth-level slack at the competing crossing decreases strictly on $[55,56]$ on the left and $[66,67]$ on the right. Each block therefore admits at most one event of its stated type. The earlier local certificates supply existence. Elsewhere the strict signs exclude further events. In the left handoff block the fifth candidate already gives a negative squared difference and moving left only decreases it. In the right handoff block both candidates give negative differences. Positive rescaling at block boundaries preserves all signs.

### A common set of seven angles {#ou-prime-seven}

In the commuting planar model put $c_j=C(j\sigma x)$ at each window, with the fixed relative weight changes above. For $0.99995\le b\le1.00005$ and $x$ in any of $[1.818,1.826],[1.9406,1.9408],[2.060,2.068]$, use the even twelve-point Fourier inversion
$$
w_k=\frac{1+2\sum_{j=1}^5 c_j\cos(\pi kj/6)+(-1)^k c_6}{12},\qquad 0\le k<12.
$$
At cutoff 8192 the interval replay gives $2\sum_{j=1}^5|c_j|+|c_6|<0.64$ including the perturbed tail. Thus every weight exceeds $0.03$. Merge opposite angles for real overlaps. Draw one of $k\pi/6$ for $0\le k\le6$ once for all six slots and add the independent mask shifts. Fourier inversion recovers all seven cosine moments including mass, hence the entire real overlap table for each fixed mask. This statement concerns planar observations only.

Seven is minimal among fixed angles with adjustable probabilities on even one open window interval at fixed $x>0$. Indeed $1,c_1,\ldots,c_6$ are linearly independent as functions of $b$. A relation would extend to all positive windows by real analyticity, since the Gaussian sums converge locally normally near every positive window. As $b$ tends to infinity the lowest ordinate $\gamma_1$ dominates, so the same linear combination of $\cos(jb x\gamma_1/1024)$ tends to zero. This periodic polynomial must vanish identically. The observation curve therefore has affine dimension six. Even a countable fixed catalogue with adaptive selection of at most six angles cannot suffice, since each such affine span meets the curve only at isolated parameter values. A single fixed probability law on fixed angles gives a constant vector and cannot work across the interval.

### One rational preparation {#ou-prime-rational-preparation}

Use the [signed bilateral group](appendix-a-rational-orthogonal-gates.md) of 288 native actions. All Hurwitz pairs occur since the 24 squared pairs have kernel the two common signs. Set $v=(1+i+j+k)/2$ and $T(q)=iq\bar v$. Then $T^6=-I$ and, starting at $1$,
$$
\langle 1,T^m1\rangle
=\cos(m\pi/2)\cos(m\pi/3)+\sin(m\pi/2)\sin(m\pi/3)/\sqrt3
=\alpha\cos(m\pi/6)+(1-\alpha)\cos(5m\pi/6),
\quad \alpha=(1+1/\sqrt3)/2.
$$
This follows by taking the scalar part. For the seven folded probabilities $p_k$ above, draw one power $T^k$ for all slots. Multiplication of the angle index by five modulo twelve followed by folding exchanges only indices one and five. Keep the other probabilities and replace the exchanged pair by
$$
\frac{p_1+p_5\pm\sqrt3(p_1-p_5)}2
$$
with plus for one. Both exceed $0.095$ throughout the three boxes by direct interval evaluation. This inverts the two-mode mixture exactly. Apply $T^6$ at masked selected slots. Orthogonality reduces every overlap to a signed power difference, giving the full averaged real table with one common rational preparation. The sampling probabilities may be real and depend on the clock. No matching of intermediate trajectories is assumed.

### Timing the twelve powers {#ou-prime-timing}

Use the [six-prime gate labels and constant-speed arcs](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md). Compile each power as a signed action on all inputs. Its shortest gate count is zero for the identity, three for $T^6$ and two otherwise. Require one common word length across powers, no waiting, and the same total duration on all inputs $T^j1$. The least length becomes four, achievable with total arc $10\pi/6$. Requiring all intermediate gate boundaries to coincide raises it to five, with 20 common duration profiles.

Here is the finite enumeration. Store a pair of doubled Hurwitz units modulo simultaneous negation. Starting at identity multiply on the left by each of the 64 pairs at every step. Breadth first search visits 288 actions. For each transition compute the six overlaps of the old and new images of the first six orbit points, since the others are antipodes. Map $1,1/2,0,-1/2,-1$ to $0,2,3,4,6$ in arc units $\pi/6$. Retain each action and cumulative six-vector through depth three. No constant vector is then available for every power. For synchronized legs discard nonconstant transition vectors and retain the entire sequence of common entries. At depth four no profile is shared by all powers, though each power has a profile summing to ten. At depth five the shared profiles include $(2,2,2,3,3)$. These recursions are exhaustive since the current action determines all successor costs.

Even this last profile allows the identity words $(6006,1001,1001,1,5005)$ and $(5,5,30,1,5005)$ in execution order. From $1$ their first boundary readings $qi\bar q$ are $-j$ and $-k$. Synchronized endpoints and clocks therefore leave an intermediate Hopf distinction.

### Two intermediate observations {#ou-prime-samples}

Fix profile $(2,2,2,3,3)$ and supply the signed final power as side information. Exactly 160 words meet the profile on the cyclic orbit and end at one of the twelve powers. Two fixed intermediate times suffice and are necessary for identification by full Hopf directions. The only possible pair of legs is the second and fourth.

Write $Q(p)=pi\bar p$. On a leg from $p$ to $q$ sample the normalized direction of $ap+bq$ with positive coefficients. The known length fixes the denominator. The numerator satisfies
$$
Q(ap+bq)=a(a-b)Q(p)+abQ(p+q)+b(b-a)Q(q).
$$
Thus both endpoints and the midpoint determine every reading on a leg. Enumerate the words by retaining every prefix with the required next arc on all six non-antipodal representatives. Group by final power and the three readings per chosen leg on all representatives. No single leg and no pair except legs two and four gives 160 classes. Even on these two legs, using one fixed representative throughout gives only 140 classes for indices zero and three and 158 for the others.

For both legs choose $a:b=1:2$ and use preparations $1,T(1)$. The formula gives all 160 classes. The ratio specifies vector coefficients, with the sampling time determined by constant speed. Sampling both midpoints instead gives only 152 classes even on the whole orbit.

The final power need not be supplied. Drop its index from every key and retain only observed Hopf directions. The largest class count for a single complete leg is 44, and for any pair other than the second and fourth it is 128. For the second and fourth together one fixed orbit input gives 96 or 148 classes even with complete leg data. Yet the same two preparations at the same two times distinguish all 160 words.

In these twelve scalar coordinates the minimum pairwise maximum-norm distance is $3/7$. For each doubled endpoint pair $P,Q$ evaluate the Hopf numerator at $P+2Q$, dividing by its squared norm, 28 on leg two and 20 on leg four. Exact comparison of all 12720 pairs gives the stated distance. Hence arbitrary coordinate errors strictly below $3/14$ allow unique nearest decoding. At equality the coordinate midpoint of a closest pair is ambiguous when reports need not be unit vectors.

### Optimal placement for the two preparations {#ou-prime-placement}

Keep $1,T(1)$ and the two fixed sampling times as design variables only in their positions along legs two and four. The largest minimum coordinate separation is $1/\sqrt3$. Use endpoint weights $1:(1+\sqrt3)$ on leg two and $1:2$ on leg four. The sharp strict error threshold becomes $1/(2\sqrt3)$.

Indeed put $t=b/a$ on leg two and $D=1+t+t^2$. Three pairs identical throughout leg four have respective maximum coordinate differences on leg two
$$
t^2/D,\qquad |1-t^2|/D,\qquad (1+2t)/D.
$$
The first is at most $1/3$ for $0\le t\le1$. For $t\ge1$ the second increases and the third decreases. Their intersection forces the unique optimal second-leg ratio $t=1+\sqrt3$.

For attainment the replay groups all word pairs into 1249 constraints after dropping duplicate and sign-reversed coordinate polynomials within each leg. At the proposed ratios each constraint contains a numerator of absolute value at least $3+2\sqrt3$ on leg two or $5/\sqrt3$ on leg four, with denominators $6+3\sqrt3$ and $5$ respectively. Signs in the quadratic field are tested by integer squaring after checking the signs of the two terms.

### Changing the preparation pair {#ou-prime-preparation-pairs}

Index orbit representatives by $T^j(1)$ for $0\le j<6$. Even the entire orbit cannot improve the two-time separation $1/\sqrt3$. Three pairs indistinguishable on leg four give upper bounds
$$
|1-t^2|/D,\qquad (1+2t)/D,\qquad (t^2+2t)/D.
$$
The last two exchange under reciprocation, so the previous upper bound for $t\ge1$ suffices.

Of the fifteen preparation pairs, twelve attain this bound. Use the previous ratios except for $(1,2),(4,5)$ where both ratios are reciprocated. The pair $(0,3)$ leaves a collision throughout both legs. For $(1,4),(2,5)$ a further witness identical on leg four bounds separation by $2t/D$. Intersecting with $|1-t^2|/D$ gives maximum possible separation $2/(1+2\sqrt2)$, attained at second-leg ratio $1+\sqrt2$ and fourth-leg ratio $2$. The replay checks each pair by the same signed polynomial comparison, using the quadratic field of the chosen ratio.

### Feedback in chronological order {#ou-prime-feedback}

Even with all orbit preparations, choosing the second time from the first noisy report cannot raise the sharp strict coordinate error threshold $1/(2\sqrt3)$ for two chronological samples. Reports may have arbitrary coordinate errors and need not lie on the sphere.

Group words by the full first sampled leg, using both endpoints and its midpoint. Call a union of groups ambiguous if every allowed second leg has two distinct words in the union agreeing throughout that leg. The pair may depend on the leg. For each starting leg except the second, enumeration gives an ambiguous single group even with the starting leg itself and every later leg allowed.

For a start on leg two, enumerate pairs of groups whose union is ambiguous even allowing all five legs. The three whole-orbit bounds above each occur as the distance between two such groups at the first time. Hence for any first position some ambiguous union admits the same first report within $1/(2\sqrt3)$ of every member, by taking the coordinate midpoint. Whatever second time the rule selects, two members then agree exactly. The fixed schedule already attains the strict threshold.

### Feedback with replay {#ou-prime-replay}

Allow the same word to be replayed at an earlier time. The sharp strict coordinate error threshold rises to $1/2$. Use the three preparations indexed by $0,1,3$. At the fourth midpoint the 32 distinct full fourth-leg classes have pairwise maximum-norm distances at least one. Decode the class, then sample the second midpoint for the 28 classes where its minimum distance is at least one. In the remaining four use the start of leg two, again with minimum distance at least one. Each nearest decision is unique for errors strictly below the threshold.

For optimality even with all preparations, a first query on leg one, three or five has an ambiguous single group allowing every replay leg. The earlier leg-two obstruction also allowed every leg. For leg four the enumeration supplies two ambiguous unions of two groups each. At endpoint weight ratio $1:t$ their respective intergroup distances are
$$
\frac{\max(2,2t)}{1+t^2},\qquad\frac{\max(2t,2t^2)}{1+t^2}.
$$
For $t\ge1$ the first is at most one and for $0\le t\le1$ the second is at most one. Taking the coordinate midpoint again prevents guaranteed identification at equality.

### Replay with two fixed preparations {#ou-prime-replay-two}

Keep the same pair of orbit inputs for both queries. The best strict coordinate error threshold over such pairs is $1/(2\sqrt2)$. Three fixed orbit inputs are therefore necessary to reach $1/2$.

Only a first query on leg four can improve the chronological bound, since the other obstructions already allow every replay leg. For each of the fifteen input pairs, grouping by its projected fourth-leg data gives two groups with ambiguous union whose first-report distance is
$$
\frac{\max((1-t)^2,|1-t^2|)}{1+t^2}=\frac{|1-t^2|}{1+t^2}.
$$
The previous whole-orbit obstructions still apply after projection and give a second upper bound on the distance of an ambiguous pair of groups, $2t/(1+t^2)$. The squares of these bounds sum to one, so the midpoint argument applies at the claimed threshold.

Use indices $0,2$ and first sample leg four at $t=1+\sqrt2$. The 32 groups have pairwise distances at least $1/\sqrt2$. For each decoded group choose the first of the start, midpoint and end of leg two with within-group minimum distance at least $1/\sqrt2$. Exact enumeration verifies existence for every group. For the first test the denominator is $4+2\sqrt2$ and the required absolute numerator is $2+2\sqrt2$. The replay comparisons use squared rational coordinates.

### Changing inputs on replay {#ou-prime-changing-inputs}

To reach the strict threshold $1/2$ the sharp worst-case input counts are three on the first query and two on replay. Indeed the preceding fifteen fourth-leg obstructions persist when grouping by the first pair but testing ambiguity on the full orbit. Hence even unlimited orbit inputs on replay leave the first-pair threshold at $1/(2\sqrt2)$. Conversely, after the three-input fourth midpoint has identified the class, each of the 32 classes admits a pair and a choice among the start, midpoint and end of leg two giving minimum distance at least one.

For the remaining lower bound, one eight-word class agrees throughout leg four on the entire orbit. With any one replay input every other leg except the second has a collision within this class. On leg two write the vector weights as $1-u,u$. Divide $[0,1]$ into 64 equal parts. For each input and each part, enumeration finds a pair whose three absolute coordinate differences stay strictly below one. For each numerator difference the common denominator plus and minus that difference have strictly positive quadratic Bernstein coefficients on the part. These are the symmetric bilinear form evaluated on the two endpoint weight vectors in all three unordered combinations. Thus a common noisy replay report is possible with errors strictly below half, ruling out a single replay input.

### A single feedback bit {#ou-prime-feedback-bit}

For this profile the two replay preparations can be fixed in advance. A distinct pair of indices from $0,\ldots,5$ works at the strict threshold $1/2$ exactly when the indices have the same parity. In particular the initial triple $0,1,3$ already contains the usable pair $1,3$.

For each of the six same-parity pairs and every fourth-leg class, exact comparison gives minimum coordinate distance at least one at the start or midpoint of leg two. Send one bit selecting a successful time. No feedback bit would give a fixed two-time schedule, excluded by the whole-orbit bound. For each of the nine mixed-parity pairs the enumeration finds a fourth-leg class with collisions on every other leg except the second and verifies the preceding Bernstein obstruction on leg two for all six reported coordinates. That class agrees throughout leg four even on the full orbit. Together with the earlier obstruction to starting elsewhere this rules out every mixed-parity pair.

### All synchronized profiles {#ou-prime-profiles}

Allow all six orbit representatives at the first time. Fix the replay pair before observing, but choose its sampling time from the first report. At strict coordinate error below $1/2$, the following list is exhaustive. Each profile has 160 words, the digits give arc lengths in units of $\pi/6$, and 02 denotes indices zero and two. Exactly six profiles obey the parity criterion.

| Profiles | Successful replay pairs |
|---|---|
| 22233, 22323, 22332, 22333, 23223, 32223 | 02, 04, 13, 15, 24, 35 |
| 23232, 23233, 23322 | $\varnothing$ |
| 23323, 32232, 32233, 32322, 32323 | 03 |
| 23332, 32332, 33222, 33223 | 12, 45 |
| 33232, 33322 | 03, 12, 14, 25, 45 |

For each possible first leg group by its complete traces. For sufficiency test endpoint coefficient ratios $1:0,1:1,0:1,1:2,2:1,1:3,3:1$. A collection of groups can share one first report exactly when all pairwise coordinate distances in maximum norm are below one, by taking the midpoint of each coordinate range. Recursively include or omit each group, retaining only compatible groups on inclusion. Each possible collection must admit one replay boundary or midpoint separating every pair of candidate words by at least one.

For exclusion divide each leg into sixteen equal cells of the normalized endpoint weight. Use the preceding Bernstein test to certify strict distance below one throughout a cell. For every first cell find a collection compatible throughout it such that on every replay cell some pair of words in the collection stays strictly below unit distance on the fixed replay inputs. The pair may vary by cell. This rules out arbitrary replay times. The integer replay checks that the two tests decide all 300 cases.

### Minimum first-query inputs {#ou-prime-first-inputs}

At the same strict error threshold $1/2$, all admissible replay pairs for a given profile share a minimum-size first input set. For 22233 take 013. For 22332, 22333, 23223, 23323, 23332, 32232, 32233 and 33232 take 0123. For every remaining profile with an admissible pair take 012. Thus 31 of the 59 admissible combinations require three inputs and 28 require four.

Repeat the preceding compatibility test using only those coordinates at the first query. For the lower bound repeat the cell exclusion with every first input set one smaller, keeping the replay pair unchanged. Full-leg groups can still be used because their members remain identical on projection. Every smaller set is excluded by extension to a tested set. In particular 22233 and 23223 have equal total time and the same admissible replay pairs, yet the latter requires one more first input.

### Selecting a pair after observation {#ou-prime-pools}

Observe every input in a common pool at the first time. Then select a replay pair from the pool and a time based on the report. With strict coordinate error below $1/2$, all twenty profiles now work, including 23232, 23233 and 23322 where no fixed pair suffices. Minimum pools are as follows.

| Profiles | One minimum pool |
|---|---|
| 22323, 32223, 32332, 33222, 33223, 33322 | 012 |
| 22233, 22332, 22333, 32322, 32323 | 013 |
| 23232, 23233 | 1245 |
| 23223, 23322, 23323, 23332, 32232, 32233, 33232 | 0123 |

For each compatible collection allow any one pair that separates it at a replay sample. In the exclusion test require the same first-report collection to defeat every available pair throughout the replay domain. Test all pools one smaller than the displayed sizes. This proves minimality by monotonicity.

Alternatively require every originally admissible pair to remain available after the same first observation. For the seventeen profiles with a nonempty list the minimum size is $\max(m,|U|)$, where $m$ is the fixed-pair first minimum and $U$ is the union of listed pairs. Both lower bounds are necessary. The replay verifies attainment by requiring a successful replay time for each listed pair on every compatible collection, with a common first time and a pool containing $U$.

**A common pool requires all six inputs.** Fix the pool before learning the profile, allowing the sampling strategy to depend on the revealed profile. For 23232 the exclusion test rules out each five-input pool omitting one of $1,2,4,5$. For 23322 it rules out each pool omitting $0$ or $3$. Every proper pool lies inside one of these six excluded pools for the corresponding profile. Conversely, the full pool can ignore the extra first readings and use the row of the table for the revealed profile.

**Three first positions are necessary and sufficient.** Use all six inputs. A position specifies a leg numbered from one and the endpoint weight $t=b/(a+b)$ for ratio $a:b$. Choose one position after learning the profile. This counts positions across profiles, with one first query per experiment. The replay remains adaptive.

| First position | Profiles |
|---|---|
| Midpoint of leg 2 | 23223, 23322, 23323, 23332, 32223, 32322, 32323, 32332 |
| End of leg 4 | 22332, 22333, 33222, 33223 |
| Midpoint of leg 4 | All eight remaining profiles |

The compatibility test succeeds at each specified position. For necessity, number the sixteen closed cells from zero on each leg. The continuous exclusion test rules out every cell outside the following windows. For 23223 retain only leg 2 with $7/16\le t\le9/16$. For 22233 retain only leg 4 with $7/16\le t\le9/16$. For 33222 retain leg 4 with $15/16\le t\le1$ and leg 5 with $0\le t\le9/16$. These necessary windows are disjoint even after identifying adjacent endpoints. Each therefore requires a separate position.

**Six elapsed times are necessary and sufficient.** Start the clock at zero and take one tick per $\pi/6$ of arc. The preceding schedule uses only $\{7/2,4,15/2,8,17/2,10\}$ after one adjustment. On 33232 the fourth leg starts at tick 8 and spans a right angle. Use $1:\sqrt3$ there to advance by $\pi/3$ and read at tick 10. The compatibility check compares $|u+v\sqrt3|$ with $64$ exactly by squaring and checking signs, where $u=x+3z$ and $v=4y-x-z$ for scaled differences $x,y,z$ in start, middle and end order.

For the lower bound subdivide each leg into 32 cells. In the order of the six ticks above take profiles 23223, 32223, 22233, 22323, 23232, 33322. Exclusion leaves only leg 2 for the first two and leg 4 for the rest. Each tick is the corresponding leg midpoint. On the odd entries of this list the leg angle is $\theta=\pi/2$ and the necessary window is $15/32\le t\le17/32$. On even entries it is $\theta=\pi/3$ with $15/32\le t\le20/32$.

In the frame centered at the arc midpoint the weighted vector has coordinates $(\cos(\theta/2),(2t-1)\sin(\theta/2))$. Thus the absolute displacement in ticks is
$$
\frac6\pi\arctan\bigl(|2t-1|\tan(\theta/2)\bigr).
$$
Using $\arctan x\le x$ for $x\ge0$, this is below $1/8$ on odd entries and below $3/10$ on even entries. Adjacent centers differ by at least half a tick, so the six windows are disjoint.

**The two minima cannot coincide.** For 33232 exclusion confines the first position to leg 4 with $15/32\le t\le26/32$. With only three positions the windows for 23223, 22233 and 33222 force it to share the position of 22233. Hence $15/32\le t\le17/32$, putting its time within $1/8$ of $19/2$. This misses all six necessary time windows. The original three positions attain seven times by adding $19/2$ to the six ticks. The adjustment above attains six times with four positions. Thus the optimal count pairs (positions, times) are $(3,7)$ and $(4,6)$.

**Minimum pools cost two more clock readings across the profiles.** Require each known profile to use a pool of minimum size. The optimal pairs become $(3,9)$ and $(4,8)$. In both constructions use the minimum pools displayed above and replace every leg 4 endpoint query by the midpoint of leg 5. The compatibility test succeeds in all twenty cases, including both choices on 33232.

For 22332 and 22333 test every three-input pool, restricting replay pairs to that pool. Exclusion leaves only leg 5 with $15/32\le t\le17/32$. Both legs start at tick 10. The midpoint ticks are $11$ and $23/2$ respectively, with displacement below $1/8$ by the same angle bound. These windows are disjoint from each other and from the preceding six, which remain necessary by monotonicity. With three positions the extra window at $19/2$ for 33232 also remains necessary. This proves both lower bounds.

To recover either original optimum, enlarge 013 to 0123 on 22332 and 22333 alone. The replay verifies both original schedules with every other pool at its displayed minimum. Each enlargement is necessary in size, since leaving either profile at three inputs forces its own additional time window even if all other profiles use six inputs.

**First clock jitter.** Use all six inputs, strict coordinate error below $1/2$ and exact replay timing. For nine profiles the only possible first query is the indicated midpoint. Leg 2 is forced for 23223, 23322, 23323, 23332 and leg 4 for 22233, 23232, 23233, 32232, 32233. To exclude every other time, remove the midpoint from the two adjacent first-query cells on that leg. In each signed Bernstein inequality require strict positivity at the outer endpoint and nonnegative remaining coefficients. The outer basis weight is positive throughout the half-open cell. Keep replay cells closed. The exclusion test now covers the entire punctured domain.

The remaining eleven tolerate an unknown first-time displacement of at most $1/4096$ tick. Use leg 2 at $4:5$ for 32223, 32322, 32323, 32332 and leg 4 at $4:5$ for 22323, 33232, 33322. Use leg 4 at $1:2$ for 22332, 22333 and leg 5 at $2:1$ for 33222, 33223.

In the first compatibility test discard a pair only when a nominal coordinate gap exceeds one or two individually constant coordinates differ by one. Constancy follows by matching the quadratic numerator to a multiple of the denominator. Strict gaps are at least $1+1/976$ by the integer denominators. For a unit quaternion the Hopf image $q i\bar q$ changes by at most twice the arc displacement by the triangle inequality. Thus even different clock offsets in two candidate explanations reduce the gap by at most $2\pi/(3\cdot4096)<1/976$. Every discarded pair stays incompatible. The replay check succeeds for every remaining compatible collection.

**Independent jitter at both queries.** Exactly 32322 and 32323 tolerate positive timing uncertainty on both clocks under the same strict coordinate error. Each allows unknown offsets of up to $1/4096$ tick on both queries. Start on either leg 2 or leg 4 at $4:5$. For every retained collection the replay finds a pair and a leg at one of the ratios $4:5,5:4,1:2,2:1,1:3,3:1,1:1,1:4,4:1$ separating every two candidates by the preceding stable coordinate test. The same denominator bound applies. All these samples stay inside their legs under the offsets, since the smaller normalized endpoint weight is at least $1/5$ and the sine of either leg angle exceeds $1/2$.

For the other eighteen profiles run the exclusion test on open cells at both queries. For each sign require all Bernstein coefficients nonnegative and at least one positive. Every basis weight is positive in the interior. Any first timing interval of positive length contains an interior time, where the test supplies a common report. After that report fixes the replay pair and nominal time, any positive replay tolerance again permits an interior time with two indistinguishable candidates. Independence allows those two timing choices together. No assertion about failure at cell boundaries is needed.

**A common unknown offset gives the same classification.** Require both queries to stay in the time domain for all allowed offsets. Pick an offset inside its allowed interval putting the first query inside a cell. The common report for the finite obstructing collection satisfies strict inequalities, so by continuity it stays valid throughout a smaller open offset interval. Hold this report fixed. It determines a single replay pair and nominal time. Only finitely many offsets send that time to a cell boundary. Choose any other offset in the smaller interval. Both observations now use the same offset and the replay obstruction still applies. The two positive constructions already allow this restriction.

**Pools under timing uncertainty.** For either known profile 32322 or 32323 a pool tolerates positive jitter on both queries exactly when it contains at least one of 013, 023, 034, 035, 0125, 0145, 1234, 2345. Thus 21 of the 64 subsets work. For each listed triple the stable separation check succeeds on either leg 2 or leg 4 at $4:5$. For each listed quadruple it succeeds on leg 4 at $4:5$. Always restrict replay pairs to the pool. The open-cell test excludes every inclusion-maximal subset among the remaining 43. Ignoring extra inputs proves both monotonicity implications. The same classification holds for a common offset by the preceding continuity argument.

**Hidden profile.** Suppose the profile is either 32322 or 32323, with no duration signal and all queries confined to their common time domain. Exactly three adaptive queries suffice to recover both profile and word, even with independent jitter of $1/4096$ tick and strict coordinate errors below $1/2$.

The two catalogues have the same 160 distinct four-leg observation prefixes, matched by endpoint and middle data. Within 32322 group words by their entire fifth-leg data. The replay finds one group in which each earlier leg has a repeated whole-leg trace, possibly from different pairs. If queried first on leg 5, this group gives one report and no single further query separates it. If queried first on an earlier leg, take the corresponding repeated pair. A second query on leg 5 cannot distinguish that pair, while an earlier query cannot distinguish either member from its matched prefix in 32323. This lower bound holds even for exact observations on all six inputs.

Use pool 013. Query leg 2 at $4:5$ and replay a selected pair on the first four legs only. The stable separation test identifies the prefix. At tick 11 the final-leg ratios are $1:1$ and $\sqrt3:1$ respectively. For each matched pair the replay verifies a coordinate gap above $11/10$ on some input in the pool, bounding $\sqrt3$ between $1.732$ and $1.733$ in the scaled linear expression. Include that input in the last pair. The clock displacement bound keeps the gap above one, separating the two remaining words.

**Two inputs with a hidden profile.** Under independent timing jitter, a fixed pair admits a finite identifying schedule exactly when its indices have the same parity. For each of the nine mixed pairs, already within 32322 the replay finds two distinct words with coordinate gaps strictly below one throughout every open cell on every leg. At each adaptive query a permitted clock displacement can land inside a cell, where the two words admit a common report. This defeats any finite strategy.

For each of the six same-parity pairs take the midpoints of legs 1 and 3, the ratio $4:5$ on legs 2 and 4, and tick 11. Compare all $\binom{320}{2}$ pairs of candidates. The first four queries use the stable separation test. For any pair still unresolved the tick 11 check gives a gap above $1.001$ by the same radical enclosure. This exceeds one even after the worst timing loss $2\pi/(3\cdot4096)$. Thus five fixed queries suffice. The three-query lower bound still applies.

**Three fixed queries with three inputs.** Keep the hidden profiles 32322 and 32323 and the same timing and coordinate bounds. Fix a triple of inputs. Each query reads either two or all three, chosen in advance. For 013, 023, 034 and 035 exactly one query must read the whole triple at minimum. For the fourteen other mixed-parity triples the minimum is two. For 024 and 135 even three full readings fail.

Read the triple on leg 2 at $4:5$. On leg 4 at $4:5$ read 03 if present and the whole triple otherwise. At tick 11 read the unique same-parity pair. The stable separation check covers all candidate pairs for each mixed triple. For the lower bound form each cell graph by intersecting the edge sets for the inputs read. Keep the inclusion-minimal graphs separately for each input choice. With fewer full readings than claimed every choice of three graphs has a common edge. The same test fails to separate all candidates even with three full readings on either single-parity triple. The open-cell argument applies to independent and shared offsets.

**Adaptive triples.** All eighteen mixed triples allow three adaptive queries reading just a pair each time. The pair can change with the report. For 024 and 135 even three adaptive full readings fail.

For the construction use the preceding fixed times together with the midpoints of legs 1 and 3, ratio $5:4$ on legs 2 and 4, ratios $1:2$ and $2:1$ on leg 3 and final parameters $s\in\{1/4,1/2,3/5,2/3\}$. On the last leg test for a gap above $1.001$ by radical enclosure or two individually constant coordinates one unit apart. For each candidate set try every allowed time and pair. Join candidates not stably separated. Accept a choice if every maximal clique can be resolved with the remaining queries, starting from singleton sets at depth zero. Every actual report fits inside such a clique, so one can continue with its strategy. For the two single-parity triples the open-cell losing test at depth three succeeds even allowing full readings. The same arguments cover a shared offset.

**Fixed times with adaptive pairs.** Three pair readings at predetermined times suffice exactly for 013, 023, 034 and 035. Query tick 11 first, then replay leg 4 and leg 2 in that order, both at $4:5$. Apply the preceding clique recursion allowing only the three pool pairs at the specified time at each depth.

For each of the other fourteen mixed triples, attach to each open cell the three edge sets indexed by the available pairs. Discard a cell if another retained cell has a subset of its edges for every pair. This can only help the observer and leaves nine distinct tuples. Test all 729 ordered triples with repetition. A common edge even with full readings gives immediate failure. Otherwise use the losing recursion with the prescribed cell at each depth and all three pair choices. Every order fails. The two single-parity triples already fail with unrestricted timing.

**Chronological observations.** Without replay, no triple permits three pair readings, even with adaptive times and inputs. Count full readings in the worst case. The minimum is one for 013, 015, 023, 034, 035 and 234, and two for the other twelve mixed triples. The two single-parity triples still fail.

Track the earliest allowed leg and the remaining full readings in the clique recursion. Charge one for a full reading on each branch. For the lower bound allow any open cell in the current or a later leg, even allowing arbitrary order within a leg. Discard supersets of edge sets only within the same leg and input choice. For the upper bound use the preceding stable samples and advance to a strictly later leg after each query. These two tests agree on all twenty triples.

**Larger chronological pools.** Three adaptive pair readings in chronological order suffice exactly when the pool contains both 0 and 3 and at least two other inputs. For sufficiency add ratio $1:2$ on leg 1 and $s=117/500$ on the last leg to the stable samples. The strictly advancing recursion succeeds for all six four-element pools containing 03. For necessity, the relaxed recursion fails for 01245 and 12345, excluding every pool missing 3 or 0. The triple lower bound excludes the remaining smaller pools.

**A common chronological schedule.** Every qualifying pool can use leg 2 at $4:5$, leg 4 at $5:4$ and the last leg at $s=117/500$, in that order. The stable clique recursion succeeds on all six minimal pools with only the pair chosen at each step allowed to depend on previous reports.

Even with all six inputs available, fixing all three pairs in advance as well as the times fails. For the triple and larger-pool tests refine the 32 final cells at $117/500$, $1/3$ and $1/\sqrt3$. For each of the fifteen pairs retain the inclusion-minimal open-cell edge sets across all legs. These lists have 130 entries in total. Any three entries with repetition have a common edge. The corresponding two words admit common reports at all three queries by the open-cell argument, including for a shared offset.

**Feedback only at the last query.** On this common schedule read 03 twice. The following last-pair menus have minimum size for their pools even when the two preassigned pairs may vary.

| Pool | Last pair options |
|---|---|
| 0123 | 02, 13 |
| 0134 | 03, 04, 13 |
| 0135 | 01, 03, 35 |
| 0234 | 02, 03, 04 |
| 0235 | 02, 03, 35 |
| 0345 | 04, 35 |

Intersect the first two stable compatibility graphs. For every maximal clique a listed last pair separates all its members. A singleton menu is excluded by the fixed-pair result. For the four three-option rows, try all ordered choices of the first two pairs and all two-option menus. A sufficiently small negative common offset puts the three queries in cells 17, 14 and 7 of legs 2, 4 and 5 respectively, numbered from zero. The last query moves just left of the added division point. In the intersection of the first two open-cell graphs there is always a clique retaining an edge for each last option. Coordinatewise intersection gives two common reports on this clique. Either last choice therefore leaves ambiguity.

**Changing the schedule.** With three predetermined times and only the last pair chosen from feedback, four minimal pools admit binary feedback. Besides 0123 and 0345, use legs 2 and 4 both at $4:5$ and the final leg at $s=1/4$. For 0134 read 03 twice then choose 04 or 13. For 0235 read 03 then 02 then choose 03 or 25. The same stable clique test verifies both.

For 0135 and 0234 three options remain necessary. Intersect any two inclusion-minimal open-cell graphs for the preassigned readings. If this intersection shares an edge with every minimal full-pool graph, even observing the entire pool at the predetermined last time leaves ambiguity. Otherwise test every two final pair graphs from the minimal lists. In every case a clique in the intersection contains an edge of each final graph, possibly different edges. Its common first two reports therefore defeat either choice. Enlarging any graph preserves this obstruction. The argument covers shared offsets by moving all three times slightly into cell interiors together.

**Choosing the last time by feedback.** For 0135 and 0234 two options still fail when each specifies its own time and pair after the first two fixed readings, provided observations proceed chronologically. Retain minimal open-cell graphs separately for each pair and leg. For each choice of the first two graphs allow both final options independently anywhere from the later of the first two legs onward, with no order constraint inside a leg. In every case the first two graphs have a common clique containing an edge from each final graph. This suffices because the two common reports fix the chosen option. For a shared offset, avoid the finitely many cell boundaries for both potential final times and the first two times simultaneously.

**The first report alone cannot suffice.** For 0135 and 0234, even the entire first report cannot reliably select a fixed two-query continuation in chronological order. For each pool the replay checks 54 retained first graphs, keeping the leg and pair labels. Each has a clique with the following property. For every two subsequent choices on the same or later legs, some edge of the clique belongs to both subsequent graphs. The edge may depend on the continuation. Give the clique's common first report. Once that report fixes both later choices, the corresponding edge supplies two words consistent with the entire transcript. For a shared offset, continuity preserves the first report on an open interval, allowing the two later times to avoid cell boundaries. Thus a guaranteed three-query strategy on these pools must use information from the second report in selecting the last query.

**Two successive bits still fail.** For 0135 and 0234 the worst-case number of final options is exactly three even if the full first report can determine the second query and the two proposed final actions. For each of the 54 first graphs the replay finds a clique with the following property. For every allowed second graph and every two final options, the second graph restricted to that clique has a subclique containing an edge from each final graph. The subclique may depend on both options. Give the common first report, then use the subclique for the chosen second action and menu to give a common second report. Either final decision leaves ambiguity. With a shared offset preserve each report on a smaller open interval as above. The displayed three-option menus attain the bound.

**One bit with replay.** For any $e\in\{1,2,4,5\}$ use inputs $0,3,e$. Read 03 on leg 2 at $4:5$ and on leg 5 at $s=117/500$. Then replay leg 4, choosing between $4:5$ with inputs $0,e$ and $5:4$ with inputs $0,3$. Interchanging the weights reflects the sample about the arc midpoint. For each of the four choices of $e$, every maximal clique in the intersection of the first two stable compatibility graphs is separated by one of the two replay actions. This gives a single binary decision for both 0135 and 0234. The fixed-pair exclusion proves that zero feedback cannot suffice.

**Classification for triples with replay.** With two preassigned pair readings and one binary choice of a final time and pair, a triple works exactly when it contains 03. The symmetric replay above proves sufficiency. For every other mixed triple, intersect two minimal open-cell graphs for the first two readings and try every two minimal graphs for the last alternatives, with repetition and no leg ordering. In each case a clique in the intersection contains an edge from each alternative. For 012, 045, 123 and 345 the replay finds a single clique for each prefix containing an edge from every possible final graph. Even unrestricted feedback after two preassigned readings therefore fails for these four. For a shared offset keep both initial reports valid on a smaller open interval before avoiding boundaries for the selected final action.

**Three replay options.** The ten remaining mixed triples each require exactly three final actions. Read the indicated pair twice, first on leg 2 at $4:5$ and then on leg 5 at $s=117/500$. Each entry in the last two columns specifies one possible pair at the indicated replay position.

| Pool | Repeated pair | Leg 4 at $4:5$ | Leg 3 at $1:2$ |
|---|---|---|---|
| 014 | 04 | 01 | 01, 04 |
| 015 | 15 | 01, 05 | 15 |
| 025 | 02 | 05 | 05, 02 |
| 124 | 24 | 24, 12 | 24 |
| 125 | 15 | 15, 12 | 15 |
| 134 | 13 | 34 | 34, 13 |
| 145 | 15 | 15, 45 | 15 |
| 234 | 24 | 23, 34 | 24 |
| 235 | 35 | 23 | 23, 35 |
| 245 | 24 | 24, 45 | 24 |

For every row, each maximal clique in the intersection of the two initial stable compatibility graphs is separated by at least one listed replay action. The binary exclusion above proves minimality.

**Two successive binary decisions with replay.** For the four triples requiring early feedback, first read the indicated pair on leg 5 at $s=1/4$. The first bit selects a branch. Read its leading action, then use the second bit to choose one of the two actions in parentheses. A and B denote legs 2 and 4 respectively at $4:5$, and C denotes leg 3 at $1:2$. The digits specify the input pair.

| Pool | First pair | Branch 0 | Branch 1 |
|---|---|---|---|
| 012 | 02 | A02 (B01, B02) | C02 (A01, A02) |
| 045 | 04 | A04 (B04, B05) | C04 (A04, A05) |
| 123 | 13 | A12 (A12, B12) | A13 (B23, C13) |
| 345 | 35 | A35 (B34, C35) | A45 (B35, C35) |

Each first stable compatibility graph has 88 maximal cliques. For each clique at least one branch works. Restrict the branch's second observation graph to the clique. Every maximal clique of this restriction is separated by at least one of the two final actions. Thus the first decision can be made using the first report alone and the second using both reports.

**One decision after the first report.** Each of these four pools needs exactly three possible continuations when no later feedback is available. Start on leg 5 at $s=117/500$. Choose one column after the first report and execute both actions in it using the notation above.

| Pool | First pair | Choice 1 | Choice 2 | Choice 3 |
|---|---|---|---|---|
| 012 | 02 | A02, C02 | A12, C01 | A02, B12 |
| 045 | 04 | A04, C04 | A04, B45 | A45, C05 |
| 123 | 13 | A13, C13 | A13, B12 | A12, C23 |
| 345 | 35 | A35, C35 | A35, B45 | A45, C34 |

Every maximal clique of the first stable compatibility graph has a column whose two graphs share no edge within that clique. For necessity, for each minimal first open-cell graph and each maximal clique record the continuations that separate it, testing intersections of any two minimal graphs with repetition. No two continuations together cover all cliques. Indeed, for each proposed first continuation the lists for cliques it misses have empty intersection. Thus a single binary decision at the first report cannot suffice.

**One rule for all four pools.** Let $y$ be the unique index divisible by three, $x$ the other index of the same parity and $z$ the remaining index. Read $xy$ first. Up to column order the three continuations are
$$
(Axy,Cxy),\quad(Axy,Bxz),\quad(Axz,Cyz).
$$
For each maximal clique of the initial stable graph add the weights $1,2,4$ of the continuations that separate it, in the displayed order. For sums from one through seven every pool gives counts $(9,19,5,7,14,3,5)$, with zero uncovered cliques. This common distribution on 60 cliques does not establish graph isomorphism.

**An explicit isomorphism.** Write $b=(1+i+j+k)/2$, $T(q)=iq\bar b$ and $H(q)=qi\bar q$. Consider the isometries
$$
L(q)=iq,\qquad R(a+ui+vj+wk)=a-ui-wj-vk.
$$
Since $b^3=-1$, we have $L=T^3$. The images of $i,j,k$ under $R$ satisfy the quaternion multiplication rules, so $R$ is an automorphism. It sends $b$ to $\bar b$ and conjugates $T$ to $T^{-1}$. On orbit labels modulo six the two maps thus act by $r\mapsto r+3$ and $r\mapsto-r$. Antipodal representatives give the same Hopf image.

Conjugating a gate by $L$ conjugates its left factor by $i$. Conjugating by $R$ applies the automorphism to both factors. Both operations preserve the signed half-unit choices and the terminal powers. They transport each shortest arc at unchanged speed. If $H(q)=(X,Y,Z)$, then $H(Lq)=(X,-Y,-Z)$ and $H(Rq)=(X,Z,Y)$. These signed permutations preserve the error boxes and stable separation tests. Thus conjugation gives a bijection on words preserving the first graph and each continuation relation after relabelling. The identity, $R$, $LR$ and $L$ carry 012 to 012, 045, 123 and 345 respectively. The same transport applies to any sequence of queries at the same times, including adaptive replay.

**Completeness of the symmetry group.** Among round isometries of $S^3$ preserving the twelve-point orbit and sending each Hopf fiber into a fiber, the full group is $\{L^mR^e:0\le m<4,\ 0\le e<2\}$. Every member already preserves the gates and acts by a signed coordinate permutation on the Hopf image.

Indeed a round isometry preserves inner products and extends orthogonally by taking the images of an orthonormal basis. On the six antipodal classes the Hopf images in order are $i,-k,j,i,k,-j$. Hence the unique coincident pair 03 is preserved. Composing on the left by a power of $L$ brings the image of 1 to 1. The image of $i$ is then $\pm i$, so composing with $R$ if needed fixes $i$ too.

Only orbit points 1 and 2 by index have first two real coordinates $(1/2,1/2)$. Their last two coordinates are $(1,-1)/2$ and $(1,1)/2$. Fixing both points forces the identity. Swapping them negates only the $k$ coordinate. This reflection separates the equal Hopf images of $(1+k)/\sqrt2$ and $(i+j)/\sqrt2$, so it is excluded. Thus the eight maps exhaust the possibilities. Since $RLR=L^{-1}$ and $L^2=-I$, the group is dihedral of order eight and induces precisely the four permutations $r\mapsto\pm r+b$ modulo six with $b\in\{0,3\}$.

**Discrete compatibility suffices.** Keep orbit preservation but require equal Hopf images to remain equal only on the twelve orbit points. The unique coincident pair still gives the same normalization. The remaining reflection $F(a+ui+vj+wk)=a+ui+vj-wk$ sends $T^4(1)$ to $(-1+i+j-k)/2$, outside the orbit. Thus the group is still dihedral of order eight.

Gate preservation alone does not exclude this reflection. It reverses multiplication and commutes with conjugation, so it sends a gate with factors $(p,q)$ by conjugation to the gate with factors $(\overline{F(q)},\overline{F(p)})$. Both factors still range over the same eight half-units. Yet $H(FT(1))=H(FT^4(1))=j$ while the original images are opposite. Comparing the actions on $1,i,j,k$ also gives $FT^mF\in\langle T\rangle$ only for $m=0,6$ modulo twelve.

**Before observation.** The full round symmetry group of the orbit is dihedral of order 24. Compose any orbit symmetry with a power of $T$ to fix 1. The only orbit points orthogonal to 1 are $\pm i$. Composing with $R$ if needed fixes $i$ as well. The preceding argument leaves only the identity, since $F$ misses the orbit. Conversely the maps $T^mR^e$ act by $r\mapsto m+(-1)^e r$ modulo twelve. These 24 permutations are distinct and $RTR=T^{-1}$. On antipodal classes they give twelve permutations.

All 24 preserve the native gate set. Conjugation by $T$ rotates the two factors by conjugation with $i$ and $b$ respectively, giving signed coordinate permutations of their imaginary parts. The Hopf observation singles out the orthogonal pair 03 among the three pairs 03, 14 and 25. Its stabilizer requires $m\equiv0\pmod3$, explaining the reduction from 24 to eight.

**Varying the Hopf axis.** For a unit imaginary $u$ let $H_u(q)=qu\bar q$. Write $q_r=T^r(1)$. Two distinct antipodal classes have equal images exactly when $\bar q_r q_s$ commutes with $u$, equivalently when its nonzero imaginary part is parallel to $u$. Evaluating all fifteen products gives the following exhaustive list. Axis coordinates specify unoriented lines. The last column counts orbit symmetries preserving the coincidence relation.

| Axis | Coincident pairs | Order |
|---|---|---|
| $(1,0,0)$ | 03 | 8 |
| $(0,1,0)$ | 14 | 8 |
| $(0,0,1)$ | 25 | 8 |
| $(1,1,-1)$ | 01, 34 | 8 |
| $(1,-1,1)$ | 05, 23 | 8 |
| $(1,-1,-1)$ | 12, 45 | 8 |
| $(1,1,1)$ | 02, 04, 13, 15, 24, 35 | 24 |

Every unlisted axis has six distinct images and all 24 symmetries preserve that discrete relation. For the full fiber relation the answer depends on the line even then. The maps $T,R$ transport the axis by conjugation with $b$ and by $R$ respectively, up to sign. On lines these are a coordinate cycle and a transposition. Thus the action factors onto $S_3$ with kernel of order four. A symmetry preserves all fibers as a partition exactly when it fixes the axis line, as seen from the fiber through 1. A three-cycle fixes only the diagonal line. A transposition fixes a line when the exchanged coordinates agree or when they are opposite and the third vanishes. Hence the order is 24 on the diagonal, eight on the other transposition-fixed lines, and four elsewhere. On each listed axis the two stabilizers agree by inclusion and the counts above.

### Changing the observation equivalence changes the optimal axis

For the six representatives $q_0,\ldots,q_5$ put $p_r=H_u(q_r)$ and sort the absolute coordinates of the unit axis as $A\ge B\ge C$. Write $L=A+B+C$. If $\bar q_r q_s=h+v$ with imaginary part $v$, conjugating both images by $\bar q_r$ gives

$\|p_r-p_s\|^2=\|u(h+v)-(h+v)u\|^2=4(\|v\|^2-(u\cdot v)^2)$.

The seven lines above have doubled imaginary parts given up to sign by twice a coordinate vector or by a diagonal sign vector. Thus the three coordinate pairs have inner products $2u_j^2-1$. The remaining pairs realize all four values $((\pm u_1\pm u_2\pm u_3)^2-1)/2$ modulo global sign.

**Oriented readings.** The least squared chord is $\min\{4(1-A^2),3-L^2\}$. For $A^2\le1/2$, the inequality $1\le AL$ bounds it by one. For $t=A^2\ge1/2$, we have $L\ge\sqrt t+\sqrt{1-t}$ with equality exactly when $C=0$. The decreasing bound $4(1-t)$ and increasing bound $2-2\sqrt{t(1-t)}$ meet at $t=(5+\sqrt5)/10$. Hence the maximum is $2-2/\sqrt5$, attained precisely on the twelve lines of signed permutations of $(1+\sqrt5,2,0)$. The vanishing coordinate forces an antipodal pair.

**Unoriented readings.** Identifying $p$ and $-p$ gives squared chord $2-2|p\cdot p'|$. The largest absolute inner product is

$M=\max\{1-2C^2,AB+BC+CA\}$.

Indeed $2A^2-1\le1-2C^2$, and every diagonal inner product is a signed sum of the three products, with the positive sum realized. Fix $s=C^2$. The smallest possible $A+B$ occurs at $B=C$ since $B+\sqrt{1-s-B^2}$ increases up to $B=A$. As $AB+BC+CA=(L^2-1)/2$, its minimum is $s+2\sqrt{s(1-2s)}$. This increases strictly on $[0,1/3]$ because $\sqrt{1-2s}+2\sqrt s$ does. It meets $1-2s$ at $s=1/(5+2\sqrt2)$. Thus the largest minimum squared chord is $4/(5+2\sqrt2)$, exactly on the twelve lines of signed permutations of $(1+\sqrt2,1,1)$.

The same six states therefore admit positive separation under either convention, yet every oriented optimum gives zero separation after the extra identification. This conclusion uses only the finite orbit and the observation rule.

### One axis for both readings

Write $D,E$ for the oriented and unoriented minimum squared chords. For $0\le s\le s_* = 1/(5+2\sqrt2)$ require $E\ge4s$. The optimum of $D$ is attained at $C^2=s$. With $t=A^2$, put

$F(t,s)=3-(\sqrt t+\sqrt{1-t-s}+\sqrt s)^2$.

* For $0\le s\le1/11$, use the unique $t$ in $[(1-s)/2,1-2s]$ solving $4(1-t)=F(t,s)$. The optimum is $4(1-t)$.
* For $1/11\le s\le s_*$, take $t=1-2s$. The optimum is $F(1-2s,s)=2-2s-4\sqrt{s(1-2s)}$.

All maximizing lines are signed permutations of $(\sqrt t,\sqrt{1-t-s},\sqrt s)$. At the transition the ratio is $3:1:1$ and $(D,E)=(8/11,4/11)$.

To prove this, fix the actual value $r=C^2$. Then $D=\min\{4(1-t),F(t,r)\}$ and $E=\min\{4r,F(t,r)\}$. On the indicated interval with $s$ replaced by $r$, the first bound on $D$ strictly decreases while the second strictly increases as the two largest coordinates separate. At the left endpoint the first is at least two and the second at most one. At the right endpoint they are $8r$ and $F(1-2r,r)$. The latter decreases strictly from two to zero on $[0,1/3]$, meeting $8r$ at $r=1/11$. This proves uniqueness at fixed $r$.

The optimal value decreases strictly with $r$. On the crossing branch the common interval $[1/2,9/11]$ contains every crossing. At $1/2$ the first bound dominates, and at $9/11$ the second dominates since $F(9/11,r)\ge F(9/11,1/11)=8/11$. Throughout that interval increasing $r$ strictly decreases $F$ at fixed $t$ by bringing the two smaller coordinates closer. Thus the crossing moves to larger $t$. On the endpoint branch strict decrease was already proved. Hence $r\ge s$ forces the claimed upper bound. At $r=s$ the chosen solution has $F\ge4s$, by the crossing formula on the first branch and the definition of $s_*$ on the second. This gives feasibility and exhausts equality.

### A common prime clock before the sign quotient

Use the Gaussian ordinate law at the start of this chapter, with classical RH as the input to its prime interpretation. As an additional observation rule, rotate each vector around the same unit axis $n$ through $\pm h\gamma$ with equal sign probabilities independent of the ordinate. Average the vector before taking any sign quotient, without renormalizing. With $c=C(h)$ the clock correlation, Rodrigues' formula gives the mean operator $P_n+c(I-P_n)$, where $P_n=nn^\top$. Every difference or sum $v=p_i\pm p_j$ therefore has squared output length

$c^2\|v\|^2+(1-c^2)(n\cdot v)^2$.

Both lower bounds $c^2D,c^2E$ are attained for the same choice of $n$. Choose one minimizing difference and one minimizing signed difference, then choose a unit vector perpendicular to both in three dimensions. Thus the entire worst-case boundary scales by $c^2$, including the transition. At $c=0$ both worst-case margins vanish. Near zero lag, $c^2=1-h^2\mathbb E[\gamma^2]+O(h^4)$ by the finite Gaussian fourth moment. This quadratic loss concerns the averaged readout. Each individual common rotation preserves both distances exactly.

### Fixing the clock axis at $i$

Let $k=C(h)^2$. Before averaging, the six vectors are the three cyclic choices of $(x,\pm y,\pm z)$ with linked signs on the last two entries, for $u=(x,y,z)$. Averaging scales the last two entries by $C(h)$. Write $F=3-L^2$ and, for each cyclic choice, put

$$
J=4|z|\min(|x|,|y|)\mathbf1_{\{xy<0\}},\qquad
U=k(F+J)+(1-k)(|x|-|y|)^2,\qquad
V=U+4\max(0,-xy).
$$

The oriented and unoriented minimum squared distances after averaging are respectively

$$
D_i=\min\{4k(1-A^2),\min_{\rm cyc}V\},\qquad
E_i=\min\{4k(1-A^2),4C^2,\min_{\rm cyc}U\}.
$$

Indeed each pair with the same first coordinate gives the transverse difference and axial sum. Between two such pairs the transverse dot product ranges over $\pm kz(x+y)$. Taking its largest value, and replacing $xy$ by $|xy|$ only for the sign quotient, gives the formulas by expansion. At $k=1/159$ the normalized axes proportional to $(-6,-5,5)$ and $(6,5,5)$ give $E_i$ equal to $122/(159\cdot86)$ and $2/(159\cdot86)$ respectively.

**Oriented optimum for $0<k\le1/3$.** Take the unique $r\in[0,1)$ satisfying $(1+k)(1-r)^2=4k(1+r^2)$. An optimal axis is proportional to $(1,-1,r)$ and the optimum is $4k(1+r^2)/(2+r^2)$. Indeed some pair of coordinates has nonnegative product, so $D_i\le kF+(1-k)(A-C)^2\le(1+k)(A-C)^2$ since $F$ is the sum of the three squared gaps of the absolute coordinates. For $A^2\le1/2$, use $C\ge\sqrt{1-2A^2}$. The resulting increasing bound meets the decreasing within-pair bound at $A^2=1/(2+r^2)$. Larger values of $A$ cannot improve it. Substitution gives equality.

**Unoriented optimum near zero.** As $k\downarrow0$,

$\max_u E_i=\frac83 k-\frac{16}3 k^{3/2}+O(k^2)$.

For the lower bound normalize $(1,-(1-d),1-2d)$ with $d=2\sqrt k$. Before normalization the smaller adjacent cross bound is $6kd^2+4k(1-d)(1-2d)+(1-k)d^2$, exceeding $4k((1-d)^2+(1-2d)^2)$ for small positive $d$ by subtraction. The outer gap alone gives $(1-k)4d^2$ and the axial sum stays away from zero. Dividing the within-pair bound by $3-6d+5d^2$ gives the expansion.

Conversely the within-pair bound forces $A^2=1/3+O(\sqrt k)$ at any maximizer, hence all three magnitudes are $1/\sqrt3+O(\sqrt k)$. Thus $F=O(k)$ and $J\le4/3+O(\sqrt k)$. Each adjacent gap must be at least $2\sqrt{k/3}-O(k)$ by the formula for $U$ and the lower bound. Their mean coordinate magnitude is $L/3=1/\sqrt3+O(k)$, so $A\ge1/\sqrt3+2\sqrt{k/3}-O(k)$. The within-pair bound now gives the matching upper estimate.

### The second oriented branch

For $1/3\le k\le1$ put $\lambda=(1-k)/(2(1+k))$ and define

$$
N=1+(1-w)^2+\lambda^2w^2,\qquad
H=(3k-1)/2+2k\lambda+(1+k)\lambda^2/2.
$$

There is a unique $w\in[0,1]$ with $4/3\le N\le2$ satisfying

$4k(1-1/N)=(1+k)/2+Hw^2/N$.

The common value is the maximum of $D_i$. Normalize $(1,-(1-w),\lambda w)$ to obtain a maximizing axis. The branch starts at $w=0$ and ends at $1-w=(\sqrt5-1)/2$.

For the proof write $W=4k(1-A^2)$ and set

$X=kF+(1-k)(A-C)^2,\qquad Y=kF+(1-k)(B-C)^2+4C(kA+B)$.

At fixed magnitudes the best value is $\min(W,X,Y)$. The bound $X$ follows from a pair with nonnegative product, and $Y$ bounds the pair of smaller magnitudes for either sign. For $(A,-B,C)$ both occur and the remaining cross value exceeds or equals $Y$ since the difference is $(A-C)((1-k)(A-2B+C)+4(B-kC))\ge0$.

For $A^2\le1/2$ the earlier span bound gives at most $(1+k)/2$, attained at $(1,-1,0)/\sqrt2$. For $A^2\ge3/4$ we have $W\le k\le(1+k)/2$. In between, fix $A$ and increase $C$ from zero to $B$. Then $X$ decreases since $B+C$ increases, whereas $Y=2k+(1-k)(1-A^2)-2kA(B-C)+2BC$ increases. Their difference is

$X-Y=(A+B)((1-k)(A-B)-2(1+k)C)$.

They meet at $C=\lambda(A-B)$ since at the upper endpoint $A/B\le\sqrt6$ and $\lambda\le1/4$. This maximizes the smaller cross bound. Substituting $w=1-B/A$ gives $A^2=1/N$ and $X=(1+k)/2+Hw^2/N$ by expansion. On the indicated range $N$ decreases strictly with $w$ since $1-w\ge\lambda w$ there (already $N<4/3$ for $w\ge4/5$). Thus $X$ increases strictly while $W$ decreases from $2k$ to $k$. The endpoint inequalities prove the asserted unique crossing and global optimum.

### Unoriented signs and the upper half of the correlation range

For every $k$ the same sign choice $(A,-B,C)$ maximizes both margins separately at fixed magnitudes. For the unoriented margin the exact result is

$$
\max_{\rm signs} E_i=\min\{W,4C^2,X,P,Q\},\qquad
P=kF+(1-k)(A-B)^2+4kBC,\quad Q=kF+(1-k)(B-C)^2+4kAC.
$$

Indeed $P,Q$ bound the two adjacent cross values by the formula for $J$. Some pair has nonnegative product, giving the bound $X$. The displayed signs realize all three simultaneously.

For $1/2\le k\le1$ set $a=1+2/\sqrt{1+k}$. Then

$\max_u E_i=\frac4{a^2+2}$.

All maximizing axes are proportional to permutations of $(a,-1,1)$ up to overall sign, allowing arbitrary signs at $k=1$. To prove this, use

$E_i\le\min\{4C^2,(1+k)(\sqrt{1-2C^2}-C)^2\}$.

The second bound follows from $X\le(1+k)(A-C)^2$ and $B\ge C$. The increasing and decreasing bounds meet at $C=1/\sqrt{a^2+2}$, with equality requiring $B=C$ and $A=aC$. In units of $C^2$ the within-pair bound is $8k\ge4$, and $X=4$ in these units. Also $P\ge X$ and $Q\ge X$ since $4ka\ge(1-k)(a-1)^2$. For $k<1$ the two equal magnitudes must have opposite signs, since otherwise their cross value is only $2k(a-1)^2<4$ in the same units. At $k=1$ the unboosted value already equals four. For $k<1/2$ the within-pair bound at this candidate is strictly too small, so the displayed envelope cannot be attained.

### The adjacent interval

For $1/5\le k\le1/2$ put $b=\sqrt{1/k-1}$ and $t=b-1$. Let $\beta$ be the unique root in $(1,2)$ of $G(b)=b^7-5b^6+b^5+11b^4-22b^3+38b^2-32b+32$. Take the root $1<v\le2$ of

$(1+k)v^2-2ktv+2kt^2=4$.

Normalize $(1+v,-b,1)$ and denote the resulting magnitudes by $A_0,B_0,C_0$. The optimum equals $4C_0^2$ exactly when $b\le\beta$. Indeed $0\le t\le1$, so the quadratic increases from below four to above four on the indicated interval. In units of $C_0^2$, the bounds $W,4C^2,X$ all equal four. The other two bounds suffice precisely when

$(1-k)t(2v-t)\le4kb,\qquad (1-k)(v^2-t^2)\le4k(1+v)$.

The second inequality follows from $b^2(v^2-t^2)/(1+v)\le b^2(4-t^2)/3\le4$ by monotonicity in $v$ then $b$. The first holds at $t=0$ and otherwise requires $v\le t/2+2/(bt)$. Substituting this positive threshold into the quadratic minus four and multiplying by $4b^2t^2(1+b^2)$ gives $(b+1)G(b)$. The quadratic has just one positive root. Also $G(1)>0>G(2)$ and $(1+x)^7G(1+1/(1+x))$ has descending coefficients $(24,172,522,837,704,226,-56,-40)$, giving uniqueness by Descartes' rule.

Any competing axis reaching this value needs $A\le A_0$ and $C\ge C_0$ by the first two bounds. Thus the candidate squared magnitudes majorize the competitor's squared magnitudes by the first and second partial sums. Concavity of the square root gives $L\ge A_0+B_0+C_0$, while $A-C\le A_0-C_0$. Hence $X$ cannot increase, and equality forces the same magnitudes.

### Exact level selection below one third

For fixed algebraic $0<k<1/3$ evaluate the five homogeneous bounds at $(A,B,C)=(1,b,c)$ using $W=4k(b^2+c^2)$. Require each to exceed $z(1+b^2+c^2)$ with $0<c<b<1$. Strict feasibility is equivalent to $z$ lying below the optimum by continuity and density, even for boundary maximizers.

Project these eight polynomial inequalities first in $c$, then in $b$. At each step retain independent factors and take leading coefficients, discriminants and pairwise resultants of distinct irreducible factors involving the eliminated variable, discarding constants. Between successive real projection roots in $z$, sample one level, then one point per open sector in $b$ and likewise in $c$. Indeed over each open base cell the roots stay simple, ordered and finite by the projection tests. Signs are constant between them, and any strictly feasible fiber contains an open set so exceptional sections cannot be its only witnesses. Thus the endpoint of feasible levels is selected exactly by real root isolation.

At $k=1/10$ the optimum is the unique root in $(188674/1178383,170307/1063670)$ of

$1225912793125z^4-1329295714000z^3+516519509600z^2-84875915520z+4998806784=0$.

Over the rationals the two projections give 281 distinct final factors up to scaling. Only the displayed factor has a root in the closed bracket. Repeating the sector test at the rational endpoints gives feasibility on the left and infeasibility on the right.

### A certificate when the first adjacent bound binds

Suppose $0<k<1/3$ and a sorted unit triple $(A_0,B_0,C_0)$ gives $W=X=P=z>4k/3$ with $Q,4C_0^2\ge z$. Then the optimum is $z$ and these magnitudes are forced.

Indeed any competitor attaining at least $z$ has $A\le A_0$ and $C\ge\sqrt z/2>k$. If $C\ge C_0$ the majorization argument above applies. Otherwise write $d=A-B$. At fixed $C$ we have $P=d^2-2kCd+k(1+C^2)$, convex in $d$ on the interval from zero to the gap at $A=A_0$. The zero endpoint gives at most $4k/3$. At the other endpoint increase $C$ to $C_0$ keeping $A=A_0$. The derivative of $P$ is $2[d(C/B-k)+kC(1-C/B)]$, strictly positive before the endpoint since $C>k$ and $C<B$. Thus both endpoint values were below $z$.

In particular at $k=1/5$ let $\phi=(1+\sqrt5)/2$. The unit axis $(\phi,-1,\phi^{-1})/2$ gives $z=(5-\sqrt5)/10$, with $Q$ and $4C_0^2$ strictly larger by substitution. Both adjacent ratios of magnitudes equal $\phi$.

At $k=1/10$ the isolated quartic root $z$ instead gives $W=P=Q=z$. In the chart $(1,b,c)$ solve these equalities after multiplying $z$ by $1+b^2+c^2$. Lexicographic elimination in $b,c,z$ gives the quartic and two monic linear equations for $b,c$ over $\mathbb Q[z]$. Reducing the remaining inequalities modulo the quartic and counting roots on the bracket gives strict slack and $0.66944<b<0.66946$, $0.46827<c<0.46830$. Normalize $(1,-b,c)$ to get magnitudes $A_0,B_0,C_0$ for this case.

These magnitudes are unique. Again $A\le A_0$ and the convexity argument excludes $C<C_0$. Put $f(t)=kt+\sqrt{z-k-k(1-k)t^2}$. Since $z>0.16>k(1+A_0^2)$, completing squares in $P,Q$ forces $A-B\ge f(C)$ and $B-C\ge f(A)$ with equality for the candidate. Differentiation gives $f'<0$ on $[1/\sqrt3,A_0]$ and $f'>-1$ on $[0,1/\sqrt3]$ using $0.16<z<0.161$. Thus $B-B_0\ge C-C_0$. Any positive increase of $C$ would reduce the first gap faster than its lower bound permits. Equality forces both remaining magnitudes as well.

### A local change of active bounds

In the normalized chart $(1,-b,c)/\sqrt{1+b^2+c^2}$ the switch occurs at the unique root of $5k^6-92k^5+84k^4-90k^3+40k^2-12k+1$ in $(0.1,0.2)$, between $0.119247069312$ and $0.119247069313$. Lexicographic elimination of $W=P=X=Q$ after clearing the common denominator gives this polynomial up to factors of $k$ and $k-1$, with linear recovery of $b,c$. The root gives $0.650<b<0.651$, $0.465<c<0.466$ and $4C^2>W>4k/3$. Thus the first adjacent bound certificate proves uniqueness of the maximizing magnitudes here.

Continue $W=P=Q=z$ from the switch down to zero, excluding zero itself. To check continuation, adjoin in turn the vanishing of the coordinate Jacobian determinant of $(W-P,W-Q)$ after clearing denominators, or of $1-b,b-c,c-0.4,b^2+c^2-0.63$. Lexicographically eliminate $b,c$ in each system. After removing powers of $k$, Sturm counts on $[0,0.12]$ are all zero. Thus compactness and the implicit function theorem continue the solution with $1>b>c>0.4$ and $b^2+c^2>0.63$. The same test gives $b-c>2k$ up to $0.1$ and $b-c>0.18$ from there to the switch, checking the latter inequality down to $0.09$ so the tests overlap and fixing signs at the switch. Hence $4C_0^2>z>1.5k$ for the normalized solution, and $X\ge z$ by the sextic exclusion and the sample.

Any competitor again has $A\le A_0,C\ge C_0$ by the convexity argument. Write $e=B-C,e_0=B_0-C_0$. Raising $A$ to $A_0$ in $Q=e^2-2kAe+k(1+A^2)$ cannot decrease it. Hence $e\ge e_0$ or $e\le2kA_0-e_0$. The latter requires $k>0.1$ and $e<0.06A_0$. Since $B^2+C^2>0.63A_0^2$, this forces $C>0.53A_0$, contradicting $X\le1.12(0.47A_0)^2<z$. Thus $B-B_0\ge C-C_0$. As before $P\ge z$ forces $A-B\ge f(C)$ with equality at the candidate, since $z>1.5k$ and $C^2\le1/3$. These bounds give $f'>-1$ here, forcing identical magnitudes. At $k=0$ every axis gives zero.

The branch $W=P=X$ is globally optimal from the sextic root through $1/(1+\beta^2)$. Write $U,V$ for $W-P,W-X$ after clearing the denominator and $H=\operatorname{Res}_b(U,V)$. For $0.119<k<0.245$ we have $H(k,1/3)<0<H(k,1/2)$ and $H_c>0$ between these endpoints. The linear subresultant in $b$ has negative leading coefficient there. To verify each sign substitute $k=(119+245u)/(1000(1+u))$ and for the interior $c=(1/3+v/2)/(1+v)$. Clearing positive denominators gives only coefficients of the asserted sign apart from zeros. Thus a unique continuous solution lies in this strip. It has $3/5<b<2/3$ by the golden example and zero Sturm counts for $\operatorname{Res}_c(U,V)$ at both boundary values of $b$.

Now $Q-W$ stays positive after the sextic root since the elimination polynomial has no other zero here. Equality $4C^2=W$ requires $b/c=\sqrt{1/k-1}$, impossible below $1/5$ by the strip bounds. Above it the adjacent interval calculation forces the septic threshold since $P=X$ (the positive quadratic root is unique). Both inequalities thus persist up to that threshold. Finally the first adjacent bound certificate needs only $z>k(1+C_0^2)$ and $z>4k^2$ in place of $z>4k/3$, since the zero gap endpoint is bounded by $k(1+C_0^2)$. These follow from $3b^2+2c^2>1$ and $k<1/4$.
