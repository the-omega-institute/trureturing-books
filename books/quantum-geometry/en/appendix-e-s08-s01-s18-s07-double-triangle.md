# E.8.1.18.7 Can the critical double-triangle book approach faster than cubically? {#sec-appe-round-k4-double-triangle}

**Manual derivation with an integer interval certificate.** The physical eight-page book specified below attains the pinned height at the critical defect $e_b$ at exactly three shared endpoints. In a fixed neighborhood of its normalized centers, every book of exact defect $e<e_b$ sufficiently close to $e_b$ has height gap $G\ge c\tau^3$ for some $c>0$, where $\tau=\cos e-\cos e_b$. Shifting six pages gives an exact-defect family with the same limit and $G\sim(\mu A/2)\tau^3$ for the explicit amplitude $A=8192$ below. Thus the sharp order at these limiting centers is cubic. The existence of a supercubic family approaching other eight-page limits remains open.

Write $k=\cos e$, $K=\cos(e/2)$, $H=\sin(e/2)$ and $u=\cos r(e)$. Put $j=u/K$ and $h=\sqrt{1-j^2}$, so $u=1-2j^2$. A subscript $b$ indicates evaluation at $e_b$. For four unit centers $P,Q,S,T$ on a page, let $F_i(W)$ be the largest common lower bound on the five cosines $y\cdot P,y\cdot WQ,z\cdot S,z\cdot WT,y\cdot z$ with unit private quaternions $y,z$. The height and gap of the book are

$$
 B(W)=\min\{\operatorname{Re}W,F_1(W),\ldots,F_8(W)\},
 \qquad G=\max_{|W|=1} B(W)-u.
$$

## Which shared endpoints maximize the critical book?

In the imaginary quaternion basis $(x,e_y,e_z)$ with $xe_y=e_z$, use the two planes with ordered orthonormal bases $(x,e_y)$ and $(x,r_P)$, where $r_P=(610e_y+793e_z)/\sqrt{610^2+793^2}$. In the first three rows take $r=e_y$, and in the last five take $r=r_P$. Unit-normalize the axis seed to $(c,s)$ and the roll seed to $(d,l)$ in each row, then set

$$
 a=cx+sr,\qquad b=d(-sx+cr)+l(x\times r),
 \qquad I=-a,\quad I'=b,\quad N=II'.
$$

| Page | Axis seed | Roll seed |
| --- | --- | --- |
| 1 | $(132,991)$ | $(81,-997)$ |
| 2 | $(-1,0)$ | $(-733,-681)$ |
| 3 | $(132,-991)$ | $(-81,997)$ |
| 4 | $(1,0)$ | $(-733,-681)$ |
| 5 | $(-132,991)$ | $(81,-997)$ |
| 6 | $(-132,-991)$ | $(81,-997)$ |
| 7 | $(1,0)$ | $(586,-810)$ |
| 8 | $(-1,0)$ | $(1000,-29)$ |

