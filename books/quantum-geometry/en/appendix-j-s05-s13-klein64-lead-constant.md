# J.5.13 The lead constant with cross-sheet coherence: a trapping region, a closed-form lower bound and a comparison system {#sec-klein64-lead-constant}

Item 3 of Result 8 in [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat) gives two sufficient conditions under which a large enough lead always wins: if the ratio $u_0$ of the weight of the lighter share to the largest eigenvalue of the heavier share is below $u_*=\tfrac1{16}(1-c)(1+7c)$, or if $c<\sqrt{4/7}$ and the ratio of the weights of the two shares exceeds $r_Q(c)$, then the lighter share dies out geometrically along every gate sequence. Write $r_{\mathrm{best}}(c)$ for the best constant, the infimum of the numbers $r$ such that a share whose ratio of weights exceeds $r$ wins along every gate sequence. Without cross-sheet coherence the answer is $4$ (item 4 of Result 7): the relative size of a share's trace after squaring is governed by $\operatorname{Tr}\sigma^2$, which lies between $\tfrac14$ (spread over four slots) and $1$ (concentrated on one slot), so one beat pulls the logarithm of the lead back by at most $\ln4$, while the logarithm of the lead doubles at every beat. With cross-sheet coherence, the two conditions of item 3 of Result 8 and the example $R_3$ alone only place $r_{\mathrm{best}}(c)$ between $\max\bigl(4,R_3(c)\bigr)$ and $\min\bigl(r_Q(c),\,64/((1-c)(1+7c))\bigr)$; at $c=0.6$ this is $[5,\ 8.465]$. By how much does coherence really raise the lead that is needed?

The answer has two sides. Lower bounds: for every $0<c\le1$, $r_{\mathrm{best}}(c)\ge\varrho_1(c)=\tfrac12\bigl(3c^2+\sqrt{9c^4+27c^2+64}\bigr)>4$, so cross-sheet coherence raises the lead that is needed for every $c>0$; multi-beat certificates give larger lower bounds at a number of values of $c$, for example $r_{\mathrm{best}}(0.6)\ge6.0013$; and as $c\to1^-$, $\liminf r_{\mathrm{best}}(c)\ge19$. All these lower bounds come from a symmetric five-slot family and a trapping region inside it. Upper bounds: for $0<c\le\tfrac1{10}$, $r_{\mathrm{best}}(c)\le4+\tfrac{75}{32}c^2+209c^4$, hence $r_{\mathrm{best}}(c)=4+\tfrac{75}{32}c^2+O(c^4)$, and the order of the remainder cannot be lowered; together with a comparison system this gives upper bounds strictly below $r_Q(c)$ on $0<c\le0.44$, for example $r_{\mathrm{best}}(0.3)\le4.30537$. In terms of $u$, the best threshold is at most $\tfrac14$ for every $c$, and its upper limit as $c\to1^-$ is at most $\tfrac15$. The exact value is only conjectured: it should equal the critical ratio of the five-slot family, which numerically tends to $19$ as $c\to1$.

| $c$ | $\varrho_1(c)$ | certified lower bound | upper bound of this page | lower bound from J.5 alone $\max(4,R_3)$ | upper bound from J.5 alone |
| --- | --- | --- | --- | --- | --- |
| $0.1$ | $4.02346$ | $4.023560\ldots$ | $4.02459$ | $4$ | $4.04769$ |
| $0.2$ | $4.09406$ | $4.102488\ldots$ | $4.10926$ | $4$ | $4.20123$ |
| $0.3$ | $4.21247$ | $4.262311\ldots$ | $4.30537$ | $4$ | $4.49852$ |
| $0.4$ | $4.37976$ | $4.565550\ldots$ | $4.7604$ | $4$ | $5.03311$ |
| $0.5$ | $4.59734$ | $5.125502\ldots$ | $5.96562$ | $4.25$ | $6.05505$ |
| $0.6$ | $4.86685$ | $6.001319\ldots$ | — | $5$ | $8.46459$ |
| $0.7$ | $5.19008$ | $7.246357\ldots$ | — | $5.71733$ | $19.6052$ |
| $0.8$ | $5.56886$ | $9.041911\ldots$ | — | $6.45295$ | $48.4848$ |
| $0.9$ | $6.00496$ | $11.905934\ldots$ | — | $7.21331$ | $87.6712$ |

The certified lower bound is the initial ratio from the first table of Section 3; the upper bound of this page is the one given by the comparison system of Section 7 at that point, and a dash means that this page has no upper bound better than J.5; $\varrho_1$ and the two columns from J.5 alone are values rounded to five decimal places. The upper bound from J.5 alone is $\min\bigl(r_Q(c),\,64/((1-c)(1+7c))\bigr)$, and only the second term for $c\ge\sqrt{4/7}$.

Evidence. Sections 1, 2, 4 and 6, the two upper bounds of Section 5 and the last item of Section 3 are manual derivations; the results of J.5 they use are items 1, 2 and 3 of Result 8 and the eight-dimensional co-moving coordinates from the proof of its item 4 (Section 3 also uses item 3 with the two shares swapped), item 3 of Result 7, the two readings, how the gates act on the square, and the beat in co-moving coordinates. The uniqueness of the crossing in Section 2, the two certificate tables of Section 3 and the comparison system of Section 7 are computer-assisted proofs; their dependencies are stated there. The critical ratio of the family, the fate of the critical orbits, the values as $c\to1$ and the search outside the family are numerics only (`NUM`), in Section 8. That the exact value equals the critical ratio of the family is a conjecture (Section 9). Every conclusion starts from the reading of J.5 that keeps the gate labels (`MODEL`); the paragraphs on why are marked as interpretation.

**Notation.** From J.5: $c=1-\eta$; $D_\eta$; $\Theta(R)=R^2/\operatorname{Tr}R^2$; the gates, the signed permutation gates and the half-integer gates (how the gates act on the square); co-moving coordinates and the current row (the beat in co-moving coordinates); from Result 8, $A,D,B$ (carried along with the sheet swaps, the first share being the initial $A$), $u=\operatorname{Tr}D/\lambda_{\max}(A)$ with initial value $u_0$, $u_*$, $\sigma_A,\sigma_D$, $x=\operatorname{Tr}\sigma_A^2$, $y=\operatorname{Tr}\sigma_D^2$, $x_\lambda$, $r_Q(c)$, $r_{\mathrm{best}}(c)$ and $R_3(c)$; a share wins when the weight of the lighter share tends to zero (item 3 of Result 7). Notation introduced here is local to this page: the $4\times4$ all-ones matrix $J_4$ and the all-ones vector $\mathbf 1$; the parameters $a,b,g,\delta$ of the five-slot family and $h=a+b$ (in J.5, $a$ is the weight of the first sheet, $b$ indexes rows, and $h$ is a half-integer vertex; the $g$ here is exactly the trace of the cross-sheet block, as for the $g$ of J.5); the trapping region $\mathfrak T$; the ratio $q=\delta/h$ and the increment $\varphi(q)$; the closed-form lower bound $\varrho_1(c)$, the initial ratio $\varrho_0$ of a certificate and the critical ratio $\varrho_{\mathrm{crit}}(c)$ of the family (this $\varrho$ has nothing to do with the polarization $\varrho$ of the channels from a vertex to a root in J.5); $r,s,\lambda,\beta,M,N_1,\nu,\Omega,\Phi,\underline N_1,s_Q$ in Sections 6 and 7, the quadratic $k_c$ in Section 6, and $m,p,p_m,\varkappa,\Psi_r,\underline x,\mathcal S_n,\underline r_n,\varkappa_n,r_{\mathrm{cmp}}(c)$; $\lambda=a+4b$ (not necessarily $\lambda_{\max}(A)$ there), $\theta$, $R$ and $F$ in Sections 4 and 5, and $x$, $x_+$ in Section 8 (unrelated to $M$, $N_1$, $\beta$, $\nu$, $\Omega$, $\Phi_m$, $\Psi$, $\varkappa$, $m$, $p$ of J.5, to the $\theta$ of Result 8 and to the $x_+$ of Result 5).

## The symmetric five-slot family and the trapping region

**The five-slot family (manual derivation).** The five-slot family is

$$
A=aI_4+bJ_4,\qquad D=\delta\,e_1e_1^{\!\top},\qquad B=g\,\mathbf 1e_1^{\!\top}.
$$

