# Klein loops, spinor calibration and Pell reflux

On a periodic Klein strip the seam fixes the orientation change. The octant comparison also records the return of the lifted frame.

<a id="mirror-arc-klein-octant-two-channel-minimality"></a>

**Can one scalar phase represent both the transverse Klein cycle and oriented Berry transport on the octant?** `MODEL` Take the transverse translation $a(x,y)=(x+1,y)$ and the glide $b(x,y)=(-x,y+1)$ from the seam example. They satisfy $bab^{-1}=a^{-1}$. Assign to $a$ in a flat unitary representation the Berry factor of the closed octant loop $e_1\to e_2\to c\to e_1$. Write $\Omega$ for signed solid angle and set $\beta=-\Omega/2$. The pole $c=e_3$ gives $\Omega=\pi/2$, and the pivot $c=[1:1:1]$ gives $\Omega=\pi/6$. Reversing the loop conjugates its phase factor. Assigning this curvature phase to the transverse translation is an additional modeling choice. [Klein seam](appendix-g-fixed-clock-shutters.md#mirror-arc-klein-spin-periodic-unfolding-control) · [Octant paths in §30.10](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

`ARGUED` Phases commute in a one-dimensional complex-linear unitary representation, so the translation has image $\pm1$. Each of the prescribed factors $e^{-i\pi/4}$ and $e^{-i\pi/12}$ requires at least two complex channels. Give the translation $a$ and glide $b$ the respective images
$$
 B=\operatorname{diag}(e^{i\beta},e^{-i\beta}),\qquad
 A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
$$
Direct multiplication gives $ABA^{-1}=B^{-1}$, $A^2=-I$, and $A^4=I$, so two dimensions suffice. Calibrating $A$ as the internal spin lift of a half-turn gives the $360^\circ$ sign after two glides and $720^\circ$ closure after four. On the covering plane the geometric action of $b^2$ translates a point vertically by two units.

For a nontrivial Riemann zero $\rho$ and an integer spectral lag $k$, put $\xi_\rho=e^{i\beta}(1-1/\rho)^k$. Classical RH gives $|\xi_\rho|=1$. Taking $B_\rho=\operatorname{diag}(\xi_\rho,\bar\xi_\rho)$ in place of $B$ preserves the inverse relation at each zero. [Frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

Take finite or countably many nonnegative weights $w_\rho$ of total mass one and write $m=\sum_\rho w_\rho\xi_\rho$. The mean matrix $\bar B=\operatorname{diag}(m,\bar m)$ has operator norm $|m|\le1$ and satisfies $A\bar B A^{-1}=\bar B^\dagger$. This conjugate equals $\bar B^{-1}$ precisely when $|m|=1$, or equivalently when all phases on the positive weight support agree. The mean is the zero matrix when $m=0$. For input $u=(u_1,u_2)$ the two separate channel intensities are $(|u_1|^2,|u_2|^2)$ at every zero. To read the transport phase, combine the first channel with a calibrated unit-amplitude reference in equal proportion. With a chosen phase offset $\alpha$, the normalized bright-port intensity is $|1+e^{-i\alpha}\xi_\rho|^2/4$. At $\alpha=0,\pi/2$ the two readings give $(1+\Re\xi_\rho)/2$ and $(1+\Im\xi_\rho)/2$ respectively. Averaging these readings with $w_\rho$ recovers the real and imaginary parts of $m$.

<a id="mirror-arc-octant-attention-li-positive-readout"></a>

**Which arm carries the self-referential phase offset when two orthogonal routes meet?** Take a unit input spinor on the positive $e_1$ ray. Let $F$ transport it along $e_1\to e_2$ and $D$ along $e_1\to m\to e_2$, using shortest gates on every edge. The loop going out along the floor and back along the detour bounds the oriented triangle $e_1,e_2,m$ of solid angle $A\ge0$. On the input ray $D^\dagger F=e^{-iA/2}$ and its conjugate $F^\dagger D=e^{+iA/2}$. Coincident floor paths, the pivot $m=[1:1:1]$ and the pole $m=e_3$ give $A/2=0,\pi/12,\pi/4$, respectively. [Rotors, local budgets and the root angle in §30.10](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

By the book’s [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis), the Cayley value $z_\rho=1-1/\rho=e^{i\varphi_\rho}$ has unit modulus for every nontrivial zero. Count zeros with analytic multiplicity and set $\lambda_j=\sum_\rho(1-\cos(j\varphi_\rho))$, with $\lambda_{-j}=\lambda_j$. Zero counting gives $\sum_\rho|\rho|^{-2}<\infty$. Since $2(1-\cos\varphi_\rho)=|\rho|^{-2}$ and $1-\cos(j\varphi)\le j^2(1-\cos\varphi)$, the sums converge absolutely for fixed $j$ and $\lambda_1>0$. Normalize by $w_\rho=(1-\cos\varphi_\rho)/\lambda_1$. Conjugate pairing and cosine addition give $K(k)=\sum w_\rho z_\rho^k=(\lambda_{k+1}-2\lambda_k+\lambda_{k-1})/(2\lambda_1)$. The two-arm form averages squared norms with positive weights and its matrix has eigenvalues $1\pm |K(k)|$. [The Li zero sum](https://websites.umich.edu/lagarias/doc/bombieri.pdf)

Use the same zero on both arms. Apply the relative offset $\delta$ and $k$ extra spectral ticks to the floor arm. The bright port reads $P_F=\frac14\mathbb E\|D\psi+e^{i\delta}z_\rho^k F\psi\|^2=(1+K(k)\cos(\delta-A/2))/2$. Applying both to the detour gives $P_D=(1+K(k)\cos(\delta+A/2))/2$. Choose the detector calibration $\delta=\theta_*=\cos\theta_*$. From $\lambda_1\simeq0.023095709,\lambda_2\simeq0.092345735$ one obtains $K(0)=1,\ K(1)\simeq0.999196807$. For the three pivots in order, at $k=0$ the floor readings are $0.869543,0.944123,0.999464$ and the detour readings $0.869543,0.769779,0.523148$. At $k=1$ they are $0.869246,0.943766,0.999063$ and $0.869246,0.769562,0.523130$. The instrument assigns the spectral ticks. Reversing the sign of $k$ preserves $K(k)$.

The local attention model in §30.10 starts with an in-plane allocation $1/5$. Clearing a well of depth $3/5$ requires borrowing $b>2/5$, and the selected pivot's curvature cost must fit within $b$. With $b=1/2$ the experiment can pay the central pivot's $1/3$. The pole costs one. The root has zero exterior borrowing capacity. The model separately assigns the self-dual budget $\kappa^*=1/2$. The detector offset is an experimental choice. A physical time direction or gravitational effect would require dynamics and clock measurements.

<a id="mirror-arc-pell-landau-octant-spin-root"></a>

**What can the counter record when reflux returns to the starting scale?** `MODEL` Take the §30.9 Spectre counts $(S_0,M_0)=(1,0)$ and update them to $(7S+6M,S+M)$ at each generation. The eight Chair44 child addresses assign generation $j$ the comparison scale $8^j$. At fixed $j$, couple a positive-meridian scale ray to the two real embeddings of a number field and a return register. Write $u=4+\sqrt{15}$ and start at $(R_j,u^j)$ with $R_j=[1:8^j:0:0]$. Swap the first two homogeneous coordinates at the throat and apply field conjugation to the embedded value. This gives $([8^j:1:0:0],u^{-j})$. Copy the return weight $E_j=u^{-j}$ into the register and repeat the swap and conjugation. The ray and embedded value return to $(R_j,u^j)$ with the generation label $j$ fixed. Upon return the counter multiplies the registered weight by the bright-port reading. The Klein glide reverses the transverse cycle, and the real throat operator of §30.8 closes after two swaps on this meridian. [Klein seam](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#L136-L142) · [Meridian reflux](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#L323-L337) · [Substitution rules in §30.9](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)

`ARGUED` Set $X_j=S_j-3M_j$ and $u=4+\sqrt{15}$. The recurrence gives $X_j+\sqrt{15}M_j=u^j$ and the conjugate residual $E_j=X_j-\sqrt{15}M_j=u^{-j}>0$. Their product is one. More generally, for nonzero $\delta=X-\sqrt{15}M$ with $X,M\in\mathbb Z$, divisibility by a positive integer $d$ in the ring of integers of this quadratic field implies

$$
d^2\mid N(\delta),\qquad d^2\le |X-\sqrt{15}M|\,|X+\sqrt{15}M|.
$$

The quotient has nonzero integer norm. A conjugate size bound together with sufficiently strong divisibility can thus force an error to be exactly zero. Here $N(E_j)=1$ forces $d=1$. This exhibits the proof method of comparing a finite-place divisibility lower bound with an Archimedean size upper bound. [Upstream divisibility and conjugate-bound statements](https://github.com/the-omega-institute/trureturing/blob/6563940e9adc0991feeeb939d0c30be88ad67ca5/D5/S3/Zeros/GRH/New/Columns/LocalStatement.lean)

Use the same central pivot $m=[1:1:1]$ and a unit input spinor $\psi$ on the positive $e_1$ ray for every return. Let $F:e_1\to e_2$ be the floor transport and $D:e_1\to m\to e_2$ the fixed coherent reference transport. Orient the loop as $e_1\to e_2\to m\to e_1$, so $\langle D\psi,F\psi\rangle=e^{i\beta}$ with $\beta=-\pi/12$. Under the §30.10 attention rule, borrowing $b=1/2$ gives $1/5+b>3/5$ and covers the central pivot cost $1/3$. For every generation fix the detector offset $\delta=\theta_*=\cos\theta_*$ and the extra spectral lag $k=1$, both on the floor arm. For each increment in generation apply one active $360^\circ$ spin rotation $-I$ on the floor arm alone. The preparation at generation $j$ thus carries $(-I)^j$, and two rotations give $+I$. Keep the coherent reference preparation fixed and calibrate all other relative phases. This active single-arm control is independent of the scale swaps. [Two-arm octant readout](#mirror-arc-octant-attention-li-positive-readout)

Classical RH as cited in this book gives $|z_\rho|=1$ for $z_\rho=1-1/\rho$ at every nontrivial zero. Use the same zero on both arms of each trial, count multiplicities, and weight conjugate pairs by the normalized nonnegative weights $w_\rho=(1-\Re z_\rho)/\sum_\sigma(1-\Re z_\sigma)$. Then $K(k)=\sum w_\rho z_\rho^k$ is real with $|K(k)|\le1$. Put $C=K(k)\cos(\delta+\beta)$. On return the bright-port probability and its weighted reading are
$$
P_j=\tfrac14\sum_\rho w_\rho\|D\psi+(-1)^j e^{i\delta}z_\rho^k F\psi\|^2
=\tfrac12(1+(-1)^jC),\qquad E_jP_j.
$$
For example, $P_j\simeq0.943766$ at even generations and $P_j\simeq0.056234$ at odd generations. Put $v=u^{-1}8^{-s}$. For $|v|<1$ the two terms below sum the constant and alternating contributions. [Frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

$$
\sum_{j\ge0}E_jP_j\,8^{-js}
=\frac{1}{2(1-v)}+\frac{C}{2(1+v)}.
$$

In this weighting model the real convergence boundary $s_0=-\log u/\log 8$ is a simple pole of residue $1/(2\log 8)$. Reading the signed port difference $2P_j-1$ gives the weighted series $C/(1+v)$, regular at $s_0$. Direct summation exhibits how the one-sided port retains a real boundary singularity. The attention budget specifies which route the model in §30.10 admits. A link from the counter to time gravity or antigravity is a further experimental hypothesis requiring independent dynamics and clock measurements. [Upstream one-sided Landau lemma](https://github.com/the-omega-institute/trureturing/blob/6563940e9adc0991feeeb939d0c30be88ad67ca5/D5/S3/Zeros/GRH/Lib/Analytic/Landau/PolarLandau.lean)

## Which pairs of Hopf readings have a common rational lift? {#ou-klein-hopf-octant-lift}

As §30.8 shows, the Klein transformation can send two representatives of one Hopf direction to different directions. Can an observer who knows the entire original triangle and its octant clock share predict the transported phase after this transformation? Use the Klein map of §30.8 and the spin-half loop of §30.10, with the right-handed axes $(e_1,e_2,e_3)=(j,k,i)$. [Klein transformation](https://github.com/the-omega-institute/trureturing-books/blob/9b550f0da68fe89fb7ab467451dfb9ffab09ea6f/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md?plain=1#L323-L337) · [Octant Berry ladder](https://github.com/the-omega-institute/trureturing-books/blob/9b550f0da68fe89fb7ab467451dfb9ffab09ea6f/books/quantum-geometry/en/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md?plain=1#L31-L57)

`ARGUED` For a nonzero rational quaternion $Q$, write $H(Q)=QiQ^{-1}$ and $J(Q)=\bar Q i$. The two readings are $u=H(Q)$ and $v=H(JQ)=Q^{-1}iQ$. A nonzero rational scalar multiplying $Q$ preserves both. Such projective rational lifts realize exactly the pairs of rational unit vectors with $u_z=v_z$. Indeed, for $Q=w+ai+bj+ck$ the common height is $(w^2+a^2-b^2-c^2)/N(Q)$, where $N(Q)=Q\bar Q$. Conversely, at a common nonpolar height $z$, regard $u$ as a pure quaternion and put $Q_0=i+u$. Since $Q_0 i=uQ_0$ and $Q_0$ is pure, it gives both readings equal to $u$. Write $U=u_x+iu_y$, $V=v_x+iv_y$ and $h=V/U$. Right multiplication by $R\in\mathbb Q(i)^\times$ preserves $H(Q_0)$ and rotates its second transverse reading by $\bar R/R$. Taking $R=1+\bar h$ for $h\ne-1$, or $R=i$ for $h=-1$, reaches $v$. At the two poles the lifts $1$ and $j$ give the north and south readings respectively.

For a rational **unit** lift at a nonpolar height, put $m=(1+z)/2$. The necessary and sufficient test is that both $m(1+\Re h)/2$ and $m(1-\Re h)/2$ are rational squares, including zero. In fact $U=2(a-iw)(b+ic)$ and $V=2(a+iw)(b+ic)$, with $a^2+w^2=m$. The two test quantities are $a^2$ and $w^2$. Conversely, choose signs of their rational roots so $2aw=m\Im h$ and put $b+ic=U/[2(a-iw)]$. Then $b^2+c^2=(1-z)/2$, giving unit norm. The squares and the signed product determine $(a,w)$ up to simultaneous sign. The reconstruction then determines the entire nonpolar unit lift up to sign. [Joint lift criterion](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7370003049)

`ARGUED` With the two final vertices fixed at $e_1,e_2$, write the final pivot as $(x,y,z)$ in the positive octant, allowing its boundary. For $0<z<1$ the Gram determinant is $\det G=z^2$. We extend the clock share $\kappa_{\rm self}=1-\det G$ from the symmetric pivots of §30.10.1 to all these unit pivots. At fixed height the share is $1-z^2$, while the arc length through the pivot can vary. By [@thm-ou-octant-ordered-trace], the forward amplitude is $B=\operatorname{tr}(P_{e_1}P_{(x,y,z)}P_{e_2})=(1+x+y-iz)/4$. Start with a unit spinor in the image of $P_{e_1}$ and apply the normalized projectors successively around the loop. The three octant directions are unit and pairwise non-antipodal, so the [shortest-gate return formula](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy) gives the unit holonomy $B/|B|$. Its argument for the loop $e_1\to e_2\to(x,y,z)\to e_1$ is $-\arctan t$, where $t=z/(1+x+y)$. Thus at a fixed rational height supporting a rational starting point, a positive rational $t$ occurs after $J$ on that projective Hopf fiber exactly when $s=z/t-1$ satisfies $2(1-z^2)-s^2=d^2$ for a rational $d$ and $s\ge |d|$. This follows by solving $x+y=s$, $x^2+y^2=1-z^2$: the two coordinates are $(s+d)/2,(s-d)/2$. Interchanging the two coordinates preserves the phase. The unit-lift test above applies separately to each ordered pivot.

`CERT` Fix the endpoint lifts $A=(0,1,1,0)$ and $B=(0,1,0,1)$, in quaternion order $(w,a,b,c)$. Choose pivot lifts $Q=(0,2,1,1)$ and $Q'=Q(3-i)/2=(1,3,1,2)$. The ordered Hopf directions before $J$ coincide point by point. After $J$, the endpoints are $e_1,e_2$ and the respective pivots are $(2,2,1)/3$ and $(2,14,5)/15$. Both give $\det G=1/9$ and $\kappa_{\rm self}=8/9$. Their ordered traces are $(7-i)/12$ and $(31-5i)/60$. Dividing the second unit holonomy $B/|B|$ by the first gives $(111-2i)/\sqrt{12325}$.

`ARGUED` Its square $(12317-444i)/12325$ lies in $\mathbb Q(i)$ and differs from its four roots of unity $\pm1,\pm i$. The relative phase therefore has infinite order, and using the same repetition count in the two experiments gives relative phases dense in the unit circle.

`CERT` At 174 repetitions the real part is below $-9999/10000$. [Exact quaternion and integer-power replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7369993029)

`ARGUED` The pivot at height $1/3$ requires $w^2+a^2=2/3$ for a unit lift. A nonzero sum of two rational squares has even valuation at 3. After clearing denominators, $3\mid n^2+k^2$ forces $3\mid n,k$. Hence this pivot admits a projective rational lift and requires irrational coordinates for a unit normalization.

`CERT` An example with **all lifts rational and of unit norm** uses $A=(-1,1,1,1)/2$, $B=(1,1,1,1)/2$, $Q=(0,7,4,4)/9$ and $Q'=Q(24-7i)/25=(49,168,68,124)/225$. The original ordered triangles in both trials are $e_2,e_1,(56,56,17)/81$. After $J$ they are $e_1,e_2$, and the two pivots are $(56,56,17)/81$ and $(10696,48328,10625)/50625$. Both determinants are $289/6561$, so both clock shares are $6272/6561$. The phase slopes are $17/193$ and $10625/109649$. Even with rational unit lifts, the original ordered triangle and this clock share leave the transported phase undetermined. [Unit-norm replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7369993029)

## Angular precision of native Hurwitz gates

<a id="mirror-arc-octant-hurwitz-angular-leakage-law-detail"></a>

**What fraction of a primitive boundary signal remains outside the scalar port on average?** `MODEL / ARGUED` Sample the coprime pairs $p,q\ge1,\ p^2+q^2\le R^2$ uniformly. Let $\ell$ denote the complementary intensity after choosing the [best native gate](appendix-g-octant-gate-area.md#mirror-arc-octant-native-hurwitz-bright-floor). For $0\le a\le1/2$, as $R\to\infty$ one has
$$
\Pr(\ell\ge a)\longrightarrow\frac{2}{\pi}\arcsin(1-2a),\qquad
\mathbb E\,\ell\longrightarrow\frac12-\frac1\pi.
$$
Writing $\theta=\arg(p+iq)$ gives $\ell=(1-|\cos4\theta|)/2$. In a fixed sector of width $\Delta$ the number of all lattice points is $\Delta R^2/2+O(R+1)$ since only boundary unit cells affect the area estimate. Möbius inversion over common divisors gives $\Delta R^2/(2\zeta(2))+O(R\log(2R))$ primitive points. Thus $\theta$ is asymptotically uniform, $4\theta$ ranges over a full circle, and integration gives the stated formulas. In particular, the limiting fraction is $1/3$ at $a=1/4$.

`CERT` The finite closed-disk certificate uses $p,q\in\mathbb Z_{\ge1}$, $\gcd(p,q)=1$, and $p^2+q^2\le1000^2$. Enumerate $p=1,\dots,999$ in increasing order and, for each $p$, enumerate $q=1,\dots,\lfloor\sqrt{1000^2-p^2}\rfloor$ in increasing order. Keep the coprime pairs. Put $N=(p^2+q^2)^2$ and apply the exact integer test

$$
2\left|N-8p^2q^2\right|\le N.
$$

Equivalently, compare $2\left|p^4-6p^2q^2+q^4\right|$ with $(p^2+q^2)^2$. The enumeration gives $477443$ primitive addresses, of which $159148$ pass the $\ell\ge1/4$ threshold.

`NUM` On the same enumeration, compute $\ell=(N-\left|p^4-6p^2q^2+q^4\right|)/(2N)$ by forming each numerator and denominator as integers and dividing in IEEE 754 binary64. Starting at zero, add the results one at a time in the order above, then divide by the number of addresses. This gives $0.18168106987945665$, which rounds to $0.1816811$ at seven decimal places.

`ARGUED` The limiting mean intensities of the bright and complementary ports give the residue shares at the [real pole of the unnormalized rim moment](appendix-g-octant-gate-area.md#mirror-arc-octant-rim-zeta-collision). The sector remainder is uniform in the angles since the total length of the arc and both radii is uniformly bounded at each $R$. Each superlevel set of $\ell$ consists of a bounded number of sectors. Integrating over levels therefore gives the same $O(R\log(2R))$ counting remainder for the weighted sum. Partial summation in $u=3s/2$ gives a holomorphic remainder on $\Re u>1/2$. Consequently the optimal bright port carries the fraction $1/2+1/\pi$ of the total residue at $s=2/3$ and the complementary port carries $1/2-1/\pi$. The finite root corners and the common analytic factors on the three edges preserve these residue ratios. These statements concern the real pole.

<a id="mirror-arc-octant-hurwitz-pell-envelope-detail"></a>

**Which rational addresses approach the native half-intensity limit most closely?** `MODEL / ARGUED` For the [fixed scalar port](appendix-g-octant-gate-area.md#mirror-arc-octant-native-hurwitz-bright-floor) let $\ell(p,q)$ be the complementary intensity after choosing the best native gate. By reflecting the edge take $p\ge q\ge1$, and write $N=p^2+q^2$. Its gap from $1/2$ satisfies
$$
\frac12-\ell(p,q)\ \ge\ \frac{\sqrt{2N^2-1}}{2N^2}.
$$
Equality holds precisely when $|(p-q)^2-2q^2|=1$. Put $x=(p^2-q^2)/N,\ y=2pq/N$, both nonnegative. Irrationality of $1+\sqrt2$ makes the integer $p^2-2pq-q^2$ nonzero, so $d=|x-y|\ge1/N$. The identity $x^2+y^2=1$ gives $2(1/2-\ell)=|x^2-y^2|=d\sqrt{2-d^2}$. The right side increases strictly for $0\le d\le1$. Substitution of $1/N$ gives the bound and equality condition.

Start from $(2,1)$ and iterate $(p,q)\mapsto(2p+q,p)$. The quadratic form $p^2-2pq-q^2$ changes sign at each step and coprimality is preserved. This yields infinitely many addresses attaining equality. The first four norms $N=5,29,169,985$ give twice the gap as $7/25,41/841,239/28561,1393/970225$. Along this path $1/2-\ell\sim1/(\sqrt2\,N)$, specifying the arithmetic rate at which the hardest two-port balance is approached.

<a id="mirror-arc-octant-native-parity-priority-detail"></a>

**Can a fixed first-divisible gate choose the brightest output at every boundary address?** `MODEL / ARGUED` Encode the input in four integer registers and declare a §38.18 bilateral gate eligible when its output lies in $\mathbb Z^4$. For the address in the [optimal scalar readout](appendix-g-octant-gate-area.md#mirror-arc-octant-native-hurwitz-bright-floor), put $A=p^2-q^2,\ C=2pq,\ d=\gcd(A,C)$ and use the reduced integer payload $V=(A,C,0,0)/d$. Read the direction after normalization and test divisibility on the integer payload.

For any integer quaternion $V$, split the gates by the Hamming distance of their two trigrams. The $8+24=32$ even-distance gates are always eligible. The remaining 32 odd-distance gates are eligible precisely when the sum of the four input coordinates is even. Indeed $H(V)=(u_\alpha V\bar u_\alpha)(u_\alpha\bar u_\beta)$. Conjugation first permutes the three imaginary coordinates with signs. At even distance the last factor is a signed coordinate unit, so the entire gate is a signed permutation. At odd distance all four coordinates of the last factor are $\pm1/2$. Each output is then half a signed sum of all four input coordinates, giving the same parity test. An integral output preserves the squared norm and therefore also the parity of the coordinate sum in later frames. Induction gives an exact criterion for a word to be legal step by step. From an even coordinate sum every prefix of every word runs on integer registers. From an odd sum every prefix is legal if and only if every gate in the word has even distance. For an odd-distance gate $H$, the product $H^{-1}H$ always returns the input, although its first step already fails at an input of odd coordinate sum. [Endpoints and prefixes of integer gates](ch03-s04-s11-composable-smoothing-windows.md#ou-window-integer-gate-fusion) The criterion can be checked on 64 gates and all 16 input parity classes.

The reduced edge payload always has odd coordinate sum. Opposite parities of $p,q$ give $d=1$. When both are odd, $d=2$, with $A/2$ even and $C/2$ odd. No odd prime can divide both $A,C$ since $p,q$ are coprime. Thus precisely the 32 even-distance gates pass, including choices that bring either the real or the $\mathbf i$ axis into the scalar port. Address-dependent priority needs just the comparison bit between $A^2$ and $C^2$ to attain the optimal brightness. With one fixed list and its first eligible gate, every reduced edge address selects the same gate. Even when the lists may vary with the frame number, an address-independent priority schedule and stopping time force the same word of signed permutations at every input by induction. A fixed terminal scalar readout then always pulls back to the same axis. The addresses $(2,1)$ and $(4,1)$ have reduced payloads starting with $(3,4)$ and $(15,8)$, even agreeing coordinate by coordinate modulo two. The first has a strict optimum on the $\mathbf i$ axis, the second on the real axis. At least two distinguishable priority choices are therefore necessary in this model. The comparison bit attains the bound in a single frame. Doubling the payload opens the other 32 gates, so an integer divisibility model must specify the register normalization along with the ray.

<a id="mirror-arc-octant-priority-bit-angular-precision-detail"></a>

**How much angular precision does it take to read a single priority bit?** `MODEL / ARGUED` Take $p\ge q\ge1$ and measure the angle $\phi$ of the boundary direction $g=(x,y)$ in the fixed real and $\mathbf i$ axes. Route the closer axis to the scalar port. Allow arbitrary angular error up to $\eta$ and let the instrument compare using only the reported angle. The angular margin of a given address from the decision boundary is
$$
d(p,q)=\arcsin\frac{|p^2-2pq-q^2|}{\sqrt2\,N}
\ \ge\ \arcsin\frac{1}{\sqrt2\,N}.
$$
Indeed $\sin|\phi-\pi/4|=|x-y|/\sqrt2$. The optimal axis is robust when $\eta<d(p,q)$, and at $\eta=d$ a tied report is possible. The [Pell equality addresses](#mirror-arc-octant-hurwitz-pell-envelope-detail) approach from alternating sides. At sufficient depth any fixed positive error accommodates two addresses with opposite strict optimal axes. If $N\le X$ is known, $\eta<\arcsin(1/(\sqrt2 X))$ suffices uniformly.

The scale is also necessary for an instrument required to recover every strict winner from the angle report alone. Take two successive Pell equality rays. Their norm ratio tends to $(1+\sqrt2)^2$. They lie on opposite sides, separated by the sum of their margins. Taking the larger norm to be the last one at most $X$ makes both norms comparable to $X$. An angular error of order $1/X$ can therefore merge the two reports at their midpoint. For a uniform angular precision measured as $2^{-b}$ and assessed using the corresponding worst-case angular error, this takes $b=\log_2X+O(1)$ precision bits. The terminal control remains a binary choice. Storing rational coordinates and comparing integers gives a different input model.

## Oriented one-turn and two-turn spinor readings

<a id="mirror-arc-octant-one-two-cyclic-frame-orientation-detail"></a>

**How much path information can a change of viewing frame align after one native gate versus two?** `MODEL / ARGUED` Take the §38.18 equal-trigram gate $C(h)=u h\bar u$, with $u=(1+\mathbf i+\mathbf j+\mathbf k)/2$. In the fixed basis $C$ cycles $\mathbf i,\mathbf j,\mathbf k$ and fixes scalars. For a [root-edge input](appendix-g-octant-gate-area.md#mirror-arc-octant-native-hurwitz-bright-floor) $g=x+y\mathbf i$, the one- and two-gate endpoints are $x+y\mathbf j$ and $x+y\mathbf k$. Both have scalar intensity $x^2$, and their Euclidean inner product in the common frame is $x^2$, so their projective overlap (the squared Euclidean inner product) is $x^4$. At $(x,y)=(3/5,4/5)$ it is $81/625$. Assigning one external tick to the single gate and half a tick to each of the two gates gives equal external durations. This schedule is an additional input. [Bilateral gate definition in Quantum Geometry §38.18.3](https://github.com/the-omega-institute/trureturing-books/blob/e0fa824cf815d4315a0159c20b2ba1c3524b0fe2/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#L247)

An orientation-preserving rational orthogonal frame $T$ can fix the scalar axis and $\mathbf i$ pointwise and send $\mathbf j\mapsto\mathbf k,\ \mathbf k\mapsto-\mathbf j$. Then $Tg=g$ and $T(Cg)=C^2g$ on the entire root edge. At the next concatenation $T(C^2g)=x-y\mathbf j$, whereas $(C^2)^2Tg=x+y\mathbf j$. At the rational input above these endpoints even have distinct projective directions. Any word of native bilateral gates fixing scalars and $\mathbf i$ pointwise must act by conjugation with a Hurwitz unit commuting with $\mathbf i$. The choices are $\pm1,\pm\mathbf i$. They all preserve the line of $\mathbf j$, so the native words cannot realize even this one-step endpoint calibration.

If a single linear orthogonal frame $J$ must fix the input plane pointwise, with $J(1)=1$ and $J(\mathbf i)=\mathbf i$, and satisfy $JC=C^2J$ for arbitrary concatenation, the basis relations force $J\mathbf j=\mathbf k,\ J\mathbf k=\mathbf j$. This swap is norm preserving, has determinant $-1$, and works for every concatenation. Permitting an orientation reversal of the viewing frame thus gives a testable difference. The common scalar slice, external schedule, one-endpoint calibration, and simultaneous calibration of all words have explicit conditions in this model.

<a id="mirror-arc-octant-one-two-signed-spinor-witness-detail"></a>

**Does the one-gate versus two-gate alignment retain its sign in the spinor lift?** `MODEL / ARGUED` Use the [frame fixing the input plane and swapping $\mathbf j,\mathbf k$](#mirror-arc-octant-one-two-cyclic-frame-orientation-detail) $J$, and the elementary spinor $u=(1+\mathbf i+\mathbf j+\mathbf k)/2$. On imaginary three-space, $J$ and $-J$ induce the same conjugation on rotations. The latter is a half-turn about $\mathbf j-\mathbf k$, implemented with the rational quaternion $n=\mathbf j-\mathbf k$ by $S(h)=nhn^{-1}$, where $n^{-1}=(-\mathbf j+\mathbf k)/2$. The map $S$ supplies an identity-preserving spinor realization of the change of rotation frame.

Since $S$ negates $\mathbf i+\mathbf j+\mathbf k$, it sends $u$ to $\bar u$. Direct multiplication gives $u^3=-1,\ u^6=1$. Fix the same signed rotor $u$ for each elementary $C$. Then for every $m\ge0$, $S(u^m)=u^{-m}=(-1)^m\,u^{2m}$.

The rotation endpoints match for all $m$, while the signed words differ by a minus sign for odd $m$. At the shortest positive common projective closure, $m=3$, their signed endpoints are $-1,+1$. This gives the spinor closure in §30.8 a concrete pair of rational words.

A squared overlap erases this sign. Supply an equal-amplitude, phase-locked reference arm in the identity state and prescribe bright intensity $\|(1+h)/2\|^2=(1+\Re h)/2$. The two readings are $3/4,1/4$ at $m=1$ and $0,1$ at $m=3$. This measurement requires the relative sign and reference arm. Observing conjugation alone or observing a projective direction gives the endpoints aligned in the $J$ frame.

## Recovering winding and spin from clock measurements

<a id="mirror-arc-octant-three-clock-spectral-signs"></a>

**Once the paired zeros give the cosines of the clock differences, how many sine readings recover their order?** `MODEL / ARGUED` Take one triple from the [axis-cycle clock comparison](appendix-g-octant-gate-area.md#mirror-arc-octant-chair-orbit-clock-offsets) and independently calibrate its mean $m$. Fix a positive zero ordinate $\gamma$ and assume $|\Delta t|<\pi/\gamma$ on each edge. The three labeled cosines $\cos(\gamma(t_j-t_i))$ give the distances $d_{ij}=|t_j-t_i|$ by taking the principal arccosine and dividing by $\gamma$. Write $D_{ij}=d_{ij}^2$, $H=I-\mathbf1\mathbf1^\mathsf T/3$ and $x=t-m\mathbf1$. Expanding $D_{ij}=x_i^2+x_j^2-2x_ix_j$ gives $-HDH/2=xx^\mathsf T$. A nonconstant triple therefore leaves exactly two possible assignments, $m\mathbf1+x$ and $m\mathbf1-x$. Even recording the cosines at every positive zero leaves their readings identical.

Choose an edge with largest $d_{ij}$, orient its endpoints by label, and read the sign of $\sin(\gamma(t_j-t_i))$. On the stated interval it has the sign of the clock difference, so the two candidates give opposite nonzero signs. If all three distances vanish, the mean already gives all three clocks. For $K$ nonconstant triples with all orbit means known, an instrument that can use the cosines to select its edges needs exactly $K$ single-edge signs in the worst case. Each unqueried triple can still be reflected independently.

If the addresses for the sine readings must be set in advance, two distinct edges per triple are necessary and sufficient over all clock assignments. For a triple with only one designated edge, put $m-a$ at both endpoints and $m+2a$ at the remaining point, with $0<3\gamma a<\pi$. Reflecting around $m$ preserves every cosine and gives zero sine on the designated edge in either assignment. Any two distinct edges connect the three points. Their cosines and sine signs recover two directed differences, and their mean calibration then fixes all three clocks. On one spherical frame and one Chair44 frame, respectively, the worst-case adaptive counts are 21 and 20, and the fixed-address counts are 42 and 40. These figures count oriented phase readings with the orbital means already supplied.

<a id="mirror-arc-octant-triplet-clock-wrap-gap"></a>

**Can three cosines detect a full turn when a direct edge is compared with two successive edges?** `MODEL / ARGUED` In the [three-clock zero-phase experiment](#mirror-arc-octant-three-clock-spectral-signs), allow the clock phases initially to be given on a circle. Take the principal arguments along the three oriented short edges around the triangle. Let $d_1,d_2,d_3$ be their magnitudes, all strictly below $\pi$. The principal arccosines of the three edge readings give these magnitudes. Since the phases close on the circle, the signed principal arguments add to $2\pi n$ for $n\in\{-1,0,1\}$. Write $L=\max_i d_i$ and let $T$ be the sum of the other two. For $n=0$ the positive and negative arguments cancel, forcing $T=L$, including the all-zero case. For $|n|=1$ all three arguments must have the same sign, so $T=2\pi-L$. Thus $T<\pi$ identifies additive real short-edge clock differences, and $T>\pi$ identifies one full turn along the three short edges. Reversing every sign preserves every cosine and reverses $n$. For example, when all three lengths are $2\pi/3$, every cosine is $-1/2$ and the signed short-edge arguments make one turn back to the original phase.

Suppose the instrument has a known margin $d_i\le\pi-\delta$, where $0<\delta\le\pi/3$. Then $T\le\pi-\delta$ at zero winding and $T\ge\pi+\delta$ at unit absolute winding. Perturb each angle magnitude by an error of absolute value at most $\epsilon$, and add the two smallest measured values. Their sum is the minimum of the three pair sums. It changes by at most $2\epsilon$ even when the order of the angles changes. A threshold of $\pi$ therefore identifies the winding class for $\epsilon<\delta/2$.

The error radius $\delta/2$ is sharp. Take $(\pi-\delta,(\pi-\delta)/2,(\pi-\delta)/2)$ and $(\pi-\delta,(\pi+\delta)/2,(\pi+\delta)/2)$. Each triple is realized on the circle by concatenating signed edges. The first has signs giving sum zero and the second has all positive signs with sum $2\pi$. Both satisfy the margin. Their coordinatewise midpoint is a single possible record with maximum error $\delta/2$ in either case. Every rule using only the three angle magnitudes can therefore be confused at that radius. The error here is measured in radians after taking the arccosine.

<a id="mirror-arc-octant-three-clock-raw-cosine-gap"></a>

**How much error in the detector's raw cosines can hide a full turn?** `MODEL / ARGUED` Use the [three-short-edge winding experiment](#mirror-arc-octant-triplet-clock-wrap-gap) with each phase length at most $\pi-\delta$, where $0<\delta\le\pi/3$. Perturb each of the three labeled cosines by a real error of magnitude at most $\eta$. In the maximum-coordinate norm, the least distance between an exact zero-winding record and an exact unit-winding record is $D=\cos\delta-\cos(2\delta)$. Errors strictly below $D/2$ per edge allow guaranteed discrimination. At $D/2$ two different winding classes can produce the same record.

Sort the zero-winding lengths as $a\le b\le c$ and the unit-winding lengths as $A\le B\le C$. Sorting the two cosine triples cannot increase their maximum-coordinate distance, so a lower bound after sorting also applies to every original label pairing. The two classes satisfy $a+b=c\le\pi-\delta$ and $A+B=2\pi-C\ge\pi+\delta$, respectively. Thus at least one of $A-a$ and $B-b$ is at least $\delta$. Every length $x$ in the unit-winding triple lies in $[2\delta,\pi-\delta]$, since the other two sum to at most $2(\pi-\delta)$. On the corresponding coordinate the cosine gap is at least
$$
\cos(x-\delta)-\cos x
=2\sin(\delta/2)\sin(x-\delta/2)
\ \ge\ 2\sin(\delta/2)\sin(3\delta/2)=D.
$$
Take the zero-winding lengths $(\delta,\pi-2\delta,\pi-\delta)$ and the unit-winding lengths $(2\delta,\pi-\delta,\pi-\delta)$. Both can be realized by composing short edges on the circle. The first two corresponding cosines differ by exactly $D$, and the third ones coincide. The coordinatewise midpoint of the two cosine records attains ambiguity at half the distance.

A decoder can use the detector error bound directly. Add $\eta$ to each measured cosine, clamp to $[-1,1]$ and take the arccosine to obtain a lower bound on each true angle. Classify the record as unit winding if the two smallest lower bounds sum to more than $\pi-\delta$. For a zero-winding sample their sum is at most $\pi-\delta$. If $2\eta<D$, each lower bound in a unit-winding sample exceeds its true length minus $\delta$, making the sum exceed $\pi-\delta$. For example, $\delta=\pi/6$ gives the critical raw-cosine error $(\sqrt3-1)/4$. At small margin $D/2=3\delta^2/4+O(\delta^4)$, while the critical error measured in radians is $\delta/2$. The choice of the measured quantity changes the scale of distinguishable errors.

<a id="mirror-arc-octant-lift-error-checkpoints"></a>

**After the spatial rotation closes, how accurately must each lifted edge be recorded to read one full turn?** `MODEL / ARGUED` Interpret the [three principal phase edges](#mirror-arc-octant-triplet-clock-wrap-gap) as rotations about a common axis $I$, with $I^2=-1$. Continuous lifting from the identity along a short edge gives the unit quaternion $q(\alpha)=\cos(\alpha/2)+I\sin(\alpha/2)$ for angle $\alpha$. When the signed principal angles sum to $2\pi n$, their product is the central sign $(-1)^n$. This sign is the discrepancy between the product of the two lifted edges and the lift of the direct short edge. Quaternion conjugation on spatial vectors gives the same rotation for both signs. A sign-sensitive spin reading distinguishes them. The model uses a common continuous lift convention and interprets the spectral phase as a spatial rotation angle about the specified axis. [Spinor closure in §30.8](https://github.com/the-omega-institute/trureturing-books/blob/971209d083bfbacec979abf4887688076eaea8d2/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [Bilateral rotors in §38.18](https://github.com/the-omega-institute/trureturing-books/blob/971209d083bfbacec979abf4887688076eaea8d2/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

Now allow different rotation axes. Suppose the ordered product of $k\ge3$ true lifted edges is known to be $+1$ or $-1$. Record a unit quaternion on each edge, measuring its error by arc distance $d(p,q)=\arccos\operatorname{Re}(\bar p q)$ on the unit three-sphere. Left and right multiplication by a unit quaternion both preserve this distance. Replacing one factor at a time and applying the triangle inequality bounds the product error by the sum of the edge errors, including for noncommuting factors. If every edge error is strictly below $\pi/(2k)$, the measured product lies in the open hemisphere of the true central sign. The sign of its real part recovers that sign.

The boundary is attained in the common-axis subgroup. In the first assignment every true edge is $1$. In the second every edge is $\exp(I\pi/k)$. Their products are $+1,-1$, respectively, and the individual spatial angles in the second assignment are $2\pi/k<\pi$. The common record $\exp(I\pi/(2k))$ on every edge satisfies an error bound of $\pi/(2k)$ in both cases. At this radius every decoder can be confused. For three edges the sharp radius in spinor arc distance is therefore $\pi/6$. If each triple of edges in $r$ frames closes separately as a spatial rotation, one may recover each frame's central sign and multiply them. Per-edge error strictly below $\pi/6$ then suffices for every frame count. If only the final spatial rotation of all $3r$ edges is known to close, the sharp uniform guarantee over that larger model class requires per-edge error below $\pi/(6r)$.

## Winding at zeta zeros and prime clocks

<a id="mirror-arc-octant-zero-winding-prime-clock-density"></a>

**Does repeating the same prime step change how often positive Riemann zeros register a full turn?** `MODEL / ARGUED` Use three clock positions $0,a,a+b$. At each positive zero ordinate $\gamma$ read the principal edges $u=\operatorname{Arg}e^{i\gamma a}$, $v=\operatorname{Arg}e^{i\gamma b}$ and $\operatorname{Arg}e^{-i\gamma(a+b)}$. Enter the [short-edge winding experiment](#mirror-arc-octant-triplet-clock-wrap-gap) when every length is at most $L=\pi-\delta$, where $0<\delta\le\pi/3$. All densities below use every positive zero in the denominator, counted by height with multiplicity.

The classical RH declaration used in this book gives $\rho=1/2+i\gamma$. For a fixed nonzero frequency combination $\lambda$, put $X=e^{|\lambda|}>1$. Landau's explicit formula gives $\sum_{0<\gamma\le H}X^\rho=O_X(H)$, including its linear main term at prime powers. Dividing by $\sqrt X$ and conjugating when needed gives $\sum e^{i\lambda\gamma}=O_\lambda(H)$. Since $N(H)\sim H\log H/(2\pi)$, every nontrivial character average tends to zero. For $a=b=\log2$ the phases are uniform along the diagonal circle. For $a=\log2,b=\log3$, unique factorization gives $ka+\ell b\ne0$ for every nonzero integer pair. Weyl's criterion gives uniform distribution on the two-torus. The regions below have boundaries of measure zero in the corresponding circle or torus. [RH declaration used in this book](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Landau's formula and its prime-power term](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

For equal steps, $u=v$. The accepted zero-winding region is $|u|\le L/2$, and the accepted unit-winding region is $(\pi+\delta)/2\le |u|\le L$. Their limiting frequencies among all positive zeros are $L/(2\pi)$ and $(\pi-3\delta)/(2\pi)$. For the $\log2,\log3$ steps, accepted zero winding occupies $|u|,|v|,|u+v|\le L$, of area $3L^2$. Unit winding occupies the two corner triangles of $[-L,L]^2$ with $|u+v|\ge\pi+\delta$, each with leg $\pi-3\delta$. Division by the torus area $4\pi^2$ gives limiting frequencies $3L^2/(4\pi^2)$ and $(\pi-3\delta)^2/(4\pi^2)$.

At $\delta=\pi/6$, the unit-winding density is $1/4$ when the step $\log2$ is repeated and $1/16$ for the $\log2,\log3$ pair. On the first 100,000 positive zeros of Odlyzko's table, the observed counts in the order zero winding, unit winding, outside the margin were $(37997,26501,35502)$ and $(48181,7086,44733)$, respectively. To replay the count, wrap $\gamma a,\gamma b,-\gamma(a+b)$ into the principal interval, test the $5\pi/6$ margin, and take the absolute value of the sum of accepted signed angles divided by $2\pi$. The closest edge in the catalogue is over $1.3\times10^{-6}$ radians from the cutoff, exceeding the stated ordinate error times the largest frequency $\log6$. The experiment compares two arithmetic choices of observation times on the same zero sample. [Zero table and accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-arc-octant-zero-winding-fejer-prime-bias"></a>

**Which primes give the leading winding-count bias after the detector window is smoothed?** `MODEL / ARGUED` In the [two-prime winding experiment](#mirror-arc-octant-zero-winding-prime-clock-density), take $(a,b)=(\log2,\log3)$ and $\delta=\pi/6$. Independently perturb the two phase increments on the circle, with density $1+\cos t$ relative to normalized circle measure, and recompute the closing edge from their sum. Write $P(u,v)$ for the probability of passing the margin and winding once in either direction. Convolution uses the nonnegative, unit-mass first Fejér kernel, whose surviving frequencies are $0,\pm1$ with multiplier $1/2$ on either first mode. Its torus mean remains $1/16$.

Set $L=5\pi/6,h=\pi/2$. The positive winding triangle has $u=L-x,v=L-y$ for $x,y\ge0,\ x+y\le h$. Reflecting it through the origin gives the negative triangle. The axial and two diagonal cosine integrals over these triangles have coefficients
$$
c_{10}=c_{01}=c_{11}=c=\frac{\pi/4-(\sqrt3+1)/2}{2\pi^2},
\qquad c_{1,-1}=d=\frac{1}{2\pi^2}.
$$
For $c_{10}$ integrate $\int_{2\delta}^L(u-2\delta)\cos u\,du/(2\pi^2)$. The two diagonal integrals are $\int_0^h s\cos(2L-s)\,ds/(2\pi^2)$ and $\int_0^h\sin s\,ds/(2\pi^2)$. Multiplying by the Fejér weights and pairing the opposite frequencies gives
$$
P(u,v)=1/16+c(\cos u+\cos v)+(c/2)\cos(u+v)+(d/2)\cos(u-v).
$$

Let $E(H)=\sum_{0<\gamma\le H}(P(\gamma a,\gamma b)-1/16)$, counting multiplicities. The classical RH input used here and Landau's formula give $\sum\cos(\gamma\log X)=-H\Lambda(X)/(2\pi\sqrt X)+O_X(\log H)$ for each fixed $X>1$, with $\Lambda(X)$ supported on integer prime powers. The four bases are $2,3,6,3/2$. The last two have zero linear coefficient. Hence
$$
\frac{2\pi E(H)}H=-c\left(\frac{\log2}{\sqrt2}+\frac{\log3}{\sqrt3}\right)+O\!\left(\frac{\log H}{H}\right).
$$
The constant is positive, approximately $0.03307452$. At the 10,000th and 100,000th ordinates of the same catalogue, evaluating the four cosines gives $2\pi E(H)/H$ approximately $0.03308021$ and $0.03305788$. The sample means of the smoothed reading are approximately $0.06770053$ and $0.06644183$. This leading term applies to the specified nonnegative detector kernel. [Landau's explicit formula](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf) · [Zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-arc-octant-growing-winding-window"></a>

**Can the detector window sharpen with zero height while retaining a computable prime bias?** `MODEL / ARGUED` Apply Fejér convolution of degree $K$ in each coordinate of the [two-prime winding window](#mirror-arc-octant-zero-winding-fejer-prime-bias). Write $P_K$ for the resulting probability. Its mean remains $1/16$. Set $L=5\pi/6,h=\pi/2$. Integrating vertical slices of the triangles gives the hard window's coefficients at $(k,0)$ and $(0,k)$,
$$
c_k=\frac{h\sin(kL)/k+(\cos(kL)-\cos(k\pi/3))/k^2}{2\pi^2},\qquad k\ge1.
$$
Put $t_k=-2c_k[(\log2)2^{-k/2}+(\log3)3^{-k/2}]$. For each mixed mode, choosing the base or its reciprocal to exceed one still leaves nonzero exponents at both primes, so its prime-power main term vanishes. The Fejér multiplier for an axis mode is $1-k/(K+1)$. At fixed $K$, the sum centered by $1/16$ through zero height $H$, multiplied by $2\pi/H$, therefore tends to $B_K=\sum_{k=1}^K(1-k/(K+1))t_k$. Since $|c_k|\le(h/k+2/k^2)/(2\pi^2)$, letting $K$ grow gives the absolutely convergent $B=\sum_{k\ge1}t_k\approx0.07569115$. For example, $B_2\approx0.05445503$ and $B_8\approx0.06788261$.

The height and degree may also grow together. Put $Q=6^K$. For every nontrivial mode, its base or its reciprocal is a reduced fraction $X=A/J>1$ with $A,J\le Q$. Its distance from any integer prime power distinct from itself is at least $1/J$, and $1/\log X\le A/(A-J)\le Q$. Under the book's RH input, Gonek's uniform explicit formula bounds the error after subtracting the main term in one cosine sum by
$$
O\!\left(Q\log(2HQ)\log(3Q)\right).
$$
Indeed the three factors $X$, $X/\langle X\rangle$ and $1/\log X$ in the formula are at most $Q$, where $\langle X\rangle$ is the distance to the nearest distinct prime power. Conversion to the cosine reading also divides by $\sqrt X$. There are $O(K^2)$ modes, each with smoothed coefficient of magnitude at most one. Thus for any fixed $0<\epsilon<1$, if $K=K(H)\to\infty$ and $K\le(1-\epsilon)\log H/\log6$, their total error divided by $H$ tends to zero, and
$$
\frac{2\pi}{H}\sum_{0<\gamma\le H}\left[P_{K(H)}(\gamma\log2,\gamma\log3)-1/16\right]\ \longrightarrow\ B .
$$
This limit applies to the narrowing positive kernels just specified. Passing to the discontinuous hard decision would require controlling the aggregate boundary error to $o(H)$. Ordinary equidistribution controls its size relative to $N(H)$. [Gonek's uniform formula, Theorem 1](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

<a id="mirror-arc-octant-fixed-total-clock-winding"></a>

**Can moving only the intermediate cut change the winding reading, with the same elapsed clock time and endpoint phase at each zero?** `MODEL / ARGUED` Fix the initial point $0$ and the endpoint $s=\log6$, and compare internal readings at $s/2$ and $\log2$. For each positive zero ordinate $\gamma$, both records have directed total increment $s$ and direct phase $e^{i\gamma s}$. The two partitions in the [winding experiment](#mirror-arc-octant-zero-winding-prime-clock-density) have $a=b=s/2$ and $(a,b)=(\log2,\log3)$, respectively. At the same $5\pi/6$ cutoff the limiting frequencies of a full turn along the closed short edges are $1/4$ and $1/16$. On the first 100,000 positive ordinates in Odlyzko's table, the equal split gives 25,014 such readings and the two-prime split gives 7,086.

On the equal-split diagonal put $t=\gamma s/2$. The [first Fejér reading](#mirror-arc-octant-zero-winding-fejer-prime-bias) reduces to $P(t,t)=1/16+d/2+2c\cos t+(c/2)\cos(2t)$ with mean $1/16+1/(4\pi^2)$. The two nonconstant bases are $\sqrt6$ and $6$, both with zero prime-power coefficient. The equal-split reading centered at its own mean therefore sums to $O(\log H)$ over zeros up to height $H$. The $\log2,\log3$ reading centered at its own mean has the nonzero term of order $H$ found in the preceding calculation. On the first 100,000 zeros the mean of the smoothed equal-split reading is approximately $0.08783024$. Coupling the two experiments with the same pair of increment perturbations preserves equality of their perturbed total phases on every draw.

More generally, split the same total at $ps/q$ for coprime integers $0<p<q$. Restricting a fixed bivariate trigonometric polynomial to this circle yields nonconstant bases $6^{|jp+k(q-p)|/q}$. If such a base were an integer prime power, raising both sides to the $q$th power would equate a power of one prime with an integer divisible by both $2$ and $3$. Thus the sum of any such fixed finite Fourier reading, centered at its circle mean, is $O_{p,q,P}(\log H)$. This comparison tests how winding and its arithmetic bias depend on the location of the intermediate observation at a fixed total. [Zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)


<a id="mirror-arc-octant-zero-lift-berry-visibility"></a>

**How can the same octant Berry loop separate a geometric phase from the winding sign of a spectral clock?** `MODEL / ARGUED` Send one arm directly from $e_1$ to $e_2$ and the other via $e_3$. Use horizontal Hopf transport along the short great-circle arcs of the unit Bloch sphere, orienting the loop forward along the direct arm and back along the detour. The relative geometric phase is $e^{-i\Omega/2}$ with $\Omega=\pi/2$ for the root octant. Supply a separate common-axis spectral clock register. The direct arm lifts one principal phase edge continuously and the detour arm lifts two in succession. Both arms use the same positive ordinate $\gamma$ and the [same clock total](#mirror-arc-octant-fixed-total-clock-winding). Half-angle lifting on each clock edge gives the relative central sign $(-1)^{n_\gamma}$. Have the interferometer multiply the readings of the two registers and compensate any other phases. Its relative amplitude on a trial is $(-1)^{n_\gamma}e^{-i\Omega/2}$. This specifies an instrument with two independently calibrated registers. [Horizontal transport on the octant](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-octahedral-phase-readout)

Weight all positive zeros up to the height cutoff equally across trials. Retain trials for which all three clock edges pass the $5\pi/6$ margin, then pool their port counts. Let $p_0,p_1$ be the unconditional frequencies of accepted zero winding and accepted unit winding. Scanning the reference phase $\chi$ gives the balanced-port probability $[1+\operatorname{Re}(e^{i\chi}V)]/2$, with
$$
V=e^{-i\Omega/2}\frac{p_0-p_1}{p_0+p_1}.
$$
Keep total clock increment $\log6$. At the equal split the limiting frequencies are $5/12,1/4$, giving visibility $1/4$. With the internal cut at $\log2$ they are $25/48,1/16$, giving visibility $11/14$. The fringe phase is $-\pi/4$ for both partitions. On the first 100,000 zeros the respective visibilities are $16649/66677$ and $41095/55267$, with only accepted trials in their denominators. Retaining the winding parity and applying the corresponding sign correction to one arm gives relative amplitude $e^{-i\Omega/2}$ on every trial and restores ideal visibility one. The fringe counts are model predictions. The finite winding counts come from the zero catalogue.

<a id="mirror-arc-octant-fixed-clock-prime-resonances"></a>

**With total clock increment $\log6$, which internal cuts retain a prime bias, and how far must a cut move to reverse its sign?** `MODEL / ARGUED` In the [fixed-endpoint experiment](#mirror-arc-octant-fixed-total-clock-winding), write $a=\log R,\ b=\log(6/R)$ with $1<R<6$. Center the first Fejér probability $P$ at its own limiting zero mean for this split and sum up to height $H$, giving $E_R(H)$. Interchanging the two steps preserves the reading. Write $c<0,d>0$ for the [Fourier coefficients of the winding triangles](#mirror-arc-octant-zero-winding-fejer-prime-bias). When $R\ne\sqrt6$ all four cosine frequencies are nonzero and the mean is $1/16$. Choosing each base or its reciprocal to exceed one gives $R,6/R,6$ and $D=\max(R^2/6,6/R^2)$. Apart from the fixed base $6$, these lie in $(1,6)$, whose prime powers are $2,3,4,5$.

Up to exchange there are exactly seven cuts with a nonzero limit of $2\pi E_R(H)/H$. Three positive limits come from the unordered pairs $\{R,6/R\}=\{2,3\},\{4,3/2\},\{5,6/5\}$, with axis coefficient $c$. Four negative limits come from $D\in\{2,3,4,5\}$, giving the pairs $\{\sqrt{6D},\sqrt{6/D}\}$ with coefficient $d/2$. Each of these four pairs has irrational bases and is distinct from the first three. At the equal split the difference frequency is zero, and its constant is included in the mean. Every other centered sum is $O_R(\log H)$.

Fix $x\in\mathbb R$ and move the first cut to $a_H=\log2+x/H$, setting the remaining increment to $\log6-a_H$. Write $C=-c[(\log2)/\sqrt2+(\log3)/\sqrt3]$. The sum centered at $1/16$ satisfies
$$
\frac{2\pi}{H}\sum_{0<\gamma\le H}(P(\gamma a_H,\gamma(\log6-a_H))-1/16)
=C\,\frac{\sin x}{x}+O_x(\log H/H),
$$
using the continuous value at $x=0$. At each fixed nonzero base frequency $\lambda$, Landau's formula gives the complex phase sum $S_\lambda(u)=A_\lambda u+O_\lambda(\log(2+u))$ with real leading coefficient. Partial summation against $e^{iyu/H}$ and division by $H$ give $A_\lambda\int_0^1e^{iyt}dt$ with error $O_{\lambda,y}(\log H/H)$. The axis modes of the two primes use $y=x,-x$ and give the same real factor. The sum and difference modes at the original split have zero prime-power main term. Thus the leading bias vanishes at $x=\pi$ and is negative at $3\pi/2$. On the first 100,000 zeros the normalized readings at $x=0,\pi,3\pi/2$ are approximately $0.03305788,-0.00000915,-0.00701539$. The sign change concerns the centered bias. The convolution itself remains a nonnegative probability. [Zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

## Substitution counts and prime clocks for the signed spinor

<a id="mirror-arc-octant-spectre-chair-signed-leaf-count"></a>

**Does the concatenated leaf count retain a spinor minus sign in the two hierarchies of §30.9?** `MODEL / ARGUED` Assign each leaf a word in the same elementary rotor and concatenate all leaves of a level. By the [signed one-gate versus two-gate comparison](appendix-g-octant-gate-area.md#mirror-arc-octant-one-two-signed-spinor-witness), if there are $m$ elementary steps, the two calibrated words differ by the central sign $(-1)^m$, and the signed composite rotor is determined by $m\bmod6$. This specifies an additional observable.

In the two-letter Spectre substitution of §30.9, let the column $(s_r,b_r)$ count $S$ metatiles and double-tile Mystic compounds. Its update matrix is $\left(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\right)$. Giving each $S$ one step and each Mystic two steps yields $m_r=s_r+2b_r$. Modulo six the matrix is $\left(\begin{smallmatrix}1&0\\1&1\end{smallmatrix}\right)$, whose $r$th power has lower-left entry $r\bmod6$. From a single $S$ root, $m_r\equiv1+2r\pmod6$. The rotors cycle through $u,u^3,u^5$ and the sign discrepancy persists at every level. From one Mystic root, $m_r\equiv2\pmod6$ and the two signed endpoints agree at every level. For the eight-child chair carrier of §30.9 assign one step per leaf chair. Then $m_r=8^r$, alternating between $2,4$ modulo six for $r\ge1$, and the signed endpoints again agree.

This uses the substitution counts and a specified same-axis step assignment. The central chair's physical orientation, interface contacts, and spatial aperiodicity require further data. Periodicity of the signed readout shows the loss of hierarchical information in this finite observation.

<a id="mirror-arc-octant-cyclic-spin-prime-landau"></a>

**How does a prime clock sample the signed one-gate versus two-gate difference on the zeta zeros?** `MODEL / ARGUED` In the reference-arm instrument for the [signed-spinor witness](appendix-g-octant-gate-area.md#mirror-arc-octant-one-two-signed-spinor-witness), multiply the signal arm by the external complex phase $e^{im\gamma\log P}$, with $P$ a fixed prime and $\gamma$ a positive zeta-zero ordinate. Complexify the real four-component amplitude and keep the reference in the real scalar coordinate. A real unit quaternion $h$ then gives normalized bright intensity $(1+\Re(h)\cos(m\gamma\log P))/2$. Let $D_m$ be the brightness for $S(u^m)$ minus that for $u^{2m}$, and let $\overline D_m(Y)$ average over $0<\gamma\le Y$ with multiplicities. Then
$$
D_1(\gamma)=\tfrac12\cos(\gamma\log P),\qquad
D_3(\gamma)=-\cos(3\gamma\log P),\qquad
\frac{\overline D_3(Y)}{\overline D_1(Y)}\longrightarrow-\frac2P .
$$
The first two formulas use only the quaternion scalar parts and the prescribed phase schedule. With the book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and Landau's explicit formula, for fixed $X=P^m$ one has $\sum_{0<\gamma\le Y}\cos(\gamma\log X)=-Y\log(P)/(2\pi\sqrt{P^m})+o_P(Y)$ for $m=1,3$. The common zero count $N(Y)$ cancels from the two averages, giving the ratio. For clock base $6$ both the base and its cube lack a von Mangoldt term, so both sums divided by the height $Y$ tend to zero.

Over the first 100,000 tabulated positive ordinates the two mean responses for $P=2$ are about $-0.02920885,+0.02922620$, with ratio $-1.00059$. For $P=5$ they are $-0.04290343,+0.01716039$, with ratio $-0.39998$. The ordinate table's error is at most $3\cdot10^{-9}$, changing each cosine by at most $m\log(P)$ times that error. The comparison uses a fixed coherent reference, prime-clock phase schedule, and specified observation weights. [Zero ordinates and precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

## Chirality of labeled spinors and markers on substitution trees

<a id="mirror-arc-octant-four-quaternion-loop-reconstruction"></a>

**How many paths must be composed to detect handedness when the four loop memories carry spinors?** `MODEL / ARGUED` Choose a tree of the [six-vertex history graph](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-free-four-spinor-loop) and base the four fundamental loops at the same vertex. Assign unit quaternions $q_j=s_j+v_j$, with $v_j\in\mathbb R^3$, to the oriented generators. This additional register multiplies on the right in traversal order and reads the normalized spinor trace $\mathrm{Re}\,q$. Once the tree weights are one, a change of reference at the basepoint conjugates all four quaternions together. Four single-loop readings give $s_j$ and six two-loop readings give $v_j\cdot v_k=s_js_k-\mathrm{Re}(q_jq_k)$. The diagonal entries are $1-s_j^2$. This Gram matrix determines the four vectors up to a common orthogonal transformation.

At rank at most two, a reflection on the orthogonal complement of the image span can turn an orientation-reversing isometry into a proper rotation with the same action on the four vectors. At rank three choose $i,j,k$ with nonsingular Gram minor and read one ordered triple. Its trace determines the sign of the volume by
$$
\mathrm{Re}(q_iq_jq_k)=s_is_js_k-s_i v_j\cdot v_k-s_jv_i\cdot v_k-s_kv_i\cdot v_j-\det(v_i,v_j,v_k).
$$
Conjugation by unit quaternions realizes every proper three-dimensional rotation. At most eleven trace readings thus determine the labeled transports up to common conjugation. The Hurwitz unit assignments $(i,j,k,1)$ and $(i,j,-k,1)$ agree in every single- and two-loop real trace, yet the ordered product of the first three is $-1$ in one and $+1$ in the other. A real output port can read this spinor sign after composition. The native endpoint action retains its original definition.

<a id="mirror-arc-octant-width-and-spectre-period"></a>

**What is the least period of the §30.9 Spectre counter, and when does the Chair44 counter stay at zero?** `MODEL / ARGUED` Use the [signed leaf-count step assignment](#mirror-arc-octant-spectre-chair-signed-leaf-count) starting with one $S$. Put $A=\left(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\right)$ and $e=(1,0)^t$. At generation $r$ a $b$-bit unsigned counter stores the residue $m_r=a_r\bmod2^b$ of the integer step count $a_r=(1,2)A^re$. Giving every Chair44 leaf one step yields $8^r\bmod2^b$ in the same width, which stays zero from generation $\lceil b/3\rceil$ onward. The Spectre reading is periodic from generation zero, with least period
$$
p_b=\begin{cases}1,&b=1,\\4,&2\le b\le4,\\2^{b-2},&b\ge5.\end{cases}
$$

Since $A^2=8A-I$, we have $A^4-I=16A(4A-I)$, with quotient congruent to the invertible matrix $A$ modulo two. Repeated squaring gives $A^{4\cdot2^k}=I+2^{4+k}U_k$ with $U_k\equiv A\bmod2$. Indeed squaring $I+2^sU$, subtracting $I$, and dividing by $2^{s+1}$ gives $U+2^{s-1}U^2$. The scalar $(1,2)U_ke$ is odd, so the exact power of two persists in the recorded sequence. Modulo two, $m_r\equiv1$. Modulo four, the integer $a_2=71$ is stored as $m_2=3$, different from $m_0=1$. This mismatch survives modulo eight and sixteen. Each candidate period is a power of two, and the least period divides it. A mismatch between the initial value and the value at half the candidate period rules out every proper divisor. At larger widths this mismatch follows from the exact powers above. A six-bit Spectre counter thus repeats its full sequence every sixteen generations, while the Chair44 reading stays zero from generation two. The observable here is the prescribed leaf counter. A single increment of a six-bit register sends $63$ to $0$. At generation boundaries the Spectre output goes from $63$ at generation fifteen to $1$ at sixteen. Chair44 starts $1,8,0$ and stays zero. The two readings agree only at generation zero. Spatial translational periods require the geometric placements.

## Substitution histories and quinary memory

<a id="mirror-arc-octant-spectre-two-readout-prime-order"></a>

**When do consecutive single-port readings recover both leaf counts of §30.9?** `MODEL / ARGUED` For the [leaf-step reading](#mirror-arc-octant-spectre-chair-signed-leaf-count) write $A=\left(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\right)$, $v_0=e=(1,0)^t$, $v_r=A^re$, $w=(1,2)$ and $m_r=wv_r$. The entries of $v_r$ count single Spectres and double-tile Mystic compounds, respectively. The model supplies $(m_r,m_{r+1})$ modulo the chosen modulus. These consecutive residues give $Ov_r$ for $O=\left(\begin{smallmatrix}1&2\\9&8\end{smallmatrix}\right)$. Its determinant is $-10$, so two generations recover the entire state modulo any integer coprime to ten. Also $e,Ae$ form an integral basis of determinant one, so $A^te=e$ already implies $A^t=I$. For these moduli the scalar sequence starting at one $S$ has least period equal to the order of $A$.

For a prime $p\nmid30$, the two distinct eigenvalues of $A$ are $\alpha=4+\sqrt{15}$ and its inverse. If $15$ is a square in $\mathbb F_p$, the period is the order of $\alpha$ in $\mathbb F_p^\times$, dividing $p-1$. Otherwise Frobenius negates $\sqrt{15}$ and sends $\alpha$ to its inverse. Diagonalizing over the splitting field gives the least period of the modular inventory and of its scalar record as the order of $\alpha$ in either case. In the inert case it belongs to the norm-one subgroup of the quadratic extension, so this period divides $p+1$. Modulo seven the roots are three and five, both of order six. Modulo thirteen the characteristic polynomial is irreducible and $A^3=\left(\begin{smallmatrix}4&1\\11&3\end{smallmatrix}\right)$ and $A^4=\left(\begin{smallmatrix}3&12\\2&4\end{smallmatrix}\right)\bmod13$. Their product is $I$ and $A\ne I\bmod13$, giving period seven. The exceptional observer at five has $wA=-w$ and scalar period two, while $A=-I+N$ with $N^2=0$ and $Ne\ne0$ gives the full state period ten. The residue characteristic thus controls the substitution memory available to this observer.

<a id="mirror-arc-octant-spectre-five-memory-defect"></a>

**Does increasing the base-five precision restore the missing layer of substitution memory?** `MODEL / ARGUED` In the [two-generation leaf observer](#mirror-arc-octant-spectre-two-readout-prime-order), take modulus $5^b$ with $b\ge1$. The full state $A^re$ has least period $2\cdot5^b$, while its scalar output sequence $wA^re$ has least period $2\cdot5^{b-1}$. Over one full state orbit, exactly five states therefore give any chosen infinite forward scalar record arising on the orbit.

Direct powering gives the following certificate modulo $125$.
$$
A^{10}\equiv\begin{pmatrix}71&15\\65&56\end{pmatrix},\qquad
w(A^{10}-I)\equiv(75,0)\pmod {125}.
$$
Put $D_k=A^{10\cdot5^k}-I$. The minimum five-adic valuation in the initial column $D_0e$ is one, while that in the row $wD_0$ is two, with a nonzero first component modulo five after division by twenty-five. All entries of $D_0$ are divisible by five. The binomial expansion gives $D_{k+1}=5D_kV_k$, where $V_k\equiv I\bmod5$ and $V_k$ commutes with $D_k$. Thus the minimum valuation of $D_ke$ is $1+k$, the valuation of $wD_ke$ is $2+k$, and the entire row $wD_k$ is divisible by $5^{2+k}$. At modulus five the full period is ten and the scalar period is two. Since $w(A^2-I)e=70$, two steps fail at modulus twenty-five. At each subsequent lift, multiplying the claimed period by five gives return at all generations, while the exact valuations exclude the preceding period. At modulus twenty-five the full state returns after fifty generations and the single-port record after ten.

<a id="mirror-arc-octant-one-missing-quinary-digit"></a>

**Which extra digit must survive the frame reset to recover the five states with identical readings?** `MODEL / ARGUED` In the [base-five observation window](#mirror-arc-octant-spectre-five-memory-defect), let $q=5^b$ and write the state as $(s,c)$, where $c$ counts Mystic compounds. Consecutive readings $u=s+2c,\ v=9s+8c\bmod q$ satisfy $9u-v=10c\bmod q$. Their common kernel consists exactly of
$$
(\Delta s,\Delta c)=(-2,1)\,k5^{b-1}\pmod q,\qquad 0\le k<5 .
$$
Since $A^2=8A-I$, the first two scalar readings determine every subsequent reading by recurrence. No extension of the single-port record distinguishes these five kernel differences.

Choose the standard representative $0\le c<q$. For $b\ge2$, multiplying $(9u-v)/5$ by the inverse of two modulo $5^{b-1}$ gives the lower $b-1$ digits of $c$. Changing integer representatives of $u,v$ only shifts the quotient by a multiple of $5^{b-1}$. Retaining the most significant digit $\lfloor c/5^{b-1}\rfloor$ across the reset then recovers $c$ and $s=u-2c\bmod q$. For $b=1$ the extra digit is $c$ itself. The orbit periods above give five actual preimages on the specified orbit for each infinite scalar record. An additional tag therefore needs at least five values. One base-five digit attains the bound, or three bits in a fixed-width binary tag.

<a id="mirror-arc-octant-spectre-pell-zero-clock"></a>

**Can the Spectre unfolding supply a single clock calibrated at the classical zeta zeros for all four chords?** `MODEL / ARGUED` Use the expanding eigenvalue $\alpha=4+\sqrt{15}$ of the Spectre substitution matrix. Its other real embedding is $4-\sqrt{15}=\alpha^{-1}$, with norm product one. The substitution comes from the archived §30.9.2 of *Quantum Geometry*. [Original substitution rule](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md#L94)

 Prescribe the four integer rates $h=(1,4,7,10)$. At each positive zero ordinate $\gamma$, apply the known factors $\alpha^{ih_\ell\gamma}$ and record the [total four-step trace](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-rh-phase-recovery) $t(\gamma)$. Each unknown chord phase $z_\ell$ obeys the stronger height-normalized residual identity
$$
\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}
\left(\tfrac14 t(\gamma)\alpha^{-ih_\ell\gamma}-z_\ell\right)=0 .
$$
The integer frequencies of the nine oriented squares are $1,4,7,10,3,3,6,6,0$, and reversing a square negates its frequency. Multiplying by the conjugate reference at chord $\ell$ makes only its forward term constant. Each remaining base is $\alpha^k$ for a nonzero integer $k$. If this power were rational, its two real embeddings would give $\alpha^k=\alpha^{-k}$, contradicting $\alpha>1$. Every nonconstant frequency base and its reciprocal are therefore irrational, with no prime-power term. Under the book's frozen RH, Landau's formula at each fixed real frequency makes its ordinate sum $o(Y)$. Replacing $Y$ by $N(Y)$ in the residual and restoring the signal recovers the four labeled complex phases from one real trace record driven by a single hierarchical clock.

## Reversed frames and ordered spinor paths

<a id="mirror-arc-octant-reversal-frame-classification"></a>

**For how many exchanges of two gate operations can the difference be explained by a change of viewing angle?** `MODEL / ARGUED` Use the [ten native two-step histories](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-ten-replacements-read-backwards) and calibrate both sign triples by one proper three-dimensional rotation. Let $S_i$ keep coordinate $i$ and negate the other two. For each target $(a,b)$ one reversed order retains the original gate. The other nine give $(S_i a,S_j b)$. Across the $640$ ordered histories the counts are as follows.

* In $64$ cases the operators agree in the original frame.
* In $192$ cases the endpoint operator changes and a single $S_i$ exchanges the labels in both directions. These are the three choices $i=j$ per target.
* In $192$ cases a proper frame aligns the original labels to the new ones in one direction. The aligning rotation has order three, so applying it a second time does not complete a two-way exchange.
* The remaining $192$ change the inner product of the two sign triples and admit no common orthogonal frame alignment.

For $i\ne j$, a two-way exchange would require a half-turn axis parallel to the two nonzero sums $a+S_i a$ and $b+S_j b$, which lie on the different axes $i,j$. For one-way alignment the Gram condition reduces to $a_ib_i+a_jb_j=0$. It implies that $a,b$ are nonparallel. Replace $b,S_jb$ by their negatives together if necessary so that the four points have the same sign product and lie in one regular tetrahedron. Its twelve proper symmetries act freely and transitively on the twelve directed edges. A unique aligning rotation therefore exists. It is neither the identity nor of order two, so it has order three. Sixteen targets have $a=\pm b$ and admit no one-way alignment for different axes. Each of the other forty-eight gives four ordered unequal-axis choices satisfying the Gram condition. With independent left and right frames, $S_i,S_j$ align all nine targets. Using the same spatial frame on both sides is thus a testable observer constraint.

<a id="mirror-arc-octant-spinor-lift-of-frame-exchange"></a>

**When can a single change of reference exchange two labeled loops throughout every concatenation?** `MODEL / ARGUED` In the [spinor memory model](#mirror-arc-octant-four-quaternion-loop-reconstruction), give the loops noncommuting unit quaternions $U=s+\mathbf u$ and $V=t+\mathbf v$. A simultaneous exchange requires $J U J^{-1}=V$ and $J V J^{-1}=U$. Conjugation preserves the real part, so $s=t$ is necessary. Conversely, when $s=t$, the imaginary parts have equal length and are nonparallel. The unique proper rotation interchanging them is the half-turn about $\mathbf u+\mathbf v$. It fixes their sum, reverses their difference, and reverses their cross product, which determines the rotation on a basis. The two unit quaternion lifts are
$$
J=\pm\frac{\mathbf u+\mathbf v}{\|\mathbf u+\mathbf v\|},\qquad J^2=-1 .
$$
This change of reference interchanges the two labels in any word. Two exchanges restore the reference frame. A reference arm carrying the same chosen lift twice retains the central minus sign and returns to $+1$ after four exchanges.

For rational $U,V$, conjugation by the unnormalized pure quaternion $\mathbf u+\mathbf v$ already defines a rational orthogonal matrix. Its unit lift is rational exactly when $\|\mathbf u+\mathbf v\|^2$ is a rational square, as follows by dividing any nonzero coordinate by its normalized value. For $U=i,V=j$ the squared norm is two. The matrix is rational and both unit lifts contain $\sqrt2$. For $U=(1+i+j+k)/2$ and $V=(1+i-j-k)/2$, the squared norm is one and $J=i$ is a Hurwitz unit lift. Both assignments belong to the additional spinor memory used here. The shared calculation with §30.8.3 of *Quantum Geometry* is the fixed-axis sign after two and four same-sense half-turns, $-1$ and $+1$ respectively. [Fixed-axis closure](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md?plain=1#L179)

<a id="mirror-arc-octant-ordered-spinor-path-readout"></a>

**Can an observer tell that two loops were interchanged by recording both the forward and reversed paths?** `MODEL / ARGUED` Take two loops with a common basepoint in the [quaternion history register](#mirror-arc-octant-four-quaternion-loop-reconstruction). Assign each loop a fixed duration and multiply its transport on the right in traversal order. Write the transports as $U=u_0+\mathbf u$ and $V=v_0+\mathbf v$. Both orders have the same starting point, endpoint, and scheduled duration. Their real traces satisfy $\mathrm{Re}(UV)=\mathrm{Re}(VU)$. Traversing a path in reverse inverts its transport and also preserves the real part. Introduce a phase-locked unit reference arm $W=w_0+\mathbf w$ with bright intensity $I_W(Q)=\|W+Q\|^2/4$. Then
$$
I_W(UV)-I_W(VU)=\mathbf w\cdot(\mathbf u\times\mathbf v).
$$
Indeed $UV-VU=2\mathbf u\times\mathbf v$ and $I_W(Q)=(1+\mathrm{Re}(\bar W Q))/2$. The largest absolute difference over all unit references is $\|\mathbf u\times\mathbf v\|$. With $U=i,V=j,W=k$, the two readings are exactly one and zero.

A fixed collection of references detects every noncommuting pair of unit quaternions precisely when its imaginary parts span three-space, requiring at least three references. For a proper span choose orthogonal pure imaginary units whose cross product is normal to that span. Every reference in it misses the exchange. Conversely, the three references $i,j,k$ return the three coordinates of the cross product as intensity differences. This specifies the observable directions for this measurement, with elapsed time supplied by the chosen schedule.

## Distinguishing native gates with a finite number of calls

<a id="mirror-arc-octant-three-uses-all-native-labels"></a>

**How many calls to one unknown fixed native gate are needed to report its full 64-way address without error?** `MODEL / ARGUED` Use ordinary black-box gate calls with arbitrary finite reference, known controls, and measurements. The same unknown gate acts on each call. Perfect identification of every label takes exactly three calls, which can be parallel. Prepare two payloads in the [state reading both sign products](appendix-g-native-phase-readouts.md#mirror-arc-octant-entangled-two-midpoint-payloads). Prepare a third payload with its reference in $\Omega$. The two bits specify a sixteen-gate orthonormal basis. Measuring the third output in that basis identifies the gate. If the entire device can also be idle, the first two payloads supply a separate idle label.

The two-call lower bound comes from the dimension spanned by the gate coefficients. Each matrix entry depends bilinearly on the rotor coordinates $u_a,u_b$. Hence the vector of two-copy gate coefficients is a fixed linear image of $u_a^{\otimes2}\otimes u_b^{\otimes2}$. On one side, each sign product gives four mutually orthogonal $u_a^{\otimes2}$. All cross inner products between opposite sign products equal $1/4$. The normalized sums of the two bases coincide since each is the vectorized identity divided by two. The three-dimensional complements of this sum in the respective spans are mutually orthogonal. Thus the eight one-sided quadratic vectors span dimension seven and both sides together span at most $7^2=49$.

Even with interleaved controls, the coordinates of each purified final state are homogeneous degree-two polynomials in the unknown gate entries. The control operations and references only change the fixed coefficients. All sixty-four output states thus span at most forty-nine dimensions, which cannot support sixty-four orthogonal rays. A protocol stopping early can send the remaining call to a spare payload and retain the auxiliary systems. The count applies to ordinary calls to the same fixed gate.

<a id="mirror-arc-octant-two-call-optimal-gate-label"></a>

**If only two calls are available and a full gate label must be guessed, what is the best success probability?** `MODEL / ARGUED` With [ordinary calls to the same unknown gate](#mirror-arc-octant-three-uses-all-native-labels), all two-call outputs span dimension at most forty-nine. Compressing any discrimination measurement to their span gives an average success probability at most $49/64$ for uniform labels. One experiment attains this value separately at every label.

Use the orthonormal basis $\operatorname{vec}(K_{s,t})/2$ of the two payloads for $s,t\in\{1,i,j,k\}$, where $K_{s,t}q=sq\bar t$. In these coordinates $H_{a,b}^{\otimes2}$ acts on the two indices by $D_a=1\oplus R_a$ and $D_b=1\oplus R_b$ respectively, with $R_a:v\mapsto u_a v\bar u_a$ on three-space. On each index purify the diagonal state $\mathrm{diag}(1,2,2,2)/7$ using a reference, and take the product of these purifications. The eight one-sided outputs $\phi_a$ have inner products $(1+2\,\mathrm{tr}(R_a^tR_c))/7$. The rotation trace is $4\langle u_a,u_c\rangle^2-1$. The inner products are thus one for equal labels, $-1/7$ for distinct labels of equal sign product, and $1/7$ for opposite sign products.

Writing $s_a=\prod_i a_i$, their Gram matrix is $G=(8I-ss^t)/7$, whose seven nonzero eigenvalues are all $8/7$. Hence the positive operators $(7/8)|\phi_a\rangle\langle\phi_a|$ sum to the identity on the output span and give success $7/8$ for each one-sided label. Their product measurement gives exactly $49/64$, attaining the uniform-prior and worst-label bounds. The optimal full-address success probabilities at one, two, and three calls are consequently $1/4,49/64,1$.

## Semilinear reuse and divisibility across Klein throats

<a id="mirror-arc-octant-semilinear-klein-throat"></a>

**How much spin history can one complex channel carry if the Klein throat reverses the orientation of the phase chart?** `MODEL / ARGUED` Give an oriented octant loop phase $\xi=e^{i\pi/4}$ and let the transverse translation $A$ multiply by $\xi$. The earlier [two-channel construction](#mirror-arc-klein-octant-two-channel-minimality) uses complex-linear seam maps. Now allow conjugation when changing to the oppositely oriented chart. For any real $\beta$, the one-channel seam $S_\beta(z)=e^{i\beta}\bar z$ satisfies $S_\beta A S_\beta^{-1}=A^{-1}$. This retains the translation direction and octant phase, with $S_\beta^2=I$. The Klein relation alone therefore leaves open the sign acquired on two crossings of the same seam. [Closed paths in §30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md?plain=1#L179)

Suppose the square of a single antiunitary seam $S$ acts as a scalar $\lambda I$ throughout a finite-dimensional complex fiber. Antilinearity gives $S S^2=\bar\lambda S$, whereas $S^2S=\lambda S$. Equality and norm preservation force $\lambda=\pm1$. Writing $S=UC$ with $U$ unitary and $C$ coordinatewise conjugation gives $\det S^2=\det(U\bar U)=1$. Thus $\lambda=-1$ requires even complex dimension. The smallest example takes $S(z_1,z_2)=(-\bar z_2,\bar z_1)$ and $A=\xi I$ in two dimensions. Here $S^2=-I$ and $S^4=I$. Two and four crossings have the same projective endpoint. Interference with an equally weighted, in-phase identity reference gives respective bright-port probabilities $0$ and $1$.

An experiment testing this dimension bound must reuse the same seam. Two different one-channel changes of chart already give $S_\pi S_0=-I$, although each squares to $I$. Reading $S_0^2$, $S_\pi^2$ and $S_\pi S_0$ against a common reference identifies the last sign as a relative phase between the seams. Here antilinearity specifies the chart transition. The even closed transports compared with the reference are complex-linear.

<a id="mirror-arc-octant-finite-projective-equivalence-tests"></a>

**How many rational windows certify equivalence of all real projective midpoint observations in eight coordinates?** `MODEL / ARGUED` Fix two routes with a common signed terminal operator in the absence of intervention. Let $T$ be the real orthogonal map from the first midpoint to the second. For each test prepare a known rational unit vector $v$ at the first midpoint. On both routes use the same fresh binary pointer for the Lüders projection onto $\mathbb R v$ and recombine at a balanced in-phase port. Put $P=vv^\mathsf{t}$ and $Q=T^\mathsf{t}PT$. Recombining each pair of matched pointer outcomes gives

$$
P_+(v)=\tfrac14\big(\|(P+Q)v\|^2+\|(2I-P-Q)v\|^2\big) =\tfrac12\big(1+(v^\mathsf{t}Tv)^2\big).
$$

Unit brightness thus tests exactly $Tv=\pm v$. These are ideal probabilities with a common pointer phase convention across the two routes. [Signed seam and phase reference](#mirror-arc-octant-semilinear-klein-throat)

For known $\det T=1$, **seven** such windows are necessary and sufficient. Take $v_1=e_1$ and $v_j=(3e_1+4e_j)/5$ for $2\le j\le7$. They are independent and all pairwise inner products are positive. If all tests give unit brightness, preservation of the inner products forces all seven signs to agree, say at $\varepsilon$. Let $\delta$ be the sign on the one-dimensional orthogonal complement. Then $\varepsilon^7\delta=1$ implies $\delta=\varepsilon$, so $T=\pm I$. For fewer than seven fixed probes, choose a two-dimensional plane in their orthogonal complement. Set $T=-I$ there and $T=I$ on the rest of the space. This nonscalar orientation-preserving map passes every test. For rational probes a rational plane and its rational orthogonal projector suffice.

If one knows only $T\in O(8)$, adding $v_8=(3e_1+4e_8)/5$ gives eight sufficient windows. With seven or fewer one can reflect an untested orthogonal direction while fixing all probes, so eight are necessary. In either test class, passing all windows makes every real projective midpoint observation equivalent. Distinguishing $+I$ from $-I$ also requires a phase reference for the relative midpoint transport. Finite trial counts estimate the probabilities and introduce sampling error.

For any sub-threshold rational probe list, stack its row vectors and row-reduce over the rationals. Form $U$ from independent rational columns of the resulting kernel, two for the orientation-preserving counterexample and one for unknown orientation. Then $T=I-2U(U^\mathsf{t}U)^{-1}U^\mathsf{t}$ explicitly fixes all probes. The lower bound also covers deterministic adaptive choices from ideal brightness readings. List the probes on the all-bright branch for $T=I$ and construct the alternative $T$ from that list. Every brightness, ensuing choice and decision is identical. The operation counted here is the specified single-line preparation and brightness test.

<a id="mirror-arc-octant-sharp-seven-window-stability"></a>

**If all seven windows are nearly bright, how far can an unmeasured direction move?** `MODEL / ARGUED` For the [seven rational probes](#mirror-arc-octant-finite-projective-equivalence-tests) take $T\in SO(8)$. Write $\epsilon=\max_j(1-P_+(v_j))$ and measure projective transport error in operator norm by $d(T)=\min_{\sigma=\pm1}\|T-\sigma I\|$. For $0\le a\le1/2$ the sharp global bound is

$$
\sup_{\epsilon\le a}d(T)=\min\{2,\ 5\delta\},\qquad
\delta=\sqrt{2(1-\sqrt{1-2a})}.
$$

If $5\delta\le2$, each probe has a sign with $\|Tv_j-\sigma_jv_j\|\le\delta$. Opposite signs for $v_1,v_j$ would imply $2|\langle v_1,v_j\rangle|\le2\delta$ by preservation of the inner product and two triangle estimates for unit vectors. Their overlap is $3/5$ and $\delta\le2/5$, so all seven signs coincide at some $\sigma$.

Put $D=(T-\sigma I)^\mathsf{t}(T-\sigma I)$. If $D\ne0$, its top eigenvalue has multiplicity at least two. Indeed $\sigma T\in SO(8)$ has conjugate nonreal eigenvalues and even multiplicity at $-1$. The top eigenspace thus contains a unit vector $u\perp e_8$. Write $t=\max_j|\langle v_j,u\rangle|$. Since $e_j=(5v_j-3v_1)/4$ for $2\le j\le7$, the absolute values of the first seven coordinates of $u$ are bounded by $t,2t,\ldots,2t$. Thus $1\le25t^2$. For a maximizing probe we get $\delta^2\ge v_j^\mathsf{t}Dv_j\ge\|T-\sigma I\|^2/25$. The universal distance bound is two.

A single plane rotation attains the bound. The vector $u=(1,-2,-2,-2,-2,-2,-2,0)/5$ has absolute overlap $1/5$ with every probe. Rotate only in $\operatorname{span}(u,e_8)$, fixing its orthogonal complement. Writing $d=\|T-I\|$ gives $0\le d\le2$, $\|T+I\|=2$, and $v_j^\mathsf{t}Tv_j=1-d^2/50$ on all seven probes. This realizes $d=5\delta$ up to $a=48/625$, after which a half-turn already gives $d=2$. Among all transports for which every one of the seven ideal bright-port deficits is at most $a$, this is the largest possible projective operator error.

<a id="mirror-arc-octant-isotropic-rational-random-windows"></a>

**How can rational probes detect a rotation with equal probability in every two-plane?** `MODEL / ARGUED` In the [eight-dimensional line-window experiment](#mirror-arc-octant-finite-projective-equivalence-tests), let the relative transport $T$ rotate through $\theta$ on an unknown plane $W$ and fix its orthogonal complement. On each independent trial choose a rational unit probe $v$ and register whether the balanced recombiner returns the dark port. With probability $1/15$ choose a coordinate axis uniformly. With probability $14/15$ choose four distinct coordinates uniformly, give them independent signs $\pm1/2$, and set the other coordinates to zero. Every probe in this distribution is a rational unit vector.

Write $p=\|\Pi_Wv\|^2$. This distribution matches the second and fourth moments of a uniform real unit vector. Each coordinate second moment is $1/8$. Sign symmetry kills mixed moments containing an odd exponent. The axis and four-coordinate branches respectively give $\mathbb E v_i^4=1/8,1/32$ and, for $i\ne j$, $\mathbb E v_i^2v_j^2=0,3/224$. The mixture gives $3/80,1/80$. Thus for every rank-two orthogonal projector, $\mathbb Ep=2/8$ and $\mathbb E p^2=((\operatorname{tr}\Pi_W)^2+2\operatorname{tr}\Pi_W^2)/80=1/10$. From $v^\mathsf{t}Tv=1-(1-\cos\theta)p$, every plane has the same one-shot dark probability

$$
\mu(d)=\frac{d^2}{8}-\frac{d^4}{80},\qquad d=\|T-I\|=2|\sin(\theta/2)|.
$$

This is the optimal worst-plane detection probability for single-line probes at fixed rotation angle. For any probe distribution, additionally average $W$ over the rotation-invariant law on planes. Every fixed unit probe then gives the same moments of $p,p^2$ above, so the plane-averaged dark probability must equal $\mu(d)$. Some plane has probability at most this value. The given rational distribution attains equality on every plane. On one fixed plane, independently redrawing the probe and preparing a fresh payload with noiseless readout gives probability $(1-\mu(d))^n$ of no dark event in $n$ trials. A half-turn gives $d=2$, $\mu=3/10$, and nine trials have miss probability $(7/10)^9<5\%$. The identity transport produces no dark events.

<a id="mirror-arc-octant-120-equal-window-code"></a>

**How can equal-weight six-bit cell addresses sample rational windows with no directional bias?** `MODEL / ARGUED` Use the coordinate alphabet of the [fourth-moment probes](#mirror-arc-octant-isotropic-rational-random-windows). A probe is a coordinate axis or a line supported on four coordinates with entries $\pm1/2$. An equal-weight table has exactly 120 entries in the following construction. Label the eight coordinates by $\mathbb F_2^3$ and include all eight coordinate axes. For every nonzero $n\in\mathbb F_2^3$ and $b=0,1$, take the four-point plane $n\cdot x=b$. On each plane include all eight projective sign choices, identifying opposite overall signs. This gives $8+14\cdot8=120$ lines. Each point lies on seven planes and any two points lie together on three, since $n$ must be nonzero and orthogonal to their difference. Thus $\mathbb E v_i^4=(1+7\cdot8/16)/120=3/80$ and $\mathbb E v_i^2v_j^2=(3\cdot8/16)/120=1/80$ for $i\ne j$. The second and fourth moments with an odd coordinate exponent vanish by sign averaging, and each coordinate second moment is $1/8$.

Any equal-weight table in this alphabet that reproduces the uniform sphere's second and fourth moments has length $M$ divisible by 120. Let $a_i$ count appearances of axis $i$ and $b_i$ count the remaining probes containing coordinate $i$. The two moment equations $a_i+b_i/4=M/8$ and $a_i+b_i/16=3M/80$ force $a_i=M/120$. The table above is therefore shortest. A single uniform selection among 64 gates cannot match these moments using this probe alphabet.

Suppose each throat supplies an independent uniform base-64 digit and the next frame can continue an unfinished address. No fixed cap $n$ gives an exact uniform selection among 120 labels, since $120\nmid64^n$. Allowing variable length, the least mean number of frames is $8207/4095$. For any exact sampling tree, extend stopped prefixes to depth $n$. Each output then occupies at most $\lfloor64^n/120\rfloor$ addresses, giving survival probability at least $(64^n\bmod120)/64^n$. All depth bounds can be attained at once. Start with one unassigned state, read a digit, allocate each complete group of 120 equal-weight children bijectively to the outputs, and carry the remainder forward. The numbers of unassigned states after depths $1,2,3,4,\ldots$ alternate as $64,16,64,16,\ldots$. Summing survival probabilities from depth zero gives $1+(4096+16)/4095=8207/4095$, and this sampler stops almost surely. The mean counts frames used to choose a direction. Payload preparation and detection have separate costs.

<a id="mirror-arc-octant-zero-clock-rational-frame-selector"></a>

**Can the classical zeros drive the six-bit address selector, with the actual stopping ticks checked from the table?** `MODEL / ARGUED` For each positive zero ordinate $\gamma$ take $u_\gamma=\{\gamma\log2/(2\pi)\}\in[0,1)$ and read its standard base-64 digits using half-open intervals. Address the [equal-weight 120-probe table](#mirror-arc-octant-120-equal-window-code). Start with residual state $v=0,r=1$. For each digit $b$ set $v\leftarrow64v+b$, $K=64r$ and $A=120\lfloor K/120\rfloor$. If $v<A$, return $v\bmod120$ and stop. Otherwise set $v\leftarrow v-A,\ r\leftarrow K-A$ and continue. With this ordering all inputs surviving tick $n$ lie in the top interval $[1-r_n/64^n,1)$ with $r_n=64^n\bmod120$. Its length tends to zero, so every $u<1$ eventually stops.

By the book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh), the fixed-frequency Landau formula makes the count average of $e^{ik\gamma\log2}$ tend to zero for each nonzero integer $k$, sampling positive ordinates with multiplicity. Hence the $u_\gamma$ are equidistributed, and each finite prefix or finite-horizon stopping event has limiting frequency given by its interval length. At tick $n$ each label has been assigned exactly $\lfloor64^n/120\rfloor$ of the base-64 addresses. Bounding the remainder by the surviving interval and sending $n$ to infinity gives each eventual output frequency $1/120$. The mean cost truncated at a fixed cap converges as well. Removing the cap after that limit gives the uniform model's $8207/4095$. Direct convergence of the empirical **uncapped** mean would also require controlling its contribution on very short tail intervals. Equidistribution alone gives the corresponding lower limit bound.

`CERT / NUM` Enclose the first $100000$ positive ordinates of Odlyzko's table with input radii $3\cdot10^{-9}$. On each tick use interval arithmetic to multiply by 64, take the integer part and pass the fraction forward. The stopping counts at ticks $2,3,4$ are $99783,204,13$, giving exact sample mean $2.00230$ ticks. Two second-tick labels remain ambiguous at the stated input precision. With one-based table indices, entry $25961$ gives two-digit integer $551$ or $552$, and entry $80110$ gives $854$ or $855$. All four integers are below $4080$, so the stopping ticks are determined. The respective possible zero-based outputs are $\{71,72\}$ and $\{14,15\}$. The finite-precision data thus certify the cost while preserving the ambiguity of those two addresses. [Zero table and stated accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) [128-bit replay](https://github.com/the-omega-institute/trureturing-books/pull/6921#issuecomment-7387858523)

<a id="mirror-arc-octant-fejer-selector-landau-deficit"></a>

**Why are fewer zeros waiting for another throat after the second frame, and how can the sign be tested?** `MODEL / ARGUED` For the [six-bit selector on the zero clock](#mirror-arc-octant-zero-clock-rational-frame-selector), survival beyond tick $n$ corresponds to the phase interval $I_h=[1-h,1)$, where $h=(64^n\bmod120)/64^n$ and $h=1/256$ at tick two. Give the instrument response $F_{K,h}$ by convolving the interval indicator with the periodic Fejér kernel of unit integral, retaining frequencies $|m|\le K$ with weights $1-|m|/(K+1)$. It takes values in $[0,1]$ and has mean $h$. With $u_\gamma=\{\gamma\log2/(2\pi)\}$ form $D_K(Y)=Y^{-1}\sum_{0<\gamma\le Y}(F_{K,h}(u_\gamma)-h)$, counting multiplicity.

Fix $K$ first. The real cosine coefficient for $m>0$ is $(1-m/(K+1))\sin(2\pi mh)/(\pi m)$, and the height main term of the sine vanishes. The book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and Landau's formula at $2^m$ give $\lim_{Y\to\infty}Y^{-1}\sum\cos(m\gamma\log2)=-(\log2)2^{-m/2}/(2\pi)$. Now send $K$ to infinity. The geometric factor gives absolute convergence of the limiting frequency sum. Put $r=2^{-1/2}$ and take the imaginary part of $-\log(1-r e^{2\pi ih})$ to obtain

$$
\lim_{K\to\infty}\lim_{Y\to\infty}D_K(Y)
=-\frac{\log2}{2\pi^2}\arctan\!\frac{r\sin(2\pi h)}{1-r\cos(2\pi h)} .
$$

For $0<h<1/2$ this iterated smoothed drift is strictly negative. Its sign tests the combined contribution of the powers of two. Taking a height main term directly for the sharp indicator would involve a different limiting assertion. [Distribution of zero phases](https://www.ford126.web.illinois.edu/wwwpapers/fz.pdf)

For $h=1/256$ the formula gives approximately $-0.00207656$. With fixed bandwidth $K=16$ the limit is approximately $-0.00166188$.

`CERT / NUM` On Odlyzko's first $100000$ positive ordinates, dividing by the last ordinate, the same smoothed reading lies between $-0.00165517$ and $-0.00165515$. To reproduce it put $w_m=1-m/17$ and use cosine coefficients $w_m\sin(2\pi mh)/(\pi m)$ and sine coefficients $-w_m(1-\cos(2\pi mh))/(\pi m)$. Enclose each tabulated ordinate with radius $3\cdot10^{-9}$ or propagate that input uncertainty using an absolute derivative bound. [128-bit replay](https://github.com/the-omega-institute/trureturing-books/pull/6921#issuecomment-7387858523)

<a id="mirror-arc-octant-selector-calibration-all-depths"></a>

**Can one observer phase calibration remove the Landau deficit at every throat depth?** `MODEL / ARGUED` Use the [reading that sends zero height to infinity before Fejér bandwidth](#mirror-arc-octant-fejer-selector-landau-deficit). Write $r=2^{-1/2}$ and $P_r(t)=(1-r^2)/(1-2r\cos(2\pi t)+r^2)$. Move the right endpoint of a tail window of length $h$ from zero to phase $t$. Its height drift integrates the density $g=-(\log2)(P_r-1)/(2\pi)$ over the circular interval $[t-h,t]$. For $0<h<1$ the integral vanishes exactly when

$$
\cos(2\pi t-\pi h)=r\cos(\pi h).
$$

Integrating the Fourier series shows that the phase angle comes from $(1-r e^{2\pi i(t-h)})(1-r e^{-2\pi it})$. Its imaginary part is $2r\sin(\pi h)[\cos(2\pi t-\pi h)-r\cos(\pi h)]$, and when it vanishes the real part is $1-r^2>0$. One shift can calibrate any one nontrivial depth. If the same $t$ cancels two different widths in $0<h<1/2$, expanding and dividing by $\cos(\pi h)$ gives $\cos(2\pi t)+\sin(2\pi t)\tan(\pi h)=r$. This forces both $\sin(2\pi t)=0$ and $\cos(2\pi t)=r$, incompatible with $0<r<1$.

More generally draw a calibration endpoint $t$ from a fixed depth-independent probability measure $\mu$. To cancel the height drifts **exactly** at all six-bit tail widths $h_n=(64^n\bmod120)/64^n$, the law $\mu$ must be uniform on the circle. Indeed $\int\int_{t-h}^t g(x)\,dx\,d\mu(t)$ is real analytic in $h$ by geometric Fourier decay. The distinct positive widths $h_n$ accumulate at zero, so vanishing on them forces identically zero drift. Differentiation gives $\int g(t-h)d\mu(t)=0$. Every nonzero Fourier coefficient of $g$ is nonzero, so every nonconstant coefficient of $\mu$ vanishes. Density of trigonometric polynomials identifies the uniform law. Uniform shifting also gives a sharp-window acceptance probability of exactly $h$ at each fixed zero.

Finite calibrations give a quantitative approximation. With equal weights on $L$ equally spaced phases only multiples of $L$ survive. Thus any tail of length $h$ has $|\text{drift}|\le(\log2/\pi)\,h\,r^L/(1-r^L)$, giving $(\log2/\pi)h/(2^{32}-1)$ at $L=64$. These 64 settings calibrate an external clock. Synthesis by a particular gate inventory would require a specified clock interface.

<a id="mirror-arc-octant-indexed-zero-window-anisotropy"></a>

**What weights do the first hundred thousand zeros actually give the observation planes?** `MODEL / ARGUED` Resolve the two table entries straddling labels in the [base-64 selector](#mirror-arc-octant-zero-clock-rational-frame-selector) by computing their indexed zeros directly with FLINT.

`CERT / NUM` At 128-bit precision let $t_n=4096\{\gamma_n\log2/(2\pi)\}$. Outward enclosures give $551.99999900516<t_{25961}<551.99999900518$ and $854.99999975362<t_{80110}<854.99999975365$. The two-digit integers are therefore $551,854$, yielding labels $71,14$ modulo 120. Substituting these two entries and retaining the original table intervals elsewhere fixes all hundred thousand labels. Their multiplicities range from $743$ to $951$. [Rigorous indexed zero enclosures](https://flintlib.org/doc/acb_dirichlet/index.html#zeros-of-the-riemann-zeta-function) [128-bit replay](https://github.com/the-omega-institute/trureturing-books/pull/6921#issuecomment-7387858523)

`MODEL / ARGUED` Assign the first eight labels to the axes $0,\ldots,7$, then order the four-point planes $n\cdot x=b$ by the integer value $n=1,\ldots,7$ of the three-bit normal and then by $b=0,1$, using the dot product modulo two. Each support occupies eight consecutive sign labels. Their internal order has no effect in the coordinate-plane experiment below. For a half-turn in $W_{ij}$ a probe $v$ gives dark probability $2p(1-p)$, with $p=v_i^2+v_j^2$.

`CERT / NUM` Weighting by the actual label counts gives a minimum over the 28 coordinate planes of $59863/200000=0.299315$ at $(1,7)$ and a maximum of $12059/40000=0.301475$ at $(0,5)$. Equal weighting gives $3/10$ for every plane. These values are mean Born probabilities for a deterministic address schedule. Actual detector counts introduce sampling fluctuations. [128-bit replay](https://github.com/the-omega-institute/trureturing-books/pull/6921#issuecomment-7387858523)

`MODEL / ARGUED` Now fix one coordinate plane but allow the same multiplicities to be reassigned to the 120 probes. Each coordinate belongs to seven four-point supports and a pair belongs to three. Exactly 24 probes score $1/2$, 64 score $3/8$, and the other 32 score zero. Sort the counts as $h_1\le\cdots\le h_{120}$ and the scores as $f_j$ in increasing order. The rearrangement inequality gives the minimum and maximum weighted probabilities over label permutations as $\sum h_{121-j}f_j/10^5$ and $\sum h_jf_j/10^5$.

`CERT / NUM` The two numerical extrema are $235099/800000=0.29387375$ and $24469/80000=0.3058625$. The preceding 28 values use the prescribed calibration. These extrema quantify how much a change of calibration can alter the reading. [128-bit replay](https://github.com/the-omega-institute/trureturing-books/pull/6921#issuecomment-7387858523)

<a id="mirror-arc-octant-native-paired-gate-address-stability"></a>

**If each quaternion channel takes a legal six-bit gate, does their joint action preserve all 120 rational observation directions?** `MODEL / ARGUED` Split the [eight coordinates](#mirror-arc-octant-120-equal-window-code) by their high bit into two quaternion blocks, with low indices $0,1,2,3$ standing for $1,i,j,k$. Of the projective lines, 24 lie within a block, giving the twelve Hurwitz unit lines in each. The other 96 meet both blocks in two nonzero entries $\pm1/2$ apiece. The exclusive-or of the two low indices must be the same $d=1,2,3$ in both blocks. This is the affine-plane condition that the four three-bit addresses sum to zero bitwise. For each $d$ there are two choices of support per block and eight projective signs, giving 32 lines.

For a native gate $H_{a,b}:q\mapsto u_aq\bar u_b$ with $u_a=(1+a_1i+a_2j+a_3k)/2$, set $p_a=a_1a_2a_3$ and order the support classes cyclically as $(1,2,3)$. The gate shifts the class by $(p_a+p_b)/2$ steps. The following finite multiplication verifies the rule. For each $a,b\in\{\pm1\}^3$, each of the six pairs $x<y$, and each choice of signs $\epsilon,\eta$, compute $u_a(\epsilon e_x+\eta e_y)\bar u_b$. The two nonzero entries are $\pm1$ and the exclusive-or of their indices gives the output class. Grouped by $(p_a,p_b)=(-,-),(-,+),(+,-),(+,+)$, the outputs on inputs $1,2,3$ are respectively $(3,1,2),(1,2,3),(1,2,3),(2,3,1)$. Thus 32 of the 64 gates give zero shift and 16 give each of the two nonzero shifts.

With one gate per block, every pure-block line stays in the table. All cross-block lines remain if the shifts agree and all leave if they differ. Exactly $32^2+16^2+16^2=1536$ of the $64^2=4096$ ordered pairs preserve the whole table. Each of the other 2560 pairs still preserves the 24 pure-block lines as a set. For gates drawn uniformly and independently on both blocks at every tick, start with any cross-block line. The relative shift on the cyclic group of order three has one-step law $(3/8,5/16,5/16)$ and both nonconstant Fourier eigenvalues are $1/16$. At tick $n$ the probability of being back in the table is $(1+2\cdot16^{-n})/3$. The probability of remaining in it at every intermediate tick through $n$ is $(3/8)^n$. The two readings distinguish endpoint return from staying in the catalogue along the entire path. Membership refers to the finite probe table. Each step itself remains a well-defined rational orthogonal transport.

<a id="mirror-arc-octant-native-double-step-address-invariant"></a>

**When one and two native gates give exactly the same signed endpoint, what information must also agree at the midpoint?** `MODEL / ARGUED` In the [two-quaternion-block membership experiment](#mirror-arc-octant-native-paired-gate-address-stability), fix a target gate in each block with matching cyclic shifts. Each block may apply its target in one step or use any ordered two-gate word with exactly the same signed endpoint. Write $\sigma\in\mathbb Z/3$ for the one-gate support shift. In every such factorization **both component gates have shift $-\sigma$**. For any independent choices of the two factorizations, every cross-block input line from the 120-line table is still in that table at the midpoint and reaches the same endpoint. The direct schedule may idle before the midpoint to share the laboratory clock. This gives equivalence for table membership and terminal transport.

An exact one-block computation verifies the shift rule. Number sign triples lexicographically from zero with $-1<+1$ and number gates as $8a+b$. Try all $64^2$ gate words. For $(L_1,R_1)$ followed by $(L_2,R_2)$ compare $(L_2L_1,R_2R_1)$ with the target pair, allowing a simultaneous negation. Exactly ten match each target. Counting first gates by shifts $0,+1,-1$ gives respectively $(10,0,0),(0,0,10),(0,10,0)$ for targets with shift $0,+1,-1$. Shifts add modulo three, which determines the second shift as well. The computation uses rational quaternion multiplication.

Resolving the actual midpoint line supplies a different observation. Use target 63 in both blocks and start at $v=(1,1,0,0,1,1,0,0)/2$. The ten possible first gate indices above are $0,27,29,30,43,45,46,51,53,54$. Apply independent choices to the two blocks of $v$ and identify only a common overall sign. The 100 two-step histories give 28 distinct midpoint lines. Of these, $14,8,5,1$ lines occur respectively $2,4,6,10$ times, and none equals the idle line. A binary projection onto the idle line passes with probability $1/4$ for 68 histories and zero for the other 32, giving an equal-weight average of $17/100$. The idle route passes with probability one. The coarse membership test accepts every history, while this finer cut distinguishes the routes quantitatively in the same apparatus.

<a id="mirror-arc-octant-reused-window-golden-tilt"></a>

**How can a golden slope appear when a single observation treats every plane orientation equally?** `MODEL / ARGUED` Draw a label from the [120 equally weighted rational lines](#mirror-arc-octant-120-equal-window-code). Use independently prepared payloads for two dark-port measurements of the same half-turn plane $W$. Conditional on a probe $v$, one shot has dark probability $f=2p(1-p)$ with $p=\|\Pi_Wv\|^2$. Independently redrawing the label between shots gives double-dark probability $(3/10)^2$ for every plane. Reusing the same label instead gives $\mathbb E f^2$. This distinguishes orientations of one plane relative to the finite observation table.

Take $W=\operatorname{span}(c e_0+s e_1,e_2)$, $c^2+s^2=1$, and put $z=c^2s^2$. The table's even sixth moments for exponent patterns $6$, $4+2$, and $2+2+2$ are $1/64,1/320,1/960$, respectively. The counts use seven supports per point, three per pair and exactly one per distinct triple. These match the uniform real sphere, so $\mathbb E p^2=1/10$ and $\mathbb E p^3=1/20$. In $4p^2(1-p)^2$ the first two terms then cancel, giving $\mathbb E f^2=4\mathbb E p^4$. Write $p=(cv_0+sv_1)^2+v_2^2$. After odd exponents cancel, the required eighth moments for $8$, $6+2$, $4+4$, and $4+2+2$ are $13/1280,1/1280,1/1280,1/3840$, respectively. Substitution gives

$$
\Pr(\text{both dark}\mid\text{same label})=\frac18-\frac{z}{20}+\frac{z^2}{8}
=\frac3{25}+\frac18\left(z-\frac15\right)^2 .
$$

Two readings with the same label give $1/8$ on a coordinate plane. The minimum in this rotation family is $3/25$ at $z=1/5$. For positive $c,s$ the slope $s/c$ is then $(\sqrt5-1)/2$ or its reciprocal. Reuse of the attention label can reveal this two-shot extremum even though every individual reading has dark probability $3/10$. The golden-ratio statement concerns the given plane family and equal-weight observation table.

<a id="mirror-arc-octant-target63-optimal-midpoint-readout"></a>

**Can a single observation on one of the 120 rational lines optimally discriminate two common-endpoint schedules?** `MODEL / ARGUED` Take the [two-block gate target 63](#mirror-arc-octant-native-double-step-address-invariant) and unit input $v=(1,1,0,0,1,1,0,0)/2$. Give equal prior probabilities to the idle midpoint and the alternative in which each block independently draws one of its ten factorizations. Treat the latter 100 histories as a classical mixture of midpoint states $w_h$. Put $\rho=\sum_h w_hw_h^\mathsf{t}/100$, $P=vv^\mathsf{t}$, and $\Delta=P-\rho$. An effect $0\le M\le I$ that declares the direct route has success probability $(1+\operatorname{tr}(M\Delta))/2$. Its maximum uses the positive spectral projection of $\Delta$.

Small integer matrices suffice. Apply each pair of possible first gates to $2v$ to obtain integer columns $z_h=2w_h$. Form $A=\sum_h z_hz_h^\mathsf{t}=400\rho$ and $D=100(2v)(2v)^\mathsf{t}-A=400\Delta$. The characteristic polynomial is

$$
\det(xI-D)=(x+40)^3(x^2+96x+1600)(x^3-216x^2-35840x-1088000).
$$

Since $P$ has rank one and $\rho\ge0$, $\Delta$ has at most one positive eigenvalue. The cubic changes sign between $333.31788$ and $333.31790$, so its root $\lambda$ there gives optimal success $1/2+\lambda/800\approx0.91664736$. If a single catalogue line $u$ is tested and a hit declares the direct route, enumerate its 120 integer columns $2u$. The maximum of $(2u)^\mathsf{t}D(2u)$ is 1328, reached only at the idle line $\mathbb R v$. Success is then $183/200=0.915$. The best success rates for these two readout classes differ by approximately $0.00164736$.

To declare the direct route with zero false positives, the alternative mixture would need a null direction. Here $\det(xI-A)=(x-40)^4(x^2-144x+4800)(x^2-96x+1600)$, so $\rho$ is full rank and a positive effect with $\operatorname{tr}(M\rho)=0$ must vanish. In the other direction, declare the two-step route on $I-P$. This never misclassifies an idle input and is conclusive with probability $83/100$ on the two-step class. It is optimal because every effect with that zero-error property is dominated by $I-P$.

<a id="mirror-arc-octant-reused-history-unambiguous-idle"></a>

**Can two copies sharing a hidden two-step history identify the idle route without false positives when one copy cannot?** `MODEL / ARGUED` In the [target-63 midpoint experiment](#mirror-arc-octant-target63-optimal-midpoint-readout) the direct route gives $v=(1,1,0,0,1,1,0,0)/2$. All 28 possible two-step midpoint lines have positive weight. Denote their unit representatives by $w_i$. Prepare a fresh payload in each trial and allow a joint midpoint measurement. If the alternative redraws its factorization independently each time, its state on $m$ copies is $\rho^{\otimes m}$. Since $\rho$ has full rank, no finite $m$ permits a conclusive idle report with zero false positives.

If the factorization is drawn only at the start of each group and reused throughout that group, the alternative support becomes $\mathcal S_m=\operatorname{span}\{w_i^{\otimes m}\}$. Two copies already give an explicit zero-error witness. In the first quaternion block, every two-step midpoint has support of low-index exclusive-or class three, so $(w_i)_0(w_i)_1=0$ for every line. The projector onto $(e_0\otimes e_1+e_1\otimes e_0)/\sqrt2$ has probability zero on each repeated alternative and $1/8$ on the idle input $v\otimes v$.

The optimal conclusive probability on the idle input is $\|\Pi_{\mathcal S_m^\perp}v^{\otimes m}\|^2$, since that orthogonal projector dominates every allowed positive effect. The first three values follow by finite rational arithmetic. For $z_i=2w_i$ form the Gram matrix with entries $(z_i^\mathsf{t}z_j)^m$, restrict it to the principal submatrix $G$ on a set of independent column indices, and take $b_i=(z_i^\mathsf{t}(2v))^m$ on the same indices. The desired probability is $1-b^\mathsf{t}G^{-1}b/4^m$. At $m=1,2,3$ the ranks are $8,23,28$ and the optimal conclusive probabilities are $0,3/8,6/7$, respectively. Three copies make all the repeated midpoint directions linearly independent. Both sampling mechanisms have identical single-copy readings. Linking multiple observations to the same attention address changes the power of their joint readout.

<a id="mirror-arc-octant-throat-divisibility-retention-law"></a>

**When an $L=3$ subcell becomes a new $L'=0$ cell, what records the survival of its integer address?** `MODEL / ARGUED` Use the [weighted distribution of rim norms](appendix-g-octant-gate-area.md#mirror-arc-octant-rim-divisibility-correlation). Pick coprime divisibility gates $d,e>1$ with $P(d)P(e)>0$, and set $C=P(d)P(e)-P(de)>0$. Draw the initial address from the rim distribution. Choose a retention rate $R\in[0,1]$ for a whole run, independently of the address. At each throat copy the integer address with probability $R$ or redraw it independently from the same distribution. Given $R$, the switches are independent. This specifies which integer passes between levels. Depth-three geometry alone leaves this transition law open.

Read only $d\mid N_0$ at the root and $e\mid N_n$ after $n$ throat crossings. If every transition copies the address, the joint probability is $P(de)$. After any redraw it is $P(d)P(e)$. The observed divisibility deficit is therefore
$$
P(d)P(e)-\Pr(d\mid N_0,\ e\mid N_n)=C h_n,\qquad h_n=\mathbb E[R^n],\quad h_0=1 .
$$
The same-address product inequality thus supplies a cross-level probe. One transition reads the mean retention rate. Two transitions additionally give $h_2-h_1^2=\operatorname{Var}(R)$. Within this model the difference vanishes exactly when all runs have one deterministic rate. Repeated independent runs give access to the required probabilities.

Compare fixed $R=1/2$ with drawing $R$ uniformly on $[0,1]$ once per run. Their one-crossing readings agree, while $h_2$ equals $1/4$ and $1/3$, respectively. Index depth by $64^n$ using the 64 terminal gates of the standard frame, and form the nonnegative Dirichlet series $D(s)=\sum_{n\ge0}h_n64^{-ns}$. With $x=64^{-s}$ the models give $D=1/(1-x/2)$ and $D=-\log(1-x)/x$, respectively, using the continuous value at $x=0$ in the second expression. Approaching along the real axis from the right, the first has a simple pole at $s=-1/6$ and the second diverges logarithmically at $s=0$. The same one-level divisibility deficit thus allows different laws of memory at depth. The coefficients supply Landau's one-sided positivity here, and the two boundaries follow by explicit summation.

<a id="mirror-arc-octant-throat-aperiodic-divisibility-boundary"></a>

**Can reading an address every second throat crossing make an aperiodic unfolding look periodic?** `MODEL / ARGUED` In the [rim divisibility experiment](#mirror-arc-octant-throat-divisibility-retention-law), let the level specify the copy probability $q_j$ and use independent switches. The normalized divisibility deficit of level $n$ against the root is $h_n=\prod_{j=1}^n q_j$, with $h_0=1$. The periodic control alternates $1/2,2/3$. A second schedule takes $t_k=(-1)^{s_2(k)}$, where $s_2(k)$ is the binary digit sum of the nonnegative integer $k$, and sets $q_j=(7-t_{j-1})/12$. Since $t_{2k}=t_k$ and $t_{2k+1}=-t_k$, each pair of copy probabilities has product $1/3$. The two models give identical deficits at **every even depth**, namely $h_{2k}=3^{-k}$. The odd-depth ratio $h_{2k+1}/h_{2k}$ recovers which probability came first in each pair. This is a one-dimensional throat-address control. The Spectre and Chair44 tilings of §30.9 have their own spatial matching rules. [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)

Discarding intermediate readings also changes the analytic boundary. Put $x=64^{-s}$ and $y=x^2/3$. The all-depth generating functions $D=\sum_{n\ge0}h_n x^n$ on $|x|<\sqrt3$ are
$$
D_{\rm per}=\frac{1+x/2}{1-y},\qquad
D_{\rm TM}=\frac{1+7x/12}{1-y}-\frac{x}{12}\prod_{j\ge0}(1-y^{2^j}).
$$
Binary expansion of the chosen exponents gives $\sum_{k\ge0}t_k y^k=\prod_{j\ge0}(1-y^{2^j})$. The first expression is rational, while the second has a natural boundary at $|x|=\sqrt3$. Indeed, fix a dyadic root of unity $\omega^{2^m}=1$. Along $y=r\omega$ the first $m$ factors have product of modulus at most $2^m$. All subsequent factors lie between zero and one, and the factor $1-r^{2^m}$ tends to zero. The radial limit therefore vanishes on the dense dyadic roots. Analytic continuation across any arc would vanish identically by the identity theorem, contradicting the value one at $y=0$. The map $x\mapsto x^2/3$ is locally invertible on the boundary, and adding the rational term cannot restore continuation across any arc. This tests aperiodicity in the full readings. An eventually periodic schedule of positive copy rates would make $h_{n+P}/h_n$ eventually constant for its period $P$ and give a rational generating function. Sampling only even depths erases this distinction.

<a id="mirror-arc-octant-throat-three-crossing-bounds"></a>

**Can divisibility readings at the first two levels place a falsifiable interval on a third throat crossing?** `MODEL / ARGUED` Divide the [divisibility deficit by its same-address value](#mirror-arc-octant-throat-divisibility-retention-law) to measure $h_1=a$ and $h_2=b$. A retention rate $R$ fixed across levels within each run gives $h_n=\mathbb E R^n$. Take $0<a<1$. Since $0\le R\le1$, one has $a^2\le b\le a$. The exact set of possible third readings is
$$
\frac{b^2}{a}\le h_3\le b-\frac{(a-b)^2}{1-a}.
$$
Taking the expectation of $R(R-b/a)^2$ gives the lower bound. Equality is attained on $\{0,b/a\}$ with mass $a^2/b$ at $b/a$. Taking the expectation of $(1-R)(R-(a-b)/(1-a))^2$ gives the upper bound. Put $c=(a-b)/(1-a)$ and take $1$ with probability $(a-c)/(1-c)$ and $c$ otherwise to attain it. The two extremal laws have the same $a,b$, so their mixtures give the entire interval. For $a=0$ or $1$ one has $R=a$ almost surely.

For $a=1/2$ and $b=1/3$ the interval is $2/9\le h_3\le5/18$, containing the uniform-rate value $h_3=1/4$. Now allow different predetermined retention rates $1/2,2/3,1/2$ on the first three throat crossings with independent switches. This also uses a copy or redraw at each level. It yields the same first two readings and the value $h_3=1/6$ below the interval. To convert the bounds to actual joint gate probabilities use $P(d)P(e)-C h_3$, which reverses their order. Thus a statistic over three levels tests the extra assumption that a run uses the same retention rate throughout. The repeatability of geometric normalization alone leaves this assumption undetermined.

<a id="mirror-arc-octant-rational-klein-phase-dimension"></a>

**How many rational coordinates carry both the octant's primitive eighth-root phase and the spin sign of a repeated seam?** `MODEL / ARGUED` Express the [orientation-chart seam](#mirror-arc-octant-semilinear-klein-throat) by invertible linear maps on a finite-dimensional rational space. Let transverse transport $A$ satisfy $A^8=I$ and have a primitive eighth root of unity as an eigenvalue. Require the same seam $S$ to satisfy $SAS^{-1}=A^{-1}$ and $S^2=-I$. The least rational dimension for these three requirements is eight. This bound concerns the entire signed transport. The field needed for an individual calibrated tangent call is computed in the [native transport field analysis](https://github.com/the-omega-institute/trureturing-books/pull/6872).

Put $E=\ker(A^4+I)$. It is nonzero and preserved by $S$ since $A^{-4}=A^4$. The polynomial $X^4+1=\Phi_8(X)$ is irreducible over the rationals. Consequently $E$ is a vector space over $K=\mathbb Q(\zeta_8)$ with $\zeta_8$ acting by $A$. A total rational dimension below eight would force $\dim_K E=1$. With $K$-basis $v$, write $Sv=av$. The Klein relation gives $S(kv)=\bar k av$, hence $S^2v=a\bar a v$. In the complex embedding $\zeta_8=e^{i\pi/4}$ one has $a\bar a>0$, contradicting $S^2v=-v$. Extra coordinates carrying other eigenvalues cannot remove this obstruction on $E$.

Signed permutations already attain the bound. On $K^2$ take $A(z,w)=(\zeta_8z,\zeta_8w)$ and $S(z,w)=(-\bar w,\bar z)$. In each block use the basis $1,\zeta_8,\zeta_8^2,\zeta_8^3$. Multiplication by $\zeta_8$ sends $(a,b,c,d)$ to $(-d,a,b,c)$, and conjugation sends it to $(a,-d,-c,-b)$. Both maps on eight rational coordinates are therefore orthogonal, with $A^4=S^2=-I$. Two and four seam crossings share their projective endpoint and can be told apart by a common phase reference. The eight coordinates measure the cost of this exact transport encoding. A physical space dimension requires a separate measurement model.

<a id="mirror-arc-octant-native-two-channel-spin-clock"></a>

**Can the 64 gates of §38.18 natively realize an eight-tick transport for an oriented octant phase?** `MODEL / ARGUED` Start with a single rational quaternion payload. A native gate acts by $q\mapsto u_a q\bar u_b$, where $u_a=(1+a_1i+a_2j+a_3k)/2$ for $a_i=\pm1$. Every word acts by $q\mapsto Lq\bar R$ with both factors among the 24 Hurwitz units. Their scalar parts are $1,-1,0,1/2,-1/2$, giving respective orders $1,2,4,6,3$. Every word raised to the twelfth power acts as the identity. Repeating a fixed one-channel word cannot generate order-eight transport. A projected Berry loop yielding an eighth-root phase uses a different observable from the order of a single gate word. [Gate table in §38.18](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

Add a coherently swappable path label, giving the direct sum $\mathbb H_{\mathbb Q}\oplus\mathbb H_{\mathbb Q}$, and permit branch-specific native words. The three left multiplications $L_i,L_j,L_{-k}$ each compile into two gates. For $v=i,j,-k$, choose $u_c$ so that $vu_c$ has real part $1/2$ by using the sign opposite to $v$ at the corresponding imaginary coordinate of $c$. Then $u_a=vu_c$ still belongs to the eight-entry table. With any fixed right label $b$, the product $H_{a,b}H_{c,b}^{-1}=L_v$. The inverse is native too, since conjugating $u_c,u_b$ negates their imaginary coordinates.

In the common channel coordinates the added phase-preserving swap is $P(z,w)=(w,z)$, with unit phase on both transfers. Swap first and perform the compiled $L_i$ word in the first channel to obtain $B=\operatorname{diag}(L_i,I)P$. Applying the compiled $L_j$ and $L_{-k}$ words in their respective channels gives $S=\operatorname{diag}(L_j,L_{-k})$. In coordinates these act by

$$
B(z,w)=(iw,z),\qquad S(z,w)=(jz,-kw).
$$

One obtains $B^2(z,w)=(iz,iw)$, $B^4=S^2=-I$, and $SB=B^{-1}S$, with both sides of the last relation sending $(z,w)$ to $(-kw,-kz)$. Thus $B$ has order exactly eight, and the two channels attain the [rational dimension bound](#mirror-arc-octant-rational-klein-phase-dimension). The extra operations are the coherent swap and the ability to address a branch. Each quaternion rotation within a branch is compiled from the original 64 gates. The period and seam square use these signed lifts. To distinguish $B^4$ from $I$, or $S^2$ from $S^4$, use the same normalized payload in the operated arm and coherent identity reference. Give the arms equal positive amplitudes and recombine them at a balanced, phase-calibrated in-phase port. The negative sign gives zero bright-port probability and the positive sign gives one. Projective observations of the isolated payload coincide on these returns.

<a id="mirror-arc-octant-signed-arc-duration-invariant"></a>

**Do four transverse steps and two throat crossings take equal arc time when they reach exactly the same signed endpoint?** `MODEL / ARGUED` Use the [rational two-channel spin transport](#mirror-arc-octant-native-two-channel-spin-clock) with $B(z,w)=(iw,z)$ and $S(z,w)=(jz,-kw)$, so $B^4=S^2=-I$. Add a timing model. Retain signed states on the real unit sphere $S^7$, visit each gate checkpoint in sequence, connect adjacent checkpoints by shortest great-circle arcs, and impose angular speed at most $\omega>0$. The arcs may be selected for the given input. For a unit input $x$ both $S$ arcs subtend $\pi/2$ since $S^\mathsf{t}=-S$. The four $B$ arcs all subtend $\theta=\arccos(x^\mathsf{t}Bx)$ by orthogonality of $B$. The minimum checkpoint durations are therefore $T_S=\pi/\omega$ and $T_B=4\theta/\omega$.

Put $H=(B+B^\mathsf{t})/2$. Since $B^{-2}=-B^2$, one has $H^2=I/2$ and $\operatorname{tr}H=0$. The Rayleigh quotient of $H$ ranges over $[-1/\sqrt2,1/\sqrt2]$ on real unit vectors, so $T_B/T_S$ ranges over $[1,3]$. Equal durations occur exactly for $Hx=x/\sqrt2$. The matrix $H$ is rational, so no nonzero rational input lies in this eigenspace. Rational unit points are dense on the sphere and approach equality arbitrarily closely. Both routes can use a preset common clock by waiting for the longer route, in which case waiting counts toward the clock duration.

Restrict now to the eight axes and the 112 rational sign lines on the fourteen affine four-point supports. Enumerate $x^\mathsf{t}Bx$ with $0,1,2,3$ indexing $1,i,j,k$, the first four coordinates forming the left block, and all eight projective sign choices on each support. The values $1/2,0,-1/2$ have multiplicities $24,72,24$, respectively. The catalogue duration ratios are therefore $4/3,2,8/3$. The two endpoint transports coincide and every catalogue input registers a time difference under this continuous arc-speed calibration. These are minimum experimental durations for the specified state-space trajectories. Physical proper time requires an independent metric.

<a id="mirror-arc-octant-pell-arc-clock-resolution"></a>

**How closely do the four-arc and two-arc clocks agree at a given squared-norm cost for a rational projective address?** `MODEL / ARGUED` Use the [arc-speed clock that visits every gate checkpoint](#mirror-arc-octant-signed-arc-duration-invariant). Let a nonzero primitive integer vector $w\in\mathbb Z^8$ specify the input line. Take address cost $N=w^\mathsf{t}w$ and evaluate spherical angles on $x=w/\sqrt N$. The line projector $ww^\mathsf{t}/N$ is rational. Put $K=w^\mathsf{t}Bw$ and $D=N^2-2K^2$ for $B(z,u)=(iu,z)$. The rational matrix $J=B+B^\mathsf{t}$ satisfies $J^2=2I$, and a nonzero rational vector cannot attain either irrational extreme eigenvalue. Thus $D$ is a positive integer. For $K\ge0$ the angle $\theta=\arccos(K/N)$ lies in $[\pi/4,\pi/2]$ and $\cos(2\theta)=-D/N^2$. The exact timing error is therefore

$$
\frac{T_B}{T_S}-1=\frac2\pi\arcsin\frac{D}{N^2}\ \ge\ \frac2\pi\arcsin\frac1{N^2}.
$$

For $K<0$ the ratio exceeds two, so the stated lower bound still holds. The integer update $w\mapsto(I+J)w$ attains equality at infinitely many actual address costs. Since $(I+J)(J-I)=I$, primitivity is preserved. From $J^2=2I$ the pair updates by $(N,K)\mapsto(3N+4K,2N+3K)$, preserving the Pell difference $N^2-2K^2$. Starting at coordinate vector $e_0$ gives $(1,0),(3,2),(17,12),(99,70)$ in succession, always with $D=1$. Along this family $N^2(T_B/T_S-1)\to2/\pi$. The bound on all primitive addresses gives the same lower limit over $N\to\infty$. Here $N$ measures the integer description of an input line. The recurrence selects experimental inputs, while each run uses the prescribed gate word and common arc-speed limit.

<a id="mirror-arc-octant-same-arcs-phase-clock"></a>

**Can two routes approach equal duration while retaining a half-turn of phase separation when time and phase are read on exactly the same arcs?** `MODEL / ARGUED` Transport phase on each actual segment of the [input-adapted shortest-arc clock](#mirror-arc-octant-signed-arc-duration-invariant). Use the complex structure $C=(B-B^\mathsf{t})/\sqrt2$ and the spherical connection $\mathcal A_y(v)=\langle Cy,v\rangle_{\mathbb R}$. For unit input $x$, each $B$ step spans angle $\theta=\arccos\langle x,Bx\rangle\in[\pi/4,3\pi/4]$. Starting one segment at $u=B^jx$, its unit tangent is $v=(Bu-u\cos\theta)/\sin\theta$. Its shortest arc is $y(s)=u\cos s+v\sin s$, $0\le s\le\theta$. The connection value along it is constant at $\langle Cu,v\rangle$. Write $B=H+C/\sqrt2$, with symmetric $H=(B+B^\mathsf{t})/2$ commuting with $C$. Then $\langle Cu,Hu\rangle=0$, so this value is exactly $1/(\sqrt2\sin\theta)$. Both $S$ segments trace arcs $u\cos s+Su\sin s$ with zero connection value because $SC=-CS$.

Each route ends at $-x$. Subtracting the integrated connection phase from this common endpoint phase gives the two holonomies and the duration ratio on these arcs.

$$
\Phi_B=\exp\!\left[C\left(\pi-\frac{2\sqrt2\,\theta}{\sin\theta}\right)\right],\qquad \Phi_S=-1,\qquad \frac{T_B}{T_S}=\frac{4\theta}{\pi}.
$$

Along the [Pell addresses](#mirror-arc-octant-pell-arc-clock-resolution) with $N^2-2K^2=1$, $K\ge0$, the angle is $\theta=\pi/4+\tfrac12\arcsin(N^{-2})$. The real phase representative $\beta_B=\pi-2\sqrt2\,\theta/\sin\theta$ vanishes at $\theta=\pi/4$. The derivative of $2\sqrt2\,\theta/\sin\theta$ there is $4-\pi$. Consequently $N^2\beta_B\to-(4-\pi)/2$ while $N^2(T_B/T_S-1)\to2/\pi$. On the very trajectories used to measure time, the duration ratio tends to one and the circular separation of the two Berry phases tends to $\pi$. At $N=17$, for example, substituting $\theta=\pi/4+\arcsin(1/289)/2$ gives both readings from a single choice of paths. The experiment specifies the Hopf connection and a common angular speed.

<a id="mirror-arc-octant-clock-phase-resolution-readout"></a>

**Does the observer's measured deviation decay as $N^{-2}$ or $N^{-4}$?** `MODEL / ARGUED` In the [phase experiment on the timed paths](#mirror-arc-octant-same-arcs-phase-clock), put $c=(4-\pi)/2$. On Pell inputs the four-arc phase is $\beta_N=-c/N^2+o(N^{-2})$ and the two-arc holonomy is a half-turn. Suppose the two arms arrive in the same spatiotemporal mode with equal coherent amplitudes and balanced recombination. Add a calibrated phase $\delta$ at readout. The one-pass sum-port probability is $p_\delta=(1-\cos(\beta_N+\delta))/2$. At $\delta=0$ the zero-deviation reference is dark, and $N^4p_0\to c^2/4$. At $\delta=\pi/2$, $N^2(p_{\pi/2}-1/2)\to-c/2$. The phase setting changes the order of the intensity deviation on the very same paths. The quadrature reading also preserves its sign.

For ideal independent preparations, use the dark reference as the null and report detection if at least one click occurs. This has zero false positives. At address $N$ the probability of detection after $n$ trials is $1-(1-p_0)^n$. For fixed detection probability $s\in(0,1)$, the minimum trial count is $\lceil\log(1-s)/\log(1-p_0)\rceil$. Dividing by $N^4$ gives the limit $4\log(1/(1-s))/c^2$. If the interface supports [coherent repetition within the same mode](#mirror-arc-octant-phase-reset-depth-pell), choose an odd $m$ nearest to $\pi/|\beta_N|$. Then $m\sim\pi N^2/c$ and $m\beta_N\to-\pi$. The zero-deviation reference still produces a dark port at odd depth, while the alternative input has sum-port probability tending to one. The two resource counts are fresh independent preparations and route repetitions within one coherent preparation. Detector dark counts, loss of coherence and uncompensated wave-packet delays would each require a specified model.

<a id="mirror-arc-octant-shortest-arc-transcendental-phase-match"></a>

**At which shortest-arc input do the two Berry transports agree exactly, and can algebraic coordinates prepare it?** `MODEL / ARGUED` For the [joint time and transport readouts on the actual arcs](#mirror-arc-octant-same-arcs-phase-clock), the phases agree precisely when $2\sqrt2\,\theta/\sin\theta$ is an integer multiple of $2\pi$. Its endpoint values on $[\pi/4,3\pi/4]$ are $\pi$ and $3\pi$. It increases strictly because $\sin\theta-\theta\cos\theta$ starts at zero and has derivative $\theta\sin\theta>0$ throughout the relevant positive angles. Thus there is one phase-matching angle $\theta_0$, satisfying $\sin\theta_0=\sqrt2\,\theta_0/\pi$. Real inputs realize the full Rayleigh quotient interval of $H=(B+B^\mathsf{t})/2$, hence realize this angle. Bisection gives $\theta_0\approx2.01031143$ and $\cos\theta_0\approx-0.42550071$, with duration ratio approximately $2.55960801$.

Write $a=\theta_0/\pi$. If $a$ were algebraic, $\sin(\pi a)=\sqrt2 a$ and $\cos(\pi a)$ would both be algebraic, making $e^{i\pi a}$ algebraic. The Gelfond–Schneider theorem for $(-1)^a$, using the logarithm $i\pi$, would force $a$ to be rational. Then $e^{2\pi i a}$ would be a root of unity and $2\cos(2\pi a)=2-8a^2$ would be a rational algebraic integer, hence one of $-2,-1,0,1,2$. This would give $a^2$ in $\{1/2,3/8,1/4,1/8,0\}$. The only rational candidate in $1/4\le a\le3/4$ is $a=1/2$, which fails $\sin(\pi a)=\sqrt2 a$. Thus $a$ is transcendental. If $\cos\theta_0$ were algebraic, so would be $\sin\theta_0$ and hence $a=\sin\theta_0/\sqrt2$, again impossible. [Independent formalization of the Gelfond–Schneider theorem](https://arxiv.org/abs/2603.24823)

For every nonzero vector $w$ with real algebraic coordinates the quotient $w^\mathsf{t}Bw/(w^\mathsf{t}w)$ is algebraic, so such a preparation cannot hit the exact phase-matching slice. Dense rational addresses can approach it. The gates, shortest-arc rule and Hopf connection define this angle. Identifying it with any self-referential attention parameter in the book would require a further equation.

<a id="mirror-arc-octant-phase-reset-depth-pell"></a>

**How do small timing differences and parallel transport accumulate when the output at level three becomes the next level-zero input?** `MODEL / ARGUED` Consider a throat interface that preserves the input ray, phase reference and angular speed $\omega$ at each normalization. Use the [paired time and phase readouts on the same arcs](#mirror-arc-octant-same-arcs-phase-clock). One arm repeats the four-step route $m$ times and the other repeats the two-step route $m$ times. The endpoint $-x$ starts the next pass on the same ray, and the common sign change preserves the connection. Durations therefore add within each arm and the holonomy factors multiply. For Pell address cost $N$, put $\beta_N=\pi-2\sqrt2\,\theta_N/\sin\theta_N$, where $\theta_N=\pi/4+\arcsin(N^{-2})/2$. The absolute time difference and the relative phase factor of the two arms are exactly

$$
\Delta T_m=\frac{2m}{\omega}\arcsin(N^{-2}),\qquad Z_m=(-1)^m e^{Cm\beta_N}.
$$

If $N\to\infty$ with $m/N^2\to\lambda<\infty$, then $\Delta T_m\to2\lambda/\omega$. On a subsequence of fixed parity, $Z_m$ tends to $(-1)^m\exp[-C(4-\pi)\lambda/2]$. In particular when $m=o(N^2)$ the absolute clock difference vanishes, yet odd concatenations retain a half-turn while even concatenations approach zero relative phase. For depths of order $N^2$, vanishing single-pass clock errors accumulate to a finite time difference.

The time difference $\Delta T_m$ measures traversal of the arcs before any additional compensation. Reading a coherent port also requires a clock-aligned balanced recombiner that matches the spatiotemporal arrival modes. For example, coherently buffer the faster arm and calibrate out the phase introduced by that compensation so the relative factor at the coupler is $Z_m$. With equal amplitudes and calibrated input and output phases, the sum-port probability is $(1+\operatorname{Re}Z_m)/2$. Under the same balanced readout, if a reset leaves persistent orthogonal records distinguishing the arms, ignoring those records removes the cross term and gives sum-port probability $1/2$. These predictions require explicit interface conventions for phase preservation or distinguishable records. The identification of the level-three output address with the next level-zero input leaves that convention to be specified.

<a id="mirror-arc-octant-paired-zero-throat-phase-port"></a>

**Can a nonnegative readout of paired zeros distinguish the geometric phase accumulated across throat resets?** `MODEL / ARGUED` For the [two arc routes repeated $m$ times](#mirror-arc-octant-phase-reset-depth-pell), let $Z_m=(-1)^m e^{im\beta_N}$ denote their relative phase, writing $i$ for the action of $C$ in the chosen complex coordinates. Add a frequency reference of base $X>1$ to one arm. For the conjugate pair $\tfrac12\pm i\gamma$ apply phase shifts $\pm\gamma\log X$. Average the sum-port probabilities from the two balanced coherent recombinations to obtain

$$
P_{m,N,X}(\gamma)=\frac{|1+Z_m X^{i\gamma}|^2+|1+Z_m X^{-i\gamma}|^2}{8}
=\frac12+\frac{\operatorname{Re} Z_m}{2}\cos(\gamma\log X).
$$

The squared amplitudes give $0\le P\le1$ directly. Pairing retains the real part of the route phase as the only coefficient. Count positive ordinates with multiplicity. By the book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and the [fixed-frequency Landau formula](#mirror-arc-octant-pell-prime-landau-readout), at $X=2$ the probability averaged by zero count tends to $1/2$.  For each fixed $X>1$, define $\Lambda(X)=\log p$ if $X=p^k$ for a prime $p$ and positive integer $k$, and set it to zero otherwise. The fixed-base Landau formula gives $\sum_{0<\gamma\le Y}X^\rho=-Y\Lambda(X)/(2\pi)+O_X(\log Y)$. The classical critical-line theorem gives $X^\rho=\sqrt X\,X^{i\gamma}$. Taking the real part and substituting the port probability yields

$$
\frac{1}{Y}\sum_{0<\gamma\le Y}(P_{m,N,X}(\gamma)-1/2)
=-\frac{\Lambda(X)}{4\pi\sqrt X}\operatorname{Re}Z_m+O_X(\log Y/Y).
$$

At finite height and for all $m,N$, the multiplier $\operatorname{Re}Z_m/2$ factors out of the sum and has absolute value at most $1/2$. For each fixed base the error is therefore uniform in the address and the repetition depth. As $Y,N\to\infty$ with $m/N^2\to\lambda<\infty$ along a subsequence of fixed parity, the real part in the leading term tends to $(-1)^m\cos((4-\pi)\lambda/2)$. Using the Pell base $X=3+2\sqrt2$ instead gives zero height drift, since this fixed base is not an integer prime power. The two squared amplitudes guarantee positivity while the centered drift can change sign or vanish as the prime-power reference and route phase vary. The frequency reference and balanced recombination are additional readout choices.

<a id="mirror-arc-octant-thue-morse-landau-clock-drift"></a>

At the paired-zero port the signal changes sign when the readout polarity reverses. A switching schedule can use that sign change to separate the prime signal from a drifting detector background.

**How well can a six-bit observation address distinguish a Landau prime signal from drift in the detector?** `MODEL / ARGUED` For the [paired-zero port](#mirror-arc-octant-paired-zero-throat-phase-port), fix the arm phase $Z$ and base $X>1$. The ideal centered signal is $a_\gamma=(\operatorname{Re}Z/2)\cos(\gamma\log X)$. Repeat the preparation at the same ordinate $\gamma$. For $0\le j<2^r$ let $s_j=(-1)^{s_2(j)}$, using the binary digit sum of the address. Apply this sign with calibrated reference settings of zero or $\pi$. Write the $j$th expected detector reading as $q_{\gamma,j}=b_\gamma(jh)+s_j a_\gamma$ with time $h>0$ between readings. The additive background may vary with the zero and is independent of the reference sign within each frame. A six-bit address specifies the external readout order at $r=6$.

Multiply each reading by $s_j$ and average the frame. The signal survives with unit coefficient. The background contribution is $2^{-r}\prod_{k=0}^{r-1}(I-T_{2^kh})b_\gamma(0)$ where $T_d b(u)=b(u+d)$. Each difference lowers polynomial degree by one, so every background of degree below $r$ cancels. If $|\partial_u^r b_\gamma|\le M_r$ throughout the frame, iterated integration of the differences gives the sharp bound

$$
|\widehat a_\gamma-a_\gamma|\le M_r h^r\,2^{r(r-1)/2-r}.
$$

The additive background $M_r u^r/r!$ attains equality in this model. Sixty-four readings cancel all polynomial drifts up to degree five, leaving a residual of at most $512M_6h^6$. The corresponding four-reading bound is $M_2h^2/2$. These statements concern expectation values. Photon counting noise adds a separate error.

Let $N(Y)$ count positive ordinates through height $Y$ with multiplicity. Summing the recovered signals and dividing by height multiplies the per-frame instrumental bound by $N(Y)/Y$. Since $N(Y)/Y\sim(\log Y)/(2\pi)$, for fixed $r$ and a uniform derivative bound the condition $M_r h^r\log Y\to0$ preserves the fixed-base Landau limit. The same-sign extremizing polynomial at every frame makes this a worst-case necessary condition for vanishing bias in the stated error class. The address labels specify the phase switching schedule. Implementation with a given rotor inventory requires a gate-to-instrument interface.

At a fixed height $Y$ the calibration can be tested directly. Calibrate $Z$ and the bound $M_6$ independently, and evaluate $S_Y=(\operatorname{Re}Z/2Y)\sum_{0<\gamma\le Y}\cos(\gamma\log X)$ from enclosed ordinates. Compare the signal-run measurement with the interval for its own $S_Y$. Extend both ends of that interval by $512M_6h^6N(Y)/Y$. A confidence interval from independent repeated preparations disjoint from the extended interval challenges the calibrated additive-drift model at the stated coverage. Include uncertainty from estimating $Z$ or $M_6$ in the joint coverage. The asymptotic Landau limit has a separate finite-height truncation error. A setting-synchronous offset $c s_j$ survives demodulation as $c$ and cannot be separated from the desired signal using that frame alone. In a separate blank, independently null the ideal paired-port contrast, for example by setting $\operatorname{Re}Z=0$. Preserve the same physical $0/\pi$ phase switches, digit-sum sequence, cadence, detector readout and demodulation as in the signal experiment. Compare a confidence interval for the repeated blank measurements with a zero-centered reference range including the blank-specific drift and calibration allowances. Disjoint intervals challenge the blank model at the reported coverage. If the allowances are estimated, use joint coverage for the measurements and the allowances. Inferring a switch-induced offset in the signal run from the blank also requires independent evidence that the instrumental coupling transfers between the runs.

<a id="mirror-arc-octant-gray-three-tap-phase-readout"></a>

**How many address bits must a phase switch read to cancel fifth-degree drift while only one address bit changes per visit?** `MODEL / ARGUED` At times $j=0,\ldots,63$ visit the reflected Gray code $g(j)=j\mathbin{\mathrm{xor}}\lfloor j/2\rfloor$. Consecutive addresses differ in one bit, and the final address $100000_2$ is one bit from the start. Number bits from zero at the least significant end. A parity mask $w$ on the address wires applies sign $(-1)^{w\cdot g(j)}$ with dot product modulo two. Its mask on the binary digits of the time index is $v_i=w_i\mathbin{\mathrm{xor}}w_{i-1}$ with $w_{-1}=0$. The demodulation coefficients have generating polynomial

$$
\sum_{j=0}^{63}(-1)^{w\cdot g(j)}z^j=\prod_{i=0}^{5}(1+(-1)^{v_i}z^{2^i}).
$$

The order of its zero at $z=1$ is exactly the number $k$ of ones in $v$. Since $(z\partial_z)^n z^j=j^n z^j$, precisely the time moments of orders zero through $k-1$ vanish before the first nonzero moment. Inverting the relation bit by bit, the unique parity mask producing $k=6$ is $w=010101_2=21$. Taking the parity of Gray bits $0,2,4$ reproduces the [sixth-order cancellation from the digit sum of the time index](#mirror-arc-octant-thue-morse-landau-clock-drift). Taking all six Gray bits gives $v=000001_2$ and merely alternates signs at consecutive ticks.

Three address bits are also minimal among all memoryless Boolean readouts. If only two wires are read, canceling the constant background requires two positive and two negative entries in the four-row truth table since the Gray code visits every address. The six such sign tables are exactly the nonempty subset parities and their negatives. Their masks $w$ have at most two ones, so $v$ has at most four. None gives a sixth-order zero. This minimum assumes equally spaced visits, equal-weight demodulation and a switch determined by the currently tapped Gray bits. An instrument with its own clock memory has a different input cost.

<a id="mirror-arc-octant-randomized-polarity-prime-clock"></a>

**Can the height-normalized readout reject residual drift while the time between pulses stays fixed?** `MODEL / ARGUED` Extend the [digit-sum phase schedule](#mirror-arc-octant-thue-morse-landau-clock-drift). Index the positive ordinates up to $Y$ by occurrence $\gamma_i$, $1\le i\le N(Y)$, counting multiplicity. Two occurrences at the same ordinate receive separate frames. Draw a sign $\epsilon_i$ for frame $i$, send $\epsilon_i s_j$ and demodulate with the same signs. Put $e_i=2^{-r}\sum_j s_j b_i(jh)$ with $|e_i|\le B$. The conditional mean port reading after demodulation is $a_i+\epsilon_i e_i$. For fixed baselines use independent identically distributed fair signs. For baselines that depend on past records, include both the past records and the current residual $e_i$ in the pre-draw information $\mathcal F_{i-1}$ and require $\Pr(\epsilon_i=1\mid\mathcal F_{i-1})=\Pr(\epsilon_i=-1\mid\mathcal F_{i-1})=1/2$.

For every real $\lambda$, each frame satisfies $\mathbb E[\exp(\lambda\epsilon_i e_i)\mid\mathcal F_{i-1}]=\cosh(\lambda e_i)\le\exp(\lambda^2B^2/2)$. Iterating conditional expectations bounds the moment generating function of the sum by $\exp(N(Y)\lambda^2B^2/2)$. Applying the exponential bound on both tails and optimizing $\lambda$ gives, for $0<\delta<1$, with probability at least $1-\delta$,

$$
\left|\frac1Y\sum_{i=1}^{N(Y)}\epsilon_i e_i\right|
\le\frac{B}{Y}\sqrt{2N(Y)\log(2/\delta)}.
$$

Each frame contributes zero conditional mean and cross-frame second moments vanish. The root-mean-square error is at most $B\sqrt{N(Y)}/Y$, tending to zero for fixed $B$. The deterministic 64-pulse schedule can first reduce smooth drift to $B=512M_6h^6$. At $Y=\gamma_{100000}\approx74920.827498994$ the sum includes the first $100000$ positive ordinates. At confidence at least $95\%$ the bound is approximately $0.011465B$. This error comes from random reference signs. Finite photon counts introduce a further sampling error. [Zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

A baseline that responds directly to the current sign can take the form $b_i(jh)=\epsilon_i s_j b_*$ on an otherwise blank channel, with $0<|b_*|\le B$. Then $e_i=\epsilon_i b_*$ satisfies the same residual bound, but the demodulated error equals $b_*$ in every frame. Its accumulated height-normalized bias is exactly $b_*N(Y)/Y$. A blank reference channel with matched switching can test for this response. Independent sign draws are a separate instrument resource.

<a id="mirror-arc-octant-finite-photon-prime-sign"></a>

**With finitely many counts at the first hundred thousand positive zeros, how much background and counting noise are compatible with distinguishing one throat traversal from two?** `MODEL / ARGUED` Let $r\ge1$ and $K\ge1$ be integers, and set $L=2^r$ in the [readout with a fresh random polarity at each zero](#mirror-arc-octant-randomized-polarity-prime-clock). At position $j$ take $K$ conditionally independent Bernoulli readings with probability $1/2+b_{\gamma j}+\epsilon_\gamma s_j a_\gamma$. Assume these are valid probabilities for either sign and that, conditional on the frame settings and past, all $LK$ trials in the frame are independent. Choose the full baseline array before revealing the current fair sign. Its demodulated coefficient $e_\gamma=L^{-1}\sum_j s_j b_{\gamma j}$ satisfies $|e_\gamma|\le B$. Substitute the mean observed click at each setting for its expectation to form $\widehat a_\gamma$. The offset $1/2$ cancels because $\sum_js_j=0$.

Given the current coin and the previous record, the $LK$ signed bounded observations each enter with weight $1/(LK)$. Hoeffding's moment generating function bound gives variance proxy $1/(4LK)$ for the centered counting error. Averaging over the fair coin then adds at most $B^2$ from $\epsilon_\gamma e_\gamma$. Iterating the conditional bounds gives, at confidence at least $1-\delta$ for $0<\delta<1$,

$$
\left|\frac1Y\sum_{0<\gamma\le Y}(\widehat a_\gamma-a_\gamma)\right|
\le\frac{\sqrt{2N(Y)\log(2/\delta)}}{Y}\sqrt{B^2+\frac1{4LK}}.
$$

At Pell address cost $17$, attenuate the coherent contrast of the prime reference $X=2$ by a calibrated factor $1/2$, giving $a_\gamma=\operatorname{Re}Z_m\cos(\gamma\log2)/4$. Allow $|b_{\gamma j}|\le1/8$, so $B=1/8$ suffices. Use the first $100000$ positive ordinates in Odlyzko's table, with input radius $3\cdot10^{-9}$ on each entry and the last ordinate in the denominator. Interval arithmetic encloses the ideal one-pass and two-pass height readings in $[0.019493124,0.019493126]$ and $[-0.019493061,-0.019493059]$, respectively. Taking $L=64$, $K=1$ and assigning failure probability $0.025$ to each of the two measurements gives radii below $0.001747$. Thus both measurements have the indicated opposite signs with probability at least $95\%$ under the stated instrument model, using $6{,}400{,}000$ preparations per route. The intervals use the tabulated zeros. The confidence calculation concerns a hypothetical detector. [Zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

<a id="mirror-arc-octant-gaussian-mode-visibility"></a>

**How much geometric phase survives an uncompensated arrival delay when the two arms have finite pulse width?** `MODEL / ARGUED` Use the [arc traversal delay and Hopf phase under throat concatenation](#mirror-arc-octant-phase-reset-depth-pell). Specify an ideal detector model with the same real Gaussian envelope on both arms. The normalized amplitude is $f(u)=(2\pi\sigma^2)^{-1/4}e^{-u^2/(4\sigma^2)}$, with intensity standard deviation $\sigma>0$ in time. Any carrier phase in addition to the geometric phase has been calibrated out. The arms enter a balanced recombiner with equal amplitudes and the detector integrates over all arrival times. Completing the square gives the overlap of the two envelopes displaced by $d$ as $V(d)=e^{-d^2/(8\sigma^2)}$. After $m$ passes the sum-port probability is exactly

$$
p_m=\tfrac12\left[1+(-1)^m e^{-\Delta T_m^2/(8\sigma^2)}\cos(m\beta_N)\right].
$$

For Pell inputs write $c=(4-\pi)/2$. The two known limits are $N^2\beta_N\to-c$ and $N^2\Delta T_1\to2/\omega$. On one pass, $N^4p_1\to c^2/4+1/(4\omega^2\sigma^2)$. Thus geometric phase and arrival mismatch enter the same order of the weak dark-port signal at one fixed pulse width. With two known widths and otherwise identical preparations, the intercept and slope are separately identifiable from the linear dependence on $\sigma^{-2}$.

At odd depths with $m/N^2\to\lambda$, the limiting sum-port probability is $[1-e^{-\lambda^2/(2\omega^2\sigma^2)}\cos(c\lambda)]/2$. This limiting probability is maximal at the unique solution in $\pi/(2c)<\lambda<\pi/c$ of $\tan(c\lambda)=-\lambda/(c\omega^2\sigma^2)$. The tangent increases strictly there while the right-hand side decreases. In the second half of the first negative cosine lobe both the envelope and the absolute cosine decrease, and subsequent negative lobes have smaller envelopes at the same phase. The pulse model and angular speed together determine the optimal depth.

<a id="mirror-arc-octant-three-probabilities-route-identification"></a>

**Can three port probabilities distinguish arrival mismatch, phase and a path record?** `MODEL / ARGUED` Compare the arms using the [Gaussian arrival modes](#mirror-arc-octant-gaussian-mode-visibility). Let $0<h\le1$ be the modulus of the overlap of the unread path records, with its phase and that of the coherent reference calibrated. Use two known intensity widths $0<\sigma_1<\sigma_2$ and hold the record overlap and delay $d$ fixed across these preparations. Absorb the known depth parity in the reference phase, and write $\beta$ for the route phase. At reference offset $\delta$, form contrast $D=2p-1$ from the exact sum-port probability $p$. Then $D_j(\delta)=A_j\cos(\beta+\delta)$ with $A_j=h\exp[-d^2/(8\sigma_j^2)]$.

First measure $D_1(0)$ and $D_1(-\pi/2)$. They give the complex number $z_1=D_1(0)+iD_1(-\pi/2)=A_1e^{i\beta}$, identifying $\beta$ modulo $2\pi$ and $A_1=|z_1|$. At the second width select $\delta=-\arg z_1$ from the first measurements. The third reading equals $A_2$. The inversion is therefore

$$
d^2=\frac{8\log(A_2/A_1)}{\sigma_1^{-2}-\sigma_2^{-2}},\qquad h=A_1\exp[d^2/(8\sigma_1^2)].
$$

These are probabilities at three settings. Estimating each probability takes repeated preparations. For this three-parameter model, two **fixed** probability settings cannot give a continuous injective encoding of $(\beta,|d|,h)$ on a parameter open set. Use a local angle coordinate and append a zero coordinate to the two readings. If this continuous map were injective on a three-dimensional open set, invariance of domain would make its image open in three dimensions, contradicting containment in a plane. Visibility at every width depends only on $d^2$. Resolving the sign of the delay requires an additional arrival-order reference. At $h=0$ every setting gives zero contrast and the route phase is unidentifiable from these readings.

<a id="mirror-arc-octant-temporal-mode-uncertainty-dark-port"></a>

**At fixed pulse duration, which waveform minimizes the leading dark-port counts caused by arrival delay?** `MODEL / ARGUED` Retain the angular speed $\omega$, balanced detection and full time integration of the [finite-width pulse experiment](#mirror-arc-octant-gaussian-mode-visibility). Prepare the same normalized envelope $f\in H^1(\mathbb R)$ on both arms. Its intensity has temporal variance $0<\sigma^2<\infty$. Use the unitary Fourier transform with kernel $e^{-iku}$, measuring frequency in radians per unit time. Calibrate out the mean frequency $\mu$ of the spectral density $|\widehat f(k)|^2$ and write $v=\int(k-\mu)^2|\widehat f(k)|^2\,dk$ for its variance. With relative arrival delay $d$ the calibrated overlap is

$$
V(d)=\int e^{-i(k-\mu)d}|\widehat f(k)|^2\,dk=1-vd^2/2+o(d^2).
$$

The finite second spectral moment allows two derivatives of this characteristic function. For Pell address $N$, let $c=(4-\pi)/2$. Then $N^2\beta_N\to-c$ and $N^2d\to2/\omega$. Substitution into the one-pass sum-port probability $p_1=(1-\operatorname{Re}(e^{i\beta_N}V(d)))/2$ gives

$$
\lim_{N\to\infty}N^4p_1=\frac{c^2}{4}+\frac{v}{\omega^2}
\ \ge\ \frac{c^2}{4}+\frac{1}{4\omega^2\sigma^2}.
$$

To check sharpness, center the pulse in time and remove the carrier, calling the resulting envelope $g$. Plancherel gives $\|g'\|^2=v$, and integration by parts gives $2\operatorname{Re}\langle g',ug\rangle=-1$, using smooth cutoffs before passing to the limit. Hence for every real $a$ one has $0\le\|g'+aug\|^2=v-a+a^2\sigma^2$. Taking $a=1/(2\sigma^2)$ proves the lower bound. Equality requires $g'+ug/(2\sigma^2)=0$. The normalized solutions are unchirped Gaussian envelopes up to overall phase, time translation and the calibrated carrier. Fixing the pulse width therefore gives a sharp lower limit shared by all these preparations.

<a id="mirror-arc-octant-delay-resolution-record-visibility"></a>

**With finitely many detections, how does a residual path record change the smallest distinguishable arrival delay?** `MODEL / ARGUED` Use the [two-width Gaussian observation model](#mirror-arc-octant-three-probabilities-route-identification) with calibrated route phase. Each independent preparation gives one Bernoulli port reading. Allow the reference phase and width to depend on previous results, with every available width bounded below by a fixed $\sigma_{\min}>0$. First take an unknown record visibility $h$ in a known compact interval $[h_0,h_1]\subset(0,1)$, fixed across settings. Compare delay $d$ with zero delay at the same $h$. At any setting the probability difference is at most $h_1d^2/(16\sigma_{\min}^2)$ since $1-e^{-x}\le x$. Both probabilities lie between $(1-h_1)/2$ and $(1+h_1)/2$. The Bernoulli relative entropy bound $D(p\Vert q)\le(p-q)^2/[q(1-q)]$ and the chain rule for conditional relative entropy bound the total divergence after $n$ readings by $O(nd^4)$, including adaptive settings. If $nd^4\to0$, Pinsker's inequality makes the total variation distance tend to zero, precluding a fixed advantage in distinguishing the hypotheses.

Take two distinct fixed widths and calibrated in-phase readings with half the samples at each width. The two expected probabilities coincide at zero delay. As $d\to0$, the magnitude of their difference is $h|\sigma_1^{-2}-\sigma_2^{-2}|d^2/16+O(d^4)$. The standard deviation of the difference of sample means is $O(n^{-1/2})$. For a specified alternative delay with $nd^4\to\infty$, a threshold chosen from $h_0$ therefore makes both error probabilities tend to zero. The local detection scale is $n^{-1/4}$ even with unknown fixed visibility in the stated interval.

A different calibrated preparation at $h=1$ permits an exactly dark port at zero delay. Its probability is $p_d=(1-e^{-d^2/(8\sigma^2)})/2\sim d^2/(16\sigma^2)$, and the probability of at least one click is $1-(1-p_d)^n$. A fixed detection probability now takes $n$ of order $d^{-2}$. These exponents assume fixed width constraints, independent preparations, ideal detection and a known phase. They quantify the sensitivity of the observed probability to a small delay.

<a id="mirror-arc-octant-zero-sign-memory-route-test"></a>

**How much route information survives when the observer reduces the zero record to one bit?** `MODEL / ARGUED` Draw a positive ordinate $\gamma$ uniformly from the entries through height $Y$, counting multiplicity, and put $x_\gamma=\cos(\gamma\log2)$. Apply calibrated half contrast at the [paired-zero port for two concatenation depths](#mirror-arc-octant-paired-zero-throat-phase-port). The conditional probability of a single click is $\Pr(D=1\mid\gamma,m)=1/2+u_m x_\gamma$, with $u_m=\operatorname{Re}Z_m/4$ and equal priors on $m=1,2$. Bars denote arithmetic means over the finite table. If only the click is stored, the total variation distance of the Bernoulli laws is $|u_1-u_2||\overline{x}|$. If the entire ordinate and the click are stored, the distance is $|u_1-u_2|\overline{|x|}$. The corresponding optimal equal-prior success probabilities are $(1+\mathrm{TV})/2$.

To achieve the latter one-shot success, the observer need only determine the sign of $x_\gamma$ when reading the ordinate. Flip the click bit when $x_\gamma<0$ and store the resulting bit alone. Its marginal click probability on route $m$ is exactly $1/2+u_m\overline{|x|}$. This one-bit record attains the optimal single-observation success available with full labels. The likelihood for multiple observations also uses the magnitudes $|x_\gamma|$.

Hold the address fixed so $u_1,u_2$ are independent of $Y$. The frozen classical RH and the fixed-base Landau formula give $\overline{x}\sim-\log2/(\sqrt2\log Y)$, and count-normalized equidistribution gives $\overline{|x|}\to2/\pi$. For $u_1\ne u_2$ the success probability without the label tends to $1/2$, while the flipped bit gives limit $1/2+|u_1-u_2|/\pi$. At Pell address $N=17$ and the first hundred thousand positive ordinates, take $\theta=\pi/4+\arcsin(1/289)/2$, $\beta=\pi-2\sqrt2\,\theta/\sin\theta$ and $u_m=(-1)^m\cos(m\beta)/4$. Giving each table entry radius $3\cdot10^{-9}$, interval arithmetic encloses the two success probabilities in $[0.514604385,0.514604388]$ and $[0.655138142,0.655138145]$, and certifies every cosine sign. These are optimal success probabilities in the specified readout model. Physical discrimination requires calibrated frequency and port references. [Zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

<a id="mirror-arc-octant-all-prior-likelihood-register"></a>

One bit records the optimal decision for equal prior weights. If the observer chooses the prior after reading the detector, the register must preserve the likelihood ratios that determine the new decision threshold.

**How many bits of one observation at the first hundred thousand zeros must be retained if the route prior is specified only after the record is sealed?** `MODEL / ARGUED` Use the same physical observation as in the [one-shot equal-prior test](#mirror-arc-octant-zero-sign-memory-route-test) and change the decision task. Put $z=(2D-1)\cos(\gamma\log 2)$. The single-observation likelihood ratio is $L(z)=(1+2u_2z)/(1+2u_1z)$, where $u_2>u_1$ and $|u_m|\le1/4$. Its derivative is $2(u_2-u_1)/(1+2u_1z)^2>0$. For any positive prior weights $\pi_1,\pi_2$ and zero-one loss, the full-record decision compares $L(z)$ with $\pi_1/\pi_2$.

If two distinct $z$ values give the same stored symbol, choose prior odds strictly between their likelihood ratios. Both outcomes have positive probability under both routes and their optimal full-data decisions are opposite, so merging them incurs strictly positive Bayes loss. Even a randomized encoder must have disjoint output supports for the two values, since a shared output gives the same contradiction. Conversely the rank of $z$ suffices for every subsequent prior threshold. The minimum alphabet size is exactly the number of distinct $z$ values. Only the sealed record is accessible afterwards. A prior specified at acquisition permits storing just its decision.

`CERT / NUM` Give every entry in Odlyzko's table radius $3\cdot10^{-9}$ and compute $|\cos(\gamma_j\log2)|$ in 128-bit Arb arithmetic. Every resulting interval is strictly positive. Sort by lower endpoint and sweep, comparing each new lower endpoint with all upper endpoints still active. This gives $30$ overlapping pairs involving $60$ indices. For just those $60$ one-based indices, refine each ordinate with FLINT's `acb.zeta_zero(j).imag`, check that its enclosure intersects the original ordinate interval, recompute the absolute cosines, and repeat the sweep. All $100000$ absolute-value intervals are then pairwise disjoint. Either click outcome is possible, giving $200000$ signed likelihood levels and the sharp fixed-length storage requirement $\lceil\log_2 200000\rceil=18$ bits. Lossless decision storage here means attaining the full observation's optimal success for every prior specified after acquisition. [Zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1) · [FLINT indexed zeros](https://flintlib.org/doc/acb_dirichlet/zeta-zeros.html#acb_dirichlet_zeta_zero)

<a id="mirror-arc-octant-six-bit-all-prior-risk-bound"></a>

**If only a six-bit gate address is stored, how much route discrimination can be lost when the prior is chosen afterwards?** `MODEL / ARGUED` Use the [single observation with all likelihood thresholds available](#mirror-arc-octant-all-prior-likelihood-register). Put the uniform reference distribution $Q$ on the $200000$ signed observations $z$. Route $m$ then has density $1+2u_mz$ with respect to $Q$. When the prior is supplied, the difference between the weighted densities is $w(z)=\pi_2-\pi_1+bz$, where $b=2(\pi_2u_2-\pi_1u_1)$ and $|b|\le1/2$. Encode $z$ by a contiguous interval. The loss in optimal success from storing its interval index is

$$
\tfrac12\sum_I Q(I)\big(\mathbb E_I|w|-|\mathbb E_I w|\big).
$$

Omit empty intervals. The affine function $w$ takes strictly opposite signs within at most one interval. If its width is $d$ and its conditional mean observation is $\mu=\mathbb E_I z$, the triangle inequality bounds the expression in parentheses by $|b|\mathbb E_I|z-\mu|$. Interval support gives $\operatorname{Var}_I(z)\le d^2/4$, hence $\mathbb E_I|z-\mu|\le d/2$. The total loss is therefore at most $|b|Q(I)d/4$ for that interval.

Take $K=32$. Divide $[-1,1]$ into $K$ equal intervals. Also group the $200000$ sorted readings into consecutive blocks of $6250$ and choose one boundary between each pair of blocks. The union of these two sets of cuts produces at most $2K-1=63$ bins, each of width at most $2/K$ and reference mass at most $1/K$. Store just its index in six bits, then apply the chosen prior to the aggregate probability of the bin under each route. The loss relative to a full record is at most $1/(4K^2)=1/4096$ for every prior, about $0.02442$ percentage points. This is a guaranteed bound. The bin formula gives the actual loss. The same physical observation thus has different storage requirements for a fixed equal prior, for exact decisions at every prior, and for decisions at this specified tolerance.

<a id="mirror-arc-octant-worst-prior-bin-calibration"></a>

**At which prior does six-bit storage lose the most route information?** `MODEL / ARGUED` For the [six-bit record partitioned by both width and mass](#mirror-arc-octant-six-bit-all-prior-risk-bound), set $\Delta=u_2-u_1>0$ and $s=u_1+u_2$. When the decision threshold is $t\in[-1,1]$, one has $\pi_2=(1+2u_1t)/(2+2st)$ and the weighted density difference is $\Delta(z-t)/(1+st)$. Let $I$ contain the threshold and let $\mu$ denote its conditional mean under $Q$. For $t\le\mu$, the compression loss is $\Delta Q(I)\mathbb E_I[(t-z)_+]/(1+st)$. For $t\ge\mu$ replace the positive part by $(z-t)_+$. Every nonzero summand increases with $t$ in the first case and decreases in the second because the derivative has sign determined by the positive factor $1+sz$. The worst threshold for a bin is therefore attained at its conditional mean. The exact supremum of the loss over all priors is

$$
\max_{I:Q(I)>0}\frac{\Delta\,Q(I)}{2(1+s\mu_I)}\,\mathbb E_I|z-\mu_I|.
$$

Thresholds outside the observed range cost nothing. The formula applies to any fixed partition into contiguous intervals, giving a direct check for a specified encoder.

`CERT / NUM` Use the same $200000$ signed levels with interval ordering certified after indexed-zero refinement. For zero-based rank $i$, group a point by $(\lfloor i/6250\rfloor,\lfloor16(z+1)\rfloor)$, clamping the second index to $0,\ldots,31$ at the endpoints. In 128-bit Arb arithmetic every point has a unique second index. There are $62$ nonempty groups. Compute each mean, sum the absolute deviations and enclose the displayed expression in its bin. Taking the maxima of the lower and upper endpoints separately encloses the worst success loss in $[0.00010600266,0.00010600271]$, approximately $0.01060027$ percentage points. This measures the cost of the specified six-bit encoder relative to full labels on the same detector.

<a id="mirror-arc-octant-minimax-sixty-four-contiguous-gates"></a>

**How small can the worst-prior loss be when the observer can move all 64 gate boundaries?** `MODEL / ARGUED` In the [single-read, two-route experiment](#mirror-arc-octant-worst-prior-bin-calibration), sort the $n=200000$ signed readings of equal reference weight. Before acquisition, assign at most 64 contiguous rank intervals to six-bit addresses. The prior can be specified after acquisition. At a fixed prior, the success probability lost in one interval $I$ equals

$$
\min\left\{\frac1n\sum_{i\in I}(w_i)_+,\frac1n\sum_{i\in I}(-w_i)_+\right\},
\qquad w_i=\pi_2(1+2u_2z_i)-\pi_1(1+2u_1z_i).
$$

Both sums are nondecreasing when the interval grows. The worst-prior cost $C(I)$ therefore respects inclusion. A single prior has only one sign threshold, so the worst loss of a partition is the largest $C(I)$ of its cells. Given a tolerance $\varepsilon$, start at the first uncovered rank and take the longest prefix with $C(I)\le\varepsilon$. Repeat until all ranks are covered. After each step this procedure has reached at least as far as any feasible partition using the same number of intervals. Inductively, any suffix of the competitor's next cell left to cover remains feasible. This gives both an encoder and a test for an insufficient address count.

`CERT / NUM` Use the verified ordering of the zero table and the $N=17$ port calibration. Set $D=2^{40}$ and round interval midpoints for $z_i,u_1,u_2$ to $Z_i/D,U/D,V/D$. Entrywise checks give nondecreasing integer readings, reading errors below $5\cdot10^{-9}$ and coefficient errors below $2\cdot10^{-12}$. For every prior the change in each $w_i$ is below $3\cdot10^{-9}$, using $|u_m|\le1/4$ and $|Z_i/D|\le1$. The positive and negative parts and the minimum preserve the pointwise bound. Weighting by the reference mass gives the same error bound for the loss of a partition and for the minimax value.

To reproduce the address-count test, let $m$ be the number of entries in a cell and $S$ their integer sum. Let $k$ count the entries with $mZ_i\le S$ and $A$ be their integer sum. The worst-prior formula at the cell mean gives the grid cost $(V-U)(kS-mA)/[n(mD^2+(U+V)S)]$. Integer prefix sums evaluate the expression and binary search finds the longest feasible prefix. At tolerance $2861942/10^{11}$ the first 64 cells cover only $199999$ ranks. Increasing the numerator by one covers all $200000$. After including input uncertainty, the optimal worst-case loss on the actual finite table lies between $0.002861642$ and $0.002862243$ percentage points. This interval applies to deterministic six-bit observers that assign contiguous likelihood ranks to each address.

<a id="mirror-arc-octant-two-zero-record-comparison"></a>

**When can a second zero label change the optimal route decision?** `MODEL / ARGUED` In the [single-read sign correction experiment](#mirror-arc-octant-zero-sign-memory-route-test), draw two ordinates independently with replacement on the same route $m$ and take one independent reading at each. Write $t_i=|\cos(\gamma_i\log2)|$. The sign-corrected click bits $y_i=+1,-1$ have conditional probabilities $(1+2u_m y_it_i)/2$. With both labels fixed, set $\Delta=|u_2-u_1|$ and $s=u_1+u_2$. Subtract the joint likelihoods and sum the absolute differences over the four $(y_1,y_2)$ to obtain the conditional optimal equal-prior success probability

$$
P_*=\tfrac12+\tfrac{\Delta}{4}\big[t_1+t_2+\max(|t_1-t_2|,2|s|t_1t_2)\big].
$$

Indeed the difference of the two probabilities is $(u_2-u_1)(y_1t_1+y_2t_2+2s y_1y_2 t_1t_2)/2$. The two same-sign terms contribute absolute values whose product corrections cancel since $2|s|t_1t_2\le t_1+t_2$. The opposite-sign terms give the maximum in the formula. Selecting the sign-corrected bit with the larger $t_i$ gives success $1/2+\Delta\max(t_1,t_2)/2$ when interpreted with the known ordering of the route contrasts. This rule is optimal at $s=0$ and loses at most $\Delta |s|/2$ in general. Additional likelihood information can affect the decision only in the band $|t_1-t_2|<2|s|t_1t_2$, apart from ties.

For the first hundred thousand positive ordinates, sort the lower and upper endpoints of the absolute cosine enclosures separately. For exact ordered values $t_{(1)}\le\cdots\le t_{(n)}$, the expected larger value on two independent draws is $n^{-2}\sum_{j=1}^{n}(2j-1)t_{(j)}$. This expression is monotone in each input, so sorting the interval endpoints gives rigorous bounds even when the ordering of nearby cosines is uncertain. At the stated Pell address $17$ and half contrast, selecting the stronger bit gives average success in $[0.698756298,0.698756302]$, within $2.074\cdot10^{-7}$ of the optimal average success with both full labels. These probabilities describe two independent preparations in the calibrated measurement model.

<a id="mirror-arc-octant-rational-amplitude-pell-lift"></a>

**Can fully rational unit amplitudes reproduce the Pell clock even when the original normalization contains a square root?** `MODEL / ARGUED` Take the [Pell family approaching equal durations](#mirror-arc-octant-pell-arc-clock-resolution). Write $(1+\sqrt2)^n=a+b\sqrt2$. The integers $a,b$ are coprime, $a$ is odd, and $a^2-2b^2=(-1)^n$. Let $w=(a,b(1-i))$, with squared norm $N=a^2+2b^2$ and $w^\mathsf{t}Bw=2ab$. Direct normalization by $\sqrt N$ gives a rational projector but can leave a radical in the unit amplitudes. For a rational unit preparation take the right quaternion $h=a+bi+bj$ of squared norm $N$, and put

$$
y=\frac{(ah,\,b(1-i)h)}{N}.
$$

Then $\|y\|=1$ with all components rational. Both $B$ and $S$ use left multiplication and block exchange. Common right multiplication by the unit quaternion $h/\sqrt N$ is an orthogonal transformation commuting with both. Thus normalized $w$ and $y$ have exactly the same arc angles at all checkpoints and $T_B/T_S-1=(2/\pi)\arcsin(1/N^2)$. This transformation preserves the times while generally changing the input's projective address.

The least common denominator $Q$ of these amplitudes is exactly $N$. The first real coordinate is $a^2/N$ and $\gcd(a,N)=\gcd(a,2b^2)=1$. Hence unit-amplitude denominators $Q=3,17,99,\ldots$ realize clock error $(2/\pi)\arcsin(1/Q^2)$. For example $a=b=1$ gives $y=(1,1,1,0,2,0,1,-1)/3$. For an arbitrary rational unit preparation, the integer representative $Qy$ has squared norm $Q^2$. Substitution in the preceding lower bound gives the universal bound $(2/\pi)\arcsin(1/Q^4)$, illustrating the distinction between denominator cost and squared-norm address cost.

<a id="mirror-arc-octant-universal-gate-clock"></a>

**What minimum time is required for four steps and two steps if one continuous device must implement the designated gate for every input?** `MODEL / ARGUED` Use the same [signed checkpoints as in the input-adapted experiment](#mirror-arc-octant-signed-arc-duration-invariant) and change the control model to a common operator path. Between adjacent checkpoints, each input may follow any piecewise smooth spherical trajectory traced by this path. Shortest spherical distance supplies an individual lower bound on duration. At each step one real orthogonal operator path $U(t)\in SO(8)$ starts from the identity in relative coordinates and reaches the specified signed checkpoint on every input. Allow piecewise smooth controls with $\|\dot U(t)U(t)^\mathsf{t}\|_{\rm op}\le\omega$ almost everywhere. Each individual unit input then has spherical speed at most $\omega$. Some real inputs for $B$ have endpoint angle $3\pi/4$, giving universal gate time at least $3\pi/(4\omega)$. The corresponding bound for $S$ is $\pi/(2\omega)$.

Both bounds can be achieved on all inputs at once. Put $H=(B+B^\mathsf{t})/2$, $C=(B-B^\mathsf{t})/\sqrt2$, and $P_\pm=(I\pm\sqrt2H)/2$. Since $B^2+B^{-2}=0$, one has $C^\mathsf{t}=-C$, $C^2=-I$, and $C$ commutes with the two complementary orthogonal projectors. Take

$$
A=C\left(\frac{\pi}{4}P_++\frac{3\pi}{4}P_-\right).
$$

Taking sine and cosine at the respective angles in the two eigenspaces gives $\exp A=B$ with $\|A\|_{\rm op}=3\pi/4$. A generator for $S$ is $\pi S/2$. Run each generator at constant allowed speed and concatenate at the actual gate checkpoints. The minimum universal durations for four $B$ steps and two $S$ steps are exactly $3\pi/\omega$ and $\pi/\omega$. The segment lower bounds add because translation between absolute and relative orthogonal operators preserves the speed norm.

If only the common signed endpoint $-I$ is prescribed, following any real orthogonal complex structure $C_0^2=-I$ along $t\mapsto\exp(tC_0)$ through angle $\pi$ attains the optimum $\pi/\omega$, with the lower bound supplied by any antipodal input-output pair. Thus one speed calibration and one signed endpoint yield different verifiable timing statements once checkpoint obligations and input-dependent control are specified. The allowed continuous controls here are in $SO(8)$. The checkpoints $I,B,B^2,B^3,-I$ and $I,S,-I$ belong to the augmented two-channel model with the phase-preserving swap and branch addressing. The 64-gate inventory supplies the words within a block. This clock times whole $B$ and $S$ steps.

<a id="mirror-arc-octant-observer-rms-universal-timing"></a>

**How does a shared clock based on the observer's root-mean-square input speed change the ratio of the two universal route times?** `MODEL / ARGUED` Use the [common device implementing every gate checkpoint on all inputs](#mirror-arc-octant-universal-gate-clock). The observer's preparations have second-moment matrix $G=\mathbb E[xx^\mathsf{t}]\ge0$, $\operatorname{tr}G=1$. One operator path moves all these inputs. Impose $\operatorname{tr}(G\dot U^\mathsf{t}\dot U)\le\omega^2$ and suppose $G$ commutes with $B$. Keep the input labels fixed for the whole run. Passing to relative coordinates on each of the four $B$ segments preserves $G$ by commutation. On each of the two $S$ segments every input traverses a right angle. Write $P_-$ for the negative spectral projector of $H=(B+B^\mathsf{t})/2$ and $t=\operatorname{tr}(GP_-)$. The minimum time for four $B$ gates divided by that for two $S$ gates is exactly $\sqrt{1+8t}$.

For the lower bound choose unit eigenvectors $v_i$ of $G$ with weights $g_i$. Since $G$ commutes with $H$, choose a simultaneous eigenbasis. The checkpoint angles $\theta_i$ on a $B$ segment are $\pi/4$ and $3\pi/4$ on the two subspaces. Let $s_i(t')$ be the instantaneous speeds of the corresponding inputs. Individual arc-length bounds and the integral triangle inequality for the weighted Euclidean norm give
$$
\left(\sum_i g_i\theta_i^2\right)^{1/2}
\le\left(\sum_i g_i\left[\int s_i(t')dt'\right]^2\right)^{1/2}
\le\int\left(\sum_i g_i s_i(t')^2\right)^{1/2}dt'\le\omega T .
$$
The constant-speed logarithm of $B$ on the two subspaces attains every inequality and takes $\pi\sqrt{1+8t}/(4\omega)$ per segment. The same argument gives $\pi/(2\omega)$ per $S$ segment, attained by its constant-speed complex-structure path without requiring $G$ to commute with $S$. Summing the segment times gives the claimed ratio.

The equal-weight rational 120-line table has $G=I/8$ and $t=1/2$, giving time ratio $\sqrt5$. A rationally parameterized covariance $G_\lambda=(I+\lambda(B+B^\mathsf{t}))/8$ with $|\lambda|<1/\sqrt2$ is positive definite of trace one and gives ratio $\sqrt{5-4\sqrt2\,\lambda}$. This example specifies the second-moment matrix. A preparation device must realize that matrix. The input distribution over which the budget is averaged changes the timing of the same signed transport.

<a id="mirror-arc-octant-hopf-phase-pell-clock"></a>

**When two routes reach the same signed endpoint and their arc-clock readings approach one another, must their Berry phases also approach one another?** `MODEL / ARGUED` Give the [continuous two-channel gate implementations](#mirror-arc-octant-universal-gate-clock) a specified phase readout. Use $C=(B-B^\mathsf{t})/\sqrt2$ as the complex structure and the Hopf fibration $S^7\to\mathbb{CP}^3$ for the circle action $y\mapsto e^{C\alpha}y$. The connection on the unit sphere is $\mathcal A_y(v)=\langle Cy,v\rangle_{\mathbb R}$. For unit input $x$ implement the four $B$ gates by $y(s)=e^{sA}x$, $0\le s\le4$, with $A=C(\pi P_+/4+3\pi P_-/4)$ as above. Implement the two $S$ gates by $z(u)=e^{uS}x$, $0\le u\le\pi$, visiting the first gate at $u=\pi/2$. Both spherical curves run from $x$ to $-x$ and project to closed loops.

Write $t=\|P_-x\|^2$. The connection integral along the first path is $\pi(1-t)+3\pi t=\pi+2\pi t$, since both spectral components have constant norm. Multiplying by the negative accumulated connection phase gives the horizontal lift. Its endpoint relative to its start is therefore $e^{-2\pi Ct}$. On the second path $SBS^{-1}=B^{-1}$ implies $SC=-CS$, so $CS$ is skew-symmetric and $\langle Cz,Sz\rangle_{\mathbb R}=0$. This path is horizontal and its holonomy is $-1$. The two Berry transports agree exactly at $t=1/2$. Specifying the continuous interpolation matters here. The complex rays of $x$ and $Sx$ are orthogonal, so their endpoint inner product has no phase angle.

For a [Pell address](#mirror-arc-octant-pell-arc-clock-resolution) $x=w/\sqrt N$, the spectral mass satisfies $2t=1-\sqrt2 K/N$. Along the sequence $D=N^2-2K^2=1$, $K\ge0$, the first horizontal phase has angle $-\pi(1-\sqrt{1-N^{-2}})$, whose product with $N^2$ tends to $-\pi/2$. The second path always has half-turn holonomy. Thus on the same inputs and gate checkpoints the input-adapted shortest-arc duration ratio tends to one, while the circular separation between the Hopf phases of the specified continuous gate implementations tends to $\pi$. The duration experiment uses shortest arcs for each input. The phase experiment transports along the stated control paths. A physical interference measurement would require a coherent reference calibrated to this complex structure and connection.

<a id="mirror-arc-octant-four-rational-directions-clock"></a>

**How closely can an observer using the fewest rational preparation directions bring the two route times together?** `MODEL / ARGUED` Use the [shared device with a root-mean-square speed budget](#mirror-arc-octant-observer-rms-universal-timing). Choose a primitive address $w\in\mathbb Z^8$, with $N=w^\mathsf{t}w$ and $K=w^\mathsf{t}Bw$. Prepare unit representatives of the four lines $w,Bw,B^2w,B^3w$ with equal probabilities. Each line projector has rational entries. Since $B^4=-I$, conjugation by $B$ cycles the four projectors and their average $G$ commutes with $B$. The four integer representatives are independent. A rational dependence would give a nonzero polynomial $p$ of degree at most three with $p(B)w=0$. The relation $B^4+I=0$ and irreducibility of $X^4+1$ over the rationals would then give $w=0$ by Bézout's identity. This also proves minimality. The image of any nonzero rational second-moment matrix commuting with $B$ is a rational $B$-invariant space. A nonzero rational vector in that space supplies four independent orbit vectors by the same argument. A finite mixture of pure directions realizing such a moment matrix therefore needs at least four directions.

On each of the four lines the expectation of $H=(B+B^\mathsf{t})/2$ in the normalized input is $K/N$. Its negative spectral weight is $t=(1-\sqrt2 K/N)/2$. The ratio of the minimum RMS-clock duration of the four $B$ steps to that of the two $S$ steps is $R=\sqrt{5-4\sqrt2 K/N}$. The [integer address defect](#mirror-arc-octant-pell-arc-clock-resolution) $D=N^2-2K^2\ge1$ gives

$$
R\ge\sqrt{5-4\sqrt{1-N^{-2}}}.
$$

Iterating $I+B+B^\mathsf{t}$ from $w=e_0$ attains the bound at $N=1,3,17,99,\ldots$ since $D=1$ and $K\ge0$ along this sequence. Consequently the global lower limit of $N^2(R-1)$ over these four-direction orbit preparations as $N\to\infty$ is $1$. On the same address sequence the input-adapted shortest-arc clock gives the limiting coefficient $2/\pi$. The coefficients distinguish two specified timing operations on the same signed endpoint and gate checkpoints. The cost $N$ is the squared norm of the integer orbit seed.

<a id="mirror-arc-octant-pell-prime-landau-readout"></a>

**Which frequencies contribute a height drift when the Pell arc clock and a prime clock use the same classical zero?** `MODEL / ARGUED` The [integer recurrence approaching equal arc times](#mirror-arc-octant-pell-arc-clock-resolution) multiplies $N+\sqrt2 K$ by $\eta=3+2\sqrt2$ at each step. Give an external readout the two angles $\theta=\gamma\log2$ and $\phi=\gamma\log\eta$ modulo $2\pi$ at positive zero ordinate $\gamma$. This specifies an additional observation rule. For integer frequency $(k,m)$ the base is $X=2^k\eta^m$. If $m\ne0$, conjugating $\sqrt2$ to $-\sqrt2$ gives $X'=2^k\eta^{-m}\ne X$. Both $X$ and its reciprocal are then irrational. For $m=0$ and $k\ne0$ the base taken in the direction greater than one is the prime power $2^{|k|}$.

Counting positive ordinates with multiplicity, the book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and the fixed-frequency Landau formula give independent uniform angles in the count limit. At the finer height scale, any finite Fourier polynomial $F(\theta,\phi)=\sum_{k,m}c_{k,m}e^{i(k\theta+m\phi)}$ satisfies

$$
\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}(F(\theta,\phi)-c_{0,0})
=-\frac{\log2}{2\pi}\sum_{k\ne0}2^{-|k|/2}c_{k,0}.
$$

The count mean divides by $N(Y)$ and the height drift divides by $Y$. At this order averaging uniformly over the Pell angle before computing the prime-clock drift gives exactly the joint two-angle result. The formula applies to the indicated finite Fourier readouts. Hard stopping thresholds also require control of the limiting operations.

For example, take the nonnegative readings $F_\pm=(1+\cos\theta)(1\pm\cos\phi)/4$. Both have count limit $1/4$ and common height drift $-\log2/(8\pi\sqrt2)\approx-0.01950162$.

`CERT / NUM` For the first hundred thousand positive ordinates in Odlyzko's table, use input radii $3\cdot10^{-9}$, subtract $1/4$ from each reading and divide the total by the last ordinate. Interval arithmetic encloses the $F_+$ result between $-0.01948073$ and $-0.01948071$ and the $F_-$ result between $-0.01950559$ and $-0.01950557$. The finite-height readings resolve a difference. [Zero data and stated accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) [128-bit replay](https://github.com/the-omega-institute/trureturing-books/pull/6921#issuecomment-7387858523)

<a id="mirror-arc-octant-seam-two-read-memory"></a>

**How can reading the same path label twice give bright-port probabilities $1,\ 1/2,\ 0$?** `MODEL / ARGUED` On the [two-channel rational transport](#mirror-arc-octant-native-two-channel-spin-clock), an external path control coherently selects two equally weighted schedules. The first applies $B$ at each of four ticks. The second waits except for one $S$ on each of ticks $2,4$. Both start with the same unit quaternion in internal channel $0$. Their signed endpoints agree since $B^4=S^2=-I$. After ticks $1,2,3,4$, the first schedule has channel labels $1,0,1,0$, and the second has label $0$ throughout. A channel read at tick $2$ writes the same label on both routes. Now read at ticks $1,3$ instead.

Initialize a memory bit in $|0\rangle$. Leave it untouched on channel $0$ and apply a controlled write on channel $1$. With a fresh bit at each cut and $X|0\rangle=|1\rangle$, the final records are $|11\rangle$ and $|00\rangle$. Recombine the routes in phase and trace out the records. The bright-port probability is $1/2$. Reuse one bit instead and specify $X|1\rangle=|0\rangle$. Since $X^2=I$, both routes leave $|0\rangle$, restoring unit bright probability. A third device reuses a bit with $J|0\rangle=|1\rangle$ and $J|1\rangle=-|0\rangle$. Two controlled writes give $J^2=-I$. Reading the memory alone returns zero with certainty on both paths, yet the in-phase port is dark. All three values follow from $P_+=(1+\operatorname{Re}\langle m_S,m_B\rangle)/2$.

For a tunable rational rotation $U|0\rangle=c|0\rangle+s|1\rangle$ and $U|1\rangle=-s|0\rangle+c|1\rangle$, with $c^2+s^2=1$, fresh bits give $P_+=(1+c^2)/2$ and reuse gives $P_+=c^2$. Reporting the classical flip probability $s^2$ per write therefore leaves the terminal comparison underdetermined across devices with unspecified reuse and coherent writing rules. Here all writes are reversible and the raw labels are kept inside the apparatus between the cuts. Any permanently retained external copy of an orthogonal route tag enters the record overlap at recombination.

<a id="mirror-arc-octant-two-write-landau-orientation"></a>

**Can a prime frequency recover the orientation of two writes after the terminal histogram loses it?** `MODEL / ARGUED` In the [two-write coherent memory experiment](#mirror-arc-octant-seam-two-read-memory), let an external readout device set the rotations to $\alpha=\gamma\log2$ and $\beta=\gamma\log(3/2)$ at positive zero ordinate $\gamma$. The readout supplies these angles. Reuse one memory bit and turn the second write in either the same or the opposite direction. The bright probabilities are

$$
P_+=\tfrac12(1+\cos(\gamma\log3)),\qquad
P_-=\tfrac12(1+\cos(\gamma\log(4/3))).
$$

With fresh bits the probability is $P_f=(1+\cos\alpha\cos\beta)/2=(P_++P_-)/2$. Sampling positive ordinates with multiplicity and normalizing by their count $N(Y)$ gives $P_+$ and $P_-$ the same limiting histogram, the arcsine law on $[0,1]$. In fact $3$ and $4/3$ are multiplicatively independent since $3^a(4/3)^b=2^{2b}3^{a-b}=1$ forces $a=b=0$. By the book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and the fixed-frequency Landau formula, the count average of each nonconstant integer character vanishes. The two angles are thus independent uniform variables in the torus limit. Each reused-bit reading has limiting variance $1/8$, whereas the fresh-bit reading has variance $1/16$.

To recover the orientation, keep totals to a common height $Y$ and normalize the centered sum by height. Since $3$ is prime and $4/3$ is a noninteger,

$$
\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}(P_+-1/2)
=-\frac{\log3}{4\pi\sqrt3},\qquad
\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}(P_--1/2)=0 .
$$

Fresh bits give the mean of the two limits.

`CERT / NUM` For the first $100000$ positive ordinates of Odlyzko's table, divide by the last ordinate. Enclose each entry with radius $3\cdot10^{-9}$ and sum the two cosine formulas. The finite height readings lie in $[-0.05047206,-0.05047204]$ and $[0.000029779,0.000029781]$ for the two orientations, respectively. Only count, total intensity and height need be stored. The leading count law conceals an orientation difference retained by the height-normalized sums. [Zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1) · [Interval replay](https://github.com/the-omega-institute/trureturing-books/pull/6910#issuecomment-7386107504)

<a id="mirror-arc-octant-real-cut-rank-parity"></a>

**Why does every odd-dimensional real memory window distinguish these two throat routes on some input?** `MODEL / ARGUED` In the [two-channel model on eight rational coordinates](#mirror-arc-octant-native-two-channel-spin-clock), compare $B^4$ and $S^2$, both with total operator $-I$. Midway through four ticks their transports are $V=B^2=\operatorname{diag}(L_i,L_i)$ and $W=S=\operatorname{diag}(L_j,L_{-k})$. Take the first route's midpoint as coordinates. If it is $x$, the other midpoint is $Tx$, with $T=WV^{-1}=\operatorname{diag}(L_k,L_j)$, hence $T^2=-I$ and $T^\mathsf{t}=-T$. Use the same real orthogonal projection $P$ in both arms to read inside or outside a window, storing the result in a fresh binary Lüders pointer. In the first midpoint coordinates the effective projectors are $P$ and $Q=T^\mathsf{t}PT$.

For a real unit midpoint $x$, recombine within each pointer outcome and sum the two probabilities. The result is
$$
P_+(x)=1-\tfrac12\|(P-Q)x\|^2 .
$$
Indeed the two matched outcome amplitudes are $(P+Q)x/2$ and $(2I-P-Q)x/2$, up to a common terminal orthogonal map. Thus every input retains unit brightness exactly when $PT=TP$, or equivalently when the window is a $T$-invariant real subspace. Treating $T$ as multiplication by the imaginary unit shows that such a window has even real dimension. Since $T$ is a signed permutation here, choosing coordinate vectors in pairs with their $T$ images gives rational invariant windows of every allowed even dimension.

If $P$ has odd rank, its compression $PTP$ acts on the window by a real skew-symmetric matrix of odd size. It has a unit kernel vector $x$ in the window. The first route then returns inside with certainty, while $PTx=0$ makes the second return outside with certainty. Every odd-rank real window therefore attains $P_+=1/2$ on some input. This is a lower bound for all inputs since $-I\le P-Q\le I$. Some even-rank windows conceal the difference on every probe, and every odd-rank window admits perfect route discrimination on a suitable probe. The rank criterion uses the specified real orthogonal structure and the particular relative midpoint transport.
