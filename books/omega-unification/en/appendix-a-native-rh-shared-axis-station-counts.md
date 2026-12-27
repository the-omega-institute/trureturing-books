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
This follows by first tilting the Gaussian by $yH/2$, which multiplies the variances along the first two axes by $(1-y)^{-1}$. The coefficient of $x^s$ is proportional to $(1-y)^{-1}(1+(1-c^2)y/(1-y))^s$. Extracting $y^r$ gives the binomial sum because $[y^{r-j}]\,(1-y)^{-1-j}=\binom rj$. The prefactor is the aligned value at $c=1$, where the two projections of the one station are two coordinates of a uniform sphere point. This derives the polynomial on real $c$ and justifies evaluation by $L$.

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

## A strict five-station gap at degree thirty-two

With the full raw observations through degree 32, the unrestricted gain is \(G=123981/899\). The balanced 16-by-16 block attains it by the witness with distinct stations. The rational Newton sum bounds every competing block by \(7498626933969197/57917633986560<G\), with its maximum at row sizes 14 and 18. Every design using at most five stations has gain at most
\[
\frac{21970083477823}{159307517952}
=G-\frac{374465}{159307517952}.
\]
The upper bound for five stations uses the raw data at degrees 32 and 24. A construction attaining \(G\) with six stations remains open.

An attaining six-station design must have three distinct stations in each row, with no shared stations. Every multiplicity is at most seven, so the unordered row patterns are \((2,7,7),(3,6,7),(4,5,7),(4,6,6),(5,5,6)\).

Let \(B\) be the second row of the balanced target word and \(S\) the second row of a balanced raw assignment. Put \(d=|S\cap B|\) and \(\sigma_S=(-1)^d\). Normalize the raw maximum to one and choose the overall sign of the target to be positive. If \(x_S\) is the raw value, set \(e_S=1-\sigma_Sx_S\ge0\). The balanced inverse has positive per-assignment magnitudes \(c_d\) and signs \(\sigma_S\). The raw value stays the same on exchanging the two observation axes. Since \(16\) is even, this exchange preserves the signs and allows averaging the coefficients at \(d\) and \(16-d\). Use these averaged \(c_d\) throughout. The deficit of the balanced target is exactly \(\sum_S c_d e_S\). The replay evaluates the Newton polynomial of the Johnson Laplacian on the distance-zero row and divides each radial coefficient by \(\binom{16}{d}^2\). The coefficients satisfy \(\sum_d\binom{16}{d}^2c_d=G\).

If a station occurs in both target rows, choose one copy in each row. Pair the assignments that send one chosen copy to each raw axis by swapping the two copies. The raw values agree within each pair, and the signs are opposite. Thus the sum of the two deficits \(e_S\) is two. At distances \(d,d+1\) there are \(\binom{15}{d}^2\) such pairs. The balanced gain loses at least
\[
2\sum_{d=0}^{15}\binom{15}{d}^2\min(c_d,c_{d+1})
=\frac{187609961513}{12873334784}.
\]

If the two target rows have disjoint station sets and use at most five stations in all, one row uses at most two stations. Some station therefore occupies at least eight slots in that row. By exchanging the target rows, take these slots outside \(B\) and mark eight of them. For \(h\) marked slots assigned to \(S\), use coefficients symmetric under \(h\mapsto8-h\), with
\[
 (w_0,w_1,w_2,w_3,w_4)
 =\left(\frac1{2730},-\frac2{15015},\frac1{15015},-\frac2{45045},\frac1{25740}\right).
\]
Wick expansion of a raw reading uses the matchings with each edge internal to one raw axis. For a matching with \(j\) edges internal to the marked slots, the generating polynomial for assigning eight of the sixteen edges to the second raw axis is
$$
[z^8]\,(1+zy^2)^j(1+zy)^{8-2j}(1+z)^{8+j}.
$$
The sum of its \(y^h\) coefficients against \(w_h\) equals one for \(j=4\) and zero for \(j=0,1,2,3\). This leaves all four marked pairs internal. Each has inner product one, and the eight marks have \(7!!\) internal matchings. The residual matchings give the single-axis degree-24 reading \(M\) on the other slots. Gaussian radial separation gives
\[
\sum_S w_{|S\cap\mathrm{marks}|}x_S
=\frac{7!!25!!}{(17!!)^2}\,M .
\]
The coefficient is \(15295/21879\) and \(|M|\le1\). At the alternating balanced values, the left side is one, as is checked by the signed assignment count
\[
\sum_{h,d} w_h(-1)^d \binom8h\binom8{16-h-d}\binom{16}d=1.
\]
Hence \(\sum_{S:w_h\sigma_S>0} w_h\sigma_S e_S\ge1-15295/21879\). Taking the minimum of \(c_d/(w_h\sigma_S)\) over the positive terms that occur gives the claimed deficit \(374465/159307517952\). Both strict losses exceed zero, and the competing-block bound is below the resulting five-station bound.

### Contraction weights at every balanced degree

At total degree \(4r\), mark \(2t\) slots for \(1\le t<r\) and put \(a=r-t\). The weights selecting the matchings with all marks paired internally are
\[
w_h=\frac a2(-1)^h\mathrm B(a+h,a+2t-h)
=\frac{a(-1)^h(a+h-1)!(a+2t-h-1)!}{2(2r-1)!}.
\]
For a matching with \(j\) internal marked edges, the edge-assignment polynomial comes from
\[
(1+zy^2)^j(1+z)^{2a+j}(1+zy)^{2t-2j}
=(1+z)^{2a}\sum_{i=0}^j\binom ji z^i(1-y)^{2i}(1+zy)^{2t-2i}.
\]
This expansion follows from \((1+zy^2)(1+z)-(1+zy)^2=z(1-y)^2\). Extract \([z^r]\) and integrate against the beta weights by substituting \(y=-x/(1-x)\) and multiplying by \(x^{a-1}(1-x)^{a+2t-1}\) on \([0,1]\). With \(\ell=t-i\), each term gives \(a/2\) times
\[
 \sum_{k=0}^{2\ell}(-1)^k\binom{2\ell}k\mathrm B(a+k,a)\binom{2a+k}{a+\ell}.
\]
For \(\ell>0\), the product of beta and binomial factors equals
\[
\frac{(a-1)!}{(a+\ell)!}(2a+k)
\prod_{v=1}^{\ell-1}(a+k-v).
\]
The falling product also gives zero when the binomial coefficient vanishes. Its polynomial degree after multiplication by \(2a+k\) is \(\ell<2\ell\), so the alternating sum vanishes. For \(\ell=0\) the beta and binomial product is \(2/a\). Thus only the term \(i=t\) contributes and the weights select exactly \(j=t\). Including radial normalization, the surviving single-axis reading on \(4r-2t\) slots has coefficient \((2t-1)!!(4r-2t+1)!!/((2r+1)!!)^2\). When \(t=r\), the two assignments placing all marks on a single axis give the same identity with weights \(w_0=w_{2r}=1/2\) and all other weights zero.

### Reducing a high power against several other stations

On one observation axis let one station \(e\) have power \(p\), with the powers at all other sites summing to \(q<p\). Only \(p+q\) even gives a nonzero reading. Conditional on \(x=u\cdot e\) for the uniform axis \(u\), write \(u=xe+\sqrt{1-x^2}v\), where \(v\) is uniform on the perpendicular unit circle. The conditional moment of the other factors is a polynomial of degree at most \(q\) and parity \(q\). Odd transverse powers integrate to zero, and every term with transverse degree \(2j\) is proportional to \(x^{q-2j}(1-x^2)^j\).

Project \(x^p\) onto the powers \(k= q\bmod 2, q\bmod 2+2,\ldots,q\) in the uniform measure on \([-1,1]\). For each such \(l\) the projection coefficients solve
\[
\sum_k \frac{a_k}{1+k+l}=\frac1{1+p+l}.
\]
The Gram matrix is positive definite. After replacing the power \(p\) by \(k\), keep every other station power and the other observation axis fixed. The original raw reading is exactly the combination with coefficients \(a_k\) of these lower-degree readings. If \(\sum_k|a_k|\le1\), unit bounds on the lower readings prove the original bound. For a prescribed top reading, the same identity bounds the \(k=q\) reading by the top magnitude plus the sum of the other absolute coefficients, divided by \(|a_q|\).

For the degree-28 four-station pattern \((7,7,7,7)\), the replay combines this identity with the two-site reductions. Of the 66,416 collateral representatives, 17,623 follow from lower-degree readings and another 38 follow using the prescribed top block. The largest bound in the latter group is \(2145/2261\). The remaining system has 48,755 collateral tests and the prescribed top equations.

### A six-station witness for the full single-axis constraints

