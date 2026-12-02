# G.12.1 Prime-Shell Calibration and Native Readings of Waist Spins

## Can random inputs recover the same terminal angle?

Consider another equal-length pair of waist paths whose endpoints can be aligned. Relative to their common normal, the one-turn and two-turn paths have unit spins $(745+144i)/\sqrt{575761}$ and $(756+65i)/\sqrt{575761}$. Write either spin as $e^{i\alpha}$. For an odd prime $p$, draw $x$ uniformly from the rational unit quaternions of reduced denominator exactly $p$. Multiply $x$ on the left by the path spin and apply the same labelled native bilateral gate. On the resulting state, take its squared inner products with $(1,1,1,1)/2$ and $(1,-1,1,1)/2$. Let $M$ be the expected product of those two readings. [Calibration of the two waist paths](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7322491856)

The fourth-moment deviation of this shell is $\delta_p=\mathbb E\sum_i x_i^4-1/2$. The degree-four harmonic theta series of the four-square lattice and the weight-six newform $\eta(2z)^{12}=\sum_{n\ge1}a_n e^{2\pi inz}$ give $\delta_p=(a_p^2-p^5-p^4)/(2p^5(p+1))$. At $p=3$ the shell has 96 points and direct summation gives $\delta_3=-5/54$. Independent coordinate sign changes cancel the odd monomials. Evaluating the remaining quartic at each pair of gate addresses gives $M=1/16+(\delta_p/16)\sigma\sin(4\alpha)$. Of the 64 gates, 32 have $\sigma=0$, 16 have $+1$, and 16 have $-1$. [Fourth-moment calculation and finite gate enumeration](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7322986093)

At a gate with known $\sigma\delta_p\ne0$, the calibration gives $Y=(16M-1)/(\sigma\delta_p)=\sin(4\alpha)$. If the phase comes from a known rational squared radius, how stably can $Y$ alone recover $X=\cos(4\alpha)$? Fix $N\in\mathbb Q_{>0}$. For $a,b\in\mathbb Q$ with $a^2+b^2=N$, write $X+iY=(a+ib)^4/N^2$. The integer numerators of both path spins above have $N=575761$. Let $E_N$ consist of all $Y$ attained on this phase shell.

