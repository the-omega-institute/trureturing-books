# Recovering axial budgets from native transverse probes

These comparisons use the calibrated box distances between the native Hopf probe reports. [Native gate calibration](appendix-a-native-gate-calibration-and-clocks.md)

## Exact inversion gain for affine preparations {#ou-waist-affine-exact-gain-derivation}

`ARGUED` Let the preparation parameter $t$ range over a subset of $\mathbb R^d$ with nonempty interior. Suppose the one-shot probability vector is $p(t)=b+At$, with $A$ of full column rank. Hold $t$ fixed for the run and draw $n\ge1$ conditionally independent exposures. Compare two preparations with matching moments of every degree below $n$. Write $\Delta M_n$ for the difference of their highest moment tensors and $\Delta R_n$ for the difference of their full $n$-shot probability tensors. Expansion of the conditional probability product cancels every lower-degree term, leaving

$$
\Delta R_n=A^{\otimes n}\Delta M_n,\qquad
\|\Delta M_n\|_F\le\sigma_{\min}(A)^{-n}\|\Delta R_n\|_F .
$$

Two admissible preparations attain the gain exactly. Choose a unit right singular vector $v$ for the smallest singular value and place $n+1$ equally spaced points $t_j=t_*+jh v$, $0\le j\le n$, inside the preparation region. Give them weights $\binom nj/2^{n-1}$ and allocate them to the two preparations according to the sign of $(-1)^{n-j}$. The weights sum to one in each preparation. The $n$th forward difference cancels all lower moments and yields highest moment difference $(n!h^n/2^{n-1})v^{\otimes n}$, attaining the displayed norm ratio.

`CERT` Take four outcomes, $b=(1,1,1,1)/4$, slope columns $(1,-1,0,0)/8$ and $(0,0,1,-1)/16$, and parameter in $[-1,1]^2$. The exact two-exposure gain is $128$. A bit that reports whether the first outcome occurred depends only on the first parameter. Equal weights on the four corners and equal weights on the two same-sign corners give the same first-parameter law, hence the same bit records at every length. Their mixed second moments are zero and one, respectively. In the full two-exposure record, the probability of the first outcome followed by the third differs by $1/128$. [Finite-difference construction and rational checks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346619912)

### Exact gain on a fixed preparation list {#ou-waist-catalogue-exact-gain-derivation}

`ARGUED` Suppose the parameter must be chosen from a nonempty list $\{t_1,\ldots,t_N\}$. The possible directions of the highest-moment difference between two preparations with matching lower moments are exactly the nonzero directions in the subspace

$$
S_n=\left\{\sum_j c_j t_j^{\otimes n}:
          \sum_j c_j t_j^{\otimes k}=0\text{ for all }0\le k<n\right\}.
$$

Use $t_j^{\otimes0}=1$. The coefficients of any nonzero moment difference have equal positive and negative total mass. Normalizing the two parts gives admissible preparations with a difference in the same direction. If $S_n=\{0\}$, the lower moments determine the $n$th moment. Otherwise restrict $A^{\otimes n}$ to $S_n$. When this restriction is injective, its least singular value gives the exact worst-case inverse gain by taking the reciprocal. A pair of normalized preparations attains it. With a nonzero kernel, some two preparations give identical full records and different highest moments. The statement allows $A$ itself to have deficient rank because the preparation list determines the directions that need to be resolved.

For $n+1$ different points on a line, let $s_j$ denote their scalar coordinates on that line. Use coefficients $c_j=1/\prod_{k\ne j}(s_j-s_k)$. These are the leading coefficients of the Lagrange basis polynomials, so $\sum_j c_j s_j^k=0$ for $k<n$, and $\sum_jc_j s_j^n=1$. Normalizing the positive and negative parts then gives two preparations with matching lower moments.

`CERT` In the four-outcome model above, restrict the list to $(0,0),(1/3,0),(1,0)$. One preparation uses the endpoints with weights $2/3,1/3$. The other uses only the listed point $(1/3,0)$. Their second moments along the first axis differ by $2/9$. The attainable difference space is the line spanned by the square tensor of that axis, giving exact gain $32$. Placing the same three coordinates along the second parameter axis gives exact gain $128$ for the full record. A bit that reports whether the first outcome occurred gives the same record law everywhere on this second list. [Rational checks for fixed and unequally spaced preparations](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346881922)

### Highest-moment gain when lower moments also vary {#ou-waist-affine-unmatched-moment-gain-derivation}

