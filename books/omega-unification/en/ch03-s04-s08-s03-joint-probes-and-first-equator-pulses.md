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

## D.5.19.4 Optimal pulses and exact order recovery in two traversals {#joint-first-optimal-readout}

<a id="joint-probe-first-hit-quarter-phase-catalogue"></a>

**Which equator pulse best distinguishes the [twelve ordered-route classes](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-first-hit-all-ordered-classes) in one traversal?** `MODEL` Use a uniform prior and a pointer maximally entangled with a three-dimensional reference. Apply $z=e^{i\delta}$ on the first equator hit. Different coordinate planes have disjoint matrix-entry support, so the plane can be identified exactly. The four normalized process vectors for one plane are $(1,-s,-sz)/\sqrt3$ and $(1,-sz,-s)/\sqrt3$ with $s=\pm1$.

`ARGUED` Put $c=\cos\delta$. Distinct outputs have overlap magnitudes within a plane of $1/3,|1+2c|/3$ or $|1-2c|/3$. Taking $c=0$ minimizes the largest overlap. Every within-plane pair then has trace distance $2\sqrt2/3$. The frame operator, the sum of the four state projectors, has eigenvalues $4/3,4(1+c)/3,4(1-c)/3$. Swapping the off-diagonal coordinates and flipping their signs together permute the inputs transitively. The [symmetric square-root measurement](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-k-successful-bisector-memories) therefore attains the best guessing probability
$$
P(\delta)=\frac{\bigl(1+\sqrt{1+c}+\sqrt{1-c}\bigr)^2}{12}.
$$
A quarter-cycle pulse $z=\pm i$ gives $P=3/4$. The four process states in each three-dimensional plane subspace form an equiangular tight frame. The information about waypoint order changes with the phase applied at the same cut. At $z=1$ or $z=-1$ there are six distinct processes for twelve equally likely route labels. The formula includes the ambiguity between labels sharing a process.

<a id="joint-probe-all-inputs-first-hit-bound"></a>

