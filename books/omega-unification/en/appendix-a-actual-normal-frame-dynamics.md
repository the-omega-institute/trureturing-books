# Actual Normal Time and Coherent Frame Dynamics

## A positive diffusive limit of the rational waist clock {#ou-waist-log-diffusion}

`MODEL` Use the actual reflection-fixed waist of the revolved arc boundary with two transverse directions. A point is the ray $q(\varphi)=[1+v(\varphi)]$, where $v(\varphi)=\cos\varphi\,i+\sin\varphi\,j$, and its body arclength coordinate is $s=f_0\varphi$, with $f_0=(\sqrt2-1)/2$. The normalized spinor is $(1+v)/\sqrt2$. For rational $\varepsilon>0$, conjugate projectively by the rational quaternion $1+\varepsilon k$ or its inverse, each with probability one half. This is a tunable rational connector on the waist and preserves its rational rays. The angular increment is $\pm\delta$ with $\delta=2\arctan\varepsilon$. Its normalized signed endpoint overlap is $(1+\cos\delta)/2=1/(1+\varepsilon^2)$, so the exact logarithmic step clock and the body arc length are

$$
\tau=\log(1+\varepsilon^2),\qquad \ell=f_0\delta.
$$

Use independent such instructions every $\tau$ units, initially with uniform direction measure. The step transfer $P_\varepsilon=(T_\delta+T_{-\delta})/2$ is symmetric stochastic and its square gives exact link reflection positivity at two-instruction block epochs of duration $2\tau$. The actual reflection fixes every waist point. For the Fourier mode $e^{im\varphi}$ the one-step multiplier is $\cos(m\delta)$. At each elapsed time $u\ge0$ the even-block transfer with $2\lfloor u/(2\tau)\rfloor$ steps converges on this mode to $e^{-2m^2u}$, since $\delta^2/\tau\to4$. Finite Fourier polynomials are dense in the uniform $L^2$ space, so contractivity extends the convergence strongly to the whole space. The limiting Markov generator is $2\partial_\varphi^2=2f_0^2\partial_s^2$, the Brownian diffusion of this clock on the actual circular waist.

A finite rational preparation approximates the same stationary law. Choose $\varepsilon_n=1/n$ and any number $M_n$ of successive rationally rotated points with $M_n\delta_n\to2\pi$, sampled uniformly. These empirical measures converge to uniform direction measure by the angular Riemann sums. The subsequent independent steps have finite rational support at every finite step count and dyadic probabilities. The circular path convergence to the diffusion follows from the bounded-increment invariance principle on the lifted real angle. The variance per elapsed time is $\delta_n^2/\tau_n\to4$, and the independent symmetric increments give the fourth-moment bound $3j^2\delta_n^4$ for a sum of $j$ increments. For piecewise linear angular interpolation this supplies tightness, together with $\delta_n\to0$, and the finite-dimensional characteristic functions are the products of the cosine multipliers. The limiting stationary diffusion has reversible Markov transitions, hence the full position future algebra has site reflection pairing $\|\mathbb E[F\mid X_0]\|^2$. The corresponding Hamiltonian is $-2\partial_\varphi^2$.

For each finite step, interpolation along the actual waist over its logarithmic time has speed $f_0\delta/\tau\sim 2f_0/\varepsilon$, which diverges in the diffusion limit. If instead the step clock is chosen to give a fixed finite arclength rate $w$, its duration is $f_0\delta/w$ and the variance per elapsed time tends to zero. The independent symmetric walk then has a constant-position continuous limit. The nontrivial diffusion has quadratic variation and fails local absolute continuity, consistently with the full-position reflection criterion.

**A joint marked positive model and the RH cosine readout.** Keep the full signed multiplicity-weighted Poisson occurrence law, aggregated to the absolute ordinate probabilities $p_\lambda$. Use a persistent mark $\lambda$ and fixed gain $\kappa>0$. On the two equal-overlap directions the common tilt $e^{-\kappa\lambda\tau}$ cancels in the normalized local transfer. A specified reversible refresh rule instead takes the local step with this probability and refreshes to uniform waist measure otherwise. Writing $\Pi$ for the uniform projection, the conditional transfer is

$$
P_{\varepsilon,\lambda}=e^{-\kappa\lambda\tau}P_\varepsilon+(1-e^{-\kappa\lambda\tau})\Pi.
$$

This is symmetric stochastic and has even-block link positivity. Its nonconstant Fourier multiplier at one instruction is $e^{-\kappa\lambda\tau}\cos(m\delta)$, so the elapsed limit of the even powers is $e^{-u(2m^2+\kappa\lambda)}$ for $m\ne0$. Conditional constants have multiplier one. Bounded convergence over the full probability law of the persistent mark gives the corresponding strongly continuous semigroup on $L^2(p_\lambda\times\text{uniform})$. It is the stationary waist diffusion with uniform refresh events of rate $\kappa\lambda$, conditional on the mark. Both the mark and the position future algebra have site reflection positivity by the conditional squared norm. The nonnegative Hamiltonian has diagonal energies $2m^2+\kappa\lambda$ on each nonconstant mode and zero on conditional constants, with its square-summable energy domain. Its real-time continuation is unitary.

For the unit-norm mode $F_m(\lambda,\varphi)=e^{im\varphi}$, $m\ne0$, the real-time coefficient is $\langle F_m,e^{-itH}F_m\rangle=e^{-i2m^2t}\sum_\lambda p_\lambda e^{-i\kappa\lambda t}$. Removing the known geometric phase gives

$$
\operatorname{Re}\left(e^{i2m^2t}\langle F_m,e^{-itH}F_m\rangle\right)=\sum_\lambda p_\lambda\cos(\kappa\lambda t).
$$

This is the exact full signed Poisson zero cosine readout used in the prime smoothing chapter, with the imported RH theorem providing the actual critical-line zero input. The proposed refresh mechanism makes explicit how a persistent zero ordinate enters the positive Euclidean generator. The waist metric and rational log-overlap clock determine its geometric part. The refresh law and its gain are dynamical inputs of this model, with the physical coupling selection still to be derived.

An exactly stationary finite rational preparation is available at instruction epochs. For $N\ge5$ set $\delta_N=2\pi/N$ and choose rational unit directions with increasing arguments $\varphi_j$ satisfying $|\varphi_j-j\delta_N|\le\min(\delta_N^4,\delta_N/10)$, with $\varphi_0=0$, $\varphi_N=2\pi$. Rational stereographic points are dense, so these choices are finite. Each edge angle $\Delta_j=\varphi_{j+1}-\varphi_j$ has rational half-angle parameter $t_j=\det(v_j,v_{j+1})/(1+v_j\cdot v_{j+1})$. Conjugation by $1+t_j k$ gives that exact rational edge, with inverse in the other direction. Its clock $\tau_j=-2\log\cos(\Delta_j/2)$ differs from the nominal $\tau_N=-2\log\cos(\delta_N/2)$ by $O(\delta_N^5)$, since $\Delta_j=\delta_N+O(\delta_N^4)$ and the derivative is $\tan(\Delta_j/2)=O(\delta_N)$. The nearest-neighbor transfer with probabilities $1/2$ is exactly stationary reversible on the finite cycle. Even blocking is exactly positive. On every word of nominal elapsed length at most $T$, the difference of accumulated actual edge times from nominal times is $O_T(\delta_N^3)$, since $\tau_N\asymp\delta_N^2$. The nominal symmetric walk converges by the bounded-increment Brownian invariance principle and $\delta_N^2/\tau_N\to4$. The angular embedding errors are uniform, and the deterministic time substitution vanishes, giving the same stationary Brownian limit under true accumulated edge clocks.

