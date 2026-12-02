# Reunion readings of a local clock field

## Finite resolution of a local clock from six reunion readings {#clock-field-six-reunion-readings}

<a id="finite-resolution-of-a-local-clock-from-six-reunion-readings"></a>

<a id="ou-c7-mirror-clock-einstein-hessian"></a>

**What does the sum of the two opposite orders of a right turn measure?** `MODEL` Consider the wider family of stationary spacetimes $g=\Omega(\mathbf x)^2\eta$, where $\eta$ is Minkowski and $\Omega>0$ is three times continuously differentiable. Use one marked optical Cartesian chart. Calibrate at the starting point $p$ by its stationary clock and set $f(\mathbf x)=\Omega(\mathbf x)/\Omega(p)$. Use the schedules of the [right-turn comparison](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-einstein-right-turn-clock-slice), with $R$ measured in the fixed optical chart. Divide each elapsed proper time by $\Omega(p)T\sqrt{1-v^2/c^2}$ to obtain the route average $M=\int_0^1 f(\mathbf x(u))du$, with $u=t/T$. For orthogonal unit vectors $e,j$, the direct route is $\mathbf x_D=p+Ru(e+j)$. The folded routes start along $e$ and $j$, respectively. With $w=e-j$ and $m(u)=\min(u,1-u)$ their coordinates are $\mathbf x_\pm=\mathbf x_D\pm R m(u)w$.

`ARGUED` From the three reunion clocks form the half-difference $O=(M_+-M_-)/2$ and the mean folded reading minus the direct reading $E=(M_++M_-)/2-M_D$. Expand on either side of the direct route in direction $w$. Since $\int_0^1m\,du=1/4$ and $\int_0^1m^2\,du=1/12$, this gives

$$
O=\tfrac R4\,df_p(w)+O(R^2),\qquad E=\tfrac{R^2}{24}\,\nabla^2 f_p(w,w)+O(R^3).
$$

Here $\nabla^2$ denotes ordinary spatial second derivatives in the fixed chart. Since $f(p)=1$, the clock combination

$$
Q(w)=\lim_{R\to0}\frac{24}{R^2}\left(E-\tfrac43 O^2\right)
=-\nabla^2(1/f)_p(w,w)
$$

tests the second derivative of the reciprocal rate. Take $w=e_i+e_j$ and $e_i-e_j$ for $i<j$, reversing the second guide to obtain the plus sign. The six readings determine the entire symmetric matrix. The difference between signs gives four times the corresponding off-diagonal entry. Their half-sum gives a sum of two diagonal entries, and the three such sums determine all three diagonal entries.

Passing all six tests at one point determines the second derivatives there. For example, $\Omega=1+\lambda x_1^3>0$ near the origin with $\lambda\ne0$ passes all six there. Repeating the measurements throughout a connected open region uses $1/f=\Omega(p)/\Omega$. All readings vanish everywhere exactly when $1/\Omega$ is affine in the fixed coordinates. This recovers the form of the [stationary conformal vacuum family](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-optical-einstein-clock). A prescribed cosmological constant further requires the affine slope to have the correct magnitude, which can be checked by first-order clock measurements. Finite arcs approximate the limits above.

<a id="ou-c7-mirror-clock-resolution"></a>

