# 14.1 No Cloning: Preserving an Overlap and Squaring It {#sec-no-cloning-overlap}

Why can a classical xerox machine copy a printed page effortlessly, whereas no unitary machine can duplicate an arbitrary unknown quantum state $\psi$ into $\psi \otimes \psi$?

Popular accounts often blame "measurement disturbance," but measurement is not even involved. The obstruction sits directly in the clash between two elementary properties of inner products:

1. **A linear isometry preserves inner products**: If a cloning process is implemented by a complex linear isometry $U$ on $H \otimes_{\mathbb{C}} H$, then for any two input states $\psi$ and $\phi$, their inner-product overlap $z = \langle\phi, \psi\rangle_{\mathbb{C}}$ must remain equal to $z$ after $U$ acts;
2. **Tensor-product duplication squares inner products**: If $\psi$ and $\phi$ are mapped to the duplicated tensor products $\psi \otimes \psi$ and $\phi \otimes \phi$, the inner product of the outputs is the product of the factor inner products, $\langle\phi, \psi\rangle_{\mathbb{C}} \cdot \langle\phi, \psi\rangle_{\mathbb{C}} = z^2$!

Demanding both "preserve $z$" and "square $z$ to $z^2$" forces the algebraic equation $z = z^2$. Across the entire complex plane $\mathbb{C}$, the only numbers equal to their own square are **$z = 1$ (identical vectors) and $z = 0$ (orthogonal vectors)**!

The following theorem formalizes this inner-product criterion on any complex inner-product space $H$ without assuming completeness or finite dimensionality (taking the inner product conjugate-linear in the first slot and linear in the second).

