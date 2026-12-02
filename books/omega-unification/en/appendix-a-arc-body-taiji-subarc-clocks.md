# Taiji Subarc Transport and Clocks

## Hopf phase and excess length of a Taiji subarc {#ou-taiji-subarc-holonomy-excess-details}

`ARGUED` Use the fixed-axis Hopf connection on the unit $S^3$ and the [Taiji S-divider](https://github.com/the-omega-institute/trureturing-books/blob/5dece6a073cb842917b01ebe3283a73e0125280c/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2). With chart $z=2u-1+2iw$, its upper half satisfies $|z|^2+\operatorname{Re}z=0$. Under inverse stereographic projection this is a small circle at colatitude $b=\pi/4$. In the Cayley calibration, classical RH [@thm-ou-ch03-imported-rh] supplies the unit chart scale through $|(\rho-1)/\rho|=1$.

More generally, let a small-circle arc have colatitude $0<b<\pi/2$ and half-longitude span $0<d<\pi/2$. Set $c=\cos b$, $s=\sin b$. Close the arc by the shorter great-circle return. Its plane through the sphere center gives $\tan b_g(\varphi)=\tan b\cos d/\cos\varphi$ at longitude $\varphi$. In the chart orientation, the Hopf curvature is half the unit solid-angle form. Traverse the loop clockwise, so the horizontal lift has positive phase $\Phi$. Measure path lengths in the round base of radius $r$, with $r=1/2$ for the unit $S^3$ submersion. Then

$$
\Phi=\arctan(c\tan d)-cd,\qquad
\Delta=2r\bigl(sd-\arcsin(s\sin d)\bigr),
$$

where $\Delta$ is the small-circle length minus the return length. Integrating the curvature over the intervening strip gives $\Phi=\tfrac12\int_{-d}^d(\cos b_g-c)\,d\varphi$. Substituting $\sin\varphi$ evaluates the first integral term as $\arcsin(\sin d/\sqrt{1+\tan^2 b\cos^2d})=\arctan(c\tan d)$. The endpoint dot product is $1-2s^2\sin^2d$, giving the shorter return length $2r\arcsin(s\sin d)$.

Set $A=\sqrt{1-s^2\sin^2 d}$. The derivative ratio is $\Phi'/\Delta'=\frac{s}{2rc}(1+\cos d/A)$. The derivative of $\cos d/A$ is $-c^2\sin d/A^3<0$. Since both measurements vanish at $d=0$ and $\Delta'>0$, the ratio $\Phi/\Delta$ is the $\Delta'$-weighted mean of this decreasing derivative ratio. It decreases strictly from $\tan b/r$ to $(\pi/2)(1-c)/(2r((\pi/2)s-b))$. Both measurements vanish cubically as $d$ tends to zero, with $\Phi=cs^2d^3/3+O(d^5)$ and $\Delta=rsc^2d^3/3+O(d^5)$.

For the S-divider endpoints $(u,w)=(1/8,\sqrt3/8)$ and $(3/8,\sqrt3/8)$, the unit base directions have dot product $27/35$, so $\tan d=2\sqrt6/9$. The phase is $\arctan(2\sqrt3/9)-\arctan(2\sqrt6/9)/\sqrt2$, between $0.0149430072310882017639$ and $0.0149430072310882017641$ radians by interval quadrature. Reversing traversal negates the phase. In the static product metric with the round base as space, at common positive speed $v<1$, the coordinate and proper time differences have magnitudes $\Delta/v$ and $\sqrt{1-v^2}\Delta/v$. These lengths use the round base metric. The planar zero-$\pi$ arclength clock needs a metric conversion for this comparison.

### Recovering the Cayley scale from phase and excess length {#ou-taiji-cayley-phase-length-inverse}

`ARGUED` Set $z=R(e^{i\theta}-1)/2$ with $R>0$ on the upper Taiji arm. The circle equation $|z|^2+R\operatorname{Re}z=0$ becomes $N_i+R N_k=1$ under inverse stereographic projection, using $N_i=(1-|z|^2)/(1+|z|^2)$ and $N_k=-2\operatorname{Re}z/(1+|z|^2)$. Thus the colatitude satisfies $\tan b=R$. At round radius $r$, the arclength factor is $8rR/[2+R^2(1-\cos\theta)]$ and the longitude from the join is $2\arctan(\sqrt{1+R^2}\tan(\theta/2))$, with its continuous endpoint value $\pi$.

Take the positively oriented phase $\Phi$ and excess length $\Delta$ of a subarc whose longitude half-span is $0<d<\pi/2$. Set $c=\cos b$, $s=\sin b$, $u=\sin d$, $w=\cos d$, and $A=\sqrt{1-s^2u^2}$. The subarc formulas give

$$
\Phi_b=s(d-uw/A^2),\quad \Phi_d=cs^2u^2/A^2,\quad
\Delta_b=2rc(d-u/A),\quad \Delta_d=2rs(1-w/A).
$$

Using $A^2-w^2=c^2u^2$ in the determinant yields

$$
\det D_{b,d}(\Phi,\Delta)=2rs^2(1-w/A)(u-dw)/A>0.
$$

Here $A>w$ and $u-dw>0$, since $(\sin d-d\cos d)'=d\sin d$. At fixed $\Delta>0$, the feasible latitudes satisfy $E(b)>\Delta$, where $E(b)=2r((\pi/2)\sin b-b)$. This is an interval by strict concavity. Along that interval the phase derivative is $s(u-dw)/A>0$. Hence both $R=\tan b$ and $d$ are uniquely determined. Axial rotations preserve the reports and allow the subarc to move along the small circle.

More precisely, the maximum of $E$ occurs at $\arccos(2/\pi)$. Below that maximum let $b_-<b_+$ solve $E(b)=\Delta$. The range of $\Phi$ at that excess is the open interval with endpoints $(\pi/2)(1-\cos b_\pm)$, reached as $d$ tends to $\pi/2$. This characterizes which positive reports admit the inverse for an open subarc.

The inverse loses resolution on small arcs. Its latitude sensitivities are $b_\Phi=A/[s(u-dw)]$ at fixed excess and $b_\Delta=-(A+w)/[2rc(u-dw)]$ at fixed phase, both of order $d^{-3}$ for interior latitudes. For absolute errors bounded by $\xi$ in each report and $\xi$ at most a fixed small multiple of $\Delta$, the sharp scale-error order on compact interior latitude intervals is $\xi/d^3$. Indeed the fixed-excess phase derivative is comparable to $\Delta$, and the phase derivative with respect to $\Delta$ at fixed latitude is bounded. Comparing at the same excess and then at the same latitude gives the upper bound. Varying latitude at fixed excess places phases within $2\xi$ while separating scales by order $\xi/d^3$. A midpoint report then gives the lower bound. The geometric ratio alone has a finite-span bias of order $d^2$, with $\Phi/\Delta=(R/r)(1-3c^2d^2/20+O(d^4))$.

For $\rho=\sigma+i\gamma$ at known $\gamma>0$, the Cayley scale satisfies $R^2-1=(1-2\sigma)/(\sigma^2+\gamma^2)$. It decreases strictly in $\sigma\in[0,1]$ and the classical RH input gives $R=1$. In a perturbation of the chart scale at fixed height, the derivative of the inverse at $R=1$ is $-(\gamma^2+1/4)$. Thus recovering the real part near the centre of the strip incurs local measurement gain of order $(\gamma^2+1/4)d^{-3}$. [Pinned Cayley norm criterion](https://github.com/the-omega-institute/trureturing/blob/ec34dca18974c7ccc035a1a2d59d6051dbe6948b/D5/S3/Midline/CayleyCriticalLine.lean)

### Equal arrival with the planar and round clocks {#ou-taiji-planar-round-clock-details}

`ARGUED` Parameterize the upper S-divider arm by $(u,w)=(1+\cos\theta,\sin\theta)/4$ for $0\le\theta\le\pi$. The chart $z=(e^{i\theta}-1)/2$ gives planar length $d\ell_P=d\theta/4$. In the round base of radius $r$, stereographic projection gives $d\ell_B=2r|dz|/(1+|z|^2)$. The exact conversion and increasing longitude on the small circle are

$$
\frac{d\ell_B}{d\ell_P}=\frac{8r}{3-\cos\theta},
\qquad \varphi(\theta)=2\arctan\!\left(\sqrt2\tan\frac{\theta}{2}\right),
$$

with $\varphi(\pi)=\pi$ by continuity. The multiplier decreases from $4r$ to $2r$. The unit $S^3$ submersion uses $r=1/2$. A constant round speed makes $\varphi$ linear in clock time. At a positive constant planar speed $v_P$ the round speed is $V(\theta)=8rv_P/(3-\cos\theta)$.

Use the proper-time functional in the static product metric $-dt^2+g_B$, where $g_B$ is the round spatial metric and the speed of light is $1$. Let the small-circle traveller keep constant planar speed with round speed below $1$. Choose the shorter geodesic between the same endpoints and let its traveller arrive at the same coordinate time $T$ using constant round speed. Write $L_a,L_g$ for the two round lengths. The small-circle mean speed is $L_a/T$ and $L_g<L_a$. For $g(v)=\sqrt{1-v^2}$, concavity and strict decrease give

$$
\tau_a/T=\mathbb E g(V)\le g(L_a/T)<g(L_g/T)=\tau_g/T.
$$

For a symmetric planar interval $[\theta_0-\eta,\theta_0+\eta]$ inside the open arm put $\omega=4v_P$, $V_0=V(\theta_0)<1$ and $C=r\varphi'(\theta_0)^3/(6\sqrt2)$. Then $T=2\eta/\omega$ and $L_a-L_g=C\eta^3+O(\eta^5)$ by the subarc formula. Averaging uniformly in $\theta$ gives $\operatorname{Var}V=V'(\theta_0)^2\eta^2/3+O(\eta^4)$. Expand $g$ about the mean speed, using $g'=-v/\sqrt{1-v^2}$ and $g''=-(1-v^2)^{-3/2}$. The symmetric interval gives even averaged expansions, so for fixed $V_0<1$,

$$
\tau_g-\tau_a
=\left(\frac{V_0C}{\sqrt{1-V_0^2}}
+\frac{V'(\theta_0)^2}{3\omega(1-V_0^2)^{3/2}}\right)\eta^3+O(\eta^5).
$$

The first summand comes from the geodesic length saving. The second comes from the variation in round speed induced by the planar preparation.

The two contributions also split at finite arc size. Set $\mu=L_a/T$, $v_g=L_g/T$, $\Delta=L_a-L_g$, $\sigma^2=\operatorname{Var}V$, and $m=\min V$, $M=\max V$. Then

$$
\tau_g-\tau_a=\Delta\,\frac{\mu+v_g}{g(\mu)+g(v_g)}+D,\qquad
\frac{T\sigma^2}{2(1-m^2)^{3/2}}\le D\le\frac{T\sigma^2}{2(1-M^2)^{3/2}} .
$$

Here $D=T[g(\mu)-\mathbb E g(V)]$. Taylor's formula with integral remainder about $\mu$ bounds the concavity loss using the minimum and maximum of $-g''$ on $[m,M]$. On a finite interval $[\theta_a,\theta_b]$ the second moment follows from $\bigl(\sin\theta/(3-\cos\theta)\bigr)'=8/(3-\cos\theta)^2-3/(3-\cos\theta)$. Both contributions are positive on the open arm.

### Native gate words and the planar clock {#ou-taiji-gate-planar-clock-details}

`ARGUED` Use the directed Hopf quotient $\pi_i(q)=qi\bar q$ and the 64 bilateral gates $H(q)=aq\bar b$, where the left and right spinors are independently chosen from the eight trigrams. For a fixed gate word the same form holds with the corresponding ordered products $a,b$. The output of the Hopf quotient is $\operatorname{Ad}_a(q\bar b i b\bar q)$. It is constant on each right fibre $qS^1_i$ exactly when $\bar b i b=\epsilon i$, $\epsilon=\pm1$. The descended map is $G(N)=\epsilon\operatorname{Ad}_a N$ and preserves round lengths. For the connection $A_i=\langle i,q^{-1}dq\rangle$ the word satisfies $H^*A_i=\epsilon A_i$. A transported horizontal loop has its phase multiplied by $\epsilon$ modulo $2\pi$. [Native bilateral gates, §38.18.3](https://github.com/the-omega-institute/trureturing-books/blob/5dece6a073cb842917b01ebe3283a73e0125280c/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)

The eight trigram actions are the two nontrivial cosets of the diagonal subgroup $V_4$ in $A_4$. A right two-factor product lies in $V_4$ exactly when its cosets are different. Each of the four diagonal actions has eight ordered realizations. No single native gate descends to the fixed-axis quotient. Of 4096 ordered two-step words, 2048 descend, split equally between $\epsilon=+1$ and $\epsilon=-1$. [Same-fibre gate-depth experiment](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7292753389)

Let $P=-i$ be the pole at infinity of the unit planar chart, with $z=0$ lifted to $q=1$. From the stereographic metric, $d\ell_B=2r(1-P\cdot N)d\ell_P$. For a descended word the planar rate at corresponding path points is multiplied by $(1-P\cdot N)/(1-(G^{-1}P)\cdot N)$ away from the chart poles. The vectors on any open Taiji small-circle arc span $\mathbb R^3$. Their differences span the circle plane, which has nonzero offset. Hence preserving the planar rate on an open arc requires and suffices for $GP=P$. For each of the 32 ordered right products that descend, exactly two elements of $V_4$ give the requisite sign of $\operatorname{Ad}_a i$, each with eight ordered left realizations. There are $512$ ordered words satisfying both conditions.

The transported pole $Q=G^{-1}P$ takes six signed coordinate values. Use the section $q=(1+jz)/\sqrt{1+|z|^2}$ and axes $(i,-j,k)$. At the two points $\tan(\theta_A/2)=2/3$ and $\tan(\theta_B/2)=1/2$, the directions are $(9,12,8)/17$ and $(2,2,1)/3$. In pole order $(+i,-i,-j,+j,+k,-k)$ the rate multipliers are

$$
u_A=(26/8,1,26/5,26/29,26/9,26/25),\qquad
u_B=(5,1,5,1,5/2,5/4).
$$

One calibrated rate at $\theta_A$ separates the six poles by at least $1/25$. The six ratios at the two points have the same minimum gap and cancel a common positive gain. If the gain is unknown and bounded below by $g_0>0$, the raw speed pairs with signatures $u,v$ form half-rays. Their sup-norm distance is $g_0|u_1v_2-u_2v_1|/\min(u_1+u_2,v_1+v_2)$. To minimize over both gains, scale them down until one equals $g_0$. Fix that gain for the signature with the larger coordinate sum, then choose the other gain so the two coordinate errors are equal and opposite. With the smaller-sum gain fixed instead, the minimum is at both gains equal to $g_0$. The closest of the six pairs comes from $+j,-k$. Its distance is $117g_0/2750$, so the sharp radius for additive error in each raw speed is $117g_0/5500$. At equality their midpoint is ambiguous.

For a fixed gate, tracking the target axis $i'=bi\bar b$ gives $\pi_{i'}(H(q))=\operatorname{Ad}_a\pi_i(q)$ and preserves the corresponding horizontal spaces. With time-dependent factors the comparison of connection readings includes $\langle\pi_i(q),a^{-1}\dot a\rangle-\langle i,b^{-1}\dot b\rangle$ from differentiating $aqb^{-1}$. A time-dependent transport comparison therefore needs the interpolating paths as well as the gate word.

### One Taiji direction report and the descended gate action {#ou-taiji-gate-action-direction-inverse-details}

`ARGUED` The two-step words descending through the fixed Hopf axis induce the 24 maps $G=\epsilon A$, with $\epsilon=\pm1$ and $A$ in the tetrahedral rotation group $A_4$. They are the three cyclic coordinate permutations followed by all choices of coordinate signs. The eight diagonal maps have 128 ordered realizations each, and the other sixteen maps have 64 each.

Fix one probe point $N$ on the Taiji upper arm for all candidate poles before reading either the phase sign or the transport pole. The sign of the phase on a calibrated closed subarc gives $\epsilon$. The planar rate profile gives $Q=G^{-1}P$, where $P=-i$ is the chart pole. For each $(\epsilon,Q)$ two maps remain. Their quotient on the output is the half-turn about $P$, since the proper tetrahedral stabilizer of a signed coordinate direction has two elements. A directed report at a chosen point $N$ has candidate separation $2\sqrt{1-(Q\cdot N)^2}$. In axes $(i,-j,k)$ the unit Taiji upper arm has $N=(x,y,z)$ with $x+z=1$ and $y=\sqrt{2xz}$. Minimizing the largest coordinate magnitude gives $2/3$, for instance at $N=(2,2,1)/3$, the second rate probe above. The resulting sharp raw Euclidean error radius for the direction report is $\sqrt5/3$.

With $Q$ alone given, the four candidates independently change the signs of the two transverse output coordinates. The worst-pole separation at $N$ is $2\min(x,y,z)$. The optimal radius is $1/2$, attained at $(1/2,1/\sqrt2,1/2)$. With just a directed report and no given clock data, the minimum separation among all 24 actions is

$$
\min\!\left(2\min(x,y,z),\sqrt{(x-y)^2+(y-z)^2+(z-x)^2}\right).
$$

The first entry comes from sign changes at the same permutation. Between distinct cyclic permutations, aligning the signs maximizes their dot product and gives the second entry. Set $a=\min(x,z)$. The first gap increases as $2a$, and the second decreases as $\sqrt{3-(1+\sqrt{2a(1-a)})^2}$. Their unique balance gives the optimal radius $a_*\approx0.282942$, where $a_*\in(0,1/2)$ solves

$$
a_*^4+2a_*^3+a_*^2-4a_*+1=0.
$$

All raw radii guarantee recovery for strict error bounds. A midpoint of closest candidates is ambiguous at equality. The reports recover the induced base map, whose ordered word realizations may have identical reports.

Ignoring the overall sign of an image identifies $G$ and $-G$. The twelve quotient actions have the same sharp single-probe radius in the raw Euclidean sign quotient. For the same permutation, flipping one coordinate up to overall sign has distance twice the smaller of that coordinate magnitude and the norm of the other two. For different permutations the best absolute dot product is again the aligned sum. A signed nonzero phase resolves the last antipodal choice. An unknown positive image gain bounded below by $g_0$ multiplies the raw error radii by $g_0$, since two unit centers $u,v$ satisfy $\|gu-hv\|^2=(g-h)^2+2gh(1-u\cdot v)\ge g_0^2\|u-v\|^2$, with equality at $g=h=g_0$.
