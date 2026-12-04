# Octant gate addresses, spherical area and Landau boundaries

Start with a signed address and its integer gate word. Compare the order of its steps, the spherical area and the resulting series under reversal and repeated frames.

<a id="mirror-arc-octant-register-rotation-obstruction"></a>

**Can an observer accept the same half of the gates after a one-third turn of the octant?** Let $R$ cyclically permute the three vertices. Since the §30.7 children are constructed by adding vertex rays, $R$ cycles the three corner symbols $0\to1\to2\to0$ and fixes the central symbol $3$ at every depth. At depth three, $333$ is the only one of the $64$ addresses fixed by this rotation. The other addresses fall into $21$ orbits of length three. An invariant binary admission set is a union of entire orbits, so its cardinality modulo three is $0$ or $1$. The integer seed $1$ of §38.18 admits exactly $32$ bilateral gates, and $32\equiv2\pmod3$. Thus every bijection from the $64$ gates to the addresses gives at least one admission decision that changes under $R$. The seed and instrument are fixed while the observed cell is rotated. [Child ordering](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561) · [Parity criterion for the integer gate](ch03-s04-s11-composable-smoothing-windows.md)

`ARGUED` Any set $S$ of $32$ accepted addresses partially occupies at least one three-element orbit. Each such orbit contributes exactly two addresses to the symmetric difference $S\mathbin{\triangle}R S$. The sharp minimum over all bijections is two. Select ten whole orbits and two addresses from a further orbit of length three. For a concrete installation, write each quaternary digit as $2a_t+b_t$, assign $a$ to the inner trigram and $b$ to the outer one. Admission requires an even total number of digits $1,2$. Enumerate $w\in\{0,1,2,3\}^3$ and discard duplicate orbits $(w,Rw,R^2w)$. Five orbits of length three are fully admitted, sixteen admit one address each, and the fixed point $333$ is admitted. The symmetric difference for this installation has size $32$. Averaging uniformly over the three orientations gives admission probability $1$ on $16$ addresses and $1/3$ on the other $48$.

This average depends at greater depth on how the observer stores the orientation. Fix a local address admitted in one of the three views, such as $000$, and request it in each frame, carrying the integer state forward after success. If an orientation is drawn uniformly once and retained for $r$ frames, the probability of passing all frames is $1/3$. If it is drawn independently in each frame, this probability is $3^{-r}$ for $r\ge1$. The same positive one-frame readout thus gives two distinguishable multi-frame protocols.

<a id="mirror-arc-interleaved-octant-gate-domain"></a>

