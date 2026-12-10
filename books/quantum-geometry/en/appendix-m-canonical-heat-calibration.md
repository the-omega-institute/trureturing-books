# Canonical-product heat readings and gauge calibration

Local heat collisions reveal asymptotic multiplicity information; certifying a finite positive-time reading also needs global control. This page first proves a one-reading classifier under summable zero-mass and drift budgets, then replaces the drift bound by an exactly known exponential gauge and an effective heat clock. Finally it shows why the whole fixed-height heat path can still lose uniform raw chordal noise tolerance. All results are manual derivations, with no additional Lean verification.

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

Combining with the initial imaginary-part intervals gives the stated endpoints, threshold and additive-error guarantee. This completes the proof, including the infinite-product and heat-integral steps.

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

Additive error less than $1/(4\Delta)$ in $q_{\rm raw}$ suffices; if the raw reading is $-P_z/P$, the bound is $1/(4y\Delta)$. The earlier fixed-axis design only needed time to lie in its window; this moving design needs the exact time. Approximate $a,b,t$ would also require control of sample-point displacement, beyond the displayed algebraic error bound.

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

Summable mass and drift control replace a degree cap, without acquiring actual arithmetic inputs. Applying the result at a $\Xi$ zero still requires its exact location, a compatible canonical normalization, known numerical tail budgets and either drift bounds or exact gauge/time calibration, and a record with certified error. The existing arithmetic RH and Dirichlet GRH results retain their own frozen evidence; this supplies no new actual-zero simplicity result, independent arithmetic RH proof or general Hecke, Dedekind or Artin GRH; actual zero simplicity and these general extensions remain open. The finite-polynomial [information boundary](appendix-m-heat-pick-collisions.md#sec-appm-fixed-time-degree-bound) retains its different priors.