The first and second triples are positive circuits in their respective planes. Here a positive circuit is a minimal set of axes with a linear relation having strictly positive coefficients. At criticality take $U=h_b I+j_b I'$ and $V=-h_b I+j_b I'$ and use $P,Q=K_b\pm H_bU$ and $S,T=-K_b\pm H_bV$. The critical height $u_b$ is the root of $2u_b^3-5u_b^2-2u_b+1=0$ in $(0.300896,0.300897)$, with $K_b=H_bj_b$. The two within-pair face cosines are $K_b^2-H_b^2=k_b$. The other two are $-K_b^2+H_b^2 U\cdot V=k_b$ since $U\cdot V=-u_b$. Unit spokes and rim gains $QP^{-1},PS^{-1},ST^{-1}$ realize these centers. At $W=1$ the opposed means bound each private height by $u_b$, reached at $y=j_b+h_bN,\ z=-j_b+h_bN$. [Page gains and the pinned fit](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

Write $W=\exp(vt)$ with $|t|=1$ and $0\le v\le\pi$. For $0<v\le v_0=2\arcsin(1/3)$ the weighted two-column test excludes height $u_b$ on at least one page. The replay uses the six closed cube charts with one coordinate fixed to $\pm1$ and the other two in $[-1,1]$, normalizing to the sphere. It subdivides the charts times $0\le w=\tan(v/2)\le 1/\sqrt{8}$. Every accepted box has a page with $a\cdot t>0$ and all three weighted margins positive. At $w=0$ the replay additionally checks, on the same chosen page,

$$
 Q(t)=(N\cdot t)^2-(b\cdot t)^2-\kappa(a\cdot t)^2
 < -\frac{a\cdot t}{32},
 \qquad \kappa=\frac{1-u_b^2}{5-u_b^2}.
$$

The replay visits 209,314 boxes. The latter bound will control small turns in the shifted family. [Weighted two-column test](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

For $v_0\le v\le r(e_b)$, a page cannot reach $u_b$ if its response $h_b(a\cdot t)+j_b|b\cdot t|$ exceeds the pair-mean threshold

$$
 f_b(v)=\frac{1-2u_b^2+k_b\cos v}{\sin e_b\sin v}.
$$

The maximum response over the pages is the support function of the hull of $h_ba_i\pm j_b b_i$. The hull has two supporting quadrilaterals at $x$-coordinates $\pm h_b$. All off-pole cap vertices are strictly behind the corresponding planes. Pages $2,8$ supply the negative quadrilateral, and pages $4,7$ the positive one. Each pair has independent rolls. The origin is interior. It belongs to the hull as the midpoint of the means $\pm h_b x$, and a supporting plane through it would have normal in $x^\perp$ orthogonal to both rolls of a contact pair. The interval check finds eight triples contained in the polar quadrilaterals, 528 planes with vertices strictly on both sides, and 24 deeper planes with squared distances exceeding $h_b^2$ by more than $0.0232785$. Thus the hull contains the $h_b$-ball. A support value equal to $h_b$ forces the touching point $h_bt$ onto a facet at distance at most $h_b$, hence $t=\pm x$.

We have $f_b(v_0)<h_b$ and $f_b(r(e_b))=h_b$. The sign of $f_b'$ is the sign of $-k_b-(1-2u_b^2)\cos v$, strictly increasing on this interval. Thus $f_b(v)<h_b$ for $v_0\le v<r(e_b)$. At a pole $W=\exp(\pm r(e_b)x)$ the two contact pages have both moved means equal to $u_b N$ in the frame obtained by left multiplying the centers by $W^{-1/2}$. Choosing both private points equal to $N$ gives four center cosines $u_b$ and mutual cosine $1$. For each other page the table gives an integer private pair in coordinates $(1,I,I',N)$ in that same frame. Normalize its two vectors separately. The replay checks that every one of its five cosines exceeds $u_b+0.0200789$.

| Pair | First private vector | Second private vector |
| --- | --- | --- |
| 1 | $(-4445,-67720,49279,54460)$ | $(-55042,-57312,-34363,50049)$ |
| 2 | $(2457,0,0,-99970)$ | $(-63708,0,0,-77080)$ |
| 3 | $(-458,-59506,37783,70931)$ | $(-45957,-57872,-46502,48748)$ |
| 4 | $(-1737,64629,-49407,58129)$ | $(-48360,52612,35104,60506)$ |
| 5 | $(-4537,71034,-56219,42106)$ | $(-55210,52215,23742,60513)$ |

In page order the assignments are $(1,\ast,1,2,3,4,2,\ast)$ at the negative pole and $(4,2,4,\ast,5,1,\ast,2)$ at the positive pole, with $\ast$ denoting the contact fit above. The shared score equals $u_b$ at the poles and is below $u_b$ for $v>r(e_b)$. The three maximizing shared endpoints are therefore $1$ and $\exp(\pm r(e_b)x)$.

## Why does every nearby exact-defect book have a cubic lower bound?

Suppose a semialgebraic arc of books converges to these centers and has $G\sim g\tau^p$ with $g>0$ and $p>3$. Let $s_i=F_i(1)-u$ and write $a_i^{\rm ord}=\operatorname{ord}_\tau s_i$, using $+\infty$ for zero slack. At each pole at least one of its two contact pages has order at most $2$. Indeed, if both slacks were $o(\tau^2)$, the finite-turn trial applies with the six strict private fits just checked. In the actual pinned normalization $A_1\pm r_1U$ and $A_2n\pm r_2V$, set $Z=-Vn^{-1}$. The two contact vectors $U+Z$ tend to nonzero multiples of the independent rolls. The unit common normal tending to the prescribed pole equalizes the signed projections $-U\cdot t$ and $Z\cdot t$ on each contact page. The signed pinned estimates give $U\cdot Z\ge d_{\min}-O(s_i)$, where $d_{\min}=(1+3k)/(1-k)$. Thus at $v=r(e)$ both moved squared mean norms are at least $u^2+B_e^2-O(s_i)$, with

$$
 \begin{aligned}
 D_e&=\sqrt{(1-d_{\min})/2}, & E_e&=\sqrt{(1+d_{\min})/2},\\
 B_e&=H(hE_e-jD_e), &
 (hE_e-jD_e)(hE_e+jD_e)&=(u+d_{\min})/2.
 \end{aligned}
$$

The last factorization gives $B_e\asymp\tau$ because $u+d_{\min}$ has a simple zero with positive derivative in $k$. The two normalized means on each contact page have mutual cosine tending to $1$. Shortening the angle by a sufficiently small fixed multiple of $\tau^2$ gives $G\ge c_0\tau^2$, contradicting $p>3$. Reserve one page of order at most $2$ at each pole. [Finite-turn trial and signed pinned estimates](appendix-e-s08-s01-s18-s03-quartic-obstruction.md#sec-appe-round-k4-quartic-obstruction)

The order groups $\mathcal D=\{i:p-1\le a_i^{\rm ord}<p\}$ and $\mathcal T=\{i:a_i^{\rm ord}\ge p\}$ each contain a positive circuit of limiting oriented axes. For $\mathcal D$ use an open unit window starting just below $p-1$ and avoiding the finite orders at both ends. A direction strictly positive on the window's reference axes, and off the later equators, would give strong gains on the window, weak gains on later pages and preserve the earlier slacks. For $\mathcal T$ take a turn exponent below $p$ but above every nonterminal order. Earlier slacks would again survive and a common positive hemisphere on $\mathcal T$ would give strong gains. The shared cosine tends to $1$ in both trials, so the corresponding book would exceed its optimum. The absence of a common positive open hemisphere implies a nonnegative dependence among the axes. Reversing all axes from $I$ to $a$ preserves each circuit. [Scale windows](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

After reserving the two low-order pages, the six available axes are $\pm x$, $q_\pm=c_*x\pm s_*e_y$ and $d_\pm=-c_*x\pm s_*r_P$, where $c_*,s_*>0$. Independence of $x,e_y,r_P$ forces the coefficients of each transverse pair in a nonnegative relation to agree. The minimal supports are

$$
 \{x,-x\},\quad \{q_+,q_-,-x\},\quad
 \{d_+,d_-,x\},\quad \{q_+,q_-,d_+,d_-\}.
$$

Any two disjoint supports exhaust the six axes. Thus all six remaining pages have order at least $p-1$, with precisely one of them at each pole.

On the common limiting equator $x^\perp$, the weak quadratic coefficient of each remaining pole page is a positive multiple of $(N\cdot t)^2-(b\cdot t)^2$. Its strong quadratic coefficient is positive on the entire equator. In the roll and normal coordinates its numerators are $8u_b-2u_b^2/h_b^2-2j_b^2$ and $2/h_b^2-6j_b^2$, both positive. For any choice of one page at each pole the roll dot product has absolute value greater than $0.5624$, as checked by the replay. Orient the two corresponding roll normals to have positive dot product. Their angular bisector lies at angle less than $\pi/4$ to both, giving strictly positive weak coefficients in an open equatorial neighborhood and its antipode. Choose a direction there off the four transverse limiting equators. Project it onto the first reserved page's current reference equator and choose the sign for which the second reserved page's selected reference linear term is nonnegative. The two signs both preserve the strict quadratic and absolute projection margins for small $\tau$. [Signed fitting branches and their equatorial quadratic coefficients](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

Take $v=\tau^\nu$ with $1<\nu<\min(p-2,(p-1)/2)$. The reserved pages retain their slacks, which are bounded below by positive multiples of $\tau^2$, since their selected Taylor errors are $O(v\sqrt{s_i}+v^2)=o(s_i)$. Each transverse page gains at least a positive multiple of $\tau v$ since $s_i+v^2=o(\tau v)$. On each remaining pole page the two actual pinned branch heights are $u+O(s_i)$. Since $\sqrt{s_i}=o(\tau)$, the reference inner product $d$ satisfies $u+d\ge c_2\tau-O(\sqrt{s_i})>0$ for some $c_2>0$. The reference slopes then have opposite signs, so one branch has nonnegative reference linear term. Both quadratic coefficients are strictly positive in the two chosen neighborhoods, also along the drifting direction by continuity. The remainder $O(s_i+v\sqrt{s_i}+v^3)$ is $o(v^2)$, giving each of these pages a positive multiple of $v^2$. Since $2\nu<p-1$ and $1+\nu<p-1$, all eight margins dominate $G$ at the same endpoint, and its shared score tends to $1$. This contradicts the definition of $G$. [Taylor estimates for the actual fits](appendix-e-s08-s01-s18-s01-four-terminal.md#sec-appe-round-k4-four-terminal)

If there were no fixed neighborhood, $c>0$ and $\epsilon>0$ giving $G\ge c\tau^3$ for $0<\tau<\epsilon$, there would be books with centers tending to the specified limit and $(\tau,G/\tau^3)\to(0,0)$. The graph of these data is semialgebraic, since the exact face constraints and the optimization defining the gap use polynomial conditions in real quaternion coordinates. Curve selection and reparametrization by $\tau$ would give a semialgebraic arc with the same limits. Strict subcritical improvement gives $G>0$, so the arc would have a leading Puiseux exponent $p>3$. The contradiction proves the neighborhood bound for arbitrary perturbations.

## How do six exact shifts attain cubic order?

Keep the frames above. Take the small positive angle $\theta_i$ with $\sin\theta_i=A\tau^2$ on pages $1$–$6$, for $A=8192$, and set $\theta_i=0$ on pages $7,8$. On each page use the following construction with $\theta=\theta_i$.

$$
 \begin{aligned}
 b_m&=\sqrt{1-m^2},&
 d&=\frac{k+m^2}{1-m^2},&
 (D,E)&=\left(\sqrt{\frac{1-d}{2}},\sqrt{\frac{1+d}{2}}\right),\\
 U&=DI+EI',& V&=-DI+EI',& R&=\cos\theta+I\sin\theta,\\
 P&=m+b_mU,& Q&=R(m-b_mU),\\
 S&=-m+b_mV,& T&=R(-m-b_mV).
 \end{aligned}
$$

Choose $m$ near $K$ by $z_m\cos\theta+y_m\sin\theta=k$, where $z_m=2m^2-1$ and $y_m=2mb_mD$. At $\theta=0$ the derivative in $m$ is $4K>0$ and $m_\theta=-HD_e/2$. The two within-pair face cosines equal the left side. The cross-pair cosines are $-m^2+b_m^2d=k$. The second cross-pair cosine uses two centers both left multiplied by $R$. All four face defects on every page are therefore exactly $e$.

First exclude endpoints near the two outer poles. The imaginary parts of $QP^{-1}$ and $TS^{-1}$, divided by $\sin e$, are $D_s a\pm E_s b_s$, where $b_s=\cos\theta\, b+\sin\theta\, I b$, $D_s=(y_m\cos\theta-z_m\sin\theta)/\sin e$ and $E_s=\sqrt{1-D_s^2}$. Since $y_m^2=(1+z_m)(-k-z_m)$, the face equation gives

$$
 D_s^2=-\frac{k+z_m}{1-k},
 \qquad D_s=D_e+\frac{K}{2H}\theta+O(\theta^2).
$$

Use the threshold $f_e(v)=(1-2u^2+k\cos v)/(\sin e\sin v)$ at the current defect. It increases in a fixed neighborhood of $r(e)$ because $-k_b-(1-2u_b^2)u_b>0$. At $r(e)$ the unshifted squared mean norm on the axis is $u^2+B_e^2$, so

$$
 f_e(r(e))-D_e=\frac{2B_e^2}{\sin e\sin r(e)},\qquad
 \lim_{\tau\downarrow0}\frac{f_e(r(e))-D_e}{(K_b/(2H_b))\tau^2}<8 .
$$

The replay checks the last comparison by differentiating the identity for $B_e$. Near either pole write $t=\cos\alpha(\pm x)+q$ with $q\in x^\perp$. At that pole one shifted page and one unshifted page have axis $\pm x$. Their rolls remain uniformly independent, so the larger of their two responses is at least $D_e+c_1|q|-C_1|q|^2$. For $|q|\ge L\tau^2$ this exceeds $f_e(r(e))$ when $L$ is sufficiently large and the polar neighborhood small. For $|q|\le L\tau^2$ the shifted page alone has response at least $D_s-O(L^2\tau^4)>f_e(r(e))$ by the displayed strict comparison and $A>8$. Thus each polar neighborhood is excluded up to $v=r(e)$. For $v>r(e)$ the shared score excludes height $u$. Away from the pin and the two polar neighborhoods, exclusion follows by continuity and compactness from the critical three-endpoint result.

For the remaining endpoints near $1$ write $W=\exp X$, and set $X_i'=\log(\exp X\,R_i)$. The shifted page has exactly the reference private problem at $X_i'$. If $u(m)$ is the positive solution of $u(m)=1-2(u(m)/m)^2$, the two smooth reference branches are the weak branch $F_+$ and strong branch $F_-$. They give the maximum of the private height near their pin. Let $L_i(Z)=a_i\cdot Z$ and let $Q_i$ be the quadratic form above for frame $i$. The branch expansions are

$$
 \begin{aligned}
 X_i'&=X-\theta_i a_i+O(\theta_i|X|),\\
 u(m)&=u-\lambda\theta_i/2+O(\tau\theta_i+\theta_i^2),\\
 F_+&=u(m)+(\mu\tau+O(\tau^2+\theta_i))L_i(X_i')
          +\beta Q_i(X_i')
          +O((\tau+\theta_i)|X_i'|^2+|X_i'|^3),\\
 F_-&=u(m)-(\lambda+O(\tau+\theta_i))L_i(X_i')
          +O(|X_i'|^2).
 \end{aligned}
$$

Here $\lambda=(du/dm)_b H_bh_b$, with $(du/dm)_b=4j_b^2/(K_b+4j_b)$ for the function $u(m)$. The coefficient $\beta$ is the weak quadratic coefficient on the roll normal. The slope coefficient $\mu$ is in the parameter $\tau=k-k_b$, obtained by differentiating $2H(hE_e-jD_e)/(4+K/j)$ at $k_b$:

$$
 \begin{aligned}
 \beta&=\frac{2/h_b^2+2j_b^2}{4(1+4j_b/K_b)},\\
 \mu&=\frac{H_b}{2j_bh_b(4+K_b/j_b)}
       \left(\frac{1-u_b}{8u_b+1+k_b}+\frac{4}{(1-k_b)^2}\right).
 \end{aligned}
$$

The reference expansions use the two signed pin solutions, whose stationary systems are nonsingular. The angular strong slope tends to $-\lambda$ in the cap-axis convention. The weak equatorial coefficient and the axial coefficient $-\beta\kappa$ give $Q_i$. [Exact shifts and the two reference branches](appendix-e-s08-s01-s18-s01-four-terminal.md#four-terminal-cubic-coefficient)

The replay checks $\lambda>1/3$, $\beta<0.17$, $\mu<0.4$, and $\mu/\beta<12/5$. For $v=|X|\ge80\tau$ in a sufficiently small neighborhood of the pin, select the page from the $w=0$ certificate with $c=a_i\cdot(X/v)>0$ and $Q_i(X/v)<-c/32$. The positive projections have a uniform lower bound. The strong branch loses linearly in $v$. In the weak branch the linear and quadratic terms are bounded above at leading order by $vc(\mu\tau-\beta v/32)$, strictly negative by a uniform multiple of $v^2$. The shift in $X_i'$ costs $o(v^2)$ in those terms and the intercept shift is nonpositive. The Taylor remainder is smaller than the strict quadratic loss after shrinking the neighborhood and the parameter interval. For $v\le80\tau$, all six shifted weak branches are below $u$. The normalized intercept loss $(u-u(m))/\tau^2$ tends to $\lambda A/2>A/6$, while the possible gains are at most $80\mu+80^2\beta+o(1)<1120+o(1)$, using $|Q_i(X_i')|\le|X_i'|^2$. The shifted strong branches then impose $a_i\cdot X\le C_A\tau^2$ on any maximizing endpoint. The four transverse axes span three-space and sum to zero, so their maximum projection is at least a fixed positive multiple of $|X|$. Hence $|X|=O_A(\tau^2)$.

Along maximizing endpoints, every accumulation point $Y$ of $X/\tau^2$ satisfies $a_i\cdot Y\le A/2$ on the six shifted pages, by their strong branch bounds. The shifted pole pages give $|x\cdot Y|\le A/2$. At the unshifted pole page with $a_i\cdot X=|x\cdot X|$, the strong height is at most $u+O(|X|^2)$ and the weak height is at most $u+(\mu+o(1))\tau|x\cdot X|+O(|X|^2)$. This proves $\limsup G/\tau^3\le\mu A/2$. For a matching lower bound use one common $X=\tau^2 l x$ with $0<l<A/2$ fixed. All six shifted strong branches give positive margins of order $\tau^2$. The unshifted page with positive projection gains $\mu l\tau^3+o(\tau^3)$ on its weak branch, and the opposite unshifted page gains order $\tau^2$ on its strong branch. The shared cosine tends to $1$. Letting $l$ increase to $A/2$ gives

$$
 G=\frac{\mu A}{2}\tau^3+o(\tau^3),
 \qquad 1567.08<\frac{\mu A}{2}<1567.09 \quad (A=8192).
$$

This height coefficient is for the displayed amplitude. The corresponding radius deficit is asymptotic to $G/\sqrt{1-u_b^2}$. To replay the outward rounded interval checks from the repository root, run the following command. [Integer interval certificate](../replay/two-page-quaternion-check.py)

    python3 books/quantum-geometry/replay/two-page-quaternion-check.py --double-triangle
