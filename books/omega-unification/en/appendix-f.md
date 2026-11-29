# Appendix F Finite-Spectrum Heat and Vacuum Ambiguities

Matching the full Euclidean gauge response constrains the short-time heat trace. In four dimensions, take minimally coupled complex scalars and Dirac fields in the same charged representation. Write $x=M_*^2/m^2\in[a,1]$ with $0<a<1$, and weight their spectra $S,D$ by their ultraviolet gauge slopes. Let the scalar reference $S_0$ have total slope one. With $h=z(1-z)$ and $r=p_E^2x/M_*^2$, the slope-normalized one-loop kernels subtracted at zero momentum are
$$
K_S(r)=3\int_0^1(1-2z)^2\log(1+rh)\,dz,\qquad K_D(r)=6\int_0^1h\log(1+rh)\,dz.
$$
Integration by parts using $[h(1-2z)]'=(1-2z)^2-2h$ gives $K_D=K_S+rK_S'$. If the responses match at every momentum, comparing Taylor coefficients and the common ultraviolet slope gives $\int f\,d(S_0-S)=\int (xf)'\,dD$ for polynomials. Approximating $f$ and its first derivative uniformly extends the identity to continuously differentiable $f$.

The Dirac gauge slope is four times the scalar slope, and its signed polarization count is minus twice the scalar count. Thus the heat trace is $H(t)=\int e^{-t/x}\,d(S-D/2)$, with moments $J_k=\int x^{-k}\,d(S-D/2)$. Taking $f=x^{-2}$ gives $J_2=\int x^{-2}\,dS_0+\tfrac12\int x^{-2}\,dD>0$. With a zero bare vacuum term and $u=M_*^2/Q^2$, integrating the uniform expansion $H(t)=J_0-J_1t+J_2t^2/2+O(t^3)$ gives
$$
V(u)=\int_u^\infty H(t)t^{-3}\,dt=\frac{J_0}{2u^2}-\frac{J_1}{u}+\frac{J_2}{2}\log(1/u)+O(1).
$$
The logarithmic coefficient is at least half the reference fourth mass moment in units of $M_*^4$, with a strict increase when $D\ne0$.

