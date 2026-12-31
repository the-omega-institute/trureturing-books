# Paths, Clocks, and Stationary Laws after Halving the Factors of a Native Gate

What survives if we take the principal half step of each rotor in a native bilateral gate and then repeat the same instruction? We reach exactly the original signed endpoint. The first operator is the unique midpoint of the shortest group arc. Yet on every legal original edge, the first state misses the midpoint of the shorter round arc. The two short arcs together are longer and take strictly less time on the raw logarithmic clock. The rotation fixes one component of the state. Bisecting the chord changes the ratio of that component to the rotating one.

**The stationary preparation changes too.** On the rational unit sphere and on the set of all rational rays, every communicating class of the new gates is countably infinite and dense. For a pointwise finite, strictly positive Borel weight on overlaps, a class admits a stationary probability at instruction epochs exactly when its total weighted degree is finite. Eligibility is independent of the finite nonnegative tilt. Constant weights leave no eligible class. We will use overlap denominators to make every class eligible and to recover the original per-point height law on the rational unit sphere at any one preassigned tilt.

Now let a single draw of a zero govern the entire path at fixed positive gain. With one weight shared by all zeros, no independent product of state and zero is stationary on either countable carrier. On the rational unit sphere we can nevertheless [preserve both the original height law and the full zero law at instruction epochs](#ou-factor-half-margins). We split a reversible flow of edges by overlap to correlate the initial state with the zero. Once we fix the addressed flow below, the zero law and the gain, this scaling [determines the common weight on attained overlaps up to one positive multiplier](appendix-h-native-weight-canonicality.md#ou-native-weight-ray). It therefore fixes the probability of drawing each address.

**What would we see at an ordinary instant of time?** Suppose we read the signed source of each instruction for its entire duration. Weighting all paths together by the current duration on the raw clock necessarily changes the per-point height law. No stationary correlation can prevent this, for any admissible weight, zero preparation or finite positive gain. [Two states one step apart](#ou-factor-half-global-clock) reveal why. Stationarity limits the probability of taking a short instruction from $1$. At the other state even the longest instruction takes less than the mean time from $1$.

Even the zero alone distinguishes the two sampling laws. With both prescribed marginals at epochs, the global raw clock strictly reduces the [tail probability for the absolute ordinate](#ou-factor-half-mark-clock) at every sufficiently high threshold. The threshold may depend on the common weight.

We start from [native blocking and the rational-sphere preparation](appendix-h-native-reflection-and-elapsed-time.md#ou-native-pell-link-reflection-detail) and compare the elementary instructions. The choices of alphabet and sampling law are `MODEL`. The deductions below are manual arguments within that model, `ARGUED`.

## Two operators at one address {#ou-factor-half-operators}

For Hamilton quaternions write $N(q)=q\bar q$ and $q\cdot p=\operatorname{Re}(q\bar p)$. Identify imaginary quaternions with three-vectors, so $ab=-a\cdot b+a\times b$ for imaginary $a,b$. Each address is an ordered pair $(\alpha,\beta)$ of imaginary quaternions whose coordinates along $i,j,k$ independently take the values $\pm1$. This gives $8^2=64$ addresses. A pair of unit factors $(l,r)$ acts by $q\mapsto lq\bar r$. Composition multiplies the factors in the same order on both sides.

For each sign triple $\alpha$ define the factors and the associated actions by

$$
\begin{aligned}
u_\alpha&=(1+\alpha)/2,\\
v_\alpha&=(3+\alpha)/\sqrt{12},\\
A&=(u_\alpha,u_\beta),\\
M&=(v_\alpha,v_\beta).
\end{aligned}
$$

Here $A$ is the original gate and $M$ the proposed half step. We use the alphabets separately, keeping all addresses in each and counting them even when successors coincide. Since $\alpha^2=-3$, the two factor angles about the unit axis $\alpha/\sqrt3$ are $\pi/3$ and $\pi/6$. Hence $v_\alpha^2=u_\alpha$ and $M^2=A$. In both families the inverse address is $(-\alpha,-\beta)$.

Inversion reverses the imaginary parts. Negating both unit factors leaves the action unchanged, exactly the ambiguity from the kernel of the Spin covering. Indeed, an identity action at $1$ requires $l=r$, and commuting with every quaternion then gives $l=r=\pm1$. Negating just one factor reverses the output sign.

### Rational matrices and lifts

Multiplication by a unit preserves the norm. Rotating the factors continuously from $1$ gives determinant $+1$. Direct multiplication yields

$$
\begin{aligned}
Aq&=(1+\alpha)q(1-\beta)/4,\\
Mq&=(3+\alpha)q(3-\beta)/12.
\end{aligned}
$$

The matrices and their transposes have entries in $\mathbb Z[1/6]$, dyadic for $A$. Each $v_\alpha$ is irrational. Its rational ray has norm-square class $[12]=[3]$, and the two classes cancel in the bilateral action. Neither Spin lift of $M$ has rational unit factors.

We distinguish the signed real sphere $S^3$, the rational unit sphere $Q=S^3\cap\mathbb Q^4$ and [all rational rays](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection) $\mathcal R=\mathbb H_{\mathbb Q}^{\times}/\mathbb Q^\times$. Both $A$ and $M$ act bijectively on each. On a ray $[P]$ they preserve the class of $N(P)$ modulo nonzero rational squares. Exactly the class-one rays have rational unit lifts, two per ray. For instance $[1+i]$ has class two.

For any gate $T$, read $P\cdot TP/N(P)$ on a ray. This does not depend on the representative and equals the signed overlap on either consistently propagated real unit lift. Taking absolute values or choosing a new output sign would change the rule. For a prescribed finite word on an integer input, multiplying the initial lift by the product of the step denominators clears denominators along the word. This supplies neither rule priority nor an automatic choice of gate.

### Least common matrix denominators

For each basis vector $e=1,i,j,k$, right multiplication of its image by $\bar e$ just permutes coordinates with signs. We can therefore calculate at $1$ with $\beta'=e\beta\bar e$ in place of $\beta$, running through the four even sign flips. With $d$ mismatches between $\alpha,\beta'$, the scalar entries are $1-d/2$ and $1-d/6$. The imaginary numerator and divisor $D$ are given by

$$
\begin{aligned}
&t(\alpha-\beta')-\alpha\times\beta',\\
&(t,D)=(1,4),(3,12).
\end{aligned}
$$

At $d=0$ both images are $1$. At $d=2$ the cross product has entries $\pm2$ in the mismatched slots and zero in the other, so four divides every imaginary numerator. For odd $d$ all numerators are even. The four columns have mismatch counts $0,2,2,2$ or $1,1,1,3$ in some order according as the original Hamming distance is even or odd. The scalar entries already force the resulting denominator bounds. Thus the least denominators of $(A,M)$ are $(1,3)$ for even parity and $(2,6)$ for odd parity. For each $\alpha$ four choices of $\beta$ have each parity, giving 32 addresses of each kind.

## The group midpoint, the spherical midpoint and the body reading {#ou-factor-half-midpoints}

### The fixed and rotating planes

Take a unit quaternion $d$ with $d\beta\bar d=\alpha$. A rotation carries one vector to the other since their lengths agree. We will also give rational intertwiners before normalization. In coordinates $q=dy$, both gates act by conjugation about $\beta/\sqrt3$. For a unit imaginary axis $e$, conjugation by $\cos t+e\sin t$ fixes $1,e$. For imaginary $b$ perpendicular to $e$, the relation $eb=-be$ gives the image $b\cos(2t)+eb\sin(2t)$.

This yields two orthogonal real planes

$$
\begin{aligned}
V&=\{q:\alpha q=q\beta\},\\
W&=V^\perp=\{q:\alpha q=-q\beta\}.
\end{aligned}
$$

Here $V$ denotes the fixed plane. Both gates fix it pointwise. If $R$ denotes rotation through $\pi/3$ in the corresponding orientation on $W$, then $A$ acts there by $R^2$ and $M$ by $R$. Their orders are three and six. This shows how halving the factors changes the [native plane decomposition](appendix-a-arc-body-transport.md#ou-body-retained-native-raw-limit).

Use the [Spin chapter's metric](ch15-s05-s03-spin-minimizing-arc-signs.md#ou-spin-setting) $\langle X,Y\rangle=-\operatorname{tr}(XY)/2$. The [classification of minimizing logarithms](ch15-s05-s03-spin-minimizing-arc-signs.md#ou-spin-minimal-logarithms) applies away from the cut locus since $I,A$ belong to $\mathrm{SO}(4)$ and $A$ has no eigenvalue $-1$. In detail, a real skew logarithm commutes with its exponential and hence preserves both planes. In oriented bases the possible frequencies are

$$
\begin{aligned}
&2\pi k,\\
&2\pi/3+2\pi j,\\
&k,j\in\mathbb Z.
\end{aligned}
$$

The squared length is their sum of squares, minimized uniquely at $k=j=0$. The minimum length is $2\pi/3$, with $M$ at half length.

The [coherent lift](ch15-s05-s03-spin-minimizing-arc-signs.md#ou-spin-clifford-lifts) from $(1,1)$ takes each factor through angle $t\pi/3$ about its respective axis, $0\le t\le1$. For imaginary generators $a,b$, independent conjugations align both directions with $i$, choosing any direction for a zero generator. The oriented speeds on $\operatorname{span}(1,i)$ and $\operatorname{span}(j,k)$ can then be taken as $|a|-|b|$ and $|a|+|b|$. The pulled-back squared speed is $2(|a|^2+|b|^2)$, twice the squared speed in the product round metric.

Each chosen factor lies at distance $\pi/3$ from $1$, each negated factor at $2\pi/3$. Apply the integral triangle inequality to the vector of factor speeds and bound each factor length below by its spherical distance. Simultaneous constant-speed travel along the unique shorter arcs attains equality. The two lift distances are thus $2\pi/3$ and $4\pi/3$. The minimizing arc has just one lift sign.

Algebraically the square roots in $\mathrm{SO}(4)$ are exactly $M,-M,A^{-1},-A^{-1}$. A lift of any root squares to $(u_\alpha,u_\beta)$ or to its simultaneous negative. Each factor commutes with its nonreal square and so lies in the complex plane of the corresponding axis, with two opposite choices of root. For $u_\alpha$ take $v_\alpha$. For $-u_\alpha$ take $u_\alpha^{-1}$ since $u_\alpha^3=-1$. The same argument applies on the right. Quotienting by simultaneous negation gives the four actions above, distinguished on $V,W$. Only $M$ is the minimizing midpoint.

### Where the state actually goes

Write a unit state as $q=f+n\in V\oplus W$ and put $x=|n|^2$, $y=Rn$, $p=Aq$ and $h=Mq=f+y$. The two rotation angles and $p=Mh$ give

$$
\begin{aligned}
c&=q\cdot p=1-3x/2,\\
s&=q\cdot h=h\cdot p=1-x/2=(2+c)/3.
\end{aligned}
$$

Since $c\ge-1/2$, the endpoints are never antipodal. In polar angle from $q$ the round metric is $d\theta^2+\sin^2\theta\,d\Omega^2$. The length is at least the change in polar angle, with equality requiring monotone polar angle and no transverse motion in the interior. Visiting the antipode already costs at least $\pi$. Thus distinct endpoints determine a unique short meridian arc. Coincident endpoints give a constant path. For $\omega=\arccos c>0$, resolving $p$ along $q$ and the unit perpendicular in their plane yields the constant-speed short arc

$$
\begin{aligned}
&\gamma(t)=\frac{\sin((1-t)\omega)q+\sin(t\omega)p}{\sin\omega},\\
&0\le t\le1.
\end{aligned}
$$

Since $I+R^2=R$ on $W$, the sum of the endpoints is $2f+y$. The round midpoint $m$ satisfies

$$
\begin{aligned}
m&=\frac{q+p}{|q+p|}=\frac{2f+y}{\sqrt{4-3x}},\\
h\cdot m&=\frac{2-x}{\sqrt{4-3x}}>0.
\end{aligned}
$$

Comparing orthogonal components gives $h=m$ exactly at $x=0$ or $1$. In the first case the path is constant. In the second, the group arc acting on $q$ really does trace the shorter great-circle arc, but $c=-1/2$. For $0<x<1$ the group arc traces a small circle centered at $f\ne0$ in state space. In fact $h\notin\operatorname{span}(q,p)$. Obtaining $y=n+R^2n$ on $W$ requires both coefficients of the independent vectors $n,R^2n$ to equal one, which would give $2f$ on $V$.

Following the two short round arcs through $q,h,p$ gives total length $2\arccos s$. We have

$$
\begin{aligned}
&2s^2-1-c=-x(1-x)/2,\\
&0\le 2\arccos s\le 2\pi/3
\end{aligned}
$$

Cosine decreases strictly on this interval, so the broken path exceeds $\arccos c$ in length exactly for $0<x<1$, with equality at both ends.

### What can disappear at a tip? {#ou-factor-half-body}

Use the [body boundary formula](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection) with the [native observation convention](appendix-a-actual-body-transport.md#ou-boundary-native-observation). Write $q=a+b$ with $a$ real and $b$ imaginary, and read each point as

$$
\widehat\rho(q)=\left(\frac{1+|b|-|a|}{2},
                          \frac{ab}{1+|a|+|b|}\right).
$$

The first coordinate and $a^2+|b|^2=1$ determine both magnitudes. Away from the tips the second coordinate fixes the representative up to antipodes. The past tip has only $\pm1$ as lifts. The future tip contains all imaginary units. Since $h\cdot m>0$, distinct midpoints can coincide after registration only at the future tip. Setting the real parts of $f+y$ and $2f+y$ to zero gives

$$
\begin{aligned}
&\widehat\rho(h)=\widehat\rho(m)\\
&\iff x\in\{0,1\}\ \text{or}\ \operatorname{Re} f=\operatorname{Re} y=0.
\end{aligned}
$$

Distinct $q,p$ also have the same reading exactly when both are imaginary, since they cannot be opposite. The same holds for each moving half step. For example, take $\alpha=\beta=i+j+k$ and $q=(2i+2j+k)/3$. Conjugation by the factor of $A$ cycles the axes, giving $c=8/9$. The original edge is legal and both midpoints are imaginary.

Now compare the unparametrized traces after registering the [individual short arcs](appendix-a-actual-body-transport.md#ou-boundary-native-literal-arc-pair). The traces agree at $x=0,1$. For $0<x<1$ they agree exactly when $q,h,p$ are all imaginary. In that case all arcs collapse to the future tip. Otherwise some nonconstant leg has a nonimaginary endpoint and contains an open subarc avoiding both tips. If the traces agreed, the ordinary antipodal fibers would put the lifts of this subarc in the original great-circle plane. Two independent points would then identify the leg's entire great-circle plane with the original plane. This would put $h$ in that plane, contradicting the span calculation above.

Midpoint coincidence alone is weaker. Take $\alpha=-\beta=i+j+k$, so $V$ is the imaginary plane perpendicular to $\alpha$ and $W=\operatorname{span}(1,\alpha)$. Choose

$$
\begin{aligned}
f&=(i-j)/2,\\
y&=\alpha/\sqrt6,\\
n&=R^{-1}y.
\end{aligned}
$$

Then $|f|^2=|n|^2=1/2$ and $c=1/4$. Both midpoints register at the future tip. Rotating back by $\pi/3$ gives $q=f+n$ a nonzero scalar part, so the traces differ.

### Metrics and global descent

On a regular chart choose the representative $q=\cos\theta+\sin\theta\,v$ for registration, with $0<\theta<\pi/2$ and $v\in S^2$. Simplifying the transverse radius with $(\cos\theta+\sin\theta)^2-1=2\cos\theta\sin\theta$ gives

$$
\begin{aligned}
g_{\rm round}&=d\theta^2+\sin^2\theta\,g_{S^2},\\
g_{\rm body}&=\tfrac12 d\theta^2+r(\theta)^2g_{S^2},\\
r(\theta)&=(\cos\theta+\sin\theta-1)/2.
\end{aligned}
$$

The derivatives of the first profile coordinate and of $r$ have squared sum $1/2$. Since $0<r<\sin\theta/2$, equality $g_{\rm body}(\xi,\xi)=g_{\rm round}(\xi,\xi)/2$ occurs exactly for zero angular component.

Let $\varphi$ be the angle on the [two-direction great-circle section](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport). For a metric $du^2+F(u)^2d\varphi^2$ we have $\Gamma^\varphi_{u\varphi}=F'/F$, so in the orthonormal frame

$$
\nabla\partial_u=F'(u)\,d\varphi\, (F^{-1}\partial_\varphi).
$$

For the body use $u=(\theta-\pi/4)/\sqrt2$. The coefficient $(\cos\theta-\sin\theta)/\sqrt2$ is strictly smaller than $\cos\theta$, the round coefficient with radial coordinate $\theta$. We registered points and paths on the sphere without minimizing anew in the body metric or defining transport at a tip. Neither group bisection nor a registered coincidence implies Levi-Civita transport on the body. The actual [normal connection](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport) has its own construction.

An orthogonal action descends globally to this quotient exactly when it preserves the scalar line. After projectivization the imaginary projective plane is the only fiber containing more than one point. Injectivity forces it into itself. Equal dimensions and orthogonality then force scalar-line preservation, which also suffices. Hence $l\bar r=\pm1$, and the equal positive real parts require $l=r$. Each family has exactly eight such addresses. They rotate directions, preserve the metric and fix the tips.

On the spindle with transverse directions $i,j$, global descent first requires preserving its ambient subspace and then the scalar line there. The equal-factor conjugation must therefore preserve the $k$-line. A rotation through $\pi/3$ or $2\pi/3$ about a cube diagonal has only its own axis as a real invariant line. Neither family has such a descending address on the spindle. Pointwise readings remain available.

## Rational boundaries and the strict acute-angle clock {#ou-factor-half-clock}

For a rational representative $P$ the round midpoint ray is $[P+AP]$. This nonzero rational vector has squared norm $N(P)(2+2c)$, so a rational unit lift exists exactly when this number is a rational square. In particular, for $q\in Q$ the test is whether $4-3x=2+2c$ is a square. The point $Mq$ always belongs to $Q$ in this case.

### Which boundary points occur on the rational unit sphere?

When the Hamming distance is even, an axial unit $t\in\{\pm1,\pm i,\pm j,\pm k\}$ implements the even sign flips giving $t\beta t^{-1}=\alpha$. For odd distance first conjugate by $1+i$, sending $(b_1,b_2,b_3)$ to $(b_1,-b_3,b_2)$ and reversing the product of signs. Then use even flips. The resulting $N(t)$ is one for even parity and two for odd parity.

Thus $V=t\operatorname{span}_{\mathbb R}(1,\beta)$ has rational norm form $N(t)(a^2+3b^2)$. The rational orthogonal basis gives rational coefficients for rational vectors and rational orthogonal projections of rational inputs. For $W$ use $-\beta$ in the same construction, interchanging the scale factors one and two.

Every nonzero $a^2+3b^2$ has even 2-adic valuation. Remove the common power of two from $a,b$ and clear odd denominators to get integers with at least one odd. If just one is odd the form is odd. If both are odd it is $4\bmod 8$. This decides all three boundaries.

- At $x=0$ we need $Q$ to meet $V$, which occurs exactly for even parity. At $x=1$ we need $Q$ to meet $W$, which occurs exactly for odd parity. The norm-one intertwiners above realize both incidences.
- Orthogonality $c=0$ means $x=2/3$, so $N(f)=1/3$. On $Q$ this requires even parity. In that case take coefficients $(a,b)=(0,1/3)$ in each plane to get squared norms $1/3,2/3$.
- All three boundaries occur on the full rational ray space for both parities. Both planes have rational bases. For odd parity, orthogonality is attained with squared norms $2,4$ before normalization, using coefficients $(1,0),(2,0)$.

On the real sphere $x$ runs through $[0,1]$. Both rational carriers meet every open subinterval because $(1-|b|^2+2b)/(1+|b|^2)$ for rational imaginary $b$ is dense in the sphere. Real parameters cover all but $-1$.

### Repeating one address

The guard is always $0<q\cdot Tq<1$. Only legal edges have durations. At $x=0$ both actions fix the state and both instructions are excluded. For $0<x<2/3$ the original $A$ is legal. At $x=2/3$ we have $c=0$, and thereafter $c<0$ down to $-1/2$ at $x=1$, so the original gate is forbidden. Both same-address $M$ steps remain legal throughout $0<x\le1$ because the first preserves $x$ and $1/2\le s<1$.

On the common legal domain use the [raw arc clock](appendix-a-arc-body-transport.md#ou-body-raw-clock-marked-suspension), traversing each signed short arc at constant angular speed in its own time $\tau=-\log(\text{overlap})$. The first leg reaches $h=Mq$ at $-\log s$, exactly halfway through the pair's travel time. The second reaches $p=Aq$ at $-2\log s$. Despite the strictly greater length of the broken path, we have

$$
\begin{aligned}
s^2-c&=x(2+x)/4,\\
\tau_A-\tau_{MM}&=\log(s^2/c)>0.
\end{aligned}
$$

The formal zero difference occurs only at the fixed boundary, where there is no instruction. As $x\downarrow0$, the limit $-\log(1-t)/t\to1$ gives $\tau_{MM}/\tau_A\to2/3$. As $x\uparrow2/3$, the pair time tends to $2\log(3/2)$ and the original duration diverges, giving ratio zero. For a purely geometric comparison, bisecting the actual shorter round arc would give overlap product $(1+c)/2$, greater even than $s^2$ by the length comparison. The total logarithmic time would be shorter still.

### Worked examples

Take $q=1$, $\alpha=i+j+k$ and $\beta=-i+j+k$. Direct multiplication gives

$$
\begin{aligned}
p&=\frac{1+i+j-k}{2},\\
h&=\frac{5+3i+j-k}{6},\\
m&=\frac{3+i+j-k}{\sqrt{12}}.
\end{aligned}
$$

Here $\tau_A=\log2$, $\tau_{MM}=2\log(6/5)$ and $m\notin Q$. Even parity can also give an irrational midpoint. For $\alpha=\beta=i+j+k$ and $q=(3+4i)/5$, we have $c=9/25$ and $2+2c=68/25$.

Both parities also admit legal mixed points passing the square test. In the rational bases above take the following coefficients for $f,n$ respectively.

- For even parity take $(27,4)/45,(24,4)/45$. The squared norms are $777/2025,1248/2025$ and $4-3x=(22/15)^2$.
- For odd parity take $(9,1)/15,(3,4)/15$. The squared norms are $168/225,57/225$ and $4-3x=(9/5)^2$.

Each pair of squared norms sums to one with $0<x<2/3$. Even when the round midpoint is rational, the first step misses it.

## From the generated group to legal words {#ou-factor-half-words}

### The native group and the half-step group

Let $H$ be the 24 Hurwitz units, the eight axial units $Q_8$ and the sixteen units with coordinates $\pm1/2$, and let $G=(H\times H)/\{\pm(1,1)\}$. The original gates generate $G$. Indeed $s_0=(1+i+j+k)/2$ cycles the axes by conjugation and $s_0^3=-1$, giving the three cosets $Q_8s_0^j$, $0\le j\le2$. Taking a ratio of two gates with one factor held fixed gives $u_\alpha\bar u_{\alpha'}$ on the other side alone. Taking $s_0,-i s_0$ gives $i$ and cyclically $j,k$. Taking $s_0,\bar s_0$ gives $s_0^2$, which together with $-1$ generates $s_0$. This works on both sides.

[Native acute-word reachability](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits) gives exactly $Gq$ as the legal endpoints from any signed unit seed under the same strict guard, allowing all four coordinates at intermediate states. These are precisely our hypotheses. Rational preservation extends the conclusion to $Q$, and projection gives it on rays. We prove reachability for the half steps separately.

Write $L=\langle v_\alpha\rangle\subset S^3$ and let $L_0,L_1$ consist of even and odd factor words respectively. Inverses are letters. Even products have rational coordinates, whereas odd products have rational coordinates divided by $\sqrt3$, with some coordinate nonzero. Parity is therefore well defined. The subgroup generated in the covering group is exactly

$$
(L_0\times L_0)\ \cup\ (L_1\times L_1).
$$

The two factor words in any pair word have equal length. Conversely, for matching parities we can pad the shorter word with inverse pairs to equal length and then pair the letters position by position. Squares already give the native gates, so this subgroup contains $H\times H$. Call its action modulo simultaneous central signs $\Gamma$.

### Two independent circles

To apply the [density argument using circles on one side](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate), hold the other side fixed and realize $v_\alpha\bar v_{\alpha'}$. The sign pairs $(+++, +--)$ and $(++-, +-+)$ respectively give

$$
\begin{aligned}
&(2+j+2k)/3,\\
&(2+2j-k)/3.
\end{aligned}
$$

Before division by 12 the product has scalar part $9+\alpha\cdot\alpha'$ and imaginary part $3(\alpha-\alpha')-\alpha\times\alpha'$. The axes are perpendicular. In each complex axis plane the unit and its inverse sum to $4/3$. Finite order $r>0$ would make this number a root of the monic integer polynomial $T_r(X)-2$, since the sums of powers and their inverses satisfy

$$
\begin{aligned}
T_0&=2,\\
T_1&=X,\\
T_{r+1}&=XT_r-T_{r-1}.
\end{aligned}
$$

A rational root must be integral. Thus both angles are irrational multiples of $\pi$. Dividing one turn into arbitrarily many equal intervals puts two distinct powers in some interval. Their difference in angle gives an arbitrarily small positive rotation whose multiples approximate every angle. Hence the closure contains the full circle.

For perpendicular unit imaginary axes $e,b$, in $\mathbb C_e+\mathbb C_e b$ we have

$$
\exp(eu)\exp(bv)\exp(ew)
=e^{e(u+w)}\cos v+e^{e(u-w)}\sin v\,b.
$$

The phases are independent and $0\le v\le\pi/2$ gives any allowed pair of magnitudes, including a zero entry. Thus the two circles generate the unit sphere. The sides act independently, giving closure $\mathrm{Spin}(4)$ in the covering group and $\mathrm{SO}(4)$ in the action. To see surjectivity directly, undo the image of $1$ under a special orthogonal map by left unit multiplication. The remaining map rotates imaginary space. It fixes an axis, and the rotation on the perpendicular plane is conjugation by the formula above.

### Realizing the whole operator legally

From every signed seed the legal endpoints, including the empty word, are exactly $\Gamma q$. Every nonfixed $M$ step is legal, so for the endpoint assertion we can omit steps fixing the current point in any group word. The reverse inclusion is immediate. Omissions can change the operator itself.

To retain the operator, realize a pure left ratio by the word acting from right to left

$$
M_{\alpha,\beta}M_{\alpha',\beta}^{-1}.
$$

The endpoint $q'$ is independent of $\beta$. A fixed first step requires $\alpha'q=q\beta$, excluding at most one $\beta$. A fixed second step is equivalent to its inverse fixing the endpoint, requiring $\alpha q'=q'\beta$ and excluding at most one more. Among the eight choices some remain. For a pure right ratio use a shared left factor, again excluding at most one choice at each end. Inverse factors are letters, so grouping each even word in pairs expresses it as a product of ratios. This realizes every even pair legally from the given seed. For an odd pair first apply any moving letter, then realize the even pair obtained by multiplying the target on the right by the inverse of that first letter. A moving letter exists because for a fixed side at most one partner fixes the state. We have chosen a word while keeping all transition addresses.

The group is countable with transitive closure, so every signed orbit is countably infinite and dense in the real sphere. The projected orbits $\Gamma[P]$ are dense in real projective space. Antipodes communicate since $(-1,1)\in H\times H$. Transitivity on rational points fails. Starting at $1$ keeps all coordinates in $\mathbb Z[1/6]$, missing even the ray of $(3+4i)/5$ since its unit representatives differ only by sign.

### Infinite words take infinite time

Apply the [finite family of isometries argument](appendix-a-arc-body-transport.md#ou-body-acute-dense-extension). Finite total time would imply step chords $\sqrt{2(1-e^{-\tau})}\to0$. Take a cluster point by compactness of the sphere. In some neighborhood every letter moving that point has displacement bounded below by a common positive number, by finiteness. After a sufficiently late entry into a small ball there, only letters fixing the cluster point can occur. They preserve its distance, keeping the path in the ball at constant distance. Clustering forces that distance to be zero. The next step violates the guard. If all letters fix the cluster point, distance is constant from the start. This proves nonexplosion for both families. Inverse letters give the backward conclusion for two-sided words, and consistent lifts give the result on rays.

## Stationarity for a given overlap weight {#ou-factor-half-degree}

### Which two-step transition?

Fix a pointwise finite, strictly positive Borel function $w:(0,1)\to(0,\infty)$ and finite $z\ge0$. In each alphabet separately write $T_a$ for the action at address $a$ and $u_a(q)=q\cdot T_aq$ on consistent unit lifts. Put

$$
\begin{aligned}
b_z(q,a)&=
\begin{cases}
w(u_a(q))u_a(q)^z & 0<u_a(q)<1,\\
0 & \text{otherwise},
\end{cases}\\
D_z(q)&=\sum_a b_z(q,a),\\
K_z(q,a)&=b_z(q,a)/D_z(q).
\end{aligned}
$$

We never evaluate $w$ outside the guard. Every row has a legal original gate. Indeed the scalar part of $Aq\bar q$ gives $c=(1+\alpha\cdot\operatorname{Ad}_q\beta)/4$, where $\operatorname{Ad}_q b=qb\bar q$. Fix $\alpha$ and choose $\beta$ to match the signs of $\operatorname{Ad}_{\bar q}\alpha$, choosing either sign for a zero. The dot product is positive and at most three by Cauchy-Schwarz. Equality at three makes the vectors coincide, and flipping one sign of $\beta$ then gives dot product one. Thus $0<c<1$ is always attainable, and the corresponding half step is also legal. Finiteness of the alphabet now gives measurable rows with $0<D_z(q)<\infty$.

On a countable carrier or a single orbit write

$$
\begin{aligned}
C_z(q,r)&=\sum_{a:T_aq=r}b_z(q,a),\\
P_z(q,r)&=C_z(q,r)/D_z(q).
\end{aligned}
$$

On the real sphere each row is the sum of point masses at the successors weighted by $K_z(q,a)$. Isometry and inverse-address pairing preserve the guard, overlap, duration and multiplicity. Thus $C_z$ is symmetric, including on rays.

Draw an address from the original kernel and prescribe two half steps at that address. The signed endpoint remains $p=Aq$. On every legal original edge, compare the signed states halfway through each path's own duration. The original arc reaches $m$ and the two-step path reaches $h=Mq\ne m$. The pair takes strictly less time in total, even when both states register at the future tip.

With two independent random draws, each from the current $M$ row, the inverse of a legal first step has positive probability on the second draw. Hence $P_{M,z}^2$ has positive diagonal everywhere. The diagonal of $P_{A,z}$ vanishes everywhere, and even a return up to sign fails its guard. [Blocking for link reflection positivity](appendix-h-native-reflection-and-elapsed-time.md#ou-native-pell-link-reflection-detail) uses $P_{A,z}^2$ and retains two original draws.

### The original per-point preparation

Conjugation by $G$ permutes the original addresses since Hurwitz conjugations on imaginary coordinates are generated by even sign flips and cycles. Both the overlap histogram and $D_z$ are constant along each finite $G$-orbit. Symmetry therefore makes uniform mass on each orbit stationary. The [original rational-sphere preparation](appendix-h-native-reflection-and-elapsed-time.md#ou-native-pell-link-reflection-detail) assigns mass to each point by

$$
\begin{aligned}
\mu(q)&=h(Gq)^{-6}/Z,\\
Z&=\sum_{q\in Q}h(Gq)^{-6}.
\end{aligned}
$$

Here $h(Gq)$ is the least positive common coordinate denominator attained anywhere on the orbit. There are at most $(2h+1)^4$ orbits of height $h$, since we can choose a distinct numerator vector for each. Each has at most $24^2/2=288$ points. Comparison with $\sum h^{-2}$ proves $0<Z<\infty$. Thus $\mu$ is stationary for all original tilted kernels without any height factor in $b_z$.

Neither countable carrier admits a probability invariant under all of $\Gamma$. Its point masses would be constant on each infinite orbit. Stationarity for one kernel requires a balance of incoming and outgoing probability at each point.

### Total degree and two meanings of support

Now use $M$. Each legal finite word has positive probability from its given seed, a finite product of positive numbers. Thus [legal reachability](#ou-factor-half-words) identifies all closed irreducible classes $C$. Closed here means no transition leads outside the class. Put

$$
\begin{aligned}
&S_C(z)=\sum_{q\in C}D_z(q),\\
&2^{-z}D_0(q)\le D_z(q)\le D_0(q).
\end{aligned}
$$

The bounds follow from $1/2\le s<1$. Finiteness of total degree is therefore independent of finite $z\ge0$. A class carries a stationary probability exactly when $S_C(0)<\infty$. In that case its unique stationary probability is

$$
\pi_{C,z}(q)=D_z(q)/S_C(z)\quad(q\in C),
$$

extended by zero off the class. All stationary probabilities are precisely the probability mixtures of these laws.

We use the [weighted counting and strict concavity argument](appendix-a-arc-body-transport.md#ou-body-rational-epoch-obstruction), including uniqueness at finite total degree. Symmetric conductances make $m_z(q)=D_z(q)$ an invariant measure with positive finite atoms. For any stationary probability $\pi$ on the class let

$$
\begin{aligned}
f(q)&=\pi(q)/m_z(q),\\
R(y,x)&=m_z(x)P_z(x,y)/m_z(y).
\end{aligned}
$$

Invariance makes $R$ stochastic. Row normalization of $P_z$ gives $m_zR=m_z$, and stationarity gives $Rf=f$. The strictly concave function $\phi(t)=t/(1+t)$ satisfies $0\le\phi(t)\le t$ for $t\ge0$, so the $m_z$ integral of $\phi(f)$ is at most one. Jensen gives $R\phi(f)\le\phi(f)$. Tonelli and invariance make the integrals equal and finite. Every atom is positive, so equality holds pointwise. Strict concavity makes $f$ equal at the two ends of each positive edge. Irreducibility makes it constant. Normalization proves the criterion and uniqueness without assuming reversibility of $\pi$. Conversely finite total degree normalizes directly to a reversible law. Since the classes are countable in number with no edges between them, restricting and normalizing on each class of positive mass gives the stated mixture classification.

A single eligible class suffices for existence. A law gives **positive mass to every state of the countable carrier** exactly when all classes are eligible and each receives positive mass. For **full support in the inherited topology**, the stationary law on one eligible class already suffices. Every nonempty relatively open set meets that dense class, and each point of the class has positive mass.

At $w=1$ every point has $D_z\ge2^{-z}$, so every infinite class has infinite total degree. A uniform positive lower bound on the legal half-step weights has the same consequence. On the signed rational unit sphere $Q$, **lower semicontinuity of the strictly positive weight at even one legal overlap rules out a stationary epoch probability on every class** for every finite $z\ge0$. Every class contributes infinitely many edges near that overlap.

**Which overlaps does a class attain?** Fix $C=\Gamma q_0\subset Q$. Use all 64 ordered addresses and write $s_a(q)=q\cdot M_aq$. Let $I_C$ consist of the values attained for $q\in C$ with $0<s_a(q)<1$, and put $I=\bigcup_C I_C$. Give all overlap sets the topology inherited from the real line. The kernel on $Q$ reads only the values on $I$. Since $I$ is countable, any pointwise finite, strictly positive weight there extends to a Borel weight by setting it equal to one elsewhere in $(0,1)$.

By the [plane decomposition](#ou-factor-half-midpoints), for any fixed address the squared length $x$ of the rotating component varies continuously over $[0,1]$ on the real sphere, so $s=1-x/2$ ranges over $J=[1/2,1]$. The [guard](#ou-factor-half-clock) for the original gate requires $0<c=3s-2<1$. The half step excludes only the fixed case $s=1$. It admits $s=2/3$ where the original endpoints are orthogonal, and smaller overlaps down to $s=1/2$, attained at $q=1$ with $\alpha=-\beta$.

Every nonempty open interval inside $(1/2,1)$ has a nonempty open preimage on the real sphere, which meets $C$ by [density](#ou-factor-half-words). Thus $\overline{I_C}=J$. Every punctured neighborhood of every $t\in J$ contains infinitely many pairwise disjoint such intervals and hence infinitely many distinct overlaps from $I_C$. We approach the endpoints from inside the interval without requiring every class to attain $1/2$.

For $s\in I_C$ let $N_C(s)$ count the pairs $(q,a)$ with $q\in C$ and $s_a(q)=s$. We retain the sign of the source and count addresses separately even when successors coincide. Regrouping nonnegative terms gives

$$
S_C(z)=\sum_{s\in I_C}N_C(s)w(s)s^z.
$$

Thus $C$ is eligible exactly when every $t\in J$ has a relatively open neighborhood in which these terms have finite sum. Necessity is immediate. Conversely, compactness gives a finite subcover, and adding the corresponding sums bounds the total from above. This includes checking the mass near $1$ without ever evaluating $w(1)$.

For an eligible class take $z=0$. Each $N_C(s)$ is finite, and for every $\varepsilon>0$ at most $S_C(0)/\varepsilon$ legal pairs $(q,a)$ satisfy $w(s_a(q))\ge\varepsilon$. More precisely, we can set aside finitely many overlaps so that all remaining terms sum to less than $\varepsilon$. At any $t\in J$ shrink a punctured neighborhood to avoid that finite set. We obtain

$$
\begin{aligned}
&\lim_{\delta\downarrow0}
\sum_{\substack{s\in I_C\\0<|s-t|<\delta}}N_C(s)w(s)=0,\\
&\lim_{\substack{s\to t\\s\in I_C,\ s\ne t}}w(s)=0,
\end{aligned}
$$

since each attained value counts at least once. In particular, every $t\in I_C$ is a strict local maximum of $w$ on $I_C$.

For any $I_C\subseteq B\subseteq(0,1)$, nonnegativity and approach through $I_C$ give a punctured lower limit of zero along $B$ at every $t\in J$. At any $t\in B\cap J$, lower semicontinuity relative to $B$ would force all nearby weights on $B$ to exceed $w(t)/2$. For $B=I_C$ this rules out that class. For $B=I$ or $(0,1)$ the same point rules out every class, in particular for continuous weights.

Likewise, if $S_C(z)<\infty$, only finitely many rows reach any given positive threshold in degree. As $q\in C$ approaches any point of the real sphere through points different from it, $D_z(q)$ and each $b_z(q,a)\le D_z(q)$ tend to zero. In the relative topology of $C$ the strictly positive degree is everywhere discontinuous. The edge weight at a fixed address is continuous precisely where the guard forbids that address.

The address probabilities $K_z$ divide by the same vanishing row sum, and the successor law places those probabilities at the respective points $M_aq$. These limits of absolute weights alone decide neither continuity of the address probabilities nor weak continuity of the successor law. They say nothing about the smoothness of physical geometry. A nonatomic preparation on the real sphere gives every countable orbit mass zero and need not normalize on any such orbit.

The [65- and 66-address obstruction](appendix-a-arc-body-transport.md#ou-body-rational-epoch-obstruction) uses an irrational rotation letter to find infinitely many states with the same positive edge weight. Each $M$ has order six. Density alone cannot decide total degree for a general Borel weight, so we compute it from denominators.

## Recovering the height law at one prescribed tilt {#ou-factor-half-height}

For given $w,z$, the law $\mu$ on $Q$ is stationary for the half-step kernel exactly when $h(Gq)^6D_z(q)$ is constant separately on each $\Gamma$-orbit. Necessity follows from positivity of $\mu$ at every point and uniqueness within a class. Conversely, on each class $D_z$ is then a finite positive multiple of $\mu$, so the class has finite total degree. To meet the criterion using overlaps, first ask which prime factors of the height can change under a half step.

### Removing two from the denominator

Write $q=P/d$ with least positive denominator $d$. Then $N(P)=d^2$, and the integer quaternion $P$ is primitive since a common prime divisor of the numerator coordinates would divide $d$. Matrices in $G$ and their inverses are dyadic. At any odd prime the denominator exponent cannot increase in either direction, so it is unchanged.

For even $d$, squares modulo four and primitivity force all four numerator coordinates to be odd. Their squares sum to four modulo eight, so $d$ has exactly one factor of two. Choose $B$ with all coordinates $\pm1$ and $B\equiv\bar P\pmod4$. Then $BP\equiv d^2\equiv0\pmod4$. Left multiplication by the Hurwitz unit $B/2$ gives $BP/(2d)$, removing this factor of two after cancellation. Thus

$$
\begin{aligned}
h(Gq)&=d_0\,3^n,\\
n&=\nu_3(d),\\
d_0&=d/(2^{\nu_2(d)}3^n).
\end{aligned}
$$

Here $\nu_p$ is the prime exponent, extended to nonzero rationals by subtracting denominator exponents from numerator exponents. The part $d_0$ is constant on $\Gamma q$ since the matrices in both directions have entries in $\mathbb Z[1/6]$.

### Reading the 3-adic level from overlaps

Take a primitive integer representative $P$ of any rational ray. Write $N=N(P)$, $j=\nu_3(N)$ and $g=P\beta\bar P$, an imaginary vector. The scalar part of $Mq\bar q$ and multiplicativity of the norm give

$$
\begin{aligned}
s&=\frac{9N+\alpha\cdot g}{12N},\\
|g|^2&=3N^2,\\
e(s)&=\max(0,-\nu_3(s)).
\end{aligned}
$$

Initially include $s=1$ among the 64 slots. Reversing the left triple replaces $s$ by $3/2-s$. This pairs the fixed slots bijectively with the $s=1/2$ slots, both in the $e=0$ stratum.

**Level zero.** When $j=0$, the quaternion $P$ is invertible modulo three. Hence $g$ is nonzero modulo three with vanishing squared norm there. All three coordinates must be nonzero since every nonzero square is one. For each $\beta$ just two choices of $\alpha$ agree with $g$ up to sign modulo three and give a dot product divisible by three, hence $e=0$. The other six give a unit modulo three and $e=1$. This accounts for 16 and 48 slots respectively.

**Positive levels.** For $j\ge1$, primitivity and the norm congruence give exactly three coordinates of $P$ nonzero modulo three. Use left multiplication by an axial unit to put the zero residue in the scalar position. This conjugates $g$ by that unit, permuting the left triples in the dot product and preserving the histogram. Write $P=\delta+3B$ for an imaginary sign triple $\delta$ and integer quaternion $B$.

If $\beta\ne\pm\delta$, then

$$
g\equiv 2(\delta\cdot\beta)\delta-3\beta\pmod3
$$

is a nonzero multiple of $\delta$ modulo three. For $\beta=\delta$ the leading term of the expansion is $3\delta$. The two cross terms sum to $9(B-\bar B)$ using $\delta^2=-3$. Thus $g\equiv\pm3\delta\pmod9$ for $\beta=\pm\delta$. Call a side aligned if its triple is $\pm\delta$. With $k=\mathbf1_{\{\beta=\pm\delta\}}$ we have

$$
\begin{aligned}
Y&=g/3^k\in\mathbb Z^3,\\
Y&\equiv t\delta\pmod3,\\
t&=\pm1,\\
\nu_3(|Y|^2)&=1+2j-2k.
\end{aligned}
$$

For an unaligned left side $\alpha\cdot Y$ is a unit modulo three. For an aligned left side the dot product is divisible by three and has valuation exactly one when $9\mid |Y|^2$. Indeed, writing $Y=t\delta+3X$ gives

$$
\begin{aligned}
0&\equiv3+6t\,\delta\cdot X\pmod9,\\
\delta\cdot X&\equiv t\pmod3.
\end{aligned}
$$

Consequently $\delta\cdot Y=3(t+\delta\cdot X)$ is not divisible by nine.

For $j\ge2$ this norm condition always holds, so the valuation of $\alpha\cdot g$ equals the number of aligned sides. It is below $\nu_3(9N)=j+2$, while the denominator has valuation $j+1$. Each side has two aligned and six unaligned choices. This gives the following counts.

| Aligned sides | Slots | $e(s)$ |
| --- | --- | --- |
| 0 | $6^2=36$ | $j+1$ |
| 1 | $2\cdot6\cdot2=24$ | $j$ |
| 2 | $2^2=4$ | $j-1$ |

Here $e(s)\ge1$, so all slots are legal. For $j=1$ the table still holds before excluding fixed slots. When $k=0$ the norm argument still applies. When $k=1$ with the left side unaligned, $\alpha\cdot g$ has valuation one. With both sides aligned the dot product is at least divisible by nine, enough for $e=0$ even with further cancellation. Fixed slots again pair with $1/2$. This odd level occurs on the full ray space and cannot occur on $Q$.

### Compensating for fixed slots

For rational $1/2\le s<1$ take

$$
F(s)=
\begin{cases}
27^{-e(s)} & e(s)\ge1,\\
74/9 & e(s)=0,\ s\ne1/2,\\
148/9 & s=1/2.
\end{cases}
$$

Set $F=1$ elsewhere in $(0,1)$. Changing a constant on a countable set gives a pointwise finite, strictly positive Borel weight here. Write $D_F$ for its legal row sum at zero tilt. At level zero the doubled weight at $1/2$ exactly compensates for the excluded partner in the count. The forbidden edge itself still has zero weight. Thus

$$
\begin{aligned}
j=0:\quad D_F&=48/27+16(74/9)=400/3,\\
j\ge2:\quad D_F&=(36/27+24+4\cdot27)27^{-j}\\
&=(400/3)27^{-j}.
\end{aligned}
$$

On $Q$ we have $j=2n$, so on each class $C$ we obtain

$$
\begin{aligned}
D_F(q)&=(400/3)3^{-6n},\\
\mu(q)&=c_C D_F(q),\\
c_C&=\frac{d_0^{-6}}{(400/3)Z}.
\end{aligned}
$$

For each prescribed finite $z_*\ge0$, the single fixed weight $w(s)=F(s)s^{-z_*}$ now recovers $\mu$ at $z=z_*$. The class constant $c_C$ enters only the preparation. Keeping this weight while changing the finite tilt leaves every class eligible, though its normalized degree law need not persist.

**Does normalization restore continuity?** Take $w=F$. Fix any communicating class $C=\Gamma q_0\subset Q$ on the signed rational unit sphere and give the whole class the Euclidean subspace topology. For each fixed finite $z\ge0$, **the address probability vector is discontinuous at every level-zero point $q\in C$. Even after we combine the masses of coincident successors, the successor law fails to be weakly continuous there.** Let $B=\{a:M_aq=q\}$ be the set of half-step addresses fixing $q$ and put $m=|B|$. If $m>0$, every legal step from $q$ leaves a small ball about $q$. From all sufficiently close points of the same class other than $q$, the probability of staying in that ball has a uniform positive lower bound.

Among all 64 ordered addresses the guard excludes exactly $s=1$, without evaluating $F(1)$. Both $1/2$ and $2/3$ remain legal. For each $\alpha$ the fixed-point condition $\alpha q=q\beta$ gives at most one $\beta$, and the inverse address $(-\alpha,-\beta)$ also fixes $q$. Thus $m$ is even and at most eight, with eight at $q=1$. Every row has moving addresses and $0<2^{-z}D_F\le D_z\le D_F<\infty$.

The exponent-six height law $\mu=c_C D_F$ with $c_C>0$ gives $\sum_{r\in C}D_F(r)=\mu(C)/c_C<\infty$. Each point at level zero contributes $400/3$, so only finitely many belong to this class. On $Q$ the level $j=2\nu_3(d)$ is even, and the table gives 64 legal slots at $j\ge2$. Thus every point fixed by an address has level zero. Fix any level-zero point $q$ and take a ball small enough to exclude the other such points in this class. Every punctured ball about $q$, however small, is nonempty and open in $S^3$, so it meets $C$ by [density of the signed orbit](#ou-factor-half-words).

For any $r\in C$ in this punctured neighborhood we have $j=j(r)\ge2$, with $36,24,4$ slots at $e=j+1,j,j-1$ respectively. The smallest value of $F$ in this row is $27^{-j-1}$. Bounding the denominator above by $D_F(r)$ and cancelling the common factor $27^{-j}$ gives, for every address,

$$
K_z(r,a)\ge\frac{27^{-j-1}s_a(r)^z}{(400/3)27^{-j}}
=\frac{s_a(r)^z}{3600}.
$$

Equality holds exactly when $z=0$ and $e(s_a(r))=j+1$, since $D_z(r)<D_F(r)$ for positive tilt. **First suppose $m>0$.** For each $a\in B$ and each fixed finite $z\ge0$, we have $s_a(r)\to1$ as $r\to q$ through $C\setminus\{q\}$. Hence $K_z(r,a)$ has lower limit at least $1/3600$, whereas $K_z(q,a)=0$. The coordinate projections are continuous in the usual topology of the probability simplex inherited from $\mathbb R^{64}$, so the vector is discontinuous at $q$.

Write the successor law as a probability $P_z(r,\cdot)=\sum_a K_z(r,a)\delta_{M_ar}$ on the real sphere $S^3$. Weak continuity requires the expectation of each continuous real function $f$ to vary continuously with the source. Continuity of the address probabilities would suffice by the finite sum $\sum_a K_z(r,a)f(M_ar)$ and continuity of each $M_a$. Coincident successors can hide differences between addresses, so we test the law directly. Set

$$
\begin{aligned}
\eta&=\tfrac14\min_{b\notin B}\|M_bq-q\|>0,\\
f_q(y)&=\max(0,\min(1,2-\|y-q\|/\eta)).
\end{aligned}
$$

The minimum runs over a nonempty finite set of positive distances, and $f_q$ is continuous. Each $M_a$ is an isometry, so $\|M_ar-M_aq\|=\|r-q\|$. For $\|r-q\|<\eta$ the successors from $B$ lie at distance $\|r-q\|$ from $q$ and the others at distance at least $4\eta-\|r-q\|>3\eta$. Thus $f_q$ takes the values one and zero on the respective groups. Its expectation is exactly $K_z(r,B)=\sum_{a\in B}K_z(r,a)$, counting every address even at collisions within a group.

Restrict the punctured neighborhood above to this ball. By the triangle inequality the distance from a successor to its source $r$ is below $2\eta$ on $B$ and above $2\eta$ off $B$. Since $s_a(r)=1-\|M_ar-r\|^2/2$, every overlap in $B$ exceeds every overlap outside it.

Both groups have positive mass at zero tilt. The smallest multiplier $s_a(r)^z$ inside is at least the largest outside, so the ratio of the mass inside to the mass outside cannot decrease and increases strictly for $z>0$. Normalization preserves this ratio $t$, and the probability of $B$ is strictly increasing in it, equal to $t/(1+t)$. Thus a single test $f_q$ rules out weak continuity. Throughout one punctured neighborhood, simultaneously for all finite $z\ge0$,

$$
\begin{aligned}
\int f_q(y)\,P_z(q,dy)&=K_z(q,B)=0,\\
\int f_q(y)\,P_z(r,dy)&=K_z(r,B)\\
&\ge K_0(r,B)\ge m/3600>0.
\end{aligned}
$$

**When $m=0$ the guard admits every address. How can we detect a difference?** Such level-zero points exist. Taking $b=i/2$ in the [rational parametrization of the sphere](#ou-factor-half-clock) gives $q=(3+4i)/5$ with least positive denominator five, so $j(q)=0$. For every sign triple $\beta$, direct multiplication gives $(-7\beta_2-24\beta_3)/25$ as the second imaginary coordinate of $q\beta\bar q$. Its magnitude is $17/25$ or $31/25$, ruling out $\alpha=q\beta\bar q$.

Take any level-zero point $q$ fixed by no address. Reversing the left triple shows that $1/2$ is absent too. Let $E$ consist of the 16 addresses with $e(s_a(q))=0$ and keep this set fixed. At zero tilt their total probability is $p=K_0(q,E)=16(74/9)/(400/3)=74/75$. For $r\in C$ in the punctured neighborhood above, cancelling $27^{-j(r)}$ leaves $36,24,4$ copies of $1/27,1,27$ respectively. Any 16 slots have total weight at most $4\cdot27+12$, with equality exactly for all four largest terms and twelve middle terms. Thus the same set of addresses satisfies $K_0(r,E)\le(4\cdot27+12)/(400/3)=9/10$.

To detect this gap from the successor, fix a finite $z\ge0$. At each distinct overlap $t=s_a(q)$ prescribe $\psi(t)=(p-\mathbf1_E(a))/t^z$. Coincident successors have equal overlaps, and addresses with equal overlaps either all belong to $E$ or all lie outside it. Thus the value is unambiguous. Order these positive nodes, interpolate linearly between consecutive nodes and extend by constants to both ends of $[-1,1]$. Then $f_{q,z}(y)=\psi(q\cdot y)$ is a continuous real function on $S^3$.

Write $U(r)=\int f_{q,z}(y)\,P_z(r,dy)$ for its expectation. Since $K_z(r,a)=K_0(r,a)s_a(r)^z D_F(r)/D_z(r)$, the product $U(r)D_z(r)/D_F(r)$ is the average of $s_a(r)^z f_{q,z}(M_ar)$ with weights $K_0(r,a)$, counting every address even at collisions. At $q$ the terms being averaged are exactly $p-\mathbf1_E(a)$, so $U(q)=0$.

As $r\to q$ through $C\setminus\{q\}$, continuity of $s_a,M_a$ and $f_{q,z}$ gives $s_a(r)^z f_{q,z}(M_ar)\to p-\mathbf1_E(a)$. With only finitely many addresses, the maximum absolute error also tends to zero. The neighborhood controlling the error may depend on $q,z$. The absolute error in the average is at most this maximum, so $U(r)D_z(r)/D_F(r)=p-K_0(r,E)+o(1)$. The right side has lower limit at least $74/75-9/10=13/150>0$. Since $2^{-z}\le D_z(r)/D_F(r)\le1$, the lower limit of $U(r)$ itself is at least $13/150$. This rules out weak continuity and hence, by the finite sum argument above, continuity of the address vector.

In both cases the bounds on relative weights use the level formula for $F$. For general Borel weights, decay of the absolute terms alone gives no such bounds. The maps $M_a$ and $s_a$ remain smooth on the real sphere. With the compensating weight $F(s)s^{-z_*}$ at the prescribed $z=z_*$, legal terms reduce to $F(s)$ and forbidden terms remain zero. This recovers $\mu$ while retaining both discontinuities of the zero-tilt law.

**Does the weight still tend to zero across classes?** Since $F$ makes every class eligible, its punctured limits along each $I_C$ vanish. Yet on the set $I$ of all attained overlaps, every $t\in J$ satisfies

$$
\begin{aligned}
\liminf_{\substack{s\to t\\s\in I,\ s\ne t}}F(s)&=0,\\
\limsup_{\substack{s\to t\\s\in I,\ s\ne t}}F(s)&=74/9.
\end{aligned}
$$

Any one class gives the lower limit. For the upper limit we can avoid the single point $1/2$, leaving $F\le74/9$. To see equality, take $\alpha=\beta=i+j+k$ and put $b=u(i-j)$ in the [rational parametrization of the sphere](#ou-factor-half-clock). Since $i-j$ is perpendicular to the rotation axis, we get

$$
\begin{aligned}
q&=\frac{1-2u^2+2u(i-j)}{1+2u^2},\\
s&=1-\frac{4u^2}{(1+2u^2)^2}.
\end{aligned}
$$

As the real parameter $u$ runs from $0$ to $1/\sqrt2$, the overlap varies continuously from $1$ to $1/2$. In the open parameter interval $s<1$ and $2s-1=(1-2u^2)^2/(1+2u^2)^2>0$. Restrict to $u=3m/2^k$ in that interval for positive integers $m,k$. These parameters give states in $Q$. The mesh $3/2^k$ tends to zero, so by continuity their legal overlaps are still dense in $J$. Substitution gives a fraction for $s$ with denominator $(2^{2k}+18m^2)^2$, prime to three. Hence $e(s)=0$ and the weight is exactly $74/9$. The compensating factor $s^{-z_*}$ is continuous and positive on $J$, so the lower limit remains zero and the upper limit becomes $(74/9)t^{-z_*}$.

We can also see why the [total-degree criterion](#ou-factor-half-degree) needs summability. Positivity of $F$ and eligibility of every class show that each $N_C(s)$ is finite. Fix one class, enumerate $I_C$ without repetition as $s_1,s_2,\ldots$ and set $w(s_j)=1/j$, with value one elsewhere. For this Borel weight only finitely many indices reach any given positive threshold, hence only finitely many addressed edges in that class do. All punctured limits along $I_C$ vanish, yet $S_C(0)\ge\sum_{j\ge1}1/j=\infty$.

### Summability on all rational rays

The same $F$ gives finite total degree on every rational ray orbit. Applying $M$ to primitive $P$ gives a vector integral locally at each prime other than two and three. At least one coordinate remains a unit there, since applying the locally integral inverse would otherwise contradict primitivity. Restoring a primitive representative can therefore change $N$ only by factors supported on two and three. Also $\nu_2(N)\le2$. One or three odd coordinates give odd $N$, two give $N\equiv2\pmod4$ and four give $N\equiv4\pmod8$.

Thus in a fixed class $N\le B_C3^j$ for finite $B_C$. Bounding the four integer coordinates in absolute value by $\sqrt{B_C3^j}$ gives at most $O_C(3^{2j})$ representatives per level. The first two levels are finite. Above them the row mass is $(400/3)3^{-3j}$, so $\sum 3^{-j}$ controls the total. This gives summability on every class at every finite tilt, also for the weight compensating for $z_*$ since $s^{-z_*}\le2^{z_*}$. The original $\mu$ lives on $Q$ and its projection sees only norm-square class one.

## One zero for the entire path {#ou-factor-half-product}

### Signs and analytic multiplicities

The arithmetic input from classical RH [@thm-ou-ch03-imported-rh] is that each nontrivial zero has the form $1/2+i\gamma_\ell$. Give each occurrence at a height its own index up to analytic multiplicity, retaining both signs separately. The real coefficients of the Dirichlet series give $\zeta(\bar s)=\overline{\zeta(s)}$ by analytic continuation. The local expansions at conjugate points have conjugate coefficients, so the orders of vanishing agree.

We also need to rule out $\gamma_\ell=0$. Separating the even terms for $\operatorname{Re}s>1$ gives

$$
(1-2^{1-s})\zeta(s)
=\sum_{j\ge1}\big((2j-1)^{-s}-(2j)^{-s}\big).
$$

Each pair equals $\int_{2j-1}^{2j}s x^{-s-1}\,dx$. On any compact subset of $\operatorname{Re}s>0$, take $\operatorname{Re}s\ge\sigma>0$ and $|s|\le B$. The modulus of the pair is at most $B(2j-1)^{-1-\sigma}$. The series thus converges locally uniformly, and the identity extends throughout this half-plane away from $s=1$. At $s=1/2$ every pair is positive and the factor $1-\sqrt2$ is nonzero, so $\zeta(1/2)\ne0$.

Use the [Poisson preparation of C.7](ch03-s04-poisson-preparations-and-clock-readouts.md). For the original real center $u_0$ and width $a>0$, the mass of occurrence $\ell$ is given by

$$
\begin{aligned}
b_\ell&=\frac{a}{a^2+(u_0-\gamma_\ell)^2},\\
p_\ell&=\frac{b_\ell}{\sum_j b_j}.
\end{aligned}
$$

If the original preparation mixes centers, mix the separately normalized laws. We use the [positive absolute heights of the full mark](appendix-a-arc-body-transport.md#ou-body-real-epoch-preparation), $0<|\gamma_\ell|<\infty$. Unbounded support and normalization follow separately from the [right-closed counting argument in (9) and (10)](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-premises). The classical input is Brent, Platt and Trudgian, *Accurate estimation of sums over zeros of the Riemann zeta-function* (2021, [10.1090/mcom/3652](https://doi.org/10.1090/mcom/3652), [arXiv:2009.13791v1](https://arxiv.org/pdf/2009.13791v1), Section 2, equations (4) to (6)). The count of positive heights through $T$, including multiplicity, satisfies

$$
N_+(T)=\frac{T}{2\pi}\left(\log\frac{T}{2\pi}-1\right)
       +\frac78+O(\log T)\qquad(T\to\infty).
$$

The cited count assigns half weight at its endpoint. Its values at $T-1$ and $T+1$ bracket $N_+(T)$, including the full multiplicity of any zero at $T$. The derivative of the main term is $\log(T/(2\pi))/(2\pi)$, so moving the endpoint by one changes that term by $O(\log T)$. This gives the displayed estimate. The count is finite on bounded intervals and tends to infinity with $T$. Together the two signs give a countable set of occurrences with unbounded absolute heights.

For integers $n\ge0$ with $2^n>2|u_0|$, conjugate pairing bounds the number of slots in $2^n\le|\gamma_\ell|<2^{n+1}$ by $2N_+(2^{n+1})=O((n+1)2^n)$. Each satisfies $|u_0-\gamma_\ell|>2^{n-1}$, so $b_\ell\le4a\,2^{-2n}$. The finite initial part and $\sum_{n\ge0}(n+1)2^{-n}<\infty$ give a finite positive denominator.

Each $b_\ell$ is continuous in the preparation parameters. The denominator is a countable sum of nonnegative measurable functions, so each $p_\ell$ is measurable. For a probability mixture prescribed by the preparation, normalize within each component before integrating. Tonelli takes the sum over slots inside the integral, preserving total mass one. Each slot has strictly positive mass in every component and hence in the mixture.

Fix finite gain $\kappa>0$ and put $z_\ell=\kappa|\gamma_\ell|$. Under the [persistent coupling](appendix-h-native-reflection-and-elapsed-time.md#ou-same-tilt-zero-reflection-detail) sample $\ell$ once and keep it at every step, using $K_{z_\ell}$ with the same $w$ throughout. The conditional kernel sees only absolute height, so the [native posterior](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail) can aggregate probabilities at the same absolute height. Here the mark $\ell$ retains the sign and the occurrence index.

### All conditional laws

In the stationarity equation the slice at $\ell$ receives mass only from itself, and $p_\ell>0$. Thus joint stationarity is equivalent to stationarity of every conditional state law. Write $\mathcal C_*=\{C:S_C(0)<\infty\}$. On either countable carrier the complete list for the half-step kernel is

$$
\begin{aligned}
\Pi(q,\ell)&=p_\ell\sum_{C\in\mathcal C_*}a_{\ell C}\pi_{C,z_\ell}(q),\\
a_{\ell C}&\ge0,\\
\sum_{C\in\mathcal C_*}a_{\ell C}&=1.
\end{aligned}
$$

Existence is exactly nonemptiness of this common set of classes. The weights $F$ and constant one give opposite answers. This classification needs only positive occurrence probabilities summing to one and individually finite tilts, with no height moment.

### Why a fixed degree ratio fails

The original gates preserve $\mu$ at every tilt and hence preserve $\mu\otimes p$. For the half steps on either countable carrier, **no state law independent of the full mark gives a stationary product**, for any one common admissible weight $w$.

Suppose such a product existed. Fix a class $C$ with positive state mass and a point $q$ in it. The normalized restriction to that class would have to equal $\pi_{C,z_\ell}$ for every $\ell$, with positive mass at every point in the class. Each ratio of two point masses in the class would therefore be independent of $\ell$.

The largest legal overlap $s_*(q)$ in the row at $q$ is strictly below one by finiteness of the alphabet. Fix an address. Near its fixed circle the points with $s=1-x/2$ in $(s_*(q),1)$ form a nonempty open set, also on rays. By density choose a fixed $r\in C$ in this set and call that overlap $s'$. Retaining this one term in the numerator gives

$$
\frac{D_z(r)}{D_z(q)}\ge
\frac{w(s')}{D_0(q)}\left(\frac{s'}{s_*(q)}\right)^z .
$$

The prefactor is fixed, finite and positive. Along supported $z_\ell\to\infty$ the right side diverges, contradicting a fixed finite mass ratio. This uses no uniform bounds on $w$ across different overlaps and no infinite-tilt kernel.

On $Q$ we can see the difference directly. At $1$, Hamming distances $0,1,2,3$ give overlaps $1,5/6,2/3,1/2$ with multiplicities $8,24,24,8$ before exclusion. Take $h=(5+3i+j-k)/6$ and $\beta=-i+j+k$ from the [worked example](#ou-factor-half-clock). The right factor commutes with $\beta$ and the left rotates it about $\alpha$ by $\pi/3$, giving $\operatorname{Ad}_h\beta=(-i-j+5k)/3$. Pairing with $-i-j+k$ gives $s'=17/18$. Thus $D_z(h)/D_z(1)$ grows at least as a positive constant times $(17/15)^z$, whereas $\mu(h)/\mu(1)=3^{-6}$. For a single effective tilt, including zero if considered separately, the [prescribed-tilt construction](#ou-factor-half-height) applies.

## Preserving both marginals {#ou-factor-half-margins}

Drop independence but keep a single draw, one common weight and both exact marginals at instruction epochs. For specified $w,\kappa,p$, a stationary joint law on $Q$ has state marginal $\mu$ for some choice of [conditional mixture](#ou-factor-half-product) exactly when every class is eligible and the probability coefficients can be chosen to satisfy, on every class,

$$
\sum_\ell p_\ell a_{\ell C}\frac{D_{z_\ell}(q)}{S_C(z_\ell)}=\mu(q)
\qquad(q\in C).
$$

Necessity follows by positivity of $\mu$ and taking the state marginal. Substituting these coefficients in the joint law proves sufficiency. Constant weight one fails the test. For each given $p,\kappa$, we first fix the addressed flow constructed from the height law, then scale an array to distribute this flow among the zero occurrences. This gives both marginals and lets us ask whether the allocation depends on the finite rectangles we use.

### Splitting a reversible edge flow by overlap

Use the [height identity](#ou-factor-half-height) to put a probability on directed legal edges with their addresses,

$$
\begin{aligned}
L(q,a)&=c_{C(q)}F(s_a(q)),\\
s_a(q)&=q\cdot M_a q,
\end{aligned}
$$

where $C(q)$ is the class containing $q$. Set $L=0$ on forbidden edges. The source marginal is $\mu$. Reversing the edge and inverting the address preserves class and overlap, hence also $L$. Let $I$ be the countable set of legal overlaps attained on $Q$ and let $r_s$ be the total mass assigned by $L$ to overlap $s$. Each $r_s>0$.

We want to distribute occurrences among the overlaps while keeping this edge flow. Since the conditional weight in each row must include $s^{z_\ell}$, we seek an array with row marginal $r$ and column marginal $p$ of the form

$$
\begin{aligned}
T_{s\ell}&=A_s B_\ell J_{s\ell},\\
J_{s\ell}&=s^{z_\ell}>0,
\end{aligned}
$$

with finite positive multipliers $A_s,B_\ell$. The scaling requires no uniform positive lower bound on $J$.

### From finite rectangles to a countable array

Exhaust the row and column sets by increasing nonempty finite subsets, separately normalizing the restrictions of $r,p$ to total one. On each finite rectangle the nonnegative arrays with these margins form a nonempty compact set. Every cell lies in $[0,1]$, the constraints are closed and the product of the margins is a strictly positive feasible array. Minimize

$$
\sum_{s,\ell} X_{s\ell}\log(X_{s\ell}/J_{s\ell}),
$$

on this set, extending each term continuously by zero at zero. If a minimizing array had a zero cell, move a fraction $t\downarrow0$ toward the product array. The initially zero cells contribute a change $c t\log t+O(t)$, where $c>0$ is their total mass in the product array. The initially positive cells change by just $O(t)$, giving a strict decrease overall. Thus every minimizing entry is positive.

Add a small amount to two opposite corners of a two-by-two rectangle and subtract it from the other two. Both signs are feasible, so the derivative vanishes. The four constant terms cancel, leaving zero alternating sum of $\log(X_{s\ell}/J_{s\ell})$. Exponentiating shows that every two-by-two minor of the entrywise quotient $X/J$ vanishes.

Extend the finite arrays by zero. Extract convergent subsequences in $[0,1]$ successively over the countably many cells and take a diagonal subsequence $X^{(n)}$ with pointwise limit $T$. Fix a finite column set $E$. Since the retained column mass tends to one, eventually in every row

$$
\sum_{\ell\notin E} X^{(n)}_{s\ell}\le 2\sum_{\ell\notin E}p_\ell .
$$

Finite partial sums pass to the limit. Taking the supremum over finite partial sums in the tail gives the same bound for $T$. The row sums of the finite arrays tend to $r_s$. Pass to the limit first on $E$ and then exhaust the columns by $E$. The tail bound tends to zero, proving $\sum_\ell T_{s\ell}=r_s$. Conversely, for a finite row set $D$, the mass of each column outside $D$ is eventually at most $2\sum_{s\notin D}r_s$. Passing again to finite sums and their supremum, then exhausting the rows by $D$, gives $\sum_s T_{s\ell}=p_\ell$.

Every fixed rectangle is eventually included, and its four fixed $J$ entries are positive. The minor identities thus pass to $U=T/J$. A zero cell would have a positive cell in its row and another in its column because both margins are positive. The rectangle through those three cells would force the product of two positive quotients to be zero. Hence $U$ is finite and positive in every cell. Choose any pivot $(s_0,\ell_0)$ and put

$$
\begin{aligned}
A_s&=U_{s\ell_0},\\
B_\ell&=U_{s_0\ell}/U_{s_0\ell_0}.
\end{aligned}
$$

The minor identities give $U_{s\ell}=A_sB_\ell$. This also holds directly if one dimension is a singleton. So far we have used just one subsequence. The difference of any two scaled arrays has zero sum in every row and column. Comparing the factor ratios with a bounded strictly increasing function forces the difference to vanish in each cell. It follows that [the entire sequence of zero-extended arrays converges in total variation to the same array](appendix-h-native-weight-canonicality.md#ou-native-weight-limit), however fast we exhaust the rows relative to the columns.

### Recovering one common transition weight

Take

$$
w(s)=
\begin{cases}
F(s)A_s/r_s & s\in I,\\
1 & s\in(0,1)\setminus I.
\end{cases}
$$

This countable modification is again pointwise finite, positive and Borel. Define a marked edge probability on legal edges by writing $s=s_a(q)$ and setting

$$
\begin{aligned}
E(q,a,\ell)&=L(q,a)\frac{T_{s\ell}}{r_s}\\
&=c_{C(q)}B_\ell w(s)s^{z_\ell}.
\end{aligned}
$$

Summing over occurrences restores $L$ by the row margins, so the state marginal is $\mu$. Summing over edges grouped by overlap gives $T_{s\ell}$ from each group, hence $p_\ell$ by the column margins. All rearrangements involve nonnegative terms. Reversal at the same mark preserves every factor, so the source law $\Pi(q,\ell)=\sum_a E(q,a,\ell)$ equals the target law. Given $q,\ell$, row normalization cancels $c_{C(q)}B_\ell$ and gives exactly $K_{z_\ell}$.

For the actual preparation draw $\ell$ once from $p$, then draw $q$ from $\Pi(q,\ell)/p_\ell$ and retain that mark forever. Splitting the edge flow constructs the initial stationary law. Both marginals are exact with all signs and multiplicities, without truncation or redrawing. The degree-ratio obstruction forces correlation. Antipodal symmetry of the kernel also gives the pushforward to rays with rational unit lifts.

## From instruction epochs to ordinary time {#ou-factor-half-suspension}

At instruction boundaries we count each chosen edge once. In a continuous record of the current source, an edge lasting twice as long occupies twice as much time. Can we correlate the state with the zero so as to offset this bias exactly?

**The height law under one global raw clock.** On the signed rational unit sphere $Q$, take any [full persistent zero law](#ou-factor-half-product) $p$. The center may be any real number and the width any positive number. We also allow the prescribed mixtures of laws normalized separately at each center. Fix any gain $0<\kappa<\infty$ and one common pointwise finite, strictly positive Borel overlap weight $w$. Keep all 64 ordered half-step addresses with their multiplicities and sample from the [half-step kernel](#ou-factor-half-degree) $K_{z_\ell}$ with $z_\ell=\kappa|\gamma_\ell|$. Write $\mathcal A(q)$ for the addresses satisfying $0<s_a(q)<1$. Only these have a duration $\tau(q,a)=-\log s_a(q)$.

Let $\Pi(q,\ell)\ge0$ be any stationary joint law at instruction epochs with marginals $\mu,p$. Read the source $q$ throughout $0\le v<\tau(q,a)$ and switch to the next source at the right endpoint. After a single global duration bias of the epoch law, **the source marginal necessarily differs from $\mu$**. Hence the two marginals cannot both survive. We allow the coefficients $a_{\ell C}$ of [all class mixtures](#ou-factor-half-margins) to depend on the mark, including zero coefficients and zero cells of the joint law. The observation uses no interpolation along the spherical arc and adds no waiting time.

### Two ways to normalize

First construct the suspension for any stationary epoch law with mark marginal $p$. Given $q,\ell$, the kernel gives a mean duration $t_\ell(q)$. Averaging over sources at a given mark gives $m_\ell$. Averaging over marks gives the global mean $T$, a scalar distinct from the scaling array $T_{s\ell}$.

$$
\begin{aligned}
t_\ell(q)&=\sum_{a\in\mathcal A(q)}K_{z_\ell}(q,a)\tau(q,a),\\
m_\ell&=\frac{1}{p_\ell}\sum_q\Pi(q,\ell)t_\ell(q),\\
T&=\sum_\ell p_\ell m_\ell\\
 &=\sum_{q,\ell}\Pi(q,\ell)t_\ell(q).
\end{aligned}
$$

Every legal edge has $0<\tau\le\log2$, with $\tau=\log2$ exactly at $s=1/2$. The guard excludes fixed slots at $s=1$. Thus all three means lie in $(0,\log2]$. Nonnegativity permits rearrangement by Tonelli without any moment assumption on zero heights. Equality $T=\log2$ would require overlap $1/2$ almost surely. With source law $\mu$, the state $1$ has positive mass and its legal addresses of overlaps $5/6,2/3$ have positive probability at every mark. Hence $T<\log2$ in this case.

Let $\mathcal Q$ be the law of the two-sided stationary chain with addresses and $\mathcal Q_\ell$ its conditional law given $\ell$. On any finite interval of instructions, start at the left end with $\Pi$ and multiply the successive address probabilities, updating by $q\mapsto M_a q$ and retaining the mark. Summing out the last step uses row normalization and summing out the first uses stationarity. The finite laws are therefore consistent. The coordinate spaces are countable, so the Kolmogorov extension theorem gives the two-sided law. The finite laws are independent of the starting index, giving invariance under the epoch shift. Persistence and $p_\ell>0$ give the same invariance for each conditional law.

The classwise degree formula and inverse-address pairing give reversibility of every conditional law, with detailed balance preserved under class mixtures. Together with [two-sided nonexplosion](#ou-factor-half-words) these are the hypotheses of the [marked raw-clock suspension](appendix-a-arc-body-transport.md#ou-body-raw-clock-marked-suspension).

Write $\tau_0$ for the current duration. Given $\ell$, bias the entire chain by $\tau_0/m_\ell$, then choose age $v$ uniformly on the current edge. The uniform density $1/\tau_0$ cancels the factor $\tau_0$ in the bias, giving the measure

$$
\begin{aligned}
&\mathcal Q_\ell(d\omega)\,\frac{dv}{m_\ell},\\
&0\le v<\tau_0(\omega).
\end{aligned}
$$

Normalizing separately at each occurrence and then mixing with $p_\ell$ preserves $p$, since each conditional measure integrates to one. Mixing the epoch laws first, biasing by $\tau_0/T$ and choosing a uniform age gives the global suspension

$$
\mathcal Q(d\omega)\,\frac{dv}{T},
\qquad 0\le v<\tau_0(\omega).
$$

Both preparations are stationary in ordinary time. Let $\sigma$ shift to the next edge. Define the boundary times for all integer $n$ by $S_0=0$ and $S_{n+1}-S_n=\tau_0\circ\sigma^n$. Two-sided nonexplosion makes the intervals $[S_n,S_{n+1})$ a partition of the real line. For a time shift $h$, split the integral of any nonnegative measurable observable according to which interval contains $v+h$. In term $n$ change variables to

$$
\begin{aligned}
\omega'&=\sigma^n\omega,\\
v'&=v+h-S_n(\omega).
\end{aligned}
$$

The chain law is shift invariant, and translation preserves Lebesgue measure in age on each path. The new age lies in $[0,\tau_0(\omega'))$. Adding the successive durations gives $S_j(\omega')=S_{j+n}(\omega)-S_n(\omega)$, so the old age restriction becomes

$$
v'-h\in[S_{-n}(\omega'),S_{1-n}(\omega')).
$$

Summing over $n$ by Tonelli counts each $v'-h$ exactly once, even at a boundary. This recovers the original integral for the global suspension. The argument also applies with $\mathcal Q_\ell,m_\ell$ before mixing. It needs no intensity moment and makes no assertion of spatial time reversibility for the observation that holds the source fixed.

### The two marginals of the global suspension

Now take any $\Pi$ with epoch marginals $\mu,p$. In the global suspension integrate over age on each legal edge and then sum over addresses. The joint probability of reading source $q$ and mark $\ell$ is

$$
\begin{aligned}
\rho(q,\ell)
 &=\frac{\Pi(q,\ell)}{T}
   \sum_{a\in\mathcal A(q)}K_{z_\ell}(q,a)\int_0^{\tau(q,a)}dv\\
 &=\frac{\Pi(q,\ell)t_\ell(q)}{T}.
\end{aligned}
$$

Let $d(q)$ be the mean duration conditional on source $q$ at an instruction epoch. Taking row and column sums gives

$$
\begin{aligned}
d(q)&=\frac{1}{\mu(q)}\sum_\ell\Pi(q,\ell)t_\ell(q),\\
\sum_\ell\rho(q,\ell)&=\mu(q)\frac{d(q)}{T},\\
\sum_q\rho(q,\ell)&=p_\ell\frac{m_\ell}{T}.
\end{aligned}
$$

Since $\mu(q)$ and $p_\ell$ are positive at every index, the source law survives exactly when $d(q)=T$ for every $q$. The mark law survives exactly when $m_\ell=T$ for every $\ell$. As $T=\sum_j p_jm_j$, the latter says that the mark means agree on the support. Zero cells remain zero under the bias. We never divide by $\Pi(q,\ell)$ or require $\rho=\Pi$.

### Why the global clock must change the height law {#ou-factor-half-global-clock}

Consider just the first condition. Sum the epoch probabilities at source $q$ and address $a$ over the marks to obtain the edge flow

$$
\Phi(q,a)=\sum_\ell\Pi(q,\ell)K_{z_\ell}(q,a).
$$

Row normalization gives the outgoing mass and stationarity gives the incoming mass. All terms are nonnegative, so summing over marks by Tonelli gives

$$
\begin{aligned}
\sum_a\Phi(q,a)&=\mu(q),\\
\sum_{q,a:\,M_aq=r}\Phi(q,a)
 &=\sum_\ell\Pi(r,\ell)=\mu(r).
\end{aligned}
$$

Each edge therefore carries at most the total mass entering its destination. Even when several addresses lead to the same point, each contributes its own summand. Thus

$$
\begin{aligned}
\Phi(q,a)&\le\mu(M_aq),\\
d(q)&=\sum_{a\in\mathcal A(q)}\frac{\Phi(q,a)}{\mu(q)}\tau(q,a).
\end{aligned}
$$

Neither formula requires the sequence of sources to remain Markov after we hide the mark.

**How much probability can the shorter instructions carry at $1$?** With $k$ mismatches between the two sign triples, $s_a(1)=1-k/6$ and there are $8\binom{3}{k}$ addresses. Excluding the eight fixed slots leaves $24,24,8$ slots at overlaps $5/6,2/3,1/2$ respectively. The last group takes the full $\log2$.

In the first two groups the real part of the destination $r=M_a1$ is the overlap itself, with reduced denominator divisible by three. As in the [height calculation](#ou-factor-half-height), the matrices of $G$ and their inverses have dyadic entries. If any point in $Gr$ had denominator prime to three, applying the inverse would give such a denominator at $r$. Thus $h(Gr)\ge3$, whereas $h(G1)=1$. The per-point height law gives, for each address in the first two groups,

$$
\frac{\Phi(1,a)}{\mu(1)}
\le\frac{\mu(r)}{\mu(1)}
\le 3^{-6}=\frac1{729}.
$$

An instruction falls short of $\log2$ by $\log(2s)$, which vanishes at $s=1/2$. Even allowing every address in the first two groups its full upper bound on flow, the mean shortfall satisfies

$$
\begin{aligned}
\log2-d(1)
 &\le\frac{24}{729}\left(\log\frac53+\log\frac43\right)\\
 &<\frac8{243}<\frac1{28}<\log\frac{28}{27}.
\end{aligned}
$$

For $x>0$, integrating $1/(1+t)$ on $[0,x]$ gives $x/(1+x)<\log(1+x)<x$. Use the upper bound at $2/3,1/3$ and the lower bound at $1/27$, with $8\cdot28=224<243$ for the middle comparison. Hence $d(1)>\log2-\log(28/27)=\log(27/14)$.

**How long can an instruction last one step away?** Take $(\alpha,\beta)=(+++,--+)$. Direct multiplication gives

$$
q_* = M_a1=\frac{8+4i+8j}{12}=\frac{2+i+2j}{3}.
$$

This is a unit quaternion and the overlap is $2/3$, so the step is legal. Now consider all addresses afresh at $q_*$. Put $P=2+i+2j$, so $N(P)=9$. Writing $P=2+u$, quaternion multiplication and the [overlap formula](#ou-factor-half-height) give

$$
\begin{aligned}
g=P\beta\bar P
 &=(4-|u|^2)\beta+2(u\cdot\beta)u+4u\times\beta\\
 &=\begin{pmatrix}
 1&4&8\\
 4&7&-4\\
 -8&4&-1
 \end{pmatrix}\beta,\\
s_a(q_*)&=\frac{81+\alpha\cdot g}{108}.
\end{aligned}
$$

Negating the right triple negates $g$, so it suffices to calculate the four cases with positive first sign.

| $\beta$ | $g$ | $\|g\|_1$ |
| --- | --- | --- |
| $+++$ | $(13,7,-5)$ | $25$ |
| $++-$ | $(-3,15,-3)$ | $21$ |
| $+-+$ | $(5,-7,-13)$ | $25$ |
| $+--$ | $(-11,1,-11)$ | $23$ |

For each $\beta$, the eight choices of $\alpha$ attain the extreme dot products $-\|g\|_1$ and $\|g\|_1$ by opposing or matching each sign. The overlaps at all 64 addresses therefore satisfy

$$
\frac{14}{27}=\frac{81-25}{108}
\le s_a(q_*)\le\frac{81+25}{108}=\frac{53}{54}.
$$

Both endpoints occur and every slot is legal. The longest duration is $\log(27/14)$, giving

$$
d(q_*)\le\log(27/14)<d(1).
$$

Equality on the left would require all flow from $q_*$ to use the smallest overlap. Since $\mu(q_*)>0$, at least one mark has positive joint mass there. It gives positive probability to every legal address, including those with larger overlap, so the left inequality is also strict here.

Both points have positive mass and even belong to the same communicating class. Their mean durations cannot both equal $T$.

The weak inequality on the left already suffices. Thus the conclusion holds for any nonnegative flow on these legal addressed edges whose incoming and outgoing masses both equal $\mu$ pointwise. Multiplying each edge mass by its raw duration and normalizing by the total necessarily changes the source law. This holds even when we recover $\mu$ at epochs at a single fixed finite nonnegative tilt, including zero. The [independent-product obstruction](#ou-factor-half-product) uses a sequence of finite tilts tending to infinity. This comparison needs no such sequence.

### Can we detect the difference from the zero mark alone? {#ou-factor-half-mark-clock}

The source comparison used only the row means $d(q)$. Now consider the column means $m_\ell$ on their own, with no requirement on the source law in ordinary time. Keep the full persistent zero preparation, finite positive gain and any admissible common weight $w$ of this section. For each stationary joint law $\Pi$ with epoch marginals $\mu,p$, write $\rho_{\rm mark}(\ell)=\sum_q\rho(q,\ell)$. There exists a finite $y_0>0$, possibly depending on $w$, such that every finite $y\ge y_0$ satisfies

$$
\begin{aligned}
E_y&=\{\ell:\kappa|\gamma_\ell|\ge y\},\\
\rho_{\rm mark}(E_y)&=\frac1T\sum_{\ell\in E_y}p_\ell m_\ell
<p(E_y).
\end{aligned}
$$

Thus even the mark law alone cannot survive. The comparison concerns total tail mass and gives no separate inequality for each high occurrence. The difficulty is that high marks may be assigned to different communicating classes. The [proof of the tail inequality](appendix-h-native-mark-tails.md#ou-mark-tail-law) first compares the mean duration in the tail of each class with its mean over the whole class. It then uses [height counts and bottom-layer directions](appendix-h-native-mark-tails.md#ou-mark-tail-gap) to control all but finitely many classes. This gives a mean duration strictly below $T$ in the tail.

Normalizing each conditional suspension separately before mixing preserves $p$. With only one effective tilt, including the case of zero gain, the prescribed-tilt product preparation gives equal column means, so [even global normalization preserves the mark](appendix-h-native-mark-tails.md#ou-mark-tail-boundary). The source law still changes.

**What if we can also read the full duration of the current instruction?** Keep the global raw clock. Suppose we observe the signed occurrence $\ell$, including its multiplicity slot, and the full duration $r$. Integrating over age multiplies each edge's epoch mass by $r/T$. Weighting the readings by $1/r$ and dividing by the mean weight [recovers the entire epoch mark law](appendix-h-native-mark-tails.md#ou-mark-duration-recovery) without knowing $m_\ell$ or $T$. Short instructions can carry arbitrarily large weights, yet the per-point height law gives a [uniform mean squared error bound](appendix-h-native-mark-tails.md#ou-mark-duration-risk). With $N\ge1$ independent draws from the same stationary suspension, the mean squared error in estimating the epoch mean of a prespecified bounded complex mark function $f$ is at most $45(\log 2)\|f\|_\infty^2/N$. Correcting the readings leaves the raw tail probabilities unchanged.

**What if the full duration is rounded up?** Fix $0<\epsilon\le\log 2$ in advance and report only $(\ell,u)$ with $u=\epsilon\lceil r/\epsilon\rceil$. Two edges in the same bin can have different durations. Weighting by $1/u$ leaves a factor $r/u$ on each edge. This fraction can be arbitrarily small in the first bin, yet the [reciprocal moment from the height law](appendix-h-native-mark-tails.md#ou-mark-duration-moment) controls the total mass lost across all bins. The [total variation distance from the corrected population law to $p$](appendix-h-native-mark-tails.md#ou-mark-rounded-loss) is less than $45\epsilon/(4+45\epsilon)$.

At $\epsilon=\log 2$ all weights coincide and the strict tail discrepancy persists. To recover $p$, let the bin width shrink. With one reading from each independent copy of the same stationary suspension, the [ratio computed from the readings](appendix-h-native-mark-tails.md#ou-mark-rounded-recovery) needs only an extra $4\|f\|_\infty^2(45\epsilon/(4+45\epsilon))^2$ in the earlier mean squared error bound. The [sample size can tend to infinity and the bin width to zero](appendix-h-native-mark-tails.md#ou-mark-rounded-limits) at any relative rates. The global suspension uses the actual duration $r$ throughout.

### The real-sphere preparation and the scope of the geometric comparison

Separately, on the real sphere take $w=1$. Against Haar probability $m$ the density $D_z/\int D_z\,dm$ is normalizable by $2^{-z}\le D_z\le64$. The [real-sphere change of variables](appendix-a-arc-body-transport.md#ou-body-real-epoch-preparation) pairs each measure-preserving address with its inverse, giving reversibility. By transitivity and infinitude of the sphere every Haar singleton is null, so this preparation gives $Q$ zero mass. The [fixed raw-clock increment restriction](appendix-a-arc-body-transport.md#ou-body-fixed-raw-clock-path-boundary) and the [varying 70-address limits](appendix-a-arc-body-transport.md#ou-body-retained-native-raw-limit) each concern their own alphabet. The latter retain the native gates and add shrinking one-sided rotors with specified real preparations and gains. They give no preservation result for the rational process here.

Return to the [application of the group midpoint](ch15-s05-s03-spin-minimizing-arc-signs.md#ou-spin-factor-halving). A single legal original edge distinguishes the two processes. Even if registration erases a difference at a tip, the elapsed times differ. An orthogonal transformation and endpoint orthogonality $c=0$ are distinct conditions. The original guard excludes the latter. We have used no rescaling, waiting or change of lift sign. This comparison cannot decide general physical equivalence of one and two orthogonal steps. It selects no physical preparation, gain, weight, clock identification or master connection. The four zero-fit derivations remain open.
