# Quartic reconstruction from prescribed heat times

The [collision and known-degree comparison](appendix-m-heat-pick-collisions.md) leads to a distinct acquisition question: what can prescribed heat times reveal at one fixed height? The universal finite-reading threshold is four; a designed pair works conditionally on finite readings; with poles recorded exactly, three prescribed times are necessary and sufficient for whole normalized quartic reconstruction. Among initially real-rooted quartics, identifying the known zero's multiplicity needs only two suitably prescribed times, characterized exactly below. If the height can be chosen from a known isolation gap, one positive-time reading already distinguishes a simple zero from a multiple zero; this changes the measurement conditions and error calibration. All arguments below are manual derivations, without Lean verification.

## Finite readings: universal and designed banks

**One fixed height, varying times: the quartic threshold remains four, a manual derivation.** Can samples be saved by fixing the probe at $iy$, with $y>0$, and reading at different negative times? Keep an initial real polynomial $f$ of exact degree four with $f(0)=0$, but now write $P_f(\tau,z)=F_f(-\tau,z)=\exp(\tau D_z^2)f(z)$. When $P_f(\tau,iy)\ne0$, read $h_f(\tau,iy)=-\partial_zP_f(\tau,iy)/P_f(\tau,iy)$. For each fixed $y>0$ and integer $n\ge0$, require that, for every pair of such initially real-rooted polynomials and every bank of $n$ distinct positive times $\tau_j$ valid for both, equal full complex readings imply equal initial multiplicities. This guarantee again holds if and only if $n\ge4$.

First normalize to monic polynomials, retaining $f=z^4+bz^3+cz^2+dz$ and $g=f+uz^3+vz^2+wz$, and put $s=y^2$. The observed values expand directly as

$$
\begin{aligned}
P_f(\tau,iy)&=A+iyB,&\quad \partial_zP_f(\tau,iy)&=C+iyD,\\
A&=s^2-(c+12\tau)s+2\tau c+12\tau^2,& B&=d+(6\tau-s)b,\\
C&=d+(6\tau-3s)b,&D&=2c+24\tau-4s.
\end{aligned}
$$

Set $W=(\partial_zP_f)P_g-P_f\partial_zP_g$. With both denominators nonzero, matching readings are equivalent to $W(\tau,iy)=0$. Writing $W(\tau,iy)=R(\tau)+iyI(\tau)$, real-coefficient expansion gives

$$
I(\tau)=2\{s(du-bw)+(12\tau^2-4s\tau+s^2)v\}.
$$

Three distinct times force this polynomial of degree at most two to vanish identically, so $v=0$ and $du=bw$. With $v=0$, the real part is $R=\alpha u+\beta w$, where

$$
\begin{aligned}
\alpha&=-72\tau^3-12(3s+c)\tau^2+6s^2\tau-s^2(s+c),\\
\beta&=-12\tau^2-2(6s+c)\tau+s(3s-c).
\end{aligned}
$$

Four distinct times also make this polynomial of degree at most three identically zero. Its cubic coefficient $-72u$ gives $u=0$, then its quadratic coefficient $-12w$ gives $w=0$. Thus four readings recover the whole normalized initial quartic; sufficiency does not require initial real-rootedness. For explicit reconstruction, split each equation $\partial_zP_f(\tau_j,iy)+h_jP_f(\tau_j,iy)=0$ into real affine equations in $b,c,d$. The true polynomial is a solution. Any candidate solution, even before its denominator is known to be nonzero, gives the same zeros of $W$ by cross multiplication with the true solution; the degree argument still forces equality. Hence the system has exactly one solution, whose validity follows as well.

For the failure with three readings, first take $y=1$:

$$
\begin{aligned}
f&=z^4-100z^2=z^2(z-10)(z+10),\\
g&=z^4+z^3-100z^2-(19/20)z=zq(z),\\
q(z)&=z^3+z^2-100z-19/20,\\
F_f(t,z)&=z^4-(100+12t)z^2+200t+12t^2,\\
F_g(t,z)&=F_f(t,z)+z^3+(-19/20-6t)z.
\end{aligned}
$$

Both heat families satisfy $F_t=-F_{zz}$, and their initial zero orders are two and one. The roots of $f$ are real; for $q$ the endpoint values are

$$
\begin{aligned}
(q(-11),q(-10))&=(-2219/20,1981/20),\\
(q(-1),q(0))&=(1981/20,-19/20),\\
(q(9),q(10))&=(-1819/20,1981/20).
\end{aligned}
$$

The intermediate value theorem gives a root in each of the disjoint intervals $(-11,-10)$, $(-1,0)$ and $(9,10)$, exhausting the cubic degree. Thus $g$ too is real-rooted, with four distinct roots. At $z=i$,

$$
\begin{aligned}
P_f(\tau,i)&=A_0(\tau)=12\tau^2-212\tau+101,\\
P_g(\tau,i)&=A_0(\tau)+i(6\tau-39/20),\\
20W(\tau,i)&=K(\tau)=-1440\tau^3+23508\tau^2-3452\tau+23.
\end{aligned}
$$

$K$ has a distinct positive root in each of $(0,1/100)$, $(1/10,1/5)$ and $(16,17)$: the respective endpoint pairs are $(23,-114633/12500)$, $(-2214/25,1307/5)$ and $(64599,-339569)$. All three readings must also be valid. In the first two intervals, $A_0(\tau)>101-212/5=293/5>0$; in the third,

$$
A_0(17)-A_0(\tau)=(17-\tau)\{12(17+\tau)-212\}>0,
\qquad A_0(17)=-35.
$$

Hence all three $P_f$ values are nonzero; all three $P_g$ values have the same nonzero real parts. At the three positive roots of $K$, the full complex readings therefore agree exactly despite different initial multiplicities. The third time's large separation is a genuine feature of this permitted bank; no claim is made for a prescribed bounded time window or evenly spaced times.

Finally, for any $a>0$ put $f_a(z)=a^4f(z/a)$ and $g_a(z)=a^4g(z/a)$, with heat families $a^4F_f(t/a^2,z/a)$ and its counterpart for $g$. At the same fixed height $y=a$ and the three times $a^2\tau_j$,

$$
P_{f_a}(a^2\tau_j,ia)=a^4P_f(\tau_j,i),\qquad
h_{f_a}(a^2\tau_j,ia)=\frac{h_f(\tau_j,i)}a,
$$

and likewise for $g$. Scaling preserves the heat equation, initial real-rootedness, exact degree, multiplicity and nonzero denominators. Thus every positive height has one failing three-time bank; subsets exclude $n=0,1,2$, completing the exact threshold together with four-time sufficiency. This remains a guarantee over every valid bank: it neither says that every three-time bank fails nor provides a lower bound for designed, adaptive or noisy sampling.

**Two designed times and their exact resonance: a manual derivation.** The universal threshold quantifies over every valid bank. A fixed two-time bank can nevertheless recover many quartics. Fix $y=1$ and $\tau_1=1,\tau_2=2$, and compare arbitrary monic real quartics

$$
f=z^4+bz^3+cz^2+dz,\qquad g=f+uz^3+vz^2+wz,
$$

with valid full complex readings at both probes. Use the same $P_f$, $W$, $R$ and $I$ as above. Equality of the readings gives $I(1)=I(2)=0$, while

$$
I(2)-I(1)=64v.
$$

Thus $v=0$ and $du=bw$. The remaining real equations are

$$
\begin{pmatrix}-103-13c&-21-3c\\-709-49c&-69-5c\end{pmatrix}
\begin{pmatrix}u\\w\end{pmatrix}=0,\qquad
\Delta(c)=-2(41c^2+872c+3891).
$$

If $\Delta(c)\ne0$, both $u$ and $w$ vanish, so this two-time bank recovers the entire normalized quartic, without requiring initial real-rootedness. For example, the previously used real-rooted baseline $f=z^4-7z^2$ has $\Delta(-7)=408\ne0$ and

$$
P_f(1,i)=-6,\quad P_f(2,i)=4,\qquad
h_f(1,i)=i,\quad h_f(2,i)=-15i/2.
$$

Both denominators are nonzero. Any valid monic quartic with a zero at the origin and these two full readings must equal $f$, including its double initial zero.

The exceptional coefficients are real and negative:

$$
c_\pm=\frac{-436\pm\sqrt{30565}}{41},\qquad
r(c)=-\frac{103+13c}{21+3c}.
$$

For either $c=c_\pm$, the matrix has rank one, with kernel $w=r(c)u$. Its denominator is nonzero because $41(-7)^2+872(-7)+3891=-204\ne0$. The additional equation $du=bw$ therefore gives an exact alternative: if $d\ne b r(c)$, the same two readings still force $g=f$; if $d=b r(c)$, their complete monic-quartic fiber is

