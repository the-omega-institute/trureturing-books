# O.2.7.4 Midpoint entropy density at vanishing Rényi order {#sec-ch39-s05-s08-s07-s04-vanishing-renyi-entropy}

With one fermion shared by two sites, the midpoint has one occupation probability $1/2$. Every order gives $\log2$. A longer path also has modes that are almost empty or full. Raising a small weight $w$ to the power $\alpha$ makes its contribution depend on $\alpha|\log w|$. For example, at $\alpha=1/n$ the uniform path has a limiting entropy of about 0.26582 nats per half-chain site.

::: {.remark #rem-ch39-p2e-vanishing-renyi-midpoint title="When the Rényi Order Vanishes at the Midpoint"}
**When the Rényi order falls with chain length.** At order zero the midpoint counts every nonzero Schmidt weight equally. Even the weakest occupied mode counts as much as the strongest. On every finite half-filled path with positive hoppings the count is exactly $2^n$, so $E_0=n\log2$. At a fixed Tribonacci coupling $0<\rho\le1$ there is a sharp length scale for leaving that entropy density. Uniformly in the start, as $n\to\infty$,
$$
 E_{\alpha_n}/n\to\log2\quad\Longleftrightarrow\quad \alpha_n n\to0,
 \qquad E_{\alpha_n}/n\to0\quad\Longleftrightarrow\quad \alpha_n n\to\infty .
$$
For $an^{-1}\le\alpha_n\le bn^{-1}$ with fixed $0<a\le b$, the density thus stays bounded away from both endpoints. Moreover the deficit $n\log2-E_\alpha$ is comparable to $n\min(\alpha n,1)$ for every positive order and all sufficiently large $n$. Constants can depend on $\rho$.

**Finite spectral product.** Write $t_j>0$ for the hopping at bond $j$ and $\epsilon_1,\ldots,\epsilon_n$ for the positive energies. The half-filled projector $P$ spans the negative energies. With $Z$ the cross block of $\operatorname{sgn}H$ one has
$$
 \left.\frac{dE_\alpha}{d\alpha}\right|_{0+}=\log|\det Z|,
 \qquad
 |\det Z|=\frac{2^n\prod_{j=1}^{2n-1}t_j^{\min(j,2n-j)}}
 {\prod_{i,j=1}^{n}(\epsilon_i+\epsilon_j)}.
$$
Indeed let $L,R$ be the restrictions of the orthonormal negative-energy eigenvectors to the two halves. Then $Z=-2LR^*$. By the three-term path recurrence the first $n$ components of each eigenvector at energy $\lambda$ are its first component times polynomials of degrees $0,\ldots,n-1$, with leading coefficients $(t_1\cdots t_j)^{-1}$ for degree $j$. The same holds from the right. Both determinants are therefore scaled Vandermondes and nonzero. The endpoint cofactor of $\lambda-H$ is $\prod t_j$, so a normalized eigenvector satisfies $|v_1v_{2n}|=\prod t_j/|p'(\lambda)|$ for the characteristic polynomial $p$. Multiplying the two Vandermondes cancels all same-sign spacings from the derivatives and gives the formula. In particular every eigenvalue $\nu$ of the restricted projector lies strictly between zero and one, since its companion singular value is $z=2\sqrt{\nu(1-\nu)}>0$. The independent occupation weights give rank $2^n$. Put $x=|\log(\nu/(1-\nu))|/2$ so $z=1/\cosh x$. The single-mode entropy equals $\log2+[\log\cosh(\alpha x)-\alpha\log\cosh x]/(1-\alpha)$; differentiation gives the first identity.

**The convergence rate of the Hartley response density.** Write $R_{n,s}=-E'_0$ for the open path of $2n$ sites starting at $s$. Let $t_j=\rho^{w(W_{s+j-1})}$ with $(w(A),w(B),w(C))=(2,1,0)$, and put $\eta=-\log\rho$. The word $W$ is generated from $A$ by $\sigma(A)=AB$, $\sigma(B)=AC$, and $\sigma(C)=A$. A manual derivation gives
$$
 D_\rho=\iint\log(x+y)\,d\mu_\rho(x)d\mu_\rho(y)-\bar\ell_\rho
 \ge\log2,\qquad
 \left|\frac{R_{n,s}}{n^2}-D_\rho\right|\le \frac{C(1+\eta^2)}{n}.
$$
Here $\mu_\rho$ is the limiting probability measure of the positive energies and $\bar\ell_\rho$ is the spatial mean of $\log t_j$. The constant $C$ is independent of $n\ge1$, $s\ge0$, and $0<\rho\le1$.

Treat $\sigma^j(X)$ as a block of site labels, with its last label specifying the bond to the next block. Let $\ell_j$ and $C_j(E)$ be the columns of block lengths and full spectral counts at or below $E$ for the three block types. The joining bond has rank two, so
$$
 \ell_j=M^j\mathbf 1,\qquad C_j(E)=M C_{j-1}(E)+e_j(E),\qquad
 M=\begin{pmatrix}1&1&0\\1&0&1\\1&0&0\end{pmatrix},\quad \|e_j(E)\|_\infty\le2 .
$$
The Perron root $\beta>1$ satisfies $\beta^3=\beta^2+\beta+1$, and the other two roots have modulus $\beta^{-1/2}$. The left Perron vector $f=(\beta^{-1},\beta^{-2},\beta^{-3})$ satisfies $f\mathbf1=1$. Set $F(E)=\lim_j\beta^{-j} f C_j(E)$. In the Perron direction the discrepancy $C_j(E)-\ell_jF(E)$ is bounded by $\beta^j$ times the tail of $\sum_{h\ge1}\beta^{-h}f e_h$. In the other directions it is bounded by convolving the bounded errors with geometrically decaying matrix powers and including the initial term. The normalized complete-block counts converge uniformly to $F$, so $F$ is a distribution function with law $\omega_\rho$. To decompose an interval of $N$ sites, start at the first level with shortest block longer than $N$ and descend through the incomplete ends. Each level contributes a bounded number of complete blocks. Adding their discrepancies and the ranks of the joining bonds bounds the full spectral count error relative to $NF(E)$ by $O(\log(N+1))$ uniformly. For letter counts the complete-block errors are the entries of $M^j-\ell_j f=O(\beta^{-j/2})$. Summing on the same decomposition bounds the letter count error relative to the length times $f$ by $O(1)$ for every factor. Thus $\bar\ell_\rho=-\eta\bar w$ with $\bar w=\sum_X f_X w(X)$.

For any interval $I$ define the trace discrepancy $A_I(p)=\Tr p(H_I)-|I|\int p\,d\omega_\rho$. For a polynomial $p$ of degree $d\ge1$, with total variation $V(p)$ on $[-2,2]$, one has
$$
 |A_I(p)|\le C\log(d+2)V(p).
$$
Take the least $j$ with $|\sigma^{j-1}(A)|>d$. At that level all block lengths lie between $d+1$ and $4d$ and the first $d+1$ labels agree. A closed walk of at most $d$ steps that crosses a seam sees the left block's suffix, its outgoing bond and the common right prefix. The seam increment $J(X)$ in the polynomial trace thus depends only on the left block type $X$. Integrating the spectral count bounds against $dp$ gives $|J(X)|\le2V(p)$ and $|A_{\sigma^j(X)}(p)|\le CV(p)$. Put $a(X)=A_{\sigma^j(X)}(p)+J(X)$. The trace discrepancy on consecutive complete blocks is the sum of $a(X)$ over the blocks minus $J$ for the last block. Divide by the number of blocks on successively longer complete-block prefixes. The full spectral count estimate and the type frequencies give $fa=0$. The type word of any run of complete blocks is a factor of $W$, so the letter count bound gives a discrepancy at most $CV(p)$ on the run. The incomplete ends have at most $8d$ sites in total. Their count errors and at most two joining bonds give the stated estimate. An interval with no complete block has at most $8d$ sites and uses the same count bound. Constants have zero discrepancy.

For $0<y\le2$ let $h_y(\lambda)=\log(|\lambda|+y)$ and $u_y=\max(0,\log(1/y))$. The degree-$d$ Fejér mean of the even periodic function $h_y(2\cos\theta)$ is a cosine polynomial, so write it as $p_{d,y}(2\cos\theta)$. The positive kernel contracts variation, giving $V(p_{d,y})\le V(h_y)\le C(1+u_y)$. The angular derivative has total variation at most $C/y$. Indeed, after differentiating again on each quadrant, the term with squared denominator is bounded in integral by $C\int_0^2(y+v)^{-2}dv$ with $v=2|\cos\theta|$, and the derivative jumps at the zeros of $\cos\theta$ are at most $4/y$. Translating the derivative by $\varphi$ changes it by at most $C|\varphi|/y$ in $L^1$, so
$$
 V(p_{d,y}-h_y)\le \frac{C\log(d+2)}{(d+1)y}.
$$
Here the first absolute moment of the Fejér kernel is $O(\log(d+2)/(d+1))$, by integrating its bound $C\min(d+1,[(d+1)\theta^2]^{-1})$. Apply the trace bound to successive differences at dyadic degrees and use uniform convergence at fixed $y$. This gives
$$
 \sup_I|A_I(h_y-p_{2^K,y})|\le \frac C y\sum_{k\ge K}(k+1)^2 2^{-k}.
$$
Taking $K=\lceil\log_2\max(1,1/y)\rceil$ and including the initial polynomial gives $|A_I(h_y)|\le C(1+u_y)^2$.

To control small energies, take any even block of at most $2m$ sites. With the positive diagonal matrix $T$ given by $T_1=1$ and $T_{i+1}=t_i/T_i$, one has $H_I=T H_{\rm clean}T$. Each $\log T_i$ is an alternating sum of hopping logarithms, so the uniform charge bound gives $|\log T_i|\le C\eta\log^2(2m+2)$. The clean even block has distance at least $c/m$ from zero in its spectrum. Invert the congruence to bound the actual distance below by $g_m=(c/m)\exp[-C\eta\log^2(2m+2)]$. Cut a longer even chain into blocks of $2m$ sites and a possible even remainder. For $0<z<g_m$ the cut blocks have no energy in $[-z,z]$. Each of at most $n/m$ cuts changes the interval count by at most four, using rank two at both thresholds. The finite positive-energy probability measure $\mu_{n,s}$ then gives $(0,z]$ mass at most $2/m$, and zero mass if $n\le m$. [@thm-ch39-p2e-tribonacci-uniform-log-squared]

For $L\ge1$ set $m=\lfloor\exp(a\min(L,\sqrt{L/\eta}))\rfloor$, with the square root interpreted as infinity at $\eta=0$. With an absolute $a>0$ small enough, $g_m>e^{-L}$ once the exponent is sufficiently large. Bounded exponents are absorbed into the prefactor, giving
$$
 \mu_{n,s}((0,e^{-L}])\le C\exp[-c\min(L,\sqrt{L/\eta})].
$$
The full spectral count bound holds also for closed intervals by using the left limit at their lower endpoint. Hence $\omega_\rho$ has zero mass at zero, and its pushforward under absolute value, $\mu_\rho$, obeys the same tail bound. Bound the exponential of the negative minimum by the sum of $e^{-cL}$ and $e^{-c\sqrt{L/\eta}}$. Integrating gives the squared log moment $\int(1+u_y)^2\,d\mu\le C(1+\eta^2)$ for either measure, with $L=\eta v^2$ in the second term. For fixed $\eta$ the squared log moments are uniformly integrable at $y=0$.

By spectral symmetry $A_I(h_y)/(2n)=\int\log(x+y)\,d(\mu_{n,s}-\mu_\rho)(x)$. Replace one measure at a time in the double integral. The trace bound and squared log moments give an error $O((1+\eta^2)/n)$. In the finite spectral product the triangular weights $a_{n,j}=\min(j,2n-j)$ are the sum of indicators of $n$ nested intervals centered at the midpoint, with total weight $n^2$. Each interval has letter count error $O(1)$, so the normalized weighted hopping-log sum differs from $\bar\ell_\rho$ by $O(\eta/n)$. The remaining term is $-\log2/n$. Finally, perfect matching gives $n^{-1}\sum_i\log\epsilon_i=n^{-1}\sum_{j\ {\rm odd}}\log t_j\to\bar\ell_\rho$ by the letter count and alternating charge bounds. Applying $\log(x+y)\ge\log2+(\log x+\log y)/2$ to the finite spectra and passing to the limit gives $D_\rho\ge\log2$.

For even paths with arbitrary hoppings in $[\rho^2,1]$, perfect matching and $\epsilon_i\le2$ still give $\int u_y\,d\mu_{n,s}(y)\le2\eta+\log2$ for the finite positive-energy law. Two independent energies satisfy $x+y<e^{-L}$ only if both are below $e^{-L}$, an event of probability at most $(2\eta+\log2)^2/L^2$ by Markov's inequality. Truncating the double logarithm below $-T$ therefore changes its integral by $O((1+\eta)^2/T)$ on all these paths.

**The linear boundary residual at each fixed start.** Fix $0<\rho<1$ and $s\ge0$ and put $B_{n,s}=(R_{n,s}-D_\rho n^2)/n$. It is bounded and satisfies
$$
 \limsup_{n\to\infty} B_{n,s}-\liminf_{n\to\infty} B_{n,s}
 \ge \frac{1-\rho^4}{16}.
$$
Write $g=\int h_y\,d\mu_\rho(y)$, $Q_n=\mu_{n,s}-\mu_\rho$, and $S_{n,s}=\sum_{j=1}^{2n-1}a_{n,j}(w(W_{s+j-1})-\bar w)$. Use $A_{N,s}$ for the trace discrepancy on $N$ sites starting at $s$. Expanding the double integral gives the exact identity
$$
 B_{n,s}=A_{2n,s}(g)+\frac12\int A_{2n,s}(h_y)\,dQ_n(y)
              +\eta S_{n,s}/n-\log2 .
$$
The integral term tends to zero uniformly in $s$. Multiply its integrand by a continuous cutoff that vanishes on $[0,\delta]$ and equals one on $[2\delta,2]$. Uniform integrability of the squared log moments controls the removed part. On the retained range approximate the trace discrepancy uniformly using $p_{2^K,y}$. At fixed degree the integral is a finite sum of bounded monomial trace discrepancies times integrals of continuous coefficients against $Q_n$, which tend to zero by uniform weak convergence. Then let the degree grow and $\delta\downarrow0$. The same error bounds apply when integrating against $\mu_\rho$. Integrating the cutoff times $p_{2^K,y}$ gives a polynomial $p$ with $\sup_I|A_I(g-p)|<\varepsilon$ for any chosen $\varepsilon>0$. Also $S_{n,s}=O(n)$. Increasing $n$ by one adds weight two at bonds $n+1,\ldots,2n$ and weight one at bond $2n+1$. The letter count bound gives $S_{n+1,s}-S_{n,s}=O(1)$. It follows that $B_{n,s}-B_{n-1,s}$ differs from $A_{2n,s}(g)-A_{2n-2,s}(g)$ by a term tending to zero.

Consider two even paths differing only in the last hopping, with values $a<b$. Listing odd sites first gives $H=\begin{pmatrix}0&T\\T^*&0\end{pmatrix}$. The last column of $T$ contains only the terminal bond, so $TT^*$ increases by $(b^2-a^2)e e^*$, where $e$ is the last coordinate vector. The squared positive energies are individually nondecreasing, and their sum increases by $b^2-a^2$. For $0<u\le4$ and $0<y\le2$, $\partial_u\log(\sqrt u+y)=1/[2\sqrt u(\sqrt u+y)]\ge1/16$. Including both spectral signs, the stronger terminal bond raises $\Tr g(H)$ by at least $(b^2-a^2)/8$. For terminal bonds $A,C$ we may take $c_\rho=(1-\rho^4)/8$.

Choose even $m>\deg p+2$. Start with the empty word $u$ and iterate $u\mapsto\sigma(u)A$. If $u$ admits all three next letters, then $\sigma(u)A$ admits $B,C$ through $\sigma(A)=AB$ and $\sigma(B)=AC$. It also admits $A$ through $\sigma(C)=A$ and the initial $A$ of the following image. Taking a length-$m$ suffix $v$ of a sufficiently long such word gives both legal extensions $vA,vC$. The bond words $vA,vC$ give two paths of $m+2$ sites that coincide after deleting their last two sites. Their two-site extension increments in the trace of $g$ thus differ by at least $c_\rho$.

Every factor recurs arbitrarily late at starts of each parity. In fact $\sigma^4(A)=ABACABAABACAB$ contains $AA$ and the three fourth images have odd lengths $13,11,7$. Any fixed factor lies inside a sufficiently long odd prefix $\sigma^{4k}(A)$. The literal double block $\sigma^{4k}(A)\sigma^{4k}(A)$ contains two copies of that factor an odd distance apart. Primitivity gives arbitrarily late recurrences of the double block. If $vA$ or $vC$ occurs at $r\equiv s\pmod 2$, the path from $s$ ending at the last bond of that word has $r-s+m+2$ sites, an even number. Both terminal words can therefore occur for arbitrarily large lengths with the same prescribed start.

The two-site extension increment of a polynomial trace counts only closed walks touching one of the added sites, including the zero-step walks of the constant term, so it depends on at most the last $\deg p+2$ sites. Subtracting the same bulk term, the increment of $A(p)$ on the long path equals that on its short test path. Returning to $g$ costs less than $2\varepsilon$ per increment, or $8\varepsilon$ across the two test paths and the two long paths. Hence arbitrarily late successive differences of $B_{n,s}$ can be separated by at least $c_\rho-8\varepsilon-o(1)$. Let $\varepsilon\downarrow0$. For a bounded sequence the limsup minus the liminf of successive differences is at most twice the corresponding gap of the sequence itself. This proves the bound on $B_{n,s}$. In particular at each fixed modulated coupling and start the density error is at least a constant times $1/n$ along a subsequence. The exact cluster set of the residual remains open.

For $\rho=1$ the residual converges. The positive-energy law is that of $2\cos u$ for $u$ uniform on $[0,\pi/2]$. Factor $2\cos u+2\cos v=4\cos((u+v)/2)\cos((u-v)/2)$ and integrate the Abel-regularized Fourier series of $\log(2\cos)$ to obtain $D_1=2\sum_{k\ge1}(-1)^{k-1}(2\sin(k\pi/2)/(k\pi))^2/k=7\zeta(3)/\pi^2$. With $m=n+1/2$ the finite positive energies are $2\sin(\pi x_i/2)$ at the midpoint nodes $x_i=(i+1/2)/m$, $0\le i<n$. The grid covers $[0,1-1/(2m)]^2$. Subtracting $\log(x+y)$ from the double-log kernel leaves a smooth function with total midpoint quadrature error $O(1)$ in the sum. The $\log(x+y)$ term costs $O(1)$ in the corner cell by rescaling and at most $C/(i+j)^2$ in every other cell by the second derivative bound and midpoint symmetry. The total cost is $O(\log(n+1))$. Restoring the two strips at the top and right gives $R_{n,s}=D_1 m^2-U m-n\log2+O(\log(n+1))$, where $U=\int_0^1\log(2+2\sin(\pi y/2))\,dy$. Thus $B_{n,s}\to D_1-U-\log2<0$, since $D_1<\log4$ and $U>\log2$. The uniform path also has a density error of order $1/n$, with a single linear coefficient.

The open ends leave a visible correction even for uniform hoppings. Put $m=n+1/2$, $U=4G/\pi$ with $G$ Catalan's constant, and write $D=7\zeta(3)/\pi^2$. The finite response is
$$
 -E'_0=Dm^2-Um-n\log2+\frac{\log n}{12}
       +\frac23\log2-\frac1{12}\log\pi-\zeta'(-1)+O(n^{-1}).
$$
To isolate the logarithmic term write $x_i=(i+1/2)/m$, $0\le i<n$, so the positive energies are $2\sin(\pi x_i/2)$. Split $\log(2\sin(\pi x/2)+2\sin(\pi y/2))=\log(x+y)+g(x,y)$. The sine addition formula makes $g$ smooth on the closed square. The singular double sum is exactly $\log G_B(2n+1)-2\log G_B(n+1)-n^2\log m$, where $G_B$ is the Barnes $G$-function. Its large-argument expansion gives
$$
 m^2(2\log2-3/2)-m(2\log2-1)+\frac{\log n}{12}
 +\frac5{12}\log2-\zeta'(-1)+O(n^{-1}).
$$
Here the quadratic and linear coefficients are the integral over the square and the negative integral on $x=1$, respectively. [Barnes asymptotic expansion](https://dlmf.nist.gov/5.17)

For a smooth $f$, summation over the same nodes gives $m\int_0^1 f-f(1)/2+[f'(1)/12+f'(0)/24]/m+O(m^{-2})$ by Euler–Maclaurin. Apply it in both coordinates to $g$. Its constant contribution is $g(1,1)/4+\int_0^1[\partial_x g(1,y)/6+\partial_x g(0,y)/12]dy=\log(8/\pi)/12$. Indeed $g(1,1)=\log2$ and the two derivative integrals are $-\log2$ and $\log(4/\pi)$, the latter by integrating $\pi/[2\sin(\pi y/2)]-1/y$. Adding the regular and singular pieces gives the full square integral $D$ and boundary integral $U$; the boundary integrand is $\log(2+2\sin(\pi y/2))$. The finite product supplies the remaining $-n\log2$.

When the allowed hopping words vary with $n$ and their lower bound $\rho_n^2$ tends to one, the response density $-E'_0/n^2$ still converges to the clean-chain bulk limit $D_1=7\zeta(3)/\pi^2$. Indeed $\|H-H_0\|\le2(1-\rho_n^2)$ gives weak convergence to the clean energy law, the estimates on the double logarithmic tail are uniform for $\rho_n\ge1/2$, and the weighted mean of $\log t_j$ tends to zero. Thus if also $0<\alpha_n n\to0$, then $n\log2-E_{\alpha_n}\sim[7\zeta(3)/\pi^2]\alpha_n n^2$, uniformly over these words.

**Bounds across order $1/n$.** Each $x$ is at most $C_\rho n$ even for arbitrary hoppings in $[\rho^2,1]$. To see this, the orthogonal polynomials from the left recurrence are orthonormal for the spectral measure at site 1. For any negative energy $\lambda_i$ interpolate the polynomial of degree $n-1$ taking values $\delta_{ij}/v_1(\lambda_i)$ at all negative nodes $\lambda_j$. Its leading denominator in absolute value is $|v_1(\lambda_i)|\prod_{j\ne i}|\lambda_i-\lambda_j|$. By the endpoint cofactor its reciprocal is $|v_{2n}(\lambda_i)|\prod_{j=1}^n(\epsilon_i+\epsilon_j)/\prod t_j\le4^n/\prod t_j$. On the full spectrum each numerator factor is at most four. The Euclidean norm of its orthonormal polynomial coefficients is its spectral $L^2$ norm, bounded by the supremum, hence by $C_\rho^n$. These coefficient vectors are the columns of $(L^*)^{-1}$, up to conjugation with real eigenvectors. Thus $\sigma_{\min}(L)\ge C_\rho^{-n}$ after absorbing $\sqrt n$. The right recurrence gives the same for $R$, proving the bound on $x$. Since $\log\cosh y\le y^2/2$,
$$
 E_\alpha=n\log2+\alpha E'_0+O_\rho(\alpha^2 n^3),\qquad 0\le\alpha\le1/2.
$$
For $\alpha n$ sufficiently small, $D_\rho>0$ gives the two-sided deficit estimate. For larger $\alpha n$ use monotonicity of Rényi entropy and the bound $n\log2$. Conversely $h_\alpha(\nu)\ge\log(1+e^{-2\alpha x})$ for $0<\alpha<1$. Bounded $\alpha n$ therefore gives a positive lower bound on $E_\alpha/n$.

To bound the density at larger orders let $0<\alpha\le1/2$, $L\ge1$ and $g=e^{-L}$. There are $O_\rho(n/L)$ eigenvalues with $|\lambda|<g$ by perfect matching. Apply the rational sign approximation [of Section O.2.7.3](ch39-s05-s08-s07-s03-weak-modulation-entropy.md) with artificial gap $g$ and truncation index $j$. On $|\lambda|\ge g$ it has error $C(3/5)^j$; in the exceptional eigenspaces correct the error exactly at a rank cost equal to their total dimension. The cross rank of the rational expression is at most $Cj(1+L)$ regardless of those small eigenvalues. Thus after the first $O_\rho(n/L)$ singular values of $Z$, successive groups of $C(1+L)$ have bounds $C(3/5)^j$. The entropy function satisfies $\varphi_\alpha(z)\le2z^{2\alpha}$ throughout this order range. Summing yields $E_\alpha\le C_\rho[n/L+(1+L)/\alpha]$. Taking $L=\sqrt{n\alpha}$ when $n\alpha\ge1$ gives $E_\alpha/n\le C_\rho/\sqrt{n\alpha}$; monotonicity at $1/2$ covers larger orders.

**The entropy density throughout the transition.** If $\alpha_n n\to a\in(0,\infty)$ and the Tribonacci hopping ratio tends to any $0<\rho\le1$, the density tends to a function $\mathcal H_\rho(a)$ uniformly in the start. At $\rho=1$ the result holds for arbitrary words whose hopping lower bound tends to one. Write $\omega_\rho$ for the probability distribution of all energies in the infinite-volume limit, so its positive half, normalized to mass one, is $\mu_\rho$. For probability measures $\nu$ dominated by $2\omega_\rho$ define
$$
 F_\rho(b)=\max_{0\le\nu\le2\omega_\rho,\ \int d\nu=1}
 \left\{\iint\log|x-y|\,d\nu(x)d\nu(y)+b\nu([-2,0])\right\}-\bar\ell_\rho .
$$
Its distributional second derivative is a probability measure of compact support. The intermediate density is
$$
 \mathcal H_\rho(a)=\int\log(1+e^{-a|x|})\,dF_\rho''(x).
$$
It decreases strictly from $\log2$ to zero. Its right derivative at zero is $-D_\rho$.

The ingredient controlling very close energy levels is the identity
$$
 \iint\log|x-y|\,d\omega_\rho(x)d\omega_\rho(y)=\bar\ell_\rho .
$$
For the uniform chain $\omega_1$ is the distribution of $2\cos\theta$ with $\theta$ uniform on $[0,\pi]$. Its logarithmic potential vanishes on $[-2,2]$ by the cosine difference formula and the zero mean of $\log|2\sin(t/2)|$ over a period. For $0<\rho<1$ we give the argument using the Jacobi transfer matrices of the two-sided Tribonacci shift. The shift is linearly recurrent. Indeed choose the least substitution depth at which all tiles have length at least $L$. Their maximum length is $O(L)$, and every length-$L$ factor occurs in two adjacent such tiles. Every legal adjacent pair occurs in each tile of one fixed substitution depth by primitivity and recurrence. Thus every interval of length $CL$ contains each length-$L$ factor. Cylinder frequencies are consequently bounded below by $c/L$, the Boshernitzan condition. The transfer matrix normalized by the bond coordinates is a locally constant determinant-one cocycle. The uniform cocycle theorem and spectral characterization give, at each energy $E$ in the common spectrum, $\sup_s \log\|T_m(E,s)\|=o(m)$. The density of states is supported there because it averages the first-site spectral measures of the two-sided operators over the shift. [S. Beckus and F. Pogorzelski, Lemmas 4.1, 4.7 and Theorem 6.5](https://doi.org/10.1007/s11040-013-9131-4)

Fix such $E$ and $\varepsilon>0$. Choose $m$ with $\sup_s\|T_m(E,s)\|\le e^{\varepsilon m}$. By continuity for the finitely many words of length $m$ (including endpoint bonds), the bound is at most $e^{2\varepsilon m}$ at $E+iy$ for all sufficiently small $y>0$. Concatenation bounds the length-$N$ transfer by $C_m e^{2\varepsilon N}$. The Dirichlet recurrence writes the monic characteristic polynomial $p_N(E+iy)$ as the product of $N$ hoppings times a transfer entry, up to bounded endpoint factors. At fixed $y>0$ its normalized log modulus tends by weak convergence to $\int\log|E+iy-x|\,d\omega_\rho(x)$. The hopping logs have uniform mean $\bar\ell_\rho$. Sending $y\downarrow0$ and $\varepsilon\downarrow0$ proves that the real potential is at most $\bar\ell_\rho$ on the spectrum.

For the reverse inequality put $N=2n$, let $\lambda_i$ be the finite energies and $w_i>0$ their spectral weights at the first site. If $U$ is the full orthogonal eigenvector matrix and $U_{L,I}$ takes the first $n$ sites and any set $I$ of $n$ energies, polynomial evaluation gives
$$
 |\det U_{L,I}|^2=\frac{\prod_{i\in I}w_i\prod_{i<j,\ i,j\in I}|\lambda_i-\lambda_j|^2}
 {\prod_{k=1}^{n-1}t_k^{2(n-k)}}.
$$
Taking all $N$ rows and energies in the corresponding formula gives
$$
 N^{-2}\sum_{i\ne j}\log|\lambda_i-\lambda_j|
 =2N^{-2}\sum_{k=1}^{N-1}(N-k)\log t_k-N^{-2}\sum_i\log w_i .
$$
The lower limit is at least $\bar\ell_\rho$, since $w_i\le1$ and weighted word averages converge uniformly. For the upper limit truncate the logarithm below at $-T$, take the weak limit, and then send $T\to\infty$. The finite diagonal costs $O(T/N)$ for fixed $T$. The resulting energy of $\omega_\rho$ is at most $\bar\ell_\rho$ by the real potential bound. Hence equality holds throughout. In particular the limiting measure has no atoms, $N^{-2}\sum_i(-\log w_i)\to0$, and the lower logarithmic tails of the off-diagonal pairs are uniformly negligible after the length limit. These conclusions still hold for hopping ratios tending to $\rho$, since norm comparison gives the same weak limit and the same limiting weighted hopping mean. At the uniform endpoint the same comparison works for every allowed word.

A selection of $n$ nodes inherits both tail estimates since it takes subsets of nonnegative errors and $N/n=2$. Its empirical measure has subsequential limits dominated by $2\omega_\rho$. Conversely each probability measure with this bound is realized by selections: on a fixed finite partition allocate its desired counts up to the available numbers, distributing the $o(n)$ rounding and capacity discrepancy among bins with room. Refine the partitions by a diagonal choice. Their endpoints have zero limiting mass. Truncation and the inherited tail bound show that each selected normalized Vandermonde energy converges to the log energy of its weak limit. By Cauchy–Binet,
$$
 \det[I+(e^{nb}-1)P_{LL}]
 =\sum_{|I|=n} e^{nb\,\#\{i\in I:\lambda_i<0\}}|\det U_{L,I}|^2 .
$$
The at most $2^{2n}$ terms have the same normalized logarithmic limit as their largest term at speed $n^2$. The denominator in each minor contributes $-\bar\ell_\rho$ at this speed. Hence the limit is $F_\rho(b)$.

Finally put $x_j=n^{-1}\log((1-\nu_j)/\nu_j)$ for the restricted occupation eigenvalues. The interpolation estimate places them in a common compact interval. Each logarithmic determinant factor divided by $n$ differs from $(b-x_j)_+-(-x_j)_+$ by at most $2\log2/n$. Every subsequential empirical limit therefore has this transform equal to $F_\rho$. Differentiating twice in distributions identifies it uniquely as $F_\rho''$. The single-mode formula gives the asserted $\mathcal H_\rho(a)$ and convergence uniform on compact $a$ intervals. The upper bound $C_\rho/\sqrt a$ rules out an atom at zero and gives the large-$a$ limit. Differentiating the integral at zero gives $-\tfrac12\int |x|\,dF_\rho''(x)=-D_\rho$ by the finite determinant derivative. For $0<\rho<1$, evaluating this constrained energy explicitly at a general positive $a$ remains open.

**The least occupied mode.** Write $B_\rho=\max\operatorname{supp}\omega_\rho$. The outer edge of the scaled log-occupation spectrum is
$$
 b_\rho=4\left[\int\log(B_\rho+y)\,d\mu_\rho(y)-\bar\ell_\rho\right],\qquad
 \lim_{n\to\infty}\frac1n\max_j\left|\log\frac{1-\nu_j}{\nu_j}\right|=b_\rho .
$$
This convergence has the same uniformity in the start and coupling as the density formula. In the uniform chain $B_1=2$ and $b_1=16G/\pi$, with $G=\sum_{k\ge0}(-1)^k/(2k+1)^2$ Catalan's constant. Indeed $\int\log(2+y)\,d\mu_1=(2/\pi)\int_0^{\pi/2}\log(2+2\cos t)\,dt=4G/\pi$ by the Fourier series for $\log(2\cos(t/2))$.

For the finite chain put $B_n=\max_i\epsilon_i$. The inverse interpolation polynomials from the left half can be evaluated at **all** eigenvalues with the orthonormal weights $\sqrt{w_k}$; this preserves the norm of their coefficient vectors. At negative nodes these weighted values give the identity. At a positive node $\epsilon_k$, column $i$ has absolute entry
$$
 |v_1(\epsilon_k)v_{2n}(-\epsilon_i)|
 \frac{\prod_j(\epsilon_i+\epsilon_j)\prod_{j\ne i}(\epsilon_k+\epsilon_j)}
 {\prod_{j=1}^{2n-1}t_j}.
$$
This is the endpoint cofactor formula already used in bounding $x$. The norm of this evaluation matrix lies between its largest entry and $2n$ times that entry. Replacing both energy arguments by $B_n$ bounds the product by $\prod_j(B_n+\epsilon_j)^2/B_n$. Choosing $\epsilon_i=\epsilon_k=B_n$ gives the same product divided by $2B_n$ and multiplied by the two endpoint amplitudes.

All finite paths are compressions of a two-sided operator in the hull. The common spectrum is the support of its density of states: any open spectral interval meeting the spectrum has a positive diagonal contribution somewhere for a nonnegative continuous function supported there, and continuity and minimality give positive invariant average. Thus $B_n\to B_\rho$ uniformly by weak convergence and compression, with norm comparison for varying couplings. For either endpoint amplitude at $\pm B_n$, the transfer estimate at $\pm B_\rho$ and the fixed-block continuity argument give a lower bound $C_\varepsilon^{-1}n^{-1/2}e^{-2\varepsilon n}$, after adjusting $\varepsilon$. Indeed all interior amplitudes of the unit eigenvector are propagated from that endpoint, and the determinant-one transfers have equal forward and inverse norms. For arbitrary words tending to the uniform path, use the fixed-length free transfers at $\pm2$, of norm $O(m+1)$, and continuity on the entire box of couplings near one. Thus the endpoint factors have zero normalized log cost. The product formula yields $n^{-1}\log\|(L^*)^{-1}\|\to b_\rho/2$. The smallest occupation is $\sigma_{\min}(L)^2$ and the sublattice sign sends $P_{LL}$ to $I-P_{LL}$. This proves the extreme limit.

The same $b_\rho$ is the endpoint of the support of $F_\rho''$, so the result also locates the edge of the limiting distribution. For clarity, put $U(x)=\int\log|x-y|\,d(2\omega_\rho|_{(-\infty,0)})(y)$. The measure filling every negative node is $2\omega_\rho|_{(-\infty,0)}$. It maximizes the variational expression exactly when the gain of adding mass on the positive support does not exceed the cost of removing it on the negative support, that is, when $b\ge2(\operatorname*{ess\,sup}_{x>0}U(x)-\operatorname*{ess\,inf}_{x<0}U(x))$. For sufficiency expand the energy around the filled measure: the second variation of log energy on zero-mass signed measures is nonpositive, as follows by regularizing the Fourier representation $-\int_0^\infty|\widehat\tau(t)|^2dt/t$. Necessity follows by exchanging a small fraction of the negative and positive measures on sets with strict potential difference. The full logarithmic potential equals $\bar\ell_\rho$ almost everywhere under $\omega_\rho$ by the preceding equality and pointwise bound. Consequently $U(-x)+U(x)=2\bar\ell_\rho$ there by symmetry. On positive $x$, $U(x)=\int\log(x+y)d\mu_\rho(y)$ increases to $U(B_\rho)$. The threshold for saturation is exactly $b_\rho$. Above it $F_\rho$ is affine of slope one; below it the full negative selection fails to maximize, and the support of the limiting log-occupations reaches $b_\rho$. Symmetry gives the other endpoint.

**The uniform chain in elliptic integrals.** For $0\le k<1$ write $K(k)=\int_0^{\pi/2}(1-k^2\sin^2 t)^{-1/2}\,dt$ and define
$$
 b(c)=\frac4\pi\int_0^c K(s/2)\,ds,\qquad 0\le c\le2 .
$$
The intermediate-order density has the explicit quadrature
$$
 \mathcal H_1(a)=\frac2{\pi^2}\int_0^2 K\!\left(\sqrt{1-c^2/4}\right)
                 \log(1+e^{-a b(c)})\,dc .
$$
In particular, as $a\to\infty$ after the length limit,
$$
 \mathcal H_1(a)=\frac{\log(8a)+\gamma_{\rm E}-\zeta'(2)/\zeta(2)}{12a}
                  -\frac{7\pi^2}{34560a^3}+O(a^{-5}).
$$

For the variational problem one may impose $\nu(dx)+\nu(-dx)=2\omega_1(dx)$ on the positive half-axis (here $2\omega_1(dx)=d\mu_1(x)$). Indeed the involution $\nu\mapsto 2\omega_1-\nu(-\cdot)$ preserves the negative mass and the energy, since the full potential is constant. Averaging the two measures can only raise the energy by concavity. Write $\nu(-dx)=(1+g(x))\,d\mu_1(x)/2$ and $\nu(dx)=(1-g(x))\,d\mu_1(x)/2$ for $0<x<2$, with $|g|\le1$. The objective is $b/2$ plus one half of
$$
 b\int g\,d\mu_1-\iint \log\frac{x+y}{|x-y|}\,g(x)g(y)\,d\mu_1(x)d\mu_1(y).
$$
For $b=b(c)\ge0$ a maximizing choice fills the region $0<x\le c$ with $g_c(x)=1$ and has $g_c(x)=(2/\pi)\arcsin(c/x)$ on $c<x\le2$. To verify it let $U_c$ be its potential under the displayed kernel. Its derivative at $x\in(0,2)$ away from $c$ equals $-(2/\pi)\operatorname{Re}C(x^2+i0)$ in the principal-value sense, where $C(z)=\int_0^4 [g_c(\sqrt t)/\sqrt{4-t}](z-t)^{-1}dt$. Write $L=c^2$. For $z>4$ and by continuation,
$$
 C(z)=\frac{2\sqrt L-\int_0^L\sqrt{L-t}\,(z-t)^{-1}dt}{\sqrt{(z-L)(z-4)}}
     =\frac{2\arctan\sqrt{L/(z-L)}}{\sqrt{z-4}}.
$$
Choose the denominator in the first expression asymptotic to $z$. To check it, its upper boundary imaginary part times $-1/\pi$ equals $1/\sqrt{4-t}$ on $(0,L)$ and $2\arcsin\sqrt{L/t}/(\pi\sqrt{4-t})$ on $(L,4)$. The expression vanishes at infinity and has only an integrable logarithm at zero and an inverse-square-root singularity at four. The Cauchy integral formula therefore recovers the stated transform by its jump. Its real part on $(L,4)$ is zero and on $(0,L)$ it is $-2\operatorname{arcosh}(c/\sqrt t)/\sqrt{4-t}$. Hence $U_c$ increases from $U_c(0)=0$ up to a constant on $[c,2]$. That constant is $b(c)/2$, since twice its value is
$$
 \frac8\pi\int_0^c\frac{\operatorname{arcosh}(c/x)}{\sqrt{4-x^2}}\,dx
$$
with derivative $(4/\pi)K(c/2)$ and value zero at $c=0$. On the saturated region $b-2U_c\ge0$; elsewhere $b-2U_c=0$. These first-variation inequalities and concavity prove maximality. The strict negativity of log energy for a nonzero signed measure of mass zero gives uniqueness.

Write $m(c)=\int g_c\,d\mu_1$. The optimized negative mass is $F_1'(b(c))=(1+m(c))/2$, since the maximizer is unique. There is no jump at either endpoint by continuity, and the measure is saturated for $b\ge b(2)$. Differentiating the explicit profile, the two contributions from the moving boundary cancel. Thus $m'(c)=(4/\pi^2)\int_c^2[(4-x^2)(x^2-c^2)]^{-1/2}dx=(2/\pi^2)K(\sqrt{1-c^2/4})$. Symmetry of the signed log-occupations gives the stated quadrature. To compute the tail, set $q=c/2$, $b=b(2q)$ and $Q(q)=K(\sqrt{1-q^2})/K(q)$. The density of the absolute scaled logit at $b$ is $Q(q)/(2\pi)$. Both elliptic integrals satisfy $(1-q^2)y''+(1-3q^2)y'/q-y=0$, from the hypergeometric equation in $q^2$. Their Wronskian gives $Q'(q)=C/[q(1-q^2)K(q)^2]$. Since $K(\sqrt{1-q^2})=\log(4/q)+O(q^2\log(1/q))$ and $K(q)=(\pi/2)(1+q^2/4+O(q^4))$, comparison of the leading logarithm after integration gives $C=-\pi/2$. Expanding $Q'$ and integrating the remainder then yields
$$
 Q(q)=\frac2\pi[\log(4/q)-q^2/4+O(q^4)],\qquad
 b=4q(1+q^2/12+O(q^4)).
$$
Thus the density is $\pi^{-2}[\log(16/b)-b^2/96+O(b^4)]$. After setting $t=ab$, the zeroth and logarithmic moments of $\log(1+e^{-t})$ are the value and derivative at $s=1$ of $\Gamma(s)(1-2^{-s})\zeta(s+1)$, and its second moment is $7\pi^4/360$. Integrating the remainder costs $O(a^{-5})$. This gives the displayed expansion.

**How accurately does the limiting curve predict a finite clean chain?** For every $n\ge1$ and $0<a\le n/2$ there is an absolute bound
$$
 \left|\frac{E_{a/n}(n)}{n}-\mathcal H_1(a)\right|\le C\frac an .
$$
Thus the leading $\log(a)/(12a)$ still describes the physical density when $a\to\infty$ and $a^2=o(n\log a)$. The constant term of order $1/a$ is retained when $a^2=o(n)$, and the term of order $a^{-3}$ when $a^4=o(n)$.

Write $N=2n+1$, $\theta_i=\pi i/N$, $1\le i\le2n$, and divide $[0,\pi]$ into $2n$ equal cells of width $h=\pi/(2n)$. For any choice $I$ of $n$ energies, put mass $1/n$ uniformly in each selected angular cell. Its density is bounded by $2/\pi$, the angular cap in the variational formula. The sign boundary lies exactly between the two middle cells. The first $n$ rows of the orthogonal sine matrix give
$$
 |\det U_{L,I}|^2=(2/N)^n\prod_{i\in I}\sin^2\theta_i
 \prod_{i<j\in I}|2\cos\theta_i-2\cos\theta_j|^2 .
$$
This follows because $\sin(k\theta)/\sin\theta$ is monic of degree $k-1$ in $2\cos\theta$. Uniformly in the selection, the logarithm of this minor squared differs by $O(n)$ from $n^2$ times the continuum log energy of the smeared measure.

To see the cancellation at coincident nodes, split the cosine difference into its two log-sine terms, at half the angular difference and half the angular sum. For cells separated by $d\ge2$ index steps, averaging the difference term over both cells differs from its value at their centers by $O((d-1)^{-2})$. The linear Taylor term integrates to zero. For adjacent cells the error is $O(1)$ by rescaling the integrable logarithm. The actual node differences are $2n/N$ times the center differences, changing the logarithms by $O(1/n)$ uniformly since $s\cot s$ is bounded for $0<s\le\pi/2$. All off-diagonal errors for this term total $O(n)$. For the sum term the variation between a distinct cell pair and the two nodes is $O(1/l)$, where $l=\min(i+j-2,4n-i-j)\ge1$. There are $O(l)$ such pairs for each $l$, giving another $O(n)$. On the diagonal the difference term contributes $-\log n+O(1)$ per selected cell. The diagonal sum terms total $O(n)$ by summing the integrable endpoint logarithms, including their cell averages in the first and last cells. Thus the diagonal contributes $-n\log n+O(n)$, exactly the scale of $n\log(2/N)$. Also $\sum_{i\in I}|\log\sin\theta_i|=O(n)$. This proves the stated $O(n)$ minor estimate.

Conversely, for any capped angular probability measure $\nu$, round $n$ times its cumulative mass down to integers at successive cell boundaries. Each increment is zero or one and the total is $n$. The resulting smeared selection has cumulative distribution differing by $O(1/n)$ uniformly. Its mass to the right of $\pi/2$ can only increase, which matters for arbitrarily large positive fields. The two energies differ by $O(1/n)$. Indeed put $a_j=\int\cos(j\theta)d\nu(\theta)$ and let $\Delta_j$ be the difference of the two cosine moments. The log energy is $-2\sum_{j\ge1}a_j^2/j$ by the two log-sine Fourier series; Abel regularization converges under the bounded angular densities. Both moment sequences have bounded $\ell^2$ norm by Parseval. Integration by parts gives $\Delta_j/j$ as a sine coefficient of the difference of the cumulative distributions, so this sequence has $\ell^2$ norm $O(1/n)$. Cauchy–Schwarz yields the claimed energy error.

Consequently $Q_n(t)=n^{-2}\log\det[I+(e^{nt}-1)P_{LL}]$ differs from $F_1(t)$ by at most $C/n$ uniformly for all $t\ge0$. Apply the minor bound to every term of Cauchy–Binet for the upper estimate and round a continuum maximizer for the lower one. The logarithm of the number of terms costs at most $2n\log2$ before normalization. The scaled occupation logits occur in opposite pairs. If $b_j=n^{-1}|\log((1-\nu_j)/\nu_j)|$, replacing each log-sum by its positive part therefore gives
$$
 Q_n(t)=t/2+(2n)^{-1}\sum_j(t-b_j)_++O(1/n).
$$
The corresponding limiting hinge average is $2F_1(t)-t$. For $f_a(t)=\log(1+e^{-at})$ one has $f_a(b)=\int_0^\infty f_a''(t)(t-b)_+dt$ and $\int_0^\infty f_a''(t)dt=a/2$. Thus averaging $f_a(b_j)$ differs from $\mathcal H_1(a)$ by $O(a/n)$. The exact single-mode entropy at order $\alpha=a/n$ is $[f_a(b_j)-\alpha f_n(b_j)]/(1-\alpha)$. For $\alpha\le1/2$ its difference from $f_a(b_j)$ is bounded by $2\alpha\log2$. This proves the finite-chain estimate.
:::