**At what arc size can a noisy clock resolve second-order changes in its rate?** Repeat the [three reunion routes](#ou-c7-mirror-clock-einstein-hessian) after reversing both guide directions. This gives six normalized clock readings on opposite sides of the same source. Write $O_R,E_R$ for the half-difference and mean folded reading minus the direct reading in the original orientation, and $O_{-R},E_{-R}$ after reversal. Form $v=(O_R-O_{-R})/2$ and $u=(E_R+E_{-R})/2$. On a ball containing the six routes assume $|\nabla f|\le G$ and operator-norm bounds $D_3,D_4$ on its third and fourth derivatives.

`ARGUED` Take the half-difference and half-sum of $f(p+\mathbf x)$ and $f(p-\mathbf x)$. The remainder after the linear term of the half-difference is at most $D_3|\mathbf x|^3/6$. The remainder after the quadratic expansion of the half-sum is at most $D_4|\mathbf x|^4/24$. Since $|\mathbf x|\le\sqrt2 R$ and $w=e-j$,

$$
\left|v-\tfrac R4 df_p(w)\right|\le \tfrac{\sqrt2}{3}D_3R^3,\qquad
\left|u-\tfrac{R^2}{24}\nabla^2 f_p(w,w)\right|\le \tfrac13 D_4 R^4 .
$$

Both $|v|$ and $|Rdf_p(w)/4|$ are at most $\sqrt2 GR/4$. If each normalized reading has absolute error at most $\sigma$, the errors in $u,v$ are at most $2\sigma,\sigma$, respectively. Compute $\widehat Q=24(u_{\rm obs}-4v_{\rm obs}^2/3)/R^2$ from the measurements. Factoring the difference of squares gives the bound for $Q(w)$ above

$$
|\widehat Q-Q(w)|\le BR^2+\frac{48\sigma+32\sigma^2}{R^2}+
\frac{16\sqrt2 G\sigma}{R},\qquad B=8D_4+\tfrac{32}{3}G D_3 .
$$

For $B>0$ one may take $R=((48\sigma+32\sigma^2)/B)^{1/4}$ if the guide region allows it. With fixed derivative bounds the resulting error is $O(\sqrt\sigma)$. Here $\sigma$ bounds each elapsed time after normalization by its speed factor and time scale.

Two indistinguishable preparations give a matching order. Let $a=w/\sqrt2$, $D_4>0$, $0<\sigma<1$, $\ell=(\sigma/(2D_4))^{1/4}$, and take

$$
f_\pm(p+\mathbf x)=1\pm\tfrac{\sigma}{2}
\bigl(1-\cos(\mathbf x\cdot a/\ell)\bigr).
$$

Both positive rates equal one at $p$ and have vanishing gradient there. Their fourth-derivative norms are at most $D_4$. They satisfy any fixed positive bounds $G,D_3$ for sufficiently small $\sigma$. The normalized average on every guide lies within $\sigma$ of one, so the entire constant record is consistent with either model. Yet the two $Q(w)$ values are $\pm\sqrt{2D_4\sigma}$. When the reading errors may be correlated, adding more routes with the same kind of readout cannot improve the worst-case error order.

<a id="ou-c7-signed-zero-mirror-clock"></a>

**Can clocks storing only Riemann-zero phases test the second derivative of the reciprocal rate?** For the [three corrected readings of the mirrored turn](#ou-c7-mirror-clock-einstein-hessian) $M_+,M_-,M_D$, choose a pair of ordinates $\pm\gamma$, $\gamma>0$, from the zero spectrum of $\zeta$. The [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) fixes the real part of these zeros at $1/2$. First retain the positive-height label and choose a calibrated gain giving $\kappa=g\gamma\ne0$. Store $U_j=\exp(i\phi+i\kappa M_j)$ on each route. The shared reference phase $\phi$ in a trial may be unknown. Take the imaginary parts of two products

$$
o=\frac{\Im(U_+\bar U_-)}{2\kappa},\qquad
e=\frac{\Im(U_+U_-\bar U_D^{\,2})}{2\kappa}.
$$

`ARGUED` The common reference phase cancels in each product. Put $O=(M_+-M_-)/2$ and $E=(M_++M_-)/2-M_D$. The two readings equal $\sin(2\kappa O)/(2\kappa)$ and $\sin(2\kappa E)/(2\kappa)$. At fixed gain, $O=O(R)$ and $E=O(R^2)$. The bound $|\sin x-x|\le |x|^3/6$ gives $o-O=O(R^3)$ and $e-E=O(R^6)$. The limit of $24(e-4o^2/3)/R^2$ thus recovers $Q(w)$ above, using phase products throughout.

If both heights have equal weight and the sign goes unrecorded, the result depends on what else the instrument retains. Take $f_1=(1+\mathbf b\cdot\mathbf x)^{-1}$ and $f_2=2-f_1$ on a ball where both are positive, calibrated at the origin. Every corrected route gives $M_j^{(2)}=2-M_j^{(1)}$. Suppose one common sign $S=\pm1$ is equally likely in each trial and the instrument reads only the inter-route phases $e^{iS\kappa(M_j-M_l)}$. Their full joint distribution is identical in the two models, with sign reversal pairing every record of that trial. For repeated observations the same argument applies if the full sequence of signs has a law invariant under simultaneous reversal. Independent fair signs on successive trials satisfy this condition. At the origin the first model gives $Q_1(w)=0$, while the second gives $Q_2(w)=-4[df_1(w)]^2$. The observations therefore leave the two second-order clock laws indistinguishable whenever $\mathbf b\cdot w\ne0$.

A phase reference supplies an additional reading. For the phase difference $\kappa d$, insert a known quarter-period bias before pairing the heights, with $S$ multiplying the bias as well. The paired reading becomes $\cos(\kappa d+\pi/2)=-\sin(\kappa d)$. For the reflected fields above, choose $d=M_+-M_-$. If $\mathbf b\cdot w\ne0$, this sine reading is nonzero for sufficiently small $R$ and resolves the two models. Multiplication by $i$ after pairing gives $i\cos(\kappa d)$. The protocol uses the signed zero ordinates, their common sampling rule and the point where the reference enters the measurement.

## Interference at arc cuts, measurement records and cyclic rotor clocks {#clock-field-arc-cut-interference}

<a id="clock-cut-s-arc-observer-window-lune"></a>

**Which reading changes when the memory window rotates, the spherical lune reverses or the path is marked?** `MODEL` At $\nu=1/2$ the [rational budget](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget) gives the unit vector $u=(3/5,4/5)$. Use the line spanned by a unit vector $m$ as a Euclidean memory window and record the squared projection $|\langle u,m\rangle|^2$ and the squared orthogonal remainder. The window $m=(1,0)$ gives $(9/25,16/25)$, while $m=(4/5,3/5)$ gives $(576/625,49/625)$. Both pairs sum to one. Rotating this readout leaves the proper time of the same worldline unchanged. A clock interpretation of the projection calls for a physical calibration such as the preceding protocol.

`ARGUED` In a separate angular experiment, take the north pole $p$ of the unit Bloch sphere and equatorial points $a=(1,0,0)$ and $b=(\cos\phi,\sin\phi,0)$. For $-\pi<\phi<\pi$ their real Gram determinant is $\sin^2\phi$. With $P_s=(I+s\cdot\sigma)/2$, the ordered Bargmann product $\operatorname{tr}(P_pP_aP_b)=(1+\cos\phi+i\sin\phi)/4$ has argument $\phi/2$. Travel north to south on the meridian through $a$ and return north through $b$. The oriented solid angle of this two-meridian lune is $2\phi$, giving Berry phase $-\phi$ modulo $2\pi$ for adiabatic transport of the positive eigenstate aligned with its field. At $\phi=\pm\pi/2$ both real Gram determinants equal one, yet the two oriented lune phases have opposite signs. The Bargmann product above compares three projectors, while the closed lune follows two meridians through distinct equatorial points. [Berry's original paper](https://doi.org/10.1098/rspa.1984.0023)

<a id="clock-cut-s-arc-lune-gram-width"></a>

**Can the real Gram determinant and handedness still leave the width of a lune ambiguous?** `MODEL / ARGUED` For the [two-meridian lune](#clock-cut-s-arc-observer-window-lune) take the north pole $p=(0,0,1)$ and the two equatorial marks $a=(1,0,0)$ and $b=(\cos\phi,\sin\phi,0)$. The real Gram determinant of these three vectors is $g=\sin^2\phi$. Even with the handedness $\chi=\operatorname{sgn}[p\cdot(a\times b)]$, two widths remain for $0<g<1$. Retaining the signed entry $c=a\cdot b$ of the real Gram matrix gives the principal angle $\phi=\operatorname{atan2}(\chi\sqrt g,c)$ and oriented solid angle $2\phi$. With $P_s=(I+s\cdot\sigma)/2$, the four-point Bargmann product in the order $p,a,-p,b$ is $\operatorname{tr}(P_pP_aP_{-p}P_b)=(\cos\phi+i\sin\phi)/4$. A three-point trace containing both poles vanishes by cyclicity and $P_pP_{-p}=0$. The phase of this four-point trace is $+\phi$. Adiabatic transport of the positive eigenstate along the oriented loop gives Berry phase $-\phi\bmod 2\pi$. [Berry’s adiabatic geometric phase](https://doi.org/10.1098/rspa.1984.0023)

`CERT` Choose $b_\pm=(\pm3/5,4/5,0)$. Both have $g=16/25$ and positive handedness, with widths $\arctan(4/3)$ and $\pi-\arctan(4/3)$. If the equatorial marker can be prepared in its pure state $P_{b_\pm}$, a single binary measurement setting along $a$ gives a $P_a$ click probability of $4/5$ or $1/5$. An absolute probability error bound $e<3/10$ separates the hypotheses for every allowed error. At $e=3/10$ the reported probability $1/2$ is compatible with both.

Suppose the unknown marker is chosen once with equal priors and supplied in $N$ identical pure-state copies. Their single-copy squared overlap is $\operatorname{tr}(P_{b_+}P_{b_-})=16/25$. With arbitrary measurements, diagonalizing the equally weighted density-matrix difference on the span of the two product states gives minimum average error $[1-\sqrt{1-(16/25)^N}]/2$. The error is about $0.011119$ for $N=7$ and $0.007087$ for $N=8$, so eight copies first reach a $1\%$ error target. Measuring the fixed $a$ axis on every copy and taking a majority vote with fair tie breaking gives the upper binomial tail at individual error probability $1/5$, plus half the tie probability. The error is about $0.011654$ for $N=11,12$ and first falls below $0.01$ at $N=13$. These budgets concern identification from the equatorial marker states. [Acín et al., multiple-copy pure-state discrimination](https://doi.org/10.1103/PhysRevA.71.032338)

For two equal-amplitude arms coupled to normalized marker states $m_1,m_2$, put $d=\langle m_1|m_2\rangle$ and include a tunable reference in the relative phase $\Delta$. A balanced recombiner gives port probabilities $(1\pm\operatorname{Re}(d e^{i\Delta}))/2$. Ignoring orthogonal markers gives half the counts at either port. Identical markers permit a full fringe scan. Removing the final recombiner makes the detectors read the separate arm populations, also one half each at balanced input. Choosing a readout basis, recording an arm and selecting the first executable gate in a classical rule list are independently specifiable operations. [Experimental realization of Wheeler's delayed choice](https://arxiv.org/abs/quant-ph/0610241)

<a id="clock-cut-memory-lune-assisted-fringes"></a>

**Can the lune phase be read using only the markers inside the memory window?** `MODEL` Give the two arms of the [lune interferometer](#clock-cut-s-arc-observer-window-lune) equal clock budgets and equal amplitudes. Prepare a normalized pure marker $\psi_j$ on path $j=0,1$, shared between a measurable memory $M$ and an inaccessible environment $E$, both finite dimensional. Scanning the reference phase directly gives visibility $V_0=|\langle\psi_0|\psi_1\rangle|$. In a path discrimination experiment with equal priors, the best single-copy guess using the entire marker succeeds with probability $(1+\sqrt{1-V_0^2})/2$. Measuring the sign of the difference of the marker projections attains it. [Frozen identity for pure-marker overlap and distinguishability](lean:D5/S3/Quantum/PureState/RecordCoherenceComplementarity.pure_record_distinguishability_coherence_complementarity) · [Watrous, Chapter 3](https://cs.uwaterloo.ca/~watrous/TQI/)

`ARGUED` First take unit local states $m_j,e_j$ and product markers $\psi_j=m_j\otimes e_j$. Measure $M$, align the reference phase for each outcome, and pool all counts. The largest recoverable visibility is $|\langle e_0|e_1\rangle|$. For any measurement effect $F_k$, the outcome probability times its visibility is $|\langle e_0|e_1\rangle|\,|\langle m_0|F_k|m_1\rangle|$. Cauchy–Schwarz and $\sum_kF_k=I$ bound the sum of the second factors by one. In the two-dimensional span of the memory markers, take an orthonormal eigenbasis $u,v$ for the difference of their projections and measure in $(u\pm v)/\sqrt2$. Each outcome is equally probable on the two paths, attaining the bound. For collinear memory markers the direct scan already attains it.

Take orthogonal $m_0,m_1$ and $e_0=(1,0)$, $e_1=(3/5,4/5)$. Ignoring the memory gives probability one half at each port. Transport the positive spin eigenstate adiabatically, compensate relative dynamical and instrumental phases, and coherently recombine the balanced arms. Apply the same outcome-dependent marker phase correction for both orientations. Setting the reference phase to $\pi/2$ then gives relative phase $\pi/2-\phi$. The ideal positive-port probabilities are $4/5$ and $1/5$ for lune orientations $\phi=+\pi/2$ and $-\pi/2$, respectively. Orthogonal inaccessible markers suppress the contrast for every memory outcome.

For entangled markers let $X=\operatorname{Tr}_E|\psi_1\rangle\langle\psi_0|$ and $\rho_j^E=\operatorname{Tr}_M|\psi_j\rangle\langle\psi_j|$. The optimal average visibility of the same experiment is $\|X\|_1=\|\sqrt{\rho_0^E}\sqrt{\rho_1^E}\|_1$, the unsquared fidelity. After assigning a phase $|z_k|=1$ to each outcome, $\sum_k z_kF_k$ has operator norm at most one by Cauchy–Schwarz for the measurement effects. The corrected contrast is therefore at most $\|X\|_1$. Choose a unitary $U$ attaining $|\operatorname{tr}(UX)|=\|X\|_1$. Its spectral projections give a measurement attaining the bound. Uhlmann’s theorem identifies this optimal unitary overlap with the fidelity of the inaccessible marker states. [Miatto et al., Eqs. (3)–(6)](https://doi.org/10.1103/PhysRevA.92.062331) · [Watrous, Theorem 3.22](https://cs.uwaterloo.ca/~watrous/TQI/)

<a id="clock-cut-s-arc-stationary-meridian-pin"></a>

**Do a common arrival time and stationary action select a unique meridian?** `MODEL` Take the unit sphere, a fixed duration $T>0$, moment of inertia $I>0$, and action $S[n]=(I/2)\int_0^T|\dot n|^2dt$. For a north-to-south traversal put $a=m\pi/T$ with $m$ a positive odd integer. At each azimuth $\phi$ the great-circle path $n_\phi(t)=(\sin(at)\cos\phi,\sin(at)\sin\phi,\cos(at))$ satisfies $\ddot n_\phi=-a^2 n_\phi$. Its first action variation vanishes for tangent variations with fixed endpoints. Its action is $S_m=I m^2\pi^2/(2T)$. All azimuths have the same action at fixed $m$. The same arrival time also admits a stationary $m=3$ path with nine times the shortest-arc action.

`ARGUED` Set $e_\phi=(-\sin\phi,\cos\phi,0)$. For $f(0)=f(T)=0$ take the transverse spherical perturbation $n_\epsilon=\cos(\epsilon f)n_\phi+\sin(\epsilon f)e_\phi$. Direct differentiation gives $|\dot n_\epsilon|^2=a^2\cos^2(\epsilon f)+\epsilon^2\dot f^2$. The second variation and its eigenvalues for the sine modes $f_k(t)=\sin(k\pi t/T)$ are
$$
S''(0)=I\int_0^T(\dot f^2-a^2f^2)\,dt,\qquad
\lambda_k=I\pi^2(k^2-m^2)/T^2,\quad k=1,2,\ldots .
$$
On the shortest arc, $m=1$, changing the azimuth produces the nonzero Jacobi field $\partial_\phi n_\phi=\sin(\pi t/T)e_\phi$ with eigenvalue zero. Every meridian crosses the equator at $T/2$, so recording only whether the equator was reached preserves this degeneracy. Prescribing one particular equatorial point at $T/2$ imposes $f(T/2)=0$. Expanding in Dirichlet sine modes on each half raises the lowest transverse eigenvalue to $3I\pi^2/T^2$. On the $m=3$ path, the $k=2$ mode still obeys the midpoint constraint and has eigenvalue $-5I\pi^2/T^2$. This perturbation lowers the action while preserving all three events. [Second variation of geodesic energy, §3.5](https://loeh.app.uni-regensburg.de/teaching/diffgeo_ws2021/lecture_notes.pdf)

Coherently summing stationary paths requires an azimuthal integration measure, path amplitudes and a detector model. Transporting a spin eigenstate aligned with the Bloch-sphere direction adds a geometric phase for the lune enclosed by two meridians under that spin-transport protocol. [Meridian lune, Berry phase and recombination](#clock-cut-s-arc-observer-window-lune)

<a id="clock-cut-s-arc-unread-cut"></a>

**When does an extra orthogonal path record preserve an endpoint reading?** `MODEL` In the two-dimensional slice of the [memory-window experiment](#clock-cut-s-arc-observer-window-lune), let the endpoint detector project onto the unit vector $(3/5,4/5)$. Inputs $(1,1)/\sqrt2$ and $(1,-1)/\sqrt2$ give click probabilities $49/50$ and $1/50$, respectively. Now couple the two coordinate directions to orthogonal marker states halfway through and sum over the marker outcomes at the endpoint. Both inputs give $(9/25+16/25)/2=1/2$. Repeating this same sharp record within each coordinate branch preserves the weights of the two branches.

`ARGUED` In a finite-dimensional complex inner-product space, let $P$ and $F=I-P$ project onto the two intermediate alternatives. Include the common evolution from the midpoint to the detector in the endpoint effect $0\le E\le I$, so a midpoint preparation $\rho$ gives a direct click probability $\operatorname{tr}(\rho E)$. Couple the alternatives to unit marker states $a,b$ by $V\psi=P\psi\otimes a+F\psi\otimes b$, and put $d=\langle a|b\rangle$. From this point the detector acts on the system alone. Summing over the marker outcomes gives the effective detector
$$
E_d=V^*(E\otimes I)V=PEP+FEF+dPEF+\bar d FEP.
$$
The largest change in click probability over all preparations is
$$
\max_{\rho}\big|\operatorname{tr}\rho(E-E_d)\big|=|1-d|\,\|PEF\|_{\rm op}.
$$
The left side is the operator norm of a self-adjoint difference. In the two-branch decomposition its diagonal blocks vanish. Its upper-right block is $C=(1-d)PEF$ and its lower-left block is $C^*$. Squaring gives diagonal blocks $CC^*$ and $C^*C$, yielding the stated norm. For $d=0$, ignoring the record updates the system state by $\rho\mapsto P\rho P+F\rho F$. Thus for $d\ne1$ the readings agree on every input exactly when $PE=EP$. In the example $\|PEF\|_{\rm op}=12/25$. With $b=-a$ the marker states occupy the same ray. The coupling introduces a relative minus sign. Scanning the input phase retains the original fringe visibility $24/25$, and the maximum change in click probability at a fixed setting is also $24/25$. The criterion tests a specified marker coupling and endpoint detector. Applying it to the first eligible Ω-FRACTRAN gate requires a physical coupling between the gate and its marker. [Lüders on the state change in a measurement](https://arxiv.org/abs/quant-ph/0403007)

<a id="clock-cut-s-arc-ordered-luders-cuts"></a>

**Can an endpoint detector tell the order of two cuts along different axes?** `MODEL` Perform an ideal binary projective measurement of a qubit along the unit Bloch axis $n$, then discard the record. For input Bloch vector $r$, the operation retains its component along the axis, $D_n(r)=(r\cdot n)n$. Use a fresh marker along $m$ for the second measurement, take the evolution between measurements to be the identity, and compare orders with the same input and binary endpoint detector. Put $c=n\cdot m$. Applying $n$ first and $m$ second gives $c(r\cdot n)m$, while reversing them gives $c(r\cdot m)n$. [A single marker and its detector](#clock-cut-s-arc-unread-cut)

`ARGUED` If the two output Bloch vectors differ by $v$, measuring along $v$ gives the maximum click-probability gap $|v|/2$ among binary detectors. The difference between the two orders is $c(n\times m)\times r$. Taking a pure input perpendicular to $n\times m$ gives the maximum order-dependent gap $|c|\sqrt{1-c^2}/2$. Comparing a single $n$ cut with $n$ followed by $m$ gives the output difference $(r\cdot n)(n-cm)$ and maximum gap $\sqrt{1-c^2}/2$. Perpendicular axes give the completely mixed state in both orders, while omitting the second cut can change the click probability by $1/2$. With $n=(1,0,0)$ and $m=(3/5,4/5,0)$ the two maxima are $6/25$ and $2/5$. The former is attained with input $r=n$ and a detector along the second coordinate.

Suppose the readout axis is oriented exclusively by the signed units $h$ reachable from $1$ in §38.18, by taking $h\mathbf i\bar h$. The $24$ units give only three unoriented coordinate axes. Conjugation preserves real part and the Hurwitz units, whose purely imaginary members are $\pm\mathbf i,\pm\mathbf j,\pm\mathbf k$. All six belong to the orbit. Reversing cuts in these bases always gives zero endpoint contrast. The additional calibrated oblique axis in the example gives a detectable contrast. Now insert the same positive $90^\circ$ rotation about the third axis between the two measurements. With $n$ along the first axis, $m$ along the second and input $r=n$, measuring $n$ first leaves $m$ at the endpoint, while the reverse order leaves the zero vector. A detector along $m$ gives $1$ and $1/2$, respectively. The intervening evolution therefore also requires calibration. [Signed orbit of the native gates](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-octant-native-endpoint-length)

<a id="clock-cut-s-arc-retained-clock-angle"></a>

**Can an observer calibrate the arc parameter by retaining both outcomes?** `MODEL` In the [two-axis readout](#clock-cut-s-arc-ordered-luders-cuts), retain the sign from each ideal projective measurement, with identity evolution between them and a calibrated positive direction for each detector. Use the [arc parameter](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget) to specify the angle between the Bloch axes, setting $q=n\cdot m=(1-\nu^2)/(1+\nu^2)$ and $r=|n\times m|=2\nu/(1+\nu^2)$ for $0\le\nu\le1$.

`ARGUED` Write $u$ for the input Bloch vector. The first sign $s\in\{-1,+1\}$ occurs with probability $(1+s\,n\cdot u)/2$ and leaves the conditional Bloch vector $sn$. The conditional probability for the second sign $t$ is $(1+stq)/2$. Multiplication and summation over unequal signs give a disagreement probability independent of the input,
$$
p=\Pr(s\ne t)=\frac{1-q}{2}=\frac{\nu^2}{1+\nu^2}.
$$
Measuring the same oriented axis twice gives $p=0$. At $\nu=1/3$ one has $p=1/10$. Reset independently for $N$ pairs, retain both signs from each pair, and use the first disagreement to detect the changed axis. The miss probability is $(9/10)^N$, about $0.05233$ after $28$ pairs and $0.04710$ after $29$. This calculation assumes accurate records.

The disagreement rate also predicts the endpoint gaps from the preceding experiment with unread markers. Since $q=1-2p$ and $r=2\sqrt{p(1-p)}$, the maximum probability change from omitting the second mark is $\sqrt{p(1-p)}$. Exchanging the marks gives $(1-2p)\sqrt{p(1-p)}$. Separate preparations with both signs retained and with only the endpoint read can test these predictions against one another. Here $q$ directly measures the cosine of an angle between axes. A clock calibration additionally requires a specified trajectory and speed.

<a id="clock-cut-s-arc-two-cut-transport"></a>

**Which records distinguish the direction of an unknown transport between cuts?** `MODEL` Place the same unknown qubit unitary between the two ideal measurements in the [signed-outcome experiment](#clock-cut-s-arc-retained-clock-angle), and let $R\in\mathrm{SO}(3)$ denote its Bloch rotation. Choose the first axis $e_i$ and the second axis $e_j$ from three Cartesian axes with calibrated signs. Record $s,t\in\{-1,1\}$ at the two detectors. After the first sign $s$ the state points along $se_i$, and it reaches the second detector along $sRe_i$. Hence
$$
\mathbb E[st]=e_j\cdot R e_i=R_{ji}.
$$
This correlation is independent of the first detector's input. Use the first and second coordinate axes as initial settings, each followed by the three possible final settings. The six correlations give all entries of the first two columns $a,b$. The third column of a positively oriented orthonormal frame is $a\times b$. If each correlation estimate has absolute error at most $\epsilon$, the two estimated columns each have Euclidean error at most $\sqrt3\epsilon$. Expanding their cross product gives a third-column error at most $2\sqrt3\epsilon+3\epsilon^2$ for this direct reconstruction.

`ARGUED` Discarding both signs and only asking for the largest click difference at a further terminal detector after [reversing the two cuts](#clock-cut-s-arc-ordered-luders-cuts) loses directional information. For $i\ne j$, the two output Bloch vectors are $R_{ji}r_i e_j$ and $R_{ij}r_j e_i$ for input $r$. Measuring along their difference and maximizing over $|r|\le1$ gives $\max(|R_{ji}|,|R_{ij}|)/2$. All such peak contrasts are invariant under replacing $R$ by $R^{\mathsf T}$. Positive and negative $90^\circ$ rotations about the third axis both give peak contrast $1/2$ for the first and second axes. With both signs retained and the first axis followed by the second, their products $st$ are always $+1$ and $-1$, respectively. One pair distinguishes these two specified transports in an ideal apparatus.

<a id="clock-cut-s-arc-two-cut-affine-transport"></a>

**How can two cuts distinguish transported information from a device that resets the state?** `MODEL` Extend the [rotation between readouts](#clock-cut-s-arc-two-cut-transport) to a fixed qubit channel with Bloch action $v\mapsto Av+b$. The first detector's label affects this channel only through the conditional state it prepares. Perform ideal measurements along $n,m$, keeping both signs $s,t\in\{-1,1\}$. Write $h=n\cdot u$ for the known input polarization, $a=m\cdot An$ for the transfer component, and $d=m\cdot b$ for the offset along the detector axis. For each sign $s$ that occurs, $\mathbb E[t\mid s]=sa+d$, while $\mathbb E[s]=h$. The endpoint mean $M=\mathbb E[t]$ and the sign correlation $C=\mathbb E[st]$ therefore satisfy
$$
M=ha+d,\qquad C=a+hd.
$$
`ARGUED` For $|h|<1$ the readings give $a=(C-hM)/(1-h^2)$ and $d=(M-hC)/(1-h^2)$. If each measured input to the inversion has absolute error at most $\epsilon$ and $h$ is calibrated exactly, each reconstructed component has error at most $\epsilon/(1-|h|)$. A maximally mixed input sets $h=0$, giving $C=a$ and $M=d$ directly. Nine ordered pairs of signed Cartesian axes then give the nine entries of $A$ and the three components of $b$.

A fully polarized preparation can obscure a reset. Start on the positive third axis and measure that axis first. Identity transmission and a device that always resets to the positive third axis give the same final state for this preparation, for every endpoint direction. Start instead with a maximally mixed state and measure the third axis at both detectors. Identity transmission gives $(C,M)=(1,0)$, and the reset gives $(0,1)$. The preparation used to compare the two paths determines which distinction can be observed.

<a id="clock-cut-s-arc-fractran-click-memory"></a>

**A divisibility rule can reproduce a click rate. What correlations would two clicks reveal?** `MODEL` Take the rational unit vector $(3/5,4/5)$ and prescribe its first squared coordinate $9/25$ as the click rate. A scalar controller adds $9$ to its residue each tick. On reaching $25$ it subtracts $25$ and records a click. Any block of $25$ ticks contains nine clicks, whatever the initial residue. A click leaves a residue of at most $8$, which reaches at most $17$ on the next tick, so adjacent ticks never both click.

`ARGUED` Take a reduced fraction $p=m/q$ with $0<m<q$. Assign distinct primes $s_j$ to the residues $j=0,\ldots,q-1$ and another prime $o$ to the click count. Start with $N=s_j$. Include one scalar FRACTRAN fraction per residue,
$$
f_j=\frac{o^{b_j}s_{(j+m)\bmod q}}{s_j},\qquad b_j=\left\lfloor\frac{j+m}{q}\right\rfloor .
$$
Exactly one fraction, $f_j$, is eligible on the integer $o^c s_j$, since the state prime in its numerator differs from the denominator. Each crossing of a multiple of $q$ writes one factor of $o$. After $n$ ticks its exponent is $C_n=\lfloor(j+nm)/q\rfloor$, giving $|C_n-np|<1$. If the initial residue is uniform, the click probability at every tick is $p$. Bits $q$ ticks apart agree identically, so their joint click probability is $p$. Independent preparations give $p^2$. At $9/25$ the difference is $144/625$. [Conway's definition of a fraction program](https://doi.org/10.1007/978-1-4612-4808-8_2)

A deterministic finite controller emitting one bit per tick, with a write-only count that never feeds back, eventually follows a cycle of length $L$ on each infinite run. If that run has limiting frequency $m/q$, its integer number of clicks per cycle is $Lm/q$, so $q$ divides $L$. The residue construction attains this lower bound with $q$ control states. It supplies a reproducible classical record for comparisons between paths. An implementation with the 64 fixed bilateral rotors of §38.18 would require a decomposition of these fractions into those gates.

<a id="clock-cut-s-arc-hexagram-click-memory"></a>

**How much memory do the 64 hexagram gates need to generate nine clicks in a 25-tick cycle?** `MODEL` Start from the signed rotor $x=1$. On each tick the controller uses the current rotor and its auxiliary memory to choose one gate $x\mapsto Lx\bar R$ from §38.18, emit a bit, and update the auxiliary memory. It uses the same rule at every tick, with a lookup on the full current state and a write-only output. The [scalar fraction program](#clock-cut-s-arc-fractran-click-memory) specifies the desired click record.

Each factor $L,R$ is one of the eight Hurwitz units with real part $1/2$. Write $H$ for the full set of $24$ signed units. One step from $1$ reaches the $23$ units other than $-1$. For any $x\in H$, conjugation $R\mapsto xR\bar x$ preserves $H$ and the real part, so it permutes the eight gate factors. Right multiplication of $Lx\bar R$ by $\bar x$ gives $L\overline{xR\bar x}$. Thus the successors of $x$ are precisely $H\setminus\{-x\}$, including $x$ itself. [Gate orbit of the signed units](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-octant-native-endpoint-length)

`ARGUED` Since $9/25$ is in lowest terms, a time-homogeneous deterministic finite controller attaining that frequency on one infinite run must eventually have a cycle of length divisible by $25$. The $24$ rotor states alone cannot hold it. **One auxiliary bit suffices.** Choose representatives $h_1=1,h_2,\ldots,h_{12}$ of the twelve antipodal pairs. With the bit at zero, visit $h_1,\ldots,h_{12},-h_1,\ldots,-h_{12}$ in order. Move next to $(h_1,1)$ and choose $L=R$ to fix the rotor $1$ while resetting the bit and returning to $(h_1,0)$. Each pair of successive rotors is connected by a single native gate. Assign to the $n$th joint state the output $\lfloor9(n+1)/25\rfloor-\lfloor9n/25\rfloor$, where $n=0,\ldots,24$ labels a row of the state table. The cycle visits $25$ distinct joint states and reads a single row per tick.

An observer who retains just the ray $\{x,-x\}$ and selects the next operation from that ray and the auxiliary symbol has only twelve distinguishable positions per symbol. The same period requires at least three symbols. Every ray has a one-step transition to every ray, since at most one of the two destination lifts is antipodal to the input. Use all twelve rays with each of the first two symbols and a single ray with the third, then link the $25$ joint states in cyclic order. The memory counted here can be rewritten each tick. The controller table specifies both the output and the memory update.

<a id="clock-cut-s-arc-rotor-finite-click-test"></a>

**How many ticks rule out a rotor that generates the record from its current state alone?** `MODEL` Read the exact bit sequence from the [25-tick counter](#clock-cut-s-arc-hexagram-click-memory). Its initial residue $j$ may be unknown. Bit $n$, starting at $n=0$, is $w_n(j)=\lfloor(j+9(n+1))/25\rfloor-\lfloor(j+9n)/25\rfloor$. The competing controller has $S$ states and uses the same deterministic state-dependent rule at every tick.

`ARGUED` An infinite run passes through $t$ transient states and then repeats with period $p$, where $t+p\le S$. If the first $L$ bits agree with the counter, the common suffix after the transient has periods $25$ and $p$. Put $g=\gcd(25,p)$. The Fine–Wilf periodicity theorem gives this suffix period $g$ once its length reaches $25+p-g$. For $S<25$ and $L=S+24$ this condition holds, and the suffix contains at least $25$ bits. Any $25$ consecutive bits within it repeat a block of length $g$, so their number of clicks is divisible by $25/g$. The true count is nine, which is coprime to $25$, whereas $g<25$. This contradiction rules out the proposed run. [Fine and Wilf's periodicity theorem](https://doi.org/10.1090/S0002-9939-1965-0174934-9)

The worst case can be checked for each of the two readouts. For a signed rotor $S=24$ and **48 ticks suffice**. With $j=17$, copying the first $13$ bits and looping over the next $11$ matches the first $47$ bits. Assign the first $24$ bits in order to the [preceding list of rotors](#clock-cut-s-arc-hexagram-click-memory) and let the last state $-h_{12}$ jump back to $-h_2$, an available gate transition. For the ray readout $S=12$ and **36 ticks suffice**. With $j=0$, copying the first bit and looping over the next $11$ matches the first $35$. The complete transition graph on twelve rays admits this path. Substitution into $w_n$ gives the first differing bit in each case. Both minimum lengths are uniform over initial phases and assume exact bitwise observation.

<a id="clock-cut-s-arc-click-bit-errors"></a>

**How long must the observer read if one recorded bit can be wrong?** `MODEL` Continue the [25-tick experiment](#clock-cut-s-arc-rotor-finite-click-test). Tick positions are known. Under either candidate mechanism, up to $e$ bits in the entire length-$L$ record may be flipped. Guaranteed discrimination requires every pair of error-free records from different mechanisms to have Hamming distance greater than $2e$. If their distance is at most $2e$, divide the mismatching positions into two sets of size at most $e$ to obtain a record compatible with both.

`ARGUED` For a deterministic controller with $S$ states and eventual period $p\le S$, allow the first $t=S-p$ bits to be chosen freely. This includes any sequence that starts repeating earlier. For target phase $j$, group the later ticks by $(n-t)\bmod p$. Write $z_k,u_k$ for the numbers of zeros and ones in group $k$. Choosing each periodic bit by majority yields the smallest mismatch count $\sum_k\min(z_k,u_k)$. Minimizing over all $25$ initial phases and all $p$ gives the distance from the target family to these finite-state outputs. The minimum distance is nondecreasing in record length because truncating a longer candidate gives another candidate.

| Bit flips permitted in the entire record $e$ | Shortest record for twelve rays | Shortest record for 24 signed rotors |
|---:|---:|---:|
| 0 | 36 | 48 |
| 1 | 47 | 62 |
| 2 | 58 | 76 |
| 3 | 69 | 87 |

`CERT` Substitution of $w_n(j)$ from the previous experiment gives minimum distance $2e+1$ at each tabulated length and $2e$ one tick earlier. Native gate tables attain the shorter-record examples. For the ray case use initial residues $0,0,0,1$ in the four rows, with $t=1,p=11$. For the signed case take $j=17$ throughout, with $t=13,p=11$ for $e=0$ and $t=10,p=14$ in the remaining rows. Follow the preceding ordering of the $24$ signed states and send the last state back to $-h_2$ or $h_{11}$, respectively. Both transitions are available. The majority bit in each cycle position supplies the example's output table. Allowing one recording error under either account therefore costs another $11$ ticks beyond the original $36$ for rays, or another $14$ beyond $48$ for signed rotors.

<a id="clock-cut-s-arc-reunion-spin-fringe"></a>

**How much interference can two routes with the same proper time produce?** `MODEL` Equip the [Taiji reunion experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-reunion-gyroscope) with ideal coherent control of the two arms. Prepare equal path amplitudes and calibrate phases introduced by splitting, driving and recombining them. For equal masses the free-particle term $-mc^2\tau$ in the action is equal on both routes. Choose the normal to the plane as the $z$-axis. Assume that the only path-dependent internal evolution is the continuous spin-$1/2$ lift of the Fermi–Walker rotation starting at the identity. The relative operator is $U=\exp(-i\Delta\sigma_z/2)$ for the unwrapped angle $\Delta=2\pi(\gamma-1)$.

`ARGUED` With spin density matrix $\rho=(I+\boldsymbol r\cdot\boldsymbol\sigma)/2$, scan a controlled phase $\varphi$. One output probability is $(1+\operatorname{Re}(e^{i\varphi}C))/2$, where
$$
C=\operatorname{tr}(\rho U)=\cos(\Delta/2)-i r_z\sin(\Delta/2).
$$
The visibility is $|C|$. At $\gamma=5/4$ it ranges from $1/\sqrt2$ to $1$ as the spin preparation varies. At $\gamma=3/2$, a preparation with $r_z=0$ extinguishes the fringe while the two proper times are equal. At $\gamma=2$ the vector gyroscopes align again and the lift is $-I$. Every spin preparation then has full visibility, with the fringe shifted by $\pi$ relative to the calibrated reference.

Align $z$ with the quaternion axis $\mathbf i$ by representing $\mathbf i$ as $-i\sigma_z$. Starting at $1$, the §38.18 gate words would have to reach the three **endpoints** $\exp(\mathbf i\pi/4),\mathbf i,-1$, respectively. In the [signed 64-gate orbit](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-octant-native-endpoint-length) the first target is inaccessible and the last two require at least one and two instructions, respectively, with both minima attained. The continuous paths supply the relative angle, the gate words compare endpoints on the specified input, and the fringe reading requires coherent arms.

<a id="clock-cut-s-arc-speed-permutation-spin"></a>

**Can two speed assignments on the same S guide agree on both clocks and vector gyroscopes?** `MODEL` Use the flat laboratory, equal-split S guide and reflected return of the [Taiji reunion experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-reunion-gyroscope). Divide each closed guide into eight arcs of length $d=\pi R/4$. On the outer circle the velocity turns by $-\pi/4$ on every segment. On the S guide the successive turns are $(\pi/2)(-1,-1,+1,+1,+1,+1,-1,-1)$. Compare two preparations that depart and reunite at the same slow velocity. Transport a torque-free gyroscope by the Fermi–Walker law and measure its angle in instantaneous rest axes obtained by a standard rotation-free boost of the laboratory axes. Allow ideal longitudinal speed pulses at joins with a common tangent.

`ARGUED` Put $\beta_j=v_j/c$, $\gamma_j=(1-\beta_j^2)^{-1/2}$ and let $\Delta\theta_j$ be the signed turn on segment $j$. The laboratory time $T$, proper time $\tau$, and continuously tracked gyroscope angle $\Psi$ obey
$$
\frac{cT}{d}=\sum_{j=1}^8\frac1{\beta_j},\qquad
\frac{c\tau}{d}=\sum_{j=1}^8\frac1{\gamma_j\beta_j},\qquad
\Psi=-\sum_{j=1}^8(\gamma_j-1)\Delta\theta_j.
$$
The last expression integrates Thomas–Wigner precession on each constant-speed arc. The boosts across a longitudinal pulse are collinear and add zero rotation. The two clock readings depend only on how many segments use each speed, while the gyroscope angle also depends on which turn is taken at high speed.

`CERT` Take seven segments at $5c/13$ and one at $35c/37$, with respective Lorentz factors $13/12,37/12$. Put the fast segment at position 2 in one run and position 3 in the other. Both give $cT/d=674/35$ and $c\tau/d=120/7$, hence $\tau/T=300/337$. The second schedule reaches the center at the end of segment 2 later by $54d/(35c)$, having accumulated $72d/(35c)$ more proper time. At the end of segment 3 both cumulative times agree again. The signed turns cancel on the all-slow S path. With one fast segment the gyroscope angles are respectively $+\pi$ and $-\pi$, which produce the same vector rotation. Use the two transports as coherently controlled arms with a common initial spin frame. With $z$ normal to the plane, their continuous spin-$1/2$ lifts are $\exp(-i\Psi\sigma_z/2)$. Their relative lift is $-I$, shifting the balanced-port interference fringe by $\pi$ after calibration of driving and recombination phases. On the outer circle the same speed exchange gives $\Psi=2\pi/3$ in both runs and relative lift $I$. Both guides use the same spacetime Fermi–Walker law. A coherent reference reads the relative sign. [Spin lift and reunion-port readout](#clock-cut-s-arc-reunion-spin-fringe)

<a id="clock-cut-native-cyclic-spin-clock"></a>

**Does the choice of starting tick affect what an interferometer can read about transport order?** `MODEL` Use three §38.18 bilateral gates $G_u(q)=u q\bar b$ with common right rotor $b=(1+i+j+k)/2$. Their left rotors are $a_A=b$, $a_B=(1+i-j-k)/2$ and $a_C=(1-i-j+k)/2$, at addresses $30030,2002,5005$ respectively. Use each gate once per period, with a fixed duration per address. Drawing a starting tick uniformly on each periodic word gives the same one-step law at every tick for the forward and reverse orders, and the same total time. The reverse order still applies each gate in its forward direction.

`CERT` The common right factor is $\bar b^3=-1$, so the complete three-gate action on every input is left multiplication by one signed unit quaternion $U$. Direct multiplication in chronological execution order gives

| Execution order | $ABC$ | $BCA$ | $CAB$ | $ACB,\ CBA,\ BAC$ |
|---|---:|---:|---:|---:|
| Total transport $U$ | $-k$ | $-i$ | $+j$ | $-1$ |

For example, $U_{ABC}=-a_Ca_Ba_A=-k$. Moving the first gate to the end takes the composite $M$ to $G_1 M G_1^{-1}$. Changing the starting tick thus stays within one conjugacy class. Three ticks is the minimum length for this test of order with an unknown starting tick, since reversing a two-tick word already gives a cyclic shift.

`ARGUED` Implement the total left rotor by $(i,j,k)\mapsto-i(\sigma_x,\sigma_y,\sigma_z)$. Compare its signed coherent implementation against an identity arm, calibrating the instrumental phase $\delta$. A balanced port gives $p_\delta=(1+\operatorname{Re}[e^{i\delta}\operatorname{tr}(\rho U)])/2$. An unpolarized input $\rho=I/2$ reads the normalized trace. At $\delta=0$ all three forward starts give probability $1/2$ and all three reverse starts give zero. A reference-phase scan yields visibilities zero and one respectively, distinguishing the direction even with the starting tick hidden. This readout requires preserving each transport’s sign relative to the reference arm. [Spin-interferometer readout convention](#clock-cut-s-arc-reunion-spin-fringe)

For a repeatably prepared starting tick, fix the input Bloch vector to $(0,3/5,4/5)$ in laboratory coordinates and set $\delta=-\pi/2$. The three forward starts then have click probabilities $9/10,1/2,1/5$. Absolute probability errors below $3/20$ distinguish all three. Conjugating the probe along with the transport as the starting tick changes leaves $\operatorname{tr}(\rho U)$ invariant. If the start is redrawn uniformly for each trial and its label is discarded, the port reports the average of the corresponding probabilities.

<a id="clock-cut-native-three-axis-clock-semigroup"></a>

**Which continuous three-axis readings compose when one arc and two arcs have different lengths?** `MODEL` Let short arcs of angles $a,b$ meet at a right angle, with direct arc angle $c$, all below $\pi/2$. Set $T(a)=-K\log\cos a$ for $K>0$. The spherical identity $\cos c=\cos a\cos b$ gives $T(c)=T(a)+T(b)$. Read the unoriented axis by conjugation with the left rotor, with $i\to j\to k\to i$ as the forward direction. Label no net change, one forward change, and one reverse change by $0,1,2$ modulo three. Assume independent increments over disjoint clock intervals, a law depending only on elapsed time, and probability tending to one of retaining the initial axis as $t\downarrow0$. [Orthogonal short arcs and the logarithmic clock](ch03-s04-s03-native-directions-and-loop-calibration.md#calibration-ou-right-loop-orientations)

`ARGUED` Write $p_j(t)$ for these probabilities, put $\omega=e^{2\pi i/3}$ and let $z(t)=\sum_{j=0}^2p_j(t)\omega^j$. Composition gives $z(t+s)=z(t)z(s)$. A zero would persist under repeated halving, contradicting continuity at zero and $z(0)=1$. A continuous logarithm near zero is additive there, giving $z(t)=e^{\kappa t}$ for a complex constant $\kappa$ and then for all nonnegative times by composition. Fourier inversion yields $p_j=(1+2\operatorname{Re}(z\omega^{-j}))/3$. In particular, all three probabilities are right differentiable at zero. The rates $\lambda_+=p_1'(0+)$ and $\lambda_-=p_2'(0+)$ are nonnegative because the two probabilities start at zero. Differentiating gives

$$
z(t)=\exp\!\left(\left[-\frac32(\lambda_++\lambda_-)+i\frac{\sqrt3}{2}(\lambda_+-\lambda_-)\right]t\right).
$$

Conversely, take independent forward and reverse Poisson counts with these rates, and reduce their difference modulo three. This realizes every law in the formula. The distribution of the final axis on the direct arc equals the distribution obtained by composing the increments on the two orthogonal arcs.

An interval can contain no gate event, with probability $e^{-(\lambda_++\lambda_-)t}$. Requiring exactly one native gate in every shortened interval would always move the unoriented axis. For two independent half-steps to have the same law as one such full step, the forward half-step probability $r$ must satisfy $2r(1-r)=0$, the probability of returning to the starting axis. The directions would then be deterministic and alternate across successive dyadic levels. A change of axis at arbitrarily small positive times precludes continuity at zero. This equality concerns the probabilities of the specified observations. A coherent path-amplitude model also requires phases and a recombination rule.

<a id="clock-cut-native-cyclic-corner-time"></a>

**If two words give the same endpoint map on every input, can the intermediate point on the longer route also be a finite-clock right corner?** `MODEL` Take $C(q)=bq\bar b$ with $b=(1+i+j+k)/2$. A single $C$ and two applications of $C^{-1}$ agree on every input. For a real unit quaternion $q=(w,x,y,z)$ let $m=C^{-1}q$ be the intermediate point and $d=Cq$ the endpoint. Connect successive points by short great-circle arcs in the unit three-sphere. For each arc with positive endpoint inner product $u$, use the clock $-K\log u$, $K>0$.

`ARGUED` The action of $C$ cycles the three imaginary coordinates. Every off-diagonal entry of the Gram matrix of $q,m,d$ equals $u=w^2+xy+yz+zx$. For $0<u<1$, the two unit tangents from $m$ towards $q,d$ are $(q-um)/\sqrt{1-u^2}$ and $(d-um)/\sqrt{1-u^2}$. Their angle $\beta$ satisfies

$$
\epsilon=\cos\beta=\frac{u-u^2}{1-u^2}=\frac{u}{1+u},\qquad
T_{\rm two}-T_{\rm one}=-K\log u=K\log\frac{1-\epsilon}{\epsilon}.
$$

All three candidate arcs carry the same clock cost. Every $0<u<1$ is realized by $q=(\sqrt u,\sqrt{1-u},0,0)$. As this gate orbit approaches a right corner, the excess clock time diverges at the displayed rate. At $u=0$, for example $q=i$, all three ordinary arc lengths are $\pi/2$ and the tangents at the intermediate point are perpendicular. Both logarithmic times diverge there. The excess time is defined on $u>0$ and has the one-sided limit just derived. At $u=1$ all three points coincide, so the corner angle is undefined there and tends to $\pi/3$ from within the domain. The full endpoint maps agree throughout this example, with a distinct, measurable time difference once the arc clock is specified.

<a id="clock-cut-native-correlated-step-directions"></a>

**When can two gates with correlated directions give the one-gate reading in the same frame?** `MODEL` Keep the [one-step axis measurement](#clock-cut-native-one-two-random-frames) on $(i,j,k)$. Each of the two steps has forward-cycle probability $p$, as does the single step, and their joint law is now part of the preparation. Let $e$ be the probability that their directions differ. Equal marginals force each of the two opposite-direction orders to have probability $e/2$. The composed axis thus has distribution $(e,1-p-e/2,p-e/2)$.

`ARGUED` In comparison with the one-step law $(0,p,1-p)$, the differences on the two noninitial axes are $e/2\pm(2p-1)$. The total variation distance is

$$
d_{\rm TV}=\frac e2+\max\left\{\frac e2,|2p-1|\right\}.
$$

The axis laws coincide exactly when the directions are fair and the two steps always take the same direction. This condition suffices for the axis measurement. To compare the entire gates one must also specify the bilateral rotors.

Let $b=(1+i+j+k)/2$ and use $G_+(q)=bq\bar b$ and $G_-(q)=\bar bqb$. Since $b^3=-1$, we have $G_+^2=G_-$ and $G_-^2=G_+$. Draw a fair sign $S$. Execute $G_S$ once in one arm and $G_{-S}$ twice in the other. In each paired realization the two arms give the same output for every input quaternion. On axis $i$ with $S=+$, the first arm follows $i\to j$ and the second follows $i\to k\to j$. Consecutive axes are perpendicular on each leg. Recording the intermediate $k$ distinguishes the second route. The composition specifies the endpoint map. A clock comparison also requires a timing law for the segments in each arm.

<a id="clock-cut-native-one-two-random-frames"></a>

**Can one transported axis distinguish one gate from two when a recorded endpoint agrees?** `MODEL` A native §38.18 gate acts by $T(q)=Lq\bar R$. Either factor can be any of the eight rotors $(1\pm i\pm j\pm k)/2$. The two factors within a draw may be dependent. Draw the single gate from a fixed distribution and draw both gates in the two-step word independently from that same distribution. The observer has calibrated unoriented axes $i,j,k$ and can evaluate the same realized gate or word on inputs $1,i$. Their relative orientation is $T(i)\overline{T(1)}=Li\bar L$, with the total left rotor for a word. If the preparations use $R=L$ throughout, the endpoint from input $1$ is always $1$ in both experiments.

`ARGUED` Each left rotor acts on the three unoriented axes by a forward or reverse three-cycle. Every diagonal entry of the conjugation rotation matrix is the sum of two squared coordinates minus the other two, hence zero. The other entries are in $\{0,\pm1\}$, and each column is a unit vector. The resulting axis permutation has no fixed point and must be a three-cycle. Let $p$ be the probability of the forward cycle sending $i$ to $j$. Adding the steps modulo three gives the one-gate and two-gate distributions on axes $(i,j,k)$,

$$
u=(0,p,1-p),\qquad v=(2p(1-p),(1-p)^2,p^2).
$$

Returning to $i$ takes opposite directions on the two steps. For total variation $\tfrac12\sum_a|u_a-v_a|$, symmetry reduces the calculation to $p\ge1/2$. With $p_*=(\sqrt5-1)/2$, the distance is $2p(1-p)$ on $[1/2,p_*]$ and $p-(1-p)^2$ on $[p_*,1]$. The first expression decreases and the second increases, giving the sharp bound

$$
d_{\rm TV}(u,v)\ge 2(\sqrt5-2).
$$

For $b=(1+i+j+k)/2$, choose $L=R=b$ with probability $p_*$ and $L=R=\bar b$ otherwise. This attains the bound while fixing the recorded endpoint. Retaining the transported axis separates the two predicted distributions by at least about $0.4721$ in total variation. The comparison uses independent steps and a common calibrated frame. Matching the external duration of the two routes requires an additional segment-time calibration. [Gate order and spin transport](#clock-cut-native-cyclic-spin-clock)

<a id="clock-cut-native-one-two-chiral-readout"></a>

**Which phase measurement distinguishes one gate from a two-gate realization of the same bilateral transport?** `MODEL` Native address $30030$ has rotor pair $(b,b)$ with $b=(1+i+j+k)/2$, and address $1$ has the inverse pair $(\bar b,\bar b)$. Execute $30030$ once in one arm and $1$ twice in the other in a common frame. Since $b^3=-1$, the second word has rotor pair $(-b,-b)$. For every quaternion $q$ we have $(-b)q\overline{(-b)}=bq\bar b$. Even the full four real coordinates give the same endpoint transport. For $q=i$ the two routes are $i\to j$ and $i\to k\to j$. Interpolating by short great-circle arcs between successive axes gives total lengths $\pi/2$ and $\pi$. At the same angular speed they take different times. [Single-sided signs of native half-turn words](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)

`ARGUED` The relative element for these words in the cover $\operatorname{Spin}(4)=\mathrm{SU}(2)_L\times\mathrm{SU}(2)_R$ of four-dimensional rotations is the central pair $(-1,-1)$. Suppose an instrument can coherently apply the **specified signed left rotor in each arm** to the same normalized chiral spinor $\psi$, with calibrated relative scalar phase. The outputs are $b\psi$ and $-b\psi$, giving bright-port probability $\|(b\psi-b\psi)/2\|^2=0$ at zero recombination phase. A control using the same lift in both arms gives probability $1$. An implementation of only the bilateral quaternion map specifies the rotation. The chiral reading additionally requires implementing its chosen lift and preserving the relative sign.

<a id="clock-cut-samples-native-sixfold-projection-transport"></a>

**When a native gate sequence returns to the identity, does cutting with the memory window on every beat return the same direction?** `MODEL` Let $q=(1+i+j+k)/2$ in §38.18. Start at $1$ and multiply on the right by $q$ each beat. Address $7$ followed by $330$ implements this operation. Their left and right factors are $\bar q,(1+i-j-k)/2$ and $q,(1-i+j-k)/2$, respectively. In the composed action $x\mapsto Lx\bar R$, the left factors multiply to one and the right factors to $\bar q$. Allow a binary projective measurement on the real four-dimensional amplitudes embedded in a complex four-dimensional Hilbert space. Its retained real plane is $V=\operatorname{span}_{\mathbb R}(1,n)$, where $n=(3i+j+k)/\sqrt{11}$. Write $P$ for its orthogonal projection and use squared norms for probabilities. Assign equal gate times in both experiments and switch the projection on at the specified instants.

`ARGUED` Left multiplication by an element of $V$ preserves both $V$ and $V^\perp$, so $P(xq)=xP(q)$ for $x\in V$. On each projected beat,

$$
P(q)=\frac12+\frac{5n}{2\sqrt{11}},\qquad
s=\|P(q)\|^2=\frac9{11},\qquad z=\frac{P(q)}{\sqrt s}=\frac{\sqrt{11}+5n}{6}.
$$

Since $q^3=-1$, projection only at the end of six beats accepts with certainty and leaves the state $1$. With projection on every beat, all six accept with probability $(9/11)^6$ and the conditional output is $z^6=(679-80\sqrt{11}\,n)/729$. Even a final measurement of just the initial ray gives return probability $(679/729)^2$ among the fully retained runs. The six gate beats are identical. Their different observation schedules yield separate predictions for the number of retained runs and their endpoint counts.

Conditioning on $m$ acceptances gives $z^m$. These conditional states are dense on the phase circle. If $z$ were a root of unity then $(z+\bar z)^2$ would be an algebraic integer. Its value here is the rational noninteger $11/9$, so the angle is an irrational multiple of a turn. The probability of obtaining the $m$th conditional state is $(9/11)^m$, giving the sample cost alongside phase reachability.

<a id="clock-cut-samples-native-sixbeat-unread-all-trials"></a>

**If the intermediate cuts are measured but all trials are kept and their records are ignored, can the final port still distinguish the schedules?** `MODEL` Start at $1$, multiply on the right by $q=(1+i+j+k)/2$ in each of six beats, and compare the segment lengths $(1,1,4)$ and $(2,2,2)$. At each segment end perform an ideal projective measurement of the same plane $V=\operatorname{span}_{\mathbb R}(1,n)$ and its orthogonal complement, $n=(3i+j+k)/\sqrt{11}$. Include both outcomes in the total sample. Detect the fixed final ray $(1+n)/\sqrt2$, a refinement compatible with the last plane measurement.

`ARGUED` Choose the pure unit $m$ along the imaginary component of $q$ perpendicular to $n$. Write $q=A+B m$, where $s=9/11$, $z=(\sqrt{11}+5n)/6$, $A=\sqrt s\,z$ and $B=\sqrt{1-s}$. For $a,b\in V$, right multiplication of $a+bm$ by $q$ sends the two components to $(aA-bB,\ aB+b\bar A)$. From either plane the probability of staying in it is $s$. A segment whose length is divisible by three multiplies by a real sign and stays with certainty. All other segments have stay probability $s$. For $R$ segments of length not divisible by three, the difference between in-plane and out-of-plane probabilities is multiplied by $2s-1$ each time, giving final in-plane probability $[1+(2s-1)^R]/2$. Both schedules here give $837/1331$.

Since $q^4=-q$, the first schedule acts on density matrices like three applications of right multiplication by $q$, each followed by a measurement. The second acts like three applications of right multiplication by $q^{-1}$ since $q^2=-q^{-1}$. In the first schedule, staying inside for all three segments has weight $s^3$ and endpoint ray $z^3$. Three more histories leave the plane and return, each with weight $w=s(1-s)^2$. Switching planes after segments $1,2$ or $1,3$ or $2,3$ gives the rays $z,\bar z,z$, respectively. The inverse operations give the conjugate rays. The detector clicks with probability $(1+\sin2\theta)/2$ on a ray $e^{n\theta}$. Adding up all trials gives the two final click probabilities

$$
p_{(1,1,4)}=\frac{837-70\sqrt{11}}{2662},\qquad
p_{(2,2,2)}=\frac{837+70\sqrt{11}}{2662}.
$$

Their difference is $70\sqrt{11}/1331$. Every history returning to the plane contributes to this port calculation. Trials ending outside give zero clicks at that port and count toward the total.

<a id="clock-cut-samples-native-one-two-cut-transport"></a>

**How can one decide whether one or two intermediate orthogonal cuts of a closed gate word are equivalent?** `MODEL` Each beat implements right multiplication by $q=(1+i+j+k)/2$ with addresses $7,330$. Use the same memory plane $V=\operatorname{span}_{\mathbb R}(1,n)$, $n=(3i+j+k)/\sqrt{11}$. Divide $6N$ beats into positive integer segment lengths $\ell_1,\ldots,\ell_b$ and project at the end of every segment, including the final endpoint. The gate word, timing, starting state $1$ and final analyzer are common to all schedules. If readout takes time, reserve the same readout slots in both schedules. Six beats use twelve bilateral address instructions. The Lüders measurement preserves coherence within each of the two planes. Put $s=9/11$ and $z=(\sqrt{11}+5n)/6$.

`ARGUED` Write each $\ell_j=3t_j+d_j$ with $d_j\in\{-1,0,1\}$. Let $R=\sum_j|d_j|$ and $D=\sum_jd_j$, so $3\mid D$. Since $q^3=-1$, projection at the end of a segment multiplies states in $V$ by $(-1)^{t_j}s^{|d_j|/2}z^{d_j}$. The probability of retaining every segment and the conditional endpoint are

$$
p_{\rm keep}=s^R,\qquad x_{\rm keep}=(-z^3)^{D/3}.
$$

Here $\sum_jt_j=2N-D/3$. The phase $z$ has irrational turn angle since $(z+\bar z)^2=11/9$ would have to be an integer if $z$ were a root of unity. Thus two schedules agree on both retention probability and the full conditional ray exactly when their pairs $(R,D)$ agree. With just one intermediate projection the centered residues of the two segments are opposites, giving $D=0$. The loss of samples still depends on $R$.

In six beats cut after beats $1,2$, or after beats $2,4$. The segment lengths are $(1,1,4)$ and $(2,2,2)$. Both have two intermediate cuts and the same retention probability $(9/11)^3$. Their values of $D$ are $3$ and $-3$, giving conditional endpoints $(8\sqrt{11}-5n)/27$ and $(8\sqrt{11}+5n)/27$, respectively. Using the same final ray $(1+n)/\sqrt2$, the second schedule has a conditional click probability higher by $80\sqrt{11}/729$. Total beats, cut count and survival alone omit this measurable transport difference.

Allowing a cut or no cut between adjacent beats gives $2^{6N-1}$ schedules. Counts $a,b$ of the $+1,-1$ residues determine $(R,D)$ bijectively. Their feasibility conditions are $a+2b\le6N$ and $3\mid(a+2b)$. The respective shortest segments have one and two beats, and a surplus multiple of three can be added to any segment. For $a=b=0$ use a single segment. With $a+2b=3j$, there are $\lfloor3j/2\rfloor+1$ possible values of $b$. Summing over $j=0,\ldots,2N$ gives exactly $3N^2+3N+1$ distinguishable endpoint readout pairs. The $32$ six-beat schedules give $7$ pairs, and the $2048$ twelve-beat schedules give $19$.

<a id="clock-cut-samples-sixbeat-one-bit-memory"></a>

**If the observer may retain only one bit before the final segment starts, what should it record?** `MODEL` In the [six-beat all-trial experiment](#clock-cut-samples-native-sixbeat-unread-all-trials) let intermediate outcomes $J_1,J_2$ be zero inside the plane and one outside. Encode them as one classical bit and condition the final measurement on it. Encoding is completed before the last operation, and the prescribed path evolution continues. Fix the input, equal priors and full four-mode final readout.

`ARGUED` In units $h=\sqrt{11}/1331$, the terminal blocks of the difference $B-A$ at each intermediate label have zero diagonal. Their off-diagonal entries are listed below. Add rows assigned to the same bit within each column, take absolute values, then sum over both columns and both bit values. Multiplication by $h$ gives the joint trace distance.

| $J_1J_2$ | Ends inside | Ends outside |
| --- | --- | --- |
| $00$ | $80$ | $35$ |
| $01$ | $-10$ | $0$ |
| $10$ | $-10$ | $0$ |
| $11$ | $10$ | $-35$ |

If $00,11$ share a group, the outside column cancels and the inside contributes at most $110$. If these rows are separated, the outside contributes $70$. One inside group contains $80$ and the other $10$. Assigning both negative entries to the latter maximizes the sum of absolute values at $90$. The best one-bit distance is thus $160h$, giving equal-prior success probability $(1+160h)/2$. Recording whether both cuts were inside achieves it. Randomized encoding is a mixture of deterministic encodings and cannot improve the bound by convexity of trace distance.

With no intermediate bit, the column sums give $70h$. With both bits, summing absolute values separately by row and column gives $180h$. The best single-trial success probabilities with these three memory budgets are about $58.72\%,69.93\%,72.43\%$, respectively. These values use the record together with the final state. The intermediate labels by themselves have the same distribution for both schedules.

<a id="clock-cut-samples-native-luders-gate-process-test"></a>

**Can random native words reproduce an unread memory cut?** `MODEL` Complexify the four real quaternion modes. A pure unit quaternion $n$ defines the memory plane $V=\operatorname{span}\{1,n\}$. The involution $J_n(x)=nx\bar n$ acts as $+1$ on $V$ and $-1$ on $V^\perp$. Apply an unread cut with probability $\lambda\in[0,1]$ and pass the input through otherwise. The resulting Lüders channel sends $\rho$ to $(1-\lambda/2)\rho+(\lambda/2)J_n\rho J_n^\dagger$. For comparison, draw a word in the gates of §38.18 independently of the input on each trial. Each word acts as a bilateral rotation $U_{L,R}(x)=Lx\bar R$, with $L,R$ ranging over the $24$ Hurwitz units. Simultaneous negation leaves the rotation unchanged. There are $288$ rotations and $144$ channels after identifying rotations differing by an overall sign. The word acts on the system alone. Joint preparation and measurement of the probe and reference belong to the test apparatus. The cross-plane coherence multiplier is $1-\lambda$.

Prepare a maximally entangled input and reference of equal dimension. Write $|U\rangle\!\rangle$ for the normalized vector after applying $U$ to the input. Its inner product with $|W\rangle\!\rangle$ is $\operatorname{tr}(U^\dagger W)/4$. In a single measurement, read the probabilities $A,B$ on the orthogonal rays $|I\rangle\!\rangle,|J_n\rangle\!\rangle$, with a third outcome for their complement. Set $M=\max_i|n_i|$ and $S=\sum_i|n_i|$. `ARGUED` Every native mixture obeys the following inequality, with attainable slope.

$$
 B\le t_n(1-A),\qquad t_n=\max\{M^4,S^4/15\}.
$$

The real trace identity $\operatorname{tr}(U_{a,b})/4=\Re(a)\Re(b)$ gives $A=(\Re L\,\Re R)^2$ and $B=((n\cdot\Im L)(n\cdot\Im R))^2$. A real factor gives $B=0$. When both factors are imaginary coordinate units, the largest ratio $B/(1-A)$ is $M^4$. When both are half-integral units, $A=1/16$, and aligning signs with $n$ attains $S^4/15$. The mixed type gives at most $M^2S^2/4$, bounded by the geometric mean of the preceding two bounds. The linear inequality extends to random words.

An unread cut gives $(1-\lambda/2,\lambda/2)$. Every noncoordinate axis has $M<1$ and $S^4\le9$, so a cut of any positive strength exceeds the native bound. On a coordinate axis, $J_n$ itself is native and the two-term mixture implements the cut exactly. For the six-beat axis $n=(3i+j+k)/\sqrt{11}$, we have $t_n=81/121$. Assigning scores $t_n,1,0$ to the three outcomes gives a mean score at least $20\lambda/121$ higher for the cut than for any random native word. This bound compares the statistics of the specified operations on a common probe. Admitting $J_n$ as an extra operation also implements the same channel by random phase flips. [Choi's map–matrix correspondence](https://doi.org/10.1016/0024-3795(75)90075-0)

<a id="clock-cut-samples-sixbeat-infer-hidden-cuts"></a>

**If either intermediate measurement can be disabled, do the terminal counts recover the joint switching law?** `MODEL` Fix the [six-beat schedule](#clock-cut-samples-native-sixbeat-unread-all-trials) $(1,1,4)$ and initial ray $1$. On each trial draw classical bits $a,b\in\{0,1\}$ controlling the first and second intermediate windows. An enabled window performs an ideal unread Lüders measurement. A disabled window passes the state coherently. Write $w_{ab}$ for the four joint probabilities. Switches are independent of the probe, and the preparation law is common to the trials. Always measure the same orthonormal final basis $(1\pm n)/\sqrt2,(m\pm nm)/\sqrt2$. Let $I$ be the total probability of the first two ports, $X$ their positive-minus-negative difference, $Y$ the corresponding difference on the last two ports, and $h=\sqrt{11}/1331$.

`ARGUED` The four preparations give the table below. With only one cut enabled let $A+Bm$ be the right rotor accumulated before that cut, with $A\in V$ and $B$ real. The remaining beats invert this rotation by the end of the word. At the first cut $A$ is proportional to $z$, and at the second to $\bar z$, up to a real sign. The two unread branches both lie on ray $1$ when detected inside. Outside they lie on ray $Am$ with total probability $2s(1-s)=36/121$, where $s=9/11$. This gives opposite $Y$ values for the two single cuts. With both enabled the outside off-diagonals cancel across the eight histories.

| $(a,b)$ | $I$ | $X/h$ | $Y/h$ |
| --- | --- | --- | --- |
| $(0,0)$ | $1$ | $0$ | $0$ |
| $(1,0)$ | $85/121$ | $0$ | $110$ |
| $(0,1)$ | $85/121$ | $0$ | $-110$ |
| $(1,1)$ | $837/1331$ | $-70$ | $0$ |

Thus $w_{11}=-X/(70h)$. Putting $u=w_{10}+w_{01}$ and $v=w_{10}-w_{01}$ gives

$$
u=\frac{1-I-(494/1331)w_{11}}{36/121},\qquad v=\frac{Y}{110h}.
$$

The two probabilities of just one enabled cut are $(u+v)/2,(u-v)/2$, and the probability of both disabled is $1-u-w_{11}$. All population weights must be nonnegative. Conversely, any nonnegative weights recovered this way give a switch preparation consistent with the four port probabilities. Within this model the two enable bits are independent exactly when $w_{00}w_{11}=w_{10}w_{01}$. The inversion uses a single measurement setting with three independent probabilities for the three degrees of freedom of the joint law.

<a id="clock-cut-samples-native-cut-most-sensitive-axis"></a>

**Which memory axis makes an unread cut easiest to distinguish from random native words in the three-port experiment?** Use the [same three probe outcomes](#clock-cut-samples-native-luders-gate-process-test). Let $p_\lambda=(1-\lambda/2,\lambda/2,0)$ denote the unread-cut distribution and $\mathcal C_n$ the set of distributions obtained by measuring random native words at axis $n$. `ARGUED` In total variation $d(p,q)=\tfrac12\sum_j|p_j-q_j|$, this experiment gives

$$
 \min_{p\in\mathcal C_n}d(p,p_\lambda)=\frac{\lambda}{2}(1-t_n).
$$

The three scores $(t_n,1,0)$ belong to $[0,1]$, so the difference in their means gives a lower bound on total variation. Choose a native word attaining slope $t_n$ with first-port probability $A_*$ equal to $0$ or $1/16$. Taking this word with probability $\lambda/[2(1-A_*)]$ and the identity otherwise matches the target at the first port. The entire deficit at the second port appears in the third and gives equality. This distance concerns the fixed three-outcome measurement.

Put $c=15^{1/4}$ and $k=t_n^{1/4}$. The absolute components of $n$ are at most $k$ and sum to at most $ck$. Since $1<c<2$, the maximum sum of their squares under these constraints is $k^2[1+(c-1)^2]$. Transferring mass from a smaller positive component to a larger component below its cap strictly increases the sum of squares. A unit axis has squared norm one. Up to signs and permutations, the unique minimizing direction and slope are therefore

$$
 n_*=\frac{(1,c-1,0)}{\sqrt{1+(c-1)^2}},\qquad
 t_{n_*}=\frac{1}{[1+(c-1)^2]^2}.
$$

For $\lambda>0$ the largest observable distance is about $0.36673719\,\lambda$. The optimal ratio of the nonzero coordinates is irrational. Rational projective axes can approach it. For example, the integer direction $(31,30,0)$ gives slope $923521/3463321$ and observable distance about $0.36667118\,\lambda$. Varying the axis of the cut and its matching readout compares these designs at the same cut strength with the same probe and native word set.

<a id="clock-cut-samples-sixbeat-optimal-final-port"></a>

**Could a more elaborate final detector distinguish the two six-beat schedules more reliably?** `MODEL` Use the [all-trial port experiment](#clock-cut-samples-native-sixbeat-unread-all-trials). Fix the input real ray to $1$ and assign equal priors to $A=(1,1,4)$ and $B=(2,2,2)$. Each segment ends with a Lüders measurement preserving coherence within each plane. Discard the labels and allow any final measurement on the four modes. Put $h=\sqrt{11}/1331$, $s=9/11$ and $z=e^{n\alpha}=(\sqrt{11}+5n)/6$.

`ARGUED` Let $F$ be the set of segment ends at which the occupied plane switches. Each segment stays with probability $s$, so both schedules give each $F$ weight $s^{3-|F|}(1-s)^{|F|}$. Use the ordered real basis $(1,n)$ or $(m,nm)$ in the terminal plane. If the forward state has angle $j\alpha$, the inverse schedule gives angle $-j\alpha$, up to ray sign. Inside this pairs $z^j$ with $z^{-j}$, and outside it pairs $z^jm$ with $z^{-j}m$. The two ray projectors have identical diagonal entries. The last row below gives each unnormalized off-diagonal entry of $B-A$ in units of $h$, equal to the history weight times $-\sin(2j\alpha)/h$.

| $F$ | $\varnothing$ | $12$ | $13$ | $23$ | $1$ | $2$ | $3$ | $123$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Terminal plane | $V$ | $V$ | $V$ | $V$ | $Vm$ | $Vm$ | $Vm$ | $Vm$ |
| $j$ | $3$ | $1$ | $-1$ | $1$ | $-2$ | $0$ | $2$ | $0$ |
| Off-diagonal entry divided by $h$ | $80$ | $-10$ | $10$ | $-10$ | $-35$ | $0$ | $35$ | $0$ |

Adding within each plane leaves off-diagonal entry $70h$ in $V$ and zero in $Vm$. The eigenvalues of the output difference are $70h,-70h,0,0$, giving trace distance $70h$. At the fixed input the best single-trial success probability is $(1+70h)/2$. The positive eigenvector is the port $(1+n)/\sqrt2$ already used in the experiment. If the final receiver also gets both intermediate outcomes, the contributions can be distinguished by history and the joint trace distance is $180h$. If the final detector records only a click or no click at the original binary port, the full history gives classical total variation $110h$, since both directions in every outside history yield no click. The labels have the same probabilities under both schedules. They improve discrimination by conditioning the final readout. [Watrous, binary state discrimination](https://cs.uwaterloo.ca/~watrous/TQI/)

## Three-event clock bounds and preparation measures {#clock-field-three-event-preparations}

<a id="clock-field-rational-equatorial-budget"></a>

**When does a travelling clock realize the rational time–space allocation of the minimal arc body?** `MODEL` For $\nu\in\mathbb Q\cap[0,1]$ put $q=(1-\nu^2)/(1+\nu^2)$ and $r=2\nu/(1+\nu^2)$. The rational identity $q^2+r^2=1$ parametrizes a quarter of the unit circle. When $r$ is a disk radius in units of the largest radius, $r^2$ is the area fraction. Give these numbers clock meaning by specifying an inertial laboratory in flat spacetime. Two events take place at the same position a laboratory time $T$ apart. Require the travelling clock to reach transverse distance $d=rcT/2$ at $T/2$ and return to its starting point at $T$. Here $r$ is the midpoint displacement in units of the light travel distance over half the experiment.

`ARGUED` Every admissible causal trajectory satisfies the proper-time bound
$$
\frac{\tau}{T}=\frac1T\int_0^T\sqrt{1-|\boldsymbol v(t)|^2/c^2}\,dt
\ \le\ \sqrt{1-r^2}=q.
$$
The displacement fixes the mean velocity vector on each half, with magnitude $rc$ on both. Apply Jensen's inequality separately on each half to the concave function $\sqrt{1-|\boldsymbol v|^2/c^2}$. For $r<1$ equality requires a constant velocity vector on each leg up to a set of zero duration, allowing an ideal reversal at the midpoint. At $r=1$ each half must follow a light ray and the proper time vanishes. Rotating the outgoing azimuth changes the path while preserving equality and the common laboratory tick.

For $\nu=1/3$ we have $r=3/5,\ q=4/5$. Now travel a full circle of diameter $d$ at constant speed, passing the start, its antipode and the start again at exactly the same three times. The required speed is $\pi r c/2$, giving $\tau/T=\sqrt{1-9\pi^2/100}\simeq0.33427$. At $\nu=1/2$ the rational upper bound is $3/5$, while completing this circle on time would require $2\pi c/5>c$. Interpreting equality as the reading of a particular clock therefore requires its path and speed protocol. The specified equatorial displacement and reunion event give the sharp bound above. [Reunion clocks on equal-length Taiji paths](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-reunion-gyroscope)

<a id="clock-field-equator-acceleration-limited-clock"></a>

**If the clock must stop at the equator before returning, how far can it travel and how much proper time can it accumulate?** `MODEL` Use the [rational equatorial budget](#clock-field-rational-equatorial-budget). In an inertial laboratory in flat spacetime a clock is at rest at times $0,T/2,T$, at positions $0,d,0$. Its motion is confined to a line. Its proper acceleration has magnitude at most $a>0$ almost everywhere, with momentum absolutely continuous in laboratory time and instantaneous switches of acceleration allowed. Take $T>0$ and set $H=T/2$, $r=d/(cH)$ and $A=aT/(4c)$. With an instantaneous unrestricted turnaround the greatest proper-time ratio is $q=\sqrt{1-r^2}$.

`ARGUED` Reset laboratory time to zero on each half, take the positive direction toward that leg's destination and put $u=\gamma v/c$. Then $v/c=u/\sqrt{1+u^2}$ and $|\dot u|\le a/c$. Rest at both ends gives the pointwise upper bound $|u(t)|\le b(t)=(a/c)\min(t,H-t)$. For $0\le h\le A$ put $u_h(t)=\min(h,b(t))$. Integration over the acceleration, cruise and deceleration intervals gives the normalized displacement and proper-time ratio on each leg,

$$
r(h)=\frac{h}{\sqrt{1+h^2}}+\frac{1/\sqrt{1+h^2}-1}{A},
\qquad Q(h)=\frac{\operatorname{arsinh}h}{A}+\frac{1-h/A}{\sqrt{1+h^2}}.
$$

The peak $h$ corresponds to speed $ch/\sqrt{1+h^2}$. Since $r'(h)=(1-h/A)/(1+h^2)^{3/2}$, the function $r(h)$ increases strictly from zero to $r(A)=(\sqrt{1+A^2}-1)/A$. This is also the farthest reachable equator since $u_A=b$ gives the largest forward velocity at every time. The [earliest rest-to-rest arrival](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes) gives the same feasible range $0\le r\le r(A)<1$. For feasible $r$, choose the unique $h$ with $r(h)=r$. At each time the maximum of $(1+hu)/\sqrt{1+u^2}$ over $u\le b(t)$ is attained at $u_h(t)$. Its integral is proper time plus $h$ times displacement divided by $c$. The displacement is fixed. Reversing this motion on the return leg therefore attains the greatest round-trip proper-time ratio $Q_a(r)=Q(h)$, giving elapsed proper time $TQ_a(r)$.

Take $\nu=1/3$, so $r=3/5$. The smallest acceleration limit permitting this excursion satisfies $aT/c=8r/(1-r^2)=15/2$, giving $h=A=15/8$. The maximum proper-time ratio is $8\log(4)/15\simeq0.73936$. The ideal instantaneous reversal gives $4/5$. This difference can be tested with a traveling clock while the laboratory time budget and the midpoint event are held fixed.

<a id="clock-field-equator-bounded-clock-range"></a>

**Which proper times can a traveling clock attain under the same acceleration cap and equatorial budget?** `MODEL` Keep the [three rest events](#clock-field-equator-acceleration-limited-clock) and require monotone motion toward the destination on each straight half-trip, allowing time at rest. Write $H=T/2$, $A=aH/(2c)>0$, $r=d/(cH)$ and $B(s)=s/\sqrt{1+s^2}$. Accelerating from rest to momentum parameter $s$ at the allowed limit and decelerating to rest at the opposite limit consumes a fraction $s/A$ of the leg. The two ramps contribute normalized displacement $D(s)=(\sqrt{1+s^2}-1)/A$ and fractional proper-time loss $F(s)=(s-\operatorname{arsinh}s)/A$ relative to laboratory time on the leg.

`ARGUED` For $0<r\le D(A)$ put $h=\sqrt{(1+Ar)^2-1}$. Let $p$ be the cruise parameter of the preceding maximum-time schedule, determined by $D(p)+(1-p/A)B(p)=r$. The attainable round-trip proper-time ratios fill the closed interval
$$
1-F(h)\ \le\ \frac{\tau}{T}\ \le\ Q(p)
=\frac{\operatorname{arsinh}p}{A}+\frac{1-p/A}{\sqrt{1+p^2}} .
$$
For the lower bound, let $k$ be the peak momentum parameter on one leg. For any continuous nonnegative $f$ on $[0,k]$, split at the first time the peak is reached. On each portion, $\int f(u)|\dot u|\,dt\ge\int_0^k f(s)\,ds$. The bound $|\dot u|\le2A/H$ thus gives the leg average $\langle f(u)\rangle\ge A^{-1}\int_0^k f(s)\,ds$. Taking $f=B$ yields $D(k)\le r$ and hence $k\le h$. Set $g(s)=s/(\sqrt{1+s^2}+1)$, so $gB=1-1/\sqrt{1+s^2}$ is the instantaneous clock loss. Taking $f(s)=[g(k)-g(s)]B(s)$ bounds the average loss above by $F(k)+(r-D(k))g(k)$. Its derivative with respect to $k$ is $(r-D(k))g'(k)\ge0$, so the loss is at most $F(h)$.

For each $p\le k\le h$, use the two saturated ramps, cruise at their peak $k$ for a fraction $C=(r-D(k))/B(k)$ of the leg, and spend the remaining time at rest. Since $D(k)\le r$ and $D(k)+(1-k/A)B(k)$ increases with $k$, the cruise fraction satisfies $0\le C\le1-k/A$. The resulting clock ratio varies continuously from $Q(p)$ to $1-F(h)$. Repeating the schedule on the return gives every value in the interval. At $r=0$ the clock stays at rest. At $r=D(A)$ the endpoints coincide and both saturated ramps occupy the whole leg.

`CERT` Take $A=13/9$ and $r=6/13$. The maximum- and minimum-time legs reach peak speeds $3c/5$ and $4c/5$, corresponding to $p=3/4$ and $h=4/3$. Their respective clock ratios are $(5+9\log2)/13$ and $(1+9\log3)/13$. Send two clocks on the same trip. Give one the maximum-time leg outbound and the minimum-time leg home, and interchange the schedules for the other. Place the rest interval of each minimum-time leg before departure so both clocks arrive at rest at the equator at the stated event. At the final reunion they both read $T(6+9\log6)/26$. At the equatorial meeting they differ by $T[4-9\log(3/2)]/26\simeq0.013493T$.

<a id="clock-field-unmatched-clock-laws"></a>

**Can unpaired arc spreads and clock rates test whether they describe the same routes?** `MODEL` Use the [proper-time bound for the three prescribed events](#clock-field-rational-equatorial-budget). Each trial has rational parameter $\nu$, relative midpoint displacement $r=2\nu/(1+\nu^2)$ and geometric ceiling $Q=\sqrt{1-r^2}$. Keep the distributions of the geometric ceiling and the proper-time ratio $B=\tau/T$ from the same population, discarding the record identifiers. If spread is measured by a disk area fraction, it is $r^2=1-Q^2$. A spectral detector of $B$ requires its constant rate for each trial to be calibrated to that trial’s $\tau/T$. Take the two marginal laws as inputs. Allow piecewise causal trajectories in flat spacetime with ideal instantaneous turns, constrained by the three events. [Recovering a clock-rate law from all-delay zero readings](ch03-s04-s09-s01-prime-jump-calibration.md#jump-all-delay-clock-law)

`ARGUED` Write $F_X(x)=\Pr(X\le x)$. Among all pairings with these marginals, the smallest fraction violating $B\le Q$ is
$$
p_*=\sup_x [F_Q(x)-F_B(x)]_+.
$$
At each threshold, $\Pr(Q\le x<B)$ is at least $F_Q(x)-F_B(x)$. Conversely, take $U$ uniform on $(0,1)$ and set $B=F_B^{-1}(U)$ and $Q=F_Q^{-1}((U+p_*)\bmod 1)$, using left quantiles and ignoring null endpoints. For $0<U<1-p_*$, the inequality $F_B\ge F_Q-p_*$ gives $B\le Q$. Thus $p_*=0$ is exactly the criterion for a compatible pairing. It also suffices for geometric realization. Given $0\le B\le Q$, let $a=\sqrt{1-B^2}\ge r$. During the outward half, use velocities $+ac,-ac$ along the displacement axis for fractions $(1+r/a)/2,(1-r/a)/2$ of that half, then retrace the route in reverse. The three events are attained at constant speed magnitude. Stay at rest if $a=0$. For $B=0$ use piecewise light rays and their vanishing proper time. A prescribed circular guide or a bound on acceleration can further restrict feasibility. [Minimum disagreement probability for stochastic order, del Barrio et al.](https://arxiv.org/abs/1804.02905)

`ARGUED` Along each feasible trajectory let $w=\boldsymbol v/c$, $f=\sqrt{1-|w|^2}$ and let $\mu$ be the mean of $w$ on the current half. Write $\langle\cdot\rangle_t$ for the average over the full laboratory duration. Since $|\mu|=r$ on both halves and $\langle f\rangle_t=B$, expanding the squares gives
$$
\left\langle|w-\mu|^2\right\rangle_t+\operatorname{Var}_t(f)=Q^2-B^2.
$$
Thus the two unpaired second moments give the population mean of the sum of the two dispersions as $\mathbb E Q^2-\mathbb E B^2$. In a feasible population it vanishes exactly when almost every trajectory has constant velocity vector on each half, up to zero time. The constant-speed construction above puts the entire difference into the first term. The outgoing azimuth remains free. [Scalar speed variance at fixed path length](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-proper-speed-budget)

`CERT` Take $\nu=1/2,1/3$ with equal weights, giving ceilings $Q=3/5,4/5$. If the two equally weighted readings are $B=1/2,17/20$, the mean test passes with $\mathbb EB=27/40<7/10=\mathbb EQ$. So does the second-moment test, since $\mathbb EB^2=389/800<1/2=\mathbb EQ^2$. Yet the threshold $x=4/5$ gives $p_*=1/2$, so at least half the records violate the three-event geometry. Changing $17/20$ to $3/4$ gives $p_*=0$ and a mean combined dispersion of exactly $1/2-13/32=3/32$.

<a id="clock-field-sharp-velocity-dispersion"></a>

**How much velocity variation does a paired clock record require?** `MODEL / ARGUED` In the [three-event variance identity](#clock-field-unmatched-clock-laws), fix the relative midpoint displacement $r$ and the measured proper-time ratio $B$, with $r^2+B^2\le1$. Write $V=\langle|w-\mu|^2\rangle_t$ for the dispersion of the velocity vector about its mean on each half. For $B>0$ put $k=\min\{1,(1-r)/B\}$ and $g(y)=2y/(1+y^2)$. With piecewise light rays and ideal turns allowed, the exact range is
$$
1-r^2-Bg(k)\le V\le1-r^2-B^2.
$$
When $B=0$ the only value is $V=1-r^2$. For the lower bound reweight laboratory time by $f/B$, where $f=\sqrt{1-|w|^2}$. Set $y=f/(1+|w|)\in[0,1]$, so $g(y)=f$ and $fy=1-|w|$. The reweighted mean of $y$ is $(1-\langle|w|\rangle_t)/B\le k$, since the mean velocity on each half has magnitude $r$. The function $g$ is increasing and concave on $[0,1]$, hence $\langle f^2\rangle_t/B\le g(k)$. Substituting in $V=1-r^2-\langle f^2\rangle_t$ gives the lower bound. The upper bound follows from $\langle f^2\rangle_t\ge B^2$.

Constant speed magnitude with timed reversals realizes the upper endpoint. For the lower endpoint when $k<1$, spend a fraction $B/g(k)$ of each half moving at relative speed $(1-k^2)/(1+k^2)$ and the rest following a light ray in the same direction. Reverse the direction for the return half. The condition $B^2\le1-r^2$ gives $B/g(k)\le1$. When $k=1$, spend fraction $B$ at rest and fractions $(1-B+r)/2,(1-B-r)/2$ on forward and backward rays relative to each half's displacement. Both fractions are nonnegative. Each construction gives the prescribed half-displacements and total proper time. Rescale and concatenate the two endpoint schedules in each half in any fixed proportion to reach every intermediate value. Light rays contribute zero proper time. A material clock with a speed cap below $c$ still satisfies the lower bound, with attainability depending on the cap.

`CERT` The rational parameter $\nu=1/3$ gives $r=3/5$. If the clock reads $B=2/3$, then $k=3/5$, $g(k)=15/17$ and $22/425\le V\le44/225$. The lower-endpoint route spends $34/45$ of each half moving at $8c/17$ and the remaining $11/45$ on a forward light ray. The two routes share all three events and the proper time between adjacent events, although their velocity dispersions differ.

<a id="clock-field-unpaired-clock-confidence"></a>

**How reliably do unequal samples detect incompatibility when the clocks have measurement error?** `MODEL` Let $Q$ be the displacement ceiling, $B$ the proper-time ratio and $p_*=\sup_x[F_Q(x)-F_B(x)]_+$ the minimum fraction of violations over all pairings. Fix the sample sizes $m,n$ in advance. The $m$ true geometric observations are independent and identically distributed within their sample, as are the $n$ true clock observations within theirs. The samples may depend on one another. Each record supplies a deterministic enclosure $[Q^-,Q^+]$ or $[B^-,B^+]$ for its true value. An interval $[r^-,r^+]\subset[0,1]$ for relative displacement gives $Q^-=\sqrt{1-(r^+)^2}$ and $Q^+=\sqrt{1-(r^-)^2}$. For nonnegative intervals $[\tau^-,\tau^+]$ and $[T^-,T^+]$ on proper and laboratory durations, with $T^->0$, intersect $[\tau^-/T^+,\tau^+/T^-]$ with $[0,1]$ to get the clock enclosure. [Geometric feasibility without pairing](#clock-field-unmatched-clock-laws)

`ARGUED` Let $\widehat F$ denote the empirical distribution function of the indicated endpoints, assigning weight $1/m$ or $1/n$ to each record in its own sample. For $0<\alpha<1$, compute
$$
D_-=\sup_x[\widehat F_{Q^+}(x)-\widehat F_{B^-}(x)]_+,\qquad
D_+=\sup_x[\widehat F_{Q^-}(x)-\widehat F_{B^+}(x)]_+,\qquad
E=\sqrt{\frac{\log(4/\alpha)}{2m}}+\sqrt{\frac{\log(4/\alpha)}{2n}}.
$$
Both suprema can be computed by scanning the distinct interval endpoints. With probability at least $1-\alpha$,
$$
\max(0,D_--E)\le p_*\le\min(1,D_++E).
$$
The endpoint distributions bracket the latent empirical distributions. The two-sided Dvoretzky–Kiefer–Wolfowitz inequality on each latent sample gives failure probability at most $\alpha/2$ per sample. A union bound yields the stated interval. Rejecting $p_*=0$ when $D_->E$ has false-rejection probability at most $\alpha$, even for a threshold chosen after observing the data. If $u_Q,u_B$ bound the respective interval widths in advance, the condition $\sup_x[F_Q(x-u_Q)-F_B(x+u_B)]>2E$ gives detection probability at least $1-\alpha$. Indeed $Q^+\le Q+u_Q$ and $B^-\ge B-u_B$, so $D_-$ falls at most $E$ below this population supremum on the same event. [Massart’s two-sided empirical distribution bound](https://doi.org/10.1214/aop/1176990746)

`CERT` Give each ceiling $Q=3/5,4/5$ equal weight and each ratio $B=1/2,17/20$ equal weight. Allow absolute measurement errors of at most $0.01$ and report intervals of half-width $0.01$ about each reading. Each interval has width at most $0.02$. At $x=0.825$ the difference $F_Q(0.805)-F_B(0.845)=1/2$. For $m=800,n=200,\alpha=0.05$, one has $E<0.157$, satisfying the detection criterion. If each realized sample contains equal counts at its two respective levels, then $D_-=1/2$ for any allowed measurement errors, and the reported $95\%$ confidence lower bound exceeds $0.343$. Conversely, at fixed $Q=0.80$, constant true clock ratios $0.79$ and $0.81$ can both produce the reading $0.80$ on every trial. Their minimum violation fractions are zero and one. Repetition at this precision cannot distinguish them.

<a id="clock-field-three-preparation-measures"></a>

**Does a common arrival time determine the clock-rate distribution an observer reads?** `MODEL` In the three-event experiment, use routes with constant velocity on each half. All routes reunite at laboratory time $T$, with clock ratio $X=\tau/T=(1-\nu^2)/(1+\nu^2)$ and relative midpoint displacement $r=2\nu/(1+\nu^2)$. For other routes $X$ gives a ceiling on the proper-time ratio. On the continuous completion $[0,1]$ of the rational parameters $\nu$, use $(r\cos\phi,r\sin\phi,X)$ as coordinates on the upper unit hemisphere. Draw one route per trial with an independent uniform azimuth $\phi$. Consider uniform sampling with respect to length in the parameter interval, area of the projected equatorial disk, or surface area of the hemisphere. [Three-event proper-time bound](#clock-field-rational-equatorial-budget)

`ARGUED` Write $F(x)=\Pr(X\le x)$. The first row follows from $\nu=\sqrt{(1-X)/(1+X)}$. The disk gives $\Pr(r\le a)=a^2$, and the hemisphere has area element $|dX|\,d\phi$, giving the next two rows. The means follow by integrating $1-F(x)$ over $[0,1]$.

| Preparation measure | $F(x)$ for $0\le x\le1$ | $\Pr(X\le3/5)$ | $\Pr(X\le4/5)$ | $\mathbb E X$ |
|---|---:|---:|---:|---:|
| Parameter interval length | $1-\sqrt{(1-x)/(1+x)}$ | $1/2$ | $2/3$ | $\pi/2-1$ |
| Projected disk area | $x^2$ | $9/25$ | $16/25$ | $2/3$ |
| Hemisphere surface area | $x$ | $3/5$ | $4/5$ | $1/2$ |

Mix the three preparations with classical probabilities $u,d,1-u-d$, and denote the measured fractions at the two thresholds by $P_1,P_2$. Then
$$
\binom{P_1-3/5}{P_2-4/5}
=\begin{pmatrix}-1/10&-6/25\\-2/15&-4/25\end{pmatrix}\binom{u}{d}.
$$
The determinant is $-2/125$, so the two fractions identify the mixture within this three-preparation family. The inferred weights are nonnegative and sum to one exactly when the observation lies in the closed triangle spanned by the three probability pairs in the table. These weights describe route selection on repeated trials. A prediction for coherent recombination additionally requires complex route amplitudes, propagation phases, and the recombiner.

`CERT` Finitely many rational clock ratios reproduce both threshold fractions exactly. Divide $[0,1]$ into $m$ equal cells with $6\mid m$, choosing the left endpoint of each cell as its rational preparation parameter. For the three rows respectively, assign the cell the increment of $v$, $r(v)^2$ or $1-X(v)$ between its endpoints. These rational weights are nonnegative and sum to one. Both thresholds are grid points in parameter space, at $\nu=1/2,1/3$, so this assignment preserves the mass on each side. Since $|X'(\nu)|=4\nu/(1+\nu^2)^2\le2$, each rounded reading moves by at most $2/m$. Thus the finite mean converges to its value in the table with the same bound. Clock readings are independent of azimuth, so finitely many equally weighted azimuths suffice to reproduce the same threshold statistics.

<a id="clock-field-preparation-threshold-spacing"></a>

**Do any two distinct clock thresholds distinguish the three preparations, and which errors depend on their spacing?** `MODEL / ARGUED` In the classical mixture of the [three continuous preparations](#clock-field-three-preparation-measures), let $u,d,1-u-d$ be the weights for parameter length, disk area and hemisphere area. At an interior threshold $x$ write $P(x)=\Pr(X\le x)$, $v=\sqrt{(1-x)/(1+x)}$ and $b(x)=x(1-x)$. Expanding the three distribution functions and subtracting the hemisphere contribution gives
$$
y(x)=\frac{x-P(x)}{b(x)}=uR(x)+d,\qquad R(x)=\frac{(1-v)(1+v^2)}{2v(1+v)}.
$$
As a function of $v$, the logarithmic derivative of $R$ is $-1/(1-v)+2v/(1+v^2)-1/v-1/(1+v)<0$, since $2v/(1+v^2)<1/v$ on $0<v<1$. Thus $R$ strictly increases with $x$. Any $0<x_1<x_2<1$ determine $u=(y_2-y_1)/(R_2-R_1)$ and $d=y_1-uR_1$, with subscripts denoting evaluation at the thresholds. In the original probability units the determinant is $b_1b_2(R_1-R_2)$. With $x_1=x$ fixed and $x_2=x+h$ it equals $-b(x)^2 R'(x)h+O(h^2)$. At either endpoint $0,1$, all three continuous distributions give the same reading.

If each measured probability has absolute error at most $e$, the recovered $u$ has error at most $e(1/b_1+1/b_2)/(R_2-R_1)$. Opposite errors at the two thresholds attain the bound for the linear inverse. For $3/5,4/5$ it is $25e$. At fixed $x=3/5$ one has $bR'=29/96$, so the amplification factor for nearby thresholds is asymptotic to $192/(29h)$. The two observation equations remain linearly independent for every positive interior spacing, while solving them divides the measurement noise by a small difference.

`ARGUED` Consider sampling error with exact threshold comparisons and independent trials. Replace the two probabilities in the inverse by the observed fractions and retain the resulting linear estimate $\widehat u$. Fix the mixture and an interior $x$, and put $P=P(x)$, $f=P'(x)>0$ and $b=b(x)$. Applying both thresholds to the same $n$ clock values, or drawing an independent batch of $n$ clocks for each threshold, gives respectively
$$
\lim_{h\downarrow0}nh\,\operatorname{Var}(\widehat u_{\rm shared})
=\frac{f}{b^2R'(x)^2},\qquad
\lim_{h\downarrow0}nh^2\,\operatorname{Var}(\widehat u_{\rm independent})
=\frac{2P(1-P)}{b^2R'(x)^2}.
$$
For shared records the difference of the two indicators is exactly the indicator of $(x,x+h]$, with variance $fh+O(h^2)$. The first-threshold indicator also enters with coefficient $1/b_1-1/b_2=O(h)$, contributing variance and covariance corrections of order $h^2$. For independent batches the two variances add. Each design uses $2n$ threshold comparisons, consuming $n$ or $2n$ independent clock values respectively. Reuse reduces this sampling cost. If the actual thresholds are $x_i+\Delta x_i$ and the inverse uses the nominal $x_i$, their calibration offsets contribute a probability error of $\max_i|P(x_i+\Delta x_i)-P(x_i)|$. Use at least this value for $e$ in the deterministic bound above.

## Clock fields, translated guides and reunion protocols {#clock-field-guides-and-reunions}

<a id="clock-field-rational-clock-split"></a>

**Which travelling-clock readings are possible at the same arc spread, endpoints and total laboratory time?** `MODEL` Take the diameter section of §38.18.2. The outer semicircle has radius $R$, and the inner S guide joins two tangent semicircles of radius $R/2$. Each guide has length $L=\pi R$. Their greatest distances from the diameter axis are $R$ and $R/2$, respectively. Use the laboratory spacetime metric $ds^2=-c^2dt^2+dx^2+dy^2$ and measure guide arclength by $d\ell^2=dx^2+dy^2$. Traverse either guide once, forward, from the same start to the same finish in a fixed laboratory duration $T$. Put $\lambda=L/(cT)<1$ and reach the halfway arclength mark at time $zT$. On the S guide this mark is the tangential junction. [Geometry and common arclength speed of the Taiji S arc](#clock-field-fixed-clock-field)

`ARGUED` For $\lambda/2\le z\le1-\lambda/2$, applying Jensen’s inequality to $\sqrt{1-v^2/c^2}$ separately on each half gives the maximum proper-time ratio at the prescribed mark time,
$$
\frac{\tau_{\max}(z)}{T}
=\sqrt{z^2-(\lambda/2)^2}+\sqrt{(1-z)^2-(\lambda/2)^2}.
$$
Constant arclength speed on each half attains this value. The right side is symmetric and strictly concave in $z$, so the unique optimal split under the total budget is $z=1/2$. Constant speed throughout attains the upper bound $\sqrt{1-\lambda^2}$. A light-speed segment at a causal endpoint contributes zero proper time. Once the guide is specified, its radius enters through the distance travelled. The clock experiment also requires the measured duration or a speed calibration.

`CERT` Set $\lambda=15/17$. Uniform speed $15c/17$ on either guide yields $8T/17$ on the travelling clock. Keeping that very guide, allocate $61T/136,75T/136$ to its two equal lengths. The speeds become $60c/61,4c/5$, giving proper times $11T/136,45T/136$ and total $7T/17$. All these clock ratios are rational. The physical outer radius is $R=15cT/(17\pi)$.

In the same flat metric, choose units with $c=1$ and compare the direct segment from $(0,0)$ to $(3,4)$ with two segments turning at right angles at $(3,0)$. Fix $T=661/60$ and keep the speed constant on each segment. One allocation $(15/4,109/15)$ gives proper times $(9/4,91/15)$ totalling $499/60$. A second allocation $(87/20,20/3)$ gives $(63/20,16/3)$ totalling $509/60$. The uniform direct clock reads $589/60$. Each entry satisfies $\tau_j^2=(\Delta t_j)^2-\ell_j^2$. Changing only the time of passage through the same spatial corner gives a difference of $1/6$ on reunion at the same final event. This right angle is in the Euclidean laboratory plane. The S guide itself has a common tangent at its junction.

<a id="clock-field-fixed-clock-field"></a>

**Which clock fields can S-arcs between one pair of endpoints measure?** `MODEL` Take the diameter $[-R,R]$ as the $x$-axis and traverse the §38.18 arcs at a prescribed planar speed $v$. A passive clock accumulates $T=v^{-1}\int L(x,y)\,d\ell$ in a static positive field $L$. Keep the center and radius fixed. The left and right inner semicircles have radii $pR,(1-p)R$. For $\sigma=+1$ the left arm and outer arc bend upward and the right arm downward. Use $\sigma=-1$ for their mirror. Moving the center and shrinking the radius supplies additional spatial derivative data. [Clock fields with moving centers](appendix-a-two-shape-tangent-clocks.md#ou-s-arc-clock-calibration)

`ARGUED` For $L=a+bx+cy+dx^2+exy+fy^2$, measure $D_\sigma(p)=v(T_{\mathrm{outer},\sigma}-T_{\mathrm{S},\sigma})$. The exact difference is
$$
D_\sigma(p)=\frac{\pi R^3}{2}p(1-p)(d+3f)+\sigma\big[4R^2(1-p)c+2R^3p(1-p)e\big].
$$
Each moment follows by substituting $x=x_0+r\cos\theta,\ y=\sigma r\sin\theta,\ d\ell=r\,d\theta$ on a semicircle. Averaging the mirrors gives $d+3f$. Dividing their half-difference by $1-p$ gives an affine function of $p$, so two distinct splits determine $c,e$. Every switch gives equal times in both orientations exactly when $c=e=d+3f=0$. Even if all total route times are retained, the kernel has basis $x$ and $3x^2-y^2-R^2$. Indeed the mean of the two outer times multiplied by $v/(\pi R)$ is $a+R^2(d+f)/2$. Repeating the experiment on the perpendicular diameter of the same disk recovers $b$ and $f+3d$, determining all six coefficients.

For smooth fields the kernel is infinite-dimensional even when each inner arm is timed separately. In the open upper half-disk put $u=x+R,\ t=R-x$. The radii of the semicircles through a point and anchored at the left and right endpoints are
$$
r=\frac{u^2+y^2}{2u},\qquad s=\frac{t^2+y^2}{2t}.
$$
These coordinates map the upper half-disk onto $0<r,s<R,\ r+s>R$, with inverse $u=2R(R-s)/(2R-r-s),\ y=\sqrt{2ru-u^2}$. Put $J=|\partial(r,s)/\partial(x,y)|$. Arclength along a curve of fixed $r$ is $|\nabla r|\,ds/J$, and along fixed $s$ the letters interchange. Since $|\nabla r|=r/u,\ |\nabla s|=s/t$ and $u(R-r)=t(R-s)$, the two elements are $r(R-r)w\,ds$ and $s(R-s)w\,dr$, with $w=1/[Ju(R-r)]>0$. Choose a smooth function $\psi$ compactly supported inside the coordinate triangle and set $h=(\partial_r\partial_s\psi)/w$, extended by zero outside the upper half-disk. The integral of $h$ along either family vanishes by integration of a compactly supported derivative. Disjoint support rectangles give arbitrarily many independent perturbations. For sufficiently small $|\epsilon|$, the positive clock $1+\epsilon h$ gives exactly the same times as the constant clock $1$ on both outer arcs and on every individual arm.

<a id="clock-field-translated-clock-field"></a>

**Can translations of one arc pair identify a spatial clock field with the split, radius and orientation fixed?** `MODEL` In the [fixed-endpoint clock experiment](#clock-field-fixed-clock-field), take radius $R>0$, split $p=1/2$, an upper outer semicircle, an upper left S-arm and a lower right S-arm. Translate the apparatus to all centers $a$ in the plane at the same reference arc speed $v$. Write the rate as a constant background $L_0$ plus a perturbation $q\in L^2(\mathbb R^2)$. Let $\mu$ be outer arclength measure minus S-arclength measure. Multiplying the clock difference by $v$ gives
$$
M q(a)=\int q(a+x)\,d\mu(x).
$$
The equal lengths cancel the background. For a square-integrable perturbation the integral exists at almost every center.

`ARGUED` Exact differences at all centers determine $q$ up to equality almost everywhere. Compact support makes $\widehat\mu$ a complex-valued real-analytic function. The height moment of the outer arc is $\int y\,d\ell=2R^2$, while the moments of the two S-arms cancel. Hence $\partial_{\xi_y}\widehat\mu(0)=-2iR^2$ for the Fourier kernel $e^{-i\xi\cdot x}$. The zero set of a nonzero real-analytic function has measure zero. Since $\widehat{Mq}(\xi)=\widehat\mu(-\xi)\widehat q(\xi)$, identical differences force the Fourier transforms of the perturbations to agree almost everywhere.

Even a scan over the entire plane has no uniform inverse error bound in $L^2$. Take a nonzero real smooth compactly supported envelope $\chi$ and put $q_k(x)=\chi(x)\cos(kx_1)$. Then $\|q_k\|_2\to\|\chi\|_2/\sqrt2$ while $\|Mq_k\|_2\to0$. For fixed $\xi$, projecting the weighted arclength $e^{-i\xi\cdot x}d\ell$ of each semicircle onto its horizontal diameter gives an integrable density, including at its square-root endpoint singularities. The Riemann–Lebesgue lemma gives $\widehat\mu(\xi\pm k e_1)\to0$. Applying dominated convergence to the modulated copies of $\widehat\chi$ and using Plancherel's identity proves the limit for the clock difference. A background $L_0>\|\chi\|_\infty$ keeps every rate field positive. These conclusions concern clocks carried along the prescribed arcs in the translated planar apparatus.

<a id="clock-field-translated-orthogonal-response"></a>

**Which clock-field readings improve when the translated apparatus is also turned through a right angle?** `ARGUED` For the equal split of the [translation experiment](#clock-field-translated-clock-field), let $\mu$ be the signed timing measure for the horizontal orientation. At wave vector $(k,0)$ its Fourier multiplier is
$$
\widehat\mu(k,0)=\pi R[J_0(Rk)-\cos(Rk/2)J_0(Rk/2)]
=-\pi R^3 k^2/16+O(R^5 k^4).
$$
Here $J_0(s)=\pi^{-1}\int_0^\pi\cos(s\cos t)\,dt$. The outer arc gives the first term, and the inner centers at $\pm R/2$ produce the cosine factor. A long-wave rate variation along the diameter has only a quadratic response. Rotating the apparatus by $\pi/2$ gives a linear response to the same wave direction because the original first height moment is $2R^2$.

Write $\mu_\perp$ for the rotated timing measure. At any wave vector $\xi$ the two first-order terms form a vector of norm $2R^2|\xi|$. Each component has remainder at most $\pi R^3|\xi|^2$, since $|e^{-it}-1+it|\le t^2/2$, the measure has total variation at most $2\pi R$ and its support lies inside radius $R$. If the rate perturbation has spectral support in $k_{\min}\le|\xi|\le1/(\sqrt2\pi R)$ for some $k_{\min}>0$, Plancherel's identity gives
$$
R^2 k_{\min}\|q\|_2\le \left(\|M q\|_2^2+\|M_\perp q\|_2^2\right)^{1/2}.
$$
In this specified band the two planar scans control reconstruction error in every direction. Both difference measurements still annihilate an uncalibrated constant background.

<a id="clock-field-reunion-gyroscope"></a>

**Can two clocks on different Taiji arcs reunite with the same velocity and elapsed time, carrying gyroscopes a quarter-turn apart?** `MODEL` In one inertial laboratory in flat Minkowski spacetime, travel at constant speed $0<v<c$ along the [outer semicircle and inner S-arc](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-octant-clock-grid). Going left to right, the outer arc bends upward, and the inner arc has an upper left and a lower right arm. Return along the lower semicircle for the outer route. For the inner route, follow the reflection of its outgoing path across the vertical midline, now going right to left. Both round trips have length $2\pi R$. Both clocks have the same upward velocity at departure and reunion, giving a common instantaneous rest frame for comparing two initially aligned torque-free gyroscopes at the same event. Put $\gamma=(1-v^2/c^2)^{-1/2}$. Both clocks accumulate proper time $2\pi R/(\gamma v)$.

`ARGUED` Describe each Fermi–Walker gyroscope in rest axes obtained from the laboratory axes by the standard rotation-free boost. At constant speed in a plane, a signed turn $d\theta$ of the velocity produces a gyroscope rotation $-(\gamma-1)d\theta$ in these axes. The outer velocity makes a total turn of $-2\pi$. The four inner arms contribute $-\pi,+\pi,+\pi,-\pi$. At reunion the outer gyroscope has therefore rotated through $2\pi(\gamma-1)$ relative to the inner one in their common rest frame. The vector orientation is read modulo $2\pi$. At $v=3c/5$ we have $\gamma=5/4$. The relative rotation is then $\pi/2$ about the plane normal. Initially aligned spin axes in the plane return exactly $\pi/2$ apart, while axes along the normal remain aligned. This uses the transport law for a physical gyroscope in the plane. [Thomas rotation and the choice of rest axes](https://www.nature.com/articles/s41598-022-20942-w)

Shrinking the apparatus has an acceleration cost. On each arm of radius $r$, the proper acceleration is $\gamma^2 v^2/r$. A bound $a_{\max}>0$ therefore imposes $(\gamma^2-1)c^2\le a_{\max}R\min(p,1-p)$ at split fraction $p$. Optimizing over all splits bounds the unwrapped relative rotation by
$$
2\pi\left(\sqrt{1+\frac{a_{\max}R}{2c^2}}-1\right).
$$
An equal split attains the bound at the speed saturating the acceleration allowance. The model allows the acceleration to change at an arm junction, with continuous velocity throughout and both clocks moving at reunion. The quarter-turn requires $R\ge9c^2/(8a_{\max})$. Under a fixed acceleration allowance the attainable angle tends to zero as the apparatus shrinks.

<a id="clock-field-proper-speed-budget"></a>

**How tightly does speed variance determine the proper-time deficit on a Taiji loop?** In the [constant-speed reunion](#clock-field-reunion-gyroscope), fix the laboratory duration $T$, length $\ell=2\pi R$, mean speed $m=\ell/T$ and speed cap $m<V<c$. The [capped-speed clock interval](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes) already gives the endpoints for measurable schedules with $0\le v(t)\le V$. Write $f(w)=\sqrt{1-w^2/c^2}$ and $\tau=\int_0^T f(v(t))\,dt$. At positive speed variance, the sharp fixed-mean comparison is
$$
Q_m(0)\le\frac{f(m)-\tau/T}{\operatorname{Var}(v)}\le Q_m(V),\qquad
Q_m(x)=\int_0^1(1-s)\frac{ds}{c^2 f(m+s(x-m))^3}.
$$

`ARGUED` Taylor's formula gives $f(m)+f'(m)(x-m)-f(x)=(x-m)^2 Q_m(x)$. Averaging over time cancels the linear term. The ratio is then an average of $Q_m(v)$ weighted by $(v-m)^2$. The integrand defining $Q_m$ increases with $x$, so its minimum and maximum are at the stated endpoints. To approach either constant, spend a fraction $p$ of the time at $x=0$ or $x=V$ and the rest at $(m-px)/(1-p)$. Both schedules maintain mean $m$ for small $p$, and the latter speed contributes only $O(p^2)$ to the variance. The limiting ratios as $p\downarrow0$ give the two sharp constants. In particular, two clocks can have the same length and arrival event while the variance of their speed schedules controls their deficits from the uniform-speed reading. This protocol imposes only a speed cap.

<a id="clock-field-reunion-clock-field"></a>

**Which regional rate difference disappears when only the clock at reunion is read?** `MODEL` On the two planar paths of the [constant-speed reunion](#clock-field-reunion-gyroscope), read the accumulated [passive clock field](#clock-field-fixed-clock-field), $T=v^{-1}\int L\,d\ell$. Fix the endpoints and radius $R$, with positive $x$ to the right and positive $y$ upward. Take $L=a+bx+cy+dx^2+exy+fy^2$ positive throughout the disk. On the inner outward leg the upper left arm has radius $pR$ and the lower right arm has radius $(1-p)R$. Return along the reflection across the vertical midline. On the outer path go out on the upper semicircle and return on the lower one.

`ARGUED` For all $0<p<1$ the completed round trips give
$$
v(T_{\rm out}-T_{\rm in})=\pi R^3 p(1-p)(d+3f)+4R^2(1-2p)c.
$$
The inner legs are reflections of one another under $x\mapsto-x$, so all terms odd in $x$ cancel. The full outer circle has zero height moment. The inner route covers two upper arms of radius $pR$ and two lower arms of radius $(1-p)R$, for total height moment $4R^2(2p-1)$. The even quadratic terms are invariant under both axial reflections, giving twice their one-way difference. The split $p=1/2$ determines $d+3f$. Any unequal split then determines $c$. All splits have equal readings precisely when $c=0$ and $d+3f=0$.

For example, take $L=1+\epsilon xy/R^2$ with $0<|\epsilon|<2$. Every split gives the same completed round-trip readings as the uniform field. Record the clocks also at the first meeting on the far side. The outward difference, outer minus inner, is $2\epsilon R p(1-p)/v$, and the return difference is its negative. A measured difference at the intermediate event therefore cancels exactly at reunion for this one field.

<a id="clock-field-rindler-reunion"></a>

**When do the two clocks disagree in an accelerated laboratory?** `MODEL` In Rindler coordinates on flat spacetime take $ds^2=-c^2(1+ay/c^2)^2dt^2+dx^2+dy^2$. Here $a$ is the laboratory's signed proper acceleration along $y$ at $y=0$, where a stationary clock measures $t$. Keep the coordinate speed $d\ell/dt=v$ along the prescribed guides. A stationary observer at height $y$ can implement this by setting the local speed to $v/(1+ay/c^2)$. Write $\epsilon=aR/c^2,\ \beta=v/c,\ \gamma=(1-\beta^2)^{-1/2}$ and take $0<\beta<1$, $|\epsilon|<1-\beta$, so every guided segment is timelike. The inner route uses the equally split S-arc. Its upper left and lower right arms both have radius $R/2$, and its return follows the reflection across the vertical midline. The outer clock goes out along the upper semicircle of radius $R$ and back along the lower one. The clocks meet at the far endpoint at $t=\pi R/v$ and again at the starting point at $t=2\pi R/v$. [Round-trip geometry and speed](#clock-field-reunion-gyroscope) · [Rindler coordinates and stationary observers](https://pup-assets.imgix.net/onix/images/9780691207391/9780691207391.pdf#page=42)

`ARGUED` Put $F(z)=\sqrt{(1+z)^2-\beta^2}$ and $G(z)=[F(z)+F(-z)]/2$. A moving clock on the guide accumulates proper time $d\tau=F(ay/c^2)d\ell/v$. At the far meeting the outer clock minus the inner clock reads $(R/v)\int_0^\pi[F(\epsilon\sin\theta)-G(\epsilon\sin\theta/2)]\,d\theta$, or $(R/v)[2\gamma\epsilon+O(\epsilon^2)]$ at fixed $\beta$. Upon returning to the starting point, their difference is
$$
\Delta\tau=\frac{2R}{v}\int_0^\pi[G(\epsilon\sin\theta)-G(\epsilon\sin\theta/2)]\,d\theta
=-\frac{R}{v}\left[\frac{3\pi}{8}\beta^2\gamma^3\epsilon^2+O(\epsilon^4)\right].
$$
The return cancels the first-order term in the acceleration. At final reunion the outer clock has accrued strictly less proper time for every admissible nonzero $\epsilon$. Indeed $F''(z)=-\beta^2/F(z)^3$, so $G'(0)=0$ and $G$ decreases strictly for positive admissible arguments. For $u=|\epsilon|$, bound $-F''$ on $[-u,u]$ by its endpoint values, integrate twice and use $\int_0^\pi\sin^2\theta\,d\theta=\pi/2$. This gives finite bounds on the measured difference,
$$
\frac{3\pi R\beta^2 u^2}{8vF(u)^3}\ \le\ -\Delta\tau\ \le\ \frac{3\pi R\beta^2 u^2}{8vF(-u)^3}.
$$
The guides supply the force and regulate the speed. The moving clocks themselves record this difference. Spacetime curvature vanishes throughout the accelerated-laboratory model.

<a id="clock-field-local-speed-reunion"></a>

**How can clocks regulated at constant local speed meet at one event?** `MODEL / ARGUED` Keep the equal-split Taiji S-arc and outer circle with their return guides. Put $n(y)=1+ay/c^2$, $0<\eta=|a|R/c^2<1$. Each closed route has length $\ell=2\pi R$. If stationary clocks and rulers along the guide measure a fixed speed $w=\beta c$, then $dt=d\ell/(wn)$ and the traveling clock accrues $d\tau=\sqrt{1-\beta^2}\,d\ell/w$. At equal local speed, each traveler therefore displays the same elapsed time at its own crossing of the finish line. The single station clock at the start, $y=0$, records the two crossings at different times $\ell A/w,\ell B/w$. The respective arclength means of $1/n$ on the outer and inner routes are
$$
A=(1-\eta^2)^{-1/2},\qquad B=(1-\eta^2/4)^{-1/2}.
$$
Both follow from the circle average $(2\pi)^{-1}\int_0^{2\pi}(1+z\sin\theta)^{-1}\,d\theta=1/\sqrt{1-z^2}$. The upper and lower inner semicircles together have vertical amplitude $R/2$. The ratio of the two departure-to-crossing intervals on the same station clock calibrates $k=A/B>1$. [Rindler metric and guides](#clock-field-rindler-reunion)

Keep the outer local speed at $w$. One option is to send the inner traveler at the same $w$ and let it stop and wait at the station after returning. With an ideal instantaneous stop, proper time during the wait equals the interval on the station clock. A second option is to set the inner local speed to $w/k$ throughout. It then arrives just as the outer traveler crosses the line. Both protocols give the same final reunion event at $t=\ell A/w$. The excess elapsed time of the inner clock over the outer one in each protocol is
$$
\Delta\tau_{\rm wait}=\frac{\ell}{w}(A-B),\qquad
\Delta\tau_{\rm slow}=\frac{\ell}{w}\left[\sqrt{k^2-\beta^2}-\sqrt{1-\beta^2}\right].
$$
Both are strictly positive. The bracket in the second expression increases strictly with $\beta$ from its limit $k-1$ at zero to $\sqrt{k^2-1}$ at one. The first bracket is $B(k-1)>k-1$. Thus the ordering of the two time advantages reverses with speed precisely when $B^2(k-1)<k+1$. `CERT` At $\eta=1/2$, one has $k=\sqrt5/2,\ B=4/\sqrt{15}$, and the crossover speed satisfies
$$
\beta_*^2=1-\frac14\left[(k+1)/B-B(k-1)\right]^2,\qquad \beta_*\simeq0.26431536.
$$
The waiting traveler accumulates more proper time below this speed, and the uniformly slower traveler accumulates more above it. Comparing the traveling clocks requires only the final reunion.

<a id="clock-cut-samples-minimal-arc-composable-camera-slices"></a>

**Can two photographs, each compatible with an endpoint clock, come from one route?** `MODEL` Use the [single-time excursion experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-minimal-arc-clock-transverse-excursion). Each leg takes $D=T/2$ and the outward axial displacement is $rcD$, with $0<r<1$ and $q=\sqrt{1-r^2}$. At times $u_iD$ on the outward leg, record transverse position vectors $z_i$ in units of $cD$, leaving the axial coordinates free. Take $0=u_0<\cdots<u_m=1$ and $z_0=z_m=0$. The elapsed proper time from departure to reunion is $BT$.

`ARGUED` Write $\delta_i=u_i-u_{i-1}$ and $d_i=|z_i-z_{i-1}|$. Every $d_i$ must be at most $\delta_i$. Then put $s_i=\sqrt{\delta_i^2-d_i^2}$ and $C=\sum_i s_i$. The photographs and clock reading fit one piecewise causal route exactly when $0\le B\le q$ and

$$
 C\ge\sqrt{r^2+\max(2B-q,0)^2}.
$$

Given axial displacement $x_i$ in segment $i$, its proper time in units of $D$ is at most $\sqrt{s_i^2-x_i^2}$. The vector $(x_i,\sqrt{s_i^2-x_i^2})$ has length $s_i$, and $\sum_i x_i=r$. The triangle inequality requires $C\ge r$ and bounds outward proper time by $D\sqrt{C^2-r^2}$. Choosing $x_i=rs_i/C$ and travelling straight between successive events attains this bound. The return contributes at most $qD$. Keeping all sampled positions fixed, opposite perpendicular velocity increments on equal subintervals of each segment lower the clock continuously to the piecewise lightlike limit of zero. Strictly timelike motion also requires $d_i<\delta_i$ on every segment, $C>r$ and $B>0$.

Take $r=3/5$ and $B=3/5$. At one third and two thirds of the outward leg the camera sees the clock $4cD/25$ from the axis. If the two transverse directions coincide, then $C=(2\sqrt{481}+25)/75$ and the largest possible $B$ is about $0.74751$. If they are opposite, $C=(2\sqrt{481}+7)/75$. The segments still permit causal travel, but their greatest $B$ is about $0.55806$, below the reunion reading. For angle $\theta\in[0,\pi]$ between the directions, the transverse displacement on the middle segment is $2(4/25)\sin(\theta/2)$. The criterion bounds $\theta$ by about $143.85^\circ$. A common rotation of the observing coordinates preserves that angle and the test.

<a id="clock-cut-samples-minimal-arc-simultaneous-peak-radii"></a>

**Can one route attain the largest possible excursion at each of two observation times?** `MODEL` In the [multi-time composition test](#clock-cut-samples-minimal-arc-composable-camera-slices), expose a camera at $uD$ and $(1-u)D$ on the outward leg, with $0<u<1/2$. Each exposure records only distance from the axis. Let $a=\sqrt{r^2+\max(2B-q,0)^2}$. We seek the greatest possible value of the smaller of the two normalized radii.

`ARGUED` If both radii are at least $y$, the first and last segment each have $s_i\le\sqrt{u^2-y^2}$, and the middle one has $s_i\le1-2u$. Using the same transverse vector of length $y$ in both photographs attains all three bounds together. Hence the requested radius is

$$
 y_{\rm both}=
 \begin{cases}
 u,&a\le1-2u,\\
 \sqrt{u^2-(a-1+2u)^2/4},&a>1-2u .
 \end{cases}
$$

With a single exposure, reaching the light-cone radius $u$ requires $a^2\le1-2u$. Reaching that radius at both times requires $a\le1-2u$. Thus for $0<a<1$ and $(1-a)/2<u\le(1-a^2)/2$, either individual photograph can reach the cone bound, while the two exposures together have a strictly smaller common bound. Equality at the single-camera cone radius needs lightlike motion on the shortest sampling interval. Strictly timelike routes at positive clock readings can approach it.

Take $r=B=3/5$, $q=4/5$ and $u=1/5$. Each exposure separately allows radius $cD/5$. With freely chosen azimuths, the largest radius one route can reach on both exposures is $cD\sqrt{(3\sqrt{13}-9)/50}\simeq0.190612\,cD$. Three timelike straight outward segments and a straight return attain the joint bound. Allowing the observing direction to vary still leaves the two exposures drawing on the same intervening travel time.

<a id="clock-cut-samples-minimal-arc-camera-quarter-power"></a>

**How far can a small camera-position error move the inferred clock ceiling?** `MODEL` In the [single outward exposure](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-minimal-arc-clock-transverse-excursion), fix $0<u<1$ and $0<r<1$. Compare two feasible transverse radii $y,y'$ in units of $cD$ with $|y-y'|\le e$. Put $C(y)=\sqrt{u^2-y^2}+\sqrt{(1-u)^2-y^2}$ and $q=\sqrt{1-r^2}$. The greatest possible reunion clock reading as a fraction of laboratory duration is

$$
 L(y)=\frac{q+\sqrt{C(y)^2-r^2}}{2},\qquad C(y)\ge r .
$$

`ARGUED` On a compact interval where the two inner roots and $\sqrt{C^2-r^2}$ are positive, $L$ has bounded derivative and a linear error bound applies. A bound uniform up to the light-cone boundary is $|L(y)-L(y')|\le e^{1/4}$. For $\delta=u$ or $1-u$ the two feasible radii are at most $\delta$, so each inner root changes by at most $\sqrt{2\delta e}$. Adding gives $|C-C'|\le2\sqrt e$. Since $C,C'\le1$, applying the square-root difference bound once more to the outer root gives the stated exponent.

The order is attained at a rational geometry. Set $u=(1-r^2)/2$ and $y_0=u$, so that $C(y_0)=r$ and $L(y_0)=q/2$. Move the camera reading inward by $e$ and put $z=\sqrt{2ue-e^2}$. Then $C(y_0-e)=z+\sqrt{r^2+z^2}$, giving

$$
 L(y_0-e)-L(y_0)=\tfrac12\sqrt{2zC(y_0-e)},\qquad
 \lim_{e\downarrow0}\frac{L(y_0-e)-L(y_0)}{e^{1/4}}
 =\sqrt{r/2}\,(2u)^{1/4}.
$$

For $r=3/5$ and $u=8/25$ the limiting coefficient is $\sqrt6/5$. Every exponent above $1/4$ requires an unbounded error constant in this neighbourhood. Two constraints become tight together. The shorter sampling segment exhausts its transverse light travel distance, and the whole outward leg exhausts its available time for axial displacement. The limiting route has lightlike segments. This estimate concerns the maximum clock reading inferred from position. The precision of a direct clock measurement has its own calibration.

<a id="clock-cut-samples-minimal-arc-clock-compatibility-overlap"></a>

**If two directions are compatible with a common clock budget, can their coherent overlap be assigned the value one?** In the [two transverse photographs](#clock-cut-samples-minimal-arc-composable-camera-slices), $r=B=3/5$ and both radii are $4/25$. The clock admits angular separations $0\le d\le\theta_*$, with $\pi/2<\theta_*<\pi$. Take three directions $e_1,e_2,-e_1$ in the transverse plane. Scoring a compatible pair as one and an incompatible pair as zero gives

$$
 K=\begin{pmatrix}1&1&0\\1&1&1\\0&1&1\end{pmatrix}.
$$

`ARGUED` For $x=(1,-1,1)$ we have $x^{\mathsf T}Kx=-1$. A Gram matrix of normalized states must be positive semidefinite, so this clock criterion cannot directly supply the coherent overlaps of the three paths. It tests whether each pair of photographs can be joined by admissible motion.

`MODEL` Suppose opposite directions are assigned orthogonal normalized marker states $\psi_1,\psi_3$ and the middle direction is assigned $\psi_2$. Then $|\langle\psi_1,\psi_2\rangle|^2+|\langle\psi_3,\psi_2\rangle|^2\le1$. The left side is the total probability of projecting the middle state onto the two orthogonal markers. If the two adjacent pairs have equal fringe visibility, each visibility is at most $1/\sqrt2$. With balanced two-path recombination and a reference-phase scan, each bright-port peak is therefore at most $(1+1/\sqrt2)/2\simeq0.85355$. Taking the middle state as $(\psi_1+\psi_3)/\sqrt2$ attains equality.

One can also assign coherent markers to the full circle of directions. At each direction use the $L^2$-normalized indicator of an arc of angular length $\theta_*$ centered on that direction. The inner product is the length of the intersection divided by $\theta_*$. At shortest angular distance $d\in[0,\pi]$ it equals $\max(1-d/\theta_*,0)$. This gives positive overlaps in the interior of the admissible clock range and zero overlap at its tangent boundary, where motion is still feasible. The marker assignment makes an additional visibility prediction that a recombiner can test.

<a id="clock-cut-samples-minimal-arc-sampled-right-turn-defect"></a>

**How does replacing two orthogonal displacements by one direct link change the range of possible reunion clocks?** In the [multi-time experiment](#clock-cut-samples-minimal-arc-composable-camera-slices), let $\delta_i>0$ be the normalized durations of two adjacent intervals. Their mean transverse velocities in units of $c$ are $v_i=(z_i-z_{i-1})/\delta_i$. Append a nonnegative component to get the unit vector $U_i=(v_i,\sqrt{1-|v_i|^2})$. With the intermediate sample retained the segments contribute $s_i=\delta_i\sqrt{1-|v_i|^2}$. Write $s_{\rm coarse}$ for the contribution of the direct link when the intermediate position is omitted.

`ARGUED` Expanding the squares and using $|U_i|=1$ gives

$$
 s_{\rm coarse}^2-(s_1+s_2)^2=\delta_1\delta_2\,|U_1-U_2|^2 .
$$

For any run of consecutive segments merged into one interval, the right side becomes $\sum_{i<j}\delta_i\delta_j|U_i-U_j|^2$. When $C_{\rm fine}\ge r$, adding back the intermediate samples preserves the greatest possible clock reading exactly when the fine segments have identical mean transverse velocity. This compares the ceilings consistent with two position records. A smaller clock reading can be compatible with both.

Extend the [right-turn native clock example](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-right-turn-proper-time-witness) by a final transverse return to the axis. Use three outward intervals $\delta=(1/4,1/4,1/2)$ and mean transverse velocities $(3/5,0)$, $(0,3/5)$ and $(-3/10,-3/10)$. The outward leg ends with zero transverse displacement. Recording the transverse position at the halfway time of the outward leg and merging the first two intervals gives $C_{\rm coarse}=\sqrt{82}/10$. Add an exposure one quarter of the way through the outward leg. It resolves the two orthogonal displacements and gives $C_{\rm fine}=2/5+\sqrt{82}/20$. Take $r=3/5$. Substitution in $(4/5+\sqrt{C^2-r^2})/2$ gives respective clock ceilings of about $0.73912$ and $0.70299$. A reunion reading of $18T/25$ is compatible with the coarse record. The extra photograph excludes this route. Exchanging the equal-duration first two segments changes the quarter-time transverse position while leaving the defect and both clock ceilings invariant.

<a id="clock-cut-samples-minimal-arc-camera-radius-exclusion"></a>

**How precise must localization be to establish a conflict between two photographs and the reunion clock?** `MODEL` Keep $r=B=3/5$ in the [opposite-direction photograph experiment](#clock-cut-samples-minimal-arc-composable-camera-slices). At one third and two thirds of the outward leg the position readings are $h e$ and $-h e$, where $h=4/25$ and $e$ is a transverse unit vector. Each true position may lie anywhere in its own closed ball of radius $\epsilon$ around the reported center, in units of $cD$.

`ARGUED` Put $k=\max(h-\epsilon,0)$. The first and last transverse displacements are at least $k$, and the middle one is at least $2k$. The positions $ke,-ke$ attain all three minima together. Thus the largest $C$ compatible with the photographs is $2\sqrt{1/9-k^2}+\sqrt{1/9-4k^2}$. Set this equal to the clock requirement $a=\sqrt{13}/5$. With $x=\sqrt{1/9-k^2}$ the equation is $2x+\sqrt{4x^2-1/3}=a$, giving $x=(a^2+1/3)/(4a)$ and $k^2=23/975$. The critical localization radius is

$$
 \epsilon_*=\frac4{25}-\sqrt{\frac{23}{975}}\simeq0.00641047 .
$$

When both localization errors are bounded by a radius below this threshold, the position records and elapsed proper time are incompatible. At $\epsilon_*$, moving both true positions toward the axis by exactly $\epsilon_*$ admits a timelike route with the specified reading.

General convex localization regions also admit short certificates of exclusion. Let true intermediate positions belong to compact convex sets $K_j$, keep the endpoints zero, and write $h_{K_j}(w)=\max_{z\in K_j}w\cdot z$ for their support functions. For any transverse vectors $p_i$, every compatible $C$ obeys

$$
 C\le\sum_{i=1}^m\delta_i\sqrt{1+|p_i|^2}
       +\sum_{j=1}^{m-1}h_{K_j}(p_{j+1}-p_j).
$$

Cauchy–Schwarz on $(p_i,1)$ and $(z_i-z_{i-1},s_i)$ gives the segment inequalities. Collecting the terms at each position yields its support function. Any choice making the right side smaller than the required $a$ excludes the entire set of positions. If the maximum is reached with $d_i<\delta_i$ on every segment, take $p_i=(z_i-z_{i-1})/s_i$. First-order optimality under displacements of each $z_j$ makes that position attain its support function, giving equality.

## Changing the radius, orientation and speed of an arc guide {#clock-field-arc-guide-readings}

<a id="clock-field-two-speed-curvature"></a>

**Can two speed settings on the same arc guides distinguish laboratory acceleration from tidal curvature?** `MODEL` Place the [equal-split Taiji loops of the accelerated laboratory](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rindler-reunion) in the static metric $ds^2=-c^2N(y)^2dt^2+dx^2+dy^2$, with positive $C^4$ lapse $N$ and $N(0)=1$. Write $g=N'(0),\ k=N''(0)$. Each run uses a fixed coordinate arclength speed $v$, implemented as local speed $v/N(y)$ by stationary observers. Let $\beta=v/c,\ \gamma=(1-\beta^2)^{-1/2}$ and choose a disk with $N>\beta$. At the common reunion event let $\Delta\tau_v$ be outer minus inner proper time.

`ARGUED` Set $F_v(y)=\sqrt{N(y)^2-\beta^2}$ and $G_v(y)=(F_v(y)+F_v(-y))/2$. The upper and lower arcs give the exact difference $(2R/v)\int_0^\pi [G_v(R\sin\theta)-G_v(R\sin\theta/2)]\,d\theta$. For the normalized reading $D_v(R)=8v\Delta\tau_v/(3\pi\gamma R^3)$ this yields
$$
\left|D_v(R)-\big[k-(\gamma^2-1)g^2\big]\right|
\le \frac{5R^2}{64\gamma}\max_{|y|\le R}|F_v^{(4)}(y)|.
$$
The quadratic term comes from $F_v''(0)=\gamma k-\beta^2\gamma^3 g^2$. Expand the even function $G_v$ to third order. For $u\ge0$ the difference of its integral remainder kernels at $u$ and $u/2$ is nonnegative. The difference of the remainders thus has absolute value at most $\max|F_v^{(4)}|(u^4-(u/2)^4)/24$. Substitution of $u=R\sin\theta$ and $\int_0^\pi\sin^4\theta\,d\theta=3\pi/8$ gives the stated bound.

Use two speeds with $\lambda_i=\gamma_i^2-1$ and $\lambda_2>\lambda_1$, and write $d_i$ for their small-radius limits. The readings give
$$
g^2=\frac{d_1-d_2}{\lambda_2-\lambda_1},\qquad
k=\frac{\lambda_2 d_1-\lambda_1 d_2}{\lambda_2-\lambda_1}.
$$
The central laboratory has proper acceleration of magnitude $c^2|g|$. Using the derivative convention $\partial_\mu\Gamma^\rho_{\nu\sigma}-\partial_\nu\Gamma^\rho_{\mu\sigma}$ for $R^\rho{}_{\sigma\mu\nu}$ gives the orthonormal curvature component $R_{\hat0\hat y\hat0\hat y}=N''(0)/N(0)=k$ at the center. A linear lapse, for example, can give a nonzero time difference with $k=0$. At finite radius propagate the measurement errors and the fourth-derivative bound through the two linear formulas. The inference uses the stated static metric and speed protocol.

<a id="clock-field-planar-tidal-clock"></a>

**With only one speed setting, can rotated guides and an intermediate clock reading recover tidal curvature?** `MODEL` Allow the smooth static lapse $N(x,y)$ of the [two-speed experiment](#clock-field-two-speed-curvature) to vary in both planar directions, keeping the spatial metric Euclidean. Fix coordinate speed $0<v<c$ and normalize $N(0)=1$. Set $\boldsymbol g=\nabla N(0),\ H=\nabla^2N(0)$ and $K=H-(\gamma^2-1)\boldsymbol g\boldsymbol g^\mathsf T$. For the equal split let $t$ be the oriented unit diameter, and let $n$ be its counterclockwise quarter-turn. The outward outer arc bends toward $n$. At each radius record outer minus inner proper time both at the first meeting on the far side and at final reunion. Define
$$
B_t=\lim_{R\downarrow0}\frac{v\Delta\tau_{\rm far}}{2\gamma R^2},\qquad
D_t=\lim_{R\downarrow0}\frac{8v\Delta\tau_{\rm loop}}{\pi\gamma R^3}.
$$

`ARGUED` The outward arclength difference has first moment $2R^2 n$. Over the full trip the signed measure is the outer circle minus two circles of radius $R/2$ centered at $\pm Rt/2$. Its odd moments vanish. Its second moment matrix in the $(t,n)$ basis is $\pi R^3\operatorname{diag}(1,3)/4$. The local accumulation rate $\sqrt{N^2-\beta^2}$ has gradient $\gamma\boldsymbol g$ and Hessian $\gamma K$ at the center. Thus
$$
B_t=\boldsymbol g\cdot n,\qquad D_t=3\operatorname{tr}K-2t^\mathsf T Kt.
$$
Use $t=e_1,e_2,(e_1+e_2)/\sqrt2$ and call the full-loop readings $D_1,D_2,D_{45}$. With $S=(D_1+D_2)/4$ the components are
$$
\boldsymbol g=(-B_{e_2},B_{e_1}),\qquad
K_{11}=(3S-D_1)/2,\quad K_{22}=(3S-D_2)/2,\quad K_{12}=S-D_{45}/2 .
$$
Adding $(\gamma^2-1)\boldsymbol g\boldsymbol g^\mathsf T$ recovers all three in-plane tidal components $R_{\hat0 i\hat0 j}=H_{ij}$ under the curvature convention of the two-speed experiment. With only the two axial orientations, the mixed curvature $H_{12}$ can vary without affecting either full-loop limit. At fixed speed a $C^4$ lapse gives truncation errors of order $R$ and $R^2$ for the normalized intermediate and full-loop readings, respectively. [A general clock protocol for measuring the gravitational field](https://doi.org/10.1103/PhysRevD.98.024032)

<a id="clock-field-two-speed-all-radii"></a>

**If both paths keep reporting equal times as the apparatus shrinks, when does this force a uniform rate throughout the section?** `MODEL` Use the [two coordinate speed settings](#clock-field-two-speed-curvature). It now suffices that $N(y)$ be continuous with $N(0)=1$ and $N>\beta_2>\beta_1>0$ on $[-R,R]$. At each radius $r=R,R/2,R/4,\ldots$ complete the outer circle and the equal-split inner Taiji loop at each speed $v_i=c\beta_i$.

`ARGUED` If every reunion difference vanishes at both speeds, then $N(y)=1$ throughout $[-R,R]$. Take $\Theta$ uniform on $[0,2\pi]$ and set $A_i(r)=\mathbb E\sqrt{N(r\sin\Theta)^2-\beta_i^2}$. The heights sampled by the inner loop have the same distribution as on a circle of radius $r/2$. The clock difference is exactly $(2\pi r/v_i)[A_i(r)-A_i(r/2)]$. Repeated halving and continuity give $A_i(R)=A_i(0)=\sqrt{1-\beta_i^2}$.

On the outer circle put $Y=\sqrt{N(R\sin\Theta)^2-\beta_1^2}$ and $f(z)=\sqrt{z^2-(\beta_2^2-\beta_1^2)}$. The two known means satisfy $\mathbb E f(Y)=f(\mathbb E Y)$. Strict concavity of $f$ on the sampled interval forces $Y$ to be constant almost surely. Since $R\sin\Theta$ has support on the whole height interval, continuity gives $N=1$ at every point.

Equal times at all radii for one speed are compatible with genuine tidal curvature. Fix $\beta_1$, choose a sufficiently small nonzero $h$, set $a=\sqrt{1-\beta_1^2}$ and take $N(y)=\sqrt{\beta_1^2+(a+hy)^2}$ with $a+hy>0$ throughout the section. The accumulation rate is $a+hy$, with mean $a$ on every circle, while $N''(0)=\beta_1^2h^2>0$. The second speed tests spatial variation left undetermined by these identical readings at the first speed.

<a id="clock-field-finite-radii-rms"></a>

**Can a finite set of shrinking arcs constrain the regional rate when every clock reading has an error allowance?** `MODEL` In the section of the [two-speed nested-radius experiment](#clock-field-two-speed-all-radii), assume $L\le N\le U$ with $L>\beta_2>\beta_1$, and $|F_i''|\le H_i$ for $F_i(y)=\sqrt{N(y)^2-\beta_i^2}$. At $r_j=R/2^j$ measure only $j=0,\ldots,m-1$. Suppose the true absolute clock difference is bounded by $\eta_i$ seconds on every measured circle. Adding instrumental error to an observed absolute difference gives such a bound.

`ARGUED` With uniform angle $\Theta$, set $A_i(r)=\mathbb E F_i(r\sin\Theta)$. Convert each clock difference into $A_i(r_j)-A_i(r_{j+1})$ and sum. Symmetry cancels the linear term at the smallest radius, giving
$$
|A_i(R)-F_i(0)|\le e_i,\qquad
e_i=\frac{v_i\eta_i}{2\pi R}(2^m-1)+\frac{H_i(R/2^m)^2}{4}.
$$
At fixed clock resolution, each smaller step amplifies the normalized reading error in the first term. The second term decreases with the final radius.

Write $\delta=\beta_2^2-\beta_1^2$, $M=\sqrt{(L^2-\beta_1^2)/(L^2-\beta_2^2)}$ and $\kappa=\delta/(U^2-\beta_2^2)^{3/2}$. For $Y=F_1(R\sin\Theta)$ the function linking the two speeds is $f(z)=\sqrt{z^2-\delta}$, with $f'\le M$ and $-f''\ge\kappa$. Thus
$$
\mathbb E\!\left[(N(R\sin\Theta)-1)^2\right]
\le \operatorname{Var}(Y)+e_1^2
\le \frac{2(Me_1+e_2)}{\kappa}+e_1^2 .
$$
The first step uses the derivative bound of one for recovering $N=\sqrt{Y^2+\beta_1^2}$ from $Y$. Strong concavity gives $\kappa\operatorname{Var}(Y)/2\le f(\mathbb E Y)-\mathbb E f(Y)$, and the two mean bounds control the right side. The resulting mean-square rate difference is weighted by uniform angle on the outer circle. If $\eta_i=O(\eta)$ with the other scales and positive derivative bounds fixed, balancing the two terms gives a final dyadic radius of order $\eta^{1/3}$ and a root-mean-square error bound of order $\eta^{1/3}$.

<a id="clock-field-finite-radii-hidden-lapse"></a>

**Can exact two-speed agreement on an arbitrary finite list of radii exclude a smooth, nonuniform lapse?** `ARGUED` If the apparatus records only the [difference at reunion](#clock-field-two-speed-all-radii), a smooth nonconstant $N$ can pass every test on the list. Write $M_s d=\mathbb E d(s\sin\Theta)$ for uniform angle $\Theta$. List all distinct radii occurring as $r$ or $r/2$ in decreasing order $s_1>\cdots>s_m>0$, and add $s_{m+1}=0$.

First construct a smooth nonnegative even function $d$, zero near the center, with $M_{s_i}d=1$ for every listed radius. Start with an even cutoff $\chi$ that vanishes near zero and equals one outside a slightly larger neighborhood, with $0\le\chi\le1$. In each shell $s_{j+1}<|y|<s_j$ choose a nonzero smooth nonnegative even bump $u_j$ compactly supported inside the shell. The matrix $M_{s_i}u_j$ is upper triangular with positive diagonal. As the transition neighborhood shrinks, every $M_{s_i}\chi^2$ tends to one, so the corrections $\alpha_j$ obtained by solving this matrix system tend to zero. Take $d=\chi^2+\sum_j\alpha_j u_j$. The corrections are supported where $\chi=1$. For sufficiently small coefficients $d$ stays positive there and $\sqrt d$ is smooth everywhere.

Set $a=\sqrt{1-\beta_1^2}$ and $f(z)=\sqrt{z^2-(\beta_2^2-\beta_1^2)}$. Put $q(t)=f(a)-[f(a+t)+f(a-t)]/2$. Strict concavity and analyticity give $q(t)=t^2h(t^2)$ with $h(0)>0$ and $h$ analytic near zero. On a small nonnegative interval the inverse $q^{-1}(z)$ is therefore $\sqrt z$ times a smooth function. For sufficiently small $\lambda>0$ take
$$
H(y)=\operatorname{sgn}(y)q^{-1}(\lambda d(y)),\qquad
N(y)=\sqrt{\beta_1^2+(a+H(y))^2}.
$$
The odd function $H$ vanishes near the center and is smooth, $N(0)=1$, and $N>\beta_2$ can be maintained. At the first speed the mean rate on every listed circle is $a$. At the second speed the even part of the rate is $f(a)-\lambda d(y)$, giving mean $f(a)-\lambda$ on each circle. Every radius test takes the difference of two such means. All clock differences at both speeds consequently vanish. The absolute mean at the second speed lies $\lambda$ below its central calibration, supplying a measurement that reveals the spatial variation in this example.

<a id="clock-field-absolute-ring-lapse"></a>

**If two absolute clock readings are retained, is a whole sequence of radii needed?** `MODEL` In the [two-speed section](#clock-field-two-speed-curvature), travel once around the same outer circle of radius $R$ at each of two speeds $v_i=c\beta_i$, $0<\beta_1<\beta_2$, retaining both elapsed proper times $\tau_i$. Assume the static lapse $N(y)$ is continuous and satisfies $\beta_2<L\le N\le U$ throughout the section, with $L<U$. Then $A_i=v_i\tau_i/(2\pi R)$ is the circular average of $F_i(y)=\sqrt{N(y)^2-\beta_i^2}$.

`ARGUED` Put $\delta=\beta_2^2-\beta_1^2$, $f(z)=\sqrt{z^2-\delta}$ and $Y=F_1(R\sin\Theta)$ for uniform angle $\Theta$. Strict concavity gives
$$
G=f(A_1)-A_2\ge0,\qquad
\frac{2G}{M}\le\operatorname{Var}(Y)\le\frac{2G}{\kappa},\qquad
M=\frac{\delta}{(L^2-\beta_2^2)^{3/2}},\quad
\kappa=\frac{\delta}{(U^2-\beta_2^2)^{3/2}} .
$$
Indeed $A_1=\mathbb E Y$, $A_2=\mathbb E f(Y)$ and $\kappa\le-f''\le M$. Apply Taylor's formula at the mean and take expectations. At a single radius, $G=0$ already forces constant $N$ on the entire height interval because the circular height distribution has full support there. If $G>0$, the two elapsed times quantify the variance of the rates sampled around the circle at the first speed.

For interval readings $A_i\in[a_i,b_i]$, first intersect each interval with the physical range at its speed. If both intersections are nonempty, the true $G$ lies in the intersection of $[f(a_1)-b_2,f(b_1)-a_2]$ and $[0,\infty)$. A positive lower endpoint excludes a uniform lapse even with measurement error. [A finite list of relative clock differences can miss a nonuniform lapse](#clock-field-finite-radii-hidden-lapse)

<a id="clock-field-null-speed"></a>

**Can one find the speed that makes the clocks agree using a single guide radius?** `MODEL` Use the [section whose curvature is hidden at one speed](#clock-field-two-speed-all-radii), $N(y)^2=\beta_*^2+(a+hy)^2$ with $0<\beta_*<1$, $a=\sqrt{1-\beta_*^2}$ and $h\ne0$. Fix any guide radius $R$ with $a+hy>0$ throughout the section, and keep the trial speed $\beta c$ timelike.

`ARGUED` The accumulation rate and its second derivative are
$$
F_\beta(y)=\sqrt{(a+hy)^2+\beta_*^2-\beta^2},\qquad
F_\beta''(y)=\frac{h^2(\beta_*^2-\beta^2)}{F_\beta(y)^3}.
$$
For $\beta<\beta_*$ the function is strictly convex and its even part increases strictly on the positive half-axis. For $\beta>\beta_*$ the inequalities reverse. The round trip compares this even part at $R\sin\theta$ and $R\sin\theta/2$, so at every admissible radius the outer minus inner clock difference has sign $\operatorname{sgn}(\beta_*^2-\beta^2)$. At $\beta=\beta_*$, $F_\beta(y)=a+hy$. The full paths take equal proper time while the signed outer lead at their first meeting satisfies $v_*\Delta\tau_{\rm far}=2hR^2$. Within this family a continuous speed sweep finds $\beta_*$ at the zero, the intermediate reading yields signed $h$, and these determine the central tidal component $N''(0)=\beta_*^2 h^2$.

The sensitivity of a finite speed scan also admits bounds. Let $F_{\min},F_{\max}$ be the extremes of the rate at the tested speed over the section. Integrating the second-derivative bounds twice and averaging around the circle gives
$$
\frac{3\pi R^3 h^2|\beta_*^2-\beta^2|}{8vF_{\max}^3}
\le|\Delta\tau_v|\le
\frac{3\pi R^3 h^2|\beta_*^2-\beta^2|}{8vF_{\min}^3}.
$$
If two speed settings give reliably opposite signs, they bracket $\beta_*$.

## Reading three clock phases from interference {#reunion-three-clock-spectral-phase}

<a id="reunion-phase-three-clock-intensity-inverse"></a>

**Which populations survive a return-intensity measurement?** In the [three rational clock model](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-three-rational-clock-fringes) let $a,b,c$ be the probabilities assigned to clocks $3/5,4/5,1$ in that order. Write $x=\theta/5$. Removing the common phase gives $I(x)=|a+b e^{ix}+c e^{2ix}|^2$. Two settings suffice to list every ordered distribution compatible with the **entire curve**. Put $L=I(\pi),\,H=I(\pi/2)$ and compute

$$
b'=\frac{1\pm\sqrt L}{2},\qquad K=\frac{1+L-2H}{8}.
$$

`ARGUED` The two readings give $L=(1-2b)^2$ and $H=(a-c)^2+b^2$, so $K=ac$. Keep each candidate satisfying $0\le b'\le1,\ K\ge0,\ (1-b')^2\ge4K$. The two roots of $z^2-(1-b')z+K$ are the endpoint weights. Include both orders and remove duplicate triples. Every resulting distribution gives the same curve because its first two cosine coefficients are $2b'(1-b')$ and $2K$, and $I(0)=1$ fixes the constant. There are at most four ordered solutions. Starting from an actual triple $(a,b,c)$, a different middle weight exists precisely when $b\ne1/2$ and $b^2\ge4ac$. The example with numerators $(1,5,6)$ and $(3,7,2)$ over the common denominator $12$, together with the two endpoint reversals, exhausts all four solutions.

<a id="reunion-phase-three-clock-mean-and-fringe"></a>

**Does the reunion fringe reveal the mean elapsed time?** `MODEL` Give the common master beat of the [three rational arcs](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-three-rational-clock-fringes) unit duration. Additionally prescribe that the clock in each arm runs at its constant rate $q_j$ throughout the beat. Sampling the path labels then gives mean accumulated reading $\mu=\sum_jp_jq_j$. Twice differentiating the unreferenced return curve $P(\theta)=|\sum_jp_j e^{i\theta q_j}|^2$ reveals the variance through its curvature at the origin, $P''(0)=-2\operatorname{Var}(q)$.

`ARGUED` Take the [four populations compatible with one curve](#reunion-phase-three-clock-intensity-inverse) in the order with numerators $(1,5,6),(6,5,1),(3,7,2),(2,7,3)$ over the denominator $12$. Each has clock variance $59/3600$, while the four mean readings are $53/60,43/60,47/60,49/60$. At the referenced phase setting $\theta=5\pi/2$, the three sines are $-1,0,1$. The imaginary amplitude reads $D=c-a$ directly. With the quadrature convention whose bright probability is $P_Y=(1+\operatorname{Im}A)/2$, the mean is $\mu=(4+D)/5=(3+2P_Y)/5$. If the intensity readings have also supplied $K=ac$, then $a+c=\sqrt{D^2+4K}$. Combining this with $D=c-a$ and normalization recovers the unique population, including on the boundary of the probability triangle. A physical interpretation as proper time requires a prescribed coupling of a co-moving clock to the arc.

<a id="reunion-phase-three-clock-cycle-inverse"></a>

**Can the observer recover the three weights from evolved states at the endpoint?** `MODEL` Use the [three-arc return experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-three-rational-clock-fringes) with known rates $q=(3/5,4/5,1)$ and path populations $(a,b,c)$. Prepare three pure states $|\psi_0\rangle,|\psi_s\rangle,|\psi_{2s}\rangle$ in a common path basis. In $|\psi_t\rangle$ arm $j$ gains phase $tq_j$ relative to the preparation. Measure the oriented cyclic permutation $V:|u,v,w\rangle\mapsto|v,w,u\rangle$ on the copies. Recording its three eigenvalues gives the complex mean

$$
B(s)=\langle\psi_0|\psi_s\rangle\langle\psi_s|\psi_{2s}\rangle\langle\psi_{2s}|\psi_0\rangle
=A(s)^2\overline{A(2s)} .
$$

The experiment uses ordinary evolution for the indicated durations and a joint readout. An overall phase on any one state cancels in the cyclic product.

`ARGUED` Set $z=e^{is/5}$ and $F(z)=a+bz+cz^2$. The result $B=F(z)^2 F(z^{-2})$ is a Laurent polynomial with exponents from $-4$ to $4$. Its extreme coefficients are $h_4=c^2a,\ h_{-4}=a^2c$. Measure $s_j=10\pi j/9$ for $j=1,2,3,4$. The relations $B(0)=1$ and $B(s_{9-j})=\overline{B(s_j)}$ supply all nine values at ninth roots of unity. Discrete Fourier inversion gives both coefficients. If $ac>0$, put $K=(h_4 h_{-4})^{1/3}=ac$. Then $a=h_{-4}/K,\ c=h_4/K,\ b=1-a-c$. The relative phase in the three-state measurement therefore resolves the populations even when the [full two-state return intensity](#reunion-phase-three-clock-intensity-inverse) has several solutions.

Allowing an endpoint weight to vanish produces an explicit ambiguity in these measurements. Moving $(r,1-r,0)$ to $(0,r,1-r)$ raises every occupied rate by $1/5$, multiplying the amplitude by $e^{is/5}$. All two-state returns and all the above three-state cycle readings agree, while the mean clock rate rises by $1/5$. This translation can be resolved by a labelled path reading or an independent absolute phase reference.

<a id="reunion-phase-three-clock-spectral-cycle"></a>

**What can three arc states reveal at reunion when they share one zero clock?** `MODEL` In the [oriented three-state cycle](#reunion-phase-three-clock-cycle-inverse), draw one zero ordinate $\gamma$ from an even law on each trial and multiply all three durations $0,s,2s$ by this same $\gamma$. Draw afresh between trials. Set $M(t)=\mathbb E\cos(\gamma t)$ and $x=s/5$. Compare the arc populations $p=(1,5,6)/12$ and $w=(3,7,2)/12$. Their two-state return probabilities agree at every $\gamma$. The difference of their mean oriented cycle readings $\Delta=\mathbb E(B_p-B_w)$ is real and satisfies

$$
144\Delta=-5+4M(x)+4M(2x)-4M(3x)+M(4x).
$$

`ARGUED` Write $F(z)=a+bz+cz^2$. Pair the coefficients at exponents $k$ and $-k$ in $F(z)^2F(z^{-2})$. After subtracting the two preparations, the coefficients at harmonics $k=0,1,2,3,4$ have numerators $-5,4,4,-4,1$ over $144$. A single signed zero pair gives $\Delta=-1/18$ at $|\gamma|x=\pi/2$. For any bounded zero cutoff, the zeroth, second and fourth moments of these normalized coefficients vanish and the sixth moment is $10$. Expanding the cosines gives $\Delta=-\mathbb E(\gamma^6)x^6/72+O(x^8)$.

For the centered width-one full spectrum using the book's classical RH input, the [local explicit formula](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) gives $M(t)=1+|t|\log|t|/(2Z)+O(|t|)$ with total normalizing mass $Z$. The first moment of the harmonic coefficients is $1/36$. Thus the full-spectrum signal starts as $\Delta=|x|\log|x|/(72Z)+O(|x|)$. Its first positive prime corner is at $x=(\log 2)/4$. Only $M(4x)$ reaches the first prime power there. The right derivative minus the left derivative of $\Delta$ in $x$ is $\log 2/(36Z\sqrt2)$, with an additional factor of one fifth for the instrumental duration $s$. Sharing the ordinate is a preparation condition. Under that condition the cycle reading compares two specified populations of paths.

## Two cyclic measurements of three clocks {#reunion-three-clock-two-cycle}

<a id="reunion-phase-three-clock-two-cycle-settings"></a>

**How many age configurations suffice when the observer can only swap two states and cycle three?** `MODEL` In the [three-state cycle experiment](#reunion-phase-three-clock-cycle-inverse), restrict each preparation to equally spaced ages $(0,s,2s)$ and suppose the endpoint populations $a,c$ are positive. At a fixed $s$ separate trials can measure both swap means and the full complex cycle mean $B$. Two fixed choices of $s$ suffice to recover the ordered populations. Every single choice admits indistinguishable strictly positive populations.

`ARGUED` Write $x=s/5,\ u=\cos x,\ K=ac,\ D=c-a$. At the first setting take $u=-3/5,\ \sin x=4/5$. Expanding $I(y)=|a+be^{iy}+ce^{2iy}|^2$ gives $(1-I(y))/(2(1-\cos y))=b(1-b)+2(1+\cos y)K$. The swaps at $y=x,2x$ determine $K$ because $\cos2x=-7/25$. The three-state Gram determinant is $1-2I(x)-I(2x)+2\operatorname{Re}B$. Computing the Vandermonde determinant in path coordinates gives $bK(2-2u)^2(2-2\cos2x)$ for the same quantity, determining $b$.

The oriented cycle also reads the endpoint order. For $\sin x>0$ put $J(u)=\operatorname{Im}B/[2\sin x(1-u)]$. Write $a+be^{ix}+ce^{2ix}=e^{ix}[b+(1-b)u+iD\sin x]$, substitute into $B$ and expand to get

$$
J(u)=D[b(2b-1)-4Ku(1+u)],\qquad
D=\frac{25}{24K}\,[J(-3/5)-J(0)] .
$$

At the second setting $\cos x=0,\sin x=1$ only the imaginary cycle mean is needed. Then $(a,c)=((1-b-D)/2,(1-b+D)/2)$.

To see why one setting can fail, fix any $u$ and take $a=(1-b)/3,\ c=2(1-b)/3$. At $b=1/3$ the bracket above is at most $-1/81$, since $-4u(1+u)\le1$. It tends to one as $b$ tends to one. Some strictly positive population between these values has $D>0$ and a real cycle. Exchanging its endpoints conjugates $B$ and preserves both swaps, so the full record agrees. When $\sin x=0$ the cycle is already real. For example at $u=-3/5$ the triples $(13,26,25)/64$ and $(25,26,13)/64$ both give $I(x)=1/40,\ I(2x)=9/100,\ B=-3/400$. This lower bound applies to the stipulated joint readout.
