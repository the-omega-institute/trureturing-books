# G.12.3 Endpoint-Axis Classes and Trace Noise

The experiments below concern which parts of intrinsic tip transport can be read in a common endpoint-axis frame. [Paired profiles with equal scalar reports](appendix-a-tip-joint-clock-and-transport.md#ou-body-intrinsic-tip-shape-ambiguity)

## Which rotation data survive an endpoint-axis frame change? {#ou-body-intrinsic-tip-endpoint-frame}

Fix a registered oriented endpoint axis $e$ in the tangent three-space and allow the transverse frame to rotate about it. For a relative transport $R$ of angle $0<\vartheta<\pi$, the pair
$$
\operatorname{tr}R,\qquad e\cdot V(R)
$$
classifies the rotation up to this allowed frame change. Indeed the trace fixes $\vartheta$. The antisymmetric vector is $V(R)=\sin\vartheta\,n$ for the oriented rotation axis $n$, so the second report fixes $e\cdot n$. A rotation fixing $e$ can send any transverse component of $n$ to another with the same length. This yields exactly the required conjugation. At angle zero the identity is the sole rotation. At angle $\pi$ the antisymmetric vector vanishes. In that case the additional invariant $e^\mathsf{T}Re=2(e\cdot n)^2-1$ classifies the unoriented rotation axis up to rotations about $e$. These conclusions refer to the rotation representation itself and apply whether or not the moving frame comes from a gate implementation.

The paired-profile construction can impose the direct relative projection $e\cdot V(R)=0$ by using it for the second observation in the preceding map. Both original loop rotations are $I+O(\epsilon^2)$, so the difference from the paired antisymmetric report is $O(\epsilon^4)$ and the limiting map is unchanged. The same fixed-point argument gives two exact profiles at the same ordinate with common length, common trace, and zero direct axis projection. At sufficiently small scale their relative rotations have positive angle less than $\pi$. After aligning their oriented endpoint axes, the two rotations are conjugate by a rotation about that axis. In a common full register their transport vectors differ at order $\gamma^{-3}$.

### Two quotient coordinates and their sharp noise bound {#ou-body-intrinsic-tip-endpoint-frame-noise}

Use a unit quaternion lift with real coordinate $c$, imaginary component $z$ along $e$ and transverse imaginary norm $r$. Set $p=c+\mathrm i z$, so $|p|^2=1-r^2$. The lift sign sends $p$ to $-p$, and a rotation about $e$ can align transverse components of equal norm. The class is therefore specified by the complex square $p^2$, with range the closed unit disk. Its two real coordinates are rotation measurements
$$
\operatorname{Re}(p^2)=\tfrac12(\operatorname{tr}R-e^\mathsf{T}Re),\qquad
\operatorname{Im}(p^2)=e\cdot V(R).
$$
These follow from $\operatorname{tr}R=4c^2-1$, $e^\mathsf{T}Re=1-2r^2$ and $e\cdot V(R)=2cz$. A single continuous scalar cannot be injective on this quotient. Its restriction to the boundary circle would be a homeomorphism onto an interval, although removing a point in the interior of an interval disconnects it and removing a point from the circle leaves it connected.

Between two such classes the projective chord distance $d$ satisfies
$$
d^2=\min_{\sigma=\pm1}|p-\sigma p'|^2+(r-r')^2\ \le\ 2|p^2-(p')^2|.
$$
The complex-square difference factors as $(p-p')(p+p')$, with both factor magnitudes at least their minimum. Also $(r-r')^2\le|r^2-(r')^2|=\big||p^2|-|(p')^2|\big|$. Thus bounded errors of size $\eta$ in the two reports give uniform quotient error $O(\sqrt\eta)$. For a matching lower bound take the identity and a lift with $(c,z,r)=(\sqrt{1-t^2},0,t)$. Their quotient reports differ by $t^2$ and their chord is at least $t$.

If the reports must each be an invariant trace against a fixed reference, three are necessary and sufficient. A reference invariant under rotations about $e$ must have no transverse component in its quaternion lift. Otherwise testing it on pure transverse unit imaginary lifts makes the squared overlap vary with the transverse angle. Two axial reference traces give squares of linear forms on $(c,z)$. If the two forms are independent, reversing exactly one sign gives distinct points of the quotient with identical reports, with both points inside the disk by scaling. Dependent forms give at most one independent scalar. Three traces at lifted references $1$, $e$ and any unit $A+B e$ with $AB\ne0$ determine $c^2,z^2,cz$ and hence $p^2$. At the coordinate register $e=i$, the two pure native references $1,i$ can be supplemented by the rational axial connector $(-7+24i)/25$.

### Affine recovery from strictly native traces {#ou-body-intrinsic-tip-endpoint-native}

At the coordinate endpoint axis $e=i$, the two quotient coordinates can be recovered as affine combinations of six raw native reference traces. Six is the minimum for such affine recovery. At this minimum there are exactly four choices of reference sets.

Write the quaternion coordinates as $(c,x,y,z)$. The coordinate references $1$ and $i$ give $c^2$ and $x^2$. With the known unit norm, each normalized half-unit reference has trace
$$
(c+s_1x+s_2y+s_3z)^2-1,\qquad s_1,s_2,s_3\in\{-1,1\}.
$$
Average the four half-unit traces with $s_1=1$ to obtain $2cx$. Thus these four and the two coordinate traces recover $p^2=(c+\mathrm i x)^2$.

For necessity, all half-unit quadratic forms have a common diagonal proportional to the identity. The real coordinate $c^2-x^2$ therefore requires at least two coordinate references. At budget two their diagonal perturbations must be at $c,x$, since those are the only indices whose removal leaves equal desired diagonal entries. The imaginary coordinate $2cx$ requires a weighted sum of half-unit traces. In the Walsh expansion of the weights on the eight sign triples, the six coefficients of degree one or two must vanish except that of $s_1$. Their remaining form is $A+B s_1+D s_1s_2s_3$ with $B\ne0$. The weights are constant on the four two-element groups of fixed $(s_1,s_1s_2s_3)$. In the resulting two-by-two table the sum of one diagonal equals that of the other. Hence a nonzero weight array has at least two occupied groups, using four half-units. With exactly two groups, the relation and $B\ne0$ give four possibilities. They keep either $s_1$ or $s_2s_3$ fixed, with either choice of sign. This accounts for all minimum sets.

### Exact and uniformly stable budgets for raw native reports {#ou-body-intrinsic-tip-endpoint-native-nonlinear}

At the coordinate axis $e=i$, arbitrary reconstruction from raw native reference traces still needs six distinct references for exact recovery of the endpoint-axis class. Its six-reference sets are exactly the four affine designs above. A uniform Lipschitz error bound with respect to bounded report error needs eight native references. Every successful six-reference or seven-reference set admits only a square-root worst-case bound.

The exact finite classification uses the following geometric test. Put $E=\operatorname{span}\{1,i\}$ and divide the references into two sets with orthogonal complements $U,W$. For two unit lifts with equal reports, their difference and sum are orthogonal and lie in such a pair $U,W$. Conversely any two nonzero orthogonal vectors in the complements can be rescaled together and used as the difference and sum of two unit lifts with equal reports. Their endpoint-axis classes differ exactly when both vectors have nonzero projections onto $E$. This follows because the projected lifts are identified up to common sign, and their difference and sum are the two projected vectors.

If either projection rank is zero, the split has no such ambiguity. If both ranks are positive and one is two, there is an ambiguity. Fix a vector with nonzero projection in the other complement. The kernel of its inner product functional has codimension at most one and cannot lie in the kernel of the rank-two projection. With both ranks one, let $\alpha,\beta$ be nonzero linear coordinates for the projections of $U,W$. There is no ambiguity exactly when the inner product on $U\times W$ is a nonzero scalar multiple of $\alpha\otimes\beta$. To see necessity, for each $u$ with $\alpha(u)\ne0$, the functional $\langle u,\cdot\rangle$ on $W$ must be a nonzero multiple of $\beta$. Otherwise its kernel contains a vector with nonzero $\beta$. Linearity extends the proportionality to all $u$, and the coefficient functional must itself be a nonzero multiple of $\alpha$. The converse follows by evaluating the product. From the experiment repository root, run `python3 experiments/ch39-omega-research/replay/native-endpoint-quotient-certificate.py` to check all subsets through size seven with this test. The seven-reference sets that succeed are the one-reference extensions of the four minimum sets, and the sets that use the same four half-units with coordinate references $1,j,k$ or $i,j,k$.

For the noise lower bound, perturb a unit lift in $E$ by a transverse direction of magnitude $t$, multiplying its plane component by $\sqrt{1-t^2}$. All coordinate references change only at order $t^2$. For a half-unit group of fixed $s_1$, choose the lift in $E$ perpendicular to the common projected reference. If there is an additional half-unit reference, choose a transverse direction perpendicular to its transverse projection. For a group of fixed $s_2s_3$, choose a transverse direction perpendicular to the common transverse line. Any additional half-unit reference can be handled by choosing the initial lift perpendicular to its projection onto $E$. In either case every first-order term of the reports is zero, while the quotient chord is at least $t$. This proves the lower order $\sqrt\eta$ even when using the separate raw values. The four affine designs above still give the corresponding upper order, since the missing plane square in a seven-reference set is recovered from the known norm.

For a Lipschitz design, use $1,i$, the four half-units with $s_1=1$, and the two half-units with $s_1=-1$, $s_2=1$ and either sign of $s_3$. Write $p=(c,x)$, $w=(y,z)$, $a=c+x$ and $b=c-x$. The first six reports give $pp^\mathsf T$, $yz$, $ay$ and $az$ by the sign averages of the four half-unit traces. The two additional traces give $b(y+z)$ and $b(y-z)$ after removing $b^2$, $y^2+z^2$ and the known signed cross term. Hence the observations give all of $pw^\mathsf T$ as well. For two unit lifts with close reports, either both plane norms or both transverse norms are bounded away from zero, since the two plane norm squares differ by at most a constant times the report difference. In the first case $pp^\mathsf T$ recovers $p$ up to sign with Lipschitz error, and $\|pw^\mathsf T\|_{\mathrm F}/\|p\|$ recovers the transverse norm. In the second case the unit norm identity recovers the transverse norm with Lipschitz error. Then divide $pw^\mathsf T$ by that norm. The Frobenius distance of these normalized tensors bounds the projective distance of the plane coordinates, since the inner product of the unit transverse factors has absolute value at most one. These estimates give a uniform linear bound on the quotient chord. A smooth perturbation of a regular quotient point gives the matching linear lower order.

## Two ordinary route calls in an unknown shared frame {#ou-body-shared-frame-ordinary-pair}

Two loops can belong to the same separate conjugacy class and still retain a relation between their transports. The [matched waist routes](appendix-a-waist-equal-time-designs.md#ou-body-waist-double-null-relative) give a geometric instance. With one ordinary call to each route, singlet comparison reads the projective scalar of their relative transport and attains the exact optimal risk in the random-frame model below.

`MODEL` Fix two known based loops, each including the same return leg, with $SU(2)$ lifts

$$
U=wI+\mathrm i a\sigma_u,\qquad V=wI+\mathrm i a\sigma_v,
\qquad w,a\ge0,\quad w^2+a^2=1,\quad u\cdot v=\kappa\in[-1,1].
$$

Here $u,v$ are unit three-vectors and $\sigma_n=n\cdot(\sigma_x,\sigma_y,\sigma_z)$ is a Pauli matrix combination. A route call supplies the ordinary spinor qubit channel $X\mapsto UXU^\dagger$ or $X\mapsto VXV^\dagger$. Before each paired exposure, draw an independent hidden Haar element $G\in SU(2)$; both calls use the same conjugation, $GUG^\dagger$ and $GVG^\dagger$. The frame $G$ is independent of the hypothesis and all quantum memory before the exposure, with no side register correlated with $G$ and no access to it. Under $h=0$ both reference and test routes are $U$; under $h=1$ the reference is $U$ and the test is $V$, with prior probability $1/2$ each.

Allow arbitrary input and output ancillas and quantum memory, and any known, hypothesis-independent instrument between the calls. All preparation and processing rules are independent of the unknown hypothesis. Retaining all its classical outcomes makes the instrument a completely positive trace-preserving map $\mathcal M$. Each pair has one reference call and one test call, in either definite order chosen before the first call; permitted omissions or early stopping can be padded by calls on unused dummy qubits. There is no access inside a route, no inverse or controlled route, and no coherent superposition of call orders.

`ARGUED` Put

$$
s=\tfrac12\operatorname{tr}(U^\dagger V)=w^2+a^2\kappa,
\qquad \delta=\arccos s\in[0,\pi],\qquad p=1-s^2=\sin^2\delta.
$$

For every allowed strategy the output states $\rho_0,\rho_1$ satisfy $\|\rho_1-\rho_0\|_1/2\le p$, and the bound is attained. Thus the optimal equal-prior error probability for one pair is exactly

$$
R_1^*=\frac{1-p}{2}=\frac{s^2}{2}.
$$

The projective relative scalar $s^2$ is invariant under common conjugation and either lift sign; $U^\dagger V$ here computes the invariant and need not be executed as a route. Each separate one-call Haar-averaged channel carries no hypothesis information. If the two calls instead draw independent frames, the full two-call processes also carry no information.

For $n$ successive pairs with independent fresh shared frames and the same hypothesis throughout, keep the calls of each pair contiguous and allow arbitrary quantum memory, entanglement and classical feedback across pairs. Their optimal equal-prior risk satisfies

$$
\max\{0,(1-np)/2\}\ \le\ R_n^*\ \le\ (1-p)^n/2.
$$

::: proof
First consider the no-information statements. For a unit direction $n$, define

$$
\begin{aligned}
\mathcal C_n&=w^2\operatorname{Id}+a^2\mathcal P_n+wa\mathcal L_n,\\
\mathcal P_n(X)&=\sigma_nX\sigma_n,\qquad
\mathcal L_n(X)=\mathrm i[\sigma_n,X].
\end{aligned}
$$

The Haar first moment vanishes and the second moment is $\delta_{ij}/3$. Both routes therefore have the one-call average $\overline{\mathcal C}=w^2\operatorname{Id}+(a^2/3)\sum_{j=x,y,z}\mathcal P_{e_j}$. With independent frames, even an arbitrary $\mathcal M$ gives the same process $\overline{\mathcal C}\mathcal M\overline{\mathcal C}$ under both hypotheses, with identity maps on registers not queried. Independently refreshing this experiment for any number of pairs preserves equality of the processes.

To attain the shared-frame bound, prepare $\lvert\Psi^-\rangle=(\lvert01\rangle-\lvert10\rangle)/\sqrt2$, send one qubit through the reference and the other through the test, and measure whether the result is still the singlet. For every $U\in SU(2)$, $(U\otimes U)\lvert\Psi^-\rangle=\lvert\Psi^-\rangle$, and

$$
\langle\Psi^-\rvert(U\otimes V)\lvert\Psi^-\rangle
=\tfrac12\operatorname{tr}(U^\dagger V)=s.
$$

Thus for every hidden frame the nonsinglet outcome has probability zero under $h=0$ and probability $p$ under $h=1$. Decide $h=1$ on that outcome and $h=0$ otherwise, giving error $(1-p)/2$. This uses the two-qubit singlet comparison of Andersson, Jex and Barnett, *Comparison of unitary transforms* (2003), [DOI:10.1088/0305-4470/36/9/310](https://doi.org/10.1088/0305-4470/36/9/310); the checked [arXiv:quant-ph/0208153v1](https://arxiv.org/abs/quant-ph/0208153v1), Section II.2, equations (21)–(26), gives the singlet and its probability of detecting different transformations. The following bound covers arbitrary interposed instruments in the present model.

Let $\chi\in SO(3)$ be the image of $G$, with $r=\chi u$ and $t=\chi v$. With the reference called first, the difference map is

$$
\Delta_{\mathcal M}
=\mathbb E[(\mathcal C_t-\mathcal C_r)\mathcal M\mathcal C_r].
$$

The identity term from the first call on the right vanishes because the marginal averages agree. A rotation by $\pi$ about the normal to the plane spanned by $u,v$ negates both vectors; for collinear vectors choose any perpendicular axis. Haar invariance gives $(r,t)$ and $(-r,-t)$ the same law. Since $\mathcal P$ is even and $\mathcal L$ is odd, the mixed terms vanish too, leaving

$$
\begin{aligned}
\Delta_{\mathcal M}
={}&a^4\mathbb E[(\mathcal P_t-\mathcal P_r)\mathcal M\mathcal P_r]\\
&+w^2a^2\mathbb E[(\mathcal L_t-\mathcal L_r)\mathcal M\mathcal L_r].
\end{aligned}
$$

Conditional on $r$, the vector $t$ is uniform on the circle $r\cdot t=\kappa$. For any orthonormal pair $e,f$ in $r^\perp$, its conditional first and second moments give

$$
\begin{aligned}
\mathbb E[\mathcal P_t-\mathcal P_r\mid r]
&=(1-\kappa^2)[(\mathcal P_e+\mathcal P_f)/2-\mathcal P_r],\\
\mathbb E[\mathcal L_t-\mathcal L_r\mid r]
&=(\kappa-1)\mathcal L_r.
\end{aligned}
$$

Indeed $t=\kappa r+\sqrt{1-\kappa^2}(e\cos\phi+f\sin\phi)$ with uniform $\phi$. At $\kappa=\pm1$ the circle collapses to a point and the same formulas hold. Write $\|\cdot\|_\diamond$ for the trace norm stabilized over arbitrary ancillas. Completely positive trace-preserving maps and Pauli conjugations have norm one; left and right multiplication by $\sigma_r$ each have norm one, so $\|\mathcal L_r\|_\diamond\le2$. Conditional averaging, the triangle inequality and submultiplicativity under composition yield

$$
\begin{aligned}
\|\Delta_{\mathcal M}\|_\diamond
&\le2a^4(1-\kappa^2)+4w^2a^2(1-\kappa)\\
&=2(1-\kappa)a^2[2w^2+(1+\kappa)a^2]\\
&=2[1-(w^2+a^2\kappa)^2]=2p.
\end{aligned}
$$

With the test called first, the difference is $\mathbb E[\mathcal C_r\mathcal M(\mathcal C_t-\mathcal C_r)]$. The same marginal and parity cancellations leave $\mathcal P_r\mathcal M(\mathcal P_t-\mathcal P_r)$ and $\mathcal L_r\mathcal M(\mathcal L_t-\mathcal L_r)$; conditioning on the same $r$ gives the same bound. Known swaps can bring different queried qubits into a common query register. Conditional instrument feedback is part of the fixed $\mathcal M$ and its classical record, so the estimate covers arbitrary ancillary inputs and all unconditional strategies; selecting a measurement branch cannot improve the total discrimination probability. Initial preparation, final processing and measurement contract the trace norm, giving output half trace distance at most $p$. The equal-prior binary-state formula $R=(1-\|\rho_1-\rho_0\|_1/2)/2$, together with the singlet construction, proves the exact optimum.

The calculation includes all boundaries. If $a=0$ both channels are identity; if $\kappa=1$ the lifts agree; if $w=0,\kappa=-1$ the lifts are opposite and still define the same channel. Since $s$ is the Euclidean inner product of two unit quaternion lifts, $p=0$ exactly when $V=\pm U$, that is, when the ordinary channels agree, and the risk is then $1/2$ for any number of pairs. At $p=1$, equivalently $s=0$, the singlet test distinguishes perfectly in one pair.

For $n$ independently refreshed pairs, replace the all-$h=0$ process by the all-$h=1$ process one pair at a time. The arbitrary memory before each replacement is independent of that pair's fresh frame. The uniform ancillary bound just proved increases the output half trace distance by at most $p$ at each replacement. Subsequent processing contracts trace distance, so the telescoping hybrid gives half trace distance at most $\min\{1,np\}$ and hence the stated risk lower bound. Independent singlets, deciding $h=1$ if any nonsinglet result occurs, have error $(1-p)^n/2$, proving the upper bound. With zero pairs the risk is $1/2$. For fixed $0<\epsilon<1/2$ and $0<p<1$, the minimum pair count $N_\epsilon$ for risk at most $\epsilon$ satisfies

$$
\left\lceil\frac{1-2\epsilon}{p}\right\rceil
\le N_\epsilon\le
\left\lceil\frac{\log(2\epsilon)}{\log(1-p)}\right\rceil.
$$

Thus $N_\epsilon=\Theta(p^{-1})$ as $p\to0$. These are bounds and a sharp order, not an exact optimum for general $n$. If one hidden frame persists across pairs, earlier memory can correlate with the next pair's frame, removing the independence used in the hybrid argument.
:::

Apply this to the [equal-radius, equal-axis waist branch](appendix-a-waist-equal-time-designs.md#ou-body-waist-double-null-relative), with reference $q_1$ and test $q_1$ or $q_3$. In a common physical frame the source construction supplies positive scalars, equal imaginary radii, the same endpoint, actual arc length and constant-speed duration. The classical RH input [@thm-ou-ch03-imported-rh] selects sufficiently large positive zero ordinates, and the source's Cayley calibration gives

$$
\delta=\frac{\gamma^{-4}}{192}+O(\gamma^{-6}),\qquad
p=\frac{\gamma^{-8}}{36864}+O(\gamma^{-10}).
$$

Consequently, in the specified noiseless spinor channel experiment with independently fresh shared frames, the optimal fixed-error budget is $\Theta(\gamma^8)$ pairs, each using two ordinary calls. Singlet comparison with two forward calls reads the same $\sin^2\delta$ that the source reads when the relative loop can be executed. Geometry and RH supply the routes and calibration; coherent qubits, ancillas and singlet measurement are additional assumptions of this readout model. They are not constructed by the geometric lift or RH, and this result does not assert native implementation of arbitrary continuous transports by TFT or $\Omega$-FRACTRAN controllers.

## Shared-frame lifetime and the ordinary-call budget {#ou-body-shared-frame-lifetime}

`MODEL / ARGUED` If one hidden frame persists for several pairs of calls, the small rotation of each route can accumulate before the two transports are compared. For the pair $U,V$ above, with equal scalars and the same conjugacy class, the following argument gives matching upper and lower bounds for this gain. It uses the block method of the earlier [frame-lifetime comparison](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-frame-memory), but extracts the relative direction of two routes whose separate Haar averages are identical. The proof is a manual derivation within the model.

Fix $0<c_0\le2$, suppose $-1\le\kappa\le1-c_0$, and take $a>0$ sufficiently small. Put $\theta=\arcsin a$, so $U=\exp(\mathrm i\theta\sigma_u)$ and $V=\exp(\mathrm i\theta\sigma_v)$. Keep the equal-prior hypotheses above: the reference is always $U$; under $h=0$ the test is $U$, and under $h=1$ it is $V$. The geometry is known up to a common hidden frame.

Given an integer $m\ge1$, before the first call the experimenter selects a deterministic schedule partitioning $N$ ordinary calls into contiguous blocks with lengths

$$
1\le L_j\le2m,\qquad \sum_jL_j=N.
$$

Each block begins with an independent uniform Haar draw $G_j\in SU(2)$, independent of the hypothesis and all incoming memory. All calls in that block use the same conjugation, with no frame-correlated side information. Chronological order is fixed; the reference or test label at each slot may be chosen from earlier classical records. Arbitrary ancillas, quantum memory across blocks, and hypothesis-independent CPTP processing are allowed, including instruments that retain every outcome and feed it forward. There is no inverse route, controlled route, coherent route selection, or coherent call order. Every reference or test call counts once; a strategy that stops early can fill the remaining slots using auxiliary qubits that are never read again.

Here $m$ is the maximum number of call pairs that one shared frame can accommodate, or at most $2m$ calls. It measures neither memory capacity nor physical time. Block lengths are selected in advance and do not change with observed outcomes. This is a lifetime-cap model with selectable lengths; the same cap alone cannot guarantee the upper bound below if an external agent can impose arbitrary resets.

Let $N_\epsilon^*(a,m,\kappa)$ be the minimum worst-case total call count among these schedules and strategies giving equal-prior average error at most a fixed $0<\epsilon<1/2$. Uniformly over all integers $m\ge1$ and the stated range of $\kappa$,

$$
N_\epsilon^*(a,m,\kappa)
=\Theta_{\epsilon,c_0}\!\left(\max\left\{a^{-1},\frac1{ma^2}\right\}\right)
\qquad(a\downarrow0).
$$

::: proof
First bound every allowed strategy from below. Fix the actual $a,u,v$ and all processing rules, including rules that depend on the known $a$, then replace the angle of every call by a variable $t$. For a unit vector $n$, write

$$
\mathcal C_n(t)(X)=e^{\mathrm i t\sigma_n}Xe^{-\mathrm i t\sigma_n},\qquad
\mathcal L_n(X)=\mathrm i[\sigma_n,X].
$$

Since $\|\sigma_n\|=1$, the stabilized trace norm satisfies $\|\mathcal L_n\|_\diamond\le2$, hence $\|\mathcal C_n'(t)\|_\diamond\le2$ and $\|\mathcal C_n''(t)\|_\diamond\le4$. For every real $t$, $\mathcal C_n(t)$ is CPTP. Classical label selection acts blockwise on a dephased record register and retains that record. Trace norms add on block-diagonal matrices, so the derivative bounds also hold for label-conditioned calls with arbitrary auxiliary registers; any required classical dephasing itself has norm one. This supplies no coherent control of a route.

First fix the entire sequence of hidden frames. The two hypothesis channels at a test call are each within $2\theta$ of the identity in diamond norm, so their mutual distance is at most $4\theta$; reference calls agree. Replace the whole process one call at a time. The prefix memory is arbitrary and subsequent processing contracts trace distance, giving final half trace distance $D=\|\rho_1-\rho_0\|_1/2\le2N\theta$. Averaging the frames preserves this bound, so even a frame retained throughout the schedule requires $\Omega_\epsilon(a^{-1})$ calls.

Now consider a fresh block of length $L$. Let $T_{h,G}(t)$ be its channel, including all interleaving operations and classical records, and let $\chi\in SO(3)$ be the image of $G$. At $t=0$ every call is the identity, so $T_{h,G}(0)$ is one common channel independent of $G$. Each term of its first product derivative contains one generator, with all other calls set to the identity. Haar uniformity gives

$$
\mathbb E_G\sigma_{\chi u}=\mathbb E_G\sigma_{\chi v}=0,
\qquad \mathbb E_G T_{h,G}'(0)=0.
$$

The first identity holds separately for every classical label. The fixed operations on either side of the generator are independent of $G$, proving the second identity. The influence of earlier within-block outcomes on later labels is already included in these CPTP maps; one must not condition on a within-block outcome and then assume the frame remains uniform. The second product derivative has $L$ second-derivative terms and $L(L-1)$ ordered pairs of first derivatives. Uniformly over auxiliary inputs,

$$
\|T_{h,G}''(t)\|_\diamond
\le4L+4L(L-1)=4L^2.
$$

This bound also permits termwise differentiation under Haar averaging. Set $\overline T_h(t)=\mathbb E_GT_{h,G}(t)$. The integral remainder at zero gives

$$
\begin{aligned}
\|\overline T_h(\theta)-\overline T_h(0)\|_\diamond
&\le\int_0^\theta4L^2(\theta-t)\,dt=2L^2\theta^2,\\
\|\overline T_1(\theta)-\overline T_0(\theta)\|_\diamond
&\le4L^2\theta^2.
\end{aligned}
$$

Block lengths and boundaries are fixed in advance, and each new frame is independent of incoming memory. The full strategy is therefore a composition of these averaged block channels, retaining all memory and feedback. Replacing blocks one at a time and using contraction by subsequent channels gives

$$
D\le2\theta^2\sum_jL_j^2\le4mN\theta^2.
$$

This step does not require independent block inputs or output records. For sufficiently small $a$, $a\le\theta\le2a$. Combining the two bounds yields $D\le\min\{1,4Na,16mNa^2\}$. Error at most $\epsilon$ requires $D\ge1-2\epsilon$, proving the claimed maximum as a lower bound. The second-derivative estimate holds for every block length and needs no additional assumption $ma\le1$.

For the matching upper bound, fix $c=\pi/8$ and take

$$
k=\min\{m,\lfloor c/a\rfloor\}.
$$

For sufficiently small $a$, $k\ge1$ and $k\theta\le\pi/4$. In each block of length $2k$, prepare a singlet pair, send one half through $k$ consecutive reference calls, then the other half through $k$ consecutive test calls, and finally measure whether the pair is still a singlet. The entire schedule uses forward calls in definite order. Under $h=0$, $U_G^k\otimes U_G^k$ preserves the singlet, where $U_G=GUG^\dagger$. Under $h=1$, its singlet amplitude is

$$
s_k=\tfrac12\operatorname{tr}((U^k)^\dagger V^k)
=\cos^2(k\theta)+\kappa\sin^2(k\theta).
$$

The nonsinglet probabilities under the two hypotheses are therefore zero and

$$
\begin{aligned}
p_k&=1-s_k^2\\
&=(1-\kappa)\sin^2(k\theta)
\left[2-(1-\kappa)\sin^2(k\theta)\right]
\asymp_{c_0}(ka)^2.
\end{aligned}
$$

Indeed, $\sin^2(k\theta)\le1/2$, so the bracket lies in $[1,2]$. Using $c_0\le1-\kappa\le2$ and $2x/\pi\le\sin x\le x$ for $0\le x\le\pi/4$ gives uniform comparability, including $\kappa=-1$. These probabilities do not depend on the hidden frame. Repeat independent blocks $J=\lceil\log(1/(2\epsilon))/p_k\rceil$ times, decide $h=1$ if any nonsinglet occurs, and otherwise decide $h=0$. The error is $(1-p_k)^J/2\le\epsilon$. Since $p_k\le1$, the total number of calls satisfies

$$
2kJ=O_{\epsilon,c_0}\!\left(\frac1{ka^2}\right)
=O_{\epsilon,c_0}\!\left(\max\left\{a^{-1},\frac1{ma^2}\right\}\right),
$$

where $k\asymp\min\{m,a^{-1}\}$ has constants independent of $m$. This completes both bounds.
:::

For the [actual matched waist branch](appendix-a-waist-equal-time-designs.md#ou-body-waist-double-null-relative), the classical RH input and the source's Cayley calibration remain prerequisites. They give

$$
a(\gamma)=\frac{\sqrt2}{384}\gamma^{-4}+O(\gamma^{-6}),\qquad
\kappa(\gamma)\longrightarrow0.
$$

Thus, at sufficiently large positive zero ordinates, uniformly over all integers $m\ge1$, the ordinary-call budget is

$$
N_\epsilon^*(\gamma,m)=\Theta_\epsilon\!\left(\max\left\{\gamma^4,\frac{\gamma^8}{m}\right\}\right).
$$

At $m=1$ the upper bound uses $k=1$, the preceding one-pair experiment, and recovers total call order $\Theta(\gamma^8)$. In the range $m\ll\gamma^4$, the budget has order $\gamma^8/m$. The crossover is $m\asymp a^{-1}\asymp\gamma^4$, after which the budget saturates at $\Theta(\gamma^4)$. Attaining that saturation needs blocks with $k\asymp\gamma^4$ reference calls and the same number of test calls; longer lifetimes need not be used in full. If one Haar hidden frame persists throughout the schedule, the individual-call lower bound still applies and repeated singlet experiments have frame-independent probabilities, again attaining $\Theta(\gamma^4)$.

The earlier [frame-lifetime comparison for routes with different principal angles](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-frame-memory) gives $\Theta(\max\{\gamma^2,\gamma^4/B\})$, with $B$ measuring lifetime in individual calls. Here the cap is $2m$, the separate conjugacy classes agree, and the small rotation amplitude has order $\gamma^{-4}$. The common-frame relation between reference and test gives the budget above. This comparison establishes fixed-error orders, without an exact optimal risk at general finite budgets or a leading constant.

Zero calls have error $1/2$. If $a=0$ or $\kappa=1$, the ordinary channels coincide and every budget still has error $1/2$. Even with $m\ge1$, if external resets force every block to have length one, the two labels have identical Haar-averaged channels and no strategy across blocks obtains information. Thus selectable lengths and independent new frames are substantive hypotheses. Readout and storage retain the preceding noiseless channel model; call count is not physical gate count or elapsed time, and the result supplies no extension to arbitrary frame distributions or actual hardware.

## Finite native shared frames: preserved budgets and different exact risks {#ou-body-native-shared-frame}

`MODEL / ARGUED` Replacing the hidden Haar frame by an exactly uniform native tetrahedral frame preserves the averaged one-call channel, the absence of information with independent frames, and the lifetime budget above. At small angles, the optimal risks for any fixed schedule also admit a uniform comparison bound. The exact finite-angle Haar risk for one pair, however, need not survive. We give the model-internal arguments and compare two native sampling laws on the actual waist branch.

**Native conjugation and route supply.** Use the existing [native Hamiltonian slots and bilateral encoding](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-native-timing): for a native unit $c$, the diagonal slot $H_{c,c}$ implements $D_c(q)=cq\bar c$ on encoded spinors. For an address $(A,B)$ from the eight half-units, apply $D_{\bar B}$ first and $D_A$ second, obtaining

$$
D_A D_{\bar B}(q)=(A\bar B)q\overline{A\bar B}.
$$

Both slots are native, since $\bar B$ remains among the eight labels. The [existing address reweighting](appendix-a-native-haar-moment-denominators.md#ou-native-projective-sixth-moment) assigns probability $1/96$ to each address of even Hamming distance and $1/48$ to each odd address. Each of the four coordinate lines has eight even preimages; each of the other eight lines has four odd preimages. Thus the projective line of $G=A\bar B$ is exactly uniform on $2T/\{\pm1\}$. An independent fair lift sign gives uniform $2T$ itself; conjugation does not require that sign.

Route supply is a separate `MODEL` assumption: $U,V$ are supplied ordinary spinor channels, and the native words supply their common frame conjugation. This does not synthesize arbitrary continuous routes as finite TFT or bilateral $\Omega$-FRACTRAN words, and conjugation slots are not counted as route calls. Retain the access and storage resources above. The sampling law does not vary with the fixed route parameters, hypothesis or prior; each fresh draw is independent of all incoming block memory, with no frame-correlated side information.

Write $T$ for the twelve conjugation rotations. Each $R\in T$ has a unique expression $D C^j$, where $j=0,1,2$, $C$ cyclically permutes the coordinates, and $D=\operatorname{diag}(s_1,s_2,s_3)$ with $s_i=\pm1$ and $s_1s_2s_3=1$. Drawing $D,j$ independently and uniformly gives $\mathbb E s_i=0$ and $\mathbb E s_i s_k=\delta_{ik}$. Averaging the cyclic permutations then yields

$$
\mathbb E_T R=0,\qquad
\mathbb E_T(Ru)_i(Rv)_j=\frac{u\cdot v}{3}\delta_{ij}.
$$

Consequently, the earlier channel $\mathcal C_n=w^2\operatorname{Id}+a^2\mathcal P_n+wa\mathcal L_n$, for any unit axis, has average $w^2\operatorname{Id}+(a^2/3)\sum_i\mathcal P_{e_i}$, exactly as under Haar sampling. If every call has an independent fresh frame, replace each call by this common averaged channel. Induction in chronological order gives identical full processes under the two hypotheses. The induction retains all quantum memory and feedback records, so the data cannot update any prior; the equal-prior risk is $1/2$.

**Lifetime budgets and risk transfer.** The preceding individual-call lower bound uses no sampling law; cancellation of the first block derivative uses only $\mathbb E R=0$; the second-derivative bound holds for each frame; and the singlet experiment also works for each frame. Its proof therefore gives, for $-1\le\kappa\le1-c_0$ and $0<c_0\le2$, uniformly over $m\ge1$,

$$
N_{\epsilon,T}^*(a,m,\kappa)
=\Theta_{\epsilon,c_0}\!\left(\max\{a^{-1},(ma^2)^{-1}\}\right).
$$

The actual waist branch still uses the [classical RH input and Cayley calibration](appendix-a-waist-equal-time-designs.md#ou-body-waist-double-null-relative): $a=(\sqrt2/384)\gamma^{-4}+O(\gamma^{-6})$ and $\kappa\to0$. Its budget remains $\Theta_\epsilon(\max\{\gamma^4,\gamma^8/m\})$. This step requires a vanishing first moment, rather than the full Haar distribution.

The second moments give a stronger risk comparison. Fix one block length $L$ from the preceding model and all strategy rules. Replace each call angle by a variable $t$, write $T_{h,R}(t)$ for the block channel including all feedback records, and put $\theta=\arcsin a$. At zero, every product term of derivative order $j=1,2$ is homogeneous of degree $j$ in $R$: each generator $\mathcal L_{Rn}$ is linear in $R$, and the fixed instruments and record controls do not depend on $R$. The moment identities therefore match the averaged derivatives of orders zero, one and two under the two frame laws. This compares complete instruments; it never assumes that the frame stays uniform after conditioning on an observed within-block branch.

For every real $t$, a single call has derivative of order $k$ bounded in diamond norm by $2^k$. The product rule and multinomial sum give

$$
\|T_{h,R}^{(3)}(t)\|_\diamond
\le \sum_{k_1+\cdots+k_L=3}
\frac{3!}{k_1!\cdots k_L!}\prod_{i=1}^L2^{k_i}
=(2L)^3.
$$

Classical label control obeys the same bound on the direct-sum blocks retaining its records, including arbitrary ancillary registers. Let subscript $H$ denote normalized Haar frame sampling. The second-order Taylor formula for each averaged channel has integral remainder at most $(2L)^3\theta^3/6$. Hence, for each hypothesis,

$$
\|\overline T_{h,T}(\theta)-\overline T_{h,H}(\theta)\|_\diamond
\le\frac83L^3\theta^3.
$$

Fresh frames are independent of incoming block memory, so telescope across blocks. For the same strategy and final binary measurement, each hypothesis's event probability changes by at most half the corresponding channel distance. Writing $R_T^*,R_H^*$ for the optimal equal-prior risks gives, for a fixed schedule,

$$
|R_T^*-R_H^*|\le\frac43\theta^3\sum_jL_j^3.
$$

The bound is uniform over all strategies, so it survives taking infima over their common choice set. Allow also schedules selected in advance with $L_j\le2m$ and $\sum_jL_j=N$. Since $\sum_jL_j^3\le4m^2N$,

$$
|R_T^*(N,m)-R_H^*(N,m)|\le\frac{16}3\theta^3m^2N.
$$

In particular, $ma=o(1)$ and $N=O((ma^2)^{-1})$ imply an $o(1)$ risk difference. For one reference and one test, write $D_T^*=1-2R_T^*$ for the optimal output half trace distance. Taking $L=2$ and using the pointwise singlet lower bound gives $p\le D_T^*\le p+O(a^3)$. Thus the optimal one-pair risk on the actual branch is

$$
R_{1,T}^*(\gamma)=\frac12-\frac{\gamma^{-8}}{73728}+O(\gamma^{-10}).
$$

This preserves the leading term. For the fixed physical axes, the next section's [exact coordinate-reference identity](#ou-body-native-coordinate-reference-risk) also determines the optimum at every sufficiently large finite $\gamma$.

**Two calls already disprove the exact Haar identity.** Consider the assertion that the one-pair optimum under uniform $T$ is always $s^2/2$. Take $w=1/2$, $a=\sqrt3/2$, $u=(1,1,1)/\sqrt3$ and $v=-u$; both lifts are Hurwitz half-units. The reference-axis orbit under $T$ consists of the four sign vectors $\eta\in\{\pm1\}^3$ with $\eta_1\eta_2\eta_3=1$, each with probability $1/4$. Write

$$
U_\eta=\frac{I+\mathrm i\sum_j\eta_j\sigma_j}{2},\qquad
\lvert J_\eta\rangle=(U_\eta\otimes I)\lvert\Phi^+\rangle,
\qquad \lvert\Phi^+\rangle=\frac{\lvert00\rangle+\lvert11\rangle}{\sqrt2}.
$$

Their inner products are $(1+\eta\cdot\zeta)/4$. Distinct sign vectors have dot product $-1$, so the four $J_\eta$ are orthonormal. Apply the reference to half of a Bell pair and measure both registers to identify its channel exactly. This determines the two possible test channels as $U_\eta$ and $U_\eta^\dagger$. Query the test on another Bell pair. The conditional pure outputs have overlap $\operatorname{tr}(U_\eta^{\dagger2})/2=-1/2$, attaining half trace distance $\sqrt3/2$.

This value is optimal. Freely revealing the whole frame can only help, and then the reference is a known operation, leaving one test call. The relative unitary has eigenvalues $-1/2\pm\mathrm i\sqrt3/2$. For any pure system-and-ancilla input, the output overlap is a convex combination of these eigenvalues and has magnitude at least $1/2$. Its half trace distance is therefore at most $\sqrt3/2$. Convexity covers mixed inputs and trace-distance contraction covers fixed processing, in either call order. Consequently,

$$
R_{1,T}^*=\frac{2-\sqrt3}{4}<\frac18=R_{1,H}^*.
$$

One call has identical averaged channels under both frame laws, so two is the smallest call count witnessing a difference. Tetrahedral rotations preserve the cubic $xyz$, which also shows directly why matching second moments does not match all Haar moments.

**A different native law on the actual waist axes.** Sample just the even addresses uniformly, giving each probability $1/32$. This yields the uniform Klein four group $V_4$ consisting of the identity and the three coordinate half-turns. Again $\mathbb E_{V_4}R=0$, so the same lifetime budget survives. Its second moments are not isotropic, however, and the one-call averaged channel can depend on the route axis. The optima below remain restricted to the one-pair model with one reference and one test.

Fix the native coordinates $x=e_m,y=e_a,z=e_z$. The [source branch's imaginary directions](appendix-a-waist-equal-time-designs.md#ou-body-waist-double-null-relative) satisfy $u\to-e_z,v\to e_y$. If the spinor matrix representation uses the opposite Pauli sign, both axes reverse; all probabilities and bounds below are unchanged. At the limiting axes, the two $h=0$ calls have the same $z$ sign under $V_4$, whereas the $z,y$ signs under $h=1$ are independent and fair. Prepare the two query qubits in $\Phi^+$, call each route once, and measure the Bell basis. In the order $\Phi^+,\Phi^-,\Psi^-,\Psi^+$, the probabilities are

$$
\begin{aligned}
P_0&=((w^2-a^2)^2,\ 4w^2a^2,\ 0,\ 0),\\
P_1&=(w^4,\ w^2a^2,\ w^2a^2,\ a^4).
\end{aligned}
$$

Expanding the two unitaries on the Bell state and combining terms gives these four basis components; averaging the signs removes cross terms between distinct Bell components. For $a^2<2w^2$, the half $\ell^1$ distance of the displayed probability vectors is exactly $3w^2a^2$.

To cover every allowed strategy, put $r=Ru,t=Rv$ and call the reference first. Expand the earlier channel decomposition and use the vanishing first moment to cancel $w^3a\mathbb E(\mathcal L_t-\mathcal L_r)\mathcal M$. Uniformly over all CPTP maps $\mathcal M$,

$$
\begin{aligned}
\Delta_{\mathcal M}
=w^2a^2\bigl\{&\mathbb E[(\mathcal P_t-\mathcal P_r)\mathcal M]\\
&+\mathbb E[(\mathcal L_t-\mathcal L_r)\mathcal M\mathcal L_r]\bigr\}
+O_\diamond(a^3).
\end{aligned}
$$

The remainder norm is at most $8wa^3+2a^4$. At the limiting axes the marginal term in braces is $(\mathcal P_y-\mathcal P_z)\mathcal M$, of norm at most $2$. Independent signs reduce the cross term to $-\mathcal L_z\mathcal M\mathcal L_z$, of norm at most $4$. Calling the test first reverses the placements and gives the same bounds.

These bounds also control the passage to the actual axes uniformly: $\|\mathcal P_n-\mathcal P_{n'}\|_\diamond\le2\|n-n'\|$ and $\|\mathcal L_n-\mathcal L_{n'}\|_\diamond\le2\|n-n'\|$. Since $R$ is an isometry, the expression in braces changes by at most a constant times $\|u+e_z\|+\|v-e_y\|$, independently of $\mathcal M$. Every strategy thus has half trace distance at most $3a^2+o(a^2)$. Applying the same expansion to the fixed Bell probe and measurement gives the matching lower bound. On the actual zero-ordinate branch,

$$
D_{1,V_4}^*=3a^2+o(a^2)
=\frac{\gamma^{-8}}{24576}+o(\gamma^{-8}),\qquad
D_{1,T}^*=2a^2+o(a^2).
$$

This compares the same actual routes and two ordinary calls under different hidden native frame laws. The larger leading coefficient for $V_4$ includes marginal axis information; uniform $T$ erases that information exactly from a single call.

## Two-call risk with a native coordinate reference axis {#ou-body-native-coordinate-reference-risk}

`MODEL / ARGUED` Fix known unit axes $u=-e_z$ and $v=(X,Y,Z)$, and put $\kappa=-Z$. Retain $w,a\ge0$, $w^2+a^2=1$, equal priors and the access restrictions of the [two ordinary calls model](#ou-body-shared-frame-ordinary-pair). The hidden frame is uniform on $T$, independent of the hypothesis and incoming memory, with no correlated side information. Allow either definite call order chosen in advance, arbitrary ancillas, quantum memory and interposed instruments retaining every outcome. Write $R_T^*$ for the optimal risk and $D_T^*=1-2R_T^*$ for the optimal output half trace distance. Then exactly

$$
p=1-(w^2+a^2\kappa)^2,\qquad
p\le D_T^*\le\min\{1,p+2wa^3|XY|\}.
$$

Under the sufficient condition $\sqrt3\,a|XY|\le w(1+Z)$, each call order satisfies exactly

$$
D_T^*=D_H^*=p,\qquad R_T^*=R_H^*=\frac{(w^2-a^2Z)^2}{2}.
$$

The condition includes its equality boundary and holds for every unit $v$ throughout $0\le a\le1/2$, without requiring $XY=0$. The [complete proof in the moment appendix](appendix-a-native-haar-moment-denominators.md#ou-native-coordinate-reference-exact-risk) gives an explicit Choi certificate and derives the upper bound for all allowed strategies by purification. The interval below needs no additional condition and remains available at larger angles.

To derive the bound, write $R=D_sC^\ell$, choosing the three cyclic shifts and the four sign assignments with $s_xs_ys_z=1$ independently and uniformly. Put $r=Ru,t=Rv$, and index the shifts by $(i,j,k)=(x,y,z),(y,z,x),(z,x,y)$. Each $r=\epsilon e_i$ ($\epsilon=\pm1$) has probability $1/6$. Conditional on it, $s_i=-\epsilon$ and the two remaining sign assignments are equiprobable with $s_js_k=-\epsilon$, so

$$
\begin{aligned}
t_i&=\kappa\epsilon,\qquad t_j^2=X^2,\qquad t_k^2=Y^2,\\
\mathbb E[t_j\mid r]&=\mathbb E[t_k\mid r]=0,\qquad
\mathbb E[t_jt_k\mid r]=-\epsilon XY.
\end{aligned}
$$

Retain $\mathcal P_i=\mathcal P_{e_i}$ and $\mathcal L_i=\mathcal L_{e_i}$, and define

$$
A_i=X^2\mathcal P_j+Y^2\mathcal P_k-(X^2+Y^2)\mathcal P_i,\qquad
Q_{jk}(H)=\sigma_jH\sigma_k+\sigma_kH\sigma_j.
$$

Expanding Pauli conjugation and using these conditional moments gives

$$
\begin{aligned}
\mathbb E[\mathcal P_t-\mathcal P_r\mid r]&=A_i-\epsilon XYQ_{jk},\\
\mathbb E[\mathcal L_t-\mathcal L_r\mid r]&=(\kappa-1)\epsilon\mathcal L_i.
\end{aligned}
$$

For reference-first order, $\Delta_{\mathcal M}=\mathbb E[(\mathcal C_t-\mathcal C_r)\mathcal M\mathcal C_r]$. Equality of the one-call averages removes the identity part of $\mathcal C_r$. Substituting $\mathcal P_r=\mathcal P_i$ and $\mathcal L_r=\epsilon\mathcal L_i$ and averaging $\epsilon$ gives exactly

$$
\begin{aligned}
\Delta_{\mathcal M}=\frac13\sum_i\bigl\{&
a^4A_i\mathcal M\mathcal P_i-w^2a^2(1-\kappa)\mathcal L_i\mathcal M\mathcal L_i\\
&-wa^3XYQ_{jk}\mathcal M\mathcal L_i\bigr\}.
\end{aligned}
$$

The other cubic term is $wa^3\mathbb E[(\mathcal L_t-\mathcal L_r)\mathcal M\mathcal P_r]$; its single factor of $\epsilon$ makes it vanish. For test-first order, exchange the left and right operators within each product, giving $\mathcal P_i\mathcal M A_i$, $\mathcal L_i\mathcal M\mathcal L_i$ and $\mathcal L_i\mathcal M Q_{jk}$, respectively, with the same coefficients.

Since $A_i=X^2(\mathcal P_j-\mathcal P_i)+Y^2(\mathcal P_k-\mathcal P_i)$, we have $\|A_i\|_\diamond\le2(1-\kappa^2)$. Also $Q_{jk}=\mathcal P_{(e_j+e_k)/\sqrt2}-\mathcal P_{(e_j-e_k)/\sqrt2}$, so $\|Q_{jk}\|_\diamond\le2$. Together with $\|\mathcal L_i\|_\diamond\le2$ and $\|\mathcal M\|_\diamond=1$, both orders satisfy

$$
\begin{aligned}
\|\Delta_{\mathcal M}\|_\diamond
&\le2a^4(1-\kappa^2)+4w^2a^2(1-\kappa)+4wa^3|XY|\\
&=2p+4wa^3|XY|.
\end{aligned}
$$

This bound is stable over arbitrary ancillary inputs. Known swaps and all instrument feedback belong to the fixed CPTP map $\mathcal M$, so it bounds every allowed strategy. Pointwise singlet comparison supplies the lower bound $p$, proving the stated interval. If $XY=0$ or $wa=0$, then exactly $D_T^*=p$ and $R_T^*=R_H^*=(1-p)/2$, at all angles, including $\kappa=\pm1$ and the model endpoints.

For the [actual matched waist branch calibrated by classical RH and Cayley](appendix-a-waist-equal-time-designs.md#ou-body-waist-double-null-relative), the [fixed source mounting calculation in the next section](#ou-body-native-equivalent-marginals) gives $u=-e_z$, $X/g\to-\sqrt2/24$ and $Y\to1$, where $g=\gamma^{-2}$. The same source branch has $a=(\sqrt2/384)g^2+O(g^3)$. The risk interval above and the exact Haar value give

$$
0\le R_H^*(\gamma)-R_T^*(\gamma)\le wa^3|XY|
=\left(\frac1{6\cdot384^3}+o(1)\right)\gamma^{-14}.
$$

Here $w\to1$, and the coefficient is $(\sqrt2/384)^3(\sqrt2/24)=1/(6\cdot384^3)$. This sharpens the earlier $O(a^3)=O(\gamma^{-12})$ risk-gap upper bound to $O(\gamma^{-14})$. Although the actual branch has $XY\ne0$ at sufficiently large heights, $a\to0$, so the exact identity above gives $R_T^*=R_H^*$ at every sufficiently large source zero height: the risk gap is exactly zero there. The available asymptotic remainders supply no explicit numerical height threshold. At general larger angles, the exact optimum outside the condition still requires a separate determination.

## Native shared-frame gain with identical marginal channels {#ou-body-native-equivalent-marginals}

`MODEL / ARGUED` Can a native law hide each route's one-call label exactly while strengthening the shared-frame signal? The nuclear norm of a three-by-three matrix determines the answer to leading order. The formula below covers this page's one-reference, one-test experiment. A three-point native law attains the global leading bound with a mounting calibrated to each pair; the fixed source mounting also permits exact marginal equality and a strict leading gain.

**Hypotheses and scope.** Retain $U=wI+\mathrm ia\sigma_u,V=wI+\mathrm ia\sigma_v$, $w^2+a^2=1$ and $u\cdot v=\kappa$. Assume $w,a>0$; the weak-angle limit is $a\downarrow0$. Under both hypotheses draw hidden $R\in SO(3)$ from the same known law and share it between the calls. The law may depend on the known route geometry, but not on the hypothesis. Put $r=Ru,t=Rv,d=t-r,A=\mathbb ER$ and $B=\mathbb E[d r^{\mathsf T}]$.

Allow arbitrary ancillas, quantum memory, known interposed instruments retaining every outcome and classical feedback, and either definite call order selected in advance. Calls are ordinary forward channels, without inverse, controlled, coherently selected or coherently ordered access. Routes remain externally supplied; native gates supply their conjugation frames. Known control unitaries and Bell preparation and projection are explicit readout resources. The sampled frame is undisclosed, with no correlated side information. Under independent refresh, each new sample is independent of all incoming memory.

Require the two averaged one-call channels to agree exactly. This is equivalent to the following two separate conditions; individual centering is unnecessary:

$$
\mathbb Er=\mathbb Et,\qquad
\mathbb E[rr^{\mathsf T}]=\mathbb E[tt^{\mathsf T}].
$$

Indeed, the earlier channel polynomial acts on a Bloch vector $b$ as $(w^2-a^2)b+2a^2nn^{\mathsf T}b-2wa[n]_\times b$, where $[n]_\times b=n\times b$. Equality of its antisymmetric parts gives the first condition, and equality of its symmetric parts gives the second; substitution proves sufficiency. At $a=0$ or $w=0$, channel equality need not imply both conditions.

**Universal two-call coefficient and its attainment.** Call the reference first and reuse $\mathcal C_n=w^2\operatorname{Id}+a^2\mathcal P_n+wa\mathcal L_n$. Equal marginals remove the entire identity contribution from the first call, $w^2\mathbb E(\mathcal C_t-\mathcal C_r)\mathcal M$. Thus

$$
\begin{aligned}
\Delta_{\mathcal M}&=w^2a^2\sum_{i,j}B_{ij}\mathcal L_{e_i}\mathcal M\mathcal L_{e_j}+\mathcal E,\\
\|\mathcal E\|_\diamond&\le8wa^3+2a^4.
\end{aligned}
$$

The remainder is exactly $wa^3\mathbb E[(\mathcal P_t-\mathcal P_r)\mathcal M\mathcal L_r+(\mathcal L_t-\mathcal L_r)\mathcal M\mathcal P_r]+a^4\mathbb E[(\mathcal P_t-\mathcal P_r)\mathcal M\mathcal P_r]$. The bounds $\|\mathcal P_n\|_\diamond=1$ and $\|\mathcal L_n\|_\diamond\le2$ give the displayed constants term by term. Reverse order replaces the leading sum by $\sum B_{ij}\mathcal L_{e_j}\mathcal M\mathcal L_{e_i}$ and reverses the remainder placements. A singular value decomposition of $B$ bounds each product of two unit-direction generators by $4$. Consequently the optimal output half trace distance obeys

$$
D^*\le2w^2a^2\|B\|_*+4wa^3+a^4,
$$

where $\|B\|_*$ is the sum of the singular values. Swaps of query registers, retained instrument outcomes and their feedback all belong to the fixed CPTP map $\mathcal M$, so the bound is uniform over these resources.

If $B=P_0\Sigma Q_0^{\mathsf T}$, the known orthogonal matrix $O=P_0Q_0^{\mathsf T}$ always satisfies $\operatorname{tr}(O^{\mathsf T}B)=\|B\|_*$. When $\det O=+1$, take a known spin lift $K$, so $K\sigma_nK^\dagger=\sigma_{On}$. Prepare $\Phi^+$, apply $U_r,K,V_t,K^\dagger$ chronologically on one arm, and measure the $\Phi^+$ projector. The total unitary is $K^\dagger V_tKU_r$, with Bell amplitude

$$
\tfrac12\operatorname{tr}(K^\dagger V_tKU_r)=w^2-a^2t\cdot Or.
$$

Under $h=0$ replace $t$ by $r$. When $\det O=-1$, put $F=\operatorname{diag}(1,-1,1)$ and $S=OF\in SO(3)$, and lift $S$ to $K$. Query $U_r$ on one arm, and apply $K$ before the test call and $K^\dagger$ after it on the other. The identities $\langle\Phi^+|(U\otimes V)|\Phi^+\rangle=\operatorname{tr}(U^{\mathsf T}V)/2$ and $\sigma_r^{\mathsf T}=\sigma_{Fr}$ give the same amplitude $w^2-a^2t\cdot SFr=w^2-a^2t\cdot Or$. Reverse query order is also available: apply $V_t,K^\dagger,U_r,K$ chronologically on one arm and use cyclicity of trace; the two-arm calls commute.

The difference of the averaged projection probabilities is $-2w^2a^2\operatorname{tr}(O^{\mathsf T}B)+a^4\mathbb E[(t\cdot Or)^2-(r\cdot Or)^2]$, whose final term has absolute value at most $a^4$. This binary observation and the upper bound give

$$
\begin{aligned}
2w^2a^2\|B\|_*-a^4&\le D^*\le2w^2a^2\|B\|_*+4wa^3+a^4,\\
D^*&=2a^2\|B\|_*+O(a^3).
\end{aligned}
$$

Since $\|B\|_*\le2$, the remainder constant is uniform in the axis angle, frame law and all allowed strategies. This is a weak-angle coefficient, not an exact finite-angle optimal risk.

The marginal conditions also give directly checkable structure:

$$
\begin{aligned}
B+B^{\mathsf T}&=-\mathbb E[dd^{\mathsf T}],\\
B-B^{\mathsf T}&=[A(u\times v)]_\times,\\
\operatorname{tr}B&=\kappa-1.
\end{aligned}
$$

Thus $\|B\|_*\ge-\operatorname{tr}B=1-\kappa$, with equality exactly when $B$ is symmetric negative semidefinite. For necessity, write $B=\sum_\ell s_\ell p_\ell q_\ell^{\mathsf T}$. Equality forces $p_\ell\cdot q_\ell=-1$ for each $s_\ell>0$, giving $B=-\sum_\ell s_\ell p_\ell p_\ell^{\mathsf T}$; the converse follows immediately. Together with the sign of the symmetric part, this proves that strict leading gain over Haar is equivalent to $A(u\times v)\ne0$: the retained quantity is mean oriented area.

Independent refresh carries no information, since replacing each call by the common average still gives identical full processes. The lifetime lower bound also needs no separate centering. Fix $a,u,v$ and the strategy before varying the angle. The first derivative at zero of the block hypothesis difference vanishes because $A(v-u)=0$, even if each block channel has a nonzero first derivative. The pointwise bound $\|T_{h,R}''\|_\diamond\le4L^2$ gives a Taylor remainder for the difference of at most $4L^2\theta^2$, and the remaining hybrid proof is unchanged. Pointwise, the singlet construction still has amplitude $\cos^2(k\theta)+\kappa\sin^2(k\theta)$. Independent fresh blocks with selectable lengths capped at $2m$ therefore retain $\Theta_{\epsilon,c_0}(\max\{a^{-1},(ma^2)^{-1}\})$, or $\Theta_\epsilon(\max\{\gamma^4,\gamma^8/m\})$ under the source RH calibration. Here retain the ranges $0<\epsilon<1/2$, $0<c_0\le2$ and $-1\le\kappa\le1-c_0$.

**Sharp bound with a mounting calibrated to each pair.** For any rotation law, convexity gives

$$
\|B\|_*\le\mathbb E\|d r^{\mathsf T}\|_*
=\sqrt{2(1-\kappa)}.
$$

Assume the known route plane is physically mounted perpendicular to the native body diagonal $e=(1,1,1)/\sqrt3$. Sample the native rotations $I,C,C^2$ uniformly, where $C$ rotates through $120^\circ$ about $e$. Put $P_e=I-ee^{\mathsf T}$. For every unit $n$ in that plane, the three-point average gives $\mathbb ERn=0$ and $\mathbb E(Rn)(Rn)^{\mathsf T}=P_e/2$, since the nonconstant angular harmonics of degrees one and two sum to zero.

Choose the oriented angle $\alpha$ with $v=\operatorname{rot}_e(\alpha)u$. Then $\cos\alpha=\kappa$ and $B=(\operatorname{rot}_e(\alpha)-I)P_e/2$, giving $BB^{\mathsf T}=(1-\kappa)P_e/2$. Its two planar singular values are both $\sqrt{2(1-\kappa)}/2$, with third value zero. It attains the global leading coefficient $2\sqrt{2(1-\kappa)}$ among all rotation laws making the two marginal channels equal, while independent refresh remains uninformative. For linearly independent $u,v$, a centered law with equal marginals needs at least three support points. One support point cannot center a unit vector; two force fair opposite pairs for both axes, and equality of the resulting rank-one second moments forces $u,v$ to be collinear. This support minimum does not assert uniqueness of all optimal laws.

Mounting each actual RH source pair this way, $a^2=\gamma^{-8}/73728+O(\gamma^{-10})$ and $\kappa\to0$, so

$$
D^*=\frac{2\sqrt2}{73728}\gamma^{-8}+o(\gamma^{-8}).
$$

The mounting is a declared physical calibration; finite native gates do not thereby synthesize arbitrary continuous rotations. The known $K$ and Bell resources above must also be supplied.

**Strict gain with the fixed source mounting and pair-dependent weights.** Now fix the native coordinates $(e_x,e_y,e_z)=(e_m,e_a,e_z)$, without the preceding pair-dependent rotation. The [source branch's](appendix-a-waist-equal-time-designs.md#ou-body-waist-double-null-relative) angular-first loop and common return stay in the reflection-fixed totally geodesic $x,y$ plane. Its imaginary part is nonzero and points towards $-e_z$, so exactly $u=-e_z$. Write $v=(X,Y,Z)$, with $Y\to1$. The exact axial zero gives $v\perp\mathcal L^{-1}D$.

To separate source shapes from call amplitude $a$, denote them by $a_{\rm shape},b_{\rm shape},w_{\rm shape}$. Their sum is $H$, and each tends to zero. The source endpoint $D=p+xHm$, with $p=\sigma e_x+x\sigma e_y$ and $m=-x\sigma e_x+\sigma e_y$, gives

$$
\begin{aligned}
\frac{D_y}{D_x}&=\frac{x(1+H)}{1-x^2H},\qquad
\frac XY=-\frac hR\frac{D_y}{D_x},\\
\frac Xg&\longrightarrow-\frac{\sqrt2}{24}\ne0,\qquad g=\gamma^{-2}.
\end{aligned}
$$

Here $h=1/\sqrt2,R=h-1/2$, the $x,y$ eigenvalues of $\mathcal L^{-1}$ are $R^2,hR$, and $x/g\to(\sqrt2-1)/24$. The source's based transports are analytic in $g$ along the actual branch, with imaginary lifts $O(g^2)$. Divide the imaginary lifts by $g^2$, then by the positive analytic factor $a/g^2\to\sqrt2/384$, to obtain analytic directions. Since $Z\to0$, this gives $Z=O(g)$ without needing its first coefficient.

Define $\phi(n)=(n_y n_z,n_z n_x,n_x n_y)$ and $N=(u-v)\times(\phi(u)-\phi(v))$. Direct expansion gives

$$
\begin{aligned}
N&=\bigl(X[Y^2-Z(1+Z)],\ Y[Z(1+Z)-X^2],\ Z[X^2-Y^2]\bigr),\\
N\cdot(u\times v)&=XY(1+Z)(1-3Z).
\end{aligned}
$$

Thus $N=O(g)$ but $N\cdot(u\times v)/g\to-\sqrt2/24$. At sufficiently large $\gamma$, $N\ne0$ and $|N\cdot(u\times v)|/\|N\|_\infty$ has a uniform positive lower bound.

Number the coordinates $x=0,y=1,z=2$, with $(C^k n)_i=n_{(i+k)\bmod3}$. Set $\eta=N/\|N\|_\infty$. For $R=D_sC^k$, $D_s=\operatorname{diag}(s_x,s_y,s_z)$ and $s_xs_ys_z=1$, assign

$$
\Pr(R=D_sC^k)=\frac{1+s_x\eta_{(x+k)\bmod3}}{12},\qquad k=0,1,2.
$$

These probabilities are nonnegative and each cyclic class has mass $1/3$. The four sign choices satisfy $\sum_s s_i=0$ and $\sum_s s_is_j=4\delta_{ij}$, so only row $x$ can have nonzero mean: $A=\frac13e_x\eta^{\mathsf T}$. Hence $A(u-v)=0$. For a unit $n$, every averaged squared coordinate is $1/3$. The off-diagonal second-moment vector in $(yz,zx,xy)$ order is exactly $A\phi(n)$: for example $s_ys_z=s_x$, with the other entries following from the same sign identity and cyclic shifts. Since $N\perp\phi(u)-\phi(v)$, the complete second moments also agree. Thus the one-call channels are exactly equal and

$$
\|A(u\times v)\|=\frac{|N\cdot(u\times v)|}{3\|N\|_\infty}\ge c>0.
$$

The strict gain therefore survives the source limit uniformly. Indeed, if $\liminf\|B\|_*=1$, boundedness of $B$ supplies a convergent subsequence. Its limit has trace $-1$ and nuclear norm $1$, so the equality criterion forces it to be symmetric negative semidefinite, contradicting the last bound and $B-B^{\mathsf T}=[A(u\times v)]_\times$. Consequently $\liminf D^*/a^2>2$, whereas uniform $T$ has $D_T^*/a^2\to2$. This is a uniform strict leading gain at the fixed mounting, without finite-height optimality. Target rotation masses can be distributed among existing address preimages; exact real weights depending on known route geometry are an explicit model premise. Disclosing the sampled frame invalidates the hidden-marginal argument.

**The same algebraic component in TFT.** The [published three-input operation](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition) $XY^{-1}Z$ is $XY^\dagger Z$ in the $SU(2)$ matrix representation and $XY^{\mathsf T}Z$ in $SO(3)$. For supplied rotors take $X=I,Y=U_r,Z=V_t$. In the present Pauli convention the relative rotor $(s,z)$ has $s=w^2+a^2\kappa$ and $z=wa(t-r)+a^2(r\times t)$. Depending on the rotor-to-rotation sign convention, the probe is $\pm2sz$. Equal first moments make its mean $\pm2sa^2A(u\times v)$, precisely the retained oriented area above. Reversing the product can change the cross-product sign, with the same magnitude. This uses supplied values and common conjugation; the identity supplies no additional inverse-route access, experimental implementation or algorithm runtime claim.

## Finite precision in native frame probabilities {#ou-body-native-frame-probability-precision}

`MODEL / ARGUED` How much error in exact real weights can finite probability arithmetic tolerate? In the preceding model with selectable deterministic block lengths, $\delta=o(\min\{ma,1\})$ suffices for ordinary weight error; preserving each route's original first mean relaxes this to $\delta=o(1)$. Native experiments below test both full-process scales and separate approximate precision from the arithmetic conditions for exact marginal equality.

**Full-process bounds under each hypothesis.** Fix known routes, an ideal frame law $\mu$ and an approximate law $\nu$, with $\delta=\operatorname{TV}(\mu,\nu)$ and $\theta=\arcsin a$. Each law is the same under both hypotheses. Draw independently from the specified law before each block, independently of all incoming memory. Choose the schedule in advance, with $L_j\le2m$ and $\sum_jL_j=N$, retaining the preceding ancillary systems, complete instrument records and feedback. Native gates supply common conjugation; ordinary route calls are supplied separately.

For the same strategy, under hypothesis $h$ let the final states be $\rho_h^\nu,\rho_h^\mu$, and put $D_h=\frac12\|\rho_h^\nu-\rho_h^\mu\|_1$. In a length-$L$ block replace every call angle by $t$, using $T_{h,R}(t)$ as above. The zero-angle block $T_h(0)$ is independent of $R$. Since $\|\nu-\mu\|_1=2\delta$ and $\|T'_{h,R}(t)\|_\diamond\le2L$,

$$
\begin{aligned}
\left\|\int T_{h,R}(\theta)\,d(\nu-\mu)(R)\right\|_\diamond
&=\left\|\int[T_{h,R}(\theta)-T_h(0)]\,d(\nu-\mu)(R)\right\|_\diamond\\
&\le4\delta L\theta,\qquad
D_h\le\min\{1,2\delta N\theta\}.
\end{aligned}
$$

The last bound follows by replacing averaged block channels one at a time and using contraction. It includes arbitrary quantum memory across blocks; the output TV of any fixed final measurement obeys the same bound. If $\mathbb E_\nu Ru=\mathbb E_\mu Ru$ and $\mathbb E_\nu Rv=\mathbb E_\mu Rv$, every term of the first derivative at zero is linear in its route axis, so its signed integral vanishes. Subtract $\theta T'_{h,R}(0)$ as well. The integral remainder and the pointwise bound $\|T''_{h,R}(t)\|_\diamond\le4L^2$ give

$$
\begin{aligned}
\|\overline T_h^\nu-\overline T_h^\mu\|_\diamond&\le4\delta L^2\theta^2,\\
D_h&\le\min\left\{1,2\delta\theta^2\sum_jL_j^2\right\}
\le\min\{1,2\delta\theta^2\min(2mN,N^2)\}.
\end{aligned}
$$

Equal-prior risk averages two event probabilities, so the same bound controls its absolute change. Taking infima over the common set of all allowed strategies and schedules also bounds $|R_\nu^*(N,m)-R_\mu^*(N,m)|$. At $N=O(\max\{a^{-1},(ma^2)^{-1}\})$, substitution gives the two sufficient conditions stated at the opening, uniformly for $m\ge1$. These compare the full processes under the same hypothesis and different laws.

The weaker condition $\mathbb E_\nu Ru=\mathbb E_\nu Rv$ matches the two route means within the approximate law. If the ideal law has equal marginals and every call uses an independent fresh frame, the channel polynomial gives

$$
\overline{\mathcal C}_v^\nu-\overline{\mathcal C}_u^\nu
=a^2\int(\mathcal P_{Rv}-\mathcal P_{Ru})\,d(\nu-\mu)(R),\qquad
\|\overline{\mathcal C}_v^\nu-\overline{\mathcal C}_u^\nu\|_\diamond\le4\delta a^2.
$$

Thus the output half trace distance between labels after any $N$ independently refreshed calls is at most $\min\{1,2N\delta a^2\}$. This bounds route leakage; it guarantees neither proximity to the ideal process under each hypothesis nor a bound for long shared blocks. For $0<a<1$, exact one-call equality also needs the preceding second-moment equality.

**A native witness for ordinary error.** Let $\mu$ be uniform on $T$ and $\nu=(1-q)\mu+q\delta_I$, so $\delta=11q/12$. Take $u=-e_z$ and $v=e_y$, or the actual branch $u=-e_z,v\to e_y$, and choose a unit $b_0\perp u,v$. Reuse one qubit through $N$ independently refreshed single-call blocks, selecting test calls throughout; this is an allowed deterministic schedule. Uniform $T$ has Bloch channel $\lambda I$, where $\lambda=1-4a^2/3$. Under the approximate law, route axis $n$ gives $(1-q)\lambda I+q\operatorname{Rot}_n(\pm2\theta)$. With a common phase convention, the complex eigenvalue on $n^\perp$ and the output half trace distance between routes are

$$
z=(1-q)\lambda+qe^{2\mathrm i\theta},\qquad
D_\nu^{\rm route}=|z|^N|\sin(N\arg z)|\sqrt{\frac{1-\kappa}{2}}.
$$

Indeed, the Bloch outputs are $|z|^N[\cos(N\arg z)b_0\pm\sin(N\arg z)n\times b_0]$. Half the length of their difference gives the formula; reversing the phase convention conjugates $z$. Set $B=\max\{a^{-1},(ma^2)^{-1}\}$, $N=\lfloor cB\rfloor$ and $q=d\min\{ma,1\}$, with fixed $0<c,d\le1/4$. Uniformly in $q$, $\arg z=2qa(1+O(a^2))$, so $N\arg z\to2cd$. Also $|z|\ge\operatorname{Re}z\ge1-2a^2$ and $Na^2\le c$. Consequently, when $\kappa\to0$,

$$
\liminf_{a\downarrow0}D_\nu^{\rm route}
\ge e^{-2c}\sin(2cd)/\sqrt2>0.
$$

The ideal law gives identical label processes for this fresh-call schedule. Apply a measurement attaining the route half trace distance and use the TV triangle inequality to obtain $\max_hD_h\ge D_\nu^{\rm route}/2$. Hence $\delta\asymp\min\{ma,1\}$ can already produce a nonvanishing full-process discrepancy, testing the sharpness of the ordinary sufficient scale.

**A witness preserving both original means.** Instead take $\nu=(1-q)\mu+q\operatorname{Unif}(V_4)$, with $0<q\le1/2$. Now $\delta=2q/3$ and both laws have $\mathbb ER=0$. Put $k=\min\{m,\lfloor1/a\rfloor\}$ and $J=\lceil c/(k^2a^2)\rceil$. In each fresh block reset the input to $+z$, make $k$ consecutive test calls, then measure $z$. The total is $Jk\asymp_c B$ calls, with block length at most $2m$. Write $s^2=\sin^2(k\theta)$. For $u=\pm e_z,v=e_y$, the negative-outcome probabilities under the approximate law are

$$
p_0=\tfrac23(1-q)s^2,\qquad p_1=(\tfrac23+\tfrac q3)s^2.
$$

Uniform $T$ assigns mass $1/3$ to each coordinate axis, while $V_4$ preserves the $z$ axis and keeps the $y$ axis in its perpendicular plane. For the actual $u=-e_z$, the same calculation gives $p_1-p_0=q(1-v_z^2)s^2$, with $v_z\to0$. Under the ideal law both probabilities are $2s^2/3$. For the event that all $J$ measurements are positive, the mean value theorem gives some $\xi\in[p_0,p_1]$ with

$$
(1-p_0)^J-(1-p_1)^J
=J(p_1-p_0)(1-\xi)^{J-1}=\Omega_c(q).
$$

To check uniform constants, $k\theta\le1+O(a^2)$, so $s^2\asymp k^2a^2$ and $Js^2\asymp_c1$. Moreover $p_1\le5/6$ and $Jp_1=O_c(1)$, so $(1-p_1)^{J-1}\ge\exp(-6Jp_1)$ has a positive lower bound. The triangle inequality again gives $\max_hD_h=\Omega_c(q)$. Thus the $O(\delta)$ full-process scale with preserved original means is sharp as well. Neither witness asserts the same lower bound for the change in globally optimized Bayes risk.

**Finite probability arithmetic and exact equality.** Multiply the twelve target probabilities by $2^b$, round each down, then allocate the missing counts to the largest fractional remainders. The resulting nonnegative integer counts sum to $2^b$. Each probability changes by at most $2^{-b}$, so TV is at most $6\cdot2^{-b}$, and $b$ fair bits sample the resulting law exactly. Under the existing RH calibration $a\asymp\gamma^{-4}$, sufficient precision for vanishing full-process error is

$$
2^{-b}=o(\min\{m\gamma^{-4},1\});\qquad
m=1:\quad b-4\log_2\gamma\longrightarrow+\infty.
$$

This is sufficient bit precision at the worst-case budget, rather than an instancewise necessity; ordinary rounding does not automatically preserve means. Exact angles and route supply remain separate premises.

Bounded fair bits also face an exact implementation obstruction. Fix $u=-e_z$, nonparallel $v$ and $0<a<1$. Put $\beta_k=\sum_s p(D_sC^k)$ and let $d_i=u_i^2-v_i^2$, a nonzero real zero-sum vector. By the preceding diagonal second-moment formula, marginal equality forces $\sum_k\beta_kd_{i+k}=0$, with indices modulo three. Set $\omega=e^{2\pi\mathrm i/3}$. A nonzero real zero-sum triple has $\sum_i d_i\omega^i\ne0$: if this sum vanished, its real and imaginary parts would force all coordinates equal, and their zero sum would force them all zero. The cyclic Fourier transform therefore forces $\sum_k\beta_k\omega^k=0$, or $\beta_0=\beta_1=\beta_2=1/3$. Every probability obtainable with a fixed budget of at most $b$ fair bits is dyadic, so these three shift masses cannot be $1/3$. Rejection sampling can still generate an exact uniform trit and hence exact uniform $T$.

Finally, distinguish exact rational weights from finite binary precision. Rename the preceding normal vector $\mathcal N=(u-v)\times(\phi(u)-\phi(v))$ to separate it from the call count $N$. On the actual branch, where $\mathcal N\ne0$ and $\mathcal N\cdot(u\times v)\ne0$, a rational law with exact marginal equality and strict two-call leading gain exists if and only if $\mathbb R\mathcal N$ contains a nonzero rational vector. Indeed, the shift masses above and character inversion on the four sign choices give

$$
p(D_sC^k)=\frac{1/3+\sum_i s_i A_{i,i+k}}4,\qquad A=\mathbb ER.
$$

Equality of first and off-diagonal second moments requires $A(u-v)=0$ and $A(\phi(u)-\phi(v))=0$, respectively, so every row of $A$ is parallel to $\mathcal N$. Rational probabilities make $A$ rational; strict gain requires $A(u\times v)\ne0$, providing a nonzero rational row. Conversely, scale such a rational row on the line until every absolute coordinate is less than $1/3$, and use it as the only nonzero row of $A$. Inversion gives positive rational probabilities, both moment conditions hold, and $A(u\times v)\ne0$. Whether the actual $\mathcal N$ is projectively rational remains unknown. This exact arithmetic condition is separate from the approximate precision bounds.

## The long-wall transition along axial-zero weak routes {#ou-body-intrinsic-tip-unequal-wall}

`ARGUED` Prescribe normal-angle proportions $X,M,Y>0$ in the weak-branch construction. Use the signed register of the three-component transport calculation. Put $L=\log(1/\epsilon)$, and let $V$ be the skew vector of the exact relative transport. Its unit spin lift near identity is $q=w+\mathbf v$, with $V=2w\mathbf v$. Let $\chi$ denote the difference of the two endpoint-axis reports with their common return. Its difference from $e\cdot V$ is $O(\epsilon^4)$, since the separate loop transports are $I+O(\epsilon^2)$. [Unequal normal leg angles](appendix-a-tip-joint-clock-and-transport.md#ou-body-intrinsic-tip-unequal-angles)

For the short and long wall products use the following positive choices of scale, where $q_0=w$ and $q_j=v_j$ for $1\le j\le3$.
$$
P_{\mathrm S}(q)=q_0q_1q_2q_3\!\!\prod_{s_i=\pm1}(q_0+s_1q_1+s_2q_2+s_3q_3),\qquad
P_{\mathrm L}(q)=\prod_{0\le i<j\le3}(q_i^2-q_j^2).
$$

The zero-scale weak corner at latitude $b=a+M$ has angular coordinates $(k_y,k_z)$. The normal join and divided actual length equations are
$$
Xk_y+Yk_z=k_y^2+k_z^2,\qquad
k_y^2+(k_z-Y)^2=\left(Y+aX/b\right)^2.
$$
Their linearizations give $k_y=Ya/M+O(a^2)$ and $k_z=-Xa/M+O(a^2)$. The second coordinate of the straight comparison polygon area is $-Mk_z/2$. The reversed spanning leg adds $k_z[\mu-(a+b)/2]$, where $\mu=(ab/M)\log(b/a)$. Thus the fixed-latitude second-coordinate coefficient is $A_2=k_z(\mu-b)=Xa+O(a^2\log(1/a))$. The uniform cubic transport coefficient at $a=0$ is $(-MXY/4,0,0)$. Its deviation from that value is $O(a\log(1/a))$, and the fourth-order transport remainder is uniform on compact sets of positive proportions.

For a zero of $\chi$ near $a\sim M^2\epsilon/(4L)$, the preceding componentwise estimates give
$$
v_1\sim-\frac{MXY}{8}\epsilon^3,\qquad
v_2\sim\frac{XM^2}{8L}\epsilon^3,\qquad
v_3\sim\frac{XM^2}{8}\epsilon^3.
$$
The short-wall product $P_{\mathrm S}$ is therefore asymptotic to $-M^5X^3Y\epsilon^9/(512L)$. When $Y\ne M$, the squared imaginary coordinates are pairwise distinct for sufficiently small $\epsilon$, and
$$
\epsilon^{-18}P_{\mathrm L}\longrightarrow
\frac{M^8X^6Y^2(M^2-Y^2)}{262144}.
$$
Here the scalar-coordinate factors tend to one, and the other factors are ordered by imaginary indices $1,2,3$ in the wall-product convention.

The logarithmic corrections can also be resolved. The other two fixed-latitude components are $A_1=-(Yk_y+Xk_z)/2$ and $A_3=Mk_y+(X-k_y)(\mu-a)$. Their small-$a$ expansions give
$$
MA_1-XA_2+YA_3
=XYa[\log(1/a)+\log M-1+c]+O(a^2\log(1/a)),
\qquad c=\frac{Y^2-X^2}{2XY}.
$$
Let $B_*=M^2\epsilon/(4a_*)$ at an axial zero $a_*$. The cubic term in the axial contrast and the uniform remainder give $B_*-\log B_*=L+\log(4/M)-1+c+o(1)$. It follows that $B_*=B+o(1)$, where $B=L+\log L+\log(4/M)-1+c$. With $b_*=1/B_*$ and $d=c+X/Y$, the three lifted coordinates, with componentwise $O(\epsilon^4)$ errors, are
$$
\mathbf v=\frac{\epsilon^3}{8}\bigl(-MXY(1+cb_*),\ XM^2b_*,\ XM^2(1+db_*)\bigr)+O(\epsilon^4).
$$
The third coordinate uses $YV_3=-MV_1+XV_2+O(\epsilon^4)$. Since $c+d=Y/X$, the effective denominator of $P_{\mathrm S}$ is $B-Y/X+o(1)$ in place of $L$. At $Y=M$, the product of the three imaginary squared differences contributes $2(X/Y)b_*[1+5(c+d)b_*/2+O(b_*^2)]$ after factoring out $(XM^2\epsilon^3/8)^6$. The effective denominator of $P_{\mathrm L}$ there is $B-5Y/(2X)+o(1)$, with numerator $M^{11}X^7\epsilon^{18}/131072$.

There is a narrower transition at $Y=M+\delta/\log\gamma$ for bounded real $\delta$, at the actual zero ordinates $\gamma$ supplied by classical RH [@thm-ou-ch03-imported-rh]. The product calibration gives $\epsilon\gamma\to 1/(2\sqrt{X^2+2M^2})$, hence $L/\log\gamma\to 1$. The leading axis is $(M,-X,Y)/\sqrt{X^2+M^2+Y^2}$, with a uniform $O(\epsilon)$ error. At the axial zero,
$$
M(V_1+V_3)=(M-Y)V_3+XV_2+O(\epsilon^4),\qquad
\frac{L(V_1+V_3)}{\epsilon^3}\longrightarrow\frac{XM}{4}(X-\delta).
$$
Since $(V_1-V_3)/\epsilon^3\to-M^2X/2$, this yields
$$
\frac{L}{\epsilon^{18}}P_{\mathrm L}\longrightarrow
\frac{M^{11}X^6(X-\delta)}{131072}.
$$
In particular $Y=M$ is on the positive long-product side. At $X=M=Y=1$ the short and long coefficients are $-1/512$ and $1/131072$.

An exact long-wall zero with $\chi=0$ exists for every sufficiently large positive zero ordinate. To avoid assuming uniqueness of the axial zero, vary $(u,\delta)$ near $(M^2/4,X)$, with $a=\epsilon u/\log\gamma$ and $Y=M+\delta/\log\gamma$. Write $D=\sqrt{X^2+M^2+Y^2}$. The continuous pair of reports
$$
\left(\epsilon^{-3}\chi,
\frac{\log\gamma}{\epsilon^3}[V_1+V_3-D\chi/M]\right)
$$
converges uniformly there to
$$
\left(\frac{XM(u-M^2/4)}{\sqrt{X^2+2M^2}},\
\frac{Xu}{M}(X-\delta)\right).
$$
For the second limit use $D\chi=MV_1-XV_2+YV_3+O(\epsilon^4)$, $V_2\sim \epsilon^2Xa$, and $V_3/\epsilon^3\to Xu$. Both limits follow uniformly from the shared transport estimates. The limiting map has an invertible Jacobian at $(M^2/4,X)$. Pull back a small closed ball about zero by the local inverse of this map. The identity minus the exact reports in those coordinates maps the ball into itself, since the reports are uniformly close to the identity. Brouwer's theorem gives a fixed point, hence $\chi=0$ and $V_1+V_3=0$ exactly. At that point $P_{\mathrm L}=0$, all imaginary coordinates are nonzero, and $P_{\mathrm S}<0$. The reference identity has $P_{\mathrm S}=0$.

At the simultaneous zero, $(Y-M)V_3=XV_2+O(\epsilon^4)$. The component expansions then give $Y-M=X/(B+d+o(1))$, since $\epsilon B^2\to0$. Converting $L$ to the zero ordinate $\gamma$ gives
$$
Y-M=
\frac{X}{\log\gamma+\log\log\gamma+\log(8\sqrt{X^2+2M^2}/M)-1+M/X+o(1)}.
$$

### Local uniqueness and the precision of the two readings {#ou-body-intrinsic-tip-unequal-wall-stability}

Fix $X,M>0$, let $\ell=\log\gamma$, and use $u,\delta$ with $a=\epsilon u/\ell$ and $Y=M+\delta/\ell$. Let $D_0=\sqrt{X^2+2M^2}$ and let $\epsilon_0$ be the scale from the product calibration at $Y=M$. Define $C=V_1+V_3$. The report pair in fixed units is
$$
F_\gamma=\left(\epsilon_0^{-3}\chi,
\ell\epsilon_0^{-3}(C-D_0\chi/M)\right).
$$
It converges in $C^1$ on a neighborhood of $(u_0,\delta_0)=(M^2/4,X)$ to
$$
F_0(u,\delta)=\left(\frac{XM}{D_0}(u-u_0),\
\frac{Xu}{M}(X-\delta)+\frac{\delta XM}{D_0^2}(u-u_0)\right).
$$
The last term is the correction from using $D_0$ in place of $D=\sqrt{X^2+M^2+Y^2}$, since $\ell(D-D_0)/M\to\delta/D_0$.

For the derivative estimates, at fixed shooting variables take $\mathcal D=a\partial_a$. With $x=R_a/R$ on a spanning leg, the defining equation is $T f(\epsilon T)=aU f(\epsilon aU)/x$, where $U$ lies in a compact positive interval. The bounds $O(a/x)$ for $T$ and its scale and shape derivatives persist after applying $\mathcal D$. The lower integration endpoint is of order $a$, with derivative of that same order. Each ordinary $x$ derivative evaluated there costs at most one inverse power of $a$ and is accompanied by an endpoint derivative of order $a$. Thus the normalized angle integral has $\mathcal D$ derivative $O(a\log(1/a))$. The spanning length excess is $O(\epsilon^3a)$ with the same bound after applying $\mathcal D$. The common radial length cancels before the divided shooting equations are formed.

For a short low leg, write the actual latitude as $\epsilon aU$ with $U=1+\epsilon^2Z$, and the angular parameter along the great circle as $\epsilon\Phi$. With primes on $Z,\Phi$ denoting affine-parameter derivatives and $r(t)=t f(t)$, the normalized equations are
$$
Z''=U f(\epsilon aU)r'(\epsilon aU)(\Phi')^2/h^2,\qquad
\Phi''=-2\epsilon^2 r'(\epsilon aU)Z'\Phi'/[U f(\epsilon aU)].
$$
The zero-scale boundary-value problem is triangular, with $\Phi''=0$. The speed is $\epsilon^2aG$, where $G^2=h^2\epsilon^2(Z')^2+U^2 f^2(\Phi')^2$ has a positive lower bound near the prescribed chord. The normalized radial end tangents are $hZ'/G$ after dividing the radial unit component by $\epsilon$, and the length divided by $\epsilon^2$ is $a\int G$. The coefficients are regular at $a=0$ and their $\mathcal D$ derivatives are uniformly $O(a)$. The high short legs have regular latitude. Dividing the defects by their powers of $\epsilon$ uses Taylor remainders whose lower coefficients vanish for all $a$, so it preserves the estimates with one $\mathcal D$ derivative. The uniformly invertible shooting Jacobians transfer these bounds to the exact shape variables. An ordinary $Y$ derivative obeys the corresponding bounds on compact positive leg proportions.

Applying the bounds to the exact velocity-angle transport gives the same remainder orders in the component expansions with one $\mathcal D$ or one $Y$ derivative. In the new chart, $\partial_u=\mathcal D/u$ and $\partial_\delta\epsilon=O(\epsilon/\ell)$. Substituting $a=\epsilon u/\ell$ gives the asserted $C^1$ limit and $\partial_\delta(F_\gamma)_1=O(1/\ell)$. The limiting Jacobian has determinant $-X^2u_0/D_0$ at its zero. On a small convex neighborhood all the Jacobians remain uniformly close to this invertible linear map. Integration along a line segment thus gives a uniform two-sided Lipschitz bound for $F_\gamma$. The simultaneous zero in this neighborhood is unique.

Suppose each raw reading $\chi,C$ has absolute error at most $\eta$. The two-sided bound gives $|\Delta\delta|=O(\ell\eta/\epsilon_0^3)$. Then the nonzero $u$ derivative and small $\delta$ derivative of the first normalized reading give $|\Delta u|=O(\eta/\epsilon_0^3)$. In physical parameters the optimal local error orders are
$$
\left|\Delta Y\right|\asymp\min(1/\ell,\eta/\epsilon_0^3),\qquad
\left|\Delta a\right|\asymp\min(\epsilon_0/\ell,\eta/(\ell\epsilon_0^2)).
$$
Here the upper bounds are worst-case errors on a fixed smaller chart. The lower bounds follow by varying $\delta$ at fixed $u$, or $u$ at fixed $\delta$, and using the midpoint of the two report pairs as a common noisy report. The raw derivatives along these directions are $O(\epsilon_0^3/\ell)$ and $O(\epsilon_0^3)$, respectively. The caps are the respective chart diameters.

On the exact $\chi=0$ curve near the simultaneous zero, the long-wall product is $C$ times a factor of order $\epsilon_0^{15}$. Indeed $v_1^2-v_3^2=(V_1-V_3)C/(4w^2)$, the other two imaginary squared differences have order $\epsilon_0^6$ each, and the scalar-coordinate factors tend to one. This multiplier divided by $\epsilon_0^{15}$ tends to $M^{10}X^5/32768$ in $C^1$ along that curve. Hence $|d P_{\mathrm L}/dY|$ is of order $\epsilon_0^{18}$ there. Reading $P_{\mathrm L}$ alone on the axial-zero curve gives optimal $Y$ error of order $\min(1/\ell,\eta/\epsilon_0^{18})$. The signed linear coordinate $C$ on that curve has slope of order $\epsilon_0^3$. Its inverse amplifies absolute observation error by order $\gamma^3$, compared with order $\gamma^{18}$ for the raw wall product.

### Gate words that remain exactly on the long wall {#ou-body-intrinsic-tip-exact-wall-gates}

Use the one-sided Hurwitz units and the coordinate conjugates of $g_i^2$, where $g_i=(3+4i)/5$, in the common register. The long reflection $\tau(w,x,y,z)=(w,-z,y,-x)$ is quaternion conjugation followed by conjugation by the unit imaginary $(i+k)/\sqrt2$. It reverses multiplication and is an involution. It preserves the Hurwitz units and sends each coordinate connector to a coordinate connector or its inverse. Thus reversing a word and mapping each of its letters realizes $\tau$ with fixed overhead. [Pure factors from the bilateral rational connector](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate)

Let $q$ be the registered spinor on $x+z=0$ from the simultaneous axial and long-wall zero. Its positive square root $q^{1/2}$ is also on that wall, since its imaginary part has the same direction. Choose a gate word $h$ at distance at most $s$ from $q^{1/2}$. The new word $h\tau(h)$ lies exactly on the wall, because applying the involution reverses the factors. Its distance from $q$ is at most $2s$ by norm multiplicativity and the isometry of $\tau$. Take $s$ to be a sufficiently small fixed fraction of the short-wall distance, of order $\epsilon^3/\log(1/\epsilon)$. Then the gate spinor retains all three imaginary coordinate signs and its short-wall product is strictly negative.

The finite symmetric algebraic alphabet has the same spectral-gap compilation bound as in the earlier gate readout. At fixed proportions $s$ is of order $\gamma^{-3}/\log\gamma$, so the compiled word has length $O(\log\gamma+\log\log\gamma)$.

The coefficients of a unit gate spinor are rational. If $p$ is its primitive integral lift, the norm $N=\|p\|$ is rational and its square is an integer, so $N$ is integral. Its positive scalar component $w'=p_0/N$ has $1-w'$ of order $\gamma^{-6}$ because the imaginary norm is of order $\gamma^{-3}$. The difference $N-p_0$ is a positive integer. Consequently $N=\Omega(\gamma^6)$ and $N^2=\Omega(\gamma^{12})$. For $k$ pure connector letters of denominator $25$, the spinor multiplied by $25^k$ is in the Hurwitz order. The original word uses Hurwitz units and clearing denominators puts the connectors in the order. Thus $N\le 2\cdot25^k$, giving $k\ge (6/\log 25)\log\gamma-O(1)$.

The short reflection $\rho(w,x,y,z)=(w,x,-y,z)$ is quaternion conjugation followed by conjugation by $j$, and also preserves the alphabet with fixed overhead. It commutes with $\tau$. It takes the compiled spinor to another gate spinor on the same long wall and reverses the short-wall product. These two exact gate spinors have the same extended acute return profile, since $\rho$ is an $F_4$ short reflection. Their signs distinguish the registered native classes. [Acute word reachability and the collapsed tip](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)

### Exact axial cancellation imposes a second arithmetic condition {#ou-body-intrinsic-tip-axis-long-wall-arithmetic}

Fix an oriented analysis axis $e=(e_1,e_2,e_3)$ with $e_2\ne0$ and impose the direct axis reading $e\cdot V=0$ on a compiled spinor with positive scalar part. On the long wall $v_3=-v_1$ this reads $v_2=\theta v_1$, where $\theta=(e_3-e_1)/e_2$. For irrational $\theta$, the only rational unit spinor in the positive-scalar half of this slice is the identity. The equation forces $v_1=v_2=v_3=0$.

For $\theta=r/s$ with coprime integers $r,s$ and $s>0$, a primitive integer lift of an exact unit spinor has the form $(A,Bs,Br,-Bs)$, with integral norm $N$. Set $D=2s^2+r^2$. The norm equation is
$$
A^2+DB^2=N^2.
$$
For the pure square-connector alphabet $N$ divides $2\cdot25^k$ by closure of the Hurwitz order after clearing the $k$ connector denominators. If $-D$ is a nonsquare modulo five, $5\mid N$ would imply $5\mid A,B$, contradicting primitivity. Thus $N\mid2$. In chord distance less than one from the identity the real coordinate exceeds $1/2$. The lattice of scalar coordinates with this denominator then forces the identity.

More generally write $D=5^\nu D_0$ with $5\nmid D_0$. If $\nu$ is odd or $-D_0$ is a nonsquare modulo five, then $v_5(N)\le\lfloor\nu/2\rfloor$. Indeed if $5\mid N$, primitivity and the norm equation give $v_5(B)=0$. For $\nu=0$ the nonsquare case was handled above. For $\nu>0$, when $2v_5(A)\ne\nu$ the smaller valuation is $2v_5(N)$. When the valuations are equal, cancellation at the lowest power of five would force $-D_0$ to be a square. This bounds the denominator and leaves only finitely many exact preparations on the slice in these cases.

The obstructed rational slopes are dense. In any interval choose a ratio $r/s$ with both integers congruent to one modulo five. After reducing the ratio, $D$ is three times a nonzero square modulo five, so $-D$ is a nonsquare. The slopes with nontrivial preparations are dense as well. Approximate a near-identity wall spinor of any chosen slope with nonzero $v_1$ by the exact wall words above. The resulting slopes converge to it. For a fixed prepared spinor with chord distance less than one from the identity and nonzero imaginary part, $2w$ lies strictly between one and two. The associated complex unit in its axial circle cannot be a root of unity, whose rational trace would be an integer. Its powers therefore give dense preparations on that particular circle, each satisfying both wall and axis equations.

For an obstructed slope of the nonsquare type, a nonidentity long-wall word of chord distance less than one must instead give a nonzero axis reading. If its lift has integer coordinates $p_j$ and norm $N$, this residual is
$$
|e\cdot V|=\frac{2|w e_2|}{sN}|s p_2-r p_1|
\ \ge\ \frac{2|w e_2|}{sN}.
$$
In this model, a prescribed tolerance $\eta$ on the direct axis reading requires $N\ge 2|w e_2|/(s\eta)$ even for a word satisfying the long wall exactly.

### Deciding exact preparation on a rational axial circle {#ou-body-intrinsic-tip-exact-axis-circle}

Let $H$ be the Hurwitz unit group and $\mathcal H$ its integral order. For each of the six signed coordinate units $\eta$, set $g_\eta=(3+4\eta)/5$. The two-sided extension of the native letters contains every pair of Hurwitz units and every pair $(g_\eta,g_\zeta)$, obtained by independently conjugating both factors of the added connector. Put $L=\langle H,g_\eta\rangle$. [Pure-factor construction for the bilateral alphabet](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate)

In the split algebra modulo five take $i=\operatorname{diag}(2,-2)$ and $j=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$. These matrices with $1$ and $ij$ span the matrix algebra. Each numerator $3+4\eta$ is rank one and idempotent modulo five. The product of two such numerators is zero precisely for opposite $\eta$. For a repeated direction idempotence gives a nonzero product. For distinct coordinate axes the real coefficient is $9\bmod5$. A product of rank-one matrices is nonzero whenever all adjacent products are nonzero, by the one-dimensional factorizations into a column and a row. A Hurwitz unit is invertible modulo five.

Move every Hurwitz factor to the right by conjugation and cancel adjacent inverse connectors. A reduced connector word of length $n$ followed by a Hurwitz unit has denominator exponent exactly $n$ at five by the rank-one calculation. If a spinor had two different reduced connector words, their quotient would reduce to a nonempty word lying in $H$, whose five exponent is zero. The matching connector word then determines a unique trailing unit. The parity map $\pi:L\to\mathbb Z/2$ counts connectors modulo two.

Every bilateral word has $\pi(a)=\pi(b)$ in its two factors. Conversely any two connectors can be composed as a pure factor via $(g_\eta,g_i)(g_\zeta,g_i^{-1})=(g_\eta g_\zeta,1)$, and the reversed-side version is available. Thus every pair of the same parity occurs. The outputs $a\bar b$ from identity are precisely the spinors in $L$ of even parity. If the reduced length is $n=2m$, split its connector word into its first $m$ letters $a$ and last $m$ letters $b$, followed by a Hurwitz unit $u$. Apply the pair $(a,\overline{bu})$ with corresponding signed-axis factors in parallel. It prepares the target with exactly $m$ added bilateral connectors. This count is optimal because one added bilateral connector can increase the denominator exponent of the output by at most two.

This normal form can be recovered from any rational unit candidate. Its least common denominator $N$ must divide $2\cdot 5^n$, where $n=v_5(N)$. At $n>0$ use $p=Nq$ and test the six conditions $(3-4\eta)p\equiv0\pmod{25}$. A successful test is equivalent to reducing the denominator exponent by one through left multiplication by $g_\eta^{-1}$. There is at most one success because the six rank-one kernels modulo five are different. Their different lines follow from the same two-factor calculation for $(3-4\eta)(3+4\zeta)$. Repeat until the exponent is zero and check the residual Hurwitz unit. A recovered word with even initial exponent gives the optimal bilateral connector count. A failed step excludes exact preparation in this alphabet.

For a long-wall axial circle with rational slope $r/s$, put $D=2s^2+r^2$ and use the fixed imaginary direction $v=(s,r,-s)$. When five is inert or ramified in the quadratic field $F=\mathbb Q(v)$, the finite denominator argument above applies. To handle the split case, use the larger formal alphabet $\pi_\eta/\sqrt5$ with $\pi_\eta=2+\eta$. The squared norm of $\pi_\eta$ is five. Its matrix modulo five has rank one. The six images are different because $(2-\eta)(2+\zeta)$ has nonzero real coefficient $4+\eta\cdot\zeta$ modulo five when $\eta\ne\zeta$, and the product for equal directions is exactly five. For a quaternion $p\in\mathcal H$ of squared norm $5^n$ with $n>0$ and nonzero reduction modulo five, the image line of its rank-one reduction determines a unique $\eta$ for which $p'=(2-\eta)p/5\in\mathcal H$. The squared norm drops by a factor of five. The quotient still has nonzero reduction because $p=(2+\eta)p'$. Iteration recovers a reduced word in these factors followed by a unique Hurwitz unit.

Multiplying a unit of $\mathcal H[1/5]$ by its minimal $5^n$ gives such a numerator of squared norm $5^{2n}$. Thus its larger normalized word has length $2n$. In this alphabet the $g_\eta$ are squares of the letters. Membership of a rational unit in $L$ is equivalent to all maximal runs of a repeated signed-axis letter in its larger reduced word having even length. For one direction this follows by grouping adjacent letter pairs. For the other direction, even runs are preserved in reduced products of squared-letter words. The split quadratic field provides a single unit to test for existence of a nontrivial attainable circle rotation.

Choose a prime ideal $\mathfrak p$ above five and a positive power $\mathfrak p^h=(\alpha)$ using finiteness of the ideal class group. Then $\alpha/\bar\alpha$ has norm one and infinite order. Its reduction in the finite unit group modulo the part of the order conductor coprime to five has finite order. The corresponding power lies in $(F\cap\mathcal H)[1/5]$, since multiplication by a power of five is invertible there. Call the resulting unit $q_0$. Every norm-one unit in $(F\cap\mathcal H)[1/5]$ is a unit at all primes outside five, since it and its inverse satisfy the monic equation $T^2-2\operatorname{Re}(q)T+1=0$ over $\mathbb Z[1/5]$. At a single prime above five in the inert or ramified case, conjugation fixes the prime, so norm one gives zero valuation there. Only the finite unit group of the imaginary quadratic field is available in that case. At the two split primes the valuations are opposite, with finite kernel. Consequently each infinite-order point of the circle in this localized order has a power in common with $q_0$.

In the larger normal form the projection to the trailing Hurwitz unit is a homomorphism, since the native conjugations permute signed axes. Raise $q_0$ to its $24$th power to clear that unit. Let the resulting free word be $w=a u a^{-1}$ with $u$ cyclically reduced. If $u$ has several axis runs, the two exterior merges and each interior $u$-to-$u$ seam have the same form for all powers $w^k$ with $k\ge2$. If $u$ consists of a single signed axis, the reduced exterior word has no seam merge and only the central run length is multiplied by $k$. Therefore if any positive power has all runs even, either $w$ or $w^2$ has all runs even. Testing these two words and then squaring a successful result to obtain even bilateral parity decides whether the circle admits non-torsion preparations. A successful word yields powers dense in that fixed circle. In the obstructed split example $r/s=2$, the norm equation admits the unit $(1,2,4,-2)/5$, yet the first connector test already excludes its entire non-torsion circle. Indeed $5\nmid D$, so the imaginary integer coefficient of $v$ is a unit modulo five in every primitive lift of positive five exponent. Its components perpendicular to $\eta$ after multiplication by $3-4\eta$ must vanish modulo $25$. For $\eta=\pm j$ this requires $s\equiv0\pmod{25}$. For $\eta=\pm i,\pm k$ it requires $r\equiv7s$ or $18s\pmod{25}$. The stated slope meets none of these conditions.

The exact replay checks the norm-five reduction, ordinary connector reduction, optimal bilateral splitting and the finite power test on explicit samples. Run from the experiment repository root.

```sh
python3 experiments/ch39-omega-research/replay/two-sided-connector-normal-form.py
```

### Exact gate depth on an attainable axial circle {#ou-body-fixed-axis-minimal-depth}

For a reduced finite slope $r/s$, write $v=(s,r,-s)$ and $D=2s^2+r^2$. Since $-2$ is a nonsquare modulo five, coprimality of $r,s$ gives $5\nmid D$. Assume the circle has an infinite-order exact preparation. Then five splits in $F=\mathbb Q(v)$. In the two five-adic embeddings write a unit $q=w+t v$ as $q_\pm=w\pm t\lambda$, where $\lambda^2=-D$ and $\lambda$ is a five-adic unit. The two valuations are $k,-k$. For $k\ne0$, both their sum and difference have valuation $-|k|$ since the two valuations are different. Recovering $w,t$ by sum and difference shows that the exponent of five in the least common denominator of $q$ is exactly $|k|$, as at least one coordinate of $v$ is a unit. For $k=0$, the same formulas give exponent zero.

The preparations on this circle form a group. Their valuation image is $k_0\mathbb Z$ for an even $k_0>0$. The kernel consists of Hurwitz units on the circle. Finite slopes admit no pure imaginary coordinate unit there, and a half-unit there would require $r/s=\pm1$. Those two slopes have $D=3$ and the nonsquare obstruction modulo five. Thus the kernel is $\{1,-1\}$. Choose a prepared unit $q_0$ with valuation $k_0$. The exact preparations are $\pm q_0^m$, each with smallest added bilateral connector count $|m|k_0/2$. Given any attainable unit of infinite order, the minimal $k_0$ and a witness can be found by enumerating lower denominators within its exponent and applying the exact reduction test.

For instance, $g_i\tau(g_i)=(9+12i+16j-12k)/25$ lies at slope $4/3$ and already has exponent two, so $k_0=2$ for this circle. The reduced neighbor $5/4$ differs by $1/12$ and has $-D\equiv3\pmod5$, giving the nonsquare obstruction.

Consequently exact preparation at fixed axis slope has the approximation law of an irrational circle rotation. Use the phase $\alpha=\arg(q_0)/\pi$ modulo one, so antipodal spinors give the same phase. Denote the continued-fraction denominators by $b_j$. The first $b_j$ multiples of $\alpha$ stay within $1/b_{j+1}$ of an equally spaced grid, giving covering radius $O(1/b_j)$ with connector cost $O(k_0b_j)$. On the other hand, for $|m|\le b_{j+1}/4$, every multiple stays within $1/(4b_j)$ of that grid. There are gaps of length at least $1/(2b_j)$ between the grid neighborhoods. Thus for a sufficiently small fixed $c>0$, worst-case phase error at most $c/b_j$ requires $\Omega(k_0b_{j+1})$ added connectors. In particular a uniform $O(\delta^{-1})$ connector bound for phase accuracy $\delta$ on a fixed attainable circle holds exactly when this generator's continued-fraction quotients are bounded.

### The spectrum of minimal gate depths across axial circles {#ou-body-fixed-axis-depth-spectrum}

Let $F$ be the free group on $g_i,g_j,g_k$. In the normal form $w h$ with $w\in F$ and $h\in H$, an even word on the long wall is fixed by $\tau$ exactly when $h=\tau(h)$ and $w=h\tau(w)h^{-1}$. For depth $m>0$, the length of $w$ is $2m$. Its first $m$ letters determine the rest, giving the output $u h\tau(u)$. There are twelve fixed Hurwitz units, namely $\pm1,\pm j$ and the eight half-units with $z=-x$. The involution on signed axes induced by $h\tau(\cdot)h^{-1}$ permutes the three axes by a transposition. Conjugation by a Hurwitz unit acts on the axes by an even permutation, and $\tau$ exchanges $i,k$. The exchanged axes have equal signs under the involution. Its determinant is negative, so its remaining axis has positive sign. Each letter and its counterpart at the seam in $u h\tau(u)$ therefore survive reduction. Thus exactly $72\cdot5^{m-1}$ wall spinors have minimal gate depth $m$.

At that depth eight spinors lie on the $j$ axis. The valuation image there is $2\mathbb Z$, witnessed by $g_j^2$, and the zero valuation subgroup is $\{\pm1,\pm j\}$. Each of the two valuations $\pm2m$ therefore gives four spinors. Every finite slope with minimal depth $d$ contributes four spinors $\pm q_0^{\pm m/d}$ exactly at depths divisible by $d$. If $N_d$ is the number of finite slopes first realized at depth $d$, then

$$
\sum_{d\mid m}N_d=18\cdot5^{m-1}-2,\qquad
N_m=\sum_{d\mid m}\mu(d)\bigl(18\cdot5^{m/d-1}-2\bigr),
$$

where $\mu$ is the Möbius function. The first five values are $16,72,432,2160,11232$.

There is an explicit distinct slope at every depth. Write $(3+4i)^m=A_m+B_m i$. The even word $q_m=g_i^m\tau(g_i^m)$ has axis slope $B_m/A_m$ and depth $m$. Its cyclic reduced word $g_i^m g_k^{-m}$ has precisely two changes of signed letter, so it is not a proper power. A centralizing element $w h$ in $L$ must send its cyclic word to a cyclic permutation under conjugation by $h$. The axis labels $i,k$ must stay fixed, since the only possible Hurwitz permutations of the axes are cyclic. The signs of both letters must also stay fixed, so $h=\pm1$. The free group centralizer is generated by $q_m$. The exact preparations on this entire circle are therefore $\pm q_m^n$, and the least positive depth on it is $m$. Since $(3+4i)/5$ has rational nonintegral trace $6/5$, its angle divided by $\pi$ is irrational. The slopes $B_m/A_m=\tan(m\arg g_i)$ are distinct and dense on the real projective line.

The exact integer replay checks all $56{,}232$ wall spinors through depth five and the explicit slope formula through depth thirty-two.

```bash
python3 experiments/ch39-omega-research/replay/fixed-wall-axis-depth-spectrum.py
```

### Physical routes realize both arithmetic outcomes at one ordinate {#ou-body-intrinsic-tip-physical-axis-slopes}

Use the direct relative projection $\chi_{\mathrm{rel}}=e\cdot V$ in the two-report comparison. Each of the two closed transport loops based at the initial endpoint is $I+O(\epsilon^2)$. The bilinear product term therefore changes the paired reading by $O(\epsilon^4)$, including one weighted latitude derivative or one shape derivative. In the normalized chart these changes are $O(\epsilon)$ and $O(\epsilon\log\gamma)$. The local existence and uniqueness of the simultaneous zero, its sharp error estimates and the logarithmic law for $Y-M$ consequently hold with $\chi_{\mathrm{rel}}$ as well. The new zero satisfies $e\cdot V=0$ and $V_1+V_3=0$ exactly.

Fix $M$ and vary $t=X/M$ in a compact interval about $1$. At a sufficiently large positive zero ordinate $\gamma$, the two shooting maps and the invertible two-report Jacobian give an analytic branch of the local simultaneous zeros in $t$. Its axis slope is
$$
\theta_\gamma(t)=\frac{e_3-e_1}{e_2}
=-\frac{Y-M}{X}+O(\epsilon).
$$
The second equality uses the uniformly normalized endpoint axis $(M,-X,Y)/\sqrt{X^2+M^2+Y^2}+O(\epsilon)$. As $Y-M\sim X/\log\gamma$, reciprocating the error costs $O(\epsilon(\log\gamma)^2)=o(1)$. The logarithmic expansion hence gives
$$
-\frac{1}{\theta_\gamma(t)}
=\log\gamma+\log\log\gamma+f(t)+o(1),
\qquad f(t)=\log(8\sqrt{t^2+2})-1+\frac{1}{t}.
$$
The estimate is uniform on the interval. The derivative $f'(1)=-2/3$ makes the slopes at two fixed nearby values of $t$ distinct for large $\gamma$. Their difference has order $(\log\gamma)^{-2}$, so the range of the physical slopes contains an interval of this width at each such ordinate.

The analytic slope function is nonconstant on every open subinterval in $t$, because a real analytic function constant on an open interval is constant on its connected domain. Its image on each such subinterval contains an interval. Therefore the physical profiles realizing the rational slopes with the nonsquare obstruction are dense. The profiles with slopes of nontrivial exact gate preparations are also dense. At each of the latter profiles, powers of a non-torsion gate spinor with the same slope approximate the geometric spinor arbitrarily while satisfying both the direct axial and long-wall equations. For each profile with the nonsquare obstruction, only the identity meets both equations among the near-identity rational gate spinors.

Every rational slope has a discrete preimage in the analytic interval. Thus the profiles with a nonidentity exact preparation in the near-identity region form a countable dense set. For almost every profile the slope is irrational and the identity is the only rational unit spinor with positive scalar part that satisfies both equations.

The interval of physical slopes also gives examples with bounded arithmetic cost. In an interval of width of order $(\log\gamma)^{-2}$, choose $s\equiv1\pmod5$ of order $(\log\gamma)^2$ so the interval multiplied by $s$ contains an integer $r\equiv1\pmod5$. Reduction of $r/s$ retains the nonsquare condition and can only decrease $s$. For this physical profile the modulus bound on the direct axis residual of any nonidentity near-identity long-wall gate is $\Omega(1/(N(\log\gamma)^2))$. For a realizable slope in the same interval, take a real wall spinor whose slope is the interval midpoint and whose first imaginary coordinate is a small fixed positive constant. Compile it on the wall to chord error a sufficiently small multiple of the interval width. The ratio of its middle and first imaginary coordinates varies Lipschitz-continuously in this neighborhood, so the compiled slope lies in the physical interval. The wall compilation requires $O(\log\log\gamma)$ letters to exhibit a non-torsion gate spinor on such an axis circle. Conversely, the primitive lift of any prepared spinor with a slope in this interval has $0<|p_2/p_1|=O(1/\log\gamma)$. Thus $|p_1|\ge c\log\gamma$, and the uniform word-denominator bound forces $\Omega(\log\log\gamma)$ letters to exhibit a spinor with that slope.

### Which signed transport coordinates survive native trace collisions? {#ou-body-native-skew-collision-spaces}

Let $\ell\ne0$ be a fixed real vector in the three-coordinate register, and let $V=2w\mathbf v$ be the signed skew vector of a rotation. The least number of fixed native traces needed globally to recover $\ell\cdot V$ is two if the three absolute coordinates of $\ell$ are equal, four if exactly two are equal, and six if they are pairwise distinct. The least number for the full $V$ is six. Exactly sixteen six-reference sets attain full recovery, obtained by taking three half-unit references from each of the two sign-parity bases.

For the upper bounds, a half-unit pair of opposite imaginary triples $s,-s$ gives $s\cdot V=(T_{r_s}-T_{r_{-s}})/2$. Normalize $\ell$ by $\|\ell\|_\infty$ and take a square face of the sign cube on which one coordinate attains its maximum absolute value. Every point in that face is a convex combination of at most three sign vertices. If two absolute coordinates are equal, the point lies on an edge or a diagonal and is a convex combination of two vertices. If all three absolute coordinates are equal it is a vertex. Therefore the respective two, four and six traces recover the contrast with absolute error at most $\|\ell\|_\infty\eta$ when the chosen traces have error at most $\eta$. Each sign-parity half-unit set is an orthonormal basis of the four-dimensional spinor space. Three traces determine the fourth because the four traces sum to zero. Three traces in each parity therefore give all eight and recover the full $V$.

For exact lower bounds, take unit lifts $q,p$ with identical native reports. Set $u=q+p$ and $v=q-p$. Then $u\cdot v=0$, and every reference $r$ has either $u\cdot r=0$ or $v\cdot r=0$. Conversely, for any partition of the references between these two conditions, a nonzero compatible pair $u,v$ with $u\cdot v=0$ gives equal-report lifts by normalizing $u\pm v$. Their skew-vector difference is proportional to
$$
u_0\mathbf v+v_0\mathbf u .
$$
Write $U,W$ for the orthogonal complements of the two parts of a partition. The rank-one tensors $u\otimes v$ with zero pairing span the kernel of the pairing on $U\otimes W$. To see this choose bases in which the pairing has an identity block of its rank and all other entries zero. Off-diagonal basis tensors are already in the kernel, and the paired diagonal differences follow from $(e_i+e_j)\otimes(f_i-f_j)$ and the off-diagonal tensors. It follows that for each partition the collision differences span the image of this tensor kernel under the displayed linear map on tensors.

The replay uses rational coordinates to sum these images over all partitions. The recoverable contrasts form the orthogonal complement of the resulting collision space. The counts of reference sets are as follows.

| References | Collision rank 0 | Collision rank 1 | Collision rank 2 | Collision rank 3 |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | 0 | 0 | 12 |
| 2 | 0 | 0 | 4 | 62 |
| 3 | 0 | 0 | 40 | 180 |
| 4 | 0 | 6 | 182 | 307 |
| 5 | 0 | 72 | 416 | 304 |
| 6 | 16 | 240 | 504 | 164 |

At two and three references the only nonzero recoverable spaces are the four body-diagonal rays. At four and five references the rank-one collision spaces have normals corresponding to the six coordinate equality planes $\ell_i=\pm\ell_j$ of recoverable contrasts. The rank-two collision spaces have recoverable rays only among the four body diagonals and three coordinate rays. Thus any additional contrast requires six reports. The sixteen rank-zero cases are exactly the two parity triples above.

For the joint physical reports $e\cdot V$ and $V_1+V_3$, a four- or five-trace design can recover the pair globally only when $e_1=e_3$, because the only equality plane containing $(1,0,1)$ is $\ell_1=\ell_3$. On the simultaneous-zero physical branch, $e_3-e_1=(Y-M)/\sqrt{X^2+M^2+Y^2}+O(\epsilon)$ is nonzero for sufficiently large ordinates, so the pair requires six fixed native traces globally. Near identity three independent half-unit traces recover the full imaginary vector by the inverse function theorem. Two fixed traces cannot recover two independent skew contrasts there. The common fibers would force the reference span to contain the range $\operatorname{span}\{1,\ell\}$ of each corresponding rank-two quadratic form, which is impossible for independent $\ell$.

The local joint lower bound also applies if the second reference depends on the first trace. Fix a regular nonzero value $a$ of the first linear overlap in the neighborhood. On this first-report slice the second reference is fixed. For independent references their joint linear projections vary on an affine segment in their span $S$, contained in $r_1\cdot m=a$. As $a\ne0$, the segment spans $S$. The common circle fibers force the residual quadratic block to be scalar and its cross block to vanish against this segment. The same two incompatible range constraints follow.

With the whole native library, the exact minimax error for the contrast, at any absolute noise budget $\eta$, is
$$
\max_{\|v\|_2\le1,\ \|v\|_1\le\eta}\ell\cdot v .
$$
For two states compatible with the same noisy reports, the signed-pair differences give $\|\Delta V/2\|_1\le\eta$, while $\|\Delta V/2\|_2\le1$. The midpoint of the feasible contrast range gives the upper bound. Conversely every vector in the displayed intersection is the skew vector of a unit lift whose opposite imaginary lift has skew $-v$ at the same scalar part. The coordinate-reference traces agree and half-unit trace differences are $2s\cdot v$. Their shared midpoints have errors at most $\eta$, yielding the matching lower bound. For $0\le\eta\le1$, the value is $\|\ell\|_\infty\eta$ and the minimum-size designs above already attain it.

Run the collision-space enumeration from the experiment repository root.

```sh
python3 experiments/ch39-omega-research/replay/native-skew-collision-spaces.py
```

### Noisy traces cannot decide exact axial gate preparation {#ou-body-native-arithmetic-observation}

Fix one sufficiently large positive zero ordinate on the analytic branch with direct axis and long-wall readings both equal to zero. Let $q(t)$ be its registered geometric spinor. Profiles admitting an infinite-order exact gate spinor on their fixed axial circle are dense, as are profiles obstructed by the nonsquare condition modulo five. The experimental traces $T_r(q(t))$ are continuous in $t$.

For an absolute noise bound $\eta>0$, pick one profile of each type arbitrarily close together. For every unit probe $r$, the trace gap is bounded by $8\|q(t)-q(t')\|$, since $|\langle r,q\rangle|\le1$ on the unit sphere. Thus the entire midpoint function
$$
r\longmapsto \tfrac12\left(T_r(q(t))+T_r(q(t'))\right)
$$
can be within $\eta$ of both true trace functions. It supplies the same admissible answers to every sequence of probes, including probes selected from earlier answers. Hence exact gate membership is not uniformly identifiable from any positive bounded trace accuracy on this geometric branch.

The same obstruction applies to Bernoulli probe outcomes with the exact overlap probabilities. Suppose an adaptive protocol stops almost surely at each profile and identifies the two cases correctly with probability strictly greater than $1/2$ at every profile of these types. At one profile allowing preparation choose a finite time $N$ by which the probability of declaring preparation exceeds $1/2$. Conditional on the protocol's independent random seed, this event is a finite union of binary histories. Each history has a probability that is a finite product of continuous probe probabilities along the history. Averaging over random seeds preserves continuity by bounded convergence. The probability of declaring preparation by $N$ therefore still exceeds $1/2$ at a sufficiently close obstructed profile, a contradiction. Consequently the sharp uniform error probability is $1/2$, attained by a fair random guess on these two dense classes.

A known bound $B$ on the reduced denominator of the rational slope permits exact reconstruction. On the physical branch $|V_1|$ has order $\gamma^{-3}$, and three independent half-unit traces recover an approximation to $V$ with absolute error $O(\eta)$ near identity. The ratio $\theta=V_2/V_1$ consequently has error $O(\gamma^3\eta)$ for sufficiently small $\eta$. Two distinct reduced denominators at most $B$ give a distance between slopes of at least $B^{-2}$. Thus a sufficiently small constant times $\gamma^{-3}B^{-2}$ of trace error suffices to determine the unique rational slope, to which the exact word decision applies. Bernoulli sampling of the three traces gives this precision with error probability at most $\rho$ using $O(\gamma^6B^4\log(1/\rho))$ outcomes by the bounded-variable concentration estimate.

For fixed $\gamma$ the denominator exponents are sharp along an unbounded sequence of $B$. Choose a compact interval on a regular inverse branch of $\theta(t)$, so that $q$ as a function of its slope is Lipschitz. Take accessible reduced slopes $r_0/s_0$ in an interior subinterval with $s_0$ tending to infinity. Here $r_0$ is a unit modulo five, since otherwise $-2s_0^2$ gives the obstruction. Consider the integer solutions of $rs_0-r_0s=1$. They form a translate of the line generated by $(r_0,s_0)$. Choose the line parameter modulo five to get $r\equiv0\pmod5$, which forces $s\equiv-r_0^{-1}\pmod5$. This gives the nonsquare obstruction for the neighbor $r/s$. The allowed denominators in that line class have step $5s_0$. With $B=10s_0$, choose $s\in[B/2,B]$. The two reduced slopes differ by $1/(s_0s)$, of order $B^{-2}$, and both lie on the same physical inverse branch for sufficiently large $B$. Their trace differences are $O_\gamma(B^{-2})$, so absolute noise of that order defeats uniform classification. The constants here may depend on the fixed ordinate and branch.

On this compact branch the twelve native overlap probabilities are bounded away from zero and one. The relative rotation has nonzero scalar part and all imaginary coordinates are nonzero. Half-unit overlaps are near their values at identity. Thus each Bernoulli observation of the close pair has divergence at most $O_\gamma(B^{-4})$. By the conditional divergence chain rule this bound also holds per observation when the next native probe is chosen adaptively. Testing the pair with both error probabilities at most $\rho\le1/4$ requires divergence of order $\log(1/\rho)$. Any uniformly bounded sampling budget for that guarantee is therefore $\Omega_\gamma(B^4\log(1/\rho))$ along this sequence.
