# Fixed-pair remote noise and the boundary of heat sampling {#sec-appm-remote-noise-boundary}

[The preceding heat-reading comparison](appendix-m-quartic-gauge-widths.md#sec-appm-quartic-three-spatial-probes) separates two questions that are easy to conflate. Four fixed upper-half-plane probes can make the exact quintic reading map injective throughout the original physical time window. Exact injectivity still does not give a positive noise margin when the common centre is unbounded. This appendix gives a fixed counterpair: the sources do not move with the centre, every original budget is retained, and the two readings approach one another at the sharp fixed-pair rate $R^{-5}$.

This is a written proof, not a Lean-verified declaration. It is a limitation theorem for the polynomial heat-sampling model. It does not concern the simplicity of the actual Riemann $\Xi$ function, and it does not turn the preceding exact injectivity result into an open problem. In contrast to the remote obstruction, a bounded calibrated centre restores a positive noise margin for the whole source class. Below, a compactification preserving the origin multiplicity proves this and supplies an explicit budget for centre and clock errors. Then, retaining the original simple-root tail promise, a direct Poisson-kernel estimate on a smaller position interval gives an explicit one-quadrature classifier with independently unknown centres and clocks, followed by a scalar ambiguity when the interval is enlarged. The sharp zero-time boundary under the tail promise alone explains a tradeoff between wider position range and smaller noise tolerance; fixed-budget quintics show that ambiguity on a larger region can persist throughout the heat window.

With fixed original budgets and exact quintic degree, the zero-time comparison has its own critical radius. A compact reciprocal-root optimization characterizes it exactly, separates zero noise margin from noiseless ambiguity, and gives a sharp small-budget expansion uniform in the drift cap. This comparison belongs between the tail-only boundary and the sufficient positive-time operating points.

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

## An explicit one-quadrature classifier with coarse position control {#sec-appm-local-quadrature-classifier}

Can the common nominal parameters be dispensed with locally? For the preceding $\mathcal S_m$, retaining the original normalized simple-root tail promise allows a direct comparison of imaginary readings at different positions and clocks. This section gives the complete manual derivation. It restricts the source and position ranges, and does not replace the four-probe theorem on the larger class.

Fix $y>0$, $C_0\ge0$, keeping $K=2+C_0y^2$ and $T=y^2/(8192K^2)$. Let $F\in\mathcal S_m$, with $m=1$ or $2$, and require, when $m=1$,

$$
\sum_{r\ne0}\frac{y^2}{r^2+y^2}\le\frac14.
$$

Roots are still counted with multiplicity. The physical source is this real-rooted polynomial, with no extra exponential applied before heat. Define

$$
H_F(z,t)=F(z)+tF''(z)+\frac{t^2}{2}F''''(z),
\qquad q_F(z,t)=-y\frac{H_F'(z,t)}{H_F(z,t)}.
$$

For every such source and every independently unknown $R\in[-y/2,y/2]$, $t\in[0,T]$, the actual denominator is nonzero, $|q_F|<6$, and

$$
\begin{aligned}
m=1&\Longrightarrow\operatorname{Im}q_F(R+iy,t)<\frac{853}{600},\\
m=2&\Longrightarrow\operatorname{Im}q_F(R+iy,t)>\frac{319}{200}.
\end{aligned}
$$

Thus the threshold $181/120$ classifies an observed imaginary reading below it as simple and above it as double; additive imaginary-reading error less than $13/150$ preserves correctness. Complex additive error of modulus less than the same constant also suffices. The candidates may use different centres and different times, each within the stated intervals. Knowing the height, source class, tail promise and coarse position/time ranges remains an acquisition input. This is not arbitrary unlocalized sampling or position recovery.

### From the actual heat reading to the initial Poisson kernel {#sec-appm-local-quadrature-proof}

The preceding finite-product derivative bounds hold at every real centre. Put $a=t/y^2\le1/32768$ and $U=(H_F-F)/F$. We already have $|U|\le20a+60a^2<1/1000$, so the actual denominator is nonzero. The exact quotient difference is

$$
\frac{H_F'}{H_F}-\frac{F'}F
=\frac{(H_F'-F')/F-(F'/F)U}{1+U}.
$$

Applying the first through fifth derivative bounds separately gives

$$
\begin{aligned}
y\left|\frac{H_F'}{H_F}-\frac{F'}F\right|
&\le\frac{160a+360a^2}{1-20a-60a^2}<\frac1{200},\\
|q_F|&\le\frac{5+60a+60a^2}{1-20a-60a^2}<6.
\end{aligned}
$$

The first strict bound is equivalent to $32020a+72060a^2<1$. Its left side increases and satisfies the inequality at $a=1/32768$. The second bound is checked at the same endpoint. This includes $t=0$. At positive times the finite heat formula is also the actual Gaussian convolution of variance $2t$: expand $F(z+h)$, use zero odd moments and second and fourth moments $2t$, $12t^2$, and note that the degree cap removes higher terms. No stripped function replaces the physical source.

The imaginary part of the initial logarithmic derivative is exactly a sum of positive Poisson kernels:

$$
\operatorname{Im}q_F(R+iy,0)
=\frac{my^2}{R^2+y^2}
+\sum_{r\ne0}\frac{y^2}{(r-R)^2+y^2}.
$$

For any real $r$ and $|R|\le y/2$, completing the square gives

$$
\begin{aligned}
(r-R)^2+y^2-\frac35(r^2+y^2)
&=\frac25\left(r-\frac52R\right)^2
+\frac25y^2-\frac32R^2\\
&\ge\frac{y^2}{40}>0.
\end{aligned}
$$

The translated simple-source tail is therefore at most $5/3$ times the initial tail, and its origin contribution is at most one. For a double source, discard all nonnegative tail terms and keep the origin contribution at least $2/(1+1/4)$. Hence

$$
\begin{aligned}
m=1&:\quad\operatorname{Im}q_F(R+iy,0)\le1+\frac53\frac14=\frac{17}{12},\\
m=2&:\quad\operatorname{Im}q_F(R+iy,0)\ge\frac85.
\end{aligned}
$$

Applying the heat error $1/200$ to each source separately gives $853/600=17/12+1/200$ and $319/200=8/5-1/200$, without a shared centre, shared time or time-transport estimate. The difference is $13/75$, its midpoint is $181/120$, and its half-gap is $13/150$, proving the explicit threshold and additive-noise conclusion.

Since $|q_F|<6$, any opposite-label full complex records, even at different legal positions and times, satisfy

$$
|q_s-q_m|>\frac{13}{75},
\qquad
\operatorname{chordal}([q_s:1],[q_m:1])>\frac{13}{2775}.
$$

The chordal triangle inequality shows that a single projective report with error less than $13/5550$ cannot fit both labels, including a report at infinity. This metric concerns the normalized record $[-yH_F':H_F]$. The chordal set-separation statement does not assert the same uniform error for the raw record $[-H_F':H_F]$ as $y$ varies. The explicit imaginary threshold still applies to the stated scalar additive-error model.

This local result also permits nonzero-root coalescence and degree drops. The original stricter quintic sources, with simple remaining roots, multiplicity cap two, gauge and initial-reading budgets, retain all original conditions and the entire time window as a subclass satisfying the tail promise here. The preceding larger compactified simple-source class did not impose that promise and cannot be assigned this same explicit threshold. The [exact-origin quartic result](appendix-m-quartic-heat-times.md#sec-appm-gap-calibrated-height) and [approximate gauge calibration](appendix-m-canonical-heat-calibration.md) have their own source and acquisition conditions. Here fixed height, degree at most five and a coarse position radius $y/2$ give an explicit gap with independently unknown clocks.

### The exact zero-time acquisition boundary under the tail promise alone {#sec-appm-local-quadrature-sharp-boundary}

Position range can be traded for noise tolerance, but optimality requires a specified class. First retain only nonzero real-rooted polynomials, origin order one or two, and the simple-source tail cap $1/4$; at zero time this subsection imposes no degree, gauge or inverse-square cap. The argument remains a manual derivation. Put

$$
\eta=\sqrt{21},\qquad M=\frac{3+\eta}{6},
\qquad R_*=\frac{\sqrt3-\sqrt{2\eta-7}}2,
\qquad b_*=\sqrt{\eta-4}.
$$

For independently unknown $|R_s|,|R_m|\le by$, the two imaginary-reading classes have a uniform positive gap whenever $0\le b<b_*$. The critical radius is $b_*=0.7632664639271399\ldots$; at $b=b_*$ exact scalar equality already occurs, and the same witness lies in every larger position interval. This is therefore the exact zero-time identifiability radius for the class constrained only by the tail promise.

The key is to maximize the whole tail budget together, rather than sum incompatible individual maxima. Set $y=1$ only while proving the dimensionless inequality, and reflect to take $R\ge0$. The tail cap forces every nonzero root to satisfy $|r|\ge a:=\sqrt3$. For $0\le R\le2/\sqrt3$ and $r\ge a$,

$$
\begin{aligned}
&(1+a^2)(1+(r-R)^2)
 -(1+r^2)(1+(a-R)^2)\\
&\qquad=R(r-a)\bigl[(2a-R)r-(2+Ra)\bigr]\ge0.
\end{aligned}
$$

The last bracket increases with $r$ and is at least $4-2Ra\ge0$ at $r=a$. Reflecting a negative root to the positive axis only increases its translated Poisson term and preserves its initial tail weight. Summing with the actual tail weights gives

$$
\begin{aligned}
\sum_{r\ne0}\frac1{1+(r-R)^2}
&\le\frac{1+a^2}{1+(a-R)^2}
       \sum_{r\ne0}\frac1{1+r^2}\\
&\le\frac1{1+(a-R)^2}.
\end{aligned}
$$

Equality is realized by spending the entire tail budget on one nonzero root $a$. The simple-source imaginary reading is consequently at most

$$
f(R)=\frac1{1+R^2}+\frac1{1+(\sqrt3-R)^2}.
$$

Put $v=(R-\sqrt3/2)^2$ and $V=(2\eta-7)/4$. Direct expansion gives

$$
\begin{aligned}
D&=v^2+\frac v2+\frac{49}{16}>0,
&f(R)&=\frac{2(v+7/4)}D,\\
MD-2(v+7/4)&=M(v-V)^2\ge0.
\end{aligned}
$$

Thus $f\le M$, with equality at $R=R_*$. Squaring the positive radicals gives $0<R_*<1/4<3/4<b_*<4/5<1<2/\sqrt3$, so all required positions lie within the proved tail-comparison range. For a double source, keeping only the origin term gives the lower bound $D_b:=2/(1+b^2)$. When $R_*\le b<b_*$, both closest scalar endpoints $M,D_b$ are attained, so the exact optimal scalar noise half-gap is

$$
\varepsilon_0(b)=\frac12\left(\frac2{1+b^2}-M\right).
$$

For additive errors of magnitude at most $\varepsilon$, the midpoint threshold works when $\varepsilon<\varepsilon_0(b)$. If $\varepsilon\ge\varepsilon_0(b)$, the same midpoint report can come from either endpoint with an allowed error, excluding a correctness guarantee for every scalar decoder. For $0\le b<R_*$ the same half-gap remains sufficient, without an optimality claim.

Restoring the height, take

$$
\begin{aligned}
F_s(z)&=z(z-\sqrt3y),&R_s&=yR_*,\\
F_m(z)&=z^2,&R_m&=yb_*.
\end{aligned}
$$

The simple source attains imaginary part $M$ at $R_s$; since $M(\eta-3)=2$, the double source also attains $M$ at $R_m$. This proves exact ambiguity at the critical radius and beyond, rather than merely failure of a chosen threshold. All initial denominators are nonzero because the roots are real and the height is positive. The full complex readings differ: the double real part is $-Mb_*<0$, whereas the simple real part exceeds $\sqrt3/4-1/4>0$. Indeed $\sqrt3-R_*\in(1,\sqrt3)$, its nonzero-root contribution is at least $\sqrt3/4$, and its origin contribution exceeds $-1/4$.

Both witnesses have degree two. The simple source has inverse-square sum $1/(3y^2)$ and canonical linear drift magnitude $1/(\sqrt3y)$; the double source has neither contribution. Smaller supplied $C_0$ or gauge caps can therefore exclude the witness, and endpoint membership depends on whether those caps are strict or closed. This does not prove optimality for arbitrary fixed original budgets, exact quintic degree or positive heat times.

### The exact quintic boundary under fixed original budgets {#sec-appm-local-quadrature-fixed-budget}

The quadratic comparison leaves a concrete acquisition question: what is the sharp radius when the supplied budgets are fixed and both sources must have exact degree five? Keep the original $y,C_0,\alpha>0$, $K=2+C_0y^2$ and $T=y^2/(8192K^2)$. Require origin order one or two, simple remaining roots, maximum multiplicity two, both inverse-square and strict canonical drift bounds, Gaussian coefficient zero, both initial $K$ bounds and the simple-source tail cap $1/4$. No exponential is applied before heat. This subsection treats only time zero, retaining every source promise without asserting positive-time sharpness. Normalize coordinates, not physical budgets, by

$$
c=C_0y^2>0,\qquad d=\alpha y>0,\qquad x=R/y,\qquad u_i=y/r_i.
$$

Up to a nonzero constant, simple sources have the form $F_u(z)=z\prod_{i=1}^4(1-u_i z/y)$. Direct logarithmic differentiation gives

$$
I_u(x):=\operatorname{Im}q_{F_u}(yx+iy,0)
=\frac1{1+x^2}+\sum_{i=1}^4g_x(u_i),\qquad
 g_x(u)=\frac{u^2}{(1-xu)^2+u^2}.
$$

Every denominator is positive: for $u\ne0$ its second summand is positive, and for $u=0$ the denominator is one. The relevant closed feasible set is

$$
\mathcal U_{c,d}=\left\{u\in\mathbb R^4:
\sum_i u_i^2\le c,\quad
\left|\sum_i u_i\right|\le d,\quad
\sum_i\frac{u_i^2}{1+u_i^2}\le\frac14\right\}.
$$

This set is nonempty and compact. Zero and repeated coordinates are allowed only in this compactification; actual quintics require four distinct nonzero coordinates. The coefficient of $z$ stays one even at the boundary, preserving origin multiplicity. The canonical drift is $a=-\sum_i u_i/y$, with Gaussian coefficient zero; cancellation of the canonical exponentials recovers the same polynomial.

The raw and stripped initial bounds add no missing constraint to the simple-source feasible set. At $iy$, each nonzero-root contribution to the raw reading has modulus $|u|/\sqrt{1+u^2}\le|u|$. After removing the linear gauge, its contribution is $(-u^3+iu^2)/(1+u^2)$, of modulus $u^2/\sqrt{1+u^2}\le u^2$. Hence

$$
|q_{\rm raw}|\le1+2\sqrt c\le2+c=K,\qquad
|q_{\rm stripped}|\le1+c<K.
$$

The first inequality uses Cauchy--Schwarz on four coordinates; the next comparison follows from $(\sqrt c-1)^2\ge0$. Actual simple sources even have strict raw bound: at $c=1$, any nonzero coordinate makes its contribution estimate strict.

Actual simple quintics satisfying strict drift are dense in $\mathcal U_{c,d}$. First contract a nonzero vector by $0<\lambda<1$, making inverse-square and tail bounds strict and giving strict drift since $d>0$. A sufficiently small generic real perturbation makes all coordinates distinct and nonzero while retaining that slack. The zero vector also admits arbitrarily small generic approximants. Taking $\lambda\to1$ and perturbations tending to zero proves density, with the initial bounds established above. A degree-drop or coalescence maximizer thus represents an actual-class supremum, not a substituted physical source.

For double sources write $G_v(z)=z^2\prod_{j=1}^3(1-v_jz/y)$. At independently unknown $|x|\le b$, every actual quintic satisfies

$$
I_{G_v}(x)=\frac2{1+x^2}+\sum_{j=1}^3g_x(v_j)
>D(b):=\frac2{1+b^2}.
$$

The strictness follows from three nonzero coordinates. Taking $v=\epsilon(1,2,3)$ with $\epsilon\downarrow0$ and $x=b$ approaches $D(b)$. These are actual real-rooted quintics with simple remaining roots. Their inverse-square sums and drift tend to zero; their raw and stripped bounds follow from $2+\sum_j|v_j|<2+c$ and $2+\sum_jv_j^2<2+c$ for sufficiently small $\epsilon$. Thus $D(b)$ is exactly the double-class infimum under every original positive budget, and is never attained.

For $0\le b\le1$ define

$$
S_{c,d}(b)=\max_{u\in\mathcal U_{c,d},\,|x|\le b}I_u(x),
\qquad \Delta(b)=D(b)-S_{c,d}(b).
$$

The maximum exists. Write $x=bs$, $|s|\le1$, and use uniform continuity on the fixed compact product $\mathcal U_{c,d}\times[-1,1]\times[0,1]$ to prove continuity in $b$. The simple envelope is nondecreasing, whereas $D$ strictly decreases, so $\Delta$ is continuous and strictly decreasing. The preceding tail bound gives $S_{c,d}(b_*)\le M=D(b_*)$. At $b=1$, every sufficiently small vector $(h,-h,k,-k)$ with distinct positive $h,k$ is feasible, has zero drift and gives $I_u(0)>1=D(1)$. Therefore there is exactly one

$$
\beta(c,d)\in[b_*,1),\qquad \Delta(\beta(c,d))=0.
$$

This is an exact compact characterization; it does not evaluate the intermediate-budget optimization in closed form. Its endpoint meanings differ from those of the unrestricted quadratic comparison:

| Position radius | Exact-quintic scalar acquisition at zero time |
| --- | --- |
| $0\le b<\beta$ | A positive source-uniform noise tolerance exists. |
| $b=\beta$ | Noiseless threshold separation still holds; every positive uniform noise tolerance fails. |
| $b>\beta$ | Two actual original-budget quintics at allowed independent centres have exactly equal scalar readings. |

For $b\le\beta$, put

$$
\theta(b)=\frac{S_{c,d}(b)+D(b)}2,\qquad
\varepsilon_*(b)=\frac{\Delta(b)}2.
$$

Under the closed error bound $|e|\le\varepsilon_*(b)$, every simple report is at most $\theta$, and every double report is strictly greater than $\theta$. Declare a report at or below the threshold simple. This proves classification even at the optimal error endpoint, including $b=\beta$ with zero error. For any larger error allowance, approximate the simple supremum and double infimum by the actual sources just constructed until their gap is less than twice that allowance. Their midpoint is then a possible report from either label. This proves sharpness and the absence of a positive uniform margin at $\beta$; a vanishing compactified gap alone would not prove noiseless ambiguity.

For $\beta<b\le1$, density gives an actual simple reading $s>D(b)$ at an allowed centre, and $s\le M<2$. Choose an actual double source with sufficiently remote nonzero roots that its reading at $x=b$ is below $s$. At $x=0$ its reading exceeds $2>s$. Its denominator is nonzero throughout $[0,b]$, so the intermediate value theorem supplies an allowed double centre with reading exactly $s$. For $b>1$, use any witness with radius in $(\beta,1)$. This establishes exact scalar collision while retaining every budget and degree condition. It asserts no equality of full complex readings.

The generous-budget regime can be evaluated exactly:

$$
\beta(c,d)=b_*\quad\Longleftrightarrow\quad
c\ge\frac13\ \hbox{and}\ d\ge\frac1{\sqrt3}.
$$

Indeed equality in the preceding tail-concentration bound on $0<x\le1$ forces all tail weight onto the single root $r/y=\sqrt3$. The ratio inequality is strict away from that root: its factor $r/y-\sqrt3$ multiplies a strictly positive second factor because $x\le1<2/\sqrt3$. Negative roots give a strictly smaller ratio. At $x=0$ the scalar is at most $5/4<M$. The square identity then forces $x=R_*$; its other symmetric maximizer exceeds one. Thus equality $I_u(x)=M$ requires, up to reflection and permutation, $u=(1/\sqrt3,0,0,0)$. Also $R_*<b_*$. This vector belongs to $\mathcal U_{c,d}$ exactly under the two displayed caps. If either fails, compactness makes $S_{c,d}(b_*)<M$, hence $\beta>b_*$. A strict physical drift cap at equality is respected through density; the compact quadratic extremizer is not an actual quintic collision at $b_*$.

### A sharp small-budget radius uniform in the drift cap {#sec-appm-local-quadrature-small-budget}

The four reciprocal roots give an explicit enclosure uniform over all $d>0$. For $0<c\le1/100$, put

$$
S_0=1+\frac{4c}{4+c},\qquad
B_0=\sqrt{\frac{4-3c}{4+5c}},\qquad
B_1=\sqrt{\frac2{S_0+4c^3}-1}.
$$

Then $B_1\le\beta(c,d)\le B_0$ and $1-c+3c^2/4-6c^3<\beta(c,d)<1-c+3c^2/4$. Balanced signs use all four reciprocal roots, rather than concentrating the budget on one root.

[The adjacent technical page](appendix-m-quintic-acquisition.md) retains the complete proofs and evaluates the cubic radius coefficient at fixed $\kappa=d/\sqrt c=\alpha/\sqrt{C_0}$: it is $13/16,7/8,17/16$ on $0<\kappa<1$, $1\le\kappa<2$, $\kappa\ge2$, respectively. Away from the next excluded threshold, the error is less than $480c^4$. Near the thresholds, a uniform formula retaining norm slack bounds the error by $170c^{7/2}$ and gives a $\sqrt c$ layer below $1$ and a $c$ layer below $2$. These remain manual zero-time proofs; they do not transfer the sharp endpoints or collision witnesses to positive clocks.

### How a positive clock moves the fixed-budget boundary {#sec-appm-local-quadrature-positive-clock}

The sharp zero-time boundary does not transfer directly to positive time: heat converts real gauge drift into a position displacement. The following manual derivation retains the original budgets; it is not Lean verification. Fix $y,\kappa>0$ and set

$$
\begin{aligned}
\epsilon&=\sqrt c,& C_0&=c/y^2,&\alpha&=\kappa\epsilon/y,\\
K&=2+c,&H(c)&=\frac1{8192(2+c)^2},&T&=y^2H(c),\\
\sigma(\kappa)&=\min\{\kappa,\sqrt{12/7}\},&H_*&=1/32768.
\end{aligned}
$$

These budgets stay fixed within each experiment. Sources remain real-rooted exact quintics of origin order one or two, with simple remaining roots, zero canonical Gaussian coefficient, $|a|<\alpha$, nonorigin inverse-square sum at most $C_0$, both raw and stripped initial reading moduli at most $K$, and the simple-class tail cap $1/4$. No exponential is applied before heat. The scalar of the same physical source is

$$
I_F(x,h)=\operatorname{Im}\left[-y\frac{(T_{y^2h}F)'(y(x+i))}{(T_{y^2h}F)(y(x+i))}\right],\qquad
|x|\le b,\quad 0\le h\le H(c).
$$

Centres and clocks may be independently unknown for the two candidates. For every fixed $\kappa>0$, finite constants $M_\kappa,c_\kappa>0$ exist such that, for $0<c<c_\kappa$, a unique critical robust radius $\beta_{\rm heat}\in(0,1)$ satisfies

$$
\begin{aligned}
\left|\beta_{\rm heat}-\left(\sqrt{1-2H(c)}-2H(c)\sigma(\kappa)\sqrt c\right)\right|&\le M_\kappa c,\\
\beta_{\rm heat}&=\sqrt{1-2H_*}-\frac{\sigma(\kappa)}{16384}\sqrt c+O_\kappa(c).
\end{aligned}
$$

Below it there is a positive source-uniform additive scalar tolerance. At the critical radius noiseless classification still succeeds, while every positive uniform tolerance fails. Above it two actual quintics satisfying every original budget have identical scalars. Thus the admissible noiseless radius interval is closed at the critical point; positive uniform noise tolerance requires a strictly smaller radius. If both candidates use the known fixed clock $h=H(c)$, their own critical radius has the same expansion and endpoint classification; equality of the two exact radii is not asserted.

**Compactification retaining the original reading.** Write $\zeta=z/y$ and use reciprocal-root coordinates

$$
P_m(\zeta)=\zeta^m\prod_{i=1}^{5-m}(1-\epsilon v_i\zeta),\qquad
p_2=\sum_i v_i^2\le1,\quad s=\sum_i v_i,\quad |s|\le\kappa.
$$

The lowest origin coefficient stays one; zero and repeated coordinates occur only in the compactification. Actual reciprocal roots are $\epsilon v_i/y$ and the drift is $-\epsilon s/y$. For $c<1/4$ the simple tail is at most $c$. At the initial point, put $u=\epsilon v$; then

$$
q_m(i,0)=A(u)+iB_m(u),\qquad
A(u)=\sum_i\frac{u_i}{1+u_i^2},\quad B_m(u)=m+\sum_i\frac{u_i^2}{1+u_i^2}.
$$

Stripping subtracts the real number $\sum_i u_i$; each nonorigin term has modulus $u_i^2/\sqrt{1+u_i^2}$, so the total modulus is at most $m+c\le2+c$. The simple raw modulus is at most $1+2\sqrt c\le2+c$. Thus the exact compact parameter sets are

$$
\begin{aligned}
U&=\{v\in\mathbb R^4:p_2\le1,\ |s|\le\kappa\},\\
V_c&=\{v\in\mathbb R^3:p_2\le1,\ |s|\le\kappa,\ A(\epsilon v)^2+B_2(\epsilon v)^2\le(2+c)^2\}.
\end{aligned}
$$

The double-class raw modulus constraint cannot be dropped. Uniformly on the unit ball,

$$
A(\epsilon v)^2+B_2(\epsilon v)^2=4+c(4p_2+s^2)+r,\qquad |r|\le9c^2.
$$

Indeed, $|A-\epsilon s|\le\epsilon^3$ and $|A|+\epsilon|s|\le2\sqrt3\epsilon$. With $q=B_2-2$, we have $0\le cp_2-q\le c^2$ and $q^2\le c^2$; the two squared-term errors are respectively less than $4c^2$ and at most $5c^2$. Since $p_2\ge s^2/3$, feasible vectors obey $7s^2/3\le4+10c$. Conversely set $s_c=(1-2c)\sigma(\kappa)$ and take all three coordinates equal to $s_c/3$. Its squared norm is at most $4/7$, and its raw squared modulus is at most $4+4c-7c^2+16c^3<(2+c)^2$ for $0<c<1/2$. Including reflection gives

$$
\sigma(\kappa)-3c\le\max_{v\in V_c}|s|\le\sigma(\kappa)+2c.
$$

This produces $\sqrt{12/7}$; retaining only the norm budget would incorrectly give $\sqrt3$.

For sufficiently small $c>0$, the support can also be evaluated exactly. Put $R_c(v)=A(\epsilon v)^2+B_2(\epsilon v)^2$ and $\bar v=(s/3,s/3,s/3)$. Even analyticity strengthens the expansion above to a uniform $C^2$ remainder $O(c^2)$; for $\sum_iw_i=0$, it gives $w^T\nabla^2R_c\,w=8c\|w\|^2+O(c^2)\|w\|^2\ge4c\|w\|^2$. Permutation symmetry makes the gradient at $\bar v$ parallel to $(1,1,1)$. Integrating along the fixed-sum segment inside the unit ball gives $R_c(v)\ge R_c(\bar v)+2c\|v-\bar v\|^2$. Averaging therefore preserves the raw budget and drift, and improves the norm. With $t=\epsilon s/3$, direct calculation gives

$$
\begin{aligned}
R_c(\bar v)&=\frac{4+25t^2}{1+t^2}=4+\frac{21t^2}{1+t^2},\\
\sigma_c&=3\sqrt{\frac{4+c}{21-4c-c^2}},&
\max_{v\in V_c}|s|&=\min\{\kappa,\sigma_c\}.
\end{aligned}
$$

Indeed the raw budget is equivalent to $(21-4c-c^2)t^2\le c(4+c)$. For $c<1/4$, the denominator is positive and $\sigma_c<\sqrt3$, so the diagonal norm constraint holds automatically. Averaging proves the support upper bound; the diagonal vector at every permitted sum proves the reverse inclusion. Moreover $\sigma_c=\sqrt{12/7}(1+37c/168+O(c^2))$; the earlier explicit coarse bounds remain valid.

Actual exact quintics are dense in both compact sets: contract the vector, then perturb to distinct nonzero coordinates, obtaining strict drift and norm slack. For $V_c$ the raw modulus must also improve. Put $\mathcal R(u)=A(u)^2+B_2(u)^2$; its even analyticity gives uniformly

$$
\frac d{d\lambda}\mathcal R(\lambda u)
=2\lambda\left(4\|u\|^2+\left(\sum_i u_i\right)^2\right)+O(\lambda^3\|u\|^4)>0,
\qquad 0<\lambda\le1,\quad 0<\|u\|\ll1.
$$

The leading term is at least $8\lambda\|u\|^2$ and uniformly dominates the remainder. Contraction therefore gives strict raw slack; the zero vector already has it. A sufficiently small generic perturbation preserves all constraints, including the stripped and simple-tail bounds proved above. This proves physical density without assuming a general raw constraint is star shaped.

**Heat converts drift into centre displacement.** For a real-rooted source of degree at most five, product differentiation gives $|P^{(k)}/P|\le5!/(5-k)!$ on $\operatorname{Im}\zeta\ge1$. Hence, for $0\le h\le H_*$,

$$
\left|\frac{T_hP}{P}-1\right|\le20h+60h^2<\frac1{1000},\qquad
T_h(\zeta f)=\zeta T_hf+2h(T_hf)'.
$$

All actual denominators are nonzero; positive heat is not assumed to preserve real-rootedness. Put $q_m^0=-(T_h\zeta^m)'/(T_h\zeta^m)$ and $j_m=\operatorname{Im}q_m^0(x+i,h)$. From $P_m=\zeta^m-\epsilon s\zeta^{m+1}+O(c)$ and the commutator above,

$$
\begin{aligned}
q_{P_m}(\zeta,h)&=q_m^0(\zeta,h)+\epsilon s\left[1-2h(q_m^0)'(\zeta,h)\right]+O(c),\\
I_{P_m}(x,h)&=j_m(x,h)-2h\epsilon s\,\partial_xj_m(x,h)+O(c)\\
&=j_m(x-2h\epsilon s,h)+O(c).
\end{aligned}
$$

On bounded centre intervals these remainders, including the needed centre and time derivatives, are uniform: finite polynomial heat, compactness and the denominator bound supply analytic Taylor estimates. The real first-order offset disappears on taking the imaginary part, while its heat-induced displacement remains. Direct calculation gives

$$
\begin{aligned}
j_1(x,h)&=\frac1{1+x^2},&
j_2(x,h)&=\frac{2(x^2+1-2h)}{(x^2-1+2h)^2+4x^2},\\
b_0(h)&=\sqrt{1-2h},&j_2(b_0(h),h)&=1,\qquad
\partial_xj_2(b_0(h),h)=-\frac1{b_0(h)}.
\end{aligned}
$$

**Endpoint localization and the robust threshold.** Let $S_c(b)$ be the maximum scalar over $U$, $|x|\le b$, $0\le h\le H(c)$, and $D_c(b)$ the corresponding minimum over $V_c$. Compactness, continuity and physical density identify these with the physical supremum and infimum. Substituting $x=br$, $|r|\le1$, proves continuity in $b$; $S_c$ is nondecreasing and $D_c$ nonincreasing. Near one, $S_c(b)=1+O_\kappa(c)$: the zero vector gives one, while $j_1\le1-a x^2$ and its first-order perturbation is bounded by $C\epsilon|x|$. Completing the square proves the upper bound and places a maximizing centre at $O(\epsilon)$.

The double minimum occurs exactly at $x=\pm b,h=H(c)$. To justify this, the zero-time baseline $2/(1+x^2)$ has a fixed strict gap between $|x|\le9/10$ and outer endpoints near one; it persists throughout $[0,H_*]$ and under the uniform small-$c$ perturbation. Derivative signs on the outer strip follow directly from these polynomials:

$$
\begin{aligned}
\mathcal D&=(x^2-1+2h)^2+4x^2,\\
N_x&=(1+x^2)^2+4h(1-x^2)-12h^2,&\partial_xj_2&=-4xN_x/\mathcal D^2,\\
N_h&=3x^4+2x^2-1+4h(x^2+1)-4h^2,&\partial_hj_2&=-4N_h/\mathcal D^2.
\end{aligned}
$$

On $9/10\le|x|\le11/10$, $0\le h\le H_*$, both $N_x,N_h>0$: the perturbation in the first is less than $1/1000$ in absolute value, while $(1+x^2)^2\ge1$; the heat-free part of the second exceeds two. The denominator has positive lower and finite upper bounds there, so both negative derivatives have uniform strict margins, preserved by the actual sources in $C^1$. Moving outwards in position and forwards in time reduces the reading. Reflecting all reciprocal roots reflects the centre, so the two endpoint envelopes agree. Thus

$$
D_c(b)=\min_{v\in V_c}I_{P_2}(b,H(c)),\qquad
D_c(\beta_{\rm heat})=S_c(\beta_{\rm heat}).
$$

Each function in the first minimum has a negative $b$ derivative uniformly bounded away from zero. Using a minimizing vector at the smaller endpoint and integrating proves that $D_c$, hence $D_c-S_c$, is locally strictly decreasing. The gap is positive at radius zero and negative at $b=1$, since $H(c)\to H_*>0$, $j_2(1,H(c))<1$ and $S_c(1)\ge1$. Uniform baseline estimates confine every zero to a small neighbourhood of $b_0(H(c))$. Continuity and strict decrease give exactly one zero; global monotonicity makes the gap positive below it and negative above it.

Half the positive gap is the midpoint threshold tolerance. At the critical point physical density supplies opposite-label records arbitrarily close together, whose midpoint defeats every positive uniform tolerance. Above it, density supplies an actual simple reading $s_0<2$ and a smaller actual double endpoint reading. At centre zero the same double source and clock give $2+O(\epsilon)>s_0$; nonzero denominators and the intermediate value theorem yield an exact scalar collision. Larger radii reuse a witness just above the threshold. The same proof works with both clocks fixed at $H(c)$: the simple-envelope bound $1+O(c)$ and centre-zero comparison still hold.

**An exact double envelope unattained by physical sources.** Choose a fixed small closed neighbourhood $J\subset(9/10,11/10)$ of the limiting radius $b_0(H_*)$; it contains the critical radius for sufficiently small $c$. The following statements are uniform for $b\in J$. Put $H=H(c)$, $z=b+i$, $Q_j=T_Hz^j$, $A_0=Q_3/Q_2$ and $B_0=Q_4/Q_2$; primes denote $z$ derivatives. With $e_2=(s^2-p_2)/2$, $e_3=v_1v_2v_3$, the exact identity $T_HP_2=Q_2-\epsilon sQ_3+ce_2Q_4-\epsilon^3e_3Q_5$ gives this logarithmic-derivative expansion:

$$
\begin{aligned}
F_{c,b}(v)&:=I_{P_2}(b,H)=j_2(b,H)+\epsilon s\ell+c(ap_2+ds^2)+O_{C^2}(\epsilon^3),\\
\ell&=\operatorname{Im}A_0'=-2H\partial_xj_2,&
d&=\tfrac12\operatorname{Im}[(A_0^2)'-B_0'],\\
B_0&=z^2+10H-\frac{8H^2}{z^2+2H},&
a&=\tfrac12\operatorname{Im}B_0'=1+8H^2\operatorname{Im}\frac z{(z^2+2H)^2}>\frac{99}{100}.
\end{aligned}
$$

The remainder includes two derivatives in $v$: finite heat polynomials and the nonzero denominator are analytic on a fixed compact neighbourhood, so parameter Taylor estimates and these derivatives are uniform. The last bound uses $|z|<3/2$ and $|z^2+2H|\ge1-2H$, giving $a\ge1-12H_*^2/(1-2H_*)^2>99/100$. In fixed-sum directions the second derivatives of the $s,s^2$ terms vanish, so $w^T\nabla^2F_{c,b}\,w=2ca\|w\|^2+O(c^{3/2})\|w\|^2\ge c\|w\|^2$. Symmetry and integration along the same fixed-sum segment therefore give the strict variance bound

$$
F_{c,b}(v)\ge F_{c,b}(\bar v)+\frac c2\|v-\bar v\|^2.
$$

The averaged vector remains feasible, so every compact minimizer is diagonal. Put $g(s)=F_{c,b}(s/3,s/3,s/3)$; then $g'(s)=\epsilon\ell(b,H)+O(c)$ uniformly for $|s|\le\sqrt3$. Since $H(c)\ge H_*/2>0$, the strict spatial derivative sign gives a uniform positive lower bound for $\ell$. Sufficiently small $c$ makes $g'>0$; its retained $O(c)$ term cannot be ignored. The unique right-endpoint compact vector and the entire local double envelope are consequently

$$
\begin{aligned}
s_*&=-\min\{\kappa,\sigma_c\},&t_*&=\epsilon s_*/3,&v_*&=(s_*/3,s_*/3,s_*/3),\\
W_t&=Q_2-3tQ_3+3t^2Q_4-t^3Q_5,&
D_c(b)&=\operatorname{Im}\left[-\frac{W_{t_*}'(b+i,H)}{W_{t_*}(b+i,H)}\right].
\end{aligned}
$$

Here $Q_j(z,H)=T_Hz^j$; the unique left-endpoint vector is $-v_*$. Since $\kappa>0$, we have $t_*\ne0$, and $z^2(1-t_*z)^3$ has a triple nonorigin root, excluded by the physical simple-root promise. Every actual double vector is non-diagonal, making the variance bound strict. Endpoint and clock localization thus put every one of its allowed readings strictly above $D_c(b)$. First contract $v_*$ to $\lambda v_*$, $\lambda<1$; the exact raw formula supplies strict slack. Add a sufficiently small $(\delta,0,-\delta)$ to make the coordinates distinct and nonzero. As $\lambda\uparrow1,\delta\to0$, all budgets hold and actual endpoint readings tend to $D_c(b)$. It is the true physical infimum, but is unattained.

At $b=\beta_{\rm heat}$ put $\Theta=S_c(b)=D_c(b)$. Every actual simple scalar is at most $\Theta$; every actual double scalar is strictly greater than $\Theta$. Declaring reports at or below $\Theta$ simple therefore classifies exactly, without deciding whether the simple supremum is attained. Physical approximation in both classes still defeats every positive uniform error allowance. No positive margin or closed-form algorithm for the threshold is asserted. The known fixed-clock variant must use its own simple envelope and critical radius; the double proof is unchanged. Optimizer selection requires sufficiently small budgets, rather than every $c<1/4$. It is not uniform as the clock cutoff tends to zero, since $\ell=0$ at zero time.

**Leading displacement.** Write $H=H(c)$ and $b_0=b_0(H)$. Nearby, $\ell(b,H)=-2H\partial_xj_2(b,H)>0$; the drift-support bound and heat expansion give

$$
\begin{aligned}
D_c(b)&=j_2(b,H)-\epsilon\sigma(\kappa)\ell(b,H)+O_\kappa(c),\\
0&=-\frac{\beta_{\rm heat}-b_0}{b_0}-\frac{2H\epsilon\sigma(\kappa)}{b_0}+O_\kappa(c).
\end{aligned}
$$

For the first line use the support upper bound for a lower estimate, and the feasible reflected equal-coordinate vector above for an upper estimate. The threshold equation first gives $\beta_{\rm heat}=b_0+O_\kappa(\epsilon)$; Taylor expansion at $b_0$ then gives the second line. Multiplication by $b_0$ proves the radius estimate, and $H(c)=H_*+O(c)$ gives its alternative expansion. The fixed-clock problem has the same calculation.

The constants $M_\kappa,c_\kappa$ are existential and unevaluated. The local exact double envelope does not evaluate the simple envelope or the complete positive-time minimax curve, and it does not replace the earlier explicit zero-time estimates. Collisions concern the scalar only, not equality of full complex readings, actual $\Xi$ simplicity or other arithmetic generalizations. The following two positive-time operating points retain their explicit noise constants.

### A wider position interval throughout the original heat window {#sec-appm-local-quadrature-wider-window}

Now restore degree at most five, the original inverse-square budget and the original $K,T$, without changing any physical parameter. The actual denominator bound, $|q_F|<6$ and heat error $1/200$ hold at every real centre. For independently unknown $|R_s|,|R_m|\le3y/4$ and $t_s,t_m\in[0,T]$, the initial simple reading is at most $M<253/200$ and the initial double reading is at least $32/25$. Applying the heat error separately gives

$$
\begin{aligned}
\operatorname{Im}q_s(R_s+iy,t_s)
&<M+\frac1{200}<\frac{127}{100},\\
\operatorname{Im}q_m(R_m+iy,t_m)
&>\frac{32}{25}-\frac1{200}=\frac{51}{40}.
\end{aligned}
$$

The threshold $509/400$ therefore tolerates additive imaginary-reading error less than $1/400$; complex additive error of modulus less than the same constant also suffices. Full complex records have distance greater than $1/200$ and normalized chordal distance greater than $1/7400$, so chordal report error less than $1/14800$ cannot fit both classes. The metric still concerns $[-yH_F':H_F]$, rather than the raw record uniformly over changing $y$.

The two operating points address different acquisition requirements:

| Coarse position range | Imaginary threshold | Allowed additive imaginary error |
| --- | --- | --- |
| $\lvert R\rvert\le y/2$ | $181/120$ | $<13/150$ |
| $\lvert R\rvert\le3y/4$ | $509/400$ | $<1/400$ |

The wider position range consumes the guaranteed noise gap; it cannot be combined with the earlier larger noise tolerance. Both operating points allow independently unknown clocks, cover the whole original heat window, and retain stricter degree, nonzero-root simplicity, multiplicity, gauge, raw and stripped initial-reading budgets by restriction.

More generally, put

$$
\begin{aligned}
h_K&=\frac1{8192K^2},&
\delta_K&=\frac{160h_K+360h_K^2}{1-20h_K-60h_K^2},\\
\varepsilon_K(b)&=\frac12\left(\frac2{1+b^2}-M\right)-\delta_K.
\end{aligned}
$$

For $0\le b\le2/\sqrt3$, whenever $\varepsilon_K(b)>0$, the midpoint of $M$ and $2/(1+b^2)$ tolerates error less than $\varepsilon_K(b)$. This is an explicit perturbative sufficient bound, not an exact positive-time minimax curve. Replacing $h_K$ by a normalized time cutoff tending to zero makes the sufficient bound approach the zero-time half-gap; $\delta_K$ itself stays fixed when $K$ is fixed.

### Enlarging the interval can make the imaginary readings identical {#sec-appm-local-quadrature-obstruction}

The radius $y/2$ is sufficient, with no optimality claim. However, the position restriction cannot simply be deleted. Take $F_s(z)=z$ and $F_m(z)=z^2$. When $C_0=0$, $K=2$, for any

$$
0<t\le\frac{y^2}{32768},
\qquad R_s=0,
\qquad R_m=y\sqrt{1-2t/y^2}\in(0,y),
$$

the actual heat polynomials are $z$ and $z^2+2t$. The simple reading at $iy$ is $i$, while $R_m^2+2t=y^2$ gives the double reading

$$
-\frac{2y(R_m+iy)}{(R_m+iy)^2+2t}
=i-\frac{y}{R_m}.
$$

Both imaginary parts are exactly one, the denominators are nonzero, and the zero-tail, zero-gauge and original clock budgets hold. Their full complex readings differ. This obstructs label classification from one imaginary component throughout $|R|\le y$, not full-complex or four-probe identifiability.

The same phenomenon has exact quintic instances retaining all positive budgets. Fix $y,C_0,\alpha>0$ and any one $0<t\le T$, and take

$$
F_{s,L}(z)=z\prod_{k=1}^4\left(1-\frac{z}{kL}\right),
\qquad
F_{m,L}(z)=z^2\prod_{k=1}^3\left(1-\frac{z}{kL}\right).
$$

The remaining roots are positive and simple, the origin orders are one and two, and both degrees are five. Their reciprocal and inverse-square sums are

$$
\begin{aligned}
\sum_s r^{-1}&=\frac{25}{12L},&\sum_m r^{-1}&=\frac{11}{6L},\\
\sum_s r^{-2}&=\frac{205}{144L^2},&\sum_m r^{-2}&=\frac{49}{36L^2}.
\end{aligned}
$$

Choose

$$
L>\max\left\{
\sqrt{\frac{205}{144C_0}},\;\sqrt{\frac{205}{36}}\,y,\;
\frac{25}{12\alpha},\;\frac{25}{12C_0y}
\right\}.
$$

This ensures both inverse-square budgets and the simple-tail condition. The canonical coefficients are $a_i=-\sum_i r^{-1}$, $b_i=0$; the exponentials cancel exactly to leave the same physical polynomials, with $|a_i|<\alpha$. The raw readings satisfy $|q_i(iy,0)|\le m_i+y\sum_i r^{-1}<K$. The stripped reading still uses the corrected summand $iy/[r(iy-r)]$, giving $m_i+y^2\sum_i r^{-2}\le K$. Thus the raw and stripped initial bounds, gauges, degrees, multiplicities, tail and entire physical time window are retained. Neither time nor height is rescaled.

As $L\to\infty$, the coefficients converge to those of $z$ and $z^2$. Finite heat and its derivative are continuous at the required endpoints, whose limiting denominators are nonzero. With $a=t/y^2>0$,

$$
\begin{aligned}
\operatorname{Im}q_{F_{s,L}}(iy,t)&\longrightarrow1,\\
\operatorname{Im}q_{F_{m,L}}(iy,t)&\longrightarrow\frac2{1-2a}>2,\\
\operatorname{Im}q_{F_{m,L}}(y+iy,t)&\longrightarrow\frac{1-a}{1+a^2}<1.
\end{aligned}
$$

For this fixed positive time, the strict inequalities supply an $L_0(t,y)$ such that, once $L$ exceeds it and the preceding budget bound, the simple reading at centre zero lies strictly between the two double-source endpoint imaginary readings. The actual denominator bound holds at every real centre, so $R\mapsto\operatorname{Im}q_{F_{m,L}}(R+iy,t)$ is continuous on $[0,y]$. The intermediate value theorem supplies $R_L\in(0,y)$ with

$$
\operatorname{Im}q_{F_{m,L}}(R_L+iy,t)
=\operatorname{Im}q_{F_{s,L}}(iy,t).
$$

This is exact scalar ambiguity at the same positive physical time and different unknown centres. The continuity threshold $L_0$ is existential, not an evaluated time-uniform bound. The source pair may depend on the fixed $t$; no single pair is claimed to work at all times simultaneously. Monic rescaling leaves roots and readings unchanged. This counterexample likewise makes no claim of equality of the full complex readings.

### A single quintic pair with nearer ambiguity throughout the heat window {#sec-appm-local-quadrature-fixed-quintics}

The radius-$y$ witness under arbitrary positive budgets and a nearer time-uniform witness under particular fixed budgets have different quantifiers. For the latter, fix

$$
C_0=\frac1{y^2},\qquad \alpha=\frac1y,\qquad
K=3,\qquad T=\frac{y^2}{73728},\qquad L=10000y,
$$

and choose these two physical sources once:

$$
\begin{aligned}
F_s(z)&=z\left(1-\frac{4z}{7y}\right)
          \prod_{k=1}^3\left(1-\frac z{kL}\right),\\
F_m(z)&=z^2\prod_{k=1}^3\left(1-\frac z{kL}\right).
\end{aligned}
$$

Both have exact degree five, origin orders one and two, positive simple remaining roots, and maximum multiplicity two. Their dimensionless inverse-square sums and canonical drifts are

$$
\begin{aligned}
y^2\sum_s r^{-2}&=\frac{16}{49}+\frac{49}{36\cdot10^8}<1,
&y^2\sum_m r^{-2}&=\frac{49}{36\cdot10^8}<1,\\
y|a_s|&=\frac47+\frac{11}{60000}<1,
&y|a_m|&=\frac{11}{60000}<1.
\end{aligned}
$$

The normalized simple tail is at most $16/65+49/(36\cdot10^8)<1/4$. With $b_i=0$, the canonical exponentials cancel exactly, leaving these same physical polynomials. The raw initial readings are bounded by $m_i+y\sum_i r^{-1}<3$, and the stripped initial readings by $m_i+y^2\sum_i r^{-2}<3$. Thus every fixed original budget holds.

At the fixed simple centre $R_s=y/8$, discard the positive remote-root tails to obtain

$$
\operatorname{Im}q_s(y/8+iy,0)
\ge\frac{64}{65}+\frac{64}{233}
=\frac{19072}{15145}>\frac{251}{200}.
$$

The heat error and wider-position upper bound give $5/4<\operatorname{Im}q_s(y/8+iy,t)<127/100$ for every $t\in[0,T]$. At centre zero the heated double reading exceeds $399/200$, whereas at centre $4y/5$ its initial reading satisfies

$$
\operatorname{Im}q_m(4y/5+iy,0)
\le\frac{50}{41}+\frac3{(10000-4/5)^2}
<\frac{249}{200}.
$$

The latter heated reading is therefore below $5/4$. The actual denominator is nonzero at every intermediate centre. By the intermediate value theorem, for every common $t\in[0,T]$ there exists

$$
R_m(t)\in(0,4y/5),\qquad
\operatorname{Im}q_m(R_m(t)+iy,t)
=\operatorname{Im}q_s(y/8+iy,t).
$$

The same exact-quintic pair works throughout its entire original time window, without choosing new sources as $t$ changes or shortening the window. This neither requires nor asserts a continuous choice of $R_m(t)$, full complex equality, or optimality of radius $4y/5$ or the critical $b_*y$ under arbitrary smaller fixed $C_0,\alpha$. It preserves the preceding radius-$y$ witness under every positive budget and shows that degree loss is not the sole reason scalar ambiguity appears on larger regions.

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

For fixed positive original budgets and exact quintics, the separate radius $\beta(c,d)y$ is characterized at zero time: robust scalar separation holds below it, noiseless separation survives at it, and exact scalar ambiguity occurs above it. The generous-cap criterion and the uniform small-budget enclosure evaluate specified regimes of this optimization. They do not evaluate every intermediate cap or establish positive-time sharpness.

The bounded-centre and local heat-classification results retain the physical source, the original clock and every original budget. The general bounded-centre result needs supplied calibration. The explicit local one-quadrature result permits independently unknown centres and clocks, with the additional simple-tail promise and coarse position range. Both concern real-rooted polynomials of degree at most five; neither extends to extra exponential or Gaussian physical sources, unbounded degree or infinite products. The zero-time sharp boundary under the tail promise alone has no polynomial degree cap, but supplies no optimality claim for arbitrary fixed original budgets or positive times. The separate mathematical questions about actual $\Xi$ zero simplicity and Hecke, Dedekind, and Artin generalizations remain open. They require their own evidence and are not inferred from this polynomial sampling comparison.