$$
g_u=z^4+(b+u)z^3+cz^2+r(c)(b+u)z,\qquad u\in\mathbb R.
$$

All members of this fiber have valid readings: their observed real parts at $\tau=1,2$ are respectively $1+c$ and $25+3c$, both nonzero. Indeed, the quadratic $Q(c)=41c^2+872c+3891$ satisfies $Q(-1)=3060$ and $Q(-25/3)=-4756/9$. The kernel equations make both $W$ values zero, proving that all these valid full readings agree. Conversely, the equations just derived exclude every other candidate.

The resonance can hide initial multiplicity even within the real-rooted class. Set $b=d=0$ and choose either exceptional $c$. Then $f=z^2(z^2+c)$ is real-rooted with initial order two, while for sufficiently small nonzero $u$,

$$
g_u=z\{z^3+uz^2+cz+r(c)u\}
$$

has initial order one and is also real-rooted. To check the latter claim, the cubic factor has discriminant

$$
-4c^3+\{c^2+18c r(c)-27r(c)^2\}u^2-4r(c)u^4>0
$$

for all sufficiently small $|u|$, since $c<0$. Thus it has three distinct real roots. Also $r(c)\ne0$, since $Q(-103/13)=-75060/169\ne0$, so zero is not one of these cubic roots. This supplies valid simple/double counterexamples at the very same two designed times. The nonresonance criterion and exact exceptional fibers complement the universal four-probe theorem; they provide neither a uniform two-probe guarantee nor a positive noise margin, actual $\Xi$ multiplicity result, or independent arithmetic RH proof.

**Two prescribed times are already optimal: a manual derivation.** The resonance at times one and two is not an obstruction for every two-time bank. Fix any $y>0$ and, before the polynomial is known, prescribe

$$
s=y^2,\qquad r=\sqrt{19},\qquad
a=\frac{s(r-2)}6,\qquad b=\frac{s(r+2)}6.
$$

Both times are positive and distinct. For real polynomials of exact degree four with a known initial zero at the origin, these two valid full complex readings recover the entire normalized polynomial, without requiring initial real-rootedness. Conversely, at every positive height and every single prescribed positive time, there exist initially real-rooted quartics with valid matching readings but initial zero orders two and one. Thus two is the minimum number of prescribed temporal readings for multiplicity identification, conditional on reading validity.

For reconstruction, normalize to monic polynomials and retain $f,g,P_f,W,R,I,\alpha,\beta$, temporarily denoting the cubic coefficient of $f$ by $B$ to distinguish it from time $b$. Matching full readings give $W(a)=W(b)=0$, while

$$
I(b)-I(a)=\frac{16}3(r-1)s^2v,
$$

so $v=0$. Put

$$
\begin{aligned}
A(\tau)&=s^2-(c+12\tau)s+2\tau c+12\tau^2,&D(\tau)&=2c+24\tau-4s,\\
E(\tau)&=(6\tau-s)u+w,&J(\tau)&=E(\tau)-2su.
\end{aligned}
$$

Now $P_g-P_f=iyE$, $\partial_zP_g-\partial_zP_f=J$ and $\operatorname{Im}\partial_zP_f=yD$, giving

$$
\begin{aligned}
R(\tau)&=-sD(\tau)E(\tau)-A(\tau)J(\tau)=\alpha(\tau)u+\beta(\tau)w,\\
\alpha(a)\beta(b)-\alpha(b)\beta(a)&=4(9+2r)sA(a)A(b),\\
A(a)&=\frac{s(r-5)}3(c+2rs),\\
A(b)&=\frac{s(r-1)}3\left(c+\frac23(r-2)s\right).
\end{aligned}
$$

These identities follow by expansion using $r^2=19$. If $A(a)A(b)\ne0$, the two real equations $R(a)=R(b)=0$ have nonzero determinant, giving $u=w=0$. A zero determinant does not itself imply ambiguity. Choose a sampled time with $A(\tau_0)=0$; the identities

$$
\begin{aligned}
A(\tau)-(\tau-s/2)D(\tau)&=-(12\tau^2-4s\tau+s^2),\\
12\tau^2-4s\tau+s^2&=12(\tau-s/6)^2+\frac23s^2>0
\end{aligned}
$$

give $D(\tau_0)\ne0$. Since $R(\tau_0)=-sD(\tau_0)E(\tau_0)=0$, we obtain $E(\tau_0)=0$. The candidate value difference is therefore zero there, and the derivative difference is $-2su$. The full complex equation becomes $0=W(\tau_0)=2suP_f(\tau_0,iy)$. True denominator validity forces $u=0$, then $E=0$ gives $w=0$. Together with $v=0$, this proves equality of the monic polynomials. Here $A=0$ means only that the real part vanishes; odd coefficients may still give a nonzero true denominator, so the full complex equation is essential.

Given true valid readings, split $\partial_zP_g(\tau,iy)+h_\tau P_g(\tau,iy)=0$ for $\tau=a,b$ into four real affine equations in the three monic coefficients. The true polynomial supplies a solution. Cross multiplication of any candidate solution with the true denominator gives the two Wronskian zeros above, without dividing by a candidate denominator. Thus the system has exactly one solution and also excludes candidate poles. This is exact algebraic reconstruction, with no numerical conditioning guarantee.

To show that one reading never suffices, fix arbitrary $y,\tau>0$. The displayed $A,\alpha,\beta$ are nonzero affine polynomials in $c$: the latter two have $c$ coefficients $-(12\tau^2+s^2)$ and $-(2\tau+s)$, respectively. The coefficient in $A$ is $2\tau-s$; if it vanishes, the constant term is $-2s^2\ne0$. Hence at most three values of $c$ are excluded by $A\alpha\beta=0$, leaving at least one of $-s,-2s,-3s,-4s$ available. Choose such a negative value and put

$$
q=-\frac{\alpha}{\beta}\ne0,\qquad
f=z^2(z^2+c),\qquad g_u=z\{z^3+uz^2+cz+qu\},\qquad u\ne0.
$$

Both denominators have the same nonzero real part $A$, while $I=0$ and $R=u\alpha+qu\beta=0$, so their full readings are valid and equal. The polynomial $f$ is real-rooted with a double zero; $g_u$ has a simple zero at the origin. Its cubic factor has discriminant

$$
\operatorname{Disc}(u)=-4c^3+(c^2+18cq-27q^2)u^2-4qu^4.
$$

This is strictly positive at $u=0$, so continuity gives three distinct real roots for all sufficiently small nonzero $u$. The constant term $qu\ne0$ excludes a zero cubic root. Thus $g_u$ has four distinct real roots. The same counterexample also excludes zero readings, completing optimality.

The two-reading validity condition cannot be dropped: the initially real-rooted $f=z^4-2rsz^2$ has a zero denominator at $\tau=a$. At $y=1$, the perturbation $f_0,f_\epsilon$ below also applies to this optimal bank: its common observed real parts $A(a),A(b)$ are nonzero because $c=-7$ equals neither $-2\sqrt{19}$ nor $-\frac23(\sqrt{19}-2)$; the imaginary difference is $\epsilon(6\tau-8)$. As $\epsilon\to0$, both reading differences tend to zero while the initial zero orders remain two and one. For any positive noise radius, sufficiently small $\epsilon$ places each pair's midpoint inside both error disks, so exact reconstruction still gives no uniform positive noise tolerance. This optimal count makes no claim about adaptive sampling or probes whose heights change with time.

## Projective reconstruction with exact poles

**Three prescribed equally spaced times eliminate resonance: a pole-inclusive manual derivation.** Recording poles as exact readings gives a three-time scheme without excluding sample zeros. Fix arbitrary $y>0$ and $\delta>0$, and use the same probe at $\tau=\delta,2\delta,3\delta$. For real polynomials of exact degree four with a known initial zero at the origin, define the homogeneous reading $Q_f(\tau)=[-\partial_zP_f(\tau,iy):P_f(\tau,iy)]$: nonzero complex pairs are identified up to a common nonzero factor; a nonzero denominator gives $h=-P'_f/P_f$, while a zero denominator is recorded as $\infty=[1:0]$.

This reading is defined at every real time. After normalization, retain the preceding $A,D,s$. If $P_f=P'_f=0$, then $A=D=0$, contradicting the proved identity $A-(\tau-s/2)D=-\{12(\tau-s/6)^2+2s^2/3\}<0$. Thus equality of two homogeneous readings is exactly $W=0$, including at poles. The elimination below then proves that the three prescribed readings uniquely recover the monic polynomial, without initial real-rootedness.

The known-zero condition cannot simply be dropped: $f=(z^2-s)(z^2-9s)$ initially has four distinct real roots, but $P_f(s,z)=(z^2+s)^2$ has both value and derivative zero at $iy$. Here $f(0)=9s^2\ne0$, outside the stated class.