**What does an integer gate read on two mirror cells?** Number the three corner children in §30.7 by $0,1,2$ and the central child by $3$. `MODEL` connects the two chapters by an explicit convention. Write each successive quaternary digit as $c_t=2a_t+b_t$ and assemble the three bits of $a$ into the inner trigram and those of $b$ into the outer one, in descent order. The lines of each trigram run from bottom to top with $1$ for a solid line. The six-prime register of §38.18 assigns $2,3,5,7,11,13$ to these six bits in order. The address $312$ gives inner Li $101$ and outer Dui $110$, with register $770$. The address $321$ swaps the trigrams and gives register $546$. [Four children](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561) · [Trigrams and register](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/taiji-clifford-hopf-hexagram-fractran-sandbox/main.js#L315-L428)

Let the columns of $B_w$ be the integer vertex rays of the cell with address $w$. A parent $(p,q,r)$ gives the ordered central child $(q+r,r+p,p+q)$. Write $P$ for the matrix swapping coordinates two and three, and $\sigma$ for the digit permutation interchanging $1,2$. Each of the four child matrices obeys the mirror identity, hence $B_{\sigma w}=P B_w P^\top$ by cancellation of adjacent factors $P^\top P$. The two cells are reflections on the parent sphere and subtend the same unsigned solid angle. Form the quaternion $u_a=(1+(2a_1-1)i+(2a_2-1)j+(2a_3-1)k)/2$ and similarly $u_b$. The bilateral gate acts by $H_{ab}(q)=u_a q\bar u_b$. At $q=1$ the output for $312$ is $-j$, and the output for $321$ is $+j$. In general swapping the trigrams conjugates the quaternion $H_{ab}(1)$. These two outputs give the same projective unit quaternion. A readout retaining the spin sign can distinguish them. Relating the sign to interference requires a reference arm and a transport prescription.

Suppose the observer requests one gate per frame and accepts its output whenever all four coordinates are integers. Let $m$ count central choices and $d$ be the Hamming distance between the trigrams. Digit $0$ contributes weight $1$, digits $1,2$ contribute $y$ each, and digit $3$ contributes $x$. Thus $(1+2y+x)^3$ counts the addresses by $x^m y^d$. The integer determinant of the geometric cell is $2^m$. In the gate calculation $H_{ab}(1)$ is a Hurwitz unit with real part $1-d/2$. Its coordinates are integral precisely when $d$ is even, since a Hurwitz unit has either integral coordinates or four strictly half-integral coordinates. Keep the even powers of $y$ and set $y=1$. For $m=0,1,2,3$ the admissible address counts are $13,15,3,1$.

Starting at $1$, each admissible output belongs to the eight signed coordinate units. Conjugation by $u_a$ cycles signed imaginary axes, and right multiplication by a coordinate unit permutes the coordinates with signs. From $H_{ab}(q)=(u_a q\bar u_a)H_{ab}(1)$, exactly $32$ choices are again admissible from each signed coordinate unit. Hence $32^r$ ordered gate sequences satisfy the integer test at every step of $r$ frames. Starting at $2$, each output remains twice a Hurwitz unit, so all $64^r$ sequences pass. The two seeds represent the same direction. The scale kept in the quaternion coordinate register affects the set of possible descendants. These counts range over externally requested sequences. For a fixed priority-ordered program the first executable rule determines each step.


Refine the counts by the total number $K$ of central choices and the sum $D$ of Hamming distances in $r$ frames. From seed $1$, every signed coordinate state admits the same even-distance gates. The number of ordered histories in this class is
$$
[x^K y^D]\big((1+x)^3+12(1+x)y^2\big)^r .
$$
The factor in parentheses retains the even powers of $y$ in $(1+x+2y)^3$ separately for each frame. Seed $2$ admits all gates at each frame, giving $[x^K y^D]\,(1+x+2y)^{3r}$. For example, two frames of distance one have total distance two, yet seed $1$ halts at the first frame. Filtering before multiplication excludes these paths.

<a id="mirror-arc-octant-three-view-joint-law"></a>

**How many integer gate readings must be recorded from three views of the same address?** Fix integer seed $1$ and sample a depth-three address uniformly once. Inspect whether its gate is enabled at orientations $0^\circ,120^\circ,240^\circ$ about the octant diagonal, testing each orientation from the same initial seed. Write $b_j=1$ for an enabled gate in view $j$. Split each quadtree digit into one inner and one outer trigram bit. Under the default coding the ordered readings $111,100,010,001$ occur on exactly $16$ addresses each. Each view supplies one bit, any pair supplies two, and the first two determine the third. Sequential gates that modify the seed require their own calculation. [Threefold rotation and gate admissibility](#mirror-arc-octant-register-rotation-obstruction)

Allow a separate bijection between the four digits and the four bit pairs at each layer. Let $M_i$ be the two digits whose inner and outer bits differ in layer $i$. For one uniform digit $d$, let $R$ cycle the corners and fix the center $3$. The indicators $[d\in M_i],[Rd\in M_i]$ take all four pairs once. When $M_i$ contains the center its intersection with a rotation consists of the center. When it contains two corners the intersection consists of one corner. Both sets have size two, so an intersection of size one gives one hit in each of the four cells. The third indicator satisfies
$$
[d\in M_i]\mathbin{\oplus}[Rd\in M_i]\mathbin{\oplus}[R^2d\in M_i]=[3\in M_i].
$$
A corner visits all three corners and the center is counted three times. Both cases give the parity on the right. Seed $1$ passes precisely when the total number of mismatched inner and outer bits is even. Hence for $q=\bigoplus_{i=1}^{3}[3\in M_i]$, the enable bits satisfy $b_0\oplus b_1\oplus b_2=1\oplus q$. The first two aggregate parity bits are uniform on $\{0,1\}^2$, since the three address digits are independently uniform. Each of the four allowed triples thus has probability one quarter. Changing the layer dictionaries can complement the ternary parity, while each pair of views retains all four outcomes with probability one quarter apiece.

<a id="mirror-arc-octant-cyclic-gate-acceptance"></a>

**For a direction uniform in root-octant area, what is the acceptance probability in one fixed observer orientation?** Use the bilateral rotor gate of Quantum Geometry §38.18 and the Appendix G cross-chapter assignment of each quaternary address digit $d=2a+b$ to inner and outer trigram bits. Fix this wiring and start every test at integer seed $1$. The appendix counts the responses under a cyclic permutation $g$ of the three axes. Of the 64 words, 16 pass in all three orientations $w,gw,g^2w$ and 48 pass in just one. The latter split into three sets of 16 according to their accepting orientation. The solid angles of the corresponding spherical cells determine the area experiment. [Appendix G admission classes and interleaved wiring](https://github.com/the-omega-institute/trureturing-books/blob/7cd4d22f6d7976268c143ad013f346497bcb641c/books/omega-unification/en/appendix-g-octant-gate-area.md?plain=1#L5-L17)

Let $A$ be the combined area fraction of the 16 cells passing in every orientation. They are $333$, the nine words with a repeated corner and a center, and the six permutations of $012$. The cyclic rotations of the root axes are spherical isometries, so each of the three sets passing in only one orientation has area fraction $(1-A)/3$. Acceptance in one fixed orientation is therefore exactly $(1+2A)/3$. To evaluate $A$, follow each of these 16 words through the three corner children and the central child, taking the central columns in order $(b+d,d+a,a+b)$. Summing the oriented solid angles of the positive cells divided by $\pi/2$ gives $A\approx0.25745432694$ and single-orientation acceptance about $0.50496955129$. [Ordered edge-sum subdivision](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561)

An active experiment can choose the test word while the unknown orientation is held fixed. First test $000$. If it fails, test $111$. The words pass in distinct single orientations, and two rejections identify the third orientation. A binary gate can distinguish at most two cases in a single reading, so two is the minimum worst-case number of tests. The area probability concerns a random root direction, while this query count concerns chosen words.

<a id="mirror-arc-octant-address-integer-landau"></a>

**How fast do integer-admissible paths grow with depth?** Use the [encoding of a quaternary digit by two trigram bits](#mirror-arc-interleaved-octant-gate-domain). A gate can be requested independently in each frame, and every step has to pass the integer test. Give each central child a marker $t>0$. A frame containing $m$ such choices has weight $t^m$, recording the exponent in its geometric determinant $2^m$. The [parity criterion for the integer register](ch03-s04-s11-composable-smoothing-windows.md) gives two cases. All $64$ gates are admissible from a register of even coordinate sum. From an odd-sum register, precisely the gates of even Hamming distance are admissible. Each successful step preserves squared norm and hence the parity of the coordinate sum. The total one-frame weights are therefore

$$
W_{\rm even}(t)=(3+t)^3,\qquad W_{\rm odd}(t)=13+15t+3t^2+t^3.
$$

`ARGUED` Take $64^r$ as the address scale at depth $r$. Multiplying the successive frame weights along each path and summing gives $W(t)^r$, with $W$ selected by the initial register. Each coefficient is positive. In $\Re s>\log W(t)/\log64$ the sum is explicit,

$$
D_t(s)=\sum_{r\ge0} W(t)^r 64^{-rs}
     =\frac{1}{1-W(t)64^{-s}}.
$$

As the real argument approaches the convergence boundary from above, all terms add with the same sign. The derivative of the denominator at the real boundary $s=\log W(t)/\log64$ is $\log64$, giving a simple pole of the continuation with residue $1/\log64$. At $t=1$ the seeds $1$ and $2$ represent the same direction and give convergence abscissae $5/6$ and $1$, respectively. This is an explicitly summable address model of Landau's one-sided nonnegativity principle. Its coefficients count ordered admissible gate sequences with weights determined by the number of central choices. To assign these weights to spherical areas, Berry amplitudes or the spectral measure on Riemann zeros would require a formula relating the measurements.

<a id="mirror-arc-octant-area-weighted-landau-boundary"></a>

**After the local level resets, how long does the parent-space Berry area remain visible?** Use the four children of §30.7 and group three subdivisions into one frame. Extend the lab rule to any finite number of frames. Select and record a child with probability equal to its round solid angle divided by its parent's, measuring both on the original sphere. Multiplying down the address gives weight $A_h/A_0$ to a cell $h$ at frame depth $r$, where $A_0=\pi/2$. Within the selected cell compare identity transport with the positively oriented shortest-gate loop around its boundary, acting on the same input ray. The latter carries phase $-A_h/2$. Give the loop arm a relative offset $\theta_*=\cos\theta_*$ and one extra spectral tick. Under the book's [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis), average the unit phases $z_\rho=1-1/\rho$ with positive weights $(1-\Re z_\rho)/\lambda_1$, where $\lambda_j=\sum_\rho(1-\Re z_\rho^j)$. Pairing conjugates gives $K=\lambda_2/(2\lambda_1)-1\simeq0.999196807$. Count zeros with analytic multiplicity. Set $t_\rho=1-\Re z_\rho=1/(2|\rho|^2)$. Zero counting gives $\sum_\rho t_\rho=\lambda_1<\infty$, and for fixed $j$ one has $1-\Re z_\rho^j\le j^2t_\rho$. Since $\lambda_1=1+(\gamma_E-\log(4\pi))/2<1$, every $t_\rho\le\lambda_1$. Each $\Re z_\rho\ge1-\lambda_1$, giving the strict spectral bound $K\ge1-\lambda_1>0$ by positive averaging. [Li coefficients and zeta zeros](https://arxiv.org/abs/math/0404394) The instrument takes a classical average of two-arm interference intensities within individual cells. Coherently recombining different addresses would require their relative phases. [Integer subdivision rule](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561)

$$
F_r=\sum_{|h|=3r}\frac{A_h}{A_0}\,\frac{1+K\cos(\theta_*-A_h/2)}2,\qquad
P_\infty=\frac{1+K\cos\theta_*}2 .
$$

The native recursion takes primitive representatives of edge sums. The three columns remain distinct and nonzero modulo two, so every edge sum has an odd coordinate. Any common divisor of the edge sum divides the parent determinant, whose absolute value is a power of two. The edge sum is therefore primitive and the next column heights are the sums of the unreduced heights. [Induction in §30.7](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#L330-L338)

Normalize each integer vertex ray onto the plane $x+y+z=1$. Write $a,b,c>0$ for the coordinate sums of the original columns. Relative to the root, the planar area of the triangle is $|\det B|/(abc)$. The corner retaining the first column takes fraction $bc/((a+b)(a+c))$ of its parent's area, with cyclic formulas at the other corners. The central triangle takes $2abc/((a+b)(b+c)(c+a))\le1/4$. At depth $n$ the ratio of largest to smallest column height is at most $n+1$. It starts at one. A corner retaining height $a$ has new heights $a,a+b,a+c$, increasing the ratio by at most one. The central child uses the three pair sums, whose ratio is at most the previous ratio. Each next corner thus takes at most $((n+1)/(n+2))^2$ of its parent, and the same bound holds at the center. Multiplication bounds every depth-$n$ planar area by $(n+1)^{-2}$ times the root area. Repeatedly retaining one original corner attains equality.

Radial projection from the plane to the unit sphere has area Jacobian $1/(\sqrt3\|x\|^3)$, between $1/\sqrt3$ and $3$. The planar root area is $\sqrt3/2$. All cells satisfy $A_h\le3\sqrt3/(2(n+1)^2)$, and the repeated corner satisfies $A_h\ge1/(2(n+1)^2)$. A cell's excess over $P_\infty$ is $K\sin(\theta_*-A_h/4)\sin(A_h/4)>0$. Keeping the repeated corner and using $\sin(A_h/4)\ge A_h/(2\pi)$ gives the lower bound below. Using $\sin(A_h/4)\le A_h/4$ and summing the unit total weight gives the upper bound. With $e_r=F_r-P_\infty$ and $n=3r$,

$$
\frac{K\sin(\theta_*-\pi/8)}{4\pi^2(n+1)^4}\le e_r\le
\frac{3\sqrt3K}{8(n+1)^2}.
$$

Choose the address-count scale $64^r$ and set $H(s)=\sum_{r\ge0}F_r64^{-rs}$. Subtract $P_\infty/(1-64^{-s})$ on $\Re s>0$. The remaining series $E(s)=\sum e_r64^{-rs}$ converges absolutely and uniformly on the closed right half-plane, giving a continuous boundary value. Along the real axis $\sigma H(\sigma)\to P_\infty/\log64$ as $\sigma\downarrow0$. The one-sided lower bound gives $-E'''(\sigma)=(\log64)^3\sum r^3e_r64^{-r\sigma}\to+\infty$. A meromorphic continuation of $E$ to a neighborhood of zero would have a removable singularity there by boundedness along the positive real axis, contradicting divergence of the third derivative. This area-weighted detector thus retains a real boundary singularity after the explicit radial leading term has been removed. The [collision-moment bound](#mirror-arc-octant-collision-moment-berry-regularity) gives $e_r=\Theta(r^{-4})$. The first two derivatives of $E$ extend continuously to the closed right half-plane, and $-E^{(3)}(\sigma)=\Theta(\log(1/\sigma))$ as $\sigma\downarrow0$. Floating-point enumeration over $1,64,4096,262144$ cells gives $F_0=0.999063,\ F_1=0.874207,\ F_2=0.869490,\ F_3=0.869281$. The limiting value is $P_\infty\simeq0.869246$.

<a id="mirror-arc-parent-berry-swapped-central-corner-blocks"></a>

**Which observations retain the order of a corner block and a central block?** `MODEL` Use three subdivisions per frame. Send the high and low bits of each quaternary digit to the inner and outer trigrams, respectively. Take the corner frame $000$ and the central frame $333$. Their bilateral actions are $\bar u q u$ and $u q\bar u$ with $u=(1+i+j+k)/2$. These opposite conjugations cyclically permute the three imaginary coordinate axes, so both are executable on every integer quaternion. Compare $r$ corner frames followed by $r$ central frames with the reverse order. Both endpoint operators are the identity on every input. Seed $1$ also gives the same reading $1$ in every frame. [Vertex-ray recursion](https://github.com/the-omega-institute/trureturing-books/blob/75dadc00d8419d744a9886fa3eb49778157bf5f2/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L549-L565) · [Trigrams and bilateral gates](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/taiji-clifford-hopf-hexagram-fractran-sandbox/main.js#L315-L396)

Travel round the three terminal vertices by short great-circle edges on the parent sphere. The magnitude $\phi$ of the spin-half Berry phase is half the solid angle. Put $n=3r$ and let $J$ be the three-by-three matrix of ones. The two vertex transformations are
$$
A_n=I+n e_1(e_2+e_3)^\top,\qquad C_n=(2^n/3)J+(-1)^n(I-J/3).
$$
The cumulative matrices in the two orders are $A_nC_n$ and $C_nA_n$, both of determinant $2^n$. Put $N_i=\|v_i\|$ for their ordered columns $v_i$. The half-solid-angle formula gives $\tan\phi=2^n/(N_1N_2N_3+\sum_{\rm cyc}(v_i\cdot v_j)N_k)$. At $r=1$ the corner-first columns $(20,3,3),(18,2,3),(18,3,2)$ give $\phi=0.00029061649\ldots$ radians. The center-first columns $(2,3,3),(9,11,12),(9,12,11)$ give $0.00123501242\ldots$ radians. Carrying the ordered matrix or its Gram matrix through the local resets recovers the phase in the parent metric.

`ARGUED` Each column of $A_n C_n$ is $(2^n/3)(1+2n,1,1)^\top+O(n)$. In $C_n A_n$ the first column is $(2^n/3)(1,1,1)^\top+O(1)$ and the other two are $(n+1)(2^n/3)(1,1,1)^\top+O(n)$. Within either triple all pairwise unit dot products tend to one, making the half-solid-angle denominator asymptotic to $4N_1N_2N_3$. Since $\arctan x\sim x$, the two orders give
$$
\phi_{AC,r}\sim\frac{2^{-6r}}{32r^3},\qquad
\phi_{CA,r}\sim\frac{\sqrt3\,2^{-6r}}{12r^2}.
$$

Choose the depth scale $2^r$ and define $F(s)=\sum_{r\ge1}\phi_r2^{-rs}$ for each order. Both positive series have convergence abscissa $-6$ and converge at the real boundary itself. Each differentiation multiplies the coefficient by $-r\log2$. With the corner first, $F'$ has a finite limit at the boundary approached from the right and $F''$ tends to positive infinity. With the center first, $F'$ already tends to negative infinity. Both first divergences are logarithmic. The corresponding terms at the boundary are asymptotic up to a constant factor to $1/r$, and $\sum_{r\ge1}2^{-r\epsilon}/r=-\log(1-2^{-\epsilon})$ for $\epsilon>0$. In this example of one-sided positivity the first divergent derivative records the order. The phase measures transport around the final cell, and the depth scale for the derivative counts the pairs of frames.

<a id="mirror-arc-gate-round-address-Landau"></a>

**How much of the original sphere do the executable gate histories occupy?** Start from integer seed $1$. Use the [interleaved digit assignment](#mirror-arc-interleaved-octant-gate-domain), requesting a gate externally each frame and carrying its integral quaternion output forward upon acceptance. At $r$ frames there are $32^r$ accepted histories. After sampling a recorded cell, measure the bright port $P(A)=(1+K\cos(\theta_*-A/2))/2$, where $A$ is the cell solid angle on the original unit sphere. The positively oriented shortest-edge loop carries one extra zero tick and the relative offset $\theta_*=\cos\theta_*$ against identity transport. In the [calibrated two-arm readout](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-attention-li-positive-readout), the kernel $0<K<1$ uses the registered [classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) and Li weights. Since $0<A\le\pi/2$ and $0<\theta_*<1$, the port satisfies $1/2\le P(A)\le1$. Distinct addresses are recorded separately.

For the same accepted set $\mathcal H_r$ define $U_r=64^{-r}\sum_{h\in\mathcal H_r}P(A_h)$, the joint probability of acceptance and a bright reading under uniform address sampling. Choosing a direction uniformly on the root octant gives the corresponding $V_r=\sum_{h\in\mathcal H_r}(2A_h/\pi)P(A_h)$. Ambiguity on shared edges has zero area. The first experiment gives $2^{-r-1}\le U_r\le2^{-r}$. In the second experiment the single history consisting of $r$ copies of $000$ contributes positive mass. Its two rotors agree, so this gate returns the unit seed after each frame. With $n=3r$, its original rays are $e_1,ne_1+e_2,ne_1+e_3$ with determinant one. The solid-angle formula for a shortest-edge triangle gives
$$
A_n=2\arctan\!\left((\sqrt{n^2+1}+n)^{-2}\right)\sim\frac{1}{2n^2}.
$$
Hence $1\ge V_r\ge A_{3r}/\pi$. At three frames there are $32768$ admissible histories. Enumeration gives $U_3\simeq0.1086558443,\ V_3\simeq0.1079523434$. The two experiments give close numerical results over the first three frames. [Spherical recursion in §30.7](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

Use the same Dirichlet scale $64^r$ for both instruments. Comparison with two geometric series puts the real abscissa of convergence of $\sum_r U_r64^{-rs}$ at $-1/6$. For $\sum_r V_r64^{-rs}$ the upper bound $V_r\le1$ gives absolute convergence on $\Re s>0$. The single corner supplies a polynomial lower bound, so the terms fail to approach zero at every real $s<0$. The real abscissa is exactly zero. For $\sigma>0$ the negative derivative is $(\log64)\sum_r rV_r64^{-r\sigma}$. It tends to positive infinity as $\sigma\downarrow0$ because the repeated corner alone supplies a harmonic lower bound. The [stopping-frame estimate](#mirror-arc-octant-sphere-gate-lifetime) gives $V_r\le S_r=O((r+1)^{-1417/1350})$, so $\sum_r V_r$ converges at $s=0$. The two experiments share the same divisibility rules, input state and phase calibration. They assign different probability masses to a recorded address.

<a id="mirror-arc-octant-reversed-loop-average"></a>

**What can the detector recover by tracing the same cell boundary in both directions?** In the [parent-sphere area sampling experiment](#mirror-arc-octant-area-weighted-landau-boundary), keep the spectral lag $k=1$ and relative bias $\theta_*$ fixed. Reverse only the loop orientation between two independent intensity measurements. Denote their bright ports by $P_-$ and $P_+$, with Berry phases $-A/2$ and $+A/2$, respectively. The mean and difference give
$$
(P_-+P_+)/2=(1+K\cos\theta_*\cos(A/2))/2,\qquad
P_--P_+=K\sin\theta_*\,\sin(A/2).
$$
At the root octant $A=\pi/2$ the two readings are approximately $0.999063$ and $0.523130$. Recording each measurement preserves the sign available from their difference. Keeping only the arithmetic mean leaves a deficit below the zero-area limit $P_\infty$ equal to $K\cos\theta_*\sin^2(A/4)$. Its first nonzero area term is quadratic.

Write $d_r$ for this deficit averaged by parent-sphere area and $n=3r$. Every cell satisfies $A\le3\sqrt3/(2(n+1)^2)$ and the repeatedly retained corner satisfies $A\ge1/(2(n+1)^2)$. Keep the latter with its weight $2A/\pi$ in the lower bound. Using $A/(2\pi)\le\sin(A/4)\le A/4$ gives
$$
\frac{K\cos\theta_*}{16\pi^3(n+1)^6}\le d_r\le\frac{27K\cos\theta_*}{64(n+1)^4}.
$$
The chosen calibration has $K\cos\theta_*>0$. Consequently $\sum d_r64^{-rs}$ and its first two derivatives are continuous on the closed right half-plane. Its fifth derivative tends to minus infinity on approach to zero along the positive real axis, since $\sum r^5d_r$ diverges. The [collision-moment bound](#mirror-arc-octant-collision-moment-berry-regularity) gives $d_r=\Theta(r^{-6})$. The third and fourth derivatives also extend continuously to the closed right half-plane. Along the positive real axis the magnitude of the fifth derivative grows as $\Theta(\log(1/\sigma))$. Enumerating all $262144$ cells at three frames gives a forward excess of about $3.56\times10^{-5}$ over $P_\infty$ and an orientation-averaged deficit of about $3.56\times10^{-8}$. Both measurements use the same paths and sampling law. They differ in how the directional intensities are recorded.

<a id="mirror-arc-octant-collision-moment-berry-regularity"></a>

**How long do independent directions remain in the same octant cell, and which boundary derivatives does this give the Berry readout?** `MODEL / ARGUED` Use the four-child integer subdivision of §30.7 in the [parent-sphere sampling experiment](#mirror-arc-octant-area-weighted-landau-boundary). Let $m_w$ be a depth-$n$ cell's area fraction on the original sphere. For each fixed real $s>1$,
$$
\sum_{|w|=n}m_w^s\asymp_s(n+1)^{-2s}.
$$
For integral $s$ the sum is the probability that $s$ independent uniform directions share a cell after all $n$ refinements. Draw each direction only at the root.

Start with uniform planar area on the root triangle $x+y+z=1$ and write $f_j$ for the area fraction of child $j$ within its parent. At each step enter child $j$ with probability $f_j^s$ and stop with the remaining probability. Survival for $n$ steps is exactly the sum of the $s$th powers of the depth-$n$ planar fractions. Divide the path into segments. From the root or the end of the preceding segment, a center step completes the segment. After a corner step, keep taking that same corner as long as it occurs. Include the first successfully taken different step in the segment and start again. When the process stops count only completed steps.

At each segment entrance the ratio of the largest to the smallest column sum (height) is at most three. The root heights are equal. Starting at $a,b,c$ and retaining the first corner $\ell\ge1$ times gives $a,B=b+\ell a,C=c+\ell a$. Here $B,C\ge a$ and the triangle inequalities for the heights give $|B-C|\le a$. Switching to the second corner gives $(a+B,B,B+C)$ with minimum $B$ and maximum at most $3B$. The third corner works in the same way. At a center step the largest of the three pair sums is at most twice the smallest. All four height updates preserve the triangle inequalities.

At a balanced entrance every corner fraction is at most $(3/4)^2$. The first is $bc/((a+b)(a+c))$. The center fraction is $2abc/((a+b)(b+c)(c+a))\le1/4$. The total probability of completing the first step of a segment is therefore at most $q=(9/16)^{s-1}<1$. The probability of reaching segment $i$ is at most $q^{i-1}$. The conditional probability of $t$ consecutive steps at a specified corner is $[bc/((b+ta)(c+ta))]^s\le[3/(t+3)]^{2s}$. If the segment length $L_i$ reaches an integer $u\ge2$, its first $u-1$ steps select the same corner. Summing over the three choices gives $\Pr(L_i\ge u\mid\text{segment reached})\le C_s(1+u)^{-2s}$ uniformly at every entrance, with a larger constant covering all real $u\ge0$.

Take $\alpha_i=6/(\pi^2 i^2)$, so $\sum_i\alpha_i=1$. If the total length reaches $n$, some reached segment has length at least $\alpha_i n$. Summing over segments gives the upper bound $C'_s n^{-2s}\sum_i q^{i-1}i^{4s}$ with a convergent series. The cell retaining one root corner for $n$ steps has planar area fraction $(n+1)^{-2}$, giving the lower bound by itself. Radial projection of the original triangle has area density bounded above and below by positive constants, so both estimates apply to spherical fractions.

For the [orientation-averaged readout](#mirror-arc-octant-reversed-loop-average), write $A_w=(\pi/2)m_w$ and $n=3r$ for $r$ frames. At the stated positive calibration the one-cell forward excess is comparable to $A_w$ and the orientation-averaged deficit to $A_w^2$. Weighting by $m_w$ gives a forward excess of order $\Theta(r^{-4})$ and averaged deficit $d_r=\Theta(r^{-6})$. Consequently the derivatives through order four of $\sum_r d_r64^{-rz}$ converge absolutely and uniformly on the closed right half-plane, settling the third and fourth boundary derivatives in the earlier estimate. Along the real axis $z=\sigma\downarrow0$ the fifth derivative is negative with magnitude comparable to $\log(1/\sigma)$ by comparison with $\sum_{r\ge1}e^{-r\sigma\log64}/r$. The forward-excess series likewise has two continuous boundary derivatives and its third derivative has logarithmically diverging magnitude on the real axis.

## Area moments and the entropy of octant addresses

<a id="mirror-arc-octant-address-entropy-orders"></a>

**Do encoding one direction’s address and detecting a match between directions impose the same memory requirement?** `MODEL / ARGUED` Draw one uniform direction on the original octant and read $n$ quaternary digits down the [same subdivision tree](#mirror-arc-octant-collision-moment-berry-regularity). For the address fractions $m_w$, use natural logarithms and set $H_1(n)=\sum_w m_w\log(1/m_w)$ and $H_s(n)=\log(\sum_w m_w^s)/(1-s)$ for $s>0,\ s\ne1$. At each fixed $s>1$ the area moment gives
$$
H_s(n)=\frac{2s}{s-1}\log(n+1)+O_s(1).
$$
For every $0<s\le1$, $H_s(n)=\Theta(n)$. The constant in the first formula may depend on $s$.

To bound the Shannon entropy from below, use the same segmentation into runs at one corner and follow a single direction according to the spherical child fractions. At every balanced segment entrance each corner occupies at least $1/(48\sqrt3)$ of its parent's spherical area. Thus the next digit has conditional entropy at least $h=-\log(1-1/(48\sqrt3))>0$. If a segment has length at least $t\ge2$, its first $t-1$ steps retain one corner. The bounded spherical-to-planar density ratio and the preceding repeated-corner estimate give $\Pr(L\ge t\mid\text{entrance history})\le C/(1+t)^2$. The conditional expected length is therefore at most some finite $M$ at all entrances.

Let $J_n$ count entrances encountered while strictly fewer than $n$ digits have been read, including the root. The complete segments starting there cover the first $n$ digits, and the history at each entrance determines whether it is counted. Conditioning at successive entrances gives $n\le M\,\mathbb E J_n$. The entropy chain rule contributes at least $h$ at each such entrance in expectation, giving $H_1(n)\ge hn/M$. There are $4^n$ addresses, so $H_s(n)\le n\log4$. For $0<s<1$, apply Jensen's inequality to $\exp((1-s)\log(1/m_w))$ at a randomly sampled address to obtain $H_s(n)\ge H_1(n)$. This proves the claimed bounds.

The Shannon entropy controls expected lossless code length. For instance, the optimal expected length of a binary prefix code is at least $H_1/\log2$ bits and below $H_1/\log2+1$. For two independent directions, the negative logarithm of the probability that their addresses agree is $H_2(n)=4\log(n+1)+O(1)$. These observables answer different statistical questions on the same address tree with the same root spherical measure.

<a id="mirror-arc-octant-collision-leading-berry-constant"></a>

**Which corners supply the leading area-collision coefficients and the Berry boundary derivative?** `MODEL / ARGUED` Use the [segmented area experiment](#mirror-arc-octant-collision-moment-berry-regularity), now entering each child with probability $f_j^s$ for its conditional spherical area fraction $f_j$ on the original sphere. Fix real $s>1$. Let $\mathcal E$ contain the finite prefixes at which a segment starts under this rule, including the empty prefix. Write $B_p$ for the actual integer column matrix at $p$ and $a_{pj}$ for its $j$th column. Then
$$
n^{2s}\sum_{|w|=n}m_w^s\longrightarrow C_s
=\sum_{p\in\mathcal E}\sum_{j=1}^3
 \left(\frac{|\det B_p|}{\pi\lVert a_{pj}\rVert^3}\right)^s .
$$
The sum is over entrance histories and corner labels. Distinct histories at a shared geometric vertex contribute their own weights.

At a balanced entrance each corner occupies at least $1/16$ of the parent planar area. The global maximum-to-minimum ratio of the spherical-to-planar density is at most $3\sqrt3$. Therefore the largest spherical child fraction is at most $1-1/(48\sqrt3)$. Taking its $(s-1)$st power as $q<1$ gives the same forms of entrance and segment-tail bounds as before. After $t$ repetitions of corner $j$ at $p$ the columns, in cyclic order, are $a,b+ta,c+ta$. In the tangent formula for half the solid angle the numerator is $|\det B_p|$ and the denominator is asymptotic to $4t^2\lVert a\rVert^3$. Dividing the solid angle by the root angle $\pi/2$, the root area fraction times $t^2$ tends to $b_{pj}=|\det B_p|/(\pi\lVert a\rVert^3)$.

The probability of reaching a specified prefix $p$ and repeating a given corner for $t$ steps is the $s$th power of that descendant's root fraction. For $t\ge2$, a segment of length at least $t$ is sandwiched between the events of repeating one corner for $t$ and for $t-1$ steps. The uniform conditional tail bound permits dominated convergence over entrances of each fixed segment number and then over segment numbers. The normalized tail coefficient for segment $i$ is bounded by a constant times $q^{i-1}$, so the displayed positive series converges.

For the total length first keep $M$ segments, assigning length zero to unreached ones. The probability that two specified segments both exceed $\eta n$ is $O_{\eta,s}(n^{-4s})$. Condition on the history at the later entrance and use the uniform tail bound twice. A segment reaching $n$ supplies the lower bound obtained by adding the individual coefficients. Conversely, if the first $M$ segments total at least $(1-\epsilon)n$ and none reaches $(1-2\epsilon)n$, at least two reach $\epsilon n/M$, for $0<\epsilon<1/3$. The probability of the remaining segment lengths totaling more than $\epsilon n$, multiplied by $n^{2s}$, is at most $C_s'\epsilon^{-2s}\sum_{i>M}q^{i-1}i^{4s}$. Let $n$ and then $M$ grow, followed by $\epsilon\downarrow0$. This gives the stated coefficient for the total length. Summing only entrances through depth eight gives partial sums approximately $0.62972992$ and $0.14397582$ for $s=2,3$.

Let $A_0=\pi/2$ be the root angle, $K$ the earlier spectral clock contrast and $\theta_*$ the calibrated phase offset. The largest cell area tends to zero, so the local sine and cosine expansions are uniform and give $r^4(F_r-P_\infty)\to K\sin\theta_*\, A_0 C_2/(4\cdot3^4)$ and $r^6d_r\to K\cos\theta_*\,A_0^2 C_3/(16\cdot3^6)$. Multiplying the latter constant by $-(\log64)^5$ gives the limit of the fifth derivative divided by $\log(1/\sigma)$ on the positive real axis.

<a id="mirror-arc-octant-collision-coefficient-index-one"></a>

**How does the corner coefficient grow as the area-moment index approaches one from above?** `MODEL / ARGUED` For the [entrance coefficient $C_s$](#mirror-arc-octant-collision-leading-berry-constant), one has $C_s\asymp1/(s-1)$ as $s\downarrow1$. The depth limit is taken first at each fixed $s>1$, and the comparison concerns its coefficient.

Write $m_p$ for the root-sphere fraction at entrance prefix $p$. At a balanced entrance the three column heights are within a factor of three of each other, so their Euclidean norms are also within a fixed factor. The denominator of the solid-angle formula lies between the product of the norms and four times that product. The half-angle tangent is in $[0,1]$, where the arctangent is comparable to its argument. Thus each corner coefficient $b_{pj}=|\det B_p|/(\pi\|a_{pj}\|^3)$ is comparable to $m_p$ uniformly in the entrance. For $1<s\le2$ it follows that $C_s$ is comparable to $\sum_{p\in\mathcal E}m_p^s$ with uniform constants.

At a given entrance let $\pi_v$ be the conditional spherical probability of the complete segment word $v$ that reaches the next entrance. A segment ends almost surely and $\max_v\pi_v\le p_*=1-1/(48\sqrt3)$. The segment words form a quaternary prefix code. The inverse-square repeated-corner tail bounds their conditional mean length by a fixed $M$. The prefix-code entropy bound gives $H(\pi)\le M\log4$. Put $\eta=s-1$. Taking the $\pi_v$-weighted average of $\exp(-\eta\log(1/\pi_v))$ gives, by Jensen's inequality and the maximum probability bound,
$$
e^{-\eta M\log4}\le\sum_v\pi_v^{1+\eta}\le p_*^\eta.
$$
The next entrance has root mass $m_p\pi_v$. Starting at the root, apply the bounds at every segment and sum over segment numbers. This gives
$$
\frac1{1-e^{-\eta M\log4}}\le\sum_{p\in\mathcal E}m_p^{1+\eta}
\le\frac1{1-p_*^\eta}.
$$
Both bounds grow like $1/\eta$ as $\eta\downarrow0$. The dependence on the index therefore enters already through the coefficient in the fixed-index depth asymptotic.

<a id="mirror-arc-octant-collision-posterior-directions"></a>

**Where on the root sphere can the observer locate directions known only to share a cell at every level?** `MODEL / ARGUED` Draw an integer $s\ge2$ independent uniform root directions and condition on their first $n$ address digits matching. Write $b_{pj}=|\det B_p|/(\pi\|a_{pj}\|^3)$ for a corner weight in the [area-moment asymptotic](#mirror-arc-octant-collision-leading-berry-constant), and set $v_{pj}=a_{pj}/\|a_{pj}\|$. The conditional joint law of the directions converges weakly to
$$
\frac1{C_s}\sum_{p\in\mathcal E,\ j=1,2,3} b_{pj}^s\,
\delta_{(v_{pj},\ldots,v_{pj})}.
$$
Add the masses when different entrances give the same ray.

Fix an entrance $p$ and corner $j$. Consider the depth-$n$ word that follows $p$ by repetitions of this corner to the last digit. Its unconditioned collision probability is the $s$th power of the cell's root area fraction. Multiplication by $n^{2s}$ gives limit $b_{pj}^s$. The other two columns are $b+t a_{pj},c+t a_{pj}$ with $t=n-|p|$, so the entire spherical cell shrinks to $v_{pj}$. For any finite set of distinct entrance and corner pairs, the resulting words are different for large $n$, since a pure corner run has no further segment entrance. Average a bounded continuous reading over these cells and then enlarge the finite set. The total area-moment limit $C_s=\sum b_{pj}^s$ makes the remaining conditional mass arbitrarily small. This proves the stated law and identifies the atomic limit of the conditioned continuous readings.

Compare the root corner $e_1$ with the root-edge midpoint $m=(1,1,0)/\sqrt2$. Only the history retaining corner $0$ from the empty prefix gives $e_1$. The midpoint belongs to the three first-level cells $0,1,3$. In the first two, retaining that point starts the next segment at $01,10$, respectively, with determinant one in each case. The center child $3$ itself starts a segment, with determinant two. Each of these histories has just one subsequent child retaining the vertex. Thus the limiting mass ratio of $m$ to $e_1$ is $(2+2^s)/2^{3s/2}$. Use disjoint continuous angular windows peaked at one at these two points, take the depth limit, then shrink the windows to their centers. For two directions the ratio is $3:4$ and the midpoint accounts for $3/7$ of the clicks from the two windows. With three directions the mass ratio is $5/(8\sqrt2)$.

## Primitive rim directions and divisibility

<a id="mirror-arc-octant-rim-zeta-collision"></a>

**Can the collision weights on the three outer edges of the octant reveal the classical Riemann zeros?** `MODEL / ARGUED` In the [conditional limit of matching directions](#mirror-arc-octant-collision-posterior-directions), write $B(s)$ for the unnormalized contribution of boundary vertices to the area-moment coefficient $C_s$ at real $s>1$. For integer $s\ge2$, the limiting mass on the rim is $B(s)/C_s$. Put $u=3s/2$ and $\beta(u)=L(u,\chi_{-4})$. Then
$$
B(s)=\frac{3}{\pi^s}\left[1+(2+2^s)\left(\frac{\zeta(u)\beta(u)}{\zeta(2u)}-1\right)\right].
$$

Consider adjacent primitive integer rays along one root edge. A parent containing a full subinterval on that edge descends by corner steps and has determinant one. A subdivision inserts the sum of the two primitive endpoints. Starting with the coordinate rays, the interior vertices are exactly $(p,q,0)$ for $p,q\ge1$ coprime. Indeed, in the unimodular basis of two adjacent endpoints the positive integer coordinates of the target select a subinterval. Subtracting the smaller coordinate decreases their sum until both are one, when the insertion gives the target. A new vertex is born on a unique edge interval and belongs to three children of determinants $1,1,2$. Each has a unique corner child retaining the vertex thereafter. On each infinite retaining history its terminal corner run starts at the birth cell or on the first subsequent step retaining this vertex, which preserves the determinant. Hence the vertex contributes $(2+2^s)\pi^{-s}(p^2+q^2)^{-u}$. Each of the three root corners contributes $\pi^{-s}$.

Summing $(p^2+q^2)^{-u}$ over the full nonzero square lattice gives $4\zeta(u)\beta(u)$ by unique factorization of Gaussian integers. The four units give the factor four. The prime $2$ ramifies, primes congruent to one modulo four split, and primes congruent to three remain inert. Dividing every nonzero vector by its coordinate gcd removes a factor $\zeta(2u)$ from the lattice sum. The coordinate axes account for four primitive unit vectors. The four open quadrants contribute equally, giving $\zeta(u)\beta(u)/\zeta(2u)-1$ for positive coprime pairs. Adding the three edges proves the formula. Numerically, $B(2)\approx0.5681798624$ and $B(3)\approx0.1409877896$.

The right side meromorphically continues the unnormalized boundary coefficient. Its real simple pole at $s=2/3$ has residue $3(2+2^{2/3})/\pi^{5/3}$, using $\beta(1)=\pi/4$ and $\zeta(2)=\pi^2/6$. For a nontrivial zeta zero $\rho$, the book's frozen classical RH gives $\operatorname{Re}\rho=1/2$. At $s=\rho/3$ the denominator vanishes. Both numerator factors have argument of real part $1/4$ and are nonzero by classical RH and the registered zero location for the character modulo four. The zeros of $2+2^s$ have real part one. Thus each $\rho/3$ is a pole of the same multiplicity as $\rho$. Removing common divisors from the boundary addresses produces the factor $\zeta(3s)$ in the denominator that transmits the zero locations. [Classical RH and Dirichlet GRH used in this book](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

<a id="mirror-arc-octant-rim-divisibility-correlation"></a>

**Do two coprime divisibility gates on the same octant boundary address have multiplicative acceptance probabilities?** `MODEL / ARGUED` Normalize the [boundary vertex weights](#mirror-arc-octant-rim-zeta-collision) by the total over all three edges and the three root corners. Read $N=p^2+q^2$ at an interior edge vertex and $N=1$ at a root corner. For area-moment index $s>1$, put $u=3s/2$ and $F=\zeta(u)\beta(u)/\zeta(2u)$. First weight primitive Gaussian integers up to units by $N^{-u}$, including the unit class of mass one. Their total is $F$. Under this arithmetic distribution the Euler product makes the valuations at distinct rational primes independent. Let $P_0(d)$ be the probability that $d\mid N$.

For a split prime $\ell\equiv1\bmod4$, put $x=\ell^{-u}$. Its local factor is $(1+x)/(1-x)$, so $P_0(\ell^k)=2x^k/(1+x)$ for $k\ge1$. At two the factor is $1+x$, giving $P_0(2)=x/(1+x)$ and $P_0(4)=0$. Primes congruent to three modulo four have zero divisibility probability, since divisibility of the norm by such a prime would require both coordinates to be divisible by it.

In the actual rim catalogue each interior vertex carries the extra factor $2+2^s$ relative to a root corner. Divide the total by the three edges and this common factor. The open-quadrant weights are still $N^{-u}$, while the weight at $N=1$ becomes $1/(2+2^s)$. Thus for every $d>1$ the boundary acceptance is $P(d)=A P_0(d)$, with $A=\frac{F}{F-1+1/(2+2^s)}>1$.

For coprime $d,e>1$ this gives $P(de)=P(d)P(e)/A$, hence the strict divisibility inequality $P(de)<P(d)P(e)$ whenever both gates have positive acceptance. The gap is $A(A-1)P_0(d)P_0(e)$ and comes from the different sector counts at root corners and interior edge vertices. At $s=2$, $P_0(2)=1/9$ and $P_0(5)=1/63$. The actual $P(2),P(5),P(10)$ are approximately $0.40832094,0.05833156,0.00648128$. The denominator for all three probabilities is the limiting weight of the whole rim.

<a id="mirror-arc-octant-rim-heat-landau-signs"></a>

**Can a positive Gaussian scan of primitive boundary addresses stay on one side of its linear main term?** `MODEL / ARGUED` In the [primitive ray catalogue of one root edge](#mirror-arc-octant-rim-zeta-collision), give each coprime pair $p,q\ge1$ weight $\exp(-(p^2+q^2)/X)$ using its primitive integer representative. Denote the total by $H(X)$ and put $E(X)=H(X)-3X/(2\pi)$. The frozen classical RH theorem [@thm-ou-ch03-imported-rh] gives the zero-free region used to obtain $E(X)=O_\epsilon(X^{1/4+\epsilon})$ for every $\epsilon>0$. The frozen mod-four Dirichlet zero-location theorem in the same reference excludes cancellation of the nonreal poles by $\beta$. Nevertheless $E(X)/X^{1/4}$ has strictly positive limit superior and strictly negative limit inferior. The observable counts the heat-weighted addresses on one edge.

Write $D(z)=\zeta(z)\beta(z)/\zeta(2z)-1$. Mellin inversion on $c>1$ gives $H(X)=(2\pi i)^{-1}\int_{(c)}\Gamma(z)D(z)X^z\,dz$. Move the contour to $\operatorname{Re}z=1/4+\epsilon$, taking $0<\epsilon<1/4$ first. The only pole crossed is $z=1$ and its residue contributes $3X/(2\pi)$. For the growth bound, away from the real axis $1/\zeta(w)$ has at most polynomial growth on each fixed strip with $\operatorname{Re}w\ge1/2+2\epsilon$. Use a disk centered at $2+it$ with left edge strictly to the right of $1/2$, and choose an analytic logarithm of $\zeta$ there. Its central value is bounded and the real part is $O_\epsilon(\log(2+|t|))$ from above by polynomial growth of $\zeta$. The Borel–Carathéodory bound controls the whole logarithm on a slightly smaller disk and gives the reciprocal bound. The numerator factors have polynomial growth as well. The exponential decay of $\Gamma$ makes the new line absolutely integrable.

Put $\alpha=1/4$ and transform the error on $X\ge1$ by $F(z)=\int_1^\infty E(X)X^{-z-1}\,dX$. This converges for $\operatorname{Re}z>\alpha$ and continues as $\Gamma(z)D(z)-[3/(2\pi)]/(z-1)$ minus the entire function $\int_0^1 H(X)X^{-z-1}\,dX$. It is regular at the real point $\alpha$, since the alternating zeta series gives $\zeta(1/2)\ne0$. For any nontrivial zero $\rho$, $F$ has a pole of its multiplicity at $z_0=\rho/2$, by the noncancellation in the primitive lattice formula.

Suppose $E(X)\ge-cX^\alpha$ eventually. Start beyond the cutoff for this inequality and apply the triangle inequality to the Mellin integral of the nonnegative tail. Its transform at real $\alpha+t$ is $c/t+O(1)$ as $t\downarrow0$, bounding the modulus of its transform at $z_0+t$. Discarding a finite initial interval changes an entire function only. At the nonreal point the extra $cX^\alpha$ term stays bounded. A simple pole at $z_0$ forces $c\ge|\operatorname{Res}_{z_0}F|>0$. A pole of higher order rules out every finite $c$. Applying the argument to $-E$ gives the other sign. Thus the positive smoothed count crosses both sides of its linear main term at unbounded scales, allowing for any multiplicities of the zeros. [Background on primitive lattice counts](https://arxiv.org/abs/math/0307279)

<a id="mirror-arc-octant-native-hurwitz-bright-floor"></a>

**How much of a boundary address can the 64 native bilateral rotors of §38.18 deliver to the scalar port?** `MODEL / ARGUED` For a [primitive boundary address](#mirror-arc-octant-rim-zeta-collision) $(p,q)$ write $g=x+y\mathbf i=(p+iq)/(p-iq)$. Fix the scalar port with reading $\operatorname{Re}(h)^2$ and a complementary three-dimensional port reading $1-\operatorname{Re}(h)^2$. Attention may choose any §38.18 gate $H_{\alpha,\beta}(g)=u_\alpha g\bar u_\beta$ at each address, where $u_\sigma=(1+\sigma_1\mathbf i+\sigma_2\mathbf j+\sigma_3\mathbf k)/2$. The optimal brightness for this address is exactly $\max(x^2,y^2)$ and the least remaining intensity is $\min(x^2,y^2)$.

The squared scalar output is $\langle g,\bar u_\alpha u_\beta\rangle^2$ because the inverse orthogonal map sends the scalar unit to $\bar u_\alpha u_\beta$. These directions lie among the 24 Hurwitz units. Identifying opposite vectors gives four coordinate axes and eight half-integral lines. Pairwise multiplication gives eight occurrences of each axis and four of each half-integral line, totaling 64. For $g=(x,y,0,0)$ the absolute projection on any half-integral line is at most $(|x|+|y|)/2\le\max(|x|,|y|)$, and the first two axes attain the maximum. After any finite composition of these bilateral gates the scalar pullback is still a Hurwitz unit. The upper bound therefore survives any number of frames in fixed global coordinates with the same terminal instrument, and a single gate already attains it. This calculation allows every gate choice. Divisibility preconditions can restrict the available words.

At $(p,q)=(12,5)$ one has $g=(119+120\mathbf i)/169$. The least complementary intensity attainable by a native gate is $14161/28561$. Since the boundary mediant rays are dense, the supremum of this least intensity over all addresses is $1/2$. This uses the specific §38.18 rotors and scalar readout. Arbitrary changes to the instrument's physical frame would add rotations to the operation set.

## Positive rim windows and angular zero channels

<a id="mirror-arc-octant-positive-rim-window-phase"></a>

**Can a nonnegative detector display both signs of the error at finite address scales?** `MODEL / COMPUTED` In the [primitive lattice scan on one edge](#mirror-arc-octant-rim-heat-landau-signs), put $y=(p^2+q^2)/X$ and assign weight $w(y)=e^{-y}(1+\cos(7\log y))$ to each address. Denote the total by $H_w(X)$. Its Mellin window is $W(z)=\Gamma(z)+\tfrac12\{\Gamma(z+7i)+\Gamma(z-7i)\}$.

The linear main term is $cX$ with $c=3W(1)/(2\pi)\approx0.477488370430527$, calibrated for this detector.

Enumerate the coprime pairs with $1\le p,q\le64$ and sum by interval arithmetic. The total weight outside the square is bounded by
$$
4\left(\int_{64}^\infty e^{-t^2/X}\,dt\right)\left(\int_0^\infty e^{-t^2/X}\,dt\right)
\le \frac{X\sqrt{\pi X}}{64}\,e^{-64^2/X}.
$$
This uses a union bound on the two coordinates and the bound $0\le1+\cos(7\log y)\le2$. The resulting $H_w(X)-cX$ lies in $(-2.285,-2.284)$ at $X=16$ and $(3.594,3.595)$ at $X=32$. At $X=64,128$ it lies in $(5.041,5.042)$ and $(-5.453,-5.452)$, respectively. The intervals enclose the full sums.

This choice also changes the contribution of each complex pole in the Mellin reading. At $z_0=\rho/2$, if $W(z_0)\ne0$, replacing the multiplier $\Gamma(z_0)$ by $W(z_0)$ scales the magnitude of the leading Laurent coefficient by $|W(z_0)/\Gamma(z_0)|$ for any multiplicity. Using the first positive ordinate $14.134725142$ with catalogue uncertainty $3\times10^{-9}$, substitute $z_0=1/4+i\gamma_1/2$ with 150-bit ball arithmetic to obtain $75229.04<|W(z_0)/\Gamma(z_0)|<75229.06$. The fixed frequency seven shifts one gamma factor close to the real axis. The four finite-scale counts measure the total response of the catalogue. [Odlyzko's zero table and precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-arc-octant-rim-orthogonal-zero-channels"></a>

**Can the pole for a Riemann zero disappear from both orthogonal projections of the same boundary address?** `MODEL / ARGUED` At a [primitive boundary address](#mirror-arc-octant-rim-zeta-collision), write $p+iq=\sqrt N e^{i\theta}$. Encode the unit vector $(\cos2\theta,\sin2\theta)$ in a planar instrument. Two orthogonal ports record the squared projections $\cos^2(2\theta)$ and $\sin^2(2\theta)$. Both are invariant under a quarter turn of the coordinate axes and under reflection in a coordinate axis. Denote their unnormalized area-moment coefficients by $B_\parallel,B_\perp$. They sum exactly to $B(s)$ and their difference weights each vertex by $\cos4\theta$.

Again put $u=3s/2,h=2+2^s$. On its domain of absolute convergence set $L_4(u)=\tfrac14\sum_{w\in\mathbb Z[i]\setminus\{0\}}\cos(4\arg w)|w|^{-2u}$. Dividing $w$ by a positive coordinate gcd preserves its angle, giving
$$
B_\parallel(s)-B_\perp(s)=3\pi^{-s}\left[1+h\left(\frac{L_4(u)}{\zeta(2u)}-1\right)\right].
$$
The angular numerator is entire. Take the homogeneous harmonic polynomial $P(x,y)=x^4-6x^2 y^2+y^4$ and set $\Theta(t)=\tfrac14\sum_w P(w)e^{-\pi t|w|^2}$. Four differentiations of the Gaussian give the Fourier factor $(-i)^4=1$, with the lower-degree trace terms vanishing by harmonicity. Poisson summation then gives $\Theta(t)=t^{-5}\Theta(1/t)$. The zero vector contributes nothing, so $\Theta$ decays exponentially at infinity and faster than any power at zero. Its Mellin integral gives an entire continuation of $\pi^{-u-2}\Gamma(u+2)L_4(u)$. Multiplication by the reciprocal gamma factor gives the assertion.

At $s=2/3$ the difference is regular, so each port carries half the real residue of the total. Let $\rho$ be a nontrivial zero of the Riemann zeta function of multiplicity $m$. The [complete rim formula](#mirror-arc-octant-rim-zeta-collision) gives a pole of order $m$ in the sum at $s=\rho/3$. Each port has pole order at most $m$ there because its denominator is $\zeta(3s)$ with analytic numerator. At least one of the ports therefore retains the full order. Cancellation at an individual port depends on $\zeta(\rho/2)\beta(\rho/2)\pm L_4(\rho/2)$. The orthogonal decomposition and conserved total intensity already determine what can be recovered by recording both ports.

<a id="mirror-arc-octant-trivial-zero-hidden-angular-poles"></a>

**At which trivial zeros do two orthogonal port poles cancel in their total?** `MODEL / ARGUED` Extend the [rim angular detector](#mirror-arc-octant-rim-orthogonal-zero-channels) to intensities $\cos^2(2h\theta),\sin^2(2h\theta)$ for an integer $h\ge1$. Their sum remains $B(s)$ and the difference has harmonic numerator $L_{4h}(u)=\tfrac14\sum_{w\ne0}\cos(4h\arg w)|w|^{-2u}$, with $u=3s/2$. Let $s=-2k/3$ for a positive integer $k$. The total is regular at every one of these points. The individual ports have simple poles with opposite residues precisely when $1\le k<2h$. For $k\ge2h$ both ports are regular.

The denominator $\zeta(2u)$ has a simple zero at $u=-k$. In the total numerator $\zeta(u)\beta(u)$ this zero cancels via $\zeta(-k)=0$ for even $k$ and the odd character's $\beta(-k)=0$ for odd $k$. [Riemann reflection formula](https://dlmf.nist.gov/25.4) · [Dirichlet reflection formula](https://dlmf.nist.gov/25.15)

For the difference use the harmonic polynomial $\Re(w^{4h})$. Gaussian Poisson summation gives the entire completion $\Lambda_h(u)=\pi^{-u-2h}\Gamma(u+2h)L_{4h}(u)$ and the symmetry $\Lambda_h(u)=\Lambda_h(1-u)$ since the Fourier phase is $(-i)^{4h}=1$. At $k\ge2h$ the gamma pole forces $L_{4h}(-k)=0$. For $1\le k<2h$ one has $\Lambda_h(-k)=\Lambda_h(1+k)>0$. Indeed for real $v=1+k\ge2$ the axes contribute $\zeta(2v)$ and the sum of the absolute values of the off-axis terms is at most $\zeta(v)\beta(v)-\zeta(2v)$. The inequalities $\zeta(v)<2,\ \beta(v)<1,\ \zeta(2v)>1$ make the axis sum strictly larger than this upper bound. The gamma factors on both sides are finite and positive, so $L_{4h}(-k)>0$. The rim factor $2+2^s$ is also positive at these real arguments. The difference retains a simple pole, and regularity of the total gives opposite half-difference residues at the two ports. For the fundamental order $h=1$ the only hidden pair lies at $s=-2/3$, with $L_4(-1)=6L_4(2)/\pi^3$.

<a id="mirror-arc-octant-first-zero-angular-split"></a>

**How much of the first zeta zero reaches each orthogonal direction?** `MODEL / ARGUED` Use the [two rim ports](#mirror-arc-octant-rim-orthogonal-zero-channels). Take the nontrivial zero $\rho_1$ of least positive ordinate, put $z=\rho_1/2$, and write $A=\zeta(z)\beta(z)$. At $s=\rho_1/3$ the ratios of the ports' leading Laurent coefficients to the total are $q_\pm=(1\pm L_4(z)/A)/2$. Both ports can be checked directly at this zero.

Split the harmonic theta integral of the [two-port derivation](#mirror-arc-octant-rim-orthogonal-zero-channels) at $t=1$ and substitute $t\mapsto1/t$ on the lower interval. This gives

$$
I_a(m)=(\pi m)^{-a}\Gamma(a,\pi m),\qquad
\frac{\Gamma(z+2)}{\pi^{z+2}}L_4(z)=
\frac14\sum_{w\ne0} P(w)\big[I_{z+2}(|w|^2)+I_{3-z}(|w|^2)\big].
$$

Keep every lattice point with $0<|w|^2\le20$. For integers $m>20$ there are at most $9m$ points in the shell and $|P(w)|\le m^2$. Each of the two integrals is bounded in modulus by $\int_1^\infty t^2e^{-\pi mt}\,dt\le e^{-\pi m}$. The truncation error on the right before roundoff is at most $(9/2)\sum_{m\ge21}m^3e^{-\pi m}<9.78\cdot10^{-25}$, by bounding successive ratios by $e^{-\pi}(22/21)^3$. With 160-bit ball arithmetic, enclose $\rho_1$ with FLINT's `acb.zeta_zero(1)` and evaluate the other numerator with $\beta(z)=4^{-z}[\zeta(z,1/4)-\zeta(z,3/4)]$. The resulting bounds are

$$
1.14973<|A+L_4(z)|<1.14975,\qquad
2.93720<|A-L_4(z)|<2.93723.
$$

At the same precision a first-order ball expansion of $\zeta(\rho_1+h)$ encloses its linear term $\zeta'(\rho_1)$ in $(0.78329,0.78331)+i(0.12469,0.12471)$, establishing simplicity here. The factor of three in the derivative of $\zeta(3s)$ cancels the three in the rim coefficient. The two actual residues are

$$
C_\pm=\frac{\pi^{-s_0}(2+2^{s_0})}{2\zeta'(\rho_1)}\,[A\pm L_4(z)],\qquad s_0=\rho_1/3 .
$$

Substitution gives the enclosures

$$
\begin{aligned}
C_+&\in(-0.45393,-0.45391)+i(0.28734,0.28736),\\
C_-&\in(-0.59290,-0.59287)+i(1.23777,1.23779).
\end{aligned}
$$

Both ports retain a simple pole. The real part of $q_+$ lies in $(0.26693,0.26695)$ and its imaginary part in $(0.11440,0.11442)$, with $q_-=1-q_+$. The ratios satisfy $q_++q_-=1$, while the actual residues satisfy $C_++C_-=C_{\rm total}$. The complex ratios record the amplitude and phase of a spectral oscillation. Individual address intensities on the real axis remain nonnegative. This computation covers the first zero. [Table of zero ordinates](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

## Reading a zero through one or two orthogonal cuts

<a id="mirror-arc-octant-one-two-cut-zero-readout"></a>

**Can one orthogonal cut and two successive cuts read the same zero on a single octant cell?** `MODEL / ARGUED` In the [two rim ports](#mirror-arc-octant-rim-orthogonal-zero-channels), let $B$ denote their total and $D=B_\parallel-B_\perp$ their difference. Equal weights at the addresses $(p,q)$ and $(q,p)$ cancel the $\sin4\theta$ term. Fix the endpoints and input weight of every address. A single cut projects its unit vector onto direction $\beta$ and the orthogonal complement. Define the two-cut instrument by resolving the two orthogonal outputs at angle $\alpha$, discarding their labels, and feeding the two direction vectors with their measured intensities to the analyzer at angle $\beta$. This rule specifies what an intermediate readout does to subsequent transport.

At the final analyzer's first port the one-cut reading $B^{(1)}_\beta$ and the two-cut reading $B^{(2)}_{\alpha,\beta}$ satisfy
$$
B^{(1)}_\beta=\tfrac12(B+D\cos2\beta),\qquad
B^{(2)}_{\alpha,\beta}=\tfrac12[B+D\cos2\alpha\cos2(\beta-\alpha)].
$$
Indeed the first analyzer produces an intensity difference $D\cos2\alpha$. After a rotation by $\beta-\alpha$ the probabilities of preserving and switching the channel are $\cos^2(\beta-\alpha)$ and $\sin^2(\beta-\alpha)$. Subtraction gives $B^{(2)}_{\alpha,\beta}-B^{(1)}_\beta=\tfrac12D\sin2\alpha\sin2(\beta-\alpha)$. Summing both final ports always gives $B$. At a single port equality holds precisely when at least one of the following holds, namely $D=0$, $\alpha\in(\pi/2)\mathbb Z$, or $\beta-\alpha\in(\pi/2)\mathbb Z$. At a regular point use the value of $D$ there. For equality of the series as functions the balance condition means that $D$ vanishes identically. The identities continue from the domain of absolute convergence. For any integer power $(s-s_0)^j$ use the actual coefficient of that same power in $D$. For a negative power $j=-k$ with $k\ge1$, this coefficient vanishes when $D$ is regular at $s_0$ or has a pole of order less than $k$.

For example, take $\alpha=\pi/4,\ \beta=0$. At the [first zeta zero](#mirror-arc-octant-first-zero-angular-split) the fraction of the total complex coefficient at the single-cut port is about $0.26694+0.11441i$. Adding the intermediate cut gives exactly $1/2$. A single port can therefore test for this intermediate readout with the addresses and their total held fixed. The test uses the specified observation rule. Clock rates and a gravitational field require their own dynamics.

## Dark ports with different address information

<a id="mirror-arc-octant-unital-first-zero-floor"></a>

**Can a sequence of cuts erase the first zero from a single port?** `MODEL / ARGUED` In the [two-cut model](#mirror-arc-octant-one-two-cut-zero-readout) the weighted sum of intensity matrices for reflected addresses is $M=(BI+DZ)/2$ on the real convergence interval, with $Z=\operatorname{diag}(1,-1)$. Let an operation be a positive linear map $\Phi$ on complex two-by-two matrices, trace preserving and satisfying $\Phi(I)=I$. Apply the same fixed operation at every address. Orthogonal readouts with forgotten labels, fixed unitary rotations, and their finite compositions belong to this class. Operations may vary from level to level. At the end, use any rank-one orthogonal projector $P$. Pull $P$ back by the trace adjoint of the composition to obtain $E$. Positivity, trace preservation, and preservation of the identity give $0\le E\le I$ and $\operatorname{tr}E=1$. Thus $a=\operatorname{tr}(EZ)$ is real in $[-1,1]$, and the port reads $(B+aD)/2$. A single rotating analyzer realizes every value of $a$. Continuation gives the same relation for the polar coefficients.

At the [first zero](#mirror-arc-octant-first-zero-angular-split) set $r=L_4(\rho_1/2)/[\zeta(\rho_1/2)\beta(\rho_1/2)]$. The port's leading coefficient divided by the total lies on the complex segment $(1+ar)/2$. Its squared modulus is $(1+2a\Re r+a^2|r|^2)/4$. The preceding enclosures give $\Re r+|r|^2\in(-0.197,-0.196)$, so the squared modulus decreases strictly across the interval. The endpoints realize the minimum modulus $0.29042264\ldots$ and maximum modulus $0.74193688\ldots$. A single port therefore retains more than $29.042\%$ of the total spectral coefficient's amplitude through any finite sequence of these operations. The bound concerns the first zero and a unital observation rule common to all addresses. Transport chosen separately for each of the 64 gate addresses requires keeping the individual weights.

<a id="mirror-arc-octant-adaptive-rational-dark-port"></a>

**Can an observer who carries the selected boundary address into the next frame tune one port exactly dark?** `MODEL / ARGUED` The [common-observer amplitude floor](#mirror-arc-octant-unital-first-zero-floor) uses the same instrument at every address. Now let the observer retain the selected boundary address. For a primitive address $(p,q)$ write $g(p,q)=(p+iq)/(p-iq)$. Its real and imaginary parts give the incoming double-angle unit vector and are both rational. Select the planar rotation $u(p,q)=\overline{g(p,q)}$ at that address. Then $u(p,q)g(p,q)=1$. Every address goes to the first port, and the second port reads zero term by term. Its entire rim series and continuation vanish, while the first port retains $B(s)$ and all its poles. Each rotation preserves total intensity.

Boundary mediant subdivision implements the update frame by frame. For successive selected directions $g_j,g_{j+1}$ take the rotor $v_j=\overline{g_{j+1}}g_j$. Starting from $u_0=\overline{g_0}$, the current rational address and rotor give $v_j u_j=\overline{g_{j+1}}$. Grouping three levels at a time under the $L=3\mapsto L'=0$ reset preserves the telescoping product. Exact rational arithmetic checks all $4095$ mediants born in four successive three-level batches on one edge. The cross-frame state includes the ordered primitive endpoints $A,B$ of the selected interval in root coordinates. Form $M=A+B$ and compute the new global direction and rotation from its two integer coordinates. Replace $(A,B)$ by $(A,M)$ or $(M,B)$ according to the selected child. Pass the updated pair through the [three-level address reset](#mirror-arc-octant-throat-address-reset), or reconstruct it from the complete branch prefix and fixed root. The [fixed native-rotor readout bound](#mirror-arc-octant-native-hurwitz-bright-floor) precludes exact dark alignment of a general rim address by those rotations alone. Applying this controller's exact planar turn requires an additional operation such as an independently steered address-controlled analyzer. Computing its rational rotor parameters with $\Omega$-FRACTRAN registers and divisibility instructions is a separate programming question.

<a id="mirror-arc-octant-dark-port-address-bits"></a>

**How many bits must survive a frame reset for exact selection of a dark port?** `MODEL / ARGUED` Use one root edge of the octant and admit every vertex born by a specified depth. The controller chooses a terminal planar rotation from its stored state, followed by a fixed orthogonal analyzer. Allow arbitrary precision. After $d$ rounds of edge mediant subdivision, the endpoints and all interior vertices need exactly $2^d$ distinct effective rotation choices, or $d$ bits of worst-case selection information.

Every open interval produces a mediant strictly between its endpoints and splits into two open intervals. Thus there are $2^d-1$ distinct interior vertices by depth $d$. For an edge direction $\theta\in[0,\pi/2]$, the [controlled vector](#mirror-arc-octant-adaptive-rational-dark-port) has angle $2\theta$. The two endpoint vectors span the same projective line. Every interior vector spans a different line. A fixed rotation pulls the target bright-port line back to a unique input line and therefore serves at most one class. Take the fixed real axis as the bright port and the imaginary axis as the dark port. At an interior vertex of slope $q/p$, the unit input $((p^2-q^2)+2ipq)/(p^2+q^2)$ is sent to $1$ by the rational rotation $u=((p^2-q^2)-2ipq)/(p^2+q^2)$. Use the identity for the common endpoint class. The bright-port amplitudes are $+1$ and $-1$ at the two endpoints. Both give bright-port intensity one and dark-port intensity zero. This attains the bound. Depths $3,6,9,12$ give $8,64,512,4096$ classes. Each three-level reset adds three bits to this worst-case capacity. This counts distinguishable terminal control states. Compositions of a finite elementary gate set with registers can implement many more effective rotations than there are elementary gates.

## Real exponents and split-prime convergence

<a id="mirror-arc-octant-collision-prime-real-edges"></a>

**Where is the prime-power sum’s real convergence edge when the cell is drawn from the entire parent sphere?** `MODEL / ARGUED` Take $u_r=F_r-P_\infty$ or $u_r=d_r$ in the [collision asymptotic](#mirror-arc-octant-collision-leading-berry-constant). In either case $u_r\sim D r^{-a}$ with $D>0$ and with $a=4,6$, respectively. Weight frame number $r$ by the von Mangoldt function $\Lambda(r)$ and set $Z_u(z)=\sum_{r\ge2}\Lambda(r)u_r r^{-z}$. The real abscissae of convergence are $1-a=-3,-5$, respectively, and on the real axis
$$
\lim_{t\downarrow0}t Z_u(1-a+t)=D.
$$
Here $u_r$ already averages over every depth-$3r$ cell with its root-sphere area. Following one prescribed corner loop has its own pair of measurement exponents. [Single-loop measurement](https://github.com/the-omega-institute/trureturing-books/pull/6715)

For large $r$, bound $r^a u_r$ between $D-\epsilon$ and $D+\epsilon$ and use $\sum_{r\ge2}\Lambda(r)r^{-1-t}=-\zeta'(1+t)/\zeta(1+t)=t^{-1}+O(1)$. Any finite initial segment contributes zero to the displayed limit. The comparison gives absolute convergence in the half-plane to the right, while the positive tail diverges at the real edge. Landau’s theorem for eventually nonnegative coefficients makes the real boundary point a singularity. The original spectral clock contrast uses the book’s frozen classical RH. The prime-power weighting here comes from the logarithmic derivative of the Euler product. [Spectral clock and area sampling](#mirror-arc-octant-area-weighted-landau-boundary)

A simple pole in a complex neighborhood would require additional control of the remainder. To see the distinction, take the positive sequence $\widetilde u_r=D r^{-a}(1+1/\log r)$ with the same leading term. At $z=1-a+t$ the extra contribution is exactly $D\log\zeta(1+t)$, since $\Lambda(r)/\log r=1/k$ for each prime power $r=p^k$. It is $D\log(1/t)+O(1)$, preserving the same $tZ$ limit while leaving a logarithmic singularity when the pole term is removed. Reading translated nonreal zeros from the area-sampled edge would require analytic estimates for its actual geometric remainder.

<a id="mirror-arc-octant-split-prime-adaptive-natural-boundary"></a>

**How does address-dependent selection change a port series along the powers of a single split prime?** `MODEL / ARGUED` Take a prime $P\equiv1\bmod4$, write $P=\varpi\bar\varpi$, and let $\theta=\arg\varpi$. The real and imaginary coordinates of $\varpi^k$ are coprime. A common rational prime factor would have to be $P$, whose divisibility requires both conjugate Gaussian prime factors. Quarter turns and reflections bring the coordinates back to the root edge and preserve the [optimal native complementary intensity](#mirror-arc-octant-native-hurwitz-bright-floor). Hence $\ell_k=(1-|\cos4k\theta|)/2$. The angle $\theta/\pi$ is irrational, since otherwise $\varpi/\bar\varpi$ would be a root of unity, contradicting its valuations at the two distinct Gaussian primes.

Put $F(z)=\sum_{k\ge1}\ell_k z^k$. No arc of its unit circle admits a meromorphic continuation. More precisely, for each integer $m$ one has
$$
c_0=\tfrac12-\tfrac1\pi,\qquad c_m=\frac{(-1)^m}{\pi(4m^2-1)}\quad(m\ne0),\qquad
\lim_{r\uparrow1}(1-r)F(re^{-8im\theta})=c_m .
$$
Integrating $(1-|\cos t|)/2$ in pieces at $t=\pi/2$ gives its absolutely summable Fourier coefficients $c_m$ in the basis $e^{2imt}$. Substitute $t=4k\theta$. In the radial limit normalized by $1-r$ at direction $m$, that frequency's geometric series contributes $c_m$. The other phases are different and each contributes zero. The normalized geometric sums have modulus at most one, so the limit passes through the sum. At every other point $w$ on the unit circle the same argument gives $\lim_{r\uparrow1}(1-r)F(rw)=0$, since all the normalized geometric series tend to zero. Every $c_m$ is nonzero and the directions $e^{-8im\theta}$ are dense. Any local meromorphic continuation would therefore have dense singularities in its interior. The substitution $z=P^{-u}$ gives the natural boundary $\Re u=0$ for this single prime-power subsequence.

At the fixed real-coordinate port the reading $\cos^2(2k\theta)$ has only the constant and one conjugate pair of frequencies. Putting $Q(v)=v/(1-v)$ gives $G(z)=Q(z)/2+[Q(ze^{4i\theta})+Q(ze^{-4i\theta})]/4$. This rational function has three distinct simple poles. The radial limit of $(1-r)G(rw)$ is $1/2$ at $w=1$, $1/4$ at $w=e^{\pm4i\theta}$, and zero at all other points on the unit circle. At $P=5,\ \varpi=2+i$ the first four adaptively selected losses are $9/25,49/625,1936/15625,112896/390625$. The port selection changes the continuation properties of this local observable. The zeta-zero statements for the full rim involve a sum over all primitive addresses and require a separate argument.

## Angular precision of native Hurwitz gates

The same rational clocks calibrate gate intensity and angular precision on the primitive rim rays.

- <a id="mirror-arc-octant-hurwitz-angular-leakage-law"></a>[What fraction of a primitive boundary signal remains outside the scalar port on average?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-hurwitz-angular-leakage-law-detail)
- <a id="mirror-arc-octant-hurwitz-pell-envelope"></a>[Which rational addresses approach the native half-intensity limit most closely?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-hurwitz-pell-envelope-detail)
- <a id="mirror-arc-octant-native-parity-priority"></a>[Can a fixed first-divisible gate choose the brightest output at every boundary address?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-native-parity-priority-detail)
- <a id="mirror-arc-octant-priority-bit-angular-precision"></a>[How much angular precision does it take to read a single priority bit?](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-priority-bit-angular-precision-detail)

## Oriented one-turn and two-turn spinor readings

On one root edge, an orientation-preserving frame can align the endpoints after one and two steps. The signed lift also records the parity of the number of concatenations.

- <a id="mirror-arc-octant-one-two-cyclic-frame-orientation"></a>[Frames fixing the input plane](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-one-two-cyclic-frame-orientation-detail)
- <a id="mirror-arc-octant-one-two-signed-spinor-witness"></a>[Spinor signs with a reference arm](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-one-two-signed-spinor-witness-detail)

## Chart resets and transport in the parent sphere

The gate encoding assigns an address to each frame. Track its chart in the parent sphere before comparing Berry loops, and use the calibrated two-arm detector to read the orientation.

<a id="mirror-arc-octant-throat-address-reset"></a>

**Can level three of one frame become level zero of the next?** `MODEL` Use the primitive integer rays of the spherical quadtree in §30.7. Use local digits $0,1,2,3$ for the children in source-array order, the first three corners followed by the central child (internal corner flag −1). In this model a higher-level observer supplies a fresh finite preparation budget and retains the parent frame. The source stopping threshold applies within its frame. Four visible levels $0,1,2,3$ contain three choices and hence $4^3=64$ addresses. Connecting these addresses to the two three-bit gate inputs of §38.18 uses a chosen six-bit encoding. Actual gate execution still depends on program priority and divisibility. On descent append the selected frame address and reset the local level to zero. [Integer recursion in §30.7](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561)

**Round metric after a frame change.** Use orthonormal Cartesian coordinates at the original sphere as the Euclidean reference throughout. Let $A$ take homogeneous coordinates in the current parent cell to root coordinates, and let $B$ be the relative column matrix of the selected child in that parent. The cumulative matrix is $T=AB$, giving root-sphere direction $Tx/\|Tx\|$. Selecting a further relative child $D$ updates the cumulative matrix to $TD$. The root ray agrees with direct subdivision by $(AB)D=A(BD)$. The parent's unnormalized Gram matrix is $G_{\rm parent}=A^\top A$. The child's is $G=T^\top T=B^\top G_{\rm parent}B$. On the sum-one section write $q=x^\top Gx$. Each tangent vector $v,w$ has coordinate sum zero. Differentiating $Tx/\|Tx\|$ yields $g_x(v,w)=v^\top Gw/q-(v^\top Gx)(w^\top Gx)/q^2$. At the original root take $A=I$ and choose the first corner three times. Then $B$ has columns $e_1,3e_1+e_2,3e_1+e_3$ and the first pair has normalized inner product $3/\sqrt{10}$. If this corner becomes the next local root, angles in its descendants use the Gram matrix inherited from the corner.

Three central selections give a particularly simple check. With $J$ the three-by-three all-ones matrix, the central child matrix is $D=J-I$ and one frame gives $D^3=3J-I$. It multiplies $(1,1,1)$ by eight, fixing its projective ray. In the chart $\sum_i x_i=1$, write $x=(1,1,1)/3+h$ with $\sum_i h_i=0$. Embedding into the parent and normalizing by coordinate sum gives $x\mapsto(1,1,1)/3-h/8$. The inverse chart for one frame of descent reverses and magnifies that transverse displacement by eight. This central fixed ray is a geometric object to compare with the self-referential angle in §30.10. Using iteration count as physical time requires additional dynamics. These sum-one coordinates belong to the current parent. The inverse chart has domain the selected central subtriangle. To express the map in the original root after a noncentral prefix, compose with the projective map of that prefix.

Each corner matrix has determinant one and the central matrix has determinant two. The edge sums in the primitive-ray recursion of §30.7 are already primitive. Thus a frame with $k$ central selections has $\det B=2^k$. For a primitive integer vector $x$, if a positive integer $d$ divides every coordinate of $Bx$, the adjugate identity implies $d\mid\det B$. The central frame attains $d=8$ at $x=(1,1,1)$. This tests the common factor removable at each rescaling. Each frame reads six bits. Reversible addressing at depth $r$ distinguishes $64^r$ cells and needs $6r$ bits of history in the worst case, or an external record from which the history can be recovered. Here $B$ is the relative matrix of the three new choices and $0\le k\le3$. A cumulative matrix $T$ over several frames satisfies $|\det T|=2^{\sum k_j}$, so the same adjugate argument gives $\gcd(Tx)\mid|\det T|$. The actual input requires computing $\gcd(Tx)$. For instance the central frame gives one on $x=e_1$. [Primitive edge sums](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [Local attention and the root angle](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md) · [Bilateral rotor gates](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

**Which local diagonals admit a right turn using native gates?** `MODEL` In each of the 64 depth-three cells of the root octant, select the local direction $[1:1:1]$. With the cell’s ordered matrix $B$ of primitive integer columns, set $v=B(1,1,1)^\top$ and take $y=(0,v)/\|v\|$ on the signed unit quaternion sphere. `CERT` At each $y$, choose one incoming gate $A$ and one outgoing gate $D$ independently from the 64 native gates of §38.18. For each of the $64^2$ ordered pairs, keep endpoints $p=A^{-1}y$ and $s=Dy$ whose signed overlaps with $y$ lie strictly between $0$ and $1$. Testing $p\cdot s=(p\cdot y)(s\cdot y)$ for orthogonal tangents gives eight hits each at addresses $303,313,323$ and zero elsewhere. Every hit has leg overlaps $2/3$ and endpoint overlap $4/9$. The count covers these 64 selected points and two single gates. [Replay for the 64 points](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7380862402)

`ARGUED` At $303$, $y=(0,1,2,2)/3$ and one such gate pair has endpoints $p=(-1,2,2,0)/3$ and $s=(-2,0,1,2)/3$. The reset $U_y(q)=q\bar y$ sends $y$ to $1$ and preserves inner products. To transport the gate table, use $U_yTU_y^{-1}$ for each $T(q)=a q\bar b$. The left factor stays $a$ and the right factor becomes $yb\bar y$, so the two steps replay point for point. Reusing the original table at $1$ confines every finite gate word to the Hurwitz units, whose real parts lie in $\{0,\pm1/2,\pm1\}$. Both transported endpoints have real part $2/3$, placing them outside that orbit. [Replay for the two gates and the reset](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7380699134)

<a id="mirror-arc-parent-berry-alternating-block-poles"></a>

**How far can the convergence boundary move when only the frequency of switching gates changes?** Use the [corner and central blocks](#mirror-arc-parent-berry-swapped-central-corner-blocks). In each round take $m$ corner frames $000$ followed by $m$ central frames $333$. Repeat for $j$ rounds. The two bilateral conjugations are inverses, so each round acts identically on every integer quaternion. On seed $1$ all intermediate readings are also identical. Set $n=3m,\ L=2^n,\ e=(-1)^n$. The parent matrix for one round is the positive matrix $B=A_n C_n$ with determinant $L$. The antisymmetric direction $(0,1,-1)$ under interchange of coordinates two and three has eigenvalue $e$. On the remaining symmetric plane the trace and determinant are
$$
T=(1+2m)L+(1-2m)e,\qquad eL.
$$
To obtain these, multiply $C_n=eI+(L-e)J/3$ by the corner shear $A_n$, subtract $e$ from the trace and divide the determinant by $e$. The larger root $\lambda=(T+\sqrt{T^2-4eL})/2$ satisfies $\lambda>L$ because the characteristic polynomial on the plane takes the value $-2mL(L-e)<0$ at $L$. The other root $eL/\lambda$ has magnitude smaller than one.

`ARGUED` Let $P$ denote the Perron spectral projection of the positive matrix $B$. The three eigenvalues are distinct, hence $B^j=\lambda^j P+O(1)$. The columns of $P$ point along the same positive ray. Denote their lengths by $p_1,p_2,p_3$. Measuring the magnitude $\phi_{m,j}$ of the spin-half Berry phase around the short edges of the terminal triangle, the half-solid-angle formula gives
$$
q_m=L/\lambda^3,\qquad
\phi_{m,j}=\frac{q_m^j}{4p_1p_2p_3}\big(1+O(\lambda^{-j})\big).
$$
Here $m$ is fixed. The denominator arises from the product of the three column lengths and an angular factor tending to four. The numerator comes from $\det B^j=L^j$. The relative error from taking the arctangent is $O(q_m^{2j})$, absorbed in the remainder since $\lambda>L$.

Count one corner frame paired with one central frame as a unit of depth for every grouping, giving the scale $2^{mj}$. The positive series $\sum_{j\ge1}\phi_{m,j}2^{-mjs}$ has convergence abscissa
$$
\sigma_m=\frac{1}{m}\log_2 q_m .
$$
Subtract the geometric series with coefficients $q_m^j/(4p_1p_2p_3)$. The remainder is analytic in $\Re s>\sigma_m-\log_2(\lambda)/m$. The simple pole at the real boundary has residue $1/(4p_1p_2p_3m\log2)$. Pairwise alternation gives $m=1$, $\lambda=(25+3\sqrt{73})/2$ and $\sigma_1=-10.98593366\ldots$. As the group length increases, $\lambda/((1+2m)8^m)\to1$ and therefore $\sigma_m\to-6$. Each finite $m$ gives $\sigma_m<-6$ because $\lambda>8^m$. At equal gate multiplicities and with identical seed records, the frequency of switching still determines this real pole of the parent-sphere measurement.

The stopping-time [area tail](#mirror-arc-spherical-gate-tail-coefficient) gives a second test of the distinction between a pole and a one-sided boundary singularity.

<a id="mirror-arc-prime-corner-berry-two-shifts"></a>

**What prime-power signal changes when the same corner loop is reversed?** Start at integer seed $1$ and request gate $000$ every frame. Conjugation by the same trigram on both sides fixes the seed. At frame $r\ge1$ the corner has original vertex rays $e_1,3re_1+e_2,3re_1+e_3$. Write $n=3r$. The spherical triangle has solid angle $A=2\arctan((\sqrt{1+n^2}+n)^{-2})$ and weight $w=2A/\pi$ in the root octant. Against identity transport give the boundary-loop arm the relative offset $\theta_*=\cos\theta_*$ and one extra zero tick. Measure the two orientations separately. Writing $K=K(1)>0$ and $P_\infty=(1+K\cos\theta_*)/2$, the bright readings are $P_\mp=(1+K\cos(\theta_*\mp A/2))/2$. [Primitive vertices in §30.7](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [Oriented detector](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-attention-li-positive-readout)

The first instrument records $g_2(r)=wP_-$. The second records $g_4(r)=w(P_--P_+)=wK\sin\theta_*\sin(A/2)$. With the orientations taken in this order both coefficients are strictly positive. Expand $A=1/(2n^2)+O(n^{-4})$. The single port retains the zero-area background and it cancels in the oriented difference. The resulting coefficients are

$$
g_m(r)=c_m r^{-m}+O(r^{-m-2}),\qquad
c_2=\frac{P_\infty}{9\pi},\qquad c_4=\frac{K\sin\theta_*}{324\pi}.
$$

Independently choose the prime-power weight on the frame index, setting $\Lambda(p^a)=\log p$ for $a\ge1$ and zero elsewhere. The same orbit gives two Dirichlet readings. For $m=2,4$ and $\Re s>1-m$ one has

$$
\sum_{r\ge1}\Lambda(r)g_m(r)r^{-s}
=-c_m\frac{\zeta'(s+m)}{\zeta(s+m)}+R_m(s).
$$

The remainder is holomorphic on $\Re s>-m-1$ because $\Lambda(r)\le\log r$ and the coefficient error is $O(r^{-m-2})$. The logarithmic derivative of the Euler product gives the displayed identity and hence meromorphic continuation there. At the real abscissa $1-m$ the pole has residue $c_m$. Every nontrivial zero $\rho$ contributes a pole at $\rho-m$ of residue $-c_m\,\operatorname{ord}_\rho\zeta$. The book's [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) places those poles on the lines of real part $-3/2$ and $-7/2$, respectively. Assigning prime-power weights to frame indices is an experimental choice.

A finite prime-power window provides a numerical check. Partial summation with $\psi(x)=x+O(\sqrt{x}\log^2 x)$ gives, as $x\to\infty$,

$$
x^{m-1}\sum_{x<r\le2x}\Lambda(r)g_m(r)
=\frac{c_m(1-2^{1-m})}{m-1}+O(x^{-1/2}\log^2 x).
$$

The constants are approximately $0.01537164$ and $0.000192865$. At $x=10000$ the prime-power sums give $0.01530901$ and $0.000191863$. The two readings follow from the orientation convention and the spherical area weight. Identifying a difference in physical elapsed time would require a clock measurement. [Schoenfeld's Chebyshev-function estimate](https://doi.org/10.1090/S0025-5718-1976-0457374-X)

<a id="mirror-arc-octant-four-label-opposite-berry-loops"></a>

**Which detector labels distinguish forward and reverse traversal of the same corner boundary?** Fix an identity reference arm and encode each loop's relative spinor phase as a point on the unit circle. This experiment feeds that phase to a calibrated classical readout function. After $r$ frames repeatedly retaining the first corner, write $n=3r$. The integer vertex rays are $e_1,ne_1+e_2,ne_1+e_3$. The shortest-edge solid-angle formula gives the unsigned half-area $b=\arctan((\sqrt{n^2+1}+n)^{-2})$. With zero reference offset the two phase inputs are $p_\pm=(c,\pm v)$, where $c=\cos b,\ v=\sin b$. Take the forward orientation to follow the ordered vertices $e_1\to ne_1+e_2\to ne_1+e_3\to e_1$, normalized on the unit sphere. The raw columns have determinant $+1$. On the positive input ray the shortest-gate product has phase $e^{-ib}$, so forward gives $p_-=(c,-v)$ and reverse gives $p_+=(c,+v)$. For the $h=-1$ label after the frame rotation $R$, the signed difference $f_{-1}(Rp_+)-f_{-1}(Rp_-)$ has positive numerator $30v(5950+10000c)$. The higher reading belongs to the reversed loop. Here $0<b\le\pi/4$ and the chord length is $2v$. Access to this relative phase from an experiment reporting only the endpoint ray requires a reference arm.

The [frozen four-label circle inverse bound](lean:D5/S3/Observer/Conditioning/FourLabelledThroatInverse.sharp_four_output_floor) applies to every positive-length short arc. Two fixed frames each read $f_h(x,y)=15|y|/(34+16h x)$ for $h=\pm1$, with the second using $(({-7x+24y})/25,({-24x-7y})/25)$. The maximum like-label difference is at least $70/\sqrt{4581161}$ times chord length, with the constant optimal over all chords. For the specific endpoints $p_\pm$ both like-label differences vanish in the first frame. In the second frame $24c>7v$ fixes the sign of the two absolute-value numerators. Subtraction gives

$$
\frac{|\Delta f_h|}{2v}
 =\frac{15|5950-10000h c|}{(850-112h c)^2-(384v)^2}.
$$

For $h=-1$, use $c\ge\sqrt{2}/2>7/10$ and bound the denominator by $962^2$. The ratio is at least $15(5950+7000)/962^2>1/5$. This estimate is a worked calculation for the specified phase frame and corner family. [Definitions of the four readings and the sharp upstream bound](https://github.com/the-omega-institute/trureturing/blob/69ccb32369dc/Blueprint/D5/S3/Observer/Conditioning/FourLabelledThroatInverse.md)

At one frame $000$ the chord length is approximately $0.05264983$. The negative label in the second frame changes by $0.01361092$. As $r$ increases its difference divided by chord length tends to $15\cdot15950/962^2\simeq0.25852456$. Suppose the absolute error in each reading of this label is at most $\epsilon$. The uncertainty intervals around the two true outputs are disjoint when $2\epsilon<|\Delta f_{-1}|$. The uniform estimate makes $\epsilon<v/5$ sufficient. This condition specifies detector-output accuracy. Implementing the readout on a physical phase reference would require a calibrated realization and a noise model.

## Parent metric, integer resets and prime-power readings

<a id="mirror-arc-octant-reset-gram-phase"></a>

**When a level-three output becomes a fresh level-zero input, can one scale recover every next-level Berry phase?** `MODEL` From the standard positive octant take three corner steps $000$ under the primitive integer edge-sum rule of §30.7. The parent columns are $B=[a,b,d]$ with $a=(1,0,0),\ b=(3,1,0),\ d=(3,0,1)$. Use the oriented spin-half Bargmann phase equal to the positive half solid angle of the small spherical triangle. One testable reset convention sends the parent rays to the coordinate axes by $B^{-1}$ and uses the standard spherical inner product in the new coordinates. [Ordered four-child construction in the §30.7 lab](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561)

`ARGUED` On the original sphere the next corner children $0,1$ have columns $(a,a+b,d+a)$ and $(a+b,b,b+d)$. Both determinants are one and every column is primitive. The positive half-solid-angle formula gives

$$
 \begin{aligned}
 \phi_0&=\arctan\!\frac{1}{(4+\sqrt{17})^2},\\
 \phi_1&=\arctan\!\frac{1}{\sqrt{6460}+13\sqrt{38}+19\sqrt{17}+25\sqrt{10}} .
 \end{aligned}
$$

The first denominator is below $81$ and the second exceeds $100$, so $\phi_0>\phi_1$. On the local standard octant, coordinate permutation gives both corners the same phase $\phi_*=\arctan((1+\sqrt2)^{-2})$. Every real scale $k$ then has maximum absolute error at least $(\phi_0-\phi_1)/2$ on the two readings, about $0.00600414$ radians. Taking $k=(\phi_0+\phi_1)/(2\phi_*)$ attains the bound. The comparison uses real principal-angle readings.

A reset can also carry the parent Gram matrix $G=B^{\mathsf T}B$, whose rows here are $(1,3,3),(3,10,9),(3,9,10)$. Local columns $u,v$ have original inner product $u^{\mathsf T}Gv$. For three local columns assembled into $U$, their oriented volume in the original geometry is $\det B\det U$. These data supply the norms, pairwise inner products and determinant for the inherited half solid angle of each corresponding child. This specifies a checkable input for retaining parent geometry in the hierarchical attention interpretation of §30.10.

Explicitly, let $g_{ij}=(U^{\mathsf T}GU)_{ij}$ be the Gram entries of the columns before normalization. The two-argument arctangent gives

$$
 \phi=\operatorname{atan2}\!\left(\det B\det U,\,
 \sqrt{g_{11}g_{22}g_{33}}+g_{12}\sqrt{g_{33}}+
 g_{23}\sqrt{g_{11}}+g_{31}\sqrt{g_{22}}\right).
$$

Here $\det B=+1$. For any full-rank parent, $G$ determines $|\det B|$ and the sign of the oriented phase also needs $\operatorname{sgn}(\det B)$. The ordered Bargmann phase used here is $\phi=+\Omega/2$, while the Berry transport convention of §30.10 is $\gamma_B=-\phi$. Reversing both channels' signs preserves the optimal scale and maximum absolute error. Carrying the parent metric is the proposed reset procedure for reproducing the original spherical readings. [Phase convention and hierarchical attention model in §30.10](https://github.com/the-omega-institute/trureturing-books/blob/023a465215e1815abf46a35d3f5521eab500bc8b/books/quantum-geometry/en/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

**Which prime powers can the integer test read after a reset?** `MODEL` Keep the integer scale of a fixed root-lattice vector $v\in\mathbb Z^3$. Use the three ordered primitive vertices of any fixed finite address $w$ as the columns of $B_w$. At sample $n\ge1$ feed in $nv$, record it if $B_w^{-1}nv$ is integral, and assign weight $\Lambda(n)$. Here $n$ counts multiples of the same vector. The integer test permits negative local coordinates. The all-$000$ path below uses frame numbers for weighting and requires nonnegative local coordinates for spherical-cell membership. [Ordered subdivision in the lab](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L549-L561) · [Integer sampling protocol](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7378787725)

`ARGUED` Let $d$ be the additive order of the class of $v$ in the finite quotient $\mathbb Z^3/B_w\mathbb Z^3$. The integer test passes exactly when $d\mid n$. Section 30.7 shows that edge sums stay primitive, that corner steps preserve the lattice index, and that central steps double it. Thus for any finite address $w$ the index is $2^{c(w)}$, where $c(w)$ counts central steps. It follows that $d=2^a$ with $0\le a\le c(w)$. [Lattice-index derivation in §30.7](https://github.com/the-omega-institute/trureturing-books/blob/f57b54e275dffdd8b33e89aab4673d87483a54f0/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#L350-L354)

`ARGUED` Define $D_{w,v}(s)=\sum_{n\ge1,\ d\mid n}\Lambda(n)n^{-s}$, where $\Lambda(p^j)=\log p$ for primes $p$ and $j\ge1$, with zero weight elsewhere. For $d=1$, the Euler product gives $D_{w,v}(s)=-\zeta'(s)/\zeta(s)$ on $\Re s>1$. This quotient gives the meromorphic continuation. The simple pole of $\zeta$ at $s=1$ gives residue one there. The nonnegative series grows without bound as real $s\downarrow1$, so its abscissa of convergence is $1$. At a nontrivial zero $\rho$ of multiplicity $m$, the negative logarithmic derivative of the factor $(s-\rho)^m$ gives residue $-m$. The real part of that zero is $1/2$. [Euler product logarithmic derivative](https://dlmf.nist.gov/27.4.E12) · [Zeta continuation](https://dlmf.nist.gov/25.2.i) · [Frozen statement of classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

`ARGUED` For $d=2^a>1$, the condition $2^a\mid p^j$ holds only for $p=2$ and $j\ge a$. Summing these terms on $\Re s>0$ gives $(\log 2)2^{-as}/(1-2^{-s})$. At real $s=0$ every term is $\log 2$, so the abscissa of convergence is zero. At $s_k=2\pi i k/\log 2$ for $k\in\mathbb Z$, the derivative of the denominator and the value of the numerator both equal $\log 2$. The continuation has simple poles precisely at these points, each with residue one. These poles lie on the imaginary axis, so the continuation is holomorphic at every nontrivial zeta zero. [Prime-power selection argument](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7378787725)

`CERT` Addresses $033$ and $330$ both have lattice index four. Their ordered columns are $((4,1,1),(4,2,1),(4,1,2))$ and $((2,1,1),(3,3,2),(3,2,3))$, respectively. The first coordinate of each column at $033$ and the sum of the coordinates of each column at $330$ are divisible by four. Each congruence kernel also has index four, so it equals the corresponding lattice. For $v=(0,1,0)$, the local coordinates at $033$ are $(-1,1,0)$ and the order is one. At $330$ the order is four. For the same $v$, testing $n=1,2,4,8$ by Cramer's rule at all 64 depth-three addresses gives multiplicities $39,17,7,1$ for orders $1,2,4,8$. [Cramer integer replay code for all 64 addresses in the comment](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7378787725) [Pinned integer replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/octant-integer-probe-orders.py#L52-L85)

`MODEL` Keep $v=(0,1,0)$, draw uniformly from the 64 depth-three addresses, and average the resulting series. [Uniform address sampling protocol](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7378787725)

`ARGUED` For these inputs and equal address weights, the certificate gives weight $39/64$ to the first branch and $25/64$ to the dyadic branch. By linearity of residues the average has residue $39/64$ at $s=1$, residue $-39m/64$ at every nontrivial zero of multiplicity $m$, and residue $25/64$ at each $s_k$. These coefficients use the specified vector, depth, and uniform address law. [Depth-three count and the first two families of average residues](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7378787725)

<a id="mirror-arc-octant-reset-prime-poles"></a>

**How does retaining the parent metric at a level-three reset affect the prime-power reading?** `MODEL` Start at integer seed $1$ and request three corner steps $000$ in every frame. This gate acts by conjugation and fixes the seed at every frame. Compare two sampling conventions. One samples a root direction uniformly once and uses inherited areas thereafter. The other equips each chosen cell with a fresh standard-octant uniform measure and multiplies the successive conditional probabilities. The two conventions have identical integer gate histories. [Parent Gram matrix at reset](#mirror-arc-octant-reset-gram-phase)

`ARGUED` After $r$ frames the original columns are $e_1,(3r,1,0),(3r,0,1)$, with determinant one. Dividing the solid angle by the root area $\pi/2$ gives the inherited weight $w_r$. The fresh local sampling gives weight $q^r$ with $q=w_1$. In detail,

$$
 \begin{aligned}
 w_r&=\frac4\pi\arctan\bigl((3r+\sqrt{9r^2+1})^{-2}\bigr)\\
 &=\frac1{9\pi r^2}-\frac1{162\pi r^4}+O(r^{-6}).
 \end{aligned}
$$

This follows by expanding $\sqrt{1+u}=1+u/2-u^2/8+O(u^3)$ and $\arctan v=v+O(v^3)$. Here $q$ is about $0.03352179$. At frame ten the inherited area fraction is about $3.53481\cdot10^{-4}$ and the product of the local conditional probabilities is about $1.79173\cdot10^{-15}$.

Sample at prime powers of the positive integer frame index by forming $H(s)=\sum_{r\ge1}\Lambda(r)w_r r^{-s}$. Logarithmic differentiation of the Euler product on $\Re s>-1$ gives the meromorphic continuation to $\Re s>-5$,

$$
 H(s)=-\frac1{9\pi}\frac{\zeta'(s+2)}{\zeta(s+2)}
      +\frac1{162\pi}\frac{\zeta'(s+4)}{\zeta(s+4)}+E(s).
$$

The error is holomorphic since its coefficients are $O(r^{-6}\log r)$. The residues at $s=-1,-3$ are $1/(9\pi),-1/(162\pi)$, respectively, using $\zeta(-1)\ne0$ at the second point. The first pole also marks the convergence boundary of the original nonnegative series. The book's [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) places the two translated families of poles from nontrivial zeros on $\Re s=-3/2,-7/2$, respectively, so they are disjoint. For fresh local sampling, $\sum_{r\ge1}\Lambda(r)q^r r^{-s}$ converges absolutely and uniformly on compact sets and defines an entire function. The same final integer state thus admits two different arithmetic readings. The measure is part of the observation model.

The two rightmost real poles in this continuation are $-1$ and $-3$. A third real pole at $s=-4$ comes from the simple trivial zero $\zeta(-2)=0$ and has residue $-1/(9\pi)$. The second logarithmic derivative is regular there since $s+4=0$ and $\zeta(0)=-1/2$.

<a id="mirror-arc-octant-fixed-memory-area-sampling"></a>

**Can one integer probe distinguish the two ways of sampling addresses?** `MODEL` The preceding example compares area-sampling rules along the prescribed path $000$. Now consider all 64 addresses obtained by three ordered subdivisions of the positive root octant using primitive edge sums. Write $B_w$ for the matrix whose columns are the ordered primitive integer vertex vectors of address $w$. Fix the root vector $e_2=(0,1,0)$ and record only whether $B_w^{-1}e_2\in\mathbb Z^3$, allowing negative local coordinates. The experiment uses one fixed, unknown preparation and draws independently from it each time. One preparation draws uniformly from the 64 addresses. The other draws a direction uniformly by spherical area in the root octant and selects the cell containing it. Shared edges have zero area. [Ordered subdivision convention](#mirror-arc-interleaved-octant-gate-domain) [Single-bit sampling protocol](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7379254488)

`CERT` Exact divisibility checks with the fixed probe $e_2$ give 39 passing addresses out of the 64 at depth three, so the uniform-address preparation has pass probability $u=39/64$. For area sampling, the pass probability $q$ is the sum of the half-solid angles of those same passing cells divided by the sum over all 64 cells. Integer square roots and the alternating arctangent series give the rational bounds $q_-=0.5238231804<q<0.5238231805=q_+$. [Original area-sampling calculation](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7378951548) [Lattice count and area interval replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/octant-pole-parent-area.py#L26-L67)

`ARGUED` For these two preparations, sampled through independent single-bit draws, the minimum worst-case number of draws is 724 when each misclassification probability must be at most $1/100$. Let $K$ count the passes. After 724 draws, choose uniform-address sampling if $K\ge411$ and area sampling otherwise. The same sequence of independent uniform random numbers can generate the bits by using each pass probability as the threshold, so the upper-tail error probability for area sampling is nondecreasing in $q$. `CERT` For this rule, the exact binomial tails at inputs $u=39/64$ and $q_+=0.5238231805$ are strictly below $0.009994$ and $0.009920$, respectively. [Error-tail replay for 724 draws](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/octant-fixed-memory-minimum.py#L4-L12)

`ARGUED` For 723 draws, conditional on $K$, all bit strings with that count are equally likely under either preparation. This lets us average any decision rule conditional on $K$, including rules that use independent auxiliary randomness. The ratio of the binomial masses for area sampling and uniform-address sampling strictly decreases with $K$. Each ratio is $q(1-u)/(u(1-q))<1$ times the previous one. Moving the same amount of the uniform-address error budget from a larger $K$ to a smaller $K$ improves the probability of a correct decision under area sampling. `CERT` At $u=39/64$ and an error budget of $1/100$, exact tail sums show that the optimal rule chooses area sampling for $K<410$, chooses uniform-address sampling for $K>410$, and randomizes at $K=410$ to exhaust the budget. At the input $q_-=0.5238231804$, its area-sampling error already exceeds $0.0100813$. `ARGUED` The probability that this rule chooses uniform-address sampling is nondecreasing in $K$, so the area-sampling error is nondecreasing in $q$. An early stopping rule guaranteed to use at most 723 draws can run on 723 bits drawn in advance and discard the unused suffix, so the same lower bound applies. [Randomized lower bound](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7379254488) [Randomization probability and tail replay for 723 draws](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/octant-fixed-memory-minimum.py#L8-L17)

`MODEL` Suppose the first address is drawn at tick 1 and fresh independent draws occur every $h$ ticks for a fixed positive integer period. With known block boundaries and noiseless readout, each block repeats its first bit. `ARGUED` Under the same error requirement, the minimum worst-case decision time is tick $1+723h$, the first tick of block 724. [Fixed-address memory protocol](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7379254488)

<a id="mirror-arc-octant-reset-segment-extrema"></a>

**For a fixed frame budget and reset count, which segment lengths give the largest probability of retaining the address?** `MODEL` On the [all-$000$ path](#mirror-arc-octant-reset-prime-poles), let $N\ge m\ge1$ and divide $N$ frames into $m$ positive lengths $r_1,\ldots,r_m$. Each segment starts with fresh uniform standard-octant sampling and retains its inherited area internally. The probability of the specified address is $\prod_i w_{r_i}$. Write $N=mq+h$ with $0\le h<m$. Then

$$
 w_q^{m-h}w_{q+1}^{h}\ \le\ \prod_i w_{r_i}\
 \le\ w_1^{m-1}w_{N-m+1}.
$$

`ARGUED` Segment lengths differing by at most one attain the lower bound. Permutations of $1,\ldots,1,N-m+1$ attain the upper bound. The respective conditions are also necessary for equality. For $N=12,m=3$, the probability for $(4,4,4)$ is about $1.06893\cdot10^{-8}$, while $(1,1,10)$ gives about $3.97211\cdot10^{-7}$.

Taking the positive principal half solid angle and using $\sin(2\arctan z)=2z/(1+z^2)$ gives $w_x=(2/\pi)\arcsin((1+18x^2)^{-1})$ for $x\ge0$, with $w_0=1$. For $x\ge1$ the second derivative of the logarithm of $y=(1+18x^2)^{-1}$ is $36(18x^2-1)/(1+18x^2)^2>0$. The power series of $\arcsin y$ is a positive sum of odd powers. Each term is strictly log-convex, and Hölder's inequality for the summation index gives strict log-convexity of the sum. At the first join, $w_1^2\le 1/19^2<2/(73\pi)\le w_2$ by $y\le\arcsin y\le\pi y/2$. Thus $w_{n+1}/w_n$ increases strictly from $n=0$ onward.

When $a+1<b$, replacing $(a,b)$ by $(a+1,b-1)$ strictly decreases the product. The reverse exchange concentrates all lengths above one into a single segment, producing the maximum. The same ratio comparison gives the strict concatenation inequality $w_{a+b}>w_aw_b$ for all positive integers $a,b$. It quantifies the probability change between resampling at the join and retaining the parent direction, while the integer state remains $1$ in both protocols.

<a id="mirror-arc-octant-sparse-reset-landau"></a>

**Can a prime-power series have a real singularity when the integer state stays fixed and resets occur only at sparse frames?** `MODEL` Take the [inherited all-$000$ area](#mirror-arc-octant-reset-prime-poles) $w_j=cj^{-2}+O(j^{-4})$ with $c=1/(9\pi)$, and put $w_0=1$. Fix an integer $d\ge2$. Reset to a uniform standard octant only after completing frames $R_k=2^{d^k}$, retaining the parent metric between resets. Let $P_n$ be the probability of retaining the specified address through frame $n$ under this rule. With $A_0=w_2$ and $A_k=P_{R_k}$ we have

$$
 A_k=A_0\prod_{j=1}^k w_{R_j-R_{j-1}},\qquad
 P_n=A_k w_{n-R_k}\quad(R_k\le n<R_{k+1}).
$$

`ARGUED` Set $t_*=1+2/(d-1)$. The real convergence boundary of $H(s)=\sum_n\Lambda(n)P_n n^{-s}$ is $s=-t_*$. The series has finite value there, and Landau's theorem for nonnegative coefficients makes this point singular. More precisely, for any integer $m\ge0$ the boundary series with extra factor $(\log n)^m$ converges exactly when $cd^m<1$. For example, at $d=2$ the boundary is $-3$. The function and its first four derivatives have finite limits from the right, and its fifth derivative tends to minus infinity.

Put $p=2d/(d-1)=1+t_*$. Each block factor is $cR_j^{-2}(1+O(R_{j-1}/R_j+R_j^{-2}))$. These relative errors are summable, and $\log R_j=d^j\log2$. Thus $A_k\sim C_d c^kR_k^{-p}$ for some $C_d>0$. At $s=-t$ it suffices to consider $t>1$ near $t_*>1$. On $[R_k,2R_k)$ the sum $\sum_{h\ge0}w_h$ is finite, so the contribution including the logarithmic factor is at most a constant times $A_k R_k^t(\log R_k)^{m+1}$.

On $[2R_k,R_{k+1})$ the ratio of $w_{n-R_k}$ to $n^{-2}$ has uniform positive lower and upper bounds. Write $X=R_{k+1}$. Partial summation using $\sum_{n\le u}\Lambda(n)=O(u)$ bounds the contribution by a constant times $A_k X^{t-1}(\log X)^m$. Restricting to $[X/2,3X/4]$ gives a positive lower bound of the same order by the prime number theorem for all sufficiently large $k$. At $t=t_*$ the latter part of the block is therefore comparable to $(cd^m)^k$, while the early part is summable because $R_k^{t_*-p}=R_k^{-1}$. Increasing $t$ slightly adds the factor $X^{t-t_*}$, forcing divergence even with $m=0$. Decreasing $t$ slightly gives convergence. The signs of the endpoint derivatives come from differentiating $n^{-s}$, and monotone convergence gives their right limits. This comparison varies the reset times with the gate, seed and prime-power sampling weights fixed.

<a id="mirror-arc-octant-spin-center-prime-powers"></a>

**Can a single prime-power readout see the positive spin return?** `MODEL` Use the [all-$000$ gate with inherited area $w_n$](#mirror-arc-octant-reset-prime-poles) and fix the signed left lift $u=(1-i-j-k)/2$ from the §38.18 gate table. In addition to the final integer state, the observation model retains the signed left product $u^n$. Hamilton multiplication gives $u^2=(-1-i-j-k)/2,\ u^3=-1$, so $u$ has order six. The central value $-1$ occurs at $n\equiv3\bmod6$ and $+1$ at $n\equiv0\bmod6$. This gives a discrete instance of the spin sign after one full turn and its restoration after two turns. The conjugation gate $q\mapsto u q\bar u$ alone leaves the sign of the lift undetermined. Replacing $u$ by $-u$ gives order three, so the signed reference must be specified. [Bilateral gate encoding](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` With $\Lambda(n)$ sampling on positive frames, the positive central reading vanishes because every positive multiple of six has both prime factors $2$ and $3$. The negative center receives only $n=3^j,\ j\ge1$. By $w_n=c n^{-2}+O(n^{-4})$, $c=1/(9\pi)$, its series equals $c\log3/(3^{s+2}-1)$ plus an error holomorphic on $\Re s>-4$. It has a simple pole of residue $c$ at $s=-2$.

With the two-factor Dirichlet convolution $(\Lambda*\Lambda)(n)=\sum_{h\mid n}\Lambda(h)\Lambda(n/h)$, the positive center first appears at $n=6$. Among $6\mid n$ the nonzero terms occur exactly at $n=2^a3^b$, $a,b\ge1$. The two ordered factorizations give weight $2\log2\log3$. The corresponding positive central series on $\Re s>-2$ is

$$
 \frac{2c\log2\log3}{(2^{s+2}-1)(3^{s+2}-1)}+E(s).
$$

The area remainder is bounded using a product of two convergent geometric series, so $E$ is holomorphic on $\Re s>-4$. The leading term at $s=-2$ is therefore $2c/(s+2)^2$. One prime-power factor detects the negative center and exactly two are needed for the positive center. The readout keeps the sign of the chosen lift. The register started at seed $1$ reads $1$ throughout.

<a id="mirror-arc-octant-sparse-natural-boundary"></a>

**Are the singularities from sparse resets confined to the real axis?** `MODEL` Use the [sparse reset model](#mirror-arc-octant-sparse-reset-landau). The integer seed stays at $1$, frames $R_k=2^{d^k}$ with integer $d\ge2$ are the resets, $H(s)=\sum_{n\ge1}\Lambda(n)P_n n^{-s}$, and $t_*=1+2/(d-1)$. The original series converges absolutely on the whole line $\Re s=-t_*$, yet this line is a natural boundary: there is no holomorphic continuation across any of its points.

`ARGUED` Choose an integer $m$ with $cd^m\ge1$, where $c=1/(9\pi)$. At $s=-t+i\tau$ let $D_k(t,\tau)$ be the finite contribution of block $k$ to $(-1)^mH^{(m)}(s)$, with factor $(\log n)^m$. Fix $\tau$ and let $t$ approach $t_*$ from below. Writing $R=R_k,\ X=R^d,\ A_k=P_R$, one obtains

$$
 D_k(t,\tau)=
 c A_k X^{t-1}(\log X)^m X^{-i\tau}
 \left(\frac{1}{t-1-i\tau}+o(1)\right).
$$

Here $o(1)$ is uniform for $t\in[t_*-\delta,t_*]$ with $0<\delta<1/(2(d-1))$. Indeed, the contribution of $[R,2R)$ divided by $A_kX^{t-1}(\log X)^m$ is bounded by a constant times $R^{d-(d-1)t}\log R$, uniformly tending to zero. On $[\epsilon X,X)$ with $0<\epsilon<1$ fixed, $w_{n-R}=c n^{-2}(1+o(1))$ and $\log n/\log X\to1$ uniformly. The prime number theorem gives convergence of the sums with abscissas $n/X$ and weights $\Lambda(n)/X$ to integration against length on this interval, uniformly for the compact family $y^{t-2-i\tau}$. On $[2R,\epsilon X)$ partial summation using $\sum_{n\le u}\Lambda(n)=O(u)$ bounds the absolute normalized contribution by $O(\epsilon^{t_*-\delta-1})$. Sending $\epsilon$ to zero gives $\int_0^1 y^{t-2-i\tau}\,dy$, the displayed coefficient.

Take $\tau=2\pi b/(d^j\log2)$ with $b\in\mathbb Z$ and $j\ge0$. For $k+1\ge j$ one has $X^{-i\tau}=1$. The leading coefficient has real part bounded strictly away from zero throughout the chosen $t$ interval. All sufficiently late block real parts thus have a uniform positive lower bound times $A_kX^{t-1}(\log X)^m$. At $t=t_*$ these quantities are comparable to $(cd^m)^k$. As $t\uparrow t_*$, Fatou's lemma applied to the nonnegative late block real parts sends the signed derivative's real part to positive infinity. The function has finite boundary value, but a holomorphic extension at this point would keep its derivative bounded. Such $\tau$ are dense, so every open disk centered on the line meets an obstruction. On this gate history changing the reset times alone produces this complex spectral boundary.

## Stopping in the 64-address tree

<a id="mirror-arc-octant-recursive-stop-budget"></a>

**If every $L=3\mapsto L'=0$ reset conserves its budget, must every branch end after finitely many frames?** `MODEL / ARGUED` Use the primitive vertex-sum quadtree of Quantum Geometry §30.7.3 and this chapter's [three-level address reset](#mirror-arc-octant-throat-address-reset). The experiment adds two assumptions to this finite-frame geometry, a single conserved budget and independent stopping at each frame. [Geometric subdivision in §30.7.3](https://github.com/the-omega-institute/trureturing-books/blob/e0fa824cf815d4315a0159c20b2ba1c3524b0fe2/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#L314) Each reached frame stops independently with probability $p\in(0,1)$ and records its current share. Otherwise it opens all $b=64$ child addresses. Split the parent share into $b$ nonnegative parts summing to that share, using the current geometry and previous records if desired. The root share is one. This samples all branches. Following a single selected address uses a different sampling law.

Let $U_n$ be the total share reaching generation $n$ without a prior stop, and $Z_n$ the number of such frames, with $U_0=Z_0=1$. Conditional on the records just before the generation-$n$ decisions, independent stopping and local conservation give $\mathbb E(U_{n+1}\mid\mathcal F_n)=(1-p)U_n$ and $\mathbb E(Z_{n+1}\mid\mathcal F_n)=b(1-p)Z_n$. Thus $\mathbb E U_n=(1-p)^n$ and $\mathbb E Z_n=[b(1-p)]^n$. The total $U_n$ decreases and its nonnegative limit has expectation zero. Almost surely the stopped finite histories together receive the full unit budget.

Starting from one frame, the probability of eventual extinction is the least fixed point of $f(t)=p+(1-p)t^b$ on $[0,1]$, since iteration of $f$ from zero gives the finite-generation extinction probabilities. Strict convexity and $f'(1)=b(1-p)$ give extinction probability one when $b(1-p)\le1$, and a probability strictly below one when $b(1-p)>1$. For instance at $p=1/2$ the expected outstanding budget is $2^{-n}$, the expected active frame count is $32^n$, and an infinite branch has positive probability of existing. The limiting outstanding part still has zero budget measure. Finite histories exhausting the budget and every reachable branch halting can therefore be tested by different statistics.

## Stopping times for a single sampled direction

Fix the same root direction throughout the gate history. The first rejected frame defines the stopping time whose tail sets the coefficients in the Dirichlet series.

<a id="mirror-arc-octant-sphere-gate-lifetime"></a>

**Sample one uniform direction on the root octant and follow its address. How long does the integer gate take to reject for the first time?** Keep the seed $1$ and the six-bit frame convention from the [gate-area experiment](#mirror-arc-gate-round-address-Landau). Ties on cell edges may be resolved arbitrarily. Read every frame from the same sampled direction and carry the integer quaternion into the next frame after success. Let $T$ be the first rejected frame, numbered from one, and $S_r=\Pr(T>r)$. For this sampling rule $\mathbb E T<\infty$ and $\mathbb E T^2=\infty$. Both statements concern frame counts.

First sample uniformly on the planar simplex $x+y+z=1$, with tail probability $S_r^{\rm pl}$. Let $h=(a,b,c)$ give the coordinate sums of the three integer columns of a parent cell. Digits $0,1,2,3$ update the heights to $(a,a+b,a+c),(a+b,b,b+c),(a+c,b+c,c),(b+c,c+a,a+b)$, respectively. Write $hD_w$ for the height row after a three-digit word $w$. Its planar area fraction relative to the parent is $2^kabc/\prod_i(hD_w)_i$, where $k$ counts central digits $3$. Starting from the root, the four updates preserve the triangle inequalities among the heights. At depth $n$ the largest-to-smallest height ratio is at most $n+1$. Each corner increases the ratio by at most one, and the central pair sums have ratio at most the preceding one. Edge sums in the integer recursion stay primitive. [Induction in §30.7](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#L330-L338)

At every surviving parent the rejected set $\mathcal F$ consists of the 32 frame words with an odd total number of digits $1,2$. When the least column is at corner $0$, normalize by its height and interchange corners $1,2$ if needed. The heights are then $(1,t,t+\delta)$ with $t\ge1,\ 0\le\delta\le1$. For each $w\in\mathcal F$ put $\ell=(0,1,1)D_w$. Three applications of the displayed updates give $\ell_i\ge1$ for each rejected word. Grouped by $k=0,1,2$, the sums of $2^k/\prod_i\ell_i$ are $793/450,10/9,62/225$, totaling $L=1417/450$. To reproduce them, start with $(0,1,1)$, visit the four children at each of three steps, retain the odd-mismatch leaves and sum the reciprocals of their height products weighted by $2^k$.

Each entry of $(1,0,\delta)D_w$ is at most $8$, since each update at most doubles the previous maximum. Hence $(hD_w)_i\le(t+8)\ell_i$ and $abc\ge t^2$. Planar rejection probability in the next frame is at least $Lt^2/(t+8)^3\ge L/(t+728)$ by $t\ge1$. When a smallest column is at corner $i=1$ or $2$, the word $iii$ itself rejects. Retaining the minimum $a$ three times increases the other heights $b,c$ to $b+3a,c+3a$. That word has probability $bc/((b+3a)(c+3a))\ge1/16$. After $r$ successful frames the digit depth is $3r$. Both cases give conditional rejection probability at least $L/(3r+729)$. It follows that

$$
S_r^{\rm pl}\le\prod_{j=0}^{r-1}\left(1-\frac L{3j+729}\right)
=O\!\left((r+1)^{-1417/1350}\right).
$$

The estimate uses $\log(1-u)\le-u$ and the harmonic sum. The area Jacobian of radial projection, $1/(\sqrt3\|x\|^3)$, is bounded above and below by positive constants on the original simplex. The round tail probability $S_r$ inherits the upper bound. The cell that continually selects $000$ always passes and has planar area fraction $(3r+1)^{-2}$. The lower Jacobian bound thus gives $S_r\ge c(3r+1)^{-2}$ for some $c>0$. The tail-sum formula yields finite $\mathbb E T^q$ for every $0<q<1417/1350$. The second moment $\mathbb E T^2=\sum_{r\ge0}(2r+1)S_r$ dominates a divergent harmonic sum. Since the preceding bright-and-accepted probability satisfies $S_r/2\le V_r\le S_r$, the series $\sum_r V_r64^{-rs}$ has a finite value at $s=0$ and its derivative tends to minus infinity along the positive real axis.

<a id="mirror-arc-admissible-octant-area-stopping-moments"></a>

**With parent-sphere area sampling, how many frames elapse before the first integer gate fails?** `MODEL` Draw one uniform direction in the first spherical octant and descend into the successive cells containing it. Each frame has three quaternary digits. Send their high and low bits to the inner and outer trigram, respectively, starting from the integer quaternion seed $1$. After any successful frame the state is still a signed coordinate unit. The $32$ admissible addresses have an even total number of digits $1,2$. Shared edges have zero area. Let $T$ be the index of the first failure, starting at one, and put $S_r=\Pr(T>r)$. [Ordered quadtree subdivision](https://github.com/the-omega-institute/trureturing-books/blob/75dadc00d8419d744a9886fa3eb49778157bf5f2/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L549-L565) · [Parity criterion for the integer register](ch03-s04-s11-composable-smoothing-windows.md)

First draw a point uniformly on the planar simplex $\sum x_i=1,\ x_i\ge0$. Write the three integer vertex rays of a parent as matrix columns and take their respective coordinate sums as the heights $h=(h_0,h_1,h_2)$. For a child matrix $D$ with columns $v_i$, normalizing each vertex by its height gives the ratio of child to parent triangle areas
$$
\frac{\det D\,h_0h_1h_2}{(h\cdot v_0)(h\cdot v_1)(h\cdot v_2)}.
$$
At the root all heights are equal. A corner choice gives $(a,a+b,a+c)$ up to permutation, and a central choice gives the three pairwise sums. These rules preserve the triangle inequalities between heights. If $M$ is the largest height, the second largest is at least $M/2$.

Every successful frame other than $000$ brings the ratio of largest to smallest height to at most $16$. In each of these other $31$ frames every column of the child matrix has at least two positive components. To retain an original coordinate-axis ray one must follow its unique corner child at every subdivision. This gives only $000,111,222$, of which $111,222$ fail. Starting from unit columns, addition at most doubles the maximum coordinate sum at each subdivision, so the sum in any frame column is at most eight. Each new height therefore lies in $[M/2,8M]$. The root and the end of every such successful frame both give starting points with height ratio at most $16$.

`ARGUED` From each starting point count consecutive $000$ frames and include the first subsequent frame of a different address in this run. If that last frame fails, stop. If it succeeds, start a new run. At each starting point the planar conditional probability of an immediate $111$ is $h_0h_2/((h_0+3h_1)(h_2+3h_1))\ge\delta=49^{-2}$. The probability of reaching run $i$ is thus at most $(1-\delta)^{i-1}$. The conditional probability that the first $k$ frames of a run are all $000$ is
$$
\frac{h_1h_2}{(h_1+3kh_0)(h_2+3kh_0)}\le\frac{16^2}{9k^2},\quad k\ge1 .
$$
The corner shear adds three times the same height at each frame. An infinite run has conditional probability zero. The run length $L_i$, including its last frame, satisfies $\Pr(L_i>x\mid\text{start and previous history})\le114/x^2$. For $x\ge2$ take $k=\lfloor x\rfloor\ge x/2$. For $0<x<2$ use the probability bound one.

Take $a_i=1/(i(i+1))$, whose sum is one. If $T>r$, some run actually reached must satisfy $L_i>ra_i$. Hence for $r\ge1$ the planar probabilities obey
$$
(1+3r)^{-2}\le\Pr(T>r)\le
\frac{114}{r^2}\sum_{i\ge1}(1-\delta)^{i-1}i^2(i+1)^2 .
$$
The lower bound comes from $r$ consecutive $000$ frames at the root. The density under radial projection to the sphere is proportional to $\|x\|^{-3}$, with $1/\sqrt3\le\|x\|\le1$. The two areas differ by bounded positive factors, so on the sphere $S_r$ has matching upper and lower bounds of order $r^{-2}$. The identity $\mathbb E[T^q]=\sum_{r\ge0}((r+1)^q-r^q)S_r$ gives finite positive moments precisely for $0<q<2$. Following a single sampled parent direction throughout retains the conditioning imposed by all previous addresses.

<a id="mirror-arc-spherical-gate-tail-coefficient"></a>

**Which spherical vertices contribute the leading probability of a long accepted history?** Use the [first-rejection experiment](#mirror-arc-admissible-octant-area-stopping-moments). Sample one uniform direction on the original octant. Let $T$ be the first rejected frame and $S_r=\Pr(T>r)$. Group consecutive $000$ frames with the following frame that ends their run. An entrance prefix $p$ is the empty root or any accepted history ending in a successful frame other than $000$. Let $B_p$ denote its integer column matrix in root coordinates and $a_p$ its first column. The tail has leading coefficient

$$
\lim_{r\to\infty}r^2 S_r
=C_\Omega=\sum_p\frac{|\det B_p|}{9\pi\|a_p\|^3}.
$$

**One fixed entrance.** Normalize each ray by its coordinate sum onto the root plane $x+y+z=1$. If the column heights are $\alpha,\beta,\gamma$, a further $k$ frames of $000$ increase the last two heights by $3k\alpha$. The resulting cell occupies fraction $|\det B_p|/(\alpha(\beta+3k\alpha)(\gamma+3k\alpha))$ of the root simplex. It shrinks to $x=a_p/\alpha$ as $k\to\infty$. The density of uniform spherical measure relative to normalized planar measure is $1/(\pi\|x\|^3)$, continuous and bounded above and below by positive constants on the simplex. Multiply by $k^2$ the unconditional probability of reaching entrance $p$ and then seeing at least $k$ consecutive $000$ frames. Its limit is the displayed summand. Frame $k+1$ after this entrance may also equal $000$. The closing frame increases the run length by one.

**Why can the entrance contributions be added?** In order of appearance let $Z_i$ be the run lengths, using zero for an unreached run. Then $T=\sum_i Z_i$ almost surely. For each of the 31 accepted frames other than $000$, every output column has at least two positive entries, giving the uniform bound on the ratio of entrance heights proved above. The conditional area formula and the bounded density ratio give a constant $M$ such that $\Pr(Z_i>x\mid\text{given entrance})\le M/(1+x)^2$ uniformly over the history. At each entrance immediate rejection has probability uniformly bounded below. Consequently the probability of reaching run $i$ is at most $q^{i-1}$ for some $q<1$. The possible entrances of run $i$ are disjoint and the conditional tail bound permits passage of the limit through their sum. Its coefficient is bounded by $Mq^{i-1}$.

First keep $N$ runs. At entrance $j$ each earlier $Z_i$ is known, so for $i<j$ the probability that both exceed $x$ is $O((1+x)^{-4})$. Fix $0<\eta<1$. If their sum exceeds $r$, one length exceeds $(1-\eta)r$ or at least two exceed $\eta r/N$. A single length exceeding $r$ suffices for the converse bound. Apply the two-run estimate and let $\eta\downarrow0$ to obtain the sum of the individual coefficients for fixed $N$. If the remaining lengths total more than $\eta r$, some $Z_{N+j}$ exceeds $\eta r/[j(j+1)]$. A union bound shows that $r^2$ times this probability is at most $M\eta^{-2}q^N\sum_{j\ge1}q^{j-1}j^2(j+1)^2$. Taking $N\to\infty$ to remove the remainder and then $\eta\downarrow0$ gives the formula.

The entrances ending at depths zero through three frames contribute approximately $0.035368,0.077469,0.037167,0.016589$, with partial sum approximately $0.166592$. For the area-weighted bright readout $V_r$, the largest cell solid angle at depth $3r$ tends to zero, so $r^2V_r\to P_\infty C_\Omega$. Writing $H(s)=\sum V_r64^{-rs}$ gives $H(0)-H(\sigma)\sim P_\infty C_\Omega(\log64)\sigma\log(1/\sigma)$ as $\sigma\downarrow0$. Put $t=\sigma\log64$. For $r\le1/t$ expand $1-e^{-tr}=tr+O((tr)^2)$. Above $1/t$ the $r^{-2}$ tail contributes $O(t)$. This yields the leading term, with positivity and limit comparison allowing $V_r$ in place of a constant times $r^{-2}$.

<a id="mirror-arc-conditioned-direction-atoms"></a>

**What does a detector see when it records only directions that still pass the gates?** Sample a single uniform direction $U$ on the original octant, use seed $1$ and keep following its address. Condition on all integer gates passing through frame $r$, written $T>r$. For any continuous angular response $f$,

$$
\lim_{r\to\infty}\mathbb E[f(U)\mid T>r]
=\frac{1}{C_\Omega}\sum_p
\frac{|\det B_p|}{9\pi\|a_p\|^3}\,
f\!\left(\frac{a_p}{\|a_p\|}\right).
$$

Here $p$ ranges over the empty prefix and accepted prefixes ending in a successful frame other than $000$, with $a_p=B_pe_1$. Contributions on the same ray add. Apply the [survival-tail coefficient argument](#mirror-arc-spherical-gate-tail-coefficient) to the nonnegative measure $f(U)d\Pr$ for $f\ge0$. At a fixed entrance the cell with at least $k$ more consecutive $000$ frames shrinks to $a_p/\|a_p\|$, multiplying that entrance's coefficient by the value of $f$ at this direction. The estimates for two long runs and for the remaining runs increase by at most the factor $\|f\|_\infty$. Apply this to the positive and negative parts of a general continuous $f$ and divide by $r^2\Pr(T>r)\to C_\Omega$.

At each finite $r$ the conditional law has a density with respect to spherical area. Its limiting law is concentrated on countably many integer rays, with convergence understood through continuous detector readings. The empty prefix contributes mass $1/(9\pi C_\Omega)$ at $e_1$. For a nonempty entrance the first column of its last frame uses a positive combination of at least two distinct parent columns. Those columns are nonnegative and linearly independent, so their combination cannot lie on a root coordinate axis. Thus the empty prefix gives the full mass at $e_1$, and the other two axes $e_2,e_3$ have zero singleton mass. At every finite frame the probability of sampling exactly $U=e_1$ is still zero. Point tests and finite-resolution observations can therefore be distinguished experimentally in the model.

Shrink the aperture with frame depth. Write $y=u_2/u_1,\ z=u_3/u_1$, taking $y+z=+\infty$ on $u_1=0$. Measure $y+z\le\lambda/r$ at fixed $\lambda\ge0$. The entire cell of $r$ consecutive $000$ frames in this chart is the triangle $y+z\le1/(3r)$, $y,z\ge0$. The spherical area density is $(1+y^2+z^2)^{-3/2}$, normalized by root solid angle $\pi/2$. For $0\le\lambda\le1/3$ almost every direction in the aperture passes. Address ties on a boundary ray can give a different gate result, and the boundary has spherical area zero. Rescaling area gives unconditional mass asymptotic to $\lambda^2/(\pi r^2)$ for $\lambda>0$ and zero for $\lambda=0$. A larger aperture contains the repeated-corner cell and eventually fits within any fixed closed cap around $e_1$. Apply the closed-set bound for weak convergence and then shrink the fixed cap to the point. This gives

$$
\lim_{r\to\infty}\Pr\!\left(y+z\le\lambda/r\mid T>r\right)
=\frac{\min(\lambda,1/3)^2}{\pi C_\Omega}.
$$

For instance, increasing the resolution parameter $\lambda$ from $1/6$ to $1/3$ quadruples the limiting count rate. Increasing it again to $1/2$ already yields the full limiting mass at $e_1$ under this scaling. This directional statistic depends jointly on gate selection and angular resolution.

<a id="mirror-arc-gate-tail-prime-power-window-error"></a>

**When the stopping tail is sampled at prime-power depths, is the geometric approximation precise enough for the prime-counting error bound?** In the [single-parent-direction protocol](#mirror-arc-spherical-gate-tail-coefficient) put $S_n=\Pr(T>n)$ and $C_\Omega=\lim n^2 S_n$. The von Mangoldt weight $\Lambda(n)$ equals $\log p$ at a prime power $p^k$ and zero elsewhere. To use $C_\Omega/n^2$ in a window $X<n\le2X$, first bound the cost of that substitution.

At the start of each run of corner frames $000$ the ratio of any two of the heights $h_0,h_1,h_2$ is at most $16$. Let $x_i$ be the three vertices normalized to the planar simplex. After $k$ corner frames the second and third vertices are $(3kh_0x_0+h_jx_j)/(3kh_0+h_j)$ for $j=1,2$. Both lie within $O(1/k)$ of $x_0$ uniformly. The normalized spherical density $J(x)=1/(\pi\|x\|^3)$ is positive, bounded and Lipschitz on the compact simplex. Replacing it by $J(x_0)$ throughout this corner cylinder incurs relative error $O(1/k)$. The exact planar conditional area $h_1h_2/((h_1+3kh_0)(h_2+3kh_0))$ also equals $h_1h_2/(9h_0^2k^2)$ times $1+O(1/k)$. Both estimates are uniform over starting cells.

Let $L_i$ be the length of run $i$, including its terminating frame, and set it to zero for an unreached run. Let $c_i$ be the contribution to $C_\Omega$ from all starts of run $i$. Taking $k=\lfloor x\rfloor$ for real $x\ge2$ gives $\Pr(L_i>x)=c_i x^{-2}(1+O(1/x))$ with $\sum_i c_i=C_\Omega$. Both the probability of reaching run $i$ and $c_i$ decay geometrically in $i$, by the planar lower bound on immediate failure at each start and bounded spherical density. Conditional on a full starting history the spherical tail is also uniformly $O(x^{-2})$. Thus the probability that distinct runs exceed thresholds $a,b\ge2$ is $O(a^{-2}b^{-2})$. Condition at the start of the later run, where the earlier length is already known.

`ARGUED` Take $N=\lceil A\log n\rceil$ with $A$ large enough that the probability of reaching run $N+1$ and $\sum_{i>N}c_i$ are both $O(n^{-4})$. Set $h=n^{1/3}$. If the sum of at most $N$ runs exceeds $n$ but the longest run is at most $n-Nh$, the longest is at least $n/N$ and some other run exceeds $h$. Summing over at most $N^2$ ordered pairs bounds the probability of this event by $O(N^4n^{-2}h^{-2})$. Conversely a run exceeding $n$ suffices for survival to $n$. Subtracting pairwise overlaps among the first $N$ such events costs $O(N^2n^{-4})$. Bound the total tail from below and above by the one-run sums at $n$ and $n-Nh$ with these errors. The leading terms at the two thresholds differ by $O(Nh/n^3)$. It follows that
$$
S_n=\frac{C_\Omega}{n^2}+O\!\left(n^{-8/3}\log^4 n\right).
$$

The book’s [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) [@thm-ou-ch03-imported-rh] supplies the hypothesis of Schoenfeld’s Theorem 10, which gives $\psi(x)=\sum_{n\le x}\Lambda(n)=x+O(\sqrt x\log^2 x)$. Apply partial summation with weight $n^{-2}$. The main integral is $\int_X^{2X}t^{-2}\,dt=1/(2X)$, and the endpoint and integrated errors are $O(X^{-3/2}\log^2 X)$. Substituting the geometric tail costs a further $O(X^{-5/3}\log^4 X)$ because the total prime-power weight in the window is $O(X)$. Consequently
$$
\sum_{X<n\le2X}\Lambda(n)S_n=\frac{C_\Omega}{2X}+O\!\left(X^{-3/2}\log^2 X\right).
$$
Depth here is an ordinary integer, and the weight applies to the spherical probability of surviving the entire address. The error comparison applies to this window and observation protocol.


The quantitative remainder also locates arithmetic poles for the actual survival sequence. Put $G(s)=\sum_{n\ge1}\Lambda(n)S_n n^{-s}$. On $\Re s>-1$ the logarithmic derivative of the Euler product gives
$$
G(s)=-C_\Omega\frac{\zeta'(s+2)}{\zeta(s+2)}+E(s).
$$
Since $\Lambda(n)\le\log n$, the geometric error makes the series for $E$ absolutely and locally uniformly convergent in $\Re s>-5/3$. Thus $G$ extends meromorphically there. The residue at $s=-1$ is $C_\Omega$, and each nontrivial zero $\rho$ gives residue $-C_\Omega\operatorname{ord}_\rho\zeta$ at $s=\rho-2$. Classical RH places all these shifted zeros at $\Re s=-3/2$, inside the region of analyticity of the remainder.

## Parent-sphere stopping and the one-sided prime-power window

<a id="mirror-arc-pure-gate-one-sided-prime-rh"></a>

**Can a one-sided calibration of a prime-power window still identify the critical line?** `ARGUED` Use the [quantitative geometric tail](#mirror-arc-gate-tail-prime-power-window-error) $S_n=\Pr(T>n)$, the chance that one uniformly sampled root-sphere direction passes the first $n$ integer gates. Write $C=C_\Omega>0$. Set $W(x)=\sum_{x<n\le2x}\Lambda(n)S_n$. The inputs are spherical area, divisibility and the prime-power weights. The survival law itself requires no spectral bright-port calibration.

The book's [classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) gives $W(x)=C/(2x)+O(x^{-3/2}\log^2x)$ by the [Chebyshev estimate for the geometric tail](#mirror-arc-gate-tail-prime-power-window-error). Conversely, either one-sided bound rules out zeros strictly to the right of the critical line. Precisely, take fixed $A>0$ and $X_0\ge2$ such that one of the following holds for every real $x\ge X_0$: $W(x)-C/(2x)\le Ax^{-3/2}\log^2 x$ or $W(x)-C/(2x)\ge-Ax^{-3/2}\log^2 x$. Keep the same side for every window. Finite measurements test this bound over their observed range.

Let $G(s)=\sum_{n\ge1}\Lambda(n)S_n n^{-s}$. The geometric error $S_n=Cn^{-2}+O(n^{-8/3}\log^4 n)$ as $n\to\infty$ gives $G(s)=-C\zeta'(s+2)/\zeta(s+2)+E(s)$, with $E$ holomorphic on $\Re s>-5/3$. Since $n$ enters the window exactly for $n/2\le x<n$, on $0<\Re w<1$ one has

$$
\int_0^\infty W(x)x^{w-1}\,dx=M(w)G(-w),\qquad M(w)=\frac{1-2^{-w}}w .
$$

The factor $M$ has no zeros on $\Re w>0$. At $w=1$ the principal term of $G(-w)$ is $C/(1-w)$. Since $M(1)=1/2$, the pole cancels against the tail transform of $C/(2x)$. Integrating $W$ over a finite initial interval gives an entire function because $W$ vanishes near zero. For real $1<w<3/2$, $\zeta(2-w)$ is nonzero, as follows from positivity of the alternating eta series for $0<u<1$ and $\zeta(u)=\eta(u)/(1-2^{1-u})$.

Choose the sign so that $F(x)=Ax^{-3/2}\log^2 x\pm(W(x)-C/(2x))$ is nonnegative for $x\ge X_0$. The preceding formula gives the tail Mellin transform a local holomorphic continuation at every real $0<w<3/2$. The envelope integral has its only possible pole at $w=3/2$. Positivity extends actual convergence throughout $\Re w<3/2$. Indeed, if its upper real abscissa is $\alpha<3/2$, at a real point just below $\alpha$ the Taylor coefficients are the nonnegative integrals $\int F(x)x^{w-1}(\log x)^j dx/j!$ over the tail. Holomorphy near $\alpha$ lets that Taylor series reach a point beyond $\alpha$, where monotone convergence now gives convergence of the original integral as well. This is the one-sided Landau argument for the stated observable.

Any nontrivial zero $\rho$ with $\Re\rho>1/2$ would give $w=2-\rho$ in $1<\Re w<3/2$. The logarithmic derivative has a nonremovable pole there, $E(-w)$ is holomorphic there, and $M(w)$ is nonzero. This contradicts holomorphy of the nonnegative tail transform in that region. Symmetry of the completed zeta function about $1/2$ places all nontrivial zeros on the line. The converse describes an observable characterization of the registered theorem.

## Conditional directions and frame residues

<a id="mirror-arc-surviving-angle-spin-three-residues"></a>

**If only the spherical direction and the current integer quaternion are recorded, can these identify the frame modulo three?** `ARGUED` In the [conditional direction law](#mirror-arc-conditioned-direction-atoms), sample the root direction once and condition on $T>r$. Write $Q_r$ for the signed quaternion after frame $r$. The address $312$ has columns $(3,2,3),(3,1,2),(2,1,1)$ and determinant two. Its first output is $Q_1=-j$. Every $000$ frame applies $R(Q)=uQ\bar u$ with $u=(1-i-j-k)/2$, $u^3=-1$ and $R^3$ the identity. Appending $000$ frames to this prefix cycles the outputs through $-j,-i,-k$. The mirror address $321$ gives $+j,+i,+k$. [Bilateral gate and bit conventions](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

**Reading the final state without the address.** End the prefix $p$ at the most recent frame other than $000$, taking the empty prefix if every frame has been $000$. Write $m=|p|$, let $q_p$ be the quaternion at that point, and set $x_p=B_pe_1/\|B_pe_1\|$. For $T>r$ the possibilities for $p$ are disjoint and exhaustive. With $p$ fixed the remaining $r-m$ frames are all $000$ and $Q_r=R^{r-m}(q_p)$. Multiplying that cell's unconditional probability by $r^2$ gives limit $c_p=|\det B_p|/(9\pi\|B_pe_1\|^3)$. All $c_p$ sum to $C_\Omega$. After normalization each discrete prefix probability converges pointwise to $c_p/C_\Omega$. The limits sum to one, yielding convergence of the prefix probabilities in total variation. For any fixed $p$ the cell shrinks to $x_p$. Thus along $r\equiv\ell\pmod3$ the conditional joint law of direction and final state converges weakly to

$$
\frac1{C_\Omega}\sum_p c_p\,\delta_{(x_p,\,R^{\ell-m}q_p)}.
$$

To distinguish the three limits by angle, one must account for every prefix leading to the target ray. The lab array lists the three corners in parent-vertex order $a,b,c$, followed by the center with ordered columns $(b+c,c+a,a+b)$. Use that array order for labels. Section 30.7 supplies the primitive edge sums and conforming subdivision. [Four ordered matrices in the lab](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561) Enumerate the 32 accepted three-digit addresses in this convention. Only $312$ has first column $(3,2,3)$. Any deeper entrance ends in one of the 31 accepted frames other than $000$. Each such relative matrix has at least two positive entries in its first column. The new first ray is therefore a strictly positive combination of at least two parent vertices and cannot equal a parent vertex. The target is already a vertex of the depth-three mesh. Subsequent conforming subdivisions retain it, and every cell containing it has it as a vertex. Thus no deeper entrance contributes the target. The same check singles out $321$ for $(3,3,2)$. This exclusion uses matching primitive edge sums on shared edges and the finite three-digit enumeration.

Let $x=(3,2,3)/\sqrt{22}$. Use a continuous angular response centered on $x$, for example $f_\epsilon(v)=\max(0,1-\|v-x\|/\epsilon)$, and record the gated indicators $\mathbf1_{Q_r=-j},\mathbf1_{Q_r=-i},\mathbf1_{Q_r=-k}$. First send $r$ to infinity through one residue class and then send $\epsilon$ to zero. At residues $1,2,0$ the respective channels $-j,-i,-k$ alone retain the positive reading $2/(9\pi\,22^{3/2}C_\Omega)$. This experiment uses conditional sampling, one angular aperture and the final quaternion. Its period comes from an integer conjugation gate. Converting the frame count to proper time requires a separate clock calibration.

## Three observer orientations in one angular aperture

<a id="mirror-arc-octant-three-view-angular-posterior"></a>

**When long executable paths pass the same angular aperture, can the final register identify the observer orientation?** `MODEL` Choose $k=0,1,2$ with equal probabilities and hold this orientation throughout the history. Draw the root direction independently from uniform spherical area once. Put $g(x,y,z)=(z,x,y)$ and read a local ray $v$ in orientation $k$ as the global ray $g^kv$. Start at integer seed $1$ and retain observations that still execute at frame $r$. Rotation symmetry makes the three survival probabilities equal. Center the aperture at $x=(3,2,3)/\sqrt{22}$ and give a direction $v$ click probability $\max(0,1-\|v-x\|/\epsilon)$, retaining only the binary click. [Conditional angular and signed-register limit](#mirror-arc-surviving-angle-spin-three-residues)

End the local prefix at the last frame other than $000$. Every subsequent frame is $000$. Conditional on survival, the limiting mass of a prefix is proportional to $|\det B|/\|Be_1\|^3$, and its direction concentrates on the first-column ray. Enumerate the 32 admitted one-frame words and retain those for which $g^kBe_1$ lies on the target ray. The register values below are the integer quaternions immediately after this frame in local wiring coordinates. <a id="mirror-arc-octant-aperture-entrance-determinants"></a>

| Orientation $k$ | Local entrance word | Absolute determinant of the entrance matrix | One-frame register |
|---|---|---|---|
| $0$ | $312$ | $2$ | $-j$ |
| $1$ | $303,\ 333$ | $4,\ 8$ | $1,\ 1$ |
| $2$ | $321$ | $2$ | $+j$ |

The local first-column rays are $(3,2,3),(2,3,3),(3,3,2)$ in the three orientations. Each is a first-frame mesh vertex. The last frame of any later entrance differs from $000$, so its relative first column contains at least two positive entries and cannot give a parent vertex. Conforming subdivision retains each old vertex in every incident child. Thus deeper entrances contribute no further atom at the target. The empty prefix gives a coordinate axis.

First send $r$ to infinity in any one fixed residue class modulo three, then let $\epsilon$ tend to zero. Given survival and a click, the orientation probabilities are $2/16,12/16,2/16$. With just the single binary aperture hit, always choosing orientation $1$ attains the optimal limiting success probability $3/4$. If the signed local register is also retained, each subsequent $000$ conjugation cycles the imaginary units, preserves their signs, and fixes scalar $1$. The three readings of a negative imaginary unit, scalar $1$, and a positive imaginary unit therefore distinguish orientations $0,1,2$, respectively, with conditional success tending to one. This experiment specifies both what the angular aperture discards and which extra integer channel is read.

<a id="mirror-arc-octant-unique-surviving-orientation"></a>

**If the root direction is sampled only once, how many fixed observer orientations can still execute a long address?** `MODEL` Use the [three cyclic orientation tests](#mirror-arc-octant-cyclic-gate-acceptance) in each frame. A successful gate preserves integer squared norm and hence coordinate-sum parity, so the odd-mismatch rejection rule applies at every frame from seed $1$. Let $S_r$ be the probability that one prescribed orientation executes all $r$ frames, $U_r$ the probability that all three fixed orientations do so, and $M_r$ the probability that at least one fixed orientation does so. Each frame passes in all three orientations or in only one. Thus the full-history intersection of any two orientation events is the triple intersection. Rotational symmetry and inclusion-exclusion give $M_r=3S_r-2U_r$. If an orientation may be chosen afresh in each frame, an executing choice always exists.

With the original root-sphere area measure one has the uniform estimate

$$
 U_r\le\left(1-\frac1{48\sqrt3}\right)^r .
$$

In any parent triangle choose a column $a$ of smallest coordinate sum and call the others $b,d$. Three successive corners retaining $a$ give one of the words $000,111,222$. It passes in just one orientation, so this whole child is excluded from $U$. Its boundary rays are $a,b+3a,d+3a$. No primitive reduction is needed in the edge sums. All parent determinants are powers of two. The root columns are independent modulo two. A corner step on independent columns preserves independence, while a central step gives three distinct nonzero vectors summing to zero. In that latter case each pair sums to the third, and every step again gives three distinct nonzero vectors. Any common prime divisor of a new column must divide the relevant determinant, while every new column has an odd coordinate. This induction also verifies that the actual primitive edge sums agree with the displayed column operations.

Intersect the rays with the plane $x+y+z=1$ and let $L_v$ be the coordinate sum of column $v$. The retained side fractions along the edges from $a$ toward $b,d$ are $L_b/(L_b+3L_a)$ and $L_d/(L_d+3L_a)$, each at least $1/4$. The planar area fraction is thus at least $1/16$. Radial projection of this plane to the unit sphere has area density proportional to $\|y\|^{-3}$. Throughout the positive simplex $1/\sqrt3\le\|y\|\le1$, giving an excluded spherical fraction of at least $1/(48\sqrt3)$ in the parent. Applying the bound inside every retained parent at each frame proves the estimate. Direct cell sums give $U_r$ about $0.25745433,0.05562076,0.01186731$ for the first three frames.

The [root-sphere survival law](#mirror-arc-conditioned-direction-atoms) $S_r\sim C_\Omega/r^2$ now gives $M_r\sim3C_\Omega/r^2$. Given that at least one fixed orientation executes the full address, the probability of a unique orientation is exactly $1-U_r/M_r$ and tends to one. An orientation here means a single axis choice retained over the full history.

<a id="mirror-arc-octant-orientation-tangent-cuts"></a>

**Can two binary cuts recover the three orientations using only angle?** `MODEL` In the [single-aperture three-view experiment](#mirror-arc-octant-three-view-angular-posterior), put $a=(3,2,3)$. In a common global frame let $u=(1,0,-1),\ v=(1,-3,1)$. These are perpendicular to one another and to $a$. For the actual spherical direction $z$ read $X=u\cdot z,\ Y=v\cdot z$. Converting local entrances to global words assigns $312$ to orientation $0$, $313,333$ to orientation $1$, and $310$ to orientation $2$.

At the target vertex the other two columns of each global cell have the following $(X,Y)$ values. The integer representatives are unnormalized, and normalization multiplies each pair by a positive number.

| Global cell | Edge pairs $(X,Y)$ | Signs of $Y-2X,Y+2X$ |
|---|---|---|
| $312$ | $(1,2),(1,0)$ | $-,+$ |
| $313$ | $(1,2),(-1,2)$ | $+,+$ |
| $333$ | $(-1,-4),(1,-4)$ | $-,-$ |
| $310$ | $(-1,0),(-1,2)$ | $+,-$ |

The signs apply to the cell interiors. Boundaries have zero area. Equal signs identify orientation $1$, and opposite signs give $0$ or $2$ according to the table. In the same experiment, taking the survival limit first and then narrowing the clicking aperture gives conditional success tending to one using angles alone. Pure corner steps after a fixed entrance stay inside their cell, while the remaining entrances contribute vanishing weight to this limiting click. All three orientations have positive conditional weight, so a single binary outcome cannot identify them all.

The two comparisons take signs along $v-2u$ and $v+2u$. Their Euclidean scalar product is $11-4\cdot2=3$ and each squared length is $19$, giving acute angle cosine $3/19$. Suppose the instrument retains only the signs from two fixed lines through the target. To separate $312$ from $313$ it must include their shared edge $Y=2X$. To separate $310$ from $313$ it must also include $Y=-2X$. Omitting either edge puts portions of the two adjacent open sectors into the same sign region. Both sides carry positive limiting weight. After a fixed entrance, the columns for $h$ successive $000$ frames are $a',b'+3h a',d'+3h a'$, where $a'$ represents the target vertex in the local orientation. Magnify the central projection on its tangent plane by $h$. The two edge endpoints converge to noncollinear vectors along the tangential projections of $b',d'$, and the spherical area density tends to a constant. Every interior open subsector therefore retains a positive fraction. Two perpendicular sign lines cannot realize both required boundaries. Reading the two orthogonal real values $X,Y$ allows both comparison signs to be computed and recovers the full table.

<a id="mirror-arc-octant-sharp-perpendicular-cut-error"></a>

**If two binary readouts must be perpendicular, what orientation error remains at the best alignment?** `MODEL` Use the [same tangent-plane aperture experiment](#mirror-arc-octant-orientation-tangent-cuts) and keep only the signs of two fixed lines through the target. In the conditional limit obtained by taking survival depth to infinity before shrinking the clicking aperture, the smallest error over all perpendicular placements and all decoders of their two signs is $3/88$. The corresponding success probability is $85/88$.

Magnify tangential displacements by the same scalar in the $(X,Y)$ coordinates. For entrance columns $a,b,d$, after $h$ pure corner frames the two boundary rays are $b+3h a,d+3h a$. Multiplying $X,Y$ of the unit direction by $3h\|a\|$ sends the two endpoints to the projections of $b,d$ in the limit. The global target column is $(3,2,3)$ for every entrance here, and the spherical area density becomes constant within each shrinking cell. The four tangent triangles for $312,313,333,310$ in the preceding table have areas $1,2,4,1$, respectively, proportional to their entrance masses $2,4,8,2$. Hence the four pieces together carry uniform planar density $1/8$ in this limit. Both triangles of areas $2,4$ represent orientation $1$.

Write the slopes of the cut lines in $(X,Y)$ as $p,-q$ with $p,q>0$. Physical orthonormal coordinates are $X/\sqrt2,Y/\sqrt{11}$, so perpendicularity requires $pq=11/2$. First suppose $p,q\ge2$, forcing both to be at most $11/4$. The right-hand sign region contains all of $312$ of area one, along with part of $313$ of area $\int_0^2(y/2-y/p)\,dy=1-2/p$. The left region similarly includes area $1-2/q$ from $313$. The upper and lower regions contain only orientation $1$. Choosing the largest class in each region therefore gives error area $2-2/p-2/q$. On $pq=11/2$, $2\le p\le11/4$, the sum $p+q$ is largest at the endpoints, so the minimum of that error area is $3/11$.

If $p<2$, then $q>11/4$. The left region alone contains all of $310$ of area one and a portion of $313$ of area $1-2/q>3/11$, forcing a larger error. Reflection covers $q<2$. For the horizontal and vertical axes, each upper quadrant contains two equal class areas of one, giving total error area two. The global minima occur at $(p,q)=(2,11/4)$ and $(11/4,2)$. Dividing $3/11$ by total area eight gives $3/88$. This error quantifies the joint restrictions of perpendicular cuts and threshold-only recording.

A single sign cut through the origin cannot even improve the optimal success probability $3/4$. The intersection of the upper central triangle with the reflection of the lower central triangle through the origin is $0\le Y\le2,\ |X|\le Y/4$, of area one. This triangle and its reflection belong to orientation $1$ and together form a centrally symmetric set of area two. Every half-plane through the origin consequently contains at least one unit of orientation-$1$ area. Each of the other two orientations has total area one. For either single-sign outcome, choosing orientation $1$ remains an optimal rule.

## Calibrating clocks in cyclic orbit classes

<a id="mirror-arc-octant-chair-orbit-clock-offsets"></a>

**How many clock offsets can a single total calibrate when the 64 gates are compared along the axis cycle?** `MODEL / ARGUED` Assign a real clock reading $t_w$ to each address at depth $r\ge1$. Record every oriented difference $t_{gw}-t_w$, the absolute readings at all fixed addresses and the unweighted total $\sum_w t_w$. Use the same axis cycle $g$ in every frame. On each quaternary digit of a spherical address it cycles the three corners and fixes the center. In the Chair44 comparison each frame is a triple of residues modulo four and $g$ cycles its coordinates. There are $64^r$ addresses in either experiment, with $F=1$ fixed address on the sphere and $F=4^r$ fixed addresses for Chair44. Each address counts once. [Multiframe address comparison](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7374401840)

The remaining addresses form $T=(64^r-F)/3$ triples. Any two clock assignments with equal edge readings differ by a constant on each orbit. At each fixed address this difference vanishes. Write $c_1,\ldots,c_T$ for the constants on the triples. The total supplies the single relation $3\sum_j c_j=0$. An absolute reading on each of $T-1$ distinct triples suffices to calibrate all the clocks. With two triples still uncalibrated one may add a constant on one and subtract it on the other. At depth one the sphere therefore needs 20 additional readings and Chair44 needs 19. At depth two the counts are 1364 and 1359. For a register storing clocks modulo three, shifting a whole triple leaves the total unchanged. Each triple now needs an absolute reference, giving 21 and 20 readings at depth one and 1365 and 1360 at depth two. The upstream graph calculation gives the general component-constant formula. [Fibers of graph observations](https://github.com/the-omega-institute/trureturing/blob/624b4fc9057975fc8ec7b665122ac4b61979111d/D5/S3/Combinatorics/Graph/Incidence/GraphObservationFiber.lean)

For real readings the error within one triple also has an exact norm. Write $e_i$ for its three clock errors, with mean $\bar e$ and indices modulo three. Expanding squares gives $\sum_i(e_{i+1}-e_i)^2=3\sum_i(e_i-\bar e)^2$. Thus the Euclidean norm of the edge-difference error is $\sqrt3$ times the norm of the mean-centered clock error. One implementation uses the book's paired zeros. Retain the complex phase $e^{i\gamma(t_{gw}-t_w)}$ at a positive ordinate $\gamma$. If every true edge difference has magnitude below $\pi/\gamma$, its signed value is the principal argument divided by $\gamma$. Pooling the pair into its real part gives the same reading on opposite clock differences. This clock experiment specifies which relative readings the observer can recover. [RH declaration used in this book](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

<a id="mirror-arc-octant-orbit-calibration-area-gain"></a>

**When the total clock reading is weighted by solid angle, which triple should be inferred from it?** `MODEL / COMPUTED` In the [one-frame real-clock experiment](#mirror-arc-octant-chair-orbit-clock-offsets), suppose the oriented differences, the clock at fixed address $333$ and the weighted total are exact. Use its mean $c_j$ to calibrate each triple. The axis cycle preserves spherical area, so the three addresses in any triple have equal areas. Write $m_j$ for the triple's fraction of the root octant's solid angle, and $M$ for the total mass of all triples. Measure each mean except $c_k$ directly, with arbitrary errors of absolute value at most $\epsilon$. Reading a single clock and converting it to the mean using the known differences has the same error.

`ARGUED` Subtracting the fixed address's contribution and the other weighted readings from the total, then dividing by $m_k$, yields worst-case absolute error $\epsilon(M-m_k)/m_k$ on $c_k$. Direct-reading errors of the same sign attain this bound. At fixed observed data, take all other true means to one end of their error intervals, then to the other end, adjusting $c_k$ to keep the total in each case. These two feasible assignments give the corresponding lower bound for every estimator. The triple of largest mass should therefore be inferred from the total. With equal weights per address, omitting any of the 21 triples gives error gain 20.

With root solid-angle weights the unique optimal triple is $300,311,322$. Its total mass is approximately $0.1010267391$, the mass of fixed address $333$ is approximately $0.02554533258$, and the error gain is approximately $8.64551242$. To reproduce the ranking, take the lexicographically first word from each triple and compute its three columns $a,b,c$ using the [ordered cell subdivision](#mirror-arc-octant-cyclic-gate-acceptance). The tangent of half its solid angle is $s=\det(a,b,c)/(\|a\|\|b\|\|c\|+(a\cdot b)\|c\|+(b\cdot c)\|a\|+(c\cdot a)\|b\|)$. Bound each integer square root $\sqrt n$ in the denominator between $10^{-12}\lfloor\sqrt{10^{24}n}\rfloor$ and that value plus $10^{-12}$, treating the product of three norms as the square root of one integer. Among the 21 representatives, $300$ gives $s>0.02645490$, and all other 20 give $s<0.02633405$. The mass of a triple is $12\arctan(s)/\pi$, strictly increasing in $s$. The error gain here depends on the weighting and on which total the observer retains.

## Three prime-power ports and the origin of the frame

<a id="mirror-arc-octant-spin-prime-three-character"></a>

**Which prime powers reach the three final quaternion states of one gate history?** `ARGUED` Start at integer seed $1$, request $312$ first, then request $000$ every frame. The first frame gives $-j$. Subsequent gates conjugate by $u=(1-i-j-k)/2$, cycling the outputs through $-j,-i,-k$ at frame indices $n\equiv1,2,0\pmod3$, respectively. Weight the specified cell by its original spherical area fraction $w_n$. The first columns are $a=(3,2,3),b=(3,1,2),d=(2,1,1)$. Frame $n$ has columns $a,b+3(n-1)a,d+3(n-1)a$, with determinant two. [Gate encoding and reflection](#mirror-arc-interleaved-octant-gate-domain)

The solid angle is $2\arctan(\det B/D)$, where $D$ sums the product of the three norms and each pairwise inner product times the remaining norm. Thus $D=36n^2\|a\|^3+O(n)$. Normalizing by the root area $\pi/2$ gives $w_n=cn^{-2}+O(n^{-3})$ with $c=2/(9\pi\,22^{3/2})$. Define $H_\ell(s)=\sum_{n\ge1,\ n\equiv\ell\pmod3}\Lambda(n)w_n n^{-s}$. The von Mangoldt weight is $\log p$ for $n=p^j,\ j\ge1$, and zero elsewhere. Write $z=s+2$ and let $\chi$ be the nonprincipal real character modulo three. Logarithmic differentiation of the Euler products on $\Re s>-1$ gives

$$
H_1+H_2=c\left(-\frac{\zeta'(z)}{\zeta(z)}-\frac{\log 3}{3^z-1}\right)+E_+(s),\qquad
H_1-H_2=-c\frac{L'(z,\chi)}{L(z,\chi)}+E_-(s).
$$

The errors $E_\pm$ are holomorphic on $\Re s>-2$ by the coefficient bound $O(n^{-3}\log n)$, giving meromorphic continuation there. At $s=-1$ the sum has residue $c$ and the difference is holomorphic since $L(1,\chi)=\sum_{j\ge0}(1/(3j+1)-1/(3j+2))>0$. Each positive port has residue $c/2$. A nontrivial zero of multiplicity $m$ gives the corresponding sum or difference residue $-cm$ at the translated point. The book's [classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) places the translated zeta zeros of the sum at $\Re s=-3/2$. For the difference the [separate frozen primitive Dirichlet zero result](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re_of_isPrimitive) places the translated $L$ zeros on the same line, since the nonprincipal character modulo three has conductor three.

The third port receives only frame indices $3^j$. Thus $H_0=c\log3/(3^{s+2}-1)+E_0(s)$, initially on $\Re s>-2$. The error is $\sum_{j\ge1}O(3^{-3j})3^{-js}$ and is holomorphic on $\Re s>-3$. On this domain the third port has poles at $-2+2\pi i k/\log3$ for $k\in\mathbb Z$, each with residue $c$. Enumerating actual prime powers on $10000<n\le20000$ and multiplying the port sums by $10000$ gives $0.00016878934,\ 0.00017258210,\ 0.00000001944$. The third port sees only $19683=3^9$. Prime-power weights were assigned to integer frame indices. The geometric weights come directly from the original vertex rays.

<a id="mirror-arc-octant-frame-origin-area-residual"></a>

**Can a change of frame origin turn the spherical area of a fixed gate history into an exact inverse square?** `ARGUED` Use the history $312$ followed by $000$ frames from the [three prime-power readings](#mirror-arc-octant-spin-prime-three-character). Let $w_n$ be the area of its frame-$n$ cell as a fraction of the root octant, and put $c=2/(9\pi\,22^{3/2})$. Among constant translations, only $t=n-26/33$ eliminates the cubic term. In that coordinate the area still has the expansion

$$
w_n/c=t^{-2}-\frac{5}{17424}t^{-4}+O(t^{-5}).
$$

Project from the sphere center to the tangent plane at the unit direction of $a=(3,2,3)$, using the point of tangency as origin. Write $A=a\cdot a=22$, $b=(3,1,2)$, $d=(2,1,1)$, and let $P$ project orthogonally onto $a^\perp$. Each ray through the sphere center cuts the plane in one point for this cell. Its three vertices map to $0,\ v_b/(n-\alpha),\ v_d/(n-\beta)$ with $v_x=Px/(3\sqrt A)$, $\alpha=1-a\cdot b/(3A)=49/66$, and $\beta=1-a\cdot d/(3A)=55/66$. These follow from the frame-$n$ columns $a,b+3(n-1)a,d+3(n-1)a$. The planar triangle area is proportional to $1/[(n-\alpha)(n-\beta)]$. Its cubic term determines the shift $\delta=(\alpha+\beta)/2$ uniquely. Setting $h=(\beta-\alpha)/2=1/22$ gives the translated denominator $t^2-h^2$.

To recover spherical area, multiply the planar area element by $(1+\|y\|^2)^{-3/2}$. The uniform area average of $\|y\|^2$ over the triangle with vertices $0,v_b,v_d$ is $(\|v_b\|^2+v_b\cdot v_d+\|v_d\|^2)/6$. The three inner products are $19/4356,11/4356,11/4356$, respectively. Since the two edges of the shrinking cell are $t^{-1}v_x+O(t^{-2})$, the spherical area element contributes $-41/17424$ to the relative second-order coefficient. The planar denominator contributes $h^2=36/17424$. Their sum gives the fourth-order coefficient displayed above. Direct evaluation of the solid-angle formula gives $t^4(w_n/c-t^{-2})$ about $-0.00028654044$ and $-0.00028695634$ at $n=100$ and $10000$, respectively. This test uses integer gates and spherical area. Reading the discrete frames as an observer's proper time requires a clock model.

## Berry poles and finite divisor products

<a id="mirror-arc-octant-berry-dark-port-poles"></a>

**Do two phase readings of the same Berry loop produce the same real pole under prime-power sampling?** `ARGUED` Close the [frame-$n$ spherical triangle of the fixed address](#mirror-arc-octant-frame-origin-area-residual) along its three short great-circle arcs. Choose the orientation for which the spin-$1/2$ Bargmann phase is the positive half solid angle $\phi_n=\pi w_n/4$. Here $w_n$ is the triangle area divided by the root octant area $\pi/2$. Model the readout with two equally weighted arms and a tunable reference phase. At quadrature read the normalized port difference $X_n=\sin\phi_n$. With zero reference phase read the dark-port probability $Y_n=(1-\cos\phi_n)/2$. Both readings use the same triangle and the same geometric phase. [Three-point Bargmann loop in Quantum Geometry §30.10](https://github.com/the-omega-institute/trureturing-books/blob/8b0b5f905ab602b1dfdc3934afa2cc6abe9530e5/books/quantum-geometry/en/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

The [fixed-address area law](#mirror-arc-octant-frame-origin-area-residual) $w_n=c n^{-2}+O(n^{-3})$ and the Taylor expansions at zero phase give
$$
 X_n=K_2 n^{-2}+O(n^{-3}),\quad Y_n=K_4 n^{-4}+O(n^{-5}),\qquad
 K_2=\frac{\pi c}{4}=\frac{1}{18\,22^{3/2}},\quad K_4=\frac{K_2^2}{4}.
$$
Set $Z_{2,n}=X_n,\ Z_{4,n}=Y_n$ and define $H_k(s)=\sum_{n\ge1}\Lambda(n) Z_{k,n}n^{-s}$ for $k=2,4$. On $\Re s>1-k$ the Euler product gives
$$
 H_k(s)=-K_k\frac{\zeta'(s+k)}{\zeta(s+k)}+E_k(s).
$$
The error series has terms bounded by a constant times $n^{-(\Re s+k+1)}\log n$, so $E_k$ is holomorphic on $\Re s>-k$. Both coefficient sequences are nonnegative in the chosen orientation. The Landau singularities on the real boundaries of convergence are $-1$ and $-3$, each a simple pole with residue $K_k$ in its respective series. Every nontrivial zero $\rho$ of multiplicity $m$ gives a pole at $s=\rho-k$ of residue $-m K_k$. The book's [frozen classical RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis) places these poles on $\Re s=-3/2$ and $-7/2$, respectively. The two displacements differ by two on the same loop because one instrument responds to first order and the other to second order in the small phase. Using frame number as the integer argument of $\Lambda$ specifies the arithmetic sampling.

<a id="mirror-arc-octant-berry-divisor-overlap"></a>

**Can a Berry readout identify coprimality from a finite product deficit?** `ARGUED` Fix either of the [two readings](#mirror-arc-octant-berry-dark-port-poles) and denote it by $Z_n$. Along $312$ followed by repeated $000$, each corner cell is a proper subtriangle of the preceding cell with strictly smaller area. The phase satisfies $0<\phi_n<\pi/2$, so both $X_n=\sin\phi_n$ and $Y_n=(1-\cos\phi_n)/2$ are positive and strictly decreasing. For a positive integer $N$ form the finite divisor product

$$
 P_Z(N)=\prod_{p^j\mid N,\ j\ge1}p^{Z_{p^j}},\qquad W_Z(N)=\log P_Z(N).
$$

The product ranges over primes $p$ and their positive powers dividing $N$, and $P_Z(1)=1$. It satisfies $P_Z(MN)\le P_Z(M)P_Z(N)$ with equality exactly when $M$ and $N$ are coprime.

Set $\Delta_Z=W_Z(M)+W_Z(N)-W_Z(MN)$. For each shared prime $p$ write $a=v_p(M),\ b=v_p(N)$. Then

$$
\begin{aligned}
 \Delta_Z&=\sum_{p\mid\gcd(M,N)}\log p\sum_{j=1}^{b}\bigl(Z_{p^j}-Z_{p^{a+j}}\bigr)\\
 &\ge\sum_{p\mid\gcd(M,N)}(\log p)(Z_p-Z_{p^2}).
\end{aligned}
$$

Separating prime factors gives the identity. Every term of the inner sum is positive. For $a,b\ge1$ that sum has its unique minimum at $a=b=1$, giving the equality condition for the lower bound as well. For $M=12,N=18$ the deficit equals $(\log2)(Z_2-Z_8)+(\log3)(Z_3-Z_{27})$. The quadrature reading gives about $0.00036678001$, and the dark port gives $2.65658\cdot10^{-8}$. When exactly one large prime $p$ is shared and its exponent on each side is one, the deficit for $Z_{k,n}$ is asymptotic to $K_k(\log p)/p^k$. Both instruments decide coprimality in exact arithmetic. The absolute resolution needed as $p$ grows depends on $k=2$ or $4$, respectively. The finite product criterion uses only monotonicity of the readings.

## Cell exits and the precision of angular readings

<a id="mirror-arc-central-frame-observation"></a>

**How far down one central address can two vertex rays resolve the frame?** `ARGUED` First identify the frame of the cell itself. The next example follows a fixed direction as it leaves a cell. Start with the standard basis rays, take three central children per frame (address $333$), and carry the root sphere metric. At $t=64^k$, the squared overlap of the unit rays $u_k,v_k$ at two distinct vertex labels is $F_k=((t-1)/(t+2))^2$. Let $A_k=\|\operatorname{proj}_{v_k^\perp}u_k\|=\sqrt{1-F_k}$. The parallel draft of Quantum Geometry §30.10 also analyzes the squared-overlap reading between adjacent frames. [Frame reset](#mirror-arc-octant-throat-address-reset) · [Central-path overlap and precision](https://github.com/the-omega-institute/trureturing-books/blob/de6711abf94c1bbe504a6004274c4333734dea7a/books/quantum-geometry/en/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md#L132-L134)

`MODEL` The observer knows that the true frame is $k$ or $k+1$, where $k\ge1$. The first two rows use one real-valued reading. The absolute error bound $2^{-b}$ applies to the chosen instrument's output, with $b$ a nonnegative integer. In the prefix comparison, the true frame is known to be among frames $1$ through $H$, with the same single-reading model. Each trial in the third row independently prepares the true frame's $u,v$ and measures $u$ with the two orthogonal projectors onto the line spanned by $v$ and its complement. A click marks the orthogonal-complement outcome, with probability $1-F$. The trial count is fixed in advance, and the decision may use independent randomness. [Absolute error model](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7376604699) · [Binary projection model](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7376688402)

| Reading and accuracy requirement | Minimum precision or fixed trial count |
| --- | --- |
| Read $F_k$ directly and decide correctly for every allowed error | $b=6k-1$ |
| Read $A_k$ directly and decide correctly for every allowed error | $b=3k$ |
| Record binary projection clicks and require success probability at least $19/20$ under each frame | $n_k=\lceil\log(19)/\log(F_{k+1}/F_k)\rceil$ |

`ARGUED` The first two rows guarantee a correct decision exactly when the true values are separated by more than $2^{1-b}$. Even if the closed error intervals touch at a single endpoint, they share an admissible reading. Write $q(t)=t(1-F_k)=(6+3/t)/(1+2/t)^2$, so $6(32/33)^2<q(t)<6$. Applying this bound to $\sqrt{q(t)}-\sqrt{q(64t)}/8$ gives $2<\sqrt t(A_k-A_{k+1})<4$, so an $A$ reading needs at least $3k$ bits, and that precision suffices. The same bound on $q$ gives $4<t(F_{k+1}-F_k)=q(t)-q(64t)/64<6$, so an $F$ reading needs $6k-1$ bits. Each sequence is monotone, so one reading distinguishes all frames in a longest initial run of $1+\lfloor(b+1)/6\rfloor$ and $1+\lfloor b/3\rfloor$ frames, respectively. Any subsequent processing of a noisy $F$ reading still gives the same distribution of outputs for a reading in the overlap. [Error intervals and sharp bounds](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7376604699)

`ARGUED` For the third row, let $a=F_k$ and $c=F_{k+1}$ be the probabilities of no click in an early-frame and a late-frame trial. For $n$ trials, the ratio of later-frame to earlier-frame probability for any record is at most $(c/a)^n$, attained by the record with no clicks. Weight each record by the conditional probability of choosing the later frame and sum. The later-frame success probability is at most $(c/a)^n$ times the earlier-frame error probability. Thus $19/20\le(c/a)^n/20$, which requires $n\ge n_k$.

`ARGUED` Let $z=\sqrt{c/a}-1=189t/((64t+2)(t-1))$. Since $\log(1+z)>z/(1+z)$, we have $(t+2)\log(1+z)>189t/(64t-1)>\log19$. The last inequality uses $\exp(189/64)>19$ from the replay below. Hence $n_k\le t/2+1$. Since $1-c<6/(64t)$, we have $1-c^{n_k}\le n_k(1-c)<(t/2+1)6/(64t)\le99/2048<1/20$. Choose the earlier frame if any click occurs. With no clicks, choose the later frame with probability $19/(20c^{n_k})$. This gives later-frame success $19/20$ and earlier-frame error $(19/20)(a/c)^{n_k}\le1/20$. Finally, $t\log(c/a)=2t\log(1+z)\to189/32$, so $n_k/64^k\to32\log(19)/189$. [Likelihood bound and attaining decision rule](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7376688402)

`CERT` At $x=189/64$, the rational sum of the first nine exponential terms $\sum_{j=0}^{8}x^j/j!$ exceeds $19$. The remaining terms are positive, so this certificate at one fixed input gives $\log 19<189/64$ for the preceding argument for every $k\ge1$. [Rational sum through degree eight](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7376688402)

`CERT` At $b=32$, the public replay checks the gaps of adjacent pairs 1 through 400 using rational arithmetic, covering all boundaries needed to decide these prefixes. The consecutive prefixes for direct readings of $F$ and $A$ contain six and eleven frames, respectively. [Spacing and initial run replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7376604699) · [Strict radical upper bound replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7376943329)

`CERT` For $(k,n)=(1,33),(2,2043)$, integer-power cross-multiplication verifies $(c/a)^{n-1}<19\le(c/a)^n$ and $c^n\ge19/20$. The two binary projection examples therefore require minimum fixed counts of 33 and 2,043 trials. [Adjacent integer powers and no-click probability replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7376688402)

<a id="mirror-arc-octant-linear-readout-exit"></a>

**Can the same linear reading correspond to two gate histories that leave a cell one frame apart?** `ARGUED` On the [tangent plane for the fixed gate history](#mirror-arc-octant-frame-origin-area-residual), write the central projection of a spherical direction as $y=\xi v_b+\eta v_d$. Consider directions inside the $312$ cell with $\xi,\eta>0$, away from frame boundaries. A direction remains inside the cell specified by $312$ followed by $n-1$ copies of $000$ at frame $n$ exactly when

$$
(n-\alpha)\xi+(n-\beta)\eta<1,\qquad
\alpha=49/66,\quad\beta=55/66.
$$

This is the intercept equation for the planar triangle in its two positive coordinates. Set $S=\xi+\eta$ and $q=\eta/S$. The last integer frame retaining that address is $\lfloor F\rfloor$, where $F=1/S+\alpha+(\beta-\alpha)q$. The boundary convention excludes integral $F$. After leaving this address a direction can enter another gate. The reading tests the first departure from the specified gate history.

For any integer $M\ge2$, fix $S=1/(M-26/33)$. Taking $q=1/4$ and $3/4$ gives $F=M-1/44$ and $M+1/44$, respectively. Both directions still occupy the specified cell at frame $M-1$. Only the second occupies it at frame $M$. Each spherical ray admits rational coordinates since multiplication by $\sqrt{22}$ gives the representative $a+(\xi Pb+\eta Pd)/3$. For example, at $M=8$ the common scalar reading is $33/238$, and the last frames retaining the address are $7$ and $8$. The example fixes the linear functional being read. It shows how the second angular coordinate can change an integer frame decision. To convert that difference into a clock difference one must specify how the paths are timed.

At a boundary, the last frame satisfying $n<F$ in the open triangle is $\lceil F\rceil-1$, and the last satisfying $n\le F$ in the closed cone is $\lfloor F\rfloor$. For integral $F$ these differ by one frame. Assignment of the ray to a particular address on a shared edge also depends on the tie rule.

The two directions admit a direct integer test. Set $D=33M-26$ and take representatives $r_-=2Da+(14,-9,-8)$ and $r_+=2Da+(12,-3,-10)$. In $B_n=[a,b+3(n-1)a,d+3(n-1)a]$, replace columns one, two and three in turn by $r_\pm$. The respective determinant triples are $(132(M-n)-3,33,11)$ and $(132(M-n)+3,11,33)$, with common denominator $\det B_n=2$. All six are positive at $M-1$. The first entries at $M$ are $-3,+3$, respectively, and both first entries are negative at $M+1$. A boundary control with $q=1/2$ gives the ray $2Da+(13,-6,-9)$ and the triple $(0,22,22)$ at frame $M$.

The first frame requesting a different three-digit address is one after the last retained frame. The [integer stopping frame $T$](#mirror-arc-octant-sphere-gate-lifetime) records the first divisibility rejection. In their last retained parent cells the rays have replacement determinants $(129,33,11)$ and $(3,11,33)$, respectively. Three edge-sum subdivisions in the lab's vertex order send the first to $003$ and the second to $221$. Under the seed-$1$ protocol the former has zero mismatched bit pairs and passes at $M$. The latter has three mismatches and is first rejected at $M+1$.

<a id="mirror-arc-octant-angular-readout-conditioning"></a>

**How many frame boundaries can one fixed linear reading decide?** `ARGUED` Work in the interior of the [same $312$ cell](#mirror-arc-octant-linear-readout-exit) with coordinates $(\xi,\eta)$. Write $\ell_n=(n-\alpha)\xi+(n-\beta)\eta$, with $\alpha=49/66,\ \beta=55/66$. For one prescribed frame $n\ge2$, a single linear reading $\ell_n$ and threshold $1$ suffice. Deciding membership at two distinct frames $m>n\ge2$ throughout the cell interior is impossible with any one fixed scalar linear reading, even with arbitrary subsequent decoding. Each boundary contains a segment inside the cell. If the reading's coefficient vector is not parallel to the boundary normal, a level line through an interior point of the segment gives the same reading on both sides. The two frame normals have determinant $(m-n)(\beta-\alpha)>0$, so a fixed reading can align with at most one of them.

Retaining two real values $x=\ell_n,\ y=\ell_m$ before thresholding recovers both angular coordinates. In particular,

$$
\eta=\frac{(n-\alpha)y-(m-\alpha)x}{(m-n)(\beta-\alpha)}.
$$

If each raw reading carries additive error of absolute size at most $\varepsilon$, the worst absolute error in $\eta$ is $G_{n,m}\varepsilon$, where $G_{n,m}=(m+n-2\alpha)/[(m-n)(\beta-\alpha)]$. Equal errors with opposite signs attain the bound. Adjacent readings $m=n+1$ have gain growing linearly with $n$. Spacing them at $m=2n$ gives gain $33-22\alpha/n$, always below $33$. For $(n,m)=(8,9)$ and $(8,16)$ the gains are $512/3$ and $743/24$, respectively. Both comparisons assume the same absolute precision in the raw readings. Here the readout and the frame spacing determine error amplification. Physical clock comparisons along equal-budget paths require independent timing data.

Two perpendicular directions also read these angular coordinates. Since $v_d\cdot(v_b-v_d)=0$, the expansion $y=S v_d+\xi(v_b-v_d)$ is an orthogonal decomposition in the tangent plane. The projections along $(1,0,-1)/\sqrt2$ and $(1,-3,1)/\sqrt{11}$ are $(\sqrt{11}/66)S$ and $(\sqrt{8}/66)\xi$, respectively. Thus the common $S$ in the preceding experiment gives the same first orthogonal projection. Adding the second recovers $\ell_n=(n-\beta)S+(\beta-\alpha)\xi$ for any prescribed frame.
