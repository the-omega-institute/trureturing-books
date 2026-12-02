# D.5.19 Joint path probes and first-equator pulses

## D.5.19.1 Coherent control of an endpoint pointer and a spinor

<a id="joint-probe-coherent-pointer-half"></a>

**Can coherent erasure at the endpoint recover the two-turn transport despite the [mean-pointer discrepancy](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-native-semicircle-mixture-gap)?** `MODEL` Encode the pointer as a coherent three-dimensional state. Use common endpoint frames and align branch clocks, phases and auxiliary records. A control selects one native smooth semicircle. Normalized control preparation and a rank-one success projection give a successful operation $K=\sum_n z_n H_n$, with $\sum_n|z_n|\le1$ by Cauchy–Schwarz.

`ARGUED` Put $w=(i+j)/\sqrt2$ and $n_\pm=(i+j\pm k)/\sqrt3$. Substitution in $H_n=I-2nn^\mathsf T$ gives
$$
H_w=\tfrac34(H_{n_+}+H_{n_-})-\tfrac12 H_k.
$$
Prepare the three paths with amplitudes equal to the square roots of $3/8,3/8,1/4$, apply a minus sign on the $k$ branch and project back onto the prepared control. Then $K=H_w/2$ and the success probability is $1/4$ on every pointer input. Upon success the transport agrees with the two-turn target, including its action on a pointer entangled with a reference.

Two matrix elements bound the success rate directly. Put $L(X)=X_{kk}-X_{ij}$. Every native axis or body-diagonal semicircle has $|L(H_n)|\le1$, while $L(H_w)=2$. If $K=cH_w$, it follows that $2|c|\le\sum_n|z_n|\le1$. Thus $1/4$ is optimal for one controlled route choice and one rank-one success projection. Recording the success flags still identifies the preparation statistically.

<a id="joint-probe-shared-control-spin-or-pointer"></a>

