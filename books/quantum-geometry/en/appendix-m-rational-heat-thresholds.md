# Rational Heat Thresholds and Collisions Escaping to Infinity {#sec-appm-rational-heat-thresholds}

The [main heat-flow discussion](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md#rem-ch34-heat-flow-strip) separates two questions: when all zeros become real, and whether the zeros at that critical time are simple. Two cosines already show why a critical collision in a rational periodic model need not survive an irrational-frequency limit. We give the complete manual classification here. It neither replaces the arithmetic heat family $H_t$ nor settles simplicity of actual Riemann zeros.

## Two frequencies, one threshold table

::: {.remark #rem-appm-rational-heat-thresholds title="Complete Heat-Threshold Comparison for Rational and Irrational Frequencies (Manual derivation)"}
**Manual derivation, not formalized in this book.** For $0<\alpha<1$, put

$$
F_\alpha(t,z)=e^t\cos z+e^{\alpha^2t}\cos(\alpha z),\qquad
d=1-\alpha^2,\qquad c=e^{-dt}.
$$

This real entire family satisfies $\partial_tF_\alpha=-\partial_z^2F_\alpha$. All its zeros are real exactly when $t\ge\Lambda_\alpha$. Every rational frequency $\alpha=p/q$ in the table is reduced, with $0<p<q$. Multiple zeros are counted in one $z$-period $2\pi q$; all remaining zeros are simple.

| Frequency | Threshold $\Lambda_\alpha$ | Multiple zeros at the critical time |
| :--- | :--- | :--- |
| $p,q$ of opposite parity | $0$ | One double zero, $z=q\pi\pmod{2\pi q}$ |
| $p,q$ both odd, $q-p=2$ | $-\log(q/p)/d$ | Two triple zeros, $z=q\pi/2\pmod{\pi q}$ |
| $p,q$ both odd, $q-p\ge4$ | $-\log c_*/d$ | Four double zeros |
| $\alpha$ irrational | $0$ | None; every critical zero is simple |

The parameter in the third row is determined by the unique $a_*\in(0,\pi/2)$ satisfying

$$
\begin{aligned}
f_\alpha(a_*)&=\frac\pi q,&
f_\alpha(a)&=a-\alpha\arctan(\alpha\tan a),\\
c_*&=(1-d\sin^2a_*)^{-1/2},&1&<c_*<q/p.
\end{aligned}
$$

Uniformly for reduced odd/odd ratios $p/q$ in any fixed compact set $K\subset(0,1)$ as $q\to\infty$, the positive backward margin $\tau_*=-\Lambda_{p/q}$ has the expansion

$$
\tau_*=
\frac{\pi^2}{2d^2q^2}
+\frac{(1+\alpha^2)\pi^4}{12d^4q^4}
+O_K(q^{-6}).
$$

If these ratios tend to an irrational $\alpha_0\in(0,1)$, then $\Lambda_{p/q}\to0$, while every critical multiple zero leaves every fixed bounded region. Every critical zero of the limit is nevertheless simple. The proof below uses only this two-frequency model; simplicity and escape rates for the arithmetic family $H_t$ require their own arithmetic arguments.
:::

## Why a finite period forces a collision

First remove the nonzero factor $e^t$. For any $0<\alpha<1$ and $0<c\le1$, the function $\cos z+c\cos(\alpha z)$ has no nonreal zero. Otherwise write $z=x+iy$, $y\ne0$, compare real and imaginary parts, square and add to obtain

$$
1=\cos^2x\left(\frac{\cosh y}{c\cosh(\alpha y)}\right)^2
+\sin^2x\left(\frac{\sinh y}{c\sinh(\alpha y)}\right)^2>1.
$$

Both ratios have absolute value greater than one. For $c<1$, simultaneous vanishing of the function and derivative would also give $1=c^2[\cos^2(\alpha x)+\alpha^2\sin^2(\alpha x)]<1$, so every zero is simple.

Now let $\alpha=p/q$ and $w=z/q$. Then

$$
\begin{aligned}
G_c(w)&=\cos(qw)+c\cos(pw),\\
2v^qG_c(w)&=R_c(v)
=v^{2q}+cv^{q+p}+cv^{q-p}+1,\qquad v=e^{iw}.
\end{aligned}
$$

The constant term of $R_c$ is one, so zero is never a root; every nonzero complex number can be written as $e^{iw}$. Thus all zeros of $G_c$ are real exactly when all $2q$ roots of $R_c$, counted with multiplicity, lie on the unit circle. The exponential map has nonzero local derivative and also preserves multiplicity. On compact $c$-intervals, root bounds for $R_c$ and its reciprocal exclude entry or exit through zero or infinity. Real coefficients and reciprocal symmetry send a root $v$ to $1/\bar v$. A simple unit-circle root stays on the circle under a small real parameter change because its isolating neighborhood contains only one root. Leaving the circle requires a multiple real zero in $w$.

At $c=1$,

$$
G_1(w)=2\cos\frac{(q+p)w}{2}\cos\frac{(q-p)w}{2}.
$$

If $p,q$ have opposite parity, $q+p,q-p$ are coprime odd integers. The common zeros of the two factors are exactly $w=\pi\pmod{2\pi}$, and they are exactly double. For every $c>1$, the zero equation at $w=\pi+iy$ becomes $\cosh(qy)/\cosh(py)=c$. This ratio increases strictly from one to infinity on $y>0$, since its logarithmic derivative is $q\tanh(qy)-p\tanh(py)>0$. A nonreal zero therefore exists, proving the first row.

If $p,q$ are both odd, there is no multiple zero at $c=1$: the function and derivative equations force $\sin(pw)=\sin(qw)=0$, and coprimality gives $w\in\pi\mathbb Z$, where the two cosines have the same sign. Simple-root stability of the finite polynomial therefore gives a strictly positive backward margin.

## The phase equation, multiplicities, and no reentry

In the odd/odd case, first consider a multiple real zero with $\cos(pw)\ne0$. Write uniquely

$$
a=pw-k\pi\in(-\pi/2,\pi/2),\qquad
b=qw-l\pi\in(-\pi/2,\pi/2).
$$

The zero equation forces $k,l$ to have opposite parity. Together with the derivative equation it gives

$$
\begin{aligned}
\cos b&=c\cos a,&\sin b&=c\alpha\sin a,\\
b&=\arctan(\alpha\tan a),&
f_\alpha(a)&=\frac{(pl-qk)\pi}{q},\\
c&=(1-d\sin^2a)^{-1/2},&
f_\alpha'(a)&=\frac{d}{1+\alpha^2\tan^2a}>0.
\end{aligned}
$$

The integer $pl-qk$ is odd. The function $f_\alpha$ is odd, with limit $(1-\alpha)\pi/2$ as $a\uparrow\pi/2$, while $c$ increases strictly with $|a|$. The first possible regular collision therefore has $|pl-qk|=1$; an interior solution exists exactly when $q-p>2$. It is attained: choose Bezout integers with $pl-qk=1$, put $a=a_*$, $b=\arctan(\alpha\tan a_*)$, and $w=(k\pi+a_*)/p$. The phase equation gives $qw=l\pi+b$, and the integer parities ensure the original function and derivative equations.

These Bezout solutions differ by $(k,l)\mapsto(k+p,l+q)$, hence by $w\mapsto w+\pi$; the negative sign gives their reflections. There are exactly four first regular collision points per period. They cannot coincide: coincidence of a reflection modulo $\pi$ would give $w\in(\pi/2)\mathbb Z$, where the cosines are either nonzero with equal signs or both zero, outside this regular case. At every regular collision,

$$
\partial_w^2G_c=c(q^2-p^2)\cos(pw)\ne0,
$$

so the multiplicity is exactly two.

The remaining case has both cosines zero. Coprimality gives $w=\pi/2\pmod\pi$. The derivative vanishes at a positive parameter exactly when $q-p\equiv2\pmod4$, and then $c=q/p$. Up to a nonzero real sign, the local function is $\sin(qh)-c\sin(ph)$. At $c=q/p$ its linear term vanishes and its cubic term is $-q(q^2-p^2)h^3/6$, so the zero is exactly triple. When $q-p=2$ there is no earlier regular collision, making this the first collision, twice per period. When $q-p\ge4$, such a collision is either absent or later than $c_*$.

We must still exclude a later restoration of an entirely real spectrum. At a regular collision the locally solved parameter curve satisfies

$$
c(w)=-\frac{\cos(qw)}{\cos(pw)},\qquad
c'(w_0)=0,\qquad c''(w_0)=-c_0(q^2-p^2)<0.
$$

As $c$ increases, two real roots merge and become a nonreal pair. At a triple collision the fixed root $h=0$ remains, while

$$
\frac{\sin(qh)}{\sin(ph)}
=\frac qp\left(1-\frac{q^2-p^2}{6}h^2+O(h^4)\right)
$$

likewise removes the other two real roots. This exhausts all possible real collisions. Let $T_n$ be the Chebyshev polynomial of the first kind. Then $G_c(w)=P_c(\cos w)$, where $P_c=T_q+cT_p$. In the odd/odd case $P_c(\pm1)\ne0$. Its discriminant is a polynomial in $c$, nonzero at $c=1$, so there are only finitely many collision parameters. Across each, the real-root count per period can only decrease; retaining multiplicity, the count at the collision equals that on the preceding side. Once the first loss occurs, no interval or isolated parameter can restore all real roots. Root continuity also keeps all roots real at the first collision. This proves the exact half-line in the table without assuming a half-line property.

Three endpoints can be checked by hand:

$$
\begin{aligned}
T_3(x)+3T_1(x)&=4x^3,\\
T_5(x)+\tfrac54T_1(x)&=16x(x^2-\tfrac58)^2,\\
T_5(x)+\tfrac53T_3(x)&=\tfrac83x^3(6x^2-5).
\end{aligned}
$$

They give the thresholds $-(9/8)\log3$, $-(25/24)\log(5/4)$, $-(25/16)\log(5/3)$ for $\alpha=1/3,1/5,3/5$, with triple, double, and triple critical collisions, respectively.

## Modular inverses locate the collisions

The threshold tells us when a collision occurs, but not how far it lies from the origin. Continue with coprime positive odd integers $p<q$. In the regular case set $b_*=\arctan(\alpha\tan a_*)$; when $q-p=2$, set $b_*=\pi/2$. Let $\ell\in\{1,\ldots,q-1\}$ be the inverse of $p$ modulo $q$, and define

$$
(r,\sigma)=
\begin{cases}
(\ell,1),&\ell<q/2,\\
(q-\ell,-1),&\ell>q/2.
\end{cases}
\qquad
Z_{p,q}=\pi r+\sigma b_*.
$$

Here $Z_{p,q}$ is exactly the shortest distance from the origin to any critical multiple zero. This manual formula separates two scales: the threshold margin is controlled by the denominator, while the collision location also depends on the centered modular inverse $r$.

To prove the formula, put $k=(p\ell-1)/q$. The phase equation gives $z_+=\pi\ell+b_*$ and $\alpha z_+=\pi k+a_*$; since $k,\ell$ have opposite parity, both the function and derivative vanish at $z_+$. The complete phase classification above says that the regular critical multiple zeros are exactly

$$
\{\pi\ell+b_*+m\pi q,\ -\pi\ell-b_*+m\pi q:m\in\mathbb Z\}.
$$

Since $0<b_*<\pi/2$, the shortest distance is $\min(\pi\ell+b_*,\pi(q-\ell)-b_*)$. When $\ell<q/2$, the comparison follows from $\pi(q-2\ell)>2b_*$; on the other side it reverses, giving precisely the stated sign. When $q-p=2$, we have $\ell=(q-1)/2$, so the formula gives $Z_{p,q}=\pi q/2$. The two sets then coincide modulo $\pi q$: they are the previously classified triple zeros and must not be counted twice as double zeros. In every case $Z_{p,q}\le\pi q/2$, and an integer $s$ satisfies

$$
pr-qs=\sigma,\qquad
1\le r<q/2,\qquad
r-s\text{ is odd},\qquad
\alpha r-s=\sigma/q.
$$

The integer $s$ may be zero. Although the original frequency is odd/odd, the integer relation locating its collision supplies an opposite-parity rational shadow.

## Denominator scale and the irrational limit

Put $s=\pi/q$. For $\alpha\in K\subset(0,1)$, Taylor expansion and a uniform local inverse give

$$
\begin{aligned}
f_\alpha(a)&=da-\frac{\alpha^2d}{3}a^3+O_K(a^5),\\
a_*&=\frac{s}{d}+\frac{\alpha^2s^3}{3d^3}+O_K(s^5),\\
\log c(a)&=\frac d2a^2+\frac{d(1-3\alpha^2)}{12}a^4+O_K(a^6).
\end{aligned}
$$

Uniformity follows because $d$ has a positive lower bound on $K$, allowing the analytic inverse function theorem in a common small neighborhood. Substitute the second line into the third and divide by $d$ to obtain the two-term expansion above. There is also an exact lower bound for every odd/odd fraction. From $(\log c)'=f_\alpha'\tan a$, $f_\alpha'\le d$, and $\tan a\ge a$, the substitution $u=f_\alpha(a)$ gives

$$
\log c_*\ge\int_0^{\pi/q}\frac{u}{d}\,du
=\frac{\pi^2}{2dq^2},\qquad
\tau_*\ge\frac{\pi^2}{2d^2q^2}.
$$

For $q-p=2$, take the limit $a\uparrow\pi/2$.

The exact irrational threshold also has a direct proof. For every $c>1$, choose $y>0$ with $\cosh y/\cosh(\alpha y)=c$. Since $\alpha$ is irrational, integers $n_j$ can be chosen with $2\pi\alpha n_j\to\pi\pmod{2\pi}$. For example, density of an irrational rotation follows by obtaining arbitrarily small nonzero steps from the pigeonhole principle and covering the circle by their multiples. Thus

$$
\cos(z+2\pi n_j)+c\cos(\alpha(z+2\pi n_j))
\longrightarrow\cos z-c\cos(\alpha z)
$$

locally uniformly. The limit has a simple zero at $z=iy$, since $\sinh y-c\alpha\sinh(\alpha y)>0$, equivalently strict increase of the hyperbolic-cosine ratio above. Rouche's theorem on a small circle disjoint from the real axis gives a nonreal zero of the original function. Together with the $c\le1$ argument, this proves threshold zero. At that time,

$$
F_\alpha(0,z)
=2\cos\frac{(1+\alpha)z}{2}\cos\frac{(1-\alpha)z}{2}
$$

has only real zeros. A common zero of the factors would give $z=\pi(k+l+1)$ and $\alpha z=\pi(k-l)$, forcing $\alpha$ rational, a contradiction. Every critical zero is therefore simple.

Finally, let reduced odd/odd fractions $p_n/q_n\to\alpha_0$ irrational. Such approximations can be made with nearest odd numerators over odd denominators; reduction removes only odd factors. Necessarily $q_n\to\infty$, and the uniform expansion gives $\Lambda_n\to0$. The inverse formula explains the escape directly: if $r_n$ were bounded on a subsequence, then $\alpha_nr_n-s_n=\sigma_n/q_n$ would also bound the integers $s_n$. A further subsequence would fix $r,s,\sigma$, and the limit would give $\alpha_0r=s$, a contradiction. Thus $r_n\to\infty$, and $Z_n\ge\pi r_n-\pi/2\to\infty$. Hence for every $R>0$, all critical multiple zeros of every sufficiently late model satisfy $|z|>R$. Local uniform convergence controls bounded regions; finite-period collision witnesses can leave them, so a simple limit is fully compatible with multiple endpoints in every finite model.

More precisely, the phase expansion gives $b_*=\alpha\pi/(dq)+O_K(q^{-3})$. Combining this with the threshold expansion and $r/q<1/2$ gives the uniform formula

$$
Z_{p,q}\sqrt{\tau_*}
=\frac{\pi^2}{\sqrt2\,d}\frac rq+O_K(q^{-2}).
$$

The square root has relative error $O_K(q^{-2})$, which retains its order after multiplication by bounded $r/q$; the phase correction $b_*\sqrt{\tau_*}$ has the same order. Knowing only $\tau_*\asymp q^{-2}$ therefore does not determine the growth rate of collision height.

## Continued fractions distinguish two escape scales

Let $P_n/Q_n$ be the ordinary continued-fraction convergents of a fixed irrational $\alpha_0\in(0,1)$. Start with $P_{-1}=1,P_0=0,Q_{-1}=0,Q_0=1$, and use $X_n=a_nX_{n-1}+X_{n-2}$ for both integer sequences. At sufficiently large odd/odd indices, the determinant identity gives

$$
\begin{aligned}
P_nQ_{n-1}-P_{n-1}Q_n&=(-1)^{n-1},\\
r_n&=\min(Q_{n-1},Q_n-Q_{n-1}),\\
Z_n&=\pi\min(Q_{n-1},Q_n-Q_{n-1})+O_{\alpha_0}(Q_n^{-1}).
\end{aligned}
$$

The two candidate residues sum to the odd number $Q_n$, so they cannot tie. If $a_n\ge2$, then $r_n=Q_{n-1}$; if $a_n=1$ and $n\ge3$, then $r_n=Q_{n-2}$. A large $a_n$ can therefore make the normalized height tend to zero, but is not necessary: $a_n=1$ with a large preceding partial quotient can do so too.

**A lower bound with controlled approximation quality.** Suppose the fixed $\alpha_0$ satisfies $|\alpha_0r-s|\ge c/r$ for some $c>0$ and all integers $r\ge1,s$, and put $\epsilon=|p/q-\alpha_0|$. The integer relation gives $c\le\epsilon r^2+r/q$. Under the additional bound $\epsilon q^2\le M$ for fixed $M>0$, solve the quadratic inequality in $x=r/q\ge0$ to obtain

$$
r\ge Lq,\qquad
L=\frac{2c}{1+\sqrt{1+4Mc}}>0,\qquad
\pi Lq-\pi/2\le Z_{p,q}\le\pi q/2.
$$

Along an infinite sequence of such approximations tending to $\alpha_0$, the collision height $Z_{p,q}$ consequently has order $\tau_*^{-1/2}$. The quality bound is a separate premise: bad approximability alone does not control how poorly arbitrary fractions are chosen. Convergents satisfy $M=1$, but we do not assume that infinitely many of them are odd/odd.

## Frequency accuracy determines the complete collision spectrum

The square-root scale above corresponds to quadratic approximation accuracy. How much slower can collisions escape at lower accuracy? We keep the irrational limit fixed throughout and allow different sequences of rational approximants.

::: {.remark #rem-appm-rational-collision-spectrum title="Accuracy and Collision Exponents at a Fixed Irrational Limit (Manual derivation)"}
**Manual derivation, not formalized in this book.** Fix an irrational $\alpha_0\in(0,1)$. For any sequence of reduced odd/odd fractions $p_n/q_n$ tending to it, write $Z_n$ for the nearest critical collision height and $\tau_n$ for the positive backward threshold margin, and define

$$
E_n=\frac{\log Z_n}{\log(1/\tau_n)}.
$$

Use only the eventual tail where $Z_n>1$ and $0<\tau_n<1$. The attainable pairs $(\liminf E_n,\limsup E_n)$ are exactly

$$
\mathcal S_0=\{(L,U):0\le L\le U\le\tfrac12\}.
$$

If $\alpha_0$ also satisfies the bad-approximation lower bound above, fix $0<\kappa\le2$ and restrict to sequences for which some finite constant $C>0$ satisfies $|p_n/q_n-\alpha_0|\le Cq_n^{-\kappa}$ eventually. The attainable pairs are then exactly

$$
\mathcal S_\kappa=\{(L,U):\kappa/4\le L\le U\le\tfrac12\}.
$$

For $0<\kappa<2$, every pair can even be realized for any preassigned $C>0$. At $\kappa=2$, existence is asserted for some finite $C$, not for every prescribed constant. A badly approximable limit admits no such infinite approximating sequence with $\kappa>2$.
:::

**From collision location to exponent.** We proved $r_n\to\infty$, and the frequencies eventually lie in a fixed compact interval $K\subset(0,1)$. The inverse formula and uniform threshold expansion give

$$
\begin{aligned}
\log Z_n&=\log r_n+O_K(1),\\
\log(1/\tau_n)&=2\log q_n+O_K(1),\\
E_n&=\frac{\log r_n}{2\log q_n}+o(1).
\end{aligned}
$$

The last step uses $0\le\log r_n\le\log q_n$. Every sequence therefore has its lower and upper limits in $[0,1/2]$.

With the bad-approximation lower bound and error $\epsilon\le Cq^{-\kappa}$, split $c\le\epsilon r^2+r/q$ into two cases. If $r/q\ge c/2$, bound $r$ directly; otherwise the first term is at least $c/2$. Thus

$$
r\ge A q^{\kappa/2},\qquad
A=\min\left(\frac c2,\sqrt{\frac{c}{2C}}\right)>0.
$$

Here we use $\kappa\le2$. Taking logarithms gives $\liminf E_n\ge\kappa/4$. For $\kappa>2$, applying bad approximability directly to $p/q$ gives $c/q^2\le\epsilon\le C/q^\kappa$, contradicting $q\to\infty$.

**Odd/odd lifts with a prescribed collision inverse.** Take coprime opposite-parity integers $0<s<r$, and fix $\sigma\in\{-1,1\}$. All solutions of the Bezout identity are

$$
pr-qs=\sigma,\qquad
(p,q)=(p_0+ks,q_0+kr),\quad k\in\mathbb Z.
$$

Modulo two, $(s,r)$ is either $(0,1)$ or $(1,0)$. The determinant is odd, so $(p_0,q_0)$ is neither zero nor $(s,r)$. Exactly one of the two remaining nonzero vectors is $(1,1)$, and adding $(s,r)$ interchanges them. Exactly one class of $k\pmod2$ therefore makes both $p,q$ odd, with denominators in an arithmetic progression of step $2r$. For every real $T>2r$, choose a solution with

$$
T\le q<T+2r,\qquad
\frac pq=\frac sr+\frac{\sigma}{rq}.
$$

Every common divisor divides $\sigma$, so $p,q$ are already coprime. Since $s\ge1$, $r-s\ge1$ and $q>2r$, we have $0<p<q$. The same $r<q/2$ is precisely the centered inverse for this fraction; reduction introduces no change of scale.

**Realizing every exponent at the same limit.** The continued-fraction determinant identity prevents all sufficiently late convergents from being odd/odd, since consecutive determinants would then vanish modulo two. We can therefore select opposite-parity convergents $s_n/r_n$ with denominators tending to infinity, eventually satisfying $0<s_n<r_n$ and $|\alpha_0-s_n/r_n|<r_n^{-2}$. This standard error estimate also follows directly from the complete quotient $x>1$: the absolute error of the $j$th convergent is $1/[Q_j(Q_jx+Q_{j-1})]$. Applying the lift to these shadows gives

$$
\epsilon_n=|p_n/q_n-\alpha_0|
\le r_n^{-2}+\frac1{r_nq_n}.
$$

Given $0<\gamma\le1/2$, put $a=1/(2\gamma)\ge1$ and choose $T=3r^a$. Then

$$
\begin{aligned}
3r^a&\le q<3r^a+2r\le5r^a,\\
\epsilon&\le\frac4{3r^2},\\
E_n&\longrightarrow\frac1{2a}=\gamma.
\end{aligned}
$$

For target exponent zero, instead take $a_n\to\infty$. Then $\log q_n=a_n\log r_n+O(1)$ and $E_n\to0$. All fractions still tend to the original fixed $\alpha_0$. With an accuracy constraint, $\gamma\ge\kappa/4$ is equivalent to $a\le2/\kappa$, giving one common finite constant

$$
\epsilon q^\kappa
\le\frac43\,5^\kappa r^{a\kappa-2}
\le\frac{100}{3}.
$$

For a target pair $L\le U$, use the constructions for exponents $L,U$ on even and odd indices, respectively; at a zero endpoint take $a_n$ tending to infinity. The two subsequences have their prescribed limits, so the whole sequence has lower and upper limits exactly $L,U$. Under an accuracy constraint the displayed bound supplies one common $C$. To make $q_n$ strictly increasing, select each next shadow with $r_{n+1}>q_n$, using the unbounded shadow denominators. This proves both complete attainable ranges.

For the stronger claim with a preassigned $C$ and $0<\kappa<2$, choose $\lambda>0$ with $\lambda^\kappa<C$ and replace the target by $T=\max(3r,\lambda r^a)$. If $a=1$, then $q$ is comparable to $r$, so $\epsilon q^\kappa\to0$. If $a>1$, then $q/r^a\to\lambda$. The first error term multiplied by $q^\kappa$ tends to zero when $a\kappa<2$, and to $\lambda^\kappa<C$ when $a\kappa=2$. The second term is $q^{\kappa-1}/r$. It tends to zero directly for $\kappa\le1$; for $1<\kappa<2$, use $a(\kappa-1)-1\le1-2/\kappa<0$. Both alternating subsequences eventually obey the same prescribed constant.

**Without an accuracy constraint, escape can be slower than any prescribed divergent scale.** At the same fixed $\alpha_0$, let $h(x)\to\infty$ be any positive nondecreasing function. The lifts can also be chosen so that

$$
Z_n\longrightarrow\infty,\qquad
\frac{Z_n}{h(1/\tau_n)}\longrightarrow0.
$$

Choose a fixed compact interval $K\subset(0,1)$ around $\alpha_0$. The uniform expansion gives $1/\tau\ge c_Kq^2$ and $Z\le B_Kr$ for sufficiently large denominators and frequencies in $K$, with $c_K,B_K>0$. For each sufficiently late shadow, enlarge $q_n$ along its unbounded lift progression until the frequency stays in $K$ and $h(c_Kq_n^2)\ge nB_Kr_n$. Monotonicity bounds the desired ratio by $1/n$. The shadow error still ensures frequency convergence, and $r_n\to\infty$ ensures that collisions really escape. This is an existence choice depending on the given $h$, with no algorithm claimed for arbitrary real inputs. Even a fixed badly approximable limit therefore supplies no uniform eventually divergent lower bound from the threshold margin alone; the explicit accuracy premise restores precisely the positive lower exponent above.

## Two escape scales along actual convergents

The lifted fractions need not be convergents of $\alpha_0$. The following two examples retain that extra sequence constraint, showing a stable square-root scale and slow escape caused by rapidly growing partial quotients.

For example, the odd/odd indices for $\alpha_0=(\sqrt5-1)/2=[0;1,1,\ldots]$ are exactly $n\equiv1\pmod3$. Omit $n=1$. The Fibonacci recurrence gives $Q_{n-2}/Q_n\to\alpha_0^2$: explicitly, $Q_n=(\varphi^{n+1}-(-\varphi)^{-n-1})/\sqrt5$, where $\varphi=1/\alpha_0$, as follows by checking the initial values and recurrence. Since $1-\alpha_0^2=\alpha_0$, the normalized formula gives the positive limit

$$
\lim_{n\equiv1\ (3)}Z_n\sqrt{\tau_n}
=\frac{\pi^2\alpha_0}{\sqrt2}.
$$

**Slow escape for one fixed computable irrational.** In contrast, take $a_1=a_2=a_3=1$ and recursively define

$$
a_n=
\begin{cases}
2Q_{n-1}^{\,n}+1,&n\equiv1\pmod3,\\
1,&\text{otherwise},
\end{cases}
\qquad n\ge4.
$$

Every partial quotient is odd. Modulo two, the convergent vectors cycle through $(0,1),(1,1),(1,0)$, so exactly the indices $n\equiv1\pmod3$ are odd/odd. The first selected term is $327/491$; after finitely many initial terms, all convergents lie in $(1/2,3/4)$. The infinite positive tail defines one irrational in this interval: the nested intervals between consecutive convergents shrink to a point, while a rational limit $A/B$ would contradict the strict error bound $|\alpha_0-P_n/Q_n|<1/(Q_nQ_{n+1})$ and the separation bound $1/(BQ_n)$ for distinct rationals. The infinite positive tail ensures that the limit is no finite convergent. This integer recursion computes a name for the real number by shrinking the intervals below any requested positive rational tolerance; no efficient complexity bound is claimed.

At the selected indices $r_n=Q_{n-1}$ and $Q_n>Q_{n-1}^{n+1}$. The uniform expansion on a fixed compact interval therefore gives, for every fixed $\eta>0$,

$$
\begin{aligned}
Z_n&\asymp Q_{n-1}\longrightarrow\infty,\\
Z_n\tau_n^\eta
&\le C_\eta Q_{n-1}Q_n^{-2\eta}
\le C_\eta Q_{n-1}^{1-2\eta(n+1)}\longrightarrow0.
\end{aligned}
$$

For the last step, take $n$ large enough that the exponent is at most $-1$. Thus, for this same irrational limit, every $\eta>0$ and $C>0$, an eventual bound $Z_n\ge C\tau_n^{-\eta}$ fails on the selected subsequence. These manual conclusions locate the endpoint collisions of rational approximants. They neither identify $Z_n$ with the first nonreal zero of the limiting irrational model at time $-\tau_n$ nor establish an escape rate or zero simplicity for the arithmetic family $H_t$.
