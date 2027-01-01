# Oriented triple traces at identical ordered pair laws

## The ordered-pair theorem {#ou-native-hopf-ordered-pair-theorem}

::: {.theorem #thm-ou-native-hopf-ordered-pair-laws title="Oriented triple traces at identical ordered pair laws" status="written-proof" proof="pf-ou-native-hopf-ordered-pair-laws" repository="https://github.com/the-omega-institute/trureturing-books" source="The ordered-pair theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4644"}

Fix the original signed native right-factor class of $\sigma=(1,1,1)$. Let $P=n^\perp$ for a real unit $n$, with $0<b=|n\cdot\sigma|<\sqrt3$. Set $A=3-b^2$ and $\alpha_*=\arccos(-(b-1)^2/[4(2-b)])$. In the frozen 23-lag model, a single 735-row original integer table has the following property. For each $P$, angular slack $0<\delta\le1$, and prescribed unit clock axis $u$, there are two stationary laws for each frozen span $T$ satisfying all three conditions.

1. Each law matches the signed target and all Hopf targets on $P$, at all 23 lags, with maximum sampled signed angle strictly below $\alpha_*+\delta$.
2. At every lag, the two laws give the same **ordered** joint distribution of the two normalized quaternion states.
3. At times $0,1,2$, their expected imaginary ordered three-projector traces for $u$ are opposite and nonzero.

The two laws share a full integer-state height bound of at most
$$
\max\!\left\{1450\left\lceil\frac{2000000}{\min(1,\delta/A)\sqrt A}\right\rceil,\,881\sqrt{13}\right\}.
$$
The pair of laws may depend on $u$. The same laws match the Hopf targets simultaneously for every axis in $P$; the ordered pair equality also holds for observations outside $P$.

:::

The frozen input is $d_s(T)=1-K(sT/41)/K(0)$ for $1\le s\le23$ and $T\in[0.059999999,0.060000001]$, with the predecessor's fixed RH spectral kernel $K$. The 23 binary masks have 710 phases in total. Their cyclic mismatch matrix $D$ is invertible, and the predecessor certifies that every entry of $\mu(T)=D^{-1}d(T)$ has a positive lower bound on the span interval and that $\sum_j\mu_j(T)<9/10$. These are the spectral and finite-mask inputs used below. [Frozen target and 711-row table](https://github.com/the-omega-institute/trureturing-books/blob/a9a1f96b1d67b01400b81b100e305c1be4d64c25/books/omega-unification/en/appendix-g-native-hopf-lift-infimum.md)

::: {.proof #pf-ou-native-hopf-ordered-pair-laws}

## A reversible pair law from the oriented faces of a tetrahedron

Write $x_0=1,x_1=i,x_2=j,x_3=k$. For distinct $x=x_a$, $y=x_b$, the relative quaternion $w=\bar x y$ is a signed coordinate unit. Choose $\tau\in\{\sigma,-\sigma\}$ so $w\cdot\tau=-1$. Then, for $r=(1+\tau)/2$ and $\ell=y r\bar x$, the scalar part of $\ell$ equals the scalar part of $wr$, namely $1/2$. Left and right multiplication by basis units permutes quaternion coordinates and their signs. Thus the three imaginary coordinates of $\ell$ are each $\pm1/2$. The original letter $G_{ab}(v)=\ell v\bar r$ sends $x_a$ to $x_b$, and is itself an integer signed permutation on quaternion coordinates. For any basis unit $v$, the product $\ell v\bar r$ has half-integer coordinates and unit norm. More directly, $v=x_a s_0$ for a signed basis unit $s_0$, and
$$
G_{ab}(v)=x_b r s_0\bar r.
$$
Conjugation by $r=(1+\tau)/2$ fixes the real basis and permutes the imaginary basis with signs, as follows from the matrix $(-I+\tau\tau^{\mathsf T}+[\tau]_\times)/2$. Hence each image is a signed basis unit.

Use the four oriented faces
$$
F_+=\bigl((1,2,3),(0,3,2),(0,1,3),(0,2,1)\bigr)
$$
and let $F_-$ reverse the cyclic order of each face. Give each face a guarded period-three orbit built from its three corresponding original letters. Assign distinct tags to all 24 new phases, taking the first 24 primes above 725. Their largest value is 881. Each row scales by the ratio of its successor tag to its source tag. Include the original 710 addressed binary rows and the unit hold, with addressed rows ordered by decreasing source tag. The resulting table has $710+24+1=735$ rows. At a tagged primitive payload, a row passes exactly when its source tag divides the current tag. This follows from the integer signed-permutation letter preserving primitivity and the successive row tags being coprime. Every old row and phase retains its designated first-passing output. Every new orbit has full-state first-return period three.

The new payloads may also be $x_a S$, where $S$ is one of the seven integer quaternions
$$
1,\quad 1\pm\sigma,\quad 1\pm 2\sigma,\quad 2\pm\sigma,
$$
with $\sigma$ used here as a pure quaternion. Each payload is primitive, has norm at most $\sqrt{13}$, and the same letters send $x_a S$ to $x_b S$, because $S$ commutes with $r$. Thus the twist choice leaves the table and guard unchanged. The added full-state height is at most $881\sqrt{13}$.

For either face family give equal mass to the four cycles, and use the uniform phase on each. At lag $s\equiv0\bmod 3$, every vertex appears exactly three times as the ordered pair $(a,a)$. At $s\equiv1\bmod 3$, the two faces incident to each unoriented edge traverse it in opposite directions. Thus each of the twelve directed edges appears exactly once. At $s\equiv2\bmod 3$ these pairs are transposed, which preserves their counts. This proves equality of the ordered normalized-state pair distribution for either family at every lag, also after the common twist $S/\|S\|$.

With $h_s=1_{3\nmid s}$, the additional signed deficit is $h_s$. When $3\nmid s$, the relative quaternions of the twelve directed edges have scalar part zero, with each imaginary coordinate axis occurring four times up to sign. A common right twist rotates these three axes together, keeping the sum of their squared projections onto any unit axis equal to one. Hence the additional Hopf deficit is $4h_s/3$ for every unit clock axis. The added cycles have maximum sampled angle $\pi/2<\alpha_*+\delta$.

## Exact compensation at all frozen lags

Orient $n$ to make $b=n\cdot\sigma>0$. The oblique height construction supplies a fixed pool of at most 40 rational parameters $t_i$ on $\sigma\cdot t=-1$. All obey the strict angular budget and give negative scalars $c_i=(\|t_i\|^2-1)/(1+\|t_i\|^2)$. Its moment polytope contains a relative open neighborhood of $Q=M/(1+\nu)$ in the affine space $\sigma^{\mathsf T}Q\sigma=1$. Indeed, the ten vertices before rounding contain a relative ball. Rounding moves their convex surrogates by less than half its radius, so their support function bounds that of the centered half-radius ball in every direction. The same neighborhood property follows after undoing the invertible rescaling. [Rounded and rescaled moment polytope](https://github.com/the-omega-institute/trureturing-books/blob/6ac77fb590b97da6086f0a8bfb30237157358d2f/books/omega-unification/en/appendix-g-native-hopf-oblique-height.md#an-oblique-upper-bound-with-exact-rational-moments)

Use the basis $e=(\sigma-bn)/\sqrt A,\ f=n\times e,\ n$. With $\nu$ fixed, vary the plane compression from $d_0=1/2-\nu$ to a real $d$ near $d_0$. Take $M(d)$ with diagonal entries $d,d,1-\nu-2d$, with $en$ and $ne$ entries
$$
\frac{1+\nu-Ad-b^2(1-\nu-2d)}{2b\sqrt A},
$$
and with the other off-diagonal entries zero. This gives $\operatorname{tr}M(d)=1-\nu$, $\sigma^{\mathsf T}M(d)\sigma=1+\nu$ and $M(d)|_P=d I_P$. At $d_0$ it is the height theorem's matrix. Consequently $Q(d)=M(d)/(1+\nu)$ remains in the same polytope for $d$ sufficiently close to $d_0$.

For a convex realization $Q(d)=\sum_i\theta_i t_i t_i^{\mathsf T}$, define
$$
\beta_i=\frac{\theta_i(1+\|t_i\|^2)}{1+\operatorname{tr}Q(d)}.
$$
These weights sum to one. The relative quaternion of the binary launch has imaginary part $w_i=(1-c_i)t_i$. Then $\sum_i\beta_i c_i=-\nu$ and $\sum_i\beta_i w_iw_i^{\mathsf T}/(1-c_i)=M(d)$. To see the second equality, use $1-c_i=2/(1+\|t_i\|^2)$ and $1+\operatorname{tr}Q(d)=2/(1+\nu)$. The Hopf deficit of a mismatch is $2(1-c_i^2-(v\cdot w_i)^2)$ for unit $v$. Its ratio to the signed deficit $1-c_i$, averaged under $\beta$ for $v\in P$, is therefore
$$
R(d)=2(1-\nu-d).
$$
At $d_0$ it equals one. Varying $d$ gives an open interval of scalar ratios around one, using the same rational launch pool and the same angles and heights.

Let $a=D^{-1}h$, and allocate positive total probability $\epsilon$ to either face family. Set
$$
m_j=\mu_j(T)-\epsilon a_j,\qquad
R_j=\frac{\mu_j(T)-\tfrac43\epsilon a_j}{m_j}.
$$
For sufficiently small $\epsilon>0$, all $m_j>0$, all $R_j$ lie in the open ratio interval, and $\epsilon+\sum_jm_j<1$. The lower bounds on the 23 entries of $\mu(T)$ are uniform and the ratio interval is independent of $T$, so the same sufficiently small $\epsilon$ works throughout the frozen span interval for fixed $P,\delta$. For each $j$ choose the loss weights $\beta_{j,i}$ for $R_j$, and give its binary cycles probabilities $m_j\beta_{j,i}/(1-c_i)$, distributed uniformly along their phases. Their total is at most $\sum_jm_j$ since $c_i<0$. Put the rest of the mass on the unit hold after reserving $\epsilon$ for the faces. Use identical binary and hold contributions in both laws. Multiplying by the cyclic mismatch matrix shows
$$
Dm+\epsilon h=d(T),\qquad D(m_jR_j)_j+\tfrac43\epsilon h=d(T),
$$
the signed deficit vector and the Hopf deficit vector for every unit axis of $P$, respectively. This changes no pair-law equality between the two laws.

## The three-point observable

Let $u'=S u\bar S/\|S\|^2=(\xi,\eta,\zeta)$. The four Hopf vectors $p_a=x_a u'\bar x_a$ have coordinates
$$
(\xi,\eta,\zeta),\quad(\xi,-\eta,-\zeta),\quad(-\xi,\eta,-\zeta),\quad(-\xi,-\eta,\zeta).
$$
The imaginary trace of the product of the three associated rank-one qubit projectors is one quarter of their ordered Bloch determinant. Binary cycles and the hold contribute zero imaginary part, because their triples use at most two different projectors. The four face determinants in $F_+$ sum by multilinearity to
$$
\det[p_1-p_0,\ p_2-p_0,\ p_3-p_0]=-16\xi\eta\zeta.
$$
Cyclic reindexing of the three times preserves each determinant. Reversing the order negates it. The imaginary expected traces of the two full laws are therefore $-\epsilon\xi\eta\zeta$ and $+\epsilon\xi\eta\zeta$. [Frozen ordered trace in Lean](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.lean#L52)

It remains to choose $S$ with no vanishing coordinate of $u'$. The twists above rotate $u$ about $\sigma/\sqrt3$ through seven distinct angles modulo $2\pi$, corresponding to tangent half-angles $\sqrt3\,t$ for $t=0,\pm1,\pm2,\pm1/2$. If $u$ is parallel to the axis, its coordinates are already all nonzero and the twists fix $u$. Otherwise the variable part of each coordinate of the orbit is a sinusoid with nonzero amplitude, since the projection of each coordinate basis direction on $\sigma^\perp$ is nonzero. Each coordinate has at most two zero angles around the full orbit. At most six angles are therefore forbidden, and one of the seven twists gives nonzero product for the prescribed $u$. For $n=(3,4,0)/5$ and $u=(12,-9,20)/25$, the identity twist already gives opposite means $\pm432\epsilon/3125$.

:::
