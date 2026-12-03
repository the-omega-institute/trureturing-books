# Reunion readouts for three-state populations

Intensity first restricts the visible populations. Four-setting and two-setting inversions then determine which weights can be recovered.

<a id="reunion-readout-three-clock-intensity-inverse"></a>

**Which populations survive a return-intensity measurement?** In the [three rational clock model](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-three-rational-clock-fringes) let $a,b,c$ be the probabilities assigned to clocks $3/5,4/5,1$ in that order. Write $x=\theta/5$. Removing the common phase gives $I(x)=|a+b e^{ix}+c e^{2ix}|^2$. Two settings suffice to list every ordered distribution compatible with the **entire curve**. Put $L=I(\pi),\,H=I(\pi/2)$ and compute

$$
b'=\frac{1\pm\sqrt L}{2},\qquad K=\frac{1+L-2H}{8}.
$$

`ARGUED` The two readings give $L=(1-2b)^2$ and $H=(a-c)^2+b^2$, so $K=ac$. Keep each candidate satisfying $0\le b'\le1,\ K\ge0,\ (1-b')^2\ge4K$. The two roots of $z^2-(1-b')z+K$ are the endpoint weights. Include both orders and remove duplicate triples. Every resulting distribution gives the same curve because its first two cosine coefficients are $2b'(1-b')$ and $2K$, and $I(0)=1$ fixes the constant. There are at most four ordered solutions. Starting from an actual triple $(a,b,c)$, a different middle weight exists precisely when $b\ne1/2$ and $b^2\ge4ac$. The example with numerators $(1,5,6)$ and $(3,7,2)$ over the common denominator $12$, together with the two endpoint reversals, exhausts all four solutions.

<a id="reunion-readout-three-clock-mean-and-fringe"></a>

**Does the reunion fringe reveal the mean elapsed time?** `MODEL` Give the common master beat of the [three rational arcs](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-three-rational-clock-fringes) unit duration. Additionally prescribe that the clock in each arm runs at its constant rate $q_j$ throughout the beat. Sampling the path labels then gives mean accumulated reading $\mu=\sum_jp_jq_j$. Twice differentiating the unreferenced return curve $P(\theta)=|\sum_jp_j e^{i\theta q_j}|^2$ reveals the variance through its curvature at the origin, $P''(0)=-2\operatorname{Var}(q)$.

`ARGUED` Take the [four populations compatible with one curve](#reunion-readout-three-clock-intensity-inverse) in the order with numerators $(1,5,6),(6,5,1),(3,7,2),(2,7,3)$ over the denominator $12$. Each has clock variance $59/3600$, while the four mean readings are $53/60,43/60,47/60,49/60$. At the referenced phase setting $\theta=5\pi/2$, the three sines are $-1,0,1$. The imaginary amplitude reads $D=c-a$ directly. With the quadrature convention whose bright probability is $P_Y=(1+\operatorname{Im}A)/2$, the mean is $\mu=(4+D)/5=(3+2P_Y)/5$. If the intensity readings have also supplied $K=ac$, then $a+c=\sqrt{D^2+4K}$. Combining this with $D=c-a$ and normalization recovers the unique population, including on the boundary of the probability triangle. A physical interpretation as proper time requires a prescribed coupling of a co-moving clock to the arc.

<a id="reunion-readout-three-clock-cycle-inverse"></a>

**Can the observer recover the three weights from evolved states at the endpoint?** `MODEL` Use the [three-arc return experiment](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-three-rational-clock-fringes) with known rates $q=(3/5,4/5,1)$ and path populations $(a,b,c)$. Prepare three pure states $|\psi_0\rangle,|\psi_s\rangle,|\psi_{2s}\rangle$ in a common path basis. In $|\psi_t\rangle$ arm $j$ gains phase $tq_j$ relative to the preparation. Measure the oriented cyclic permutation $V:|u,v,w\rangle\mapsto|v,w,u\rangle$ on the copies. Recording its three eigenvalues gives the complex mean

$$
B(s)=\langle\psi_0|\psi_s\rangle\langle\psi_s|\psi_{2s}\rangle\langle\psi_{2s}|\psi_0\rangle
=A(s)^2\overline{A(2s)} .
$$

The experiment uses ordinary evolution for the indicated durations and a joint readout. An overall phase on any one state cancels in the cyclic product.

`ARGUED` Set $z=e^{is/5}$ and $F(z)=a+bz+cz^2$. The result $B=F(z)^2 F(z^{-2})$ is a Laurent polynomial with exponents from $-4$ to $4$. Its extreme coefficients are $h_4=c^2a,\ h_{-4}=a^2c$. Measure $s_j=10\pi j/9$ for $j=1,2,3,4$. The relations $B(0)=1$ and $B(s_{9-j})=\overline{B(s_j)}$ supply all nine values at ninth roots of unity. Discrete Fourier inversion gives both coefficients. If $ac>0$, put $K=(h_4 h_{-4})^{1/3}=ac$. Then $a=h_{-4}/K,\ c=h_4/K,\ b=1-a-c$. The relative phase in the three-state measurement therefore resolves the populations even when the [full two-state return intensity](#reunion-readout-three-clock-intensity-inverse) has several solutions.

Allowing an endpoint weight to vanish produces an explicit ambiguity in these measurements. Moving $(r,1-r,0)$ to $(0,r,1-r)$ raises every occupied rate by $1/5$, multiplying the amplitude by $e^{is/5}$. All two-state returns and all the above three-state cycle readings agree, while the mean clock rate rises by $1/5$. This translation can be resolved by a labelled path reading or an independent absolute phase reference.

<a id="reunion-readout-three-clock-two-cycle-settings"></a>

**How many age configurations suffice when the observer can only swap two states and cycle three?** `MODEL` In the [three-state cycle experiment](#reunion-readout-three-clock-cycle-inverse), restrict each preparation to equally spaced ages $(0,s,2s)$ and suppose the endpoint populations $a,c$ are positive. At a fixed $s$ separate trials can measure both swap means and the full complex cycle mean $B$. Two fixed choices of $s$ suffice to recover the ordered populations. Every single choice admits indistinguishable strictly positive populations.

`ARGUED` Write $x=s/5,\ u=\cos x,\ K=ac,\ D=c-a$. At the first setting take $u=-3/5,\ \sin x=4/5$. Expanding $I(y)=|a+be^{iy}+ce^{2iy}|^2$ gives $(1-I(y))/(2(1-\cos y))=b(1-b)+2(1+\cos y)K$. The swaps at $y=x,2x$ determine $K$ because $\cos2x=-7/25$. The three-state Gram determinant is $1-2I(x)-I(2x)+2\operatorname{Re}B$. Computing the Vandermonde determinant in path coordinates gives $bK(2-2u)^2(2-2\cos2x)$ for the same quantity, determining $b$.

The oriented cycle also reads the endpoint order. For $\sin x>0$ put $J(u)=\operatorname{Im}B/[2\sin x(1-u)]$. Write $a+be^{ix}+ce^{2ix}=e^{ix}[b+(1-b)u+iD\sin x]$, substitute into $B$ and expand to get

$$
J(u)=D[b(2b-1)-4Ku(1+u)],\qquad
D=\frac{25}{24K}\,[J(-3/5)-J(0)] .
$$

At the second setting $\cos x=0,\sin x=1$ only the imaginary cycle mean is needed. Then $(a,c)=((1-b-D)/2,(1-b+D)/2)$.

To see why one setting can fail, fix any $u$ and take $a=(1-b)/3,\ c=2(1-b)/3$. At $b=1/3$ the bracket above is at most $-1/81$, since $-4u(1+u)\le1$. It tends to one as $b$ tends to one. Some strictly positive population between these values has $D>0$ and a real cycle. Exchanging its endpoints conjugates $B$ and preserves both swaps, so the full record agrees. When $\sin x=0$ the cycle is already real. For example at $u=-3/5$ the triples $(13,26,25)/64$ and $(25,26,13)/64$ both give $I(x)=1/40,\ I(2x)=9/100,\ B=-3/400$. This lower bound applies to the stipulated joint readout.

<a id="reunion-readout-three-clock-spectral-cycle"></a>

**What can three arc states reveal at reunion when they share one zero clock?** `MODEL` In the [oriented three-state cycle](#reunion-readout-three-clock-cycle-inverse), draw one zero ordinate $\gamma$ from an even law on each trial and multiply all three durations $0,s,2s$ by this same $\gamma$. Draw afresh between trials. Set $M(t)=\mathbb E\cos(\gamma t)$ and $x=s/5$. Compare the arc populations $p=(1,5,6)/12$ and $w=(3,7,2)/12$. Their two-state return probabilities agree at every $\gamma$. The difference of their mean oriented cycle readings $\Delta=\mathbb E(B_p-B_w)$ is real and satisfies

$$
144\Delta=-5+4M(x)+4M(2x)-4M(3x)+M(4x).
$$

`ARGUED` Write $F(z)=a+bz+cz^2$. Pair the coefficients at exponents $k$ and $-k$ in $F(z)^2F(z^{-2})$. After subtracting the two preparations, the coefficients at harmonics $k=0,1,2,3,4$ have numerators $-5,4,4,-4,1$ over $144$. A single signed zero pair gives $\Delta=-1/18$ at $|\gamma|x=\pi/2$. For any bounded zero cutoff, the zeroth, second and fourth moments of these normalized coefficients vanish and the sixth moment is $10$. Expanding the cosines gives $\Delta=-\mathbb E(\gamma^6)x^6/72+O(x^8)$.

For the centered width-one full spectrum using the book's classical RH input, the [local explicit formula](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) gives $M(t)=1+|t|\log|t|/(2Z)+O(|t|)$ with total normalizing mass $Z$. The first moment of the harmonic coefficients is $1/36$. Thus the full-spectrum signal starts as $\Delta=|x|\log|x|/(72Z)+O(|x|)$. Its first positive prime corner is at $x=(\log 2)/4$. Only $M(4x)$ reaches the first prime power there. The right derivative minus the left derivative of $\Delta$ in $x$ is $\log 2/(36Z\sqrt2)$, with an additional factor of one fifth for the instrumental duration $s$. Sharing the ordinate is a preparation condition. Under that condition the cycle reading compares two specified populations of paths.
