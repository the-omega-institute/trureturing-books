# Fine-grid transition loss on native routes

## The sharp fine-grid transition coefficient {#ou-rh-waist-one-join-fine-transition}

Use the normalized cap mass $\mathcal M(c)$ at grid ratio $c=\ell/t_0$. The physical cap is obtained by first shrinking the span at fixed $c$. In the following limit send $c$ to zero afterwards. [Finite-grid variational formula](appendix-a-native-rh-intrinsic-routes.md#ou-rh-waist-one-join-mesh-variational)

Put $d=2/9$ and $h=2/3$. On a finite sequence of unit cells consider nonnegative $1$-Lipschitz profiles $p,q$ with equal mass on each cell. For such a pair define its loss
$$
\mathcal L(p,q)=d\int p-\int(p^2-q^2).
$$
Let $\mathcal L_*$ be the infimum of this loss over pairs with initial trace $(p,q)$ equal to either $(0,d)$ or $(h,d)$ and terminal trace $(0,0)$. Then
$$
\mathcal M(c)=\frac{3}{2c}+\frac{\mathcal L_*}{d}\,c^2+o(c^2),
\qquad
0.0065<\frac{\mathcal L_*}{d}<0.007287.
$$
Thus the coefficient is an optimization over finite transitions from the efficient periodic profiles to zero.

### Connecting a nearby trace to an efficient cell

Consider a trace $(a,b)$ tending to either $(0,d)$ or $(h,d)$. It can be joined by one unit cell to the *opposite* ideal trace $(a',d)$, with $a'=h$ in the first case and $a'=0$ in the second. Set
$$
p(t)=\max\bigl((a-t)_+,(a'-(1-t))_+\bigr),\qquad
q(t)=(1-t)b+td+s\min(t,1-t),
\qquad
s=4\left(\frac{a^2+(a')^2}{2}-\frac{b+d}{2}\right).
$$
The cones in $p$ have disjoint positive supports for traces close to the ideal ones. Its mass is $(a^2+(a')^2)/2$, which equals the mass of $q$ by the tent correction. The endpoints agree with the prescribed traces. As the trace tends to the ideal one, $s\to0$, so $q$ is positive and has slope magnitude below one. The cell tends uniformly to an efficient endpoint triangle for $p$ and the constant $d$ for $q$. Its loss tends to zero. Time reflection joins the opposite ideal trace to a nearby trace in the other direction.

### Passage from large energy to a finite transition

After dividing time and deficit by $c$, let $B(D)$ be the least common mass at energy gain at least $D=1/(3c^3)$, with a common zero cell and free outer endpoints. Then $\mathcal M(c)=c^2B(D)$. The sharp cell variance bound makes every cell loss nonnegative. The alternating efficient-cell construction with a finite tail gives $B(D)\le D/d+O(1)$.

For the upper limit choose a transition with loss within any given $\varepsilon>0$ of $\mathcal L_*$. Prepend $N$ cells of common mass $r$ whose single profiles are alternating endpoint triangles, with constant double defect $r$. Their per-cell gain is $g(r)=(2r)^{3/2}/3-r^2$. Orient the final triangle so its right trace approaches the opposite of the fixed transition's initial ideal trace. Insert the connector above. At $r=d$ the connector is itself efficient, $g(d)=d^2$, and $g'(d)=d$. Choose $N$ nearest to $(D-G_0-g(d))/g(d)$, where $G_0$ is the fixed transition's energy. Varying $r$ on $d+O(N^{-1})$ changes the combined energy continuously across $D$. Thus it attains $D$ exactly. The loss on the $N$ cells is $N(dr-g(r))=O(N^{-1})$, and the connector adds $o(1)$. Appending a zero cell proves $\limsup_D(B(D)-D/d)\le\mathcal L_*/d$.

For the lower limit take near-minimizers along a sequence realizing the lower limit as $D\to\infty$. Write $m_D$ for their actual common mass and choose $m_D-B(D)\to0$. Their total loss is bounded. Cells of mass $r\le d/2$ have loss at least $d(1-1/\sqrt2)^2r$, so their total mass stays bounded. Individual cell masses are bounded as well, since a cell of mass $r\ge1/2$ has loss at least $dr-1/12$. As the total mass diverges, the number of cells with mass above $d/2$ tends to infinity. Choose one of least loss among them. Its loss tends to zero. By the common Lipschitz bound and compactness on a unit cell, a subsequence of its profiles converges uniformly. The sharp variance equality forces mass $d$, constant double defect $d$, and a single endpoint triangle of height $h$. In particular its two traces tend to the two ideal traces.

From that cell take the segment of cells toward any common zero cell, excluding the efficient cell itself and reflecting the segment if necessary. Its terminal trace is zero and its initial trace tends to an ideal trace. Prepend the connector from the opposite ideal trace. The loss of the resulting transition is at most the full candidate's loss plus $o(1)$. Since $d m_D-D\ge \mathcal L(p,q)$ for a gain at least $D$, this proves the lower limit and hence the claimed expansion.

### Explicit bounds on the transition coefficient

For the lower bound put $W(x)=x(1-\sqrt{x})^2$ on $[0,1]$. A cell of mass $r$ has loss at least $d^2W(\min(r/d,1))+\operatorname{Var}(q)$ by the sharp cell estimate. If its endpoint value $u$ differs from $r$ by $e$, then $e\le1/2$ by integrating the Lipschitz bound. The least variance with this mean and endpoint among real-valued $1$-Lipschitz functions is
$$
V(e)=\frac{h^3}{3}-\frac{h^4}{4},
\qquad h=1-\sqrt{1-2e}.
$$
To see this, put the designated endpoint at $t=0$. If $u\ge r$, then $q(t)\ge u-t$. The function $\max(u-h,u-t)$ has mean $r=u-h+h^2/2$ and minimizes $(q-(u-h))^2$ pointwise under the lower envelope. If $u\le r$, use $\min(u+h,u+t)$ under the upper envelope. Since the means are fixed, pointwise squared-distance minimization also minimizes variance. The ramp has squared integral $h^3/3$ about its plateau and mean deviation of magnitude $h^2/2$ from the plateau, giving the formula. The derivative $V'(e)=h^2$ on $0\le e<1/2$ extends continuously to $1/2$, so $V$ is increasing and convex.

List the normalized cell means clipped at one, with the initial value $1$ and terminal value $0$ added. Choose a consecutive pair $1/2\le x\le1$, $0\le y\le1/2$. Let $u$ be the shared trace. The second cell has mass $dy\le d/2$, so $u<1$ and the cone $(u-t)_+$ forces $u^2/2\le dy$. For the added terminal member $u=y=0$, and the same constraint holds. For the added initial member $x=1$ and $u=d$. Thus the expression
$$
d\bigl(W(x)+W(y)\bigr)
+\frac{V((dx-u)_+)+V((u-dy)_+)}d
$$
bounds the total loss divided by $d$ from below. Each added member contributes zero to this expression.

On a rectangle $[x_-,x_+]\times[y_-,y_+]$, set $A=dx_-$ and $B=dy_+$, so $A\ge B$. Take a rational upper bound $U$ for $\sqrt{2B}$. Replacing $dx,dy$ by $A,B$ can only lower the variance estimate. By convexity and monotonicity, the relaxed sum of variances falls up to the midpoint $(A+B)/2$ and rises afterwards. Under the constraint $0\le u\le U$ its minimum is at $u_*=\min(U,(A+B)/2)$, which lies between $B$ and $A$. The rectangle therefore has lower bound
$$
d\bigl(W(x_+)+\min(W(y_-),W(y_+))\bigr)
+\frac{V(A-u_*)+V(u_*-B)}d.
$$
Here $W$ decreases on $[1/2,1]$, and on $[0,1/2]$ it has a single interior maximum. To evaluate the formula with rational bounds, enclose a square root of a rational $s\ge0$ between $k/S$ and $(k+1)/S$ for $S=2^{80}$ and $k=\operatorname{isqrt}(\lfloor sS^2\rfloor)$. The upper endpoints give lower bounds on the nonnegative factors $(1-\sqrt{x})_+$ and $h$. The polynomial $h^3/3-h^4/4$ increases on $[0,1]$. Bisecting the longer side where the bound needs refinement covers the full rectangle with $3486$ rational rectangles, all with lower bounds strictly above $0.0063$.

For transitions of normalized loss $\ell=\mathcal L(p,q)/d<1/128$, the clipped means lie below $1/16$ or above $9/16$. Indeed $dW$ is at least $1/128$ throughout the interval between those values. There is exactly one crossing from the high range to the low range. A return to the high range would require two downward crossings with disjoint pairs of cells, each contributing more than $0.0063$. All low cells after the crossing pair have total mass at most $(16/9)(\ell-0.0063)$, because a low cell of mass $r$ contributes at least $9r/16$ to the normalized loss. This estimate applies to near-minimizers by the upper witness below.

For the upper bound use five cells. In each of the first two pairs the single profiles are a rising endpoint triangle and its reflection, with heights $a_1=0.66652$ and $a_2=0.63630$ respectively. Set the double boundary heights across these four cells to $(d,0.22212,0.21228,0.20704,u)$ with $u=0.07569$. In the last cell the single is an interior triangle of height $u/\sqrt2$ with zero traces, while the double descends at unit slope from $u$ to zero. In each of the first four cells join the two double endpoint heights $\alpha,\beta$ to a plateau $b$ at unit slope. The mass and squared integral are
$$
m(b)=b+\frac12\sum_{e=\alpha,\beta}(e-b)|e-b|,
\qquad
E(b)=b^2+\sum_{e=\alpha,\beta}
\left(b(e-b)|e-b|+\frac{|e-b|^3}{3}\right).
$$
Choose each plateau to solve $m(b)=a_j^2/2$ in pair $j$. Rational evaluation brackets the four solutions at the lower endpoints $0.222124450$, $0.222173396$, $0.202378967$, and $0.211698909$, with bracket width $10^{-9}$. Throughout those intervals the ramps fit. There $m'(b)=1-|\alpha-b|-|\beta-b|>0$ and $E'(b)=2b\,m'(b)>0$. The last cell has matched mass $u^2/2$. The transition begins at $(0,d)$ and ends at $(0,0)$. If $E_i$ are the four double energies, its loss is
$$
2\sum_{j=1}^{2}\left(\frac{da_j^2}{2}-\frac{a_j^3}{3}\right)
+\sum_{i=1}^{4}E_i+\frac{du^2}{2}
+\frac{1-1/\sqrt2}{3}u^3.
$$
The rational interval replay bounds this loss divided by $d$ strictly below $0.007287$.

### Exact double energy with both endpoint values

The double profile can be eliminated exactly on every cell once its two traces and common mass are fixed. For traces $\alpha,\beta\ge0$ with $|\alpha-\beta|\le1$, the Lipschitz bounds give the lower and upper envelopes
$$
L(t)=\max(0,\alpha-t,\beta-1+t),\qquad
U(t)=\min(\alpha+t,\beta+1-t).
$$
A mass $r$ is feasible precisely when $\int L\le r\le\int U$. Indeed the profiles
$$
q_b(t)=\min(U(t),\max(L(t),b))
$$
have the given endpoints, are nonnegative and $1$-Lipschitz, and run continuously in mass from $\int L$ to $\int U$ as $b$ goes from zero to $\max(\alpha,\beta)+1$. For a level giving mass $r$, $q_b$ minimizes $(q-b)^2$ pointwise in the allowed interval. The common mass then gives $\int q^2\ge\int q_b^2$. These minimizers glue at the traces in any finite transition, including at both prescribed outer endpoints. The remaining optimization can thus use just the double traces and the single profiles, with the double energy obtained by integrating the clipped affine pieces.

### Exact single energy with both endpoints and extrema

Fix the single profile's mass $r$, endpoint values $\alpha,\beta$, and minimum and maximum $a,b$. Reverse time within the cell for the argument if $\alpha>\beta$. When $\alpha\le\beta$, use the three unit-slope ramps from $\alpha$ to $a$, then $a$ to $b$, and then $b$ to $\beta$. Write $J_k$ for their total integral of the $k$th power of the profile. For $k=0,1,2$,
$$
J_k=\frac{2(b^{k+1}-a^{k+1})-|\beta^{k+1}-\alpha^{k+1}|}{k+1}.
$$
Every admissible profile spends at least the time of these ramps in the sense of integration against any nonnegative continuous function of its height. For a subpath with endpoints $u,v$, this follows by integrating the derivative of an antiderivative of the test function composed with the profile. The absolute derivative is at most the test function evaluated on the profile. Split at a visit to each extremum. If the extrema are visited in the opposite order, the three resulting subpaths cross the levels between $\alpha$ and $\beta$ two additional times. Thus the distribution of time spent at each height, after subtracting the ramp contribution, is a nonnegative measure on $[a,b]$ of total mass $1-J_0$ and first moment $r-J_1$.

On $[a,b]$ one has $s^2\le(a+b)s-ab$. Replace the residual time by holds at $a,b$ with the same total time and first moment. The holds exist because the residual mean lies between $a$ and $b$, and they preserve the endpoints, extrema, mass and Lipschitz bound. Their square integral attains the upper bound, so the exact maximum for these data is
$$
J_2+(a+b)(r-J_1)-ab(1-J_0).
$$
For $a=b$ the profile is constant and the formula still gives its energy. A candidate set of endpoints, extrema and mass is feasible exactly when $0\le a\le\min(\alpha,\beta)\le\max(\alpha,\beta)\le b$, $J_0\le1$, and $a(1-J_0)\le r-J_1\le b(1-J_0)$.

The extrema can also be optimized out. Write $T=1-J_0$, $R=r-J_1$, $D_1=|\beta-\alpha|$ and $D_2=|\beta^2-\alpha^2|$. For fixed $a$ the energy has partial derivative $R-aT\ge0$ with respect to $b$. As $b$ increases, $R-aT$ decreases with derivative $-2(b-a)$, and $bT-R$ increases with derivative $T$ as long as $T\ge0$. When $T=0$, the two quantities are opposite. Thus one can increase $b$ until $R=aT$, before or at $T=0$. At that maximum the sole possible hold is at $a$, and
$$
S(a)=r+\frac{D_2}{2}-(1+D_1)a,\qquad b=a+\sqrt{S(a)}.
$$
The feasible values of $a$ are exactly those in $[0,\min(\alpha,\beta)]$ satisfying
$$
\bigl(\max(\alpha,\beta)-a\bigr)^2\le S(a)
\le\frac{(1+D_1)^2}{4}.
$$
They form an interval by concavity of the difference in the first inequality and linearity in the second. Along $b=a+\sqrt{S(a)}$, the partial derivative in $b$ vanishes and the energy derivative in $a$ equals $R-bT=-(b-a)T\le0$. Continuity covers the constant case $S(a)=0$. Choose the least feasible $a$. The maximizing ramps then preserve the prescribed traces when glued across the grid. Together with the double profiles above, the exact optimization at fixed cell count uses only the cell masses and the two sequences of traces.

### Coupling the last high cell to the low tail

Let $\ell< U=0.007287$. The first cell has mass at least $d^2/2>d/16$ by the initial double trace, so it is high. The single crossing proved above leaves a last high cell of mass $r>1/8$, followed by a low block of total mass $R$. Each low cell contributes at least $9/16$ times its mass to $\ell$, and each cell's loss is nonnegative. Thus $R<R_{\max}=16U/9$. Let $v,u$ be the single and double traces at the start of the low block. Their unit-slope lower cones give $v^2/2,u^2/2\le R$, including the empty-block case $R=u=v=0$.

Write $P(r)=r(1-\sqrt{r/d})^2$. All cell masses are below $1/2$, since a mass of at least $1/2$ contributes normalized loss at least $r-1/(12d)\ge1/8$. If $r\ge1/4$, monotonicity of $P$ on $[1/4,1/2]$ and the endpoint variance bound imply
$$
\ell\ge P(1/4)+9R/16+V(1/4-\sqrt{2R})/d.
$$
On each of six rational intervals covering $[0,R_{\max}]$, lower-bound the middle term at the left endpoint and the last term at the right endpoint. All six bounds exceed $U$, so $1/8<r<1/4$.

For a unit single cell of mass $r\le1/4$ with right trace $v$ satisfying $v^2\le r/4$, the maximum squared integral for a free left trace is $((2r-v^2)^{3/2}+v^3)/3$. To see this, retain the extrema $a,b$ and the left trace $\alpha$ in the preceding ramp-and-hold formula. Set $M=r-J_1$ and $T=1-J_0$. For $\alpha\ge v$ the energy derivative in $\alpha$ is $(\alpha-a)(b-\alpha)\ge0$, and $M-aT$ and $bT-M$ have derivatives $\alpha-a$ and $b-\alpha$. Thus increasing $\alpha$ to $b$ preserves feasibility. For $\alpha\le v$ the three derivatives have the opposite signs, and decreasing $\alpha$ to $a$ preserves feasibility. The available hold time increases in both moves.

In either branch increase $b$ until only the hold at $a$ remains, as in the fixed-trace optimization. The mass is then $a+((b-a)^2+(v-a)^2)/2$ for $\alpha=b$, and $a+(b-a)^2-(v-a)^2/2$ for $\alpha=a$. Along either mass constraint the energy derivative in $a$ is $-(b-a)T\le0$. Decreasing $a$ to zero keeps $b\ge v$ because the respective lower bounds on $r$, $a+(v-a)^2$ and $a+(v-a)^2/2$, increase on $[0,v]$. After solving for $b$, the conditions $T\ge0$ reduce respectively to nonnegativity of
$$
1-2v+2v^2-2r+(4-4v)a+2a^2,
\qquad 1+2v-v^2-4r+(2+2v)a-a^2.
$$
Both are nonnegative at zero and increase on $[0,v]$. At $a=0$ the two energies are $((2r-v^2)^{3/2}+v^3)/3$ and $(2(r+v^2/2)^{3/2}-v^3)/3$. For $r>0$ their difference divided by $r^{3/2}$ decreases on $0\le z=v/\sqrt r\le1/2$, with derivative $z(2z-\sqrt{2-z^2}-\sqrt{1+z^2/2})$ and positive value $(7\sqrt7+2-27/\sqrt2)/24$ at $1/2$. The first branch attains the maximum by two disjoint endpoint cones. Zero mass gives zero energy.

For a nonnegative unit-Lipschitz profile of mass $M$ with zero traces, its maximum height $H$ forces two crossings of every height below $H$. Its height occupation measure therefore contains $2\,ds$ on $[0,H]$. The remaining mass can contribute at most $H(M-H^2)$ to the squared integral. Hence that integral is at most $HM-H^3/3\le2M^{3/2}/3$. Prepend a rising ramp of height $v$ to the low single profile. Its original squared integral is at most $2(R+v^2/2)^{3/2}/3-v^3/3$. Since $v^2\le2R<r/4$, add this to the last high single energy bound. The cubic trace terms cancel. The derivative of the sum in $v$ is $v(\sqrt{R+v^2/2}-\sqrt{2r-v^2})\le0$, since $4R<2r$. The sum is bounded by $(2r)^{3/2}/3+2R^{3/2}/3$.

The low double profile contributes squared integral at least $u^3/3$ from its initial cone. At fixed mass $r$ and right trace $u<r$, the least high double energy $Q(r,u)$ comes from clipping the plateau $b=1+u-\sqrt{1+2u-2r}$ to the endpoint upper envelope. Then $Q(r,u)+u^3/3=b^2(1+u)-2b^3/3$, with derivative $b(2u-b)$ in $u$. At $u\ge r$ the sum increases by the variance formula. The minimum for $0\le u\le Z$ occurs at $u_* =\min(Z,2-\sqrt{4-2r})$. Define $K(r,Z)=Q(r,u_*)+u_*^3/3-r^2$. It decreases in $Z$ and increases in $r$ on $[1/8,1/4]$, because the mass derivative at the minimizing trace is $2(b-r)\ge0$. Discarding earlier nonnegative cell losses gives
$$
\ell\ge P(r)+R-\frac{2R^{3/2}}{3d}+\frac{K(r,\sqrt{2R})}{d}.
$$
On each rectangle $[a,b]\times[c,e]$ in the two-mass domain, bound $P$ at the nearest point to $d$ in $[a,b]$, the low mass term at $c$, and $K$ at $(a,\sqrt{2e})$. The replay encloses the square roots with denominator $2^{100}$ and certifies all $7671$ rectangles, each strictly above $13/2000$. It also checks disjoint coverage and recomputes every bound using $K=V(a-u_*)+u_*^3/3$. The finite cover gives a uniform positive margin, so the infimum is strictly above $0.0065$.

### A finite cell bound at any prescribed accuracy

The finite-dimensional problems approximate $\mathcal L_*/d$ to any prescribed error with an effective cell bound. Let $U=0.007287$ and fix rational $\varepsilon>0$. Use competitors with normalized loss $\ell<U$. The single-crossing result arranges their cells into a high block and a low block, allowing either block to be empty. Every cell has mass below $1/2$, since the earlier variance bound at $r\ge1/2$ gives normalized loss at least $r-1/(12d)\ge1/8$.

For a high cell of normalized loss at most $\eta\le2^{-20}$, the right trace is within $3\eta^{1/4}$ in each coordinate of one of the ideal traces. Its unnormalized loss is the sum of the mass penalty $r(\sqrt r-\sqrt d)^2$, the double variance and the single energy deficit $(2r)^{3/2}/3-\int p^2$. Since $r\ge9d/16$, one has $|\sqrt r-\sqrt d|\le(4/3)\sqrt\eta$ and $1/5\le r\le1/4$. At endpoint deviation $e=|q(1)-r|$ the Lipschitz bound gives variance at least $\int_0^e(e-t)^2dt=e^3/3$. The double trace thus differs from $d$ by at most $(3d\eta)^{1/3}+(4/3)\sqrt\eta$.

Let $H=\max p$ and $s=\sqrt{2r}$. The single energy lower bound and $\int p^2\le Hr$ give $H\ge2/5$. Also $H\le s\le1/\sqrt2$ by the cone at a maximum. The decreasing rearrangement is still $1$-Lipschitz because moving between two heights requires at least their difference in time. Among profiles with cap $H$ and mass $r$, a plateau at $H$ followed by a unit descent to zero majorizes that rearrangement. Its length is $r/H+H/2<1$. The rearranged profile lies below the plateau and can cross the descending part only from below to above, which proves the majorization by equal mass. The difference between the uncapped triangle energy and the plateau energy $Hr-H^3/6$ is $(s-H)^2(2s+H)/6$. Hence $s-H\le2\sqrt\eta$ and $r-H^2/2\le2\sqrt\eta$.

If the maximum is at time $t$, its lower cone has mass at least $H^2/2+(4/25)\min(t,1-t)$. The excess over $H^2/2$ is concave in $t$, zero at the endpoints and at least $2/25$ at $t=1/2$, as follows by subtracting the two truncated cone triangles. Thus the maximum is within $13\sqrt\eta$ of an endpoint. For a right maximum the right single trace differs from $h$ by at most $17\sqrt\eta$. For a left maximum the cone vanishes on $[3/4,1]$. A right trace of height at least $1/4$ would already require mass $1/32$ there, exceeding the spare mass $2\sqrt\eta$. Its right cone therefore fits in this interval and gives right trace at most $2\eta^{1/4}$.

Within coordinate distance $\delta\le1/100$ of either ideal trace, the earlier connector has normalized loss at most $50\delta$. Indeed its single profile differs uniformly from the ideal cell by at most $\delta$, and the tent coefficient of its double profile has magnitude at most $6\delta$. Thus the double profile differs uniformly by at most $4\delta$. Both profiles have height at most one, which gives the loss bound by integrating their squared differences through the difference-of-squares identity. Take $\delta=\min(1/100,\varepsilon/100)$ and $\eta=\min(2^{-20},(\delta/3)^4)$.

If the high block has at least $K_H=1+\lfloor U/\eta\rfloor$ cells, one of its last $K_H$ cells has normalized loss below $\eta$. Remove all cells through that cell and prepend the connector to its right trace. This costs at most $\varepsilon/2$ in normalized loss and leaves at most $K_H$ cells before the old low block. A shorter high block can be retained.

For the low block put $\zeta=\min(1/18,\varepsilon/5)$ and $K_L=1+\lfloor16U/(9\zeta)\rfloor$. If the block has at least $K_L$ cells, one of its first $K_L$ has mass $r<\zeta$. At its left trace both defect heights are at most $A=\sqrt{2r}\le1/3$. Replace that cell and all later cells by a repair cell. Let both traces descend to zero at unit slope, and add an interior triangle of mass equal to their mass difference to the smaller profile after its descent. The triangle and descent fit because their total width is at most $(1+\sqrt2)A<1$. The repair has common mass at most $A^2/2$ and heights at most $A$, so its normalized loss is at most $(1+A/d)r<\varepsilon/2$. The new low block uses at most $K_L$ cells, and a shorter block can be retained.

Consequently the infimum over at most $K_H+K_L=O(\varepsilon^{-4})$ cells differs from $\mathcal L_*/d$ by at most $\varepsilon$ as $\varepsilon\downarrow0$. For rational error targets one may approximate each finite semialgebraic infimum by rational decision queries. The graphs are semialgebraic by splitting the integrals into affine pieces and adjoining the nonnegative square roots. This yields certified enclosures to arbitrary accuracy while retaining both endpoint conditions and every cell mass equality.