The slots used are the four of the first sheet and $e_1$ of the second. $h=a+b$ is the diagonal entry of $A$, $\operatorname{Tr}A=4h$, $\operatorname{Tr}D=\delta$, and the ratio of the weights of the two shares is $4h/\delta$.

1. Positivity. The characteristic polynomial is $x^3(x-a)^3\bigl(x^2-(a+4b+\delta)x+(a+4b)\delta-4g^2\bigr)$, so this is a state (up to normalization) if and only if $a\ge0$, $a+4b\ge0$ and $4g^2\le(a+4b)\delta$. The largest eigenvalue of $A$ is $\max(a,\ a+4b)$.
2. One beat. With signed permutation gates only, the current row in co-moving coordinates is always the axis row (how the gates act on the square in J.5: none of the $32$ signed permutation gates moves the axis row); co-moving coordinates apply to the whole eight-dimensional state (proof of item 4 of Result 8 in J.5), so one beat is dephasing in the computational basis (the whole cross-sheet block is multiplied by $c$), followed by squaring and normalizing. The five-slot family is invariant under this beat, and the unnormalized beat is

   $$
   h'=h^2+3c^2b^2+c^2g^2,\qquad b'=c\,(2hb+2cb^2+cg^2),\qquad g'=c\,g\,(h+3cb+\delta),\qquad \delta'=\delta^2+4c^2g^2 .
   $$

Proof. Item 1: the three directions of $\mathbf 1^\perp$ and $e_2,e_3,e_4$ of the second sheet give the eigenvalues $a$ (three times) and $0$ (three times); the remaining two directions are $\tfrac12\mathbf 1$ in the first sheet and $e_1$ in the second, and the block on them is $\bigl(\begin{smallmatrix}a+4b&2g\\2g&\delta\end{smallmatrix}\bigr)$. Item 2: after dephasing, the block of the first share is $(h-cb)I_4+cbJ_4$, the cross-sheet block is $cg\,\mathbf 1e_1^{\!\top}$, and $D$ is unchanged; squaring block by block with $J_4^2=4J_4$ and $\mathbf 1e_1^{\!\top}e_1\mathbf 1^{\!\top}=J_4$, the three blocks keep the shape of the five-slot family, with the coefficients above.

**The trapping region (manual derivation).** Among the states of the five-slot family let $\mathfrak T=\{\delta\ge h,\ g\ge\lvert b\rvert\}$, and let $0<c\le1$. Then $\mathfrak T$ is forward invariant under the beat above. Hence once a state of the five-slot family enters $\mathfrak T$, with signed permutation gates only the ratio of the weights of the two shares never exceeds $4$ again, the weight $\delta/(4h+\delta)$ of the second share never drops below $\tfrac15$, and the first share does not win.

Proof. The beat is homogeneous of degree two in $(h,b,g,\delta)$ and $\mathfrak T$ is a cone, so normalization does not affect membership. If $h=0$, positivity forces $a=b=g=0$, and after a beat still $h=b=g=0$. Otherwise take $h=1$, so $-\tfrac13\le b\le1$ and $4g^2\le(1+3b)\delta$, and assume $\delta\ge1$ and $g\ge\lvert b\rvert$. First, $\delta'-h'=\delta^2-1+3c^2(g^2-b^2)\ge0$. Second, $g'\mp b'=c\,P_\mp(c)$, where

$$
P_-(c)=g(1+\delta)-2b-c\,(g-b)(g-2b),\qquad P_+(c)=g(1+\delta)+2b+c\,(g+b)(g+2b)
$$

are both affine in $c$, so only the ends $c=0$ and $c=1$ need checking. At $c=0$: $g(1+\delta)\mp2b\ge2g-2\lvert b\rvert\ge0$. $P_-(1)$ with $b\ge0$: since $1+3b\le4$, $\delta\ge\max(1,g^2)$; if $g\le1$, $P_-(1)\ge2g-2b-(g-b)(g-2b)=(g-b)(2+2b-g)\ge0$; if $g>1$, $P_-(1)\ge g+g^3-2b-(g-b)(g-2b)=g^2(g-1)+g(1+3b)-2b(1+b)\ge(1+3b)-2b-2b^2=(1+2b)(1-b)\ge0$. $P_-(1)$ with $b=-\tilde b<0$ ($\tilde b\le\tfrac13$): since $1-3\tilde b\le1$, $\delta\ge\max(1,4g^2)$, and $P_-(1)=g(1-3\tilde b)+2\tilde b(1-\tilde b)+g\delta-g^2\ge g(1-3\tilde b)+2\tilde b(1-\tilde b)+g\bigl(\max(1,4g^2)-g\bigr)\ge0$. $P_+(1)$: for $b\ge0$ every term is nonnegative; for $b=-\tilde b<0$, $P_+(1)=g(1+\delta)-2\tilde b+(g-\tilde b)(g-2\tilde b)$; if $g\ge2\tilde b$, both terms are nonnegative ($g(1+\delta)-2\tilde b\ge2(g-\tilde b)$), and if $\tilde b\le g<2\tilde b$, $P_+(1)\ge2(g-\tilde b)-\tilde b(g-\tilde b)=(g-\tilde b)(2-\tilde b)\ge0$. Hence $g'\ge\lvert b'\rvert$.

**Why this rules out a win.** If, for some state with ratio of weights $\varrho$, the first share does not win along some gate sequence, then no $r<\varrho$ satisfies the definition of $r_{\mathrm{best}}$ (the definition uses a strict inequality, so the state with ratio $\varrho$ itself counts), and so $r_{\mathrm{best}}(c)\ge\varrho$. All the lower bounds of Sections 2 to 4 arise this way: a state of the five-slot family enters $\mathfrak T$ within finitely many beats, with signed permutation gates only. The same gate sequence is the one J.5 uses to prove $R_3(c)$ (item 3 of Result 8).

## A closed-form lower bound

**Entering in one beat (manual derivation).** For every $0<c\le1$,

$$
r_{\mathrm{best}}(c)\ \ge\ \varrho_1(c)=\tfrac12\Bigl(3c^2+\sqrt{9c^4+27c^2+64}\Bigr)=4+\tfrac{75}{32}c^2+\tfrac{1575}{8192}c^4-\tfrac{42525}{1048576}c^6+O(c^8).
$$

Take $h=1$, $b=\tfrac38\delta$, $4g^2=(1+3b)\delta$ (full coherence), and $\delta=\delta_*(c)$ the positive root of $(1+\tfrac{27}{64}c^2)\delta^2+\tfrac34c^2\delta-1=0$: this state has ratio of weights $4/\delta_*=\varrho_1(c)$, and with signed permutation gates only it enters $\mathfrak T$ after one beat. Moreover, within the five-slot family, the largest ratio of weights of a state that enters $\mathfrak T$ in one beat is exactly $\varrho_1(c)$. At $c=1$, $\delta_*=\tfrac8{13}$ and $\varrho_1=\tfrac{13}2$.

Proof. $\delta'-h'=\delta^2-1+3c^2(g^2-b^2)$, and positivity gives $g^2-b^2\le\tfrac14(1+3b)\delta-b^2$, whose right side is largest at $b=\tfrac38\delta$, with value $\tfrac14\delta+\tfrac9{64}\delta^2$ (for $\delta\le1$ this $b$ lies in $[-\tfrac13,1]$). So for a given $\delta$, the five-slot family contains a state with $\delta'\ge h'$ after one beat if and only if $(1+\tfrac{27}{64}c^2)\delta^2+\tfrac34c^2\delta-1\ge0$, that is $\delta\ge\delta_*$; with $r=4/\delta$ this is $4r^2-12c^2r-(64+27c^2)\le0$, that is $r\le\varrho_1(c)$. Since $\delta'\ge h'$ is necessary for entering $\mathfrak T$, this gives one side of the maximum. For the other side one checks $g'\ge\lvert b'\rvert$ at $b=\tfrac38\delta$ with full coherence, which we do for all $\delta>0$. There $b'=\tfrac{c\delta}{16}(9c\delta+4c+12)>0$, so it suffices that $g'\ge b'$, that is $P_-(c)\ge0$; $P_-$ is affine in $c$, so look at the two ends. $P_-(0)=g(1+\delta)-\tfrac34\delta$, both terms nonnegative, and the difference of their squares is $\tfrac{\delta}{32}(9\delta^3+26\delta^2+7\delta+8)>0$. $P_-(1)=g(1+\tfrac{17}8\delta)-(\delta+\tfrac9{16}\delta^2)$, and the difference of the squares is $\tfrac{\delta}{2048}(7\delta+8)(279\delta^2+32\delta+64)>0$.

