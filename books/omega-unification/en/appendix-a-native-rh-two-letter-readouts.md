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