At degree 32 take two disjoint target rows, each with station multiplicities \((2,7,7)\). A rational tensor satisfies the full prescribed top block and all 6,667 single-axis collateral tests after symmetry. Its largest absolute collateral reading is
\[
 \frac{1768234553112602930647}{4767883552162500000000}
 < \frac{371}{1000}.
\]
The six-copy contraction at either seven-copy station forces a reading of magnitude \(2431/6555\). The certificate lies within \(1.7\cdot10^{-6}\) of this necessary lower bound for the single-axis maximum.

Polarize the balanced biform at multidegree \((2,7,7,2,7,7)\). Add 198 rational products of three-by-three Gram minors and complementary monomials. Average under exchange of the two equal sites in each row and exchange of the rows. The minors vanish on any common plane, so the top raw readings and the target gain \(123981/899\) are preserved.

Subtract the matching tensor of the common-direction reference with multiplier \(370312966/10^8\). Realize the difference in the tensor product of the corresponding station harmonic spaces and add the reference back. The odd parity at the four seven-copy sites gives zero total mass. The finite Gram realization on small acute caps gives the corresponding scaled difference of probability laws. The exact replay contracts the rational tensor and includes the four independent rational contraction comparisons.

For a single observation axis, a power \(p\) at a site of nominal degree \(d\) is represented by itself for \(p\le d\). For \(p>d\), project \(x^p\) onto powers \(k\le d\) of the same parity in the uniform measure on \([-1,1]\). For each projected power \(k\), evaluate \((d-k)/2\) normalized contractions. The reference contributes \(1/(1+\sum_i p_i)\) before subtracting the projected tensor. This accounts for all exponents of the prescribed station parities and total degree at most 32. The other parities vanish.

For the full two-axis problem, encode a raw assignment by the two powers at each station. Permuting equal sites, exchanging target rows and exchanging observation axes gives a group of order 16. In a station cycle of length \(L\), a fixed assignment without axis exchange repeats the ordered pair \((a,b)\). With exchange, an even cycle alternates \((a,b)\) and \((b,a)\), and an odd cycle requires \(a=b\). Counting fixed assignments with even axis totals, then averaging, gives 1,518 prescribed top orbits and 12,379,050 collateral orbits. The mixed-axis bounds remain open for this layout.

### A second single-axis witness with station multiplicities \((6,5,5)\)

Use two disjoint target rows with multiplicities \((6,5,5)\) in each row. Polarize the same balanced biform at this multidegree. The rational certificate adds 292 products of three-by-three Gram minors and complementary monomials, with the same station averaging. Each minor vanishes in a common plane, so the full prescribed top block and gain \(123981/899\) are preserved. The reference multiplier is \(2123689415/10^8\). The four odd stations give zero total mass in the parity component and allow the same finite acute-cap realization.

The single-axis projection has 299 contraction labels. The replay contracts all 6,667 single-axis collateral tests exactly, checks four independent rational contractions, and obtains maximum
\[
\frac{3785272951600575575204969}{4941065295624744000000000}<\frac{767}{1000}.
\]
The six-copy contraction forces a reading of magnitude \(2431/6555\). Burnside counting gives 2,778 prescribed top orbits and 12,377,790 collateral orbits for the full two-axis system. Joint two-axis feasibility remains open.

### A concrete six-station witness through degree fourteen

In the \((2,7,7)\) layout, add 1,053 products of three-by-three Gram minors and complementary monomials to the balanced biform, using a common coefficient denominator of \(10^9\). The reference mass is \(520528639/10^9\). The minors vanish on coplanar station tuples, preserving the prescribed top block and gain \(123981/899\).

The rational replay evaluates 105,928 collateral readings. It covers all 6,667 single-axis and 93,603 two-slot readings through degree 32, with respective maxima \(2431/6555\) and \(7293/15295\). The 2,631 four-slot and 3,027 six-slot readings through degree fourteen have maxima \(9072892084223479/1485618750000000000\) and \(20801537039682563/2836181250000000000\), respectively. Thus the maximum on this collection is \(7293/15295\), attaining the lower bound from the forced seven-copy two-slot reading. An independent rational contraction agrees at the extremal nominal two-slot reading.

For this particular tensor, the degree-fourteen bounds also imply 2,689 of 3,336 four-slot bounds, 4,705 of 5,888 six-slot bounds, and 2,918 of 3,569 eight-slot bounds at degree exactly sixteen. In each conditional reduction, multiply the absolute coefficient of a lower reading by the maximum for its smaller-axis order. For the station projections, add the absolute reference mass term \( |m(R(W)-\sum_i c_i R(W_i))| \), where \(R\) is the common-direction reading. Every degree-sixteen row with a station power above its cap is covered by these bounds. The remaining 647 four-slot, 1,183 six-slot, and 651 eight-slot rows lie within the station caps.

### Exact two-axis moments by counting internal edges

Write a homogeneous Gram monomial as a product of labelled edges, where an edge \(ij\) denotes one factor \(z_i\cdot z_j\). Let \(d_i\) be the number of endpoints at station \(i\), counting a loop twice. Assign \(q_i\) of these endpoints to the second raw axis and the remaining endpoints to the first. Put \(q=\sum_i q_i\). If \(q\) is odd, the raw moment vanishes by sign symmetry. For even \(q\), use axis exchange if needed to make it the smaller axis degree.

For a choice of the assigned endpoints, let \(K\) be the number of edges with both endpoints on the second axis. There are \(q-2K\) crossing edges. The dot product of two independent uniform axes on the sphere is uniform on \([-1,1]\), so the raw moment of this assignment is \(g(K)=1/(q-2K+1)\). The polarized raw value is the uniform average over \(N=\prod_i\binom{d_i}{q_i}\) assignments. The finite differences obey
\[
 \Delta^j g(0)=\frac{2^j j!}{(q+1)(q-1)\cdots(q-2j+1)}.
\]
This follows by subtracting the two fractions with successive arguments, starting at \(g\). Newton's finite-difference identity gives
\[
 \mathbb E[g(K)]
 =\frac1N\sum_{j=0}^{q/2}\Delta^j g(0)
    \sum_{\substack{F\subseteq E\\|F|=j}}
       \prod_i\binom{d_i-d_i(F)}{q_i-d_i(F)} ,
\]
where \(d_i(F)\) counts incident endpoints of the chosen internal edges and a binomial coefficient is zero outside its range. For each \(F\), all its endpoints are required in the second axis and the displayed product counts all remaining choices. For repeated edges with multiplicity \(m\), choosing \(a\) of them contributes \(\binom ma\). The formula thus evaluates the polarized raw value from the multiplicities and endpoint counts, and only sets of at most \(q/2\) edges enter.

For \(q=2\) the two terms reduce to \((N+2m)/(3N)\), with \(m\) the multiplicity of the edge between the two selected slots. For \(q=4\) the three finite differences are \(1/5,2/15,8/15\). The replay compares the formula with explicit labelled endpoint assignments on 704 exact cases through degree 32, including smaller axis degrees \(0,2,4,6,8\), and checks invariance under axis exchange.

### Three additional mixed directions at degree eight

For the six-station layout with target multiplicities \((2,7,7)\) in each row, consider every raw reading of total degree at most eight in the prescribed parity, including degrees above a station's nominal multiplicity. Averaging under the station permutations gives 10 single-axis orbits, 57 orbits with smaller axis degree two, and 42 with smaller axis degree four. Their cumulative linear ranks are \(9,24,27\), respectively. The last three directions can be represented at total station degrees \((2,1,1,2,1,1)\) by second-axis degrees
\[
 (0,0,0,2,1,1),\qquad (0,0,1,1,1,1),\qquad (0,1,1,0,1,1).
\]

For the rank upper bounds, apply Wick pairing on each axis and use \(z_i\cdot z_i=1\). Exact elimination works on the resulting formally distinct off-diagonal Gram monomials. The dimension of the corresponding functions on unit vectors is at least as large as the rank of their evaluations at any rational configurations. The replay evaluates at 40 stereographic configurations over the field of order 1009. Every selected stereographic denominator is a unit there, so these rows lift to rational unit-vector configurations. The ranks agree at all three steps. Polynomial identities on an open product of acute caps extend to the full product of spheres by real analyticity, so the ranks also hold on the acute domains.

With the Wick radial factors restored, 18 of the 42 four-slot readings are exact combinations of zero- or two-slot readings with sum of absolute coefficients at most \(149/225\). The replay checks each rational identity coefficient by coefficient. The triangle inequality transfers the unit bounds to those 18 readings. For each of the remaining 24, a rational functional on the 27-dimensional space satisfies all other inequalities while its value on the chosen reading exceeds one. These certificates use the coordinates of the pivot monomials in the exact elimination. The constant is independent of the chosen parity, so each functional extends with zero mass. The finite Gram construction on acute caps realizes it up to common scaling. Thus each retained inequality is needed in the degree-eight system of raw bounds.