`ARGUED` For a scalar preparation parameter, let the single-exposure probability vector be $p(t)=b+ta$, with $a\ne0$, $\sum_x b_x=1$, and $\sum_x a_x=0$. Choose $t$ once and take $n\ge1$ conditionally independent exposures. Suppose the preparation domain contains at least $n+1$ distinct parameters. Compare two arbitrary preparations, with lower moments allowed to vary. Write $r=(a\cdot b)^2/(\|a\|^2\|b\|^2)$. The exact Frobenius gain for recovering the $n$th moment from the full ordered probability tensor is

$$
\sup_{\Delta R_n\ne0}
\frac{|\Delta m_n|}{\|\Delta R_n\|_F}
=\frac{\sqrt{1-r^n}}{\|a\|^n(1-r)^{n/2}} .
$$

Let $S=\operatorname{span}\{a,b\}$ and choose a unit vector $f\in S$ perpendicular to $b$ with $f\cdot a>0$. The mass conditions make $a,b$ linearly independent, so $r<1$. Project the all-ones vector onto $S$ and normalize the result to $w$. Then $w$ is perpendicular to $a$ and $(f\cdot w)^2=r$. Symmetric record differences lie in the hyperplane of $\operatorname{Sym}^n S$ perpendicular to $w^{\otimes n}$ because their total mass is zero. The coefficients of the powers of $t$ in $(b+ta)^{\otimes n}$ form a basis of $\operatorname{Sym}^n S$. The constant moment cancels between the two preparations, and the other coefficients span that hyperplane.

On the hyperplane, $\langle f^{\otimes n},\Delta R_n\rangle=(f\cdot a)^n\Delta m_n$. Projecting $f^{\otimes n}$ onto the hyperplane gives a vector of norm $\sqrt{1-r^n}$, which yields the exact functional norm. A Vandermonde system on any $n+1$ distinct admissible parameters realizes every moment-difference direction by coefficients of total mass zero. Normalizing their positive and negative parts separately gives two preparations that attain the gain.

`CERT` Take $b=(3/4,1/4)$, $a=(1/8,-1/8)$ and $t\in[-1,1]$. The squared gain for general $n$ is $40^n-8^n$. For two exposures, one preparation uses weights $13/24,11/24$ at $-1,1$, and the other uses $0$. The moment differences are $(-1/12,1)$ and the ordered record differences are $(0,-1/96,-1/96,1/48)$, giving exact gain $16\sqrt6$. With matched first moments, the exact second-moment gain of the same instrument is $32$. [Rational check for two exposures](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347644026)

### Inversion gain for several preparation parameters {#ou-waist-multivariate-free-moment-gain-derivation}

`ARGUED` Let $p(t)=b+At$, with $\mathbf1^\top b=1$, $\mathbf1^\top A=0$, $A$ of full column rank, and a preparation domain with nonempty interior. Hold $t$ fixed for a run of $n\ge1$ conditionally independent exposures. Compare two preparations with lower moments allowed to vary. Set $S=\operatorname{span}(\{b\}\cup\operatorname{im} A)$. Let $w$ be the unit direction of the all-ones vector projected onto $S$, and put

$$
D=(I-bb^\top/\|b\|^2)A,\qquad L=D^+,\qquad u=(Lw)^{\otimes n},
$$

where $D^+$ is the Moore–Penrose pseudoinverse. The mass conditions make $b$ linearly independent of the columns of $A$, so $D$ has full column rank. Since $Lb=0$ and $LA=I$, the map $L^{\otimes n}$ sends full record differences to their $n$th moment differences.

Record differences lie in the hyperplane of $\operatorname{Sym}^n S$ perpendicular to $w^{\otimes n}$. A nonzero polynomial of total degree at most $n$ cannot vanish throughout a domain with interior. It follows that the probability tensors $p(t)^{\otimes n}$ span $\operatorname{Sym}^n S$. They all have unit total mass, so any direction in the hyperplane can be written as a finite combination of these tensors whose coefficients sum to zero. Normalizing the positive and negative parts separately gives two admissible preparations realizing that direction. The squared exact Frobenius gain is therefore the largest eigenvalue of the following operator on symmetric parameter tensors.

$$
\lambda_{\max}\!\left(\bigl((D^\top D)^{-1}\bigr)^{\otimes n}-u u^\top\right).
$$

The term from projection onto the mass-zero hyperplane has rank at most one. With one parameter, the formula reduces to the closed form in the previous subsection.