::: {.theorem #thm-ou-shell-single-calibration title="Exact decoding and a mirror limit from one calibration" lean="D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.mirror_sequence D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous"}
At every shell point $X\ne0$, and a sequence of rational points on the same shell has readings tending to $Y$ and horizontal components tending to $-X$. There exists a function $f:\mathbb R\to\mathbb R$ with $f(Y)=X$ for every phase on the shell. Every such exact decoder is discontinuous at every point of $E_N$ relative to $E_N$.
:::

::: proof
Two unit phases with the same vertical coordinate have horizontal coordinates equal or opposite. If two rational inputs on the shell gave reflected fourth phases, the product of the two original rational inputs, divided by $N$, would have a rational coordinate whose square is $1/2$. The irrationality of $\sqrt2$ excludes this, so each attained reading determines one horizontal component. Apply rational Cayley rotations tending to a turn of $\pi/4$ to $a-ib$. The normalized fourth phases of these shell points tend to $-X+iY$. Since $X\ne0$, the decoder cannot be continuous relative to the attained readings. The full proof is checked by the Lean kernel.
:::

With a positive-sign gate and known $\delta_p\ne0$, the first reading determines $\sin(4\alpha)$. If the instrument can replay the relative spin $e^{i\beta}=(180+19i)/181$, a second reading gives $\sin(4\alpha+4\beta)$. Since $\sin(4\beta)=438293520/1073283121\ne0$, these two values also determine $\cos(4\alpha)$. For the recovered unit vectors $v=(\cos4\alpha,\sin4\alpha)$, the fidelity is $(1+v_1\cdot v_2)/2=(32039/32761)^2$. Direct transport of a common transverse reference line gives the same squared line fidelity at the endpoint. [Rational phase recovery](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7323116393) · [Direct reference-line calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7322331470)

Beyond the plane of the common normal, one can transport all four coordinate axes as probes. For a unit quaternion $q$, put $T(q)=\sum_{e\in\{1,i,j,k\}}(qe)^{\otimes4}$. This fourth tensor loses the signs and order of the individual axes. How much of the ambiguity can a second known right mounting remove?

::: {.theorem #thm-ou-waist-quaternion-quartic-frame title="Fourth-frame distances with one and two mountings" lean="D5/S3/Geometry/UnitQuaternions/QuaternionQuarticFrame.quartic_frame_law"}
For unit quaternions $q,r$, write $s=\bar q r$, $P(s)=\sum_{j=0}^{3}s_j^4$, $h=2-2\max_j|s_j|$, $k=2-2|s_0|$, and $t=s_0^2$. The one-view squared distance $A=\|T(q)-T(r)\|_F^2=8(1-P(s))$ satisfies $6h\le A\le16h$. The tensors agree exactly when $s\in\{\pm1,\pm i,\pm j,\pm k\}$. With $u=(1+2i+2j)/3$ put $B=A+\|T(qu)-T(ru)\|_F^2$. Then
$$
B=8\bigl(2-P(s)-P(\bar u s u)\bigr),\qquad
\frac89(1-t)(1+35t)\le B\le16(1-t^2)-\frac{16}{3}(1-t)^2 .
$$
Moreover $\tfrac49k\le B\le32k$, and $B=0$ exactly when $r=\pm q$.
:::

::: proof
Each orthonormal frame has squared tensor norm $4$. Its tensor inner product with the other frame sums the fourth powers of all cross-frame inner products. This sum is $4P(s)$ because each column of the relative left multiplication is a signed permutation of the coordinates of $s$. This gives the single distance and its eight indistinguishable signed axes. The second mounting replaces the relative quaternion by $\bar u s u$. The displayed lower bound is positive for $t<1$, leaving only the two central signs with identical readings. The full proof is checked by the Lean kernel.
:::

For the two planar spins above, substitution gives $s=(180-19i)/181$ and the single-view tensor distance $\sqrt A=13680/32761$. This Frobenius distance and the preceding endpoint line fidelity describe two different readouts. [Rational paths and tensor calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7324282167)

For the routes with relative rotor $s=(180-19i)/181$, three fourth-moment settings also handle an unknown probe orientation. For each $p=3,7,23$, sample a primitive integer four-vector $u$ uniformly from $\sum_j u_j^2=p^2$ and normalize it to $u/p$. Mix the three shells with respective weights $754236511551/17682836251648$, $385935635950571/1060970175098880$ and $629780348455249/1060970175098880$. Use the incoming Hopf coordinates as the baseline $(X,W)$. Undo the first route's full transverse phase in both outputs, so its transverse multiplier is $1$. The routes preserve $X$ on each sample and carry transverse components $W$ and $s^2 W$. Now apply a native bilateral gate $(h,k)$, pulling the same probe $n$ back to $\bar h n k$. Let $P_{abc}(n)$ be the largest absolute difference in scalar fourth moments over three addresses $a,b,c$. Quarter-turn symmetry cancels the directional terms of weights one, two and three, leaving transverse moment $\mathbb E W^4=-175392442826/3574557718839$. `ARGUED` If $L$ is the $j$ component plus $i$ times the $k$ component of $\bar h n k$, the signed single-gate contrast is $(\mathbb E W^4/8)\operatorname{Re}[(s^8-1)\bar L^4]$ in this baseline. Its absolute value supplies the calibration below. The frozen theorem starts with the gate scores multiplied by that factor. [Physical calibration on the three shells](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7325190559)

::: {.theorem #thm-ou-three-native-quartic-margin title="Optimal three-gate fourth-moment margin for an unknown common direction" lean="D5/S3/Geometry/UnitQuaternions/NativeQuarticMargin.triple_margin D5/S3/Geometry/UnitQuaternions/NativeQuarticMargin.pair_blind"}
Put $Q=\|n\|^2$ and $g_0=535423030043077792576800/1046952471862851297731608003$. Write $S_{abc}(n)$ for the maximum of the three calibrated absolute gate scores. For any three addresses there is a nonzero real direction with $S_{abc}(n)\le g_0Q^2$. The inequality $S_{abc}(n)\ge g_0Q^2$ holds in every real direction exactly when the three transverse linear-form classes, modulo quarter turns, are $\{-x+iz,-y,-x-iz\}$ or $\{-x+iy,-z,-x-iy\}$, where $n=(x,y,z)$. Exactly $256$ unordered address triples attain the bound. For any two addresses, some nonzero integral direction makes both gate scores vanish.
:::

::: proof
Each winning family contains a conjugate pair and an axis. Their fourth-degree forms give the homogeneous lower bound in every direction. Every remaining class triple has an integer direction giving a strict upper witness. Each of the two families offers $4\cdot8\cdot4$ address choices. For two addresses, a linear zero factor gives an integral plane for each score; the two planes through the origin have a common nonzero integral direction. The two frozen statements verify the optimal bound on the calibrated gate scores and the common blind direction for two gates. The full proof is checked by the Lean kernel.
:::

## Paired order differences at a fixed relative spin

Fix the relative rotor $s=(180-19i)/181$ and compare the two operation orders at one address with a shared input. Choose the left and right gate rotors $h,k$ from the eight Hurwitz half-units of positive real part. For $g=(h,k)$, write $G_g(x)=hx\bar k$ and $H(x)=xi\bar x$. The squared chord between the two orders is $C_g(x)=\|H(G_g(x))-G_g(H(x))\|^2$. [Shared inputs and physical readings on the two routes](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7326479938)

::: {.theorem #thm-ou-paired-hopf-native-support title="Exact closed interval of a single-address order contrast" lean="D5/S3/Geometry/UnitQuaternions/PairedHopfSupport.paired_range"}
For a fixed address, the values of $D_g(x)=C_g(sx)-C_g(x)$ over all unit spins $x$ form the closed interval $[-b_g,b_g]$. With $a=\bar k h$, its half-width is $b_g=(76/181)\sqrt{a_j^2+a_k^2}$. The half-widths $0,76/(181\sqrt2),76/181$ occur at $16,32,16$ addresses, respectively.
:::

::: proof
Set $t=\bar i\bar k i k$. Unitary multiplication preserves chords, giving $D_g(x)=-2\langle\bar s a s-a,xt\bar x\rangle$. The first vector has length $(38/181)\sqrt{a_j^2+a_k^2}$, and the pure unit pointer in the second slot covers the entire two-sphere as $x$ varies. Its scalar projection attains both endpoints and every intermediate value. Classifying the axes and signs of the two gate rotors gives the three multiplicities. The full proof is checked by the Lean kernel.
:::

The same two routes, a shared input and the fixed relative rotor $s=(180-19i)/181$ also give an inverse problem for the input spin. Choose four addresses that read the two coordinates of each of two columns, retaining the signs of the order differences. After removing their common scale $76/181$ and the known orthogonal row frame, the readings give the $j,k$ plane block $B$ of the rotation induced by the input spin $q$. The precision of reconstruction depends on which spins this plane block distinguishes. [Four physical address readings](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7326720251)

::: {.theorem #thm-ou-paired-square-plane-block title="Sign ambiguity and inverse error of a plane rotation block" lean="D5/S3/Geometry/UnitQuaternions/PairedComplexSquareInverse.plane_block_law"}
Write $q=a+bi+cj+dk$ and put $z=a+bi$, $w=c+di$. The plane block gives
$$
z^2=\tfrac12[B_{11}+B_{22}+i(B_{21}-B_{12})],\qquad
w^2=\tfrac12[B_{11}-B_{22}+i(B_{21}+B_{12})].
$$
A pair $Z,W$ of right-hand sides is attainable exactly when $|Z|+|W|=1$. The preimage consists of the independent square-root sign choices. It contains four spins in general and two when either component vanishes. For two spins let $d$ be the quotient chord distance, obtained by taking the shorter signed chord in each complex coordinate and summing the two squared lengths before taking the square root. Write $\Delta=\|B-B'\|_F$. Globally $d^2\le\Delta\le 2\sqrt2\,d$, and the optimal inverse Hölder exponent is $1/2$. If both complex moduli of both spins are at least $m$, where $0<m\le1/\sqrt2$, then $d\le\Delta/(2m)$ with attainable constant.
:::

::: proof
Substituting the plane coordinates of $qj\bar q$ and $qk\bar q$ gives the two square identities. Each square leaves an independent sign choice. Moreover $\Delta^2=2(|z^2-z'^2|^2+|w^2-w'^2|^2)$. Factor $|z^2-z'^2|$ as $|z-z'|\,|z+z'|$, and likewise for $w$. In the interior the larger factor is at least $\sqrt2\,m$. Choose the same $z=\sqrt{1-m^2}$ for both spins and use $m,im$ for their other components. This attains the interior bound. Letting $m$ tend to zero in the same example gives the global restriction on the inverse exponent. [Plane-block inversion and error calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7326781850) The full proof is checked by the Lean kernel.
:::

In rotation space the plane block leaves the candidate set $\{X,JXJ\}$, where $J$ is the half-turn about the first coordinate axis. Apply a native gate word to the same input and read the block again. If $A,B$ are the rotations composed in time order on the two sides, the second reading gives the candidate set at $AXB^{-1}$. `ARGUED` The plane-block calculation gives this candidate set for continuous rotations. The frozen statements below compare sets of bijections of the three-dimensional coordinate space and count native gate words. [Physical calibration of the two four-reading experiments](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327103405)

::: {.theorem #thm-ou-native-two-frame-order title="When the second frame removes the plane-block ambiguity" lean="D5/S3/Geometry/UnitQuaternions/TwoFrameIntertwiner.native_ambiguity D5/S3/Geometry/UnitQuaternions/TwoFrameIntertwiner.native_word_counts"}
Put $U=A^{-1}JAJ$ and $V=B^{-1}JBJ$. In the frozen statement $X,Y$ belong to $\mathrm{Equiv.Perm}(\mathrm{Axis})$, where $\mathrm{Axis}=\mathbb R^3$ is the set of real coordinate triples. The prescribed single-frame candidates of $X$ are $\{X,JXJ\}$. They give identical candidate sets in both frames exactly when $Y=X$, or when $Y=JXJ$ and $UX=XV$. If both single-side words return the unoriented first axis to itself, all the initial ambiguities survive. If exactly one side returns, the joint readings determine the rotation uniquely. For one register let $m_n$ count the length-$n$ words that return the axis. Then $3m_n=8^n+2(-4)^n$. The two registers vary independently, so at length two there are $1024,2048,1024$ bilateral words with two, one and zero returns, respectively.
:::

::: proof
Transport $JXJ$ and $X$ to the second frame and cancel the invertible factors to obtain $UX=XV$. A returning side gives the identity operator, while a moving side gives a nontrivial half-turn. The intertwining equality cannot hold with exactly one return. At each step four addresses send an unoriented coordinate axis to each of the other two axes. Iterating these three state counts gives the return formula. The full proof is checked by the Lean kernel.
:::

## Recovering the relative rotation from native readings

Fix the gate address $g$. On each route, apply both operation orders to that route's input and measure the squared chord between their outputs. The two route inputs are $x$ and $sx$, giving the signed difference $D=C_g(sx)-C_g(x)$. For a relative rotor $s=s_0+u$, gate direction $\alpha=\operatorname{Im}(\bar k h)$ and rotated pointer $p$, write $R=\operatorname{Ad}_{\bar s}$. The difference is $D=-2p^\mathsf{T}(R-I)\alpha$. Its reachable half-width is $b_g=4|u\times\alpha|$. The common inputs $1,h_0,\bar h_0$, with $h_0=(1+i+j+k)/2$, turn the address pointer through an orthonormal basis. Their three squared differences therefore sum to $b_g^2$. [Three calibrated inputs](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327355737)

To estimate the axis tensor $uu^\mathsf{T}$, use the squared widths $q_g=b_g^2/16$ with the physical lengths of the gate directions. Measure the three coordinate directions once each and each of the four body diagonals twice. For a second rotor with imaginary part $v$, put $H=uu^\mathsf{T}-vv^\mathsf{T}$. Expanding $q_g(u)-q_g(v)=|\alpha|^2\operatorname{tr}H-\alpha^\mathsf{T}H\alpha$ over the eleven observations gives
$$
\mathbb E(\Delta q_g)^2=\frac{\|H\|_F^2+3(\operatorname{tr}H)^2}{11}.
$$
The least squared separation per unit $\|H\|_F^2$ is $1/11$, attained by equal nonzero rotor angles around different axes. For any allocation with total masses $a,d$ on the axes and diagonals, averaging over the three traceless diagonal differences and the three coordinate shears bounds this minimum above by $\min(a/3,d/8)\le1/11$. Equality forces $a=3/11,d=8/11$. Eleven is the smallest equal-weight budget attaining this optimum. Reading the three inputs individually costs 33 paired differences. [Optimal squared-width measurements](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327535687)

Keeping the signs lets two complete rows determine $R$. Probe each of the first two rows on the three coordinate axes and take their oriented cross product for the third row. Among fixed experiments using the three coordinate pointers, five scalar settings cannot distinguish all rotations. Group the five settings by the fixed pointer $p=e_j$. For a known nonzero gate direction $\alpha$, the relation $D=-2p^\mathsf T(R-I)\alpha$ gives the calibrated value $p\cdot\alpha-D/2=p^\mathsf T R\alpha$. Thus the gate direction probes row $j$ of $R$. Order the groups by size and retain their original row labels. The second group has at most two directions and the third at most one. Choose the row of the second group perpendicular to its directions. Choose the row of the third group perpendicular to its direction, if present, and to the chosen row. Take both rows of unit length, and complete them to a positively oriented frame in the original row order. Flipping those two rows together gives a different rotation with all five readings unchanged. For rotations $R,S$ and the two-row projection $P$, the squared ratio $\|P(R-S)\|_F^2/\|R-S\|_F^2$ lies between $1/2$ and $1$ whenever $R\ne S$, since $(R-S)(R-S)^\mathsf T$ is a scalar multiple of the projection perpendicular to the relative rotation axis. Both endpoints occur. Thus the calibrated two-row reconstruction has sharp inverse factor $\sqrt2$ for Frobenius distance. The rotor retains its common sign ambiguity. [Signed native-gate designs](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327640147)
