# Singular Radial Spectra and Signed Spin Modes

`MODEL / ARGUED` This section proves the complete two-tip spectral statements for the three radial operators in the original accrued normal time. Their common singular domain requires no endpoint conditions; the meridian mode and the two Spin modes have separate binding and normalization proofs. The common Spin ground energy satisfies

$$
\frac18<E<\frac{1307}{8100}<T_{\rm lo}=\frac78-\frac1{\sqrt2},
\qquad T_{\rm hi}=\frac78+\frac1{\sqrt2}.
$$

Every sequence of original symmetric Neumann cuts gives strong convergence of the positive unit grounds. Their reflection-even, central-odd unit mode has the full persistent RH amplitudes, while its norm diverges uniformly at both physical tips. The proof treats domains, binding for each potential, original-band comparisons, the actual signed carrier and conditional rate tests in that order.

Use the geometry of [actual normal transport](appendix-a-actual-normal-frame-dynamics.md#ou-actual-normal-frame-diffusion), with

$$
\begin{aligned}
b_0=u_*&=\frac{\pi}{4\sqrt2},\qquad I=I^\circ=(-b_0,b_0),\qquad \rho=\sqrt2u,\\
f(u)&=\frac{\sqrt2\cos\rho-1}{2},\qquad p=f^2,\qquad D=6f^2+4f+1,\\
a&=D/p,\qquad Z=\int_I Ddu=\frac{\pi-1/2}{\sqrt2}.
\end{aligned}
$$

In the meridian part, $E,g$ refer to the meridian operator; in the Spin part, $E,g_\pm$ refer to the two Spin operators. They share $p,D$ but have different potentials and grounds. The [two-tip base completion](appendix-a-actual-normal-frame-dynamics.md#ou-global-normal-time-base) retains its independent path-law and all-start scope.

## Normal transport and the persistent RH mark {#ou-radial-rh-setting}

On a fixed regular band first take $d=2,3$ and $m=d-1$. Let $a(u)=\|dN\|_g^2$, $p=f^m$, and use the stationary frame law $\mu_e$ with base density proportional to $a p$ and conditional Haar frames. Its positive self-adjoint Hamiltonian is $H_0=-a^{-1}\mathcal L_H$; its global three-dimensional closed form is constructed below. Let $\Pi$ denote conditional Haar averaging in the tangent-frame fibers.

Horizontal transport maps the entering frame to the final frame by an isometry, with transition of the base independent of the entering frame. It preserves conditional Haar and gives $\Pi e^{-tH_0}=e^{-tH_0}\Pi$, which also holds directly in the exact rational rotor transitions. The physical reflected frame involution commutes with both operators.

Use the critical-line zeros supplied by [the imported RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis). Fix width $w>0$ and retain the original probability $A/(w^2+\gamma^2)$ for every signed ordinate occurrence $\gamma$, with $A$ normalizing the full occurrence law and every analytic multiplicity counted. Push this law forward by $\lambda=|\gamma|$ to obtain $p_\lambda$.

Conditional on a persistent mark $\lambda$ and an independently specified fixed gain $\kappa>0$, add a frame-Haar refresh at rate $\kappa\lambda$ per unit of the accumulated normal time, leaving the actual base path intact. The transition is exactly

$$
P_{\lambda,t}=e^{-tH_0}\big[e^{-\kappa\lambda t}I+(1-e^{-\kappa\lambda t})\Pi\big].
$$

The commutation and projection identities make this a strongly continuous symmetric Markov semigroup preserving $\mu_e$. Equivalently it follows actual stochastic parallel transport between independent Poisson frame-reset events. Each fiber has nonnegative Hamiltonian $H_\lambda=H_0+\kappa\lambda(I-\Pi)$; denote their full direct integral by $H_{\rm RH}$. It preserves the actual reflection quotient. Thus its stationary future quotient observations have site reflection pairings given by squared conditional norms.

The direct integral uses its maximal graph domain: $\Psi_\lambda\in\mathcal D(H_0)$ in each fiber, with $\sum_\lambda p_\lambda\|H_\lambda\Psi_\lambda\|^2<\infty$ and $\sum_\lambda p_\lambda\|\Psi_\lambda\|^2<\infty$. Each finite-mark fiber is a bounded self-adjoint perturbation and therefore has domain $\mathcal D(H_0)$.

Heat and unitary evolution use bounded spectral functions; for any vector, removing its mark tail changes the compared evolutions by at most twice that tail's vector norm. The full probability law thus suffices without mark moments. In particular a unit mode constant in the mark can belong to the Hilbert space without belonging to the direct-integral generator domain.

The full form domain also retains integrability of energy in the mark direction. Write $\mathscr H=L^2(\mu_e)$ and let $\mathcal E$ be the closed horizontal form constructed below. Then

$$
\begin{aligned}
\mathcal D(\mathfrak q_{\rm RH})=\bigg\{\Psi\in L^2(p_\lambda;\mathscr H):\;&\Psi_\lambda\in\mathcal D(\mathcal E)\quad(p_\lambda\text{-a.e.}),\\
&\sum_\lambda p_\lambda\big(\mathcal E[\Psi_\lambda]
+\kappa\lambda\|(I-\Pi)\Psi_\lambda\|^2\big)<\infty\bigg\}.
\end{aligned}
$$

This is the direct integral of nonnegative measurable fiber forms. The bounded fiber perturbation gives the displayed summand, and monotone exhaustion of finite mark sets proves closedness. Its associated operator is $H_{\rm RH}$ with the maximal graph domain above. On the signed carrier below, substitute its $L^2(\mu)$ space and horizontal form in the same domain formula.

## Connection reduction of the meridian mode {#ou-radial-meridian-reduction}

A particular reflected geometric mode supplies an exact readout. Let $E_u$ be the unit meridian field and $h_f=f'/f$. On the frame observable $F_g(x,F)=\langle g(u)E_u(x),F e_j\rangle$, with $e_j$ a tangent column, the actual horizontal generator is evaluation of the rough connection Laplacian.

In an orthonormal warped-product frame choose the spherical angular fields $E_i$ with vanishing spherical connection at the given point. Then $\nabla_{E_u}E_u=\nabla_{E_u}E_i=0$, $\nabla_{E_i}E_u=h_f E_i$ and the meridian part of $\nabla_{E_i}E_i$ is $-h_f E_u$. For $gE_u$, each angular second covariant derivative with the direction correction contributes $(h_f g'-h_f^2g)E_u$, and the radial one gives $g''E_u$. Thus $H_0F_g=F_{\mathscr H_mg}$, where $\mathscr H_mg=a^{-1}(-g''-mh_fg'+mh_f^2g)$.

The equation and reflecting boundary data for a geometric eigenmode are

$$
-(p g')'+m p h_f^2 g=E a p g,\qquad g'(\pm L)=0 .
$$

The weighted minimization with unit mass $\int a p g^2=1$ has a minimizer by compact $H^1$ embedding, since the weights are smooth and bounded above and below on the band. Its Rayleigh value $E$ is positive, since zero form forces $g$ constant and $h_f g=0$, hence $g=0$. The lowest eigenfunction is positive and even: replacing by the absolute value preserves the form, ODE uniqueness excludes zeros of a nonnegative solution, and the Neumann initial-value uniqueness gives simplicity. Reflection of the radial coefficients then gives evenness.

Choose $e_j$ flipped by the orientation convention $J$. The physical reflection sends $E_u$ to minus the reflected meridian field and also flips the carried column of $S F J$, giving an even observable. For a directly reflected individual vector instead, an odd eigenfunction gives the same evenness. Normalize $F_g$ to norm one using the conditional tangent-column Haar covariance $I/d$. Its fiber mean is zero and $H_0F_g=E F_g$.

## Shared singular forms and maximal operator domains {#ou-radial-common-domain}

From here take dimension three, $m=2$, and distinguish the open interior $I^\circ=(-u_*,u_*)$ from the [base process's closed interval](appendix-a-actual-normal-frame-dynamics.md#ou-global-normal-time-base). Put $p=f^2$, $D=ap=6f^2+4f+1$ and $V=2(f')^2$. In $\mathcal H=L^2(I^\circ,Ddu)$ define

$$
\begin{aligned}
\mathfrak q[g]&=\int_{I^\circ}(p|g'|^2+V|g|^2)du,\\
\mathcal Q=\mathcal D(\mathfrak q)&=\{g\in AC_{\rm loc}(I^\circ):\|g\|_{\mathcal H}^2+\mathfrak q[g]<\infty\}.
\end{aligned}
$$

**The singular domain shared by the three radial sectors.** We first prove the part depending on $p,D$ and a bounded real potential. It applies both to the meridian potential $V=2(f')^2$ here and to the two Spin potentials $V_\pm$ below. Their differences are bounded real multiplication operators, so their form norms are equivalent and the same cutoff and smoothing arguments give the form domain, cores and maximal operator domain. Thresholds and grounds require separate proofs for each potential. Here $H$ denotes the original expression $D^{-1}[-(pg')'+Vg]$.

At either endpoint let $r$ be inward distance. The original width gives $f=r/\sqrt2-r^2/2+O(r^3)$, $p=r^2/2-r^3/\sqrt2+O(r^4)$ and $D=1+O(r)$. Set $x(u)=\int_0^u\sqrt{D(v)}/f(v)\,dv$, $s=(pD)^{1/4}$ and $(\mathcal Ug)(x)=s(u)g(u)$. Then

$$
\mathcal U H\mathcal U^{-1}=-\partial_x^2+Q(x),\qquad Q=V/D+s_{xx}/s.
$$

The coordinate $x$ maps $I^\circ$ onto the real line and $s^2dx=Ddu$, making $\mathcal U$ unitary. Substitution of $g=y/s$ cancels the first derivative term exactly. At either end $|x|=-\sqrt2\log r+O(1)$ and $s=c r^{1/2}(1+O(r))$. The meridian potential satisfies $V=1-2\sqrt2r+O(r^2)$, giving $Q\to1+1/8=9/8$; $Q$ is smooth, real and bounded.

Fourier transformation makes $-\partial_x^2$ self-adjoint on $H^2(\mathbb R)$, and bounded real multiplication preserves self-adjointness. Cutoff and mollification are dense in $H^2$, so $C_c^\infty$ is an operator core.

If $y$ and $-y''+Qy$ are in $L^2$, bounded $Q$ gives $y''\in L^2$, and Fourier transformation gives $y\in H^2$. Hence $\mathcal D(H)=\mathcal U^{-1}H^2(\mathbb R)$: in original coordinates it requires exactly $g\in\mathcal H$, $g,pg'\in AC_{\rm loc}$ and the displayed differential expression $Hg\in\mathcal H$.

The coordinate $x$ is used only for unitary spectral analysis. For $y=\mathcal Ug$, the original finite-cut condition $g'=0$ becomes $y_x=(s_x/s)y$, rather than $y_x=0$. Every band comparison below retains the original $u$ coordinate and $g'(\pm L)=0$.

Each half-line end for bounded real $Q$ is limit point: local cutoff energy estimates make the derivatives of two square-integrable solutions square integrable on the tail. Their constant Wronskian tends to zero along a sequence tending to infinity, so it vanishes and the solutions are dependent. This excludes additional self-adjoint boundary parameters at either end.

In original coordinates $(pg')'=Vg-DHg\in L^1$, so the flux has a finite limit. A nonzero limit, integrated using $p\sim r^2/2$, gives a nonzero $r^{-1}$ leading term in $g$, contradicting square integrability. Zero flux follows automatically.

Local weighted $H^1$ completeness and Fatou prove completeness of the displayed form domain. Choose endpoint cutoffs $\chi_\epsilon$ over width $\epsilon$. On their derivative supports, $p\le C\epsilon^2$ and $|\chi_\epsilon'|\le C/\epsilon$, so the added derivative energy is at most $C\int_{r<2\epsilon}|g|^2du\to0$. All other tail energies vanish by integrability, and interior mollification proves equality with the compact-test closure.

The constant $1$ belongs to the operator domain since $H1=V/D$ is bounded. A smooth cutoff times $r^{-1/4}$ near one end also belongs to the maximal operator domain. General domain elements therefore need not have finite endpoint values.

## The meridian threshold, ground and original Neumann normalization {#ou-radial-meridian-ground}

Since $Q\to9/8$, both sufficiently distant tails have $Q\ge9/8-\epsilon$. Neumann splitting at two fixed points leaves a compact interval with only finitely many energies below $9/8-\epsilon$ and two tails with none. The min-max principle excludes essential spectrum below the threshold.

For each $k\ge0$, place normalized smooth packets $\ell^{-1/2}\chi((x-R)/\ell)e^{ikx}$ on disjoint tail intervals with $R\to\infty$, $\ell\to\infty$ and $Q\to9/8$ uniformly on their supports. Their energy residual norms tend to zero and they converge weakly to zero. These are Weyl sequences for every $9/8+k^2$, so the essential spectrum is exactly $[9/8,\infty)$ and the form embedding and resolvent are noncompact.

We prove attainment and original-band normalization directly, rather than infer eigenvector convergence from resolvents. Write $W=V/D=(1-4f-4f^2)/(1+4f+6f^2)$. It increases strictly from zero to one on the positive half-interval. The positive even band state satisfies $(pg_L')'=D(W-E_L)g_L$, with zero flux at both cuts. Integrating gives $0<E_L<W(L)$. The factor $W-E_L$ changes sign exactly once, so $pg_L'$ first decreases and then increases, remaining strictly negative for $0<u<L$. Differentiate the normalized Rayleigh identity with respect to the cut. The eigen-equation cancels the interior terms and the Neumann boundary terms give

$$
\begin{aligned}
\frac{dE_L}{dL}&=2D(L)g_L(L)^2[W(L)-E_L]>0,\\
E_L&\le\frac{\int_{-L}^L Vdu}{\int_{-L}^L Ddu}
<\frac{\int_{I^\circ}Vdu}{Z}=\frac{\pi-2}{2\pi-1}.
\end{aligned}
$$

These band eigenpairs depend smoothly on $L$: rescale to a fixed interval, use the smooth coefficients and simple lowest root, and apply the implicit function theorem to the normalized ODE. The strict comparison of constant-trial quotients uses the strict increase of $W$ with $|u|$; the global quotient $(\pi-2)/(2\pi-1)<1/4$.

Fix $0<u_0<u_*$. Band mass and $\int p|g_L'|^2\le1/4$ give a uniform local $H^1$ value bound near $u_0$. Monotonicity then gives $g_L(u)\le C_{u_0}$ for all $u_0\le u\le L$. Thus at BOTH ends $\int_{r<\epsilon,\ |u|<L}Dg_L^2du\le C\epsilon$. This is an independent two-tail tightness estimate.

Interior ODE estimates and diagonal extraction give a limit $g$ in every finite local $C^k$ and an energy limit $\bar E$. The two-tail bound retains its full mass one, with normalization $\int_{I^\circ}Dg^2du=1$; Fatou gives finite form energy, and the distributional equation with the maximal-domain identification gives $Hg=\bar E g$. Every compactly supported test eventually belongs to all the Neumann band form domains, so $\bar E\le\inf\mathfrak q/\|\cdot\|^2=E$; the resulting unit eigenvector gives the reverse inequality. Hence $\bar E=E$.

Zero energy would force both constancy and $Vg=0$, so $E>0$. The constant's global Rayleigh quotient is the displayed upper bound, but it is not an eigenfunction because $W$ is nonconstant; the bound is therefore strict. Spectrum below the threshold is discrete, so $E$ is isolated.

Taking absolute values preserves the minimum, and interior ODE uniqueness makes a nonnegative ground state strictly positive. The Wronskian of two lowest solutions is constant and vanishes at a limit-point end, proving simplicity. Even coefficients and positive unit normalization give evenness and uniqueness, so all subsequences converge to this same $g$. Local convergence and two-tail tightness also give strong $L^2(Ddu)$ convergence of the zero extensions.

The endpoint equation has an analytic regular singular point with indicial roots $\alpha=(\sqrt{9-8E}-1)/2\in((\sqrt7-1)/2,1)$ and $-1-\alpha$, giving

$$
g=c_\pm r^\alpha(1+O(r)),\qquad c_\pm>0.
$$

Substituting $g=r^\beta\sum_{n\ge0}a_nr^n$ gives the leading equation $\beta(\beta+1)=2(1-E)$. The root difference lies in $(\sqrt7,3)$ and is not an integer. The recursion's leading denominator $n(n+2\beta+1)$ is nonzero for every positive integer $n$ and grows quadratically; the remaining coefficients are analytic at zero. A geometric majorant therefore gives a positive convergence radius and two Frobenius solutions. The negative-root solution is not in $L^2$, and the positive solution cannot have zero leading coefficient. This proves the expansion and $|g'|\sim c_\pm\alpha r^{\alpha-1}$: the value vanishes while the classical derivative diverges.

The flux integral and single sign change of $W-E$ also give $g'<0$ on the positive half.

For a fixed $u_0$ close to the tip, $\sup_{u\ge u_0}g_L(u)\le g_L(u_0)\to g(u_0)$. Now let $u_0\uparrow u_*$ and reflect at the other end to obtain uniform convergence of the zero and constant extensions on the closed interval. The zero extension has a jump at each finite cut and does not belong to the global form domain.

The constant extension $\bar g_L$ has zero tail derivative and $\mathfrak q[\bar g_L]=E_L+\int_{|u|>L}Vg_L(L)^2du\to E$; its mass tends to one. Weak form convergence and convergence of form norms therefore give strong convergence in the weighted form norm.

## Strong comparisons of the original band operators {#ou-radial-neumann-operators}

Let $R_L$ restrict to $(-L,L)$ and $J_L$ extend by zero. Then $J_L$ is an isometry between the $L^2(Ddu)$ spaces, $R_L=J_L^*$ and $J_LR_L\to I$. For nonreal $z$ and any $\phi\in C_c^\infty(I^\circ)$, sufficiently large $L$ puts its support away from both cuts. Thus $R_L(H-z)\phi=(H_L-z)R_L\phi$; applying the band resolvent and extending by zero gives $J_L(H_L-z)^{-1}R_L(H-z)\phi=\phi$.

Since $C_c^\infty$ is an operator core, $(H-z)C_c^\infty$ is dense. The resolvent bound $|\operatorname{Im}z|^{-1}$ extends this identity to strong resolvent convergence for every fixed Hilbert vector. Adding the zero operator on the tail space puts the operators in a common space.

After spectral truncation, uniform approximation of continuous spectral functions gives $J_Le^{-tH_L}R_L\to e^{-tH}$ for $t\ge0$ and $J_Le^{-itH_L}R_L\to e^{-itH}$, strongly and uniformly on compact time intervals for each vector. Explicitly, compactly supported core vectors have uniformly bounded $\|H_LR_L\phi\|$, which controls their high-energy spectral tails; density and contractivity then extend the result and include $t=0$.

A fixed bounded real radial multiplier $r$ preserves the operator core and a common spectral lower bound, so the same proof gives these limits for $H_L+r$ and $H+r$. If the fixed real perturbation has a negative lower bound, add a common constant before applying the contraction estimate, then shift back. No norm-resolvent convergence is asserted.

## The actual stationary interior frame {#ou-radial-stationary-frame}

On the preceding radial gauge's compact smooth angular/frame carrier let $\nu$ be normalized spherical Haar times conditional frame Haar. Consider the actual normal $N$ and frames only over $I^\circ$. Their stationary measure is $d\mu_e=Z^{-1}Ddu\,d\nu$. On compactly supported smooth functions use the horizontal form

$$
\mathcal E(B)=\frac1Z\int\left(p|\partial_u B|^2+\sum_i|H_i(u)B|^2\right)du\,d\nu.
$$

Each $H_i$ flow preserves spherical Haar on the base and transports fibers by Haar-preserving isometries, so it has zero divergence for $\nu$. Integration by parts makes its derivative closable, and local exhaustion makes the sum form closable. The chain rule for Lipschitz truncations gives the Markov property. Radial endpoint cutoffs approximate the constant with energy $O(\epsilon)$ and vanishing mass loss, so $1$ belongs to the closed form domain with zero energy and the semigroup is conservative.

Its local generator is exactly the original $a^{-1}\mathcal L_H$. Local uniqueness of the smooth interior SDE, the [radial logarithmic nonhitting estimate](appendix-a-actual-normal-frame-dynamics.md#ou-global-normal-time-base) and compact fibers exclude finite-time explosion and identify the closed-form diffusion with actual interior stochastic transport. No tip initial frame is filled in.

Right fiber actions commute with horizontal transport and preserve the form, so its closed-form resolvents commute with those actions and their Haar average $\Pi$. The actual reflection also preserves the form and gives the same commutation; spectral calculus passes both identities to the semigroup.

For the chosen tangent column set $Tg=\sqrt{3Z}\langle gE_u,Fe_j\rangle$. Conditional Haar covariance $I_3/3$ gives $\|Tg\|_{L^2(\mu_e)}^2=\int D|g|^2du$ and $\Pi Tg=0$. The preceding pointwise connection calculation gives $H_0T\phi=TH\phi$ on the compactly supported core. Closedness extends this to $\mathcal D(H)$; applying $(H-z)^{-1}$ then proves invariance of $\operatorname{ran}T$ under both conjugate resolvents. This is a reducing sector. Thus $F_g=Tg$ is an even unit fiber-mean-zero mode of exact energy $E$. Constants in the full frame space have zero energy; $E$ is the meridian-sector minimum.

The actual probability-space band isometry is $B_LB=\sqrt{Z/Z_L}\,1_{|u|<L}B$, where $Z_L=\int_{-L}^LDdu$. It takes the normalized band mode $\sqrt{3Z_L}\langle g_LE_u,Fe_j\rangle$ exactly to $TJ_Lg_L$, so the preceding mode and operator limits retain probability normalization in this sector.

As an ambient vector field, $gE_u$ extends continuously to $K$ with zero values at both tips. The bound $|F_g|\le\sqrt{3Z}g$ makes the scalar tip limit uniform in direction, frame and gauge. In contrast, along direction $v$ the positive-tip normal tends to $(1/\sqrt2,v/\sqrt2)$; these limits disagree for different directions. A zero scalar limit selects no continuous physical tip normal or frame.

## Full RH functional calculus and domains {#ou-radial-rh-calculus}

Put $L_{\rm RH}(s)=\sum_\lambda p_\lambda e^{-s\lambda}$. This argument uses only $H_0\Phi=\varepsilon\Phi$, $\Pi\Phi=0$ and unit norm. It applies to the meridian mode just constructed, $\Phi=F_g$ and $\varepsilon=E$, and to the independently constructed Spin mode below. The constant unit section $\Psi(\lambda)=\Phi$ satisfies $H_\lambda\Phi=(\varepsilon+\kappa\lambda)\Phi$ in every finite-mark fiber. Bounded spectral calculus on the componentwise complexification gives the common formula

$$
\langle\Psi,e^{-zH_{\rm RH}}\Psi\rangle
=e^{-z\varepsilon}\sum_\lambda p_\lambda e^{-z\kappa\lambda},\qquad \operatorname{Re}z\ge0.
$$

Taking $z=t\ge0$ gives the equilibrium heat amplitude $e^{-\varepsilon t}L_{\rm RH}(\kappa t)$; taking $z=\mathrm it$, $t\in\mathbb R$, gives the reconstructed unitary amplitude. Removing the geometric phase from the latter and taking the real part gives the exact full signed zero cosine. The spectral complex unit differs from a quaternion reference unit. Geometry determines the mode and $\varepsilon$; the full zero law supplies the spectral input, while the refresh law and independent gain remain specified dynamical conditions.

For a general vector in the reducing sector times the mark space, first retain finitely many marks and apply the original-band strong heat/unitary limits on fixed vectors, then remove the cutoff with the tail vector-norm bound. Evolution norms are at most one, so fixed-mark squared errors admit dominated integration, including compact-time uniform limits.

For a constant unit section, omitting probability $\epsilon_Q$ gives squared-norm error $\epsilon_Q$, unnormalized amplitude error at most $\epsilon_Q$ and normalized cutoff error at most $2\epsilon_Q$, uniformly in time and bandwidth. Thus $E_L\to E$ and strong normalized-mode convergence give the band amplitude limit, jointly with arbitrary mark removal. This does not infer a full frame-operator limit from scalar amplitudes.

The [dyadic-shell calculation for the original occurrence law](appendix-a-actual-normal-frame-dynamics.md#ou-normal-path-rh-gram) gives an untilted first-moment contribution $\gtrsim\log R$ per shell, so the actual $\int\lambda\,dp_\lambda=\infty$. For any such mode the section's form energy is $\int(\varepsilon+\kappa\lambda)dp_\lambda=\infty$. It lies outside the full direct-integral form and operator domains while remaining a legitimate unit $L^2$ vector for the bounded heat/unitary functions above. No zero-time derivative, finite moment or Taylor assertion is made for the full mixture.

## The meridian rate test at a fixed mark {#ou-radial-meridian-rate}

For a fixed mark, let a bounded nonnegative even local intensity $r_\lambda(u)$ replace the uniform rate in normal elapsed time. On the fiber-mean-zero sector the new Hamiltonian is $H_0+r_\lambda$. For the normalized eigenmode let $M_\lambda(t)=\langle F_g,\exp[-t(H_0+r_\lambda)]F_g\rangle$. If $\nu$ is its positive spectral probability measure, then at every $t>0$ $M_\lambda(2t)-M_\lambda(t)^2=\operatorname{Var}_{\nu}(e^{-t\xi})\ge0.$

Equality at just one positive $t$ forces the spectral measure to be a point, by strict injectivity of the exponential on finite nonnegative energies. Hence $F_g$ is an eigenvector of $H_0+r_\lambda$, which implies $(r_\lambda-c)F_g=0$ for a constant $c$. Globally the radial probability after Haar evaluation is exactly $d\eta=Dg^2du$, strictly positive throughout the open interior; on a band use its corresponding normalized version.

Thus the two mark-conditional tests $M_\lambda(t)=e^{-(E+\kappa\lambda)t}$ and $M_\lambda(2t)=M_\lambda(t)^2$ at one $t>0$ characterize $r_\lambda=\kappa\lambda$ almost everywhere in the interior, and the converse holds. Tips have no stationary mass and the mode is zero there, so the test imposes no tip values. A positive constant rate per auxiliary metric Brownian time becomes proportional to $1/a(u)$ in normal time, is nonconstant in the interior and fails the second test.

More locally, $F_g\in\mathcal D(H_0+r_\lambda)$ makes the spectral second moment finite. The bound $|e^{-tx}-1+tx|\le t^2x^2/2$ and dominated Taylor expansion give $M_\lambda(2t)-M_\lambda(t)^2=t^2\operatorname{Var}_{\eta}(r_\lambda)+o(t^2)$. Bounded measurable $r_\lambda$ suffices; no derivative of the rate is needed.

Here the variance follows from $\|(H_0+r_\lambda)F_g\|^2-(\langle F_g,(H_0+r_\lambda)F_g\rangle)^2=\operatorname{Var}_\eta(r_\lambda)$. Equal initial slopes alone leave this variance unmeasured.

These equality tests condition on the complete persistent-mark state. Even when every fiber has calibrated constant rate $\kappa\lambda$, a nondegenerate mark mixture still has spectral spread over $E+\kappa\lambda$ and generally gives a strictly positive gap at positive time. The full law may also lack the second moment required for the expansion. Unconditional mixed zero variance therefore cannot characterize the spatial rate. This stationary meridian result does not transfer ground states to the coherent Spin sectors, provide all-start physical tip frames or select a physical RH gain, coupling or first/second orthogonal equivalence.

## One and two applications of the isolated Haar operation {#ou-radial-haar-operation}

There is also a one/two application criterion for the isolated refresh operation itself. Suppose the covariant refresh on a compact frame rotation group is right convolution $R_\nu b=\int U_g b\,d\nu(g)$ by a probability. This is a contraction on Haar $L^2$. If $R_\nu^2=R_\nu$, a contractive projection in a Hilbert space is orthogonal: for range vector $y$ and kernel vector $z$, contractivity gives $\|y\|\le\|y+cz\|$ for every scalar $c$, forcing orthogonality.

For a range vector $b$, $\int\|b-U_g b\|^2d\nu(g)=2(\|b\|^2-\operatorname{Re}\langle b,R_\nu b\rangle)=0$. Strong continuity gives invariance under every supported translation and the closed subgroup $G_\nu$ generated by the support.

Conversely every $G_\nu$-invariant vector is in the range. Hence $R_\nu$ is projection by Haar averaging on $G_\nu$, and testing continuous functions at identity identifies the measures. If its support generates the entire compact frame group, the idempotent refresh is exactly full Haar. The argument applies to finite group carriers as well. Thus the full isolated one/two refresh equality and generating support, together with the mode's one/two normal-time test, are explicit conditions selecting the marked positive dynamics.

## Original coefficients of the signed Spin reduction {#ou-radial-spin-setting}

Put $b_0=\pi/(4\sqrt2)$ and $I=(-b_0,b_0)$, retaining $\rho=\sqrt2u$, $N=\sin\rho+v\cos\rho$, $f=(\sqrt2\cos\rho-1)/2$, $p=f^2$ and $D=af^2=6f^2+4f+1$. The normal clock speed remains $a=2+2\cos^2\rho/f^2$. With $S_v=\exp[(\pi/2-\rho)v/2]$ we have $S_v^2=N$; every registered signed frame pair is uniquely $(A,B)=(S_vq,\bar qS_v)$.

The orientation-corrected reflection $(A,B)\mapsto(\bar B i,i\bar A)$ is the gauge involution $\mathcal R(u,v,q)=(-u,v,-vqi)$.

The normal-plane rotor differential equation $dA=(dN\bar N/2)A$ gives $dq=b(v\times dv)q$, $b=(1-\sin\rho)/2$. Let $X_i=e_i\times v$ and $Y_i=e_i-v_i v$ for the three unit coordinate directions. The horizontal fields are $H_i=(X_i,bY_iq)$. The identities $\sum_i X_i(Y_i)=0$, $\sum_iY_i^2=-2$, $vY_i=-X_i$, $\sum_i X_i^2(v)=-2v$ and $\sum_iX_iY_i=2v$ (the last sum uses quaternion multiplication) give

$$
\sum_iH_i^2 q=-2b^2 q,\qquad
\sum_iH_i^2(vq)=-2(1-b)^2vq.
$$

The two orthogonal radial sectors have the original differential expressions in $\mathcal H=L^2(I,Ddu)$

$$
H_\pm g=D^{-1}[-(pg')'+V_\pm g],\qquad
V_\pm=\frac{(1\pm\sin\rho)^2}{2}.
$$

## Spin domains and the two tip thresholds {#ou-radial-spin-domain}

Apply the [shared domain proof](#ou-radial-common-domain) with $V=V_\pm$. The closed forms $\mathfrak q_\pm[g]=\int_I(p|g'|^2+V_\pm|g|^2)du$ share the maximal finite-energy domain $\mathcal Q$ defined above. That proof gives the $C_c^\infty(I)$ form and operator cores, two limit-point ends, the unique maximal self-adjoint domain $\{g\in\mathcal H:g,pg'\in AC_{\rm loc},\ H_\pm g\in\mathcal H\}$ and automatic zero flux, without endpoint conditions or atoms.

At either tip $p=d^2/2+O(d^3)$, $D=1+O(d)$ and $s_{xx}/s\to1/8$. For $H_-$ the right and left potential limits are $3/4-1/\sqrt2$ and $3/4+1/\sqrt2$. Their escape thresholds are consequently $T_{\rm lo}=7/8-1/\sqrt2$ and $T_{\rm hi}=7/8+1/\sqrt2$; reflection exchanges both operators and thresholds. The preceding tail splitting and Weyl packet proof applies separately at each end, giving essential bottom exactly $T_{\rm lo}$ and a noncompact global form embedding.

## Strict binding and positive unit Spin grounds {#ou-radial-spin-ground}

Write $J(u)=\int_0^u f(v)^{-1}dv$. The identities $f'=-\sin\rho$, $f''=-(2f+1)$ and $(f')^2=1/2-2f-2f^2$ give, for $w=f^\alpha e^{\beta J}$,

$$
\begin{aligned}
\frac{DH_-w}{w}&=\frac34-\frac{\alpha(\alpha+1)}2-\beta^2\\
&\quad+(2\alpha^2+3\alpha-1)f+(2\alpha^2+4\alpha-1)f^2\\
&\quad+[1-(2\alpha+1)\beta]f'.
\end{aligned}
$$

Take $\alpha=2/5$, $\beta=5/9$ and $C=1307/8100$. Then $H_-w/w=C-(254f/2025+13f^2/270)/D<C$.

The endpoint powers are $2/5\mp5\sqrt2/9$, both greater than $-1/2$; hence $w\in\mathcal Q$ and $pww'\to0$. Integration gives the strict Rayleigh bound $E<C<T_{\rm lo}$. The last comparison is $11561/16200>1/\sqrt2$, verified by $2(11561)^2>16200^2$. This is a sufficient upper bound; the exact specification of $E$ is $\min_{\|g\|_{\mathcal H}=1}\mathfrak q_\pm[g]$.

The strict gap gives actual attainment. Choose $E<\zeta<T_{\rm lo}$. The preceding tail splitting and interior compact embedding make the spectral subspace for $[0,\zeta]$ finite-dimensional, and the definition of the bottom makes it nonzero. The operator restricted to this finite-dimensional space has lowest eigenvalue $E$. The same finite-dimensionality excludes distinct spectral points accumulating at $E$, proving isolation.

Absolute value preserves the form, interior ODE uniqueness excludes zeros of a nonzero nonnegative minimizer, and uniqueness of the $L^2$ solution at a limit-point end gives simplicity in each scalar sector.

Choose positive phases with $\int_I Dg_\pm^2du=1$; reflection gives $g_+(u)=g_-(-u)$.

Taking $\alpha=\beta=1/2$ in the same identity gives a positive comparison function $w_0$ with $(DH_-w_0)/w_0=D/8+(D-1)/8$. For a compactly supported test $h$, expanding the derivative and integrating by parts gives

$$
\mathfrak q_-[h]=\int_I p w_0^2\left|\left(\frac h{w_0}\right)'\right|^2du
+\int_I\frac{H_-w_0}{w_0}D|h|^2du.
$$

The first term is nonnegative. Form-core density therefore gives $\mathfrak q_-[h]\ge\|h\|^2/8+\int_I(D-1)|h|^2du/8$. Since $D>1$ in the interior, the attained ground satisfies $1/8<E<C$. These minima belong to the two specified radial sectors.

## Two-tail tightness for every original Neumann exhaustion {#ou-radial-spin-neumann}

On $(-L,L)$ retain $g'(\pm L)=0$. Smooth positive weights and compact $H^1$ embedding give unit grounds $g_{\pm,L}$; the scalar ODE gives positivity and simplicity, and reflection gives their common energy $E_L$. For a tail function on inward distances $d\in[\epsilon,\delta]$ with $h(\delta)=0$, its value at the original outer cut is arbitrary. The exact identity is

$$
\begin{aligned}
\int_\epsilon^\delta d^2|h'|^2\,dd
&=\int_\epsilon^\delta|dh'+h/2|^2\,dd\\
&\quad+\frac14\int_\epsilon^\delta|h|^2\,dd+\frac\epsilon2|h(\epsilon)|^2.
\end{aligned}
$$

The nonnegative cut term gives $\mathfrak q_{\pm,L}[h]\ge(T_{\rm tip}-o_\delta(1))\|h\|^2$ uniformly over the moving cut, retaining the original Neumann family.

Use the preceding $x$ coordinate just to place an interior and two tail cutoffs with squared sum one and $\sum|\partial_x\chi|^2\le C_0/R^2$, the interior supported on $|x|\le2R$. The IMS error is $\int p\sum|\chi'|^2|g_L|^2\le C_0/R^2$. The interior has global lower bound $E$ and the tails have $T_{\rm lo}-o_R(1)$, yielding

$$
E_L\ge E+(T_{\rm lo}-E-o_R(1))\sum_{\rm tails}\|\chi g_L\|^2-C_0/R^2.
$$

Restriction of the global ground is an admissible Neumann-form trial, so $\limsup E_L\le E$. First let $L\to b_0$ and then $R\to\infty$ in this inequality. It gives $E_L\to E$ and a limiting upper bound $C_0/[R^2(T_{\rm lo}-E-o_R(1))]\to0$ for the mass in both tails.

Local energy bounds and the ODE give subsequential local $C^1$ convergence; two-tail tightness retains norm one, and maximal-domain identification makes the limit a positive ground of energy $E$. Simplicity and the positive phase identify every subsequence. Thus $J_Lg_{\pm,L}\to g_\pm$ strongly in $L^2(Ddu)$ and locally in $C^1$ along EVERY sequence $L\to b_0$, without monotonicity of the cuts or energies.

Here $J_L$ is literal zero extension and $R_L=J_L^*$ literal restriction. The preceding [original-band operator comparison](#ou-radial-neumann-operators) uses a common operator core and applies to these two bounded potential differences. It gives generalized strong resolvent, heat and unitary limits on fixed vectors, uniformly on compact time intervals; any fixed bounded real radial perturbation preserves the same proof. Zero extension compares Hilbert vectors and generally does not map into the global form domain. No norm-resolvent claim is made.

## Spin tip powers {#ou-radial-spin-tips}

The indicial equation is $\alpha(\alpha+1)=2(V_{\rm tip}-E)$. Its unique integrable branch gives

$$
\begin{aligned}
g_-(b_0-d)&=c_Rd^{-1/2+\sqrt{2(T_{\rm lo}-E)}}(1+O(d)),\\
g_-(-b_0+d)&=c_Ld^{-1/2+\sqrt{2(T_{\rm hi}-E)}}(1+O(d)).
\end{aligned}
$$

Here $c_R,c_L>0$. The low-tip power lies in $(-1/2,0)$ and the opposite power exceeds one; the two root differences lie in $(0,1)$ and $(3,4)$, respectively. Thus the preceding analytic Frobenius recursion is nonresonant, the other branch is not integrable, and positivity makes the nonzero leading coefficient positive. Reflection exchanges the tips for $g_+$.

Each ground diverges at its preferred tip and vanishes at the other, while $p(g_-^2+g_+^2)$ is bounded and tends to zero at both tips.

## The actual signed carrier and unit mode {#ou-radial-spin-carrier}

The actual carrier is $X=I\times S^2\times\operatorname{Spin}(3)$, retaining central sign. With normalized spherical and signed Haar measures its stationary law is $\mu=Ddu\,d\sigma\,d\mathrm{Haar}/Z$, $Z=(\pi-1/2)/\sqrt2$. Use the preceding horizontal form $\mathcal E$ for these fields: $X_i$ preserves spherical measure and left translation by $bY_iq$ preserves signed Haar, so the fields have zero divergence. The distributional derivative, contraction chain rule and radial nonhitting arguments therefore give the conservative stationary interior transport.

Its form closure is the maximal finite horizontal-energy domain: truncate to bounded functions, remove the two tails with additional radial cutoff energy $O(\epsilon)$, and use local first-order-field mollification in finitely many smooth fiber charts. The same cutoffs approximate the constant with zero energy. This realization selects no physical tip initial frame.

The maps $U_-g=\sqrt Zgq$ and $U_+h=\sqrt Zhvqi$ are orthogonal isometries, since $\int\bar qvq\,d\mathrm{Haar}=0$. The horizontal identities give $H_0U_\pm=U_\pm H_\pm$ on compact cores; scalar essential self-adjointness and resolvent uniqueness extend the intertwining to two closed reducing subspaces.

Horizontal flows preserve conditional Haar and $\Pi H_i=X_i\Pi$, so $\Pi$ reduces the horizontal form. Using $vY_i=-X_i$, $Y_iv=X_i$ and $b(-u)=1-b(u)$, differentiation of $q\mapsto-vqi$ gives $d\mathcal R(H_i)=H_i\circ\mathcal R$. The radial derivative just changes sign and $p,D$ are even. Thus $\mathcal R$ and $\mathcal C:q\mapsto-q$ are isometric form symmetries. All three commute with the operator and functional calculus. Normalize the original $F_{\mathrm{spin}}=g_-q-g_+vqi$ by defining

$$
F=\sqrt{Z/2}(g_-q-g_+vqi),\qquad
\|F\|_{L^2(\mu)}=1,\quad\Pi F=0,\quad H_0F=EF.
$$

For the band probability law put

$$
Z_L=\int_{-L}^L Ddu
=4L+\frac{3}{2\sqrt2}\sin(2\sqrt2L)-2\sin(\sqrt2L),
$$

and define $F_L=\sqrt{Z_L/2}(g_{-,L}q-g_{+,L}vqi)$. The actual probability-space embedding is $\mathcal J_LB=\sqrt{Z/Z_L}1_{|u|<L}B$, so $\mathcal J_LF_L\to F$ strongly. Unitary evolution uses the componentwise complexification of the four real quaternion coordinates. The spectral complex unit differs from the reference quaternion $i$.

## Reflection, central sign and physical tips {#ou-radial-spin-symmetry}

Direct substitution gives $F\circ\mathcal R=F$ and $F\circ\mathcal C=-F$.

The Wronskian $W=p(g_-'g_+-g_-g_+')$ obeys $W'=-2\sin\rho\,g_-g_+$; the endpoint powers give $W(b_0)=0$. Thus $W>0$ for $u>0$ and $g_-/g_+$ increases strictly from one at the waist. On a band use $W(L)=0$ in the same proof. The summands have different norms off the waist and separate the central pair. At the waist the zero condition is exactly $q^{-1}vq=-i$, where $\mathcal R$ itself identifies the signed pair.

The reverse triangle inequality gives $|F|\ge\sqrt{Z/2}|g_--g_+|\to\infty$ at BOTH physical tips, uniformly in $v,q$.

Hence there is no finite continuous physical-tip trace. The nonzero central-odd $F$ also cannot descend through the common-sign Hopf quotient. Arbitrary values on null tip sets only choose an $L^2$ representative, without selecting physical tip frames or an all-start physical completion.

A passive gauge change must transform the operator and observation together to preserve norms and amplitudes. Keeping the coordinate formula while independently changing its reference defines a different observation.

## Full Spin RH amplitudes and an escaping comparison {#ou-radial-spin-rh}

Apply the [shared spectral readout](#ou-radial-rh-calculus) with $\Phi=F$ and $\varepsilon=E$. It retains the original full occurrence law, analytic multiplicities, persistent absolute mark, independent gain and maximal direct-integral graph domain. The same formula at $z=t\ge0$ and $z=\mathrm it$ gives the exact heat and unitary amplitudes. Its probability-tail bounds and fixed-mark original-band strong limits, together with $\mathcal J_LF_L\to F$, prove the joint full-law and original-band passage. The actual divergent first height moment places this constant unit section outside the full form and operator domains; the readout uses bounded spectral functions.

Scalar convergence cannot rule out vector escape. Take the preceding normalized Weyl packets $h_n$ for this same $H_-$ at its low threshold. Then $h_n\rightharpoonup0$ and $\|(H_--T_{\rm lo})h_n\|\to0$. Spectral calculus gives heat and unitary coefficients tending to $e^{-T_{\rm lo}t}$ and $e^{-\mathrm iT_{\rm lo}t}$; adding the same RH mark multiplies these by the corresponding bounded mark factors. For example, for $t\ge0$ the exponential is $t$-Lipschitz on the nonnegative spectrum, so

$$
\|(e^{-tH_-}-e^{-tT_{\rm lo}})h_n\|
\le t\|(H_--T_{\rm lo})h_n\|.
$$

The unitary exponential gives the same $|t|$ bound. Multiplication by the independent mark factor preserves this control. There is no strong unit-vector limit. The actual grounds converge strongly because of the strict gap and two-tail estimate, which the scalar formulas cannot replace.

## The Spin rate test at a fixed mark {#ou-radial-spin-rates}

Fix a recorded mark and a bounded nonnegative even radial $r$, and put $H_r=H_0+r$. The unit $F$ belongs to $\mathcal D(H_r)$ and $H_rF=(E+r)F$. The preceding spectral-variance proof gives $\Delta=M(2t)-M(t)^2\ge0$ for $M(t)=\langle F,e^{-tH_r}F\rangle$. Equality at any positive time is equivalent to spatial constancy of $r$ almost everywhere: the Haar-averaged radial probability $d\eta=D(g_-^2+g_+^2)du/2$ has strictly positive interior density.

The additional amplitude calibration $M(t)=e^{-(E+\kappa\lambda)t}$ fixes exactly $r=\kappa\lambda$, with the converse immediate. The finite second spectral moment also gives $\Delta=t^2\operatorname{Var}_\eta(r)+o(t^2)$.

## Global rate moments and original-band passage {#ou-radial-spin-moments}

In addition to boundedness, nonnegativity and evenness, require global $r\in H^1(I,du)$. For every $g\in\mathcal Q$, $fg\in H^1(I)$ since $(fg)'=f'g+fg'$, and hence is bounded. Therefore $rg,r^2g\in\mathcal Q$. Testing the global weak ground equation with $r^2g_\pm$ is legitimate and cancels the cross terms, giving $\mathfrak q_\pm[rg_\pm]-E\|rg_\pm\|^2=\int p g_\pm^2|r'|^2du$.

On the named reducing pair put $K=H_r-E\ge0$. From $KF=rF$ and this form identity the exact shifted moments are

$$
\begin{aligned}
S_1&=\int r\,d\eta,\qquad S_2=\int r^2d\eta,\\
S_3&=\|K^{3/2}F\|^2=\int(r^3+|r'|^2/a)d\eta.
\end{aligned}
$$

The following finite-time bounds hold for every $t>0$ and $R>0$. For independent $X,Y$ with the shifted spectral law, put $j_t=\int_0^1e^{-t[(1-s)X+sY]}ds$. Then $e^{2Et}\Delta/t^2=\mathbb E[(X-Y)^2j_t^2]/2$. Jensen gives $j_t^2\ge e^{-t(X+Y)}$, hence $0\le1-j_t^2\le t(X+Y)$. Third-moment domination yields the original finite-time bound and first-order error as $t\downarrow0$

$$
\begin{aligned}
0&\le\operatorname{Var}_\eta(r)-e^{2Et}\Delta/t^2\le t(S_3-S_1S_2)\le tS_3,\\
\frac{\operatorname{Var}_\eta(r)-e^{2Et}\Delta/t^2}{t}&\longrightarrow S_3-S_1S_2.
\end{aligned}
$$

On $\max(X,Y)\le R$ we have $j_t\ge e^{-tR}$; the complementary variance contribution is at most

$$
\frac12\mathbb E[(X-Y)^2 1_{\max(X,Y)>R}]
\le\frac{\mathbb E[(X-Y)^2(X+Y)]}{2R}
=\frac{S_3-S_1S_2}{R}\le\frac{S_3}{R}.
$$

Thus $\operatorname{Var}_\eta(r)\le e^{2t(E+R)}\Delta/t^2+S_3/R$ still holds.

For restrictions of the SAME global $r$ to the original bands, strong ground convergence gives total-variation convergence of $\eta_L$ and convergence of $S_{1,L},S_{2,L}$. The functions $fg_{\pm,L}$ have uniformly bounded $H^1$ norms on bands whose lengths are bounded below, so their sup norms are bounded. After local convergence, domination by $C|r'|^2$ passes the derivative integral. Hence $S_{3,L}\to S_3$ and all the finite-time bounds pass.

Local or separate bandwise $H^1$ alone supplies no global derivative budget. For example take $r=1+\tfrac12\sin(1/d)$ near both tips and join it smoothly and evenly in the interior. It is bounded, positive and bandwise $H^1$, but the low-tip power $\alpha\in(-1/2,0)$ makes its derivative integral contain the divergent $d^{2\alpha-2}\cos^2(1/d)$. Finite $S_3$ must retain the corresponding weighted derivative integrability; varying band rates additionally require uniform integrability of that contribution.

These moment conclusions condition on the mark and cannot be integrated over the full height mixture without a budget. A mixture of different constant mark rates already has spectral variance.

## Hopf quotients, native gates and independent dynamical calibration {#ou-radial-spin-algebra}

The isolated signed-Haar operation's $\Pi^2=\Pi$ remains governed by the preceding compact-group convolution proof, separate from this mode's two-time test and physical first/second orthogonal equivalence. The [source Taiji Clifford–Hopf chapter](https://github.com/the-omega-institute/trureturing-books/blob/d303e2fef97a7de1dd13a1d283f4ca27e05583c5/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-1) retains its respective contracts for the two-axis Hopf state's common sign, the simultaneous bilateral-operand-sign action kernel, the six-prime squarefree 64 gate addresses and finite gate clock. They do not erase this central-odd mode or determine the continuous normal clock. In particular $\kappa$ and $2\kappa$ preserve those algebraic, geometric and RH laws while giving strictly different positive-time heat amplitudes when height has positive mass. Algebra alone does not select dynamics. This result selects no physical preparation, energy coupling or first/second orthogonal physical equivalence.