**Comparison with $R_3$.** $\varrho_1(c)>4$ for every $c>0$, so the lower bound $4$ is not the best for any $c>0$. $R_3(c)$ enters only for $c\ge6\sqrt2-8\approx0.4853$; on that range the two cross exactly once, and the crossing $c=0.568957\ldots$ is a numerical root; the uniqueness of the crossing is a computer-assisted proof: interval arithmetic checks that the derivative of $R_3-\varrho_1$ in $c$ is positive throughout $6\sqrt2-8+10^{-9}\le c\le1$, while on the short piece at the left end $R_3<4.1<\varrho_1$ (this depends on the program implementing interval arithmetic, is not a formal verification, and has a single implementation), with $\varrho_1$ larger below and $R_3$ larger above; for example $\varrho_1=4.5973>R_3=4.25$ at $c=0.5$, and $\varrho_1=6.0050<R_3=7.2133$ at $c=0.9$. The certificates of the next section exceed both at every $c$ listed.

## Multi-beat certificates

**The first sheet does not win (computer-assisted proof).** Each row of the table below is a rational initial state ($h=1$) satisfying the three positivity inequalities; iterating the beat above exactly in rational arithmetic (over a common denominator at each beat, with integer additions and multiplications only), the state satisfies $\delta\ge h$ and $g\ge\lvert b\rvert$ for the first time at beat $N$. By the trapping region, the first share then does not win with signed permutation gates only, so $r_{\mathrm{best}}(c)\ge\varrho_0=4/\delta$. The proof depends only on the trapping region and on rational arithmetic; every row was checked by at least two independently written programs, with the same number of beats. The initial ratios are about one part in ten thousand below the critical ratios of the family (Section 8, `NUM`).

| $c$ | $b$ | $g$ | $\delta$ | $\varrho_0=4/\delta$ | $N$ |
| --- | --- | --- | --- | --- | --- |
| $\tfrac1{10}$ | $\tfrac{3067}{8214}$ | $\tfrac{725903}{10^6}$ | $\tfrac{128520}{129277}$ | $4.023560\ldots$ | $2$ |
| $\tfrac15$ | $\tfrac{3527}{9554}$ | $\tfrac{11199}{15625}$ | $\tfrac{351220}{360219}$ | $4.102488\ldots$ | $3$ |
| $\tfrac3{10}$ | $\tfrac{801}{2228}$ | $\tfrac{174581}{250000}$ | $\tfrac{271052}{288827}$ | $4.262311\ldots$ | $4$ |
| $\tfrac{707}{2000}$ | $\tfrac{2143}{6137}$ | $\tfrac{170537}{250000}$ | $\tfrac{12980}{14279}$ | $4.400308\ldots$ | $6$ |
| $\tfrac25$ | $\tfrac{2151}{6437}$ | $\tfrac{331137}{500000}$ | $\tfrac{30816}{35173}$ | $4.565550\ldots$ | $7$ |
| $\tfrac12$ | $\tfrac{2359}{8853}$ | $\tfrac{148127}{250000}$ | $\tfrac{144316}{184923}$ | $5.125502\ldots$ | $9$ |
| $\tfrac35$ | $\tfrac{1511}{8530}$ | $\tfrac{505153}{10^6}$ | $\tfrac{360700}{541169}$ | $6.001319\ldots$ | $9$ |
| $\tfrac7{10}$ | $\tfrac{904}{9147}$ | $\tfrac{52873}{125000}$ | $\tfrac{323108}{585339}$ | $7.246357\ldots$ | $8$ |
| $\tfrac45$ | $\tfrac{186}{5245}$ | $\tfrac{174901}{500000}$ | $\tfrac{14984}{33871}$ | $9.041911\ldots$ | $7$ |
| $\tfrac9{10}$ | $-\tfrac{38}{2499}$ | $\tfrac{453}{1600}$ | $\tfrac{399424}{1188879}$ | $11.905934\ldots$ | $7$ |
| $\tfrac{19}{20}$ | $-\tfrac{190}{5227}$ | $\tfrac{250031}{10^6}$ | $\tfrac{392816}{1399565}$ | $14.251608\ldots$ | $8$ |

**The second sheet does win (computer-assisted proof).** Item 3 of Result 8 in J.5 holds verbatim with the two shares swapped: its proof uses only $B=A^{1/2}KD^{1/2}$ ($\lVert K\rVert\le1$), $\operatorname{Tr}(B^{\!\top}B)\le\lambda_{\max}(A)\operatorname{Tr}D$, $\operatorname{Tr}\sigma^2\le(\operatorname{Tr}\sigma)^2$, $\lambda_{\max}(\sigma_A)\ge\tfrac14(1+3c)\lambda_{\max}(A)$, the lower bound $\lambda_{\max}(\sigma_A)^2$ on the largest eigenvalue of the new block, and $x\ge x_\lambda$, which are symmetric word for word under $A\leftrightarrow D$, $B\leftrightarrow B^{\!\top}$. So either $\operatorname{Tr}A/\lambda_{\max}(D)<u_*$, or $c<\sqrt{4/7}$ and $\operatorname{Tr}D/\operatorname{Tr}A>r_Q(c)$, implies that from then on the second share wins along every gate sequence. In the five-slot family $\lambda_{\max}(D)=\delta$, and the first criterion is $4h/\delta<u_*$. Each row of the table below is a rational initial state ($h=1$) whose ratio of weights $\varrho_0$ is about $1\%$ below the critical ratio of the family; with signed permutation gates only, it satisfies $4h/\delta<u_*$ at beat $N$. The probability that the first $N$ gates are all signed permutation gates is exactly $2^{-N}$: the gates are drawn independently and uniformly at each beat (the two readings in J.5), and $32$ of the $64$ are signed permutations; before the first beat the current row is the axis row ($\Gamma_0=I$), signed permutation gates do not move it and half-integer gates move it away, so the event that the current row is the axis row at beats $1$ to $N$ is exactly this event. On it, the swapped criterion holds after beat $N$, and from then on the lighter second share wins along every gate sequence. So a share that leads by a factor $\varrho_0$ loses with probability at least $2^{-N}$; for example at $c=\tfrac35$ a share leading by a factor $5.94$ loses with probability at least $2^{-20}$.

| $c$ | $b$ | $g$ | $\delta$ | $\varrho_0=4/\delta$ | $N$ |
| --- | --- | --- | --- | --- | --- |
| $\tfrac15$ | $\tfrac{923}{2500}$ | $\tfrac{18008233}{25000000}$ | $\tfrac{1178540}{1196769}$ | $4.061869\ldots$ | $9$ |
| $\tfrac3{10}$ | $\tfrac{719}{2000}$ | $\tfrac{1754499}{2500000}$ | $\tfrac{3959744}{4177639}$ | $4.220110\ldots$ | $9$ |
| $\tfrac25$ | $\tfrac{1671}{5000}$ | $\tfrac{66559679}{10^8}$ | $\tfrac{896525}{1013151}$ | $4.520346\ldots$ | $10$ |
| $\tfrac12$ | $\tfrac{533}{2000}$ | $\tfrac{29774083}{50000000}$ | $\tfrac{273882}{347471}$ | $5.074754\ldots$ | $13$ |
| $\tfrac35$ | $\tfrac{1771}{10000}$ | $\tfrac{50765357}{10^8}$ | $\tfrac{963281}{1430930}$ | $5.941900\ldots$ | $20$ |
| $\tfrac7{10}$ | $\tfrac{247}{2500}$ | $\tfrac{21253983}{50000000}$ | $\tfrac{422264}{757395}$ | $7.174611\ldots$ | $31$ |
| $\tfrac45$ | $\tfrac{71}{2000}$ | $\tfrac{35156551}{10^8}$ | $\tfrac{1018472}{2279439}$ | $8.952387\ldots$ | $54$ |
| $\tfrac9{10}$ | $-\tfrac{19}{1250}$ | $\tfrac{14227027}{50000000}$ | $\tfrac{1105810}{3258837}$ | $11.788054\ldots$ | $122$ |

