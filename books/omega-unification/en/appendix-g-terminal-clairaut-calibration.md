# Recovering terminal scalars and the smallest common Clairaut band family

How much terminal evidence recovers the scalar of an unknown rotation when its word history is unavailable? Two words below have unequal absolute lift scalars at one fixed physical seed despite identical raw integer terminals, firing counts and overlap clocks.
For an arbitrary unknown rotation, two registered terminals from seeds with perpendicular imaginary directions recover its absolute scalar exactly at zero noise and obey the optimal error formula (1). Its discrete specialization uses words legal on both seeds: for universally legal pairs and unrestricted word length, the positive-noise bound is a sharp supremum, and zero-noise recovery remains exact. The subsequent Clairaut measurement needs a separate calibration: in the exact Haar model, to guarantee normalized error at most $\varepsilon$, its smallest common family has $(\log t+2\log(1/\varepsilon))/\log\sqrt2+O(1)$ bands.

## 1. Readouts and premises

Throughout, $N(q)=q\bar q=\|q\|^2$, and the scalar to be recovered is $g=|\operatorname{Re}q|$ for a unit lift $q$ acting by conjugation. A terminal does not reveal the central sign $q\leftrightarrow-q$.
Chronological words multiply in reverse order. The group $\mathcal D$ below uses the diagonal letters of the actual fixed 66-letter system.

For arbitrary unknown conjugations, one normalized observation has global minimax scalar-error radius $1/2$, including at zero noise.
Two observations of the same arbitrary unknown rotation with perpendicular imaginary directions and radii $\rho_1,\rho_2>0$ have radius
$$
 \mathcal R_{\rho_1,\rho_2}(\epsilon)
 =\frac12\min\{1,\epsilon\sqrt{\rho_1^{-2}+\rho_2^{-2}}\}.
 \tag{1}
$$
Each full quaternion report has arbitrary ambient Euclidean error at most $\epsilon$. For discrete replay, the same word must be legal on both seeds; for universally legal pairs, (1) is the sharp positive-noise supremum over unrestricted word length, while zero-noise recovery is exact. Among pairs strictly legal for every word of $\mathcal D$, the optimal radius is $\frac12\min\{1,\sqrt3\epsilon\}$, attained by integer seeds given in Section 6.
For $0<\sqrt3\epsilon<1$, equality requires perpendicular directions and both radii $\sqrt{2/3}$.

Fix $r>0$, $\lambda=\sqrt2$, $b=\log\lambda$, and $0<\sigma<b/3$.
A common registered axis product $c\in[-1,1]$ is used throughout each phase sample. Equal-angle preparation, two-probe recovery and independent full-slot calibration give uniform deterministic transfer with scalar errors $\delta_1=o(t^{-1})$, $\delta_2=o(t^{-2})$ and relative calibration error $\eta=o(t^{-1})$.
The exact Haar common-band count, allowing arbitrary finite index sets and rejecting outside them, is
$$
 N(t,\varepsilon)=\frac{\log t+2\log(1/\varepsilon)}b+O_{r,\sigma}(1).
 \tag{2}
$$
This is uniform for large $t$ and $0<\varepsilon\le\varepsilon_0(r,\sigma)$. Under the frozen classical RH sampling premise, the measured same-height normalized error is at most $\varepsilon+O_{r,\sigma}(\mathcal S(t,T))$ for $t\le K/8$, with $K,\mathcal S$ defined in (42).
Under the frozen classical RH premise, exact band omission on the same zero sample has the same leading term and bounded remainder as (2) when $Ct/\log T\le\varepsilon\le\varepsilon_0$.

We use two fixed sources, J (Phase Tails and Bilateral Replay for Equal-Time Turns) and A (Axis tolerance for strictly trimmed Clairaut joint tails). They supply the pointwise Clairaut norm, fixed replay and spectral-gap input, compact finite-family geometry, and endpoint-safe sampling estimates.
All preparation comparisons needed here are proved below.

