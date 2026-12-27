# Readout Loss under Two Moment Constraints

In the gate-timing comparison, the readout is the hinge difference for two thresholds. When an error preserves both ordinary mass and the reciprocal moment, three sites at a time suffice to test the largest loss on a finite carrier with unrestricted signed errors. If the perturbed density must be nonnegative, the baseline limits how much mass can be removed from each site. The three-point test leads to an attained optimization formula for this constrained case on finite carriers.

## A three-point test with two conserved moments

Impose both ordinary-mass and reciprocal-moment conservation on $Q_*=\sum_{x\in S}m_x\delta_x$, where $S$ is a finite set of positive times and each $m_x>0$. Put $u_x=m_x e(x)/x$ and recover the error by $e(x)=xu_x/m_x$. The conditions are $\sum_{x\in S}xu_x=0$ and $\sum_{x\in S}u_x=0$, with budget $\sum_{x\in S}|u_x|\le\rho$. Fix a pair of thresholds and retain the hinge difference $F$. The sharp residual loss is $\rho$ times the maximum of zero and the following expression over all $x<y<z$ in $S$.
$$
\frac12\left|F(y)-\frac{(z-y)F(x)+(y-x)F(z)}{z-x}\right|.
$$
At tolerance $d$, each time gives a strip $|F(x)-a-bx|\le d$ in the affine coefficient plane. On three points, shifting the line through the outer points by half the middle defect attains the least tolerance. Helly's theorem gives a single affine fit from the triple fits. Subtracting it leaves the pairing unchanged. A maximizing triple supports signed weights proportional to $(z-y,-(z-x),y-x)$, which cancel both moments. Scaling these weights and choosing their sign attains the bound. With fewer than three support points the loss is zero. [Helly (1930)](https://doi.org/10.1007/bf01696777) · [Lean sharp two-moment loss](https://github.com/the-omega-institute/trureturing/blob/26f47f5db1c8e85b6dfe10be80532f01fcefc048/D5/S3/Geometry/ProbabilityTransport/JointMomentTripleLoss.lean#L262)

