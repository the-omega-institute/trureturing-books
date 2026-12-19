# Sharp station counts for shared-axis recovery

## Exponential amplification with full two-station data {#ou-rh-axis-two-station-joint}

Two arbitrarily close acute stations retain the sharp single-block exponential rate when the reconstruction uses every raw moment through degree $k$. For $k=4r$ or $k=4r+2$, the worst entrywise gain $G_k^{(2)}$ satisfies
$$
c_1 r^{-1/2}(27/16)^r\le G_k^{(2)}\le c_2 r^{-1/2}(27/16)^r
$$
for absolute positive constants $c_1,c_2$ and sufficiently large $r$. The upper bound uses only single-axis raw moments of the target degree. At degree eight the separated orthogonal target with four powers at each station has exact gain $57/56$ against the full collection. [Entrywise inversion for one station block](appendix-a-native-rh-shared-axis-recovery.md#ou-rh-axis-entrywise-balanced)

### A functional bounded on every raw moment

Let $A,B$ be unit station vectors, $c=A\cdot B$, and $R_{a,b}(c)=\mathbb E[(u\cdot A)^a(u\cdot B)^b]$ for a uniform axis $u$ on the two-sphere. Multiplying the axis by an independent Gaussian radius and applying the Gaussian pairing formula shows that $R_{a,b}$ has nonnegative coefficients in $c$. It vanishes for odd $a+b$, and for even $a+b$ its coefficient sum is $R_{a,b}(1)=1/(a+b+1)$. Every two-axis raw test is a product $R_{a,b}R_{d,e}$ because the axes are independent.

Use the real linear functional $L(P)=\operatorname{Re}P(i\sqrt3)-P(0)$. It kills constants and odd powers and sends $c^{2j}$ to $(-3)^j$ for $j\ge1$. To bound $R_{a,b}(i\sqrt3)$ use station exchange to take $a\ge b$ and put $N=a+b$. Let $\alpha^2=2/\sqrt3$, $\beta^2=\alpha^2-1$, and $\gamma^2=\alpha^2+1$ with positive roots. The complex vectors $(\alpha,i\beta,0)$ and $(i\alpha,\gamma,0)$ have bilinear squared lengths one and bilinear product $i\sqrt3$. Thus they compute the continued polynomial by the same pairing formula.

For a real uniform axis $(X,Y,Z)$ put $S=X^2+Y^2$ and $\delta=Y^2/(\alpha^2 S)$ off the measure-zero set $S=0$. The squared moduli of its two complex projections are $\alpha^2S(1-\delta)$ and $\alpha^2S(1+\delta)$. When $b\le N/3$, the projections give the monomial bound
$$
\alpha^N S^{N/2}(1-\delta^2)^{b/2}(1-\delta)^{(a-b)/2}
\le\alpha^N S^{N/2}\exp(-N\delta/6).
$$
Indeed $a-b\ge N/3$ and $\log(1-\delta)\le-\delta$. The azimuth $\phi$ is uniform and independent of $Z$, which is uniform on $[-1,1]$. Therefore $\delta=\sin^2\phi/\alpha^2$. The means of $S^{N/2}$ and $\exp(-N\delta/6)$ are each $O((N+1)^{-1/2})$ by Gaussian bounds in $Z$ and in the distance of $\phi$ to a multiple of $\pi$.

When $N/3\le b\le N/2$ and $N>0$, use the complex vectors $(\sqrt{3/2},i/\sqrt2,0)$ and $(i/\sqrt2,\sqrt{3/2},0)$. Their bilinear Gram matrix is the same. The sum of squared moduli of their projections is $2S\le2$. Put $\theta=b/N$. Maximizing the product at fixed sum bounds the monomial modulus by $(2(1-\theta)^{1-\theta}\theta^\theta)^{N/2}$. On $1/3\le\theta\le1/2$ this is at most $(2(4/27)^{1/3})^{N/2}$. Since $2(4/27)^{1/3}<\alpha^2$, this bound has a strictly smaller exponential base. Together these cases give $|R_{a,b}(i\sqrt3)|\le C\alpha^N/(N+1)$ with $C$ independent of both powers.

For a product of raw tests of combined degree $D\le k$, one row has degree at least $D/2$. Its continued product is accordingly bounded by $C'\alpha^D/(D+1)\le C''\alpha^k/(k+1)$. For the last inequality split at $D=k/2$ and use the exponential decay of $\alpha^{-k/2}$ below the split. The contribution from $P(0)$ is at most one and is absorbed by increasing $C''$. This gives the same bound for $L$ on the full raw collection.

Any real linear functional on the finite polynomial space with $L(1)=0$ can be realized up to a common positive factor as the difference of two probability laws supported on any prescribed interval $(c_0,1)$, with $0<c_0<1$. On a closed subinterval of positive length, use the normalized uniform reference. Its polynomial Gram matrix is positive definite because a nonzero polynomial cannot vanish on an interval. Solve the Gram equations for a bounded polynomial density $h$ representing the functional. The densities $1+\epsilon h$ and $1-\epsilon h$ give the two laws for sufficiently small $\epsilon>0$. To lift them to station pairs, use a uniform first vector and a uniform azimuth for the second vector at the prescribed inner product. This construction preserves the ratios of moment differences. Taking $c_0$ close to one forces the desired station separation.

### The orthogonal observation

For Haar orthonormal axes $(u,v)$ define $Y_{r,s}(c)=\mathbb E[(v\cdot A)^{2r}(u\cdot B)^{2s}]$. Its exact polynomial is
$$
Y_{r,s}(c)=
\frac{(2r-1)!!(2s-1)!!}{(2(r+s)+1)!!}
\sum_{j=0}^{\min(r,s)}\binom rj\binom sj(1-c^2)^j .
$$
Here $(-1)!!=1$. Conditional on $u$, the circle average of $(v\cdot A)^{2r}$ is $\binom{2r}{r}4^{-r}(1-(u\cdot A)^2)^r$. Replace the sphere average by that of a standard three-dimensional Gaussian $G$, dividing by its radial moment of degree $2(r+s)$. In coordinates with $A=e_3$, write $H=G_1^2+G_2^2$. The Gaussian generating function, for the real parameters $x,y$ near zero, is
$$
\mathbb E\exp\big(x(G\cdot B)^2/2+yH/2\big)
=(1-y)^{-1}\left(1-x\left(1+(1-c^2)\frac{y}{1-y}\right)\right)^{-1/2}.
$$
This follows by first tilting the Gaussian by $yH/2$, which multiplies the variances along the first two axes by $(1-y)^{-1}$. The coefficient of $x^s$ is proportional to $(1-y)^{-1}(1+(1-c^2)y/(1-y))^s$. Extracting $y^r$ gives the binomial sum because $[y^{r-j}](1-y)^{-1-j}=\binom rj$. The prefactor is the aligned value at $c=1$, where the two projections of the one station are two coordinates of a uniform sphere point. This derives the polynomial on real $c$ and justifies evaluation by $L$.

Applying $L$ replaces each power $(1-c^2)^j$ by $4^j-1$. In the balanced case $s=r$, the aligned value is of order $4^{-r}/r$ by Stirling's formula. The sum $\sum_j\binom rj^2 4^j$ equals $9^r$ times the collision probability of two independent binomial variables with $r$ trials and success probability $2/3$. This probability is of order $r^{-1/2}$. The upper bound follows from the largest binomial atom, and the lower bound follows from Chebyshev's inequality on an interval of $O(\sqrt r)$ integers and Cauchy–Schwarz. The subtracted sum is $\binom{2r}{r}$ and is exponentially smaller. For $s=r+1$, each positive summand weakly increases while the aligned prefactor is multiplied by $(2r+1)/(4r+3)$. Dividing the resulting order $(9/4)^r r^{-3/2}$ lower bound by $C''\alpha^k/(k+1)$ gives the claimed gain since $\alpha^4=4/3$.

### Matching upper bound from a single raw axis

Fix one target plane monomial of total degree $k=4r+2\epsilon$ with $\epsilon\in\{0,1\}$, and let $P(c)$ be its average over the ordered orthonormal pair $(u,v)$. Explicitly, the integrand is
$$
(u\cdot A)^{a_1}(v\cdot A)^{a_2}(u\cdot B)^{b_1}(v\cdot B)^{b_2},
\qquad a_1+a_2+b_1+b_2=k.
$$
The exponents are nonnegative integers. If the two station degrees have common parity $e$, then $P(c)=c^e\sum_j p_j c^{2j}$ with $j\le\lfloor m/2\rfloor$ and $m=2r+\epsilon-e$. To see the degree and parity, rotate real unit stations so the first is a coordinate vector and the second has coordinates $(c,\sqrt{1-c^2},0)$. Reflection in the transverse coordinate kills odd powers of the square root. Exchanging stations bounds the degree by the smaller station degree. This averaging formula also works for complex unit stations with the same bilinear Gram matrix. Indeed the real homogeneous average extends to a polynomial in the two squared lengths and the dot product. To verify this directly, start with the station of greater degree, normalize the vectors in the same coordinate calculation, and undo the normalization. The expansion has terms proportional to $(A\cdot A)^{(p-q)/2}(A\cdot B)^{q-2j}((A\cdot A)(B\cdot B)-(A\cdot B)^2)^j$ for station degrees $p\ge q$ of the same parity. The identity on real vectors then extends polynomially.

**Coefficient bound.** For complex $c$ of modulus $t$, use the symmetric Gram representatives $(s,d,0)$ and $(d,s,0)$, where $s=(\sqrt{1+c}+\sqrt{1-c})/2$ and $d=(\sqrt{1+c}-\sqrt{1-c})/2$. Their bilinear squared lengths are one and their product is $c$. The squared Hermitian length of either vector is $g(c)=(|1+c|+|1-c|)/2$. For real directions the matrix of squared projection moduli has top eigenvalue $(1+g(c))/2$, with gap at least one to the remaining eigenvalues. This follows by writing the complex vector as real part plus $i$ times imaginary part. The two eigenvalues in that span have sum $g(c)$ and difference equal to the absolute bilinear squared length. Thus every projection modulus is at most $\lambda(t)^{1/2}$, where $\lambda(t)=(1+\sqrt{1+t^2})/2$.

On any fixed compact interval of radii in $(0,\infty)$ the Cauchy integral has the stronger bound
$$
|[c^\ell]P(c)|\le C k^{-2}\lambda(t)^{k/2}t^{-\ell}.
$$
Here is the frame estimate giving the power of $k$. For $c=t e^{i\theta}$, concavity of the square root gives $(1+g(c))/2\le\lambda(t)-\eta\cos^2\theta$ for some uniform $\eta>0$ on the interval. On the compact interval $[t_-,t_+]$ take $\eta=t_-^2/(4(1+t_+)^3)$. Indeed the square root has second derivative at most $-1/(4(1+t_+)^3)$ on $(0,(1+t_+)^2]$. Applying this strong-concavity bound to the two points $1+t^2\pm2t\cos\theta$, and extending to zero by continuity, gives the stated deficit. Let $P_a,P_b$ be the top spectral projectors of the two real projection forms. Near the compact set $[t_-,t_+]\times\{\pi/2,3\pi/2\}$ they are continuous because the eigenvalue gap is one. On that set $s$ is real and $d$ is purely imaginary, with $s^2-|d|^2=1$. The two projection forms are diagonal with swapped first two entries, so their top projectors are orthogonal. Compactness supplies a single positive angular width in which $\operatorname{tr}(P_aP_b)\le1/4$, hence $|a_0\cdot b_0|\le1/2$. On the complement of these neighborhoods, $|\cos\theta|$ has a positive lower bound, so the spectral deficit gives an exponential gap.

For a compact radius interval $[t_-,t_+]$, fix $M_*=\lambda(t_+)$ and choose $\nu>0$ with $(1+2t_+^2)^\nu<\lambda(t_-)$. If either station degree is at most $\nu k$, represent the other station by a real unit vector and the small-degree station by $(c,\sqrt{1-c^2},0)$. The resulting frame integral is at most $(1+2t_+^2)^{\nu k/2}$ and thus has a uniform exponential gap. Otherwise both $a_1+a_2$ and $b_1+b_2$ exceed $\nu k$. Choose the larger exponent from each of the two pairs of exponents. Each chosen row power is at least $\nu k/2$. With $M=(1+g(c))/2$, the squared projection onto a real unit direction $u$ is at most $M-\xi$ with $\xi=1-(u\cdot a_0)^2$ by the gap between the top eigenvalue and the other eigenvalues. Raising the squared modulus to $p/2$ gives $M^{p/2}(1-\xi/M)^{p/2}\le M^{p/2}\exp(-\nu k\xi/(4M_*))$. Applying this estimate twice and bounding each remaining power by the corresponding power of $M^{1/2}$ gives
$$
M^{k/2}\exp\!\left[-\frac{\nu k}{4M_*}
\big(2-(u\cdot a_0)^2-(w\cdot b_0)^2\big)\right].
$$
Here $w=u$ when the selected powers share a row. Near the imaginary directions, $2-(u\cdot a_0)^2-(u\cdot b_0)^2\ge1/2$, since the sum of the two rank-one projectors has largest eigenvalue $1+|a_0\cdot b_0|$. This gives a uniform exponential bound in the same-row case. For the conditional estimate put $\alpha=\nu/(4M_*)$ and $\rho(u)=\|\operatorname{Proj}_{u^\perp}b_0\|$. In a circle coordinate whose first direction is the normalized projection when $\rho(u)>0$, one has $w\cdot b_0=\rho(u)\cos\phi$. If $\rho(u)=0$, any direction gives the same identity. Since $0\le\rho(u)\le1$ and $\sin\phi\ge 2\phi/\pi$ on $[0,\pi/2]$,
$$
\int_0^{2\pi} e^{-\alpha k(1-\rho(u)^2\cos^2\phi)}\,\frac{d\phi}{2\pi}
\le\frac{2}{\pi}\int_0^{\pi/2}e^{-\alpha k(2\phi/\pi)^2}\,d\phi
\le\frac{\sqrt{\pi}}{2\sqrt{\alpha k}}.
$$
The bound is uniform in $u$. Separately, the sphere marginal $u\cdot a_0$ is uniform on $[-1,1]$, so its average is bounded by $\int_0^1 e^{-\alpha k(1-z)}dz\le1/(\alpha k)$ using $1-z^2\ge1-|z|$. Integrating in that conditional order bounds the Haar integral by $\sqrt{\pi}/(2(\alpha k)^{3/2})$. These estimates apply with the same constants to all exponent splits. Finally $M^{k/2}\le\lambda(t)^{k/2}\exp(-c_* k\cos^2\theta)$ for a uniform $c_*>0$. Its integral in $\theta$ supplies $O(k^{-1/2})$. Angles outside the neighborhoods and the small-degree case contribute exponentially smaller terms.

Write $H(x)=x\log x$ with $H(0)=0$. Let $B_j$ be the absolute coefficient of $c^{2j}$ in the balanced separated target $Y_{r,r}$, so
$$
B_j=Y_{r,r}(1)\frac{(2r-j)!}{j!(r-j)!^2},
\qquad
F_0(x)=H(2-x)-H(x)-2H(1-x)-2\log2 .
$$
The formula follows by expanding the binomial sum and applying Vandermonde's convolution. For $x=j/r$ in a compact subinterval of $(0,1)$, take $t^2=x(2-x)/(1-x)^2$. Direct substitution gives $\lambda(t)^{2r}t^{-2j}=\exp(rF_0(x))$. Stirling gives $B_j\asymp r^{-2}\exp(rF_0(x))$ on that subinterval. The Cauchy estimate and the bounded factors from $\epsilon,e$ show $|p_j|\le C B_j$ there. Uniformly up to the endpoints one has $|p_j|\le r^{O(1)}B_j$. For this use the pointwise bound $\lambda(t)^{k/2}$ and optimize $t$ with $x=(2j+e)/(2r+\epsilon)$, taking the limit at zero or one. The exponent is $(r+\epsilon/2)F_0(x)$, which differs from $rF_0(j/r)$ by $O(\log r)$ because the two arguments differ by at most $1/r$ and $H$ has modulus $O(\eta\log(2/\eta))$ for $0<\eta\le1/2$. This follows by integrating $1+\log x$, including near zero. Uniform Stirling gives $\log B_j=rF_0(j/r)+O(\log r)$.

**Newton inversion.** Use the single-axis raw rows $R_{2(m-b)+e,\,2b+e}$ for $0\le b\le\lfloor m/2\rfloor$. Their coefficient of $c^{2j+e}$ is
$$
w_b\,\frac{\prod_{i=0}^{j-1}(x_b-x_i)}{(e+1/2)_j\,j!},
\qquad
x_b=b(m-b),\qquad
w_b=\frac{2^{-e}(e+1/2)_b(e+1/2)_{m-b}}{(3/2)_{m+e}} .
$$
Here $(z)_j$ is the rising factorial. Put $U=m-b$ and $V=b$. For $0\le j\le V$, the Gaussian pairing count with $2j+e$ cross pairs, divided by the degree-$k$ Gaussian radial moment on $\mathbb R^3$, gives
$$
[c^{2j+e}]R_{2U+e,2V+e}
=\frac{(2U+e)!(2V+e)!}
{(2j+e)!\,2^{m-2j}(U-j)!(V-j)!\,(2m+2e+1)!!}.
$$
Indeed, choose the cross slots at each station, match the two chosen sets bijectively, and pair the remaining $2(U-j)$ and $2(V-j)$ slots within their stations. At $j=0$ use $(2U+e)!/(2^U U!)=2^U(e+1/2)_U$ and $(2m+2e+1)!!=2^{m+e}(3/2)_{m+e}$ to get $w_b$. Dividing by that value contributes $4^j e!/(2j+e)!=1/((e+1/2)_j j!)$ times $\prod_{i<j}(U-i)(V-i)$. Each product factor is $x_b-x_i$. For $j>V$ the pairing count and the Newton product both vanish. The nodes $x_b$ are distinct and increasing on this range. In coefficient space prescribe the linear functional that sends the $j$th Newton product to $(e+1/2)_j\,j!\,p_j$. Its values on the cardinal interpolation polynomials give weights at the nodes. Equivalently, the coefficient of the $j$th Newton product of any polynomial is its divided difference at $x_0,\ldots,x_j$. The explicit formula for these differences shows that the total absolute weight of the raw rows needed to recover $P$ is at most the sum over $0\le b\le j\le\lfloor m/2\rfloor$ of
$$
\frac{|p_j|(e+1/2)_j\,j!}{w_b\prod_{0\le i\le j,\,i\ne b}|x_b-x_i|}.
$$
This gives a linear upper bound for differences of any two laws, using raw data of total degree $k$.

For the reference $\epsilon=e=0$, write $w_b^0$ for the row weight and let $\mathcal W_{r,\epsilon,e}(j,b)$ be the displayed summand with $|p_j|$ removed. Put $\delta=\epsilon-e$. Direct rising-factorial cancellation gives
$$
\frac{w_b}{w_b^0}=(2b+1)^e
\frac{(2r-b+1/2)_\epsilon}{(2r+3/2)_\epsilon},
\qquad
\frac{\mathcal W_{r,\epsilon,e}(j,b)}{\mathcal W_{r,0,0}(j,b)}
=\left(\frac{2j+1}{2b+1}\right)^e
\frac{(2r+3/2)_\epsilon}{(2r-b+1/2)_\epsilon}
\prod_{\substack{0\le i\le j\\i\ne b}}\frac{2r-b-i}{2r-b-i+\delta}.
$$
The first two factors together are at most $3(2r+1)$ globally since $b\le j\le r$, and bounded whenever $b/r$ is bounded away from zero. For $\delta\ge0$ the node product is at most one. For $\delta=-1$ one has $j\le r-1$ and $2r-b-j\ge2$. Restoring the omitted factor only increases the product, and the full consecutive product telescopes to $(2r-b)/(2r-b-j-1)\le2r$. In a fixed neighborhood of the interior maximum with $j/r+b/r<2$ bounded away from two, the denominator is bounded below by a positive multiple of $r$. Thus the complete ratio is $O((r+1)^2)$ globally and $O(1)$ there. Combining with the two coefficient estimates above gives the same local constant and global polynomial comparison with the reference summand using $B_j$.

For $b<r$ the reference summand is exactly
$$
\frac{w_r}{w_b}\,
\frac{(1/2)_j(2r-j)!(2r-b-j-1)!(2r-2b)}
     {(r-j)!^2\,b!\,(j-b)!\,(2r-b)!},
$$
with reference weights. Here the product of the $|b-i|$ gives $b!(j-b)!$, and the remaining product excludes the factor $2r-2b$. The exceptional summand $b=j=r$ is $(1/2)_r/r!$. At $x=j/r$, $y=b/r$ the reference log summand is $rF(x,y)+O(\log r)$ uniformly. The required uniform estimate follows from Stirling's formula at every integer $1\le L\le 2r+2$,
$$
\log\Gamma(L+s)=H(L)-L+(s-\tfrac12)\log L+\tfrac12\log(2\pi)+O(1/L),
\qquad s\in\{0,\tfrac12,1\}.
$$
At $L=0$ the admissible positive shifts give finite constants and $H(0)=0$. The shift zero in $(2r-b-j-1)!=\Gamma(2r-b-j)$ has $L\ge1$ for $b<r$. The remaining factor $2r-2b$ lies between $2$ and $2r$. In $w_r/w_b$, the common radial denominator cancels, leaving $\Gamma(r+1/2)^2/(\Gamma(b+1/2)\Gamma(2r-b+1/2))$. Substituting these expressions cancels the terms linear in $L$ and the terms in $r\log r$, giving
$$
F(x,y)=H(x)+H(2-x)-2H(1-x)+H(2-x-y)-2H(y)-H(x-y)-2H(2-y).
$$
On compact subsets of $0<y<x<1$, every unshifted gamma argument is comparable to $r$. The shifts contribute powers $r^0$ in the numerator and $r^{5/2}$ in the denominator, and $2r-2b$ contributes a factor of order $r$. Thus the summand is of order $r^{-3/2}\exp(rF(x,y))$. At $b=j=r$, the exceptional summand is of order $r^{-1/2}$ and $F(1,1)=0$. The maximum on the closed triangle is unique and interior. For fixed $0<x<1$, the second derivative is $F_{yy}=1/(2-x-y)-1/(x-y)-2/y-2/(2-y)<0$, since $2-x-y>x-y$. The first derivative vanishes when $(x-y)(2-y)^2=(2-x-y)y^2$. This gives $y=1-\sqrt{(1-x)/(1+x)}$. Substitution gives the ridge value
$$
-H(x)+H(2-x)-H(1-x)+H(1+x)-2\log2.
$$
Write $G(x)$ for this ridge value. For $0<x<1$, the $y$ derivative tends to positive infinity at $y=0$ and negative infinity at $y=x$. Strict concavity proves $F(x,y)\le G(x)$ on the entire closed vertical segment. By continuity this inequality also holds at $x=0,1$, including the corners. The derivative $G'(x)=\log((1-x)(1+x)/(x(2-x)))$ changes sign only at $x=1/2$, and $G(0)=G(1)=0$. Therefore on the entire closed triangle $F$ has a unique maximum $F_*=\log(27/16)$ at $(1/2,1-1/\sqrt3)$. The $y$ curvature and the ridge curvature are both strictly negative at the maximum. The Hessian is negative definite by its Schur complement.

Choose a fixed small open ball about the maximum, with closure in the interior of the triangle. There $F\le F_*-\gamma((x-1/2)^2+(y-1+1/\sqrt3)^2)$ for a fixed $\gamma>0$. For every real $a$, monotonicity on either side of its center bounds $\sum_{i\in\mathbb Z}\exp(-\gamma(i-a)^2/r)\le 2+\sqrt{\pi r/\gamma}$. Thus the local sum is $O(r^{-1/2}e^{rF_*})$ after multiplying the interior prefactor $r^{-3/2}$. The complement of that ball in the closed triangle is compact, and the maximum there is at most $F_*-\kappa$ for some $\kappa>0$. This includes all boundary faces. The proved global coefficient and weight bounds and the uniform Stirling bound therefore give a total outside contribution at most $C(r+1)^A e^{r(F_*-\kappa)}$ for absolute constants $C,A$, absorbing the number of grid points. This is $O(r^{-1/2}e^{rF_*})$. Adding the two contributions proves the uniform upper bound $C r^{-1/2}(27/16)^r$.

### Exact gain for one degree-eight target

Modulo constants, the target with $r=s=2$ satisfies
$$
Y_{2,2}=\frac38 R_{4,4}-\frac9{14}R_{2,2}\pmod{\mathbb R}.
$$
Taking absolute coefficients gives the upper bound $57/56$. For the matching lower bound, take a functional vanishing on the constant with values $(-3,-15/2,18,495/8)$ on $(c,c^2,c^3,c^4)$. The raw values all have absolute value at most one, and $R_{4,4}$ and $R_{2,2}$ take values $1$ and $-1$. The finite check uses the exact coefficient of $c^j$ in $R_{a,b}$ for $a+b$ even and $0\le j\le\min(a,b)$ with $j\equiv a\bmod 2$,
$$
\frac{\binom aj\binom bj j!(a-j-1)!!(b-j-1)!!}{(a+b+1)!!}.
$$
The coefficient counts the $j$ cross pairs and the within-station pairs in a Gaussian pairing. Substitution in the products $R_{a,b}R_{d,e}$ with $a+b+d+e\le8$ gives the stated finite bound, checked by exact rational enumeration in the replay. The same Gram construction realizes this functional by acute pair laws.

## Exact gains through degree ten at two, three, and four stations {#ou-rh-axis-fixed-station-finite}

Use all the raw moments through degree $k$ and take the largest coordinatewise gain over plane targets through the same degree. The following values hold for laws supported on arbitrarily close, acute station configurations.

| $k$ | Two stations | Three stations | Four stations |
| --- | ---: | ---: | ---: |
| $4$ | $1$ | $1$ | $9/5$ |
| $6$ | $1$ | $9/7$ | $2$ |
| $8$ | $57/56$ | $41/28$ | $73/21$ |
| $10$ | $97/77$ | $1264/693$ | $4$ |

With four stations the unrestricted gain is attained at degree six. The smaller even row degree is at most two, so triangular inversion has gain at most $2$. At degree eight the unrestricted gain is $25/7$ by the equal-row formula, since rows of smaller even degree have gain at most $2$. Thus four stations cannot attain the unrestricted value at degree eight. [Equal-row inversion](appendix-a-native-rh-shared-axis-recovery.md#ou-rh-axis-entrywise-balanced) · [Two-station asymptotic](#ou-rh-axis-two-station-joint)

### Raw and plane moment polynomials

Write $g_{ij}=A_i\cdot A_j$ for unit stations $A_i$, and use vectors of station powers $\mathbf a,\mathbf b$ for the two rows. Let $W_{\mathbf a}$ be the Gaussian pairing sum for the corresponding station slots, with weight $g_{ij}$ for an edge between stations $i,j$. The single-axis row is $R_{\mathbf a}=W_{\mathbf a}/(|\mathbf a|+1)!!$ for even row degree. The raw test is $R_{\mathbf a}R_{\mathbf b}$. Both raw and orthogonal rows vanish if either row degree is odd.

For the plane target $P_{\mathbf a,\mathbf b}$, condition on the first axis $u$ and average the second over the perpendicular circle. With $h=|\mathbf b|/2$, the exact polynomial is
$$
P_{\mathbf a,\mathbf b}
=\frac{1}{2^h h!}
\sum_{\substack{0\le\mathbf d\le\mathbf b\\|\mathbf d|\ {\rm even}}}
(-1)^{|\mathbf d|/2} (|\mathbf d|-1)!!
\binom{\mathbf b}{\mathbf d} W_{\mathbf b-\mathbf d} R_{\mathbf a+\mathbf d}.
$$
Here $\binom{\mathbf b}{\mathbf d}=\prod_i\binom{b_i}{d_i}$ and $(-1)!!=1$. The denominator is the Gaussian radial moment in two dimensions. Each projected pairing has weight $g_{ij}-(u\cdot A_i)(u\cdot A_j)$. Choosing the slots for the negative terms gives the binomial factor, and pairing those slots gives the double factorial. This calculation uses the unit-sphere radial moment in $R_{\mathbf a+\mathbf d}$.

### Exact finite certificates and their realizability

For two or three stations the off-diagonal Gram entries range over an open set, so their monomials are independent. For four stations use the quotient by $\det(g_{ij})$. To check that this is the complete relation, regard the determinant as a quadratic in $g_{34}$, with leading coefficient $-(1-g_{12}^2)$. Its content in the other five variables is one. Neither factor $g_{12}\pm1$ divides its constant term, as seen by setting $g_{13}\ne0$ and the other off-diagonal entries except $g_{12}$ to zero. On an open set of the other five entries, choose a positive definite Gram matrix for the first three stations. The two choices of unit fourth station with prescribed projections on the first two yield distinct values of $g_{34}$ generically. A polynomial vanishing on the unit configurations vanishes at both roots. Division over the fraction field and Gauss's lemma give divisibility by the determinant. A relation valid on any open acute cap holds on all unit configurations by real analytic continuation on the connected product of spheres. With the lexicographic order on the entries $g_{12},g_{13},g_{14},g_{23},g_{24},g_{34}$, the leading term of the determinant is $g_{12}^2g_{34}^2$, so reduction preserves the degree bound.

After removing constants the problem is a finite linear program on moment differences in each station sign parity. A station flip acts on the Gram variables by $g_{ij}\mapsto s_i s_jg_{ij}$ with $s_i\in\{-1,1\}$. Every row and target has the character given by its total station powers. The determinant respects every such parity. A witness for one parity can be extended by zero on the others. Its realizability does not require the acute cap to be invariant under station flips. Instead, choose a reference probability with positive density on a closed neighborhood inside the cap, and use the positive definite Gram matrix of the restricted polynomial basis to solve for a bounded density representing the functional. The functional kills constants. Adding and subtracting a sufficiently small multiple of the density gives two probability laws and preserves the ratio.

The replay enumerates targets up to station permutation and exchange of the two rows, together with all degree-bounded raw polynomials. For each of the 1,110 target polynomials across the table it verifies an exact rational linear combination of raw polynomials modulo constants. The sum of absolute coefficients is an upper certificate. For each table entry it verifies a rational functional obeying all raw bounds and attaining that entry. The numerical linear program supplies candidate supports and the rational identities and inequalities are checked independently.

For the six-degree three-station value, put $x=g_{12}$, $y=g_{13}$, and $z=g_{23}$. Take the target with first-row powers $(0,1,3)$ and second-row powers $(1,1,0)$. The conditional circle formula gives
$$
P=\frac9{14}\left(\frac{xz}{9}-\frac{y(1+2z^2)}{45}\right).
$$
The two terms in parentheses are raw tests, giving the upper certificate $9/7$. In the target parity the monomial values
$$
L(y)=-3,\quad L(yz^2)=-21,\quad L(y^3)=22,\quad L(xz)=9,\quad L(x^2y)=10
$$
give the two raw values $1$ and $-1$ and satisfy all the other degree-six raw bounds in the exact replay. The witness and the exhaustive upper certificates prove that a third station already increases the full-data worst gain at degree six.

## Minimum station counts for the fourth, eighth, and twelfth degrees {#ou-rh-axis-balanced-station-minimum}

In the full-data problem the minimum station counts attaining the unrestricted gains are four at degree four, eight at degree eight, and twelve at degree twelve. The respective exact gains are $9/5$, $25/7$, and $980/143$. At degrees eight and twelve, every design with fewer stations has gain at most $74/21$ and $23515/3432$, respectively. [Equal-row gain and distinct-station attainment](appendix-a-native-rh-shared-axis-recovery.md#ou-rh-axis-entrywise-balanced) · [Finite gains with two to four stations](#ou-rh-axis-fixed-station-finite)

### A contraction identity for a repeated station

Fix an ordered block of $4r$ labelled slots and a plane target whose second row uses a set $J$ of $2r$ slots. For each $2r$-subset $S$ let $R_S$ be the raw test assigning its slots to row two and its complement to row one. Suppose the slots in the pair $P$ are occupied by the same unit station. Let $R_*$ be the single-axis raw test on the remaining $4r-2$ slots. Then
$$
\sum_{|S|=2r}\tau(S)R_S
=-\binom{2r}{r}\frac{(4r-1)!!}{((2r+1)!!)^2}R_*,
\qquad
\tau(S)=
\begin{cases}
(r-1)/r & |S\cap P|=1,\\
-1 & |S\cap P|\in\{0,2\}.
\end{cases}
$$
For fixed stations the product of the two Gaussian pairing sums counts perfect matchings of the $4r$ labels whose edges stay within rows, with the normalization $((2r+1)!!)^2$. For a matching that pairs the repeated slots together, the pair contributes inner product one. All $\binom{2r}{r}$ row assignments of its edges have weight $-1$. If the repeated slots lie on separate edges, the numbers of assignments placing them in separate and equal rows are $2\binom{2r-2}{r-1}$ and $2\binom{2r-2}{r-2}$. Use the convention that the second count is zero at $r=1$. Their weighted contributions cancel. The remaining matchings give the pairing sum for $R_*$, which has normalization $(4r-1)!!$. The identity therefore holds on individual tuples, on probability laws, and on differences of laws.

### Loss in an attaining row

Normalize the full raw moment difference to have maximum absolute value one. Reverse the difference if necessary to make the target nonnegative. Put $\sigma(S)=(-1)^{|S\cap J|}$. The balanced inverse uses each $R_S$ with sign $\sigma(S)$ and a strictly positive absolute coefficient. The absolute coefficients sum to $g_r$, and let $\mu_r$ be the smallest per-subset absolute coefficient. Put $d_S=1-\sigma(S)R_S$. The loss from $g_r$ is at least $\mu_r\sum_S d_S$.

If the repeated slots lie in opposite target rows, choose $S$ containing exactly one of them. Swapping the repeated slots leaves the raw test unchanged and reverses $\sigma(S)$. The same applies to the complementary pair of subsets, which is distinct. The four deficits sum to four.

If the repeated slots lie in the same target row, exchange the target rows if necessary so the pair lies outside $J$. The signed sum in the contraction identity becomes
$$
\sum_S \tau(S)\sigma(S)
=[x^{2r}]\left(2\frac{r-1}{r}x-(1+x^2)\right)(1+x)^{2r-2}(1-x)^{2r}
=(-1)^r\binom{2r}{r}.
$$
The first factor records the split or unsplit pair. To obtain the last value, factor out $(1-x^2)^{2r-2}$ and read the coefficient from the even part of the remaining polynomial. Thus balanced saturation forces the lower-degree raw value to have magnitude
$$
T_r=\frac{((2r+1)!!)^2}{(4r-1)!!}.
$$
When $T_r>1$, using $|R_*|\le1$ and $|\tau(S)|\le1$ gives
$$
\sum_S d_S\ge \left|\sum_S\tau(S)\sigma(S)d_S\right|
\ge\binom{2r}{r}(1-1/T_r).
$$
These two cases give a loss of at least $\mu_r\min(4,\binom{2r}{r}(1-1/T_r))$ for any repeated station when $T_r>1$. The argument applies to each repeated pair on its own, with arbitrary identifications among the remaining slots.

### Evaluation in the three degrees

Let the signed weights on row-distance averages be listed in order of distance $a$ from $J$. At $r=1,2,3$ these weights are respectively
$$
\begin{aligned}
& (3/5,-3/5,3/5),\\
& (115/168,-5/6,15/28,-5/6,115/168),\\
& (10675/13728,-1645/1144,4375/4576,-875/1716,
     4375/4576,-1645/1144,10675/13728).
\end{aligned}
$$
Each signed weight is divided by $\binom{2r}{a}^2$ to get its per-subset coefficient. The replay checks these inverse identities directly. It expands the raw tilt integral on a basis of the invariant plane biforms, with the two target groups symmetrized. The resulting per-subset minima are $3/20$, $5/336$, and $35/27456$. The values of $T_r$ are $3$, $15/7$, and $35/33$. The corresponding upper bounds for a repeated-station balanced target are $8/5$, $74/21$, and $23515/3432$.

For each degree in the statement, targets outside its balanced block are bounded by earlier inverses. At degree four the one-row target has gain at most $1$. At degree eight the triangular bound for smaller row size at most two gives $2$ and covers the nonbalanced or lower-degree targets. At degree twelve the triangular bound for smaller row size at most four gives $9/2$ and covers these targets. Hence the repeated-station bounds suffice for the full problem through each degree. With $4r$ distinct stations the all-odd functional attains $g_r$ while satisfying all raw moment bounds through that degree. This proves each minimum. The ratio $T_{r+1}/T_r=(2r+3)^2/((4r+3)(4r+1))$ is less than one for $r\ge1$, and $T_4<1$. Beyond degree twelve this contraction alone allows the forced raw value.

### Attainment with one repeated pair from degree sixteen

For every $r\ge4$, a balanced target attains $g_r$ with $4r-1$ stations. The argument uses the converse direction of the contraction condition. Choose the repeated pair in the first target group. Collect its two slots in one dual vector $P$, use $X$ for the other $2r-2$ slots in that group, and use $Y$ for the $2r$ second-group slots. The circular-product witness gives a plane tensor whose balanced raw values are $\sigma(S)$ and whose entire raw block has maximum one. Extend its invariant two-group biform to three dimensions and polarize the two slots in $P$. This gives a lift $U_0(P,X,Y)$ of degrees $(2,2r-2,2r)$. Polarization in the remaining slots will make them distinct singletons.

Contraction of the two $P$ slots is $\frac12\Delta_P$. The matching identity applies to the lift as a tensor identity with this contraction, since matchings of the repeated pair trace its two indices. It fixes the aligned contraction value at $X=Y$ a unit vector as $s=(-1)^{r+1}T_r$. To choose the entire contraction, let $V(X,Y)$ be $s(4r-1)$ times the biform of a uniform real unit vector occupying all $4r-2$ remaining slots. Then $V$ has the required aligned value $s$. Write $a=X\cdot X$, $b=Y\cdot Y$, and $c=X\cdot Y$. The difference $V-\frac12\Delta_P U_0$ is a two-vector invariant biform of even degrees. Its terms have the shape $a^{r-1-j}b^{r-j}c^{2j}$ for $0\le j\le r-1$. Its aligned value is zero, so replacing $c^2$ by $ab$ annihilates it. Thus it is divisible by $ab-c^2$.

Let $D(P,X,Y)$ be the determinant of the Gram matrix of these three real-vector arguments. It equals $(P\cdot(X\times Y))^2$. Hence $D$ vanishes on every planar triple and $\frac12\Delta_P D=ab-c^2$. Correct the lift by
$$
U=U_0+D\,\frac{V-\frac12\Delta_P U_0}{ab-c^2}.
$$
This is a polynomial with the same plane restriction and contraction $V$. By polarization it yields a tensor for the repeated pair and the other distinct stations.

To impose the full raw bounds, restrict to the station parity even at $P$ and odd at every singleton. Begin with the signed functional of mass $s(4r-1)$ obtained by putting all stations at the same uniform vector and projecting to this parity. On all its tests through degree $4r$ the normalized raw value at row degrees $p,q$ has absolute value at most $|s|$. Indeed the only possible total degrees in this parity are $4r-2$ and $4r$, and for even $p,q$ the absolute raw value is $|s|(4r-1)/((p+1)(q+1))$. This is bounded by $|s|$ since $(p+1)(q+1)\ge p+q+1\ge4r-1$. Other parities and odd rows vanish. Now replace the tensor in the block with two $P$ occurrences by $U$. Its difference from the initial tensor is traceless in $P$ and linear in every singleton. Such a tensor changes exactly this block through degree $4r$. For instance, pair it with the corresponding station monomial to get a signed density on the product of uniform spheres. Orthogonality to constants in $P$ eliminates all the other blocks in this parity. Normalization of the sphere moment map recovers the tensor, since the second-degree traceless factor has nonzero multiplier $2/15$ and each linear factor has multiplier $1/3$. The functional has zero mass and can be realized up to scale on an arbitrarily small acute cap by the finite Gram construction. The replaced block is bounded by one, and $|s|=T_r<1$ in the other blocks. This proves attainment with one repeated pair.

At degrees sixteen and twenty the balanced values are $2835/221$ and $7623/323$. They exceed the triangular bounds $10$ and $175/8$ for all other rows and lower degrees. Consequently the full unrestricted gains are attained with fifteen and nineteen stations, respectively. The replay checks the trace correction and every raw row of the prescribed block exactly at both degrees.

## Two repeated pairs at degrees sixteen and twenty {#ou-rh-axis-two-pair-lift}

Fourteen stations attain the full-data degree-sixteen gain $2835/221$. Eighteen stations attain the degree-twenty gain $7623/323$. In each construction two stations occur twice and every other station occurs once. The repeated stations can lie in the same target row or in opposite target rows. [The unrestricted gains and the single-pair lift](#ou-rh-axis-balanced-station-minimum)

Put $n=2r$ and $k=4r$. Let $P,Q$ be the arguments for the repeated pairs, and group the remaining singleton slots by the two target rows into arguments $X,Y$. For repeats in opposite rows, the multidegrees in $(P,Q,X,Y)$ are $(2,2,n-2,n-2)$. For repeats in one row they are $(2,2,n-4,n)$. Let $U_0$ be the polarization of the balanced witness biform at this multidegree. It has the prescribed planar restriction, with balanced raw values $\sigma(S)$ and all raw values of that block bounded by one.

Take the reference tensor $V$ at the same multidegree from a common uniform unit direction, scaled by $s(k-1)$ with $s=(-1)^{r+1}T_r$. In the two degrees considered here the bounds $|s|(k-1)/(k-3)$ are respectively $945/1859$ and $693/3757$. We choose a polynomial $C$ with
$$
C|_{\mathrm{plane}}=0,\qquad
\frac12\Delta_P C=\frac12\Delta_P(V-U_0),\qquad
\frac12\Delta_Q C=\frac12\Delta_Q(V-U_0).
$$

### Exact simultaneous contraction

Use the symmetric Gram matrix $G$ of $(P,Q,X,Y)$. For each pair of three-index sets $I,J$, generate columns by multiplying $\det G_{I,J}$ by every Gram monomial of the residual multidegree. These columns vanish on planar tuples. Their contraction is computed entirely in the Gram variables. In a quadratic argument the trace sends a squared length to $3$ and a product of two dot products to the dot product of their other arguments. Comparing polynomial coefficients gives the simultaneous system above. The replay solves it over the rationals and substitutes the solution into both identities. The sizes of the exact systems are as follows.

| Degree | Repeats in opposite rows | Repeats in one row |
| --- | ---: | ---: |
| $16$ | $28\times58$ | $22\times40$ |
| $20$ | $36\times82$ | $30\times64$ |

The polarization used to form the right-hand side starts with the basis $(A\cdot B)^{2j}(A^2B^2)^{r-j}$ of the two-group biform, where $A^2=A\cdot A$ and $B^2=B\cdot B$. The coefficients are obtained by imposing the alternating balanced raw values using the exact tilt integral. The replay verifies every other row coordinate of the resulting block as well.

### Realizing the full collection of moments

Use station parity even at the two repeated stations and odd at each of the $k-4$ singletons. The common-direction reference functional has mass multiplier $s(k-1)$ before parity projection. For a raw test in the selected parity with even row degrees $p,q$, its value has magnitude $|s|(k-1)/((p+1)(q+1))$. Since $p+q\ge k-4$, this is bounded by $|s|(k-1)/(k-3)<1$.

The tensor $U_0+C-V$ is traceless in each of $P,Q$ and linear in every singleton after polarization. As a density against independent uniform spheres it has zero pairing with tests that omit either repeated station. Every test through degree $k$ which has the selected parity and uses both repeated stations belongs to the target block. Scaling the density by the inverse spherical moment multipliers therefore changes that entire block from $V$ to $U_0+C$. The raw values there equal those of the planar witness, because each raw pair of axes lies in a common plane and $C$ vanishes on it. Other parity components and constants have zero pairing. The finite Gram construction realizes the resulting mass-zero functional on arbitrarily small acute caps, up to a common positive scale. This proves attainment under the complete raw moment bounds.

## Twelve and thirteen stations at degree sixteen {#ou-rh-axis-thirteen-stations}

Thirteen stations attain the unrestricted degree-sixteen gain $2835/221$ under all raw moment bounds through degree sixteen. Three stations occur twice and ten occur once. Two repeated pairs lie in the first target row, with four singletons. The other pair lies in the second target row, with six singletons. [Unrestricted gain](#ou-rh-axis-balanced-station-minimum) · [Two-pair construction](#ou-rh-axis-two-pair-lift)

### Stationwise spherical projection

Fix two real unit raw axes $u,v$ with $c=u\cdot v$. Write $R_{p,q}(c)=\mathbb E[(u\cdot w)^p(v\cdot w)^q]$ for a uniform sphere point $w$. The Gaussian pairing formula gives this polynomial with the sphere normalization. A negative exponent is used only with zero multiplier and the corresponding term is omitted. For a station test $f(w)=(u\cdot w)^p(v\cdot w)^q$ put $d=p+q$.

For a singleton with odd $d$, its projection onto the linear functions of a station argument $z$ is
$$
\Pi_1 f(z)=\frac{3}{d+2}
\big[p R_{p-1,q}(c)(u\cdot z)+q R_{p,q-1}(c)(v\cdot z)\big].
$$
Indeed the vector coefficient is $3\mathbb E[w f(w)]$, and the sphere version of Gaussian integration by parts gives the formula. For a repeated station with even $d$, keep the constant and the harmonic degree-two parts, writing their sum as a homogeneous quadratic:
$$
(\Pi_0+\Pi_2)f(z)
=\frac{6-3d}{2(d+3)}R_{p,q}(c)\|z\|^2
+\frac{15}{2(d+1)(d+3)}
\left[
p(p-1)R_{p-2,q}(c)(u\cdot z)^2+
2pqR_{p-1,q-1}(c)(u\cdot z)(v\cdot z)+
q(q-1)R_{p,q-2}(c)(v\cdot z)^2
\right].
$$
The quadratic harmonic projection is given by the traceless part of $\mathbb E[ww^\mathsf T f(w)]$ multiplied by $15/2$. Two integrations by parts for standard Gaussians and separation of the radial variable give the displayed coefficients. At degrees $1$ for a singleton and $2$ for a repeat the projection is the original test. At degree zero for a repeated station the homogeneous quadratic representative is $\|z\|^2$.

### Exact witness and full raw bounds

Let $U_0$ be the polarized balanced witness at multidegree $(2,2,2,4,6)$, gathering the ten singleton slots into their two target groups for purposes of calculation. Choose $C$ from the replay's finite list of products of three-by-three Gram minors with residual Gram monomials. The coefficients are exact multiples of $1/100$. Since all the minors vanish on a plane, $U=U_0+C$ has the same plane restriction and the same target-block raw values as the balanced witness.

Start with the signed functional formed by placing all stations on one uniform unit vector with mass multiplier $1321/100$, and project it to parity even at the three repeats and odd at all singletons. Its tensor in the target block is denoted by $V$. Add the unique product-sphere density in the tensor product of the linear singleton spaces and the constant-plus-quadratic-harmonic repeat spaces whose target-block tensor is $U-V$. This moment map is invertible because the tensor polynomial restricted to the product of unit spheres is injective on those spaces. Equivalently, its Gram matrix is positive definite. The correction at an arbitrary raw test can be evaluated against the projections above. Multiplication by $\|z\|^2$ as a test in a repeated argument uses a trace of $U-V$.

For fixed $c$, calculate each trace and row assignment by expanding the Gram entries of vectors in the two raw directions. Every edge whose endpoints go to different rows contributes a power of $c$. Integrating a power $c^j$ gives zero for odd $j$ and $1/(j+1)$ for even $j$. Add the common-direction reference value, which for even row degrees $a,b$ is $(1321/100)/((a+1)(b+1))$ in the selected station parity. At most six powers can be added to the ten compulsory singleton powers. The replay enumerates those degree distributions and all their row splits, identifying permutations within each singleton group. It checks exactly 17,795 raw representatives. The maximum absolute value is $1$ in the target block, and the maximum over the remaining representatives is $801/1750<1/2$. The candidate coefficients are embedded in the replay and the verification uses exact arithmetic without solving an optimization problem.

The chosen parity kills constants. The finite Gram construction transfers the resulting mass-zero functional to a scaled difference of probability laws on arbitrarily small acute caps. Its target is $2835/221$ before the common scaling.

### Four repeated pairs

Twelve stations attain the same gain. Use two repeated pairs and four singletons in each target row. The six grouped arguments have multidegree $(2,2,2,2,4,4)$. Keep the same two projections, with even parity at the four repeats and odd parity at the eight singletons. The common-direction reference multiplier is $4681/500$. The corrected top tensor again uses the polarized balanced witness plus a sum of three-by-three Gram minor products. The replay gives its coefficients in thousandths. As before, these minors preserve both the planar restriction and the target-block raw values, and inverting the moment map produces the mass-zero functional in the selected parity.

The eight compulsory singleton powers now allow up to eight additional powers. Enumerating their distributions and row splits with the same projection formula gives 111,332 raw representatives. The exact maximum remains $1$ in the target block, and the maximum outside it is $389/875<1/2$. Hence twelve is an upper bound on the minimum station count for attaining the unrestricted gain.

## Symmetric repeated-pair certificates at degree sixteen {#ou-rh-axis-symmetric-station-certificates}

Eight stations suffice to attain the unrestricted degree-sixteen gain $2835/221$. In the eight-station design every station appears twice, with four stations in each target row. The same verification covers the designs with nine through eleven stations. The exact maxima in the table exclude the target block, whose maximum is one. [Unrestricted gain](#ou-rh-axis-balanced-station-minimum) · [Stationwise projection formulas](#ou-rh-axis-thirteen-stations)

| Stations | Repeated pairs by row | Distinct collateral tests | Exact collateral maximum |
| ---: | :---: | ---: | ---: |
| 11 | $(3,2)$ | 89,559 | $141021/245000$ |
| 10 | $(3,3)$ | 192,892 | $2421899/2970000$ |
| 9 | $(4,3)$ | 103,820 | $1112891/1260000$ |
| 8 | $(4,4)$ | 32,448 | $36841/40500$ |

### Reduction by station permutations

Keep the constant and degree-two spherical harmonics at each repeated station and the linear harmonics at each singleton. All admissible tests through degree sixteen in the chosen station parity are obtained by distributing the remaining degree budget in steps of two, then distributing each station's powers between the two axes. For $t$ repeated pairs the compulsory singleton powers have total degree $16-2t$. The repeated stations in each target row may be permuted, as may the singletons in each target row. Average the tensor over the permutations of the repeated stations, and polarize the two grouped singleton arguments separately. This leaves the balanced witness invariant and permits sorting each target group's repeated-station assignments by total degree and second-axis degree.

Write an invariant polynomial as a sum of orbit averages of Gram monomials. Its coordinates in this basis are sums of ordinary monomial coefficients over the respective orbits. A product of a three-by-three Gram minor and a Gram monomial of the required residual multidegree vanishes on planar tuples. Averaging this product over the permutations preserves that property. The rational correction in the replay uses only these averaged products.

For each projected term, let $f$ specify which repeated arguments are traced and how the remaining slots split between the raw axes. Its evaluation $E_f$ satisfies
$$
E_f\left(\frac{1}{|\Gamma|}\sum_{\gamma\in\Gamma}\gamma m\right)
=\frac{1}{|\Gamma f|}\sum_{f'\in\Gamma f} E_{f'}(m),
$$
where $m$ is a Gram monomial and $\Gamma$ is the group of repeated-station permutations. The equality follows by moving the permutation from the monomial to the trace and row assignment. The number of terms in the orbit is the product, over the two groups, of the multinomial counts for the feature labels. The labels distinguish traces from both row allocations and mixed allocations. This formula evaluates an averaged monomial using a single representative and the exact rational orbit-size factor.

### Exact certificate

Start with the degree-eight/eight polar biform of the balanced witness. Add the correction from the embedded rational list, and subtract the target-block tensor of the common-direction reference. The reference multipliers for the four rows of the table are $-3083/1000$, $7589/1000$, $8671/1000$, and $3281/250$. Treat the difference as the moment tensor of a polynomial signed density in the prescribed harmonic spaces. The moment map in these spaces is invertible on the product of spheres. Add the parity projection of the reference functional back after this step. The resulting top tensor therefore equals the balanced witness plus the planar-vanishing correction.

For each collateral test apply the stationwise projection formulas. The projected norm-square factors trace the relevant arguments. For the remaining factors, expand the Gram monomial using the two raw directions and divide by the row-assignment binomial factors. The dot product of independent uniform raw axes is uniform on $[-1,1]$. Its $j$th power has average $1/(j+1)$ if $j$ is even and zero otherwise. The exact replay computes the contractions, the orbit averages and these integrals over the rationals and verifies the table. In the target block, the planar correction has zero contribution. The prescribed biform has maximum raw absolute value one and attains $2835/221$ on the orthogonal target.

When singletons are present their odd parity gives zero total mass. For eight stations all parities are even, so the constant functional is the full trace of the top tensor. One averaged minor product with nonzero full trace has its coefficient chosen to make that trace exactly zero. The rational replay verifies the trace equality and the raw bounds with this coefficient in place. The finite Gram realization on a small acute cap then turns each functional into a scaled difference of probability laws with the same gain.

### Four uses of one station obstruct equality

The eight-station certificate gives an upper bound on the minimum. There is also a universal lower bound of six stations. At degree sixteen the balanced inverse at each distance from the target has strictly alternating coefficients, all nonzero. The replay verifies these coefficients by direct tilt integration. Equality after normalizing the full raw maximum to one therefore forces every eight-slot row assignment $S$ to have raw value $\sigma(S)=(-1)^{|S\cap J|}$, up to the common sign of the target. Here $J$ is the second target row. Repeated copies of a station in opposite target rows would make two identical raw tests require opposite values. Thus a station can occur in only one target row at equality.

Suppose four labelled slots of one target row are assigned to the same station. Give each balanced assignment weight $\tau_h$ according to the number $h$ of those slots in its second row. In the classes $h\in\{0,4\}$, $h\in\{1,3\}$, and $h=2$, take the respective weights $1/42$, $-1/105$, and $1/140$. For a fixed Wick matching, let $j$ count the edges internal to the four marked slots. The numbers of balanced assignments in the three classes are
$$
\begin{array}{c|rrr}
j& h\in\{0,4\}&h\in\{1,3\}&h=2\\
0&2&32&36\\
1&10&40&20\\
2&30&0&40
\end{array}
$$
Choose four of the eight edges for the second row. Among the eight edges, $j$ contribute two marks each, $4-2j$ contribute one, and $4+j$ contribute zero. The table follows from these counts. Its weighted row sums are zero, zero, and one. When both marked pairs are internal, their inner products equal one and there are three possible matchings of the four marked slots. The weighted balanced raw sum is therefore $3(13)!!/(9!!)^2$ times the single-axis raw moment on the remaining twelve slots.

Under the forced signs, the three signed assignment counts are $(-34,-64,168)$. To compute them choose $h$ of the four marked slots, then choose the remaining locations from the four unmarked slots in that target row and the eight slots in the opposite target row, giving a factor $(-1)^b$ for $b$ choices in the opposite row. Their weighted sum is one. Consequently the degree-twelve raw moment must have magnitude $(9!!)^2/(3(13)!!)=315/143>1$. This contradicts the full raw bound. The same reasoning applies if a station appears more than four times, by marking any four of its copies.

Hence an attaining station occurs at most three times in its target row. Each eight-slot row needs at least three distinct stations and the two rows use disjoint station sets. The minimum therefore lies between six and eight. The remaining six- and seven-station patterns contain two stations used three times in at least one row.

### Contraction at an arbitrary even multiplicity

The same obstruction has a formula at balanced degree $4r$. Suppose that an attaining station occupies $2t$ marked slots in one target row, with $1\le t\le r$. Put $b_{2r}=\mathbb E\|g\|^{2r}=(2r+1)!!$ for a standard three-dimensional Gaussian $g$. The single-axis raw value on the other $4r-2t$ slots, after normalizing the full raw maximum to one and choosing the positive target sign, is forced to equal
$$
(-1)^{r+t}\frac{((2r+1)!!)^2}{(2t-1)!!(4r-2t+1)!!}.
$$
To see this, the balanced Gaussian raw slice uniquely determines the full common-$O(2)$-invariant Gaussianized row tensor. In the Schur sector $(\det)^j\otimes\operatorname{Sym}^{4r-2j}$ the invariant line exists only for even $j$. Its symmetric-power component is $(x^2+y^2)^{2r-j}$, and the coefficient of $x^{2r-j}y^{2r-j}$ is nonzero. After including the determinant weight, this is the balanced component. Thus restriction to the balanced slice is injective on each invariant line. The alternating balanced saturation values force the circular-product witness of the equal-row inverse.

Assign the marked slots to a standard Gaussian $h$ and all other slots to an independent standard Gaussian $g$. The circular-product tensor assigns this coordinate $(-1)^{r+t}b_{2r}^2$. On the other hand, within the $h$ row all marked station vectors coincide. Its Gaussian expectation is $(2t-1)!!$ because the station is a unit vector. Radial separation in the $g$ row gives its single-axis raw value multiplied by $(4r-2t+1)!!$. Equating the two expressions proves the formula. At degree twenty, taking $r=5$ and $t=2$ forces magnitude $231/221>1$. So an attaining station at that degree appears at most three times. As the two target rows contain ten slots each and use disjoint station sets, at least eight stations are required at degree twenty.

### Range of the single-station contraction bound

Let $Q_{r,t}$ be the absolute value in the repeated-station formula, and let $t_r$ be the least $t\in\{1,\ldots,r\}$ with $Q_{r,t}>1$. Such a $t$ exists since $Q_{r,r}=2r+1$. The ratio of successive values in $t$ is $(4r-2t+1)/(2t+1)>1$ for $t<r$. Thus an attaining design has at most $2t_r-1$ copies of each station in its target row. Its station count is at least
$$
N_r=2\left\lceil \frac{2r}{2t_r-1}\right\rceil .
$$
At $r=1,\dots,10$ the exact bounds are $4,8,12,6,8,6,4,6,4,6$, respectively.

The same estimate gives $N_r=4$ for every $r\ge11$. To see this, $N_r>4$ is equivalent to $Q_{r,\lfloor r/2\rfloor}>1$. For fixed $t\le r$ the ratio
$$
\frac{Q_{r+1,t}}{Q_{r,t}}=\frac{(2r+3)^2}{(4r-2t+3)(4r-2t+5)}<1 .
$$
Along the even subsequence $r=2m$, the ratio of $Q_{2m+2,m+1}$ to $Q_{2m,m}$ has numerator $(4m+3)^2(4m+5)^2$ and denominator $(2m+1)(6m+3)(6m+5)(6m+7)$. Put $z=m-2$. The denominator minus the numerator is $176z^4+1680z^3+5744z^2+8124z+3776$, which is positive for $m\ge2$. Now $Q_{11,5}=96577/202275$ and $Q_{12,6}=2414425/3293037$ are both below one. The even-subsequence ratio handles all even $r\ge12$, and the fixed-$t$ ratio bounds the subsequent odd $r$ by the preceding even value. Any improvement beyond four stations at these degrees requires a constraint other than the contraction of repeated copies at a single station.

## The minimum of six stations at degree sixteen {#ou-rh-axis-mixed-station-certificate}

Six stations are necessary and sufficient to attain the unrestricted degree-sixteen gain $2835/221$. In the attaining construction each row has station multiplicities $(3,3,2)$. The lower bound follows because an attaining station belongs to only one row and occurs at most three times there, while each row contains eight slots. The construction below also covers a seven-station design. [Eight-station certificates and the fourfold obstruction](#ou-rh-axis-symmetric-station-certificates)

### Cubic station harmonics

At each triple-use station retain the spherical harmonic degrees one and three. Their odd parity makes the total mass zero. Each double-use station retains degrees zero and two. For a test function $f$, the homogeneous cubic representative of the first projection is
$$
(\Pi_1+\Pi_3)f(z)
=\frac{35}{2}\mathbb E_w[f(w)(w\cdot z)^3]
-\frac{15}{2}\|z\|^2\mathbb E_w[f(w)(w\cdot z)].
$$
Here $w$ is uniform on the real unit sphere. The formula follows from the spherical harmonic reproducing kernels, since $3P_1(t)+7P_3(t)=(35t^3-15t)/2$ with $P_j$ the Legendre polynomial. Gaussian pairing computes both expectations. A factor $\|z\|^2$ in a homogeneous test contracts two slots of the moment tensor. For station degree $d$ the normalized trace is $\Delta_z/(d(d-1))$. The quadratic station projection is the same as for the earlier repeated-pair constructions.

### Exact full-data check

For six stations the top multidegree is $(3,3,2,3,3,2)$, with the first three stations in one target row. For seven it is $(2,2,2,2,3,3,2)$, with the first four in one row. Polarize the balanced biform accordingly and add the exact rational correction from the replay. It uses Gram minor products averaged over permutations of stations of equal multiplicity within each target row. The minors preserve the planar biform and the entire raw target block. As in the preceding construction, subtract the target tensor of a common-direction reference, realize the difference by inverting the spherical moment map in the retained spaces, and add back the parity-projected reference. In the six-station case the reference multiplier is $26847/1000$.

The projection formulas reduce every collateral raw test to traces and row assignments of the top tensor. The replay checks 81,884 distinct collateral expressions for the six-station design, with exact maximum absolute value $104390411/119070000$. For seven stations it checks 50,876 expressions and finds $17203/18900$. Both are below one. The replay also checks the balanced biform's raw maximum one and target value $2835/221$. The finite Gram realization gives two probability laws on arbitrarily small acute caps with this ratio of moment differences.

## The minimum of eight stations at degree twenty {#ou-rh-axis-degree-twenty}

Eight stations are necessary and sufficient to attain the unrestricted degree-twenty gain $7623/323$ with the complete collection of raw moments through degree twenty. Each target row of the witness uses four distinct stations with multiplicities $(3,3,3,1)$. The two rows have disjoint station sets. [Unrestricted gain](#ou-rh-axis-balanced-station-minimum) · [Repeated-station obstruction](#ou-rh-axis-symmetric-station-certificates)

At saturation every balanced assignment of the twenty slots has a forced alternating raw sign. A station in opposite target rows would identify two tests with opposite required signs. A station used four times in one target row would force a collateral raw magnitude $231/221$ by the four-slot contraction. Thus each ten-slot row requires at least four stations.

For sufficiency, use the balanced biform polarized at multidegree $(3,3,3,1,3,3,3,1)$. Add a sum of products of three-by-three Gram minors and residual Gram monomials, averaged independently over the three equal-degree stations in each target row. The resulting tensor $U$ has the same planar restriction as the balanced biform because each minor vanishes on a common plane. Consequently, the exact maximum over the prescribed raw block is one and the orthogonal target evaluates to $7623/323$.

Use the all-odd station parity. Let $V$ be the target tensor of the common-direction reference projected to this parity, with multiplier $228271/10000$. At each triple-use station retain harmonic degrees one and three, and at each singleton retain degree one. Represent $U-V$ by a signed density in the product of these spaces. The moment map is invertible since evaluation on the product of spheres is injective for the corresponding multihomogeneous tests. Adding back the reference gives the target tensor $U$. Constants vanish by the chosen parity.

Each collateral test of that parity has eight compulsory powers plus at most six additional pairs. Enumerate every distribution of those pairs and every split between the two raw axes, identifying permutations of equal-degree stations within either target row. The two raw row degrees must be even by the symmetry of each independent axis. Apply the stationwise spherical projectors to the signed density. Their homogeneous representatives use normalized traces and assignments to the two axes, as in the cubic station construction. The crossing powers of the raw axis dot product have sphere moments zero in odd degree and $1/(j+1)$ in even degree $j$. The reference contributes its multiplier divided by $(p+1)(q+1)$ when the two row degrees are $p,q$.

The exact certificate uses 2,304 minor coefficients with common denominator $100000$. The replay applies the projected tests to the 2,397 orbit averages and checks all 587,448 collateral representatives over the rationals. Their maximum absolute value is
$$
\frac{2225977038361}{2298646350000}<1.
$$
The finite Gram construction realizes the resulting mass-zero functional, up to a common positive scale, by the difference of two probability laws on arbitrarily small acute caps. Restriction to the cap preserves all linear relations among these tests by analytic continuation, and the Gram matrix of a basis on the cap is positive definite. The target ratio thus holds for actual acute station laws. The exact witness certificate has SHA-256 4ef9fd6e31a7927ddf6c3088144f6af3b723cbbdba61f762bdb8779ec562345a.

## The minimum of six stations at degree twenty-four {#ou-rh-axis-degree-twenty-four}

Six stations attain the unrestricted gain $468468/10925$ with the complete raw moments of degree at most twenty-four. Each target row uses three stations with multiplicities $(4,4,4)$. [The unrestricted block bound](appendix-a-native-rh-shared-axis-recovery.md#ou-rh-axis-entrywise-balanced) · [Repeated-station contractions](#ou-rh-axis-symmetric-station-certificates)

At saturation the two rows have twelve slots apiece. Every balanced raw assignment has a prescribed alternating sign. Sharing a station across the rows would identify the raw tests obtained by swapping its two occurrences between different observed axes, although their prescribed signs are opposite. Marking six occurrences of a station within either target row and taking the normalized contraction forces a degree-eighteen raw value of magnitude
$$
\frac{(13!!)^2}{5!!\,19!!}=\frac{3003}{1615}>1.
$$
Thus a station occurs at most five times, and each target row requires at least three distinct stations.

For the upper construction, let $U$ be the balanced biform polarized at multidegree $(4,4,4,4,4,4)$ plus an exact linear combination of products of three-by-three Gram minors and complementary monomials. Average the products under the station permutations within each target row. The corrections vanish on any common plane, so the highest block has raw bound one and orthogonal target value $468468/10925$.

Let $V$ denote the tensor of the common-direction reference with multiplier $-2384923/20000$. Use the product of the even station harmonic spaces of degrees zero, two and four. This space is represented by homogeneous quartics at every station. Their restrictions to the product of spheres are injective, and the finite Gram pairing realizes $U-V$ there by a signed density. Add back the reference to realize $U$. The total mass equals the completely contracted top tensor, which the certificate enforces as exactly zero. Hence the reference and density together obey the mass condition.

The full replay enumerates the even station powers of total degree at most twenty-four, splits them between the two independent raw axes, and identifies assignments under station permutations in each row. Odd axis row totals vanish by reflection. Each lower test of the density is computed by projecting stationwise onto degrees zero, two and four, with reproducing kernel $(315z^4-210z^2+15)/8$. The resulting tests use normalized traces and row assignments. The $k$th moment of the dot product of the independent raw axes is zero for odd $k$ and $1/(k+1)$ for even $k$. The reference contributes its multiplier divided by $(p+1)(q+1)$ for row degrees $p,q$.

The exact witness uses 1,655 minor coefficients with common denominator 8,437,500,000. The replay uses 1,719 Gram monomial orbits and 58,467 projected features. Exchanging the observation axes interchanges their slots at every station and preserves the angular power and the reference value. Canonicalizing within each row gives an involution on the 581,918 collateral representatives. Of these, 2,134 are fixed, so it suffices to evaluate 292,026 orbits. The replay checks equality of the exchanged feature values over the rationals and counts each orbit with its original multiplicity. The greatest absolute value of the collateral readings is
$$
\frac{765222361245791498201}{773724361410000000000}<1.
$$
To realize actual acute station laws, restrict the resulting finite moment functional to the polynomial space on a product of small acute caps. This restriction preserves the linear relations by real analyticity on the connected product of spheres. The finite Gram matrix of a restricted basis is positive definite. Solving its Gram system gives a bounded signed density of mass zero on the caps. Adding and subtracting a sufficiently small equal multiple from the normalized cap measure gives two probability laws with the same ratio of differences. The exact witness certificate has SHA-256 aaa9b2cc9d47f0b415319b49c6c6e3cc7ecd282c5b795a95a45bf2e087c1f214.

## Four stations are necessary and sufficient at degree twenty-eight {#ou-rh-axis-degree-twenty-eight-four-stations}

At degree twenty-eight the unrestricted gain with the complete degree-bounded raw data is $51480/667$. The exact Newton sums of the equal-row inverse bound every other block by $351323546167/4895801344$, including the unbalanced degree-twenty-eight slice with row sizes twelve and sixteen. The distinct-station lift realizes the balanced value since all other blocks of the lifted functional vanish.

Any attaining design must saturate the fourteen-by-fourteen block. The strictly alternating inverse excludes sharing a station across the two rows. The single-station formula with $r=7$ and $t=4$ forces the absolute degree-twenty raw value $6435/2261>1$ when a station occupies eight slots in either row. Thus each row needs at least two stations. With four stations in all, the only possible multiplicity pair in either row is $(7,7)$. The same formula gives $6435/7429<1$ for six copies.

### A four-station witness for the full raw data

Polarize the balanced biform at multidegree $(7,7,7,7)$ and add the correction in the rational certificate. The correction uses 346 products of three-by-three Gram minors and complementary monomials, averaged independently in the two target rows. Since each product vanishes on a common plane, this preserves the full top raw block with maximum one and the orthogonal target $51480/667$.

Subtract the all-odd projection of the common-direction reference tensor with multiplier $-7801968641/10000000$. The remaining top tensor is realized by a signed density in the product of the station harmonic spaces of degrees one, three, five and seven. Each space has reproducing kernel $(-315z+3465z^3-9009z^5+6435z^7)/16$. The moment pairing is invertible because the separately homogeneous degree-seven polynomials restrict injectively to the product of spheres. Add back the projected reference. The resulting functional annihilates the constant by its odd station parities.

The verifier uses the full independent-axis split enumeration, with total degree at most twenty-eight and odd station parities. Any test in another station parity vanishes. A test whose observation axis has odd total degree also vanishes. At any remaining multidegree other than $(7,7,7,7)$, at least one station has degree below seven and supplies a trace. At stations of degree above seven the reproducing kernel projects onto the retained harmonic space. The angular contraction integrates the $k$th power of the axis dot product as $1/(k+1)$ for even $k$ and zero for odd $k$. The reference contributes its multiplier divided by $(p+1)(q+1)$ when the two axis totals are $p,q$.

The exact replay evaluates 109,644 projected features on 406 averaged Gram monomials and bounds all 264,682 collateral representatives. Their maximum is
$$
\frac{35854698937693}{36211957031250}<1.
$$
The correction coefficients have common denominator $10^7$. The full witness certificate has SHA-256 93d38f41cb55cd86efc74eae71ca07b24281b825b48d10cac1c597e256f9d7d2. The sign-parity functional therefore meets the whole raw bound. The finite Gram realization on a product of arbitrarily small acute caps realizes it, up to common scaling, as a difference of two probability laws. This proves attainment in the actual acute station model with four stations.

### A forced two-axis reading and a reduction of the tests

In either target row, assign seven copies of its first station and one copy of its second station to the first observation axis. Assign all remaining copies to the second axis. At saturation the first axis has eight slots, and the circular-product tensor gives this degree-twenty-eight raw value as
$$
-\frac{(15!!)^2}{9!!\,21!!}=-\frac{715}{2261}.
$$
For two fixed unit vectors $z_i,z_j$ and a uniform axis $u$, the spherical moment $\mathbb E(u\cdot z_i)^7(u\cdot z_j)$ equals $(z_i\cdot z_j)/9$, while its $(1,1)$ counterpart equals $(z_i\cdot z_j)/3$. This follows by resolving $z_j$ into its components parallel and perpendicular to $z_i$, then using the even eighth moment of the uniform coordinate on $[-1,1]$. Hence reducing the first-axis power at the first station from seven to one forces the corresponding degree-twenty-two raw value to be $-2145/2261$. The full collateral maximum of any attaining four-station construction is therefore at least $2145/2261$.

For the feasibility search, changing the signs of individual stations lets us project the signed functional onto the all-odd station parity. Averaging permutations of the two sites within each target row and exchange of the target rows preserves the saturated top data and the target value. Each operation permutes raw tests or changes their signs, so it preserves all unit bounds under averaging. Swapping the two independent observation axes is an identity of the raw probes. The two exchanges reduce the 264,682 within-row collateral representatives to 66,416.

For even $p+q$ let $K_{p,q}(c)$ be the spherical moment of two unit vectors with dot product $c$. Wick expansion followed by Gaussian radial separation gives
$$
K_{p,q}(c)=\sum_{\substack{0\le j\le\min(p,q)\\j\equiv p\pmod 2}}
\frac{\binom pj\binom qj j!(p-j-1)!!(q-j-1)!!}{(p+q+1)!!}c^j.
$$
In a raw test where one axis uses just one station, remove its positive even power and multiply by its spherical mean. When that axis uses two stations with $p>q>0$, express $K_{p,q}$ in the triangular basis $K_{q,q},K_{q-2,q-2},\ldots$. If the sum of absolute coefficients is at most one, the original bound follows from the strict lower-degree bounds while the other axis is held fixed. This removes 13,003 representatives.

In a top test where one axis uses two stations with $p>q>0$, solve the same identity for the $K_{q,q}$ term with the other axis fixed. Taking the exact top value and the lower terms with unit bounds gives a bound below one for 16 further representatives. The largest of these bounds is $2145/2261$. Every used collateral bound has strictly smaller degree than the one it replaces. Induction in the total degree therefore leaves 53,397 inequalities and the prescribed top equations.