**Can the same [coherently erased paths](#joint-probe-coherent-pointer-half) serve either a pointer or a spin probe?** `MODEL` Fix the book's [left-invariant spin reference](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-antipodes-right-joins-bisector-spin). An oriented semicircle has spin transport $S_n=-n$, which changes sign on reversing $n$. The probe belongs to the direct sum of distinguishable pointer and spinor sectors. The target acts as $H_w$ and $S_w$ on these sectors, with calibrated relative phases.

`ARGUED` For a spinor alone, equally weighted preparation and erasure on $n_\pm=(i+j\pm k)/\sqrt3$ give $(S_{n_+}+S_{n_-})/2=\sqrt{2/3}\,S_w$. Every allowed semicircle obeys $|n\cdot w|\le\sqrt{2/3}$. Projecting the successful operator's spin coefficient onto $w$ therefore bounds the success probability by $2/3$, which this choice attains.

Now require one control to give the same success amplitude in both sectors. Keep the [pointer experiment's](#joint-probe-coherent-pointer-half) line probabilities $3/8,3/8,1/4$ and its minus sign on the third line. On each body-diagonal line choose the two orientations with conditional probability difference $\sqrt{2/3}$. Balance the two orientations on the $k$ line. Orientation reversal preserves the pointer transport. The $k$ spin contributions cancel and the body diagonals give $(3/8)\sqrt{2/3}(S_{n_+}+S_{n_-})=S_w/2$. The common success operation is $(H_w\oplus S_w)/2$, with probability $1/4$ on every superposition of sectors. The pointer sector already enforces the matching upper bound.

<a id="joint-probe-shared-path-tensor-witness"></a>

**If a pointer and a spinor travel together, does the [simulation of either probe](#joint-probe-shared-control-spin-or-pointer) reproduce every joint reading?** `MODEL` Carry both probes on the selected smooth route, which applies $H_n\otimes S_n$. Compare process amplitudes coherently at the endpoint. One controlled route choice followed by erasure gives an operator in the complex linear span of these tensor products. Keep $w=(i+j)/\sqrt2$.

`ARGUED` For a pointer operator $A$ take $h(A)=A_{kk}-A_{ii}$. For a spin operator $B$ take $s(B)$ to be minus its quaternion $j$ coefficient, extended complex linearly. A calibrated process reference can read the linear functional $h\otimes s$. On a single semicircle its value is
$$
h(H_n)s(S_n)=2(n_i^2-n_k^2)n_j.
$$
It vanishes for every native axis. Every body diagonal satisfies $n_i^2=n_k^2$, so it also vanishes there. Every coherent sum preserves this zero. The two-turn target $H_w\otimes S_w$ gives $1/\sqrt2$. Hence a shared smooth-route address permits no nonzero success amplitude that reproduces the entire joint transport.

With independent route controls on the two probes, [pointer success](#joint-probe-coherent-pointer-half) at $1/4$ and [spin success](#joint-probe-shared-control-spin-or-pointer) at $2/3$ give joint success probability $1/6$. Whether the two probes are required to travel together changes the observable result.

<a id="joint-probe-coherent-pointer-rh-delay"></a>

**How can a clock mismatch be detected in the [coherent smooth-path simulation](#joint-probe-coherent-pointer-half)?** `MODEL` Use the ultrastatic product of the unit sphere and time, in units with light speed one. The two-turn path has length $3\pi/2$, travels at $3/5$ and arrives at $T=5\pi/2$ with proper time $2\pi$. Each body-diagonal semicircle travels at $4/5$ and waits $5\pi/4$ before arrival, matching both clocks. The third semicircle, through $k$, travels at $3/5$ and waits $5\pi/6$. It arrives simultaneously with proper time $13\pi/6$. Its excess proper time is $D=\pi/6$. Erase all other distinguishing records and use a common zero clock so this arm retains the phase $e^{i\delta}$, where $\delta=g\gamma D$.

`ARGUED` The success operation becomes $K(\delta)=H_w/2+(1-e^{i\delta})H_k/4$. In separate preparations aim the pointer along $w=(i+j)/\sqrt2$ and $v=(i-j)/\sqrt2$. Averaging over the [normalized paired-zero clock](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives the per-attempt success probabilities
$$
P_w=\frac{1+F_\eta(gD)}8,\qquad
P_v=\frac{5-3F_\eta(gD)}8,\qquad
P_v-P_w=\frac{1-F_\eta(gD)}2.
$$
At zero gain both preparations give $1/4$. In the full-spectrum explicit formula the difference meets its first positive prime corner at $g=6\log2/\pi$, with right-minus-left derivative jump $-\pi\eta\log2/(12Z\sqrt2)$. Counting the successes and failures separately for the two input preparations gives this readout.

<a id="joint-probe-rational-second-catalog-tensor"></a>

**The [joint probe](#joint-probe-shared-path-tensor-witness) distinguishes the original smooth routes. What changes if the same gate set can be operated at one additional rational orientation?** `MODEL` Fix the target and observation frame. Add a gate setting physically rotated about $k$ with cosine $3/5$ and sine $4/5$. Together the original and rotated settings supply smooth semicircles with directions
$$
n_1=i,\quad n_2=j,\quad n_3=(3i+4j)/5,\quad n_4=(-4i+3j)/5 .
$$
Both probes travel on the same route in each arm. Erase coherently using a common calibrated endpoint frame.

`ARGUED` Set $a=(7,-7,35,5)/(24\sqrt2)$. Expanding the four independent planar cubic coefficients gives $\sum_r a_r n_r^{\otimes3}=w^{\otimes3}$ for $w=(i+j)/\sqrt2$. Contracting two indices gives $\sum_r a_r n_r=w$ as well. With $H_n=I-2nn^\mathsf T$ and $S_n=-n$, the two identities imply $\sum_r a_r H_{n_r}\otimes S_{n_r}=H_w\otimes S_w$. Write $L=\sum_r|a_r|=9/(4\sqrt2)$. Preparing and projecting with amplitudes $\sqrt{|a_r|/L}$ and applying the sign of $a_r$ on each branch gives state-independent success probability $1/L^2=32/81$.

A single route still faces an arithmetic restriction. A rational orthogonal map taking an axis or a body diagonal to the line of $w$ would send its integer direction vector to $(\lambda,\lambda,0)$ for a rational $\lambda$. Norm preservation forces $2\lambda^2=1$ or $3$, neither of which has a rational solution. The four rationally oriented amplitudes nevertheless give the exact joint transport.

<a id="joint-probe-rational-joint-success-supremum"></a>

**With [an additional rational orientation](#joint-probe-rational-second-catalog-tensor), how close can success get to one while the joint transport stays exact?** `MODEL` Fix $w=(i+j)/\sqrt2$ and allow finitely many rational spatial rotations of the available gates. The control selects a single route and the endpoint erasure has one coherent success port. First use the four directions $i,j,ci+sj,-si+cj$ with positive rational $c,s$ satisfying $c^2+s^2=1$.

`ARGUED` Expanding the four cubic tensors gives a decomposition of $w^{\otimes3}$ with coefficients
$$
(a_1,a_2,a_3,a_4)=\frac{(s^2-c^2,\ c^2-s^2,\ c+s,\ s-c)}{2\sqrt2\,cs}.
$$
The preceding joint pointer–spin construction succeeds with probability $L^{-2}$, where $L=\sum_r|a_r|=(\max(c,s)+|s^2-c^2|)/(\sqrt2\,cs)$. Take rational $r$ tending to $\sqrt2-1$ and set $c=(1-r^2)/(1+r^2)$, $s=2r/(1+r^2)$. Then $L\to1$. Every accepted transformation is already exact. Its probability approaches one.

Suppose a finite setting succeeded with probability one. Write $U_n=H_n\otimes S_n$ for the joint unitary on each arm and $z_n$ for its coefficient. All $U_n$ have the same Hilbert–Schmidt norm and $\sum|z_n|\le1$. Equality in the triangle inequality forces each contributing $U_n$ to be proportional to $U_w$ by a phase. Equality of simple tensors then makes the pointer reflections proportional. Their traces are one, so the reflections coincide and $n=\pm w$. The [rational norm constraint](#joint-probe-rational-second-catalog-tensor) excludes such an individual route. One is thus the supremum for these exact simulations, and every finite rational setting has success probability strictly below one.

<a id="joint-probe-joint-choi-one-sided"></a>

**When the [pointer and spinor travel together](#joint-probe-shared-path-tensor-witness), can a single endpoint measurement identify the two-turn target with zero false alarms on native smooth paths?** `MODEL` Prepare the six-dimensional joint probe maximally entangled with a six-dimensional reference. Transport along $n$ produces the normalized process vector $v_n=\operatorname{vec}(H_n\otimes S_n)/\sqrt6$. At the endpoint measure the projector onto the orthogonal complement of the span of the native smooth process vectors. Every native smooth route and every coherent combination gives zero counts in that port.

`ARGUED` Put $d=m\cdot n$. The process-vector inner product is $d(4d^2-1)/3$, since the trace of the pointer matrix product is $4d^2-1$ and the spin matrix inner product is $2d$. For integer-direction calculations set $V_a=\|a\|^3 v_{a/\|a\|}$. Its Gram inner product is
$$
G(a,b)=\frac{4(a\cdot b)^3-(a\cdot b)\|a\|^2\|b\|^2}{3}.
$$
Take $a=i+j$, so $\|V_a\|^2=8$, and let $b_\pm=i+j\pm k$. Compare
$$
B=(V_i+V_j)/2+(V_{b_+}+V_{b_-})/4
$$
with $V_a$ by taking inner products against the three axes and four representatives of the body-diagonal lines. The formula gives matching entries throughout: $2/3$ on each of $i,j$, $20/3$ on each of $b_+,b_-$, and zero on the remaining directions. Thus $B$ is the orthogonal projection and $\|B\|^2=4$. The target clicks in the selected port with probability $(8-4)/8=1/2$. Any positive measurement effect with zero false alarms on all smooth routes must annihilate their whole span. On this fixed preparation its detection probability is therefore at most $1/2$.

<a id="joint-probe-uniform-address-joint-synthesis"></a>

**What address resources does the [exact synthesis with four rational directions](#joint-probe-rational-second-catalog-tensor) require?** `MODEL` Prepare and erase the uniform state on $N=64^m$ address strings, $m\ge1$. Decode each address to one of the four semicircles and one sign $+1$ or $-1$. The radix is 64 and the routing table is part of the experiment. Let $d_j$ be the excess of positive over negative addresses for route $j$. The success operator is $N^{-1}\sum_j d_jU_j$, with $U_j=H_{n_j}\otimes S_{n_j}$.

`ARGUED` The four $U_j$ are linearly independent. Taking the pointer partial trace recovers the linear coefficient because $\operatorname{tr}H_n=1$. Removing the linear term from the original matrix elements then recovers $n^{\otimes3}$. The four planar cubic tensors are independent by the homogeneous Vandermonde determinant for four distinct projective directions. Exact synthesis therefore forces the net address counts to be a multiple of $(7,-7,35,5)$. Its entries have greatest common divisor one, so the multiplier is an integer. Each positive multiple costs at least $54$ addresses, giving the maximum $t=\lfloor N/54\rfloor$. The remaining $N-54t$ addresses come in pairs and can cancel with opposite signs on the same route. Thus the optimal success probability is
$$
P_m=\frac{1152}{N^2}\left\lfloor\frac{N}{54}\right\rfloor^2 .
$$
One layer of 64 addresses gives $P_1=9/32$. Increasing the control depth brings $P_m$ to the limit $32/81$. Since three divides $54$, no finite $64^m$ removes the remainder.

<a id="joint-probe-double-catalog-joint-optimum"></a>

**Can the body-diagonal semicircles improve joint success when all routes in the [two settings with cosine $3/5$ and sine $4/5$](#joint-probe-rational-second-catalog-tensor) are available?** `MODEL` One control can choose any smooth axis or body-diagonal semicircle in either setting. The pointer and spinor travel together. A single coherent success port must implement $U_w=H_w\otimes S_w$ exactly on every input.

`ARGUED` For $n=(x,y,z)$ take the cubic
$$
f(n)=x^3+\tfrac92x^2y-y^3.
$$
It is a linear reading of the joint process amplitude. The pointer partial trace gives the linear spin coefficient. Removing the linear term from the joint matrix entries gives every component of $n^{\otimes3}$. On the four planar directions $i,j,(3i+4j)/5,(-4i+3j)/5$, the values of $f$ are $1,-1,1,1$. On $k$ it vanishes. Insert the unnormalized body-diagonal planar coordinates $(\pm1,\pm1)$ or their rotated images into the cubic. The values are $\pm9/2$ or $\pm5/2$. Normalizing divides by $3\sqrt3$, giving absolute value at most $\sqrt3/2$. Reversing a direction changes the sign.

Every available semicircle thus has $|f(n)|\le1$, while $f(w)=9/(4\sqrt2)$. If $cU_w=\sum_n z_nU_n$ is the success operation, then $|c| f(w)\le\sum_n|z_n|\le1$. The success probability is at most $32/81$, attained by the [four-axis construction](#joint-probe-rational-second-catalog-tensor). Saturation forces every body-diagonal contribution to have zero weight.

<a id="joint-probe-perfect-one-shot-shared-probe"></a>

**Can changing the [joint probe preparation](#joint-probe-joint-choi-one-sided) raise the two-turn detection probability from one half to one?** `MODEL` Take the calibrated oriented target bisector $w=(i+j)/\sqrt2$ and set $t=(i-j)/\sqrt2$. Prepare a spin-one coherent pointer and a spin-half probe polarized along the same direction $d$. Use the four directions $+k,-k,+t,-t$ with weights $1/6,1/6,1/3,1/3$. Keep a coherent purification using four orthogonal reference labels and denote the full input by $\Psi$. At the endpoint project onto the known target output $(U_w\otimes I)\Psi$.

`ARGUED` Put $a=w\cdot n$. The relative spin rotor is $g=(-w)^\dagger(-n)=-wn=a-w\times n$. Its spatial rotation $R(g)$ gives the relative pointer transport, since $R(-n)=-H_n$. The joint relative transport is therefore $R(g)\otimes g$. A spin-one coherent state is the symmetric product of two aligned spin-half states. For three aligned factors the matrix element is the cube of $a\pm i(w\times n)\cdot d$, with the sign depending on the spin convention. Pairing opposite polarizations cancels the imaginary part. With $b=t\cdot n$ and $c=k\cdot n$, the overlap between the target output and the candidate output reduces to
$$
\langle\Psi|(U_w^\dagger U_n\otimes I)|\Psi\rangle
=a(a^2-b^2-2c^2).
$$
For axes $i,j$ we have $a^2=b^2,c=0$. On the $k$ axis $a=0$. A body diagonal has either $a=0$ or $b=0$ and $a^2=2c^2$. Every native smooth semicircle therefore has zero overlap, as does every coherent combination. The two-turn target has overlap one. This ideal endpoint measurement distinguishes the specified target from these smooth routes in one traversal. It uses a known bisector, shared transport and a reference kept coherent through readout.

<a id="joint-probe-unknown-bisector-universal-port"></a>

**If the laboratory axes are known but the two-turn bisector is unknown, how often can a [joint probe](#joint-probe-joint-choi-one-sided) detect the bends in one traversal?** `MODEL` Any of the six unoriented face-diagonal lines may be the target. Send the pointer and spinor together once and allow a retained reference. Require one success port with zero false alarms for every native smooth semicircle. Score the least detection probability over the six targets.

`ARGUED` Cube rotations permute the six targets transitively. Average any strategy over these rotations and retain the setting label. Each target now has the original average detection probability. The input can be purified. The six-dimensional probe splits into spin $3/2$ and spin $1/2$ sectors, still inequivalent and irreducible on the binary octahedral group. For the identity, six quarter turns, eight third turns and nine half turns, the spin-$3/2$ character magnitudes are $4,0,1,0$ and the spin-$1/2$ magnitudes are $2,\sqrt2,1,0$. The two characters have zero inner product. The symmetrized probe density is therefore uniform in each sector with weight $p$ on spin $3/2$.

Put $d=m\cdot n$. The two sectors give normalized output overlaps $2d^3-d$ and $d$, respectively, hence $G_p(d)=2p\,d^3+(1-2p)d$. Write $v_n$ for the output at unit direction $n$ and $V_a=\|a\|^3 v_{a/\|a\|}$. For $a=i+j$, the [projection onto the native smooth span](#joint-probe-joint-choi-one-sided) is again $B=(V_i+V_j)/2+(V_{i+j+k}+V_{i+j-k})/4$, as one checks by taking the seven inner products using $G_p$. The squared residual is $6p$ out of $\|V_a\|^2=8$. Every zero-false-alarm port annihilates the smooth span, giving the bound $3p/4$. A purification of the uniform spin-$3/2$ input and projection onto that span's orthogonal complement attain **$3/4$** on all six lines with a single port.

## D.5.19.2 Reading the order of the waypoints at the first equator crossing

<a id="joint-probe-first-hit-pulse-reads-order"></a>

**The routes through $i,j$ and $j,i$ share their bisector. Can one operation during travel reveal their order?** `MODEL` Both paths run from $p=1$ to $-p$ along three quarter circles at speed $3/5$, taking coordinate time $5\pi/2$ and proper time $2\pi$. Their endpoint pointer, spin and zero clocks coupled only to total proper time agree. Trigger an ideal pulse on the first equator hit that reverses the phase of the pointer component along $p$, acting as $I-2pp^\mathsf T$. At each equator point $p$ is a unit tangent, so the pulse requires no prior identification of the first waypoint.

`ARGUED` Let $u$ be that first waypoint and $P_u$ the transport from the north pole to $u$. The first leg sends $P_uu=-p$, so the pulse pulled back to the input frame is $P_u^{-1}(I-2pp^\mathsf T)P_u=I-2uu^\mathsf T$. Removing the common known transport $H_w$ at the endpoint leaves exactly this operation. Prepare $x=(i+k)/\sqrt2$. A first hit at $i$ gives $(-i+k)/\sqrt2$ and a first hit at $j$ gives $(i+k)/\sqrt2$. These states are orthogonal, permitting a single ideal readout to distinguish the two orders. The additional observable comes from the pulse at first passage. On the real tangent space the pulse has determinant minus one. Its negative is a spatial half-turn about the polar tangent, producing the same two orthogonal final rays.

<a id="joint-probe-first-hit-rh-order-clock"></a>

**With both paths synchronized in total proper time, can a [first-equator pulse](#joint-probe-first-hit-pulse-reads-order) driven by the zero clock distinguish the waypoint order?** `MODEL` Compare first $i$ then $j$ with first $j$ then $i$. Set $\delta=g\gamma$, drawing a signed ordinate with the [zero clock using the frozen classical RH](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) and normalized characteristic function $F_\eta$. At first passage multiply the polar component of the pointer by $e^{i\delta}$. Path lengths, speeds, total proper times and endpoint calibration agree. Prepare $x=(i+k)/\sqrt2$ and detect $y=(-i+k)/\sqrt2$ in the calibrated output.

`ARGUED` A first hit at $i$ gives $(e^{i\delta}i+k)/\sqrt2$ after calibration. A first hit at $j$ always gives $x$. Pairing makes $F_\eta(g)$ real. Averaging over the hidden ordinate makes the first output diagonal in $x,y$ with weights $(1+F_\eta(g))/2,(1-F_\eta(g))/2$. The $y$ port therefore never falsely reports first $i$ on the other order, and detects first $i$ with probability $[1-F_\eta(g)]/2$. This is the best such rate for the specified input since a zero-false-alarm effect must annihilate $x$. For equally likely orders with a guess required every time, the optimal correctness is $(3-F_\eta(g))/4$. The full-spectrum port probability has its first positive prime corner at $g=\log2$, with right-minus-left derivative jump $-\eta\log2/(2Z\sqrt2)$. The location of the pulse produces the distinction although the total clock difference vanishes.

<a id="joint-probe-first-hit-all-ordered-classes"></a>

**How finely does a [first-hit phase pulse](#joint-probe-first-hit-pulse-reads-order) resolve the twenty-four ordered waypoint pairs?** `MODEL` Multiply the polar component by a known $z=e^{i\delta}$ on first passage. Repeat the same unknown route and reconstruct its full three-dimensional endpoint pointer operation up to a common phase. In the $i,j$ plane let $s=\pm1$ be the product of the two waypoint coordinate signs. The spectator axis $k$ stays fixed.

`ARGUED` The endpoint operation is $H_w[I+(z-1)uu^\mathsf T]$, where $u$ is the first waypoint. Fix the common phase using the spectator component. In the $i,j$ plane the orders starting on the $i$ and $j$ axes give respectively
$$
-s\begin{pmatrix}0&1\\z&0\end{pmatrix},\qquad
-s\begin{pmatrix}0&z\\1&0\end{pmatrix}.
$$
The unique nonzero diagonal entry identifies the spectator and separates the three coordinate planes. Within a plane, for $z\ne\pm1$ the two off-diagonal entries identify both $s$ and the first axis. This gives twelve distinct processes, each retaining only the ambiguity of reversing both waypoints. For $z=1$ only the sign product is visible within a plane. For $z=-1$, reversing that product and swapping the order leave the matrix unchanged. Both cases give six processes. The half-cycle phase that cleanly separates a known pair of orders thus merges other routes in the full catalogue.

<a id="joint-probe-two-hit-echo-clock-sharing"></a>

**If the [zero-clock pulse](#joint-probe-first-hit-rh-order-clock) is applied on entering and leaving the equator, does the second pulse strengthen or erase the order reading?** `MODEL` The route first hits the equator at $u$ and starts leaving it at $v$. Both events add a phase to the polar component $p$. Throughout the equatorial leg from $u$ to $v$, $p$ is the same parallel tangent vector. Pulling the two pulses back to the initial frame makes both act on $u$, so their phases add. Continue reading the $y$ port on the first-$i$ route. The corresponding first-$j$ port stays dark.

`ARGUED` With a common $\gamma$ and gains of the same sign, the port probability is $[1-F_\eta(2g)]/2$. Opposite gains on the same draw cancel the phase in every trial. Independent draws give $[1-F_\eta(g)^2]/2$ with either sign choice. Let $\alpha$ be the fraction of common-clock same-sign trials, $\beta$ the fraction of common-clock opposite-sign trials and $q=1-\alpha-\beta$ the independent fraction. Then
$$
P(g)=\frac{1-\alpha F_\eta(2g)-\beta-qF_\eta(g)^2}{2}.
$$
The right-minus-left derivative jump of the full-spectrum curve at $g=(\log2)/2$ is $-\alpha\eta\log2/(Z\sqrt2)$ because the independent term is smooth there. This jump fixes $\alpha$. At any gain with $F_\eta(g)^2\ne1$, divide the measured $2P(g)-\alpha[1-F_\eta(2g)]$ by $1-F_\eta(g)^2$ to obtain $q$, hence all three fractions. The comparison uses a known first-$i$ route and the specified phase intervention at both waypoints.

## D.5.19.3 Identifying the bisector from successful endpoint measurements

<a id="joint-probe-six-bisector-rays"></a>

**After the [universal detector](#joint-probe-unknown-bisector-universal-port) fires, can its remaining joint state identify the bisector line?** `MODEL` Take six equally likely lines represented by $i+j,i-j,i+k,i-k,j+k,j-k$ and normalize their directions. Write $r_1,\ldots,r_6$ for the unit residual states in the success port of the spin-$3/2$ experiment. Every line has the same detection probability, so the prior stays uniform.

`ARGUED` Subtract the smooth projections from the preceding $G_1$ overlaps and normalize the residuals. Their Gram matrix is
$$
G=\frac12\begin{pmatrix}
2&0&-1&-1&-1&-1\\0&2&-1&-1&1&1\\-1&-1&2&0&-1&1\\-1&-1&0&2&1&-1\\-1&1&-1&1&2&0\\-1&1&1&-1&0&2
\end{pmatrix}.
$$
Multiplication gives $G^2=2G$ with trace six. The states span three dimensions and obey $\sum_a|r_a\rangle\langle r_a|=2I$ on their span. Use the six effects $|r_a\rangle\langle r_a|/2$. Each input then receives its correct label with probability $1/2$. For any measurement the mean correct-label probability is bounded by the sum of the effects' traces divided by six, namely $3/6$. This proves optimality conditional on the port firing. Counting both steps, each attempt confirms the bends and correctly guesses the line with probability $3/8$. Opposite waypoint orders still share a line.

<a id="joint-probe-k-successful-bisector-memories"></a>

**If the [same face-diagonal bisector](#joint-probe-six-bisector-rays) is held fixed across $k$ independent successful probes, how can the observer pool the memories?** `MODEL` The six lines are equally likely. Each success retains a copy of $r_a$. Put $t=2^{-k}$. The Gram matrix $G_k$ of the joint memories $r_a^{\otimes k}$ is the entrywise $k$th power of the single-copy matrix.

`ARGUED` For odd $k$ the off-diagonal signs persist and the eigenvalues are $1+2t,1-2t$, each threefold. For even $k$ only the three orthogonal pairs have zero overlap and every other off-diagonal entry is $t$. The adjacency matrix of the three pairs gives eigenvalues $1+4t,1-2t,1$, with multiplicities one, two and three. Let $X$ have the six inputs as columns. The square-root measurement uses columns $XG_k^{-1/2}$, taking the inverse on the support. Symmetry gives $\sqrt{G_k}$ a common diagonal $h=\operatorname{tr}\sqrt{G_k}/6$, so the correct-guess probability is $h^2$. For the matching bound use the dual operator $Y=h\sqrt{XX^\dagger}/6$ on the support. Each input $x$ has $\langle x|Y^{-1}|x\rangle=6$ and hence $Y\ge |x\rangle\langle x|/6$. Its trace is $h^2$.

Suppose the observer may report an inconclusive result but every direction label must be correct. Averaging over cube rotations gives equal conclusive probability $s$ on each line. Orthogonal labels on success require the failure Gram matrix $G_k-sI$ to be positive semidefinite. Conversely every such remainder gives an isometric implementation. The best conclusive probability is therefore $1-2^{1-k}$. One accepted record allows guessing, while two accepted records identify the direction without error half the time. These are conditional probabilities. For $k$ independent trials from the start the probability of obtaining all $k$ accepted records is $(3/4)^k$.

<a id="joint-probe-one-traversal-unambiguous-label-obstruction"></a>

**Can a single joint traversal sometimes report a specific bisector with no false reports on any other bisector or smooth route?** `MODEL` The unknown route is one of the [six face diagonals](#joint-probe-six-bisector-rays) or a native smooth semicircle. Allow any preparation, reference and endpoint measurement. Carry the pointer and spinor on the route only once.

`ARGUED` First use a maximally entangled input on the full six-dimensional probe to vectorize the process. This representation is injective. Subtract the smooth-span projection for each face diagonal. The normalized residuals still have the [six-line Gram matrix](#joint-probe-six-bisector-rays): taking $p=2/3$ in $G_p(d)$ multiplies all residual inner products by the same factor before normalization. Hence $\sum_b |r_b\rangle\langle r_b|=2I$. Apply the identity to $r_a$ and remove its own term to obtain $r_a=\sum_{b\ne a}r_b\langle r_b|r_a\rangle$. Each target **process operator** is thus in the linear span of the five other targets and the smooth processes. This relation survives every choice of input and reference. An endpoint effect annihilating the other outputs must also annihilate the target it would label.

When the same route may be used twice, [two accepted memories](#joint-probe-k-successful-bisector-memories) give a concrete procedure. Each bend detector succeeds with probability $3/4$. Given two successes, an error-free direction label is possible with conditional probability $1/2$. Each target therefore yields its correct bisector with probability $9/32$ per attempted pair, with no false reports on smooth paths or other directions.
