# Canonical-product heat readings and gauge calibration

Local heat collisions reveal asymptotic multiplicity information; certifying a finite positive-time reading also needs global control. This page first proves a one-reading classifier under summable zero-mass and drift budgets, then replaces the drift bound by a known exponential gauge and an effective heat clock, with explicit position and error budgets for approximate calibration. It then compares the position obstruction for two-probe and general finite spatial banks with exact zero gauges, before showing why the whole fixed-height heat path can still lose uniform raw chordal noise tolerance. All results are manual derivations, with no additional Lean verification.

## Replacing a degree cap by summable zero mass {#sec-appm-canonical-heat-budgets}

The [Riccati limit](appendix-m-heat-pick-collisions.md#sec-appm-heat-riccati-multiplicity) needs a valid time bound for each germ. [Choosing height from the isolation gap](appendix-m-quartic-heat-times.md#sec-appm-gap-calibrated-height) instead gives an explicit one-reading positive-time design for quartics. For infinite products, the total contribution of distant zeros and the exponential factor's drift need separate control. The following complete manual derivation includes convergence of the heat integral, with no additional Lean verification.

Center a known zero at the origin and consider the real entire function

$$
\begin{aligned}
F(z)&=Cz^m e^{az-bz^2}\prod_j(1-z/r_j)e^{z/r_j},\\
&C\in\mathbb R\setminus\{0\},\quad m\in\mathbb Z_{\ge1},\quad a\in\mathbb R,\quad b\ge0,\\
&r_j\in\mathbb R\setminus\{0\},\quad\sum_jr_j^{-2}<\infty.
\end{aligned}
$$

The product may be finite or countably infinite; repeated factors count multiplicity. Its genus-one canonical factors converge locally uniformly. Reality of all zeros is an input. At a known height $y>0$ define

$$
\begin{aligned}
L_0&=F'(iy)/F(iy),&q_0&=-yL_0,&B&=|q_0|,\\
S&=2b+m/y^2+\sum_j(r_j^2+y^2)^{-1},&A&=y^2S,\\
T(y)&=2by^2+\sum_j\frac{y^2}{r_j^2+y^2}.&&&
\end{aligned}
$$

Assume a known common constant $K\ge1$ bounds $B\le K$ for every candidate. The simple class requires $m=1$ and $T(y)\le1/4$; the multiple class requires only $m\ge2$, with no separate gap or tail restriction, but still with the common $B\le K$. Use the forward heat convolution

$$
\begin{aligned}
P_F(t,z)&=\frac1{\sqrt{4\pi t}}\int_{\mathbb R}e^{-s^2/(4t)}F(z+s)\,ds,\\
q_F(t,y)&=-y\frac{\partial_zP_F(t,iy)}{P_F(t,iy)},&
0<t&\le\frac{y^2}{4096K^2}.
\end{aligned}
$$

We will prove that $P_F(t,\cdot)$ is entire, its sample denominator is nonzero, and

$$
\begin{aligned}
|q_F(t,y)-q_0|&<33/640<1/8,\\
m=1,\ T(y)\le1/4&\Longrightarrow\operatorname{Im}q_F(t,y)<11/8,\\
m\ge2&\Longrightarrow\operatorname{Im}q_F(t,y)>15/8.
\end{aligned}
$$

Thus one reading with threshold $13/8$ distinguishes the promised classes; complex additive error of modulus less than $1/4$ in this **normalized affine coordinate** preserves the label. The actual time need only lie in the displayed window, without being known exactly. The constants are sufficient bounds, with no optimality claim.

**Initial residue and obtainable budgets.** Away from the real zeros, termwise differentiation gives

$$
\begin{aligned}
\frac{F'(z)}{F(z)}&=\frac mz+a-2bz+\sum_j\left(\frac1{z-r_j}+\frac1{r_j}\right),\\
\operatorname{Im}q_0&=m+2by^2+\sum_j\frac{y^2}{r_j^2+y^2}=A=m+T(y),\\
0<A&\le B\le K.
\end{aligned}
$$

The corrected summand is $z/[r_j(z-r_j)]$, so the series converges absolutely and uniformly on compact sets away from zeros; the uncorrected $1/r_j$ terms must not be summed separately. The simple class has initial imaginary part in $[1,5/4]$, and the multiple class has at least two. If an independent estimate gives $2b+\sum_jr_j^{-2}\le C_{\rm tail}$, then $T(y)\le C_{\rm tail}y^2$; for $C_{\rm tail}>0$, the choice $y\le1/(2\sqrt{C_{\rm tail}})$ suffices. When $C_{\rm tail}=0$ there is no tail contribution.

A sufficient drift certificate also avoids deciding the label in advance. From $|iy-r_j|\ge|r_j|$ and the same corrected series,

$$
B\le m+|a|y+\left(2b+\sum_jr_j^{-2}\right)y^2.
$$

Thus known bounds $m\le M$, $|a|\le a_{\max}$ and $C_{\rm tail}$ permit $K=M+a_{\max}y+C_{\rm tail}y^2$. Here $M$ is a multiplicity upper bound, rather than the simple/multiple answer; an independent bound for $B$ also suffices. Qualitative finiteness does not supply a known common numerical certificate.

**Global product control and horizontal drift.** Applying $1+x\le e^x$ to $x=2\operatorname{Re}w+|w|^2\ge-1$ gives

$$
|1+w|\le\exp(\operatorname{Re}w+|w|^2/2).
$$

First take a finite product and express each linear factor as a ratio at $z_0=iy$: the origin factor gives $(1+\zeta/z_0)^m$, and each other factor gives $(1+\zeta/(z_0-r_j))e^{\zeta/r_j}$. Retain all linear terms as $L_0\zeta$ and use $-b\operatorname{Re}\zeta^2\le b|\zeta|^2$ to obtain

$$
\left|\frac{F(iy+\zeta)}{F(iy)}\right|
\le\exp\left(\operatorname{Re}(L_0\zeta)+\frac S2|\zeta|^2\right).
$$

The finite logarithmic derivatives and quadratic sums converge, and the products converge locally uniformly, so exhausting the zero sequence gives the same bound for the infinite product. The corrected series is retained throughout. Write $L=F'/F$. For real $w$, subtraction cancels the real linear term and gives

$$
\begin{aligned}
L(iy+w)-L_0&=-2bw-w\sum_r\frac1{(iy-r)(iy+w-r)},\\
|iy-r|&\le(1+|w|/y)|iy+w-r|,\\
|L(iy+w)-L_0|&\le S|w|(1+|w|/y).
\end{aligned}
$$

The sum includes $m$ copies of $r=0$ and counts every other zero with multiplicity. The last step uses the absolutely convergent inverse-square sum; absolute inverse first powers could instead diverge.

**Gaussian convolution and its derivative.** Put $u=t/y^2$, let $v$ be a real Gaussian with mean zero and variance $2u$, and define

$$
R(v)=F(iy+yv)/F(iy),\qquad W(v)=e^{B|v|+Av^2/2}.
$$

The two bounds above imply the following estimates; the third integrates the second along the real segment from zero to $v$, using monotonicity of $W$ in $|v|$:

$$
\begin{aligned}
|R(v)|&\le W(v),\\
|R'(v)|&\le[B+A|v|(1+|v|)]W(v),\\
|R(v)-1|&\le[B|v|+(A/2)v^2+(A/3)|v|^3]W(v),\\
\left|\frac{yF'(iy+yv)}{F(iy)}-yL_0R(v)\right|
&\le A|v|(1+|v|)W(v).
\end{aligned}
$$

Since $u\le1/(4096K^2)$ and $A,B\le K$, we have $uA\le1/4096<1/8$. Completing a square gives

$$
B|v|\le v^2/(16u)+4uB^2,\qquad (A/2)v^2\le v^2/(16u).
$$

Multiplying by the Gaussian density of variance $2u$, for each integer $k\ge0$ this yields

$$
\mathbb E[|v|^kW(v)]\le c\,\mathbb E|V|^k,
\qquad c=\sqrt2e^{4uB^2},\qquad V\sim N(0,4u).
$$

The needed moment bounds are $\mathbb E|V|\le2\sqrt u$, $\mathbb E|V|^2=4u$ and $\mathbb E|V|^3\le16u^{3/2}$. The first follows from Cauchy–Schwarz; the third uses $\mathbb EV^4=3(4u)^2$ and $\mathbb E|V|^3\le\sqrt{\mathbb EV^2\mathbb EV^4}=8\sqrt3u^{3/2}<16u^{3/2}$.

The heat integral itself must also exist. The global product bound at $\zeta=s+\delta$, with $\delta$ in an arbitrary complex compact set, supplies a Gaussian-integrable majorant because $2tS=2uA<1$. Applying Cauchy's formula on a fixed small circle around that compact set also supplies integrable control of complex derivatives. Thus the convolution is entire and differentiation in $z$ passes under the integral. The same control permits heat-kernel differentiation and integration by parts: the boundary terms are polynomial factors times a strictly decaying Gaussian. Hence $\partial_tP_F=\partial_z^2P_F$, and $P_F$ approaches $F$ locally as $t\downarrow0$. For polynomials the Gaussian moments give exactly the finite sum $e^{tD^2}F$. This is the **forward heat sign** used in the polynomial readings; the customary arithmetic $H_\tau$ family has the opposite sign, requiring a separate check of normalization and $\tau=-t$. No preservation of real zeros by forward heat was used.

**Nonzero denominator and uniform error.** Since $4uB^2\le1/1024$, we have $c<3/2$; a rational certificate is $\sqrt2<17/12$ and $e^{1/1024}\le1024/1023$, whose product is less than $3/2$. Put $\eta=\mathbb E|R-1|$. The moment bounds through order three give

$$
\begin{aligned}
\eta&\le c[2B\sqrt u+2Au+(16/3)Au^{3/2}]\\
&<\frac32\left(\frac1{32}+\frac1{2048}+\frac1{49152}\right)
=\frac{1561}{32768}<\frac1{16}.
\end{aligned}
$$

Thus $P_F(t,iy)/F(iy)=\mathbb ER$ has modulus greater than $15/16$, so the denominator is nonzero. The centered quotient identity and the fourth estimate give

$$
\begin{aligned}
q_F(t,y)-q_0
&=-\frac{\mathbb E[yF'(iy+yv)/F(iy)-yL_0R(v)]}{\mathbb ER(v)},\\
|\text{numerator}|&\le cA(2\sqrt u+4u)
<\frac32\left(\frac1{32}+\frac1{1024}\right)=\frac{99}{2048},\\
|q_F(t,y)-q_0|&<\frac{99/2048}{15/16}=\frac{33}{640}<\frac18.
\end{aligned}
$$

**Projective error and budget boundaries.** For finite coordinates, normalized chordal distance is

$$
d([\alpha:1],[\beta:1])=
\frac{|\alpha-\beta|}{\sqrt{(1+|\alpha|^2)(1+|\beta|^2)}}.
$$

All records have modulus less than $K+1/8$, and the opposite classes have imaginary-part gap greater than $1/2$, even at different actual times within the window. Their normalized chordal separation is therefore at least $1/[2(1+(K+1/8)^2)]$. By the triangle inequality, a projective observation with chordal error less than $1/[4(1+(K+1/8)^2)]$ cannot fit both labels, including an observation at infinity. This is set identifiability; the explicit imaginary-part threshold uses its own affine additive-error model.

Three examples show why the budgets matter.

1. A gap alone gives no small-tail guarantee at unbounded degree. At zero heat time, $F(z)=z(z-\epsilon)^N$ and $y=\epsilon/4$ give $\operatorname{Im}q_0=1+N/17\ge2$ for $N\ge17$, despite a simple isolated zero. This refutes a degree-free tail bound derived from the gap alone, rather than every estimator.
2. Zero geometry does not control heat drift. For $F_a(z)=e^{az}z$, both the zero tail and $b$ vanish, whereas

   $$
   P_{F_a}(t,z)=e^{az+a^2t}(z+2at),\qquad
   \operatorname{Im}q_{F_a}(t,y)=\frac{y^2}{y^2+4a^2t^2}\longrightarrow0
   \quad(|a|\to\infty).
   $$

   Its initial imaginary part is one. Exponential conjugation translates the evaluation point by $2at$, so drift control cannot be dropped from this proof; other inference methods with additional priors are not excluded.
3. A normalized margin need not be uniform in raw coordinates. Take $F=z$, $G=z^2$, common $K=2$, $t=uy^2$ and $u=1/16384$. They belong to the promised opposite classes and have normalized records $i,ic$, where $c=2/(1-2u)>1$. The raw-record distance is

   $$
   d([i/y:1],[ic/y:1])=
   \frac{y(c-1)}{\sqrt{(y^2+1)(y^2+c^2)}}<y\longrightarrow0.
   $$

   The diagonal normalization remains invertible for each known $y>0$; its error calibration is not uniform as $y\downarrow0$.

Literal infinite-zero examples are included. The genus-one products for $F=\sin z$ and $G=\sin^2z$ have $a=b=0$ after symmetric pairing, with initial imaginary records $y\coth y$ and $2y\coth y$. For $0<y\le1/4$, the inequalities $\sinh y\ge y$ and $(2k)!\ge2^k$ give $y\coth y\le\cosh y\le1/(1-y^2/2)\le32/31$. The simple tail is less than $1/4$, and both initial norms $B$ are less than three, so common $K=3$ applies. Direct convolution gives

$$
P_F(t,z)=e^{-t}\sin z,\qquad
P_G(t,z)=\frac{1-e^{-4t}\cos(2z)}2.
$$

## Exact gauge calibration and the effective heat clock {#sec-appm-calibrated-heat-gauge}

A drift bound does not follow from zero geometry. Another viable design knows the exponential factor exactly and moves the sample point with it. This changes the measurement protocol: exact $a,b,t$, a moving point and calibrated error replace the fixed-axis drift budget. These data are not derived from the previous inputs. The following is again a complete manual derivation, with no additional Lean verification.

Write the preceding function as $F(z)=e^{az-bz^2}f(z)$, where

$$
f(z)=Cz^m\prod_j(1-z/r_j)e^{z/r_j}.
$$

Assume known common budgets $1\le m\le M$, $\sum_jr_j^{-2}\le C_0$, with $M$ a positive integer and $C_0\ge0$; $a\in\mathbb R$ and $b\ge0$ are exactly known. For known $y>0$ set

$$
K_0=M+C_0y^2,\qquad \tau_* =\frac{y^2}{4096K_0^2}.
$$

The simple class requires $m=1$ and $\sum_jy^2/(r_j^2+y^2)\le1/4$; the multiple class requires $m\ge2$. Both obey the common $M,C_0$ budgets. The condition $C_0y^2\le1/4$ suffices to certify the simple-class tail restriction. For exactly known physical time $t>0$ define

$$
\begin{aligned}
\Delta&=1+4bt,&s&=t/\Delta,&z_t&=\Delta iy-2at,\\
P(t,z)&=P_F(t,z),&
\widehat q(t)&=-y\left[\Delta\frac{\partial_zP(t,z_t)}{P(t,z_t)}-a+2bz_t\right].
\end{aligned}
$$

Whenever $s\le\tau_*$, the heat convolution is entire, $P(t,z_t)\ne0$, and

$$
\begin{aligned}
|\widehat q(t)-q_f(0,y)|&<33/640<1/8,&|\widehat q(t)|&<K_0+1/8,\\
\text{simple class}&:\quad\operatorname{Im}\widehat q(t)<11/8,\\
\text{multiple class}&:\quad\operatorname{Im}\widehat q(t)>15/8.
\end{aligned}
$$

Here $q_f(0,y)=-yf'(iy)/f(iy)$. Threshold $13/8$ tolerates complex additive error of modulus less than $1/4$ in the calibrated coordinate. Neither $|a|$ nor $b$ must be small; the cost is exact calibration and moving measurement. The effective-time condition is equivalent to

$$
\begin{cases}
0<t\le\tau_* /(1-4b\tau_*),&4b\tau_*<1,\\
\text{every finite }t>0,&4b\tau_*\ge1.
\end{cases}
$$

At equality every finite $t$ has effective time strictly below $\tau_*$. The all-time case makes no claim that certified readings at distant moving points are free to acquire.

**Gauge transformation of the heat integral.** For the stripped function $f$, the preceding complete product estimate gives

$$
\begin{aligned}
L_f&=f'(iy)/f(iy),&S_f&=m/y^2+\sum_j(r_j^2+y^2)^{-1},\\
|-yL_f|&\le K_0,&y^2S_f&\le K_0,\\
\left|\frac{f(iy+\zeta)}{f(iy)}\right|
&\le\exp\left(\operatorname{Re}(L_f\zeta)+S_f|\zeta|^2/2\right).
\end{aligned}
$$

Each corrected logarithmic-derivative term has modulus at most $y/r_j^2$; potentially divergent inverse-first-power sums are never separated. Since $2sS_f\le1/(2048K_0)<1$, $P_f(s,\cdot)$ exists and is entire. On any complex compact set of $z$, the absolute integrand defining $P_F(t,z)$ has quadratic coefficient in its real integration variable $h$

$$
-\frac1{4t}-b+\frac{S_f}2=-\frac{\Delta}{4t}+\frac{S_f}2<0.
$$

The remaining terms are at most a compact-dependent $O(|h|)+O(1)$. A strictly decaying Gaussian dominates the integral; Cauchy's formula on a slightly larger compact set controls derivatives, proving entire dependence and differentiation under the integral.

First take real $z$. Complete the square and make a real translation with $h_0=2t(a-2bz)/\Delta$:

$$
\begin{aligned}
-\frac{h^2}{4t}+a(z+h)-b(z+h)^2
&=-\frac{\Delta(h-h_0)^2}{4t}+\frac{az-bz^2+a^2t}{\Delta},\\
z+h_0&=\frac{z+2at}{\Delta}.
\end{aligned}
$$

Including the Gaussian normalization yields

$$
P_F(t,z)=\Delta^{-1/2}
\exp\left(\frac{az-bz^2+a^2t}{\Delta}\right)
P_f\left(s,\frac{z+2at}{\Delta}\right).
$$

The root $\Delta^{-1/2}$ is positive real. Both sides are entire, so the identity theorem extends the real-axis equality to every complex $z$; no complex integration contour is directly translated. Differentiate in space and use $(z_t+2at)/\Delta=iy$ to obtain

$$
\begin{aligned}
\frac{\partial_zP_F(t,z)}{P_F(t,z)}
&=\frac{a-2bz}{\Delta}+\frac1\Delta
\frac{\partial_zP_f(s,(z+2at)/\Delta)}{P_f(s,(z+2at)/\Delta)},\\
\widehat q(t)&=q_f(s,y).
\end{aligned}
$$

The preceding complete Gaussian-moment proof applied to $f$ with budget $K_0$ gives relative denominator change less than $1561/32768<1/16$ and centered numerator less than $99/2048$. The denominator is therefore nonzero and the quotient error is less than $33/640$. The initial imaginary part is $m+\sum_jy^2/(r_j^2+y^2)$, lying in $[1,5/4]$ for the simple class and at least two for the multiple class. This proves all classifier claims. Solving $t/(1+4bt)\le\tau_*$ gives the stated physical-time domain. The calculation uses forward heat; normalization and the time sign still need separate comparison with the arithmetic $H_\tau$ family.

**Raw errors must follow the coordinate calibration.** Write

$$
q_{\rm raw}=-y\frac{\partial_zP(t,z_t)}{P(t,z_t)},\qquad
c_t=y(a-2bz_t),\qquad \widehat q=\Delta q_{\rm raw}+c_t.
$$

Additive error less than $1/(4\Delta)$ in $q_{\rm raw}$ suffices; if the raw reading is $-P_z/P$, the bound is $1/(4y\Delta)$. The earlier fixed-axis design only needed time to lie in its window; this moving design needs the exact time. Approximate $a,b,t$ also require sample-point displacement control; the [position certificate below](#sec-appm-approximate-heat-calibration) quantifies both sources of error.

In normalized chordal distance $d$, opposite calibrated classes have separation greater than

$$
\delta_0=\frac1{2(1+(K_0+1/8)^2)}.
$$

Let $B_t=\left(\begin{smallmatrix}\Delta&c_t\\0&1\end{smallmatrix}\right)$ act on projective coordinates, with Euclidean singular-value condition number $\kappa$. The wedge-product formula gives, including points at infinity,

$$
\begin{aligned}
d(B_tx,B_tz)&\le\kappa d(x,z),\\
\kappa&=\frac{\sigma_{\max}}{\sigma_{\min}}
\le\frac{\Delta^2+|c_t|^2+1}{\Delta}=: \kappa_{\rm bd}.
\end{aligned}
$$

The first bound uses $|\det B_t|/\sigma_{\min}^2=\kappa$; the second uses the squared Frobenius norm and $|\det B_t|=\Delta$. Push a common noisy record into calibrated coordinates and apply the triangle inequality. A sufficient budget in the original projective coordinate is less than $\delta_0/(2\kappa_{\rm bd})$. In this error model the two candidates share the exact calibration data. A uniform calibrated margin does not supply a uniform original-coordinate margin.

## Position budgets for approximate gauge and clock calibration {#sec-appm-approximate-heat-calibration}

When an instrument supplies certified intervals for the gauge and clock, effective time, sample displacement and calibration bias must all be controlled. Retain the stripped product $f$, the two labels and their common budgets, and write $K=K_0$, $\tau=\tau_*$, $q_0=-yf'(iy)/f(iy)$. These intervals and position guarantees are additional acquisition inputs, not consequences of real-zero geometry. The following complete manual derivation uses a sufficient window $\tau/2$; it preserves the sharper exact-case window $\tau$ above and claims no optimal constants.

**Extend the heat estimate to a complex neighborhood first.** For $|\delta|\le y/(16K)$, $w=iy+\delta$ and $0<s\le\tau/2$, we will prove

$$
\begin{aligned}
q(s,w)&=-y\frac{\partial_zP_f(s,w)}{P_f(s,w)},\\
|q(s,w)-q_0|&<73/600<1/8,&|q(s,w)|&<K+1/8.
\end{aligned}
$$

The heat convolution is entire, its sample denominator is nonzero, and the normalization remains the original $y$. Put $L=f'/f$, $S_0=\sum_r|iy-r|^{-2}$, including the origin with multiplicity $m$, and set

$$
e=|\delta|/y\le1/(16K),\qquad v=\operatorname{Im}w,\qquad
K_w=K\frac{1+e}{1-e}.
$$

The real constant counterterms cancel when corrected logarithmic derivatives are subtracted. The absolutely convergent inverse-square sum, $y^2S_0\le K$ and $|yL(iy)|\le K$ give

$$
\begin{aligned}
|w-r|&\ge(1-e)|iy-r|,&v&\ge y(1-e)>0,\\
|L(w)-L(iy)|&\le\frac{|\delta|S_0}{1-e},&v|L(w)|&\le K_w,\\
A_w:=v^2\sum_r|w-r|^{-2}
&=\operatorname{Im}[-vL(w)]\le v|L(w)|\le K_w.
\end{aligned}
$$

The last identity uses real zeros and real counterterms; $\operatorname{Re}w$ need not itself be a zero. Set $S_w=A_w/v^2$. Finite-factor multiplication and locally uniform exhaustion extend the earlier product and horizontal-difference estimates: for every complex $\xi$ and real $h$,

$$
\begin{aligned}
|f(w+\xi)/f(w)|&\le e^{\operatorname{Re}(L(w)\xi)+S_w|\xi|^2/2},\\
|L(w+h)-L(w)|&\le S_w|h|(1+|h|/v).
\end{aligned}
$$

Put $u=s/v^2$, $B_w=v|L(w)|$, $X\sim N(0,2u)$ and $R(X)=f(w+vX)/f(w)$. The two estimates above are precisely the hypotheses of the proved Gaussian argument, with $iy,y,A,B,K$ replaced by $w,v,A_w,B_w,K_w$. Thus for $u\le1/(4096K_w^2)$, the same moments give $\mathbb E|R-1|<1561/32768$ and centered derivative integral of modulus less than $99/2048$, yielding

$$
\left|-v\frac{\partial_zP_f(s,w)}{P_f(s,w)}+vL(w)\right|<33/640.
$$

The same domination applies because $2sS_w=2uA_w<1$: the convolution is entire, spatial differentiation passes under the integral, and the relative denominator has modulus greater than $15/16$. The chosen time meets the required condition because

$$
\frac{v^2/(4096K_w^2)}{\tau}
\ge\frac{(1-e)^4}{(1+e)^2}
\ge\frac{50625}{73984}>\frac12.
$$

The initial spatial error is at most $1/15$. Rescaling the heat error by $y/v\le16/15$ makes it less than $11/200$. Their sum is $73/600$, proving the complex-neighborhood claim, including countably infinite products.

**Form a certificate using only calibrated intervals.** Take real nominal values $a_h$, $b_h\ge0$, $t_h>0$ and nonnegative radii $\alpha,\beta,\theta$ satisfying

$$
|a-a_h|\le\alpha,\qquad |b-b_h|\le\beta,\qquad
|t-t_h|\le\theta<t_h.
$$

The actual $b$ is nonnegative. Define the known quantities

$$
\begin{aligned}
t_-&=t_h-\theta,&t_+&=t_h+\theta,\\
b_-&=\max(0,b_h-\beta),&b_+&=b_h+\beta,&a_+&=|a_h|+\alpha,\\
d_-&=1+4b_-t_-,&d_h&=1+4b_ht_h,\\
D&=4(b_+\theta+t_h\beta),&A&=a_+\theta+t_h\alpha,\\
\rho&=D/d_-,&r_+&=d_h/d_-,&J&=(\beta+4b_+b_h\theta)/d_-.
\end{aligned}
$$

The commanded point is $\bar z=d_hiy-2a_ht_h$; the actual point is $z=\bar z+\eta$, with certified $|\eta|\le\zeta$, $\zeta\ge0$. Processing uses $\bar z$, without assuming that the unknown $\eta$ is observed. Require

$$
\frac{t_+}{1+4b_-t_+}\le\frac\tau2,\qquad
h:=\frac{yD+2A+\zeta}{d_-}\le\frac{y}{16K}.
$$

Put $d=1+4bt$, $s=t/d$, $r=d_h/d$ for the actual parameters. The function $t/(1+4bt)$ increases in $t$ and decreases in $b$, so the first condition bounds actual effective time. Interval algebra gives

$$
\begin{aligned}
d&\ge d_-,&|d-d_h|&\le D,&|at-a_ht_h|&\le A,\\
|r-1|&\le\rho,&0<r&\le r_+,\\
w=\frac{z+2at}{d}&=iy+\delta,&
\delta&=\frac{iy(d_h-d)+2(at-a_ht_h)+\eta}{d},&|\delta|&\le h,\\
rb-b_h&=\frac{b-b_h+4bb_h(t_h-t)}d,&|rb-b_h|&\le J.
\end{aligned}
$$

The final cancellation retains the correct scale of Gaussian calibration error. If $4b_-(\tau/2)\ge1$, the effective-time condition holds for every finite physical time; the position and error budgets still need separate checks.

**Cancellation in the imaginary-part classifier.** For the actual heat function $P=P_F$, the integral identity above gives

$$
\frac{P_z(t,z)}{P(t,z)}=\frac{a-2bz}d+
\frac1d\frac{\partial_zP_f(s,w)}{P_f(s,w)}.
$$

The effective-time condition ensures the same Gaussian domination, so $P$ is entire; the displacement condition and the proved neighborhood estimate ensure a nonzero sample denominator. The identity comes from real-axis completion of the square and the entire identity theorem, without an unjustified complex contour translation. Let $R=-yP_z(t,z)/P(t,z)$ be the true normalized raw reading, with observed $|R_{\rm obs}-R|\le\epsilon$. Apply the nominal calibration

$$
Q_{\rm obs}=d_hR_{\rm obs}+y(a_h-2b_h\bar z).
$$

Writing $Q$ for the value without readout noise, the exact residual is

$$
\begin{aligned}
Q&=r q(s,w)+y[a_h-ra+2(rb-b_h)\bar z+2rb\eta],\\
\operatorname{Im}Q&=r\operatorname{Im}q(s,w)
+2d_hy^2(rb-b_h)+2yrb\operatorname{Im}\eta.
\end{aligned}
$$

The linear counterterm $a_h-ra$ is real and cancels only from the imaginary part. Its uncertainty still acts through the position budget; it must remain in full complex and projective error estimates. Define

$$
B_I=\rho(K+1/8)+2d_hy^2J+2yr_+b_+\zeta.
$$

The exact residual and neighborhood estimate yield

$$
\begin{aligned}
|\operatorname{Im}Q_{\rm obs}-\operatorname{Im}q_0|
&<73/600+B_I+d_h\epsilon,\\
B_I+d_h\epsilon\le1/4
&\Longrightarrow
\begin{cases}
\operatorname{Im}Q_{\rm obs}<13/8-1/300,&m=1,\\
\operatorname{Im}Q_{\rm obs}>13/8+1/300,&m\ge2.
\end{cases}
\end{aligned}
$$

The first branch retains the simple-class tail promise. The margin follows from $3/8-73/600-1/4=1/300$. All independently adversarial errors may vary within their certified intervals; the threshold remains $13/8$. If the raw coordinate is $-P_z/P$, multiply its additive-error bound by $y$ before using $\epsilon$. No bound on the heat reading's time derivative is needed: every admissible actual time is compared directly with the same initial reading.

**Original chordal noise is a separate error model.** Drop the affine $\epsilon$ assumption and require $B_I\le1/4$. A common magnitude bound for the full noiseless nominal value and its imaginary-part gap are

$$
\begin{aligned}
N&=r_+(K+1/8)+y[\alpha+\rho a_++2J|\bar z|+2r_+b_+\zeta],\\
e_I&=73/600+B_I,&g&=3/4-2e_I\ge1/150.
\end{aligned}
$$

The magnitude bound follows from the exact residual and $|a_h-ra|\le\alpha+\rho a_+$. Opposite labels have imaginary-part separation greater than $g$, hence nominal chordal separation greater than $g/(1+N^2)$. The common nominal calibration matrix and condition bound are

$$
B_h=\begin{pmatrix}d_h&c_h\\0&1\end{pmatrix},\qquad
c_h=y(a_h-2b_h\bar z),\qquad
\kappa_{\rm bd}=\frac{d_h^2+|c_h|^2+1}{d_h}.
$$

Even with an uncertain true gauge, this nominal map is common and exactly known. The preceding wedge-product and singular-value estimates bound its chordal Lipschitz constant by $\kappa_{\rm bd}$. Thus a sufficient original projective noise radius is

$$
\epsilon_{\rm ch}<\frac{g}{2\kappa_{\rm bd}(1+N^2)}.
$$

If a common observation fitted both labels, its nominal image would be within $\kappa_{\rm bd}\epsilon_{\rm ch}$ of each noiseless candidate, contradicting the triangle inequality. The argument includes observations at infinity. It proves set identifiability; the explicit imaginary-part threshold uses the earlier affine error model. Cancellation of a real counterterm from the imaginary part does not remove $N$ or the condition number from a projective budget.

**Two clock errors attack different conditions.** First take $y=1$, $M=2$, $C_0=0$, $K=2$, $0<t\le1/32768$, and compare $e^{az}z$ with $e^{az}z^2$ for the same exactly known $a>0$. Let the only error be commanding the point with $t_h=t+\theta$, $\theta>0$; set $b=0$ and allow no extra position error. Then $d=d_h=r=1$, $\bar z=i-2a(t+\theta)$, $w=i-2a\theta$, and the additive calibration bias is exactly zero, but

$$
Q_1=-1/w,\qquad Q_2=-2w/(w^2+2t).
$$

Write $w=x+i$, $x=-2a\theta$. We have $w\ne0$; for $x\ne0$ the other denominator has imaginary part $2x$, and at $x=0$ the chosen time also excludes a pole. For every fixed positive $\theta$, increasing $a$ sends both affine readings to zero, eventually misclassifying the multiple label. Actual effective time remains valid. Here the position budget requires $2|a|\theta\le y/(16K)$, or $\theta\le y/(32K|a|)$. Effective-time membership and accurate algebraic conversion alone therefore give no gauge-independent positive clock tolerance for this rule. The sufficient constant is not claimed sharp, the exact readings are not claimed equal, and other inference protocols are not excluded.

Second, take the simple function $F(z)=e^{-bz^2}z$, with exactly known $a=0,b$, no extra position error and again $t_h=t+\theta$. Now $d_h=d+4b\theta$, $r=d_h/d$, $w=riy$, and the stripped heat function is just $z$. The exact residual gives

$$
\operatorname{Im}Q=1+8b^2y^2r\theta,\qquad
\left.\frac{d}{d\theta}\operatorname{Im}Q\right|_{\theta=0}=8b^2y^2.
$$

Take $y=1$, $K=2$, $t=1$, $b\ge8192$, $\theta=1/(8b^2)$. Actual effective time is at most $\tau/2$, displacement is below $y/(16K)$, and $r-1=1/[2b(1+4b)]\to0$, yet $\operatorname{Im}Q=1+r>2$: a simple zero is misclassified. The Gaussian counterterm has exact local clock sensitivity $8b^2y^2$; small displacement or small relative clock error alone does not control it. An unobserved imaginary position error separately contributes $2yrb\operatorname{Im}\eta$. Effective time, sample displacement and calibration bias must therefore all be certified.

## Finite spatial readings still need a position certificate {#sec-appm-two-spatial-position-obstruction}

Can one more spatial reading replace the preceding displacement guarantee? With unrestricted common real position error, even two full complex readings can agree exactly for opposite simplicity labels. This already occurs at degree five, multiplicity cap two and exact zero canonical gauge; extending to any finite bank requires a different degree and multiplicity tradeoff. Here is the complete manual proof, without additional Lean verification. The spatial bank is prescribed; adaptive reacquisition is a different protocol.

**Fix the acquisition data first.** Take any $y,C_0,t>0$ and distinct real $x_1,x_2$. There exist monic degree-five real sources $F_s,F_m$ and one common real displacement $X>0$, which can be arbitrarily large: all five roots of $F_s$ are simple and real, including the origin; $F_m$ has exactly a double origin and three other simple real roots. Their nonzero roots, counted with multiplicity, satisfy

$$
\begin{aligned}
F_i(z)&=C_i z^{m_i}\prod_{r\ne0}(1-z/r)e^{z/r},&a_i&=b_i=0,&C_i&\in\mathbb R\setminus\{0\},\\
m_s&=1,&m_m&=2,&\sum_{F_i,\ r\ne0}r^{-2}&\le C_0,\\
\sum_{F_s,\ r\ne0}\frac{y^2}{r^2+y^2}&\le\frac14.&&&&
\end{aligned}
$$

At the actual positions $z_j=X+x_j+iy$, the actual forward Gaussian heat denominators are nonzero and

$$
\frac{\partial_zP_{F_s}(t,z_j)}{P_{F_s}(t,z_j)}
=\frac{\partial_zP_{F_m}(t,z_j)}{P_{F_m}(t,z_j)},\qquad j=1,2.
$$

Gauge, clock and readouts are exact. In particular, one may fix the common classifier window before constructing the sources:

$$
M=2,\qquad K=2+C_0y^2,\qquad \tau=\frac{y^2}{4096K^2},\qquad 0<t\le\tau/2.
$$

**Start with a local cubic/quadratic readout collision.** Center the two nominal positions at their midpoint and put

$$
\begin{aligned}
\mu&=(x_1+x_2)/2,&d&=|x_2-x_1|/2>0,\\
c&=2(y^2-d^2),&k&=(d^2+y^2)^2,\\
\sigma&=\frac{-c+\sqrt{c^2+12k}}6,&\rho&=\frac{c+\sqrt{c^2+12k}}2.
\end{aligned}
$$

Since $\sqrt{c^2+12k}>|c|$, we have $\rho,\sigma>0$, with $\rho-3\sigma=c$ and $\rho\sigma=k$. The finite polynomial heat operator is

$$
T_t v=\sum_{j=0}^{\lfloor\deg(v)/2\rfloor}\frac{t^j}{j!}v^{(2j)}.
$$

Gaussian moments of variance $2t$ prove $T_t v=P_v(t,\cdot)$, including existence of the integral and spatial derivatives. The initial polynomials $P_0(u)=u^3-(\rho+6t)u$ and $Q_0(u)=u^2-(\sigma+2t)$ have only simple real roots. Their heat images are $p_0=u^3-\rho u$ and $q_0=u^2-\sigma$, so

$$
\begin{aligned}
p_0'q_0-p_0q_0'&=u^4+(\rho-3\sigma)u^2+\rho\sigma\\
&=[(u-d)^2+y^2][(u+d)^2+y^2]=:B_*(u).
\end{aligned}
$$

At $u=\pm d+iy$ both denominators are nonzero: $u\ne0$ and $\operatorname{Im}(u^2-\rho)=\operatorname{Im}(u^2-\sigma)=\pm2dy\ne0$. Thus the local full logarithmic derivatives already agree. We next embed them in sources of the same degree five with opposite origin labels and exact zero gauge, correcting the readout equations exactly.

**Cancel each inverse-root sum using one balancing root.** Vary four real coefficients near the base point:

$$
\begin{aligned}
P(u)&=u^3+Bu+C,&Q(u)&=u^2+Du+E,\\
(B_0,C_0^{\rm loc},D_0,E_0)&=(-\rho-6t,0,0,-\sigma-2t).
\end{aligned}
$$

Here $C_0^{\rm loc}=0$ is unrelated to the fixed positive tail budget $C_0$. Put $\varepsilon=1/R$. The logarithmic derivative at zero gives the inverse-root sums of the translated local factors:

$$
\begin{aligned}
S_P&=-P'(-R)/P(-R)=\varepsilon\gamma_P,&
\gamma_P&=\frac{3+B\varepsilon^2}{1+B\varepsilon^2-C\varepsilon^3},\\
S_Q&=-Q'(-R)/Q(-R)=\varepsilon\gamma_Q,&
\gamma_Q&=\frac{2-D\varepsilon}{1-D\varepsilon+E\varepsilon^2}.
\end{aligned}
$$

Both rational expressions are real analytic near $\varepsilon=0$, with values three and two there. Near the base parameters and for sufficiently small $\varepsilon>0$, their denominators are nonzero and $S_P,S_Q>0$. Define the actual monic sources

$$
\begin{aligned}
F_s(z)&=zP(z-R)(z+1/S_P),\\
F_m(z)&=z^2Q(z-R)(z+1/S_Q).
\end{aligned}
$$

Both have degree five. Each source adds only one negative root $-1/S_i$, whose inverse $-S_i$ cancels the local inverse-root sum exactly. This cancellation does not use the readout equations.

**Construct a nonsingular four-equation correction.** In the local coordinate $u=z-R$, put $V=1+\varepsilon u$. The exact local normalizations are

$$
\begin{aligned}
G_s(u)&=\frac{VP(u)(1+\gamma_PV)}4
       =\frac{\varepsilon S_P}{4}F_s(R+u),\\
G_m(u)&=\frac{V^2Q(u)(1+\gamma_QV)}3
       =\frac{\varepsilon^2S_Q}{3}F_m(R+u).
\end{aligned}
$$

They have real analytic coefficients and tend to $P,Q$ for every nearby coefficient tuple. Their nonzero multipliers change neither physical time nor height. Define $\Phi$ as the four ascending coefficients of $\operatorname{rem}(\operatorname{Wr}(T_tG_s,T_tG_m),B_*)$, where $\operatorname{Wr}(p,q)=p'q-pq'$. Finite heat, differentiation and monic division make this map real analytic in the fixed degree-five coefficient space, including its lower-degree limit. All implicit solutions below are exact; finite Taylor truncations are used only to identify coefficients. Write $\widehat B=B+6t$, $\widehat E=E+2t$. At $\varepsilon=0$ the Wronskian is

$$
W_0=u^4+2Du^3+(3\widehat E-\widehat B)u^2-2Cu+(\widehat B\widehat E-CD).
$$

The leading coefficient of $W_0$ is always one, so the remainder subtracts only $B_*$. Differentiating its four displayed coefficients gives the full derivative $J=D_{(B,C,D,E)}\Phi$ with $\det J=-4(\rho+3\sigma)\ne0$. The real analytic implicit-function theorem therefore gives exact analytic coefficients converging to the base point, with $\Phi$ identically zero and $B_*$ dividing the actual heat Wronskian. This is an existence result; no explicit certified starting centre is asserted for general inputs.

**Check initial real roots, multiplicities and fixed tail budgets.** The limiting roots of $P_0$ are $0,\pm\sqrt{\rho+6t}$, and those of $Q_0$ are $\pm\sqrt{\sigma+2t}$, all distinct and real. Choose disjoint small real intervals about each root with strictly opposite endpoint signs. Coefficient continuity preserves these finitely many signs. The intermediate value theorem gives three and two roots respectively; degree counting makes every root simple. This argument does not assume that forward heat preserves real-rootedness.

Contain all local root intervals in a fixed $[-A,A]$, then take $R>2A$. The translated local roots are positive and exceed $R/2$; the single balancing root of each source is negative and nonzero, avoiding the origin and all local roots. Thus every root of $F_s$ is simple and real, while only the origin of $F_m$ is double. By continuity require also $0<\gamma_P<7/2$, $0<\gamma_Q<5/2$. The balancing root has inverse square $S_i^2$, giving

$$
\begin{aligned}
\sum_{F_s,\ r\ne0}r^{-2}&<\frac{12+49/4}{R^2}<\frac{25}{R^2},\\
\sum_{F_m,\ r\ne0}r^{-2}&<\frac{8+25/4}{R^2}<\frac{15}{R^2},\\
\frac{25}{R^2}&\le\min\left(C_0,\frac1{4y^2}\right).
\end{aligned}
$$

The final line follows by increasing $R$ further. Since $y^2/(r^2+y^2)\le y^2/r^2$, the simple-class tail promise also holds. The budget $C_0$, height $y$, nominal positions and physical time remain fixed before the sources throughout. The construction does not cover $C_0=0$.

**Transfer exact gauges to actual heat records.** The inverse-root sum is exactly zero, so inserting $\prod e^{z/r}=e^{z\sum1/r}=1$ in finite real factorization gives precisely the canonical presentation with $a_i=b_i=0$, not a small-gauge limit. Both local heat denominators were proved nonzero at $\pm d+iy$ at zero parameter. Continuity of the heat and implicit coefficients keeps all four nonzero, while divisibility makes their Wronskian vanish.

Gaussian convolution commutes with translation and nonzero constant scaling. The exact normalization identities above therefore transfer equal full local logarithmic derivatives to the actual points $R\pm d+iy$, giving both readings at the common $X=R-\mu>0$. Polynomial integrability supplies all spatial derivatives, and nonzero normalizations preserve denominators. Root intervals, tail bounds, the implicit solution and denominators impose only finitely many sufficiently-large-$R$ conditions and can be met together, with physical time unchanged.

**Every positive-width gauge interval permits quartic ambiguity.** Fix distinct $x_1,x_2$ and positive $y,t,C_0,\alpha$. Removing the balancing roots instead gives

$$
\begin{aligned}
F_s(z)&=zP(z-R),&F_m(z)&=z^2Q(z-R),\\
G_s(u)&=VP(u)=\varepsilon F_s(R+u),&G_m(u)&=V^2Q(u)=\varepsilon^2F_m(R+u).
\end{aligned}
$$

At $\varepsilon=0$ these factors still equal $P,Q$ for every nearby coefficient tuple, so their remainder map has exactly the already computed $W_0,J$. The implicit-function theorem solves this new quartic map; it does not reuse the quintic branch at positive parameter. The same strict sign intervals and degree count give three and two simple local real roots in a fixed $[-A,A]$. For $R>2A$ all nonzero physical roots are positive and exceed $R/2$. The common budget and heat-transfer proof below then gives opposite origin labels, both gauges in $(-\alpha,\alpha)$ and identical full readings at every sufficiently large centre. This all-positive-root comparison remains distinct from the next branch.

**Reciprocal-centre constant two and its geometry endpoint (complete manual derivation).** Allowing one negative root tightens the common gauge half-width: fix distinct $x_1,x_2$, positive $y,t,C_0$ and any $\beta>2$ first. Every sufficiently large centre $R$ then admits same-degree quartic simple/double-origin sources with $|a_s|,|a_m|<\beta/R$ and every original physical budget. At $\beta=2$, strict-bound collisions also exist at every sufficiently large centre exactly when $d^2\le y^2+2t$; if $d^2>y^2+2t$, even the closed bounds $|a_i|\le2/R$ exclude sufficiently remote collisions. The exact branch and common eliminant below prove this classification, including critical equality.

Put $\varepsilon=1/R$ and introduce four real variables $(b,a_{\rm loc},D,E)$, where $a_{\rm loc}$ is not a canonical gauge. Define

$$
\begin{aligned}
Q(u)&=u^2+Du+E,&H(u)&=bu+a_{\rm loc},&P(u)&=Q(u)+\varepsilon H(u),\\
G_s(u)&=(1+\varepsilon u)(1+\varepsilon u/2)P(u),&
G_m(u)&=(1+\varepsilon u)^2Q(u),\\
F_s(z)&=z(z+R)P(z-R),&F_m(z)&=z^2Q(z-R),\\
G_s(u)&=(\varepsilon^2/2)F_s(R+u),&G_m(u)&=\varepsilon^2F_m(R+u).
\end{aligned}
$$

The last line gives exact constant normalizations and a common translation, without changing heat time. Let $W=\operatorname{Wr}(T_tG_s,T_tG_m)$. At $\varepsilon=0$, we have $G_s=G_m=Q$ for every coefficient tuple, so every coefficient of $W$ is polynomially divisible by $\varepsilon$. Thus $\widetilde W=W/\varepsilon$ extends polynomially. Define the new map $\Phi$ as the four ascending remainder coefficients of $\widetilde W$ modulo $B_*$. Division by $\varepsilon$ must precede the implicit-function argument: the undivided map has zero coefficient derivative at zero parameter.

Write $v=E+2t$, $q=T_tQ=u^2+Du+v$, $\kappa=-1/2$. The finite heat formula gives $T_t(uQ)=uq+2tq'$, and the first-order term of $G_s-G_m$ is $H+\kappa uQ$, giving $\widetilde W(0)=\kappa q^2+2\kappa t\operatorname{Wr}(q',q)+\operatorname{Wr}(H,q)$.

At the base point $(b,a_{\rm loc},D,E)=((\rho-\sigma+4t)/2,0,0,-\sigma-2t)$, we have $q=u^2-\sigma$, $\widetilde W(0)=\kappa B_*$ and $\Phi=0$. Differentiating the displayed polynomial expression for $\widetilde W(0)$ in that variable order gives the full remainder derivative with $\det J=-(\rho+3\sigma)\ne0$. The real analytic implicit-function theorem gives exact analytic coefficients converging to the base point with $\Phi$ identically zero. Thus $B_*\mid W$ for every sufficiently small $\varepsilon>0$. This uses the actual analytic branch; finite Taylor truncations are not collisions.

Both initial local quadratics tend to $u^2-(\sigma+2t)$, with two distinct real roots. The strict sign-interval and degree-counting argument gives distinct simple real roots within a fixed $[-A,A]$. For $R>2A$, the roots of $F_s$ are $0,-R,R+p_1,R+p_2$; those of $F_m$ are the double origin and $R+q_1,R+q_2$. All translated local roots are positive, and the multiplicity cap is exactly two. Both branches admit one common budget check.

**Common factors, budgets and heat transfer.** The translated local roots exceed $R/2$, with the additional root $-R$ in the new branch. Write $(D_s,L_s)=(12,6)$ for the positive-root branch and $(9,5)$ for the branch with a negative root. Then

$$
\begin{aligned}
\sum_{F_s,\ r\ne0}r^{-2}&<D_s/R^2,&\sum_{F_m,\ r\ne0}r^{-2}&<8/R^2,\\
\sum_{F_s,\ r\ne0}|1/r|&<L_s/R,&\sum_{F_m,\ r\ne0}|1/r|&<4/R,\\
F_i(z)&=C_i z^{m_i}e^{a_i z}\prod_{r\ne0}(1-z/r)e^{z/r},&a_i&=-\sum_{r\ne0}1/r,\quad b_i=0.
\end{aligned}
$$

The last line is finite factorization of the same polynomial, with no extra exponential introduced before heat. Taking $D_s/R^2\le\min(C_0,1/(4y^2))$ gives both inverse-square budgets and the normalized simple-tail bound. The actual initial logarithmic derivative $F_i'/F_i=m_i/z+\sum1/(z-r)$ and $|iy-r|\ge|r|$ give raw bounds $1+L_sy/R$ and $2+4y/R$. Taking also $R\ge L_s/(C_0y)$ makes both smaller than $K=2+C_0y^2$. The stripped products separately obey $|-yf_i'(iy)/f_i(iy)|\le m_i+C_0y^2\le K$ by $1/(iy-r)+1/r=iy/[r(iy-r)]$. Thus any positive $t$ in the original short-time window may be fixed before the sources.

The positive-root branch has $-\alpha<a_i<0$ upon taking also $R\ge6/\alpha$; the exact $S_P,S_Q$ formulas above give $(Ra_s,Ra_m)\to(-3,-2)$. In the new branch each bounded local root $r$ has $R/(R+r)\to1$, while the negative root $-R$ contributes $-1$, giving $(Ra_s,Ra_m)\to(-1,-2)$. Every prescribed $\beta>2$ therefore yields both strict bounds $|a_i|<\beta/R$ at every sufficiently large $R$. These gauges are generally different and neither is exactly zero.

The local heat denominators of both branches at zero parameter were proved nonzero; in the new branch they are $u^2-\sigma$, with imaginary parts $\pm2dy\ne0$ at $\pm d+iy$. Continuity preserves all denominators. Each branch's exact divisibility and constant normalization transfer through the proved heat translation law to identical actual full readings at both probes with the common $X=R-\mu>0$, hence zero original affine and chordal distances. Analytic branches, real-root intervals, budgets and denominators impose only finitely many sufficiently-large-$R$ conditions. All hold together at every larger centre with bank, height, time and budgets fixed. No explicit certified starting centre is asserted for general inputs.

**How much gauge freedom does a quartic collision need?** Fix the preceding two positions and $y,t>0$, with centre $\ell=X+\mu$. For every finite $B_0\ge0$, real quartic simple/double-origin sources with nonzero heat denominators, equal full readings at both probes and actual canonical gauges $g=a_s,f=a_m$ satisfying $|\ell g|,|\ell f|\le B_0$ uniformly obey $\ell f=-2+2(y^2-d^2+2t)/\ell^2+O(\ell^{-4})$. The remainder constant and starting centre depend only on $d,y,t,B_0$, independently of the sources. The following complete manual proof also retains at most $22$ exact-zero-gauge centres, without additional Lean verification. The exclusion needs no real-rootedness, multiplicity cap or tail budgets, so it retains every original promise.

Nonzero constants preserve heat logarithmic derivatives, so make the sources monic. A simple source $z(z^3+Az^2+B_2z+C)$ and double source $z^2(z^2+E_3z+D)$ have $CD\ne0$ and inverse sums over nonzero roots $-B_2/C,-E_3/D$. The corrected factors introduce $\exp(z\sum1/r)$, so the same polynomials have actual gauges $g=B_2/C,f=E_3/D$ and zero Gaussian coefficient. Thus every candidate has the form

$$
F_s=z^4+Az^3+gCz^2+Cz,\qquad F_m=z^4+fDz^3+Dz^2,\qquad CD\ne0.
$$

For $\ell>0$ put $e=\ell^{-2}$, $G=\ell g$, $F=\ell f$, $\alpha=A/\ell$, $\gamma=C/\ell^3$, $\delta=D/\ell^2$, $\vartheta=te$. Define the scaled sources $P(v)=F_s(\ell v)/\ell^4$, $Q(v)=F_m(\ell v)/\ell^4$. Finite Gaussian moments give the same exact actual heat identity for $i=s,m$:

$$
(T_tF_i)(\ell v)/\ell^4=T_\vartheta\big(F_i(\ell\,\cdot)/\ell^4\big)(v).
$$

Only proof coordinates change; physical time and height remain fixed. Logarithmic derivatives multiply by $\ell$, and nonzero denominators persist. Put $w=v-1$, $h=2(y^2-d^2)$, $k=(d^2+y^2)^2$. Equal upper-half-plane readings and real conjugation make the scaled Wronskian vanish at the four distinct points $w=(\pm d\pm iy)/\ell$, so $B_e(w)=w^4+hew^2+ke^2$ divides it. Let $r_e(H)$ be the ascending four-coefficient remainder column of $H(1+w)$ modulo this monic polynomial, and locally define

$$
\begin{aligned}
U&=-v^6-6\vartheta v^4-36\vartheta^2v^2+72\vartheta^3,&V&=2v^5+8\vartheta v^3+24\vartheta^2v,\\
W&=-3v^4-12\vartheta v^2+12\vartheta^2,&J&=v^4+12\vartheta^2,\\
K&=-v^2+2\vartheta,&N&=-2v^3.
\end{aligned}
$$

$$
\begin{aligned}
\frac{\operatorname{Wr}(T_\vartheta P,T_\vartheta Q)}\delta
&=(\alpha/\delta-F)U+(\gamma/\delta)(W-GV)+\alpha J+\gamma(K+FN-GFJ)+V,\\
M&=[r_e(U),r_e(W-GV),r_e(J),r_e(K+FN-GFJ)],&\Delta&=\det M,\\
n_j&=\det(M\text{ with column }j\text{ replaced by }-r_e(V)),&
x&=(\alpha/\delta-F,\gamma/\delta,\alpha,\gamma)^T.
\end{aligned}
$$

Monic division makes $M,n_j,\Delta$ polynomials in $e,F,G$, independent of the source coefficients $\alpha,\gamma,\delta$. Divisibility gives $Mx=-r_e(V)$; the adjugate identity gives $n=\Delta x$ even when $\Delta=0$. Since $x_3x_2-x_4x_1-Fx_4=0$, every actual collision requires $\overline{\mathcal E}:=n_3n_2-n_4n_1-Fn_4\Delta=0$. No division by $\Delta$ or bound on the varying source coefficients is used.

**Two uniform cancellations determine the endpoint.** Put $H_0=h+4t=2(y^2-d^2+2t)$. Polynomial expansion of the explicitly defined finite determinants gives the exact coefficients

$$
\begin{aligned}
[e^0]\overline{\mathcal E}&=48(F+2)^2,\\
[e^1]\overline{\mathcal E}&=-96(F+2)(-3Fh+12Ft-5h+28t).
\end{aligned}
$$

With $x=F+2$, this says $\overline{\mathcal E}/48=x^2+exA(F)+e^2R(e,F,G)$ for polynomials $A,R$. For fixed $B_0$, both have a common bound $C\ge0$ on $0\le e\le1$, $|F|,|G|\le B_0$. A collision gives $|x|^2\le Ce|x|+Ce^2$; solving $q^2\le Cq+C$ for $q=|x|/e$ gives $q\le(C+\sqrt{C^2+4C})/2$. Thus $Z=(F+2)/e$ is uniformly bounded. Using only the constant coefficient would lose the factor $F+2$ in the linear coefficient.

Substitute $F=-2+eZ$ into the same exact polynomial. Its constant and linear coefficients vanish identically, and the next two are

$$
\begin{aligned}
[e^2]\overline{\mathcal E}(e,-2+eZ,G)&=48(Z-H_0)^2,\\
[e^3]\overline{\mathcal E}(e,-2+eZ,G)&=96(Z-H_0)C_1(Z),\\
C_1(Z)&=3Zh-12Zt-2h^2+12ht-2k+24t^2.
\end{aligned}
$$

After division by $48e^2$, the exact form is $(Z-H_0)^2+e(Z-H_0)A_2(Z)+e^2R_2(e,Z,G)$. Both polynomials are uniformly bounded on the bounded $Z$ range just obtained. Applying the same quadratic inequality again gives $Z-H_0=O(e)$. Every bounded-scaled-gauge collision therefore uniformly satisfies $F=-2+H_0e+O(e^2)$, proving the stated resonance. If $H_0<0$, every sufficiently small positive $e$ forces $F<-2$, contradicting even the closed endpoint bound $|F|\le2$ and excluding all wide-bank candidates.

**One general polynomial resolves both critical widths.** The two bounds just proved make $V=(F+2-H_0e)/e^2$ uniformly bounded. Expanding the same determinants now gives

$$
\begin{aligned}
\overline{\mathcal E}(e,-2+H_0e+Ve^2,G)/48
 &=e^4\{p(V)+e q(V)+e^2R_3(e,V,G)\},\\
p(V)&=(V-V_+)(V-V_-),\\
V_\pm&=2k-h^2-12ht+24t^2\pm4tS,\qquad S=\sqrt{h^2+12k}.
\end{aligned}
$$

Here $q(V)=[e^5]\overline{\mathcal E}(e,-2+H_0e+Ve^2,G)/48$ is independent of $G$; $R_3$ is polynomial and uniformly bounded on the compact ranges already obtained. The roots are distinct: $V_+-V_-=8tS>0$. At $H_0=0$, this specializes to $p(V)=V^2-(4k+112t^2)V+4k^2+32kt^2+2880t^4$. Thus $p(V)\ge p(0)>0$ for $V\le0$, excluding such candidates for sufficiently small $e$. Applying this to the exact negative-root branch, whose scaled gauges tend to $(-1,-2)$ and admit $B_0=4$, gives $-2<Ra_m<0$ at $H_0=0$. For $H_0>0$ resonance gives the same inequality; $Ra_s\to-1$ supplies its separate strict bound. Together with the $H_0<0$ exclusion, this proves the full $2/R$ classification and preserves every budget checked above.

The finer width must select a realizable root of $p$. On that same exact implicit branch, matching coefficients in the four remainder equations gives the Taylor coefficients (not derivatives)

$$
\begin{aligned}
D_1&=\sigma-\rho-8t,&E_1&=D_2=0,\\
E_2&=-\sigma^2+\rho\sigma+4\sigma t+4\rho t+24t^2,\\
D_3&=\sigma^2-\rho\sigma-14\sigma t+6\rho t,\\
F&=-\frac{2-\varepsilon D}{1-\varepsilon D+\varepsilon^2E}
 =-2+H_0\varepsilon^2+V_+\varepsilon^4+O(\varepsilon^5).
\end{aligned}
$$

The last identity is the canonical gauge of the same physical double-origin polynomial. It proves $V\to V_+$ on the actual branch; a necessary eliminant alone would not select it. The finite coefficients identify the root, while the entire implicit solution supplies exact collisions.

**The critical second-order width has asymmetric geometry endpoints.** Keep the original $0<t\le y^2/(8192K^2)$, $K=2+C_0y^2$, and put

$$
\begin{aligned}
W_R&=2/R-H_0/R^3,&\chi&=\rho/\sigma,&\theta&=t/\sigma,\\
\chi_\pm&=4-4\theta\pm\sqrt{7+16\theta+40\theta^2},\\
V_+/\sigma^2&=-\chi^2+(8-8\theta)\chi-9+48\theta+24\theta^2.
\end{aligned}
$$

Every sufficiently large $R$ admits both strict bounds $|a_s|,|a_m|<W_R$ exactly when $V_+>0$, or $V_+=0$ and $d>y$. Equivalently, the range is $\chi_-\le\chi<\chi_+$. Outside it, even the closed bounds $|a_s|,|a_m|\le W_R$ exclude sufficiently remote collisions. The bank, height, physical time, $C_0$, cap two, both inverse-square tails, normalized simple tail, raw/stripped $K$ bounds, nonzero heat denominators and common $X=R-\mu>0$ all remain as proved. In particular, the lower geometry endpoint permits strict collisions, while the upper one excludes closed bounds.

To prove the assertion for all candidates, closed $W_R$ bounds imply $|F|,|G|\le3$ eventually and $V\ge0$. If $V_+<0$, both roots of $p$ are negative, so $p(V)\ge p(0)>0$ on this range; the bounded remainder cannot cancel it. If $V_+=0$, then $V_-=-8tS$ and $p(V)=V(V+8tS)\ge8tSV$, so the same equation first gives $V=O(e)$. Set $U_+=-q(V_+)/(8tS)$. Near the simple root $V_+$, $|p(V)|$ bounds a positive multiple of $|V-V_+|$, first giving $V-V_+=O(e)$ and then $V=V_++eU_++O(e^2)$ by substitution. These bounds are uniform over bounded scaled gauges, including singular candidate matrices. They apply both to the selected exact branch and to every closed-bound candidate when $V_+=0$.

At equality, finite determinant expansion and reduction by $V_+=0$ give

$$
\left.\frac{U_+}{\sigma^3}\right|_{V_+=0}
 =9-5\chi-12\theta-32\chi\theta
   +492\theta^2-236\chi\theta^2-48\theta^3.
$$

Indeed, $\rho-3\sigma=h$, $\rho\sigma=k$ and $(\rho-\sigma)(9\sigma-\rho)=4k-h^2=16d^2y^2>0$ imply $1<\chi<9$. Also $\sigma=(d^2-y^2+2\sqrt{d^4+d^2y^2+y^4})/3>y^2/3$, so the original time window and $K>2$ give $0<\theta<3/32768<1/10000$. The quadratic for $V_+$ is positive strictly between $\chi_-,\chi_+$, with $\chi_-<3/2$ and $\chi_+>6$. At the lower endpoint the last display exceeds $3/2-60/10000-354/10^8-48/10^{12}>0$; at the upper endpoint it is less than $-21+492/10^8<0$. Since $h=\sigma(\chi-3)$, these endpoints have $d>y$ and $d<y$ respectively. No case $V_+=0,d=y$ is missing: there $V_+=8y^4+24t^2+16\sqrt3\,ty^2>0$.

On the actual branch $F\to-2$ and $Ra_s\to-1$, while $RW_R\to2$. For $V_+>0$ the double-gauge slack is $V_+/R^5+O(R^{-7})>0$; at the included equality it is $U_+/R^7+O(R^{-9})>0$. The simple gauge is strictly inside eventually. At the excluded equality every closed-bound candidate instead has $V/e=U_++O(e)<0$, contradicting $V\ge0$. The finitely many large-centre conditions combine with the preceding exact branch and budget checks into one starting centre. This establishes every larger centre, with no approximate collision, new exponential source or change of clock or displacement.

Resonance also excludes bounded $|\ell a_s|$ with $|\ell a_m|\le\beta<2$, including two absolute gauges $o(1/\ell)$. Uncertainty around a nonzero or varying nominal gauge is different. Shared exact nonzero gauges, $C_0=0$, unequal degrees, additional exponential multipliers, extra/adaptive probes and multiple times remain outside this result. The correctly positioned moving-probe certificate holds; actual $\Xi$ simplicity remains open.

**All real centres at exact zero gauge.** Separately define $r(H)$ as the four-coefficient column of $\operatorname{rem}(H(\ell+u),u^4+hu^2+k)$ in the original coordinates. Use the six basis polynomials with $\vartheta=t,v=z$, the original matrix $[r(U),r(W-gV),r(J),r(K+fN-gfJ)]$ and the same replacement rule; its eliminant is $\mathcal E(\ell,g,f)=n_3n_2-n_4n_1-fn_4\Delta$. The original Wronskian and adjugate argument hold for every real $\ell$, including zero and singular centres, so collisions require $\mathcal E=0$. For $\ell\ne0$, column scaling exponents are $(6,4,4,2)$, the replacement exponent is $5$, and row $j$ contributes the coordinate factor $\ell^{-j}$ for $j=0,1,2,3$. Thus $\Delta$ scales by $\ell^{10}$ and the four $n_j$ by $\ell^{9},\ell^{11},\ell^{11},\ell^{13}$, giving exactly

$$
\mathcal E(\ell,g,f)=\ell^{22}\overline{\mathcal E}(\ell^{-2},\ell f,\ell g),\qquad
\mathcal E(\ell,0,0)=192\ell^{22}+\text{lower powers}\ne0.
$$

Original-coordinate monic division makes $\mathcal E(\ell,0,0)$ a polynomial. The scaling identity and $\overline{\mathcal E}(e,0,0)=192+O(e)$ give degree exactly $22$ and leading coefficient $192$. For fixed acquisition data it is source-independent and has at most $22$ distinct real roots. Exact-zero-gauge quartic collision centres therefore cannot be unbounded even as sources vary; neither sufficiency of the necessary condition nor an enumeration is needed.

Degrees one through three are excluded directly: degree one cannot contain a double origin; a degree-two simple source must be $z(z-r)$, and a degree-three double-origin source must be $z^2(z-r)$. For finite nonzero $r$, neither inverse-root sum can vanish. Together with the construction above, **five is the minimum same degree for the original universal guarantee**: every prescribed two-probe bank and fixed positive $y,t,C_0$ admits exact-zero-gauge simple/double collisions at arbitrarily large common offsets, retaining cap two, both inverse-square tail bounds and the normalized simple-tail bound. This does not exclude finite-offset quartic examples, require degree five at a single fixed position, or cover unequal source degrees or an additional exponential gauge.

With exact $a=b=0$, the correctly positioned moving probe is simply $iy$. The actual positions here include unrestricted $X+x_j$, violating the small-displacement premise, so they do not refute the sufficient budget $y/(16K)$. This construction does not settle degree-five exact-zero-gauge banks of three or more probes, multiple-time or adaptive acquisition. The next proof treats every finite prescribed bank with its different degree and multiplicity conditions. Gaussian bias and original-metric errors still require separate budgets; this $b=0$, exact-clock subclass exhibits an additional position obstruction.

### Exact zero gauge and any finite prescribed bank {#sec-appm-zero-gauge-finite-bank}

The two-probe degree-five construction already fixes the gauge exactly at zero. Allowing degree to grow with the bank size extends the same position obstruction to every finite prescribed spatial bank. The following complete manual proof retains exact zero gauge but compares simple and triple origins, giving a different degree and multiplicity tradeoff without additional Lean verification.

**Fix the entire bank first.** Take any integer $n\ge1$, pairwise distinct real $x_1,\ldots,x_n$ and $y,C_0,t>0$. There exist monic real polynomials $F_s,F_m$ of the same degree and one common real displacement $X>0$ such that

$$
\begin{aligned}
d&=\deg F_s=\deg F_m=4n+3,&m_s&=1,&m_m&=3,\\
F_i(z)&=C_i z^{m_i}\prod_{r\ne0}(1-z/r)e^{z/r},&a_i&=b_i=0,&C_i&\in\mathbb R\setminus\{0\},\\
\sum_{F_i,\ r\ne0}r^{-2}&\le C_0,&
\sum_{F_s,\ r\ne0}\frac{y^2}{r^2+y^2}&\le\frac14.
\end{aligned}
$$

All initial roots are real. Every root of $F_s$ is simple; those of $F_m$ are simple except for its triple origin. Sums and products count multiplicity. The nominal gauge $a_h=b_h=0$, clock and readouts are exact. At every actual position $z_j=x_j+X+iy$, both heat denominators are nonzero and

$$
\frac{\partial_zP_{F_s}(t,z_j)}{P_{F_s}(t,z_j)}
=\frac{\partial_zP_{F_m}(t,z_j)}{P_{F_m}(t,z_j)},\qquad 1\le j\le n.
$$

This holds at any prescribed positive $t$. To remain within the preceding classifier's common short-time window, first fix

$$
M=3,\qquad K=3+C_0y^2,\qquad
\tau=\frac{y^2}{4096K^2},\qquad 0<t\le\tau/2.
$$

Choose the sources afterward, without changing $t,y,C_0$ or the bank.

**Odd polynomials give an invertible confluent system.** Using the finite heat operator $T_s$ and $W_s$ defined above, put

$$
\begin{aligned}
c&=2n+1,&D&=c^{4n+2},\\
q(u)&=u^3\prod_{k=1}^{2n}(u^2-k^2),&
h(u)&=u+\sum_{k=1}^{2n}a_k u^{2k+1}.
\end{aligned}
$$

The polynomial $q$ is monic of degree $d$; $h$ is odd, has degree at most $d-2$ and has linear coefficient one. First require $(u-c)^{2n}\mid W_0(h,q)$, a square system in $2n$ real unknowns. A homogeneous candidate $v$ lies in the span of $u^3,u^5,\ldots,u^{4n+1}$. Since $q(c)\ne0$, the identity

$$
(v/q)'=W_0(v,q)/q^2
$$

shows that if $W_0(v,q)$ vanishes to order at least $2n$ at $c$, then $v-Aq$, with $A=v(c)/q(c)$, vanishes to order at least $2n+1$ there: expand the quotient where the denominator is nonzero; its Taylor coefficients of orders $1$ through $2n$ vanish. Oddness gives the same order at $-c$, and $u^3$ divides $v-Aq$. These three points are distinct, so

$$
u^3(u-c)^{2n+1}(u+c)^{2n+1}\mid v-Aq.
$$

The divisor has degree $4n+5$, whereas the dividend has degree at most $4n+3$, so $v=Aq$. The bound $\deg v\le4n+1$ then forces $A=0$ and $v=0$. The homogeneous map is injective, hence its square matrix is invertible. The unique affine solution is

$$
h_*(u)=\frac{q(u)-u(u^2-c^2)^{2n+1}}D.
$$

The leading terms cancel and its linear coefficient is one. The subtracted polynomial vanishes to order $2n+1$ at $c$, so its Wronskian with $q$ vanishes to order at least $2n$, verifying all equations directly.

For $L>0$ define

$$
s_L=t/L^2,\qquad
B_L(u)=\prod_{j=1}^n\left[(u-c-x_j/L)^2+(y/L)^2\right].
$$

The monic $B_L$ tends to $(u-c)^{2n}$. The $2n$ coefficients of $\operatorname{rem}(W_{s_L}(h,q),B_L)$ are affine linear in the $a_k$. Monic division uses polynomial operations on coefficients, so this system depends continuously on $1/L$. Its limiting matrix is invertible; matrix inversion is continuous at a nonzero determinant. Thus every sufficiently large $L$ has a unique real solution

$$
B_L\mid W_{s_L}(h_L,q),\qquad h_L\longrightarrow h_*
\quad\text{coefficientwise}.
$$

**Keep all initial roots real using strict sign intervals.** Put $Q=q/u$, $H=h_*/u$, and choose a finite set of positive rational numbers and one fixed positive rational number

$$
\begin{aligned}
E&=\{1/2\}\cup\{k-1/4,k+1/4:1\le k\le2n\},\\
\varepsilon&=\min\left(\frac1{100},\min_{e\in E}
\frac{|Q(e)|}{4(|H(e)|+1)}\right)>0,\\
p_L&=q-\varepsilon h_L,&p_*&=q-\varepsilon h_*.
\end{aligned}
$$

The polynomial $Q$ is nonzero on $E$. The choice ensures that $Q-\varepsilon H$ has the same sign as $Q$ at each endpoint. We have $Q(1/2)>0$ and $(p_*/u)(0)=-\varepsilon<0$. Each interval $(k-1/4,k+1/4)$ contains exactly one positive simple root of $Q$, so its endpoint signs are opposite. The negative perturbation sign matters: the cubic coefficient of $q$ is the positive number $((2n)!)^2$.

To keep the new nonzero roots uniformly away from the origin, write

$$
\frac{p_*(u)}u=-\varepsilon+u^2R(u),\qquad
C=\sum_\ell|[u^\ell]R|,\qquad
\delta=\min\left(\frac14,\frac{\varepsilon}{2(C+1)}\right)>0.
$$

For $0\le u\le1$, $|R(u)|\le C$, hence $(p_*/u)(\delta)<-\varepsilon/2$. Thus $p_*/u$ has strictly opposite endpoint signs on $(\delta,1/2)$ and the other $2n$ positive intervals. It is even, so their negative intervals have the same property. Coefficient convergence preserves these finitely many strict signs. The intermediate value theorem gives $4n+2$ distinct nonzero real roots of $p_L/u$; its monic degree is exactly $4n+2$, so they exhaust its roots and are all simple. Also $p_L'(0)=-\varepsilon\ne0$, whereas $q$ has just a triple origin and the simple roots $\pm1,\ldots,\pm2n$. No preservation of real roots by forward heat is needed.

All these nonzero roots of $p_L$ have modulus greater than $\delta$ or the corresponding $k-1/4$. A finite bound on the inverse-square sums for both $p_L$ and $q$ is therefore

$$
C_n=\frac2{\delta^2}+2\sum_{k=1}^{2n}(k-1/4)^{-2}.
$$

Take the actual sources and common displacement

$$
F_s(z)=L^d p_L(z/L),\qquad F_m(z)=L^d q(z/L),\qquad X=cL,
\qquad
\frac{C_n}{L^2}\le\min\left(C_0,\frac1{4y^2}\right).
$$

Increasing $L$ further meets the last inequality and hence both originally fixed tail budgets.

**The canonical gauges are exactly zero.** Both sources are odd polynomials. Their nonzero real roots occur in opposite pairs, so the finite sum $\sum_{r\ne0}1/r=0$ holds exactly. Finite real factorization first gives $F_i=C_i z^{m_i}\prod_{r\ne0}(1-z/r)$. Inserting the canonical exponential factors multiplies this by $\exp(z\sum1/r)=1$. Thus $a_i=b_i=0$ exactly, without a small-gauge limit. The opposite root pairs also give

$$
q_{0,i}=-y\frac{F_i'(iy)}{F_i(iy)}
=i\left(m_i+\sum_{F_i,\ r\ne0}\frac{y^2}{r^2+y^2}\right),
\qquad |q_{0,i}|\le3+C_0y^2=K.
$$

**Check the actual heat integrals, denominators and every full reading.** The proved identity $P_v=T_s v$ includes Gaussian integrability and spatial differentiation. Substitution for the actual sources gives the exact dilation law

$$
P_{L^dv(\cdot/L)}(t,z)=L^d(T_{t/L^2}v)(z/L).
$$

Set $w_j=c+(x_j+iy)/L$, so $B_L(w_j)=0$. Linearity and the constructed divisibility give

$$
\begin{aligned}
&(T_{s_L}p_L)'(w_j)(T_{s_L}q)(w_j)
-(T_{s_L}p_L)(w_j)(T_{s_L}q)'(w_j)\\
&\hspace{2em}=-\varepsilon W_{s_L}(h_L,q)(w_j)=0.
\end{aligned}
$$

Because $w_j\to c$, $s_L\to0$ and $h_L\to h_*$, the two denominators tend respectively to

$$
q(c)>0,\qquad p_*(c)=(1-\varepsilon/D)q(c)>0,
\qquad h_*(c)=q(c)/D.
$$

There are only finitely many probes, so one sufficiently large $L$ makes every denominator nonzero. Divide the Wronskian equation by these denominators and use the common $1/L$ scaling of physical logarithmic derivatives to obtain equality of full complex readings at every actual $z_j$. Invertibility, root signs, tails and denominators impose only finitely many sufficiently-large-$L$ conditions and can all be realized together.

**Quantifiers and the degree tradeoff.** The bank may be chosen deterministically from $y,C_0,t$; the result still applies provided it is fixed before the two sources. No finite bank can replace a position guarantee by an exact zero gauge and clock in this class without a fixed degree cap. For two probes this construction gives degree eleven with simple versus triple origins; the preceding local-cluster construction achieves degree five with simple versus double origins at the same exact zero gauge. The general-bank degree $4n+3$ is not asserted optimal.

The same $X$ is used for both candidates and every probe, so the conclusion is label ambiguity, not nonidentifiability of the displacement itself. Equality of full readings makes original affine and chordal distances exactly zero; a common nominal calibration cannot separate them. With $a=b=0$, the correctly positioned moving probe is simply $iy$. The actual positions here include the unrestricted $cL$, so they do not refute its position certificate. Fixed degree caps, a fixed infinite bank, multiple-time or adaptive acquisition, and $C_0=0$ are outside this result. When gauge or clock errors are present, the earlier Gaussian-bias and original-metric conditions still need separate verification. Simplicity of actual $\Xi$ zeros is not resolved.

## A sharp noise obstruction for the whole positive-time path {#sec-appm-whole-path-gauge-noise}

Even reading every positive heat time at a fixed height supplies no class-uniform chordal noise tolerance without controlling the exponential factor's relation to raw error. Degrees one and two suffice: take $a>0$ and

$$
F_a(z)=e^{az}z,\qquad G_a(z)=e^{az}z^2.
$$

Both have zero tail, a common known center, multiplicity cap two and the same $a$; their zeros are respectively simple and double. Gaussian moments give directly

$$
\begin{aligned}
P_{F_a}(t,z)&=e^{az+a^2t}(z+2at),\\
P_{G_a}(t,z)&=e^{az+a^2t}((z+2at)^2+2t).
\end{aligned}
$$

At the unchanged point $iy$, put $A=ay\ge8$, $u=t/y^2$, $w=2Au+i$. The normalized raw readings are

$$
q_1=-A-1/w,\qquad q_2=-A-2w/(w^2+2u).
$$

From $(2Au-1)^2\ge0$, for every $u\ge0$,

$$
v=\frac{2u}{|w|^2}=\frac{2u}{1+4A^2u^2}\le\frac1{2A}<1,
\qquad R_A=\frac{1+1/(2A)}{1-1/(2A)}.
$$

Thus all denominators are nonzero and

$$
\begin{aligned}
|q_1+A|&\le1,&|q_2+A|&\le\frac2{1-1/(2A)}\le4,\\
|q_2-q_1|&=\frac{|w^2-2u|}{|w|\,|w^2+2u|}
\le\frac{R_A}{|w|}\le R_A.
\end{aligned}
$$

Set $D_A=\sup_{t>0}d([q_1(t):1],[q_2(t):1])$. Both reading norms are at least $A-4$, giving the upper bound below. As $t\downarrow0$ the readings tend to $-A+i,-A+2i$, giving the lower bound:

$$
\frac1{\sqrt{(A^2+2)(A^2+5)}}\le D_A
\le\frac{R_A}{1+(A-4)^2},\qquad
\lim_{A\to\infty}A^2D_A=1.
$$

Both bounds multiplied by $A^2$ tend to one, so the quadratic order and leading constant are sharp. This supremum includes arbitrarily early and arbitrarily late positive times. For any proposed uniform positive chordal tolerance, choose $A$ large enough and use the exact $q_1$ path as the observed record. It fits the simple candidate with zero error and the multiple candidate with error below that tolerance at every time. Infinitely many fixed-height readings therefore still cannot provide this class-uniform adversarial noise guarantee. This is a stability obstruction; exact noiseless paths are not asserted equal.

The initial affine reading difference remains one; the collapse occurs in the projective metric. With known $a$, the moving point $iy-2at$ recovers the stripped-product readings, but transferring original projective noise still incurs the condition number above. Knowing a gauge exactly, bounding it numerically and certifying raw error are distinct acquisition requirements.

Summable mass and drift control replace a degree cap, without acquiring actual arithmetic inputs. Applying the result at a $\Xi$ zero still requires its exact location, a compatible canonical normalization, known numerical tail budgets and either drift bounds or gauge/time/position calibration meeting the certificates above, and a record with certified error. The existing arithmetic RH and Dirichlet GRH results retain their own frozen evidence; this supplies no new actual-zero simplicity result, independent arithmetic RH proof or general Hecke, Dedekind or Artin GRH; actual zero simplicity and these general extensions remain open. The finite-polynomial [information boundary](appendix-m-heat-pick-collisions.md#sec-appm-fixed-time-degree-bound) retains its different priors.