### Three-dimensional Gram relations at degree ten

Through total degree ten, the same three groups comprise 24, 175 and 296 raw orbits. In formal Gram coordinates their cumulative ranks are \(21,62,82\). To respect the three-dimensional station space, take the four-by-four Gram minors, and also their products with one off-diagonal Gram entry. Keep the prescribed station parity and average under the station permutations. These polynomials supply seven independent relations after setting the diagonal entries to one.

Adjoin these relations before eliminating the three groups of raw polynomials. Subtracting the relation rank gives upper bounds \(21,62,78\). Evaluation at 112 stereographic configurations modulo 1009 gives the same lower bounds, so these are the exact cumulative ranks on the spheres and on open acute caps. In particular the four-slot group at degree ten adds sixteen independent directions to the first two groups.

Through degree ten, the replay verifies 122 four-slot bounds as combinations of zero- and two-slot bounds modulo the seven Gram relations. Each combination uses at most seven readings and has sum of absolute coefficients at most \(174/175\). These identities leave 174 four-slot inequalities to check in this reduction.

### Recovering angular moments from collinear readings

Fix a trace pattern and a normalized polarization with \(q\) slots on the second axis. Write its Gram polynomial as \(P(c)\), with \(c=u\cdot v\) for the two unit observation axes. Each mixed pairing consumes at least one slot of the second axis, so \(P\) has degree at most \(q\) and parity \(q\bmod 2\). At \(c=1\) the axes coincide. The normalized coefficient for every split then equals the corresponding single-axis reading \(Z=P(1)\). The same identities hold for sums of Gram monomials and after tracing or averaging over station permutations.

Set \(M_p=\tfrac12\int_{-1}^{1} c^pP(c)\,dc\) and \(s=q\bmod 2\). If \(q=0\) or \(1\), then \(M_p=Z/(p+s+1)\) for \(p\equiv s\bmod 2\). If \(q=2\) or \(3\), write \(P(c)=a c^s+b c^{s+2}\). Solving \(Z=a+b\) together with \(M_s=a/(2s+1)+b/(2s+3)\) gives
\[
 M_p=\frac{(2s+1)(2s+3)M_s+(p-s)Z}{(p+s+1)(p+s+3)}.
\]
Moments of the opposite parity vanish. This lets the degree-32 \((2,7,7)\) fit express 53 four- and six-slot projection coordinates with its other coordinates. Its constraints retain their original exact readings. The replay checks the rational formulas by labelled endpoint enumeration.

Through degree twelve, the zero- and two-slot readings together with the 174 retained four-slot and 279 retained six-slot readings span all 238 directions in the Gram quotient. Exact elimination expresses the other 1,038 mixed readings in these sources. Each identity is checked by reconstructing its coefficients in the quotient, and direct contraction of a signed minor tensor agrees on all 1,038 values. This lets the fit impose all 1,491 mixed bounds using its existing projection columns. Each reconstructed reading keeps its own unit bound.

### Five additional mixed directions at degree twelve

For the symmetric six-station layout with target multiplicities \((2,7,7)\) in each row, take all raw readings of total degree at most twelve in the target station parity. After averaging over the swaps of equal-multiplicity stations and the exchange of the two target rows, the groups with smaller axis degree \(0,2,4,6\) contain \(55,454,1005,486\) readings. Their cumulative ranks on the product of unit spheres are \(46,162,233,238\). In particular the six-slot readings add five directions to the data from the three earlier groups.

For the upper bounds, expand each raw reading by Wick pairing separately on the two axes. Set Gram diagonal entries to one and use the coefficient of one representative from each orbit of off-diagonal monomials as coordinates. Every polynomial has constant coefficients on each orbit. The resulting formal cumulative ranks are \(46,162,245,265\). The four-by-four Gram minors vanish in dimension three. Multiply each minor by off-diagonal Gram monomials of degree zero, one or two, retain the target station parity, and average over the same station permutations. Exact elimination gives 49 independent relations. Adjoining the relations to each cumulative group and subtracting 49 gives the upper bounds \(46,162,233,238\).

For the matching lower bounds, evaluate the raw polynomials at 320 six-station configurations obtained by stereographic projection modulo 1009. The stereographic denominators are units there, so these evaluations are reductions of evaluations at rational unit vectors. The four cumulative evaluation matrices have ranks \(46,162,233,238\) over that field. The same ranks hold on an open product of acute caps by real analyticity.

Exact elimination gives five representatives with station degrees \((2,1,3,2,1,3)\). Their second-axis degrees are
\[
\begin{gathered}
(0,0,0,2,1,3),\quad (0,0,1,1,1,3),\quad (0,0,1,2,0,3),\\
(0,0,2,0,1,3),\quad (0,1,0,1,1,3).
\end{gathered}
\]
Their classes form a basis modulo the span of the readings with smaller axis degree at most four. This basis determines the other six-slot readings linearly. Transferring unit bounds requires control of the coefficients of each such combination.

Reducing each of the 486 six-slot polynomials against that span and the Gram relations leaves 28 nonzero remainders. After dividing each remainder by its first nonzero coefficient, 19 distinct vectors remain. These are the 19 projective directions represented by the six-slot data in the five-dimensional quotient.

For 204 of the 486 six-slot readings the unit bounds already follow from smaller axis degrees at most four. In these readings at least one station has power at least four on one of the two axes, which both have degree six. Apply the conditional high-power projection above. For powers four, five and six the replacement polynomials are respectively \((6/7)x^2-3/35\), \((3/7)x\), and \(1/7\). Their coefficient norms are \(33/35,3/7,1/7\). The maximum station power across the two axes is four in 137 orbits, five in 58, and six in nine. In each case the projected axis has degree at most four, and the exact replay verifies the identity in the normalized raw polynomials.

Six more bounds, all with station powers at most three on both axes, follow from rational combinations of the earlier groups modulo the 49 Gram relations. The exact certificate uses at most 14 readings per combination and has coefficient norm at most \(21853/22050\). The two reductions leave 276 six-slot inequalities to test.

These 210 deductions exhaust the implications from the first three groups alone. Each of the 28 readings outside their span has a linear functional that vanishes on that span and exceeds one on the chosen reading. For each of the other 248 readings the replay verifies a rational functional on the 233 pivot coordinates after imposing the Gram relations. Dividing by its largest absolute reading in the first three groups gives a functional satisfying every earlier bound. The smallest normalized value on the 248 selected readings is \(26177307/25819045>1\). These separations use only the earlier groups as constraints.

The six-slot test can also be added to the search that already includes all zero- and two-slot data and four-slot data through degree ten. The 204 dominant-power reductions use only those earlier tests, because each projected reading has total degree at most ten. Three of the six additional rational certificates use only those tests as well. The replay identifies these three certificates by their source degrees. With this smaller earlier data set the six-slot check uses 279 explicit inequalities.

### What top-block weights can extract from a marked group

Give each labelled slot \(i\) its own variable \(y_i\). For a perfect matching \(P\), put
\[
 F_P(z,\boldsymbol y)=\prod_{\{i,j\}\in P}(1+z y_i y_j).
\]
For a raw cut \(S\) of size \(2r\), the coefficient of \(z^r\prod_{i\in S}y_i\) is one if every edge lies wholly in \(S\) or wholly in its complement, and zero otherwise. Thus linear combinations of top raw cuts give linear evaluations of \(F_P\). The Wick radial factors can be absorbed into the weights of the cuts.

Fix a proper nonempty even marked group \(A\). Suppose an evaluation annihilates every matching that has an edge between \(A\) and its complement. Then its value is constant on the matchings with all edges internal to the two groups. To prove this, take a pair \(ab\) in \(A\) and two pairs \(ij,kl\) in the complement. Write \(E_{xy}=1+z y_x y_y\). The matrix of these factors with rows \((a,i,k)\) and columns \((b,j,l)\) has rank at most two, since it is a sum of two rank-one matrices. Expanding its determinant expresses
\[
E_{ab}(E_{ij}E_{kl}-E_{il}E_{kj})
\]
as a signed sum of four products, each with edges crossing the marked boundary. Multiply by the factors of every other edge and apply the evaluation. The switch \((ij,kl)\mapsto(il,kj)\) preserves the value. Interchanging the roles of the two groups gives the same fact for a switch in \(A\), using a pair from its complement. All matchings within either group are connected by such switches. In particular, a desired edge can be inserted by switching the two current edges that meet its endpoints.