Computation: the orbit is enclosed in intervals with rational endpoints; at each beat it is normalized to $h=1$, and the endpoints are then rounded outward to the grid $2^{-600}$; squares are computed by cases on the signs of the endpoints, division is only by positive intervals, and the criterion is checked on the whole interval. The width of the final $\delta$ interval is at most $7\times10^{-116}$. Dependencies: the swapped item 3 of Result 8 and the inclusion property of rational interval arithmetic; the proof also depends on the programs implementing the stated algorithm, and is not a formal verification. Every row was checked by at least two independently written interval programs, with the same $N$; for $c=\tfrac3{10}$ an exact iteration without rounding also gives beat $9$. For $c\ge\tfrac35$, $N$ is large, so the lower bound on the probability is tiny, but positive (interpretation: the critical orbit leaves slowly from near a fixed point on the boundary of $\mathfrak T$; see Section 8).

**For $0<c<\tfrac12$, entering the interior of $\mathfrak T$ means that the second share wins (manual derivation).** Let $0<c<\tfrac12$, and let a state of the five-slot family lie in $\mathfrak T$ with $\delta>h$. With signed permutation gates only, $q=\delta/h$ increases at each beat by at least $\varphi(q_0)>0$, where

$$
\varphi(q)=\frac{(q-1)\,q\,(1-4c^2)}{1+4c^2q},
$$

so after finitely many beats $4/q<u_*$, and by the swapped item 3 of Result 8 the second share wins from then on along every gate sequence. Proof. Take $h=1$, so $q=\delta$ and $q'-q=\bigl(\delta(\delta-1)+c^2(4g^2-3\delta b^2-\delta g^2)\bigr)/h'$; the numerator minus $(\delta-1)(\delta-4c^2g^2)$ is $3c^2\delta(g^2-b^2)\ge0$. From $g^2\le\tfrac14(1+3b)\delta\le\delta$, $\delta-4c^2g^2\ge\delta(1-4c^2)>0$; from $b^2\le g^2$, $h'\le1+4c^2g^2\le1+4c^2\delta$. Hence $q'-q\ge\varphi(q)$. The numerator of $\varphi'$ is $(1-4c^2)(4c^2q^2+2q-1)>0$ ($q\ge1$), so $\varphi$ increases on $q\ge1$; since $q$ does not decrease, each increment is at least $\varphi(q_0)$. For $c\ge\tfrac12$, $q$ can decrease, and the argument does not apply.

## Retention tending to one

**$\liminf_{c\to1^-}r_{\mathrm{best}}(c)\ge19$ (manual derivation).** For every $\varrho<19$ there is $c_0<1$ such that $r_{\mathrm{best}}(c)\ge\varrho$ for $c\in(c_0,1)$.

Proof. Take $\delta>0$ and $\lambda=a+4b$ with $R=\lambda/\delta<4$, take $a=(1-\theta)(\lambda+\delta)$ ($0<\theta<1$), and full coherence $4g^2=\lambda\delta$. This is a state of the five-slot family with ratio of weights $(3a+\lambda)/\delta=3(1-\theta)(R+1)+R$, which tends to $19$ as $\theta\to0$ and $R\to4$. At $c=1$, $D_\eta$ is the identity and a beat is $\rho\mapsto\rho^2/\operatorname{Tr}\rho^2$. The eigenvalues of this state are $a$ (three times, with eigenspace the directions of the first sheet orthogonal to $\mathbf 1$), $\lambda+\delta$ (with eigenvector proportional to $(\tfrac12\sqrt\lambda\,\mathbf 1,\ \sqrt\delta\,e_1)$) and $0$; since $a<\lambda+\delta$, the orbit converges to the pure state of this eigenvector. In the five-slot family it is $a=0$, $b=h$, $g/h=2/\sqrt R$, $\delta/h=4/R$, and it lies in the open set $\{\delta>h,\ g>\lvert b\rvert\}$ (both inequalities are equivalent to $R<4$). So there is a finite $n$ such that at $c=1$ the image after $n$ beats (normalized to $h=1$) lies in this open set. The $n$-beat map is polynomial divided by the positive $h$, continuous in $c$, so for $c$ close enough to $1$ the image after $n$ beats also lies in this open set, hence in $\mathfrak T$; by the trapping region, the first share does not win.

Example: $\varrho=15$, with $\delta=1$, $\lambda=\tfrac{361}{100}$, $g=\tfrac{19}{20}$, $a=\tfrac{1139}{300}$, $b=-\tfrac7{150}$ ($h=\tfrac{15}4$, $a/(\lambda+\delta)\approx0.824$). At $c=1$ it first enters that open set at beat $5$. In exact rational arithmetic it lies in $\mathfrak T$ at beat $5$ for $c=0.98,\ 0.99,\ 0.999$, and not within the first $9$ beats for $c=0.97$. This only checks finitely many values of $c$; validity on the whole interval $(c_0,1)$ rests on the continuity argument above, which gives the existence of $c_0$ but not its value.

**The relation to $c=1$ (interpretation).** At $c=1$, $r_{\mathrm{best}}=\infty$ (item 3 of Result 8 in J.5: pure states are invariant under $\Theta$, and the ratio of the weights never changes). This does not contradict the finite bounds for $c<1$: for $c$ close to $1$ dephasing changes a pure state by only $O(1-c)$ per beat, so it takes many beats to decide the winner, and this time scale diverges at $c=1$; hence $r_{\mathrm{best}}$ is discontinuous at $c=1$. Numerically the critical ratio of the family tends to $19$ as $c\to1^-$ (Section 8); for general eight-dimensional states, $\limsup_{c\to1^-}r_{\mathrm{best}}(c)\le19$ is not proved (Section 9).

## The threshold in terms of $u$

Call the best threshold for $u$ the supremum of the numbers such that a share with $u_0$ below them wins along every gate sequence; by item 3 of Result 8 in J.5 it is at least $u_*$, and for $c<\sqrt{4/7}$ also at least $1/r_Q(c)$.

**The best threshold is at most $\tfrac14$ (manual derivation).** This holds for every $0<c\le1$. The example is the global pure state $\psi=(\mathbf 1,\ e_1)$, that is $A=J_4$, $D=e_1e_1^{\!\top}$, $B=\mathbf 1e_1^{\!\top}$ ($a=0$, $b=g=\delta=h=1$ in the five-slot family): $u=\delta/\lambda_{\max}(A)=\tfrac14$, the ratio of weights is $4$, and the state lies in $\mathfrak T$ (after one beat $\delta'=h'=1+4c^2$ and $g'=b'$), so with signed permutation gates only the first share does not win; were the threshold above $\tfrac14$, this state would have to win, a contradiction. In the other direction, every state of the five-slot family that enters $\mathfrak T$ in one beat has $u\ge\tfrac14$, with equality only at $b=h$. This concerns only states that enter in one beat; whether states that enter after several beats can have smaller $u$ is only numerical (Section 8), and this gives no lower bound on the best threshold.

Proof of the second statement. Take $h=1$. Let $b\ge0$ and write $\lambda=1+3b\in[1,4]$ (then $\lambda=\lambda_{\max}(A)$). With full coherence the entry condition $\delta'\ge h'$ reads $\delta^2-1+3c^2\bigl(\tfrac14\lambda\delta-b^2\bigr)\ge0$, whose left side increases in $\delta$; at $\delta=\lambda/4$ it equals $F(\lambda)=\tfrac1{16}(1+3c^2)\lambda^2-1-\tfrac13c^2(\lambda-1)^2$. $F(0)=-1-\tfrac13c^2<0$, $F(4)=0$, $F'(4)=\tfrac12(1-c^2)\ge0$; $F$ is quadratic, and if convex then $F\le\max(F(0),F(4))=0$, while if concave then $F'(4)\ge0$ makes it increasing on $[0,4]$, so again $F\le0$; in both cases $F<0$ on $[0,4)$. So for $\lambda<4$, entering requires $\delta>\lambda/4$, that is $u=\delta/\lambda>\tfrac14$; for $\lambda=4$ ($b=1$), $u\ge\tfrac14$. Let $b<0$: then $\lambda_{\max}(A)=1-b\le\tfrac43$ and $g^2-b^2\le\tfrac14(1+3b)\delta\le\tfrac14\delta$, so entering requires $\delta^2+\tfrac34c^2\delta-1\ge0$; its positive root decreases in $c$ and equals $0.6930\ldots$ at $c=1$, so $\delta\ge0.693$ and $u\ge0.693\cdot\tfrac34>\tfrac14$.

