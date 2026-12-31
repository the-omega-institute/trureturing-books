# The sharp signed-quaternion angle for whole-plane Hopf matching

For every real observation plane and every fixed native antipodal right-factor class, the lower bound in the section “Relaxed lifts: the sharp signed-quaternion arc threshold” of the immutable source [S], Eq. (6), is the infimum of exact whole-plane matches. Every strict angular slack is realized at finite full-state height by one fixed 711-row original table per class. Equality has an arithmetic criterion: after orienting the unit normal so that $n\cdot\sigma\ge0$, it is attained exactly when $n-\sigma$ has a nonzero rational direction. This answers the question left after Eq. (7) of [S], including planes with no rational normal. The proof uses finite second moments to obtain exact matching from rational launches. The launches and their heights vary with the plane and slack.

## Model, frozen inputs, and theorem

Identify imaginary quaternions with $\mathbb R^3$. Fix a sign triple $\sigma\in\{-1,1\}^3$, representing the class $\{\sigma,-\sigma\}$, and a plane $P=n^\perp$, where $\|n\|=1$. Choose the sign of $n$ so that

$$
b=n\cdot\sigma\ge0,\qquad
\nu_*(b)=\frac{(b-1)^2}{4(2-b)},\qquad
\alpha_*(b)=\arccos(-\nu_*(b)). \tag{1}
$$

Thus $0\le b\le\sqrt3$. A nonzero vector has a **rational direction** if it is a real multiple of a nonzero vector in $\mathbb Q^3$. A plane is rational if its normal has a rational direction. Its unit normal may be irrational.

An original row applies $I$ or $V\mapsto\ell V\bar r$, followed by a positive rational scale, where $\ell=(1+\alpha)/2$, $r=(1+\tau)/2$, $\alpha\in\{-1,1\}^3$, and $\tau\in\{\sigma,-\sigma\}$. The first row whose output is integral fires. The full integer state includes its phase tag, and height means its Euclidean norm. A stationary law is a mixture, with admissible real probabilities, of full-state first-return cycles of period at most 41, uniform on each cycle. We relax precisely the requirement of nonnegative signed overlap. In particular,

$$
x_t=V_t/\|V_t\|,\qquad
c_{t,s}=\langle x_t,x_{t+s}\rangle,\qquad
H_u(x)=xu\bar x
$$

use the actual signed representatives. Put

$$
d_s=\mathbb E(1-c_{t,s}),\qquad
d_s^u=\mathbb E\bigl(1-\langle H_u(x_t),H_u(x_{t+s})\rangle\bigr).
$$

We retain the following frozen inputs from [S, “Model and prerequisites” and “Exact replay and scope”], with their pinned sources [K], [M], and [L]:

1. On $\mathcal I=[0.059999999,0.060000001]$, the signed target is

   $$
   d_s(T)=1-\frac{K(sT/41)}{K(0)},\qquad 1\le s\le23,
   $$

   with the same signed kernel and $K(0)>0$. In particular $d_1(T)>0$.
2. The 23 nonconstant binary masks have lengths $p_j\le41$ and $\sum_jp_j=710$. For their cyclic mismatch matrix $D$, the exact quantities $\mu(T)=D^{-1}d(T)$ satisfy $DD^{-1}=I$, $\mu_j(T)>0$, and $\sum_j\mu_j(T)<9/10$ throughout $\mathcal I$. These are inherited outward rational interval facts, not assertions about midpoint probabilities. The same local kernel range $23T/41<1/20<\log2$ applies.
3. The first tag layout of [S] and [L] assigns 710 globally distinct positive tags $q_{j,t}\ge2$, with maximum 725, to those mask phases. Each cyclic pair of neighboring tags is coprime. The layout, including cyclic wraps, is fixed.

These are the numerical and mask premises of the extension. The inherited angular lower bound is [S, Eqs. (5)–(6)]. Reproducing the argument gives the equality conditions. The separate reference-plane height lower bound in [S] is not used here.

