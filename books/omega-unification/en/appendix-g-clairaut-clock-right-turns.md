# One and Two Right Turns under a Common Clairaut Clock {#ou-clairaut-clock-right-turns}

In the fixed oriented meridian–azimuth section of the regular minimal-arc boundary, two routes with one and two true interior right turns can have the same spatial endpoints and the same full causal clock as a function of arclength. We characterize exactly when this happens. There are two endpoint-matching branches; their union exists precisely for a normalized Clairaut magnitude $k_*<k<1/\sqrt2$, where $k_*$ is the unique integral root defined below and

$$
                         0.58937<k_*<0.58938.
$$

For prescribed endpoints the exact branch equation is still necessary. Every eligible pair has nonzero signed Levi–Civita transport difference. Of the two endpoint-anchored normal-overlap profiles, one agrees identically and the other separates the routes.

## Setting and exact classification {#ou-clairaut-clock-setting}

Put

$$
 u_0=\frac{\pi}{4\sqrt2},\qquad r=\frac{\sqrt2-1}{2},\qquad
 f(u)=\frac{\sqrt2\cos(\sqrt2u)-1}{2},\qquad
 U(u)=\frac{1+\sqrt2\sin(\sqrt2u)}2.
$$

The embedding $X(u,\varphi)=(U(u),f(u)\cos\varphi,f(u)\sin\varphi)$, with $|u|<u_0$ and physical azimuth $\varphi\in\mathbb R/(2\pi\mathbb Z)$, has metric

$$
 g=du^2+f(u)^2d\varphi^2,
 \qquad(e_1,e_2)=(\partial_u,f^{-1}\partial_\varphi).
$$

Indeed $U'=\cos(\sqrt2u)$, $f'=-\sin(\sqrt2u)$, and the meridian derivative has unit norm. This is the totally geodesic section of the actual body [G]. All routes below use unit arclength $s\in[0,S]$, finitely many geodesic legs, and $\dot u>0$ at every point, including both one-sided endpoint derivatives. Every corner is a right angle; a counted turn lies strictly between departure and arrival. Smooth passage through a prospective corner is not a turn. The spatial route need not be $C^1$; its common scalar clock is $C^1$.

For $0<p<r/\sqrt2$, define $a,u_*>0$ uniquely by

$$
 f(a)=\sqrt2p,\quad f(u_*)=p,\quad 0<a<u_*<u_0,
 \qquad H_p(u)=\frac{p}{f(u)\sqrt{f(u)^2-p^2}}.
$$

For arbitrary meridional departure and arrival satisfying

$$
                 -u_*<u_-<-a<a<u_+<u_*,                 \tag{1}
$$

write

$$
 L=\int_{u_-}^{-a}H_p\,du,\quad
 B=\int_{-a}^{a}H_p\,du,\quad
 R=\int_a^{u_+}H_p\,du,\quad
 T=\int_a^{u_*}H_p\,du.                                \tag{2}
$$

The last integral is an improper integral with finite value. Normalize departure azimuth to zero and let $\Delta\in\mathbb R/(2\pi\mathbb Z)$ be the prescribed oriented arrival azimuth. A sign word records the sign of $d\varphi/du$ on the three intervals cut by $-a,a$, including a cut at which a route is smooth.

