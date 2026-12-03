# Prime phases and path order in eight-pulse returns

## Prime phases and the memory of a return

<a id="mirror-arc-eight-pulse-zero-memory-reset"></a>

**After an eight-edge loop returns to the same base point, what can the next round reveal about a reset of its phase reference?** `MODEL / ARGUED` At the [coherent two-loop sum port](appendix-g-fixed-clock-shutters.md#mirror-arc-eight-pulse-coherent-landau-return), sample positive zeros uniformly by table row. The one-round success probability is $f_\gamma=(1+\cos(\gamma\log x))/2$. Start in the stationary uniform distribution. At every reset an independent coin keeps the preceding zero with probability $q$ and otherwise redraws independently, possibly hitting the same row by chance. Given the zero sequence, round outcomes are conditionally independent. Write $\mu=\mathbb E f$ and $v=\operatorname{Var}f$ over the table. The two-round success probability is

$$
P_2=\mu^2+qv.
$$

At $v>0$, exact population probabilities determine $q=(P_2-\mu^2)/v$. This is the probability of intentional retention. The probability of equal row indices also includes accidental matches. Estimate $P_2$ from a two-round calibration sample and fit $q$ using the known table moments. Hold that fit and the table mean $\mu$ fixed, and compare the predicted third moment with the empirical centered product on a separate sample of complete three-round trials. If three binary outcomes $X_1,X_2,X_3$ are available, a further test of this reset model is $\mathbb E[(X_1-\mu)(X_2-\mu)(X_3-\mu)]=q^2\mathbb E[(f-\mu)^3]$. A refresh at either join leaves an independent centered endpoint, so only two retentions contribute. This test requires all three outcomes in an independent trial, including outcomes after an earlier failure. Separately preparing the three rounds under the same reference controller is one way to obtain them.

`CERT / NUM` With the same hundred thousand positive ordinates and input radius $3\cdot10^{-9}$ per row, base $x=2$ gives $\mu\in(0.47079114,0.47079116)$ and $v\in(0.11898375,0.11898377)$. Keeping one row through eight rounds gives all-success probability $\mathbb E f^8$ in $(0.16055877,0.16055879)$. Refreshing at every round gives $\mu^8$ in $(0.00241338,0.00241339)$. At $x=3/2$, whose fixed-base Landau term vanishes, the variance is still in $(0.12499881,0.12499884)$. The retention test therefore also works with this nonresonant control. Both reset protocols preserve the same geometrical law for transport around a loop while changing the correlations of the phase references.

<a id="mirror-arc-eight-pulse-landau-common-phase"></a>

**Can complementary turn counts be distinguished if the entire bank is rotated by an unknown phase?** `MODEL / ARGUED` Use the [six complex phase readings](appendix-g-fixed-clock-shutters.md#mirror-arc-eight-pulse-landau-detuned-quadrature) at zero detuning. Put $Z_{a,j}(Y)=\sum_{r=0}^{63}s_j(r)J_{Y,0}(a-r)$ and $Z_a=(Z_{a,0},\ldots,Z_{a,5})\in\mathbb C^6$. The earlier real cosine reading $D_j(a)$ is the real part of $Z_{a,j}$. Both quadratures are available, but all channels share one unknown instrumental phase $\phi$. Count $a$ therefore predicts the set $\{e^{i\phi}Z_a\}$. At exact tuning and increasing zero height, component $j$ tends to $L s_j(a)$, where $L=\log5/(2\pi\sqrt5)>0$. Since $s_j(63-a)=-s_j(a)$, counts $a$ and $63-a$ have the same limiting prediction set. Relative signs distinguish the remaining possibilities, leaving $32$ distinguishable classes.

`CERT / NUM` At the first hundred thousand positive ordinates, tune to resonance and retain the complex positive-height readings. At this table height, finite remainders distinguish all $64$ counts even with unknown common phase. The minimum squared RMS distance between the phase orbits of $Z_a,Z_b$ is

$$
d_{ab}^2=\frac{\|Z_a\|^2+\|Z_b\|^2-2|\langle Z_a,Z_b\rangle|}{6}.
$$

The minimizing relative phase maximizes the cross term. Enclose each input in a ball of radius $3\cdot10^{-9}$ and check all $2016$ pairs with $128$-bit interval arithmetic. Counts $a=9,b=54$ are closest, with half-gap in $(0.0090830,0.0090927)$. Every other half-gap exceeds $0.0101986$. Allowing arbitrary complex six-tuples as noisy reports, nearest-orbit decoding guarantees discrimination for a closed RMS noise radius strictly below the smallest half-gap. At equality the midpoint of two closest predictions belongs to both error balls. A fixed positive tolerance cannot be sustained by this remainder as the height increases, since complementary orbit distances tend to zero. [Odlyzko's zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

<a id="mirror-arc-eight-pulse-phase-pilot"></a>

**How can all six bits survive both an unknown overall phase and an unknown inverse-height detuning?** `MODEL / ARGUED` Extend the [common-phase count readout](#mirror-arc-eight-pulse-landau-common-phase) with a reference channel $Z_{a,*}=\sum_{r=0}^{63}J_{Y,c}(a-r)$, whose weights are all $+1$. Define the six complex data channels by $Z_{a,j}(Y,c)=\sum_{r=0}^{63}s_j(r)J_{Y,c}(a-r)$. Each of the seven observed complex channels carries the same factor $e^{i\phi}$. This reference and the six data channels read the same register with the same overall phase and log-frequency shift $c/Y$. All retain both quadratures at positive ordinates. Recover bit $j$ from the sign of $\operatorname{Re}(Z_{a,j}\overline{Z_{a,*}})$. Multiplication of every channel by $e^{i\phi}$ cancels exactly. Writing $h(c)=\int_0^1e^{icu}\,du$, the signed correlation for each fixed bit and detuning satisfies

$$
s_j(a)\operatorname{Re}(Z_{a,j}\overline{Z_{a,*}})\longrightarrow L^2|h(c)|^2,\qquad L=\frac{\log5}{2\pi\sqrt5}.
$$

For $|c|\le\pi$, the right-hand side is at least $4L^2/\pi^2$. When one quadrature vanishes in the limit, the other still contributes to the decision.

`CERT / NUM` For the first hundred thousand positive zeros, the oriented correlations exceed $0.00137$ for all $|c|\le\pi$ and all $64\times6$ count-bit pairs, and the moduli of all seven complex channels are below $0.164$. To cover this continuous interval, factor out the common $e^{ic/2}$ and approximate $\gamma/Y-1/2$ by the center of one of $1024$ equal-width bins. Bound the resulting error in each channel by the maximum time displacement times $|c|\sum_\gamma |P(z_\gamma)|/Y$, where $P$ is its reference polynomial. Expand the remaining unit exponential to degree sixteen, bounding the remainder by $(\pi/2)^{17}/17!$ times the same absolute weight sum. Interval evaluation on $128$ closed panels in $c/\pi$ includes both endpoints. Additional Euclidean error of at most $0.0041$ in each complex report perturbs a correlation by at most $2(0.164)(0.0041)+0.0041^2<0.00137$. All six signs survive. This is a sufficient bound for the stated table and common-phase model. [Continuous-interval replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7391483472)

## Cyclic histories and path order

<a id="mirror-arc-eight-pulse-cyclic-order-memory"></a>

**What can a finite throat memory retain when the closed routes have the same total turn count?** `MODEL / ARGUED` Form words from the [two eight-edge loops with equal transport](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-closed-orthogonal-word). If $A$ occurs $a>0$ times and $B$ occurs $b>0$ times, every ordering returns to the base with $8(a+b)$ edges, $a+2b$ right turns and transport $H^{a+b}$. Let $z$ count ordered pairs of positions in which an $A$ precedes a $B$. Fix $g=\gcd(a,b)$. On an auxiliary $g$-state memory use the shift $X|n\rangle=|n+1\bmod g\rangle$ and clock $Z|n\rangle=\omega^n|n\rangle$ with $\omega=e^{2\pi i/g}$. Left-multiply by $X$ after each $A$ and by $Z$ after each $B$. Since $ZX=\omega XZ$, the memory transport is

$$
M(w)=\omega^z X^a Z^b=\omega^z I.
$$

Each appended $B$ crosses every earlier $A$, giving exactly the exponent $z$. Moving an initial $A$ to the end decreases $z$ by $b$, whereas moving an initial $B$ to the end increases it by $a$. Thus $z\bmod g$ survives re-choosing the time origin at any complete-loop seam. Reversing the letter sequence changes it to $ab-z\equiv-z\pmod g$. Adjacent swaps of unlike letters along a path from $B^bA^a$ to $A^aB^b$ realize every $z$ from $0$ through $ab$, so all $g$ seam-invariant memory phases occur.

At $a=b=2$, the words $AABB$ and $ABAB$ have $z=4,3$. Both routes take $32$ edges and have six orthogonal turns, while their two-state memory acts by $I,-I$, respectively. Reading the final memory density matrix alone removes the scalar. With a coherent reference arm acting as the identity on the memory and other relative phases calibrated away, a balanced sum port succeeds with probabilities one and zero. Taking determinants in any invertible $d$-dimensional realization of the clock-shift relation gives $\omega^d=1$, hence $g\mid d$. The $g$-dimensional clock attains this lower bound for implementing the primitive order-$g$ commutation phase.

<a id="mirror-arc-eight-pulse-fourth-signature-order"></a>

**Can the order be read directly from the circular arcs themselves?** `MODEL / ARGUED` Embed the [two eight-edge loops](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-closed-orthogonal-word) in $S^3\subset\mathbb R^4$ along their original short great-circle arcs. Fix a common ambient coordinate frame and a starting seam. Read the Chen iterated integrals of the coordinate increments, $S_n(q)=\int_{t_1<\dots<t_n}dq(t_1)\otimes\cdots\otimes dq(t_n)$. Acquiring these readings requires coordinates along the path. Closure gives $S_1=0$, independently of traversal speed.

Put $\theta=\arccos(2/3)$ and $F=\theta/(72\sin\theta)$. At level two, closure gives $S_2^{ij}=\frac12\oint(q_i\,dq_j-q_j\,dq_i)$. The integer endpoints $X,Y$ represent unit vectors after division by six. Their short arc sweeps angle $\theta$ in their plane, so its contribution is $F(X_iY_j-X_jY_i)$. Summing over the eight edges in coordinate order $01,02,03,12,13,23$ yields

$$
S_2(A)/F=(4,28,24,0,-28,20),\qquad
S_2(B)/F=(0,28,12,-4,12,32).
$$

The six entries are the independent coordinates of an antisymmetric tensor.

Partitioning the integration domain at a join multiplies the corresponding tensor series in chronological order. Since every loop has zero first level, through level three the contributions of the letters add with their multiplicities. Fix their counts $a,b$. Level four also contains terms taking level two from each of two successive selected loops. If $z$ counts pairs with $A$ earlier than $B$, the order-dependent part at level four is

$$
z\bigl(S_2(A)\otimes S_2(B)-S_2(B)\otimes S_2(A)\bigr).
$$

Its $0102$ entry is $112F^2z$. All other additive terms are common at fixed $a,b$. Thus the first three levels agree on $AABB$ and $ABAB$, and this fourth-level entry differs by exactly $112F^2$. Moving the time origin across whole-loop seams changes $z$ by multiples of $a$ or $b$. Subtracting the common term, dividing by $112F^2$ and reducing modulo $\gcd(a,b)$ retains an order label independent of which whole loop came first. This calculation uses continuous coordinates on the arcs. The common endpoint rotor alone does not determine the integral. [Kuo-Tsai Chen, iterated integrals and geometric invariants](https://doi.org/10.2307/1969671)

<a id="mirror-arc-eight-pulse-seam-measures"></a>

**When the observation is invariant under moving the seam, does sampling a marked word or an unmarked loop give the same ensemble?** `MODEL / ARGUED` For the [order-sensitive phase](#mirror-arc-eight-pulse-cyclic-order-memory), fix $a,b>0$, $m=a+b$ and $g=\gcd(a,b)$. Identify words related by a cyclic shift and retain their orientation. Let $F_r(a,b)$ count words with a marked seam and $z\equiv r\pmod g$. With the Ramanujan sum $c_d(r)=\sum_{1\le h\le d,\ (h,d)=1}\exp(2\pi ihr/d)$,

$$
F_r(a,b)=\frac1g\sum_{d\mid g} c_d(r)\binom{m/d}{b/d}.
$$

The sum of the zero-based positions of all $B$ letters minus $\binom b2$ is $z$. For $d\mid g$ and a primitive $d$th root $q$, the subset generating function is $\prod_{j=0}^{m-1}(1+tq^j)=(1-(-t)^d)^{m/d}$. Extract the coefficient of $t^b$ and multiply by $q^{-\binom b2}$. The signs cancel, leaving $\binom{m/d}{b/d}$. Finite Fourier inversion over the characters modulo $g$ gives the formula.

Now weight each unmarked cyclic orbit equally and let $U_r$ count the orbits in phase sector $r$. A word fixed by a shift of order $d$ repeats a shorter word $d$ times, so $d\mid g$. Write $x=a/d,\ y=b/d$. If the short word has order count $s$, the full word has count $ds+\binom d2xy$, the second term coming from pairs in different copies. Counting fixed words in each phase sector, Burnside's lemma gives

$$
U_r=\frac1m\sum_{d\mid g}\varphi(d)
\sum_{s=0}^{g/d-1}F_s(x,y)\,
\mathbf1_{\{ds+\binom d2xy\equiv r\;(\mathrm{mod}\ g)\}},
\qquad x=a/d,\quad y=b/d .
$$

At $a=b=2$ the six marked words give $F_0,F_1=4,2$, while the two cyclic orbits give $U_0,U_1=1,1$. The calibrated two-state sum port succeeds with certainty at positive phase and fails at negative phase. Uniformly preparing marked words and then forgetting the mark gives success $2/3$. Preparing the two cyclic orbits uniformly gives $1/2$. Both protocols randomize the preparation classically and interfere within each prepared path. The change of measure changes the outcome while preserving the transport of every individual route.

<a id="mirror-arc-eight-pulse-signature-word-depth"></a>

**Can one fixed finite order of integration distinguish increasingly long loop histories?** `MODEL / ARGUED` Start at a marked whole-loop seam in the [ambient coordinate signature of the native eight-edge loops](#mirror-arc-eight-pulse-fourth-signature-order). Put $U=S(A)-1,\ V=S(B)-1$, whose lowest homogeneous terms are linearly independent degree-two tensors $X,Y$. For two distinct words, let $k$ be the smallest length of a pattern whose number of occurrences as an ordered subsequence differs, allowing intervening letters to be skipped. The first level of coordinate iterated integrals that separates the paths is **exactly $2k$**.

Each letter contributes a signature factor $1+U$ or $1+V$. In the chronological product the coefficient of the ordered $U,V$ product for a pattern is its subsequence count. All patterns shorter than $k$ cancel, while patterns longer than $k$ start at level $2k+2$ or higher. At level $2k$ each length-$k$ pattern contributes a distinct tensor word in $X,Y$. Taking tensor products of the two dual basis functionals on $\operatorname{span}(X,Y)$ extracts each coefficient separately, so a nonzero difference survives. If both words have length at most $m$, some $k\le m$ suffices, since the longer full word is already a test pattern. The first $2m$ levels thus identify a marked finite history in this two-loop family.

No fixed order independent of length suffices. Start with $u_0=A,\ v_0=B$ and put $u_{n+1}=u_nv_n,\ v_{n+1}=v_nu_n$. The first pair differs at level two and the next gives $XY-YX$ at level four. Each subsequent difference takes the commutator of the leading difference with the common level-two term $2^{n-1}(X+Y)$, adding exactly two levels. To see nonvanishing, change to independent letters $X,T=X+Y$. The first commutator is $XT-TX$. Under repeated commutation with $T$ the coefficient of the word $XT^j$ stays nonzero. The length-$2^n$ pair therefore first separates at level $2(n+1)$.

For $n\ge1$ the original $u_n,v_n$ are themselves cyclic rotations. To obtain different oriented cyclic histories as well, append the same marker $AB^K A^K B$ to both, with $K=2^n+2$. The internal transition from $K$ consecutive $B$ letters to $K$ consecutive $A$ letters occurs only once around the circle. Any oriented cyclic match would have to align it, and then would have to match the two different original words. Appending a common suffix multiplies the signature difference on the right by a series with constant term one, preserving its first unequal level. The low-order agreement here is measured from corresponding marked seams.