Consequently the single-axis contraction is the only direction after isolating internal pairing of one marked group in the labelled matching coefficients. For three or more nonempty even groups, any evaluation supported on matchings internal to every group is zero. Applying the two-group result to one group shows constancy on its complement, which contains both matchings respecting all the other groups and matchings crossing between two of them. This restriction applies to formal matching coefficients before using relations between three-dimensional Gram monomials.

For a partition into three nonempty even groups, the indicator of simultaneous internal pairing has exact uniform distance \(1/6\) from the span of the balanced top cuts. For the lower bound fix all pairs except one pair in each group and apply the same six-slot determinant. The target indicator contributes one on the term with all three pairs internal and zero on the other five terms. The determinant annihilates any combination of top cuts, so the sum of the six absolute errors is at least one. For the upper bound let \(I_A,I_B,I_C\) indicate internal pairing in each group. The balanced contraction weights give each indicator, by marking the group or its complement according to which has fewer slots. The constant is available by summing all balanced cuts with equal weights and dividing by their count on a single matching. The attainable coefficient \((I_A+I_B+I_C)/3-1/6\) has error \(1/6\) on every matching. Indeed the number of internally paired groups is zero, one, or three.

### Forced collateral readings and the odd-cut identity

In a degree-32 design attaining the balanced gain, the saturated top reading for an even cut of size \(s\), with \(b\) slots from the second target row, is
\[
(-1)^{8+s/2+b}\frac{(17!!)^2}{(s+1)!!(33-s)!!}.
\]
The even-sector inverse determines the planar restriction from the balanced cuts. Evaluating its biform gives this formula. The replay compares the formula with the biform in all 145 even pairs of target row counts.

At a seven-copy station put seven slots on the short observation axis and put one slot of another station on that axis. Conditional projection replaces \(x^7\) at the first station by \(x/3\). The resulting degree-26 collateral reading with two slots on that axis is therefore forced to have magnitude \(7293/15295\). Its sign is positive for a partner in the same target row and negative for a partner in the other row. The six-copy contraction forces a degree-26 single-axis reading of magnitude \(2431/6555\).

The first number is the maximum norm lower bound from an individual saturated top equation obtained by repeatedly projecting a dominating station power on either observation axis, over all six-station layouts with a seven-copy site. For the remaining layouts the maximum is \(2431/6555\). Indeed if the dominating power is \(p\le7\), the other powers add to \(q<p\) and \(p+q\) is even. The other axis then has at least twenty slots. Recursively project the short axis whenever a station dominates, collecting equal terms. The recursion strictly reduces the degree and finishes with an exact combination of collateral readings. The magnitude of the known top value divided by the sum of absolute final coefficients is the resulting lower bound. For each \((p,q)\) it suffices to partition \(q\) into the other station powers. The replay covers the twelve pairs and all their partitions. The maximizing patterns are \((7,1)\) and \((6)\), respectively. The full mixed system couples further readings across cuts and is still open.

For a fixed multiset of \(N\) labelled slots, write \(M(S)\) for the raw reading obtained by assigning the even subset \(S\) to the second observation axis. Let \(A\) have odd size \(k\). In a perfect matching, exactly one of the cuts \(A\cup\{j\}\) with \(j\notin A\) is a union of edges if the matching has exactly one edge crossing \(A\). The same is true of the cuts \(A\setminus\{i\}\) with \(i\in A\). If there is more than one crossing, neither sum has a contribution. Restoring the Wick radial factors yields
\[
\sum_{j\notin A} M(A\cup\{j\})
=\frac{N-k+2}{k+2}\sum_{i\in A}M(A\setminus\{i\}).
\]
This gives exact equations between consecutive even slices of the same multidegree. For a single slot at station \(i\), if the station multiplicities are \(d_j\), the identity becomes
\[
3(d_i-1)M_{ii}+3\sum_{j\ne i}d_jM_{ij}=(N+1)M(\varnothing),
\]
where \(M_{ij}\) places two slots on the second axis. At the degree-26 trace of a seven-copy station, the nine same-row and sixteen cross-row partner slots give the first sum with signed values \(7293/15295\) and \(-7293/15295\), in agreement with the forced single-axis reading \(-2431/6555\).

For the symmetric \((2,7,7)\) layout there are 209 nominal single-axis and 2296 nominal two-slot collateral coordinates after station and target row symmetries. The partner equations provide 838 independent relations in these coordinates, leaving at most 1667 dimensions. The replay forms every equation with multiplicities and verifies its rank by exact rational elimination.

The saturated top cuts also fix 16 individual values. For a smaller axis supported at one station with even power \(p\), the replacement is \(1/(p+1)\). For axis powers \((p,1)\) with odd \(p\ge3\), the replacement of \(x^p\) is \(3x/(p+2)\). The replay checks the resulting fixed values against the direct biform contractions. Adjoining the 16 equations to the partner equations gives rank 853. Thus a perturbation preserving the top block needs at most 1652 nominal zero- and two-slot coordinates for this layout.

For \((6,5,5)\) in each target row, the corresponding raw coordinate count is 4009. The 1294 independent partner equations and 19 fixed values have combined rank 1312, leaving at most 2697 perturbation coordinates.

### The exact span of formal matching cuts

Fix \(N\) labelled slots of even total size. Multiply each raw reading by its two Wick radial factors. For a single perfect matching the resulting formal cut vector is one on unions of its edges and zero on other cuts. The odd-cut equations and equality under complementation characterize the linear span of those vectors. In particular this characterization applies before any two Gram monomials are identified.

On the space \(V_k\) of functions of \(k\)-subsets, let \(U_k\) sum over deletions to reach layer \(k+1\), and let \(D_k\) sum over additions to reach layer \(k-1\). These are transposes in the counting inner products. Counting the two ways to add and delete a slot gives
\[
D_{k+1}U_k-U_{k-1}D_k=(N-2k)I.
\]
It follows from the norm identity that \(U_k\) is injective for \(k<N/2\). Write \(H_j=\ker D_j\), taking \(H_0=V_0\). Up through layer \(N/2\), repeated lifting decomposes \(V_k\) into the images of \(H_j\) for \(j\le k\). Use the lift \(E_{k,j}h(S)=\sum_{T\subset S,\,|T|=j}h(T)\). Its up coefficient is \(k+1-j\) and its down coefficient is \(N-k-j+1\). The latter follows by exchanging which slot is added in the sum and using \(D_j h=0\).

The unnormalized odd-cut equation is \(D_{k+1}F_{k+1}=U_{k-1}F_{k-1}\) for odd \(k\). At a new even layer \(q\le N/2\), the equation determines every lifted coefficient of degree \(j<q\) from the preceding even layer. The new odd component \(j=q-1\) vanishes and the free component belongs to \(H_q\). For matching layers on opposite sides of \(N/2\), complementing the cut multiplies a lifted harmonic component by \((-1)^j\). Indeed inclusion-exclusion in \(\sum_{T\subset S^c}h(T)\) kills every subset of size less than \(j\), because the kernels of the iterated down maps contain \(h\). Thus the even components respect the midpoint symmetry. At an odd midpoint the two adjacent even layers satisfy the odd-cut equation by complementing and using the same up and down multiplier there.

To see that every free component is attainable formally, take an even \(j=2r\) and disjoint pairs \((a_i,b_i)\) for \(1\le i\le j\). A harmonic function on the \(j\)-subsets is \(\prod_i(\boldsymbol 1_{a_i\in S}-\boldsymbol 1_{b_i\in S})\). Such products span \(H_j\). To verify this, order the slots and take every \(j\)-subset \(s_1<\cdots<s_j\) with \(s_i\ge2i\). Pair \(s_i\) with a distinct earlier slot outside the subset, which is possible by greedy choice. The corresponding products have distinct leading subset indicators, so are independent. The reflection count of these subsets is \(\binom Nj-\binom N{j-1}=\dim H_j\).

Construct a perfect matching using the edges \(a_{2i-1}a_{2i}\) and \(b_{2i-1}b_{2i}\), and pair the other slots arbitrarily. Apply the alternating sum of the swaps of the \(j\) disjoint pairs \((a_i,b_i)\) to its cut vector. Every layer smaller than \(j\) vanishes. At layer \(j\) the result is \(2^r\) times the harmonic product, since the surviving subsets choose one entire edge from each four-slot block and every choice has positive sign at the all-\(a\) subset. This produces each free harmonic component with all earlier components zero. Induction gives the claimed span.