::: {.theorem #thm-ou-clairaut-clock-right-turns title="Common-clock classification" status="written-proof" proof="pf-ou-clairaut-clock-right-turns" repository="https://github.com/the-omega-institute/trureturing-books" source="Common-clock classification theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4687"}

A one-turn route $\Gamma_1$ and a two-turn route $\Gamma_2$ have these prescribed spatial endpoints and a common $C^1$ causal arclength clock if and only if their clock has one common magnitude $p$, (1) holds, and one of the following rows holds, for $\sigma=+1$ or $-1$:

| Branch | Exact tail condition | Word of $\Gamma_1$ | Word of $\Gamma_2$ | Required $\Delta\pmod{2\pi}$ |
|---|---|---|---|---|
| right tail | $R=B$ | $\sigma(+,+,-)$ | $\sigma(+,-,+)$ | $\sigma L$ |
| left tail | $L=B$ | $\sigma(-,+,+)$ | $\sigma(+,-,+)$ | $\sigma R$ |

The clock condition means the following exact test, rather than arbitrary choice of a $C^1$ function. Given $U\in C^1([0,S])$, require $0<U<1$ and recover

$$
 u(s)=\frac1{\sqrt2}\arcsin\frac{2U(s)-1}{\sqrt2}.
$$

Its values must lie in the regular chart, it must have the specified meridional endpoints, and for a constant $p\ge0$ it must satisfy

$$
 \dot u=\sqrt{1-\frac{p^2}{f(u)^2}}>0,
 \qquad
 \dot U=\cos(\sqrt2u)\sqrt{1-\frac{p^2}{f(u)^2}}.       \tag{3}
$$

Equivalently $0<\dot u\le1$ and $f(u)\sqrt{1-\dot u^2}$ is constant. In particular $p<\min_{[u_-,u_+]}f$ and

$$
 S=\int_{u_-}^{u_+}\frac{du}{\sqrt{1-p^2/f(u)^2}}.       \tag{4}
$$

For a pair in the theorem $p$ must be positive and less than $r/\sqrt2$. If no profile is prescribed, (3)–(4) supply it; if a profile is prescribed, this test is necessary. Thus the theorem is also an existence criterion for a common clock, not just a criterion conditional on having found one.

The right-tail branch has equal departure tangents; the left-tail branch has opposite azimuthal components at departure and hence unequal tangents. Requiring the initial tangent also to match retains exactly the right-tail branch. A prescribed forward unit initial tangent $(c,t)$ in the section frame fixes $p=f(u_-)|t|$ and, in that branch, $\sigma=\operatorname{sgn}t$, in addition to (3).

Here is the union and intersection of the eligible meridional intervals. For fixed $p$, let $W_p(x)=\int_a^xH_p\,du$ on $a<x<u_*$. It is strictly increasing onto $(0,T)$. When $B<T$, there is a unique $b\in(a,u_*)$ with $W_p(b)=B$. The two families are exactly

$$
 \mathcal I_R=\{[-x,b]:a<x<u_*\},\qquad
 \mathcal I_L=\{[-b,y]:a<y<u_*\}.                       \tag{5}
$$

Without tangent matching the family is $\mathcal I_R\cup\mathcal I_L$; their intersection is the single interval $[-b,b]$. At a prescribed azimuth $\Delta=\sigma d$, $0<d<T<\pi$, the two candidate intervals are precisely $[-W_p^{-1}(d),b]$ and $[-b,W_p^{-1}(d)]$; they coincide exactly when $d=B$. Thus the possible azimuths when endpoints are free form $(-T,0)\cup(0,T)$, interpreted modulo $2\pi$. If $B\ge T$, both families are empty. For fixed meridional endpoints put $m=\min(-u_-,u_+)$, $M=\max(-u_-,u_+)$. Necessarily $u_-<0<u_+$, and the open magnitude interval allowing two interior turns is

$$
 \left(\frac{f(m)}{\sqrt2},\ \min\{f(M),r/\sqrt2\}\right). \tag{6}
$$

Matching further requires $p>rk_*$, one exact tail equation, and the stated azimuth. A global threshold alone does not settle a fixed endpoint pair.

:::

::: {.proof #pf-ou-clairaut-clock-right-turns}

## Clock and endpoint proof {#ou-clairaut-clock-endpoint-proof}

On a geodesic leg Clairaut's equation and unit speed give

$$
 f^2\dot\varphi=c,\qquad \dot u^2+\frac{c^2}{f^2}=1.
$$

At a join a $C^1$ clock gives the same $\dot u=\dot U/\cos(\sqrt2u)$ on both sides, so $|c|$ agrees. The same clock on the other route gives the same magnitude there as well. This proves (3) with a single $p$. For $p>0$, a leg has $c=\sigma p$, and its unit tangent is $(\sqrt{1-p^2/f^2},\sigma p/f)$. Equal signs give the same tangent. Opposite signs are perpendicular exactly when $1-2p^2/f^2=0$, namely at $-a,a$. Strictly increasing $u$ visits each level at most once. Two true interior turns therefore force (1) and the word $\pm(+,-,+)$; one turn has word $\pm(+,+,-)$ or $\pm(+,-,-)$.

Conversely solve (3), set $d\varphi/du=\sigma H_p$ on each signed piece, and use a word from the table. Then $f^2\dot\varphi=\sigma p$; differentiating (3) gives $\ddot u=p^2f'/f^3=ff'\dot\varphi^2$, the other geodesic equation. These are unit-speed geodesic legs, the indicated switches are right angles, and (1) makes them true interior corners. Equation (3) has a smooth positive right-hand side on the closed route interval, so the resulting common $U(s)$ is $C^1$, including across corners and at both endpoints.

We prove below that $0<L,R<T<\pi$ and $0<B<\pi$. The azimuth sums for one-turn words are $\pm(L+B-R)$, $\pm(L-B-R)$, and for two turns $\pm(L-B+R)$. Comparing each one-turn word with a fixed two-turn sign gives differences, up to signs,

$$
                  2(B-R),\quad 2L,\quad 2R,\quad 2(L-B).
$$

Every difference has absolute value less than $2\pi$. Consequently equality modulo $2\pi$ forces ordinary equality; the positive tails rule out the middle two cases. The remaining cases give exactly the table, including both signs. This also proves (5), its intersection, and the tangent assertion. Formula (6) is just $a<m$, or $\sqrt2p>f(m)$, together with $p<f(M)$ and $a>0$.

The excluded boundaries are substantive. For $p=0$, (3) gives a meridian with $\dot u=1$ and no right turn. For $p>r/\sqrt2$ there is no right-switch level; at $p=r/\sqrt2$, or $k=1/\sqrt2$, there is just the single level $u=0$, so at most one turn. An endpoint at a prospective turn does not supply an interior turn. An endpoint at $|u|=u_*$ has $\dot u=\dot U=0$ and is forbidden by strict forwardness. These conventions apply to arbitrary starts and stops, not just symmetric intervals.

## The unique threshold and its certificate {#ou-clairaut-clock-threshold}

Write $k=p/r\in(0,1/\sqrt2)$. On the positive meridian,

$$
 (f')^2=2(r-f)(1+r+f),\qquad r(1+r)=\tfrac14.
$$

With $y=f/r$, the positive azimuth measure is

$$
 \frac{k\,dy}{y\sqrt{y^2-k^2}\sqrt{2r(1-y)(1+r+ry)}}.
$$

Use the increasing substitution

$$
 y=\frac{k}{\sqrt{\cos^2t+k^2\sin^2t}},\quad 0\le t\le\pi/2.
$$

It sends $y=k,\sqrt2k,1$ to $t=0,\tau,\pi/2$, where

$$
 \tau=\arcsin\frac1{\sqrt{2(1-k^2)}}.
$$

Since $k\,dy/(y\sqrt{y^2-k^2})=\sqrt{1-y^2}\,dt$, cancellation of $\sqrt{1-y}$ gives

$$
 g_k(t)=\sqrt{\frac{1+y}{2r(1+r+ry)}},\qquad
 T(k)=\int_0^\tau g_k(t)\,dt,\quad
 B(k)=2\int_\tau^{\pi/2}g_k(t)\,dt.                    \tag{7}
$$

The endpoint singularities are thereby removed. Both $y$ and $g_k$ increase strictly with $t$ in the interior. Furthermore

$$
 \sqrt2\le g_k(t)\le G:=\sqrt{2+\sqrt2}<2,\qquad
                       \pi/4<\tau<\pi/2.
$$

Thus $T<G\pi/2<\pi$, $B<G\pi/2<\pi$, and the tail bounds used above follow.

The two parameter ranges in the uniqueness proof must be distinguished. If $0<k\le1/\sqrt3$, then $\tau\le\pi/3$, and strict increase of the weight gives

$$
 \frac BT>
 \frac{2(\pi/2-\tau)g_k(\tau)}{\tau g_k(\tau)}\ge1.    \tag{8}
$$

For the later range, calculate at fixed $t$

$$
 h_k(t):=\partial_k\log g_k(t)
 =\frac{y(1-y)}{2k(1-k^2)(1+r+ry)}.
$$

The derivative in $y$ of $w(y)=y(1-y)/(1+r+ry)$ is

$$
 w'(y)=\frac{(1+r)(1-2y)-ry^2}{(1+r+ry)^2}.
$$

It is positive before, and negative after,

$$
 y_c=\frac1{1+\sqrt{(1+2r)/(1+r)}}<\tfrac12.
$$

In particular, for $k\ge1/2$ the function $h_k(t)$ strictly decreases with $t$. For $k<y_c$ it first increases and then decreases; this argument does not assert that $B/T$ decreases throughout the small-$k$ range. Put $V=B/2$. Differentiation under the smooth integrals in (7) yields

$$
 \frac{d}{dk}\log\frac BT
 =\langle h_k\rangle_{[\tau,\pi/2]}
  -\langle h_k\rangle_{[0,\tau]}
  -g_k(\tau)\tau'\left(\frac1V+\frac1T\right)<0
                                                        \tag{9}
$$

for $1/2\le k<1/\sqrt2$; averages use positive weight $g_k\,dt$, and $\tau'>0$. Both the difference of averages and the moving-boundary term have the displayed strict sign. The positivity range (8) overlaps this monotonicity range.

For completeness, dominated convergence gives $B/T\to2$ as $k\downarrow0$. At the upper end put $\delta=1/\sqrt2-k$, $A_0=\int_0^{\pi/2}g_{1/\sqrt2}(t)\,dt>0$. Then

$$
 \ell:=\pi/2-\tau=\sqrt{2\sqrt2\,\delta}+O(\delta^{3/2}),\qquad
 B=2G\sqrt{2\sqrt2\,\delta}+O(\delta^{3/2}),
$$

because $g_k(\pi/2)=G$ and $g_k(t)-G=O((\pi/2-t)^2)$ uniformly near this endpoint. Smooth dependence on $k$ gives $\int_0^{\pi/2}g_k=A_0+O(\delta)$. Hence

$$
 B-T=-A_0+3G\sqrt{2\sqrt2\,\delta}+O(\delta)<0
                                                        \tag{10}
$$

near the upper end. Equations (8)–(10) prove that there is exactly one root $k_*$ of $B=T$, that $B>T$ below it and $B<T$ above it. Equality is sharply excluded: $L,R<T$ for forward endpoints, so $B=T$ would require a forbidden turning endpoint. Thus some endpoints work exactly for $k_*<k<1/\sqrt2$; the threshold is existential in endpoints.

The finite numerical input locating this unique root is the unchanged `bracket.c` reproduced [below](#ou-clairaut-clock-certificate). It uses FLINT Arb balls at 128-bit precision, exact rational inputs $58937/100000,58938/100000$, and 32768 equal panels on each of the two angle intervals in (7). For an increasing weight, with $n=32768$, $t_i=a+i(b-a)/n$,

$$
 D^-_{[a,b]}=\frac{b-a}{n}\sum_{i=0}^{n-1}g_k(t_i)
 \le\int_a^b g_k\le
 D^+_{[a,b]}=\frac{b-a}{n}\sum_{i=1}^{n}g_k(t_i).
$$

Thus the program's `lower` encloses $2D^-_{[\tau,\pi/2]}-D^+_{[0,\tau]}$ and `upper` encloses $2D^+_{[\tau,\pi/2]}-D^-_{[0,\tau]}$. Rational division, $r,\pi,\tau$, panel points, weights and sums are all ball operations enclosing their exact values. A positive whole lower ball and negative whole upper ball establish the required strict signs; the printed decimal midpoints alone are not the certificate. The certificate was rebuilt with Apple clang 21.0.0 and FLINT 3.6.0, with program exit **0**, and printed:

```text
58937/100000: lower [4.417342545442041e-5 +/- 3.90e-21], upper [4.891321015880299e-5 +/- 3.13e-21]
58938/100000: lower [-4.653214477134254e-5 +/- 3.16e-21], upper [-4.179249280891062e-5 +/- 3.16e-21]
program_exit=0
```

In particular safe outward bounds are $B-T>4.4173425454420\,10^{-5}$ at the lower rational and $B-T<-4.1792492808909\,10^{-5}$ at the upper rational. To reproduce it, save the [complete certificate](#ou-clairaut-clock-certificate) as `bracket.c` and run:

```sh
cc -O2 -Wall -Wextra -Wpedantic -I/opt/homebrew/include bracket.c \
  -L/opt/homebrew/lib -lflint -lmpfr -lgmp -o .bracket-replay
./.bracket-replay
replay_status=$?
printf 'program_exit=%s\n' "$replay_status"
rm -f .bracket-replay
test "$replay_status" -eq 0
```

For other installations replace the include/library prefix with that of FLINT 3.x. A piecewise-linear (PL) reproduction uses the affine interpolant through the same exact nodal weights: its integral is $M=(D^-+D^+)/2$ and its error is at most $E=(D^+-D^-)/2$. Consequently $\widetilde F=2M_{[\tau,\pi/2]}-M_{[0,\tau]}$ satisfies $|(B-T)-\widetilde F|\le2E_{[\tau,\pi/2]}+E_{[0,\tau]}$, giving exactly the same enclosing lower and upper sums. Monotonicity suffices for this PL error bound; no unproved convexity assumption is needed. The route itself is also reproduced by a PL azimuth in the common variable $w=\int_{u_-}^{u}H_p\,du$: use the signed slopes from the theorem's table, then use (3) to recover arclength.

## Signed transport and endpoint-normal profiles {#ou-clairaut-clock-readings}

The section connection is

$$
 \nabla e_1=f'\,d\varphi\,e_2,\qquad
 \nabla e_2=-f'\,d\varphi\,e_1,
$$

so a parallel vector's frame angle changes by $-\int f'\,d\varphi$ [G]. No extra rotation of a carried vector is inserted at a corner. Set

$$
 Q(u)=\arccos\frac p{f(u)},\quad q_-=Q(u_-),\quad q_+=Q(u_+),
 \qquad 0<q_\pm<\pi/4,
$$

so $Q'=f'H_p$ and $Q(-a)=Q(a)=\pi/4$. Let $\alpha_j$ be the signed angle of $P_j$, the parallel transport on $\Gamma_j$, in the endpoint section frames. Summing $-\sigma\,dQ$ gives all signs, including nonsymmetric endpoints:

| Branch | $\alpha_1$ | $\alpha_2$ | Angle $D=\alpha_2-\alpha_1$ of $P_1^{-1}P_2$ |
|---|---|---|---|
| $R=B$ | $\sigma(q_-+q_+-\pi/2)$ | $\sigma(q_--q_+)$ | $\sigma(\pi/2-2q_+)$ |
| $L=B$ | $\sigma(\pi/2-q_--q_+)$ | $\sigma(q_--q_+)$ | $-\sigma(\pi/2-2q_-)$ |

In either branch the constrained endpoint has $|u|=b$, so

$$
 |D|=J=\frac\pi2-2Q(b)\in(0,\pi/2),\qquad
 \sin J=\frac{2p^2}{f(b)^2}-1=\frac{f(a)^2}{f(b)^2}-1>0. \tag{11}
$$

This is an actual signed separation, not a winding ambiguity. Comparing $P_1^{-1}P_2e_1$ with a retraced route and reading along $e_2$ gives $\sin D$ versus zero. Their closed scalar error intervals are disjoint exactly for $\varepsilon<\sin J/2$; at equality the midpoint is compatible with both. Alternatively the endpoint images of any common unit pointer have Euclidean distance $2\sin(J/2)$, so closed vector error balls separate exactly for $\varepsilon<\sin(J/2)$.

The unit ambient normal and its overlap with an anchor $C=(u_C,\varphi_C)$ are

$$
 N(u,\varphi)=(\sin(\sqrt2u),\cos(\sqrt2u)\cos\varphi,
                            \cos(\sqrt2u)\sin\varphi),
$$

$$
 q_C(u,\varphi)=s_Cs(u)+c_Cc(u)\cos(\varphi-\varphi_C),\quad
 s(u)=\sin(\sqrt2u),\quad c(u)=\cos(\sqrt2u),             \tag{12}
$$

where $s_C=s(u_C)$, $c_C=c(u_C)>0$. This follows directly from the embedding and agrees with the fixed-start overlap in [E]. Let $A=(u_-,0)$, $E=(u_+,\Delta)$, put $s_\pm=s(u_\pm)$, $c_\pm=c(u_\pm)$, and denote by $q_{C,j}(u)$ the full overlap profile on route $j$. These raw overlaps are defined globally, even when zero or negative.

Here are the profiles on every piece. Write $x=\int_{u_-}^{u}H_p(v)\,dv$ on the left interval, $t=\int_{-a}^{u}H_p(v)\,dv\in[0,B]$ in the middle, and $z=\int_a^{u}H_p(v)\,dv\in[0,R]$ on the right. In the right-tail branch $R=B$, the two azimuths are

$$
 (\varphi_1,\varphi_2)=\sigma
 \begin{cases}
 (x,x)&u_-\le u\le-a,\\
 (L+t,L-t)&-a\le u\le a,\\
 (L+B-z,L-B+z)&a\le u\le u_+.
 \end{cases}
$$

Here $\Delta=\sigma L$. The routes agree before $-a$ and are reflected about azimuth $\Delta$ thereafter. Consequently, on the entire interval,

$$
 q_{E,1}=q_{E,2},
$$

$$
 q_{A,1}-q_{A,2}
 =-2c_-c(u)\sin L
 \begin{cases}0&u\le-a,\\ \sin t&-a\le u\le a,\\
                       \sin(B-z)&a\le u\le u_+.
 \end{cases}                                           \tag{13}
$$

It is strictly negative for $-a<u<u_+$. In the left-tail branch $L=B$, the azimuths are

$$
 (\varphi_1,\varphi_2)=\sigma
 \begin{cases}
 (-x,x)&u_-\le u\le-a,\\
 (-B+t,B-t)&-a\le u\le a,\\
 (z,z)&a\le u\le u_+,
 \end{cases}
 \qquad\Delta=\sigma R.
$$

They are reflected about departure azimuth until $a$ and agree thereafter. Thus, on the entire interval,

$$
 q_{A,1}=q_{A,2},
$$

$$
 q_{E,1}-q_{E,2}
 =-2c_+c(u)\sin R
 \begin{cases}\sin x&u_-\le u\le-a,\\
                \sin(B-t)&-a\le u\le a,\\0&u\ge a.
 \end{cases}                                           \tag{14}
$$

It is strictly negative for $u_-<u<a$. Positivity of the sines follows from $0<L,B,R<\pi$, and these formulas hold for both orientations $\sigma$. For example (13) at $u=a$ has gap $2c_-c(a)\sin L\sin B>0$, and (14) at $u=-a$ has gap $2c_+c(a)\sin R\sin B>0$; a closed error radius less than half the respective gap is necessary and sufficient for that scalar reading to separate the known pair. For the distinguishing anchor's whole raw profile with uniform error the sharp condition is $\varepsilon<\tfrac12\max_u|q_{C,1}(u)-q_{C,2}(u)|$; the maximum is positive and the midpoint profile proves sharpness at equality.

The logarithmic reading $\Phi_C=-\log q_C$ is defined only on the strictly positive domain $q_C>0$. On a common positive distinguishing portion, (13) or (14) gives $\Phi_{C,1}>\Phi_{C,2}$. Global positivity is not assumed. If an entire route lies in this domain, integrating $d\Phi_C$ is an endpoint difference, even though its full profile can differ. Both routes have the same overlaps at departure and arrival for either anchor.

Both raw anchor profiles together reconstruct physical azimuth whenever $\sin\Delta\ne0$. Indeed the common clock fixes $u$, and

$$
 \xi(u):=\frac{q_A-s_-s(u)}{c_-c(u)}=\cos\varphi,\qquad
 \eta(u):=\frac{q_E-s_+s(u)}{c_+c(u)}=\cos(\varphi-\Delta)
$$

give

$$
 \sin\varphi=\frac{\eta-\xi\cos\Delta}{\sin\Delta}.
$$

The initial lift then recovers the azimuth signs and the turns. In every eligible pair $\Delta=\sigma d$ with $0<d<T<\pi$, so this nondegeneracy holds automatically. Where both logarithmic readings exist they supply the same reconstruction through $q_C=e^{-\Phi_C}$.

The small symmetric construction [E] occurs on the intersection interval $[-b,b]$, with $L=B=R$ and words $++-$, $+-+$. For small $a$, $f(3a)>p$; strict increase of $H_p$ with $|u|$ gives $W_p(3a)>B$ and hence $a<b<3a$. Now $H_p=1/r+O(a^2)$ uniformly on $|u|\le3a$, so $B=2a/r+O(a^3)$ and $b=3a+O(a^3)$. Its normals stay uniformly close, making the logarithmic readings defined throughout. This local example is contained in the classification. More generally, an endpoint heap, understood as a chain-independent endpoint transport $T(A,E)$ with $T(C,E)T(A,C)=T(A,E)$, gives identical results on the two routes. Also, for any fixed common ordinate $\gamma$, the phases $e^{i\gamma[U(s)-U(0)]}$ agree pointwise, as do ratios formed with a common pair of ordinates. Neither statement identifies the Levi–Civita transports in (11); these phase equalities use no RH.

:::

## Complete numerical certificate {#ou-clairaut-clock-certificate}

The following is the complete, unchanged C source used for the strict bracket. The proof above justifies its enclosing sums; its sign tests use whole Arb balls.

```c
#include <flint/arb.h>
#include <stdio.h>

enum { precision = 128, panels = 32768 };

static void weight(arb_t out, const arb_t angle, const arb_t k, const arb_t r)
{
    arb_t cosine, sine, denominator, y, factor;
    arb_init(cosine);
    arb_init(sine);
    arb_init(denominator);
    arb_init(y);
    arb_init(factor);

    arb_sin_cos(sine, cosine, angle, precision);
    arb_sqr(cosine, cosine, precision);
    arb_mul(sine, sine, k, precision);
    arb_sqr(sine, sine, precision);
    arb_add(denominator, cosine, sine, precision);
    arb_sqrt(denominator, denominator, precision);
    arb_div(y, k, denominator, precision);
    arb_add_ui(y, y, 1, precision);
    arb_mul(factor, r, y, precision);
    arb_add_ui(factor, factor, 1, precision);
    arb_mul(factor, factor, r, precision);
    arb_mul_2exp_si(factor, factor, 1);
    arb_div(out, y, factor, precision);
    arb_sqrt(out, out, precision);

    arb_clear(cosine);
    arb_clear(sine);
    arb_clear(denominator);
    arb_clear(y);
    arb_clear(factor);
}

/* Monotonicity of the weight makes left and right sums rigorous bounds. */
static void sums(arb_t lower, arb_t upper, const arb_t a, const arb_t b,
                 const arb_t k, const arb_t r)
{
    arb_t step, angle, value, interior;
    arb_init(step);
    arb_init(angle);
    arb_init(value);
    arb_init(interior);

    arb_sub(step, b, a, precision);
    arb_div_ui(step, step, panels, precision);
    for (unsigned long i = 1; i < panels; ++i) {
        arb_mul_ui(angle, step, i, precision);
        arb_add(angle, angle, a, precision);
        weight(value, angle, k, r);
        arb_add(interior, interior, value, precision);
    }
    weight(value, a, k, r);
    arb_add(lower, interior, value, precision);
    arb_mul(lower, lower, step, precision);
    weight(value, b, k, r);
    arb_add(upper, interior, value, precision);
    arb_mul(upper, upper, step, precision);

    arb_clear(step);
    arb_clear(angle);
    arb_clear(value);
    arb_clear(interior);
}

static int verify(unsigned long numerator, int positive)
{
    arb_t r, k, tau, half_pi, zero, tlo, thi, blo, bhi, lower, upper;
    arb_init(r); arb_init(k); arb_init(tau); arb_init(half_pi); arb_init(zero);
    arb_init(tlo); arb_init(thi); arb_init(blo); arb_init(bhi);
    arb_init(lower); arb_init(upper);

    arb_sqrt_ui(r, 2, precision);
    arb_sub_ui(r, r, 1, precision);
    arb_mul_2exp_si(r, r, -1);
    arb_set_ui(k, numerator);
    arb_div_ui(k, k, 100000, precision);
    arb_sqr(tau, k, precision);
    arb_neg(tau, tau);
    arb_add_ui(tau, tau, 1, precision);
    arb_mul_2exp_si(tau, tau, 1);
    arb_sqrt(tau, tau, precision);
    arb_inv(tau, tau, precision);
    arb_asin(tau, tau, precision);
    arb_const_pi(half_pi, precision);
    arb_mul_2exp_si(half_pi, half_pi, -1);
    sums(tlo, thi, zero, tau, k, r);
    sums(blo, bhi, tau, half_pi, k, r);
    arb_mul_2exp_si(blo, blo, 1);
    arb_mul_2exp_si(bhi, bhi, 1);
    arb_sub(lower, blo, thi, precision);
    arb_sub(upper, bhi, tlo, precision);
    printf("%lu/100000: lower ", numerator);
    arb_printn(lower, 16, 0);
    printf(", upper ");
    arb_printn(upper, 16, 0);
    putchar('\n');
    int ok = positive ? arb_is_positive(lower) : arb_is_negative(upper);

    arb_clear(r); arb_clear(k); arb_clear(tau); arb_clear(half_pi); arb_clear(zero);
    arb_clear(tlo); arb_clear(thi); arb_clear(blo); arb_clear(bhi);
    arb_clear(lower); arb_clear(upper);
    return ok;
}

int main(void)
{
    return verify(58937, 1) && verify(58938, 0) ? 0 : 1;
}
```

## Arithmetic calibration with an imposed selector {#ou-clairaut-clock-arithmetic}

Use the frozen classical RH theorem [RH], its fixed-base Landau consequence [L], and the multiplicity-aware Riemann–von Mangoldt source [RvM] as proved external inputs at the cited revision. The geometric classification remains a written proof. Impose the additional external selector

$$
                  k(\gamma)=\frac{|\cos(\gamma\log2/2)|}{\sqrt2}.
$$

Positive zero occurrences are counted by analytic multiplicity. Under this imposed calibration, the limiting fraction $\mathcal F$ of occurrences for which *some* matching spatial endpoints and a common clock exist is exactly

$$
                  \boxed{\mathcal F=\frac2\pi\arccos(\sqrt2\,k_*)}. \tag{15}
$$

Here the normalization must distinguish a window count from a cumulative count. Set

$$
 N(Y)=\sum_{0<\gamma\le Y}m_\gamma,\qquad
 D(Y)=\sum_{Y/2<\gamma\le Y}m_\gamma=N(Y)-N(Y/2).
$$

The pinned main estimate [RvM-main] counts $(T,2T]$. With $T=Y/2$, it gives

$$
 D(Y)=\frac{Y}{4\pi}
 \left(\log\frac{Y}{4\pi}+2\log2-1\right)+O(\log Y)
 \sim\frac{Y\log Y}{4\pi}.
$$

Thus this estimate counts $(Y/2,Y]$, a subset of $(0,Y]$; it is a lower bound on $N(Y)$ of order $Y\log Y$ as $Y$ grows. In particular, for some $c_0>0$ and all sufficiently large $Y$,

$$
 N(Y)\ge D(Y)\ge c_0Y\log Y,\qquad \frac{Y}{N(Y)}\longrightarrow0.
$$

This lower bound suffices for the normalized Fourier average; no cumulative asymptotic is needed here.

For every fixed positive integer $n$, apply [L] at the fixed base $x=2^n>1$. The proved RH input puts the zeros on the critical line and supplies the factor $\sqrt x=2^{n/2}$ in this Landau conversion. Since the von Mangoldt coefficient at $2^n$ is $\log2$, the result is

$$
 \frac1Y\sum_{0<\gamma\le Y}m_\gamma e^{in\gamma\log2}
 \longrightarrow-\frac{\log2}{2\pi\,2^{n/2}}.
$$

Multiplying this convergent expression by $Y/N(Y)\to0$ gives

$$
 \frac1{N(Y)}\sum_{0<\gamma\le Y}m_\gamma e^{in\gamma\log2}
 \longrightarrow0.
$$

Negative Fourier frequencies are complex conjugates; the zeroth coefficient is one. Density of trigonometric polynomials in continuous functions on the circle therefore gives Haar equidistribution of $\gamma\log2\pmod{2\pi}$, with multiplicity. The set $\sqrt2k_*<|\cos(t/2)|<1$ has Haar measure $2\arccos(\sqrt2k_*)/\pi$. Its two threshold cutoffs and its upper-boundary point are Haar null, so strict inequalities have the same limiting measure; $k=1/\sqrt2$ nevertheless remains geometrically excluded. An exact bound from the certified bracket is

$$
 \frac2\pi\arccos\!\left(\frac{58938\sqrt2}{100000}\right)
 <\mathcal F<
 \frac2\pi\arccos\!\left(\frac{58937\sqrt2}{100000}\right).
$$

This is a model calibration by an imposed selector. It asserts neither autonomous phase extraction nor that prescribed endpoints work, evenly spaced zeros, or a geometric necessity for this selector. The classification and transport proof above are deterministic.

## Sources {#ou-clairaut-clock-sources}

- [G] [Actual section metric, connection, and reflection](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport).
- [E] [Small symmetric equal-clock pair and its overlap and transport readings](appendix-a-arc-body-transport.md#ou-body-equal-clock-rate-geodesics).
- [RH] [Frozen classical RH declaration](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Zeros/GRH.lean#L18).
- [L] [Frozen fixed-base Landau phase limit, `actual_fixed_phase_tendsto`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Cutoff.lean#L86-L98).
- [RvM] [Frozen Riemann–von Mangoldt source and canonical multiplicity-aware zero presentation](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/UnconditionalCanonicalZeroData.lean#L41-L83).
- [RvM-main] [Pinned window-count normalization, `main` for $(T,2T]$](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Hypotheses.lean#L64-L79).
