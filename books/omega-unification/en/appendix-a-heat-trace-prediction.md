# A.6 Predicting Positive Spectra from Calibrated Heat Traces {#sec-ou-appa-heat}

In the fixed positive-weight model, two balance readings fix the total thermal weight and the normalized mean. A third reading can narrow the range of a new probe. This appendix derives earlier-cutoff bounds, local variation as the cap recedes, and the fixed-cap quadratic correction near the endpoint chord. See [Chapter 5 §5.1](ch05-kinetic-trace-and-uv-ceilings.md#sec-ou-ch05-s01).

**Probes identified by two balance readings (hand derivation).** Fix a finite mass cap $b=e^{-hY}>0$ and an interior mean $m$ in $(b,1)$ under the normalized weights. Undoing the thermal tilt lifts every probability with mean $m$ to a positive spectrum with the same first heat trace. If the two readings fix the expectation of a continuous $f(x)$, compare the single node $m$ with two nodes $a<m<c$ of mean $m$. This gives $(f(m)-f(a))/(m-a)=(f(c)-f(m))/(c-m)$. Varying $a$ and $c$ independently forces a common slope, so $f$ is affine. Conversely the mean determines the expectation of any affine probe. A mean at either endpoint forces all the weight onto that endpoint.

## A.6.1 Earlier inverse cutoffs under a mass cap {#sec-ou-appa-heat-earlier-tail}

**Extrapolation to a smaller inverse cutoff (hand derivation).** Suppose two positive spectral measures agree at $u_0,u_1$ with common $0<S(u_0)<\infty$. Set $h=u_1-u_0>0$ and $m=S(u_1)/S(u_0)$. For $0<v<u_0$, put $p=(u_0-v)/h$. The normalized thermal probability in $x=e^{-hy}$ has mean $m$ and gives $S(v)/S(u_0)=\mathbb E[x^{-p}]$. If $m=1$, both spectra are concentrated at zero mass. For $0<m<1$, strict convexity gives the attained minimum $m^{-p}$ at the single node $x=m$. If $y\le Y$ with $Y>0$, put $b=e^{-hY}$. The cap requires $m\ge b$. The secant of $x^{-p}$ between $b$ and $1$ gives the attained maximum

$$
U_b=1+\frac{1-m}{1-b}(b^{-p}-1).
$$

The maximizing distribution has thermal weight $(1-m)/(1-b)$ at $b$ and the rest at $1$. Thus the largest possible absolute difference at $v$ is $S(u_0)(U_b-m^{-p})$ for towers with this common cap.

More generally, place thermal weight $q=(1-m)/(1-a)$ at $a\in(0,m]$ and weight $1-q$ at $1$. The reading $1+q(a^{-p}-1)$ varies continuously with $a$ from the minimum at $a=m$ to $U_b$ at $a=b$ if the cap is imposed, attaining every intermediate value. Without a cap it tends to infinity as $a\downarrow0$, so every finite reading at or above the minimum is realized by at most two finite mass levels with positive real weights. An infinite reading is also possible. Assign the nodes $x_n=m2^{-n}$ for $n\ge1$ weights proportional to $2^{-pn}$. Their mean is below $m$, so mixing this geometric distribution with an atom at $1$ gives mean $m$, while each $x_n$ contributes the same positive amount to $\mathbb E[x^{-p}]$.

For an integer-multiplicity check, take $u_0=2h$, $u_1=3h$, and $v=h$. One tower has $12$ states at $x=1/2$. The other has $32$ states at $x=1/4$ and one at $x=1$. The raw readings at $u_0,u_1$ are $3,3/2$ for both towers. At $v$ they give $6$ and $9$, the two sharp endpoints when $b=1/4$.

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

**Extrapolating an earlier heat trace after two-scale balancing (hand derivation, `ARGUED`).** With fixed positive spectral weights, two exact balance readings give $A=S(u_0)>0$ and the thermally tilted mean $m=S(u_0+h)/A$ of $x=e^{-hy}$. The probability weights are the original spectral weights multiplied by $e^{-u_0y}/A$. Fix $0<m<1$ and $0<p<r<u_0/h$. A squared-mass-ratio cap $Y$ puts $x$ in $[b,1]$, where $b=e^{-hY}$. The third reading has excess $\Delta=S(u_0-ph)/A-m^{-p}$ above its Jensen bound. Let $L_b,U_b$ be the sharp bounds on the normalized target $S(u_0-rh)/A$. For sufficiently small $\Delta>0$, uniformly as $b\downarrow0$,
$$
U_b-L_b=\Delta b^{p-r}\bigl(1+O(b^p+b^{r-p})\bigr).
$$
If $\Delta/b^{r-p}\to c<\infty$, the raw prediction interval tends to $[A m^{-r},A(m^{-r}+c)]$. If the ratio diverges while $\Delta\to0$, the lower bound still tends to $A m^{-r}$ and the upper bound diverges. At $\Delta=0$, strict Jensen forces a point spectrum at $x=m$. To retain a fixed extrapolation precision as the cap recedes, the raw excess in the third reading must be of order $A e^{-(r-p)hY}$ or smaller.

Put $g(x)=x^{-p}$ and $f(x)=x^{-r}$. The chord of $g$ through $b,t$ has value $R=m^{-p}+\Delta$ at $m$, which by strict convexity determines $t\in[m,1]$. Interpolate $f$ by $\alpha+\beta x+\gamma g(x)$ at $b$ and match its value and derivative at $t$. The second derivative of the error divided by $g''$ is strictly decreasing. By Rolle's theorem the error has a simple root at $b$ and a double root at $t$, with no further roots. It is positive near zero and hence nonpositive on $[b,1]$. The law on $b,t$ of mean $m$ attains $U_b$. Differentiating the chord values in $t$ and taking their ratio gives $dU_b/dR=D_f/D_g$, where $D_k=k(b)-k(t)-k'(t)(b-t)$. For $k(x)=x^{-q}$, $D_k=b^{-q}+O(1)$ uniformly for $m\le t\le1$. Integration from $R=m^{-p}$ gives $U_b-m^{-r}=\Delta b^{p-r}(1+O(b^p))$. Mixing the point at $m$ with a law of mean $m$ on $m/2,1$ realizes any sufficiently small excess, with a target excess proportional to $\Delta$. Thus $0\le L_b-m^{-r}=O(\Delta)$.

For $u_0=3h$, $p=1$, $r=2$, $m=1/2$, $b=1/16$ and $\Delta=1/8$, the reading $S(2h)/A=17/8$ gives the sharp interval $[149/32,2911/448]$ for $S(h)/A$. The endpoint spectra use $(4/9,1)$ and $(1/16,56/111)$, respectively. Interpolating at $1$ with tangency at $4/9$ gives the lower bound by the same argument. With $A=19694080$, both spectra have positive integer multiplicities, so three identical readings allow two different values at the independent cutoff.

**Extrapolation with uncertainty in the common readings (hand derivation).** Take two spectra with positive real weights and squared mass ratios $0\le y\le Y$ that balance exactly at $u_0<u_1$. The common readings are known only to lie in positive intervals $A=S(u_0)\in[a_0,a_1]$ and $B=S(u_1)\in[c_0,c_1]$. Test an extra reading at $0<v<u_0$. Set $h=u_1-u_0$, $p=(u_0-v)/h$, $b=e^{-hY}$ and $m=B/A$. If $Y=0$, both spectra are massless and the gap is zero whenever the readings are feasible. If $Y>0$, the feasible means form the interval $I=[\max(b,c_0/a_1),\min(1,c_1/a_0)]$. An empty $I$ rules out exact balance under the mass cap for the given reading intervals.

In the coordinate $x=e^{-hy}$, dividing the thermal weights by the first reading gives a probability distribution of mean $m$. Jensen’s inequality and the secant of the convex function $x^{-p}$ on $[b,1]$ give the largest absolute gap at $v$ as $A g(m)$, where $k=(b^{-p}-1)/(1-b)$ and $g(m)=1+k(1-m)-m^{-p}$. The single node $m$ and the distribution on $b,1$ with the same mean attain the lower and upper readings. At fixed $m$, the largest available first reading is $\min(a_1,c_1/m)$, so it suffices to maximize $\min(a_1,c_1/m)g(m)$.

Let $r=c_1/a_1$. The objective is proportional to $g$ to the left of $r$ and to $g/m$ to the right. Differentiation gives their peaks at $t=(p/k)^{1/(p+1)}$ and $s=((p+1)/(1+k))^{1/p}$, respectively, with $b<s<t<1$. Indeed $g$ vanishes at $b,1$ and is positive between them, and the derivative of $g/m$ at $t$ is $-g(t)/t^2<0$. Clip $r$ to $[s,t]$ and then to $I$ to obtain the maximizing mean $m_*$. The sharp gap is

$$
D_*=\min(a_1,c_1/m_*)\,g(m_*).
$$

Swapping the towers reverses the sign of the difference. Mixing the two endpoint distributions at the same maximizing $(A,B)$ realizes every signed difference in $[-D_*,D_*]$. For example, take $(v,u_0,u_1)=(1,2,3)$, $b=1/4$, $A\in[1,12]$ and $B\in[2,3]$. The rectangle’s only feasible corner $(12,3)$ gives zero gap. At the maximizing readings $(15/2,3)$, the two towers give $75/4$ and $51/2$ at $v$, a gap of $27/4$.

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

**Two readings with balance tolerances (hand derivation, `ARGUED`).** Let both positive real-weight spectra satisfy $0\le y\le Y$, with $0<Y<\infty$. Each reading $A_\pm=S_\pm(u_0)$ or $B_\pm=S_\pm(u_1)$ lies in its own strictly positive closed interval, and each difference between the two towers obeys a specified absolute tolerance. To test an earlier reading, take $0<v<u_0<u_1$ and set $h=u_1-u_0$, $b=e^{-hY}$ and $p=(u_0-v)/h$. In the coordinate $x=e^{-hy}$, multiply the spectral weights by $e^{-u_0y}$. The readings $A,B,S(v)$ are then the total heat weight, the first moment and the $x^{-p}$ moment. Add $bA_\pm\le B_\pm\le A_\pm$ to the reading constraints to obtain a compact polytope $P$. Each reading pair in it is realized by weight $A$ at the single node $B/A$.

For fixed readings, convexity of $x^{-p}$ gives the lower bound $A(B/A)^{-p}$ and the endpoint chord gives the upper bound $(1+k)A-kB$, where $k=(b^{-p}-1)/(1-b)$. A single heat node attains the lower bound and a heat spectrum supported on $b,1$ attains the upper bound. The upper endpoint of $S_+(v)-S_-(v)$ is therefore

$$
\max_{P}\bigl[(1+k)A_+-kB_+-A_-(B_-/A_-)^{-p}\bigr].
$$

Exchange the towers and negate the result to get the lower endpoint. Mixing the two extremizing pairs of spectra realizes every intermediate value. To find the upper endpoint, fix the ratio $m=B_-/A_-$ at any maximizer. The objective becomes affine on the section $B_-=mA_-$ and attains its maximum at a vertex of that section. Every such vertex lies on a vertex or edge of $P$. In the relative interior of a face of dimension at least two, a point could move a short distance in both directions along the face while staying in the section. Thus the vertices and edges suffice for the sharp bound.

Take $(v,u_0,u_1)=(1,2,3)$ and $b=1/4$. Give $(A_+,B_+,A_-,B_-)$ the respective windows $[3,12],[3,4],[2,8],[1,2]$ and the two tolerances $(1,2)$. Since $A_+\le A_-+1$, $B_+\ge3$ and $B_-\le2$, the objective is at most $11/2-(A_--5)^2/2$. It reaches $11/2$ only at $(6,3,5,2)$, in the relative interior of an edge. The plus tower has heat weights $4,2$ at $1/4,1$ and the minus tower has weight $5$ at $2/5$. Their earlier readings are $18$ and $25/2$. A measured signed gap above $11/2$ rules out these reading windows, tolerances and mass cap jointly under the positive-spectrum assumption.

### Threshold conditions for the plus tower’s fourth heat trace {#sec-ou-appa-heat-fourth-threshold}

In a conditional experiment, two positive real-weight towers share $S_0$. Set $z=17x\in[2,17]$, with means $5$ and $9/2$ for the plus and minus towers. Let their second moments be $Q,q$ with $Q\in[54,217/4]$, $q\in[89/4,45/2]$, and $|Q-q|\le65/2$. Both towers use the same event $z>3$ or $z\ge3$, with probabilities $p_+,p_-$ and deficit $\eta=1/6-p_++p_-$. The supremum of the plus fourth heat trace divided by $S_0$ equals $53981/314432$ precisely for $\eta\in[115/231,461/462]$. The strict convention attains the bound on the closed interval. The inclusive convention attains it on $(115/231,461/462]$ and approaches it at the left endpoint with finite spectra at exactly that deficit.

Put $a=41/16$ and $R(z)=(17-z)(z-a)^2$. Expansion at plus mean $5$ gives
$$
\frac{53981}{64}-E_+z^3
=(17+2a)(217/4-Q)+E_+R(z).
$$
Both terms are nonnegative. Equality requires plus weights $64/77,13/77$ at $a,17$, respectively, so $p_+=13/77$. For the minus event indicator $J$, the bound $1-J(z)\le(z-6)^2/9$ integrates to $1-p_-\le(q-18)/9\le1/2$. Equal weights at $3,6$ attain $p_-=1/2$ for the strict event. For the inclusive event the indicator bound has equality only at $6$, which conflicts with the minus mean $9/2$, so $p_->1/2$. The minus law with weights $625/634,9/634$ at $108/25,17$ gives $p_-=1$. Both minus laws have second moment $45/2$. Convex mixtures fill the strict probability interval.

For the inclusive event, move the minus node at $3$ to $3-e$. Set $D=3/2+e$ and use the other node $9/2+(9/4)/D$ with weight $D^2/(D^2+9/4)$. For small $e>0$ the minus mean and second moment stay fixed and its event probability tends to $1/2$ from above. Mixing with the all-event minus law fills $(1/2,1]$. At the left deficit endpoint, mix a small share of the law at $2,3,17$ with weights $1/3,1/2,1/6$ into the plus law so its event probability rises by exactly $p_--1/2$. This mixture preserves the mean, the second-moment window and the deficit. Letting $e\downarrow0$ gives finite spectra approaching the bound at the fixed deficit.

If the deficit lies a distance $d>0$ from the closed interval, then $|p_+-13/77|\ge d$. For the plus event indicator $J$, comparison on each side of the threshold gives $R(z)\ge[J(z)-(z-a)/(17-a)]^2$. Integrating and using Jensen's inequality gives $53981/64-E_+z^3\ge d^2$. Thus every feasible reading outside the interval falls at least $d^2/4913$ below the plateau in first-trace units.

## A.6.2 Nearby heat traces as the mass cap recedes {#sec-ou-appa-heat-receding-cap}

**Nearby heat traces after three calibrations (hand derivation, ARGUED).** Two balance readings fix $A=S(u_0)>0$ and $m=S(u_0+h)/A\in(0,1)$. Weight the spectrum by $e^{-u_0y}/A$ to obtain a probability with mean $m$ in $x=e^{-hy}$. A squared mass ratio cap $Y$ gives $x\ge b=e^{-hY}$. For $0<p<r_0<u_0/h$, a third reading fixes $\Delta=S(u_0-ph)/A-m^{-p}$. Set $a=r_0-p$. If $b\to0$ with $\Delta/b^a\to c\in(0,\infty)$, take $r=r_0+\xi/|\log b|$. The excess over the one-layer spectrum with the same $A,m$ satisfies

$$
\begin{aligned}
G_b(\xi)&=S(u_0-hr)/A-m^{-r},\\
G_b(\xi)&=e^\xi G_b(0)+O(1/|\log b|).
\end{aligned}
$$

The error is uniform on each fixed bounded interval of $\xi$. The possible limits are $\lambda e^\xi$, and finite spectra with positive real weights realize every $0\le\lambda\le c$. To obtain the restriction, let $D_q(x)$ be the nonnegative remainder after subtracting the tangent to $x^{-q}$ at $m$. Its expectation equals the corresponding normalized excess. Near zero, $D_r/D_p=x^{p-r}(1+O(x^p))$. Away from zero, the ratio is bounded and extends continuously at $m$. With $z=\log(x/b)$ we have $b^a x^{p-r}=e^\xi e^{-az}e^{-\xi z/|\log b|}$, and $ze^{-az}$ is bounded. On integration, the amplitude comes from the calibration remainder weighted by $(b/x)^a$. A two-layer spectrum concentrating that remainder at $x=b$ gives the upper amplitude. A spectrum supported away from zero gives the zero amplitude. Mixing the two preserves all three calibration readings.

For two towers with common $A,m,\Delta$, the trace difference divided by $A$ at $\xi=\log 2$ approaches four times the normalized difference at $\xi=-\log 2$. Take $m=1/2$, $p=1$, $r_0=2$, $u_0=4h$, $b=2^{-16}$ and $\Delta=b$. Give one two-layer tower a heavy node at $b$ and another a heavy node at $1/4$. Choose the lighter nodes and weights to match the calibrations. Clearing a common denominator gives integer multiplicities. At $\xi=\log 2$ their normalized excesses are approximately $2.000122$ and $0.000137$.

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

**One uncertain calibration and the nearby heat-trace interval (hand derivation, `ARGUED`).** Let $q(u)=S(u)/S(u_0)$, with $S(u_0)>0$ fixed and squared mass ratios $0\le y\le Y$ for spectra with positive real weights. Keep the other calibrations fixed. At a selected $\sigma>u_0$, widen the central reading $m=q(\sigma)$ to $[m-\varepsilon,m+\varepsilon]$. Suppose $m+\delta$ is feasible for every $|\delta|\le\eta$, with $\eta>0$. Such an $\eta$ exists when the normalized moment vector lies in the interior of the feasible set. Let $\Delta$ be the largest minus the smallest slope $q'(\sigma)$ when the central reading is exact, and let $W_\varepsilon(t)$ be the width of the feasible reading interval at $\sigma+t$.

If $\sigma+t\ge u_0$, $0\le\varepsilon\le\eta/2$ and $2Y|t|<\eta$, the upper reading is attained at $q(\sigma)=m+\varepsilon$ and the lower reading at $q(\sigma)=m-\varepsilon$. The width obeys

$$
\left|W_\varepsilon(t)-2\varepsilon-\Delta |t|\right|
\le \frac{4Y}{\eta}\varepsilon |t|+\frac{Y^2t^2}{2}.
$$

First fix $q(\sigma)=m+\delta$. Normalizing the thermal weights at the first scale gives probability measures on the compact interval $[0,Y]$, so the extrema are attained. Mixing spectra at different $\delta$ makes the upper endpoint of $q(\sigma+t)-q(\sigma)$ concave in $\delta$ and the lower endpoint convex. Since $-Y\le q'(u)\le0$ for $u\ge u_0$, both functions take values in one interval of length at most $Y|t|$. Comparing their secant slopes with secants extending to $\pm\eta$ bounds their Lipschitz constants on $[-\eta/2,\eta/2]$ by $2Y|t|/\eta$. Adding back $m+\delta$ makes both endpoints strictly increasing. Moving the upper endpoint from the center to $\varepsilon$ and the lower endpoint to $-\varepsilon$ incurs a combined residual error of at most $4Y\varepsilon|t|/\eta$.

At the central reading, $0\le q''(u)\le Y^2$. Replacing each curve by its tangent therefore shifts the upper and lower reading extrema by remainders between $0$ and $Y^2t^2/2$. Their difference has absolute value at most $Y^2t^2/2$. The tangent readings span exactly $\Delta|t|$. If $\Delta>0$, then at $|t|=2\varepsilon/\Delta$ the reading tolerance and the cutoff displacement make equal first-order contributions to the width.

**Extrapolation with uncertainty in the common readings (hand derivation).** Take two spectra with positive real weights and squared mass ratios $0\le y\le Y$ that balance exactly at $u_0<u_1$. The common readings are known only to lie in positive intervals $A=S(u_0)\in[a_0,a_1]$ and $B=S(u_1)\in[c_0,c_1]$. Test an extra reading at $0<v<u_0$. Set $h=u_1-u_0$, $p=(u_0-v)/h$, $b=e^{-hY}$ and $m=B/A$. If $Y=0$, both spectra are massless and the gap is zero whenever the readings are feasible. If $Y>0$, the feasible means form the interval $I=[\max(b,c_0/a_1),\min(1,c_1/a_0)]$. An empty $I$ rules out exact balance under the mass cap for the given reading intervals.

In the coordinate $x=e^{-hy}$, dividing the thermal weights by the first reading gives a probability distribution of mean $m$. Jensen’s inequality and the secant of the convex function $x^{-p}$ on $[b,1]$ give the largest absolute gap at $v$ as $A g(m)$, where $k=(b^{-p}-1)/(1-b)$ and $g(m)=1+k(1-m)-m^{-p}$. The single node $m$ and the distribution on $b,1$ with the same mean attain the lower and upper readings. At fixed $m$, the largest available first reading is $\min(a_1,c_1/m)$, so it suffices to maximize $\min(a_1,c_1/m)g(m)$.

Let $r=c_1/a_1$. The objective is proportional to $g$ to the left of $r$ and to $g/m$ to the right. Differentiation gives their peaks at $t=(p/k)^{1/(p+1)}$ and $s=((p+1)/(1+k))^{1/p}$, respectively, with $b<s<t<1$. Indeed $g$ vanishes at $b,1$ and is positive between them, and the derivative of $g/m$ at $t$ is $-g(t)/t^2<0$. Clip $r$ to $[s,t]$ and then to $I$ to obtain the maximizing mean $m_*$. The sharp gap is

$$
D_*=\min(a_1,c_1/m_*)\,g(m_*).
$$

Swapping the towers reverses the sign of the difference. Mixing the two endpoint distributions at the same maximizing $(A,B)$ realizes every signed difference in $[-D_*,D_*]$. For example, take $(v,u_0,u_1)=(1,2,3)$, $b=1/4$, $A\in[1,12]$ and $B\in[2,3]$. The rectangle’s only feasible corner $(12,3)$ gives zero gap. At the maximizing readings $(15/2,3)$, the two towers give $75/4$ and $51/2$ at $v$, a gap of $27/4$.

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

## A.6.3 Quadratic correction at two cap endpoints {#sec-ou-appa-heat-tied-endpoints}

Let a spectral measure $\rho$ have fixed positive real weights and squared mass ratios $0\le y\le Y$. Write $S(u)=\int e^{-uy}\,\mathrm d\rho(y)$ and take $h,u_0>0$ and $A=S(u_0)>0$. Tilt the weights by $e^{-u_0y}/A$ and change variables to $x=e^{-hy}$ to get a probability measure $\nu$ on $[b,1]$, where $b=e^{-hY}$. Two readings fix $A$ and $m=E_\nu x=S(u_0+h)/A$, hence the expectation of any affine probe. For $b<m<1$, compare two-point laws straddling $m$ with the law concentrated at $m$. If every such pair gives the same probe reading, the secant slopes from $m$ to all points on either side agree, so the probe is affine.

**Hand derivation (`ARGUED`).** Let $f,g$ be twice continuously differentiable, with $g''>0$. Write $C_k$ for the endpoint chord of $k$ on $[b,1]$ and $H_k=C_k-k$. A third calibration fixes the deficit $\delta=E_\nu H_g$. At $\delta=0$, strict convexity confines the thermal weight to the two endpoints and the mean fixes their weights $\lambda_b=(1-m)/(1-b)$ and $\lambda_1=(m-b)/(1-b)$. Suppose the continuously extended ratio $R=H_f/H_g$ attains its minimum $r$ exactly at both endpoints. Let $k_i,d_i$ be the inward slopes of $H_g,R$ at endpoint $i$, respectively, and assume both are positive. Put $K=\sum_{i=b,1}\lambda_i k_i/d_i$. As the deficit tends to zero, the sharp upper bound for the probe expectation is

$$
U(\delta)=C_f(m)-r\delta-\frac{\delta^2}{K}+o(\delta^2).
$$

For any family of spectra whose probe expectation is within $o(\delta^2)$ of this bound, the normalized deficit measure $H_g\,\mathrm d\nu/\delta$ converges weakly to the endpoint law with weight $\lambda_i k_i/(d_iK)$ at $i$.

On the interior, put $W=H_g/(R-r)$ and set $W(i)=k_i/d_i$ to obtain a continuous positive function $W$. Completing the square gives the loss $J$ from the linear bound.

$$
J=E_\nu(H_g^2/W)=\frac{\delta^2}{E_\nu W}
  +E_\nu\!\left[\frac{(H_g-\delta W/E_\nu W)^2}{W}\right].
$$

By compactness and uniqueness of the endpoint law at zero deficit, $E_\nu W\to K$ for all calibrated spectra as $\delta\downarrow0$. To achieve the quadratic coefficient, move the endpoint atoms inward by $s/d_i$ and fit their weights to the mean. To second order, the Taylor product of $H_g(x_i)=k_i s/d_i+O(s^2)$ and $R(x_i)-r=s+o(s)$ gives the loss at the moved node $x_i$. With weights tending to $\lambda_i$, the deficit is $Ks+o(s)$ and the loss is $Ks^2+o(s^2)$. The deficit as a function of $s$ is continuously differentiable with derivative $K>0$ at zero, so this construction matches every sufficiently small positive deficit. For asymptotically optimal spectra the residual square is $o(\delta^2)$. Cauchy–Schwarz gives $E_\nu|H_g/\delta-W/E_\nu W|\to0$ and hence the stated deficit weights.

### An exact case with a heat-trace test

For $g=x^2$, the remainder is $H_g=(x-b)(1-x)$. Take any positive affine function $W$ and set $f=-H_g^2/W$. Since $E_\nu W=W(m)$, the exact upper bound is $-\delta^2/W(m)$ throughout $0\le\delta\le H_g(m)$. The equality law is supported at the roots of $H_g=\delta W/W(m)$ with weights set by the mean. The roots straddle $m$ and the coincident case gives the point law at $m$.

For $b=1/4$, $m=1/2$, $W=1$, $\delta=5/64$, and $u_0=h$, take integer counts $3458,494$ at $x=3/8,7/8$ in one tower, and $3584,273$ at $x=13/32,1$ in another. The first tower attains the bound. Both have readings $1729,1729/2,32851/64$ at $h,2h,3h$. Expanding $-H_g^2$ leaves the measurable combination $2(1+b)S(4h)-S(5h)$ after the terms fixed by the three calibrations. This combination differs by $129675/65536$ between the two towers. With exact calibrations, an absolute measurement error below $129675/131072$ in the combination allows a midpoint test to distinguish the towers.

## A.6.4 Cubic correction at the cap endpoints {#sec-ou-appa-heat-cubic-endpoints}

**Hand derivation (ARGUED).** Retain the finite mass cap, positive real spectral weights and $b<m<1$. Take $g''>0$. Suppose $R=H_f/H_g$ extends continuously to both endpoints, attains its minimum $r$ only there, and satisfies $R-r=d_i t^2+o(t^2)$ at inward distance $t$ from endpoint $i$, with $d_i>0$. Let $k_i>0$ be the inward slope of $H_g$ at the endpoint and $\lambda_i$ its thermal weight at zero deficit. Put $K=\sum_{i=b,1}\lambda_i k_i/\sqrt{d_i}$. With the deficit $\delta=E_\nu H_g$ fixed by the third reading, the sharp upper bound for the new probe expectation satisfies

$$
U(\delta)=C_f(m)-r\delta-\frac{\delta^3}{K^2}+o(\delta^3).
$$

For every family of spectra whose expectation is within $o(\delta^3)$ of the sharp upper bound, the normalized deficit measure $H_g\,\mathrm d\nu/\delta$ converges weakly to the probability law on the two endpoints with weights $\lambda_i k_i/(K\sqrt{d_i})$ at endpoint $i$.

Set $W=H_g/\sqrt{R-r}$ in the interior and $W(i)=k_i/\sqrt{d_i}$ to obtain a continuous positive function. Put $z=H_g/W$ and $a=\delta/E_\nu W$. The loss $J$ from the linear bound satisfies the identity

$$
J=E_\nu(H_g^3/W^2)
=\frac{\delta^3}{(E_\nu W)^2}
+E_\nu[W(z-a)^2(z+2a)].
$$

The residual is nonnegative since $z\ge0$ and $a>0$. Compactness and uniqueness of the zero-deficit endpoint law give $E_\nu W\to K$. To attain the cubic coefficient, move the two endpoint atoms inward by $s/\sqrt{d_i}$ and determine their weights from the fixed mean. Both nodes then satisfy $z=s+o(s)$, giving deficit $Ks+o(s)$ and loss $Ks^3+o(s^3)$. The deficit varies continuously with $s$, so every sufficiently small positive deficit can be matched exactly. For asymptotically optimal spectra the residual is $o(\delta^3)$. Using $z+2a\ge2a$ yields $E_\nu[W(z-a)^2]=o(\delta^2)$, and Cauchy–Schwarz gives $E_\nu|H_g/\delta-W/E_\nu W|=o(1)$, proving the deficit allocation.

### Endpoint minima of different orders {#sec-ou-appa-heat-mixed-endpoints}

Suppose $R$ still attains its minimum $r$ only at the two endpoints, with $R-r=d_\ell t+o(t)$ inward from endpoint $\ell$ and $R-r=d_qt^2+o(t^2)$ inward from the other endpoint $q$, where $d_\ell,d_q>0$. Set $z=\sqrt{R-r}$ and extend $W$ continuously by $W(\ell)=0$ and $W(q)=k_q/\sqrt{d_q}$. Then $Wz=H_g$ and the loss has the form $J=E_\nu(Wz^3)$, so the same identity applies. Now $E_\nu W\to\lambda_q k_q/\sqrt{d_q}$ and the sharp upper bound is

$$
U(\delta)=C_f(m)-r\delta-\frac{d_q}{(\lambda_q k_q)^2}\delta^3+o(\delta^3).
$$

To attain this coefficient, keep the atom at $\ell$, move the atom at $q$ inward by $t$, and adjust the weights to preserve the mean. Then $\delta=\lambda_q k_qt+o(t)$ and $J=\delta(d_qt^2+o(t^2))$. Continuous motion matches every sufficiently small deficit exactly. If a family's loss is within $o(\delta^3)$ of the minimum, the same residual estimate gives $E_\nu|H_g/\delta-W/E_\nu W|=o(1)$. Since $W(\ell)=0$ removes the weight of the zero-deficit law at $\ell$, the normalized deficit converges weakly to unit mass at $q$.

Take $g=x^2$, write $L=1-b$, and let $s$ be distance from $\ell$, with $D=E_\nu s$. Then $H_g=s(L-s)$. For the probe $f=-s^2(L-s)^3$, we have $r=0$ and $W=\sqrt{s}$. The inequality $(\sqrt{s/L}-s/L)^2\le s(L-s)/L^2$ and Cauchy–Schwarz give $E_\nu W\le(D+\sqrt{\delta})/\sqrt L$. Moving only $q$ gives a feasible spectrum supported on $s=0,L-\delta/D$. The minimum loss $J_*(\delta)$ for $0<\delta\le D(L-D)$ therefore satisfies

$$
\frac{L\delta^3}{(D+\sqrt{\delta})^2}
\le J_*(\delta)
\le\frac{L\delta^3}{D^2}\left(1-\frac{\delta}{DL}\right).
$$

For example, take $b=1/4$, $m=1/2$, $\ell=b$, $u_0=h$, and $\delta=1/32$. Use integer multiplicities $924,176$ at $x=1/4,7/8$ or $896,105$ at $x=5/16,1$. Both spectra give $385,385/2,4235/32$ at $h,2h,3h$. Expanding the probe leaves terms of degrees zero through two fixed by the calibrations. The remaining terms give the observable

$$
\frac{73}{16}S(4h)-\frac72 S(5h)+S(6h).
$$

The first spectrum gives a value larger by $31185/131072$. With exact calibrations, an absolute error below $31185/262144$ in the combination lets a midpoint test distinguish the two spectra.

**Exact extremum for the mixed-order probe (hand derivation).** Keep $L,D$ fixed and put $P(s)=s^2(L-s)^3$. For $0<\delta<D(L-D)$, let $w$ be the positive solution of $\delta=Dw+3w^2/2$ and put $p=3w^2/2$. The unique optimal spectrum uses the roots $a<D<c$ of $q(s)=s^2-(L-w)s+p$, with weights $(c-D)/(c-a)$ and $(D-a)/(c-a)$. Both roots lie within the mass cap because $q(0),q(L)>0$ and $q(D)=\delta-D(L-D)<0$. This two-point law has $E_\nu q=0$, so $E_\nu s^2=LD-\delta$ and all three readings match exactly.

Subtracting $(L+2w-s)q(s)^2$ from $P$ leaves a quadratic $H$. The terms of degrees five and four cancel since the root sum is $L-w$. The cubic terms cancel because $2p=3w^2$. The remainder is nonnegative for $0\le s\le L$ and vanishes only at the two roots. Thus the calibration fixes $J_*(\delta)=E_\nu H$, and only the two-point law above attains it. Zero deficit forces the endpoint law, while the maximum deficit $D(L-D)$ forces a single layer at $s=D$.

Moving only the quadratic endpoint gives the law on $0,v$, where $v=L-\delta/D$, with loss $J_0=\delta^3v/D^2$. Since $q(v)=p(1-v/D)$, integrating the remainder against this comparison law gives

$$
J_0-J_*=
\left(1-\frac Dv\right)(L+2w)p^2+
\frac Dv(L+2w-v)p^2(1-v/D)^2.
$$

As $\delta\downarrow0$, we have $w=\delta/D+O(\delta^2)$ and $L+2w-v=3w+p/D$. The fourth-order improvement is

$$
J_0-J_*=\frac{9(L-D)}{4D^4}\delta^4+O(\delta^5).
$$

The node at the linear end moves inward by $a=p/c=3\delta^2/(2LD^2)+O(\delta^3)$ and contributes $3(L-D)\delta^2/(2LD^2)+O(\delta^3)$ of the calibration deficit.

Take $b=7/16$, $s=x-b$, $D=1/4$, $u_0=h$ and $\delta=7/128$. The optimal spectrum has integer multiplicities $20020,18480$ at $x=1/2,13/16$. The spectrum moving only the quadratic endpoint has multiplicities $15600,23296$ at $x=7/16,25/32$. Both give $25025,275275/16,3178175/256$ at $h,2h,3h$. The three readings fix the probe's terms of degrees zero through two, leaving the combination

$$
\frac{1489}{256}S(4h)-\frac{31}{8}S(5h)+S(6h).
$$

The optimum gives a value larger by $15540525/4194304$. With exact calibrations, an absolute contrast error below $15540525/8388608$ allows a midpoint test to distinguish the two spectra.

### Sharp lower bound for the same probe {#sec-ou-appa-heat-mixed-lower}

**Hand derivation (ARGUED).** Keep the finite mass cap and three exact heat readings. Set $z=s/L$, $d=D/L$, $e=\delta/L^2$, and write $p(z)=z^2(1-z)^3$. The minimum probe expectation is $-L^5$ times the maximum of $E_\nu p$. The three heat readings fix $E_\nu z=d$ and $E_\nu z^2=d-e$, so they fix the expectation of every quadratic.

Start with the quadratic majorant $(4/27)z(1-z)$. Its difference from $p$ is

$$
z(1-z)(z-1/3)^2(4/3-z).
$$

Equality restricts the spectrum to $0,1/3,1$, with thermal weights $1-d-3e,9e/2,d-3e/2$ in that order. These weights are nonnegative exactly when $0\le e\le\min\{2d/3,(1-d)/3\}$, giving the maximum $4e/27$.

Above this range, if $d<1/3$, take the nodes $0,t$ with $t=1-e/d$. If $d>1/3$ and $e\le 2(1-d)/3$, take the nodes $t,1$ with $t=e/(1-d)$. Any two nodes $a<c$ have thermal weights $(c-d)/(c-a)$ and $(d-a)/(c-a)$. Both choices give the required second moment. The nonnegative residuals to add to $p$ for the two quadratic majorants are

$$
\begin{aligned}
R_0(z)&=z(z-t)^2\bigl[z^2+(2t-3)z+3(1-t)^2\bigr],\\
R_1(z)&=v(v-u)^2\bigl[-v^2+(2-2u)v+(1-u)(3u-1)\bigr],
\qquad v=1-z,\quad u=1-t .
\end{aligned}
$$

The first bracket decreases on $[0,1]$ to $(1-t)(1-3t)$ at $z=1$. The second is concave and both endpoint values $(1-u)(3u-1)$ and $u(2-3u)$ are nonnegative since $1/3\le u\le 2/3$. Expansion cancels the terms of degrees five, four and three in $p+R_i$. Continuing $t$ past $2/3$ makes $R_1$ negative just inside $z=1$.

If $d>2/3$ and $2(1-d)/3<e<d(1-d)$, both nodes enter the interior. Set

$$
w=\frac{d+\sqrt{d^2+6e}}{3},\qquad q(z)=z^2-(1+w)z+3w^2/2 .
$$

Here $w>2/3$. Since $q(0)>0$, $q(1)=w(3w/2-1)>0$, and $q(d)=e-d(1-d)<0$, the roots lie in $(0,1)$ and straddle $d$. The law of mean $d$ on these roots has $E_\nu q=0$, giving the prescribed second moment. Adding $(z+2w-1)q(z)^2$ to $p$ gives a quadratic majorant by cancellation of the three highest powers. Its residual vanishes only at the two roots. At the join $w=2/3$ the nodes are $2/3,1$. The residual zeros and three readings give a unique equality law in each range. At the largest deficit $e=d(1-d)$, zero variance forces the single node $d$.

For the same mass cap, mean and deficit as in the previous example, use the common first reading $12285$. The lower spectrum has counts $1040,15288,2275$ at $x=7/16,5/8,1$. The upper spectrum has counts $9828,9072$ at $x=1/2,13/16$. Both give $12285,135135/16,1560195/256$ at $h,2h,3h$. The sharp interval for the previous example's combination of the three later traces is

$$
[2055980745/131072,\ 4114185075/262144].
$$

Its width is $2223585/262144$. Convex mixtures of the two spectra keep the three calibrations and attain every prediction in the interval with positive real weights. A measured combination outside the interval excludes this fixed-positive-weight model with the stated mass cap.

### Gain when both support points enter the interior {#sec-ou-appa-heat-contact-gain}

**Hand derivation (ARGUED).** Keep the finite mass cap, fixed positive spectral weights and three exact heat readings. Take $d>2/3$ and write $a=1-d$, $B=2-d$, $e_*=2a/3$. Throughout $e_*\le e\le da$, the law on $t=e/a$ and $1$ still satisfies the calibrations. Let $G$ be the gain in the maximum of $E_\nu p$ over that law when both support points may enter the interior. The sharp lower bound for the original probe decreases by $L^5G$.

The endpoint law has thermal weights $a/(1-t),(d-t)/(1-t)$ and satisfies $E_\nu q=0$, so $q(t)=-(d-t)q(1)/a$. The previous quadratic majorant is tight on the optimal law. Thus $G$ is the expectation of $(z+2w-1)q(z)^2$ on the endpoint law. Substituting the weights and cancelling $1-t$ gives

$$
G=\frac{d-t}{a}(2w-d+t)q(1)^2.
$$

Set $\eta=e-e_*$ and $k=w-2/3$. The equation for $w$ gives $\eta=k(B+3k/2)$ and $q(1)=k(1+3k/2)$. At fixed $d$, as $\eta$ tends to zero from above,

$$
G=\frac{d-2/3}{(1-d)(2-d)}\eta^2+O(\eta^3).
$$

Now set $\varepsilon=d-2/3$ and $\theta=\eta/(a\varepsilon)$. Then $d-t=\varepsilon(1-\theta)$. The exact factorization becomes

$$
G=\frac{a}{B}\theta^2(1-\theta)\varepsilon^3
\left(\frac{1+3k/2}{1+3k/(2B)}\right)^2
\left(1+\frac{2k+\theta\varepsilon}{B}\right).
$$

Since $B>1$ and $0\le k\le\varepsilon/3$, the last two factors have product between $1$ and $(1+\varepsilon/2)^2(1+5\varepsilon/3)$, which is at most $1+4\varepsilon$. Also $1-3\varepsilon\le 4a/B\le1$. The relative error from the leading term $\theta^2(1-\theta)\varepsilon^3/4$ is therefore between $-3\varepsilon$ and $4\varepsilon$ throughout $0<\theta<1$. At $\theta=0$ one has $q(1)=0$, and at $\theta=1$ one has $t=d$. The gain vanishes at both endpoints.

Take $b=1/2$, $s=x-b$, $u_0=h$, $d=4/5$ and $e=192/1225$. The interior spectrum has integer multiplicities $43450036,10051874$ at $x=31/35,67/70$. The spectrum retaining the endpoint has multiplicities $49868770,3630596$ at $x=437/490,1$. Both read $48105397,432948573/10,191122742281/4900$ at $h,2h,3h$. Expanding the terms of degree three and above in the probe gives the combination

$$
\frac{25}{4}S(4h)-4S(5h)+S(6h).
$$

The interior spectrum gives a value smaller by $1149911409888/18015003125$. With the first three readings exact, a contrast error smaller than $574955704944/18015003125$ permits a midpoint test of the two spectra.

### Largest gain when both support points move {#sec-ou-appa-heat-peak-gain}

**Hand derivation (ARGUED).** Fix the first two readings, which fix the first heat trace and the thermal mean $d$, and vary the third reading over $0\le\theta\le1$. The gain vanishes at both ends and is positive inside. Apart from the constant $\varepsilon/a$, it is the product of $1-\theta$, $B+2k+\theta\varepsilon$ and $[k(1+3k/2)]^2$. The equation $k(B+3k/2)=a\varepsilon\theta$ makes $k$ increasing and concave. Taking logarithms gives concave terms, including the strictly concave $\log(1-\theta)$. Thus each $0<\varepsilon<1/3$ has a unique maximizer $\theta_*$. The last two factors of the previous section's factorization are increasing, with the last strictly increasing, so $\theta_*>2/3$.

As $\varepsilon$ tends to zero, $k=\theta\varepsilon/4+O(\varepsilon^2)$. Substitution in the factorization gives

$$
\frac{4G}{\varepsilon^3}
=\theta^2(1-\theta)\left[1+\left(-\frac94+\frac{21\theta}{16}\right)\varepsilon
+O(\varepsilon^2)\right].
$$

The implicit equation for $k$ is analytic near $\varepsilon=0$, so the expansion can be differentiated in $\theta$. Set $f(\theta)=\theta^2(1-\theta)$, with $f'(2/3)=0$ and $f''(2/3)=-2$. The first correction from the stationary equation is $-f(2/3)(21/16)/f''(2/3)=7/72$. At $\theta=2/3$, after removing $\theta^2(1-\theta)\varepsilon^3/4$, the three factors have first-order coefficients $-9/4,1/8,3/4$ and second-order coefficients $-27/16,-155/256,-3/64$, respectively. Multiplication gives the second-order coefficient $-1079/256$. The shift of the stationary point adds $49/768$. Thus

$$
\begin{aligned}
\theta_*&=\frac23+\frac7{72}\varepsilon+O(\varepsilon^2),\\
G_*&=\frac{\varepsilon^3}{27}
\left(1-\frac{11}{8}\varepsilon-\frac{797}{192}\varepsilon^2+O(\varepsilon^3)\right).
\end{aligned}
$$

For example, at $\varepsilon=1/20$, rational bisection on the derivative gives $\theta_*\approx0.6711469695$ and $G_*\approx0.000004262126$. Set $b=1/2$ and $u_0=h$, and calibrate the third reading at this maximum. The optimal spectrum with both support points inside and the spectrum retaining the endpoint differ by $G_*/32\approx0.0000001331914$ in the previous section's heat-trace combination divided by $S(h)$. These values apply to the three stated calibrations and the fixed positive-weight spectral model.

With a bound on the error in the third reading, the gain must hold throughout a window. Write the range of true values as $c-\delta\le\theta\le c+\delta$, where $0<\delta<1/2$ and the whole window lies in $[0,1]$. Since $G$ strictly increases before its peak and strictly decreases after it, the minimum over the window occurs at one endpoint. The optimal center $c_\delta$ equalizes the endpoint gains.

$$
G(c_\delta-\delta)=G(c_\delta+\delta).
$$

As the center moves from $\delta$ to $1-\delta$, the right gain minus the left gain changes from positive to negative. Equality requires the window to straddle $\theta_*$. On that region the gain at the left endpoint increases strictly with the center and the gain at the right endpoint decreases strictly, so equality occurs once. Shifting the center further left lowers the left endpoint gain. Shifting it further right lowers the right endpoint gain.

Fix $d$. The difference of the two endpoint gains divided by $2\delta$ has the even analytic extension $G'(c)+\delta^2G'''(c)/6+O(\delta^4)$ at $\delta=0$. At the peak, $G''(\theta_*)<0$ because the second derivative of the logarithm of the gain is strictly negative there. The implicit equation gives the shift of the center. Averaging the equal endpoint gains then gives the loss from the exact-reading peak.

$$
\begin{aligned}
c_\delta&=\theta_*-\frac{G'''(\theta_*)}{6G''(\theta_*)}\delta^2+O(\delta^4),\\
G_*-G(c_\delta-\delta)&=-\frac12G''(\theta_*)\delta^2+O(\delta^4).
\end{aligned}
$$

An absolute error bound $\tau$ in $S(u_0+2h)$ gives $\delta=\tau/[S(u_0)L^2a\varepsilon]$, since $S(u_0+2h)/S(u_0)=b^2+2bLd+L^2(d-e)$. Keep $\varepsilon=1/20$ and take $\delta=1/10$. Rational enclosures give $c_\delta\approx0.6658743036$ and a guaranteed gain of about $3.974215661\times10^{-6}$. Centering the window at the exact-reading peak guarantees about $3.939643885\times10^{-6}$. At any admissible true reading, multiplying the gain by $L^5$ gives the gap in the heat-trace combination divided by $S(u_0)$ between the two spectra.

### An exact case testable with seven heat readings

Take $g=x^2$, $H_g=(x-b)(1-x)$, any positive affine $W$, and $f=-H_g^3/W^2$. Since $E_\nu W=W(m)$, the exact sharp upper bound is $-\delta^3/W(m)^2$ throughout $0\le\delta\le H_g(m)$. Take the law on the two roots of $H_g=\delta W/W(m)$ with weights determined by the mean to attain equality. The roots straddle $m$, with a coincident root giving the point law at $m$.

Take $b=1/4$, $m=1/2$, $W=1$, $u_0=h$, and $\delta=5/64$. The two integer spectra of the preceding section have multiplicities $3458,494$ at $x=3/8,7/8$ and $3584,273$ at $x=13/32,1$, respectively. Both readings at $h,2h,3h$ are $1729,1729/2,32851/64$. Expanding $-H_g^3$, the terms of degrees zero through two are fixed by the three readings, leaving the observable combination

$$
-\frac{245}{64}S(4h)+\frac{87}{16}S(5h)-\frac{15}{4}S(6h)+S(7h).
$$

The first spectrum attains the cubic bound and its combination exceeds the second by $22693125/67108864$. With the three calibrations exact, an absolute measurement error in this combination below $22693125/134217728$ allows a midpoint test to distinguish the two finite spectra.