For station symmetries, let \(c_j\) count the orbits of \(j\)-subsets before any complementation, and let \(c_{-1}=0\). Averaging the decomposition over the station permutations gives the exact formal dimension increment \(c_j-c_{j-1}\) at each even \(j\le N/2\). For the nominal collateral multidegrees of \((2,7,7)\) in each target row, summing the increments over multidegrees gives \(209,1458,3385,4653\) at smaller-axis sizes \(0,2,4,6\). The corresponding raw counts are \(209,2296,7992,16237\). Thus the 26,734 raw coordinates have a 9,705-dimensional formal matching span. For all powers through total degree twelve, the formal increments are \(55,261,295,67\). Their cumulative dimensions are \(55,316,611,678\). Further identities in dimension three give the spherical cumulative ranks \(46,162,233,238\) established above.

For the complete nominal system, compute the orbit counts without enumerating all cuts. A stabilizing station permutation has cycles of lengths \(m\), with a common degree \(d\) along each cycle. Its fixed cuts are counted by the polynomial product of \(1+x^m+\cdots+x^{md}\) over cycles. For a permutation followed by complementation, each even cycle contributes \(d+1\) choices and each odd cycle requires even \(d\), with one choice. These fixed cuts are central. Burnside averaging, followed by summing \(c_j-c_{j-1}\), gives the figures below for equal target rows. The replay also checks every pair of distinct row patterns.

| Target multiplicities in each row | Nominal collateral orbits | Formal matching dimension |
| --- | ---: | ---: |
| \((2,7,7)\) | 87,202 | 18,188 |
| \((3,6,7)\) | 455,376 | 98,345 |
| \((4,5,7)\) | 576,960 | 126,152 |
| \((4,6,6)\) | 185,942 | 41,008 |
| \((5,5,6)\) | 192,678 | 42,089 |

### Exact optimum of the necessary system through degree twelve

For the \((2,7,7)\) six-station layout, first use the saturated top identities and the odd-cut equations to express the 2,505 nominal zero- and two-slot coordinates in 1,652 free coordinates. Include the reference mass in the formula for the 100,270 raw readings with smaller-axis degree zero or two.

Separately, eliminate the degree-twelve raw reading polynomials modulo the three-dimensional Gram relations, with unit diagonal entries. The replay reconstructs all 2,000 polynomials in 238 coordinates. Equating the 509 shared zero- and two-slot readings in these two representations gives affine equations of rank 262. Exact elimination leaves 1,629 free coordinates. The constraints on these coordinates are the 100,270 raw zero- and two-slot bounds and the 1,491 four- and six-slot bounds through degree twelve.

A rational assignment satisfies all 101,761 bounds with maximum \(7293/15295\). The fixed two-slot reading at a seven-copy station already has this magnitude, so it is the exact minimax value of this necessary system. The stored assignment is verified by rational substitution after rebuilding the equations. Realizing the joint constraints by one six-station design remains open.

### Spherical ranks and conditional bounds through degree fourteen

At total degree at most fourteen the smaller-axis groups \(0,2,4,6\) contain 109, 1,018, 2,631, and 3,027 readings. Multiply the four-by-four Gram minors by monomials of Gram degree up to three, project to the prescribed station parity, and average over station permutations. With the diagonal entries set to one, these relations span 198 dimensions. Over the rationals the cumulative quotient ranks of the observation polynomials are 91, 347, 577, and 606. Evaluation of the independent rows at 670 stereographic configurations modulo 1009 gives the same cumulative ranks. The denominators are units modulo 1009, so these evaluations lift to rational unit vectors and prove the lower bounds for the spherical ranks.

At total degree exactly fourteen the four- and six-slot groups have 1,626 and 2,541 readings. Applying the conditional degree reduction on either observation axis, including the two-site formula, proves 496 of the four-slot bounds and 805 of the six-slot bounds from the data through degree twelve. Every term in each identity has lower total degree and the coefficient norms are at most \(23/33\) and \(33/35\), respectively. The replay checks the target ranges and coefficient norms for all reductions and reconstructs 80 sampled Gram polynomials in each group.

The zero- and two-slot data through fourteen together with all mixed data through twelve have rank 423. The upper bound is \(347+(238-162)=423\) because the degree-fourteen zero- and two-slot span contains its degree-twelve counterpart. The same stereographic evaluations attain rank 423 and show that 183 selected degree-fourteen readings extend it to the full rank 606. After computing the projection columns for these 183 readings, exact linear combinations suffice to impose the remaining individual bounds.

Joining the 606 Gram coordinates to the same 1,652 nominal coordinates and the reference mass gives 1,127 matching equations of rank 543. Eliminating the equations leaves 1,716 free coordinates. A saved rational assignment satisfies all 105,928 constraints, comprising the 100,270 zero- and two-slot bounds and all 5,658 mixed bounds through degree fourteen. Its maximum is \(7293/15295\), the same forced magnitude as at degree twelve. This gives the exact minimax value of the enlarged necessary system.

### Dimension of the coplanar restriction kernel

For a row of station degrees \(d=(d_1,d_2,d_3)\), let \(W_n(d)\) be the subspace of \(\bigotimes_i\operatorname{Sym}^{d_i}(\mathbb R^n)\) fixed by permutations of equal-degree sites. For two equal rows the station-invariant space is \(\operatorname{Sym}^2 W_n(d)\), since the last symmetry exchanges the two copies of \(W_n(d)\).

Average the character of the row over its site permutations. A cycle of length \(\ell\) with degree \(m\) contributes \(\operatorname{tr}(g^\ell\mid \operatorname{Sym}^{m}(\mathbb R^n))\). This follows by contracting the indices around the cycle. For \(n=3\) compute the rotation weights using the vector weights \(-1,0,1\). If \(w_j\) is the weight multiplicity in \(W_3(d)\), the multiplicity of spin \(j\) is \(w_j-w_{j+1}\). The total degree of the two rows is 32, so the central inversion acts trivially and the \(SO(3)\) invariants are also \(O(3)\) invariants. For \(n=2\) use vector weights \(-1,1\). Each positive weight multiplicity gives that of the corresponding real two-dimensional \(O(2)\) representation. At weight zero the sum and difference of the weight multiplicity and the reflection trace, divided by two, give the two one-dimensional multiplicities. A reflected cycle has trace \(m+1\) for even length and \(1-(m\bmod 2)\) for odd length.

All the irreducible representations used here have symmetric invariant forms. An irreducible with multiplicity \(a\) therefore contributes \(\binom{a+1}{2}\) invariants to the symmetric square. The orthogonal first fundamental theorem generates the planar invariant polynomials by dot products. Extending such a Gram expression to three dimensions and averaging over the station symmetries gives a preimage under coplanar restriction. Thus the spatial dimension minus the planar dimension gives the kernel dimension.

| Station degrees in each row | Planar dimension | Spatial dimension | Kernel dimension |
| --- | ---: | ---: | ---: |
| \((2,7,7)\) | 260 | 4,242 | 3,982 |
| \((3,6,7)\) | 1,119 | 28,876 | 27,757 |
| \((4,5,7)\) | 1,301 | 38,200 | 36,899 |
| \((4,6,6)\) | 447 | 11,256 | 10,809 |
| \((5,5,6)\) | 497 | 12,915 | 12,418 |

For the \( (2,7,7) \) layout the replay selects 3,982 products of three-by-three Gram minors and complementary monomials with the prescribed station degrees. Every selected column vanishes on coplanar configurations. The columns have rank 3,982 on 4,046 rationally liftable configurations modulo 1009. This reaches the kernel dimension and gives a complete rational basis of the station-symmetrized coplanar correction space.

### Exact degree reduction for the full zero- and two-slot search

The conditional high-power projection has a closed form. On one observation axis put \(p=2P+\epsilon\) at a dominating station and let the other station powers add to \(q=2Q+\epsilon<p\), where \(\epsilon\) is zero or one. Write \(a=\epsilon+1/2\) and
\[
A=\prod_{j=0}^Q\frac{P-j}{P+a+j}.
\]
The coefficient of \(x^{2k+\epsilon}\) in the projection of \(x^p\) is
\[
c_k=(-1)^{Q-k}A\frac{\prod_{j=0}^Q(k+a+j)}{(P-k)k!(Q-k)!},\qquad 0\le k\le Q.
\]
To verify it, consider the rational function
\[
\frac{1}{z+P+a}-\sum_{k=0}^Q\frac{c_k}{z+k+a}
= A\frac{\prod_{j=0}^Q(z-j)}{(z+P+a)\prod_{j=0}^Q(z+j+a)}.
\]
Taking residues gives the stated coefficients. Evaluating at \(z=0,\dots,Q\) gives the conditional moment equations. The replay compares this formula with the original rational solver in all 136 such systems through total degree 32.

If \(\sum_k|c_k|\le1\), insert the projection on either observation axis and keep the other axis fixed. Every resulting reading has strictly smaller total degree. An axis supported at two stations also permits the earlier two-site kernel expansion, provided its coefficient norm is at most one. These are identities of the raw reading polynomials, so the triangle inequality transfers any common bound from the retained readings. Iterating by total degree proves the same minimax bound for the original data whenever the retained set is closed under this argument together with the dropped rows.

