# Rotation Cost of Closed Gate Errors

[Calibration and clocks for native gate paths](appendix-a-native-gate-calibration-and-clocks.md)

## The residual after first-order gate errors cancel {#clock-ou-native-second-order-area}

`ARGUED` See the [transported error model](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-word-error-transport). Use the transported error vectors $z_j=H_jZ_j$ from the gate-word model. Suppose $\sum_jz_j=0$ and let $E=\sum_j|z_j|^2$. The relative error is the ordered product $\exp(\epsilon[z_m]_\times)\cdots\exp(\epsilon[z_1]_\times)$. Expanding that product and its logarithm gives

$$
\log(\widehat P P^{-1})=\epsilon^2[B]_\times+O((|\epsilon|\sqrt{mE})^3),
\qquad B=\frac12\sum_{j>i}z_j\times z_i.
$$

The remainder is uniform when $|\epsilon|\sqrt{mE}$ is sufficiently small, since $\sum_j|z_j|\le\sqrt{mE}$. With $p_0=0$ and $p_j=\sum_{i\le j}z_i$, the cancellation closes the error polygon. Its vector area is $-B$.

For $m\ge3$ the sharp bound is $|B|\le (E/4)\cot(\pi/m)$. Project the polygon perpendicular to $B$ and write its planar vertices as a periodic complex sequence $p_j$ with Fourier coefficients $\widehat p_k$. The oriented area is $(m/2)\sum_k|\widehat p_k|^2\sin(2\pi k/m)$, and the projected edge energy is $4m\sum_k|\widehat p_k|^2\sin^2(\pi k/m)$. Each nonconstant mode has area-to-energy ratio $\cot(\pi k/m)/4$. A regular planar $m$-gon attains the maximum absolute ratio. Reversing its traversal reverses the second-order rotation axis. For two cancelling error vectors the two error rotations are mutual inverses.

For the regular polygon, let $C$ rotate about its normal through $\theta=2\pi/m$ and let $A_0$ be the first edge's error rotation of angle $a=|\epsilon|\sqrt{E/m}$. Successive edge rotations are conjugates of $A_0$ by powers of $C$. Their ordered product is $(C^{-1}A_0)^m$ since $C^m=1$. The two axes are perpendicular, so its principal angle for sufficiently small $a$ is $m(\beta-\theta)$ with $\cos(\beta/2)=\cos(\pi/m)\cos(a/2)$. Expanding gives $ma^2\cot(\pi/m)/4+O_m(a^4)$. The common scalar clock retains the duration in this comparison. A frame reading retains the area direction supplied by the gate order.

## The length needed for a closed error to rotate the frame {#ou-closed-error-exact-holonomy}

`ARGUED` Consider the continuous rotation model for transported gate errors. Let $u(t)$ be the laboratory angular perturbation and $R'(t)=[u(t)]_\times R(t)$, with $R(0)=I$. Impose first-order cancellation $\int_0^1 u(t)\,dt=0$. Write $L=\int_0^1|u(t)|\,dt$ for the accumulated angle. For any prescribed terminal principal angle $0<\phi\le\pi$, the least possible $L$ is

$$
L_{\min}(\phi)=\sqrt{\phi(4\pi+\phi)}.
$$

Reparameterize by arc length so that minimizing $L$ is equivalent to minimizing the energy $\frac12\int_0^1|u|^2\,dt$. A bounded-energy sequence has weakly convergent controls and uniformly convergent rotations along a subsequence. Its integral equation and endpoint constraints pass to the limit. For a nonidentity terminal rotation, the derivatives of the joint constraints $\int u=0$ and $R(1)$ are onto. Otherwise a nonzero endpoint multiplier would give a constant vector of the form $R(t)R(1)^{-1}b$. Then $u(t)$ lies on its fixed axis and the zero integral forces $R(1)=I$.

The energy multiplier therefore has the form $u=p+R(t)w$ for constant $p,w$. Differentiating gives $u'=p\times u$. A nontrivial closed control must lie perpendicular to $p$ and complete $k$ revolutions, with $|p|=2\pi k$ and $k\ge1$. In this case

$$
R(t)=\exp(t[p]_\times)\exp(t[u(0)-p]_\times).
$$

Its terminal rotation has unfolded angle $\sqrt{L^2+4\pi^2k^2}$. To have principal angle $\phi$, the smallest unfolded angle exceeding $2\pi k$ is $2\pi k+\phi$. Minimizing over $k$ gives the bound and a one-revolution control attains it. Conjugating the solution sets the prescribed axis. This argument also bounds every piecewise constant gate-error control. The small-budget maximum angle has leading coefficient $1/(4\pi)$ in $L^2$.

