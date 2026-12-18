# Finite Observations on the Actual RH Zero Support

## Identical finite observations on the actual zero support

`ARGUED` For any finite span $A>0$ and any prescribed $B>0$, the actual corrected kernel has positive symmetric reweightings on exactly the same zero ordinates. The kernel and the total mass are identical on the observation window $[-A,A]$. Both synchronization coefficients $m_2(B)$ and $C_B$ change. The reweighting can have arbitrarily small total variation.

### A signed change invisible on the observation window

Use the frozen critical-line theorem in the zero-counting estimate. The Riemann–von Mangoldt main term increases by $(c/(2\pi)+o(1))\log t$ on an interval $[t,t+c]$ of fixed length $c>0$. The error $O(\log t/\log\log t)$ at each endpoint is smaller, so every sufficiently high interval of that length contains an actual ordinate. The height threshold can depend on $c$. [Frozen theorem](https://github.com/the-omega-institute/trureturing/blob/f502f1537f064bbb9b04ea7f9192ac11ed073b7e/D5/S3/Zeros/GRH.lean#L18) · [Carneiro, Chandee and Milinovich, Theorem 2](https://arxiv.org/pdf/1309.1526#page=2)

Take $T>A+3$. For each sufficiently large positive integer $n$ choose an actual ordinate $\lambda_n$ with $|\lambda_n-n\pi/T|<1/(4T)$. Reflect to negative indices and fill the finitely many low indices with the original lattice $n\pi/T$. The intervals for the chosen ordinates are disjoint. For finitely supported coefficients $c=(c_n)$ let $Sc=\sum_n c_n e^{i\lambda_n t}$ on $[-T,T]$ and let $S_0$ use the original lattice. With normalized length measure, $S_0$ is a Hilbert space isometry onto $L^2([-T,T])$. Taylor expansion of $e^{it(\lambda_n-n\pi/T)}$ and the isometry bound give
$$
\|(S-S_0)c\|_2
\le \sum_{k=1}^\infty \frac{T^k}{k!}
       \|((\lambda_n-n\pi/T)^kc_n)_n\|_2
\le (e^{1/4}-1)\|c\|_2.
$$
Since $e^{1/4}-1<1$, $S$ extends to a bounded bijection by the Neumann series.

Choose a nonzero even real smooth function $g$ supported in $A+2<|t|<T$ for which the finitely many artificial entries of $S^{-1}g$ vanish. Such a function exists because these are finitely many real linear conditions on an infinite-dimensional real space. Reflection and conjugation of the series imply the coefficients are real and even. The global series represents a tempered distribution since the coefficients are bounded and the frequencies grow linearly. Its restriction to $(-T,T)$ is $g$ by local $L^2$ convergence. Convolve with a nonnegative real even smooth test function supported in $(-1,1)$. Choose its support tightly enough that the cosine of one frequency with nonzero coefficient is positive throughout the support. That coefficient survives. The Fourier weights of the convolved series decay faster than every inverse power of frequency.

The resulting nonzero signed measure $\nu$ is symmetric, supported on actual ordinates, and integrable against every polynomial in $|\gamma|$. With $\phi(t)=\int e^{it\gamma}d\nu(\gamma)$, one has $\phi=0$ on $[-A-1,A+1]$. In particular $\nu$ has zero mass. Each actual atom at $\pm\gamma$ has weight at least $(\gamma^2+1/4)^{-1}$ in the original law. The rapid decay of the change then bounds the weight ratio $|\nu|/\mu$ on this support. A sufficiently small multiple of $\nu$ keeps all these weights strictly positive.

### Changing both coefficients at the prescribed speed

Let $F(b)=\int_0^\infty e^{-bt}\phi(t)dt$. This is analytic on the right half-plane and is not identically zero by Laplace uniqueness. Its order of vanishing at $b=B$ is a finite integer $k\ge0$. Put $d\nu_j(\gamma)=(\gamma^2+B^2)^{-j}d\nu(\gamma)$ and write $\phi_j$ for its Fourier transform, with $\nu_0=\nu$. Then $(B^2-\partial_t^2)\phi_j=\phi_{j-1}$ and
$$
\phi_j(0)=\left.
 \frac{(-1)^{j-1}}{(j-1)!}\Bigl(\frac{d}{dz}\Bigr)^{j-1}
 \frac{F(\sqrt z)}{\sqrt z}\right|_{z=B^2}\qquad(j\ge1).
$$
Differentiate the resolvent identity $\int(\gamma^2+z)^{-1}d\nu=F(\sqrt z)/\sqrt z$ to obtain the last equality. Thus $\phi_j(0)=0$ for $1\le j\le k$ and $\phi_{k+1}(0)\ne0$. Evenness gives $\phi'_j(0)=0$. Induction with the homogeneous ordinary differential equation gives $\phi_k=0$ on the observation window, including $k=0$ by construction. The curvature change in direction $\nu_k$ is $-(B^4/M)\phi_{k+1}(0)\ne0$.

For the other coefficient consider $d\nu^s(\gamma)=\cos(s\gamma)d\nu(\gamma)$ for real $|s|<1$. Its transform is the average of the two translates $\phi(t+s)$ and $\phi(t-s)$ and vanishes on $[-A,A]$. Its $C_B/B$ response is
$$
G(s)=\int \frac{\gamma^2}{\sqrt{\gamma^2+B^2}}\cos(s\gamma)\,d\nu(\gamma)
   =-\frac2\pi\int_0^\infty b\,\cosh(bs)F(b)\,du,\qquad b=\sqrt{B^2+u^2}.
$$
To obtain the integral use $(2/\pi)\int_0^\infty(\gamma^2+B^2+u^2)^{-1}du=(\gamma^2+B^2)^{-1/2}$. The resolvent $(\gamma^2+b^2)^{-1}$ acts by convolution with $e^{-b|t|}/(2b)$. Evenness and the vanishing of $\phi$ for $|t|\le A+1$ give the value $\cosh(bs)F(b)/b$ at $s$. The numerator $\gamma^2$ multiplies this by $-b^2$ and adds $\phi(s)=0$. Absolute integration against the signed measure follows from its finite first absolute moment.

Because $|F(b)|\le\|\phi\|_\infty e^{-(A+1)b}/b$ for $b>0$, the integral defining $G$ is analytic in $|\operatorname{Re}s|<A+1$. If it vanished on $(-1,1)$, the identity theorem would give $G(iy)=0$ for every real $y$. Fourier uniqueness for the symmetric extension of the finite signed measure obtained by pushing $bF(b)du$ to $b$ would give $F(b)=0$ on $(B,\infty)$, contradicting Laplace uniqueness. Hence some real $s$ gives a nonzero finite-part response.

Choose a real linear combination of the two directions with both responses nonzero. Each response excludes at most one scalar in the family $\nu_k+\alpha\nu^s$ unless it is already constant and nonzero. The support, the vanishing on $[-A,A]$, and the bounded ratio to the original weights survive. A sufficiently small nonzero multiple gives the claimed positive reweighting. The first absolute spectral moment justifies the difference of the sharp-cutoff finite parts. Every expected proper-time Gram matrix of stations with span at most $A$ is identical under the two weights. The complete arithmetic formula fixes the weights used in the original model.

### Prescribing finitely many coefficient changes

Fix distinct speeds $0<B_1<\cdots<B_N$. Within the same window and support constraints, the attainable vectors of $(m_2(B_j),C_{B_j}/B_j)_{j=1}^N$ contain an open neighborhood of the actual vector. In the repeated-division argument each direction keeps the larger gap $[-A-1,A+1]$. For each $B_j$ that argument gives a direction in this space whose Laplace transform is nonzero at $B_j$. A finite real linear combination of these directions therefore gives one $\nu$ with $F(B_j)\ne0$ for every $j$. To choose it, avoid the finitely many proper hyperplanes in the span of the directions.

For the cosine shifts of this one $\nu$, the curvature response at $B_j$ is $-(B_j^3/M)F(B_j)\cosh(B_js)$. The finite-part response is the integral of $\cosh(bs)$ against the density
$$
-\frac{2}{\pi}\mathbf1_{b>B_j}\frac{b^2F(b)}{\sqrt{b^2-B_j^2}}\,db.
$$
The density comes from $u=\sqrt{b^2-B_j^2}$ in the response formula above. These $2N$ functions of $s$ are linearly independent on $(-1,1)$. In fact a linear relation extends analytically to the strip and at $s=iy$ gives a vanishing cosine transform of the corresponding measure. The absolute mass is finite since $F$ decays exponentially and the threshold singularities are integrable. Fourier uniqueness gives the zero measure. The coefficients of the point masses at $B_j$ therefore vanish. For the densities, the interval $(B_1,B_2)$ contains only the first contributing density, which is nonzero almost everywhere because $F$ is analytic and nonzero at $B_1$. Continue on successive intervals, ending on $(B_N,\infty)$, to see that all remaining coefficients vanish.

The vector of responses as $s$ varies consequently spans $\mathbb R^{2N}$. Choose $2N$ shifts whose response vectors form a basis. Linear combinations of their signed weight changes attain every vector close enough to the original one, because the response matrix is invertible and each of the finitely many signed weight changes has bounded ratio to the original law. Positivity, the support and exact equality on the finite window hold for this neighborhood.
