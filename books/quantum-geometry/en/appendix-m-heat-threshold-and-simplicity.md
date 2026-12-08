# Heat Thresholds and Local Zero Multiplicity {#sec-appm-heat-threshold-simplicity}

Spectral location and spectral multiplicity are different readings. The [heat flow in Section 31.3](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md#rem-ch34-heat-flow-strip) gives a global threshold for real zeros; this section explains why a zero threshold still leaves endpoint multiplicity undecided. Everything below is a **manual derivation, not checked in Lean**: first continue a simple zero locally, then construct an entire heat flow with only simple endpoint zeros, and finally apply compact stability to the actual $H_t$. This parallels the information boundary in the [finite-trace simplicity criteria](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/en/appendix-c.md): control in every finite window does not automatically supply one global margin.

## Simple local zeros and time margins on compact sets

Let $F(t,z)$ be jointly holomorphic on a neighborhood of $\{0\}\times\mathbb C$, respect complex conjugation, and have a nonzero initial entire slice $F(0,\cdot)$ whose zeros are all real and simple. No heat equation is needed yet. At an initial zero $a$, $F_z(0,a)\ne0$; the analytic implicit function theorem gives a unique local zero branch $z(t)$. At real times its conjugate is another continuation of the same zero, so uniqueness makes $z(t)$ real. A simple zero therefore remains real for sufficiently small times of either sign.

The conclusion is uniform on each fixed compact set: for every $R>0$, some $\epsilon_R>0$ makes every zero in $|z|\le R$ real at real times $|t|<\epsilon_R$. To prove this, choose $R'>R$ with no initial zero on $|z|=R'$. Surround the finitely many initial zeros inside by disjoint small disks invariant under conjugation, with closures in $|z|<R'$ and exactly one initial zero each. Let $K$ be the closed disk $|z|\le R'$ with those small disk interiors removed. Then

$$
\eta:=\min_{z\in K}|F(0,z)|>0.
$$

Choose $t_0>0$ small enough for joint holomorphy near the relevant compact set, and put

$$
M:=\max\left\{1,\sup_{|t|\le t_0,\ z\in K}|F_t(t,z)|\right\}<\infty.
$$

Integration along a real time segment gives $|F(t,z)-F(0,z)|<\eta/2$ on $K$ whenever $|t|<\min\{t_0,\eta/(2M)\}$. There are no zeros on $K$; Rouché's theorem gives exactly one zero in each small disk, counted with multiplicity. Conjugation symmetry makes that unique zero real. This covers all zeros in $|z|\le R$; if the initial larger disk contains no zeros, nonvanishing on $K$ suffices.

The quantities $\eta$, $M$ and $\epsilon_R$ may depend on $R$. For a polynomial with finitely many simple real roots, fixed degree additionally lets the finitely many root neighborhoods supply a global short time margin. An entire function's infinite zero set has no such finiteness guarantee.

## An even entire countermodel with only simple endpoint zeros

::: {.remark #rem-appm-simple-heat-endpoint title="A zero threshold can coexist with only simple endpoint zeros (manual derivation)"}
Set

$$
\alpha=\frac1{\sqrt2},\qquad
F(t,z)=e^t\cos z+e^{t/2}\cos(\alpha z).
$$

This jointly entire function is even in $z$, respects conjugation and satisfies $F_t=-F_{zz}$. It is the cosine transform of a positive two-atom frequency measure with heat weights. The set of times at which all its zeros are real is exactly $[0,\infty)$, although every zero of $F(0,\cdot)$ is simple.

**Initial zeros.** The factorization

$$
F(0,z)=2\cos\frac{(1+\alpha)z}{2}\cos\frac{(1-\alpha)z}{2}
$$

gives two lattices of simple real zeros. An intersection would give integers $k,l$ with $z=\pi(k+l+1)$ and $\alpha z=\pi(k-l)$. If $k+l+1\ne0$, this makes $\alpha$ rational; otherwise $z=0$, whereas $F(0,0)=2$. Both are impossible, so the lattices are disjoint.

**Nonnegative times.** Divide by $e^t$ and put $c=e^{-t/2}\le1$. If $x+iy$ with $y\ne0$ were a zero, its real and imaginary equations would give cosine and sine relations whose squared sum is

$$
1=\cos^2x\left(\frac{\cosh y}{c\cosh(\alpha y)}\right)^2
 +\sin^2x\left(\frac{\sinh y}{c\sinh(\alpha y)}\right)^2>1.
$$

Both squared ratios exceed one because $0<\alpha<1$. This excludes every nonreal zero. If a real zero at $t>0$ also had zero derivative, the two equations would give

$$
1=c^2\bigl(\cos^2(\alpha x)+\alpha^2\sin^2(\alpha x)\bigr)\le c^2<1,
$$

another contradiction. Thus the zeros are simple at every nonnegative time as well.

**Every negative time.** Now $c=e^{-t/2}>1$. Start at $(M_0,N_0)=(1,0)$ and use the integer recurrence

$$
M_{k+1}=3M_k+4N_k,\qquad N_{k+1}=2M_k+3N_k.
$$

It preserves $M_k^2-2N_k^2=1$, with $M_k$ odd and $N_k\to\infty$. Hence

$$
\delta_k:=M_k-\sqrt2N_k
 =\frac1{M_k+\sqrt2N_k}\longrightarrow0.
$$

For $x_k=2\pi N_k$, locally uniform convergence in the complex variable $w$ gives

$$
\begin{aligned}
e^{-t}F(t,x_k+w)
 &=\cos w+c\cos(\pi M_k-\pi\delta_k+\alpha w)\\
 &\longrightarrow L_t(w):=\cos w-c\cos(\alpha w).
\end{aligned}
$$

The function $q(y)=\cosh y/\cosh(\alpha y)$ increases strictly from $q(0)=1$ to infinity: its logarithmic derivative for $y>0$ is $\tanh y-\alpha\tanh(\alpha y)>0$. Thus there is exactly one $y_t>0$ with $q(y_t)=c$, and $iy_t$ is a simple zero of $L_t$. Take a disk about it of radius less than $y_t/2$ containing only that zero. Rouché's theorem transfers this nonreal zero to every sufficiently late translate $F(t,x_k+\cdot)$. Every negative time therefore has nonreal zeros arbitrarily far away.

This countermodel has the heat equation, even symmetry, a positive frequency measure and a zero threshold, with no multiple endpoint zero. Its two-atom measure is not the smooth arithmetic kernel of $H_t$ and settles no actual zeta-zero simplicity question. $\square$
:::

## The actual zeta heat flow: what must escape bounded regions?

Use the $H_t$ and kernel $\Phi$ of [@rem-ch34-heat-flow-strip]. For $u\ge0$, factor out the exponential from the $n=1$ term; the remaining sum is bounded by a convergent series with polynomial weights. Thus some $C>0$ satisfies

$$
|\Phi(u)|\le C\exp(9u-\pi e^{4u}).
$$

On every compact complex $(t,z)$ set, each differentiated integrand is bounded by a polynomial in $u$ times $\exp(Tu^2+(Z+9)u-\pi e^{4u})$, where $T,Z$ bound the respective moduli. This is integrable, so repeated differentiation under the integral gives joint entirety, conjugation symmetry and $\partial_tH=-\partial_z^2H$.

Since $H_0(z)=\frac18\xi(\frac12+iz/2)$, a nontrivial zero $\rho=\frac12+i\gamma$ corresponds to $a=2\gamma$, and

$$
H_0'(a)=\frac{i}{16}\xi'(\rho).
$$

In the critical strip, the factor multiplying zeta in $\xi(s)=\frac12s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)$ is holomorphic and nonzero, as is the derivative of the affine substitution. Multiplicity is therefore preserved. The frozen theorem [@conj-riemann-hypothesis] locates the real zeros; $\xi'(\rho)\ne0$ remains the additional simplicity question.

Combining frozen RH with the literature result of Rodgers and Tao (*Forum Math. Pi* **8**, e6, 2020, DOI [10.1017/fmp.2020.6](https://doi.org/10.1017/fmp.2020.6), Section 1) gives $\Lambda=0$. Its conclusion and compact stability under an assumption of simplicity have the respective quantifiers

$$
\begin{aligned}
\Lambda=0&\ \Longrightarrow
 \forall t<0\ \exists z\notin\mathbb R:\ H_t(z)=0,\\
\text{simplicity}&\ \Longrightarrow
 \forall R>0\ \exists\epsilon_R>0\ \forall t\in(-\epsilon_R,0):\\
&\hspace{22mm} H_t(z)=0,\ |z|\le R\ \Longrightarrow\ z\in\mathbb R.
\end{aligned}
$$

They can hold together. Specifically, **if** all zeros of $H_0$ are simple, then for every $t_n<0$ tending to zero and every choice of nonreal zeros $z_n$ at those times, $|z_n|\to\infty$. For each $R$, eventually $|t_n|<\epsilon_R$, so every such $z_n$ lies outside the radius-$R$ disk. This gives no escape rate and no positive time margin independent of $R$.

Conversely, suppose $t_n\to0$ and corresponding nonreal zeros have a bounded subsequence. Pass to a further subsequence $z_n\to a$. Continuity gives $H_0(a)=0$, and RH makes $a$ real. If this zero were simple, its unique local continuation at real times would exclude nearby nonreal zeros, a contradiction. Such bounded accumulation would therefore detect a multiple initial zero; $\Lambda=0$ alone supplies no such accumulation. Simplicity of the actual zeta zeros remains open.