With all powers allowed and smaller axis size zero or two, the parity and station symmetries give 6,667 single-axis and 93,603 two-slot collateral tests for either symmetric layout. In both layouts the reduction removes seven single-axis and 25,679 two-slot tests, leaving 74,584. The replay checks that every replacement term belongs to the original data at strictly smaller total degree. The numerical fit uses these reductions and the final exact check evaluates every original reading.

For the complete nominal system, there is a further implication from a saturated top cut. In a conditional or two-site projection written as \(T=\sum_k c_k M_k\), let \(M_j\) be the term of highest total degree. Saturation prescribes \(T\) and the other terms have strictly smaller degree than \(M_j\). The bound
\[
|M_j|\le \frac{|T|+\sum_{k\ne j}|c_k|}{|c_j|}
\]
uses their unit bounds. If it is less than one, omit the constraint for \(M_j\). The replay enumerates these implications together with the universal degree reductions and counts their union by the station and axis symmetries.

| Each target row | Nominal collateral orbits | Universal reductions | Further top consequences | Remaining |
| --- | ---: | ---: | ---: | ---: |
| \((2,7,7)\) | 87,202 | 8,584 | 178 | 78,440 |
| \((6,5,5)\) | 192,678 | 13,594 | 116 | 178,968 |

The largest additional bounds from saturation are \(83015/92169\) and \(16907/27531\), respectively. In both cases strict degree descent allows the implications to be applied together.

### Which contractions can receive a planar correction

Write a planar-vanishing column as \(C=\det(Z_I)\det(Z_J)P\), where \(I,J\) are triples, \(Z_I\) is the matrix of their three station vectors, and \(P\) is a Gram monomial. Put \(z_i=w_i+n_i\nu\) for planar vectors \(w_i\) and a unit normal \(\nu\). Each determinant is linear in the normal coordinates. Choosing its normal coordinate at site \(i\) leaves the signed planar area \(A_{I,i}\) of the two other vectors. Each Gram factor in \(P\) is a planar dot product plus \(n_u n_v\).

Let \(S\) consist of the sites with positive trace order. In the expansion of the product of Laplacians, every surviving normal monomial must be supported in \(S\) and even at every site, since each normal derivative occurs in a pair. If the determinant normal choices are at distinct sites \(i\in I\) and \(j\in J\), the selected normal factors from \(P\) form a multigraph with odd degrees at exactly \(i,j\). They belong to the same connected component. If both normal choices are at the same site, that site belongs to \(I\cap J\cap S\). Therefore the entire contraction vanishes on the plane whenever the multiplier graph induced on \(S\) has no component meeting both \(I\) and \(J\). The same conclusion holds after station averaging whenever the test fails for every image of its trace support.

The slot allocation gives another necessary condition. Suppose a determinant triple meets \(S\) at exactly one station. Its normal coordinate must come from that station, leaving the planar area of the other two vectors as a factor. Neither of those stations is differentiated. For observation axes \(u,v\), write \(w_a=x_a u+y_a v\) and \(w_b=x_b u+y_b v\). The signed area is \(\det_{\Pi}(u,v)(x_a y_b-y_a x_b)\), with the sign fixed by the order of the two sites. At least one of these two assignments must fit the prescribed numbers of slots on the two axes. If both triples leave such an area, the two assignments must fit jointly. In particular, assigning the same axis at the same station twice requires at least two slots there. Applying this test and the connectivity test on each station image gives a further vanishing criterion, valid for every angle of the two axes. For each layout the replay checks 102 additional polynomials with two slots on the second axis. Such a polynomial has the form \(a+b c^2\) in \(c=u\cdot v\), so its integrals against \(1\) and \(c^2\) over \([-1,1]\) determine it. The replay verifies both integrals over the rationals.

If only site \(i\) is traced, the correction can contribute only for \(i\in I\cap J\). In that case its restriction with all other vectors in the plane is \(n_i^2 A_{I,i}A_{J,i}P\). For any trace depth \(r\ge1\), its planar traced value is
\[
A_{I,i} A_{J,i}
\sum_{s=1}^r \binom{r}{s}(2s)(2s-1)
\left.\Delta_{\Pi,i}^{r-s}\partial_{n_i}^{2s-2}P\right|_{\Pi} .
\]
Here \(\Delta_{\Pi,i}\) is the two-dimensional Laplacian at site \(i\). Both area factors omit site \(i\). In the polarized two-axis reading each area consumes one slot of each axis from other sites. Consequently the saturated top tensor fixes every one-site trace reading in which at least one axis has at most one slot outside the traced site.

The last conclusion also follows directly for any orthogonally invariant correction that vanishes on coplanar tuples. Put every untraced station on the same line \(\mathbb Ru\) and leave \(z_i\) arbitrary. The tuple is coplanar, so the correction is zero as a polynomial in \(z_i\). To place a single slot from the other axis at an untraced station, differentiate once in that station variable. For any fixed \(z_i\), the part of the derivative in a plane containing \(u,z_i\) vanishes by coplanarity. The normal part vanishes by reflection invariance in the same plane. The resulting derivative is identically zero as a function of \(z_i\), and hence remains zero after applying the trace at site \(i\). This proves the fixed-reading claim for the whole invariant planar kernel.

In the \((2,7,7)\) layout this fixes 31 nominal cut orbits, including nine four-slot and four six-slot readings. Their largest absolute values within those latter groups are \(21879/76475\) and \(21879/107065\). For \((6,5,5)\) it fixes 30 orbits, including eight four-slot readings of maximum \(2431/32775\). The replay enumerates the station and axis symmetries and evaluates the prescribed biform over the rationals. It also checks the graph criterion against direct planar contractions of sampled columns.

### Conditional bounds at total degree sixteen

For an even exponent list \(a\), write \(W_a\) for its Wick pairing polynomial with the unit Gram diagonal, divided by \((|a|+1)!!\). The raw two-axis polynomial for exponents \(a,b\) is the station-orbit average of \(W_aW_b\). To check a conditional lowering identity, sort the occupied stations of its active exponent list and expand each one-axis polynomial by pairings. The replay matches the coefficients of every resulting one-axis identity over the rationals. Multiplication by the fixed factor and averaging then give the identities for all affected two-axis readings. After combining equal target readings, every target has total degree at most fourteen.

At degree exactly sixteen, this proves 978 of the 3,336 four-slot inequalities, 1,659 of the 5,888 six-slot inequalities, and 611 of the 3,569 eight-slot inequalities from unit bounds through degree fourteen. Choosing the lower coefficient norm when both axes admit a reduction gives maximum norms \(87/143\), \(33/35\), and \(17/21\), respectively. Eight is the first additional smaller-axis degree beyond six and occurs here only for the balanced \(8+8\) split.

### A formal spanning set for the eight-slot readings

Write \(F_k(s)\) for the raw polynomial of the cut with \(k\) marked slots and station counts \(s\), after multiplying by the two Wick radial factors. For a fixed degree vector \(d\) and an odd cut with station counts \(p\) and total \(k-1\), the odd-cut identity reads
\[
\sum_{i:p_i<d_i}(d_i-p_i)F_k(p+e_i)
=
\sum_{i:p_i>0}p_iF_{k-2}(p-e_i).
\]
At each station the coefficient is the number of labelled choices for adding or removing that slot. Quotient by station symmetry and by cut complementation at the midpoint. At layer \(k\), eliminate the coefficient matrix on the left over the rationals. Solving for its pivot readings expresses them in the nonpivot readings and the preceding even layer. For all powers through degree sixteen the selected counts at layers zero, two, four, six and eight are 206, 1,258, 2,149, 1,668 and 315. The latter 315 readings and the data through smaller-axis order six span all 3,569 eight-slot readings. These are linear span statements, while the conditional bounds above also control coefficient norms.

### Two additional spherical directions at eight slots

Set each diagonal Gram entry to one. The degree-four Gram minors vanish for six unit vectors in three dimensions. Multiply the minors by Gram monomials of degree at most four, keep the prescribed station parity, and average over the station symmetries. These relations have exact rank 751. Eliminate the formal spanning rows against the relations in ascending smaller-axis order. The cumulative quotient ranks are 168, 720, 1,334, 1,500 and 1,502.

For the matching lower bounds, evaluate the independent rows on 1,566 six-station configurations given by stereographic coordinates over the field of 1,009 elements. Every selected denominator is a unit in that field, so each configuration is the reduction of a rational configuration on the unit spheres. The five cumulative evaluation ranks equal the quotient ranks. The change from six to eight slots therefore adds exactly two independent spherical directions. The complete eight-slot unit-bound problem retains all its individual inequalities.