The signed spinor equation $Q'=uQ/2$ has the same constraint derivative argument and rotating minimizers, now with $Q(1)=(-1)^k\exp((u(0)-p)/2)$. For signed angle $\psi=2\arccos\operatorname{Re}Q(1)\in(0,2\pi]$, the minimum length is $\sqrt{\psi(4\pi+\psi)}$. In particular, $Q(1)=-1$ first becomes possible at $L=2\pi\sqrt3$. The two signs yield identical Hopf readings on every axis, while the signed spinor comparison distinguishes them. [The native gate error model](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-word-error-transport)

For a regular polygon of $m\ge3$ equal perturbations and total length $L$, put $A=\exp(p/(2m))$ and $B=\exp(u(0)/(2m))$, where $|p|=2\pi$. The signed product telescopes to $A^m(A^{-1}B)^m$. Perpendicular axes give $\operatorname{Re}(A^{-1}B)=\cos(\pi/m)\cos(L/(2m))$. At fixed $L$, write $S=\sqrt{4\pi^2+L^2}$. The unfolded angle, measured from the full turn, is

$$
2m\arccos\!\left(\cos(\pi/m)\cos(L/(2m))\right)-2\pi
=S-2\pi-\frac{\pi^2L^2}{6Sm^2}+O_L(m^{-4}).
$$

The signed and projective principal angles use their respective branches. The correction describes the convergence of this polygon family. [Independent review and quaternion replay](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298475679)

## Closed errors on both sides of a spinor {#ou-bilateral-closed-error-length}

`ARGUED` Let $H(x)=Q_LxQ_R^{-1}$ be a signed bilateral action on the unit quaternions. In the continuous error model let $\dot Q_L=uQ_L/2$ and $\dot Q_R=vQ_R/2$ start at one, with $\int u=\int v=0$ separately. The angular velocity of $H$ is $(L_u-R_v)/2$, where $L_u,R_v$ act by multiplication. The left and right skew matrices are Frobenius-orthogonal since $\operatorname{tr}(L_uR_v)=4\operatorname{Re}(u)\operatorname{Re}(v)=0$. Their norms before dividing by two are $2|u|$ and $2|v|$. The Frobenius length of an allowed control is therefore $\int\sqrt{|u|^2+|v|^2}$.

For a prescribed signed lift let $\psi_L,\psi_R\in[0,2\pi]$ be the angles $2\arccos\operatorname{Re}Q_L,2\arccos\operatorname{Re}Q_R$, and put $f(x)=x(4\pi+x)$. The one-side closed-error law gives cost $\sqrt{f(\psi)}$. The integral triangle inequality makes the bilateral cost at least $\sqrt{f(\psi_L)+f(\psi_R)}$. Running the two one-side minimizers at constant speeds over the same interval attains it. For a signed $\mathrm{SO}(4)$ action minimize over the two simultaneous-sign lifts, which gives

$$
\min\big\{f(\psi_L)+f(\psi_R),\ f(2\pi-\psi_L)+f(2\pi-\psi_R)\big\}
$$

as the squared cost. The two entries differ by $12\pi(\psi_L+\psi_R-2\pi)$. A report recovering both projective factors allows independent sign changes and instead uses the two principal angles $\min(\psi_i,2\pi-\psi_i)$. For any such report, the two opposite signed actions have common Frobenius budget at least $\pi\sqrt5$. One action has a lift with both angles at most $\pi$, and the other must use an angle at least $\pi$ in one factor. The actions with lifts $(i,1)$ and $(-i,1)$ attain the bound. For the projective identity, reaching the signed action $-I$ costs $2\pi\sqrt3$. Prescribing the double lift $(-1,-1)$ costs $2\pi\sqrt6$ and returns to $I$ in $\mathrm{SO}(4)$.

Using the operator norm, independent conjugations align the two axes. The two orthogonal planes then rotate at rates $||u|-|v||/2$ and $(|u|+|v|)/2$ in magnitude. The minimum cost of the signed lift is $[\sqrt{f(\psi_L)}+\sqrt{f(\psi_R)}]/2$. The corresponding three sign thresholds are $\pi\sqrt5/2$, $\pi\sqrt3$, and $2\pi\sqrt3$. These costs use independently controllable angular errors and the observation contract that recovers both projective factors. [Trace, norm, and sign checks](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299639771)
