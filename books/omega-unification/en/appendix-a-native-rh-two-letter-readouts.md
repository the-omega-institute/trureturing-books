# Two-Letter Native Readouts and Axial Boundaries

## The signed residual boundary for a two-letter primitive match {#ou-rh-thin-native-primitive-two-letter-residual-boundary}

Use the [signed residual conventions](appendix-a-native-rh-primitive-shared-roll.md#ou-rh-thin-native-primitive-clock-time-response) with $s=x_0^2$. The two-letter boundary in normalized target-length residual is
$$
\lambda_2(\kappa)=-\mu k-\frac{\mu^2}{K_b}\kappa,\qquad
K_b=\sqrt{m^2+\mu^2},\quad m=\frac1{\sqrt2},\quad \mu=m-\frac12 .
$$
Its intercept and clock slope are $-0.61289899610391146\ldots$ and $-0.05821453455810326\ldots$. For fixed $\kappa$ and $\lambda>\lambda_2(\kappa)$, no two-letter path matches both residuals at sufficiently short positive spans. For fixed $\lambda<\lambda_2(\kappa)$, there are exact matches, and the optimal complete raw radius has order $x_0^4$.

### Cubic length bound and exact primitive realization

For a two-letter path with direct overlap $c=1-2s$, write the two positive overlaps as
$$
p=\sqrt c\,e^{\kappa s^2/2-sa},\qquad
q=\sqrt c\,e^{\kappa s^2/2+sa}.
$$
This imposes the signed logarithmic clock residual exactly. The leading matched length forces $a\to0$ by the strict concavity of the [two-letter length comparison](appendix-a-native-rh-clock-lifts.md#ou-rh-thin-native-primitive-spin-gap). At balance, adding the clock residual changes each arc's normalized squared chord by $-\kappa s/4$. Its effect on the cubic length of the two arcs is $-\mu^2\kappa/K_b$. The balanced pair otherwise matches the target outer-arc lengths through cubic order. The central target arc contributes $\mu k x_0^3$.

The physical height-axis tilt changes the two longitudinal gains with opposite signs, whose first-order length contributions cancel at balance. This cancellation is uniform as $a\to0$. The leading length divided by $x_0$ has expansion
$$
2\left[f\!\left(\frac{1+a}{2}\right)+f\!\left(\frac{1-a}{2}\right)\right]
=2K_b-Q a^2+O(a^4),\qquad
f(t)=\sqrt{\mu^2t+(m^2-\mu^2)t^2},\quad Q=\frac{\mu^4}{K_b^3}.
$$
The exact matched-length equation therefore forces $a=O(x_0)$ for bounded normalized residuals. With $a=\alpha x_0$, it gives $\lambda=\lambda_2(\kappa)-Q\alpha^2+o(1)$. This proves the exclusion above the boundary and gives a strict length bracket around the positive solution below it.

The two chords in that bracket are realizable by the same primitive letters as the balanced seed. Write the spatial seed as $x_0(X,Y,Z)$ with $Y^2+Z^2=1$, and apply the two primitive rotations taking the seed to $(Y,Z,X)$ and then $(X,-Y,-Z)$. For the normalized squared chords $t=(1-p)/(2s)$, $d=(1-q)/(2s)$, the equations are
$$
X^2-XY=t+d-1,\qquad Z(X+Y)=d-t.
$$
With $Y=\sqrt{1-Z^2}$, these have an invertible Jacobian at $X=Z=0$. The common scalar coordinate makes the vertices unit and fixes the direct overlap. The endpoint-preserving oriented mounting can align the triangle transverse Spin with the target radial plane. Continuity across the strict bracket then gives exact length, as well as exact clock, at every sufficiently short positive span.

### Radius on either side of the boundary

Below the boundary put $\alpha^2=(\lambda_2(\kappa)-\lambda)/Q$. The normalized native transverse Spin radius is $1/2+(1/2-\kappa/4-\alpha^2/4)s+o(s)$; this follows by substituting the two overlaps in the exact three-overlap Gram formula. The target transverse radius is $1/2+s/2+o(s)$ in the same units, and its axial Spin is $(k/4+o(1))s^2$. For the shared detector roll set $g=|\kappa+\alpha^2|/4$ and $z=k/4$. The doubled axes and signed corners give the limiting coefficient
$$
\lim_{x_0\to0}\frac{E_{\rm p}(x_0)}{x_0^4}
=
\begin{cases}
2z,&g\le z,\\
z+\sqrt{2g^2-z^2},&g\ge z .
\end{cases}
$$
Alignment of the two transverse directions attains it. The even differences have higher order since the two weighted Spin vectors first differ at order $x_0^4$. The previous leading Spin obstruction to three or more letters still applies: the $O(x_0^4)$ logarithmic clock defect leaves the limiting clock equations and the vanishing-cost reduction unchanged. Thus no longer primitive word competes at order $x_0^4$.

Above the boundary the two-letter exclusion joins the unchanged [leading four-letter enclosure](appendix-a-native-rh-clock-lifts.md#ou-rh-thin-native-primitive-seven-leg-global). The leading clock and length constraints for the retained longer words are the same at these residual scales, and the four-letter exact residual lifts persist by their simple clock and length equations. The resulting first coefficient is $0.635578860959065\ldots$ in units of $x_0^2$. The replay verifies the balanced boundary offset and solves exact primitive seeds and length equations on the feasible side, with examples on both sides of $g=z$.

## Finite-span two-letter feasibility and shared-readout transitions {#ou-rh-thin-native-primitive-two-letter-finite-boundary}

In the symmetric target model, put $s=x_0^2$ and retain the exact signed logarithmic clock residual $\kappa s^2$. Write the normalized length residual as
$$
\lambda(s)=\lambda_2(\kappa)+\ell s ,
$$
where $\lambda_2$ is the [limiting two-letter threshold](#ou-rh-thin-native-primitive-two-letter-residual-boundary). Use a physical height tilt $\sigma s$ and one shared detector roll. For the representative clock residual $\kappa=0.04$ and the limiting shared-roll tilt $\sigma=\sigma_0$, the two-letter feasibility threshold is
$$
\lambda_{\max}(s)=\lambda_2(\kappa)+180.20256106249\ldots\,s+O(s^2).
$$
Two-letter paths first cease to beat the competing four-letter raw radius at layer coefficient $\ell=118.30270725154\ldots$. Exact two-letter length remains feasible for strict layer coefficients between these values. The leading raw optimum there belongs to the four-letter class.

### Exact mountings in the boundary layer

Let $a=sy$ be the logarithmic leg imbalance and $u\in[-1,1]$ the component of the unit midpoint projection toward the transverse height-tilt direction. The two overlaps are
$$
p=\sqrt{1-2s}\,\exp((\kappa/2-y)s^2),\qquad
q=\sqrt{1-2s}\,\exp((\kappa/2+y)s^2).
$$
Write $t=(1-p)/(2s)$, $d=(1-q)/(2s)$, and set $\chi=\sqrt{1-\sigma^2s^2}$. The midpoint's untilted normalized height is $H=(1+t-d-2st)/\sqrt{1-s}$, and its normalized transverse projection has radius $P=\sqrt{4t-4st^2-H^2}$. The normalized height data on the two arcs are $0,\chi H+\sigma sPu,2\chi\sqrt{1-s}$. The previously constructed primitive seed realizes the two chord values. An oriented endpoint-preserving physical mounting realizes every $u$ on the transverse circle.

The leading body length as a function of $a$ has a strict nondegenerate maximum at balance. For every fixed $u$, the normalized length is analytic in $s,a,u$ near balance, and the maximizing imbalance is $a=sy_*(u)+O(s^2)$ by the implicit function theorem, uniformly on the compact mounting interval. To evaluate the layer coefficient, insert the chord expansions
$$
t=\frac12+\left(\frac{1-\kappa}{4}+\frac y2\right)s+
\left(\frac{1+\kappa}{4}-\frac y2\right)s^2+O(s^3),
\qquad d=t\big|_{y\mapsto-y}.
$$
Use the normalized arc integrals and subtract the target length. The first-order height and chord terms are affine in $y,u$, and their second-order terms have total degree at most two, so the $s^2$ coefficient is a quadratic $P_2(y,u)$. Its coefficient of $y^2$ is $-\mu^4/K_b^3<0$. If $P_2=A+B y+C u+D y^2+E u^2+Fyu$, then
$$
y_*(u)=-\frac{B+Fu}{2D},\qquad
w(u)=\max_y P_2(y,u)
= A+Cu+Eu^2-\frac{(B+Fu)^2}{4D}.
$$
In this quadratic the coefficients of $y$, $\sigma u$, $y^2$, $\sigma^2u^2$, and $\sigma yu$ are independent of $\kappa,\sigma$. Indeed the first chord corrections have the same clock-dependent part and opposite $y/2$ parts. The normalized height gains have the same first correction $-1/2$ and opposite corrections $y+\sigma u$. The leading arc Hessians agree, so the mixed terms between common and opposite corrections cancel in their sum. The linear terms from the first metric correction depend only on the common leading geometry. The second-order chord and gain corrections enter the leading length through their sums, which are independent of $y,u$. Thus the maximized expression has the form $w(0)+b\sigma u+c\sigma^2u^2$, with $b=-4.03748878245818\ldots$ and $c=0.62038380998774\ldots$ independent of the clock residual.

At the stated residual and tilt the outward enclosure gives
$$
w(u)=-21.09707942296\ldots-60.76721949465\ldots\,u
+140.53242099079\ldots\,u^2.
$$
The positive quadratic coefficient forces the maximum over the closed mounting interval to an endpoint for sufficiently short spans. The negative linear coefficient selects $u=-1$. Its value is the feasibility coefficient above.

### The readout transition within the feasible interval

For fixed $\ell<w(0)$, a radially aligned mounting has exact length solutions by the strict quadratic bracket in $y$. For $w(0)<\ell<w(-1)$, let $v_\ell>0$ solve $w(-v_\ell)=\ell$. Necessary length feasibility requires limiting $|u|\ge v_\ell$. Mountings with $u$ slightly more negative admit exact length solutions by the same strict bracket, attaining this lower bound on $|u|$ in the limit.

The target and two-letter weighted transverse Spin each have magnitude $(1/2+o(1))s$. With transverse projection component $u$ and with the radial projection chosen toward the target, the angle has cosine $\sqrt{1-u^2}$. The shared-roll optimum of the doubled axes and corners consequently has leading coefficient
$$
\frac{E_{\rm two}}s\longrightarrow \sqrt{1-\sqrt{1-v_\ell^2}} .
$$
The competing four-letter coefficient is $e_4=\sqrt2(1/2-\sqrt{t_*(1-4t_*)})$. Its first crossing with the two-letter value has
$$
v_*=\sqrt{1-(1-e_4^2)^2}=0.80295510505\ldots,\qquad
\ell_{\rm raw}=w(-v_*).
$$
The longer-word leading exclusions are unchanged in this layer, so the optimized full radius takes the smaller of the two coefficients where both classes are feasible. At the limiting length residual itself, $\ell=0$, the two-letter mounting has magnitude $v_0=0.22749283027023\ldots$ solving $w(-v_0)=0$ and a raw coefficient $0.16192666402918\ldots$ in units of $x_0^2$.

The replay uses outward jets for the quadratic, evaluates three exact length mountings at two spans, and solves the exact target-length condition both at $\ell=0$ and at $\ell_{\rm raw}$. It verifies the primitive seed, clock residual, and full raw trace radius using the same shared detector roll.

## Next correction to the feasibility and readout boundaries in the two-letter layer {#ou-rh-thin-native-primitive-two-letter-layer-correction}

Keep $\kappa=0.04$, the fixed limiting tilt $\sigma=\sigma_0$ and the common detector roll of the [finite two-letter layer](#ou-rh-thin-native-primitive-two-letter-finite-boundary). Set $s=x_0^2$. In the normalized signed length residual $\lambda$, the feasibility and readout boundary expansions are
$$
\begin{aligned}
\lambda_{\rm geom}&=\lambda_2+180.20256106249\ldots\,s+\gamma_{\rm geom}s^2+O(s^3),\\
\lambda_{\rm raw}&=\lambda_2+118.30270725154\ldots\,s+\gamma_{\rm raw}s^2+O(s^3).
\end{aligned}
$$
The replay encloses $\gamma_{\rm raw}$ in $(-3874.02815261410,-3874.02815261406)$ and $\gamma_{\rm geom}$ in $(-5291.78464125664,-5291.78464125660)$.

### Third normalized length coefficient

For scaled imbalance $a=sy$ and transverse height component $u$, let $P_3(y,u)$ be the coefficient of $s^3$ in the two-letter length minus target length, both divided by $x_0$. This is the next coefficient after the layer polynomial $P_2(y,u)$. For a short or long chord put $b=\kappa/2\mp y$. From the exact overlap $\sqrt{1-2s}\,e^{bs^2}$ the normalized squared chord expands as
$$
w=\frac12+\left(\frac14-\frac b2\right)s+
\left(\frac14+\frac b2\right)s^2+
\left(\frac5{16}+\frac b4-\frac{b^2}4\right)s^3+O(s^4).
$$
The normalized heights use the same exact projections as the layer calculation. The outer target chords have cubic coefficient $5/16+k^2/8$ from the clock relation, and the target interior scalar height uses the exact factor $\sqrt{(1-2s)/[(1-s)(1-k^2s^3/2)]}$. The central target arc length divided by $x_0$ has cubic term
$$
k\left(\frac1{16}+\frac{(m^2-\mu^2)\sigma_0^2}{2\mu}\right)s^3 .
$$
Its spatial height has square $s-s^2+O(s^3)$ and its height derivative along the short spherical arc is $-\sigma_0s+O(s^2)$, giving the angular and meridional contributions in this term. The [seven-node arc integration](appendix-a-native-rh-primitive-shared-roll.md#ou-rh-thin-native-primitive-common-roll-full-switch) then determines $P_3$.

At a fixed mounting $u$, the maximizing imbalance has $y=y_*(u)+O(s)$. Its first correction does not change $P_3$ because the derivative of $P_2$ in $y$ vanishes at $y_*(u)$. The geometry endpoint remains $u=-1$ by the strict endpoint preference of the layer. Thus $\gamma_{\rm geom}=P_3(y_*(-1),-1)$.

### Matching the next raw radius

For a mounting of magnitude $v=|u|$ directed toward the target radial half-plane, put $e(v)=\sqrt{1-\sqrt{1-v^2}}$. The target and two-letter native weighted transverse radii divided by $s$ have expansions $1/2+s/2+O(s^2)$ and $1/2+(1/2-\kappa/4)s+O(s^2)$, respectively. At fixed $v$ their separation therefore has the leading correction multiplier $1-\kappa/4$. The raw coefficient one order above $e(v)$ is
$$
R_2(v)=e(v)(1-\kappa/4)+k/4 .
$$
For this coefficient the balancing rows are the doubled axes and the matching signed corner. As the two weighted transverse radii agree to leading order, the two vectors' longitudinal projections on their difference direction have opposite leading signs and equal magnitudes. At the leading diagonal, a non-real matching corner has vector factors proportional to this direction in the transverse plane, so its squared-projection difference has no term of order $s^2$. The real corners have even offset $O(s^3)$. Corners with the other axial sign and the zero-axial rows with matching leading transverse sum have strict margin, since their even offsets are at most $(1/2+o(1))s^2$ and $k/4>1/2$. The doubled axes have zero even part. Hence balancing yields the stated quartic coefficient after the exact physical mounting.

The four-letter quartic value $R_4$ is the planar terminal coefficient at zero residual plus the [radius response](appendix-a-native-rh-primitive-shared-roll.md#ou-rh-thin-native-primitive-clock-time-response) evaluated at $(\kappa,\lambda_2(\kappa))$. This uses the four-letter charts and their common limiting length derivative. Replacing $\lambda_2$ by $\lambda_2+\ell s$ affects only higher terms in their raw radii. Near the crossing, the shortest feasible mounting of the two-letter route attains its next raw coefficient, because $e'(v_*)>0$ and the first correction $R_2(v)$ is independent of $y$. Equivalently, the exact length equation solves $v$ locally, with a nondegenerate minimum in $y$ at the maximizing length imbalance. Thus the crossover mounting magnitude is
$$
v=v_*+s v_1+O(s^2),\qquad
v_1=\frac{R_4-R_2(v_*)}{e'(v_*)}.
$$
With $w(u)$ the maximal length polynomial, the required residual coefficient is
$$
\gamma_{\rm raw}=P_3(y_*(-v_*),-v_*)-w'(-v_*)v_1.
$$
The replay evaluates exact two-letter lengths at the geometry endpoint and the corrected crossover mounting. It matches the latter length with a four-letter primitive at the same signed clock and checks both raw radii at two positive spans.

## Exact zero prefixes at finite two-letter phase {#ou-rh-thin-native-primitive-two-letter-layer-prefix}

Keep $s=x_0^2$, $\kappa=0.04$, $\sigma=\sigma_0$, and $\lambda=\lambda_2+\ell s$ from the [two-letter layer](#ou-rh-thin-native-primitive-two-letter-finite-boundary). Fix $w(0)<\ell<\ell_{\rm raw}$. For sufficiently small positive $s$, the first complete-strength positive-zero prefix is **446** for paired traces and **730** for forward traces in either ambient orientation. The minimum sizes of fixed address sets are respectively **six** and **ten**. These sizes are attained by
$$
\{13,22,48,82,88,446\},\qquad
\{13,22,48,56,82,88,286,287,446,730\}.
$$
Here the full comparison is against the gate table from all pairs of the 23 distinct two-trigram quaternion factors. The ordering of addresses comes from the positive zeros, assuming RH as in the preceding sections.

### Exact corner types

Use detector coordinates $x,y,z$, with $z$ axial. Write $\rho$ for a corner's odd row. If the integer factor numerators at denominator four are $(a,L)$ and $(b,R)$, every non-real corner satisfies $L=-b\rho$, $R=-a\rho$ and $|ab|=4$. For Spin scalar $w_i$ and vector $v_i$, put $P_i=\rho\cdot v_i$ and $\tau=w_n^2-w_c^2$, where $c,n$ denote target and native. Expanding the two products gives the exact even half-difference
$$
\frac{ab}{8}(P_c^2-P_n^2-\tau).
$$
An odd row and its negative select the same detector quadrant. In that quadrant the first two entries of $(\rho_x\rho_y,\rho_x\rho_z,\rho_x ab/4)$ determine the direction of the row up to its overall sign, and the last entry determines the reinforcing sign in the forward readout. Thus equal signatures give equal active-corner readings at finite span. Pairing both traversals drops the last sign because it takes the absolute even part. The first occurrences are

| First two signs | Last sign $-1$ | Last sign $+1$ |
| --- | ---: | ---: |
| $(-1,-1)$ | 82 | 286 |
| $(-1,+1)$ | 730 | 446 |
| $(+1,-1)$ | 88 | 287 |
| $(+1,+1)$ | 56 | 48 |

The doubled transverse axes first occur at 22 and 13. The replay checks all gate factors and encloses the prime-phase cosine signs at every zero through the last first occurrence.

### Balancing at a common roll

Let $h$ be the transverse difference magnitude for the weighted Spin vectors $w_i v_i$, and $z$ their absolute axial gap. For a two-letter mounting near the limiting optimum, $h/s\to h_0=\sin(|\phi|/2)>0$ and $z/s^2\to z_0=k/4$, where $\phi$ is the limiting physical phase. In coordinates parallel and perpendicular to the transverse difference, the common perpendicular component is $p=s p_0+o(s)$ with $|p_0|=\cos(\phi/2)/2$. The scalar gap is $\tau=\tau_3s^3+O(s^4)$ with $\tau_3=\kappa/4$. The two-letter layer gives $h_0<0.45$ throughout the stated interval.

Away from the transverse diagonals the larger doubled coordinate has a strict leading excess. Near a diagonal let $\theta\in[0,\pi/4]$ measure the angle from the larger coordinate and put $X=h(\cos\theta-\sin\theta)/s^2$. With either choice of the larger coordinate, the odd corner baseline is $h(\cos\theta+\sin\theta)+z$. In the signed even term, the difference of the squares of the parallel components contributes $2\tau$ before the subtraction of $\tau$. The axial cross term contributes $\sqrt2 z_0 h_0s^3$ and the perpendicular cross term contributes $\pm2\sqrt2 |p_0|X s^3$. These follow by using the projections $(\cos\theta+\sin\theta)L_i\pm(\cos\theta-\sin\theta)p+Z_i$ for the weighted Spin, with $L_c-L_n=h$, $Z_n=0$, and $Z_c=z$ after orienting the row. Dividing by $w_i=1+O(s^2)$ changes the squared difference only at order $s^4$. At bounded $X$ the resulting even coefficient, up to the sign from the gate, is $B\pm D X$, where
$$
B=\tau_3/2+z_0 h_0/\sqrt2,\qquad D=\sqrt2|p_0|.
$$
Real corners have even magnitude $\tau$. Other rows have strict slack near the balance. Rows with both transverse coefficients matching but no axial contribution have leading even magnitude at most $s^2/2$: the two leading transverse vectors have equal length $s/2$, and the eigenvalue range of the symmetric form $(lr^T+rl^T)/2$ for the transverse factor vectors $l,r$ is at most $\|l\|\|r\|\le1$. The matching axial corner adds $z_0s^2$ with $z_0>1/2$. The opposite axial sign loses $2z$ in the odd term. All remaining unmatched rows have a strict transverse deficit or are the smaller doubled axis.

The balances of the larger doubled axis with the corner envelope have $X\to z_0$. The minus choice has $B-Dz_0<-\tau_3$ and smaller absolute even coefficient than the plus choice, since $B>0$. To check minimization over the whole diagonal side of the balance, subtract $\sqrt2 h+z$ and divide by $s^3$. The available corners give the limiting lower functions
$$
-\frac{X^2}{2\sqrt2 h_0}+|B\pm D X|,\qquad 0\le X\le z_0.
$$
These are concave on each interval of constant sign. At the minus kink $X_*=B/D$ the minus value is strictly above its value at $z_0$, because
$$
\frac{z_0+X_*}{2\sqrt2 h_0}>D.
$$
Indeed $X_*\ge z_0 h_0/(2|p_0|)$ and $z_0>2h_0(1-h_0^2)$, which imply the inequality after substituting $2|p_0|=\sqrt{1-h_0^2}$. The value at $0$ is higher still. The plus branch has its minimum at an endpoint and both endpoint values exceed the minus balance. On the other side of the balance the larger doubled coordinate increases. Locally the corner envelope decreases with increasing $X$ at the winning balance because $z_0/(\sqrt2 h_0)>D$. The inequalities are strict, and the active row functions are analytic near the winning balance. The local crossing therefore gives the exact minimum for sufficiently small spans. The full table and each stated set have the same active functions there, and the same lower comparison over all rolls.

### Longer words with the selected addresses

Both sets contain the doubled transverse axes and all four leading corner directions. For a candidate with absolute axial gap $z$ and transverse radial gap $g$ in the units of the [leading word search](appendix-a-native-rh-clock-lifts.md#ou-rh-thin-native-primitive-seven-leg-global), a leading bound $e$ on either selected panel requires
$$
z+g\le e,\qquad g^2\le (e/2)^2+(e/2-z)^2.
$$
Indeed if $U,V$ are the transverse coordinate magnitudes, then $U,V\le e/2$, $U+V\le e-z$, and $g^2\le U^2+V^2$. For $z\le e/2$ the greatest allowed squared sum is $(e/2)^2+(e/2-z)^2$. For $z\ge e/2$ it is at most $(e-z)^2$, which satisfies the same bound. The transverse axes still give the vanishing-cost bound $1/\sqrt2$ and the lower area bound used in the [seven-leg reduction](appendix-a-native-rh-clock-lifts.md#ou-rh-thin-native-primitive-seven-leg-bound). The replay reapplies the exact clock-conic subdivision with the two displayed inequalities, without using the doubled axial row. At $e=0.635578861$ it leaves only the three four-letter classes from the [full leading search](appendix-a-native-rh-clock-lifts.md#ou-rh-thin-native-primitive-seven-leg-minimum). In those classes the normalized length root gives the same transverse radial gap and zero leading axial coordinate, so the doubled transverse axes give the same leading minimum.

At the fixed $\ell$ the two-letter leading coefficient is strictly smaller. Both address sets force optimizing two-letter mountings to the minimum phase magnitude. The fixed-mounting equality holds uniformly in a neighborhood of that magnitude, so it also holds after optimizing the exact length-matched paths.

### Necessity of every type

If a doubled transverse axis is absent, use it as the larger coordinate at a winning balance and roll slightly toward it. The active corner decreases and the smaller doubled axis has strict slack. If a paired corner type is absent, use its quadrant. If one forward sign is absent in a quadrant, use the axis choice for which the other sign has negative signed even contribution at the full radius. The retained corner bounds there are strictly below the full value because $|B-Dz_0|>\tau_3$. Moving slightly toward the diagonal then reduces the larger doubled reading as well. All these changes use a common detector roll and preserve the physical mounting, length and clock. Hence each missing type causes a strict loss even if all other gate types are present. The first-occurrence table and the two doubled axes give the stated minimum sizes and prefix endpoints.

The finite-span replay takes $\ell=0$, solves the matched length at $x_0=2^{-8}$, and compares the full table, the selected sets and the first complete prefixes. It checks strict loss for the previous prefixes and for deleting each entire required type from the full table, in all three readout conventions.

## Axial readout at the two-letter alignment boundary {#ou-rh-thin-native-primitive-two-letter-alignment-prefix}

Use the same clock $\kappa=0.04$, tilt $\sigma_0$ and common detector roll as in the [two-letter layer](#ou-rh-thin-native-primitive-two-letter-finite-boundary). Resolve the alignment boundary one order further by setting
$$
\lambda=\lambda_2+w(0)s+\eta s^2,\qquad s=x_0^2.
$$
Write $y_0=y_*(0)$, $\eta_0=P_3(y_0,0)=-871.327893386980798\ldots$ using the [third normalized length coefficient](#ou-rh-thin-native-primitive-two-letter-layer-correction), and $z_0=k/4$. The axial readout plateau ends at the coefficient
$$
\eta_{\rm ax}=\eta_0+2|w'(0)|\sqrt{z_0^2-(\kappa/4)^2}
=-781.420732304444014\ldots .
$$
For each fixed $\eta<\eta_{\rm ax}$ and sufficiently short positive spans, the exact optimized raw readout is twice the target weighted axial Spin, in both the paired and the two forward conventions. The first complete-strength positive-zero prefix is **142**. The same exact prefix holds at fixed $\ell<w(0)$ in the outer layer $\lambda=\lambda_2+\ell s$.

### Length matching near alignment

A candidate with readout of order $s^2$ has physical phase of order $s$, because each weighted transverse radius is of order $s$ and the two doubled transverse axes bound their difference. Write its mounting as $u=sU$. The exact length equation gives $y=y_0+\sqrt{s}\,Y$ with $Y$ bounded, since the quadratic coefficient $D$ of $P_2$ in $y$ is strictly negative. At order $s^3$ in the normalized length difference, the equation becomes
$$
\eta=\eta_0+w'(0)U+D Y^2+o(1).
$$
The $y$ derivative of $P_2$ vanishes at $(y_0,0)$, and its mixed term with $u$ is of higher order. Hence the least possible limiting $|U|$ is
$$
U_\eta=\frac{\max(0,\eta-\eta_0)}{|w'(0)|}.
$$
For $\eta<\eta_0$, take $u=0$ and solve the exact length using either simple root in $Y$ of the limiting quadratic. For $\eta\ge\eta_0$, take $y=y_0$ and solve for $U$ using the nonzero derivative $w'(0)$. These solutions lift by the implicit function theorem after the indicated scaling. At fixed outer $\ell<w(0)$ the aligned witness instead follows directly from the strict two-root bracket for $P_2(y,0)=\ell$.

### Readout and the first complete prefix

The two weighted transverse radii differ by $(\kappa/4)s^2+O(s^3)$. Together with the mounting angle $sU+o(s)$, this gives the minimum transverse difference coefficient
$$
G_\eta=\sqrt{(\kappa/4)^2+U_\eta^2/4}.
$$
The axial coefficient is $z_0$ throughout the two-letter class, because its triangle has zero axial Spin. The raw even differences are $o(s^2)$ at these mountings. The doubled coordinate rows and four corner directions give the limiting optimized raw coefficient
$$
\lim_{s\to0}\frac{E}{s^2}=
\begin{cases}
2z_0,&G_\eta\le z_0,\\
z_0+\sqrt{2G_\eta^2-z_0^2},&G_\eta>z_0.
\end{cases}
$$
In the first regime take the transverse difference on a coordinate axis. In the second, balancing the larger doubled transverse coordinate against the matching corner gives the minimum. The first 142 addresses include all doubled axes and all leading corner directions, so the [leading word exclusions](appendix-a-native-rh-clock-lifts.md#ou-rh-thin-native-primitive-seven-leg-global) apply. The longer words have readout of order at least $s$ and cannot attain the displayed coefficient.

Under the strict inequality $\eta<\eta_{\rm ax}$, the exact two-letter witness has transverse difference $h$ strictly below its axial difference $z$ by a gap of order $s^2$. This also holds at fixed $\ell<w(0)$ by using the aligned witness. Put the transverse difference on one coordinate axis. Each row other than a doubled axial row then has odd magnitude at most $\max(2h,h+z)$ and even part $O(s^3)$, hence its full raw reading is strictly less than $2z$. The doubled axial row has zero even part and is independent of the common roll. Its reading $2z$ is identical for every two-letter path, and it first occurs at address 142. Therefore the full table and prefix 142 attain exactly $2z$, while the same mounted witness and roll give a strict deficit at every earlier prefix.

The replay encloses the two boundary coefficients, solves the length at two positive spans on both sides of $\eta_{\rm ax}$, and checks the exact axial reading and prior-prefix deficit on the plateau in all three conventions. It also compares the raw readout to the corner balance above the plateau.

## Exact zero prefixes strictly above the axial plateau {#ou-rh-thin-native-primitive-two-letter-post-axial-prefix}

Keep the signed clock $\kappa=0.04$, tilt $\sigma_0$ and common detector roll. In the [alignment layer](#ou-rh-thin-native-primitive-two-letter-alignment-prefix), fix any $\eta>\eta_{\rm ax}$ in $\lambda=\lambda_2+w(0)s+\eta s^2$, where $s=x_0^2$. For sufficiently small positive spans, the first complete-strength positive-zero prefix is **446** for paired raw readout and **730** for forward raw readout in either ambient orientation. The minimum fixed sets are again six and ten addresses, attained by
$$
\{13,22,48,82,88,446\},\qquad
\{13,22,48,56,82,88,286,287,446,730\}.
$$
The thresholds use the same [eight exact non-real corner signatures](#ou-rh-thin-native-primitive-two-letter-layer-prefix). Here the physical phase is of order $s$ and the optimal roll is in the interior of an octant at leading order.

### Corner coefficients at the interior balance

Set $d=\kappa/4$ and $z_0=k/4$. On a near-optimal exact two-letter mounting let $G$ denote the limiting transverse gap divided by $s^2$, with $G>z_0$. The transverse radii differ by $ds^2+O(s^3)$. Write $J=\sqrt{G^2-d^2}$, so the orthogonal component of the transverse difference has limiting magnitude $J$ in the common leading radial frame. In coordinates along and perpendicular to the transverse difference, the leading common weighted projections divided by $s$ are $d/(2G)$ and $\pm J/(2G)$. The parallel projection follows from the difference-of-squares identity for the two transverse radii. The perpendicular projection follows from their common limiting radius $1/2$. The Spin scalar-square gap is $ds^3+O(s^4)$.

At the leading balance of the larger doubled transverse coordinate and the matching signed corner, write
$$
a=\cos\theta-\sin\theta=z_0/G,\qquad
c=\cos\theta+\sin\theta=\sqrt{2-a^2},\qquad 0<\theta<\pi/4.
$$
Orient the corner so that its odd contribution is positive, and denote the unweighted projections of the target and native Spin on its row by $P_c,P_n$. Then $(P_c-P_n)/s^2\to cG+z_0$ and $(P_c+P_n)/s\to(cd\pm aJ)/G$. The two signs correspond to the two choices of the larger transverse coordinate in any quadrant. Dividing by the Spin scalars, which are $1+O(s^2)$, has no effect on either limit. The [non-real factor identity](#ou-rh-thin-native-primitive-two-letter-layer-prefix) now gives the two signed even coefficients, up to the sign of the gate,
$$
C_\pm=\frac{(cd\pm aJ)(c+a)-d}{2}.
$$
Real-factor corners have even magnitude $ds^3+o(s^3)$. For all $G>z_0$,
$$
aJ\ge\sqrt{z_0^2-d^2}>(1+\sqrt2)d,
\qquad C_-<-d,\qquad C_+>|C_-|.
$$
For the last inequality, $C_++C_-=d[c(c+a)-1]>0$.

### Optimizing the exact roll and paths

The leading readout on an octant is the maximum of the larger doubled transverse coordinate $2G\cos\theta$ and the matching corner $G(\cos\theta+\sin\theta)+z_0$. The doubled axial row and the other rows have strict slack at the interior leading intersection. The larger axis is strictly decreasing there and the corner is strictly increasing. Thus for a sufficiently short span the exact minimum on that octant lies at their unique nearby crossing. The excess of the exact radius due to a change in the even corner coefficient is increasing in that coefficient, since increasing the corner moves the crossing toward the larger axis. These derivative comparisons apply uniformly near a fixed $G>z_0$.

Both signed non-real corners in each quadrant give the envelope coefficient $|C_\pm|$ in the full forward table. For the paired table, one of the two signs already gives that envelope, because pairing takes the absolute even term. The smaller coefficient is $|C_-|$. In each quadrant its active corner reads the same exact function as the address of the same type in the stated set. Thus the selected set and the complete table give the same optimized value at each near-optimal exact mounting. The two doubled transverse axes and the four corner directions retain the [reduced leading word exclusions](#ou-rh-thin-native-primitive-two-letter-layer-prefix) and the leading two-letter roll bound. The selected-set and full-table minimizing paths consequently approach the same strict value $G=G_\eta>z_0$ in the alignment layer. The fixed-mounting equality transfers to the infima over the exact paths.

If a doubled transverse axis is missing, choose a winning crossing with that axis larger, and move the roll toward it. The still-present active corner decreases. If a paired corner type is missing, use its quadrant and the winning value. If a forward sign is missing, choose the larger axis in that quadrant so that the remaining sign has negative even contribution. Either way the remaining corners are below the full optimum at the angle where the doubled coordinate equals the full optimum. This uses $|C_-|>d$ and the strictly negative contribution of the remaining sign in the forward case. A small move toward the diagonal then decreases the doubled-axis reading. Thus deleting any required type gives a strict loss, even with every other gate type present. The first addresses of the required types give the stated sizes and prefixes.

The replay solves the exact length for $\eta=\eta_{\rm ax}+10$ at $x_0=2^{-9}$. In all three conventions it compares the selected and complete balances and checks strict loss after deletion of each required type. In particular the previous prefix misses the type whose first address ends the complete prefix.

## Detachment from the axial plateau at the next scale {#ou-rh-thin-native-primitive-two-letter-axial-detachment}

Keep $s=x_0^2$, $\kappa=0.04$, $\sigma_0$, and the common detector roll of the [two-letter alignment layer](#ou-rh-thin-native-primitive-two-letter-alignment-prefix). Put $d=\kappa/4$, $z_0=k/4$, $J=\sqrt{z_0^2-d^2}$ and $b=|w'(0)|$. At each small positive $s$ define $\lambda_{h=z}(s)$ as the maximum signed normalized length residual for a two-letter path with transverse gap $h$ at most its axial gap $z$, at the prescribed endpoints and exact clock. This is the local endpoint of the inversion-odd axial plateau. The raw plateau ends earlier, by
$$
\lambda_{\rm raw,ax}(s)-\lambda_{h=z}(s)
=-2b z_0 s^3+o(s^3),\qquad 2b z_0=89.91537\ldots .
$$
More precisely, put $\lambda=\lambda_{h=z}(s)+\nu s^3$ at fixed $\nu$. For $\nu<-2b z_0$, the first exact full-strength prefix is **142** in all three raw conventions. If $-2b z_0<\nu<2b z_0$, the first exact prefixes are **446** for paired traces and **730** for either forward orientation.

### Moving from the length residual to the transverse gap

Near $h=z$, use the preferred physical mounting $u=-sU$ and the normalized imbalance $y$ of the alignment layer. The limiting $U$ at equality is $2J>0$. With $y$ near $y_0$, the derivative of $h/s^2$ with respect to $U$ tends to $J/(2z_0)$, by differentiating $\sqrt{d^2+U^2/4}$. The derivative of $\lambda$ with respect to $U$, divided by $s^2$, tends to $b$, by the slope $w'(0)$ of the length polynomial. The opposite mounting has strictly smaller length at the same $h$ near equality. For prescribed $h$ in this neighborhood solve for $U$ using its nonzero derivative, then maximize length in $y$. The maximizer is interior near $y_0$ and has negative second derivative after dividing the length correction by $s$, from the strict quadratic coefficient of $P_2$. Thus the maximized length has derivative with respect to $h$ tending to $2b z_0/J$. Its local inverse gives the least feasible gap, with
$$
\frac{h_{\min}-z}{s^3}\longrightarrow M=\frac{J}{2b z_0}\nu.
$$
The doubled transverse axes and four corner directions retain the [leading exclusions](#ou-rh-thin-native-primitive-two-letter-layer-prefix) of competing longer words at this readout scale. The optimized values can therefore be compared within the exact two-letter paths.

### The two corner slopes near a transverse axis

For a fixed exact mounting with $(h-z)/s^3\to M'$, the leading readout at scale $s^2$ is smallest on a transverse coordinate axis. The two corner directions that share its major transverse sign and axial sign force a near-optimal roll to have minor coordinate of order $s^3$. Measure this signed minor coordinate by $t s^3$. Then the doubled axial and larger doubled transverse rows have readouts $2z$ and $2z+2M's^3+o(s^3)$. Relative to $2z$, each leading opposing corner has odd coefficient $M'\pm t$ in units of $s^3$.

At the axis, the difference has equal leading major transverse and axial magnitudes $z_0$ in units of $s^2$. The common leading Spin has transverse projections $d/(2z_0)$ and $\pm J/(2z_0)$ in units of $s$. The [interior corner formula](#ou-rh-thin-native-primitive-two-letter-post-axial-prefix) at $a=c=1$ gives the non-real signed magnitudes $J-d/2$ and $J+d/2$ on the two opposite slopes. Real-factor corners have even magnitude $d$. The same gate table gives a magnitude $d/2$ for the matching mixed rows of slope zero. In detail, at first order in the two projections the even coefficient for factor numerators $(a,L),(b,R)$ is
$$
\frac{-ab d+(L\cdot V)(R\cdot D)+(L\cdot D)(R\cdot V)}8,
$$
where $V$ is the common leading vector divided by $s$ and $D$ is the leading difference divided by $s^2$. Evaluating the three slope classes gives the stated bounds. Across the four axis rays, for each ambient and mounting orientation, the two reinforcing slopes in each ray exhaust the eight signed non-real corner types. With pairing they exhaust the four unsigned types.

Balancing the two opposite slopes gives their common correction $M'+J$. The mixed rows have slack since $J>d/2$. The leading correction to the optimized full raw readout is consequently $\max(0,2M',M'+J)$. It is nondecreasing in the feasible gap and strictly increasing through $-J<M'<J$, so the least feasible mounting gives $\max(0,2M,M+J)$. This proves the shift of the plateau relative to $h=z$.

### Exact prefixes on the two strict intervals

For $M<-J$, an exact mounting near the least feasible $h$ with the balanced minor coordinate puts every gate except the doubled axial row strictly below $2z$. This row is present first at 142 and gives $2z$ for every two-letter path at any common roll. Thus 142 is complete and every earlier prefix is strictly weaker on the same mounting and roll.

For $-J<M<J$, both doubled rows have strict slack at order $s^3$ at the corner intersection. The two reinforcing corner functions have opposite nonzero angular derivatives. Their nearby exact intersection gives the exact optimum in an axis chart. These comparisons hold uniformly near $M$, so optimizing the matched paths preserves the conclusion. Including all the non-real corner types and both doubled transverse axes retains the full optimum. If a required corner type is missing, choose the ray where it reinforces one slope and shift slightly to decrease the other active slope. All remaining rows have strict slack there. This reduces the value even in the full table with only the missing type removed. The [address table](#ou-rh-thin-native-primitive-two-letter-layer-prefix) therefore gives the same first occurrence thresholds 446 and 730 on the detached interval.

The replay evaluates the gate coefficients as exact rational pairs in $d,J$. It constructs clock-exact mountings just below and above $M'=-J$ at two spans by setting the transverse gap directly. It checks the length displacement from the $h=z$ mounting, the two-corner balance, exact prefix equality, and the previous-prefix deficit in all three conventions.

## Minimum address counts on the two sides of the corner balance {#ou-rh-thin-native-primitive-two-letter-detachment-address-count}

Use the [detachment layer](#ou-rh-thin-native-primitive-two-letter-axial-detachment) with $s=x_0^2$, $d=\kappa/4$, $z_0=k/4$, $J=\sqrt{z_0^2-d^2}$, and $b=|w'(0)|$. Set $\lambda=\lambda_{h=z}(s)+\nu s^3$ at fixed $\nu>-2bz_0$, where $\lambda_{h=z}(s)$ is the normalized length residual at the odd axial endpoint. Thus $(h_{\min}-z)/s^3\to M=J\nu/(2bz_0)$. The first complete-strength prefixes and minimum address counts for sufficiently small positive $s$ are

| Length coefficient | Paired prefix | Forward prefix, either orientation | Minimum paired addresses | Minimum forward addresses |
| --- | ---: | ---: | ---: | ---: |
| $-2bz_0<\nu<2bz_0$ | 446 | 730 | 4 | 8 |
| $\nu>2bz_0$ | 446 | 730 | 6 | 10 |

The four-address set is $\{48,82,88,446\}$ and the eight-address set is $\{48,56,82,88,286,287,446,730\}$. In the second interval add the doubled transverse addresses 13 and 22 to each set.

### The four or eight corners suffice in the first interval

The four projective corner rows give the $\ell^1$ norm of the weighted Spin difference: for coordinates $(X,Y,Z)$, the maximum over the four rows modulo overall sign is $|X|+|Y|+|Z|$. A paired readout includes each odd magnitude. In the eight-address forward set the two addresses for each projective row have the same oriented odd term $A$ and opposite even terms $B,-B$ by the [exact signature identity](#ou-rh-thin-native-primitive-two-letter-layer-prefix). Their maximum $\max(|A+B|,|A-B|)$ also bounds $|A|$. Consequently any path with a selected readout $O(s^2)$ has weighted Spin difference $O(s^2)$. The [uniform primitive near-identity estimate](appendix-a-native-rh-clock-lifts.md#ou-rh-thin-native-primitive-prime-panel) bounds each complete-table even term by $O(s^2)$, and each complete-table odd term is at most twice the corner odd norm. The full readout on the same path and roll is therefore $O(s^2)$. The existing [leading longer-word exclusion](#ou-rh-thin-native-primitive-two-letter-residual-boundary) applies, so the four or eight corners already force a two-letter path at this scale.

On each near-axis branch, the two reinforcing corner slopes among the selected addresses give the exact local optimum as in the [detachment calculation](#ou-rh-thin-native-primitive-two-letter-axial-detachment). For $-J<M<J$ all other rows have strict slack at their crossing. Thus the selected sets already give the full optimum over rolls, and both classes of minimizing paths have scaled gap tending to $M$. Removing a corner type allows a strict decrease in a branch where that type reinforces one slope. All four unsigned or all eight signed types occur among the reinforcing rows across the four axis rays. The sets therefore attain the minimum cardinalities even after allowing exact-path optimization.

### The second interval restores the doubled transverse rows

Fix an exact two-letter mounting with $(h-z)/s^3\to M'>J$. Use a near-axis branch and orient the signed minor coordinate $t s^3$ so that the weaker even correction $J-d/2$ belongs to the increasing slope. Relative to $2z$, the limiting scaled corner readouts are then $M'+t+J-d/2$ and $M'-t+J+d/2$. For both to stay within $2h+o(s^3)$, the limit of $t$ must belong to
$$
J+d/2-M'\ \le t\le\ M'-J+d/2.
$$
The upper endpoint $T=M'-J+d/2$ has strictly larger absolute value than the lower endpoint. The exact larger doubled reading is $2\sqrt{h^2-t^2s^6}$, or $2h-t^2s^4/z_0+o(s^4)$. Thus the roll minimum is near $t=T$ and its value is
$$
2h-\frac{(M'-J+d/2)^2}{z_0}s^4+o(s^4).
$$
At the upper endpoint the weaker corner is the only other active row. The larger doubled reading decreases there with increasing $t$, while that corner increases. Their unique nearby exact crossing gives the minimum on the branch. Angular positions away from the axes have a leading excess, positions with $t$ outside the limiting interval have a corner excess at order $s^3$, and the lower endpoint has a strictly smaller roll gain at order $s^4$. This comparison and the crossing persist uniformly near fixed $M'>J$. The complete table and the sets augmented by the two transverse axes have the same active functions on each branch. Both path optimizations approach the same scaled gap $M$ because the leading correction $2M$ is strictly increasing in $M$. Thus the fixed-mounting equalities give equality over exact paths.

If a doubled transverse row is absent, choose its axis ray and balance the two corners at $t=d/2$. Their correction is $M'+J<2M'$. If a type reinforcing the weaker slope is absent, using $t=T+\epsilon$ with small fixed $\epsilon>0$ decreases the doubled-axis reading by a strict additional amount of order $s^4$. If a type reinforcing the stronger slope is absent, use $t=-T-\epsilon$. The retained corner on that slope has even correction at most $d$, so its total correction is at most $2M'-J+3d/2+\epsilon<2M'$. The opposite slope also has strict slack at this roll. The doubled-axis reading again decreases by order $s^4$. Each reinforcing type occurs on one of these rays. The losses persist uniformly near $M$ and establish necessity of both transverse axes and each required corner type.

The replay uses exact-clock witnesses with $M'=0$ and $M'=J+0.1$ at $x_0=2^{-9}$. It compares the selected and full balances, checks loss when deleting each required type, and verifies the normalized doubled-axis roll gain in all three conventions.

## The triple balance of two corners and a doubled axis {#ou-rh-thin-native-primitive-two-letter-triple-balance}

Keep the [detachment layer](#ou-rh-thin-native-primitive-two-letter-axial-detachment), with $s=x_0^2$, $d=\kappa/4$, $z_0=k/4$, and $J=\sqrt{z_0^2-d^2}$. At the common roll write $h$ and $z$ for the transverse and axial gaps of the weighted Spin vectors, and $p$ for their common perpendicular projection in the transverse plane relative to the difference direction. For a family near the [second address-count transition](#ou-rh-thin-native-primitive-two-letter-detachment-address-count) define the observable
$$
K_s=\frac{h-z-|p|(h+z)}{s^4}.
$$
Assume $(h-z)/s^3\to J$ and $K_s\to K$ finite. The transition occurs at
$$
K_0=-\frac{5d^2}{8z_0}=-0.00008447834900329746\ldots .
$$
For strict $K<K_0$, the two corners control the exact roll minimum and four paired or eight forward addresses suffice. For strict $K>K_0$, one corner and the doubled transverse axis control it and the counts are six or ten. The first prefixes remain 446 and 730. For optimization over exact length-matched paths, use $K$ evaluated at a least-transverse-gap mounting.

### Exact corner mean

On a chosen axis ray, orient the minor coordinate toward the slope with the smaller even magnitude. Then $p<0$ in these coordinates. Write $L_c,L_n$ for the weighted Spin components along the transverse difference and $\theta$ for the angle from the ray. The weighted transverse coordinates are
$$
x_i=L_i\cos\theta-p\sin\theta,
\qquad y_i=L_i\sin\theta+p\cos\theta.
$$
Orient the axial direction so $Z_c=z$ and $Z_n=0$ in the same weighted coordinates. Near the two-corner crossing the positive minor slope has negative non-real even coefficient before taking its reinforcing sign. The negative slope has positive coefficient. The exact corner mean $C$ can therefore be computed by subtracting the two quadratic projection differences. Use tildes for the unweighted coordinates. The identity is
$$
C=h\cos\theta+z+(\widetilde{x}_n+\widetilde{Z}_n)\widetilde{y}_n
-(\widetilde{x}_c+\widetilde{Z}_c)\widetilde{y}_c.
$$
Replacing the products by weighted ones changes the difference by $O(s^5)$ because the products have size $O(s^2)$, their difference is $O(s^3)$, the common scalar-square multiplier is $1+O(s^2)$ and the scalar-square gap is $O(s^3)$.

The transverse doubled row is $A=2h\cos\theta$. Using $L_c-L_n=h$, the weighted identity yields
$$
C-A=z-h\cos\theta-h(L_c+L_n)\cos\theta\sin\theta
-ph\cos(2\theta)-zL_c\sin\theta-zp\cos\theta+O(s^5).
$$
At the two-corner crossing, $\theta/s\to d/(2z_0)$, $L_c/s\to d/(2z_0)$ and $(L_c+L_n)/s\to d/z_0$. The first of these follows by balancing the two opposite minor slopes, whose stronger offset exceeds the weaker by $d$ in units of $s^3$. The latter two follow from the two transverse radii. After removing $z-h-p(h+z)$, the remaining three terms at order $s^4$ have coefficients $d^2/(8z_0)$, $-d^2/(2z_0)$ and $-d^2/(4z_0)$. Consequently at the two-corner crossing,
$$
\frac{C-A}{s^4}\longrightarrow -K-\frac{5d^2}{8z_0}=K_0-K.
$$

### Exact type switch and optimization of the paths

If $C>A$ strictly, the two-corner crossing gives the full minimum. If $A>C$ strictly, move toward the weaker slope until it meets the larger doubled row. This displacement in roll angle is of order $s^2$. The other corner decreases, whereas the doubled row decreases only at order $s^5$ across the displacement. The unique nearby intersection gives the exact minimum, since the larger doubled row is decreasing and the weak corner is increasing. The opposite side of the two-corner crossing has a larger doubled reading, and a roll outside these neighborhoods has a strict leading excess. All remaining gates have slack at the relevant intersections.

For a fixed length residual admitting such a family, consider a least-gap mounting with $h=h_{\min}$. Any near-minimizing roll for the full panel or for the corner set has minor coordinate $O(s^3)$. The corner lower bound gives $h+z+Js^3+O(s^4)$, so a competing gap can exceed $h_{\min}$ by at most $O(s^4)$. Put $r=(h-h_{\min})/s^4\ge0$. From the exact transverse triangle relation
$$
|p|=\frac{\sqrt{((R_c+R_n)^2-h^2)(h^2-(R_c-R_n)^2)}}{2h}
$$
for the transverse radii $R_c,R_n$, its product with $h+z$ changes by $o(s^4)$ along such competitors. Indeed $h$ changes by $O(s^4)$, while the two leading coefficients of $R_n/s$ are independent of $y$. All these competitors have $y\to y_0$, so their radial difference changes by $o(s^3)$. It follows that $K_s=K+r+o(1)$. At the two-corner crossing the doubled reading is $2h-d^2s^4/(4z_0)+o(s^4)$. Hence relative to $2h_{\min}$, the optimized full coefficient at order $s^4$ is
$$
-d^2/(4z_0)+2r+\max(0,K_0-K-r).
$$
It is strictly increasing in $r$. The corner-only coefficient is $-d^2/(4z_0)+r+K_0-K$, also strictly increasing. Thus the optimizing paths of both panels approach the least gap at this scale, and strict comparisons in $K$ transfer to the exact path infima.

When the corners control the minimum, each reinforcing type is necessary. With it removed, the other slope can decrease within the strict slack of the doubled row. When the doubled row is active, removing either transverse doubled type allows the two-corner crossing on that ray, whose reading is strictly smaller. Removing a reinforcing corner instead permits a fixed extra magnitude of the scaled minor coordinate beyond $d/2$, on the side of its deleted constraint, improving the doubled reading at order $s^4$. For the weaker slope choose $t=d/2+\epsilon$. For the stronger slope choose $t=-d/2-\epsilon$, with $0<\epsilon<J-3d/2$, so the retained corner offset at most $d$ still gives strict slack. The same address first occurrences yield the two prefixes on each strict side.

The replay sets $K_s$ to $K_0\pm0.03$ directly through the exact transverse radii. At two positive spans it verifies the signed corner-minus-axis coefficient and exact balance equality with the stated address sets in all three conventions.

## Three addresses are necessary on the axial plateau {#ou-rh-thin-native-primitive-axial-plateau-minimum}

Keep the endpoints, signed clock $\kappa=0.04$, limiting tilt $\sigma_0$, and common detector roll of the [two-letter axial plateau](#ou-rh-thin-native-primitive-two-letter-alignment-prefix). In the strict plateau regimes certified there and in the [finer detachment layer](#ou-rh-thin-native-primitive-two-letter-axial-detachment), the first complete prefix remains 142. The minimum fixed address count is **three** for paired raw readout and for both forward orientations. The doubled coordinate addresses $\{13,22,142\}$ suffice.

The three doubled coordinates have zero even part and give uniform control of the weighted Spin difference. A competing readout of order $s^2$, with $s=x_0^2$, forces a two-letter word by the [matched-length exclusions](#ou-rh-thin-native-primitive-two-letter-residual-boundary). Every two-letter path has zero native axial Spin. Thus these three addresses retain exactly the full plateau value $2z_c$, where $z_c$ is the positive target weighted axial coordinate. Any full-strength set must include a doubled axial type: the plateau witness and its balancing roll put all other gate types strictly below $2z_c$.

### Six-letter signed witness

In the [eight-gate ordering of the word search](appendix-a-native-rh-clock-lifts.md#ou-rh-thin-native-primitive-seven-leg-minimum), use $(3,3,1,3,3,3)$. Let $u=(x,y,z)$ be its seed, $b_i=M_i u$ its cumulative spatial vertices, and $Q=|b_6-b_0|^2$. A chart on the leading clock conic is
$$
u=t(1,0,0)+(1/2,1,0)+q(7/6,4/3,1),\qquad q=-\sqrt{9+12t^2}.
$$
The outward length calculation isolates a simple root in $0.1004627735<t<0.1004627738$, with all edge norms nonzero. The leading clock quadrature has nonzero isolated-coordinate derivative. The two simple derivatives give an exact clock and length lift by the implicit function theorem for small spans. The normalized target length and clock equations of each strict plateau regime differ from their leading equations only in higher orders, so the same seed lifts on each regime. Its leading transverse radius lies between $0.01s$ and $0.03s$.

For the axial sign, write each spherical vertex as $p_i=(w,r b_i)$, with $w^2=1-r^2|u|^2$ and $r=2x_0/\sqrt Q$. The rotation along the shortest edge from $p$ to $q$ is $I+2qp^T-(p+q)(p+q)^T/(1+p\cdot q)$. Include the direct return in the ordered product. Conjugating by $\operatorname{diag}(w,r,r,r)$ gives a rational matrix in $r^2$. Projecting its skew part on the oriented normal plane by the dual of $p_0\wedge p_6$ gives the weighted axial Spin. After extracting the common square-root factor and clearing the seven edge denominators, the coefficients at $(r^2)^0$ and $(r^2)^1$ vanish identically. The coefficient at $(r^2)^2$ is
$$
-128(x-y)(x^2-xy-xz+y^2-yz+z^2)(x^2+xy+xz-y^2-yz-z^2).
$$
Restoring the denominator and replacing $r^4$ by $16s^2/Q^2$ gives the native weighted axial coefficient
$$
-\frac{4(x-y)(x^2-xy-xz+y^2-yz+z^2)(x^2+xy+xz-y^2-yz-z^2)}{Q^{5/2}}.
$$
The root enclosure puts this coefficient in $(1.19,1.21)\,10^{-7}$. It has the target's signed axial orientation, so the exact doubled axial reading on the six-letter lift is strictly smaller than $2z_c$ for sufficiently short spans.

### No one extra address recovers the full value

The witness has a transverse gap of order $s$, whereas its axial gap is of order $s^2$. For any one extra row with a nonzero transverse component, choose the common detector roll to cancel that row's odd part. Its paired or forward readout is then the magnitude of its even part. For any unit gate factors $(a,L),(b,R)$ this even difference has magnitude at most $2(\|v_c\|^2+\|v_n\|^2)$, by $\|L\|\|R\|+|ab|\le1$ and the unit Spin identity. Its coefficient in units of $s^2$ is at most $2(1/4+0.03^2)=0.5018$, strictly below $2z_0$. If the extra row is purely axial of magnitude at most one, its odd contribution increases the bound by at most $z_0$, still strictly below $2z_0$ because $z_0=k/4>0.5018$. A second doubled axial row gives the same strictly smaller reading already obtained. Thus the doubled axial row with any one other address gives strictly less than the full plateau on a suitable roll of this exact six-letter lift. Three addresses are necessary.

The replay checks the leading length root, the signed axial polynomial, and a finite exact clock and length lift. It verifies the strict two-address deficit with every possible second gate in all three readout conventions.

## Exact length switches at the axial and transverse balances {#ou-rh-thin-native-primitive-two-letter-exact-triple-equality}

Keep the [two-letter triple balance](#ou-rh-thin-native-primitive-two-letter-triple-balance), with $s=x_0^2$, $d=\kappa/4$, $z_0=k/4$, $J=\sqrt{z_0^2-d^2}$, and $b=|w'(0)|$. There is a unique local exact length threshold for sufficiently small positive $s$. At that threshold the minimum address counts are **four** for paired readout and **eight** for either forward orientation, the same as on the smaller-length side. The larger-length side needs six and ten. The first full-strength prefixes are 446 and 730 on both sides and at equality.

### Closed equation for the corner crossing

Use the near-axis coordinates of the triple balance, with common transverse perpendicular projection $p<0$. The corner with positive minor slope has the negative non-real even coefficient before reinforcement, and the other has the positive coefficient. Write $L_c,L_n$ for the weighted components along the transverse difference, $w_c,w_n$ for the Spin scalars, and $h,z$ for the transverse and axial gaps. At roll angle $\theta$, the unweighted projections on the two corner rows are $P_{i,\pm}=\widetilde x_i+\widetilde Z_i\pm\widetilde y_i$. The difference of the two reinforced readouts is exactly
$$
2h\sin\theta-2\widetilde x_c\widetilde Z_c.
$$
Indeed $P_{i,+}^2+P_{i,-}^2=2(\|v_i\|^2+2\widetilde x_i\widetilde Z_i)$, the native axial coordinate vanishes, and the difference of the squared norms cancels the scalar-square subtraction in the two even terms. Substituting $\widetilde x_c=(L_c\cos\theta-p\sin\theta)/w_c$ and $\widetilde Z_c=z/w_c$ gives the exact two-corner angle
$$
\tan\theta_C=\frac{zL_c}{h w_c^2+zp}.
$$
Let $C$ be the corner radius at this angle and $A=2h\cos\theta_C$ the larger doubled transverse reading there. The same two formulas hold on every axis ray after orienting the minor coordinate toward the weaker slope. The exact signature symmetries make both formulas independent of which of the three raw conventions is used. At a fixed mounting, $C$ is the optimum of the corner set. The full table attains $C$ precisely when $A\le C$. If $A>C$, the unique crossing with the weaker corner gives a strictly larger optimum.

### Which mounting decides equality

Let $y_C(s,\lambda)$ minimize the exact corner radius for paths of the prescribed length. The axial coefficient at the crossing must be compared on this mounting. To see that it is well defined, write $u=-sU$ on the preferred mounting and $y$ for the normalized imbalance. The length constraint has $\lambda_U/s^2\to b$, and its fixed-$U$ derivative in $y$ is $2Ds(y-y_0)+O(s^2)$, where $D<0$ is the imbalance coefficient of $P_2$. At fixed $U$, $C_y=O(s^3)$, while $C_U/s^2\to J/(2z_0)>0$. Any nearby stationary corner path thus has $y-y_0=O(s)$. The leading word exclusions and the leading corner radius confine all minimizing paths to the preferred mounting near $(y_0,2J)$, so these stationary paths are interior.

Put $y=y_0+sY$ and use $\eta=(\lambda-\lambda_2-w(0)s)/s^2$ as length coordinate. Eliminating $U$ leaves an analytic local constraint. The first $Y$-dependent coefficient of $C$ is at order $s^3$. Its second derivative tends to $-2D J/(2b z_0)>0$, from the quadratic length term and the derivative of the transverse gap. Hence the analytic stationary equation $C_Y/s^3=0$ has a unique local solution, it gives the corner minimum, and $\partial_\lambda y_C=O(1/s)$.

Define the exact switching function by
$$
\Delta_C(s,\lambda)=(A-C)(s,\lambda,y_C(s,\lambda)).
$$
Its zero is the desired length threshold. At fixed $h$ the first two coefficients of the normalized native transverse radius are independent of $y$, so $\partial_y C|_h=O(s^4)$ and $\partial_y(A-C)|_h=O(s^4)$. At the stationary corner path, $C_h\to1$ gives $\partial_y h|_\lambda=O(s^4)$. The exact angle formula and the coordinate expressions for $C,A$ give $(A-C)_h\to1$. Finally $\partial_\lambda h\to J/(2bz_0)$ at fixed $y$, by the [length-to-gap calculation](#ou-rh-thin-native-primitive-two-letter-axial-detachment). Combining the derivatives gives
$$
\partial_\lambda\Delta_C\longrightarrow J/(2b z_0)>0.
$$
The strict $K$ sides in the [higher-order selector](#ou-rh-thin-native-primitive-two-letter-triple-balance) supply opposite signs of $\Delta_C$. Indeed a stationary corner path differs from the least-gap path by $o(s^4)$ in transverse gap, using the fixed-$h$ derivative bound and the same local convexity. Thus the zero is unique at each sufficiently small span.

### Exact equality and the necessary types

If $\Delta_C\le0$, the corner-optimal mounting attains the full value. Since every full readout bounds the corner readout, the two path infima are equal. If $\Delta_C>0$, the infima are strictly separated. A hypothetical minimizing sequence attaining the corner infimum would have to converge to the unique corner-optimal mounting and one of its near-axis rolls, where the doubled reading is strictly larger. The other word classes and away-from-axis rolls have a strict leading excess, so there is no escaping sequence.

For $\Delta_C>0$, deleting either transverse axis allows the corner optimum on the corresponding axis ray of the corner-optimal mounting. This proves that both axes are necessary even if an optimizing full path happens to lie at a three-way tie. Every reinforcing corner type is necessary on both sides of the switch and at the exact zero: at a minimizing mounting use the ray where the deleted type is active. If it is the weaker slope, increase the magnitude of the scaled minor coordinate beyond $d/2$ toward that slope. If it is the stronger slope, use the opposite minor direction with magnitude just beyond $d/2$. The surviving same-slope even coefficient is at most $d$, so $J>3d/2$ leaves strict slack. The larger doubled reading decreases at order $s^4$, and all retained corners then lie below the optimum. This gives a strict deficit even at the triple equality. The address table yields the stated counts and prefixes.

### The exact axial equality

The same corner minimizer is well defined near the lower detachment scale, where $(h-z)/s^3$ is near $-J$. At that scale the larger transverse doubled row is strictly below both the axial value and the corner crossing, so the optimized full value is $\max(2z,C(s,\lambda,y_C))$. Indeed the axial reading is constant on the two-letter paths and the corner-optimal mounting attains this maximum. The exact lower threshold $\lambda_L(s)$ solves $C(s,\lambda,y_C)=2z$. The derivative of the left side with respect to length tends to $J/(2bz_0)>0$: the contribution from the derivative of $y_C$ vanishes by corner stationarity. The strict sides of axial detachment give existence and uniqueness. Together, with $\lambda_T(s)$ denoting the transverse threshold above, the two thresholds satisfy
$$
\lambda_L(s)=\lambda_{h=z}(s)-2bz_0s^3+o(s^3),
\qquad
\lambda_T(s)=\lambda_{h=z}(s)+2bz_0s^3+o(s^3).
$$

At the exact lower threshold the three doubled coordinates give the full radius $2z$. At this same mounting, deleting the axial type and a reinforcing corner type permits a roll that decreases the remaining active corner; both transverse doubled rows have strict slack. Every prefix before 142 has both omissions. A set of at most two addresses without an axial doubled row misses a reinforcing corner as well, and cannot give the full value. A two-address set containing that row fails by the [signed six-letter witness](#ou-rh-thin-native-primitive-axial-plateau-minimum), whose exact lift applies at the equality because the leading clock and length equations are the same. The first prefix is therefore 142 at the exact lower threshold, and the minimum cardinality there is three. Immediately above it the corner types give the 446 and 730 prefixes with counts four and eight.

The replay solves the exact corner stationarity with each axis equality, then solves the stationary condition for a neighboring length on either side. It checks the closed angle against direct gate readout and checks equality of the selected and complete gate tables in all three raw conventions. At the axial equality it also verifies a strict deficit of prefix 141.

## Exact near-axis switches for signed clock residuals {#ou-rh-thin-native-primitive-two-letter-signed-clock-switches}

Keep the symmetric RH endpoints and the limiting height tilt $\sigma_0$. Let the signed logarithmic clock residual be $\kappa s^2$, with $s=x_0^2$, and put $d=\kappa/4$, $z_0=k/4$, $J=\sqrt{z_0^2-d^2}$. The [two exact length switches](#ou-rh-thin-native-primitive-two-letter-exact-triple-equality) persist at each fixed signed clock in the interval
$$
|\kappa|<\frac{8z_0}{\sqrt{13}},\qquad\text{equivalently } J>3|d|/2.
$$
This includes the centered clock $\kappa=0$. The claims here concern the near-axis detachment layer, where $h-z=O(s^3)$ for the transverse and axial gaps of the weighted Spin difference. Let $\lambda_{h=z}(s;\kappa)$ be the local largest normalized length residual for which the exact clock can be matched with $h\le z$. The lower and upper thresholds satisfy
$$
\lambda_L(s;\kappa)=\lambda_{h=z}(s;\kappa)-2b z_0s^3+o(s^3),
\qquad
\lambda_T(s;\kappa)=\lambda_{h=z}(s;\kappa)+2b z_0s^3+o(s^3),
$$
where $b=|w'(0)|$ is independent of $\kappa$. The interval between the switches therefore has limiting width $4bz_0$ in $s^3$ units. The minimum counts and prefixes in this layer are

| Length regime | Paired prefix | Forward prefix, either orientation | Minimum paired addresses | Minimum forward addresses |
| --- | ---: | ---: | ---: | ---: |
| $\lambda\le\lambda_L$ | 142 | 142 | 3 | 3 |
| $\lambda_L<\lambda\le\lambda_T$ | 446 | 730 | 4 | 8 |
| $\lambda>\lambda_T$ | 446 | 730 | 6 | 10 |

### Why the clock sign leaves the threshold structure intact

The [quadratic length model](#ou-rh-thin-native-primitive-two-letter-finite-boundary) has a strictly negative imbalance-square coefficient and a negative preferred-mounting slope $w'(0)$ independent of the clock. This gives the same local exact length chart at all fixed $\kappa$ in the displayed range. The two weighted transverse radii have difference $d s^2+O(s^3)$ with its sign retained. In the near-axis layer the physical mounting magnitude in units of $s$ tends to $2J$. Thus the derivative of normalized length with respect to the exact transverse gap still tends to $2bz_0/J>0$. The leading longer-word exclusion is unchanged by the signed $O(s^2)$ clock correction.

At a chosen axis ray orient the minor coordinate so that the common leading transverse perpendicular component is negative. On the two opposing slopes, the non-real even coefficients before the gate sign are $d/2-J$ and $d/2+J$. Both are separated in absolute magnitude from the real-corner bound $|d|$ by $J>3|d|/2$. The matching mixed row has even magnitude $|d|/2$. The two reinforced slopes and their exact signatures therefore give the same corner envelope construction for either sign. Their mean correction in $s^3$ units is $J$ at $h=z$. At the exact corner crossing the angle divided by $s$ tends to the signed value $d/(2z_0)$. Changing the sign of the clock interchanges the weaker and stronger slopes. When $d=0$, the first tilt of the roll vanishes, and both slopes still have nonzero crossing derivatives. The exact corner angle formula applies without a division by $d$.

The corner minimizer has the same nondegenerate imbalance equation as before. The lower switching function is its corner radius minus $2z$; the upper switching function is the doubled transverse reading minus the corner radius at that minimizer. Their length derivatives have the same strict positive limit $J/(2bz_0)$, including at $d=0$. The leading opposite-slope balance gives the two distinct offsets of the thresholds. At the upper threshold, the expansion of the exact corner mean depends on the signed tilt only through products of two signed factors. The selector threshold $-5d^2/(8z_0)$ therefore stays valid across the clock sign.

At and below the lower switch the three doubled coordinates suffice. The [six-letter lower-count witness](#ou-rh-thin-native-primitive-axial-plateau-minimum) keeps its positive axial coefficient because its leading seed and clock conic are independent of the signed higher-order clock residual. It excludes two addresses even at the lower equality when a doubled axial type is present. Without that type, any two addresses omit a reinforcing corner and can be decreased on a ray of the two-letter witness. Between the switches, including the upper equality, the corner-only optimizer reaches the full value, and the eight signed reinforcing types remain necessary across all rays. Above the upper switch, deleting a transverse axis attains the strictly smaller corner optimum on its ray. If a corner type is missing, move beyond $|d|/2$ in the minor coordinate toward its deleted constraint; the surviving same-slope even coefficient is at most $|d|$ and $J>3|d|/2$ gives strict slack. This proves the counts, including the case where the leading outward roll gains have the same magnitude for $d=0$.

The replay solves the exact stationary lower and upper switches at $\kappa=-0.4$ and $\kappa=0.4$ at a positive span, then checks the complete and selected gate readouts in the three conventions and the measured width of the interval.

## Two distinct length switches in the mixed corner regime {#ou-rh-thin-native-primitive-two-letter-mixed-clock-switches}

Keep the symmetric RH endpoints, limiting height tilt $\sigma_0$, and common roll. Put $s=x_0^2$, $d=\kappa/4$, $D=|d|$, $z_0=k/4$, and $J=\sqrt{z_0^2-d^2}$. This section treats the mixed range $D/2<J<3D/2$ of fixed signed clocks. At a near-axis two-letter mounting the stronger corner slope is controlled by a non-real factor and the weaker slope by a real factor. Their leading even magnitudes in units of $s^3$ are $J+D/2$ and $D$. Put $Q=J/2+3D/4$. The axial endpoint remains at $(h-z)/s^3\to -Q$. The leading position of the transverse transition is $(h-z)/s^3\to Q$. At exact matched length this latter transition splits into two distinct length values for $J\ne2D/3$.

### Two readout functions at a fixed mounting

Orient the minor coordinate toward the weaker slope. If the minor coordinate is $t s^3$ and $(h-z)/s^3\to M$, the two leading corner corrections relative to $2z$ are
$$
M+t+D,\qquad M-t+J+D/2.
$$
Their intersection has $t\to (J-D/2)/2>0$ and correction $M+Q$. Denote the exact corner-balanced value by $C$. The selected mixed panel consists of one address for every reinforcing type across the four rays. If $M<Q$ near this transition, both corners control the optimum, with slack in the doubled transverse row. If $M>Q$, the wider roll toward the weak slope gives the optimum with a real corner and the larger doubled transverse coordinate. The opposite minor side has a smaller available absolute coordinate.

Let $R$ be the optimum of the real-factor corners and the two doubled transverse coordinates alone. With $q=z+|\tau|$, where $\tau$ is the scalar-square gap, it is exactly
$$
R=q+\sqrt{2h^2-q^2}
$$
near the transverse transition, where $h>q$. The two real slopes give the same exact crossing radius on either minor side. When the doubled row is higher than $C$ at the mixed corner crossing, the weaker real slope reaches the doubled row further out and the other mixed slope is then lower. That gives $R$. When the doubled row is lower at the mixed crossing, the corner optimum $C$ already meets every doubled constraint, and $R\le C$. Consequently the optimal full readout of each exact mounting near the upper transition is $\max(C,R)$. The doubled axial row has strict slack there.

### The two constrained stationary paths

At exact length $\lambda$, let $y_C$ and $y_R$ minimize $C$ and $R$ respectively. They are unique in the relevant neighborhood by the same nondegenerate length chart as in the [exact near-axis analysis](#ou-rh-thin-native-primitive-two-letter-exact-triple-equality). Put $b=|w'(0)|$, let $D_y<0$ be the coefficient of $y^2$ in $P_2$, and define
$$
a=\frac{J}{2bz_0},\qquad H=-2D_y a>0,
\qquad B=\frac{y_0}{2}\left(\frac34\operatorname{sgn}(d)-\frac{d}{2J}\right),
$$
where $y_0=y_*(0)$ is the limiting aligned imbalance. Let $\lambda_C$ be the value where $C=R$ on the corner-minimizing mounting, and $\lambda_R$ the value where $C=R$ on the real-panel minimizing mounting. Each equation has a unique local root, because the derivative of $R-C$ with respect to length on either stationary path tends to $a>0$.

To determine the gap between these two roots, differentiate at fixed $h$. The exact native weighted transverse radius can be written using the Gram determinant of its triangle. For the two overlaps $p,q$, their product is independent of $y$ and their squared sum is $2pq\cosh(2s^2y)$. Hence the $y$-dependent part of the determinant begins with $-4y^2s^4$. The overlap sum in the denominator acquires $y$ dependence only at order $s^4$. This gives
$$
\partial_y R_n=-\tfrac12 y s^3+O(s^4).
$$
The effective leading signed radial gap $d$ therefore has $y$ derivative $y s/2+O(s^2)$. At the corner crossing the first even mean is $3|d|/4+J/2$. Differentiating it gives $C_y|_h=B s^4+o(s^4)$ near $y_0$. Terms from the angular change in the mean are of higher order, since the angle is $O(s)$ and its fixed-$h$ imbalance derivative is $O(s^2)$. In the real-panel formula, the factor multiplying the derivative of $|\tau|$ is $1-q/\sqrt{2h^2-q^2}=O(s)$; hence $R_y|_h=O(s^5)$.

At fixed length the least-gap mounting has curvature $h_{yy}=Hs+o(s)$ from the normalized quadratic length term. Also $C_h\to1$ and $R_h\to2$. Consequently
$$
y_C-y_R=-\frac{B}{H}s^3+o(s^3).
$$
At $\lambda_C$, evaluating $C-R$ instead at $y_R$ raises $C$ by $\tfrac12Hs(y_C-y_R)^2+o(s^7)$ and lowers $R$ by $Hs(y_C-y_R)^2+o(s^7)$. Dividing their sum by the limiting length derivative gives the split
$$
\lambda_R-\lambda_C=\frac{3 B^2}{2Ha}s^7+o(s^7).
$$
The coefficient is positive for $J\ne2D/3$, since $y_0\ne0$. The two thresholds therefore have a common leading limit in the detachment layer, but separate at order $x_0^{14}$.

### Exact counts across the split

In a sufficiently small neighborhood of the transverse transition, the exact optimized full value is the minimum over $y$ of $\max(C,R)$. At $\lambda\le\lambda_C$ in this neighborhood it equals $C(y_C)$; at $\lambda\ge\lambda_R$ it equals $R(y_R)$. In the strict intervening interval it exceeds both separate minima, because the unique minimizing paths of the two objective functions differ and each has the other objective strictly higher. The mixed and real gate catalogues give the following first prefixes and minimum fixed counts, including the indicated endpoints, when $J\ne2D/3$. The forward column marked same sign uses ambient orientation having the same sign as $d$.

| Length regime near the transverse switch | Paired prefix | Same-sign forward prefix | Opposite-sign forward prefix | Minimum addresses in each convention |
| --- | ---: | ---: | ---: | ---: |
| $\lambda\le\lambda_C$ | 446 | 446 | 730 | 8 |
| $\lambda_C<\lambda<\lambda_R$ | 446 | 446 | 730 | 10 |
| $\lambda\ge\lambda_R$ | 22 | 118 | 59 | 6 |

The eight corner types comprise the four required real types and the four required non-real types. The ten-address set adds the transverse axes 13 and 22. The six-address set uses only the four real types and those axes. Necessity of the real types follows by choosing a ray where the missing type gives the weak slope. Its replacement has strictly smaller even coefficient, so one can lower the remaining active constraints on that ray. When the full value is strictly larger than the corner minimum, deleting either transverse axis permits the corner optimum on the corresponding ray, so both axes are necessary. When the full value is strictly larger than the real-panel minimum, deleting a non-real type permits the real-panel optimum on a ray where that type controls the strong slope. The surviving weak slope on that ray is already real. This gives the strict deficit throughout the intervening interval and at $\lambda_C$, because $\lambda_C<\lambda_R$. On the strictly shorter side of $\lambda_C$, the same non-real type is necessary by the strict doubled-axis slack at the corner crossing. All these deletions preserve the exact mounting and path constraints.

The replay evaluates the gate catalogue, solves the two exact stationary threshold equations at $\kappa=2.2$, and checks both corner and real-plus-axis sets against complete readout at both crossings. It compares the measured length split with its $s^7$ coefficient.

## Exact readout switches in the real corner regime {#ou-rh-thin-native-primitive-two-letter-real-clock-switches}

Use the symmetric RH endpoints and limiting height tilt $\sigma_0$. Put $s=x_0^2$, $d=\kappa/4$, $D=|d|$, $z_0=k/4$ and $J=\sqrt{z_0^2-d^2}$. The real corner regime is $0<J<D/2$, or $8z_0/\sqrt5<|\kappa|<4z_0$. In this regime both slopes near a transverse axis are controlled by real-factor corners. Consequently the first complete positive-zero prefix can decrease when the exact length passes the axial plateau endpoint.

Let $\lambda_{h=z}(s)$ denote the local maximum of normalized signed length with exact clock and $h\le z$. There are two exact thresholds in the near-axis layer, with
$$
\lambda_L(s)=\lambda_{h=z}(s)-\frac{2b z_0D}{J}s^3+o(s^3),\qquad
\lambda_T(s)=\lambda_{h=z}(s)+\frac{2b z_0D}{J}s^3+o(s^3),
$$
where $b=|w'(0)|$. In the forward columns, same and opposite sign compare the ambient orientation with the sign of $d$.

| Length regime | Paired prefix | Same-sign forward prefix | Opposite-sign forward prefix | Minimum addresses in each convention |
| --- | ---: | ---: | ---: | ---: |
| $\lambda<\lambda_L$ | 142 | 142 | 142 | 3 |
| $\lambda=\lambda_L$ | 19 | 118 | 59 | 3 |
| $\lambda_L<\lambda\le\lambda_T$ | 19 | 118 | 59 | 4 |
| $\lambda>\lambda_T$ | 22 | 118 | 59 | 6 |

These comparisons are local to the detachment layer. The four paired real corners occur at $\{5,12,18,19\}$, the same-sign forward real corners at $\{12,18,79,118\}$, and the opposite-sign forward real corners at $\{5,19,20,59\}$. The six-address sets add 13 and 22. The three-address set is $\{13,22,142\}$.

### Real corners and the length constraint

The [near-axis gate coefficients](#ou-rh-thin-native-primitive-two-letter-axial-detachment) give real even magnitude $D$ in units of $s^3$, while the largest non-real magnitude is $J+D/2<D$. Both real signs are present for every projective row in the complete table. The [exact gate catalogue](#ou-rh-thin-native-primitive-two-letter-mixed-clock-switches) gives the first real addresses above. At a near-axis mounting put $q=z+|\tau|$, using the scalar-square gap $\tau$. In an octant the real envelope is $h(\cos\theta+\sin\theta)+q$, and the corner-only minimum is $C=h+q$ on the axis. The other gates have strict slack near the relevant balances, except the axial doubled row $2z$ and the larger transverse doubled coordinate $2h\cos\theta$. The full optimum is thus $2z$ if $C\le2z$; it is $C$ if $q\ge h$ and $C\ge2z$; otherwise balancing a real corner with the larger doubled row gives $q+\sqrt{2h^2-q^2}$.

At fixed length the unique corner-optimal mounting $y_C$ follows from the nondegenerate path chart in the [exact threshold argument](#ou-rh-thin-native-primitive-two-letter-exact-triple-equality). The lower switch is $C(y_C)=2z$ and the upper switch is $2h(y_C)=C(y_C)$. The two length derivatives are positive, with limit $J/(2bz_0)$. The fixed-mounting crossings occur at $(h-z)/s^3\to -D$ and $D$. Converting the gap to length yields the two threshold coefficients. At equality in the upper switch the real corners alone attain the full value; beyond it the same real-corner set augmented by both transverse axes reproduces the fixed-mounting optimum. The leading longer-word exclusion from the real corners is the same $\ell^1$ bound as for the non-real four-type set.

### What changes at the two equalities

Below the lower switch the corner-optimal axis roll puts all other types strictly below $2z$. Thus only a prefix containing the axial doubled type can be complete, and 142 is first. At the lower equality the four real corners reach exactly $2z$ without that type. Any earlier prefix than the last required real address misses a real type and has no axial doubled row. On a ray where the missing type gives one of the two slopes, move slightly toward that slope to decrease the surviving corner; all other constraints are strictly below $2z$. Thus the four-corner prefix is already first at the equality, while the three doubled coordinate addresses still give the minimum cardinality. The [six-letter obstruction](#ou-rh-thin-native-primitive-axial-plateau-minimum) excludes two addresses containing the axial type, and the same missing-corner roll excludes two addresses without it.

Between the thresholds and at the upper equality, all four real types are necessary. Removing a type allows the other slope to decrease on an axis ray. At the upper equality the larger doubled row also decreases on that move. Above the upper threshold the full optimum is strictly larger than the corner-only optimum at its stationary mounting, so omitting either transverse axis permits a strict decrease on that ray. Omitting a real corner on an interior real-balance ray likewise lets the angle increase and the doubled row decrease; the non-real replacement has strict slack. This proves all four counts. In particular the paired prefix increases from 19 to 22 at the upper transition, while the two forward prefixes already contain both transverse doubled axes.

The replay solves the two exact stationary switch equations at $\kappa=-2.8$ and compares the full gate readout to the selected real-corner addresses. It verifies the previous-prefix deficit at the axial equality and compares the measured switch separation to its leading coefficient.

## The clocks where the mixed length switches coincide {#ou-rh-thin-native-primitive-two-letter-coincident-clock}

In the [mixed corner regime](#ou-rh-thin-native-primitive-two-letter-mixed-clock-switches), use $s=x_0^2$, $d=\kappa/4$, and $z_0=k/4$. For each sufficiently small positive $s$, there is one exact clock near each limiting clock $d_\pm=\pm3z_0/\sqrt{13}$ at which the corner and real-panel length thresholds coincide. Write these clocks as $d_\pm(s)=d_\pm+O(s)$. Their common length threshold needs six addresses in every raw convention. Its first prefixes are 22 for paired readout, 118 for the forward orientation with the same sign as $d$, and 59 for the opposite orientation.

### Exact coincidence and quadratic reopening of the length interval

Use the notation $C,R,y_C,y_R,\lambda_C,\lambda_R,a,H,B$ of the mixed-clock calculation. At the length $\lambda_C(s,d)$ define the scaled difference of stationary mountings
$$
\Xi(s,d)=\frac{y_C(s,\lambda_C(s,d);d)-y_R(s,\lambda_C(s,d);d)}{s^3}.
$$
The analytic length and stationary equations make $\Xi$ analytic at $s=0$. In the local variables used for the stationary equations their derivatives are nonzero. The first three coefficients of the unscaled difference cancel, and the mixed-clock expansion gives
$$
\Xi(0,d)=-B(d)/H(d).
$$
At $d_\pm$ the coefficient $B$ has a simple zero. Indeed $B'=-y_0z_0^2/(4J^3)\ne0$ on either fixed sign branch, using $y_0\ne0$. The implicit function theorem yields the unique nearby exact zeros $d_\pm(s)$. At such a zero, the same mounting minimizes both panels and meets $C=R$, so $\lambda_C=\lambda_R$. Conversely, if the length thresholds coincide, $C(y_C)=R(y_C)$ and $C(y_R)=R(y_R)$ at the common length. Since $C$ and $R$ have unique minima, the two inequalities $C(y_C)\le C(y_R)$ and $R(y_R)\le R(y_C)$ force equality of the two mountings.

Near either exact clock the two thresholds have the sharper factorization
$$
\lambda_R(s,d)-\lambda_C(s,d)=s^7(d-d_\pm(s))^2 W_\pm(s,d),
\qquad
W_\pm(0,d_\pm)=\frac{3[B'(d_\pm)]^2}{2H(d_\pm)a(d_\pm)}>0 .
$$
For this factorization, evaluate $C-R$ at $y_R$ and at length $\lambda_C$. Its value is the sum of the two increases from the separate stationary minima, each divisible by $(y_C-y_R)^2$. The corresponding Taylor integral factors have limits $H/2$ and $H$ after dividing by $s$. The length derivative used to convert this difference to $\lambda_R-\lambda_C$ has absolute limit $a$. Substituting the analytic factorization of $\Xi$ at its simple zero gives the formula. At the fixed limiting clock $d=d_\pm$ this proves the upper bound $O(s^9)$ for the length split.

### Complete sets at coincidence

At the common threshold, the real-corner panel with both transverse axes and the mixed corner panel each attain the full minimum. The former uses six addresses. Every one of the four required real types is still necessary: in a ray where that type controls the weaker slope, removing it allows a slight roll beyond the common minimum, decreasing the larger doubled coordinate and the surviving strong slope. If both the larger doubled axis and the strong non-real type of a ray are missing, the real-only corner balance on that ray is strictly below the common optimum. Indeed the scaled radial gap tends to $Q>D$ and removing the doubled axis and the stronger non-real type gives a real-corner correction of $M+D$ instead of $2M$ at $M=Q$.

Across the four axis rays each transverse doubled type covers two rays, and each required non-real strong type covers one. After the four required real types, at least two additional addresses are therefore necessary. The first paired prefix is 22, since 13 and 22 cover all rays and the first non-real strong address is later. Each forward prefix must contain the four real signed types, whose first complete prefixes are 118 for the same-sign orientation and 59 for the opposite sign. These prefixes already contain both transverse doubled axes.

The replay solves for the positive coincident clock together with the exact stationary mounting at two spans. It checks simultaneous stationarity, the equality of the two balances, and direct gate readout of both complete sets in all three conventions.

## The real–mixed boundary depends on the sign of the clock {#ou-rh-thin-native-primitive-two-letter-real-mixed-boundary}

At the boundary $J=|d|/2$, let $d=\pm 2z_0/\sqrt5$ and use the limiting height tilt and the preferred mounting branch of the [near-axis length chart](#ou-rh-thin-native-primitive-two-letter-exact-triple-equality). Write $h=z+Ms^3$, where $|M|\le 1$ and the imbalance tends to the chart's $y_0$. The largest non-real and real corner readings at an axis roll agree through order $s^3$. At order $s^4$ the non-real corner wins for $d<0$ and the real corner wins for $d>0$. This holds for all four axis rays and all three raw readout conventions. The interval for $M$ includes both limiting length-switch locations $\pm|d|$.

### The first coefficient after the tie

Write $R_t,R_n$ for the target and native weighted transverse Spin magnitudes and use the expansions
$$
z=z_0s^2+z_1s^3+O(s^4),\quad R_t+R_n=s+u s^2+o(s^2),\quad
R_t-R_n=d s^2+g s^3+o(s^3).
$$
Let $A,B$ be the target and native scalar squares and set $\tau=B-A$. Then $\tau=(R_t^2-R_n^2+z^2)/(A+B-1)$, so $\tau=d s^3+(g+du+z_0^2)s^4+o(s^4)$. In the roll coordinates of the [mixed corner formulas](#ou-rh-thin-native-primitive-two-letter-mixed-clock-switches), put $X=(h^2+R_t^2-R_n^2)/(2h)$ and $Y=\sqrt{R_t^2-X^2}$. Their expansions $X=x_as+x_bs^2+o(s^2)$ and $Y=J s/(2z_0)+y_bs^2+o(s^2)$ have coefficients
$$
x_a=\frac{d}{2z_0},\qquad
x_b=\frac{z_0}{2}+\frac{g+du}{2z_0}-\frac{d(z_1+M)}{2z_0^2},\qquad
y_b=\frac{z_0}{J}\left(\frac{u+d}{2}-2x_ax_b\right).
$$

Write $\epsilon=\operatorname{sgn}(d)$. The axis gap between the strongest non-real and real corners, using their exact even terms, is
$$
\frac{\epsilon}{2}\left(\frac{(X+\epsilon Y+z)^2}{A}-\frac{(X+\epsilon Y-h)^2}{B}-\tau\right)-|\tau|.
$$
Here $A$ and $B$ have a common correction of order $s^2$, while $A-B=O(s^3)$. Thus their denominators affect the difference of squares only from order $s^5$. The order $s^3$ term is $J-|d|/2=0$. The order $s^4$ term is
$$
F_d(M)=2z_0(\epsilon x_b+y_b)+\frac{(2z_1+M)(|d|+J)}{2z_0}
 -\frac{3\epsilon}{2}(g+du+z_0^2).
$$
In particular $F_d$ is affine in $M$, with slope $7|d|/(4z_0)$. The replay encloses its two endpoint values by $740< -\epsilon F_d(\pm1)<760$. The bounds are uniform on the interval by affinity. The four rays give the same formula by the signed coordinate rotations of the two reinforcing rows.

### The switch at small positive span

Fix $M$ and any analytic imbalance chart with $y(0,d)=y_0(d)$. At $d_0=\pm2z_0/\sqrt5$ the axis gap divided by $s^3$ extends analytically to $s=0$, with initial value $J-|d|/2$ and $d$ derivative $-5\operatorname{sgn}(d_0)/2$. The implicit function theorem gives the unique nearby switch
$$
d_*(s,M)=d_0+\frac{2\operatorname{sgn}(d_0)}{5}F_{d_0}(M)s+O(s^2).
$$
Both switches shift toward smaller signed $d$, with a coefficient strictly between $-304$ and $-296$ for $|M|\le1$.

To compute the coefficients, set $x_0=\sqrt s$, $T=k^2s^3/4$ and use the exact target middle scalar square $(1-2s)/((1-s)(1-2T))$, which follows from the product clock. The skew components of the closed transport matrix are four times the weighted Spin components. For the native triangle set $r=1-2s$, $P=r\exp(4d s^2)$ and $E=\exp(y_0s^2)$. Its Gram determinant is $(1-r)(1+r-2P)-P(E-E^{-1})^2$. If this determinant is $G$ and $S=1+r+\sqrt P(E+E^{-1})$, the native weighted radius is $S\sqrt G/(S^2+G)$. The replay uses ball series for these coefficients and evaluates the original gate traces at the boundary clocks.

## The weak corner at the non-real–mixed boundary {#ou-rh-thin-native-primitive-two-letter-nonreal-mixed-boundary}

Keep the symmetric target, limiting height tilt and preferred mounting. Put $D=|d|$, $s=x_0^2$, and $h=z+Ms^3$ with $|M|\le1$. At $J=3D/2$, the weak non-real slope and the real slope have the same cubic coefficient, while the strong non-real slope has strict clearance. At the optimized corner roll the weak non-real slope wins for $d<0$, and the weak real slope wins for $d>0$. For the negative clock we locate the transverse length threshold where the corner set ceases to suffice. For the positive clock we locate both mixed-panel stationary thresholds, with the same leading offset and a positive gap of order $s^7$.

### Compare the weak slopes at the crossing roll

Set $\epsilon=\operatorname{sgn}(d)$ and use $X,Y,x_a,x_b,y_b$ and $\tau$ from the [real–mixed boundary calculation](#ou-rh-thin-native-primitive-two-letter-real-mixed-boundary). In particular $X=x_as+x_bs^2+o(s^2)$, $Y=Js/(2z_0)+y_bs^2+o(s^2)$, and $\tau=d s^3+\tau_1s^4+o(s^4)$ with $\tau_1=g+du+z_0^2$. Take the positive roll angle toward the weak slope. At the roll where the weak real and strong non-real readings agree, the [mixed crossing equations](#ou-rh-thin-native-primitive-two-letter-mixed-clock-switches) give $\theta/s\to\alpha=D/(2z_0)$. The slope difference has nonzero roll derivative after division by $s^2$, so the scaled crossing angle is analytic at zero span in an analytic imbalance chart.

Put $r=\cos\theta+\sin\theta$ and $t=\cos\theta-\sin\theta$. The weak non-real reading minus the real reading on the same slope is
$$
-\frac{\epsilon}{2}\left(\frac{(rX-\epsilon tY+z)^2}{A}
                     -\frac{(r(X-h)-\epsilon tY)^2}{B}-\tau\right)-|\tau| .
$$
Its cubic coefficient is $J-3D/2$. At the boundary the fourth-order coefficient at the test roll is
$$
F_d(M)=-2z_0(\epsilon x_b-y_b)
       -\frac{(2z_1+M)(D-J)}{2z_0}
       -\frac{\alpha(3D+J)}2-\frac{\epsilon\tau_1}2.
$$
The roll term follows from $r=1+\alpha s+O(s^2)$ and $t=1-\alpha s+O(s^2)$. As in the axis calculation, the denominators first affect the square difference at order $s^5$. The coefficient $F_d$ is affine in $M$. Ball-series enclosures at $M=\pm1$ give $600<-\epsilon F_d(M)<700$ throughout the interval. If the weak non-real row is higher at the test roll, it meets the decreasing strong row at a smaller angle, where the weak real row is strictly lower. Otherwise the test roll itself minimizes the corners. This gives the active corner at the true optimum.

For a fixed $M$ and analytic imbalance chart with $y(0,d)=y_0(d)$, let $d_0=\pm2z_0/\sqrt{13}$. The derivative of $J-3D/2$ at $d_0$ is $-13\operatorname{sgn}(d_0)/6$. The exact clock switch satisfies
$$
d_*(s,M)=d_0+\frac{6\operatorname{sgn}(d_0)}{13}F_{d_0}(M)s+O(s^2).
$$
Both signed clock thresholds move to smaller $d$.

### The transverse length switch for each sign

In both signs the leading transverse location is $M=J$. For $d<0$, the two strict non-real slopes give the analytic corner optimum $C$ of the [exact transverse balance](#ou-rh-thin-native-primitive-two-letter-exact-triple-equality). Let $A_T=2h\cos\theta_C$ be the larger transverse doubled reading at that optimum. On the corner-minimizing mounting, $A_T-C$ has length derivative tending to $a=J/(2bz_0)>0$. Its zero is the single local threshold where the corner set ceases to attain the full optimized value.

For $d>0$ the weak real slope has strict clearance of order $s^4$. This remains true at the real-plus-axis crossing near the upper switch, since both rolls divided by $s$ tend to $\alpha$. The two objectives there are the mixed corner optimum $C$ and the real-plus-axis optimum $R$. The fixed-mounting full value is $\max(C,R)$ by the mixed balance argument. At fixed length use the stationary paths of $C$ and $R$ as in that calculation. The coefficient of the fixed-$h$ imbalance derivative of $C$ is now $B_*=5y_0/24\ne0$, obtained by substituting $J=3D/2$ in the positive-clock formula. With $H=-2D_y a>0$ from the length chart, the upper switches on those paths satisfy
$$
\lambda_R-\lambda_C=\frac{3B_*^2}{2Ha}s^7+o(s^7)>0.
$$
The replay checks the original gates on every axis ray in all three raw conventions and solves the transverse length equations at the two boundary clocks.