**At most $\tfrac15$ as $c\to1^-$ (manual derivation).** For the states of Section 4, the eigenvalues of $A$ are $a$ and $\lambda$, and $a>\lambda$ when $\theta<1/(R+1)$, so $u_0=\delta/a=1/\bigl((1-\theta)(R+1)\bigr)$; as $\theta\to0$ and $R\to4$ this tends to $\tfrac15$. By the continuity argument of Section 4, for every $u>\tfrac15$ there is $c_0<1$ such that for $c\in(c_0,1)$ some state with $u_0<u$ has a first share that does not win, so the best threshold is at most $u$. Hence the upper limit of the best threshold as $c\to1^-$ is at most $\tfrac15$; as in Section 4, this does not give the value of $c_0$.

| $c$ | upper bound from J.5 alone | upper bound of this page | lower bound from J.5 alone $\max(u_*,1/r_Q)$ | with Sections 6 and 7 |
| --- | --- | --- | --- | --- |
| $0.1$ | $1$ | $\tfrac14$ | $0.24705\ldots$ | $0.24847\ldots$ |
| $0.3$ | $1$ | $\tfrac14$ | $0.22229\ldots$ | $0.23226\ldots$ |
| $0.5$ | $0.667$ | $\tfrac14$ | $0.16515\ldots$ | $0.16762\ldots$ |
| $0.6$ | $0.545$ | $\tfrac14$ | $0.13$ | $0.13$ |
| $0.8$ | $0.449$ | $\tfrac14$ | $0.0825$ | $0.0825$ |
| $0.9$ | $0.384$ | $\tfrac14$ | $0.045625$ | $0.045625$ |

The upper bounds from J.5 alone: for $c<6\sqrt2-8$ it is the $1$ of the symmetric family that keeps equal weights forever, and at the other four values of $c$ it is the $u$ of the closed frame of $R_3$. The last column: $\lambda_{\max}(A)\le\operatorname{Tr}A$ gives $u\ge\operatorname{Tr}D/\operatorname{Tr}A$, so $u_0<1/r_{\mathrm{cmp}}(c)$ implies that the ratio of weights exceeds the upper bound of Section 7, and the share wins; this column therefore carries the computer-assisted proof of Section 7.

## Upper bound: small retention

**Statement (manual derivation).** Let $0<c\le\tfrac1{10}$. A share whose ratio of weights exceeds $4+\tfrac{75}{32}c^2+209c^4$ wins along every gate sequence, so

$$
r_{\mathrm{best}}(c)\ \le\ 4+\tfrac{75}{32}c^2+209c^4\qquad\bigl(0<c\le\tfrac1{10}\bigr).
$$

Together with the closed-form lower bound, $\tfrac{1575}{8192}c^4+O(c^6)\le r_{\mathrm{best}}(c)-4-\tfrac{75}{32}c^2\le209c^4$, that is $r_{\mathrm{best}}(c)=4+\tfrac{75}{32}c^2+O(c^4)$, and the remainder is not $o(c^4)$: its order cannot be lowered. The quadratic term of $r_Q(c)=4+\tfrac{75}{16}c^2+O(c^4)$ is exactly twice the one here. At $c=\tfrac1{10}$ the right side is $4.0443375$, while $r_Q(0.1)=4.04769$; on $0<c\le\tfrac1{10}$ it is everywhere below $r_Q(c)$, because constant (ii) below gives $r_Q(c)-4>\tfrac{75}{16}c^2$, and $\tfrac{75}{32}+209c^2<\tfrac{75}{16}$ for $c^2\le\tfrac1{100}$. The constant $209$ is far from the best: Section 7 gives $4.02459$ at $c=0.1$, a remainder of about $11.5c^4$; the critical ratio of the family corresponds to about $5c^4$ (`NUM`).

**Notation and one-beat bounds.** Normalize so that $\operatorname{Tr}D=1$ (the ratio of weights and all the quantities below do not depend on an overall positive factor). Write $r=\operatorname{Tr}A$, $s=r-4$, $\lambda=\lambda_{\max}(A)$, $\beta=\operatorname{Tr}(BB^{\!\top})$; after a gate $G$, write $M=GAG^{\!\top}$ and $\sigma_A=D_\eta(M)$, with $\sigma_D$, $x$, $y$ as in Result 8 of J.5. After one beat (carried along with the sheet swap, unnormalized) the trace of the first share is $N_1=x+c^2\beta$, that of the second is $y+c^2\beta$, and the cross-sheet block is $B_1=c(\sigma_A\tilde B+\tilde B\sigma_D)$ with $\tilde B=GBG^{\!\top}$ (proof of item 1 of Result 8). After renormalizing to $\operatorname{Tr}D=1$,

$$
r'=N_1\,\nu,\qquad \beta'=\lVert B_1\rVert_{\mathrm F}^2\,\nu^2,\qquad \nu=\frac1{y+c^2\beta}.
$$

The bounds used are the following; each holds for every state and every $4\times4$ orthogonal matrix $G$, so for each of the $64$ gates.

1. (a) $x\ge\tfrac14r^2+\tfrac43c^2(\lambda-\tfrac r4)^2$: this is the $x_\lambda$ of the proof of item 3 of Result 8, since $\lambda^2+\tfrac13(r-\lambda)^2-\tfrac14r^2=\tfrac43(\lambda-\tfrac r4)^2$.
2. (b) $\beta\le\lambda$: this is $\operatorname{Tr}(BB^{\!\top})\le\lambda_{\max}(A)\operatorname{Tr}D$ from the proof of item 2 of Result 8.
3. (c) $y\le1$: $\operatorname{Tr}\sigma_D=1$ and $\sigma_D\succeq0$.
4. (d) $\beta'\le c^2(\lambda+1)^2\beta\,\nu^2$: $\lVert PQ\rVert_{\mathrm F}\le\lVert P\rVert\,\lVert Q\rVert_{\mathrm F}$ gives $\lVert B_1\rVert_{\mathrm F}\le c\bigl(\lambda_{\max}(\sigma_A)+\lambda_{\max}(\sigma_D)\bigr)\lVert B\rVert_{\mathrm F}$; $\lambda_{\max}$ is subadditive and the largest entry of $\operatorname{diag}M$ is at most $\lambda$, so $\lambda_{\max}(\sigma_A)\le c\lambda+(1-c)\max_iM_{ii}\le\lambda$; and $\lambda_{\max}(\sigma_D)\le\operatorname{Tr}\sigma_D=1$.
5. (e) For $c<\sqrt{4/7}$, a share whose ratio of weights exceeds $r_Q(c)$ wins from then on along every gate sequence, and the ratio is multiplied at every beat by at least a fixed number above one (the second condition of item 3 of Result 8).

**Constants.** Let $0<c\le\tfrac1{10}$. (i) $r_Q(c)\le4.05$: $r_Q$ is the positive root of $k_c(r)=(12-21c^2)r^2-(48-30c^2)r-9c^2$, and $\partial k_c/\partial(c^2)=-3(r-1)(7r-3)<0$ ($r\ge4$), so $r_Q$ increases with $c$, while at $c^2=\tfrac1{100}$, $k_c(4.05)=\tfrac{4419}{40000}>0$. (ii) $r_Q(c)-4>\tfrac{75}{16}c^2$: $k_c(4+t)=t(48+12t-138c^2-21c^2t)-225c^2$, which at $t=\tfrac{75}{16}c^2$ equals $-\tfrac{225}{256}c^4(436+525c^2)<0$. (iii) Wherever $r\le r_Q(c)$, $\beta\le\lambda\le r\le4.05$, so $4c^2(\lambda+1)^2\le1.0201$ and $(\lambda+1)^2\lambda\le5.05^2\times4.05=103.285125$.

**A potential.** Let $\Omega=s-4c^2\beta$. By (a) and (d),

$$
\Omega'=r'-4-4c^2\beta'\ \ge\ \Phi(\nu)=\underline N_1\,\nu-4-4c^4(\lambda+1)^2\beta\,\nu^2,\qquad \underline N_1=\tfrac14r^2+\tfrac43c^2\bigl(\lambda-\tfrac r4\bigr)^2+c^2\beta .
$$

$\Phi$ is concave in $\nu$. By (c), $\nu\ge\nu_{\mathrm{lo}}=1/(1+c^2\beta)$. If $r'\le r_Q(c)$ after the beat, then $\underline N_1\nu\le r'\le r_Q(c)$, that is $\nu\le\nu_{\mathrm{hi}}=r_Q(c)/\underline N_1$. So either $r'>r_Q(c)$, or $r'\le r_Q(c)$ and $\nu\in[\nu_{\mathrm{lo}},\nu_{\mathrm{hi}}]$; in particular, $\nu_{\mathrm{lo}}>\nu_{\mathrm{hi}}$ forces $r'>r_Q(c)$. The bound $\Omega'\ge\Phi(\nu)\ge\min\{\Phi(\nu_{\mathrm{lo}}),\Phi(\nu_{\mathrm{hi}})\}$ (a concave function on an interval attains its minimum at an endpoint) is used only in the case $r'\le r_Q(c)$, so both statements below only need estimates of $\Phi$ at the two endpoints.

