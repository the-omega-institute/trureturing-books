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

### Fixed total angular error

A bound on the sum of angular errors gives a sharp coefficient for the same closed polygon. Let $M=\sum_j|z_j|$ and retain $\sum_jz_j=0$. For $m\ge3$,
$$
 |B|\le \frac{M^2}{4m\tan(\pi/m)} .
$$
A regular planar $m$-gon attains equality. This uses the polygon's perimeter as the error budget.

To prove it, project onto the plane normal to $B$ and orient this plane so the signed area is $|B|$. The projected perimeter is at most $M$. To maximize signed area at a fixed positive perimeter, fix one vertex at the origin. The set of vertex lists with this perimeter is compact. A zero edge reduces to a polygon with fewer sides, and $\cot(\pi/m)/m$ increases with $m$. The two-side case has area zero, so induction reduces the positive maximum to nonzero edges.

Write the edges as $e_i=\ell_i u_i$ with $|u_i|=1$ and use indices modulo $m$. At the maximum the area and perimeter gradients with respect to vertex $i$ satisfy
$$
 -\tfrac12 J(e_i+e_{i-1})=\lambda(u_{i-1}-u_i),
$$
where $J$ is the planar right-angle rotation. The equation also holds at the fixed vertex by translation invariance. Scaling the polygon shows $\lambda=2A/M'>0$ for area $A$ and perimeter $M'$. Parallel adjacent directions are impossible by this equation. Taking its dot product with $u_i+u_{i-1}$ then gives $\ell_i=\ell_{i-1}$. The same equation forces all oriented turns to equal the same $\theta\in(0,\pi)$, with $\lambda=(\ell_i/2)\cot(\theta/2)$. Thus $\theta=2\pi k/m$ for some integer $k\ge1$, and $A=(M'^2/(4m))\cot(\pi k/m)$. This is largest at $k=1$. The proof applies to signed area even when the candidate polygon crosses itself.

For the finite gate word, the $k$th derivative of the relative product with respect to $\epsilon$ has operator norm at most $M^k$ by the multinomial rule and orthogonality of every factor. Under first-order cancellation Taylor's formula therefore gives
$$
 \|\widehat P P^{-1}-I-\epsilon^2[B]_\times\|\le\frac{|\epsilon|^3M^3}{6}.
$$
Consequently at fixed $m$ the largest residual over this perimeter budget has leading term $\epsilon^2 M^2/(4m\tan(\pi/m))$, with absolute error at most $|\epsilon|^3 M^3/6$. The exact edge transports preserve norm throughout this comparison.

At each fixed $m\ge3$, the regular polygon also maximizes the exact principal angle for all sufficiently small positive total budgets $\rho=|\epsilon|M$. The maximum is
$$
 2m\arccos\!\left(\cos(\pi/m)\cos(\rho/(2m))\right)-2\pi .
$$
Use the closed normalized edges $w_j=z_j/M$, with $\sum_j|w_j|=1$ and $\sum_jw_j=0$. Replacing $\epsilon$ by its absolute value amounts to changing every $w_j$ by its negative. For the relative rotation product $E_\rho$, maximize the squared norm of its principal rotation vector divided by $\rho^4$. The product Taylor estimate shows that this function converges uniformly on the compact normalized edge set to the squared vector area. It extends real analytically in the budget and the edges near the regular orbit. Indeed $\log E_\rho$ is analytic near the identity and has zero constant and first-order terms on the closed edge set. The area maximizers form a single spatial rotation orbit. The equality case above first forces the edges into the projection plane, then forces a full regular traversal.

The limiting maximum has a negative definite Hessian transverse to that orbit. First work in the plane. At a regular polygon, the constrained area Hessian is negative semidefinite. A tangent vector in its kernel satisfies the linearized area and perimeter gradient equation above with some derivative $\lambda'$. This follows because a null vector annihilates the Hessian bilinear form on the perimeter tangent space, so its Hessian covector is a multiple of the perimeter gradient. Differentiate the scalar equation $(\ell_i-\ell_{i-1})\sin\theta_i=0$. All first length variations are equal, and their sum vanishes, so each is zero. Differentiating the remaining relation $\tan(\theta_i/2)=\ell_i/(2\lambda)$ in the linearized gradient equation now gives equal first variations of all turns. Their sum vanishes because the total turn remains $2\pi$ locally. Thus the only tangent vectors in the planar kernel are infinitesimal common rotations, after fixing translation.

For a spatial variation, rotate the polygon smoothly so the area normal is fixed, then project into that plane. If $a_i$ is the first vertical variation of edge $i$, the projected perimeter along the variation is
$$
 1-\frac{t^2}{2}\sum_i a_i^2/\ell_i+o(t^2).
$$
Normalize the projected polygon to perimeter one. The spatial area equals the planar normalized area times the square of the projected perimeter. Every nonzero vertical first variation therefore adds a strictly negative term to its second derivative. With zero vertical variation, the planar Hessian argument applies. This proves the transverse Hessian bound for the area, and hence for its square since area is positive at the maximum.

The regular polygon is stationary for the exact objective at every sufficiently small budget. Cyclic index shift of the factors changes the product by conjugation, and a common spatial rotation also preserves the angle. Combining the shift with the inverse regular spatial turn fixes the regular edge list. A fixed tangent vector for this symmetry must have each of its entries obtained from its preceding entry by the regular turn. Closure removes its vertical component, and the perimeter tangent condition removes its component along the regular edges. The fixed tangent space thus consists of the common planar rotation direction. The gradient is fixed by the symmetry and orthogonal to spatial rotations, so it vanishes.

In a smooth local slice to the spatial rotation orbit the limiting Hessian is invertible. The implicit function theorem gives a unique nearby critical point for each sufficiently small $\rho$, and stationarity identifies it as the regular polygon. Compactness and uniform convergence force every exact global maximizer to approach the regular orbit as $\rho\downarrow0$. Thus every maximizer at sufficiently small budget is a spatial rotation of the regular word. The formula follows by multiplying its equal edge rotations, as in the regular polygon calculation above.

For four steps the exact optimum changes at finite angular budget. Put $\rho_0=8\arcsin(2^{-1/4})$. For $\rho_0\le\rho\le8\pi-\rho_0$, the greatest principal spatial angle among all closed four-step error words is $\pi$. Within the interior of this interval a rhombus reaches it while the regular square has a smaller principal angle, even with identical individual edge lengths.

Use the normalized chronological edge list $(u,v,-u,-v)/4$ with unit $u,v$. Write $A=c+su$, $B=c+sv$, where $c=\cos(\rho/8)$, $s=\sin(\rho/8)$, and the axes are viewed as pure unit quaternions. The signed product is $B^{-1}A^{-1}BA$. Conjugation by $A^{-1}$ rotates $v$ through angle $-\rho/4$ about $u$. Taking the scalar part of $(c-sv)(c+sA^{-1}vA)$ gives
$$
 \operatorname{Re}(B^{-1}A^{-1}BA)
     =1-2\sin^4(\rho/8)\bigl(1-(u\cdot v)^2\bigr).
$$
On the stated interval $\sin^4(\rho/8)\ge1/2$, so one can choose the rhombus angle $\gamma$ to satisfy $\sin^2\gamma=1/(2\sin^4(\rho/8))$. The scalar part vanishes and the principal angle is $\pi$. In the interior the square has a strictly negative scalar part and principal angle $2\arccos|\operatorname{Re}Q|<\pi$. At $\rho=4\pi$ the square gives the signed central value $-1$, while $\gamma=\pi/4$ gives a spatial half-turn. These closed errors preserve the norms, intended gates and assigned clock durations.

#### Opposite edges with matching lengths

The first half-turn budget is $\rho_0$ for every closed four-edge family with matching opposite lengths, even when the edge vectors are not coplanar or their adjacent lengths differ. In the entire matched-length class the signed scalar satisfies
$$
 \operatorname{Re}Q\ge 1-2\sin^4(\rho/8),\qquad 0<\rho\le8 .
$$
Equality holds only for the square, up to a common spatial rotation. Thus it is the unique maximizer of the principal angle for $0<\rho\le\rho_0$. The already constructed rhombi attain $\pi$ on the interval from $\rho_0$ to $8\pi-\rho_0$.

Write the two half-lengths as $a\ge b\ge0$, let $s=a+b=\rho/4\le2$, and put $d=a-b$. Let $u,v$ be the first two unit axes, let $c=u\cdot v$ and let $D=|a u+b v|$. The other two axes have the same pair dot product because their weighted sum is its negative. The quaternion of the first pair has transverse vector squared norm
$$
 R^2=(1-c^2)\left(\sin^2 a\sin^2 b+
       \frac{(b\sin a\cos b-a\cos a\sin b)^2}{D^2}\right).
$$
Indeed its vector part is $\sin a\cos b\,u+\cos a\sin b\,v+\sin a\sin b\,(v\times u)$. Project perpendicular to the pair sum. The linear part and the cross product are orthogonal there. The opposite pair has the same scalar component and transverse norm, with opposite axial component. Hence the full scalar is at least $1-2R^2$. The cases $b=0$ or $D=0$ reduce to inverse pairs.

Since $D^2-a^2(1-c^2)=(b+ac)^2$, one gets
$$
 R^2\le(\sin a\sin b)^2+G^2,\qquad
 G=\frac{s\sin d-d\sin s}{s+d}.
$$
For $d>0$, put $r=d/s$. The function $\operatorname{sinc}$ decreases on $[0,2]$. Using $\sin d=2\sin(d/2)\cos(d/2)$ and $d\ge2\sin(d/2)$ gives
$$
 0\le \frac{G}{\sin(d/2)}
  \le\frac{2(1-\operatorname{sinc}s)}{1+r}
  <\frac{\sqrt2\sin(s/2)}{1+r}.
$$
For the strict inequality let $x=s/2\le1$. The alternating Taylor bound gives $(1-\operatorname{sinc}(2x))/x\le 2x/3-2x^3/15+4x^5/315\le172/315$. The last polynomial increases on $[0,1]$, and $\sqrt2(172/315)<5/6\le\sin x/x$. Also $\sin(d/2)/\sin(s/2)\le6r/5$ and $(6r/5)^2\le2(1-(1+r)^{-2})$ for $0\le r\le1$. These bounds show
$$
 G^2<\sin^2(d/2)\bigl(2\sin^2(s/2)-\sin^2(d/2)\bigr).
$$
Since $\sin a\sin b=\sin^2(s/2)-\sin^2(d/2)$, this proves $R^2<\sin^4(s/2)$ when $d>0$. If $d=0$, the transverse formula gives equality only when the first two axes are perpendicular. Equality for the complete scalar additionally requires the two transverse cross products to align. With opposite pair sums this forces the opposite axes to be the negatives of the first two, giving the square. Finally $\sin 1>2^{-1/4}$ follows from the alternating Taylor lower bound of degree seven, so $\rho_0<8$ and the signed lower bound covers the full range before the first half-turn.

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
