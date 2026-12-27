# H.1.1 Rate Moments and Curvature Signs from Finite Volume Readings

Which rate moments and curvature signs can volume means determine? Starting from the [conformal model in Section 10.2.2](ch10-regge-gravity-and-spin2.md#sec-ch10-conformal-shear), we compare means and variances for a common two-point preparation, then examine rate-moment extrema at six fixed readings and the effects of calibrating the rate marginals. The last section gives a sampling certificate for the sign of the shape mean at zero coupling.

## Mean crossing and variance gap for a common two-point preparation {#sec-ou-apph-two-rate-crossing}

**Hand derivation (`ARGUED`).** Fix radial power $k>0$ and $h>0$. Before tilting, both branches give $(X,T)=(x_1,-1),(x_2,2)$ weights $2/3,1/3$. The unnormalized volume densities are

$$
f_\pm(v)=\frac{v^{k-1}e^{-(b+x_1+h^2)v}}3\bigl(2e^{\mp u}+e^{-du^2\pm2u}\bigr),\qquad u=h\sqrt v,\quad d=(x_2-x_1)/h^2 .

$$

On each compact subinterval of $b>-\min(x_1,x_2)-h^2$, exponential decay controls every volume moment, and $k>0$ ensures integrability near zero. Write $Z_\pm=\int f_\pm$, $p_\pm=f_\pm/Z_\pm$, $L=\log(Z_+/Z_-)$, and $D=L'=m_--m_+$. Then

$$
m_\pm'=-\operatorname{Var}_\pm(V),\qquad D'=\operatorname{Var}_+(V)-\operatorname{Var}_-(V).

$$

Set $r=f_+/f_-$ and $E=e^{du^2}$. After canceling the common radial weight, the derivative of $\log r$ in $u$ has the sign of $G(u)=\cosh(3u)-2du\sinh(3u)-2E+E^{-1}$. If $d\le0$, then $G>0$. For $d>0$, write $G(u)=\sum_{n\ge1}9^na_nu^{2n}/(2n)!$, where

$$
a_n=1-\frac{4dn}{3}-(2-(-1)^n)c_n,\qquad c_n=\frac{(2n)!d^n}{9^n n!}.

$$

For $d\ge1/2$, $a_1=1-2d\le0$ and all later coefficients are negative. When the density ratio is monotone, $D$ has the opposite sign to its direction of change, since $(Z_+/Z_-)'=-\operatorname{Cov}_{p_-}(V,r)$. The covariance sign follows by taking the product of differences of two independent samples.

For $0<d<1/2$, $a_1>0$ and $a_2-a_1=-2d/3-4d^2/27<0$. For $2\le n<3/(4d)$, the ratios $c_{j+1}/c_j=(4j+2)d/9<1$ for $2\le j<n$ give $c_n\le c_2=4d^2/27$, hence $a_{n+1}-a_n\le-4d/3+3c_n<0$. For $n\ge3/(4d)$, $a_n<0$. Let $N$ be the last positive coefficient index. Then $G(u)/u^{2N}$ decreases strictly. The lower positive terms are nonincreasing, and the higher negative terms decrease strictly and eventually dominate. The series converges absolutely at every real argument, so $r$ has one peak.

If $D(b)=0$, the zeroth and first moments of $q=p_+-p_-$ both vanish. Its sign follows that of $r-Z_+/Z_-$, with at most two sign changes. With zero or one sign change, multiplying by a constant or a linear factor rooted at the sign change would give a nonzero integral, contradicting the two vanishing moments. Thus $q$ changes sign from negative to positive to negative at $v_1<v_2$. Consequently

$$
D'(b)=\int (v-v_1)(v-v_2)q(v)\,dv<0 .

$$

As $b\downarrow-x_1-h^2$, the positive branch has finite limiting moments. The negative partition function diverges because its slow component contains $e^{h\sqrt v}$, and its normalized mass escapes every bounded volume interval. Thus $D>0$ near the left endpoint. The cubic term below gives $D<0$ at large $b$. Continuity gives a crossing, and every zero is strictly downward, so there is exactly one.

Write $\tau=(b+x_1+h^2)/h^2$, $z=\tau^{-1/2}$, and $e=1/2-d$. Let $Q_\pm$ be the radial factors integrated against the Gamma weight $y^{k-1}e^{-y}/\Gamma(k)$ with $u=z\sqrt y$. At $z=0$ both equal one, and $z\mapsto-z$ interchanges them. In a small complex neighborhood of $d=1/2$, for sufficiently small $|z|$ the bound $Cy^{k-1}e^{-y/2+C\sqrt y}$ permits termwise integration and analytic logarithms near zero. The difference of the radial factors is $(4/3)\sinh u(e^{-du^2}\cosh u-1)$. Its cubic term is $(4/3)e u^3$, and its quintic term at $e=0$ is $-u^5/9$. The linear terms vanish in both branches and the cubic difference vanishes at the threshold, so the quintic coefficient of the log ratio there is obtained by multiplying by the Gamma moment. The same expansion at any fixed $0<d<1/2$ gives the cubic leading term. Differentiating in $\tau$ yields

$$
h^2D=\tau^{-5/2}F(e,t),\quad t=\tau^{-1},\qquad F(e,t)=-A e+B t+O(e t+t^2),\qquad
A=\frac{2\Gamma(k+3/2)}{\Gamma(k)},\quad B=\frac{5\Gamma(k+5/2)}{18\Gamma(k)} .

$$

Here $F$ is analytic and $\partial_tF=B+O(e+t)$. The implicit function theorem gives $t_*=(A/B)e+O(e^2)>0$. By uniqueness it corresponds to $b_*$, where the product-rule term proportional to $F$ vanishes. Therefore

$$
e\tau_*=\frac{5(k+3/2)}{36}+O(e),\qquad h^4\bigl(\operatorname{Var}_--\operatorname{Var}_+\bigr)(b_*)=B\,\tau_*^{-9/2}(1+O(e)).

$$

If each reported mean has error at most $\epsilon$, subtraction has operator norm $2$ in the maximum norm. Put $\delta=(\operatorname{Var}_--\operatorname{Var}_+)(b_*)$. The inverse map has local gain $1/\delta$ at the root. In a neighborhood where $D'<-\delta/2$, reported equality locates the root to within $4\epsilon/\delta$. At the exact root, separate variance reports determine the branch if each absolute error is smaller than $\delta/2$. At $\delta/2$ the two report intervals share their midpoint.

`CERT` For $k=1,h=10^{-3},x_1=2$, the first fixed shift $b_1=-7/4$ gives $\tau=250001$. At $e=1.38\cdot10^{-6},1.40\cdot10^{-6}$ the respective ranges for $h^2D$ are $(7.5530,7.5532)\cdot10^{-22}$ and $(-9.4624,-9.4621)\cdot10^{-22}$. Continuity gives an exact first-reading match in a bracket found by bisection, with $\delta$ in $(4.72640,4.72642)\cdot10^{-13}$. To reproduce the calculation, expand $e^{c\sqrt W}$ in each raw moment of $W=h^2V$ of order $j=0,1,2$. The integrated term is $c^n\Gamma(1+j+n/2)/(n!a^{1+j+n/2})$, with $a=\tau,\tau+d$ and $c=\mp1,\pm2$. After 48 terms, successive terms of each parity have absolute ratio below $1/4$. Bounding each raw integral at the two rate endpoints before normalization gives the variance bound throughout the smaller bisection bracket $1.38887798774554\cdot10^{-6}<e<1.38887798774556\cdot10^{-6}$. The result uses a common two-point preparation. [Integral tails and variance enclosure](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7378889898)

`OPEN` Whether the periodic lattice supplies these shapes and conditional rates remains open.

## Bare-rate mean and variance at fixed volume readings {#sec-ou-regge-rate-mean-variance}

The endpoint construction in [Appendix A.11](appendix-a.md#sec-ou-appa-regge-rate-mixtures) also yields the extrema of the variance (hand derivation, `ARGUED`). Take radial power $k=1$ and shape $T=S_R/\sqrt V$ independent of rate, taking values $-1,2$ with probabilities $2/3,1/3$. Let $b_j=(j-1/(2j))^2-2$ for $1\le j\le6$ and $I=[l,u]=[15/8,5]$. Fix a positive-branch reference $\mu=\sum_i a_i\delta_{x_i}$ with three compensated rates $l<x_1<x_2<x_3<u$ and weights $a_i>0$ summing to one. At each sufficiently small fixed pair of couplings $h,-t$ with $h,t>0$, consider all negative-branch probability laws of compensated rates supported on $I$ that match the six volume means exactly. The lower law $\nu_l$ uniquely minimizes both bare-rate statistics, and the upper law $\nu_u$ uniquely maximizes both. Each law has three moving interior rates and one fixed endpoint. Rate means and variances here use the probabilities before volume weighting. Once equality of the bare means is also imposed, the two coupling-band edges in A.11 occur at different values of $t$.

Set $D=-\partial_b$, $K(z)=e^{-z^2}(2e^{-z}+e^{2z})/3$, and $f_{\gamma,w}(b)=\int_0^\infty e^{-(b+w)v}K(\gamma\sqrt v)\,dv$. In the notation of A.11, $F_j(w)=(D-m_{+,j})f_{-t,w}(b_j)$, with zero-coupling value $R_j(w)=(b_j+w)^{-2}-m_j^0/(b_j+w)$. Matching the six readings is equivalent to $\int F\,d\nu=0$. Since $b_1+l=1/8$, in a sufficiently small complex neighbourhood the integrand and any fixed number of derivatives admit an integrable bound $C(1+v^N)e^{-cv+C\sqrt v}$ with $c>0$.

At zero coupling write $Z_0(b)=\sum_i a_i/(b+x_i)$ as $P/Q$, with $Q(b)=\prod_i(b+x_i)$. Between its adjacent poles $Z_0$ decreases strictly and diverges with opposite signs, so $P$ has roots $-\zeta_1,-\zeta_2$ with $x_1<\zeta_1<x_2<\zeta_2<x_3$. Put $f_w(b)=(b+w)^{-1}$. Dividing the five directions $f_{x_i}-f_{x_3}$ for $i=1,2$ and $\partial_w f_w|_{x_i}$ for $i=1,2,3$ by $Z_0$ gives a basis of simple-pole fractions with rates $\mathbf d_5=(x_1,x_2,x_3,\zeta_1,\zeta_2)$. Adjoin $(f_y-f_{x_3})/Z_0$ to obtain the corresponding space for $\mathbf d_6=(\mathbf d_5,y)$. Independence follows by inspecting the principal parts before division, and the fractions after division are strictly proper. Apply $D$ and evaluate at the first five or six shifts. The resulting matrices are invertible. The Cauchy determinant is the product of the Vandermonde factors divided by $\prod_{j,i}(b_j+d_i)$, and Borchardt's identity writes the squared-entry determinant as the Cauchy determinant times its permanent. All terms of the permanent are positive. [Proof of Borchardt's identity](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v11i1r48)

For $m=5$ or $6$, subtract from $(f_w-f_{x_3})/Z_0$ a combination of the first $m$ directions to obtain $H_w$ satisfying $DH_w(b_j)=0$ for $1\le j\le m$. Let $p_5(w)=\prod_i(w-x_i)^2$, $p_6(w)=(w-y)p_5(w)$, and $\mathbf d=(\mathbf d_m,w)$. Let $P_i$ be the Cauchy permanent on the first $m$ rows with column $i$ removed and $P_*=P_{m+1}$. The residue at $-w$ is $Q(-w)/P(-w)$, which, when multiplied by $\prod_{i=1}^m(w-d_i)$, equals $-p_m(w)$. Substituting this residue in the determinant ratio with $m+1$ rows and expanding the permanent along that row gives

$$
DH_w(B)=-\frac{p_m(w)}{\prod_{j=1}^m(b_j+w)}
\frac{\prod_{j=1}^m(B-b_j)}{\prod_{i=1}^{m+1}(B+d_i)}
\frac{\sum_i P_i/(B+d_i)}{P_*},\qquad B>b_m.
$$

The right side extends continuously to all $w\ge l$, including the contacts and interlacing roots. With $m=5,B=b_6$, write $-DH_w(b_6)$ as $\ell R(w)$. This linear form annihilates the values and derivatives at the three original rates, since it annihilates the first five directions and $\sum_i a_iR(x_i)=0$. The formula gives $\ell R(w)/p_5(w)>0$, with continuous values at the original rates. The jet product in [Omega Mathematics §8.1](https://github.com/the-omega-institute/trureturing-books/blob/23b138e7d7afecb4acc7a7a2080d0fb3c2edeae5/books/omega-math/en/ch08-dfinite-jets-and-cayley-unification.md#thm-ch08-dfinite-calculus-laws) gives $K(z)=1+z^3/3+O(z^4)$, so $\int F\,d\mu=-(h^3+t^3)U+O((h+t)^4)$ where $U_j=(\sqrt\pi/4)\sum_i a_i(5/2-m_j^0(b_j+x_i))/(b_j+x_i)^{7/2}$. Two integrations by parts give $v^{3/2}/3=(4\sqrt\pi)^{-1}\int_0^\infty(e^{-zv}-1+zv)z^{-5/2}\,dz$. The bracket is bounded above by $\min((zv)^2/2,zv)$, which justifies interchanging integrals. It follows that $\ell U=(4\sqrt\pi)^{-1}\sum_i a_i\int_0^\infty\ell R(x_i+z)z^{-5/2}\,dz>0$. The implicit function theorem uses two independent weights, three moving rates, and the endpoint weight as coordinates. The six evaluation directions give its Jacobian. The endpoint weight has leading term $(h^3+t^3)\ell U/\ell R(y)>0$, so both four-atom laws have strictly positive weights.

For $m=6$, put $M=\int w\,d\mu$. In the basis $1,R_1,\ldots,R_6$, interpolate $w$ and $(w-M)^2$, matching values and first derivatives at the three original rates and the value at $y$. Call the residuals $g_y,E_y$. Applying the same interpolation residual to $(B+w)^{-1}/Z_0(B)$ and then applying $D$ gives $DH_w(B)=-g_y B^{-2}+2(E_y+Mg_y)B^{-3}+O(B^{-4})$. Comparing coefficients with the determinant ratio gives

$$
g_y(w)=p_6(w)\frac{\sum_i P_i}{P_*\prod_j(b_j+w)},\qquad
E_y(w)=g_y(w)\,\frac{\sum_j b_j+\sum_i d_i+\sum_i d_i P_i/\sum_i P_i-2M}{2}.
$$

The final rate average uses positive permanents as weights. Since $\sum_j b_j>70$, $d_i\ge l$, and $M\le u$, the multiplier exceeds $75/2$. At finite coupling use $1,F_1,\ldots,F_6$ to interpolate $w$ and $(w-c_y)^2$ at the three moving rates $\xi_{y,i}$ and the endpoint $y$, where $c_y=\int w\,d\nu_y$. Write the residuals as $G_y=w-c_y-L_y^F F(w)$ and $E_y=(w-c_y)^2-V_y-N_y^F F(w)$, where $V_y=\operatorname{Var}(\nu_y)$. Integration against $\nu_y$ gives the two intercepts. Dividing the residuals by $(w-y)\prod_i(w-\xi_{y,i})^2$ gives seventh confluent divided differences, which are averages of seventh derivatives on convex combinations of the eight nodes, divided by $7!$. By compactness, for sufficiently small couplings the mean quotient stays positive throughout $I$ and the variance quotient is at least $20$ times as large. Thus $G_l\ge0$, $E_l\ge20G_l$, and $G_u,E_u\le0$. Each residual vanishes only at its own contacts.

For any probability law $\nu$ on $I$, let $c=\int w\,d\nu$, $r=\int F\,d\nu$, and $s=u-l=25/8$. Then $c-c_y=L_y^F r+\int G_y\,d\nu$, and
$$
\operatorname{Var}(\nu)-V_y=N_y^F r+\int E_y\,d\nu-(c-c_y)^2.
$$
Since $|c-c_l|\le s$, the square is at most $s(\int G_l\,d\nu+|L_l^F r|)$. This gives
$$
\begin{aligned}
c_l+L_l^F r&\le c\le c_u+L_u^F r,\\
V_l+N_l^F r-s|L_l^F r|&\le\operatorname{Var}(\nu)\le V_u+N_u^F r .
\end{aligned}
$$

For exactly matching readings, $r=0$ and the lower variance bound also has the margin $(20-s)\int G_l\,d\nu$. Equality at either extremum forces the support onto its four contact points. The four evaluation rows of the invertible interpolation matrix determine their masses uniquely. Adding $t^2$ to every rate gives the bare rates, so the mean interval shifts by $t^2$. If the bare means must also agree, mixing the two endpoint laws realizes every intermediate mean. The condition is precisely $c_l+t^2\le M+h^2\le c_u+t^2$.

If each of the six means differs by at most $\delta$, then $r_j=Z_{-,j}(m_{-,j}-m_{+,j})$. The bounds $b_j+w\ge1/8$ and $2t\sqrt v\le v/16+16t^2$ give $\|r\|_\infty\le16e^{16t^2}\delta$. The row $\ell^1$ norms therefore bound the outward shifts of the mean and variance intervals. The coupling neighbourhood may depend on the reference. The radial power and shape law of the physical periodic lattice require a separate geometric argument.

**Transport error relative to an endpoint law.** Put $\sigma_l=1,\sigma_u=-1$ and $g=\sigma_yG_y$. Let $A=\{y,\xi_1,\xi_2,\xi_3\}$ be the contact set, with interior masses $a_i^*=\nu_y\{\xi_i\}$. Set $Q_y=\sigma_y(c-c_y-L_y^F r)=\int g\,d\nu$ and take $|w-w'|$ as the transport cost in $W_1$. The simple zero at the endpoint and the double zeros at the interior rates imply $g\ge\kappa_y\operatorname{dist}(w,A)^2$ for some $\kappa_y>0$. Let $\Delta$ be the smallest contact spacing, and let $\theta_y$ be the minimum on $I$ of $G_y/((w-y)\prod_i(w-\xi_i)^2)$. The positive permanent formula at zero coupling permits $\theta_y\ge(2\prod_j(b_j+u))^{-1}$ in a sufficiently small coupling neighborhood. We can take $\kappa_y=\theta_y\min((\Delta/2)^5,(\Delta/2)^6/s)$: distances to all contacts except the nearest are at least $\Delta/2$, and the distance to the nearest is at most $s$. Move each mass to its nearest contact, breaking ties toward the smaller rate, to obtain a law $\nu^P$. The cost $d$ is at most $\sqrt{Q_y/\kappa_y}$. Write $\Psi(w)=(1,F(w))^{\mathsf T}$ and let $C_y$ be the matrix of its four contact columns, with left inverse $B_y=(C_y^{\mathsf T}C_y)^{-1}C_y^{\mathsf T}$. With $M_F=\sup_I\|F'(w)\|_\infty$, the $\ell^1$ difference in contact masses is at most $\|B_y\|_{\infty\to1}(\|r\|_\infty+M_F d)$. Moving the surplus to the deficits costs at most $s$ per unit mass, so

$$
W_1(\nu,\nu_y)\le d+\tfrac{s}{2}\|B_y\|_{\infty\to1}(\|r\|_\infty+M_Fd),\qquad
d\le\sqrt{Q_y/\kappa_y}.
$$

At fixed coupling the common translation to bare rates preserves this distance. If the six means have error at most $\delta$, use $16e^{16t^2}\delta$ for the residual norm and bound $Q_y$ by $|c-c_y|+16e^{16t^2}\delta\|L_y^F\|_1$.

For exact agreement of the six readings, set $\gamma_i=g''(\xi_i)/2>0$. Among feasible laws with mean gap at most $q$, the maximum transport distance (weak compactness on the interval and continuity of the constraints and $W_1$ ensure attainment) divided by $\sqrt q$ tends to $(\sum_{i=1}^3a_i^*/\gamma_i)^{1/2}$ as $q\downarrow0$. For the upper bound, assign each point to its nearest contact $p(w)$. On the region assigned to $y$, the gap function controls $|w-y|$, so the transport cost there is $O(q)$. Expand $\Psi$ through first order at $p(w)$. The integrated second-order remainder and the first-order term at $y$ are $O(q)$, and the reading difference is zero. The seven-column Hermite matrix with the four value columns $\Psi(z)$, $z\in A$, and the three derivative columns $\Psi'(\xi_i)$ is invertible. Each projected contact mass therefore differs from its endpoint-law mass by $O(q)$. In fixed small neighborhoods of the interior points use $g(w)\ge(\gamma_i-o(1))|w-\xi_i|^2$, with $o(1)$ tending to zero as the neighborhoods shrink. Outside those neighborhoods the mass and cost are $O(q)$, with a constant that may depend on the neighborhoods. Cauchy–Schwarz gives the upper bound by first sending $q$ to zero, then shrinking the neighborhoods.

To attain the coefficient, split each interior mass equally between two points at half-width $e/\gamma_i$ from its center and retain $y$. At zero half-width the three centers and four total masses, constrained to sum to one, have six free coordinates. The same Hermite matrix gives the invertible residual Jacobian because all interior masses are positive. The implicit function theorem preserves $r=0$ and positivity, with changes of order $e^2$ in centers and total masses because the two sides cancel at first order. The gap is $e^2\sum_i a_i^*/\gamma_i+O(e^3)$, and the cost of travel to the old contact set is $e\sum_i a_i^*/\gamma_i+O(e^2)$. Every transport to $\nu_y$ pays at least the cost of travel to its support. The gap along this analytic branch increases strictly for small positive $e$, so it can be set equal to $q$. This gives the sharp coefficient and shows how interior clusters can spread on the square-root scale at fixed volume readings.

For a numerical replay take reference $x=(9/4,13/4,17/4)$, $a=(7/32,9/16,7/32)$ and couplings $h=1/2000,t=1/2500$. Calculate readings and derivatives by using the series $\sum_{n\ge0}\Gamma(1+j+n/2)(2(-1)^n+2^n)\gamma^n/[3n!(b+w+\gamma^2)^{1+j+n/2}]$ for the $j$th volume moment of $f_{\gamma,w}$. Solve the six matching equations with two free weights, three interior rates and the endpoint weight, then solve the seven Hermite conditions. The resulting square-root coefficients at the lower and upper endpoints are approximately $266.43200968$ and $261.77645809$. With half-width parameter $e=10^{-14}$, the split examples give $W_1/\sqrt q$ approximately $266.43201010$ and $261.77645838$. These approximations check the scale of the local construction.

## Stability of the signed coupling at one rate {#ou-regge-single-rate-coupling-stability}

**Error in the signed coupling for one rate (hand derivation, `ARGUED`).** With one unknown rate, the shifts can be fixed in advance, and the first nonzero odd moment determines how reading errors affect the signed coupling. Let $m$ be the order of that moment for a known bounded shape law asymmetric about zero. Let $R$ collect the mean volumes at any three distinct positive shifts. When the compensated rates $\ell=\lambda-c\beta^2$ lie in a fixed compact interval in $(0,\infty)$ and both couplings are sufficiently close to zero, one has

$$
|\ell-\ell'|+|\beta^m-{\beta'}^m|\le C\|R-R'\|_\infty .
$$

To see what the three readings measure, set $t=b+\ell$ and $z=\beta/\sqrt t$. Substituting $y=tv$ in the volume integral gives the partition function $\Gamma(k)t^{-k}Q(z)$. Each coefficient of degree $n$ in $Q$ is the corresponding coefficient in $K$ times $\Gamma(k+n/2)/\Gamma(k)$. Taking the negative logarithmic derivative in the shift gives the mean $f(z)/t$, where $f(z)=k+zQ'(z)/(2Q(z))$. If $K-1$ starts at odd degree $m$, the readings are continuously differentiable in $\beta^m$. The rate and $\beta^m$ derivatives at zero are proportional to $t^{-2}$ and $t^{-1-m/2}$, respectively, so any two distinct shifts already give the stated bound.

If an even degree $j<m$ comes first, write $f(z)=k+z^j E(z^2)+z^m O(z^2)$, where $E,O$ are analytic near zero and both constant terms are nonzero. Temporarily treat $x=\beta^j$ and $u=\beta^m$ as independent. The even contribution to the mean extends to $x t^{-1-j/2}E(|x|^{2/j}/t)$, and the same construction with $u,m,O$ extends the odd contribution. Both extensions are continuously differentiable. At zero coupling the three derivative columns are proportional to $t^{-2},t^{-1-j/2},t^{-1-m/2}$. In the variable $\log t$, a nonzero column combination is an exponential sum with at most three terms. The [zero bound for exponential sums](lean:D5/S3/Analytic/ExponentialSum/DescartesRule.zero_bound) gives at most two distinct zeros. Every triple of distinct shifts therefore gives a local inverse. At zero coupling a single reading $k/t$ already separates rates, so compactness makes the inverse bound uniform on the chosen rate interval.

Taking the odd root gives the sharp error exponent $1/m$ for the signed coupling. At the same compensated rate, the couplings $+h$ and $-h$ differ by $2h$, while each reading differs by order $h^m$. How much precision does the sign test need if the negative candidate can adjust both its rate and its coupling magnitude? Suppose the even degree $j<m$ comes first. Fix an interior rate $\ell_0$ and let $D(h)$ be the minimum sup-norm distance from the readings at $(\ell_0,+h)$ to those of nearby negative candidates. Write $v_p=((b_i+\ell_0)^{-p})_{i=1}^3$, choose a nonzero normal $N$ to $v_2,v_{1+j/2}$, and let $A_m=O(0)$ be the odd coefficient above. As $h\downarrow0$,

$$
D(h)=2|A_m|\frac{|N\cdot v_{1+m/2}|}{\|N\|_1}\,h^m+o(h^m).
$$

This coefficient measures the signal that survives refitting. Before adjustment the leading difference between the branches is $2A_m h^m v_{1+m/2}$. Varying the rate and $|\beta'|^j$ can cancel any displacement of order $h^m$ in the plane spanned by $v_2,v_{1+j/2}$, since the positive value $h^j$ leaves room for adjustments in both directions. The sup-norm distance from a vector $w$ to that plane is exactly $|N\cdot w|/\|N\|_1$. If each reading has absolute error at most $\varepsilon$, then $2\varepsilon<D(h)$ guarantees separation of the prescribed positive candidate from the local negative branch. At equality the midpoint of the closest pair of reading vectors fits both signs.

For example, take $k=\ell_0=1$, assign probabilities $1/2,2/5,1/10$ to the shapes $1,-2,3$, respectively, and use shifts $3,8,15$. Then $j=4$, $m=5$, and $A_5=15\sqrt\pi/32$. The normal $N=(112,-2187,5120)$ cancels the rate and quartic terms, yielding $D(h)/h^5\to15\sqrt\pi/633088$. This is only $8/2473$ of the leading gap between $+h$ and $-h$ at the same rate. [Closest negative candidate, critical noise and direct volume integration](https://github.com/the-omega-institute/trureturing-books/issues/1785#issuecomment-7240353917)

If the shifts can be chosen anywhere in a fixed interval $[L,U]$ with $0<L<U$, three readings attain the same leading sign-separation threshold as the entire mean-volume curve on that interval (hand derivation, `ARGUED`). Fix $\ell_0$ and assume the first nonconstant term has even degree $j<m$. Put $x=(b+\ell_0)^{-1}$ and $J=[(U+\ell_0)^{-1},(L+\ell_0)^{-1}]$. The two adjustments of the negative candidate can remove any linear combination of $x^2$ and $x^{1+j/2}$ at order $h^m$, uniformly on $J$. Thus the full-curve distance at this order is at most $2|A_m|h^m$ times the best uniform approximation error for $x^{1+m/2}$ by those two powers. The best residual attains its maximum absolute value with alternating signs at three points. Otherwise a correction $x^2(a+d x^{j/2-1})$ could have the residual's sign wherever the absolute residual reaches its maximum and reduce the error. On the three alternating points a strict improvement would require the correction to change sign twice. These three shifts therefore attain the full-curve coefficient.

A triple maximizing the leading coefficient always uses $L$. If its largest $x$ fell short of $(L+\ell_0)^{-1}$, scaling all three $x$ values up by the same factor $s>1$ to reach that endpoint would increase their best approximation error by $s^{1+m/2}$. In the fifth-order example, allow shifts throughout $[3,15]$. With $y=2/\sqrt{1+b}$ the calculation reduces to approximating $y^7$ by $y^6$ and $y^4$ on $[1/2,1]$. The alternating extrema give shifts of approximately $3,\ 3.967970,\ 10.843769$. They raise the leading tolerable error per reading by a factor of $2.62959$ over the triple $3,8,15$. [Derivation, rational bounds on the extrema, and volume integral](https://github.com/the-omega-institute/trureturing-books/issues/1785#issuecomment-7243640076)

For each sufficiently small positive coupling $h$, three shifts chosen for that $h$ attain **the exact noise threshold of the full curve** (hand derivation, including uniqueness of the closest negative candidate). Let $D$ be the smallest maximum absolute residual when the negative branch adjusts $\ell$ and $w=|\beta'|^j$ in a fixed small closed rectangle. The mirror candidate has error $O(h^m)$. The readings at the two fixed endpoints have a local inverse, so the minimizer lies within $O(h^m)$ of $(\ell_0,h^j)$, in the interior. At zero coupling the two adjustment directions are $u=-kt^{-2}$ and $v=E(0)t^{-1-j/2}$. The absolute values of $u$ and $(v/u)'$ have positive lower bounds throughout the shift interval. Both columns and their shift derivatives vary continuously. Hence their ratio stays strictly monotone even after averaging the columns separately along the parameter segment between any two nearby negative candidates. Unless the optimal residual has three alternating extrema, one adjustment direction reduces the absolute residual at every point where it reaches $D$. At three alternating extrema, a competing fit of equal quality would require the difference between the fits, divided by the first averaged column, to take alternately nonnegative, nonpositive and nonnegative values, or the reverse. This function is constant or strictly monotone, so only the identical fit qualifies. The three readings have the same closest negative candidate and the same threshold $D/2$ as the full curve.

The negative branch can fit two readings exactly even if their shifts approach each other as $h$ shrinks. Replace the second reading by the divided difference of the pair. The determinant of the two adjustment directions becomes $u(b_1)u(b_2)$ times the divided difference of $v/u$. Its absolute value stays bounded away from zero as $b_2\to b_1$. The local inverse is therefore uniform in the spacing and also fits a mean and its shift derivative at one point. In the fifth-order example at $h=0.02$, solving for alternation gives shifts of approximately $3,\ 3.968136,\ 10.845132$, in agreement with direct integration of the original volume density. [Exact three-shift derivation, coalescing shifts and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/1785#issuecomment-7243893965)

For the [periodic $4^4$ lattice in Chapter 10](ch10-regge-gravity-and-spin2.md), the negative-tail estimate gives $m\le15277$. Thus the shifts $1,2,3$ suffice to distinguish the sign locally in the one-rate model. The exact exponent depends on which lattice odd moment is the first to be nonzero. [Hand derivation and integral check for a fifth-order shape law](https://github.com/the-omega-institute/trureturing-books/issues/1785#issuecomment-7240131710)

**Radial power in the one-rate design (hand derivation, `ARGUED`).** For a fixed shape law and reference rate with even leading order $j\ge4$ and odd leading order $m>j$, the leading design uses the best uniform approximation of $y^{m+2}$ by $\mathrm{span}\{y^{j+2},y^4\}$, with $y=\sqrt{(L+\ell_0)/(b+\ell_0)}$. The two powers come from refitting the coupling magnitude and the rate. The nodes are independent of radial power $k>0$, and the leading noise threshold scales with $|A_m(k)|=(m/2)|K_m|\Gamma(k+m/2)/\Gamma(k)$. For the three-point shape law above, the exact coefficient is $A_5(1920)=\sqrt\pi\,3844!/(4^{1923}1922!\,1919!)$ (`CERT`). At $j=2$ the two refit powers coincide. An effective rate absorbs the quadratic coefficient, and the next nonzero orders in the expansion determine the design.

## Three-shift sign discrimination with an unknown volume zero {#ou-regge-additive-zero-three-mean-shifts}

**Hand derivation with a rational certificate (`ARGUED / CERT`).** Set the radial power to $k=1920$. Both branches share the pre-tilt preparation. The shape takes values $T=-1,2$ with probabilities $2/3,1/3$, and each value has a single compensated rate $x_1,x_2\in[15/8,5]$, respectively. Take $\beta_\pm=\pm h$, $0<h\le10^{-3}$, and $d=(x_2-x_1)/h^2\in[0,1/2]$. The bare rates are $x_i+h^2$. Under either sign hypothesis the instrument reports $m_\pm(b)+c_\pm$, with one fixed offset across all its shifts. Put $D(b)=m_-(b)-m_+(b)$. The minimum sup-norm distance between the two sets of reports is $\inf_c\|D+c\mathbf1\|_\infty=(\max D-\min D)/2$. Any two fixed shifts with $b\ge-7/4$ admit an exact match. At the three shifts $(-7/4,0,17/16)$ the distance is strictly greater than $9700h^5$.

Set $t=b+x_1$, $s=t^{-5/2}$, $w=h\sqrt{k/t}$, $u=w^2$, and $\delta=1/2-d$. Let $Y\sim\operatorname{Gamma}(k,1)$, $R=Y/k$, and $g_n=\mathbb E R^{n/2}$. After substituting $Y=tv$, the partition functions are $\Gamma(k)t^{-k}Q(\pm w)$, where $Q(w)=\mathbb E[2e^{-w\sqrt R-w^2R}/3+e^{2w\sqrt R-(1+d)w^2R}/3]$. With $\ell_n=[w^n]\log Q(w)$, the means follow from $-\partial_b\log Z$, giving
$$
D=h^3k^{3/2}sB(u),\qquad B(u)=-\sum_{n\ge3,\ n\ {\rm odd}}n\ell_n u^{(n-3)/2}.
$$
Multiplying the series gives $B(0)=-2g_3\delta$ and
$$
P=B'(0)=5g_5(1/18+5\delta/9-\delta^2/3)-(10/9)dg_3\delta .
$$
Since $g_5=(1+3/(2k))g_3\ge g_3\ge1$ and $g_5\le g_6<2$, we have $5g_5/18\le P<5/2$.

The following rational comparisons cover the full window $0\le u\le U=192/12500$. Write $p_n(d)=[w^n]\bigl(2e^{-w-w^2}+e^{2w-(1+d)w^2}\bigr)/3$ in powers of $z=2d$ with coefficients $c_{nj}$, and let $N_n=\lfloor n/2\rfloor$. Set $A_0=A_1=0$ and, for $2\le n\le18$, set
$$
A_n=\left(\prod_{j=0}^{(n+(n\bmod2))/2-1}(1+j/k)\right)
\max_{0\le i\le N_n}\left|\sum_{j=0}^i c_{nj}\binom{i}{j}/\binom{N_n}{j}\right|.
$$
This bounds $|[w^n]Q|$, using the next even moment to bound each odd moment. On $|w|\le1$, the inequality $2\sqrt R\le1+R$ gives $|Q(w)|\le e(1-5/(2k))^{-k}<81$. The rational comparison $\sum_{n=2}^{18}A_n2^{-n}+81\,2^{-18}<1/8$ gives $|Q-1|<1/8$ on $|w|\le1/2$, hence $|\ell_n|\le2^n/7$. For the low orders use $L_0=0$ and $L_n=A_n+\sum_{j=1}^{n-1}(j/n)L_jA_{n-j}$, the coefficient recurrence of $-\log(1-\sum A_nw^n)$. For $B'+(2/7)uB''-P$, the terms of odd order $7\le n\le17$ are bounded by $n(n-3)(n+2)L_nU^{(n-5)/2}/14$. Starting at order nineteen use $2^n/7$ in place of $L_n$. Successive odd tail bounds have ratio less than $1/10$. The finite sum plus $10/9$ times the first tail bound is less than $2/25$, approximately $0.078276495$. This budget also bounds $|B'-P|$, since the extra derivative increases the absolute coefficient bounds. Thus $0<B'<3$ and $B'+(2/7)uB''\ge89/450$.

For two shifts use $F(s)=sB(kh^2s^{2/5})$. Fix $x_1=7/2$ and vary $d$ from $0$ to $1/2$. At $d=0$, we have $F'=B+(2/5)uB'\le-1+(7/5)3U<0$. At $d=1/2$, the identities $B(0)=0$ and $B'>0$ give $F'>0$. The difference of the two readings varies continuously with $d$ and changes sign. At the resulting equality of the two $D$ values, one offset difference makes both reports agree.

At the three shifts in increasing order, $s_1>s_2>s_3$. Set $\alpha=(s_2-s_3)/(s_1-s_3)$ and define the linear reading $\mathcal L y=\alpha y_1-y_2+(1-\alpha)y_3$. It removes $\mathbf1$ and $(s_i)$ and has sup-norm operator norm exactly $2$. Put $p=7/5$ and $J(x_1)=\mathcal L(s_i^p)>0$. Differentiation gives
$$
F''(s)=kh^2 p(p-1)s^{p-2}[B'(u)+(2/7)uB''(u)] .
$$
Thus $F-(89/450)kh^2s^p$ is convex, so the chord gap gives $\mathcal LD\ge(89/450)k^{5/2}h^5J(x_1)$.

The chord gap is smallest at $x_1=5$. Write $J$ as $(s_1-s_2)(s_2-s_3)$ times the second divided difference of $s^p$. That divided difference is the integral of $p(p-1)(\sum_i\omega_i s_i)^{p-2}$ over the standard two-dimensional simplex. As $x_1$ increases, each $s_i'=-(5/2)s_i^p$, so the logarithmic derivative of the integrand is at most $(3/2)s_1^{p-1}$. The logarithmic derivative of $s_1-s_2$ is at most $-(5/2)s_1^{p-1}$ because $(s_1^p-s_2^p)/(s_1-s_2)\ge s_1^{p-1}$. The other spacing also decreases. At $x_1=5$, enclosing the three square roots $\sqrt{b_i+5}$ and $\sqrt k$ in rational intervals of width $10^{-15}$ gives $(89/900)k^{5/2}J(5)>9700$. With absolute error below $4850h^5$ per reading, a single observation cannot fit both signs.

For this layout the worst-case separation divided by $h^5$ tends to $P_0J(5)/2\approx13681.417836$ as $h\downarrow0$, with $P_0=(5/18)\Gamma(k+5/2)/\Gamma(k)$. The coefficient bounds give $B'+(2/7)uB''\ge5g_5/18-O(h^2)$, yielding the lower limit. Take $x_1=5-h^2/2$ and $d=1/2-\theta h^2$, where $\theta=P_0(s_1^p-s_3^p)/(2[\Gamma(k+3/2)/\Gamma(k)]\bigl(s_1-s_3\bigr))>0$ and the $s_i$ on the right are evaluated at $x_1=5$. The limiting outer values of $D_i/h^5$ then coincide and differ from the middle value by $P_0J(5)$. This attains the lower limit. Both signs share one preparation. Radial homogeneity supplies $k=1920$, while the two shape probabilities and the conditional rates enter as model inputs.

## Two fixed volume means near the rate threshold {#ou-regge-two-fixed-means}

**Hand derivation (**`ARGUED`**).** Use the preparation with one rate per shape from [Section 10.2.2](ch10-regge-gravity-and-spin2.md#sec-ch10-conformal-shear). Set $k=1$ and assign masses $2/3,1/3$ to $(T,x)=(-1,x_1),(2,x_2)$, respectively. The branches share this pre-tilt joint law. Their couplings are $\pm h$ and the bare rates are $x_i+h^2$, with $x_i\in[15/8,5]$ and $0<h\le10^{-3}$. Set $d=(x_2-x_1)/h^2\in[0,1/2]$, $\delta=1/2-d$, $t=b+x_1$, and $z=h/\sqrt t$. The change of variable $y=tv$ in the partition integral gives $t Z_\pm(b)=Q(\pm z)$, where

$$
Q(z)=\int_0^\infty e^{-y}\left[\frac23e^{-z^2y-z\sqrt y}+
\frac13e^{-(1+d)z^2y+2z\sqrt y}\right]\,dy.
$$

Put $\mathcal L(z)=\log Q(z)-\log Q(-z)$ and $D(b)=m_-(b)-m_+(b)=-z\mathcal L'(z)/(2t)$. On $|z|=1/4$, the absolute coefficient sum is bounded by $\int_0^\infty e^{-(1-3/32)y+\sqrt y/2}\,dy$. The inequalities $\sqrt y/2\le(y+1)/4$ and $e^{1/4}<4/3$ put the bound below $128/63$. The constant and linear terms of the majorant on this circle are $1,\Gamma(3/2)/2$, while $Q(0)=1,Q'(0)=0$. Hence $|Q-1|<128/63-1-5/12<2/3$. The same exponential domination extends to a slightly larger disk, so termwise integration is valid. With the analytic logarithm based at zero, $|\mathcal L|<4$.

Write $a_n=[z^n]Q$. Expand $(2/3)e^{-z^2-z}+(1/3)e^{-(1+d)z^2+2z}$, then multiply each coefficient by $\Gamma(1+n/2)$. Before multiplication, the coefficients of degrees $2,3,4,5,7$ are $-d/3,(1-2d)/3,-1/4-d/3+d^2/6,-1/4+2d/9+d^2/3,11/120+d/45-d^2/9-d^3/9$, respectively. Let $E,O$ be the even and odd parts of $Q$. Since $O$ starts at degree three, $\mathcal L=2\operatorname{arctanh}(O/E)$ agrees with $2O/E$ through degree seven. The cubic and quintic terms enter $B(t)=t^{5/2}D(b)/h^3$ with coefficients $-3a_3$ and $-5(a_5-a_2a_3)$. Thus

$$
B(t)=-2\Gamma(5/2)\delta+P(\delta)h^2/t+R,\qquad
P(\delta)=\frac{10\Gamma(5/2)}{3}\left(\frac5{24}+\frac{23\delta}{12}-\frac{11\delta^2}{12}\right).
$$

Here $P(0)=25\sqrt\pi/48\le P(\delta)<6$. The degree-seven contribution has coefficient $-7(a_7-a_2a_5+(a_2^2-a_4)a_3)$ with modulus below $20$, by the polynomials above and $5/3<\sqrt\pi<2$. For higher degrees use $|[z^n]\mathcal L|\le4\cdot4^n$ and $\sum_{j\ge0}(9+2j)r^j<10$ at $r=16h^2/t$. This gives $|R|\le20h^4/t^2+20\cdot4^9h^6/t^3<7h^2/1000$ for $t\ge1/8$.

Take $t_j=b_j+x_1$ with $b_1=-7/4,b_2=17/16$. The difference $B(t_1)-B(t_2)$ cancels the common cubic term. Since $t_1^{-1}-t_2^{-1}\ge180/1261$ and $P(0)>125/144$, this weighted difference exceeds $h^2/10$. The linear readout $(D_1,D_2)\mapsto t_1^{5/2}D_1-t_2^{5/2}D_2$ has maximum-norm gain $t_1^{5/2}+t_2^{5/2}<114$, so $\max_j|D_j|>h^5/1200$. At $\delta=1/2$, $B(t_j)<0$. At $\delta=0$, $P(0)/t_j>7/1000$, so $B(t_j)>0$. If $x_1\le5-h^2/2$, both endpoints are admissible, and continuity gives an exact match at each individual probe.

Let $A=2\Gamma(5/2)$. At fixed $x_1<5$, $\delta=0$ gives a competing gap of order $h^5$. Every path that attains this order has $\delta=O(h^2)$. With $\delta=\theta h^2$, the leading term of each raw difference divided by $h^5$ is $t_j^{-5/2}(P(0)/t_j-A\theta)$. The choice $\theta=(P(0)/A)(t_1^{-7/2}+t_2^{-7/2})/(t_1^{-5/2}+t_2^{-5/2})$ makes the two terms equal in magnitude and opposite in sign. It attains the leading minimum in maximum norm from the weighted difference,

$$
C(x_1)=\frac{25\sqrt\pi}{48}\frac{t_1^{-1}-t_2^{-1}}{t_1^{5/2}+t_2^{5/2}}.
$$

The remainder is uniform over the rate box, and $C(x_1)$ strictly decreases with $x_1$. Taking $x_1=5-h^2/2$ along the same balanced path gives the sharp limit $C(5)\approx0.00120300393$ for the full box. `NUM` At $x_1=7/2$, $h=10^{-3}$, and $\theta=0.188199149290488$, direct integration gives $(D_1,D_2)/h^5\approx(0.00670251050,-0.00670266600)$. `ARGUED` With absolute error at most $\epsilon$ per coordinate in each branch, $2\epsilon<h^5/1200$ rules out a common report. This bound uses the specified shape law and a shared preparation. [Direct-integration replay](https://github.com/the-omega-institute/trureturing-books/issues/2020#issuecomment-7374781772)

## Seven volume readings with a common rate marginal {#sec-ou-appa-regge-seven-reading-bound}

Take radial power $k=1$. The volume is $v=V$, and the shape $T=S_R/\sqrt V$ takes values $-1,2$ with marginal probabilities $2/3,1/3$ before tilting. Both branches have couplings $\beta_\pm=\pm h$ and share the marginal law of $U$, supported on at most three slots in $0\le U\le D<\infty$. The conditional shape probabilities may vary with the branch and with $h$. The compensated rate is $7/2+h^2U$, and the bare rate is $7/2+h^2(1+U)$. Write $t=b+7/2>0$, $s=t^{-1/2}$, $z=h\sqrt v$, and $w=z^2$. Then

$$
H_\pm(z)=\mathbb E_\pm e^{\pm Tz-(1+U)z^2},\qquad
Z_\pm(b)=\int_0^\infty e^{-tv}H_\pm(h\sqrt v)\,dv,\qquad
m_\pm=-\partial_b\log Z_\pm .
$$

Take seven ordered nodes $s_1\le\cdots\le s_7$ in a fixed interval $0<a\le s\le A<\infty$. Record the Newton divided differences $[s_1,\ldots,s_{r+1}]G_\pm$ for $r=0,\ldots,6$, where $G_\pm(s)=t m_\pm(b)$. Use the confluent values at repeated nodes. If all nodes coincide, the seven readings are $G_\pm^{(r)}(s_1)/r!$. They can also be computed by an invertible triangular transformation of the mean and its first six shift derivatives at one shift.

**A uniform eleventh-order bound (hand derivation, `ARGUED`).** Write $A_\pm(w),B_\pm(w)$ for the conditional Laplace transforms of $U$ given $T=-1,2$. A bar denotes the branch average, and $a_0=(A_+-A_-)/2$. The common rate marginal gives $(B_+-B_-)/2=-2a_0$. Expanding the two shape terms yields

$$
H_+(z)-H_-(z)=\frac43 e^{-w}\left[\sinh z\bigl(\cosh z\,\bar B-\bar A\bigr)+(\cosh z-\cosh 2z)a_0\right].
$$

Let $W$ be the sum of independent exponential variables with means $4/[\pi^2(2i-1)^2]$ for $i\ge1$. The means are summable, and for small enough $\sigma>0$ the product of their positive exponential moments is bounded by $\exp(2\sigma\sum_i4/[\pi^2(2i-1)^2])$. The hyperbolic cosine product gives $\mathbb E e^{-wW}=1/\cosh\sqrt w$, analytic near zero. Let $U_A,U_B$ have the averaged conditional laws and take $W$ independent of $U_A$. Then $\cosh z\,\bar B-\bar A=\cosh z\sum_{j\ge1}(-1)^{j+1}\Delta_j w^j/j!$, with $\Delta_j=\mathbb E(U_A+W)^j-\mathbb E U_B^j$. [Hyperbolic cosine product](https://dlmf.nist.gov/4.36.E2)

Pad the common support to $u_1\le u_2\le u_3$ and set $P(u)=(u-u_1)(u-u_2)^2(u-u_3)^2=\sum_{j=0}^5p_j u^j$. Then $P(U_B)=0$. Given $U_A=u$, one has $P(u+W)\ge W q(W)^2$ for a monic quadratic $q$. Invert $\cosh\sqrt w$ by the Cauchy product of Omega Mathematics, Section 8.1. The moments through order five are $\mu_j=(1,1/2,5/12,61/120,277/336,50521/30240)_j$. The monic quadratic orthogonal to $1,W$ under weight $W$ is $q_*(W)=W^2-505W/203+4289/4060$. Thus $\sum_{j=1}^5p_j\Delta_j\ge\mathbb E[Wq_*(W)^2]=601649/3836700$. Bounding the sum of absolute nonconstant coefficients gives

$$
\max_{1\le j\le5}|\Delta_j|\ge d,\qquad d=\frac{601649}{3836700\bigl((1+D)^5-D^5\bigr)} .
$$

Write $a_0(w)=\alpha_1 w+\alpha_2 w^2+O(w^3)$. For $f(u)=e^{-uw}$, Newton interpolation gives $a_0=\alpha_1 f_1+\alpha_2 f_2$, where $f_1=-[u_1,u_2]f+(u_1+u_2)[u_1,u_2,u_3]f$ and $f_2=2[u_1,u_2,u_3]f$. The signed half-difference of the conditional laws has mass zero and first two moments $-\alpha_1,2\alpha_2$. The formulas extend continuously through coalescence. Averaging derivatives over convex combinations of the nodes gives $|f_1|\le |w|(1+D|w|)e^{D|w|}$ and $|f_2|\le |w|^2e^{D|w|}$.

Changing variables to $y=tv$ gives $Q_\pm(\eta)=t Z_\pm(b)=\int_0^\infty e^{-y}H_\pm(\eta\sqrt y)\,dy$, with $\eta=hs$. On the complex disk $|\eta|\le R=\min(1/8,1/(2\sqrt{1+D}))$, the integrand is bounded by $e^{-5y/8+1/8}$ using $\sqrt y\le(y+1)/2$. Thus $|Q_\pm|<2$, and the linear term vanishes. For $|\eta|\le\rho=R/3$, the Cauchy bound gives $|Q_\pm-1|\le1/3$. Set $C_0=\int_0^1[(1-\tau)Q_-+\tau Q_+]^{-1}\,d\tau$. Then $\log Q_+-\log Q_-=C_0(Q_+-Q_-)$, with $|C_0|\le3/2$ and $C_0=1+O(\eta^2)$. Coefficientwise integration multiplies the coefficient of $z^n$ by $\Gamma(1+n/2)$. Applying $(\eta/2)\partial_\eta$ gives $G_+-G_-$. The jet operations are formal, and the exponential bound justifies integration and differentiation. [Jet calculus of Omega Mathematics, Section 8.1](https://github.com/the-omega-institute/trureturing-books/blob/fee8e95ed091e9826ecc9bc1bb06603405b01551/books/omega-math/en/ch08-dfinite-jets-and-cayley-unification.md#thm-ch08-dfinite-calculus-laws)

Use $N=(3,4,5,6,7,9,11)$. The kernel difference has five odd columns (multipliers $\Delta_j$), two even columns (multipliers $\alpha_i$), and a remainder column starting at order thirteen. The odd columns are $(4/3)e^{-w}\sinh z\cosh z\,(-1)^{j+1}w^j/j!$, and the even ones are $(4/3)e^{-w}(\cosh z-\cosh 2z)f_i$. Their first powers are $n\in N$, with coefficients $\ell_{2j+1}=4(-1)^{j+1}/(3j!)$ and $\ell_{2i+2}=-2$. The next possible power in each column is at least $n+2$, also after integration and multiplication by $C_0$. Each integrated column multiplied by $C_0$ has modulus at most one. With $I_j=j!(8/5)^{j+1}$, the respective bounds are $2(8/7)I_j/(64^j j!)$ for the odd columns and $4(8/7)(I_1+I_2/4)/64$ and $4(8/7)I_2/64^2$ for the even columns. These use $R^2\le1/64$, $DR^2\le1/4$, and $e^{1/8}\le8/7$. Subtract the five columns from the odd part of the kernel difference. The integrated remainder column multiplied by $C_0$ has modulus at most $B_* = 6+\sum_{j=1}^5(D^j+\sum_{i=0}^j\binom ji D^{j-i}\mu_i)$.

With $q_n=(n/2)\ell_n\Gamma(1+n/2)$, the leading sampling matrix is $K_{rn}=q_n[s_1,\ldots,s_{r+1}]s^n$. For distinct nodes, passing from values to Newton differences divides the determinant by the ordinary Vandermonde. Factor $s_i^3$ from each value row, leaving the powers $0,1,2,3,4,6,8$. Reduce the last power modulo $\prod_i(x-s_i)$. The coefficient of $x^5$ in the remainder of $x^8$ is $-e_1 e_2+e_3$, where $e_j$ are the elementary symmetric polynomials of the nodes. Hence $e_1e_2-e_3$ is the determinant of the last two columns in degrees five and six. Continuity gives the same formula at repeated nodes, so

$$
\left|\det K\right|=\left(\prod_{n\in N}|q_n|\right)\left(\prod_{i=1}^7s_i^3\right)(e_1e_2-e_3)
\ge112a^{24}\prod_{n\in N}|q_n| .
$$

Here $e_1e_2-e_3=\sum_{i\ne j}s_i^2s_j+2e_3$ has $42+70$ positive monomials counted with multiplicity. Set $C_K=\max_{n\in N,\ 0\le r\le\min(n,6)}|q_n|\binom nr A^{n-r}$. The derivative average gives $|K_{rn}|\le C_K$. Thus $J=7\cdot6!C_K^6/(112a^{24}\prod_n|q_n|)$ bounds $\|K^{-1}\|_\infty$.

Put $S=\max(1,A)$. Suppose $F$ has modulus at most $B$ on $|\eta|\le\rho$ and begins at order $m$. Assume $2hS/\rho\le1/2$. Substitute $\eta=hs$ into $(\eta/2)F'(\eta)$ and take a Newton divided difference. The bounds $\binom kr A^{k-r}\le 2^kS^k$ and $\sum_{j\ge0}(m+j)x^j\le2m+2$ for $0\le x\le1/2$ give $B(m+1)(2hS/\rho)^m$. Subtract each column's leading term. Define $E=\sum_{n\in N}(n+3)(2S/\rho)^{n+2}$ and $M=14 B_*(2S/\rho)^{13}$. The reading difference is $(K+\mathcal E)\xi+\mathcal R$, where $\xi=(h^3\Delta_1,h^4\alpha_1,h^5\Delta_2,h^6\alpha_2,h^7\Delta_3,h^9\Delta_4,h^{11}\Delta_5)$, $\|\mathcal E\|_\infty\le Eh^2$, and $\|\mathcal R\|_\infty\le Mh^{13}$. If

$$
0<h\le h_0=\min\left(10^{-3},\frac{\rho}{4S},(2JE)^{-1/2},\sqrt{\frac{d}{4JM}},\sqrt{\frac{3}{2D}}\right),
$$

omitting the last term for $D=0$, the rates lie in $[15/8,5]$ and $\|\xi\|_\infty\ge d h^{11}$. The matrix perturbation costs at most half the inverse-matrix bound. The remainder then costs at most $d h^{11}/(4J)$. The largest absolute difference among the seven readings is at least $c h^{11}$ for $c=d/(4J)$. For example, take $D=4$ and $[a,A]=[1/8,1/2]$. Using $1<\sqrt\pi<2$ to enclose the coefficients gives $h_0=10^{-32}$ and $c=7\cdot 10^{-38}$. The noise budget applies to the divided differences themselves. At distinct shifts, the point values determine the differences through an invertible transformation, which amplifies independent point errors as the nodes approach one another.

**Sharp order and number of readings.** For $D\ge4$, take $U=(0,2,4)$ and start both branches with the same joint law. The conditional masses for $T=-1,2$ are $(1298147,3175826,303947)/4777920$ and $(701207,3175226,901487)/4777920$. Expand each slot with $c_{-1}=0,c_0=1$ and $(n+1)c_{n+1}=Tc_n-2(1+U)c_{n-1}$. The kernel difference vanishes through order ten, and its order-eleven coefficient is $526730341/9030268800$. This gives an $O(h^{11})$ example for every fixed seven-reading design. The Jacobian of the four lower odd kernel coefficients (orders three, five, seven, and nine) with respect to the first two masses in each averaged conditional law has determinant $-20224/1215$. The Jacobian for $\alpha_1,\alpha_2$ with respect to the first two half-difference masses in the first conditional law has determinant $-8$. The second conditional half-difference is $-2$ times the first, preserving the shared rate marginal.

Scale each of the six independent coefficients as $h^{11-n}$ times a free variable, where $n$ is the starting power. At any fixed six nodes, divide the six reading differences by $h^{11}$. At $h=0$ they extend analytically to an affine map. The linear part has columns given by the six divided differences of $s^n$, for $n=3,4,5,6,7,9$, times nonzero factors. Factoring a cube at each node leaves the powers $0,1,2,3,4,6$. The remainder of $x^6$ modulo the six-node polynomial has fifth-degree coefficient $\sum_{i=1}^6 s_i$. The divided-difference matrix is therefore invertible, including at repeated nodes. The implicit function theorem gives exact agreement in six readings, and the conditional masses tend to the strictly positive starting values as $h\to0$. Seven readings give the uniform bound for sufficiently small couplings. Six readings admit exact agreement within the same class. The calculation assumes the fixed shape marginal, equal coupling magnitudes with opposite signs, and rate gaps bounded on the $h^2$ scale.

**A uniform scale for a common radial power (hand derivation, `ARGUED`).** Use the radial measure $v^{k-1}\,dv$ in the partition integral, with the same real $k\ge1$ on both branches. Put $Y=tv/k$, $H=\sqrt{k}h$, and $\eta=Hs$. The change of variables gives a Gamma reference variable $Y$ with shape and rate both equal to $k$, and

$$
Z_\pm(b)=\Gamma(k)t^{-k}Q_\pm(\eta),\qquad Q_\pm(\eta)=\mathbb E H_\pm(\eta\sqrt Y),\qquad
G_\pm(s)=k+\frac{\eta}{2}\partial_\eta\log Q_\pm(\eta).
$$

Integration multiplies the coefficient of order $n$ by $\sigma_n(k)=\mathbb E Y^{n/2}$. For $3\le n\le11$, the mean $\mathbb E Y=1$, Jensen's inequality, and $Y^{n/2}\le1+Y^6$ give $1\le\sigma_n\le721$. Comparing the logarithmic series gives $\mathbb E e^{qY}=(1-q/k)^{-k}\le(1-q)^{-1}$ for $0\le q<1$. Thus, on the same disk of radius $R$, the modulus of the integrand in the expectation is bounded by $e^{3Y/8+1/8}$. In particular, $|Q_\pm|<2$ and the bound on $C_0$ still holds on the smaller disk of radius $\rho=R/3$. For the polynomial factors use $\mathbb E[Y^j e^{3Y/8+1/8}]\le(16/7)j!8^j$, which follows from $Y^j\le j!8^j e^{Y/8}$. After multiplication by $C_0$, the modulus of each integrated odd column is at most $(32/7)(8R^2)^j$. The two even columns are bounded by $(64/7)(8R^2+128DR^4)$ and $(64/7)128R^4$, respectively. One can thus bound every column by $6$ and the remainder column starting at order thirteen by $6(1+\sum_{j=1}^5[D^j+\sum_{i=0}^j\binom ji D^{j-i}\mu_i])$.

Factor the leading matrix as $K=K_0\,\operatorname{diag}(\sigma_n)$, where $K_0$ uses $(n/2)\ell_n$ in place of $q_n$. Apply the same cofactor estimate to $K_0$ and denote its inverse bound by $J_0$. Since $\sigma_n\ge1$, $\|K^{-1}\|_\infty\le J_0$. Set $L=2S/\rho$, $E=6\sum_{n\in N}(n+3)L^{n+2}$, and $M=84L^{13}(1+\sum_{j=1}^5[D^j+\sum_{i=0}^j\binom jiD^{j-i}\mu_i])$. Using $H,E,M,J_0$ in the matrix perturbation and remainder estimates above gives common constants $H_0$ and $c=d/(4J_0)$ for every $k\ge1$. For $D=4$ and $[a,A]=[1/8,1/2]$, one can take $H_0=10^{-32}$ and $c=6\cdot10^{-37}$. For linear inversion with the matrix and remainder fixed, the gain from divided-difference errors to the seven scaled coefficients is at most $2J_0$. Recovering the coefficient of order $n$ introduces a further factor $H^{-n}$.

For the positive-mass example, the leading term is $(11/2)\sigma_{11}(k)(526730341/9030268800)H^{11}s^{11}$. For the six-reading construction, scale the coordinates by $H^{11-n}$. The six columns acquire only the diagonal factors $\sigma_n(k)$, so the inverse of the limiting affine map and its zero are uniformly bounded over the layouts. On a fixed closed box around this zero in the scaled coordinates, the normalized reading map and its first derivative differ from the limiting affine map by $O(H^2)$. The mass shifts are of order $H^2$ or higher, the higher terms are bounded on a common analytic disk, and derivative averages control confluent differences. After preconditioning by the limiting inverse, sufficiently small $H$ makes both the residual at the center and the Lipschitz constant of the remaining term less than $1/2$. The unit box then gives exact agreement and strictly positive masses. The cutoff can be chosen uniformly in $k$ and the layout. At $k=1920$, this covers the two-point shape model. The shape law and its rate correlations on the physical $4^4$ periodic lattice, the full fixed-$h$ window up to $10^{-3}$, and comparisons with unequal magnitudes or different rate marginals require separate evidence.

**Sharper seven-reading constants (hand derivation, `ARGUED`).** In the model above, specialize the radial power to $k=1$ and use the common rate marginal supported on at most three slots. Take the seven prefix divided differences of the normalized readings $G_\pm = t\,m_\pm$ in $s=t^{-1/2}$. With $D=4$ and $[a,A]=[1/8,1/2]$, the largest absolute difference between branches among these seven readings is at least $9\cdot10^{-17}h^{11}$ for $0<h\le9\cdot10^{-13}$, including confluent nodes (`CERT`). Polynomial division by the node polynomial bounds the inverse sampling matrix uniformly, and estimates on the full analytic disk bound the higher Taylor terms.

## Narrowest band for six matching readings with separate rate marginals {#sec-ou-appa-regge-narrowest-band}

**Hand derivation (ARGUED).** Take radial power $k=1$, volume $v=V$, shape $T=S_R/\sqrt v$, the marginal $\Pr(T=-1)=2/3$, $\Pr(T=2)=1/3$, and equal-magnitude opposite couplings $\beta_\pm=\pm h$. Each branch chooses up to three slots in $[0,D]$ for $U$, with compensated rates $7/2+h^2U$. Both conditional shape laws in a branch use its slots. Fix six distinct shifts $b_j>-7/2$ and require $m_+(b_j)=m_-(b_j)$ at all six. Write $D_{\min}(h)$ for the smallest feasible $D$. Set $t=b+7/2$, $s=t^{-1/2}$, $z=h\sqrt v$, and $w=z^2$. The kernel is $H_\pm(z)=\mathbb E_\pm e^{\pm Tz-(1+U)z^2}$, the partition function is $Z_\pm(b)=\int_0^\infty e^{-tv}H_\pm(h\sqrt v)\,dv$, and the reading is $m_\pm=-\partial_b\log Z_\pm$.

**Six equations.** Write $A_\pm(w)=\mathbb E_\pm(e^{-wU}\mid T=-1)$ and $B_\pm(w)=\mathbb E_\pm(e^{-wU}\mid T=2)$. A bar denotes the branch average, and $a,d$ are the half-differences of $A,B$. Subtracting the two expressions for $H_\pm$ gives

$$
H_+-H_-=\tfrac43 e^{-w}\sinh z(\cosh z\,\bar B-\bar A)+\tfrac23 e^{-w}(2\cosh z\,a+\cosh(2z)d).
$$

Substitute $y=tv$ to obtain $Z_\pm=t^{-1}Q_\pm(hs)$. Coefficient $n$ in $H_\pm$ is multiplied by $\Gamma(1+n/2)$ to obtain $Q_\pm$. For bounded rates and a small complex disk, a common majorant $C_0 e^{-y/2+C_1\sqrt y}$ justifies termwise integration. $Q_\pm(0)=1$ and the linear term vanishes. Set $c_n=(n/2)[z^n]\log(Q_+/Q_-)$, $V_n=(s_j^{n+2})_j$, and $M=(V_2,\ldots,V_7)$. Apply $M^{-1}$ to the six differences and divide row $n$ by $h^n$ to obtain

$$
G_n=c_n+\sum_{\ell\ge8}h^{\ell-n}(M^{-1}V_\ell)_nc_\ell=0,\qquad 2\le n\le7.
$$

Factoring $s_j^4$ from each row leaves a Vandermonde matrix. Each $G_n$ is analytic at $h=0$. The change from kernel difference coefficients to $c_n$ is invertible and triangular, with lower terms entering from at least two degrees below.

**Critical conditional laws.** Let $W$ be a sum of independent exponential variables of means $4/(\pi^2(2j-1)^2)$. Its Laplace transform is $1/\cosh\sqrt w$ by the [hyperbolic cosine product](https://dlmf.nist.gov/4.36.E2). Coefficient multiplication gives moments zero through four as $1,1/2,5/12,61/120,277/336$. Let $U_A,U_B$ have the averaged conditional laws, with $W$ independent. At zero coupling the odd rows $G_3,G_5,G_7$ require matching the first three moments of $U_A+W$ and $U_B$. Let $r<R$ be the roots of $u^2-9u/5+29/60$ and set $C=5/12-r+r^2$. For $p(u)=(u-r)^2(u-R)$,

$$
\mathbb E p(W+u)=u\,B(u),\qquad B(u)=u^2-(3/10+r)u+4r/5-1/15.
$$

Completing the square gives $B(u)>0$. For $D\le R$ we have $p(U_B)\le0$, so $U_A=0$ and $U_B$ uses only $r,R$. The even row $G_2$ gives the same first moment in the high-shape law of each branch. Each puts mass $\omega=(1/2-r)/(R-r)$ at $R$. The fourth-moment deficit is $\mathbb E[(W-r)^2(W-R)^2]=349/3150$, denoted by $M_4$. Also $\omega(R-r)^2=C$.

**Analytic branches.** In each branch use the lowest slot, the low-shape masses at the middle and top slots, and the high-shape mass at the lowest slot as the nonnegative free parameters $\mathbf x$. The six remaining unknowns are the middle and top slots and the high-shape middle mass in each branch. At zero coupling the odd and even rows determine the average and half-difference of the first three high-shape moments successively, with nonzero diagonal entries. The first-three-moment Jacobian in each branch is invertible. A cubic polynomial annihilating its three columns has zero derivatives and the same value at $r,R$. Subtracting that value gives two double roots. The implicit function theorem gives analytic top slots $D_\pm(h,\mathbf x)$.

Along $\mathbf x=0$, the unknowns are within $O(h^2)$ of their critical values because $c_8=0$ at the critical point. For the odd rows, the diagonal coefficient on moment deficit $i$ is $(-1)^{i+1}L_i$, where $L_i=2(2i+1)\Gamma(i+3/2)/(3i!)$. Let $e_i$ be the elementary symmetric functions of the six $s_j$. The fifth- and fourth-degree terms of the remainder of $s^7$ modulo the node polynomial have coefficients $H_2=e_1^2-e_2$ and $J_6=e_3-e_1e_2$. Reversing the sign of $h$ exchanges the branches, so the even coefficient $c_8=O(h^3)$, while $c_9=-L_4M_4+O(h^2)$. Thus $G_7,G_6$ give $c_7=L_4M_4H_2 h^2+O(h^4)$ and $c_6=L_4M_4J_6 h^3+O(h^4)$. The lower odd terms from $G_3,G_5$ are $O(h^4)$, and the lower even terms from $G_2,G_4$ are $O(h^5)$. At the critical law the derivative of the high-shape expectation of $p$ with respect to the top slot is $C$. The coefficient of its third half-difference moment in $c_6$ is $-2$. Consequently

$$
D_\pm(h,0)=R-\kappa h^2\pm d_0 h^3+O(h^4),\qquad
\kappa=\frac{81M_4H_2}{56C},\quad d_0=-\frac{M_4 L_4 J_6}{2C}>0.
$$

**Strict minimization.** Write $A=(D_++D_-)/2,\ J=(D_+-D_-)/2$. At $(0,0)$, the first three even equations give $d_1=-2a_1,\ d_2=-2a_2-6a_1,\ d_3=-2a_3-9a_2-57a_1/2$, where $a_i,d_i$ are the two conditional half-difference moment variations. Substituting them into $p$ and writing $S=r+R,\ P=rR$ gives

$$
F(u)=2u^2+(9-2(S+r))u+57/2-6(S+r)+2(P+rS).
$$

For branch $\sigma=\pm1$, increasing low-shape mass at $r,R$ gives $(C A_i,C J_i)=(gB(u),-\sigma gF(u))/2$, where $g=u$. Moving the lowest slot uses $u=0,g=1$. Increasing the high-shape mass at the lowest slot gives $(C A_i,C J_i)=r^2R(1,\sigma)/2$. The same formulas follow from the Jacobian of the six kernel coefficients.

Let $x_*$ be the positive branch's low-shape mass at the middle slot, and set $\eta=B(r)/F(r)$. Using $0.32845239<r<0.32845240$ gives $0<\eta<1$ and $C(A_i+\eta J_i)>1/100$ for the other seven coordinates. The intervals for $B(0),B(r),B(R)$ are $(.195,.197),(.097,.099),(1.430,1.450)$. Those for $F$ are $(17.870,17.890),(19.640,19.670),(29.170,29.210)$. The opposite branch's middle-slot direction has margin $rB(r)$, and the high-shape directions have margin at least $r^2R(1-\eta)/2$.

Since $J_*(0,0)<0$, solving $J=0$ along the $x_*$ axis gives the unique positive mass $x_*(h)=2Cd_0 h^3/(rF(r))+O(h^4)$. Denote the solution by $\mathbf x_e$. For any nearby nonnegative $\mathbf x$, move along the axis from $\mathbf x_e$ to the $x_*$ coordinate of $\mathbf x$. Take the secant ratio $\lambda=-\Delta A/\Delta J$ on this segment, using the derivative ratio for a segment of zero length. It stays close to $\eta$, so $0<\lambda<1$. Then add the remaining coordinates along a line segment. All those derivatives $\partial_i(A+\lambda J)$ have a common positive lower bound $c$ in a small box. It follows that

$$
A(\mathbf x)+|J(\mathbf x)|-A(\mathbf x_e)\ge c\sum_{i\ne *} x_i+(1-\lambda)|J(\mathbf x)|.
$$

Attaining the minimum forces the other coordinates to vanish and recovers the unique point on the axis with equal top slots. For sufficiently small positive $h$, the common top slot along $\mathbf x_e$ lies below $R$. In the compact domain of slots and weights, every limit of minimizers satisfies the critical moment conditions and has positive joint mass at all three slots. Every global minimizer therefore eventually lies in the box. The minimizing joint laws are unique with the slots in increasing order, and the minimum band is

$$
D_{\min}(h)=R-\kappa h^2+\chi h^3+O(h^4),\qquad \chi=d_0 B(r)/F(r).
$$

The original six shifts give $\kappa=2.32014014849\ldots$ and $\chi=0.05780019593\ldots$. The physical band of compensated rates has width $h^2D_{\min}(h)$. The result holds for fixed shifts and sufficiently small positive $h$. Deriving the shape law of the periodic lattice remains a separate problem.

<a id="sec-ou-appa-regge-five-reading-bound"></a>

**Sharp separation with three common slots (hand derivation, `ARGUED`).** Use the two-point marginal of Section 10.2.2 and fix $k>0,\ L\ge2$. Both signs share the joint law of $Y,T$ with at most three slots in $[-L,L]$ for $Y$ and bare rate $7/2+(1-Y)h^2$. For $b\ge-7/4,\ 0<h\le10^{-3},\ Lh^2\le3/2$, the total real rate in the integral is at least $1/4$. The asymptotics and exact separation below also require sufficiently small $h$ for fixed $k,L$, uniformly in the layout.

Put $w=(b+7/2)^{-1}$ and $H(z)=\mathbb E e^{Tz+(Y-1)z^2}$. The partitions are $\Gamma(k)w^k Q(\pm h\sqrt w)$, where $Q(z)=\mathbb EH(z\sqrt G)$ and $G$ is an independent unit-rate Gamma($k$) variable. On a small complex disk the integral is dominated by a constant times $y^{k-1}e^{-y/2+2\rho\sqrt y}$, so the $n$-th coefficient gains the factor $\Gamma(k+n/2)/\Gamma(k)$, and $Q(0)=1$. The negative shift derivatives of the logarithms and $\mathbb ET=0$ give $F_h=w^{-5/2}(m_+-m_-)=\sum_{i=1}^5 h^{2i+1} c_i w^{i-1}+O_{k,L}(h^{13})$, uniformly on $|w|\le1$.

Let $s=\max Y$, $U_A=s-Y\mid T=-1$, and $U_B=s-Y\mid T=2$. Use the same random variable $W$ and its Laplace transform $\mathbb E e^{-uW}=\operatorname{sech}\sqrt u$. Subtraction gives
$$
H(z)-H(-z)=\tfrac43e^{(s-1)z^2}\sinh z\cosh z
  \bigl(\mathbb E e^{-z^2U_B}-\mathbb E e^{-z^2(U_A+W)}\bigr).
$$
Put $\Delta_i=\mathbb E(U_A+W)^i-\mathbb E U_B^i$. This formula and the odd part of $\log Q$ give a triangular map from $\Delta_i$ to $c_i$ with diagonal $\frac43\frac{(-1)^{i+1}}{i!}\frac{2i+1}{2}\frac{\Gamma(k+i+1/2)}{\Gamma(k)}$. Its coefficients and successive inverses are bounded for fixed $k,L$.

The common slots are $0,a,d$, so $U_B(U_B-a)^2(U_B-d)^2=0$. Conditional on $U_A=t\ge0$, the corresponding expectation is at least $\mathbb E[W(W+t-a)^2(W+t-d)^2]$. The same monic quadratic $q_*=u^2-(505/203)u+4289/4060$, orthogonal to constants and linear polynomials with weight $W$, bounds this expectation below by $\delta=\mathbb E[Wq_*(W)^2]=601649/3836700$. Expanding the quintic that vanishes on the slots yields $\Delta_5\ge\delta-O_L(\max_{i\le4}|\Delta_i|)$.

Take $U_A=0$ and put $U_B$ on $0$ and the roots $r,d\in(0,2)$ of $q_*$, with weights fixed by the mass and first two moments. Dividing by $u q_*$ shows that orthogonality extends exactness to moments three and four. Integrating the squared Lagrange basis functions gives strictly positive weights. This law attains $\Delta_5=\delta$. The first four moments have an invertible Jacobian in the two positive nodes and their weights. A polynomial of degree at most four that annihilates the four columns would vanish at $0$ and have double roots at $r,d$. Thus $c_1,\ldots,c_4$ are local coordinates. Put $c_i=h^{10-2i}u_i$ to obtain $F_h/h^{11}=\sum_{i=1}^4u_iw^{i-1}+K_kw^4+O_{k,L}(h^2)$, where $K_k=11\delta\Gamma(k+11/2)/(180\Gamma(k))$. The error and its first derivatives in bounded $u$ are $O_{k,L}(h^2)$.

Use Hermite interpolation $I_n$ at $n=4,5$ nodes, allowing repetitions. On $|\zeta|=1$ the polynomial $\omega(\zeta)=\prod_{j=1}^n(\zeta-w_j)$ has modulus at least $(3/7)^n$. Cauchy's formula gives the interpolation kernel $(\omega(\zeta)-\omega(w))/[\omega(\zeta)(\zeta-w)]$, which bounds the power coefficients uniformly by the maximum on the circle. Four readings agree when $I_4(F_h/h^{11})=0$. At $h=0$, $u$ is the coefficient vector of $-K_k I_4 w^4$ and the Jacobian is the identity. The bounded initial vectors and the $O_{k,L}(h^2)$ derivative perturbation give a contraction uniform over layouts, hence exact agreement. An invertible triangular map converts shift derivatives of the means to $w$-derivatives of $F_h$. Agreement in five readings would give $I_5 F_h=0$, forcing $c_1,\ldots,c_4=O_{k,L}(h^2)$ and $c_5=O_{k,L}(h^2)$. The first four moment deficits would then be $O_{k,L}(h^2)$, yielding $c_5\ge K_k-O_{k,L}(h^2)$ by the fifth-moment bound.

For five distinct nodes put $\ell_j=\prod_{i\ne j}(w_j-w_i)^{-1}$. The raw error gain of the fourth interpolation coefficient is exactly $D=\sum_j|\ell_j|w_j^{-5/2}$. The other coefficient gains are bounded by $(1+4/7)^4D$. If the maximum raw gap $e$ satisfies $De\le(K_k+1)h^{11}$, the first four moment deficits are still $O_{k,L}(h^2)$, and the fourth coefficient gives $De\ge h^{11}(K_k-O_{k,L}(h^2))$. Let $R$ be the monic interpolant of $\operatorname{sgn}(\ell_j)/(D w_j^{5/2})$ at the nodes. Require $I_5(F_h/h^{11})=A_hR$, with $A_h$ the fourth coefficient on the left. The same contraction solves the four remaining equations and gives $A_h=K_k+O_{k,L}(h^2)$, attaining the leading term. For $w_j=1/3+jh^2$ with $j=0,\ldots,4$, $D\sim2\cdot3^{3/2}h^{-8}$, so the raw gap is nineteenth order.

## Confluent partition readings with a distant reference {#sec-ou-appa-regge-distant-reference}

If both branches share the entire pre-tilt joint law, a partition-ratio test is also available. Use the three-slot model of Chapter 10 with $k=1$ and equal-magnitude opposite couplings. Put $J=[d,e]$, $a=15/8$, $A=5$, $H=10^{-3}$ and $\sigma=d+a>0$, with $0<h\le H$, $B>e+1$, $f(t)=L(t)-L(B)$ and $L=\log(Z_+/Z_-)$. Let $X_1,X_2$ have the compensated-rate laws conditional on $T=-1,2$. Let $W$ be independent of $X_1$ and be the sum of mutually independent exponentials with means $4/[\pi^2(2n-1)^2]$, and set $\nu=\operatorname{law}(X_2)-\operatorname{law}(X_1+h^2W)$. The product for hyperbolic cosine gives $\mathbb E e^{-sW}=\operatorname{sech}\sqrt s$. Set $F_h(z)=\int_0^\infty e^{-zv}w_h(v)\,dv$, where $w_h(v)=e^{-h^2v}\sinh(h\sqrt v)\cosh(h\sqrt v)/h$. The shape weights $2/3,1/3$ give $Z_+-Z_-=(4h/3)\int F_h(t+y)\,d\nu(y)$. [Product for hyperbolic cosine](https://dlmf.nist.gov/4.36.E2)

The same cancellation explains the role of a fixed slot count (hand derivation, `ARGUED`). Write $g_\pm(b,v)=e^{-(b+h^2)v}\mathbb E e^{-Xv\pm hT\sqrt v}$ and $P_\pm(b,dv)=g_\pm(b,v)\,dv/Z_\pm(b)$. If the normalized volume laws agree at a fixed $b$, the two unnormalized densities are proportional. Their limits at $v=0$ are both $1$, so the ratio is $1$. Factoring $(4h/3)e^{-bv}w_h(v)$ from the density difference leaves the difference of the Laplace transforms of $X_2$ and $X_1+h^2W$. Exact agreement is thus equivalent to equality of those rate laws. Since $W$ includes an unbounded exponential variable, bounded rates cannot give that equality.

Take $x_0=7/2$, $D=3/2$, and $X_1=x_0$. First use $X_2=x_0+h^2\min(W,D/h^2)$ and put $E_h=e^{-\lambda D/h^2}$, where $\lambda=\pi^2/4$. Split $W$ into its first exponential variable and the independent remainder $S$. For $s\ge0$, $e^{\lambda s}\Pr(W>s)=\mathbb E\min(e^{\lambda S},e^{\lambda s})$, so $\Pr(W>s)\le(4/\pi)e^{-\lambda s}$. Here $\mathbb E e^{\lambda S}=\prod_{j\ge2}(1-(2j-1)^{-2})^{-1}=4/\pi$, obtained by removing the first factor of the cosine product and taking the limit. After factoring out $e^{-x_0v}$, the Laplace-transform change from clipping is $h^2v e^{-Dv}\int_0^\infty e^{-h^2vu}\Pr(W>D/h^2+u)\,du$. Inserting this into the density difference and using $w_h(v)\le\sqrt v$ gives, for $b\ge-7/4$,
$$
\|g_+-g_-\|_1\le
\frac{4}{3}\frac{4/\pi}{\lambda}
\frac{\Gamma(5/2)}{(b+x_0+D)^{5/2}}h^3E_h<2h^3E_h .
$$
The bound on $w_h(v)$ follows by comparing the coefficients in $\sinh(2z)/(2z)\le e^{z^2}$. [Cosine product](https://dlmf.nist.gov/4.22.E2)

With $n=\lceil3/h^2\rceil$, replace the clipped $X_2$ by its positive $n$-node Gauss quadrature, which matches moments of orders zero through $2n-1$. Its nodes are the roots of the monic orthogonal polynomial of degree $n$, all in $[x_0,x_0+D]$. Integrating the squared Lagrange basis polynomials gives strictly positive weights. Counting $X_1$ uses at most $n+1$ slots. In the expansion of $e^{-yv}$ about $x_0+D/2$, all matched terms cancel. The difference of the remainders is bounded by $2e^{-x_0v}(Dv/2)^{2n}/(2n)!$. Integrating with $v^{2n}/(2n)!\le e^{3v/2}(3/2)^{-2n}$ bounds the change in the $L^1$ density gap by $22h\,2^{-2n}$. Since $6\log2-\lambda D>1/4$ and $e^{-1/(4h^2)}\le384h^6$, this change is less than $h^3E_h/10000$ for $h\le10^{-3}$. Thus $\|g_+-g_-\|_1\le3h^3E_h$, which also bounds the absolute partition gap.

On $J=[-7/4,2201/100]$, Jensen's inequality gives $Z_\pm\ge(b+5+h^2)^{-1}>1/28$. The triangle inequality after normalization gives $\operatorname{TV}(P_+,P_-)\le\|g_+-g_-\|_1/Z_+\le84h^3E_h$. This bounds the probability difference of every volume event, while the signed cubic couplings differ by $2h^3$. At fixed $b$ the clipped law also gives the positive leading partition term $(4/3)(4/\pi)\Gamma(5/2)h^3E_h/[\lambda(b+5)^{5/2}]$, since $e^{\lambda s}\Pr(W>s)\to4/\pi$. The finite quadrature error divided by this leading term tends to zero.

Return to the three-slot relative readings. Subtracting the reference term gives $R(t)=Z_+(t)-e^{L(B)}Z_-(t)=(4h/3)\int K(t,y)\,d\nu(y)$, where $K(t,y)=F_h(t+y)-[Z_-(t)/Z_-(B)]F_h(B+y)$.

Sort the three rates as $r_1\le r_2\le r_3$, repeating slots if necessary. Use the five rate nodes $q=(r_1,r_2,r_2,r_3,r_3)$. In the row $(1,K[b_0],\ldots,K[b_0,\ldots,b_4])$, take the five prefix divided differences in rate at $q$, then append the row evaluated at $y$. Let $Q(y)$ be the negative of this determinant. Write $P(y)=(y-r_1)(y-r_2)^2(y-r_3)^2$. Newton elimination expresses $Q/P$ as the negative determinant of six full prefix rows, with continuous values as $y$ coalesces. Keep the constant column in the determinant. Expansion along the last row gives $\ell_*+\sum_{j=0}^4\ell_j K[b_0,\ldots,b_j]$. Integration eliminates the constant term because $\int1\,d\nu=0$.

First replace $K$ by $F_h$ and call the resulting determinant $Q_0$. For $r_1\le y\le Y=6$, expand the five volume integrals, using zero volume for the constant column. The two ordered exponential determinants have signs $(-1)^{15},(-1)^{10}$. Factor $e^{-Yv}$ out of the rate matrix and keep the powers zero through five in its Cauchy–Binet expansion. The generalized Vandermonde factors have positive sign by Rolle's bound on positive zeros of monomial combinations and the sign of the confluent Wronskian. Use $w_h(v)\ge\sqrt v e^{-H^2v}$ and $\Delta(0,v_1,\ldots,v_5)=\prod_l v_l\,\Delta(v_1,\ldots,v_5)$. Integrating the remaining terms gives a Gamma matrix. Factoring its reciprocal Vandermonde yields $Q_0/P\ge D_0=\prod_{n=0}^4\Gamma(5/2+n)/[(\prod_{n=0}^5 n!)(Y+H^2+e)^{65/2}]$. At fixed volumes the last-row function of rate has five zeros counted with multiplicity. Its derivative is a sum of at most five exponentials, with all four possible zeros already accounted for by those roots and the intervals between them. The positively oriented determinant increases beyond the last slot, so integration gives $Q_0(y)\ge Q_0(Y)\ge D_0(Y-A)^5$ for $y\ge Y$. The divided differences extend continuously to coincident nodes.

A mixed divided difference of the reference correction, of order $i$ in rate and $j$ in shift, is bounded in absolute value by $(B+a)^{-1/2}E_{ij}$, where $E_{ij}=2\exp(2)\Gamma(3/2+i)/(i!\sigma^{j+1})$, for $B+a\ge\max(1,A-a+H^2)$. This follows from $Z_-(B)\ge(B+A+H^2)^{-1}$ and $w_h(v)\le\exp(1)\sqrt v$. The corresponding bound for the unperturbed column is $M_{ij}=\exp(1)\Gamma(3/2+i+j)/(i!j!\sigma^{3/2+i+j})$. The reference correction has rank one, so each determinant term replaces at most one column. Use row orders $0,1,\ldots,5$ in the compact region and $0,1,2,3,4,0$ in the tail. In the bound matrix $(1_{i=0},M_{i0},\ldots,M_{i4})$, replace each kernel column in turn with the corresponding one from $E$ and sum the five permanents. Choose $B$ so that $(B+a)^{-1/2}$ times the two sums is smaller than $D_0/2$ and $D_0(Y-A)^5/2$, respectively. Then $Q$ is nonnegative on $y\ge r_1$ and vanishes at the slots, with $Q\ge D_0P/2$ in the compact region.

The first exponential rate of $W$ lies in $(2,5/2)$. The remaining sum is at most $1$ with probability at least $1/2$, so the density on $[1,2]$ is at least $e^{-5}$. Inserting $X_1+h^2W$ in $P$ gives a lower bound of $h^{10}$ times the square of a monic quadratic in $W$. Its squared integral on $[1,2]$ is at least $1/180$, by the orthogonality of $s^2-s+1/6$ to lower degrees on $[0,1]$. Thus $\int Q\,d\nu\le-D_0e^{-5}h^{10}/360$. Delete each kernel column in turn from the five-row bound matrix $(1_{i=0},M_{i0}+E_{i0},\ldots,M_{i4}+E_{i4})$, and denote the sum of the five permanents by $M$. Then $\sum_j|\ell_j|\le M$, giving a lower bound $D_0e^{-5}h^{11}/(270M)$ for the maximum absolute divided difference of $R$. The divided-difference product rule transfers it to $f$ through $R=g f$, with $g$ the logarithmic mean of $Z_+$ and $e^{L(B)}Z_-$. The two partitions are bounded below on the real window and admit the principal logarithm on a common small complex neighborhood. Since $e^{L(B)}$ is uniformly bounded for distant $B$, so are the first four derivatives of $g$.

For sharpness, take the compensated rates $7/2+h^2U$ with $U=(0,1,5/2)$. Use conditional weights $(4201/8050,4493/9660,629/48300)$ for $T=-1$ and $(9061/48300,31/45,17897/144900)$ for $T=2$. Multiply the coefficients of $e^{Tz}$ and $e^{-(1+U)z^2}$ at each slot. Subtract the joint mean at $-z$ from that at $z$. The odd coefficients $d_1,\ldots,d_9$ vanish and $d_{11}=6881239/876355200$. Volume integration multiplies each coefficient by $\Gamma(1+n/2)s^n$, where $s=(b+7/2)^{-1/2}$, so $L$ starts at order $h^{11}$. With the first two weights of each conditional law free, the Jacobian determinant of $(d_3,d_5,d_7,d_9)$ is $-115/324$. Set these four coefficients to $h^{11-n}z_n$ and divide the four readings by $h^{11}$ to extend the system to $h=0$. The linearization is invertible. A nonzero combination of $1,s^3,s^5,s^7,s^9$ has at most four positive zeros counted with multiplicity, whereas the four probes and the reference require five. The implicit function theorem gives exact agreement with positive weights for each fixed four-reading layout at sufficiently small $h$.

An explicit error gain uses $\rho=\min(\sigma/2,\sigma^2/[8\exp(1)S])$, where $S=e+A+H^2$. At a real probe, $Z_\pm\ge1/S$. In its complex disk of radius $\rho$, their derivatives have modulus at most $4\exp(1)/\sigma^2$, so the change from the real center is at most $1/(2S)$. Jensen's lower bound and the integral upper bound give $C=e^{L(B)}\le2\exp(1)$. Thus $g=\int_0^1Z_+^\theta(CZ_-)^{1-\theta}\,d\theta$ has modulus at most $4\exp(2)/\sigma$ in the disks. Cauchy's derivative estimates and the divided-difference product rule give $\max_j|R[b_0,\ldots,b_j]|\le K\max_j|f[b_0,\ldots,b_j]|$, where $K=(4\exp(2)/\sigma)\sum_{j=0}^4\rho^{-j}$. Consequently $c(J)=D_0e^{-5}/(270MK)$ is sufficient.

For $J=[-7/4,2201/100]$ and $B\ge10^{180}$, put $G_n=(2n)!/(4^nn!)$. Upper-bound $M_{ij},E_{ij}$ by $6G_{1+i+j}/(i!j!\sigma^{2+i+j})$ and $36G_{1+i}/(i!\sigma^{j+1})$, respectively, with $\sigma=1/8$. Lower-bound $D_0$ by $\prod_{n=0}^4G_{2+n}/[(\prod_{n=0}^5 n!)(Y+H^2+e)^{33}]$. Substitution into the permanents bounds the two error coefficients by $2.210\cdot10^{41}$ and $6.363\cdot10^{36}$. The rational lower bound for $D_0$ exceeds $2.218\cdot10^{-48}$. Both perturbations cost less than half their respective lower bounds. Using $\rho=\min(\sigma/2,\sigma^2/(24S))$, $\exp(-5)>1/243$ and $\exp(2)<9$ gives $c(J)=2\cdot10^{-108}$. This is a conservative certificate for the full coupling window through $10^{-3}$. Separately varying the joint laws, arbitrary nearer references and the physical periodic lattice's shape preparation remain to be tested.

**Sharper distant-reference constants (hand derivation, `ARGUED`).** Use the shared pre-tilt three-slot joint law with rates in $[15/8,5]$ and the five ordered probes $b_0\le\cdots\le b_4$ in $J=[-7/4,2201/100]$ as above. Throughout $0<h\le10^{-3}$, the five prefix divided differences of $L-L(B)$ have maximum absolute value at least $10^{-88}h^{11}$ for $B\ge10^{56}$ (`CERT`). Eliminating the constant column saves one power of the reference distance in the compact determinant estimate. An exponential moment controls the remaining rate tail.

<a id="sec-ou-appa-regge-fixed-coupling-certificate"></a>

**Exact agreement at six shifts and finite coupling (hand derivation, `ARGUED`).** Set $h=10^{-3}$ and use the Chapter 10.2.2 shifts $b_j=(j-1/(2j))^2-2$ ($1\le j\le6$). Let $U=(0,u_1,u_2)$ and $p=3/2500$. In branch $\sigma=\pm1$, assign conditional masses $A_\sigma=(p+(\sigma-1)a_1,p+(\sigma+1)a_2)$ to the two higher slots for $T=-1$, and $B_\sigma=(w_1-2\sigma a_1,w_2-2\sigma a_2)$ for $T=2$. The zero slot completes each distribution to total mass one. The two higher rate slots have marginal masses $(2(p-a_1)+w_1,2(p+a_2)+w_2)/3$ in both branches.

For $g=b_j+7/2+(1+U_i)h^2$ and $q=\sigma hT$, write $I_\ell=\int_0^\infty v^\ell e^{-gv+q\sqrt v}\,dv$. Since $g>1$ and $|q|\le0.002$, termwise integration gives $I_\ell=\sum_{n\ge0}q^n\Gamma(1+\ell+n/2)/(n!g^{1+\ell+n/2})$. Differentiation on the parameter box gives $\partial_{U_i}I_\ell=-h^2I_{\ell+1}$. Weight $I_0$ and $I_1$ by the joint probabilities to get $Z_\sigma$ and $N_\sigma$. Then $F_j=N_+Z_--N_-Z_+$ equals $Z_+Z_-(m_+-m_-)_j$.

In coordinates $(u_1,u_2,w_1,w_2,a_1,a_2)$, use the following exact rational center $c$ and sup-norm radius $r=10^{-55}$.

- $u_1$ = `0.549807527839276491377781256835385124849769689681779757410916667423637`
- $u_2$ = `1.99632190795475453123838901377641289688088413009726887445057600889356`
- $w_1$ = `0.728517568799190049029877508447299882468184647186400969061575148200175`
- $w_2$ = `0.0513498907293029893863276347121725303576622421343926346252942951119170`
- $a_1$ = `-1.61589970755054478280856705398094040407452591346892855896411473067809e-16`
- $a_2$ = `4.45035300711659270242686528473792484895453249450023933451023285374396e-17`

For $\ell=0,1,2$, retain $n=0,\ldots,61$. The absolute ratio between successive terms of the same parity is less than $10^{-5}$, so twice the sum of the absolute bounds for terms $62,63$ encloses the tail. The 80- and 81-term alternating arctangent sums bound $\pi$ via Machin's formula. Round square roots, interval products, and reciprocals outward on a $10^{-110}$ grid. Invert the matrix of midpoint derivatives at the center over the rationals and round each entry downward on a $10^{-80}$ grid to obtain $Y$. Exact rational comparison in the maximum row-sum norm gives

$$
\|YF(c)\|_\infty<10^{-67},\qquad
\sup_{\|x-c\|_\infty\le r}\|I-YF'(x)\|_\infty<10^{-26},\qquad
\|Y\|_\infty<5\cdot10^{37}.
$$

Throughout the box, $1/40<Z_\pm<3/5$, $0<u_1<u_2<1.9964$, $a_1<0<a_2$, and all twelve conditional probabilities are at least $3/2500$. The displacement at the center plus the contraction factor times the radius is less than $r$, so $x\mapsto x-YF(x)$ has a unique fixed point in the closed box. Since $YF'(c)$ is within one of the identity, $Y$ is invertible and the fixed point satisfies $F=0$. The compensated rate span is less than $1.9964h^2$, and $\beta_+^3-\beta_-^3=2h^3$. The distance from the paired coordinates to the fixed point is at most $\|YF(x)\|_\infty/(1-10^{-26})$. The partition-function bound makes this at most $2\cdot10^{37}\|m_+-m_-\|_\infty$. This bound controls the paired coordinates even though the six readings leave the signed cubic coupling undetermined.

## Six-Reading Sign Discrimination with Both Endpoint Rates Fixed {#sec-ou-appa-regge-exact-span}

**Hand derivation (ARGUED).** Use the six shifts $b_j$ of Section 10.2.2, radial power $k=1$, and $\beta_\pm=\pm h$. The branches share a joint law with shape probabilities $2/3,1/3$ for $T=-1,2$. Let $U_A,U_B$ be the corresponding conditional rate variables. The compensated rate is $7/2+h^2U$, and the bare rate is larger by $h^2$. The union of the conditional supports has at most three points. Compare the restriction $U\in[0,D_*]$ with the additional requirement that both endpoints carry mass. The law can be selected anew at each $h$.

**The threshold span for cancellation.** Write $z=h\sqrt V$ and $t=b+7/2$. Set $A(w)=\mathbb E e^{-wU_A}$ and $B(w)=\mathbb E e^{-wU_B}$. The partition kernel is $H(z)=e^{-z^2}(2e^{-z}A(z^2)+e^{2z}B(z^2))/3$. Take $W$ independent of $U_A$ with Laplace transform $1/\cosh\sqrt w$. It is the sum of independent exponentials with means $4/(\pi^2(2l-1)^2)$. Put $\Delta_i=\mathbb E(U_A+W)^i-\mathbb E U_B^i$. The kernel difference is $(4/3)e^{-z^2}\sinh z\cosh z\sum_{i\ge1}(-1)^{i+1}\Delta_i z^{2i}/i!$. The linear coefficient vanishes identically. Successive cancellation of the coefficients of $z^{3},z^{5},z^{7},z^{9}$ is equivalent to $\Delta_1=\cdots=\Delta_4=0$. [Hyperbolic cosine product](https://dlmf.nist.gov/4.36.E2)

Choose $q(u)=u^2-Su+P$ so that $\mathbb E[Wq(W)]=\mathbb E[W^2q(W)]=0$. Taking the reciprocal of the series for $\cosh\sqrt w$ gives $S=505/203$ and $P=4289/4060$. Denote the roots by $r<D_*$. The polynomial $p(u)=u(u-r)q(u)$ is nonpositive on $[0,D_*]$, and $\mathbb E p(W)=0$. Expansion gives $\mathbb E p(W+a)=a(c_1+c_2a+c_3a^2+a^3)$ with $c_1>0.07$, $c_2>0.35$, and $c_3>-1.04$. Completing the square proves $\mathbb E p(W+a)\ge0.07a$ for $a\ge0$. Matching four moments therefore forces $U_A=0$ and puts $U_B$ on $0,r,D_*$. Its weights, determined by normalization and the first two moments of $W$, are strictly positive. A narrower interval excludes this law. Use a star to denote the limiting law. The recurrence from $u q(u)=0$ gives $\delta=\Delta_{5,*}=601649/3836700$ and $\Delta_{6,*}=800198243/685388088$.

**Which odd coefficients the six readings preserve.** Let $Q(z)=\int_0^\infty e^{-y}H(z\sqrt y)\,dy$. For $|z|\le1/4$, the integrand is bounded by $e^{-y/2+\sqrt y/2}$. Since $Q(0)=1$, an analytic logarithm and a uniform remainder bound are available on a smaller common disk. Set $\tau_j=(b_j+7/2)^{-1}$, $v_i=(\tau_j^{i+3/2})_{j=1}^6$, and $s=h^2$. Let $g_i$ be the coefficient of degree $2i+1$ in $\log Q(z)-\log Q(-z)$ multiplied by $(2i+1)/2$. The six readings give

$$
F=h^{-11}(m_+-m_-)=\sum_{i=1}^{4}s^{i-5}g_i v_i+g_5v_5+s g_6v_6+O(s^2).
$$

Termwise integration multiplies the coefficient of $z^n$ by $\Gamma(1+n/2)$. The logarithmic difference then multiplies the integrated difference by an even analytic factor with constant term one. At the limiting law, the quadratic coefficient of $Q$ is $-1/6$, so the factor has quadratic coefficient $1/6$. With $\sinh z\cosh z\,e^{-z^2}/z=1-z^2/3+O(z^4)$, this gives $g_i=(-1)^{i+1}L_i\Delta_i$ plus terms in lower moment defects, where $L_i=(2i+1)\Gamma(i+3/2)\,2/(3i!)$. At the limiting law, $L=L_5\delta$ and the coefficient of $\Delta_4$ in $g_5-L_5\Delta_5$ is $(50/33)L_5$. Also $g_{6,*}/L=(13/11)[(13/2)(-\Delta_{6,*}/(6\delta)-1/3)+1/6]$. Multiplication and differentiation follow the jet rules in OMEGA MATH, Section 8.1.

For the first five nodes, take $a_j=1/\prod_{k\ne j,\,k\le5}(\tau_j-\tau_k)$, $\omega_j=\tau_j^{5/2}$, $d=(\sum_{j\le5}|a_j|/\omega_j)^{-1}$, and $\ell_j=d a_j/\omega_j$. Take $\ell_6=0$. Then $\|\ell\|_1=1$, $\ell$ annihilates the first four columns, $\ell v_5=d$, and $\ell v_6=d\sum_{j\le5}\tau_j$. Interpolating $d\,\operatorname{sgn}(a_j)/\omega_j$ at the first five nodes gives a monic quartic $P_4$ with cubic coefficient $d_3$. The ratio $|\omega_6P_4(\tau_6)|/d$ lies between $0.9949$ and $0.9950$. The first five values attain the alternating bounds, so $\ell$ certifies the minimum $C_0=dL$. Set $\eta=-(121/90)\delta d_3\simeq0.19933035$.

**Cost of fixing both endpoints.** The limiting law gives a difference of order $h^{11}$. For any minimizing law, Vandermonde inversion at the first five nodes first gives $\Delta_i=O(s^{5-i})$ for $i\le4$. Such laws therefore converge to the unique limiting law. The inequality for $p$ gives $\mathbb E U_A=O(s)$, so the lowest node and the $U_A$ masses $\alpha_1,\alpha_2$ at the positive nodes are all $O(s)$. The positive nodes and weights of $U_B$ also approach their limits at order $s$, by the moment coordinates below. Define $Q_5(u)=u q(u)^2$, $J_4(a)=\mathbb E p(W+a)$, and $J_5(a)=\mathbb E[Q_5(W+a)-Q_5(W)]$. The positive nodes are double roots of $Q_5$. Its derivative has degree at most four, so matching four moments at the limit cancels the first-order effect of moving the lowest node. Thus

$$
\Delta_5=\delta+2S\Delta_4+\alpha_1J_5(r)+\alpha_2J_5(D_*)+O(s^2).
$$

With the interval constraint, the optimal first-order choice is $\alpha_1=\alpha_2=0$. Fix the lowest node at zero and recover the two positive nodes and weights from the first four moments of $U_B$. Their sum and product are $(M_1M_4-M_2M_3)/(M_1M_3-M_2^2)$ and $(M_2M_4-M_3^2)/(M_1M_3-M_2^2)$. At the limit the denominator is $29/360$ and the roots are distinct. For general minimizing laws, translate $U_B$ so its lowest node is zero, then use the same inversion to bound deviations. Set $g_i=s^{5-i}u_i$ and solve the first five alternation equations $F_j=\operatorname{sgn}(a_j)R$. The Jacobian in $(u_1,\dots,u_4,R)$ is invertible because the first four columns have full rank and $\ell$ annihilates them while preserving the sign column. The implicit function theorem gives $\Delta_4=\eta s+O(s^2)$. The largest node moves inward by $\eta s/[w_Dp'(D_*)]+O(s^2)$, where $w_D$ is the limiting mass of $U_B$ at $D_*$. This gives a feasible branch. Any minimizing law satisfies $\ell F=C_0+O(s)$ and $\|F\|_\infty\le C_0+O(s)$. The signed readings at the first five nodes average to $\ell F$ with fixed positive weights, so each is within $O(s)$ of its alternating target. Inverting the first four columns again gives $\Delta_4=\eta s+O(s^2)$. Both $J_5(r)$ and $J_5(D_*)$ are positive. The resulting coefficient of order thirteen is

$$
C_2=d\left[(2S+50/33)L_5\eta+g_{6,*}\sum_{j\le5}\tau_j\right].
$$

With both endpoints fixed, $\mathbb E p(U_B)=O(s^2)$, so $\alpha_1J_4(r)+\alpha_2J_4(D_*)=\eta s+O(s^2)$. Rational interval calculations put the ratios $J_5/J_4$ at $r,D_*$ between $4.49358$ and $4.49359$, and between $1.30982$ and $1.30983$, respectively. Set $\alpha_1=0$ and use $\alpha_2$, the middle $U_B$ node, and two weights as moment coordinates. The polynomial $p$ detects only the $\alpha_2$ direction in the moment Jacobian, with coefficient $J_4(D_*)>0$. The other three directions are determined by the first three moments. The cubic $u(u-r)(u-D_*)$ vanishes at the nodes and has nonzero derivative at $r$. The first two moments then determine the two weights. Solving the same alternation equations gives a feasible $\alpha_2=\eta s/J_4(D_*)+O(s^2)$ with slack at the sixth node. The weighted average argument gives $\Delta_4=\eta s+O(s^2)$ for every minimizing law here as well, and the smaller cost ratio gives the matching lower bound. Thus the coefficient of order thirteen with both endpoints fixed is $C_2+d L_5\eta J_5(D_*)/J_4(D_*)$.

Rational bounds from integer square roots reproduce the sixth-node ratio and the two cost ratios. Direct integration of the original volume kernel at $h=10^{-3}$, $10^{-4}$, and $10^{-5}$ gives $(R-C_0)/h^2$ for the alternating branch of about $-1.30432313$, $-1.30432463$, and $-1.30432465$, all in units of $10^{-7}$. The remainder here is for $h\downarrow0$. The continuous shape law and radial power $1920$ of the physical periodic lattice require their own error bounds.

## Sign of the shape mean at zero coupling {#sec-ou-apph-zero-coupling-sign}

At zero coupling, is the shape mean $\mathbb ET$ of the periodic lattice in Chapter 10 positive or negative? We first reduce the signs of the first and third moments to a comparison of two partition functions, then bound each side with independent samples.

**Criterion (hand derivation, `ARGUED`).** Let $Z(\lambda)=\int e^{-V+\lambda S_R}\,dq$ over the admissible cone. At zero coupling $V$ has the Gamma law of shape $1920$ and is independent of $T$. Write $m=\mathbb E\sqrt V$ and $a=\lambda m$. Jensen's inequality for $V$ gives

$$
\mathbb E e^{aT}\le\mathbb E e^{\lambda\sqrt V\,T}=Z(\lambda)/Z(0).
$$

Suppose the right side is at most $e^{-g}$ with $g>0$. Then $\Pr(T\ge-x)\le e^{ax-g}$ and $\mathbb ET\le-g/a$. For $T>0$ we have $T^3\le(3/a)^3e^{aT-3}$, while the negative part of $T$ has mean at least $g/a$. Hence $\mathbb ET^3\le a^{-3}(27e^{-3-g}-g^3)$, which is negative for $g\ge0.84$.

**Reduction to four simplices (hand derivation, `ARGUED`).** The $256$ edges that step along the first axis only are called selected, and every four-simplex contains exactly one of them. There are $1536$ hinges of valence four that contain a selected edge. Each is surrounded by four simplices, and together these blocks cover each of the $6144$ simplices exactly once. Edges that cross one or four axes are short, and those that cross two or three axes are long. Every other short edge lies in $12$ blocks, and every long edge and every selected edge lies in $6$. A block has one selected edge, eight other short edges and ten long edges. Let $W_\sigma$ be $e^{-V_\sigma+\lambda F_\sigma}$ times the indicator that $\sigma$ is admissible, let $S$ denote the eight other short edges, and set

$$
J(S)=\int\prod_{i=1}^4W_i^6\,dq_{\mathrm{sel}}\,dq_{\mathrm{long}},\qquad I(\lambda)=\int J(S)^2\,dS .
$$

Hölder's inequality for the selected edges, followed by Finner's inequality for the long edges and then for the short ones, with exponents $1/6$, $1/6$ and $1/12$, gives $\log Z(\lambda)\le128\log I(\lambda)$.

**Two independent simplices (hand derivation, `ARGUED`).** Let $PQR$ be the common hinge of the block, with $QR$ the selected edge, and let $A,B$ be adjacent vertices of the ring, so that $AP,AR,BP,BQ$ are short. Write $f=W^6$ and $t=4|PQR|^2$. Let $r_A,r_B$ be the heights of $A,B$ over the plane $PQR$ and let $Q_9$ be the largest of the nine squared lengths other than $q_{AB}$. With these nine fixed, the admissible values of $q_{AB}$ form an interval. Its length $\Lambda$ is at most $\widetilde\Lambda$, where $\widetilde\Lambda^2=(16r_A^2r_B^2-Q_9^4/t)_+$. Set

$$
N_A=\int\widetilde\Lambda^2\,dq_{AQ},\qquad N_B=\int\widetilde\Lambda^2\,dq_{BR},\qquad w_0=\frac{f^4\Lambda^3N_AN_B}{\widetilde\Lambda^4},\qquad B_0=\int w_0 .
$$

The square $J^2$ is an integral over two copies of the block that share $S$. Draw two independent simplices with density $w_0/B_0$ and use each as the base of one copy. Apart from the selected edges, their short edges together form exactly $S$. Each copy still lacks two spokes and three ring edges. Draw a spoke with density $\widetilde\Lambda^2/N$, taking the base vertex on the other side as the opposite vertex, and draw each ring edge uniformly from its admissible interval. If an admissible interval is empty, or a completed simplex is not admissible, set $X=0$. The two bases can be placed on the ring in four ways. Multiply the density of each placement by $B_0^2$ and call the results $t_1,\dots,t_4$. In their product every $\Lambda$ and every spoke density cancels, so $\prod_k t_k=(\prod f)^4$, where $\prod f$ runs over the eight simplices. Outside a null set, all four $t_k$ are positive wherever $\prod f>0$. The inequality of arithmetic and geometric means then gives

$$
X=\frac{\prod f}{\frac14(t_1+t_2+t_3+t_4)}\in[0,1].
$$

Relabeling the ring exchanges the four placements, so $I=B_0^2\,\mathbb EX$.

**Independent samples (hand derivation, `ARGUED`).** Use $s=q_{PQ}$ and $p=q/s$ as coordinates. By Hadamard's inequality every $p_e$ lies in $[1/16,16]$ on the admissible cone. Bisect this nine-dimensional box adaptively and bound $w_0$ explicitly from above on every small box. The main ingredient is the second derivative of $F_\sigma$ along one squared edge $q_{ab}$. The Schläfli identity gives

$$
\frac{\partial^2F_\sigma}{\partial q_{ab}^2}=-\sum_{h=abx}\left[\left(\frac{2\pi}{n_h}-\theta_h\right)\frac{q_{ax}q_{bx}}{8t_h^{3/2}}+\frac{\partial\theta_h}{\partial q_{ab}}\,\frac{q_{ax}+q_{bx}-q_{ab}}{8\sqrt{t_h}}\right],\qquad t_h=4|h|^2,
$$

where $|\partial\theta_h/\partial q_{ab}|\le\frac12\sqrt{(b_a-q_{bx}/t_h)(b_b-q_{ax}/t_h)}$ and $b_a,b_b$ are the inverse squared heights of the vertices $a,b$. Let $M_e\ge0$ bound $-\partial^2F_\sigma/\partial q_e^2$ from above on the box and let $w_e$ be the box widths. For any affine function $\ell$, the values of $F_\sigma-\ell$ on the box are at most its largest corner value plus $\frac18\sum_eM_ew_e^2$. Concavity or convexity supplies the bounds of the determinant, the triangle areas and the heights on the box. On every box we can therefore scatter Poisson points with intensity $\nu$ times the bound and accept each with probability equal to the ratio of $w_0$ to the bound. The accepted points form a Poisson process of intensity $\nu w_0$. Their number bounds $B_0$, and the points are independent samples whose pairs bound $\mathbb EX$.

**Readings (`NUM`).** Take $\lambda=3/2$ and $\nu=24$. By a reflection symmetry it suffices to sample one half of the region. In $1.07\times10^{10}$ trials $153006$ points were accepted, and the bound was never exceeded. The Chernoff bound for the lower Poisson tail gives $\log B_0\le9.471$. For independent variables in $[0,1]$ with mean $\mu$, $\Pr(\prod_i(1+\mu-X_i)\ge1/\varepsilon)\le\varepsilon$, and this gives $\log\mathbb EX\le-6.166$. With $\varepsilon=5\times10^{-11}$ in each step, $128\log I\le1635.3$. For the other side we use sixteen independent runs of annealed importance sampling, whose weights satisfy $\mathbb Ew=Z(0)$. The probability that at least $k$ of them are no smaller than $e^sZ(0)$ is at most $\binom{16}{k}e^{-ks}$. Splitting an error probability of $10^{-10}$ over the sixteen values of $k$ gives $\log Z(0)\ge1718.28$. The difference is $g\ge82.9$, so

$$
\mathbb ET\le-1.26,\qquad \mathbb ET^3\le-2.0,\qquad \Pr(T\ge0)\le e^{-82.9},
$$

with total error probability at most $2\times10^{-10}$. The pseudorandom numbers are treated as independent uniform variables and double-precision rounding is neglected, so this is a sampling certificate and not a proof. The two signs need only $\log I\le13.4175$, and the certificate gives $12.776$. A second estimate that uses no subdivision gives $\log B_0=9.461\pm0.028$, and a direct estimate of the thirty-dimensional integral that bypasses the reduction above gives $\log I=12.473\pm0.015$. Both agree with the certificate. By floating-point readings, the Hölder and Finner steps lose about one thousand over the whole lattice at $\lambda=3/2$. The threshold for $\Pr(T\le-27)$ needs $\lambda\approx0.1$, where it tolerates an error of only one or two units while the loss is about eight hundred. The method therefore cannot give that probability bound. [Derivation, programs and certificate records](https://github.com/the-omega-institute/trureturing-experiments/blob/f067772191e0582b881ad8bdaf4b50d29072f054/experiments/ch39-omega-research/replay/ch39-regge-zero-coupling-sign-certificate.md) · [Independent review](https://github.com/the-omega-institute/trureturing-experiments/blob/f067772191e0582b881ad8bdaf4b50d29072f054/experiments/ch39-omega-research/replay/ch39-regge-zero-coupling-sign-certificate-review.md)