**The first beat.** Let $4+\tfrac{75}{32}c^2+209c^4<r\le r_Q(c)$. Then after one beat either $r'>r_Q(c)$, or $r'\le r_Q(c)$ and $\Omega'>0$. Proof. Endpoint $\nu_{\mathrm{lo}}$: using $\tfrac14r^2-4=2s+\tfrac14s^2$,

$$
(1+c^2\beta)\,\Phi(\nu_{\mathrm{lo}})=2s+\tfrac14s^2+\tfrac43c^2\bigl(\lambda-\tfrac r4\bigr)^2-3c^2\beta-\frac{4c^4(\lambda+1)^2\beta}{1+c^2\beta}.
$$

The right side decreases in $\beta$, so by (b) take $\beta=\lambda$; $3\lambda-\tfrac43(\lambda-\tfrac r4)^2$ has its maximum $\tfrac34r+\tfrac{27}{16}=\tfrac{75}{16}+\tfrac34s$ at $\lambda=\tfrac r4+\tfrac98$; by (iii) the last term is at most $413.1405\,c^4$. So it suffices that $(2-\tfrac34c^2)s>\tfrac{75}{16}c^2+413.1405\,c^4$. With $z=c^2\le\tfrac1{100}$: if $s>\tfrac{75}{32}z+209z^2$, the left side exceeds $(2-\tfrac34z)(\tfrac{75}{32}z+209z^2)$, and this minus the right side is $\tfrac{z^2}{16000}(49627-2508000z)\ge0$. Endpoint $\nu_{\mathrm{hi}}$ (when the interval is nonempty): $\Phi(\nu_{\mathrm{hi}})=r_Q(c)-4-4c^4(\lambda+1)^2\beta\,r_Q(c)^2/\underline N_1^2$; $\underline N_1\ge\tfrac14r^2\ge4$, so the subtracted term is at most $413.1405\,(4.05/4)^2c^4=423.533\ldots c^4$, which by $c^2\le\tfrac1{100}$ is at most $4.2354\,c^2<\tfrac{75}{16}c^2<r_Q(c)-4$.

**Every later beat.** Let $r\le r_Q(c)$ and $\Omega>0$. Then after one beat either $r'>r_Q(c)$, or $r'\le r_Q(c)$ and $\Omega'\ge\tfrac32\Omega$. Proof. $\Omega>0$ implies $s>4c^2\beta\ge0$. Endpoint $\nu_{\mathrm{lo}}$: dropping the nonnegative $\tfrac14s^2$ and $\tfrac43c^2(\lambda-\tfrac r4)^2$, and using $\tfrac{3c^2\beta}{1+c^2\beta}\le3c^2\beta$ and $\tfrac{4c^4(\lambda+1)^2\beta}{(1+c^2\beta)^2}\le4c^4(\lambda+1)^2\beta$,

$$
\Phi(\nu_{\mathrm{lo}})-\tfrac32\Omega\ \ge\ \frac{s\,\bigl(2-\tfrac32(1+c^2\beta)\bigr)}{1+c^2\beta}+c^2\beta\bigl(3-4c^2(\lambda+1)^2\bigr)\ \ge\ 0,
$$

since $\tfrac32(1+c^2\beta)\le1.56075<2$ and $4c^2(\lambda+1)^2\le1.0201<3$. Endpoint $\nu_{\mathrm{hi}}$ (which arises only when $\nu_{\mathrm{lo}}\le\nu_{\mathrm{hi}}$): a nonempty interval means $\underline N_1\le r_Q(c)(1+c^2\beta)$, and $\underline N_1\ge4+2s+c^2\beta$, so $s\le\tfrac12s_Q+\tfrac12(r_Q(c)-1)c^2\beta$ with $s_Q=r_Q(c)-4$; hence

$$
\Phi(\nu_{\mathrm{hi}})-\tfrac32\Omega\ \ge\ \tfrac14s_Q+c^2\beta\Bigl(\tfrac32\bigl(4-\tfrac12(r_Q(c)-1)\bigr)-4c^2(\lambda+1)^2\,\frac{r_Q(c)^2}{16}\Bigr)\ \ge\ 0,
$$

where the bracket is at least $3.7125-1.0458>0$.

**Completion.** Let the initial ratio of weights be $r_0>4+\tfrac{75}{32}c^2+209c^4$. If $r_0>r_Q(c)$, the share wins by (e). Otherwise, by the first-beat statement, after one beat either the ratio exceeds $r_Q(c)$, or $r_1\le r_Q(c)$ and $\Omega_1>0$; from then on, as long as $r_n\le r_Q(c)$, the statement on later beats gives $\Omega_n\ge(\tfrac32)^{n-1}\Omega_1$, while $\Omega_n\le s_n\le s_Q$, so within at most $1+\log(s_Q/\Omega_1)/\log\tfrac32$ beats some $r_n>r_Q(c)$, and from that beat on the share wins by (e): the weight $1/(1+r_n)$ of the lighter share tends to zero geometrically. Every step holds for every gate, so the conclusion holds along every gate sequence.

## Upper bound: a comparison system

**Method (computer-assisted proof).** Again normalize so that $\operatorname{Tr}D=1$, and write $\varkappa=\beta/r^2$, $m=\max_iM_{ii}$, $p=\lambda/r$, $p_m=m/r$; the largest diagonal entry is at least the mean and at most the largest eigenvalue, so $\tfrac14\le p_m\le p\le1$. Besides (b), (c), (d) and (e), two more bounds are used. (f) $x\ge\underline x=c^2\Psi_r(\lambda)+(1-c^2)\Psi_r(m)$ with $\Psi_r(t)=t^2+\tfrac13(r-t)^2$: in the proof of item 1 of Result 8, $x=c^2\operatorname{Tr}M^2+(1-c^2)\sum_iM_{ii}^2$; the eigenvalues of $M$ sum to $r$ with largest $\lambda$, so the squares of the other three sum to at least $\tfrac13(r-\lambda)^2$, and likewise for the diagonal entries. (g) $\lambda_{\max}(\sigma_A)\le c\lambda+(1-c)m$ (proof of (d)). By (c) and (f), $r'\ge1+(\underline x-1)/(1+c^2\beta)$; by (d), (f) and (g),

$$
\varkappa'=\frac{\lVert B_1\rVert_{\mathrm F}^2}{N_1^2}\ \le\ \frac{c^2\beta\,\bigl(c\lambda+(1-c)m+1\bigr)^2}{(\underline x+c^2\beta)^2},
$$

which does not involve $y$.

Classes and their advance. The classes are $\mathcal S_n=\{r\ge\underline r_n,\ \varkappa\le\varkappa_n(r)\}$, with $\varkappa_n$ piecewise constant on a fixed partition of $[4,r_Q(c)]$; $\mathcal S_0$ only requires $r\ge r_0$ ($\beta\le\lambda$ always holds). Cut $r$, $p$ and $p_m$ into boxes; on each box, monotonicity gives a lower bound on $r'$ and an upper bound on $\varkappa'$: the lower bound on $r'$ increases in $\underline x$ and decreases in $\beta$ ($\underline x\ge\tfrac14r^2>1$); the upper bound on $\varkappa'$ decreases in $\underline x$, while $z\mapsto z/(\underline x+z)^2$ increases for $z<\underline x$ (the program checks $c^2\beta<\underline x$ on every box); $\beta\le r\min(p,\ \varkappa r)$; $c\lambda+(1-c)m\le m+c(\lambda-m)$. $\underline r_{n+1}$ is the minimum of the lower bounds on $r'$ over all boxes (the partition covers only $[4,r_Q(c)]$, and the program checks $\underline r_n\ge4$ at every beat); in each cell, $\varkappa_{n+1}$ is the maximum of the upper bounds on $\varkappa'$ over the boxes whose lower bound on $r'$ is at most the upper end of the cell and at most $r_Q(c)$ (a state that lands in this cell after one beat has a lower bound on $r'$ that is at most $r'$, hence at most the upper end of the cell). By induction, a state of $\mathcal S_n$ whose ratio of weights is at most $r_Q(c)$ either exceeds $r_Q(c)$ after one beat or lies in $\mathcal S_{n+1}$. If some $\underline r_N>r_Q(c)$, every state of $\mathcal S_0$ exceeds $r_Q(c)$ within at most $N$ beats and then wins by (e). Bisecting in $r_0$, write $r_{\mathrm{cmp}}(c)$ for the number proved this way; then $r_{\mathrm{best}}(c)\le r_{\mathrm{cmp}}(c)$.