`CERT` Take $b=(1/4,1/4,3/8,1/8)$ with slope columns $(1,-1,0,0)/8$ and $(0,0,1,-1)/16$, and $t\in[-1,1]^2$. Then $D^\top D=\operatorname{diag}(1/32,1/144)$ and $Lw=(0,-4)$. For two exposures the three symmetric directions have eigenvalues $1024,4608,20480$, giving exact gain $64\sqrt5$. One preparation puts weights $21/40,19/40$ at $-1,1$ on the second parameter axis, and the other uses the origin. The second-moment difference has norm one, and the ordered record difference has squared norm $1/20480$, attaining the bound. [Multivariate derivation and rational checks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7348107619)

### When does the baseline probability increase inversion gain? {#ou-waist-affine-gain-growth-derivation}

`ARGUED` Set $G_0=(A^\top A)^{-1}$, $z=G_0 A^\top b$, $b_\perp=b-Az$, and $v=z/\|b_\perp\|$. The mass conditions give $b_\perp\ne0$. A rank-one inverse update gives $(D^\top D)^{-1}=G_0+vv^\top$. The mass direction is $w=b_\perp/\|b_\perp\|$, so $Lw=-v$. With lower moments free to vary, the squared gain operator is

$$
K_n=(G_0+vv^\top)^{\otimes n}-(vv^\top)^{\otimes n}.
$$

Let $\lambda=\lambda_{\max}(G_0)$, $\Lambda=\lambda_{\max}(G_0+vv^\top)$, and $\beta=\|v\|^2$. Matching lower moments gives squared gain $\lambda^n$. On the symmetric tensor space, $\Lambda^n-\beta^n\le\lambda_{\max}(K_n)\le\Lambda^n$. Subtracting a positive semidefinite term gives the upper bound. The Rayleigh quotient on the $n$th tensor power of a top unit eigenvector of $G_0+vv^\top$ gives the lower bound. Positive definiteness of $G_0$ gives $\Lambda>\beta$, so the $n$th root of the gain tends to $\sqrt{\Lambda}$.

For every $n\ge2$, allowing lower moments to vary strictly increases gain exactly when $\Lambda>\lambda$. Let $E$ be the top eigenspace of $G_0$. If $v$ has a nonzero projection onto $E$, choose a unit $x\in E$ with $\gamma=(v\cdot x)^2>0$. The Rayleigh quotient at $x^{\otimes n}$ is $(\lambda+\gamma)^n-\gamma^n>\lambda^n$. If $v\perp E$ and $\Lambda>\lambda$, choose orthogonal unit eigenvectors $x\in E$ and $y$ of $G_0+vv^\top$ for $\lambda$ and $\Lambda$, respectively. The symmetrized tensor with one $x$ and $n-1$ copies of $y$ lies in the kernel of the correction term and gives eigenvalue $\lambda\Lambda^{n-1}>\lambda^n$. If $\Lambda=\lambda$, then $v\perp E$, and $x^{\otimes n}$ for any unit $x\in E$ attains the upper bound $\lambda^n$. For one exposure, $K_1=G_0$.

When $v\perp E$, the threshold can be computed directly from $G_0$. We have $\Lambda>\lambda$ exactly when $v^\top(\lambda I-G_0)^+v>1$. On $E^\perp$, conjugating by the inverse square root of the positive definite $\lambda I-G_0$ makes the subtracted rank-one term have this value as its only possible nonzero eigenvalue.

`CERT` Take slope columns $(1,-1,0,0)/8$ and $(0,0,1,-1)/9$ and parameter domain $[-1/4,1/4]^2$, so $G_0=\operatorname{diag}(32,81/2)$. The baselines $(1/2,1/8,3/16,3/16)$ and $(9/16,1/16,3/16,3/16)$ tilt only along the first parameter axis. They give $\beta=144/17$ and $\beta=256/17$, respectively, on either side of the threshold $17/2$. The second baseline increases gain for every $n\ge2$, and the first leaves the gain equal to the matched-moment value. [Threshold derivation and rational checks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7348484908)

### How much does the rank-one correction reduce the top eigenvalue? {#ou-waist-affine-spectral-deficit-derivation}

`ARGUED` Put $H=G_0+vv^\top$ and $\kappa_n=\lambda_{\max}(K_n)$, with $\Lambda=\lambda_{\max}(H)$ and $\beta=\|v\|^2$ as above. If the top eigenspace of $H$ contains a unit vector $y\perp v$, its power $y^{\otimes n}$ attains $\kappa_n=\Lambda^n$. Otherwise the top eigenvalue is simple. Let $y$ be its unit eigenvector and set $a=|\langle v,y\rangle|^2>0$. Then $\kappa_n<\Lambda^n$, because the rank-one term is positive on $y^{\otimes n}$, the only top eigendirection of $H^{\otimes n}$.