### Additional mixed readings through degree sixteen

The zero- and two-slot span through degree sixteen has rank 720. The full span through fourteen has rank 606 and includes its zero- and two-slot span of rank 347. The union therefore has rank at most \(720+606-347=979\). Evaluation modulo 1009 on 2,200 rationally liftable configurations attains 979 and shows that 523 additional mixed readings extend the union to rank 1,502. The selected readings comprise 384 four-slot, 137 six-slot and two eight-slot cases. The replay verifies the stored labels and both ranks.

For fitting the tensor, the degree-sixteen columns can be computed from those 523 readings and the existing lower-degree columns. Exact linear combinations then recover every mixed reading through sixteen. The acceptance problem consists of 100,270 zero- and two-slot inequalities through degree 32 and 18,451 mixed inequalities through degree sixteen.

### Station caps and the two eight-slot directions

Project to the pure spherical harmonic multidegree at the six stations. The profiles \((2,3,3,2,3,3)\) and \((4,1,3,4,1,3)\) have ranks 24 and 36 through smaller-axis order six and ranks 25 and 37 through order eight. These ranks use homogeneous Gram relations for the upper bounds and rationally liftable evaluations for the lower bounds. Orthogonal harmonic projection to either profile kills every polynomial of lower total degree and every other harmonic profile of total degree sixteen. Thus each of the two profiles contributes one independent new direction.

In the \((2,7,7)\) tensor the first site in each row has degree two. Write an actual reading as \(T(\Pi W)+m(R(W)-R(\Pi W))\), where \(\Pi\) projects at each station, \(m\) is the reference mass and \(R\) evaluates the stations at a common unit vector. If one axis alone occupies a site above its degree cap, use its univariate Legendre projection. For replacement coefficients \(c_i\) this gives the affine identity
\[
F(W)=\sum_i c_iF(W_i)+m\bigl(R(W)-\sum_i c_iR(W_i)\bigr).
\]
Among the 523 spherical directions this operation reconstructs 153 from the through-fourteen columns and the mass. Only 370 new tensor projections are required. The fit retains the original inequalities and the final replay tests all raw rows.

Apply the same identity at both even stations with single-axis powers \((12,1,1,12,1,3)\). The resulting coefficient norm is \(49/169\) and the mass coefficient is \(1856/93093\). The single-axis unit bounds imply \(|m|\le 780549/12064\). In the balanced eight-slot row of the second profile, the pure fourth powers at both even stations project by \(t^4\mapsto -3/35+(6/7)t^2\). The three distinct child coefficients are \(9/1225,-36/245,36/49\), and the mass coefficient is \(152704/121550625\). Combining the mass bound with the unit bounds on the children gives \(2117233393/2182123125<1\) for this row. The one-site projection and mass bound prove 360 four-slot, 534 six-slot, and 659 eight-slot inequalities in the degree-sixteen shell. These include 212, 171, and 477 beyond the earlier conditional reductions.

### Exact optimum of the necessary system through degree sixteen

The same 100,270 zero- and two-slot inequalities through degree 32 join the 1,502 spherical Gram coordinates through degree sixteen. Equating the two representations on their shared observations gives 2,285 equations of exact rank 1,008. The nominal coordinates and reference mass together contribute 1,653 starting variables. Eliminating the equations gives 2,147 free coordinates.

The rational readback satisfies all 118,721 inequalities. These comprise the zero- and two-slot data and all 18,451 mixed inequalities through degree sixteen. The maximum is \(7293/15295\). A fixed seven-copy two-slot reading has this magnitude, proving the exact optimum of the necessary system. The complete six-station tensor construction remains open.

### Exact spans after all station projections

The one-site rule extends to mixed occupation by an exact Laplacian identity. For station \(i\), write \(a_i,b_i\) for the two powers and \(B=\sum_j b_j\). In addition to the two same-axis contractions, the cross term in \(\Delta_i W(a,b)\) is
\[
\frac{2a_i b_i}{B+1}\sum_j (b_j-\delta_{ij})
 W(a-e_i+e_j,b-e_i-e_j).
\]
Pair the extra factor \(U\cdot V\) against a remaining \(V\)-slot to obtain this term. Every term lowers the total degree by two and leaves the smaller axis order at most its original value. The homogeneous harmonic projector uses powers of the Laplacian with radial factors. On the unit stations the radial factors equal one. It follows that station-cap projection preserves the raw span at each cutoff.

Rational elimination after projection gives cumulative ranks 84, 323, 571, 625 and 626 through smaller axis orders zero, two, four, six and eight. The projected base consisting of all readings through fourteen and the zero- and two-slot readings through sixteen has rank 458. Exactly 168 new mixed columns extend it to 626, with one of the columns at order eight. The two requirements are independent of the original formal count of 523 spherical columns. An independent exact computation through the oracle broker obtained the same ranks.

If projected readings satisfy \(\Pi W=\sum_i c_i\Pi W_i\), the full affine relation uses the mass coefficient \(R(W)-\sum_i c_i R(W_i)\). The fitting program uses this coefficient in the reconstructed rows and keeps their inequalities. It separately tests every original raw reading during acceptance. The four- and six-slot mixed extension through fourteen similarly needs 83 projected columns over a projected base of rank 234.

The complete degree-32 zero- and two-slot inventory contains 100,278 labels. The one zero-slot and seven two-slot labels at the nominal degree vector belong to the prescribed top block. The collateral count is 100,270.

Assembling the necessary system directly in these 626 projected Gram coordinates gives the same exact optimum. The 2,285 shared-reading equations have rank 611 after station projection, leaving 1,668 free coordinates after including the nominal coordinates and reference mass. The independently replayed rational assignment satisfies all 118,721 original bounds with maximum \(7293/15295\).

### Highest harmonic parts of the remaining degree-sixteen inequalities

For the concrete degree-fourteen tensor, the 2,481 degree-sixteen rows left after conditional and cap bounds belong to 30 station-degree profiles. In each profile, quotient the highest harmonic parts by those of the zero- and two-slot rows. The remaining parts have combined rank 168. Of the 2,481 rows, 789 have zero image in this quotient. The other 1,692 give 1,606 distinct projective directions. An inequality retains the lower-degree terms and its own normalization when its highest harmonic part shares a direction with another row.

For the 789 rows, solve the highest harmonic identity on the null grid and lift it to a full spherical identity. At a station of degree \(d\), its homogeneous harmonic projection is
\[
\sum_{k=0}^{\lfloor d/2\rfloor}
\frac{(-1)^k |x|^{2k}\Delta^k}{\prod_{j=1}^k 2j(2d-2j+1)}.
\]
After restricting to the sphere, every non-leading term is a rational combination of lower readings by the station Laplacian formula. Subtract the corresponding lower terms of the zero- and two-slot basis rows to obtain the correction to the null-grid identity. This reconstructs all 789 rows from the zero- and two-slot data and lower total degrees. Twelve lifted identities agree with direct Wick evaluation at a rational spherical configuration. Bounding each summand separately with the four maxima of the degree-fourteen tensor is insufficient to certify a unit bound for these 789 rows.

### Planar restriction of the highest harmonic component

For the \((2,7,7)\) layout, the highest component is harmonic in each station separately, with respective degrees \((2,7,7,2,7,7)\). Its space of spatial invariants, after symmetrizing the two degree-seven stations in each row and exchanging the rows, has dimension 61. Planar restriction has rank 61 on this component. Hence a coplanar-vanishing correction supported entirely in the highest harmonic component is zero.

Write \(H_d\) for the degree-\(d\) harmonic representation of rotations. The two row factors are copies of \(H_2\otimes \operatorname{Sym}^2 H_7\). The weights of \(H_d\) are \(-d,\ldots,d\). Averaging the identity and transposition traces on the two \(H_7\) factors gives the row weight multiplicities. Subtracting consecutive weight multiplicities gives the spin multiplicities \(m_0,\ldots,m_{16}\). Each integral spin has a symmetric invariant pairing, so the row-exchange invariant dimension is \(\sum_j \binom{m_j+1}{2}=61\). Simultaneous inversion acts trivially because the total degree is even.

To test planar restriction, set \(u=x+\mathrm i y\) and \(v=x-\mathrm i y\). On the chart of the complex null cone with \(u=-2t^2\), \(v=2\) and \(z=2t\), a degree-\(d\) harmonic term of rotation weight \(m\) contributes to the coefficient of \(t^{d+m}\). Its \(z\)-parity is \(d+m\bmod 2\). A nonzero harmonic term of even \(z\)-parity has a nonzero coefficient at \(z^0\), since a lowest positive power of \(z\) would contribute an uncancelled term to the Laplacian. Consequently, on each station the even powers of \(t\) encode the planar restriction up to nonzero changes of scale. Restricting all six stations amounts to keeping the monomials even in each \(t_i\).