For a single-mass reference $S_0=\delta_1$, allow continuous spectral weights. Taking $f=1/x,1,\log x/x$ makes $\nu(dx)=x^{-1}S(dx)$ a probability measure and gives the conditions $\mathbb E_\nu X=1/3$ and $\mathbb E_\nu[-\log X]=2$ for $J_0=J_1=0$. The chord of $-\log x$ on $[a,1]$ bounds the second expectation by $\tfrac23[-\log a/(1-a)]$. This bound decreases with $a$, so cancellation requires $a\le b$, where $b\in(0,1/3)$ solves $-\log b=3(1-b)$. For any $a\le b$, set $w=2/[3(1-b)]$ and take $S=wb\delta_b+(1-w)\delta_1$ and $D=w\mathbf 1_{[b,1]}(y)\,dy$. These weights meet both moment conditions, and integrating $(yf(y))'$ from $b$ to $1$ verifies the full response match. The example requires a physical realization of the continuous spectrum. In the proper-time convention the sector's energy density is proportional to $-V$. The total vacuum energy still depends on other sectors, independent gravitational counterterms, absolute normalization, and the dynamical choice of cutoff scale. [Derivation and reproduction of the logarithmic bound and cancellation threshold](https://github.com/the-omega-institute/trureturing-books/issues/3410#issuecomment-7251919401)

**Heat readings at two cutoffs (hand derivation, `ARGUED`).** Take two finite spectra with positive real weights totaling $27$ each, zero bare vacuum term, and squared masses in $[1/2,4]$. The spectra can agree on the heat trace and its first four derivatives at inverse cutoff $1$ and on the heat trace and its first derivative at inverse cutoff $2$ while giving different $F(1)$. Distinct spectra must have nonzero weight differences at nine or more squared masses. The heat-trace difference has zeros of orders at least $1,5,2$ at $0,1,2$, respectively. An $m$-term exponential sum has at most $m-1$ real zeros counted with multiplicity. Dividing by one exponential and differentiating removes one term, and Rolle's theorem reduces the total zero count by at most one. With exactly nine masses in the difference, the zero at $2$ is double. The heat-trace difference has the same strict sign on $(1,2)$ and $(2,\infty)$, so its integral also differs.

Set $q=2/3$ and $z_i=1/2+i\log(3/2)$ for $0\le i\le8$. Use the coefficients of $X^i$ in the following expression as signed weight differences, and take the two parts of opposite sign as the two positive spectra.

$$
\frac{54P(X)}{P(-1)},\qquad P(X)=(X-1)(X-q)^5(X-q^2)^2.
$$

The coefficients alternate in sign in mass order, sum to zero and have absolute sum $54$. Substituting $X=q^u$ and multiplying by $e^{-u/2}$ gives a heat-trace difference that has the required zeros. Interval arithmetic gives an $F(1)$ gap of about $9.61477809808\times10^{-6}$ and a heat-trace gap at inverse cutoff $3$ of about $2.41679646941\times10^{-5}$. A single $F(1)$ reading with absolute error at most $4.8\times10^{-6}$ distinguishes this pair. For a reading of $H(3)$, an error of up to $1.2\times10^{-5}$ still distinguishes them. [Proof and reproduction](https://github.com/the-omega-institute/trureturing-books/issues/1958#issuecomment-7244653679)

**Four gauge-response derivatives in a bounded mass range (hand derivation).** Set the bare vacuum term to zero. Take minimally coupled complex scalars and Dirac fields in the same charged representation, with masses in $[M_*,2M_*]$. Allow arbitrary nonnegative real slope weights $S,D$, normalized to unit total ultraviolet slope, and set $x=M_*^2/m^2$. The one-loop Euclidean kernels average $\log(1+qx(1-y^2))$, where $q=Q^2/(4M_*^2)$, against $3y^2\,dy$ and $\tfrac32(1-y^2)\,dy$ on $[0,1]$, respectively. Integrating the derivative of $y(1-y^2)^{k+1}$ gives $\int_0^1(1-y^2)^{k+1}dy=2(k+1)\int_0^1 y^2(1-y^2)^kdy$. Thus matching the first four derivatives at zero momentum to a single scalar of mass $M_*$ requires $A_k=1$ for $1\le k\le4$, where $A_k=\int x^k\,dS+(k+1)\int x^k\,dD$ and $A_0=1$ fixes the slope. With $J_j=\int x^{-j}\,d(S-D/2)$, the heat trace is $J_0-tJ_1+t^2J_2/2+O(t^3)$. Integration against $t^{-3}dt$ gives the quartic, quadratic and logarithmic cutoff terms. Now set

$$
\begin{aligned}
P_S(x)&=(1-x)(4x-1)^2[x(60032x^2-113452x+54636)+2367],\\
P_D(x)&=(1-x)(4x-1)(4x-3)^2(75040x^2+2860x+263/2).
\end{aligned}
$$

Both polynomials are nonnegative on $[1/4,1]$. The quadratic in $P_S$ has a positive leading coefficient and a negative discriminant. Expanding under $J_0=J_1=J_2=0$ and $A_0=A_1=A_2=A_3=1$ gives

$$
0\le\int \frac{P_S(x)}{x^2}\,dS+\int \frac{P_D(x)}{x^2}\,dD=956632-960512A_4.
$$

Hence $A_4\le119579/120064<1$. The first three derivatives can match exactly while the vacuum contribution cancels at every positive cutoff. Take $S=\mu/3$, $D=2\mu/3$, with $\mu$ assigning weights $1/2\pm\sqrt{70}/100$ to $x_\pm=5/9\pm2\sqrt{70}/63$, using matching signs. The mean is $3/5$, and the node equation $x^2-10x/9+5/21=0$ gives the second and third moments $3/7$ and $1/3$. Thus $A_1=A_2=A_3=1$ and $S-D/2=0$. A microscopic model still has to realize the spectrum with whole numbers of fields and account for the finite vacuum contributions from other sectors. [Reproduction of the two-mass match](https://github.com/the-omega-institute/trureturing-books/issues/3410#issuecomment-7252060770)

**Sharp bounds and whole-field spectra (exact algebraic certificates).** Sharpening the simple certificate above on $[1/4,1]$, the maximum of $A_4$ under $J_0=J_1=J_2=0$ and $A_0=A_1=A_2=A_3=1$ (canceling the three vacuum divergences rather than requiring $S-D/2=0$) lies in $(0.99516028078018428,0.99516028078018430)$. The exact value is attained by a two-atom scalar spectrum and a three-atom Dirac spectrum. A polynomial dual vanishes exactly at their respective atoms. The largest feasible lower endpoints for $K=3,4,5$ are $a_*(3)\approx0.2937683658129973$, $a_*(4)\approx0.2253413373913699$, and $a_*(5)\approx0.1707057535693315$, with exact algebraic specifications. The minimum upper mass in units of $M_*$ is $a_*(K)^{-1/2}$. [#3625](https://github.com/the-omega-institute/trureturing-books/issues/3625#issuecomment-7255233460)

Counting minimally coupled complex scalars and Dirac fermions in the same charged representation with slopes normalized to unit total slope, for $K=1,2,3$ the minimum whole-field counts $(N_S,N_D)$ are respectively $(2,1),(4,2),(6,3)$, both on $(0,1]$ and on $[1/4,1]$. Arbitrary nonnegative slope weights allow every finite $K$ with sufficiently small positive $a$. The feasible endpoint tends to zero as $K$ increases, and full-response matching on a fixed positive mass interval forces $J_2>0$. [#3625](https://github.com/the-omega-institute/trureturing-books/issues/3625#issuecomment-7255233460)

**Four derivatives with whole fields (CERT).** At $K=4$ the minimum whole-field counts are $(N_S,N_D)=(8,4)$ on both $(0,1]$ and $[1/5,1]$. The witness has least node in $(0.20196732024853692,0.20196732024853693)$. At the sharp continuous endpoint $a_*(4)$ the matching weights are unique and one scalar slope weight is irrational. Thus no finite whole-field spectrum achieves that endpoint. [#3663](https://github.com/the-omega-institute/trureturing-books/issues/3663#issuecomment-7256995468)

**Decay of the critical endpoint (PROVED / CERT).** For $m=\lceil(K+1)/2\rceil$ and $n=\lfloor(K+2)/2\rfloor$, positive quadrature and a Chebyshev polynomial give $3/[2m(m+3/2)]\le a_*(K)<16/n^2$. The decay order is $a_*(K)=\Theta(K^{-2})$ (the leading constant and existence of the limit of $K^2a_*(K)$ remain open). Algebraic certificates isolate $a_*(6)\approx0.1371095528306655$, $a_*(7)\approx0.1094686295067939$ and $a_*(8)\approx0.0911739200213042$. [#3663](https://github.com/the-omega-institute/trureturing-books/issues/3663#issuecomment-7256995468)

**An exceptional inverse cutoff for eight positive squared masses (hand derivation, `ARGUED`).** Set the bare vacuum term to zero and fix eight squared masses $z_i=1/2+i\log(3/2)$, $0\le i\le7$, in $[1/2,4]$. Take the same known total weight in both spectra. Measure derivatives of $H$ of orders $0$ through $4$ at inverse cutoff $1$ and one later heat value $H(v)$, $v>1$. On this fixed grid, adding $F(1)$ determines the layer weights uniquely except at one location $v_*$. There, two spectra of positive real weights, each occupying four layers and totaling $27$, can match all seven readings exactly.

Put $q=2/3$. The differences in layer weights are the coefficients of a polynomial $P$ of degree at most seven, and the heat difference is $e^{-t/2}P(q^t)$. Matching total weight and the six heat readings gives roots of multiplicities $1,5,1$ at $1,q,q^v$, respectively. Thus $P$ is a multiple of $(X-1)(X-q)^5(X-q^v)$. The coefficients alternate in sign, and scaling their positive and negative parts by the same factor gives the two spectra. Define
$$
w(t)=e^{-t/2}(1-q^t)(q-q^t)^5t^{-3},\qquad
q^{v_*}=\frac{\int_1^\infty q^t w(t)\,dt}{\int_1^\infty w(t)\,dt}.
$$
The vacuum difference before normalization is the integral of $w(t)(q^t-q^v)$. Since $w(t)>0$ for $t>1$, the weighted mean lies strictly between $0$ and $q$, so exactly one $v_*>1$ gives a zero vacuum difference. The interval calculation gives $3.82669826089805<v_*<3.82669826089806$. At this cutoff the two spectra of weight $27$ differ in $H'(v_*)$ by about $3.36719\times10^{-4}$. A single slope reading with absolute error at most $1.68\times10^{-4}$ distinguishes this pair. [Derivation, interval calculation and independent quadrature](https://github.com/the-omega-institute/trureturing-books/issues/1958#issuecomment-7244969059)

Replacing the fixed $q=2/3$ grid above by the varying eight-layer grid $z_i=1/2-i\log q$ ($0\le i\le7$), the same eight-layer identity holds for every $0<q<1$. The exceptional cutoff $v_*(q)$ is smooth and strictly increasing in $q$. With $h=-\log q$ and $I=\int_1^\infty e^{-t/2}t^{-3}\,dt$, one has $v_*(q)=1+(\log h+\log(6e^{1/2}I))/h+O(h^{-2})$ as $q\downarrow0$. [#3625](https://github.com/the-omega-institute/trureturing-books/issues/3625#issuecomment-7255233460)

As $q\uparrow1$, the limit is $(686e^{-1/2}-E_1(1/2))/(67e^{-1/2}+11E_1(1/2)/2)$, with $E_1(1/2)=\int_{1/2}^\infty e^{-t}\,dt/t$. The eight layers lie in $[1/2,4]$ when $h\le1/2$. [#3625](https://github.com/the-omega-institute/trureturing-books/issues/3625#issuecomment-7255233460)

In the one-loop two-point response, take complex scalars and Dirac fermions in a common representation, with positive slope weights $dS,dD$ and masses $M_*\le m\le2M_*$. Write $y=m^2/M_*^2\in[1,4]$ and impose $J_0=\int(dS-dD/2)=0$ and $J_1=\int y(dS-dD/2)=0$. At $q=Q^2/(4M_*^2)>0$, compare $c_0+WF(q)$ with the known unit-slope pure scalar $K_S(q)$ of mass $M_*$. Here $F$ is the spectrum's response per unit total slope, $W=\int(dS+dD)>0$. The minimum is two exact readings when $W=1$ and $c_0=0$ are known, three when either is free, and four when both are free.

The scalar and Dirac kernels integrate $\log(1+qt)$ against $s(t)=3\sqrt{1-t}/2$ and $d(t)=3t/(4\sqrt{1-t})$ on $(0,1)$, respectively, at mass $M_*$. A single balanced mass with $x=1/y$ and slope fractions $1/3,2/3$ instead gives the density $h_x(t)=1/(2x\sqrt{1-t/x})$ on $(0,x)$. At $x=1/4$, $s<h_x$ on the common support and the excess lies to the right. At $x=1$, $s/h_1=3(1-t)$ decreases. The endpoint responses therefore bracket each reference value and each increment, since the log and the increment of the log both increase with $t$. They also bracket the fraction of the total increment contributed by the first of two adjacent intervals. Indeed, writing $F_p(q)=\int\log(1+qt)p(t)\,dt$ and $k_q(t)=t/(1+qt)$ gives

$$
(\log F_p')'=-\frac{\int k_q^2p}{\int k_qp}.
$$

Weighting by $k_q$ and normalizing preserves the endpoint comparisons. At $x=1/4$ the normalizing integral is larger for $s$, and at $x=1$ the density ratio still decreases. Thus $F_s'/F_{h_{1/4}}'$ decreases and $F_s'/F_{h_1}'$ increases. Averaging these ratios on the adjacent intervals with the denominator derivative as weight gives the bracket for the increment fraction. Varying $x$ continuously can therefore match one value, two values with a free offset, or three values by matching the fraction and fitting the endpoints with a positive scale and an offset. To match two positive readings with only the scale free, use the shared zero at $q=0$ as the first endpoint.

For separation, take successive readings at $q_i=2^iT$, starting at $i=0$, with $T=10^8$. Write $r=\mathbb E_S y=\mathbb E_D y$ and $\mathbb E=(\mathbb E_S+2\mathbb E_D)/3$, with each species expectation normalized separately. Integrating the kernels gives

$$
F(q)=\log q+A+\frac{B\log q+C}{q}+R(q),\qquad |R(q)|\le\frac{16(\log q+5)}{q^2},
$$

where $A=2\log2-2-\mathbb E\log y$, $B=r/2$ and $C=(\log2+1/2)r-\mathbb E_S(y\log y)/2$. The reference coefficients $A_*,B_*,C_*$ are $2\log2-8/3,3/2,3\log2-3/2$. On this grid the difference of readings has the form $a+bi+2^{-i}(P+iZ)$ up to the bounded remainders, where $b=(W-1)\log2$, $TP=(WB-B_*)\log T+WC-C_*$ and $TZ=(WB-B_*)\log2$. With a known zero point, the first reading and a first difference, or a second difference if $W$ is free, constrain $A,B$ to be near the reference values. Yet $\mathbb E\log y\ge(r-1)\log4/3$ keeps $A$ too small when $B$ is near $3/2$. With a free zero point, two first differences for known $W$, or two second differences for free $W$, constrain $P,Z$ separately. The bound $y\log y\le y\log4$ gives $(WC-C_*)-(WB-B_*)\ge3(1-\log2)$, which excludes an exact match. Applying the reading counts requires identifying the physical species and weights and setting the absolute vacuum term independently. [One-loop kernels and reproduction of the reading counts](https://github.com/the-omega-institute/trureturing-books/issues/3410#issuecomment-7252352222)

**Separating the spectra with one fixed reading (`ARGUED`).** Set the bare vacuum term to zero and compare positive real-weight spectra, each of total weight $27$, on nine squared masses $z_i=1/2-i\log q$ with $q=2/3$ and $0\le i\le8$. Fix the heat derivatives through order four at inverse cutoff $1$ and the heat values at two distinct inverse cutoffs $v_1,v_2>1$. Write $r<y$ for the two values of $q^{v_j}$. If distinct spectra agree on these readings, their heat difference is proportional to $e^{-t/2}P(q^t)$, where $P(X)=(X-1)(X-q)^5(X-r)(X-y)$. Normalizing the positive and negative parts of the alternating coefficients separately to total weight $27$ gives a five-layer spectrum and a four-layer spectrum.

Let $m,b$ be the first two moments of $q^t$ under the density proportional to $e^{-t/2}(1-q^t)(q-q^t)^5t^{-3}$ on $t>1$. The spectra also agree on $F(1)$ exactly when $(r-m)(y-m)=-(b-m^2)$. At the fixed inverse cutoff $v_m=\log m/\log q$, the quadratic factor thus equals the negative variance. Since $P(1)=0$, the positive coefficients sum to $P(-1)/2=(1+q)^5(1+r)(1+y)$. Take the positive and negative coefficient parts of $P$ as two spectra with disjoint supports and normalize each to total weight $27$. Their absolute heat-trace gap at $v_m$ is
$$
G(r,y)=\frac{27e^{-v_m/2}(1-m)(q-m)^5(b-m^2)}
{(1+q)^5(1+r)(1+y)}.
$$
The larger root ranges over $b/m<y<q$, and its partner $r=m-(b-m^2)/(y-m)$ increases strictly with $y$. The gap therefore has a sharp infimum as $y\uparrow q$, approximately $2.8898756284\times10^{-5}$. One heat measurement at decimal inverse cutoff $3.82669826089806$ with absolute error at most $1.44\times10^{-5}$ distinguishes every pair with this normalization and disjoint supports. If a fraction $1-\theta$ of each spectrum is a common background ($0<\theta\le1$), both the heat-trace gap and the guaranteed error tolerance scale by $\theta$. This reading uses the proper-time heat trace. The order-33 readings in Chapter 13 use winding-phase derivatives. [Derivation, interval certificate and independent quadrature](https://github.com/the-omega-institute/trureturing-books/issues/1958#issuecomment-7246161859)

**Fixed cutoff maximizing the worst-case heat-trace gap (hand derivation).** In the normalized family above, let $a=b/m$ and $c=(qm-b)/(q-m)$, so $0<c<m<a<q$. As $y$ increases from $a$ to $q$, $r$ increases strictly from $0$ to $c$. Where should the next heat-trace measurement be made to maximize the infimum gap over the family? Put $x=q^t$, $S=r+y$ and $\alpha=-1/(2\log q)$. By $ry=mS-b$ and the normalization above, for $c<x<a$ the absolute heat-trace gap is

$$
\frac{27 x^\alpha(1-x)(q-x)^5}{(1+q)^5}
\frac{b-x^2+(x-m)S}{1-b+(1+m)S}.
$$

The derivative of the second fraction with respect to $S$ has the sign of $(1+m)x-(m+b)$. To the left and right of $x_*=(m+b)/(1+m)$, the infimum gap is therefore given by the limiting root pairs $(c,q)$ and $(0,a)$, respectively. Their limiting gap functions are

$$
\begin{aligned}
G_-(x)&=\frac{27x^\alpha(1-x)(q-x)^6(x-c)}{(1+q)^6(1+c)},\\
G_+(x)&=\frac{27x^{\alpha+1}(1-x)(q-x)^5(a-x)}{(1+q)^5(1+a)}.
\end{aligned}
$$

At $x_*$, interval arithmetic gives logarithmic derivatives of about $18.29096$ and $-23.81991$, respectively. Each logarithm is a sum of logarithms of positive affine factors and a positive multiple of $\log x$, so it is strictly concave. The infimum thus increases strictly up to the intersection and decreases strictly after it. For $0<x\le c$ or $a\le x\le q$, an admissible root can equal or approach $x$, giving zero infimum. If heat readings are also allowed at $0<t<1$, so $q<x<1$, the limiting roots $(c,q)$ already give an upper bound $|G_-(x)|$ on the infimum. Using $x^\alpha\le1$ and $x-c\le1-c$ and maximizing $(1-x)(x-q)^6$ on $[q,1]$ gives

$$
|G_-(x)|\le\frac{27(1-c)6^6(1-q)^7}{7^7(1+q)^6(1+c)}<2.243\times10^{-5}.
$$

Thus even among all positive inverse cutoffs, the unique optimal location is $t_*=\log x_*/\log q$. At the intersection the original fraction is independent of $S$, so every normalized pair has the same gap. At the decimal inverse cutoff $3.71386466244759$, the gap is approximately $3.6373572454\times10^{-5}$, an improvement of about $25.87\%$ over the worst-case gap at $x=m$. One heat-trace measurement with absolute error at most $1.81\times10^{-5}$ therefore distinguishes every such normalized pair. [Hand derivation, interval certificate and independent integral check](https://github.com/the-omega-institute/trureturing-books/issues/1958#issuecomment-7246713781)

Write $R=(qm-b)/(q-m)$ and $Y=b/m$. On the nine-mass, two-cutoff locus (allowing the two earlier cutoffs to vary across pairs), a fixed additional heat reading at $v>1$ separates every distinct pair precisely when $q^v\in[R,Y]$. Outside that interval some pair agrees at the additional cutoff. Inside the open interval the disjoint normalized pairs have a positive uniform gap. At either endpoint each pair is separated, with zero infimum of the gaps. [#3625](https://github.com/the-omega-institute/trureturing-books/issues/3625#issuecomment-7255233460)

For $q=2/3$ the fixed reading maximizing the guaranteed gap has inverse cutoff in $(3.71386466244758,3.71386466244760)$. Its guaranteed gap is about $3.63735724535\times10^{-5}$ for the disjoint spectra of total weight $27$. [#3625](https://github.com/the-omega-institute/trureturing-books/issues/3625#issuecomment-7255233460)

## Trace budgets and crossing scales for independently variable masses {#sec-ou-appf-trace-budgets}

Now allow the heavy masses of a finite spectrum to vary independently. At each mass take nonnegative integer copies of whole complex-scalar and vectorlike Dirac blocks in the $L,R,H,C$ representations of [@def-ou-ch05-kinetic-trace]. Each complex scalar and each Weyl constituent counts once in the internal trace, so a Dirac field counts twice. Use the central inputs of §4.1, including $\alpha_s(M_Z)=0.118$, with continuous sharp one-loop matching and equal heavy thermal traces at every cutoff.

In a finite spectrum, the spin content can balance at each mass while the masses vary independently. Use the central inputs of §4.1, including $\alpha_s(M_Z)=0.118$, and integer numbers of complex scalar or vectorlike Dirac copies of the whole blocks $L,R,H,C$ in [@def-ou-ch05-kinetic-trace]. Impose a $1\,\mathrm{TeV}$ mass floor, equal heavy thermal traces at every cutoff, and continuous sharp one-loop threshold matching. With the crossing scale free, the smallest common total trace at zero inverse cutoff that permits a three-way crossing is $4$.

Subtract the color inverse coupling from the other two. Resolve the heavy contribution required for a crossing along the projected $L$ and $H$ directions, with signed exposures $x(T),y(T)$ at $T=\log(Q/M_Z)$. The thermal exponentials at distinct masses are linearly independent. At each mass, the scalar count plus twice the Dirac count must therefore agree within each of the pairs $L,R$ and $H,C$. If the two pairs can supply at most $k,j$ net Dirac copies, the total trace is at least $4k+j$. Above the floor, each copy contributes at most $c(T)=2[T-\log(1\,\mathrm{TeV}/M_Z)]/3$ to its signed exposure in absolute value. Through the mass floor, the heavy exposures are zero while the required $y$ is still positive.

With a trace of at most $4$, the case $k=0$ forces a crossing at the zero of $x(T)$. Writing $a_i=A_i(M_Z)$ gives

$$
T_x=\frac{2\pi(5a_1-3a_2-2a_3)}{44},
\qquad 3c(T_x)<y(T_x)<4c(T_x).
$$

Thus $j=4$ is necessary. The case $k=1$ forces $j=0$ and a crossing at the zero $T_y$ of $y(T)$, where $x(T_y)>c(T_y)$. Four $H$ Dirac doublets and eight $C$ complex scalar triplets at the common mass $Q_x\exp[-3y(T_x)/8]$ supply exactly $y(T_x)$. The threshold lies in $(17.44,17.45)\,\mathrm{TeV}$. The crossing energy $Q_x=M_Ze^{T_x}$ lies in $(5.014,5.015)\times10^{13}\,\mathrm{GeV}$ and the common inverse coupling lies between $33$ and $34$. [Derivation and rational interval replay](https://github.com/the-omega-institute/trureturing-books/issues/3191#issuecomment-7248959691)

Prescribing the crossing scale changes the minimum total trace. Use the low-energy electroweak inputs of §4.1 and take $\alpha_s(M_Z)\in[0.117,0.119]$. In the continuously matched one-loop step-threshold model, fix the crossing at $Q=M_Z e^{30}$. Allow integer numbers of complex scalar and vectorlike Dirac copies of the four whole blocks $L,R,H,C$ in [@def-ou-ch05-kinetic-trace], with every heavy mass at least $1\,\mathrm{TeV}$. If the three heavy thermal traces agree at every cutoff, their common total at zero inverse cutoff is at least **9**, and this minimum is attained.

The exponentials for distinct masses are linearly independent. The two trace differences against color then force equal trace counts for $L,R$ and for $H,C$ at each mass. Multiply the Dirac count differences at each mass by $\frac23\max(0,\log(Q/m))$ and sum to obtain $x$ for $L$ minus $R$ and $y$ for $H$ minus $C$. The crossing equations in the two directions $(-3/5,1)$ and $(3/10,1/2)$ require $21<x<23$ and $-10<y<-6$. The mass floor caps the contribution of one net Dirac copy at less than $56/3$. The $L$ excess therefore needs capacity for at least two Dirac copies, and the $C$ excess for at least one. They occupy four and two trace copies respectively, costing at least $2\cdot4+\frac12\cdot2=9$ in each common trace.

Put two $L$ Dirac sets and four $R$ complex scalar sets at mass $Qe^{-3x/4}$, and two $H$ complex scalars and one $C$ Dirac triplet at $Qe^{3y/2}$. Both masses exceed the floor and can be chosen for each strong input in the interval. The common inverse coupling lies in $(29,32)$. A single mass at the minimum trace would give $x=2|y|$, outside the required exposure range. The two adjustable thresholds show how equal traces at each mass can coexist with differential running. [Derivation and rational interval replay](https://github.com/the-omega-institute/trureturing-books/issues/3165#issuecomment-7248497265)

First impose a $1\,\mathrm{TeV}$ mass floor. The crossing at a trace budget of $4$ is near $5.014\times10^{13}\,\mathrm{GeV}$. The earliest crossing moves below that scale once the common trace budget reaches $8$ per gauge factor. Writing $a_i=A_i(M_Z)$ and $f=\log(1\,\mathrm{TeV}/M_Z)$, the earliest crossing at budget $8$ satisfies

$$
\log(Q_8/M_Z)=\frac{2\pi(5a_1+3a_2-8a_3)+8f}{75},
\qquad Q_8\in(3.696,3.697)\times10^{13}\,\mathrm{GeV}.
$$

After subtracting the color inverse coupling, an earlier crossing needs negative signed exposure from the $R$ side and positive exposure from the $H$ side. Trace equality at each mass means that one net $L/R$ Dirac copy costs at least $4$ trace units and one net $H/C$ copy costs at least $1$. A budget below $8$ therefore leaves room for at most $3$ copies of the second kind after paying for the first. Even placing all three at the floor gives too little exposure. At budget $8$, all four $H$ Dirac doublets must sit at $1\,\mathrm{TeV}$ alongside eight $C$ complex scalar triplets. One $R$ Dirac set and two $L$ complex scalar sets supply the other exposure at a common threshold in $(1.290,1.292)\times10^{12}\,\mathrm{GeV}$. This finite spectrum crosses at $Q_8$ with common inverse coupling in $(32,32.1)$. [Derivation and rational interval replay](https://github.com/the-omega-institute/trureturing-books/issues/3207#issuecomment-7249129239)

Now raise the trace budget to nine while keeping the mass floor fixed. Use the central electroweak inputs of §4.1 and $\alpha_s(M_Z)=0.118$. Take integer numbers of complex scalar or vectorlike Dirac copies of the whole blocks $L,R,H,C$ in [@def-ou-ch05-kinetic-trace], with every heavy mass at least $1\,\mathrm{TeV}$. Require the three heavy thermal traces to agree at every cutoff and their common total at zero inverse cutoff to be at most $9$. In the continuously matched sharp one-loop model, write $a_i=A_i(M_Z)$ and $f=\log(1\,\mathrm{TeV}/M_Z)$. The earliest crossing has log scale

$$
T_* = \frac{2\pi(5a_1+3a_2-8a_3)+10f}{77},
\qquad 26.0960<T_*<26.0961.
$$

Taking differences removes the common reading. Resolve the two differences against color along the $L$ minus $R$ and $H$ minus $C$ directions. The signed exposures $x(T),y(T)$ required for a crossing have slopes $22/3$ and $-67/3$ in $T=\log(Q/M_Z)$. At each mass, thermal equality balances the scalar-plus-twice-Dirac counts within each pair of blocks. If the pairs have capacity for $k,j$ net Dirac copies, the trace budget gives $4k+j\le9$. For $T\ge f$, each copy contributes at most $c=2(T-f)/3$. Below the mass floor all heavy exposure vanishes while the required $y$ is still positive. At $T_*$ the required values obey $-c<x<0$ and $y=5c$. At an earlier scale $x$ is still negative, which rules out $k=0$. The choices $k=1,2$ allow at most $j=5,1$, respectively, and both fail since $y>5c$.

Place five $H$ Dirac doublets and ten $C$ complex scalar triplets at the mass floor. Place one $R$ Dirac set and two $L$ complex scalar sets at $Q_*e^{3x(T_*)/2}$. The thresholds supply exactly the required exposures and the total trace is $9$ per factor. The common inverse coupling lies in $(27,30)$ at $Q_*=M_Ze^{T_*}\in(1.96,1.97)\times10^{13}\,\mathrm{GeV}$. [Derivation and rational interval replay](https://github.com/the-omega-institute/trureturing-books/issues/3176#issuecomment-7248666278)

When the masses can vary independently, the mass floor controls whether extra trace can move the crossing to lower energy. Use the central inputs of §4.1 with $\alpha_s(M_Z)=0.118$, integer copies of the whole $L,R,H,C$ blocks in [@def-ou-ch05-kinetic-trace], equal heavy thermal traces at every cutoff, and continuous sharp one-loop matching. Let $m\ge M_Z$ be the floor. Take as reference the scale $Q_x\in(5.014,5.015)\times10^{13}\,\mathrm{GeV}$ where the required net $L/R$ exposure vanishes. With trace at most $8$ per gauge factor, a crossing strictly below $Q_x$ exists exactly when $m<m_\star$, where $m_\star\in(17444.94,17444.95)\,\mathrm{GeV}$. The earliest crossing $Q_8$ then satisfies

$$
\frac{Q_8}{Q_x}=\left(\frac{m}{m_\star}\right)^{8/75}.
$$

Subtracting the color inverse coupling removes the common contribution. Crossing below $Q_x$ requires net exposure from both the $R$ and the $H$ sides. Once $L/R$ uses at least $4$ trace units, $H/C$ can supply at most four net Dirac exposures, maximized when all four masses sit at the floor. The critical floor makes this maximum equal to the exposure required at $Q_x$. Below it, put four $H$ Dirac doublets and eight $C$ complex scalar triplets at the floor, then tune the shared mass of one $R$ Dirac set and two $L$ complex scalar sets to reach the earliest crossing. At the critical floor, that second mass reaches $Q_x$. The $H/C$ fields alone then give a crossing at $Q_x$ with trace $4$. At a floor of $10\,\mathrm{TeV}$, $Q_8\in(4.72,4.73)\times10^{13}\,\mathrm{GeV}$. [Derivation and rational interval replay](https://github.com/the-omega-institute/trureturing-books/issues/3229#issuecomment-7249430140)

At budget $8$ per gauge factor, how does the maximum mass floor depend on allowing any crossing or requiring a later crossing? Set $t=\log(Q/M_Z)/(2\pi)$ and $f=\log(m/M_Z)/(2\pi)$, where $Q$ is the crossing scale and $m\ge M_Z$ is the mass floor. Equality of the finite thermal traces forces each pair to balance at each distinct mass. Subtract the color inverse coupling from each of the other two. The matching conditions then require net Dirac exposures

$$
x=\frac{22}{3}(t-t_x),\qquad y=\frac{67}{3}(t_y-t),
$$

where $t_x<t_y$ are the zeros of the $L/R$ and $H/C$ exposures. The reference scale $Q_x\approx5.0145\times10^{13}\,\mathrm{GeV}$ corresponds to $t_x$. When both exposures are nonzero, $L/R$ uses at least $4$ trace units and can supply only one net Dirac exposure. This leaves at most four for $H/C$, each bounded by $2(t-f)/3$. Thus for $t_x<t<t_y$,

$$
f\le\min\left\{t-11(t-t_x),\ t-\frac{67}{8}(t_y-t)\right\}.
$$

The first term decreases and the second increases. The largest floor occurs where they meet. To attain it, put one $L$ Dirac set, two $R$ complex scalar sets, four $H$ Dirac doublets and eight $C$ complex scalar triplets together at the floor. They cross in $(1.54315,1.54316)\times10^{14}\,\mathrm{GeV}$. At $t_y$, even assigning the full trace to $L/R$ gives a maximum floor in $(4.14969,4.14970)\times10^8\,\mathrm{GeV}$. Beyond $t_y$, the first term keeps decreasing. The largest floor for a crossing strictly above $Q_x$ therefore lies in $(6.58248,6.58249)\times10^8\,\mathrm{GeV}$.

Below $t_x$, the second term still bounds the floor and is strictly smaller than its value at the intersection. At $Q_x$ itself, the required $L/R$ exposure vanishes and all eight trace units can go to $H/C$. Placing eight $H$ Dirac doublets and sixteen $C$ complex scalar triplets at the same mass attains the largest floor for any crossing, in $(9.35292,9.35293)\times10^8\,\mathrm{GeV}$. For floors above the limit for later crossings and at or below this value, every crossing occurs at $Q_x$. Since the inverse couplings run linearly in $t$ between sharp thresholds, checking the endpoint readings verifies positive running for each attaining spectrum. [Written derivation and rational interval replay](https://github.com/the-omega-institute/trureturing-books/issues/3270#issuecomment-7250110285)

**Separated crossing intervals under nine trace units (hand derivation).** Raise the common trace budget to $9$. In the inverse-coupling differences against color, the balanced $L/R$ and $H/C$ sectors supply independent net exposures. Pairing one Dirac block with two opposite complex scalar blocks at the same mass costs $4$ trace units in the first sector and $1$ in the second. Write $t=\log(Q/M_Z)/(2\pi)$ and $f=\log(m/M_Z)/(2\pi)$, where $m$ is the common mass floor. Set $a_i=A_i(M_Z)$, $t_x=(5a_1-3a_2-2a_3)/44$ and $t_y=(5a_1+3a_2-8a_3)/67$. A crossing at either scale needs exposure from just one sector, $H/C$ at $t_x$ and $L/R$ at $t_y$.

Write $\delta=t_y-t_x>0$, $d=(t_x-f)/\delta$ and $z=(t-t_x)/\delta$. With capacities of $k,j$ pairs, a crossing requires $4k+j\le9$, $11|z|\le k(z+d)$ and $67|1-z|\le2j(z+d)$. On $0\le d\le6$ there are no crossings at $z<0$. The point $z=0$ is attainable exactly when $d\ge67/18$. The other crossings come from the two maximal mixed allocations $(k,j)=(1,5)$ and $(2,1)$, whose intervals in $z$ are

$$
\left[\frac{67-10d}{77},\frac{d}{10}\right],
\qquad
\left[\frac{67-2d}{69},\min\!\left(\frac{2d}{9},\frac{67+2d}{65}\right)\right].
$$

An interval is empty if its left endpoint exceeds its right endpoint. The two intervals first appear at $d=670/177$ and $d=201/52$. The first always ends at or below $3/5$, and the second always begins at or above $55/69$. The second at $d=9/2$ touches $z=1$ and then extends above it, where the $H/C$ pair switches from an $H$ Dirac block to a $C$ Dirac block. Every point of either interval is attained. Setting the normalized log masses of the two sets of pairs to $t-11|t-t_x|/k$ and $t-67|t-t_y|/(2j)$ gives exactly the exposures required, with all three inverse couplings above $8$ along the flow. For example, at a floor of $2\times10^8\,\mathrm{GeV}$ the two crossing intervals are approximately $[9.59\times10^{13},1.74\times10^{14}]\,\mathrm{GeV}$ and $[4.37\times10^{14},7.94\times10^{14}]\,\mathrm{GeV}$, alongside the isolated crossing at $z=0$. The largest floor for any crossing is about $3.13634\times10^9\,\mathrm{GeV}$. For a crossing strictly later than $z=0$ it is about $2.66178\times10^9\,\mathrm{GeV}$. In the fixed arc tower above, the two-loop inputs include the arc geometry. [Written derivation and rational interval checks](https://github.com/the-omega-institute/trureturing-books/issues/3307#issuecomment-7250365538)

**An isolated crossing in a finite mass band (hand calculation).** The heaviest mass in a balanced spectrum can constrain where the couplings meet. Use the central inputs of §4.1 and continuous sharp one-loop running, with finitely many whole $L,R,H,C$ blocks of mass at least $2\times10^8\,\mathrm{GeV}$. Count each complex scalar or Weyl field once in the internal trace. Require the three heavy thermal traces to agree at every cutoff with a common total of at most $9$. Take inverse-coupling differences against color. Balance at each mass leaves the difference in Dirac counts as the source of differential running in each sector. One signed pair consists of a Dirac block and two opposite complex scalar blocks of the same mass. An $L/R$ pair spends $4$ trace units and an $H/C$ pair spends $1$.

Set $a_i=A_i(M_Z)$, $t=\log(Q/M_Z)/(2\pi)$, $t_x=(5a_1-3a_2-2a_3)/44$, $t_y=(5a_1+3a_2-8a_3)/67$, $\delta=t_y-t_x$ and $z=(t-t_x)/\delta$. On $19/20\le z\le21/20$, the mass floor limits the exposure of a single $L/R$ pair, so two pairs with $L$ Dirac blocks are required. Their mean normalized log mass is $t-(11/2)z\delta$. Equal masses make the heavier of the two as light as possible. The trace budget has room for at most one $H/C$ pair. For $z\ne1$, this pair uses an $H$ Dirac block at $z<1$ and a $C$ Dirac block at $z>1$. The crossing fixes its normalized log mass at

$$
t-(67/2)|1-z|\delta .
$$
This mass is higher than that of the two equal $L/R$ pairs, so it gives the attained minimum for the heaviest mass.

At $z=1$, the required $H/C$ exposure vanishes. Omitting that pair gives a heaviest mass of about $4.14969\times10^8\,\mathrm{GeV}$. From either side, the minimum approaches the crossing scale $M_Ze^{2\pi t_y}\approx6.75468\times10^{14}\,\mathrm{GeV}$. Across the entire window, only $z=1$ allows every heavy mass to lie below $10^{12}\,\mathrm{GeV}$. [Written derivation and rational interval replay](https://github.com/the-omega-institute/trureturing-books/issues/3358#issuecomment-7250912775)

**Continuity of the heavy-mass ceiling (hand calculation).** Level-by-level trace equality also constrains the largest mass in a finite spectrum. Use the central inputs of §4.1 and continuous sharp one-loop matching. Allow whole $L,R,H,C$ blocks with masses at least $2\times10^8\,\mathrm{GeV}$ and require the three heavy thermal traces to agree at every cutoff. Subtract the color inverse coupling from the other two and write $t=\log(Q/M_Z)/(2\pi)$. The two differences determine the zeros $t_x,t_y$ of the required $L/R$ and $H/C$ exposures, respectively. Put $\delta=t_y-t_x$ and $z=(t-t_x)/\delta$, and let $f$ be the normalized log mass of the floor.

Throughout $19/20\le z\le21/20$, two sets of one $L$ Dirac block and two $R$ scalars use $8$ common trace units. A single set supplies too little exposure. Giving both sets the same mass minimizes the heavier one, with normalized log mass $t-(11/2)z\delta$. A trace cap of $9$ leaves room for just one $H/C$ set. For $z\ne1$ its mass approaches the crossing scale as $z\to1$, and at $z=1$ the spectrum can omit it.

A trace cap of $10$ allows two $H/C$ sets of opposite sign, each costing one trace unit. The positive set has one $H$ Dirac block and two $C$ scalars. The negative set swaps $H$ and $C$. Place the set with the required sign at the floor and raise the normalized log mass of the other by $(67/2)|1-z|\delta$. That separation supplies the net exposure. For nonzero net exposure, a single set or two of the same sign put at least one mass above the ceiling of this construction. The minimum possible heaviest normalized log mass at each target $z$ is therefore

$$
\max\bigl\{t-(11/2)z\delta,\ f+(67/2)|1-z|\delta\bigr\}.
$$

The ceiling is continuous at $z=1$. The interval where the $L/R$ mass sets the ceiling has endpoints in $(0.99032,0.99033)$ and $(1.00738,1.00739)$, respectively. If the spectrum may vary with the target, the least fixed mass ceiling that covers the entire window lies in $(1.55,1.57)\times10^{10}\,\mathrm{GeV}$. A ceiling of $10^{12}\,\mathrm{GeV}$ thus permits the full window at $10$ trace units. At $9$ trace units it permits only $z=1$. [Derivation and rational interval replay](https://github.com/the-omega-institute/trureturing-books/issues/3374#issuecomment-7251131460)

**The common trace budget and the heaviest threshold (hand calculation).** Release the mass constraints of the [arc tower](ch05-kinetic-trace-and-uv-ceilings.md#sec-ou-ch05-s03) while keeping the three heavy thermal traces equal at every cutoff. Use the central inputs of §4.1, continuous sharp one-loop matching, and whole $L,R,H,C$ blocks with a mass floor of $2\times10^8\,\mathrm{GeV}$. Take differences against color and write $a_i=A_i(M_Z)$ and $t=\log(Q/M_Z)/(2\pi)$. The required exposures in the two directions vanish at $t_x=(5a_1-3a_2-2a_3)/44$ and $t_y=(5a_1+3a_2-8a_3)/67$, respectively. Put $\delta=t_y-t_x$ and $z=(t-t_x)/\delta$, and let $f$ denote the normalized log mass of the floor.

In $19/20\le z\le21/20$, the crossing requires at least two sets of one $L$ Dirac block balanced by two $R$ scalars, spending $8$ trace units. Equal masses minimize the heavier one, whose normalized log mass is then $w_L=t-(11/2)z\delta$. Let $D=(67/2)|1-z|$ be the magnitude of the required $H/C$ exposure after dividing out the common factor. Each $H/C$ set uses one Dirac block and two scalars of the opposite type and spends $1$ trace unit. Place the set of the required sign at the floor and its opposite at normalized log mass $f+\delta D$. The difference in their exposures closes the gap. A third set cannot shorten that separation. In a mass band below the crossing with normalized log width $u\delta$, $P$ positive and $N$ negative sets give the signed exposure interval $[(P-N)T-Pu,(P-N)T+Nu]$, where $T=(t-f)/\delta$. Here $3D<T$, so unequal sign counts among at most four sets miss $D$ whenever $u\le D$. Two positive and two negative sets halve the required separation. Spending the extra trace on a third $L/R$ set instead leaves only $z=1$ as a candidate, and there two sets already minimize the heaviest mass.

At a trace cap of $10$ or $11$, the least possible heaviest normalized log mass at each target is $\max\{w_L,f+\delta D\}$. At a cap of $12$ it is $\max\{w_L,f+\delta D/2\}$, strictly lower wherever $H/C$ alone formerly set the ceiling. If the spectrum may vary with the target, the least fixed mass ceiling covering the whole window falls from $(1.55,1.57)\times10^{10}\,\mathrm{GeV}$ to $(1.76,1.77)\times10^9\,\mathrm{GeV}$. [Attaining spectra, full lower bound, and rational interval replay](https://github.com/the-omega-institute/trureturing-books/issues/3405#issuecomment-7251500261)

A finite spectrum built from the four whole blocks $L,R,H,C$ of §5.1 isolates the effect of a mass ceiling. Use the central §4.1 inputs $a_i=\alpha_i^{-1}(M_Z)$ and continuous one-loop step matching. Require equal traces in all three channels at each mass, a sum of at most $12$ units of common trace, and a mass floor $m_0=2\times10^8\,\mathrm{GeV}$. Fix the crossing time $t=(5a_1+3a_2-8a_3)/67$, so $Q=M_Z e^{2\pi t}$, and set $\delta=t-(5a_1-3a_2-2a_3)/44$. The two differences against color fix the signed $L/R$ exposure at $11\delta$ and the signed $H/C$ exposure at zero. Each exposure is $\log(Q/m)/(2\pi)$, with its sign determined by the block carrying the Dirac multiplet.

Put two units, each made of one Dirac $L$ and two scalar $R$ blocks, at the same mass $M_{\min}=Qe^{-11\pi\delta}$. They attain the largest common inverse coupling $A_*=a_3+7t-22\delta$. For any feasible mass ceiling $M_{\min}\le M<Q$, each negative $L/R$ exposure adds four times its exposure to the fixed color contribution. Every other charged combination has a color coefficient of at least $1/6$, achieved by a same-mass scalar $H+C$ pair. Placing this pair at $M$ attains the nearest common inverse coupling below the maximum, at distance exactly $\log(Q/M)/(12\pi)$. At $M=Q$, keep the two $L/R$ units fixed and give four Dirac $H+C$ pairs one adjustable mass in $[m_0,Q]$. This sweeps the entire attainable set $[A_*-\frac{4}{3\pi}\log(Q/m_0),A_*]$. For example, at $M=Q/e$ the gap lies in $(0.02652582,0.02652583)$. [Hand derivation and rational interval replay](https://github.com/the-omega-institute/trureturing-books/issues/3457#issuecomment-7252208751)

## Stability of mixed readings for two-layer spectra {#sec-ou-appf-mixed-stability}

How stable is exact identification when both spectra are probabilities on at most two squared masses $z\in[0,1]$? Read the value and slope at each inverse cutoff $1,2$, allowing each spectrum its own unknown bare constant. If the largest pairwise difference among the four raw readings is $\varepsilon$, the transport distance in squared mass satisfies $W_1\le C\varepsilon^{1/3}$ uniformly in weights and spacings (hand derivation, `ARGUED`). Put $x=e^{-z}$, let $\Delta$ denote the difference of integrals against the two pushforward probabilities, and set $g(x)=\int_1^2 x^t t^{-3}\,dt$. The slopes and the difference between values give $|\Delta x|\le\varepsilon$, $|\Delta x^2|\le8\varepsilon$ and $|\Delta g|\le2\varepsilon$. Throughout $[e^{-1},1]$ we have $-g'''(x)=\int_1^2(t-1)(2-t)x^{t-3}t^{-2}\,dt\ge1/24$.

To handle nearly coincident layers, take a $1$-Lipschitz test function vanishing at the left endpoint, extend it by constants and smooth it with a fixed smooth compactly supported probability kernel at scale $0<r\le1$. The smoothed function $f$ has uniform error $O(r)$ and derivatives of order $1\le j\le3$ bounded by $O(r^{1-j})$, by convolving the bounded weak derivative with the kernel differentiated $j-1$ times. Cover the combined support by four distinct nodes, adding points in the interval as needed. Write $[\,\cdot\,]_3$ for their third divided difference and set $a=[f]_3/[g]_3$. The divided-difference mean value formula gives $|a|=O(r^{-2})$. The third divided difference of $f-ag$ vanishes, so its quadratic interpolant $P$ agrees at all four nodes. The Newton formula bounds the nonconstant coefficients of $P$ by $O(r^{-2})$ using the first two derivative bounds. Thus $\Delta f=\Delta(P+ag)=O(\varepsilon r^{-2})$. Transport duality bounds the distance in $x$ by $O(r+\varepsilon r^{-2})$, and returning to $z=-\log x$ costs at most a factor $e$. Take $r=\varepsilon^{1/3}$ for small positive errors. Exact identification covers zero error.

A third finite difference attains the exponent. For $0<h\le1/3$, compare $(\delta_0+3\delta_{2h})/4$ with $(3\delta_h+\delta_{3h})/4$. Their cumulative weight differences on three intervals of length $h$ are $1/4,-1/2,1/4$, giving $W_1=h$. The heat difference is $(1-e^{-th})^3/4$, so each absolute slope discrepancy is at most $h^3/4$. Choose the relative bare term to make the value discrepancies opposite. The finite-window integral bounds each by $h^3/8$. Hence every larger uniform exponent fails.

**One uncertain calibration and the nearby heat-trace interval (hand derivation, `ARGUED`).** Let $q(u)=S(u)/S(u_0)$, with $S(u_0)>0$ fixed and squared mass ratios $0\le y\le Y$ for spectra with positive real weights. Keep the other calibrations fixed. At a selected $\sigma>u_0$, widen the central reading $m=q(\sigma)$ to $[m-\varepsilon,m+\varepsilon]$. Suppose $m+\delta$ is feasible for every $|\delta|\le\eta$, with $\eta>0$. Such an $\eta$ exists when the normalized moment vector lies in the interior of the feasible set. Let $\Delta$ be the largest minus the smallest slope $q'(\sigma)$ when the central reading is exact, and let $W_\varepsilon(t)$ be the width of the feasible reading interval at $\sigma+t$.

If $\sigma+t\ge u_0$, $0\le\varepsilon\le\eta/2$ and $2Y|t|<\eta$, the upper reading is attained at $q(\sigma)=m+\varepsilon$ and the lower reading at $q(\sigma)=m-\varepsilon$. The width obeys

$$
\left|W_\varepsilon(t)-2\varepsilon-\Delta |t|\right|
\le \frac{4Y}{\eta}\varepsilon |t|+\frac{Y^2t^2}{2}.
$$

First fix $q(\sigma)=m+\delta$. Normalizing the thermal weights at the first scale gives probability measures on the compact interval $[0,Y]$, so the extrema are attained. Mixing spectra at different $\delta$ makes the upper endpoint of $q(\sigma+t)-q(\sigma)$ concave in $\delta$ and the lower endpoint convex. Since $-Y\le q'(u)\le0$ for $u\ge u_0$, both functions take values in one interval of length at most $Y|t|$. Comparing their secant slopes with secants extending to $\pm\eta$ bounds their Lipschitz constants on $[-\eta/2,\eta/2]$ by $2Y|t|/\eta$. Adding back $m+\delta$ makes both endpoints strictly increasing. Moving the upper endpoint from the center to $\varepsilon$ and the lower endpoint to $-\varepsilon$ incurs a combined residual error of at most $4Y\varepsilon|t|/\eta$.

At the central reading, $0\le q''(u)\le Y^2$. Replacing each curve by its tangent therefore shifts the upper and lower reading extrema by remainders between $0$ and $Y^2t^2/2$. Their difference has absolute value at most $Y^2t^2/2$. The tangent readings span exactly $\Delta|t|$. If $\Delta>0$, then at $|t|=2\varepsilon/\Delta$ the reading tolerance and the cutoff displacement make equal first-order contributions to the width.

## A squared-mass midpoint with vanishing quadratic correction {#sec-ou-appf-vacuum-midpoint}

Fix the inverse cutoff at $1$ and take nine squared masses $z_i=m+(i-4)h$, with $i=0,\ldots,8$ and $0<h<m/4$. Set the bare term to zero. Use the same positive weights in the heat trace $H(t)$ and in the proper-time integrals $J_p=\int_1^\infty H(t)t^{p-3}\,dt$. Here $J_0$ is the vacuum integral with its overall factor suppressed, and $J_1$ uses those same weights. For sufficiently small $h$, the construction below gives two disjoint spectra of total weight $27$ each. They agree in the heat derivatives of orders $0$ through $4$ at $t=1$ and in $J_0,J_1$. Their $J_2$ gap is still positive, and the squared-mass midpoint controls how quickly its halving ratio converges.

Put $x=e^{-ht}$ and $q=e^{-h}$. The total weight and the five heat readings give $(x-1)(x-q)^5$ times a quadratic factor in the weight-difference polynomial. Use

$$
\begin{aligned}
d\nu_h(t)&=e^{-mt}t^{-3}\frac{2\sinh(ht/2)}h
   \left(\frac{2\sinh(h(t-1)/2)}h\right)^5dt,\\
R_h(t)&=\frac{2(\cosh(ht)-1)}{h^2}
   +b_h\frac{\sinh(ht)}h+a_h .
\end{aligned}
$$

The quadratic factor is $xh^2R_h$, and the matches in $J_0,J_1$ make $R_h$ orthogonal to $1,t$ under $\nu_h$. The positive density and strictly increasing $\sinh(ht)/h$ make the linear system invertible. If $R_h$ changed sign fewer than twice, some affine function times $R_h$ would have fixed sign, contradicting orthogonality. This gives two roots in $0<x<q$. All eight roots are positive, so the polynomial coefficients alternate in sign. Split them by sign and normalize the two spectra to total weight $27$. Evaluating the polynomial at $x=-1$ gives the absolute coefficient sum and hence

$$
\frac{\Delta J_2(h)}{h^8}
=\frac{27}{(2\cosh(h/2))^5(4-a_hh^2)}
 \int_1^\infty t^2R_h(t)\,d\nu_h(t)
=C(m)+B(m)h^2+O(h^4).
$$

The moments and normalization are even in $h$. For fixed $|h|\le r<m/4$, differentiating up to four times leaves an integrable bound of $e^{-(m-4r)t}$ times a polynomial. Let $Q(t)=t^2+bt+a$ be the limit of $R_h$, let $d\nu_0=e^{-mt}(t-1)^5t^{-2}\,dt$, and put $N=\int_1^\infty Q^2\,d\nu_0$. The relative quadratic corrections to the density and the normalization are $(t^2+5(t-1)^2)/24$ and $a/4-5/8$, respectively. Replace $t^2$ by $Q$ in the gap integral and divide the quadratic-order term $t^4/12+bt^3/6$ by $Q$. Orthogonality removes its affine remainder and gives

$$
\begin{aligned}
C(m)&=\frac{27N}{128}>0,\\
\frac{B(m)}{C(m)}&=\frac{1}{24N}\int_1^\infty
 \bigl(8t^2+(2b-10)t+4a-2b^2-10\bigr)Q^2\,d\nu_0 .
\end{aligned}
$$

Integration by parts reduces the moments to elementary terms and $E_1(m)=\int_1^\infty e^{-mt}\,dt/t$, which can be bounded using its alternating series tail. The values of $B/C$ are about $72.66615$ at $m=1/2$ and $-0.79370$ at $m=8$. Interval bisection encloses a zero $m_*$ in

$$
3.8035896123922123893744968<m_*<3.8035896123922123893744971.
$$

Interval bisection gives the rational endpoints $a=36786061517111560451456959/9671406556917033397649408$ and $b=294288492136892483611655687/77371252455336267181195264$, both strictly inside the displayed decimal interval. For $f=B/C$, outward-rounded bounds give $10^{-25}<f(a)<1.1\times10^{-25}$ and $-9\times10^{-27}<f(b)<-8\times10^{-27}$, with $-0.587<f^\prime<-0.586$ throughout $[a,b]$. [Full interval certificate and verifier](https://github.com/the-omega-institute/trureturing-books/pull/3607#issuecomment-7254774595)

On the tighter interval from the bisection certificate the derivative of $B/C$ is about $-0.586243$ and strictly negative, so the zero is simple and locally unique. Here $C(m_*)\approx7.842479186\times10^{-6}$, the leading term of the second-moment difference $\Delta J_2$ remains $C(m_*)h^8$, and $\Delta J_2(h)/\Delta J_2(h/2)=256+O(h^4)$. Moving slightly across this midpoint changes the sign of the halving ratio's $h^2$ coefficient $192B/C$ from positive to negative. A Newton term with species-dependent weights requires the coefficients of the individual species.

**Controlling the spacing correction with the squared-mass midpoint (hand derivation and interval calculation in the reduced model).** Fix the inverse cutoff at $1$ and take squared masses $z_i=m+(i-4)h$ with $i=0,\ldots,8$ and $0<h<m/4$. Set the bare vacuum term to zero and use the same positive real weights in the heat trace $H(t)$ and the proper-time integrals $J_p=\int_1^\infty H(t)t^{p-3}\,dt$. For sufficiently small spacing, the grid supports two positive spectra of total weight $27$ each that agree in the heat derivatives of orders $0$ through $4$ at $1$ and in $J_0,J_1$. The centered moment equations give a positive difference in their third integral,
$$
G(m,h)=h^8\bigl(C(m)+B(m)h^2+D(m)h^4+O(h^6)\bigr).
$$
The remainder is uniform near the midpoint $m_*\approx3.803589612392212389374497$ where $C>0$ and $B/C$ has a simple zero. The integral kernel and its spacing derivatives have a common exponentially decaying bound there. [Positive-spectrum construction and moment equations](https://github.com/the-omega-institute/trureturing-books/blob/7833d8d3d269b1a5b1e5e3648f8bcc8086000989/books/omega-unification/en/ch11-induced-gravity-and-dark-energy.md#L562-L588)

Compare spacings $h$ and $h/2$ with a single squared-mass midpoint $m(h)=m_*+\lambda h^2$ for both gaps. Put $b=B/C$ and $d=D/C$. Division of the truncated series gives
$$
\frac{G(m,h)}{256G(m,h/2)}
=1+\frac{3}{4} b(m)h^2+\left(\frac{15}{16}d(m)-\frac{3}{16}b(m)^2\right)h^4+O(h^6).
$$
Substitution gives $b(m(h))=b'(m_*)\lambda h^2+O(h^4)$, so the halving ratio is $256+K(\lambda)h^4+O(h^6)$, where $K(\lambda)=240d(m_*)+192b'(m_*)\lambda$. Using the moment derivative recurrence $M_j'(m)=-M_{j+1}(m)$ over the midpoint bracket gives $195.33240196<K(0)<195.33240200$ and $-112.55860971<K'(\lambda)<-112.55860968$. Dividing the underlying intervals locates the unique cancellation detuning at $1.7353839256<\lambda_*<1.7353839262$. The third-integral gap remains eighth order.

At $\lambda=1$ and $\lambda=2$ the halving ratios approach $256$ from above and below, respectively. Solving directly for the spectral weights at $h=1/192,1/384,1/768$ reproduces the signs and gives extrapolated values near $82.77379229$ and $-29.78481741$ for the ratio deviations divided by $h^4$.

**A sixth-order correction in squared-mass spacing (hand derivation and interval calculation, `ARGUED`).** Fix inverse cutoff $1$ and a zero bare vacuum term. Take nine positive squared masses $z_i=m+(i-4)h$, $0\le i\le8$, $0<h<m/4$. Use the same spectral weights in every reading $J_p=\int_1^\infty H(t)t^{p-3}\,dt$. For sufficiently small $h$, two spectra of positive real weights totaling $27$ each can match $H^{(0)}(1),\ldots,H^{(4)}(1)$ and $J_0,J_1$ simultaneously. Let $G(m,h)$ be their positive $J_2$ gap.

Set $X=e^{-ht}$ and $q=e^{-h}$. Take the coefficients of the following polynomial as the signed weight differences and scale them to have absolute sum $54$.

$$
(X-1)(X-q)^5 Xh^2R_h(t),\qquad
R_h(t)=\frac{2(\cosh(ht)-1)}{h^2}+b_h\frac{\sinh(ht)}h+a_h .
$$

The root multiplicities at $1,q$ match total weight and the heat derivatives. Choose $a_h,b_h$ to make $R_h$ orthogonal to $1,t$ under the density

$$
d\nu_h=e^{-mt}t^{-3}\frac{2\sinh(ht/2)}h
\left(\frac{2\sinh(h(t-1)/2)}h\right)^5\,dt,\qquad t>1 .
$$

The two orthogonality conditions match $J_0,J_1$. The coefficient system has a positive determinant by strict positive covariance, since $\sinh(ht)/h$ increases strictly with $t$. Orthogonality forces at least two sign changes of $R_h$ on $(1,\infty)$. Since $Xh^2R_h$ is quadratic in $X$, there are exactly two. All eight polynomial roots are positive, and the leading coefficient is positive for sufficiently small $h$, so the coefficients alternate in sign. Subtracting the secant through the two sign-change points from $t^2$ in the $J_2$ integral gives a positive gap. Evaluating the polynomial at $X=-1$ gives the normalizing factor and hence

$$
\begin{aligned}
\frac{G(m,h)}{h^8}
&=\frac{27\int_1^\infty t^2R_h(t)\,d\nu_h}
{(2\cosh(h/2))^5(4-a_hh^2)}\\
&=C(m)\bigl(1+b(m)h^2+d(m)h^4+e(m)h^6+O(h^8)\bigr).
\end{aligned}
$$

Expand the two orthogonality equations in $h^2$. The next pair of coefficients of $a_h,b_h$ at each order uses the same two-by-two moment matrix for the limiting density $e^{-mt}(t-1)^5t^{-2}$. With $M_j$ its $j$th moment, $M'_j=-M_{j+1}$ supplies the midpoint derivatives. On a compact neighborhood take $4r<\inf m$. A polynomial times $e^{-(m-4r)t}$ bounds the integrand derivatives on $|h|\le r$. The denominators are nonzero at $h=0$, giving the even expansion uniformly on that neighborhood.

The coefficient $b$ has a simple zero at $m_*\approx3.803589612392212$, with $C(m_*)>0$. Compare spacings $h$ and $h/2$ at the same midpoint $m=m_*+\lambda_*h^2$, where $\lambda_*=-240d(m_*)/(192b'(m_*))$ is approximately $1.735383925878$. This choice cancels the fourth-order term in the ratio. Put $s=h^2$. Normalize each gap by the eighth power of its spacing and divide their difference by $C(m)$. The $s^3$ term comes from the quadratic Taylor term of $b$, the linear term of $d$, and the constant term of $e$. The fine-grid normalized gap divided by $C(m)$ tends to $1$, giving

$$
\begin{aligned}
\frac{G(m,h)}{G(m,h/2)}&=256+Lh^6+O(h^8),\\
L&=96b''(m_*)\lambda_*^2+240d'(m_*)\lambda_*+252e(m_*),\\
-78.763929&<L<-78.763921 .
\end{aligned}
$$

The interval calculation solves the orthogonality equations order by order over a rational bracket for $m_*$. For sufficiently small positive spacings, the ratio approaches $256$ from below. Halving the coarse spacing again and resetting the common midpoint for the new pair reduces the deviation to about $1/64$ of its previous value. Solving the original spectral weight equations with coarse spacings $1/160,1/320,1/640$ gives successive contraction factors of about $63.9980$ and $63.9995$. These effects concern mass spacing at a fixed inverse cutoff. The order-33 readings in Chapter 13 use winding-phase derivatives.

**Exact scaling of the remaining proper-time gap (hand derivation and interval calculation, `ARGUED`).** Fix inverse cutoff $1$ and zero bare vacuum term. Take nine positive squared masses $z_i=m+(i-4)h$, $0\le i\le8$. Two spectra of positive real weights totaling $27$ each can agree in heat derivatives of orders zero through four and in the common-weight integrals $J_p=\int_1^\infty H(t)t^{p-3}\,dt$ for $p=0,1$. Let $G(m,h)$ be the remaining positive $J_2$ gap. Use one squared-mass midpoint for the spectral pairs at spacings $h$ and $h/2$. For sufficiently small $h>0$, a locally unique analytic midpoint law $m(h^2)$ gives $G(m(h^2),h)=256G(m(h^2),h/2)$. Both gaps are eighth order.

Set $X=e^{-ht}$ and $q=e^{-h}$. Use the coefficients of $(X-1)(X-q)^5Xh^2R_h(t)$ as signed weights and normalize their absolute sum to $54$, with
$$
R_h(t)=\frac{2(\cosh(ht)-1)}{h^2}+b_h\frac{\sinh(ht)}h+a_h,\qquad
d\nu_h=e^{-mt}t^{-3}\frac{2\sinh(ht/2)}h
\left(\frac{2\sinh(h(t-1)/2)}h\right)^5dt .
$$
The roots at $1,q$ impose the total-weight and heat matches. Choose $a_h,b_h$ to make $R_h$ orthogonal to $1,t$ under $\nu_h$. Orthogonality forces two sign changes on $t>1$, so all eight polynomial roots are positive and the coefficients alternate. Subtracting the secant through the two sign changes from the $J_2$ kernel $t^2$ gives the strictly positive gap.

Put $s=h^2$. The normalized gap $G(m,h)/h^8$ is even and analytic near $h=0$, with expansion $C(m)(1+b(m)s+d(m)s^2+e(m)s^3+O(s^4))$. Exponential decay controls the moment integrals in a complex neighborhood with $4|h|<\operatorname{Re}m$. At $h=0$ the determinant of the orthogonality equations is positive by strict variance in $t$, and the normalization has a nonzero limit. Set
$$
\Phi(m,s)=\frac{G(m,h)/G(m,h/2)-256}{s},\qquad \Phi(m,0)=192b(m).
$$
The interval calculation brackets a simple root of $b$ near $m_*\approx3.803589612392212$ and verifies $C(m_*)>0$ and $b'(m_*)<0$. The implicit function theorem gives the exact scaling law, with first two corrections
$$
\begin{aligned}
m(s)&=m_*+\lambda_*s+\mu_*s^2+O(s^3),\\
\lambda_*&=-\frac{240d(m_*)}{192b'(m_*)}\approx1.735383925878,\\
\mu_*&=-\frac{96b''(m_*)\lambda_*^2+240d'(m_*)\lambda_*+252e(m_*)}{192b'(m_*)},\\
-0.699759253&<\mu_*<-0.699759189 .
\end{aligned}
$$
Solving the orthogonality equations order by order with outward rounding on a rational bracket for $m_*$ gives the bound. At $h=1/200$ and $h=1/400$, direct integration of the three finite spectral kernels also certifies that the ratio crosses $256$. The opposite signs occur at the rational reference $3.803589612392212389374497+1.735383925877717938861430h^2$ plus $-0.702h^4$ and $-0.698h^4$, respectively. Tuning the midpoint makes the scaling exact while the $J_2$ gap remains positive.

**First correction for squared-mass spacing (hand derivation and interval calculation).** Fix the inverse cutoff at $1$ and take nine squared masses $z_i=1/2+ih$ ($i=0,\ldots,8$), with $h>0$. Give each positive real-weight spectrum total weight $27$ and set the bare vacuum term to zero. Write $J_p=\int_1^\infty H(t)t^{p-3}\,dt$. Require the spectra to agree on the heat trace and its first four derivatives at $t=1$, and on $J_0,J_1$. Here $J_1$ tests the Newton kernel using the same spectral weights as $J_0$. The physical Newton coupling uses the species-dependent weights in [@def-ou-ch11-four-layer-vacuum]. Denote the positive gap in the remaining reading by $\Delta J_2$.

Write $x=e^{-ht}$ and $q=e^{-h}$. The common total weight and five heat readings give the factor $(x-1)(x-q)^5$ in the difference polynomial. Set $u_h=\int_0^t e^{-hs}\,ds$ and $v_h=\int_1^t e^{-hs}\,ds$. The two integral matches make the monic quadratic $Q_h(u_h)$ orthogonal to $1,t$ under $d\mu_h=e^{-t/2}t^{-3}u_hv_h^5\,dt$. The two linear equations for its coefficients are invertible since $t$ and $u_h$ increase strictly and have positive covariance. Orthogonality forces two sign changes of $Q_h(u_h)$ on $t>1$. Thus all roots of the difference polynomial $P_h(x)=(x-1)(x-q)^5h^2Q_h((1-x)/h)$ are positive and its coefficients strictly alternate. Splitting the coefficients by sign and multiplying by $A_h=54/P_h(-1)$ gives the two positive spectra. Subtract the affine secant of $t^2$ through the two sign-change times. The remainder shares the sign of $Q_h(u_h)$, giving $\Delta J_2>0$.

The continuous extension to $h=0$ gives $u_0=t$, $d\mu_0=e^{-t/2}(t-1)^5t^{-2}\,dt$, and a monic quadratic $Q_0(t)=t^2+bt+a$ orthogonal to $1,t$. Orthogonality gives the normalized gap as $S(h)=\Delta J_2/h^8=A_h\int_1^\infty Q_0(t)Q_h(u_h)\,d\mu_h$. An exponentially decaying polynomial bound on the first two derivatives of the moment integrands justifies differentiation at zero. The moment equations stay invertible at $h=0$, so their coefficients also have two right derivatives.

At zero, the derivative of $u_h$ is $-t^2/2$, the relative derivative of the density is $-(6t+5)/2$, and $A'_0/A_0=(5-b)/2$. The coefficient derivatives give affine terms that are orthogonal to $Q_0$. Combining the remaining terms gives $-4tQ_0$ plus an affine term as the factor multiplying $Q_0$, so
$$
S(h)=C+Dh+O(h^2),\qquad
C=\frac{27}{128}\int_1^\infty Q_0^2\,d\mu_0,\qquad
D=-\frac{27}{32}\int_1^\infty tQ_0^2\,d\mu_0<0.
$$

Here $C\approx6044.30023444$ and $D\approx-421652.93840532$. It follows that $256-\Delta J_2(h)/\Delta J_2(h/2)=-(128D/C)h+O(h^2)$, where $-128D/C\approx8929.33409$. At $h=1/4096$ and $1/8192$, interval arithmetic gives halving ratios of about $253.832985$ and $254.913251$, respectively.


**Optimal later heat readings for nine positive mass levels (`ARGUED`).** Set $q=2/3$ and take the nine positive squared masses $z_i=1/2-i\log q$ for $i=0,\ldots,8$, with zero bare vacuum term. Compare two disjoint positive-weight spectra of total weight $27$ each. They agree in the heat trace and its first four derivatives at inverse cutoff $1$, in the reduced vacuum reading $F(1)$, and in the heat trace at two pair-specific later inverse cutoffs. Choose two additional readings in advance and measure separation by the largest absolute heat-trace gap at those readings.

Write $x=q^t$. The difference polynomial is proportional to $(x-1)(x-q)^5(x-r)(x-y)$, with $0<r<y<q$. Its alternating coefficients give normalized positive spectra with five and four layers. Let $m,b$ be the first two moments of $q^t$ under the normalized weight $e^{-t/2}(1-q^t)(q-q^t)^5/t^3$ on $t>1$. Equality of the vacuum readings gives $ry=m(r+y)-b$. With $S=r+y$, orient the heat-trace difference as
$$
G(x,S)=
\frac{27e^{-t/2}(1-x)(q-x)^5}{(1+q)^5}
\frac{b-x^2+(x-m)S}{1-b+(1+m)S}.
$$

On each of the three nonzero intervals in $t>1$, $|G|$ is strictly log-concave in $x$ and has a unique peak. Interval calculations place the root sum where the central and latest peaks balance in $(0.42125356867132047860,0.42125356867132047870)$ and show that the third peak is strictly lower. Both balancing coordinates lie below $(m+b)/(1+m)$, so $G$ decreases strictly with $S$ at each coordinate. At balance the heat-trace differences are $+M,-M$. Decreasing $S$ sends the first difference above $M$. Increasing $S$ sends the second below $-M$. For the balanced pair, the absolute gap is at most $M$ over the entire curve with $t>1$, so even more later readings can guarantee at most the same worst-case gap.

The sharp gap is $M\approx4.33202306847\times10^{-5}$, about $19.10\%$ higher than for the best single later reading. At inverse cutoffs $4.1841311922$ and $7.8321688841$, the two spectra have disjoint reading error boxes with absolute error up to $2.16\times10^{-5}$ per reading. [Derivation, interval certificate, and independent quadrature](https://github.com/the-omega-institute/trureturing-books/issues/1958#issuecomment-7247569324)

**Successive contraction at the balancing midpoint (hand derivation in the reduced model).** At inverse cutoff $1$, take squared masses $m+(i-4)h$ for $0\le i\le8$ and $m>4h$, zero bare vacuum term and common total weight $27$. The difference polynomial contains $(X-1)(X-e^{-h})^5$, with $X=e^{-ht}$. Those factors match the total weight and heat derivatives of orders $0$ through $4$ at inverse cutoff $1$. Matching $J_0,J_1$ determines the remaining quadratic, where $J_p=\int_1^\infty H(t)t^{p-3}\,dt$. After removing the known factors, the quadratic is orthogonal to $1,t$ under the resulting positive density, so it has two sign changes for $t>1$. The full difference polynomial has alternating coefficients. Normalizing its positive and negative parts gives the two positive spectra. Subtracting the secant through the two sign-change points from $t^2$ gives a strictly positive $J_2$ gap $G(m,h)$. The grids share one midpoint and the weights are recomputed at each spacing.

Set $s=h^2$ and $S(m,s)=G(m,h)/h^8$. Writing the integrals in hyperbolic functions centered at the squared-mass midpoint gives the analytic expansion $S(m,s)=C(m)(1+b(m)s+d(m)s^2+O(s^3))$. The coefficient intervals give $b(m_*)=0$, $A=192b'(m_*)<0$ and $d_*=d(m_*)>0$. Write the successive grid-ratio errors as $r_j=G(m,h/2^j)/G(m,h/2^{j+1})-256$. For $u=s/4^j$, write $r_j=u\Phi(m,u)$, where $\Phi(m,u)=256(S(m,u)/S(m,u/4)-1)/u$ extends analytically to $u=0$. Dividing the balance equation $r_0+r_1=0$ by $s$ gives an implicit function through $m_*$. The balance $r_0=-r_1>0$ selects the common midpoint $m=m_*-204d_*s/A+O(s^2)$. At this midpoint put $f(u)=\Phi(m,u)$. Uniformly for $0\le u\le s/4$,
$$
f(u)=d_*(-204s+240u)+O(s^2),\qquad f'(u)=240d_*+O(s).
$$

For sufficiently small $h>0$, both $f$ and $f(u)+uf'(u)$ are negative on this interval, so $|r_1|>|r_2|>\cdots$. The successive contraction factor is $Q(u)=f(u/4)/(4f(u))$. The leading terms in $u$ cancel in the derivative numerator $f'(u/4)f(u)/4-f(u/4)f'(u)$, leaving $36720d_*^2s+O(s^2)>0$. Thus for $j\ge1$, the factors $|r_{j+1}|/|r_j|$ strictly decrease to $1/4$. At fixed $h$, the first factor gives the least upper bound. Evaluating at $u=s/4$ and $u=s/16$ gives the first two factors, which approach $21/64$ and $89/336$ as $h$ tends to $0$. This decay describes the $J_2$ ambiguity that remains after matching the heat readings and the two reduced integrals.

## Finite-cap correction for earlier heat traces {#sec-ou-appf-finite-cap-correction}

**Hand derivation (`ARGUED`).** For spectral measures with positive real weights, two balance readings fix the first heat trace $A=S(u_0)>0$ and the mean $m=S(u_0+h)/A\in(0,1)$ of $x=e^{-hy}$ under the normalized spectral weight $e^{-u_0y}/A$, with $h>0$. A mass cap $y\le Y$ gives $x\in[b,1]$, where $b=e^{-hY}$. Fix $0<p<r_0<u_0/h$ and put $a=r_0-p$ and $L=|\log b|$. Suppose the earlier calibration reading gives $\Delta_b=S(u_0-ph)/A-m^{-p}$ with $\Delta_b/b^a\to c>0$. Write the excess reading near the center as

$$
G_b(\xi)=S(u_0-h(r_0+\xi/L))/A-m^{-(r_0+\xi/L)}.
$$

Even for spectra whose central readings match exactly at each cap, with $G_b(0)\to\lambda\in(0,c)$, the first correction can have any limiting coefficient in $[0,(\lambda/a)\log(c/\lambda)]$. Uniformly on any fixed bounded interval of offsets,

$$
e^{-\xi}G_b(\xi)=G_b(0)-\xi K_b/L+O(L^{-2}).
$$

For the coefficient $K_b$, use the tangent remainder $D_q(x)=x^{-q}-m^{-q}+q m^{-q-1}(x-m)$ and put $z=\log(x/b)$ and $W=e^{-az}$. Since $E D_p=\Delta_b$, reweight the normalized spectrum by $D_p/\Delta_b$ and write $E_*$ for expectation under the new probability. With $C_b=\Delta_b/b^a$ and $\lambda_b=C_b E_*W$, the coefficient is $K_b=C_b E_*(Wz)$. As $x$ approaches zero, $D_q/D_p=x^{p-q}(1+O(x^p))$. On intervals away from zero, the second-order Taylor remainders bound the quotient uniformly and give a continuous extension at $m$. For $q=r_0+\xi/L$ this gives

$$
e^{-\xi}b^aD_q/D_p=W e^{-\xi z/L}+O(b^{\min(a,p)}).
$$

Since $Wz^2$ is bounded, expanding the exponential and integrating gives the stated correction with coefficient $K_b$ and $\lambda_b-G_b(0)=O(b^{\min(a,p)})$. Nonnegativity and concavity of $-W\log W$ give $0\le K_b\le(\lambda_b/a)\log(C_b/\lambda_b)$. If $\lambda=0$ or $\lambda=c$, then $K_b\to0$.

To approach the upper endpoint, place the heavy layer at $x=kb$ and fit the mean and calibration by choosing the companion node and both weights. As $b\to0$, the heavy layer carries a fraction tending to $1$ of the calibration remainder. The central excess tends to $ck^{-a}$ and $K_b$ tends to $ck^{-a}\log k$. These limits are uniform on bounded intervals of $k\ge1$. Varying $k$ continuously matches any prescribed sequence of central readings with interior limit $\lambda$. To approach the lower endpoint, mix the spectra with heavy layers at $b$ and a fixed $d\in(0,m)$, choosing the mixture to match the central reading exactly. Both coefficients tend to zero. Mixtures of the two endpoint constructions fill the limiting interval.

An additional reading $G_b(\eta)$ at a fixed $\eta\ne0$ estimates $K_b$ by $L(G_b(0)-e^{-\eta}G_b(\eta))/\eta$ and predicts the remaining normalized readings on any fixed bounded interval with error $O(L^{-2})$. For a finite integer example, take $(m,p,r_0,u_0/h)=(1/2,1,2,4)$, $b=2^{-64}$ and $\Delta_b=b$. For a heavy node $d$, use the companion $t=(m-d)/(1-d(2+b))$ and heavy thermal weight $(t-m)/(t-d)$. Compare the $d=2b$ spectrum with a mixture of the $d=b,1/4$ spectra that matches its central reading, then clear denominators in the raw weights with a common factor. The two spectra have positive integer multiplicities and match four readings exactly. At $\eta=\log 2$, rational root enclosures give slopes of approximately $0.344704$ and $0$.

**Measuring curvature with symmetric cutoffs (hand derivation, `ARGUED`).** Set $A=S(u_0)>0$ and push the thermal weight $e^{-u_0y}\,\mathrm d\rho/A$ to the probability $\mu_b$ in $x=e^{-hy}\in[b,1]$. Balancing at two scales fixes $A$ and $m=S(u_0+h)/A\in(0,1)$. Set $L=|\log b|$, $0<p<r_0<u_0/h$, and $a=r_0-p$. Express earlier readings using the tangent remainder $D_q(x)=x^{-q}-m^{-q}+q m^{-q-1}(x-m)$. Suppose $C_b=b^{-a}E D_p\to c>0$ and write $G_b(\xi)=E D_{r_0+\xi/L}$ and $F_b(\xi)=e^{-\xi}G_b(\xi)$. Push the positive measure $b^{-a}D_p(x)e^{-az}\,\mathrm d\mu_b$ to $z=\log(x/b)$. Its mass and first two moments are $\lambda_b,K_b,J_b$, and its exponential moment is $C_b$. Uniformly on bounded intervals of $\xi$,
$$
F_b(\xi)=G_b(0)-\frac{\xi K_b}{L}+\frac{\xi^2 J_b}{2L^2}+O(L^{-3}).
$$
The ratio $D_q/D_p=x^{p-q}(1+O(x^p))$ holds uniformly near zero. Away from zero the ratio is bounded, with the ratio of second derivatives giving its continuous value at $m$. Substitution in the integral incurs an error of $O(b^{\min(a,p)})$. The exponential moment bounds the third moment, allowing the quadratic expansion of $e^{-\xi z/L}$.

If $G_b(0)\to\lambda>0$ and $K_b\to k>0$, then $k\le(\lambda/a)\log(c/\lambda)$. Let $t>0$ be the unique solution of $(e^{at}-1)/t=(c-\lambda)/k$. Every subsequential second-moment limit $J$ lies in the sharp interval
$$
\frac{k^2}{\lambda}\le J\le kt .
$$
After normalization by $\lambda_b$, Jensen's inequality for the exponential gives the restriction on $k$, and the square $(z-K_b/\lambda_b)^2$ gives the second-moment floor by the same completion used above. The upper bound follows from the tangent at $t$ to the strictly convex function $f(z)=\int_0^a e^{sz}\,\mathrm ds$. Multiplying the tangent inequality by $z$ and integrating gives $C_b-\lambda_b\ge f(t)K_b+f'(t)(J_b-tK_b)$. If $\lambda=0$ or $k=0$, Cauchy–Schwarz and bounded higher moments give $J_b\to0$.

The lower endpoint uses the single point $z=k/\lambda$, with any remaining calibration weight on a level with $z\to\infty$. The upper endpoint puts tilted masses $\lambda-k/t,k/t$ at $0,t$, respectively. A finite spectrum places thermal weights $w,1-w-w\alpha,w\alpha$ at $d=be^z$, $m$, and $1$, with $\alpha=(m-d)/(1-m)$ and $w=b^a C_b/(D_p(d)+\alpha D_p(1))$. A fixed $d\in(0,m)$ gives the limit $z\to\infty$. Mixtures preserve balance and calibration and reach both endpoints and the values between them. At a strict interior point $0<k<(\lambda/a)\log(c/\lambda)$, four nearby limiting readings from such mixtures enclose the target center and slope. Mixing in a vanishing weight of these spectra matches the center and one-sided reading exactly at each sufficiently large mass cap, preserving the second-order limit.

For fixed $\eta\ne0$, the symmetric difference $L^2(F_b(\eta)+F_b(-\eta)-2G_b(0))/\eta^2$ gives $J_b+O(L^{-1})$. The antisymmetric difference gives $K_b+O(L^{-2})$. Together they permit prediction on bounded cutoff offsets with error $O(L^{-3})$. For example, take $b=2^{-64}$, $p=1$, $r_0=2$, $u_0=4h$, and $m=(1-1/64)^{64}$. Write $r=1+1/64$ and set $C_b=(1+r^{128})/2$. Mix the contacts at the left nodes $(r/2)^{64},(1-2/64)^{64}$ for one spectrum and $2^{-64},(r^2/2)^{64}$ for the other. Equal readings at the center and at $\eta=\log 2$ determine the weights by intersection of two line segments in the plane of those readings. Every node is a rational $64$th power, so the readings are rational and a common denominator yields positive integer multiplicities. The resulting spectra agree at five cutoffs and give symmetric curvature estimates of about $0.979$ and $1.973$.

**Third differences at nearby cutoffs (hand derivation, `ARGUED`).** Use the probability measure $\mu_b$ normalized at the first scale and the coordinate $x=e^{-hy}\in[b,1]$, with fixed mean $m\in(0,1)$. Set $L=|\log b|$, $0<p<r_0<u_0/h$, $a=r_0-p$, and let $D_q=x^{-q}-m^{-q}+qm^{-q-1}(x-m)$ be the tangent remainder. Suppose the earlier reading satisfies $C_b=b^{-a}\int D_p\,\mathrm d\mu_b\to c>0$. Push $b^{-a}D_p(x)e^{-az}\,\mathrm d\mu_b$ to the coordinate $z=\log(x/b)$ and call the resulting measure $\nu_b$. Write its moments of degrees zero through three as $\lambda_b,K_b,J_b,H_b$. The rescaled reading $F_b(\xi)=e^{-\xi}\int D_{r_0+\xi/L}\,\mathrm d\mu_b$ satisfies

$$
F_b(\xi)=\lambda_b-\frac{\xi K_b}{L}+\frac{\xi^2 J_b}{2L^2}
          -\frac{\xi^3 H_b}{6L^3}+O(L^{-4}).
$$

The error is uniform over spectra on bounded intervals of $\xi$. Near zero, $D_q/D_p=x^{p-q}(1+O(x^p))$. Away from zero the ratio is bounded and extends continuously at $m$. Substitution gives $F_b(\xi)=\int e^{-\xi z/L}\,\mathrm d\nu_b+O(b^{\min(a,p)})$. The exponential moment $\int e^{az}\,\mathrm d\nu_b=C_b$ uniformly bounds the fourth moment, which controls the Taylor remainder.

Suppose $(\lambda_b,K_b,J_b)\to(\lambda,k,J)$ and $k>0$. Integrating $z(z-J/k)^2\ge0$ gives $\liminf H_b\ge J^2/k$. The limiting lower bound is attained by placing weights $\lambda-k^2/J,k^2/J$ at $z=0,J/k$, respectively. The first weight is nonnegative by $J\lambda\ge k^2$. This law has exponential moment $\lambda+kf(J/k)$, where $f(v)=\int_0^a e^{sv}\,\mathrm ds$. Multiply the tangent inequality for $f$ at $J/k$ by $z$ and integrate to see that this exponential moment is at most $c$. To approximate the two points with finite spectra, pair each node $be^z$ with $1$ to preserve the mean and put the remaining probability at $m$. Assign the unused calibration to a fixed node $d\in(0,m)$ in the original coordinate. Its shifted coordinate tends to infinity and its contribution to each fixed-order moment tends to zero.

The readings at $-\eta,0,\eta$ give the central value and the antisymmetric first and symmetric second differences. Together with the two balanced readings and earlier calibration, these make six heat traces. A reading at $2\eta$ measures the cubic coefficient. For fixed $\eta>0$,

$$
-\frac{L^3}{\eta^3}\bigl(F_b(2\eta)-3F_b(\eta)+3F_b(0)-F_b(-\eta)\bigr)
   =H_b+O(L^{-1}).
$$

For example, take $b=2^{-64}$, $p=1$, $r_0=2$, $u_0=4h$, and $\eta=\log 2$. Set $m=(1-1/N)^N$ and $C_b=(3s^N+s^{3N})/4$ with $N=64$ and $s=1+1/N$. Calibrate the left nodes $(s^j/2)^N$ for $j=0,1,2,3$ and $(1-2/N)^N$ individually as above. In the space of three nearby readings, the segment from the contacts with $j=1,3$ intersects the triangle from the contacts with $j=0,2$ and the fixed node. Solving for the mixing weights over the rationals and clearing the raw denominators with a common factor gives positive integer spectra with six exactly equal readings. The third-difference estimates are $5.773$ and $7.172$. Cubic interpolation from the four nearby readings has error $O(L^{-4})$ on bounded offset intervals.

**Six readings and sharp bounds on the cubic heat-trace coefficient (hand derivation, `ARGUED`).** As the mass cap recedes, write $\mu_b$ for the normalized thermal probability on $x\in[b,1]$. Take $m\in(0,1)$ and $0<p<r_0<u_0/h$, and set $a=r_0-p$, $L=|\log b|$, and $z=\log(x/b)$. Let $D_q(x)=x^{-q}-m^{-q}+qm^{-q-1}(x-m)$ and suppose the earlier reading gives $C_b=b^{-a}\int D_p\,\mathrm d\mu_b\to c>0$. Push $b^{-a}D_p(x)e^{-az}\,\mathrm d\mu_b$ to the $z$ coordinate and call the resulting measure $\nu_b$. Its exponential moment is $C_b$. If its moments of degrees zero through two tend to $(\lambda,k,J)$ with $k>0$, the third moment $H_b=\int z^3\,\mathrm d\nu_b$ has limiting lower bound $J^2/k$, by integrating $z(z-J/k)^2\ge0$.

Put $u=k/\lambda$ and $v=J/\lambda-u^2$. If $v=0$, the limiting measure concentrates at $u$ and $H_b\to\lambda u^3$. If $v>0$, consider the two-point measures with $0<d\le u$ and
$$
s=u-d,\quad t=u+v/d,\qquad
w_s=\frac{\lambda v}{d^2+v},\quad w_t=\frac{\lambda d^2}{d^2+v}.
$$
These measures share their moments of degrees zero through two. As $d$ decreases, their exponential moment increases from its minimum at $d=u$ to infinity. Strict monotonicity follows from the positive third divided difference of the exponential at the two interlaced pairs, since the difference of the two measures annihilates every quadratic. The unique $d$ solving $w_se^{as}+w_te^{at}=c$ gives the limiting upper bound $w_ss^3+w_tt^3$.

Interpolate $e^{az}$ and its first derivative at $s,t$ by a cubic $P$. Its leading coefficient is a positive third divided difference, and the remainder is a positive fourth divided difference times $(z-s)^2(z-t)^2$. Integrating $P\le e^{az}$ gives the upper bound, with equality for the two-point law. Finite spectra can approach both contacts. For each fixed $z$, balance weights at $be^z$ and $1$ to preserve the mean, put the remaining probability at $m$, and set the total weight of the pair by calibration to $C_b$. Mix the resulting spectra in proportion to the exponential moments contributed by the two contacts. For the lower bound use contacts $0,J/k$, with unused calibration assigned at a fixed $x\in(0,m)$ whose contribution to each $z$ moment tends to zero.

Let $F_b(\xi)=e^{-\xi}\int D_{r_0+\xi/L}\,\mathrm d\mu_b$. For bounded $\xi$, its difference from $\int e^{-\xi z/L}\,\mathrm d\nu_b$ is $O(b^{\min(a,p)})$. This follows from $D_q/D_p=x^{p-q}(1+O(x^p))$ at small $x$ and boundedness of the ratio away from zero. The exponential moment controls the fourth moment and hence the remainder of the cubic expansion. Readings at offsets $-\eta,0,\eta$ estimate the coefficients of degrees zero through two. A reading at $2\eta$ gives the cubic estimate
$$
-\frac{L^3}{\eta^3}\bigl(F_b(2\eta)-3F_b(\eta)+3F_b(0)-F_b(-\eta)\bigr)
=H_b+O(L^{-1}) .
$$

For example, take $p=1,r_0=2,u_0=4h$, $b=2^{-N}$, $\eta=\log 2$, and set $r=1+1/N$, $m=(1-1/N)^N$, and $C_b=(2r^N+r^{4N})/3$. The limiting triple $(\lambda,k,J)=(1,2,6)$ has sharp cubic bounds $18$ and $22$. Calibrate the contacts $x=(r^j/2)^N$ for $j=0,1,3,4$ and $x=(1-2/N)^N$ individually as above. The alternating signed minors of the matrix of three nearby readings and a row of ones split the five spectra into two towers with equal readings. Clearing the raw weight denominators with one common factor gives positive integer multiplicities. At $N=64$ the two balance readings, the earlier calibration and the three nearby readings agree exactly. The seventh reading gives cubic estimates $17.188$ and $20.862$, respectively.

**Growth of the heat trace as the mass cap recedes.** For positive real spectral weights fixed across cutoffs, write $S(u)=\int e^{-uy}\,\mathrm d\rho(y)$. Two balance readings give the common values $A=S(u_0)>0$ and $m=S(u_0+h)/A$. Weight the measure by $e^{-u_0 y}/A$ and set $x=e^{-hy}$, so that $m$ is the mean of $x$. A finite reading at a smaller inverse cutoff gives $R=S(u_0-ph)/A=E[x^{-p}]$. Take $0<p<r<u_0/h$, $0<m<1$, and $\Delta=R-m^{-p}>0$. A cap $y\le Y$ gives the lower endpoint $b=e^{-hY}$. Let $U_b$ be the largest target reading $S(u_0-rh)/A$ under these constraints. With the three calibration readings held fixed, as $b$ tends to zero,

$$
\begin{aligned}
b^{r-p}U_b={}&\Delta+(p+1)m^{-p}\Delta b^p+m^{-r}b^{r-p}\\
&+O\bigl(b^{2p}+b^{p+1}+b^r\bigr).
\end{aligned}
$$

The first correction has power $\min(p,r-p)$. For $r<2p$ it comes from the lighter level's contribution. For $r>2p$ it comes from the change in the heavier level's weight. At $r=2p$ the two coefficients add.

The expansion follows from the two-level spectrum that attains the upper bound. For sufficiently small $b$, choose a two-point probability on $\{b,t\}$ with mean $m$ and mean inverse power $R$. Strict convexity makes the chord of $x^{-p}$ from $b$ to $t$ strictly increasing at $m$ as $t$ increases. Its value crosses $R$ between $t=m$ and $t=1$, giving a unique $m<t<1$. Let $H$ be a linear combination of $1,x,x^{-p}$ that agrees with $x^{-r}$ at $b,t$ and matches its slope at $t$. The coefficient of the inverse power is the ratio of the two tangent errors at $b$, whose denominator is positive by strict convexity. Divide the second derivative of the error $x^{-r}-H$ by $(x^{-p})''$. The result is the strictly decreasing function $r(r+1)x^{p-r}/[p(p+1)]$ minus a constant. Rolle's theorem gives at most three zeros of the error, counted with multiplicity. Thus the only zeros are simple at $b$ and double at $t$. The error is positive near $x=0$, so it is nonpositive on $[b,1]$. The expectation of $H$ is fixed by $m,R$, and the two-level law attains the bound.

Write $w$ for the tilted heat weight at $b$. The two moment conditions give

$$
\frac{w}{b^p}=\frac{R-t^{-p}}{1-b^pt^{-p}},\qquad t-m=w(t-b).
$$

First these yield $w=O(b^p)$ and $t=m+O(b^p)$. Substitution then gives $t-m=m\Delta b^p+O(b^{2p}+b^{p+1})$. Expanding $t^{-p}$ at $m$ gives the first two terms of $w/b^p$. The lighter level contributes $b^{r-p}(1-w)t^{-r}=b^{r-p}(m^{-r}+O(b^p))$. If $R=m^{-p}$, equality in Jensen's inequality for the strictly convex inverse power forces a single level at $x=m$, giving $U_b=m^{-r}$ at every feasible cap.

For example, take $u_0=3h$, $p=1$, $r=2$, and fix $S(2h)=513$, $S(3h)=171$, and $S(4h)=171/2$. For $b=1/8$, a spectrum with multiplicities $18432,625$ at $x=1/8,3/5$ attains the sharp upper bound $S(h)=2679$. An independent reading above this value would rule out the combination of these calibration data, the mass cap, and the fixed-positive-weight model. With the same calibration and a receding cap, the sharp upper bound over positive real weights is asymptotic to $171e^{hY}$.

**Extrapolating to a smaller inverse cutoff with a third reading (hand derivation, ARGUED).** Fix the positive spectral weights and take $h>0$ and $0<p<r<u_0/h$. The two balance readings $S(u_0),S(u_0+h)$ fix the normalization $A=S(u_0)>0$ and the mean $m=S(u_0+h)/A$ of $x=e^{-hy}$ under the thermal weights. Fixing the finite reading $S(u_0-ph)$ fixes the negative-power moment $R=S(u_0-ph)/A$. The normalized prediction $S(u_0-rh)/A$ is the expectation of $f(x)=x^{-r}$. Write $g(x)=x^{-p}$ and let $T_{a,c}(k)$ be the expectation of $k$ under the two-point law at nodes $a,c$ with $a\le m\le c$ and $a<c$, using weights $(c-m)/(c-a)$ and $(m-a)/(c-a)$.

A cap $Y>0$ on the squared mass ratio gives $x\in[b,1]$ with $b=e^{-hY}$. Jensen's inequality and the endpoint chord give $b\le m\le1$ and $g(m)\le R\le T_{b,1}(g)$. Equality at the lower bound concentrates the thermal weight at $m$. Equality at the upper bound confines it to $b,1$, with weights fixed by the mean. Between those bounds, strict convexity makes $T_{b,t}(g)$ strictly increasing in $t$ and $T_{s,1}(g)$ strictly decreasing in $s$. The equations $T_{b,t}(g)=T_{s,1}(g)=R$ determine unique $t\in(m,1)$ and $s\in(b,m)$ and give feasible spectra. The normalized reading at the smaller inverse cutoff ranges over exactly

$$
[\,T_{s,1}(f),\ T_{b,t}(f)\,].
$$

Choose $H(x)=\alpha+\beta x+\gamma g(x)$ to match $f$ at $a,c$ and the slope of $f$ at $c$. Subtracting the tangent at $c$ gives a unique $\gamma$ because the tangent error of $g$ at $a$ is positive by strict convexity. For the error $E=f-H$,

$$
\frac{E''(x)}{g''(x)}=\frac{r(r+1)}{p(p+1)}x^{p-r}-\gamma .
$$

The right side is strictly decreasing and has at most one zero, which is simple if it exists. By Rolle's theorem with multiplicities, $E$ has at most three zeros. The interpolation conditions account for all three, so $a$ is a simple root and $c$ is double. Since $x^r E(x)\to1$ as $x\downarrow0$, the error changes from positive to negative only at $a$. Taking $(a,c)=(1,s)$ gives the lower bound and taking $(a,c)=(b,t)$ gives the upper bound. Both integrals use only the fixed $1,m,R$. Equality confines each spectrum to its two contact nodes, and mixtures of the extremizing spectra give all intermediate readings.

With the cap removed, if $0<m<1$ and $R>g(m)$, the node $s\in(0,m)$ still gives the same attained lower bound. Mix the mean-$m$ law on $\{a,1\}$ with the point at $m$, taking weight $\lambda_a=(R-g(m))/(T_{a,1}(g)-g(m))$ on the two-point law for sufficiently small $a>0$. The mean and negative-power moment stay exact. The heavy node $a$ contributes at least $(R-g(m))(1-m)a^{p-r}$ to the target, which diverges as $a\downarrow0$. Mixing spectra whose target moments reach at least $2^n$ with weights $2^{-n}$ for $n\ge1$ gives the same three finite readings and an infinite target. At $R=g(m)$ the spectrum always occupies just one level.

For example, take $u_0=4h$, $p=2$, $r=3$ and $b=1/4$. Put multiplicities $(40625,512)$ at nodes $(2/5,1)$ in one tower and $(65536,6561)$ at nodes $(1/4,2/3)$ in the other. Both give $(S(2h),S(4h),S(5h))=(7012,1552,928)$ and attain the sharp endpoints $16762$ and $20758$ at $h$, respectively. An observed $S(h)$ outside this interval would rule out the fixed-positive-weight model with these three readings and the stated mass cap. With the cap removed, the same three readings still force the lower bound $16762$ and permit arbitrarily large values.

   **Two readings with balance tolerances (hand derivation, `ARGUED`).** Let both positive real-weight spectra satisfy $0\le y\le Y$, with $0<Y<\infty$. Each reading $A_\pm=S_\pm(u_0)$ or $B_\pm=S_\pm(u_1)$ lies in its own strictly positive closed interval, and each difference between the two towers obeys a specified absolute tolerance. To test an earlier reading, take $0<v<u_0<u_1$ and set $h=u_1-u_0$, $b=e^{-hY}$ and $p=(u_0-v)/h$. In the coordinate $x=e^{-hy}$, multiply the spectral weights by $e^{-u_0y}$. The readings $A,B,S(v)$ are then the total heat weight, the first moment and the $x^{-p}$ moment. Add $bA_\pm\le B_\pm\le A_\pm$ to the reading constraints to obtain a compact polytope $P$. Each reading pair in it is realized by weight $A$ at the single node $B/A$.

   For fixed readings, convexity of $x^{-p}$ gives the lower bound $A(B/A)^{-p}$ and the endpoint chord gives the upper bound $(1+k)A-kB$, where $k=(b^{-p}-1)/(1-b)$. A single heat node attains the lower bound and a heat spectrum supported on $b,1$ attains the upper bound. The upper endpoint of $S_+(v)-S_-(v)$ is therefore

   $$
   \max_{P}\bigl[(1+k)A_+-kB_+-A_-(B_-/A_-)^{-p}\bigr].
   $$

   Exchange the towers and negate the result to get the lower endpoint. Mixing the two extremizing pairs of spectra realizes every intermediate value. To find the upper endpoint, fix the ratio $m=B_-/A_-$ at any maximizer. The objective becomes affine on the section $B_-=mA_-$ and attains its maximum at a vertex of that section. Every such vertex lies on a vertex or edge of $P$. In the relative interior of a face of dimension at least two, a point could move a short distance in both directions along the face while staying in the section. Thus the vertices and edges suffice for the sharp bound.

   Take $(v,u_0,u_1)=(1,2,3)$ and $b=1/4$. Give $(A_+,B_+,A_-,B_-)$ the respective windows $[3,12],[3,4],[2,8],[1,2]$ and the two tolerances $(1,2)$. Since $A_+\le A_-+1$, $B_+\ge3$ and $B_-\le2$, the objective is at most $11/2-(A_--5)^2/2$. It reaches $11/2$ only at $(6,3,5,2)$, in the relative interior of an edge. The plus tower has heat weights $4,2$ at $1/4,1$ and the minus tower has weight $5$ at $2/5$. Their earlier readings are $18$ and $25/2$. A measured signed gap above $11/2$ rules out these reading windows, tolerances and mass cap jointly under the positive-spectrum assumption.

**Sharp later-trace bounds from any earlier inverse cutoff (hand derivation, `ARGUED`).** Fix the positive spectral weights. Suppose two towers balance at $u_0,u_0+h$ and share a finite reading at any earlier inverse cutoff $v=u_0-ph>0$, where $h,p>0$. Divide the thermal weights at $u_0$ by the common reading $A=S(u_0)>0$ to obtain a probability measure in the coordinate $x=e^{-hy}$. The balance readings fix $m=E[x]$, and the earlier reading fixes $R=E[x^{-p}]$. At any later inverse cutoff $u_0+qh$, with $q>1$, the normalized reading is $E[x^q]$.

A cap $Y>0$ on the squared mass ratio gives $x\in[b,1]$, where $b=e^{-hY}$. For $a\le m\le c$ with $a<c$, let $T_{a,c}(k)$ be the mean of $k$ under the two-point law on $a,c$ with mean $m$ and weights $(c-m)/(c-a)$ and $(m-a)/(c-a)$. Put $g(x)=x^{-p}$ and $f(x)=x^q$. Jensen's inequality and the endpoint chord give the conditions $b\le m\le1$ and $g(m)\le R\le T_{b,1}(g)$. Equality at the lower bound concentrates the spectrum at $x=m$. Equality at the upper bound confines it to $b,1$. If $R$ lies strictly between the bounds, strict monotonicity of the chord slopes gives unique $s\in(b,m)$ and $t\in(m,1)$ such that $T_{b,t}(g)=T_{s,1}(g)=R$. This also shows that the conditions suffice. The exact range of the normalized later reading is then

$$
[\,T_{b,t}(f),\ T_{s,1}(f)\,].
$$

To verify both bounds, write $D_c k(x)=k(x)-k(c)-k'(c)(x-c)$. Since $f''(x)/g''(x)=q(q-1)x^{p+q}/[p(p+1)]$ strictly increases, the derivative ratio $(f'(x)-f'(c))/(g'(x)-g'(c))$ strictly increases as well. It is the weighted average of the curvature ratio over the segment with endpoints $x,c$, with weight $g''$. For fixed $c$, increasing $x$ removes smaller values on the left or adds larger values on the right. Averaging once more with weight $|g'(z)-g'(c)|$ gives the same monotonicity for $K_c(x)=D_c f(x)/D_c g(x)$. The function

$$
H_{a,c}(x)=f(c)+f'(c)(x-c)+K_c(a)D_c g(x)
$$

is a linear combination of $1,x,g(x)$, so the readings fix its integral. For $x\ne c$, the error is $D_c g(x)(K_c(x)-K_c(a))$ and has the sign of $x-a$. Taking $(a,c)=(b,t)$ gives the lower bound, and taking $(a,c)=(1,s)$ gives the upper bound. Equality confines the thermal weights to the two contacts, with weights fixed by the mean. Mixing the two spectra attains every reading between the bounds.

Without a mass cap and with $0<m<1$, every finite $R\ge g(m)$ is feasible, since $T_{a,1}(g)$ increases from $g(m)$ to infinity as $a$ decreases from $m$ to zero. When $R>g(m)$, the two-point law on $s,1$ still attains the upper bound. The infimum is $f(m)$ and strict Jensen inequality excludes equality. As $a\downarrow0$, mix in the law on $a,1$ with weight $(R-g(m))/(T_{a,1}(g)-g(m))$ and put the remaining thermal weight at $m$. The mean and negative-power moment stay exact while the mixing weight tends to zero, so the later reading tends to $f(m)$. When $R=g(m)$, the spectrum has a single level. When $m=1$, all the weight is at the massless level and $R=1$.

For example, take $u_0=3h$, $v=h$, and $b=1/4$. Put integer multiplicities $8192,2187$ at $x=1/4,2/3$ or $8125,256$ at $x=2/5,1$. Both spectra read $3506,776,464$ at $h,3h,4h$, respectively, and attain the sharp endpoints $296$ and $1696/5$ at $5h$. The two balance readings and the same cap alone allow the normalized interval $[3364/9409,193/388]$. The earlier reading narrows it to $[37/97,212/485]$. With the three readings and the cap specified, an observed heat trace at $5h$ outside the sharp bounds excludes this fixed positive-weight model.

## Contact spectra for heat-trace shortfalls from 5.052 to 5.861 {#sec-ou-appf-contact-spectra}

Use the subthreshold heat weight, exponent, and exposure budget of [Section 5.2](ch05-kinetic-trace-and-uv-ceilings.md#sec-ou-ch05-s02).

From $5.052$ to $5.075$, the twelve-hot rank-nine contact value crosses $2+J_7$ at a shortfall of approximately $5.068134587303$ to $5.073302065678$. The finite spectrum attains the value at the crossing. Beyond it, two capped weights tending to one approximate the supremum. Rank six reaches six equal hot weights and seven copies of $a$ at $B_6=6T(1-a)$. After coalescence the spectrum has six copies of $p$, one $q$, and six of $a$. Its coalescence shortfalls at the exponent endpoints are approximately $5.070688768351$ and $5.074886891033$.

The rank-seven cold remainder reaches $a$ at $B_7=6T((7-7a)/6)$, at shortfalls of approximately $5.076737741005$ and $5.081635550800$ at the exponent endpoints. Beyond that boundary the spectrum has six copies of $p$, one $q$, and seven of $a$, with $6p+q=7-6a$ and $6T(p)+T(q)=B_7$. On $5.075$ to $5.096$, rank twelve first regains finite attainment with sixteen copies of $p$ and one $q$, with $16p+q=12+a$ and $16T(p)+T(q)=B_{12}$. At the exponent endpoints the entry shortfalls are approximately $5.080493398$ and $5.087507386$. The seventeen hot weights coalesce at $B_{12}=17T((12+a)/17)$. The next spectrum has seventeen copies of $x=W(B_{12}/17)$ and cold remainder $12+a-17x$. The finite branch crosses back to $5+J_7$ at shortfalls of approximately $5.084471166$ to $5.094507917$. A finite spectrum attains the value at both crossings. Ranks eight through eleven are capped lifts of rank seven, and ranks thirteen and above have $N-12+J_{12}$. These lifted suprema are unattained. The rank-twenty-three Jensen base margin exceeds $0.00764267$.

From $5.096$ to $5.120$, the seven-hot rank-six spectrum crosses $1+J_5$ at a shortfall of approximately $5.111730662897$ to $5.114807262958$. The finite spectrum still attains the value at the crossing. Rank seven keeps its contact spectrum throughout. Every $N\ge8$ has $J_N=N-7+J_7$ with no finite maximizer. Direct interval comparisons cover ranks through twenty-three. At rank twenty-four, twenty-eight Jensen prefixes give a base margin above $0.01109652$ and a shifted-prefix increment below $0.946$.

From $5.120$ to $5.160$, rank nine regains finite attainment at a shortfall of approximately $5.147104409397$ to $5.154432781011$. Its spectrum has eleven copies of $p$, one $q$, and three of $a$. It ties $2+J_7$ at the crossing and wins strictly after it. Rank five's two equal hot weights cross the contact spectrum of one $p$, one $q$, and eleven copies of $a$ at shortfalls of approximately $5.153330214325$ to $5.156371784550$. Both rank-five spectra attain at the crossing. Rank six gives $1+J_5$, and rank eight gives $1+J_7$. Every $N\ge10$ has $J_N=N-7+\max(J_7,J_9-2)$, with no finite maximizer.

From $5.160$ to $5.206$, rank nine coalesces at $B_9=12T((9-2a)/12)$. The shortfalls at the exponent endpoints are approximately $5.195827945004$ and $5.202125129026$. The common spectrum has twelve equal hot weights and three copies of $a$. The following spectrum has twelve copies of $p$, one $q$, and two of $a$, with $12p+q=9-a$ and total exposure $B_9$. Every $N\ge10$ is a capped lift of rank nine. The Jensen base margin exceeds $0.00102917$.

On $5.206$ to $5.218$, the difference between this rank-nine contact value and $2+J_7$ decreases strictly with the shortfall and increases strictly with the exponent. The unique crossings for exponents $1.405$, $1.4065$ and $1.408$ occur at shortfalls of approximately $5.207987927047$, $5.210841014315$ and $5.213695461276$, respectively. At and before the crossing, the rank-nine contact spectrum attains the value. After the crossing, two capped weights tending to one yield $2+J_7$. Every $N\ge10$ still takes the larger of the two capped lifts, with no finite maximizer anywhere on this interval.

On $5.218$ to $5.253$, the rank-seven spectrum of six copies of $p$, one $q$, and seven of $a$ coalesces at $B_7=7T((7-6a)/7)$. The common spectrum has seven equal hot weights and seven copies of $a$. The shortfalls at the exponent endpoints are approximately $5.246239938930$ and $5.251137748725$. Beyond coalescence the spectrum has seven copies of $p$, one $q$, and six of $a$, with $7p+q=7-5a$. Rank five keeps its contact spectrum, rank six gives $1+J_5$, and every $N\ge8$ is a capped lift of rank seven. Direct comparisons cover ranks through twenty-five on both of the last two intervals. Thirty-one Jensen prefixes at rank twenty-six give base margins above $0.22275$ and $0.21730$, respectively, with shifted-prefix increments below $0.948$.

On $5.253$ to $5.270$, the rank-seven contact crosses $2+J_5$ at shortfalls of approximately $5.261172458849$ to $5.265329624076$. The rank-seven spectrum still attains the tie. Beyond it, the two capped weights tend to one. Rank five keeps its contact spectrum, rank six gives $1+J_5$, and every $N\ge8$ gives $N-7+J_7$. From $5.270$ to $5.292$ every $N\ge6$ is a capped lift of rank five. Both intervals have Jensen base margins above $0.21149$ using thirty-one prefixes at rank twenty-six.

On $5.292$ to $5.300$, rank five passes the common spectrum of two equal hot weights and eleven copies of $a$ at $B_5=2T((5-10a)/2)$. The corresponding shortfalls at the exponent endpoints are approximately $5.293671671526$ and $5.297170107093$. At larger shortfalls the spectrum has two copies of $p$, one $q$, and ten of $a$, with $2p+q=5-9a$.

After the rank-five coalescence, rank ten regains finite attainment at a shortfall of approximately $5.295283402722$ to $5.299655870546$. The finite spectrum has twelve copies of $p$, one $q$, and three of $a$, with $12p+q=10-2a$ and $12T(p)+T(q)=B_{10}$. It attains the value at its tie with $5+J_5$ and wins strictly after it. Ranks six through nine are capped lifts of rank five. Every $N\ge11$ gives $N-10+J_{10}$, with no finite maximizer. At rank twenty-six the Jensen base margin exceeds $0.21020$ and the shifted-prefix increment is below $0.948$.

On $5.300$ to $5.330$, rank ten passes from the packed contact to thirteen copies of $x=W(B_{10}/13)$, two copies of $a$, and cold remainder $10-a-13x$. The transition occurs at shortfalls of approximately $5.304778606406$ to $5.311894660415$, and both finite spectra attain at the tie. At $B_{10}=13T((10-2a)/13)$ the remainder reaches $a$. The shared spectrum has thirteen equal hot weights and three copies of $a$. Beyond it the contact has thirteen copies of $p$, one $q$, and two of $a$, with $13p+q=10-a$. The shortfalls at the exponent endpoints are approximately $5.312727154589$ and $5.319724025725$.

Rank eight regains finite attainment over $3+J_5$ at shortfalls of approximately $5.311122912618$ to $5.314962095685$. Its spectrum has seven copies of $p$, one $q$, and seven of $a$, with $7p+q=8-6a$. It then crosses the spectrum of eight equal hot weights $x=W(B_8/8)$, six copies of $a$, and remainder $8-5a-8x$ at shortfalls of approximately $5.319187904519$ to $5.325130885230$. At this second crossing both spectra attain the value. Rank nine is a capped lift of rank eight. Rank ten dominates the lower lifts through $5.330$, and each rank $N\ge11$ is a capped lift of rank ten.

From $5.330$ to $5.339$, three changes occur in a fixed order at each exponent. Rank seven first reenters from $2+J_5$ using seven copies of $p$, one $q$, and six of $a$. Rank six then leaves $1+J_5$ for three equal hot weights $x=W(B_6/3)$, ten copies of $a$, and cold remainder $6-9a-3x$. Rank seven subsequently returns to $1+J_6$. At the two exponent endpoints the respective shortfalls are approximately $(5.332919317382,5.334393814179,5.336479855461)$ and $(5.336723621303,5.337695249842,5.338978384640)$. Each crossing has finite attainment at the rank where it occurs.

On $5.339$ to $5.346$, rank five reaches three equal hot weights with ten copies of $a$ at $B_5=3T((5-9a)/3)$. The endpoint shortfalls of this seam are approximately $5.342528832191$ and $5.346027267759$. Beyond it, the three equal hot weights $x=W(B_5/3)$ remain optimal with the cold remainder $5-9a-3x$ and ten copies of $a$. Rank six retains its finite three-equal phase, rank seven is a lift of rank six, and rank eight retains its eight-equal phase. Across $5.330$ to $5.346$, rank ten's fourteen-hot contact ties $2+J_8$ at shortfalls of approximately $5.338080702216$ to $5.344011050300$, and the capped lift wins thereafter. The finite spectrum attains the tie. Every $N\ge11$ remains a capped lift of rank ten. Direct checks cover ranks through twenty-five, and at rank twenty-six thirty-one Jensen prefixes give a base margin above $0.20127825$ and a shifted-prefix increment below $0.948$.

As the shortfall grows from $5.346$ to $5.365$, rank five passes the preceding common-spectrum point, keeps three equal hot weights for an interval, and then switches to two copies of $x=W(B_5/2)$, eleven copies of $a$, and the cold remainder $5-10a-2x$. For each exponent there is one crossing, where both finite spectra attain the bound. For exponents $1.405$, $1.4065$, and $1.408$, the crossings are approximately $5.354951715462$, $5.356394042209$, and $5.357836152998$. Rank six still attains its bound with three equal hot weights, and rank seven has value $1+J_6$.

Rank eight reaches a common spectrum of eight equal hot weights and seven copies of $a$ at $B_8=8T((8-6a)/8)$. The shortfalls at the two endpoint exponents are approximately $5.356164560265$ and $5.361762057173$. At larger shortfalls the spectrum has eight copies of $p$, one of $q$, and six of $a$, with $8p+q=8-5a$ and $8T(p)+T(q)=B_8$. This finite spectrum gives $J_8$ strictly above the capped lifts from lower ranks. For each $N\ge9$, the supremum is $N-8+J_8$, approached as $N-8$ hot weights tend to one.

On $5.365$ to $5.380$, rank five keeps its two equal hot weights. Rank six reaches a common spectrum of three equal hot weights and eleven copies of $a$ at $B_6=3T((6-10a)/3)$. The shortfalls at the two endpoint exponents are approximately $5.368137667048$ and $5.372335789730$. At larger shortfalls, rank six attains its bound with three copies of $p$, one of $q$, and ten of $a$, where $3p+q=6-9a$ and $3T(p)+T(q)=B_6$. Rank seven remains $1+J_6$, rank eight continues to attain its bound with nine hot weights, and every $N\ge9$ remains a lift of rank eight.

On the wider interval, the mass cutoff for rank five admits the competing family with twelve repeated hot weights. After including that family in the comparison, thirteen repeated hot weights already exceed the mass budget. The interval replay covers uncapped competitors through rank twenty-five. Thirty-one Jensen prefixes at rank twenty-six start the induction. The base margins for the two windows exceed $0.19804022$ and $0.19381387$ respectively, and the shifted growth is below $0.949$ in both. Lean formalization of these interval certificates remains open.

From $5.380$ to $5.405$, ranks five, six, and eight retain their two equal hot weights, four-hot contact spectrum, and nine-hot contact spectrum respectively. Rank seven remains $1+J_6$. Ranks nine and ten are still capped lifts of rank eight. Rank eleven starts at $3+J_8$ and regains finite attainment with fourteen copies of $x=W(B_{11}/14)$, two of $a$, and the cold remainder $11-a-14x$. At exponents $1.405$, $1.4065$, and $1.408$, the unique crossing is approximately $5.389460163960$, $5.392701190285$, and $5.395940881895$ respectively. The finite spectrum attains the bound at the crossing and strictly exceeds $3+J_8$ thereafter.

The rank-eleven cold remainder then reaches $a$ at $B_{11}=14T((11-2a)/14)$. Its common spectrum has fourteen equal hot weights and three copies of $a$. The shortfalls at the two endpoint exponents are approximately $5.393581949295$ and $5.401278507544$. At larger shortfalls the maximizing spectrum has fourteen copies of $p$, one of $q$, and two of $a$, with $14p+q=11-a$ and $14T(p)+T(q)=B_{11}$. Each $N\ge12$ is a lift of rank eight before rank eleven returns and a lift of rank eleven after the crossing. The uncapped competitors fall strictly below the lift through rank twenty-five. At rank twenty-six, thirty-one Jensen prefixes give a base margin above $0.18781247$ and shifted growth below $0.949$.

From $5.405$ to $5.420$, the fifteen-hot contact spectrum continues to attain the rank-eleven bound. All higher ranks remain lifts of rank eleven, and the rank-twenty-six base margin exceeds $0.18384265$.

From $5.420$ to $5.440$, for each exponent rank eleven first crosses $3+J_8$. Its finite spectrum attains the bound at the crossing, and rank eleven returns to a lift of rank eight thereafter. At exponents $1.405$, $1.4065$, and $1.408$, the crossings are approximately $5.42279305801$, $5.42942722064$, and $5.43580302905$. Rank ten then crosses $2+J_8$ and regains finite attainment. The crossings at the same exponents are approximately $5.43012724769$, $5.43392397489$, and $5.43773138107$. The finite rank-ten spectrum has thirteen copies of $p$, one of $q$, and two of $a$, with $13p+q=10-a$ and $13T(p)+T(q)=B_{10}$. It attains the bound at the crossing and strictly exceeds the rank-eight lift at larger shortfalls. Twenty-four exponent subintervals bound the separation of the two crossings uniformly below by $0.00161065$.

Rank seven remains $1+J_6$ and rank nine remains $1+J_8$. When rank ten returns, rank eleven switches to $1+J_{10}$. For each $N\ge12$, the supremum is successively the lift of rank eleven, eight, and ten, with equal limiting values at the two crossings. The uncapped comparison covers ranks through twenty-five. At rank twenty-six, thirty-one Jensen prefixes give a base margin above $0.18000211$ and shifted growth below $0.949$.

From $5.440$ to $5.472$, rank ten reaches a common spectrum of fourteen equal hot weights and two copies of $a$ at $B_{10}=14T((10-a)/14)$. The shortfalls at the two endpoint exponents are approximately $5.462854468786$ and $5.469851339922$. At larger shortfalls the finite spectrum has fourteen copies of $p$, one of $q$, and one of $a$, with $14p+q=10$ and $14T(p)+T(q)=B_{10}$. Throughout this window rank ten strictly exceeds $2+J_8$, and each $N\ge11$ is a capped lift of rank ten. The rank-twenty-six Jensen base margin exceeds $0.17369817$.

From $5.472$ to $5.490$, the fifteen-hot rank-ten spectrum crosses $2+J_8$ again. The finite spectrum attains the bound at the crossing, after which the lift of rank eight prevails. Rank five also switches from two equal hot weights to one copy of $x=W(B_5)$, twelve copies of $a$, and the cold remainder $5-11a-x$. Both spectra attain the rank-five bound at their crossing. At exponents $1.405$, $1.4065$, and $1.408$, the rank-ten crossings are approximately $5.474009971114$, $5.477237401970$, and $5.480465782184$, while the rank-five crossings are approximately $5.476118253947$, $5.477626343183$, and $5.479133855993$. The rank-ten crossing has exponent derivative above $1.45$, and the rank-five crossing has derivative below $1.45$. The two curves meet once, near $u=1.406839137$.

Ranks six and eight keep their contact maximizers. Ranks seven and nine have values $1+J_6$ and $1+J_8$ respectively. Each $N\ge11$ is a lift of rank ten before the rank-ten crossing and a lift of rank eight after it. The two lifts give the same supremum at the crossing. In this window thirty-one Jensen prefixes at rank twenty-six give a base margin above $0.17040893$ and shifted growth below $0.949$.

From $5.490$ to $5.522$, rank five keeps one hot weight, rank six keeps its four-hot contact spectrum, and rank seven has value $1+J_6$. Rank eight reaches a common spectrum of nine equal hot weights and six copies of $a$ at $B_8=9T((8-5a)/9)$. The shortfalls at the two endpoint exponents are approximately $5.513177795879$ and $5.518775292788$. At larger shortfalls rank eight attains the bound with nine copies of $p$, one of $q$, and five of $a$, where $9p+q=8-4a$ and $9T(p)+T(q)=B_8$. Each $N\ge9$ is a lift of rank eight. The rank-twenty-six base margin exceeds $0.16390361$ and shifted growth is below $0.949$.

From $5.522$ to $5.555$, the rank-eight contact crosses $2+J_6$ and attains the bound at the crossing. At exponents $1.405$, $1.4065$, and $1.408$, the crossings are approximately $5.52447465351$, $5.52698562233$, and $5.52949814587$. Before each crossing, higher ranks are lifts of rank eight. After it each $N\ge7$ is a lift of rank six and its supremum is approached by finite spectra. The rank-twenty-six base margin exceeds $0.15841261$ and shifted growth is below $0.950$.

From $5.555$ to $5.574$, rank six first reaches a common spectrum of four equal hot weights and ten copies of $a$ at $B_6=4T((6-9a)/4)$. The shortfalls at the two endpoint exponents are approximately $5.561760250847$ and $5.565958373528$. It then attains the bound with four copies of $p$, one of $q$, and nine of $a$, with $4p+q=6-8a$ and $4T(p)+T(q)=B_6$. Rank eleven then crosses $5+J_6$ with fourteen copies of $p$, one of $q$, and two of $a$, where $14p+q=11-a$ and $14T(p)+T(q)=B_{11}$. Its finite spectrum attains the bound at the crossing. For the three exponents the rank-eleven crossings are approximately $5.562804256673$, $5.565343877198$, and $5.567875213565$, each strictly after the rank-six common spectrum. Ranks seven through ten stay lifts of rank six. Each $N\ge12$ is a lift of rank six before the rank-eleven crossing and of rank eleven after it. The rank-twenty-six base margin exceeds $0.15583902$ and shifted growth is below $0.950$.

From $5.574$ to $5.598$, rank nine regains finite attainment from $3+J_6$ with nine copies of $p$, one of $q$, and six of $a$, where $9p+q=9-5a$ and $9T(p)+T(q)=B_9$. At exponents $1.405$, $1.4065$, and $1.408$, the crossings are approximately $5.57803560512$, $5.58025510523$, and $5.58247027952$. Rank ten is a lift of the current rank-nine optimum. Rank eleven first switches to fifteen copies of $x=W(B_{11}/15)$, one of $a$, and the cold remainder $11-15x$. The crossings for the three exponents are approximately $5.579295751598$, $5.583185100755$, and $5.587073600171$. Both finite spectra attain the bound at each crossing. Rank eleven then reaches a common spectrum of fifteen equal hot weights and two copies of $a$ at $B_{11}=15T((11-a)/15)$. It subsequently has fifteen copies of $p$, one of $q$, and one of $a$, where $15p+q=11$ and $15T(p)+T(q)=B_{11}$. Rank eleven exceeds the lower-rank lifts throughout, each $N\ge12$ is a lift of rank eleven, and the rank-twenty-six base margin exceeds $0.14996859$.

From $5.598$ to $5.616$, rank seven first regains finite attainment with five copies of $x=W(B_7/5)$, nine of $a$, and the cold remainder $7-8a-5x$. The crossings for the three exponents are approximately $5.603118953389$, $5.60508103384$, and $5.607042889564$. Rank eight is a capped lift of the rank-seven optimum. Rank nine still attains its bound with ten hot weights, and rank ten is $1+J_9$. Rank eleven later crosses $2+J_9$ at approximately $5.606964068042$, $5.610309895702$, and $5.613658652845$. At each fixed exponent the crossings are separated by more than $0.00364889$, with rank seven regaining attainment first. Rank eleven's finite spectrum still attains the bound at its crossing, after which rank eleven is a lift of rank nine. Each $N\ge12$ is a lift of rank eleven before that crossing and of rank nine afterward. The rank-twenty-six base margin exceeds $0.14613764$, and shifted growth is below $0.950$ in both windows.

From $5.616$ to $5.634$, the previous rank-nine contact spectrum first crosses the spectrum with ten equal hot weights. The latter has ten copies of $x=W(B_9/10)$, five copies of $a$, and the cold remainder $9-4a-10x$. At exponents $1.405$, $1.4065$, and $1.408$, the crossings occur at approximately $5.616328211506$, $5.619563901320$, and $5.622798774618$. For each fixed exponent the crossing is unique and both finite spectra attain the optimum there.

As the shortfall increases, rank nine reaches a common spectrum of ten equal hot weights and six copies of $a$ at $B_9=10T((9-5a)/10)$. The shortfalls at the two endpoint exponents are approximately $5.630184675760$ and $5.636481859782$. When this coalescence lies within the window, the spectrum changes after it to eleven hot weights. It contains ten copies of $p$, one $q$, and five copies of $a$, with $10p+q=9-4a$ and $10T(p)+T(q)=B_9$. Ranks five, six, and seven retain their respective finite maximizers. Rank eight is $1+J_7$, and every $N\ge10$ is a lift of rank nine. The thirty-one Jensen prefixes at rank twenty-six give a base margin above $0.14357756$ and a shifted increment below $0.950$. Arb interval arithmetic certifies the classification on this window. Its Lean certificate remains open. [Heat-trace research issue](https://github.com/the-omega-institute/trureturing-books/issues/2657)

From $5.634$ to $5.650$, the previous rank-six contact spectrum coalesces with the five-equal-hot spectrum at $B_6=5T((6-8a)/5)$. The common spectrum has five equal hot weights and nine copies of $a$. At exponents $1.405$, $1.4065$, and $1.408$, the shortfalls are approximately $5.635815271093$, $5.637914508563$, and $5.640013393775$. After coalescence, five copies of $x=W(B_6/5)$, nine copies of $a$, and the cold remainder $6-8a-5x$ attain the optimum. Through this window rank eight is $1+J_7$, and every $N\ge10$ is still a lift of rank nine. The rank-twenty-six Jensen base margin exceeds $0.13833524$.

From $5.650$ to $5.666$, the eleven-hot rank-nine contact spectrum crosses $2+J_7$. The three crossing shortfalls are approximately $5.657146889713$, $5.659740564741$, and $5.662337314584$. For each fixed exponent the crossing is unique, and the finite contact spectrum still attains the value there. Thereafter the rank-nine supremum is the rank-seven lift. Every $N\ge10$ is a lift of rank nine before the crossing and of rank seven after it. Rank eight is $1+J_7$ throughout. The rank-six five-equal-hot spectrum continues to attain its optimum. Near coalescence the proof compares the slopes of the contact and equal spectra. Farther away it encloses the difference of their power sums directly. The rank-twenty-six Jensen base margin exceeds $0.13533305$, and the shifted increment stays below $0.950$ in both windows.

From $5.666$ to $5.683$, rank seven reaches a common spectrum of five equal hot weights and ten copies of $a$ at $B_7=5T((7-9a)/5)$. The outgoing spectrum has five copies of $p$, one $q$, and nine copies of $a$, with $5p+q=7-8a$ and $5T(p)+T(q)=B_7$. At exponents $1.405$, $1.4065$, and $1.408$, the coalescence shortfalls are approximately $5.667419148285$, $5.669868258666$, and $5.672316958080$. The rank-six spectrum with five equal hot weights crosses $1+J_5$ at about $5.671030936240$, $5.672890886079$, and $5.674750021373$. The finite spectrum still attains the optimum at the crossing, and the rank-five lift gives the supremum thereafter.

Rank twelve regains finite attainment with sixteen copies of $x=W(B_{12}/16)$, one copy of $a$, and the cold remainder $12-16x$. This spectrum attains the optimum starting at its crossing with $5+J_7$. The three crossing shortfalls are approximately $5.671016091872$, $5.674464908287$, and $5.677913908749$. Later, at $B_{12}=16T((12-a)/16)$, the spectra coalesce at sixteen equal hot weights and two copies of $a$. The outgoing spectrum has sixteen copies of $p$, one $q$, and one $a$, with $16p+q=12$ and $16T(p)+T(q)=B_{12}$. The three coalescence shortfalls are approximately $5.672787911537$, $5.676986386476$, and $5.681184156899$. Ranks eight through eleven are rank-seven lifts throughout. For every $N\ge13$, the supremum is lifted from rank seven before rank twelve enters and from rank twelve afterward. Arb interval certificates give rank-twenty-six Jensen base margins above $0.13412772$ and $0.13067786$ in the two subwindows.

From $5.683$ to $5.716$, the seventeen-hot rank-twelve contact spectrum crosses $5+J_7$ again. The three crossing shortfalls are approximately $5.689061476741$, $5.700140465364$, and $5.711074336931$. For each fixed exponent there is one crossing. The finite spectrum attains the optimum there, and the rank-seven lift gives the supremum thereafter. Rank six is $1+J_5$ throughout, the six-hot rank-seven contact continues to attain its optimum, and ranks eight through eleven are rank-seven lifts. For every $N\ge13$, the supremum is lifted from rank twelve before the crossing and from rank seven after it. The Jensen base margin exceeds $0.12142779$, and the shifted increment is below $0.951$.

For the comparison at a contact coalescence, put $F_u(w)=w^u$ and $w(t)=q+t(p-q)$. When $a\le q<p<1$, the ratio of the two first-derivative differences equals
$$
\frac{\int_0^1 F_u''(w(t))\,dt}{\int_0^1 T''(w(t))\,dt}.
$$
The denominator is strictly positive when $p>a$. The ratio extends continuously to $F_u''(p)/T''(p)$ on the diagonal $p=q>a$, and the domain includes $q=a<p$. For fixed $u>1$, as $(p,q)$ approaches $(a,a)$ within this domain, the numerator tends to a positive number and the denominator tends to zero from above. The ratio tends to positive infinity.

From $5.716$ to $5.758$, rank eleven regains finite attainment at its crossing with $4+J_7$, with fifteen copies of $p$, one $q$, and one $a$. Here $15p+q=11$ and $15T(p)+T(q)=B_{11}$. The spectrum then reaches sixteen equal hot weights and one $a$ at the common budget $B_{11}=16T(11/16)$. The outgoing spectrum has sixteen copies of $p$ and one $q$, with $16p+q=11+a$ and $16T(p)+T(q)=B_{11}$. It crosses $4+J_7$ again, attaining the optimum at the crossing. At the three exponents, the entry shortfalls are approximately $5.71786466880$, $5.72180672582$, and $5.72575932580$. The coalescence shortfalls are $5.729858148760$, $5.733706750788$, and $5.737554707009$, and the return shortfalls are $5.73899693459$, $5.74261047264$, and $5.74622110824$.

At each fixed exponent, rank eleven returns to its capped lift before the eleven-hot rank-nine contact crosses $2+J_7$ and regains finite attainment. The three rank-nine crossings are approximately $5.744775642337$, $5.748393636887$, and $5.752023112735$. Rank eight is $1+J_7$ throughout. Rank ten is lifted from rank seven before rank nine enters and from rank nine afterward. Rank eleven is also lifted from rank nine after that entry. For every $N\ge12$, the supremum is lifted successively from ranks seven, eleven, seven, and nine. In the two subwindows divided at $5.742$, the rank-twenty-six Jensen base margins exceed $0.11480800$ and $0.11165247$, and both shifted increments stay below $0.951$.

The leading term of the contact slope at the cold corner is also determined. Put $s=(p+q)/2-a$. As the corner is approached through the same admissible domain, $s$ times the integral ratio tends to $2u(u-1)a^{u+1}$. Since $T''(a)=0$ and $T'''(a)=1/(2a^3)$, the first-order remainder can be bounded uniformly over the segment. The average of $w(t)-a$ is exactly $s$. Dividing the denominator by $s$ therefore gives the limit $1/(2a^3)$, while the numerator tends to $u(u-1)a^{u-2}$.

From $5.758$ to $5.800$, rank nine first reaches a common spectrum of eleven equal hot weights and five copies of $a$ at $B_9=11T((9-4a)/11)$. The three coalescence shortfalls are approximately $5.780114948000$, $5.783263804204$, and $5.786412132022$. The outgoing spectrum has eleven copies of $p$, one $q$, and four copies of $a$, with $11p+q=9-3a$ and $11T(p)+T(q)=B_9$. It then crosses $2+J_7$ at about $5.790087789475$, $5.792985544140$, and $5.795884225896$. The finite spectrum still attains the optimum at the crossing, and rank nine is lifted from rank seven thereafter. Rank eight remains $1+J_7$. Every $N\ge10$ is lifted from rank nine before its return and from rank seven afterward. The rank-twenty-six Jensen base margin exceeds $0.10207134$, and the shifted increment is below $0.951$.

From $5.800$ to $5.827$, the one-hot rank-five and six-hot rank-seven spectra still attain their optima. Rank six is $1+J_5$, and every $N\ge8$ is lifted from rank seven. The rank-twenty-six Jensen base margin exceeds $0.09738922$.

From $5.827$ to $5.841$, rank seven reaches six equal hot weights and nine copies of $a$ at $B_7=6T((7-8a)/6)$. The outgoing spectrum has six copies of $p$, one $q$, and eight copies of $a$, with $6p+q=7-7a$ and $6T(p)+T(q)=B_7$. The coalescence shortfalls at the three exponents are approximately $5.829094426308$, $5.831543536689$, and $5.833992236103$. For each exponent, rank twelve crosses $5+J_7$ after that coalescence, at about $5.829470256495$, $5.832329404397$, and $5.835179093321$. From the crossing onward the finite spectrum of sixteen copies of $p$, one $q$, and one $a$ attains the optimum, with $16p+q=12$ and $16T(p)+T(q)=B_{12}$. Ranks eight through eleven are still rank-seven lifts. Every $N\ge13$ is lifted from rank seven before rank twelve enters and from rank twelve afterward. The rank-twenty-six Jensen base margin exceeds $0.09523044$.

From $5.841$ to $5.850$, rank ten first crosses $3+J_7$ and regains finite attainment. The attaining spectrum has eleven copies of $p$, one $q$, and five copies of $a$, with $11p+q=10-4a$ and $11T(p)+T(q)=B_{10}$. The crossing shortfalls at the three exponents are approximately $5.842641654510$, $5.845134809244$, and $5.847622048512$. Rank seven then returns to $2+J_5$, with its finite spectrum still attaining at the crossing. The three return shortfalls are approximately $5.844801092704$, $5.846859549516$, and $5.848919602573$. At each fixed exponent the shortfall $5.8437+1.55(u-1.405)$ lies strictly between the two crossings.

Rank six remains $1+J_5$. Ranks eight and nine lift from rank seven until its return and from rank five thereafter. Rank eleven lifts from rank seven until the rank-ten entry and from rank ten thereafter. Rank twelve remains finitely attained and strictly exceeds the lifts from ranks five, seven, and ten. Every $N\ge13$ lifts from rank twelve. The interval certificate gives a rank-twenty-six Jensen base margin greater than $0.09408981817$ and a shifted prefix increment below $0.951$.

From $5.850$ to $5.861$, rank ten returns to $5+J_5$. Its crossing shortfalls at the three exponents are approximately $5.851851151159$, $5.852332779769$, and $5.852926531501$. The finite contact spectrum still attains at the crossing. Rank eleven lifts from rank ten until this crossing and from rank five thereafter. Each of ranks six through nine lifts from rank five.

Rank twelve first moves from a contact spectrum with sixteen copies of $p$, one $q$, and one $a$ to seventeen equal hot weights and a cold remainder. The three switch shortfalls are approximately $5.851005407393$, $5.855232279559$, and $5.859458257866$. Both spectra attain at the switch. At $B_{12}=17T(12/17)$ the equal-hot spectrum has seventeen copies of $12/17$ and one $a$. The outgoing spectrum has seventeen copies of $p$ and one $q$, with $17p+q=12+a$ and $17T(p)+T(q)=B_{12}$. The three common-spectrum shortfalls are approximately $5.853144922509$, $5.857343397449$, and $5.861541167872$. The rank-twelve optimum is finitely attained throughout the window, and every $N\ge13$ remains a rank-twelve lift. The rank-twenty-six Jensen base margin exceeds $0.09074726139$, and the shifted prefix increment stays below $0.952$.

## Neutral thresholds, gravitational partial waves and cutoff dependence {#sec-ou-appf-neutral-threshold-partial-waves}

Use the spectator benchmark of Chapter 8, with one-loop gauge matching, the free proper-time vacuum and Newton moments, and coherent tree-level spin-zero and spin-two gravitational partial waves. Write $\mu$ for the matching scale. Each new neutral set contains two real scalar degrees of freedom and one Weyl field with a common mass. The mass and scalar-curvature coupling assumptions are specified for each calculation below.

Heavy neutral sets test the mass assumption behind the light-channel bound. Require $m_N\ge\mu$, so that their pair threshold lies at or above the second test energy $2\mu$. The proper-time weight per minimally coupled set is then at most $E_2(1)$ times that of a massless set. For the same fitted deficit, the required number is at least $386.972385/E_2(1)\simeq2605.95350$. With $2606$ sets, the Newton target fixes a common mass ratio $m_N/\mu\simeq1.00000604$. Their on-shell pair threshold lies just above $2\mu$, although virtual contributions still enter the Newton moment.

Moving these pairs above threshold also leaves a scattering test using only the original light fields. The $69$ light complex scalar components through $M_Q$ have minimal coupling and give $|a_0(2\mu)|\simeq0.53741$ in the same massless tree approximation. This subset reaches $|\operatorname{Re}a_0|=1/2$ at $E/\mu\simeq1.92913$. The heavy construction can satisfy the algebraic Newton and vacuum equations while closing its added production channels through the tested energies. The original light scalar sector already limits perturbative control at the higher test energy.

How quickly does the scalar wave of the heavy neutral sets grow once their pair channel opens? Let $E=\sqrt s$, $e=E/(2m_N)>1$ and $\beta=\sqrt{1-e^{-2}}$. For a minimally coupled scalar pair, the trace part of the graviton vertex is proportional to $s+2m_N^2$. This multiplies the massless scalar amplitude by $(1+2m_N^2/s)^2$ for two equal-mass vertices. In a channel normalized to include the two-body phase space, a further factor $\beta$ enters. The coherent $s$-channel partial wave of $n$ complex species in the same large-species approximation is therefore

$$
 |a_0|=\frac{nG_N(2m_N)^2}{12}\,\beta\,\bigl(e+1/(2e)\bigr)^2.
$$

Both factors depending on $e$ increase above threshold. For $n=2606$ and the fitted heavy singlet mass, the scalar subset alone reaches $1/2$ at $E/(2m_N)-1\simeq5.99339\times10^{-5}$, or $E/\mu\simeq2.00013195$. The velocity there is only $\beta\simeq0.01095$. The retained mass and phase-space dependence resolves a narrow energy interval that the massless approximation cannot describe. [Massive scalar graviton partial wave, equation (4.4)](https://doi.org/10.1007/JHEP11(2020)136)

One can relax the assumptions on the original light scalars as well. Allow their curvature couplings to vary, keep the heavier original fields fixed, and permit extra free light neutral scalars, Weyl fields and massless Abelian vectors. Require the additions to cancel the ordinary character separately at each mass. Let $2L$ be the number of new real scalars and $V$ the number of new vectors. The shell counts then give $L+V$ new Weyl components in total. At $E=k\mu$ the spin-two criterion requires $L+3V\le(3/5)[20/(kq)^2-175]$, with $q=\mu/M_P$. Each extra vector uses part of this allowance and has negative net Newton weight even after counting the additional Weyl component.

For the $69$ original complex light scalar components, denote their proper-time weights by $e_j=E_2(m_j^2/\mu^2)$ and put $S_1=\sum_j e_j$, $S_2=\sum_j e_j^2$. The spin-zero criterion bounds the sum of the squared trace couplings of old and new scalars by $6/(kq)^2$ in complex-scalar units. Cauchy–Schwarz and the unit upper bound on each new kernel therefore bound the improvement over the original minimally coupled Newton moment by

$$
 \Delta K\le\frac{q^2 L-2q^2 S_1+2\sqrt{(6/k^2)q^2(L+S_2)}}{12\pi}.
$$

The right side increases with $L$, and the largest allowed integer $L$ occurs with $V=0$. At the joint fit this gives $L\le408$ and $\Delta K<0.60118$ for $k=1$. For $k=2$ it gives $L\le23$ and $\Delta K<0.02399$. The required increment is about $0.71953$. Even redistributing the light scalar trace couplings does not supply it under these scattering and spectrum assumptions.

The link spectrum gives a spin-two test at the higher diagnostic energy that is independent of scalar curvature improvement. In the coherent tree $s$ channel write $|a_2(E)|=G_NE^2 N_{\rm eff}(E)/40$. For a real scalar of mass $M$ the weighted count is $\beta^5/3$, with $\beta=\sqrt{1-4M^2/E^2}$ above threshold and zero contribution below. For one Weyl component in a massive pair the weight is $\beta^3[1+8M^2/(3E^2)]$, normalized to one at zero mass. These factors follow from the squared transverse spin-two matrix elements with two-body phase space. The scalar trace improvement drops out of the transverse traceless projection. [Spin-two matter threshold factors, appendix B](https://doi.org/10.1007/JHEP04(2020)036)

At $E=2\mu$ the light fields through $M_Q$ in the joint fit give $N_{\rm eff}\simeq174.99982$. Now include just the real scalar components at the four link-sector squared masses $M^2/v^2=(2,5-\sqrt5,3,4)$. Counting the original scalars and their assigned partners gives multiplicities $(48,24,102,90)$. With $\mu^2/v^2\simeq11.77704$ their additional weighted count is about $41.07984$. This subset gives $|a_2(2\mu)|\simeq0.50489$ and already reaches $1/2$ at $E/\mu\simeq1.99168$. The result uses the actual masses of the open channels. It persists in the tree diagnostic when neutral singlet thresholds are moved above $2\mu$ or scalar trace couplings are varied with the spectrum fixed.

The complete open-channel spin-two sum can be evaluated with the same two-body phase space. For a real massive vector also include its physical longitudinal polarization. Its weight is $\beta(13+56x+48x^2)/3$ for $x=M^2/E^2<1/4$. A massless gauge vector has weight $4$. Use the previously assigned component masses for the $726$ real scalars and $465$ Weyl components before adding new neutral sets, together with the $12$ massless and $60$ massive vectors. At $2\mu$, the scalar, fermion and vector contributions to $N_{\rm eff}$ are about $(94.7511,226.2323,157.2533)$, respectively. In this coherent tree channel all contributions enter with the same sign. [Two-body spin-two weights for scalars, fermions and vectors](https://doi.org/10.1007/JHEP04(2020)036)

Before adding the new neutral sets, $|a_2(\mu)|\simeq0.14946$ and $|a_2(2\mu)|\simeq1.11744$. The first crossing of $1/2$ occurs at $E/\mu\simeq1.56069$. These values also apply to the solution with $2606$ heavy sets, whose channels are closed throughout this interval. With the $387$ light sets required in the minimal-count fit, one obtains $|a_2(\mu)|\simeq0.52622$, $|a_2(2\mu)|\simeq2.62452$ and a first crossing at $E/\mu\simeq0.97603$. Each open species contributes an increasing partial-wave magnitude as $E$ rises. Both singlet choices exceed the spin-two tree criterion at the higher test energy, while only the light choice exceeds it already at $\mu$ for this spectrum.

Changing the site assignment can place the joint fit below both coherent tree bounds. At each of the $105$ assignments, solve the colored vacuum and one-loop gauge equations together, treating the up-type and down-type exceptional scalar separately. Demand $\alpha_i<1$ at every site, and use minimally coupled neutral sets with pair threshold above $2\mu$. For the full pre-existing spectrum the spin-zero sum at energy $E$ has prefactor $G_NE^2/12$. In terms of $x=M^2/E^2$ and the open-channel velocity $\beta$, the weights for one real scalar, one Weyl component of a massive pair, and one massive real vector are $\beta(1+2x)^2/2$, $x\beta^3$, and $\beta(1-4x+12x^2)/2$, respectively. They follow from the mass-dependent stress-tensor trace matrix elements. At tree level a massless vector has zero trace weight. [Mass-dependent trace couplings and widths, appendix B](https://doi.org/10.1007/JHEP04(2020)036)

For each exceptional scalar choice, $91$ of the enclosed fits pass the site coupling condition, $66$ of these pass the spin-two test at $2\mu$, and $55$ pass both spin tests there. The least heavy neutral multiplicity among those fits occurs at $p=(0,9,4)$ for both choices. The down-type fit needs $10027$ sets. The up-type fit needs $9623$, at $\mu\simeq1.10757\times10^{18}\,\mathrm{GeV}$ and $m_N/\mu\simeq1.00002473$. Its spin-zero and spin-two magnitudes at $2\mu$ are about $0.45711$ and $0.22509$. Each open contribution to the partial-wave magnitude is nondecreasing with energy, so these two tree tests hold up to $2\mu$ on that branch. The counts refer to the enclosed joint roots with the specified color spectrum and $m_N\ge\mu$. The many virtual species still enter the proper-time Newton term, and tree tests alone do not establish control of loop corrections.

Allow each minimally coupled neutral set to have its own mass, including values below $\mu$. At $E=2\mu$ an open set has speed $b=\sqrt{1-m_N^2/\mu^2}$. Summing its scalar and Weyl components gives spin-zero weight $c(b)=(9b-5b^3)/4$ and spin-two weight $5b^3/3$. Its Newton kernel is $E_2(1-b^2)$. A closed set has zero scattering weight and contributes at most $E_2(1)$ to the kernel sum. At a fixed joint root the available spin-zero weight is $3(1/2-|a_0^{\rm base}|)/q^2$. These relations bound the achievable Newton sum at a fixed integer number of sets.

For the spin-zero bound, any set with $c\ge1$ can be replaced in the maximization by a massless set of unit cost and unit kernel. For $0\le c<1$ the efficient branch has $0\le b<(\sqrt{105}-5)/10$. On it $c(b)$ increases and is concave, while $E_2(1-b^2)$ increases and is convex in $b$. The maximum kernel as a function of cost is therefore convex, including the upward endpoint value at $c=1$. For a fixed total cost, moving weight from a smaller to a larger interior cost until one hits an endpoint increases the sum. Hence a sharp spin-zero upper bound uses full unit costs, at most one fractional cost, and the remaining sets at threshold. The spin-two condition must also be checked on a realizing spectrum.

Scanning the previously enclosed roots gives a minimum of $9901$ sets for the down-type choice and $9537$ for the up-type choice, both at $p=(0,9,4)$. For the latter, take $15$ massless sets, one at $m_N/\mu\simeq0.95484203$, and $9521$ at $m_N/\mu\simeq1.00003047$. Varying the last mass within its enclosure fits the Newton deficit. The total spin-two wave at $2\mu$ is about $0.24570$, and the spin-zero wave stays within the tree bound. Thus the spin-zero counting lower bound is attainable under both constraints in this branch.

The $9537$-set minimum can also be attained with strictly positive masses while using two singlet fermions for the two-pulse Omega lepton matrix $U$ from zero $11431$. At the up-type root $p=(0,9,4)$, give the $15$ light sets the same mass $M_a$ and couple only two of their Weyl fermions to the lepton doublets. For $k=2,3$ use the columns $i\sqrt{2M_a m_k}\,U_{:k}^*/v_{\rm EW}$ and impose a sign symmetry on all the uncoupled singlet fermions. As in the earlier neutrino threshold example, $(m_2,m_3)=(0.0086,0.050)\,\mathrm{eV}$ and a threshold magnitude $m_h^2/2$ fix $M_a\simeq6.84245\times10^6\,\mathrm{GeV}$. The flavor directions and threshold magnitude are imposed inputs.

Keep the two real scalars in each set at their fermionic partner's mass in the unbroken phase. Give one more set mass $0.955\mu$ and the remaining $9521$ a common mass. Solving the Newton equation for that last mass gives $m_N/\mu\simeq1.00003045$. At $E=2\mu$ the spin-zero and spin-two wave magnitudes are about $0.49999732$ and $0.24570191$, respectively. The free flat vacuum contribution of each set still vanishes at every cutoff. This gives an explicit realization of the same integer lower bound with the aligned seesaw, using tree gravitational waves, the free proper-time sums and the leading singlet threshold. The scalar partners' Higgs portals are set to zero in this calculation.

The singlet threshold and the Higgs dependence of the proper-time vacuum can be tested on the same mass shell. Write $x=H^\dagger H$. At $x=0$ let the four real scalar partners of the two coupled Weyl fermions have squared masses $M_a^2+\kappa_j x$. In each aligned seesaw block the heavy squared mass has slope $2|y_i|^2$, whereas the light squared mass has zero slope. Thus the signed sum of squared-mass slopes is $L=\sum_j\kappa_j-4\sum_i|y_i|^2$. At any positive cutoff $Q$ this shell contributes $Q^2 E_2(M_a^2/Q^2)L/(4\pi M_P^4)$ to $\partial C/\partial x$ at the origin. Since the kernel is positive, erasing that linear vacuum response requires $L=0$.

At matching scale $M_a$ the same shell contributes $-M_a^2 L/(32\pi^2)$ to the one-loop Higgs quadratic coefficient in the $\overline{\mathrm{MS}}$ effective potential. Hence canceling its linear proper-time vacuum response cancels its quadratic Higgs threshold as well. For the illustrative couplings the required portal sum is $5.29118\times10^{-8}$. The scalar correction then cancels the fermionic $+7843.78125\,\mathrm{GeV}^2$. With the portals instead held at zero, raising the Higgs background to $v_{\rm EW}^2/2$ changes this sector's free vacuum moment at $Q=\mu$ by about $-7.04683\times10^{-45}$. The estimate includes the two light and two heavy Majorana eigenvalues after mixing. The conclusion depends on their common heavy shell and isolates its contribution from the other electroweak thresholds. [One-loop effective potential](https://arxiv.org/abs/hep-ph/0111209)

A second Higgs-background derivative tests how far this cancellation can go. Let $t_i=|y_i|^2$, $T=\sum_i t_i^2$ and $z=M_a^2/Q^2$. Assume scalar squared masses linear in $x=H^\dagger H$, with slopes $\kappa_j$ on the same heavy shell. In each seesaw block the squared masses through order $x^2$ are $M_a^2+2t_i x-t_i^2 x^2/M_a^2$ and $t_i^2 x^2/M_a^2$. Including the light state is important because it samples the kernel at zero mass. Differentiating the vacuum moment twice, a vanishing second derivative requires

$$
\sum_j\kappa_j^2=4T[1-R(z)],\qquad R(z)=\frac{1-e^{-z}}{z E_1(z)}.
$$

Here $R(z)>0$. If only the four scalar partners carry portals and the first derivative vanishes, Cauchy's inequality gives $\sum_j\kappa_j^2\ge4(\sum_i t_i)^2>4T$ for two nonzero couplings. Thus the second derivative is strictly negative for any choice of the four portals satisfying the first condition.

Even adding more scalar portals on the same mass shell leaves a two-cutoff test. The ratio $R(z)$ is the integral of $e^{-zv}$ over $[0,1]$ divided by the integral of $e^{-zv}/v$ over $[1,\infty)$. Its logarithmic derivative is strictly positive because the denominator samples larger $v$. Hence two distinct cutoffs require different values of the same sum of squared portal couplings if $T>0$. For the aligned example the required $\sum_j\kappa_j^2/T$ is about $3.92163$ at $\mu$ and $3.92371$ at $2\mu$. The four-partner first-derivative condition puts it above $5.33646$. These constraints concern a common heavy mass and scalar squared masses with no independent $x^2$ term.

Splitting the portals between different masses changes the first-derivative test. Let $z_i=M_i^2/\mu^2$ and let $P_i$ be the net signed squared-mass slope on each shell at $H=0$. Canceling the vacuum response at $\mu$ and $2\mu$ imposes $\sum_i E_2(z_i)P_i=\sum_i E_2(z_i/4)P_i=0$. For distinct masses the ratio $E_2(z/4)/E_2(z)$ is strictly increasing. Indeed, after a change of variable it is one quarter of one plus the ratio of the integrals of $e^{-zv}/v^2$ over $[1/4,1]$ and $[1,\infty)$. The first integral samples smaller $v$. Hence with just two distinct masses these constraints force both net slopes to zero, canceling the common-scale one-loop quadratic threshold.

Three distinct masses suffice if the net slopes can be adjusted independently. Use the three masses in the strictly positive $9537$-set example and evaluate the $\overline{\mathrm{MS}}$ potential at renormalization scale $\mu$. The quadratic threshold is $\mu^2\sum_i z_i(\log z_i-1)P_i/(32\pi^2)$. Setting it equal to $m_h^2/2$ gives a third linear equation whose dimensionless coefficient matrix has determinant near $-0.004413$. In ascending mass order the unique net slopes are about $(-3.32\times10^{-30},1.690\times10^{-28},-1.703\times10^{-28})$. At the lightest shell, the first entry is the residual after the portals compensate the two seesaw Yukawas. At $3\mu$ the kernel sum $\sum_i E_2(z_i/9)P_i$ is about $-1.34\times10^{-30}$. This fit uses the threshold at a specified common renormalization scale and cancels only the two imposed linear vacuum responses.

Can a positive quartic trace on the internal shell supply the portal signs in the three-mass fit? Consider the specific potential $g\operatorname{Tr}(hA+sB)^4$, with $g>0$ and Hermitian finite matrices $A,B$ for real Higgs and singlet directions $h,s$. By cyclicity the coefficient of $g h^2s^2$ equals $4\operatorname{Tr}(A^2B^2)+2\operatorname{Tr}(ABAB)$. Equivalently it is $2\|AB\|_{\rm F}^2+\|AB+BA\|_{\rm F}^2$. It is therefore nonnegative even for noncommuting directions. For anticommuting Pauli matrices the second squared norm vanishes but the first term remains positive. Applying the identity to every real linear combination of singlet directions gives a positive semidefinite direct portal matrix.

On the heaviest shell of the fit the singlet fermions have zero lepton Yukawas. Its required negative net slope, about $-1.70\times10^{-28}$, would then have to come from its scalars. The direct quartic trace just described cannot produce that sign when the mass eigenstates have no additional background-dependent mixing. This excludes that restricted potential as the origin of the three fitted slopes. Cubic mixing with other fields or independent potential terms would change the relation between the trace coefficient and the physical squared-mass slopes.

Background-dependent mixing also has a sign constraint if the mixed scalar spectrum ends at the shell with the required negative slope. For a real Higgs direction $h$ write the Hermitian squared-mass matrix as $D+hB+h^2 C$, where $C$ is positive semidefinite. Assume that $B$ vanishes within each degenerate eigenspace of $D$, so the first mass shifts are quadratic in $h$. For a group of heavy eigenstates $I$ separated by a gap above all remaining levels, the sum of the slopes with respect to $h^2$ is

$$
\operatorname{Tr}_I C+\sum_{i\in I,\ j\notin I}\frac{|B_{ij}|^2}{d_i-d_j}\ \ge 0 ,
$$

where $d_i$ are the unperturbed squared masses. This is the trace of second-order Hermitian perturbation theory. Contributions connecting two levels within $I$ cancel in pairs, and tracing within a degenerate eigenspace gives the same formula. In particular, mixing with lower scalar levels alone cannot give the highest shell a negative net slope.

For a two-level example, put the old singlet at $m/\mu=1.00003045$ and a hypothetical additional level at $1.1\mu$. With zero direct slopes and an off-diagonal entry $b h$, the lower slope is $-|b|^2/[(1.1\mu)^2-m^2]$. Achieving $-1.7031\times10^{-28}$ requires $|b|\simeq6.62\times10^3\,\mathrm{GeV}$ for the stated $\mu$. The upper level simultaneously acquires the opposite slope and contributes about $1.87\times10^{-29}$ to the linear vacuum kernel sum at $\mu$. A gauge-invariant realization of the mixing must specify the additional level's charges and include this extra contribution in the fit.

Refitting the slopes after introducing the upper level gives a different test from assigning the old negative slope to it unchanged. Keep the three original masses in ascending order and let the fourth be $M_d$. Use total signed slopes $(P_a,P_b,-t,t)$ with $t=|b|^2/(M_d^2-M_c^2)$ from a single two-level mixing. Here $P_a$ includes the light seesaw fermions, and $P_b$ is a direct scalar slope. In the two vacuum equations and the common-scale Higgs threshold equation, a kernel row $F$ now has coefficients $(F(z_a),F(z_b),F(z_d)-F(z_c))$. The same three target values therefore determine $P_a,P_b,t$ at each specified $M_d$.

For $M_d=1.1\mu$ the unique solution has $t<0$, which cannot arise from this mixing. For $M_d=1.5\mu$ it instead gives $P_a\simeq5.02\times10^{-31}$, $P_b\simeq1.853\times10^{-30}$ and $t\simeq6.727\times10^{-30}$. The light and middle direct scalar sums can both be positive after including the known light fermion slopes. The required off-diagonal coefficient has $|b|\simeq3.212\times10^3\,\mathrm{GeV}$. A real singlet and the neutral component of an added scalar doublet can mix through a term proportional to $S H^\dagger D$ and its Hermitian conjugate when $D$ has the Higgs charges. The unused components are assumed to have zero background slopes here. The linear kernel sum at $3\mu$ is about $5.92\times10^{-31}$. Establishing a joint model with this extra doublet still requires recomputing its gauge, Newton and vacuum contributions already at $H=0$.

The added doublet can be tested as part of a degenerate vectorlike pair of complete $\mathbf5+\overline{\mathbf5}$ multiplets at $1.5\mu$. In each representation take one complex scalar and one Weyl fermion. In the unbroken background this adds $20$ real scalar and $20$ fermion polarizations, balanced at the same mass. The free flat vacuum sum from the pair vanishes at every cutoff. For each representation the normalized hypercharge index is $(3/5)[3(1/3)^2+2(1/2)^2]=1/2$, equal to both non-Abelian indices. The scalar and Weyl one-loop factors sum to one, so the complete pair contributes equally to the three inverse-coupling slopes. Their one-loop differences are unchanged across this common threshold.

At fixed matching root the new minimal Newton weight is that of $10$ neutral sets of mass $1.5\mu$. This adds $10E_2(2.25)\simeq0.27185$ in massless-set units, or $0.00017803$ to $K(\mu)$. Keep the $15$ light neutral sets and the one at $0.955\mu$ fixed. Then $9519$ closed sets at $m_N/\mu\simeq1.00002443$ suffice to recover $K(\mu)=1$, for a total of $9535$ original-type neutral sets plus the added complete pair. The four-shell slope fit still permits mixing with $|b|\simeq3212\,\mathrm{GeV}$. At $2\mu$ the new complete pair is kinematically closed, and the two tree-wave magnitudes are about $0.49999732$ and $0.24570191$. This calculation holds $\mu$ and the gauge boundary fixed. A microscopic assignment to the product-group sites must also fix the common inverse coupling and its matter trace with these extra representations.

A neutral set that is kinematically closed at $2\mu$ still contributes to local curvature terms in the free proper-time calculation. Consider the Weyl-tensor-squared term in the proper-time interval $[1/(4\mu^2),1/\mu^2]$. In the free-field normalization, two real scalars and one Weyl fermion carry $c=2/120+1/40=1/24$. Write $z=m_N^2/\mu^2$ and strip off the common determinant and loop prefactors. The dimensionless band weight of the neutral sector is then $D=\sum_i B(z_i)/24$, where $B(z)=\int_{1/4}^1 e^{-zv}\,dv/v$. The Newton fit fixes a different sum, $W=\sum_i E_2(z_i)=4\pi(1-K_0)/q^2$. The free-field coefficients follow [Anselmi, Eq. (1)](https://arxiv.org/abs/hep-th/9908014).

Set $k=E_2(z)$ and write $F(k)=B(z)$. Its slope is the ratio of $\int_{1/4}^1 e^{-zv}\,dv$ to $\int_1^\infty e^{-zv}\,dv/v$. The logarithmic derivative of that ratio with respect to $z$ is positive because the second integral samples larger $v$ than the first. Since $k$ decreases with $z$, $F$ is strictly concave. At fixed $W$ and count $N$, the maximum of $24D$ is $NF(W/N)$, attained at equal masses. The infimum is $j\log 4+F(W-j)$ with $j=\lfloor W\rfloor$, obtained by moving kernel weight to the endpoints $k=0,1$. Here $k=0$ is the infinite-mass limit. For the up-type root at $p=(0,9,4)$, $N=9537$ and $W\simeq1428.868$ give a band weight between about $82.5412$ and $328.7794$ before imposing the scattering bounds. The mixed-mass spectrum above gives $D\simeq328.1366$. Translating this local coefficient into a scattering amplitude also requires a renormalization condition and the momentum-dependent form factor.

The two fitted vacuum values also predict the shape of the proper-time curvature between the cutoffs. For the colored masses let $a=(1,t,u)$, $w=(66,6,-16)$, $z=m_s^2/\mu^2$ and $x=m_s^2/Q^2$. The cutoff-dependent factor is $S(x)=x^{-2}\sum_i w_i[1/2-E_3(a_ix)]$, with $C(Q)=(m_s/M_P)^4 S(x)/(4\pi)$. Its derivative is $S'(x)=D(x)/x^3$, where $D(x)=\sum_i w_i(e^{-a_ix}-1)$. With $M_j=\sum_i w_i a_i^j$ and $T_3=\sum_i |w_i|a_i^3$, the derivative of $D(x)/x$ differs from $M_2/2$ by at most $T_3x/3$. This follows by differentiating the integral $(e^{-ax}-1)/x=-a\int_0^1e^{-axv}\,dv$. For both spectator choices at each of the $105$ site assignments, interval evaluation gives $M_2/2>T_3z/3$, $D(z/4)<0$ and $D(z)>0$. Hence $C(Q)$ has exactly one minimum on $Q\ge\mu$ and increases strictly beyond $2\mu$.

All these minima fall at $Q/\mu\simeq1.47106851$. To see the near agreement, set $e=Q/\mu$. The first two mass-dependent terms in $S(z/e^2)-S(z)$ are $(M_1/z)(e^2-1)-M_2\log e$. The two fitted endpoints give $3M_1/z\simeq M_2\log 2$, placing the minimum near $\sqrt{3/(2\log 2)}$. For the up-type root at $p=(0,9,4)$, evaluation of the unexpanded kernels gives $C(1.5\mu)\simeq-6.42203\times10^{-65}$ and $C(3\mu)\simeq4.12769\times10^{-64}$. Varying the common mass within each neutral set cannot restore the vacuum cancellation at the third cutoff because the two scalar and two fermionic polarizations of that set cancel at every cutoff. These values describe variation with the chosen proper-time regulator.

How does the fitted Newton term change with the cutoff at fixed masses? Put $X=Q^2/\mu^2$ and $a=m^2/\mu^2$. Each shell with nonzero net Newton weight contributes a positive multiple of $f_a(X)=XE_2(a/X)$ after combining the gauge and matter fields of this benchmark at their common masses. In units of $\mu^2/(2\pi M_P^2)$ the net massless weight is $19/6$; the massive shells in the Newton sum have positive weights as well. One has $f_a'(X)=e^{-a/X}$ and $f_a''(X)=a e^{-a/X}/X^2$. Hence a massive shell is strictly convex in $X$, and $f_a(4)>4f_a(1)$ for $a>0$. If $K_0$ denotes the moment before adding neutral sets, every completion of $K(\mu)=1$ by these sets satisfies $K(2\mu)\ge K_0(2\mu)+4[1-K_0(\mu)]$. This lower bound exceeds $4.0557$ for all enclosed roots of both spectator choices. Thus the normalization imposed at $\mu$ varies substantially across this proper-time cutoff interval.

The midpoint gap $\Delta_K=[K(\mu)+K(2\mu)]/2-K(\sqrt{5/2}\,\mu)$ cancels any constant or linear addition in $X$. It is positive from the massive shells alone. Across the same roots its value before adding neutral sets exceeds $0.00794$, and the neutral sets can only increase it or leave it unchanged. At $p=(0,9,4)$ the up-type mixed-mass example gives $K(\sqrt{5/2}\,\mu)\simeq6.35375$, $K(2\mu)\simeq13.45364$ and $\Delta_K\simeq0.87307$. An affine adjustment can therefore match the two endpoints while leaving a calculable midpoint discrepancy. This concerns the free proper-time moment and uses a fixed spectrum throughout.

Allow some additional shells to have negative Newton weight, for example by varying a scalar curvature coupling. How much weight is needed to erase the three-cutoff discrepancy even when an arbitrary affine term in $X=Q^2/\mu^2$ is available? A shell with dimensionless weight $w$ and $a=m^2/\mu^2$ contributes $w\mu^2 h(a)/(2\pi M_P^2)$ to the midpoint gap, where $h(a)=[f_a(1)+f_a(4)]/2-f_a(5/2)$. The endpoints $h(0)$ and $h(\infty)$ vanish. The second derivative is $h''(a)=[(e^{-a}+e^{-a/4})/2-e^{-2a/5}]/a$. With $v=e^{-3a/20}$ its sign is that of $1+v^5-2v$. This polynomial is strictly convex on $(0,1)$, vanishes at $1$ and has exactly one other zero there. Thus $h'$ first decreases and then increases. It starts at $\log(5/4)$ and tends to zero from below, so $h$ has a unique maximum.

Solving $h'(a)=0$ gives $m/\mu\simeq1.47429$ and $h_{\max}\simeq0.17045338$. At the up-type root $p=(0,9,4)$, canceling the base midpoint gap alone needs total negative weight $\sum_{w<0}|w|$ of at least about $103.72$. Keeping the previously fitted mixed neutral spectrum raises this requirement to about $3910.54$. In this signed-weight exercise the bound is sharp: put the full compensating weight at the maximizing mass, then choose the affine term to fit the endpoints. Realizing those weights with an interacting field spectrum would also require checking its other couplings and partial waves.

How far above the matching scale can both coherent tree partial waves stay below their unitarity limits if the neutral masses are freely adjustable? At a fixed joint root first omit the new sets and let $E_*$ be the first energy at which either base wave has magnitude $1/2$. Each open species contributes a nonnegative term to the relevant magnitude that is nondecreasing in $E$. For example, the minimally coupled scalar trace term is proportional to $b(3-b^2)^2/(1-b^2)$ at fixed positive mass, where $b=\sqrt{1-4m^2/E^2}$. Differentiating the full scalar, Weyl and vector contributions, including the overall factor $E^2$, gives a nonnegative numerator throughout $0\le b\le1$ for both waves. Massless terms grow as $E^2$ or vanish. Adding neutral sets therefore cannot extend the base interval of tree unitarity.

The endpoint $E_*$ can nevertheless be reached while fitting the Newton moment. Write $W=4\pi(1-K_0)/q^2$ at $\mu$. If all new sets must remain closed up to $E_*$, the smallest permitted count is $\lceil W/E_2(E_*^2/(4\mu^2))\rceil$. Taking this count and continuously raising a common mass from $E_*/2$ fits $W$ exactly. Of the $91$ perturbative site assignments for each spectator choice, $p=(0,0,13)$ gives the longest interval in units of $\mu$ for both choices. The down-type endpoint is $E_*/\mu\simeq3.15300$ with $230524$ closed sets. The up-type endpoint is $E_*/\mu\simeq3.12990$ with $211740$. In each case the spin-zero wave reaches $1/2$ first. By comparison, the up-type site $p=(0,9,4)$, which minimized the count at $2\mu$, has base endpoint $E_*/\mu\simeq2.00566$. The multiplicities here minimize the count under the specified closure condition.