Stationarity at physical elapsed time for the pure local interpolation uses the length-biased stationary edge law, choosing the directed edge with probability proportional to its duration and age uniform on that edge. Because $\tau_j/\tau_N=1+O(\delta_N^3)$, its edge law tends to the uniform epoch law in total variation, and its position differs from the corresponding vertex by at most $O(\delta_N)$. This gives the same stationary limit. At each finite mesh the pure local interpolated path is nonconstant and locally absolutely continuous, so its full position polynomial reflection form at a physical cut violates the preceding criterion. The exact epoch positivity and the full position positivity of the Brownian limit are distinct properties. Constant angular-step finite rational cycles themselves cannot have large order. If a rational planar unit rotation has finite order $m$, then $2\cos\delta$ solves a monic integer equation $T_m(X)-2=0$ from the recurrence $T_0=2,T_1=X,T_{m+1}=XT_m-T_{m-1}$. Thus it lies in $\{-2,-1,0,1,2\}$, and rational sine excludes $\pm1$. The possible orders are $1,2,4$. The varying rational connectors above permit arbitrary resolution with exact epoch stationarity.

For each retained mark $\lambda$ replace its exact refresh probability by a rational probability within $\tau_N^2$ uniformly on the finite retained mark set, and use uniform reset on the finite cycle. The exact rational transfer is symmetric and stochastic. Coupling the step-choice uniforms makes the probability of any discrepant refresh within time $T$ at most $O_T(\tau_N)$. Taking finite normalized rational mark preparations converging to the true law yields convergence of bounded cylinder expectations by truncation and dominated convergence. Neighbor events retain their actual edge duration while refresh events are assigned the nominal duration as a separate dynamical rule. Fixed-mark refresh events converge to the Poisson process of rate $\kappa\lambda$, and time substitution does not alter fixed-time limits since a bounded shrinking interval has vanishing jump probability.

Moreover the common all-mode spectral law characterizes this refresh mechanism among rotation-equivariant symmetric Markov semigroups. If the nonconstant Fourier energies are $2m^2+\kappa\lambda$ for all $m\ne0$, equality on all characters implies that its semigroup is the heat semigroup times $e^{-\kappa\lambda u}I+(1-e^{-\kappa\lambda u})\Pi$. For a finite symmetric angular jump measure $\nu$ of total mass $M$, this common shift requires $\int(1-\cos m\theta)d\nu=\kappa\lambda$ for all nonzero $m$, so Fourier uniqueness gives $\nu=\kappa\lambda\,\text{Haar}+(M-\kappa\lambda)\delta_0$. Nonnegativity requires $M\ge\kappa\lambda$, and the atom at zero causes no change. In contrast, a first-mode readout alone also arises by adding antipodal jumps at rate $\kappa\lambda/2$, which shift only odd modes, or by replacing the conditional Brownian coefficient by $2+\kappa\lambda$, which shifts mode $m$ by $m^2\kappa\lambda$. These reversible positive models satisfy the same first-mode RH cosine with distinct higher-mode predictions.

## Rational normal transport and the accrued geometric diffusion clock {#ou-actual-normal-frame-diffusion}

`MODEL` Use the regular body band $[-L,L]\times S^{d-1}$ with $0<L<\pi/(4\sqrt2)$ and actual boundary dimension $d=2,3$. Its metric is $du^2+f(u)^2g_S$, where $f=(\sqrt2\cos(\sqrt2u)-1)/2$. Write $m=d-1$, $p(u)=f(u)^m$. In dimension three an oriented frame is an ambient $F\in SO(4)$ with $F e_0=N(u,v)$, so the other columns form an oriented tangent frame. The normal is $N=(\sin(\sqrt2u),\cos(\sqrt2u)v)$ and the covariance law of the exact normal rotor is $C(SP,SN)=SC(P,N)S^T$ under $S=\operatorname{diag}(-1,1,1,1)$.

Take $2n$ radial cell centers $u_j=-L+(j+1/2)h$, $h=L/n$. Approximate them by rational chord vertices of error $O(h^5)$ once per reflection pair, using the exact reflection of the chord slope for the opposite vertex. Use positive masses approximating $w_j=hp(u_j)$ and radial conductances approximating $c_{j+1/2}=p(u_j+h/2)/h$ by positive rationals within relative $O(h^4)$, identically under reflection. There are no radial edges beyond the reflecting cuts. In dimension three retain the angular unit sphere. Set $X_i(v)=e_i\times v$, $i=1,2,3$, and choose the six rotations by $\pm\delta$ about these axes, where $\delta=2\arctan t$, $t$ is rational positive and comparable to $h$. Each of these moves has rational coordinates and a positive rational rate approximating $1/(f(u_j)^2\delta^2)$ to relative $O(h^4)$. The radial rates are $c_{j+1/2}/w_j$ in the corresponding rows. The angular rotations preserve spherical Haar measure and have inverse partners. In dimension two the angular circle uses a single pair of rotations and the same radial weights with $m=1$. Alternatively it uses the finite rational azimuthal cycle with nominal spacing comparable to $h$.

Lift every move $x\to y$ by $F\mapsto C(N_y,N_x)F$. The inverse edge is its exact inverse and the rates are independent of the entering frame. Each rotation bijects the registered oriented tangent-frame fibers and preserves their uniform Haar measures. Together with the radial detailed balance, this gives an exact stationary reversible law, proportional to $w_j$ times spherical Haar times conditional frame Haar. From rational angular preparations all finite words have rational points and rational rotor matrices. An ordinary reflected orientation convention uses $(x,F)\mapsto(Rx,SFJ)$ with $J=\operatorname{diag}(1,-1,1,1)$, preserving determinant one and the prescribed normal column. The rotor equivariance makes this a symmetry of the lifted generator. The quotient process therefore has positive actual-reflected future cylinder pairings, equal to the squared present conditional norm. For a rational elapsed epoch $\Delta$ with $\Delta\,\sup_x(-G_{xx})\le1/2$, the self-adjoint stochastic transfer $I+\Delta G$ is nonnegative by the reversible energy estimate. Even powers are also nonnegative.

