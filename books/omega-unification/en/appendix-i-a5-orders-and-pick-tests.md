# I.2.5 A5 Artin Orders and Exact Pick and Schur Tests {#sec-ou-appi-a5-orders-and-pick}

The [cyclic cutouts](appendix-i-cyclic-hecke-cutouts.md) and [positive Hecke factors](appendix-i-a5-positive-factors.md) reduce zero location in an $A_5$ extension to selected Hecke inputs. Here we keep the orders of the individual factors and examine which exact or noisy observations determine the divisors. These are written derivations and finite models.

## Orders from the quadratic Hecke input {#sec-ou-appb-a5-quadratic-detector}

Use the same $A_5$ extension $M/k$ and open strip $S$. Let $H$ be the quadratic Hecke input from I.2.3 and $R=\zeta_M/\zeta_k$ the continued meromorphic quotient. At a strip point $\rho$, set $a=\operatorname{ord}_\rho\zeta_k$, $h=\operatorname{ord}_\rho H$, and $r=\operatorname{ord}_\rho R$. The earlier positive factorizations give $\max(2h,3h-a)\le r\le5h$. We use $H_D$ for the dihedral sign function called $D$ in I.2.3, and $U,V$ for its two quintic inputs. The positive factors $P,Q,T$ are the ones in I.2.3 and I.2.4.

More strongly, $H(\rho)\ne0$ if and only if every **nontrivial** irreducible Artin factor has neither a zero nor a pole at $\rho$. To prove this, write the signed Artin orders as $(a,b,c,d,e)$ and set $s=b+c$. Nonnegativity of all subgroup linear-character order reports reduces to

$$
a,\ e,\ a+d,\ s,\ s+d,\ b+d+e,\ c+d+e\ge0.
$$

These seven entries come from the trivial character and the listed induction rows; the remaining reports are nonnegative integer sums of them. In detail, the trivial rows for $W,C_3,C_2$ give $p+2e,p+q+e,p+q+3e$, their nontrivial rows give $q+e,q+2e,2(q+e)$, and the regular row gives $p+3q+5e$, where $p=a+d,q=s+d$. If $h=s+d+e=0$, then $s+d\ge0$ and $e\ge0$ force $e=0,d=-s$. The last two entries become $-c,-b\ge0$; together with $s\ge0$, this gives $b=c=d=e=0$. The converse is immediate. Hence $\operatorname{ZL}(H)$ is equivalent to confining all nontrivial Artin divisors in the open strip to the critical line; the base factor remains separate.

The complete integer projection of this model is exactly $a,h\ge0$ and the displayed interval for $r$, without a parity restriction. Necessity was proved above. Conversely, for any such integer triple, take

$$
e=\max(0,r-4h),\quad s=4h+e-r,\quad
d=h-e-s,\quad b=\min(h,s),\quad c=s-b.
$$

If $r\le4h$, then $e=0$, $0\le s\le2h$, and $s\le h+a$; if $r\ge4h$, then $s=0$, $0\le e\le h$, and $e\le h+a$. In both cases $s+e\le h+a$ and $0\le b,c\le h$, so all seven reports are nonnegative and $r=3s+4d+5e$. The vectors $(1,1,1,-1,0)$, $(0,1,0,0,0)$, and $(0,0,0,0,1)$ have $h=1$ and respectively $r=2,3,5$, proving sharpness of the general lower bound, the $a=0$ lower bound, and the upper bound, without asserting arithmetic realization. The vector $(0,-1,1,1,0)$ also satisfies all seven reports, with $a=0,h=1,r=4$, but has a three-dimensional Artin pole. Even a simple zero of this input therefore need not exclude on-line Artin poles.

**Central parity and the minimal double-zero obstruction (manual derivation).** The preceding simple-zero model belongs at a noncentral point on the line. At $s=1/2$, all five Artin orders $a,b,c,d,e$ are in fact even, including negative orders; this also uses the classical orthogonal root-number theorem. First consider the irreducible representations of $A_5$: the classes $1,2A,3A,5A,5B$ have sizes $1,15,20,12,12$. Put $\phi=(1+\sqrt5)/2$, $\phi'=1-\phi$. The four nontrivial character rows are

| Character | $1$ | $2A$ | $3A$ | $5A$ | $5B$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| $\chi_3$ | $3$ | $-1$ | $0$ | $\phi$ | $\phi'$ |
| $\chi_3'$ | $3$ | $-1$ | $0$ | $\phi'$ | $\phi$ |
| $\chi_4$ | $4$ | $0$ | $1$ | $-1$ | $-1$ |
| $\chi_5$ | $5$ | $1$ | $-1$ | $0$ | $0$ |

Squaring sends involutions to the identity, preserves the order-three class and exchanges the order-five classes. Every row therefore satisfies

$$
60\nu_\chi=\sum_{g\in A_5}\chi(g^2)
=16\chi(1)+20\chi(3A)+12\bigl(\chi(5A)+\chi(5B)\bigr)=60.
$$