Divide by their nonzero leading coefficients, retain the preceding $f,g,P_f,W,R,I$, and put $s=y^2>0$. The three imaginary parts vanish, while

$$
I(3\delta)-2I(2\delta)+I(\delta)=48\delta^2v,
$$

so $v=0$. Thus $R=\alpha u+\beta w$, with the coefficient polynomials expanded above. Set

$$
\begin{aligned}
E_2&=w+(c+3s+36\delta)u,\\
E_1&=(c+6s)w-(3s^2+396\delta^2)u.
\end{aligned}
$$

Direct subtraction gives

$$
\begin{aligned}
R(3\delta)-2R(2\delta)+R(\delta)&=-24\delta^2E_2,\\
R(2\delta)-R(\delta)&=-36\delta^2E_2-2\delta E_1.
\end{aligned}
$$

Both left sides vanish, giving $E_2=E_1=0$ successively. The decisive elimination identity is

$$
\begin{aligned}
(c+6s)E_2-E_1&=M(c,s,\delta)u,\\
M(c,s,\delta)&=c^2+(9s+36\delta)c+21s^2+216s\delta+396\delta^2\\
&=\left(c+\frac{9s+36\delta}{2}\right)^2
+\frac{3s^2+216s\delta+288\delta^2}{4}>0.
\end{aligned}
$$

Strict positivity uses $s,\delta>0$, so $u=0$, and then $E_2=0$ gives $w=0$. Together with $v=0$, this proves equality of the monic polynomials; no unknown coefficient was divided out. At $y=\delta=1$, the positive multiplier is $(c+45/2)^2+507/4$, so time three excludes both resonance fibers of times one and two.

This also gives exact reconstruction including poles. Given true records $[N_j:D_j]$, put $N_g=-\partial_zP_g$ and $D_g=P_g$, and split

$$
N_g(j\delta,iy)D_j-D_g(j\delta,iy)N_j=0,\qquad j=1,2,3,
$$

into six real affine equations in the three monic coefficients. The true polynomial supplies a solution. Any candidate solution gives the same three Wronskian zeros, so the same elimination forces equality with the true solution, even when some $D_j=0$. Finite readings use $[N_j:D_j]=[h_j:1]$, recovering the original affine system. The lower bound below makes this projective count sharp for whole-polynomial reconstruction; no numerical conditioning guarantee follows.

**The complete pole fiber of the optimal finite-reading pair: a manual derivation.** The conditionally optimal $a,b$ above do not remain injective after adding poles. Retain $r=\sqrt{19}$ and $s=y^2$. The complete monic fiber of the records $(\infty,i/(2y))$ is

$$
g_u(z)=z^4+uz^3-2rsz^2+(3-r)suz,\qquad u\in\mathbb R.
$$

Indeed, $A(a)=s(r-5)(c+2rs)/3$ and $\operatorname{Im}P_f(a,iy)/y=d+(r-3)sB$. Since $4<r<5$, the first record being a pole forces $c=-2rs$ and $d=(3-r)sB$. Putting $u=B$, direct expansion gives

$$
\begin{aligned}
P_{g_u}(a,iy)&=0,&P'_{g_u}(a,iy)&=-2su-12iys,\\
P_{g_u}(b,iy)&=-8s^2+4iysu,&P'_{g_u}(b,iy)&=2su+4iys.
\end{aligned}
$$

The first derivative is nonzero, the second value has nonzero real part, and $P'_{g_u}(b,iy)+(i/(2y))P_{g_u}(b,iy)=0$. Thus every $u$ gives the stated record pair; conversely, the pole equations have already excluded every other candidate.

The whole fiber is initially real-rooted. Write $q=(3-r)s<0$, $c=-2rs$ and $L=\sqrt{-q}>0$. Then $g_u=zC_u$, $C_u=z^3+uz^2+cz+qu$, and

$$
C_u(-L)=-L(c-q)>0,\qquad C_u(L)=L(c-q)<0,\qquad c-q=-(r+3)s<0.
$$

Together with the cubic's signs at the two infinities, the intermediate value theorem gives one root in each of $(-\infty,-L)$, $(-L,L)$ and $(L,\infty)$, all distinct. For $u\ne0$, $C_u(0)=qu\ne0$, yielding four distinct real roots; at $u=0$, the polynomial is $z^2(z^2-2rs)$, with a double zero at the origin. This ambiguity refutes projective recovery only for this particular two-time bank and lies wholly outside its finite-reading theorem's domain. An exact pole label also carries more information than an unclassified acquisition failure; it supplies neither a pole-identifying instrument nor guaranteed finite readings.

## Why every two-time projective bank fails to reconstruct the quartic {#sec-appm-projective-quartic-minimum}

The three-time upper bound is sharp, even for initially real-rooted quartics. We give a complete manual lower-bound proof. Normalize first to $y=1$ and prescribe arbitrary $0<a<b$. Take $f=z^4+cz^2$ and $g_u=z^4+uz^3+cz^2+\kappa uz$. The earlier Wronskian formulas give $I=0$ and $R=u(\alpha+\kappa\beta)$. Put $p=a+b$ and $q=ab$. Direct expansion gives

$$
\begin{aligned}
\alpha(a)\beta(b)-\alpha(b)\beta(a)&=2(a-b)F(c),\\
F(c)&=Cc^2+Lc+V,\\
C&=12q+6p-1,\\
L&=36p^2+72pq-6p+72q-10,\\
V&=432q^2+432pq+360q-108p^2-60p+3.
\end{aligned}
$$

A negative root of $F$ always exists, including when $C=0$. Set $c_*=-6p-3<0$ and $K(t)=12t^2-4t+1>0$. The identities needed for the sign argument are

$$
\begin{aligned}
F(c_*)&=12(18pq+3p+36q^2+21q+2)>0,\\
c_t&=\frac{-12t^2-12t+3}{2t+1},\\
\beta(t;c_t)&=0,&\alpha(t;c_t)&=-\frac{4K(t)}{2t+1},\\
F(c_t)&=-\frac{12K(t)(4q+2p+3)}{(2t+1)^2}<0,\qquad t=a,b,\\
c_b-c_*&=6a+\frac6{2b+1}>0.
\end{aligned}
$$

If $C<0$, then $F(c)\to-\infty$ as $c\to-\infty$, so the intermediate value theorem gives a root below $c_*$. If $C\ge0$ and $b\ge1/4$, then $c_b<0$: its numerator is negative at $1/4$ and strictly decreases for positive $t$. The opposite signs at $c_*,c_b$ give a root between these negative points.

In the remaining case $C\ge0$ and $b<1/4$, we have $0<p<1/2$ and $q\le p^2/4$. Also $p>1/7$, since otherwise $C\le3p^2+6p-1\le-4/49<0$. Consequently

$$
\begin{aligned}
F(0)&\le27p^4+108p^3-18p^2-60p+3\\
&\le3-\frac{237}{8}p<0.
\end{aligned}
$$

The second bound uses $p^4\le p/8$, $p^3\le p/4$ and $-18p^2\le0$. The intermediate value theorem again gives a root in $(c_*,0)$. This covers every prescribed pair without assuming a nonzero quadratic coefficient.

Choose such a root $c<0$. Neither $\beta(a)$ nor $\beta(b)$ vanishes: their unique zeros as affine functions of $c$ are $c_a,c_b$, where $F$ is strictly negative. Thus $\kappa=-\alpha(a)/\beta(a)$ is defined, and $F(c)=0$ implies both $\alpha(a)+\kappa\beta(a)=0$ and $\alpha(b)+\kappa\beta(b)=0$. Every $g_u$ therefore has the same two projective readings as $f$. No observed denominator was divided out; the preceding no-common-zero identity validates both records, including poles.

These ambiguities can retain initial real-rootedness. Put $L_0=\sqrt{-c}>0$. The cubic $z^3+cz$ has values $-6L_0^3,3L_0^3/8,-3L_0^3/8,6L_0^3$ at $-2L_0,-L_0/2,L_0/2,2L_0$, respectively. Choose

$$
0<|u|<\frac{3L_0^3}{8(4L_0^2+|\kappa|)}.
$$

The perturbation $u(z^2+\kappa)$ is smaller than $3L_0^3/8$ at all four endpoints. Their alternating signs persist, giving three distinct real cubic roots in the intervening disjoint intervals. Hence $g_u=z(z^3+uz^2+cz+\kappa u)$ is an initially real-rooted monic quartic, different from the also real-rooted $f=z^2(z^2+c)$.

