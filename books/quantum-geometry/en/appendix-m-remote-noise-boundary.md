# Fixed-pair remote noise and the boundary of heat sampling {#sec-appm-remote-noise-boundary}

[The preceding heat-reading comparison](appendix-m-quartic-gauge-widths.md#sec-appm-quartic-three-spatial-probes) separates two questions that are easy to conflate. Four fixed upper-half-plane probes can make the exact quintic reading map injective throughout the original physical time window. Exact injectivity still does not give a positive noise margin when the common centre is unbounded. This appendix gives a fixed counterpair: the sources do not move with the centre, every original budget is retained, and the two readings approach one another at the sharp fixed-pair rate $R^{-5}$.

This is a written proof, not a Lean-verified declaration. It is a limitation theorem for the polynomial heat-sampling model. It does not concern the simplicity of the actual Riemann $\Xi$ function, and it does not turn the preceding exact injectivity result into an open problem.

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

## Reading the result with the exact-injectivity theorem {#sec-appm-remote-noise-conclusion}

The logical boundary is precise. Four distinct fixed upper-half-plane probes distinguish the two labels in the original time window whenever exact readings are available and denominators are nonzero. The present pair shows that the distance between those exact records has no positive lower bound over the unbounded centre parameter. Explicitly, put

$$
D_R=\sup_{j,\,0\le t\le T}|q_s(R+\xi_j,t)-q_m(R+\xi_j,t)|,
\qquad M_R=\tfrac12(q_s+q_m).
$$

For the sup norm on the entire record, $\|M_R-q_i\|_\infty=D_R/2\to0$. Thus every fixed absolute error tolerance $\varepsilon>0$ admits a sufficiently large common centre for which the same record $M_R$ lies in the error balls of both opposite labels. No decoder required to be correct for both candidates can guarantee a fixed positive noise tolerance on this class. A finite fixed bank, even supplemented by all times in the original interval, does not change this conclusion.

This conclusion leaves the physical source, the original clock and every stated budget unchanged. It also leaves open the separate mathematical questions about actual $\Xi$ zero simplicity and Hecke, Dedekind, and Artin generalizations. Those questions require their own evidence and are not inferred from this polynomial sampling obstruction.
