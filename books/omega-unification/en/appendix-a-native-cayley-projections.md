# Native Cayley right routes and their Hopf projections

## A minimal native square at each rational Cayley parameter {#ou-native-rational-cayley-square}

Let $m>n>0$ be coprime integers and $c=(m^2-n^2)/(m^2+n^2)$. On the round $S^3$, an exact equal-overlap right join on an integer shell of squared norm $N$ requires $D^2\mid N$, where $D$ is the reduced denominator of $c$, because the gap-two overlap is $c^2$. A whole native four-leg square realizes this minimum $N=D^2$.

Start with $Q=(m^2,mn,mn,n^2)$ and conjugate by $i,j,i,j$ in order. The two involutions commute and the last step returns to the initial lift. The squared norm is $(m^2+n^2)^2$, every adjacent dot product is $m^4-n^4$, and each diagonal has dot product $(m^2-n^2)^2$. The normalized comparisons are therefore $c$ and $c^2$. The two edge actions and the direct diagonal action are conjugations by $i,j,k$, with two-address words $(30030,462)$, $(30030,2145)$, and $(30030,910)$ in execution order.

If $m,n$ have opposite parity, $D=m^2+n^2$ and this shell is already minimal. If both are odd, $D=(m^2+n^2)/2$. Multiply all four quaternions on the left by $A=(1+i+j-k)/2$ and then divide them by two. These transformed vertices are integral. The numerator of the scalar coordinate is $m^2-2mn+n^2$, divisible by four. Changing between rows of the numerator matrix flips two signs. Changing from the initial to another original vertex also flips an even number of signs. As the original coordinates are all odd, either change preserves divisibility by four. The shell norm is thus reduced to $(m^2+n^2)^2/4=D^2$.

