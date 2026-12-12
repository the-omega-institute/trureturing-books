# Nine Fixed Hopf Readouts under Joint Angular Errors

Nine fixed Hopf direction readings are necessary and sufficient to attain the full sharp angular tolerance for the squared-norm-three native gate model. The observer faces one unknown rotation common to the readings and an angular error at each reading. The nine requests use three preparations on each coordinate axis. The computer-assisted proof combines a written argument for relative right factors of cyclic grade zero with an exhaustive integer interval proof for the nonzero grades.

## Model and sharp threshold {#ou-nine-hopf-angular-threshold}

Let $C$ cyclically permute the ordered imaginary quaternion coordinates $i,j,k$ by $i\mapsto j\mapsto k\mapsto i$. Let $\mathcal D$ be the four diagonal rotations with entries $\pm1$ and determinant one. Each of the 48 projective gate operators is described by $G=(U,V)$, where $U,V\in\mathcal D\langle C\rangle$ have the same exponent of $C$. Quaternion lifts $u,v$ act by $p\mapsto up\bar v$. The projective convention identifies endpoints differing by an overall sign. The preparation set consists of the sixteen rays represented by the integer quaternions with one zero and three coordinates equal to $\pm1$. Write $Y=R_p$ for the rotation induced by the unit normalization of $p$. Request $(p,n)$ has center $F U Y V^{-1}e_n$, where $F\in SO(3)$ has principal rotation angle at most $r$. A report is a unit vector within shorter-arc distance $\eta$ of its center. The errors may vary independently subject to this bound.

Put $r_1=\tfrac12\arccos(4/5)$ and $r_2=\arccos(3/4)$. For $0\le r<\pi/2$, the optimal threshold is
$$
\rho(r)=
\begin{cases}
\tfrac12\arccos((4-5\cos(2r))/9),&0\le r\le r_1,\\
\pi/4,&r_1\le r\le r_2,\\
\arcsin((2\sqrt2/3)\cos r),&r_2\le r<\pi/2.
\end{cases}
$$
The following requests identify $G$ whenever $\eta<\rho(r)$. At $\eta\ge\rho(r)$ there is a common report for every possible request for two distinct operators, which also prevents identification by adaptive requests. For $r\ge\pi/2$ this can happen at $\eta=0$.

| Axis | Quaternion representatives, scalar coordinate first | Gate addresses from $i+j+k$ |
| --- | --- | --- |
| $i$ | $(0,1,-1,1)$, $(0,1,1,-1)$, $(1,-1,-1,0)$ | $65,14,39$ |
| $j$ | $(0,1,-1,-1)$, $(0,1,1,-1)$, $(1,0,-1,1)$ | $33,14,77$ |
| $k$ | $(1,-1,1,0)$, $(1,0,-1,-1)$, $(1,1,-1,0)$ | $91,35,10$ |

