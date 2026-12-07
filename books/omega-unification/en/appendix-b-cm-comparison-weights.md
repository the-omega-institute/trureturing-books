# CM Comparison Weights: Feasibility and Limits

The [eleven-sector integer-norm appendix](appendix-b-cm-eleven-sector.md#sec-ou-appb-cm-eleven-integer-norms) fixes the Hermitian decomposition, complete row suppliers and signed quartic norm test. This appendix proceeds from positive weights and exact updates to paired suppliers, then distinguishes weak and strict comparison feasibility, obstructions for all positive weights, and the feasible boundaries of positive affine families and shared parameters. It next extends the two-action supplier to positive concave profiles and separates its abstract gain from its native zero-gain test; the final section distinguishes the box relaxation, common symmetric completion and exact Gram realizability.

The [supplementary roots](appendix-b-cm-eleven-sector.md#sec-ou-appb-cm-eleven-supplementary-roots) and [original endpoints](appendix-b-cm-endpoints.md) retain the actual certificates; the [weighted form domain](appendix-b-cm-eleven-sector.md#sec-ou-appb-cm-eleven-form-domain) still governs infinite-carrier closure. The complete combinations below are manual arguments (`ARGUED`); the frozen complex row estimate supplies Lean evidence only for the explicitly cited step.

## Positive Weights and Comparison-Matrix Feasibility

**Positive-diagonal weighted Schur bounds.** For $913\le p\le928$, retain the same $Q_p,R_p$, coefficient error $\delta_{11}$ and complete chord residue bound $H_p$. Let $u_{ij}\ge2|(R_p^2)_{ij}|$ be the original symmetric nonnegative integer majorant. The exact diagonal is $(R_p^2)_{ii}=\sum_j((\Re R_{p,ij})^2+(\Im R_{p,ij})^2)$. Choose positive integer weights and two row suppliers:


$$
\begin{aligned}
w_i&=\max\left(1,\left\lceil\sqrt{(R_p^2)_{ii}}\right\rceil\right),\\
B_0&=\max_i\sum_j u_{ij},\qquad
B_w=\max_i\left\lceil\frac{\sum_j u_{ij}w_j}{w_i}\right\rceil,\qquad
B=\min(B_0,B_w).
\end{aligned}
$$

The [unified proof](#sec-ou-appb-cm-eleven-paired-gate) uses the weighted row step to give $\|R_p\|^2\le B_w/2$; all-ones weights give $\|R_p\|^2\le B_0/2$, hence the minimum $B$. Zero rows receive weight one. No positivity of $R_p$ or optimality of these weights is assumed. The unweighted fallback matters: $R=\begin{pmatrix}1&1&1\\1&0&0\\1&0&-1\end{pmatrix}$ has weights $(2,1,2)$, $B_0=8$ and $B_w=10$.

**Exact weights at a prescribed threshold.** The desired norm bound first specifies a rational threshold to test. The following is a self-contained manual derivation (`ARGUED`). On a finite nonempty index set let $\mathsf U\ge0$ entrywise and $\theta>0$, put $A=\mathsf U/\theta$, and let $\mathbf1$ be the all-ones vector. With coordinatewise inequalities and integer powers,

$$
\exists w>0:\ \mathsf Uw<\theta w
\quad\Longleftrightarrow\quad
\exists m\ge1:\ A^m\mathbf1<\mathbf1.
$$

For the reverse implication, take $z_m=\sum_{j=0}^{m-1}A^j\mathbf1\ge\mathbf1$. Finite telescoping gives $(I-A)z_m=\mathbf1-A^m\mathbf1>0$, supplying the required weight. Conversely, given a strictly feasible $w$, put $b=\max_i(\mathsf Uw)_i/w_i<\theta$, $C=\max_iw_i/\min_iw_i\ge1$, and $\eta=1-b/\theta\in(0,1]$. Nonnegative matrices preserve coordinatewise order, so induction gives

$$
A^m\mathbf1\le C(1-\eta)^m\mathbf1,
\qquad (1-\eta)^m(1+m\eta)\le1.
$$

The second inequality also follows by induction, since $(1-\eta)(1+(m+1)\eta)=1+m\eta-(m+1)\eta^2$. Thus any integer $m\ge1$ with $1+m\eta>C$ makes the bound strictly smaller than $\mathbf1$; for example, $m=\lfloor(C-1)/\eta\rfloor+1$. No symmetry, irreducibility or spectral-radius theorem is needed.

For integral $\mathsf U$ and $\theta=a/c$ with positive integers $a,c$, the certificate can be entirely integral:

$$
\begin{aligned}
v_m&=\sum_{j=0}^{m-1}a^{m-1-j}(c\mathsf U)^j\mathbf1
       \ge a^{m-1}\mathbf1>0,\\
(aI-c\mathsf U)v_m&=a^m\mathbf1-(c\mathsf U)^m\mathbf1.
\end{aligned}
$$

Starting from $p_0=\mathbf1,v_0=0$, the recurrence $p_{r+1}=c\mathsf Up_r$, $v_{r+1}=av_r+p_r$ retains only two vectors. For rational $\mathsf U=G/f$ with integral $G$ and positive integer $f$, clear the matrix denominator too, using the integer pair $(af,cG)$. Exact common scaling preserves row ratios; componentwise rounding need not. Growing integers still require the existing range guards or arbitrary-precision arithmetic.

**A row test directly from the matching floor.** Retain the same $Q_p,R_p,H_p,L_p,\delta_{11}$, $D,E$ and $P=D^2/E$. For a desired strict matching floor $T$ and positive weights, set

$$
\begin{aligned}
k&=\left\lceil D(L_p/2-\delta_{11}-T)\right\rceil-1,\\
d&=2k^2-H_p>0,\qquad \theta_k=\frac{d^2}{2P^2},\\
2P^2(\mathsf Uw)_i&\le d^2w_i\quad\text{for every }i.
\end{aligned}
$$

Here $k$ is the largest integer satisfying $k/D+\delta_{11}<L_p/2-T$; use it only when $k\ge0$. For the same symmetric majorant $u_{ij}\ge2|(R_p^2)_{ij}|$, the two-unit-vector Schur argument above gives $\|R_p\|^2\le\theta_k/2$. Consequently $2D^2\|Q_p\|^2\le2P\|R_p\|+H_p\le d+H_p=2k^2$, so $L_p/2-\|V^{pp}\|\ge L_p/2-k/D-\delta_{11}>T$. Strict row inequalities admit the finite polynomial certificate; weak inequalities are accepted directly. If $k<0$, this denominator has no nonnegative candidate; squaring cannot admit $d<0$, while $d=0$ is handled directly only in the degenerate case of a zero majorant.

Keep equality certificates: for $\mathsf U=\theta I$, every positive weight meets the weak row test, but every finite polynomial residual is zero. One failed step is inconclusive: $\mathsf U=\left(\begin{smallmatrix}0&4\\0&0\end{smallmatrix}\right)$, $\theta=1$ fails at $m=1$ and passes at $m=2$. Compare thresholds exactly before taking integer ceilings; $5/2<11/4$, whereas $\lceil5/2\rceil=3>11/4$. No finite detection of failure or faster computation is asserted.

A finite obstruction certificate is $y\ge0,y\ne0$ with $\mathsf U^Ty\ge\theta y$: a strictly feasible weight would give $y^T\mathsf Uw<\theta y^Tw$, but also $y^T\mathsf Uw=(\mathsf U^Ty)^Tw\ge\theta y^Tw$. The transpose is necessary for nonsymmetric matrices. Concretely, in dimension three take the Hermitian matrix $R=3I-J$, with $J$ the all-ones matrix. It vanishes on the all-ones direction and equals $3I$ on the sum-zero plane, so $\|R\|^2=9$, while $R^2=3R$ gives

$$
\mathsf U=2|R^2|=\begin{pmatrix}12&6&6\\6&12&6\\6&6&12\end{pmatrix},
\qquad \mathsf U\mathbf1=24\mathbf1.
$$

At $\theta=20$, $y=\mathbf1$ excludes every strict weight; at a minimum coordinate of any positive weight, the row ratio is at least $24$, excluding even the weak test, although the true norm square is $9<\theta/2=10$. Loss of signs in a majorant can prevent it from reaching a true norm target; this does not refute CM positivity. The criterion preserves the complete Gamma bound, coefficient error, ordered finite endpoints, weighted form domain and single common crossing debit, as well as every stronger published floor.

Use this $B$ in the preceding signed quartic test, retaining the original chord $H_p$. Both the complete residue supplier and the modulus ceiling for $R_p^2$ remain chord bounds. The least roots, with rejection at each preceding integer, are:

| $p$ | $B_0$ | $B_w$ | $H_p$ | $k_p$ |
| ---: | ---: | ---: | ---: | ---: |
| $913$ | $444923446729$ | $347210714090$ | $2336076620567$ | $10630819$ |
| $914$ | $449005785688$ | $337580863310$ | $2337402049979$ | $10557132$ |
| $915$ | $372135933016$ | $302030553045$ | $2336240142736$ | $10270540$ |
| $916$ | $370386538404$ | $295080147793$ | $2341009687799$ | $10211714$ |
| $917$ | $373668782666$ | $294584200647$ | $2337379174637$ | $10207380$ |
| $918$ | $353584002297$ | $281241075528$ | $2337110048474$ | $10091098$ |
| $919$ | $400568209996$ | $307605480084$ | $2341325411801$ | $10317212$ |
| $920$ | $366003716768$ | $283424273665$ | $2353557145247$ | $10110808$ |
| $921$ | $374626773447$ | $293512068759$ | $2344291037669$ | $10198354$ |
| $922$ | $365548046120$ | $298954369792$ | $2346573796689$ | $10244831$ |
| $923$ | $392564045293$ | $308853426189$ | $2338912089277$ | $10327487$ |
| $924$ | $415808087478$ | $315597422836$ | $2339831926186$ | $10382819$ |
| $925$ | $390476680851$ | $295147347168$ | $2341588944304$ | $10212303$ |
| $926$ | $368087885515$ | $287904776324$ | $2344995825176$ | $10149865$ |
| $927$ | $369418752686$ | $295869686589$ | $2336075035423$ | $10218341$ |
| $928$ | $401349364822$ | $340026351077$ | $2338811446213$ | $10576033$ |

At $p=913$, the weighted quartic, unweighted quartic, staged chord, uniform Hermitian and conservative roots are respectively $10630819,11303889,11303895,11346720,11385678$. All sixteen weighted roots strictly improve the same-matrix unweighted quartic roots. Weighting gains $673070/1048576$ at this carrier; removing intermediate rounding gains another $6/1048576$. The unweighted quartic band is separately minimized at $p=914$, with floor $274588706637319/43008000000000$, below $659/100$. The stronger weighted conclusion depends on the actual new row supplier.

Weighted row numerators use signed $128$-bit accumulators: before accumulation, the original complete conservative bound times the maximum weight is checked below $2^{126}$, and each ceiling is checked below $2^{61}$ before a signed $64$-bit cast. Every one of the $90112$ diagonal weights is independently reconstructed from the complete saved matrices. Separate arbitrary-precision products check $9680$ first-square entries and $80$ fourth-power entries, including both finite endpoints. The [original sources and exact receipts](https://github.com/the-omega-institute/trureturing-experiments/tree/554995f5dbe4498fb8f17391420a39dee00036e3/experiments/cm-eleven-sector/p913-928) preserve all $90112$ rows, $253800448$ upper-triangle entries, independently re-enclosed full Gamma endpoints and the distinct scope of the sampled checks. This is a manual integer certificate, without Lean verification or an independent complete numerical replay.

## Exact Weight Updates with Every Fallback

**An exact shifted-weight update cannot worsen the row bound.** For $929\le p\le944$, update the same positive integer weights on the same symmetric nonnegative majorant. Put $b=\max_i(\mathsf Uw)_i/w_i\ge0$, so $a\le bw$. Entrywise nonnegativity and finite summation give

$$
\begin{aligned}
\mathsf U&=(u_{ij}),\quad a=\mathsf Uw,\quad v=a+w>0,\\
\mathsf Uv&=\mathsf Ua+a\le ba+a\le ba+bw=bv,\\
B_v&=\max_i\left\lceil\frac{(\mathsf Uv)_i}{v_i}\right\rceil\le B_w,
\qquad B_*:=\min(B_0,B_w,B_v),\qquad \|R_p\|^2\le B_*/2.
\end{aligned}
$$

Thus both the exact ratio and its integer ceiling are nonincreasing; a zero row still has $v_i=w_i>0$. The update needs neither irreducibility nor a Perron eigenvector. Apply the preceding Schur proof separately with all-ones, $w$ and $v$ weights to obtain the minimum bound. Retain the unweighted fallback, since the initial diagonal weights can worsen it. The signed quartic test with $B=B_*$ and the original chord residue bound $H_p$ gives these least integer roots:

| $p$ | $B_0$ | $B_w$ | $B_v$ | $H_p$ | $k_p$ |
| ---: | ---: | ---: | ---: | ---: | ---: |
| $929$ | $392419081022$ | $308886867044$ | $243184954818$ | $2340681187408$ | $9735199$ |
| $930$ | $383102444526$ | $293714911573$ | $232550950941$ | $2335499944172$ | $9628192$ |
| $931$ | $427360552437$ | $324998522062$ | $259291114634$ | $2333521390603$ | $9890426$ |
| $932$ | $451948871885$ | $370845641776$ | $285670463251$ | $2341924620032$ | $10130264$ |
| $933$ | $377781895362$ | $311217676984$ | $254802128354$ | $2333882333788$ | $9847862$ |
| $934$ | $375647546089$ | $302448814023$ | $259357823661$ | $2339592155404$ | $9891208$ |
| $935$ | $406093567140$ | $311366904700$ | $252450812567$ | $2334413802988$ | $9825352$ |
| $936$ | $395795682552$ | $297649699916$ | $244407810197$ | $2336622621143$ | $9747159$ |
| $937$ | $397285036282$ | $295268450490$ | $245766994421$ | $2337280572100$ | $9760533$ |
| $938$ | $368305837318$ | $297646232219$ | $233270906475$ | $2336957589650$ | $9635579$ |
| $939$ | $433298831372$ | $342708337218$ | $270732656975$ | $2341231534910$ | $9996691$ |
| $940$ | $417586993346$ | $312596944039$ | $256571817225$ | $2346607805219$ | $9865034$ |
| $941$ | $389876495599$ | $316451606249$ | $261280267449$ | $2344756385195$ | $9909398$ |
| $942$ | $348929269269$ | $277391152613$ | $231611188672$ | $2338098482663$ | $9618640$ |
| $943$ | $405800891292$ | $321948138773$ | $260779321925$ | $2338354040225$ | $9904540$ |
| $944$ | $380699982592$ | $300464534934$ | $245892423242$ | $2338324969099$ | $9761790$ |

All sixteen updated roots are strictly smaller than their initial weighted roots. The update alone gains between $382928/1048576$ and $675350/1048576$, separately from initial weighting and removal of intermediate rounding. The uniform Hermitian and conservative estimates still use their original unweighted $B_0$; the earlier least-integer residue improvement is not transferred to this band.

Componentwise rounding cannot replace the exact update. Take $R=\begin{pmatrix}-12&-12\\-12&-9\end{pmatrix}$, $\mathsf U=2R^2$ and $w=(17,15)$, giving $a=(17352,15318)$. Replacing the update by $\lceil a/46\rceil+w=(395,348)$ raises the maximum row ratio from $5106/5$ to $29640/29$, and its integer ceiling from $1022$ to $1023$, even for this genuine Hermitian square. The implementation uses exact $a+w$.

**Two exact updates and the condition for strict decrease.** For $945\le p\le960$, keep the same $Q_p,R_p,H_p$ and apply the preceding update again. The condition $\mathsf U\ge0$ and positivity of the weights allow iteration. Apply the weighted Schur proof separately to each weight vector to obtain

$$
\begin{aligned}
z&=(\mathsf U+I)v=(\mathsf U+I)^2w>0,\qquad
B_z=\max_i\left\lceil\frac{(\mathsf Uz)_i}{z_i}\right\rceil\le B_v\le B_w,\\
B_{**}&:=\min(B_0,B_w,B_v,B_z),\qquad \|R_p\|^2\le B_{**}/2,\\
e&=bw-\mathsf Uw\ge0,\qquad
bz-\mathsf Uz=(\mathsf U+I)^2e=e+2\mathsf Ue+\mathsf U^2e.
\end{aligned}
$$

The last identity follows by finite-sum linearity and $\mathsf U(\mathsf U+I)=(\mathsf U+I)\mathsf U$, with $b=\max_i(\mathsf Uw)_i/w_i$. On a finite nonempty index set every summand is nonnegative. Coordinate $i$ is strictly positive exactly when row $i$ reaches some row $j$ with $e_j>0$ along a directed path of at most two entries satisfying $u_{ij}>0$, including zero steps. Thus the exact maximum ratio after two updates is strictly below $b$ exactly when every row satisfies this reachability condition. Irreducibility is unnecessary; for $\mathsf U=\operatorname{diag}(2,1)$ and $w=(1,1)$, the first saturated component never decreases. This criterion compares the initial and twice-updated exact ratios; strict integer-ceiling improvement and comparison with the once-updated least quartic root require separate checks. The following roots use the original chord residue $H_p$ and signed quartic test, retaining every fallback:

| $p$ | $B_0$ | $B_w$ | $B_v$ | $B_z$ | $H_p$ | $k_p$ |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| $945$ | $379643342670$ | $298659585158$ | $243563070588$ | $236942438400$ | $2352037064691$ | $9673188$ |
| $946$ | $360787127413$ | $284163362784$ | $234450103989$ | $227765533958$ | $2338652752683$ | $9578985$ |
| $947$ | $424803021677$ | $328945888737$ | $252700826571$ | $242800007031$ | $2340731693912$ | $9731393$ |
| $948$ | $363322020761$ | $297697228668$ | $240241864763$ | $233035588522$ | $2340859785283$ | $9633280$ |
| $949$ | $377043515440$ | $294419403175$ | $241261645617$ | $236261819471$ | $2335686638084$ | $9665899$ |
| $950$ | $365107781034$ | $296824140925$ | $241589685399$ | $235438982626$ | $2338125939714$ | $9657640$ |
| $951$ | $375339838828$ | $281963780709$ | $228549749099$ | $222013325790$ | $2339705747248$ | $9518733$ |
| $952$ | $400173491232$ | $304615508250$ | $254164691210$ | $247253228277$ | $2337528471528$ | $9775082$ |
| $953$ | $397851779450$ | $308957560192$ | $253347392121$ | $245903095138$ | $2343653214460$ | $9762031$ |
| $954$ | $383784408042$ | $318370981846$ | $254027358574$ | $247091421776$ | $2337131492004$ | $9773492$ |
| $955$ | $383761873878$ | $284441958632$ | $232774033691$ | $227864993272$ | $2333261578548$ | $9579877$ |
| $956$ | $395513142268$ | $288090876750$ | $238360497402$ | $231128003766$ | $2332072866073$ | $9613526$ |
| $957$ | $380950165954$ | $292374259722$ | $242725792457$ | $235839863370$ | $2353343810583$ | $9662091$ |
| $958$ | $360705478992$ | $306075985899$ | $235316183288$ | $228546260006$ | $2337645277147$ | $9587053$ |
| $959$ | $388942753442$ | $304136376037$ | $242488525746$ | $234818041893$ | $2336951990590$ | $9651316$ |
| $960$ | $354886583620$ | $279080283827$ | $229132953711$ | $222452293703$ | $2343952920547$ | $9523486$ |

## Individual, Common, and Paired Suppliers

**The original unweighted bound already reaches the target.** For $961\le p\le1072$, first test the original $B_0=\max_i\sum_j u_{ij}$ against the fixed matching target $T_0=2057305236341/409600000000$. Put $K=\lceil D(L_p/2-\delta_{11}-T_0)\rceil-1$ and $d_K=2K^2-H_p$. Every block has $K\ge0$, $d_K>0$, and all $5632$ rows satisfy $2P^2\sum_j u_{ij}<d_K^2$. Thus $\mathsf U\mathbf1<\theta_K\mathbf1$: the preceding finite criterion holds at $m=1$ with weight $\mathbf1$, without constructing diagonal weights or applying shifted updates. With the same $B_0,H_p$, take the least nonnegative integer satisfying $d=2k_p^2-H_p\ge0$ and $d^2\ge2B_0P^2$. The preceding signed quartic proof gives $C_p=k_p/D+\delta_{11}$; adjacent integer rejection checks leastness. The [target argument below](#individual-common-and-paired-suppliers) also gives strict and weak direct rational target criteria that avoid final integer rounding, retaining both the signs before squaring and the separate Gamma strictness.

**A shorter proof with common row bounds.** For $1025\le p\le1040$, use the complete common row bounds $B_*=430990965801$, $H_*=2359489123302$ and $L_*=L_{1025}$. The same root-free quartic comparison gives common mixed floor $284187469117129/43008000000000>33/5$. The [common-supplier argument below](#individual-common-and-paired-suppliers) supplies the proof, a counterexample where the common envelope fails while individual targets pass, and the relocated weight-width guards. This shorter argument loses $27132199/2000000000$ against the individual minimum; all individual certificates and their stronger floor remain intact, with no new matrix supplier or independent replay claim. The fourth-power and residue suppliers can also be paired at each row. The [paired-supplier argument below](#sec-ou-appb-cm-eleven-paired-gate) gives the complete manual proof through a finite Hermitian negative-eigenvalue contradiction. For $1041\le p\le1056$, the original floor $7071522087523/1075200000000>657/100$ is retained, while paired rows improve it to $28294447334467/4300800000000>3289/500$, an exact gain of $1019/524288$. Both minima occur at $p=1041$. This improvement adds no matrix rows and replaces neither original endpoints nor stronger historical bands. For $1057\le p\le1072$, the original floor is $283456131715243/43008000000000>659/100$ and the paired-row floor is $141775213318559/21504000000000>824/125$, an exact increase of $2299/1048576$; both minima occur at $p=1060$. That paired-supplier argument gives two exact relative-supplier brackets and the complete integer criterion, distinguishing headroom in the abstract supplier class from perturbation bounds for the actual fixed matrices.

The all-ones weight vector has every coordinate equal to $1$; it need not have Euclidean norm $1$. The target tests below first keep common suppliers, then pair the two suppliers at each row before allowing general positive weights. Supplementary integer roots follow the complete comparison arguments; the [original endpoint table](appendix-b-cm-endpoints.md) retains each original $L_p,C_p$ pair.

**The weak boundary of a strict matching target.** Put $D=2^{20}$, $P=2^{28}$, $\delta_{11}=58443/524288$ and $T_0=2057305236341/409600000000$. Retain the complete residue-row bound $H_p$ and complete fourth-power majorant $B_0$, and define

$$
\begin{aligned}
\xi&=D(L_p/2-\delta_{11}-T_0),\qquad K=\lceil\xi\rceil-1,\\
d_j&=2j^2-H_p,\qquad
\mathcal A(j):=[d_j\ge0\ \land\ d_j^2\ge2B_0P^2].
\end{aligned}
$$

Take the least nonnegative integer satisfying $\mathcal A(k_p)$. The predicate is eventually true and is monotone in nonnegative integers $j$ once $d_j\ge0$. The preceding Hermitian norm argument gives $C_p=k_p/D+\delta_{11}$, so for $K\ge0$ the exact equivalence is

$$
L_p/2-C_p>T_0
\quad\Longleftrightarrow\quad k_p<\xi
\quad\Longleftrightarrow\quad k_p\le K
\quad\Longleftrightarrow\quad d_K\ge0\ \land\ d_K^2\ge2B_0P^2.
$$

The last step uses leastness and monotonicity; the sign condition before squaring is essential. This characterizes the endpoint supplied by this unweighted bound, rather than the true operator norm. Equality in the row threshold can retain a strict matching margin: in the scalar example $D=E=P=1$, $Q=R=1$, $H=0$, $B_0=2$, $L=4$ and $\delta=T_0=0$, we have $\xi=2$, $K=k=1$ and $d_K^2=2B_0P^2=4$, yet $L/2-C=1>0$. This is an abstract boundary example, not an actual CM block; strict row slack is sufficient rather than necessary.

At $p=961$, the original parameters are $B_0=414875680011$, $H_p=2337268129881$, $k_p=11109838$, while the target integer is $K=17185443$. The [original sources, complete row receipts and exact reconciliation](https://github.com/the-omega-institute/trureturing-experiments/tree/c4452bc580c5995470607e7ef5c8a6cc16b1942c/experiments/cm-eleven-sector/p961-976) preserve all $90112$ target-row comparisons and production of $253800448$ upper-triangle entries, with arbitrary-precision direct samples of $9680$ first-square and $80$ fourth-power entries. These samples are not an independent complete replay. All sixteen first-square bounds miss the same target; all original fourth-power bounds reach it. This proves neither optimality of the unweighted supplier nor redundancy of the earlier stronger weighted certificates. The positive Gamma head, complete logarithmic tail, independent fifty-term enclosure with explicit remainder, all signed arithmetic terms, both endpoints, product order and integer-width guards remain intact. This is a manual certificate (`ARGUED`), without Lean verification.

All sixteen actual blocks $977\le p\le992$ have $d_K>0$, and every scalar row satisfies $2P^2\sum_j u_{ij}<d_K^2$. The original unweighted test already passes with $m=1$ and weight $\mathbf1$, without weight refinement. At $p=992$, the parameters are $B_0=444941528005$, $H_p=2340925554160$, $k_p=11304110$ and $K=17218734$. The [original sources, complete row receipts and exact reconciliation](https://github.com/the-omega-institute/trureturing-experiments/tree/79e25389cdbcfb5a363d9a4abdf0cefc0d09341f/experiments/cm-eleven-sector/p977-992) preserve all $90112$ target-row comparisons, production of $253800448$ upper-triangle entries and independent arbitrary-precision samples of $9680$ first-square and $80$ fourth-power entries; these samples are not an independent complete numerical replay. Every first-square bound misses the same target; this proves neither optimality of the unweighted bound nor redundancy of the earlier stronger weighted certificates. Full Gamma tails, independent enclosures with explicit remainders, signed terms, both finite endpoints, ordered products and integer-width guards are retained. This is a manual derivation (`ARGUED`), without Lean verification. [original unweighted target sources and receipts for $993\le p\le1008$](https://github.com/the-omega-institute/trureturing-experiments/tree/9f03ec9939bbdbeee8c2da878537b490dad97a2f/experiments/cm-eleven-sector/p993-1008).

**Compare the rational target directly.** The integer-root test can avoid its final integer rounding. Retain the same Hermitian decomposition, $B_0,H_p\ge0$, $D,P>0$ and coefficient error, and define the unrounded supplier root. For any rational number $r=a/c$, the following criteria are exact:

$$
\begin{aligned}
\alpha_p&=\sqrt{\frac{H_p+\sqrt{2B_0P^2}}2},\qquad
\|Q_p\|\le\alpha_p/D,\\
r&=a/c,\quad c>0,\qquad Z=2a^2-H_pc^2,\\
\alpha_p<r&\quad\Longleftrightarrow\quad
a>0\ \land\ Z>0\ \land\ Z^2>2B_0P^2c^4,\\
\alpha_p\le r&\quad\Longleftrightarrow\quad
a\ge0\ \land\ Z\ge0\ \land\ Z^2\ge2B_0P^2c^4.
\end{aligned}
$$

Since $\alpha_p\ge0$, strict comparison first requires $r>0$. Comparing nonnegative squares, $\alpha_p<r$ is equivalent to $\sqrt{2B_0P^2}<2r^2-H_p$; the right side must be positive. A second comparison of nonnegative squares and multiplication by the positive denominator $c^4$ gives the first criterion. The same two steps with nonnegative signs preserve equality and give the weak criterion; $a=0$ is admitted exactly when $B_0=H_p=0$. A negative sign branch cannot be admitted merely because its square is large. For the complete row maximum $B_0=\max_i\sum_j u_{ij}$, the last comparison is equivalent to checking every complete row. These large integers use arbitrary precision, independently of the native matrix-product width guards.

Take $r=D(L_p/2-\delta_{11}-T_0)$. The strict criterion exactly characterizes the unrounded endpoint $L_p/2-\delta_{11}-\alpha_p/D>T_0$. The weak criterion gives only the numerical endpoint $\ge T_0$; actual CM blocks separately satisfy the complete Gamma bound $\tau_0(pT)>L_p$, so the true matching-block margin is still strictly above $T_0$. This does not make the numerical endpoint itself strictly above $T_0$. For example, $D=P=1$, $Q=R=[1]$, $B_0=2$, $H_p=0$ and $r=1$ give $\alpha_p=r$: the strict criterion rejects and the weak one accepts. These criteria characterize the supplier; rejection neither refutes the true operator-norm target nor supplies a negative vector. Complete Gamma tails, crossings and the form domain retain their separate obligations.

The original integer criterion is equivalent to $\lceil\alpha_p\rceil<r$, which implies the direct strict criterion; the converse fails. A Gaussian-integer example retaining the original decomposition has $D=P=E=1$, $Q=\left(\begin{smallmatrix}1&1\\1&-1\end{smallmatrix}\right)$, $R=Q^2=2I$, $H_p=0$, $B_0=8$ and $r=3/2$, so $\alpha_p=\sqrt2$. The integer target $K=1$ rejects, whereas $a=3,c=2,Z=18$ gives $324>256$ and the direct criterion accepts. Every previously accepted certificate remains valid. For the actual blocks $1009\le p\le1024$, both criteria pass all $90112$ rows; no additional block is rescued here, and no improvement to the norm supplier or running time is claimed.

Accumulation uses signed $128$-bit integers. Before conversion, check $0<a_i+w_i<2^{62}$ coordinatewise and $B_0\max_i v_i<2^{126}$ for every nonnegative partial sum; integer row ceilings must remain below $2^{61}$. An independent computation reconstructs all $90112$ initial weights from complete saved matrices, then every row of $a,v,\mathsf Uv$ from the full majorant. Split $v$ into four $16$-bit limbs, check $B_0(2^{16}-1)<2^{63}$ for each, and recombine using arbitrary-precision integers. Separate direct products check $9680$ first-square and $80$ fourth-power entries, covering both endpoints. The [original sources, full row receipts and exact acceptance](https://gist.github.com/AlyciaBHZ/2550e5c4f93593458562d875555acea4/8a9697cab5783091e814f235375f97add6a8403d) distinguish production of all $253800448$ upper-triangle entries, complete row-action replay and independent product samples; the latter two are not a second complete fourth-power replay. Every Gamma endpoint retains the positive head, complete logarithmic tail and an independent enclosure with explicit remainder. This is a manual certificate (`ARGUED`), without Lean verification.

The second updated positive integer weights and row actions require at most $92$ and $130$ bits respectively, so signed $128$-bit accumulation is insufficient. Expand each weight into nonnegative $16$-bit digits, check $B_0(2^{16}-1)<2^{63}$ before each limb dot product, and recombine exactly with arbitrary-precision integers. Neither weight update uses componentwise scaling or rounding; the earlier one-update $2^{62}$ and $2^{126}$ guards remain. Reconstruct all $90112$ second weights and row actions from the complete majorant, and directly check another $192$ complete row actions with arbitrary-precision integers. The [original sources and acceptance receipts](https://gist.github.com/AlyciaBHZ/9cbb6b390bc9510880d168579b881c18/630baf9e4734ae9a793742a2b9a21d9862c12bac) preserve production of all $253800448$ upper-triangle entries, complete row-action reconstruction and direct samples of $9680$ first-square and $80$ fourth-power entries. These are not a second complete fourth-power replay. Every Gamma endpoint retains the positive head, complete logarithmic tail and an independent enclosure with explicit remainder. This is a manual certificate (`ARGUED`), without Lean verification.

All sixteen least roots are strictly smaller than their once-updated roots. The second update alone gains $50104/1048576$ to $96522/1048576$. Compare two updates, one update, initial diagonal weights, unweighted quartic and staged chord bounds only on identical matrices and $H_p$. The uniform Hermitian and conservative estimates still use their original unweighted $B_0$; earlier least-integer residue bounds retain their original scope.

**One complete-row envelope for a family of carriers.** On a nonempty finite carrier set $I$, retain each Hermitian decomposition. Suppose every absolute row sum of $R_p^2$ and $U_p$ is at most $B_p/2$ and $H_p/2$ respectively, where $B_p,H_p\ge0$ and $D,P>0$. Apply the preceding complex quadratic-row estimate once to each matrix, with both weights one and $a_i=\overline{x_i}$. Hermitian symmetry supplies the required symmetry of entry norms and $x^*R_p^2x=\|R_px\|^2$. Taking the family maxima of the complete row bounds leaves a single common integer comparison:

$$
\begin{aligned}
U_p&=D^2Q_p^2-PR_p,\qquad B_*:=\max_{p\in I}B_p,\quad H_*:=\max_{p\in I}H_p,\\
2\|R_px\|^2&\le B_*\|x\|^2,\qquad 2|x^*U_px|\le H_*\|x\|^2,\\
d&:=2k^2-H_*\ge0,\qquad d^2\ge2B_*P^2,\qquad k\in\mathbb Z_{\ge0},\\
(2P\|R_px\|)^2&\le2B_*P^2\|x\|^2\le d^2\|x\|^2,\\
2D^2\|Q_px\|^2&\le2P\|x\|\|R_px\|+H_*\|x\|^2\le2k^2\|x\|^2.
\end{aligned}
$$

Both sides of the first square comparison are nonnegative, so $2P\|R_px\|\le d\|x\|$. Take real parts in the quadratic identity and apply Cauchy–Schwarz to obtain the last line; another nonnegative square comparison gives $\|Q_px\|\le(k/D)\|x\|$, including $x=0$. No matrices from distinct carriers are multiplied or required to commute. If every complete Gamma diagonal is strictly above $L_*/2$ and $\|V^{pp}-Q_p\|\le\delta_{11}$, each nonzero component has matching quotient strictly above $L_*/2-\delta_{11}-k/D$. A nonzero finite tuple has at least one nonzero component, so summing preserves strictness. Subtract $\ell_{11}$ once for the whole tuple, including reflected negative carriers and cross-sector couplings. The mixed floor is $L_*/2-\delta_{11}-k/D-\ell_{11}$; do not add subband floors that have already paid this crossing debit.

For $1025\le p\le1040$, both $B_*=430990965801$ and $H_*=2359489123302$ come from $p=1039$. Take $L_*=L_{1025}=43175957501/1000000000$: the complete positive Gamma series and its integral tail at $t=327680\cdot1025<1025T$ give a strict lower endpoint, and monotonicity of the complete Gamma symbol extends it to every $p\ge1025$. No monotonicity of arithmetic norms or matching endpoints is assumed. The least common root is $k=11215681$, giving common norm upper endpoint $11332567/1048576$, matching endpoint $22078260559149/2048000000000$ and, after one debit, $284187469117129/43008000000000>33/5$. The common target integer for the fixed $T_0$ is $K=17253049$, which passes the sign-guarded quartic gate. The original individual endpoints remain stronger: the minimum at $p=1039$ is $884241757237/81920000000$, giving mixed floor $11390836796977/1720320000000>331/50$. The common-envelope loss is exactly $27132199/2000000000$. Here both row extrema occur at the weakest carrier, so the loss is exactly half the Gamma lower-endpoint increase from the left carrier. All sixteen original endpoint pairs are retained.

A common envelope can lose dependence on the carrier. With $D=P=1$, the scalar carriers $(Q_1,R_1,U_1)=(1,1,0)$ and $(Q_2,R_2,U_2)=(1,0,1)$ satisfy the same decomposition. Their exact suppliers are $(B_1,H_1)=(2,0)$ and $(B_2,H_2)=(0,2)$, with individual unrounded norm bounds one. The common envelope $B_*=H_*=2$ instead gives $\alpha_*=\sqrt2>5/4$. Thus every individual target can pass while the common envelope fails. This is an abstract Hermitian supplier example, not a native CM rounding example or a refutation of the true norm target. The method reuses complete rows, adds no matrix computation and claims no running-time improvement. An infinite carrier union still needs the original Gamma weighted form domain, finite-carrier form core and complete crossing bound.

The original unweighted target test passes all $90112$ rows for $1025\le p\le1040$. Complete production covers $253800448$ upper-triangle entries, supplemented by independently recomputed arbitrary-precision samples of $9680$ first-square and $80$ fourth-power entries, including interior positions and both finite endpoints. These samples are not an independent complete numerical replay. All $322$ signed terms, three primitive corrections, ordered endpoint products, conjugation-compatible truncation toward zero, integer width guards before products and accumulation, and arbitrary-precision quartic gates remain intact. Every Gamma lower endpoint retains $64$ positive terms, the complete integral tail and an independent fifty-term rational logarithm enclosure with explicit remainder. See the [original sources, complete row receipts and common-envelope proof](https://github.com/the-omega-institute/trureturing-experiments/tree/a53bf032932cd5a5c106ea2a25a2e5368fe69986/experiments/cm-eleven-sector/p1025-1040). These are manual certificates (`ARGUED`), without Lean verification.


To use this table, first form the matching difference $L_p/2-C_p$ at the same carrier, take its minimum over the selected carriers, and then subtract the complete crossing loss $1435648021/344064000$ once. The minimum on $913\le|p|\le928$ is at boundary carrier $p=913$ and gives $303199407416791/43008000000000>7$ after that debit. The minimum on $897\le|p|\le912$ occurs at interior carrier $p=910$; the minimum on $881\le|p|\le896$ occurs at interior carrier $p=889$; the minimum on $865\le|p|\le880$ occurs at interior carrier $p=872$; the minimum on $849\le|p|\le864$ occurs at boundary carrier $p=849$; the minimum on $833\le|p|\le848$ occurs at interior carrier $p=841$; the minimum on $817\le|p|\le832$ occurs at interior carrier $p=822$; the minimum on $801\le|p|\le816$ occurs at interior carrier $p=802$; the minimum on $785\le|p|\le800$ occurs at boundary carrier $p=785$; the minimum on $769\le|p|\le784$ occurs at interior carrier $p=771$; the minimum on $753\le|p|\le768$ occurs at interior carrier $p=758$; the minimum for $737\le|p|\le752$ occurs at interior carrier $p=750$; the minimum for $721\le|p|\le736$ remains at $p=735$, while $705\le|p|\le720$ retains its minimum at $p=715$, and the preceding band $689\le|p|\le704$ retains its minimum at $p=689$; the two preceding bands $673\le|p|\le688$, $657\le|p|\le672$ retain their minima at $p=675$, $p=669$, respectively, and the cumulative prefix still has its minimum at $p=3$. On $945\le|p|\le960$, the minimum is at $p=952$ and gives $42512122945331/5376000000000>79/10$ after one debit; the preceding $p=932$ floor $>15/2$ on $929\le|p|\le944$ is unchanged. On $961\le|p|\le976$, the minimum is at $p=961$ and gives $71438952594661/10752000000000>33/5$ after one debit; the stronger preceding floor $>79/10$ on $945\le|p|\le960$ is unchanged. The table does not replace the analytic Gamma, compression and crossing-operator suppliers.

For $993\le p\le1008$, the original unweighted gate passes in all $90112$ scalar rows without refining weights. At $p=995$, $B_0=427612779442$, $H_p=2337734471518$, the least root is $k_p=11193359$ and $K=17221900$. The minimum matching endpoint is $22061022058983/2048000000000$; one complete crossing debit gives $283825460613643/43008000000000>659/100$. Production retains all $253800448$ upper-triangle entries; separate arbitrary-precision checks cover $9680$ first-square and $80$ fourth-power entries. These samples are not an independent complete replay. The full Gamma head and tail, independent logarithm enclosure, $322$ signed terms, primitive corrections, ordered products, finite endpoints and integer guards remain intact. This is a manual certificate (`ARGUED`), without new Lean verification.

For $1009\le p\le1024$, the weakest matching endpoint is at interior carrier $p=1016$, namely $21253007301251/2048000000000$. One complete crossing debit gives $266857150701271/43008000000000>31/5$, with strict margin $207550701271/43008000000000$. The original parameters are $B_0=498871557048$, $H_p=2333183013223$, $k_p=11628963$ and $K=17243801$. The original unweighted fourth-power test passes all $90112$ rows; complete production retains $253800448$ upper-triangle entries, with separate arbitrary-precision samples of $9680$ first-square and $80$ fourth-power entries. These samples are not an independent complete numerical replay. The complete Gamma head and logarithmic tail, independent enclosures with explicit remainders, all $322$ signed terms, primitive corrections, both finite endpoints, ordered products and integer guards remain intact. See the [original sources, complete row receipts and rational target proof](https://github.com/the-omega-institute/trureturing-experiments/tree/ce0ab94084f1522993e0ec0d7a92591fef265265/experiments/cm-eleven-sector/p1009-1024). This is a manual certificate (`ARGUED`), without Lean verification.

## Paired Row Suppliers and Their Relative Headroom {#sec-ou-appb-cm-eleven-paired-gate}

**One weighted gate preserves both suppliers in every row.** Let $Q,R,U$ be Hermitian complex matrices on a nonempty finite index set, with $D,P>0$ and $D^2Q^2=PR+U$. Let $M$ be symmetric and entrywise nonnegative, with $M_{ij}\ge2|(R^2)_{ij}|$, and let $H_i\ge2\sum_j|U_{ij}|$. Choose one positive weight vector $w$ and $r\ge0$. If every row satisfies the following conditions, then $\|Q\|\le r/D$ in the original complex Euclidean norm:

$$
\begin{aligned}
a_i&:=\sum_j M_{ij}w_j,\qquad d_i:=2r^2-H_i\ge0,\\
d_i^2w_i&\ge2P^2a_i,\qquad
c_i:=d_i/(2P)\ge0,\quad C:=\operatorname{diag}(c_i).
\end{aligned}
$$

The first inequality below follows by expanding a nonnegative square. Multiply by $M_{ij}$ and exchange the symmetric finite double sum. Equivalently apply the previously cited frozen complex quadratic-row estimate to $R^2$, using coefficients $a_i=\overline{x_i}$, scaling vector $w$ and energy weights $c_i^2$; apply it to $U$ with all-ones scaling and energy weights $H_i/2$. For every complex vector $x$ this gives

$$
\begin{aligned}
2|x_i||x_j|&\le(w_j/w_i)|x_i|^2+(w_i/w_j)|x_j|^2,\\
\|Rx\|^2&\le\frac12\sum_i(a_i/w_i)|x_i|^2\le\|Cx\|^2,\\
\operatorname{Re}(x^*Ux)&\le\sum_i(H_i/2)|x_i|^2.
\end{aligned}
$$

To prove $R\le C$, suppose $C-R$ has a negative eigenvalue $\mu<0$ with nonzero eigenvector $v$. Then $Rv=Cv-\mu v$ and

$$
\|Rv\|^2-\|Cv\|^2
=\mu^2\|v\|^2-2\mu\sum_i c_i|v_i|^2>0.
$$

This contradicts $\|Rv\|\le\|Cv\|$. No commutation of $R,U,C$ is required. The exact Hermitian decomposition now gives

$$
\begin{aligned}
D^2\|Qx\|^2
&=P\operatorname{Re}(x^*Rx)+\operatorname{Re}(x^*Ux)\\
&\le\sum_i(Pc_i+H_i/2)|x_i|^2=r^2\|x\|^2.
\end{aligned}
$$

Comparing nonnegative squares proves the claim, including $x=0$; an empty index set is separately trivial. A zero $d_i$ is allowed: the gate forces $a_i=0$, and $M\ge0,w>0$ force that entire row of $M$ to vanish. For integral native suppliers and positive integer weights, rational targets have the entirely integral form

$$
z_i:=2n^2-H_i e^2\ge0,\qquad
z_i^2w_i\ge2P^2e^4a_i,\qquad r=n/e,\quad n\ge0,\ e>0.
$$

Both sign guards are essential. Weights are fixed before checking the whole gate; taking coordinatewise minima from different witnesses is invalid. These auxiliary Schur weights change neither the vector norm nor the global Gamma form domain. All-ones weights recover the paired supplier $D^2\|Q\|^2\le\max_i[H_i/2+P\sqrt{B_i/2}]$, where $B_i=\sum_jM_{ij}$. Replacing both rows by separate maxima recovers the original rectangular bound. For fixed witnesses, the least accepted integer is the maximum of the individual row roots. Weak equality is allowed, and rejection gives neither a true norm lower bound nor a negative vector.

The recovered all-ones-weight row bound is sharp in the abstract supplier class: take $R=\operatorname{diag}(\sqrt{B_i/2})$, $U=\operatorname{diag}(H_i/2)$ and $Q=D^{-1}\operatorname{diag}(\sqrt{P\sqrt{B_i/2}+H_i/2})$ to attain the maximum. This asserts no sharpness under the actual truncation and Toeplitz constraints. An exact strict-improvement example is $D=P=1,Q=I_2,R=\operatorname{diag}(0,1),U=\operatorname{diag}(1,0)$. The row suppliers are $(B,H)=(0,2),(2,0)$: the paired gate accepts $k=1=\|Q\|$, whereas the original rectangular envelope requires $k=2$.

For the actual CM blocks, $Q=Q_{\rm int}/D$, $D=2^{20}$ and $P=2^{28}$, while the proof uses the integer matrix $R=\operatorname{trunc}(Q_{\rm int}^2/P)$. The physically normalized rounded square is $R/E$, where $E=4096$ and $D^2=PE$. The complete fourth-power row suppliers bound $R^2$, not $(R/E)^2$. Truncation toward zero respects conjugation, making $R,U=Q_{\rm int}^2-PR$ Hermitian. The original `fourth_rows` and `residue_rows` share index $11i+s$ and must be paired row by row, without sorting either array independently. This postprocessor produces no new matrix or row.

Coefficients and complex products use signed $64$-bit integers, and first-square row sums use $128$-bit integers; the fourth-power check $8n^2M_R^2<2^{61}$ also covers the complete chord row sums, where $n=5632$ and $M_R$ is the largest absolute component of $R_p$. All norms here are complex Euclidean operator norms; the final ceiling is checked by integer squared inequalities. The 1151 complete fourth powers cover $6482432$ scalar rows and $18257769728$ upper-triangle entries, with integer ranges checked before products, endpoint updates and row-sum accumulation. Arbitrary-precision integers independently check $696355$ first-square entries and $5755$ fourth-power entries, including interior positions and both endpoints; these independent entry checks supplement the complete row-sum computation. The smallest certified matching lower bound in the table occurs at $p=3$, whose receipt gives $B_3=418788713682$ and $r_3=457597$, hence $\min_{2\le p\le1152}(L_p/2-C_p)=L_3/2-C_3=2057305236341/409600000000$, and $L_3/2-C_3-149240179/125000000=7679543057719/2048000000000>0$.

Set $C_p^{\rm pair}=k_{{\rm pair},p}/D+\delta_{11}$ and retain the original $C_p$. The true Gamma diagonal is strictly above $L_p/2$, so the true matching quotient is strictly above $L_p/2-C_p^{\rm pair}$. Alternatively set $r=D(L_p/2-\delta_{11}-T_0)>0$ and check the same quartics row by row. Weak equality preserves strictness of the true matching quotient, but does not make the numerical endpoint itself strict. Take the minimum endpoint over a finite carrier family, reflect by conjugation, and subtract $\ell_{11}$ once for the entire vector. Infinite closure still requires the original Gamma weighted form domain and finite-carrier form core.

**Relative supplier headroom at the same target.** Fix a nonempty finite carrier family and each $r_p=D(L_p/2-\delta_{11}-T_0)>0$. Relax the correspondingly indexed suppliers simultaneously to $sB_{p,i},sH_{p,i}$, with dimensionless $s\ge1$. This compares supplied upper bounds without assuming an error model for the actual matrices. Write $r_p=n_p/d_p$, $s=u/v$, where $n_p,d_p,u,v$ are positive integers. The paired gate is exactly equivalent to the following two integer comparisons:

$$
\begin{aligned}
z_{p,i}&:=2n_p^2v-H_{p,i}u d_p^2\ge0,\\
z_{p,i}^2&\ge2P^2B_{p,i}u v d_p^4.
\end{aligned}
$$

To prove this, multiply both $2r_p^2-sH_{p,i}\ge0$ and its squared comparison by positive denominators; the sign guard cannot be dropped. The equivalent scalar supplier bound is $sH_{p,i}/2+P\sqrt{sB_{p,i}/2}\le r_p^2$, continuous and nondecreasing in $s$. If $s=1$ is admitted and at least one supplier is positive, the finite family's common admissible set is a closed interval $[1,s_{\max}]$ with finite right endpoint. Taking $B_{p,*}=\max_iB_{p,i}$ and $H_{p,*}=\max_iH_{p,i}$ separately at each carrier gives the rectangular envelope. Its admissible set is contained in the paired set; when its baseline is admitted too, $s_{\rm rect}\le s_{\max}$.

For each fixed $s$, diagonal matrices $R_{ii}=\sqrt{sB_i/2}$, $U_{ii}=sH_i/2$, $Q_{ii}=\sqrt{PR_{ii}+U_{ii}}/D$ attain the bound in the abstract supplier class. These matrices at different $s$ do not describe a perturbation path for the actual fixed truncation or Toeplitz matrices, or establish their true tolerance. Rejection supplies no actual negative vector. Equality at the threshold gives a weak norm bound; strict true matching still comes from the separately strict complete Gamma lower bound.

For $1041\le p\le1056$, every original unweighted bound passes the fixed target. The weakest carrier $p=1041$ has matching endpoint $137594311347/12800000000$ and mixed floor $7071522087523/1075200000000>657/100$. Pairing the same complete rows gives $k_{{\rm pair},1041}=11262228<11264266$ and $C_{1041}^{\rm pair}=5689557/524288$. The weakest carrier remains $p=1041$, with matching endpoint $2201907028427/204800000000$ and, after one debit, $28294447334467/4300800000000>3289/500$. The exact improvement is $1019/524288$. The following table keeps every original root and lists the paired roots separately. Neither the original endpoint table nor stronger historical subbands are overwritten; the complete prefix remains strictly above $17/20$.

| $p$ | $k_p$ | $k_{{\rm pair},p}$ |
| ---: | ---: | ---: |
| $1041$ | $11264266$ | $11262228$ |
| $1042$ | $10857099$ | $10854624$ |
| $1043$ | $11243178$ | $11241149$ |
| $1044$ | $10990712$ | $10988446$ |
| $1045$ | $11193088$ | $11190577$ |
| $1046$ | $10918192$ | $10915789$ |
| $1047$ | $10679549$ | $10677217$ |
| $1048$ | $10855368$ | $10852998$ |
| $1049$ | $11013895$ | $11011566$ |
| $1050$ | $10778927$ | $10776926$ |
| $1051$ | $10826976$ | $10824822$ |
| $1052$ | $10757430$ | $10755323$ |
| $1053$ | $10722376$ | $10720165$ |
| $1054$ | $10950166$ | $10948039$ |
| $1055$ | $10972558$ | $10970586$ |
| $1056$ | $10831062$ | $10828553$ |
| $1057$ | $10827419$ | $10825371$ |
| $1058$ | $10828168$ | $10825565$ |
| $1059$ | $10735866$ | $10733594$ |
| $1060$ | $11268719$ | $11266420$ |
| $1061$ | $11149246$ | $11146550$ |
| $1062$ | $10767090$ | $10764921$ |
| $1063$ | $10866496$ | $10864607$ |
| $1064$ | $10833801$ | $10831275$ |
| $1065$ | $10877328$ | $10875024$ |
| $1066$ | $10980656$ | $10978531$ |
| $1067$ | $10653627$ | $10650885$ |
| $1068$ | $10920781$ | $10918612$ |
| $1069$ | $10991337$ | $10989536$ |
| $1070$ | $11127949$ | $11125516$ |
| $1071$ | $10811659$ | $10809223$ |
| $1072$ | $10917545$ | $10914857$ |

All $90112$ complete fourth-power rows and their correspondingly indexed residue rows pass the paired test, with rejection checked at every preceding integer. Original production covers $253800448$ upper-triangle entries, supplemented by independent arbitrary-precision samples of $9680$ first-square and $80$ fourth-power entries. These samples are not an independent complete replay. All $322$ signed terms, three primitive corrections, both finite endpoints, ordered products, complex chord ceilings and integer-width guards are retained. Every Gamma lower endpoint keeps $64$ positive terms, the complete integral tail and an independent fifty-term rational logarithm enclosure with explicit remainder. The paired postprocessor also passed $2767$ exact diagnostics. The finite Hermitian proof received mathematical and source review but has not been compiled in Lean; the actual interval, matrix-row and Gamma suppliers still require separate formalization. See the [original sources, complete row receipts and paired-row proof](https://github.com/the-omega-institute/trureturing-experiments/tree/c3598606ba53ba90ec122d92e0db8e8d825eee1b/experiments/cm-eleven-sector/p1041-1056). This is a manual argument (`ARGUED`), without Lean verification.

For $1057\le p\le1072$, all original unweighted target tests pass. The weakest carrier $p=1060$ has original matching endpoint $22043434968583/2048000000000$ and, after one debit, $283456131715243/43008000000000>659/100$. Pairing corresponding rows gives matching endpoint $11023962601479/1024000000000$ and mixed floor $141775213318559/21504000000000>824/125$. The weakest carrier remains $p=1060$, and the band floor improves by exactly $2299/1048576$. The table continues with all sixteen original and paired roots; the original endpoints and stronger historical subbands are retained.

For the same $1057\le p\le1072$ carrier family and fixed $T_0$, complete rowwise integer comparisons give

$$
\begin{aligned}
\frac{23264092561}{4294967296}&\le s_{\max}<\frac{11632046281}{2147483648},\\
\frac{2902734219}{536870912}&\le s_{\rm rect}<\frac{23221873753}{4294967296},\\
s_{\max}-s_{\rm rect}&>\frac{5277351}{536870912}.
\end{aligned}
$$

Both brackets have width $1/4294967296$. The paired upper factor is first rejected at $p=1060$, zero-based scalar row $5625$. All $90112$ complete row pairs participate; direct rational comparisons of both boundary factors total $180256$ checks, supplemented by an independent review of selected boundaries and endpoints. These postprocessors produce no new matrices. Original production covers $253800448$ upper-triangle entries; independent arbitrary-precision direct products sample only $9680$ first-square and $80$ fourth-power entries, including both endpoints, and are not an independent complete replay. All $322$ signed terms, three primitive corrections, ordered products, complex chords and integer-width guards remain. Each Gamma lower endpoint retains $64$ positive terms, the complete integral tail and an independent fifty-term rational logarithm enclosure with explicit remainder. The relative-factor criterion and actual suppliers still need separate formalization. This is a manual argument (`ARGUED`), not yet compiled in Lean. See the [original sources, complete row receipts and relative-supplier proof](https://github.com/the-omega-institute/trureturing-experiments/tree/be4d4e175e4da06f48ef564bab7ffe01346a068c/experiments/cm-eleven-sector/p1057-1072).

## Weak and Strict Comparison Boundaries {#sec-ou-appb-cm-eleven-comparison-boundaries}

**The exact weak and strict comparison boundaries.** Retain the finite real symmetric entrywise nonnegative $M$ above, and put $\theta_i:=d_i^2/(2P^2)\ge0$, $\Theta:=\operatorname{diag}(\theta_i)$ and $L:=\Theta-M$. The following is a manual proof (`ARGUED`), not compiled in Lean:

$$
\begin{aligned}
\exists w>0:\ Mw\le\Theta w&\quad\Longleftrightarrow\quad L\text{ is positive semidefinite},\\
\exists w>0:\ Mw<\Theta w&\quad\Longleftrightarrow\quad L\text{ is positive definite}.
\end{aligned}
$$

First prove the weak criterion. For any positive $w$, write $s=Lw$. Expanding squares and exchanging the symmetric finite double sum gives, for every real vector $x$,

$$
x^{\mathsf T}Lx=\sum_i\frac{s_i}{w_i}x_i^2+
\frac12\sum_{i,j}M_{ij}w_iw_j\left(\frac{x_i}{w_i}-\frac{x_j}{w_j}\right)^2.
$$

The expanded square terms total $\sum_i((Mw)_i/w_i)x_i^2-x^{\mathsf T}Mx$; cancellation with the first term proves the identity. If $s\ge0$, the right side is nonnegative, so $L$ is positive semidefinite; if every $s_i>0$, it is positive for $x\ne0$. Splitting a complex vector into real and imaginary parts gives the same conclusion. Matrix order here is quadratic-form order, not entrywise comparison.

For the converse, induct on matrix size, allowing the empty matrix in recursive calls. The real symmetric $L$ has nonpositive off-diagonal entries; write

$$
L=\begin{pmatrix}a&b^{\mathsf T}\\b&C\end{pmatrix},\qquad
S=C-bb^{\mathsf T}/a\quad(a>0).
$$

Positive semidefiniteness gives $a\ge0$, $b\le0$. If $a=0$, each two-by-two principal determinant gives $-b_j^2\ge0$, hence $b=0$; recurse on $C$ to obtain $v>0,Cv\ge0$, and take $w=(1,v)$. If $a>0$, evaluating the original quadratic form at $(-b^{\mathsf T}y/a,y)$ gives $y^{\mathsf T}Sy$, so $S$ is positive semidefinite and still has nonpositive off-diagonal entries. Recurse to obtain $v>0,Sv\ge0$. When $b\ne0$, take $w_1=-b^{\mathsf T}v/a>0$, giving $L(w_1,v)=(0,Sv)\ge0$; when $b=0$, take $w_1=1$, whose residual is instead $(a,Sv)\ge0$. This covers singular blocks, disconnected blocks and isolated zero coordinates without Perron theory. Rational data give rational recursive operations and witnesses; clearing finitely many positive denominators gives positive integer weights, with no bit-length or complexity bound.

The identity also determines the exact kernel. Join $i,j$ when $M_{ij}>0$, $i\ne j$. For a positive weak witness $w$ with $s=Lw\ge0$, zero energy requires $x_i/w_i$ to be constant on each connected component; one $s_i>0$ in that component forces the constant to vanish. Each component with entirely zero residual contributes exactly one kernel direction generated by the restriction of $w$. Conversely these vectors directly satisfy $Lx=0$. Nullity therefore equals the number of components with entirely zero residual; one zero residual coordinate does not imply singularity.

For the strict converse, retain the short inverse argument. Positive definiteness makes $L$ invertible; solve $Lw=\mathbf1$. Set $u_i=\max(-w_i,0)$, $v_i=\max(w_i,0)$, so $w=v-u$ with disjoint supports. Nonpositive off-diagonal entries give $u^{\mathsf T}Lv\le0$. If $u\ne0$, then $0\le u^{\mathsf T}\mathbf1=u^{\mathsf T}Lv-u^{\mathsf T}Lu<0$, a contradiction. Thus $w\ge0$; a zero coordinate would give a nonpositive left side in that row, contradicting the right side $1$. Hence $w>0$ and $Lw=\mathbf1>0$. Rational data give a rational witness and, after clearing denominators, an integer witness.

A boundary example is $L=\left(\begin{smallmatrix}4&-2\\-2&1\end{smallmatrix}\right)$: it is singular positive semidefinite, all-ones weights give residual $(2,-1)$, and $w=(1,2)$ gives zero residual; there is no strict witness. For $L=\left(\begin{smallmatrix}2&-1\\-1&2\end{smallmatrix}\right)$, the induction can give $w=(1/2,1)$ with residual $(0,3/2)$; the matrix remains positive definite and $w=(1,1)$ is a strict witness. If some $\theta_i=0$, weak feasibility forces the entire corresponding row and column of $M$ to vanish; that coordinate admits weak acceptance but prevents strict feasibility on the full index set. Removing either signs or symmetry breaks the criterion: $L=\left(\begin{smallmatrix}1&2\\2&1\end{smallmatrix}\right)$ has positive residual at $w=(1,1)$ but energy $-2$ at $x=(1,-1)$; $L=\left(\begin{smallmatrix}1&-4\\0&1\end{smallmatrix}\right)$ has nonnegative residual at $w=(4,1)$ but negative energy at $x=(1,1)$.

For CM, first retain $d_i=2r^2-H_i\ge0$; a large square cannot admit a negative sign branch. A weak witness exists exactly when $L(r)=\operatorname{diag}(d_i^2/(2P^2))-M$ is positive semidefinite, and the preceding Hermitian proof then gives $\|Q\|\le r/D$. This optimizes only the comparison certificate: discarding signs in $M$ can still exclude a true norm bound. Weights change neither the Euclidean norm nor the global Gamma form domain. No Schur recursion or optimal-weight solve has been performed on a native $5632$-dimensional matrix; new weights require fresh integer-width checks and cannot inherit the old $2^{126}$ guard.

Only when every $\theta_i>0$, the finite nonnegative-matrix polynomial criterion also gives

$$
A:=\Theta^{-1}M,\qquad
\exists w>0:\ Mw<\Theta w
\quad\Longleftrightarrow\quad\exists m\ge1:\ A^m\mathbf1<\mathbf1.
$$

The proof is the [finite-weight criterion above](#positive-weights-and-comparison-matrix-feasibility)'s telescoping identity: $Mw<\Theta w$ is exactly $Aw<w$, and the reverse direction takes $w=\sum_{j=0}^{m-1}A^j\mathbf1\ge\mathbf1$. If $A=G/q$ with integral $G$ and positive integer $q$, then $v_m=\sum_{j=0}^{m-1}q^{m-1-j}G^j\mathbf1$ satisfies $(qI-G)v_m=q^m\mathbf1-G^m\mathbf1$. At $A=I$ every positive weight is weakly feasible but all finite polynomial residuals vanish; the weak criterion includes this singular boundary, and a failed degree remains inconclusive. For $M=\left(\begin{smallmatrix}0&4\\4&0\end{smallmatrix}\right)$ and $\theta=(1,25)$, $A\mathbf1=(4,4/25)$ fails but $A^2\mathbf1=(16/25,16/25)<\mathbf1$; $w=(5,29/25)$ works. The integer version $q=25,G=\left(\begin{smallmatrix}0&100\\4&0\end{smallmatrix}\right),v_2=(125,29)$ gives residual $(225,225)>0$. A common denominator can be large; no running-time gain is claimed.

A dual obstruction is $y\ge0,y\ne0$ with $M^{\mathsf T}y\ge\Theta y$; multiplying any strict row inequality by $y$ gives a contradiction. This excludes the comparison certificate only. In dimension three, $R=3I-J$ and $Q^2=R$ have $\|Q\|^2=3$, while $M=2|R^2|$ has row sums $24$. At $H=0,r=9/5$, $\theta=2r^4<24$ excludes even weak weights by their minimum coordinate, although $3<r^2$. No negative native CM vector follows.

## Two-Action Obstructions for All Positive Weights {#sec-ou-appb-cm-eleven-two-action-obstruction}

**Two retained actions can exclude every positive weight.** The energy identity also gives a negative certificate without solving the full matrix. Let the index set be finite and nonempty, let $M$ be real symmetric and entrywise nonnegative, and take $H_i\ge0$, $P>0$, retaining $r\ge0$ and $d_i(r)=2r^2-H_i\ge0$. Put $u=\mathbf1$ and fix a second positive vector $v$; suppose the complete actions $b=Mu$, $c=Mv$ are retained. Symmetry requires $\sum_i c_i=\sum_i v_i b_i$; this consistency identity alone does not verify the actions. With $V=[u,v]$, every positive weak comparison witness forces $V^{\mathsf T}L(r)V$ to be positive semidefinite.

For integral $M,H,v,P$ with $P>0$, $v_i>0$, take nonnegative integer $n$, positive integer $e$ and $r=n/e$, and define $z_i=2n^2-H_i e^2\ge0$. Clearing denominators by the positive factor $2P^2e^4$ gives the integer matrix

$$
\begin{aligned}
G&:=2P^2e^4V^{\mathsf T}L(n/e)V
   =\begin{pmatrix}A&B\\B&C\end{pmatrix},\\
A&=\sum_i z_i^2-2P^2e^4\sum_i b_i,\\
B&=\sum_i z_i^2v_i-2P^2e^4\sum_i c_i,\\
C&=\sum_i z_i^2v_i^2-2P^2e^4\sum_i v_i c_i.
\end{aligned}
$$

Direct expansion proves the three formulas. Positive semidefiniteness is exactly $A\ge0,C\ge0,AC-B^2\ge0$. Failure supplies an explicit integer negative direction: if $A<0$, take $(1,0)$; if $C<0$, take $(0,1)$; otherwise, if $A>0,AC-B^2<0$, take $(-B,A)$, with energy $A(AC-B^2)<0$; if $A=0,B\ne0$, take $(-(C+1),2B)$, with energy $-4B^2<0$. These branches cover every failure, while $A=B=0,C\ge0$ must remain accepted. For the chosen coefficients $(a,\beta)$, the vector $x=au+\beta v$ has strictly negative $L$ energy, hence $x\ne0$ even when the columns are dependent. The vector $x$ need not be positive. The preceding energy identity therefore excludes **every positive weak comparison weight** at this radius; zero energy alone gives no such exclusion. General real data give real coefficients; rational data require denominator clearing before asserting integer directions.

Above the sign boundary $r^2\ge\max_i H_i/2$, every $r_2>r_1$ makes $L(r_2)-L(r_1)$ a positive definite diagonal matrix. The finite-dimensional positive semidefinite cone is closed, and sufficiently large diagonal entries make $L(r)$ positive definite. Thus weak feasible radii form a closed upper ray with least element $r_{\rm cmp}$. If compression rejects $r_-$ and an original positive weight admits $r_+$, then

$$
r_-<r_{\rm cmp}\le r_+,\qquad
0\le\frac{r_+-r_{\rm cmp}}D<\frac{r_+-r_-}D.
$$

This bounds improvement of the comparison supplier, rather than lower-bounding the actual $Q$ norm. Evaluation needs only nine moments $\sum_i v_i^jH_i^k$ ($0\le j,k\le2$) and three $M$ bilinear moments; bisection with a fixed denominator needs no further native matrix action. The first accepted two-probe threshold is at least either one-probe threshold, but passing compression is only necessary.

A counterexample preserves the CM scalar form. Let $J$ be the all-ones matrix, $v=(1,2,3)$, $q=(1,-2,1)$, $M_0=4J$ and $M_1=4J+2qq^{\mathsf T}$. Both matrices are real symmetric and nonnegative, with the same $Mu=(12,12,12)$ and $Mv=(24,24,24)$. Take $P=1,r=2,H=(2,4,2)$; the sign guards hold and $\Theta=\operatorname{diag}(18,8,18)$. Both unscaled compressions equal $\left(\begin{smallmatrix}8&16\\16&68\end{smallmatrix}\right)$, with determinant $288>0$, yet the second diagonal entry of $\Theta-M_1$ is $-4$. Conversely, weighted Cauchy--Schwarz and $4\sum_i1/\theta_i=17/18$ give

$$
x^{\mathsf T}(\Theta-M_0)x
=\sum_i\theta_i x_i^2-4\left(\sum_i x_i\right)^2
\ge\frac1{18}\sum_i\theta_i x_i^2>0\quad(x\ne0).
$$

Thus identical complete actions do not determine full feasibility. These are abstract supplier matrices, without a claimed realization by the fixed native CM truncation.

For all $90112$ retained rows on $1089\le p\le1104$, exact postprocessing with denominator $1024$ computes each carrier's rejected radius, original admitted radius and negative-vector energy. All sixteen two-probe thresholds strictly improve the stronger one-probe threshold. Fix each stored $L_p$, $\delta_{11}$ and one complete crossing debit. Let $F_{\rm cmp}$ be the band floor obtained by using each carrier's least weak feasible radius. Then

$$
\begin{aligned}
\frac{154035303691019}{21504000000000}
&\le F_{\rm cmp}<\frac{89437807019098603}{11010048000000000}<\frac{17}2,\\
0\le F_{\rm cmp}-\frac{154035303691019}{21504000000000}
&<\frac{257748883}{268435456}.
\end{aligned}
$$

The admitted bound and strict cap are minimized separately over all carriers; both minima happen to be at $p=1102$, which cannot be assumed in general. Rechoosing positive weights for these fixed comparison suppliers therefore cannot reach $17/2$. This does not cap the true Gamma diagonal, true CM energy, better analytic suppliers or the continuous target, and supplies no negative native $Q$ vector. These fully debited floors cannot be added. The global Gamma weighted domain and every historical endpoint remain intact. The [complete postprocessor, exact diagnostics and proof](https://github.com/the-omega-institute/trureturing-experiments/tree/2e91ffe0c9439cf01b3686b8e0b593e52f906bf8/experiments/cm-eleven-sector/two-action-barrier) retain direct row-energy verification of every negative direction, $67696$ exact assertions on $1800$ small matrices, and a separate full-small-matrix grid check ($160$ matrices, $480$ roots, $640$ assertions). These support finite arithmetic and a manual argument (`ARGUED`), without Lean verification, an independent complete native replay or a native optimal-weight solve.

Later polynomial actions require new complete matrix actions. Let $J$ be the all-ones matrix, $v=(1,-2,1)$, $w=(1,2,3)$ and $M_\pm=4J\pm vv^{\mathsf T}$. These symmetric nonnegative matrices have the same $M_\pm\mathbf1=12\mathbf1$ and $M_\pm w=24\mathbf1$. For $\Theta=\operatorname{diag}(1,2,3)$ their $(\Theta^{-1}M_\pm)^2\mathbf1$ nevertheless differ by $8\Theta^{-1}v$. Saved row totals and one weighted action do not determine higher degrees.

## Two Complete Actions Determine the Positive Affine Weight Family {#sec-ou-appb-cm-eleven-affine-weights}

Fix the all-ones vector $u=\mathbf1$ and a positive vector $v$, retaining the complete actions $b=Mu$ and $c=Mv$. These two actions test every $au+\beta v>0$ without another matrix action. The following exact manual argument (`ARGUED`) optimizes this affine family only, rather than all positive weights.

Let $M$ be symmetric and entrywise nonnegative on a finite nonempty index set, with $H_i\ge0$, $P>0$, and retain

$$
d_i=2r^2-H_i\ge0,\qquad r\ge0,\qquad
 d_i^2w_i\ge2P^2(Mw)_i.
$$

This is the [weighted paired gate](#sec-ou-appb-cm-eleven-paired-gate) for the individual residue suppliers. Put $m=\min_i v_i$ and $q=\max_i v_i$. If $m=q$, the affine family consists of positive constant vectors; test only $d_i^2\ge2P^2b_i$. Henceforth suppose $m<q$.

Set $e=v-mu$ and $f=qu-v$. Both are nonnegative and $e+f=(q-m)u>0$. The endpoint values of $au+\beta v$ are $a+\beta m$ and $a+\beta q$; strict positivity is equivalent to both being positive. Thus, up to a common positive factor, the complete positive affine family is

$$
w(s)=s e+f,\qquad s>0.
$$

Indeed $au+\beta v=\alpha e+\gamma f$, where $\alpha=(a+\beta q)/(q-m)>0$ and $\gamma=(a+\beta m)/(q-m)>0$; take $s=\alpha/\gamma$. The all-ones and given $v$ witnesses correspond to $s=1$ and $s=q/m$. Either $a$ or $\beta$ may be negative; imposing their nonnegativity loses valid weights.

Write

$$
\begin{aligned}
A_i&=d_i^2(v_i-m)-2P^2(c_i-mb_i),\\
B_i&=d_i^2(q-v_i)-2P^2(qb_i-c_i).
\end{aligned}
$$

Linearity gives $d_i^2w_i(s)-2P^2(Mw(s))_i=sA_i+B_i$. Intersect the row inequalities $sA_i+B_i\ge0$ with $s>0$ to test the whole family: $A_i=0$ requires $B_i\ge0$; $A_i>0$ gives $s\ge-B_i/A_i$; $A_i<0$ gives $s\le B_i/(-A_i)$. Let $\ell$ be the maximum of all lower bounds and $0$, and $h$ the minimum of all upper bounds, or $+\infty$ if none exist. Feasibility is exactly acceptance of the zero-coefficient rows, $h>0$, and $\ell\le h$.

Choose $s=\ell$ if $\ell>0$, $s=h/2$ if $\ell=0$ and $h<+\infty$, and $s=1$ otherwise. This retains a singleton weak feasible interval $\ell=h>0$ and excludes the zero-coordinate boundary $s=0$. Rational data give a rational chosen weight; for integral native data and $s=n/t>0$, multiplying by the positive denominator gives

$$
\begin{aligned}
W_i&=n(v_i-m)+t(q-v_i)>0,\\
C_i&=n(c_i-mb_i)+t(qb_i-c_i)=(MW)_i.
\end{aligned}
$$

For an integral native radius, check $d_i^2W_i\ge2P^2C_i$ with arbitrary-precision integers. General rational inputs or radius require clearing all remaining positive common denominators first, with the original sign guard retained. New weights inherit no old fixed-width accumulator bound. The preceding Hermitian proof still gives $\|Q\|\le r/D$ in the original Euclidean norm and preserves the global Gamma weighted form domain.

Failure has a short certificate too. A row with $A_i=0,B_i<0$, or $A_i<0,B_i\le0$, excludes every $s>0$. Otherwise failure is witnessed by a lower-bound row $i$ and upper-bound row $j$, with

$$
A_i>0,\quad A_j<0,\quad
(-A_j)B_i+A_iB_j<0.
$$

Multiply their inequalities by the positive numbers $-A_j$ and $A_i$, then add. The $s$ terms cancel, leaving a strictly negative constant, so the entire positive affine family is infeasible. This does not exclude arbitrary positive weights. On the sign branch increasing the radius strictly increases every $d_i^2$, so admitted integer radii are upward closed; sufficiently large radii admit the unit weight. Bisection and rejection at the preceding integer give the least integer radius within the family, without claiming a real optimum attained at a zero-weight boundary.

Weak equality and signed coefficients are essential. Take $P=1,r=2,H=0,v=(1,3)$ and $M=32I-L$, where

$$
L=\begin{pmatrix}9&-6\\-6&4\end{pmatrix},\quad
\begin{pmatrix}4&-6\\-6&9\end{pmatrix},\quad
\begin{pmatrix}16&-4\\-4&1\end{pmatrix}.
$$

They are the outer squares of $(3,-2)$, $(2,-3)$, and $(4,-1)$, so all are positive semidefinite. Each $M$ is entrywise nonnegative. Their positive kernel weights have coordinate ratios $3/2,2/3,4$. Each feasible interval is the singleton at that ratio, while both given weights fail. The latter two examples respectively require a negative coefficient of $v$ and of $u$ in the original affine expression.

Weights outside the family may still succeed. Take $v=(1,2,3)$, $P=1,r=2,H=0$, and

$$
M=\begin{pmatrix}28&2&1\\2&28&1\\1&1&31\end{pmatrix},\quad
L=32I-M=2\operatorname{diag}(1,1,1/2)(3I-J)\operatorname{diag}(1,1,1/2).
$$

Here $J$ is the all-ones matrix, and $L$ is positive semidefinite with kernel generated by the positive vector $k=(1,1,2)$. If $w>0,Lw\ge0$, then $k^{\mathsf T}Lw=0$ forces $Lw=0$. But $k$ is outside $\operatorname{span}\{u,v\}$: equality of its first two coordinates forces the coefficient of $v$ to vanish. Thus unrestricted positive weights are feasible while the positive affine family is not. Rejection within this family produces neither a negative native CM energy vector nor a refutation of the continuous target.

The [complete source and exact diagnostics](https://github.com/the-omega-institute/trureturing-experiments/tree/63103d86f33944e6aafb818cc090d0360069aea3/experiments/cm-eleven-sector/p1121-1136) preserve signed coefficients, constant-vector and singleton cases, and complete-row acceptance and preceding-integer rejection. A negative quadratic direction from the two-action compression excludes every positive weak comparison weight, whereas affine rejection excludes only this span; positive compression alone remains insufficient. Both uses preserve the same complete actions and the original Gamma form domain.


**One affine parameter gives a band-wide floor.** Retain the preceding complete actions and positive-weight parameterization for each block of a finite carrier family, and require the same $s>0$ in every block; constant-vector blocks still use weight $1$. For a target floor $F$ that already includes one crossing debit, put

$$
r_p(F)=D(L_p/2-\delta_{11}-\ell_{11}-F),\qquad d_{pi}=2r_p(F)^2-H_{pi}\ge0.
$$

First retain the sign condition $r_p(F)\ge0$, then collect all preceding row conditions on the disjoint-union index $(p,i)$, taking the largest lower and smallest upper bound. The same half-line intersection proof gives the exact criterion, including a positive singleton; two conflicting rows may belong to different carriers. Construct each block's weights from the common positive parameter and apply the existing weighted paired estimate separately to obtain $\|Q_p\|\le r_p(F)/D$. The coefficient error, strict Gamma endpoints, and one common crossing loss then give the strict band floor $>F$. Rejection of a common parameter excludes only this additional restriction, while separate block weights may remain feasible. Decreasing $F$ increases $d_{pi}^2$ on the nonnegative branch, so feasibility persists downward; feasible and infeasible rational targets bracket this restricted family's supremum without guaranteeing attainment.

For $1121\le|p|\le1136$, the common parameter $s=9/5$ admits the simple integer weights and complete actions

$$
W_{pi}=4v_{pi}+5q_p-9m_p,\qquad C_{pi}=4c_{pi}+(5q_p-9m_p)b_{pi}.
$$

After division by the positive number $5(q_p-m_p)$, the weight is $1+(4/5)(v_{pi}-m_p)/(q_p-m_p)\in[1,9/5]$. All $90112$ rows give the fully debited floor $>188/25$, with weights or actions requiring at most $57$ bits. The stronger individual affine floor $81043170684127/10752000000000$ remains available; this simplifies a common certificate without improving that floor or changing the full Gamma form domain or unresolved continuous $17/2$ target. This is a manual derivation (`ARGUED`), with no new Lean verification or independent complete numerical replay.

**An attained bottleneck within the shared family.** Write the preceding row coefficients as $A_i(F),B_i(F)$, with $r_p(F)=D(L_p/2-\delta_{11}-\ell_{11}-F)$. They are polynomials of degree at most four. For a lower-bound row $l$ and upper-bound row $u$, put $E(F)=A_l(F)B_u(F)-A_u(F)B_l(F)$. The complete rational receipts isolate a degree-eight root between the endpoints below. Throughout each interval $A_l>0,B_l<0,A_u<0,B_u>0$, all radius and $d$ signs pass, and $E$ changes from positive to negative.

The [exact isolating intervals and active row indices](appendix-b-cm-endpoints.md) use zero-based rows.

To prove attainment, set $s_l=-B_l/A_l$ and $s_u=B_u/(-A_u)$. At every fixed $s>0$ the original row residual strictly decreases with $F$ on these intervals; hence $s_l$ strictly increases and $s_u$ strictly decreases. Continuity and the endpoint signs give a unique meeting $(F_*,s_*)$, the unique root of $E$ in the interval. Bound $s_*$ by $[\max(s_l(F_{\rm lo}),s_u(F_{\rm hi})),\min(s_l(F_{\rm hi}),s_u(F_{\rm lo}))]$. Each of the other $90110$ rows passes at both parameter endpoints at $F_{\rm hi}$. Affinity in $s$ and monotonicity in $F$ therefore preserve every inactive row at $(F_*,s_*)$, while the two active rows are equalities. Above $F_*$ those rows conflict; downward feasibility excludes every still higher target. Thus $F_*$ is an attained maximum for the shared-ratio comparison family. Each complete inactive-box audit passes $450552$ exact assertions. This does not optimize separate affine ratios, unrestricted positive weights or true CM energy, and does not imply general attainment at a zero-weight boundary.

For $1137\le|p|\le1152$, the common ratio $19/8$ gives $W_{pi}=11v_{pi}+8q_p-19m_p$ and $C_{pi}=11c_{pi}+(8q_p-19m_p)b_{pi}$, with normalized weights in $[1,19/8]$, at most $58$ bits for weights/actions, and fully debited floor $>733/100$. The original floor is $27748755841393/4300800000000>129/20$; separately minimized all-ones paired, fixed diagonal-paired and affine floors are $27756450372643/4300800000000$, $7859677534567/1075200000000$ and $63099782385911/8601600000000>22/3$, all at $p=1143$. The affine gain over diagonal pairing is $27107/1048576$. The original-basis constant coefficient is negative on $1138,1140,1143,1144,1145,1147,1148,1152$; positive weights must still allow these signed coefficients. The [original endpoints and all four roots](appendix-b-cm-endpoints.md) through $p=1152$ contain $1151$ pairs; the corresponding mixed-floor prefix contains $94$ conclusions. The [versioned sources, complete receipts and exact proof](https://github.com/the-omega-institute/trureturing-experiments/tree/11acdaa88c4ca5fe7b55427af3ba6c1f786e7e7a/experiments/cm-eleven-sector/p1137-1152) retain all $90112$ rows, real native exits $0$, $253800448$ upper-triangle entries and the $9680$/$80$ independent entry samples. All full Gamma tails, signed terms, primitive corrections, ordered endpoints, integer/sign/equality guards, the weighted domain and one crossing debit remain. These are manual `ARGUED` certificates, without new Lean verification or independent complete native replay.

## Two Complete Actions Bound Positive Concave Profiles {#sec-ou-appb-cm-eleven-concave-weights}

Affine weights use only two endpoint values. Allowing the profile to bend upward in the interior still permits a conservative supplier from the same two complete actions, without another matrix multiplication. The following self-contained manual argument (`ARGUED`) gives strict examples beyond the affine family and retains the tests showing no gain on the native carriers.

On a finite nonempty index set, let $M$ be entrywise nonnegative and $v_i>0$, retaining $b=M\mathbf1,c=Mv$. Suppose $m=\min v<q=\max v$, choose $m<k<q$, and define

$$
\begin{aligned}
e_i&=v_i-m,\qquad f_i=q-v_i,\\
t_i(k)&=\min\left(\frac{e_i}{k-m},\frac{f_i}{q-k}\right),\\
h_i(k)&=\min\left(\frac{c_i-mb_i}{k-m},\frac{qb_i-c_i}{q-k}\right).
\end{aligned}
$$

Entrywise nonnegativity gives $mb_i\le c_i\le qb_i$, hence $h_i(k)\ge0$. Multiply each of the two affine upper bounds on the tent profile $t_j(k)$ by $M_{ij}\ge0$ and sum to obtain $(Mt(k))_i\le h_i(k)$. Zero rows have $b_i=c_i=0$, with no division by $b_i$; symmetry is unnecessary at this stage.

Take $\alpha,\beta>0,\gamma\ge0$. Since $e+f=(q-m)\mathbf1$, the weight $w=\alpha e+\beta f+\gamma t(k)$ satisfies $w_i\ge\min(\alpha,\beta)(q-m)>0$, and

$$
(Mw)_i\le\alpha(c_i-mb_i)+\beta(qb_i-c_i)+\gamma h_i(k).
$$

Retain $r\ge0,P>0,H_i\ge0$ and the sign conditions $d_i=2r^2-H_i\ge0$ from the [paired gate](#sec-ou-appb-cm-eleven-paired-gate). Set

$$
\begin{aligned}
A_i&=d_i^2e_i-2P^2(c_i-mb_i),\\
B_i&=d_i^2f_i-2P^2(qb_i-c_i),\\
C_i(k)&=d_i^2t_i(k)-2P^2h_i(k).
\end{aligned}
$$

The linear conditions $\alpha A_i+\beta B_i+\gamma C_i(k)\ge0$ imply $d_i^2w_i\ge2P^2(Mw)_i$. If $M,H$ also satisfy the complete Hermitian decomposition and original supplier hypotheses above, the paired gate gives $\|Q\|\le r/D$ in the original Euclidean norm; the moment conditions on an arbitrary nonnegative matrix alone do not imply this norm conclusion. Weak equality remains valid, while the strict Gamma lower endpoints separately give strict matching bounds. Setting $\gamma=0$ recovers every positive affine weight, including signed coefficients in the original $\{\mathbf1,v\}$ basis; negative $\gamma$ is outside the argument. This is an exact linear test for the stated conservative supplier, rather than exact optimization of the actual $Mt(k)$ or all positive weights.

**Row-wise sharpness at retained knots and the complete concave cone.** For $b_i>0$, put $\mu=c_i/b_i$. If $k$ is an actual value of some $v_j$, distribute total mass $b_i$ between support points $m,k$ when $\mu\le k$, and between $k,q$ when $\mu\ge k$. Both constructions preserve first moment $c_i$ and attain $h_i(k)$. The zero row attains zero. Thus the bound is optimal row by row given only mass and first moment; these separately chosen rows need not assemble into one symmetric matrix.

For several retained knots $k_j$ and $\gamma_j\ge0$, the summed upper bound is also attainable row by row: mix between adjacent distinct retained values bracketing $\mu$. Every supported tent is affine on that interval, so the same row attains all its upper bounds simultaneously. Write the distinct retained values as $x_0=m<\cdots<x_d=q$, and let $\sigma_j$ be the interpolation slope of a strictly positive concave profile on $[x_j,x_{j+1}]$. The profile equals its positive endpoint chord plus these tents, where

$$
\begin{aligned}
\alpha&=\frac{w(q)}{q-m}>0,\qquad\beta=\frac{w(m)}{q-m}>0,\\
\gamma_j&=(\sigma_{j-1}-\sigma_j)\frac{(x_j-m)(q-x_j)}{q-m}\ge0
\qquad(1\le j<d).
\end{aligned}
$$

The two sides have the same endpoint values and the same slope decrease at every interior knot, proving the decomposition at all retained values. Thus two complete actions give a finite linear feasibility problem for the entire positive concave-profile family. Sites with equal $v$ values still receive equal weights, and joint symmetry constraints on the unknown rows remain unused.

A knot outside the retained support need not give a sharp bound. For $v=(1,3),k=2,b_i=1,c_i=2$, the tent vanishes at both retained points, so its actual action is zero whereas $h_i=1$. In general, the exact finite-support moment bound is the concave polygon through the retained profile values, evaluated at $\mu$ and multiplied by $b_i$. Concavity gives the upper bound and adjacent-point mixing attains it. A continuous tent with a knot in a support gap can lie strictly above this polygon.

**Genuine Hermitian examples strictly separate concave and affine families.** Take

$$
\begin{aligned}
J&=\operatorname{diag}\left(\begin{pmatrix}1&2\\2&4\end{pmatrix},\begin{pmatrix}4&2\\2&1\end{pmatrix}\right),\qquad v=(1,2,3,4),\\
D&=P=1,\qquad H=0,\qquad r=2,\qquad Q=aJ,\qquad R=Q^2,\qquad M=2|R^2|=250a^4J.
\end{aligned}
$$

Here $J^2=5J$. At $k=5/2$, $t=(0,2/3,2/3,0)$ and the weight is $w=\mathbf1+(3/2)t=(1,2,2,1)$. Each row is supported on one side of the knot, so $h=Mt$. For $a=2/5$, $Mw=32w$ attains the weak gate. For $a=39/100$, $M=(2313441/400000)J$, and

$$
\|Q\|=39/20<2,\qquad
64w-2Mw=\left(\frac{246559}{40000},\frac{246559}{20000},\frac{246559}{20000},\frac{246559}{40000}\right)>0.
$$

Reversal preserves $M$ and feasibility. Averaging any positive affine weight with its reversal gives a positive constant vector; feasibility of the former would imply feasibility of the latter. But the maximum row sums in the two examples are $192/5$ and $6940323/200000$, both above the threshold $32$, excluding every positive affine weight. The same separating profile uses retained knots $2,3$: $t(2)=(0,1,1/2,0)$, $t(3)=(0,1/2,1,0)$, and $w=\mathbf1+(2/3)(t(2)+t(3))$; both moment bounds are exact.

The separation survives nonzero coupling between every block. Replace the matrix by $Q=(39/100)J+(1/1000)\mathbf1\mathbf1^{\mathsf T}$, retaining the other parameters. Now $M=2|Q^4|$ is strictly positive entrywise and $\|Q\|\le977/500<2$. The preceding midpoint moment supplier gives the gate residual

$$
64w-2\left(\frac{c-mb}{3}+\frac{qb-c}{3}+\frac32h\right)
=\left(\frac{16862955447}{3125000000},\frac{8641264283}{781250000},\frac{8641264283}{781250000},\frac{16862955447}{3125000000}\right)>0.
$$

Reversal symmetry persists, while the maximum row sum $546172520993/15625000000>32$ still excludes every positive affine weight. These are explicit Hermitian comparison examples, without a claimed realization by the fixed native CM blocks.

**The rational midpoint test and native zero gain.** For $k=(m+q)/2$, use the proportional integer tent $T_i=2\min(e_i,f_i)$ with supplier $\widehat h_i=2\min(c_i-mb_i,qb_i-c_i)$, requiring no new complete matrix action. Positive scaling preserves the weight cone. Normalize $\alpha+\beta+\gamma=1$, then intersect the closed triangle $\alpha,\beta,\gamma\ge0$ with every rational row half-plane, retaining degenerate segments and points. The feasible polytope contains a point with $\alpha,\beta>0$ exactly when both coordinates are positive somewhere; averaging all its vertices makes both positive at once. Reject a polytope confined to a zero-endpoint face, while retaining the affine edge $\gamma=0$ and positive weak singleton cases. Increasing the radius on the nonnegative $d$ branch preserves feasibility; integer acceptance and preceding-integer rejection establish leastness only within this conservative midpoint family.

Across all $90112$ rows on $1153\le p\le1168$, the midpoint integer radius equals the affine radius carrier by carrier, giving no native gain. The four separately minimized floors, each including one complete crossing debit, are

$$
\begin{aligned}
F_{\rm original}&=\frac{281750777168599}{43008000000000}>\frac{131}{20},\\
F_{\rm pair}&=\frac{70461862749181}{10752000000000},\qquad
F_{\rm weighted}=\frac{153113200107737}{21504000000000},\\
F_{\rm affine}&=F_{\rm midpoint}=\frac{307876335762349}{43008000000000}>\frac{143}{20}.
\end{aligned}
$$

All four minima occur at $p=1161$; the affine gain over the fixed diagonal-paired floor is $40227/1048576$. Affine weights and actions require at most $125$ and $163$ bits respectively; postprocessing uses arbitrary-precision integers and inherits no native fixed-width guarantee. The [original sources, complete receipts and argument](https://github.com/the-omega-institute/trureturing-experiments/tree/703a1f1c8294c3e22dec7e33e5a7ab5a51bdd452/experiments/cm-eleven-sector/p1153-1168) retain every original endpoint, actual exit and complete-row acceptance and preceding-integer rejection. Original production covers $253800448$ upper-triangle entries; independent checks sample only $9680$ first-square entries and $80$ fourth-power entries, without a second complete native replay. Full Gamma tails, signed arithmetic, primitive corrections, ordered endpoints, integer/sign/equality guards, the weighted form domain and one crossing debit remain intact. This zero-gain test does not determine other concave shapes, actual tent actions, unrestricted positive weights or stronger true CM energy; the continuous $17/2$ target remains unresolved. None of these additions has new Lean verification.


## Symmetry, box caps, and the exact relaxation boundary {#sec-ou-appb-cm-symmetry-box}

The two-action bounds above use only rowwise information. A symmetric comparison matrix returns a second moment for every nonnegative action, and this gives a sharper, explicitly delimited supplier. Let $M$ be a real symmetric entrywise nonnegative matrix on a nonempty finite index set, let $v_i>0$, and retain the complete actions
$$
b=M\mathbf 1,\qquad c=Mv.
$$
For a nonnegative profile $t$, write $y=Mt$ and assume an existing supplier $y\le h$. Put
$$
B=\sum_i b_i t_i,\qquad C=\sum_i c_i t_i,\qquad m=\min_i v_i,\quad q=\max_i v_i.
$$
Finite sum interchange and symmetry give $\sum_i y_i=B$ and $\sum_i v_i y_i=C$. Thus, for every site,
$$
0\le y_i\le u_i:=\min\!\left(h_i,B,
\frac{C-mB}{v_i-m}\ (v_i>m),
\frac{qB-C}{q-v_i}\ (v_i<q)\right),
$$
where a quotient whose denominator is zero is omitted. The two displayed quotients follow by isolating one nonnegative summand in $(v_i-m)y_i\le C-mB$ and $(q-v_i)y_i\le qB-C$. If $B=0$, all entries vanish; if $m=q$, only $\min(h_i,B)$ remains. No division by $b_i$ or $B$ is used, so zero rows and repeated support values are covered.

The scalar identity $\sum_i c_i=\sum_i v_i b_i$ is insufficient: a cyclic non-symmetric permutation matrix passes it but violates the two action identities for a test profile. The native Hermitian construction supplies the needed symmetry. The bound is sharp for the *single-coordinate relaxation*: with $\sum z_i=B$, $\sum v_i z_i=C$, $z\ge0$ and only $z_i\le h_i$, mix site $i$ with a minimum or maximum support site (or put all mass at $i$ when $C/B=v_i$). If the cap $h_i$ cuts the maximizer, interpolate with any feasible vector. This does not enforce the other coordinate caps and does not prove realization by one symmetric matrix.

The full box relaxation $0\le z\le h$ has an exact finite formula. For each distinct support value $\lambda$, define
$$
A_-(\lambda)=C-\lambda B+\sum_{v_j<\lambda}(\lambda-v_j)h_j,\qquad
A_+(\lambda)=\lambda B-C+\sum_{v_j>\lambda}(v_j-\lambda)h_j.
$$
The largest feasible coordinate is
$$
U_i=\min\!\left(h_i,B,\min_{\lambda<v_i}\frac{A_-(\lambda)}{v_i-\lambda},
\min_{\lambda>v_i}\frac{A_+(\lambda)}{\lambda-v_i}\right),
$$
with empty minima imposing no restriction. Greedy filling of the other capacities proves necessity and sufficiency; convex interpolation fills every intermediate moment. Prefix and suffix sums reduce all coordinates to exact rational comparisons. The ratio sequences decrease and then increase because their derivative numerators are nondecreasing, so adjacent-ratio search takes $O(n\log n)$ arithmetic comparisons. This is an operation count, not a measured runtime claim.

For the paired CM gate, assume $m<q$, $D>0$, $r\ge0$, $P>0$ and $H_i\ge0$, and retain $d_i=2r^2-H_i\ge0$ and the original Hermitian hypotheses. For $a,\beta>0$ and $\gamma\ge0$, set
$$
w_i=a(v_i-m)+\beta(q-v_i)+\gamma t_i,\qquad
S_i=a(c_i-mb_i)+\beta(qb_i-c_i)+\gamma u_i.
$$
Then $Mw\le S$. The finite row inequalities $d_i^2w_i\ge2P^2S_i$ imply the original paired gate, and the existing norm argument gives $\lVert Q\rVert\le r/D$ only when its complete decomposition and error hypotheses are also present. The auxiliary suppliers do not change the Gamma form domain. Rational box bounds require denominator clearing and arbitrary-precision arithmetic.

A strict Hermitian example separates this supplier from the old rowwise tent. Take $J$ to be the $3\times3$ all-ones matrix, $Q=J/4$, $R=Q^2$, $U=0$, $D=P=1$, $r=5/6$, $M=2Q^4=(27/128)J$, $v=(1,2,3)$ and $t=(0,1,0)$. Then $b=(81/128)\mathbf1$, $c=2b$, the old supplier is $h=b$, and the moment cap is $u=(81/256,81/128,81/256)$. The old weight $b+h$ has residuals $(-1561,3439,-1561)/2592$, while $b+u$ has $(317,3439,317)/10368$ and passes strictly. Here $\lVert Q\rVert=3/4<5/6$. The example claims no optimized-weight or native CM gain.

Symmetry also gives the global energy identity
$$
E:=\sum_i(v_i^2b_i-v_ic_i)=\sum_{j<k}M_{jk}(v_j-v_k)^2\ge0.
$$
Adding only the row upper budget $\sum_j x_j(v_j-v_i)^2\le E$ to a nonnegative row with fixed mass and first moment cannot improve a concave row envelope: adjacent-support mixing maximizes every concave profile while minimizing the quadratic cost. Column capacities and joint symmetry are additional information and are not included in this no-gain statement. All claims in this section are manual (`ARGUED`); the exact finite proof and original integer receipts are preserved in the [versioned experiment materials](https://github.com/the-omega-institute/trureturing-experiments/blob/0e19c9a457baa9a820e37f98f830774800f90d01/experiments/cm-eleven-sector/p1169-1184/proof-note.txt), with no new Lean declaration.

### Common Symmetric Completion and Gram Realizability {#sec-ou-appb-cm-gram-completion}

An optimal action vector in the box need not come from one symmetric matrix; a symmetric nonnegative matrix need not be the entrywise modulus of an exact Hermitian fourth power. The following self-contained manual argument (`ARGUED`) exhibits both losses of information. It claims no new native CM supplier or Lean verification.

First retain the common matrix through a finite certificate. On any finite linearly ordered index set, fix $k$ and a nonnegative profile $t$. For upper-triangular variables $x_{ij}=M_{ij}\ge0$, the objective $(Mt)_k$ has coefficients

$$
g_{ii}=\mathbf1_{i=k}t_i,\qquad
g_{ij}=\mathbf1_{i=k}t_j+\mathbf1_{j=k}t_i\quad(i<j).
$$

If real multipliers $\lambda_i,\mu_i$ satisfy

$$
\begin{aligned}
\lambda_i+\mu_i v_i&\ge g_{ii},\\
\lambda_i+\lambda_j+\mu_i v_j+\mu_j v_i&\ge g_{ij}\quad(i<j),
\end{aligned}
$$

then $(Mt)_k\le\sum_i(\lambda_i b_i+\mu_i c_i)$. Substitute $b=M\mathbf1,c=Mv$ on the right: the diagonal coefficient is the first line and the off-diagonal coefficient is the second. Multiply each inequality by $x_{ij}\ge0$ and sum. The multipliers need not be nonnegative. This proves only an upper bound; a feasible edge table with the same objective proves attainment, without assuming LP strong duality.

**Three exact caps for the same actions.** Use indices $0,1,2,3$ and fix

$$
\begin{aligned}
v&=(1,2,3,4),&t&=(0,1,1,0),\\
b&=(356,11282,5378,7292),&c&=(914,31026,15792,20490).
\end{aligned}
$$

The objective is $F=(Mt)_1=M_{11}+M_{12}$. Every common symmetric nonnegative completion has $0\le Mt\le b$, total mass $B=b\cdot t=16660$, and first moment $C=c\cdot t=46818$.

In the box relaxation retaining only $0\le y\le b,\sum y_i=B,\sum v_i y_i=C$, we have $2y_1\le4B-C=19822$. The vector $(0,9911,0,6749)$ satisfies every constraint and attains equality, so the box cap is exactly $9911$.

The common symmetric completion cap is exactly $8481$. Take

$$
\lambda=(0,2,1,0),\qquad\mu=(0,-1/2,-1/4,0).
$$

In edge order $00,01,02,03,11,12,13,22,23,33$, the certificate coefficient slacks are $(0,3/2,3/4,0,0,0,0,1/4,0,0)$ and the dual value is $8481$. The symmetric nonnegative matrix

$$
N=\begin{pmatrix}
170&0&0&186\\
0&5621&2860&2801\\
0&2860&0&2518\\
186&2801&2518&1787
\end{pmatrix}
$$

has $N\mathbf1=b,Nv=c$ and $(Nt)_1=8481$, proving attainment. It also shows why symmetric completion does not guarantee Gram realizability: $N_{22}=0$ but $N_{12}=2860$, violating the pairwise Gram condition $M_{ij}^2\le M_{ii}M_{jj}$.

**The sharp cap with every pairwise Gram condition.** Add all pairwise Gram conditions to the same completion problem. Set $a=M_{01},d=M_{02},z=M_{22}$. The row masses and first moments give the complete parametrization

$$
\begin{aligned}
M_{00}&=170-2a/3-d/3,&M_{03}&=186-a/3-2d/3,\\
M_{11}&=5621-3a/2+3d/4+z/4,&M_{12}&=2860-3d/2-z/2,\\
M_{13}&=2801+a/2+3d/4+z/4,&M_{23}&=2518+d/2-z/2,\\
M_{33}&=1787-a/6-7d/12+z/4.
\end{aligned}
$$

For example, row $2$ gives $2M_{12}+z=5720-3d$, row $1$ gives $2M_{11}+M_{12}=14102-3a$, and row $0$ gives $3M_{03}=558-a-2d$. The remaining entries follow from row masses. The last moment equation follows from $\sum c_i=\sum v_i b_i$; substitution checks all eight equations. Consequently

$$
\begin{aligned}
\Delta&:=8481-F=3a/2+3d/4+z/4\ge0,\\
z&=4\Delta-6a-3d\le4\Delta,\\
M_{23}&=2518-2\Delta+3a+2d\ge2518-2\Delta,\\
M_{33}&=1787+\Delta-5a/3-4d/3\le1787+\Delta.
\end{aligned}
$$

Put $\delta=1585081/4305=1259^2/4305\in(0,1259)$. If $\Delta\ge1259$, then $\Delta\ge\delta$ already. Otherwise $2518-2\Delta>0$, so squaring preserves the inequality, and the $23$ pairwise condition gives

$$
(2518-2\Delta)^2\le M_{23}^2\le zM_{33}
\le4\Delta(1787+\Delta).
$$

Cancelling the quadratic terms yields $6340324\le17220\Delta$, or $\Delta\ge\delta$. Hence

$$
F\le8481-\delta=\frac{34925624}{4305}<8481<9911.
$$

At $a=d=0,z=4\delta$, the cap is attained by

$$
M_*=
\begin{pmatrix}
170&0&0&186\\
0&5621+\delta&2860-2\delta&2801+\delta\\
0&2860-2\delta&4\delta&2518-2\delta\\
186&2801+\delta&2518-2\delta&1787+\delta
\end{pmatrix}.
$$

It is entrywise nonnegative and has the original two actions. In order $01,02,03,12,13,23$, the six slacks $M_{*,ii}M_{*,jj}-M_{*,ij}^2$ are

$$
\left(\frac{876638524}{861},\frac{215571016}{861},
\frac{285668788}{861},\frac{6186369948}{1435},
\frac{587137796}{205},0\right).
$$

Thus $34925624/4305$ is the exact maximum with all pairwise conditions imposed simultaneously, rather than an unattained estimate using one minor.

**Exact Hermitian fourth powers cannot attain equality.** For any Hermitian $Q$, put $A=Q^2$. Then $G=Q^4=A^*A$ is a Gram matrix. Column Cauchy–Schwarz gives $|G_{ij}|^2\le G_{ii}G_{jj}$, with real nonnegative diagonal entries, so the exact entrywise modulus $M=2|Q^4|$ obeys every pairwise condition, including singular cases.

If it attained the cap, then $\Delta=\delta<1259$ and every inequality in the chain would be an equality. Since the rightmost product in $zM_{33}\le4\Delta(1787+\Delta)$ is strictly positive, equality forces $z=4\Delta$, hence $6a+3d=0$. Nonnegativity gives $a=d=0$, so the entire matrix must be $M_*$. Its zero $02$ entry removes every phase-dependent cubic term from the $023$ principal determinant of $G$, while

$$
8\det G_{\{0,2,3\}}=
M_{00}(M_{22}M_{33}-M_{23}^2)-M_{22}M_{03}^2
=-4\delta\,186^2<0.
$$

This contradicts positive semidefiniteness and the nonnegative determinant of a principal Gram submatrix. Every exact Hermitian fourth power with these actions therefore satisfies the strict bound $F<34925624/4305$.

The class is nonempty. For example, the real symmetric matrix and its exact entrywise fourth-power modulus are

$$
Q=\begin{pmatrix}
0&-1&-1&2\\-1&4&4&4\\-1&4&-3&1\\2&4&1&1
\end{pmatrix},\qquad
2|Q^4|=\begin{pmatrix}
92&114&6&144\\114&5932&1896&3340\\
6&1896&1910&1566\\144&3340&1566&2242
\end{pmatrix}.
$$

Direct multiplication gives the stated $b,c$ and $F=7828$. The pairwise argument alone determines neither the exact fourth-power maximum nor an additional numerical gap; three-coordinate conditions give the quantitative improvement below.

**The sharp cap with three-coordinate Gram conditions.** Retain the same symmetric nonnegative completion and both complete actions, now requiring every principal submatrix of order at most three to be positive semidefinite. The following self-contained manual argument (`ARGUED`) gives

$$
F\le C_3:=\frac{17183599048}{2123535},\qquad
\frac{34925624}{4305}-C_3=\frac{2538547456}{121890909}>0.
$$

The cap is attained in the three-coordinate relaxation; every exact $M=2|Q^4|$ with Hermitian $Q$ and these actions satisfies a strict inequality. This still does not identify the optimum in the full Gram class.

Keep $a=M_{01},d=M_{02},\Delta=8481-F$, substituting $z=4\Delta-6a-3d$ in the preceding parametrization. Nonnegativity gives $a,d,\Delta\ge0$, while $M_{00}\ge0$ gives $2a+d\le510$, hence $a+d\le510$. Put $S=M_{22}M_{33}-M_{23}^2$. Direct expansion gives

$$
S=17220\Delta-6340324-(25830+2\Delta/3)a
 -(15433+\Delta/3)d+a(a+d).
$$

The comparison remainder is

$$
17220\Delta-6340324-15433(a+d)-S
=a(10397+2\Delta/3-a-d)+\Delta d/3\ge0,
$$

since the bracket is at least $9887$. Thus $S\ge0$ implies $\Delta\ge\delta>368$. If $\Delta\ge400$, then already $\Delta\ge g:=826101287/2123535<400$; otherwise

$$
15433(a+d)\le17220\Delta-6340324<547676<36\cdot15433,
$$

so $a+d<36$. These bounds follow for every possible counterexample; they do not restrict the original feasible class.

The decisive $123$ principal determinant is

$$
\begin{aligned}
T:=\det M_{\{1,2,3\}}={}&25482420\Delta-9913215444+80166a(a+d)\\
&-(53444\Delta+60445192/3)a-(26722\Delta+60787550/3)d.
\end{aligned}
$$

When $\Delta<400$, the second exact remainder is

$$
\begin{aligned}
&25482420\Delta-9913215444-\frac{110789440}{3}a-\frac{90288638}{3}d-T\\
&\quad=a[80166(36-a-d)+53444(\Delta-368)]+26722(\Delta-368)d\ge0.
\end{aligned}
$$

Consequently $0\le T\le25482420\Delta-9913215444-(110789440/3)a-(90288638/3)d$, giving $\Delta\ge g$, or $F\le C_3$. Both debit coefficients are strictly positive, so equality forces $a=d=0$. Equality is impossible in the case $\Delta\ge400$.

**Attainment in the relaxation.** At $a=d=0,\Delta=g$, the complete parametrization gives

$$
M_\triangle=\begin{pmatrix}
170&0&0&186\\
0&5621+g&2860-2g&2801+g\\
0&2860-2g&4g&2518-2g\\
186&2801+g&2518-2g&1787+g
\end{pmatrix}.
$$

It is entrywise nonnegative, has both original actions and attains $F=C_3$. Its four diagonal entries $170,5621+g,4g,1787+g$ are strictly positive. In order $01,02,03,12,13,23$, all order-two principal determinants are

$$
\left(\frac{433924711748}{424707},\frac{112349775032}{424707},
\frac{142416019916}{424707},\frac{3551664391396}{707845},
\frac{2053953318244}{707845},\frac{50770949120}{141569}\right)>0.
$$

In order $012,013,023,123$, the four order-three principal determinants are

$$
\left(\frac{120756589307464}{141569},\frac{201995011869776}{707845},
\frac{5048906585264}{707845},0\right).
$$

Every principal submatrix of order at most three has all principal minors nonnegative, hence is positive semidefinite, proving sharpness in this relaxation. However, the full determinant is $-122873381284736016/707845<0$, so full Gram realizability does not follow.

**Strictness with complex phases retained.** For Hermitian $Q$, put $H=2Q^4=2(Q^2)^*Q^2$. Then $H$ is a Hermitian positive semidefinite Gram matrix and $M=|H|$. Diagonal entries and order-two principal minors are unchanged. For three distinct indices, the determinant formula is

$$
\begin{aligned}
\det H_{\{i,j,k\}}={}&H_{ii}H_{jj}H_{kk}-H_{ii}|H_{jk}|^2
-H_{jj}|H_{ik}|^2-H_{kk}|H_{ij}|^2\\
&+2\operatorname{Re}(H_{ij}H_{jk}H_{ki})
\le\det M_{\{i,j,k\}}.
\end{aligned}
$$

The last step uses only $\operatorname{Re}u\le|u|$. Thus $M$ satisfies every condition of the three-coordinate relaxation; entrywise absolute value is not asserted to preserve positive semidefiniteness in dimension four.

If $F=C_3$, the equality conditions give $M=M_\triangle$, so $H_{01}=H_{02}=0$, $|H_{03}|=186$, and $0\le\det H_{\{1,2,3\}}\le\det M_{\triangle,\{1,2,3\}}=0$. The order-two principal minor is $\det H_{\{1,2\}}=3551664391396/707845>0$. Expanding along row and column $0$ gives the phase-independent contradiction

$$
\det H=H_{00}\det H_{\{1,2,3\}}-|H_{03}|^2\det H_{\{1,2\}}
=-\frac{122873381284736016}{707845}<0.
$$

Every exact Hermitian fourth power therefore satisfies $F<C_3$; the preceding $F=7828$ example still proves nonemptiness. This does not determine its optimum or turn the attaining three-coordinate relaxation matrix into an exact fourth power. All added arguments are manual, without Lean verification.

### Source-faithful Gram bounds after native chord rounding

The native integer supplier is more structured than an arbitrary entrywise majorant. For a finite Gaussian-integer row matrix $R$, put $Z=RR^*$, $x_{ij}=\max(|\Re Z_{ij}|,|\Im Z_{ij}|)$, $y_{ij}=\min(|\Re Z_{ij}|,|\Im Z_{ij}|)$, and $U_{ij}=\chi(x_{ij},y_{ij})$, where
\[
\chi(x,y)=\begin{cases}2x+\lceil2y/5\rceil&12y\le5x,\\
\lceil(7x+4y)/4\rceil&4y\le3x,\\
\lceil(53x+46y)/35\rceil&\text{otherwise.}\end{cases}
\]
Write $G=2Z$, $C_{ij}=|G_{ij}|$, and $\eta_{ij}=U_{ij}^{2}-C_{ij}^{2}$. The three branch identities for the uncapped chord imply $U_{ij}\ge C_{ij}$, while the diagonal is exact: $\eta_{ii}=0$ and $U_{ii}=C_{ii}$.

Consequently the actual rounded supplier satisfies the deformed pair and triple Gram inequalities
\[
U_{ij}^{2}\le U_{ii}U_{jj}+\eta_{ij},
\qquad
\det U_{\{i,j,k\}}+U_{ii}\eta_{jk}+U_{jj}\eta_{ik}+U_{kk}\eta_{ij}\ge0.
\]
For the second formula, $\det G_{\{i,j,k\}}\ge0$ and $\Re(G_{ij}G_{jk}G_{ki})\le C_{ij}C_{jk}C_{ik}$ first give $\det C_{\{i,j,k\}}\ge0$; subtracting the two determinant expansions gives the displayed correction. No division, nonsingularity or real-phase assumption is used. These are necessary source-faithful inequalities, not a positive-semidefinite claim for $U$.

The angular distortion cannot be replaced by a one-unit ceiling error. Uniformly,
\[
\max(0,U_{ij}-34/35)^2\le(26/25)\,U_{ii}U_{jj},
\quad
0\le\eta_{ij}\le U_{ij}^{2}-{25\over26}\max(0,U_{ij}-34/35)^2.
\]
The factor $26/25$ is sharp: for $A=\bigl(\begin{smallmatrix}1&5-i\\5+i&26\end{smallmatrix}\bigr)$, $A^2=27A$, and $R=sA$ gives $U_{01}^{2}/(U_{00}U_{11})=26/25$ for every positive $5\mid s$.

A triple test can fail even when all undeformed pair tests pass. The Gaussian-integer Hermitian input
\[
R=\begin{pmatrix}-5&1+5i&3+4i\\1-5i&0&-6+2i\\3-4i&-6-2i&-4\end{pmatrix}
\]
produces $U=\bigl(\begin{smallmatrix}152&116&155\\116&132&102\\155&102&162\end{smallmatrix}\bigr)$, with pair slacks $6608,599,10980$, but $\det U=-14292$. Its defects are $\eta_{01},\eta_{02},\eta_{12}=456,245,124$, and the corrected determinant is $110768>0$.

For the retained four-site actions, if the $23$ minor is at least $-\sigma$ with $0\le\sigma\le3364$, and the $123$ determinant is at least $-\tau$, then the same remainder calculation yields
\[
F\le {17183599048\over2123535}+{\tau\over25482420}.
\]
A rounded source may use $\sigma=\eta_{23}$ and $\tau=U_{11}\eta_{23}+U_{22}\eta_{13}+U_{33}\eta_{12}$ when the stated defect bound holds. This publishes an error-stability bridge only; it establishes no native carrier improvement, Lean theorem or new GRH frontier.

Finally, **entrywise majorants do not inherit Gram conditions**. The matrix $N$ above is a valid symmetric nonnegative majorant of the zero Hermitian matrix's fourth power, yet violates a pairwise condition. The native integer supplier retains a majorant; usable Gram constraints need a separate rounding-error argument before applying the exact-modulus result. Common symmetric completion certificates remain applicable to the same majorant's actual complete actions, but a norm conclusion still requires the original decomposition, Gamma tails, sign and integer guards, weighted form domain and one complete crossing debit. This advances neither the continuous $17/2$ target nor general Dedekind, Hecke or Artin GRH, zero simplicity, or an independent complete human proof.
