# Exact Replay Periods for Rational Mismatch Data

Fix a legal reversible gate edge and an effective clock. For a rational mismatch profile with denominator $729$ observed through lag $363$, there are words of least period $729$ times $21$, $26$, $28$, $30$, $31$, $32$, or any integer at least $35$. Observations of the same plateau through lag $716$ rule out a $1458$-tick word. Finite fields give the constructions. For the exclusion, folding and the binary overlap bounds reduce the problem to a finite test of local occupancies. [Exact replay on a fixed gate edge](appendix-a-native-rh-waist-finite-spacing.md#sec-waist-finite-spacing-rational-knots)

For a cyclic binary word $x$ of length $L$, write $w$ for its number of ones, $A_j=\sum_{i\bmod L}x_i x_{i+j}$ for its autocorrelation, and $H_j=w-A_j$ for its mismatch half-count. A cyclic shift preserves weight, so the mismatch fraction is $2H_j/L$. On the fixed edge, the expected deficit at a clock node is this fraction times the edge deficit when the initial phase is uniform.

## Autocorrelation parity at twice an odd length {#sec-waist-autocorrelation-parity}

**ARGUED.** Let $L=2M$ with $M$ odd. For a cyclically symmetric array $a_j=a_{-j\bmod L}$ over $\mathbb F_2$, put $A(z)=\sum_{j=0}^{L-1}a_jz^j$. The array is the autocorrelation modulo two of some binary word of length $L$ exactly when $a_M=0$ and every self-reciprocal irreducible factor of $z^M-1$ has even multiplicity in $\gcd(A,z^{2M}-1)$. A monic factor $f$ is self-reciprocal if $z^{\deg f}f(z^{-1})=f(z)$. If $2^r\equiv-1\bmod M$ for some $r$, all factors are self-reciprocal and the multiplicity condition says that the gcd is a square.

In $R=\mathbb F_2[z]/(z^{2M}-1)$ let $z^*=z^{-1}$. The required representation is $A=XX^*$ because the coefficients of the product count cyclic differences and the representative of $X$ of degree below $L$ gives a binary word. Set $y=z^{M+1}$ and $\epsilon=1+z^M$. Then $y^M=1$, $\epsilon^2=0$, $\epsilon^*=\epsilon$, and $z=y(1+\epsilon)$. These identities give a surjection from $S[\epsilon]/(\epsilon^2)$ onto $R$, where $S=\mathbb F_2[y]/(y^M-1)$. Both rings have dimension $2M$ over $\mathbb F_2$, so the map is an isomorphism. Since $M$ is odd, $y^M-1$ has simple roots and $S$ splits into a product of finite fields.

At $y=1$ the norm of $u+\epsilon v$ is $u^2=u$. Substituting $z=1+\epsilon$ shows that the $\epsilon$ coefficient of $A$ is $A'(1)=a_M$, since the other symmetric pairs cancel in the derivative. This factor requires exactly $a_M=0$.

On each other self-reciprocal factor, inversion is a nontrivial field automorphism of order two, since an element of odd order that equals its inverse must be one. Write $A=a+\epsilon b$. Symmetry puts $a$ and $b$ in the fixed field. If $A=(u+\epsilon v)(u+\epsilon v)^*$ and $a=0$, then $u=0$ and hence $b=0$. The zero target is the norm of zero. For $a\ne0$, choose $uu^*=a$ and $t+t^*=b/a$, then set $v=ut$. If the fixed field has $q$ elements, the norm $u\mapsto u^{q+1}$ is onto its nonzero elements by cyclicity of the multiplicative group. The trace $t\mapsto t+t^*$ has kernel equal to the fixed field and image contained in it, hence is onto. The resulting norm is $a+\epsilon b$. In this component the other factors are units, so the factor generates the same ideal as $z^M-1=\epsilon$. The gcd exponent is zero, one or two according as $a+\epsilon b$ is a unit, a nonzero multiple of $\epsilon$ or zero. The condition therefore excludes exponent one.

Inversion exchanges the remaining factors in pairs. If $\sigma$ is the inversion isomorphism from the second ring to the first, an invariant pair has the form $(a,\sigma^{-1}(a))$ and is the norm of $(a,1)$. The Chinese remainder theorem assembles $X$ from the components. When $2^r\equiv-1\bmod M$, the relation $y^{-1}=y^{2^r}$ preserves every field factor, giving the square test.

## An extended observation window excludes the doubled period {#sec-waist-doubled-period-obstruction}

**ARGUED.** Set $P=729$ and prescribe the mismatch fractions $q_j=2U_j/P$, where $U_j=14\min(j,1)+2\min(j,7)$. A binary word of length $2P$ cannot realize all observations at $0\le j\le724$.

At length $2P$, the required half-counts are $2U_j$. Complement the word if necessary so that $56\le w=56+c\le729$. Reflection leaves only the nine values at $P-4,\ldots,P+4$ unspecified. The reference profile fills these with the plateau value $56$. Its half-count sum is $56\cdot2P-224$. The deficit $224$ consists of $56$ at lag zero and $4(7-j)$ at each of the positive and negative lags $1,\ldots,6$. The actual sum is $w(2P-w)$, so the total deviation of the missing values from the plateau satisfies

$$
\Delta_c=c(1346-c)-2912,\qquad -504\le\Delta_c\le9c.
$$

The lower bound excludes $c=0,1$. For $3\le c\le673$, the concave function $\Delta_c-9c=c(1337-c)-2912$ is positive at both endpoints, excluding this entire range. Thus $c=2$. The nine missing overlaps are nonnegative with total $9c-\Delta_c=242$.

Write $|j|$ for circular distance. The reference autocorrelation is $2+4(7-|j|)_++28\mathbf 1_{j=0}$. Its Fourier value at a nonzero frequency $k$ is $R_k=56+8\sum_{i=1}^6(7-i)\cos(\pi ki/P)$. Choose the positive weights in the table and set $G_s=\sum_k\lambda_k(-1)^k\cos(\pi ks/P)$ for $0\le s\le4$.

| $k$ | 69 | 226 | 393 | 560 | 729 |
|---|---:|---:|---:|---:|---:|
| $\lambda_k$ | 649 | 167 | 89 | 65 | 30 |

Each Fourier value of an actual autocorrelation is the squared modulus of the word polynomial at the corresponding root of unity. Removing the reference value two at each missing lag and bounding the missing contribution by its mass times the greatest $G_s$ gives the following upper bound on the weighted sum of the five squared moduli.

$$
\sum_k\lambda_k R_k-2\left(G_0+2\sum_{s=1}^4G_s\right)+242\max_{0\le s\le4}G_s.
$$

The sign can be checked with rational arithmetic. Reduce each cosine index modulo $1458$ and up to reflection to $t\in[0,P]$. Set $\pi_0=314159265/10^8$ and replace $\cos(\pi t/P)$ by

$$
C_t=10^{-6}\left\lfloor 10^6\sum_{j=0}^{10}\frac{(-1)^j(\pi_0t/P)^{2j}}{(2j)!}\right\rfloor .
$$

In Machin's formula $\pi=16\arctan(1/5)-4\arctan(1/239)$, alternating sums of lengths six and seven, and three and four, respectively, give $0<\pi-\pi_0<10^{-8}$. The Taylor remainder is at most $4^{21}/21!$, so after rounding each replacement has error below $2\cdot10^{-6}$. After multiplication by $10^6$, the approximated weighted reference term is $116682578496$ and the five $G_s$ values are $(-536000000,-534263392,-535330005,-535034191,-535066380)$. The upper bound has rational approximation $-2978386496/10^6$. Its error is below $(168+18+242)1000\cdot2\cdot10^{-6}=0.856$, so the weighted sum of squared moduli is strictly negative. This is impossible.

## Integral norm conditions with one fewer observation {#sec-waist-lag-723-integral-norm}

At horizon $723$, take $w=58$ and set $A(P+s)$ for $s=0,\ldots,5$ to $(38,22,26,21,23,12)$, with reflection. All other lags take their reference values. The added deviation is $36+2(20+24+19+21+10)=224$, so the total autocorrelation is $w^2$. Folding modulo six gives $(588,563,548,554,548,563)$, exactly the autocorrelation of the count vector $(7,9,14,10,9,9)$. The Euclidean algorithm over $\mathbb F_2$ gives $\gcd(A,z^{1458}-1)=(z+1)^2$, and the antipodal value $38$ is even.

The completion also has a nonnegative full spectrum. Set $x=\cos(\pi k/P)$ and define the Chebyshev polynomials by $T_0=1$, $T_1=x$, $T_{i+1}=2xT_i-T_{i-1}$. At a nonzero frequency its Fourier value is $R(x)+(-1)^k B(x)$ where $R=56+8\sum_{i=1}^6(7-i)T_i$ and $B=36+2(20T_1+24T_2+19T_3+21T_4+10T_5)$. On the $16$ equal subintervals of $[-1,1]$, the minimum Bernstein coefficients of $(R-B)/(1-x)$ and $R+B$ are $21/80$ and $4777/3072$, respectively. For an interval $[l,h]$, expand $F(l+(h-l)t)=\sum_{j=0}^d b_jt^j$ and compute each Bernstein coefficient as $\sum_{j=0}^i b_j\binom{i}{j}/\binom{d}{j}$. The resulting nonnegativity also covers $x=1$, where $R-B=0$. The zero-frequency value is $w^2$.

**ARGUED.** This completion cannot be the cyclic autocorrelation of an integer word. In $(\mathbb Z/2809\mathbb Z)[z]/(z^2-1708z+1)$, write $S_j=z^j+z^{-j}$. The recurrence $S_0=2$, $S_1=1708$, $S_{j+1}=1708S_j-S_{j-1}$ gives $S_9=1$. Thus $z^9$ satisfies $u^2-u+1=0$, and multiplication by $u+1$ gives $z^{27}=-1$. In particular $z^{1458}=1$ and $z^{729}=-1$. The discriminant modulo $53$ is $34$, and $34^{26}\equiv-1\bmod53$, so the quotient modulo $53$ is a field. The element $z-1$ is a unit in the original ring, and the constant reference term sums to zero. Evaluation of the autocorrelation polynomial gives

$$
56+4\sum_{i=1}^{6}(7-i)S_i-(36+20S_1+24S_2+19S_3+21S_4+10S_5)
\equiv2067=53\cdot39\bmod2809.
$$

If $A(z)=X(z)X(z^{-1})$, its vanishing modulo $53$ would force one factor to vanish. Inversion $z\mapsto z^{-1}$ would force the other factor to vanish as well. Their product would be zero modulo $53^2$, contrary to the residue $2067$. The next section uses binary occupancies to constrain every completion.

## Folded occupancies exclude every completion at lag 723 {#sec-waist-folded-occupancy-obstruction}

**ARGUED.** For the same target, observations through lag $723$ already exclude length $1458$. Suppose a realizing word exists. The missing half-counts are now at $P-5,\ldots,P+5$. Complement again so that $w=56+c\le729$. The total deviation formula at lag $724$ still holds, now with $-616\le\Delta_c\le11c$. The lower bound excludes $c=0,1$. On $3\le c\le673$, the concave function $\Delta_c-11c$ is positive at both endpoints. Thus $c=2$ and $w=58$. Put $a_s=A(P+s)=A(P-s)$. Then $a_0+2\sum_{s=1}^5a_s=246$.

Fold the two halves of the binary word into the length-$P$ occupancy sequence $n_i=x_i+x_{i+P}$. Expanding the product gives its autocorrelation $F(j)=\sum_{i\bmod P}n_i n_{i+j}=A(j)+A(P+j)$. At circular distances $7,\ldots,364$ both lags lie on the observed plateau after reflection, so $F(j)=4$. At lag one, $F(1)=26+a_1$. Each double site contributes two to $a_0$, so the number of single sites is $m_1=58-a_0$.

Let $p$ and $q$ count double sites with an occupied right or left neighbor, respectively, and let $E$ count adjacent pairs of single sites. Counting adjacency by the two occupancies gives $F(1)=2(p+q)+E$. In the set counted by $p$, two sites at distance at least seven would contribute at least four at that lag from the double sites and at least one from their occupied right neighbors, contradicting the plateau value four. The same holds for $q$. Lift either set to $[-6,6]$ about one of its elements. The extreme separation is at most twelve, so it equals the circular distance and is at most six. Each set thus fits in seven consecutive sites and $p,q\le7$.

If every consecutive triple has total occupancy at most four, two sites counted by $p$ cannot have separation one or two. Either separation puts two double sites and an occupied neighbor in a triple of sum at least five. Reflection gives the same separation for $q$. Thus $p,q\le3$. Since $E\le m_1$, we obtain $a_0+a_1\le44$.

Otherwise fix a triple of total occupancy at least five. A triple with occupancy $(1,1,1)$ must start within circular distance six of that fixed start, since a larger shift would contribute at least five to $F$. The fixed triple contains at least two double sites. Each forbids the three starts that cover that site, and their union has at least four of the thirteen candidate starts. There are at most nine triples of type $(1,1,1)$. A single site with two single neighbors is the center of one such triple. It follows that $2E\le m_1+9$, which together with $p,q\le7$ gives $a_0/2+a_1\le71/2$.

Two weighted Fourier inequalities exclude these cases. For each row use the modes $k$ and weights $\lambda_k$ given there, and put $R=\sum_k\lambda_k R_k$, $G_s=\sum_k\lambda_k(-1)^k\cos(\pi ks/P)$ and $d=(1,2,2,2,2,2)$. Use the displayed $b_0,b_1$ and set the other $b_s=0$. The weighted Fourier sum is at most $V+\sum_s d_sa_sb_s$, where

$$
V=R-2\sum_s d_sG_s+246\max_s(G_s-b_s).
$$

This removes the reference contributions at the missing lags and bounds the $G_s-b_s$ contribution by the nonnegative mass $246$. With the same rational cosine approximations as for lag $724$, the error of $10^6V$ is below $2(168+22+246)\sum_k\lambda_k$.

| Modes $k$ | Weights $\lambda_k$ | $b_0,b_1$ | Approximate $10^6V$ | Error bound for $10^6V$ |
|---|---|---|---:|---:|
| 212, 430, 728 | 471, 219, 18 | 1000, 500 | -48041771094 | 617376 |
| 212, 438, 617 | 325, 80, 123 | 500, 500 | -36474122714 | 460416 |

In the first case the first row bounds the scaled Fourier sum by $-4041153718$. In the second case the second row bounds it by $-973662298$. Both contradict Fourier nonnegativity, completing the exclusion at lag $723$.

## Cyclic convolution bounds exclude length 1458 at lag 722 {#sec-waist-lag-722-convolution-obstruction}

**ARGUED.** The same half-count profile through lag $722$ cannot be realized by a length-$1458$ binary word. Suppose a word realizes these observations. The thirteen missing lags are $P-6,\ldots,P+6$. After complementation $w=56+c\le729$, and $-728\le\Delta_c\le13c$. The same quadratic $\Delta_c$ as above excludes $c=0,1$. For $3\le c\le673$, the concave function $\Delta_c-13c=c(1333-c)-2912$ is positive at both endpoints. Thus $w=58$ and the nonnegative overlaps satisfy $a_0+2\sum_{s=1}^6 a_s=250$.

Use the folded occupancies $n_i$ from the preceding proof. The two reflected lags giving $F(j)$ lie on the observed plateau whenever the circular distance is at least seven, since $P-7=722$. Thus $F=4$ on these distances. Let $D=a_0/2$ count double sites and $m=58-2D$ count singles. For $1\le h\le6$, let $p_h,q_h$ count doubles with occupied neighbors at offsets $+h,-h$, respectively, and let $E_h$ count pairs of singles at displacement $+h$. The same alignment argument at each $h$ gives $p_h,q_h\le7$. Counting pairs by occupancy gives $F(h)=2(p_h+q_h)+E_h$. The known overlaps at these six lags sum to $96$, so $\sum_{h=1}^6 F(h)=221-D$. Write $p=p_1$, $q=q_1$, and $E=E_1$.

The two certificates below force $(3/4)a_0+a_1>125/4$ and $D+a_1>28$. If every consecutive triple has mass at most four, $p,q\le3$ as at lag $723$. The starts of runs of five successive singles have pairwise distance at most six. Aligning two at a larger distance would contribute at least five to $F$. There are therefore at most seven such starts. If $r$ counts maximal runs of singles, then $E=m-r$ and $m\le4r+7$, since each run of length $l$ contains $\max(l-4,0)$ five-site starts. The identities include the case $m=0$, and the whole cycle cannot be a single run because $m\le58$. Hence $26+a_1=F(1)\le12+(3m+7)/4$, contradicting the first certificate.

In the other case, a triple has mass at least five. As in the lag-$723$ proof, the number $T$ of triples of singles is at most nine and $2E\le m+T$. Substituting into $F(1)$ gives $D+a_1\le3+2(p+q)+T/2$. The second certificate then forces $p+q\ge11$. Reflect if necessary so that $p\ge6$ and put its sites in $0,\ldots,6$, with the first at $0$. All seven positions are occupied. Any omitted position is unique, lies after $0$, and follows a site counted by $p$. At least six positions are double, so both triples starting at $0$ and $4$ have mass at least five. A triple of singles must start in $[-2,6]$ to be within six of both starts. Starts $-2,-1,0$ meet the double at $0$. Starts $1,\ldots,5$ each meet at least two positions of the occupied block, so each meets a double. Thus $T\le1$, which with $D+a_1>28$ gives $p+q\ge13$. One directional set has seven sites, yielding seven consecutive doubles.

Rotate these doubles to $0,\ldots,6$. Each seven-site window starting at $j\in[7,722]$ has total mass at most two, since alignment with the doubles contributes twice that mass to $F(j)=4$. All singles are in $[7,728]$. For a single at $i$, the window starting at $\min(i,722)$ includes the site and its next six sites that lie before wraparound. The wrapped positions are doubles. Hence a single has at most one further single at offsets $1,\ldots,6$, and $\sum_{h=1}^6 E_h\le m$. Therefore $221-D\le6\cdot28+m=226-2D$, which gives $D\le5$ despite the seven doubles.

For the certificate, set $N=2P$, use residues modulo $N$, and for each selected integer $k$ form $t_j=P-2\min(kj\bmod N,-kj\bmod N)$ and $u_j=t_j(3P^2-t_j^2)$ for $0\le j<N$. Write $C_k(s)=\sum_j u_j u_{j+s}$. Then $C_k(0)>0$ since $u_0\ne0$, and $C_k(P+s)=(-1)^kC_k(s)$ because $u_{j+P}=(-1)^k u_j$. For a row of positive weights use $L(j)=\sum_k\lambda_k C_k(j)/C_k(0)$. Expanding the squared cyclic convolution shows $\sum_j A(j)C_k(j)=\sum_j(\sum_i x_i u_{j-i})^2$, so $Q=\sum_j A(j)L(j)\ge0$.

Set $G_s=L(P+s)$, $d=(1,2,2,2,2,2,2)$, $b_1=500000$ and $b_s=0$ for $s\ge2$. The reference overlap from lag $724$ gives

$$
R=\sum_k\lambda_k
\frac{2(\sum_j u_j)^2+56C_k(0)+8\sum_{s=1}^6(7-s)C_k(s)}{C_k(0)}.
$$

Subtracting its overlap two at every missing lag and using the mass $250$ gives

$$
Q\le V+b_0a_0+1000000a_1,\qquad
V=R-2\sum_s d_sG_s+250\max_{0\le s\le6}(G_s-b_s).
$$

| Modes $k$ | Weights $\lambda_k$ | $b_0$ | Upper cap | $\lfloor V\rfloor$ |
|---|---|---:|---:|---:|
| 184, 368, 370, 485, 610, 729 | 366965, 68337, 119151, 2395, 13085, 35846 | 750000 | 31250000 | -33904719 |
| 186, 188, 382, 519, 521, 729 | 238025, 69399, 130601, 52496, 10934, 65886 | 500000 | 28000000 | -28276346 |

To reproduce the last column, sum the $1458$ integer products for each $C_k(s)$, $0\le s\le6$, use $C_k(P+s)=(-1)^kC_k(s)$, and take the largest of the seven rational values defining $V$. In each row $\lfloor V\rfloor+1$ plus the upper cap is strictly negative. Therefore $b_0a_0+1000000a_1$ must exceed that cap, giving the two stated inequalities.

## Local occupancy bounds exclude length 1458 at lag 721 {#sec-waist-lag-721-interval-obstruction}

**ARGUED.** Observations through lag $721$ rule out a length-$1458$ binary word. With fifteen missing lags, the same weight calculation gives $-840\le\Delta_c\le15c$. The cases $c=0,1$ violate the lower bound. For $3\le c\le673$, $\Delta_c-15c=c(1331-c)-2912$ is concave and positive at both endpoints. Hence $w=58$, and the folded sequence $n$ has entries in $\{0,1,2\}$ and mass $58$ on the cycle of length $729$. At every circular distance at least eight, $F$ equals four since $P-8=721$. In fact the following proof needs only $F\le4$ at those distances. The total at the near lags satisfies

$$
K=\sum_{d=-7}^7 F(d)\ \ge\ 58^2-714\cdot4=508.
$$

On the cycle, or on any line interval of length at least eight, let $Q_i$ be the mass within seven steps of site $i$ in that domain and $r_i$ the largest mass of an eight-site window containing $i$. Set $e_i=Q_i-r_i$. Sort the $Q_i$ copies of sites by coordinate, repeating each site according to its entry. Two ranks differing by at least $r_i$ must be at distance at least eight. If their distance were smaller, the whole span would extend to an eight-site window within the neighborhood, containing $i$, with at least $r_i+1$ copies. Thus at least $e_i(e_i+1)/2$ pairs in this neighborhood have distance $8,\ldots,14$. For a pair at distance $d$ the possible centers are at most $15-d$ consecutive sites and fit in an eight-site window. If all such windows have mass at most $b$, the total center weight is at most $\min(b,2(15-d))$. Write $p_d$ for the number of copy pairs at distance $d$ in the domain, each counted once, and let $T$ be any upper bound on $\sum_{d=8}^{14}p_d\min(b,2(15-d))$. Summing the rank count with weight $n_i$ gives $\sum_i n_i e_i(e_i+1)/2\le T$. For integer $e\ge0$, both $e\le e(e+1)/2$ and $2e\le1+e(e+1)/2$ hold. With domain mass $N$ this yields

$$
\sum_i n_i e_i\le\min\bigl(T,\lfloor(N+T)/2\rfloor\bigr).
$$

Let $M$ be the maximum cyclic eight-site mass. If $M\le6$, use the bound on the full cycle with $b=6$ and $p_d=F(d)\le4$. It gives $T=144$ as an upper bound and thus $K=\sum_i n_i Q_i\le6\cdot58+101=449$. For $7\le M\le16$, rotate a maximizing window $X$ to sites $0,\ldots,7$. Its complement $E=[8,728]$ is a line of mass $N=58-M$. A path between its ends through $X$ has length at least nine, so near pairs in $E$ use ordinary line distances. Let $L$ and $R$ be the seven entries immediately before and after $X$, both in increasing cyclic order. Put $Z=LXR$ and let $C$ count the products for pairs at distance at most seven with one site in $X$ and one outside. Every such pair appears in $Z$. Hence $K=M^2+2C+\sum_{i\in E}n_i Q_i$, with $Q_i$ now taken on $E$.

For any ternary eight-site window $Y$ of mass at most $M$, put $c_t(X,Y)=\sum_{0\le i,i+t<8} X_iY_{i+t}$. Let $B_R$ be the largest mass of $Y$ satisfying $c_t(X,Y)\le4$ for $0\le t\le7$. Define $B_L$ by reversing $X$ in this test. Let $G$ be the cap obtained with all offsets $-7\le t\le7$. Reversing both words negates $t$, so reversing $X$ gives the same $G$. For a window starting at $s$ in $E$, each cross count $c_t(X,Y)$ is bounded by $F(s+t)$ whenever $8\le s+t\le721$. Accordingly starts $8,\ldots,14$ give cap $B_R$ and starts $15,\ldots,714$ give cap $G$. Reflecting by $i\mapsto7-i\bmod729$ sends starts $715,\ldots,721$ to $8,\ldots,14$, giving cap $B_L$ at the other end. Set $b=\max(B_L,B_R)$.

Only the first and last fourteen sites of $E$ can belong to windows exceeding $G$. The first fourteen have mass at most $\operatorname{mass}(R)+B_R$, since the seven sites after $R$ lie in the window beginning at $14$. The analogous mass bound at the other end uses $L$ and $B_L$. Therefore

$$
\sum_{i\in E}n_i r_i\le S=\min\bigl(Nb,\ NG+(B_L-G)(\operatorname{mass}(L)+B_L)
+(B_R-G)(\operatorname{mass}(R)+B_R)\bigr).
$$

For $8\le d\le14$ put $h_d=\sum_{j=0}^{21-d} Z_jZ_{j+d}$. All pairs in this sum contribute to $F(d)$ and none contribute to the line count $p_d$ on $E$. Each either meets $X$, or crosses from $L$ to $R$ with line distance $729-d$ in $E$. Thus $p_d\le4-h_d$. The rank bound on $E$ then gives

$$
T=\sum_{d=8}^{14}(4-h_d)\min\bigl(b,2(15-d)\bigr),\qquad
K\le U=M^2+2C+S+\min\bigl(T,\lfloor(N+T)/2\rfloor\bigr).
$$

The finite check uses all $3^8$ vectors for $X$ and $Y$, and all $3^7$ vectors for each of $L$ and $R$. Keep exactly those $Z$ for which every eight-site sum is at most $M$ and every $h_d$ is at most four. All tests use integer sums. The search can discard a strip early when its concatenation with $X$ already violates a bound, since the entries are nonnegative. The following loops specify the calculation with indices in $Z$ starting at zero.

~~~text
for M in 7 through 16
    count = 0, largest = 0
    for X of length 8 and mass M
        compute B_R, B_L, G by the cross-count tests over Y
        for each L and R of length 7
            Z = concatenate(L, X, R)
            if some 8-site sum exceeds M, skip Z
            compute h_d for d = 8 through 14
            if some h_d exceeds 4, skip Z
            C = sum of Z_i * Z_j for 7 <= i <= 14, |i-j| <= 7, j outside 7..14
            compute S, T, U by the displayed formulas
            count = count + 1, largest = max(largest, U)
    record count and largest
~~~

| $M$ | Retained ordered triples $(L,X,R)$ | Largest $U$ |
|---:|---:|---:|
| 7 | 1235106 | 491 |
| 8 | 898715 | 481 |
| 9 | 562404 | 476 |
| 10 | 310652 | 480 |
| 11 | 146616 | 474 |
| 12 | 59968 | 486 |
| 13 | 20018 | 483 |
| 14 | 5390 | 506 |
| 15 | 994 | 463 |
| 16 | 120 | 441 |

The largest upper bound is $506$, below the necessary $508$. This excludes every completion at lag $721$.

## Binary overlap bounds exclude length 1458 at lag 720 {#sec-waist-lag-720-binary-interval-obstruction}

**ARGUED.** With observations through lag $720$, seventeen lags are missing. The weight calculation gives $-952\le\Delta_c\le17c$. The lower bound excludes $c=0,1$, and $\Delta_c-17c=c(1329-c)-2912$ is concave and positive at $3$ and $673$. Hence $w=58$. In the folded sequence $F(d)=4$ at circular distances at least nine since $P-9=720$. The near total is now $K=\sum_{d=-8}^8 F(d)=58^2-712\cdot4=516$.

For a pair of folded sites with occupancies $u,v$, translation by the lag bijects their two lifts. The number of pairs of ones contributed to $A(d)$ is at least $\max(0,u+v-2)$. This applies to each term separately because its two lifts are distinct from those of any other starting site. Here $A(d)=\max(2,30-4d)$ for $1\le d\le720$.

Use the rank count from lag $721$ with nine-site windows and neighborhoods of radius eight. Write $M$ for the maximum nine-site mass. A pair at distance $9\le d\le16$ has at most $17-d$ possible center sites. They lie in a nine-site window together with the left endpoint of the pair. In a line this window exists because the right endpoint lies at least nine steps away. Thus a window mass bound $b$ gives center weight at most $\min(b-1,2(17-d))$ whenever a pair is present. If $M\le6$, even the bound without the endpoint subtraction gives $T\le168$ and $K\le6\cdot58+\lfloor(58+168)/2\rfloor=461$.

If $M=7$, take the graph of the $2304$ ternary nine-site words with mass seven. Join two words if every cross count at offsets $-8,\ldots,8$ is at most four. Loop edges are impossible because a word has self-overlap at least seven at offset zero. Testing every unordered pair gives $119$ edges with $61$ nonisolated vertices. Testing each edge for a common neighbor gives zero triangles. Any three actual windows with starts pairwise at circular distance at least seventeen would give such a triangle, by applying the long bounds at every offset. A maximal set of these separated starts therefore has size at most two, and its radius-sixteen neighborhoods cover all mass-seven starts. The sites in all these windows thus lie in two intervals of at most $41$ sites each. If one such interval has mass $J$, the rank count within it gives $\binom{\max(J-7,0)+1}{2}\le4(41-9)=128$. Hence $J\le22$ and $\sum_i n_i r_i\le6\cdot58+44$. Using $T\le4\sum_{j=1}^8\min(7,2j)=188$ gives $K\le515$.

For $8\le M\le18$ again rotate a maximizing window $X$ to start at zero, and let $L,R$ be its eight-site margins, in increasing cyclic order. Put $Z=LXR$ and let $C$ count the mixed pairs between $X$ and its exterior at distances at most eight. On the exterior line $E$ of mass $N=58-M$, pairs at distance at most eight have the same circular distance. For $9\le d\le16$, let $h_d=\sum_{j=0}^{24-d}Z_jZ_{j+d}$. These contributions to $F(d)$ either meet $X$ or cross between the two margins through $X$, so they are disjoint from the line pairs in $E$ at distance $d$. Thus $p_d\le4-h_d$.

Define the right cap $B_R(s)$ for $9\le s\le17$ by testing all ternary nine-site $Y$ with mass at most $M$. With $Y$ at separation $s$, at offset $t=-8,\ldots,8$ the cross count $\sum_j X_jY_{j+t}$ must be at most four if $s+t\ge9$. At every offset the sum of $\max(0,X_j+Y_{j+t}-2)$ over valid indices must be at most $\max(2,30-4(s+t))$. Take the largest accepted mass. Define $B_L(s)$ by reversing $X$. These caps decrease weakly in $s$, since the upper bound for the binary sum decreases and the long test can only add restrictions. Beyond separation seventeen all offsets are long, where the cross count at most four already implies the binary lower sum at most two. Thus $G=B_R(17)=B_L(17)$ bounds windows away from both ends. Put $b=\max(B_R(9),B_L(9))$. The side caps and $G$ cover every exterior start by reflection, and $b\ge1$ since one-site occupancies pass every cross test.

For each side $\sigma=L,R$, its first eight exterior entries have known total $m_\sigma=\operatorname{mass}(\sigma)$. Use cap $B_\sigma(9)$ for $r_i$ on those sites. For the next eight sites, ordered outward, the earliest windows covering them start at separations $9,\ldots,16$ in the outward direction. Thus the respective caps for $r_i$ there are $B_\sigma(9),\ldots,B_\sigma(16)$. These eight entries lie within the window starting at separation sixteen, and have combined mass at most $B_\sigma(16)$. The largest possible excess above $G$ on those entries is obtained by assigning up to two to each site in cap order, until mass $B_\sigma(16)$ is assigned. If this excess is $J_\sigma$, the rank contribution and its error are bounded by

$$
S=\min\left(Nb,\ NG+\sum_{\sigma=L,R}\bigl((B_\sigma(9)-G)m_\sigma+J_\sigma\bigr)\right),
\qquad T=\sum_{d=9}^{16}(4-h_d)\min(b-1,2(17-d)).
$$

Then $K\le U=M^2+2C+S+\min(T,\lfloor(N+T)/2\rfloor)$. The integer enumeration uses all $3^9$ anchors of the given mass, all $3^9$ words in each cap test, and all ordered pairs of $3^8$ margins per side. Keep $Z$ if every nine-site sum is at most $M$, each margin mass is at most its side cap at separation nine, every ordinary cross-pair sum $\sum_jZ_jZ_{j+d}$ at $d\ge9$ is at most four, and every lower sum $\sum_j\max(0,Z_j+Z_{j+d}-2)$ at $1\le d\le8$ is at most $A(d)$. These are necessary tests, with all sums restricted to the indices of $Z$. Compute $C$ by counting each pair with one endpoint in $X$ and the other outside exactly once. The resulting counts and maxima are as follows.

| $M$ | Retained ordered triples | Largest $U$ |
|---:|---:|---:|
| 8 | 3343169 | 516 |
| 9 | 1942781 | 493 |
| 10 | 983371 | 483 |
| 11 | 429147 | 470 |
| 12 | 158228 | 482 |
| 13 | 47501 | 491 |
| 14 | 10653 | 487 |
| 15 | 1447 | 491 |
| 16 | 76 | 491 |
| 17 | 0 | — |
| 18 | 0 | — |

The same enumeration at $U=516$ gives four ordered triples. Up to reflection they all have $X=(1,2,1,2,1,0,1,0,0)$, left margin mass two, $B_L=(8,8,7,6,6,6,6,6,6)$, $B_R=(6,6,6,6,6,6,6,6,6)$, and $S=314$. Equality in $U$ requires equality in $S$. The left known margin contributes at most four units of excess, and the next eight sites have caps above $G=6$ by $(2,2,1,0,0,0,0,0)$. All ten remaining units of excess require doubles at sites $-9,-10,-11$. At lag eleven, their pairs with sites $2,1,0$ in $X$ contribute $2+4+2=8$, violating $F(11)=4$. The equality cases are therefore excluded too.

## Exterior rank bounds exclude length 1458 at lag 719 {#sec-waist-lag-719-exterior-rank}

**ARGUED.** Observations through lag $719$ exclude every $1458$-tick binary word for the same target. There are nineteen missing lags, so $-1064\le\Delta_c\le19c$. The lower bound excludes $c=0,1$, and the concave function $\Delta_c-19c=c(1327-c)-2912$ is positive at $3$ and $673$. After complementation $w=58$. The folded autocorrelation is four at circular distances $10$ through $364$. Thus

$$
K=\sum_{d=-9}^{9}F(d)=58^2-710\cdot4=524 .
$$

Write $M$ for the greatest mass of a ten-site window. If $M\le7$, the rank argument with radius nine has error at most $\lfloor(58+192)/2\rfloor=125$. For an endpoint pair at distance $d=10,\ldots,18$, the centers fit with one occupied endpoint into a ten-site window and have total mass at most $\min(6,2(19-d))$. Summing over the four available pairs at each distance gives the bound $192$. For $M\le6$ the rank main term is at most $6\cdot58$. For $M=7$ form the far compatibility graph on the ten-site words of mass seven that satisfy the binary overlap bounds at lags seven through nine. Two words are adjacent if their cross-correlations at offsets $-9,\ldots,9$ are all at most four. Direct enumeration gives $4{,}724$ vertices, $4{,}720$ edges and no triangle. Self-adjacency fails at offset zero. A maximal family of mass-seven starts separated by circular distance at least nineteen therefore has at most two members. Their radius-eighteen neighborhoods cover all such starts, so two intervals of at most $46$ sites cover the windows. Each has mass at most $23$. Indeed, an interval of mass $J\ge7$ has at least $(J-7)(J-6)/2$ pairs at distance at least ten by rank separation, and at most $4(46-10)=144$ by the long-lag bound. The rank main term is at most $6\cdot58+46$, so $K\le519$ in the entire case $M\le7$.

The same local binary bounds at lags seven through nine give $M\le16$ by enumeration of the $3^{10}$ words. For the remaining masses put a maximizing ten-site anchor $X$ at sites $0,\ldots,9$ and take the contiguous nine-site margins $L,R$ on its two sides. Their union with $X$ is $Z$. Let $N=58-M$ and let $C$ count copy pairs at circular distance at most nine with one member in $X$ and one outside. Define the exterior caps $B_\sigma(s)$ for $s=10,\ldots,19$ by the preceding cap test with width ten, offsets $-9,\ldots,9$ and the long test beginning at ten. The anchor is read outward on each side, reversing it for the left cap. Use ten-site words that satisfy the internal binary lower bounds at lags one through nine in the cap tests and all subsequent compatibility lists. In the cap test such a word of mass at most $M$ is retained when each cross sum at distance $d\ge10$ is at most four and each binary lower sum is at most $\max(2,30-4d)$. Thus the caps decrease weakly and their last value $G=B_L(19)=B_R(19)$ bounds every exterior start at distance at least nineteen from the anchor start in either orientation. Set $b=\max(B_L(10),B_R(10))$. If $h_d$ is the ordinary lag-$d$ correlation within $Z$, exterior line pairs at distance $d=10,\ldots,18$ number at most $4-h_d$. Every pair contributing to $h_d$ either meets $X$ or crosses it between the margins.

First apply the preceding rank and margin bound with width ten. In outward coordinates the first nine exterior sites are $10,\ldots,18$ and the following nine are $19,\ldots,27$. The former have rank cap $B_\sigma(10)$ and the latter have successive caps $B_\sigma(10),\ldots,B_\sigma(18)$. Those following nine have total mass at most $B_\sigma(18)$ since they fit in the window starting at eighteen. Bound the exterior rank sum by the smaller of $Nb$ and $NG$ plus the excess over $G$ in these two strips at each side. In the known strip multiply its mass by $B_\sigma(10)-G$. In the next strip assign up to two units per site in decreasing cap order with total at most $B_\sigma(18)$. The rank error bound is $\min(T,\lfloor(N+T)/2\rfloor)$ with $T=\sum_{d=10}^{18}(4-h_d)\min(b-1,2(19-d))$. Add $M^2+2C$ to the rank sum and error. All bounds here refer to the exterior line remaining after the anchor is removed.

The refinement uses the center mass bound $a_d=\min(G-1,2(19-d))$ away from each side. In fact if an exterior pair has endpoints $x,y=x+d$, the possible centers lie in each of the two windows of width ten starting at $x$ and $y-9$. Each window includes its own occupied endpoint outside the center set. If either start has cap $G$, the center weight is at most $a_d$. For $10\le d\le18$ the two starts can both have larger caps only near the same end of the exterior line. In its outward coordinates the pair then has $10\le x\le18$ and $19\le y\le27$. The pairs in these two side intervals can consequently be charged their actual center mass instead of $a_d$.

There is also a refinement of the baseline rank cap. Among words of mass $G$ compatible with $X$ at all offsets, test if any two distinct such words are mutually far-compatible. When $G\ge5$ and the test finds no edge, the far starts of mass $G$ have ordinary separation at most eighteen. Indeed, these starts lie in $[19,710]$, where any gap larger than eighteen has circular distance at least nineteen. Identical words also cannot give an edge. Thus one interval of at most $28$ sites contains all the far windows of mass $G$. Its mass is at most $b+11$ by rank separation and the bound $4(28-10)=72$ on long pairs. Write $g=G-1$ and $J=b+11$ in this case, and $g=G$, $J=0$ otherwise. We can charge every exterior copy baseline $g$, add $J$ for the possible far windows of mass $G$, and add the excess above $g$ allowed by windows with starts $10,\ldots,18$ on each side.

For a fixed choice of the two margins, complete a side by assigning $v_{19},\ldots,v_{27}\in\{0,1,2\}$, writing $v_0,\ldots,v_{18}$ for the outward anchor and known margin. Retain a completion only if every ten-site sum is at most $M$, every side cap at starts $10,\ldots,18$ holds, all correlations at distances at least ten are at most four, and all binary lower sums at distances one through nine are at most $A(d)$. For $10\le x\le27$ write $r_x^{\rm side}$ for the maximum of $g$ and the actual masses of windows containing $x$ with starts $10,\ldots,18$. Compute the side score

$$
Q_\sigma=2\sum_{x=10}^{27}v_x(r_x^{\rm side}-g)
 +\sum_{y=19}^{27}\sum_{d=10}^{18}v_yv_{y-d}\bigl(D(y-d,y)-a_d\bigr),
$$

where $D(x,y)=0$ for $x<10$ and $D(x,y)=\sum_{j=y-9}^{x+9}v_j$ otherwise. For a pair meeting the anchor, the extra long correlation consumes $a_d$ of the exterior budget and gives the negative term. For a pair wholly on this side the actual weighted center contribution replaces the baseline one. The corresponding pairs at the two ends are disjoint. The estimate $2\sum_i n_i e_i\le N+T$ from the rank argument now gives

$$
2K\le 2(M^2+2C+Ng+J)+N+\sum_{d=10}^{18}(4-h_d)a_d
       +\max Q_L+\max Q_R .
$$

Separate maximization at the two ends relaxes the compatibility of their completions.

Enumerate anchors from the ternary ten-site words of mass $M$. Keep the smaller of each anchor and its reflection in lexicographic order of their two bit masks for occupied and double sites, with the leftmost site the low bit. For each anchor enumerate the two ternary nine-site margins. Require their masses to respect their side caps at ten, every ten-site sum in $Z$ to be at most $M$, each ordinary long correlation in $Z$ to be at most four, and each short binary lower sum to be at most $A(d)$. The successive counts below require an upper bound of at least $524$ at each stage. Compute the exact separate side maxima for every layout that passes the initial rank bound.

| $M$ | Initial rank bound | Exact side bound | With final interval mass |
|---:|---:|---:|---:|
| 8 | 35752 | 42 | 0 |
| 9 | 1197 | 0 | 0 |
| 10–16, each | 0 | 0 | 0 |

In the 42 remaining cases $G=7$, the far compatibility graph has no edge, and $X$ is binary with occupied mask in $\{255,383,509,510,765\}$. For each of these anchors the mass $J$ can be bounded by $14$. Take the first and last far windows of mass seven. If they overlap their union already has mass at most $14$. If disjoint, their start separation is $10,\ldots,18$. Enumerate the two mass-seven words compatible with $X$ at all offsets and the intervening ternary word of length zero through eight. Retain the concatenation only if its ten-site windows have mass at most seven, its long correlations and short binary lower sums obey the same bounds, and its cross sum with $X$ is at most four at every relative offset. The cross test applies since the block begins at or after site $19$ and ends at or before site $719$ in the original cycle. No retained block exceeds mass $14$ for any of the five masks. Replacing $J$ by $14$ lowers the largest remaining bound for $K$ to $521$. This contradicts $K=524$. The next section extends the exclusion to lag $718$.

## The doubled period is excluded at lag 718 {#sec-waist-lag-718-midpoint-obstruction}

**ARGUED.** For the same mismatch profile and uniform initial phase, every binary word of length $1458$ fails at some lag $0\le j\le718$. The $21$ missing lags give $-1176\le\Delta_c\le21c$. The lower bound excludes $c=0,1$, and $\Delta_c-21c=c(1325-c)-2912$ is concave and positive at $3$ and $673$. After complementation the weight is $58$. For the fold modulo $729$, both $d$ and $729-d$ are observed at each distance $11\le d\le364$. Thus $F(d)=4$ on the $708$ long residues and

$$
K=\sum_{d=-10}^{10}F(d)=58^2-708\cdot4=532.
$$

Let $M$ be the maximum mass of an eleven-site window. Each pair of occupancy digits $u,v$ forces at least $(u+v-2)_+$ binary overlaps at its lag. Checking this inequality on the $3^{11}$ words at lags seven through ten gives $M\le16$. For $M\le6$, a pair at distance $d=11,\ldots,20$ has at most $\min(5,2(21-d))$ common center copies. The radius-ten rank bound gives $K\le6\cdot58+\lfloor(58+184)/2\rfloor=469$.

For $M=7$, order all copies cyclically, keeping both copies at doubled sites. Cut at gaps larger than ten. There is at least one cut since $729>10\cdot58$. Every copy outside the last eleven sites of its run has a first later copy more than ten sites away, and that distance is at most twenty. If there are $r$ runs, this gives at least $58-7r$ distinct pairs. There are only forty pairs at those distances, so $r\ge3$. For a center copy with neighborhood mass $q$, let $t$ count the pairs at distances eleven through twenty in its radius-ten neighborhood. Rank separation gives $t\ge h(h+1)/2$ for $h=(q-7)_+$. The slack $t+24-3q$ is nonnegative, is at least three for $q\le7$, and is at least one for $q\le8$. In a run of at least four copies the first and last centers have $q\le7$ and the second and penultimate have $q\le8$. A shorter run has $q\le3$ at each center. Hence there are at least $8r\ge24$ units of slack. A distance-$d$ pair has center mass at most $\min(6,2(21-d))$, so the sum of the $t$ counts is at most $216$. Since $\sum q=K$, we obtain $3K\le24\cdot58+216-24$, or $K\le528$.

For $8\le M\le16$, use the two-side count above with width eleven and radius ten. Read an anchor $X$ outward on each side and compute caps by comparing it with all locally admissible eleven-site words. The long test starts at separation eleven and the last cap is reached at separation 21. Enumerate both ten-site margins and then the next ten sites on each side. Discard a partial word when a known window exceeds its cap, a long correlation exceeds four, or a binary overlap lower bound exceeds the observed value. The nonnegative counts make every such test necessary. In the joint 51-site block $B$, check the actual binary lifts by assigning each singleton to one of the two lifts and using both lifts at every double. Test the same-layer counts at distance $d$ and the opposite-layer counts at distance $729-d$ whenever the latter is observed. The central anchor lies at sites $20,\ldots,30$ of $B$.

The complementary line to $B$ has two twenty-site ends. A fully exterior window starting at $61,\ldots,708$ is at distance at least eleven from the entire block. All other exterior windows lie in the end strips. Cross-correlations with $B$ give a maximum allowed mass $f$ on those far windows. In the rank bound from the original anchor, reducing its baseline from $G$ to $f$ can save $(G-f)$ per exterior copy outside the end strips. Each end strip can be covered by two windows at distance at least 21 from the central anchor, so together they carry at most $4G$ copies. When the rank bound already uses a lower baseline, reduce it only by the positive part of its difference from $f$ and retain its separate interval correction. The two-side bounds give no final candidates for $M=11,13,14,15,16$. For $M=10$ and $12$ there are respectively $2684$ and $64$ liftable blocks before the full-block adjustment. Their resulting bounds are $527$ and $515$.

For the remaining $M=9$ blocks, recompute the rank bound on the whole complementary line with baseline $f$. Write $N=58-\operatorname{mass}(B)$, let $K_B$ be the near total within $B$, and let $U$ count its unordered near pairs with the exterior. At distance $d=11,\ldots,20$ the far-window center cap is $a_d=\min(f-1,2(21-d))$. Start the weighted pair count at $\sum_d(4-F_B(d))a_d$, where $F_B(d)$ is the internal correlation. For each end, subtract $a_d$ per weighted pair meeting $B$ and replace $a_d$ by the actual center mass for pairs wholly in that end. The pairs needing an exact center correction have both endpoints in one end. In addition, charge the rank excess above $f$ allowed by the exceptional windows. If the sum of this weighted excess is $R$ and the corrected pair count is $T$, the bound is $2K\le 2(K_B+2U+Nf+R)+N+T$. Maximize the end contributions separately over ternary fillings passing the preceding tests. The $2311$ blocks that reach this stage all give $K\le512$ after dividing the bound by two and rounding down.

The interval refinement above also applies with width eleven. When $G\ge5$ and the far compatibility graph on eligible words of mass $G$ has no edge, the extreme far starts differ by at most twenty on the complementary line. All windows attaining the cap therefore fit in 31 sites. If the local cap on the enclosing interval is $b$, rank separation gives mass at most $b+12$, since there are at most $80$ pairs at distances eleven through thirty and thirteen excess copies would force $91$ such pairs. One can use baseline $G-1$ and charge this mass once. To tighten the interval mass further, enumerate the extreme windows and the intervening gap, as at lag $719$, now at start separations $11,\ldots,20$. For a fixed full block and a hypothesized upper cap $h$, apply the same rule with $b=h$ to its far windows of mass $h$.

For $M=8$, first exclude two maximum windows whose starts are at circular distance at least 21. Such windows have two gaps of length at least ten. Test all cross-correlations at offsets $-10,\ldots,10$ on the $14071$ locally admissible words. Exactly 80 unordered pairs pass, and identical words fail the zero-offset test. A third window at least eleven sites from both has mass at most five for 46 pairs and at most six for 34. The two-block count below gives $K\le483$ when both gaps have length at least 40 and $K\le531$ when one gap has length $10,\ldots,39$. Thus the far cap from any mass-eight anchor is seven.

Use the four slopes and exact boundary centers of the formula below also for a single block $B$. Take $K_B,F_B(d)$ as the fixed terms and maximize over the two twenty-site ends of its complement. End-window tests use cap eight for a window straddling $B$ and the original anchor's far cap $G$ for a window wholly in the end. For the center-pair budget use $a_d=\min(f-1,2(21-d))$. Use baseline $f$ for the rank excess and the bulk term, or baseline $f-1$ with the separate interval charge if the cap-$f$ graph has no edge. This rank reduction leaves the center-pair budget unchanged. After maximizing the end scores separately at each slope, take the smallest of the four integer bounds. This leaves 21 blocks with $f=7$ and masses from eight to ten.

The exterior masses of these blocks exceed the capacity of the end strips, so the actual largest far-window mass $h$ is positive. Try all $h\le f$. For the lower caps, repeat the four-slope single-block test with $h$ in place of $f$, allowing the anchor-only compatibility cap in the end-window tests even if it exceeds seven. When that bound does not suffice, try every compatible eleven-site word of mass $h$. The third cap is the largest mass of a word compatible with both known blocks.

Here is the two-block count, used both for the separated windows and for the 21 residual blocks. On a complementary line, let $q_i$ be the radius-ten mass at an occupied site $i$, let $r_i$ bound the largest eleven-site subinterval mass in that neighborhood, and let $t_i$ count its pairs at distances eleven through twenty. For each of the integer slopes $s=1,2,3,4$, rank separation implies

$$
s q_i\le s r_i+\binom{s}{2}+t_i .
$$

Indeed, the lower bound for $t_i$ is $u(u+1)/2$ with $u=(q_i-r_i)_+$, and its difference from $su-\binom{s}{2}$ is $(u-s)(u-s+1)/2$. Count centers in the first and last ten sites exactly using their respective twenty-site strips and omit them from the intercept and center-pair count. Elsewhere use the third cap, with the actual exceptional-window excess in each end.

For either arrangement let $K_0$ and $F_0(d)$ be the near total and positive-lag correlations in the known blocks, $N$ the exterior mass, and $a$ the third cap. For each end $E$ let $U_E$ count its near pairs with the known blocks, let $m_E$ be the mass in its first ten outward sites, and let $R_E$ be the weighted rank excess above $a$. For the first ten sites use the exact $q_i-a$, and at the other sites use the excess of the largest exceptional-window cap above $a$, or zero if there is none. Set $a_d=\min(a-1,2(21-d))$. Let $D_E$ be the sum over the end corrections at lags $11,\ldots,20$, weighted by endpoint multiplicities. Subtract $a_d$ when a pair meets the known blocks, and for pairs wholly in the end replace $a_d$ by the mass of eligible centers outside the exact boundary sites. Then the bound for slope $s$ is

$$
sK\le s(K_0+Na)+\binom{s}{2}N+\sum_{d=11}^{20}(4-F_0(d))a_d
+\sum_E\max\left(s(R_E+2U_E)-\binom{s}{2}m_E+D_E\right).
$$

- If both gaps have length at least 40, maximize the four end scores independently. Each end is enumerated over ternary fillings, with the binary lower bounds, the long correlation tests, the appropriate local caps, and the cross-correlation test against the other known block. Sum the known near totals, the exterior rank contribution and the corrections for pairs meeting the two blocks or lying entirely in an end. Drop other pairs that cross between complementary lines from the center count.
- If one gap has length $10,\ldots,39$, enumerate both orientations and fill the short gap between the two known blocks. This hull contributes its exact near total and consumes its long correlation counts. Maximize two separate end scores on the longer complementary line. In the residual-block calculation, a window in the short hull starting at or after site 41 is far from the original mass-eight anchor, and one starting at or after 61 is far from the whole first block. Use the caps seven and $h$ there, taking the third cap when it is far from both blocks.

In the residual calculation with two long gaps, the slope-three estimate also distinguishes whether any of the four exact ten-site strips is occupied. If at least one is occupied, maximize with that condition on one strip at a time and take the largest sum. If all four are empty, each end contributes at most zero to the slope-three sum. The first occupied site of a nonempty complementary line is then an interior center with a one-sided neighborhood. Its full neighborhood fits into eleven sites so it costs no intercept, saving three in the slope-three numerator. Take the larger of the bounds for the occupied and empty cases.

Short-gap subtrees can be bounded without completing every filling. For each possible new copy, bound its final neighborhood mass by the caps of the two eleven-site windows that meet at its site, less one for their shared copy. The sum of remaining singleton capacities also bounds the unknown part of this neighborhood. Use the smaller bound, add the twice-counted interaction with fixed sites, and deduct the exterior rank baseline, its slope intercept and the long-pair penalty against fixed sites. Dropping the remaining long-pair penalties and taking the largest positive gains within the remaining mass budget bounds the increase of the slope numerator. In the residual-block case the short gap carries at most 21 copies. At 22, its window cap seven would force at least $\binom{16}{2}=120$ long pairs, above the $112$ allowed in 39 sites. The complementary gap then has mass greater than 14 and length at least 628. Its exact boundary strips cannot contain all the mass, and no run can bridge them. A run meeting the interior has an interior endpoint with a one-sided neighborhood, saving three in the slope-three numerator.

The remaining long-gap equality branches require the binary overlap at lag ten. A distance-20 pair has a unique common center. If it is double, the two adjacent distance-ten pairs force both allowed binary overlaps, so both endpoints are single. Distinct doubled midpoints cannot share a forcing pair, since a shared pair would give a double endpoint. Thus at most one unit of pair weight can contribute a second midpoint copy. If $R_{20}=4-F_{\mathrm{fixed}}(20)$, replace the starting allowance $2R_{20}$ by $R_{20}+\min(1,R_{20})$. In the exact end corrections replace the distance-20 baseline two by one. The corrected pairs retain their exact center counts, and the extra allowance is charged only once.

The 21 blocks give $1943$ second-window branches across the tested caps. Before applying the short-gap run-end and long-gap midpoint corrections, one block with six second windows can reach the upper bound 532. Its positive and double masks are $1886388224$ and $538968064$, with the leftmost site the low bit. The six second words are binary and have masks $733,749,1243,1466,1498,1753$. The run-end correction closes their short-gap cases, and the midpoint correction lowers their long-gap bounds to 531. The full final integer check has largest bound $531<532$. This excludes the doubled period from the lag-$718$ observations. This exclusion uses the plateau observations at lags $364$ through $718$, so it does not apply to the original window, which is observed only through lag $363$. Among all words realizing the original window, the smallest least period lies between $2P$ and $21P$. Whether it is smaller than $21P$, that is, whether some word of length $rP$ with $2\le r\le20$ realizes the window, remains open. [Exact enumeration and reproduction commands](https://github.com/the-omega-institute/trureturing-experiments/blob/36b222b0dfa468567fb5f6ab9e760033ce8afca6/experiments/omega-waist-lag-718/README.md)

## Twelve-site windows exclude length 1458 at lag 717 {#sec-waist-lag-717-folded-rank}

**ARGUED.** The mismatch fractions $2U_j/729$, with $U_j=14\min(j,1)+2\min(j,7)$, exclude every length-$1458$ binary word observed through lag $717$.

Suppose a word realizes these observations. Complement it to weight $56\le w\le729$ and put $w=56+c$. The observed half-count at length $1458$ is $2U_j$. Filling the 23 unobserved lags with the plateau half-count $56$ gives a sum of $56\cdot1458-224$. The actual sum is $w(1458-w)$, and each missing half-count is between zero and $w$. Thus
$$
 -1288\le c(1346-c)-2912\le 23c .
$$
The first inequality excludes $c=0,1$. The function $c(1323-c)-2912$ is concave and positive at both endpoints of $[3,673]$, so the second inequality excludes that interval. Hence $w=58$.

Fold the two halves to occupancies $n_i=x_i+x_{i+729}$ on the $729$-cycle. Their cyclic correlation is $F(d)=A(d)+A(729-d)$, where $A$ counts binary overlaps and $F(d)=\sum_{i\bmod729}n_i n_{i+d}$. At distances $12\le d\le364$, both terms are observed and equal two. The ordered near-pair total, including self-pairs, is therefore
$$
 K=\sum_{d=-11}^{11}F(d)=58^2-706\cdot4=540.
$$
Write $M$ for the maximum mass of a twelve-site window. We count both copies at doubled sites. In a linear window, occupancies $u,v$ at distance $d$ force at least $(u+v-2)_+$ same-layer overlaps. These bounds at $d=1,\ldots,11$ leave only $M\le16$ in the census of all $3^{12}$ windows. A reflection reverses the sites without affecting any of these tests.

### The case $M\le7$

Order the copies around the cycle and cut at gaps greater than eleven. There is a cut since $729>11\cdot58$. In a run, each copy outside the last twelve sites produces a distinct pair at distance $12,\ldots,22$ by taking its first later copy more than eleven sites away. The immediately preceding distance is at most eleven and the run step is at most eleven. If there are $r$ runs, there are at least $58-7r$ such pairs. The long correlation gives at most $44$, so $r\ge2$.

For a center copy let $q$ be its radius-eleven neighborhood mass, including the center, and let $t$ count the pairs in that neighborhood at distances $12,\ldots,22$. In neighborhood rank order, copies at rank difference at least seven have distance at least twelve. Consequently $t\ge e(e+1)/2$, where $e=(q-7)_+$, and $t+24-3q\ge0$. At the two extreme copies in a run of at least four, $q\le7$, so each contributes slack at least three. At the next copies, $q\le8$, which contributes at least one each. Shorter runs also contribute at least eight. Thus the sum of the slacks is at least $16$.

For a pair at distance $d$, its common centers together with one occupied endpoint fit in twelve sites. Their mass is at most $\min(6,2(23-d))$. The sum of the $t$'s is therefore at most $4\sum_{d=12}^{22}\min(6,2(23-d))=240$. At $d=22$ there is one possible midpoint. A doubled midpoint uses both binary overlaps allowed at lag eleven, since the two pairs from the midpoint to the endpoints each force one. The endpoints must both be single. Distinct doubled midpoints cannot share a forcing pair because one of the two endpoints of that pair would then be doubled. At most one of the four units of distance-22 pair weight can gain a second midpoint copy, reducing the bound by three to $237$. Hence $3K\le24\cdot58+237-16=1613$. The ordered mass $K$ is even because off-diagonal pairs occur in opposite orders and $\sum_i n_i^2\equiv\sum_i n_i=58\pmod 2$. Thus $K\le536$.

### Binary overlap tests for separated windows

Choose an anchor attaining $M$. Choose a cut outside the fixed windows and put the smaller start first when comparing a pair. If the windows have eleven or more intervening sites in both directions, their 23 alignment offsets give positive displacements in $[12,717]$. The opposite-layer displacement is accounted for by reflection at $729$. At each of the 23 offsets let $f$ be the folded product sum and let $s$ be the signed sum of aligned singleton pairs. The signs specify which layer carries a singleton. The same-layer and opposite-layer overlap sums are $(f+s)/2$ and $(f-s)/2$, and both must be at most two. For several disjoint windows use one assignment to their singletons and a common internal budget $30-4\min(d,7)$ at each short lag $d$.

For $M=8$, two such mass-eight windows are impossible by the following finite check. Of the $27{,}668$ locally admissible mass-eight words, $3{,}444$ unordered pairs pass every folded cross test and $2{,}090$ also pass the common binary tests. Identical words are excluded by their aligned sum of squares. The two-block bounds with radius eleven leave $40$ pairs, each with third-window cap seven. Common binary lifts eliminate all mass-seven third words for $26$ of them. For each of the remaining $14$, there is exactly one such word. Two occurrences of this word at start distance at least twelve would contribute its aligned sum of squares to a long correlation, which exceeds four. All starts thus lie within eleven of one another, so the corresponding windows fit in 23 sites. This span has mass at most sixteen, since mass seventeen would force at least $9\cdot10/2=45$ long pairs and only $4(23-12)=44$ are available. In the rank bound, use baseline six and charge the span mass once. The center-pair budget still uses cap seven. The final bounds for the 40 pairs are $520$ for two long gaps and $539$ for a short gap. Consequently, in every $M=8$ case the greatest attained mass of a window separated from the anchor is at most seven.

### The width-twelve rank calculation

At an exterior center $i$, let $q_i$ count copies in its radius-eleven neighborhood, let $r_i$ be the largest mass of a twelve-site subwindow there, and let $t_i$ count the pairs in that neighborhood at distances $12,\ldots,22$. Pairs in neighborhood order whose ranks differ by at least $r_i$ have distance at least twelve. Hence, for $s=1,\ldots,4$,
$$
s q_i\le s r_i+\binom{s}{2}+t_i .
$$
The difference between the triangular bound $e(e+1)/2$ with $e=(q_i-r_i)_+$ and $se-\binom{s}{2}$ is $(e-s)(e-s+1)/2$, which is nonnegative for integer $e$.

For one anchor, enumerate the eleven-site margin on each side and the next eleven sites. A width-twelve word allowed to start at distance $d$ from the anchor must pass every cross overlap that lies in the long-lag range. This gives the cap for each outward start by maximizing over the locally allowed words. Reject a partial extension when a known window exceeds its cap, a measured overlap is already exceeded, or the bound on $K$ is below 540. All occupancy and pair counts are nonnegative, so these cuts preserve every possible extension. Join the two sides to form a 56-site block and test common lifts before applying the full-block far cap. The first and last 22 sites of its complement each fit in two windows separated from the original anchor. Thus the four end windows can account for at most four times the anchor's far cap in the adjustment from the anchor cap to the full-block cap.

For two known blocks separated by at least eleven sites on both sides, the near pairs of exterior sites lie entirely in one of the two complementary gaps. When both gaps have length at least 44, their four 22-site ends are disjoint. Count the first eleven center sites at each end exactly, and for the next eleven sites use the greatest possible mass over the nearby twelve-site windows containing the center. The other centers use the far cap. Near pairs with a known block carry weight two. For a long pair at distance $d=12,\ldots,22$, common interior centers fit in a twelve-site window with one endpoint. If the third-window cap is $f$, their mass is at most $\min(f-1,2(23-d))$, except for pairs with both endpoints in an end. Start with that weight on the remaining budget at distance $d$, subtract it for each consumed pair incident to a known block, and replace the weight for a pair wholly in an end by its exact eligible center mass. The resulting rank and center corrections add over the four ends, so independently maximizing the end contributions gives an upper bound.

When one gap has length 11 through 43, enumerate its fillings in both orientations. Those sites and both known blocks form a hull, whose near pairs and long-lag budget contributions are exact. Maximize only the two end corrections of the other gap. For a prefix of a short-gap filling, each future copy sees a neighborhood bounded by both the sum of available site capacities and the caps of the two twelve-site windows meeting at its site, less one for the shared copy. Subtract fixed neighborhood mass before bounding the unknown part. Add twice the fixed interaction and subtract the displaced baseline, the slope intercept, and the known long-pair penalties. Keeping the largest positive rewards within the unassigned mass budget and dropping penalties between unassigned copies gives an upper bound on the prefix. Each slope divides its integer numerator with rounding down. We take the smallest of the four slope bounds within each placement case and the larger bound across placement cases.

The baseline for exterior mass and the cap for common centers can differ. Suppose no two distinct admissible far words of attained mass seven can occur with starts at least 23 apart, under one assignment to the known blocks and both far words. Two copies of an identical far word are also impossible at such a separation because their aligned product exceeds four. Thus their pairwise circular distances are at most 22. Unwrap the starts about one of them in $[-22,22]$. The extreme separation is at most 44, so it equals circular distance and is at most 22. The starts are in one gap because two eligible starts in different gaps are separated by a known block and its two margins. Test both orders of the extreme words. If their separation $d<12$, overlap fixes the entire intervening word. For $12\le d\le22$ the union and its unassigned sites contribute at most $14+2(d-12)$ copies, and a span of mass $7+e$ forces $e(e+1)/2\le4d$. The smaller bound is used. If the resulting span has mass $b$, every exterior center outside the ends whose rank bound exceeds six belongs to that span. Charging $b$ once permits a baseline of six while the common-center cap remains seven.

Two corrections close branches at the threshold. For the long-gap bound, only the midpoint can center a distance-22 pair. At most one unit of the remaining pair weight can have a doubled midpoint. If the fixed pairs consume $F_0(22)$ units of the lag-22 budget and $R=4-F_0(22)$, use $R+\min(1,R)$ in place of $2R$, and restore the exact contributions for pairs already corrected in an end. For slope three with equal baseline and cap, either at least one first eleven-site strip is nonempty, in which case maximize with that strip constrained, or all four are empty and their end adjustments are nonpositive. In the latter case the first occupied site of a nonempty gap lies past the exact strip. Its one-sided neighborhood fits in twelve sites, saving the intercept three.

For a short gap of length at most 43, a width-twelve cap $c$ bounds its mass by $c+15$. Sixteen excess copies would force $136$ long pairs, but there are at most $4(43-12)=124$. If the remaining mass on the other line exceeds the two end capacities, some run meets its interior. No run can bridge both ends, since at most 49 copies and steps at most eleven cover less than the intervening span, which is at least 596 sites even for a 56-site known block. An interior endpoint of that run sees a one-sided neighborhood, saving three in the slope-three numerator. All these corrections preserve an equality candidate until the computed integer upper bound is strictly below 540.

### Maximum window mass eight

Enumerate words in increasing ternary code, with the leftmost digit least significant. Represent each word by the pair of bit masks for positive and doubled sites. Retain a word if its mask pair is lexicographically at most that of its reflection. For mass eight, the 27,668 local words give 13,876 reflection representatives. The following intervals use one-based indices in that order.

The single-anchor scan stops at the first representative with a partial configuration whose upper bound can reach $540$. For that anchor, the separated-window result gives two exhaustive cases. When all separated windows have mass at most six, repeat the anchor calculation with cap six. Otherwise fix a separated window attaining seven and enumerate its possible words. For each choice apply the two-gap calculation with a common binary assignment to both known windows and any candidate third window. Any branch still reaching $540$ is tested using the span bound above. Resume scanning at the next representative only after both cases for the current one have upper bounds below $540$.

| Interval | Representatives | Representatives tested by the two cases |
| --- | ---: | ---: |
| 1–1723 | 1723 | 11 |
| 1724–4329 | 2606 | 15 |
| 4330–5000 | 671 | 6 |
| 5001–7430 | 2430 | 23 |
| 7431–8500 | 1070 | 14 |
| 8501–8629 | 129 | 5 |
| 8630–10000 | 1371 | 28 |
| 10001–11603 | 1603 | 18 |
| 11604–12000 | 397 | 3 |
| 12001–12434 | 434 | 1 |
| 12435–13876 | 1442 | 52 |

The interval and single-representative checks cover every index exactly once. The two-case computations cover 176 representatives, with largest final bound $539$. The other 13,700 representatives finish in the single-anchor scan without reaching $540$.

### Maximum window mass nine

The census of locally admissible words of mass nine gives $40{,}280$ words. Odd mass prevents a reflection-fixed word, leaving $20{,}140$ representatives. The ordinary rank computation excludes $20{,}132$ of these. Among cases that reached the final split test, the reported bounds are at most $531$. The remaining eight are handled individually. For representative $1262$, common lifts cap the far windows at seven and put the windows of mass seven in a span of mass at most eight. The largest bound at its final split test is $472$. For each of the other seven, two translates of the occupied anchor mask cover the twelve-site window. Each contributes at most four to an actual separated window, so its attained mass is at most eight. Test far mass at most six and the attained cases seven and eight separately.

| Representative | Occupied mask | Covering shifts | At most six | Seven | Eight |
| --- | --- | --- | ---: | ---: | ---: |
| 1570 | 511 | $0,3$ | 536 | 539 | 512 |
| 3602 | 767 | $0,4$ | 536 | 539 | 516 |
| 4721 | 1021 | $-2,2$ | 536 | 539 | 501 |
| 4722 | 1022 | $-1,3$ | 536 | 539 | 505 |
| 9052 | 1531 | $0,1$ | 536 | 539 | 485 |
| 9055 | 1534 | $-1,3$ | 536 | 539 | 512 |
| 10363 | 1789 | $0,1$ | 536 | 539 | 481 |

All seven masks have zero doubled sites. The attained cases enumerate $631$ second windows of mass seven and $21$ of mass eight. For mass eight the compatible words fit in a span of mass eight, so an actual second window exhausts the span and the third cap can be reduced before testing common lifts. All reported bounds preserve the required value $540$ through every intermediate filter and exclude it in the final integer test.

### Maximum window masses ten to sixteen

At mass ten there are 24,680 reflection representatives. For indices 1–19,499 the rank scan leaves 44 distinct blocks. Joint binary lifts and the span refinement exclude all 44, with maximum $536$ in that refinement. The continuation covers 19,500–22,000 and 22,001–24,680, with no surviving blocks and final split maxima $499$ and $495$.

For the higher masses the single-anchor enumeration covers the following full reflection censuses. The third column reports the largest bound among blocks passed to the split test. At mass sixteen every block closes before that test. The largest bound at the preceding distant-window refinement is $521$.

| Maximum window mass | Representatives | Maximum at split test | Surviving blocks |
| ---: | ---: | ---: | ---: |
| 11 | 24,796 | 512 | 0 |
| 12 | 20,142 | 506 | 0 |
| 13 | 12,663 | 510 | 0 |
| 14 | 5,928 | 533 | 0 |
| 15 | 1,837 | 533 | 0 |
| 16 | 310 | No blocks reached this test | 0 |

The small-mass inequality and all finite cases give $K\le539$, contradicting $K=540$. This exclusion uses the plateau observations at lags $364$ through $717$, so it does not apply to the original window, which is observed only through lag $363$. Among all words realizing the original window, the smallest least period lies between $2P$ and $21P$. Whether it is smaller than $21P$, that is, whether some word of length $rP$ with $2\le r\le20$ realizes the window, remains open. [Exact enumeration and reproduction commands](https://github.com/the-omega-institute/trureturing-experiments/blob/ff81719fab19059d592021b8115f7a737a84b059/experiments/omega-waist-lag-717/README.md)

## Thirteen-site windows exclude length 1458 at lag 716 {#sec-waist-lag-716-folded-rank}

**ARGUED.** The mismatch fractions $q_j=2U_j/729$, with $U_j=14\min(j,1)+2\min(j,7)$, rule out every cyclic binary word of length $1458$ when observed at $0\le j\le716$.

Suppose a word realizes the observations. The plateau half-count $56$ gives a lower bound for the weight. Complement if necessary and write $56\le w=56+c\le729$. Filling the unknown half-counts at lags $717,\ldots,741$ with the plateau value $56$ gives a sum of $56\cdot1458-224$. The true sum is $w(1458-w)$, with every missing term between zero and $w$. Thus

$$
-1400\le c(1346-c)-2912\le25c.
$$

The lower bound excludes $c=0,1$. The concave polynomial $c(1321-c)-2912$ is positive at both endpoints of $[3,673]$, so the upper bound excludes that interval. Hence $w=58$. Fold the halves into occupancies $n_i=x_i+x_{i+729}$ on the $729$-cycle. The identity $F(d)=A(d)+A(729-d)$ gives $F(d)=4$ at circular distances $13\le d\le364$. Therefore the word requires

$$
K=\sum_{d=-12}^{12}F(d)=58^2-704\cdot4=548.
$$

Let $M$ be the maximum mass of a thirteen-site window, counting $u$ copies at a site of occupancy $u\in\{0,1,2\}$. Two occupancies $u,v$ in a linear window force at least $(u+v-2)_+$ binary same-layer overlaps at their distance. Sum these lower bounds at each $d=1,\ldots,12$ and retain a window only if they fit within $A(d)=30-4\min(d,7)$. The census of all $3^{13}$ ternary words gives $M\le16$.

### Small window mass

Suppose $M\le7$. Order the copies around the cycle and cut at steps greater than twelve. There is a cut since $729>12\cdot58$. In each of the $r$ resulting runs, every copy outside the last thirteen sites has a first later copy at distance greater than twelve. The steps within a run are at most twelve, so the resulting pair has distance $13$ through $24$. The pairs are distinct as pairs of copies. Hence $58-7r\le12\cdot4=48$, giving $r\ge2$.

For a center copy let $q$ count the copies within radius twelve and let $t$ count unordered pairs in that neighborhood at distances $13$ through $24$. Rank differences of at least seven force distance at least thirteen. Thus $t\ge(q-7)_+((q-7)_++1)/2$, and $t+24-3q\ge0$. In a run with at least four copies, each extreme copy has $q\le7$ and contributes slack at least three. The next copy in from each end has $q\le8$ and contributes at least one. Runs of at most three copies also contribute at least eight. The total slack is at least sixteen.

At distance $d$, the common centers and one endpoint fit in thirteen sites, so their mass is at most $\min(6,2(25-d))$. This gives $\sum t\le264$. At distance twenty-four, a doubled midpoint consumes both units of $A(12)=2$ and forces both endpoints to be single. Another doubled midpoint cannot reuse these edges, since their outer endpoints are single. At most one of the four units of pair weight therefore gains a second midpoint copy. The contribution at this distance drops from eight to five. It follows that $3K\le24\cdot58+261-16=1637$. The off-diagonal terms occur in pairs, and the diagonal sum has the parity of the total mass. Thus $K$ is even and $K\le544$.

### Separated windows and the rank bound

Fix an anchor of mass $M$. When two windows have at least twelve intervening sites in both directions, all $25$ alignment offsets give measured long lags. Assign sign $+1$ or $-1$ to each singleton according to its layer. For folded pair weight $f$ and signed singleton product sum $s$ at an alignment, the two binary overlaps are $(f+s)/2$ and $(f-s)/2$. Each is at most two. A compatibility test uses one assignment and one shared budget $A(d)$ for each short lag across all windows being tested. Two separated copies of an identical word of mass greater than four fail at zero offset, where its sum of squared occupancies exceeds four.

The folded test admits $79{,}984$ pairs of mass-eight windows. Of these, $48{,}410$ have a common binary lift. The gap bound below leaves $152$ pairs for additional checks. For $128$ of them a single interval covers the remaining mass-seven windows. For the other $24$, two intervals suffice. When no two of these mass-seven starts are separated, their pairwise circular distances are at most twenty-four. Lift the starts into $[-24,24]$ about one of them. Their extremes differ by at most forty-eight, which is still their circular distance and so is at most twenty-four. The windows then lie in at most thirty-seven sites. When at most two starts can be mutually separated, a maximal separated set covers the starts by at most two radius-twenty-four neighborhoods. This gives a cut in a start gap longer than twenty-four. From the cut, cover the first uncovered start and the next twenty-four sites at each step. A third step would produce three mutually separated starts, so two intervals suffice. Checking the extreme windows and their intervening fillings gives single-cover mass bounds $14,15,16,17$ and total two-cover bounds $30$ or $32$. The joint binary tests and gap bounds then close every pair below $548$. Hence for $M=8$ a window separated from the anchor has mass at most seven.

For $M=9,10$, the folded test rejects every separated pair of mass-nine windows. For $M\ge11$, the folded test together with the two short-overlap lower bounds rejects every mass-eleven and mass-eight pair. Deleting copies from heavier windows only decreases the overlap counts, so these tests give far caps eight for $M=9,10$ and seven for $M\ge11$. For the heavier anchors, a common lift of the entire fixed block and the far window can lower the cap further. Representative $12139$ has single support $S=\{0,1,2,3,4,5,6,8,9,10\}$. Both $S-1,S+6$ and $S,S+2$ cover the thirteen sites. Each translate has mass at most four by alignment with the anchor. At total mass eight, the sites in the intersection of each pair have zero occupancy. Their intersections together cover sites $2$ through $10$, so the four other sites must be doubled. The two distance-eleven pairs then force four binary overlaps, exceeding $A(11)=2$. This representative has far cap seven.

At an exterior center $i$, let $q_i$ be the exterior mass within radius twelve, $r_i$ the largest thirteen-site window mass there, and $t_i$ the number of pairs in the neighborhood at distances $13$ through $24$. For $s=1,2,3,4$,

$$
sq_i\le sr_i+\binom{s}{2}+t_i.
$$

With $e=(q_i-r_i)_+$, rank differences of at least $r_i$ give $e(e+1)/2$ long pairs. The difference from $se-\binom{s}{2}$ is $(e-s)(e-s+1)/2\ge0$. Count the fixed occupancies exactly and sum over the other centers. Exterior long pairs draw from the remaining budget $4-F_0(d)$, where $F_0(d)$ is the folded weight of the fixed pairs. When the centers and an endpoint fit in a window of cap $f$, the center mass per pair is at most $\min(f-1,2(25-d))$. Replace the default center charges by their exact strip counts where these are known, and count near pairs between fixed and exterior sites twice. Dividing by the slope and rounding down gives integer bounds for $K$. For example, with $n$ exterior copies and a total common-center allowance $T$, slopes one and two bound the excess over the rank baseline by $\min(T,\lfloor(n+T)/2\rfloor)$.

For one anchor, enumerate twelve sites on each side and, where necessary, another twelve on each side, giving a fixed block of sixty-one sites. A window crossing the anchor uses the cross constraints at alignments in the long-lag range. Successive fillings preserve every branch within the window mass, short same-layer and long folded budgets until the rank bound is strictly below $548$. Index the anchors in increasing ternary code with the leftmost site least significant. For reversal use the lexicographically smaller pair of positive and doubled masks. A fixed block containing an earlier maximum window can be assigned to its earlier representative. Shifting a maximum window past an empty first site also preserves all its copies and forces the entering site to be empty. Such reductions depend on the earlier representatives already being excluded.

Two separated windows leave two gaps of length at least twelve. If both gaps have length at least forty-eight, their four twenty-four-site end strips are disjoint. Count centers in the first twelve sites of each strip exactly and use local thirteen-site caps for the others. Independently maximizing the end corrections gives an upper bound. If a gap has length $12,\ldots,47$, enumerate its fillings and both orientations, combine that gap with the two anchors, and subtract the exact overlaps of the combined block before scoring the two long-gap ends. At a prefix, keep the largest positive gains from the remaining copies and drop nonpositive penalties involving unassigned copies. When six is used as the exterior rank baseline, charge the mass of the covering intervals for centers with a higher bound once. The center-pair count still uses the actual higher window cap. The bounds retain every branch attaining $548$ until it is explicitly closed. When $M=8$ and the far cap seven is attained, choose the least ternary code among the mass-seven windows with forward start distance $25\le d\le704$ from the anchor. If its first site is empty and $d<704$, shifting the start forward preserves mass seven and remains separated. The entering site is then empty by the far cap and the code strictly decreases. Thus an empty first site requires $d=704$, giving exactly twelve intervening sites on the side after the second window.

Independent distance bounds in some short gaps reach $548$. At distance $d\ge19$, the two short legs of a doubled common center have lengths in $[7,12]$. Their binary overlap budgets are at most two. For unequal leg lengths $p,q$, if the edges of each length are distinct, the sum of extra pair weights is at most the product of the remaining budgets for $p$ and $q$. A repeated edge has doubled sites at both ends, exhausting that length's budget of two at the distances in this refinement. The other two edges are distinct and their outer endpoints must be single, giving total extra weight at most four. An equal-leg doubled midpoint uses two distinct edges of the same length and permits at most one extra unit of pair weight. When the remaining lag-$p$ budget is two, this unit for the equal-leg type and the allowance for a selected unequal type $(p,q)$ can be charged together when the lag-$q$ budget is positive and both distances use the separate short-leg estimates. If the midpoint is absent, its unit is unused. If it occurs, it exhausts the lag-$p$ budget and leaves single endpoints at distance $p$, so the unequal type gains at most the remaining lag-$q$ budget, saving at least one unit. If both lengths claim a saving from the same unequal type and both midpoints occur, its initial allowance of four drops to at most two. All common centers of a long pair already in the filled short hull lie in that hull. Subtract those pair weights before charging the budget for exterior centers, and omit the end-strip correction at the same distance once its exterior allowance has been counted.

### Slack in the single-block rank bound

For $8\le M\le10$, the single-block calculation deducts $(0,1,8,18)$ from the numerators at slopes $1,2,3,4$. The fixed block has length $B=37$ or $61$. The block and two twelve-site exact strips occupy at most eighty-five sites. An arc of eighty-five sites with mass $M+e$ forces $e(e+1)/2$ long pairs, and at most $4(85-13)$ such pairs are available. The arc holds at most thirty-three copies, leaving at least twenty-five centers to score by rank. Place a virtual boundary one site beyond each end of the complementary line. There are at most fifty exterior copies since the block holds the anchor, and at least $730-B\ge669$ site steps between the boundaries. One gap between successive occupied copies or a boundary is therefore at least thirteen.

At a rank-scored copy, let $k$ be the smaller of the preceding and succeeding copy counts within twelve sites on the exterior line, breaking ties in copy order. A thirteen-site window directed to the side with more copies gives $q_i-r_i\le k$. For $k\le s-2$, the rank inequality thus has slack at least $\binom{s-k}{2}$. Write $a,c$ for the counts with $k=0,1$. A gap of length at least thirteen gives a rank-scored copy with $k=0$. An end strip facing a virtual boundary cannot place a copy at distance thirteen or more from that boundary. This gives the deduction at slope two.

To show $3a+c\ge8$, suppose $3a+c\le7$. Each side of a long gap containing at least two rank-scored copies contributes at least four, from the two copies nearest the gap with $k\le0,1$. No long gap can have two such sides. Choose a long gap with a singleton rank-scored side if possible, and otherwise one with zero on its smaller side. On the larger side list the rank-scored copies $x_1,\ldots,x_n$ in order away from the gap, with $n\ge24$. The first two use at least four units of charge, and a singleton across the gap uses another three. All successive steps from $x_1$ to $x_n$ are at most twelve. A long internal step would either give an avoided singleton split, separate at least two rank-scored copies on each side, or put the gap just after $x_{n-1}$, where $x_{n-2},x_{n-1}$ give a new charge of four. Let $z$ be the first copy in the following exact strip in the same copy order. Such a copy exists within twelve of $x_n$. Otherwise the next long gap, including a gap to the virtual boundary if the strip is empty, would give another charge of four from $x_n,x_{n-1}$.

Set $x_{n+1}=z$, $g_i=x_{i+1}-x_i$ and $S=\sum_{i=1}^n g_i$. Mark $j$ if $g_j+g_{j+1}>12$, and let $b$ count the marks. Such a mark joins $j$ to $j+2$. Each endpoint in $3,\ldots,n$ has $k\le1$ and uses one of the remaining at most three units of charge. The edges form paths on the two parities. Each path has at most one exempt index from $1,2,n+1$. The first two have different parities, and connecting either to $n+1$ would need more than three charged vertices. Hence $b\le3$, with $b=0$ if the gap has a singleton side. Summing consecutive gap sums and including the first and last step gives $S\le6(n+1+b)$.

Let $h\le10$ count the copies among $x_1,\ldots,x_n$ within twelve of $x_n$. For each $i\le n-h$, let $j$ be the last index with $x_j\le x_i+12$. The pair $(x_i,x_{j+1})$ has distance $13$ through $24$. If $j$ is unmarked, $(x_i,x_{j+2})$ lies in the same range, including when $x_{j+2}=z$. If $p$ starts use unmarked indices, these distinct pairs give $n-h+p\le48$. With a singleton across the gap, $p=n-h$, so $n\le34$ and $S\le210$. Apart from that singleton, all copies lie on an arc of endpoint separation at most $S+84\le294$. The extra distance is at most $11+(B+1)+11\le84$, across the rest of the strip containing $z$, the block, and the opposite strip. The lags $295$ through $364$ require $280$ pairs, but the singleton has at most $57$ partners.

Without the singleton all copies lie on the same arc, and $F(364)>0$ forces $S\ge280$. Then $S\le6(n+1+b)$ gives $n\ge43$ and $n-h+p\le48$ gives $p\le15$. The index $j$ is nondecreasing with $i$. The starts using the same marked index therefore form a consecutive group of diameter at most twelve. Group the first $n$ positions into at most $b$ such groups, $p$ singletons, and the tail of diameter at most twelve. Each connecting step, including the last to $z$, is at most twelve. Therefore $S\le12(p+2b+2)\le276$, again impossible. This proves $3a+c\ge8$. It also gives slack $6a+3c\ge18$ at slope four, using $a\ge3$ or substituting $c\ge8-3a$ for $a\le2$. These deductions apply once to the rank-scored centers, with the exact end-strip scores counted as before.

The ends also share lag budgets. A prefix of $k$ exterior sites and the adjacent $13-k$ fixed sites form a window. Subtract the fixed mass from its cap to bound the prefix. For each chosen lag let $a_d$ be the budget left after the fixed pairs. A short-lag edge to a fixed site of occupancy $b$ has total forced charge $(u+b-2)_+$ for $u$ new copies. A long-lag edge costs $b$ per copy. The two ends together spend at most $a_d$. Subtract $\lambda$ times each charge from its copy's score for any $\lambda\ge0$, maximize under the nested prefix caps, and add $\lambda a_d$ once. The prefix maximum keeps the highest positive scores, discarding the least retained scores whenever a new prefix cap requires it. The relaxed choice includes the copies from every actual end. This gives a valid upper bound before enumerating a surviving end exactly.

For two gaps there is also a one-sided center deduction at slope three. In the long-gap case with equal baseline and far cap, either one of the four exact strips is nonempty, in which case maximize with that strip occupied, or all four are empty. In the latter case their corrections are nonpositive and the first copy in a nonempty gap is rank-scored, with its entire exterior neighborhood in a thirteen-site window. Its slope-three slack is at least three. In the short-gap case a gap of at most $47$ sites with window cap $g$ has mass at most $g+16$, since $17\cdot18/2>4(47-13)$. If the remaining mass exceeds the two exact strip capacities, a run meets the interior. With at most $43$ exterior copies it cannot span the distance between the two exact strips in steps of at most twelve. An interior run endpoint therefore supplies the same slack three.

### Coverage and equality cases

The searches cover all $25{,}743$, $40{,}682$, $53{,}955$ and $58{,}327$ reflection representatives at maximum masses $8,9,10,11$ respectively. An anchor requiring a separate computation is covered by its lower far-cap branch and the attainable higher masses of a second window. At masses $12$ through $16$ the complete initial scans leave $7,4,29,18,57$ blocks. Rechecking them with common binary lifts of the full blocks and the exterior rank bound gives respective maxima $538,503,524,503,504$ with zero survivors.

The mass-eight representative $23788$, with anchor masks $(6207,0)$, has $1363$ second windows. Only $(4825,0)$ reaches $548$ in the original short-gap bound. The shared leg budget lowers that bound to $547$. Representative $24146$, with anchor masks $(7695,0)$, has $6257$ second windows, leaving the masks $(731,0),(877,0),(1453,0)$. Assign layers jointly to the anchors and candidate covering intervals, enforcing the known binary overlaps and folded long correlations. The resulting cover masses are $14,14,8$. The long-gap bounds are $543,543,541$, and the three short-gap bounds are $547$. Joining the original scan to exactly these three refinement records gives consecutive coverage of all $25{,}743$ representatives, with no uncovered index. The coverage verifier checks the identities, endpoints and bounds in the saved records. The integer searches evaluate those bounds.

Thus every possible $M$ gives $K<548$, contrary to the required near-pair total. For the original observations through lag $363$, the constructions in the next section give bounds on the still open minimum-period problem. [Integer searches and coverage certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/dc8f98533bc24917e299d3912b9ce5cd776d718e/experiments/omega-waist-lag-716/README.md)

## Period constructions on the original observation window {#sec-waist-prime-power-period-witnesses}

**ARGUED.** Return to $0\le j\le363$ and put $m=363$. The tables give the finite data certifying least periods $21P$, $26P$, $28P$, $30P$, $31P$, $32P$ and $rP$ for every integer $r\ge35$.

For a component of width $k\in\{1,7\}$, set $h=\lceil m/k\rceil$ and $D=p+1$. In $\mathbb F_p[u]/(u^2-d)$ take $G=1+gu$ and use the constant coefficient of $G^{e(t+i)}$ as the label of position $i$, for $0\le i<p^2-1$. Mark a one when the label belongs to $S$. In each row $d$ is a nonsquare, $G$ generates the multiplicative group, and $\gcd(e,p^2-1)=1$. The first $h$ labels avoid $S$. Set $a=|S|$. If $D\nmid j$, the two label functionals separated by $j$ are linearly independent, since dependence would force $G^{ej}\in\mathbb F_p^\times$. Enumerating nonzero field elements omits only the equal-label pair $(0,0)$. The half-count at an ordinary positive lag is therefore $a(p-a)$. At $j=sD$, the second label is the first multiplied by $(G^D)^{es}$. For $1\le s\le\lfloor h/D\rfloor$, the displayed $S$ is disjoint from its image under this multiplication, so the half-count is $pa$.

Append a correction word with ones at $h+Db$ for $b\in B$, ending at its last one. At ordinary positive lags its overlap is zero. At exceptional lag $sD$ its overlap is $|B\cap(B-s)|=a^2$. Both pieces start with $h$ zeros, so comparisons across joins at the observed lags meet zeros and the half-counts add. The joined base word therefore has constant half-count $c=a(p-a)+|B|$ at every positive observed lag. After repeating each bit $k$ times, the half-count at $j=qk+b$ is the sum of the original half-counts at $q,q+1$ weighted by $k-b,b$, so it equals $c\min(j,k)$. Cap each cyclic zero gap at $m$ and start at a gap of length $m$. This preserves all observed half-counts because a forward one-to-one distance crossing a shortened gap still exceeds $m$.

Intervals in the table include both endpoints. To check that $G$ is a generator, compute $G^{(p^2-1)/\ell}\ne1$ for each distinct prime factor $\ell$ of $p^2-1$. The constant coefficients obey $b_0=b_1=1$, $b_{i+2}=2b_{i+1}+(dg^2-1)b_i\bmod p$. For the capped length $L$, sum $1+\min(z,m)$ over all cyclic zero gaps $z$ between successive ones in the stretched word. A coefficient-one component uses $0^m1^k$ directly and has length $m+k$.

| Width $k$ | Coefficient $c$ | $p,d,g,e,t$ | $S$ | $B$ | Capped length $L$ |
|---:|---:|---|---|---|---:|
| 1 | 56 | 53, 2, 4, 115, 0 | 18 | 0, 1, 4, 6 | 3431 |
| 1 | 63 | 59, 2, 3, 1, 0 | 49 | 0, 3, 4, 9, 11 | 4455 |
| 1 | 70 | 61, 2, 2, 7, 21 | 45 | 0–1, 7, 9, 15, 18, 24, 28, 34, 39 | 6457 |
| 1 | 76 | 67, 2, 3, 19, 0 | 52 | 0–1, 7, 9, 15, 18, 24, 28, 34, 39 | 7275 |
| 1 | 152 | 73, 5, 3, 125, 52 | 40, 58 | 0–4, 6, 11, 14, 18, 22 | 7312 |
| 1 | 243 | 79, 3, 1, 913, 0 | 9, 30, 68 | 0–9, 11, 16, 19, 23, 27 | 8703 |
| 1 | 294 | 97, 5, 6, 235, 26 | 31, 33, 37 | 0, 2–10, 12, 13 | 10922 |
| 1 | 362 | 89, 3, 8, 647, 26 | 1, 38, 67, 86 | 0–16, 18, 23, 26, 30, 34 | 11248 |
| 1 | 392 | 97, 5, 6, 103, 48 | 24, 65, 67, 88 | 0–16, 18, 22, 25 | 12192 |
| 1 | 416 | 103, 3, 1, 1, 63 | 2, 29, 58, 79 | 0–16, 18, 22, 25 | 13502 |
| 1 | 432 | 107, 2, 13, 5, 0 | 8, 52, 65, 75 | 0–16, 18, 22, 25 | 14429 |
| 1 | 489 | 97, 5, 6, 275, 18 | 5, 13, 22, 40, 89 | 0–25, 27, 31, 34 | 13061 |
| 1 | 509 | 101, 2, 8, 11, 49 | 28, 38, 72, 75, 89 | 0–25, 27, 31, 34 | 13986 |
| 1 | 519 | 103, 3, 1, 109, 42 | 16, 32, 73, 82, 85 | 0–25, 27, 31, 34 | 14452 |
| 1 | 539 | 107, 2, 13, 5, 21 | 65, 71, 75, 85, 104 | 0–25, 27, 31, 34 | 15397 |
| 1 | 569 | 113, 3, 4, 53, 0 | 20, 61, 75, 83, 96 | 0–25, 27, 31, 34 | 16879 |
| 1 | 622 | 103, 3, 1, 355, 25 | 15, 45, 59, 60, 79, 101 | 0–36, 38, 42, 45 | 15592 |
| 1 | 764 | 127, 3, 2, 1, 28 | 12, 23, 30, 48, 62, 104 | 0–36, 38 | 21336 |
| 7 | 15 | 13, 2, 2, 1, 6 | 11 | 0, 2, 3 | 1811 |
| 7 | 16 | 13, 2, 2, 1, 6 | 11 | 0, 1, 4, 6 | 2105 |
| 7 | 18 | 13, 2, 2, 1, 7 | 11 | 0–1, 5, 7, 11, 14 | 2845 |
| 7 | 19 | 17, 3, 2, 5, 0 | 3 | 0–1, 3 | 2714 |
| 7 | 21 | 19, 2, 9, 1, 35 | 8 | 0–1, 3 | 3309 |
| 7 | 40 | 19, 2, 9, 7, 105 | 1, 4 | 0–4, 6 | 3729 |
| 7 | 42 | 19, 2, 9, 7, 5 | 2, 10 | 0–2, 4–5, 7–8, 10 | 4289 |
| 7 | 48 | 23, 5, 1, 1, 0 | 11, 12 | 0–4, 6 | 4820 |
| 7 | 71 | 23, 5, 1, 1, 21 | 2, 7, 12 | 0–9, 11 | 5906 |
| 7 | 88 | 29, 2, 4, 1, 0 | 23, 25, 26 | 0–9 | 8027 |

| Multiplier $r$ | Width-one coefficients | Width-seven coefficients | Final zeros |
|---:|---|---|---:|
| 21 | 294 | 42 | 98 |
| 26 | 2 × 1, 362 | 4 × 1, 48 | 678 |
| 28 | 392 | 8 × 1, 48 | 440 |
| 30 | 4 × 1, 416 | 1, 19, 40 | 99 |
| 31 | 2 × 1, 432 | 1, 21, 40 | 34 |
| 32 | 392, 56 | 48, 16 | 780 |
| 35 | 1, 489 | 1, 21, 48 | 3591 |
| 36 | 15 × 1, 489 | 1, 71 | 1447 |
| 37 | 9 × 1, 509 | 3 × 1, 71 | 2695 |
| 38 | 13 × 1, 519 | 5 × 1, 71 | 762 |
| 39 | 7 × 1, 539 | 7 × 1, 71 | 1990 |
| 40 | 1, 70, 489 | 2 × 40 | 1820 |
| 41 | 5 × 1, 569 | 2 × 1, 2 × 40 | 2992 |
| 43 | 539, 63 | 71, 15 | 3778 |
| 44 | 1, 76, 539 | 88 | 1013 |
| 45 | 8 × 1, 622 | 19, 71 | 5681 |
| 46 | 3 × 1, 152, 489 | 21, 71 | 2854 |
| 48 | 1, 152, 519 | 2 × 48 | 3224 |
| 50 | 2 × 1, 76, 622 | 1, 19, 2 × 40 | 2313 |
| 53 | 10 × 1, 243, 489 | 18, 88 | 2361 |
| 55 | 6 × 1, 764 | 1, 2 × 19, 71 | 4871 |

In each row the width-one coefficients sum to $14r$ and the width-seven coefficients sum to $2r$. Join the components represented by the coefficients and put the tabulated padding at the final join. Each join already has a zero run of length $m$, so the half-counts add to $rU_j$ and the padded length is $rP$. The positive padding at one join makes its cyclic zero run uniquely longest. A period shift must fix the start of that run, so the least period is $rP$.

To add two certified multipliers, join their unpadded components and put the sum of their later padding at the final join. This retains the unique longest zero run. The direct rows together with $42=21+21$, $47=21+26$, $49=21+28$, $51=21+30$, $52=21+31$, and $54=26+28$ cover $35,\ldots,55$. These are $21$ consecutive multipliers. Adding $21$ repeatedly gives every $r\ge35$. Among all words realizing the original window, the smallest least period lies between $2P$ and $21P$. If a word of length $2P$ realizes the window, then after complementing it so that its weight is at most $P$, the weight is $58$ or $59$ ([range of weights](https://github.com/the-omega-institute/trureturing-experiments/blob/c81379b4c9d76ff545d320afa68996d14ca510f2/experiments/ch39-omega-research/replay/waist-original-window-word-weights.md)). Weight $58$ is excluded: split the ones into blocks with gaps at most $6$; two occurrences of the same three-point shape at a distance between $7$ and $363$ would make the autocorrelation at that lag at least $3$, and the resulting integer program over block types has no solution ([proof](https://github.com/the-omega-institute/trureturing-experiments/blob/c81379b4c9d76ff545d320afa68996d14ca510f2/experiments/ch39-omega-research/replay/waist-original-window-length-1458.md) · [replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/c81379b4c9d76ff545d320afa68996d14ca510f2/experiments/ch39-omega-research/replay/waist-original-window-length-1458.py)). Weight $59$ is undecided; one subcase is excluded: a realizing word of length $2P$ and weight $59$, if it exists, has at least $5$ ones in some $7$ consecutive positions ([proof](https://github.com/the-omega-institute/trureturing-experiments/blob/965bc38e93abbb5cd943d7cb812b256d13ed7853/experiments/ch39-omega-research/replay/waist-original-window-length-1458-weight-59.md) · [replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/965bc38e93abbb5cd943d7cb812b256d13ed7853/experiments/ch39-omega-research/replay/waist-original-window-length-1458-weight-59.py)). Whether the smallest least period is smaller than $21P$, that is, whether some word of length $rP$ with $2\le r\le20$ realizes the window, remains open.