For arbitrary height $y>0$ and prescribed times $t_1<t_2$, apply this construction at $a=t_1/y^2$, $b=t_2/y^2$, and set $f_y(z)=y^4f(z/y)$, $g_y(z)=y^4g_u(z/y)$. At scaled times, the values and derivatives acquire factors $y^4$ and $y^3$, respectively. The same invertible diagonal transformation of both homogeneous pairs preserves equality. Monicity, the known zero and real-rootedness are preserved. Repeating a time provides no additional information, so no bank of at most two prescribed positive times is injective. Together with the equally spaced upper bound, this proves that three is the minimum for whole-polynomial projective reconstruction.

This lower bound must be distinguished from multiplicity identification. If $\kappa\ne0$, the perturbed known zero is simple while the seed's is double. But $\kappa=0$ is not excluded: then $g_u=z^2(z^2+uz+c)$ and both have a double known zero. We next classify exactly which two-time banks leave only multiplicity-preserving real-rooted ambiguities. The conditional finite-reading minimum two, the particular simple/double pole fiber above and the universal-bank threshold four retain their respective quantifiers.

## When two projective heat times determine multiplicity {#sec-appm-projective-multiplicity-criterion}

**The exact boundary between coefficient ambiguity and multiplicity identification: a manual derivation.** Fix $y>0$ and two prescribed positive times $t_1<t_2$. Retain real-coefficient polynomials of exact degree four with a known zero at the origin, acquiring complete projective records, including exact poles. Put

$$
a=t_1/y^2,\qquad b=t_2/y^2,\qquad p=a+b,\qquad q=ab,\qquad
H(p,q)=144q^2+12p^2+4p-1.
$$

On the initially real-rooted class, this bank determines the multiplicity at the origin if and only if $H(p,q)=0$. Here determination means that any two class members with the same record pair have the same initial zero order; recovering all coefficients is not required. Such times exist: take

$$
a=\frac{\sqrt{597}-18}{78},\qquad b=\frac1{12},\qquad
t_1=y^2a,\qquad t_2=y^2b.
$$

The bounds $18<\sqrt{597}<49/2$ give $0<a<b$, and substitution yields $H(a+b,ab)=13a^2+6a-7/12=0$. Thus the minimum number of prescribed projective readings for multiplicity identification on this real-rooted class is two, while whole-quartic reconstruction still requires three. Without initial real-rootedness, multiplicity identification also requires exactly three.

For the proof, first take $y=1$. Retain the preceding $F,C,L,V,\alpha,\beta$, write the cubic coefficient of $f$ as $B$, and set $f=z^4+Bz^3+cz^2+dz$, $g-f=uz^3+vz^2+wz$. If $p\ne1/3$, two matching records give

$$
I(b)-I(a)=8(b-a)(3p-1)v=0,
$$

so $v=0$ and $du=Bw$. If $g\ne f$, the two real equations force $F(c)=0$. The previously proved strict negativity of $F(c_a),F(c_b)$ excludes $\beta(a)=0$ and $\beta(b)=0$, giving $u\ne0$, $w=\kappa u$ and $d=\kappa B$, with $\kappa=-\alpha(a;c)/\beta(a;c)$. Conversely, these conditions make both Wronskians zero. Thus all nonsingleton fibers are exactly

$$
f_B=z^4+Bz^3+cz^2+\kappa Bz,\qquad B\in\mathbb R,\qquad F(c)=0.
$$

The no-common-zero identity validates every projective record without dividing by an observed denominator. To decide when $\kappa=0$, put

$$
c_0=-6p-3+\frac{6q+1/2}{p}.
$$

Divide $\alpha(t;c)$ by $t^2-pt+q$. The remainder's linear coefficient is $-12p(c-c_0)$; at $c=c_0$, its constant coefficient is $H/(2p)$. Since $a,b$ are distinct and $p>0$, this proves

$$
\alpha(a;c)=\alpha(b;c)=0
\quad\Longleftrightarrow\quad H=0\ \text{ and }\ c=c_0.
$$

When this holds, $c_0<0$, because

$$
c_0=-\frac{72a^3+36a^2-6a+1}{12a^2+1},\qquad
36a^2-6a+1=(6a-1/2)^2+3/4>0.
$$

Now suppose $H=0$. Then $144q^2=(1-6p)(1+2p)>0$, so $0<p<1/6$ and in particular $p\ne1/3$. Also

$$
(12q)^2-(1-6p)^2=8p(1-6p)>0,
$$

giving $C=12q-(1-6p)>0$. Since $q\le p^2/4$, a value $p\le1/7$ would imply $C\le-4/49<0$, a contradiction. Hence $p>1/7$, and the preceding estimate for $V=F(0)$ applies, yielding $V\le3-(237/8)p<0$. Therefore $F$ has exactly one negative and one positive root. The negative root is $c_0$: both $\alpha$ values vanish there, so the determinant is zero. Denote the positive root by $c_1$. Every nonsingleton fiber consequently belongs to one of two classes:

- At $c=c_0<0$, we have $\kappa=0$, and every member is $z^2(z^2+Bz+c_0)$. Since $B^2-4c_0>0$ and $c_0\ne0$, every member is initially real-rooted with zero order exactly two. Coefficients remain ambiguous.
- At $c=c_1>0$, the common-$\alpha$ criterion gives $\kappa\ne0$. Only $B=0$ produces a nonsimple zero at the origin, but that member, $z^2(z^2+c_1)$, is not real-rooted. Every initially real-rooted member of this fiber therefore has a simple known zero.

All other fibers are singletons; since $F(0)=V<0$, triple and quadruple zeros at the origin are recovered individually too. This proves sufficiency of $H=0$ on the initially real-rooted class. It also shows why that class restriction matters: in the positive-root fiber, take $B=0$ and any $B\ne0$. Their records agree, but their zero orders are two and one.

If $H\ne0$, the preceding construction still supplies a negative root $c<0$ for every bank, and the common-$\alpha$ criterion forces $\kappa\ne0$. Its $f=z^2(z^2+c)$ and $g_u=z(z^3+uz^2+cz+\kappa u)$ for sufficiently small nonzero $u$ are therefore real-rooted double/simple counterexamples. The explicit perturbation bound retains three distinct real cubic roots, and the nonzero constant $\kappa u$ excludes zero among them. Here the seed has $B=d=0$, and $v=0$, so $I$ vanishes at every time; this also covers $p=1/3$, without dividing by $3p-1$. Necessity follows.

No single prescribed time suffices: append a different positive time making the normalized sum $p>1/6$. Then $H>0$, and restricting the resulting two-time counterexample to the original record gives a one-time counterexample. The explicit bank with $H=0$ proves that two suffice. On all real-coefficient quartics, the negative-root counterexample when $H\ne0$ and the positive-root counterexample when $H=0$ exclude every two-time bank; the earlier equally spaced three-time reconstruction supplies the upper bound.

Finally, at arbitrary height use $f_y(z)=y^4f(z/y)$. Values and derivatives acquire factors $y^4$ and $y^3$; the same invertible transformation of both homogeneous pairs preserves matching records, initial real-rootedness and multiplicity. The criterion concerns exact noiseless records throughout. It supplies no pole-identifying instrument, uniform positive noise margin or simplicity conclusion for the actual $\Xi$ function.

**Rational clocks and the limits of exact timing: a manual derivation.** Two positive rational normalized times also attain the minimum count two. Take

$$
a_0=\frac{353937161}{4417725878},\qquad
b_0=\frac{784824775}{9157866738}.
$$

Exact rational comparison gives $80/1000<a_0<81/1000<85/1000<b_0<86/1000$. The following rational certificate verifies the criterion directly, without numerical approximation. Put

$$
\begin{aligned}
r&=-\frac{468203808}{860717377},\\
S&=-\frac{6r+1}{3(12r^2+1)},&
T&=\frac{12r^2+4r-1}{12(12r^2+1)}.
\end{aligned}
$$

Cross multiplication gives $a_0+b_0=S$ and $a_0b_0=T$; substituting the expressions for $S,T$ and expanding gives the identity $144T^2+12S^2+4S-1=0$. All denominators are positive, in particular $12r^2+1>0$. Thus $H(a_0+b_0,a_0b_0)=0$, and the complete classification above proves that this rational bank determines the known zero's multiplicity throughout the initially real-rooted class. The single-time counterexample still applies, so the minimum remains exactly two when normalized times are restricted to rationals. Only the clocks are restricted; polynomial coefficients remain arbitrary real numbers. Whole-polynomial projective reconstruction still needs exactly three records, attained by normalized times $1,2,3$.

The actual times are $t_1=y^2a_0$ and $t_2=y^2b_0$. If $y^2>0$ is rational, both are positive rationals; at an arbitrary real height, only the normalized times and their ratio are guaranteed rational. Conversely, if both actual times are rational and satisfy the exact criterion, put $Y=y^2$ and clear positive denominators to obtain

