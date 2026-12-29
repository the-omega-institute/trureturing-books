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