::: {.theorem #thm-ou-native-hopf-lift-infimum title="The sharp signed-quaternion angle for whole-plane Hopf matching" status="written-proof" proof="pf-ou-native-hopf-lift-infimum" repository="https://github.com/the-omega-institute/trureturing-books" source="Model, frozen inputs, and theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4623"}

There is a single original table $\mathcal T_\sigma$ with exactly 711 rows, depending only on the fixed class and the frozen masks and tags, with the following properties.

For every real plane $P=n^\perp$ and every $\delta>0$, finitely many integer launches on $\mathcal T_\sigma$, with a finite full-state height bound independent of $T\in\mathcal I$, give one stationary law $\lambda_T$ for each span such that

$$
d_s^{\lambda_T}=d_s(T)=d_s^{u,\lambda_T}
\quad(1\le s\le23,\ u\in P,\ \|u\|=1),
\qquad
\max_{1\le s\le23}\operatorname*{ess\,sup}_{\lambda_T}
\arccos c_{t,s}<\alpha_*(b)+\delta. \tag{2}
$$

The angular inequality holds uniformly in $T$. Over all admissible finite-height exact matches, even allowing arbitrary original tables in the class, the infimum of this maximum angle is $\alpha_*(b)$. The same infimum holds if one takes the supremum over $T\in\mathcal I$ before the infimum over families.

The infimum is attained at finite height if and only if $n-\sigma$ has a rational direction. When it is attained, the same table $\mathcal T_\sigma$ attains it simultaneously on all sampled lags and throughout $\mathcal I$. At $b=0$ it is never attained. At $b=1$ the criterion is precisely that $n$ be rational. At $b=\sqrt3$ it is always attained. Replacing $(n,\sigma)$ by $(-n,-\sigma)$ leaves the criterion unchanged. At $b=0$, either orientation of $n$ gives nonattainment.

:::

::: {.proof #pf-ou-native-hopf-lift-infimum}

## The lower bound and its equality conditions

For an adjacent native pair write $\bar xy=c+w$. A positive row scale cancels under normalization. Scalar parts of $(c+w)r=\bar x\ell x$ give

$$
w\cdot(\pm\sigma)=c-1,\qquad
1-\langle H_u(x),H_u(y)\rangle
=2\bigl(1-c^2-(u\cdot w)^2\bigr). \tag{3}
$$

Identity steps have $c=1$. On each contributing pair we may replace $w$ by $-w$ when its right sign is $-\sigma$. Both $c$ and $ww^{\mathsf T}$ are invariant under that replacement. Hence use $w\cdot\sigma=c-1$ throughout the moment argument. This identity excludes $c=-1$.

At a fixed span, reweight adjacent pairs by $(1-c)/d_1$, obtaining a probability measure because $d_1>0$. All expectations in this moment argument use this measure. Define

$$
k=\mathbb E c,\qquad
M=\mathbb E\frac{ww^{\mathsf T}}{1-c}.
$$

Then

$$
M\succeq0,\quad \operatorname{tr}M=1+k,\quad
\sigma^{\mathsf T}M\sigma=1-k,\quad
\frac{d_1^u}{d_1}=2(1+k-u^{\mathsf T}Mu).
$$

Exact matching on every unit axis in $P$, followed by taking the trace, therefore gives, with $\nu=-k$,

$$
M|_P=(1/2-\nu)I_P,\qquad
n^{\mathsf T}Mn=\nu,\qquad
\sigma^{\mathsf T}M\sigma=1+\nu,\qquad
0\le\nu\le1/2. \tag{4}
$$

Here $M|_P$ denotes compression to $P$, not an assertion that $P$ is invariant. Write $s=b^2$, $A=3-s$, $a=\sigma-bn$. The last invariant in (4) gives

$$
2b\,a^{\mathsf T}Mn=h(\nu),\qquad
h(\nu)=\frac{s-1}{2}+(4-2s)\nu.
$$

Positive semidefiniteness implies

$$
h(\nu)^2\le4sA(1/2-\nu)\nu,
\qquad
f_b(\nu):=(16-4s)\nu^2-4\nu+(s-1)^2/4\le0. \tag{5}
$$

This expansion is valid at both endpoints as well. Its discriminant is $4s(3-s)^2$, and its smaller root is $\nu_*(b)$ in (1). Thus $\mathbb E c=-\nu\le-\nu_*$, so the maximum sampled signed angle is at least $\alpha_*$, already at lag one. If that bound is attained, $c\ge-\nu_*$ on every sampled pair, and the weighted mean forces

$$
\nu=\nu_*,\qquad c=-\nu_*
\quad\text{on every contributing adjacent pair}. \tag{6}
$$

We now determine the possible directions in (6). Suppose $0<b<\sqrt3$. In the orthonormal basis

$$
e=a/\sqrt A,\qquad f=(n\times a)/\sqrt A,\qquad n
$$

(4) fixes the diagonal entries to $d,d,\nu_*$, where $d=1/2-\nu_*>0$, fixes $M_{ef}=0$, and fixes $M_{en}=h(\nu_*)/(2b\sqrt A)$. Equality in (5) makes the $e,n$ block singular. A positive semidefinite matrix annihilates every vector with zero quadratic form. Its block null vector has a nonzero $n$-component, so $M_{fn}=0$ as well. This also follows directly from $Mn=0$ when $b=1$ and $\nu_*=0$. Consequently the whole matrix is uniquely determined.

Put

$$
v=n-\sigma,\qquad C=\frac{3-b}{4(2-b)},\qquad
w_\pm=C\bigl(v\pm n\times\sigma\bigr)
       =C\bigl(v\pm v\times\sigma\bigr). \tag{7}
$$

The identities

$$
1+\nu_* =\frac{(3-b)^2}{4(2-b)},\qquad
d=\frac{3-b^2}{4(2-b)}
$$

show that $w_\pm\cdot\sigma=-1-\nu_*$ and $\|w_\pm\|^2=1-\nu_*^2$. Indeed $v\perp n\times\sigma$, $\|v\|^2=4-2b$, and $\|n\times\sigma\|^2=A$. Equal mass on these two vectors gives

$$
M_0=\frac{w_+w_+^{\mathsf T}+w_-w_-^{\mathsf T}}{2(1+\nu_*)},
\qquad
M_0|_P=dI_P,\qquad n^{\mathsf T}M_0n=\nu_*. \tag{8}
$$

For the planar identity use $aa^{\mathsf T}+(n\times a)(n\times a)^{\mathsf T}=A\Pi_P$, where $\Pi_P=I-nn^{\mathsf T}$. The normal identity is $C^2(1-b)^2/(1+\nu_*)=\nu_*$. Thus $M=M_0$, whose range is $\operatorname{span}\{v,n\times\sigma\}$. Every contributing $w$ belongs to this range, because a zero quadratic form of the expected positive matrices forces the corresponding component to vanish almost surely. Within that range the sign identity fixes its coefficient along $v$ to $C$, and the norm identity leaves exactly the two choices (7). Both have nonzero $e$-component and opposite nonzero $f$-components. The condition $M_{ef}=0$ therefore forces equal weighted masses. This proves that both contacts, and no others after the stated sign orientation, are necessary.

For integer native states each adjacent relative quaternion is rational:

$$
c+w=\frac{\bar V\,G(V)}{\|V\|^2},
$$

since $G$ has rational entries and the positive row scale disappears. Thus finite attainment for $0<b<\sqrt3$ forces both vectors (7) to be rational. Their sum $2Cv$ is a nonzero rational vector, so $n-\sigma$ has a rational direction.

Conversely suppose $v=\lambda m$ with $0\ne m\in\mathbb Q^3$. Since $\sigma\cdot v=b-3$ and $\|v\|^2=2(2-b)$,

$$
Cv=-\frac{(\sigma\cdot m)m}{2\|m\|^2}\in\mathbb Q^3,
\qquad
1+\nu_* =\frac{(\sigma\cdot m)^2}{2\|m\|^2}\in\mathbb Q. \tag{9}
$$

Hence both $q_\pm=-\nu_*+w_\pm$ are rational unit quaternions. The construction below realizes them on the common table, with loss weights $1/2,1/2$. Equations (3) and (8) give exact whole-plane matching at the limiting angle.

At $b=0$, (5) forces $\nu_*=1/8$. Equality would require a rational $w$ with $w\cdot\sigma=-9/8$ and $\|w\|^2=63/64$. Then

$$
z=\frac{w+3\sigma/8}{3/4}
$$

would be a rational unit vector perpendicular to $\sigma$. No such vector exists. Sign changes reduce to $\sigma=(1,1,1)$. Clearing denominators gives $z=(a,b,-a-b)/d$ with $\gcd(a,b,d)=1$ and

$$
d^2=2(a^2+ab+b^2).
$$

First $d$ is even, and then reduction modulo two forces $a,b$ even, a contradiction. Also $v=\lambda m$ would force $\lambda=-3/(\sigma\cdot m)\in\mathbb Q$, making $n$ just such a rational unit vector. Thus both equality and the rational-direction condition fail at $b=0$.

At $b=1$, $\nu_*=0$, and $\sigma\cdot v=-2$ shows that a rational direction for $v$ is equivalent to $n\in\mathbb Q^3$. At $b=\sqrt3$, $n=\sigma/\sqrt3$, $v\parallel\sigma$, and $\nu_*=1/2$. The single rational quaternion $q=-r=-1/2-\sigma/2$ has moment $M=nn^{\mathsf T}/2$ and attains equality. A fixed-letter integral lift is provided below. These arguments cover every boundary case of the attainment assertion.

## Exact finite rational mixtures at every strict slack

The following moment fact gives an exact finite mixture. Write

$$
\mathcal H=\{t\in\mathbb R^3:\sigma\cdot t=-1\}.
$$

**Finite moment fact.** If $Q\succ0$, $\sigma^{\mathsf T}Q\sigma=1$, and $L<\operatorname{tr}Q<U$, then

$$
Q=\sum_i\theta_i t_it_i^{\mathsf T},\qquad
\sum_i\theta_i=1,\quad\theta_i>0,\quad
t_i\in\mathcal H\cap\mathbb Q^3,\quad L<\|t_i\|^2<U \tag{10}
$$

for finitely many indices. The weights may be real.

To prove it, first fix $R^2=\operatorname{tr}Q$ and allow real $t_i$ on $\|t\|^2=R^2$. Any positive semidefinite matrix with trace $R^2$ and $\sigma^{\mathsf T}Q\sigma=1$ decomposes into rank-one matrices with those same constraints. Here is a finite rank-reduction proof. At rank $r\ge2$, the symmetric matrices supported on its range have dimension $r(r+1)/2>2$. There is a nonzero perturbation $B$ in that space with $\operatorname{tr}B=\sigma^{\mathsf T}B\sigma=0$. It is indefinite because its trace vanishes. Moving to the two endpoints of the interval on which the matrix remains positive semidefinite expresses it as a convex combination of two matrices of smaller rank, preserving both constraints. Repeating terminates in rank one. Write each terminal matrix as $tt^{\mathsf T}$, choosing its sign so that $\sigma\cdot t=-1$. It has $\|t\|^2=R^2$.

The same argument applies to every matrix in a small neighborhood of the given $Q$ inside the five-dimensional affine space $\sigma^{\mathsf T}Q\sigma=1$: positivity and the strict trace bounds persist. Hence $Q$ is an interior point, relative to that affine space, of the convex hull of the real $tt^{\mathsf T}$ with $t\in\mathcal H$ and $L<\|t\|^2<U$. Rational points are dense in this open part of the rational affine plane $\mathcal H$. To obtain exact membership in their convex hull, choose a small five-dimensional simplex around $Q$ in the preceding neighborhood, express its six vertices by finite real decompositions, and approximate the finitely many atoms by rational points in the same open set. Sufficiently small perturbations preserve strict positivity of the barycentric coordinates of $Q$ in that simplex. Combining these finite convex combinations gives (10), discarding zero weights. This proves the fact without replacing the desired moment by an approximation.

We apply it with negative scalar overlaps. If $b=\sqrt3$, equality already supplies every slack, so assume $b<\sqrt3$. Given $\delta>0$, choose $\eta>0$ such that

$$
\nu_*+\eta<1/2,\qquad
\arccos(-\nu_*-\eta)<\alpha_*+\delta.
$$

For $0<b<\sqrt3$, let $\nu^+$ be the larger root of (5), and choose

$$
\nu_*<\nu<\min\{\nu^+,\nu_*+\eta,1/2\}.
$$

The roots are distinct here, so this interval is nonempty. In the basis $e,f,n$ used above, set

$$
M=\begin{pmatrix}
1/2-\nu&0&h(\nu)/(2b\sqrt A)\\
0&1/2-\nu&0\\
h(\nu)/(2b\sqrt A)&0&\nu
\end{pmatrix}. \tag{11}
$$

Its $e,n$ determinant is $-f_b(\nu)/(4b^2A)>0$, so $M\succ0$. Direct substitution gives all the invariants (4). At $b=0$, instead take

$$
\nu=1/8,\qquad M=(3/8)\Pi_P+(1/8)nn^{\mathsf T}.
$$

This is positive definite and satisfies (4) because $\sigma\in P$. In both cases $0<\nu<\nu_*+\eta$. Put

$$
Q=\frac{M}{1+\nu},\qquad
R^2=\operatorname{tr}Q=\frac{1-\nu}{1+\nu},\qquad
L=\frac{1-\nu_*-\eta}{1+\nu_*+\eta},\qquad U=1.
$$

Then $Q\succ0$, $\sigma^{\mathsf T}Q\sigma=1$, and $L<R^2<1$, so (10) applies. Define rational unit quaternions and positive loss weights by

$$
c_i=\frac{\|t_i\|^2-1}{1+\|t_i\|^2},\qquad
w_i=\frac{2t_i}{1+\|t_i\|^2},\qquad
q_i=c_i+w_i,\qquad
\beta_i=\frac{\theta_i(1+\|t_i\|^2)}{1+R^2}. \tag{12}
$$

They satisfy $w_i\cdot\sigma=c_i-1$, $\sum_i\beta_i=1$, and

$$
-\nu_*-\eta<c_i<0.
$$

The Hopf mismatch deficit divided by the signed mismatch deficit is the quadratic form

$$
F_i|_P=\frac{4}{1+\|t_i\|^2}
\bigl(\|t_i\|^2 I_P-(t_it_i^{\mathsf T})|_P\bigr).
$$

There is an exact identity, not an asymptotic one:

$$
\sum_i\beta_iF_i|_P
=\frac4{1+R^2}(R^2I_P-Q|_P)
=I_P. \tag{13}
$$

For the last equality use $Q|_P=(1/2-\nu)I_P/(1+\nu)$ and $1+R^2=2/(1+\nu)$. Thus this finite rational launch mixture has the required planar reading, with every mismatch angle strictly below $\alpha_*+\delta$. The next construction preserves this exact identity on every frozen lag.

## One fixed original table and one law per span

Fix once and for all

$$
r=(1+\sigma)/2,\qquad G(X)=rX\bar r.
$$

This original letter has left sign $\sigma$ and right sign $\sigma$. Its inverse has both signs $-\sigma$, in the same antipodal class. Its scalar coordinate is fixed. On imaginary coordinates its matrix is

$$
R_\sigma=\frac{-I+\sigma\sigma^{\mathsf T}+[\sigma]_\times}{2},
\qquad [\sigma]_\times v=\sigma\times v.
$$

All entries are integers: diagonal entries vanish, and off-diagonal entries are half the sum or difference of two signs. Since the matrix is orthogonal, it is a signed coordinate permutation. Thus $G,G^{-1},I$ preserve integral primitivity for every sign triple.

Every rational unit quaternion $q=c+w$ with $w\cdot\sigma=c-1$ has a rational lift using this same $G$. Write $qr=1/2+U$, and $L=\sigma/2$. The scalar identity gives the displayed scalar part, and $\|U\|=\|L\|=\sqrt3/2$. If $X=L+U\ne0$, then $LX=XU$, since $L^2=U^2$. If $L+U=0$, choose any nonzero rational imaginary $X\perp L$. It again satisfies $LX=XU$. Hence

$$
rX=Xqr,\qquad Y=Xq=rX\bar r=G(X).
$$

Clear the denominators of $X$ and divide its integer coordinates by their gcd. Because $G$ is an integral signed permutation, the resulting $X,Y=G(X)$ are primitive integral payloads of equal norm and have relative quaternion $q$. This realizes (12), the contacts (7), and the endpoint $q=-r$. For that endpoint one can take the primitive imaginary vector $X=(0,\sigma_2,-\sigma_1,0)$, perpendicular to $\sigma$.

For each frozen mask phase with source tag $q$, successor tag $q'$, current bit $a\in\{0,1\}$, and next bit $a'$, put the row

$$
V\longmapsto(q'/q)G^{a'-a}(V).
$$

Order these 710 rows by decreasing source tag and append the unscaled identity hold. This is the promised table $\mathcal T_\sigma$. Its rows, scales, and order do not depend on the plane, slack, launches, or span.

For a primitive payload $V$, a row with source tag $q$ and successor $q'$ passes on $tV$ exactly when $q\mid tq'$, because its letter preserves primitivity. Coprimality of the neighboring tags makes this equivalent to $q\mid t$. Every earlier row than the intended tag $t$ has $q>t$ and fails. The intended row fires and maps to the correct successor tagged payload. On the unit hold all addressed rows fail. This proves the actual first-passing semantics for every launch simultaneously.

For a launch $(X_i,Y_i)$, the full phase state is $q_{j,t}X_i$ or $q_{j,t}Y_i$ according to the mask bit. Its coordinate gcd is exactly the tag. Thus different tags cannot give equal full states, even when the untagged word has a shorter period. At the same tag, different launches can be chosen distinct after merging duplicate $q_i$'s: equal $X_i$'s would give equal $q_i$'s, and $G$ is injective. Therefore their full first-return periods are exactly $p_j\le41$. The unit hold is separate. All full states have height at most

$$
725\max_i\|X_i\|, \tag{14}
$$

including the phase tags. There are finitely many launches, so this bound is finite and independent of span.

Use on mask $j$, launch $i$, total cycle probability

$$
m_{j,i}(T)=\mu_j(T)\frac{\beta_i}{1-c_i}, \tag{15}
$$

uniform over its full phases, and assign all remaining probability to the hold. In the strict-slack construction $c_i<0$. In the equality construction $c_i=-\nu_*\le0$. Consequently

$$
\sum_{j,i}m_{j,i}(T)
\le\sum_j\mu_j(T)<9/10.
$$

These are admissible real probabilities. They define one stationary law per span, using the same launch mixture for every mask and lag. A match of mask bits has zero deficits. A mismatch in either order has signed deficit $1-c_i$, angle $\arccos c_i$, and Hopf deficit $(1-c_i)F_i(u)$. Positive tags change none of these normalized readings. Thus, simultaneously for $1\le s\le23$,

$$
d_s^{\lambda_T}=\sum_jD_{s,j}\mu_j(T)\sum_i\beta_i=d_s(T),
\qquad
d_s^{u,\lambda_T}=\sum_jD_{s,j}\mu_j(T)\sum_i\beta_iF_i(u)=d_s(T).
$$

Here use (13), or (8) and (3) at equality. All other sampled pairs have $c=1$. This proves (2), the uniform finite-height assertion, and sufficiency of the equality criterion. Together with the lower bound it proves both infimum statements. The real weights are permitted stationary probabilities. The row scales are rational and the launches are integral.

## An attaining plane with no rational normal

For $\sigma=(1,1,1)$, take

$$
n=\frac{(4+\sqrt7,-1+2\sqrt7,-1+2\sqrt7)}9.
$$

Then $\|n\|=1$, $b=(2+5\sqrt7)/9$, and $\nu_*=7/18$. Its plane is genuinely irrational: $n_2/n_1=\sqrt7-2\notin\mathbb Q$, so no nonzero rational normal exists. Nevertheless

$$
n-\sigma=\frac{\sqrt7-5}{9}(1,2,2)
$$

has a rational direction. Formula (7) gives

$$
w_+=(-5/18,-5/6,-5/18),\qquad
w_-=(-5/18,-5/18,-5/6).
$$

For the fixed conjugation letter $G(a,b,c,d)=(a,d,b,c)$, integral lifts are

$$
(0,-1,-1,4)\longmapsto(0,4,-1,-1),\qquad
(0,4,-1,-1)\longmapsto(0,-1,4,-1).
$$

Both are primitive, have squared norm 18, and have relative scalar $-7/18$ and the displayed imaginary parts. Equal loss weights give (8). On each mask their probabilities are each $9\mu_j(T)/25$. The common 711-row table therefore attains $\arccos(-7/18)$ throughout the window, with full height $725\sqrt{18}$.

For comparison, on a rational plane the criterion reduces exactly to the attainment scope in [S]: a rational unit normal, or $P=\sigma^\perp$. Indeed write $n=t m$ with $m\in\mathbb Q^3\setminus\{0\}$. If $n-\sigma=\lambda v$ has a rational direction and $m\not\parallel\sigma$, then $tm-\lambda v=\sigma$ is a rational linear system with independent columns, so $t,\lambda$ are rational and $n$ is rational. If $m\parallel\sigma$, this is the endpoint $b=\sqrt3$. Thus the irrational example extends that earlier classification, while nonattaining rational planes, including $b=0$, now have exact finite-height matches at every strict slack.

:::

## Immutable sources and dependencies

- **[S]** Source code repository [`the-omega-institute/trureturing-experiments`, immutable revision `5708d75c01df4002a4f80e2142a69956b68b3607`](https://github.com/the-omega-institute/trureturing-experiments/tree/5708d75c01df4002a4f80e2142a69956b68b3607), document **“Right-factor classes for whole-plane Hopf matching”**, sections **“Model and prerequisites”**, **“Relaxed lifts: the sharp signed-quaternion arc threshold”**, Eqs. (5)–(7) and the open question following (7), and **“Exact replay and scope”**. See the companion `verify.py`, especially `PINS` and the first-layout replay.
- **[L]** Same repository, revision `5664437eebe16c59f6914798a94287f68f7400b9`, [`experiments/omega-native-hopf-same-height/README.md`, “The finite observation model” and “A smaller exact witness with composite tags”](https://github.com/the-omega-institute/trureturing-experiments/blob/5664437eebe16c59f6914798a94287f68f7400b9/experiments/omega-native-hopf-same-height/README.md#the-finite-observation-model), and [its `verify.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/5664437eebe16c59f6914798a94287f68f7400b9/experiments/omega-native-hopf-same-height/verify.py), imported in [S] as `verify_same_height.py`. These supply the first tag layout and the interval-weight prerequisites used by [S].
- **[M]** Same repository, revision `013bdf7af07e95b0369b610e67f7bd1b57114bf3`, [`experiments/omega-native-cap41-signed-hopf-match/hopf24-masks.json`](https://github.com/the-omega-institute/trureturing-experiments/blob/013bdf7af07e95b0369b610e67f7bd1b57114bf3/experiments/omega-native-cap41-signed-hopf-match/hopf24-masks.json). The mask bytes and the two imported verifier/runtime files are digest-bound by [S, `verify.py`, `PINS`].
- **[K]** Signed kernel: [`the-omega-institute/trureturing`, revision `8e1644d356dc1d98fd9242d515babf316b3d4c58`, `D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelLocalPositivity.lean`, line 80 onward](https://github.com/the-omega-institute/trureturing/blob/8e1644d356dc1d98fd9242d515babf316b3d4c58/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelLocalPositivity.lean#L80). Interval implementation [`trureturing-experiments`, revision `c4c298bb2df6f48e01685e8b4cbe3e3cdd543df1`, `experiments/omega-native-stationary-cap41/stationary-cap41-native.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/c4c298bb2df6f48e01685e8b4cbe3e3cdd543df1/experiments/omega-native-stationary-cap41/stationary-cap41-native.py), including the runtime constant `M=K(0)` and the local signed target formula.