The exact replay averages products of binary brackets over the station permutations. These products have degree \(2d\) in the spinor for a station of harmonic degree \(d\), as required by the null-cone parametrization. The replay finds 61 independent polynomials modulo 1009. Averaging over the sign changes of all \(t_i\) selects their even powers. The resulting evaluations have rank 61 over the same field, so the restrictions are independent in characteristic zero. This attains the spatial dimension bound.

The projection of the entire space of coplanar-vanishing corrections onto the highest harmonic component has dimension 58. The other harmonic profiles have positive trace order at some station. Their combined image on the plane is the span of the planar invariant monomial orbits that have both \(u_i\) and \(v_i\) at some station \(i\). Indeed, each lower profile carries a station norm factor, which restricts to \(u_i v_i\). In the other direction, divide any such planar monomial and its reflected partner by \(u_i v_i\). The resulting planar orthogonal invariant extends to a spatial invariant by writing it in planar dot products and using the same polynomial in spatial dot products. Multiplying by the spatial station norm and averaging over station permutations gives the original planar orbit as the restriction of a lower harmonic contribution.

The planar orbit count is 260. Exactly three orbits use only one of \(u_i,v_i\) at every station, with absolute rotation weights \(2,12,16\) on the first row. Thus the lower profiles account for 257 planar directions. A highest harmonic vector is the top projection of a coplanar-vanishing correction precisely when its planar image lies in those 257 directions and can be cancelled by a lower contribution. The whole spatial invariant space surjects onto the planar invariant space by the same dot-product extension. The induced map from the 61-dimensional top component to the planar quotient therefore has rank three, giving the claimed dimension \(61-3=58\).

These three quotient coordinates can be read by evaluating at the two circular null directions in the plane. At each station choose the direction that retains its sole \(u_i\) or \(v_i\) variable. Equivalently, use the homogeneous spinors \((1,0)\) and \((0,1)\). The three resulting evaluations on the highest component have independent rows modulo 1009. Their common kernel is the exact space of top changes attainable by coplanar-vanishing corrections.

### Recovering the highest harmonic reading from balanced data

For nominal station degrees \((2,7,7,2,7,7)\), the 260 balanced 16-by-16 readings span the dual of the 61-dimensional highest harmonic component. Once the lower harmonic components are fixed, 61 independent balanced readings therefore determine the entire highest component. The exact cumulative dimensions at smaller-axis orders \(0,2,4,6,8,10,12,14,16\) are
\[
1,\ 4,\ 14,\ 25,\ 43,\ 55,\ 61,\ 61,\ 61.
\]
At each cutoff the readings of that single order already have the corresponding cumulative rank. Order twelve is the first to recover all 61 directions.

For powers \(\mathbf a+\mathbf b=(2,7,7,2,7,7)\), use the Fischer pairing between the station tensor and the product of the two spherical moment polynomials. This pairing is nondegenerate on each harmonic component, and distinct harmonic components are orthogonal. On the highest component the moment polynomial is represented by its restriction to the station null cones. There the Gram entries are proportional to squared binary brackets. The replay evaluates the resulting station-averaged Wick polynomials at 75 integer spinor tuples. The balanced evaluations have rank 61 modulo 1009. Since the whole invariant harmonic space has dimension 61, evaluation on these tuples is injective over the rationals. For the lower ranks, invert a square modular pivot minor over the rationals and check the resulting rational coordinates against the entire evaluation matrix. This verifies both the spanning bounds and the independence results.

The same null evaluations applied to the 3,982 certified coplanar-vanishing correction columns give rank 58. A complementary monomial with a diagonal Gram factor vanishes on the station null cones. Of the other columns, 135 have nonzero evaluations modulo 1009 and their rank attains the bound of 58 from the three extreme planar readings. Thus the existing correction basis provides explicit representatives for every attainable top change. On an actual coplanar-vanishing correction, the balanced readings of the full tensor are zero. Its highest component can therefore be reconstructed by negating the lower components' contributions to the independent balanced readings and solving the resulting system.

### What the unrestricted two-axis readings detect

At any fixed station multidegree, the common kernel of the complete two-axis readings on spatial orthogonal invariants equals the kernel of planar restriction. Let \(P\) denote the planar restriction of a tensor polynomial. For two unit directions with inner product \(\rho\), substitute their linear combinations at all stations. On the plane the matrix of the two directions has Gram matrix
\[
G_\rho=\begin{pmatrix}1&\rho\\ \rho&1\end{pmatrix}.
\]
Polar decomposition and planar orthogonal invariance identify this substitution with applying \(G_\rho^{1/2}\) to the two coordinates of each station. The complete readings are the coefficients of the resulting polynomial after averaging \(\rho\) uniformly on \([-1,1]\), up to the nonzero factors from polarization.

Every \(G_\rho^{1/2}\) uses the same two eigenvectors, proportional to \((1,1)\) and \((1,-1)\). A monomial of total degree \(N\) using \(r\) slots on the first eigenvector is multiplied after averaging by
\[
\frac12\int_{-1}^1(1+\rho)^{r/2}(1-\rho)^{(N-r)/2}\,d\rho
=2^{N/2}\mathrm B\!\left(1+\frac r2,1+\frac{N-r}2\right)>0.
\]
The averaged substitution is therefore invertible on homogeneous planar polynomials. Its kernel on the original spatial tensors is exactly the planar restriction kernel. The same argument applies after restricting to any individual station harmonic component. Thus full two-axis data recover a pure harmonic tensor precisely to the extent that its planar restriction recovers it.

### Null directions across the station-capped harmonic profiles

For the \((2,7,7)\) layout, the 210 station-capped harmonic profiles have total spatial dimension 4,242 and total two-axis rank 4,220. The 22 invisible directions occur in 19 profiles. Sixteen have a one-dimensional kernel and three have a two-dimensional kernel. Every deficient profile has degree two at both of the two-copy stations.

The rank replay computes each stabilizer's harmonic character from its station cycles and subtracts the weight-one multiplicity from the weight-zero multiplicity. For a profile of total degree \(N\), the maximal even layer at or below \(N/2\) spans the other layers. In the odd-cut identity \(D_k F_k=U_{k-2}F_{k-2}\), the up operator \(U_{k-2}\) is injective for \(k-2<N/2\). Hence one recovers every smaller even layer from the maximal one. At each profile the replay tests that layer on the null cone modulo 1009. When the modular rank attains the character dimension this proves exact rank. For the deficient profiles it gives the exact upper bound by evaluating on the full interpolation grid over the integers.

The full set of station-capped data includes the nominal profile, whose two-axis kernel equals the planar restriction kernel. The 22 directions invisible across all profiles therefore lie in the 3,982-dimensional space of coplanar-vanishing corrections. The image of that correction space in the complete station-capped readings has dimension \(3982-22=3960\).

### Mixed spherical ranks through degree eighteen

The exact cumulative ranks at smaller-axis orders zero, two, four, six and eight are \(294,1334,2755,3337,3349\). Applying the station caps for the \((2,7,7)\) layout gives \(114,474,947,1072,1075\). The projected space through degree sixteen has rank 626 and its zero- and two-slot subspace has rank 323. Adding the degree-eighteen zero- and two-slot data therefore gives base rank \(626+474-323=777\). A stored extension uses 298 new mixed readings, with 225 four-slot, 71 six-slot and two eight-slot cases.

For the independent interpolation proof, split the raw space into pure station harmonic profiles. The station trace formula preserves the smaller-axis cutoff, so the grade of any given profile is generated by projecting the readings at its own multidegree. For fixed multidegree, restriction to complex null vectors kills the radial trace factors and identifies the pure harmonic component. With \(z(t)=(1-t^2,\mathrm i(1+t^2),2t)\), the off-diagonal Gram entry is \(-2(s-t)^2\). Wick pairing on the null cone therefore gives a polynomial in the six projective parameters. The complex rotation action permits fixing three distinct parameters at \(\infty,0,1\). For each remaining station of degree \(d\), the polynomial degree in its parameter is at most \(2d\). A Cartesian grid with \(2d+1\) nodes in each remaining variable determines the polynomial. Exact integer matrix ranks on these grids give the ranks of the profiles. Their sum gives the cumulative ranks, and retaining only profiles within the station caps computes the projected ranks.

At total degree exactly eighteen the four-, six- and eight-slot groups contain 6,204, 12,012 and 16,188 readings. Conditional degree lowering proves 1,798, 3,251 and 2,066 of their unit bounds from degree at most sixteen. The largest coefficient norms in those three groups are \(3/5,33/35,17/21\).