Rounding and dependencies. The bounds are evaluated in double precision and relaxed outward (lower bounds down, upper bounds up). The test for exceeding uses an upper bound on $r_Q(c)$; when verifying on an interval of $c$, the upper and lower ends of $c^2$ go wherever they weaken the bounds, and the test for exceeding uses $r_Q$ at the right end of the interval ($r_Q$ increases with $c$). The upper bound in the tables is no smaller than the number the programs checked ($\mathcal S_0$ shrinks as $r_0$ grows, so a provable number stays provable when rounded up). The mathematical content of the proof is (b) to (g) and the monotonicity above; the program only evaluates on finitely many boxes; the conclusion depends on the programs implementing the stated algorithm, and is not a formal verification. Two independently written implementations proved every number in both tables on the same grids. The rounding argument rests on one of them: it takes the endpoints of $c$ as exact fractions, after floating-point evaluation relaxes every bound outward by a relative $10^{-12}$, far more than the rounding error of the at most twenty operations behind each bound, and then recomputes, in interval arithmetic from exact inputs, a sample of boxes and the decisive boxes of every cell at every beat, checking that the relaxed bounds enclose the interval results; it does not recompute every box.

At single points ($200$ cells in $r$, $240$ each in $p$ and $p_m$):

| $c$ | certified lower bound (Section 3) | $r_{\mathrm{cmp}}(c)$ | $r_Q(c)$ |
| --- | --- | --- | --- |
| $0.1$ | $4.023560\ldots$ | $4.02459$ | $4.04769$ |
| $0.2$ | $4.102488\ldots$ | $4.10926$ | $4.20123$ |
| $0.3$ | $4.262311\ldots$ | $4.30537$ | $4.49852$ |
| $0.4$ | $4.565550\ldots$ | $4.7604$ | $5.03311$ |
| $0.5$ | $5.125502\ldots$ | $5.96562$ | $6.05505$ |

At $c=0.6$ the same grid does no better than $r_Q$. On intervals of $c$ of width $0.01$ ($100$ cells in $r$, $120$ each in $p$ and $p_m$; the bound in each row holds for every $c$ in the interval):

| interval of $c$ | $r_{\mathrm{cmp}}$ | $r_Q$ (left end) | interval of $c$ | $r_{\mathrm{cmp}}$ | $r_Q$ (left end) |
| --- | --- | --- | --- | --- | --- |
| $[0.08,0.09]$ | $4.02888$ | $4.03033$ | $[0.26,0.27]$ | $4.26604$ | $4.35821$ |
| $[0.09,0.10]$ | $4.03465$ | $4.03850$ | $[0.27,0.28]$ | $4.29171$ | $4.39030$ |
| $[0.10,0.11]$ | $4.04117$ | $4.04769$ | $[0.28,0.29]$ | $4.32053$ | $4.42430$ |
| $[0.11,0.12]$ | $4.04811$ | $4.05791$ | $[0.29,0.30]$ | $4.35150$ | $4.46034$ |
| $[0.12,0.13]$ | $4.05576$ | $4.06920$ | $[0.30,0.31]$ | $4.38528$ | $4.49852$ |
| $[0.13,0.14]$ | $4.06423$ | $4.08157$ | $[0.31,0.32]$ | $4.42188$ | $4.53897$ |
| $[0.14,0.15]$ | $4.07369$ | $4.09505$ | $[0.32,0.33]$ | $4.46063$ | $4.58182$ |
| $[0.15,0.16]$ | $4.08332$ | $4.10967$ | $[0.33,0.34]$ | $4.50389$ | $4.62724$ |
| $[0.16,0.17]$ | $4.09434$ | $4.12548$ | $[0.34,0.35]$ | $4.55049$ | $4.67537$ |
| $[0.17,0.18]$ | $4.10612$ | $4.14249$ | $[0.35,0.36]$ | $4.60219$ | $4.72641$ |
| $[0.18,0.19]$ | $4.11869$ | $4.16076$ | $[0.36,0.37]$ | $4.65800$ | $4.78056$ |
| $[0.19,0.20]$ | $4.13245$ | $4.18032$ | $[0.37,0.38]$ | $4.71999$ | $4.83805$ |
| $[0.20,0.21]$ | $4.14713$ | $4.20123$ | $[0.38,0.39]$ | $4.78516$ | $4.89911$ |
| $[0.21,0.22]$ | $4.16325$ | $4.22353$ | $[0.39,0.40]$ | $4.86034$ | $4.96403$ |
| $[0.22,0.23]$ | $4.18047$ | $4.24729$ | $[0.40,0.41]$ | $4.94378$ | $5.03311$ |
| $[0.23,0.24]$ | $4.19913$ | $4.27257$ | $[0.41,0.42]$ | $5.03327$ | $5.10670$ |
| $[0.24,0.25]$ | $4.21970$ | $4.29943$ | $[0.42,0.43]$ | $5.13421$ | $5.18518$ |
| $[0.25,0.26]$ | $4.24172$ | $4.32795$ | $[0.43,0.44]$ | $5.24415$ | $5.26898$ |

$r_Q$ increases with $c$, so $r_{\mathrm{cmp}}<r_Q(\text{left end})$ in a row implies $r_{\mathrm{cmp}}<r_Q(c)$ for every $c$ in the interval. Together with the previous section: **on $0<c\le0.44$, $r_{\mathrm{best}}(c)$ is strictly below $r_Q(c)$**, using $4+\tfrac{75}{32}c^2+209c^4$ for $0<c\le0.1$ and the table above for $0.08\le c\le0.44$. On the three intervals in $[0.05,0.08]$ this grid gives numbers above $r_Q$, and on $[0.44,0.45]$ it gives $5.37110$, also above $r_Q(0.44)=5.35859$.

**Why it fails from about $c=\tfrac12$ on (interpretation).** This paragraph is an interpretation, not a proof. The one-beat bounds are all attained at once on the five-slot family: $D$ is the pure vertex of the current frame ($y=1$, $\lambda_{\max}(\sigma_D)=1$), the spectrum and the diagonal of $M$ are each one large value and three equal ones, and the columns of $B$ lie along the top eigenvector of $A$, with full coherence. So the one-beat estimate is sharp on this family, and the gap between the comparison system and the true value seems to come from several beats. The classes record only the two numbers $(r,\varkappa)$, so the adversary may choose the shape of $A$ afresh at each beat, while the actual shape is determined by the previous beat. The contraction rate of coherence, where $A$ is flat and $r\approx4$, is about $c^2(1+4/r)^2\approx4c^2$; for $c\ge\tfrac12$ it is at least one, the upper bound on $\varkappa$ stops decreasing, and the comparison system roughly reduces to the beat-by-beat monotonicity argument, that is, to $r_Q$. We therefore expect refining the grid to help only a little: at $c=0.5$ the grids $100\times120$, $100\times240$, $200\times240$ give $6.049$, $6.001$, $5.966$.

## Numerics (`NUM`)

- The critical ratio $\varrho_{\mathrm{crit}}(c)$ of the family: in the five-slot family with full coherence and signed permutation gates only, for each $b$ bisect in $\delta$ for the boundary between entering $\mathfrak T$ within finitely many beats and meeting the winning criterion of item 3 of Result 8, then maximize over $b$. Iteration with thirty significant digits, bisection in $\delta$ to $10^{-18}$, golden-section search in $b$; two further double-precision programs agree with the table below to seven decimal places at $c=0.2,\ 0.3,\ 0.5,\ 0.6$. Without full coherence ($0.9$ or $0.99$ times the full value) the critical ratio is smaller at every $c$ computed.

  | $c$ | $\varrho_{\mathrm{crit}}$ | optimal $b/h$ | $\varrho_1$ |
  | --- | --- | --- | --- |
  | $0.05$ | $4.0058910038$ | $0.37454$ | $4.0058606$ |
  | $0.1$ | $4.0239629316$ | $0.37339$ | $4.0234567$ |
  | $0.2$ | $4.1028987587$ | $0.36916$ | $4.0940550$ |
  | $0.3$ | $4.2627375646$ | $0.35952$ | $4.2124655$ |
  | $0.4$ | $4.5660069646$ | $0.33416$ | $4.3797584$ |
  | $0.5$ | $5.1260149711$ | $0.26646$ | $4.5973364$ |
  | $0.6$ | $6.0019198485$ | $0.17714$ | $4.8668464$ |
  | $0.7$ | $7.2470819634$ | $0.09883$ | $5.1900786$ |
  | $0.8$ | $9.0428156547$ | $0.03546$ | $5.5688610$ |
  | $0.9$ | $11.907125258$ | $-0.01521$ | $6.0049609$ |
  | $0.95$ | $14.253034199$ | $-0.03635$ | $6.2450192$ |

