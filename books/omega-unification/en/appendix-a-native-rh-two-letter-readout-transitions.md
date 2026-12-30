# Address and Length Transitions for Native Two-Letter Readouts

The two-letter problem has changes in the smallest address set that attains the full readout, as well as length thresholds where the optimizing mounting changes. This appendix treats these transitions in the offset neighborhoods and near zero signed clock.

## Complete addresses around the upper triple curve {#ou-rh-thin-native-primitive-two-letter-upper-offset-addresses}

Keep the compact adapted offset neighborhood of the [upper real–mixed/axis equality](appendix-a-native-rh-two-letter-readouts.md#ou-rh-thin-native-primitive-two-letter-corner-axis-triple). Write
$$
V_A=\min_y A,\qquad V_{AR}=\min_y\max(A,R),\qquad
V_{AB}=\min_y\max(A,B),\qquad V=\min_y\max(A,B,R).
$$
These are the exact length-matched minima, using the signed analytic continuations. The address count and first complete prefix throughout the neighborhood are as follows. Take the first applicable row.

| Exact comparison | Minimum addresses | Paired prefix | Same-sign forward | Opposite-sign forward |
| --- | ---: | ---: | ---: | ---: |
| $V=V_A$ | 4 | 19 | 118 | 59 |
| $V=V_{AR}$ | 6 | 22 | 118 | 59 |
| $V=V_{AB}$ | 8 | 446 | 446 | 730 |
| $V>V_{AR}$ and $V>V_{AB}$ | 10 | 446 | 446 | 730 |

The corresponding sets contain the four real types, with the two transverse doubled types and the four strong non-real types added as required. The axial doubled type has strict slack throughout this neighborhood.

### Exact comparison of address sets

Each listed set contains the four real projective rows. The short-path bound and the spanning odd rows in the [reduced-panel localization](appendix-a-native-rh-two-letter-readouts.md#ou-rh-thin-native-primitive-two-letter-lower-corner-axis) apply to every selected set. An $O(s^2)$ candidate for such a set has full readout $O(s^2)$, so the full leading word exclusion forces the two-letter class. The real lower bound and a least-gap axis witness localize every reduced minimizing sequence to the preferred branch with $h-h_{\min}=O(s^4)$ and roll $O(s^2)$. In each ray this gives the corresponding exact envelope. With only real rows the envelope is $A$. Adding the transverse axes gives $\max(A,R)$, adding the strong non-real rows gives $\max(A,B)$, and adding both gives $\max(A,B,R)$. The roll proofs for these reduced sets are the same opposing-slope comparisons as for the full set, with the omitted rows absent. Thus the four stated minima also hold globally for the selected sets.

Every real type is necessary. On the ray where a deleted real type is weak, choose the full optimizer on the positive minor side, or at the axis if its optimal roll is zero. A small positive roll decreases every remaining active strong corner and the major doubled transverse row. At zero roll the latter decreases strictly at quadratic order. All unmatched rows have slack. This yields a strict deficit after deleting the weak type. When $V>V_A$, a set with four real types and just one extra still leaves a ray lacking both its major doubled transverse type and its strong non-real type. At the real minimizing mounting, the axis on that ray gives the smaller value $V_A$.

If $V>V_{AR}$, every strong non-real type is necessary. On the ray of a missing type take the real–axis optimum, at the axis or the positive real–axis crossing. The remaining rows there give the smaller value $V_{AR}$. If $V>V_{AB}$, either missing transverse type permits the corner optimum on its major ray, giving $V_{AB}<V$. These strict deficits give the lower bounds in the table. The first-occurrence lists for the [real and mixed corner types](appendix-a-native-rh-two-letter-readouts.md#ou-rh-thin-native-primitive-two-letter-mixed-clock-switches) then give the prefixes. In the paired six-address case the shorter prefix also fails because it leaves a ray with neither a major transverse type nor a strong non-real type. This applies even when both reduced panels independently attain the full value. Six takes precedence in that case.

### Explicit boundaries in the scaled coordinates

For the limiting polynomials $\mathcal A=(r^2+r)/2$, $\mathcal B=r^2/2-r/8+\beta$, and $\mathcal R=r^2+\rho$, the four-address region is exactly $\beta\le-5/16$ and $\rho\le-3/8$, evaluated at the real minimum $r=-1/2$.

The real–axis optimizer is $r_{AR}=-1/2$ for $\rho\le-3/8$, $r_{AR}=(1-\sqrt{1-8\rho})/2$ for $-3/8<\rho<0$, and $r_{AR}=0$ for $\rho\ge0$. These follow by comparing the minimizing points of the two strictly convex functions and their crossing between those points. The full limiting minimum equals the real–axis minimum precisely when $\beta\le\beta_{AR}(\rho)$, where
$$
\beta_{AR}(\rho)=
\begin{cases}
-5/16,&\rho\le-3/8,\\
5r_{AR}/8,&-3/8<\rho<0,\\
\rho,&\rho\ge0.
\end{cases}
$$
Indeed the inequality says that $\mathcal B$ at $r_{AR}$ does not exceed the real–axis minimum. The same argument for the corner optimizer $r_{AB}$, obtained by clamping $8\beta/5$ to $[-1/2,1/8]$, gives equality with the corner minimum precisely when $\rho\le\rho_{AB}(\beta)$, with
$$
\rho_{AB}(\beta)=
\begin{cases}
-3/8,&\beta\le-5/16,\\
r_{AB}(1-r_{AB})/2,&-5/16<\beta<5/64,\\
\beta-3/128,&\beta\ge5/64.
\end{cases}
$$
The limiting ten-address region can therefore be written as the single strip $\beta>0,\ \rho_{AB}(\beta)<\rho<\beta$. Indeed, for $\rho<0$ a strict failure of the real–axis comparison implies the corner minimizer lies farther right than the real–axis minimizer and has $\rho_{AB}(\beta)\ge\rho$. For $\rho\ge0$, both failures require $\beta>\rho$ and $\rho>\rho_{AB}(\beta)$.

Strict inequalities away from these limiting boundaries give the corresponding exact finite-span counts for small $s>0$. The unique strictly convex reduced minimizers converge in the scaled coordinates, so a strict slack at a reduced minimizer persists. Conversely a strict violation persists and precludes equality of minima. On the boundaries the finite-span count uses the exact comparisons of the first table.

At finite span the two reduced-panel boundaries are also single graphs in the offset chart wherever their roots lie in its interior. Here the normalized analytic objectives converge jointly in $C^2$ in $(r,\beta,\rho)$, including the mixed parameter derivatives, by the analytic factorizations of the upper triple calculation. For the real–axis minimum, the exact minimizing $r$ is locally either one of its stationary points or the crossing between them. The two points stay separated, and the difference derivative at an intervening crossing tends to $1/2-r$, bounded away from zero there. The corresponding corner difference derivative tends to $5/8$. Thus the normalized real–axis minimizer is Lipschitz in $\beta$ with constant $o(1)$, and the normalized corner minimizer is Lipschitz in $\rho$ with constant $o(1)$. This holds across the changes of active panel, since the stationary and crossing branches agree there. Evaluating $(B-V_{AR})/E_0$ at the real–axis minimizer gives a function strictly increasing in $\beta$, with difference quotients $1+o(1)$; evaluating $(R-V_{AB})/E_0$ at the corner minimizer gives the analogous function of $\rho$. Their unique local roots locate the exact boundaries and converge to the displayed limiting graphs.

The replay takes four open offset pairs, one in each case, for both clock signs. It recomputes the exact length-matched reduced optima and tests their predicted selected sets and previous-prefix deficits in all three detector conventions.

## Complete prefix values near lower axial detachment {#ou-rh-thin-native-primitive-two-letter-lower-offset-prefix}

Use the compact adapted offset neighborhood of the [lower axial detachment](appendix-a-native-rh-two-letter-readouts.md#ou-rh-thin-native-primitive-two-letter-lower-corner-axis). For a fixed span, signed clock, and matched length, put $V_A=\min_y A(y)$ and $V_{AB}=\min_y\max(A(y),B(y))$. The full radius is $V=\max(L,V_{AB})$, where $L=2z$. Let $V_N$ be the optimized radius using the first $N$ addresses. The [signed gate catalogue](appendix-a-native-rh-two-letter-readouts.md#ou-rh-thin-native-primitive-two-letter-mixed-clock-switches) gives these first occurrences.

| Types now present | Paired | Same-sign forward | Opposite-sign forward |
| --- | ---: | ---: | ---: |
| All four real types, $p_R$ | 19 | 118 | 59 |
| Doubled axial type | 142 | 142 | 142 |
| All four real and four strong non-real types, $p_B$ | 446 | 446 | 730 |

For all sufficiently small positive $s$, the exact prefix radius is
$$
V_N=\begin{cases}
 V_A,&p_R\le N<142,\\
 \max(L,V_A),&142\le N<p_B,\\
 \max(L,V_{AB}),&p_B\le N.
\end{cases}
$$

The four real rows span the odd detector coordinates. The short-loop estimate and leading word exclusion used at detachment therefore apply to any prefix with $N\ge p_R$. In the localized near-axis chart those four rows give the real envelope $A$. The axial row contributes the constant $L$ when present. The real and strong non-real rows together give the exact fixed-mounting envelope $\max(A,B)$ by the opposing-slope comparison. Each of these envelopes holds for every relevant mounting on the preferred branch. This gives the lower bound in each range.

For $N<p_B$, choose a ray whose strong non-real type is missing and use the real stationary mounting $y_A$ with zero roll on that ray. The four real readings are bounded by $A(y_A)=V_A$. All remaining non-real types on this ray have a strict deficit of order $s^3$ relative to the corner at that mounting. Both transverse axes also have a strict deficit of order $s^3$ relative to $L$, since $2h=L-2D_b s^3+O(s^4)$. The corner and axial values differ by $O(s^7)$ on the compact adapted offset set, so the transverse axes lie below $V_A$ as well. The resulting prefix value is $V_A$ or $\max(L,V_A)$ according to whether address 142 has appeared. The full optimizer gives the upper bound for $N\ge p_B$. All type occurrences here include alternate addresses of the same type.

Above detachment, where $V>L$, the minimum address count is four if $V_{AB}=V_A$ and eight if $V_{AB}>V_A$. All four real types are necessary. On the weak ray of a deleted real type, a sufficiently small positive roll from the full optimizer decreases the remaining active strong corners, whose derivatives are $-h+O(s^3)$. The axial and transverse rows have slack. If $V_{AB}>V_A$, deleting any strong non-real type gives the strict deficit $\max(L,V_A)<V$ by the same zero-roll witness on its ray. The four or eight listed types alone attain $V$ in the respective alternatives, by the reduced-envelope proof. The first complete prefix above detachment is therefore $p_R$ or $p_B$. The counts and first prefixes through detachment follow from the axial plateau result.

In the scaled offsets the corner-versus-real comparison changes at $\beta=-5/16$. At finite span the exact equality boundary is $B(y_A)=A(y_A)$. Indeed $A$ has a unique minimizer, and $\max(A,B)$ can attain $V_A$ only there. The normalized difference at $y_A$ has $\beta$ derivative $1+o(1)$ and $\gamma$ derivative $o(1)$ by the joint $C^2$ convergence and the nondegenerate real minimum. Its zero is a single local graph over the length offset, converging to $\beta=-5/16$.

The two prefix jumps are both positive precisely while $V_A<L<V_{AB}$. For a fixed signed clock, denote the local roots of $V_{AB}=L$ and $V_A=L$ by $\lambda_{AB}$ and $\lambda_A$, respectively, whenever both lie in the offset chart. The corner and real envelopes increase strictly with length by the positive length slopes of their panels. Since $V_{AB}\ge V_A$, their roots satisfy $\lambda_{AB}\le\lambda_A$. The interval of two positive jumps is exactly $(\lambda_{AB},\lambda_A)$. Its endpoints coincide precisely when $B(y_A)\le A(y_A)$ at $\lambda_A$. If the adapted clock offset tends to $\beta_0$, the width satisfies
$$
\frac{a}{E_0}(\lambda_A-\lambda_{AB})\;\longrightarrow\;\frac18+m(\beta_0).
$$
Indeed the scaled offsets of the roots tend to $1/8$ and $-m(\beta_0)$, and the change in $\beta$ from varying length on this scale tends to zero.

The main replay recomputes both signed clock centers, the fixed-length minimizing mountings, and the raw prefix readings at the two ends of each finite prefix range. It tests all three conventions, with fixtures where neither, either, or both prefix jumps occur. A second replay solves the finite-span equalities $L=V_A$, $L=V_{AB}$, and $B(y_A)=A(y_A)$ at separate fixtures for both clock signs, and checks the raw deficit of the prefix immediately before $p_R$ at the corner equality above detachment.

## Stationary release with two non-real corners {#ou-rh-thin-native-primitive-two-letter-nonreal-length}

Keep $s=x_0^2$, $D=|d|$, and the usual two-letter length chart. For $0<D$ and $J>3D/2$, let $\lambda_C$ be the [transverse threshold where corners alone cease to suffice](appendix-a-native-rh-two-letter-readouts.md#ou-rh-thin-native-primitive-two-letter-exact-triple-equality). A second length $\lambda_N$ marks the release of the optimizing mounting from the fixed-mounting corner and axis equality. These lengths are distinct, and the same result holds at the [negative-clock boundary $J=3D/2$](appendix-a-native-rh-two-letter-readouts.md#ou-rh-thin-native-primitive-two-letter-nonreal-mixed-boundary). The zero clock needs a higher-order comparison.

### The axis objective on the weak side

Write $W(\theta)$ and $S(\theta)$ for the exact weak and strong non-real corners with the positive minor direction toward the weak slope. Near the transverse switch the roll balancing these corners satisfies $\theta_C/s\to D/(2z_0)>0$. Its corner radius is $C=W(\theta_C)=S(\theta_C)$. Solve $2h\cos\theta_N=W(\theta_N)$ on that same positive minor side, and set $N=2h\cos\theta_N$. If $T=\theta_N/s$ and $(h-z)/s^3\to M$, the axis minus weak-corner residual divided by $s^3$ tends to $M-z_0T-(J-D/2)$. Its $T$ derivative is nonzero, so $N$ extends analytically around the exact crossing at which $\theta_N=\theta_C$.

At fixed mounting the full readout is $\max(C,N)$ locally. If the doubled row is at most $C$ at $\theta_C$, the corner minimizer attains the full value. If it is larger, the weak row increases until it reaches the decreasing doubled row at $\theta_N>\theta_C$. The strong row is then lower. On the opposite minor side at the same absolute roll the stronger even coefficient gives a strict excess of order $Ds^3$. A smaller absolute roll has a higher doubled reading, and a larger one on that side increases the strong corner. These comparisons use the strict non-real selection. At the negative boundary that selection has the positive fourth-order weak-corner margin at both rolls, because both scaled rolls tend to $D/(2z_0)$.

### Length separation

Set $a=J/(2bz_0)$ and $H=-2D_y a>0$. At fixed $h$, the mean leading even correction of the two corners is $J$ in units of $s^3$. The effective $d$ has imbalance derivative $(y/2)s+O(s^2)$ by the Gram expansion. Thus
$$
C_y|_h=B_*s^4+o(s^4),\qquad B_*=-\frac{dy_0}{2J}.
$$
The angular terms in the mean are higher order in this derivative. For $N$, the balance gives $\partial_y\theta_N|_h=O(s^2)$, since the weak-corner variation is $O(s^4)$ and the angular derivative of the balance is of order $s^2$. Consequently $N_y|_h=-2h\sin\theta_N\,\partial_y\theta_N|_h=O(s^5)$. Also $C_h\to1$, $N_h\to2$, and the gap curvature at fixed length is $Hs+o(s)$.

Let $\lambda_N$ solve $C=N$ on the stationary path for $N$. The stationary mountings differ by $-(B_*/H)s^3+o(s^3)$. At $\lambda_C$, the two changes from the individual stationary minima have combined leading value $3H s/2$ times the square of that difference. The length derivative tends to $a$. It follows that
$$
\lambda_N-\lambda_C=\frac{3B_*^2}{2Ha}s^7+o(s^7)>0.
$$
In the strict interval the optimal mounting satisfies $C=N$, by the same stationary-minimum argument as at the [real–mixed boundary](appendix-a-native-rh-two-letter-readouts.md#ou-rh-thin-native-primitive-two-letter-real-mixed-length). At $J=3D/2$ the negative-clock coefficient uses $B_*=y_0/3$. Its limiting gap is $64/25$ times that of the positive-clock mixed panel, whose coefficient uses $B_*=5y_0/24$ and the same $a,H,y_0$.

The replay locates both stationary thresholds for an interior nonzero clock and for the negative boundary. It verifies the complete and selected gate readouts in each raw convention and compares the measured gaps with their limits.

## Ninth-order stationary release at the centered clock {#ou-rh-thin-native-primitive-two-letter-centered-length}

Take the two-letter centered clock $d=0$ at the symmetric target and limiting height tilt. Let $\lambda_C$ be the transverse length where the corner-only optimum first meets the doubled axis on its stationary mounting. Let $\lambda_N$ be the length where the corner and weak-corner-plus-axis objectives agree on the stationary mounting of the latter. Their difference has a strictly positive coefficient at order $s^9$, where $s=x_0^2$.

### The finite roll at zero clock

Near the transverse switch write $h=z+z_0s^3+O(s^4)$, $z=z_0s^2+O(s^3)$ and let the imbalance $y$ tend to $y_0$. The weighted target and native transverse magnitudes $R_t,R_n$ have common leading term $s/2$ and difference $g(y)s^3+O(s^4)$ by the centered clock expansion. Use $X=(h^2+R_t^2-R_n^2)/(2h)$ and $p=-\sqrt{R_t^2-X^2}$. Put
$$
L(y)=\frac{z_0^2+g(y)}{2z_0}.
$$
The centered native Gram formula gives an $s^3$ coefficient $1/2-y^2/4$ in $R_n$. The target rotation product gives $1/2-3k^2/16$ in $R_t$. The latter expansion follows from the weighted transverse skew components: their squared sum is even in $k$, is at most quadratic in $k$ through order $x_0^8$, and at $k=0,1$ the $s^4$ coefficients are $3/4,9/16$. Indeed the signed middle coordinate starts at $kx_0^3$ and the first quartic term in the middle radial coordinate is of order $x_0^9$. Thus $g(y)=y^2/4-3k^2/16$ and $L(y)=y^2/(2k)-k/4$.

Then $X=L(y)s^2+O(s^3)$, $p=-R_t+L(y)^2s^3+O(s^4)$ and $\tau=2z_0L(y)s^4+O(s^5)$. The ball-series coefficients give $L(y_0)>0$. The [exact corner-roll equation](appendix-a-native-rh-two-letter-readouts.md#ou-rh-thin-native-primitive-two-letter-exact-triple-equality) gives $\theta_C=L(y_0)s^2+o(s^2)$ on the positive weak side, using the same signed corner projections as for a positive nonzero clock.

Let $W$ and $S$ denote the weak and strong non-real corners on this side. At equal absolute rolls near this crossing, the strong corner on the opposite side exceeds the weak corner on the chosen side by $2z_0L(y_0)s^4+o(s^4)$. To compute the difference $S(-\theta)-W(\theta)$, put $r=\cos\theta+\sin\theta$ and add the two reinforced even terms. Their squared perpendicular projections cancel up to order $s^5$. The difference to fourth order is $(rX+z)^2-r^2(X-h)^2-\tau$, which has the displayed positive coefficient. The real corners have strict cubic slack. Thus the [weak-corner-plus-axis objective](#ou-rh-thin-native-primitive-two-letter-nonreal-length) extends to the centered clock with the same envelope $\max(C,N)$. The weak corner meets the doubled axis at the nearby positive roll $\theta_N$, which has a smooth equation in the scaled angle $\theta_N/s^2$ and a nonzero derivative after dividing the balance by $s^4$.

### The first stationary separation

At fixed $h$ the Gram identity gives $\partial_yR_n=-ys^3/2+O(s^4)$, so $g_y=y/2$ and $L_y=y/(4z_0)$. At the corner optimum let $x_c=X\cos\theta_C-p\sin\theta_C$, $y_c=X\sin\theta_C+p\cos\theta_C$ and $x_n=x_c-h\cos\theta_C$, $y_n=y_c-h\sin\theta_C$. With target and native scalar squares $A,B$ the even term of $C$ is $x_ny_n/B-(x_c+z)y_c/A$. At centered clock $B-A=O(s^4)$ and $A_y=0$. To order $s^5$ in its fixed-$h$ imbalance derivative, only the term $-(h+z)p_y$ contributes. Indeed the numerator difference is
$$
-(h\cos\theta_C+z)y_c-h\sin\theta_C\,x_c+h^2\cos\theta_C\sin\theta_C,
$$
and both the roll and its imbalance derivative are $O(s^2)$. Since $p_y=2LL_y s^3+O(s^4)$, the resulting coefficient is
$$
C_y|_h=B_0s^5+o(s^5),\qquad B_0=-y_0L(y_0)\ne0.
$$
For $N=2h\cos\theta_N$ one has $\partial_y\theta_N|_h=O(s^2)$, by the $O(s^4)$ variation of the weak corner and the order-$s^2$ balance derivative. Therefore $N_y|_h=O(s^6)$. The length chart has $a=1/(2b)$ and curvature $Hs+o(s)$ with $H=-2D_y a>0$. The two stationary imbalances differ by $-(B_0/H)s^4+o(s^4)$. Evaluating $C-N$ on the axis stationary path at $\lambda_C$ gives the same two quadratic increases as in the [nonzero-clock argument](#ou-rh-thin-native-primitive-two-letter-nonreal-length), with sum $3Hs/2$ times the square of this displacement to leading order. The switching derivative in length tends to $a$. Hence
$$
\lambda_N-\lambda_C=\frac{3B_0^2}{2Ha}s^9+o(s^9)>0.
$$

The replay encloses $L(y_0)$ and $B_0$ by ball series, tests the opposing rolls and the complete and selected gate readings, and measures the two stationary lengths and fixed-gap derivatives at two spans.

## Two distinct near-zero clock tunings {#ou-rh-thin-native-primitive-two-letter-near-zero-coincidence}

Take $d=\gamma s$ with $s=x_0^2$, and retain the symmetric target and preferred two-letter mounting. On the exact transverse corner/axis balance, there are two nearby clock tunings. At $\gamma_R(s)$ the corner roll is zero. At $\gamma_S(s)$ the corner and weak-corner-plus-axis objectives have the same stationary mounting and length threshold. They have common limit $\gamma_0=2z_0^2-y_0^2/4$, but satisfy
$$
\gamma_S(s)-\gamma_R(s)=\frac{z_0^2}{2}s+o(s),\qquad
\theta_C(s,\gamma_S(s))=\frac{z_0}{4}s^3+o(s^3).
$$

### The roll-zero curve

Under $d=\gamma s$, the third-order coefficient of $R_t-R_n$ becomes $g(y)+\gamma$, where $g(y)=y^2/4-3k^2/16$ is the [centered coefficient](#ou-rh-thin-native-primitive-two-letter-centered-length). Thus
$$
X/s^2\longrightarrow L_\gamma(y_0),\qquad
L_\gamma(y)=\frac{z_0^2+g(y)+\gamma}{2z_0}.
$$
Use scaled coordinates $h=z+z_0s^3+G s^4$ and $y=y_0+Ys$. Solve the transverse equality $2h\cos\theta_C=C$ and the corner stationarity equation on the fixed-length surface. The transverse equation divided by $s^4$ has $G$ derivative tending to one. At leading order its $Y$ derivative vanishes, since the first imbalance-dependent transverse term is higher order. The normalized corner stationarity equation has nonzero $Y$ derivative by the [length curvature](appendix-a-native-rh-two-letter-readouts.md#ou-rh-thin-native-primitive-two-letter-exact-triple-equality). These two equations therefore give an analytic mounting through $s=0$. The additional equation $X/s^2=0$ has $\gamma$ derivative tending to $1/(2z_0)$ on that mounting, yielding the unique nearby roll-zero clock.

### The clock for stationary coincidence

Extend the weak-corner/axis objective $N$ from the positive weak side using its signed roll equation. On the corner-stationary mounting, stationarity for $N$ at the same length is equivalent to
$$
\Xi=\frac{C_y|_h}{C_h}-\frac{N_y|_h}{N_h}=0.
$$
The [centered derivative computation](#ou-rh-thin-native-primitive-two-letter-centered-length) gives $\Xi/s^5\to-y_0L_\gamma(y_0)$, with $\gamma$ derivative tending to $-y_0/(2z_0)$. Although this limit vanishes at $\gamma_0$, the next term at the exact roll-zero clock is explicit.

At $X=\theta_C=0$, one has $p=-R_t$, $p_y=0$, and $B-A=(z^2-h^2)/(A+B-1)=O(s^5)$. The axis radius has $N_y|_h=0$ because its roll is zero. Differentiating the exact corner even term $x_ny_n/B-(x_c+z)y_c/A$ at fixed $h$ gives
$$
C_y|_h=p(x_c)_y(1/B-1/A)+h^2(\theta_C)_y/B+h p B_y/B^2.
$$
The first and last terms are of higher order than $s^6$. The exact roll equation gives $(\theta_C)_y=(y_0/(4z_0))s^2+o(s^2)$ there. Since $C_h\to1$,
$$
\Xi(s,\gamma_R(s))=\frac{z_0 y_0}{4}s^6+o(s^6).
$$
Dividing this residual by the simple $\gamma$ derivative of $\Xi/s^5$ gives the displayed shift between the two clocks. The same shift inserted in the roll equation yields the positive order-$s^3$ roll at stationary coincidence.

This coincidence lies on the physical weak side of the gate envelope. At its common mounting $X=(z_0/4)s^3+o(s^3)$. The strong corner on the opposite side exceeds the weak corner on the selected side by $2z_0s^2X+o(s^5)>0$. Both stationary objectives have positive imbalance curvature, so the gate optimum and the two stationary thresholds agree at this tuned clock. The replay solves the two clock systems and verifies the gate readouts on all four rays.

## Eleventh-order length gap at the exact zero-roll clock {#ou-rh-thin-native-primitive-two-letter-zero-roll-length}

Fix the near-zero clock at the [exact zero-roll tuning](#ou-rh-thin-native-primitive-two-letter-near-zero-coincidence), $\gamma=\gamma_R(s)$ and $d=\gamma s$. Let $\lambda_C$ be the corner-only onset and $\lambda_N$ the stationary release of the weak-corner-plus-axis mounting. Let $a=1/(2b)$ and $H=-2D_y a>0$ be the limiting length derivatives from the two-letter chart. Then
$$
\lambda_N-\lambda_C=\frac{3z_0^2 y_0^2}{32Ha}s^{11}+o(s^{11})>0,
\qquad \theta_C(\lambda_N)=\frac{y_0^2}{16H}s^7+o(s^7).
$$
The second formula is the actual positive-side corner roll on the release mounting. The clock stays fixed at its zero-roll value throughout the comparison.

### Stationary displacement and release

At the corner threshold, $X=\theta_C=0$ and the normalized slope difference has coefficient $B_R=z_0y_0/4<0$ at order $s^6$. Extend the weak-corner-plus-axis objective $N$ through the zero roll on the positive weak side, using its balance equation. At the corner-minimizing mounting the fixed-length derivative of $N$ is $-N_h$ times this slope difference. The curvature of $N$ is $2Hs+o(s)$. Thus, with $y_C,y_N$ the two stationary imbalances at the corner length,
$$
y_N-y_C=\frac{B_R}{H}s^5+o(s^5)<0.
$$
Evaluating $C-N$ on the axis stationary path at $\lambda_C$ sums the increase of $C$ and the decrease of $N$ from moving to $y_N$. The sum is $3Hs/2$ times the square of the displacement, to leading order. The derivative in length of $N-C$ along its stationary path tends to $a>0$. This gives the displayed length gap for the analytic positive-side continuation. The change in the stationary imbalances over that length gap is $O(s^{10})$, using the $O(1/s)$ length derivative of those paths.

### Selection of the physical side

On the transverse balance near the corner mounting, the fixed-$y$ derivative in $h$ tends to one, and the imbalance derivative at fixed $h$ is $O(s^6)$. This gives $h_N-h_C=O(s^{11})$ between the two balance mountings. As $X_y|_h=(y_0/(4z_0))s^2+o(s^2)$ there, the downward shift in imbalance gives $X_N=(y_0^2/(16H))s^7+o(s^7)>0$. The exact corner-angle equation gives the same leading coefficient for the roll. For angles of this order the strong corner on the opposite ray exceeds the weak one on the positive side by $2z_0s^2X_N+o(s^9)$. In this estimate the opposite-minus-weak difference vanishes at $X=\theta=0$, its $X$ derivative tends to $2z_0$ in units of $s^2$, and its angular derivative is $O(s^4)$.

To see that the positive-side release is the full optimum, any competing mounting of at most that value must have $y-y_C=O(s^5)$ by the fixed-length corner curvature. Its corner roll is $O(s^7)$, and the increasing corner slopes of order $s^2$ force its tested roll into the same scale. For these rolls the larger doubled readout differs from $2h$ by $O(s^{16})$. The analytic positive-side objective $N$ also differs from $2h$ by $O(s^{16})$ there. Thus any competing mounting must have $y-y_N=o(s^5)$ by the curvature of $N$. In that neighborhood $X$ is strictly positive at order $s^7$, so the analytic weak-side objective is the actual one and the stationary release attains the full optimum.

The replay solves the exact zero-roll clock and holds it fixed for the second stationary solve. It checks the positive-side gate comparison on all four rays and measures both limiting coefficients at two spans.

## The clock that puts stationary release at zero roll {#ou-rh-thin-native-primitive-two-letter-zero-roll-release-clock}

In the near-zero layer $d=\gamma s$, there is a third clock tuning $\gamma_T(s)$. It places zero roll at the stationary release, the later of the two transverse length thresholds. Write $\gamma_R(s)$ for the [clock putting zero roll at the earlier corner threshold](#ou-rh-thin-native-primitive-two-letter-near-zero-coincidence). With $a=1/(2b)$ and $H=-2D_y a>0$ from the two-letter chart,
$$
\gamma_T(s)-\gamma_R(s)=-\frac{z_0y_0^2}{8H}s^5+o(s^5).
$$
At $\gamma_T$, the earlier threshold has roll $-y_0^2s^7/(16H)+o(s^7)$. The length interval remains positive with limiting $s^{11}$ coefficient $3z_0^2y_0^2/(32Ha)$, the same coefficient as at the [zero-roll corner tuning](#ou-rh-thin-native-primitive-two-letter-zero-roll-length).

### Two stationarity conditions on one zero-roll locus

At $X=0$ the transverse equality gives a common $h_0(s)$, independent of clock and imbalance. The exact equations are
$$
h_0-z=R_t(h_0/B+z/A),\qquad B(1-B)=R_t^2+h_0^2.
$$
The first equation on the scalar branch $B\to1$ has $h_0$ derivative tending to one. At this $h_0$, the projection equation $X=0$ expresses $\gamma$ as an analytic function $\Gamma(y,s)$, with $\Gamma_y\to-y_0/2$ near $y_0$. This follows from $X_y/s^2\to y_0/(4z_0)$ and $X_\gamma/s^2\to 1/(2z_0)$.

Write $\Lambda(y,s)=(\lambda_y|_h)(h_0,y,\Gamma(y,s))$, where the derivative inside the expression is taken with the clock held fixed. At the corner tuning $y_R$, stationarity gives $\Lambda(y_R,s)=\lambda_h C_y/C_h$. Put $B_R=z_0y_0/4$. By the [zero-roll corner derivative](#ou-rh-thin-native-primitive-two-letter-near-zero-coincidence), $\Lambda(y_R,s)=(B_R/a)s^6+o(s^6)$. At the release tuning, the axis objective has $N_y|_h=0$ since its roll is zero, so $y_T$ solves $\Lambda(y_T,s)=0$. Along this locus $\Lambda_y=-(H/a)s+o(s)$. The quadratic length chart gives the leading derivative, since the first clock-dependent correction to the imbalance derivative is higher order for $d=\gamma s$. The normalized equation has a simple root. Hence
$$
y_T-y_R=\frac{B_R}{H}s^5+o(s^5).
$$
Multiplying by the derivative of $\Gamma$ gives the stated separation of the two clock tunings.

### The earlier length at the release tuning

Hold $\gamma=\gamma_T(s)$ fixed. The corner-stationary mounting at the earlier threshold differs from $y_T$ by $y_C-y_T=-(B_R/H)s^5+o(s^5)$. On the transverse equality the corresponding difference in radial gap is $h_C-h_0=B_R s^6(y_C-y_T)+o(s^{11})$. Indeed $2h\cos\theta_C-C$ has derivative in $h$ tending to one and fixed-$h$ imbalance derivative $-B_R s^6+o(s^6)$. The projection derivative then gives $X_C=-y_0^2s^7/(16H)+o(s^7)$, with the same leading coefficient for the signed roll. The negative weak side is therefore physical at the first threshold.

At the release mounting $\lambda_T$, one has $\lambda_y|_h=0$ and $\lambda_{yy}|_h=-(H/a)s+o(s)$. The two contributions to the earlier length bias are the change in radial gap and the quadratic imbalance change. They give
$$
\lambda_C-\lambda_T=\frac{h_C-h_0}{a}-\frac{H}{2a}s(y_C-y_T)^2+o(s^{11})
=-\frac{3B_R^2}{2Ha}s^{11}+o(s^{11}).
$$

At $\lambda_T$, the stationary radial gap is a strict local minimum with curvature $Hs+o(s)$. Any competing mounting with readout at most the axis value must lie within $O(s^5)$ of $y_T$ by the corner curvature. For an imbalance change $\delta$ in that neighborhood the corner roll changes by $O(s^2|\delta|)$, and the corner slopes of order $s^2$ force any competitive roll to have that same bound from the axis. The doubled-axis loss is then $O(s^6\delta^2)$, while the increase of $2h$ is of order $s\delta^2$. Thus the full minimum is attained at the stationary zero-roll axis. The replay solves both zero-roll tunings, tests the actual opposite side at the earlier threshold, and verifies the length width at the release tuning.

## Roll reversal at an intermediate near-zero clock {#ou-rh-thin-native-primitive-two-letter-intermediate-roll-reversal}

Fix $0<\eta<1$ and choose the scaled clock $\gamma=(1-\eta)\gamma_R(s)+\eta\gamma_T(s)$ between the two [zero-roll endpoint tunings](#ou-rh-thin-native-primitive-two-letter-zero-roll-release-clock). Keep this clock fixed while varying length. The full minimizing mounting passes through zero roll at a length $\lambda_Z$ strictly between corner onset $\lambda_C$ and stationary release $\lambda_N$. With $B_R=z_0y_0/4$, $a=1/(2b)$ and $H=-2D_y a$, the leading lengths satisfy
$$
\lambda_Z-\lambda_C=\frac{B_R^2}{2Ha}(4\eta-\eta^2)s^{11}+o(s^{11}),\qquad
\frac{\lambda_Z-\lambda_C}{\lambda_N-\lambda_C}\longrightarrow\frac{4\eta-\eta^2}{3}.
$$
The signed corner roll of the minimizing mounting is negative immediately before $\lambda_Z$ and positive immediately after. At the midpoint clock the fraction tends to $7/12$. In fact, at fixed $0<r<1$ with $\lambda=\lambda_C+r(\lambda_N-\lambda_C)$, the whole scaled roll profile has limit
$$
\frac{\theta_C}{s^7}\longrightarrow
\frac{y_0^2}{16H}\bigl(2-\sqrt{4-3r}-\eta\bigr).
$$

### Location on the transverse equality

The zero-roll mounting lies on the common $h_0(s)$ locus with imbalance $y_Z$, where $\Gamma(y_Z,s)=\gamma$. Since $\Gamma_y\to-y_0/2>0$, interpolation in the clock gives $y_Z=y_R+\eta(y_T-y_R)+o(s^5)$. The corner-stationary imbalance changes by $o(s^5)$ when the clock moves this amount, since its first constant term is $y_0$ independent of $\gamma$. Thus, writing $t=y_Z-y_C$,
$$
t=\eta\frac{B_R}{H}s^5+o(s^5).
$$
Along the transverse equality $2h\cos\theta_C=C$, the radial difference changes by $B_Rs^6t+o(s^{11})$. In the length expansion, the radial term therefore contributes $(B_R/a)s^6t$. At corner onset the fixed-$h$ imbalance derivative of length is $(B_R/a)s^6+o(s^6)$ and its second derivative is $-(H/a)s+o(s)$, giving
$$
\lambda_Z-\lambda_C=\frac{2B_R}{a}s^6t-\frac{H}{2a}s t^2+o(s^{11}).
$$
On the positive weak side the stationary release has $y_N-y_C=(B_R/H)s^5+o(s^5)$, by the same stationary comparison as at the endpoints. The release roll is positive for fixed $\eta<1$, and the onset roll is negative for $\eta>0$. Substituting the release displacement gives the total $s^{11}$ gap coefficient $3B_R^2/(2Ha)$. More generally at displacement $t=(B_R/H)s^5u$ with fixed $0<u<1$, the same length expansion gives $r\to(4u-u^2)/3$. Since the transverse projection vanishes at $y_Z$ and its derivative along the equality is $(y_0/(4z_0))s^2+o(s^2)$, the signed corner-roll equation gives $\theta_C/s^7\to(y_0^2/(16H))(u-\eta)$.

### Why the minimizing roll changes sign

Consider the two analytic axis objectives $N_+,N_-$ obtained by continuing the weak-corner/axis crossing on each minor half-ray. On the transverse equality both analytic axis values are $C$, since their signed crossing angles are $\theta_C$ and $-\theta_C$ and the doubled reading is even in the angle. The half-ray containing the actual corner roll attains this value. On either half-ray the full reading bounds the corresponding analytic axis value from below. When the signed crossing is outside the half-ray, the increasing corner is already above the axis value at angle zero.

At an equality mounting with fixed $0<u<1$, the fixed-$h$ imbalance derivatives of the axis objectives are $O(s^{11})$. This follows from the $O(s^7)$ crossing rolls and their $O(s^2)$ fixed-$h$ imbalance derivatives. At fixed length, the corner derivative is $uB_R s^6+o(s^6)<0$, and the two axis derivatives are $-2(1-u)B_Rs^6+o(s^6)>0$. At zero roll these formulas use $u\to\eta$. Any competing optimum is within $O(s^5)$ of the corner minimum, by its curvature and the $O(s^{11})$ excess of the equality mounting over that minimum. On this chart the corner and both axis objectives have strictly positive fixed-length curvature. Hence a smaller imbalance raises the corner bound, and a larger imbalance raises both axis bounds. The equality mounting therefore minimizes the full readout throughout the fixed interior of the scaled interval.

Along the equality the signed transverse projection has negative imbalance derivative to leading order, while length decreases as imbalance increases throughout this small interval. Hence the roll changes from negative to positive as length passes $\lambda_Z$.

The exact position remains interior even when $\eta$ approaches an endpoint with $s$. On the zero-roll locus between $y_T$ and $y_R$, the fixed-$h$ length derivative decreases strictly from zero. The corner derivative on the fixed-length surface increases strictly to zero at $y_R$. Thus the respective axis and corner slope signs at $y_Z$ remain strict for every interior clock. The lengths depend analytically on $s$ and $\eta$ in the scaled chart, and dividing their differences by $s^{11}$ gives analytic extensions by the expansions above. The ratio has exact endpoint values zero and one and the displayed limiting profile. Consequently there is an analytic $E$ near the closed parameter interval such that
$$
\frac{\lambda_Z-\lambda_C}{\lambda_N-\lambda_C}
 = \frac{4\eta-\eta^2}{3}+s\eta(1-\eta)E(s,\eta).
$$
The scaled roll profile is analytic on the interior length chart. Differentiating there gives the sensitivity at fixed clock,
$$
s^4\frac{\partial\theta_C}{\partial\lambda}
\longrightarrow \frac{a}{z_0^2\sqrt{4-3r}}.
$$

The replay solves the exact midpoint clock, locates the two thresholds and the zero-roll mounting, and checks the original gate traces on both sides at two spans.