On the symmetric tensor space, put $e=y^{\otimes n}$ and $u=v^{\otimes n}$. Let $w$ be the projection of $u$ onto $e^\perp$ and $B$ the restriction of $H^{\otimes n}$ to $e^\perp$. For at least two parameters write $\Lambda_2$ for the second eigenvalue of $H$. The preceding lower bound shows that if $d_n=\Lambda^{n-1}(\Lambda-\Lambda_2)-\beta^n>0$, then $\kappa_n$ exceeds $\lambda_{\max}(B)=\Lambda^{n-1}\Lambda_2$. In that interval the rank-one eigenvalue equation $1=\langle u,(H^{\otimes n}-\kappa_n I)^{-1}u\rangle$ splits along $e$ and $e^\perp$, giving

$$
\Lambda^n-\kappa_n
=\frac{a^n}{1+\langle w,(\kappa_n I-B)^{-1}w\rangle}.
$$

Since $\|w\|^2=\beta^n-a^n$, the right-hand side lies between $a^n/[1+(\beta^n-a^n)/d_n]$ and $a^n$. The inequality $\beta<\Lambda$ makes $d_n>0$ for sufficiently large $n$. Both bounds divided by $a^n$ tend to one. Thus the deficit is asymptotic to $a^n$, and the relative deficit is asymptotic to $(a/\Lambda)^n$. With a single parameter the complement is empty and the deficit is exactly $a^n$. [Rank-one spectral deficit derivation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351563736)

## Which axial calibration budgets can the native probes recover? {#ou-native-mixed-budget-inversion}

