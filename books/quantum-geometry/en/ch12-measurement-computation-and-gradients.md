# Chapter 12 Attention as Computation: Measurement-Based Quantum Computing and Spherical Natural Gradients {#attention-as-computation-measurement-based-quantum-computing-and-spherical-natural-gradients}

> *"If we make the observer part of the picture, whether something appears as a particle or a wave seems to depend on the observer’s attention."*

At the end of [Chapter 11](ch11-pulses-and-virtual-z.md), we saw a striking reversal in hardware control: a virtual $Z$ gate rotates a qubit around its energy axis without firing a single nanosecond of microwave pulse, simply by shifting the phase reference of the observer's future control and readout axes. Closing Part III (*From Plane to Sphere*), this chapter follows that clue — treating the observer's measurement orientation as an active computational resource — across three major pillars of modern quantum information:

1. **Measurement-Based Quantum Computing (MBQC)**: Once an entangled cluster resource state is prepared, no further entangling two-qubit unitary gates need to be applied during the computation. By sequentially choosing equatorial measurement angles $\alpha$ (steering the observer's attention) and feeding classical measurement outcomes forward to adapt later measurement axes, projective measurements alone drive universal quantum logic!
2. **The Pauli Parameter-Shift Rule**: When optimizing a parametrized quantum circuit, evaluating the analytical gradient $\partial_\theta f(\theta)$ of an expectation value with respect to a single Pauli rotation angle $\theta$ requires no finite-difference limit $\delta\theta \to 0$. Because a single Pauli rotation slices a pure first-order sinusoid on the sphere, evaluating (or estimating from repeated measurement shots) the expectation value at two **orthogonal $\pm 90^\circ$ parameter settings** $\theta \pm \frac{\pi}{2}$ yields the exact analytical derivative with zero finite-difference truncation error (while finite-shot estimation retains ordinary statistical sampling uncertainty)!

::: {.viz src="parameter-shift" preset="noise" height="500"}
**The same number of shots, scatters more than ten times apart.** At $\theta = 60^\circ$ with only 100 shots per setting, each trial drops one cyan dot (half the difference a quarter turn each way) and one magenta dot (the $\pm 6^\circ$ small-step difference) on the gauge. The cyan dots crowd the dashed tangent slope with a width of about 0.035; the magenta dots spread about 0.58. Both scatters are shot noise, and the small step magnifies it ([@rem-parameter-shift-rule-literature]).
:::

3. **Riemannian Natural Gradients and Equatorial Concentration**: Along a negative Riemannian gradient flow on a manifold, the potential-energy drop equals the integrated squared norm of the velocity ([@thm-riemannian-gradient-dissipation]). Yet as qubit count $n$ grows and ambient dimension scales as $d = 2^n$, measure on high-dimensional spheres concentrates overwhelmingly into a narrow **equatorial belt** orthogonal to any fixed measurement axis — setting the geometric stage (under specific random-circuit design assumptions) for barren plateaus; separately, as a standalone spectral counting result for nonnegative summable sequences, a finite trace identity $\sum_j \lambda_j = RW/\pi$ supplies a sufficient upper bound on the number of modes above any threshold $\tau > 0$ ([@cor-finite-trace-mode-budget]).

::: {.figure src="ch12-overview"}
**Figure 12.** The chapter at a glance: Panel I is a measuring angle becoming a gate on another node, Panel II is a quarter turn each way giving the exact slope, and Panel III is the distribution crowding onto the equator as the dimension grows. In Panel I the amber pointer is the measuring angle $\alpha$ and the dashed arrow carries the classical bit $s$ to the output node; in Panel II the amber point sits at $\theta = 60^\circ$, the two cyan points $90^\circ$ to either side, and the dashed line is the tangent; Panel III shows the exact density of $x_1$, flat for $d = 3$ and a cyan spike at the equator for $d = 300$. MBQC, the parameter-shift rule and equatorial concentration are literature results, not formalized in this book ([@rem-mbqc-gradients-literature]), so none of the three panels carries a green chip.
:::

## 12.1 Cluster Measurements and Classical Feedforward {#sec-cluster-measurement-feedforward}

In the standard circuit model, computation is pictured as unitary gates pushing a state vector forward in time, while measurement merely reads out the final answer at the end. In **one-way quantum computing (MBQC)** (for the literature result, see [@rem-mbqc-gradients-literature]), **the sequence of measurements itself drives the computation**.

We begin with the foundational trace-conservation law for projective record measurements. For finite index sets $n$ and $\kappa$, a family $P : \kappa \to M_n(\mathbb{C})$ is a **record measurement** when each $P_k$ is self-adjoint ($P_k^* = P_k$) and idempotent ($P_k^2 = P_k$), distinct projectors are orthogonal ($P_k P_l = 0$ for $k \neq l$), and $\sum_k P_k = I$. For any complex matrix $\rho \in M_n(\mathbb{C})$, the branch weight of outcome $k$ is $w_k(P, \rho) = \Tr(\rho P_k)$.

::: {.lemma #lemma-measurement-branch-sum title="Sum of Record-Measurement Branch Weights Equals the Matrix Trace" lean="D5/S3/Observer/Conditioning.recordWeight_sum"}
Let $n$ and $\kappa$ be finite index sets, and let $P : \kappa \to M_n(\mathbb{C})$ be a record measurement. Then for every complex matrix $\rho \in M_n(\mathbb{C})$,

$$
\sum_{k \in \kappa} \Tr(\rho P_k) = \Tr(\rho).
$$
:::

::: proof
By linearity of the trace and completeness $\sum_k P_k = I$, $\sum_k \Tr(\rho P_k) = \Tr(\rho \sum_k P_k) = \Tr(\rho)$. The full proof is checked by the Lean kernel.
:::

Note the mathematical contract of [@lemma-measurement-branch-sum]: it holds for an arbitrary complex matrix $\rho \in M_n(\mathbb{C})$ (weights are complex until positivity and unit trace of $\rho$ are supplied separately, at which point the branch weights sum to $1$), and it certifies branch-weight conservation rather than cluster-state preparation or MBQC universality.

Now watch how measuring one qubit of a two-qubit link turns the observer's chosen angle $\alpha$ into a unitary gate on the unmeasured qubit (Panel I of Figure 12):

1. **Apply CZ to input and ancilla**: Prepare qubit 1 in $\lvert\psi\rangle = a\lvert 0\rangle + b\lvert 1\rangle$ and qubit 2 in $\lvert +\rangle = (\lvert 0\rangle + \lvert 1\rangle)/\sqrt{2}$, and apply $\mathrm{CZ} = \operatorname{diag}(1, 1, 1, -1)$ to obtain $a\lvert 0\rangle\lvert +\rangle + b\lvert 1\rangle\lvert -\rangle$.
2. **Project along equatorial angle $\alpha$**: Measure qubit 1 in the equatorial basis $\lvert\pm_\alpha\rangle = (\lvert 0\rangle \pm e^{i\alpha}\lvert 1\rangle)/\sqrt{2}$, with outcome $s \in \{0, 1\}$. Contracting qubit 1 against $\langle s_\alpha\rvert$ leaves qubit 2 in the unnormalized state

   $$
   \frac{1}{\sqrt{2}}\,X^s H \operatorname{diag}(1, e^{-i\alpha})\lvert\psi\rangle,
   $$

   with probability $1/2$ for each outcome $s \in \{0, 1\}$ when $\lvert\psi\rangle$ is normalized.
3. **Classical feedforward and the Pauli byproduct**: The chosen angle $\alpha$ implements $H R_z(-\alpha)$ on the second qubit with the byproduct $X^s$. Up to a global phase, applying $X$ immediately when $s = 1$ yields $H R_z(-\alpha)\lvert\psi\rangle$ in a fixed output frame. Alternatively, feed $s$ forward to adapt the next measurement angle as $\alpha_{\mathrm{next}} \mapsto (-1)^s \alpha_{\mathrm{next}}$ and update a known Pauli frame after each measurement. This propagates the byproduct to the output rather than making it disappear. Delivering a quantum state in a fixed frame still requires the corresponding output Pauli correction; for final classical readout, the known byproduct can be absorbed into the readout basis or a relabeling of outcomes. Individual measurement outcomes remain random; the logical computation is deterministic after these corrections or readout adjustments.

::: {.figure src="ch12-feedforward"}
**Either outcome will do: half a turn about $x$ brings the $s = 1$ branch onto the $s = 0$ branch.** The Bloch sphere shows qubit 2 for the two outcomes: the amber point is $s = 0$, the grey point $s = 1$, each with chance one half; the amber curved arrow, half a turn about the violet $x$ axis, is the feedforward $X$. Here $\alpha = 60^\circ$ and the input is a generic state; the two chances of $\frac{1}{2}$ add to $1$, as [@lemma-measurement-branch-sum] requires. MBQC is a literature result, not formalized in this book ([@rem-mbqc-gradients-literature]).
:::

## 12.2 Pauli Angles and Exact Parameter Shift {#sec-pauli-parameter-shift}

How does a measurement probability change as a Hamiltonian generator $H$ acts for real time $t \in \mathbb{R}$? Returning to [@prop-projection-probability-flow] from [Chapter 7](ch07-geometric-time-and-speed-limits.md) as the infinitesimal starting point for parameter gradients, let $\rho$ be a finite-dimensional density state, let $H$ be Hermitian generating $\rho_t = e^{-itH}\rho e^{itH}$, let $P$ be an orthogonal projector ($P^* = P = P^2$), and set $p(t) = \operatorname{Re}\Tr(\rho_t P)$.

::: {.proposition #prop-measurement-gradient-flow title="Commutator Derivative and Conservation of Projection Probability Flow" lean="D5/S3/Quantum/Dynamics/ProjectionProbabilityFlow.projection_probability_flow"}
Let $n$ be a finite index set, let $\rho$ be an $n \times n$ complex density state, let $H \in M_n(\mathbb{C})$ be Hermitian, and let $P \in M_n(\mathbb{C})$ be an orthogonal projector ($P^* = P = P^2$). Then for every $t \in \mathbb{R}$:

1. $p(t) = \Tr(\rho_t P)$ is purely real;
2. $p(t)$ is differentiable with purely real commutator derivative
   $$
   \frac{dp}{dt}(t) = i\,\Tr\bigl(\rho_t\,(H P - P H)\bigr) \in \mathbb{R};
   $$
3. If $H P = P H$, then $p(t) = p(0)$ for every $t \in \mathbb{R}$.
:::

::: proof
This restates [@prop-projection-probability-flow] from [Chapter 7](ch07-geometric-time-and-speed-limits.md) in the parameter-gradient setting. The full proof is checked by the Lean kernel.
:::

When a circuit parameter $\theta$ enters a single occurrence of an involutory Pauli rotation, the classical two-sample shift formula paired with [@prop-measurement-gradient-flow] is recorded below (Panel II of Figure 12; [@rem-parameter-shift-rule-literature]).

::: {.viz src="parameter-shift" preset="shift" height="500"}
**A quarter turn each way: half the difference is the slope.** With $f = \cos\theta$ the amber point sits at $\theta = 60^\circ$ and the two cyan points at $-30^\circ$ and $150^\circ$, at heights $0.866$ and $-0.866$; half their difference, $-0.866$, is exactly the slope of the dashed tangent, which is computed from the commutator formula of [@prop-measurement-gradient-flow]. In the dial the two cyan arrows are perpendicular to the amber one, and their heights on the measured axis are these two values.
:::

::: {.remark #rem-parameter-shift-rule-literature title="Two-Sample Parameter-Shift Rule for a Single Involutory Pauli Rotation (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** For a **single occurrence** of a Pauli rotation $R_P(\theta) = e^{-i\theta P_{\mathrm{gen}}/2}$ with $P_{\mathrm{gen}}^* = P_{\mathrm{gen}}$ and $P_{\mathrm{gen}}^2 = I$, the involution $P_{\mathrm{gen}}^2 = I$ collapses the matrix exponential into Euler's formula $R_P(\theta) = \cos(\theta/2)I - i\sin(\theta/2)P_{\mathrm{gen}}$. Conjugating any observable $O$ by $R_P(\theta)$ produces products of $\cos(\theta/2)$ and $\sin(\theta/2)$ of degree two, which by double-angle trigonometry contain only the zeroth and first harmonics $1, \cos\theta, \sin\theta$:

$$
f(\theta) = \Tr\bigl(R_P(\theta)\,\rho\,R_P(\theta)^* O\bigr) = c + a\cos\theta + b\sin\theta.
$$

On any pure first-harmonic sinusoid $c + a\cos\theta + b\sin\theta$, shifting the angle by $\pm\frac{\pi}{2}$ uses $\cos(\theta \pm \frac{\pi}{2}) = \mp\sin\theta$ and $\sin(\theta \pm \frac{\pi}{2}) = \pm\cos\theta$, canceling the constant $c$ and turning the derivative $\partial_\theta f(\theta) = -a\sin\theta + b\cos\theta$ into the two-sample **parameter-shift identity** (Schuld et al., 2019; see [@rem-mbqc-gradients-literature]):

$$
\partial_\theta f(\theta) = \frac{1}{2}\Bigl[f\Bigl(\theta + \frac{\pi}{2}\Bigr) - f\Bigl(\theta - \frac{\pi}{2}\Bigr)\Bigr].
$$

Geometrically, instead of nudging the sphere by a tiny angle $\delta\theta \ll 1$, the observer evaluates the expectation value at settings shifted by $+90^\circ$ and $-90^\circ$ from the center. Keep the boundary explicit: [@prop-measurement-gradient-flow] certifies the infinitesimal commutator derivative and its realness, whereas the finite $\pm\pi/2$ shift rule relies additionally on the single-gate involutory Pauli frequency expansion ([@rem-mbqc-gradients-literature]).
:::

Suppose the hardware adds the same unknown offset $\delta$ to both settings. The two commanded quarter turns still give readings half a turn apart. Center the coordinate at the angle of interest and write $f(x)=c+a\cos x+b\sin x$ and $g(x)=f(x+\delta)$. The intended slope is $b=f'(0)$. The half-difference $y=(g(\pi/2)-g(-\pi/2))/2$ gives the slope at the executed center, $f'(\delta)=-a\sin\delta+b\cos\delta$. In the coefficient plane, the second projection direction is the first rotated through $\delta$ modulo $2\pi$.

::: {.theorem #thm-pauli-shared-offset-minimax title="Optimal Estimation with a Shared Angle Offset" lean="D5/S3/Quantum/Dynamics/PulseControl/PauliShiftCalibration.uniform_error_is_least D5/S3/Quantum/Dynamics/PulseControl/PauliShiftCalibration.calibrated_error_is_greatest"}
Suppose $a^2+b^2\le R^2$ and $|\delta|\le\varepsilon$, where $R,\varepsilon\ge0$. Among deterministic estimators that can read the entire response $g$, the least uniform absolute error for $b$ is $R\sin d$, where $d=\min(\varepsilon,\pi/2)$. The two readings above attain this bound with the estimate $y\cos d$.
:::

The curves $f(x)=R\cos(x-d)$ and $f(x)=R\cos(x+d)$, executed with offsets $d$ and $-d$, give the same complete response $R\cos x$. Their intended slopes are $\pm R\sin d$, which forces the lower bound. If $A$ denotes the cosine coefficient of $g$, then $A^2+y^2=a^2+b^2$ and $b=A\sin\delta+y\cos\delta$. For $\varepsilon\le\pi/2$, the squared length of the error coefficient vector is at most $\sin^2 d$. For $\varepsilon\ge\pi/2$, the estimate is zero and the error is at most $R$.

::: {.theorem #thm-pauli-shared-offset-slope-interval title="The Slope Interval for a Fixed Half-Difference" lean="D5/S3/Quantum/Dynamics/PulseControl/PauliShiftCalibration.compatible_slopes_nonempty_iff D5/S3/Quantum/Dynamics/PulseControl/PauliShiftCalibration.compatible_slopes_eq_Icc"}
Under the same radius and offset bounds, a given half-difference $y$ has a compatible slope exactly when $|y|\le R$. In this case let $e=\min(\varepsilon,\pi)$ and $h=\sqrt{R^2-y^2}$. The compatible values of $b$ form the closed interval $[-U(-y),U(y)]$, where

$$
U(y)=
\begin{cases}
R,& y\ge R\cos e,\\
y\cos e+h\sin e,& y<R\cos e.
\end{cases}
$$
:::

For example, $R=1$, $\varepsilon=\pi/2$, and $y=-1$ give the interval $[-1,0]$. The interval comes from the common offset even with exact readings. The repeated sampling in the laboratory illustrates shot noise.

For settings $\theta\pm h$ with $0<h<\pi/2$, the central difference falls short in magnitude wherever the slope is nonzero. For $f=\cos\theta$, the chord through $\theta\pm h$ has $\sin h/h$ times the tangent slope. At $h=30^\circ$ this is about $4.5\%$ short in magnitude. At stationary points both slopes are zero. Taking $h$ smaller shrinks the relative error like $h^2$ and divides the shot noise by a smaller $2h$, as at the start of this chapter.

::: {.viz src="parameter-shift" preset="step" height="500"}
**A small-step difference always falls a little short.** The same $f = \cos\theta$, with the amber point at $\theta = 60^\circ$; the magenta chord through the points $\pm 30^\circ$ away is flatter than the dashed tangent, and on the gauge the magenta bar is $4.5\%$ shorter than the tangent ($\sin h / h = 0.955$), while the cyan bar (half the difference a quarter turn each way) sits on the tangent.
:::

The two-point rule with a quarter turn each way has no such gap: it is an identity for a first harmonic, at any angle and on any such curve.

::: {.viz src="parameter-shift" preset="anywhere" height="500"}
**Another angle, another curve: still exact.** A tilted state and measured axis give the curve $f = c + a\cos\theta + b\sin\theta$, raised by the constant $c$ and shifted in phase. As $\theta$ sweeps a full turn, the cyan bar on the gauge stays on the dashed tangent line while the magenta bar (the $\pm 30^\circ$ small-step difference) falls short wherever the derivative is nonzero, and both vanish where it is zero; the constant $c$ cancels in the difference ([@rem-parameter-shift-rule-literature]).
:::

The curve and the shots come together in the full lab below: the smaller $h$, the smaller the truncation gap and the wider the shot-noise scatter.

::: {.viz src="parameter-shift" height="560"}
**The parameter-shift rule: the full lab.** Two scenes on one rail: the curve (drag the curve or the arrow in the dial to set the angle, switch the curve, change the small step $h$) and the shots (change the number of shots $N$ per setting and watch how the two scatters change with $N$ and $h$).
:::

## 12.3 Riemannian Gradients and Dissipation {#sec-riemannian-natural-gradient}

Once gradients are evaluated on a curved state manifold $M$, steepest descent follows the intrinsic **Riemannian gradient** rather than Euclidean coordinate differences. Let $M$ be a Hausdorff connected smooth manifold modeled on a finite-dimensional real inner-product space $E$ with a continuous Riemannian tangent-bundle metric. At $p \in M$, the Riesz Riemannian gradient $\operatorname{grad} V(p) \in T_p M$ of a $C^1$ potential $V : M \to \mathbb{R}$ is uniquely defined by $\langle \operatorname{grad} V(p), v\rangle_{T_p M} = dV_p(v)$ for all $v \in T_p M$. The next frozen theorem proves that for any $C^1$ curve $x : \mathbb{R} \to M$ on $[0, T]$ ($T > 0$) whose closed-interval within-derivative $\dot{x}_{\mathrm{within}}(t)$ equals $-\operatorname{grad} V(x(t))$, the full speed $\norm{\dot{x}(t)}$ and squared speed are Lebesgue interval-integrable and the potential drop $V(x(0)) - V(x(T))$ equals the integrated squared speed.

::: {.figure src="ch12-dissipation"}
**The potential drops by exactly the area under the squared speed.** The downhill gradient flow of $V(\vv{r}) = r_z$ on the unit sphere, starting at $\vv{r} = (\frac{\sqrt{3}}{2}, 0, \frac{1}{2})$ (the amber point): the ink curve is $V$, the magenta area is the area $1.46$ under $\lvert\dot{\vv{r}}\rvert^2$ over $[0, 2.5]$, and the magenta bar on the right is the drop $V(x(0)) - V(x(T))$, also $1.46$. This is a numerical check of [@thm-riemannian-gradient-dissipation] on the flow of step 3 of [@ex-cluster-shift-and-gradient].
:::

::: {.theorem #thm-riemannian-gradient-dissipation title="Riemannian Gradient-Flow Speed Integrability and Exact Energy Dissipation" lean="D5/S3/Geometry/Riemannian/GradientDissipation.S2_dissipation"}
Let $M$ be a Hausdorff connected smooth manifold modeled on a finite-dimensional real inner-product space $E$ with a continuous Riemannian tangent-bundle metric, let $T > 0$, let $V : M \to \mathbb{R}$ be a $C^1$ potential, and let $x : \mathbb{R} \to M$ be a $C^1$ curve on $[0, T]$. Suppose that at every $t \in [0, T]$ the closed-interval within-derivative satisfies

$$
\dot{x}_{\mathrm{within}}(t) = -\operatorname{grad} V\bigl(x(t)\bigr).
$$

Then:

1. Both $t \mapsto \norm{\dot{x}(t)}$ and $t \mapsto \norm{\dot{x}(t)}^2$ are Lebesgue interval-integrable on $[0, T]$;
2. The potential drop across $[0, T]$ equals the integrated squared speed:
   $$
   V\bigl(x(0)\bigr) - V\bigl(x(T)\bigr) = \int_0^T \norm{\dot{x}(t)}^2\,dt.
   $$
:::

::: proof
By closed-interval $C^1$ regularity of $x$ on compact $[0, T]$ and continuity of the Riemannian metric, the within-interval speed $\norm{\dot{x}_{\mathrm{within}}(t)}$ and its square are continuous and hence interval-integrable on $[0, T]$; on the open interior $(0, T)$ the within-derivative agrees pointwise with the full manifold derivative $\dot{x}(t)$, and since the two endpoints have Lebesgue measure zero, both $\norm{\dot{x}(t)}$ and $\norm{\dot{x}(t)}^2$ are interval-integrable on $[0, T]$ (claim 1). On $(0, T)$, the chain rule and Riesz duality give $\frac{d}{dt}V(x(t)) = \langle \operatorname{grad} V(x(t)), \dot{x}(t)\rangle = -\norm{\dot{x}(t)}^2$, so continuity of $V \circ x$ on $[0, T]$ and the fundamental theorem of calculus yield claim 2. The full proof is checked by the Lean kernel.
:::

Note the mathematical contract of [@thm-riemannian-gradient-dissipation]: endpoints need not have two-sided derivatives for the arbitrary total extension $x : \mathbb{R} \to M$, and the theorem makes no claim of asymptotic convergence, global optimality, or geodesic shortest paths.

The dissipation identity above controls the continuous flow. Step 3 of [@ex-cluster-shift-and-gradient] uses a discrete update. Its allowed step sizes follow from the normalized map.

::: {.theorem #thm-spherical-height-fixed-step title="Fixed-Step Descent and Two-Cycles for Spherical Height" lean="D5/S3/Geometry/Riemannian/SphericalHeightRetraction.universal_descent_iff D5/S3/Geometry/Riemannian/SphericalHeightRetraction.height_comparison D5/S3/Geometry/Riemannian/SphericalHeightRetraction.two_cycle_iff D5/S3/Geometry/Riemannian/SphericalHeightRetraction.critical_two_cycle D5/S3/Geometry/Riemannian/SphericalHeightRetraction.step_fixed_iff D5/S3/Geometry/Riemannian/SphericalHeightRetraction.step_geometry"}
Take a unit height axis $p$ in a real inner-product space. For each unit $x$, put $t=\langle p,x\rangle$ and let $F_\eta(x)$ be the normalization of $(1+\eta t)x-\eta p$.
When a unit direction perpendicular to $p$ exists, the positive steps that strictly decrease height at every nonpolar point are exactly $0<\eta\le 2$. Both poles $p,-p$ are fixed.
When no perpendicular unit direction exists, the unit sphere consists of the poles, so the universal nonpolar condition holds vacuously.

For $\eta>2$ put
$$
c=-\frac{1+\sqrt{1+2\eta^2}}{2\eta}.
$$
At a nonpolar point the height rises if $t<c$, falls if $t>c$, and stays equal exactly at $t=c$. The points with $t=c$ form all genuine two-cycles.
For every unit $u$ perpendicular to $p$, the map exchanges $cp+\sqrt{1-c^2}\,u$ and $cp-\sqrt{1-c^2}\,u$.
:::

::: proof
Put $q=1-t^2$ and $d=\sqrt{1+\eta^2q}$. The tangent increment is perpendicular to $x$, so the raw norm is $d$ and the new height is $(t-\eta q)/d$.
The height drop is $\eta q(d+1+\eta t)/(d(d+1))$. For $0<\eta\le 2$ and $-1<t<1$, the factor $d+1+\eta t$ is positive.
For $\eta>2$ this factor increases strictly on negative heights and vanishes at $c$. On that latitude the step reverses the component perpendicular to $p$.
Conversely, when two points exchange, symmetry of their mutual inner product forces the same normalization factor at both points. The two height equations then give equal heights, so every genuine two-cycle lies at $c$.
The full proof is checked by the Lean kernel.
:::

The one-step height comparison leaves open the fate of a full orbit. Measure angular distance from the south pole by $r=\arccos(-\langle p,x\rangle)$. On each meridian the step turns toward the south pole by $A(r)=\arctan(\eta\sin r)$. If this angle exceeds $r$, the orbit crosses the pole and continues on the other side of the same meridian. Graldi, Orvieto and Koloskova give the normalized turning angle in Proposition 2.2 and treat the linear height objective on a cap at small steps in Appendix D. [Graldi, Orvieto and Koloskova, Proposition 2.2 and Proposition D.1](https://arxiv.org/html/2611.29579v1)

::: {.theorem #thm-spherical-height-forward-basins title="Where the spherical height iteration converges" lean="D5/S3/Geometry/Riemannian/SphericalHeightBasin.step_meridian D5/S3/Geometry/Riemannian/SphericalHeightBasin.radialStep_lt_self D5/S3/Geometry/Riemannian/SphericalHeightBasin.tendsto_south D5/S3/Geometry/Riemannian/SphericalHeightBasin.outerStep_bijective D5/S3/Geometry/Riemannian/SphericalHeightBasin.arrivalRadius_increases D5/S3/Geometry/Riemannian/SphericalHeightBasin.first_inner_entry D5/S3/Geometry/Riemannian/SphericalHeightBasin.first_south_iff D5/S3/Geometry/Riemannian/SphericalHeightBasin.supercritical_basin"}
Take a unit height axis $p$, a unit starting point and $\eta>0$. Both poles are fixed. For $0<\eta\le2$, every starting point other than $p$ converges to $-p$.

For any $\eta>1$, let $r_*=\arccos(1/\eta)$ and $H(r)=r-A(r)$ on $[r_*,\pi]$. This branch is an increasing bijection onto $[0,\pi]$. Thus $b_0=0$ and $b_{j+1}=H^{-1}(b_j)$ define an increasing sequence tending to $\pi$, with $b_1=r_*$. A nonpolar starting point reaches $-p$ in finitely many steps exactly when its initial radius is $b_j$ for some $j\ge1$. It first arrives at step $j$.

A starting radius in $(b_j,b_{j+1})$ enters the interval $(0,r_*)$ at step $j$ and the iterates change meridian side on every subsequent step. For $\eta>2$ put $c=\operatorname{criticalHeight}(\eta)$ as above. If $u$ is the initial transverse unit direction, the even and odd iterates converge respectively to
$$
cp+(-1)^j\sqrt{1-c^2}\,u,\qquad cp-(-1)^j\sqrt{1-c^2}\,u .
$$
:::

::: {.proof #pf-spherical-height-forward-basins}
Write a point on the chosen meridian as $-\cos r\,p+\sin r\,u$. The tangent increment has length $\eta\sin r$ and points toward the south pole. Radial normalization therefore gives new radius $|r-A(r)|$. For $\eta\le2$ this is smaller than $r$ at each nonpolar point. The limit must be a fixed radius, so it is zero. For $\eta>1$, $A(r)>r$ exactly on $(0,r_*)$, and $A$ increases there to $r_*$. This interval is invariant under $A(r)-r$. Outside the interval, $H$ strictly increases and lowers every interior radius. Pulling back zero along $H$ gives the arrival latitudes and the intervals of fixed entry time.

Above step size 2, let $q=\arccos(-c)$. In the invariant interval the height comparison tells us that $A(r)-r$ moves toward $q$ in the order on the meridian. The strict increase of $A$ also controls an overshoot because
$$
|A(r)-r-q|^2-|r-q|^2=(A(r)-2r)(A(r)-2q).
$$
The factors have opposite signs away from $q$ and the pole. If a radius $r_N$ lies in $(0,q)$, put $d=q-r_N$. All later radii stay in $[q-d,q+d]\subset(0,r_*)$, since $2q=A(q)<A(r_*)=r_*$. Their distances to $q$ decrease to a limit. Take a subsequence of radii converging to $v$ in that compact interval. By continuity, the shifted subsequence converges to $A(v)-v$. Both subsequences have the same limiting distance to $q$, so strict decrease away from $q$ forces $v=q$. The limiting distance is therefore zero. An orbit that stays at or above $q$ decreases to a fixed radius at or above $q$, which must be $q$. Before entry, $H(r)>0$, so the original transverse direction is still $u$ at step $j$. The sign at step $m\ge j$ is therefore $(-1)^{m-j}$. Continuity of $-\cos r\,p+\sin r\,u$ in the radial and signed transverse coordinates gives the two stated limits.
:::

At the south pole, the step size also controls how fast a trajectory converges. Let $e_n=\|x_n+p\|$ be the distance from the $n$th iterate to the south pole.

::: {.theorem #thm-spherical-height-convergence-rates title="Exact convergence rates at the south pole" lean="D5/S3/Geometry/Riemannian/SphericalHeightRates.south_convergence_rates"}
In a real inner-product space, take a unit height axis $p$, a unit start $x_0\ne p$, and a fixed step $0<\eta\le2$ for the normalized step above. If the orbit reaches $-p$ at a finite step, its error is zero thereafter. For an orbit that never reaches $-p$,
$$
\begin{aligned}
\lim_{n\to\infty}\frac{e_{n+1}}{e_n}&=|1-\eta|,
  &&0<\eta\le2,\\
\lim_{n\to\infty}\frac{e_{n+1}}{e_n^3}&=\frac12,
  &&\eta=1,\\
\lim_{n\to\infty}n e_n^2&=\frac16,
  &&\eta=2.
\end{aligned}
$$
:::

::: {.proof #pf-spherical-height-convergence-rates}
Write $h=1+\langle p,x\rangle=e^2/2$, $u=1-h$, and $q=1-u^2$. The raw step has southward component $B=u+\eta q$ and norm $D=\sqrt{1+\eta^2q}$. The next height error is $h^+=1-B/D$. For an orbit that lands, the fixed-point property keeps every later point at $-p$. Otherwise $h_n>0$ and $D+B$ tends to $2$. For all sufficiently late steps, the identity $D^2-B^2=q(1-\eta u)^2$ gives
$$
\frac{h^+}{h}=\frac{(2-h)(1-\eta+\eta h)^2}{D(D+B)}.
$$
The basin theorem gives $h_n\to0$, and the denominator tends to $2$. Taking the nonnegative square root gives the norm ratio. At $\eta=1$, the last squared factor is $h^2$, so $h^+/h^3\to1$. Substitution of $e^2=2h$ yields the cubic constant.

At $\eta=2$, write the height drop as
$$
\frac{h-h^+}{h^2}
=\frac{2(2-h)}{D(D+1)}
 \left(2+\frac{4(2-h)}{D+1}\right)\longrightarrow12.
$$
This follows from $D-1=4h(2-h)/(D+1)$. Since $h^+/h\to1$, the consecutive reciprocal differences $1/h_{n+1}-1/h_n$ tend to $12$. Summing and dividing by $n$ gives $1/(nh_n)\to12$, hence $ne_n^2\to1/6$.
:::

How does the critical convergence law change as the step sizes approach 2 from below? Put $T_n=n+N$ and use step size $\eta_n=2-c/T_n$ at iteration $n$. The parameter $c$ sets the approach to 2.

::: {.theorem #thm-spherical-height-harmonic-rates title="Three South-Pole Convergence Rates for Harmonic Step Sizes" lean="D5/S3/Geometry/Riemannian/SphericalHeightHarmonicBasin.south_basin D5/S3/Geometry/Riemannian/SphericalHeightHarmonicRates.south_convergence_rates D5/S3/Geometry/Riemannian/SphericalHeightHarmonicRates.exists_small_coefficient"}
Take a unit height axis $p$ and a unit start $x_0$, with $c\ge0$ and $N>c$. Iterate the normalized update above with $x_{n+1}=F_{\eta_n}(x_n)$. The orbit converges to the south pole $-p$ exactly when $x_0\ne p$. If the orbit reaches the south pole at a finite step, it stays there. For a start other than the north pole whose orbit never reaches the south pole, put $e_n=\lVert x_n+p\rVert$. Then

$$
\begin{aligned}
T_n e_n^2&\longrightarrow (1-2c)/6 && (0\le c<1/2),\\
T_n\log(T_n)e_n^2&\longrightarrow 1/6 &&(c=1/2),\\
T_n^c e_n&\longrightarrow C>0 &&(c>1/2).
\end{aligned}
$$

In the third case, if a unit direction perpendicular to $p$ exists, there are starts that never reach the south pole and have arbitrarily small positive $C$ for the same $c,N$.
:::

::: {.proof #pf-spherical-height-harmonic-rates}
Each step fixes the north pole by [@thm-spherical-height-fixed-step]. The angular distance follows $r_{n+1}=|r_n-\arctan(\eta_n\sin r_n)|$. It decreases at every nonpolar point. At the limiting step size 2, zero is the only fixed angular distance in $[0,\pi)$. Starting below $\pi$ keeps the limit in that interval. For a non-north start whose orbit never reaches the south pole, rationalizing the exact height recurrence gives

$$
y_{n+1}=(1-c/T_n)^{-2}y_n+\beta_n,\qquad y_n=e_n^{-2},\quad\beta_n\longrightarrow 6 .
$$

Divide out the linear factor using $P_0=1$ and $P_{n+1}=(1-c/T_n)^{-2}P_n$. The error in the logarithmic increments is summable, so $K=\lim P_n/T_n^{2c}$ exists and is positive. The increments of $y_n/P_n$ are $\beta_n/P_{n+1}\sim (6/K)T_n^{-2c}$. Summing gives $y_n/P_n\sim 6T_n^{1-2c}/[K(1-2c)]$ when $2c<1$ and $y_n/P_n\sim (6/K)\log T_n$ when $2c=1$. When $2c>1$, the increments are summable and eventually positive, so $y_n/P_n$ tends to a finite positive limit. Multiplying by $P_n$ and using $e_n=y_n^{-1/2}$ gives the three rates.

A unit perpendicular direction lets us choose any $r_0$ with $0<r_0<b_0$, where $b_n=\arccos(1/\eta_n)$. On $0<r_n<b_n$, the turn $\arctan(\eta_n\sin r_n)$ exceeds $r_n$ because $\eta_n\cos r_n>1$. It is less than $\eta_n r_n$. It follows that $0<r_{n+1}<(\eta_n-1)r_n\le r_n<b_n\le b_{n+1}$, so every step crosses to the other side of the south pole and the same bound applies again. Iterating yields $e_n\le r_n\le r_0/\sqrt{P_n}$. In the third case, taking the limit gives $C\le r_0/\sqrt{K}$. The full proof is checked by the Lean kernel.
:::

At $c=0$ the step stays at 2, and the first limit recovers $1/6$ from [@thm-spherical-height-convergence-rates]. At $c=1/2$ the error scale gains the factor $(\log T_n)^{-1/2}$.

For steps above two, the rate of convergence to the two-cycle depends on the step size. At one exceptional step, the radial error converges quadratically and the norm error along each fixed parity converges at order four.

::: {.theorem #thm-spherical-height-two-cycle-rates title="Exact rates near the spherical height two-cycle" lean="D5/S3/Geometry/Riemannian/SphericalHeightTwoCycleRate.supercritical_orbit_rate"}
Take a unit height axis $p$, a unit start $x_0\ne p$, and a fixed step $\eta>2$. Assume the initial radius lies in an open band $(b_k,b_{k+1})$ from the basin classification. Write $r_n$ for the angular distance from $x_n$ to the south pole and $e_n=r_n-q$ for the signed error at the critical radius $q$.

If some $r_N=q$, then $x_{N+1}\ne x_N$, $x_{N+2}=x_N$, and the radius remains $q$ at every later step. Otherwise, let
$$
s=\frac{1+\sqrt{1+2\eta^2}}{2},\qquad m(\eta)=\frac{s}{(s-1)^2}-1.
$$
Then $e_{n+1}/e_n\to m(\eta)$. The multiplier decreases strictly as $\eta>2$ increases, lies in $(-1,1)$, and vanishes at the single step $\eta_*=\sqrt{4+2\sqrt5}$. Write $\varphi=(1+\sqrt5)/2$ and $K=\sqrt\varphi\bigl(1+1/(2\varphi^2)\bigr)$. At $\eta_*$, the sharper limit is $e_{n+1}/e_n^2\to-K$.

For an orbit that never reaches $q$ and for $j\in\{0,1\}$, let $d_n$ be the norm distance from $x_{2n+j}$ to its corresponding limit point in the two-cycle. For either fixed parity, $d_{n+1}/d_n\to m(\eta)^2$ at $\eta\ne\eta_*$. At $\eta_*$, $d_{n+1}/d_n^4\to K^3$.
:::

::: {.proof #pf-spherical-height-two-cycle-rates}
Near $q$ the radial update is $A(r)-r$, where $A(r)=\arctan(\eta\sin r)$. At $q$ we have $\eta\cos q=s$, $\eta^2=2s(s-1)$ and $1+\eta^2\sin^2q=(s-1)^2$. The first derivative of the update is $m(\eta)$. The function $s$ increases from $2$ with $\eta$, and $s/(s-1)^2$ decreases from $2$ to $0$. Its value is $1$ at $s=\varphi^2$, giving $\eta_*$. At that step, the Taylor coefficient $A''(q)/2$ equals $-K$.

A finite hit at $q$ places the orbit on the exact two-cycle. For the other orbits, the established radial convergence to $q$ turns the local Taylor expansion into the successive ratios. Applying it twice gives the signed two-step limits $m(\eta)^2$ at order one and $-K^3$ at order four. The meridian direction is eventually fixed along each parity. On that meridian the chord error is $2|\sin((r_{2n+j}-q)/2)|$, and its ratio to $|r_{2n+j}-q|$ tends to one. This gives the positive norm constants for both parities.
:::

## 12.4 Equator Concentration and Conditions for Barren Plateaus {#sec-equator-concentration-limits}

When we scale from a single qubit to $n$ qubits with dimension $d = 2^n$, why do high-dimensional state spaces become overwhelmingly orthogonal to any fixed measurement axis (Panel III of Figure 12; [@rem-sphere-equator-markov-literature])?

::: {.viz src="equator-concentration" preset="three" height="500"}
**On the ordinary sphere the heights of points are spread evenly.** At $d = 3$ the dots spread up and down the circle, and on the right the exact density is a vertical straight line at $1/2$; the equator belt with $\varepsilon = 0.1$ holds 10% of the uniform measure; of the 1500 sampled points shown, 142 are cyan (about 9.47%) and the rest are magenta. The even spread of heights is a classical result of Archimedes, not formalized in this book.
:::

As the dimension rises from $d = 3$, the same belt with $\varepsilon = 0.1$ holds more and more of the points.

::: {.viz src="equator-concentration" preset="width" height="500"}
**The higher the dimension, the more the points crowd onto the equator.** The rail raises the dimension from $d = 2$ to $d = 2^{10}$: the dots crowd onto the equator perpendicular to the measured axis, the bump on the right grows narrower and taller, and the two short ticks at $\pm 1/\sqrt{d}$ close in with it; at $d = 1024$ only 0.13% lies outside, and the bump is too thin to see, so the magnifier at the upper right enlarges the equator 32 times: there it is still $\pm 1/\sqrt{d}$ wide. The width $1/\sqrt{d}$ comes from $\mathbb{E}[x_1^2] = 1/d$ ([@rem-sphere-equator-markov-literature]).
:::

::: {.remark #rem-sphere-equator-markov-literature title="Second-Moment and Markov Equatorial Concentration Bound on the Real Unit Sphere (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** On the restricted real-amplitude unit sphere $S^{d-1} \subset \mathbb{R}^d$ ($d = 2^n$), for a uniform real unit vector $x = (x_1, \dots, x_d) \in S^{d-1}$, symmetry across the $d$ coordinates gives $\mathbb{E}[x_1^2] = \frac{1}{d}$, so Markov's inequality yields

$$
\Pr\bigl(|x_1| \ge \varepsilon\bigr) \le \frac{1}{d\,\varepsilon^2} = \frac{1}{2^n \varepsilon^2}.
$$

At $n = 20$ qubits ($d = 1{,}048{,}576$) and $\varepsilon = 0.1$, at least $99.9904633\%$ of the sphere lies inside the narrow equatorial band $|x_1| < 0.1$ (for the separate random-circuit barren-plateau hypotheses, see [@rem-mbqc-gradients-literature]).
:::

::: {.viz src="equator-concentration" preset="bound" height="500"}
**The Markov bound always lies above the actual share.** With $\varepsilon = 0.2$, $n = \log_2 d$ across and a log scale up the side: the solid magenta line is the exact outside share and the dashed magenta line the bound $1/(d\varepsilon^2)$, lying above the solid one everywhere. The amber line stops at $d = 2^7 = 128$: share 0.023, bound 0.195, more than eight times larger ([@rem-sphere-equator-markov-literature]).
:::

At $d = 2^{20}$, with the belt narrowed to $\varepsilon = 0.1$, this bound is the $9.54 \times 10^{-5}$ of the remark above.

::: {.viz src="equator-concentration" preset="twenty" height="500"}
**Twenty qubits: every point lies in the narrow equator belt.** At $d = 2^{20}$ and $\varepsilon = 0.1$ every dot lands on the equator and the density shrinks to a thin needle there; the magnifier at the upper right enlarges the equator 1024 times, and the needle turns out to be a bump $\pm 1/\sqrt{d}$ wide, with the belt edges $\pm\varepsilon$ far outside the window. The Markov bound gives $9.54 \times 10^{-5}$; the exact share, computed by the page from the incomplete beta function, is about $3 \times 10^{-2291}$. This is concentration of measure on the restricted real-amplitude model, not a law for circuit gradients ([@rem-mbqc-gradients-literature]).
:::

How much does the second moment tell us if we replace the uniform distribution with a finite one? Choose uniformly among the $2d$ signed coordinate directions $\pm e_k$ on the real unit sphere. Every coordinate carries $1/d$ of the squared length on average, just as it does under uniform sphere measure. Along the first coordinate axis, however, the absolute projection takes only the values $0$ and $1$, with probabilities $1-1/d$ and $1/d$.

The fourth moment distinguishes these cases.

::: {.theorem #thm-spherical-fourth-defect title="Fourth-Moment Difference Between an Axis and Its Bisector" lean="D5/S3/Topology/Measures/SphericalFourthDefect.fourth_moment_correction"}
Let $d\ge 2$, and let $X$ take values on the real unit sphere with a law invariant under coordinate permutations and individual sign flips. For distinct coordinates $i,j$, write $a=\mathbb{E}[X_i^4]$, $b=\mathbb{E}[X_i^2 X_j^2]$, and $\Delta=a-\mathbb{E}[((X_i+X_j)/\sqrt{2})^4]$. Then

$$
\begin{aligned}
a-\frac{3}{d(d+2)}&=\frac{2(d-1)}{d+2}\Delta,\\
b-\frac{1}{d(d+2)}&=-\frac{2}{d+2}\Delta.
\end{aligned}
$$
:::

::: proof
Multiply the unit-length identity by $X_i^2$ and take expectations to get $a+(d-1)b=1/d$. In the expansion of the rotated fourth power, sign symmetry cancels the terms with odd exponents. What remains is $(a+3b)/2$, so $2\Delta=a-3b$. Solving these two equations gives the displayed coefficients. The full proof is checked by the Lean kernel.
:::

Uniform sphere measure is invariant under the $45^\circ$ rotation, so $\Delta=0$ in that case.

For any $\varepsilon>0$, Markov's inequality applied to $X_i^4$ gives $\Pr(\lvert X_i\rvert\ge\varepsilon)\le a/\varepsilon^4$. This is smaller than the second-moment bound above when $\varepsilon^2>da$. In three dimensions the axis law gives $a=1/3$, while the uniform sphere gives $a=1/5$. Choose a signed coordinate direction with probability $2/5$ and a normalized cube vertex with probability $3/5$, choosing uniformly within each group. The resulting law has $a=(2/5)(1/3)+(3/5)(1/9)=1/5$. It puts probability $2/15$ at $\lvert X_1\rvert=1$. Equal fourth moments can give different probabilities outside the belt.

The sphere constraint gives a sharper answer than either Markov estimate. Write $y_i=X_i^2$ for the energy in coordinate $i$. The energies sum to one on every draw, so the number of coordinates that meet a threshold is constrained by the fourth moment.

::: {.theorem #thm-spherical-fourth-tail title="Sharp spherical coordinate tail at a fixed fourth moment" lean="D5/S3/Topology/Measures/SphericalFourthTail.sharp_closed_tail"}
Let $d\ge1$ and let $X$ have a probability law on the real unit sphere invariant under coordinate permutations. Fix $0<t\le1$ and $c=d\,\mathbb E X_i^4$. The possible values of $c$ are $[1/d,1]$. At a given $c$ in this interval the largest closed tail probability $\Pr(X_i^2\ge t)$ is $F(c)/d$.

Set $K=\min(d,\lfloor 1/t\rfloor)$ and $U=(1-(K-1)t)^2+(K-1)t^2$. If $t>1/d$, set
$$
L_j=jt^2+\frac{(1-jt)^2}{d-j}\qquad(0\le j\le K).
$$
For each $j<K$, on $[L_j,L_{j+1}]$, interpolate linearly from $F(L_j)=j$ to $F(L_{j+1})=j+1$. Set $m=L_K$. If $t\le1/d$, take $m=1/d$ and omit those increasing segments. In both cases,
$$
F(c)=
\begin{cases}
K, & m\le c\le U,\\
1+\dfrac{1-c}{2t-Kt^2}, & U\le c\le 1.
\end{cases}
$$
The formulas agree at shared endpoints. A mixture of at most two finite signed-permutation orbit laws attains each maximum.
:::

Let $k$ be the number of coordinates with $y_i\ge t$ on one draw, and let $q=\sum_i y_i^2$. Permutation invariance gives $\mathbb E k=d\,\Pr(X_i^2\ge t)$ and $\mathbb E q=c$. For a fixed $k\ge1$, subtract $t$ from each counted coordinate and concentrate the remaining mass in one coordinate to get the largest $q$. When $t>1/d$, set each counted coordinate to $t$ and split the remaining mass equally to get the smallest $q=L_k$. These endpoints give piecewise affine bounds on the count. Take the square roots of the adjoining extremal profiles, average over signed permutations, and mix at weights that yield the prescribed $c$. The following exact frozen substeps make those endpoints explicit.

For a simplex profile, its closed count is bounded by the largest integer $K$ allowed by both $K\le d$ and $Kt\le1$, and its energy lies in $[1/d,1]$. The squared-coordinate identity and permutation expectation identify the energy variable. [Count cap](lean:D5/S3/Topology/Measures/SphericalFourthTail.counted_card_le) · [Dimension bound](lean:D5/S3/Topology/Measures/SphericalFourthTail.maxCount_le) · [Threshold bound](lean:D5/S3/Topology/Measures/SphericalFourthTail.maxCount_mul) · [Largest count](lean:D5/S3/Topology/Measures/SphericalFourthTail.le_maxCount) · [Energy range](lean:D5/S3/Topology/Measures/SphericalFourthTail.energy_range) · [Squared profile identity](lean:D5/S3/Topology/Measures/SphericalFourthTail.fourthSum_eq) · [Fourth-sum expectation](lean:D5/S3/Topology/Measures/SphericalFourthTail.integral_fourthSum).

For $t>1/d$ the cap is strictly below $d$. The lower energies start at $1/d$ and their consecutive differences are positive. Every profile lies above the corresponding lower support; each initial secant supports all the lower knots. The final support has positive denominator, and the upper knot satisfies its endpoint identity. [Cap below dimension](lean:D5/S3/Topology/Measures/SphericalFourthTail.maxCount_lt_iff) · [First knot](lean:D5/S3/Topology/Measures/SphericalFourthTail.lowerEnergy_zero) · [Lower support](lean:D5/S3/Topology/Measures/SphericalFourthTail.lowerEnergy_le) · [Knot difference](lean:D5/S3/Topology/Measures/SphericalFourthTail.lowerEnergy_sub) · [Positive spacing](lean:D5/S3/Topology/Measures/SphericalFourthTail.lowerEnergy_step_pos) · [Initial affine support](lean:D5/S3/Topology/Measures/SphericalFourthTail.initial_support) · [Final support](lean:D5/S3/Topology/Measures/SphericalFourthTail.final_support) · [Positive denominator](lean:D5/S3/Topology/Measures/SphericalFourthTail.final_den_pos) · [Final endpoint](lean:D5/S3/Topology/Measures/SphericalFourthTail.final_endpoint).

The lower, uniform, upper and plateau-start profiles attain their prescribed energies and counts. Rooting a simplex profile and averaging its signed permutations preserves the closed count; the mixture law has the prescribed weighted fourth moment. [Lower profile](lean:D5/S3/Topology/Measures/SphericalFourthTail.lower_profile) · [Uniform profile](lean:D5/S3/Topology/Measures/SphericalFourthTail.uniform_profile) · [Upper profile](lean:D5/S3/Topology/Measures/SphericalFourthTail.upper_profile) · [Plateau start](lean:D5/S3/Topology/Measures/SphericalFourthTail.plate_profile) · [Orbit count](lean:D5/S3/Topology/Measures/SphericalFourthTail.orbit_root_count) · [Mixture weight](lean:D5/S3/Topology/Measures/SphericalFourthTail.mix_parameters) · [Orbit mixture moment](lean:D5/S3/Topology/Measures/SphericalFourthTail.orbitMix_root_moment).

For $d=3$, $a=1/5$ and $t=1/2$, we have $c=3/5$. Give weight $4/5$ to the orbit with squared coordinates $(1/2,1/2,0)$ and weight $1/5$ to the axis orbit. The first has two coordinates at the closed threshold and the second has one. The resulting tail is $(\frac45\cdot2+\frac15\cdot1)/3=3/5$. The second- and fourth-moment Markov bounds give $2/3$ and $4/5$, respectively.

A single-coordinate tail measures how often one specified coordinate crosses a threshold. To count simultaneous crossings by two different coordinates, use the number $N_t$ of coordinates with $X_i^2\ge t$. There are $N_t(N_t-1)$ ordered pairs of qualifying coordinates. Permutation invariance gives each specified ordered pair the same probability.

::: {.theorem #thm-spherical-fourth-pair-tail title="Sharp simultaneous spherical coordinate tail" lean="D5/S3/Topology/Measures/SphericalFourthPairTail.sharp_closed_pair_tail"}
Let $d\ge2$, $0<t\le1$ and $c=d\,\mathbb E X_i^4\in[1/d,1]$. Keep the closed count cap $K$ and the knots $L_j$, $m$ and $U$ from the single-coordinate result. Put $W_j=j(j-1)$. The maximum simultaneous probability for two specified distinct coordinates is $G(c)/(d(d-1))$. If $K=1$, then $G(c)=0$ throughout. For $K\ge2$, the formula is as follows.

- When $t>1/d$, set $J=\min(K,\lfloor d/2\rfloor+1)$. The increasing part of $G$ connects $(1/d,0)$ directly to $(L_J,W_J)$, then connects $(L_j,W_j)$ to $(L_{j+1},W_{j+1})$ for each $J\le j<K$.
- On $m\le c\le U$, the value is $W_K$. For $t\le1/d$, this is the first interval and $m=1/d$.
- On $U\le c\le1$, the value is $K(1-c)/(2t-Kt^2)$.

In the regime $t>1/d$, if $d$ is even and $K\ge d/2+1$, the lower knot with count $d/2$ also lies on the first chord. In the regime $t>1/d$, a consecutive segment with a new slope occurs exactly when $K\ge\lfloor d/2\rfloor+2$. At $t=1/k$ with $2\le k\le d$, the profile uniform on $k$ coordinates attains the count cap with all $k$ of those coordinates at the threshold. The plateau reduces to its common endpoint. At $c=1/d$, the optimum is one when $t\le1/d$ and zero when $t>1/d$. At $c=1$, it is zero.

Each line segment is attained by mixing the signed-permutation orbits of its two endpoint profiles.

:::

::: {.proof #pf-spherical-fourth-pair-tail}
The first chord follows from the slopes from the uniform profile. With $A=(dt-1)^2/d$, the slope to the $j$th lower knot for $1\le j\le K$ is $(j-1)(d-j)/A$, which is largest at $J$ among the available counts. For $J\le j<K$, the line through two consecutive lower knots is above every lower knot. Its excess at a count $0\le k\le K$ is $(k-j)(k-j-1)(k+2j-d)/(d-k)\ge0$. These lines have positive slope, so the same bounds hold for any energy at or above its lower knot. On the final interval, multiply the single-count support inequality $(N_t-1)(2t-Kt^2)\le1-\sum_i X_i^4$ by $N_t$, then use $N_t\le K$. Taking expectations gives the corresponding bounds on the pair count.

:::

For $d=6$, $t=1/5$ and $c=17/100$, take the uniform squared profile with weight $3/4$ and $(1/5,1/5,1/5,1/5,1/10,1/10)$ with weight $1/4$. The latter profile has fourth energy $9/50$ and contributes twelve ordered pairs each time it is chosen. The mixture has average pair count three, so the maximum probability for a specified pair is $3/30=1/10$.

A strict threshold can change the optimum when the closed optimizer puts mass on the boundary. In the example above, $d=3$, $c=3/5$ and $t=1/2$, at most one squared coordinate can exceed $1/2$. The closed optimizer at threshold $3/5$ attains $1/3$, and its threshold event is contained in the strict event at $1/2$. Thus the strict maximum is $1/3$.

::: {.theorem #thm-spherical-fourth-strict-tail title="Sharp strict coordinate tail and attainment" lean="D5/S3/Topology/Measures/SphericalFourthStrictTail.isLUB_strict_tail D5/S3/Topology/Measures/SphericalFourthStrictTail.sharp_strict_tail D5/S3/Topology/Measures/SphericalFourthStrictTail.isGreatest_strict_tail_iff"}
Under the same assumptions on the spherical law and the fourth moment, the supremum of $\Pr(X_i^2>t)$ for $0<t<1$ is the right-hand limit of the closed optima as the threshold decreases to $t$. At $t=1$, the strict event is empty.

For $0<t<1$, let $K$ be the largest integer $0\le j\le d$ with $jt<1$. In particular, at $t=1/k$ with $2\le k\le d$, we have $K=k-1$. Use this $K$ in the formula for $U$ above. If $t>1/d$, use the same knots $L_j$ and set $m=L_K$. If $t\le1/d$, set $m=1/d$. The strict supremum is the following count divided by $d$.

- At $c=1/d$, the count is $d$ when $t<1/d$ and zero otherwise.
- For $c>1/d$ and $t>1/d$, interpolate from $j$ to $j+1$ on $L_j<c\le L_{j+1}$ for each $0\le j<K$.
- For $m<c<U$, the count is $K$. For $U\le c\le1$, it is $1+(1-c)/(2t-Kt^2)$.

For $0<t<1$, an admissible law attaining the supremum exists exactly when $c=1/d$, $c=1$, or $m<c<U$. At $t=1$, every admissible law attains zero.
:::

::: {.proof #pf-spherical-fourth-strict-tail}
Fix an admissible law. As the threshold decreases to $t$ from above, the closed events increase to the strict event. Continuity from below bounds its probability by the limit of the closed optima. Each closed optimizer at a higher threshold has strict probability at least as large as its closed probability there. This gives the reverse inequality. In a sufficiently small right-hand neighborhood of $t$, the closed count cap equals $K$. Taking the limits of the affine pieces gives the formula. At $t=c=1/d$, the smallest fourth moment forces every squared coordinate to equal $1/d$, so the strict count is zero.

The equal-coordinate and axis profiles attain the bounds at the two moment endpoints. In the interior of the plateau, the closed optimizer at a sufficiently close higher threshold still has optimal count $K$ and supplies a strict optimizer. On the increasing pieces above $1/d$, the lower support inequality is strict whenever the strict count is positive. A law with the proposed positive optimal count must give such profiles positive probability, so equality in the integrated bound is impossible. On the final piece below $c=1$, the upper support inequality is strict whenever $\sum_i X_i^4<1$. These profiles have positive probability because $\mathbb{E}\sum_i X_i^4=c<1$. This excludes the remaining cases. For the finite simplex, equality of the energy with $1/d$ or with $1$ respectively characterizes these two profile types. [Uniform energy equality](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.energy_eq_uniform_iff) · [Axis energy equality](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.energy_eq_one_iff).
:::

At a fixed fourth moment, the smallest possible probability also depends on how the threshold treats an equality.

::: {.theorem #thm-spherical-fourth-lower-tails title="Sharp lower spherical coordinate tails at a fixed fourth moment" lean="D5/S3/Topology/Measures/SphericalFourthLowerTailExtrema.boundary_exists D5/S3/Topology/Measures/SphericalFourthLowerTailExtrema.sharp_lower_tails"}
Use the same permutation-invariant probability laws on the real unit sphere, with $0<t\le1$ and $c=d\,\mathbb E X_i^4\in[1/d,1]$. Let $u=1/d$ and $d\ge2$, and write $R_\ge$ and $R_>$ for the infima of the expected counts for $X_i^2\ge t$ and $X_i^2>t$. The corresponding specified-coordinate probabilities are $R_\ge/d$ and $R_>/d$.

- For $0<t<u$, use the knots $L_j=jt^2+(1-jt)^2/(d-j)$, $0\le j<d$. Both lower counts interpolate linearly through $(L_j,d-j)$ and equal one on $[L_{d-1},1]$. The strict minimum always exists. The closed minimum exists exactly when $c=u$ or $c>L_{d-1}$.
- At $t=u$, the strict minimum count is $(c-u)/(1-u)$. The closed minimum is $d$ at $c=u$ and one for $c>u$. Both are attained.
- For $u<t<1$, use the closed cap $K=\lfloor1/t\rfloor$ and put $M=Kt^2+(1-Kt)^2$. Both lower counts are $\max(0,(c-M)/(1-M))$. The strict minimum always exists. The closed minimum exists exactly when $c<M$ or $c=1$.
- At $t=1$, the strict minimum is zero. The closed minimum is zero for $c<1$ and one for $c=1$. Both are attained. When $d=1$, the squared coordinate is always one, so the closed count is one and the strict count is one for $t<1$ and zero for $t=1$.
:::

::: {.proof #pf-spherical-fourth-lower-tails}
For a low threshold, with $k\ge1$ counted coordinates, the sum of their deviations $y_i-t$ is at least $1-dt$. Cauchy–Schwarz yields $\sum_i y_i^2\ge 2t-dt^2+(1-dt)^2/k=L_{d-k}$. The adjacent segments supply affine lower bounds on $k$, so they can be integrated at the prescribed mean energy. At a strict threshold the profile with $d-k$ entries equal to $t$ and $k$ equal to $(1-(d-k)t)/k$ attains the knot. For the closed event, replace the $j$ copies of $t$ by $s<t$ and redistribute the removed mass equally among the other entries. This keeps the count $d-j$ and gives energy $L_j(s)$. For $L_j(t)<c\le L_{j+1}(t)$, choose $s$ sufficiently close to $t$ that $L_j(s)<c\le L_{j+1}(s)$. Mix the two perturbed orbit laws, assigning weight $(c-L_j(s))/(L_{j+1}(s)-L_j(s))$ to the upper knot. Every mixture has moment $c$, and its expected count tends to the stated bound. For $c>L_{d-1}(t)$, mix a perturbed count-one orbit of energy below $c$ with the axis orbit to attain the minimum. The bound is strict when the closed count is less than $d$. Here are the exact low-threshold substeps. [Low energy and strictness](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.low_energy) · [Knot spacing](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.knot_spacing) · [Adjacent affine support](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.low_adjacent_support) · [Strict profile](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.low_strict_profile) · [Perturbed closed profile](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.low_closed_profile).

The strict adjacent and final intervals have exact signed-orbit witnesses. For the closed adjacent interval with $L_j(t)<c\le L_{j+1}(t)$, every positive tolerance admits a witness within that tolerance of the stated lower tail probability; the final interval with $c>L_{d-1}(t)$ has an exact witness. [Strict adjacent witness](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.low_adjacent_strict_orbits) · [Strict final witness](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.low_final_strict_orbits) · [Closed adjacent approximation](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.low_adjacent_closed_orbits) · [Closed final witness](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.low_final_closed_orbits).

For $u<t<1$, the maximum energy when every entry is at most $t$ is $M$. To see this, transfer mass from one of two entries strictly between zero and $t$ to the larger entry until either the smaller becomes zero or the larger reaches $t$. Each such transfer increases the square sum. The packed profile has $K$ entries $t$ and one residual when it is positive. A closed count of zero requires all entries strictly below $t$, which forces energy strictly below $M$. On each draw, $\sum_i y_i^2\le M+(1-M)k$. Mix uniform, packed, or axis profiles to reach the lower bound for the strict comparison. For the closed comparison approximate the packed profile with a convex combination of itself and the uniform profile, and adjust the mixture of orbit laws to hold $c$ fixed. The strict inequalities on the excluded profiles give the stated nonattainment intervals. The capped energy and strict cap are distinct statements; the packed cap profile attains $M$, and a strictly capped simplex can approximate its energy from below. [Capped energy and strictness](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.capped_energy) · [Packed profile](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.packed_cap_profile) · [Cap energy below one](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.cap_energy_lt_one) · [Strict cap approximation](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.strict_cap_approximation).

The high-threshold strict lower bound is attained by an orbit mixture; for the closed event a zero witness exists when $c<M$, and at $M\le c\le1$ the theorem gives witnesses within every positive tolerance of the stated lower value. [High strict witness](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.high_strict_orbits) · [High closed zero witness](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.high_zero_closed_orbits) · [High closed approximation](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.high_final_closed_orbits).

The mean-threshold formulas and the limiting cases also have explicit orbit witnesses. [Mean strict witness](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.mean_strict_orbits) · [Mean closed witness](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.mean_closed_orbits) · [Uniform strict witness](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.uniform_strict_orbit) · [Uniform closed witness](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.uniform_closed_orbit) · [Axis closed witness](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.axis_closed_orbit) · [Terminal witnesses](lean:D5/S3/Topology/Measures/SphericalFourthLowerTail.terminal_orbits).
:::

At $t=u$, the uniform profile has strict count zero and the axis profile has strict count one. For $d=3$ and $c=2/3$, give them equal weights. This attains probability $1/6$ for the strict event, while the closed event has minimum $1/3$. Thus the same fourth moment can produce different lower endpoints for the two threshold conventions.

Separately from uniform sphere measure and random-circuit gradient laws, when a nonnegative summable sequence $\lambda_j \ge 0$ obeys a finite trace identity $\sum_{j=0}^\infty \lambda_j = \frac{R W}{\pi}$, the frozen theorem in `FiniteRankConcentrationModeBound` provides a **sufficient counting upper bound** on the number of modes above any threshold $\tau > 0$. (Keep its scope exact: summability is a sufficient condition for the upper bound $RW/(\pi\tau)$, not a necessary condition even for finite superlevel sets — for instance, the non-summable harmonic sequence $\lambda_j = 1/(j+1)$ also has finitely many terms above each $\tau > 0$ — and a finite trace budget neither prevents zero gradients nor provides an escape from barren plateaus, as finite-dimensional density matrices already have unit trace.)

::: {.corollary #cor-finite-trace-mode-budget title="Finiteness and Cardinality Bound for Super-Threshold Concentration Modes" lean="D5/S3/Observer/Tomography/FiniteRankConcentrationModeBound.finite_rank_concentration_mode_bound"}
Let $\lambda : \mathbb{N} \to \mathbb{R}$ and $R, W, \tau \in \mathbb{R}$ satisfy $\lambda_j \ge 0$ for all $j \in \mathbb{N}$, summability with $\sum_{j=0}^\infty \lambda_j = \frac{R W}{\pi}$, and $\tau > 0$. Then the superlevel set $S_\tau = \{j \in \mathbb{N} \mid \tau \le \lambda_j\}$ is finite, and

$$
|S_\tau| \le \frac{R W}{\pi \tau}.
$$
:::

::: proof
Summability of nonnegative $\lambda$ forces $\lambda_j \to 0$, so only finitely many indices satisfy $\tau \le \lambda_j$; summing over $S_\tau$ gives $|S_\tau|\,\tau \le \sum_{j \in S_\tau} \lambda_j \le \sum_{j=0}^\infty \lambda_j = \frac{RW}{\pi}$, and dividing by $\tau$ yields the bound. The full proof is checked by the Lean kernel.
:::

::: {.viz src="eth-horizon-crossover" preset="geometric" height="500"}
**The geometric spectrum: three clear the line, the wall stands at 8.** The geometric spectrum $\lambda_j = 2^{-(j+1)}$ of step 5 of [@ex-cluster-shift-and-gradient], whose total is the trace budget $RW/\pi = 1$. At the amber threshold $\tau = \frac{1}{8}$ three cyan bars clear the line, $j = 0, 1, 2$, each with an amber notch at the height $\tau$ to show that it pays at least $\tau$; the notches add up to no more than the whole budget, so the count $3$ stays short of the magenta wall $RW/(\pi\tau) = 8$, which is [@cor-finite-trace-mode-budget].
:::

Note that [@cor-finite-trace-mode-budget] does not separately assume $R > 0$ or $W > 0$ (the trace identity $\sum_j \lambda_j = RW/\pi$ with $\lambda_j \ge 0$ implies only that the product satisfies $R W \ge 0$, not that $R \ge 0$ and $W \ge 0$ individually — for instance, $R = -\pi$ and $W = -1$ satisfy all hypotheses), and it concerns a sufficient spectral superlevel counting bound rather than learnability, uniform sphere measure, random-circuit gradients, or a barren-plateau tail bound.

The short film below strings the chapter's two frozen results together: a quarter turn each way measures the slope, the commutator rate of a projection probability stands behind that slope, and a finite trace budget caps the number of modes above a threshold.

::: {.film src="slope-from-two-turns"}
**Two turns measure a slope (2 min 30 s).** The amber arrow rests at $\theta = 60^\circ$ with height $f = \cos\theta = 0.5$, the average of many runs; two dashed cyan arrows turn $90^\circ$ back and $90^\circ$ forward and read $0.866$ and $-0.866$, and half their difference, $-0.866$, is exactly the slope of the dashed white tangent, and wherever the arrow goes half the difference still equals the tangent's slope; the magenta $\pm 30^\circ$ chord is $4.5\%$ too shallow. The shadow on the wall and the dashed violet arrow a quarter turn ahead are an analogy; the two-point rule for one involutory Pauli rotation is a literature result ([@rem-parameter-shift-rule-literature]). The general rule behind the tangent is [@prop-measurement-gradient-flow]: on the dial with $H = Y/2$ and $P = \rho = \lvert 0\rangle\langle 0\rvert$ the probability changes at $t = \pi/3$ (the arrow at $60^\circ$) at the rate $-\sqrt{3}/4 \approx -0.433$, twice of which is the slope of the height; with the generator $Z/2$, which commutes with the projector, the amber arrow spins about the violet measured axis and the probability stays at $0.75$. Splitting a dollar so that at most ten people get a dime is an analogy; for the geometric spectrum $\lambda_j = 2^{-(j+1)}$, as the amber threshold drops to $\tau = \frac{1}{8}$, three cyan bars clear the line and the magenta wall stands at $8$ ([@cor-finite-trace-mode-budget]). Barren plateaus of random circuits are literature results, and the mode count cannot stop a slope from vanishing; every number in the film is computed on screen.
:::

::: {.example #ex-cluster-shift-and-gradient title="One Teleportation, Two Shifts, and One Spherical Descent"}
1. **Cluster teleportation and adaptive feedforward**: Set input $\lvert\psi\rangle = a\lvert 0\rangle + b\lvert 1\rangle$, ancilla $\lvert +\rangle$, and apply $\mathrm{CZ}$. Measuring the first qubit in $\lvert\pm_\alpha\rangle = (\lvert 0\rangle \pm e^{i\alpha}\lvert 1\rangle)/\sqrt{2}$ with outcome $s \in \{0, 1\}$ leaves the unnormalized second qubit

   $$
   \frac{1}{\sqrt{2}}\,X^s H \operatorname{diag}(1, e^{-i\alpha})\lvert\psi\rangle,
   $$

   with probability $1/2$ per branch for normalized input. Up to global phase, the byproduct-corrected output is $H R_z(-\alpha)\lvert\psi\rangle$. With input $\lvert 0\rangle$ and $\alpha = \pi/3$, both corrected branches give $\lvert +\rangle$. Because $X$ flips the sign of subsequent $Z$-rotation angles, later measurement bases require outcome-dependent adaptation; a 1D wire is not by itself a universal entangling resource, whereas a suitable 2D cluster state is universal.
2. **Exact parameter shift for a single Pauli rotation**: For a single occurrence of $R_P(\theta) = e^{-i\theta P/2}$ ($P = P^*$, $P^2 = I$) and a fixed state and observable, $f(\theta) = c + a\cos\theta + b\sin\theta$ satisfies $\partial_\theta f = \frac{1}{2}[f(\theta + \pi/2) - f(\theta - \pi/2)]$. For $f(\theta) = \langle 0\rvert R_y(\theta)^* Z R_y(\theta)\lvert 0\rangle = \cos\theta$ at $\theta = \pi/3$, we have $f(\pi/3) = 1/2$, $f(5\pi/6) = -\sqrt{3}/2$, $f(-\pi/6) = \sqrt{3}/2$, and

   $$
   \partial_\theta f\Bigl(\frac{\pi}{3}\Bigr) = \frac{1}{2}\Bigl(-\frac{\sqrt{3}}{2} - \frac{\sqrt{3}}{2}\Bigr) = -\frac{\sqrt{3}}{2} \approx -0.8660254038
   $$

   (while $p_0 = (1 + f)/2$ has derivative $-\sqrt{3}/4$, with instantaneous Bloch speed $|\dot{\vv{r}}| = 1$ and Fubini–Study speed $ds_{\mathrm{FS}}/d\theta = 1/2$). A shared parameter appearing in multiple gates requires a sum of partial derivatives, and a general generator has different shifts and weights; moreover, this example illustrates the two-term parameter-shift identity ([@rem-mbqc-gradients-literature]) and instantaneous Fubini–Study / Bloch speed rather than a pure-ket derivative theorem requiring a horizontal gauge hypothesis $\langle\psi(\theta)\mid\psi'(\theta)\rangle = 0$ (whereas the centered rotors $R_y(\theta)\lvert 0\rangle = (\cos\frac{\theta}{2}, \sin\frac{\theta}{2})^\top$ and $R_z(\theta)\lvert +\rangle = \frac{1}{\sqrt{2}}(e^{-i\theta/2}, e^{i\theta/2})^\top$ satisfy $\langle\psi(\theta)\mid\psi'(\theta)\rangle = 0$, an uncentered equator lift $\lvert\psi_{\mathrm{eq}}(\theta)\rangle = \frac{1}{\sqrt{2}}(1, e^{-i\theta})^\top$ has $\langle\psi_{\mathrm{eq}}(\theta)\mid\psi'_{\mathrm{eq}}(\theta)\rangle = -i/2 \neq 0$ and an asymmetric relative-phase parameterization $\lvert\psi_{\mathrm{rel}}(\theta)\rangle = (\cos\frac{\theta}{2}, e^{i\theta}\sin\frac{\theta}{2})^\top$ has $\langle\psi_{\mathrm{rel}}(\theta)\mid\psi'_{\mathrm{rel}}(\theta)\rangle = i\sin^2\frac{\theta}{2}$, equal to $i/4 \neq 0$ at $\theta = \pi/3$, whereas the density-matrix commutator flow [@prop-measurement-gradient-flow] is automatically invariant under local phase choices).
3. **Spherical gradient and discrete retraction**: On unit $S^2$, take $V(r) = r_z$ at $r = (\sqrt{3}/2, 0, 1/2)$. The induced-sphere gradient is

   $$
   \operatorname{grad}_{S^2} V(r) = \vv{e}_3 - r_z r = \Bigl(-\frac{\sqrt{3}}{4},\; 0,\; \frac{3}{4}\Bigr), \qquad \norm{\operatorname{grad}_{S^2} V(r)}^2 = \frac{3}{4},
   $$

   so along $\dot{r} = -\operatorname{grad} V$ one has $dV/dt = -3/4$ at this point. Taking a discrete step $\eta = 0.1$ followed by norm retraction (a discrete illustration rather than the exact continuous flow of [@thm-riemannian-gradient-dissipation]) gives

   $$
   r' = \Bigl(\frac{21\sqrt{3}}{2\sqrt{403}},\; 0,\; \frac{17}{2\sqrt{403}}\Bigr) \approx (0.90593576,\; 0,\; 0.42341516), \qquad V(r') \approx 0.42341516 < 0.5.
   $$

   Notice also that the tangent gradient field $\operatorname{grad}_{S^2} V(r) = \vv{e}_3 - r_z r$ vanishes at the north and south poles $r = \pm \vv{e}_3$ ($r_z = \pm 1$), with Poincaré–Hopf index sum $1 + 1 = 2 = \chi(S^2)$ — a direct manifestation of the **Hairy Ball Theorem** of [Chapter 10](ch10-gram-geometry-and-order.md) ([@rem-gram-hairy-ball-literature], literature result, not formalized in this book) in spherical variational optimization: because $\chi(S^2) = 2 \neq 0$, $S^2$ admits no nowhere-vanishing smooth tangent descent field, so every smooth spherical cost landscape necessarily harbors critical equilibria (extrema or saddle singularities) where the Riemannian gradient vanishes.

4. **Equatorial concentration on $S^{2^n - 1}$**: For a uniform real unit vector in $\mathbb{R}^d$ with $d = 2^n$, symmetry gives $\mathbb{E}[x_1^2] = 1/d$, hence $\Pr(|x_1| \ge \varepsilon) \le 1/(d\varepsilon^2)$. With $n = 20$ and $\varepsilon = 0.1$,

   $$
   \Pr\bigl(|x_1| \ge 0.1\bigr) \le \frac{100}{1{,}048{,}576} \approx 9.53674316 \times 10^{-5},
   $$

   so at least $99.9904633\%$ of the sphere lies in the equatorial belt $|x_1| < 0.1$ (a literature second-moment/Markov bound, not a proven circuit-gradient law or a universal $99.999\%$ statement).
5. **Explicit check of the frozen spectral mode bound**: Instantiating [@cor-finite-trace-mode-budget] with $\lambda_j = 2^{-(j+1)}$, $R = \pi$, $W = 1$, and $\tau = 1/8$, the eigenvalues sum to $1 = RW/\pi$, precisely $j \in \{0, 1, 2\}$ satisfy $\lambda_j \ge 1/8$, and $3 \le RW/(\pi\tau) = 8$.
:::

::: {.viz src="equator-concentration" height="560"}
**Concentration at the equator: the full lab.** The rail is the dimension $d = 2^n$ ($n$ from 1 to 20); change the belt half-width $\varepsilon$ or redraw the points. The small plot shows the width $1/\sqrt{d}$, the exact outside share and the Markov bound $1/(d\varepsilon^2)$ on logarithmic axes.
:::

::: {.remark #rem-mbqc-gradients-literature title="One-Way Quantum Computing, Parameter Shift, Natural Gradients, and Barren Plateaus (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** Four bodies of literature govern the algorithms and high-dimensional asymptotics discussed in this chapter:

1. **Measurement-based quantum computing (MBQC)** (R. Raussendorf & H. J. Briegel, *Phys. Rev. Lett.* **86**, 5188, 2001, DOI [10.1103/PhysRevLett.86.5188](https://doi.org/10.1103/PhysRevLett.86.5188)): Universal MBQC requires resource entanglement (such as a 2D cluster state), destructive single-qubit measurements, outcome randomness, Pauli byproduct corrections, and adaptive classical feedforward. The frozen branch-sum identity [@lemma-measurement-branch-sum] does not prove teleportation or computational universality.
2. **Parameter-shift rule** (M. Schuld et al., *Phys. Rev. A* **99**, 032331, 2019, DOI [10.1103/PhysRevA.99.032331](https://doi.org/10.1103/PhysRevA.99.032331)): The exact two-sample shift rule $\partial_\theta f = \frac{1}{2}[f(\theta + \pi/2) - f(\theta - \pi/2)]$ requires a single occurrence of the parameter $\theta$ in a gate $e^{-i\theta P/2}$ generated by a Hermitian involution $P = P^*, P^2 = I$. [@prop-measurement-gradient-flow] (cross-referencing Chapter 7's [@prop-projection-probability-flow]) certifies the infinitesimal commutator derivative and its realness, not the two-sample finite-shift identity.
3. **Quantum natural gradient** (J. Stokes et al., *Quantum* **4**, 269, 2020, DOI [10.22331/q-2020-05-25-269](https://doi.org/10.22331/q-2020-05-25-269)): On pure-state rays, natural gradient descent uses the Fubini–Study metric (up to a stated constant); for $\lvert\psi(\theta, \varphi)\rangle$, $ds_{\mathrm{FS}}^2 = (d\theta^2 + \sin^2\theta\,d\varphi^2)/4$, so the unit-Bloch-sphere gradient and Fubini–Study gradient differ by a factor of four in these coordinates, and singular parameter-space metrics require quotient or pseudoinverse regularization. [@thm-riemannian-gradient-dissipation] is conditional on the negative Riesz gradient ODE and does not prove convergence, global optimality, or geodesic trajectories.
4. **Measure concentration and barren plateaus** (J. R. McClean et al., *Nat. Commun.* **9**, 4812, 2018, DOI [10.1038/s41467-018-07090-4](https://doi.org/10.1038/s41467-018-07090-4); M. Cerezo et al., *Nat. Commun.* **12**, 1791, 2021, DOI [10.1038/s41467-021-21728-w](https://doi.org/10.1038/s41467-021-21728-w)): Exponentially vanishing gradient variance in parametrized quantum circuits depends on the random-circuit distribution, unitary $2$-design assumptions, observable locality, and circuit depth. The real-amplitude sphere $S^{2^n - 1}$ is a restricted state model (general normalized complex $n$-qubit vectors lie on $S^{2^{n+1} - 1}$, with physical rays in $\mathbb{CP}^{2^n - 1}$), and neither equator concentration by itself nor the spectral trace budget [@cor-finite-trace-mode-budget] proves exponentially small circuit gradients.
:::

---

### 12.4.1 Summary of Part III: One Sphere Closed, Many Spheres Ready to Entangle {#summary-of-part-iii-one-sphere-closed-many-spheres-ready-to-entangle}

Across Part III ([Chapter 9](ch09-axes-and-state-addressing.md) through Chapter 12), backed by Lean-verified theorem blocks, we have closed the single-qubit sphere from static axes to dynamical hardware and measurement-driven computation:

- **Chapter 9** established the existence of a common unit normal to any vector pair in $\mathbb{R}^3$ ([@lemma-three-axis-normal]), traced two-angle addressing from the North Pole, proved finite-word generation of $\mathrm{SO}(3)$ from any two noncollinear axes ([@thm-two-axis-finite-word]), showed with the Lie–Trotter formula ([@thm-lie-trotter]) that alternating ever smaller rotations about two axes tends to the single rotation with the summed generator, and locked the minimal size of an open orthogonality-free cover of $S^2$ at $6$ via an explicit rational six-axis cover ([@prop-rational-six-axis-cover]) and matching topological lower bound ([@cor-six-colors-necessary]);
- **Chapter 10** separated sequential instrument order ([@prop-static-sequential-separation]) and the Hairy Ball / Hopf obstructions on $S^2$ from the global rotor frame on $S^3$, proved that equal full complex Gram matrices $B^* B = A^* A$ reconstruct state families up to a common ambient unitary $U$ ([@thm-gram-unitary-reconstruction], [@lemma-unit-gram-equality]), computed complex latitude overlaps ([@cor-latitude-complex-overlap]), and showed that the three-point Bargmann trace is a scalar part plus the oriented volume of the three Bloch vectors ([@thm-qubit-bargmann-bloch]);
- **Chapter 11** proved eigenvector exponentiation ([@lemma-exponential-on-eigenline]) and energy-eigenstate stationarity ([@thm-hermitian-eigenstate-stationary]), juxtaposed the rotating-frame microwave pulse-area model ([Chapter 11](ch11-pulses-and-virtual-z.md) [@rem-rwa-pulse-area-literature]), bounded the real trace error of three ordered pulse kernels ([@prop-ordered-pulse-error]), and established the observer pullback trace identity ([@cor-frame-pullback-readout]) alongside passive virtual-$Z$ phase-reference scheduling ([Chapter 11](ch11-pulses-and-virtual-z.md) [@rem-virtual-z-scheduling-literature]);
- **Chapter 12** connected record-measurement branch conservation ([@lemma-measurement-branch-sum]) and commutator probability flow ([@prop-measurement-gradient-flow]) to MBQC and parameter-shift gradients, proved the Riemannian gradient-dissipation identity ([@thm-riemannian-gradient-dissipation]), and contrasted high-dimensional equatorial concentration with finite-trace spectral mode bounds ([@cor-finite-trace-mode-budget]).

In **Part IV (*Entangled Resonance — Many Spheres*)**, we step beyond a single Bloch sphere to see how multiple spheres lock together through tensor-product correlation planes to produce Bell entanglement, the $45^\circ$ CHSH inequality violation, stabilizer codes, and the grand unification of quantum algorithms.