**The [quarter-cycle pulse](#joint-probe-first-hit-quarter-phase-catalogue) achieves $3/4$ correctness with a maximally entangled pointer. Can an arbitrary reference improve on this in one traversal?** `MODEL` The sole trigger is still the first equator hit, with one preset phase applied to the polar component. The twelve route classes are equally likely. The observer must guess one full class label and may prepare any joint pointer–reference state.

`ARGUED` Even if the plane is supplied in advance, its four full process matrices belong to one three-dimensional operator space. One matrix entry is the spectator diagonal and the other two are the opposite transfers within the plane. Acting on any one purified input produces four states spanning at most three dimensions. Their average correct-label probability is bounded by the sum of the four measurement effects' traces on that space divided by four, hence by $3/4$. Increasing the reference dimension leaves the bound unchanged. The [constructed readout](#joint-probe-first-hit-quarter-phase-catalogue) attains $3/4$ on every class and therefore also maximizes worst-case correctness. Reversing both waypoints still gives the same process label.

<a id="joint-probe-two-traversals-exact-order-class"></a>

**If the same unknown route can be used twice, can all twelve classes be decoded exactly beyond the [one-traversal bound of $3/4$](#joint-probe-all-inputs-first-hit-bound)?** `MODEL` Send one three-dimensional pointer on each traversal. Apply the first-equator phases $+\mathrm i$ and $-\mathrm i$, where $\mathrm i$ denotes the imaginary unit. Prepare the two inputs and a reference as $\sum_{a,b}\sqrt{W_{ab}}\,|a,b\rangle|a,b\rangle_R$, indexed by the three coordinate axes. Give every diagonal pair $W_{aa}=1/12$ and each of the six off-diagonal pairs weight $1/8$. The weights sum to one. Keep the reference until the joint endpoint measurement.

`ARGUED` Within a plane give the two plane axes values $e=1,-1$ and the spectator value zero. By the [two order matrices](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-first-hit-all-ordered-classes), the four classes relative to one fixed class have input phases $\mathrm i^{m e(a)}$ for $m=0,1,2,3$. The second pulse is conjugated, so the two uses together give $\mathrm i^{m(e(a)-e(b))}$. The difference is uniform modulo four: the three diagonal cells give residue zero total weight $1/4$, the two ordered cells between the plane axes give residue two weight $1/4$, and the remaining four cells give residues one and three weight $1/4$ each. The four characters are orthogonal, so the four joint outputs in a plane are pairwise orthogonal.

Different coordinate planes implement different transpositions. Their output labels differ on every common input basis vector, and retaining the reference makes the corresponding joint states orthogonal as well. Thus one endpoint projection decodes all twelve classes when the same unknown class is used twice with calibrated phases and reference. Simultaneous reversal of the two waypoints still belongs to the same class.

## D.5.19.5 Zero-clock errors, correlated probes and the rejection signal {#joint-first-zero-clock-and-rejection}

<a id="joint-probe-two-quarter-pulse-rh-noise"></a>

**When the [two-traversal decoder](#joint-probe-two-traversals-exact-order-class) sees two imperfect pulses driven by a common zero clock, which labels can be confused?** `MODEL` Keep the ideal weights and endpoint projections, and apply the conjugate pulses $\mathrm i e^{i\delta}$ and $-\mathrm i e^{-i\delta}$ with $\delta=g\gamma$. Draw a signed zero with the [full-spectrum Poisson weights](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes). Phases preserve each plane's support, so no event moves to a different plane.

`ARGUED` Take the route starting on the $i$ axis. Group the nine input cells by $e(a)-e(b)$ modulo four. Their noise-weighted amplitude sums are
$$
\frac14,\qquad \frac{1+e^{i\delta}}8,\qquad \frac{\cos\delta}4,\qquad \frac{1+e^{-i\delta}}8 .
$$
The four in-plane readout amplitudes are the discrete Fourier transform of these entries. The label two positions from the true one has zero amplitude in every trial because the even and odd groups have equal sums. Pairing positive and negative zeros makes the two neighbors equiprobable. Put $F_1=F_\eta(g),F_2=F_\eta(2g)$. The per-trial probabilities are
$$
P_{\rm correct}=(3+4F_1+F_2)/8,\quad
P_{\rm each\ neighbor}=(1-F_1)/8,\quad
P_{\rm opposite}=0,\quad P_{\rm reject}=(3-2F_1-F_2)/8 .
$$
They sum to one. The correct and rejection probabilities meet their first positive prime corner at $g=(\log2)/2$, with derivative jumps $+\eta\log2/(4Z\sqrt2)$ and its negative. The neighboring labels first meet a positive corner at $\log2$. These gain locations use the full-spectrum explicit formula. A finite zero table gives smooth readings.

<a id="joint-probe-two-cut-required-input-correlations"></a>

**Are the correlated input weights in the [exact two-traversal readout](#joint-probe-two-traversals-exact-order-class) necessary?** `MODEL` Keep the conjugate quarter-cycle pulses at first equator passage and allow a general parallel input. Purify it with a reference. Let $W_{ab}$ be the joint probabilities of the two pointers' coordinate labels. Perfect decoding of all twelve classes requires four mutually orthogonal joint outputs within each plane.

`ARGUED` Within a plane every relative process is diagonal in the input basis, so orthogonality depends only on $W$. Vanishing of the nonconstant Fourier coefficients is equivalent to uniformity of $e(a)-e(b)$ modulo four. For plane axes $i,j$ and spectator $k$, residue zero gives $\sum_a W_{aa}=1/4$, residue two gives $W_{ij}+W_{ji}=1/4$, and residue one gives $W_{ik}+W_{kj}=1/4$. Apply these equations in all three planes. Put $D_{ab}=W_{ab}-1/8$ for $a\ne b$. Then $D_{ab}=-D_{ba}$, and the remaining equations give $D_{ik}=D_{jk}$, $D_{ij}=-D_{jk}$ and $D_{ij}=D_{ik}$. Every off-diagonal cell is thus exactly $1/8$. The diagonal cells may be nonnegative with total $1/4$. These weights suffice when orthogonal reference labels record the input pair coherently.

Independent preparations would give $W_{ab}=p_aq_b$. Equal positive values for all off-diagonal cells force both marginals to be uniform, giving $1/9$ in each cell, incompatible with $1/8$. This proves a cross-traversal correlation requirement for this parallel readout.

<a id="joint-probe-neighbor-rejection-region"></a>

**Which noise models can be checked from one gain setting in the [two conjugate-pulse experiment](#joint-probe-two-quarter-pulse-rh-noise)?** `MODEL` Allow an arbitrary symmetric calibration phase $\delta$. Write $N$ for the summed probability of the two neighbors, $R$ for rejection and $X=1-\cos\delta\in[0,2]$. The port formulas give
$$
\mathbb E X=4N,\qquad \mathbb E X^2=4(3N-R).
$$

`ARGUED` The moment bounds $(\mathbb EX)^2\le\mathbb EX^2\le2\mathbb EX$ place every readout in
$$
0\le N\le\tfrac12,\qquad N\le R\le3N-4N^2 .
$$
Both boundaries are attainable. For the lower boundary take phases zero and $\pi$ with probability $2N$ on $\pi$. For the upper boundary keep the cosine equal to $1-4N$ and choose opposite phases symmetrically. Mixing the two laws at the same $N$ fills the entire interval between the boundaries. The ports therefore measure the cosine-deficit variance $4(3N-R-4N^2)$, although multiple phase laws can give the same interior probability pair. The paired zero clock obeys this feasibility test at every gain.

<a id="joint-probe-controlled-spin-lifts-common-reversal"></a>

**The [two pointer traversals](#joint-probe-two-traversals-exact-order-class) identify twelve classes. How can the observer distinguish the two histories obtained by reversing both waypoints?** `MODEL` Common reversal preserves the pulsed pointer transport and sends the oriented bisector $w$ to $-w$. In a fixed spin frame the spin operations $S_w=-w$ and $S_{-w}=-S_w$ differ by an overall sign. If only the endpoint channel is available, every fixed number of channel calls with an auxiliary system gives identical statistics, since a channel is insensitive to the operator's common phase.

`ARGUED` Add a calibrated spin bypass during the first traversal. For control zero, send the spin through an identity reference arm. For control one, transport it along the unknown route. In both arms the pointer traverses the prescribed route and receives its pulse. Start the control in equal superposition and align the branch clocks and auxiliary records. For spin input $\psi$ the additional state at the end is $(|0\rangle\psi+|1\rangle S_w\psi)/\sqrt2$ and can be held alongside the pointer outputs. Once the twelve-class label has been decoded, select a representative orientation $w_0$ and apply $S_{w_0}^\dagger$ on control one. The control then reads plus for the representative and minus for common reversal. The two outcomes are orthogonal, resolving all twenty-four signed histories within the same two traversals in this reference setting. An unknown fixed bypass phase can absorb a change of orientation by shifting by $\pi$, so the result requires phase calibration.

<a id="joint-probe-only-rejection-recovers-zero-clock"></a>

**Can the observer recover the zero clock using only the rejection flag of the [two-traversal reader](#joint-probe-two-quarter-pulse-rh-noise)?** `MODEL` Keep the same symmetric frequency law at every gain and set $D(g)=1-F(g)$. The rejection probability $R(g)=[2D(g)+D(2g)]/8$ is common to all twelve true route labels. The identity of a wrong neighboring label may be discarded.

`ARGUED` Solve for $D(g)=4R(g)-D(2g)/2$ and iterate to obtain
$$
D(g)=4\sum_{j=0}^{m-1}(-1/2)^j R(2^jg)+(-1/2)^m D(2^m g).
$$
The last term has magnitude at most $2^{1-m}$. With absolute error at most $\epsilon$ on every measured rejection probability, omitting the last term gives error at most $8(1-2^{-m})\epsilon+2^{1-m}$ and requires gains through $2^{m-1}g$. Exact rejection probabilities at all positive gains recover $F$. A symmetric probability law is uniquely determined by its characteristic function.

For the [full-spectrum Poisson zero clock](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes), take an integer $n\ge2$. At $g=\log n$ the fundamental and doubled frequencies sample $n$ and $n^2$. The rejection curve's right-minus-left derivative jump is $-\eta[\Lambda(n)/\sqrt n+\Lambda(n^2)/n]/(4Z)$. Both terms can be checked with the same arithmetic function. If $n$ is not a prime power the derivative is continuous there.

## D.5.19.6 Rejection among rare errors for growing zero tables {#joint-first-zero-cutoff-rejection}

<a id="joint-probe-rejected-fraction-small-gain"></a>

**At small gain the [two-traversal reader](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-two-quarter-pulse-rh-noise) rarely errs. Among the erroneous trials, does a fixed zero table give the same rejection share as the full zero clock?** `MODEL` Let $N$ be the total probability of either neighboring label and $R$ the rejection probability. Put $D(g)=1-F(g)$. The port probabilities give $N=D(g)/4$ and $R=[2D(g)+D(2g)]/8$. Wherever $D(g)>0$, the rejection share among errors is
$$
\frac{R}{R+N}=\frac{2+r}{4+r},\qquad r=\frac{D(2g)}{D(g)} .
$$

`ARGUED` For any symmetric phase sampling, $1-\cos(2x)=2(1-\cos x)(1+\cos x)$ implies $0\le r<4$. The upper bound is strict when $D(g)>0$ since every sample contributing positive weight has $\cos x<1$. For a fixed finite table with positive second moment $V$, $D(g)=Vg^2/2+O(g^4)$, so the rejection share tends to $3/4$ as the gain vanishes. The full Poisson-weighted paired spectrum has the small-gain cusp $D(g)\sim c_\eta |g|\log(1/|g|)$, giving $r\to2$ and a rejection share of $2/3$. The total error probabilities vanish in both cases while their internal proportions retain the effect of truncation.

<a id="joint-probe-moving-zero-cutoff-crossover"></a>

**Can the [finite-table and full-spectrum rejection shares](#joint-probe-rejected-fraction-small-gain) be joined by a computable limit as the zero table grows?** `MODEL` Keep signed ordinates through height $H$, normalize by their total mass $Z_H$, and fix the Poisson width $\eta>0$. Take $g\downarrow0$ with $gH\to a$ for $0<a<\infty$. Compare $g$ and $2g$ using the same table. Define
$$
J(a)=\int_0^a\frac{1-\cos u}{u^2}\,du .
$$

`ARGUED` Pairing gives $D_H(g)=1-F_{\eta,H}(g)$ as $2\eta/Z_H$ times the positive-ordinate sum $\sum_{\gamma\le H}(1-\cos(g\gamma))/(\eta^2+\gamma^2)$. The leading Riemann–von Mangoldt count is $T\log T/(2\pi)$. Restrict $u=g\gamma$ to $[\epsilon,a]$. The rescaled counting measure $g\,dN(u/g)/\log(1/g)$ converges weakly there to $du/(2\pi)$. Near zero, $1-\cos(g\gamma)\le g^2\gamma^2/2$ bounds the omitted part by $O(\epsilon)$ in the upper limit after division by $g\log(1/g)$. Take $g$ to zero and then $\epsilon$ to zero, using $Z_H\to Z$. Thus
$$
\frac{D_H(g)}{g\log(1/g)}\ \longrightarrow\ \frac{\eta}{\pi Z}J(a),\qquad
\frac{D_H(2g)}{D_H(g)}\ \longrightarrow\ r(a)=\frac{2J(2a)}{J(a)} .
$$
The rejection share among errors tends to $(2+r(a))/(4+r(a))$. As $a\downarrow0$, $J(a)\sim a/2$ gives the limit $3/4$. As $a\to\infty$, $J(\infty)=\pi/2$ gives $2/3$. Each finite positive $a$ yields a share strictly between them.

## Observing meridian phases and orthogonal routes {#probes-meridian-and-orthogonal-observations}

<a id="joint-probe-arc-klein-prime-endpoint-history-multiplicity"></a>

**When every instruction history is equally likely, how many histories reach a given projective endpoint?** `MODEL` In the [prime-rotor and throat experiment on the meridian](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-klein-word-growth-and-octree), fix $S$ rotations $A$ and $M\ge1$ throat operations $J$. Start at $1$ and choose uniformly among all distinct orderings. This specifies a sampling protocol. Using $JA=A^{-1}J$, write the endpoint as $A^eJ^{M\bmod2}(1)$. Distinct exponents give distinct projective rays. The coordinate-square window resolves $|e|$.

`ARGUED` Write each ordering as an operator product acting from right to left. The $M$ throats leave $M+1$ slots for rotations. Moving all the throats to the right gives the rotation exponents alternating signs, starting with a positive sign at the left. There are $p=1+\lfloor M/2\rfloor$ positive slots and $q=\lceil M/2\rceil$ negative slots. If $k$ rotations occupy negative slots, the resulting exponent is $e=S-2k$. Counting weak compositions in each group gives the number of histories at that endpoint,
$$
N_{S-2k}=\binom{S-k+p-1}{p-1}\binom{k+q-1}{q-1},\qquad 0\le k\le S.
$$
The total is $\binom{S+M}{M}$. Under uniform ordering, symmetry among the slots gives a mean of $S/(M+1)$ rotations per slot, so the signed exponent has mean $(p-q)S/(M+1)$.

Each endpoint ray at the first level $(7,1)$ has one history. At the second level $(55,8)$, the mean signed exponent rises to $55/9$. The extreme pair alone gives $N_{55}/N_{-55}=\binom{59}{4}/\binom{58}{3}=59/4$. For $e>0$ the square window gives probability $(N_e+N_{-e})/\binom{S+M}{M}$ for $|e|$, counting $e=0$ just once if present. To estimate the two frequencies separately, keep each sampled schedule on record. Repeat it on independent preparations to estimate the coordinate-square and diagonal projection probabilities, identify the endpoint from this calibrated pair, and then count schedules. Pooling one diagonal port across schedules gives only a weighted mean of the endpoint projection probabilities. These are counts of abstract gate orderings. A physical interference prediction also requires complex amplitudes for the histories and their relative phases.

<a id="joint-probe-arc-klein-prime-zero-pair-quadrature"></a>

**Does a prime clock read at conjugate zeros retain the directional bias of the throat order?** `MODEL` In the [meridian gate experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-klein-word-growth-and-octree), sample uniformly among orderings of $S\ge1$ rotations and $M\ge1$ throats. Write $p_e$ for the probability of signed endpoint exponent $e$. For each recorded schedule assign the unit phase $\exp(iet)$ and read its average $F(t)=\sum_e p_e\exp(iet)$. This is a phase average over labeled histories. Set $C(t)=\operatorname{Re}F(t)$.

`ARGUED` An odd number of throats leaves equally many positive and negative slots. Exchanging the two groups gives $p_e=p_{-e}$. If $M=2h$, there are $h+1$ positive slots and $h$ negative slots. Write $e=S-2k>0$. Distributing rotations among the two groups gives $p_e/p_{-e}=(S-k+h)/(k+h)$, hence
$$
p_e-p_{-e}=\frac{e}{S+M}(p_e+p_{-e}),\qquad
\operatorname{Im}F(t)=-\frac{C'(t)}{S+M}.
$$
The second identity follows by differentiating the finite cosine sum term by term. It gives a calibration check for the uniform preparation: the slope measured by scanning the cosine reading predicts the sine reading at the same setting.

Fix a prime $\ell$. By [the book's frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), write a nontrivial zero as $\rho=1/2+i\gamma$. Use the normalized prime factor $\ell^{\rho-1/2}$ as the clock, giving $t=\gamma\log\ell$. The conjugate zero supplies $-t$. The equal-weight pair average is exactly $[F(t)+F(-t)]/2=C(t)$, so it loses the signed sine reading even when the gate distribution is biased. Keeping the two signed readings separately tests the bias at settings with a nonzero sine component. The calculation uses one zero pair at a time.

<a id="joint-probe-arc-klein-three-history-phase-port"></a>

**Can an endpoint go dark at one port when every history takes the same time?** `MODEL` On the [prime-rotor and throat meridian](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-klein-word-growth-and-octree), use one rotation $A$ and two throats $J$, with one laboratory tick assigned to each instruction. The three operator products $AJJ,JAJ,JJA$ act on $1$ from right to left. From $J^2=1$ and $JAJ=A^{-1}$ their endpoint exponents are $+1,-1,+1$ in that order. Add an output register with two orthogonal labels for the exponents, computed from the known word. The actual meridian rays may have nonzero overlap.

Encode the three known words as orthogonal control states $|1\rangle,|2\rangle,|3\rangle$. Prepare their equal superposition, write the exponent label by a reversible lookup, and uncompute scratch records to a common state. This implements the finite label operation. Calibrate the fixed phases of the three arms and use the dial to prepare the joint state

$$
|\Psi_\phi\rangle=(|1,+\rangle+e^{i\phi}|2,-\rangle+e^{2i\phi}|3,+\rangle)/\sqrt3 .
$$

 On the history register read the equal-amplitude port $|u\rangle=(|1\rangle+|2\rangle+|3\rangle)/\sqrt3$ and record the exponent label. `ARGUED` The two projected amplitudes are $(1+e^{2i\phi})/3$ and $e^{i\phi}/3$. The joint port and label probabilities are

$$
P(u,+)=\tfrac49\cos^2\phi,\qquad P(u,-)=\tfrac19 .
$$

At $\phi=\pi/2$ the positive label, reached by two histories, goes completely dark at this port. With complete dephasing of the history register before recombination, the same joint probabilities are $2/9,1/9$ for every dial setting. Both preparations encode the same three-tick words and endpoint multiplicities. Preparation and detection take additional laboratory time. The phase scan at the specified port distinguishes them.

<a id="joint-probe-klein-two-primes-detect-every-nonreal-zero"></a>

**Can two fixed prime clocks guarantee a directional reading on every nonreal zero pair?** `MODEL` Sample $AJJ,JAJ,JJA$ with equal probabilities in the [meridian gate experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-klein-word-growth-and-octree). With one rotation and one throat the two orders have opposite exponents. Three instructions suffice for a bias. Starting at $1$, their signed endpoint exponents are $+1,-1,+1$, respectively. For each recorded exponent $e$, the clock for prime $\ell$ assigns the phase $\exp(ie\gamma\log\ell)$, where $\gamma>0$ is a nontrivial zero ordinate. By [the book's frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), $\ell^{\rho-1/2}$ itself is a unit phase.

`ARGUED` The equal-weight phase average is $F(t)=\cos t+i\sin(t)/3$, where $t=\gamma\log\ell$. If the imaginary parts vanished for both $\ell=2$ and $\ell=3$, there would be positive integers $m,n$ with $\gamma\log 2=m\pi$ and $\gamma\log 3=n\pi$. Eliminating $\gamma$ would give $2^n=3^m$, contradicting unique factorization. Thus at least one imaginary part is nonzero at every positive ordinate. Keeping the positive and negative ordinate labels gives opposite imaginary parts on that clock. Averaging the two clock readings gives $[F(t)+F(-t)]/2=\cos t$.

Nonresonance uses only the signed weights and a real $\gamma>0$. At $\gamma=0$ both imaginary parts vanish. On a prescribed compact window $0<a\le\gamma\le b<\infty$, the larger absolute imaginary part is a continuous positive function and has a positive window-dependent minimum. The fraction of actual zeros where both clocks approach the real axis can also be quantified. Fix $0<\epsilon<1/3$ and count $0<\gamma\le T$ with analytic multiplicity. For a nonzero integer pair $(r,s)$, unique factorization gives $\lambda=r\log2+s\log3\ne0$. Apply the [Landau formula in Appendix C.1](appendix-c.md) at $x=\exp|\lambda|$ and normalize using critical-line location. Each resulting phase sum is $O_\lambda(T)$. Division by $N(T)\sim T\log T/(2\pi)$ gives zero in the limit. Weyl's criterion yields equidistribution on the two-dimensional phase torus. A uniform phase satisfies $|\sin t|\le3\epsilon$ on a fraction $2\arcsin(3\epsilon)/\pi$ of its circle, with boundary of measure zero. The limiting fraction for which both absolute imaginary parts are at most $\epsilon$ is therefore $[2\arcsin(3\epsilon)/\pi]^2$. Every positive threshold in this range has positive limiting frequency. Hence there is an unbounded sequence of actual zero ordinates along which the larger absolute imaginary part tends to zero.

<a id="joint-probe-arc-orthogonal-area-uniform-detour"></a>

**Can a single fixed area reading identify the two-arc detour when its midpoint direction is unknown?** `MODEL` Use the [clock-matched orthogonal routes](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-orthogonal-octant-clock-matching). On the round three-sphere of radius $R$, choose orthogonal unit directions $p,q$. The direct route runs from $Rp$ to $Rq$. The detour passes through $Rm$, where $m$ is any unit vector in $\operatorname{span}(p,q)^\perp$. Each leg follows the short great-circle arc, with waits allowed. Choose a unit two-form $B$ and use the Euclidean inner product on bivectors to record

$$
I_B(\Gamma)=\frac12\int_\Gamma\langle B,x\wedge dx\rangle .
$$

For the unit area form of an oriented plane this measures the signed area integral of the projection onto that plane. Both open paths use the same origin and endpoints, so the difference of their readings is independent of the origin. Waiting and orientation-preserving reparameterization preserve the reading.

`ARGUED` For orthogonal unit vectors $u,v$, set $x=R(u\cos\theta+v\sin\theta)$ and integrate from $0$ to $\pi/2$. This gives $\tfrac12\int x\wedge dx=(\pi R^2/4)u\wedge v$. Add the readings on the two detour legs and subtract from the direct reading to obtain

$$
\Delta_B(m)=\frac{\pi R^2}{4}\langle B,p\wedge q-(p-q)\wedge m\rangle .
$$

With $B=p\wedge q$ the gap is $\pi R^2/4$ for every $m$. This setting also maximizes the worst-case absolute gap. Write $a=\langle B,p\wedge q\rangle$ and represent the linear functional $m\mapsto\langle B,(p-q)\wedge m\rangle$ by $b\in\operatorname{span}(p,q)^\perp$. As $m$ ranges over its circle the functional covers $[-\|b\|,\|b\|]$. The normalized minimum absolute gap is $\max(0,|a|-\|b\|)\le1$, with equality only for $B=\pm p\wedge q$. Thus in the endpoint plane a single reading with absolute error at most $\epsilon$ always distinguishes the two routes for $\epsilon<\pi R^2/8$. At equality their error intervals first meet. Recording the projected path supplies an additional test for routes already matched by endpoints and clocks.

<a id="joint-probe-prime-two-offsets-gate-hand-zero-sign"></a>

**Can the same observations distinguish reversing the gate handedness from conjugating the zero?** `MODEL` In the [meridian gate-word phase average](#joint-probe-arc-klein-prime-zero-pair-quadrature), sample $AJJ,JAJ,JJA$ with equal probabilities. Their endpoint exponents are $+1,-1,+1$. Reverse all three exponents to obtain the second gate preparation, and label the preparations by $\alpha=\pm1$. Fix a calibrated positive zero ordinate $\gamma>0$ and a prime $\ell$. Put $t=\gamma\log\ell$ and use $\sigma=\pm1$ for the conjugate-zero label. On each history with exponent $e$ the observer applies the factor $\exp(ie\delta)$. At each setting $\delta=0,\pi/2$, record the real and imaginary parts of the average phase. The sign of the offset thus depends on the exponent of each history.

`ARGUED` Write $b=1/3$ and $u=\sigma t+\delta$. Averaging over the signed exponents $(\alpha,-\alpha,\alpha)$ gives $(2e^{i\alpha u}+e^{-i\alpha u})/3$. The ordered pair of complex readings is

$$
Y_{\alpha,\sigma}=(\cos t+i\alpha b\sigma\sin t,\;-\sigma\sin t+i\alpha b\cos t).
$$

Use the Euclidean distance on $\mathbb C^2$. Flipping only $\alpha$, only $\sigma$, or both labels gives the following half-distances in that order,

$$
b,\qquad \sqrt{1+b^2}\,|\sin t|,\qquad \sqrt{\sin^2 t+b^2\cos^2 t}.
$$

The third is at least $b$. Thus the minimum half-distance among the four label combinations is $\min(1,\sqrt{10}|\sin t|)/3$. An error ball of strictly smaller Euclidean radius permits recovery of both labels. At equality the midpoint of a closest pair can arise from either member. Gate handedness alone has a constant half-distance of $1/3$ even with the zero label unknown. At $\sin t=0$ the two zero labels of a given gate preparation give identical readings. At this resonance an error of Euclidean norm strictly below $1/3$ still permits recovery of gate handedness.

## Area, clock and sampling measurements on orthogonal routes {#joint-probe-area-clock-and-orthogonal-sampling}

<a id="joint-probe-arc-area-midpoint-tolerance"></a>

**How far may the intermediate direction depart from orthogonality while the endpoint-plane area still separates the routes?** `MODEL` In the [signed area experiment in the endpoint plane](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-orthogonal-area-uniform-detour), keep the orthogonal unit vectors $p,q$ and allow a general unit waypoint direction $m$. Require $|\langle p,m\rangle|,|\langle q,m\rangle|\le d$, retaining the short great-circle arc on each leg. The tolerance $d$ is measured in dot products. Subtracting the detour reading from the direct reading gives the signed projected area of the closed route $Rp\to Rq\to Rm\to Rp$.

`ARGUED` If $m$ lies outside the endpoint plane, the three directions determine a spherical triangle with interior on the round sphere in $\operatorname{span}(p,q,m)$. Let $h$ be the unit direction of the component of $m$ perpendicular to the endpoint plane. Orient this three-space by $(p,q,h)$, so $\langle m,h\rangle>0$. The convex triangle bounded by the three short arcs consists of normalized nonnegative combinations of $p,q,m$ on that sphere. The order $p,q,m$ gives the outward orientation since $\det(p,q,m)>0$. Throughout the interior the outward unit normal $n=x/R$ has $\langle n,h\rangle>0$. Stokes' formula gives the signed projected area as $\int\langle n,h\rangle\,dA$ over the triangle, which is strictly positive.

For $0\le d<1/\sqrt2$, the inequality $|\langle p,m\rangle|^2+|\langle q,m\rangle|^2\le2d^2<1$ puts every admitted waypoint outside the endpoint plane. The short arcs depend continuously on their endpoints, and the admitted set is compact. The gap therefore has a strictly positive minimum depending on $d$. At $d=1/\sqrt2$, choose $m=(p+q)/\sqrt2$. The two short legs then divide the direct arc in half, giving zero gap. Thus $1/\sqrt2$ is the exact threshold for loss of worst-case distinguishability under this dot-product tolerance. The spatial curves coincide in the boundary example. A further measurement of dwell time would require a clock protocol at the midpoint.

<a id="joint-probe-detour-area-sharp-midpoint-gap"></a>

**How accurate must the area instrument be when both midpoint dot products have tolerance $d$?** `MODEL` In the [near-orthogonal midpoint experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-area-midpoint-tolerance), take $0\le d<1/\sqrt2$ and write $a=\langle p,m\rangle,\ b=\langle q,m\rangle$. The minimum gap between the endpoint-plane area readings of the two routes is

$$
G(d)=R^2\left(\frac{\pi}{4}-\frac{d\arccos d}{\sqrt{1-d^2}}\right).
$$

`ARGUED` Use nonnegative weights $s=1-u-v,u,v$ and set $z=sp+uq+vm$. The map $Rz/\|z\|$ parameterizes the spherical triangle from the planar domain $D=\{u,v\ge0,\ u+v\le1\}$. Let $h$ point along the component of $m$ outside the endpoint plane and put $c=\sqrt{1-a^2-b^2}>0$. In the basis $(p,q,h)$ with $h$ unit, $\det(z,q-p,m-p)=c$. Radial projection gives the area element $R^2 c\,du\,dv/\|z\|^3$. Multiply by the component $vc/\|z\|$ of the outward unit normal along $h$ to obtain the signed projected area

$$
R^2(1-a^2-b^2)\int_D\frac{v\,du\,dv}{(s^2+u^2+v^2+2v(sa+ub))^2}.
$$

For $|a|,|b|\le d$ the prefactor is smallest at $1-2d^2$ after removing $R^2$, and the denominator in the integral is pointwise largest at $a=b=d$. Hence the minimum area occurs when both dot products equal $d$. For $d>0$, lowering either dot product strictly reduces the denominator throughout the interior.

At this worst midpoint the central angle of each leg is $\arccos d$. For a short arc from unit direction $x$ to $y$, its signed endpoint-plane reading is $R^2\theta\langle p\wedge q,x\wedge y\rangle/(2\sin\theta)$ with $\theta=\arccos\langle x,y\rangle$. The two bivector inner products both equal $d$. Subtracting the sum from the direct reading $\pi R^2/4$ gives $G(d)$. A single area reading with absolute error strictly below $G(d)/2$ therefore guarantees discrimination. At equality the error intervals for the direct route and a worst-case detour touch.

<a id="joint-probe-orthogonal-snapshot-count-by-wait"></a>

**How many intermediate observations ensure that an orthogonal detour cannot hide its entire transit between snapshots?** `MODEL` Use the short great-circle guides of the [one-arc and two-arc experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-orthogonal-octant-clock-matching). On the sphere of radius $R$ take orthonormal unit directions $p,q,m$. The direct guide runs from $Rp$ to $Rq$ and the detour goes through $Rm$. Allow every forward schedule of speed at most $w>0$ that satisfies $x(0)=Rp$ and $x(T)=Rq$. Waiting at any point, including either endpoint, may take zero or positive time and counts toward $T$. Assume $T\ge t_*=\pi R/w$. The fixed laboratory snapshot times are $0=t_0<t_1<\cdots<t_k<t_{k+1}=T$. Record the orthogonal projection onto $\operatorname{span}(p,q)$ at every one of those times. Let $H=\max_j(t_{j+1}-t_j)$. Each route chooses its own admissible schedule.

`ARGUED` The direct projection has radius $R$ throughout. Every interior point of either detour leg has projected radius strictly below $R$, and the common waypoint projects to zero. A pair of admissible schedules can therefore agree at all observations exactly when an observation gap can hide the entire detour. Indeed, agreement requires the detour to be at an endpoint at every observation. The interval from the last recorded start to the first recorded finish must last at least $t_*$. Conversely, a gap of length at least $t_*$ lets both routes complete their respective transits within that gap and wait at the endpoints for the remaining time. Thus $H<t_*$ is necessary and sufficient for every pair of routes to differ in at least one snapshot. Since $H\ge T/(k+1)$, uniform spacing attains the minimum number of intermediate snapshots,

$$
k_{\min}=\lfloor T/t_*\rfloor .
$$

A quantitative bound gives an instrument tolerance. Suppose $H<t_*$. At a time when the detour visits the waypoint, the nearest sampling time is at most $H/2$ away. The waypoint requires at least $t_*/2$ of travel time from either endpoint, so this observation is intermediate. By the speed cap the detour is at most $wH/(2R)<\pi/2$ radians of arc from the waypoint at that observation. Its projected radius is at most $R\sin(wH/(2R))$. Therefore the two projected positions in that snapshot are separated by at least $R[1-\sin(wH/(2R))]$. A per-snapshot Euclidean error strictly below half this quantity guarantees separation of the full records. This bound uses only the largest observation gap.

<a id="joint-probe-orthogonal-equal-proper-time-hidden-gap"></a>

**How long must an observation gap be to hide one and two orthogonal arcs when the clocks must also accumulate equal proper time?** `MODEL` Use the [clock-matched orthogonal arcs](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-orthogonal-octant-clock-matching) and their ultrastatic metric, with light speed one. The direct arc has length $L=\pi R/2$ and the detour length $2L$. Each follows a forward schedule with $0\le v\le w<1$ and $w>0$. Require positions $Rp,Rq$ at laboratory times $0,T$. Waiting at either endpoint or along the way may take zero or positive time and counts toward $T$. Choose $k$ intermediate observation times in advance and include fixed snapshots at $0,T$. Each snapshot records orthogonal projection onto the endpoint plane. Let $H$ be the longest gap.

`ARGUED` The direct projection stays on the circle of radius $R$. The detour reaches that projected radius exactly at its two endpoints. If all snapshots agree, the routes must complete their respective transits between the same pair of successive snapshots and remain stationary at the endpoints outside that gap. Those common stationary periods add equal proper time to the two clocks. Hiding the routes with equal total proper time is thus equivalent to matching their clocks within one gap.

Put $a=(1-\sqrt{1-w^2})/w$. In a gap of duration $h$ write $u=L/h$. At any mean speed $v_0\le w$, concavity of $\sqrt{1-v^2}$ and its chord between $0,w$ give the full interval $[1-av_0,\sqrt{1-v_0^2}]$ of proper time per unit laboratory time. Cruising at the cap with waits attains the lower endpoint, constant speed attains the upper one, and time sharing between those two schedules of the same mean realizes intermediate values. Hence matching is possible exactly when $2u\le w$ and $1-au\le\sqrt{1-4u^2}$. Using $w=2a/(1+a^2)$ gives the shortest sufficient gap

$$
H_*=\frac{L(4+a^2)}{2a}.
$$

Assume $T\ge H_*$, so that clock-matched pairs exist. Such a pair can agree at every snapshot exactly when $H\ge H_*$, including equality. Uniform sampling therefore attains the minimum $\lfloor T/H_*\rfloor$ intermediate snapshots needed to distinguish every clock-matched pair. For example, $w=12/13$ and $T=6L$ give $H_*=10L/3$. One snapshot at $3L$ distinguishes all clock-matched pairs. If only laboratory time is prescribed, the detour can finish in $2L/w=13L/6$, so both transits can be hidden in the first half.

<a id="joint-probe-arc-proper-time-prime-snapshot-probability"></a>

**For fixed routes with equal proper time, how often does one zero schedule a snapshot that reveals the detour?** `MODEL` Keep $T,L,w,H_*$ from the [clock-matched observation-gap experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-orthogonal-equal-proper-time-hidden-gap). Fix the speed schedules before sampling, allow endpoint waits, and read the projected positions exactly. Choose distinct primes $\ell_1,\ldots,\ell_k$. Sample one actual positive zero ordinate $0<\gamma\le X$ uniformly with analytic multiplicity. Take snapshots at $t_j=T\{\gamma\log\ell_j/(2\pi)\}$, where braces denote fractional part. The times can be sorted for acquisition.

`ARGUED` The direct route always has projected radius $R$. The times at which the detour has projected radius below $R$ form an interval of length $h$. This includes all travel on the two arcs and any intermediate waits. The total clock loss $T-\tau$ on the direct route is at most $aL$, where $a=(1-\sqrt{1-w^2})/w$. Concavity bounds the detour loss from below by $h-\sqrt{h^2-4L^2}$ for distance $2L$. Equal proper times therefore imply $h\ge H_*$. The bound is attained by cruising uniformly on the detour over that interval, traveling at the cap and waiting on the direct route, and resting at endpoints outside it.

Use [the book's frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis). Every nonzero integer vector gives a nonzero frequency $\lambda=\sum_j n_j\log\ell_j$ by unique factorization. Apply the [fixed-frequency Landau formula in Appendix C.1](appendix-c.md) at $x=\exp|\lambda|$ and normalize by critical-line location to bound the phase sum by $O_\lambda(X)$. Division by $N(X)\sim X\log X/(2\pi)$ gives a vanishing limit. By Weyl's criterion the $k$ fractional parts converge jointly in distribution to the uniform law on the unit cube. The interior transit interval has only two boundary points in each sampling coordinate. The limiting probability that at least one snapshot gives a radius below $R$ is exactly $1-(1-h/T)^k$. Its sharp lower bound over fixed clock-matched schedules is

$$
1-(1-H_*/T)^k .
$$

For $w=12/13,\ T=6L$, the two prime clocks $2,3$ give the lower bound $65/81$. This is a limiting zero-sampling frequency. Schedules chosen after seeing the sampling times are governed by the longest-gap criterion for fixed snapshots.

<a id="joint-probe-arc-area-phase-optimal-coupling"></a>

**If area is observed through a periodic phase, which coupling best distinguishes the routes?** `MODEL` Use the [area experiment with near-orthogonal waypoint directions](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-detour-area-sharp-midpoint-gap). Take $0<d<1/\sqrt2$. Fix the area origin and phase reference and let the instrument return the unit complex number $\exp(i\kappa I(\Gamma))$ for route $\Gamma$, with adjustable $\kappa>0$. Here $I$ is the signed spatial area integral in the oriented endpoint plane. On every wait, including at the endpoints, $dx=0$, so the assumed area-only detector acquires no phase during that wait.

`ARGUED` Let $L=G(d)$ be the minimum area gap found above. Write $a,b$ for the waypoint dot products with the endpoint directions and $f(x)=\arccos(x)/\sqrt{1-x^2}$. The direct area minus the detour area is $R^2[\pi/4-(b f(a)+a f(b))/2]$. The function $f$ is positive and decreasing on $(-1,1)$. Substitution $x=\cos\theta$ gives $\theta/\sin\theta$, whose derivative has the sign of $\sin\theta-\theta\cos\theta>0$. Hence $b f(a)$ and $a f(b)$ are each bounded below by $-d f(-d)$ and both attain it at $a=b=-d$. Every point of $[-d,d]^2$ gives an admissible unit waypoint direction. By continuity the area gaps fill $[L,U]$ with $U=R^2[\pi/4+d f(-d)]$.

For gap $\Delta$ the phase chord has length $2|\sin(\kappa\Delta/2)|$. A positive worst-case chord requires the entire interval $[\kappa L,\kappa U]$ to lie between consecutive multiples $2k\pi,2(k+1)\pi$. For a fixed feasible $k\ge0$, the smallest angular distance to either multiple is the lesser of $\kappa L-2k\pi$ and $2(k+1)\pi-\kappa U$. Equalizing them gives its maximum $\pi[1-(2k+1)(U-L)/(U+L)]$. This decreases with $k$, so the global optimum is

$$
\begin{aligned}
\kappa_* &= \frac{2\pi}{L+U}, \\
\min_{\Delta\in[L,U]}|1-e^{i\kappa_*\Delta}| &= 2\sin\!\left(\frac{\pi L}{L+U}\right).
\end{aligned}
$$

With error measured by absolute distance in the complex plane, an error strictly below half this worst-case chord guarantees separation of the direct route and every admitted detour.

<a id="joint-probe-orthogonal-single-scheduled-position-sample"></a>

**If a single snapshot in the endpoint plane is allowed, when should it be taken to identify the detour?** `MODEL` In the [orthogonal-arc experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-orthogonal-octant-clock-matching), use radius $R$. The direct route runs from $Rp$ to $Rq$, while the detour visits $Rm$ orthogonal to both endpoints. Both routes move forward on their short arcs, may wait, and have speed cap $w>0$. Require both routes to be at $Rp$ at laboratory time $0$ and at $Rq$ at $T$, allowing waiting at either endpoint within the run. Assume $wT/R\ge\pi$ so the detour is feasible. At the minimum duration $wT/R=\pi$ the detour moves at the cap throughout. Positive detour waits require a longer run. At a predetermined time $0\le t\le T$ record the two coordinates of the position in the endpoint plane. Each path uses its own admissible speed schedule.

`ARGUED` The direct projection lies on the quarter-circle of radius $R$. If the detour has traversed a total angle $\theta$, its projected radius is $R|\cos\theta|$. Its projection is on the $p$-axis during the first leg and on the $q$-axis during the second. Put $a=wt/R,\ b=w(T-t)/R$. The reachable interval for the traversed angle is precisely $[\max(0,\pi-b),\min(\pi,a)]$, since motion within the cap and waiting realize every value. Put $M=\min(\pi,\max(a,b))$, with $\pi/2\le M\le\pi$. The largest projected radius on the interval is $-R\cos M$. When $b\ge a$ the left endpoint attains it, and the direct route can still be at $Rp$ since the remaining time suffices to finish. When $a\ge b$ the right endpoint and $Rq$ give the symmetric construction. Thus the exact minimum Euclidean distance between the two sets of possible projections is

$$
D(t)=R(1+\cos M).
$$

For $\pi R/w\le T<2\pi R/w$ the unique optimal sampling time is $T/2$. A combined two-coordinate Euclidean error strictly below $R[1+\cos(wT/(2R))]/2$ permits discrimination. At equality the error disks for a closest pair touch. For $T\ge2\pi R/w$, every fixed sampling time admits a pair of schedules with identical projected positions at an endpoint. The amount of time available for waiting sets the limit of the single snapshot.

<a id="joint-probe-arc-finite-prime-catalogue-worst-start"></a>

**How many rows in an existing finite ordinate table detect the hardest-to-observe detour?** `MODEL` Use $w=12/13,\ T=6L$ from the [two-prime snapshot experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-proper-time-prime-snapshot-probability). The shortest clock-matched transit interior occupies a fraction $b=5/9$ of the run. Optional endpoint waits realize any start $0\le s\le1-b$, and every longer interior contains an open interval of this length. Treat the film's 128 stored decimal ordinates as exact inputs and give each row equal weight. For row $g$ and prime $\ell$, put $u=\{g\log\ell/(2\pi)\}$. Count the row once if any of its selected phases lies in $(s,s+b)$. [Film ordinate data](https://github.com/the-omega-institute/trureturing-books/blob/04de747acc1348ccb08aad4183f7eea3c39d6960/books/omega-unification/films/two-quaternion-clocks/data/zeros.json)

`ARGUED` Over all starts, prime $2$ alone hits at least $71$ rows, prime $3$ alone hits at least $70$, and using both hits at least $101$. All three bounds are attained. For prime $3$ choose $s=0$, and for the two other experiments choose $s=887/2000$. The worst-case two-clock frequency on this finite table is $101/128$. Equidistribution gives the corresponding large-height limit for actual zeros.

The integers can be reproduced by rational interval arithmetic. Enclose each $u$ outward on a $10^{-8}$ grid as $[l,r]$. In each row take the union of the open intervals $(r-b,l)$ for its selected primes. This is a set of starts guaranteed to hit. Count how many row sets cover each of $0,1-b$ and each interval endpoint between them, and take the minimum. Counts are constant between successive endpoints, and at an open-interval boundary the count is at most its value immediately to either side. At the given rational witness starts, count rows that could hit using the enlarged intervals $(l-b,r)$. The upper counts are also $71,70,101$.

To enclose a phase, use $\log\ell=2\operatorname{atanh}z$ for $z=(\ell-1)/(\ell+1)$. Sum the first $36$ series terms with remainder bounded by $2z^{73}/[73(1-z^2)]$. For $\pi=16\arctan(1/5)-4\arctan(1/239)$, take the first $18$ alternating terms for each arctangent and bracket the remainder by the next term. Both endpoints of each phase quotient have the same integer part. Subtract it and round outward onto the grid. This computation certifies the stored decimals. A finite-height certificate for actual zeros additionally requires certified ordinate enclosures and a zero count.

<a id="joint-probe-orthogonal-clock-matched-band-dwell"></a>

**If snapshots only resolve positions well inside the endpoint circle, how long must a clock-matched detour be visible?** `MODEL` In the [clock-matched orthogonal-arc experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-orthogonal-equal-proper-time-hidden-gap) put $D=2L=\pi R$ and take laboratory duration $T\ge H_*$. Require $x(0)=Rp$ and $x(T)=Rq$. Each endpoint hold is optional and may have zero duration. All waiting counts toward $T$. Select the central band extending a distance $R\eta$ on either side of the detour waypoint, with $0<\eta<\pi/2$. Its length is $d=2R\eta$. The projected radius in the band is at most $R\sin\eta$, while the direct guide has projected radius $R$. A per-snapshot position error strictly below $R(1-\sin\eta)/2$ separates every in-band reading from a direct reading.

`ARGUED` Let $h$ be the detour time in the band. Its minimum lies in $d/w\le h\le Td/D$. On this interval the remaining distance $D-d$ can be covered in the remaining time. At fixed $h$, concavity gives the largest possible detour proper time as

$$
P(h)=\sqrt{h^2-d^2}+\sqrt{(T-h)^2-(D-d)^2}.
$$

Cruise at $d/h$ in the band and at $(D-d)/(T-h)$ on both exterior legs to attain this value with zero detour waiting time. The direct route may choose its own waits. The direct route has minimum proper time $Q=T-aL$, with $a=(1-\sqrt{1-w^2})/w$. The detour maximum is at most $\sqrt{T^2-D^2}$, strictly below the direct maximum. Since the direct route can attain every intermediate proper time, a match at this $h$ exists exactly when $P(h)\ge Q$. As $h$ increases from $d/w$ to $Td/D$, the in-band speed falls and the exterior speed rises to the same overall mean. Differentiating $P$ gives strict increase up to the upper endpoint, where the derivative vanishes. Thus the minimum is $d/w$ if $P(d/w)\ge Q$. Otherwise it is the unique root of $P(h)=Q$ on this interval.

For example, take $w=12/13,\ T=6L,\ \eta=\pi/4$. The two distances are both $L$ and $Q=16L/3$. Write $h=3L+x$. The squares of the two radicals in $P(h)=Q$ differ by $12Lx$. Using their sum and difference to eliminate them gives the smaller root

$$
h_{\min}=L\left(3-\frac83\sqrt{\frac8{17}}\right).
$$

It strictly exceeds the speed-cap bound $13L/12$. The extra dwell time is enforced by the equality of the two proper times.

## Prime clocks, calibration and route readouts {#joint-probe-prime-clock-and-calibrated-routes}

<a id="joint-probe-arc-two-prime-shared-trigger"></a>

**How much does sharing a shutter trigger help two prime clocks recognize the orthogonal detour?** `MODEL` In the [two-prime observation of a clock-matched detour](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-proper-time-prime-snapshot-probability), let $b$ be the minimum fraction of laboratory time spent in the interior and $s\in[0,1-b]$ its start. Both clocks for one zero receive the same unknown displacement $\delta\in[-e,e]$. Each new zero may receive a different displacement. Time is measured in runs, and readings outside the run are clipped to its endpoints. Count a row if, for every allowed displacement $\delta$, at least one of its two shifted snapshot times lies in $(s,s+b)$. Assume $0\le2e\le\min(b,1-b)$. Sampling the positive ordinates of nontrivial zeta zeros in increasing order with analytic multiplicity gives a uniform limiting distribution of the two phases on the unit square. Take the limiting frequency at each preset $s$, then minimize over $s$.

`ARGUED` With independently selectable timing errors, at least one phase must fall in $(s+e,s+b-e)$. The hit frequency is $P=1-(1-b+2e)^2$. A shared trigger admits another way to succeed. Put one phase at $s+x$ and the other at $s+b+y$, where $x,y\in[-e,e]$. In these edge bands, the first shutter succeeds for $\delta>-x$ and the second for $\delta<-y$, up to boundary sets of area zero. Together they cover the full range of displacements exactly when $y<x$. Two shutters near the same edge can both be shifted out. Since $2e\le1-b$, at most one edge band loses positive length to the boundary of the observation domain. For either fixed ordering of the clocks the extra area is $2e^2$ when both bands are intact. Truncating a band removes the most area at $s=0$ or $1-b$. At $s=0$ the surviving area is $\int_0^e(x+e)\,dx=3e^2/2$. Reflection gives the other endpoint. Interchanging the clocks doubles the extra area. Hence the worst limiting frequency with a shared trigger is $P+3e^2$.

For $b=5/9$ and $e=1/20$, the two worst limiting frequencies are $5699/8100$ and $23039/32400$. Their difference is $3/400$. With the same clocks, routes and timing tolerances, a shared trigger raises the worst-start limiting fraction of zero rows that guarantee a revealing snapshot by 0.75 percentage points.

<a id="joint-probe-arc-all-starts-even-readout"></a>

**Which fixed endpoint readings have the same mean after one and two orthogonal arcs at every start?** `MODEL` Use the [quarter-arc experiment with finite aperture](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-hop-finite-aperture). On the unit quaternion sphere $S^3$, a step from $p$ chooses a point uniformly on the unit two-sphere in $p^\perp$. A second step applies the same rule at the first endpoint. Fix a continuous real-valued readout $f$ before the experiment and read $f(x)$ at the final point $x$. For each start compare the one-step mean $Pf(p)$ with the two-step mean $P^2f(p)$. The same $f$ is used at every start.

`ARGUED` The means agree at every start exactly when $f(x)+f(-x)=2c$ holds for a constant $c$ and every $x$. Consequently every nonconstant continuous readout of the projective spinor $[x]=\{x,-x\}$ distinguishes the two means at some start. For example, fix a unit reference $a$ and read $f(x)=\langle a,x\rangle^2$. Starting at $p=a$, the one-step reading is always zero and the two-step mean is $1/3$. This test of an observation slice requires no choice of a physical clock on the arcs.

To determine which means coincide, write a degree-$d$ spherical harmonic as the contraction of a symmetric trace-free tensor $H$ with $x^{\otimes d}$. Odd degrees vanish upon antipodal averaging. For $d=2r$, put $Q=I-pp^\mathsf T$. The moment of order $2r$ on the unit two-sphere is the sum over pairings of the indices with one $Q$ for each pair, divided by $3\cdot5\cdots(2r+1)$. This follows from Gaussian pairing and independence of the direction and radius of a standard three-dimensional Gaussian. Contracting with $H$ eliminates every term containing an $I$, leaving $(-1)^rH(p,\ldots,p)$ for each pairing. There are $(2r-1)!!$ pairings, so the one-step multiplier in degree $2r$ is $\lambda_{2r}=(-1)^r/(2r+1)$, with multiplier one on constants. The two-step multiplier is $\lambda_{2r}^2$. These two values differ at every positive even degree. Uniformly sampled ordered orthogonal pairs are exchangeable, so $P$ is self-adjoint for normalized spherical measure. Completeness of the spherical harmonics now gives the criterion for all continuous readouts. A readout allowed to depend on the starting point needs its own calibration rule. [Harmonic analysis of the Funk–Radon transform](https://doi.org/10.1007/s11854-024-0348-x)

<a id="joint-probe-arc-first-128-zero-shutter-jitter"></a>

**How many of the first 128 zeros still reveal the detour with shutter timing error?** `MODEL` The two routes share their endpoints and elapsed proper time. In the comparison with speed cap $12/13$ and duration $T=6L$, measure laboratory time in units of $T$. The detour spends at least $b=5/9$ of the run between its endpoints. A shortest such interval $(s,s+b)$ is attainable, with $0\le s\le4/9$. Fix the route and its start before sampling the positive zero ordinates $\gamma_n$, $1\le n\le128$. Each ordinate schedules two snapshots at nominal times $u_{n,p}=\{\gamma_n\log(p)/(2\pi)\}$ for $p=2,3$. Count the row once if either shutter catches the interior of the detour. Each shutter on each row may fire early or late by up to $\eta T$, independently, with readings outside the run clipped to its endpoints. A snapshot measures the exact radius of the position projected onto the plane of the two endpoints. On the sphere of radius $R$ the direct route has projected radius $R$ throughout. Every interior point on the detour, including any intermediate wait, has strictly smaller projected radius. A longer open transit contains a length-$b$ open window, and enlarging a window preserves every hit. In the [clock-matched shortest detour](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-proper-time-prime-snapshot-probability), distributing the remaining time between optional endpoint waits realizes any allowed start $s$, including a zero wait at either end. Thus shortest windows give the sharp worst case over all allowed routes. A guaranteed row survives every allowed choice of timing errors.

| Maximum timing error $\eta$ | Minimum guaranteed rows with both clocks | An attaining start $s$ |
| --- | --- | --- |
| $0$ | $101$ | $4/9$ |
| $1/1000$ | $101$ | $4/9$ |
| $1/100$ | $101$ | $217/500$ |
| $1/20$ | $95$ | $0$ |

`ARGUED` To reproduce the counts, call `acb.zeta_zeros(1, 129)` in python-flint 0.8.0 with 128-bit working precision. The enclosures of successive ordinates are strictly separated. Ordinates 128 and 129 lie in $(283.21,283.22)$ and $(284.83,284.84)$ respectively, so height 284 cuts the sample between them. For each phase $u$, certify the integer part before reducing modulo one, then certify the unique integer $k=\lfloor10^{10}u\rfloor$ and use $[l,r]=[k,k+1]/10^{10}$. This encloses the actual ordinates and their phases. [FLINT routine](https://python-flint.readthedocs.io/en/latest/acb.html#flint.acb.zeta_zeros)

A shutter succeeds for all errors exactly when $u\in(s+\eta,s+b-\eta)$. Its true set of successful starts therefore contains $(r-b+\eta,l-\eta)$ and lies inside $(l-b+\eta,r-\eta)$. Take the union for the two clocks within each row, once for the inner intervals and once for the outer intervals, and count the rows covering each start. Independence of the allowed error choices makes this union exact for a row with known phases. The inner count is constant between endpoints and can only drop at an open endpoint. Its minimum is attained among $0,4/9$ and all inner endpoints in that domain, using strict inequalities throughout. At each rational start in the table the outer count equals that lower bound. With zero error, using only prime $2$ or only prime $3$ gives minima of $71$ and $70$, respectively. These integers quantify the resolving power of the specified finite sample. Identifying its shutters with physical detectors would require a separate observational test.

<a id="joint-probe-arc-two-moments-all-starts"></a>

**If the same instrument records both mean and variance, can one and two orthogonal steps agree everywhere?** `MODEL` In the [experiment with a fixed readout at every start](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-all-starts-even-readout), measure the endpoint with one continuous real-valued instrument $f$ and repeat the preparation to estimate its mean and variance. At each start perform separate one-step and two-step trials. If both statistics agree at every start, $f$ must be constant. Every nonconstant continuous readout thus reveals the extra step through either its mean or its variance at some start.

`ARGUED` Equality of the two means at every start gives $f=c+h$ with $h(-x)=-h(x)$ by the parity criterion for one and two equatorial averages. If the variances also agree, so do the second raw moments. Applying the same criterion to $f^2$ makes its even part constant. That even part is $c^2+h(x)^2$. If $h$ were nonzero at any point, continuity along an arc to its antipode would force a zero of $h$, contradicting a positive constant value of $h^2$. Hence $h$ vanishes. Since two moments suffice, the conclusion also applies if the full readout distributions coincide at every start.

A discontinuous direction bit behaves differently. In a fixed coordinate order, let $\sigma(x)$ be the sign of the first nonzero coordinate of a unit quaternion. Then $\sigma(-x)=-\sigma(x)$ at every point. The one-step and two-step endpoint distributions are each antipodally symmetric. At every start, both give precisely half their mass to each of $+1$ and $-1$. This sign slice gives a nonconstant instrument with identical full readout laws and shows the role of continuity.

<a id="joint-probe-arc-one-two-orthogonal-inverse-gain"></a>

**When does orthogonal averaging suppress an error, and how much can reconstruction amplify it?** `MODEL` In the [one-step and two-step endpoint experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-all-starts-even-readout), write $D=(P-P^2)f$ for the difference of the mean readings at each start. Measure errors across all starts in $L^2$ for normalized spherical measure. Reconstruct an even readout with its constant term removed and a prescribed maximum even harmonic degree $N\ge2$. Each retained degree can then be recovered from $D$.

`ARGUED` In positive even degree $n$, put $\lambda_n=(-1)^{n/2}/(n+1)$. The magnitude of the multiplier for the difference of means is $a_n=|\lambda_n(1-\lambda_n)|$. The sharp forward norm is $4/9$, attained in degree two. The sharp inverse error factor is $1/\min_{2\le n\le N,\ n\ {\rm even}} a_n$. This is $9/4$ at $N=2$. For $N=4j$ or $4j+2$ with $j\ge1$, the factor is $(4j+1)^2/(4j)$. Extending from degree four to degree six therefore leaves the worst inverse error factor at $25/4$. Including degree eight raises it to $81/8$.

Indeed, for $n=4j>0$ we have $a_n=n/(n+1)^2$ and $a_{n+2}=(n+4)/(n+3)^2$. Subtracting the former from the latter over a common denominator gives numerator $4$. The first value of each pair, $n/(n+1)^2$, decreases strictly for $n\ge4$. The separate degree-two value is $4/9$, larger than every higher-degree value. Distinct degrees are orthogonal in $L^2$, so an error supported in one extremizing degree attains each bound. In this experiment the forward linear average comparison contracts perturbations. Reconstructing finer spatial variation from the difference produces an inverse error that grows with bandwidth.

<a id="joint-probe-arc-native-tick-readout-law-gap"></a>

**Which labels must an instrument retain to tell one native gate tick from two?** `MODEL` Start at any of the twelve projective spinor labels $x\in A_4$. On each tick choose one of the 64 native addresses independently and uniformly. The [native transition law](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-fractional-clock-gate-law) groups endpoints into three cosets of four labels. Fix a deterministic instrument $f$ assigning an output to each label. Let $\mu_i$ put weight $1/4$ on each of the four outputs from coset $i$, counting repetitions, and let $\bar\mu=(\mu_1+\mu_2+\mu_3)/3$. Repeat trials from the same start to compare the full output laws after one and two ticks.

`ARGUED` From a start in coset $i$ the readout after $t=1,2$ ticks has law $\bar\mu+4^{-t}(\mu_i-\bar\mu)$. The endpoint is uniform within each coset, and each tick preserves the constant coset mode and multiplies its zero-sum modes by $1/4$. Thus the two laws agree at every start exactly when the four outputs form the same multiset in all three cosets. For example, assign labels $1,2,3,4$ once each inside every coset. The observer can read two bits after either preparation, while the endpoint readout law contains no information about the tick count.

If the multisets differ, the total variation distance at the most informative start lies between $1/32$ and $1/8$, inclusive. Total variation is the maximum absolute difference in the probabilities of an event. Choose an output whose three counts $n_i$ differ, and put $\bar n=(n_1+n_2+n_3)/3$. If the range of these integers is at least two, $\max_i|n_i-\bar n|\ge1$. For range one, two of the integers coincide and the maximum deviation is $2/3$. On this event the one- and two-tick probabilities differ by $3|n_i-\bar n|/64$. A binary lamp that lights on a single label attains the lower bound. Since $\bar\mu$ contains a weight $1/3$ from $\mu_i$, we have $\|\mu_i-\bar\mu\|_{\rm TV}\le2/3$. Multiplying by $1/4-1/16=3/16$ gives the upper bound, attained by reporting the coset name. These are endpoint laws for independently sampled native gate addresses.

<a id="joint-probe-arc-two-blind-cuts-same-endpoint"></a>

**Can two observers recover the tick count by matching readings from the same endpoint when neither can distinguish it alone?** `MODEL` In the [64-gate experiment on twelve projective labels](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-fractional-clock-gate-law), choose addresses independently and uniformly each tick. Name the three four-element cosets $C_0,C_1,C_2$. Within each coset mark any two labels $u=0$ and the other two $u=1$. One instrument reads $F=u$. The other reads $G=u\mathbin{\oplus}\mathbf1_{C_0}$, with $\oplus$ denoting addition modulo two. The two instruments may read the same endpoint without disturbing the classical gate sampling.

`ARGUED` Conditional on any input and any output coset, each instrument alone returns a fair bit. Even if an observer records $F$ tick after tick, its next bit is fair conditional on the entire past state history. Any fixed number of such readings is therefore a string of independent fair bits. Inserting a hidden tick between consecutive readings preserves the law of the recorded string. The same holds for $G$ alone.

At a common endpoint, $F\oplus G=\mathbf1_{C_0}$. Starting anywhere in $C_0$, the probability of that event is $1/2$ after one tick and $1/3+(2/3)4^{-2}=3/8$ after two. The joint readings thus have total variation distance $1/8$. Conditional on the XOR result, $F$ is fair and the remaining distribution of $(F,G)$ is independent of the tick count, so the distance is exactly $1/8$. If the instruments read independently repeated preparations, their joint law instead assigns equal weight to all four pairs after either number of ticks. Here two observation slices of the same space carry information through an experimentally testable condition: whether the two readings come from the same endpoint.

<a id="joint-probe-arc-prime-clocks-reused-trigram-returns"></a>

**When one zeta zero drives two native gate ticks, what returns to its starting value if the trigrams swap sides?** `MODEL` Use the book’s [frozen classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis). For a positive ordinate $\gamma$ and the first twelve primes $p=2,3,\ldots,37$, record the sign $2(\lfloor\gamma\log(p)/\pi\rfloor\bmod2)-1$. Group the primes in increasing order in triples to obtain four trigram rotors $L,R,U,V$. Three signs $(a,b,c)$ encode $(1+ai+bj+ck)/2$. Start at $q=1$ and apply one [native bilateral gate](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-fractional-clock-gate-law) $q\mapsto lqr^{-1}$ per tick. Use $(L,R)$ first. Test three returns in order: the projective endpoint is in the four-element identity coset $H$, the projective endpoint is $[1]$, and the signed spinor is $+1$. Each gate takes one tick of the program clock.

| Second address | Three return counts among 4096 equally weighted tuples | Three return counts for the first 128 positive ordinates |
| --- | --- | --- |
| $(U,V)$ | $1536,\ 384,\ 240$ | $48,\ 11,\ 6$ |
| $(L,V)$ | $1024,\ 256,\ 64$ | $35,\ 10,\ 1$ |
| $(L,R)$ | $2048,\ 512,\ 512$ | $62,\ 11,\ 11$ |
| $(R,L)$ | $4096,\ 1024,\ 1024$ | $128,\ 24,\ 24$ |

`ARGUED` For the first count column enumerate all $8^4$ tuples, including unused rotors. With second address $(A,B)$ form the integer quaternion $W=(2A)(2L)\overline{(2R)}\,\overline{(2B)}$. The output is $W/16$. The three tests require, respectively, exactly one nonzero coordinate of $W$, three zero imaginary coordinates, and $W=(16,0,0,0)$. For the second count column use the first 128 positive ordinates in increasing order with analytic multiplicity as the loop inputs. At 128-bit working precision `acb.zeta_zeros(1, 129)` encloses ordinates 128 and 129 on opposite sides of 284 and certifies a unique integer in each floor operation above. By [joint equidistribution of the prime clocks](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-proper-time-prime-snapshot-probability), these address cells are products of half-period intervals with boundaries of zero measure. The counts divided by 4096 therefore also give limiting frequencies along the positive zeros. [Zero enclosure routine](https://python-flint.readthedocs.io/en/latest/acb.html#flint.acb.zeta_zeros)

Swapping addresses gives the commutator $RLR^{-1}L^{-1}$. The three cosets form the abelian group $A_4/H$, so the coset always returns. The signed spinor returns to $+1$ precisely when the trigrams commute, which requires parallel imaginary vectors. For every $L$ exactly two of the eight choices for $R$ qualify. A return to $-1$ would require anticommutation. As both real parts equal $1/2$, this would force opposite imaginary vectors, in which case their product is $1$. Projective and signed identity thus coincide for the swapped protocol. Its coset closes on every input, while the spinor closes on one quarter of the equally weighted inputs.

From the repository root, run `python3 books/omega-unification/replay/trigram-prime-clock-returns.py` to reproduce the three return counts for each two-tick protocol, every conjugate-endpoint difference vector, and the minimum gap attained by the optimal one-axis probe. To replay the first 128 positive zero rows and enclose the two mean return probabilities under smooth sign sampling, install `python-flint==0.8.*` and append `--zeros` to the command. The calculation uses 128-bit interval arithmetic. [Replay source](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/replay/trigram-prime-clock-returns.py)

<a id="joint-probe-arc-swapped-gates-dark-port"></a>

**When every path takes two ticks, can all 64 addresses cancel at one detection port?** `MODEL` Use the spinor $C(L,R)=RLR^{-1}L^{-1}$ from the [swapped-address protocol](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-prime-clocks-reused-trigram-returns). Give each row its own orthogonal address label $|j\rangle$. Assign orthogonal computational register labels $|C_j\rangle$ to the seven possible endpoints $1,\pm i,\pm j,\pm k$. Prepare $N$ rows with equal amplitudes, assign path phases $w_j=\pm1$, and form $N^{-1/2}\sum_j w_j|j\rangle|C_j\rangle$. Project the address register onto its uniform state $N^{-1/2}\sum_j|j\rangle$, counting a successful projection as a detection. The uniformly weighted address table has $N=64$. In a zero-driven preparation each positive ordinate keeps its own row label, including rows that select the same address.

`ARGUED` Let $n_q$ count the rows ending at $q$ and put $b_q=\sum_{j:C_j=q}w_j$. The unnormalized successful amplitude is $\sum_q(b_q/N)|q\rangle$, giving detection probability $\sum_q b_q^2/N^2$. Bypassing the address projection and reading just the endpoint instead gives probability $n_q/N$ for $q$. Even with equal gate durations along all paths, these readings depend on how the experiment treats the address record and the path phases.

Order the labels as $(1,+i,-i,+j,-j,+k,-k)$. Quaternion multiplication over the 64 addresses gives $n_q=(16,8,8,8,8,8,8)$. With all phases positive the address projection succeeds with probability $5/32$. Among successes the endpoint equals $1$ with probability $2/5$. Now take $w_j$ to be the product of the six signs in the imaginary coordinates of the two trigrams. All seven $b_q$ vanish, giving a dark port. This can be checked in the same enumeration by adding the sign product of each trigram pair to the bin for its commutator.

For the addresses chosen by the first six primes at the first 128 positive ordinates, $n_q=(24,16,25,21,18,9,15)$. The sign-product weights give $b_q=(-2,6,-1,-1,2,1,-9)$ and detection probability $1/128$. All-positive phases give $79/512$. This finite path sum specifies its amplitudes, phases and projection. Relating its readout to a spacetime detector would require a physical implementation of those operations.

<a id="joint-probe-arc-rotor-prime-power-height-contrast"></a>

**Can two settings of the same bilateral gate read out the prime-power weight?** `MODEL` Fix an integer $m\ge2$, apply $(L,R)$ followed by $(R,L)$, and test whether the spinor returns to $+1$. Conditional on a positive zero ordinate $\gamma$, let the first pair of corresponding trigram signs share one sign. Draw the second pair independently with common mean $\cos(\gamma\log m+\phi)$, and draw two independent fair signs for the third pair. Use independent sources across pairs. Let $P_0(\gamma),P_{\pi/2}(\gamma)$ be the conditional return probabilities at reference phases $\phi=0,\pi/2$. Measure each row in both settings. Define the height-normalized contrast $D_m(T)=T^{-1}\sum_{0<\gamma\le T}(P_{\pi/2}-P_0)$, counting ordinates with analytic multiplicity.

`ARGUED` Returning requires all three left-right sign products to agree. The first product equals one and the third is an independent fair sign, giving $P_\phi=(1+\cos^2(\gamma\log m+\phi))/4$. Subtracting settings gives $-\cos(2\gamma\log m)/4$. Use the [book’s classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis) in the [explicit formula of Appendix C.1](appendix-c.md) at $x=m^2$ and divide by $\sqrt x=m$. For a prime power $m$ the resonant integral equals $T$ and $\Lambda(m^2)=\Lambda(m)$. For an $m$ with at least two distinct prime factors the nearest prime power contributes a bounded oscillatory integral. Therefore for every fixed $m$,

$$
D_m(T)=\frac{\Lambda(m)}{8\pi m}+O_m\!\left(\frac{\log^2 T}{T}\right).
$$

`CERT` Use `acb.zeta_zeros(1, 129)` at 128-bit precision to separate successive ordinates, then sum $-\cos(2\gamma\log m)/(4\cdot284)$ over the first 128 entries. Height 284 includes exactly the first 128 positive ordinates. At 128-bit interval precision the left side for $m=2,4,6$ lies respectively in $(0.013813,0.013815)$, $(0.002978,0.002981)$ and $(-0.000880,-0.000877)$. Their respective limits are $\log2/(16\pi)$, $\log2/(32\pi)$ and zero.

If one independent gate trial is run per setting per row, replacing the two conditional probabilities by their return indicators gives an estimator $\widehat D_m$. Let $N(T)$ count the sampled ordinates. With an empty window both sums vanish. For $N(T)>0$ and $u>0$, Hoeffding’s inequality yields $\Pr(|\widehat D_m-D_m|\ge u)\le2\exp[-u^2T^2/N(T)]$, since there are $2N(T)$ independent terms of range length one. An additional systematic probability bias of at most $\epsilon_T$ per setting per row contributes at most $2\epsilon_T N(T)/T$ to the normalized bias. Thus the sampling fluctuations tend to zero, and $\epsilon_T=o(1/\log T)$ suffices for the calibration bias to vanish as well. The model specifies both the prime-power weight predicted by the explicit formula and the precision needed to observe it in randomized gate trials.

<a id="joint-probe-arc-prime-gram-joined-leg-defect"></a>

**Does multiplying the real readings of two prime-clock legs reproduce the reading of the whole path?** `MODEL` Fix distinct primes $p,q$. At each positive zero ordinate $\gamma$ give three labels $m_a=1,p,pq$ the phases $2\gamma\log m_a$. Give equal weight to each row through height $T$ with analytic multiplicity and denote the row count by $N(T)>0$. Let $G_{ab}$ be the mean cosine of the phase difference. The matrix is positive semidefinite, since the three planar unit vectors on each row give a Gram matrix. Using the same zero and the same conjugate sign on both legs gives $G_{13}$ as the real reading of the full path. If the two legs draw their zeros independently and also draw independent fair conjugate signs, each complex phase has a real expectation and the mean of their product is $G_{12}G_{23}$.

`ARGUED` Put $h_T=T/(2\pi N(T))$, $A=\log(p)/p$ and $B=\log(q)/q$. Use [classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the [fixed-frequency estimates in Appendix C.1](appendix-c.md) at $p^2,q^2,(pq)^2$ to obtain

$$
G=I-h_T
\begin{pmatrix}0&A&0\\ A&0&B\\0&B&0\end{pmatrix}
+O_{p,q}\!\left(\frac{\log T}{T}\right).
$$

The first two frequencies are prime powers and the third has two distinct prime factors. The error holds entrywise. Thus $G_{13}=O_{p,q}(\log T/T)$, while the independent-leg product has leading term $ABh_T^2$. Since $h_T\log T\to1$, we get $(\log T)^2(G_{13}-G_{12}G_{23})\to-AB$. The same positive semidefinite matrix supplies a combination insensitive to the first-order shift: use weights $B,-A$ on labels $1,pq$ and zero on the middle label. The matrix multiplying $h_T$ annihilates this combination. The other two eigenvalue shifts are $\pm h_T\sqrt{A^2+B^2}+O_{p,q}(\log T/T)$.

For $p=2,q=3,T=284$, interval enclosures of the 128 positive ordinates give $G_{13}\in(0.00779,0.00780)$ and $G_{12}G_{23}\in(0.01427,0.01428)$. Both observations use the same primes and zero catalogue. Keeping the same row and sign across the join changes the measured contrast.

## Zero sampling, gate readouts and station clocks {#joint-probe-zero-shutters-gate-readouts-and-station-clocks}

<a id="joint-probe-arc-zero-index-at-shutter-threshold"></a>

**How accurate must the shutters be to guarantee at least 100 detour detections in the first 128 zeros?** `MODEL` Use the [two prime-clock shutters](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-proper-time-prime-snapshot-probability) with time measured in runs. Write $b=5/9$ and $u_{n,p}=\{\gamma_n\log p/(2\pi)\}$ for $p=2,3$. Timing errors of size up to $e$ are allowed independently at each shutter on each row. A hit requires a reading in the open transit interval. The better shutter on row $n$ has signed clearance

$$
m_n(s)=\max_{p=2,3}\min\{u_{n,p}-s,\ s+b-u_{n,p}\}.
$$

Write $m_{(k)}(s)$ for the $k$-th largest value. Every start retains at least $k$ rows under all allowed errors exactly when $e<e_k$, where $e_k=\min_{0\le s\le1-b}m_{(k)}(s)$. A shutter that reaches the boundary can miss the interior, which explains the strict inequality.

`ARGUED` For the first 128 actual zeros both limiting rows occur at $s=0$. The threshold for retaining 101 rows is $e_{101}=b-u_{108,2}$, about $2.313516\%$ of a run. For 100 rows it is $e_{100}=b-u_{25,3}$, about $2.732009\%$. At the latter threshold the prime-three shutter for zero 25 can fire just as the detour ends. Its prime-two shutter is already outside the window.

The following finite comparisons certify the result. Each $m_n$ and each order statistic is piecewise one of the lines $u_i-s$ and $s+b-u_j$, where $i,j$ span the 256 phases. A minimum occurs at a domain endpoint or at a crossing $s=(u_i+u_j-b)/2$ in the domain. Lines with the same slope have no isolated crossing. Enclose the positive zeros with 128-bit interval arithmetic, certify $h_i=\lfloor10^{10}u_i\rfloor$ separately for each phase, and use $(h_i+1/2)/10^{10}$ as its midpoint. In units of $1/(36\cdot10^{10})$, each phase and each candidate start has midpoint error at most 18. The order statistic at a candidate has error at most 36 because minimum, maximum and order statistics are all 1-Lipschitz under uniform perturbations. Keep every candidate within 18 units of the domain. For both $k=101$ and $k=100$, all candidate midpoint readings other than that at the fixed start zero exceed its reading by at least $37354544$ units. The two midpoint readings at zero are $8328656522$ and $9835232690$ units respectively. Both are separated from their neighboring ranks by over $32000000$ units. Comparing the two shutters and the two boundaries on each limiting row yields the zero indices and right-boundary formulas above. [Zero enclosure routine](https://python-flint.readthedocs.io/en/latest/acb.html#flint.acb.zeta_zeros)

<a id="joint-probe-arc-two-native-address-negative-lift-bit-cost"></a>

**If two native ticks close projectively with a negative spinor sign, how many address bits must the second tick change?** `MODEL` Start at $q=1$, apply $(L,R)$, then $(A,B)$. Each trigram is $(1+u)/2$, where the three imaginary coordinates of $u$ are $\pm1$. Let $x$ count the differing bits of $A$ and $L$, and $y$ those of $B$ and $R$. The endpoint is $AL(BR)^{-1}$. To interpret the record as a continuous spin path, specify the short great-circle arc from $1$ to each unit trigram. During a tick apply the left and right arcs simultaneously through the bilateral action and begin the next tick at the previous endpoint.

`ARGUED` For two trigrams differing in $x$ bits, the real part of their product is $(1-(3-2x))/4=(x-1)/2$. A signed endpoint of $-1$ requires $AL=-BR$, hence $x+y=2$. An endpoint of $+1$ requires $AL=BR$, hence $x=y$. Both close in a projective readout. Two changed bits can realize the negative sign. For example, listing imaginary signs in $i,j,k$ order, choose $L=(---),R=(--+),A=(+--),B=(-++)$. Direct multiplication gives $AL=-BR$.

The multiplicities can be checked by enumerating eight choices for each of the four trigrams. When $AL=-BR$, counting by $(x,y)$ gives $24,96,24$ in classes $(0,2),(1,1),(2,0)$ respectively. For $AL=BR$ the classes $(0,0),(1,1),(2,2),(3,3)$ give $8,96,72,64$. Thus among uniformly weighted projectively closed records with $x=y=1$ the two signs are equally frequent. Under the specified continuous lift a word ending at $-1$ traces a nontrivial loop in $SO(3)$. Applying the word once more takes $-1$ back to $+1$ because the bilateral action commutes with an overall minus sign. This gives a six-bit address test for the spin closure discussed in the [projective throat experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-klein-spin-periodic-unfolding-control).

<a id="joint-probe-arc-depth-four-missing-prime-exact-gap"></a>

**Without the norm-thirteen arc, how close can four norm-five rotors bring the Hopf direction to its target?** `MODEL` In the [missing-arc generation experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-klein-throat-prime-denominator-gap) the target is $T=(3,4,12)/13=H(t)$ with $t=(2,2,-1,2)$ and $H(v)=vi\bar v/\|v\|^2$. Start at $1$ and use exactly $d$ native norm-five left multiplications. The prescribed throat gates and signed coordinate permutations may be inserted along the way and at the end. The integer quaternion $v$ still has squared norm $5^d$. Measure chordal distance from $H(v)$ to the target on the unit two-sphere.

`ARGUED` Write $\bar t v=(a,b,c,e)$ and $k=c^2+e^2$. Apply the inverse rotation of $t/\sqrt{13}$ to both directions, sending the target to $i$. The Hopf formula gives $1-2k/(13\cdot5^d)$ for the other direction’s $i$ component. The squared chordal distance is therefore exactly $4k/(13\cdot5^d)$, with $13\cdot5^d-k=a^2+b^2$. Reaching the target would require $13\mid5^d$, so $k>0$. For $d\equiv0,4\pmod6$, the residue of $13\cdot5^d-1$ modulo nine is three or six, respectively. If three divides a sum of two squares, it divides both bases and hence nine divides their squared sum. These depths exclude $k=1$.

At depth four we can find the exact minimum. Here $13\cdot5^4=8125$. The positive sums of two squares below eight are $1,2,4,5$. Subtracting $1$ or $4$ leaves $8124,8121$, each divisible by three exactly once. Subtracting $2$ leaves $8123\equiv3\pmod4$. Subtracting $5$ leaves $8120=7\cdot1160$ with $7\nmid1160$. Since $-1$ is not a square modulo seven, seven dividing a sum of two squares forces both bases to be multiples of seven. None of the four remainders can equal $a^2+b^2$. To attain eight, left multiply twice by $1-2i$, then twice by $1-2j$, reaching $(9,12,12,-16)$. An allowed signed coordinate permutation gives $v=(-12,16,12,9)$, for which $\bar t v=(14,89,-2,2)$ and $k=8$. The shortest depth-four chord is thus $4\sqrt{2}/(25\sqrt{13})$. This gives the finite-depth gap left by the missing generator on the same observation sphere.

<a id="joint-probe-arc-zero-catalogue-dephasing-invisible-total"></a>

**Can a fully dephased finite zero catalogue give exactly the same total click rate as its coherent preparation?** `MODEL` Use the [signed two-tick path sum](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-swapped-gates-dark-port) with the first 128 positive ordinates as equal-amplitude row labels. Assign each path the product of its six trigram signs. After preparation dephase only the address register: retain the state with probability $\eta$ and completely remove off-diagonal terms between different rows with probability $1-\eta$, where $0\le\eta\le1$. Project the address onto its uniform state. Record the success flag and optionally the spinor label on success.

`ARGUED` If $n_q$ rows reach an endpoint and their signs sum to $b_q$, the probability of both clicking and reading $q$ is $[(1-\eta)n_q+\eta b_q^2]/128^2$. In the fixed order $(1,+i,-i,+j,-j,+k,-k)$ the actual counts are $n=(24,16,25,21,18,9,15)$ and the squared sign sums are $b^2=(4,36,1,1,4,1,81)$. Both lists sum to 128. Recording only the success flag on this finite catalogue gives exactly the same click probability $1/128$ for every $\eta$.

A single endpoint bit on successful trials recovers the parameter from its probability. Light the bit when the spinor label lies in $\{+i,-k\}$. Its conditional probability is $(31+86\eta)/128$. These two labels are precisely the positive entries of $b_q^2-n_q$, so the difference $43/64$ between full dephasing and full coherence attains the total variation of the complete conditional endpoint distributions. With all trials in the denominator, the event of both success and a lit bit gives a difference of $43/8192$. Visibility here depends on which endpoint bit is retained and how successful trials are normalized. The equality of the total click rates is an exact arithmetic property of these 128 rows.

<a id="joint-probe-arc-smooth-gate-prime-square-bias"></a>

**Can the explicit formula predict a bias in spinor returns when the trigram signs are sampled smoothly?** `MODEL` Apply addresses $(L,R)$ and $(R,L)$ in that order. At ordinate $\gamma$, draw a sign $\pm1$ for prime $p$ with conditional mean $c_p=\cos(\gamma\log p)$, so its probability of a plus sign is $(1+c_p)/2$. This specifies a tunable randomized readout. Let $d_1,d_2,d_3$ be the three products of corresponding left and right signs. The endpoint returns to $+1$ exactly when all three products agree, since the imaginary vectors of the two rotors must be parallel. Its indicator is $(1+d_1d_2+d_1d_3+d_2d_3)/4$. The cosine readout is equal at conjugate ordinates. Write $N(T)$ for the count of positive ordinates through height $T$ with analytic multiplicity. Average the conditional return probabilities with equal weight per row.

`ARGUED` First assign $2,3,5$ to the left signs and $7,11,13$ to the right signs, making the six draws independent conditional on $\gamma$. Each nonconstant expectation term is a product of cosines at four distinct primes. Its exponential expansion uses frequencies $\lambda=\sum_{j=1}^4\pm\log p_j$. By unique factorization $\lambda\ne0$ and $x=\exp|\lambda|$ is not a prime power. Apply the [frozen classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis) to divide the [Landau sum of Appendix C.1](appendix-c.md) by $\sqrt x$. At each fixed nonresonant $x$ the nearest prime power gives a bounded oscillatory integral and the remainder is $O_x(\log^2 T)$. Since $N(T)\sim T\log T/(2\pi)$, the mean return probability with six distinct primes is $1/4+O(\log T/T)$.

Changing the sign draws can expose a prime-square contribution. Let the first pair share its actual sign, giving $d_1=1$. For the second pair make two independent draws from the same prime phase with $p=2$. For the third use distinct primes $q=3,r=5$. These draws are independent conditional on $\gamma$. The conditional return probability becomes $(1+c_p^2)(1+c_qc_r)/4$. As $c_p^2=(1+\cos(2\gamma\log p))/2$, the only nonconstant prime-power resonance is $x=p^2$, with coefficient $1/8$. The average return probability in the second preparation is therefore

$$
\frac38-\frac{\log p}{16\pi p}\frac{T}{N(T)}
   +O\!\left(\frac{\log T}{T}\right).
$$

For $p=2$, 128-bit interval arithmetic on the first 128 positive ordinates puts the two mean conditional return probabilities in $(0.246910,0.246912)$ and $(0.368944,0.368946)$ respectively. The sample size counts zero rows. Randomness in the sign draws has already been averaged within each row.

<a id="joint-probe-arc-swapped-prime-conjugate-optimal-probe"></a>

**After the two addresses swap sides, which probe best resolves the directional difference between conjugate zeros?** `MODEL` In the [two-tick swapped-address experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-prime-clocks-reused-trigram-returns), use the first six primes at one positive zero to encode $L,R$. Prepare separate runs with this zero and its conjugate. Suppose none of the values $\gamma\log(p)/\pi$ is integral. Replacing $\gamma$ by $-\gamma$ then flips every bit, conjugating each trigram rotor. Fix a signed quaternion frame. To distinguish a known pair of candidate outputs use just one real reading $\langle a,\operatorname{Im}q\rangle$, with the same unit direction $a$ for every address.

`ARGUED` The candidates are $C=RLR^{-1}L^{-1}$ and $C'=R^{-1}L^{-1}RL$. They are $(RL)(R^{-1}L^{-1})$ and the reversed product, hence conjugate, with equal real parts. Of the 64 ordered pairs $(L,R)$, 16 give identical outputs, 24 give opposite purely imaginary outputs, and 24 give distinct coordinate axes. To reproduce these counts, run the integer quaternion product above over the two independent choices of a sign triple. The nonzero imaginary differences are exactly $\pm2e_i$ and $\pm e_i\pm e_j$ ($i<j$). Each signed axial difference occurs four times and each signed two-axis difference twice. For the first 128 positive ordinates, interval arithmetic places all six prime phases strictly off their bit boundaries on every row. The three counts in this sample are $24,53,51$ respectively.

Sort the absolute coordinates of $a$ as $0\le x\le y\le z$. A gap of at least $d$ for every distinct pair requires $2x\ge d,\ y-x\ge d,\ z-y\ge d$. The complete difference list also makes these conditions sufficient. They imply $1\ge(1^2+3^2+5^2)d^2/4$. Taking $a=(1,3,5)/\sqrt{35}$ attains the optimum $d=2/\sqrt{35}$. An absolute error strictly less than $1/\sqrt{35}$ in a single scalar reading therefore distinguishes the sign for every distinct candidate pair. At the threshold the midpoint of a closest pair is ambiguous. This decoding uses the known candidate addresses and a signed reference.

<a id="joint-probe-arc-dark-port-best-memory-bit"></a>

**Which one bit of path memory makes the dark port of the 64 gates brightest?** `MODEL` In the [equal-duration two-tick dark-port experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-swapped-gates-dark-port), prepare 64 equal-amplitude addresses and give each row the phase $w_j$ equal to the product of its six trigram signs. Endpoint $q$ has $n_q$ rows, half of each phase sign. Copy a deterministic address bit $m_j\in\{+1,-1\}$ to two orthogonal memory states, retaining all trials. With the memory unread, perform the original uniform projection on the address register. The copying operation adds no phase.

`ARGUED` Each endpoint originally has zero signed row sum. Put $t_q=\sum_{j\to q} w_jm_j$. The signed sums in the two memory branches are $t_q/2,-t_q/2$, giving total click probability

$$
P(m)=\frac{1}{2\cdot64^2}\sum_q t_q^2
 \ \le\ \frac{1}{2\cdot64^2}\sum_q n_q^2=\frac5{64}.
$$

Equality holds exactly when for each endpoint some sign $s_q$ gives $m_j=s_qw_j$ on all its rows. One bit can therefore attain the maximum. Copying the full six-bit address gives every row a distinct memory label and a total click probability of $1/64$. The two memory resolutions preserve different interference terms.

If the instrument can read the parity of a nonempty subset of address bits, there are 63 choices up to flipping the whole readout. Substituting the sign products in $t_q$, the probabilities $0,1/256,1/128,1/64,3/128,5/128,5/64$ occur $20,24,6,6,3,3,1$ times respectively. To reproduce the count, enumerate both triples of signs, group by the commutator $q=RLR^{-1}L^{-1}$, and add $w_jm_j$ for each mask. Recording any one of the six original bits keeps the port dark. The parity of all six is the unique maximizing parity readout.

<a id="joint-probe-arc-common-endpoint-clock-reconstruction"></a>

**Can terminal clocks recover when a direction slowed down along the way?** `MODEL` In the fixed laboratory frame of the [octant clock experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-eight-octant-clock-metric), take a spatially uniform time-dependent metric with $A=1,b=0,C(t)=\operatorname{diag}(1+d(t),1-d(t),1)$. Assume $d$ is continuous and $T$-periodic with $|d|<1$, and take $0<s<1/\sqrt3$. In each run of duration $T$, travel at $s e_1$ during a movable half-period window and at $s e_2$ outside it. Start the window at $c$ on the time circle modulo $T$. A window crossing zero splits the first-axis travel between the beginning and end of that same run. All paths start at the origin and reach the same event $(T,sT/2,sT/2,0)$. Denote their elapsed proper time by $R(c)$. The experiment requires a repeatable metric history and calibrated laboratory switching times.

`ARGUED` Let $a=1-s^2$. The axial clock rates are $f_1(t)=\sqrt{a-s^2d(t)}$ and $f_2(t)=\sqrt{a+s^2d(t)}$, and put $r=f_1-f_2$. Then

$$
R(c)=\int_0^T f_2(t)\,dt+\int_c^{c+T/2}r(t)\,dt,\qquad
R'(c)=r(c+T/2)-r(c).
$$

If anisotropy reverses sign every half-period, $d(t+T/2)=-d(t)$, then $r(c)=-R'(c)/2$. The identities $f_1^2+f_2^2=2a$ and $f_1^2-f_2^2=-2s^2d$ give the explicit inverse

$$
d(c)=\frac{R'(c)}{2s^2}\sqrt{a-\frac{R'(c)^2}{16}}.
$$

The complete set of exact terminal readings $R(c)$ therefore recovers this sign-reversing history pointwise. Meanwhile all eight octant directions $s\epsilon$ have instantaneous squared rate $1-3s^2$ throughout, independent of $d$.

The half-period sign reversal matters. For any $0<d_0<1$, the two histories $d(t)=\pm d_0\sin(4\pi t/T)$ have period $T/2$. Every moving window covers a whole period of $r$, and the two histories differ only by a translation within that period. Thus they produce the same constant $R(c)$ for every start. Together the two cases specify which interior rates these common-endpoint clock comparisons can resolve.

<a id="joint-probe-arc-octant-clock-optimal-diagonal-recovery"></a>

**Which two extra clock directions minimize the error in the diagonal metric components?** `MODEL` In the [octant clock calibration](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-eight-octant-clock-metric), take the rest clock and eight original squared clock rates as exact. The remaining parameter is a perturbation $h=(h_1,h_2,h_3)$ of the spatial diagonal with $h_1+h_2+h_3=0$. Both additional velocities have fixed laboratory magnitude $s>0$. Allow every direction and take $s$ small enough that all are timelike. The vector of the two additional squared rates has Euclidean error at most $\epsilon$. Measure the reconstruction error in $h$ in Euclidean norm.

`ARGUED` For one unit direction $u$ put $\alpha_i=u_i^2$. The other gives $\beta_i$, so both rows are probability vectors. The reading perturbations are $-s^2(\alpha\cdot h,\beta\cdot h)$. The minimum gain on unit vectors in the traceless plane is at most $s^2/\sqrt3$. Each probability vector has at most one coordinate strictly greater than $2/3$, leaving an index $j$ for which both entries are at most $2/3$. For the unit traceless vector $h=(3e_j-\mathbf1)/\sqrt6$, each inner product has magnitude at most $1/\sqrt6$. Two distinct coordinate axes attain the bound. For example, for axes one and two the basis $(1,-1,0)/\sqrt2,(1,1,-2)/\sqrt6$ gives singular values $1,1/\sqrt3$ after removing the factor $s^2$.

Thus the best inverse error factor over all two-direction designs is $\sqrt3/s^2$. Using the axes and inverting guarantees error at most $\sqrt3\,\epsilon/s^2$. Two sufficiently small opposite metric perturbations along the least singular direction have error balls meeting at their reading midpoint, making the local bound sharp. Tilted optima also exist. Choose squared coordinates $(0,t,1-t)$ and $(0,1-t,t)$ with $0\le t\le1$. Their singular values on the traceless plane, in units of $s^2$, are $1/\sqrt3,|2t-1|$. They attain the same optimal accuracy whenever $|2t-1|\ge1/\sqrt3$.

<a id="joint-probe-arc-prime-clock-octant-design-frequency"></a>

**Do conjugate zeros and orthogonal directions supply the same information in a two-clock metric calibration?** `MODEL` In the [two extra directions for the octant clocks](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-clock-optimal-diagonal-recovery), take the rest and eight original readings as exact and fix the magnitude $s$ of the two added velocities. Only the traceless part of the spatial diagonal remains unknown. For a positive nontrivial zero ordinate $\gamma$ and prime $p$ put $\theta=\gamma\log p$ and use the unit direction $u(\theta)=(0,\cos\theta,\sin\theta)$. Pairing it with $u(-\theta)$ from the conjugate ordinate leaves the squared coordinates identical, yielding at most one independent additional equation. Pairing it with the orthogonal direction $u(\theta+\pi/2)$ in the same plane interchanges the two squared coordinates.

`ARGUED` The orthogonal pair has singular values $s^2/\sqrt3$ and $s^2|\cos(2\theta)|$. It attains the best possible two-direction inverse error factor $\sqrt3/s^2$ exactly when $\cos^2(2\gamma\log p)\ge1/3$. Count positive ordinates with analytic multiplicity. The [book’s classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis) and [fixed-frequency prime-clock equidistribution](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-proper-time-prime-snapshot-probability) give limiting optimal fraction $P=2\arccos(1/\sqrt3)/\pi$ for one fixed prime. Two distinct prime phases are jointly uniform and the angular boundary has zero measure. Choosing the better pair for primes two and three from the known ordinate before taking the readings still takes only two additional readings per row. Its limiting optimal fraction is $1-(1-P)^2$, about $0.84647$.

`CERT` At 128-bit working precision in python-flint, `acb.zeta_zeros(1, 129)` places exactly the first 128 positive ordinates below height 284. On those 128 rows and for $p=2,3$, enclose $\cos^2(2\gamma\log p)-1/3$. All 256 intervals are separated from zero by more than $0.00247$. Both primes give optimal pairs on 44 rows, only prime two on 32, only prime three on 36, and neither on 16. Thus 112 rows permit an optimal pair. The zero phase selects the directions while the local metric supplies the clock rates.

<a id="joint-probe-arc-all-half-route-clock-equivalence"></a>

**If the first-axis half of the run may be split into many pieces, what can all common-endpoint routes still miss?** `MODEL` Use the metric, velocities and endpoints of the [movable-window clock experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-common-endpoint-clock-reconstruction), allowing any continuous $T$-periodic history with $|d(t)|<1$. Choose a finite union of intervals $S\subset[0,T]$ of total length $T/2$ for first-axis travel, and use the second axis on its complement. Write $r=f_1-f_2$ for the rate difference and $H=\int_0^T(f_1+f_2)\,dt$ for the integral of the rate sum. Each route has a complementary route $S^c$.

`ARGUED` For every such concatenation the exact terminal reading is

$$
R(S)=\frac H2+\int_0^T\left(\mathbf1_S(t)-\frac12\right)r(t)\,dt .
$$

Two histories agree on every such route exactly when their values of $H$ agree and their functions $r$ differ by a constant. Adding complementary readings recovers $H$. To compare times $t,u$, take small intervals $I,J$ of equal length at the two times. Choose a common finite union $E$ outside both so that $E\cup I$ and $E\cup J$ each has length $T/2$. Subtract the readings, divide by the small interval length and let it tend to zero. This gives $r(t)-r(u)$, with one-sided limits at endpoints by continuity. Conversely the weight in the integral has mean zero, proving sufficiency.

Even without an imposed half-period reversal, at most two complete metric histories remain possible. Fix $t_0$ and recover $r_0(t)=r(t)-r(t_0)$ by the interval exchanges. With $a=1-s^2$, an admissible constant $c$ must satisfy

$$
H=\int_0^T\sqrt{4a-(r_0(t)+c)^2}\,dt .
$$

Indeed $f_1^2+f_2^2=2a$ gives the displayed positive rate sum. Feasible values of $c$ lie in an interval on which the right side is strictly concave, so a given height has at most two solutions. Each solution gives a unique $d=-r\sqrt{a-r^2/4}/s^2$. Two possibilities can occur: constant histories $d=\delta$ and $d=-\delta$, for $0<\delta<1$, agree on every one of these terminal readings. One instantaneous first-axis clock rate at $t_0$ fixes $d(t_0)$ and hence $c$, recovering the entire history.

<a id="joint-probe-arc-clifford-common-endpoint-clock-carrier"></a>

**Can two-axis clock routes run on a Clifford torus and return to the same Hopf fibre?** `MODEL` On the unit sphere $S^3\subset\mathbb C^2$, take $q=(e^{i\alpha},e^{i\beta})/\sqrt2$ starting at $q_0=(1,1)/\sqrt2$. Fix $0<s<1/\sqrt3$. On the intervals $S\subset[0,T]$ use $(\dot\alpha,\dot\beta)=(\sqrt2s,0)$, and on the complement use $(0,\sqrt2s)$, each occupying half the run. Each leg is an arc of a coordinate circle of the torus. Take spacetime metric $-dt^2+h_t$, with $h_t$ the restriction of $(1+d(t))|dz_1|^2+(1-d(t))|dz_2|^2$ to the tangent space of the sphere, where $d$ is continuous and $|d|<1$. [Clifford and Hopf geometry in §38.18](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` Put $\theta=sT/\sqrt2$. Both phase angles increase by $\theta$ on every route, giving the identical spinor endpoint $e^{i\theta}q_0$. Under $H(q)=(2\Re(z_1\bar z_2),2\Im(z_1\bar z_2),|z_1|^2-|z_2|^2)$ the projection lies on the equator. Its phase $\alpha-\beta$ has zero net increment, so it closes with winding zero. The round Hopf connection $A_0=\Im(\bar z_1dz_1+\bar z_2dz_2)$ restricts to $(d\alpha+d\beta)/2$ on the torus. Thus $A_0(\dot q)=s/\sqrt2$ on every moving segment and its integral is $\theta$. The two circle directions have respective proper-time rates $\sqrt{1-s^2-s^2d(t)}$ and $\sqrt{1-s^2+s^2d(t)}$. Integrating on their assigned intervals gives the [clock records at a common endpoint](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-common-endpoint-clock-reconstruction).

The metric $h_t$ also specifies a different horizontal transport. For the fibre generator $V=(iz_1,iz_2)$ set $A_d=h_t(V,\cdot)/h_t(V,V)$ on spatial directions and prescribe $A_d(\partial_t)=0$ on laboratory time. On the torus $h_t(V,V)=1$, so along each route

$$
\int A_d=\theta+\frac{s}{\sqrt2}\int_0^T(2\mathbf1_S(t)-1)d(t)\,dt .
$$

The horizontal lift starting at $q_0$ over the same projected path ends at $e^{-i\int A_d}q(T)$. The model thus compares the spinor endpoint, projected winding, horizontal phase of the chosen connection and elapsed proper time on one surface. An experimental phase readout also requires a calibrated phase reference and a procedure for comparison with it.

## Clock readings and Hopf phases of right turns {#joint-probe-clifford-clock-and-hopf-phase}

<a id="joint-probe-arc-clifford-one-two-turns-clock-and-transport"></a>

**Can equal clock readings and equal transport each occur separately for routes with one and two right-angle turns?** `MODEL` On the [two families of coordinate circles on the Clifford torus](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-clifford-common-endpoint-clock-carrier), take the first-axis time sets $S_1=[0,T/2]$ and $S_2=[0,T/4]\cup[3T/4,T]$. The first route travels along axis one and then axis two. The second travels along axes one, two and one. The axes are orthogonal for the spatial metric $h_t$ at every time, so the piecewise smooth routes make one and two right-angle turns respectively inside the run. Both reach the same spinor at the same laboratory time, with the same integral of the round Hopf connection.

`ARGUED` The schedules differ only on $I=[T/4,T/2]$ and $J=[3T/4,T]$, both of length $h=T/4$. Put $a=1-s^2$ and $g(v)=\sqrt{a-s^2v}-\sqrt{a+s^2v}$. The first route minus the second has proper-time difference $\int_I g(d)-\int_J g(d)$ and metric-connection integral difference $\sqrt2s(\int_I d-\int_J d)$. Fix $0<c<1$ and $0<\eta<\min(c,1-c)$, and use the history $d(t)=c+\eta\sin(2\pi(t-3T/4)/h)$ on $J$.

First set $d=c$ on $I$ and throughout the remaining times. The mean of $d$ is $c$ on both intervals, so the metric connection gives identical horizontal endpoints. The function $g$ is strictly decreasing and strictly concave on $(0,1)$. The mean of $g(d)$ on $J$ is therefore strictly below $g(c)$. The two carried clocks give different readings.

Next keep the history on $J$ and use a constant $c_*$ on $I$ such that $g(c_*)$ equals the mean of $g(d)$ on $J$. Monotonicity and strict concavity give a unique $c<c_*<c+\eta$. On the two remaining time intervals interpolate continuously between $c$ and $c_*$ to obtain a $T$-periodic history. Now the proper times match exactly, while the connection integrals differ by $\sqrt2 s h(c_*-c)$. Taking $\sqrt2 s h\eta<2\pi$ makes the horizontal endpoints distinct even modulo $2\pi$. The pair of orthogonal-turn routes thus tests proper time and the specified transport as independent conditions.

<a id="joint-probe-arc-common-endpoint-phase-noise"></a>

**With finite phase precision, how accurately can exchanging two short arcs recover a local metric history?** `MODEL` In the [horizontal transport experiment on the Clifford torus](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-clifford-common-endpoint-clock-carrier), assume $d$ is $L$-Lipschitz on the periodic time circle, with $L>0$. One independent local clock calibration gives the exact value of $d(t_0)$. Each horizontal endpoint phase has circular error at most $\delta$ radians. Choose disjoint windows $I,J$ of length $h$ centered at $t,t_0$. Use two common-endpoint routes whose first-axis time sets differ only by exchanging $I$ and $J$, retaining total length $T/2$.

`ARGUED` With the sign of the subtraction calibrated, the true phase difference is $\sqrt2 s\int_I d-\sqrt2 s\int_J d$ modulo $2\pi$. Since $|d|<1$, the principal value retains the true small angle with error at most $2\delta$ when $2\sqrt2s h+2\delta<\pi$. Divide the difference by $\sqrt2 s h$ and add $d(t_0)$. A centered window mean differs from its center value by at most $Lh/4$. The resulting absolute error for $d(t)$ is therefore bounded by

$$
\frac{\sqrt2\,\delta}{s h}+\frac{Lh}{2}.
$$

If $h=(2\sqrt2\,\delta/(sL))^{1/2}$ meets the separation, size and unwrapping conditions, this gives $2^{3/4}\sqrt{L\delta/s}$. It applies at fixed distinct times for sufficiently small positive angular error.

A uniformly smaller order cannot replace the square-root rate for this measurement protocol. Compare the zero history with a triangular pulse away from $t_0$, of height $x$, side slopes of magnitude $L$, width $2x/L$ and area $x^2/L$. Every allowed route phase changes by at most $s x^2/(\sqrt2 L)$. Take $x=(2\sqrt2 L\delta/s)^{1/2}$ and choose $\delta$ small enough to fit the pulse and keep $x<1$. The two sets of phase readings differ by at most $2\delta$ on every route, admitting a common report at each angular midpoint. The histories have identical local calibration at $t_0$ but differ by $x$ at the peak. Any estimator incurs error at least $x/2$ in one of the two cases. The lower bound uses the data consisting of all horizontal endpoint phases and the single local clock calibration.

<a id="joint-probe-arc-joint-clock-hopf-phase-history"></a>

**Can a returning clock and horizontal transport on the same Hopf fibre together identify the full history?** `MODEL` Use the [two-circle routes on the Clifford torus](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-clifford-common-endpoint-clock-carrier). For every finite union $S$ of intervals of total length $T/2$, measure the terminal clock $R_d(S)$ and the horizontal endpoint phase $U_d(S)\in U(1)$ of the metric-defined connection. The phase is read modulo $2\pi$. Each preparation reproduces the laboratory history and the calibrated speed $s$. Put $\sigma_S=2\mathbf1_S-1$, $a=1-s^2$, and $g(x)=\sqrt{a-s^2x}-\sqrt{a+s^2x}$. The continuous history $d$ takes values in $(-1,1)$.

`ARGUED` If two histories give identical records of both types and either history is nonconstant, they coincide pointwise. To see this, exchange small intervals $I,J$ of equal length between two settings that otherwise agree. Compare the ratio of their horizontal phases for each history. The connection formula on the torus implies that equal data for $d,\tilde d$ require

$$
\sqrt2s\left(\int_I(d-\tilde d)\,dt-\int_J(d-\tilde d)\,dt\right)
 \ \in\ 2\pi\mathbb Z .
$$

As the intervals shrink the left side tends to zero, so for sufficiently short intervals it vanishes. Divide by the length and take the limit to get $\tilde d=d+k$ for a constant $k$. Subtracting terminal clock readings for the same two settings and exchanging the intervals likewise gives $g(\tilde d)-g(d)$ constant.

A nonconstant continuous $d$ ranges over an interval with nonempty interior. Consequently $g'(x+k)=g'(x)$ throughout its interior. Here $g'(x)=-s^2[(a-s^2x)^{-1/2}+(a+s^2x)^{-1/2}]/2$ is strictly decreasing as a function of $|x|$. Equality $|x+k|=|x|$ on an interval forces $k=0$. For constant $d$ the anisotropic transport contributions cancel between the two half runs. The clock depends on $\sqrt{a-s^2d}+\sqrt{a+s^2d}$, strictly decreasing with $|d|$. In this case the complete joint data allow $d$ and $-d$ and no other history. Identification requires varying the route and obtaining all the indicated exact readings. The interval-exchange argument includes phase wrapping in the angular readout.

<a id="joint-probe-arc-clifford-two-turn-algebraic-witness"></a>

**What are the calibrated clock and phase gaps for one and two right-angle turns?** `MODEL` Use the [pair of routes on the same Clifford torus](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-clifford-one-two-turns-clock-and-transport) and choose laboratory units with $T=4$ and reference speed $s=1/2$. The differing time windows are $I=[1,2]$ and $J=[3,4]$. On $J$, ramp $d$ from $1/2$ up to $3/4$, down to $1/4$, and back to $1/2$, using slopes of magnitude one. Its occupation density on $[1/4,3/4]$ is therefore two. Define $g(v)=(\sqrt{3-v}-\sqrt{3+v})/2$.

`ARGUED` Integrating on $J$ gives the mean clock-rate difference

$$
m=2\int_{1/4}^{3/4}g(v)\,dv
=\frac{11\sqrt{11}+13\sqrt{13}-27-15\sqrt{15}}{12}.
$$

Setting $d=1/2$ on $I$ gives zero difference of the metric-connection integrals and a first-minus-second clock difference $g(1/2)-m$. Setting $d=x_*=-2m\sqrt{3-m^2}$ there gives $g(x_*)=m$, exactly matching the clocks, and a connection-integral difference of $(x_*-1/2)/\sqrt2$ radians. In both preparations, linear ramps on $[0,1]$ and $[2,3]$ can make the metric history continuous with equal endpoint values. Those connecting portions contribute nothing to either difference between the routes.

`CERT` Evaluating the displayed radicals with 128-bit interval arithmetic gives $0.00013097<g(1/2)-m<0.00013099$, $0.50044893<x_*<0.50044896$, and $0.00031744<(x_*-1/2)/\sqrt2<0.00031747$. To classify the candidate routes in the first preparation, one calibrated absolute clock reading with error below half the clock gap suffices. In the second preparation a horizontal phase reading with a reference has the corresponding threshold of half the phase gap.

<a id="joint-probe-arc-finite-grid-three-turn-reconstruction"></a>

**With finitely many time bins, which terminal phases recover the average metric differences between bins?** `MODEL` In the [common-endpoint torus experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-clifford-common-endpoint-clock-carrier), divide $T$ into $2N$ bins of length $\Delta=T/(2N)$, with $N\ge2$. Number them from zero and write $D_i$ for the average of $d(t)$ in bin $i$. All runs share an unknown phase origin, so the instrument reads differences between terminal phases. Orient the dial so that exchanging first-axis bin $i$ for bin $j$ changes its angle by $\sqrt2s\Delta(D_j-D_i)$. If each phase has angular error at most $\eta$ and $2\sqrt2s\Delta\max_i|D_i|+2\eta<\pi$, the principal value of each exchange selects the correct real branch.

`ARGUED` Use two sets of runs. Travel along the first axis in the specified bins and along the second axis elsewhere. First take sliding half-windows $W_k=\{k,\ldots,k+N-1\}$ for $0\le k\le N$. Passing from $W_i$ to $W_{i+1}$ measures $D_{i+N}-D_i$. For the second set use reference bin $r=N-1$. Take $Q_j=(W_0\setminus\{r\})\cup\{N+j\}$ for $0\le j<N-1$. Passing from $W_0$ to $Q_j$ measures $D_{N+j}-D_r$. Divide each angular difference by $\sqrt2s\Delta$. Together the two sets give $2N$ settings, each with at most three turns, the same spinor endpoint and the same total laboratory time.

Taking the bins as vertices, the $2N-1$ measured differences form a tree. Every second-half vertex is adjacent to $r$, including the last bin via the last sliding exchange. Every other first-half vertex is adjacent to its second-half partner. At most two edges from $r$ therefore recover each $D_i-D_r$, with absolute error at most $4\eta/(\sqrt2s\Delta)$ per bin. For this phase-difference instrument, $K$ settings give at most $K-1$ independent real contrasts. All bin differences have dimension $2N-1$, so at least $2N$ settings are needed on any open set where phases unwrap locally. Taking $N=32$ gives an explicit 64-bin design. The waveform inside each bin enters only through its average.

<a id="joint-probe-arc-clifford-clock-quadratic-invisibility"></a>

**Does exact identification from common-endpoint clocks and phases guarantee uniform accuracy with finite precision?** `MODEL` The preceding joint identification argument gives injectivity for continuous nonconstant histories. Opposite constant histories give the same data. In the [joint readings on a single Hopf fibre](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-joint-clock-hopf-phase-history), put $u(t)=\cos(2\pi t/T)$. Fix $0<c<1$ and compare two smooth nonconstant metric histories $d_\pm(t)=\pm c+\epsilon u(t)$, where $0<\epsilon<1-c$. As before, $S$ ranges over finite unions of intervals with first-axis travel totaling half a run. Put $a=1-s^2$ and $g(x)=\sqrt{a-s^2x}-\sqrt{a+s^2x}$. Use the supremum of the terminal clock differences over all routes.

`ARGUED` Every metric-connection endpoint phase agrees between the two preparations, since $\int_0^T(2\mathbf1_S-1)\,dt=0$ cancels the constant offset $2c$. The sum of the two axial rates is even in $d$. Since $u(t+T/2)=-u(t)$, its integral over a full period agrees exactly for both histories. Hence the clock difference on each route is $\int_0^T(\mathbf1_S-1/2)[g(c+\epsilon u)+g(c-\epsilon u)]\,dt$. For fixed $c,s,T$ and $\epsilon\downarrow0$ the bracket is uniformly $2g(c)+g''(c)\epsilon^2u^2+O(\epsilon^4)$. The weight removes the constant term. Since $u^2=(1+\cos(4\pi t/T))/2$, this gives

$$
\sup_{|S|=T/2}|R_{d_+}(S)-R_{d_-}(S)|
 =\frac{T|g''(c)|}{2\pi}\epsilon^2+O(\epsilon^4).
$$

Choosing the portions with $\cos(4\pi t/T)>0$ attains the largest magnitude of the quadratic term and uses an allowed finite union of intervals. For $c>0$ we have $g''(c)<0$, so the coefficient is nonzero. The two histories themselves differ by $2c$ throughout. Allowing nonconstant histories arbitrarily close to constants therefore precludes a uniform recovery error tending to zero with the data error. In this example the phase channel agrees exactly and the best terminal clock contrast appears only at second order in the modulation amplitude.

<a id="joint-probe-arc-three-turn-clock-and-phase-sufficiency"></a>

**How many right-angle turns must a common-endpoint experiment allow to identify every continuous nonconstant metric history?** `MODEL` In the [Clifford-torus clock and phase experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-joint-clock-hopf-phase-history) each route takes laboratory time $T$ and spends $H=T/2$ on each of two orthogonal coordinate circles. Take $0<s<1/\sqrt2$ and continuous $|d(t)|<1$. Write $S$ for the times spent on the first axis. Count turns strictly between departure and arrival. The experimenter can vary their timing across repetitions and read both terminal proper time and horizontal transport with a common phase reference. Three is the smallest turn limit sufficient with exact readings.

`ARGUED` Suppose $d,\tilde d$ give identical readings. For phase use $f=\tilde d-d$, and for clocks use $f=g(\tilde d)-g(d)$ with $g(x)=\sqrt{1-s^2-s^2x}-\sqrt{1-s^2+s^2x}$. Subtracting readings for different settings in any continuously varying family shows that $\int_S f(t)\,dt$ is constant within that family. The phase coefficient has magnitude $\sqrt2s$. Reading modulo $2\pi$ suffices because a continuously varying integer winding is constant. Traveling on the first axis during $[b,b+H]$ takes at most two turns. Differentiating with respect to $0<b<H$ gives $f(b+H)=f(b)$. Thus every invisible difference has an $H$-periodic extension from the observation interval.

For $0<a<H$, consider the three-turn routes

$$
S(a,b)=[0,a]\cup[b,b+H-a],\qquad a<b<a+H .
$$

Differentiating in $b$ gives $f(b+H-a)=f(b)$. Here $b$ runs through an entire half-period. The periodic extension therefore also has period $H-a$ for every $0<a<H$, forcing the continuous function $f$ to be constant. Phase determines $\tilde d=d+k$, and clocks give $g(d+k)-g(d)$ constant. If $d$ is nonconstant its range contains an open interval on which $g'(x+k)=g'(x)$. Since $g'$ decreases strictly with $|x|$, this forces $k=0$. For constant histories the terminal clock determines the absolute value and leaves the sign ambiguity $d,-d$.

To see why two turns can fail, take $d_\pm(t)=\pm\epsilon\sin(4\pi t/T)$ with $0<\epsilon<1$. With at most two turns, either $S$ or its complement is a single interval of length $H$. Both phase corrections vanish, and both clocks agree because the two axial rates integrated over a whole half-period interchange under the sign change. On $S=[0,T/4]\cup[T/2,3T/4]$ the corrections to the metric connection integral are respectively $\pm\sqrt2s\epsilon T/\pi$. Taking $\epsilon$ small enough makes the difference visible in the circle-valued phase. The bound counts turns per route. Recovery of an arbitrary continuous history still uses a family of exact experiments.

<a id="joint-probe-arc-prime-square-one-two-turn-holonomy"></a>

**Can the horizontal phase difference between one and two right-angle turns identify prime-power frequencies in the height limit for each fixed integer frequency?** `MODEL` On the [common-endpoint Clifford routes](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-clifford-common-endpoint-clock-carrier), use $S_1=[0,T/2]$ and $S_2=[0,T/4]\cup[3T/4,T]$ respectively for first-axis travel, using the second axis on the complement. Keep the one-turn and two-turn schedules fixed across all rows. Use a known positive zero ordinate $\gamma$ and fixed integer $m\ge2$ to set the metric parameter

$$
d_\gamma(t)=\epsilon\cos(2\pi t/T-3\pi/4+2\gamma\log m),\qquad 0<\epsilon<1 .
$$

This is a family of experimental inputs selected by the zeros. Read the horizontal endpoint phases against a common reference, calibrating the sign as the first-minus-second difference of metric-connection integrals, denoted $\Delta_\gamma$.

`ARGUED` The two schedules exchange only $I=[T/4,T/2]$ and $J=I+T/2$. The modulation changes sign on $J$, and $I$ has midpoint $3T/8$. Direct integration gives

$$
\Delta_\gamma=\sqrt2s\left(\int_I d_\gamma-\int_J d_\gamma\right)
=\frac{2s\epsilon T}{\pi}\cos(2\gamma\log m).
$$

If $2s\epsilon T/\pi<\pi$, the principal phase reading gives this signed real value. Both routes reach the same spinor on each row and have zero difference in their round-connection phases.

Normalize by height $X$ and count $0<\gamma\le X$ with analytic multiplicity. Use the [book’s frozen classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis) in the [explicit formula of Appendix C.1](appendix-c.md) at fixed $x=m^2$, divide by $m$, and take real parts. This yields

$$
\frac1X\sum_{0<\gamma\le X}\Delta_\gamma
=-\frac{s\epsilon T}{\pi^2m}\Lambda(m)
+O_{m,s,\epsilon,T}\!\left(\frac{\log^2 X}{X}\right).
$$

For a prime power $m$ the resonant integral equals $X$. If $m$ has at least two distinct prime factors the nearest prime power gives a bounded integral. Set $s=\epsilon=1/2$ and $T=2\pi$ so that the calibrated phase difference has amplitude one radian. Multiplying the [certified height-normalized gate contrast $D_m(284)$](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-rotor-prime-power-height-contrast) by $-4$, the height-normalized phase sum is about $-0.05526$ for $m=2$ and $0.00351$ for $m=6$. Their limits are $-\log2/(4\pi)$ and zero. The zeros select the calibrated metric schedules here. The resulting signal belongs to this specified transport experiment.

<a id="joint-probe-arc-three-turn-minimum-dwell-invisible-intervals"></a>

**If the probe must dwell on each axis before it can turn, which times still allow reconstruction of metric differences?** `MODEL` In the [common-endpoint experiment with at most three turns](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-three-turn-clock-and-phase-sufficiency), require every constant-direction leg, including the first and last, to last at least $h>0$. The total on each axis is still $H=T/2$, and $h<H/2$. For three turns starting on the first axis the leg durations are $a,c,H-a,H-c$, where $a,c$ vary independently in $[h,H-h]$. Starting on the other axis exchanges the labels.

`ARGUED` Suppose two continuous histories give the same terminal phases on all admissible routes, and let $f$ be their difference. The first-axis time set is $[0,a]\cup[a+c,H+c]$. As the parameters vary continuously across their rectangle, equality of the circle-valued phases makes the following function constant.

$$
F(a,c)=\int_0^a f(t)\,dt+\int_{a+c}^{H+c}f(t)\,dt .
$$

The two vanishing partial derivatives give $f(a)=f(a+c)=f(H+c)$. Independence of $a,c$ makes $f$ equal to one common constant on the entire set of possible turn times

$$
K_h=[h,H-h]\ \cup\ [2h,2H-2h]\ \cup\ [H+h,2H-h] .
$$

Continuity includes the endpoints. The two turns of a sliding half-window and the single midpoint turn already lie in this union. Thus phase determines all differences between metric values on $K_h$. When $h\le T/6$ the three intervals meet or overlap and give the entire interval $[h,T-h]$. When $T/6<h<T/4$ there are two further open gaps, $(H-h,2h)$ and $(2H-2h,H+h)$.

Every admissible route stays on the same axis throughout any one interval outside $K_h$. Place an asymmetric smooth pulse of compact support in such an open gap, reverse its time profile inside that gap and keep the rest of the history fixed. The two histories differ pointwise, yet the integral of $d$ and the separate integrals of both axial proper-time rates over the gap are preserved. Hence all phase readings and terminal clocks agree. Any positive minimum dwell time leaves this ambiguity near departure and arrival.

<a id="joint-probe-arc-three-turn-rational-band-calibration"></a>

**Which even harmonics can three right-angle turns reveal when their timings are rational?** `MODEL` In the [three-turn Clifford-torus experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-three-turn-clock-and-phase-sufficiency), put $H=T/2$ and take the first-axis set $S=[0,a]\cup[a+c,H+c]$ with $0<a,c<H$. Drive the metric by $d(t)=\epsilon\cos(\omega_k t+\phi)$, where $\omega_k=2\pi k/H$ and $k$ is a positive integer. Compare the three-turn route to the one-turn route with first-axis set $[0,H]$ under the same input. Prepare $\phi=0$ and $\phi=\pi/2$, take the Euclidean norm of the two phase differences and divide by $\epsilon s/\sqrt2$ to define the response $G_k$. Use a sufficiently small known amplitude to unwrap the readout. Two input phases cover the case where one real component vanishes.

`ARGUED` The one-turn route gives zero correction at these frequencies. The complex integral on the three-turn route is $\int_S e^{i\omega_k t}dt=(e^{i\omega_k a}-1)(1-e^{i\omega_k c})/(i\omega_k)$. Subtracting the route readings doubles this integral, giving

$$
G_k=\frac{4H}{\pi k}\left|\sin(\pi k a/H)\sin(\pi k c/H)\right| .
$$

Any finite collection of rational timings has a common blind frequency. Taking $k$ to be a common multiple of their denominators makes every response zero. For a specified band $1\le k\le K$, however, a single rational schedule gives an explicit positive lower bound throughout the band. Put $\alpha=(\sqrt5-1)/2$, take the first Fibonacci number $q\ge4K$ and let $p$ be the preceding Fibonacci number. Set $a=c=Hp/q$. For example, $K=64$ uses a duration of $233/377$ of a half-run.

Let $m$ be a nearest integer to $k\alpha$, and let $\alpha'=(-1-\sqrt5)/2$ be its algebraic conjugate. Then $|(k\alpha-m)(k\alpha'-m)|=|m^2+km-k^2|\ge1$ and $|k\alpha'-m|\le\sqrt5 k+1/2<3k$. Hence $\|k\alpha\|\ge1/(3k)$, where $\|\cdot\|$ is distance to the nearest integer. Consecutive Fibonacci numbers satisfy $|\alpha-p/q|<1/q^2$, since for $q=F_n$ one has $|F_n\alpha-F_{n-1}|=\alpha^n<1/F_n$. For $k\le K$ it follows that $\|kp/q\|\ge1/(3k)-k/q^2>1/(4k)$. Using $|\sin(\pi x)|\ge2\|x\|$ gives $G_k\ge H/(\pi k^3)$. The laboratory timings are rational fractions of a half-run. Detectability near the top of the band still depends on the instrument's sensitivity at this gain.
