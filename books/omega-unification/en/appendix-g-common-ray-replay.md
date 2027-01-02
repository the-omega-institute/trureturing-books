# G.6.2 Replaying native clocks on a common ray {#sec-ou-common-ray-replay}

Fix one integer ray and vary only the integer scale of the initial spinor. Which native clock histories can one ordered $\Omega$-FRACTRAN program replay, one update per firing? Let $p$ count the distinct primes in the reduced denominators. For $p\ge2$, a single list of $11p-8$ rules replays every history with at most $p-1$ returns. It attains the optimal probability in the rare-return limit. With one prime, a fixed list can sustain at most one return-free cycle orientation, and the optimum is half the zero-return probability.

Each update acts projectively by left multiplication by $i$, $j$ or $k$. The integer scale controls which rules can fire. If all denominator valuations are large, the first rule fires twice, violating the requirement that adjacent axes differ. This removes one power from the counting bound. The construction uses a short valuation for orientation and phase, a long valuation and extra primes for the return times.

Conway’s FRACTRAN executes the first fraction that preserves integrality. Here the coordinatewise $Omega$-FRACTRAN extension couples that rule to a projective quaternion update. Fixing the initial ray keeps the spatial preparation common and isolates the information supplied by integer scale. [Conway, *FRACTRAN*, 1987, pp. 4–26](https://doi.org/10.1007/978-1-4612-4808-8_2)

## Execution and the common ray

Use the [ordered integer execution rule](appendix-a-arc-body-transport.md#ou-short-waist-native-replay). Fix a nonzero primitive integer quaternion $X$. Take a finite nonempty list, fixed before seeing the phase. Its rules are $Q\mapsto B_iQ/d_i$ with integral four-coordinate matrices $B_i$ and positive integer divisors $d_i$. In particular the matrices may be bilateral integer quaternion actions. The first rule whose full output is integral fires. If none fires, the machine halts. Only initial inputs $Q_0=cX$ with $c$ a positive integer are allowed. Primitivity gives every integer lift of the positive ray in this way. Negative lifts have the same rule transcript and projective path by linearity.

Let $P$ be the set of primes dividing any $d_i$, $p=|P|$ and $b_\ell=\max_i v_\ell(d_i)$ for $\ell\in P$.

Use the [native axes prepared from one zero](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-native-axis-ticks). Fix $0<r<1$ and partition the unit circle into six equal half-open intervals for the ordered pairs of distinct axes in lexicographic order. In each subsequent decision, the first fraction $r$ of the current interval gives a return to the axis two updates back. The remaining fraction $s=1-r$ gives a switch to the third axis. After $n$ decisions there are $n+2$ updates. Each word with $j$ returns occupies one interval of length $l_j=r^j s^{n-j}/6$. For a phase law $\nu$ assume $|\nu(I)-|I||\le D$ for every half-open circular interval $I$. The bound $D$ allows atoms.

Fix a reading schedule independent of phase. It reads the initial ray and $n+2$ projective endpoints from at most $N$ firings. The reading positions can depend on the horizon and the instruction prefix. Missing readings and zero states count as failures. The target endpoints are obtained by successive left multiplication by the chosen unit axes. Let $R$ be the probability that some initial scale exactly reproduces all those endpoints. The scale can depend on phase, while the list and the schedule are chosen in advance.

::: {.theorem #thm-ou-ray-capacity title="Transcript capacity on a common ray" status="written-proof" proof="pf-ou-ray-capacity" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4827"}

For every $N\ge0$, the number of transcripts, including early halts, and the number of distinct replayable full records are each at most

$$
 K_N=\prod_{\ell\in P}(1+Nb_\ell).
$$

Replaying all $6\cdot2^n$ histories requires $K_N\ge6\cdot2^n$. For $p>0$ and $B=\max_{\ell\in P}b_\ell$ it follows that

$$
 N\ge \frac{(6\cdot 2^n)^{1/p}-1}{B}.
$$

If $0<r<1/2$, then for every integer $0\le k<n$,

$$
 R\le \Pr\{\operatorname{Bin}(n,r)\le k\}
 +6D\sum_{j=0}^k\binom nj
 +K_N\left(\frac{r^{k+1}s^{n-k-1}}6+D\right).
$$

For the same range $0<r<1/2$, the largest-interval bound is

$$
 R\le K_N(s^n/6+D).
$$

:::

::: {.proof #pf-ou-ray-capacity}

Indeed, after a specified prefix $i_1,\ldots,i_t$ the state is

$$
 c\,B_{i_t}\cdots B_{i_1}X/(d_{i_t}\cdots d_{i_1}).
$$

Test the next rule by including it in this product. For a prime $\ell\in P$, this is a comparison of $v_\ell(c)$ plus the minimum coordinate valuation of the integer numerator applied to $X$, with the denominator valuation. Use $v_\ell(0)=+\infty$. The denominator valuation is at most $Nb_\ell$ for a test through firing $N$. Thus replacing $v_\ell(c)$ by $\min(v_\ell(c),Nb_\ell)$ leaves every test unchanged. No other primes affect integrality. Induction on the prefix gives the same first legal rule or the same halt for every scale with the same truncated vector. The projective state at a given prefix also does not depend on the scale. Counting truncated vectors proves the bound, with the empty product equal to one.

The [native-axis preparation](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-native-axis-ticks) has $6\cdot 2^n$ different histories of $n+2$ updates for $0<r<1$. The initial distinct ordered pair and the $n$ return or switch decisions uniquely specify the word. The four coordinate rays based at $X$ are distinct by right cancellation. A full projective record including the initial point recovers each increment by subtraction in the Klein group. Any program realizing every such record with a fixed schedule therefore requires $K_N\ge 6\cdot 2^n$.

The firing bound follows from $K_N\le(1+NB)^p$.

The uniform-phase mass of all histories with at most $k$ returns is $\Pr\{\operatorname{Bin}(n,r)\le k\}$ by the successive interval splits. Each occupies one interval. Above $k$, every word interval is at most $r^{k+1}s^{n-k-1}/6$, and at most $K_N$ distinct words are possible.

Adding at most $D$ per interval gives the first inequality. All intervals have length at most $s^n/6$, giving the second.

:::

For $p=0$ there is at most one transcript. In particular no fixed list with only a radial choice at the given ray can replay every such word with a linear firing budget. This concerns a common list. The word-specific prime-tag compiler changes the list. The [fixed signed-axis compiler](appendix-a-ordered-mark-native-optimum.md#ou-ordered-tft-parity) uses a word-dependent quaternion marker product as its initial state, so the initial ray can vary.

Take $N=O(n)$ for a fixed list. When $r\downarrow 0$, $nr\to \lambda>0$ and $D=o(r^p)$, the choice $k=p$ gives

$$
 \limsup R\le \Pr\{\operatorname{Pois}(\lambda)\le p\}.
$$

Indeed $K_N=O(n^p)$ and $\sum_{j=0}^p\binom nj=O(n^p)$ for fixed $p$. The errors are $O(n^pD+n^pr^{p+1})=o(1)$ since $nr$ stays bounded. The binomial law has the indicated Poisson limit. At the longer first-repeat scale $r\downarrow0$, $nr^2\to \lambda>0$ and $D=o(r^{2p})$, the second bound gives $R\to 0$, since $s^n\le e^{-nr}$ decays faster than any fixed power of $r$. For the actual prime-2 phases counted with analytic multiplicity, [the critical-line input and interval estimate](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-native-axis-ticks) supply $D=C/\log T$. The respective conditions are $r_T^p\log T\to \infty$ and $r_T^{2p}\log T\to \infty$. These are upper bounds on exact full-history replay. A program asked only for the repeat time, or given an independent control register, faces a different task.

## One native update per firing

Suppose now that each rule is a positive rational multiple of left multiplication by one coordinate unit $i,j,k$, with a possible overall sign. In lowest terms write the scalar as $b_i'/d_i$ with $\gcd(b_i',d_i)=1$. From now on $P,p,b_\ell$ refer to these reduced denominators. Use one firing for each update and read every projective endpoint. Let $A_N$ count the distinct legal native histories of length $N$ that this list realizes on the common initial ray. Here legality means that consecutive axes differ, and the $N$ updates determine $n=N-2$ binary decisions.

::: {.theorem #thm-ou-ray-direct-count title="Sharp count for direct axis updates" status="written-proof" proof="pf-ou-ray-direct-count" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 2" request="https://github.com/the-omega-institute/trureturing-requests/issues/4828"}

For $N\ge2$ and $p\ge1$,

$$
 A_N\le\prod_{\ell\in P}(1+Nb_\ell)
       -\prod_{\ell\in P}(1+(N-2)b_\ell)
       =O(N^{p-1}).
$$

For $p=0$ no history of length $N\ge2$ is legal. The power $p-1$ is sharp for every $p\ge1$ among fixed lists.
For a fixed list, if $r\downarrow0$, $nr\to\lambda>0$ and $D=o(r^{p-1})$, then

$$
 \limsup R\le\Pr\{\operatorname{Pois}(\lambda)\le p-1\}.
$$

If $nr^2\to\lambda>0$, $r\downarrow0$ and $D=o(r^{2(p-1)})$, then $R\to0$.

:::

::: {.proof #pf-ou-ray-direct-count}

To prove the bound, consider any truncated valuation vector with every coordinate at least $2b_\ell$. For every corresponding input the first rule can fire twice, because its squared denominator divides $c$. The first rule is then selected twice consecutively. Its projective increment repeats, so none of these vectors produces a legal history. There are $1+(N-2)b_\ell$ excluded choices per coordinate in the product. For $p=0$ the same argument applies to every input. This exclusion uses the direct update convention. Several instructions executed between readings need not give a repeated observed axis.

For sharpness, choose $p$ different primes $a,q_1,\ldots,q_{p-1}$, put $m=p-1$, and let $v_h=i$ for odd $h$ and $v_h=k$ for even $h$. For $h=1,\ldots,m$ in increasing order place the following two rules in the list, in the order shown:

$$
 Q\longmapsto \frac{jQ}{a q_h},
 \qquad Q\longmapsto \frac{a v_hQ}{q_h}.
$$

Finish with $Q\mapsto jQ/a$ and $Q\mapsto a v_{m+1}Q$. The list uses exactly $p$ denominator primes. All states are scaled signed coordinate permutations of $X$, so primitivity makes the integer divisibility tests exactly tests on the current scalar.

Start at $c=\prod_{h=1}^m q_h^{2t_h}$ with positive integers $t_h$. When the first remaining counter $q_h$ is present and $a$ absent, the second rule of its pair emits $v_h$ and adds one factor of $a$. The first rule then emits $j$ and removes that factor. Each firing removes one factor of $q_h$. Thus the first $m$ pairs of rules emit successive blocks $(v_h j)^{t_h}$. The final two rules repeat $(v_{m+1}j)$ forever. The last axis of each pair is distinct from the first axis of the next. In the subsequence of odd positions the labels alternate by blocks between $i$ and $k$, so every completed block length can be recovered from the history.

For $m>0$ take $1\le t_h\le\lfloor (N-2)/(2m)\rfloor$. The last block has begun by the observation horizon and all $m$ lengths are visible. This gives at least $\lfloor (N-2)/(2m)\rfloor^m$ histories. For $m=0$ the final two rules give one history at every horizon. As a finite check, with $a=2$ and successive $q_h=3,5,7$ as needed, we enumerated $1\le t_h\le L$ at $N=2(mL+1)$ for $L=3,5,8$ and $p=1,2,3,4$. The numbers of distinct histories were exactly $L^m$ in all twelve cases.

In the direct setting replace $K_N$ in the probability inequalities by the sharper count bound and use $N=n+2$. The factor $6D\sum_{j=0}^k\binom nj$ now has order $O(Dn^{p-1})$ for $k=p-1$, and the remaining two error terms have order $O(n^{p-1}(r^p+D))$.

At the first scale both errors vanish and the binomial law tends to the indicated Poisson law. At the second scale the largest-interval bound gives $O(n^{p-1}(e^{-nr}+D))=o(1)$.

:::

The count is attained using long alternating runs. Attaining the optimal probability requires control over the return positions.

## Exact replay probability with one denominator prime

::: {.theorem #thm-ou-ray-one-prime title="One-prime replay and the cycle orientation" status="written-proof" proof="pf-ou-ray-one-prime" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 3" request="https://github.com/the-omega-institute/trureturing-requests/issues/4829"}

In the direct setting with one denominator prime, the probability bound can be made sharp. For every fixed list there is an integer $h\in\{0,3\}$ and an explicit bound for every $n=N-2\ge2b_\ell$ and $0<r<1/2$,

$$
 \left|R-\frac h6(1-r)^n\right|\le 2b_\ell(r+D).
$$

In particular, as $n\to\infty$, $nr\to\lambda\in[0,\infty)$ and $D\to0$, the largest limit over fixed lists is $\tfrac12 e^{-\lambda}$. The list is fixed throughout this limit. For the prime-2 sample counting analytic multiplicities the discrepancy term is $O(1/\log T)$, so no further rate condition on $r_T$ is needed for this growing-horizon regime.

:::

::: {.proof #pf-ou-ray-one-prime}

Write $\ell$ for the prime, $b=b_\ell$ and $e=v_\ell(c)$. The first two updates rule out $e\ge2b$, so only finitely many initial exponents can contribute. Primitivity and the coordinate permutations imply that the next rule depends only on $e$. A rule with denominator $\ell^d$, $d>0$, sends $e$ to $e-d$ because the reduced numerator is coprime to $\ell$.

If the list has no denominator-one rule, all trajectories halt in finite time. Otherwise let $M$ be the valuation of the numerator of the first such rule and call its axis $v$. Rules after it are never used. If it is first in the list, it fires twice consecutively. In the remaining case let $d_0$ be the least positive denominator exponent among rules preceding it. At $e<d_0$ the selected rule emits $v$ and adds $M$ to $e$. At $e\ge d_0$ the selected rule decreases $e$ by at least $d_0$. Thus every infinite trajectory visits the low interval $0\le e<d_0$ infinitely often.

Consider any infinite history with no return decisions. Its axes are a cyclic permutation of a three-letter cycle, since every next axis is forced by the last two. After an emission by the denominator-one rule the next two axes must both differ from $v$. In particular the next rule must have positive denominator exponent $d$ and leave the new valuation at least $d_0$. For a low input $e$ this forces

$$
 d\le M+e-d_0\le M-1.
$$

The next rule is therefore enabled at every valuation $M+e'$ with $0\le e'<d_0$. If two infinite histories with no returns selected different next rules, the earlier of them would be enabled at the other history's next valuation, contradicting priority. Hence all infinite histories with no returns have the same successor to $v$ and the same cycle orientation. Thus the three possible starting phases give at most three histories. If one exists, starting at the scalar reached after one or two firings gives its other two cyclic shifts on the original ray, because the rule sequence depends only on the scalar valuation. Thus there are either zero or three. This reasoning allows distinct low valuations and does not assume a unique cycle of the valuation dynamics.

The horizon suffices for a finite test. In a legal record of $N$ updates, every valuation just before a pair of consecutive updates is below $2b$. Otherwise the first rule would fire twice from that point. A no-return record with $n\ge2b$ has $N-1\ge2b+1$ such valuations. Two are equal, at times $t_1<t_2$ before the next update, counting time from zero. The next two axes at those times coincide by determinism. In a three-letter cycle this implies $t_2-t_1$ is a multiple of three. The valuation path repeats that segment indefinitely, with the axes repeating in the same orientation. Thus every replayable no-return prefix at this horizon extends to one of the $h$ infinite histories, and every such history supplies its prefix. Each occupies a single interval of length $(1-r)^n/6$ and has probability within $D$ of that length. Every other replayable legal prefix has at least one return, hence interval length at most $r/6$. There are at most $2b$ distinct prefixes altogether. Summing the errors proves the bound. The estimate also applies to a sequence of one-prime lists with $2b_\ell\le n$ and $b_\ell(r+D)\to0$, using the corresponding $h$ for each list.

For any prime $\ell$ the fixed list

$$
 Q\mapsto iQ/\ell^2,\qquad Q\mapsto jQ/\ell,\qquad Q\mapsto \ell^3 kQ
$$

has valuation cycle $0\to3\to1\to0$ with axes $k,i,j$. Starting at any of the three valuations realizes one of the three possible cyclic shifts. Thus $h=3$, attaining the stated limit. The opposite orientation cannot occur for the same list. For a finite check, take one to three distinct positive denominator exponents in $\{1,\ldots,5\}$ in every order, each assigned any of three axes, with numerator one. Append a denominator-one rule with axis $k$ and numerator $\ell^M$, $0\le M\le10$. Testing all $0\le e<2b$ for 24 updates gave zero no-return histories in 19,625 lists and three in 340 lists. The growing-horizon condition matters at $\lambda=0$. For example, at $n=1$ the list $iQ/\ell^4,jQ/\ell^2,iQ/\ell,\ell^3 kQ$ realizes the four all-switch words $kji,ikj,jik,ijk$ and the two single-return words $jkj,iji$. These exhaust the legal outputs by testing $e=0,\ldots,7$. Under uniform phase its probability is $(4(1-r)+2r)/6$, tending to $2/3$ as $r\downarrow0$.

:::

## The exact rare-return optimum for every fixed number of primes

::: {.theorem #thm-ou-ray-rare-returns title="Optimal replay of rare returns" status="written-proof" proof="pf-ou-ray-rare-returns" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 4" request="https://github.com/the-omega-institute/trureturing-requests/issues/4830"}

For any $p\ge2$, a fixed direct-coordinate list with $11p-8$ entries realizes every word with at most $p-1$ returns, with no hidden firings and a common starting ray. The fourteen-rule two-prime construction in the proof below is its final block. The extra primes specify both the time of a return and the phase at which it occurs. Write $\mathcal F_p$ for the class of fixed direct lists with exactly $p$ denominator primes. The sharp limiting probability is

$$
 \max_{\mathcal L\in\mathcal F_p}
 \limsup R
 =e^{-\lambda}\sum_{j=0}^{p-1}\frac{\lambda^j}{j!}
$$

when $n\to\infty$, $nr\to\lambda\in[0,\infty)$ and $n^{p-1}D\to0$. One list attains this as an actual limit for every such sequence, including the prime-2 phase samples when $n^{p-1}=o(\log T)$. For $p=2$ the optimum is $e^{-\lambda}(1+\lambda)$. Theorem 3 gives the one-prime optimum.

:::

::: {.proof #pf-ou-ray-rare-returns}

A fixed fourteen-rule list realizes every native word with at most one return. It is the final block of the construction for arbitrary fixed prime count. We first give its complete priority table and verify the six ways in which it can change orientation.

**Rule convention.** Take distinct primes $a,q$. An entry $(d_1,d_2;v)$ means the rule

$$
 Q\longmapsto \frac{a^{(-d_1)_+}q^{(-d_2)_+}}{a^{(d_1)_+}q^{(d_2)_+}}vQ,
 \qquad v\in\{i,j,k\}.
$$

Here $z_+=\max(z,0)$. For the current valuations $(x,y)$ of the scalar, the test is $x\ge d_1,\ y\ge d_2$, and the output state is $(x-d_1,y-d_2)$ with emitted axis $v$. This follows from primitivity and the signed coordinate permutation. The entries below are in priority order, left to right within each row and then top to bottom:

$$
\begin{array}{lll}
 (15,15;i)&(5,40;j)&(40,5;k)\\
 (-20,40;k)&(40,-20;j)&\\
 (-3,34;i)&(27,0;i)&(1,25;k)\\
 (23,4;j)&(20,8;j)&(6,18;k)\\
 (-3,2;i)&(4,-1;j)&(-1,-1;k)
\end{array}
$$

The first five entries govern the long initial part. The next six join it to one of two cycles of the last three.

**The initial part.** Use phase indices $h=0,1,2$ modulo three and set

$$
 b=(0,20,5),\qquad d=(40,15,40),\qquad z=(34,10,26).
$$

For the first orientation, at $(b_h,L)$ with $L\ge40$ the selected rule emits the $h$th letter of $(k,i,j)$ and moves to $(b_{h+1},L-d_h)$. Indeed for $b_h=0,20,5$ the first enabled entries are respectively the fourth, first and second. At $(L,b_h)$ with $L\ge40$ the respective entries are the fifth, first and third, giving $(j,i,k)$ and moving to $(L-d_h,b_{h+1})$.

For an intended return at update $m+1$ with $2\le m<N$, start with the desired orientation and shift $h$, taking

$$
 L=z_{h+m}+\sum_{t=0}^{m-1}d_{h+t}.
$$

For an all-switch word take $m=N$. The starting spinor is $a^{b_h}q^L$ times the primitive seed for the first orientation and $a^Lq^{b_h}$ times it for the second. Since $d_j+z_{j+1}$ takes the values $50,41,74$, the long coordinate is at least $40$ before every one of the first $m$ updates. Thus these updates follow the prescribed cycle, ending with long coordinate $z_{h+m}$ and short coordinate $b_{h+m}$. When $m=N$ this already proves the claim.

**The change of orientation.** The six possible boundary states and their first enabled entries are given below. The last two axes before the boundary and the next three are listed in chronological order. An entry number is counted from one in the displayed list.

$$
\begin{array}{c|c|c|c|c}
 \text{state}&\text{entry}&\text{next state}&
 \text{last two}&\text{next three}\\ \hline
 (0,34)&6&(3,0)&ij&ikj\\
 (20,10)&10&(0,2)&jk&jik\\
 (5,26)&8&(4,1)&ki&kji\\
 (34,0)&7&(7,0)&ik&ijk\\
 (10,20)&11&(4,2)&kj&kij\\
 (26,5)&9&(3,1)&ji&jki
\end{array}
$$

For each row the first five entries fail because neither coordinate reaches $40$ and the smaller one is below $15$. The six intermediate tests have thresholds $(0,34),(27,0),(1,25),(23,4),(20,8),(6,18)$ in order, yielding the indicated first successes. The last three rules act on the cycles

$$
 (0,2)\xrightarrow{i}(3,0)\xrightarrow{k}(4,1)\xrightarrow{j}(0,2),
 \qquad
 (4,2)\xrightarrow{i}(7,0)\xrightarrow{j}(3,1)\xrightarrow{k}(4,2).
$$

All six cycle states fail the preceding eleven tests. The first letter after the boundary equals the penultimate letter before it, the second is the third axis, and the remaining letters follow the opposite cyclic orientation. This creates exactly the prescribed return and no further one. The six choices of initial orientation and shift exhaust the ordered distinct initial pairs, so these trajectories give all $6(n+1)$ words with at most one return.

For an integer check, use $(a,q)=(2,3),(5,7)$ and $N=2,3,8,16,32,64,128$. Starting at the given powers for every $m$ and shift, test divisibility of the integer numerator by the denominator at each step. All 2,952 executions give their prescribed words. The distinct word counts at those horizons are $6,12,42,90,186,378,762$, respectively. The construction uses no separate direction marker and no intermediate unobserved firings.

**The list.** Use $a,q$ and $p-2$ further distinct primes $q_1,\ldots,q_{p-2}$. Extend the valuation convention by one coordinate for each new prime. Any omitted coordinate has decrement zero. Let $V_0=(k,i,j)$ and $V_1=(j,i,k)$, with subscripts on their letters taken modulo three, starting at zero. Keep $b,d,z$ of the two-prime construction. Index the new blocks by $v=1,\ldots,p-2$ in that order, followed by the fourteen-rule block. Write $u=0$ if the first valuation is the short one and $u=1$ if the second is short. This choice stays fixed throughout an execution. In block $v$ the cyclic orientation for ordinary updates is

$$
 o=u\oplus ((p-1-v)\bmod2),
$$

where $\oplus$ adds bits modulo two. Thus the orientation reverses from one block to the next and the final block has orientation $u$.

Begin block $v$ with the first five entries of the fourteen-rule list, adding decrement $7$ on $q_v$ to each. Exchange the output axes $j,k$ when $p-1-v$ is odd. In the ordinary part, a short valuation $b_h$ and a long valuation at least $d_h$ then give the letter $V_o[h]$, advance the short valuation to $b_{h+1}$ and subtract $d_h$ from the long one. The current $q_v$ valuation falls by seven.

Append six exit rules in decreasing order of the index $r'=3u+h+1$, for $u=0,1$ and $h=0,1,2$. In the rule with this index compute $o$ as above and let $g$ be the unique phase with

$$
 V_{1-o}[g]=V_o[h].
$$

Emit $V_o[h+1]$, decrement the short coordinate designated by $u$ by $b_h-b_g$, leave the other of the first two coordinates alone, and decrement the $q_v$ valuation by $r'$. These are fixed entries. With $q_v$ valuation exactly $r'$ and the short coordinate at $b_h$, the five ordinary entries fail, higher-index exits fail and the specified exit succeeds. The new short coordinate is $b_g$ and the $q_v$ valuation is zero. A block with zero $q_v$ valuation cannot fire. Each additional block has eleven entries, and the list uses exactly $p$ denominator primes.

**Programming the initial scale.** Take a desired word with $k'$ returns, $0\le k'\le p-1$, and let $l=\min(k',p-2)$. Use the last $l$ new blocks, setting earlier prime valuations to zero. Choose $u$ so that the first active orientation is the desired initial orientation, namely $u$ is that orientation plus $l$ modulo two. Choose $h$ to give the initial ordered pair in the corresponding cycle, and start the short coordinate at $b_h$.

For each of the first $l$ returns let $m$ count the ordinary updates before that return since the preceding exit, or since the start for the first one. Advance the phase by $m$ to $h'$ modulo three. The initial $q_v$ valuation for this block is

$$
 7m+3u+h'+1 .
$$

No earlier block changes it. The first $m$ firings are ordinary, and the next one takes the indicated exit. The last two axes before the exit are $V_o[h'+1],V_o[h'+2]$, so the exit repeats the former, as required. The following phase $g$ has $V_{1-o}[g]=V_o[h']$. In that reversed cycle the two preceding letters are $V_o[h'+2],V_o[h'+1]$, exactly the last two now emitted. This proves the induction even for consecutive returns, when $m=0$ in a later block.

In the final block there is at most one return left. If present, let $m$ count the ordinary updates until that return. Otherwise let $m$ count the remaining updates through the horizon. For its starting phase $h$ take the required long valuation

$$
 L_{\rm final}=z_{h+m}+\sum_{t=0}^{m-1}d_{h+t}.
$$

The initial long valuation of the entire list is $L_{\rm final}$ plus the sum of all ordinary long-coordinate decrements in earlier blocks. Exits do not change this coordinate. This prescription is determined by the word before execution, since all phases and block lengths were specified above. At every ordinary update the long coordinate is at least the current $d_h$, because it equals the sum of all remaining ordinary decrements plus the final boundary value. For a short coordinate $20$ the first rule fires at long coordinate at least $15$. For short coordinate $0$ or $5$ the threshold is $40$. In all three cases the priority check in the two-prime proof applies, with the revised output axis.

The final block uses the same boundary table as before. If it starts with a return or has one ordinary update before a return, the preceding pair is supplied by the preceding block, whose exit preserved the phase invariant just proved. If all updates have already been emitted, no further action is read. Thus any word with at most $p-1$ returns is realized by taking the scalar to be the product of the selected prime powers. The list is independent of the word, the horizon and the phase law.

**Optimality.** The guaranteed set of words with at most $p-1$ returns consists of $6\sum_{j=0}^{p-1}\binom nj$ word intervals, with binomial total mass $\Pr\{\operatorname{Bin}(n,r)\le p-1\}$ for uniform phase. Their total mass differs by at most $6D\sum_{j=0}^{p-1}\binom nj=O(n^{p-1}D)$ for any admissible law. For any fixed direct list, the extra probability above this set is bounded by $O(n^{p-1}(r^p+D))$ from the direct-update count, since the first excluded return count is $p$. Both errors tend to zero. The binomial limit proves the formula, with the same conclusion at $\lambda=0$ by the vanishing expected return count.

For a finite check take the first $p$ primes, $p=2,\ldots,6$, and $N=2,3,7,10$. Enumerating all ordered initial pairs and every subset of at most $p-1$ return positions, integer divisibility tests reproduced all 3,882 prescribed words. At $p=6$, $N=10$, this includes 1,314 distinct histories. At $p=n+1$ for $n\ge1$ the construction covers all histories of that horizon, although the prime count then varies with the horizon. The two main valuations have size at most $40N+34$ and $20$ in one order or the other. Each other valuation is at most $7N+6$. Thus for fixed $p$ the required radial lift has $O(N)$ binary digits, and the list has $11p-8$ entries with valuation decrements bounded in magnitude by $40$ independently of $p$.

:::

## The exact guarantee at critical phase resolution

::: {.theorem #thm-ou-ray-critical-resolution title="Sharp replay guarantee at critical discrepancy" status="written-proof" proof="pf-ou-ray-critical-resolution" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 5" request="https://github.com/the-omega-institute/trureturing-requests/issues/4831"}

For fixed $p\ge2$ let $k=p-1$, and now suppose

$$
 r\downarrow0,\quad nr\to\lambda\in(0,\infty),\quad
 D/r^k\to \rho\in[0,\infty).
$$

The phase budget at this resolution can remove a nonvanishing part of the probability at exactly $k$ returns. The sharp guaranteed replay probability is

$$
 G_k(\lambda,\rho)=
 e^{-\lambda}\sum_{j=0}^{k-1}\frac{\lambda^j}{j!}
 +\frac{\lambda^k}{k!}(e^{-\lambda}-6\rho)_+ .
$$

More precisely, the fixed list above has $\liminf R\ge G_k(\lambda,\rho)$ for every sequence of phase laws with the stated discrepancies. There is a single sequence of absolutely continuous phase laws, independent of the choice of fixed list, for which every such list has $\limsup R\le G_k(\lambda,\rho)$. Thus the list attains the optimum in the worst case. The same lower guarantee holds for the actual phase sample when its discrepancy bound has the indicated scale. Sharpness here is over abstract phase laws.

:::

::: {.proof #pf-ou-ray-critical-resolution}

**Lower bound.** All words with at most $k$ returns are replayable for the constructed list. Each decision word with $j$ returns has an interval of length $l_j=r^j s^{n-j}/6$, with $s=1-r$. There are $6\binom nj$ such intervals. For any allowed law the mass of each is at least $(l_j-D)_+$. Consequently

$$
 R\ge 6\sum_{j=0}^k\binom nj(l_j-D)_+ .
$$

For each fixed $j<k$, $D/r^j\to0$ whereas $l_j/r^j\to e^{-\lambda}/6$. For $j=k$ the subtraction survives at the indicated strength. Using $\binom njr^j\to\lambda^j/j!$ yields $G_k$.

**A common adverse phase law.** Enumerate the fixed direct lists with exactly $p$ denominator primes, which form a countable set. Each list has at most $C_i n^k$ replayable length-$N$ words for a finite constant $C_i$ independent of $n\ge1$. Increase these constants to at least one. For each $n$ take the first $b_n$ lists, where $b_n$ is the largest integer with $\sum_{i=1}^{b_n}C_i\le n$, allowing zero. Then $b_n\to\infty$, and the union of their replayable words has size at most $n^{k+1}$.

Group the intervals with exactly $k$ returns by stopping each decision word at its $k$th return. These stopping prefixes are disjoint, including their initial cells, and each contains precisely one word with exactly $k$ returns, obtained by using only switches afterward. If the remaining length $t$ is at least $t_n=\lceil(k+2)\log_2(n+1)\rceil$, the prefix has $2^t>n^{k+1}$ descendant words. At least one of them is outside the union of the first $b_n$ lists. If the all-switch continuation itself is outside that union, leave this prefix unchanged. Otherwise remove mass $\min(D,l_k)$ uniformly from the all-switch continuation and distribute that mass uniformly on one descendant outside the union. Its length is positive. Leave every short prefix and the rest of the circle unchanged.

The resulting law is nonnegative and absolutely continuous. Inside each modified prefix its cumulative excess over uniform length starts and ends at zero and lies in $[0,D]$: the all-switch continuation is the last descendant, so the deposit precedes the removal. The same bound holds on the whole circle, and differences of cumulative excesses give error at most $D$ on every circular interval, including across zero.

For any fixed list, eventually included, all words with fewer than $k$ returns retain their uniform mass. At exactly $k$ returns, all its replayable long-prefix intervals have mass $(l_k-D)_+$. The number of short-prefix intervals is at most $6t_n\binom n{k-1}$ since the last return is among the final $t_n$ decisions. Their total unmodified mass is $O(t_n n^{k-1}r^k)=o(1)$. No additional mass was placed on any replayable interval for this list. Above $k$ returns it captures at most $C_i n^k l_{k+1}=O(n^k r^{k+1})=o(1)$ because $r<1/2$ eventually. Thus its upper limit is at most $G_k$. For the attaining list the lower and upper limits agree. When $6\rho\ge e^{-\lambda}$ the entire contribution at exactly $k$ returns can disappear in the limit. At $\rho=0$ this agrees with the earlier sharp probability.

:::