$$
Y^4-4(t_1+t_2)Y^3-12(t_1+t_2)^2Y^2-144t_1^2t_2^2=0.
$$

Transcendental squared height therefore excludes an identifying bank of rational actual times in this two-record model. No classification of the remaining algebraic heights is given here.

Rationality supplies no timing tolerance either. Put $G(a,b)=H(a+b,ab)$. For $a,b>0$,

$$
\partial_bG(a,b)=288a^2b+24(a+b)+4>0.
$$

Hence every $\epsilon>0$ gives $G(a_0,b_0+\epsilon)>0$. Arbitrarily small positive rational timing perturbations keep the clocks rational but destroy the exact multiplicity guarantee over the whole quartic class, by the necessity direction of the criterion. This does not say that every particular input becomes ambiguous and supplies no measurement-noise margin.

## Acquisition and noise

Valid readings still have to be acquired. For example, at $y=\delta=1$, the initially real-rooted $f=z^4-z^2$ has $P_f(1,i)=0$, so the prescribed bank is not free of poles throughout the class. Exact reconstruction also supplies no uniform positive noise margin. At the same bank, put

$$
f_0=z^2(z^2-7),\qquad f_\epsilon=z(z+\epsilon)(z^2-7),\qquad 0<\epsilon<1.
$$

Both are initially real-rooted, with zero orders two and one at the origin. At the three times, the former has observed values $A_j=(-6,4,38)_j$; the latter has the same nonzero real parts and imaginary parts $\epsilon(6j-8)$. Their Wronskian values are respectively $(-12,-128,-844)\epsilon$, so

$$
|h_\epsilon(j,i)-h_0(j,i)|
=\frac{|W(j,i)|}{|P_{f_\epsilon}(j,i)P_{f_0}(j,i)|}
\le\frac{|W(j,i)|}{A_j^2}\le8\epsilon,\qquad j=1,2,3.
$$

For any noise radius $\eta>0$, choose $0<\epsilon<\min(1,\eta/4)$. The midpoint of each pair of readings lies inside both error disks of radius $\eta$. Thus three exact readings reconstruct the coefficients but cannot distinguish simple from double zeros under uniform positive noise. This successful equally spaced three-time bank and the optimal two-time bank above are both consistent with the four-time threshold quantified over every valid bank; they neither prove success for all shorter banks nor determine the minimum for adaptive sampling.

**Noise along the whole positive-time trajectory: a manual derivation.** More times cannot supply a uniform positive noise margin over the whole class, even when the entire trajectory, including poles, is read. Here error is measured by projective chordal distance. This differs from the affine error above: near a pole, small chordal error need not imply small affine error. At height one, put

$$
\begin{aligned}
Q_f(t)&=[-\partial_zP_f(t,i):P_f(t,i)],\\
d([u:v],[u':v'])&=\frac{|uv'-vu'|}{\sqrt{|u|^2+|v|^2}\sqrt{|u'|^2+|v'|^2}},\\
\Delta(f,g)&=\sup_{t>0}d(Q_f(t),Q_g(t)).
\end{aligned}
$$

Here $t$ is the positive heat parameter, with $P_f(t,z)=\exp(tD_z^2)f(z)$; it corresponds to the negative observation time used earlier. Take

$$
\begin{aligned}
f_0(z)&=z^4,\\
f_\epsilon(z)&=z(z-\epsilon)(z-2\epsilon)(z+3\epsilon)
=z^4-7\epsilon^2z^2+6\epsilon^3z,\qquad 0<\epsilon\le1.
\end{aligned}
$$

The latter has four distinct real roots, minimum root gap $\epsilon$ and maximum root radius $3\epsilon$; the known zero orders are four and one. Rational $\epsilon$ gives rational roots and coefficients. We prove

$$
\Delta(f_0,f_\epsilon)
\le L\epsilon^2\sqrt{196+324\epsilon^2}<39\epsilon^2,
\qquad L=\frac{7+\sqrt{41}}8.
$$

First verify that every homogeneous record is defined. For any real monic quartic $f=z^4+Bz^3+cz^2+dz$, put $A=\operatorname{Re}P_f(t,i)$ and $D=\operatorname{Im}\partial_zP_f(t,i)$. Direct expansion gives

$$
\begin{aligned}
A&=1-c-12t+2tc+12t^2,&D&=2c+24t-4,\\
A-(t-1/2)D&=-K,&K&=12(t-1/6)^2+2/3>0.
\end{aligned}
$$

Thus the value and derivative cannot both vanish. Put $S=1+(t-1/2)^2$ and $N_f(t)^2=|P_f(t,i)|^2+|\partial_zP_f(t,i)|^2$. Cauchy--Schwarz gives $N_f(t)^2\ge A^2+D^2\ge K^2/S$. This bounds the homogeneous norm, not an individual observed denominator, and assumes no preservation of real-rootedness under heat evolution.

Put $\beta=-12t^2-12t+3$. For the displayed pair, expansion gives

$$
\begin{aligned}
W&=(\partial_zP_{f_0})P_{f_\epsilon}-P_{f_0}\partial_zP_{f_\epsilon}
=6\beta\epsilon^3-14iK\epsilon^2,\\
3K-\beta&=48t^2,&\beta+3K&=6(2t-1)^2.
\end{aligned}
$$

Hence $|\beta|\le3K$, and $W\ne0$ at every real time. Applying the norm bound to both inputs yields

$$
d(Q_{f_0}(t),Q_{f_\epsilon}(t))
\le\frac{S}{K}\epsilon^2\sqrt{196+324\epsilon^2}.
$$

Set $t_*=(7-\sqrt{41})/4>0$. Since $8L^2-14L+1=0$, completing the square gives $LK-S=(12L-1)(t-t_*)^2\ge0$. Thus $S/K\le L$ for all real times, covering the unbounded positive-time axis and poles and proving the claimed upper bound. Also $L<27/16$ and $\sqrt{520}<23$, so $L\sqrt{196+324\epsilon^2}<621/16<39$.

Now fix any $\eta>0$ and choose a positive rational $0<\epsilon<\min(1,\sqrt{\eta/39})$. The same observed path $R(t)=Q_{f_0}(t)$ has zero error for $f_0$ and chordal error less than $\eta$ for $f_\epsilon$ at every $t>0$. A decision rule receiving only this path cannot always distinguish the two multiplicities correctly; restricting it to any finite, countable or adaptively chosen set of exact times cannot improve this worst case. The inputs may depend on $\eta$; no fixed input pair is claimed to defeat arbitrarily small noise, and no stochastic noise model is assumed. The two noiseless records actually differ at every time, since $W\ne0$.

The quadratic root-radius order is optimal too. For any initially real-rooted monic quartic $f(z)=\prod_{j=1}^4(z-r_j)$ with at least one root zero, put $r=\max_j|r_j|$. At time zero,

$$
\begin{aligned}
h_f&=-f'(i)/f(i)=\sum_{j=1}^4\frac{r_j+i}{1+r_j^2},&|h_f|&\le4,\\
4-\operatorname{Im}h_f&=\sum_{j=1}^4\frac{r_j^2}{1+r_j^2}
\ge\frac{r^2}{1+r^2}.
\end{aligned}
$$

Since $h_{f_0}=4i$, the chordal formula gives $d(Q_f(0),Q_{f_0}(0))\ge r^2/[17(1+r^2)]$. The homogeneous pairs do not vanish together at time zero either, so the distance is continuous. The supremum over strictly positive times is at least this zero-time limit. Consequently,

$$
\Delta(f,f_0)\ge\frac{r^2}{17(1+r^2)}.
$$

For $r\le1$, the lower bound is at least $r^2/34$; the displayed simple-root family, with $r=3\epsilon$, gives $\Delta<39r^2/9$. This establishes quadratic order near $z^4$, without claiming optimal constants. Real-rootedness cannot be dropped: $g_\epsilon=z^4+\epsilon^3z$ has maximum root radius $\epsilon$ but two nonreal roots. Its determinant is $\beta\epsilon^3$, and the same norm estimate gives $\Delta(f_0,g_\epsilon)\le3L\epsilon^3$, violating the proposed quadratic lower bound for sufficiently small $\epsilon$.

At any fixed height $y>0$, take $f_{\epsilon,y}(z)=y^4f_\epsilon(z/y)$ and $\tau=t/y^2$. The dimensionless record $[-y\partial_zP_{f_{\epsilon,y}}(t,iy):P_{f_{\epsilon,y}}(t,iy)]$ is exactly $Q_{f_\epsilon}(\tau)$, so the normalized chordal bounds remain unchanged. The unscaled record applies the common diagonal transformation $\operatorname{diag}(1/y,1)$. Its determinant scales by $1/y$, while each norm retains at least a factor $\min(1,1/y)$, so chordal distance increases by at most $\max(y,1/y)$. Each fixed height still has no uniform positive noise margin, without a raw-metric bound uniform in height. Exact equality is invariant under this transformation; chordal distance need not be.