On finitely many positive-mass atoms at positive times, put $h_x=m_xg(x)/x$ for the baseline and keep $u_x=m_xe(x)/x$. The positivity constraint is $h_x+u_x\ge0$ at each site. For a budget $\rho\ge0$, it holds for every budget-feasible signed error with both moments zero exactly when $h_x\ge\rho k_x$ at each site. Here $k_x$ is the maximum normalized depletion at $x$. For a carrier of fewer than three sites, all $k_x$ vanish. For an interior site $k_x=1/2$. At an extreme site $k_x$ is half the span of the other sites divided by the full span. [Lean automatic positivity criterion](https://github.com/the-omega-institute/trureturing/blob/8442fd47809a63c423f2c7c3c4f69810dc3adcc5/D5/S3/Geometry/ProbabilityTransport/JointPositivityRadius.lean#L288)

The depletion at $x$ is the pairing with the negative indicator of $x$. A triple containing $x$ in its middle gives half-defect $1/2$. At the minimum site the largest coefficient uses the second smallest and largest sites, by monotonicity of the endpoint interpolation weight. At the maximum the smallest and second largest sites give the mirror formula. For sites $(1,2,3)$ and baseline $(1/5,1/2,1/4)$ in reciprocal coordinates, the coefficients are $(1/4,1/2,1/4)$ and the exact automatic-positivity budget is $4/5$. At budget one the signed vector $(-1/4,1/2,-1/4)$ preserves both moments and makes the first coordinate negative. Beyond the automatic range, the nonnegative optimization includes the sitewise lower bounds on $u_x$.

For a general finite carrier supported in $[c,s]$ with $c>0$, use an integrable signed density $u$ and recover the error by $e(w)=wu(w)$. The two constraints are $\int u\,dQ_*=\int wu\,dQ_*=0$, and the budget is $\int|u|\,dQ_*\le\rho$. For a continuous readout $F$ and any ordered support triple, let $\Delta$ be the value of the displayed half-defect formula. If $0\le d<\Delta$ and $\rho>0$, there is an error with $\int uF\,dQ_*>\rho d$. [Lean strict lower witness](https://github.com/the-omega-institute/trureturing/blob/b625a7aa9fa4750cc0715791de9ad3849451de89/D5/S3/Geometry/ProbabilityTransport/JointMomentLocalization.lean#L227)

Normalize the indicators of small positive-mass neighborhoods of the three points to have integral one. Write their time means as $a<b<k$. Multiply the coefficient vector $(k-b,-(k-a),b-a)$ by $\rho/[2(k-a)]$ and use these coefficients to mix the normalized indicators. Their sum and their time-weighted sum vanish. The scaled absolute sum is $\rho$, which bounds the integral of the absolute density. As the neighborhoods shrink, both the time means and the readout means converge to the corresponding point values. Choose the overall sign so the pairing is nonnegative. The strict inequality then holds for sufficiently small neighborhoods.

For Lebesgue measure on $[1,3]$ and $F(w)=|w-2|$, the triple $5/4,2,11/4$ has $\Delta=3/8$. At budget one a signed error therefore gives a pairing greater than $1/4$. For each $0\le d<\Delta$, the construction gives a pairing greater than $\rho d$.

On a general finite real measure $Q_*$, let $h$ be an integrable, almost everywhere nonnegative baseline. Suppose the support contains $x<y<z$ and $Q_*(\{y\})=0$. For every $\rho>0$ there is an integrable signed density $u$ with $wu$ integrable, $\int u\,dQ_*=\int wu\,dQ_*=0$ and $\int|u|\,dQ_*\le\rho$, for which $h+u<0$ on a set of positive measure. On positive times take $h=g/w$ and $e=wu$. The two zero integrals express reciprocal-moment and ordinary-mass conservation, and $g+e=w(h+u)$ has the same sign as $h+u$. [Lean failure of automatic nonnegativity](https://github.com/the-omega-institute/trureturing/blob/e565f342913af09cd1463112d52e2b41f266b683/D5/S3/Geometry/ProbabilityTransport/JointAtomlessPositivity.lean#L39)

Choose a ball about $y$ that excludes $x,z$ and has baseline integral below $\rho/4$. This is possible because the balls shrink to the null singleton and $h$ is integrable. A continuous tent equal to $-1$ at $y$ and zero outside the ball, with values in $[-1,0]$, has triple half-defect $1/2$. The strict pairing construction with $d=1/4$ gives $\int uF\,dQ_*>\rho/4$. If $h+u$ were nonnegative almost everywhere, then $uF\le h|F|$ there, giving a pairing at most the baseline integral over the ball.

For Lebesgue measure restricted to $[1,3]$ and $h=1$, the support points $5/4,2,11/4$ meet the hypotheses. The only budget at which every two-moment perturbation preserves nonnegativity is zero, since zero absolute-integral cost forces $u=0$ almost everywhere. The maximum residual loss with the nonnegativity constraint imposed remains a separate problem.

Infinite support makes the automatic nonnegativity budget zero for every integrable, almost everywhere nonnegative baseline $h$ on a finite real measure $Q_*$. For each $\rho>0$ there is a signed density $u$ with $u$ and $wu$ integrable, $\int u\,dQ_*=\int wu\,dQ_*=0$ and $\int|u|\,dQ_*\le\rho$, such that $h+u$ is negative on positive $Q_*$-measure. [Lean failure on infinite support](https://github.com/the-omega-institute/trureturing/blob/a509ce9740e0ce81a719ff9010664df2c96b5c4e/D5/S3/Geometry/ProbabilityTransport/JointInfiniteSupportPositivity.lean#L78)

Choose $N+2$ ordered support sites with $N\rho/4>\int h\,dQ_*$. Use the extreme chosen sites as anchors and place pairwise disjoint balls around the $N$ interior sites, excluding both anchors. The sum of the baseline integrals on the balls is at most $\int h\,dQ_*$. Some ball has baseline integral below $\rho/4$, so the negative tent there yields the strict pairing contradiction. This applies to purely atomic measures. For example, put mass $2^{-n}$ at each positive integer $n$ and take $h=1$. The positive integer sites all carry mass, and the infimum of the absolute-integral costs of positivity-violating perturbations is zero. At zero budget the signed perturbation vanishes almost everywhere.

The same triple test gives the global bound. Fix a continuous readout $F$, a finite carrier and a positive budget $\rho$. For $d\ge0$, every admissible pairing is at most $\rho d$ exactly when the displayed half-defect is at most $d$ on every ordered support triple. A violating triple gives a strict lower witness. For the upper direction, two distinct support sites constrain the affine coefficients to a compact parallelogram. Each finite family of closed fitting strips intersects it, by adjoining the two sites and applying the finite fit. Compactness gives one affine function on the whole support with residual at most $d$ in absolute value. Subtracting that function preserves the pairing by the two moment constraints. With zero or one support point an exact fit is immediate. [Lean global criterion](https://github.com/the-omega-institute/trureturing/blob/fecb3211cedd48ef737de4a4db4eb4df98f814d5/D5/S3/Geometry/ProbabilityTransport/JointGlobalFit.lean#L82)

Continuity on a compact carrier bounds the triple defects. The supremum of the feasible pairings is $\rho$ times the supremum of zero and the triple half-defects. The uniform-threshold criterion also applies to unbounded support when the signed density and its time and readout products are integrable. For reciprocal-coordinate errors on positive times, use $u=e/w$ and require both products to be integrable. The criterion concerns a fixed readout, such as the hinge difference for a fixed pair of thresholds. Exact attainment and the constraint $g+e\ge0$ use additional conditions.

For a signed density $u$ with zero moments $\int u\,dQ_*=\int wu\,dQ_*=0$ and budget $\int|u|\,dQ_*\le\rho$, an affine bound determines when equality holds. Assume $u$, $wu$ and $uF$ are integrable. Suppose $R(w)=F(w)-a-bw$ satisfies $|R(w)|\le d$ almost everywhere for $d>0$. The two moment constraints give $\int uF\,dQ_*=\int uR\,dQ_*$. Equality at $\rho d$ holds exactly when $\int|u|\,dQ_*=\rho$ and $R=d$ where $u>0$ and $R=-d$ where $u<0$, almost everywhere. Indeed, $d|u|-uR$ is nonnegative and must have integral zero. [Lean equality criterion](https://github.com/the-omega-institute/trureturing/blob/c10331d17b235b6bdfaa8cb75a67b4496db98943/D5/S3/Geometry/ProbabilityTransport/JointMomentAttainment.lean#L20)

For Lebesgue measure on $[1,3]$ and $F(w)=|w-2|$, the constant fit $1/2$ gives an upper bound of $\rho/2$. The support triple $1,2,3$ has half-defect $1/2$, so the strict lower witnesses approach this bound. The contact sets of $|w-2|-1/2$ are $\{1,3\}$ and $\{2\}$, both null. Equality would force $u=0$ almost everywhere and contradict a positive full budget. Thus the supremum is $\rho/2$ and no signed density takes that value for $\rho>0$. [Lean strict lower witness](https://github.com/the-omega-institute/trureturing/blob/b625a7aa9fa4750cc0715791de9ad3849451de89/D5/S3/Geometry/ProbabilityTransport/JointMomentLocalization.lean#L227)

For a positive budget, the contact condition has an equivalent formulation in terms of means. The levels $R=d$ and $R=-d$ must each carry a nonnegative unit density with integrable time product, and the two densities must have the same time mean. The positive and negative parts of an attaining $u$ each integrate to $\rho/2$, by the zero ordinary integral and the full budget. Dividing each part by $\rho/2$ produces the required densities. Conversely, their difference scaled by $\rho/2$ has both moments zero and attains $\rho d$. [Lean matching-mean criterion](https://github.com/the-omega-institute/trureturing/blob/f8ea79b99c8d100952b3fbbcc1d237ba5f5bffd6/D5/S3/Geometry/ProbabilityTransport/JointContactMean.lean#L56)

When $h+u\ge0$ is imposed almost everywhere for a nonnegative baseline $h$, the shared-mean criterion for attaining $\rho d$ has one further condition. The negative contact unit density $n$ must satisfy $(\rho/2)n\le h$ almost everywhere. An attaining perturbation uses the full budget, and the negative part of $u$ cannot exceed $h$. Conversely, with common-mean contact unit densities $p,n$ and this cap, $u=(\rho/2)(p-n)$ has both moments zero and leaves $h+u\ge0$. The absolute residual bound, positive budget, positive tolerance and the integrability conditions for contact densities all still apply. [Lean capped contact criterion](https://github.com/the-omega-institute/trureturing/blob/271a732ca61f67952c7ffcb7e489c4dd5317d536/D5/S3/Geometry/ProbabilityTransport/JointCappedContacts.lean#L23)

For a finite example take counting measure on $\{1,3,4,5\}$ and let $F$ equal $1$ at $3,4$ and $-1$ at $1,5$. The zero affine fit gives $d=1$. Put baseline masses $9/10$ and $1/10$ at $1$ and $5$, and zero at the other two sites. The two contact levels can both realize mean $3$ when the cap is absent. Under the cap, a negative contact mass $\rho/2$ needs at least $\rho/4$ at $5$ because the positive contact mean is at least $3$. The mass available there is $1/10$, so equality requires $\rho\le2/5$. For every positive budget through $2/5$, take $\rho/4$ from each of $1,5$ and move their sum to $3$. For $2/5<\rho\le2$, the total mass at the negative level still covers $\rho/2$, while its feasible time means exclude those of the positive level.

The maximum under the nonnegativity constraint has a closed form on four ordered sites $a<b<c<d$ with baseline capacities $A,D\ge0$ at the endpoints, zero baseline at the interior sites, and readout $(-1,1,1,-1)$. For a nonnegative budget $\rho$ it is attained and equals
$$
2\min\left(\frac{\rho}{2},\,A+D,\,\frac{(d-a)D}{b-a},\,\frac{(d-a)A}{d-c}\right).
$$
The perturbation adds nonnegative masses at $b,c$. The ordinary and first moment constraints force nonnegative removals at $a,d$, with the same total mass $M$ as the additions. If $y$ is the mass removed at $d$, the interior time means require
$$
\frac{(b-a)M}{d-a}\le y\le\frac{(c-a)M}{d-a}.
$$
The capacities add $M-A\le y\le D$. These intervals intersect exactly when $M\le A+D$, $(b-a)M\le(d-a)D$, and $(d-c)M\le(d-a)A$. An intersection point determines endpoint removals $M-y,y$ and a nonnegative allocation between $b,c$ with the same total mass and first moment. At $M=0$ all four allocations vanish. Absolute cost and pairing both equal $2M$, so taking the largest admissible $M$ gives the displayed value. The four-site example above therefore has maximum $\min(\rho,2/5)$, including for budgets beyond the signed equality range. [Lean attained four-site maximum](https://github.com/the-omega-institute/trureturing/blob/d01c2c4daa602ebfcd8dcb47fe4b5a5116d5bdf5/D5/S3/Geometry/ProbabilityTransport/JointFourSiteLoss.lean#L79)

On Lebesgue measure on $[1,5]$, take the continuous readout equal to $+1$ on $[1,2]$ and $-1$ on $[3,4]$, linear on $[2,3]$ and $[4,5]$, with value $+1$ at $5$. The zero affine fit bounds the pairing by $\rho$. The triple $(2,3,5)$ has half-defect $1$, so the strict witnesses approach $\rho$. Both contact levels have positive mass. The $+1$ level is $[1,2]\cup\{5\}$ and any density it carries has time mean at most $2$ because the singleton has zero mass. The $-1$ level is $[3,4]$, with time means at least $3$. The two levels admit no common mean, so the sharp bound is unattained.

## A linear program for capped loss on finite support

Let $t_1<\cdots<t_n$ be distinct sites, with baseline masses $h_i\ge0$ and real readouts $F_i$. On a finite carrier, use the actual mass change $u_i$ at each site, including its carrier weight when the input is a density. Require $\sum_i u_i=\sum_i t_i u_i=0$, $h_i+u_i\ge0$, and absolute cost $\sum_i|u_i|\le\rho$. For each $i<j<k$, include the transfer $v$ with entries
$$
\left(-\frac{t_k-t_j}{t_k-t_i},\ 1,\ -\frac{t_j-t_i}{t_k-t_i}\right)
$$
on those sites and zero elsewhere, and include its reverse $-v$. Assign nonnegative coefficients $\lambda_v$ to these oriented transfers. The attainable pairings are exactly the values of $\sum_v\lambda_v\sum_i F_i v_i$ under
$$
2\sum_v\lambda_v\le\rho,\qquad
\sum_v\lambda_v\max(0,-v_i)\le h_i\quad\text{for every }i.
$$
For $\rho<0$ both feasible sets are empty. For $\rho\ge0$ the coefficient set is nonempty and compact, so the linear program attains its maximum. In this nonnegative-budget range, the only attainable pairing is zero if there are fewer than three sites or the budget is zero.

A nonzero support-minimal direction for the two moments occupies exactly three sites. Two distinct sites force both changes to be zero, and any three sites admit the displayed direction. Its middle component fixes the scale and orientation. Decompose a feasible perturbation into support-minimal directions whose components agree with its sign wherever they are nonzero. Its absolute cost and its removal at each site are sums of the corresponding costs and removals of the directions. Conversely, the signed sum of any feasible coefficients preserves both moments, and the triangle inequality and site caps give a feasible perturbation. These statements use finite support at distinct real times. [Conformal decomposition, Theorem 3](https://arxiv.org/pdf/1512.00267v2) · [Lean finite linear-program equivalence](https://github.com/the-omega-institute/trureturing/blob/7fa79531ac55d68b13c3e4d8742fb368b8806deb/D5/S3/Geometry/ProbabilityTransport/JointCircuitPacking.lean#L354)

At times $(0,1,2,3)$ with baseline $(1,0,0,1)$, readout $(-1,1,1,-1)$ and budget $4$, move one unit to each of $1,2$ using the triples $(0,1,3)$ and $(0,2,3)$. The two sets of barycentric removals add to one unit at each endpoint. The pairing is $4$, the budget upper bound. A feasible single transfer with positive payoff must remove from the two endpoints and add at one of the two interior times. It consumes at least $2/3$ of its coefficient at one endpoint, so its coefficient is at most $3/2$ and its payoff is at most $3$.

## An affine certificate for the maximum

For a finite family of times $t_i$, readouts $F_i$, baseline masses $h_i\ge0$, and budget $\rho\ge0$, the maximum capped pairing also equals the attained minimum
$$
\min_{a,b\in\mathbb R,\ \lambda\ge0,\ g_i\le\lambda\ \forall i}
\left(\lambda\rho+\sum_i h_i\max(0,-g_i-\lambda)\right),
\qquad g_i=F_i-a-bt_i.
$$
The conserved moments give $\sum_i F_i u_i=\sum_i g_i u_i$. At an addition, $g_i\le\lambda$ bounds its contribution by $\lambda|u_i|$. At a removal, its contribution is bounded by $\lambda|u_i|+h_i\max(0,-g_i-\lambda)$ because $-u_i\le h_i$. Thus every feasible triple of certificate parameters gives an upper bound.

To attain the bound, split $u_i=p_i-n_i$ with $p_i,n_i\ge0$, $n_i\le h_i$, and $\sum_i(p_i+n_i)\le\rho$. The positive and negative parts give this representation for every feasible perturbation. Any feasible split gives a perturbation within the absolute-cost budget. Apply finite linear-programming duality with unrestricted multipliers $a,b$ for the two moments, nonnegative $\lambda$ for the budget and nonnegative $z_i$ for the removal caps. The addition and removal inequalities are $g_i\le\lambda$ and $z_i\ge-g_i-\lambda$. Since $h_i\ge0$, choosing the smallest permitted $z_i=\max(0,-g_i-\lambda)$ gives the displayed objective. This argument allows repeated times, with the caps imposed separately on the labelled coordinates. [Finite strong duality](https://arxiv.org/pdf/2409.08119v3) · [Lean equality and attainment](https://github.com/the-omega-institute/trureturing/blob/084bc29764b5dc12042c0be48b4d825e38e4c6a4/D5/S3/Geometry/ProbabilityTransport/JointCappedDual.lean#L219)

For the asymmetric example at times $(1,3,4,5)$, the certificate $(a,b,\lambda)=(0,0,1)$ gives $\rho$. The affine function $t-2$ with $\lambda=0$ gives residuals $(0,0,-1,-4)$ and certificate value $4/10=2/5$. The feasible pairing $\min(\rho,2/5)$ from the four-site calculation matches the smaller bound at every nonnegative budget.

## The optimum at a fixed slope

For a nonempty finite family and a fixed slope $b$, put $r_i=F_i-bt_i$, $R=\max_i r_i$, $d_i=R-r_i$, and $M=\rho/2$. A nonnegative cutoff $\tau$ gives the intercept $a=R-\tau/2$ and budget multiplier $\lambda=\tau/2$. The resulting certificate is
$$
H_b(\tau)=M\tau+\sum_i h_i\max(0,d_i-\tau).
$$
Given any feasible intercept and multiplier at this slope, take $\tau=\max(0,R-a+\lambda)$. Since $R\le a+\lambda$, this cutoff satisfies $\tau\le2\lambda$. Also $d_i-\tau\le a-\lambda-r_i$, so the canonical certificate is at most the original one.

The cutoff minimizes the certificate at the fixed slope exactly when
$$
\sum_{d_i>\tau}h_i\le M,\qquad
\tau=0\quad\text{or}\quad M\le\sum_{d_i\ge\tau}h_i.
$$
The left and right slopes of $H_b$ are $M-\sum_{d_i\ge\tau}h_i$ and $M-\sum_{d_i>\tau}h_i$, respectively, with only the right slope needed at zero. This accounts for tied deficits, zero weights and zero budget. A minimum exists on $[0,\max_i d_i]$ because the cost is continuous and is nondecreasing beyond that interval. Minimizing over slopes with qualifying cutoffs attains the capped two-moment maximum. [Lean cutoff criterion and attained minimum](https://github.com/the-omega-institute/trureturing/blob/ba56bd9292e268d1882648d9de9f0c9c244abee0/D5/S3/Geometry/ProbabilityTransport/JointCappedCutoff.lean#L300)

For deficits $(0,2,5)$ with weights $(7,3,1)$ and $M=2$, the weight above $2$ is $1$ and the weight at or above $2$ is $4$. Below $2$ the strictly higher deficits have weight at least $4$. Above $2$ the deficits at or above the cutoff have weight at most $1$. The unique cutoff is $2$ and its cost is $7$.

## A finite list of candidate slopes

For the same nonempty finite labelled carrier, let $B$ contain zero and each ratio $(F_i-F_j)/(t_i-t_j)$ from a pair with distinct times. The capped primal maximum equals
$$
\min_{b\in B}\min_k H_b(d_k(b)).
$$
For $n$ labels there are at most $1+n(n-1)/2$ candidate slopes. Repeated times can still carry different readouts and separate caps. When all times coincide the list contains only zero.

Start from an attained slope and cutoff. Moving the cutoff down to the largest observed deficit at or below it preserves the strict upper weight and can only increase the inclusive upper weight. A deficit of zero is always available. Choose the closest candidate slope to the attaining slope, then reflect that candidate through the attaining slope. Neither endpoint reverses an ordering of the residual lines. With the maximizing residual label and the cutoff label fixed, the cost is affine on the segment, even if new ties occur at its ends. The two end costs are upper bounds on the primal maximum, and their mean equals that maximum. Both therefore attain it. The argument also covers slopes outside the outermost crossings. [Finite slope and cutoff theorem](https://github.com/the-omega-institute/trureturing/blob/e6dbe7b57aeab303df1c8c98af508d28d2056ce8/D5/S3/Geometry/ProbabilityTransport/JointCappedSlope.lean#L176)

At times $(0,1,2)$ with readouts $(0,3,4)$, capacities $(1,1,1)$ and budget $2$, the candidate slopes are $0,1,2,3$. The minimized cutoff costs at those slopes are $4,2,1,2$. With these capacities and budget, the cost at any fixed slope is minimized by the largest deficit and equals the range of the residuals. For $b<2$, the middle residual exceeds the first by $3-b>1$. For $b>2$, it exceeds the last by $b-1>1$. Thus $2$ is the unique optimal slope. The change $(-1/2,1,-1/2)$ conserves both moments and attains the loss $1$.

## A measure relaxation on compact support

On finite support, an optimal addition can concentrate on individual sites. For general compact support, we can allow such concentration and compare the upper bounds of the two feasible sets. Let the finite reference measure $Q_*$ have compact support $K\subset\mathbb R$. Let $F$ be continuous on $K$ and let the baseline density $h$ be integrable with $h\ge0$ almost everywhere. For a signed density $u$, require
$$
\int u\,dQ_*=\int t u\,dQ_*=0,\qquad h+u\ge0,\qquad
\int |u|\,dQ_*\le\rho.
$$
Require $u$, $tu$ and $Fu$ to be integrable and $h+u\ge0$ to hold almost everywhere. Allow finite nonnegative measures $P,N$ supported on $K$, with $N\le hQ_*$, the same mass at most $\rho/2$, and the same first moment. Then the values $\int Fu\,dQ_*$ and $\int F\,dP-\int F\,dN$ have the same upper bounds over their respective feasible sets. [Lean compact-support equivalence](https://github.com/the-omega-institute/trureturing/blob/416b5b554def706d750218051144aac1e168eb72/D5/S3/Geometry/ProbabilityTransport/JointCappedCompact.lean#L396)

The positive and negative parts of $u$ give an admissible pair. Conversely, keep $N$ fixed. Normalized restrictions to small neighborhoods approximate the time and readout of each support point. The expectation pairs of absolutely continuous probability measures form a convex set. Its closure contains every point's time and readout on the support, so it contains their expectation under the normalized $P$. At an interior mean, mix an approximant with a density whose mean is on the opposite side. The mixing coefficient tends to zero as the approximant's mean tends to the target, so the readout converges while the corrected mean is exact. At an endpoint mean, all the mass is concentrated there. The capped removal already supplies the required absolutely continuous addition. Scale the corrected probability by the common mass and subtract the density of $N$ to obtain a signed density $u$ with both moments zero. The bound $N\le hQ_*$ gives $h+u\ge0$, and the absolute integral is at most the sum of the two masses. The zero-mass case uses the zero density.

With a finite cap measure, a relaxed maximizer always exists for nonnegative budget. Write the cap as $C=N+S$, with $S$ the unused portion. The masses of $P$ and $N$ are bounded by $\rho/2$, and the mass of $S$ is bounded by $C(K)$. The three bounded families of measures on $K$ are compact for weak convergence. Equality of mass and first moment and the equation $N+S=C$ are closed conditions. The zero addition and removal with $S=C$ are feasible. The readout difference is continuous on this compact feasible set, so it attains its maximum. The equivalence above identifies that maximum with the density supremum. [Lean attainment theorem](https://github.com/the-omega-institute/trureturing/blob/4abf93e4c9964160c7df429a9fb27517cfd29103/D5/S3/Geometry/ProbabilityTransport/JointCappedAttainment.lean#L31)

Take Lebesgue measure on $[1,3]$, $h=\mathbf{1}_{[3/2,5/2]}$, $\rho=2$ and $F(t)=(t-2)^2$. In the relaxed problem, place half a unit of addition at each endpoint and remove the full baseline on $[3/2,5/2]$. Both measures have mass $1$ and mean $2$. The added readout is $1$ and the removed readout is $1/12$. Any admissible pair has payoff at most $\int(1-F)\,dN\le\int(1-F)h\,dQ_*=11/12$. In the density problem the first inequality is strict whenever the moved mass is positive, since $F<1$ almost everywhere. The density supremum is therefore $11/12$ and is unattained. For example, put equal amounts of added mass uniformly on the two endpoint intervals of width $0<\delta\le1/2$ and keep the same removal. The value is $11/12-\delta+\delta^2/3$ and tends to the relaxed maximum as $\delta$ decreases to zero.

A cap of infinite mass can remove attainment even when the carrier is compact. Keep $Q_*$ equal to Lebesgue measure on $[1,3]$, $F(t)=(t-2)^2$ and $\rho=2$. Set $h(t)=1/|t-2|$ for $t\ne2$ and $h(2)=0$. Put half a unit of addition at each endpoint. For $0<\delta\le1$, remove a unit of mass uniformly on $[2-\delta,2+\delta]$. Its density $1/(2\delta)$ is at most $h$ almost everywhere on that interval. The first moments agree, and the payoff $1-\delta^2/3$ tends to $1$. Every feasible pair has payoff at most $1$, since the added readout is at most its mass and the removed readout is nonnegative. Equality would require unit removal mass supported on $\{2\}$, where $hQ_*$ is zero. The relaxed supremum is $1$ and is unattained.

## The affine dual on compact support

Keep the finite cap, the common mass at most $\rho/2$, and the compact carrier $K$. Temporarily allow different first moments. For a feasible pair write $x=\int t\,dP-\int t\,dN$ and $y=\int F\,dP-\int F\,dN$. For each real slope $b$, let $H(b)$ be the maximum of $y-bx$ over these pairs. If $M$ is the maximum with $x=0$, then
$$
M=\inf_{b\in\mathbb R}H(b).
$$
If feasible pairs realize both a positive and a negative $x$, a finite slope attains the infimum. [Lean affine duality theorem](https://github.com/the-omega-institute/trureturing/blob/09bce69237d2f027e2747bc235555f386f1b7649/D5/S3/Geometry/ProbabilityTransport/JointCappedCompactDual.lean#L240)

The same unused-cap measure gives a compact feasible set before enforcing equal first moments. Mixing feasible pairs preserves the cap, common mass, and budget, so their $(x,y)$ image is convex. This image contains $(0,M)$. For any $\varepsilon>0$, strictly separate it from $(0,M+\varepsilon)$. Evaluating the separating linear form at these two points on the vertical line shows that its coefficient of $y$ is positive. Dividing by that coefficient gives a slope with $H(b)<M+\varepsilon$. All slopes give $H(b)\ge M$ by evaluating at $(0,M)$.

For $x>0$ the inequality $y-bx\le M$ requires $b\ge(y-M)/x$, and for $x<0$ it requires $b\le(y-M)/x$. Connect any point with a positive $x$ to one with a negative $x$. At zero moment difference their chord stays inside the feasible image, so the chord height is at most $M$. This makes every lower constraint on $b$ at most every upper constraint. Taking the supremum of the lower constraints supplies a finite slope that satisfies both, since each family is nonempty.

On $K=[0,1]$, take cap $C=\delta_0$, budget $\rho=2$ and readout $F(t)=\sqrt t$. The removal is carried by $\{0\}$. Equal first moments force the addition to be carried there as well, giving $M=0$. For any finite $b$ there is $t\in(0,1]$ with $\sqrt t-bt>0$. The pair $(\delta_t,\delta_0)$ then gives $H(b)>0$. For $b>0$, completing the square gives $\sqrt t-bt\le1/(4b)$ and hence $0<H(b)\le1/(4b)$. The infimum is zero and is approached as $b$ tends to positive infinity.

## When an endpoint admits a minimizing slope

Let $a=\min K$ and $z=\max K$ for a nonempty compact carrier, with a continuous readout on that carrier, a finite supported cap and positive budget. A positive first-moment defect is feasible exactly when $C(t<z)>0$. To realize it, remove a sufficiently small positive multiple of $C$ and add the same mass at $z$. The mean time removed is strictly below $z$. If the strict tail is null, the removal is carried by $\{z\}$ and the addition has mean at most $z$. A negative defect is feasible exactly when $C(t>a)>0$, by placing the addition at $a$. [Lean endpoint classification](https://github.com/the-omega-institute/trureturing/blob/770d681a7ea058bdeeda184ca1770b51cbab0981/D5/S3/Geometry/ProbabilityTransport/JointCappedEndpointSlope.lean#L370)

When both tails have positive mass, the slope infimum is attained by the preceding criterion. If the cap has positive mass and one tail is null, the cap is carried by the corresponding endpoint $e$. Equal first moments then force addition to be carried there as well, giving $M=0$. A minimizing slope must satisfy $F(t)-bt\le F(e)-be$ for every $t\in K$. Indeed, any violation gives a positive corrected payoff by moving a small permitted mass from $e$ to $t$. Conversely the inequality bounds every corrected payoff above by zero. At the lower endpoint this means $b$ is at least every secant $(F(t)-F(e))/(t-e)$ for $t>e$. At the upper endpoint it means $b$ is at most every such secant for $t<e$.

With zero budget, zero cap, or a singleton carrier, all feasible moment and readout differences are zero and every slope attains the infimum. On $[0,1]$ with a cap at $0$, the readout $F(t)=t^2$ gives exactly the slopes $b\ge1$. The square-root example has secants $1/\sqrt t$ for $t>0$, which are unbounded. For a cap at $1$ with $F(t)=(1-t)^2$, the slopes are exactly $b\le-1$.

## Evaluating a fixed slope by a cutoff

For a real slope $b$, put $G(t)=F(t)-bt$ and $m_b=\max_{t\in K}G(t)$. Assume $K$ is nonempty and compact, $F$ is continuous on $K$, and the finite cap $C$ is carried by $K$. Let $B=\rho/2$ be the common mass bound and $d(t)=m_b-G(t)$ the deficit. The fixed-slope maximum is
$$
H(b)=\min_{\tau\ge0}\left[B\tau+\int_K(d(t)-\tau)_+\,dC(t)\right].
$$
A minimizing cutoff can be chosen with $C(d>\tau)\le B$. For a positive cutoff it also satisfies $B\le C(d\ge\tau)$. [Lean fixed-slope cutoff theorem](https://github.com/the-omega-institute/trureturing/blob/e5ab22dbc620ee452356eac66fda4152e29baf15/D5/S3/Geometry/ProbabilityTransport/JointCappedMeasureCutoff.lean#L214)

For a given removal $N$ of mass at most $B$, place the same mass at a maximizer of $G$. This gives payoff $\int d\,dN$ and no addition with that mass can do better. The inequality $d\le\tau+(d-\tau)_+$ and the domination $N\le C$ give the stated upper bound. At a positive cutoff, take the full restriction of $C$ to $d>\tau$, then the fraction of $C$ on $d=\tau$ needed to reach $B$. This removal attains the bound. At cutoff zero, take the strict positive-deficit tail. The payoff of the zero-deficit part is zero, so it can be left unused even when $B>C(K)$. The scalar minimum is the same positive-part formula that appears for tail averages of general loss distributions. [Rockafellar and Uryasev, Theorem 10](https://doi.org/10.1016/S0378-4266(02)00271-6)

For $K=[0,1]$, $G(t)=t$, $C=\delta_0+\delta_1$ and $B=1/2$, the cutoff is $1$. The strict tail is empty and the level set at the cutoff has one unit of capacity. Removing half a unit at $0$ and adding it at $1$ gives $H(0)=1/2$ for $F(t)=t$. Substituting the cutoff formula into the preceding slope infimum recovers the maximum with equal first moments. The infimum over slopes can still fail to be attained, as in the square-root example.

## Equality and near-optimality at a compact cutoff

Keep $K,F,C,B$ and $b$ as above. Choose a maximizing point of $G$ and a nonnegative minimizing cutoff $\tau$. For any feasible addition $P$ and removal $N$ of common mass $u\le B$, let $S=C-N$ be the unused cap and $Q$ the corrected payoff. The exact loss is

$$
H(b)-Q
=\int d\,dP+\tau(B-u)+\int(\tau-d)_+\,dN+\int(d-\tau)_+\,dS.
$$

Equal masses give $Q=\int d\,dN-\int d\,dP$. In the cutoff formula, split its positive-part integral using $C=N+S$. Applying $d=\tau+(d-\tau)_+-(\tau-d)_+$ on the removal gives the identity. By continuity on the compact carrier, all the integrals are finite. [Lean loss identity](https://github.com/the-omega-institute/trureturing/blob/1afae5cea753038bb7a1b45522623b43b752ea82/D5/S3/Geometry/ProbabilityTransport/JointCappedCutoffLoss.lean#L27)

Each term is nonnegative. Equality holds exactly when $P$ is carried by the maximizing set of $G$, $u=B$ if $\tau>0$, $N$ has zero mass on $d<\tau$, and $S$ has zero mass on $d>\tau$. At $d=\tau$ both parts of the cap may have mass. In the half-unit removal example above, the unused half-unit at $0$ lies on that level. At $\tau=0$, the budget term vanishes even when the budget exceeds the available cap. [Lean equality characterization](https://github.com/the-omega-institute/trureturing/blob/1afae5cea753038bb7a1b45522623b43b752ea82/D5/S3/Geometry/ProbabilityTransport/JointCappedCutoffLoss.lean#L143)

For any $\epsilon>0$, the same identity bounds the combined mass away from the three contact sets.

$$
P\{d\ge\epsilon\}+N\{d\le\tau-\epsilon\}
+S\{d\ge\tau+\epsilon\}\ \le\ \frac{H(b)-Q}{\epsilon}.
$$

On each indicated set the corresponding nonnegative integrand is at least $\epsilon$. The coefficient one is sharp. Take $K=\{0,1\}$, $F(t)=-t$, $b=0$, $C=\delta_1$ and $B=\tau=\epsilon=1$. The pair $P=N=\delta_1$ has payoff zero and violation mass one, while $H(0)=1$ is attained by adding at $0$. [Lean violation bound](https://github.com/the-omega-institute/trureturing/blob/1afae5cea753038bb7a1b45522623b43b752ea82/D5/S3/Geometry/ProbabilityTransport/JointCappedCutoffLoss.lean#L189)

## Matching first moments at a positive cutoff

Suppose $B>0$ and $\tau>0$ is a cutoff satisfying $C\{d>\tau\}\le B\le C\{d\ge\tau\}$. Let $T=\{t\in K:d(t)=0\}$ be the maximizing set of $G$. Write $C_>$ for $C$ restricted to $d>\tau$ and $C_=$ for $C$ restricted to $d=\tau$. Every attaining pair uses common mass $B$. Its removal is $C_>+R$, where $R\le C_=$ has mass $r=B-C_>(K)$.

An addition supported on $T$ can have any first moment in $[B\min T,B\max T]$. The endpoints come from concentrating all its mass at the extreme points of $T$, and mixtures attain the points between them. The removal moments are the moment $s=\int t\,dC_>(t)$ plus the first moments of submeasures $R\le C_=$ of mass $r$.

To get the smallest plateau moment $\ell$, fill the smallest coordinates first. To get the largest moment $u$, fill the largest coordinates first. At a threshold coordinate take only the fraction of its capacity needed to reach $r$. Such thresholds exist by the quantile tail bounds. For the upper fill at coordinate $q$, every candidate satisfies $\int t\,dR\le qr+\int (t-q)_+\,dC_=$, and the upper fill attains this bound. The lower fill follows by reversing the coordinate. Mixtures of the two fills attain every moment between them. At $r=0$ the plateau moment is zero. At full plateau mass it is the first moment of $C_=$. [Integrated quantile formulas](https://doi.org/10.15559/17-vmsta88) [Lean upper fill](https://github.com/the-omega-institute/trureturing/blob/643a5e42005b5394f6a61ea8c1c46768db4a4fdf/D5/S3/Geometry/ProbabilityTransport/JointCappedPlateauMoments.lean#L126) [Lean integral interval](https://github.com/the-omega-institute/trureturing/blob/643a5e42005b5394f6a61ea8c1c46768db4a4fdf/D5/S3/Geometry/ProbabilityTransport/JointCappedPlateauMoments.lean#L239)

An equal-moment pair attains the cutoff value exactly when $[B\min T,B\max T]$ intersects $[s+\ell,s+u]$. The shared moment makes the correction $b$ times the moment defect vanish. Its uncorrected payoff then attains the equal-moment maximum, and the chosen slope minimizes the fixed-slope maximum. At zero cutoff the budget need not be used in full. [Lean moment intersection](https://github.com/the-omega-institute/trureturing/blob/643a5e42005b5394f6a61ea8c1c46768db4a4fdf/D5/S3/Geometry/ProbabilityTransport/JointCappedPlateauMoments.lean#L462)

For $G(t)=1-2|t-1/2|$ on $[0,1]$, $C=2\delta_0+\delta_1$ and $B=\tau=1$, the addition has moment $1/2$. Both cap atoms lie on the cutoff level, and the removal moment interval is $[0,1]$. Using one third of each atom gives moment $1/3$. Taking half a unit from each endpoint gives moment $1/2$ and attains payoff $1$ when added at $1/2$.

## Matching first moments at cutoff zero

Suppose $C\{d>0\}\le B$. Write $A=C|_{\{d>0\}}$ and $D=C|_{\{d=0\}}$. The cutoff value is $\int d\,dC$. An attaining addition is supported on $T$, and an attaining removal uses all of $A$. The unused cap is supported on $T$.

Set $m=\min(B,C(K))$. If an attaining pair has common mass $u$, the unused cap has at least $m-u$ of mass. Take a submeasure of that mass from the unused cap and add it to both sides. The readout difference and moment defect are preserved. Thus equal-moment attainment can be tested at common mass $m$, even when $B$ exceeds the cap mass. [Lean common padding](https://github.com/the-omega-institute/trureturing/blob/a6cbc43243687c0f2d304bf50a9dbac0a06b89bd/D5/S3/Geometry/ProbabilityTransport/JointCappedZeroMoments.lean#L93)

At mass $m$, the removal has the form $A+R$ with $R\le D$ and $R(K)=r=m-A(K)$. Write $s=\int t\,dA(t)$ and let $[\ell,u_D]$ be the first-moment interval of the mass-$r$ submeasures of $D$, obtained by the coordinate fills above. An equal-moment pair attains the zero-cutoff value exactly when
$$
[m\min T,m\max T]\cap[s+\ell,s+u_D]\ne\varnothing .
$$
Each point in the intersection is realized on both sides by measures of mass $m$. This criterion also includes zero budget or zero cap, when both intervals are $\{0\}$. When $B\ge C(K)$, saturation uses the entire cap as the removal. [Lean moment intersection and saturated witnesses](https://github.com/the-omega-institute/trureturing/blob/a6cbc43243687c0f2d304bf50a9dbac0a06b89bd/D5/S3/Geometry/ProbabilityTransport/JointCappedZeroMoments.lean#L141)

If $T=\{t_0\}$, the addition has moment $mt_0$ and the plateau fill has moment $rt_0$. The criterion reduces to $\int t\,dA(t)=A(K)t_0$, with no division by the strict-tail mass. For $K=[0,1]$, $F(t)=-t^2$, $b=0$, $C=\delta_1$ and $B=1$, the maximizing point is $0$ and the strict-tail moment is $1$. The fixed-slope maximum is $1$, and every attaining pair has unequal first moments. [Lean singleton criterion](https://github.com/the-omega-institute/trureturing/blob/a6cbc43243687c0f2d304bf50a9dbac0a06b89bd/D5/S3/Geometry/ProbabilityTransport/JointCappedZeroMoments.lean#L199)

## Moment differences and the one-sided slopes

Take a cutoff $\tau\ge0$ with $C\{d>\tau\}\le B$ and, if $\tau>0$, $B\le C\{d\ge\tau\}$. Write $[a_-,a_+]$ for the addition moment interval and $[n_-,n_+]$ for the removal moment interval. Use common mass $B$ at a positive cutoff and $\min(B,C(K))$ at cutoff zero. At the chosen mass, every allowed moment in the first interval can be paired with every allowed moment in the second. The addition is carried by the maximizing set and the removal uses the strict tail plus a dominated level-set fill. At cutoff zero, common padding carries a slack optimizer to this mass and preserves its moment difference. Thus the full set of addition moments minus removal moments among optimizers is
$$
[a_- - n_+,\,a_+ - n_-].
$$
[Lean moment interval](https://github.com/the-omega-institute/trureturing/blob/c182ae127d021d7285c9323df695b1843cf1662c/D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/Derivatives.lean#L42)

Write $x$ for this moment difference and $y$ for the uncorrected readout difference. The fixed-slope objective is $H(b)=\max(y-bx)$ over the compact feasible image of $(x,y)$. The slope of an active affine function is $-x$. Danskin's formula takes the greatest active slope on the right and the least active slope on the left. Hence
$$
H'_-(b)=n_- - a_+,\qquad H'_+(b)=n_+ - a_-.
$$
The formulas concern the measure relaxation on a compact carrier. A zero cap or zero budget gives $H=0$ and both derivatives equal to zero. [Lean one-sided derivatives](https://github.com/the-omega-institute/trureturing/blob/c182ae127d021d7285c9323df695b1843cf1662c/D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/Derivatives.lean#L287)

For $K=\{0,1\}$, $F=0$, $C=\delta_0+\delta_1$, and $B=1$, the fixed-slope objective is $H(b)=|b|$. At $b=0$ every pair attains the corrected maximum. Moving one unit from one endpoint to the other gives the two extreme moment differences $-1$ and $1$. The ordinary left and right derivatives at zero are $-1$ and $1$. At nonzero slope the sole optimal moment difference is $1$ for $b<0$ and $-1$ for $b>0$.

## Curvature of the fixed-slope optimum

When the carrier is an interval $K=[a,z]$, the slopes of the active affine payoffs can be supplemented by a quantitative bound on how fast the envelope bends. Let $F$ be differentiable at every point of $K$ and suppose that for some $M>0$,
$$
F'(x)-F'(y)\le M(y-x)\qquad(a\le x\le y\le z).
$$
This follows from an $M$-Lipschitz derivative. Let $I$ be a convex set of slopes. For each $b\in I$, require at least one maximizer $x$ of $F(t)-bt$ on $K$ with $F'(x)=b$. An interior maximizer satisfies this condition, and an endpoint qualifies when its derivative also equals $b$. Write $m=\min(B,C(K))$ for the effective common mass. For $b,c\in I$ and $0\le\lambda\le1$,
$$
H((1-\lambda)b+\lambda c)\le
(1-\lambda)H(b)+\lambda H(c)
-\frac{m}{2M}\lambda(1-\lambda)(c-b)^2.
$$
[Lean strong convexity theorem](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/Derivatives.envelope_strongConvexOn)

Pad a pair attaining $H(b)$ to mass $m$ and concentrate its addition at the chosen $x$. For a stationary maximizing coordinate $y$ at $c$, the two payoff comparisons give $(c-b)(x-y)\ge0$. The ordered derivative bound and the equalities $F'(x)=b$ and $F'(y)=c$ place $u=x-(c-b)/M$ between $x$ and $y$. Convexity of $F(t)+Mt^2/2$ gives the tangent bound
$$
F(u)\ge F(x)+b(u-x)-\frac{M}{2}(u-x)^2.
$$
Moving the addition to $u$ and keeping the same removal yields a feasible payoff at $c$. If the removal has moment $s$, this payoff is at least $H(b)+(s-mx)(c-b)+m(c-b)^2/(2M)$. Subtracting $mb^2/(2M)$ from the envelope therefore leaves a function with an affine lower support at each slope in $I$. Averaging the support at the interpolated slope gives the displayed inequality. The argument allows ties and changes in the optimizing removal. The stationary-contact condition keeps the trial coordinate in the constrained carrier. For the relation between a Lipschitz gradient and strong convexity of the Fenchel conjugate of an unconstrained convex function, see [Zhou, Theorem 1(ii)](https://arxiv.org/abs/1803.06573).

For $K=[-1,1]$, $F(t)=-t^2$, $C=\delta_0$ and $B=1$, the modulus is $m/M=1/2$. For $|b|\le2$, the maximizing coordinate is $-b/2$ and $H(b)=b^2/4$, so the inequality attains equality. For $b\ge2$, the maximizing coordinate is $-1$ and $H(b)=b-1$. A slope interval of positive length in this exterior region has zero curvature.

## Exact slope regimes for a uniform cap

The removal measure can contribute additional curvature. Set $K=[-1,1]$, $F(t)=-t^2$ and $C=\kappa\,\mathrm{Leb}|_K$ with $\kappa>0$. For $B\ge0$ write $m=\min(B,2\kappa)$, $q=m/\kappa$, $r=1-q/2$ and $s=|b|$. The envelope for the original budget is
$$
H(b)=
\begin{cases}
\kappa s^2/2+2\kappa(1-r^3)/3,&s\le q,\\
ms^2/4+\kappa(q-q^2/2)s+\kappa(q-q^2+q^3/3),&q\le s\le2,\\
m(s-1)+\kappa(q-q^2/2)s+\kappa(q-q^2+q^3/3),&2\le s.
\end{cases}
$$
[Lean piecewise envelope](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticUniform.quadratic_uniform_envelope)

For $b\ge0$ the addition is concentrated at $\max(-1,-b/2)$. If $b\le q$, the interval of radius $r$ centered at $-b/2$ fits in $K$. The removal uses the two tails outside that interval. Their total length is $2-2r=q$. The readout deficit is $(t+b/2)^2$. Subtracting its integral over the excluded middle from its integral over $K$ gives the first formula. When $b\ge q$, the upper deficit tail is $[1-q,1]$ up to endpoints of zero measure. Integrating $t^2+bt$ over that tail supplies the same removal term in the last two formulas. The addition value changes at $b=2$ when its maximizing coordinate reaches $-1$. Reflection through zero preserves the cap and gives the formula at negative slopes.

The formulas agree at $s=q$ and $s=2$, including saturation when $q=2$. Zero budget gives $H=0$. For a positive budget the second derivative on the interiors of the three regimes is respectively $\kappa$, $m/2$, and zero. In the two-tail regime the optimizing removal contributes the difference $\kappa-m/2$ to the addition's curvature.

## Two-tail curvature for a nonuniform cap

Keep $K=[-1,1]$ and $F(t)=-t^2$, and use the cap $C=f\,\mathrm{Leb}|_K$ with $f$ continuous and strictly positive on $K$. At slope $b_0$, suppose that $-1<L_0<R_0<1$, that $L_0+R_0=-b_0$, and that the two tails $[-1,L_0)\cup(R_0,1]$ have total cap mass $B$. There are cutoff functions $L(b),R(b)$ taking values $L_0,R_0$ at $b_0$. In a neighborhood of $b_0$, they satisfy $-1<L(b)<R(b)<1$ and $L(b)+R(b)=-b$, and the tails have cap mass $B$. The original envelope has second derivative
$$
H''(b_0)=\frac B2+(R_0-L_0)\frac{f(L_0)f(R_0)}{f(L_0)+f(R_0)}.
$$
[Lean two-tail curvature theorem](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticTwoTailCurvature.quadratic_two_tail_curvature)

Fixing the total tail mass fixes the middle mass. Since $f(R_0)>0$, a local inverse of the density primitive determines the right cutoff from the left. The sum of the cutoffs increases strictly with the left cutoff, so another local inverse imposes $L+R=-b$. Differentiating the two constraints gives $L'+R'=-1$ and $f(L)L'=f(R)R'$. The cutoff level set has zero cap mass, and the two tails give the optimizing removal. The addition is concentrated at the unique maximizer $-b/2$, so $H'(b)$ is the first moment of the two tails plus $Bb/2$. Differentiating that moment and substituting the cutoff derivatives gives the second term in the formula.

For $f=\kappa$, the total tail length gives $R_0-L_0=2-B/\kappa$, recovering curvature $\kappa$. With $B=1$ and $b_0=0$, the density $1+t/2$ takes values $3/4,5/4$ at the cutoffs $-1/2,1/2$. The tails still have mass $1$ and the curvature is $31/32$. A cutoff reaching a carrier endpoint requires analysis at the regime boundary. Coalescing cutoffs leave no middle interval, and saturation falls outside the scope of this formula.

## Curvature at the transition to one tail

Keep the continuous positive density $f$, the cap $C=f\,\mathrm{Leb}|_{[-1,1]}$, and the quadratic readout $F(t)=-t^2$. Choose $-1<r<1$ and fix the budget at $B=C((r,1])$. At slope $b_*=1-r$, the lower cutoff reaches $-1$ and the upper cutoff is $r$. The envelope has a continuous first derivative near $b_*$, with
$$
H'(b_*)=\int_{(r,1]}t\,dC(t)+\frac{B b_*}{2}.
$$
The left and right derivatives of this first derivative at the boundary are
$$
(H')'_-(b_*)=\frac B2+(r+1)\frac{f(-1)f(r)}{f(-1)+f(r)},
\qquad
(H')'_+(b_*)=\frac B2.
$$
[Lean cutoff boundary theorem](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffBoundary.quadratic_cutoff_boundary)

To the left of the boundary, preserving the middle mass while increasing the sum of the endpoints moves the lower cutoff into the carrier. The two tails together supply the budget $B$. To the right, the root with the same deficit as $r$ is $-b-r\le -1$, and the fixed upper tail $(r,1]$ supplies the whole budget. The two first moments agree at the boundary. The fixed removal moment on the right leaves the addition's curvature $B/2$. On the left the removal also moves and adds curvature, strictly positive because both endpoint densities are positive. With $f=1$ and $r=0$, the transition occurs at $b_*=1$ and $B=1$, with left and right curvatures $1$ and $1/2$. This is a local transition where the lower cutoff reaches $-1$ and the upper cutoff stays interior.

### Second-order smoothness at zero endpoint density

The one-sided curvature formulas extend to continuous nonnegative densities on $[-1,1]$ with $f(r)>0$. The density may vanish on intervals away from $r$. Keep $B=C((r,1])$ and $b_*=1-r$. The envelope is twice continuously differentiable on a neighborhood of $b_*$ exactly when $f(-1)=0$. In that case $H''(b_*)=B/2$. For $f(t)=1+t$ and $r=0$, the budget is $3/2$ and the transition curvature is $3/4$.
[Lean smoothness criterion](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffBoundary.quadratic_cutoff_boundary_nonnegative)

The primitive of the density needs a local inverse at the upper cutoff, where $f(r)>0$. At the lower endpoint its derivative can vanish. The derivative of the sum of the cutoffs with respect to the lower cutoff is still $1+f(-1)/f(r)>0$. This preserves the two-tail construction on the left. Its curvature correction tends to zero when $f(-1)=0$, so the two regimes join with a continuous second derivative. When $f(-1)>0$, the left correction is positive and the two one-sided values differ.

### Smoothness when the upper cutoff density vanishes

For any continuous nonnegative density on $[-1,1]$ and interior $r$, keep $B=C((r,1])$ and $b_*=1-r$. The complete criterion is that $H$ is twice continuously differentiable on a neighborhood of $b_*$ exactly when $f(-1)f(r)=0$. When the product is zero, $H''(b_*)=B/2$. The density may vanish throughout an interval containing $r$.
[Lean criterion for both cutoff densities](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffSmoothness.quadratic_cutoff_boundary_smoothness)

Extend the cap primitive constantly below $-1$. For a qualifying cutoff pair $(L,R)$ the central mass $P(R)-P(L)$ is fixed, as is the cap, and $L+R=-b$. If the sum changes by $\delta$, moving either cutoff by all of $\delta$ brackets the required central mass. Some intermediate pair therefore has both displacements in the direction of $\delta$ or zero, with magnitude at most $|\delta|$. This argument permits a nonunique cutoff in a density gap.

Let $m$ be the signed mass transferred into the lower tail. If the one-sided density readouts at the two cutoffs are $a$ and $d$, the primitive increments give
$$
 m=a\,\Delta L+o(|\delta|)=d\,\Delta R+o(|\delta|).
$$
Together with $\Delta L+\Delta R=\delta$, this gives the transfer rate $ad/(a+d)$, extended by zero when both readouts vanish. The first moment of the removed cap changes by $(L-R)m+o(|\delta|)$. At $L=-1$ the two one-sided values of $a$ can differ. If $f(r)=0$, a qualifying pair with that lower cutoff satisfies $P(R)=P(r)$, which also gives $f(R)=0$ by continuity and nonnegativity. The transfer rate is bounded above by the upper density, so the curvature correction tends to zero at such pairs.

For $r=0$, the density $f(t)=t^2$ gives $B=1/3$ and $H''(1)=1/6$. The density $f(t)=\max(|t|-1/2,0)$ gives $B=1/8$ and $H''(1)=1/16$, with an entire interval of zero cap density around $r$.

### Leading power correction at the cutoff

Keep the same cap and fix $B=C((r,1])$. With $M=\int_{(r,1]}x\,dC(x)$, the quadratic
$$
Q(b)=H(b_*)+M(b-b_*)+\frac{B}{4}(b^2-b_*^2)
$$
agrees with $H$ for $b_*\le b<2$. Suppose that, as $t\downarrow 0$, $f(-1+t)/t^{p_L-1}\to c_L>0$ and $f(r+t)/t^{p_R-1}\to c_R>0$, with $p_L,p_R\ge1$. Set $p=\max(p_L,p_R)$ and $A_i=c_i/p_i$. Then
$$
\lim_{\varepsilon\downarrow0}
\frac{H(b_*-\varepsilon)-Q(b_*-\varepsilon)}{\varepsilon^{p+1}}
=\frac{r+1}{p+1}
\left(\sum_{i\in\{L,R\}:\,p_i=p} A_i^{-1/p}\right)^{-p}.
$$

[Lean theorem for the leading remainder](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffPowerRemainder.quadratic_cutoff_boundary_power_remainder)

On the two-tail side the cutoff displacements have sum $\varepsilon$. Each transferred mass equals $m$, with primitive asymptotics $m\sim A_i\Delta_i^{p_i}$ on side $i$. After dividing the displacement sum by $m^{1/p}$, a side with $p_i<p$ contributes zero in the limit. Equal exponents contribute both inverse-power coefficients. The derivative of $H(b_*-\varepsilon)-Q(b_*-\varepsilon)$ with respect to $\varepsilon$ is the upper transferred first moment minus the lower one. Each mass lies within $\varepsilon$ of its original cutoff, so the moment difference divided by $m$ tends to $r+1$. Integrating in $\varepsilon$ gives the factor $1/(p+1)$.

At $r=0$, $f(x)=x^2$ gives $p_L=1$, $p_R=3$ and a leading correction $\varepsilon^4/12$. The density $f(x)=(1+x)|x|$ on $[-1,1]$ gives $p_L=p_R=2$, $c_L=c_R=1$ and a leading correction $\varepsilon^3/24$. An interval of zero density immediately to the right of either cutoff precludes a positive power coefficient there.

### Leading curvature correction on the two-tail side

The right-hand quadratic $Q$ has curvature $B/2$. On the two-tail side, the curvature also depends on the densities at the moving cutoffs. Under the same positive one-sided density limits, the ordinary second derivative exists at every sufficiently close slope below $b_*$. Write $A=\left(\sum_{i\in\{L,R\}:\,p_i=p} A_i^{-1/p}\right)^{-p}$ for the shared-mass coefficient from the preceding calculation. Then
$$
\lim_{\varepsilon\downarrow0}
\frac{H''(b_*-\varepsilon)-B/2}{\varepsilon^{p-1}}
=(r+1)pA.
$$

[Lean theorem for the curvature rate](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffCurvatureRate.quadratic_cutoff_boundary_curvature_power)

The limits themselves imply $p_L,p_R\ge1$. If $p_i<1$, dividing by $t^{p_i-1}$ multiplies a bounded density by a positive power of $t$, which forces a zero limit.

At either inward-moving cutoff the density is asymptotic to $p_i A_i^{1/p_i} m^{1-1/p_i}$, where $m$ is the common transferred mass and $A_i=c_i/p_i$. The two-tail curvature law uses the reciprocal of the sum of the reciprocal densities. After scaling that reciprocal sum by $m^{1-1/p}$, only the sides with $p_i=p$ contribute. Multiplying its reciprocal by the cutoff separation and using $m\sim A\varepsilon^p$ gives the curvature limit.

For the square density at $r=0$, the leading curvature excess is $\varepsilon^2$. For the tied-exponent density $(1+x)|x|$, it is $\varepsilon/4$.

### Oscillating curvature with stable primitive rates

The primitive rates control the integrated correction. To see what they determine about pointwise curvature, set $d(x)=\min(|x+1|,|x|)$ on $[-1,1]$ and take
$$
f(x)=d(x)\bigl(1+\tfrac12\sin(1/d(x))\bigr),
$$
with value zero at $d(x)=0$. This continuous nonnegative cap has $r=0$ and fixed budget $B=C((0,1])$. Both incoming density profiles equal $t(1+\tfrac12\sin(1/t))$ for $0<t\le 1/2$. Differentiating $t^3\cos(1/t)$ gives $\left|\int_0^u t\sin(1/t)\,dt\right|\le 4u^3$. Both primitives divided by $t^2$ therefore tend to $1/2$.

For $0<\varepsilon<1$, the two cutoffs at slope $1-\varepsilon$ are $-1+\varepsilon/2$ and $\varepsilon/2$. Translation by one identifies the transferred masses and makes the upper-minus-lower transferred first moment equal to their common mass. The fixed-upper-tail quadratic is still $Q$ from above, with $b_*=1$. The derivative of $H(1-\varepsilon)-Q(1-\varepsilon)$ with respect to $\varepsilon$ equals the common mass, whose leading term is $\varepsilon^2/8$. Integrating gives
$$
\lim_{\varepsilon\downarrow0}
\frac{H(1-\varepsilon)-Q(1-\varepsilon)}{\varepsilon^3}
=\frac1{24}.
$$
The curvature law evaluates the density at the moving cutoffs. In this cap it gives
$$
\frac{H''(1-\varepsilon)-B/2}{\varepsilon}
=\frac14\bigl(1+\tfrac12\sin(2/\varepsilon)\bigr).
$$
The sequences $2/(\pi/2+2\pi n)$ and $2/(3\pi/2+2\pi n)$ give subsequential limits $3/8$ and $1/8$. The ordinary second derivative exists throughout this two-tail interval and tends to $B/2$. The normalized curvature correction has no one-sided limit at the cutoff.

[Lean theorem for the oscillatory cap](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffOscillatoryCurvature.quadratic_cutoff_primitive_rates_allow_oscillatory_curvature)

### Stable curvature with complementary density oscillations

Keep $r=0$, the readout $-x^2$, and the budget $B=C((0,1])$. Choose the two displacements for $0<s\le 1/4$ by
$$
\Delta_\pm(s)=\frac{s}{2}\pm\frac{s^2}{16}\sin(1/s),\qquad
\Delta_\pm(0)=0.
$$
Their derivatives lie in $[13/32,19/32]$ for $0<s\le1/4$. Each branch is strictly increasing and has a continuous inverse. Define the incoming profiles by
$$
g_\pm(\Delta_\pm(s))=\frac{s/4}{\Delta_\pm'(s)},\qquad g_\pm(0)=0.
$$
The bound $0\le g_\pm(\Delta_\pm(s))\le8s/13$ gives continuity at zero. Put the minus profile at distance $x+1$ from $-1$ and the plus profile at distance $x$ from zero. Join the end of the left profile linearly to zero at $x=0$, and keep the end value of the right profile up to $x=1$. This gives one continuous nonnegative density $f$. The cap measure $C$ has density $f$ with respect to Lebesgue measure restricted to $[-1,1]$.

The chain rule gives $\int_0^{\Delta_\pm(s)}g_\pm(t)\,dt=s^2/8$. Since $\Delta_\pm(s)/s\to1/2$, both incoming primitives divided by the square of the displacement tend to $1/2$. At slope $1-s$, the cutoffs $L=-1+\Delta_-(s)$ and $R=\Delta_+(s)$ sum to $-(1-s)$. The left tail gains the same mass that the right tail loses. Thus the strict tails together carry budget $B$. The derivative of $H(1-s)-Q(1-s)$ with respect to $s$ is the upper transferred first moment minus the lower one. Their difference divided by the common mass tends to one, since the two transferred intervals shrink to $0$ and $-1$. The anchored quadratic $Q$ agrees with $H$ on $[1,2)$, and integrating the moment difference gives $(H(1-s)-Q(1-s))/s^3\to1/24$.

For $0<s<1/4$, the ordinary second derivative exists and uses the reciprocal density sum
$$
\frac{1}{f(L)}+\frac{1}{f(R)}
=\frac{4}{s}\bigl(\Delta_-'(s)+\Delta_+'(s)\bigr)=\frac4s.
$$
Multiplying its reciprocal by $R-L=1+s^2\sin(1/s)/8$ gives
$$
\frac{H''(1-s)-B/2}{s}
=\frac14+\frac{s^2}{32}\sin(1/s)\ \longrightarrow\ \frac14.
$$
At $s=1/(2\pi(n+1))$ the pair $(f(L)/\Delta_-(s),f(R)/\Delta_+(s))$ tends to $(8/9,8/7)$. At $s=1/(\pi+2\pi(n+1))$ it tends to $(8/7,8/9)$. Both pointwise density ratios fail to converge. Together the two examples show why the curvature limit depends on how the two density readouts combine at the same transferred mass.

[Lean theorem for complementary density oscillations](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffComplementaryCurvature.quadratic_cutoff_complementary_densities_allow_stable_curvature)

### All bounded curvature cluster intervals

On $[-1,1]$, keep the readout $-x^2$, the baseline $r=0$, and the budget $B=C((0,1])$. Take a continuous nonnegative cap density against restricted Lebesgue measure, positive on short incoming intervals immediately to the right of $-1$ and $0$. Suppose both incoming primitives have quadratic coefficient $1/2$ and the anchored excess $E(s)=H(1-s)-Q(1-s)$ satisfies $E(s)/s^3\to1/24$. If
$$
K(s)=\frac{H''(1-s)-B/2}{s}
$$
is bounded for sufficiently small $s>0$, its cluster set as $s$ decreases to zero is exactly a closed interval $[l,u]$ with $0\le l\le 1/4\le u$. Every such finite interval occurs, including $l=0$ and the singleton $l=u=1/4$.

For each small $s>0$, the left gain at displacement $p$ and the right loss at displacement $s-p$ agree at an interior value $0<p<s$. The difference changes sign between the two endpoints by strict positivity of the densities accumulated on the incoming intervals. The matched tails have total mass $B$. The ordinary curvature formula gives $K$ continuous and nonnegative on the punctured interval. In particular, boundedness and the intermediate value theorem fill the whole interval between the limits inferior and superior.

At the anchor $E(0)=E'(0)=0$, and the clipped-tail derivative gives continuity of $E'$ there. In the interior $E''(s)=sK(s)$. Apply Cauchy's mean value theorem first to $E$ and $s^3$, then to $E'$ and $s^2$. For every small $s>0$ there is some $0<\rho<s$ with
$$
\frac{E(s)}{s^3}=\frac{K(\rho)}6.
$$
The cubic coefficient $1/24$ forces $1/4$ to lie in the cluster interval.

For the converse, start the index at $n=0$ and take centers $a_n=2^{-n-3}$ and disjoint intervals of half-width $a_n^2$. A continuous profile on the positive axis has value $1/4$ between pulses, and interpolates linearly on each pulse from that value at the ends to $u$ at even centers and $l+(1/4-l)/(n+2)$ at odd centers. Write $k$ for this profile and set $g(t)=4tk(t)$, with $g(0)=0$. Each deviation from the baseline $g(t)=t$ contributes at most a constant times $a_n^3$ to the primitive. A pulse meeting $[0,t]$ has $a_n\le 8t/7$, so geometric summation gives
$$
\int_0^t g(y)\,dy=t^2/2+O(t^3).
$$
The odd-center values stay positive even for $l=0$. The center subsequences converge to the two cluster endpoints, and the intermediate values on the pulses give precisely $[l,u]$.

The single cap $f(x)=g(\min(|x+1|,|x|))$ realizes this profile at both incoming ends. For $0<s<1$, the cutoffs $L=-1+s/2$, $R=s/2$ move equal mass, so the budget stays $B$. Their gap is one and their densities agree. The ordinary curvature gives $K(s)=k(s/2)$. The upper transferred first moment minus the lower one equals the common mass because the transfer intervals are translates by one. Thus $E'(s)=s^2/8+O(s^3)$, which gives the cubic coefficient $1/24$.

[Lean theorem for the bounded curvature cluster intervals](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffCurvatureCluster.quadratic_cutoff_curvature_cluster_classification)

### Lipschitz incoming profiles force a curvature limit

Let the two incoming density profiles be $g_L(t)=f(-1+t)$ and $g_R(t)=f(t)$. Let $P_i(t)=\int_0^t g_i(y)\,dy$ for $i=L,R$. Keep the continuous nonnegative density on $[-1,1]$, the readout $-x^2$, and the fixed budget $B=C((0,1])$. Suppose each profile has a uniform pairwise Lipschitz bound on $[0,\delta]$ for some $0<\delta\le1$, and $P_i(t)/t^2\to c_i>0$ as $t\downarrow0$. The two constants $c_i$ may differ.

For any fixed $\eta>0$, apply the mean value theorem to $P_i$ between $t$ and $(1+\eta)t$. If $M_i$ is the Lipschitz constant of $g_i$, then
$$
\left|\frac{g_i(t)}{t}-\frac{P_i((1+\eta)t)-P_i(t)}{\eta t^2}\right|\le M_i\eta.
$$
The second term inside the absolute value tends to $(2+\eta)c_i$. Taking $t\downarrow0$ and then $\eta\downarrow0$ gives $g_i(t)/t\to2c_i$.

At the actual matched cutoffs, these density limits are the linear-power inputs to the ordinary curvature formula. The density limit on the upper side gives $f(0)=0$. The boundary smoothness criterion then gives $C^2$ regularity at $1$ and $H''(1)=B/2$. The first and second ordinary derivatives exist at $1-s$ for every sufficiently small $s>0$, and
$$
K(s)=\frac{H''(1-s)-B/2}{s}
\longrightarrow \frac{2}{\bigl(c_L^{-1/2}+c_R^{-1/2}\bigr)^2}.
$$
In particular, the coefficients $c_L=c_R=1/2$ give the limit $1/4$. The primitive limits and Lipschitz bounds suffice for this conclusion.

[Lipschitz cutoff curvature in Lean](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffLipschitzCurvature.quadratic_cutoff_curvature_of_lipschitz)

### The critical Hölder remainder forces a curvature limit

Keep the carrier and readout. Let the real profile $f$ have continuous positive part $\max(f,0)$ on the carrier. Give $C$ this density and take the same budget rule. Form the incoming profiles from $f$ itself. Suppose that both profiles have uniform pairwise $\alpha$-Hölder bounds on $[0,\delta]$, where $0<\alpha\le1$ and $0<\delta\le1$. For $i=L,R$, take $c_i>0$ and assume
$$
R_i(t)=P_i(t)-c_i t^2=o(t^{1+1/\alpha}).
$$

The Hölder bounds give continuity on each incoming interval. Choose a short forward interval of length $h=\eta t^{1/\alpha}$ for fixed $0<\eta\le1$. If $M_i$ is the Hölder constant of $g_i$, the mean value theorem bounds
$$
\left|\frac{g_i(t)}{t}-2c_i\right|
\le M_i\eta^\alpha+c_i\frac{h}{t}
 +\frac{|R_i(t+h)|+|R_i(t)|}{ht}.
$$
The remainder term tends to zero because $ht=\eta t^{1+1/\alpha}$ and $0<t\le1$ gives $(t+h)/t\le1+\eta$. Also $h/t\le\eta$. Letting $t\downarrow0$ and then $\eta\downarrow0$ gives $g_i(t)/t\to2c_i$ on each side.

Both linear density coefficients are positive. The profiles are therefore positive close to their incoming endpoints, and taking the positive part preserves them there. The matched cutoff formula gives $K(s)\to 2/(c_L^{-1/2}+c_R^{-1/2})^2$. For every sufficiently small $s>0$, both ordinary derivatives exist at $1-s$. The upper density vanishes at zero, so $H$ is $C^2$ at $1$ and $H''(1)=B/2$. In particular $c_L=c_R=1/2$ gives the single limit $1/4$. At $\alpha=1$ the remainder hypothesis reduces to $P_i(t)/t^2\to c_i$.

[Hölder primitive remainder and ordinary cutoff curvature in Lean](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffHolderPrimitiveRate.quadratic_cutoff_curvature_of_holder_primitive_remainder)

### Below the Lipschitz threshold every admissible interval persists

Fix $0<\alpha<1$ and $0\le l\le1/4\le u<\infty$. Put $\beta=1/\alpha$, with centers $a_n=2^{-n-3}$ and half-widths $w_n=a_n^\beta/8$. On the disjoint tents, interpolate from the baseline $1/4$ to $u$ at even centers and to $l+(1/4-l)/(n+2)$ at odd centers. Call the resulting readout $k$ and set $g(t)=4tk(t)$. Its two sequences of center values and interpolation give the cluster set $[l,u]$. Even when $l=0$, the incoming density is strictly positive at each $t>0$.

The difference between two values of the weighted perturbation on a tent is bounded by a constant times
$$
a_n\min\{1,|x-y|/w_n\}\le 8^\alpha|x-y|^\alpha .
$$
The amplitude bound comes from the tent height and the slope bound comes from its width. Each perturbation vanishes at the endpoints, so the estimate includes a pair with one point outside the support. At most two perturbations contribute for any pair of points, giving a single Hölder bound, including pairs in different tents and pairs with the origin.

Each pulse contributes $O(a_n w_n)$ to the absolute primitive error. A pulse meeting $[0,t]$ satisfies $a_n\le8t/7$, so summing the geometric tail gives
$$
P(t)=\int_0^t g(y)\,dy=t^2/2+O(t^{1+\beta}).
$$

For a nonsingleton interval, the primitive error of this construction fails the $o(t^{1+\beta})$ bound. Across a full tent its increment is $4(v_n-1/4)a_nw_n$, where $v_n$ is the corresponding center value. On one subsequence $|v_n-1/4|$ is bounded away from zero. Both tent endpoints are asymptotic to $a_n$, and $a_nw_n=a_n^{1+\beta}/8$, so the increment has size at least a fixed positive multiple of $a_n^{1+\beta}$. When $\alpha>1/2$, the inequality $1+\beta<3$ also rules out a uniform $O(t^3)$ bound for this construction.

Use the same symmetric cap $f(x)=g(\min(|x+1|,|x|))$. At the actual cutoffs $-1+s/2,s/2$, the exchanged masses both equal $P(s/2)$. The ordinary two-tail formula gives $K(s)=k(s/2)$. The unit translation between the exchanged intervals gives $E'(s)=P(s/2)$, hence $E(s)/s^3\to1/24$. Thus the uniform pairwise Hölder bound and the full interval hold for one cap and its fixed budget. The vanishing density at the anchor also gives $C^2$ regularity there with $H''(1)=B/2$.

[Hölder curvature interval realization in Lean](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/QuadraticCutoffHolderCurvature.quadratic_cutoff_holder_cluster_realization)

[Dyadic Hölder profile and primitive estimate in Lean](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/DyadicHolderCurvaturePulseProfile.dyadic_holder_curvature_pulse_profile)

### Independent powers at the two incoming cutoffs

Suppose $P'=g$ on a right-hand interval and $g$ has a uniform pairwise $\alpha$-Hölder bound there. For $\alpha>0$ and $p\ge1+\alpha$, set $\beta=(p-1)/\alpha$ and $q=p-1+\beta$. If $P(t)=ct^p+o(t^q)$ as $t\downarrow0$, then $g(t)/t^{p-1}\to pc$. The coefficient $c$ and the profile may have either sign. Use a forward window of length $h=\eta t^\beta$. The Hölder contribution divided by $t^{p-1}$ is at most a constant times $\eta^\alpha$. For fixed $\eta$ the primitive remainder contributes $o(1)$ because $ht^{p-1}=\eta t^q$ and $1\le(t+h)/t\le1+\eta$ for $t\le1$. The normalized secant of $ct^p$ approaches $pc$ uniformly as $\eta\downarrow0$, by continuity of the power at $1$. At $p=1+\alpha$, $q=p$, so the leading primitive asymptotic suffices.

[Power density recovery in Lean](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/PowerCutoffHolderPrimitiveRate.density_rate_of_holder_power_primitive)

For the quadratic envelope on $[-1,1]$, fix $r\in(-1,1)$ and use $B=C((r,1])$ and $b=1-r$. Let the cap have density $\max(f,0)$, continuous on the carrier. Define $P_i(t)=\int_0^t g_i(y)\,dy$ for $g_L(t)=f(-1+t)$ and $g_R(t)=f(r+t)$. Apply the density estimate to these two primitives, each with its own Hölder exponent $\alpha_i>0$, power $p_i\ge1+\alpha_i$, and coefficient $c_i>0$. Both pairwise Hölder bounds hold on a common closed right-hand interval within the carrier. The recovered coefficients $p_i c_i$ are positive, so taking the positive part preserves both profiles near their incoming endpoints. Put $p=\max(p_L,p_R)$ and $\sigma=\sum_{i:\,p_i=p}c_i^{-1/p_i}$. For the same cap and budget, the envelope is $C^2$ at $b$, with $H''(b)=B/2$. Both ordinary derivatives exist at $b-s$ for every sufficiently small $s>0$, and
$$
\frac{H''(b-s)-B/2}{s^{p-1}}\longrightarrow (r+1)p\,\sigma^{-p}.
$$
If the powers differ, only the side with the larger power contributes to $\sigma$. If they agree, both coefficients contribute.

[Fixed-budget power curvature in Lean](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/PowerCutoffHolderPrimitiveRate.quadratic_cutoff_power_curvature_of_holder_primitive_remainders)

For example, take $r=0$ and $f(x)=\min(|x+1|,|x|^2)$. The left incoming profile is $t$ near its endpoint and the right one is $t^2$. Their primitives are $t^2/2$ and $t^3/3$. Take $(\alpha_L,\alpha_R)=(1,1/2)$. The right power $p_R=3$ determines the scale and $3((1/3)^{-1/3})^{-3}=1$ is the normalized curvature limit.

For $0<\alpha\le1$, $c>0$ and $p>1+\alpha$, the corresponding density implication fails with an $O(t^q)$ remainder. On $[0,T]$ with $0<T\le1$, take centers $a_n=T2^{-n}$ for $n\ge1$, half-widths $w_n=a_n^\beta/8$, and add nonnegative tents of height $a_n^{p-1}$ to $pc t^{p-1}$. The baseline is Hölder since $t^{p-1}=(t^\alpha)^\beta$, $t^\alpha$ is $\alpha$-Hölder and the outer power with $\beta>1$ is Lipschitz on a bounded nonnegative interval. Each tent satisfies a uniform pairwise Hölder estimate since $a_n^{p-1}/w_n^\alpha=8^\alpha$. Their supremum preserves the bound and disjointness makes the supremum agree pointwise with their sum. A contributing tent has $a_n\le8t/7$ and total mass $a_n^q/8$, so the geometric tail bounds the primitive error by $O(t^q)$. Since $q>p$, the leading primitive coefficient remains $c$. The normalized density is $pc+1$ at the centers and $pc$ at the gap points $3a_n/4$. This construction is a written argument for the density boundary.

[Critical big-O density construction in Lean](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/PowerCutoffHolderSharpness.power_primitive_sharpness)

The construction also gives a fixed-budget curvature counterexample. Put $f(x)=g(\min(|x+1|,|x|))$ and use $r=0$. At $s=2t$, the actual cutoffs are $-1+t$ and $t$. Their densities agree, and $H''(1-2t)-B/2=g(t)/2$ for all sufficiently small $t>0$. The normalized curvature $(H''(1-s)-B/2)/s^{p-1}$ tends to $2^{-p}(pc+1)$ along the center sequence and to $2^{-p}pc$ along the gap sequence. Both incoming primitives retain their leading coefficient and critical big-O error. The envelope is $C^2$ at the anchor, with $H''(1)=B/2$, and its first and second ordinary derivatives exist at the corresponding nearby slopes $1-s$. This example includes $\alpha=1$ when $p>2$.

[Fixed-budget curvature nonconvergence at the critical big-O scale in Lean](lean:D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/PowerCutoffHolderSharpness.quadratic_cutoff_power_bigO_nonconvergence)

## How far can a near-optimal moment difference move?

Keep the nonempty compact carrier, continuous readout, finite cap, common budget and qualifying cutoff of the preceding sections. Let $J$ be the full interval of first-moment differences attained at the fixed slope $b$. For a feasible pair with moment difference $x$ and corrected payoff $Q$, write $\delta=H(b)-Q$. If $l$ and $u$ are the least and greatest points of the maximizing set $T$, use
$$
\omega(\eta)=\sup_{t\in K,\ d(t)<\eta}\operatorname{dist}(t,[l,u]),
\qquad D=\max K-\min K.
$$
For every $\eta>0$ the distance to the optimal interval satisfies
$$
\operatorname{dist}(x,J)\le
m\omega(\eta)+D\left(
\min\bigl\{m,\,\max\{C(0<\tau-d<\eta),C(0<d-\tau<\eta)\}\bigr\}+\frac{\delta}{\eta}
\right).
$$

Use common mass $m=B$ at a positive cutoff and $m=\min(B,C(K))$ at zero. The qualifying tail bounds allow any input pair to be padded to $m$ with the same submeasure of the unused cap on both sides. This preserves $x$ and $Q$. On the removal side, replace the mass below the cutoff and fill the missing part of the strict tail. Resize the existing plateau fill by a submeasure or by a portion of the unused plateau capacity. If the below-cutoff removal mass is $\alpha$ and the missing strict-tail mass is $\beta$, the old and repaired removals share a submeasure that leaves residual mass $\max(\alpha,\beta)$ on each side. The residual moments lie in an interval of length $D\max(\alpha,\beta)$.

[Lean cutoff moment stability theorem](https://github.com/the-omega-institute/trureturing/blob/4f13595ec399f2cecc47757608730d1118b4876b/D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/Stability.lean#L346)

For the addition moment, mass with $d<\eta$ lies within $\omega(\eta)$ of $[l,u]$. The remaining mass contributes an error bounded by $D$ times its mass. The cutoff loss identity charges the three masses at deficit distance at least $\eta$ together against $\delta/\eta$. Use the larger capacity of the two punctured half bands, capped at the common mass $m$. The below-cutoff removal has mass at most $m$, and the strict-tail capacity is also at most $m$. Pairing the repaired removal with additions concentrated at $l$ and at $u$ then compares the original moment difference with the interval of exact optimizers.

This estimate permits atoms at the cutoff and fractional plateau fills. With zero budget or zero capacity every feasible pair vanishes and $J=\{0\}$. The diameter factor in the removal estimate is attained on $K=\{0,1,2\}$ with $d(t)=2-t$, $\tau=1$ and cap weights $(1/2,1,1/2)$. At mass one, removal weights $(0,1/2,1/2)$ repair to $(1/2,1/2,0)$. Each residual has mass $1/2$ and the first moments differ by one.

## A square-root rate under contact growth and linear bands

Let $A,L$ satisfy the growth and band bounds
$$
\operatorname{dist}(t,[l,u])^2\le A d(t)\quad(t\in K),\qquad
\max\{C(0<\tau-d<s),C(0<d-\tau<s)\}\le Ls\quad(s>0).
$$
Pad both sides by the same submeasure of the unused cap to the effective common mass $m$. For the padded measures $P,N$, write $\delta_-$ and $\delta_+$ for the two removal hinge integrals in order, and put
$$
\delta_P=\int d\,dP,\qquad
\delta_N=\int(\tau-d)_+\,dN+\int(d-\tau)_+\,d(C-N).
$$
The exact cutoff loss identity gives $\delta=\delta_P+\delta_N$. The band condition gives $L\ge0$ by taking $s=1$. The budget term vanishes because the padded pair has mass $B$ at a positive cutoff and the cutoff itself is zero in the other case. For the original moment difference $x$ and optimal interval $J$,
$$
\operatorname{dist}(x,J)
\le \sqrt{mA\delta_P}+D\sqrt{2L\max(\delta_-,\delta_+)}
\le \sqrt{mA\delta_P}+D\sqrt{2L\delta_N}
\le \sqrt{(mA+2LD^2)\delta}.
$$

[Lean square-root cutoff bound](https://github.com/the-omega-institute/trureturing/blob/59398d7727466aec256191ff0fd0da5c024d7318/D5/S3/Geometry/ProbabilityTransport/CutoffEnvelope/SquareRoot.lean#L259)

Cauchy–Schwarz and the growth inequality bound the addition moment's distance from $[ml,mu]$ by $\sqrt{mA\delta_P}$. For either removal violation, restrict the relevant measure to the set where its hinge is strictly positive. If that restricted measure has mass $a$, the linear band condition puts at least $a-Ls$ of mass at hinge values greater than or equal to $s$. Integrating in $s$ from $0$ to $a/L$ costs at least $a^2/(2L)$ when $L>0$. For $L=0$ a constant lower bound of $a$ at every scale forces $a=0$. The repair moves the larger of the two violation masses. Each squared mass is bounded by $2L$ times its own hinge integral. Both repairs have mass $m$, and the removal construction permits atoms and fractional fills at the cutoff. Replacing their maximum by the sum and applying Cauchy–Schwarz gives the total-gap bound. If $A<0$, the growth condition forces $d=0$ on $K$. A positive cutoff then has no closed-tail mass, so $m=0$. At zero cutoff both hinge integrals vanish directly. Either way all loss terms vanish. The delimited bands omit the plateau, including any atom it carries. A quantitative bathtub inequality for Lebesgue volume under a regular threshold and a positive normal derivative also relates a deficit to squared displacement, using $L^1$ distance between removal profiles. [Mazari–Ruiz-Balet, Proposition 24](https://arxiv.org/abs/2010.10798)

On $K=[0,1]$, take $d(t)=t^2$, $b=0$, $B=\tau=1$ and $C=2\delta_1$. The pair $(\delta_t,\delta_1)$ uses half the cutoff atom. Here $J=\{-1\}$, $\delta_P=t^2$, $\delta_N=0$ and the distance is $t$. This attains the addition bound with $A=1$ and $L=0$. For a family with only removal loss, take $0<\epsilon\le1$, $d(t)=(2t-1)^2(1+\epsilon t)$, $C=2\delta_0+\epsilon\delta_1$, and $B=\tau=1$. The pair $(\delta_{1/2},\delta_0)$ has $\delta_P=0$, $\delta_N=\epsilon^2$ and moment distance $\epsilon$ to $J=\{1/2-\epsilon\}$. The growth and band bounds hold with $A=1/4$ and $L=1$ throughout the family. This gives the square-root order for the removal contribution.

## Stability under small additions to the cap

Keep the same nonempty compact carrier $K$, continuous readout $F$ and nonnegative budget. Write $H_C(b)$ for the fixed-slope maximum with cap $C$. For any finite additional cap $E$ carried by $K$,
$$
0\le H_{C+E}(b)-H_C(b)\le E(K)\bigl(\max_K G-\min_K G\bigr),
\qquad G(t)=F(t)-bt.
$$
The larger cap contains all the original feasible pairs. For the upper bound, evaluate its cutoff cost at a minimizing cutoff for $C$. The additional hinge integral is bounded by $E(K)$ times the oscillation of $G$. [Lean cap comparison](https://github.com/the-omega-institute/trureturing/blob/1656c3002ab8002798f9f32d2b08642c579106c7/D5/S3/Geometry/ProbabilityTransport/JointCappedTailPerturbation.lean#L36)

Now let $C$ have positive mass at the lower endpoint $a$ alone. Assume a positive budget and that outgoing secants from $a$ are unbounded above. The equal-moment maximum for $C+E$ tends to zero uniformly as $E(K)$ tends to zero. Indeed, the endpoint cap has slope infimum zero. Choose a fixed trial slope with small $H_C$, then use the cap bound at that slope. Adding positive capacity strictly above $a$ yields a minimizing slope by the two-sign criterion. [Lean endpoint perturbation theorem](https://github.com/the-omega-institute/trureturing/blob/1656c3002ab8002798f9f32d2b08642c579106c7/D5/S3/Geometry/ProbabilityTransport/JointCappedTailPerturbation.lean#L91)

Every one of those minimizing slopes eventually exceeds any fixed $L$. Choose $t>a$ in $K$ whose secant exceeds $L$. Moving a fixed positive permitted mass from $a$ to $t$ gives a strictly positive payoff even at $L$. That same move gives at least as much payoff for every $b\le L$ and remains feasible under $C+E$. Once the equal-moment maximum falls below this positive bound, no $b\le L$ minimizes the slope objective. At the upper endpoint, secants unbounded below yield the reversed direction. Thus with the square-root readout and an initial cap at $0$ on $[0,1]$, every minimizing slope tends to positive infinity as the added off-endpoint cap vanishes. With $F(t)=\sqrt{1-t}$ and the initial cap at $1$, the direction is negative infinity.

## Exact value for a cap at two endpoints

Let the carrier be $[0,1]$, the continuous readout $F$ be concave, and the cap be $C=c_0\delta_0+c_1\delta_1$ with $c_0,c_1\ge0$. Write $B=\rho/2$ for the common mass limit and $m=\min(B,c_0+c_1)$. At $m=0$ the maximum is zero. For $m>0$ let
$$
I_m=\left[\max(0,1-c_0/m),\,\min(1,c_1/m)\right],
\qquad D(q)=F(q)-(1-q)F(0)-qF(1).
$$
The equal-moment maximum is $m\max_{q\in I_m}D(q)$. At a maximizing mean $q$, the addition is $m\delta_q$ and the removal is $m(1-q)\delta_0+mq\delta_1$. [Lean exact maximum](https://github.com/the-omega-institute/trureturing/blob/eac6de5d21c050e96f60714179c609388a747259/D5/S3/Geometry/ProbabilityTransport/JointCappedTwoAtom.lean#L346)

To saturate the mass bound, take a feasible pair with mass $u\le m$. The unused cap has at least $m-u$ of mass. Add the same submeasure of that mass from the unused cap to both sides. This preserves the moment defect and the readout difference. [Lean common padding](https://github.com/the-omega-institute/trureturing/blob/eac6de5d21c050e96f60714179c609388a747259/D5/S3/Geometry/ProbabilityTransport/JointCappedTwoAtom.lean#L34) At mass $m$, writing $mq$ for the removal at $1$ gives the interval $I_m$ from the two capacity inequalities. The addition has the same mean $q$, so Jensen's inequality bounds its readout by $mF(q)$. Concentrating the addition at $q$ attains that bound for every feasible mean. A missing endpoint reduces the interval to a point and gives zero gain.

For $F(t)=\sqrt t$ and $B=1$, the chord gap is $\sqrt q-q$, with its peak at $q=1/4$. With $(c_0,c_1)=(1,1/16)$, the allowed interval is $[0,1/16]$, so the maximum is $3/16$ at the right endpoint. With $(c_0,c_1)=(19/100,1)$, the interval is $[81/100,1]$ and the maximum is $9/100$ at the left endpoint. For the concave readout $F(t)=\min(t,2(1-t))$, the unrestricted peak is $2/3$ at $q=2/3$. With $B=2$ and $(c_0,c_1)=(1/4,3/4)$, the entire cap is used and the only mean is $3/4$, giving the value $1/2$.

## Optimal slopes when the budget covers the full cap

Suppose $c_0=A>0$, $c_1=E>0$ and $B\ge A+E$. The full-cap mean is $q=E/(A+E)$. For any continuous concave readout, a slope $b$ minimizes $H_C$ exactly when $F(t)-bt\le F(q)-bq$ for every $t\in[0,1]$. [Lean supporting-slope characterization](https://github.com/the-omega-institute/trureturing/blob/8edc807b152fff52449f10eb3c8830a6bbaae94a/D5/S3/Geometry/ProbabilityTransport/JointCappedFullCapSlope.lean#L229)

The pair with removal $C$ and addition $(A+E)\delta_q$ attains the equal-moment maximum. If a slope is optimal, replacing its addition by $(A+E)\delta_t$ can only lower the corrected payoff, which gives the supporting inequality. Conversely, take any feasible pair and pad it to common mass $A+E$. Padding preserves its corrected payoff and forces the new removal to equal $C$, since a dominated finite measure of the same total mass is equal to the cap. The supporting inequality bounds the added readout after slope correction, and hence bounds every corrected payoff by the equal-moment maximum.

For $F(t)=\sqrt t$, the mean $q$ is an interior point. The only supporting slope there is $1/(2\sqrt q)$, and the exact maximum is $(A+E)(\sqrt q-q)$. [Lean exact square-root optimum](https://github.com/the-omega-institute/trureturing/blob/8edc807b152fff52449f10eb3c8830a6bbaae94a/D5/S3/Geometry/ProbabilityTransport/JointCappedFullCapSlope.lean#L309) [Lean square-root attaining pair](https://github.com/the-omega-institute/trureturing/blob/8edc807b152fff52449f10eb3c8830a6bbaae94a/D5/S3/Geometry/ProbabilityTransport/JointCappedFullCapSlope.lean#L338) Thus
$$
b=\frac12\sqrt{\frac{A+E}{E}},
\qquad M=\sqrt{E(A+E)}-E.
$$
At fixed $A>0$, as $E$ decreases to zero with $B\ge A+E$, the normalized slope $\sqrt E\,b$ tends to $\sqrt A/2$ and the normalized value $M/\sqrt E$ tends to $\sqrt A$. [Lean normalized limits](https://github.com/the-omega-institute/trureturing/blob/8edc807b152fff52449f10eb3c8830a6bbaae94a/D5/S3/Geometry/ProbabilityTransport/JointCappedFullCapSlope.lean#L387)

## Optimal slopes when the mass budget binds

Keep both endpoint capacities positive and let $B>0$. Use the saturated mass $m=\min(B,A+E)$ and pick any maximizer $q$ of the chord gap $D$ on $I_m=[L,U]$. Define the corrected readout $G_b(t)=F(t)-bt$ and its endpoint chord $C_b(r)=(1-r)G_b(0)+rG_b(1)$. The slope $b$ minimizes $H_C$ if and only if $q$ maximizes $G_b$ on $[0,1]$ and minimizes $C_b$ on $I_m$. [Lean slope characterization](https://github.com/the-omega-institute/trureturing/blob/4418cb13924e7f5ebd352149596dcc0dadc0d239/D5/S3/Geometry/ProbabilityTransport/JointCappedActiveBudgetSlope.lean#L336)

At the equal-moment maximizer the corrected payoff is $mD(q)$. Holding the removal fixed and replacing the addition by $m\delta_t$ tests the first condition. Holding the addition fixed and replacing the removal by $m(1-r)\delta_0+mr\delta_1$ for $r\in I_m$ tests the second. Conversely, pad any pair to mass $m$. The corrected addition is at most $mG_b(q)$, and the corrected removal is at least $mC_b(q)$. Their difference is bounded by $mD(q)$, which the equal-moment pair attains.

If $L<U$, the removal condition requires $b\le F(1)-F(0)$ at $q=L$, $b\ge F(1)-F(0)$ at $q=U$, and equality at an interior $q$. When $L=U$, the condition holds for every $b$, as in the full-cap calculation. [Lean endpoint-chord condition](https://github.com/the-omega-institute/trureturing/blob/4418cb13924e7f5ebd352149596dcc0dadc0d239/D5/S3/Geometry/ProbabilityTransport/JointCappedActiveBudgetSlope.lean#L214)

For $F(t)=\sqrt t$, let $q=\max(L,\min(U,1/4))$. Positive capacities ensure $0<q<1$. The only supporting slope at $q$ is $b=1/(2\sqrt q)$, and it satisfies the removal condition. The maximum at this slope is $m(\sqrt q-q)$. In the two $B=1$ examples above, the right-clipped mean $1/16$ gives slope $2$, while the left-clipped mean $81/100$ gives slope $5/9$. With $A=E=B=1$, the mean is $1/4$, the slope is $1$ and the value is $1/4$. [Lean square-root optimum](https://github.com/the-omega-institute/trureturing/blob/4418cb13924e7f5ebd352149596dcc0dadc0d239/D5/S3/Geometry/ProbabilityTransport/JointCappedActiveBudgetSlope.lean#L369)