Sources and fixed revisions: [A](https://github.com/the-omega-institute/trureturing-books/blob/a15b5197ce6fc69451e4f6048fcde44e324272e5/books/omega-unification/en/appendix-g-clairaut-axis-tolerance.md), revision `a15b5197ce6fc69451e4f6048fcde44e324272e5`, for the exact uniform law (7), pointwise norm comparison (8), endpoint-safe sampling and mode estimates (12)–(14), and full-slot calibration, threshold transfer and bilateral replay (37)–(44); [J](https://github.com/the-omega-institute/trureturing-books/blob/a2544a7075f7669b439af513180394fe2bf31379/books/omega-unification/en/appendix-g-clairaut-joint-readouts.md), revision `a2544a7075f7669b439af513180394fe2bf31379`, especially (14)–(15); its pointwise norm source [observed cost](https://github.com/the-omega-institute/trureturing-books/blob/655218b082a692f65fec91cbd0229a21aa040e2a/books/omega-unification/en/appendix-g-clairaut-observed-cost.md), revision `655218b082a692f65fec91cbd0229a21aa040e2a`; [control-distance calibration](https://github.com/the-omega-institute/trureturing-books/blob/f4b2636c550001d7b381665eaaab85d245b481e0/books/omega-unification/en/appendix-g-clairaut-control-distance.md), revision `f4b2636c550001d7b381665eaaab85d245b481e0`, (14)–(16), (55)–(56); and [sharp-height Landau input, C.1](https://github.com/the-omega-institute/trureturing-books/blob/1cbfdff43e234ea9a88f282c2a19e5a29ee67a61/books/omega-unification/en/appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff), revision `1cbfdff43e234ea9a88f282c2a19e5a29ee67a61`. The named [classical RH premise](https://github.com/the-omega-institute/trureturing/blob/e63b1ebbbc1220fcf01fd696a1ffbb1c9a17aeaa/D5/S3/Zeros/GRH.lean#L18) is fixed at `e63b1ebbbc1220fcf01fd696a1ffbb1c9a17aeaa`; it is assumed only for sampling.
The spectral-gap theorem used in J is the fixed [Bourgain–Gamburd input, version 1](https://arxiv.org/abs/1108.6264v1). These citations make no additional formal-verification assertion.

## 2. Fixed decoder and strict legality

The actual address list consists of all 64 ordered native pairs and two extra diagonal pairs:
$$
 \begin{aligned}
 h_\sigma&=(1+\sigma_1i+\sigma_2j+\sigma_3k)/2,
       &&\sigma\in\{\pm1\}^3,\\
 (A_a,B_a;d_a)&=(2h_\sigma,2h_\tau;4),
       &&\sigma,\tau\in\{\pm1\}^3,\\
 (A_a,B_a;d_a)&=(2+i,2+i;5),(2-i,2-i;5),&
 P&=(2+i)/\sqrt5,\\
 \mathcal D&=\langle h_\sigma,P,P^{-1}\rangle\subset\mathrm{SU}(2).&&
 \end{aligned}
 \tag{3}
$$
An address acts physically as $z\mapsto A_az\bar B_a/d_a$. For diagonal addresses the two factors agree and the action is conjugation.
Native diagonal rotations are signed permutation matrices, while
$$
 \operatorname{Ad}_P=
 \begin{pmatrix}1&0&0\\0&3/5&-4/5\\0&4/5&3/5\end{pmatrix}.
 \tag{4}
$$
Thus every rotation of $\mathcal D$ has entries in $\mathbb Z[1/5]$.

**Marker construction.** Every finite prescribed word executes and halts from its word-dependent encoded input whenever its integer physical seed $u_0$ has $67\nmid N(u_0)$.

Use the fixed enumeration $a=0,\ldots,65$ and markers of J.
For completeness their construction uses the quaternion-to-matrix isomorphism modulo $67$:
$$
 i\mapsto\begin{pmatrix}0&1\\-1&0\end{pmatrix},\quad
 j\mapsto\begin{pmatrix}1&20\\20&-1\end{pmatrix},\quad
 k\mapsto ij,\qquad
 \rho(X_a)=\begin{pmatrix}1&a\\0&0\end{pmatrix}.
 \tag{5}
$$
The identity $1+20^2\equiv-1\pmod{67}$ verifies the quaternion relations; the four basis images are independent, and conjugation is adjugation. Choose integral lifts once, with $m_a=N(X_a)$ and $v_{67}(m_a)=1$.
Indeed the real coordinate is $1/2$ modulo $67$; adding $67$ there changes the norm by a nonzero multiple of $67$ modulo $67^2$ if necessary. The fixed rule is $Q\mapsto A_aQ\bar X_a/m_a$, guarded by divisibility of all four coordinates, in first-divisible order.
For chronological addresses $a_0,\ldots,a_{n-1}$ define
$$
 \begin{aligned}
 Y_0&=u_0,&Y_{k+1}&=A_{a_k}Y_k\bar B_{a_k},\\
 S_n&=1,&S_k&=\bar B_{a_k}S_{k+1}X_{a_k},&Q_k&=Y_kS_k.
 \end{aligned}
 \tag{6}
$$
The scheduled numerator is exactly $m_{a_k}Y_{k+1}S_{k+1}$, so its full denominator divides. Every $Y_k$ is invertible modulo $67$ because its norm is $N(u_0)$ times powers of $4^2$ and $5^2$.
Expanding $S_k$ puts all invertible $\bar B$ factors on the left and the marker product $X_{a_{n-1}}\cdots X_{a_k}$ on the right. The displayed rank-one marker matrices multiply to the rightmost one, so $S_k$ has rank one and kernel $\ker\rho(X_{a_k})$.
For $a\ne a_k$, the image of $\operatorname{adj}\rho(X_a)$ is its distinct kernel; multiplication by $S_k$ does not annihilate it. The candidate numerator is therefore nonzero modulo $67$, and its guard fails since $67\mid m_a$.
At $Q_n=Y_n$, invertibility prevents every guard from passing. This proves all guards, exactly $n$ firings and halt, including the empty word.
The input $Q_0=u_0S_0$ depends on the entire word; it is not the physical seed $u_0$. Fixed factors have bounded size, so input and state bit lengths are $O(n+1)$. $\square$

For a diagonal word with $m$ native and $n$ extra letters and lift $q$, (6) gives
$$
 Y_{m+n}=4^m5^nqu_0\bar q,\qquad
 \frac{Y_{m+n}}{\|Y_{m+n}\|}=q\frac{u_0}{\|u_0\|}\bar q,
 \qquad q=\frac{A_{a_{m+n-1}}\cdots A_{a_0}}{\sqrt{\prod_kd_{a_k}}}.
 \tag{7}
$$
The last expression is available to a word decoder, not to a terminal-only observer. The unchanged real coordinate of a conjugated physical seed is not the scalar of its acting lift.

For a normalized seed $s+\rho d$, $|d|=1$, a rotation of angle $\theta$ about $a$ has overlap
$$
 \langle s+\rho d,s+\rho Rd\rangle
 =1-\rho^2(1-\cos\theta)(1-(a\cdot d)^2).
 \tag{8}
$$
Strict legality means overlap in $(0,1)$ at every step. Native letters have $\cos\theta=-1/2$, extra letters $\cos\theta=3/5$.
Thus $\rho^2<2/3$ ensures positivity. Overlap one requires alignment with a native sign-triple axis or the $i$-axis.
All rotated integer imaginary vectors are rational, so squared length $D$ rules out these alignments if neither $D/3$ nor $D$ is a rational square. For $u=10+4i+2j+k$, $v_0=2+i-2j$ and $w_0=4+3i+2j$, the values are
$$
 (N,D,\rho^2)=(121,21,21/121),\quad(9,5,5/9),\quad(29,13,13/29).
 \tag{9}
$$
These three seeds are strictly legal for every word of $\mathcal D$, and none of their norms is divisible by $67$.

## 3. Equal-clock sixty-step ambiguity

::: {.theorem #thm-ou-clairaut-equal-clock-ambiguity title="Equal clocks and identical terminals with different joint decisions" status="written-proof" proof="pf-ou-clairaut-equal-clock-ambiguity" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4775"}
Starting from the physical seed $u=10+4i+2j+k$, two strictly legal 60-firing words have the same first 12-letter word, identical raw integer terminals, 40 native and 20 extra addresses each, and identical sums of negative logarithms of overlaps.
Their first scalar is $2/25$, their composite scalars are $617/625$ and $433/625$, and both suffixes have exactly the first turn's angle. At waist radius $1$, threshold $2$ and trim $b/20$, the strict joint decisions are respectively $0$ and $1$; their unknown registered axis products are $1$ and $-143/207$.
:::

::: {.proof #pf-ou-clairaut-equal-clock-ambiguity}
Start both physical experiments from $u$ in (9), using their respective word-dependent encoded inputs from the marker construction. Put $U=(1+i+j+k)/2$, $V_0=(1+i-j+k)/2$ and define chronological words
$$
 \begin{aligned}
 R&=(P^{-1},V_0,U,U,P,U^{-1}),\\
 X&=(U^{-1},P,U,V_0^{-1},U^{-1},P^{-1}),\qquad T=R^{-1}X,\\
 r&=\frac{2+4i+2j+k}{5},\quad x=\frac{1+2i-2j-4k}{5},\quad
 p=x\bar r=\frac{2-6i+12j-21k}{25}.
 \end{aligned}
 \tag{10}
$$
Here $R^{-1}X$ means first $R^{-1}$, then $X$; their lift product is $x\bar r$. Direct multiplication uses $r=U^{-1}PU^2V_0P^{-1}$ and $x=P^{-1}U^{-1}V_0^{-1}UPU^{-1}$.
Each displayed lift has norm one, and $ru\bar r=u$ because their imaginary parts are parallel. Consider
$$
 \begin{aligned}
 \mathcal A&=TT^{-1}RR^{-1}TT,&\mathcal B&=TT^{-1}RRTT,\\
 q_{\mathcal A}&=p^2=\frac{-617-24i+48j-84k}{625},&
 q_{\mathcal B}&=p^2r^2=\frac{433-344i-280j-80k}{625}.
 \end{aligned}
 \tag{11}
$$
Each $R,X$ has four native and two extra addresses; $T$ has eight and four. Each complete word consequently has length $60$, with counts $(40,20)$, and common first word $T$ of length $12$.
Both middle pairs are physical loops at $u$, so the common final physical state is
$$
 p^2u\bar p^{\,2}
 =10+\frac{9764}{3125}i+\frac{44738}{15625}j+\frac{27241}{15625}k.
 \tag{12}
$$
Their identical raw integer terminal is $4^{40}5^{20}$ times (12). The marker construction certifies both word-dependent inputs, all firings and halt; (9) certifies strict legality.

**Equality of clocks.** An edge and its reverse have the same overlap.
The physical loop $R$ starts and ends at $u$; $R^{-1}$ starting there retraces it. If its overlap product is $\Omega_R$, both $RR^{-1}$ and $RR$ have product $\Omega_R^2$.
The initial $TT^{-1}$ and final $TT$ paths agree in the two experiments. Hence the whole overlap products agree, and so do the sums $\sum-\log\langle z_k,z_{k+1}\rangle$.
The equality follows from this closed-loop argument, beyond equality of the two address-class counts.

The first lift is $p$, with real part $2/25$; the suffix lifts are
$$
 q_{2,\mathcal A}=p,\qquad
 q_{2,\mathcal B}=p^2r^2\bar p
 =\frac2{25}-\frac{986}{3125}i+\frac{988}{15625}j+\frac{14741}{15625}k.
 \tag{13}
$$
Both are unit lifts with real part $2/25$, so each suffix has exactly the first turn's angle. For equal-angle factors with nonnegative scalar $z$ and registered axis product $c$,
$$
 \operatorname{Re}(q_2q_1)=z^2-(1-z^2)c.
 \tag{14}
$$
Substituting (11) gives $c_{\mathcal A}=1$ and $c_{\mathcal B}=-143/207$. These are two different unknown registrations, not a counterexample at a fixed known axis product: if both $z$ and $c$ are known, (14) determines the composite scalar.

To check the strict decisions, write $-\log\zeta=(j-1)b+s$ and, at $r=1$, use
$$
 A_j(s)^2=1+\frac{a_j^2}{E-1},\qquad a_j=1+2^{j/2}/2,\qquad E=e^{2s}.
 \tag{15}
$$

| Scalar $\zeta$ | Band $j$ | $E$ |
|---|---:|---:|
| $2/25$ | 8 | $625/512$ |
| $617/625$ | 1 | $390625/380689$ |
| $433/625$ | 2 | $390625/374978$ |

All entries have $1<E<5/4$, so their bands are as stated. At $\sigma=b/20$, the trim is exactly $2<E^{20}<2^{19}$.
The upper inequality holds in all rows since $5/4<\sqrt2$. The first row has $E>6/5$ and $(6/5)^4>2$.
The last has $E>26/25$ and $(26/25)^{20}>1+20/25+190/625>2$. The middle has $E<33/32$, with $20\log(33/32)<5/8<2/3<\log2$, so it alone fails the lower trim.
Here $\log2>2/3$ follows from $\log2=2\sum_{n\ge0}(1/3)^{2n+1}/(2n+1)$. Every row has $3(E-1)<3/4<a_j^2$, hence $A_j(s)>2$ strictly.
Thus the first scalar is retained, the first composite rejected and the second composite retained: the joint decisions are $0,1$.
:::

## 4. What an exact single seed can encode

::: {.lemma #lem-ou-clairaut-single-seed-recovery title="Exact single-seed recovery and scale loss" status="written-proof" proof="pf-ou-clairaut-single-seed-recovery" repository="https://github.com/the-omega-institute/trureturing-books" source="Lemma 3" request="https://github.com/the-omega-institute/trureturing-requests/issues/4776"}
A raw terminal at $v_0=2+i-2j$ determines the rotation in $\mathcal D$ and its absolute lift scalar.
A normalized terminal there does not. At $w_0=4+3i+2j$, a normalized terminal determines both exactly, but has no uniform robustness at any positive noise level.
:::

::: {.proof #pf-ou-clairaut-single-seed-recovery}
Every word has representation $q=C/(2^m5^{n/2})$, $N(C)=4^m5^n$.
Equal raw terminals at $v_0$ force equal scale by (7), hence equal native and extra counts by prime factorization. A relative lift fixes $i-2j$, so its integral numerator has form $a+b(i-2j)$ and satisfies
$$
 a^2+5b^2=4^M5^{2L}.
 \tag{16}
$$
Reduction modulo $4$ makes $a,b$ both even whenever $M>0$; divide by $4$ and repeat. For a remaining positive even exponent of $5$, reduction modulo $5$ gives $5\mid a$, and modulo $25$ then gives $5\mid b$.
Divide by $25$ repeatedly to reach $a^2+5b^2=1$, forcing $b=0$ and the relative lift $\pm1$. Scale is obtained from the terminal norm and the known physical seed, without word history or clock.

The exact seven-step counterexample to discarding scale uses $A=(1-i+j-k)/2$, $B=(1-i+j+k)/2$:
$$
 \begin{aligned}
 &(U,U,U,U,U^{-1},U,U^{-1})&&\longmapsto -1,\\
 &(B,A,U^{-1},U^{-1},P,U,U)&&\longmapsto(-i+2j)/\sqrt5.
 \end{aligned}
 \tag{17}
$$
The first product is $U^3=-1$; multiplying the second in reverse order gives the displayed pure lift. Both fix $v_0$, are strictly legal, and halt by the marker construction.
Their raw terminals are $4^7v_0$ and $4^6\,5v_0$; normalized terminals coincide although $g=1$ and $g=0$. This is precisely the odd power of $5$ excluded in (16).

At $w_0$, equality of normalized terminals allows unequal counts, but gives
$$
 a^2+13b^2=4^M5^N.
 \tag{18}
$$
An integral imaginary vector parallel to $(3,2,0)$ has integer coefficient $b$ since $\gcd(3,2)=1$. Again modulo $4$ removes all powers of $4$.
Modulo $5$, $a^2=2b^2$ forces $5\mid a,b$ because $2$ is a nonsquare. A positive exponent must therefore be at least two; divide by $25$ repeatedly.
An odd last exponent is impossible, and an even one ends with $a^2+13b^2=1$, giving $b=0$. This proves trivial projective stabilizer and exact discrete recovery.

To prove the asserted instability, first verify density of $\mathcal D$. If $P$ had finite order, $2\operatorname{Re}P=4/\sqrt5$ would be an algebraic integer, whereas its quadratic norm is $-16/5$.
The closure of its powers is therefore the $i$-circle. Since $Ui\bar U=j$, the closure contains the $j$-circle too; the two circles generate $\mathrm{SU}(2)$ by Euler angles.
Words can consequently approach a half-turn about $\operatorname{Im}w_0$. Their scalars approach $0$ and their normalized terminals approach the unchanged seed, whose identity scalar is $1$.
At every positive noise allowance, midpoint reports give a worst-case radius arbitrarily close to $1/2$; the constant $1/2$ attains it. At zero noise the discrete injectivity just proved gives radius $0$.
A finite word-length cap instead gives a finite terminal set and positive separation between distinct relevant terminals; its bound depends on that cap. $\square$
:::

## 5. Sharp two-observation recovery

Write $R=\operatorname{Ad}_q$ and observe registered normalized seeds as
$$
 y_r=s_r+\rho_rRe_r+\xi_r\in\mathbb R^4,\qquad
 \|\xi_r\|\le\epsilon,\quad |e_r|=1.
 \tag{19}
$$
No normalization or tangency condition is imposed on $\xi_r$. The same $R$, and in replay the same unknown word, acts on both probes.
Minimax radius means the infimum over measurable estimators of worst absolute scalar error over all allowed rotations and reports.

For one exact direction $d\mapsto e$, writing $q=a+v$ yields
$$
 d\cdot e=2a^2-1+2(v\cdot d)^2,\qquad
 0\le g\le h=\sqrt{(1+d\cdot e)/2}.
 \tag{20}
$$
Every value is feasible: for $e\ne-d$, $q_{\min}=(1-ed)/\sqrt{2(1+d\cdot e)}$ maps $d$ to $e$, has scalar $h$, and imaginary part perpendicular to $d$. Right multiplication by $\cos\beta+d\sin\beta$ keeps the image fixed and changes its scalar to $h\cos\beta$.
If $e=-d$, only $g=0$ is possible, realized by any perpendicular half-turn. The upper endpoint is the minimal turn; the zero endpoint for $e\ne-d$ is the half-turn about their bisector, including $d$ when $e=d$.
Unchanged data thus admit $g=0,1$, proving the global one-observation radius $1/2$ even with no noise. This continuous statement coexists with the exact discrete injectivity in Section 4.
At $u$, the exact stabilizers $r^k$ in (10) have scalars approaching zero: finite order would make the rational number $2\operatorname{Re}r=4/5$ an integer. At $v_0$, (17) realizes both endpoints exactly.

For $e_1\perp e_2$, the direct two-column estimator is
$$
 X=[e_1,e_2],\qquad Z=[\operatorname{Im}y_1/\rho_1,\operatorname{Im}y_2/\rho_2],
 \qquad \widetilde g=\sigma_{\min}((X+Z)/2).
 \tag{21}
$$
Choose the sign $q=g+\sqrt{1-g^2}\,a$ with $g\ge0$. The angle-axis identity gives
$$
 \left(\frac{X+RX}{2}\right)^T\left(\frac{X+RX}{2}\right)
 =g^2I_2+(1-g^2)(X^Ta)(X^Ta)^T.
 \tag{22}
$$
The extra term has rank at most one, so the least eigenvalue is $g^2$, including $g=0,1$. Let $H_\rho=\sqrt{\rho_1^{-2}+\rho_2^{-2}}$.
The matrix perturbation has Frobenius norm at most $\epsilon H_\rho/2$, and the variational singular-value inequality proves
$$
 |\widetilde g-g|\le\epsilon H_\rho/2.
 \tag{23}
$$
Clip to $[0,1]$ when $\epsilon H_\rho<1$; at saturation use the constant $1/2$. These continuous operations give measurable estimators and the upper bound (1).

For the matching lower bound set $h=1/H_\rho$ and
$$
 a=(h/\rho_2)e_1+(h/\rho_1)e_2,\qquad
 q_0=a,\quad q_\Delta=\Delta+\sqrt{1-\Delta^2}\,a,\quad
 \Delta=\min\{1,\epsilon H_\rho\}.
 \tag{24}
$$
This is a unit axis, and $\rho_r|a\times e_r|=h$ for each probe. The relative rotation has half-angle sine $\Delta$; the two full terminals have distance $2\Delta\rho_r|a\times e_r|=2\Delta/H_\rho\le2\epsilon$ at each probe.
Their componentwise midpoints are compatible with both hypotheses, whose scalars differ by $\Delta$. Every estimator errs by at least $\Delta/2$ on one; this proves (1), with radius zero at zero noise.
For unbounded legal discrete words the same supremum holds at positive noise: take $\Delta$ strictly below the endpoint, approximate both lifts using density, retain the strict midpoint margin, and pass to the endpoint. This argument does not claim exact synthesis or a lower bound at every finite length cap.
As a check, $u/11,v_0/3$ have perpendicular imaginary parts but radii $\sqrt{21}/11,\sqrt5/3$, giving $H_\rho^2=794/105$.

## 6. Globally optimal legal probes

::: {.theorem #thm-ou-clairaut-optimal-terminal-pair title="Sharp recovery by a universally legal probe pair" status="written-proof" proof="pf-ou-clairaut-optimal-terminal-pair" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 4" request="https://github.com/the-omega-institute/trureturing-requests/issues/4777"}
For arbitrary unknown rotations and reports (19), the global one-observation minimax radius is $1/2$ even at zero noise. For $\rho_1,\rho_2>0$ and perpendicular imaginary directions, the two-observation radius is (1). For universally strictly legal pairs the positive-noise discrete result takes the supremum over unrestricted word length. Perpendicular probes recover the scalar exactly at zero noise.
The integer pair
$$
 A_0=11+3i+13j+8k,\qquad B_0=11+15i-j-4k
 \tag{25}
$$
is universally strictly legal in $\mathcal D$.
The optimal radius among universally strictly legal pairs is $\frac12\min\{1,\sqrt3\epsilon\}$, attained by (25). For $0<\sqrt3\epsilon<1$, equality holds exactly for perpendicular imaginary directions and both radii $\sqrt{2/3}$ among universally legal pairs.
:::

::: {.proof #pf-ou-clairaut-optimal-terminal-pair}
Both norms are $363$, their imaginary squared lengths are $242$, and $45-13-32=0$ is their imaginary dot product.
Normalization by $11\sqrt3$ gives real coordinate $1/\sqrt3$ and radii $\sqrt{2/3}$. Since $67\nmid363$, the marker construction proves replay and halt for both seeds and every new word used with them.

At this radius a native overlap is $(d\cdot\sigma)^2/3$. If it vanished, clear a power of $5$ from a rotated imaginary vector and absorb the signs into $X,Y,Z\in\mathbb Z$:
$$
 X+Y+Z=0,\qquad X^2+Y^2+Z^2=242\,5^{2n}.
 \tag{26}
$$
Modulo $11$ this gives $X^2+XY+Y^2=0$. The form is anisotropic over $\mathbb F_{11}$: if a coordinate is zero the other is zero; otherwise a ratio would be a nontrivial cube root of unity, impossible since $3\nmid10$ (the ratio $1$ is not a root).
Thus $X,Y,Z$ all vanish modulo $11$. But every rotation in (4), including native permutations, is invertible modulo $11$, and neither initial imaginary vector vanishes there.
This contradiction excludes zero overlaps. Native overlap one would require rational sign-triple alignment, excluded because $242/3$ is not a rational square.
An extra overlap is at least $11/15>0$; equality to one would require rational $i$-axis alignment, excluded because $242$ is not a rational square. This proves strict legality at every prefix, simultaneously for both seeds.
Equation (1) gives radius $\frac12\min\{1,\sqrt3\epsilon\}$.

Every normalized universally legal seed must have
$$
 0<\rho\le\sqrt{2/3}.
 \tag{27}
$$
A purely real seed is fixed and illegal. If $\rho^2>2/3$, density sends its direction into an open neighborhood of a plane perpendicular to a native axis, where the next native overlap in (8) is negative.
The preceding word either already fails legality or provides this contradiction.

For any competing pair choose signs so that $e_1\cdot e_2\ge0$, and use the unit bisector $a$. These sign choices do not change cross-product magnitudes for the actual probe directions. Writing $d=|e_1\cdot e_2|$, we have
$$
 |a\times e_r|=\sqrt{(1-d)/2},\qquad
 h_a:=\max_r\rho_r|a\times e_r|\le\sqrt{(1-d)/3}\le1/\sqrt3.
 \tag{28}
$$
For coincident directions use their common axis, so $h_a=0$. The two lifts $a$ and $\Delta+\sqrt{1-\Delta^2}a$, with $\Delta=\min\{1,\epsilon/h_a\}$ (take $\Delta=1$ if $h_a=0$), have probe separations at most $2\epsilon$.
Midpoints force radius at least $\Delta/2$, hence at least the radius attained by (25); density gives the discrete positive-noise supremum as before. For $0<\sqrt3\epsilon<1$, a nonperpendicular pair has $d>0$, hence a strictly smaller separation coefficient $h_a<1/\sqrt3$ and a strictly larger lower bound.
For perpendicular pairs the exact formula (1), together with (27), has $H_\rho\ge\sqrt3$, with equality only when both radii are maximal. This proves the equality characterization in the nonzero unsaturated regime.
At saturation the scalar range itself bounds the radius by $1/2$, so no uniqueness of optimal designs is asserted. $\square$
:::

## 7. Equal-angle preparation and firing cost

Fix registered unit axes $n_1,n_2$ with product $c$, and one transport lift $v$ satisfying $vn_1\bar v=n_2$. For each phase define exact targets
$$
 \begin{aligned}
 z&=|\cos\pi x|,\quad \alpha=\arccos z,\quad
 q_a=z+\sqrt{1-z^2}\,n_a,\\
 q_2&=vq_1v^{-1},\qquad w_c(z)=|\operatorname{Re}(q_2q_1)|=|(1+c)z^2-c|.
 \end{aligned}
 \tag{29}
$$
The two physical turns have angle $2\alpha$ and equal duration at a common angular speed; their combined duration equals that of a coaxial $4\alpha$ turn. In particular $c=0$ gives $w=z^2$, $c=1$ gives $|2z^2-1|$, and $c=-1$ gives $1$.
The common $c$ specifies the target family, not an axis product inferred from address counts.

The inverse-closed finite generator set in (3) is algebraic and dense by Section 4. Apply J's fixed spectral-gap input: its lazy averaging operator has norm at most $1-\kappa_0$ on mean-zero $L^2$.
A unit-mass indicator of a radius-$\delta$ ball in $\mathrm{SU}(2)$ has squared $L^2$ norm $O(\delta^{-3})$. The correlation of such balls at identity and target after $n$ steps is at least
$$
 1-C\delta^{-3}(1-\kappa_0)^n.
 \tag{30}
$$
For $n=O(1+\log(1/\delta))$ this is positive, producing a word within $2\delta$ of the target. Halving the ball radius gives uniform accuracy $\delta$ with the same order.
The pair (25) makes all these diagonal words legal without replacements.

Choose word lifts $W,V$ with $\|W-q_1\|<\delta$, $\|V-v\|<\delta$. Replay $W$ as a separately halted prefix experiment, and replay the chronological composite
$$
 W,\ V^{-1},\ W,\ V\qquad\longmapsto\qquad VWV^{-1}W.
 \tag{31}
$$
Its second factor is exactly conjugate to its first factor $W$, so the realized physical angles are exactly equal, including endpoint cases. The realized axis product need not equal the target $c$ exactly; approximation is controlled at lift level:
$$
 \|VWV^{-1}-vq_1v^{-1}\|<3\delta,\qquad
 \|VWV^{-1}W-q_2q_1\|<4\delta.
 \tag{32}
$$
These follow by three and four telescoping replacements using invariance of norm under unit multiplication. Taking absolute real parts is $1$-Lipschitz.
Use the same word on both seeds for each experiment and the optimal estimator of Sections 5–6. If their ambient terminal errors are bounded by $\epsilon_1,\epsilon_2$, the two target-scalar errors obey
$$
 \delta_1\le\delta+\tfrac12\min\{1,\sqrt3\epsilon_1\},\qquad
 \delta_2\le4\delta+\tfrac12\min\{1,\sqrt3\epsilon_2\}.
 \tag{33}
$$
Four separate executions are counted, two seeds for the halted prefix and two for the complete word:
$$
 2|W|+2(2|W|+2|V|)=6|W|+4|V|.
 \tag{34}
$$
Each execution has its own word-dependent suffix encoding and halts by the marker construction. An intermediate composite-encoded state is not substituted for a halted prefix terminal.
This cost counts realizable integer firings, with linear bit lengths, excluding word search and the later full-slot experiments. It is neither a physical turn duration nor a uniform bound for the negative-log overlap clock.

For measurable preparation, order the finite word list within the uniform length bound and take the first word satisfying the strict open approximation test. The targets depend continuously on phase, so first-success regions are Borel; choose $V$ once for the fixed transport.
Singular values and clipping preserve measurability; errors may be correlated. For example, with $\tau_t=t^{-2-\nu}$, $\nu>0$, choose $\delta=\tau_t/8$ and $\epsilon_1,\epsilon_2\le\tau_t/\sqrt3$.
Then $\delta_1\le5\tau_t/8$, $\delta_2\le\tau_t$, and (34) is $O_\nu(1+\log t)$.

## 8. Two-scale preparation comparison

We now supply the deterministic comparison needed to use these recovered scalars. For $0<\zeta<1$, write $-\log\zeta=(j-1)b+s$, $0\le s<b$, and use the public pointwise norm:
$$
 \begin{aligned}
 a_j&=1+\lambda^j/(2r),&A_j(s)&=\sqrt{1+a_j^2/(e^{2s}-1)},\\
 S_j(\tau)&=\tfrac12\log(1+a_j^2/(\tau^2-1)),&
 \Psi_\tau(\zeta)=1&\ \Longleftrightarrow\,
 \sigma<s<\min\{b-\sigma,S_j(\tau)\}.
 \end{aligned}
 \tag{35}
$$
Set $\Psi_\tau(0)=\Psi_\tau(1)=0$; every equality is rejected. Let $J_c(t)$ be the Haar mean of $\Psi_t(z)\Psi_t(w_c(z))$.
Reports $\widehat z,\widehat w\in[0,1]$ may depend measurably on phase, with arbitrary correlated errors satisfying
$$
 |\widehat z-z|\le\delta_1,\qquad |\widehat w-w|\le\delta_2,\qquad
 e_1=t\delta_1,\quad e_2=t^2\delta_2,\quad
 \ell(e)=e\log(\mathrm e/e),\quad\ell(0)=0.
 \tag{36}
$$
Denote the resulting Haar mean by $\widehat J_c(t)$.
The empirical means $J_{T,c}(t),\widehat J_{T,c}(t)$ average the respective decisions at $x_\gamma=\{\gamma\log2/(2\pi)\}$ over $0<\gamma\le T$, counting analytic multiplicity and dividing by the total $N(T)$. Their estimates assume the frozen classical RH sampling premise.

::: {.theorem #thm-ou-clairaut-two-scale-transfer title="Two-scale comparison for strict joint decisions" status="written-proof" proof="pf-ou-clairaut-two-scale-transfer" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 5" request="https://github.com/the-omega-institute/trureturing-requests/issues/4778"}
For large $t$, $0\le e_1,e_2\le1/4$, uniformly in $c$ and all such reports,
$$
 t|\widehat J_c(t)-J_c(t)|\le C_{r,\sigma}\{\ell(e_1)+\sqrt{e_2}\}.
 \tag{37}
$$
Under the sampling premise, for $t\le K/4$ the same-height empirical comparison is
$$
 t|\widehat J_{T,c}(t)-J_{T,c}(t)|
 \le C_{r,\sigma}\{\ell(e_1)+\sqrt{e_2}+\mathcal S(t,T)\}.
 \tag{38}
$$
Both claims also hold for a common threshold $\tau\in[t/2,2t]$, with comparable rescaled errors and the corresponding shifted height condition.
:::

::: {.proof #pf-ou-clairaut-two-scale-transfer}
**Support and endpoints.** For $\zeta=\lambda^{1-j}e^{-s}$, define
$$
 g(s)=\frac{\lambda e^{-s}}{2r\sqrt{e^{2s}-1}},\quad
 g_*=g(b-\sigma),\quad G=g(\sigma),\quad
 C_\sigma=\sqrt{1+(e^{2\sigma}-1)^{-1}}.
 \tag{39}
$$
The exact norm identity and the triangle inequality in two dimensions give
$$
 A\zeta=\sqrt{\zeta^2+\frac{(\zeta+\lambda e^{-s}/(2r))^2}{e^{2s}-1}},
 \qquad g_*\le g(s)\le A\zeta\le g(s)+C_\sigma\zeta\le G+C_\sigma\zeta.
 \tag{40}
$$
An accepted scalar is therefore at most $C/t$. If either joint decision accepts, $u=tz$ lies in a fixed interval $[0,U_0]$, including the first-scalar error allowance.
On this interval the normalized Haar density in $u$ is $2/(\pi\sqrt{1-u^2/t^2})$, bounded above and below. Each band has at most one accepted scalar interval by (35).
Its endpoints, including threshold endpoints, have a bounded number of points in every multiplicative interval $[a,\lambda a)$, uniformly in the threshold. A disagreement forces a segment from actual to reported scalar to meet such an endpoint or the accumulation point zero.
Closed neighborhoods cover this statement even at a strict endpoint.

On the first scale use the endpoints in $u$. All centers at most $4e_1$ consolidate into $[0,5e_1]$.
The remaining relevant centers number $O(1+\log(1/e_1))$ in the bounded $u$ range. Their closed $e_1$-neighborhoods have total length $O(\ell(e_1))$; at $e_1=0$ there is no first-scalar disagreement.

On the second scale put
$$
 W=t^2w=|a u^2-d|,\qquad a=1+c,\quad d=t^2c,\quad B=|d|.
 \tag{41}
$$
If $|c|>1/2$, both second reports are bounded away from zero on $u\le U_0$ and reject for large $t$. Otherwise $a\ge1/2$.
On each of the at most two monotone inverse branches, $a u^2=d\pm W\ge0$. Since $|d\pm W|\ge|W-B|$, inverse length is bounded by $C|W-B|^{-1/2}\,dW$, with an integrable square-root endpoint.
Let $e=e_2>0$. Centers at most $4e$ consolidate into $[0,5e]$, whose integral against this kernel is $O(\sqrt e)$ for every $B$.
The $O(1)$ centers in $[B/2,2B]$ each contribute $O(\sqrt e)$. For centers $s<B/2$ with $s>4e$, their neighborhoods have distance at least $3B/8$ from $B$.
Their combined contribution is at most $Ce(1+\log(B/e))/\sqrt B=O(\sqrt e)$; such centers require $B>8e$. For $s>2B$, the contribution is $O(e/\sqrt s)$; summing geometrically over multiplicative bands beginning above $4e$ gives $O(\sqrt e)$.
This also covers $B=0$ by omitting empty classes. At $e_2=0$ no second-scalar disagreement occurs.
The bounded density proves (37).

**Endpoint-safe empirical cover.** Write
$$
 L=\log T,\quad K=\left\lfloor\frac L{4\log6}\right\rfloor,\quad
 E_T=T^{-3/4}L,\qquad
 \mathcal S(t,T)=\frac tK\log\frac{\mathrm eK}{t}+L^{-1}+KE_T.
 \tag{42}
$$
Use $q_1=\max(e_1,t/K)$ and $q_2=\max(e_2,(t/K)^2)$. Consolidate first endpoint centers below $4q_1$ into $[0,5q_1]$ in $u$, and second centers below $4q_2$ into $[0,5q_2]$ in $W$.
Keep width $e_i$ around all other centers. Any enlargement adds $O(t/K)$ to the total $u$-length, by the same inverse square-root bound for the second low end.
The normalized Haar mass of the cover is $O(\ell(e_1)+\sqrt{e_2}+t/K)$. There are $O(1+\log(K/t))$ remaining first intervals.
For the second, if $B=O(1+U_0^2)$, relevant centers lie between $4q_2$ and a fixed constant. If $B$ is larger, they lie in $[B/2,2B]$, giving only $O(1)$ centers.
Each second interval has at most two inverse intervals in $u$, and passage to phase through $u=t|\cos\pi x|$ at most doubles the count. Thus the cover is a union of $M=O_{r,\sigma}(1+\log(K/t))$ phase intervals, regardless of the shape of the noisy decision set.

Use the public endpoint-safe degree-$K$ interval majorants of A, (12)–(14). For this cover a nonnegative majorant has integral excess $O(M/K)$ and $L^1$ norm $O((\ell(e_1)+\sqrt{e_2}+t/K)/t+M/K)$.
The accepted mode input, under the named classical RH premise, is
$$
 \frac1{N(T)}\sum_{0<\gamma\le T}e^{2\pi i l x_\gamma}
 =-\frac{T\log2}{2\pi N(T)}2^{-|l|/2}+O(E_T),\quad
 0<|l|\le K,\qquad x_\gamma=\{\gamma\log2/(2\pi)\}.
 \tag{43}
$$
Zeros are counted with analytic multiplicity and the inclusive cutoff $0<\gamma\le T$. The varying-base sharp-height Landau estimate supplies the uniform remainder; a fixed-base limit would not suffice.
The absolute main terms sum to $O(L^{-1})$, since $N(T)\asymp T\log T$. Each majorant coefficient is bounded by its $L^1$ norm, so integration against the empirical measure adds its norm times $O(L^{-1}+KE_T)$.
After multiplication by $t$, the resulting bound is (38), since $tM/K$ is the first term of $\mathcal S$ up to constants and all normalized norms are bounded. The majorants bound closed intervals pointwise; no empirical endpoint is dismissed as having Haar measure zero. $\square$
:::

Only sufficiency of these preparation moduli is used here. In particular the explicit budget after (34) gives $e_1\le t^{-1-\nu}$, $e_2\le t^{-\nu}$ and $\ell(e_1)+\sqrt{e_2}=O_\nu(t^{-\nu/2})$.

## 9. Independent full-slot calibration and transfer

The two terminal probes recover scalars; they do not measure a Clairaut inverse norm. On a finite union of closed trimmed bands, the public compact-family geometry provides a common positive prefix and spanning menu.
The momentum intervals are
$$
 P_{j,\sigma}=[f_je^{\sigma-b},f_je^{-\sigma}]
 =[r\lambda^{-j}e^\sigma/\sqrt2,r\lambda^{-j}e^{-\sigma}],\qquad f_j=r\lambda^{-j}.
 \tag{44}
$$
For a forward full slot $g_i$ and its reverse, starting from the same calibrated meridional unit probe $\xi$, use
$$
 \frac{\pi(g_i)\xi-\pi(g_i^{-1})\xi}{2\sin h}=K_i\xi,\qquad
 \langle(w\wedge v)\xi,(w\wedge v')\xi\rangle
 =\langle w,\xi\rangle^2\langle v,v'\rangle+\langle v,\xi\rangle\langle v',\xi\rangle.
 \tag{45}
$$
Here $w$ in the wedge denotes a unit geometric axis, separately from the scalar $w_c(z)$. On $v\perp w$, the singular values are $1$ and $|\langle w,\xi\rangle|$, the latter repeated in the remaining directions.
The orthogonal common prefix preserves this Gram calculation. Multiplication of the column matrix by $G_D^{-1/2}$ and reciprocal least singular value give $A_D$.
The public uniform small-scale expansions give $A_D/A\to1$ on each such compact finite family. Choose the geometric scale $D$ first to achieve half of a prescribed common relative error $\eta$.
Then, on that fixed finite family, choose decoded-vector accuracy $\delta_{\rm cal}$ so that the remaining half follows from
$$
 B_D=\frac{\sqrt3\,\delta_{\rm cal}\|G_D^{-1/2}\|}{|\sin h|},\qquad
 p=A_DB_D<1,\qquad
 \left|\frac{\widehat A}{A_D}-1\right|\le\frac p{1-p}.
 \tag{46}
$$
Indeed $s_{\min}=1/A_D$ changes by at most $B_D$; inversion gives the last inequality. Choose $\eta_{\rm geom}\le\eta/4$ and $p/(1-p)\le\eta/4$ for $0<\eta\le1$, so their product errors sum to less than $\eta$.
All suprema range over both retained probe families, including perturbed retained scalars. Finiteness and compactness allow a uniform vector accuracy after $D$ is fixed.
This is a sufficient perturbation bound, not a necessary condition. The slot angle $h$ and menu Gram matrix $G_D$ require physical calibration; address counts do not supply them.

With common relative bound $|\widehat A/A-1|\le\eta<1$, at the reported scalars, the measured event is sandwiched by exact-norm events at
$$
 \tau_+=t/(1-\eta),\qquad \tau_-=t/(1+\eta),\qquad
 \widehat E_{\tau_+}\subset E_{\rm measured}\subset\widehat E_{\tau_-}.
 \tag{47}
$$
For $\eta\le1/2$ the exact threshold strip has normalized Haar mass
$$
 O_{r,\sigma}(\eta+\sqrt{t\eta}).
 \tag{48}
$$
To see this, on a trim and at $A\asymp t$, $|d\log A/ds|$ is bounded above and below by positive constants. First threshold strips have $s$-width $O(\eta)$ and total $u$-length $O(\eta)$ by the geometric band sum.
For a second strip on first-tail support, (40) gives $w\asymp1/t$, while $z=O(1/t)$, so $|c|\asymp1/t$. Its logarithm varies over $O(1/t)$ as $u$ varies in a bounded interval; only $O(1)$ second bands contribute.
Each strip has $w$-width $O(\eta/t)$, hence $u^2$-width $O(t\eta)$ and $u$-length $O(\sqrt{t\eta})$, including a zero at the endpoint. The same interval truncation and public majorants used in A, (12)–(14), apply to either pair of comparable thresholds.
They give the empirical strip bound with additional $O(\mathcal S(t,T))$, without any $1/t$ model-replacement error.

Apply the two-scale comparison (37)–(38) to both sides of (47). All shifted hypotheses must hold together:
$$
 e_1\le(1-\eta)/4,\qquad e_2\le(1-\eta)^2/4,\qquad
 t/(1-\eta)\le K/4.
 \tag{49}
$$
The restrictions $t\le K/8$, $\eta\le1/2$ imply the last condition and comparability of thresholds; the first two check the rescaled scalar errors explicitly. The normalized Haar comparison is bounded by $C_{r,\sigma}(\ell(e_1)+\sqrt{e_2}+\eta+\sqrt{t\eta})$.
The same-height empirical comparison adds $O_{r,\sigma}(\mathcal S)$. Thus $e_1,e_2\to0$, $t\eta\to0$ and $t=o(\log T)$ suffice.

To relate this comparison to the prior exact law, retain its exact second probe. Put $R_\sigma(s)=\mathbf1_{\{\sigma<s<b-\sigma\}}$, $U=2G+1$, and
$$
 \begin{aligned}
 s_v(u)&=b\{(v-\log u)/b\},\qquad
 m_v(u)=R_\sigma(s_v(u))\mathbf1_{\{u<g(s_v(u))\}},\\
 \mathcal K_{t,c}(v)&=\frac2\pi\int_0^U m_v(u)
 \Psi_t\!\left(\left|(1+c)u^2/t^2-c\right|\right)\,du.
 \end{aligned}
 \tag{50}
$$
A nonretained residue is set to zero before evaluating $g$. The public law A, (7), states uniformly in the common registered $c$ that
$$
 tJ_c(t)=\mathcal K_{t,c}(\log t)+O_{r,\sigma}(t^{-1}),\qquad
 tJ_{T,c}(t)=\mathcal K_{t,c}(\log t)+O_{r,\sigma}(t^{-1}+\mathcal S(t,T)).
 \tag{51}
$$
The $1/t$ term comes from replacing the exact first event by its rescaled model, not from the same-height measurement comparison. No second strict threshold, trim, cancellation zero or lower-order inverse-norm term is removed in (50).
Uniformity permits $c$ to depend on height but requires it to be fixed across each sample, rather than chosen separately for each zero.

## 10. Smallest common band family

A finite set $F\subset\mathbb N_{>0}$ is shared by both readings, all phases and every registered $c$. On indices in $F$ use the same strict decision (35); outside $F$ reject.
With exact scalars and norms let $J_c^F(t)$ be the Haar mean and define
$$
 N(t,\varepsilon)=\min\{|F|:\ \sup_{-1\le c\le1}t(J_c(t)-J_c^F(t))\le\varepsilon\}.
 \tag{52}
$$
The set may have holes. Its lower bound does not apply to a device evaluating omitted bands by another method, or choosing its set after learning $c$.

Under the frozen classical RH premise, let $J^F_{T,c}(t)$ be the exact restricted frequency on the same phases $0<\gamma\le T$, normalized with analytic multiplicity. With the strict decision (35) and the common set convention of (52), define
$$
 N_T(t,\varepsilon)=\min\{|F|:\ \sup_{-1\le c\le1}t(J_{T,c}(t)-J^F_{T,c}(t))\le\varepsilon\}.
 \tag{65}
$$

::: {.theorem #thm-ou-clairaut-common-band-count title="Minimum common band count for Haar and finite-height samples" status="written-proof" proof="pf-ou-clairaut-common-band-count" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 6" request="https://github.com/the-omega-institute/trureturing-requests/issues/4779"}
Equation (2) holds uniformly for large $t$ and $0<\varepsilon\le\varepsilon_0(r,\sigma)$.
A set of that size also supports measured decisions with normalized Haar error at most $\varepsilon$ if each scalar error is at most $\kappa\varepsilon^2/t^2$ and the common relative norm error is at most $\kappa\varepsilon^2/t$, for sufficiently small fixed $\kappa=\kappa(r,\sigma)>0$. Under the frozen classical RH premise and $t\le K/8$, the same-height measured empirical upper bound is $\varepsilon+O_{r,\sigma}(\mathcal S(t,T))$.
There is also a constant $C>0$ depending only on $r,\sigma$. Uniformly for sufficiently large $t,T$ and $Ct/\log T\le\varepsilon\le\varepsilon_0$,
$$
 N_T(t,\varepsilon)=\frac{\log t+2\log(1/\varepsilon)}b+O_{r,\sigma}(1).
 \tag{66}
$$
:::

::: {.proof #pf-ou-clairaut-common-band-count}
**Upper bound.** Set
$$
 H=4(G+1),\qquad d=\kappa\varepsilon^2/t^2,\qquad
 F=\{j:[\lambda^{-j},\lambda^{1-j}]\cap[d,H/t]\ne\varnothing\}.
 \tag{53}
$$
By (40), on a trim with $\zeta>H/t$ the norm is below $t/2$ for large $t$. Even relative overestimation by $1/2$ cannot accept such a report.
Reject above $H/t$, and replace any reported scalar below $d$ by zero before applying the strict decision. All other reports lie in bands of $F$; their closed trimmed ranges are compact inside the open bands and form the finite family required in Section 9. Denote this measured procedure by $\widehat J_c^F$ and its empirical mean by $\widehat J_{T,c}^F$.
The number of indices is
$$
 |F|=\frac{\log(H/(td))}b+O(1)
 =\frac{\log t+2\log(1/\varepsilon)}b+O_{r,\sigma}(1).
 \tag{54}
$$
Replacing a low report by zero increases each scalar bound by at most $d$. Consequently take
$$
 e_1=2\kappa\varepsilon^2/t,\qquad e_2=2\kappa\varepsilon^2,\qquad
 \eta=\kappa\varepsilon^2/t.
 \tag{55}
$$
Choose $\varepsilon_0\le1$ and then $\kappa$ small. For all large $t$, (55) gives $\eta\le1/2$, $e_1\le(1-\eta)/4$, $e_2\le(1-\eta)^2/4$; $t\le K/8$ gives the shifted height bound (49).
The normalized error is at most a constant times
$$
 \ell(e_1)+\sqrt{e_2}+\eta+\sqrt{t\eta}\le\varepsilon,
 \tag{56}
$$
by $x\log(\mathrm e/x)\le2\sqrt x$ for $0<x\le1$ and a sufficiently small $\kappa$. Sections 8–9 therefore give $t|\widehat J_c^F-J_c|\le\varepsilon$ and, at the same height, $t|\widehat J_{T,c}^F-J_{T,c}|\le\varepsilon+C_{r,\sigma}\mathcal S(t,T)$; no interval count for the noisy report set is needed.
For exact readings, this cutoff procedure is a subset of the decision using $F$ alone. Its loss bounds the loss of $F$, proving the exact upper bound in (52).

For realization choose $D$ first on this entire finite compact family, then $\delta_{\rm cal}$ in (46) to give (55). Take lift accuracy $d/8$ and each terminal noise bound at most $d/\sqrt3$ in (33).
Then both scalar errors are at most $d$, and the preparation cost is $O_{r,\sigma}(1+\log t+\log(1/\varepsilon))$ firings per phase, excluding calibration and word search. For $\varepsilon=t^{-\nu/2}$, this gives $(1+\nu)\log t/b+O_{r,\sigma}(1)$ bands and a normalized preparation error of order $O(t^{-\nu/2})$.
Combining the measured same-height upper bound with (51) gives
$$
 t\widehat J_{T,c}^{F}(t)=\mathcal K_{t,c}(\log t)
 +O_{r,\sigma}(\varepsilon+t^{-1}+\mathcal S(t,T)).
 \tag{57}
$$
The extra $t^{-1}$ enters only through the exact law (51). Equation (57) bounds the measured error from above.

**Lower bound for arbitrary finite sets.** Let
$$
 m_j=\lambda^{1-j}e^{-b/2}.
 \tag{58}
$$
If band $j$ is omitted, every exact accepted phase whose second scalar lies there is lost, regardless of the other indices of $F$. Other bands cannot compensate because its exact restricted event is a subset of the original event.
The Haar density of $z$ is $2/(\pi\sqrt{1-z^2})\ge2/\pi$. First take
$$
 t^{-2}\le m_j\le g_* /(2t),\qquad c=-m_j,\qquad
 w=m_j+(1-m_j)z^2.
 \tag{59}
$$
Fix $a>0$ with $a<g_*$ and $a^2<b/2-\sigma$. On $a/(\lambda t)<z<a/t$,
$$
 0\le\log(w/m_j)\le z^2/m_j\le a^2.
 \tag{60}
$$
Thus $w$ remains in the strict trim of band $j$ and $w\le g_* /(2t)+a^2/t^2<g_*/t$ for large $t$. Also $z<g_*/t$; both threshold conditions are automatic whenever their trims hold by (40).
Across this first shell, $-\log z$ traverses one full period $b$, with trim length exactly $b-2\sigma$, independently of its starting residue. Since $|dz|=z|d\log z|$, omitting $j$ loses normalized mass at least
$$
 C_0=\frac{2a}{\pi\lambda}(b-2\sigma)>0.
 \tag{61}
$$
For $\varepsilon_0<C_0$, every index in (59) is forced. There are $\log t/b+O_{r,\sigma}(1)$ such indices.
Each witness uses one common $c$ throughout its sample; different omitted indices may test the same universal set using different $c$.

For the smaller scales choose fixed $0<q<1$ so that $\sqrt{qe^{b/2}}<g_*$. For $m_j\le q/t^2$ use $c=0$, so $w=z^2$, and write
$$
 -\log w=(j-1)b+s,\qquad
 z=\sqrt{m_j}e^{(b/2-s)/2},\qquad
 -\log z=\tfrac12((j-1)b+s).
 \tag{62}
$$
Again $z<g_*/t$ and $w<g_*/t$ for large $t$, so both thresholds are automatic on the trims. If $j-1$ is even, both trims hold on $2\sigma<s<b-\sigma$.
If $j-1$ is odd, both hold on $\sigma<s<b-2\sigma$. Both intervals have positive length $b-3\sigma$; this is where the hypothesis $\sigma<b/3$ is essential.
Since $|dz|=(z/2)ds$ and $z\ge e^{-b/4}\sqrt{m_j}$, omitting $j$ loses normalized mass at least
$$
 C_*t\sqrt{m_j},\qquad C_*=\frac{e^{-b/4}(b-3\sigma)}\pi>0.
 \tag{63}
$$
Every index satisfying
$$
 \frac{4\varepsilon^2}{C_*^2t^2}\le m_j\le\frac q{t^2}
 \tag{64}
$$
is therefore forced, since omission loses at least $2\varepsilon$. Decrease $\varepsilon_0$ so that this range is nonempty.
It is disjoint from (59) and contains $2\log(1/\varepsilon)/b+O_{r,\sigma}(1)$ indices, because consecutive $\log m_j$ differ by $b$. The bounded gap between the two ranges costs only $O_{r,\sigma}(1)$ indices.
Adding the two forced counts proves (2) even when $F$ is non-contiguous.

**Exact omission at finite height.** By [the interval estimate in A](https://github.com/the-omega-institute/trureturing-books/blob/a15b5197ce6fc69451e4f6048fcde44e324272e5/books/omega-unification/en/appendix-g-clairaut-axis-tolerance.md#L538), the empirical mass of any open circle interval differs from its length by $O(1/\log T)$ uniformly in the endpoints. The degree-$K$ one-sided trigonometric polynomials bound the interval pointwise with error $O(K^{-1}+L^{-1}+KE_T)$ by (42)–(43). Decreasing open intervals give the same bound for closed intervals and singletons. A bounded number of intervals can be partitioned into disjoint intervals before summation, keeping any sample atoms at endpoints. Since $z=|\cos\pi x|$ is monotone on each side of the half-turn, a $z$ interval has at most two phase intervals as preimages.

Take $F$ from (53). Both accepted scalars are at most $H/t$ by (40). Every exact loss from omission belongs to
$$
 \{z\le d\}\ \cup\ \{z\le H/t,\ w_c(z)\le d\}.
 \tag{67}
$$
The first set has length $d$ in $z$. If $|c|>1/2$, then $w_c(z)\ge |c|-2H^2/t^2>d$ and the second set is empty. Otherwise $1+c\ge1/2$, so $z^2$ belongs to one interval of length at most $4d$. Its nonnegative square-root preimage has length at most $2\sqrt d$, even at zero. The density preceding (61) is bounded on $[0,H/t]$. The cover by at most four phase intervals gives
$$
 \sup_c t(J_{T,c}-J^F_{T,c})\le C_1\sqrt\kappa\,\varepsilon+C_2t/\log T.
 \tag{68}
$$
Choose $\kappa$ small and then $C$ large so each term is at most $\varepsilon/2$. Equation (54) gives the upper bound.

For necessity transfer the witness for each missing band. In (59) the first logarithmic interval spans one period, leaving at most two intervals after strict trimming. Thus the witness in (60)–(61) occupies at most four phase intervals. The normalized empirical loss is at least $C_0-C_3t/\log T$, strictly greater than $\varepsilon$ after taking $\varepsilon_0\le C_0/4$ and increasing $C$. For (64), each parity in (62) uses one $s$ interval, hence at most two phase intervals. By (63) the loss is at least $2\varepsilon-C_4t/\log T>\varepsilon$ for $C>C_4$. All constants can depend only on $r,\sigma$. The chosen $c$ for each omission is fixed over the whole sample. Omission can only shrink the accepted event, so both disjoint forced ranges are still required in full. Adding their counts proves (66). $\square$
:::

The finite-height count compares two exact decisions on the same sample. The measured guarantee retains (55)–(57), with full-slot geometric calibration independent of terminal readout.