**The cubic noise scale under an isolation-gap prior: a manual derivation.** The quadratic comparison above fixes the reference polynomial $z^4$. Allowing the nonsimple reference to vary can cancel the quadratic coefficient signal and change the optimal order. Fix $R>0$. Let $\mathcal N_R$ consist of real monic quartics with all roots in $[-R,R]$ and a zero of order at least two at the origin. Let $\mathcal S_{R,\epsilon}$ have the same radius bound, a simple zero at the origin, and three other roots of absolute value at least $\epsilon>0$. Those three roots may repeat; only isolation of the known zero is required. Using the projective records and chordal distance above, define

$$
\begin{aligned}
d_3(f,g)&=\max_{j=1,2,3}d(Q_f(j/6),Q_g(j/6)),\\
M_R&=26+30R+12R^2+2R^3,\\
C_R&=12(1+6R)M_R^2.
\end{aligned}
$$

We will prove that every $f\in\mathcal S_{R,\epsilon}$ and every $g\in\mathcal N_R$ satisfy

$$
d_3(f,g)\ge\frac{\epsilon^3}{C_R}.
$$

First prove a coefficient estimate that needs no real-root assumption. Write $g=z^4+Bz^3+cz^2$, $f-g=uz^3+vz^2+wz$, and $W=(\partial_zP_g)P_f-P_g\partial_zP_f=R_0+iI_0$. Direct expansion of the finite heat evolution gives

$$
\begin{aligned}
I_0(t)&=2K(t)v-2Bw,\\
R_0(t)&=\alpha_c(t)u+\beta_c(t)w+B(12t^2+1)v,\\
\alpha_c(t)&=-72t^3-12(3+c)t^2+6t-1-c,\\
\beta_c(t)&=-12t^2-2(6+c)t+3-c.
\end{aligned}
$$

Put $t_j=j/6$ and $T=\max_j|W(t_j)|$. The identity $I_0(t_3)-I_0(t_1)=8v/3$ gives $|v|\le3T/4$. Set $r_j=R_0(t_j)-B(12t_j^2+1)v$ and $A_0=1+3|B|$; since $12t_j^2+1\le4$, we have $|r_j|\le A_0T$. To eliminate the remaining two coefficients, use

$$
\begin{aligned}
E_2&=w+(c+9)u,&E_1&=(c+6)w-14u,\\
H&=c^2+15c+68=(c+15/2)^2+47/4>0,\\
r_3-2r_2+r_1&=-2E_2/3,\\
r_2-r_1&=-E_2-E_1/3,\\
Hw&=14E_2+(c+9)E_1.
\end{aligned}
$$

Thus $|E_2|\le6A_0T$ and $|E_1|\le24A_0T$. With $x=c+15/2$,

$$
\begin{aligned}
84+24|c+9|&\le120+24|x|,\\
12H-(120+24|x|)&=12(|x|-1)^2+9>0.
\end{aligned}
$$

Dividing by the strictly positive $H$ gives $|w|\le12(1+3|B|)T$. No observed denominator is divided out, and no restriction on $c$ is used.

Now impose the root-radius conditions. For any real monic quartic $h=z^4+B_hz^3+c_hz^2+d_hz$ with a root at the origin and all roots in $[-R,R]$, Vieta gives $|B_h|\le3R$, $|c_h|\le3R^2$ and $|d_h|\le R^3$. For $0<t\le1/2$, the finite heat formula and triangle inequality give

$$
\begin{aligned}
|P_h(t,i)|&\le10+12R+6R^2+R^3,\\
|\partial_zP_h(t,i)|&\le16+18R+6R^2+R^3,\\
N_h(t)&\le|P_h(t,i)|+|\partial_zP_h(t,i)|\le M_R.
\end{aligned}
$$

Since $g$ has at least two zero roots, $|B|\le2R$. At the three times, $|W|=d(Q_f,Q_g)N_fN_g$, so $T\le M_R^2d_3(f,g)$ and $|f'(0)|=|w|\le C_Rd_3(f,g)$. The three nonzero roots $r_1,r_2,r_3$ of $f$ satisfy $|f'(0)|=|r_1r_2r_3|\ge\epsilon^3$. This proves the lower bound against the entire nonsimple class.

**Two fixed times suffice.** The same cubic order holds for the earlier two-time multiplicity banks, including the displayed rational bank. Fix $0<a<b$, put $p=a+b$ and $q=ab$, and require $H_{a,b}=144q^2+12p^2+4p-1=0$. Define

$$
\begin{aligned}
d_2(f,g)&=\max\{d(Q_f(a),Q_g(a)),d(Q_f(b),Q_g(b))\},\\
\delta&=b-a,&A(t)&=12t^2+1,\\
C&=12q+6p-1,&\gamma&=\frac{6(1+4p-12q)}C,\\
D&=4\delta(1-3p),&J&=\frac{K(a)}D+\frac12,\\
U&=\frac{A(a)+A(b)}{2\delta C},&
L_{a,b,R}&=\frac{U+RJ/2}{\gamma},\\
C_{a,b,R}&=L_{a,b,R}M_R^2.
\end{aligned}
$$

All these constants are strictly positive. Indeed, $H_{a,b}=0$ gives $144q^2=(1-6p)(1+2p)>0$, hence $0<p<1/6$. Also $(12q)^2-(1-6p)^2=8p(1-6p)>0$, so $C>0$. From $q\le p^2/4$ we obtain $1+4p-12q\ge1+4p-3p^2>0$, giving $\gamma,D,J,U,L_{a,b,R}>0$.

Retain $g,f-g,W,R_0,I_0,\alpha_c,\beta_c$ above. For arbitrary $a,b,c$, direct expansion gives

$$
\begin{aligned}
A(b)\alpha_c(a)-A(a)\alpha_c(b)&=6\delta H_{a,b},\\
A(b)\beta_c(a)-A(a)\beta_c(b)
&=2\delta[6(1+4p-12q)-Cc].
\end{aligned}
$$

Thus at $H_{a,b}=0$, both the $u$ and $Bv$ terms cancel, leaving

$$
A(b)R_0(a)-A(a)R_0(b)=-2\delta C(c-\gamma)w.
$$

Put $T_2=\max\{|W(a)|,|W(b)|\}$. Since $K(a)-K(b)=D$, the imaginary-part equations give

$$
\begin{aligned}
|v|&\le T_2/D,\\
|Bw|&\le K(a)|v|+|I_0(a)|/2\le JT_2,\\
|c-\gamma|\,|w|&\le UT_2.
\end{aligned}
$$

Now use initial real-rootedness of the nonsimple reference. Its remaining roots $r,s\in[-R,R]$ give $B=-(r+s)$, $c=rs\le B^2/4$ and $|B|\le2R$. Therefore

$$
\begin{aligned}
\gamma|w|&\le |c-\gamma|\,|w|+(B^2/4)|w|\\
&\le UT_2+(|B|/4)|Bw|\le(U+RJ/2)T_2,\\
|w|&\le L_{a,b,R}T_2.
\end{aligned}
$$

No division by $B$ or $c-\gamma$ is used. Even where real elimination degenerates at $c=\gamma$, the real-root constraint lets the imaginary equation control $Bw$; the invisible cubic coefficient in the negative resonance does not prevent control of $w$. Since $a,b<1/6$, the earlier norm bound applies, giving $T_2\le M_R^2d_2(f,g)$. Combining this with $|w|=|f'(0)|\ge\epsilon^3$ yields

$$
d_2(f,g)\ge\frac{\epsilon^3}{C_{a,b,R}}
\qquad(f\in\mathcal S_{R,\epsilon},\ g\in\mathcal N_R).
$$

This two-time estimate requires no reconstruction of all coefficients and retains projective poles. Real-rootedness does substantive work here; one cannot simply remove a sample from the three-time coefficient estimate without real-root assumptions.

The cubic order cannot be improved. Take $0<\epsilon\le\min(1,R/3)$, retain the simple input above, and match its quadratic coefficient in the reference:

$$
\begin{aligned}
f_\epsilon(z)&=z(z-\epsilon)(z-2\epsilon)(z+3\epsilon)
=z^4-7\epsilon^2z^2+6\epsilon^3z,\\
g_\epsilon(z)&=z^2(z^2-7\epsilon^2).
\end{aligned}
$$

