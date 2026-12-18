# Short Exact Periods on a Reversible Waist Edge

At a fixed clock, the shortest replay of a prescribed observation can be determined by arithmetic. On a reversible waist edge, one concave lag profile passes the positivity and quotient tests at period $24$ and still has a positive minimum error. Its least period for the same normalized deficit is $36$. The example below identifies the missing condition and gives the attaining replay explicitly. [Exact realization for sufficiently long periods](appendix-a-native-rh-waist-finite-spacing.md#sec-waist-finite-spacing-rational-knots)

## The period-24 obstruction {#sec-waist-replay-period-obstruction}

**ARGUED.** Fix an allowed reversible edge whose endpoint deficit is $D>0$, and let $\tau$ be a clock step permitted by the spacing guard. Represent a single periodic replay by a binary word $(x_i)$ of length $P$, with indices taken modulo $P$. Define
$$
w=\sum_i x_i,\qquad A(j)=\sum_i x_i x_{i+j},\qquad M_j=w-A(j).
$$
A cyclic shift preserves the number of ones. The two directions of mismatch therefore have equal counts, and the uniform-phase deficit at lag $j\tau$ is $2DM_j/P$. Complementation preserves all $M_j$, so the smaller weight may be used. By counting every pair of ones once over all lags,
$$
\sum_{j=0}^{P-1} M_j=w(P-w),\qquad
\sum_{j=0}^{P-1} A(j)z^j=X(z)X(z^{-1}),\quad
X(z)=\sum_{i=0}^{P-1}x_i z^i,\quad z^P=1.
$$

Prescribe $M_j=2\min(j,1)+2\min(j,2)$ for $0\le j\le11$. At $P=24$, the only unknown lag up to sign is $12$. The sum identity gives $M_{12}=w(24-w)-128$. Since $6\le w\le12$, $0\le M_{12}\le w$, and $M_{12}\equiv w\bmod 2$ by antipodal pairing, only weights $8,9$ remain. Weight $8$ gives $M_{12}=0$. Any realizing word would repeat after twelve steps, which would force $M_{11}=M_1$, contrary to the prescribed values.

Weight $9$ gives $M_{12}=7$. The completed autocorrelation has value $9$ at zero, $5$ at $\pm1$, $2$ at $12$, and $3$ everywhere else. Its real Fourier powers are strictly positive. The power at $z=1$ is $81$. At any other complex $24$-th root it is $6+2(z+z^{-1})-z^{12}\ge1$.

For a divisor $q$ of the proposed period, the quotient autocorrelation at $t$ is $\sum_{j\equiv t\bmod q}A(j)$. For an actual word it equals the cyclic autocorrelation of the vector counting ones in each residue class modulo $q$, by counting ordered pairs in two ways. The word with ones at $\{0,1,2,3,7,12,16,18,23\}$ gives the same projections as the completed array on both maximal proper quotients.

| $q$ | Residue counts of the word | Shared quotient autocorrelation through lag $q/2$ |
|---:|---|---|
| $8$ | $(2,1,2,1,1,0,0,2)$ | $(15,11,9,9,8)$ |
| $12$ | $(2,1,1,1,1,0,1,1,0,0,0,1)$ | $(11,8,6,6,6,6,6)$ |

Further summation gives equality on every proper quotient. To decide whether the full period works, evaluate the cyclic identity in
$$
\mathcal R=(\mathbb Z/529\mathbb Z)[z]/(z^2+15z+1).
$$
The class of $z$ is a unit and satisfies $z+z^{-1}=-15$. Since $(-15)^4-4(-15)^2+1=94\cdot529$, the identity for the fourth powers gives $z^4+z^{-4}=1$. Multiplying by $z^4$ and then by $z^4+1$ gives $z^{12}=-1$, hence $z^{24}=1$ and $\sum_{j=0}^{23}z^j=0$. The completed autocorrelation would require
$$
X(z)X(z^{-1})=6+2(z+z^{-1})-z^{12}=-23.
$$
Modulo $23$, the quadratic defining $\mathcal R$ is irreducible because its discriminant is the nonsquare $14$. In that field, inversion of $z$ exchanges the roots and fixes coefficients. The product vanishes there, so both factors vanish there. Their lifts in $\mathcal R$ are both divisible by $23$. Their product is thus zero in $\mathcal R$, whereas $-23$ is nonzero because the monic quadratic makes $\mathcal R$ free over $\mathbb Z/529\mathbb Z$ with basis $1,z$. This excludes exact realization at period $24$.

## Error and the shortest exact periods {#sec-waist-replay-period-minima}

**ARGUED.** Define the target on $[0,11\tau]$ by linear interpolation of the deficits prescribed at period $24$. The minimum uniform error among period-$24$ replays is $D/12$. Every word fails at least one integer half-count, so its error at that knot is at least $2D/24$. The quotient witness above has positive-lag half-counts
$$
5,5,7,6,6,6,6,6,5,7,5.
$$
They differ by at most one from the target. At a lag $(j+\theta)\tau$, the uniform offset within a tick makes the endpoint shift $j$ or $j+1$ in proportions $1-\theta,\theta$. The replay deficit is therefore affine on each tick interval, so the absolute error is bounded by the larger endpoint error. The same witness attains uniform error $D/12$ on the observation window. Its switches traverse the same edge in alternating directions, so any pair of consecutive switches cancels and the positive adjacent-pair gain is zero.

The first exact period for this **normalized deficit** target is $36$. Its fractions $M_j/P$ at lags $1$ and $2$ are $1/6$ and $1/4$, so the period is divisible by twelve. Period $12$ fails because lags $1$ and $11$ are opposite and have different prescribed fractions. Period $24$ was excluded above. At period $36$ take the one set $\{0,1,4,5,6,7,14,15,17,21,22,23,26\}$. Its weight is $13$. Its overlap is $7$ at the first lag and $4$ at each of the next ten, giving half-counts $6,9,\ldots,9$. These give the target at every knot and between the knots.

One can also hold the **integer half-counts** fixed while varying the length. In that problem the shortest period is $26$. To see this, each $P\le11$ has $M_P=0$, and $P=12$ gives $M_{11}=M_1$. For $13\le P\le23$, the observed lags cover the full period up to sign. The sum of the prescribed counts is $6P-10$, since all nonzero lags have count six except $\pm1$, which have count four. Setting $c=w-6\ge0$ gives $c(P-12-c)=26$. The bound $w\le P/2$ implies $1\le c\le\sqrt{26}$. The only positive divisors of $26$ in that range are $1,2$, which give $P=39,27$. Period $24$ was excluded above.

At period $25$ the missing lags are $\pm12$. The equation $2M_{12}=w(25-w)-128$ with $0\le M_{12}\le w$ leaves only $(w,M_{12})=(8,4)$ or $(9,8)$. In the first case every $A(j)$ is even, and in the second every $A(j)$ is odd. In a splitting field of $z^{25}-1$ over $\mathbb F_2$, the cyclic identity therefore gives $X(z)X(z^{-1})=0$ at every nonidentity root. Since $2^{10}\equiv-1\bmod25$, the second factor at each such root is $X(z)^{2^{10}}$. Thus $X$ vanishes at all $24$ distinct nonidentity roots. Its degree is at most $24$, and its coefficients are binary, so it is either zero or $1+z+\cdots+z^{24}$. Both weights are impossible.

At period $26$, the one set $\{0,1,2,4,5,14,19,20\}$ has weight $8$, overlap $4$ at lag $1$, and overlap $2$ at lags $2$ through $11$. This gives all prescribed integer counts. On the fixed edge those counts give deficits $2DM_j/26$ at the knots, while the normalized target above uses $2DM_j/24$.