The normal rotor agrees with true metric transport along a smooth coordinate curve through second order. If $P=N(t+s)$, write $A=N'N^T-N(N')^T$. Taylor expansion for three bounded derivatives gives $B=PN^T-NP^T=sA+s^2 A'/2+O(s^3)$, $1+N\cdot P=2+O(s^2)$, $B^2=s^2 A^2+O(s^3)$. Thus

$$
C(P,N)=I+sA+\frac{s^2}{2}(A'+A^2)+O(s^3),
$$

which is precisely the second-order expansion of the solution of $Q'=AQ$ giving actual parallel transport. Use the smooth radial gauge $W=C(N(0,v),N(u,v))F$. Its normal column is $(0,v)$ and radial edges leave $W$ unchanged exactly, since their normals move on one meridian great circle. The remaining variable lies in the compact smooth space $\{(v,W):W\in SO(4),We_0=(0,v)\}$. Let $H_i(u)$ be the horizontal lift of $X_i$ in this gauge. A pair of angular graph steps acts on a smooth test as the time $\pm\delta$ flow of $H_i(u)$ up to uniform error $O(\delta^3)$. The paired angular difference therefore tends uniformly to $f^{-2}\sum_i H_i(u)^2$. The identities $\sum_i X_i\otimes X_i=I-vv^T$ and $\sum_i\nabla^S_{X_i}X_i=0$ follow by expanding the cross products: the projected derivative of $e_i\times(e_i\times v)$ is $v_i e_i-v_i^2v$. Its sum is zero. Hence the base angular operator is $\Delta_S$. In dimension two the corresponding lifted angular field in the oriented frame angle $\psi$ is $\partial_\varphi-f'\partial_\psi$.

The centered radial flux difference gives $\partial_u^2+(p'/p)\partial_u+O(h^2)$ on smooth tests. For a Neumann test $q$ at the lower cut $b=-L$, the only inward difference is $[q(b+3h/2)-q(b+h/2)]/h^2=q''(b)+(13/24)h q'''(b)+O(h^2)$. Multiplication by $p(b+h)/p(b+h/2)=1+(h/2)(p'/p)(b)+O(h^2)$ and subtraction of the target value at $b+h/2$ leaves $(h/24)q'''(b)+O(h^2)$. The upper row follows by inward reflection. Relative $O(h^4)$ rate errors and $O(h^5)$ vertex errors preserve consistency. The limiting horizontal generator is

$$
\mathcal L_H=\partial_u^2+m(f'/f)\partial_u+f^{-2}\sum_i H_i(u)^2
$$

in the radial gauge, with Neumann tests at the radial cuts. Its base projection is the actual Laplace–Beltrami generator.

For path convergence embed the compact gauge carrier by $(\sin(\pi u/(2L)),v,W)$ and use its coordinate functions as smooth Neumann tests. Their drifts are bounded by consistency and their martingale bracket rates by bounded vertex degree, rates $O(h^{-2})$ and jumps $O(h)$. For bounded stopping times, an increment of length at most $\eta$ has second moment $O(\eta+\eta^2)$ after stopping. This gives tightness by the Aldous criterion, and vanishing jumps imply continuous limits. Uniform generator consistency passes the martingale identity to each smooth Neumann test. The reflected limit is the unique solution of the radial Skorokhod equation with drift $m f'/f$ and diffusion coefficient $\sqrt2$, together with the Stratonovich angular/frame equation driven by independent Brownian motions through the smooth fields $\sqrt2 H_i(u)/f(u)$. The radial and angular Brownian cross variations are zero. The smooth angular fields are tangent to the compact gauge carrier. Lipschitz radial drift and inward reflecting regulators give pathwise uniqueness by the squared-difference inequality, and the angular equation has smooth bounded coefficients on the compact carrier. To see that the Neumann martingale problem enforces the stated reflection, tests $\epsilon^2\chi((u+L)/\epsilon)$ with $\chi'(0)=0$, $\chi''(0)=1$ give zero boundary occupation in the limit. Approximating a radial test with inward derivative one at a cut by tapering this derivative to zero over width $\epsilon$ then yields a nondecreasing regulator supported on that cut. The martingale brackets follow from product tests and give the displayed Brownian covariance. This identifies the unique reflected continuous stochastic parallel transport. The graph invariant laws converge to the actual volume measure $p(u)du\,d\sigma$ with Haar frames, and time reversal and reflection symmetry pass to the stationary limits.

The graph now supplies a true accrued clock without assigning a new elapsed duration to each step. Use the exact normal edge duration $\tau_N(x,y)=-\log(N_x\cdot N_y)$ and count $C_n(t)=\sum_{s\le t}\tau_N(X_{s-},X_s)$ along the original auxiliary metric-time jump graph. Self-loops with zero duration may be omitted. Define $a_n(x)=\sum_y G_n(x,y)\tau_N(x,y)$. The compensated clock is a martingale with bracket rate $O(h^2)$ since the clocks are $O(h^2)$ and rates $O(h^{-2})$. Its supremum on bounded auxiliary intervals tends to zero in $L^2$. The local normal expansion $2\tau_N=\|N_y-N_x\|^2+O(h^4)$ gives

$$
a(u)=\|dN\|_g^2=2+\frac{m(2f+1)^2}{2f^2}.
$$

Each interior radial move contributes $1+O(h)$ to $a_n$ and the paired angular moves contribute $m(2f+1)^2/(2f^2)+O(h)$. Thus $a_n=a+O(h)$ in interior rows and differs by a bounded amount in the two outer rows. For all starting laws, the expected auxiliary time in the outer two rows up to $T$ is $O(h(1+T))$. In fact the bounded radial test $b(u)=(L^2-u^2)/(2L)$ has inward derivative one at both cuts. Its single inward difference at either outer row is $h+O(h^2)$ and the inward rate is at least a positive constant times $h^{-2}$. The interior centered rows are bounded below. Hence $G_n b\ge c h^{-1}1_{\rm outer}-C$, and Dynkin's identity gives the occupation bound. It follows that $C_n$ converges jointly with the lifted paths to the strictly increasing continuous clock $C(t)=\int_0^t a(U_s)ds$ on every compact interval. The inverse monotone clocks converge locally and so do the reparametrized continuous limiting paths. Interpolating each finite edge along its actual inverse-Gauss arc with its prescribed duration changes the lifted state by at most $O(h)$.

The actual normal-time lifted generator is consequently $a(u)^{-1}\mathcal L_H$ and its base is $a^{-1}\Delta_g$. The stationary normal-time law has density proportional to $a(u)p(u)$ with the same Haar frame fibers. At the finite stage the stationary directed edge flux of the reversible auxiliary graph is $\mu_n(dx)G_n(x,dy)$; biasing it by $\tau_N(x,y)$ and starting at uniform age in the edge gives the stationary reversible elapsed-time suspension. Its edge-source law has density proportional to $a_n$ relative to $\mu_n$, and its age displacement tends uniformly to zero. The mass of the boundary rows is $O(h)$ and the interior densities converge to $a$. This proves the stated stationary normal-time limit. Since $a$ is even, the actual reflected quotient remains reversible and site-reflection-positive. Positivity at physical cuts of a finite locally absolutely continuous interpolant is subject to the full-position criterion above.

The local normalization is also necessary for isotropic small-jump laws timed by the same exact normal edge clock. With tangent displacements $\xi_e$ and positive weights $w_e$, the second-order tensor per expected elapsed time is $T=\sum_e w_e\xi_e\xi_e^T/(2\sum_e w_e\tau_e)$. The uniform normal expansion forces $\operatorname{Tr}((dN)^*dN\,T)\to1$ as the largest displacement tends to zero, because the higher-order errors are negligible relative to the positive quadratic denominator on the regular band. If $T=c I$ is isotropic, $c=1/a(u)$. Thus the exact scalar normal clock itself determines a width-dependent time scale. A constant global conversion cannot yield the isotropic metric diffusion coefficient on the entire varying-width body. The actual rotor path record and this derived clock give a common geometric domain for the spectral model below.

## RH energy on the actual reflected normal-time frame process {#ou-marked-normal-frame-rh}

`MODEL` Keep the accumulated normal-time horizontal diffusion of the preceding construction. Let $a(u)=\|dN\|_g^2$, $p=f^m$, and use the stationary frame law $\mu_e$ with base density proportional to $a p$ and conditional Haar frames. Its positive self-adjoint Hamiltonian is $H_0=-a^{-1}\mathcal L_H$. Let $\Pi$ denote conditional Haar averaging in the tangent-frame fibers. Horizontal transport maps the entering frame to the final frame by an isometry, with transition of the base independent of the entering frame. It preserves conditional Haar and gives $\Pi e^{-tH_0}=e^{-tH_0}\Pi$, which also holds directly in the exact rational rotor transitions. The physical reflected frame involution commutes with both operators.

Use the actual absolute Poisson ordinate law $p_\lambda$ from the full signed occurrence law and the imported RH theorem. Conditional on a persistent mark $\lambda$ and fixed gain $\kappa>0$, add a frame-Haar refresh at rate $\kappa\lambda$ per unit of the accumulated normal time, leaving the actual base path intact. The transition is exactly

$$
P_{\lambda,t}=e^{-tH_0}\big[e^{-\kappa\lambda t}I+(1-e^{-\kappa\lambda t})\Pi\big].
$$

The commutation and projection identities make this a strongly continuous symmetric Markov semigroup preserving $\mu_e$. Equivalently it follows actual stochastic parallel transport between independent Poisson frame-reset events. The direct integral over the mark law has nonnegative Hamiltonian $H_\lambda=H_0+\kappa\lambda(I-\Pi)$ and preserves the actual reflection quotient. Thus its stationary future quotient observations have site reflection pairings given by squared conditional norms.

A particular reflected geometric mode supplies an exact readout. Let $E_u$ be the unit meridian field and $h_f=f'/f$. On the frame observable $F_g(x,F)=\langle g(u)E_u(x),F e_j\rangle$, with $e_j$ a tangent column, the actual horizontal generator is evaluation of the rough connection Laplacian. In an orthonormal warped-product frame choose the spherical angular fields $E_i$ with vanishing spherical connection at the given point. Then $\nabla_{E_u}E_u=\nabla_{E_u}E_i=0$, $\nabla_{E_i}E_u=h_f E_i$ and the meridian part of $\nabla_{E_i}E_i$ is $-h_f E_u$. For $gE_u$, each angular second covariant derivative with the direction correction contributes $(h_f g'-h_f^2g)E_u$, and the radial one gives $g''E_u$. Therefore

$$
H_0 F_g
=\left\langle a^{-1}(-g''-m h_f g'+m h_f^2 g)E_u,F e_j\right\rangle.
$$

The equation and reflecting boundary data for a geometric eigenmode are

$$
-(p g')'+m p h_f^2 g=E a p g,\qquad g'(\pm L)=0 .
$$

The weighted minimization with unit mass $\int a p g^2=1$ has a minimizer by compact $H^1$ embedding, since the weights are smooth and bounded above and below on the band. Its Rayleigh value $E$ is positive, since zero form forces $g$ constant and $h_f g=0$, hence $g=0$. The lowest eigenfunction is positive and even: replacing by the absolute value preserves the form, ODE uniqueness excludes zeros of a nonnegative solution, and the Neumann initial-value uniqueness gives simplicity. Reflection of the radial coefficients then gives evenness. Choose $e_j$ flipped by the orientation convention $J$. The physical reflection sends $E_u$ to minus the reflected meridian field and also flips the carried column of $S F J$, giving an even observable. For a directly reflected individual vector instead, an odd eigenfunction gives the same evenness. Normalize $F_g$ to norm one using the conditional tangent-column Haar covariance $I/d$. Its fiber mean is zero and $H_0F_g=E F_g$.

For the positive Laplace observation $L_{\rm RH}(s)=\sum_\lambda p_\lambda e^{-s\lambda}$, the equilibrium amplitude of this mode is $e^{-Et}L_{\rm RH}(\kappa t)$. The reconstructed unitary amplitude is

$$
\left\langle F_g,e^{-itH}F_g\right\rangle
=e^{-iEt}\sum_\lambda p_\lambda e^{-i\kappa\lambda t}.
$$

Removing the determined geometric phase and taking the real part gives the exact book's full signed zero cosine $\sum_\lambda p_\lambda\cos(\kappa\lambda t)$. The mode and its eigenvalue use actual body geometry, stochastic normal transport and the accumulated clock. The chosen spectral input is the full critical-line zero law. The additional refresh rule is a physical dynamical condition whose precise selection can be tested as follows.

For a fixed mark, let a bounded nonnegative even local intensity $r_\lambda(u)$ replace the uniform rate in normal elapsed time. On the fiber-mean-zero sector the new Hamiltonian is $H_0+r_\lambda$. For the normalized eigenmode let $M_\lambda(t)=\langle F_g,\exp[-t(H_0+r_\lambda)]F_g\rangle$. If $\nu$ is its positive spectral probability measure, then at every $t>0$

$$
M_\lambda(2t)-M_\lambda(t)^2=\operatorname{Var}_{\nu}(e^{-t\xi})\ge0.
$$

Equality at just one positive $t$ forces the spectral measure to be a point, by strict injectivity of the exponential on finite nonnegative energies. Hence $F_g$ is an eigenvector of $H_0+r_\lambda$, which implies $(r_\lambda-c)F_g=0$ for a constant $c$. Haar evaluation gives conditional $|F_g|^2$ mean proportional to $g^2/d$, strictly positive across the band, so the rate is spatially constant almost everywhere. The two mark-conditional tests $M_\lambda(t)=e^{-(E+\kappa\lambda)t}$ and $M_\lambda(2t)=M_\lambda(t)^2$ at a single $t>0$ thus characterize precisely the intensity $r_\lambda=\kappa\lambda$. Conversely constant rate gives both tests. This one/two elapsed-time equality genuinely distinguishes rates per actual normal elapsed time. A constant rate per auxiliary metric Brownian time becomes proportional to $1/a(u)$ in normal time and fails the second test. More locally, for the original mode with $H_0F_g=EF_g$, define $d\eta=|F_g|^2d\mu_e$. Because $F_g$ is in the domain of the boundedly perturbed Hamiltonian, the spectral second moment is finite, and Taylor expansion by dominated convergence gives

$$
M_\lambda(2t)-M_\lambda(t)^2=t^2\operatorname{Var}_{\eta}(r_\lambda)+o(t^2).
$$

Here the variance follows from $\|(H_0+r_\lambda)F_g\|^2-(\langle F_g,(H_0+r_\lambda)F_g\rangle)^2=\operatorname{Var}_\eta(r_\lambda)$. Equal initial slopes alone leave this variance unmeasured.

There is also a one/two application criterion for the isolated refresh operation itself. Suppose the covariant refresh on a compact frame rotation group is right convolution $R_\nu b=\int U_g b\,d\nu(g)$ by a probability. This is a contraction on Haar $L^2$. If $R_\nu^2=R_\nu$, a contractive projection in a Hilbert space is orthogonal: for range vector $y$ and kernel vector $z$, contractivity gives $\|y\|\le\|y+cz\|$ for every scalar $c$, forcing orthogonality. For a range vector $b$, $\int\|b-U_g b\|^2d\nu(g)=2(\|b\|^2-\operatorname{Re}\langle b,R_\nu b\rangle)=0$. Strong continuity gives invariance under every supported translation and the closed subgroup $G_\nu$ generated by the support. Conversely every $G_\nu$-invariant vector is in the range. Hence $R_\nu$ is projection by Haar averaging on $G_\nu$, and testing continuous functions at identity identifies the measures. If its support generates the entire compact frame group, the idempotent refresh is exactly full Haar. The argument applies to finite group carriers as well. Thus the full isolated one/two refresh equality and generating support, together with the mode's one/two normal-time test, are explicit conditions selecting the marked positive dynamics.

## A positive path Gram from the actual normal clock and the RH spectrum {#ou-normal-path-rh-gram}

`MODEL` Consider actual normal-clock routes $\gamma_i$ with a common registered start and end. Let $t_i\ge0$ be the sum of their acute normal edge log clocks and $T_i$ their actual tangent isometries obtained from the metric connection. Use common calibrated tangent frames of dimension $d$. The centered full signed Poisson occurrence law of width $b>0$ assigns each signed zero ordinate $\gamma$ probability $A/(b^2+\gamma^2)$, where $A=b/Z_b(0)$ and multiplicity is included. Let $\Gamma$ denote this signed mark, $\Lambda=|\Gamma|$, $C(s)=\mathbb E e^{i\Gamma s}=\mathbb E\cos(\Gamma s)$ and $L(s)=\mathbb E e^{-s\Lambda}$. For a common positive gain $\kappa$ define

$$
K_{ij}=C(\kappa(t_j-t_i))\,\frac{\operatorname{tr}(T_i^*T_j)}{d},
\qquad
K^E_{ij}=L(\kappa(t_i+t_j))\,\frac{\operatorname{tr}(T_i^*T_j)}{d}.
$$

Both are positive semidefinite. Their exact features in the complexified Hilbert–Schmidt matrix space with squared norm $\operatorname{tr}(M^*M)/d$ are $e^{i\kappa\Gamma t_i}T_i$ and $e^{-\kappa\Lambda t_i}T_i$, integrated against the corresponding full mark laws. For a uniformly prepared common unit tangent $V$, the inner products of the transported vectors, with the same sampled mark in both observations, yield these Grams because $\mathbb E VV^T=I/d$. Composition of a marked path multiplies the elapsed factors and ordered tangent matrices. The actual simultaneous reflection carries the input and output calibrations by the same ambient isometry and preserves each normal time, leaving both kernels invariant.

For the rational actual direct/folded right join with overlaps $24/25$, $23/41$, and $552/1025$, the clocks agree at $t=\log(1025/552)$. The relative tangent rotation has cosine $1559/1577$ and in dimension three the invariant trace reading is $1565/1577$. Hence the two real-time feature distance squares are determined by the Gram entry $K_{DF}=1565/1577$, giving $\|\Phi_D-\Phi_F\|^2=24/1577$. The Euclidean feature distance square is $L(2\kappa t)\,24/1577>0$. In the rotated plane the fixed unit probe separation is $6/\sqrt{1577}$. The scalar elapsed equivalence and path-dependent frame distinction therefore coexist in an explicitly positive spectral algebra.

These kernels also connect directly to the prime smoothing in the book. Let $P_v(s)$ be the Gaussian-variance-$v$ smoothing of the two-sided prime-power weights at $\pm\log n$, and subtract its pole and gamma contributions under the convention in the composable smoothing windows, obtaining the residual $R_v(s)=-\sum_\gamma e^{-v\gamma^2/2}\cos(s\gamma)$. By the imported RH the frequencies are real. Since $(b^2+\gamma^2)^{-1}=\frac12\int_0^\infty e^{-v(b^2+\gamma^2)/2}dv$, absolute summability of the Poisson law permits integration of this combined residual and gives

$$
C(s)=-\frac{A}{2}\int_0^\infty e^{-b^2 v/2}R_v(s)\,dv .
$$

Set $s=\kappa(t_j-t_i)$ in the path Gram. This is an exact link to the same prime-power heat smoothing after the stated background removal, with the geometric transport factor unchanged. The integral is applied to the combined residual, whose absolute control follows from the zero sum and the Poisson normalization.

Both path Grams have exactly the same nullspace. For a coefficient vector $z$, group coincident elapsed times into distinct values $s$, and put $M_s=\sum_{i:t_i=s}z_i T_i$. If the real-time feature combination has squared norm zero, every positive-weight actual zero occurrence obeys $\sum_s e^{i\kappa\gamma s}M_s=0$. For different times, apply the fixed-number Landau formula at $x=\exp(\kappa|s-r|)>1$. By critical-line RH, $\sum_{0<\gamma\le Q}e^{i\kappa\gamma(s-r)}=O_x(Q)$. The positive occurrence count is asymptotic to $Q\log Q/(2\pi)$. Expanding the squared norm and averaging over these occurrences, each distinct-time cross term tends to zero, whereas the diagonal terms give $\sum_s\|M_s\|^2$. Thus every $M_s=0$. For the Euclidean feature combination, divide the equation $\sum_s e^{-\kappa\lambda s}M_s=0$ by its least-time factor and let the unbounded actual ordinate tend to infinity. This forces the least-time coefficient to vanish, and induction gives all $M_s=0$. The converse for each Gram is immediate. Their ranks are consequently the sums, over distinct clock groups, of the complex dimensions of the spans of their transport matrices. In particular the full cosine satisfies $|C(\ell)|<1$ at every nonzero real lag, since equality would force all signed phases to coincide, contradicting the fixed-number Landau mean.

A finite occurrence-height certificate uses $N_+(Q)$ and any upper bound $D_Q$ for the largest modulus of a distinct-time phase sum divided by $N_+(Q)$, for example from [the sharp-cutoff Landau estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff). If there are $j$ distinct clocks, the unweighted positive-ordinate Gram has diagonal one and off-diagonal modulus at most $D_Q$. Using the off-diagonal row-sum estimate gives

$$
z^*Kz\ \ge\ \frac{A N_+(Q)}{b^2+Q^2}\,[1-(j-1)D_Q]\sum_s\|M_s\|_{\rm HS}^2
$$

when the bracket is positive, where the Hilbert–Schmidt norms use the divided-by-$d$ squares. The inequality retains only the positive signed occurrences up to $Q$. The fixed-number estimates ensure that for every fixed distinct-time set some finite $Q$ makes the bracket positive. A separately verified least nonzero singular value of the transport-column map in each group gives the corresponding coefficient-space bound. This keeps timing separation and frame-calibration conditioning quantitative.

If the full signed zero law is truncated and renormalized, with omitted probability $\epsilon_Q$, every entry of either Gram changes by at most $2\epsilon_Q$, because the integrands have modulus at most one. Both truncated matrices remain positive semidefinite as finite feature sums. The weighted tail is $O(\log Q/Q)$ for fixed Poisson width by zero counting and partial summation. For the equal-clock direct/folded real-time example the spectral factor is exactly one on every retained zero, so normalized spectral truncation makes no change to the value $1565/1577$. The route-to-preparation map, shared calibration, and carried mark specify which of these spectral and geometric comparisons is measured.

There is a sharp leading uniform real-time separation coefficient in the original occurrence law. For $j\ge2$ distinct effective times $b_i=\kappa t_i$ of span at most a fixed $B$, let $\delta=\min_{i\ne k}|b_i-b_k|\downarrow0$, and keep $j,B$ fixed. Define $\beta(u)=(\sin(u/2)/(u/2))^2$ and $\tau(x)=(1-|x|)_+$. Then $\beta(u)=\int_{-1}^1\tau(x)e^{iux}dx$ and $0\le\beta\le1$, $u^2\beta(u)\le4$. For the unnormalized smooth zero sum $Q_H(\nu)=\sum_\gamma\beta(\gamma/H)\cos(\nu\gamma)$, the original Poisson feature Gram on distinct times obeys the positive-form inequality

$$
[C(b_i-b_k)]\succeq\frac{A}{b^2+4H^2}[Q_H(b_i-b_k)].
$$

Indeed each occurrence has weight at least $A\beta(\gamma/H)/(b^2+4H^2)$ by the displayed scalar bound. This also applies to Hilbert-valued grouped coefficients.

The even explicit formula gives an exact local prime dictionary. For $H>1/\log2$ and $\nu>1/H$ take the test $h(t)=\beta(t/H)\cos(\nu t)$. With Fourier transform $\hat h(v)=\int h(t)e^{-ivt}dt$ one has $\hat h(v)=\pi H[\tau(H(v-\nu))+\tau(H(v+\nu))]$. The test is entire and quadratically decreasing on each fixed horizontal strip, and $\hat h(0)=0$. Inserting the integral representation of the real digamma term in the explicit formula, the constant part vanishes. Its oscillatory part is $-(2\pi)^{-1}\int_0^\infty e^{-u/4}\hat h(u/2)/(1-e^{-u})\,du$. The absolute interchange is controlled by $\int |h(t)|(1+\log(2+|t|))dt<\infty$, using $1-\cos(ut/2)\le\min(2,u^2t^2/8)$ near $u=0$. Substitution in the remaining integral yields the exact formula

$$
Q_H(\nu)=2\beta(i/(2H))\cosh(\nu/2)
-\int_{-1}^1\tau(v)\frac{e^{-(\nu+v/H)/2}}{1-e^{-2(\nu+v/H)}}\,dv
-H\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}\tau(H(\log n-\nu)).
$$

On the diagonal the prime term vanishes for the indicated $H$. Stirling's formula gives the archimedean weight $\operatorname{Re}\psi(1/4+it/2)-\log\pi=\log(|t|/(2\pi))+O(t^{-2})$ at infinity, with integrable difference near zero as well. Using $\int\beta=2\pi$ in the scaled logarithmic integral gives $Q_H(0)=H\log H+O(H)$. Choose $H=(1+\eta)/\delta$ with $\eta=(\log(1/\delta))^{-1/2}$. Every off-diagonal positive lag has $\nu-1/H\ge\eta/H$, so the pole contribution is bounded on the fixed horizon, the digamma integral is $O_B(H/\eta)$, and the prime sum is $O_B(H)$ because only $n\le e^{B+1}$ contribute. The off-diagonal operator norm is $o(H\log H)$ at fixed $j,B$. Hence

$$
\lambda_{\min}[C(b_i-b_k)]\ge (A/4-o(1))\,\delta\log(1/\delta).
$$

The coefficient $A/4$ is sharp as a constant valid for every fixed finite $j$. Take equally spaced effective times and the book's cusp $C(t)=1-(A/2)|t|\log(1/|t|)+o(|t|\log(1/|t|))$. For $u_0=u_j=0$, $u_k=(-1)^k$ for $1\le k<j$, let $z_k=u_k-u_{k-1}$. This vector sums to zero, has squared norm $4j-6$, and $-\sum_{k,l}\bar z_k|k-l|z_l=2(j-1)$ by summing the cuts between successive indices. Its Rayleigh leading coefficient is $A(j-1)/(4j-6)$, tending to $A/4$ as $j$ increases. Such equally spaced positive clock differences can be realized by repeating a shrinking rational acute normal arc and its reverse at a fixed ordinary waist point. Each backtrack has identity coherent transport and exact rational-overlap total delay, so the same sharpness example exists on the actual path carrier. The bound concerns grouped transport norm, with a separate finite singular-value factor for coefficient-space conditioning as above.

For a fixed nonzero lag $\nu$, as $H$ grows the last sum contains exactly its prime-power resonance if $e^\nu$ is a prime power, and otherwise vanishes once the window isolates the lag. For actual rational normal clocks $e^{\nu}=X^{p/q}$ with reduced positive rational $X>1$ and reduced rational gain $p/q>0$. This is a prime-power integer exactly when $X$ is an integer power of a single prime whose exponent is divisible by $q$. This follows by integer prime valuations after raising to power $q$. Thus the exact multiplicative clocks carry an arithmetic resonance dictionary for the smooth observed Gram. This is the same full RH occurrence law on the specified path features.

## One and two right joins on the same actual boundary {#ou-body-two-right-joins}

`ARGUED` For four successive unit normals $N_A,N_B,N_C,N_D$, let $a,b,c$ be their three consecutive acute overlaps. If the two local normal joins are right, then $N_A\cdot N_C=ab$ and $N_B\cdot N_D=bc$. Write $N_A=aN_B+\sqrt{1-a^2}P$ and $N_D=cN_C+\sqrt{1-c^2}Q$. The local equalities make $P,Q$ unit vectors orthogonal to the middle plane $\operatorname{span}\{N_B,N_C\}$. Hence
$$
N_A\cdot N_D=abc+\sqrt{(1-a^2)(1-c^2)}\,P\cdot Q.
$$
The logarithmic normal clock adds on the whole three-leg route precisely when $P\perp Q$. The middle plane has a two-dimensional orthogonal complement for the normal sphere of the three-dimensional boundary. A two-dimensional meridian–angular section has only one complementary dimension, so two local joins there cannot satisfy this whole-route equality at nonzero leg angles.

Every triple $0<a,b,c<1$ with the full product law can be realized on the regular actual body. Choose the middle meridional normal arc from latitude $-\beta/2$ to $\beta/2$, where $\beta=\arccos b$, with fixed imaginary direction $i$. Take $P=j$ and $Q=k$. The other two legs are angular at $B,C$, so both actual joins are also orthogonal by the Gauss scales. Their first coordinates have magnitude at most $\sin(\beta/2)<1/\sqrt2$. All three legs and the acute shortcuts stay in the belt. The shortcuts that cross the waist have endpoint first coordinates of opposite signs, and the two sine interpolation coefficients on each acute arc belong to $[0,1]$. [Regular normal belt and actual right-join criterion](appendix-a-arc-body-transport.md#ou-body-normal-right-join)

Replace the first two legs by the inverse-Gauss shortcut from $A$ to $C$. The join at $C$ remains right for the actual metric because the final tangent is angular and the two normal tangents are perpendicular. Thus the two routes have the same actual endpoints, one or two right joins respectively, and common endpoint clock $\tau=-\log(abc)$. Their relative tangent fidelity loss is
$$
\delta_1=\frac{(1-a)(1-b)}{2(1+ab)}.
$$
Indeed they share the last transport from $C$ to $D$, leaving the first right triangle for the comparison. [Cosine products and ordered frames on round spinor routes](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram)

Compare the twice-folded route with the direct arc from $A$ to $D$. In the common tangent frame at $C$, its loop is a product of the two triangle loops $C\to A\to B\to C$ and $C\to D\to A\to C$. Their axes are the unit normals to the two triangle planes in the ambient four-space. The first axis is $\pm Q$. The second is perpendicular to $Q$, since its plane contains $Q$ through $N_D=cN_C+\sqrt{1-c^2}Q$. Thus the scalar part of the product of the two unit rotors is the product of their scalar parts. The Gram formula gives the corresponding fidelity
$$
1-\delta_3=\frac{(1+a)(1+b)(1+c)}{4(1+abc)}.
$$

At fixed clock, strict convexity of $x\mapsto\log(1+e^{-x})$ minimizes the numerator when $a=b=c=e^{-\tau/3}$. Thus the sharp loss is $1-\cosh^3(\tau/6)/\cosh(\tau/2)=\tau^2/12+O(\tau^4)$. For one join with product $w=abc$, minimizing the sum of the two overlaps gives the sharp loss $(1-\sqrt w)^2/[2(1+w)]=\tau^2/16+O(\tau^4)$. Under the Cayley calibration $w_\gamma=\gamma/\sqrt{\gamma^2+1/4}$ their leading losses are $1/(768\gamma^4)$ and $1/(1024\gamma^4)$, respectively. Comparing the matched one- and two-join routes directly at the balanced three-leg split gives the loss $\delta_1=1/(2304\gamma^4)+O(\gamma^{-6})$.

### Matching the actual lengths at one constant travel speed {#ou-body-equal-speed-one-two-joins}

`ARGUED` There are also one- and two-join routes with the same actual arclength. Let $r_0=(\sqrt2-1)/2$ be the waist width. Use the three-leg construction above with normal leg angles $\epsilon/r_0,\sqrt2\epsilon/10,\epsilon/(10r_0)$. The actual lengths divided by $\epsilon$ tend to $1,1/10,1/10$. The inverse-Gauss metric near the waist is $d\lambda^2/2+r(\lambda)^2d\omega^2$, where $r(\lambda)=(\sqrt2\cos\lambda-1)/2$ and $d\omega^2$ is the metric of the angular unit sphere. This gives the three limits by evaluating the differential on meridional and angular normal tangents.

For fixed endpoints $N_A,N_D$, construct a one-join route with angular final leg at its intermediate normal $N_K$. Let $w=N_A\cdot N_D$, let $M_D$ be the unit normal-sphere meridian toward increasing latitude at $N_D$, and put $f=\sqrt{1-N_{D,0}^2}$ and $\ell=N_{D,0}/f$. For a unit angular tangent $E$ at $N_D$, write $p=N_A\cdot E$ and $C_*=w-\ell N_A\cdot M_D$. In the small-angle regime $C_*>0$. For $p>0$ set
$$
z=\frac{p}{\sqrt{C_*^2+\ell^2p^2}},\qquad
\theta=\arctan z,\qquad
V=\ell zM_D+\sqrt{1-\ell^2z^2}\,E,\qquad
N_K=\cos\theta\,N_D+\sin\theta\,V.
$$
Then $N_{K,0}\cos\theta=N_{D,0}$ and $N_A\cdot V=w\tan\theta$. The first identity makes the tangent toward $D$ angular at $K$. The second gives $(N_A\cdot N_K)(N_K\cdot N_D)=w$. Hence the normal join and the actual join are both right, and the endpoint clock is the same as on the three-leg route.

Write $M=1/10$ for the first-order actual meridional displacement divided by $\epsilon$, and $U=\sqrt{101}/10$ for its angular counterpart. In the angular plane at $N_D$ choose the direction $E$ continuously so its projection onto the angular part of $N_A$ is $x/U$ of the maximum, with $1/10\le x\le1/2$. Then the right route has limiting actual lengths, divided by $\epsilon$, of $x$ and $\sqrt{M^2+U^2-x^2}$. Indeed $\theta=p+O(\epsilon^2)$, and the differential of inverse Gauss at the waist sends its angular displacement to actual length $x\epsilon+O(\epsilon^2)$. The other leg has the remaining orthogonal angular component and the meridional component. The expansions are uniform across this closed interval of $x$. The limiting two-leg sum at $x=1/10$ is $(1+\sqrt{101})/10<6/5$, and at $x=1/2$ is $(5+\sqrt{77})/10>6/5$. For sufficiently small $\epsilon>0$ the exact lengths retain these strict inequalities. Continuity in $x$ gives a one-join route with exactly the three-leg arclength.

In the static product spacetime with light speed one, traverse both routes at the same constant arclength speed $0<v_0<1$. Their coordinate and proper durations agree since their actual lengths agree. Their normal endpoint clocks agree as well. The antisymmetric transverse analyzer from the round normal sphere can be used in their common ambient tangent frame. It vanishes on the one-join route, while its magnitude on the three-leg route is $|\det(N_A,N_B,N_C,N_D)|/(2\sin d)>0$, where $d=\arccos w$. The three residual normal directions give a nonzero determinant. The clock and duration equalities therefore leave a measurable difference of actual transport. [Transverse triangle and three-leg analyzer](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram)

If the positive classical RH zero has ordinate $\gamma$, the Cayley overlap $w_\gamma$ can be imposed exactly for all sufficiently large $\gamma$. The product of the three leg cosines decreases continuously from one on a small positive interval. Choosing the unique $\epsilon$ at $w=w_\gamma$ gives the scale of order $\gamma^{-1}$ and the transverse analyzer of order $\gamma^{-2}$. This uses the zero ordinate as the input to the specified calibration. [Frozen classical RH statement](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

### A near-waist threshold for equal travel times {#ou-body-equal-speed-threshold}

`ARGUED` In the three-leg construction let the normal angles be $X\epsilon/r_0,\sqrt2M\epsilon,Y\epsilon/r_0$, where $M,X,Y>0$. The three actual lengths divided by $\epsilon$ tend to $X,M,Y$. For a competing one-join route using two shortest normal arcs, an actual right join and a normal right join require one angular tangent at the join. If the route has the same actual length, its intermediate point and both arcs stay within $O(\epsilon)$ of the waist. In the tangent-plane limit, write $U=\sqrt{X^2+Y^2}$ for the overall angular displacement in actual length units. The angular leg has length $x\in[0,U]$, and the right condition fixes the other leg length to $\sqrt{M^2+U^2-x^2}$. This follows by resolving the angular displacement into its two orthogonal components.

The largest one-join length in this limit is $\sqrt{2(M^2+U^2)}$ for $M\le U$, and $M+U$ for $M>U$. In the first case, subtracting $(M+X+Y)^2$ from the square of the maximum gives $(M-X-Y)^2-4XY$. Thus the ideal one-join lengths straddle the three-leg length when $M<(\sqrt X-\sqrt Y)^2$. The explicit angular family above and continuity then give an actual match for every sufficiently small $\epsilon>0$. When $M>(\sqrt X-\sqrt Y)^2$, the tangent maximum is strictly smaller than the three-leg length. The first-order inverse-Gauss length expansion is uniform for corners within $O(\epsilon)$, so an actual match is impossible for all sufficiently small $\epsilon>0$. This includes $M>U$, because $M+U<M+X+Y$.

At the critical triple $X=4,Y=M=1$, the tangent maximum and the three-leg sum both equal $6$. The next term gives a match even at this boundary. Use local normal coordinates $(u,y)=(N_0,(N_2,N_3))$ near the waist normal $i$. The quadratic part of the inverse-Gauss metric, evaluated on velocity $(\dot u,\dot y)$, is
$$
g_2=\tfrac12u^2\dot u^2-\tfrac{r_0}{2}u^2|\dot y|^2
    +2r_0^2u(y\cdot\dot y)\dot u+r_0^2(y\cdot\dot y)^2 .
$$
Indeed $\lambda=\arcsin u$, the component of the unit angular direction in the $j,k$ plane is $y/\sqrt{1-u^2}$, and the radius is $(\sqrt{2(1-u^2)}-1)/2$. Let $g_0$ be the constant metric part. For two endpoint coordinates $\epsilon z_i+\epsilon^3 z_{i,3}+O(\epsilon^5)$, write $d=z_2-z_1$, $d_3=z_{2,3}-z_{1,3}$. The coefficient of $\epsilon^3$ in the actual length is
$$
\frac{g_0(d,d_3)+\tfrac12\int_0^1g_2(z_1+td;d,d)\,dt}{\sqrt{g_0(d,d)}}.
$$
The sine interpolation moves the local normal coordinates by a cubic correction to their straight interpolation. Its velocity contributes only the displayed endpoint term because the leading velocity is constant.

For the alternative one-join route use the preceding exact corner formula with $E=((12+2\sqrt2)/17)j+((-3+8\sqrt2)/17)E_k$, where $E_k=(0,-N_{D,3}/f,0,N_{D,1}/f)$. This is angular at $N_D$ and gives $x=3$ in the tangent limit. Expanding the four endpoints and that corner to third order in the length formula gives the cubic coefficients $-5(1+\sqrt2)/4$ for the three-leg sum and $1037/36+223\sqrt2/12$ for the one-join sum. The latter exceeds the former by $541/18+119\sqrt2/6$. An angular setting below the tangent maximum yields a smaller actual length for small $\epsilon$. Continuity gives an exact match at this critical triple as well.

### Rational normal registration while matching lengths {#ou-body-rational-corner-registration}

`ARGUED` The corner family has a rational projective formula. Take rational lifts $A=(a_0,a)$ and $D=(d_0,d)$ of the endpoint normals, with imaginary vectors $a,d$. Choose a nonzero rational angular vector $e$ with $d\cdot e=0$. Put $B=a\cdot d$, $P=a\cdot e$, $T=e\cdot e$, $U_d=d\cdot d$, and $H=B^2T+P^2U_d$. In the small-angle matching region take $B,P>0$. A lift of the angular-final-leg corner is
$$
K=(d_0H,\ B^2T d+B P U_d e).
$$
In fact $A\cdot K=H(A\cdot D)$ and $K\cdot K=H(K\cdot D)$. These identities give $(A\cdot K)(K\cdot D)=(A\cdot D)(K\cdot K)$ and $d_0(K\cdot K)=K_0(K\cdot D)$. After normalization the first is the exact normal right-join and clock equality. The second makes the final leg angular at the corner, so the actual right join survives inverse Gauss.

The same formula applies with a real angular vector and agrees with the preceding positive small-angle corner. Since the strict length bracket is open, the three-leg construction can first use rational unit normals by choosing rational sine–cosine pairs for the outer angles and half the central angle. The actual length match then has some real angular direction with positive $P$. In a rational basis of $d^\perp$, approximate its slope by rational fractions of denominator $q$. A continued-fraction subsequence gives slope error $O(q^{-2})$ when the slope is irrational. The formula for $K$ is homogeneous of degree two in $e$. Clearing the fixed endpoint denominators yields an integer lift of height $O(q^2)$ on the subsequence. Smoothness of the short actual arclengths gives mismatch $O(q^{-2})$, while every rational normal corner preserves the two right-join conditions and the common normal clock exactly.
