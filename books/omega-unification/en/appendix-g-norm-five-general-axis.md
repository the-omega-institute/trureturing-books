# General axes and norm-five Hopf collisions {#ou-general-axis-norm-five}

When does one directed reading first hide distinct norm-five words? The [coordinate-axis tail classification](appendix-g-finite-clock-calibration.md#ou-norm-five-hopf-word-fibers) answers this for the $i$ axis. For a primitive integral axis, its squared length determines whether the stabilizer is trivial, the shortest positive stabilizing length, and the number of collisions at each fixed depth. The vector itself enters the construction of the stabilizing word. The arithmetic quantity governing word length is a prime-ideal period with a condition modulo two; the ordinary ideal class order can be too small by a factor of two.

`MODEL` Fix a nonzero primitive vector $v=(v_1,v_2,v_3)\in\mathbb Z^3$, also written as the pure quaternion $v_1i+v_2j+v_3k$. The alphabet is

$$
\mathcal B=\{1\pm2i,1\pm2j,1\pm2k\}.
$$

A reduced word $A=b_1\cdots b_n$ has no adjacent conjugate letters, norm $N(A)=A\bar A=5^n$, and reading

$$
H_v(A)=\frac{Av\bar A}{5^n}.
$$

This is a directed vector of length $|v|$; division by the known $|v|$ gives a unit direction. The rightmost factor acts first. Write $\Gamma$ for the group of these rotations and $K_v$ for its subgroup fixing $v$. The classification and proofs below are `ARGUED`; finite integer checks are `CERT`. The general-axis classification is not asserted to be Lean verified.

## Collision depths from the squared axis length {#ou-general-axis-classification}

`ARGUED` Write $D=|v|^2=5^eD'$, where $e\ge0$ and $5\nmid D'$. Then

$$
K_v\ne\{1\}
\quad\Longleftrightarrow\quad
e=2h\ \text{is even and }-D'\text{ is a nonzero square modulo five}.
$$

If the condition fails, distinct words have distinct direction readings, even when their lengths differ. If it holds, $K_v$ is infinite cyclic. Put $\tau=\sqrt{-D'}$ and $\mathcal O=\mathbb Z[\tau]$, and choose one split prime ideal $\mathfrak p$ above five. Define

$$
m=\min\{r\ge1:\mathfrak p^r=(\alpha),\quad
\alpha\in\mathcal O,\quad\alpha\equiv1\pmod{2\mathcal O}\}.
$$

This minimum exists and is unchanged on replacing $\mathfrak p$ by its conjugate. For $\alpha=s'+t\tau$, the integer $s'$ is odd, $t$ is nonzero and even, and $5\nmid s't$. A primitive integral spinor for a shortest nonidentity stabilizing rotation is

$$
Q=5^h s'+tv,\qquad N(Q)=5^{2h+m}.
$$

Its rotation $g$ generates $K_v$. For every integer $k\ge1$, the reduced lengths of $g^{\pm k}$ are exactly $2h+km$, and these are all nonidentity stabilizing rotations. In a cyclically reduced free-group normal form

$$
g=u w u^{-1},\qquad c=|u|,\qquad \ell=|w|,
$$

where $w$ is nonempty and cyclically reduced, the exact arithmetic bridge is $c=h$ and $\ell=m$.

For each $n\ge1$, let $M_n=6\cdot5^{n-1}$ and put

$$
a_0=1,\qquad a_d=4\cdot5^{d-1}\ (d\ge1),\qquad
C_n=\sum_{\substack{1\le j\le n-h\\m\mid2j}}a_{n-h-j}.
$$

An empty sum is zero. Every direction fiber at fixed depth $n$ has at most two words. The numbers of double fibers, singleton fibers, and distinct directions are respectively $C_n$, $M_n-2C_n$, and $M_n-C_n$. The first **equal-depth** collision occurs at

$$
n_{\mathrm{first}}=h+\frac{m}{\gcd(m,2)}.
$$

Depth zero contains just the empty word. For a trivial stabilizer, take $C_n=0$ at every depth. Under a uniform word prior, the optimal success probability from the direction alone is $1-C_n/M_n$, the exact error probability is $C_n/M_n$, and the probability of entering a double fiber is $2C_n/M_n$.

The proof answers three questions in order: why spinors with the prescribed parity correspond exactly to reduced words; why ideal powers with the condition modulo two exhaust the stabilizing spinors; and why their word lengths give these counts.

## Six kernels modulo five and complete right factorization {#ou-general-axis-six-kernels}

`ARGUED` Over $\mathbb F_5$, use

$$
i\longmapsto\begin{pmatrix}2&0\\0&-2\end{pmatrix},\qquad
j\longmapsto\begin{pmatrix}0&1\\-1&0\end{pmatrix},\qquad k\longmapsto ij.
$$

These matrices satisfy the quaternion relations, and the images of $1,i,j,k$ are linearly independent. They therefore identify the quaternion algebra with $M_2(\mathbb F_5)$, with determinant equal to quaternion norm. Each letter has rank one. The difference of distinct letters has norm $8$ or $16$, invertible modulo five, so they cannot have the same kernel. Their six kernels exhaust the six lines of $\mathbb P^1(\mathbb F_5)$.

For each letter $b$, the identity $b\bar b=5$ gives $\operatorname{im}(b)=\ker(\bar b)$. A product of two letter matrices is zero precisely when the letters are conjugate. Rank-one matrix multiplication now shows that every nonempty reduced product is nonzero modulo five; its image is the image of its first letter and its kernel is the kernel of its last letter. Thus reduced words are primitive modulo five, and that kernel uniquely determines the last letter.

Conversely, let $q$ be an integral quaternion with odd scalar coordinate, even vector coordinates, $N(q)=5^L$ for $L>0$, and $q\not\equiv0\pmod5$. Its matrix modulo five has rank one, so there is a unique letter $b$ with $\ker(q)=\ker(b)$. Since $\operatorname{im}(\bar b)=\ker(b)$,

$$
q'=\frac{q\bar b}{5}\in\mathbb Z^4,\qquad
q=q'b,\qquad N(q')=5^{L-1}.
$$

Modulo two, $5\equiv1$ and $b\equiv1$, so $q'$ again has odd scalar and even vector coordinates. If all its coordinates were divisible by five, the same would hold for $q=q'b$, a contradiction. Its norm is a power of five, excluding any other common prime factor, so primitivity persists.

Exactly $L$ divisions reach a norm-one endpoint of the same parity, necessarily $\pm1$, giving $q=\pm b_1\cdots b_L$. Adjacent letters cannot be conjugate, as that would make the spinor at that stage divisible by five. Each last letter is unique, so the factorization is unique, with only the total spin sign invisible to rotations.

Finally, no nonempty reduced word represents the identity rotation: an integral scalar of norm $5^L$ would require even $L$ and scalar $\pm5^{L/2}$, contradicting primitivity modulo five. Primitive integral spinors for the same rotation differ only by sign. Applying this to the reduced relative word proves that $\Gamma$ is free on the three generators. In particular, the norm exponent of every spinor with the stated norm, parity, and primitivity is its word length.

### Exact common denominators and the minimum half-step count {#ou-norm-five-exact-denominator}

`ARGUED` For every nonempty reduced $n$-word, the rotation matrix $R_A$ has least positive integer common denominator exactly $5^n$. This is also the least positive integer common scale making the outputs of all three coordinate seeds $i,j,k$ integral. Among normalized actions over the [half-step alphabets](appendix-a-arc-body-transport.md#ou-body-acute-dense-extension), the minimum number of occurrences of $E$ realizing this operator in $\mathcal A_{65}$ is exactly $n$; in $\mathcal A_{66}$ the minimum total number of $E,E^{-1}$ occurrences is also $n$.

Write $A=s+xi+yj+zk$ and $N=5^n$. Expanding $R_A$ gives an integer matrix divided by $N$, with three diagonal numerators

$$
2(s^2+x^2)-N,\qquad 2(s^2+y^2)-N,\qquad 2(s^2+z^2)-N.
$$

If all vanish modulo five, then $x^2=y^2=z^2=-s^2$, and the norm identity gives $-2s^2=0$. All four coordinates would vanish modulo five, contradicting the primitivity from the six-kernel factorization. Thus at least one diagonal numerator is coprime to five and has reduced denominator $5^n$; all entries have denominators dividing $5^n$. This proves both common-denominator and common-scale claims. A single axis can require much less: $(1+2i)^n$ fixes $i$ for every $n\ge1$, whereas $R_{1+2i}j=(-3j+4k)/5$. The lower bound concerns the operator and a uniform scale.

Every native bilateral gate has its four-dimensional matrix entries in $\mathbb Z[1/2]$, while the entries of $E^{\pm1}$ have denominators dividing five. Any word with $r$ half-step occurrences therefore has entries in $5^{-r}\mathbb Z[1/2]$, including words with intermediate nondiagonal bilateral gates. Comparing the diagonal entries on the three imaginary axes gives $r\ge n$.

The bound is attained with 65 addresses. For a unit quaternion $u$ put $D_u(Z)=uZ\bar u$, and set $s_0=(1+i+j+k)/2$, $C=D_{s_0}$, $I_i=D_i$, and $J=D_j$. Each of $s_0,\bar s_0i,\bar s_0j$ has scalar coordinate $1/2$ and vector coordinates $\pm1/2$, so its $D_u$ is a native diagonal gate, and $I_i=CD_{\bar s_0i}$, $J=CD_{\bar s_0j}$. Conjugation preserves the eight trigram letters, so these gates also have native inverses. Put $T=I_iE$. Then

$$
T=\operatorname{Ad}_{(-1+2i)/\sqrt5}=R_{1-2i},\qquad
R_{1-2e_r}=C^rTC^{-r},\qquad R_{1+2e_r}=C^rJTJ^{-1}C^{-r},\quad
(e_0,e_1,e_2)=(i,j,k).
$$

Here $J$ sends $i$ to $-i$, and $C$ cycles $i,j,k$. Each of the six expressions uses one $E$ and a bounded number of native gates. Substitution letter by letter gives an exact operator word with $n$ occurrences of $E$, proving optimality with the lower bound. The [ordered integer macros](#ou-norm-five-ordered-macros) give a separate finite rule-list execution. The physical clock's acute guards and durations, and the zero sampler's probability laws, retain their respective model hypotheses.

`CERT` Exact integer controls covered all $6\sum_{r=0}^6 5^r=117\,186$ nonempty reduced words at depths $1$–$7$, and $3\cdot6\sum_{r=0}^4 5^r=14\,058$ complete tagged executions on the three coordinate seeds at depths $1$–$5$. To reproduce, extend words recursively over the six letters, excluding adjacent conjugates, compute the three diagonal numerators, and check that their joint greatest common divisor with $5^n$ is one. For each shorter word and seed, execute the linked rules from the initial state, testing every rule at each step: the enabled index must be exactly the current step, the terminal state must enable none, and the output divided by $5^n$ must equal the seed reading under $R_A$. These finite controls support the all-depth proofs above.

### Finite ordered macros for norm-five words {#ou-norm-five-ordered-macros}

`ARGUED` For $n\ge1$, prescribe the application sequence $b_0,\ldots,b_{n-1}$ of norm-five letters, so the quaternion product is $A=b_{n-1}\cdots b_0$, with the rightmost factor acting first. Put $B_j(Y)=b_jY\bar b_j$. In coordinates $1,i,j,k$, the numerator matrix for $b=1+2i$ is $\operatorname{diag}(5,5,\bigl(\begin{smallmatrix}-3&-4\\4&-3\end{smallmatrix}\bigr))$; the others follow by changing axes and signs. All are integer matrices with $\det B_j=5^4$. Let $p_0,\ldots,p_{n-1}$ be the first $n$ distinct primes other than five, and set $p_n=1$. For any nonzero primitive seed $x\in\mathbb Z^4$, start at $Q_0=p_0 5^n x$ and list the rules $F_j(Q)=p_{j+1}B_jQ/(5p_j)$ in order $j=0,\ldots,n-1$. A rule is enabled exactly when all four output coordinates are integral; each step selects the first enabled rule from the start of the list.

The data are $x_0=5^nx$ and $x_i=5^{n-i}B_{i-1}\cdots B_0x$ for $1\le i\le n$, with states $Q_i=p_ix_i$. These data are integral and $F_i(Q_i)=Q_{i+1}$. Modulo any tag prime, $5$ is a unit and every $B_j$ is invertible. Primitivity makes the seed nonzero modulo that prime, so every $x_i$ remains nonzero. If $j\ne i$, neither $p_i$ nor $p_{j+1}$ is divisible by $p_j$, and $B_jx_i\not\equiv0\pmod{p_j}$. Some numerator coordinate of the wrong rule therefore fails divisibility by its denominator's $p_j$. Exactly rule $i$ is enabled at each nonterminal state. At $Q_n=x_n$ the same argument excludes every $j<n$, forcing a halt. The output satisfies $Q_n/5^n=Ax\bar A/5^n=R_Ax$. For a reduced word, the [common-denominator proof](#ou-norm-five-exact-denominator) also makes the initial data scale $5^n$ optimal uniformly over the three imaginary coordinate seeds; tags are additional.

The largest of the first $n$ non-five primes is $O(n\log(n+2))$. Each rule stores one fixed letter and two tags of $O(\log(n+2))$ bits, giving $O(n\log(n+2))$ bits for the complete rule list. The initial radial scale $p_0 5^n$ has $O(n)$ bits. This uses a growing list of distinct primes to shorten rule storage; the [four-prime compiler](appendix-a-arc-body-transport.md#ou-short-waist-native-replay) keeps fixed guard primes and handles general divisors. The macros compute the prescribed normalized operator; the linked proof gives its native half-step realization. The physical clock additionally requires its [acute guards and durations](appendix-a-arc-body-transport.md#ou-body-acute-dense-extension), and zero sampling requires the [specified probability laws](#ou-general-axis-guard-and-landau).

### A fixed six-rule bilateral program {#ou-norm-five-fixed-bilateral}

`MODEL` Can the [finite ordered macros](#ou-norm-five-ordered-macros) be replaced by one fixed list that reads every finite word? As in the [binary fixed bilateral program](appendix-a-ordered-mark-native-optimum.md#ou-ordered-fixed-fractran), use a bilateral $\Omega$-FRACTRAN extension on integer quaternions: a rule fires only when its denominator divides every coordinate of its numerator, and execution restarts at the beginning of the list after each firing. Let $N(q)=q\bar q$ and order the alphabet as

$$
\mathcal B=(1+2i,1-2i,1+2j,1-2j,1+2k,1-2k).
$$

The following fixed markers $X_b$, in coordinates $(s,x,y,z)$, all have norm seven. The last two columns describe their matrices modulo seven, with $L_t=\operatorname{span}(1,t)$ and $L_\infty=\operatorname{span}(0,1)$.

| $b$ | $X_b$ | $\ker X_b$ | $\operatorname{im}X_b$ |
| :--- | :--- | :--- | :--- |
| $1+2i$ | $(2,-1,-1,-1)$ | $L_2$ | $L_0$ |
| $1-2i$ | $(1,2,-1,1)$ | $L_3$ | $L_0$ |
| $1+2j$ | $(2,-1,-1,1)$ | $L_4$ | $L_1$ |
| $1-2j$ | $(1,2,1,1)$ | $L_5$ | $L_1$ |
| $1+2k$ | $(1,1,2,-1)$ | $L_6$ | $L_0$ |
| $1-2k$ | $(1,-1,2,-1)$ | $L_\infty$ | $L_1$ |

Use exactly six rules, in this order:

$$
F_b(Q)=\frac{bQ\bar X_b}{7}.
$$

For an arbitrary word $b_0\cdots b_{n-1}$, including the empty word and adjacent conjugates, choose an integer seed $x$ with $7\nmid N(x)$ and set

$$
\begin{aligned}
P_0&=1,&P_{k+1}&=b_kP_k,\\
S_n&=1,&S_k&=\bar b_k S_{k+1}X_{b_k},\\
Q_0&=xS_0,&Q_k&=P_kx\bar P_kS_k.
\end{aligned}
$$

`ARGUED` The program executes exactly the prescribed $n$ letters and then halts, with

$$
Q_n=P_nx\bar P_n,\qquad \frac{Q_n}{5^n}=R_{P_n}x.
$$

Here is the full divisibility argument. Over $\mathbb F_7$, put

$$
i=\begin{pmatrix}0&1\\-1&0\end{pmatrix},\qquad
j=\begin{pmatrix}2&3\\3&-2\end{pmatrix},\qquad k=ij.
$$

They satisfy the quaternion relations and give

$$
s+xi+yj+zk\longmapsto
\begin{pmatrix}s+2y+3z&x+3y-2z\\-x+3y-2z&s-2y-3z\end{pmatrix}.
$$

This is an algebra isomorphism: for matrix entries $a,b,c,d$, recover $s=(a+d)/2$, $x=(b-c)/2$, then $u=(a-d)/2$, $v=(b+c)/2$ give $y=(2u+3v)/13$, $z=(3u-2v)/13$. Both denominators are units modulo seven. The determinant is $s^2+x^2+y^2+z^2$, and conjugation is the adjugate. Substitution gives the marker table. Each marker is nonzero of rank one, and $\operatorname{im}(\bar X_b)=\ker X_b$ by $X_b\bar X_b=7$.

Backward induction shows that, for $k<n$, $S_k$ is nonzero of rank one with kernel $\ker X_{b_k}$. At the last letter this follows from invertibility of $\bar b_{n-1}$, whose determinant is five. At an earlier letter, $\operatorname{im}X_{b_k}$ is $L_0$ or $L_1$, so it intersects $\ker S_{k+1}$ only at zero. Thus $S_{k+1}X_{b_k}$ is nonzero of rank one with the same kernel as its rightmost factor; invertible left multiplication by $\bar b_k$ preserves that kernel. Since $P_k,x,\bar P_k$ are all invertible modulo seven, $Q_k$ has that same kernel. The guard for $b$ is equivalent to $Q_k\bar X_b=0$, because $b$ is invertible. This holds exactly when $\ker Q_k=\operatorname{im}\bar X_b=\ker X_b$, so exactly $b_k$ is enabled.

Over the integers, the enabled step cancels exactly:

$$
\begin{aligned}
F_{b_k}(Q_k)
&=\frac{b_kP_kx\bar P_k\bar b_kS_{k+1}X_{b_k}\bar X_{b_k}}7\\
&=P_{k+1}x\bar P_{k+1}S_{k+1}=Q_{k+1}.
\end{aligned}
$$

At $k=n$, $Q_n$ is invertible modulo seven, so it cannot annihilate any nonzero $\bar X_b$; all rules fail. This also proves the empty-word case, where $Q_0=x$. The rule denominators really are seven: the numerator on $1$ has norm $N(b\bar X_b)=35$, so its coordinates cannot all be divisible by seven. The factor $5^n$ appears in the terminal readout.

The exact norms and storage bound are

$$
N(Q_k)=25^k35^{n-k}N(x),\qquad 0\le k\le n.
$$

For fixed admissible $x$, the four signed input coordinates therefore require $\Theta(n)$ bits as $n$ grows, while the six-rule list stays fixed. The encoding of words is injective for that seed: identical inputs would have the same unique full transcript and halt time, hence the same word, even when their normalized outputs coincide.

**A global bound and the seed boundary.** From any nonzero integer state, every firing satisfies

$$
N(F_b(Q))=\frac57N(Q),\qquad
v_7(N(F_b(Q)))=v_7(N(Q))-1.
$$

Thus every run halts within $v_7(N(Q))$ steps, regardless of rule choices, with equality on the encodings above. Zero is fixed by every rule. Primitivity modulo seven, meaning $Q\not\equiv0\pmod7$, is preserved by a firing because

$$
5Q=\bar b F_b(Q)X_b.
$$

At a primitive state, rank two enables no rule; rank one has a single kernel line, so the six distinct marker kernels enable at most one rule. The stronger initial condition $7\nmid N(x)$ ensures the prescribed transcript. For example, $x=-3i+j+2k$ has norm $14$; the one-letter input for $b_0=1+2i$ is $Q_0=-14+7i-7j+14k$, and all six guards are enabled.

**The marker-prime restriction.** In a split rank-one construction with six distinct marker kernels and the same nonzero-suffix induction for all words, every marker image must avoid all six kernels. Indeed, if $\operatorname{im}X_a=\ker X_c$, the length-two ordering $a,c$ gives $S_0=\bar a\bar cX_cX_a=0$ modulo the marker prime. Consequently $\mathbb P^1(\mathbb F_p)$ needs at least seven lines: $p+1\ge7$. Among odd primes this excludes three and five, and seven attains the bound here. This is an optimum within this rank-one marker scheme.

**From two observed columns to execution.** For known reduced depth $n\ge1$, retain exactly the registered directed $i,j$ columns and joint Euclidean noise model of the [two-column spacing section](#ou-general-axis-two-column-spacing). If $\epsilon_2<\Delta_2/2$, decode the unique reduced word, recover its chronological transcript, and then encode and execute it for any admissible seed. At equality a closest pair shares a midpoint report, obstructing universal transcript recovery: distinct words have distinct encoded inputs for a fixed seed, even if that seed happens to give equal normalized readings. With exact columns, their cross product supplies the third column; the [exact common denominator](#ou-norm-five-exact-denominator) $5^n$ determines reduced depth, and the [six-kernel factorization](#ou-general-axis-six-kernels) recovers letters chronologically from the right of $P_n=b_{n-1}\cdots b_0$. Unreduced words remain valid computational inputs, but their observed endpoints determine only their reduced words: for distinct choices of $b,c$, the two-letter transcripts $b,\bar b$ and $c,\bar c$ both give the identity rotation. The [fixed-setting zero sampler](#ou-general-axis-guard-and-landau) retains its own probability law and fixed-parameter RH argument.

`CERT` Exact integer controls covered all $\sum_{r=0}^6 6^r=55\,987$ words of lengths zero through six, without removing conjugate neighbors, with seeds $1,i,j,k,1-i+2j$: $279\,935$ executed sequences. They checked unique dispatch at every nonterminal state, the displayed norms, exact output, and terminal failure of all six guards. A further $6\,560$ nonzero states in $[-4,4]^4$ checked the global halting bound and preservation of primitivity; the explicit inadmissible-seed boundary also passed. To reproduce the numerics directly, use integer quaternion multiplication $(s,u)(t,v)=(st-u\cdot v,sv+tu+u\times v)$, build $S_k$ backwards, and at each state test all six numerators coordinate by coordinate modulo seven before dividing. Check the norm formula at every prefix and compare the final state with $P_nx\bar P_n$. For the grid, repeatedly select the first enabled rule, checking $7N(Q')=5N(Q)$, the initial valuation bound, and primitivity whenever the input is nonzero modulo seven. Substitution into the displayed matrix map checks each table kernel and image. The preceding arguments establish the claims for every word and nonzero state in their stated domains.

### Exact spacing when both columns have error {#ou-general-axis-two-column-spacing}

`MODEL` Fix known depth $n\ge1$ and the native labeled directed orthogonal unit axes $i,j$, with normal $k$. Write $R_Ax=Ax\bar A/5^n$ and observe the two columns $F(A)=(R_Ai,R_Aj)$. A report $Z\in\mathbb R^6$ satisfies one joint bound $\|Z-F(A)\|_2\le\epsilon_2$; both columns may be perturbed. The cross product of the exact columns supplies the third, so the pair determines $R_A$ and, by freeness, the word $A$.

`ARGUED` Put $X=5^n$ and define

$$
\begin{aligned}
H_*&=\begin{cases}
X-1,&X-1\notin\{4^a(8b+7):a,b\in\mathbb Z_{\ge0}\},\\
2(X-2),&\text{otherwise},
\end{cases}\\
s_*&=\sqrt{X^2-4H_*},\\
\mu_*&=\min\{|z_3|:z\in\mathbb Z^3,\ z_1^2+z_2^2+z_3^2=H_*\}.
\end{aligned}
$$

Among the $M_n$ words of equal depth, the minimum principal rotation angle, full three-column Frobenius distance, and raw two-column Euclidean distance between distinct words are respectively

$$
\begin{aligned}
\theta_{\min}&=2\arccos(s_*/X),\\
\Delta_{\rm frame}&=\frac{4\sqrt{2H_*}}X,\\
\Delta_2&=\frac{4\sqrt{H_*+\mu_*^2}}X.
\end{aligned}
$$

Thus every word can be decoded with zero error on its closed error ball if and only if $\epsilon_2<\Delta_2/2$. Nearest-center decoding proves sufficiency. A minimizing pair shares its midpoint report at equality, proving necessity including the boundary. Reports lie in the ambient space and need not remain orthonormal unit columns.

**Derivation of the spacing.** Reducing the relative word of two length-$n$ words gives a nonzero length $2r$, where $1\le r\le n$: each inverse cancellation removes two letters. Conversely, split any reduced length-$2r$ word at its midpoint as $UV$. It is the relative word of $U^{-1},V$, both of length $r$. A common reduced left prefix of length $n-r$, avoiding the two forbidden first letters, extends them to depth $n$. All these even lengths must therefore be compared.

By the factorization above, choose the total sign so the primitive relative spinor is $q=s+2(z_1i+z_2j+z_3k)$, with $s>0$ odd and

$$
s^2+4H=5^{2r},\qquad H=|z|^2>0.
$$

For any unit vector $e$, expanding quaternion conjugation gives

$$
\|R_qe-e\|^2=\frac{16\bigl(H-(z\cdot e)^2\bigr)}{5^{2r}},
\qquad R_qe=\frac{qe\bar q}{5^{2r}}.
$$

The relative unit spinor has scalar $s/5^r=\cos(\theta/2)$. Summing the chord identity over all three axes or the first two gives

$$
\begin{aligned}
\theta(q)&=2\arccos(s/5^r),\\
\|R_A-R_B\|_{\rm F}^2&=\frac{32H}{5^{2r}},\\
\|F(A)-F(B)\|_2^2&=\frac{16(H+z_3^2)}{5^{2r}}.
\end{aligned}
$$

At the top level $r=n$, the largest candidate scalar is $X-2$, giving $H=X-1$. Legendre's three-square theorem says that a positive integer is a sum of three integer squares exactly when it is not $4^a(8b+7)$. See Aka, Einsiedler, and Shapira, [§1, the primitive three-square criterion](https://arxiv.org/pdf/1411.1272v2#page=3): whenever four divides a sum of three squares all coordinates are even, so repeatedly dividing by four gives the usual criterion used here. If the first candidate is excluded, the next scalar $X-4$ gives $H=2(X-2)\equiv6\pmod8$, always representable. Both scalars are nonzero modulo five, making the spinors primitive modulo five; factorization therefore supplies actual words. Thus $s_*=X-2$ or $X-4$ is the largest permitted scalar at the top level.

For the raw pair we must also minimize the normal cost $z_3^2$. Scan $u=0,1,\ldots,\lfloor\sqrt{H_*}\rfloor$: the first $u$ for which $H_*-u^2$ is a sum of two squares is $\mu_*$. This can be tested by checking whether $H_*-u^2-a^2$ is a nonnegative integer square for each possible $a$. This retains the fixed native normal $k$. Permuting any representation puts a coordinate of square at most $H_*/3$ on that normal, so the optimal pair cost is at most $4H_*/3$. When the first shell is permitted, the next scalar costs at least $2(X-2)$, and

$$
\frac43(X-1)<2(X-2)\qquad(X\ge5).
$$

When the first shell is exceptional, $n\ge2$; the next scalar costs at least $3(X-3)$, and

$$
\frac83(X-2)<3(X-3)\qquad(X\ge25).
$$

Every shorter level $r<n$ has $s\le5^r-2$ and $H\ge5^r-1$. Since $(t-1)/t^2$ decreases for $t\ge5$, its normalized cost satisfies

$$
\frac{H+z_3^2}{5^{2r}}\ge\frac{H}{5^{2r}}\ge\frac{5X-25}{X^2}
>\frac{8(X-2)}{3X^2}\qquad(n\ge2).
$$

The same lower bound also strictly exceeds $H_*/X^2$, excluding shorter levels for the angle and full-frame distance as well. At $n=1$ there is no shorter positive even length. This proves all three minima.

Angles are in radians, the Frobenius distance sums over all three columns, and $\Delta_2$ sums over two. For distances normalized to maximum one, use $d_{\rm frame}=\|R_A-R_B\|_{\rm F}/(2\sqrt2)$ and $d_2=\|F(A)-F(B)\|_2/(2\sqrt2)$; their minima are $2\sqrt{H_*}/X$ and $\sqrt{2(H_*+\mu_*^2)}/X$. The normalized angle is $\theta/\pi$. The error radius above uses the raw pair distance. The table includes first and exceptional shells; substituting each row's $H_*,s_*$ gives its full-frame and angle values.

| $n$ | $X$ | $s_*$ | $H_*$ | $\mu_*$ | $\Delta_2$ |
| --- | --- | --- | --- | --- | --- |
| $1$ | $5$ | $3$ | $4$ | $0$ | $8/5$ |
| $2$ | $25$ | $23$ | $24$ | $2$ | $8\sqrt7/25$ |
| $3$ | $125$ | $121$ | $246$ | $1$ | $4\sqrt{247}/125$ |
| $4$ | $625$ | $621$ | $1246$ | $3$ | $4\sqrt{1255}/625$ |
| $5$ | $3125$ | $3123$ | $3124$ | $6$ | $8\sqrt{790}/3125$ |

This connects to retaining an [endpoint and a directed orthogonal transported tangent](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-rational-quarter-turn-parity) in the finite model: two labeled directed axes supply a frame. Interpreting the columns here as measurements requires a known common initial frame, two probes undergoing the same $R_A$, retained directions and column labels, a shared receiving reference, and the stated Euclidean error bound. Transport along prescribed curves additionally requires proving that its terminal operator is $R_A$. The norm-five alphabet also corresponds to the [six normalized $V$-basis unitaries in Bocharov, Gurevich, and Svore, §III](https://arxiv.org/pdf/1303.1411v1#page=2); this algebraic correspondence supplies no physical measurement construction by itself.

### Exact recovery and spacing with an unknown bounded depth {#ou-general-axis-bounded-depth-spacing}

`MODEL` Allow every reduced word of length $0\le n\le N$, including the empty word. Keep the registered directed frames and column labels. For the noise statement, use the native input axes $i,j$, set $F(A)=(R_Ai,R_Aj)$, and impose one joint closed bound $\|Z-F(A)\|_2\le\epsilon_2$ in $\mathbb R^6$, with $\epsilon_2\ge0$. The depth is unknown; only the integer cap $N$ is known. Two exact columns recover both the word and its depth. For $N\ge1$, the sharp noise threshold is determined by a finite minimum over just the last two relative lengths, $2N-1$ and $2N$.

`ARGUED` **Two columns determine the exact depth.** Every pair of distinct native coordinate columns of a reduced length-$n$ word has least positive integer common denominator $5^n$, for all $n\ge0$. For $n>0$, the [exact common-denominator result](#ou-norm-five-exact-denominator) gives an integral matrix $M=5^nR_A$ nonzero modulo five. Orthogonality gives $MM^{\mathsf T}=5^{2n}I$. If two columns vanished modulo five, the remaining column $v$ would satisfy $vv^{\mathsf T}=0$ modulo five. Its diagonal entries force every $v_i=0$ in $\mathbb F_5$, contradicting $M\ne0$. Thus some entry of any selected pair has numerator prime to five, proving the claimed denominator. At $n=0$ the matrix is $I$ and the denominator is one. One column cannot replace the pair: $(1+2i)^n$ fixes $i$ at every positive depth.

The depth conclusion also holds for the five-adic denominator exponent in any two columns of $LR_AP$, where the known rational orthogonal output and input frame matrices $L,P$ have common denominators prime to five. Indeed, over $\mathbb Z_{(5)}=\{a/b\in\mathbb Q:5\nmid b\}$, the matrices $L,P$ and their transpose inverses are integral and invertible modulo five. Hence $\widetilde M=LMP$ remains nonzero modulo five and satisfies $\widetilde M\widetilde M^{\mathsf T}=5^{2n}I$; the same two-column argument applies. The common denominator of the selected columns of $LR_AP$ has five-adic exponent exactly $n$ and may also contain other primes. The spacing theorem below uses the native $i,j$ directions.

From two exact directed orthonormal columns, their cross product, with the sign fixed by the labeled order and known frame handedness, reconstructs the third column. Undoing known frame changes recovers $R_A$; the denominator gives $n$, and the [six-kernel factorization](#ou-general-axis-six-kernels) recovers the unique reduced word. The [fixed bilateral program](#ou-norm-five-fixed-bilateral) then provides the existing exact transcript replay for seeds satisfying $7\nmid N(x)$.

**The capped spacing formula.** For $N\ge1$, define

$$
\begin{aligned}
\mathcal C_N&=\left\{(L,s):L\in\{2N-1,2N\},\ s\in\mathbb Z_{>0}\text{ odd},\right.\\
&\hspace{35mm}\left.H_{L,s}:=\frac{5^L-s^2}{4}>0\text{ is a sum of three integer squares}\right\},\\
\mu(H)&=\min\{|z_3|:z\in\mathbb Z^3,\ z_1^2+z_2^2+z_3^2=H\}.
\end{aligned}
$$

Then the minimum raw two-column distance between distinct words of depths at most $N$ satisfies the exact identity

$$
\boxed{\displaystyle
\Delta_{\le N}^{\,2}
=16\min_{(L,s)\in\mathcal C_N}
\frac{H_{L,s}+\mu(H_{L,s})^2}{5^L}.}
$$

The set is finite and nonempty; no primitivity condition is imposed in $\mathcal C_N$. The three-square criterion and the finite search for $\mu$ in the [equal-depth result](#ou-general-axis-two-column-spacing) make the formula an exact finite computation. Universal zero-error decoding on the closed error balls is possible if and only if

$$
\epsilon_2<\frac{\Delta_{\le N}}2.
$$

At $N=0$ there is just the empty word, so decoding succeeds for every noise radius.

**Proof of the minimum and its two-length reduction.** Every nonidentity relative reduced word of two words of depths at most $N$ has length $1\le\ell\le2N$. Conversely, split any reduced word $W=UV$ of such a length with $|U|,|V|\le N$. Taking $A=U^{-1}$ and $B=V$ gives $A^{-1}B=W$. Left multiplication by $R_A^{-1}$ is an isometry on both output columns. The [chord identity](#ou-general-axis-two-column-spacing), now with denominator $5^\ell$, therefore gives, for its primitive parity spinor,

$$
\begin{aligned}
q&=s+2(z_1i+z_2j+z_3k),&
s^2+4H&=5^\ell,\\
s&>0\text{ odd},&H&=|z|^2>0,\\
\|F(A)-F(B)\|_2^2&=\|R_qi-i\|^2+\|R_qj-j\|^2
=\frac{16(H+z_3^2)}{5^\ell}.
\end{aligned}
$$

Every primitive spinor with this parity and norm is supplied by the six-kernel factorization, so this is an exact minimum over all $1\le\ell\le2N$, not just a lower bound. Its positive value is attained because the codebook is finite and its distinct words give distinct frames.

For each such primitive candidate, choose the unique $L\in\{2N-1,2N\}$ with $L\equiv\ell\pmod2$, and write $L=\ell+2r$. Multiplying $q$ by the scalar $5^r$ preserves the normalized rotation: the numerator of $R_q$ and its norm both acquire the factor $5^{2r}$. It also preserves odd-scalar, even-vector parity and the cost, since $H$ and $z_3^2$ acquire that same factor. Thus every shorter candidate appears at one of the last two lengths.

Conversely, take any representation entering $\mathcal C_N$ and form $q=s+2(z_1i+z_2j+z_3k)$. Its positive common coordinate content is $5^r$ for some $r\ge0$: any common prime must divide its norm $5^L$. Dividing by the full content gives an integral spinor of norm $5^{L-2r}$, still with odd scalar and even vector, primitive modulo five, and with the same normalized rotation and cost. Its vector part is nonzero. Its norm cannot be one, since an integral norm-one spinor with even vector has zero vector. Consequently $1\le L-2r\le2N$, and factorization supplies an admitted nonidentity relative word. This proves equality of the two minima, including candidates attaining $\mu(H)$ that have nontrivial content; no change of a representation at fixed $z_3$ is needed.

For the noise threshold, nearest-center decoding succeeds when $2\epsilon_2<\Delta_{\le N}$. A minimizing pair has a common midpoint report at radius $\Delta_{\le N}/2$, and hence at every larger radius. No decoder can return both distinct words on that report. This proves necessity, including equality, for arbitrary reports in $\mathbb R^6$.

**The first change from equal depth.** At $N=1$, length one has $s=1$, $H=1$, and squared cost at least $16/5$. Length two has $s\le3$, hence $H\ge4$, with equality attained by $q=3+4i$. Thus $\Delta_{\le1}^2=64/25$. At $N=2$, the largest positive odd scalars with $H>0$ at lengths $1,2,3,4$ are respectively $1,3,11,23$. Therefore the respective lower bounds for $H$ are $1,4,1,24$. The resulting squared-cost bounds $16/5,64/25,16/125,384/625$ exclude every length except three from the minimum. With $b=1+2i$, the primitive spinor $q=11+2i=-b^3$ attains $16/125$; it is realized by $A=b^{-1}$ and $B=b^2$, of depths one and two. Hence

$$
\Delta_{\le2}^2=\frac{16}{125},\qquad
\frac{\Delta_{\le2}}2=\frac{2}{\sqrt{125}},
\qquad \Delta_2^2\big|_{n=2}=\frac{448}{625}.
$$

The odd relative length is why a depth cap first changes the spacing at $N=2$.

`CERT` Direct integer controls compared all $21$, $666$, $17\,391$, and $438\,516$ unordered pairs for caps $N=1,2,3,4$, respectively, obtaining squared minima $64/25,16/125,16/125,4016/78125$. They also checked the native $i,j$ common denominator on all $117\,187$ reduced words through depth seven, including the identity. To reproduce, enumerate the six letters excluding adjacent conjugates and compute each product $A$ by integer quaternion multiplication. At depth $n$, compute the six coordinates of $(Ai\bar A,Aj\bar A)$ and check that their joint gcd with $5^n$ is one. For cap $N$, multiply those six integers by $5^{N-n}$, subtract each unordered pair, and sum the six squared differences; divide by $5^{2N}$ and reduce the fraction. This validates the finite values independently of the two-length reduction; the arguments above prove the all-cap statements.

### Sign, label, and in-plane calibration loss {#ou-general-axis-plane-calibration}

`MODEL` Keep the native input axes and registered output frame of the [bounded-depth model](#ou-general-axis-bounded-depth-spacing), with $F(A)=[R_Ai,R_Aj]\in\mathbb R^{3\times2}$. A permitted calibration group $G\le O(2)$ acts by right multiplication on every real report matrix, including reports whose columns are not orthonormal. Write $[X]_G$ for its orbit and use one joint closed noise bound

$$
d_G([X]_G,[Y]_G)=\min_{U\in G}\|X-YU\|_F,
\qquad d_G([Z]_G,[F(A)]_G)\le\epsilon.
$$

The five choices are $\{I\}$ (directed labeled columns), diagonal signs (labeled lines), signed permutation matrices (unordered lines), $SO(2)$ (oriented plane), and $O(2)$ (unoriented plane). Words have reduced depths $0\le n\le N$; exact identifiability below also applies without a cap.

`ARGUED` **What remains identifiable.** Either finite sign or permutation group still determines the entire reduced word. If $F(A)=F(B)U$, completing both frames by their cross products gives $R_B^{-1}R_A=\operatorname{diag}(U,\det U)$. These lifts form a finite rotation group, whereas the [free norm-five group](#ou-general-axis-six-kernels) is torsion-free. The relative rotation is therefore identity. For any fixed rotated orthonormal input frame, the lifts are conjugated by that frame, so the same argument applies. In the native frame, signs and permutations also preserve the common denominator $5^n$ of the two columns and hence their exact depth.

The $SO(2)$ orbit determines the directed normal $R_Ak$; the $O(2)$ orbit determines its line. A rotation taking $k$ to $-k$ is a half-turn: its axis is perpendicular to $k$, as follows from the axial component and Rodrigues' formula. Such a rotation has order two and cannot lie in $\Gamma$. Consequently both plane groups have exactly the fibers of the directed normal, even though their noisy metrics differ.

Native exact data also give a direct decoder. The odd scalar and even vector of a primitive spinor give diagonal rotation numerators congruent to $1$ modulo four and off-diagonal numerators congruent to $0$. As $5^n\equiv1\pmod4$, one has $R_A\equiv I_3\pmod4$ in the rationals with odd denominator. The top two rows of a signed-permuted representative $F(A)U$ therefore recover $U$ modulo four. In an exact plane frame $F(A)U$ with $U\in O(2)$, the cross product is $\det(U)R_Ak$. Its third coordinate is congruent to $\det(U)$ modulo four and selects the directed normal.

**Distances and sharp noise radii.** Set $R=R_A^{-1}R_B=R_q$, $q=(s,x,y,z)$, and $D=N(q)$. Denote the five squared costs by $c_{\rm dir},c_{\rm lab},c_{\rm unord},c_{SO},c_O$. Direct trace maximization gives

$$
\begin{aligned}
c_{\rm dir}&=4-2(R_{11}+R_{22}),\\
c_{\rm lab}&=4-2(|R_{11}|+|R_{22}|),\\
c_{\rm unord}&=4-2\max\{|R_{11}|+|R_{22}|,|R_{12}|+|R_{21}|\}.
\end{aligned}
$$

Indeed $\|F(A)-F(B)U\|_F^2=4-2\operatorname{tr}(F(A)^{\mathsf T}F(B)U)$; independent signs maximize the diagonal sum, and exchanging labels supplies the off-diagonal sum. In quaternion coordinates these last two costs are

$$
\begin{aligned}
c_{\rm lab}&=4\left(1-\frac{\max\{|s^2-z^2|,|x^2-y^2|\}}D\right),\\
c_{\rm unord}&=4\left(1-\frac{\max\{|s^2-z^2|,|x^2-y^2|,2|xy|,2|sz|\}}D\right).
\end{aligned}
$$

For $SO(2)$ the maximum trace is
$\sqrt{(R_{11}+R_{22})^2+(R_{12}-R_{21})^2}=2(s^2+z^2)/D=1+R_{33}$.
The determinant-minus-one family gives
$\sqrt{(R_{11}-R_{22})^2+(R_{12}+R_{21})^2}=2(x^2+y^2)/D=1-R_{33}$.
Thus

$$
c_{SO}=2(1-R_{33})=\frac{4(x^2+y^2)}D,
\qquad c_O=2(1-|R_{33}|)
=\frac{4\min\{x^2+y^2,s^2+z^2\}}D.
$$

These are respectively the squared chord distances of directed normals and normal lines; the latter uses the absolute inner product.

For each group and $N\ge1$, let $\delta_{G,N}^2$ be the minimum of its displayed cost on the [last two parity shells](#ou-general-axis-bounded-depth-spacing):

$$
L\in\{2N-1,2N\},\quad s>0\text{ odd},\quad x,y,z\text{ even},
\quad s^2+x^2+y^2+z^2=5^L,\quad x^2+y^2+z^2>0.
$$

For either plane group, additionally require $x^2+y^2>0$. This excludes exactly the zero-distance comparisons: $R_{33}=1$ means an axial spinor, while $R_{33}=-1$ would require $s=z=0$, impossible here. No primitivity restriction is needed. Scalar padding by $5^r$ and removal of the full common content preserve all five costs and the exclusion; the predecessor's two-shell proof therefore gives the exact minimum over distinct admitted outputs. The finite groups recover words, and the plane groups recover their fibers, precisely when $\epsilon<\delta_{G,N}/2$.

To justify this threshold for orbit-valued reports, all five groups are compact and act isometrically. Minima are attained, zero distance means equal orbits, and composing minimizing alignments gives the triangle inequality: $\|X-ZVU\|_F\le\|X-YU\|_F+\|(Y-ZV)U\|_F$. Hence disjoint closed noise balls are guaranteed below half the minimum. For a minimizing pair of representatives $X,YU$, the orbit of $(X+YU)/2$ lies in both balls at equality and at every larger radius. At cap zero there is a single output and recovery succeeds for every radius.

**Cap one by exhaustive parity spinors.** Up to total sign, shell five has $s=1$ and exactly one vector component $\pm2$. In shell twenty-five, nonzero vector part forces either $s=3$ and one component $\pm4$, or $s=1$ and vector magnitudes $4,2,2$ in any order. This exhausts the possibilities by subtracting the odd scalar square and writing the remainder as three even squares. Substitution gives the following shell minima; plane columns omit coincident outputs.

| $D$ | $c_{\rm dir}$ | $c_{\rm lab}$ | $c_{\rm unord}$ | $c_{SO}$ | $c_O$ |
| --- | --- | --- | --- | --- | --- |
| $5$ | $16/5$ | $4/5$ | $4/5$ | $16/5$ | $4/5$ |
| $25$ | $64/25$ | $36/25$ | $4/25$ | $32/25$ | $4/5$ |

Thus the five cap-one squared distances are $64/25,4/5,4/25,32/25,4/5$. The unordered minimum has relative witness $q=\pm(1+2k)^2$ or its conjugate, with $|s|=3,|z|=4$. For $SO(2)$ the least positive $x^2+y^2$ is eight in shell twenty-five. For $O(2)$, $1+2i$ attains $4/5$ in shell five; shell twenty-five ties it with $s=1,|z|=2$ and the other magnitudes $4,2$.

**Exact capped plane fibers.** Put $B=R_{1+2k}$. The [native-axis diagnostic](#ou-general-axis-examples), with coordinates permuted, has $h=0,m=1$ and stabilizer $\langle B\rangle$: $1+2k$ already has the shortest positive length one. Equivalently, a stabilizing primitive spinor commutes with $k$, has only an axial vector part, and the six-kernel factorization gives these powers. Remove the maximal trailing block of $B^{\pm1}$ from a reduced word. Its unique core $W$ is empty or ends in one of the other four letters. If $d=|W|$, its entire capped fiber is

$$
\{WB^t:|t|\le N-d\},\qquad
c_0=1,\quad c_d=4\cdot5^{d-1}\ (d\ge1).
$$

There is no cancellation at that last junction, so the fiber size is $2(N-d)+1$. The $c_d$ count cores by choosing their last letter and the preceding reduced letters. Consequently there are $\sum_{d=0}^Nc_d=5^N$ plane outputs and $\sum_{d=0}^Nc_d[2(N-d)+1]=(3\cdot5^N-1)/2$ capped words. The number of coincident unordered word pairs is

$$
P_N=\sum_{d=0}^Nc_d\binom{2(N-d)+1}{2}=5^N-N-1.
$$

For a quick check of the sum, $P_0=0$ and extending each old fiber by two gives
$P_N-P_{N-1}=\sum_{d=0}^{N-1}c_d[4(N-d)-1]
=4\sum_{t=0}^{N-1}5^t-5^{N-1}=4\cdot5^{N-1}-1$.
This proves the count for every cap.

`CERT` Exact integer pair enumeration for caps one through four gave the following squared minima and coincident-plane counts.

| $N$ | Word pairs | Directed | Labeled lines | Unordered lines | $SO(2)$ | $O(2)$ | Coincident planes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $1$ | $21$ | $64/25$ | $4/5$ | $4/25$ | $32/25$ | $4/5$ | $3$ |
| $2$ | $666$ | $16/125$ | $16/125$ | $68/625$ | $32/625$ | $32/625$ | $22$ |
| $3$ | $17\,391$ | $16/125$ | $1012/15625$ | $4/625$ | $16/3125$ | $36/15625$ | $121$ |
| $4$ | $438\,516$ | $4016/78125$ | $4996/390625$ | $4/625$ | $16/78125$ | $68/390625$ | $620$ |

To reproduce, enumerate reduced words through $N$ by integer quaternion multiplication, scale both column numerators to denominator $5^N$, and compute all four column dot products for each unordered word pair. Maximize the signed diagonal and exchanged sums for the two finite quotients. Cross products supply normal numerators at denominator $5^{2N}$. Their signed and absolute dot products give the $SO(2)$ and $O(2)$ costs. Count zero plane costs separately and minimize only positive costs, reducing fractions exactly.

### Arithmetical recognition of native planes and optimal capped tags {#ou-general-axis-plane-core}

`MODEL` Keep the native input plane, registered output frame, and $SO(2)$ or $O(2)$ plane observation of the [preceding section](#ou-general-axis-plane-calibration). There are two questions: recognize whether an exact plane comes from this model and recover its reduced core; then, with known depth cap $N\ge0$, select the complete reduced word using a finite tag. The arithmetic criterion concerns a unit normal; an arbitrary plane with a rational equation need not be an attainable output.

`ARGUED` **Exact recognition with a fixed starting axis.** For a directed unit normal $v$,

$$
v\in\Gamma k
\quad\Longleftrightarrow\quad
v\in\mathbb Z[1/5]^3,\qquad
v\cdot v=1,\qquad v\equiv k\pmod4.
$$

Reduction modulo four takes place in the rationals with odd denominator, by inverting that denominator modulo four. Necessity follows from the power-of-five rotation denominators and the preceding section's $R_A\equiv I_3\pmod4$. For sufficiency, use this edition's [unique denominator descent](appendix-g-finite-clock-calibration.md#mirror-arc-prime-gate-exact-denominator-depth), which takes every rational unit vector with power-of-five denominator to a signed integral coordinate axis. Each inverse rotation is still $I_3$ modulo four, so the terminal axis is congruent to $k$. Among the six integral unit axes, only $k$ has that residue; reversing the descent gives the required word. For an unoriented plane, the criterion is that one of its two unit normals satisfies these conditions; that sign, when it exists, is unique. The cross product of an exact plane frame selects it by the preceding section's modulo-four rule. A plane whose unit normals are irrational, or fail the criterion, lies outside this model.

**A finite-field form of descent.** To implement the construction directly, write $v=a/5^d$, where $d>0$ is the least denominator exponent, $a=(x,y,z)\in\mathbb Z^3$ has at least one coordinate prime to five, and $a\cdot a=5^{2d}$. Regard $a$ as a pure quaternion and use the [six-kernel split matrices](#ou-general-axis-six-kernels). Its matrix modulo five is nonzero with trace and determinant zero, hence rank one and nilpotent; its image is one of the six projective lines. The six letters also have distinct images exhausting these lines, since $\operatorname{im}(b)=\ker(\bar b)$. Selecting the unique letter $b$ with

$$
\operatorname{im}(b)=\operatorname{im}(a),\qquad
R_b^{-1}v=\frac{a'}{5^{d-1}},\qquad
 a'=\frac{\bar b a b}{25}\in\mathbb Z^3
$$

is the finite-field selector for the existing unique descent. To check divisibility, signed cyclic coordinate changes preserving quaternion multiplication reduce to $b=1+2i$. Then $\operatorname{im}(b)=\operatorname{span}(e_2)$ gives $x=0$ and $y+2z=0\pmod5$, with $z$ a unit modulo five. Since $25\mid x^2+y^2+z^2$, we have $(y+7z)(y-7z)\equiv0\pmod{25}$; the second factor is nonzero modulo five, so $y\equiv-7z\pmod{25}$. Consequently

$$
\bar b a b=(5x,-3y+4z,-4y-3z)\equiv(0,0,0)\pmod{25}.
$$

The new denominator exponent is at most $d-1$; the inverse step raises it by at most one, so it is exactly $d-1$. This includes the last step $d=1$, while at $d=0$ the modulo-four condition directly identifies the endpoint $k$.

Each step peels the leftmost product factor. Recording them until reaching $k$ recovers the core $W$ of length exactly $d$. Uniqueness and shortest length of this core are the existing [Hopf word-fiber and shortest-core result](appendix-g-finite-clock-calibration.md#ou-norm-five-hopf-word-fibers), with starting axis $i$ cyclically changed to $k$; the preceding section already identifies the same core and fibers for planes. Reverse the recovered product factors for chronological execution. Given a chosen word and a separately supplied seed satisfying the admissibility conditions of the [fixed six-rule bilateral program](#ou-norm-five-fixed-bilateral), that construction encodes a valid exact execution. The plane and core identify a fiber of reduced words; they do not determine an arbitrary unreduced transcript, seed, or original encoded input.

**The exact cost of a finite tag.** Fix cap $N$ and put $B=R_{1+2k}$. The exact plane supplies $W$ and $d$, and the complete reduced words are precisely the preceding section's

$$
WB^t,\qquad t\in[-(N-d),N-d]\cap\mathbb Z,\qquad
L_d=2(N-d)+1.
$$

Thus exactly $L_d$ distinct tags are necessary and sufficient for exact recovery within this fiber. The smallest fixed alphabet shared across all fibers has size $2N+1$, requiring exactly $\lceil\log_2(2N+1)\rceil$ bits in a fixed-length binary tag. Necessity follows by the pigeonhole principle on the largest fiber, whose core is empty. For sufficiency, use $t\bmod m$: residues are distinct on any consecutive integer interval of length at most $m$, so $t$ is reconstructed uniquely. Taking $m=2N+1$ gives uniform exact recovery. If the exact total depth $n$ is known instead, then $|t|=n-d$ leaves just the tail sign, with $t=0$ when $n=d$; this is the single-bit conclusion already established in the cited Hopf word-fiber result.

`MODEL / ARGUED` Now give all reduced words of depth at most $N$ equal probability, and observe the exact plane together with one of at most $m\ge1$ tags. Reuse the preceding section's core counts and total word count

$$
c_0=1,\qquad c_d=4\cdot5^{d-1}\ (d\ge1),\qquad
W_N=\frac{3\cdot5^N-1}{2}.
$$

Over arbitrary encoders and decoders, the optimal success probability is

$$
\mathcal S_{N,m}
=\frac{\displaystyle\sum_{d=0}^N c_d\min\{m,2(N-d)+1\}}{W_N}.
$$

Count within each fiber. In a fiber of size $L$, each deterministic tag lets the decoder select at most one correct candidate, giving at most $\min(m,L)$ successes. Randomization cannot improve this bound: if candidate $t$ produces tag $\ell$ with probability $p(\ell\mid t)$, the fiber's optimal success contribution before division by $W_N$ is $\sum_\ell\max_t p(\ell\mid t)\le m$, and is also at most $\sum_{\ell,t}p(\ell\mid t)=L$. Any randomized decoding is a convex combination of deterministic choices. Conversely, the deterministic tag $t\bmod m$ has exactly $\min(m,L)$ nonempty classes; choosing one candidate per class attains the bound. Summing over cores proves the formula. Since $\sum_{d=0}^s c_d=5^s$, for example, when $N\ge1$,

$$
\mathcal S_{N,1}=\frac{2\cdot5^N}{3\cdot5^N-1},\qquad
\mathcal S_{N,2}=\frac{12\cdot5^{N-1}}{3\cdot5^N-1},\qquad
\mathcal S_{N,m}=1\quad(m\ge2N+1).
$$

With two tags, each fiber with $d<N$ contributes two successful candidates and each singleton fiber with $d=N$ contributes one. Thus the unnormalized success count is $2\sum_{d=0}^{N-1}c_d+c_N=2\cdot5^{N-1}+4\cdot5^{N-1}=6\cdot5^{N-1}$; dividing by $W_N=(3\cdot5^N-1)/2$ gives the numerator $12\cdot5^{N-1}$ above. In particular, $N=1$ gives $(2+4)/7=6/7$, and $N=2$ gives $(2+8+20)/37=30/37$.

At $N=0$, every $m\ge1$ succeeds. When a plane measurement satisfies the preceding section's sharp half-spacing condition, first decode its exact fiber and then apply these additional-information statements; modulo-four recognition acts on the decoded exact data.

`CERT` An independent Rust integer control covered all $117\,187$ reduced words at depths zero through seven, checking denominator exponent, core, left peeling, axial-tail cancellation, and exact replay. A separate exhaustive enumeration of all primitive congruence sphere shells at depths zero through five reconstructed $[1,4,20,100,500,2500]$ normals, totaling $3125$. To reproduce, recursively enumerate six-letter products excluding adjacent conjugates, compute $Ak\bar A$, cancel its common powers of five, descend using the image-line selector above, and multiply the recovered factors to check the numerator. Independently enumerate $x^2+y^2+z^2=5^{2d}$ with $(x,y,z)\equiv(0,0,1)\pmod4$ and at least one coordinate prime to five, taking only $k$ at $d=0$; check division by $25$, exact depth decrease, and the replay identity at every step. These are finite controls; the preceding arguments and cited descent and fiber results establish the all-parameter statements.

## Why stabilization forces even valuation and splitting {#ou-general-axis-necessity}

`ARGUED` Fixing the directed axis is equivalent to $qv=vq$. The cross-product term in quaternion multiplication makes the vector part of $q$ parallel to $v$, so the primitive spinor of a nonidentity stabilizing word has the form $q=s+tv$. Bezout's identity for the coprime coordinates of $v$ gives $t\in\mathbb Z$. At least one coordinate is odd, so $t$ is even and $s$ is odd. The case $t=0$ gives only the identity rotation. If $5\mid t$, the norm being divisible by five forces $5\mid s$, contradicting primitivity modulo five. Thus $5\nmid t$.

Let $r=v_5(s)$. Positivity and $|t|\ge2$ give

$$
5^L=s^2+t^2 5^eD'>5^e,\qquad L>e.
$$

If $2r<e$, the valuation of the right side is $2r$; if $2r>e$, it is $e$. Both contradict $L>e$. Hence $e=2h$ and $r=h$. Divide by $5^{2h}$ and put $s'=s/5^h$ to obtain

$$
(s')^2+D't^2=5^{L-2h},\qquad 5\nmid s't.
$$

Reduction modulo five gives the splitting condition. The argument includes $e=0$, when $h=r=0$.

## The period modulo two in a quadratic order {#ou-general-axis-parity-order}

`ARGUED` Assume now the even-valuation and splitting conditions. The order $\mathcal O=\mathbb Z[\tau]$ need not be maximal; its discriminant is $-4D'$, coprime to five. For $r_0^2\equiv-D'\pmod5$,

$$
\mathfrak p=(5,\tau-r_0),\qquad
\bar{\mathfrak p}=(5,\tau+r_0),\qquad
(5)=\mathfrak p\bar{\mathfrak p}.
$$

These ideals are coprime and invertible, each of index five; locally $\mathcal O\otimes\mathbb Z_5\simeq\mathbb Z_5\times\mathbb Z_5$. We use primes coprime to the discriminant, without requiring unique factorization for all ideals of a nonmaximal order.

The proper invertible ideal class group of an imaginary quadratic order is finite, so some $\mathfrak p^r$ is principal, say $(\beta)$. Since this ideal is contained in $\mathcal O$, its generator belongs to $\mathcal O$, and its index is $N(\beta)=5^r$. This odd norm makes $\beta$ a unit in the finite ring $\mathcal O/2\mathcal O$. Raising it to its multiplicative order there gives a generator congruent to one. This proves existence of $m$. For the class-group finiteness used here, see the proper ideal classes of quadratic orders in Cox, [*Primes of the Form $x^2+ny^2$*, Chapter 7](https://doi.org/10.1002/9781118400722).

Let $E$ consist of zero and the positive exponents satisfying the generator condition. It is closed under addition. If $a\ge b$ belong to $E$, choose $\alpha_a\equiv\alpha_b\equiv1\pmod{2\mathcal O}$. Then

$$
\left(\frac{\alpha_a}{\alpha_b}\right)=\mathfrak p^{a-b}\subseteq\mathcal O.
$$

Consequently the quotient itself lies in $\mathcal O$, and reducing $\alpha_a=(\alpha_a/\alpha_b)\alpha_b$ modulo two shows that the quotient is still one. Thus $E$ is closed under nonnegative differences. Euclidean division gives $E=m\mathbb Z_{\ge0}$. Conjugation gives the same period on the other split branch. No nonintegral fraction is being reduced modulo two.

We must also exhaust all stabilizing spinors. If $\beta=s'+t\tau$ has norm $5^r$, its principal ideal is the unit ideal locally away from five, since $\mathcal O/(\beta)$ has order $5^r$. At five, its two valuations are nonnegative and sum to $r$; primitivity modulo five excludes both being positive. Therefore $(\beta)$ is exactly $\mathfrak p^r$ or $\bar{\mathfrak p}^{\,r}$. This confines the argument to invertible ideals even when $\mathcal O$ is nonmaximal.

Conversely, $\alpha_k=\alpha^k=s'_k+t_k\tau$ has norm $5^{km}$, is one modulo two, and vanishes at exactly one of the two split roots modulo five. The roots are opposite and nonzero, so $5\nmid s'_kt_k$. Thus

$$
Q_k=5^h s'_k+t_kv
$$

has odd scalar and even vector coordinates, is primitive modulo five, and has norm $5^{2h+km}$. The six-kernel factorization supplies an actual stabilizing word. Also $t_k\ne0$, since a scalar would have both split prime factors in its principal ideal.

Two generators of the same ideal differ by a unit. The solutions of $N(a+b\tau)=1$ are $\pm1$, together with $\pm\tau$ when $D'=1$; the latter two are not one modulo two. Normalized generators therefore differ only by sign. All nonidentity stabilizing rotations are given by the $Q_k$ and their conjugates, with exactly two rotations for each positive index $k$.

## Reading the cyclic core from primitive lengths of powers {#ou-general-axis-length-bridge}

`ARGUED` Rotations fixing the same directed axis commute. On the Cayley tree of a free group, a nonidentity element has a unique translation axis. Any commuting element preserves this axis and its orientation and acts on it by an integral translation. Restriction is injective because the free vertex action allows no nonidentity element to fix a vertex. A subgroup of the integral translations is cyclic. Thus the nontrivial $K_v$ above is infinite cyclic.

Embed the quadratic field in the quaternion algebra by $\tau\mapsto v/5^h$. Then $Q=5^h\alpha$, and for every $k\ge1$,

$$
Q^k=5^{h(k-1)}Q_k,\qquad
N(Q_k)=5^{2h+km}.
$$

Because $Q_k$ is primitive modulo five, the common factor removed here is exactly $5^{h(k-1)}$, with no further hidden cancellation. The six-kernel factorization gives $|g^k|=2h+km$.

By the exhaustion in the preceding section, $g$ has the least length of any nonidentity stabilizing rotation. It must generate $K_v$: a nontrivial proper power $f^r$ with $|r|>1$ is longer than $f$, since a cyclically reduced form $f=u_0w_0u_0^{-1}$ gives $|f^r|=2|u_0|+|r||w_0|$. Finally, writing $g=u w u^{-1}$, for every $k\ge1$ we have

$$
|g^k|=2c+k\ell=2h+km.
$$

Comparison at $k=1,2$ gives $\ell=m$ and $c=h$. The prefix length follows from exact primitive cancellation in all powers, rather than from a guess based on one shortest word.

## Why these are exactly the double fibers at each depth {#ou-general-axis-fiber-count}

`ARGUED` The equality $H_v(A)=H_v(B)$ holds precisely when $B^{-1}A\in K_v$, or $AK_v=BK_v$. After inversion, fibers are the orbits $K_vA^{-1}$ under left multiplication. The Schreier graph traversed by right multiplication of letters is the quotient of the Cayley tree by $\langle g\rangle$: its cyclic core has $m$ edges, the initial vertex is $h$ edges from the core, and all remaining components are hanging trees. When $m=1$ the core is a loop; when $m=2$ it consists of two parallel edges. Both have two cyclic directions.

In the covering tree, let $o$ be the initial vertex and $z$ its projection onto the translation axis of $g$. If distinct vertices $x,g^k x$ lie on the same sphere of radius $n$, the tree's equal-distance condition forces their projections onto the axis to lie on opposite sides of $z$, each at some integral distance $j>0$. Their translation distance is $|k|m=2j$. If their distance from the axis is $d$, then

$$
n=h+j+d,\qquad m\mid2j.
$$

Conversely, each such $j,d$ supplies a pair: at the point $j$ steps in the positive axial direction from $z$, choose a vertex at distance $d$ from the axis, then translate it by $-2j/m$ periods. There is one choice for $d=0$. For $d\ge1$ there are four nonaxial first edges and five choices at each later step, giving exactly $a_d$ choices.

There is no third representative at the same depth. In a single orbit, axial projection coordinates form an arithmetic progression of step $m$. At nonzero coordinate $t$, the distance to $o$ is $h+d+|t|$, admitting at most two coordinates at a prescribed distance. A vertex projecting exactly to $z$ has distance at most $h+d$, whereas every other orbit representative has distance strictly greater than $h+d$. This also excludes a third path when a hanging branch overlaps the initial path. Summing over $j$ gives $C_n$, and the least admissible positive $j$ is $m/\gcd(m,2)$.

If instead words of length **at most** $N$ are allowed, the first collision budget is $h+\lceil m/2\rceil$. Necessity follows because a relative word has length at least $2h+m$ and at most $2N$; sufficiency follows by splitting a shortest stabilizing word as $FG$ and comparing $F^{-1}$ with $G$. This differs from first collision at a fixed depth, especially when $m$ is odd.

## The arithmetic denominator graph at every integral norm {#ou-general-axis-denominator-graph}

`MODEL` For any positive integer $D$, put

$$
X(D)=\{v\in\mathbb Z[1/5]^3:v\cdot v=D\},\qquad
d(v)=\min\{r\ge0:5^rv\in\mathbb Z^3\}.
$$

Here $\mathcal B=\{1\pm2i,1\pm2j,1\pm2k\}$. Join $v$ to $R_cv=cv\bar c/5$ by a directed arc tagged $c\in\mathcal B$. Pair $(v,c)$ with $(R_cv,\bar c)$ to obtain an undirected edge; retain loops and parallel edges. A chronological list $c_1,\ldots,c_r$ acts by the product $c_r\cdots c_1$, and reversing a route reverses the list and conjugates every tag. This concrete graph extends the [six-kernel factorization](#ou-general-axis-six-kernels), [stabilizer ideal period](#ou-general-axis-parity-order) and [abstract Schreier graph](#ou-general-axis-fiber-count) already present in [Books revision 94eda1ac7](https://github.com/the-omega-institute/trureturing-books/blob/94eda1ac7/books/omega-unification/en/appendix-g-norm-five-general-axis.md). The local calculation below extends the [unit-direction denominator-depth proof](appendix-g-finite-clock-calibration.md#mirror-arc-prime-gate-exact-denominator-depth) to every $D$.

`ARGUED` **Exact local rule.** Every vertex of positive height has exactly one gate lowering its height by one and five gates raising it by one. The five children are distinct, and every child has a unique parent with a unique inverse tag. Indeed, write $a=5^dv=(x,y,z)$ with $d>0$. In the displayed $M_2(\mathbb F_5)$ model, $a$ is nonzero, trace zero and has determinant $5^{2d}D\equiv0$; hence it is nilpotent of rank one. Its unique invariant line is $\operatorname{im}a=\ker a$. For every letter $c$, the identity $\operatorname{im}\bar c=\ker c$ gives

$$
c a\bar c=0\pmod5
\quad\Longleftrightarrow\quad
a(\ker c)\subseteq\ker c.
$$
 The six distinct kernels therefore give exactly one candidate descending letter $c=\bar b$. A signed cyclic change of coordinates reduces it to $b=1+2i$; the congruence becomes $x=0$, $y=-2z\pmod5$, with $z$ a unit. Since $25\mid x^2+y^2+z^2$ and $5\mid x$,

$$
(y+7z)(y-7z)=0\pmod{25}.
$$

The second factor is a unit, so $y+7z=0\pmod{25}$, and

$$
\bar b a b=(5x,-3y+4z,-4y-3z)\equiv(0,0,0)\pmod{25}.
$$

Thus $R_{\bar b}v$ has height at most $d-1$. A gate and its inverse each have denominator five, forcing height exactly $d-1$. Each other numerator is nonzero modulo five and has height exactly $d+1$. If two children coincided, their unique descending tag would identify both the inverse letter and the parent, proving distinctness.

**Finite orbit test.** Repeated descent terminates at an integral root. Enumerate the finite sphere $I(D)=\{a\in\mathbb Z^3:|a|^2=D\}$ and retain exactly the tagged arcs for which every coordinate of $ca\bar c$ is divisible by five. Two vertices of $X(D)$ belong to the same $\Gamma$-orbit if and only if their descended roots are connected in this finite induced graph. To see sufficiency, concatenate descent, an integral path, and reversed descent. For necessity, any positive-height peak of a path with integral endpoints has two descending edges; uniqueness forces immediate reversal. Cancelling these peaks leaves an integral path. Thus all nonintegral vertices form trees attached to the integral components. Within one attached tree the path is unique; between different roots use a finite integral path. This test allows imprimitive roots. If $I(D)$ is empty, descent shows that $X(D)$ is empty too.

**Normalized cores and shell counts.** Write

$$
H=\left\lfloor\frac{\nu_5(D)}2\right\rfloor,\qquad
D_0=D/5^{2H},\qquad v_*=v/5^H.
$$

Scaling identifies the tagged graphs $X(D)$ and $X(D_0)$, with
$d(v)=\max(0,d(v_*)-H)$. Since $\nu_5(D_0)\in\{0,1\}$, every normalized integral vertex is nonzero modulo five. Its characteristic polynomial is $T^2+D_0$, so the same invariant-line criterion gives respectively zero, one or two integral outgoing arcs in the nonsplit, nilpotent or split case. After pairing inverse arcs, the normalized integral components and their height shells are

| Condition | Integral component | Level zero | Level $r\ge1$ |
| --- | --- | ---: | ---: |
| $-D_0$ nonsquare modulo five | Isolated vertex | $1$ | $6\cdot5^{r-1}$ |
| $\nu_5(D_0)=1$ | Single nonloop edge | $2$ | $10\cdot5^{r-1}$ |
| $-D_0$ nonzero square modulo five | Cycle of length $m$ | $m$ | $4m\cdot5^{r-1}$ |

The nonsplit row has $5\nmid D_0$. In the middle row a loop would require both inverse tags, contradicting degree one. A finite connected graph of degree two is a cycle, including a loop ($m=1$) or two parallel edges ($m=2$). At level zero there are respectively six, five or four outward gates per vertex; thereafter each vertex has five children, proving the counts per component. In the original graph, the integral component is the normalized core together with its first $H$ tree levels. Heights above it are shifted by $H$; one must not apply the normalized level-zero degrees directly to arbitrary imprimitive roots.

**Fixing words and the arithmetic period.** In a split component let a seed have normalized height $h$, its distance from the cycle. Every nonempty reduced fixing route must take the unique $h$-edge route to the cycle, make $|j|$ complete circuits in one direction for some $j\in\mathbb Z\setminus\{0\}$, and return. Its length is exactly $2h+|j|m$; the identity has length zero. The two other component types are trees and have no nonempty reduced fixing route. For a primitive integral seed, $v/5^H$ has height exactly $H$. In the split case the [existing ideal-period and power-length calculation](#ou-general-axis-length-bridge), with period $p$, gives generator and square lengths $2H+p$ and $2H+2p$. The graph gives $2h+m$ and $2h+2m$; subtraction identifies $h=H$ and $m=p$. This identifies the arithmetic cycle with the cited abstract Schreier core, without imposing primitivity on the orbit test. For example, $D_0=11$ has the chronological triangle

$$
(1,1,3)\xrightarrow{1+2i}(1,-3,-1)
\xrightarrow{1-2k}(-3,1,-1)\xrightarrow{1+2j}(1,1,3).
$$

`CERT` Exact integer controls covered all $96$ norms $1\le D_0\le100$ with $25\nmid D_0$, including empty spheres: $3968$ integral roots and $598424$ distinct states through height three. They checked inverse tags, norm preservation, integral degrees and component sizes, unique descent, distinct children and shell counts. Independent full lattice enumeration agreed at heights one and two. To reproduce, enumerate $x,y$ between $-\lfloor\sqrt{D_0}\rfloor$ and $\lfloor\sqrt{D_0}\rfloor$ and retain both signs of $z$ whenever $D_0-x^2-y^2=z^2$; deduplicate. Represent a state by $(d,a)$ with $v=a/5^d$. Apply each integer numerator $ca\bar c$, increase $d$ by one, and divide all coordinates by five while $d>0$ and division is exact. Expand shells to height three and, for $r=1,2$, independently enumerate $|a|^2=25^rD_0$, $a\not\equiv0\pmod5$. Pair inverse arcs before counting core edges. These bounded controls support the calculations; the preceding argument supplies the all-norm proof.

## Axes that can be checked by hand {#ou-general-axis-examples}

In the table, $L_{\min}=2h+m$ is the shortest nonidentity stabilizing word length and $n_{\mathrm{first}}$ is the first equal-depth collision. Here $\tau^2=-D'$, and $\alpha$ selects one split branch.

| $v$ | $D$ | $(h,m)$ | $\alpha$ | $L_{\min}$ | $n_{\mathrm{first}}$ |
| --- | --- | --- | --- | --- | --- |
| $(1,0,0)$ | $1$ | $(0,1)$ | $1+2\tau$ | $1$ | $1$ |
| $(0,3,4)$ | $25$ | $(1,1)$ | $1+2\tau$ | $3$ | $2$ |
| $(1,1,2)$ | $6$ | $(0,2)$ | $1+2\tau$ | $2$ | $1$ |
| $(1,2,2)$ | $9$ | $(0,4)$ | $7+8\tau$ | $4$ | $2$ |
| $(1,1,3)$ | $11$ | $(0,3)$ | $9+2\tau$ | $3$ | $3$ |
| $(1,2,3)$ | $14$ | $(0,4)$ | $11+6\tau$ | $4$ | $2$ |

For the $i$ axis, $C_n=\sum_{d=0}^{n-1}a_d=5^{n-1}$ recovers the original classification. For $(0,3,4)$,

$$
5+6j+8k=(1-2i)(1-2j)(1+2i),
$$

so the cyclic core and prefix each have length one, giving $C_1=0$, $C_2=1$, and $C_3=5$. For $(1,1,2)$, the product $(1+2i)(1+2j)=1+2i+2j+4k$ stabilizes the axis, whereas $s'^2+6t^2=5$ has no nonzero even $t$, proving $m=2$; here $C_1=1$, $C_2=5$, and $C_3=25$.

The condition modulo two is essential for $(1,2,2)$. In $\mathbb Z[\sqrt{-9}]$, the element $4+\tau$ has norm $25$, so the ordinary ideal class order is two, but this element is not one modulo two. Its square is $7+8\tau$, of norm $625$. There is no normalized solution of norm $5^r$ for $r=1,2,3$: $t$ must be nonzero and even, so $9t^2>5^r$ excludes the first two levels; at the third only $t=\pm2$ is possible, leaving $s'^2=89$. Thus $m=4$. A colliding pair of length-two words at the first collision is

$$
A=(1+2j)(1-2k),\qquad B=(1-2k)(1+2j).
$$

Their coordinates are $(1,-4,2,-2)$ and $(1,4,2,-2)$. Direct calculation gives $H_v(A)=H_v(B)$; the relative spinor is $\bar B A=-(7+8v)$.

For $(1,1,3)$, $9^2+11\cdot2^2=125$. The first level has no solution, nor does the second since $11\cdot2^2>25$. Hence $m=3$. The equal-depth counts start with $C_1=C_2=0$, $C_3=1$, and $C_4=4$, although budget two already has a collision between different lengths. For $(1,2,3)$, $14\cdot2^2>25$ excludes the first two levels; at the third only $t=\pm2$ is possible, but $125-56=69$ is not a square. The identity $11^2+14\cdot6^2=625$ gives $m=4$. The axis $(1,1,0)$ has nonsplit $-D=-2$ modulo five, and $(1,0,2)$ has odd $e=1$; neither has collisions.

### Finite range of the integer checks {#ou-general-axis-finite-controls}

`CERT` Enumerate all reduced words at depths zero through seven for the six tabulated axes and $(1,1,0),(1,0,2)$. There are $1+6\sum_{r=0}^{6}5^r=117187$ words per axis, for $937496$ integer axis/word readings. At each depth, group by the integer numerator $Av\bar A$; floating-point arithmetic is unnecessary. The maximum fiber multiplicity is two, the double-fiber count matches the formula at every level, and both axes with trivial stabilizer have only singleton fibers.

The following pseudocode specifies the check completely. For quaternions $(s,x),(u,y)$, multiplication is $(su-x\cdot y,\;sy+ux+x\mathbin{\times}y)$, and conjugation negates the vector part. The function `expected(v,n)` uses the table's $(h,m)$ and the formula for $C_n$, with zero for the nonsplit and odd-valuation axes and for depth zero.

```text
axes = [(1,0,0),(0,3,4),(1,1,2),(1,2,2),
        (1,1,3),(1,2,3),(1,1,0),(1,0,2)]
words = [(1, empty)]
for n = 0,...,7:
    for v in axes:
        counts = integer_frequency_map(A * v * conjugate(A) for (A,last) in words)
        assert max(counts.values()) <= 2
        assert number_of_values_equal_to_2(counts) == expected(v,n)
        assert sum(counts.values()) == (1 if n == 0 else 6*5^(n-1))
    if n < 7:
        words = [(A*b,b) for (A,last) in words for b in B
                 if last is empty or b != conjugate(last)]
```

These finite controls check the parity condition, prefix offset, and counting boundaries. The preceding proof establishes the conclusions at all depths.

`CERT` A further integer enumeration checked all $7\,321\,875$ unordered equal-depth word pairs at $1\le n\le5$, including the pair and full-frame distance identities, and obtained the five $(H_*,\mu_*)$ rows above. For the six tabulated split axes at $1\le n\le6$, all $10\,021$ double fibers independently checked the fiber multiplicities and companion chord identity. Choose any nonzero integral $w_\perp\perp v$, and put $q=\bar A B$, $V=|\operatorname{vec}q|^2$. Retain every common factor of $q$; the distance denominator remains $5^{2n}$. Append these steps to the enumeration above:

```text
for n = 1,...,5:
    for unordered distinct A,B in words_at_depth(n):
        q = conjugate(A)*B                 # do not divide out powers of five
        V = q.i^2 + q.j^2 + q.k^2
        assert sum_axis |A*axis*conjugate(A)-B*axis*conjugate(B)|^2 == 8*V
        assert sum_axis_i_j |A*axis*conjugate(A)-B*axis*conjugate(B)|^2 == 4*(V+q.k^2)
    assert min(V) == 4*H_star[n]
    assert min(V+q.k^2) == 4*(H_star[n]+mu_star[n]^2)
for v in six_split_axes, n = 1,...,6:
    group words by A*v*conjugate(A)
    assert double_fiber_count == expected(v,n)
    for each double fiber {A,B}:
        q = conjugate(A)*B
        assert |A*w_perp*conjugate(A)-B*w_perp*conjugate(B)|^2 == 4*|vec(q)|^2*|w_perp|^2
```

The first assertion sums over $i,j,k$ and the second over $i,j$. An integer search using the two-square condition separately checks $\mu_*$ in the table. At $v=i,n=2$, the chord and multiplicity pairs are $(8/5,4)$ and $(48/25,1)$. These finite checks support the all-depth proofs above without replacing them.

## One integer guard and the zero sampler {#ou-general-axis-guard-and-landau}

`MODEL / ARGUED` When double fibers exist, fix an oriented generator $g=u w u^{-1}$ and let $S$ be $u$ followed by the first letter of $w$, of length $h+1$. In the Schreier paths for inverse words, a pair of equal-depth representatives first shares the length-$h$ path and then separates along opposite directions of the cyclic core. Thus one path starts with $S$ and the other does not.

For the exact integer state $A$ retained separately, use the single fixed right-multiplication divisibility guard

$$
B_v(A)=\boldsymbol 1\left\{\frac{AS}{5^{h+1}}\in\mathbb Z^4\right\}.
$$

Primitive factorization makes this equivalent to $A^{-1}$ starting with the $h+1$ letters of $S$: each cancellation of adjacent conjugates in $AS$ extracts exactly one factor of five, while the remaining reduced product is nonzero modulo five. A double fiber has $n\ge h+1$, so the guard distinguishes its two representatives. For the $i$ axis choose $g=1-2i$, recovering the original $A(1-2i)/5$ guard. The exact state is the guard's input, and the direction identifies its fiber; the direction itself does not supply an integer state.

Fix $n\ge1$ and write $M=M_n$. Within each double fiber assign probabilities $(1\pm a\cos(\gamma\log x))/M$ to the words with guard one and zero, respectively, where $x>1$ and $0\le a\le1$. Give every singleton word probability $1/M$. Every direction's probability is independent of $\gamma,x$. Set $Y_\gamma=2B_v(A)-1$ on double fibers and zero on singletons. Then

$$
\mathbb E(Y_\gamma\mid\gamma)=\frac{2aC_n}{M}\cos(\gamma\log x),\qquad
\mathbb E(Y_\gamma^2\mid\gamma)=\frac{2C_n}{M}.
$$

Apply the [coordinate-axis fixed-base Landau argument](appendix-g-finite-clock-calibration.md#ou-norm-five-hopf-word-fibers), including its cited frozen classical RH. Counting positive zero ordinates with analytic multiplicity and keeping $n,x$ fixed gives

$$
\frac1T\sum_{0<\gamma\le T}\mathbb E(Y_\gamma\mid\gamma)
\longrightarrow-\frac{aC_n\Lambda(x)}{\pi\sqrt{x}\,M}.
$$

Here $\Lambda(x)=\log p$ when $x$ is a positive integral power of a prime $p$, and is zero at other $x>1$. For conditionally independent word draws, the variance of the observed sum divided by $T$ is at most $(2C_n/M)N(T)/T^2=O(\log T/T)$, giving the same limit in mean square. If $C_n=0$, the signed variable is identically zero. The model prescribes the word weights; arithmetic classification makes their coefficient exactly computable from $v$. This retains the geometric scope of the finite norm-five rotation model; physical clock paths and timing assumptions, and compilation into the native 64 rules, require their respective arguments.

### One exact directed axis and a noisy perpendicular companion {#ou-general-axis-companion-noise}

`MODEL` Fix known depth $n\ge1$, read $H_v(A)$ exactly, and prepare a labeled unit vector $e_\perp\perp v$ undergoing the same $R_A$. Its true companion reading is $W(A)=R_Ae_\perp$; the report $z\in\mathbb R^3$ satisfies the closed bound $\|z-W(A)\|_2\le\epsilon$, where $\epsilon\ge0$. Register the directions, companion label, and receiving reference. Noise may depend arbitrarily on the true word, and reports need not be unit vectors. Here the first axis is exact and identifies the fiber before the companion is used.

`ARGUED` For a nontrivial stabilizer, write $\alpha/5^{m/2}=e^{i\phi}$ under $\tau\mapsto i\sqrt{D'}$, and retain $\alpha^k=s'_k+t_k\tau$. In class $j$ of the fiber count, $k=2j/m$ is a positive integer. The relative rotation is $g^{\pm k}$, so the exact distance between the two unit companion centers is

$$
\delta_j=2|\sin(k\phi)|
=\frac{2|t_k|\sqrt{D'}}{5^j}.
$$

This is the chord of a perpendicular unit vector rotated by $2k\phi$ about $v$, independent of its choice in the perpendicular plane. Given the exact fiber, both guard signs can be recovered correctly for every allowed report if and only if $\delta_j>2\epsilon$. Disjoint balls give a unique allowed center. If $\delta_j\le2\epsilon$, their midpoint is an allowed report for either true word, including at equality. This action may use the true word; the conclusion is zero-error existence or impossibility within each fiber.

The exact number of double fibers with safely recoverable signs, and the corresponding number of words, are therefore

$$
\begin{aligned}
R_{n,\epsilon}
&=\sum_{\substack{1\le j\le n-h\\m\mid2j}}
a_{n-h-j}\,
\boldsymbol1\{|t_{2j/m}|\sqrt{D'}>\epsilon5^j\},\\
\#\{\text{safe sign words}\}&=2R_{n,\epsilon}.
\end{aligned}
$$

Singleton words are recovered from the first axis. If $C_n=0$, including a trivial stabilizer or a depth before the first collision, set $R_{n,\epsilon}=0$ directly: the first axis already determines every word, and no $\phi$ is needed. At $\epsilon=0$, $R_{n,0}=C_n$; at $\epsilon\ge1$, $R_{n,\epsilon}=0$. Under a uniform word prior and worst allowed noise that may depend on the true word, the optimal error is exactly $(C_n-R_{n,\epsilon})/M$. A common midpoint forces an error on at least one equal-weight word per erased fiber; always guessing one representative attains this bound.

**Recovering the signed zero sampler.** Keep the word weights above. Output the decoded $2B_v(A)-1$ on safe double fibers and zero on all other fibers, calling this $\widehat Y_\gamma$. The weights are nonnegative, each double fiber has mass $2/M$, and the total mass is $(M-2C_n)/M+2C_n/M=1$. For every allowed noise, the decoded variable equals the function of the word alone

$$
f_{n,\epsilon}(A)=
\begin{cases}
2B_v(A)-1,&A\text{ lies in a safe double fiber},\\
0,&\text{otherwise}.
\end{cases}
$$

Arbitrary bounded companion noise therefore adds no randomness to this variable. Word draws need only be conditionally independent given the ordinates; noise need not be independent, centered, or drawn from a fixed distribution. Summing within pairs gives

$$
\begin{aligned}
\mathbb E(\widehat Y_\gamma\mid\gamma)
&=\frac{2aR_{n,\epsilon}}M\cos(\gamma\log x),\\
\mathbb E(\widehat Y_\gamma^2\mid\gamma)
&=\frac{2R_{n,\epsilon}}M.
\end{aligned}
$$

The existing [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) enters through $x^\rho=\sqrt{x}e^{i\gamma\log x}$. Divide the [fixed-$x$ Landau estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) by $T\sqrt{x}$ and take real parts to obtain $T^{-1}\sum_{0<\gamma\le T}\cos(\gamma\log x)\to-\Lambda(x)/(2\pi\sqrt{x})$. Thus, with $n,x,\epsilon$ fixed and word draws counted with analytic multiplicity,

$$
\begin{aligned}
\frac1T\sum_{0<\gamma\le T}\widehat Y_\gamma
&\longrightarrow-\frac{aR_{n,\epsilon}\Lambda(x)}{\pi\sqrt{x}\,M}
\quad\text{in mean square},\\
\operatorname{Var}\left(\frac1T\sum_{0<\gamma\le T}\widehat Y_\gamma\right)
&\le\frac{2R_{n,\epsilon}}M\frac{N(T)}{T^2}
=O(\log T/T).
\end{aligned}
$$

This is a sum of the same deterministic function on independent word samples. The variance bound and the Landau limit of its expectation prove the mean-square conclusion without a depth limit. Geometry determines $R_{n,\epsilon}$; the zero ordinates, angular coupling, and word weights remain part of the specified model.

**An exact small-depth example.** At $v=i,n=2$, $M=30$. Four of the five double fibers have chord $8/5$, and the fifth has chord $48/25$. The first four have tail length one; the fifth has tail length two, where $(1+2i)^4=-7-24i$ gives $48/25$. At $\epsilon=4/5$ the first four are erased at the boundary and only the fifth is safe. Hence $R_{2,4/5}=1$, the sampler coefficient is $-a\Lambda(x)/(30\pi\sqrt{x})$, and the worst-noise optimal error under the uniform prior is $4/30=2/15$.

**A noise-loss bound at every depth.** For a nontrivial stabilizer and $\epsilon>0$, put $L=n-h$ and

$$
J=\max\left(1,\left\lceil\log_5\frac{2\sqrt{D'}}\epsilon\right\rceil\right).
$$

Since $t_k$ is nonzero and even, $|\sin(k\phi)|=|t_k|\sqrt{D'}/5^j\ge2\sqrt{D'}/5^j$. Erasure therefore requires $j\ge J$. If $L<J$ there is no erasure. If $L\ge J$, ignoring $m\mid2j$ only increases the erased count. Use $a_{L-j}=4\cdot5^{L-j-1}$ for $j<L$ and $a_0=1$ at $j=L$ to obtain

$$
\begin{aligned}
\frac{C_n-R_{n,\epsilon}}{M_n}
&\le\frac23\,5^{-h}\sum_{j=J}^{L-1}5^{-j}
+\frac56\,5^{-n}\\
&=\frac56\,5^{-h-J}
\le\frac{5\epsilon}{12\sqrt D}.
\end{aligned}
$$

This bound is not claimed optimal; it holds at every fixed depth. The RH inference here always uses one fixed depth for all ordinates in the cutoff. Choosing depth as a function of the cutoff would require a separate normalization and limiting argument. A physical interpretation still requires constructed paths, transport, registration, and noisy readings. Executing the sampler also requires a compilation into the [native 64 dual-sided rules](appendix-a-arc-body-transport.md#ou-short-waist-native-replay); the alphabet and spacing do not supply that construction.

## Inverse-mass sampling with varying settings {#ou-general-axis-varying-sampler}

`MODEL` For each cutoff $T\ge2$, choose deterministic depth $n_T\ge1$, noise bound $\epsilon_T\ge0$, base $x_T$ in a fixed compact subset of $(1,\infty)$, and a primitive axis $v_T$ with positive safe mass

$$
p_T=\frac{2R_{n_T,\epsilon_T}}{M_{n_T}}>0.
$$

Fix the same coupling $a\in[0,1]$ throughout. All settings are shared by one cutoff row: draw words independently conditional on the positive zero ordinates $0<\gamma\le T$, counted with analytic multiplicity, using the [companion-noise model](#ou-general-axis-companion-noise). Put $Y_{T,\gamma}=f_{n_T,\epsilon_T}(A_{T,\gamma})\in\{-1,0,1\}$, with the axis understood in $f$. The deterministic decoder preserves both moments and within-row independence even when the allowed noises correlate. No independence between different rows is required. Define

$$
Z_T=\frac1{Tp_T}\sum_{0<\gamma\le T}Y_{T,\gamma},\qquad \mu_T=\mathbb E Z_T.
$$

`ARGUED` **Inverse-mass theorem and Landau profile.** For this statistic, mean-square error about its true mean tends to zero exactly when $Tp_T/\log T\to\infty$. Under the same [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis), the mean has the uniform profile

$$
\mu_T=-\frac{a\Lambda(q_T)}{2\pi\sqrt{x_T}}
\operatorname{sinc}\!\left(T\log\frac{x_T}{q_T}\right)
+O\!\left(\frac{\log^2T}{T}\right),\qquad
\operatorname{sinc}(u)=\begin{cases}\sin u/u,&u\ne0,\\1,&u=0.\end{cases}
$$

Here $q_T$ is the nearest prime power to $x_T$ in ordinary distance, with either choice allowed at a tie, as in [C.1's sharp Landau estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff). In particular, for a fixed prime power $q$ and $x_T=q\exp(u_T/T)$ with $u_T\to u\in\mathbb R$,

$$
\mu_T\longrightarrow-\frac{a\Lambda(q)}{2\pi\sqrt q}\operatorname{sinc}(u).
$$

The mean tends to zero if $x_T\to q$ but $|T\log(x_T/q)|\to\infty$, or if $x_T$ tends to a non-prime-power greater than one. In each of these cases, under $Tp_T/\log T\to\infty$, $Z_T$ converges in mean square to the stated mean limit.

**Proof of the moments and limits.** The companion decoder gives $\mathbb E Y_{T,\gamma}=ap_T\cos(\gamma\log x_T)$ and $\mathbb E Y_{T,\gamma}^2=p_T$. Independence within a row therefore gives the exact identities

$$
\begin{aligned}
\mu_T&=\frac aT\sum_{0<\gamma\le T}\cos(\gamma\log x_T),\\
\operatorname{Var}(Z_T)&=\frac{N(T)}{T^2p_T}
-\frac{a^2}{T^2}\sum_{0<\gamma\le T}\cos^2(\gamma\log x_T).
\end{aligned}
$$

Riemann–von Mangoldt gives $N(T)\sim T\log T/(2\pi)$. The subtracted term is between zero and $a^2N(T)/T^2=O(\log T/T)$ and hence tends to zero. Thus $\mathbb E|Z_T-\mu_T|^2\to0$ if and only if $Tp_T/\log T\to\infty$. Under RH, divide C.1 by $T\sqrt{x_T}$ and take real parts: $T^{-1}\operatorname{Re}J_T(v)=\operatorname{sinc}(Tv)$. Its bound is $O(\log^2T/T)$ uniformly on the fixed compact set, proving the profile. Near a fixed prime power the nearest choice is eventually that power. Near a non-prime-power limit, the nearest choices lie in a finite set and their logarithmic distances from $x_T$ are bounded away from zero. The decay of sinc proves the asserted zero limits. Finally, for any fixed $\mu$, $\mathbb E|Z_T-\mu|^2=\operatorname{Var}(Z_T)+|\mu_T-\mu|^2$ combines the mean and variance conclusions.

**Geometric form of the criterion.** In each positive row let $L=n_T-h$, let $j_*$ be the first safe admissible class, and put $d_*=h+j_*$. Here $h,m$ are the row's centralizer data, and admissibility means $1\le j\le L$ and $m\mid2j$. From the exact class counts, an ordinary safe class $j<L$ contributes

$$
\frac{2a_{L-j}}{M_{n_T}}=\frac43\,5^{-(h+j)},
\qquad
\frac{2a_0}{M_{n_T}}=\frac53\,5^{-n_T}
\quad\text{at the terminal class }j=L.
$$

The first safe class alone gives the lower bound below, also when terminal. For the upper bound include every class from $j_*$ through $L$, whether admissible or safe or not. The full geometric tail, including its terminal term, gives

$$
\frac43\,5^{-d_*}\le p_T\le
\frac43\,5^{-h}\sum_{j=j_*}^{L-1}5^{-j}+\frac53\,5^{-n_T}
=\frac53\,5^{-d_*}.
$$

Consequently the exact consistency condition is

$$
\log_5(T/\log T)-d_*\longrightarrow+\infty.
$$

**Gaussian boundary and its attainable scope.** Along any sequence of positive rows with $Tp_T/\log T\to c\in(0,\infty)$, the variance identity gives $\operatorname{Var}(Z_T)\to1/(2\pi c)$. Each centered summand in $Z_T$ has absolute value at most $2/(Tp_T)\to0$. For every fixed positive Lindeberg threshold all summands are therefore eventually below it; since the total variance tends to a positive constant, the triangular-array Lindeberg theorem yields

$$
Z_T-\mu_T\ \xrightarrow{\mathrm d}\ \mathcal N\!\left(0,\frac1{2\pi c}\right).
$$

If $\mu_T\to\mu$ along this sequence, we may add that mean limit to obtain $Z_T\xrightarrow{\mathrm d}\mathcal N(\mu,1/(2\pi c))$.

A positive critical ratio cannot hold across **all sufficiently large heights**, even if axes vary. Indeed all positive masses lie in the bands $[\frac43 5^{-d},\frac53 5^{-d}]$ with integer $d$. For any $c>0$, choose increasing $T_r\to\infty$ solving

$$
c\frac{\log T_r}{T_r}=\frac23\,5^{-r}.
$$

Every positive mass is then at most half this target (bands $d\ge r+1$), or at least twice it (bands $d\le r$). Hence the ratio cannot converge to $c$ over all heights. Rounding $T_r$ to integer cutoffs preserves the obstruction, since the relative change of $\log T_r/T_r$ tends to zero. This assertion assumes positive rows at every sufficiently large cutoff; it does not exclude a critical limit on a selected subsequence of positive rows.

In fact every $c>0$ is attainable on subsequences for any fixed nontrivial axis with the centralizer data above. Set $b=m/\gcd(m,2)$, so admissible $j$ are the positive multiples of $b$. If $\phi/\pi$ were rational, $g$ would have finite rotation order, contrary to freeness. Irrational rotation therefore makes the half-chords $|\sin(2j\phi/m)|$ have infinitely many strict records approaching one. At successive record indices $j_r$, take $n_r=h+j_r$ and let $\epsilon_r$ be the maximum earlier admissible half-chord (zero if none). The strict safety inequality selects only the terminal class, so $p_r=(5/3)5^{-n_r}$. Choose $T_r\to\infty$ solving $T_rp_r/\log T_r=c$, optionally rounding to integers. The centered Gaussian limit follows; a limiting mean may be added whenever it exists, for example at a fixed base.

## Testing two spectral preparations with hidden or disclosed ordinates {#ou-general-axis-hidden-zero-testing}

`MODEL / ARGUED` How many fresh observations distinguish two known spectral preparations? With the ordinate hidden, the exact experiment is a ternary sign experiment with erasures; its critical risk is Gaussian on the scale $K_Tp_T/\log^2T$. Recording the ordinate changes the consistency scale to $K_Tp_T$. The [prime calibration in Appendix A](appendix-a-ordered-mark-native-optimum.md#ou-ordered-fixed-fractran) already gives the hidden-ordinate sign risk, and [growing-prime calibration](appendix-a-ordered-mark-native-optimum.md#ou-ordered-growing-prime-calibration) gives sharp call constants in its preparation class. Here we use the norm-five fibers of the [companion-noise section](#ou-general-axis-companion-noise) and the Landau profile of the [varying-settings section](#ou-general-axis-varying-sampler) to compare two bases in one fixed observation contract.

**Sampling and recorded data.** Fix $T$ with $N(T)>0$, where $N(T)$ counts positive zero ordinates through $T$ with analytic multiplicity. One unknown hypothesis $i\in\{0,1\}$ is fixed for all $K\ge0$ trials, with equal prior probabilities. The two known hypotheses differ only in $x_{i,T}>1$. They share the primitive axis, depth $n\ge1$, companion, registered receiving frame, closed noise radius $\epsilon$, and coupling $a\in[0,1]$. Write

$$
M=6\cdot5^{n-1},\qquad R=R_{n,\epsilon},\qquad p=\frac{2R}{M}.
$$

On each trial independently draw a uniform ordinate from this multiplicity-counted roster, **with replacement**, then a fresh word with the conditional weights specified above: singleton weight $1/M$, and weights $(1\pm a\cos(\gamma\log x_{i,T}))/M$ on the guard-one/guard-zero representatives of every double fiber. The instrument records only the exact first directed axis $H_v(A)$ and the companion report $z$, with $\|z-W(A)\|_2\le\epsilon$. It records no integer state, guard, phase, timing, or ordinate. Noise may depend on the true word and may correlate across trials. The choice to sample independently with replacement is part of this model; it is different from drawing one word at each ordinate in the preceding section.

**Theorem (finite risk and hidden-ordinate boundary).** Define

$$
\theta_{i,T}=\frac a{N(T)}\sum_{0<\gamma\le T}\cos(\gamma\log x_{i,T}),\qquad
b_i=\frac{1+\theta_{i,T}}2.
$$

Let $R^*_{T,K}$ be the infimum over decision rules of the supremum over admissible noise of the equal-prior error. The robust decoder $Y=f_{n,\epsilon}(A)$ has probabilities

$$
\Pr_i(Y=0)=1-p,\qquad
\Pr_i(Y=+1)=\frac p2(1+\theta_{i,T}),\qquad
\Pr_i(Y=-1)=\frac p2(1-\theta_{i,T}).
$$

The raw experiment has exactly the same minimax risk as $K$ independent draws of this ternary variable. In particular, with $B_{j,b}(s)=\binom js b^s(1-b)^{j-s}$ interpreted as a binomial probability mass also at $b=0,1$,

$$
R^*_{T,K}=\frac12\sum_{j=0}^K\Pr\{J=j\}
\sum_{s=0}^j\min\{B_{j,b_0}(s),B_{j,b_1}(s)\},
\qquad J\sim\operatorname{Bin}(K,p).
$$

Conditionally on $J=j$, the number $S$ of positive signs has law $\operatorname{Bin}(j,b_i)$. This count formula includes $p=0$, $K=0$, and equal finite biases $\theta_{0,T}=\theta_{1,T}$, each giving risk $1/2$. Zero-probability counts are handled by their masses, without undefined log likelihoods.

For the asymptotic assertion assume the same [classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) and [C.1 estimate](../en/appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) as above. Allow common geometry to vary with $T$, giving $p_T$, while $a$ stays fixed. For fixed prime powers $q_i>1$, take $x_{i,T}=q_i\exp(u_{i,T}/T)$ with $u_{i,T}\to u_i$. Then

$$
\theta_{i,T}\log T\longrightarrow\beta_i
=-\frac{a\Lambda(q_i)}{\sqrt{q_i}}\operatorname{sinc}(u_i),
\qquad \operatorname{sinc}(0)=1.
$$

A fixed non-prime-power base greater than one instead has $\beta_i=0$. If $\delta=\beta_1-\beta_0\ne0$, then, for $\kappa\in[0,\infty]$,

$$
\frac{K_Tp_T}{(\log T)^2}\longrightarrow\kappa
\quad\Longrightarrow\quad
R^*_{T,K_T}\longrightarrow
\Phi\!\left(-\frac{|\delta|\sqrt\kappa}{2}\right),
$$

where $\Phi$ is the standard normal distribution function, with values $1/2$ at $\kappa=0$ and $0$ at $\kappa=\infty$. Every finite positive $\kappa$ is attainable by rounding $K_T=\kappa(\log T)^2/p_T$ when $p_T>0$; zero and infinite limits are attainable as well. No asymptotic conclusion for equal $\beta_i$ is asserted here; the finite formula still applies.

**Proof, step 1: a common channel for the full raw record.** On a safe double fiber the closed companion balls are disjoint, so the robust sign is correct for every admissible report; all other fibers decode to zero. Thus decoding gives the stated independent ternary variables even under correlated noise, and a ternary Bayes rule supplies the upper bound on minimax risk.

For the lower bound use one common deterministic noise map: report the exact companion on singleton and safe fibers, and the midpoint of the two centers on every unsafe double fiber. The latter is admissible precisely because its half-chord is at most $\epsilon$. Under this map, conditional on either nonzero decoded sign, the raw record is uniform over the $R$ corresponding safe representatives. Conditional on zero, each singleton record has mass $(1/M)/(1-p)$ and each unsafe midpoint record has mass $(2/M)/(1-p)$. These conditional laws do not depend on $i$: the pair weights cancel on unsafe fibers and have the same sign factor on every safe fiber. When $R>0$ but a sign has zero probability (including $\theta_i=\pm1$), define its unused kernel branch to be the same uniform law on its $R$ representatives. At $p=0$ choose arbitrary unused nonzero branches; only the zero branch is needed. This is one common kernel from symbols to raw records. Applied independently in each trial it simulates the entire raw law under this admissible map. A raw decision rule therefore cannot beat ternary Bayes risk there. The matching upper and lower bounds prove equality, including against the larger class of correlated noises. Positions of nonzero symbols are hypothesis-independent, and sign order conditional on $(J,S)$ is uniform under both hypotheses; grouping the product masses gives the finite formula.

**Step 2: affinity and the two endpoints.** C.1, RH, and $N(T)\sim T\log T/(2\pi)$ give the displayed $\beta_i$. Put $\Delta=\theta_{1,T}-\theta_{0,T}$ and suppress $T$ temporarily. The exact one-trial affinity is

$$
A=1-p+\frac p2\left(\sqrt{(1+\theta_0)(1+\theta_1)}
+\sqrt{(1-\theta_0)(1-\theta_1)}\right).
$$

Rationalizing the two square-root differences gives

$$
\begin{aligned}
1-A&=\frac{p\Delta^2}{4}\left[
\frac1{(\sqrt{1+\theta_1}+\sqrt{1+\theta_0})^2}
+\frac1{(\sqrt{1-\theta_1}+\sqrt{1-\theta_0})^2}\right]\\
&=\frac{p\Delta^2}{8}(1+o(1)).
\end{aligned}
$$

The last line uses $\theta_i=O(1/\log T)$; it is uniform in $p$. For product laws $P,Q$, the Appendix A affinity inequalities read

$$
1-A^K\le\operatorname{TV}(P,Q)\le\sqrt{1-A^{2K}},\qquad
\frac{1-\sqrt{1-A^{2K}}}{2}\le R^*_{T,K}\le\frac{A^K}{2}.
$$

Since $\Delta\log T\to\delta$, $Kp\Delta^2\to\kappa\delta^2$. For $\kappa=0$, $A^K\to1$ and the lower bound tends to $1/2$; for $\kappa=\infty$, $A^K\to0$ and the upper bound tends to zero.

**Step 3: the Gaussian constant.** Suppose $0<\kappa<\infty$. Eventually $|\theta_i|<1$, so for a retained sign $s\in\{-1,1\}$ the log likelihood of hypothesis one against zero is

$$
\log\frac{1+s\theta_1}{1+s\theta_0}
=s\Delta-\frac{\theta_1^2-\theta_0^2}{2}
+O\!\left(|\Delta|\max_i|\theta_i|^2\right);
$$

an erased symbol contributes zero. With $U=\sum_{r=1}^K Y_r$, summing gives, under hypothesis $i$,

$$
L=\frac{2i-1}{2}J\Delta^2+\Delta(U-\theta_iJ)
+O\!\left(J|\Delta|\max_i|\theta_i|^2\right).
$$

Here $Kp\to\infty$ and $\operatorname{Var}(J)\le Kp$, hence $J/(Kp)\to1$ in probability. The remainder is $O_{\Pr}(1/\log T)$. The independent centered marked signs $Y_r-\theta_i|Y_r|$ have variance $p(1-\theta_i^2)$ and absolute value at most two. Dividing each by $\sqrt{Kp}$ bounds it by $2/\sqrt{Kp}\to0$, so scalar Lindeberg applies and their sum divided by $\sqrt{Kp}$ converges to a standard normal. Consequently

$$
L\ \xrightarrow{\mathrm d}
\mathcal N\!\left(\frac{2i-1}{2}\kappa\delta^2,\kappa\delta^2\right).
$$

The limiting laws have no atom at zero. Selecting hypothesis one for positive $L$, with any tie rule, yields the stated equal-prior limit. Rounding budgets changes $Kp/\log^2T$ by at most $p/\log^2T\to0$. Taking $K=0$ or rounding $(\log T)^3/p_T$ supplies the two endpoint examples.

**Step 4: what changes when the ordinate is disclosed.** Consider a second instrument that records $(\gamma,H_v(A),z)$ on each trial, with the same sampling and noise contract. It still records no other state, phase, or timing. Conditional on $\gamma$, step 1 gives the same common-channel reduction, now with sign mean $a c_i(\gamma)$, where

$$
c_i(\gamma)=\cos(\gamma\log x_{i,T}),\qquad
Z_T=\mathbb E_\gamma\bigl(c_1(\gamma)-c_0(\gamma)\bigr)^2.
$$

Take fixed centers $q_i>1$, not necessarily prime powers, and $x_{i,T}=q_i\exp(u_{i,T}/T)$ with bounded $u_{i,T}\to u_i$. Under the same RH and C.1 inputs,

$$
Z_T\longrightarrow
\begin{cases}
1,&q_0\ne q_1,\\
1-\operatorname{sinc}(u_1-u_0),&q_0=q_1.
\end{cases}
$$

To verify this limit, expand each $\cos^2$ as $(1+\cos(2\cdot))/2$ and $2c_0c_1$ as the sum of cosines at the sum and difference frequencies. C.1 divided by $\sqrt{x}N(T)$ makes every normalized cosine average tend to zero uniformly when the exponential of its positive frequency stays in a compact subset of $(1,\infty)$. Negative frequencies are treated by conjugation. This covers the squared and sum terms, and also the difference term when the centers differ. At a common center, that difference frequency is $(u_{1,T}-u_{0,T})/T$. The zero count gives $N(sT)/N(T)\to s$ for $0<s\le1$, so the multiplicity-weighted empirical distribution of $\gamma/T$ converges to uniform measure on $[0,1]$. Uniform convergence of the bounded-detuning cosine functions then gives $\int_0^1\cos((u_1-u_0)t)\,dt=\operatorname{sinc}(u_1-u_0)$, proving the formula.

For fixed $a>0$ and distinct limiting profiles (different centers, or a common center with $u_1\ne u_0$), this limit is positive, since $\operatorname{sinc}(u)<1$ for $u\ne0$. The following score uses only the disclosed record and robust decoding:

$$
V=(c_1-c_0)\left[Y-\frac a2(c_0+c_1)|Y|\right],\qquad
\mathbb E_iV=\frac{2i-1}{2}ap_TZ_T,\qquad
\mathbb E_iV^2\le16p_T.
$$

Indeed $\mathbb E_i(Y\mid\gamma)=ap_Tc_i$ and $\mathbb E_i(|Y|\mid\gamma)=p_T$ give the mean; $|c_1-c_0|\le2$ and the bracket has magnitude at most two on a retained sign, and is zero otherwise. Independent sampling makes these scores independent for every allowed noise, since the decoded signs are noise-independent. Selecting the sign of $\sum V$ has error at most $64/(a^2K_Tp_TZ_T^2)$ under either hypothesis, by Chebyshev. Thus $K_Tp_T\to\infty$ suffices uniformly over admissible noise.

It is also necessary for consistency in this model. The existing class counts give

$$
C_n\le\sum_{d=0}^{n-1}a_d=5^{n-1},\qquad
p_T=\frac{2R}{M}\le\frac{2C_n}{6\cdot5^{n-1}}\le\frac13.
$$

Under the common midpoint map, the event of $K$ erased symbols has probability $(1-p_T)^K$ and identical conditional raw laws under both hypotheses, including the disclosed ordinates: erasure probability $1-p_T$ is independent of $\gamma$. Therefore $R^*_{T,K}\ge(1-p_T)^K/2$ also for this instrument. Since $-\log(1-p)\le3p/2$ for $0\le p\le1/3$, a bounded subsequence of $K_Tp_T$ prevents risk from tending to zero. For positive rows and distinct profiles with $a>0$, disclosed-ordinate consistency is therefore equivalent to $K_Tp_T\to\infty$. For the hidden instrument with $\delta\ne0$, the affinity and Gaussian limits show instead that consistency is equivalent to $K_Tp_T/\log^2T\to\infty$ (apply them on bounded subsequences for necessity). At a common center with opposite nonzero detunings, the leading hidden means agree because sinc is even, yet the disclosed profiles remain distinct. The disclosed result applies there; the hidden unequal-$\beta$ theorem does not. If $a=0$, both instruments have identical laws under the common channel and minimax risk $1/2$ for every budget. Recording the ordinate is an additional model resource; these statistical conclusions do not construct a physical sampler or readout.

`CERT` **Finite probability control.** At $v=i,n=2,\epsilon=4/5$, $p=1/15$. Use rational surrogate biases $\theta_0=-1/5$, $\theta_1=1/3$. On denominator $450$, the common midpoint channel has 26 raw records: 20 singleton weights $(15,15)$, four erased midpoint weights $(30,30)$, one safe positive weight $(12,20)$, and one safe negative weight $(18,10)$, listing hypothesis-zero/one numerators. The ternary weights are $(420,420),(12,20),(18,10)$. For each $K=0,1,2,3,4$, enumerate raw sequences and ternary sequences, multiply their integer weights, sum the smaller of the two hypothesis products, and divide by $2\cdot450^K$. Grouping instead by $(J,S)$ in the displayed binomial formula gives exactly the same rational risk; at $K=1$ it is $221/450$. This recipe reproduces the finite control with integer arithmetic. It checks the probability reduction for these surrogate biases, without identifying them with an actual finite zeta roster or certifying the asymptotic theorem.

## Sources and scope {#ou-general-axis-sources}

The six-letter tree structure belongs to the norm-prime quaternion method of Lubotzky, Phillips, and Sarnak; see [*Ramanujan graphs*](https://doi.org/10.1007/BF02126799). The norm-five factorization needed here has been proved above and uses no spectral-gap result from that paper. Proper ideal classes of quadratic orders supply existence of the period; the normalization modulo two, lengths of powers, and fixed-depth counts are proved on this page.

The [earlier ordinary ideal class order result](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-native-prime-axis-class-order) concerns the full prime shell with $p\nmid D$. Here the six-letter alphabet and odd-scalar, even-vector spinors require $m$. For the original coordinate-axis decoding see [PR #7037](https://github.com/the-omega-institute/trureturing-books/pull/7037); for the general stabilizer and graph count see the [arithmetic deduction in #6171](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7394089778). This page supplies the bridge from the ideal period to $(c,\ell)=(h,m)$ and its complete proof dependencies.
