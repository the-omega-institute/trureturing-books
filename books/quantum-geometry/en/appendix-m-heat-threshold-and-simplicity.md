# Heat Thresholds and Local Zero Multiplicity {#sec-appm-heat-threshold-simplicity}

Spectral location and spectral multiplicity are different readings. The [heat flow in Section 31.3](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md#rem-ch34-heat-flow-strip) gives a global threshold for real zeros; this section explains why a zero threshold still leaves endpoint multiplicity undecided. Everything below is a **manual derivation, not checked in Lean**: first continue a simple zero locally, then construct an entire heat flow with only simple endpoint zeros and quantify its escape scale, and finally apply compact stability to the actual $H_t$. This parallels the information boundary in the [finite-trace simplicity criteria](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/en/appendix-c.md): control in every finite window does not automatically supply one global margin.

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

## Sharp escape scales in the two-frequency countermodel

The qualitative escape above can be quantified. Keep the same $F$ and $\alpha$, and let $0<\tau\le1/100$, $h=\sqrt\tau$. This is a **manual derivation, not checked in Lean**; the constants are chosen for easy verification, and sharpness refers to the exponents.

::: {.remark #rem-appm-quantitative-heat-escape title="Nonreal zeros escape horizontally at order τ⁻¹ᐟ² and shrink uniformly vertically at order √τ (manual derivation)"}
Every nonreal zero $z=x+iy$ of $F(-\tau,\cdot)$ satisfies

$$
|x|>\frac1{2h},\qquad 0<|y|<3h.
$$

There is also a simple zero $z_+$ satisfying

$$
|\operatorname{Re}z_+|<\frac{5000}{h},\qquad
h<\operatorname{Im}z_+<2h.
$$

Consequently, the first horizontal location of a nonreal zero,

$$
R(\tau):=\min\{|\operatorname{Re}z|:F(-\tau,z)=0,\ z\notin\mathbb R\}
$$

exists and obeys $1/(2\sqrt\tau)<R(\tau)<5000/\sqrt\tau$. Conjugation and evenness give the reflected zeros.
:::

**A lower bound for every nonreal zero.** Divide by the nonzero scalar $e^{-\tau}$. The zeros in question are exactly those of

$$
f_\tau(z)=\cos z+c\cos(\alpha z),\qquad c=e^{\tau/2}>1
$$

Set $u=|y|>0$ and

$$
A=\frac{\cosh u}{\cosh(\alpha u)},\qquad
B=\frac{\sinh u}{\sinh(\alpha u)}.
$$

The real and imaginary equations are $A\cos x=-c\cos(\alpha x)$ and $B\sin x=-c\sin(\alpha x)$. Since $A\ge1$ and monotonicity of $\sinh v/v$ gives $B\ge1/\alpha=\sqrt2$, summing squares yields

$$
\begin{aligned}
c^2&=A^2\cos^2x+B^2\sin^2x\ge1+\sin^2x,\\
c^{-2}&=\frac{\cos^2(\alpha x)}{A^2}
          +\frac{\sin^2(\alpha x)}{B^2}
       \le1-\tfrac12\sin^2(\alpha x).
\end{aligned}
$$

Thus $\sin^2x\le e^\tau-1\le2\tau$ and $\sin^2(\alpha x)\le2(1-e^{-\tau})\le2\tau$. Choose nearest integer phases $n,m$ so that $r_1=x-\pi n$ and $r_2=\alpha x-\pi m$ lie in $[-\pi/2,\pi/2]$. The chord bound $|\sin r|\ge2|r|/\pi$ gives

$$
|r_1|,|r_2|\le\frac{\pi\sqrt2}{2}h<3h<\frac\pi2.
$$

The real equation makes the cosines have opposite signs, so $n,m$ have opposite parity. In particular they are not both zero; irrationality of $\sqrt2$ makes the nonzero integer $n^2-2m^2$ satisfy

$$
1\le|n^2-2m^2|=2|\alpha n-m|\,|\alpha n+m|.
$$

The phase errors give $|\alpha n-m|\le(1+\alpha)\sqrt2h/2<3h/2$. On the other hand, $\pi>3$ and $\alpha<3/4$ give

$$
2|\alpha n+m|
 \le2(\alpha|n|+|m|)
 \le\frac{4\alpha|x|+6(1+\alpha)h}{\pi}
 <|x|+4h.
$$

If $|x|\le1/(2h)$, the integer's absolute value would therefore be less than

$$
\frac32h\left(\frac1{2h}+4h\right)
 =\frac34+6\tau\le\frac{81}{100}<1,
$$

a contradiction. The bound holds for every nonreal zero.

**A uniform vertical bound.** Since $B/A=\tanh u/\tanh(\alpha u)>1$, the same squared identity also gives $c\ge A$. The function $A(u)$ is strictly increasing, and the positive series gives $\cosh u-\cosh(\alpha u)\ge u^2/4$. Since $\cosh\alpha<2$, we have $A(1)>1+1/8$; but $c\le1+\tau\le101/100$, so $u<1$. Now $\cosh(\alpha u)<2$ gives $A(u)>1+u^2/8$, hence $u^2<8\tau<9\tau$. The estimates $e^\tau-1\le2\tau$, $e^{\tau/2}-1\le\tau$ and $\cosh1<2$ follow directly from positive series and geometric majorants.

**Finite selection of a Pell phase.** Use the earlier integer recurrence, and set $r=3+2\sqrt2$, $p=22/7>\pi$. Induction gives

$$
M_k+\sqrt2N_k=r^k,\qquad\delta_k=r^{-k}.
$$

Choose the least $k\ge1$ with $\delta_k\le h/(100p)$. Since $\delta_0=1>h/(100p)$, minimality gives

$$
\frac{h}{100pr}<\delta_k\le\frac{h}{100p},\qquad
x_k=2\pi N_k=\frac{\pi}{\sqrt2}(\delta_k^{-1}-\delta_k)
 <\frac{100\pi pr}{\sqrt2h}.
$$

Since $M_k$ is odd and $\alpha x_k=\pi(M_k-\delta_k)$, translation has the exact form

$$
f_\tau(x_k+w)=g(w):=\cos w-c\cos(\alpha w-\pi\delta_k).
$$

For rational $\tau$, the comparison $\delta_k^2\le\tau/(100p)^2$ is exact in $\mathbb Q(\sqrt2)$ and requires no transcendental equality test. Both the number of recurrence steps and the selected integers' bit lengths are $O(\log(1/\tau))$ as $\tau\downarrow0$. This selects a phase; it is not an implemented transcendental zero evaluator. A general real $\tau$ here remains a mathematical parameter.

**A rectangle Rouché certificate.** Let $Q$ be the closed square centered at $i\sqrt2h$, with horizontal and vertical half-width $h/3$. On its boundary,

$$
\frac h3\le|w-i\sqrt2h|<\frac h2,\qquad
|w|<2h,\qquad |v|<2h,\quad v=\alpha w-\pi\delta_k.
$$

Compare with the quadratic

$$
P(w)=-\frac\tau2-\frac{w^2}4
 =-\frac14(w-i\sqrt2h)(w+i\sqrt2h).
$$

Its positive imaginary root is inside $Q$ and its negative root outside. On the boundary, $|w+i\sqrt2h|>2h$, so $|P(w)|>\tau/6$. Put $E(u)=\cos u-1+u^2/2$. The absolute majorant of the cosine series gives

$$
|E(u)|\le\frac{|u|^4\cosh|u|}{24}.
$$

Since $2h\le1/5$, both remainder majorants have hyperbolic cosine less than two. Direct expansion gives

$$
\begin{aligned}
g(w)-P(w)={}&-(c-1-\tau/2)+(c-1)\alpha^2w^2/2\\
 &-c\alpha\pi\delta_kw+c\pi^2\delta_k^2/2+E(w)-cE(v).
\end{aligned}
$$

Using $c<2$, $c-1\le\tau$ and $|\pi\delta_k|<h/100$, the first four terms have moduli at most $\tau^2/4$, $\tau^2$, $\tau/25$ and $\tau/10000$, respectively; the two remainder moduli sum to at most $4\tau^2$. The first bound uses the exponential remainder $\tau^2e^{\tau/2}/8\le\tau^2/4$. Thus throughout the boundary,

$$
|g-P|\le\frac{21}4\tau^2+\frac{401}{10000}\tau
 \le\frac{463}{5000}\tau<\frac\tau{10}<\frac\tau6<|P|.
$$

Rouché's theorem on the rectangle gives exactly one zero of $g$ in $Q$, counted with multiplicity, so it is simple. Translation back gives

$$
|\operatorname{Re}z_+-x_k|<h/3,\qquad
(\sqrt2-1/3)h<\operatorname{Im}z_+<(\sqrt2+1/3)h.
$$

The latter implies $h<\operatorname{Im}z_+<2h$. Since $\pi p<p^2<10$, $r<6$ and $\sqrt2>7/5$,

$$
h|\operatorname{Re}z_+|
 <\frac{100\pi pr}{\sqrt2}+\frac\tau3
 <\frac{30000}7+\frac1{300}<5000.
$$

For fixed $\tau$, the vertical bound puts all nonreal zeros in $|y|<3h$. Also $f_\tau(0)=1+c>0$, so it has only finitely many zeros in a compact rectangle. Use the constructed zero to bound the rectangle's horizontal width, then minimize over its nonempty finite set of nonreal zeros. This establishes the stated $R(\tau)$.

**The finite-height margin.** For every $R>0$, all zeros in the entire vertical strip $|\operatorname{Re}z|\le R$ remain real whenever

$$
0\le\tau\le\min\left\{\frac1{100},\frac1{4R^2}\right\}.
$$

Conversely, for $R\ge50000$, the time $\tau=(5000/R)^2\le1/100$ already produces a nonreal zero in that strip. Thus this model's finite-height backward stability margins have exact order $R^{-2}$. The mechanism is the quadratic-irrational phase bound together with Pell approximation; the heat equation, evenness and a positive frequency measure alone supply no such rate for another flow. We now return to the actual $H_t$, for which neither these constants nor these exponents have been proved.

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
