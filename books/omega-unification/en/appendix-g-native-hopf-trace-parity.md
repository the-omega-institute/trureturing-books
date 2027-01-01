# Odd and even projector traces at the parallel Hopf normal

At the parallel Hopf normal, exact lag-one matching forces a three-state orbit. Every odd ordered projector-trace expectation is then determined by normalized-state joint distributions of one lower order. Even orders behave differently: a fixed 725-row native table gives identical three-point distributions and unequal four-projector means, uniformly over all clocks in the observation plane. The [near-parallel stability theorem](appendix-g-native-hopf-parallel-stability.md#ou-native-hopf-parallel-stability-theorem) quantifies how the triple-trace rigidity is lost away from this endpoint.

## The model and observations

Fix $\sigma=(1,1,1)$, $s=\sigma/\sqrt3$, and the original signed native right-factor class. The native map fires its first integral row. A nonidentity normalized step has the form $x\mapsto\ell x\bar r_\tau$, with $\ell=(1+\alpha)/2$, $\alpha\in\{-1,1\}^3$, and $r_\tau=(1+\tau)/2$, $\tau=\pm\sigma$. For a real unit $n$, put $P=n^\perp$, $b=|n\cdot\sigma|$, and $\alpha_*(b)=\arccos(-(b-1)^2/[4(2-b)])$. Full integer states include phase tags; the joint laws below observe normalized states with their signs, without observing the integer tags. Equality of these joint laws is stronger than equality of lower-order scalar trace expectations.

For the finite constructions, use the frozen 23-mask cyclic mismatch matrix $D$, target $d(T)$, and inverse weights $\mu(T)=D^{-1}d(T)$, with $\mu_j(T)>0$ and $\sum_j\mu_j(T)<9/10$. All matching assertions retain the hypotheses of this pinned spectral input. [Sharp-angle theorem and frozen mask data](https://github.com/the-omega-institute/trureturing-books/blob/a9a1f96b1d67b01400b81b100e305c1be4d64c25/books/omega-unification/en/appendix-g-native-hopf-lift-infimum.md)

## Odd-order recovery from orbit rigidity {#ou-native-hopf-odd-recovery-theorem}

::: {.theorem #thm-ou-native-hopf-odd-recovery title="Odd-order recovery at the parallel normal" status="written-proof" proof="pf-ou-native-hopf-odd-recovery" repository="https://github.com/the-omega-institute/trureturing-books" source="The odd-order recovery theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4668"}
Let $P=s^\perp$. A stationary law matching its positive signed lag-one deficit with its Hopf deficit at every unit axis in $P$ has almost every normalized trajectory in one right orbit $x\{1,q,q^{-1}\}$, where $q=(-1-\sigma)/2$ has order three. For every unit clock $u$, odd $m\ge3$, and ordered time list $t_1,\ldots,t_m$, the expected complex ordered $m$-projector trace is determined by all ordered normalized-state laws of at most $m-1$ coordinates from that list. Repeated times are allowed. In particular, two such stationary laws with equal ordered pair laws at lags one and two have equal expected triple traces at times $0,1,2$. The hypothesis requires exact matching at lag one; no all-lag matching or angle restriction is needed.
:::

::: {.proof #pf-ou-native-hopf-odd-recovery}

### The complete parallel orbit argument

Use the loss-weighted adjacent law $\beta$ with density $(1-c)/d_1$, where $c$ is the signed relative scalar and $d_1>0$ is the signed deficit. Write $\nu=-\mathbb E_\beta c$ and $M=\mathbb E_\beta[ww^{\mathsf T}/(1-c)]$, orienting the relative imaginary part so that $\sigma\cdot w=c-1$. Lag-one exactness gives

$$
\operatorname{tr}M=1-\nu,\qquad
s^{\mathsf T}Ms=(1+\nu)/3,\qquad
M|_P=(1/2-\nu)I_P .
$$

Taking the full trace in $\mathbb R s\oplus P$ gives $1-\nu=(1+\nu)/3+2(1/2-\nu)$, hence $\nu=1/2$. The signed constraint and $\|w\|^2=1-c^2$ imply $(c-1)^2\le3(1-c^2)$, so every contributing native scalar satisfies $c\ge-1/2$. Its loss-weighted mean is $-1/2$; therefore $c=-1/2$ almost surely on contributing steps. Equality in the signed constraint gives $w=-\sigma/2$. Undoing the orientation, each contributing step is right multiplication by $q=(-1-\sigma)/2$ or $q^{-1}=(-1+\sigma)/2$. A zero-deficit step has $c=1$ and leaves the normalized state unchanged. Since $q^3=1$, stationarity and the countable intersection of these probability-one adjacent events put the whole trajectory in one orbit $x\{1,q,q^2\}$.

For a fixed clock, the three orbital Bloch vectors lie in a common affine plane. Take their centroid $a$ as the orbital reference point. For any three of these vectors $p_0,p_1,p_2$, multilinearity gives

$$
\det[p_0,p_1,p_2]
=\det[a,p_1,p_2]+\det[a,p_2,p_0]+\det[a,p_0,p_1],
$$

because $\det[p_0-a,p_1-a,p_2-a]=0$. The normalized state identifies its orbit, so the same choice of $a$ works for both laws. Each summand is a function of one ordered normalized-state pair. Equality of the three corresponding pair distributions determines the expected determinant; the real triple trace is already fixed by the pairwise Bloch dot-product means. For consecutive triples, stationarity reduces the required pair gaps to one and two.

### All odd orders

For a unit clock $u$, put $H_s(x)=xs\bar x$, $H_u(x)=xu\bar x$. Use $\mathcal P(v)=(I+v\cdot\boldsymbol{\sigma})/2$, with $\boldsymbol{\sigma}$ the three Pauli matrices. The orbital axis $h=H_s(x)$ is constant along the trajectory and is recoverable from each individual normalized state. So is its centroid $a=(u\cdot s)h$. For each time $t$, write

$$
P_t=\mathcal P(H_u(x_t)),\qquad
B=\mathcal P(a),\qquad
T_t=P_t-B=\tfrac12(H_u(x_t)-a)\cdot\boldsymbol{\sigma}.
$$

The vector $H_u(x_t)-a$ is perpendicular to $h$, since $H_u(x_t)\cdot h=u\cdot s$. Thus the involution $U=h\cdot\boldsymbol{\sigma}$ anticommutes with $T_t$. For any odd $m\ge3$, and any ordered time list $t_1,\ldots,t_m$, cyclicity of trace and $U^2=I$ give

$$
\operatorname{tr}(T_{t_1}\cdots T_{t_m})
=\operatorname{tr}(UT_{t_1}\cdots T_{t_m}U)
=(-1)^m\operatorname{tr}(T_{t_1}\cdots T_{t_m})=0 .
$$

Expanding $\operatorname{tr}\prod_{i=1}^m(B+T_{t_i})$ in the given order leaves only terms indexed by proper subsets of the $m$ time positions. A term with a nonempty subset uses the states at those positions alone, because $B$ can be computed from any one of them. The empty-subset term $\operatorname{tr}(B^m)$ can be read from any one observed state. Consequently the expected complex trace is determined by all ordered normalized-state laws of at most $m-1$ coordinates from the specified time list. The argument also applies when times coincide, or when an axial clock makes every $T_t$ zero.

:::

At an axial clock $u=\pm s$, each projector is constant on its orbit, so all lengths have trace one. For a nonaxial clock the even-order construction below gives a positive gap at the exact parallel normal. The odd-order recovery uses just exact lag-one matching; the even witnesses also use the frozen target and positive mask margins.

## Even-order separation {#ou-native-hopf-even-order-theorem}

::: {.theorem #thm-ou-native-hopf-fourth-trace title="Equal three-point laws with unequal four-projector traces" status="written-proof" proof="pf-ou-native-hopf-fourth-trace" repository="https://github.com/the-omega-institute/trureturing-books" source="The even-order separation theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4667"}
There is a fixed 725-row original table and a constant $\epsilon>0$ independent of $P,T,\delta$ such that, for every observation plane, frozen span $T$, and strict angular slack $\delta>0$, two stationary laws with full-state period at most 41 exactly match all 23 signed and whole-plane Hopf targets and have maximum sampled signed angle strictly below $\alpha_*(b)+\delta$. Their ordered normalized-state joint distributions at any three times agree. For every unit clock $u\in P$, the even law's expected ordered four-projector trace at times $0,1,2,3$ exceeds the odd law's by a real number at least $\epsilon/16$. The same two laws work for all these clocks. If $b=\sqrt3$, they work at the exact angle $2\pi/3$ with difference $3\epsilon/32$.

For each even $4\le l\le40$, there is a separate table with $711+2^l-2$ rows and an order-specific constant $\epsilon_l>0$. Its two stationary laws have full-state periods at most 41, have equal ordered normalized-state joint laws at any $l-1$ times, and satisfy the same matching at the 23 prescribed lags and the same angle bounds. Their consecutive ordered $l$-projector mean gap is at least $\epsilon_l\,2^{2-3l/2}$ for every unit clock in $P$; at the exact parallel angle it equals $\epsilon_l(2/3)2^{2-l}(3/4)^{l/2}$. These are different tables for different orders, with $\epsilon_4=\epsilon$. At the exact parallel normal and any nonaxial unit clock, the gap remains positive; at an axial clock every trace is one.
:::

::: {.proof #pf-ou-native-hopf-fourth-trace}

### The parity distributions

Read a binary word of length four cyclically. The first distribution is uniform over the eight words of even parity, and the second over the eight words of odd parity. Both are invariant under cyclic shift. Fixing any $k<4$ distinct bits leaves $2^{3-k}$ completions of each parity. The distributions thus agree at any three integer time indices by reducing the indices modulo four and accounting for any repetitions. The common probability of a mismatch at lag $k$ is $h_k=\tfrac12\,1_{4\nmid k}$.

Map the symbols to normalized quaternion states $x,y$. For clock $u$, set $p(x)=xu\bar x$ and $g=|\langle\psi_x,\psi_y\rangle|^2=(1+p(x)\cdot p(y))/2$, with $\psi_x,\psi_y$ unit spin representatives of the two Bloch projectors. If $m$ is the number of symbol changes along the closed four-symbol word, the trace of the ordered product of the four rank-one projectors is $g^{m/2}$. Indeed the changes in both directions occur equally often, so the associated overlaps occur in conjugate pairs. The even class has two words with $m=0$, four with $m=2$, and two with $m=4$. Every odd word has $m=2$. Therefore the even minus odd expectation is

$$
\frac{2+4g+2g^2}{8}-g=\frac{(1-g)^2}{4}.
$$

### The native table and frozen weights

The 711-row table of the sharp-angle theorem includes the unit hold. Add a guarded cycle for each nonconstant cyclic orbit of the parity distributions. The even class has a four-cycle represented by $0011$ and a two-cycle represented by $01$; the words $0000$ and $1111$ use the unit hold at the two untagged primitive payloads. The odd class has two four-cycles, represented by $0001$ and $0111$. The four new cycles use 14 distinct phase tags, the first 14 primes above 725, with largest tag 821. Give a cycle of period $p$ probability $p/8$ within its parity class and use its uniform full-state phase. This gives exactly the respective uniform word distributions above.

At a step from zero to one use $G(X)=rX\bar r$, where $r=(1+\sigma)/2$; from one to zero use $G^{-1}$, and on equal symbols use the identity. Multiply its output by the ratio of successor to source tag. Both $G$ and $G^{-1}$ are integral signed permutations and preserve primitivity. Given a primitive payload times its phase tag, an addressed row outputs an integral vector exactly when its source tag divides that input tag, since source and successor tags are coprime. Decreasing source-tag order selects the intended row. No new prime tag divides an old tag, and no old tag greater than one divides a new prime. An untagged primitive payload passes only the unit hold. The new nonconstant cycles return for the first time after their stated period because their tags are distinct. The total is $711+14=725$ rows. [Native binary lift and guard argument](https://github.com/the-omega-institute/trureturing-books/blob/6ac77fb590b97da6086f0a8bfb30237157358d2f/books/omega-unification/en/appendix-g-native-hopf-oblique-height.md)

Use the existing rational launch pairs $(x_i,y_i)$ of the sharp-angle theorem for the specified $P,\delta$, and its exact equality pair at $b=\sqrt3$. The primitive equal-norm integer representatives satisfy $y_i=G(x_i)$ before normalization. In the normalized notation write $c_i=\langle x_i,y_i\rangle<0$, $\lambda_i=1-c_i\ge1$, and let $\beta_i$ be the loss weights, which sum to one. With $g_i(u)$ the squared spinor overlap of the pair, the exact moment compression gives

$$
\sum_i\frac{\beta_i}{\lambda_i}\,2(1-g_i(u))=1
\qquad (u\in P,\ \|u\|=1).
$$

For $b<\sqrt3$ the theorem supplies the rational mixture at every strict slack, including $b=0$. For $b=\sqrt3$, its single equality pair has $c=-1/2$ and relative quaternion $(-1-\sigma)/2$. It has $g=1/4$ for every unit clock in $s^\perp$ and $\lambda=3/2$.

### A uniform mask margin {#ou-native-hopf-uniform-mask-margin}

Apply the frozen classical Riemann hypothesis to the kernel expansion. [Frozen statement](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json) In the pinned expansion $K(t)=\sum_j w_j\cos(\gamma_jt)$, the weights satisfy $w_j>0$ and $\sum_j w_j=K(0)<\infty$ by taking $t=0$. The terms are bounded in absolute value by $w_j$, so the series converges uniformly and $K$ is continuous. Then the frozen targets $d_k(T)=1-K(kT/41)/K(0)$ and their finite linear transform $D^{-1}d(T)$ are continuous. The pinned positivity certificate gives $\mu_j(T)>0$ at every point of the compact span interval $[0.059999999,0.060000001]$, including its endpoints. The finitely many continuous functions therefore have a common positive minimum $\mu_*=\min_T\min_j\mu_j(T)$. [Frozen cosine expansion](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelGlobalStrictPositivity.lean#L38)

Let $a=D^{-1}(h_k)_{k=1}^{23}$ and choose

$$
\epsilon=\min\left\{\frac{\mu_*}{2(1+\|a\|_\infty)},\frac{1}{20(1+\|a\|_1)}\right\},
\qquad m_j(T)=\mu_j(T)-\epsilon a_j.
$$

At old mask $j$ use cycle probability $m_j\beta_i/\lambda_i$ for launch $i$ in both laws. Give the parity block for launch $i$ mass $\epsilon\beta_i/\lambda_i$, distributed over its words as above. These probabilities are nonnegative because $m_j\ge\mu_j/2$. Their sum is at most $\sum_jm_j+\epsilon<19/20$, so a common unit hold fills the remaining mass. The signed contribution of the parity block is $\epsilon h$ since the $\beta_i$ sum to one. Its Hopf contribution also equals $\epsilon h$ for every clock in $P$, by the exact overlap identity. The old masks contribute $Dm$ for both. Thus $Dm+\epsilon h=d(T)$ verifies all matches. Every nontrivial sampled angle equals that of some retained launch pair. The exact parallel angle and each strict oblique or perpendicular bound are preserved. The old masks and extra hold terms coincide between laws, while each parity block agrees on every ordered triple, giving the asserted equality.

The total gap is $\epsilon\sum_i\beta_i(1-g_i(u))^2/(4\lambda_i)$. By Cauchy–Schwarz and $\sum_i\beta_i/\lambda_i\le1$,

$$
\sum_i\frac{\beta_i}{\lambda_i}(1-g_i(u))^2
\ge
\frac{\bigl(\sum_i\beta_i(1-g_i(u))/\lambda_i\bigr)^2}{\sum_i\beta_i/\lambda_i}
\ge\frac14 .
$$

The gap is therefore at least $\epsilon/16$ simultaneously on the plane. For the exact parallel launch it is $\epsilon(2/3)(3/4)^2/4=3\epsilon/32$. The separation persists at the exact parallel angle, where [odd-order recovery](#ou-native-hopf-odd-recovery-theorem) determines the expected three-projector trace from ordered pairs.

### Even orders

The same construction separates all even orders $4\le l\le40$. Use the uniform even and odd parity classes of length $l$ in place of length four. The resulting laws agree at every $l-1$ times, including repeated time residues. Their common mismatch vector is $h^{(l)}=(\tfrac12\,1_{l\nmid k})_{k=1}^{23}$. For each order $l$, form a separate table by adjoining to the 711-row base one tagged cycle for each nonconstant rotation class, with minimal period $p\mid l$ and in-class probability $p/2^{l-1}$. This adds $2^l-2$ rows because each orbit adds one row per word in it, and the two constant words use the unit hold. Thus the table for order $l$ has $711+2^l-2$ rows. Its added periods do not exceed 40, and the original periods are still at most 41. The tag count describes an existence construction.

For this table take

$$
a^{(l)}=D^{-1}h^{(l)},\qquad
\epsilon_l=\min\left\{\frac{\mu_*}{2(1+\|a^{(l)}\|_\infty)},\frac{1}{20(1+\|a^{(l)}\|_1)}\right\},
\qquad m_j^{(l)}(T)=\mu_j(T)-\epsilon_l a_j^{(l)} .
$$

Then $m_j^{(l)}\ge\mu_j/2$, $\sum_jm_j^{(l)}+\epsilon_l<19/20$, and $Dm^{(l)}+\epsilon_l h^{(l)}=d(T)$. These give positive cycle and hold masses and both exact matches by the same overlap identity. In particular $\epsilon_4=\epsilon$.

Define $K=\begin{pmatrix}1&\sqrt g\\\sqrt g&1\end{pmatrix}$, $E=\operatorname{diag}(1,-1)$. For a cyclic word $w$ of length $l$, the product of its $K$ entries along its closed edges is $g^{m/2}$, the ordered trace. Inserting $E$ at each position multiplies this product by the word's parity sign. Expanding the matrix trace and using $(EK)^2=(1-g)I$, the even minus odd expectation in one launch pair is

$$
2^{1-l}\operatorname{tr}((EK)^l)=2^{2-l}(1-g)^{l/2}.
$$

For $W=\sum_i\beta_i/\lambda_i\le1$, Jensen's inequality under weights $(\beta_i/\lambda_i)/W$, and the same overlap identity, give $\sum_i(\beta_i/\lambda_i)(1-g_i)^{l/2}\ge W(1/(2W))^{l/2}\ge 2^{-l/2}$. Thus the gap is at least $\epsilon_l\,2^{2-3l/2}$ for all unit clocks in $P$. At the exact parallel angle its value is $\epsilon_l(2/3)2^{2-l}(3/4)^{l/2}$.

For a nonaxial clock at the exact parallel normal, the single launch pair has $1-g=(3/4)(1-(u\cdot s)^2)>0$, so its even-order gap is positive. At $u=\pm s$, the orbit projectors are constant and every length has trace one. These facts are consistent with the odd-order recovery proved above.
:::