For each address take the sign corresponding to a prime in $(2,3,5,7,11,13)$ to be positive when the prime divides the address and negative otherwise. Each triple $(a,b,c)$ represents $(1+ai+bj+ck)/2$. Multiplying the seed on the left by the first rotor and on the right by the conjugate of the second gives the listed ray. The factor grades agree for each preparation. [Six-prime gate convention](https://github.com/the-omega-institute/trureturing-books/blob/42b38b5e80b21702d98a9c94ad6d39729d9350a4/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L577-L589)

To identify the native actions on the integer shell, set $t=(1+i+j+k)/2$. The eight trigram rotors represent $\ell t^s$ up to sign, with $\ell\in\{1,i,j,k\}$ and $s=1,2$. Coordinate-unit conjugation of $t$ or $-t^2=\bar t$ gives the sign triples of product $+1$ or $-1$, respectively. Conjugation by $t$ induces $C$. At equal grades, $t^s p t^{-s}$ preserves the integer rays, as does multiplication on either side by a coordinate unit. At distinct grades, the remaining factor $t^{s-s'}$ has four coordinates of magnitude $1/2$. Multiplication by it sends a representative with three signed unit coordinates to four odd half-integers. Coordinate-unit multiplication preserves that property. The calculation also applies to grade zero, whose lifts are the coordinate units. The 32 equal-grade one-step addresses exhaust the two nonzero layers. Products from opposite layers supply all 16 diagonal pairs. The resulting 48 projective actions therefore give the native word actions on the integer shell.

## Comparing two candidate operators {#ou-nine-hopf-relative-rotations}

Write $A=U_0^{-1}U_1$, $B=V_0^{-1}V_1$ and $T=U_0^{-1}F_0^{-1}F_1U_1$. Removing the first world's left rotation and relabeling the axes by $V_0^{-1}$ gives centers $Ye_n$ and $TYB^{-1}e_n$. The signs of the relabeled axes appear in both vectors, and hence disappear from their inner product. For each actual axis $a$, the relabeled axis index is $n=a-g\bmod3$ for one common shift $g$. The factors $A,B$ have the same grade and $d(T,A)\le2r$ in principal rotation distance. Conversely, choose a first operator with the prescribed right shift and any left factor of the same grade. Split the rotation $U_0 T A^{-1} U_0^{-1}$ into two opposite half rotations for $F_0,F_1$. This realizes the proposed relative configuration.

Two closed spherical error caps have a common report exactly when the center separation is at most $2\eta$. The triangle inequality gives necessity and a midpoint of a shortest arc gives sufficiency. It therefore suffices to bound the minimum, over all pairs of distinct operators and compatible frames, of their maximum center separation across the requests.

## Relative right factors of grade zero {#ou-nine-hopf-diagonal-factors}

Every scaled column $3Ye_n$ has diagonal magnitude one and other component magnitudes two. Orient the column to have positive diagonal entry. For each actual axis and each slot $n$, the selected triple realizes three distinct pairs of off-diagonal signs among the four possibilities. The integer replay checks this directly. Each triple consequently contains an opposite pair for that slot.

If $B=I$, then $A$ is a coordinate half-turn. Let its axis be $e_h$ and let $T$ have rotation axis $a$ and angle $\theta$. The distance constraint gives $|a_h|\sin(\theta/2)\ge\cos r$ from the inner product of unit quaternion representatives. Choose the two signed columns in slot $h$ as $y_\pm=(e_h\pm2u)/3$ where $u\perp e_h$ and $\|u\|^2=2$. Averaging squared projections yields
$$
\min_\pm |a\cdot y_\pm|^2
\le (a_h^2+4(a\cdot u)^2)/9
\le (8-7a_h^2)/9.
$$
For each unit direction $y$, the half-chord of its displacement under $T$ is $\sin(\theta/2)\sqrt{1-(a\cdot y)^2}$. The maximum half-chord is at least $\sqrt8\cos r/3$ by the projection estimate and $\sin(\theta/2)\ge |a_h|\sin(\theta/2)$. Taking $T$ about $e_h$ through $\pi-2r$ attains this across all sixteen preparations, using the possible magnitudes $1/3,2/3$ of the $h$ coordinate. For $r\ge\pi/2$ take $T=I$.

If $B$ is the half-turn about $i$, the center inner products in slot $i$ are $c+(1-c)(a\cdot y)^2$ with $c=\cos\theta$. At the other two slots they have the opposite sign. Put $u=|a_i|$, $v=|a_j|$, $w=|a_k|$ and name the last two axes so $v\ge w$. At the positive slot some retained scaled projection has magnitude at most $u+2(v-w)$ since at least one of the two patterns $|u\pm2(v-w)|$ is present. At the negative slot with small component $w$, at least one of $|w\pm2(u+v)|$ is present. Its value is at least $2(u+v)-w\ge u+2(v-w)$. Thus one signed inner product is nonpositive for every $T$.

There is also a scaled projection of magnitude at most two in the positive slot. Reflecting the tangential coordinates lets us take the retained patterns to be $|u+2(v-w)|$, $|u-2(v-w)|$ and $|u+2(v+w)|$ with $u\ge0$ and now signed tangential coordinates $v,w$. If both of the first two exceed two, then $|v-w|>1+u/2$. The unit norm gives $(v+w)^2<1-u-9u^2/4\le(1-u/2)^2$, so the third is below two. For $r\le r_1$ and $A$ a half-turn, $c\le-\cos(2r)$, giving one inner product at most $(4-5\cos(2r))/9$. If $A=I$, a negative slot has inner product at most $-c\le-\cos(2r)$, which suffices as well.

To attain the bounds for a relative right half-turn, take $B$ about $i$, $A$ a half-turn about $j$, and $T$ about $j$ through $\pi-2\min(r,r_1)$. In slots $i,j,k$ the three inner products, for any preparation, are respectively $(4+5c)/9$, $-(1+8c)/9$ and $-(4+5c)/9$. Their minimum is $(4+5c)/9$ up to $r_1$ and zero after $r_1$. Half the smaller of the two attained maximum center separations gives $\rho(r)$ above.

## Relative right factors of nonzero grade {#ou-nine-hopf-interval-proof}

Write $A=D_a C^s$, $B=D_b C^s$, $s=1,2$. Let $b_n$ be the $n$-th diagonal entry of $D_b$. There are $2\cdot4\cdot3\cdot4=96$ choices of $(s,D_a,g,D_b)$. Take $T=A R_q$ where $q$ is any nonzero real quaternion representing the relative rotation, set $N=|q|^2$, and write $q=(q_0,q_1,q_2,q_3)$. Its smallest compatible frame budget is $r_q=\arccos(|q_0|/\sqrt{N})$. If $m=n-s\bmod3$, the center inner product has numerator
$$
P(q)=b_n(3Ye_n)^{\mathsf T}D_a C^s\,\bigl(NR_q\bigr)(3Ye_m)
$$
over $9N$. Here $NR_q$ acts on imaginary vectors by $qv\bar q$. Each $P$ is a homogeneous quadratic with integer coefficients.

For every one of the 96 cases, a request at $q=1$ has inner product at most $-7/9$. If $r\le r_1$, rotating by at most $2r$ leaves separation at least $\arccos(-7/9)-\arccos(4/5)>\arccos(-1/9)$. The strict inequality follows by evaluating the cosine of the difference as $(-28+12\sqrt2)/45<-1/9$. This proves the required separation in the first regime.

For $r_1\le r<\pi/2$ set $H(q)=16q_0^2-9N$. When $H\ge0$, verify that some $P\le0$. When $H\le0$, verify that some $P+H\le0$. The second inequality bounds the inner product by $1-16q_0^2/(9N)=\cos(2\rho(r_q))$. For a compatible $q$, $r_q\le r<\pi/2$. Monotonicity of the last branch gives the required bound at $r$. At $H=0$ both tests coincide.

The finite verification is a covering proof. Normalize a maximal absolute coordinate of $q$ to $1$, reversing the overall sign if necessary. The four resulting charts are cubes $[-1,1]^3$ with one fixed coordinate. On each dyadic box bound every quadratic above by summing upper bounds for its signed monomials. Discard a box if the cap polynomial is strictly negative throughout or if one required strict inequality is nonpositive throughout. The code checks that the whole cube is discarded in both regimes for every case. A depth limit raises an error if coverage is incomplete. All bounds and subdivisions are integer operations. This closes all 192 continuous cases.

## Why eight cannot suffice {#ou-nine-hopf-count-lower-bound}

Fix an interior late-branch budget $r_2<r<\pi/2$. With at most eight fixed requests some actual axis is queried at most twice. If two preparations gave opposite tangential patterns in all three slots, their matrices would satisfy $Y'=(2\operatorname{diag}Y-Y)D$ for a diagonal sign matrix $D$. Two distinct columns $j,k$ of the matrix in parentheses have inner product $2Y_{\ell j}Y_{\ell k}\ne0$ with $\ell$ the remaining row, by orthogonality of $Y$. Such $Y'$ is impossible. Thus a common right factor can send the under-queried axis to a slot $h$ lacking an opposite pair.

Use $B=I$ and $A$ a half-turn about $h$. Start with $T$ about $h$ through $\pi-2r$. Only the requests relabeled to slot $h$ can attain the largest half-chord, since other directions have $h$-coordinate magnitude $2/3$. Orient the at most two tight directions to have positive $h$ component. Their tangential components have equal length and are not opposite. Choose a tangent direction with positive inner product with every tight component. Tilt the rotation axis $a$ from $e_h$ toward that direction and adjust its angle by $\sin(\theta/2)=\cos r/(a\cdot e_h)$. This keeps $d(T,A)=2r$. The angle changes only to second order and all tight absolute projections increase to first order. The largest half-chord therefore decreases strictly, while the previously slack requests stay slack for small enough tilt. If there are no tight directions the starting rotation already gives a strict decrease. A midpoint ambiguity then occurs below $\rho(r)$. This proves that nine is the minimum for a fixed design attaining the full curve.

## Replaying the integer proof {#ou-nine-hopf-proof-replay}

In the sign tests, the common dyadic denominator cancels. For a variable interval $[l,u]$, the square ranges from zero if it contains zero, or from $\min(l^2,u^2)$ otherwise, up to $\max(l^2,u^2)$. For two distinct variables the product is bounded by the minimum and maximum of the four endpoint products. Multiplying each interval by its coefficient and summing upper endpoints gives the upper bound used in the covering proof. The replay verifies the table of gate addresses, the three sign patterns per slot, all exact-center inequalities and the full continuous cover. It visits 108,720 dyadic boxes. [Integer verifier](https://github.com/the-omega-institute/trureturing-experiments/blob/57a4f4dd7cc627d52b64b24094b22b24a9005062/experiments/native-hopf-nine-reads/verify.py)
