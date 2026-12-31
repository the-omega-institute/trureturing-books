# The height cost of exact perpendicular Hopf matching

Fix a native right-factor class represented by $\sigma\in\{-1,1\}^3$. For the signed whole-plane matching problem, let $P=n^\perp$ with $\|n\|=1$ and $n\cdot\sigma=0$. Its angular infimum is $\alpha_0=\arccos(-1/8)$. Write $H_\delta(P,\sigma)$ for the infimum of the full integer-state height bounds of admissible guarded tables and stationary laws, one law for each frozen span, that match the signed targets and all unit-axis Hopf targets on $P$ at all 23 lags and whose maximum sampled angle is strictly less than $\alpha_0+\delta$. [Sharp-angle note and frozen model](https://github.com/the-omega-institute/trureturing-books/blob/a9a1f96b1d67b01400b81b100e305c1be4d64c25/books/omega-unification/en/appendix-g-native-hopf-lift-infimum.md)

## The perpendicular height law {#ou-native-hopf-perpendicular-height-law}

In the frozen model the 24 stations have spacing $T/41$, where $T\in[0.059999999,0.060000001]$. The 23 binary masks, the primitive integer payloads with phase tags, and the period cap of 41 give the finite carrier used below. The inherited mask certificate gives positive weights with total less than one, and the signed target at lag one is strictly positive.

::: {.theorem #thm-ou-native-hopf-perpendicular-height title="The height cost of exact perpendicular Hopf matching" status="written-proof" proof="pf-ou-native-hopf-perpendicular-height" repository="https://github.com/the-omega-institute/trureturing-books" source="The perpendicular height law" request="https://github.com/the-omega-institute/trureturing-requests/issues/4628"}

For $0<\delta\le1$ in radians, uniformly in the plane and the class,

$$
\frac{1}{63^{1/4}\sqrt\delta}\le H_\delta(P,\sigma)\le\frac{39150}{\sqrt\delta}.
$$

The lower bound holds for every original table at a single span. The upper bound uses the fixed 711-row table of the sharp-angle note. At a given $\delta$ its pool of at most twelve binary launch pairs depends on $\sigma$ and works for every perpendicular plane and span. The mixture weights depend on the plane and span. The frozen model permits real mixture probabilities.

:::

::: {.proof #pf-ou-native-hopf-perpendicular-height}

## Lower bound

For a contributing adjacent pair $x,y$ of normalized states, write $\bar x y=c+w$. When the row uses the negative right sign, replace $w$ by $-w$ in the following moment calculation. The native scalar identity is $w\cdot\sigma=c-1$. With probability weights proportional to $1-c$, let $k=\mathbb E c$ and $M=\mathbb E[ww^{\mathsf T}/(1-c)]$. The first signed target is positive at every frozen span, so this reweighting is defined. The Hopf deficit is $2(1-c^2-(u\cdot w)^2)$. Exact matching along $u=\sigma/\sqrt3\in P$ gives

$$
\frac{1-k}{3}=u^{\mathsf T}Mu=\frac12+k.
$$

The first equality uses $w\cdot\sigma=c-1$. Hence $k=-1/8$.

Write $V$ for the full integer source state of height at most $H$ and $G$ for the letter of its fired row. The positive rational scale cancels from the normalized pair, so $c+w=\bar V G(V)/\|V\|^2$ before the sign convention on $w$. Each left or right half-unit multiplication has all matrix entries $\pm1/2$. Their product has entries in $\tfrac12\mathbb Z$ because each numerator over four sums four signs. This holds for the identity letter as well. Thus $c$ has denominator dividing $2\|V\|^2$, and $w$ is rational.

At $c=-1/8$, the vector $z=(w+3\sigma/8)/(3/4)$ would be a rational unit vector in $\sigma^\perp$. After coordinate sign changes, writing such a vector in least integer terms as $(a,b,-a-b)/d$ would give $d^2=2(a^2+ab+b^2)$. The equation first makes $d$ even and then forces $a$ and $b$ even, contradicting least integer terms. Since the contributing mean is $-1/8$, some contributing $c$ is strictly smaller. For that pair, writing $c=m/(2\|V\|^2)$ yields

$$
-\frac18-c=\frac{-\|V\|^2-4m}{8\|V\|^2}\ge\frac{1}{8\|V\|^2}\ge\frac{1}{8H^2}.
$$

For $\alpha=\arccos c>\alpha_0>\pi/2$, the derivative magnitude of cosine on $[\alpha_0,\alpha]$ is bounded by $\sin\alpha_0=\sqrt{63}/8$. Hence $\alpha-\alpha_0\ge1/(\sqrt{63}H^2)$. A family's strict angular budget gives $H>63^{-1/4}\delta^{-1/2}$, yielding the weak inequality for the infimum.

## Upper bound

Set $E=\sigma^\perp$, let $\Pi_E$ be orthogonal projection onto it, and choose a unit vector $u\in E\cap P$. Let $d_0,d_1,d_2$ be the coordinatewise sign transforms by $\sigma$ of $(1,-1,0),(1,0,-1),(0,-1,1)$. Write $e_i=d_i/\sqrt2$. In an orthonormal basis of $E$ these directions are $(1,0),(1/2,\sqrt3/2),(1/2,-\sqrt3/2)$. They give the identity

$$
\lambda_i=\frac23(e_i\cdot u)^2,\qquad
\sum_i\lambda_i=1,\qquad
\sum_i\lambda_i e_i e_i^{\mathsf T}=\frac14\Pi_E+\frac12uu^{\mathsf T}.
$$

Indeed, for $u=(a,b)$ the three squared projections sum to $3/2$. The diagonal entries of the weighted matrix are $1/4+a^2/2$ and $1/4+b^2/2$, and its off-diagonal entry is $ab/2$. This includes the directions where a weight vanishes.

For consecutive powers $(1+\sqrt2)^j=p_j+q_j\sqrt2$ with $j\ge1$, the positive integers satisfy $p_j^2-2q_j^2=(-1)^j$ and $q_{j+1}=p_j+q_j<3q_j$. Choose the first index $j$ with $q_j>\delta^{-1/2}$. Since $q_1=1$, the larger denominator satisfies $q_{j+1}\le9\delta^{-1/2}$. For $k=j,j+1$, put $h_k=p_k/(3q_k)$. The two values $h_k^2$ bracket $2/9$ strictly. Choose probabilities $a_k$ with $\sum_k a_k h_k^2=2/9$ by linear interpolation. Define

$$
t_{i,k,\epsilon}=-\sigma/3+\epsilon h_kd_i,
\qquad \theta_{i,k,\epsilon}=\lambda_i a_k/2,
\qquad \epsilon\in\{-1,1\}.
$$

In the $\theta$-weighted second moment $Q=\sum\theta tt^{\mathsf T}$ the signs cancel the cross terms. As $\|d_i\|^2=2$, the result is

$$
Q=\frac{\sigma\sigma^{\mathsf T}}9+\frac49\left(\frac14\Pi_E+\frac12uu^{\mathsf T}\right).
$$

It has trace $7/9$ and compression $I_P/3$ on $P=\operatorname{span}\{\sigma,u\}$.

For each atom $t$, define the unit quaternion $q(t)=(1+t)^{-1}(t-1)=c+w$ with

$$
c=\frac{\|t\|^2-1}{1+\|t\|^2},\qquad
w=\frac{2t}{1+\|t\|^2}.
$$

Its scalar is negative because $q_k>1$ and $\|t\|^2=7/9+2(-1)^k/(9q_k^2)<1$. On the larger interval $5/9\le s\le1$, the map $c(s)=(s-1)/(s+1)$ has derivative bounded by 2 and $\arccos$ on its image has derivative of magnitude bounded by 2. Thus every mismatch has angular excess at most $8/(9q_k^2)<\delta$. Convert $\theta$ to loss weights $\beta=\theta(1+\|t\|^2)/(1+7/9)$, which sum to one. For a unit axis $v$ the Hopf deficit divided by $1-c$ is $4(\|t\|^2-(v\cdot t)^2)/(1+\|t\|^2)$. Its $\beta$-weighted average on $P$ is exactly

$$
\frac{4((7/9)-(1/3))}{1+7/9}=1.
$$

### Linear height and the guarded table

Write $r=(1+\sigma)/2$. For a pure quaternion $A=d_0$ we have $rA=A\bar r$. Also $\bar r(1+t)\bar r=t-1$ whenever $t\cdot\sigma=-1$. To see the latter, write $B=\sigma/2$, so $\bar r^2=-1/2-B$, $Bt+tB=1$, and $BtB=(3/4)t+B$. Consequently

$$
rA(1+t)\bar r=A(t-1)=A(1+t)q(t).
$$

Multiply $A(1+t)$ by $3q_k$ and divide the resulting integer vector by its positive coordinate gcd to get a primitive $X$. The partner $Y=rX\bar r$ has relative quaternion $q(t)$. Conjugation by $r$ fixes the scalar coordinate and acts on imaginary coordinates by the integral orthogonal matrix $(-I+\sigma\sigma^{\mathsf T}+[\sigma]_\times)/2$, where $[\sigma]_\times v=\sigma\times v$. Hence $Y$ is also integral, primitive and of the same norm. We have

$$
\|X\|\le 3q_k\|A\|\sqrt{1+\|t\|^2}\le6q_k.
$$

This bound uses the denominator of $t$ directly.

Use the original masks, tags and 711 rows of the sharp-angle note, Eqs. (14)–(15). In a mask with consecutive tags $g,g'$ and bits $b,b'$, the row is $(g'/g)G^{b'-b}$ for $G(X)=rX\bar r$. Adjacent tags are coprime. A row with source tag $g$ passes at a state of tag $t'$ exactly if $g$ divides $t'$, since the payload remains primitive after applying its letter. Descending source-tag order gives the intended first passing row. Globally distinct tags give the full mask period at most 41. The unscaled hold works at the unit state. Each supported full state has height at most $725\cdot6\,q_{j+1}\le39150\delta^{-1/2}$.

For span $T$, let $D$ be the frozen 23-lag mask mismatch matrix and $\mu(T)=D^{-1}d(T)$. The sharp-angle note verifies via its pinned dependencies that every entry is positive and their sum is less than $9/10$ on the frozen interval. Give mask $\ell$ with this launch total cycle mass $\mu_\ell(T)\beta/(1-c)$, distribute it uniformly over its phases, and put the remainder on the hold. The total mask mass is less than one because each $c<0$ and the loss weights sum to one. Every equal-bit sample contributes zero. A mismatch has the same signed scalar and Hopf deficit in either order, so the signed target is $D\mu(T)$ and the Hopf target is the same by the exact loss-weight identity. This applies to every lag and every unit $v\in P$ with one stationary law at $T$.

:::

## Relation to the preceding results

The fixed table, frozen span and sharp endpoint come from the pinned sharp-angle note. The preceding fixed-plane and rational-plane height theorems in Experiments quantify relative Hopf readout error under shortest lifts. The theorem here requires exact readouts and quantifies slack in the signed quaternion angle over the perpendicular family. [Fixed-plane height theorem](https://github.com/the-omega-institute/trureturing-experiments/pull/4668) · [Rational-plane height theorem](https://github.com/the-omega-institute/trureturing-experiments/blob/6c5c6ff9531448ddf596d7287e5d1b4549a889ef/experiments/omega-native-hopf-rational-planes/README.md)

## Exact arithmetic check

For $\sigma=(1,-1,1)$, $u=(1,-2,-3)/\sqrt{14}$ and $\delta=1/1000$, the two Pell denominators in the construction are 70 and 169. The three direction weights, in the stated order, are $1/42,16/42,25/42$. The twelve pairs give 8,520 distinct tagged states and one hold. Applying each of the 710 addressed rows to each of these 8,521 states in integer arithmetic gives 6,049,910 tests. The tests check the guard decision and the designated successor at every state. The maximum square of full-state height is $480393917500$. The pinned interval arithmetic confirms positivity of the 23 mask weights and of the hold over the frozen span interval. The continuum statement uses the exact moment identity in the proof.
