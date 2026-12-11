# Fixed-pair remote noise and the boundary of heat sampling {#sec-appm-remote-noise-boundary}

[The preceding heat-reading comparison](appendix-m-quartic-gauge-widths.md#sec-appm-quartic-three-spatial-probes) separates two questions that are easy to conflate. Four fixed upper-half-plane probes can make the exact quintic reading map injective throughout the original physical time window. Exact injectivity still does not give a positive noise margin when the common centre is unbounded. This appendix gives a fixed counterpair: the sources do not move with the centre, every original budget is retained, and the two readings approach one another at the sharp fixed-pair rate $R^{-5}$.

This is a written proof, not a Lean-verified declaration. It is a limitation theorem for the polynomial heat-sampling model. It does not concern the simplicity of the actual Riemann $\Xi$ function, and it does not turn the preceding exact injectivity result into an open problem. In contrast to the remote obstruction, a bounded calibrated centre restores a positive noise margin for the whole source class. Below, a compactification preserving the origin multiplicity proves this and supplies an explicit budget for centre and clock errors.

## The statement and its quantifiers {#sec-appm-remote-noise-statement}

Fix $y>0$, $C_0>0$, $\alpha>0$, and a finite nonempty bank of probe offsets $\xi_j$ with $\operatorname{Im}\xi_j\ge y$. The bank is fixed before the sources are chosen. Put

$$
K=2+C_0y^2,
\qquad
T=\frac{y^2}{8192K^2}.
$$

There are two fixed monic real quintics $F_s,F_m$, independent of both the common centre $R$ and the heat time $t$, with the following properties.

* $F_s$ has a simple zero at $0$ and four positive simple nonzero zeros; $F_m$ has a double zero at $0$ and three positive simple nonzero zeros. The multiplicity cap is two.
* Their nonzero-root inverse-square sums are at most $C_0$, the normalized simple-root tail is at most $1/4$, and their canonical linear gauges have absolute value less than $\alpha$ and Gaussian coefficient zero.
* The raw and stripped initial logarithmic readings at $iy$ obey the original bound $K$. No exponential is applied before heat, and the canonical factorizations describe these same physical polynomials.
* For every sufficiently large $R$ and every $0\le t\le T$, all actual denominators at the finitely many points $R+\xi_j$ are nonzero. If

$$
q_i(z,t)=-y\frac{(T_tF_i)'(z)}{(T_tF_i)(z)},
$$

then, uniformly in $j$ and in the whole interval $0\le t\le T$,

$$
R^5(q_s(R+\xi_j,t)-q_m(R+\xi_j,t))\longrightarrow yL^4>0.
$$

Consequently the largest affine or chordal gap in the finite bank is

$$
\max_j|q_s-q_m|=\frac{yL^4}{R^5}(1+O(R^{-1})),
$$

and the same leading expression holds for the chordal records $[q_i:1]$. Thus no positive absolute noise tolerance can be uniform over unbounded common centres, even for this one fixed pair and even when the entire original positive-time interval is sampled.

For four distinct upper-half-plane probes, the preceding short-time theorem keeps the valid records different at every finite $R$; the construction gives a nonzero gap at every sufficiently large $R$ for any fixed nonempty bank. Exact injectivity is not contradicted. The midpoint of the two records is within half their distance of either label, and that distance tends uniformly to zero.

## A fixed real-rooted pair {#sec-appm-remote-noise-pair}

Choose $L>0$ later and set

$$
F_m(z)=z^2(z-L)(z-2L)(z-3L),
\qquad c=\frac{L^4}{4},
\qquad F_s(z)=F_m(z)+cz.
$$

The double source is already factored. On writing $z=Lv$, the other source is $F_s(z)=zL^4q(v)$, where

$$
q(v)=v(v-1)(v-2)(v-3)+\frac14
=v^4-6v^3+11v^2-6v+\frac14.
$$

At the five rational points $1/48,1/2,3/2,5/2,4$, the values of $q$ have signs $+,-,+,-,+$; explicitly they are

$$
\frac{688609}{5308416},\quad -\frac{11}{16},\quad
\frac{13}{16},\quad -\frac{11}{16},\quad \frac{97}{4}.
$$

The intermediate value theorem gives four disjoint real-root intervals. Since $q$ is quartic, these are all its roots and they are simple; every one lies in $(1/48,4)$. Hence $F_s$ has exactly one simple zero at the origin and four positive simple nonzero zeros. The two sources are visibly nonproportional.

For the budget calculation, the reciprocal roots of $q$ have monic polynomial

$$
u^4-24u^3+44u^2-24u+4.
$$

Vieta therefore gives

$$
\sum_{F_s,r\ne0}\frac1r=\frac{24}{L},
\quad
\sum_{F_s,r\ne0}\frac1{r^2}=\frac{488}{L^2},
\quad
\sum_{F_m,r\ne0}\frac1r=\frac{11}{6L},
\quad
\sum_{F_m,r\ne0}\frac1{r^2}=\frac{49}{36L^2}.
$$

Choose once and for all

$$
L>\max\left\{
\sqrt{\frac{488}{C_0}},\;\sqrt{1952}\,y,\;
\frac{24}{C_0y},\;\frac{24}{\alpha}
\right\}.
$$

The inverse-square and normalized-tail conditions follow immediately (use $y^2/(r^2+y^2)\le y^2/r^2$). At $iy$, each nonzero root satisfies $|iy-r|\ge r$, so

$$
\left|-y\frac{F_s'(iy)}{F_s(iy)}\right|<1+\frac{24y}{L}<K,
\qquad
\left|-y\frac{F_m'(iy)}{F_m(iy)}\right|<2+\frac{11y}{6L}<K.
$$

Write $m_s=1,m_m=2$. The finite canonical products are

$$
F_i(z)=C_i z^{m_i}e^{a_i z}
\prod_{r\ne0}[(1-z/r)e^{z/r}],
\qquad a_i=-\sum_{r\ne0}1/r,\quad b_i=0.
$$

These are exact descriptions of the same polynomials, because the exponential factors cancel. The choice of $L$ gives $|a_i|<\alpha$. Set $f_i=e^{-a_i z}F_i$. Its logarithmic derivative satisfies

$$
\frac{f_i'}{f_i}(iy)=\frac{m_i}{iy}+
\sum_{r\ne0}\left(\frac1{iy-r}+\frac1r\right),
$$

and the bracket equals $iy/[r(iy-r)]$. Thus

$$
\left|-y\frac{f_i'(iy)}{f_i(iy)}\right|
\le m_i+y^2\sum_{r\ne0}r^{-2}\le K.
$$

Each gauge meets the original positive bound; the construction does not impose exactly shared or exactly zero gauges, and it does not cover $C_0=0$ or $\alpha=0$. No physical time has been rescaled. For any fixed nominal position $\mu$, a sufficiently large $R$ gives the common displacement $X=R-\mu>0$; both candidates always use the same centre and clock.

## Actual heat denominators and the $R^{-5}$ gap {#sec-appm-remote-noise-asymptotic}

For quintics the finite heat operator is

$$
T_tF=F+tF''+\frac{t^2}{2}F''''.
$$

Write $Q_t=T_tF_m$ and $P_t=T_tF_s$. Heat fixes linear polynomials, so the defining relation gives the exact identity

$$
P_t=Q_t+cz.
$$

Direct expansion is useful because it keeps the denominator estimate honest:

$$
\begin{aligned}
Q_t(z)={}&z^5-6Lz^4+(11L^2+20t)z^3\\
&-(6L^3+72Lt)z^2+(66L^2t+60t^2)z\\
&-12L^3t-72Lt^2.
\end{aligned}
$$

For the finite bank and compact interval $0\le t\le T$, every lower coefficient is bounded. Hence $Q_t(R+\xi_j)/R^5\to1$ uniformly in $j,t$; the same holds for $P_t$. There is therefore an $R_0$ for which both actual denominators have modulus at least $R^5/2$ for all $R>R_0$. This is a statement about the actual heat polynomials; it does not assume that positive heat preserves real-rootedness.

The Wronskian has an exact form:

$$
\begin{aligned}
\operatorname{Wr}(P_t,Q_t)
&=c(Q_t-zQ_t')\\
&=c\bigl[-4z^5+18Lz^4-(22L^2+40t)z^3\\
&\qquad +(6L^3+72Lt)z^2-12L^3t-72Lt^2\bigr].
\end{aligned}
$$

After division by $R^5$, this tends uniformly to $-4c=-L^4$. Since the actual denominators are already bounded away from zero,

$$
R^5\left(\frac{P_t'}{P_t}-\frac{Q_t'}{Q_t}\right)
\longrightarrow -L^4.
$$

Multiplication by $-y$ proves the stated limit for the readings. The finite expansions give the uniform $O(R^{-1})$ remainder. Each individual logarithmic derivative is $5/R+O(R^{-2})$, so $q_s,q_m\to0$. The affine-chart identity

$$
\operatorname{chordal}([u:1],[v:1])
=\frac{|u-v|}{\sqrt{(1+|u|^2)(1+|v|^2)}}
$$

then gives the same leading constant for chordal records.

## Why the exponent five is sharp for a fixed pair {#sec-appm-remote-noise-sharpness}

Let $F,G$ be fixed nonproportional nonzero polynomials of degree at most $n$, both vanishing at zero, and let $A=T_tF$, $B=T_tG$ at a fixed heat time. Finite heat is invertible, preserves degree and leading coefficient, and fixes constants and linear polynomials.

If the degrees differ, then $A'/A-B'/B=(\deg A-\deg B)/z+O(z^{-2})$. Otherwise scale $A$ so that its leading coefficient agrees with that of $B$; this does not change $A'/A$. Put $H=A-B$ and let $k=\deg H<d=\deg A=\deg B$. The difference is nonzero by invertibility and nonproportionality. It cannot be a nonzero constant: inverse heat would then make a scaled difference of $F$ and $G$ equal to that same constant, contradicting their common zero at the origin. Thus $1\le k\le d-1$.

If $b$ is the common leading coefficient and $h$ the leading coefficient of $H$, then

$$
H'B-HB'=(k-d)hb\,z^{k+d-1}+O(z^{k+d-2}),
$$

so

$$
\frac{A'}A-\frac{B'}B
=\frac{(k-d)h}{b}
z^{-(d-k+1)}(1+O(z^{-1})).
$$

The exponent $d-k+1$ is at most $d$, hence at most $n$. Our pair has $d=5$ and $k=1$, so it attains the $R^{-5}$ rate at every fixed heat time. This is optimality for fixed nonproportional pairs. It is not a class-uniform minimax lower bound: centre-dependent sources, gauge calibration and moving families may have different constants or rates.

## A bounded calibrated centre restores a uniform margin {#sec-appm-bounded-noise-margin}

The following is a complete manual derivation. Fix $y>0$, finite $C_0\ge0$, $B\ge0$, and four distinct offsets $\xi_1,\ldots,\xi_4$ with $\operatorname{Im}\xi_j\ge y$. Keep $K=2+C_0y^2$ and $T=y^2/(8192K^2)$. Let $\mathcal S_m$ consist of all nonzero real-rooted real polynomials of degree at most five, origin order exactly $m$, and nonzero-root inverse-square sum at most $C_0$, for $m=1,2$. Roots are counted with multiplicity, and no extra exponential is applied before heat. The reading $q_F=-y(T_tF)'/T_tF$ is invariant under nonzero constant rescaling of the source.

There is a number $\eta_B>0$, depending only on these fixed data, such that every $F_s\in\mathcal S_1$, $F_m\in\mathcal S_2$, $R\in[-B,B]$ and $t\in[0,T]$ satisfy

$$
\max_{1\le j\le4}
|q_{F_s}(R+\xi_j,t)-q_{F_m}(R+\xi_j,t)|\ge\eta_B.
$$

Both records use the same $R,t$; nonvanishing of the actual denominators is proved below. The corresponding maximum chordal distance is at least $\eta_B/37$. This is a rigorously positive but unevaluated variational constant, rather than a supplied numerical tolerance or an algorithm for computing one.

The original physical subclass also requires exact degree, simple remaining roots, multiplicity cap two, a positive gauge bound, a normalized simple tail bound and raw/stripped initial $K$ bounds. It is contained in this comparison class, so all those promises and the entire original physical time window are retained. The proof needs only its degree, real-rootedness, origin order and inverse-square budget. Enlarging the comparison class includes the coalescing-root and degree-drop boundaries; it does not assume that strict gauge or noncoalescence conditions define compact sets.

### Reciprocal roots preserve the origin label {#sec-appm-bounded-noise-compactification}

For $m=1,2$, define

$$
U_m=\left\{u\in\mathbb R^{5-m}:\sum_i u_i^2\le C_0\right\},
\qquad
P_m(u;z)=z^m\prod_{i=1}^{5-m}(1-u_i z).
$$

$U_m$ is a compact closed ball. A coordinate $u_i=0$ represents a root escaping to infinity and contributes the factor one; repeated nonzero coordinates permit nonzero roots to coalesce. At every such boundary, the coefficient of $z^m$ remains one and every lower coefficient remains zero. Thus each limit source is nonzero and has origin order exactly $m$.

Conversely, list the nonzero roots of $F\in\mathcal S_m$ with multiplicity, set $u_i=1/r_i$, and pad with zeros to $5-m$ coordinates. Dividing by the nonzero coefficient of $z^m$ in $F$ gives $P_m(u;z)$. This is therefore an exact parametrization up to nonzero constant scaling. It avoids monic leading-coefficient normalization, which loses compactness when roots escape. The coefficients are polynomial in $u$, hence continuous. The two parametrized classes never contain proportional sources, since their origin orders differ.

### Actual denominators and calibration transport {#sec-appm-bounded-noise-denominators}

List the real roots of $F$ as $r_1,\ldots,r_d$, counting multiplicity, with $d\le5$. For $\operatorname{Im}z\ge y$, differentiating the product gives

$$
\frac{F^{(k)}(z)}{F(z)}
=k!\sum_{|I|=k}\prod_{i\in I}\frac1{z-r_i},
\qquad
\left|\frac{F^{(k)}(z)}{F(z)}\right|
\le\frac{5!}{(5-k)!}y^{-k},\quad0\le k\le5.
$$

For $k>d$ the derivative is zero; repeated roots do not affect this subset-sum identity. Write $H_F=T_tF$ and $a=t/y^2$. Since $K\ge2$, the whole time window has $0\le a\le1/32768$, giving

$$
\left|\frac{H_F}{F}-1\right|
\le E(a):=20a+60a^2
\le\frac{163855}{268435456}<\frac1{1000}.
$$

Real-rootedness makes $F$ nonzero in the upper half-plane. Hence the actual heat denominator $H_F$ is nonzero at every $\operatorname{Im}z\ge y$. Positive heat is not assumed to preserve real-rootedness.

The normalized representatives also have explicit absolute lower bounds. Put $Z=B+\max_j|\xi_j|\ge y$ and write $z=x+ih$. Completing the square for real $u$ gives

$$
|1-uz|^2=|z|^2\left(u-\frac{x}{|z|^2}\right)^2
+\frac{h^2}{|z|^2}.
$$

Each factor therefore has modulus at least $h/|z|$, including when $u=0$. At $z=R+\xi_j$, use $|z|\le Z$ and $h\ge y$ to obtain

$$
\begin{aligned}
|P_1(u;z)|&\ge y^4/Z^3,&
|P_2(v;z)|&\ge y^3/Z,\\
|H_{P_1}(z,t)|&>\frac{999}{1000}\frac{y^4}{Z^3},&
|H_{P_2}(z,t)|&>\frac{999}{1000}\frac{y^3}{Z}.
\end{aligned}
$$

These bounds concern the representatives normalized at their lowest nonzero coefficient. A nonzero constant rescaling scales the denominators accordingly but leaves the logarithmic readings unchanged.

Differentiate the finite heat formula and use the derivative estimates above to get

$$
\begin{aligned}
\left|\frac{H_F'}{H_F}\right|
&\le\frac{5+60a+60a^2}{(1-E(a))y}\le\frac6y,\\
\left|\frac{H_F''}{H_F}\right|
&\le\frac{20+120a}{(1-E(a))y^2}\le\frac{21}{y^2},\\
\left|\frac{H_F'''}{H_F}\right|
&\le\frac{60+120a}{(1-E(a))y^3}\le\frac{61}{y^3}.
\end{aligned}
$$

Each rational expression increases on $0\le a\le1/32768$; substitution at the right endpoint verifies the three constants. Also $\partial_tH_F=H_F''$, so

$$
\begin{aligned}
|q_F|&\le6,\\
|\partial_Rq_F(R+\xi_j,t)|
&=y\left|\frac{H_F''}{H_F}-\left(\frac{H_F'}{H_F}\right)^2\right|
\le\frac{57}{y}<\frac{60}{y},\\
|\partial_tq_F(R+\xi_j,t)|
&=y\left|\frac{H_F'''}{H_F}-\frac{H_F'H_F''}{H_F^2}\right|
\le\frac{187}{y^2}<\frac{200}{y^2}.
\end{aligned}
$$

These bounds hold uniformly for the whole enlarged source class, all real centres and $[0,T]$. Integrating along the real centre and time segments gives

$$
\max_j|q_F(R+\xi_j,t)-q_F(R_0+\xi_j,t_0)|
\le\frac{60|R-R_0|}{y}+\frac{200|t-t_0|}{y^2},
\qquad t,t_0\in[0,T].
$$

This is an explicit calibration transport bound, rather than a numerical evaluation of $\eta_B$.

### Strict positive separation on the whole compact class {#sec-appm-bounded-noise-positive-minimum}

For $t>0$, the preceding [all-centre four-probe proof](appendix-m-quartic-gauge-widths.md#sec-appm-quartic-three-spatial-probes) applies to any four distinct offsets with imaginary parts at least $y$, and to arbitrary nonzero real polynomials of degree at most five sharing the initial origin zero. With nonzero actual denominators and $0<t\le y^2/1024$, equality of their four full complex logarithmic readings at the same centre and time forces proportional sources. Here $T\le y^2/32768<y^2/1024$, the denominators have been proved nonzero, and the different origin orders forbid proportionality. Thus the maximum reading gap is strictly positive at every positive time.

Zero time requires its own argument; strictness does not follow merely by taking a limit. For $P=P_1(u)$ and $Q=P_2(v)$, the Wronskian $W=P'Q-PQ'$ has degree at most eight: the degree-nine leading terms of two quintics cancel. Since $P=z+O(z^2)$ and $Q=z^2+O(z^3)$, we have $W=-z^2+O(z^3)$. Equality of four probe readings at $t=0$ would, by real coefficients, give eight distinct nonreal zeros of $W$, in addition to its double origin zero. This would require degree at least ten, a contradiction.

Now define on the whole compact product

$$
\begin{aligned}
\mathcal X_B&=U_1\times U_2\times[-B,B]\times[0,T],\\
D(u,v,R,t)&=\max_j
|q_{P_1(u)}(R+\xi_j,t)-q_{P_2(v)}(R+\xi_j,t)|,\\
\eta_B&=\min_{\mathcal X_B}D.
\end{aligned}
$$

Coefficient continuity, finite heat and the nonzero actual denominators make $D$ continuous on all of $\mathcal X_B$, including escaped-root and coalescing-root boundaries. The argument above proves $D>0$ pointwise. Compactness makes its minimum attained; a zero minimum would contradict strict positivity at a minimizing point. Hence $\eta_B>0$, with precisely the quantifier order stated at the start of this section.

Since $|q_{P_1}|,|q_{P_2}|\le6$, the earlier affine-chart chordal identity gives pointwise

$$
\frac{|q_{P_1}-q_{P_2}|}{37}
\le\operatorname{chordal}([q_{P_1}:1],[q_{P_2}:1])
\le|q_{P_1}-q_{P_2}|.
$$

Taking the maximum over probes gives a chordal margin at least $\eta_B/37$. Its minimum on the whole compact product lies between $\eta_B/37$ and $\eta_B$. The actual denominator proof has already excluded projective infinities and unresolved base points.

### Noisy classification with a common nominal centre and clock {#sec-appm-bounded-noise-calibration}

Suppose nominal parameters $R_0\in[-B,B]$, $t_0\in[0,T]$ are supplied. The actual parameters also lie in these legal ranges and satisfy $|R-R_0|\le\delta_R$, $|t-t_0|\le\delta_t$. If a full complex affine report $r\in\mathbb C^4$ has maximum error at most $\varepsilon$ relative to the actual source's four readings, its error after transport to the same nominal parameters is at most

$$
e=\varepsilon+\frac{60\delta_R}{y}
+\frac{200\delta_t}{y^2}.
$$

If $e<\eta_B/2$, opposite-label candidates cannot both explain the report. Otherwise their two nominal records would each lie within $e$ of $r$, putting their mutual distance at most $2e<\eta_B$, contrary to uniform separation. The candidates' actual parameters may differ within the calibrated box; the proof transports them to the supplied common nominal pair first.

More precisely, at the fixed nominal parameters define the two compact record sets

$$
A_m=\left\{
\bigl(q_{P_m(u)}(R_0+\xi_j,t_0)\bigr)_{j=1}^4:
u\in U_m\right\}.
$$

Their distance in the maximum norm is at least $\eta_B$, and distances to both sets are attained. For the actual label $m$, $\operatorname{dist}(r,A_m)\le e$, whereas the distance to the other label is at least $\eta_B-e>e$. Choosing the closer set is therefore an unambiguous existence classifier. With exact supplied centre and clock and only chordal report error, the corresponding sufficient error is less than $\eta_B/74$.

This proves robust classification with an unevaluated tolerance, rather than an implemented source-reconstruction or precision-acquisition algorithm. Merely knowing that an unknown centre lies in $[-B,B]$ does not replace a supplied and sufficiently calibrated centre. The minimum above always compares the two sources at the same $R,t$. Taking separate infima over independently unrestricted unknown centres and clocks is a different problem.

## Reading the result with the exact-injectivity theorem {#sec-appm-remote-noise-conclusion}

The logical boundary is precise. Four distinct fixed upper-half-plane probes distinguish the two labels in the original time window whenever exact readings are available and denominators are nonzero. The present pair shows that the distance between those exact records has no positive lower bound over the unbounded centre parameter. Explicitly, put

$$
D_R=\sup_{j,\,0\le t\le T}|q_s(R+\xi_j,t)-q_m(R+\xi_j,t)|,
\qquad M_R=\tfrac12(q_s+q_m).
$$

For the sup norm on the entire record, $\|M_R-q_i\|_\infty=D_R/2\to0$. Thus every fixed absolute error tolerance $\varepsilon>0$ admits a sufficiently large common centre for which the same record $M_R$ lies in the error balls of both opposite labels. No decoder required to be correct for both candidates can guarantee a fixed positive noise tolerance on this class. A finite fixed bank, even supplemented by all times in the original interval, does not change this conclusion.

The bounded-centre result is consistent with this remote obstruction. With the other data fixed, the sets $\mathcal X_B$ are nested as $B$ increases, so $\eta_B$ is nonincreasing. For $C_0>0$, normalize the preceding fixed pair, already satisfying every budget, at its lowest nonzero origin coefficient. Evaluation at $R=B,t=0$ gives

$$
0<\eta_B\le\frac{yL^4}{B^5}(1+O(B^{-1})),
\qquad B\longrightarrow\infty.
$$

Thus $\eta_B\to0$. When $C_0=0$, the parameter balls give only $z,z^2$; at zero time their maximum reading gap is $\max_j y/|B+\xi_j|=O(B^{-1})$, which also tends to zero, without claiming the same quintic $B^{-5}$ bound. The chordal margin tends to zero as well. No lower decay rate for $\eta_B$, sharp minimax exponent in $B$, or effective numerical value has been obtained. The sources in the variational minimum may vary with $B$; fixed-pair optimality cannot be promoted directly to whole-class optimality.

These conclusions retain the physical source, the original clock and every original budget. The bounded-centre result concerns degree-at-most-five real-rooted polynomials with supplied calibration; it does not extend to extra exponential or Gaussian physical sources, unbounded degree or infinite products. The separate mathematical questions about actual $\Xi$ zero simplicity and Hecke, Dedekind, and Artin generalizations remain open. They require their own evidence and are not inferred from this polynomial sampling comparison.
