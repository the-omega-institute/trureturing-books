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

First impose a $1\,\mathrm{TeV}$ mass floor. The crossing at a trace budget of $4$ is near $5.014\times10^{13}\,\mathrm{GeV}$. The earliest crossing moves below that scale once the common trace budget reaches $8$ per gauge factor. Writing $a_i=A_i(M_Z)$ and $f=\log(1\,\mathrm{TeV}/M_Z)$, the earliest crossing at budget $8$ satisfies

$$
\log(Q_8/M_Z)=\frac{2\pi(5a_1+3a_2-8a_3)+8f}{75},
\qquad Q_8\in(3.696,3.697)\times10^{13}\,\mathrm{GeV}.
$$

After subtracting the color inverse coupling, an earlier crossing needs negative signed exposure from the $R$ side and positive exposure from the $H$ side. Trace equality at each mass means that one net $L/R$ Dirac copy costs at least $4$ trace units and one net $H/C$ copy costs at least $1$. A budget below $8$ therefore leaves room for at most $3$ copies of the second kind after paying for the first. Even placing all three at the floor gives too little exposure. At budget $8$, all four $H$ Dirac doublets must sit at $1\,\mathrm{TeV}$ alongside eight $C$ complex scalar triplets. One $R$ Dirac set and two $L$ complex scalar sets supply the other exposure at a common threshold in $(1.290,1.292)\times10^{12}\,\mathrm{GeV}$. This finite spectrum crosses at $Q_8$ with common inverse coupling in $(32,32.1)$. [Derivation and rational interval replay](https://github.com/the-omega-institute/trureturing-books/issues/3207#issuecomment-7249129239)

Keeping the trace budget at $8$ per gauge factor, how high can the common mass floor rise while still allowing a crossing? Set $t=\log(Q/M_Z)/(2\pi)$ and $f=\log(m/M_Z)/(2\pi)$, where $Q$ is the crossing scale and $m\ge M_Z$ is the mass floor. Equality of the finite thermal traces forces each pair to balance at each distinct mass. Subtract the color inverse coupling from each of the other two. The matching conditions then require net Dirac exposures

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

## Stability of mixed readings for two-layer spectra {#sec-ou-appf-mixed-stability}

How stable is exact identification when both spectra are probabilities on at most two squared masses $z\in[0,1]$? Read the value and slope at each inverse cutoff $1,2$, allowing each spectrum its own unknown bare constant. If the largest pairwise difference among the four raw readings is $\varepsilon$, the transport distance in squared mass satisfies $W_1\le C\varepsilon^{1/3}$ uniformly in weights and spacings (hand derivation, `ARGUED`). Put $x=e^{-z}$, let $\Delta$ denote the difference of integrals against the two pushforward probabilities, and set $g(x)=\int_1^2 x^t t^{-3}\,dt$. The slopes and the difference between values give $|\Delta x|\le\varepsilon$, $|\Delta x^2|\le8\varepsilon$ and $|\Delta g|\le2\varepsilon$. Throughout $[e^{-1},1]$ we have $-g'''(x)=\int_1^2(t-1)(2-t)x^{t-3}t^{-2}\,dt\ge1/24$.

To handle nearly coincident layers, take a $1$-Lipschitz test function vanishing at the left endpoint, extend it by constants and smooth it with a fixed smooth compactly supported probability kernel at scale $0<r\le1$. The smoothed function $f$ has uniform error $O(r)$ and derivatives of order $1\le j\le3$ bounded by $O(r^{1-j})$, by convolving the bounded weak derivative with the kernel differentiated $j-1$ times. Cover the combined support by four distinct nodes, adding points in the interval as needed. Write $[\,\cdot\,]_3$ for their third divided difference and set $a=[f]_3/[g]_3$. The divided-difference mean value formula gives $|a|=O(r^{-2})$. The third divided difference of $f-ag$ vanishes, so its quadratic interpolant $P$ agrees at all four nodes. The Newton formula bounds the nonconstant coefficients of $P$ by $O(r^{-2})$ using the first two derivative bounds. Thus $\Delta f=\Delta(P+ag)=O(\varepsilon r^{-2})$. Transport duality bounds the distance in $x$ by $O(r+\varepsilon r^{-2})$, and returning to $z=-\log x$ costs at most a factor $e$. Take $r=\varepsilon^{1/3}$ for small positive errors. Exact identification covers zero error.

A third finite difference attains the exponent. For $0<h\le1/3$, compare $(\delta_0+3\delta_{2h})/4$ with $(3\delta_h+\delta_{3h})/4$. Their cumulative weight differences on three intervals of length $h$ are $1/4,-1/2,1/4$, giving $W_1=h$. The heat difference is $(1-e^{-th})^3/4$, so each absolute slope discrepancy is at most $h^3/4$. Choose the relative bare term to make the value discrepancies opposite. The finite-window integral bounds each by $h^3/8$. Hence every larger uniform exponent fails.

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