The trivial character does too. Frobenius-Schur indicator $\nu_\chi=1$ supplies a real model; averaging a positive real inner product makes it orthogonal. The Fröhlich-Queyrut theorem states that an orthogonal Artin representation over a number field has **global** root number $+1$; it assumes no Artin holomorphy and does not assert that every local root number is $+1$. This is a literature result, not formalized in this book (Fröhlich and Queyrut, *Inventiones Mathematicae* 20 (1973), 125-138, [DOI:10.1007/BF01404061](https://doi.org/10.1007/BF01404061); see also the global statement in Rohrlich, [Root numbers](https://math.bu.edu/people/rohrlich/pcmi.pdf), printed p.65, paragraph following Exercise 3.2). Self-duality thus gives completed meromorphic germs $\Lambda_\chi(1/2+t)=\Lambda_\chi(1/2-t)$.

With the [completion convention in I.2.4](appendix-i-a5-positive-factors.md#sec-ou-appb-a5-conductor-comparison), the conductor factor and $\Gamma_{\mathbb R}(s)$, $\Gamma_{\mathbb R}(s+1)$, $\Gamma_{\mathbb C}(s)$ are analytic units near $1/2$ and preserve orders. For a nonzero meromorphic germ $f(t)=t^m u(t)$ with $u(0)\ne0$ and $f(-t)=f(t)$, comparing the leading Laurent terms gives $(-1)^m=1$, including for negative integers $m$. All five orders are therefore even. The intermediate Dedekind equations control permutation-character order sums; the orthogonal theorem here supplies the individual Artin parities directly. Together with the established strip holomorphy, central $a,h,r$ are nonnegative even integers, with order zero allowed. The **exact projection** of the seven nonnegative reports with all Artin coordinates even is

$$
a,h,r\in 2\mathbb Z_{\ge0},\qquad
\max(2h,3h-a)\le r\le5h.
$$

Necessity follows from the existing order bounds and the parity just proved. For sufficiency, halve any admissible triple, apply the preceding integer construction, and double all five coordinates; the intermediate-field zeta parity conditions hold automatically. It classifies germs under these constraints, not actual arithmetic central zeros.

The pole obstruction survives even at the smallest positive central detector order $h=2$. Take

$$
(a,b,c,d,e)=(0,-2,2,2,0),\qquad h=2,\qquad r=8.
$$

The seven reports are exactly $(0,0,2,0,2,0,4)$. With $t=s-1/2$, the completed local germs $(1,t^{-2},t^2,t^2,1)$ are reflection-even and satisfy every induced product identity and nonnegative subgroup report, yet the $\chi_3$ factor has a pole of order two. Dividing by the completion units preserves the orders. At $a=0,h=2$, the projected possibilities are exactly $r=6,8,10$; this model attains the middle value. It respects the global root-number parity above but supplies no arithmetic Euler-product realization; central parity still does not eliminate on-line poles.

Minimality of fifteen is restricted to the universal observation model of a **single Hecke function induced from a subgroup linear character**. By Lagrange, proper subgroup orders above four can only be $5,6,10,12,15,20,30$; the last three would embed the simple group $A_5$ into a symmetric group of order below sixty through the coset action, so are impossible. An order-twelve subgroup must fix a point in the natural five-point action and is therefore $A_4$; order-ten and order-six subgroups normalize their unique Sylow five- and three-subgroups, giving $D_5,S_3$. Thus the complete induced rows at field indices below fifteen are as follows, listing repeated conjugate-character rows once.

| Field index | Subgroup | Induced rows |
| ---: | --- | --- |
| 1 | $A_5$ | $(1,0,0,0,0)$ |
| 5 | $A_4$ | $(1,0,0,1,0)$; $(0,0,0,0,1)$ |
| 6 | $D_5$ | $(1,0,0,0,1)$; $(0,1,1,0,0)$ |
| 10 | $S_3$ | $(1,0,0,1,1)$; $(0,1,1,1,0)$ |
| 12 | $C_5$ | $(1,1,1,0,1)$; $(0,1,0,1,1)$; $(0,0,1,1,1)$ |

Every row misses a nontrivial irreducible coordinate. Taking that genuine irreducible as the order vector gives $a=0$, all reports nonnegative, the selected input order zero, and the relative regular order positive. Thus even with the base known nonzero, no smaller-index single row universally detects all nontrivial factors. This leaves the degree-twenty minimum for a single **subfield zeta** unchanged and gives neither an arithmetic counterexample nor a conductor or runtime lower bound.

## Orders from the two quintic Hecke inputs

Use the [base-separated quintic reduction](appendix-i-cyclic-hecke-cutouts.md#sec-ou-appb-a5-quintic-cutout) and write $u=\operatorname{ord}_\rho U$, $v=\operatorname{ord}_\rho V$, $w=u+v$.

Neither the base condition nor either selected input can simply be omitted. The vector $(a,b,c,d,e)=(1,1,1,-1,0)$ makes all seven subgroup reports nonnegative and has $u=v=0$, but $\operatorname{ord}_\rho\zeta_M=3$, displaying the obstruction at a base zero. The pure character $\chi_3$ gives $a=0,u=1,v=0,r=3$, while $\chi_3'$ exchanges $u,v$. These are local order models, not actual number-field zeros or lower bounds on other detection methods.

**The exact integer interval when the base is nonzero.** Fix any nonnegative integers $u,v$ and put $w=u+v$. In the universal model with all seven subgroup reports nonnegative and $a=0$, the exact projection onto $r$ is

$$
2w+(w\bmod2)\le r\le3w,\qquad r\in\mathbb Z.
$$

For the proof put $\sigma=b+c$. The seven conditions now reduce to $\sigma,d,e,u,v\ge0$, with $w=\sigma+2d+2e$ and $r=3\sigma+4d+5e=2w+\sigma+e$. Thus $j=r-2w=\sigma+e$ satisfies $0\le j\le w$; if $j=0$, then $\sigma=e=0$, forcing $w=2d$ even. This proves the integer correction at the lower endpoint.

Conversely, for any integer $r$ in the interval, take

$$
\begin{aligned}
j&=r-2w,& q&=w-j,& \varepsilon&=q\bmod2,\\
\tau&=(q+\varepsilon)/2,& e&=\varepsilon,& d&=\tau-\varepsilon,\\
b&=u-\tau,&c&=v-\tau.&
\end{aligned}
$$

Here $d=(q-\varepsilon)/2\ge0$ and $\sigma=j-\varepsilon\ge0$: this is immediate for $j\ge1$; when $j=0$, the interval forces $w$ even and hence $\varepsilon=0$. Substitution gives all seven nonnegative reports and precisely the prescribed $u,v,r$, proving that every fixed split $w=u+v$ attains the entire integer interval. Attainment still refers only to abstract germs. This is not a congruence restriction on all $r$: for example, $w=2$ allows $r=4,5,6$. The subfield-zeta order is exactly $z=\sigma+e=r-2w$, so $w\bmod2\le z\le w$; the pure $\chi_4$ model with $u=v=1$ already has $z=0,r=4$.

If $w=1$, then $w=\sigma+2d+2e$ forces $d=e=0,\sigma=1$. Thus $b=u,c=v$: exactly one matching three-dimensional Artin factor has a simple zero, and all other nontrivial factors have order zero. At $w=2$ a pole is already possible: $(a,b,c,d,e)=(0,-1,1,1,0)$ gives $(u,v)=(0,2)$, $z=0,r=4$, and seven reports $(0,0,1,0,1,0,2)$. At a noncentral point on the line, ordinary germs $(1,t^{-1},t,t,1)$, $t=s-\rho$, realize all products and nonnegative reports while $\chi_3$ has a pole. Combined order two is therefore the smallest value allowing an on-line pole in this base-nonzero model; it need not be a common zero of $U,V$. The central even lattice is classified below; these germs still assert no arithmetic realization.

**Sharp total pole depth, including base zeros.** The interval for $r$ does not by itself show which Artin factor supplies the order. Now fix nonnegative integers $a,u,v$, allowing the base zeta to vanish at the point. Put $x_+=\max(0,x)$, $m=\min(u,v)$, $\Delta=|u-v|$, and $w=u+v$. Define the total pole depth of the four nontrivial irreducible Artin factors, without dimension weights, by

$$
\mathcal P=(-b)_++(-c)_++(-d)_++(-e)_+.
$$

In the integer model with all seven subgroup reports nonnegative, leaving $r$ free, the exact possible depths are

$$
\mathcal P\in\{0,1,\ldots,F(a,u,v)\},\qquad
F(a,u,v)=\max\left(a,\left\lfloor\frac{a+\Delta}{2}\right\rfloor\right).
$$

This is a manual derivation (`ARGUED`). For the upper bound put $t=d+e$. The reports give $e\ge0$, $d\ge-a$, $b+c\ge0$, and $b+c+d\ge0$, while $b=u-t,c=v-t$. Thus $-a\le t\le\lfloor w/2\rfloor$, and at most one cubic order is negative. If $t\le m$, then $b,c\ge0$, so $\mathcal P=(-d)_+\le a$. If $t>m$, order the inputs as $u=m,v=m+\Delta$ and put $j=t-m>0$, $k=(-d)_+$. Then

$$
\begin{aligned}
b&=-j,&c&=\Delta-j,&2j&\le\Delta,\\
k&\le a,&k&\le\Delta-2j,&\mathcal P&=j+k.
\end{aligned}
$$

Consequently $2\mathcal P=2j+2k\le a+\Delta$, and integrality proves the bound.

Every permitted depth has an explicit witness. For $0\le p\le a$, take

$$
(b,c,d,e)=(u+p,v+p,-p,0).
$$

Here $a+d=a-p\ge0$, $b+c=w+2p$, $b+c+d=w+p$, and the last two reports are exactly $u,v$. All seven are nonnegative, and the depth is $p$. For $a<p\le F$, put $j=p-a$; this range forces $\Delta\ge a+2j$. If $u=m$, take

$$
(b,c,d,e)=(-j,\Delta-j,-a,m+j+a).
$$

Now $a+d=0$, $b+c=\Delta-2j\ge a$, and $b+c+d\ge0$; the remaining reports are nonnegative and realize the prescribed $u,v$. The cubic and quartic pole depths sum to $j+a=p$. When $v$ is smaller, exchange $b,c$. This proves attainment of every depth, including the zero boundaries.

Thus $a,u,v$ alone exclude poles for every admissible vector exactly when $a=0$ and $|u-v|\le1$. A nonzero base recovers $\mathcal P\le\lfloor|u-v|/2\rfloor$, including common zeros of arbitrarily large equal multiplicity, without a simplicity assumption. An imbalance of two, $(u,v)=(0,2)$, first allows depth one. If $a>0$, even when $u=v=0$, the first witness family permits a quartic pole of depth $a$: balancing the quintic multiplicities cannot remove the effect of a base zero.

**Joint quadratic and quintic Hecke vanishing orders.** Knowing the quadratic function $H$'s order $h$ as well distinguishes forced poles from merely possible ones. This remains a manual derivation (`ARGUED`). Let $\mathcal A_3,\mathcal A_3',\mathcal A_4,\mathcal A_5$ denote the ordinary meromorphic Artin functions of the four nontrivial irreducible characters. Subtracting the existing induction rows, with the inertia-invariant argument retaining ramified factors, gives full meromorphic-germ identities

$$
\begin{aligned}
\mathcal A_3&=H/V,&\mathcal A_3'&=H/U,\\
\mathcal A_4&=UV/(HT),&\mathcal A_5&=T.
\end{aligned}
$$

These quotients mean meromorphic germs even at zeros, rather than division of point values. Order additivity and the existing $R=H^2UVT$ give

$$
\begin{aligned}
b&=h-v,&c&=h-u,\\
d&=w-h-e,&r&=2h+w+e.
\end{aligned}
$$

The seven reports become exactly $a,e,a+w-h-e,2h-w,h-e,u,v$. Thus, for prescribed integers $a,h,u,v$, the admissible fibre is nonempty exactly when

$$
a,h,u,v\ge0,\qquad w\le2h,\qquad h\le a+w.
$$

Every vector is then uniquely $(a,h-v,h-u,w-h-e,e)$, with integer $e$ ranging from $0$ to $e_{\max}=\min(h,a+w-h)$. Necessity follows from the seven nonnegative entries; conversely, every $e$ in this interval makes all seven nonnegative, proving sufficiency and every boundary. Local power germs realize these orders without arithmetic realization. At the center, impose also the even Artin orders already proved above, so $h,u,v,r$ and $e$ must be even too.

Put $C=(\max(u,v)-h)_+$. Since $w\le2h$, both cubic orders cannot be negative simultaneously, while $e\ge0$. The joint reports therefore give the exact depth

$$
\mathcal P=C+(e+h-w)_+.
$$

As $e$ increases along its complete integer interval, the right side increases by zero or one at each step. Hence, in the joint fibre without additional central parity conditions, the possible depths are every integer between

$$
\begin{aligned}
\mathcal P_{\min}&=C+(h-w)_+,\\
\mathcal P_{\max}&=C+\min(2h-w,a).
\end{aligned}
$$

The lower endpoint occurs at $e=0$; the upper occurs at $e=e_{\max}$, since $(e_{\max}+h-w)_+=\min(2h-w,a)$ and both arguments of the latter minimum are nonnegative. This also proves that no intermediate depth is missed. The joint reports force a pole exactly when $h<\max(u,v)$ or $h>w$; they exclude poles for every admissible vector exactly when $h\ge\max(u,v)$ and ($a=0$ or $w=2h$). These are respectively the conditions $\mathcal P_{\min}>0$ and $\mathcal P_{\max}=0$.

In particular, if the base is nonzero, so $a=0$, then $h\le w$ and $e\le w-h$, giving $d,e\ge0$. The depth bound becomes the exact identity

$$
\mathcal P=(\max(u,v)-h)_+\qquad(a=0).
$$

The $\chi_3$ factor has a pole exactly when $v>h$, of depth $v-h$; for $\chi_3'$ the condition is $u>h$. For example, the same $a=0,u=0,v=2$ forces depth one at $h=1$ but excludes every pole at $h=2$. Eliminating the unobserved $h$, whose allowed range is $\lceil w/2\rceil\le h\le w$, recovers exactly the preceding depth set $0,\ldots,\lfloor|u-v|/2\rfloor$. No actual Hecke vanishing orders are acquired here; a conditional criterion forcing a pole is not an arithmetic counterexample to Artin's conjecture.

Adding the relative Dedekind order $r$ recovers every nontrivial Artin order:

$$
(b,c,d,e)=(h-v,h-u,2w+h-r,r-2h-w).
$$

Under the displayed feasibility conditions, the allowed $r$ are exactly the integers $2h+w\le r\le2h+w+e_{\max}$; this just rewrites $0\le e\le e_{\max}$, without an extra congruence condition. A base zero can still leave ambiguity before $r$ is observed: $(a,h,u,v)=(1,1,0,1)$ permits $(b,c,d,e)=(0,1,0,0),(0,1,-1,1)$, of depths zero and one, distinguished by $r=3,4$.

**The exact fibre at fixed relative order.** If the quadratic order is unobserved and an integer $r$ is fixed along with $a,u,v$, put $Q=3w-r$. From $r=3b+3c+4d+5e$ and $t=d+e$, every admissible vector has the unique form

$$
(b,c,d,e)=(u-t,v-t,Q-t,2t-Q).
$$

The seven nonnegative reports are equivalent to $Q\le2t$, $t\le Q+a$, $2t\le w$, and $3t\le w+Q$. Hence the exact integer fibre is

$$
\begin{aligned}
t_-&=\left\lceil Q/2\right\rceil\le t\le t_+,\\
t_+&=\min\left(Q+a,\lfloor w/2\rfloor,\lfloor(w+Q)/3\rfloor\right),\\
\mathcal P(t)&=(t-m)_++(t-Q)_+.
\end{aligned}
$$

Floors and ceilings have their mathematical meaning for negative values too; no extra condition $t\ge0$ is allowed. The fibre is nonempty exactly when $t_-\le t_+$. Its minimum and maximum depths are then $\mathcal P(t_-),\mathcal P(t_+)$, since both terms are nondecreasing. Intermediate depths can be missing: beyond both $m,Q$, each unit increase in $t$ increases depth by two. For example, $(a,u,v,r)=(1,0,3,9)$ gives $Q=0$ and only $t=0,1$, with $(b,c,d,e)=(0,3,0,0),(-1,2,-1,2)$. The depth set is exactly $\{0,2\}$, rather than an integer interval; both have total Dedekind order $a+r=10$.

**The exact central even-depth classification.** At $s=1/2$, the five even orders supplied by the orthogonal root-number argument make the entire seven-report model exactly twice the integer model. Fix nonnegative even $a,u,v$, still leaving $r$ free. Scaling both the preceding bound and its witnesses gives

$$
\begin{aligned}
\mathcal P&\in\{0,2,\ldots,F_c(a,u,v)\},\\
F_c(a,u,v)&=2F(a/2,u/2,v/2)
=\max\left(a,2\left\lfloor\frac{a+\Delta}{4}\right\rfloor\right).
\end{aligned}
$$

Indeed, halving any admissible even vector preserves all seven nonnegative reports and halves its pole depth; conversely, doubling each integer-depth witness for the halved inputs attains every listed even depth. This proves the complete classification without a bounded-range assumption. Thus the central $a,u,v$ exclude poles for every admissible vector exactly when $a=0$ and $|u-v|\le2$. With the base nonzero, combined order $u+v=2$ excludes poles, and order four first permits one: the preceding $(0,-2,2,2,0)$ has $(u,v,r)=(0,4,8)$ and depth two.

If $r$ is also fixed, odd $r$ is impossible; even $r$ makes $Q=3w-r$ even, and all four nontrivial coordinates in the unique parameterization are even exactly when $t$ is even. The exact central fibre is consequently

$$
2\left\lceil Q/4\right\rceil\le t\le
2\left\lfloor t_+/2\right\rfloor,\qquad t\in2\mathbb Z.
$$

Here $t_+$ retains its preceding definition and signed floor/ceiling conventions; a lower endpoint exceeding the upper one means an empty fibre. The depth remains $\mathcal P(t)$. Beyond both breakpoints, successive allowed parameters differ by two and depths differ by four. For example, $(a,u,v,r)=(2,0,6,18)$ allows only $t=0,2$, with $(b,c,d,e)=(0,6,0,0),(-2,4,-2,4)$ and depths exactly $\{0,4\}$: depth two is absent. Both have total Dedekind order $a+r=20$. Reflection-even germs $z^{n_\chi}$ realize these local products and parity conditions.

Under the stated classical analytic inputs, the bound and fibre constraints apply to actual orders. Depth attainment holds only in the abstract germ model, supplying no number field or global Euler product. For $k=\mathbb Q$, the center in fact has $a=0$ without RH: pairing the alternating series gives $\eta(1/2)=\sum_{n\ge1}((2n-1)^{-1/2}-(2n)^{-1/2})>0$, while $\eta(1/2)=(1-\sqrt2)\zeta(1/2)$, so $\zeta(1/2)<0$. No actual $u,v$ are computed. Still with $k=\mathbb Q$, frozen classical RH locates the remaining base zeros, neither removing them nor supplying their simplicity; the central classification also leaves nonabelian Hecke GRH open.

## Completed single-Hecke envelope and the exact Pick boundary {#sec-ou-appb-completed-pick}

The preceding order table gives a conditional analytic comparison when the quadratic input is completed. This is a manual derivation (`ARGUED`). In the ordered basis $(1,\chi_3,\chi_3',\chi_4,\chi_5)$, the four induced rows are

$$
\begin{aligned}
H&=(0,1,1,1,1),&H_D&=(0,1,1,0,0),\\
U&=(0,1,0,1,1),&V&=(0,0,1,1,1).
\end{aligned}
$$

so $2H=H_D+U+V$ and $H-V=\chi_3$. With primitive factors, every ramified Euler factor, and compatible Artin/Hecke completions, the character identities become

$$
\Lambda_H^2=\Lambda_{H_D}\Lambda_U\Lambda_V,
\qquad \frac{\Lambda_H}{\Lambda_V}=\Lambda_{\chi_3},
$$

Here the quotient denotes meromorphic continuation with removable singularities resolved. For a representation $W$, use $q_W=|D_k|^{\dim W}N_{k/\mathbb Q}(\mathfrak f_k(W))$ and $\Lambda_W(s)=q_W^{s/2}\Gamma_W(s)L_k(s,W)$, with the gamma convention already given above. Conductors, including wild terms, and archimedean multiplicities add under the same representation identities; the base-discriminant powers are retained.

The nontrivial Hecke completions are entire of order at most one by classical Hecke theory. At every point their orders $h,d_H,u,v$ are nonnegative and $2h=d_H+u+v$. Hence $0\le v\le2h$ and $|h-v|\le h$: complete zero confinement for the single function $H$ also confines $V$, and bounds the absolute signed quotient order by the order of $H$. This is a conditional bridge. The input that every zero of $\Lambda_H$ lies on $\operatorname{Re}s=1/2$ remains `OPEN`. Obtaining it from open-strip Hecke GRH retains the classical functional equation and nonvanishing on the whole boundary line $\operatorname{Re}s=1$, in addition to Euler-product nonvanishing for $\operatorname{Re}s>1$. The base field of $H$ has relative degree fifteen over $k$, hence absolute degree $15[k:\mathbb Q]$; this comparison needs no separate base-zeta GRH. Frozen Dirichlet GRH does not supply this Hecke input or general Dedekind/Hecke/Artin GRH.

Assume that complete confinement and the classical functional-equation inputs hold. For $J=H,V$, put $\Phi_J(z)=\Lambda_J(1/2+iz)$. The orthogonal global root-number theorem used above, together with coefficient conjugation and the normalizer identity for $V$, makes these nonzero entire functions even and real type. Their zeros are real. Hadamard factorization for order at most one therefore gives, with $m_{J,0}$ the even central order and $C_J\in\mathbb R\setminus\{0\}$,

$$
\Phi_J(z)=C_Jz^{m_{J,0}}\prod_{\gamma>0}
 \left(1-\frac{z^2}{\gamma^2}\right)^{m_{J,\gamma}}.
$$

Here $\gamma$ ranges over the union of positive zero supports, with absent orders zero. The products converge normally, since $\sum_{\gamma>0}m_{H,\gamma}/\gamma^2<\infty$ and $m_{V,\gamma}\le2m_{H,\gamma}$. Pairing the genus-one factors at $\pm\gamma$ gives $1-z^2/\gamma^2$; evenness then forces the remaining linear exponential to be constant.

For $F=\Phi_H/\Phi_V=\Lambda_{\chi_3}(1/2+iz)$, set $n_0=m_{H,0}-m_{V,0}$, $n_\gamma=m_{H,\gamma}-m_{V,\gamma}$ and $f=-F'/F$. The bound $|n_\gamma|\le m_{H,\gamma}$ justifies differentiation and reciprocal subtraction locally uniformly away from the real divisor. On the upper half-plane this gives

$$
f(z)=-\frac{n_0}{z}+\sum_{\gamma>0}\frac{2n_\gamma z}{\gamma^2-z^2}.
$$

Thus the completed Pick kernel is the signed Cauchy sum

$$
K(z,w)=\frac{f(z)-\overline{f(w)}}{z-\overline w}
=\frac{n_0}{z\overline w}+\sum_{\gamma>0}n_\gamma\left(
\frac1{(\gamma-z)(\gamma-\overline w)}+
\frac1{(-\gamma-z)(-\gamma-\overline w)}\right).
$$

The signed coefficients are divisor orders (the residue of $f$ at $\gamma$ is $-n_\gamma$). For each fixed $\eta>0$, the supremum of the number of negative eigenvalues over all finite sample matrices in $0<\operatorname{Im}z<\eta$ is exactly

$$
2\#\{\gamma>0:m_{H,\gamma}<m_{V,\gamma}\}
 +\mathbf 1_{m_{H,0}<m_{V,0}},
$$

with infinity allowed. Indeed each negative divisor location contributes one negative rank-one term; the remaining normally convergent positive part is positive semidefinite, giving the upper bound. For any finite list of distinct negative locations $t_j$, take $z_j=t_j+i\varepsilon$. Local meromorphic factorization gives $\varepsilon^2[K(z_i,z_j)]\to\operatorname{diag}(n_{t_j})$, a negative definite limit. For sufficiently small $\varepsilon<\eta$, this attains all those negative directions, also proving the infinite alternative. Consequently all finite Pick matrices are positive semidefinite exactly when the completed divisor of $V$ is dominated by that of $H$, equivalently when the completed cubic Artin quotient is entire. This is also equivalent here to ordinary Artin entireness: all possible quotient poles lie on the critical line, where completion factors are units, and reciprocal gamma factors are entire. A central pole has even depth but contributes one negative direction; pole locations and pole depth remain different invariants.

Completion is essential. In ordinary-function notation,

$$
f(z)=-i\left[\frac{\log q_{\chi_3}}2+
\frac{\Gamma'_{\chi_3}(s)}{\Gamma_{\chi_3}(s)}+
\frac{L'_{\chi_3}(s)}{L_{\chi_3}(s)}\right],
\qquad s=\tfrac12+iz.
$$

The conductor term contributes $-i\log(q_{\chi_3})/(z-\overline w)$, with diagonal $-\log(q_{\chi_3})/(2\operatorname{Im}z)$; a real additive constant cancels from the kernel, but this imaginary one does not. Completion preserves divisor orders in the open strip, while changing the kernel. This is a manual conditional comparison (`ARGUED`), with no new Lean verification; it proves neither the open Hecke input nor Artin holomorphy, zero simplicity or an independent human proof of RH. The compact Dirichlet proof and its simplifications remain the baseline in the [proof architecture guide](appendix-i.md).

### Shifted Schur kernels retain pole depth {#sec-ou-appb-shifted-schur-depth}

A logarithmic derivative turns a repeated pole into a simple pole, so the preceding Pick index counts locations. Retaining the same completed quotient $F$, the still-`OPEN` complete Hecke zero-confinement input, and the established paired product, a vertical shift retains multiplicity. This remains a manual conditional derivation (`ARGUED`). Fix any $\alpha>0$ and put

$$
\begin{aligned}
S_\alpha(z)&=\frac{F(z-i\alpha)}{F(z+i\alpha)},&
b_\beta(z)&=\frac{z-\beta}{z-\overline\beta},\\
\sigma(z,w)&=\frac{i}{z-\overline w},&
\mathcal K_{S_\alpha}(z,w)&=(1-S_\alpha(z)\overline{S_\alpha(w)})\sigma(z,w).
\end{aligned}
$$

Samples lie in the upper half-plane and avoid poles of $S_\alpha$; $\sigma(z,z)=1/(2\operatorname{Im}z)>0$. Substitution into the existing paired product gives the meromorphic identity

$$
S_\alpha(z)=b_{i\alpha}(z)^{n_0}
\prod_{\gamma>0}\bigl[b_{\gamma+i\alpha}(z)b_{-\gamma+i\alpha}(z)\bigr]^{n_\gamma}
=P_\alpha(z)/Q_\alpha(z).
$$

Positive orders enter $P_\alpha$ and the negatives of negative orders enter $Q_\alpha$, retaining every multiplicity. The bound $\sum_{\gamma>0}|n_\gamma|/\gamma^2<\infty$ gives normal convergence of the paired products; the two separate products are Blaschke products, bounded by one in the upper half-plane, with no common zeros. The retained evenness and order bound exclude an omitted exponential background. A negative order $n_t$ at a real divisor location $t$ produces a pole of exactly order $-n_t$ at $t+i\alpha$; the denominator value $F(t+2i\alpha)$ is finite and nonzero. Thus for even one fixed shift, $F$ is entire if and only if $S_\alpha$ is a Schur function: holomorphic throughout the upper half-plane and bounded by one there.

If $F$ is nonconstant and entire, $E_\alpha(z)=F(z+i\alpha)$ is Hermite–Biehler: it has no real zeros, $E_\alpha^\#(z)=\overline{E_\alpha(\overline z)}=F(z-i\alpha)$, and $|E_\alpha^\#/E_\alpha|<1$ in the upper half-plane, with strictness supplied by any positive-order Blaschke factor. Constant $F$ instead gives $S_\alpha=1$ and a zero kernel, failing the strict condition. With poles, $E_\alpha$ is only meromorphic and supplies no construction of a de Branges Hilbert space.

Define negative index as the supremum of negative-eigenvalue counts over all finite matrices of ordinary samples avoiding the poles. The exact comparison with the preceding Pick index is

$$
\begin{aligned}
\operatorname{ind}_{-}K
 &=2\#\{\gamma>0:n_\gamma<0\}+\mathbf1_{n_0<0},\\
\operatorname{ind}_{-}\mathcal K_{S_\alpha}
 &=(-n_0)_++2\sum_{\gamma>0}(-n_\gamma)_+.
\end{aligned}
$$

Here $x_+=\max(x,0)$ and infinity is allowed. The second line counts total pole multiplicity, independently of $\alpha$; in this orthogonal $A_5$ setting it is even when finite. A direct proof retains multiplicity. A single Blaschke factor has the positive rank-one kernel

$$
\mathcal K_{b_\beta}(z,w)
=\frac{2\operatorname{Im}\beta}{(z-\overline\beta)(\overline w-\beta)},
\qquad
\mathcal K_{AB}=\mathcal K_A+A(z)\overline{A(w)}\mathcal K_B.
$$

Thus a finite product of degree $m$ has a positive semidefinite kernel of rank at most $m$; normal limits preserve positivity. Congruence by the nonzero diagonal $Q_\alpha$ turns $\mathcal K_{S_\alpha}$ into $N=\mathcal K_{P_\alpha}-\mathcal K_{Q_\alpha}$, giving negative index at most $m$ when $Q_\alpha$ has degree $m$. For the lower bound, take any finite collection of zeros $\beta_j$ of $Q_\alpha$, write $m_j$ for their multiplicities, and take derivatives from order zero through $m_j-1$. All those derivatives of $Q_\alpha$ vanish, so the derivative Gram matrix of $N$ is the negative of the corresponding matrix of $P_\alpha(z)\overline{P_\alpha(w)}\sigma(z,w)$. Multiplication by $P_\alpha$ on jets is invertible and triangular because $P_\alpha(\beta_j)\ne0$. The Szegő jet Gram is strictly positive definite: it is the Gram of the linearly independent functions $(it)^r e^{it\beta_j}$ in $L^2(0,\infty)$; applying $\prod_{k\ne j}(D-i\beta_k)^{m_k}$ separates the exponential polynomials and proves independence. Finite differences on distinct ordinary samples approximate these jets and preserve strict negative definiteness, supplying every multiplicity as a negative direction. An infinite denominator degree permits arbitrarily large finite collections. Hence positivity of all finite Schur matrices here is exactly the missing Artin divisor domination, rather than a proof of that arithmetic domination.

**Reading one pole's depth with the fewest ordinary samples.** The jet argument above also admits an explicit finite bank and error margin near a single pole. The following is a self-contained manual derivation (`ARGUED`). Let a meromorphic function $S$ have a pole of exact order $m\ge1$ at $\beta=t+ib$, with $b>0$. Put

$$
u(z)=\frac{z-\beta}{z-\overline\beta},\qquad
z(u)=\frac{\beta-\overline\beta u}{1-u},\qquad
G(u)=u^mS(z(u)).
$$

Choose $0<R<1$ so that $G$ is holomorphic near the closed disk $|u|\le R$ and has no zero in that disk; the exact pole order guarantees such a radius. Acquire a boundary lower bound $|G|\ge c>0$. Maximum modulus applied to $1/G$ extends $|G|\ge c$ throughout the disk. Fix $0<r<\min(R,c)$ and take exactly $m$ distinct ordinary samples

$$
\omega_j=e^{2\pi i j/m},\qquad u_j=r\omega_j,\qquad z_j=z(u_j),
\qquad 0\le j<m.
$$

All lie in the upper half-plane and have finite nonzero $S(z_j)$. Set $C_{jk}=(1-u_j\overline{u_k})^{-1}$. Geometric expansion and root-of-unity summation make $(\omega_j^k)_j$ an orthogonal eigenbasis, giving the exact spectrum of the counting-measure matrix, without dividing by $m$:

$$
\lambda_k=\frac{m r^{2k}}{1-r^{2m}},\quad 0\le k<m;\qquad
\lambda_{\min}=\frac{m r^{2m-2}}{1-r^{2m}},\quad
\lambda_{\max}=\frac{m}{1-r^{2m}}.
$$

Let $f_j=1/S(z_j)=u_j^m/G(u_j)$ and $D=\operatorname{diag}(f_j)$. Since $q=\max_j|f_j|\le r^m/c$, the quadratic-form bounds $DCD^*\le\lambda_{\max}q^2I$ and $C\ge\lambda_{\min}I$ give

$$
L=DCD^*-C\le-\mu I,\qquad
\mu=\frac{m r^{2m-2}}{1-r^{2m}}\left(1-\frac{r^2}{c^2}\right)>0.
$$

This uses the ordinary operator norm; it does not assume arbitrary diagonal multiplication is a contraction in the norm defined by $C$. Direct substitution of the Cayley formulas gives an invertible congruence for the original half-plane Schur matrix:

$$
K_{jk}=(1-S(z_j)\overline{S(z_k)})\frac{i}{z_j-\overline{z_k}},\qquad
K=TLT^*,\quad
T=\operatorname{diag}\left(\frac{\sqrt{2b}\,S(z_j)}{z_j-\overline\beta}\right).
$$

Thus $K$ has exactly $m$ negative eigenvalues. A smaller matrix cannot have $m$ negative eigenvalues, so this sample count is minimal for witnessing all $m$ directions of this pole. This is a local lower bound on the global index; other poles may increase it. Using $|1-u_j|\ge1-r$ also gives an explicit margin for the raw matrix:

$$
K\le-\nu I,\qquad
\nu=\frac{m(1-r)^2(c^2-r^2)}{2b r^2(1-r^{2m})}>0.
$$

Any Hermitian matrix error $E$ with $\|E\|_2<\nu$ preserves every negative direction. Entrywise absolute error at most $\epsilon$ suffices when $m\epsilon<\nu$, since $\|E\|_2\le\|E\|_F\le m\epsilon$. A separate error model keeps the nodes and $C$ exact and changes reciprocal readings by $|\widehat f_j-f_j|\le\eta$. Then $\widehat L=\operatorname{diag}(\widehat f)C\operatorname{diag}(\widehat f)^*-C$ satisfies

$$
\|\widehat L-L\|_2\le\lambda_{\max}(2q\eta+\eta^2),\qquad
\eta<r^{m-1}(1-r/c)\ \Longrightarrow\ \widehat L<0.
$$

Neither error bound covers uncertain nodes or pole positions. The exact condition number of $C$ is $r^{-2m+2}$. Although the raw absolute margin can grow as $r$ shrinks, entries can grow as $r^{-2m}$, so relative precision has no depth-independent guarantee. One direct local supplier is $|G(0)|\ge a>0$, $\sup_{|u|\le R}|G'(u)|\le B$ and $a-RB>0$: radial integration supplies $c=a-RB$. These analytic bounds still have to be acquired for the actual function.

A boundary lower bound cannot replace the zero-free hypothesis. Take $R=3/4,r=1/8,G(u)=u-r$. Its boundary minimum is $c=5/8>r$, but $S(z(u))=u^{-m}(u-r)$ vanishes at the first sample, so $K_{00}>0$. Conversely, the constant model $G=a\ne0$ has disk Schur matrix exactly $(1-|a|^2/r^{2m})C$. Every direction is negative, zero or positive according as $|a|>r^m$, equality holds or $|a|<r^m$. The sufficient condition $r<c$ is sharp for $m=1$; no higher-order optimality is claimed. An arbitrarily small pole coefficient also precludes a uniform sampling radius.

For the preceding completed shifted quotient $S_\alpha$, a real pole $t$ produces a pole of the same depth at $\beta=t+i\alpha$. Heights on the sample circle lie in $[\alpha(1-r)/(1+r),\alpha(1+r)/(1-r)]$. To keep both shifted arguments in the rotated **full** open critical strip, take

$$
0<\alpha<1/4,\qquad 0<r<\min(R,c,1-4\alpha)
\quad\Longrightarrow\quad
-1/2<\operatorname{Im}(z_j\pm i\alpha)<1/2.
$$

The upper height is at most $2\alpha/(1-r)<1/2$; the lower height is at least $-2\alpha r/(1+r)>-1/2$. The lower argument need not lie in the upper half-plane. This construction turns a supplied local pole into a finite matrix certificate. It acquires no arithmetic $G,R,c$ and proves neither existence nor absence of actual poles. General Hecke zero control, Artin holomorphy and zero simplicity remain separate open inputs.

**A prescribed finite bank can miss arbitrarily deep poles.** The local certificate above requires an acquired pole and a zero-free neighborhood; finite readings alone cannot replace those inputs. Here is a self-contained analytic model construction (`MODEL / ARGUED`, manual derivation). Given any finite collection of upper-half-plane nodes, positive shifts and finite derivative orders, for every integer $m\ge1$ there are even real-type functions $F_{\rm good}=C$ and $F_{\rm bad}=C(A/Q)^m$: the former is a real-rooted polynomial and the latter has real poles of exact depth $m$, yet all requested derivatives of $-F'/F$ and $F(z-i\alpha)/F(z+i\alpha)$ agree and are finite. After merging repeated requests, every sampled Gram matrix can even be strictly positive definite, including confluent derivative matrices; no divisor-support or degree bound is prescribed here.

The construction uses real-root perturbation and finite interpolation. For a Schur reading through derivative order $r-1$, assign multiplicity $r$ to both shifted arguments; for a Pick reading assign multiplicity $r+1$ to its node. Close these points under negation and conjugation, taking the largest multiplicity at overlaps, and round the multiplicity at zero up to an even integer. The resulting monic polynomial $P$ is real and even; use $P=1$ if there are no readings. Put $p=\deg P$, $d=p/2+1$, choose distinct positive real $t_k$ whose signs $\pm t_k$ avoid every interpolation point, and set

$$
\begin{aligned}
Q(w)&=\prod_{k=1}^{d}(w^2-t_k^2),\qquad A(w)=Q(w)+\varepsilon P(w),\\
\varepsilon&=\min_{x\in E}\frac{|Q(x)|}{2(1+|P(x)|)}>0.
\end{aligned}
$$

Here $E$ consists of the endpoints of disjoint small real intervals around the roots of $Q$; the intervals avoid zero and occur in symmetric pairs. At every endpoint $A$ and $Q$ have the same sign, so the intermediate value theorem gives one root of $A$ in each interval. Its degree $\deg A=2d>p$ equals the number of intervals, so these are all its roots and are simple and real. Also $A(\pm t_k)=\varepsilon P(\pm t_k)\ne0$, excluding cancellation. Thus $A/Q$ tends to $1$, has $2d$ simple real poles, and equals $1$ to the required order at every interpolation point.

Choose an even real polynomial $C$ with simple real roots outside these intervals and interpolation points. Local Taylor expansion gives the requested Schur-quotient derivative agreement; the Pick difference is $-m(A/Q)'/(A/Q)$, whose prescribed derivatives vanish because of the one extra interpolation order. Taking $\deg C$ at least the total derivative multiplicity in each bank also ensures strict positivity: the Pick kernel of $C$ has Cauchy features and its shifted quotient has finite-Blaschke-product features; over their respective common denominators, both feature numerators span the polynomials of degree below $\deg C$. Hermite interpolation gives full row rank for the requested derivative evaluations. Equal function jets give equal kernel-jet matrices, since the kernel denominators are nonzero at upper-half-plane node pairs.

There is no conflict with the global indices. Both indices vanish for $F_{\rm good}$, whereas the preceding divisor/Cauchy and confluent Blaschke arguments give

$$
\operatorname{ind}_{-}K_{f_{\rm bad}}=2d,\qquad
\operatorname{ind}_{-}\mathcal K_{S_{{\rm bad},\alpha}}=2dm
\quad\text{for every }\alpha>0.
$$

All seven original positive induced channels survive. Take the five model factors $(1,C A^m/Q^m,Q^m,Q^m,1)$; their seven products are $(1,1,Q^m,C A^m,C A^mQ^m,C A^m,Q^{2m})$, all entire real-rooted polynomials, allowing constants, with no central divisor. The pole locations can even lie in any prescribed nonempty positive real open interval and its negative image. This excludes inferring global pole-freeness solely from prescribed finite exact readings; known degree bounds, coefficients, global analytic bounds or complete arithmetic data fall outside that restricted inference. The model supplies no number field, Euler product, conductor or gamma factor, nor an actual Artin pole or counterexample. General Hecke zero control, Artin holomorphy and zero simplicity still require their separate open inputs.

**A complete degree bound changes what finite samples certify.** The preceding finite-reading construction allows the degree to grow. An acquired complete degree bound gives the same shifted Schur kernel an exact finite test. This is again a self-contained manual derivation in a finite rational model (`MODEL / ARGUED`). Let $F=C/D$ be reduced, with every root of the nonzero real polynomials $C,D$ real. List the roots with multiplicity as $a_1,\ldots,a_p$ and $b_1,\ldots,b_q$, so $p=\deg C,q=\deg D,N=p+q$. Fix $\alpha>0$ and write

$$
\begin{aligned}
\beta_j&=a_j+i\alpha,&\gamma_k&=b_k+i\alpha,\\
P(z)&=\prod_{j=1}^{p}b_{\beta_j}(z),&
Q(z)&=\prod_{k=1}^{q}b_{\gamma_k}(z),&
S_\alpha(z)&=P(z)/Q(z).
\end{aligned}
$$

Take any $n$ distinct ordinary upper-half-plane nodes with $Q(z_i)\ne0$; readings $S_\alpha(z_i)=0$ are allowed. Put $K=[\mathcal K_{S_\alpha}(z_i,z_j)]$. Then

$$
n\ge N\quad\Longrightarrow\quad
\bigl(\operatorname{ind}_{+}K,\operatorname{ind}_{-}K,
\dim\ker K\bigr)=(p,q,n-N).
$$

Thus an acquired bound $N\le B$ lets any $B$ such nodes recover total zero multiplicity and total pole depth exactly. More strongly, an acquired nonnegative integer bound $p\le d$ alone makes positive semidefiniteness of one $d+1$-point matrix equivalent to $q=0$; no bound on total pole depth is needed. The constant case $N=0$ gives the zero matrix. Same-sign roots may repeat, common numerator/denominator roots must first be cancelled, and sample nodes must be distinct.

The proof reads off the finite feature space. Put $d_P(z)=\prod_j(z-\overline\beta_j)$, $d_Q(z)=\prod_k(z-\overline\gamma_k)$ and $a_Q(z)=\prod_k(z-\gamma_k)$, and define

$$
h_j^P(z)=\prod_{\ell<j}(z-\beta_\ell)
             \prod_{\ell>j}(z-\overline\beta_\ell),
\qquad
h_k^Q(z)=\prod_{\ell<k}(z-\gamma_\ell)
             \prod_{\ell>k}(z-\overline\gamma_\ell).
$$

The preceding Blaschke kernel product identity gives

$$
\begin{aligned}
K&=2\alpha H\operatorname{diag}(I_p,-I_q)H^*,\\
H_{i,j}^{+}&=\frac{h_j^P(z_i)d_Q(z_i)}{d_P(z_i)a_Q(z_i)},\\
H_{i,k}^{-}&=\frac{h_k^Q(z_i)d_P(z_i)}{d_P(z_i)a_Q(z_i)}.
\end{aligned}
$$

Each $h$ family is a basis for polynomials below the corresponding degree: inductively, the earlier members contain the last conjugate root's linear factor, while the last member is nonzero there because the upper and lower half-planes are disjoint. The combined numerators are also independent: if $A d_Q+B d_P=0$ with $\deg A<p,\deg B<q$, coprimality forces $d_P$ to divide $A$, so both vanish. Hence they form a basis for polynomials of degree below $N$; evaluation at distinct nodes gives $H$ rank $\min(n,N)$. For $n\ge N$, Hermitian congruence gives the stated inertia and nullity. For $n\le N$ and $n>p$, $H^*$ is injective, while $(H^+)^*$ has a nonzero kernel vector; its negative block is nonzero, giving a strictly negative quadratic form. Together, these cases force a negative direction in every $d+1$-point matrix when $q>0$. Conversely, $q=0$ makes every finite matrix positive semidefinite.

The threshold is sharp. Given any $p\ge1$ distinct upper-half-plane nodes, choose a real-rooted polynomial $C$ of degree $p$ and put $D_R(z)=(z-R)^q$, with any fixed integer $q\ge1$ and real $R$ sufficiently large and outside the roots of $C$. The sampled Schur matrix of $C$ is positive definite; as $R\to\infty$, $Q\to1$ and its kernel tends to zero, so the quotient's matrix can remain positive definite despite a pole of exact depth $q$. An even real-type version takes even degree $p$, even real-rooted $C$ and $D_R=(z^2-R^2)^m$; the five model factors $(1,C/D_R,D_R,D_R,1)$ have seven products $(1,1,D_R,C,C D_R,C,D_R^2)$, all still real-rooted polynomials, allowing constants.

The complete degree bound is an additional input, not inferred from sampled rank. This acquires no finite degree for an actual completed Hecke or Artin product and proves neither general GRH, Artin holomorphy nor zero simplicity. The preceding finite-reading obstruction without a degree bound and the local single-pole certificate retain their respective scopes.

**A degree upper bound supplies no uniform noise margin.** Exact detection must also be distinguished from finite-precision detection. The following self-contained manual derivation remains a finite rational model (`MODEL / ARGUED`). Take rational $a\in[1,5/4]$ and $0<h\le1/8$, and put

$$
\begin{aligned}
C(z)&=z^2-a^2,&D_h(z)&=C(z)-h,\\
F_h(z)&=C(z)/D_h(z),&f_h(z)&=-F_h'(z)/F_h(z),\\
S_h(z)&=F_h(z-i)/F_h(z+i).
\end{aligned}
$$

Quotients mean meromorphic continuation after common-factor cancellation. For $h>0$, the zeros $\pm a$ and two simple poles $\pm\sqrt{a^2+h}$ all lie in $[-2,2]$; cancellation at $h=0$ gives $F_0=S_0=1,f_0=0$. Both obey the same **upper bounds** of numerator degree at most two and reduced total degree at most four, but their exact total degrees are four and zero. Direct subtraction gives

$$
\begin{aligned}
F_h(z)-1&=\frac{h}{C(z)-h},\\
f_h(z)&=\frac{2zh}{C(z)(C(z)-h)},\\
S_h(z)-1&=\frac{4izh}{C(z+i)(C(z-i)-h)}.
\end{aligned}
$$

Now fix finitely many upper-half-plane nodes $z_j$ and finite derivative orders $m_j$. Choose $a$ so that $z_j\ne\pm a+i$; only finitely many real values are excluded, so a rational choice always exists. Define

$$
\begin{aligned}
T_a&=\{\pm a,\pm a+i,\pm a-i\},\\
d_j&=\min\bigl(1,\min_{t\in T_a}|z_j-t|\bigr),\\
M_j&=128(1+|z_j|)/d_j^4.
\end{aligned}
$$

Then $d_j>0$. If $h\le d_j^2/8$, on $|w-z_j|\le d_j/2$ every quadratic factor has modulus at least $d_j^2/4$, and at least $d_j^2/8$ after subtracting $h$. The three difference functions above are holomorphic on a neighborhood of this closed disk, each with modulus at most $M_jh$. Cauchy's derivative estimate therefore gives, for $0\le k\le m_j$,

$$
\max\left\{|(F_h-F_0)^{(k)}(z_j)|,
|(f_h-f_0)^{(k)}(z_j)|,
|(S_h-S_0)^{(k)}(z_j)|\right\}
\le k!M_j(2/d_j)^k h.
$$

Given strictly positive absolute tolerances $\tau_{jk}$, choose positive rational $h$ below $1/8$, every $d_j^2/8$ and every $\tau_{jk}/[k!M_j(2/d_j)^k]$. The exact answers for the pole-free baseline are then also admissible noisy answers for the model with poles. By the kernel definitions, the Pick and Schur matrices on the chosen finite node bank also tend to zero; nevertheless, for $h>0$ the preceding exact degree theorem gives inertia $(2,2)$ for the Schur matrix at any four distinct ordinary nodes. Thus the degree upper bound and compact root region supply no uniform positive absolute error margin; separation or another quantitative input is still needed.

All seven positive induced channels survive: the five factors $(1,C/D_h,D_h,D_h,1)$ give $(1,1,D_h,C,CD_h,C,D_h^2)$, all entire real-rooted polynomials, allowing constants. This conclusion concerns finite-precision quotient values and derivatives with unknown root locations; it does not cover exact coefficients, known root centers or adaptive queries to the seven original channels. In particular, knowing $a$ gives $S_h(a+i)=0$ whereas $S_0(a+i)=1$. The model supplies no arithmetic realization and leaves general Hecke/Artin GRH, Artin holomorphy and zero simplicity open.

**A fixed-height phase can still hide arbitrarily deep poles.** For integers $p>q\ge1$ and $b>0$, construct the even real-type rational model

$$
\begin{aligned}
\widetilde A_1&=\widetilde A_5=1,&
\widetilde A_3&=(z^2-b^2)^p/z^{2q},&
\widetilde A_3'&=\widetilde A_4=z^{2q},\\
\widetilde H&=z^{2q}(z^2-b^2)^p,&
\widetilde H_D&=\widetilde U=(z^2-b^2)^p,&
\widetilde V&=z^{4q}.
\end{aligned}
$$

These satisfy $\widetilde H^2=\widetilde H_D\widetilde U\widetilde V$ and $\widetilde A_3=\widetilde H/\widetilde V$. The five Artin-model orders are $(0,-2q,2q,2q,0)$ at zero and $(0,p,0,0,0)$ at each of $\pm b$; the seven subgroup-linear reports are respectively $(0,0,2q,0,2q,0,4q)$ and $(0,0,0,p,p,p,0)$. Every induced product is therefore a polynomial with only real zeros, allowing constants, and all central orders are even. Their Pick kernels are positive semidefinite and their shifted quotients are Schur functions, yet the cubic quotient has a central pole of depth $2q$.

Now set $F=\widetilde A_3$ only in this model. On the real axis $S_\alpha$ has no zero or pole and has modulus one, so choose a continuous unwrapped phase $\phi_\alpha$. Direct differentiation gives

$$
\phi_\alpha'(x)=2\operatorname{Im}f(x+i\alpha)
=2\alpha\left[\frac{p}{(x-b)^2+\alpha^2}
+\frac{p}{(x+b)^2+\alpha^2}-\frac{2q}{x^2+\alpha^2}\right].
$$

Put $u=x^2,A=\alpha^2,B=b^2$. The bracket is $2N(u)/((u+A)[(u+A+B)^2-4uB])$, with strictly positive denominator and

$$
N(u)=(p-q)u^2+[2(p-q)A+(p+2q)B]u
+(A+B)[(p-q)A-qB].
$$

The quadratic and linear coefficients are strictly positive; necessity follows already at $x=0$ and sufficiency from $u\ge0$. The sharp threshold is therefore

$$
\phi_\alpha'(x)\ge0\ \text{for every real }x
\quad\Longleftrightarrow\quad
\alpha^2\ge\frac{qb^2}{p-q}.
$$

Above threshold the derivative is everywhere positive; at equality it vanishes only at zero, and the phase is still strictly increasing. For any preassigned $\alpha>0$, take $b=\alpha/2,p=2q$. The threshold is strict, yet $\operatorname{ind}_{-}K=1$ and $\operatorname{ind}_{-}\mathcal K_{S_\alpha}=2q$. Jets near the repeated pole resolve depth lost by phase data and the logarithmic derivative's location count. If samples near $i\alpha$ and both of their shifted arguments must remain inside the rotated open critical strip, take $\alpha<1/4$, since the upper argument's height tends to $2\alpha$.

These rational functions provide no number field, arithmetic Euler product, or realization of an actual Artin pole, and are not counterexamples to Artin's conjecture. Strict phase monotonicity at one fixed height cannot replace positivity of all Schur matrices; the comparison supplies neither the open Hecke input nor actual divisor domination. Arithmetic applications still require the completed quotient, retaining conductor and gamma terms.

## Off-line Artin divisor confinement and the on-line obstruction

Each equivalent zero-location supplier in the table is also equivalent to a precise Artin boundary. For each irreducible character $\chi$ of $A_5$, let $\mathcal A_\chi(s)=L_k(s,\chi)$ be its ordinary Artin function with the meromorphic continuation supplied by Brauer theory. Nonvanishing on $\operatorname{Re}s>1$ ensures a nonzero meromorphic germ at every point, with finite integer order $n_\chi=\operatorname{ord}_\rho\mathcal A_\chi$; negative order means a pole. The full regular-representation factorization gives

$$
\Theta=\sum_\chi n_\chi\chi,\qquad
\Theta(1)=\sum_\chi\chi(1)n_\chi
          =\operatorname{ord}_\rho\zeta_M.
$$

The essential input uses induction from **every** cyclic subgroup $D\le A_5$ and **every** linear character $\lambda$ of $D$, beyond the chosen $C$ or $C_5$. Full Artin induction and Frobenius reciprocity give

$$
b_{D,\lambda}
=\langle\operatorname{Res}_D\Theta,\lambda\rangle_D
=\operatorname{ord}_\rho L_{M^D}(s,\lambda)\ge0
\qquad(\rho\in S).
$$

The last step uses classical Hecke holomorphy, without assuming GRH for these functions. Induction also retains ramified factors: restrict the induced representation to a decomposition group and take inertia invariants. For a prime of residue degree $f$, its block cyclically permutes $f$ coefficient spaces, with wrap-around map equal to the prime's Frobenius map $B$. The identity $\det(1-tT)=\det(1-t^fB)$ gives its local factor, since $N\mathfrak q=(N\mathfrak p)^f$. Multiplying these blocks gives the full induction formula.

If $\operatorname{ZL}(\zeta_M)$ holds and $\rho\in S$ is off the critical line, then $\Theta(1)=0$. On each cyclic subgroup, the nonnegative integer multiplicities $b_{D,\lambda}$ sum to zero, so all vanish. Every group element belongs to the cyclic subgroup it generates, hence $\Theta$ vanishes everywhere. Irreducible-character orthogonality gives $n_\chi=0$ for every $\chi$. The converse follows immediately from the regular-representation order sum. Thus every supplier in the table is also equivalent to

$$
\operatorname{ord}_\rho\mathcal A_\chi=0
\quad\text{for every }\chi\text{ and every }
\rho\in S,\ \operatorname{Re}\rho\ne1/2.
$$

Order zero means that the meromorphic germ is holomorphic and nonvanishing, excluding both zeros and poles. It does not interpret an arbitrary totalized value at a pole. This is Heilbronn's degree-zero virtual-character argument. It still allows Artin poles on the critical line and does not prove Artin's entire-continuation conjecture.

A local germ calculation displays this limitation. Label the five irreducible characters by dimension as $1,\chi_3,\chi_3',\chi_4,\chi_5$, with $\chi_3|_{C_5}=1+\psi+\psi^4$. The other restrictions are respectively $1$, $1+\psi^2+\psi^3$, $\psi+\psi^2+\psi^3+\psi^4$, and $1+\psi+\psi^2+\psi^3+\psi^4$. Reciprocity therefore gives

$$
\begin{aligned}
\operatorname{Ind}_{C_5}^{A_5}1&=1+\chi_3+\chi_3'+\chi_5,\\
\operatorname{Ind}_{C_5}^{A_5}\psi&=\chi_3+\chi_4+\chi_5,\\
\operatorname{Ind}_{C_5}^{A_5}\psi^2&=\chi_3'+\chi_4+\chi_5.
\end{aligned}
$$

Take $\rho$ on the line, put $t=s-\rho$, and model the local germs by $\mathcal A_j=t^{n_j}$ with order vector $(n_1,n_3,n_3',n_4,n_5)=(1,1,1,-1,0)$. The three induction rows give $(\operatorname{ord}Z,\operatorname{ord}U,\operatorname{ord}V)=(3,0,0)$; the regular order is $1+3+3-4=3$, yet the degree-four factor has a pole. Even every cyclic restriction has nonnegative linear multiplicities: $(1,2)$ on $C_2$, $(1,1,1)$ on $C_3$, and $(3,0,0,0,0)$ on $C_5$. These follow by finite Fourier decomposition from the values $3,-1,0,3$ of $\Theta$ at the identity and elements of orders two, three, and five. This is a local inference obstruction, with no assertion that these germs are number-field $L$-functions. Critical-line zero location and elimination of on-line poles are different analytic tasks.

In this same on-line model, $\operatorname{ord}Z_3=1$, $m=3$, and $(\operatorname{ord}P,\operatorname{ord}Q,\operatorname{ord}T)=(0,1,0)$. Noncyclic subgroups do not exclude it either: nonnegativity of all subgroup linear-character induction rows reduces to $a,e,a+d,b+c,b+c+d,b+d+e,c+d+e\ge0$, whose seven entries here are $(1,0,0,2,1,0,0)$. The single-zeta detector therefore retains the on-line pole obstruction and does not imply zero simplicity.

**From orders to Pick kernels: positivity need not survive a quotient.** The joint-order identity $b=h-v$ has an analytic model: logarithmic derivatives turn products into sums and quotients into differences. The following self-contained finite rational model (`MODEL / ARGUED`, manual derivation) shows that positive semidefinite kernels in every induced channel can coexist with an indefinite Artin quotient kernel.

Take distinct real $\gamma_\ell$ and nonzero integers $n_\ell$, and set

$$
\begin{aligned}
F(z)&=\prod_{\ell=1}^N(z-\gamma_\ell)^{n_\ell},&
f(z)&=-F'(z)/F(z)=\sum_{\ell=1}^N\frac{n_\ell}{\gamma_\ell-z},\\
P_f(z,w)&=\frac{f(z)-\overline{f(w)}}{z-\overline w}
=\sum_{\ell=1}^N\frac{n_\ell}{(\gamma_\ell-z)(\gamma_\ell-\overline w)}.
\end{aligned}
$$

Here $\operatorname{Im}z,\operatorname{Im}w>0$; the last identity follows by subtracting each reciprocal. On any finite sample list the Pick matrix is $B\operatorname{diag}(n_\ell)B^*$, where $B_{i\ell}=1/(\gamma_\ell-z_i)$. Nonnegative weights therefore give a positive semidefinite kernel. With $N$ distinct samples, $B$ is invertible: $Bc=0$ makes the numerator of $\sum c_\ell/(\gamma_\ell-z)$, of degree at most $N-1$, vanish at $N$ distinct points. It vanishes identically, and the coefficient at each pole gives $c=0$. Invariance of Hermitian inertia under congruence makes the negative index exactly the number of negative weights. Thus all-order Pick positivity is equivalent to pole-freeness in this finite model; negative directions count distinct pole locations, not pole depths.

Apply the preceding seven subgroup reports to these five even real rational functions modeling the Artin factors:

$$
\begin{aligned}
\widetilde A_1&=\widetilde A_5=1,&
\widetilde A_3&=\frac{(z^2-9)^6}{z^2-1},&
\widetilde A_3'&=\widetilde A_4=z^2-1,\\
\widetilde H&=(z^2-1)(z^2-9)^6,&
\widetilde U&=(z^2-9)^6,&
\widetilde V&=(z^2-1)^2,\\
\widetilde T&=1,&\widetilde A_3&=\widetilde H/\widetilde V.
\end{aligned}
$$

At $\gamma=\pm1$, their orders are $(0,-1,1,1,0)$, with seven reports $(0,0,1,0,1,0,2)$; at $\gamma=\pm3$, the orders are $(0,6,0,0,0)$, with reports $(0,0,0,6,6,6,0)$. There are no other zeros or poles. Every subgroup-linear induced product is consequently a polynomial with only real zeros, allowing constants, and its Pick kernel is positive semidefinite on every finite sample list. But $f_{\widetilde A_3}=f_{\widetilde H}-f_{\widetilde V}$ has weights $-1$ at $\pm1$ and $6$ at $\pm3$: subtracting a positive kernel need not preserve positivity.

Even every scalar test above a fixed height can pass. For $z=x+iy$ with $y\ge1$,

$$
P_{f_{\widetilde A_3}}(z,z)
=\sum_{\varepsilon=\pm1}
\left(\frac6{(x-3\varepsilon)^2+y^2}
-\frac1{(x-\varepsilon)^2+y^2}\right)>0.
$$

Putting each bracket over its positive common denominator gives numerator $5(x-3\varepsilon/5)^2+5y^2-24/5\ge1/5$, proving the claim on this unbounded region. Yet $z_1=i,z_2=1+i$, at the same height, already give

$$
P=\begin{pmatrix}
1/5&(212+189i)/425\\
(212-189i)/425&6/17
\end{pmatrix},\qquad
\det P=-47/125.
$$

Both diagonal readings are positive, but the joint matrix is indefinite. Scaling all supports and samples by any $Y>0$ changes the scalar-positive region to $\operatorname{Im}z\ge Y$ and the displayed determinant to $-47/(125Y^4)$. In the rotated coordinate $s=1/2+iz$, only $0<\operatorname{Im}z<1/2$ lies in the left half of the critical strip; $Y=1/4$, for example, puts both samples there. The model is nonzero at the origin and imposes no odd central order. Raising all five factors to the same positive integer power $p$ preserves every induced kernel's positivity and keeps the quotient kernel's maximum negative index equal to two, while its total pole depth becomes $2p$.

These rational functions supply no arithmetic Euler product or number-field realization and are not counterexamples to Artin's conjecture. They expose the missing comparison between induced channels. A global Pick criterion for an actual Artin function additionally needs its canonical product, real normalization, convergence and treatment of gamma factors. Pole-freeness alone is insufficient: $F(z)=e^{z^2}$ has no zeros or poles, but $-F'/F=-2z$ has constant kernel $-2$. Frozen Dirichlet GRH supplies none of these additional interfaces and leaves general Hecke, Dedekind and Artin GRH and zero simplicity open.

## Formalization boundary

This section is a manual class-field, character, and analytic-continuation argument. Mathlib’s totalized `NumberField.dedekindZeta` ideal `LSeries`, and the imported Hecke theory’s real continuation near $s=1$, do not by themselves provide the complex critical-strip continuation used here. The Artin argument additionally needs full local induction and nonzero meromorphic-germ orders linked to the actual arithmetic functions. Consequently this bridge adds no frozen GID or `LEAN ✓` badge. A future formalization must supply these analytic and arithmetic interfaces; merely assuming them would not prove general GRH.