The former has four distinct real roots with minimum pairwise gap $\epsilon$; the latter has a double zero at the origin and other roots $\pm\sqrt7\epsilon$. They belong to the two stated classes, and the example also applies if all roots of the simple input must be pairwise separated by at least $\epsilon$. Their determinant is $W=6\epsilon^3\beta_{-7\epsilon^2}$. With the earlier $\beta=\beta_0$ and $K,S,L$,

$$
\begin{aligned}
\beta_{-7\epsilon^2}&=\beta+7\epsilon^2(2t+1),\\
3K-(2t+1)&=36(t-7/36)^2+23/36>0.
\end{aligned}
$$

For $t>0$, the bound $|\beta|\le3K$ gives $|\beta_{-7\epsilon^2}|\le3(1+7\epsilon^2)K$. The common homogeneous norm bound and $S/K\le L$ therefore yield

$$
\Delta(f_\epsilon,g_\epsilon)
\le18L(1+7\epsilon^2)\epsilon^3<243\epsilon^3.
$$

This covers all positive times, poles and arbitrarily large times. These inputs do not differ at every time: $\beta_{-7\epsilon^2}$ has positive constant term, negative leading coefficient and negative root product, so their records agree at exactly one positive time. This affects neither the whole-path upper bound nor the sampling lower bounds. Together with $d_2,d_3\le\Delta$, the estimates show that, for each fixed $R$ and the fixed two-time bank above, the infima of the two-sample, three-sample and whole-path distances between the classes have sharp cubic gap order. No optimal constants are claimed.

Specifically, suppose the input is promised to belong to $\mathcal S_{R,\epsilon}$ or $\mathcal N_R$, and each of the three observed samples has chordal error at most $\eta<\epsilon^3/(2C_R)$. No observations can fit both labels: the triangle inequality would give $d_3\le2\eta$, contradicting the lower bound. This is an identifiability guarantee, not an implemented classification algorithm. Conversely, when $\eta\ge243\epsilon^3$, the entire observed path $Q_{g_\epsilon}(t)$ has zero error for the latter input and error less than $\eta$ everywhere for the former. No decision rule using only these records can always classify both correctly; finite, countable or adaptive sampling inherits the obstruction. Errors are uniform adversarial bounds, and the witnesses depend on $\epsilon$. Without a positive isolation-gap promise, letting $\epsilon$ tend to zero still excludes any uniform positive noise margin; a root-radius bound alone is insufficient.

The two-time scheme likewise excludes compatibility with both labels whenever $\eta<\epsilon^3/(2C_{a,b,R})$. The minimum sample count two even allows the competing one-time design to choose its time anew from the known gap: for each $R>0$, an explicit time-independent gap range admits exact ambiguities at every gap in that range and every nonnegative time. Here is a complete manual construction. Put

$$
\begin{aligned}
r&=R/4,&\epsilon_0(R)&=\frac{r}{256(1+r^2)}=\frac{R}{64(R^2+16)},\\
0<\epsilon&\le\epsilon_0(R),&t&\ge0.
\end{aligned}
$$

Choose $\ell\in\{r,2r\}$ to maximize $|\alpha_{-\ell^2}(t)|$, breaking ties in favor of $r$. Retaining $A(t)=12t^2+1$, we have

$$
\begin{aligned}
\alpha_{-4r^2}(t)-\alpha_{-r^2}(t)&=3r^2A(t),\\
|\alpha_{-\ell^2}(t)|&\ge(3r^2/2)A(t)>0,\\
\sigma&=\frac{\beta_{-\ell^2}(t)}{\alpha_{-\ell^2}(t)},&C_*&=\frac2{r^2}+\frac{16}3.
\end{aligned}
$$

The second line follows from the triangle inequality. This two-reference choice bounds $|\sigma|$ uniformly over time. Indeed, put $\beta_0=-12t^2-12t+3$. Then

$$
\begin{aligned}
3A-\beta_0&=48t^2+12t\ge0,\\
3A+\beta_0&=6(4t^2-2t+1)>0,\\
2A-(2t+1)&=24(t-1/24)^2+23/24>0,\\
\beta_{-\ell^2}&=\beta_0+\ell^2(2t+1),\\
|\sigma|&\le\frac{3+8r^2}{3r^2/2}=C_*.
\end{aligned}
$$

Here $4t^2-2t+1=4(t-1/4)^2+3/4>0$. Only $\alpha$ is divided out; $\beta$ may vanish. Define

$$
\begin{aligned}
w_\epsilon&=\frac{\epsilon(\ell^2-\epsilon^2)}{1-\sigma\epsilon^2},&u_\epsilon&=-\sigma w_\epsilon,\\
g(z)&=z^2(z^2-\ell^2),\\
f_\epsilon(z)&=zq_\epsilon(z),&q_\epsilon(z)&=z^3+u_\epsilon z^2-\ell^2z+w_\epsilon.
\end{aligned}
$$

All these quantities are defined. The bound $\epsilon\le\epsilon_0(R)$ gives $\epsilon<r/4\le\ell/4$ and

$$
C_*\epsilon^2\le\frac{2+(16/3)r^2}{256^2(1+r^2)^2}\le\frac6{256^2}<\frac12.
$$

Hence $1-\sigma\epsilon^2>1/2$, $w_\epsilon>0$, $|w_\epsilon|\le2\epsilon\ell^2$ and $|u_\epsilon|\le2C_*\epsilon\ell^2$. Also $q_\epsilon(\epsilon)=\epsilon^3-\ell^2\epsilon+(1-\sigma\epsilon^2)w_\epsilon=0$. At $-3\ell/2,-\ell/2,\ell/2,3\ell/2$, the unperturbed $z^3-\ell^2z$ has values $-15\ell^3/8,3\ell^3/8,-3\ell^3/8,15\ell^3/8$, respectively. The perturbation at these endpoints satisfies

$$
\begin{aligned}
|u_\epsilon z^2+w_\epsilon|
&\le2\epsilon\ell^2[(9/4)C_*\ell^2+1]\\
&\le2\epsilon\ell^2(19+48r^2)\\
&\le\frac{r\ell^2(19+48r^2)}{128(1+r^2)}
<\frac{3r\ell^2}8\le\frac{3\ell^3}8.
\end{aligned}
$$

The strict inequality follows from $19+48r^2<48(1+r^2)$, even at the gap endpoint. All four signs are unchanged, so IVT supplies one root in each intervening interval, exhausting the degree. The middle root is $\epsilon$; the other two have absolute values strictly between $\ell/2$ and $3\ell/2\le3R/4<R$. Thus $f_\epsilon$ has four distinct real roots, its nearest nonzero root is exactly $\epsilon$, and it belongs to $\mathcal S_{R,\epsilon}$. Meanwhile $g\in\mathcal N_R$ has exactly a double zero at the origin.

With $c=-\ell^2$ and $B=v=0$, we have $I_0(t)=0$ and $R_0(t)=\alpha_c(t)u_\epsilon+\beta_c(t)w_\epsilon=0$. The earlier no-common-zero identity holds at $t=0$ too, so both projective records are valid, and $W(t)=0$ gives $Q_{f_\epsilon}(t)=Q_g(t)$, including exact poles where the denominator vanishes. The two possible references $g$ depend only on $R$; their selection may depend on $t$, and the simple input may depend on $t,\epsilon$. This does not assert that one pair has equal records at all times.

For any deterministic timing rule $T(R,\epsilon)\ge0$ using only the known priors, substitute $t=T(R,\epsilon)$ to obtain two inputs with the same time and record but opposite labels. Thus one exact sample cannot guarantee identification even when its time tends to zero or infinity with the gap; exact ambiguity also excludes an adversarial-noise guarantee. Combined with the two-time lower bound, the exact minimum is two samples at fixed height throughout the stated small-gap range. The variable-height design below changes these measurement conditions. Randomized statistical guarantees and side measurements remain outside this fixed-height conclusion; it introduces no clock-error tolerance or physical instrument able to identify poles.

At fixed height $y>0$, use the earlier normalization $h_y(z)=y^4h(z/y)$ and $\tau=t/y^2$. The three times become $y^2/6,y^2/3,y^2/2$, and both root radius and isolation gap are multiplied by $y$. For physical priors, apply the estimates with $R=R_{\rm phys}/y$ and $\epsilon=\epsilon_{\rm phys}/y$. The diagonal transformation between raw and normalized projective records, and its inverse, both have chordal Lipschitz constant at most $\max(y,1/y)$, preserving cubic order at each fixed height. This supplies neither a raw-metric constant uniform in height nor an affine error estimate near poles. The quadratic root-radius comparison with the fixed reference $z^4$ retains its original scope.

The same normalization changes the two-time bank to $\{y^2a,y^2b\}$ and uses the same physical-prior substitutions, so its cubic order also persists at fixed height. Rational normalized times still require a separate check of rationality of $y^2$ to yield rational actual times.