`ARGUED` In the mixed error model put $P=u+v$ and $Q=e+2v$, with $2v$ assigned to the first cap, $2u$ to the second, and $e$ the common drift budget. Near a central strict balanced gap, the positive balance witness uses the independent center shifts $2v,-2u$ and the common shift $e$. In the fixed diagonal lab those two actual centers are at angles $Q$ and $\pi+Q-2P$. Holding both centers fixed gives the same minimum in the positive balance neighborhood. Every fixed-center pair there is allowed by the original budgets, and the minimizing mixed witness uses those very centers. Thus the balanced value is an analytic function $\mathscr B(P,Q)$ locally, with $\partial_Q\mathscr B(0,0)<0$ from the axial frame derivative. The reflected witness gives the same value. [Mixed calibration and the balance witness](https://github.com/the-omega-institute/trureturing-books/pull/4991)

### Detuned geodesic reports and their saturation {#ou-native-mixed-detuning-saturation}

Use two strict geodesic settings with gap $0<t_g<t_*$ and preparation angles $\pi/4\pm\delta$ for a small known $\delta>0$. Use one central strict balanced gap $t_*<t_b\le\pi/4$. Read the calibrated optimal separations in the three settings, with one budget triple held across them. Put $d=v-u$ and $A(P)=2\sin(t_g-P)$. The clean records are

$$
G_\pm=A(P)\cos(e+|\pm\delta+d|),\qquad B_{\rm rec}=\mathscr B(P,Q).
$$

Ordering the two cosine readings gives the sign of $d$. For $d\ge0$, $G_+=A(P)\cos(\delta+Q-P)$. Its $P$ derivative at the nominal point tends to $-2\cos t_g$ as $\delta$ tends to zero, while its $Q$ derivative tends to zero. With the balanced record it therefore gives a locally invertible pair for $P,Q$ throughout a sufficiently small common neighborhood. The remaining cosine argument is $Q-P+\delta-2\min(d,\delta)$. Thus $G_-$ recovers the clipped imbalance, and any remaining ambiguity is exactly $d\in[\delta,\min(P,Q-P)]$ at fixed $P,Q$. The other budgets are determined by $P,Q,d$. At the admissible corner $P>\delta$ and $Q-P=\delta$, take $d=\delta-z$ and $e=z$ for $0\le z<\delta$. The other two records are fixed, and the change in $G_-$ is $2A(P)\sin^2 z$. This gives a sharp square-root inverse there.

For $d<0$, write $w=-d$ and solve $B_{\rm rec}=\mathscr B(P,Q)$ for $Q=q(P)$ locally. At fixed $G_-$, the equation is $G_-=A(P)\cos x$ with $x=\delta+q(P)-P+2w$. Its partial derivative in $P$ is uniformly negative near zero budgets, so $P$ is a smooth function of $w$ along that level. The derivative of $x$ along the level is positive, and $P$ decreases for $x>0$. Two feasible points with the same $G_-$ and $B_{\rm rec}$ lie on the same local level branch, with $x\ge\delta$ between them. For $w\le\delta$, $G_+=A(P)\cos(\delta+q(P)-P)$ increases strictly as $P$ decreases. For $w\ge\delta$, $G_+=G_-(\cos(2\delta)+\tan x\sin(2\delta))$ increases strictly as $x$ increases. The two expressions agree at $w=\delta$. Thus the three records determine the negative imbalance and its full budget triple.

In the region $u+v+e\le c\delta$ for a sufficiently small fixed $c>0$, the worst inverse Lipschitz gain is of order $\delta^{-1}$. Divide the difference $(G_+-G_-)/2$ by $\sin\delta$. The derivative of this normalized record in $d$ at zero is $-2\sin t_g$, and the derivatives in $P,e$ vanish there. The mean geodesic record and the balanced record give an invertible block in $P,e$. The normalized derivative stays within $O(c+\delta)$ of this limiting nonsingular matrix, yielding a uniform lower bound on the normalized data differences by integration along a segment. To see sharpness, vary $d$ along a small admissible segment at fixed $P,Q$. The balanced report and $G_+$ remain fixed, and $G_-$ changes at order $\delta$ per unit change of $d$.

### A complementary preparation angle gives bounded inverse gain {#ou-native-mixed-complementary-angle}

Let $D(\alpha,t;u,v,e)$ be the optimized native distance. There is an exact identity

$$
D(\pi-\alpha,t;u,v,e)=D(\alpha,t;v,u,e).
$$

Left multiply both preparation rotations by the nominal half-turn and exchange the pair. This preserves distances, exchanges the cap radii and their independent offsets, and leaves the common shift the same. Each probe column is left rotated by the half-turn, while exchanging the reports negates each column difference. The map on lab frames is bijective, so the full box optimum is preserved. The diagonal frame also preserves the identity because the half-turn acts on its coordinates by signs.

Take one central strict geodesic record at $t_g$ and the two strict balanced records at angles $\pi/4,3\pi/4$ with the same $t_b$. Write $Q_+=e+2v$ and $Q_-=e+2u$. The balanced records are $\mathscr B(P,Q_+),\mathscr B(P,Q_-)$, and the geodesic record is $2\sin(t_g-P)\cos(\max(Q_+,Q_-)-P)$. At zero budgets the linearized first record has $P$ derivative $-2\cos t_g$, while the two balanced records have strictly negative derivatives in $Q_+,Q_-$, respectively. This gives an invertible triangular linear part. The nonsmooth angle $\max(Q_+,Q_-)-P$ is Lipschitz and of order $\rho$ on a budget neighborhood of radius $\rho$. The cosine correction and the other nonlinear remainders therefore have Lipschitz constant $O(\rho)$, which is smaller than half the minimum singular value of the linear part for small $\rho$. The three records give a uniform local inverse even across $u=v$. After finding $P,Q_+,Q_-$, recover $e=(Q_++Q_-)/2-P$, $u=(Q_--e)/2$, and $v=(Q_+-e)/2$. The two independent error budgets stay assigned to their original centers in all three measurements.

Write $c_b=-\partial_Q\mathscr B(0,0)>0$ and $p_b=\partial_P\mathscr B(0,0)$. With componentwise absolute error at most $\xi$ on the three separation records, the sharp limiting coefficients of scalar minimax error divided by $\xi$ are

$$
L_P=\frac1{2\cos t_g},\quad
L_d=\frac1{c_b},\quad
L_e=\frac{|p_b/c_b-1|}{2\cos t_g}+\frac1{c_b},\quad
L_u=L_v=\frac1{4\cos t_g}+\frac1{2c_b}.
$$

The limits mean that the lower and upper small-$\xi$ normalized errors both tend to the displayed value when the budget neighborhood then shrinks to zero. The coefficients are absolute row sums of the inverse linear map. The geodesic record gives the increment of $P$, the balanced difference gives the increment of $d$, and their mean gives that of $e$ after subtracting the $P$ contribution. Two feasible triples for the same noisy readout have clean records within $2\xi$ componentwise, and the midpoint of the compatible scalar range gives the upper bound. At an interior budget point off $u=v$, the record image contains an open neighborhood. Opposite record perturbations of size $\xi$ with the signs of the inverse row can share their midpoint observation, yielding the lower bound. The inverse remainder has size $O(\rho)$ relative to the record difference, so both bounds approach the same coefficient.