::: {.theorem #thm-no-cloning-overlap title="Inner-Product Criterion for Quantum No-Cloning" lean="D5/S3/Quantum/PureState/NoCloningInnerProductCriterion.no_cloning_inner_product_criterion"}
Let $H$ be any complex inner-product space, $U$ a complex linear isometry on $H \otimes_{\mathbb{C}} H$, and $\psi, \phi, \mathrm{blank} \in H$ unit vectors ($\norm{\psi} = \norm{\phi} = \norm{\mathrm{blank}} = 1$). If the same $U$ and $\mathrm{blank}$ satisfy the exact vector cloning equations

$$
U\bigl(\psi \otimes_{\mathbb{C}} \mathrm{blank}\bigr) = \psi \otimes_{\mathbb{C}} \psi, \qquad
U\bigl(\phi \otimes_{\mathbb{C}} \mathrm{blank}\bigr) = \phi \otimes_{\mathbb{C}} \phi,
$$

then $\langle\phi, \psi\rangle_{\mathbb{C}} = \langle\phi, \psi\rangle_{\mathbb{C}}^2$, so the two vectors are either identical ($\phi = \psi$) or orthogonal ($\langle\phi, \psi\rangle_{\mathbb{C}} = 0$).
:::

::: proof
Set $z = \langle\phi, \psi\rangle_{\mathbb{C}}$. By isometricity of $U$ and multiplicativity of the tensor inner product, the input overlap $z\norm{\mathrm{blank}}^2 = z$ equals the output overlap $z^2$, so $z(z - 1) = 0$. If $z = 0$ the vectors are orthogonal; if $z = 1$, $\norm{\phi - \psi}^2 = 1 - 2\operatorname{Re}(1) + 1 = 0$ gives $\phi = \psi$. The full proof is checked by the Lean kernel.
:::

Look at Figure 14, Panel I: on a real nonnegative overlap slice $z = \cos\vartheta \in [0, 1]$, isometric evolution requires the overlap to stay on the diagonal line $y = z$, whereas tensor duplication pulls it down onto the parabola $y = z^2$. The two curves meet only at the endpoints $(0, 0)$ and $(1, 1)$; at every tilted superposition angle in between (such as $\vartheta = 45^\circ$, where $z = \frac{1}{\sqrt{2}} \approx 0.7071$ while $z^2 = 0.5$), a positive gap $z - z^2 > 0$ forbids joint cloning!

Four precise boundaries govern [@thm-no-cloning-overlap]:

1. **Complex overlap $z \in \mathbb{C}$ versus the real slice $z = \cos\vartheta$**: In general, $z = \langle\phi, \psi\rangle_{\mathbb{C}}$ is a complex number; only on a slice where the inner product is real and nonnegative ($z = \cos\vartheta \in [0, 1]$) does $z = z^2$ take the form $\cos\vartheta = \cos^2\vartheta$. Moreover, never confuse the Hilbert-space overlap angle $\vartheta$ with the Bloch-sphere angle $\theta_{\mathrm{Bloch}}$: by the half-angle formula $|\langle\phi, \psi\rangle|^2 = \cos^2(\theta_{\mathrm{Bloch}}/2)$ of [Chapter 2](ch02-born-rule.md), the Bloch-sphere angle between two pure qubit states is twice their Hilbert ray angle ($\theta_{\mathrm{Bloch}} = 2\vartheta$).
2. **Exact vector equality versus projective rays**: Because the hypotheses of [@thm-no-cloning-overlap] require exact **vector equality** $U(\psi \otimes \mathrm{blank}) = \psi \otimes \psi$ and $U(\phi \otimes \mathrm{blank}) = \phi \otimes \phi$ with the same $U$ and the same $\mathrm{blank}$, the case $z = 1$ yields strict vector equality $\phi = \psi$ ("identical or orthogonal"), not collinearity up to an arbitrary phase; the projective-ray formulation allowing state-dependent output phases $e^{i\alpha(\psi)}$ requires separate phase-gauge bookkeeping.
3. **General inner-product spaces**: The theorem holds on any complex inner-product space $H$, without assuming finite dimension or completeness.
4. **Necessary criterion, not a cloner construction**: The condition $z \in \{0, 1\}$ is a **necessary** compatibility requirement for a pair of states to be cloned by $U$; it must not be misread as constructing a universal cloner.

The overlap condition rules out universal deterministic exact cloning. Error correction can protect a logical state by encoding it in orthogonal syndrome subspaces ([Section 14.3](ch14-s03-logical-recovery.md)). The short film connects the two ideas.

::: {.film src="no-cloning-syndromes"}
**Can't copy it? Hide it in a room (2 min 29 s).** The copier and the turntable in the violet frames are analogies: the turntable turns the whole space rigidly, and the cyan overlap $z$ between the white $\psi$ and the grey $\varphi$ never changes. With the same unit blank, the inputs overlap by $z \cdot 1 = z$ while the two copies would overlap by $z \cdot z$; for $z = 0.6$ the overlap would have to drop to $0.36$ and the angle open from $53.13^\circ$ to $68.90^\circ$ (the magenta wedge), and the magenta gap $z - z^2$ closes only at $0$ and $1$, with its largest value $\frac{1}{4}$ at $z = \frac{1}{2}$. This lands on [@thm-no-cloning-overlap]: two unit states cloned deterministically with the same blank must be identical or orthogonal. The three-bit code then splits $\mathbb{C}^8$ into four mutually perpendicular two-dimensional rooms (a sketch); the two lights of each room are its syndrome readings, lit (magenta) for $-1$. The error $X_2$ carries the amber arrow whole into room $(-,-)$, and each key $S_i^*$ opens only its own room (the keys are an analogy). A nudge of the middle bit ($\cos\theta\, I - i\sin\theta\, X_2$ with $\cos^2\theta = 0.7$) gives a noise matrix $\sigma$ with cyan diagonal $0.70$ and $0.30$ and magenta cross terms $\pm i\sqrt{0.21} \approx \pm 0.46i$; decoding crosses the cross terms out and returns $(0.70 + 0.30)\rho = \rho$ ([@prop-orthogonal-syndrome-recovery]). The film ends with its limits: the criterion is only necessary, and the fidelity $\frac{5}{6}$ of approximate copies is a literature result not formalized in this book; this code guards only against errors built from single bit flips and cannot catch a phase flip; here the four rooms fill $\mathbb{C}^8$ ($\sum_i S_iS_i^* = I_8$), so the keys already form a full channel. Every number in the film is labelled as computed on screen (NUM), not as a proof.
:::

If a device can report failure and its input comes from a known set, it can sometimes deliver exact copies. Take the three equatorial states $\psi_j=(|0\rangle+\omega^j|1\rangle)/\sqrt2$, spaced $120^\circ$ apart, where $j=0,1,2$ and $\omega$ is a primitive cube root of unity. The device receives two identical copies. On success, it returns three exact copies and a unit auxiliary state that may depend on $j$. The success probability $p\in[0,1]$ is the same for all three inputs.

Let $A$ and $B$ be the Gram matrices of the two-copy inputs and the three-copy targets. The Gram matrix $C$ of the successful auxiliary states is positive semidefinite with diagonal $1$. The success sector contributes $p(B\circ C)$, where $\circ$ is the entrywise product. An orthogonal failure sector can complete the isometry exactly when $R=A-p(B\circ C)$ is positive semidefinite. In that case, factor $R$ to obtain the failure vectors. The input vectors and their proposed images have the same Gram matrix, so the map extends linearly to an isometry on the input span. See Chefles, Jozsa and Winter (2004, [Theorem 3](https://arxiv.org/pdf/quant-ph/0307227v1#page=6) and [Eq. (9)](https://arxiv.org/pdf/quant-ph/0307227v1#page=7)).[^trine-gram-criterion]

::: {.theorem #thm-trine-heralded-cloning-threshold title="Gram thresholds for exact heralded cloning of equatorial trine states" lean="D5/S3/Quantum/PureState/TrineHeraldedCloning.trine_copy_grams D5/S3/Quantum/PureState/TrineHeraldedCloning.unrestricted_threshold D5/S3/Quantum/PureState/TrineHeraldedCloning.unrestricted_attainment D5/S3/Quantum/PureState/TrineHeraldedCloning.one_dimensional_threshold D5/S3/Quantum/PureState/TrineHeraldedCloning.one_dimensional_attainment"}
Let $v_j=\overline{\omega^j}/\sqrt3$, $P=vv^*$, and let $J$ be the all-ones matrix. Then $A=3(I+P)/4$ and $B=9I/8-J/8$. Fix $p\ge0$. There exists a positive semidefinite $C$ with diagonal $1$ such that $A-p(B\circ C)$ is positive semidefinite exactly when $p\le4/5$. For every complex vector $z$ with $|z_j|=1$, the same residual with $C=zz^*$ is positive semidefinite exactly when $p\le2/3$. At $p=4/5$, the feasible choice $C=3(I-P)/2$ leaves residual $3P/5$. At $p=2/3$, the choice $C=zz^*$ leaves residual $3P/4+zz^*/12$.
:::

::: {.proof #pf-trine-heralded-cloning-threshold}
The single-copy inner product for distinct labels is $(1+t)/2$, where $t$ is a nontrivial cube root of unity. The identities $(1+t)^2=t$ and $(1+t)^3=-1$ give the Gram matrices for two and three copies. Put $Q=I-P$, the orthogonal projection onto the plane perpendicular to $v$. The unit diagonal of $C$ gives

$$
R = \left(\frac34-\frac{9p}{8}\right) I+\frac34 P+\frac p8 C.
$$

If $R$ is positive semidefinite, the trace of $QRQ$ is nonnegative. Since $Q$ has rank $2$ and $\operatorname{tr}(QCQ)=\operatorname{tr}(C)-v^*Cv\le3$,

$$
\begin{aligned}
0\le\operatorname{tr}(QRQ)
&\le 2\left(\frac34-\frac{9p}{8}\right)+\frac{3p}{8} \\
&=\frac32-\frac{15p}{8}.
\end{aligned}
$$

At $p=4/5$, choose $C=3Q/2$, which leaves failure Gram $3P/5$. For $C=zz^*$, test $R$ in a nonzero direction perpendicular to both $v$ and $z$ to get $3/4-9p/8\ge0$. At $p=2/3$ the failure Gram is $3P/4+zz^*/12$. Below either endpoint, take the convex combination of the endpoint residual and $A$. The full proof is checked by the Lean kernel.
:::

A one-dimensional auxiliary space in the success sector gives probability at most $2/3$, even when the labels can carry arbitrary complex phases. A two-dimensional auxiliary space attains $4/5$. For example, the auxiliary states $(1,\omega^{2j})/\sqrt2$ have Gram matrix $3Q/2$. Inserting the input and target Gram spectra into the linear program of Dunjko and Andersson (2012, [§3.1, Eqs. (9)–(12)](https://arxiv.org/pdf/1206.5093v1#page=8)) also gives the unrestricted value $4/5$ when the convolution uses the normalization in Eq. (9).[^trine-symmetric-program]

Suppose the three inputs are equally likely, and the device may succeed at a different rate for each one. Can a higher rate on some labels make up for a lower rate on others? Scale each success auxiliary state by its success amplitude and call the resulting Gram matrix $S$. Its diagonal $S_{jj}$ gives the success probability for label $j$, so the mean probability is $\operatorname{Re}\operatorname{tr}(S)/3$. Replacing $pC$ by $S$ in the same Gram criterion gives the failure Gram $R=A-B\circ S$.

::: {.theorem #thm-trine-average-optimum title="Mean success probability and unique optimal Gram matrices for trine cloning" lean="D5/S3/Quantum/PureState/TrineHeraldedCloning.mean_success_bound D5/S3/Quantum/PureState/TrineHeraldedCloning.mean_success_eq_iff"}
For the two-copy and three-copy trine Gram matrices $A,B$ above, suppose $S$ and $R=A-B\circ S$ are positive semidefinite. Then $\operatorname{Re}\operatorname{tr}(S)/3\le4/5$. For any pair of complex $3\times3$ matrices $S,R$, the two positivity conditions, the residual equation, and mean success $4/5$ all hold exactly when $S=6(I-P)/5$ and $R=3P/5$.
:::

::: {.proof #pf-trine-average-optimum}
Set $Q=I-P$ and let $D$ be the diagonal matrix that keeps the diagonal entries of $S$. Since $B\circ S=(9D-S)/8$ and $Q_{jj}=2/3$, taking traces gives

$$
12-5\operatorname{tr}(S)=\operatorname{tr}(PS)+8\operatorname{tr}(QR).
$$

The two terms on the right are the traces of the positive semidefinite compressions $PSP$ and $QRQ$, so both are nonnegative. At equality, $QRQ$ has zero trace. The positive semidefinite compression $QRQ$ must then be zero. Positive semidefiniteness of $R$ makes $x^*Rx=0$ imply $Rx=0$, so $R$ vanishes on the range of $Q$. Its range lies in the one-dimensional range of $P$, and its trace is $3-12/5=3/5$, so $R=3P/5$. Every entry of $B$ is nonzero, so $B\circ S=A-R$ recovers $S=6Q/5$ entry by entry. Conversely, scaling the attaining Gram $C$ above by $4/5$ gives this feasible $S$. The full proof is checked by the Lean kernel.
:::

Every device that attains the optimal mean has all three success probabilities equal to $S_{jj}=4/5$. Dunjko and Andersson’s uniformization lemma guarantees that a uniform device attains the optimal mean. The equality condition fixes the Gram pair for every optimal device. [Dunjko and Andersson, §3, Lemma 2](https://arxiv.org/pdf/1206.5093v1#page=5)

With a one-dimensional success auxiliary space, the success Gram has the form $S=zz^*$. Here $z$ is the outer-product factor, so its entries are the conjugates of the scaled auxiliary-state coordinates. The three input labels can have different success probabilities $|z_j|^2$. Write $D_\omega=\operatorname{diag}(1,\omega,\omega^2)$ and $\tilde z=D_\omega z$. Conjugating by $D_\omega$ sends $P$ to $J/3$, where $J$ is the all-ones matrix. This conjugation preserves the success probabilities and positive semidefiniteness of the failure Gram.

::: {.theorem #thm-trine-one-dimensional-mean title="Sharp mean for one-dimensional heralded trine cloning" lean="D5/S3/Quantum/PureState/TrineSingleFlagMean.one_dimensional_mean_success_bound D5/S3/Quantum/PureState/TrineSingleFlagMean.one_dimensional_mean_success_eq_iff"}
Among feasible one-dimensional success flags for the three equally likely trine inputs, the mean success probability is at most $274/363$. Equality holds exactly when $\tilde z$ is a permutation and common unit-phase multiple of $\sqrt{2/3}(1,1,-13/11)$.
:::

::: {.proof #pf-trine-one-dimensional-mean}
After rescaling $x=\sqrt{3/2}\,\tilde z$, the positive semidefinite matrix $H=12D_\omega R D_\omega^*$ equals $9\operatorname{diag}(1-|x_j|^2)+3J+xx^*$. If the largest squared amplitude is below $169/121$, compressing to $e_i$ and $e_j-e_k$ shows that the total squared amplitude is strictly below $2+169/121$. Otherwise, choose a coordinate $i$ of maximal squared amplitude and test the two directions $5e_j-11e_i$ with $j\ne i$. Adding the two inequalities shows that $135$ times the gap from the upper bound $2+169/121$ is at least a positive multiple of the excess $|x_i|^2-169/121$ plus $65$ times each of the two squared moduli $|x_j+(11/13)x_i|^2$. At equality the excess and both squares must vanish, so $|x_i|=13/11$ and $x_j=-(11/13)x_i$ for each $j\ne i$. For $x=(1,1,-13/11)$, the matrix $H$ is the outer product of $(2,2,10/11)$ with itself, so the bound is attained. The full proof is checked by the Lean kernel.
:::

The optimal label probabilities are $2/3$, $2/3$, and $338/363$, in any order. Allowing the label probabilities to differ raises the one-dimensional optimum above $2/3$. Allowing the success space to have dimension two raises it further to $4/5$.

The best mean treats all three inputs equally. How much can one label gain if the others give up some of their success probability? Conjugate the success and failure Grams $S,R$ by the diagonal phase matrix $D_\omega$ above, then swap the designated label $j$ with label $0$ in both rows and columns. Write $X,Y$ for the resulting Grams. Their residual equation is $8Y=6I+2J+X-9\operatorname{diag}(X)$, where $\operatorname{diag}(X)$ retains just the diagonal of $X$. In particular, $X_{00}=S_{jj}$.

::: {.theorem #thm-trine-designated-success title="Sharp designated-label success probability for exact trine cloning" lean="D5/S3/Quantum/PureState/TrineDesignatedSuccess.designated_success_bound D5/S3/Quantum/PureState/TrineDesignatedSuccess.designated_success_eq_iff"}
For the three trine states given by any primitive cube root $\omega$, fix any label $j$. Let $S$ be a complex $3\times 3$ matrix and let $R=A-B\circ S$ for the two-copy input and three-copy target Grams $A,B$. If $S$ and $R$ are positive semidefinite, then $S_{jj}\le 14/15$. Feasibility and equality hold exactly when $S$ has rank one, $R$ has rank two, and their transformed matrices are given by the following formulas, with $u=(7,-5,-5)^\mathsf{T}$, $w=(2,5,5)^\mathsf{T}$, and $d=(0,1,-1)^\mathsf{T}$.
$$
X=\frac{2}{105}uu^*,\qquad
Y=\frac{1}{60}ww^*+\frac{3}{28}dd^* .
$$
:::

::: {.proof #pf-trine-designated-success}
Set $v=(5,-1,-1)^\mathsf{T}$ and $a=(10,7,7)^\mathsf{T}$. Evaluating the residual on $v$ gives
$$
2700\left(\frac{14}{15}-X_{00}\right)=112v^*Yv+a^*Xa+63d^*Xd .
$$
Every quadratic form on the right is nonnegative. At equality $Xa=Xd=0$, so the image of $X$ lies on the complex line spanned by $u$. The designated diagonal fixes the coefficient $2/105$. Substituting this $X$ gives the displayed $Y$. The vectors $w,d$ are linearly independent, so $Y$ has rank two. Conversely, each displayed matrix is a sum of outer products with positive coefficients, and $X_{00}=14/15$. The full proof is checked by the Lean kernel.
:::

Undoing the label swap and the phase conjugation gives the unique attaining pair for each label. In that pair the other two labels each succeed with probability $10/21$. The success auxiliary vectors span one dimension and the failure vectors span two. For equally likely inputs this choice has mean success $22/35$. The earlier optimal mean of $4/5$ requires every label to attain $4/5$.

Two labels can share priority. Put the favored pair first and write $X,Y$ for the success and failure Grams after the same phase conjugation and relabeling. Optimizing the pair gives both favored labels the same probability. The third label still has room to vary.

::: {.theorem #thm-trine-paired-success title="Optimal success for two designated trine labels" lean="D5/S3/Quantum/PureState/TrinePairedSuccess.paired_success_optimum"}
For the same two-to-three cloning problem, choose any two distinct input labels. Let the success Gram $S$ and failure residual $R=A-B\circ S$ be positive semidefinite. Use the phase conjugation above and reorder the chosen labels to coordinates $0,1$. For every feasible pair, $(X_{00}+X_{11})/2\le 6/7$. At equality the possible third probabilities fill $0\le t\le 9/16$. Each $t$ specifies the Gram pair
$$
X=\frac67 vv^*+t ee^*,\qquad Y=\frac17 ww^*+\left(\frac9{16}-t\right)ee^*,\quad
v=(1,-1,0)^\mathsf{T},\quad w=(1,1,7/4)^\mathsf{T},\quad e=(0,0,1)^\mathsf{T}.
$$
:::

::: {.proof #pf-trine-paired-success}
To see the upper bound, use $u=(1,1,0)^\mathsf{T}$ in the identity $12-7(X_{00}+X_{11})=8v^*Yv+u^*Xu$. A zero gap forces $Yv=Xu=0$. The first two rows fix the $2\times2$ success block. The third rows give the difference and the sum of the two remaining off-diagonal entries, so both vanish. Testing $X$ on $e$ gives $t\ge 0$. Testing $Y$ on $(-7/4,0,1)^\mathsf{T}$ gives $t\le 9/16$. Throughout the interval both displayed matrices are sums of positive semidefinite outer products. Their residual identity gives an attaining pair after undoing the phase conjugation and relabeling. The full proof is checked by the Lean kernel.
:::

The paired optimum gives a plateau, and the single-label optimum gives one endpoint of the same trade-off. Fix the success probability $p$ of one label and ask how high the common probability $q$ of the other two can be. Put the distinct label first in the phase-gauged coordinates. Write $b=\min(q,6-8q)$ and set
$$
G(p,q)=\sqrt{p(q+b)/2}+2\sqrt{(1-p)(10-8q+b)}.
$$

::: {.theorem #thm-trine-equal-pair-frontier title="Success probabilities with two equal trine labels" lean="D5/S3/Quantum/PureState/TrineEqualPairFrontier.equal_pair_success_feasible_iff D5/S3/Quantum/PureState/TrineEqualPairFrontier.equal_pair_success_maximum_iff"}
For either primitive cube root and any ordering of the labels, the exact cloner can realize $(p,q,q)$ if and only if $0\le p\le1$, $0\le q\le6/7$, and $G(p,q)\ge2$. Here realization means that $S$ and $A-B\circ S$ are positive semidefinite with success diagonal $(p,q,q)$ in the chosen order.

A feasible $q$ exists exactly for $0\le p\le14/15$. Throughout this interval the greatest feasible $q$, denoted $Q$, is attained.

- If $p\le9/16$, then $Q=6/7$.
- If $9/16<p\le338/363$, then $Q$ is the unique solution in $[2/3,6/7]$ of $\sqrt{p(6-7Q)/2}+8\sqrt{(1-p)(1-Q)}=2$.
- If $338/363<p\le14/15$, then
$$
Q=\frac{1}{p}\left(\frac{2p+\sqrt{72p(1-p)(14-15p)}}{28-27p}\right)^2.
$$
:::

::: {.proof #pf-trine-equal-pair-frontier}
Averaging over the swap of the equal labels and over complex conjugation preserves both Gram inequalities. On the difference of the equal-label basis vectors, positivity bounds their cross entry above by $b$. In the complementary two-dimensional space, raising that entry to $b$ increases one diagonal in each Gram matrix. The two determinant bounds then give $|x|\le a$ and $|2+x|\le G(p,q)-a$, where $a=\sqrt{p(q+b)/2}$ and $x$ is the cross entry involving the distinct label. Since $a\le1$, the bounds intersect exactly when $G(p,q)\ge2$, with $x=-a$ in the intersection. For feasible $p$, the score decreases strictly as $q$ runs from $2/3$ to $6/7$. Evaluating it at $6/7$ and $2/3$ gives the two breakpoints in $p$. For $q\le2/3$, completing the square in $\sqrt{pq}$ gives the larger root on the last branch. The full proof is checked by the Lean kernel.
:::

At the bend $(p,q)=(338/363,2/3)$, the [@thm-trine-one-dimensional-mean] optimizer attains the boundary with a rank-one success Gram. At $p=14/15$, the largest common probability is $10/21$.

::: {.theorem #thm-trine-equal-pair-frontier-rigidity title="The unique Gram pair and its ranks along the upper boundary" lean="D5/S3/Quantum/PureState/TrineEqualPairFrontierEquality.equal_pair_success_maximum_rigidity D5/S3/Quantum/PureState/TrineEqualPairFrontierEquality.equal_pair_success_maximum_ranks"}
Fix the phase and label order used in the feasibility proof. Let $q$ be greatest at the prescribed $p$, let $b=\min(q,6-8q)$, and put $a=\sqrt{p(q+b)/2}$. Write $S$ for the success Gram and $R$ for the residual Gram in the original model. Write $R_{\mathrm{adj}}$ for $R$ in the phase-adjusted coordinates and set $M=8R_{\mathrm{adj}}$. The adjusted success Gram $X$ and the scaled residual Gram $M$ are unique and have the following entries.
$$
X=\begin{pmatrix}p&-a&-a\\-a&q&b\\-a&b&q\end{pmatrix},
\qquad
M=\begin{pmatrix}
8(1-p)&2-a&2-a\\
2-a&8(1-q)&2+b\\
2-a&2+b&8(1-q)
\end{pmatrix}.
$$
Changing back to the original coordinates determines $S$ and $R$. Their ranks are

| Designated success $p$ | $\operatorname{rank}S$ | $\operatorname{rank}R$ |
| --- | ---: | ---: |
| $0$ | 1 | 2 |
| $0<p<9/16$ | 2 | 2 |
| $9/16\le p<338/363$ | 2 | 1 |
| $338/363$ | 1 | 1 |
| $338/363<p\le14/15$ | 1 | 2 |
:::

::: {.proof #pf-trine-equal-pair-frontier-rigidity}
At $q<6/7$, maximality forces the scalar feasibility inequality to be an equality. The residual compression radius is strictly increasing in $\operatorname{Re}X_{12}$, so the sum of the two compression bounds can reach two only when $\operatorname{Re}X_{12}=b$. At $q=6/7$, the two bounds on that entry coincide at $b=-q$. At $b$ one of the Grams has zero quadratic form on $e_1-e_2$. Positive semidefiniteness puts this vector in its kernel. The affine relation between the off-diagonal entries then forces $X_{12}=b$ and $X_{01}=X_{02}=u$ as complex equalities. The success compression gives $|u|\le a$. The two real bounds give $\operatorname{Re}u=-a$ on each curved branch, and the plateau has $a=0$. Thus $u=-a$ everywhere.

In the basis $e_0,(e_1+e_2)/\sqrt2,(e_1-e_2)/\sqrt2$, the antisymmetric eigenvalues are $q-b$ and $6-8q-b$. The symmetric success block has determinant zero and is nonzero exactly when $p>0$. The symmetric residual block has positive trace. Its determinant vanishes on the curved branches, and on the plateau it is $(128/7)(9/16-p)$ for $M$. These blocks give the table, including the second junction where both antisymmetric eigenvalues vanish. The full proof is checked by the Lean kernel.
:::

Universal approximate cloning gives an output for every pure input. Fidelity measures the accuracy of the copies.

::: {.remark #rem-buzek-hillery-isometry-literature title="The Bužek–Hillery Universal 1→2 Cloning Isometry and the 5/6 Optimality Bound"}
**Literature result, not formalized in this book.** Bužek and Hillery (1996) constructed a universal $1 \to 2$ cloning machine treating every input alike (with single-copy optimality proved by Gisin and Massar, 1997; see [@ex-buzek-hillery-three-marginals] for citations). Using three qubits — input, blank copy, and auxiliary machine qubit $M$ — the cloning isometry sends a unit state $\psi$ (with orthogonal unit state $\psi^\perp$) to

$$
\lvert\psi\rangle \;\longmapsto\; \sqrt{\tfrac{2}{3}}\;\lvert\psi\rangle\lvert\psi\rangle\lvert\psi^\perp\rangle_M \;-\; \sqrt{\tfrac{1}{3}}\;\frac{\lvert\psi\rangle\lvert\psi^\perp\rangle + \lvert\psi^\perp\rangle\lvert\psi\rangle}{\sqrt{2}}\;\lvert\psi\rangle_M .
$$

Tracing out both clones leaves the machine qubit in $\frac{1}{3}\lvert\psi\rangle\langle\psi\rvert + \frac{2}{3}\lvert\psi^\perp\rangle\langle\psi^\perp\rvert$. Under the pure-state overlap (squared-fidelity) convention $F_j = \langle\psi\rvert\rho_j\lvert\psi\rangle$, any finite-Kraus trace-preserving $1 \to 2$ cloning channel averages at most $5/6$ across both clones on the six Pauli eigenstates (corresponding to $\sqrt{5/6}$ under the square-root convention), so every channel has a worst-case pure input with $\min\{F_1, F_2\} \le 5/6$, whereas the Bužek–Hillery channel attains $F_1 = F_2 = 5/6$ uniformly on all pure inputs. A sum-of-squares proof of this worst-case common guarantee is formalized in the external MIT-licensed Lean repository [qubit-cloning-lean](https://github.com/JD-Jones-ASES/qubit-cloning-lean/tree/f619a52e67849f80205127e3ba7877f7f7658e50) (not ported into this book's toolchain, so no local kernel verification is claimed here); the local formalization in [@thm-cloning-machine-spectrum] below covers strictly the spectrum and entropy of the defined machine reduced state.
:::

The Lean module `D5/S3/Quantum/CloningMachine` defines this candidate machine reduced-state matrix directly and proves that its spectrum does not depend on the input.

::: {.definition #def-cloning-machine-reduced-state title="The Orthogonal Qubit, the Machine Reduced State of the Cloner, and the Machine Entropy" lean="D5/S3/Quantum/CloningMachine.orthogonalQubit D5/S3/Quantum/CloningMachine.machineReducedState D5/S3/Quantum/CloningMachine.binaryEntropyBits D5/S3/Quantum/CloningMachine.machineEntropy"}
For a single-qubit vector $\psi = (\psi_0, \psi_1) \in \mathbb{C}^2$:

1. The **orthogonal qubit** [`orthogonalQubit`](lean:D5/S3/Quantum/CloningMachine.orthogonalQubit) is $\psi^\perp := (-\overline{\psi_1},\, \overline{\psi_0})$;
2. The **machine reduced state** [`machineReducedState`](lean:D5/S3/Quantum/CloningMachine.machineReducedState) is
   $$
   \rho_M(\psi) \;=\; \frac{1}{3}\,\psi\,\psi^{*} \;+\; \frac{2}{3}\,\psi^\perp\,(\psi^\perp)^{*};
   $$
3. The **binary entropy in bits** [`binaryEntropyBits`](lean:D5/S3/Quantum/CloningMachine.binaryEntropyBits) is $h_2(p) = -p\log_2 p - (1 - p)\log_2(1 - p)$, and the **machine entropy** [`machineEntropy`](lean:D5/S3/Quantum/CloningMachine.machineEntropy) is $h_2(\frac{1}{3})$.
:::

::: {.theorem #thm-cloning-machine-spectrum title="The Input-Independent Spectrum of the Cloner's Machine Reduced State and the Closed Form of the Machine Entropy" lean="D5/S3/Quantum/CloningMachine.orthogonal_qubit_inner D5/S3/Quantum/CloningMachine.machine_reduced_is_density D5/S3/Quantum/CloningMachine.machine_reduced_det D5/S3/Quantum/CloningMachine.machine_reduced_spectrum D5/S3/Quantum/CloningMachine.machine_entropy_closed_form"}
With the notation of [@def-cloning-machine-reduced-state]:

1. **Orthogonality** (no normalization needed): $\psi^* \psi^\perp = 0$;
2. If $\psi$ is a unit vector ($\psi^* \psi = 1$), then $\rho_M(\psi)$ is a trace-one positive semidefinite density matrix with $\det\rho_M(\psi) = \frac{2}{9}$ and input-independent spectrum $\bigl\{\frac{1}{3},\, \frac{2}{3}\bigr\}$ over $\mathbb{C}$;
3. **Closed form of the machine entropy**: $h_2(\frac{1}{3}) = \log_2 3 - \frac{2}{3}$.
:::

::: proof
Orthogonality follows directly by expanding the dot product. For unit $\psi$, both outer products are positive semidefinite and their traces sum to $\frac{1}{3} + \frac{2}{3} = 1$; expanding the $2\times 2$ determinant gives $\frac{2}{9}$, so the characteristic polynomial is $X^2 - X + \frac{2}{9} = (X - \frac{1}{3})(X - \frac{2}{3})$ with roots $\{\frac{1}{3}, \frac{2}{3}\}$. Substituting $\log_2\frac{1}{3} = -\log_2 3$ and $\log_2\frac{2}{3} = 1 - \log_2 3$ into $h_2(\frac{1}{3})$ yields $\log_2 3 - \frac{2}{3}$. The full proof is checked by the Lean kernel.
:::

[@thm-cloning-machine-spectrum] proves the density-matrix properties, determinant, input-independent spectrum, and closed-form entropy of the $2\times 2$ matrix in [@def-cloning-machine-reduced-state]; how that matrix arises from partial traces of the three-qubit cloning isometry is worked out inside [@ex-buzek-hillery-three-marginals].

::: {.example #ex-buzek-hillery-three-marginals title="The Three Marginals of the Bužek–Hillery Cloner: Clone Fidelity 5/6, Machine Qubit Reversed and Shrunk to 1/3"}
**Literature result, not formalized in this book** (V. Bužek and M. Hillery, Phys. Rev. A **54**, 1844, 1996; for optimality see N. Gisin and S. Massar, Phys. Rev. Lett. **79**, 2153, 1997; see also [@rem-buzek-hillery-isometry-literature]). The marginals below are obtained from the cloning isometry by direct partial traces and were checked numerically on random input states.

Write the output state as $\lvert\Omega\rangle = \sqrt{\frac{2}{3}}\,\lvert\psi\psi\rangle\lvert\psi^\perp\rangle_M - \sqrt{\frac{1}{3}}\,\lvert S\rangle\lvert\psi\rangle_M$ with $\lvert S\rangle = \frac{1}{\sqrt{2}}\bigl(\lvert\psi\psi^\perp\rangle + \lvert\psi^\perp\psi\rangle\bigr)$.

- **The machine qubit.** $\lvert\psi\psi\rangle$ and $\lvert S\rangle$ are orthogonal, so the cross terms vanish when the two clones are traced out, leaving $\rho_M = \frac{2}{3}\lvert\psi^\perp\rangle\langle\psi^\perp\rvert + \frac{1}{3}\lvert\psi\rangle\langle\psi\rvert$, which is exactly $\operatorname{machineReducedState}\ \psi$ of [@def-cloning-machine-reduced-state].
- **A single clone.** The machine factors $\lvert\psi^\perp\rangle$ and $\lvert\psi\rangle$ of the two terms are orthogonal, so after tracing out the machine the pair of clones is in the mixture $\frac{2}{3}\lvert\psi\psi\rangle\langle\psi\psi\rvert + \frac{1}{3}\lvert S\rangle\langle S\rvert$. Tracing out the other clone as well, $\lvert\psi\psi\rangle$ contributes $\lvert\psi\rangle\langle\psi\rvert$ and $\lvert S\rangle$ contributes $\frac{1}{2}\bigl(\lvert\psi\rangle\langle\psi\rvert + \lvert\psi^\perp\rangle\langle\psi^\perp\rvert\bigr)$, for a total of

  $$
  \rho_{\mathrm{clone}} \;=\; \Bigl(\frac{2}{3} + \frac{1}{6}\Bigr)\lvert\psi\rangle\langle\psi\rvert + \frac{1}{6}\,\lvert\psi^\perp\rangle\langle\psi^\perp\rvert \;=\; \frac{5}{6}\,\lvert\psi\rangle\langle\psi\rvert + \frac{1}{6}\,\lvert\psi^\perp\rangle\langle\psi^\perp\rvert .
  $$

Let the Bloch vector of the input be the unit vector $\vv{r}$ (so that $\lvert\psi^\perp\rangle$ corresponds to $-\vv{r}$):

| subsystem | eigenvalues of the reduced state | Bloch vector | fidelity with the input $\langle\psi\rvert\rho\lvert\psi\rangle$ | entropy (bits) |
| :---: | :---: | :---: | :---: | :---: |
| input | $1,\ 0$ | $\vv{r}$ | $1$ | $0$ |
| clone one, clone two | $\frac{5}{6},\ \frac{1}{6}$ | $\frac{2}{3}\,\vv{r}$ | $\frac{5}{6} \approx 0.8333$ | $0.6500$ |
| machine qubit | $\frac{2}{3},\ \frac{1}{3}$ | $-\frac{1}{3}\,\vv{r}$ | $\frac{1}{3}$ | $\log_2 3 - \frac{2}{3} \approx 0.9183$ |

The eigenvalues and the entropy in the machine row are claims 2 and 3 of [@thm-cloning-machine-spectrum]. Numerical check (three random input states): clone fidelity $0.833333$; Bloch shrinking factors $0.666667$ for the clones and $-0.333333$ for the machine; machine spectrum $\{0.333333,\ 0.666667\}$; determinant $0.222222$. The linear extension of the formula from the computational basis agrees with the expression for general $\psi$ up to a global phase, and it preserves inner products.

Thus, whereas deterministic exact cloning is obstructed by the $z = z^2$ criterion of [@thm-no-cloning-overlap], this approximate cloner shrinks the Bloch vector of each clone uniformly to $\frac{2}{3}$ while the machine qubit carries a reversed Bloch vector of length $\frac{1}{3}$ and an input-independent entropy of $\log_2 3 - \frac{2}{3} \approx 0.918$ bits, with the mixedness of all three marginals arising from tripartite entanglement.
:::

::: {.figure src="ch14-approx-clone"}
**The price of approximate cloning: each clone shrinks to 2/3, and the machine carries away 1/3 the other way.** The amber point on the shell is the input $\vv{r}$; the cyan arrow is the Bloch vector $\frac{2}{3}\vv{r}$ of each clone, ending on the cyan dashed circle; the magenta arrow is the machine qubit's $-\frac{1}{3}\vv{r}$, ending on the magenta dashed circle of radius $\frac{1}{3}$. All three vectors are computed by partial traces of the cloning isometry. Literature result, not formalized in this book; for the machine's spectrum see [@thm-cloning-machine-spectrum].
:::

[^trine-gram-criterion]: Chefles, Anthony, Richard Jozsa, and Andreas Winter. 2004. “On the Existence of Physical Transformations between Sets of Quantum States.” *International Journal of Quantum Information* 2 (1), 11–21. [10.1142/S0219749904000031](https://doi.org/10.1142/S0219749904000031).

[^trine-symmetric-program]: Dunjko, Vedran, and Erika Andersson. 2012. “Transformations between Symmetric Sets of Quantum States.” *Journal of Physics A: Mathematical and Theoretical* 45 (36), 365304. [10.1088/1751-8113/45/36/365304](https://doi.org/10.1088/1751-8113/45/36/365304).
