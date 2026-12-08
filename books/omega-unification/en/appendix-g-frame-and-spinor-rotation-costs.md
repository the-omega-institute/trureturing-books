# Rotation costs for frames and bilateral spinors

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

## Evaluating the order-three response widths {#ou-native-c3-width-evaluation}

`ARGUED` In the diagonal-axis normalizer frame put $d=(i+j+k)/\sqrt3$, $p=e^{dt}$ and $\xi=pd$. The trace-accurate width $W(p)$ is even and $\pi/3$-periodic. On $0\le t\le\pi/6$ it is
$$
W(p)=\frac{\sqrt3}{2}+\frac49\left[\cos t\cos(3t-\pi/6)-\frac{\sqrt3}{2}\right]_+ .
$$
The positive part is nonzero precisely for $0<t<t_*$ in this interval, where $t_*=\arctan(u_*/\sqrt3)$ and $u_*$ is the unique positive zero of $u^3+u^2+15u-9$. In particular $W(p)=(4+7\sqrt3)/18$ at $t=\pi/12$. [Remote-weight variational formula and projection sets](appendix-g-fixed-loop-phase-production.md#ou-native-c3-sharp-remote-weight)

To prove the formula write the projected complex values as the six aligned roots, the once-aligned values $\mathrm i\mu_6/\sqrt3$, and $\mu_6(1+2e^{-2\mathrm it}\mu_3)/3$. Conjugation or translation of $t$ by $\pi/3$ permutes the sets up to conjugation, preserving the range of $\operatorname{Im}(z^2)/2$. The six aligned values give extrema $\pm\sqrt3/4$. On the fundamental interval, the once-aligned set and the two nonidentity $\mu_3$ rotations in the last set have moment magnitude at most $1/6$, $7/18$ and $1/6$, respectively. This uses $|\operatorname{Im}(z^2)|/2\le|z|^2/2$ and the cosine of each corresponding rotation interval.

For the remaining coset, put $A=(1+4\cos 2t+4\cos4t)/9$ and $B=4(\sin2t+\sin4t)/9$. Squaring its base value gives $A-\mathrm iB$. On the interval $1/9\le A\le1$ and $0\le B<\sqrt3/2$. The three distinct moments are $-B/2$, $(\sqrt3 A+B)/4$ and $(-\sqrt3 A+B)/4$. The minimum stays $-\sqrt3/4$, and the middle expression competes for the maximum. The product-to-sum identity gives the stated positive part. For $z=\tan t>0$ its argument has the sign of $3-z^2-\sqrt3 z(5+z^2)$. Substitution $u=\sqrt3 z$ gives the strictly decreasing sign polynomial $9-15u-u^2-u^3$. Evaluation at $t=\pi/12$ gives the displayed width.

### The unrestricted width at the compatible off-waist mount

`ARGUED / CERT` For the physical example $p=i e^{d\pi/12}$, the pure-left native factor $i$ preserves the width problem, so compute in the frame $p=e^{d\pi/12}$. Write tangent disk coordinates $(x,y)$ in the orthonormal basis $(i-j)/\sqrt2,(i+j-2k)/\sqrt6$. The maximum unrestricted width is the maximum over $x^2+y^2\le2$ of the single quadratic
$$
Q(x,y)=c+\frac{U x+V y+4\sqrt3\,xy+2y^2}{9},
\qquad c=\frac{-2+3\sqrt3}{18},\quad U=3+2\sqrt3,\quad V=2+3\sqrt3 .
$$
The finite reduction is exact. The native response polynomials give $48$ distinct quadratics in $\mathbb Q(\sqrt3)[x,y]$. Six of their $2304$ ordered differences are orthogonally equivalent to $Q$. One can check equivalence by the constant, the two eigenvalue invariants of the quadratic matrix, the squared norm of the linear term and its quadratic moment against that matrix. The eigenvalues of the winning matrix are distinct. These invariants determine the absolute components of the linear term along both eigenvectors. Each remaining difference $F$ has a strict rational upper bound $56300/20736$ on the disk. For each, the certificate gives a rational $\lambda\ge0$ making the augmented matrix for $56300/20736 - F-\lambda(2-x^2-y^2)$ positive definite. Sylvester's criterion is checked in $\mathbb Q(\sqrt3)$.

Let $H=\begin{pmatrix}0&2\sqrt3\\2\sqrt3&2\end{pmatrix}$ and $\ell=(U,V)^{\mathsf T}$. For $w>1+\sqrt{13}$, completing the square gives the upper width $c+2w/9+\ell^\mathsf T(wI-H)^{-1}\ell/36$. Equality holds at $(x,y)^\mathsf T=(wI-H)^{-1}\ell/2$ if its squared norm is two. The squared norm decreases strictly from infinity to zero on this interval, since $\ell$ has nonzero component on the eigenvector of the largest eigenvalue. Thus the exact width $W_*$ uses the unique $w>1+\sqrt{13}$ satisfying
$$
8(w^2-2w-12)^2
-\bigl((w-2)U+2\sqrt3V\bigr)^2
-\bigl(2\sqrt3U+wV\bigr)^2=0 .
$$
The certificate gives $2.717104903<W_*<2.717104904$ by a rational feasible point and a rational quadratic upper certificate. Dividing the sharp remote-weight coefficients gives
$$
\frac{\text{principal-ray coefficient}}{\text{trace-accurate coefficient}}
=\frac{4+7\sqrt3}{18W_*}\approx0.329688241.
$$
These coefficients use the same axial second-order profile, which was obtained directly from the two balanced geometric paths.

### A boundary formula at any diagonal-axis mount

For any $t$, every unrestricted maximum is on the radius-$\sqrt2$ circle. Put $S=(p\xi^\mathsf T+\xi p^\mathsf T)/2$. A paired response on $p+E$ is the form of $T=g^\mathsf TSg-h^\mathsf TSh$ on $p+x$, and $\|T\|\le1$. Write its blocks on $\mathbb Rp\oplus E$ as $(c,b^\mathsf T;b,A)$, so the form is $c+2b\cdot x+x^\mathsf TAx$. At an interior stationary point $Ax=-b$ put $\mu=b\cdot x=-x^\mathsf TAx$ and $r=\|x\|$. The value is $c+\mu\le1$ if $\mu\le0$. If $\mu>0$, compress $I-T\succeq0$ to $p,x$ to get $\mu^2\le(1-c)(r^2+\mu)$. Since $\mu\le r^2$, the value is at most $1+r^2\mu/(r^2+\mu)\le1+r^2/2<2$ in the interior.

On the boundary use $p+x=(1+i-j)p$. The two pure-left words $(-1+i-j\pm k)/2$ give responses $\mp 3\sqrt3/4$, independently of $t$. Their difference gives the uniform lower bound $3\sqrt3/2>2$. For a uniform upper bound let $v_\pm=(p\pm\xi)/\sqrt2$. The paired form is bounded above as an operator by $(P_{g^{-1}v_+}+P_{h^{-1}v_-})/2$, with $P_v=vv^\mathsf T$. Now $v_+=e^{d(t+\pi/4)}$ and $v_-=-v_+d$. The complex projection set at $t+\pi/4$ gives $|v_-\cdot g v_+|\le(4+\sqrt3)/6$ for every $g$. The maximum eigenvalue of the projector sum is $1+|v_-\cdot h g^{-1}v_+|$. Since $\|p+x\|^2\le3$, the unrestricted width is at most $(10+\sqrt3)/4$.

For exact evaluation at a given mount, the boundary turns each paired response into $A_0+B_0\cos\theta+C_0\sin\theta+D_0\cos2\theta+E_0\sin2\theta$. Its stationary angles away from $\pi$ are given by the real roots of
$$
-2B_0u(1+u^2)+C_0(1-u^4)-8D_0u(1-u^2)
+2E_0(1-6u^2+u^4)=0,\qquad u=\tan(\theta/2).
$$
Check $\pi$ separately and use any point for a constant response. The six signed stabilizer elements $\pm H$ fix the response under left multiplication of a word, so there are at most $48$ distinct response forms for every $t$. The unrestricted width is the largest of the resulting finite candidate values. Quaternion conjugation reverses $t$ and the sign of the response, and native left multiplication by $e^{d\pi/3}$ preserves the problem while translating $t$ by $\pi/3$. Thus the same fundamental interval applies to both widths.

### The global maximum over diagonal-axis mounts

`ARGUED / CERT` The unrestricted width has its unique maximum on the fundamental interval at $t=\pi/6$. In the radius-$\sqrt2$ disk, one attaining ordered difference at that mount is orthogonally equivalent to
$$
Q_0(x,y)=\frac{\sqrt3}{6}+\frac{2\sqrt2}{3}y+\frac{-\sqrt3 x^2-2xy+\sqrt3 y^2}{3}.
$$
The exact global width is
$$
\frac{\sqrt3}{6}+2w+\frac{2(w+\sqrt3/3)}{9(w^2-4/9)},\qquad
(w^2-4/9)^2-\frac{(w+\sqrt3/3)^2+1/9}{9}=0,\quad w>2/3.
$$
This is the unique admissible root by the same secular norm equation. The eigenvalues of the quadratic matrix are $\pm2/3$, and the linear term has nonzero component on its top eigenvector. The width lies in $(2.9189013,2.91890133)$.

The two words of one attaining pair are $[(1+i-j+k)/2,1]$ and $[(1+i+j+k)/2,j]$, where $[a,b]$ means left multiplication by $a$ and right multiplication by $\bar b$. In a fixed absolute tangent basis, at $t=\pi/6+z$ this response has the constant of $Q_0$, its linear part multiplied by $\cos z$, and its quadratic part multiplied by $\cos(2z)$. This follows by Hamilton multiplication and is checked by the invariants below. For maximizing, change $(x,y)$ to $(-x,-y)$ if necessary so the linear term is nonnegative. If the quadratic term is nonnegative, both factors are at most one, and a nonzero $z$ strictly lowers the value at any point attaining the endpoint maximum. If the quadratic term is negative, the value is at most $\sqrt3/6+4/3$, below the endpoint maximum. This proves strict maximality for the branch throughout the fundamental interval.

The exact certificate selects $48$ representatives at $u=1/2$, where $u=\sqrt3\tan t$. The signed order-three stabilizer along the axis gives at most $48$ cosets under left multiplication throughout this family, so one representative of each distinct form at that parameter covers all forms at every parameter. Each response coefficient is a polynomial of degree at most four in $u$ divided by a constant times $(3+u^2)^2$. The six ordered differences with the winning invariants at $u=1$ have the same invariants as the stated word pair throughout $[0,1]$. To check this, clear the denominators of the invariants and test thirteen distinct rational parameters. Their numerators have degree at most twelve. The same check certifies the scaling by $\cos z$ and $\cos(2z)$ because $\cos(2z)=(3-u^2+6u)/(2(3+u^2))$ and $\cos^2 z=(1+\cos(2z))/2$. Distinct eigenvalues give disk equivalence from the five invariants.

For the other $2298$ differences the certificate covers $[0,1]$ by ten closed rational subintervals. At each endpoint it bounds every difference by a rational quadratic certificate of the same type used above. To extend between endpoints at distance $h$, add $42h^2/8$ to the larger endpoint bound. Indeed for fixed disk coordinates use $p+x=(1+v)e^{dt}$ with $v\perp d$ imaginary and $\|v\|\le\sqrt2$. Each derivative of $p,\xi$ in $t$ has norm one and each derivative of the input has norm at most $\sqrt3$. Product differentiation then bounds first and second $t$ derivatives of each paired response by $24$ and $96$. The change $t=\arctan(u/\sqrt3)$ gives a second $u$ derivative bound of $42$. Linear interpolation now gives the certified uniform upper bound $2.9189$ for all other pairs. A rational feasible point for a winning form exceeds $2.9189013$. This separates the six attaining pairs from all others on the entire interval.
