# Mean Absolute Zero Ordinate and Gain on the Global Raw Clock

Take two marked edges equally likely at instruction epochs. If one lasts twice as long as the other, it is twice as likely to be seen at an ordinary instant. Can sampling by elapsed time make the mean absolute zero ordinate finite when its mean at epochs is infinite? For the [fixed native half-step flow and its unique scaling](appendix-h-native-weight-canonicality.md#ou-native-weight-data), **pair durations in increasing order with heights in decreasing order, matching probability mass. Their product has finite mean exactly when the mean height on the raw clock is finite at every finite positive gain.** In that case increasing the gain strictly lowers the mean. Otherwise the mean is infinite at every finite positive gain.

Every Poisson preparation with a fixed real center and positive width has infinite epoch mean and finite raw-time mean at every finite positive gain. Finite mixtures of separately normalized preparations retain this property. Countably infinite mixtures can give either outcome. The arguments below are manual deductions (`ARGUED`) within the same `MODEL`.

## A criterion from the two margins {#ou-raw-mean-criterion}

On the signed rational unit sphere $Q=S^3\cap\mathbb Q^4$ we distinguish $q$ from $-q$. Each side of an address $a=(\alpha,\beta)$ is an imaginary triple with coordinates chosen independently from $\pm1$. Count all $64$ ordered addresses separately, even when successors coincide. Write

$$
\begin{aligned}
M_a q&=(3+\alpha)q(3-\beta)/12,\\
s_a(q)&=q\cdot M_a q.
\end{aligned}
$$

Use the [addressed flow](appendix-h-native-weight-canonicality.md#ou-native-weight-data) throughout. Fixed slots at $s=1$ have zero mass. At legal slots $1/2\le s<1$ use the original $L(q,a)=c_{C(q)}F(s)$, including the double weight at $1/2$. Let $I$ be the set of attained legal overlaps and $r_s$ the total mass of $L$ at overlap $s$. Each $r_s>0$ and $\sum_s r_s=1$. Put

$$
\tau_s=-\log s,\qquad D=\sum_s r_s\tau_s.
$$

Durations lie in $(0,\log 2]$. From $1$ the legal slots give $5/6,2/3,1/2$ with counts $24,24,8$ respectively. Thus duration is nonconstant and $0<D<\log 2$.

Classical RH [@thm-ou-ch03-imported-rh] gives the representation $1/2+i\gamma_\ell$ of the nontrivial zeros. The [occurrence set](appendix-a-native-factor-halving.md#ou-factor-half-product) $\Lambda$ keeps both signs and every slot of the analytic multiplicity. The same section separately proves $\zeta(1/2)\ne0$ and uses the zero count with multiplicity. The absolute heights $Y_\ell=|\gamma_\ell|$ are individually finite and positive, unbounded as a family, with only finitely many occurrences in each bounded interval. Take any preparation with $p_\ell>0$ and $\sum_{\ell\in\Lambda}p_\ell=1$. Write $M=\sum_\ell p_\ell Y_\ell$ for the epoch mean, allowing $M=\infty$.

Consider $\tau,Y$ under $r,p$ respectively. For $X=\tau,Y$ use the distribution function $F_X(t)=\Pr(X\le t)$ to define the lower quantile

$$
Q_X(u)=\inf\{t:F_X(t)\ge u\},\qquad 0<u<1.
$$

Put

$$
B=\int_0^1 Q_\tau(u)Q_Y(1-u)\,du .
$$

This pairs the margins in opposite order, splitting atoms by probability as needed. It works without a shortest edge or a highest zero. The integral takes extended nonnegative values and needs no quantile convention at the endpoints.

**The full range of the mean.** Fix $L,p$. At each new gain $\kappa$ rescale by the same rule to keep the epoch margins $r,p$. Let $R_\kappa$ be the mean of $Y$ in the raw-time ensemble with one global normalization.

- If $B<\infty$, then $\kappa\mapsto R_\kappa$ is a continuous strictly decreasing bijection from $(0,\infty)$ onto $(B/D,M)$. The mean tends to $M$ as $\kappa\downarrow0$ and to $B/D>0$ as $\kappa\to\infty$. Even when $M=\infty$, each finite positive gain gives a finite value.
- If $B=\infty$, then $M=\infty$, the mean is infinite at all finite positive gains and both endpoint limits are infinite.

Thus finiteness at one finite positive gain is equivalent to finiteness at all such gains. The criterion uses only $r,p$ and their durations and heights. We can apply it before solving for the common weight.

## What a single global normalization measures {#ou-raw-mean-clock}

For $0<\kappa<\infty$, [existence and uniqueness of scaling](appendix-h-native-weight-canonicality.md#ou-native-weight-limit) give the unique positive scaled array for the overlap and mark at epochs,

$$
\begin{aligned}
T_\kappa(s,\ell)&=A_s B_\ell e^{-\kappa\tau_sY_\ell},\\
\sum_\ell T_\kappa(s,\ell)&=r_s,\qquad
\sum_s T_\kappa(s,\ell)=p_\ell .
\end{aligned}
$$

The factors are finite and positive at each index and depend on the gain. The column factors $B_\ell$ are distinct in meaning from the integral $B$. In the [lift to addressed paths](appendix-h-native-weight-canonicality.md#ou-native-weight-lift), a legal marked edge has epoch mass $L(q,a)T_\kappa(s,\ell)/r_s$. This gives a stationary two-sided chain law $\mathcal Q_\kappa$. Draw $\ell$ once from $p$, start from the corresponding conditional source law and keep the mark at every step.

Bias the chain by the ratio $\tau_0/D$ of current to mean duration and draw the age $v$ uniformly along the current edge. By [two-sided nonexplosion](appendix-a-native-factor-halving.md#ou-factor-half-words) and the [stationarity proof for both suspensions](appendix-a-native-factor-halving.md#ou-factor-half-suspension), this gives the stationary measure

$$
\mathcal Q_\kappa(d\omega)\,\frac{dv}{D},
\qquad 0\le v<\tau_0(\omega).
$$

Here $\tau_0$ denotes the duration of step zero. Its expectation is always $D$ by the row sums. Age endpoints have measure zero. Integrating out age and grouping addresses by overlap gives the following array and mark law,

$$
\begin{aligned}
P_\kappa(s,\ell)&=\tau_s T_\kappa(s,\ell)/D,\\
\rho_\kappa(\ell)&=p_\ell m_\ell/D,\\
m_\ell&=\sum_s\tau_s T_\kappa(s,\ell)/p_\ell .
\end{aligned}
$$

Each $0<m_\ell<\log 2$ since every column is positive in every row. The arrays $P_\kappa,T_\kappa$ have the same null sets. For any nonnegative array $X$ with margins $r,p$, put

$$
C(X)=\sum_{s,\ell}\tau_sY_\ell X(s,\ell).
$$

Nonnegativity and Tonelli's theorem give

$$
R_\kappa=\sum_\ell Y_\ell\rho_\kappa(\ell)
=C(T_\kappa)/D .
$$

If instead we condition on $\ell$, multiply the conditional chain law by $dv/m_\ell$ on the same age interval and then mix with $p$, the mark law remains $p$ and the mean remains $M$. Under either suspension the height average over any time window of positive length on one path is just that path's $Y_\ell$. Watching this one mark for longer cannot give the ensemble frequencies of the marks.

## How much short-duration mass can go to high zeros? {#ou-raw-mean-minimum}

Take two rows $\tau_s<\tau_t$ and two columns $Y_\ell<Y_j$. Move $\epsilon>0$ from each of $(s,\ell),(t,j)$ to $(s,j),(t,\ell)$ respectively. If the first two cells each have that much mass, the move preserves both margins and reduces the contribution of these four cells to $C$ by

$$
\epsilon(\tau_t-\tau_s)(Y_j-Y_\ell).
$$

A tie in either duration or height gives zero change. To find the least cost on a countable array, we can compare all tails at once without having to justify convergence of infinitely many moves.

Put $a(x)=r\{\tau>x\}$ and $b(y)=p\{Y>y\}$. For $x,y\ge0$ every such array $X$ satisfies

$$
X\{\tau>x,Y>y\}\ge\max(0,a(x)+b(y)-1).
$$

Indeed, the union has mass at most one. Take $U$ uniform on $(0,1)$ and pair $(Q_\tau(U),Q_Y(1-U))$. Right continuity of the distribution function gives $Q_X(u)\le t$ exactly when $u\le F_X(t)$, with $X$ here denoting either marginal variable. Thus each coordinate has its original distribution. The two exceedances require $U>1-a(x)$ and $U<b(y)$ respectively, with intersection of length exactly the right side above. Individual endpoints carry no mass. This also shows that the quantiles take attained, finite positive values almost everywhere, even if the overlaps have accumulation points.

Write $p(y)=\sum_{\ell:Y_\ell=y}p_\ell$. At each attained height $y$ split the mass assigned to it in each row among its columns in proportions $p_\ell/p(y)$. Call the resulting array $T_\infty$. We split only where $p(y)>0$. For any array, $\tau_sY_\ell$ is the area of the rectangle $[0,\tau_s)\times[0,Y_\ell)$. Integrating the joint tail probabilities by Tonelli gives

$$
\begin{aligned}
C(X)&\ge\int_0^\infty\!\int_0^\infty
\max(0,a(x)+b(y)-1)\,dy\,dx\\
&=C(T_\infty)=B>0 .
\end{aligned}
$$

The product array has $C(r\otimes p)=DM$. Thus if $B=\infty$ every array has infinite cost, including the product and the scalings at every positive gain.

When does an array attain the lower bound simultaneously at all pairs of thresholds? Let $h,l$ be the masses where both readings exceed their thresholds and where neither does,

$$
h=X\{\tau>x,Y>y\},\qquad
l=X\{\tau\le x,Y\le y\}.
$$

Since $h-l=a(x)+b(y)-1$, equality holds exactly when at least one of $h,l$ vanishes. If both are positive we can pick a positive cell in each, giving a pair allowing the strict saving above. Conversely, any such pair can be separated by two thresholds. Thus the absence of such pairs is equivalent to attaining every lower bound. The joint tails and the margins determine the joint distribution. Differencing in both directions gives the mass of every half-open rectangle, and shrinking rectangles recovers singleton masses. As $s\mapsto\tau_s$ is injective, this uniquely determines the array after combining columns of equal height.

When $B<\infty$ an array of cost $B$ can have no pair allowing a strict saving, since a four-cell move would violate the bound. Hence the minimizing arrays are exactly all splits of this opposite-order pairing among tied columns that preserve the margins. Requiring tied columns to agree after division by their column sums singles out $T_\infty$. When $B=\infty$ equality of costs no longer determines the pairing, but the characterization by simultaneous equality at all thresholds still holds.

## Why a finite minimum cost suffices {#ou-raw-mean-scaling}

Suppose for now that $B<\infty$. The opposite-order pairing may have zero cells, whereas the positive scaling must give mass to every cell. The key is that the native flow itself bounds the mutual information needed for any allocation.

### An entropy estimate on the duration side alone

For a discrete law $\nu$ write $H(\nu)=\sum_i\nu_i\log(1/\nu_i)$, with zero terms taken as zero. By the [per-point height law](appendix-h-native-weight-canonicality.md#ou-native-weight-data), $\mu(q)=h(Gq)^{-6}/Z$ and there are at most $288(2h+1)^4$ points of height $h$. Thus

$$
\sum_q\mu(q)\log h(Gq)
\le\frac{288}{Z}\sum_{h\ge1}
\frac{(2h+1)^4\log h}{h^6}<\infty .
$$

It follows that $H(\mu)=\log Z+6\sum_q\mu(q)\log h(Gq)<\infty$. Given $q$, the conditional law $u_a=L(q,a)/\mu(q)$ has at most $64$ positive entries. By concavity of the logarithm,

$$
\sum_{u_a>0}u_a\log(1/u_a)
\le\log\left(\sum_{u_a>0}u_a/u_a\right)\le\log64 .
$$

Factoring $L$ into source mass and conditional probability, then grouping addressed edges by overlap, gives

$$
H(r)\le H(L)\le H(\mu)+\log 64<\infty .
$$

The first inequality uses $r_s\ge L(q,a)$ on each contributing edge. The entropy decompositions involve only sums of nonnegative terms.

Write $b_{s\ell}=r_sp_\ell$. Define mutual information in a form with nonnegative cell contributions,

$$
\begin{aligned}
d(x,b)&=x\log(x/b)-x+b,\qquad x,b>0,\\
d(0,b)&=b,\\
\mathcal I(X)&=\sum_{s,\ell}d(X(s,\ell),b_{s\ell}).
\end{aligned}
$$

For $x\ge0$ the function $d$ is continuous and has its unique minimum of zero at $x=b$, since its derivative for positive $x$ is $\log(x/b)$. As $X(s,\ell)\le p_\ell$,

$$
d(X(s,\ell),b_{s\ell})\le
X(s,\ell)\log(1/r_s)-X(s,\ell)+b_{s\ell}.
$$

Each part on the right is summable. Thus $0\le\mathcal I(X)\le H(r)$, with $\mathcal I(X)=0$ exactly at the product array. This works even for infinite $H(p)$.

### Minimization on the full array

The set of arrays with fixed margins is compact in the following sense. From any sequence extract a diagonal subsequence converging in $[0,1]$ in every cell. For finite row and column sets $S,V$, the mass outside $S\times V$ is at most $r(I\setminus S)+p(\Lambda\setminus V)$ for every array. Fatou's lemma for nonnegative terms gives the same tail bound for the limit. First let the sum of absolute errors on the finite rectangle tend to zero, then let both tail bounds tend to zero. This gives $\ell^1$ convergence, so the limit retains both margins. Cellwise continuity and nonnegativity also give lower semicontinuity of $C,\mathcal I$ by Fatou's lemma.

For finite $\kappa>0$ minimize

$$
\Phi_\kappa(X)=\mathcal I(X)+\kappa C(X).
$$

The value at $T_\infty$ is finite. Taking a subsequence as above from a minimizing sequence gives a minimizer of finite cost. If its cell $(s,\ell)$ were zero, positivity of the margins would give positive cells $(s,j),(t,\ell)$. Subtract a small $\epsilon>0$ from each of these and add it to each of $(s,\ell),(t,j)$. Every cell going from zero to positive changes the mutual information by $\epsilon\log\epsilon+O(\epsilon)$. The terms at initially positive cells are differentiable and change by only $O(\epsilon)$. The cost also changes by $O(\epsilon)$ because only four finite products enter. This contradicts minimality.

Thus every cell is positive and each two-by-two rectangle permits small perturbations of both signs. The vanishing derivative says that

$$
\log\frac{X(s,\ell)}{r_s p_\ell}+\kappa\tau_sY_\ell
$$

has zero alternating sum around each rectangle. The log margins cancel by row and column. Thus all two-by-two minors of $U(s,\ell)=X(s,\ell)e^{\kappa\tau_sY_\ell}$ vanish. Fixing a pivot $(t,j)$ gives $U(s,\ell)=U(s,j)U(t,\ell)/U(t,j)$. This is a scaling with finite positive factors at every index. The [bounded comparison of factor ratios](appendix-h-native-weight-canonicality.md#ou-native-weight-unique) now identifies the unique minimizer as $T_\kappa$.

Comparing with $T_\infty$ and using one strictly improving four-cell move on the positive array gives

$$
0<C(T_\kappa)-B
\le\frac{\mathcal I(T_\infty)-\mathcal I(T_\kappa)}{\kappa}
\le\frac{H(r)}{\kappa}.
$$

Strictness uses two distinct durations and two distinct heights. This proves sufficiency and gives the mean limit at infinite gain. No infinite sum of logarithms of the scaling factors or uniform positive lower bound on the kernel was needed.

## How the array and the mean vary with gain {#ou-raw-mean-gain}

### Array limits at finite and infinite cost

At $\kappa=0$ the exponential factor is one and the positive scaling is $T_0=r\otimes p$. Taking $A_s=r_s$ and $B_\ell=p_\ell$, the [formula for the common weight](appendix-h-native-weight-canonicality.md#ou-native-weight-ray) gives $w=F$ on $I$ and the marked flow is $L(q,a)p_\ell$. The same suspension formula gives $m_\ell=D$, $\rho_0=p$ and $R_0=M$.

At every finite $\kappa\ge0$ the scaling factors cancel in cross products. For $\tau_s<\tau_t$ and $Y_\ell<Y_j$ we have

$$
\begin{aligned}
T_\kappa(s,\ell)T_\kappa(t,j)
&=e^{-\kappa\Delta}T_\kappa(s,j)T_\kappa(t,\ell),\\
\Delta&=(\tau_t-\tau_s)(Y_j-Y_\ell)>0 .
\end{aligned}
$$

The identity also holds for tied heights with $\Delta=0$. By the [column formula for equal tilts](appendix-h-native-weight-canonicality.md#ou-native-weight-ray), tied columns agree after division by their respective $p_\ell$. In a positive array the cross ratio on any one rectangle with $\Delta>0$ distinguishes all finite gains.

For any sequence of gains tending to a finite $k\ge0$, use compactness for fixed margins to take a convergent subsequence of arrays. The cross product identities pass individually to the limit with finite positive exponential factors. Any zero cell would contradict the presence of a positive cell in its row and another in its column. Thus dividing the limit entrywise by $e^{-k\tau_sY_\ell}$ gives a positive array with all two-by-two minors zero. Uniqueness of scaling forces the limit to be $T_k$.

As the gain tends to infinity, the right side for every $\Delta>0$ tends to zero since all entries are at most one. No positive pair permitting a strict saving survives in a subsequential limit. The [joint tail characterization](#ou-raw-mean-minimum) therefore fixes all masses after combining tied columns. The proportions within ties pass to the limit cell by cell, giving exactly $T_\infty$, including zeros in all the tied columns wherever a row assigns zero mass to their height. This limit concerns arrays. It does not define a transition kernel by positive scaling at infinite gain.

Every subsequence admits a further subsequence with the same limit, hence the whole sequence converges in $\ell^1$. Multiplication by the bounded $\tau_s/D$ and then taking a marginal give the corresponding convergence in total variation of the global raw-time arrays and mark laws. In the limiting array each $p_\ell$ is still positive and each normalized column still has strictly positive mean duration. This mean equals $\log 2$ exactly when the column puts all its mass in the $s=1/2$ row. Duration weighting preserves zero cells and requires no conditioning on them.

### Tail comparisons at every positive gain

Fix a finite positive gain and write $f_\ell(s)=T_\kappa(s,\ell)/p_\ell$. Equal heights give equal conditional duration laws. If $Y_\ell<Y_j$, then

$$
\begin{aligned}
m_\ell-m_j
={}&\sum_{\tau_s<\tau_t}(\tau_t-\tau_s)\\
&\quad\cdot\big(f_j(s)f_\ell(t)-f_\ell(s)f_j(t)\big)>0 .
\end{aligned}
$$

Multiply $m_\ell$ by $\sum_s f_j(s)=1$ and $m_j$ by $\sum_s f_\ell(s)=1$, then pair terms with exchanged row indices. Durations are bounded, so both product sums converge absolutely. The cross product formula makes every pair contribute strictly positively. Thus $m_\ell=m_j$ exactly when $Y_\ell=Y_j$. A mark retains its probability, $\rho_\kappa(\ell)=p_\ell$, exactly when $m_\ell=D$. This can happen at most at one height.

For any upper tail $E$ in height, with or without its threshold, if $0<p(E)<1$, then

$$
D p(E)-\sum_{j\in E}p_jm_j
=\sum_{j\in E,\ \ell\notin E}p_jp_\ell(m_\ell-m_j)>0.
$$

Hence $\rho_\kappa(E)<p(E)$. Empty and full tails give equality, as do all tails at zero gain. This comparison of finite probabilities still holds when both means are infinite. It uses the scaling of the fixed edge flow. The [tail result allowing class mixtures to depend on the mark](appendix-h-native-mark-tails.md#ou-mark-tail-law) treats sufficiently high thresholds under its own preparation hypotheses.

### Strict decrease and continuity of the mean

Return to $B<\infty$. Write $C_k=C(T_k)$ and $\mathcal I_k=\mathcal I(T_k)$. For $0<k<h<\infty$ the two arrays differ and each is the unique minimizer at its gain. Evaluating each objective at the other array gives

$$
k(C_k-C_h)<\mathcal I_h-\mathcal I_k<h(C_k-C_h).
$$

Thus $C_k>C_h$. If $M<\infty$, comparison with the product array also gives $\mathcal I_k+kC_k<kDM$, so $C_k<DM$. If $M=\infty$, finiteness of $C_k$ already gives strict inequality.

Let $k_n\to k>0$ through finite positive gains. Array convergence and lower semicontinuity give

$$
C_k\le\liminf_n C_{k_n},\qquad
\mathcal I_k\le\liminf_n\mathcal I_{k_n}.
$$

For the other direction, using $T_k$ in the $n$th minimization gives

$$
k_n C_{k_n}\le k_n C_k+\mathcal I_k-\mathcal I_{k_n}.
$$

Taking upper limits yields $\limsup_n k_n C_{k_n}\le kC_k$, proving continuity since $k>0$. If $k_n\to0$, then $T_{k_n}\to T_0$ and Fatou's lemma gives $\liminf_n C_{k_n}\ge DM$. For finite $M$ we already have the reverse upper bound. For infinite $M$ the lower bound alone gives divergence. At infinite gain we have the error bound $H(r)/k$. Division by $D$ and the intermediate value theorem now give the exact open interval stated at the outset. Neither endpoint occurs at a finite positive gain.

**Why is total variation convergence of the finite arrays insufficient?** Suppose $M=\infty$ and $B<\infty$, as in the next section. Fix a finite positive gain. Take any increasing exhaustion by nonempty finite row sets $I_n$ and put $d_n=\min_{s\in I_n}\tau_s>0$. Choose increasing finite column sets $V_n$ containing the first $n$ terms of an enumeration and satisfying

$$
\sum_{\ell\in V_n}p_\ell Y_\ell\ge n/d_n .
$$

This is possible by divergence of the positive series. Restrict and normalize the two margins separately. The cost of the finite array is at least $n$ since normalization can only increase the retained column masses. Its mean duration is at most $\log2$, so the corresponding duration-weighted mean is at least $n/\log2$. The [zero-extended finite scalings](appendix-h-native-weight-canonicality.md#ou-native-weight-limit) still converge to $T_\kappa$ in total variation, yet these means diverge.

## Poisson preparations and the effect of mixing {#ou-raw-mean-poisson}

### Short instructions in the actual flow

Take $\alpha=\beta=i+j+k$ and for integers $n\ge1$ put

$$
q_n=\frac{n^2-1+2ni}{n^2+1}\in Q .
$$

The numerator has squared norm $(n^2+1)^2$. This gate fixes $\operatorname{span}(1,\alpha)$ and rotates its orthogonal plane through $\pi/3$. The projection of $i$ onto that plane has squared norm $1-1/3=2/3$. The [plane decomposition](appendix-a-native-factor-halving.md#ou-factor-half-midpoints) gives

$$
\begin{aligned}
1-s_a(q_n)&=\tfrac12\cdot\tfrac23
\left(\frac{2n}{n^2+1}\right)^2,\\
0<\tau_{s_a(q_n)}&\le 2(1-s_a(q_n))\le\frac{8}{3n^2}.
\end{aligned}
$$

Here $1-s_a(q_n)\le1/3$, so the address is legal. The duration bound follows by integrating $1/t\le2$ on $[s,1]$. The least denominator $d$ divides $n^2+1$, which is one or two modulo three. Thus $d_0\le n^2+1$, the overlap denominator divides $12d^2$ and $e(s)\le1$. By the [original formulas for $F$ and $c_C$](appendix-h-native-weight-canonicality.md#ou-native-weight-data), $F(s)\ge1/27$. This one address already gives

$$
\begin{aligned}
r\{\tau\le 8/(3n^2)\}
&\ge L(q_n,a)\\
&\ge\frac{(n^2+1)^{-6}}{27(400/3)Z}
\ge c n^{-12},
\end{aligned}
$$

where $c=2^{-6}/(27(400/3)Z)>0$. We have not added contributions from different $n$. For sufficiently small $u>0$ take $n=\lfloor(c/u)^{1/12}\rfloor$. Then $c n^{-12}\ge u$ and $n\ge(c/u)^{1/12}/2$, so

$$
Q_\tau(u)=O(u^{1/6})\qquad(u\downarrow0).
$$

In particular there is positive mass below every positive duration threshold, while $r\{\tau=0\}=0$.

### Each fixed center

For a real center $v$ and finite width $a>0$ take the [Poisson preparation on occurrences](appendix-a-native-factor-halving.md#ou-factor-half-product),

$$
\begin{aligned}
b_\ell(v,a)&=\frac{a}{a^2+(v-\gamma_\ell)^2},\\
Z(v,a)&=\sum_\ell b_\ell(v,a),\\
p^{v,a}_\ell&=b_\ell(v,a)/Z(v,a).
\end{aligned}
$$

Use $N_+(t)$ from the [right-closed count in (9) and (10)](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-premises), which counts positive ordinates through $t$ with full analytic multiplicity. There the counts with half weight at the endpoints $t-1,t+1$ bracket it, and shifting by one changes the main term by only $O(\log t)$. Thus

$$
\begin{aligned}
N_+(t)&=\frac{t}{2\pi}\left(\log\frac{t}{2\pi}-1\right)
+\frac78+O(\log t),\\
2(N_+(2t)-N_+(t))&=\frac{t\log t}{\pi}+O(t).
\end{aligned}
$$

The second line counts exactly the occurrences with $t<Y\le2t$ since conjugation preserves multiplicities. For sufficiently large $t=2^k$ every term in this band satisfies $t/2\le|v-\gamma_\ell|\le3t$ and $a\le t$, so

$$
\frac{a}{10t^2}\le b_\ell(v,a)\le\frac{4a}{t^2}.
$$

Bounded intervals contain only finitely many terms, each finite and positive, and the total weight of a high band is $O((k+1)2^{-k})$. Hence $0<Z(v,a)<\infty$. For fixed $\beta\ge0$ the contribution of this band to $\mathbb E_{p^{v,a}}Y^\beta$ lies between two positive multiples of $k2^{(\beta-1)k}$. Thus the moment is finite exactly for $\beta<1$. In particular the epoch mean is infinite.

On the other hand, whenever $K=\mathbb E_p Y^{9/10}<\infty$, Markov's inequality gives

$$
Q_Y(1-u)\le (K/u)^{10/9}.
$$

The probability of strictly exceeding the right side is at most $u$, including for laws with atoms. After multiplication by the duration quantile the integrand near zero is bounded by a constant times $u^{1/6-10/9}=u^{-17/18}$, which is integrable. Away from zero the duration is at most $\log2$ and the height quantile is bounded too. Thus $B<\infty$. This sufficient estimate settles the Poisson case. The necessary and sufficient criterion at the outset applies to every strictly positive preparation.

### Normalize separately before mixing

Take probability weights $\lambda_n\ge0$ with $\sum_n\lambda_n=1$ and put

$$
p_\ell=\sum_n\lambda_n p^{v_n,a_n}_\ell .
$$

Omit zero weights. By Tonelli the total mass is still one, each mark has strictly positive mass and the epoch mean is still infinite. The same conclusions hold when integrating over a probability measure on centers, since each unnormalized term is continuous, the normalizer is a positive measurable sum and each normalized term is measurable. In every case we scale with **the mixed $p$**. The common weights of the components may differ, so averaging their raw-time means is not the formula for this preparation.

Every finite mixture still has finite moment of order $9/10$ and hence finite raw-time mean at every finite positive gain. In both examples below take $n\ge1$, $\lambda_n=2^{-n}$ and $a_n=1$.

**Bounded centers with finite mean.** Take $v_n=1/n$. The upper band estimate above is uniform for $0\le v\le1$ and each term in the bounded initial part is at most one. Fix any occurrence $\ell_*$. Then

$$
Z(v,1)\ge \frac{1}{1+(1+Y_{\ell_*})^2}>0.
$$

Thus the moments of order $9/10$ have a common upper bound and Tonelli gives a finite moment for the mixture.

**Centers at high zeros can give infinite mean.** For each $n$ first choose $\delta_n>0$ so that

$$
r\{\tau<\delta_n\}\le\lambda_n/4 .
$$

This is possible since these sets decrease to the empty set as the threshold decreases to zero. Take a positive zero ordinate as center $v$. At least one occurrence then contributes one to $Z(v,1)$. If $Y_\ell<v/2$, we have $|v-\gamma_\ell|\ge v/2$, so

$$
p^{v,1}\{Y<v/2\}
\le \frac{8N_+(v/2)}{v^2}
=O(\log v/v).
$$

Positive ordinates are unbounded. We can therefore choose them successively as strictly increasing centers $v_n$ so that this probability is at most $1/2$ and $\delta_n v_n\lambda_n/8\ge n$. In the mixture $p\{Y\ge v_n/2\}\ge\lambda_n/2$. However we pair the margins, at most $\lambda_n/4$ of this mass can go to $\tau<\delta_n$. Thus for any one feasible array $X$ and every $n$,

$$
\begin{aligned}
X\{\tau\ge\delta_n,Y\ge v_n/2\}&\ge\lambda_n/4,\\
C(X)&\ge\delta_n v_n\lambda_n/8\ge n .
\end{aligned}
$$

Each bound stands on its own, so the tails need not be disjoint. Taking $X=T_\infty$ gives $B=\infty$.

## What can we identify from the mean? {#ou-raw-mean-reading}

Given $L,p$ with $B<\infty$, an exact ensemble mean in the stated interval identifies one finite positive gain. If $B=\infty$ the mean cannot distinguish gains, though the cross ratio still distinguishes the arrays. With $p$ unknown, even at fixed gain we may redistribute positive probability between the two signs at one absolute height while keeping their total fixed. By the formula for tied columns, splitting them in the new proportions changes only the column factors and gives the unique scaling for the new margins. The mean absolute ordinate is unchanged.

**An unknown preparation can also leave the gain ambiguous.** Enumerate all occurrences $\ell_n$ and normalize the weights $2^{-n}/(1+Y_{\ell_n})$ for $n\ge1$. The normalizer is finite and positive and the unnormalized first moment is at most one, so this strictly positive $p$ has $M<\infty$. Choose $Y_j>M$ and mix in a small fraction $0<\epsilon<1$ of the point mass at that occurrence. The new law $p'=(1-\epsilon)p+\epsilon\delta_j$ is still strictly positive and has epoch mean $M'>M$. Mixing $T_\infty$ and $r\otimes\delta_j$ in the same proportions gives a feasible array for the new margins. Thus the new minimum cost satisfies

$$
B'/D\le (1-\epsilon)B/D+\epsilon Y_j<M ,
$$

where the last inequality holds for sufficiently small $\epsilon$ since $B/D<M$. Write $R'_k$ for the new raw-time mean. Since $R'_k\to M'>M$ as $k\downarrow0$, choose $h>0$ with $R'_h>M$. Take any

$$
\max(B'/D,R_h)<z<M .
$$

By the ranges and strict monotonicity of the two mean curves, the reading $z$ requires a gain below $h$ under the original preparation and above $h$ under the new one.

[Recovery of the epoch law by reciprocal duration](appendix-h-native-mark-tails.md#ou-mark-duration-recovery) requires the joint distribution of mark and full duration. The [sampling error bound for bounded readings](appendix-h-native-mark-tails.md#ou-mark-duration-risk) there assumes independent draws and cannot be applied directly to the unbounded $Y$. Identification here presupposes the canonical scaling of the fixed flow and the global stationary ensemble. It does not extend by this argument to all stationary couplings with prescribed source and mark margins, or select a physical preparation, gain or master action. The [four-question balance sheet](README.md#sec-ou-0-1) remains at $4/4$ `MODEL` witnesses and $0/4$ derivations from one master connection with zero post-hoc fitting.