- The fate of the critical orbit switches at $c=\tfrac49$. For $c=0.3,\ 0.43$ the critical orbit tends to the flat five-slot state $b=g=0$, $\delta=h$; for $c=0.45,\ 0.47,\ 0.49,\ 0.6$ it tends to the five-slot equal-amplitude block $b/h=g/h=x_+$, $\delta=h$, with $x_+=0.50603,\ 0.64467,\ 0.72112,\ 0.90369$. Both lie on the boundary of $\mathfrak T$, and both have ratio of weights $4$. The five-slot equal-amplitude block is a fixed point of the beat if and only if $x$ satisfies $4c^2x^2-3c^2x+1-2c=0$, which has real roots if and only if $c\ge\tfrac49$ (manual derivation: substitute into the beat); $x_+$ is the larger root. Where the critical orbit goes is numerical only (iteration with eighty significant digits).
- Small $c$: $(\varrho_{\mathrm{crit}}-4-\tfrac{75}{32}c^2)/c^4$ at $c=0.01,\ 0.02,\ 0.03,\ 0.04,\ 0.05$ is $4.9151,\ 4.9509,\ 4.9870,\ 5.0236,\ 5.0606$; the $c^4$ coefficient of $\varrho_1$ is $\tfrac{1575}{8192}\approx0.192$, so the multi-beat gain in the family appears from $c^4$ on. These five points do not determine the shape of the expansion.
- $c\to1$ (double precision, at most two to four million beats per orbit):

  | $c$ | $0.9$ | $0.95$ | $0.98$ | $0.99$ | $0.995$ | $0.998$ | $0.999$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | $\varrho_{\mathrm{crit}}$ | $11.9071$ | $14.2530$ | $16.4211$ | $17.4489$ | $18.09$ | $18.42$ | $18.69$ |

  The values for $c\ge0.995$ are reliable only to about $10^{-2}$ (at $c=0.998$ a coarse and a fine grid give $18.25$ and $18.42$). The $(a+4b)/(4h)$ of the optimal shape tends to $\tfrac4{19}\approx0.2105$, as in the construction of Section 4. Fitting $19-\varrho_{\mathrm{crit}}$ by $(1-c)^p$, the $p$ estimated from neighboring pairs of points lies between $0.7$ and $0.9$, and is not stable.
- $u$: at $c=0.3,\ 0.5$, on a grid of $b$ in the five-slot family (step $0.02$, refined to $0.001$ near the optimum), find the critical $\delta$ for entering $\mathfrak T$ within finitely many beats and take the infimum of $u=\delta/\lambda_{\max}(A)$; numerically it is $\tfrac14$, attained at $b=h$. This concerns only the five-slot family and signed permutation gates, and gives no lower bound on the best threshold.
- States in the interior of $\mathfrak T$ for $c\ge\tfrac12$: in samples at $c=0.6,\ 0.8,\ 0.9,\ 0.95$, $q=\delta/h$ does decrease at times; all forty thousand interior samples (including states with full coherence and $\delta-h$ as small as $10^{-9}$) end with the second share winning, and none is left undecided.
- The search outside the family found no larger critical ratio. States with an arbitrary first sheet, a second sheet only on $e_1$ and a cross-sheet block only in the first column form a fifteen-dimensional invariant subspace under signed permutation gates; at $c=0.3,\ 0.6$, the Nelder–Mead simplex method from six starting points each (three near the optimum of the family, three random), with one hundred fifty iterations each, found local maxima all below the critical ratio of the family (the best being $4.256$ against $4.263$, and $5.978$ against $6.002$). At $c=0.3,\ 0.6,\ 0.8$, starting from the optimal shape of the family, enumerating all $3^k$ row sequences for the first $k\le3$ beats, followed by one of three fixed rows, $117$ variants in all, none has a critical ratio above that of the all-axis-row sequence. Other symmetric families and longer prefixes were not searched.
- Checks on the upper-bound side: the bounds (a) to (g) are not violated on one hundred thousand random states and gates (signed permutations, half-integer gates and random orthogonal matrices), with smallest margin above $-3.4\times10^{-13}$ (negative values are only rounding where equality holds); the first-beat and later-beat statements are not violated on about twenty thousand states satisfying their hypotheses; at $c=0.02,\ 0.05,\ 0.08,\ 0.1$, four hundred orbits starting from ratios slightly above $4+\tfrac{75}{32}c^2+209c^4$ (one third driven by an adversary that picks the least favorable gate at each beat) all bring the weight of the lighter share below $10^{-30}$ within eighteen beats; for $c=0.1$ to $0.4$, ninety orbits each stay, beat by beat, in the classes of Section 7, with no violation.

## What is not yet proved

- The exact value. Conjecture: $r_{\mathrm{best}}(c)=\varrho_{\mathrm{crit}}(c)$, that is, the five-slot family is extremal. In its favor: the one-beat bounds are all attained at once on this family; for $c\le0.2$ the upper bound of Section 7 is within $0.2\%$ of $\varrho_{\mathrm{crit}}$; the search outside the family found nothing larger (Section 8). A proof needs an order-preserving reduction to the family: assign to each state $\rho$ a state in the family whose ratio of weights is no larger than that of $\rho$ and whose coherence is no smaller, such that for every gate the image of $\rho$ after one beat is still no more favorable to the first share than the image of that family state. The interpretation in Section 7 explains why recording only the two numbers $(r,\varkappa)$ makes this hard. Even the $c^4$ coefficient of the remainder is only known to lie between $\tfrac{1575}{8192}$ and $209$.
- $c\to1$. It is proved that $\liminf_{c\to1^-}r_{\mathrm{best}}(c)\ge19$; for general eight-dimensional states, $\limsup_{c\to1^-}r_{\mathrm{best}}(c)\le19$ is not proved. The mechanism (interpretation): for pure states with $c$ close to $1$, a share whose ratio is above $4$ grows slightly at every beat; in a mixed state, the directions orthogonal to the pure state and lying wholly in the first sheet are only three-dimensional, so the most that dead weight can raise the ratio to, when the pure part has ratio $4$, is $19$. To approach $19$, the dead weight must be close to the largest eigenvalue, the number of beats needed for purification becomes comparable to the time scale of the drift, the argument "purify first, drift afterwards" loses uniformity, and that is where the proof is stuck.
- Upper bounds for $0.44<c<1$: for $0.44<c<\sqrt{4/7}$ it is still $r_Q(c)$ (with an improvement at the single point $c=0.5$), and for $c\ge\sqrt{4/7}$ only $64/((1-c)(1+7c))$; for why the comparison system fails there, see the interpretation in Section 7.
- For $\tfrac12\le c<1$, whether states in the interior of $\mathfrak T$ in the five-slot family always end with the second share winning along the all-signed-permutation gate sequence is known only numerically.
- The almost-sure threshold. Let $r_{\mathrm{as}}(c)$ be the infimum of the numbers $r$ such that a share whose ratio of weights exceeds $r$ wins almost surely; clearly $r_{\mathrm{as}}\le r_{\mathrm{best}}$. The states of the second table of Section 3 lose with probability at least $2^{-N}$, so $r_{\mathrm{as}}(c)\ge\varrho_0$ at those values of $c$. Whether $r_{\mathrm{as}}(c)=r_{\mathrm{best}}(c)$ is neither proved nor refuted: the closed frame of $R_3$ in J.5 produces no winner only along the all-signed-permutation gate sequence, and in the numerical samples of J.5 ($200$ random gate sequences at each of $c=0.6,\ 0.8$) the first share always wins, but its ratio is below the critical ratio of the family.
- The best threshold for $u$: it is proved to be at most $\tfrac14$ for every $c$, with upper limit at most $\tfrac15$ as $c\to1^-$; the proved lower bounds are the last two columns of the table in Section 5. The exact value in between has not been found.