After that transform, the two edge actions use left and right factors $(-k,i)$ and $(i,j)$. The diagonal uses $(j,-k)$. Their two-address words are $(14,546)$, $(462,2002)$, and $(33,6)$, respectively. Every word has integral intermediate vectors because its first gate conjugates by a half-unit and its total action is an integral signed coordinate permutation. Each round leg uses the endpoints of its word. The edge endpoint clock is $-\log c$ and the diagonal endpoint clock is $-\log(c^2)$, exactly the sum of two edge endpoint clocks. The intermediate gate overlaps can be negative. [Registered native gate convention](appendix-a-rational-orthogonal-gates.md#sec-ou-rational-orthogonal-gates)

Two addresses are minimal for each edge and diagonal in this family. For $x=n/m\in(0,1)$ and initial representative $(1,x,x,x^2)$, compare all 64 single addresses with the three axis conjugations, allowing either output sign. In the four coordinate differences the monic common polynomial divisor is one of $1,x,x-1,x+1,x(x-1),x(x+1)$. For each axis the respective counts are $(52,4,2,2,2,2)$ at positive sign and $(56,0,4,4,0,0)$ at negative sign. None has a root in $(0,1)$. The transformations relating the vertices and the parity classes carry single addresses to single addresses under conjugation, so the exclusion holds throughout the square.

The [frozen RH input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) places each nontrivial zero with positive ordinate $\gamma$ at $1/2+i\gamma$. Use the per-leg target clock $T_\gamma=-\log((4\gamma^2-1)/(4\gamma^2+1))$. Take $n=1$ and $m$ the nearest odd integer to $2\gamma$. Then $|m/2-\gamma|\le1/2$, and the square at this rational height uses $N=((m^2+1)/2)^2=4\gamma^4+O(\gamma^3)$. Since $T_\gamma\sim1/(2\gamma^2)$ and its derivative is $O(\gamma^{-3})$, each leg matches the target up to relative error $O(\gamma^{-1})$. The diagonal and two-leg clocks at the selected height agree exactly.

Conversely, take exact right pairs on integer shells with equal overlaps $c'$ and endpoint clocks matching $T_\gamma$ to relative error $o(1)$. Then $1-c'\sim1/(2\gamma^2)$. Its reduced denominator satisfies $D'\ge1/(1-c')$, and its shell requires $N\ge(D')^2$. Thus the leading coefficient four is attainable and minimal for vanishing relative clock error. [Cayley critical-line criterion](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap)

## Native right returns across the Cayley interval {#ou-native-cayley-all-slope}

On the specified square preparation put $t=n/m$ and $Q=(1,t,t,t^2)$, with $c=(1-t^2)/(1+t^2)$. Each leg is the short round $S^3$ arc between the endpoints of any finite native word. Its signed endpoint action has bilateral factors $L,R$ among the 24 Hurwitz units, with a possible lift sign absorbed in $L$. The same classification applies to the odd-odd preparation because common left multiplication conjugates the left factor.

For $\ell=2L$ and $r=2R$, the prescribed positive overlap is equivalent to

$$
P_{\ell,r}(t)=\langle Q,\ell Q\bar r\rangle-4(1-t^4)=0.
$$

Enumerate the eight signed doubled coordinate units and the sixteen quadruples of signs for each factor. Multiplying by the three coefficient vectors of $Q$ gives 73 distinct integer comparison polynomials from the 576 pairs. The four zero-polynomial pairs yield the two conjugations by $i$ and $j$. For each nonzero polynomial remove its power of $t$ and divide out the coefficient content. The absolute constant and leading coefficient pairs are $(1,1),(1,2),(1,3),(2,1),(3,1),(3,3)$, with counts $252,16,96,16,96,96$. The rational root test leaves $1/3$ and $1/2$ as the only candidate roots in $(0,1)$. Exact substitution in the respective 192 and 16 comparisons excludes both.

At every rational slope an exact right route therefore follows the same square in either orientation. Each vertex has just the two prescribed neighbors, and a right join forces the two-leg overlap $c^2<1$, excluding a return along the incoming edge. Every cyclic return has a multiple of four legs with positive lifted closing sign. The two orientations have the same indexed Gram matrix and clock. Their tangent-frame transports are inverse. For $M$ repeated squares with $M\alpha^2\to\tau\in(0,\pi)$ and $\alpha=2\arctan t\to0$, the two frame rotations tend to opposite signed angles $\tau$ about the limiting axis, using the single-square angle $4\arcsin(\sin^2(\alpha/2))$. Pairing each transported spin lift with the identity in the AXIOM-Ω scalar kernel gives the same value for inverse lifts, since their scalar parts coincide. An ordered transverse frame comparison detects the difference. The [frozen RH input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) supplies the critical-line real part $1/2$ of the given zero. For its positive ordinate $\gamma$, this applies to the preparations $t=1/m$ with $m$ nearest odd to $2\gamma$.

Now extend the preparation $Q(t)$ to every real $0<t<1$. Exact factorization and root counts give 23 irrational slopes with extra neighbors. For each irreducible factor $f$ with a root in $(0,1)$, take the two ordinary neighbors and all extra images $W=\ell Q\bar r$ with $f\mid P_{\ell,r}$. An unordered pair is a right join exactly when $f$ divides $\langle W_1,W_2\rangle-16(1-t^2)^2$. Only five factors permit off-square right joins. Four are

$$
3t^4+2t^3+2t^2-2t-1,\quad
3t^4+2t^3-2t^2+2t-1,\quad
3t^4-2t^3+2t^2+2t-1,\quad
t^4+2t^3+2t^2+2t-3.
$$

For each quartic the divisibility test gives exactly one additional pair, both of whose actions have inverses outside all right pairs. Distinct image polynomials stay distinct at a degree-four root since their coordinate degrees are at most two. Transporting the pairs by bilateral actions consequently shows that the additional two-leg join has no right extension at either end.

The remaining factor is $t^2+2t-1$, giving $t=\sqrt2-1$ and $\alpha=\pi/4$. The addresses $(1,3)$ in execution order realize $Gx=ix\bar R$ with $R=(1+i+j+k)/2$, so $G^6=-I$. At this root the first two image vectors are $(t,1,t,-1+2t)$ and $(0,2t,1-t,1-t)$. Their dot products with $Q$ are $12t-4$ and $4-8t$, respectively, with $\|Q\|^2=8-16t$. Hence the normalized adjacent and gap-two overlaps are $1/\sqrt2$ and $1/2$ all along the six-leg antipodal route, including the closing seam. To check the shortest cyclic returns using off-square edges, form the directed edge states from actual image residues modulo $t^2+2t-1$. Transport the allowed local pairs to every vertex by the bilateral actions. From each off-square starting edge, the shortest return to the same edge takes four transitions, while the shortest return to its simultaneous negative takes six. [Exact polynomial and graph replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/native-cayley-all-slope.py)

## The horizontal diagonal and the clock defect on the minimum shell {#ou-native-cayley-horizontal-clock}

Put $s=2mn/(m^2+n^2)$, so $c^2+s^2=1$, and write $\alpha=\arccos c$. The four relative quaternions in the square's body frame are $c-sj$, $c-cs\,i+s^2k$, $c+sj$ and $c+cs\,i+s^2k$. Their vectors span the imaginary space. The odd-odd left multiplication cancels from each relative quaternion. For a fixed unit Hopf axis with coordinates $(X,Y,Z)$, the maximum of the four absolute vertical components of the unit leg directions is $\max(|Y|,c|X|+s|Z|)$. Its minimum is $a/\sqrt{1+a^2}$ for $a=\min(c,s)$, by balancing $|Y|$ with $a\sqrt{1-Y^2}$ and placing $(X,Z)$ on the corresponding coordinate. Among registered coordinate axes the minimum is $a$.

The first two legs are horizontal for the Hopf axis $K=-s i-c k$, the cross product of their unit body directions $-j$ and $-ci+sk$. Their relative product has scalar part $c^2$ and $K$-component $s^2$. Consequently the original round diagonal has endpoint clock $-2\log c$. The unique acute horizontal arc reaching the same Hopf base endpoint has overlap $R=\sqrt{c^4+s^4}$. Right multiplication by $\exp(-K\varphi)$ with $\varphi=\arctan(\tan^2\alpha)$ removes the vertical component and gives scalar part $R$. This changes the signed spinor endpoint within the same fibre.

The horizontal endpoint clock is shorter by

$$
\Delta=\log(R/c^2)=-\log\cos\varphi
       =\tfrac12\log(1+\tan^4\alpha).
$$

The replacement has a rational homogeneous direction because multiplying its normalized endpoint by $R$ clears the only irrational denominator. Its overlap cannot occur on the original rational common shell. If $R$ were rational, clearing denominators would express the sum of two nonzero integer fourth powers as a square. In a primitive such equation one of the two bases is even by reduction modulo 16. Parametrize the resulting primitive right triangle as $a^2=u^2-v^2$, $b^2=2uv$ and $d=u^2+v^2$, with $b$ even and $u,v$ coprime. Then $u=r^2$, $v=2h^2$. A second primitive triangle has legs $a,2h^2$ and hypotenuse $r^2$, giving $h^2=xy$ and $r^2=x^2+y^2$ with $x,y$ coprime. Both $x$ and $y$ are squares and $r<d$, giving a smaller positive solution by descent.

The [frozen RH input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) places a given nontrivial zero with positive ordinate $\gamma$ at $1/2+i\gamma$. For its Cayley calibration take $n=1$ and $m$ nearest odd to $2\gamma$. Then $\alpha\sim\gamma^{-1}$ and the minimum squared shell norm obeys $N\sim4\gamma^4$. The correction angle is $\varphi\sim\gamma^{-2}$, with $\sqrt N\,\varphi\to2$, and the overlap-clock deficit satisfies $N\Delta\to2$. For arcs traveling at constant angular speed $v$, the broken route exceeds the original round diagonal in time by $(2-\sqrt2)\alpha/v+O(\alpha^3)$ for fixed $v$. The horizontal adjustment of that diagonal changes its angle by $\arccos(c^2)-\arccos R\sim\alpha^3/(2\sqrt2)$, obtained by the mean value theorem for cosine and $R-c^2\sim\alpha^4/2$. The planar constant-speed S-arc has equal lengths $\pi r+\pi s=\pi(r+s)$ for its prescribed semicircles. Each clock relation refers to its own path and metric. [Planar S-arc calibration](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-s-arc-calibration)

## Six horizontal legs and three projected replacements {#ou-native-cayley-horizontal-antipode}

At $t=\sqrt2-1$, take the unit normalization $q_0$ of $(1,t,t,1-2t)$ and fix the registered Hopf axis $k$. Set $c=1/\sqrt2$, $A=c(1-j)$ and $B=c(1-i)$. The right multipliers $A,B$ give horizontal legs of angle $\pi/4$ with perpendicular incident directions. Three repetitions of this ordered pair give an antipodal route, since $AB=(1-i-j-k)/2$ has scalar part $1/2$ and $(AB)^3=-1$. Its six endpoint maps use the ordered address words $(1,33),(1,429),(1,429),(1,39),(7,33),(7,33)$. These identities can be checked in $\mathbb Q[t]/(t^2+2t-1)$ by multiplying each signed endpoint by its word.

With $Z=c(1+k)$, the identity $ABZ=B$ gives a horizontal direct replacement of the first right pair. To lift the projected replacement at every paired endpoint, put $q_{2r}=q_0(AB)^r$ and $p_r=q_{2r} Z^r$ for $r=0,1,2,3$. Then $p_r k\bar p_r=q_{2r}k\bar q_{2r}$ and the shorter route has body factors

$$
\bar p_r p_{r+1}=Z^{-r} B Z^r.
$$

They all have overlap $c$ and lie in the horizontal plane. Consecutive body directions differ by the quarter-turn induced by $Z$, yielding right joins at both interior vertices of the three-arc route. The registered words $(1,231),(1,231),(1,21)$ implement the three signed endpoint maps. This gives equality of the four projected samples and a common closed Hopf base endpoint.

The six-leg endpoint is $-q_0$ and the three-arc endpoint is $p_3=q_0 Z^{-1}$. Their horizontal lifts therefore register distinct fibre phases, $\pi$ and $-\pi/4$. The signed AXIOM-Ω scores of the two final lifts against the starting lift $q_0$ are $0$ and $(1+1/\sqrt2)/2$, respectively. The corresponding relative spinors are $\bar q_0q_6=-1$ and $\bar q_0p_3=Z^{-1}$. The total endpoint overlap clocks are $3\log 2$ and $(3/2)\log 2$, while round travel at fixed angular speed $v$ takes $3\pi/(2v)$ and $3\pi/(4v)$. The comparison identifies the selected projected vertices of the paths. The lengths, the lift phases and the intervening arcs carry additional data.

## The sharp clock margin near a short native edge {#ou-native-cayley-short-margin}

Fix the Cayley preparation $q=(1,t,t,t^2)/(1+t^2)$ with $0<t\le1/6$ and its square overlap $c=(1-t^2)/(1+t^2)$. Among the other signed native endpoints of $q$, the closest overlap to $c$ has value $c+d(t)$, where

$$
d(t)=\frac{t^2(1-t)^2}{(1+t^2)^2}.
$$

For a signed bilateral action $G$ moving $1$, the spherical displacement of $1$ is at least $\pi/3$. The distance $\rho$ from $q$ to $1$ satisfies $\tan\rho=t\sqrt{2+t^2}<1/4$, hence $d_{S^3}(q,Gq)>\pi/3-1/2>1/2$. Its overlap is less than $9/10$, leaving a larger gap because $c\ge35/37$ and $d(t)\le1/36$.

Every action fixing $1$ is Hurwitz conjugation. For the imaginary coordinates $(t,t,t^2)$, the four diagonal rotations give dot products $2t^2+t^4,-t^4,-t^4,-2t^2+t^4$. The signed cyclic permutations give $t^2+2t^3,t^2-2t^3$ or $-t^2$. The square uses the value $-t^4$. The nearest different imaginary dot product is $t^2-2t^3$, attained by the rotation $(t,t,t^2)\mapsto(t,-t^2,-t)$, and normalization gives the displayed margin. Bilateral isometries carry the calculation to the other square vertices and to the odd-odd preparation.

For positive overlaps the nearest different endpoint clock is shorter than $-\log c$ by $d_{\log}=\log(1+d/c)$. The clock distance on the lower-overlap side is at least $-\log(1-d/c)>d_{\log}$. At a fixed preparation, an additive readout error below half the respective overlap or clock margin distinguishes the square-neighbor class from the remaining endpoints. Equality admits an ambiguous midpoint. The two square neighbors have the same scalar readout.

The [frozen RH input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) supplies the critical-line real part $1/2$ of the given nontrivial zero with positive ordinate $\gamma$. Take $t=1/m$ with $m$ nearest odd to $2\gamma$. Then $d\sim d_{\log}\sim1/(4\gamma^2)$, and the discrepancy between $-\log c$ and the target clock is $O(\gamma^{-3})$. It consumes an $O(\gamma^{-1})$ fraction of the half-margin. The exact prepared clock is asymptotic to $2t^2$, so the relative half-margin tends to $1/4$.

## The guard margin for resolving the Cayley fold {#ou-native-cayley-guard-resolution}

`MODEL / ARGUED` Compare the direct diagonal with the bend beginning with conjugation by $i$. At the launch $q=(1,t,t,t^2)/(1+t^2)$, admit a one-step readout with overlap $W$ if $\min(W,1-W)\ge\tau$. The menu uses all ordered pairs of admitted input and analyzer settings at each route label. Take $t=n/m\to0$ through reduced positive fractions and allow any positive margin $\tau=\tau(t)$. Put $h=2\arctan t$, $\Phi=2\arctan(t^2)$ for the relative Levi-Civita angle, $d=\sin(\Phi/2)=t^2/\sqrt{1+t^4}$, and $D=(1+t^2)^2$. For all sufficiently small $t$ the three cutoffs are ordered as displayed. [Calibrated Cayley experiment](appendix-g-prime-moment-resolution.md#ou-zeta-transport-native-cayley-bend)

$$
\tau_*=\frac{2t+t^2+t^4}{D}
<\tau_{\rm switch}=\frac12-\frac{t(1-t)^2}{D}
<\tau_{\max}=\frac12-\frac{t^2(1-t^2)}{D}.
$$

For a nonempty menu, the smallest report error allowing identical transcript laws is $\rho$. The asymptotics are uniform in $\tau$ on each indicated range.

$$
\rho=
\begin{cases}
\frac12\sqrt{3/5}\,d+O(dt), & 0<\tau\le\tau_*,\\
(1+\sqrt2)\,dt+O(dt^2), & \tau_*<\tau\le\tau_{\rm switch},\\
\sqrt3\,dt+O(dt^2), & \tau_{\rm switch}<\tau\le\tau_{\max}.
\end{cases}
$$

At each cutoff the settings attaining equality are still admitted. For $\tau>\tau_{\max}$ the menu is empty and the nonempty-query definition of $\rho$ is inapplicable. On each nonempty branch the optimal full-spectrum call budget has geometric factor of order $(\rho-\eta)^{-2}$ for every $0\le\eta<\rho$, using the exact threshold $\rho$. For errors at most $(1-\epsilon)\rho$ with fixed $0<\epsilon<1$, this is of order $h^{-4}$ on the first branch and $h^{-6}$ on both higher branches. With $t=1/m$ and $m$ the nearest odd integer to $2\gamma$, one has $h\sim\gamma^{-1}$ and $\tau_*\sim\gamma^{-1}$. [Frozen-RH Cayley preparation](#ou-native-rational-cayley-square)

### The guard cutoffs

Write the trigrams as $L=(1+a)/2$, $R=(1+b)/2$, with $a=(x,y,z)$ and $b=(u,v,w)$ having entries in $\{\pm1\}$. For the body readout let $r=\bar qLq\bar R$ and $V=r i\bar r$. Its overlap is $W=\operatorname{Re}r=(1+a^{\mathsf T}Q b)/4$, where $Q=\operatorname{Ad}_q$. With $c=\cos h$ and $s=\sin h$, the identity $q=\exp(ih/2)\exp(jh/2)$ gives

$$
Q=
\begin{pmatrix}
c&0&s\\
s^2&c&-sc\\
-sc&s&c^2
\end{pmatrix}.
$$

At $t=0$, the numbers of differing signs $0,1,2,3$ give overlaps $1,1/2,0,-1/2$, respectively. The corresponding seed values of $r$ in the first three classes are the identity, a half-integral Hurwitz unit, and a signed coordinate imaginary unit. This follows by multiplying $L\bar R$ and using the 24 Hurwitz units. The respective directions of $V$ are $i$, a signed $j$ or $k$, and a signed $i$. Smoothness on the finite alphabet gives $O(t)$ perturbations of these axes. The last class stays outside the strict guard.

The distance-zero margins are $O(t^2)$ because $W$ has a maximum at $t=0$. At distance two the admissible margin equals $W$ for small $t$. Its linear coefficient is $[(x-y)w+z(v-u)]/2$. This is at most $2$, with equality precisely when $x=w=-y$ and $z=v=-u$. The seed overlap condition then reads $-zw=-1$, so $z=w$. The two addresses are $(+-+,-++)$ and $(-+-,+--)$. Substituting either into $Q$ gives $W=(1-c+(1+c)s)/2=\tau_*(t)$. The other distance-two coefficients are at most $1$. Thus $\tau_*$ is the maximum margin of a letter whose axis tends to $\pm i$. The first maximizing letter tends to $+i$. At the odd-odd minimum shell one conjugates its left factor by the unit used in the [common left translation](#ou-native-rational-cayley-square), preserving $r$ exactly.

For the distance-one letters put $P=D(W-1/2)$. Substituting $c=(1-t^2)/(1+t^2)$ and $s=2t/(1+t^2)$ into $Q$ gives

$$
\begin{aligned}
4P={}&2[(x-y)w+z(v-u)]t+(4yu-2zw-2)t^2\\
     &+2[(x+y)w+z(u+v)]t^3+(-xu-yv+zw-1)t^4 .
\end{aligned}
$$

Its possible magnitudes, in strictly increasing order for small positive $t$, are

$$
(p_1,p_2,p_3,p_4,p_5,p_6)=
(t^2(1-t^2),\,t(1-t)^2,\,t(1-t^2),\,t(1+t)^2,\,2t-t^2-t^4,\,2t+t^2+t^4).
$$

In the table a signed index $s_0$ means $P=\operatorname{sgn}(s_0)p_{|s_0|}$. The column specifies the sign of $a$ to flip to obtain $b$. Simultaneously negating both triples preserves $P$, so these rows cover all 24 distance-one letters.

| $a$ | Flip first | Flip second | Flip third |
|---|---:|---:|---:|
| $+++$ | $2$ | $-3$ | $1$ |
| $++-$ | $-4$ | $3$ | $1$ |
| $+-+$ | $3$ | $2$ | $-6$ |
| $+--$ | $-3$ | $-4$ | $5$ |

At the successive levels $1/2-p_\nu/D$ in decreasing order, $4,4,8,4,2,2$ letters enter. The highest two levels are $\tau_{\max}$ and $\tau_{\rm switch}$. Even the lowest of the six lies above $\tau_*$ for small $t$.

### The optimal common frame

Absorb the common transport and write the flat labels as $A,A$ and the curved labels as $BU^{-1/2},BU^{1/2}$ for $A,B\in SO(3)$. The relative rotation $U$ acts about $k$ through angle $\Phi$ after choosing the route order. Put $K V=k\times V$. The curved scalar centers for input $V$ and analyzer $N$ differ by $2d\,N^{\mathsf T}BKV$. Each is $N^{\mathsf T}BV\pm d\,N^{\mathsf T}BKV+O(d^2)$. Use the [finite signed query definitions](appendix-g-prime-moment-resolution.md#ou-zeta-transport-finite-signed-queries) of $g_\eta$ and $\rho$. For $\ell=d$ or $dt$ and $\eta=O(\ell)$, a trial frame giving $g_0=O(\ell)$ implies that, at minimizing frames for $g_\eta$, the flat and curved centers differ by $O(\ell)$. If the three center polar sines of one query are at most $S+O(t)$, four center-to-interval moves and two gaps give

$$
d\,|N^{\mathsf T}BKV|\le g_\eta+2\eta S+O(\ell t).
$$

Here each move is bounded by $\eta(S+O(t))+O(\eta^2)$, by Taylor expansion of cosine including clipped intervals. With $A=B$ and sines bounded away from zero, a discrepancy of magnitude $D=O(\ell)$ gives angular discrepancy $D/S+O(\ell t)$ and scalar gap $(D-2\eta S)_++O(\ell t)$ whenever the sine is $S+O(t)$.

On the branch $\tau\le\tau_*$, all three coordinate axes occur as limits up to sign. For a row $(x_0,y_0,z_0)$ of $B$, set $M=\max(|x_0|,|y_0|)$ and $m_0=\min(|x_0|,|y_0|)$. Choose the input tending to $i$ or $j$ associated to the smaller entry. Then $|N^{\mathsf T}BKV|=M+O(t)$ and the center magnitudes are $m_0+O(t)$ at the minimizing frames. Since $m_0\le1/\sqrt2$, their sines equal $S=\sqrt{M^2+z_0^2}$ up to $O(t)$. Taking $\eta=\rho$ yields the row lower bound $\rho\ge d M/(2S)-O(dt)$. The choice $A=B$ gives $\rho\le\Phi/4$, so this use of the scale $d$ is valid. For a trial frame with limiting entries bounded away from the poles, the largest leading angular discrepancy in that row is $d M/S$. The other input in $i,j$ gives ratio $m_0/\sqrt{m_0^2+z_0^2}$, which is no larger. An input tending to $k$ contributes $O(dt)$.

For three orthogonal rows the maximum of $M/S$ is at least $\sqrt{3/5}$. If some $z_0=0$, that row gives $1$. Otherwise divide each row by its last entry. The three planar vectors so obtained have pairwise dot product $-1$. Denote their maximum absolute coordinate by $R_0$. Their negative mutual dot products prevent any two from sharing a closed quadrant. By reflections, coordinate exchange and reordering, write them as $(a_0,b_0),(-c_0,e_0),(-f_0,-g_0)$ with nonnegative coordinates. Then $a_0c_0-b_0e_0=e_0g_0-c_0f_0=a_0f_0+b_0g_0=1$, so $c_0,e_0\in[1/R_0,R_0]$, and

$$
1\le R_0(b_0+f_0)\le R_0\left(\frac{R_0c_0-1}{e_0}+\frac{R_0e_0-1}{c_0}\right).
$$

The rightmost expression is convex in each variable separately on the indicated square. Its corner values are $0$, $R_0^2(R_0^2-1)$ twice and $2(R_0^2-1)$. If $R_0^2<3/2$, all are less than one. Thus some row satisfies $M/|z_0|\ge\sqrt{3/2}$, which gives the claimed bound on $M/S$. With $u_0=\sqrt6/4$, the rows $(3/4,1/4,u_0)$, $(-u_0,u_0,1/2)$ and $(-1/4,-3/4,u_0)$ form a proper rotation and realize equality in the leading term. Those same row lower bounds give $g_\eta\ge(\sqrt{3/5}d-2\eta)_+/\sqrt2-O(dt)$.

Call this rotation $B_*$ and put $R_*=\sqrt{3/2}$. The leading frame problem on the lowest branch has exactly 96 rotations attaining equality. They are the matrices of determinant one obtained from $B_*$ by permuting and changing signs of rows and by signed permutations of the first two columns.

For $R_0$ close to $R_*$, interpolate first in $c_0$ and then in $e_0$ to bound the convex expression by the weighted average of its four corner values. The weight at $(R_0,R_0)$ is

$$
\frac{c_0-1/R_0}{R_0-1/R_0}\,\frac{e_0-1/R_0}{R_0-1/R_0}.
$$

This corner gives $1+O(R_0-R_*)$ and the other corners give at most $3/4$ at $R_0=R_*$. The weighted average is at least one, so the displayed weight is at least $1-O(R_0-R_*)$. Both factors lie in $[0,1]$, giving $c_0,e_0=R_*+O(R_0-R_*)$. The individual bounds $b_0\le(R_0c_0-1)/e_0$ and $f_0\le(R_0e_0-1)/c_0$, together with $b_0+f_0\ge1/R_0$, give $b_0,f_0=R_*/3+O(R_0-R_*)$. Recover $a_0,g_0$ from the dot product equations and normalize the rows to unit length. The result is within $O(R_0-R_*)$ of $B_*$. Undoing the quadrant and row sign operations gives a nearby matrix with the original frame's determinant, since the two orthogonal matrices are sufficiently close.

At equality these errors vanish. Swapping the first two columns of $B_*$ is the same as swapping the outer rows and negating the first two columns, so there are six absolute row orders. For each order the three row signs and the two signs on the first two columns produce $2^5$ distinct choices. All entries are nonzero, and the final column identifies the row signs. Negating any row pairs the positive and negative determinants, giving 16 proper rotations for each row order.

Above $\tau_*$ all admitted letters have distance one. Orient each direction toward its positive limiting axis $E\in\{j,k\}$. Flipping a direction complements the polar angles in both worlds and preserves the comparison. Write its $i$ coordinate as $t\alpha_V+O(t^2)$. For a trigram $L$, $\operatorname{Ad}_L v=(a(a\cdot v)-v+a\times v)/2$. This signed three-cycle has opposite permutation direction for the two values of $xyz$. Since $a,b$ have opposite sign products, $\operatorname{Ad}_L\operatorname{Ad}_{\bar R}i$ is along $k$ for $xyz=1$ and along $j$ for $xyz=-1$. Differentiating the oriented readout gives $V'(0)=2(\operatorname{Ad}_L(i+j)-(i+j))\times E$. Thus $\alpha_V=2(z-1)$ on $k$ and $\alpha_V=2y$ on $j$.

At the highest level the four letters $(+++,++-)$, $(--+,---)$, $(++-,+++)$ and $(---,--+)$ give $(E,\alpha_V)=(k,0),(k,0),(j,2),(j,-2)$, respectively. At $\tau_{\rm switch}$ the letter $(-+-,---)$ supplies $(k,-4)$. The slope formula bounds all later additions by those same extrema. Hence the analyzer slope half-ranges $(r_j,r_k)$ are $(2,0)$ on the highest nonempty branch and $(2,2)$ on the middle branch. The two extreme input slopes on $j$ are available on both.

For the middle branch let $B_0$ rotate about $i$ by $\pi/4$. Set $A=B=T B_0$ with $T$ rotating $i$ toward $k$ through $2t$. For an analyzer approaching $E$, one has $N^{\mathsf T}Bi=t(\alpha_N-\mu_E)+O(t^2)$ with $\mu_j=0,\mu_k=-2$, and $|N^{\mathsf T}Bj|=1/\sqrt2+O(t)$. Since $KV=V_i j-V_j i$, the measured skew term is bounded by $(2+\sqrt2)t+O(t^2)$ for $V$ approaching $j$ and by $2\sqrt2\,t+O(t^2)$ for $V$ approaching $k$. All limiting polar sines are $1/\sqrt2$.

For the highest branch take $A=B$ to rotate about $i$ by $\pi/3$. For $V$ approaching $j$, the skew term is $t(\alpha_V B_{Ej}-\alpha_N)+O(t^2)$. Its absolute bounds for $E=j,k$ are $3t+O(t^2)$ and $\sqrt3\,t+O(t^2)$, and the polar sines are $\sqrt3/2+O(t)$ and $1/2+O(t)$ respectively. For $V$ approaching $k$, both $V_i=O(t^2)$ and $V_j=O(t)$, so the skew term is $O(t^2)$. These queries also have sines bounded away from zero. Dividing by the polar sines and halving the angular discrepancy gives the claimed upper bounds for $\rho$ on the two branches.

For the lower bounds take minimizing frames for $g_\eta$ with $\eta=O(dt)$. The trials give $g_\eta=O(dt)$ and thus flat and curved scalar centers differ by $O(dt)$. The difference of the curved centers bounds the skew terms by $O(t)$. An input approaching $j$ and two analyzers approaching $j,k$ force $B_{ji},B_{ki}=O(t)$. Consequently $B_{ii}=\sigma+O(t^2)$ with $\sigma=\pm1$ and $B_{ij}=O(t)$. For inputs approaching $j$ and analyzers approaching $E$,

$$
N^{\mathsf T}BKV=-B_{Ei}+t(\alpha_V B_{Ej}-\sigma\alpha_N)+O(t^2).
$$

The two slopes can be selected independently, so some query has skew magnitude at least $t(2|B_{Ej}|+r_E)-O(t^2)$. For that query the curved polar sines are $S_E+O(t)$ with $S_E=\|E\times Bj\|=\sqrt{1-B_{Ej}^2}$ by the norm inequality for the cross products. The flat sine differs from either curved sine by $O(\sqrt{dt})$ because the squared sines differ by $O(dt)$. The interval inequality therefore gives, including at the poles,

$$
dt(2|B_{Ej}|+r_E)\le g_\eta+2\eta S_E+O(dt^2).
$$

Write $X=|B_{jj}|$ and $Y=|B_{kj}|$, so $X^2+Y^2=1-O(t^2)$. On the middle branch the larger entry is at least $1/\sqrt2-O(t^2)$ and $r_E=2$ for either row. With the middle trial this gives the matching estimate

$$
g_\eta=\big((2+\sqrt2)dt-\sqrt2\,\eta\big)_+ +O(dt^2)
\qquad (\eta=O(dt)).
$$

On the highest branch, if $X\ge1/2$, the $j$ row gives $g_\eta\ge 3dt-\sqrt3\,\eta-O(dt^2)$. Otherwise $Y\ge\sqrt3/2-O(t^2)$ and the $k$ row gives $g_\eta\ge\sqrt3\,dt-\eta-O(dt^2)$. In both higher branches, setting $\eta=\rho$ makes $g_\rho=0$ and gives the matching lower bounds for $\rho$.

### Scalar separation up to the exact angular threshold

On the highest branch put $\lambda=\eta/(dt)$. Uniformly on bounded ranges of $\lambda\ge0$,

$$
g_\eta=dt\,\left(1+(1-\lambda)\sqrt{2-(1+\lambda)^{-2}}\right)_+ + O(dt^2).
$$

Normalize $(X,Y)$ to $(x_1,y_1)=(\cos\theta,\sin\theta)$ with $0\le\theta\le\pi/2$. Each coordinate changes by $O(t^2)$. The identities $S_j=\sqrt{B_{ij}^2+Y^2}$ and $S_k=\sqrt{B_{ij}^2+X^2}$ give $S_j=y_1+O(t)$ and $S_k=x_1+O(t)$ even near a pole. Divide both row inequalities by $dt$. Together with nonnegativity they bound $g_\eta/(dt)$ below by the minimum over $\theta$ of the following expression, up to $O(t)$.

$$
\max(0,\,2x_1+2-2\lambda y_1,\,2y_1-2\lambda x_1).
$$

Taking $A=B$ to rotate about $i$ through $\theta$ gives the matching upper bound. For inputs tending to $j$, the largest skew magnitude in the two rows is $(2x_1+2)t+O(t^2)$ and $2y_1t+O(t^2)$, respectively. The polar sines in the two rows are $y_1+O(t)$ and $x_1+O(t)$. Inputs tending to $k$ have center discrepancy $O(dt^2)$. At each query the scalar discrepancy between the flat center and either curved center is $d|N^{\mathsf T}BKV|+O(d^2)$. For a center at polar angle $p$, either endpoint of its scalar interval moves by $\eta\sin p+O(\eta^2)$. A clipped endpoint occurs within angular distance $\eta$ of a pole, where $\eta\sin p=O(\eta^2)$, so the estimate holds there as well. These endpoint movements give the displayed maximum as the leading scalar gap for the trial frames.

The first signed term decreases and the second increases with $\theta$. They meet at $y_1-x_1=(1+\lambda)^{-1}$, with $\theta=\pi/2$ at $\lambda=0$. Their average is $1+(1-\lambda)(x_1+y_1)$, and $x_1+y_1=\sqrt{2-(1+\lambda)^{-2}}$. Taking the positive part gives the formula. Its leading profile first vanishes at $\lambda=\sqrt3$. A fixed fractional distance below the exact threshold gives $g_\eta\asymp dt$ on each higher branch.

To estimate the gap up to the exact threshold, put $e=\rho-\eta>0$ and $\xi=e/(dt)$. At frames minimizing $\rho$, every angular discrepancy is at most $2\rho$, so the cosine Lipschitz bound gives $g_\eta\le2e$. At frames minimizing $g_\eta$, the two row inequalities now give

$$
2|B_{Ej}|+r_E-2c\sqrt{1-B_{Ej}^2}\le O(t+\xi),\qquad E=j,k,
$$

where $c=1+\sqrt2$ on the middle branch and $c=\sqrt3$ on the highest branch. The function $2u+r_E-2c\sqrt{1-u^2}$ increases by at least twice the increase of $u$. On the highest branch its roots are $1/2,\sqrt3/2$ in row order $j,k$, so $X,Y$ are at most their respective roots plus $O(t+\xi)$. On the middle branch use the upper bound from the positive-part formula at the actual $\lambda=\eta/(dt)$. For all $0\le\eta\le\rho$, it gives $g_\eta/(dt)\le 2+\sqrt2-\sqrt2\lambda+O(t)$ since $\rho/(dt)=1+\sqrt2+O(t)$. The right side without the error is the value of $2u+2-2\lambda\sqrt{1-u^2}$ at $u=1/\sqrt2$. This function has the same monotonicity bound, so $X,Y\le 1/\sqrt2+O(t)$ uniformly. In both cases the squares of the reference entries sum to one and $X^2+Y^2=1-O(t^2)$, giving matching lower bounds. Angular minimizers satisfy these estimates with $\eta=\rho$ and $\xi=0$.

Since $Bi$ is within $O(t)$ of $\pm i$, the $j,k$ block $C$ differs by $O(t^2)$ from the orthogonal matrix $C(C^{\mathsf T}C)^{-1/2}$. The diagonal magnitudes of this matrix coincide, as do the off-diagonal magnitudes. The curved centers are within $O(t)$ of the corresponding entries and the flat center differs from either curved center by $O(dt)$. Thus the midpoint sines are $1/\sqrt2+O(t)$ on the middle branch over the full error interval. On the highest branch they lie between $1/2-O(t+\xi)$ and $\sqrt3/2+O(t+\xi)$ for small $\xi$. These centers stay away from the poles.

For ordered polar angles $p_-\le p_+$ the positive gap is $2\sin((p_-+p_+)/2)\sin((p_+-p_-)/2-\eta)$. A scalar minimizing pair has some discrepancy at least $2\rho$, giving a lower bound from that query's midpoint sine and $\sin e$. At an angular minimizing pair every discrepancy is at most $2\rho$, giving an upper bound from the largest midpoint sine at $\xi=0$. The angles are $O(dt)$ apart and $\sin e/e=1+O(e^2)$. It follows that on the middle branch $g_\eta/e=\sqrt2+O(t)$ uniformly for $0\le\eta<\rho$. On the highest branch the same argument gives $1-O(t+\xi)\le g_\eta/e\le\sqrt3+O(t)$ near the threshold. The fixed-fraction estimate gives $g_\eta\asymp e$ elsewhere.

**The slope at the exact threshold on the highest branch.**

On the highest branch, uniformly for $e>0$ and $\delta=t+e/(dt)$ sufficiently small,

$$
\frac{g_\eta}{e}=6\sqrt3-9+O(\delta).
$$

The proof compares minimizers at $\eta$ and at the exact $\rho$. At either starting pair, the absolute center discrepancies are $O(dt)$ and the two row magnitudes obey $(X,Y)=(1/2,\sqrt3/2)+O(\delta)$. Keeping the row offset in the skew expansion above gives a maximal skew of $|B_{Ei}|+t(2|B_{Ej}|+r_E)+O(t^2)$ for $j$ inputs, because the signed extrema are symmetric. Let $U_s=U^{s/2}$ for label $s=\pm1$, $x=N^{\mathsf T}AV$, $y=N^{\mathsf T}BU_sV$, and $S_E=\sqrt{1-B_{Ej}^2}$. At either starting error level $\lambda\in\{\eta,\rho\}$, the cosine interval bound gives $|x-y|\le g_\lambda+2\lambda S_E+O(dt^2)$ for the corresponding centers. Maximizing over the two route labels gives $|N^{\mathsf T}(A-B)V|+d|N^{\mathsf T}BKV|+O(d^2)$. Using $g_\lambda\le2e$, $2\lambda/d=2\sqrt3\,t+O(t\delta)$ and $d=O(t^2)$ in these bounds yields $B_{ji},B_{ki}=O(t\delta)$.

Let $v_\pm=j\pm2ti+O(t^2)$ be the oriented $j$ settings and take one oriented $k$ setting $w=k+2tj+O(t^2)$, using the direction derivative above. Put $L=A-B$. Averaging the two label discrepancies gives $N^{\mathsf T}LV=O(dt)$ because $(U_++U_-)/2=I+O(d^2)$. This bound and the analyzer basis $(v_+-v_-)/(4t),v_+,w$ with bounded inverse give $Lv_+,Lw=O(d)$. Since $A$ and $B$ preserve cross products, $L(v_+\times w)=(Lv_+)\times(Aw)+(Bv_+)\times(Lw)=O(d)$. These three input vectors also have a bounded basis inverse, so $L=O(d)$. Testing $v_+,w$ on both sides again and replacing them by $j,k$ gives planar entries $O(dt)$.

For the $k$ analyzer both $j$ inputs attain the leading skew magnitude $\sqrt3\,t$. For the $j$ analyzer, the leading magnitude $3t$ occurs on $(N,V)=(v_{-ma},v_a)$ with $a=\pm1$ and $m=\operatorname{sgn}(B_{ii}B_{jj})$. The center bound and the maximum over labels now force $N^{\mathsf T}LV=O(dt\delta)$ on these pairs. Expanding the $w$-analyzer measurements gives $L_{kj}+2atL_{ki}=O(dt\delta)$, since the term $2tL_{jj}$ is $O(dt^2)$ and second-order setting errors are $O(t^2d)$. The $j$-analyzer expansions give $L_{jj}+2at(L_{ji}-mL_{ij})=O(dt\delta)$. Adding and subtracting the equations for $a=\pm1$ gives $L_{kj},L_{jj}=O(dt\delta)$ and $L_{ki},L_{ji}-mL_{ij}=O(d\delta)$.

Write $\sigma=\operatorname{sgn}(B_{ii})$. Orthogonality of the first two columns gives $\sigma L_{ij}+B_{jj}L_{ji}+B_{kj}L_{ki}=O(dt)$ by expanding $A^{\mathsf T}A=B^{\mathsf T}B$ and using $L=O(d)$ and the coarse bounds on $B$. Hence $(1+|B_{jj}|)L_{ji}=O(d\delta)$, which also gives $L_{ij}=O(d\delta)$. The two $i$ columns have the same leading $i$ sign and transverse entries $O(t)$. Comparing their squared norms gives $L_{ii}=O(dt\delta)$. Finally $Lk=(Li)\times(Aj)+(Bi)\times(Lj)$. Its norm is $O(d\delta)$ and its projection onto the $j,k$ plane is $O(dt\delta)$ because the first cross product uses $L_{ii}=O(dt\delta)$ and $A_{ij}=O(t)$, while the second uses $Bi=\sigma i+O(t)$ and the $O(dt\delta)$ planar entries of $Lj$. Thus $L=O(d\delta)$ and its full planar block is $O(dt\delta)$.

At a query use the signed separation $F_\lambda=|x-y|\cos\lambda-(\sqrt{1-x^2}+\sqrt{1-y^2})\sin\lambda$, whose positive part is the interval distance since all centers stay away from the poles. The only pairs that can reach zero near the threshold are the $j$ inputs and analyzers identified above, including either $k$ analyzer. The other $j$-input pairs have limiting skew magnitude $t+O(t\delta)$ and the $k$ inputs have skew $O(t^2)$. The improved bounds on $L$ make $N^{\mathsf T}LV=O(dt\delta)$ for $k$ inputs, so every other pair has separation at most $-c\,dt$ for fixed $c>0$.

Right-multiply both frames by a rotation $R$ about $i$ of signed angle $\omega$ in the direction of increasing $Y$. For $\omega=O(e/(dt))$, the changes in $(X,Y)$ are $(-Y,X)\omega+O(\delta|\omega|)$ by the near-orthogonality of the two planar columns. The exact change of $x-y$ is $N^{\mathsf T}[L(R-I)-B(R-I)(U_s-I)]V$. The first term is $O(dt\delta|\omega|)$ since $R$ fixes $i$, $N_i=O(t)$, and the mixed and planar bounds above apply. In the second, $U_s-I=sdK+O(d^2)$ and $(R-I)KV=V_i(R-I)j$ since the $i$ component is killed. Thus at a threshold pair the magnitude increment is $2dt$ times the corresponding change of $X$ or $Y$, up to $O(dt\delta|\omega|)$. The sign is fixed because the center discrepancy has leading magnitude $3dt$ or $\sqrt3\,dt$ and the leading skew has the sign of $V_iB_{Ej}$. Both polar sines have the leading change of $\sqrt{1-B_{Ej}^2}$ by differentiation at their common limiting center. This is the change of $Y$ for the $j$ analyzer and of $X$ for the $k$ analyzer, up to $O(\delta|\omega|)$.

Changing $\lambda$ to $\lambda-r$ with $r=\pm e$ therefore changes the scores for the two types by

$$
\Delta F_j=-2\sqrt3\,dt\,\omega+\sqrt3\,r+O(e\delta),
\qquad
\Delta F_k=4dt\,\omega+r+O(e\delta).
$$

The remainders are proportional to $e$ because each frame error in the increment carries $R-I$ and $dt\,\omega^2=O(e\delta)$. Set $\omega=(\sqrt3-1)r/((4+2\sqrt3)dt)$. Both leading changes equal $(6\sqrt3-9)r$. The strict gaps for the other pairs persist under this shift. Starting at an angular minimizer and using $r=e$ gives the upper bound. Starting at a scalar minimizer and using $r=-e$ gives a pair at $\rho$, where some query has discrepancy at least $2\rho$. Its nonnegative score must belong to a threshold pair, giving the lower bound on its original score. At $e=0$ an angular minimizer gives intersecting intervals at every query and $g_\rho=0$.

On the lowest branch put $\zeta=e/d$. The bound $g_\eta\le2e$, the inequality $\eta\le\rho$ and the row estimate at scale $d$ give, for every row at a scalar minimizing frame,

$$
M\le\sqrt{3/5}\sqrt{M^2+z_0^2}+O(t+\zeta).
$$

Write $\delta=t+\zeta$ and $\kappa=\sqrt{3/5}$. Squaring gives $M^2\le(3/2)z_0^2+O(\delta)$, and $1-z_0^2\le2M^2$ gives $z_0^2\ge1/4-O(\delta)$. Thus $R_0\le R_*+O(\delta)$, and the classification places $B$ within $O(\delta)$ of an equality rotation for every scalar minimizing pair of frames. With $\eta=\rho$ and $\zeta=0$, each angular minimizing pair attains the scalar minimum zero at this error, so its frame bound is $O(t)$.

To locate the queries with the largest angular discrepancy, put $E_0=A-B$ and use the row and column orders of the nearby equality rotation. The flat and curved centers are within $O(d)$, so $N^{\mathsf T}E_0V=O(d)$. Choosing input and analyzer settings near the three signed coordinate axes independently gives two bases with bounded inverses, hence $E_0=O(d)$. Consider the queries corresponding to the four entries of magnitudes $1/4$ or $u_0$ in the first two columns of the equality rotation. Their polar sines are $S_0+O(\delta)$ and their skew magnitudes are $\kappa S_0+O(\delta)$, where $S_0$ denotes the corresponding sine at the equality rotation. The larger absolute center difference across the two labels is $|N^{\mathsf T}E_0V|+d|N^{\mathsf T}BKV|+O(d^2)$. It is at most

$$
g_\eta+2\eta S_0+O(d\delta)=\kappa d S_0+O(d\delta),
$$

using $g_\eta\le2e$ and $2\rho/d=\kappa+O(t)$. Hence $N^{\mathsf T}E_0V=O(d\delta)$ for these four entries. Replacing the query settings by the coordinate axes costs $O(t\|E_0\|)$. Each of the first two columns has just one remaining entry, of limiting magnitude $3/4$. The identity $(A_j+B_j)\cdot(E_0)_j=0$ for column $j$ bounds that entry by $O(d\delta)$ as its coefficient stays away from zero. The third columns are the cross products of the first two, giving $E_0=O(d\delta)$.

Queries at the two limiting entries of magnitude $3/4$ have angular discrepancy $d/\sqrt7+O(d\delta)$. Inputs tending to $k$ have discrepancy $O(d\delta)$. For sufficiently small $\delta$, both are strictly below $2\rho$. A query with angular discrepancy at least $2\rho$ at scalar minimizing frames therefore belongs to the other four entries, where its polar midpoint sine is at least $\sqrt{10}/4-O(\delta)$. At angular minimizing frames every midpoint sine is at most $\sqrt{15}/4+O(t)$, since the smallest entry magnitude of the equality rotation is $1/4$. The exact interval formula now gives

$$
\frac{\sqrt{10}}2-O(t+\zeta)\le \frac{g_\eta}{e}\le\frac{\sqrt{15}}2+O(t)
\qquad(0<e=\rho-\eta,\ t+\zeta\ \text{sufficiently small}).
$$

When $\zeta$ exceeds a fixed positive constant, the preceding low-branch scalar bound gives $g_\eta\asymp d\asymp e$.

#### The slope at the exact threshold

On the lowest branch the interval gap has the uniform refinement

$$
\frac{g_\eta}{e}=\frac{3\sqrt{15}}{4+\sqrt6}+O(t+e/d)
\qquad(e=\rho-\eta>0,\ t+e/d\ \text{sufficiently small}).
$$

The estimate also applies when $e=o(dt)$. At $e=0$ the intervals can meet and $g_\rho=0$.

Use the localization above at a scalar minimizer for $\eta$ or at an angular minimizer for $\rho$. In either case, with $\delta=t+e/d$, there is a leading rotation $B_0$ such that $B-B_0=O(\delta)$ and $A-B=O(d\delta)$. For each query with label $s=\pm1$ put $U_s=U^{s/2}$, $x=N^{\mathsf T}AV$, $y=N^{\mathsf T}BU_sV$, and $S(x)=\sqrt{1-x^2}$. All limiting center magnitudes are at most $3/4$, so the facing endpoints are unclipped. At error level $\lambda$ their signed separation is

$$
F_\lambda=|x-y|\cos\lambda-(S(x)+S(y))\sin\lambda.
$$

Its positive part is the interval distance. Express $B_0=P B_*Q$ using signed row and input permutations. For a tangent matrix $H$ in the coordinates of $B_*$, shift both frames on the right by $R=\exp(Q^{\mathsf T}H Q)$. The limiting entries transform by $B_0R=P B_*\exp(H)Q$. Conjugation of $K$ by $Q$ changes it by the determinant of the signed permutation on the first two axes. Together with the query and label signs this only changes the sign of the leading skew, so the following calculation applies to each actual query in its limiting cell of $B_*$.

Only the cells $(1,j),(2,i),(2,j),(3,i)$ can reach zero signed separation near $\lambda=\rho$. The other five cells have $F_\lambda\le-cd$ for some fixed $c>0$ by their strict leading angular gaps. This persists under shifts of size $O(e/d)$ and changes of $\lambda$ by at most $e$. For each of the four cells let $u$ denote the input entry, $q$ its complementary entry from the first two columns, and $du,dq$ their linear changes from $B_*H$. Here $|x-y|/d=|q|+O(\delta)$ stays positive and the sign of $x-y$ is fixed under the shift. The change of $x-y$ is exactly

$$
N^{\mathsf T}\big[(A-B)(R-I)-B(R-I)(U_s-I)\big]V.
$$

Since $U_s-I=sdK+O(d^2)$, the change of $|x-y|$ is $d\,\operatorname{sgn}(q)\,dq+O(d(\delta\|H\|+\|H\|^2))$. The error from each angular setting being $O(t)$ from its limiting axis carries the factor $R-I$. The change of $S(x)+S(y)$ is $-2u\,du/S(u)+O(\delta\|H\|+\|H\|^2)$. At either starting error level $\lambda\in\{\eta,\rho\}$ we have $2\lambda/d=\kappa+O(\delta)$. When $\lambda$ changes to $\lambda-r$ with $|r|\le e$ and $\|H\|=O(e/d)$, Taylor expansion of the exact score gives

$$
\Delta F=d\big(\operatorname{sgn}(q)dq+\kappa u\,du/S(u)\big)+2rS(u)+O(e\delta),
\qquad \kappa=\sqrt{3/5}.
$$

Write $w=\sqrt6/4$, $S_o=\sqrt{15}/4$ and $S_m=\sqrt{10}/4$. Choose $H$ with entries $H_{31}=v/2$, $H_{32}=-v/2$, $H_{21}=0$ and the remaining entries given by skew symmetry. The first two columns of $B_*H$ are $v/2$ and $-v/2$ times the third column of $B_*$. Substitution gives the frame terms in parentheses as $(2v/5)(w,-1,-1,w)$ in the stated cell order. The polar sines are $(S_o,S_m,S_m,S_o)$. Taking $v=5(r/d)(S_m-S_o)/(1+w)$ makes all four leading changes equal to $Cr$, where $C=2(S_o+wS_m)/(1+w)=3\sqrt{15}/(4+\sqrt6)$.

At an angular minimizer every $F_\rho\le0$. Use $r=e$ to get trial frames with maximum interval gap at most $Ce+O(e\delta)$. Conversely, use $r=-e$ from a scalar minimizer at $\eta$. At the shifted frames some query has angular discrepancy at least $2\rho$ by the definition of $\rho$. Its signed separation at $\rho$ is nonnegative, so it belongs to the four cells and its original separation at $\eta$ was at least $Ce-O(e\delta)$. These two comparisons yield the estimate with the exact $\rho$.

**Comparison at the same relative slack.** On the lowest branch define $f_{\mathrm{lo}}(a)=\min_{B\in SO(3)}\max_r(M_r-a\sqrt{1-m_r^2})_+$, where $M_r,m_r$ are the larger and smaller absolute entries of row $r$ in the first two columns. Then $g_\eta/d=f_{\mathrm{lo}}(2\eta/d)+O(t)$ on the full error interval. The row bound above gives the lower estimate before taking the minimum. For the upper bound choose $A=B$ minimizing this expression. The leading scores of the two input coordinates on a row are $M_r-a\sqrt{1-m_r^2}$ and $m_r-a\sqrt{1-M_r^2}$. The first dominates because $a=2\eta/d<1$ and $M_r+m_r\le\sqrt{1-m_r^2}+\sqrt{1-M_r^2}$. Inputs tending to $k$ have center discrepancy $O(dt)$. The setting errors change the polar sines by $O(t)$ by the cross-product norm bound. The endpoint expansions, including clipped endpoints, then give the upper error $O(t)$.

At $a=0$ the minimum is $2/3$. If the entries of the two orthogonal columns all had magnitude at most $b<2/3$, their products would have mixed signs and every entry would have magnitude at least $\sqrt{1-2b^2}>0$. Put the single product of one sign first. The other two absolute products sum to at least $2b\sqrt{1-2b^2}>b^2$. Indeed the two complementary planar vectors can be shortened to norm $\sqrt{1-b^2}$, and their angle is largest when their absolute coordinates are $(b,\sqrt{1-2b^2})$ and its reversal. This contradicts orthogonality. The columns $(2,2,1)/3$ and $(2,-1,-2)/3$, completed by their cross product, attain $2/3$.

Put $u=e/\rho\in(0,1]$, let $\kappa=\sqrt{3/5}$, and denote the highest branch's positive-part profile by $f_{\mathrm{hi}}(\lambda)$. At a common $u$, the limiting values of $g_\eta/e$ on the lowest, middle and highest branches are respectively $2 f_{\mathrm{lo}}(\kappa(1-u))/(\kappa u)$, $\sqrt2$, and $f_{\mathrm{hi}}(\sqrt3(1-u))/(\sqrt3\,u)$. The lowest and highest expressions extend to $u=0$ by their exact-threshold slopes. Both profiles are Lipschitz on the required parameter intervals, by the variational formula for the lowest and the explicit formula for the highest. Their fixed-scale errors and the asymptotics for $\rho$ give an error $O(t/u)$. For small $u$, the exact-threshold estimates give the respective slopes up to $O(t+u)$, so the limiting profiles approach those slopes within $O(u)$ by taking $t\to0$ at fixed $u$. Splitting at $u=\sqrt t$ yields an error $O(\sqrt t)$ over $0<u\le1$ on the lowest and highest branches. The middle branch has error $O(t)$ throughout.

The limiting normalized gaps are strictly ordered from the lowest branch to the middle and then the highest, with a uniform separation in $u$. For the lowest branch set $a=\kappa(1-u)$. Every frame has a row with $M/S\ge\kappa$, where $S=\sqrt{1-m^2}$. Since $M\ge m$, that row's score is at least $\max(\kappa S,\sqrt{1-S^2})-aS$. The expression decreases up to $S_0=(1+\kappa^2)^{-1/2}$ and increases after it. It follows that $f_{\mathrm{lo}}(a)\ge(\kappa-a)S_0$ and the normalized limit is at least $2S_0=\sqrt{5/2}>\sqrt2$.

For the highest branch put $x=1+\lambda$ and $s_0=\sqrt{2-x^{-2}}$. The expression $J(\lambda)=1+(1-\lambda)s_0$ satisfies $x^6s_0^3 J''(\lambda)=2(x^3-6x^2+2)<0$ on $0\le\lambda\le\sqrt3$, since $1\le x<3$. Concavity and $J(\sqrt3)=0$ bound $J(\lambda)/(\sqrt3-\lambda)$ above by $-J'(\sqrt3)=6\sqrt3-9<\sqrt2$. The uniform error estimates therefore give the same strict order for the actual normalized gaps at equal $u$ throughout $0<u\le1$ for sufficiently small $t>0$.

The optimal full-spectrum call budget on all three nonempty branches is therefore $\Theta(\log(1/\alpha)/(b^2T_*e^2))$, where $\alpha$ is the worst-case error probability and $b,T_*$ have the scope and meaning of the spectral calibration. At finite height the upper bound uses the sufficient cutoff for the same comparison. At scalar precision $g_\eta/16$ this condition takes the form $H\ge C s^{-1}(\log(2/e))^{1/\vartheta}$, with $s$ and $0<\vartheta<1$ from the calibration. [Finite signed queries](appendix-g-prime-moment-resolution.md#ou-zeta-transport-finite-signed-queries) · [Spectral calibration](appendix-g-prime-moment-resolution.md#ou-zeta-transport-power-weighted-calibration)

## The projected comparison of a right pair and its second arc {#ou-native-one-versus-two-projection-angle}

Let $U,V$ be perpendicular unit imaginary quaternions, put $K=UV$, and use the corresponding Hopf projection $\pi_K(q)=qK\bar q$. For acute $\alpha,\beta$, set $A=\cos\alpha+U\sin\alpha$ and $B=\cos\beta+V\sin\beta$. The legs $q,qA,qAB$ are horizontal and right at their join. Compare their endpoint with that of the single arc $q,qB$, which uses the second body direction at the same initial point.

The relative spinor of the final lifts and the chord between their base projections are

$$
\begin{aligned}
\overline{qB}\,qAB
  &=B^{-1}AB=\cos\alpha+\sin\alpha\big(U\cos(2\beta)+K\sin(2\beta)\big),\\
\big\|\pi_K(qAB)-\pi_K(qB)\big\|&=2\sin\alpha\,|\cos(2\beta)|.
\end{aligned}
$$

The chord formula follows from $\|R K\bar R-K\|=\|R K-K R\|$ for a relative unit spinor $R$. The commutator has norm twice the component of $\operatorname{Im}R$ perpendicular to $K$.

The endpoints project together exactly at $\beta=\pi/4$. The relative phase is then $\alpha$ in the oriented $K$ fibre and the signed AXIOM-Ω comparison of the two final lifts is $(1+\cos\alpha)/2$. The two-leg overlap clock exceeds the one-arc clock by $-\log\cos\alpha$, and at common fixed angular speed $v$ the travel-time difference is $\alpha/v$. The quadratic native construction supplies the case $\alpha=\beta=\pi/4$ with explicit endpoint words.

If the projected chord is bounded by $\epsilon$ and $\alpha$ is known, the sharp upper bound on $|\beta-\pi/4|$ is $\frac12\arcsin(\min\{1,\epsilon/(2\sin\alpha)\})$, interpreted as a supremum if it equals $\pi/4$. The chord near $\beta=\pi/4+h$ is $4\sin\alpha\,|h|+O(\sin\alpha\,|h|^3)$. For two given nontrivial zeros the [frozen RH input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) supplies the critical-line real part $1/2$. At high positive ordinates $\gamma_1,\gamma_2$, the Cayley angles $\alpha\sim1/\gamma_1,\ \beta\sim1/\gamma_2$ give a chord asymptotic to $2/\gamma_1$ as both heights tend to infinity.

## Whole-route separation of a horizontal right pair {#ou-hopf-horizontal-right-full-route}

Take two horizontal geodesic legs on the round unit $S^3$ with acute angles $\alpha,\beta$ and a right join in one fixed Hopf projection. Compare their projected route with the shortest base arc joining the same projected endpoints. Use the base sphere of radius $1/2$, so a projected horizontal arc preserves length. Set $a=2\alpha$, $b=2\beta$, and $d=\arccos(\cos a\cos b)$. The Hausdorff distance of the images and the continuous oriented Fréchet distance allowing nondecreasing reparametrizations both equal

$$
\Delta(a,b)=\frac12
\begin{cases}
 \arcsin(\sin a\sin b/\sin d),&a,b\leq\pi/2,\\
 \arcsin(\sin b/\sin d),&a>\pi/2,\ b\leq\pi/2,\\
 \arcsin(\sin a/\sin d),&b>\pi/2,\ a\leq\pi/2,\\
 \min(a,b),&a,b>\pi/2.
\end{cases}
$$

Write $P,Q,R$ for the projected start, join and finish in unit-sphere coordinates. The horizontal legs project to short great-circle arcs and their join remains right. Thus the three pairwise overlaps are $\cos a,\cos b,\cos a\cos b$, with $P\cdot R=\cos d$. Set $P=(1,0,0)$ and $R=(\cos d,\sin d,0)$. With suitable orientation of the third axis, a point on the first arc at angle $u$ from $P$ is

$$
X(u)=\left(\cos u,\frac{\cos b\sin a}{\sin d}\sin u,
                 \frac{\sin b}{\sin d}\sin u\right),\qquad
X(u)\cdot R=\cos b\cos(a-u).
$$

When both $a,b<\pi/2$, the planar projection of $Q$ has argument strictly between $0$ and $d$. Its dot products with the forward tangents from $P$ and $R$ toward the other endpoint are $\cos b\sin^2 a/\sin d$ and $\cos a\sin^2 b/\sin d$. The arguments of planar projections increase along both legs by the positive-coefficient great-circle interpolation. Matching their arguments along the direct arc realizes each nearest point. The third coordinate is largest at the join, where the unit-sphere distance to the direct arc is $\arcsin(X_3(a))$.

If $a>\pi/2>b$, the planar arguments increase along the first leg past $d$ and the nearest direct point then stays at $R$. The argument reaches $d>\pi/2$ after $u=\pi/2$, where the third coordinate first reaches its maximum. Once the nearest point is $R$, distance decreases by the formula for $X\cdot R$. The same point stays nearest throughout the second leg. Reversal gives the other mixed case. These monotone nearest-point couplings attain the directed Hausdorff lower bound on Fréchet distance.

If both legs are obtuse, $d<\pi/2$. Along the first leg the planar second coordinate is nonpositive. A dot product $x\cos v+y\sin v$ with $y\le0,\ 0\le v\le d$ has its maximum at an endpoint, since the function is decreasing for $x\ge0$ and convex for $x<0$. The overlaps to both endpoints decrease toward $Q$, so the largest distance to the direct segment occurs at $Q$ and equals $\min(a,b)$ in angular units. When $a\le b$, hold the direct curve at $P$ through the broken route, then traverse the direct arc while the broken route waits at $R$. The angle from $P$ is at most $a$ throughout the first leg, and also on the second leg because there $P\cdot Y(v)=\cos a\cos v$ with $v$ measured from $Q$. The direct sweep costs at most $d<a$. Reversal covers $b\le a$. The boundary formulas follow by continuity of the shorter arcs and both distances. At $b=\pi/2$, the first leg has overlaps $\cos u\cos v$ with points at angle $v$ on the direct quarter arc. If $a<\pi/2$, hold the direct curve at $P$ along the first leg and match the planar arguments on the second. If $a\ge\pi/2$, pause the first leg at $u=\pi/2$ while the direct curve sweeps from $P$ to $R$. The first leg is at a pole of the direct plane during the sweep, and the remaining broken route can be matched to $R$. Reversal treats $a=\pi/2$.

For $a,b\le\pi/2$, both curves can start at the same speed and the direct curve then waits at $R$. Put $B=\cos b\sin a/\sin d$ and $H=\sin a\sin b/\sin d$. The largest simultaneous distance, attained at the join, is

$$
 \Delta_{\rm speed}=\arcsin\!\left(\frac{H}{\sqrt{2(1+B)}}\right).
$$

The point moving on the direct arc has angle $u$ while the first leg is traversed, so its overlap with $X(u)$ is $\cos^2u+B\sin^2u$. On the second leg, measuring angle $r$ backward from $R$, the direct curve's remaining angle is $r-\lambda$ while it is still moving, where $\lambda=a+b-d$. The overlap is a positive linear combination of $\cos\lambda$ and $\cos(2r-\lambda)$, hence increases as $r$ decreases from $b$. After the direct curve stops the distance decreases to zero. The arrival time difference at common speed $v$ is $\lambda/(2v)$.

If both curves instead use their own constant speeds with a common arrival time, the largest distance is still at the join. Indeed for $k=d/(a+b)$ on the first leg the overlap is the sum of $(1+B)\cos((1-k)u)/2$ and $(1-B)\cos((1+k)u)/2$. Both decrease, and reversing the second leg gives its largest distance at the join. With $\tau=a/(a+b)$ the distance there is $\frac12\arccos(\cos a\cos(d\tau)+B\sin a\sin(d\tau))$.

As $\alpha,\beta$ shrink, $\Delta(2\alpha,2\beta)$ is asymptotic to $\alpha\beta/\sqrt{\alpha^2+\beta^2}$, uniformly in the ratio of the angles. The synchronized-arrival distance is asymptotic to $\sqrt2\,\alpha\beta/(\alpha+\beta)$ by great-circle interpolation between the unit vectors $(\sin a,0,\cos a)$ and $(0,\sin b,\cos b)$ around $Q=(0,0,1)$. Both transverse coordinates of the interpolated point are asymptotic to $ab/(a+b)$. Half the arcsine of their Euclidean norm gives the exact synchronized-arrival distance, including when a small dot-product difference would be lost in floating-point arithmetic. With the frozen RH input and Cayley angles at two growing positive ordinates, the respective leading distances are $1/\sqrt{\gamma_1^2+\gamma_2^2}$ and $\sqrt2/(\gamma_1+\gamma_2)$. At comparable heights the whole-route distance therefore has inverse-height order, the signed fibre phase has inverse-square order, and the overlap-clock difference has inverse-fourth order. Each pair in the quadratic horizontal six-leg example gives an octant triangle with exact whole-route distance $\pi/4$.

## Same-clock route separation and the native endpoint error {#ou-hopf-compensated-route-native-gap}

For two positive acute horizontal leg angles $\alpha_1,\alpha_2$, put $c_h=\cos\alpha_h$, $s_h=\sin\alpha_h$, $C=c_1c_2$, $S=s_1s_2$ and $u=S/C$. The forward tangent cosine $u/2$ gives the same projected endpoint and additive overlap clock as the acute horizontal direct arc. For $u\le2$ the magnitude of the fibre phase from the direct lift to the broken-route lift is $2\arcsin(u/2)$, since the normalized real and vertical parts of the broken route's relative spinor are $1-u^2/2$ and $\pm u\sqrt{1-u^2/4}$.

For $0<\alpha_1,\alpha_2\le\pi/4$, the broken and direct projected routes have equal Hausdorff and oriented continuous Fréchet distances on the Hopf base of radius $1/2$. Their common value is

$$
\Delta_C=\frac12\arcsin\!\left(\frac{2S\sqrt{1-S^2/(4C^2)}}{\sqrt{1-C^2}}\right).
$$

Indeed the unit-sphere legs have angles $a=2\alpha_1,\ b=2\alpha_2$, and the shorter direct arc has angle $d=2\arccos C$. Write $m=\cos d=\cos a\cos b-(u/2)\sin a\sin b$. The projected join's two tangent components toward the opposite endpoints are $(\cos b-m\cos a)/\sin d$ and $(\cos a-m\cos b)/\sin d$, both positive unless $a=b=\pi/2$. Thus the join has a nearest interior point on the direct arc. Planar arguments progress monotonically along both legs by positive-coefficient great-circle interpolation. The perpendicular height is largest at the join and equals $\sin a\sin b\sqrt{1-u^2/4}/\sin d$. The nearest-point coupling attains the associated angular distance, and substitution gives the formula. At $a=b=\pi/2$ the join is a pole of the direct plane, so holding the join while sweeping the direct arc attains $\pi/4$.

For the exact right turn with the same two leg angles, let $\Delta_R$ denote its analogous whole-route distance. Write $p=C^2,\ y=S^2$. The squared ratio of join heights is

$$
\frac{\sin^2(2\Delta_C)}{\sin^2(2\Delta_R)}
 =\left(1-\frac{y}{4p}\right)\frac{(p+y)(1-p-y)}{p(1-p)}.
$$

For $p\ge1/2$ this is less than one by monotonicity of $x(1-x)$. If $1/4\le p\le1/2$, then $y\ge1/2-p$ because the sum of the two squared leg cosines with fixed product $p$ is at most $1/2+2p$. The ratio minus one has the sign of $p(3-7p)-(2p+1)y+y^2$, which decreases for $0\le y\le1/4$ and equals $-4(p-1/4)^2$ at $y=1/2-p$. Hence $\Delta_C<\Delta_R$ except at two quarter circles. The deficit $\Delta_R-\Delta_C$ is asymptotic to $\alpha_1^3\alpha_2^3/[2(\alpha_1^2+\alpha_2^2)^{3/2}]$ uniformly as both angles shrink. This follows from $1-\sin^2(2\Delta_C)/\sin^2(2\Delta_R)\sim y/(1-p)$. Under the frozen RH input with both Cayley ordinates tending to infinity the deficit is asymptotic to $1/[2(\gamma_1^2+\gamma_2^2)^{3/2}]$, and $\Delta_C$ itself is asymptotic to $1/\sqrt{\gamma_1^2+\gamma_2^2}$.

Fix now the first body factor $A=c+s i$ with $(c,s)=(15/17,8/17)$ and axis $k$. Write $(v,w)=(\cos\alpha_2,\sin\alpha_2)$, $u=sw/(cv)$ and $n=\pm\sqrt{1-u^2/4}$. The second factor is $v+w((u/2)i+n j)$. Removing the signed fibre phase from the broken endpoint factor $W$ gives the direct factor

$$
T=cv+\left(sv-\frac{s w^2}{2c^2v}\right)i+\frac{w n}{c}j.
$$

For native words of the 64 bilateral gates, fitting a target relative factor $B$ at start $q$ forces $\bar qLq=BR$ for Hurwitz units $L,R$. Thus the real part of $BR$ must lie in $\{0,\pm1/2,\pm1\}$. The eight coordinate and sixteen half-integral units leave only $R=\pm j,\pm k$ for $A$, with minimum forbidden gap $1/34$. For the rational witness $(v,w,n)=(20/29,21/29,24/25)$ they leave only $R=\pm k$ for $T$. The same is true for $0<w\le1/100$, since $\|T-A\|<(11/5)w$, and $Tj$ has nonzero real part of magnitude $w|n|/c<1/2$. The target pure-axis dot products $(Aj)\cdot(Tk)$ and $(Ak)\cdot(Tk)$ are $s w^2/(2cv)$ and $v-s^2w^2/(2c^2v)$, strictly between zero and one in these cases. Actual left factors are pure coordinate units. Simultaneous conjugation of two such units can only give dot product in $\{0,\pm1\}$. Thus the first and direct targets cannot share an exact native start.

For $0<w\le1/100$, the sharp maximum chord error for fitting the first and direct signed endpoints at a free common start is

$$
E(w)=2\sin\!\left(\tfrac14\arcsin\frac{s w^2}{2cv}\right).
$$

At this error the same real-part restrictions apply, since it is below $w^2$. The spherical triangle inequality bounds the maximum angular correction below by half the difference from the closest allowed angle. This is attainable by moving the targets symmetrically in their great circle. The $j,k$ choice must correct its angle by $\arcsin(s w^2/(2cv))<2w^2/3$ to make it right. The $k,k$ choice must correct its near-zero angle by more than $w/2$, as the $i$-component of $Tk$ has magnitude $w|n|/c>w/2$ and that of $Ak$ is zero. The two adjusted orthogonal axes are a simultaneous conjugate of $j,k$. The registered address words $(1,65)$ and $(1,14)$ realize these two conjugations.

When the signed broken-route endpoint $W$ is also included, the sharp maximum chord error is

$$
E_{\rm all}(w)=2\sin\!\left(\tfrac12\arcsin(s w|n|)\right).
$$

In fact right factors outside $\{\pm j,\pm k\}$ are excluded at error at most $w$ by $\|W-A\|\le\sqrt2\,w$ and the $1/34$ gap. The scalar magnitudes of $Wj,Wk$ are $cw|n|,sw|n|$. Their nearest points on the pure unit sphere are obtained by normalizing the imaginary part, with the better choice $k$. To attain the bound simultaneously set $Z=swn$, $N=\sqrt{1-Z^2}$ and $V=\operatorname{Im}(Wk)/N$. Use this pure axis for the $k$ conjugation and hence fit both $T$ and $W$ at the same point. Since $Wk=Tk\cos\phi-T\sin\phi$ with signed phase $\phi$, the sine of the acute correction angle for $Tk$ is $\sqrt{1-C^2}|\sin\phi|/N\le|Z|$. For the $j$ conjugation take the normalized projection of $Aj$ onto $V^\perp$. Its angle correction is $\arcsin(wu/(2N))\le\arcsin|Z|$, because $(Aj)\cdot V=-wu/(2N)$. The resulting left axes are orthonormal and use one start. The fitted first and broken endpoints differ because the former relative factor times $j$ is pure and the latter relative factor has nonzero $j$ component. The first-to-second word is $(1,65,1,14)$.

With the frozen RH input, the first leg fixed, and the second leg Cayley-calibrated at ordinate $\gamma\to\infty$, $E(w)\sim 2/(15\gamma^2)$, and $E_{\rm all}(w)\sim 8/(17\gamma)$. These optimizations fit the prescribed signed endpoints in the bilateral orbit with a free start. The geometric log clock and whole-route comparisons use the prescribed horizontal arcs. Requiring all three fitted outputs to be distinct gives the positive lower bound $1/34-(11/5)w$. All targets are within $(11/5)w$ of $A$, so below that tolerance the scalar gap allows only the two right axes $j,k$, with pure axial left factors. Two of the three outputs then use the same right axis. Their chord distance is at most $1/17$, while distinct outputs using that axis are at distance at least $\sqrt2$.

## Native endpoint error for an arbitrary fixed first angle {#ou-hopf-compensated-all-first-angles}

Let $A=c+s i$ with $c,s>0$ and $c^2+s^2=1$. Use $v=\sqrt{1-w^2}$, $C=cv$, $u=sw/C$ and $n=\pm\sqrt{1-u^2/4}$ for the compensated second leg. Its broken endpoint factor is $W=A(v+w((u/2)i+n j))$. The horizontal direct factor is $T=W\exp(-k\phi)$, where $\cos\phi=1-u^2/2$ and $\sin\phi=un$. Fit the three signed endpoints by native words from a freely chosen common unit start. Require the fitted first endpoint and fitted broken endpoint to differ. All formulas below hold for sufficiently small positive $w$ at each fixed first angle.

If $c>s$, the sharp maximum chord error is $2\sin(\arcsin(sw|n|)/2)$. If $c\le s$, it is the smaller of

$$
2\sin\!\left(\tfrac14\arccos(v\cos\phi)\right),
\qquad
2\sin\!\left(\tfrac12\arctan\frac{\tan(|\phi|/2)}{\sqrt{1-C^2}}\right).
$$

The latter two have leading coefficient $1/(2c)$ times $w$. At fixed $c\le s$, the first expression minimizes for $c^2\le\sqrt5-2$, the second for $c^2>\sqrt5-2$.

Each native endpoint at tolerance $O(w)$ requires a compatible left real part for $AR$ in the limit. The axial right units give $0,\pm c,\pm s$, and the half-integral units give $(\pm c\pm s)/2$. Aside from $c=1/2$, $s=1/2$ and $c=s$, only right axes $j,k$ are compatible, with pure coordinate left factors. The real part for $Tj$ is of magnitude $w|n|/c\sim w/c$, above the attainable coefficients in the formulas. Thus $T$ uses $k$ in the optimum. Two targets assigned the same right axis must share one fitted endpoint at errors $O(w)$, since all targets tend to $A$ and distinct pure left units are separated. Distinct fitted first and broken endpoints then leave two assignments.

When $W$ uses $j$, the two targets $Ak,Tk$ share a pure approximant. Their angle is $D=\arccos(v\cos\phi)$ and the minimizing point is their midpoint. Fitting $Wj$ requires the nearest pure unit perpendicular to this midpoint. The adjustment from its own normalized imaginary part is $O(w^2)$, since $Wj\cdot Tk=0$ and $Wj\cdot Ak=wu/2$. Its total chord error is asymptotic to $cw$. For $c<s$, this falls strictly below $w/(2c)$, so the midpoint gives the three-endpoint optimum for this assignment. For $c>s$, the same $cw$ lower bound exceeds the attainable error asymptotic to $sw$ in the other assignment.

When $W$ uses $k$, the $Tk,Wk$ targets share a pure approximant. With $N=\sqrt{1-s^2w^2n^2}$, the angle $D'$ from $Tk$ to the normalized imaginary part of $Wk$ satisfies $N\cos D'=\cos\phi$ and $N\sin D'=\sqrt{1-C^2}|\sin\phi|$. Projecting a candidate onto their plane and normalizing permits the search on the shorter sector. At angle $x$ from $Tk$ the overlaps are $\cos x$ and $N\cos(D'-x)$. If $C^2(1+\cos\phi)\ge1$, their smaller overlap is largest at $x=D'$. Otherwise it is largest where the overlaps agree, at $\tan x=\tan(|\phi|/2)/\sqrt{1-C^2}$. The former condition holds for $c>s$ at sufficiently small $w$, and the latter for $c\le s$. The $Aj$ target can be fitted to the perpendicular pure axis with $O(w^2)$ error because its dots with both sector boundaries are $O(w^2)$. Each pair of fitted pure axes comes from one conjugation of $j,k$. In both assignments one of the fitted first and broken factors has zero $j$ coordinate and the other has a nonzero $j$ coordinate, giving distinct vertices.

Writing $p=c^2$, comparison of the two squared angular tangents in the $c\le s$ case gives the sign of

$$
F(v)=4[(1+p)v^2-(1-p)]
 -[(1+3p)v^2-(1-p)]\,[(1+p)v^2+(1-p)v].
$$

Here $F(1)=0$, $F'(1)=-4(p^2+4p-1)$ and $F''(1)=-8-52p-20p^2$. Since $v<1$ approaches one, the first angular error is smaller at $p=\sqrt5-2$ as well as below it.

At $c=1/2$ or $s=1/2$, the extra right axis is $1$ or $i$, respectively. Its transformed target direction has imaginary axis $i$ and the corresponding left direction is a cube diagonal. This cannot be fitted simultaneously with a pure coordinate left direction at errors tending to zero. Their target direction dot product would tend to zero, whereas the left direction dot has magnitude $1/\sqrt3$. Assigning every target to the extra axis would identify the first and broken fits. Thus the previous formulas extend to these angles.

At $c=s$, the eight additional allowed half-integral right units satisfy $R_0=R_i$. Together with $j,k$ they yield six pure face-diagonal lines for $AR$, with orthogonal pairs only within one coordinate plane. The first and broken fits require an orthogonal pair, and there is no orthogonal triple. In coordinates $X\bar A$ the first-order target vectors at positive sign of $n$ are $0,k,j+k$ for $A,W,T$. A common infinitesimal rotation $\omega$ changes each fitted factor along a line $P$ by $\omega-(\omega\cdot P)P$. Hence the two fitted derivatives share the same normal coordinate $z$ of their plane. In the $ij$ plane, the $A,T$ targets alone give scaled error at least $\max(|z|,\sqrt{1/2+(z-1)^2})$, whose minimum is $3/4$. In the $ik$ plane, the $W,T$ targets give $\max(\sqrt{1/2+z^2},\sqrt{1/2+(z-1)^2})$ with minimum $\sqrt3/2$. Reversing the sign of $n$ reverses the target derivatives and the normal coordinate. The $jk$ assignment from the second expression attains the strictly smaller leading coefficient $1/\sqrt2$. The polynomial comparison at $p=1/2$ excludes the first $jk$ assignment. This gives the stated exact optimum for small $w$ at the equal first sine and cosine.

With only the first and direct targets, the sharp signed chord error at every fixed acute first angle is $2\sin(\arcsin(sw^2/(2cv))/4)$ for sufficiently small $w$. The $j,k$ correction achieves order $w^2$. At this precision $T$ must use $k$. The ordinary $Tj$ assignment and the extra face-diagonal factors at $c=s$ have real-part gaps of order $w$. In the cube-diagonal exceptions mixed assignments are already excluded, while a shared extra axis would identify the outputs and cost order $w$. For $T$ using $k$, the only different compatible first axis at this precision is $j$, including at $c=s$, since the only distinct face diagonal orthogonal to $Ak$ is $Aj$. Bringing the two pure directions to perpendicularity divides their angular mismatch $\arcsin(sw^2/(2cv))$ equally. With the frozen RH input and the second leg Cayley-calibrated at positive ordinate $\gamma$, the two-target optimum is asymptotic to $s/(4c\gamma^2)$, while the three-target optimum has inverse-height order.

## Sharp Hopf projection error of the compensated native fit {#ou-hopf-compensated-projected-optimum}

Use the fixed signed first factor $A=c+s i$ with $(c,s)=(15/17,8/17)$ and the same-clock compensated second leg. As above, $w=\sin\alpha_2$, $v=\cos\alpha_2$, $C=cv$, $u=sw/C$, and $n=\pm\sqrt{1-u^2/4}$. The horizontal direct factor $T$ and broken factor $W=T\exp(k\phi)$ have the same Hopf point, where $\cos\phi=1-u^2/2$ and $\sin\phi=un$. On the radius-$1/2$ Hopf base, the smallest maximum distance between the two prescribed projected endpoints and the corresponding native word outputs, with free common start, satisfies

$$
\varepsilon_{\rm proj}
=\frac{2}{15}w^2-\frac{54721}{432000}w^4+O(w^6).
$$

The projection is measured on the whole orbit of the 64 registered bilateral gates. For $w$ sufficiently small, the winning actions can be taken as the conjugations by $j,k$.

For unit spinors $X,Y$, their Hopf distance is $\arcsin\|\operatorname{Im}(\bar X Y)_{\perp k}\|$. Indeed the chord between the two unit-direction vectors is twice this transverse norm, and the base has radius $1/2$. In the signed-optimal two-endpoint construction let $P=Aj$, $Q=Tk$, $D=P\cdot Q=sw^2/(2cv)$ and $h=\arcsin(D)/2$. The correcting rotor in the pure-axis plane has angle $h$ and axis along $P\times Q$. Its normalized vertical component is $-wn/\sqrt{1-D^2}$, up to sign. Conjugating by the two right axes preserves the vertical axis up to sign. Both projected errors of the signed optimum are therefore

$$
\arcsin\!\left(\sin h\sqrt{1-\frac{w^2n^2}{1-D^2}}\right)
=\frac{s}{4c}w^2+O(w^6).
$$

For the signed-optimal fit including the broken endpoint, put $Z=swn$ and $N=\sqrt{1-Z^2}$. It fits $W,T$ by the same factor $W_*=(W-Zk)/N$. The relative spinor $\bar T W_*=(\exp(k\phi)-Z\bar T k)/N$ gives base error $\arcsin(|Z|\sqrt{1-C^2}/N)\sim s^2w$ at their common target. The fitted direct overlap-clock change is $-\log(1-u^2/2)+\log N\sim s^4w^2/(2c^2)$. These are readouts of the signed endpoint optimizer.

For optimization directly on the base, work with unit-direction sphere coordinates

$$
a=\pi_k(A)=-2cs\,j+(c^2-s^2)k,\qquad
t=\pi_k(T)=a+2vwn\,i+w^2\bigl[s(2c+1/c)j-2c^2k\bigr].
$$

In particular $a\cdot t=1-2w^2$. A native action chooses a signed coordinate direction $r=\bar R kR$ using its right factor and rotates it by the left factor in the common body frame. The left rotations have angles zero, $\pi$ or $2\pi/3$, with both orientations for the last axis. Zero-angle outputs are coordinate directions and are separated from $a$. For target $b$ near $a$, the half-turn inverse axis is along $\mathsf P_r(b)=(r+b)/\sqrt{2(1+r\cdot b)}$. For angle $2\pi/3$ the two choices are

$$
\mathsf H_{r,\sigma}(b)=
\frac{\sigma\sqrt{1+2d}(r+b)+r\times b}{\sqrt3(1+d)},
\qquad d=r\cdot b,\quad \sigma=\pm1 .
$$

They exist exactly for $d\ge-1/2$. Rodrigues' formula gives an axis dot $\sigma\sqrt{(1+2d)/3}$ with both $r$ and $b$, and dot $(1-d)/\sqrt3$ with $r\times b$. At $a=(0,-240/289,161/289)$ the admissible $2\pi/3$ directions are $i,-i,-j,k$. All fourteen limiting axis choices are smooth near $a$.

The two axis choices must have the dot product of their left factors. The allowed values are $0,\pm1$ for two half-turn axes, $\pm1/\sqrt3$ for mixed angles, and $\pm1,\pm1/3$ for two $2\pi/3$ axes. Exact substitution at $a$ leaves 32 ordered pairs. There are 14 identical choices, six half-turn pairs with opposite $r$, and 12 distinct pairs from $\mathsf H_{\pm i,\pm1}$. Identical choices give one projected output and incur error of order $w$. Differentiating at $a$ along $2i$ eliminates all distinct pairs except the four half-turn choices $r=\pm j,\pm k$ and the four $2\pi/3$ choices with opposite $i$ directions and equal $\sigma$.

For a surviving pair with axis dot $F(b_1,b_2)$, the unit-direction chord errors are at most $2\varepsilon$ per point. Its dot mismatch is bounded by $2\varepsilon(\|\nabla_1F\|+\|\nabla_2F\|)+O(w\varepsilon+\varepsilon^2)$, with the gradients at $(a,a)$. For opposite half-turn directions the unnormalized dot is $a\cdot t-1+r\cdot(t-a)$, and the two gradient norms are $1/2$. The four leading lower coefficients of $\varepsilon/w^2$, ordered by $r=-j,j,-k,k$, are $317/210,\ 197/690,\ 2/15,\ 257/240$. For the remaining $2\pi/3$ pairs use the frame $(i,a,i\times a)$. The normalized axis derivatives give gradient norms $2/3$ on each side. The dot gap has magnitude $(4\pm2s/c)w^2/3+O(w^3)$ using $t\cdot (i\times a)=sw^2/c$ and $t\cdot i=2vwn$. The corresponding coefficients are $11/30$ and $19/30$. Thus the least asymptotic error coefficient is achieved only in the $-k,k$ half-turn pair. The two registered conjugations attain that leading term, and the strict coefficient gap excludes every other pair for sufficiently small $w$.

In the winning pair the candidate unit-direction points $b_1,b_2$ are compatible exactly when $G=(b_1-k)\cdot(b_2+k)=0$. For caps of angular radius $\delta=2\varepsilon$ around $a,t$, the unperturbed value is $-2s^2w^2$. The first feasible radius is where the maximum of $G$ over the two caps reaches zero. At the maximum each cap constraint saturates because $t+k$ and $a-k$ have tangential components bounded away from zero at their respective centers. Let $M_1$ be the sum of those component lengths. The optimum has expansion

$$
\max G=-2s^2w^2+\delta M_1(w)+\delta^2 M_2(w)+O(\delta^3).
$$

The leading tangent directions are the two normalized tangential components. Moving away from them incurs a quadratic deficit in the linear term and changes the quadratic term by at most a linear amount in the tangent displacement. Completing the square bounds the effect on the optimized value by $O(\delta^3)$. At $w=0$ the leading tangents are antiparallel and $M_2(0)=-2$. Reflection in the $jk$ plane gives $M_2(w)=-2+O(w^2)$ for either sign. The squared tangential lengths are $4c^2s^2+4c^2w^2-4w^4$ and $4c^2s^2+8s^4w^2-4s^4w^4$. Hence $M_1=4cs+(c^2+2s^4)w^2/(cs)+O(w^4)$. Substitution at the zero gives the stated quartic coefficient, with remainder $O(w^6)$ since the leading slope is $4cs>0$. Directly optimizing the base improves the quartic error relative to projecting the signed optimizer.

Including the broken endpoint leaves the projected optimum equal to the two-endpoint value because the two terminal targets share a Hopf point. The registered word $(1,210)$ right multiplies by $k$, so the two fitted terminal lifts can differ while their Hopf projections stay equal. Under the frozen RH input with the second leg calibrated at positive ordinate $\gamma$, $w=\gamma^{-1}/(1+1/(4\gamma^2))$. Thus $\varepsilon_{\rm proj}=2/(15\gamma^2)-83521/(432000\gamma^4)+O(\gamma^{-6})$.

## A cubic native projection error and exact equality curves {#ou-hopf-compensated-cubic-and-exact}

For the same-clock compensation let the first-leg tangent be $\rho=s/c$ and the second-leg sine be $w>0$. When $\rho=2$, the sharp maximum Hopf base error over all native words from a free common start is

$$
E_{\rm proj}(w)=\frac12w^3-\frac12w^4+\frac32w^5+O(w^6).
$$

The prescribed first and direct signed endpoints instead have optimum chord error asymptotic to $w^2/2$. In the unit-direction coordinates of the Hopf base put $a=-(4/5)j-(3/5)k$, $m=i\times a$ and write $t$ for the common terminal target. The exact coordinates are $t\cdot a=1-2w^2$, $t\cdot m=2w^2$ and $t\cdot i=2vwn=\operatorname{sgn}(n)\,2w\sqrt{1-2w^2}$. The limiting inverse-axis calculation gives fourteen modes and 32 compatible ordered pairs. Identical modes give one projected output, and nonzero first derivatives leave only four half-turn pairs on $j,k$ and four $2\pi/3$ pairs with opposite $i$-directions and a common sign. The half-turn leading lower bounds in units of $w^2$, ordered by $r=-j,j,-k,k$, are $2,1/3,1/2,3/4$. Two $2\pi/3$ pairs also have nonzero quadratic gap. The other two give cubic gaps.

For these two pairs let $r$ be the terminal right direction, $d=r\cdot t=\tau\,2w\sqrt{1-2w^2}$, $\xi=a\cdot t$, $b=(r\times a)\cdot t=-2\sigma w^2$, and $K=\sqrt{1+2d}$. The inverse-axis dot is $F=[K(\xi-1-d)-\xi-\sigma(1+K)b]/[3(1+d)]$. In the two cubic branches its exact gap is

$$
F+\frac13=\frac{4w^2(K-1+4w^2)}{3(1+d)(1+K)}
=\tau\frac43w^3-\frac83w^4+\tau 8w^5+O(w^6).
$$

The two spherical gradient norms are $2/3-\tau(2/3)w+(2/3)w^2+O(w^3)$ and $2/3-\tau(2/3)w+2w^2+O(w^3)$. For the first, the tangent components along $r,r\times a$ are $[K(1+d)-\sigma Kb-\xi]/[3(1+d)]$ and $[\sigma(K+1)\xi+(K-1)b]/[3(1+d)]$. For the second, take the ambient gradient in $(d,\xi,b)$ and subtract its radial component before taking the norm. With a unit-sphere cap radius $2\varepsilon$, the attainable gap reduction is $2\varepsilon$ times the sum of the norms up to $O(\varepsilon^2)$. The bound follows by Taylor expansion, and the normalized gradient directions attain the linear term. The two branch errors are $w^3/2-\tau w^4/2+3w^5/2+O(w^6)$. The branch with $d>0$ wins. The single addresses $(4290,2)$ for positive $n$ and $(30,286)$ for negative $n$ realize the two fitted points from one common start. Each ordered pair of chosen left axes has dot $-1/3$, so common conjugation gives any compatible target pair. Under $w=\gamma^{-1}/(1+1/(4\gamma^2))$ the projected error is $1/(2\gamma^3)-1/(2\gamma^4)+9/(8\gamma^5)+O(\gamma^{-6})$.

Now allow the first tangent to vary near two. The first and terminal Hopf points can both be attained exactly on two curves near $(\rho,w)=(2,0)$, with signed parameter $\mu$:

$$
 \rho=2(1-\mu),\qquad w=\frac{|\mu|}{1-\mu+\mu^2}.
$$

The same finite mode census excludes all other pairs in this neighborhood by their constant, linear or nonzero quadratic gap. For either remaining $2\pi/3$ pair, choose $r=\pm i$ with $-\sigma(r\times a)\cdot t=\rho w^2$. Its required dot $-1/3$ is equivalent to $\rho w^2=(K-1)(d+2w^2)/(K+1)$. With $D=d/w=2\tau\sqrt{1-(1+\rho^2/4)w^2}$ the analytic equation is $(1+K)\rho-2D(D+2w)/(1+K)=0$. At $w=0$ its derivative in $\rho$ is two. Thus each sign has a unique local curve. To verify the parametrization set $z=\mu(1-\mu)$ and $M=1-z$. Then $d=2z/M^2$, $K=(1+z)/(1-z)$, and $(K-1)(d+2w^2)/(K+1)=2z(z+\mu^2)/M^2=\rho w^2$.

The same two address pairs realize the projected points along these curves, assigning the sign of the terminal $i$-coordinate relative to the sign of $d$. The second gate of the broken route is a word consisting of the inverse of the first address followed by the terminal address. Each single address has order three because its two unit factors cube to $-1$, so the inverse is two repeats. For positive turn with $d>0$, the start tends to $(1,-2,-1,-2)/\sqrt{10}$ and the first and terminal relative factors tend to $(2,4,2,-1)/5$ and $(1,2,4,-2)/5$. Their overlaps on the first leg, second leg and direct arc tend to $2/5,4/5,1/5$. The actual lifted two-leg clock minus the direct clock tends to $\log(5/8)$, and at common constant speed $V$ the travel-time difference tends to $[\arccos(2/5)+\arccos(4/5)-\arccos(1/5)]/V>0$. For negative turn the relative factors reverse their $j,k$ coordinates with the same limiting overlaps. The prescribed compensated arcs have matching clocks, and this exact native projected equality uses different lifted clock readings.

These curves also have exact primitive integer preparations. For reduced $\mu=p/q$ set $a_0=(q-p)(q-2p)$ and $b_0=2p^2-3pq+2q^2$. The two seed vectors are

$$
Q_+=(a_0,-b_0,-q^2,2q(p-q)),\qquad
Q_-=(b_0,a_0,2q(p-q),q^2).
$$

The squared norm of each is $2(q^2-pq+p^2)(4p^2-8pq+5q^2)$. To verify the seeds, write $P,Q$ for $\sqrt3$ times the two compatible inverse axes. The rotation sending $(1,1,1),(1,-1,-1)$ to $P,Q$ has columns $(P+Q)/2,(P-Q+P\times Q)/4,(P-Q-P\times Q)/4$. Substitution gives conjugation by the inverses of the normalized seeds. For odd $q$ the seeds are primitive with two odd coordinates, and if $4\mid q$ divide by two to obtain that parity pattern. Odd common divisors are excluded because $a_0,b_0$ both reduce to $2p^2$ at odd primes dividing $q$. For $q\equiv2\bmod4$, divide by four and left multiply by $j-k$. This changes the three-odd primitive seed to a two-odd primitive seed and reverses the two source left axes. Use the address pairs $(143,15)$ or $(1,2145)$, which reverse those left axes and preserve the same right directions. All four replacement addresses have even changing-bit parity. With $p=\pm1$ and odd $q\to\infty$, the exact projected fits have integer squared shell norm asymptotic to $10q^4$, with $w\sim q^{-1}$. The fibre word $(1,210)$ keeps the terminal Hopf point while choosing a distinct integral signed lift.

## Compensated native projection at actual zero heights {#ou-hopf-compensated-rh-height-regimes}

Take the [frozen RH input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh). For a positive first ordinate $\gamma_1$, the Cayley first angle has tangent $x=\gamma_1^{-1}/(1-1/(4\gamma_1^2))$. The first positive ordinate exceeds $14$, so $0<x<1/13$. [First positive ordinate certificate](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate). With $c=(1+x^2)^{-1/2}$, $s=xc$, let $w$ be the sine of the second leg and take the usual overlap-clock compensation. For fixed $x$, at sufficiently small $w$ the global native optimum on the radius-$1/2$ Hopf base is

$$
 E_{\rm proj}(x,w)=\frac{x}{4}w^2-\frac{1+x^4}{16x}w^4+O_x(w^6).
$$

For the first unit-direction target $a=(0,-2x/(1+x^2),(1-x^2)/(1+x^2))$, the half-turn inverse axes use all six directions, while the $2\pi/3$ axes use $i,-i,j,-j,k$ with two signs each. The pure half-turn pairs are either identical or opposite in their right directions. An orthogonal pair from nonopposite directions would require $r\cdot a+r'\cdot a=-1$, which cannot occur with the two nonzero coordinates of $a$ in the stated interval.

The remaining angle combinations admit a univariate interval check. For right directions $r,r'$ put $d_r=r\cdot a$, $d_{r'}=r'\cdot a$, $R=1+2d_r$, $S=1+2d_{r'}$, and
$B=(r+a)\cdot(r'+a)$, $C=(r+a)\cdot(r'\times a)$, $D=(r\times a)\cdot(r'+a)$, $J=(r\times a)\cdot(r'\times a)$. In a mixed pair, equality to an allowed dot requires the eliminant

$$
 (B^2S+C^2-2(1+d_r)(1+d_{r'})^2)^2-4B^2SC^2=0 .
$$
For two $2\pi/3$ axes and allowed dot $g$, put $U=J-3g(1+d_r)(1+d_{r'})$. Eliminating the two radicals gives

$$
 [U^2+C^2R-S(D^2+B^2R)]^2-[2UC-2SDB]^2R=0 .
$$
The exact root-count replay checks 30 mixed and 100 double-$2\pi/3$ comparisons. Every nonzero numerator has no root in $0<x\le1/13$. The eleven identically zero eliminants, checked back in the signed dot equations, leave 42 compatible ordered axis pairs. They are the 16 identical modes, six opposite half-turn pairs, twelve distinct pairs on the four $2\pi/3$ modes from $\pm i$, and eight opposite-$j$ $2\pi/3$ pairs. For the latter, along $\delta=2i$ the moving-axis derivative of the dot is

$$
 -\frac{(\eta\sqrt{1+2d_r}+\sigma\sqrt{1-2d_r})(r\times a)\cdot\delta}
        {3(1-d_r^2)} .
$$
It is nonzero for both signs of both axes since $d_r\ne0$. Thus none of these additional opposite-$j$ pairs competes at order $w^2$ for fixed $x$.

The remaining first-order flat half-turn pairs on $j,k$ have leading lower coefficients given by the normalized dot numerator $a\cdot t-1+r\cdot(t-a)$ and the two spherical gradient norms $1/2$. The coefficient for $r=-k$ is $x/4$. For $r=j$ it is $(x^2-x+2)/(4(1+x))$, which is larger, and those for $r=-j,k$ are larger as well. The remaining $2\pi/3$ pairs on $\pm i$ have coefficients $(2\pm x)/4$. Thus the $-k,k$ half-turn pair uniquely wins for small $w$ at fixed $x$. The two-cap expansion in the preceding projection comparison applies with this $c,s$, giving the displayed quartic term. For $w=\gamma_2^{-1}/(1+1/(4\gamma_2^2))$ and fixed $\gamma_1$ this gives $x/(4\gamma_2^2)-[x/8+(1+x^4)/(16x)]\gamma_2^{-4}+O_x(\gamma_2^{-6})$.

When both legs use the same actual ordinate $\gamma$ tending to infinity, one has $w=s=x/\sqrt{1+x^2}$ and forward turn cosine $x^2/2$. The exact unit-direction terminal target in the positive-turn branch is

$$
 t=\frac{2x\sqrt{1-x^4/4}}{1+x^2}i+
 \left[-\frac{2x}{1+x^2}+\frac{x^3}{1+x^2}\left(1+\frac{2}{1+x^2}\right)\right]j+
 \left[\frac{1-x^2}{1+x^2}-\frac{2x^2}{(1+x^2)^2}\right]k .
$$
The negative turn reflects the $i$ coordinate and exchanges the corresponding oriented inverse axes, preserving all pairwise dot tests. Along this joint limit the sharp base error is instead

$$
 E_{\rm proj}(x)=\frac{x^5}{16}-\frac{x^6}{8}+O(x^7)
 =\frac{1}{16\gamma^5}-\frac{1}{8\gamma^6}+O(\gamma^{-7}).
$$

To obtain it, the replay expands all 256 inverse-axis pairs at the two moving targets. The inverse derivative is bounded except for the half-turn on $-k$, whose derivative is $O(1/x)$. Perturbing a projected target by $O(x^5)$ changes an ordinary axis by $O(x^5)$ and this exceptional half-turn by $O(x^4)$. The limiting, linear and quadratic comparisons leave eleven pairs. The half-turn pair $(-k,k)$ has dot gap $-x^3/2+O(x^5)$, so its axis sensitivity cannot remove the gap at $O(x^5)$ error. Six of the ten surviving $2\pi/3$ pairs have dot gap of magnitude $2x^3/3+O(x^4)$. The two collinear candidates require antiparallel axes and their axis sum equals $x^3(i+j)/\sqrt3+O(x^4)$. Both are excluded by the bounded derivative. The last two pairs, $\mathsf H_{-i,+},\mathsf H_{-j,-}$ and $\mathsf H_{i,+},\mathsf H_{j,-}$, have respective gaps from the required dot $1/3$ of $-x^5/6+x^6/3+O(x^7)$ and $x^5/6+x^6/3+O(x^7)$. Each of the two spherical gradient norms is $2/3+O(x^2)$. As in the two-cap computation, first-order support in their normalized gradient directions achieves the required dot correction with error equal to its magnitude divided by twice the gradient sum up to an $O(x^{10})$ correction. Thus the first pair wins. Positive turn uses the single addresses $4290,78$, and negative turn uses $30,78$. Their left axes have dot $1/3$. Common conjugation realizes the compatible perturbed axes at one start.

The signed two-target optimum in the equal-height limit is $2\sin(\arcsin(x^3/(2\sqrt{1+x^2}))/4)\sim x^3/4$. With error $O(x^3)$, the scalar test for the first target excludes right units with nonzero $i$ coordinate at order $x$ and nonzero scalar at order $x^2$. The direct target excludes a nonzero sum of its $i,j$ right coordinates at order $x$, and then any nonzero scalar at order $x^2$. For the negative turn the sum is replaced by their difference. Thus the first right axis is $j$ or $k$ and the direct uses $k$. A common $k$ axis costs order $x$ because the left axes must coincide locally and the targets differ by order $x$. The $j,k$ correction splits the angle discrepancy evenly, giving the signed optimum. The two terminal projected targets agree. The word $(1,210)$ permits distinct signed terminal lifts with their shared Hopf point.

## Comparable zero heights and the exceptional ratios {#ou-hopf-compensated-comparable-height}

For a fixed bounded positive ratio $\lambda=w/x$ away from $1/2,1,2$, the sharp compensated native base error is

$$
E_{\rm proj}(x,w)=\tfrac12(\sqrt{1+\lambda^2}-1)x^3+O(x^4).
$$

The estimate is uniform on compact ratio sets avoiding these three values. As before, $x$ is the first-leg tangent and $w$ the second-leg sine. The leading target directions are $a=k-2xj-2x^2k+O(x^3)$ and $t=k+2\lambda x i-2xj-2(1+\lambda^2)x^2k+O(x^3)$ for positive turn. Reflection of $i$ handles the opposite sign. On the base sphere the two target directions vary by $O(x^3)$ at this error tolerance. The inverse-axis changes are $O(x^3)$ except for the half-turn with right direction $-k$, whose axis length denominator is of order $x$ and whose changes can have order $x^2$.

If the terminal axis uses this singular half-turn, its limiting direction is $(\lambda i-j)/\sqrt{1+\lambda^2}$. The limiting compatibility tests leave only the first half-turn axis $k$. Its unnormalized dot gap is $-2(1+c^2)w^2$, and its normalized gap is of order $x$, so $O(x^3)$ fit accuracy excludes it. For the other terminal choices, the constant and linear series tests for a first singular half-turn leave the pair $\mathsf P_{-k}(a),\mathsf P_k(t)$ for all ratios and the mixed pairs $\mathsf P_{-k}(a),\mathsf H_{\pm i,+}(t)$ only at $\lambda=1/2$. The constant, linear and quadratic tests for ordinary pairs yield ten extra pairs at $\lambda=1$ and four at $\lambda=2$. For a required dot of $\pm1$ the corresponding axis difference is tested. A nonzero linear comparison has no positive root outside these three ratios. If its linear term vanishes identically, the quadratic comparison also has no positive root outside them. In the always-admissible half-turn pair the unnormalized center gap is $-2s^2w^2$, and the sum of its spherical gradient norms is $2x(1+\sqrt{1+\lambda^2})+O(x^3)$. The two-cap correction gives the stated generic coefficient.

When $w=x/2+\kappa x^3$ with bounded $\kappa$, the mixed pairs have dot gap $-2(\kappa+9/16)x^3/\sqrt3+O(x^4)$ from $\pm1/\sqrt3$. Their first inverse axis is $-cj-sk$, whose derivative in direction $i$ has length $1/(2s)$. The terminal axis has $i$-component $\pm1/\sqrt3+O(x)$. The total sensitivity is $1/(2\sqrt3\,x)+O(1)$, since the inverse derivative in the meridian direction stays bounded. At error $O(x^4)$ the second-order bound for that inverse is $O(x^{-2})$, allowing the first-order cap calculation. Therefore

$$
 E_{\rm proj}(x,x/2+\kappa x^3)=2|\kappa+9/16|x^4+O(x^5).
$$

These two pairs share one exact zero curve. With $y=w^2$, $A_s=s(1-y)$, $B=c-1-(1+c^2)y/c$, and $I=t\cdot i$, their equations are $A_s\sqrt{1+2eI}+eB-I=0$ for $e=\pm1$. The identity $I^2+(B+1)^2=1-A_s^2$ gives both equations on the small positive root of $B=-A_s^2$. Each equation has nonzero derivative in $w$ at the origin. Hence the common root is unique near the half ratio and has expansion $w=x/2-9x^3/16+215x^5/256-2985x^7/2048+O(x^9)$. The first word $(1,65)$ conjugates by $j$. The terminal addresses $30$ and $1430$ have respective right directions $i,-i$ and the appropriate left-axis dot with $j$.

When $w=2x+\kappa x^3$, the pairs $\mathsf H_{ej,+},\mathsf H_{ej,-}$ with $e=\pm1$ give dot gap $-4e(\kappa+4)x^3/3+O(x^4)$ from $-1/3$. Their two limiting gradient norms are $2\sqrt2/3$. The two pairs with opposite $j$ directions have gap magnitude $8x^3+O(x^4)$ and gradient sum $4/3$, so their error is above that of the half-turn pair. In this window the sharp error is

$$
 E_{\rm proj}(x,2x+\kappa x^3)=x^3\min\{(\sqrt5-1)/2,\ |\kappa+4|/(2\sqrt2)\}+O(x^4).
$$

The two same-direction equations have nonzero $w$ derivatives at the origin. Their exact zero curves are $w=2x-4x^3+19x^5+36e x^6+30x^7+O(x^8)$. The address pairs $210,14$ and $390,26$ have the required right directions $j,j$ and $-j,-j$, respectively, and left dot $-1/3$.

## Resolution near the equal-height ratio {#ou-hopf-compensated-near-equal-height}

Put $w=s+\lambda_1x^3$, with bounded $\lambda_1$, and $C_*=(\sqrt2-1)/2$. Then

$$
 E_{\rm proj}
   =x^3\min\{C_*,\,|\lambda_1|/2,\,C_*|1-2\lambda_1|\}+O(x^4).
$$

The half-turn contribution has coefficient $C_*$ as at the equal ratio. The equal-height mode comparisons retain eleven branches at this accuracy, including eight ordinary nonparallel $2\pi/3$ pairs. Moving the second-leg sine by $\lambda_1x^3$ changes their dot gaps by the moving-target derivative times this shift. Two pairs have gap magnitude $(4|\lambda_1|/3)x^3$ to leading order and gradient sum $4/3$. Two have coefficient $2|1-2\lambda_1|/3$ and sum $2(1+\sqrt2)/3$. The other four have coefficient $2/3$ and the same gradient sum. For each, the first-order correction on caps of angular radius $2\varepsilon$ is $2\varepsilon$ times the gradient sum. The two antiparallel choices need an axis-sum correction with norm $\sqrt{(2-4\lambda_1+8\lambda_1^2)/3}\,x^3+O(x^4)$. Each inverse-axis derivative has norm at most $1+O(x)$, so their error coefficient is at least $\sqrt{(2-4\lambda_1+8\lambda_1^2)/3}/4$. On $[-1/4,3/4]$ this exceeds $1/8$, and the smaller variable entry in the minimum is at most $1/8$. Outside this interval the lower bound exceeds $C_*$.

For the two nonparallel modes that nearly coincide at equal height, write $F_e=\mathsf H_{ei,+}(a)\cdot\mathsf H_{ej,-}(t)$ with $e=\pm1$. Their gaps from $1/3$ at $w=s$ are $e x^5/6+x^6/3+O(x^7)$ and their $w$-derivatives are $-4e/3+O(x^2)$. The two analytic zero curves are $w_e=s+x^5/8+e x^6/4+O(x^7)$. In the window $|w-s|=O(x^5)$, the error equals $\frac12\min_e|w-w_e|(1+O(x^2))$ uniformly. This follows from the nonzero derivative, the two gradient norms $2/3+O(x^2)$, and the remainder quadratic in the cap radius. For the other two ordinary modes with vanishing cubic deviation near $\lambda_1=1/2$, the exact equations use $\mathsf H_{ei,-}(a),\mathsf H_{ej,-}(t)$ and the same required dot $1/3$. Their roots are $w=x+5x^5/4+e x^6/4+9x^7/4+9e x^8/8+O(x^9)$. The first-order cap and antiparallel comparisons exclude all additional equality curves in any fixed bounded $\lambda_1$ interval containing zero and one half in its interior. For positive turn the two right-direction choices use addresses $4290,78$ and $30,42$, respectively. For negative turn the right $i$ direction reverses and the terminal address is unchanged.

At fixed continuous Cayley height ratio $\gamma_1/\gamma_2=\lambda_0$, one has $w=\lambda_0x-\lambda_0(1+\lambda_0^2)x^3/4+O(x^5)$. In particular the half and double ratios give projected coefficients $13/16$ of $x^4$ and $3/(4\sqrt2)$ of $x^3$, respectively. The two near-equal zero curves closest to $w=s$ have continuous height offsets $\gamma_2-\gamma_1=-1/(8\gamma_1^3)-e/(4\gamma_1^4)+O(\gamma_1^{-5})$. The other two have offset asymptotic to $-1/(2\gamma_1)$. The actual zero-height comparison uses the calibrated angles or windows in which the prescribed ordinates lie.

## Finite resolution of Cayley zero ordinates {#cayley-zero-ordinate-spacing}

Use the critical-line identity $\rho=1/2+i\gamma$. The ordinary Cayley readout $(\rho-1)/\rho$ is $C_{1/2}(\gamma)$, where $C_A(\gamma)=(i\gamma-A)/(i\gamma+A)$ for a calibrated scale $A>0$. For distinct positive ordinates $u,v$ its chord per unit of height is [Critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis)

$$
\frac{|C_A(v)-C_A(u)|}{|v-u|}
=\frac{2A}{\sqrt{A^2+u^2}\sqrt{A^2+v^2}}.
$$

For a finite list of distinct ordinates, the smallest chord is attained by successive entries in increasing order. Their images are ordered on an open semicircle, where the chord increases with angular separation. Bounded Euclidean error of radius $\eta$ permits every entry to be decoded exactly when the smallest chord exceeds $2\eta$. At equality or above that radius, the two error disks of a closest pair share a possible report.

On the whole band $[T,B]$, the sharp lower chord gain is $2A/(A^2+B^2)$, approached by two ordinates tending to $B$. Its maximum over $A>0$ is $1/B$, attained at $A=B$. For a prescribed finite list, the adjacent chord for $u<v$ instead peaks at $A=\sqrt{uv}$, as differentiation gives a derivative with the sign of $u^2v^2-A^4$. Every such chord is strictly increasing and then strictly decreasing. At a strict interior point of any interval in $A$, all the adjacent chords exceed the smaller of their two endpoint values. The smallest adjacent chord has this same property, tends to zero at both ends of the positive $A$ axis, and therefore has a unique optimal scale within the range of the adjacent geometric means.

For all sufficiently large $T$, the band $[T,4T]$ contains $\gg T\log T$ distinct simple critical-line ordinates. The simple-zero proportion $0.4058$ and the Riemann–von Mangoldt count give this since $N(T)/N(4T)\to1/4$. Two successive ordinates in that band have gap $O(1/\log T)$. At $A=1/2$ their chord is $O(1/(T^2\log T))$. At the band-calibrated scale $A=4T$, each chord gain is between $1/(4T)$ and $8/(17T)$, so any fixed pair gains a factor comparable to $T$ over the ordinary Cayley readout. The actual recovery threshold depends on the smallest ordinate gap in the list. [Simple-zero proportion, Theorem 1.1](https://arxiv.org/abs/1002.4127)

### What can the native gates do to a Cayley scale? {#cayley-native-scale-obstruction}

Use a signed spinor in the fixed plane $\operatorname{span}(1,i)$. A fixed word in the 64 native gates acts as $F(q)=Lq\overline R$ with Hurwitz units $L,R$. Put $z=C_{1/2}(\gamma)$ and $Z=C_{4T}(\gamma)$ for $T\le\gamma\le4T$. For $T\ge32$, the least possible worst-case signed chord error over all native words is

$$
\min_F\max_{T\le\gamma\le4T}\lVert F(z)-Z\rVert
=\sqrt{2-\cos\theta_* -\sin\theta_*},
\qquad \theta_*=2\arctan(1/(8T)).
$$

This tends to $1$. The single gate at address $30$ attains the bound. The error compares signed spinors in a common frame. [Native gate and address conventions](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md)

To prove it, maximize the least overlap. The columns $v=F(1)$ and $w=F(i)$ are either both signed coordinate units or both half units. Indeed $w=(LiL^{-1})v$, with $LiL^{-1}$ a signed coordinate axis. At $\gamma=4T$ the target is $i$, so a half-unit frame has overlap at most $(\cos\theta_*+\sin\theta_*)/2$. A coordinate frame with $v\ne i$ has overlap at most $\sin\theta_*$. With $v=i$, evaluate at $\gamma=T$, where $Z=(-15+8i)/17$. Using $w\perp v$ and $\sin(2\arctan(1/(2T)))\le1/T$ bounds the overlap there by $(8+15/T)/17<1/2$.

Gate $30$ gives $v=(-1+i+j+k)/2$ and $w=(-1+i-j-k)/2$. Its overlap is $(\cos\theta+\sin\theta)(\cos\phi+\sin\phi)/2$, where $\theta=2\arctan(1/(2\gamma))$ and $\phi=2\arctan(\gamma/(4T))$. The first factor is at least $\cos\theta_*+\sin\theta_*$ since $0<\theta_*\le\theta\le\pi/4$. The second is at least one since $0<\phi\le\pi/2$. Both reach their lower values at the right end. With the critical-line input, Littlewood's zero count places actual ordinates within $O(1/\log\log T)$ of each band end on the inside. Both endpoint overlaps change by $O(1/(T\log\log T))$ uniformly over the finite group. Hence the optimal signed error restricted to actual ordinates is $1-1/(8T)+O(1/(T\log\log T))$. [Critical-line input](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Zero ordinate spacing from Littlewood's remainder](appendix-a-window-cutoffs-and-path-memory.md)

**A filter for a half-angle input.** If the input is supplied as the normalized ray $(1,r)$ with $r=1/(2\gamma)$, write $d=1/(8T)$. Apply the success operator $K=\operatorname{diag}(d,1)$. The successful ray is $(d,r)$, whose doubled-angle report is $C_{4T}(\gamma)$. On this plane the native conjugation $q\mapsto jq\bar j$ gives the sign operator $Z_0=\operatorname{diag}(1,-1)$. A coherent splitter and recombiner using branch weights $(1+d)/2$ for the identity and $(1-d)/2$ for the negative of $Z_0$ realize $K$ upon accepting the common path flag. These weights specify amplitudes after recombination. The success probability is $(d^2+r^2)/(1+r^2)$, with band minimum $2d^2/(1+d^2)$. This probability is pointwise maximal for an exact one-copy filter on the whole interval. Every success Kraus operator must send $(1,r)$ to the ray $(d,r)$. Equating the coefficients of the resulting quadratic collinearity identity forces each operator on the input plane to be proportional to $K$. The sum of the squared proportionality constants is at most one by the contraction inequality on $(0,1)$. Balanced splitting with $N$ equal paths can approximate $d$ within $1/N$. The doubled-angle chord change is at most $2|d-d'|/r\le16T/N$ for the rounded $d'$.

**Exact conversion from full-angle copies.** Suppose the only height-dependent input is $n$ copies of the full-angle ray $C_{1/2}(\gamma)$. On $M$ distinct ordinates in this band, the minimum copy count for an exact conditional converter with positive probability at every label is $\lceil(M-1)/2\rceil$. Set $u=1/(2\gamma)$ and $k=8T$. For one success Kraus operator the two output coordinates, after clearing the input denominators, are polynomials $P_0,P_1$ of degree at most $2n$, homogeneous of degree $n$ in $(1-u^2,2u)$. Collinearity requires

$$
W(u)=2kuP_0(u)-(1-k^2u^2)P_1(u)=0 .
$$

An identically zero wedge cannot contribute to success. In signed circle coordinates $(x,y)$, the unnormalized targets of the antipodal inputs have coordinate vectors $((1-k^2)\pm(1+k^2)x,\pm2ky)$. They lie on distinct rays for $y\ne0$. The input tensor powers at antipodal points differ only by a scalar sign, forcing both outputs to vanish on the target plane there.

If a nonzero $W$ has $2n+2$ band roots, it has full degree. Its constant term is $-P_1(0)$ and its leading coefficient is $k^2(-1)^nP_1(0)$. The root product is therefore $(-1)^{n+1}/k^2$. For even $n$ it is negative. For odd $n$ the product is at most $(4/k)^{2n+2}<1/k^2$, since $k>16$. Thus at most $2n+1$ band labels can share a nonzero exact branch with the required collinearity. Positive success forces the lower bound on $n$.

For attainment, a single label permits constant preparation. For $n\ge1$, the wedge map is injective on pairs of degree-$n$ homogeneous forms by the antipodal argument. Its image has dimension $2n+2$, exactly the space of polynomials of degree at most $2n+2$ with coefficient at degree $2n+2$ equal to $(-1)^{n+1}k^2 W(0)$. Pad the specified inputs to $2n+1$ distinct band values $u_j$ and choose $W$ with these roots and one additional root

$$
r_* = \frac{(-1)^{n+1}}{k^2\prod_j u_j}.
$$

This polynomial lies in the image. Its extra root is positive for odd $n$. For even $n\ge2$ its magnitude is at least $k^{2n-1}/4^{2n+1}>k$ at $k\ge256$. Thus $W(-1/u_j)\ne0$ in both cases. Direct substitution gives $(k^2-1)(1+u^2)P_1(u)=W(u)+(-1)^n u^{2n+2}W(-1/u)$, so every prescribed output is nonzero. The corresponding linear map on the symmetric tensor space can be rescaled to a contraction. This attains exact conditional conversion at the stated copy count with arbitrary conditional operations and positive success probabilities that may be small. On actual distinct ordinates in $[T,4T]$, the minimum count has order $T\log T$.

**One full-angle readout with a coherent reference.** Suppose the supplied state is instead $(\alpha,\beta x,\beta y)$ in an orthogonal direct sum, where $(x,y)$ is the signed full-angle spinor, $\alpha,\beta>0$, and $\alpha^2+\beta^2=1$. This preparation fixes the relative phase between the reference and the angle register. The map with rows $((1-k^2)/\alpha,(1+k^2)/\beta,0)$ and $(0,0,2k/\beta)$ gives the required affine numerator. Its operator norm is the length of the first row. Every exact success map on the continuum is proportional to this map on the supplied space. After multiplication by $1+u^2$, any output has two polynomials of degree at most two. Collinearity with the two coprime target polynomials $1-k^2u^2,2ku$ forces a constant multiplier. Thus all accepted branches share the contraction bound of the same map. Minimizing its norm over $\alpha,\beta$ gives $2k^2$ at $\alpha^2=(k^2-1)/(2k^2)$ by Cauchy–Schwarz. The optimal success probability at each height is $\bigl((k^{-2}+u^2)/(1+u^2)\bigr)^2$, with band minimum $\bigl(2/(k^2+1)\bigr)^2$. The contraction uses arbitrary calibrated conditional control on the direct sum.

### The exact path count for a native coherent reference filter {#cayley-equal-native-paths}

Prepare the coherent spinor $\alpha j+\beta(x+iy)$, where $x+iy=C_{1/2}(\gamma)$, $\alpha,\beta>0$, and $\alpha^2+\beta^2=1$. Split into $N$ equal paths, with $N$ a power of two. Apply a native word on each path, recombine at the equal-amplitude port, and accept the projection onto $\operatorname{span}(1,i)$. The projected amplitude is the corresponding block of the average of the $N$ native actions. The fixed projection can itself be realized as the mean of the identity and $q\mapsto iq\bar i$, using a separate two-path success port. Here $N$ counts paths before this projection.

Let $k=8T$, $P=k^2-1$, $Q=k^2+1$, and $R=2k$. Exactness on the height band forces the projected matrix in columns $(j,1,i)$ to have first row $(-a,b,0)$ and second row $(0,0,c)$. The coefficients are positive up to a common sign, which can be absorbed into the output. By the polynomial collinearity argument above, they must satisfy

$$
a=\lambda P/\alpha,\qquad b=\lambda Q/\beta,\qquad c=\lambda R/\beta
$$

for some $\lambda>0$. Each native matrix is either a signed coordinate permutation or a matrix with every entry of modulus $1/2$. Consequently $a+b\le1$ by the triangle inequality on the two first-row coordinates. A zero in the projected block forces an even number of half-entry paths. All three coefficients must therefore be multiples of $1/N$.

These conditions suffice. Use the identity, the conjugation by $s=(1+i+j+k)/2$ that sends $i$ to $j$ and $j$ to $k$, and right multiplication by $j$. In the chosen block their only entries are respectively $(b,c)=(1,1)$, $b=1$, and $a=1$. Use them with multiplicities $Nc,N(b-c),Na$. Here $0<c<b$ since $k>1$. To fill any remaining paths, replace a leaf $U$ by the two native leaves $sU$ and $\bar sU$, with multiplication on the left of the output. Their unnormalized sum is $U$ since $s+\bar s=1$. This adds one path while preserving the sum. Exact rational enumeration gives address words $(1,30030)$, $(30030)$ and $(1,390)$ for the three actions. [Native address convention](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md)

For fixed $\alpha,\beta$, exact conversion is possible precisely when the coefficient ratios are rational and the primitive positive integer triple $(a_0,b_0,c_0)$ on their ray satisfies $N\ge a_0+b_0$. The largest feasible triple is that primitive triple times $\lfloor N/(a_0+b_0)\rfloor/N$. For adjustable $\alpha,\beta$, write $R/Q=v/w$ in lowest terms. Exact conversion is possible precisely when $R/Q$ is rational and $N\ge w+1$. At fixed $N$, the best exact success uses $b=mw/N$, $c=mv/N$, $a=1-b$, where $1\le m\le\lfloor(N-1)/w\rfloor$. For each such $m$ the band minimum success is

$$
\frac{\bigl(4k^2/(k^2+1)\bigr)^2}{P^2/(1-b)^2+Q^2/b^2}.
$$

This follows by choosing $\alpha=\lambda P/a$, $\beta=\lambda Q/b$ and using the norm of the affine target numerator at $\gamma=4T$. For fixed $b$, taking $a=1-b$ maximizes success. For integral even $k$, $w=k^2+1$, so the least path count is the first power of two at least $k^2+2$. At $k=256$ it is $131{,}072$.

With arbitrary convex weights the optimal signal coefficient is $b_*=Q^{2/3}/(P^{2/3}+Q^{2/3})$. The denominator of the success formula there is $(P^{2/3}+Q^{2/3})^3$. Dividing by the best arbitrary conditional success from the preceding construction gives a ratio tending to $1/2$ as $k\to\infty$. Even when $R/Q$ is rational, no finite power-of-two path count attains this convex optimum for $k>1$. Indeed saturation and optimality would give integer counts $A=Nb$, $B=Na$, $C=Nc$ with $A+B=N$, $0<B<A$ and $A^3-B^3=AC^2$. Each prime dividing $A$ would divide $B$, hence would divide $N$. It would follow that $A$ is a power of two and divides $B$, contradicting $0<B<A$.

For an arbitrary real gain $k\ge256$ and $N\ge4k$, set $\rho=R/Q$. First round $\rho b_*N$ to the nearest integer $h$. Then round $h/\rho$ to the nearest integer $m$. Use $c=h/N$, $b=m/N$ and $a=1-b$. This gives $|c-\rho b|\le\rho/(2N)$ and $|b-b_*|\le1/(2\rho N)+1/(2N)$. In particular $1/4\le b\le3/4$ and $0<c<b$. Adjust the reference amplitudes with $a,b$ so only the imaginary coordinate differs from the intended affine output. The perturbation before normalization is at most $8/(k^2N)$ because $|y|\le8/k$. The intended amplitude has norm at least $3/(8k^2)$ by $Q-Px\ge3$ and the formula for $\lambda$. Thus the uniform conditional chord error is at most $44/N$. At rational $R/Q$, choosing the nearest feasible exact $b=mw/N$ instead preserves exact output. For $N\ge4w$ its relative loss in minimum success is $O((w/N)^2)$ by the vanishing first derivative at $b_*$ and the uniform second-derivative bound for the denominator divided by $k^4$.

The increased conditional chord has a preparation cost. For two heights with separation $\Delta$ in the band, let $A_1,A_2$ be their unnormalized success vectors and record every failure as the same flag. The root fidelity $F$ of the two resulting states satisfies

$$
1-F=\frac12\left(\|A_1-A_2\|^2+
\left|\sqrt{1-\|A_1\|^2}-\sqrt{1-\|A_2\|^2}\right|^2\right).
$$

The target rays occupy an arc shorter than a right angle, so their overlap is positive and the success term in the fidelity is $\langle A_1,A_2\rangle$. For an exact filter with $\lambda$ comparable to $k^{-2}$, $\|A_1-A_2\|$ is comparable to $\Delta/T^3$. Indeed the differences in $(x,y)$ have respective orders $\Delta/T^3$ and $\Delta/T^2$, and the output multiplies them by $\lambda Q$ and $\lambda R$. The failure contribution is bounded by a constant times the squared success-vector difference. Hence $1-F$ has order $\Delta^2/T^6$. The pure input states before filtering have root fidelity deficit of order $\Delta^2/T^4$, since $\beta$ stays bounded away from zero and the raw Cayley angle difference has order $\Delta/T^2$. Fidelity multiplies across independent preparations. The fidelity and trace-distance inequalities then give fixed-error binary discrimination costs of order $T^6/\Delta^2$ with the success output and common failure flag, and $T^4/\Delta^2$ with access to the original pure states.

Keep the entire failure amplitude coherent within its flag. The filter is an isometry followed by the two flag projections. The failure inner product is the input inner product minus $\langle A_1,A_2\rangle$. This is positive for large $T$, since the source overlap tends to one uniformly and $\|A_j\|=O(T^{-2})$. The root fidelity of the two flag blocks is now exactly the input overlap. Thus the preparation exponent is recovered with access to the retained carrier.

There is also a native readout attaining that exponent. On the failure flag, reverse the path circuit and accept its initial path ancilla state. If $K$ is the success block, this return has amplitude $(I-K^*K)\psi$ for input $\psi$. This follows by inserting the coherent failure projector into the isometry and its adjoint. Project the returned spinor onto $s=(1+i+j+k)/2$ by left multiplication by $\bar s$ followed by the scalar-port readout. In the saturated palette the joint probability of failure, ancilla return and the scalar click is the square of

$$
\frac{\alpha+\beta x+\beta(1-c^2)y+(a-b)\lambda(Qx-P)}2 .
$$

The amplitude is bounded away from zero. Its derivative in $\gamma$ is negative and of order $T^{-2}$ uniformly on the band. The $y$ term has this derivative and the derivative of the remaining terms is $O(T^{-3})$. Bernoulli observations of this joint event therefore distinguish heights separated by $\Delta$ in $O(T^4/\Delta^2)$ trials at fixed error. The inverse path circuit uses the same native group, and the single failure flag must preserve coherence between its different path outcomes.

### One classical failure bit preserves the height resolution {#cayley-walsh-failure-port}

Use the same saturated equal-path filter and retain the whole output of the balanced Hadamard recombiner until the port is detected. Label its $N=2^d$ paths by binary strings $\ell$. The amplitude at port $t$ is $N^{-1}\sum_\ell(-1)^{t\cdot\ell}U_\ell\psi$, where $U_\ell$ is the word on path $\ell$ and $\psi=\alpha j+\beta(x+iy)$. The successful ray still comes from port zero and its planar projection. A permutation of path assignments leaves that port unchanged.

Choose a nonzero port $t$ along one register bit. Pair paths that differ in that bit. Arrange as many pairs as possible with the cycle $D=\operatorname{Ad}_s$ on the positive leaf of the Walsh character and right multiplication $J$ by $j$ on the negative leaf. Pair the remaining paths with identical words apart from at most one mixed pair. Let $m$ be the number of $D,J$ pairs. The chosen port has amplitude

$$
\frac mN(D-J)\psi+\frac1N E\psi,
$$

where $E$ is zero or the signed difference of the two leftover words. For $\lambda$ comparable to $k^{-2}$, the saturated multiplicities of $D$ and $J$ are each bounded below by a fixed fraction of $N$. Indeed $a,b$ are bounded below and $c/b=2k/(1+k^2)$ tends to zero. Thus $m/N$ is bounded below.

In the quaternion coordinates of these words the overlap is

$$
\langle D\psi,J\psi\rangle=-\alpha\beta x+\beta^2xy+\alpha\beta y .
$$

Its derivative in $\gamma$ is negative of order $T^{-2}$, from $y'=-\Theta(T^{-2})$, $x'=O(T^{-3})$, and the positive coefficient $\beta^2x+\alpha\beta$. The selected port probability is the squared norm of its amplitude, so its derivative is positive of order $T^{-2}$. The leftover changes this derivative by $O(1/(NT^2))$, using $\|E\|\le2$ and $\|\psi'\|=O(T^{-2})$. Reporting whether a failure occurred at this port suffices for fixed-error discrimination at the raw-input cost $\Theta(T^4/\Delta^2)$ for two heights separated by $\Delta$. The statistic may also be conditioned on failure, since the success probability has derivative $O(T^{-5})$ and is $O(T^{-4})$. The lower bound for the raw input applies by data processing.

Two classical failure labels are necessary and sufficient in the model that retains the calibrated success state and discards the failed spinors. With a single failure label the preceding fidelity calculation gives preparation cost $\Theta(T^6/\Delta^2)$. With two labels the detector records one bit per failure. For $k=256$ and $N=131{,}072$, take $m=65{,}025$. The remaining $512$ identity paths and $510$ right-$j$ paths form identical-word pairs. The selected port probability is exactly $(65025/131072)^2(2+x-xy-y)$, while the calibrated ray and success probability agree with the earlier circuit.

The bit can also attain the raw-input Fisher information asymptotically. Take $k$ a power of two, $N=2k^2$, $\alpha=\beta=1/\sqrt2$, and write $S=\operatorname{Ad}_j$. Use four native words $U,V,US,VS$, with chronological addresses $(13,30030),(5,286),(7,35),(455,455)$ respectively. Both $U,V$ send $i$ to $s$. In the first row their coordinates on $(1,j)$ are $(1/2,-1/2)$. The second rows on those columns are $(-1/2,-1/2)$ and $(1/2,1/2)$ respectively. Since $S$ fixes $1,j$ and negates $i$, an equal block of four such paths has projected coefficients $a=b=1/2$, $c=0$. Assigning its first two paths positive Walsh signs and its last two negative signs gives the chosen port amplitude $\beta y s$ per unit block weight.

Use $k(k-2)/2$ such blocks and fill the remaining $4k$ paths with $2k$ identity paths, one $D$ and $2k-1$ copies of $J$. Put the leftover $D,J$ pair on opposite signs and all other remaining paths in identical-word pairs. The zero port then has projected coefficients $a=(k^2-1)/N$, $b=(k^2+1)/N$, $c=2k/N$, giving the exact scaled ray and the same success as the three-word construction. The selected failure port has amplitude $\sigma\beta y s+H/N$, where $\sigma=1-2/k$ and $H=(D-J)\psi$. Directly $\langle s,H\rangle=\alpha$, so the squared norm is $p=L^2+W$ for $L=\sigma\beta y+\alpha/N$, $W=\|H-\alpha s\|^2/N^2$. With $\theta$ the input angle, $L=\Theta(k^{-1})$, $L'=\sigma\beta\cos\theta$, and $W,W'=O(k^{-4})$ uniformly on the band. The bit's Fisher information $(p')^2/[p(1-p)]$ divided by the input pure-state quantum Fisher information $4\beta^2$ is therefore $\sigma^2+O(k^{-2})=1-4/k+O(k^{-2})$. Under reparametrization by height the same ratio applies. The proof uses the exact rational gate matrices.

### The sharp leading Fisher loss at a low-probability failure port {#cayley-dark-port-optimum}

Keep the calibrated zero port and take $k$ a power of two with $N=2k^2$ and $\alpha=\beta=1/\sqrt2$. The mean native action has projected coefficient $c=1/k$ in its $i$ column. Among individual Walsh ports whose probabilities are uniformly $O(k^{-2})$ in the band, the optimal Fisher efficiency relative to the raw input is $1-1/k+O(k^{-2})$. The construction below uses the same $N$ and the same exact success probability as the preceding filter.

Use the four native words $U,V,US,VS$ from the preceding construction and add two words $A,B$ with addresses $(1,11)$ and $(143,429)$. They send $i$ to $s$ and $i-s$ respectively and satisfy $A(1+j)=B(1+j)$. The projected mean of $A,B$ has coefficients $a=b=1/2$ and $c=1/2$. Place $2k$ copies of the $A,B$ pair across the two Walsh signs. Fill the remaining paths with $(N-4k-4)/4$ copies of the original four-word block and the two pairs $(I,S)$ and $(U,VS)$. In every pair the first leaf has positive Walsh sign. The mean has $a=(k^2-1)/N$, $b=(k^2+1)/N$, $c=1/k$. Thus it still produces the exact Cayley dilation.

Write $x=\cos\theta$ and $y=\sin\theta$ for the input angle. In each modified pair the difference annihilates $1+j$. Its action on $i$ is $2s-i$, so the angle-dependent amplitude at the chosen failure port is $\beta y(s-ci)$ up to a vector error of order $k^{-2}$. The derivative of that error in $\theta$ is also $O(k^{-2})$. For the modified pairs this follows from $(x-1)=O(k^{-2})$ and $y=O(k^{-1})$, since their fraction of the layout is $O(k^{-1})$. The last four leaves have weight $4/N$. The leading amplitude has norm of order $k^{-1}$, so the perturbation changes its unit direction by $O(k^{-1})$. The projection of the derivative onto that direction has squared length $\beta^2\|s-ci\|^2+O(k^{-2})$. Dividing the Bernoulli Fisher information by $4\beta^2$ therefore gives $\|s-ci\|^2+O(k^{-2})=1-1/k+O(k^{-2})$.

For the upper bound, let $M_\ell$ be any assignment of Hurwitz bilateral maps at the leaves and $\chi_\ell\in\{-1,1\}$ the signs of the chosen nonzero Walsh port. Put $Z=\mathbb E_\ell \chi_\ell M_\ell$, $q=Zi$ and $e=Z1$. Each signed column $z_\ell=\chi_\ell M_\ell i$ belongs to the 24 Hurwitz units. Two distinct units have dot product at most $1/2$, and every pair of units satisfies

$$
|z_i-w_i|\le2(1-z\cdot w).
$$

Both statements follow from the coordinate and half-integer forms of the units. Since $\mathbb E\chi_\ell=0$ and $c=\mathbb E\chi_\ell(z_\ell)_i$, every unit $w$ satisfies $w\cdot q\le1-c/2$. Let $w$ be a most frequent value of $z_\ell$, let $\varepsilon$ be the mass of the other values, and put $\delta=1-\|q\|^2$. Bounding off-diagonal dot products by $1/2$ gives $\varepsilon\le2\delta$. Hence $\|q-w\|\le2\varepsilon$. On the paths with $z_\ell=w$, the signed first column is perpendicular to $w$, so $|q\cdot e|\le3\varepsilon$.

If $\delta\ge2c$, then $\|xq-ye\|^2\le1-\delta+O(k^{-1}\delta+k^{-2})\le1-c+O(k^{-2})$. If $\delta<2c$, use $\|q\|^2=2w\cdot q-1+\|q-w\|^2$ to obtain the same bound. Finally $p=\|Z\psi\|^2$ and $|p'|\le2\sqrt p\,\beta\|xq-ye\|$. As $p=O(k^{-2})$ for the ports in question, their normalized information is at most $\|xq-ye\|^2/(1-p)\le1-c+O(k^{-2})$. This proves the sharp first-order coefficient throughout the low-probability regime.

### Combining failure ports restores second-order Fisher accuracy {#cayley-coarse-failure-bit}

Continue with power-of-two gain $k$, balanced reference amplitudes and the same exact calibrated success probability. If one bit can report a union of nonzero Walsh ports, the best Fisher efficiency has a gap of order $k^{-2}$ from the raw input. The layout below uses $N=2k^3$ equal paths, giving $1+3\log_2 k$ binary splitting stages.

Use $r=k/2$ sectors of $m=k^2$ four-path blocks. Each regular block assigns $U,V$ to positive paths and $US,VS$ to negative paths. In a modified block replace $US,VS$ by the words $W,W'$ at addresses $429$ and $(3,2002)$. Both send $i$ to $i-s$. Their column sums on $1,j$ are the same as those of $U,V$, as checked with the native gate matrices. In each sector reserve one bias block with two positive identity paths and two negative $S$ paths. Modify $m-1$ regular blocks in sector zero and one in sector one. Leave the other regular blocks unchanged.

The zero port averages the whole layout. The bias blocks give $b-a=1/k^2$. The modified blocks give the $i$-column average $ci$ for $c=1/k$. The common first-row mass is $a+b=1$, and the other projected entries vanish. This recovers the earlier exact success block.

Keep Walsh frequencies that depend only on the sector and the path sign within a block, with the zero frequency excluded. Sum their probabilities to obtain the failure bit. The averaged columns for $1$ and $j$ are constant over sector and sign, so those columns contribute only at zero frequency. The averaged $i$ column on the positive paths is $v=(1-1/m)s+i/m$. On the negative paths in sector $g$ it is $-v+f_g i$, where $f_0=1-1/m$, $f_1=1/m$ and the other $f_g$ are zero. Parseval on these sector and sign labels gives the total squared $i$ response of the retained ports,

$$
E=\|v\|^2-2cv_i+c\bigl[(1-1/m)^2+(1/m)^2\bigr]-c^2
 =1-2c^2-3c^3+c^4+2c^5 .
$$

The bit probability is exactly $\beta^2 E\sin^2\theta$. Its normalized Fisher efficiency is $E\cos^2\theta/(1-\beta^2 E\sin^2\theta)$, so the loss is $O(k^{-2})$ uniformly on the height band.

The calibrated success state gives a lower bound on the loss of any such failure bit. Keep the bit and also retain the success flag and calibrated ray in the complement of the reported event. Quantum Fisher information of this block-diagonal output is at least the bit's Fisher information plus the success probability times the calibrated ray's quantum Fisher information. This is the classical chain rule on the flag together with additivity of the weighted within-flag contribution. Quantum Fisher information of the output is at most that of the input. In input-angle coordinates the calibrated angle is $2\arctan(k\tan(\theta/2))$. With $u=\tan(\theta/2)$, its derivative is $k(1+u^2)/(1+k^2u^2)$ and the success probability is $4\lambda^2(1+k^2u^2)^2/(1+u^2)^2$. Their Fisher product is exactly $16\lambda^2 k^2$. For the balanced preparation and exact success block here $\lambda=1/(2\sqrt2 k^2)$ and the input information is $2$. Hence every failure bit has efficiency at most $1-1/k^2$. The coarse Walsh construction attains that order of loss.

### A coherent failure readout at the minimum filter width {#cayley-min-path-coherent-readout}

For power-of-two gain $k$, use the exact balanced calibration with the minimum $N=2k^2$ equal paths. Let $V$ be its full path isometry, including the planar projection flag. Write $K$ for the accepted block and $V_F$ for its failure block. In the input coordinates $(j,1,i)$ the two rows of $K$ are $(-a,b,0)$ and $(0,0,c)$ with $c=1/k$. Thus $K i$ is orthogonal to both $K1$ and $Kj$. The failed tangent $V_F i$ has squared norm $1-c^2$ and is orthogonal to $V_F1,V_Fj$. A projection onto its normalized ray gives a failure-only bit with probability $\beta^2(1-c^2)\sin^2\theta$. The projection here acts on the coherent failed carrier.

A native inverse implements a related readout without increasing the width of the filter's path register. On failure, run the unitary path circuit backward on the same register and accept its initial ancilla state. Then project the returned spinor onto $i$. This last projection uses native multiplication sending $i$ to the real coordinate and the scalar-port readout. The amplitude is the $i$ coordinate of $(I-K^*K)\psi$, which is exactly $\beta(1-c^2)\sin\theta$. Record the joint event of failure, ancilla return and the $i$ click as a single bit. The normalized Fisher efficiency is

$$
\frac{(1-c^2)^2\cos^2\theta}{1-\beta^2(1-c^2)^2\sin^2\theta}.
$$

This gives loss $O(k^{-2})$ uniformly at the minimum calibrated filter width. The success branch keeps its original filter and success probability. The inverse is an additional coherent readout stage. The Walsh-union construction uses a fixed Walsh recombiner and classical port grouping, whereas this construction uses the retained failed amplitude before recording its bit.

### A parity bound for Walsh events that are dark at zero angle {#cayley-min-path-dark-parity}

For the same minimum-width success block, an event formed from Walsh ports can have zero probability at $\theta=0$ only if each retained port annihilates $1+j$. Write $g_x=\operatorname{Re}(M_x(1+j))$ for each leaf $x\in(\mathbb Z/2)^d$. Each saturated native row contributes $g_x\in\{-1,0,1\}$ and $\sum_x g_x=N(b-a)=2$. Let $h$ be the binary sum of the indices with $g_x$ odd. For every frequency $t$,

$$
\sum_x(-1)^{t\cdot x}g_x\equiv2-2(t\cdot h)\pmod4 .
$$

Thus every retained frequency has $t\cdot h=1$. If $h=0$ there are no such frequencies.

For $h\ne0$, pair leaves $x$ and $x+h$. The frequencies with $t\cdot h=0$ carry the energy of the pairwise mean of the $i$ columns. For any two Hurwitz units, their mean $m$ is zero or has norm at least $1/2$, giving $\|m\|^2\ge |m_i|/2$. Since the global mean has $i$ component $c=1/k$, the even frequencies carry at least $c/2$ of the total $i$-column energy. Let $Q$ map the input to all the retained ports in direct sum, and put $L=1-\|Qi\|^2$. Parseval gives $L\ge c/2$ and $|\langle Q1,Qi\rangle|\le\sqrt L$ by orthogonality of the full $1$ and $i$ columns. Dark at zero implies $p=\|Q\psi\|^2=O(k^{-2})$ on the band. Cauchy–Schwarz bounds the normalized Fisher efficiency by

$$
\frac{\|\cos\theta\,Qi-\sin\theta\,Q1\|^2}{1-p}
\le 1-L+O(k^{-1}\sqrt L+k^{-2})
\le 1-\frac1{2k}+O(k^{-3/2}) .
$$

The last inequality follows from maximizing $-L+O(k^{-1})\sqrt L$ over $L\ge1/(2k)$. This rules out second-order loss at minimum width for unions with exact zero-angle darkness. The general Walsh grouping problem includes events with a nonzero zero-angle probability.

For a union consisting of all nonzero frequencies in a linear Walsh subspace, the minimum-width obstruction extends to low but nonzero event probabilities. At any point in the band with $p=O(c^2)$, write $\epsilon$ for the Fisher efficiency deficit. Then $\epsilon=\Omega(c^{3/2})$. To prove this, the same complementary orthogonality estimate gives $L=O(\epsilon+c^2)$. Write $q=Qi$, $g=Q(1+j)$, and $e=Q1$. The squared projection of $xq-ye$ onto the unit output direction is $(1-\epsilon)(1-p)$. Its full norm is at most one. The orthogonal component of $q$ is therefore $O(\sqrt\epsilon+c)$, since $y=O(c)$. The output itself is $\beta[g+(x-1)e+yq]$ and has norm $O(c)$. When $\epsilon$ is small, these estimates give

$$
g=\lambda q+R,\qquad |\lambda|=O(c),\qquad \|R\|=O(c\sqrt\epsilon+c^2).
$$

Let $B$ be the size of the Walsh subspace. Average the native columns over the $B$ equal path cells dual to the subspace. In cell $b$, write $v_b$ for the mean $i$ column, $u_b$ for the mean $1+j$ column and $s_b$ for a most frequent Hurwitz $i$ column. Parseval gives $\mathbb E_b(1-\|v_b\|^2)\le L$. As in the preceding Hurwitz estimate, the mean fraction of leaves outside the cell's most frequent column is at most $2L$. Each leaf's $1+j$ column is perpendicular to its $i$ column, so $\mathbb E_b|u_b\cdot s_b|=O(L)$ and $\mathbb E_b\|v_b-s_b\|=O(L)$.

Inverting the cell Walsh transform yields $u_b=d+\lambda v_b+R_b$ with $d$ constant and root mean square residual $O(c\sqrt\epsilon+c^2)$. For any unit $s$ occurring as $s_b$ with frequency at least a fixed $\delta>0$, average the dot product with $s$ over those cells to obtain $d\cdot s+\lambda=O(L+c\sqrt\epsilon+c^2)$. The constant may depend on $\delta$. For sufficiently small fixed $\delta$, the convex hull of these frequent units contains zero when $\epsilon$ and $c$ are small. Indeed $\|\mathbb E_b v_b\|\le\sqrt L$ since the zero port is omitted. Rounding to $s_b$ costs $O(L)$ in the mean, and discarding infrequent units costs at most $48\delta$ after normalization. Among the finitely many subsets of the 24 units whose convex hull omits zero, the minimum distance of that hull from zero is positive. Taking a convex combination of the dot-product bounds now gives $|\lambda|=O(\epsilon+c^2)$ and $\|g\|=O(\epsilon+c^2)$.

If $\epsilon$ exceeds a sufficiently small fixed multiple of $c$, the claimed bound already follows. Otherwise the mean $i$ component of the rounded units is $c+O(L)$ and has magnitude comparable to $c$. It lies on the grid $\mathbb Z/(2B)$, so $B$ is at least of order $k$. The parity identity gives a real ground coefficient of magnitude at least $2/N$ on at least $B/2-1$ retained frequencies. Thus $\|g\|=\Omega(\sqrt B/N)=\Omega(c^{3/2})$. Combining the two bounds proves the deficit estimate.

An arbitrary low-probability Walsh union with second-order loss would require at least $\Omega(\log k)$ coordinate-permutation paths. Let $M$ be the number of these paths. Suppose $p=O(c^2)$ and $\epsilon=O(c^2)$. The preceding projection argument, which applies before choosing a Walsh subspace, gives $L=O(c^2)$ and $g=\lambda q+O(c^2)$ in the retained direct sum. At each leaf the real ground column and real $i$ column have product zero. The former is $\pm1$ on coordinate paths and zero on half-unit paths. The latter is zero on coordinate paths and $\pm1/2$ on half-unit paths. By Parseval the full real ground norm is $\sqrt{M/N}$. If $M\le N/2$, the retained real $i$ column has squared norm at least $(1-M/N)/4-L$, bounded away from zero for large $k$. The retained real inner product between ground and tangent equals the negative of its complement, hence is $O(\sqrt{M/N}\sqrt L)=O(c^2\sqrt M)$. The projection relation now gives $|\lambda|=O(c^2\sqrt M)$ and the same bound for the retained real ground norm.

The parity identity therefore allows only $O(M)$ retained frequencies with $t\cdot h=0$. Let their span have size $B$. The pairwise mean of the $i$ columns under translation by $h$ has Fourier support in $t\cdot h=0$ and has squared residual $O(c^2)$ outside this span, since the omitted nonzero modes carry at most $L$. If $h=0$, take the unchanged column as its own pairwise mean. The conditional mean on the $B$ dual cells is consequently within root mean square $O(c)$ of the pairwise means. These means lie in a fixed finite subset of the quarter-integer lattice. Variance within a cell bounds the minority mass outside its most frequent lattice value up to a constant, by the positive minimum separation of distinct values. Rounding each cell to its most frequent value thus changes the global mean by $O(c^2)$. Its $i$ component is $c+O(c^2)$ on the grid $\mathbb Z/(4B)$, forcing $B=\Omega(k)$. Since $B\le 2^{O(M)}$, this gives $M=\Omega(\log k)$. The same conclusion already holds for $M>N/2$.

### The first-order bound for any single Walsh failure port {#cayley-single-port-global-bound}

At the minimum width $N=2k^2$ with balanced input $\beta=1/\sqrt2$ and the exact calibrated success block, the best Fisher efficiency of a single nonzero Walsh port is $1-1/k+O(k^{-2})$, uniformly over the height band. This extends the low-probability single-port estimate above. Put $c=1/k$, $g_0=(1+j)/\sqrt2$, and let $Z$ be the signed average defining the selected port. Its two-outcome probability is $p=\|Z\psi\|^2$.

First, no sequence with $p$ bounded away from zero and one can approach unit efficiency. By compactness take a limiting signed average and let the input angle tend to zero. Put $E=Z^*Z$. At zero angle, equality in the Fisher bound requires

$$
\langle i,Eg_0\rangle^2 = p(1-p),\qquad p=\langle g_0,Eg_0\rangle .
$$

The inequalities $\langle i,Eg_0\rangle^2\le\|Eg_0\|^2-p^2\le p-p^2$ follow from projection onto $g_0^\perp$ and $E^2\le E$. Equality forces $Eg_0$ to lie in $\operatorname{span}(g_0,i)$ and forces $(E-E^2)g_0=0$. Thus on this plane $Z$ has a mixed unit direction $w$ that it preserves in norm and a perpendicular direction that it annihilates.

All signed native words in the limiting average agree on $w$, by equality in the triangle inequality. Relative to one word they belong to the stabilizer of $1+j+t i$, with finite nonzero $t$. Checking the 288 Hurwitz bilateral matrices shows that only $t\in\{-2,-1,1,2\}$ have nontrivial stabilizer. Each of these stabilizers has three elements. The images of $t(1+j)-2i$ have equal length and pairwise dot products equal to minus half that squared length. One can verify the table by comparing $M(1+j)-(1+j)$ and $Mi-i$, solving their linear relation over the rationals. The orbit sum then vanishes exactly for equal weights on all three maps. But the linear functional $M\mapsto\operatorname{Re}(M(1-j))$ is $1$ for every unsigned word by success saturation. On each signed word it equals the Walsh sign. Three equal weights on signs $\pm1$ cannot have mean zero. This contradicts balanced Walsh signs.

Consider a sequence whose efficiency is at least $1-2c$. By the preceding argument its probabilities can accumulate only at zero or one. Write $b_1=Zi$, $e=Z1$, $g=Zg_0$, and $\psi=g_0+\beta((x-1)1+y i)$. If $p\to0$, let $d_i=1-\|b_1\|^2$. The most frequent signed $i$ column accounts for all but $O(d_i)$ of the leaf weight. Each signed $1$ or $g_0$ column at those leaves is perpendicular to that dominant column. Thus $|e\cdot b_1|+|g\cdot b_1|=O(d_i)$. The Fisher bound $\|x b_1-y e\|^2/(1-p)$ gives $d_i=O(p+c)$, and $p'=O(d_i+c)$. A positive efficiency bound gives $\sqrt p=O(p+c)$, so $p=O(c^2)$. The low-probability single-port result now supplies $1-c+O(c^2)$.

If $p\to1$, let $d_g=1-\|g\|^2$. The signed ground outputs form a fixed finite set of unit vectors. Their minimum separation gives a dominant output with all but $O(d_g)$ of the leaf weight, so $g\cdot b_1=O(d_g)$. Consequently $1-p=d_g+O(c d_g+c^2)$ and $p'=O(d_g+c)$. The Fisher bound away from zero gives $\sqrt{1-p}=O(1-p+c)$ and hence $1-p=O(c^2)$. Let $G$ and $B$ denote the full ground and $i$ columns on the complementary event consisting of all other Walsh ports. Since its probability is $O(c^2)$ and its efficiency is at least $1-2c$, the projection estimate for low-probability events gives $G=\lambda B+O(c^{3/2})$ and $\|B\|^2=1-O(c)$. Orthogonality of the full columns gives $G\cdot B=-g\cdot b_1=O(c^2)$, so $\|G\|=O(c^{3/2})$. This contradicts the minimum-width parity bound. At least $N/2-1$ complementary ports have real ground coefficient of magnitude at least $\sqrt2/N$, so $\|G\|=\Omega(c)$. These alternatives give the uniform bound. The half-unit construction above attains its leading coefficient.

### A finite-probability Walsh event at the minimum path count {#cayley-min-path-bright-union}

At the minimum exact filter width $N=2k^2$, a classical bit formed by grouping Walsh ports achieves the optimal Fisher loss order $k^{-2}$ while keeping the calibrated success state and probability. The event probability tends to $1/3$ uniformly over the band. Use $k$ a power of two and the same balanced input as above.

Write $w=1+j+2i$ and $z=1+j-i$. They are perpendicular. Each row below gives a target image of $w$ and three native words in chronological address order. The first word is a signed coordinate permutation. The other two have half-integer entries. All three give the listed image of $w$, and their three images of $z$ sum to zero. The two half-integer words in each of the first four rows have respective $i$-row entries $(-1/2,-1/2)$ and $(1/2,1/2)$ on columns $(1,j)$. For the fifth row both entries are $(1/2,1/2)$. These are finite rational matrix identities.

| Image of $w$ | Coordinate word | First half-integer word | Second half-integer word |
|---|---|---|---|
| $(1,0,2,1)$ | $30030$ | $(7,390)$ | $(2,39)$ |
| $(1,0,-2,-1)$ | $33$ | $(11,3003)$ | $(2,210)$ |
| $(-1,0,1,2)$ | $(1,390)$ | $2730$ | $(2,3)$ |
| $(-1,0,-1,-2)$ | $(2,70)$ | $429$ | $66$ |
| $(1,2,1,0)$ | $(1,30030)$ | $13$ | $2310$ |

Use scalar-first quaternion coordinates for the images in the table. Split the paths into $k$ equal cells of $2k$ leaves each. Give the first four rows $k/4$ cells each, then replace one first-row cell by the fifth row. In each cell use the coordinate word $n_0=2\lfloor k/3\rfloor$ times and each half-integer word $m=k-n_0/2$ times. In $m$ of the ordinary cells change one copy of the second half-integer word to the first. In a third-row cell, replace one coordinate word $(1,390)$ by $30030$.

Every word saturates the first-row mass. Equal numbers of positive and negative coordinate cells initially give $b-a=0$, and the last replacement makes $b-a=2/N$. The half-integer count is the same in every cell, so the real component of the mean $i$ column vanishes by cancellation between positive and negative cells. The exceptional cell adds $m$ to each of the two off-diagonal $i$-row sums. Each change from the second to the first half-integer word removes one, and the last coordinate replacement preserves those sums. Finally the sum of the $i$ components of the images of $w$ equals $4k$, all supplied by the exceptional cell. The two off-diagonal sums vanish, so the mean $i$-to-$i$ coefficient is $2k/N=1/k$. These are precisely the earlier success-block coefficients.

Let the bit report all nonzero Walsh frequencies that depend only on the cell label. This is a single event formed by grouping ports after the same balanced recombination. Let $Q$ denote its amplitude map and $Q^\perp$ the amplitude map for the complementary ports, so their direct sum is the full isometry. Before the final coordinate replacement each cell's image of $w$ is constant over its paths. The one altered leaf contributes a squared error $O(1/N)$ to the energy outside the cell-dependent frequencies. The mean of the listed images is $O(k^{-1})$ because the positive and negative imaginary components pair up except at the exceptional cell. Hence $\|Q^\perp w\|=O(k^{-1})$. Each cell's three gate proportions differ from $1/3$ by $O(k^{-1})$, so its mean image of $z$ is $O(k^{-1})$. Parseval gives $\|Qz\|=O(k^{-1})$.

At zero angle the squared projection of the balanced input onto $w/\sqrt6$ is $1/3$. The input and its derivative in the band lie in $\operatorname{span}(w,z)$ up to respective errors $O(k^{-2})$ and $O(k^{-1})$. In the reported event the state and derivative therefore both lie along $Qw$ up to $O(k^{-1})$. In the complement they lie along $Q^\perp z$ to the same accuracy. Both state norms are bounded below, since the probabilities tend to $1/3$ and $2/3$. For real amplitudes the Fisher information lost in a two-outcome projection is four times the sum of the two squared norms of the projected derivatives perpendicular to their respective projected states. This gives loss $O(k^{-2})$. The success-flag information bound above gives loss at least $k^{-2}$ in normalized units. Thus the order is optimal with the same success matrix at the least exact-calibration width.

### The second-order coefficient from integer cell occupancies {#cayley-bright-fisher-coefficient}

Use the five triples of the minimum-path construction and keep its exceptional cell and single coordinate replacement. Let $\eta$ be the one-bit Fisher efficiency and $\tau=k\tan(\theta/2)=k/(2\gamma)\in[1,4]$. Mixing two integer occupancies gives

$$
\eta=1-\frac{2\tau^2+21/8}{k^2}+O(k^{-3})
$$

uniformly over the band. The worst coefficient is $277/8$. It is sharp within the four ordinary cell families with bounded rounding of each of their three gate counts about $2k/3$, the same exceptional cell, and the same one-leaf replacement.

Put $q=\lfloor k/3\rfloor$ and let $r=k-3q$ be $1$ or $2$. Set the odd coordinate count to $2q+1$. Set the nearest even count to $2q$ for $r=1$ and $2q+2$ for $r=2$. Use the even count in $k/2-q$ cells of each of rows two and three. Use the odd count everywhere else, including the exceptional cell. In an ordinary cell the first half-integer count minus the second is two at even coordinate count and one at odd coordinate count. In the exceptional cell take the difference one. The two signs of the coordinate word occur with equal total counts before the one-leaf replacement. The sum of half-count differences over ordinary cells equals the exceptional cell's total half-integer count. Thus both off-diagonal $i$-row sums vanish and the earlier exact success coefficients are preserved.

For the coefficient calculation, write $a=w/\sqrt6$, $b=z/\sqrt3$, and $n=(1-j)/\sqrt2$. In each ordinary cell let $e=(3n_0-2k)/2$, where $n_0$ is its coordinate count, and let $s$ be half the difference of its half-integer counts. The coordinate word sends $z$ to a vector $(\sigma,0,\xi,-\xi)$, with the four pairs $(\sigma,\xi)\in\{-1,1\}^2$ occurring equally often in the limit. The first half-integer word minus the second sends $z$ to $-3i$. Thus the mean cell image of $z$ is $(e(\sigma,0,\xi,-\xi)-3s i)/(2k)$. The success-block equations give limiting means $\mathbb E(e\sigma)=0$ and $\mathbb E s=2/3$.

Let $Q$ keep the nonzero cell Walsh frequencies. The single replacement gives an omitted within-cell squared $w$ response of $3/k^2+O(k^{-3})$ because the changed $w$ column differs by $(2,0,1,-1)$. The omitted mean contributes another $6/k^2+O(k^{-3})$ because the exceptional image differs from the original by $(0,2,-1,-1)$. Consequently $k^2(1-\|Qa\|^2)\to3/2$. Parseval gives $k^2\|Qb\|^2\to V/12$, with

$$
V=3\mathbb E e^2-2(\mathbb E e\xi)^2+9\operatorname{Var}(s).
$$

The cross entries $\langle Qa,Qb\rangle$, $\langle Qa,Qn\rangle$, and $\langle Qb,Qn\rangle$ are $O(k^{-2})$. For the first two, each unmodified cell's $w$ image is orthogonal to its other two images, and the leading omitted mean of the $n$ column lies along the real axis. For the third, the leading cell mean of the unnormalized $1-j$ has no $i$ component and is orthogonal to $(\sigma,0,\xi,-\xi)$. The real part of the leading mean of the normalized $z$ column vanishes by $\mathbb E(e\sigma)=0$. All these column statements follow by multiplying the listed matrices.

The loss equals twice the sum of the squares of the projected angle derivatives perpendicular to their respective projected states, in normalized Fisher units. At zero angle the state coefficients along $(a,b)$ are $(1/\sqrt3,\sqrt{2/3})$ and the derivative coefficients are $(1/\sqrt3,-1/\sqrt6)$. Subtracting along each measured state gives factors $-\sqrt{3/2}$ on the small $Qb$ component and $\sqrt3/2$ on the small complementary $a$ component. The $n$ derivative is $-\tau/k+O(k^{-3})$. Its two projected squared norms sum to one at leading order. The resulting second-order deficit is $2\tau^2+9/4+V/4$. The explicit cell weights are affine in $1/k$ for each residue, so the expansions have uniform $O(k^{-3})$ remainders. For the original even-count layout this gives constants $7/2$ and $23/4$ for residues one and two. The uniform odd-count choice gives $11/4$ for both. In the mixed choice, the even cells occupy limiting mass $1/3$ concentrated on one sign of $\xi$. Here $\mathbb E e^2=1/2$, $|\mathbb E e\xi|=1/2$, and $\operatorname{Var}(s)=1/18$, giving $V=3/2$.

To prove optimality in this family, it suffices to use residue one since reflecting $e$ treats residue two. If $p$ is the mass with even coordinate count, then $e\in-1+3\mathbb Z$ on even cells and $e\in1/2+3\mathbb Z$ on odd cells. The variable $s$ is integral or half-integral, respectively. With mean $2/3$, its minimum variance is $5/36-p/4$ for $p\le1/3$, attained using $1$ on even cells and $1/2,3/2$ on odd cells. For $p\ge1/3$ it is $p/4-1/36$, attained using $0,1$ on even cells and $1/2$ on odd cells. The two supporting lines to $s^2$ on the available grids have slopes two and one.

Put $u=\mathbb E(e\xi)$. Since $V\ge\mathbb E e^2$ by Cauchy–Schwarz, it suffices to consider $|u|\le\sqrt{3/2}$ when testing for $V<3/2$. Use $-2u^2=\min_t(2t^2-4tu)$, with its minimum at $t=u$, and reflect $\xi$ to take $t\ge0$. For each fixed $t$, minimize $3e^2-4t\xi e$ on the two grids. The odd grid selects $e=1/2$. The even grid selects $e=-1$ for $\xi=-1$ and also for $\xi=1$ up to $t=3/4$, after which that last choice is $e=2$. The cost increase from choosing an even cell is smaller at $\xi=-1$, so fill that sign first up to mass $1/2$. Combining these choices with the two variance bounds and minimizing the resulting quadratics in $t$ gives

$$
V\ \ge\
\begin{cases}
2-9p^2/2 & 0\le p\le1/3,\\
1/2+9p/2-9p^2/2 & 1/3\le p\le1/2,\\
-4+27p/2-9p^2/2 & 1/2\le p\le1.
\end{cases}
$$

Each bound is at least $3/2$ and the mixed choice attains it at $p=1/3$.

A bound for the larger class comes from the full derivative in the calibrated success plane. For any failure-port union with $1-p\ge\kappa>0$, the complement contains that plane. Its lost derivative is $Q^\perp(\psi'-\alpha\psi)$, where $|\alpha|\le\|\psi'\|/\sqrt\kappa$. Projecting this vector onto the success plane gives $K\psi'-\alpha K\psi$. The exact calibration has $\|K\psi\|=O(k^{-2})$ and

$$
\|K\psi'\|^2=\beta^2\bigl(b_0^2\sin^2\theta+c_0^2\cos^2\theta\bigr),
\qquad b_0=\frac{k^2+1}{2k^2},\quad c_0=\frac1k .
$$

The radial subtraction changes the squared norm by at most $O(k^{-3})$. Dividing by $\beta^2$ gives $1-\eta\ge(1+\tau^2)/k^2-O(k^{-3})$ uniformly on the band. In particular the leading worst-case loss of any such family is at least $17/k^2$.

### Reducing the worst coefficient with different cell images {#cayley-bright-fisher-asymmetric-cells}

The following four triples give the indicated images of $w$, with all other conventions as above. Use the same exceptional triple as before.

| Image of $w$ | Coordinate word | First half-integer word | Second half-integer word | Number of cells before the exceptional cell |
|---|---|---|---|---:|
| $(1,0,2,1)$ | $30030$ | $(13,30030)$ | $(5,26)$ | $3k/8$ |
| $(1,0,-2,1)$ | $14$ | $(35,2730)$ | $(13,14)$ | $k/8$ |
| $(-1,0,-1,2)$ | $(1,22)$ | $70$ | $2$ | $k/8$ |
| $(-1,0,-1,-2)$ | $(13,429)$ | $429$ | $66$ | $3k/8$ |

Replace one first-row cell by the exceptional cell and one coordinate word in a third-row cell by $14$. Put $m=k/2-q$. For residue one, choose $m-k/8,k/8,0,m$ even-count cells in the respective rows. For residue two, choose $m,0,k/8,m-k/8$. All other cells use odd counts, and the differences of the half-integer counts are as in the preceding mixture. The two signs of the coordinate row again have equal total counts before the one-leaf replacement. Exact multiplication gives the same two-row success block.

For replication, if $A_j$ is the mean matrix in cell $j$, put $\bar A=k^{-1}\sum_j A_j$ and $G=k^{-1}\sum_j A_j^*A_j-\bar A^*\bar A$. This is the Gram matrix of all nonzero cell frequencies. With $X=(\cos\theta,\sin\theta,1,0)$, set $p=X^*GX/2$ and $D=X'^*GX$. Then $\eta=D^2/[2p(1-p)]$. For both residue classes, exact expansion from the table gives $p=1/3+4\tau/(3k)+O(k^{-2})$. The constant and first-order terms of $2p(1-p)-D^2$ vanish, and its second-order coefficient is $(512\tau^2-304\tau+699)/576$. The denominator has constant term $4/9$. Thus the efficiency loss is

$$
1-\eta
=\frac{2\tau^2-19\tau/16+699/256}{k^2}+O(k^{-3}),
$$

with uniform remainder and worst coefficient $7675/256$ at $\tau=4$. The changed cell directions keep the same path number and success coefficients.