Exact one-sample ambiguity also survives the same invertible diagonal transformation, with physical gap range

$$
0<\epsilon_{\rm phys}\le\frac{R_{\rm phys}y^2}{64(R_{\rm phys}^2+16y^2)}.
$$

At each fixed height this range is uniform over all selected times; it does not establish the same conclusion when the height itself may vary with the gap.

## Choosing height from the isolation gap: one positive-time reading {#sec-appm-gap-calibrated-height}

**Simple versus multiple zeros and normalized noise margins: a complete manual derivation.** The one-sample obstruction above fixes the height. Now let the probe approach the origin with the known isolation gap; the imaginary part of the logarithmic derivative can then emphasize the zero roots. Given $\epsilon>0$, consider initially real-rooted real monic quartics vanishing at the origin. Let $\mathcal S_\epsilon$ consist of those with a simple zero there and three other roots of absolute value at least $\epsilon$; those three roots may repeat. Let $\mathcal N$ consist of those with zero order at least two, without gap or radius restrictions on the remaining roots. Choose

$$
\begin{aligned}
y&=\epsilon/4,&0<t&\le y^2/1024=\epsilon^2/16384,\\
P_h(t,z)&=h(z)+t h''(z)+(t^2/2)h''''(z),\\
\widetilde Q_h(t,y)&=[-y\partial_zP_h(t,iy):P_h(t,iy)],&
q_h(t,y)&=-y\partial_zP_h(t,iy)/P_h(t,iy).
\end{aligned}
$$

We prove that every denominator in this window is nonzero and that

$$
\begin{aligned}
h\in\mathcal S_\epsilon&\Longrightarrow\operatorname{Im}q_h(t,y)<177/136,\\
h\in\mathcal N&\Longrightarrow\operatorname{Im}q_h(t,y)>15/8=255/136.
\end{aligned}
$$

Thus use threshold $27/17$: declare a simple zero below it and a multiple zero above it. Each class lies more than $39/136$ from the threshold. Any complex additive error of modulus less than $39/136$ in this **normalized affine coordinate** preserves the label. The rule only requires the actual time to lie in the displayed window, without exact knowledge of it. All constants are sufficient bounds, without an optimality claim.

List the initial real roots as $r_1,\ldots,r_4$, retaining multiplicities. Since $y>0$, $h(iy)\ne0$. Differentiating the four-factor product gives

$$
\begin{aligned}
q_h(0,y)&=\sum_{j=1}^4\frac{-y}{iy-r_j},&|q_h(0,y)|&\le4,\\
\operatorname{Im}q_h(0,y)&=\sum_{j=1}^4\frac{y^2}{r_j^2+y^2},\\
h\in\mathcal S_\epsilon&\Longrightarrow1\le\operatorname{Im}q_h(0,y)\le1+\frac{3y^2}{\epsilon^2+y^2}=20/17,\\
h\in\mathcal N&\Longrightarrow\operatorname{Im}q_h(0,y)\ge2.
\end{aligned}
$$

Every zero root contributes exactly one, and the other contributions are nonnegative. This is a finite Poisson-kernel residue reading of the initial roots, without an assumption on root locations after heat evolution.

We must also control the positive-time perturbation uniformly, without bounding distant roots. For $1\le k\le4$, each term of the product's $k$th derivative differentiates exactly $k$ distinct linear factors, and each subset occurs in $k!$ orders. Hence

$$
\begin{aligned}
\frac{h^{(k)}(iy)}{h(iy)}
&=k!\sum_{\substack{I\subset\{1,2,3,4\}\\|I|=k}}
\prod_{j\in I}(iy-r_j)^{-1},\\
\left|\frac{h^{(k)}(iy)}{h(iy)}\right|
&\le\frac{k!\binom{4}{k}}{y^k}.
\end{aligned}
$$

Here $|iy-r_j|\ge y$; the four numerator constants are $4,12,24,24$. Put $u=t/y^2$, $E=(P_h(t,iy)-h(iy))/h(iy)$ and $q_0=q_h(0,y)$. The finite heat formula gives

$$
\begin{aligned}
|E|&\le12u+12u^2=:\eta(u)<1,\\
y\frac{|\partial_zP_h(t,iy)-h'(iy)|}{|h(iy)|}&\le24u,\\
q_h(t,y)-q_0&=\frac{-yt h'''(iy)/h(iy)-q_0E}{1+E},\\
|q_h(t,y)-q_0|&\le\frac{24u+4\eta(u)}{1-\eta(u)}
=\frac{72u+48u^2}{1-12u-12u^2}<\frac18.
\end{aligned}
$$

Since $0<u\le1/1024$, we have $\eta(u)<1$, so $P_h(t,iy)=h(iy)(1+E)\ne0$. The final strict bound is equivalent to $588u+396u^2<1$, which follows from the endpoint inequality $588/1024+396/1024^2<1$. Combining with the initial imaginary-part bounds gives $20/17+1/8=177/136$ and $2-1/8=15/8$, as claimed, and $|q_h(t,y)|<33/8$. The threshold and error margin are the midpoint and half-difference of the two endpoints. This completes the one-sample positive-time classification proof, without using preservation of real-rootedness by the heat flow.

The same estimates separate the classes in **normalized projective chordal distance**. Use the distance $d$ defined earlier and take any $f\in\mathcal S_\epsilon$, $g\in\mathcal N$; their actual times may even differ within the same allowed window. The imaginary-part gap exceeds $39/68$, and both norms are less than $33/8$. Therefore

$$
d(\widetilde Q_f,\widetilde Q_g)
\ge\frac{39/68}{1+(33/8)^2}=\frac{624}{19601}.
$$

By the triangle inequality, one normalized projective observation with chordal error less than $312/19601$ cannot fit both labels, even if the observation is infinity. This is a set-identifiability guarantee; the explicit imaginary-part threshold above applies to its own additive-error model.

**The raw metric does not inherit the uniform constant.** The raw record is $[-\partial_zP_h:P_h]=[q_h/y:1]$. The diagonal transformation is invertible at every $y>0$, but its condition number has no uniform bound as $y\to0$. Take

$$
\begin{aligned}
f_\epsilon(z)&=z(z-\epsilon)(z-2\epsilon)(z-3\epsilon),\\
g_\epsilon(z)&=z^2(z-\epsilon)(z-2\epsilon),\\
y&=\epsilon/4,&t&=\epsilon^2/16384.
\end{aligned}
$$

They belong to $\mathcal S_\epsilon$ and $\mathcal N$, respectively. Their root radii are at most $3\epsilon$, so they also meet any given positive radius bound $R$ whenever $\epsilon\le R/3$. For $h_\epsilon(z)=\epsilon^4h(z/\epsilon)$, heat scaling gives

$$
\begin{aligned}
P_{h_\epsilon}(\epsilon^2s,\epsilon z)&=\epsilon^4P_h(s,z),\\
q_{h_\epsilon}(\epsilon^2s,\epsilon v)&=q_h(s,v).
\end{aligned}
$$

Thus this pair's normalized coordinates $a,b$ are independent of $\epsilon$. The initial lower bounds and perturbation estimate give $|a|\ge7/8$, $|b|\ge15/8$, and $|a-b|\le33/4$. Consequently the distance between raw records satisfies

$$
\begin{aligned}
d([a/y:1],[b/y:1])
&=\frac{y|a-b|}{\sqrt{(y^2+|a|^2)(y^2+|b|^2)}}\\
&\le\frac{y(33/4)}{(7/8)(15/8)}=\frac{44}{35}\epsilon\longrightarrow0.
\end{aligned}
$$

For any positive raw chordal error budget, sufficiently small gaps make the exact record of $g_\epsilon$ a permitted noisy record of $f_\epsilon$ too. This excludes a positive raw chordal margin uniform over gaps for this design. It excludes neither exact identification at each known gap nor all other variable-height designs. Normalization changes error calibration; raw errors must be propagated through the transformation.

The fixed-height minimum two and cubic noise order retain their original hypotheses. Choosing height from the gap changes the available measurements, and one positive-time reading already has a sufficient design. The known zero location, degree four, initial real-rootedness and positive isolation gap are genuine inputs. The [canonical-product mass-budget proof](appendix-m-heat-pick-collisions.md#sec-appm-canonical-heat-simplicity) separately controls summable zero tails and logarithmic-derivative drift to give one positive-time classification without a degree cap; it does not transfer the four-term residue bound directly. The sharper quartic constants here retain their original hypotheses.

These finite polynomial inverse results do not acquire or exclude actual multiple $\Xi$ zeros, supply an independent arithmetic RH proof, or resolve general Hecke, Dedekind or Artin GRH.
