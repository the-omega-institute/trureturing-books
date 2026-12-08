# Heat Thresholds and Local Zero Multiplicity {#sec-appm-heat-threshold-simplicity}

Spectral location and spectral multiplicity are different readings. The [heat flow in Section 31.3](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md#rem-ch34-heat-flow-strip) gives a global threshold for real zeros; this section explains why a zero threshold still leaves endpoint multiplicity undecided. Everything below is a **manual derivation, not checked in Lean**: first continue a simple zero locally, then construct an entire heat flow with only simple endpoint zeros, quantify its escape scale and identify its arithmetic input, and finally apply compact stability to the actual $H_t$. This parallels the information boundary in the [finite-trace simplicity criteria](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/en/appendix-c.md): control in every finite window does not automatically supply one global margin.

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

Conversely, for $R\ge50000$, the time $\tau=(5000/R)^2\le1/100$ already produces a nonreal zero in that strip. Thus this model's finite-height backward stability margins have exact order $R^{-2}$. The mechanism is the quadratic-irrational phase bound together with Pell approximation. Varying the frequency ratio tests directly why the heat equation, evenness and a positive frequency measure cannot replace this arithmetic input.

## Which arithmetic input determines the escape exponent? {#sec-appm-phase-return-escape}

Replace the preceding model's frequency ratio by any irrational $\alpha\in[1/2,3/4]$, and write $\beta=1-\alpha^2$:

$$
F_\alpha(t,z)=e^t\cos z+e^{\alpha^2t}\cos(\alpha z).
$$

It remains jointly entire, even in $z$, invariant under conjugation and a solution of $\partial_tF_\alpha=-\partial_z^2F_\alpha$, with just two positive atoms in its frequency measure. What follows is again a **manual derivation, not checked in Lean**. The relevant reading is how soon the two phases approach integers of opposite parity:

$$
Q_\alpha(\varepsilon)=
\min\{q\in\mathbb Z_{\ge1}:\exists p\in\mathbb Z,\ q+p\text{ is odd},\
 |\alpha q-p|\le\varepsilon\},\qquad \varepsilon>0.
$$

**Returns exist and must travel far.** For arbitrarily small $\eta>0$, pigeonholing finitely many fractional parts of integer multiples of $\alpha$, and changing both signs if needed, gives integers $k\ne0,m$ with $0<\delta=k\alpha-m<\eta$. Take $\eta<1/4$ and let $j$ be the nearest positive integer to $1/(2\delta)$; then $|2j\delta-1|\le\delta$. Thus $q=2jk$ is nonzero and even, $p=2jm+1$ is odd, and $|\alpha q-p|\le\delta$. If $q<0$, change the signs of both $q,p$. Taking $\eta<\varepsilon$ supplies the required positive integer $q$, and well-ordering supplies the minimum. Conversely, any finite set of positive integers $q$ has a positive minimum distance from the permitted integers $p$, since $\alpha$ is irrational. Hence $Q_\alpha(\varepsilon)\to\infty$ as $\varepsilon\downarrow0$.

All nonnegative-time zeros remain real and simple. At time zero, the preceding cosine-product factorization still applies, and irrationality excludes intersections of its zero lattices. For $t>0$, the same squared-sum contradictions for the real and imaginary parts and for the derivative apply with $c=e^{-\beta t}<1$. Every negative time also has nonreal zeros. Fix $t<0$, put $c=e^{-\beta t}>1$, and choose returns $(q_j,p_j)$ with errors tending to zero. Uniformly on each compact complex $w$-set,

$$
(-1)^{q_j}e^{-t}F_\alpha(t,\pi q_j+w)
 \longrightarrow L_t(w):=\cos w-c\cos(\alpha w).
$$

The function $A(u)=\cosh u/\cosh(\alpha u)$ increases strictly from $1$ to infinity on $u>0$, since its logarithmic derivative is $\tanh u-\alpha\tanh(\alpha u)>0$. The unique $y_t>0$ with $A(y_t)=c$ gives a simple zero $iy_t$ of $L_t$, whose derivative is

$$
L_t'(iy_t)=-i\cosh y_t\bigl(\tanh y_t-\alpha\tanh(\alpha y_t)\bigr)\ne0.
$$

Choose a disk about it with radius less than $y_t/2$ and no other zeros. Rouché's theorem transfers this nonreal zero to every sufficiently late translate. Thus the real-rooted time set remains exactly $[0,\infty)$, with only simple endpoint zeros.

**A uniform phase sandwich.** Let $0<\tau\le1/100$, $h=\sqrt\tau$, and define

$$
R_\alpha(\tau)=\min\{|\operatorname{Re}z|:
 F_\alpha(-\tau,z)=0,\ \operatorname{Im}z\ne0\}.
$$

We will prove both that the minimum exists and that

$$
\pi Q_\alpha(2h)-\pi h
 <R_\alpha(\tau)
 <\pi Q_\alpha(h/400)+h/3.
$$

Every nonreal zero also satisfies $0<|\operatorname{Im}z|<3h$; the upper bound has a simple witness whose imaginary part lies between $h$ and $2h$. The vertical estimate throughout this interval does not depend on the approximation properties of $\alpha$.

First prove necessity. Divide by $e^{-\tau}$ and set $f_\tau(z)=\cos z+c\cos(\alpha z)$, $c=e^{\beta\tau}$. At a nonreal zero $z=x+iy$, put $u=|y|$ and use $A=\cosh u/\cosh(\alpha u)$, $B=\sinh u/\sinh(\alpha u)$ as before. Then

$$
\begin{aligned}
A\cos x&=-c\cos(\alpha x),&
B\sin x&=-c\sin(\alpha x),\\
c^2&=A^2\cos^2x+B^2\sin^2x,&
c^{-2}&=\frac{\cos^2(\alpha x)}{A^2}+
 \frac{\sin^2(\alpha x)}{B^2}.
\end{aligned}
$$

Since $A\ge1$, $B\ge1/\alpha$ and $7/16\le\beta\le3/4$, the squared sums give

$$
\sin^2x\le\frac{\alpha^2(e^{2\beta\tau}-1)}{\beta}
 \le4\alpha^2\tau,\qquad
\sin^2(\alpha x)\le\frac{1-e^{-2\beta\tau}}{\beta}\le2\tau.
$$

Here we used $e^v-1\le2v$ for $0\le v\le1/50$. Choose nearest integer phases $q,p$ so that $r_1=x-\pi q$, $r_2=\alpha x-\pi p$ lie in $[-\pi/2,\pi/2]$. The chord bound gives

$$
|r_1|\le\pi\alpha h,\qquad |r_2|\le\pi h/\sqrt2,\qquad
|\alpha q-p|\le(\alpha^2+1/\sqrt2)h<2h.
$$

Both phase errors are strictly below $\pi/2$. The real equation makes the cosines have opposite signs, so $q+p$ is odd. If $q=0$, then $|p|<2h\le1/5$ forces $p=0$, a contradiction. Changing both signs preserves the return condition, so $|q|\ge Q_\alpha(2h)$ and

$$
|x|\ge\pi|q|-|r_1|
 \ge\pi Q_\alpha(2h)-\pi\alpha h
 >\pi Q_\alpha(2h)-\pi h.
$$

Also $B/A=\tanh u/\tanh(\alpha u)>1$ implies $c\ge A$. The positive series gives $\cosh u-\cosh(\alpha u)\ge\beta u^2/2$. Since $\cosh\alpha<2$, we have $A(1)>1+\beta/4$, whereas $c\le1+2\beta\tau\le1+\beta/50$, so $u<1$. Now $\cosh(\alpha u)<2$ gives $1+\beta u^2/4<A(u)\le c\le1+2\beta\tau$, hence $u^2<8\tau<9\tau$.

For sufficiency, take a positive integer $q$ and an integer $p$ with $q+p$ odd and $|\alpha q-p|\le h/400$. Put $\delta=\pi(\alpha q-p)$, so $|\delta|<h/100$ and

$$
(-1)^q f_\tau(\pi q+w)=g(w):=\cos w-c\cos(\alpha w+\delta).
$$

Let $Q$ be the square centered at $i\sqrt2h$ with horizontal and vertical half-width $h/3$. On its boundary, $|w-i\sqrt2h|\ge h/3$, $|w+i\sqrt2h|>2h$, $|w|<2h$, and $v=\alpha w+\delta$ satisfies $|v|<2h$. The comparison polynomial

$$
P(w)=-\beta\tau-\frac{\beta w^2}{2}
 =-\frac\beta2(w-i\sqrt2h)(w+i\sqrt2h)
$$

has exactly one zero inside $Q$, and $|P|>\beta\tau/3\ge7\tau/48$ on the boundary. Set $E(v)=\cos v-1+v^2/2$; the cosine series gives $|E(v)|\le |v|^4\cosh|v|/24$. Exact expansion yields

$$
\begin{aligned}
g-P={}&-(c-1-\beta\tau)+(c-1)\alpha^2w^2/2\\
 &+c\alpha\delta w+c\delta^2/2+E(w)-cE(v).
\end{aligned}
$$

Using $c<2$, $c-1\le2\beta\tau$ and $2h\le1/5$, the first four terms and the sum of remainders are bounded respectively by $\tau^2$, $4\tau^2$, $\tau/25$, $\tau/10000$ and $4\tau^2$. The first bound uses the exponential remainder $\beta^2\tau^2e^{\beta\tau}/2<\tau^2$; the last group uses $\cosh(2h)<2$. Therefore throughout the boundary,

$$
|g-P|\le9\tau^2+\frac{401}{10000}\tau
 \le\frac{1301}{10000}\tau<\frac7{48}\tau<|P|.
$$

Rouché's theorem gives exactly one zero in $Q$ counted with multiplicity, so it is simple. Translating back gives $|\operatorname{Re}z-\pi q|<h/3$ and $h<\operatorname{Im}z<2h$. Taking $q=Q_\alpha(h/400)$ proves the desired upper bound. The vertical estimate confines all nonreal zeros to $|\operatorname{Im}z|<3h$; the witness then bounds the real coordinate needed for minimization to a compact rectangle. Since $f_\tau(0)=1+c>0$, its zeros are isolated and only finitely many lie in that rectangle. This proves that the minimum exists. Divergence of the return function also gives $R_\alpha(\tau)\to\infty$.

**Two parity exponents give the full logarithmic law.** For integer pairs $(p,q)$, let $\mathcal P_{\mathrm{opp}}$ consist of those with $q\ge1$ and $p+q$ odd, and let $\mathcal P_{\mathrm{oo}}$ consist of those with $p,q$ both odd and $q\ge1$. For $c\in\{\mathrm{opp},\mathrm{oo}\}$ define the extended real number

$$
w_c(\alpha)=\sup\{v\ge0:\ \forall N\ge1\ \exists(p,q)\in\mathcal P_c,\
 q>N,\ 0<|\alpha q-p|<q^{-v}\}.
$$

Reduced fractions are not required. Both exponents are at least one. The phase sandwich gives exactly

$$
\begin{aligned}
\liminf_{\tau\downarrow0}\frac{\log R_\alpha(\tau)}{\log(1/\tau)}
 &=\frac1{2w_{\mathrm{opp}}(\alpha)},\\
\limsup_{\tau\downarrow0}\frac{\log R_\alpha(\tau)}{\log(1/\tau)}
 &=\frac{w_{\mathrm{oo}}(\alpha)}2.
\end{aligned}
$$

The conventions are $1/\infty=0$ and $\infty/2=\infty$. Here is the complete manual argument for this model statement.

Write $\alpha=[0;a_1,a_2,\ldots]$, define its convergents by $(P_{-1},Q_{-1})=(1,0)$, $(P_0,Q_0)=(0,1)$ and the continued-fraction recurrence, and put $e_n=|\alpha Q_n-P_n|$. The recurrence and complete quotient $A_{n+1}=[a_{n+1};a_{n+2},\ldots]>a_{n+1}$ give, for $n\ge1$,

$$
\begin{aligned}
P_{n+1}&=a_{n+1}P_n+P_{n-1},\\
Q_{n+1}&=a_{n+1}Q_n+Q_{n-1},\\
P_nQ_{n-1}-P_{n-1}Q_n&=(-1)^{n-1},\\
\alpha&=\frac{P_nA_{n+1}+P_{n-1}}{Q_nA_{n+1}+Q_{n-1}},\\
e_n&=\frac1{Q_nA_{n+1}+Q_{n-1}}<\frac1{Q_{n+1}},\\
e_{n-1}&=A_{n+1}e_n,\qquad
 e_{n-1}Q_n+e_nQ_{n-1}=1.
\end{aligned}
$$

Induction gives the determinant identity; substituting the continued-fraction tail gives the expression for $\alpha$, and subtraction using the determinant yields the error identities. Signed errors alternate. Apart from $Q_0=Q_1=1$, denominators increase strictly and tend to infinity, so $e_n$ decreases strictly to zero. The determinant is nonzero modulo two. Consecutive vectors therefore cannot both be odd/odd; if both have opposite parity, their modulo-two vectors differ. There are consequently infinitely many opposite-parity convergents, giving $w_{\mathrm{opp}}\ge1$. Infinitely many odd/odd convergents similarly give $w_{\mathrm{oo}}\ge1$. Otherwise, for every sufficiently large $n$, the sum of consecutive convergents $(P,Q)=(P_n+P_{n+1},Q_n+Q_{n+1})$ is odd/odd and satisfies

$$
|\alpha Q-P|=|e_n-e_{n+1}|<\frac1{Q_{n+1}}<\frac2Q.
$$

For every $v<1$, eventually $2/Q<Q^{-v}$, again proving $w_{\mathrm{oo}}\ge1$. This does not assert that these sums have error less than $1/Q$.

First consider the lower limit for fast returns. If $w_{\mathrm{opp}}<\infty$, then for every $v>w_{\mathrm{opp}}$ all opposite-parity pairs with sufficiently large denominators have $|\alpha q-p|\ge q^{-v}$. Since $Q_\alpha(\varepsilon)\to\infty$, its minimizing return eventually satisfies $Q_\alpha(\varepsilon)^{-v}\le\varepsilon$, making the lower logarithmic limit at least $1/v$. Conversely, for every $0<v<w_{\mathrm{opp}}$, there are opposite-parity denominators $q_j\to\infty$ with $d_j=|\alpha q_j-p_j|<q_j^{-v}$. Then $d_j\to0$ and $Q_\alpha(d_j)\le q_j$, making the lower logarithmic limit at most $1/v$. The approximation property is downward closed in $v$; letting $v$ approach the respective supremum gives

$$
\liminf_{\varepsilon\downarrow0}
 \frac{\log Q_\alpha(\varepsilon)}{\log(1/\varepsilon)}
 =\frac1{w_{\mathrm{opp}}(\alpha)}.
$$

If $w_{\mathrm{opp}}=\infty$, the latter argument applies to every finite $v>0$, and eventual nonnegativity of the ratio gives zero.

Delayed returns come from the other parity class. Take any odd $P,Q$ with $Q>0$, and put $d=|\alpha Q-P|>0$. For every opposite-parity return $(p,q)$, the integer $Pq-pQ$ is odd and nonzero. If its error is at most $1/(2Q)$, then

$$
1\le|Pq-pQ|\le qd+Q|\alpha q-p|\le qd+\frac12,
\qquad
Q_\alpha\!\left(\frac1{2Q}\right)\ge\frac1{2d}.
$$

For every $0<v<w_{\mathrm{oo}}$, choose odd/odd approximants with unbounded denominators and $d<Q^{-v}$. At $\varepsilon=1/(2Q)$, the logarithmic ratio is at least $(v\log Q-\log2)/(\log Q+\log2)$. Its upper limit is therefore at least $w_{\mathrm{oo}}$, including the infinite case.

A bound for every sufficiently small tolerance is still needed. Suppose $w_{\mathrm{oo}}<\infty$ and choose $v>w_{\mathrm{oo}}\ge1$. Every odd/odd pair of sufficiently large denominator has error at least $Q^{-v}$. For small $\varepsilon>0$, choose the first convergent with $e_n\le\varepsilon<e_{n-1}$. The identity above gives $Q_n<1/e_{n-1}<1/\varepsilon$. If $(P_n,Q_n)$ has opposite parity, it is an admissible return. If it is odd/odd, the next convergent has opposite parity and $e_{n+1}<e_n\le\varepsilon$. The two cases respectively give

$$
\begin{aligned}
Q_\alpha(\varepsilon)&\le Q_n<\varepsilon^{-1}
 \le\varepsilon^{-v},\\
Q_\alpha(\varepsilon)&\le Q_{n+1}<e_n^{-1}
 \le Q_n^v<\varepsilon^{-v}.
\end{aligned}
$$

This covers every sufficiently small tolerance. Letting $v\downarrow w_{\mathrm{oo}}$ makes the upper logarithmic return limit exactly $w_{\mathrm{oo}}$. Treating an odd/odd convergent as an admissible return would incorrectly erase the delays.

Finally, the phase sandwich and divergence of the return function give, for sufficiently small $h$,

$$
\frac\pi2Q_\alpha(2h)<R_\alpha(h^2)
 <4Q_\alpha(h/400).
$$

Multiplying the tolerance or function value by a fixed positive constant leaves both limits relative to $\log(1/h)$ unchanged: $\log(1/(ch))/\log(1/h)\to1$, and fixed additive constants divided by $\log(1/h)$ vanish. This also applies to a zero lower limit or infinite upper limit. Using $\log(1/h^2)=2\log(1/h)$ now proves both stated heat-escape formulas.

The ordinary irrationality exponent $\mu(\alpha)$, defined using $|\alpha-p/q|<q^{-\mu}$, satisfies

$$
\mu(\alpha)=1+\max\{w_{\mathrm{opp}}(\alpha),w_{\mathrm{oo}}(\alpha)\}.
$$

Indeed, reducing a fraction in either parity class removes only an odd common factor, preserves its class and improves any fixed positive-exponent approximation bound. Conversely, ordinary approximants can first be reduced; errors tending to zero cannot come from finitely many reduced fractions of bounded denominator. Every reduced pair has at least one odd entry and belongs to one of the two classes. At each exponent, at least one class contains infinitely many of the approximants. Multiplying the error by $q$ proves the equality. In particular $\mu=2$ forces both parity exponents to be one and the full logarithmic heat-escape limit to be $1/2$. It supplies no pair of fixed positive comparison constants valid at every small time. The earlier Pell argument gives the stronger uniform constant bounds.

**Can the two escape exponents be prescribed independently?** The preceding formulas reduce the analytic question to approximation in two parity classes. The next construction shows that there is no hidden exponent constraint between the classes. The concrete examples that follow retain stronger uniform constants and explicit witness times.

::: {.remark #rem-appm-attainable-escape-spectrum title="The full escape-exponent spectrum of the two-frequency heat model (manual derivation)"}
Let $L(\alpha)$ and $U(\alpha)$ denote the lower and upper limits of the preceding logarithmic heat-escape ratio. Then

$$
\{(L(\alpha),U(\alpha)):\alpha\in[1/2,3/4]\setminus\mathbb Q\}
 =[0,1/2]\times[1/2,\infty].
$$

The second interval includes infinity. More strongly, every prescribed pair is realized by continuum many frequencies in every nonempty open subinterval of $(1/2,3/4)$. All these models retain wholly simple endpoint spectra and the preceding uniform vertical bound. This is a **manual derivation, not checked in Lean**; it gives no escape rate for the actual $\xi$ heat kernel.
:::

**It suffices to control convergents.** Retain $P_n,Q_n,e_n,A_{n+1}$, let $c(n)$ record the convergent's parity class, and put $b_n=-\log e_n/\log Q_n$ when $Q_n>1$. For class $c$, let $B_c$ be the upper limit of $b_n$ over its indices, with $B_c=1$ if the class has only finitely many indices. We first prove

$$
w_c(\alpha)=\max\{1,B_c\},\qquad
\frac1{(a_{n+1}+2)Q_n}<e_n<\frac1{a_{n+1}Q_n}.
$$

The error bounds follow from $a_{n+1}<A_{n+1}<a_{n+1}+1$ and $Q_{n-1}\le Q_n$. To exclude exceptionally good approximants missed by the convergents, first prove that $0<q<Q_{n+1}$ implies $|\alpha q-p|\ge e_n$. Consecutive convergent vectors form a unimodular integer basis, so write $(p,q)=r(P_n,Q_n)+s(P_{n-1},Q_{n-1})$ with integers $r,s$. If the error were less than $e_n$, alternating errors would give $|r-sA_{n+1}|<1$. If $s=0$, positivity of $q$ forces $r\ge1$; $r=0$ or opposite signs also make the inequality impossible. Both cannot be negative because $q>0$. Hence $r,s\ge1$. Integrality and $A_{n+1}>a_{n+1}$ give $r\ge sa_{n+1}$ and thus $q\ge sQ_{n+1}$, a contradiction.

For sufficiently large $q$, choose $Q_n\le q<Q_{n+1}$. If $e=|\alpha q-p|<1/(2q)$, the preceding lower bound gives

$$
|pQ_n-P_nq|\le Q_ne+qe_n\le(Q_n+q)e<1.
$$

The integer determinant vanishes, so $(p,q)=d(P_n,Q_n)$ for an integer $d\ge1$. If the original pair belongs to either permitted parity class, $d$ is odd and preserves that class. For each $v>1$, all sufficiently large denominators satisfying $e<q^{-v}$ therefore come from convergents in the same class, and

$$
e_n<d^{-v-1}Q_n^{-v}\le Q_n^{-v}.
$$

Unbounded approximant denominators force unbounded convergent denominators: otherwise there are only finitely many positive errors $e_n$, and $de_n$ cannot tend to zero. Consequently $v>\max\{1,B_c\}$ excludes unbounded-denominator approximations of this quality. Conversely, if the class has infinitely many indices, its convergents themselves supply approximations for every $0\le v<B_c$. The already proved $w_c\ge1$ handles the endpoint and finite-index cases. This proves the claimed equality, including an infinite upper limit.

**An odd tail cycles through all three states.** Fix any finite continued-fraction prefix whose last denominator exceeds one. Choose every subsequent partial quotient odd. Modulo two, each convergent vector is one of $(0,1),(1,0),(1,1)$, and consecutive vectors differ. Odd partial quotients make the recurrence

$$
v_{n+1}=v_n+v_{n-1}\pmod2.
$$

After any consecutive states $u,v$, the successive states are $u+v,u,v,u+v,\ldots$. Thus every three tail steps contain one odd/odd index and two opposite-parity indices. The partial quotients' sizes do not change this schedule.

Prescribe $W,V\in[1,\infty]$ independently as the targets $w_{\mathrm{opp}}=W$, $w_{\mathrm{oo}}=V$. At each tail index $n$, set $T_n$ to its class's target if finite, and to $n+2$ if that target is infinite. Let $k_n$ be the least positive odd integer at least $Q_n^{T_n-1}$, freely choose $\eta_n\in\{0,1\}$, and set

$$
a_{n+1}=k_n+2\eta_n,\qquad
Q_n^{T_n-1}\le a_{n+1}<Q_n^{T_n-1}+4.
$$

This recursively defines an infinite simple continued fraction. Consecutive convergents give strict alternating brackets of length $1/(Q_nQ_{n+1})\to0$, determining a limit $\alpha$ with $0<|\alpha-P_n/Q_n|<1/(Q_nQ_{n+1})$. If the limit were rational $A/B$, that nonzero distance would be at least $1/(BQ_n)$, contradicting $Q_{n+1}\to\infty$. The limit is therefore irrational.

For a class with finite target $S\ge1$, the error bounds give directly

$$
S<b_n<S+\frac{\log(1+6/Q_n^{S-1})}{\log Q_n}
 \le S+\frac{\log7}{\log Q_n}.
$$

Thus $b_n\to S$ along that class, including $S=1$, where the partial quotient is only $1$ or $3$. For a class with infinite target, the same bounds give $b_n>n+2$. Each class has infinitely many indices, so the convergent formula proves $w_{\mathrm{opp}}=W$ and $w_{\mathrm{oo}}=V$, with no further constraint.

**Local realization and the exponent spectrum.** At the first differing bit of two binary choice sequences, their preceding denominators and $k_n$ agree, but their next partial quotients differ by two. Repeated floor and reciprocal operations uniquely recover an irrational number's infinite simple continued fraction. Distinct sequences therefore give distinct frequencies, yielding continuum many in every fixed-prefix cylinder. To place a cylinder in a prescribed open interval $I\subset(1/2,3/4)$, take a sufficiently long prefix of any irrational number in $I$. Its cylinder has endpoints

$$
\frac{P_n}{Q_n},\qquad
\frac{P_n+P_{n-1}}{Q_n+Q_{n-1}},\qquad
\text{diameter}=\frac1{Q_n(Q_n+Q_{n-1})}\longrightarrow0.
$$

The chosen irrational lies in the cylinder's interior, so eventually its entire closure lies in $I$. Begin the odd-tail construction only after this prefix. For a finite rational target $S-1=r/s\ge0$, the comparison defining $k_n$ is exactly $k_n^s\ge Q_n^r$. Rational finite targets and infinite targets, together with a computable binary sequence, therefore give a computable frequency. General real targets give an existence statement, with no uniform computability or feasible complexity claim.

Finally set $W=1/(2L)$, taking infinity when $L=0$, and $V=2U$. The preceding analytic escape formulas give the whole stated rectangle; the reverse inclusion follows because both parity exponents are at least one. Even after fixing the ordinary irrationality exponent $\mu=1+M$, the complete attainable spectrum is exactly characterized by

$$
\max\left\{\frac1{2L},2U\right\}=M
$$

with $1/0=\infty$. For finite $M$ this is the union of two rectangle edges; for $M=\infty$ it is $L=0$ or $U=\infty$. The ordinary exponent retains only the maximum of the two independent parity mechanisms.

**Which escape behavior is typical?** Continuum many realizations of every exponent pair in every open interval do not make those pairs equally common in measure or category. Instead, the two notions of typicality select opposite corners of the rectangle.

::: {.remark #rem-appm-typical-escape-laws title="Measure and category select opposite escape laws (manual derivation)"}
Let $I=(1/2,3/4)$, retain the preceding $L(\alpha),U(\alpha)$, and define

$$
\begin{aligned}
A&=\{\alpha\in I\setminus\mathbb Q:(L(\alpha),U(\alpha))=(1/2,1/2)\},\\
G&=\{\alpha\in I\setminus\mathbb Q:(L(\alpha),U(\alpha))=(0,\infty)\}.
\end{aligned}
$$

Density, category and measure in the table are relative to $I$; the dimension statements hold in every nonempty open subinterval.

| Frequency set | Lebesgue measure | Baire category | Hausdorff dimension |
| --- | --- | --- | --- |
| $A$ | Full measure | Dense and meagre | $1$ |
| $G$ | Measure zero | Dense $G_\delta$, comeagre | $0$ |

In every such subinterval, $G$ still has continuum cardinality. For fixed $\alpha\in A$, $R_\alpha(\tau)=\tau^{-1/2+o(1)}$. For fixed $\alpha\in G$, escape still tends to infinity, but every eventual lower power envelope $c\tau^{-a}$ and every eventual upper power envelope $C\tau^{-b}$ fails, where $a,b,c,C>0$. This is a **manual derivation, not checked in Lean**; typicality concerns the model's frequency parameter, not time or the distribution of actual Riemann zeros.
:::

**One tail cover controls measure and dimension.** For $v\ge1$ and $q\ge2$, put

$$
\begin{aligned}
B_q(v)&=I\cap\bigcup_{p=0}^{q}
 (p/q-q^{-v-1},p/q+q^{-v-1}),\\
E(v)&=\bigcap_{N\ge2}\bigcup_{q\ge N}B_q(v).
\end{aligned}
$$

If $\alpha\in I$ satisfies $|\alpha q-p|<q^{-v}$, then $p\in\{0,\ldots,q\}$: the error is less than one and $q/2<\alpha q<3q/4$. Thus unbounded-denominator approximations in either parity class belong to this unrestricted cover, which also permits unreduced pairs. The $q$th layer has at most $q+1$ intervals of diameter $2q^{-v-1}$. Every denominator tail covers $E(v)$, so for $v>1$,

$$
\operatorname{Leb}^*(E(v))
 \le4\sum_{q\ge N}q^{-v}
 \le\frac{4(N-1)^{1-v}}{v-1}\longrightarrow0.
$$

The last step compares a decreasing power with its integral. More generally, if $s>0$ and $s(v+1)>2$, the same cover has maximum diameter at most $2N^{-v-1}\to0$, while its sum of $s$th powers of diameters satisfies

$$
2^{s+1}\sum_{q\ge N}q^{1-s(v+1)}
 \le\frac{2^{s+1}(N-1)^{2-s(v+1)}}{s(v+1)-2}
 \longrightarrow0.
$$

Consequently $E(v)$ has zero $s$-dimensional Hausdorff measure and $\dim_H E(v)\le2/(v+1)$. This uses only the diameter-cover definition of Hausdorff measure; fixed normalizations do not change null sets or dimension.

Remove the rationals and all $E(1+1/m)$, $m\ge1$, from $I$. The remainder has full measure. For any remaining $\alpha$, an exponent $w_c>1$ would allow $1+1/m<w_c$; downward closure of the approximation property would force $\alpha\in E(1+1/m)$, a contradiction. Both parity exponents were already proved to be at least one. They therefore both equal one on the remainder, and the phase-transfer formulas give $L=U=1/2$. Conversely, that pair forces both exponents to equal one. Approximation conditions are countable unions and intersections of open intervals, intersected with the irrationals; testing the exponents at these countable thresholds also makes $A$ measurable. Hence $A$ has full measure and is dense in every nonempty open subinterval. Equality of its finite lower and upper limits means that, for every $\delta>0$, a threshold depending on $\alpha,\delta$ gives

$$
\tau^{-1/2+\delta}<R_\alpha(\tau)<\tau^{-1/2-\delta}
$$

at every sufficiently small $\tau>0$. No threshold uniform in frequency, or fixed comparison constants at exponent exactly $1/2$, are asserted. Every open subinterval meets $A$ in positive measure and therefore dimension one: for $0<s<1$, a cover by sets of diameter at most $\epsilon$ has $s$-cost at least $\epsilon^{s-1}$ times that positive outer measure. Let $\epsilon\downarrow0$ and use the dimension upper bound for the real line.

**Density must be proved for each parity condition.** For $c\in\{\mathrm{opp},\mathrm{oo}\}$ and positive integers $k,N$, define

$$
O_c(k,N)=I\cap
 \bigcup_{\substack{(p,q)\in\mathcal P_c\\q>N,\ q\ge2}}
 (p/q-q^{-k-1},p/q+q^{-k-1}).
$$

These sets are relatively open and dense. Given an open interval in $I$ with midpoint $x$, choose arbitrarily large even denominators $q$ for the opposite-parity class, and arbitrarily large odd denominators for the odd/odd class. In each case choose an odd integer $p$ nearest $qx$. Then $|p/q-x|\le1/q$, so a sufficiently large denominator puts the center inside the given interval. The center belongs to the displayed interval of positive radius. No reduction of fractions is needed.

The irrationals themselves are a dense $G_\delta$, obtained by deleting each rational singleton. Baire's theorem therefore makes

$$
G_0=(I\setminus\mathbb Q)\cap
 \bigcap_{\substack{c\in\{\mathrm{opp},\mathrm{oo}\}\\k,N\ge1}}O_c(k,N)
$$

a dense $G_\delta$ and comeagre. Irrationality makes the errors strictly positive; the intersection says exactly that every positive integer exponent permits unbounded-denominator approximation in each class. Thus $G_0=\{w_{\mathrm{opp}}=w_{\mathrm{oo}}=\infty\}=G$, not merely a comeagre subset of $G$. Since $G$ is disjoint from full-measure $A$, it is null; since $A\subset I\setminus G$, it is meagre. Also $G\subset E(k)$ for every integer $k\ge1$. Given $s>0$, choose $s(k+1)>2$; the tail cover gives $\dim_H G=0$.

Dimension zero does not imply countability. To establish the local cardinality explicitly, enumerate the dense open sets defining $G$ as $V_1,V_2,\ldots$ and choose a nondegenerate closed interval inside the prescribed open subinterval. At each step, inside every existing interval's interior intersected with the next $V_n$, choose two disjoint nondegenerate closed subintervals, with lengths at most $2^{-n}$ at level $n$. Density and openness ensure this is always possible. Every infinite binary sequence determines a unique nested limit point in all the $V_n$; distinct sequences separate at disjoint sibling intervals. This gives continuum many points of $G$ in that subinterval.

The same cover bounds each exact heat-exponent level. If $w_c\ge M>1$, then $\alpha\in E(v)$ for every $1<v<M$. Letting $v\uparrow M$ gives dimension at most $2/(M+1)$. The dimension of the union of the two class sets is at most the maximum of their upper bounds. Thus, for an attainable $(\ell,u)$, put $M=\max\{1/(2\ell),2u\}$ to obtain

$$
\dim_H\{\alpha\in I\setminus\mathbb Q:
 (L(\alpha),U(\alpha))=(\ell,u)\}
 \le\frac2{1+M}.
$$

The right side is zero when $\ell=0$ or $u=\infty$; when $M=1$, use the ambient dimension bound one. The regular level attains dimension one. No matching lower bounds for the other finite levels, and hence no complete dimension spectrum, are proved here.

Finally fix $\alpha\in G$. Lower limit zero gives arbitrarily small times with $R_\alpha(\tau)<\tau^{-\delta}$ for each $\delta>0$; infinite upper limit gives arbitrarily small times with $R_\alpha(\tau)>\tau^{-B}$ for each $B>0$. These need not be the same times. Choose $\delta=a/2$ and $B=b+1$, respectively, and take time sufficiently small to violate any specified lower envelope $c\tau^{-a}$ and upper envelope $C\tau^{-b}$. This coexists with escape tending to infinity and the vertical $O(\sqrt\tau)$ bound for every nonreal zero. The concrete frequencies below retain explicit witness times and constants that this typicality classification does not provide.

**One fixed computable counterexample.** Define

$$
\alpha_*=\frac12+\sum_{k=3}^\infty2^{-2k!},\qquad
q_n=2^{2n!},\qquad
\frac{p_n}{q_n}=\frac12+\sum_{k=3}^n2^{-2k!},\qquad
\tau_n=q_n^{-n}\quad(n\ge3).
$$

The numerator $p_n$ is odd: the last summand contributes $1$, and all earlier numerators are even; $q_n$ is even. Consecutive exponents $2k!$ increase by at least two, so a geometric majorant of the tail gives

$$
0<\alpha_*-\frac{p_n}{q_n}
 <2q_n^{-(n+1)},\qquad
0<\alpha_*q_n-p_n<2q_n^{-n}=2\tau_n.
$$

The same tail bound gives an effective rational approximation algorithm and $1/2<\alpha_*<1/2+2\cdot2^{-12}<3/4$. If $\alpha_*=a/b$ were rational with $b>0$, its positive difference from $p_n/q_n$ would be at least $1/(bq_n)$, forcing $q_n^n<2b$ for every $n$, a contradiction. Thus $\alpha_*$ is one fixed computable irrational number.

Put $h_n=\sqrt{\tau_n}=2^{-nn!}\le2^{-18}$. Then $800h_n<1$, so $|\alpha_*q_n-p_n|<2h_n^2<h_n/400$. The witness above applies at every $\tau_n$. For each fixed $\varepsilon>0$,

$$
0\le R_{\alpha_*}(\tau_n)\tau_n^\varepsilon
 <\pi q_n^{1-n\varepsilon}
   +\frac13q_n^{-n(\varepsilon+1/2)}
 \longrightarrow0.
$$

For example, once $n\varepsilon\ge2$, the first term is at most $\pi/q_n$ and both terms tend to zero. Consequently there are no $c>0,\varepsilon>0$ such that $R_{\alpha_*}(\tau)\ge c\tau^{-\varepsilon}$ for all sufficiently small $\tau>0$. This rules out eventual uniform power-law lower bounds; it does not assert the same upper rate at every small time. This single model still has $R_{\alpha_*}(\tau)\to\infty$, uniform vertical shrinking and a wholly simple endpoint spectrum.

**What does the ordinary irrationality exponent miss?** Above, $p_n$ is odd and $q_n$ is a power of two, so the fractions are reduced. Their error bound makes $\alpha_*$ a Liouville number: for every $N>0$, reduced fractions with arbitrarily large denominators satisfy $0<|\alpha_*-p/q|<q^{-N}$. Its ordinary irrationality exponent is infinite. We now construct another fixed frequency with the same ordinary irrationality exponent but opposite heat-escape behavior. The decisive information is the parity class of the exceptionally good approximants. This remains a **manual derivation, not checked in Lean**.

::: {.remark #rem-appm-parity-liouville-escape title="Liouville frequencies with different heat-escape exponents (manual derivation)"}
There is a computable Liouville number $\alpha_\dagger\in(2/3,3/4)$ such that, for every $0<\tau\le1/100$,

$$
R_{\alpha_\dagger}(\tau)>\frac{\pi}{32\sqrt\tau},\qquad
\begin{aligned}
\liminf_{\tau\downarrow0}\frac{\log R_{\alpha_\dagger}(\tau)}{\log(1/\tau)}&=\frac12,\\
\limsup_{\tau\downarrow0}\frac{\log R_{\alpha_\dagger}(\tau)}{\log(1/\tau)}&=\infty.
\end{aligned}
$$

For $\alpha_*$ above, the same logarithmic ratio has lower limit zero. Thus the ordinary irrationality exponent does not determine the lower logarithmic heat-escape exponent. Both models have wholly simple endpoint spectra and the uniform vertical $O(\sqrt\tau)$ bound.
:::

**An explicit continued fraction.** Set $\alpha_\dagger=[0;a_1,a_2,\ldots]$, defining its coefficients and convergents together by

$$
\begin{aligned}
&(p_{-1},q_{-1})=(1,0),\qquad(p_0,q_0)=(0,1),\qquad a_1=1,\quad a_2=2,\\
&a_n=\begin{cases}2,&n\ge3\text{ odd},\\2q_{n-1}^{\,n-1},&n\ge4\text{ even},\end{cases}\\
&p_n=a_np_{n-1}+p_{n-2},\qquad q_n=a_nq_{n-1}+q_{n-2}\quad(n\ge1).
\end{aligned}
$$

The denominator $q_{n-1}$ is already known when $a_n$ is defined. The first five convergents are $0/1,1/1,2/3,5/7,3432/4805$. Induction in the recurrence gives

$$
p_nq_{n-1}-p_{n-1}q_n=(-1)^{n-1}.
$$

Hence each fraction is reduced, and consecutive convergents differ by $1/(q_nq_{n+1})$. The denominators increase strictly from $n=1$ and tend to infinity. Each new convergent lies strictly between the preceding two; the even convergents increase and the odd ones decrease. The nested intervals have lengths tending to zero. Their common limit lies strictly between each consecutive pair because subsequent convergents on both sides already lie strictly inside that interval. Therefore

$$
0<\left|\alpha_\dagger-\frac{p_n}{q_n}\right|
 <\frac1{q_nq_{n+1}}\quad(n\ge1),\qquad
\frac23<\alpha_\dagger<\frac57<\frac34.
$$

If the limit were $A/B$, its nonzero distance from each convergent would be at least $1/(Bq_n)$, contradicting the upper bound when $q_{n+1}>B$. Thus it is irrational. Computing nested rational intervals until their length is below any prescribed rational tolerance gives an effective approximation algorithm; no feasible complexity bound is claimed.

All $a_n$ from $n=2$ onward are even. The recurrence modulo two therefore makes $p_n$ even at even indices and odd at odd indices, while every $q_n$ with $n\ge0$ is odd. For every odd $n\ge3$,

$$
q_{n+1}>2q_n^{n+1},\qquad
0<\left|\alpha_\dagger-\frac{p_n}{q_n}\right|
 <\frac1{2q_n^{n+2}}.
$$

This proves that $\alpha_\dagger$ is Liouville, but these exceptionally good approximants have both numerator and denominator odd.

**A uniform bound in the opposite-parity class.** For every integer $p$ and positive integer $q$ with $p+q$ odd,

$$
|\alpha_\dagger q-p|>\frac1{12q}.
$$

To prove this, choose the unique odd $n\ge1$ with $q_n\le2q<q_{n+2}$, and put $A=q_{n+1}$ and $B=q_{n+2}=2A+q_n<3A$. For any odd index $k$, the integer $p_kq-pq_k$ is odd, hence has absolute value at least one; $p/q$ need not be reduced. The triangle inequality gives

$$
|\alpha_\dagger q-p|\ge\frac1{q_k}
 -q\left|\alpha_\dagger-\frac{p_k}{q_k}\right|.
$$

If $q\le A/2$, take $k=n$. The right side is strictly greater than $1/q_n-q/(q_nA)\ge1/(2q_n)\ge1/(4q)$. If $q>A/2$, take $k=n+2$. Since $q<B/2$, $q_{n+3}>B$ and $B<3A<6q$, the right side is strictly greater than $1/B-q/B^2>1/(2B)>1/(12q)$. These cases cover every denominator. The bound applies to the restricted parity class, so it does not conflict with the Liouville property.

Consequently $Q_{\alpha_\dagger}(2h)>1/(24h)$. The phase sandwich gives

$$
R_{\alpha_\dagger}(\tau)>\frac\pi{24h}-\pi h
 >\frac\pi{32h},\qquad h^2=\tau\le\frac1{100}<\frac1{96}.
$$

**Reading both examples through the general law.** The uniform opposite-parity lower bound excludes every opposite-parity exponent greater than one. Together with the general lower bound, it gives $w_{\mathrm{opp}}(\alpha_\dagger)=1$. The odd-index error bound gives $w_{\mathrm{oo}}(\alpha_\dagger)=\infty$. The two general formulas now yield the stated lower limit $1/2$ and infinite upper limit. The latter also excludes every eventual power-law upper bound $C\tau^{-M}$ with $C,M>0$, since such a bound would force the upper logarithmic limit to be at most $M$. The earlier $\pi/32$ lower bound at every small time remains a separate, stronger conclusion. For $\alpha_*$, the opposite-parity truncation errors give $w_{\mathrm{opp}}(\alpha_*)=\infty$, hence lower limit zero; its upper limit is not specified here.

Explicit witness times are available as well. For even $n\ge4$, set $u_n=(400/q_n)^2$. Then $0<u_n<1/100$, and the opposite-parity convergent has error less than $1/q_n=\sqrt{u_n}/400$; the phase sandwich gives the first bound below. For odd $n\ge3$, set $v_n=1/(64q_n^2)$. If an opposite-parity return has error at most $1/(4q_n)=2\sqrt{v_n}$, the odd determinant gives $1<1/4+q/q_{n+1}$, hence $Q_{\alpha_\dagger}(2\sqrt{v_n})>3q_{n+1}/4$. The phase sandwich and $q_{n+1}>2q_n^{n+1}$ then give

$$
\begin{aligned}
R_{\alpha_\dagger}(u_n)&<\frac{401\pi}{\sqrt{u_n}},\\
R_{\alpha_\dagger}(v_n)&>\frac{3\pi q_{n+1}}4-\frac\pi{8q_n}
 >\pi q_n^{n+1}.
\end{aligned}
$$

Both sequences tend to zero. For each fixed $M>0$, along odd indices we therefore have $R_{\alpha_\dagger}(v_n)v_n^M>\pi64^{-M}q_n^{n+1-2M}\to\infty$. These explicit times and constants retain more information than the logarithmic limits alone.

The quadratic-irrational model's escape exponent requires additional arithmetic input. Even with the same ordinary irrationality exponent, parity restrictions on phase returns can change the answer. We now return to the actual $H_t$: neither these two-atom models nor any of their escape rates have been shown to apply to its arithmetic kernel.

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
