# O.2.7 Entanglement lower bounds for half-filled open chains {#sec-ch39-s05-s08-s07-entanglement-lower-bounds}

::: {.remark #rem-ch39-p2e-tribonacci-log-entropy-lower title="Logarithmic Lower Bound on Half-Filled Entropy at Selected Cuts"}
**Manual derivation.** Fix $0<\rho<1$ and use the actual even open chains with hoppings $(t_A,t_B,t_C)=(\rho^2,\rho,1)$ and their half-filled entropy. There is $c_\rho>0$ such that the middle cut of the chain with bond word $R^K(C)$ below has entropy at least $c_\rho\log N_K$ for all sufficiently large $K$, where $N_K=|R^K(C)|+1$. The same logarithmic lower bound holds at the middle cut of an explicit sequence of actual prefixes. Moreover, for every sufficiently large even length $N$ and every start $s\ge0$, there is a cut in the middle third with prefix entropy at least $c_\rho\log N$, after decreasing $c_\rho$ if needed. The threshold for the movable cut is independent of $s$. All logarithms are natural. See [@rem-ch39-p2e-tribonacci-half-filled-interval] for the site and entropy conventions.

Together with the uniform interval upper bound, this shows that the maximum prefix entropy in every sufficiently long actual even chain is $\Theta_\rho(\log N)$. A cut that attains this order can be chosen in the middle third. [@rem-ch39-p2e-tribonacci-log-interval-entropy]

**A family of actual palindromes.** Let $\sigma$ be the Tribonacci substitution of Appendix O.2.5 and put $\tau=\sigma^4$, $P=ABACABA$. Define the substitution $R$ by

$$
R(A)=ABACABABACABA,\qquad R(B)=ABACABACABA,\qquad R(C)=ABACABA.
$$

The three fourth images in Appendix O.2.5 give $\tau(X)P=PR(X)$ for each letter $X$. This identity extends to finite words by moving $P$ past one image at a time. Taking prefixes of increasing length gives $\tau(W)=PR(W)$, and $\tau(W)=W$. Put $D_K=P R(P)\cdots R^{K-1}(P)$, with $D_0$ empty. Iterating gives $W=D_KR^K(W)$. The first $C$ in $W$ has prefix $ABA$ before it, so $R^K(C)$ occurs with starting bond $|D_K|+|R^K(ABA)|$. Each $R(X)$ is odd and palindromic with center $X$, begins and ends with $A$, and alternates $A$ with a letter in $\{B,C\}$. Thus $R^K(C)$ is an odd palindrome with center $C$, and $7^K\le|R^K(C)|\le13^K$. Its central bond splits the even chain into equal halves.

**Elimination at zero energy.** Write $H^{(0)}$ for this isolated physical chain. At level $j<K$, retain the sites at the junctions and ends of the $R$ images in the word $R^{K-j}(C)$. The other sites are exactly the endpoints of the $B$ and $C$ bonds. Within each $R(X)$ they form one even path. Eliminating those sites by the Schur complement at zero produces a chain $H^{(j+1)}$ on the retained sites with word $R^{K-j-1}(C)$, as follows.

Magnitudes at level $j$ have exponents $(a_j,b_j,c_j)$ for $(A,B,C)$, starting at $(2,1,0)$. Effective hoppings can carry signs. The removed block $B_j$ is a direct sum over images. On each even component the off-diagonal block in the even–odd site order is bidiagonal. Its diagonal pairs sites across the $B,C$ bonds and its shift pairs them across intervening $A$ bonds. If $a_j=b_j+1$ and $c_j\le b_j$, the absolute diagonal is at least $\rho^{b_j}$ and the shift norm is at most $\rho^{a_j}$. The reverse triangle inequality gives $\|B_j^{-1}\|\le\rho^{-b_j}/(1-\rho)$. Here and below $\|\cdot\|$ denotes the operator norm.

For an odd span of $\ell$ bonds with signed hoppings $u_0,\ldots,u_{\ell-1}$, prescribe value $1$ at the first site and $0$ at the last. The solution of the zero-energy equations on the interior has odd coordinates zero and even coordinates given by the successive products of $-u_{2r}/u_{2r+1}$. Indeed, the equation at site $2r+1$ gives this ratio and the equations at even sites vanish. The other endpoint equation then gives the effective hopping, of magnitude $\prod_{r\ \mathrm{even}}|u_r|/\prod_{r\ \mathrm{odd}}|u_r|$. The endpoint equation at the seeded site gives zero diagonal. Different spans meet only at retained sites, so no other edges appear. Counting the letters in odd and even positions of the three images, with the first bond indexed zero, gives

$$
(a_{j+1},b_{j+1},c_{j+1})=(7a_j-4b_j-2c_j,\ 6a_j-3b_j-2c_j,\ 4a_j-2b_j-c_j).
$$

Substitution in this recurrence gives $c_j=2j^2+4j$, $b_j=c_j+2j+1$, and $a_j=b_j+1$ for all $j$. In particular the pivot estimates apply at every step.

**Norms on the physical sites.** Let $L_j$ extend data on the level-$j$ sites to physical sites by solving the zero-energy equations at all sites already eliminated. The successive solutions above compose to give this extension. The retained sites are joined by the odd spans $R^j(X)$. A column of $L_j$ has support only on its seeded site and the interiors of its adjacent spans, and only on sites of the same physical parity as the seed. This follows either by solving the zero-energy equations directly on each original span or from uniqueness of the successive elimination. Columns at adjacent seeds use opposite parities, and columns at other seeds have disjoint span interiors. Therefore $G_j=L_j^*L_j$ is diagonal.

Let $h_j(X)$ be the squared norm contributed by the interior of the physical span $R^j(X)$ for a column seeded at one end. Reflection of this palindrome gives the same $h_j(X)$ from either end. At an interior junction of types $U,V$ the squared norm is $g_j(U,V)=1+h_j(U)+h_j(V)$, and at a physical endpoint it is $1+h_j(U)$. Define $m_j=\min_{U,V}g_j(U,V)$ and $M_j=\max_{U,V}g_j(U,V)$ over the nine pairs, using the same local span formulas for each pair. Squared endpoint norms lie between $m_j/2$ and $M_j$.

To compute an interior column at level $j+1$, first lift it to level $j$, then use the disjoint physical columns of $L_j$. The seed becomes a junction of two $A$ bonds. On either side the coordinate at offset two has magnitude $\rho^{a_j-b_j}=\rho$ and joins $B$ and $A$. Any further nonzero coordinate has even offset at least four. Its alternating exponent is at least $(a_j-b_j)+(a_j-c_j)=2j+3$, since each span starts $ABAC$ and all later pairs are $AB$ or $AC$. There are at most ten such further terms across the two spans, because each span has at most thirteen bonds. Consequently

$$
g_{j+1}(U,V)=g_j(A,A)+2\rho^2 g_j(A,B)+r_j(U,V),\qquad
0\le r_j(U,V)\le10\rho^{4j+6}M_j .
$$

Set $\gamma=1+2\rho^2$. The two common terms give $m_{j+1}\ge\gamma m_j$, and $M_{j+1}\le(\gamma+10\rho^{4j+6})M_j$. Starting from $m_0=M_0=1$, the product of $1+10\rho^{4j+6}/\gamma$ converges, so $\gamma^j\le m_j\le M_j\le C_\rho\gamma^j$ for a finite $C_\rho$. Also $M_j\le13^j$, since at each step there are at most thirteen contributing columns, all with coefficients of magnitude at most one.

Let $D$ be the physical block on all sites removed before level $k$, with $1\le k<K$. Within $D$ the successive pivots are still $B_j$ for $0\le j<k$. Restriction to the removed sites commutes with each Schur complement on an earlier pivot. In particular $D$ is invertible. The block inverse identity at zero writes each inverse as the inverse on the pivot plus the inverse of its Schur complement conjugated by the zero-energy extension. Iterating gives $D^{-1}=\sum_{j<k}W_jB_j^{-1}W_j^*$, where $W_j$ is $L_j$ restricted to columns of the $j$th pivot and rows of $D$. The norm bounds above and the monotonicity of $b_j$ give

$$
\|D^{-1}\|\le\frac{1}{1-\rho}\sum_{j<k}M_j\rho^{-b_j}
\le C_\rho'\gamma^k\rho^{-b_{k-1}} .
$$

**Frequency bands at the central cut.** In removed and retained order write $H^{(0)}=\begin{pmatrix}D&E\\E^*&A_0\end{pmatrix}$. At level $k$, $H^{(k)}=A_0-E^*D^{-1}E$, $L_k=\binom{-D^{-1}E}{1}$, and $G_k=1+E^*D^{-2}E$, with $1$ the identity. Define the isometry $V=L_kG_k^{-1/2}$ and set $T=G_k^{-1/2}H^{(k)}G_k^{-1/2}$. Keep only the $C$ edges of $T$ in $T_C$. They are disjoint dimers because $k<K$. Write $f_k$ for the absolute entry of $T$ on the central $C$ edge. The norm estimates give

$$
\frac{\rho^{c_k}}{M_k}\le f_k\le \frac{2\rho^{c_k}}{m_k},
\qquad
\|T-T_C\|\le \frac{4\rho^{b_k}}{m_k}.
$$

The second bound follows from the maximum row sum. In particular, $f_{k+1}/f_k\le (2C_\rho/\gamma)\rho^{4k+6}$ whenever $k+1<K$. Thus the bands $\mathcal B_k=[f_k,2f_k]$ are disjoint for all $k$ above a threshold depending only on $\rho$.

At $z=i\omega$ let $V_z=\binom{-(D-z)^{-1}E}{1}G_k^{-1/2}$ and put

$$
M(z)=G_k^{-1/2}\bigl[A_0-z-E^*(D-z)^{-1}E\bigr]G_k^{-1/2}.
$$

The block inverse is

$$
(H^{(0)}-z)^{-1}
=\operatorname{diag}((D-z)^{-1},0)+V_zM(z)^{-1}V_{\bar z}^* .
$$

Expanding $(D-z)^{-1}$ as $D^{-1}+zD^{-2}+z^2D^{-1}(D-z)^{-1}D^{-1}$ gives $M(z)=T-z-z^2F^*(D-z)^{-1}F$ with $F=D^{-1}EG_k^{-1/2}$ and $F^*F=1-G_k^{-1}$, so $\|F\|\le1$. The upper component of $V_z-V$ is $-z(D-z)^{-1}F$ and the lower component is zero. Hence $\|V_z-V\|\le\omega\|D^{-1}\|$, and the same estimate holds at $\bar z$. Set $\epsilon=\omega\|D^{-1}\|+\|T-T_C\|/\omega$. Then $\|M(z)-(T_C-z)\|\le\omega\epsilon$. When $\epsilon\le1/2$, the bound $\|(T_C-z)^{-1}\|\le1/\omega$ and a geometric series give $\|M(z)^{-1}\|\le2/\omega$ and $\|M(z)^{-1}-(T_C-z)^{-1}\|\le2\epsilon/\omega$. Substituting these bounds in the block inverse gives

$$
\omega\|(H^{(0)}-i\omega)^{-1}-V(T_C-i\omega)^{-1}V^*\|\le8\epsilon .
$$

On $\mathcal B_k$, the two terms of $\epsilon$ are bounded by constants depending only on $\rho$ times $\rho^{c_k-b_{k-1}}=\rho^{2k+3}$ and $\rho^{b_k-c_k}=\rho^{2k+1}$, respectively. Thus the norm error integrated over $\mathcal B_k$ is $O_\rho(\rho^{2k+1})$, uniformly for $k<K$ above a fixed threshold.

The two columns of $V$ at the endpoints of the central edge each have a fixed amount of mass on their own half. Indeed $R^k(C)=R^{k-1}(ABA)R^{k-1}(C)R^{k-1}(ABA)$ has at least $4|R^{k-1}(A)|$ bonds, and $|R^{k-1}(A)|$ is maximal among the three level-$(k-1)$ lengths. The latter follows inductively from the letter counts $(7,4,2)$, $(6,3,2)$ and $(4,2,1)$ of the three images. The level-$(k-1)$ column at either central-edge endpoint therefore lies wholly in its own half. This column enters the level-$k$ lift with coefficient one. Disjointness at level $k-1$ gives squared own-half mass at least $m_{k-1}/(2M_k)\ge\mu_\rho>0$ after normalization, with $\mu_\rho=(2C_\rho\gamma)^{-1}$. Truncate each of the two columns of $V$ to its own half and normalize, obtaining real unit vectors $l_k,r_k$. Their images under $V^*$ are the respective coordinate vectors times coefficients of magnitude at least $\sqrt{\mu_\rho}$, by disjointness at level $k$. Their supports are within $2\cdot13^k$ sites of the physical cut, since each original span incident to a seed has at most $13^k$ bonds.

On the central dimer the off-diagonal entry of $\operatorname{Re}(T_C-i\omega)^{-1}$ is the signed hopping divided by $f_k^2+\omega^2$. Its sign is fixed and its magnitude on $\mathcal B_k$ is at least $1/(5f_k)$. Here $\operatorname{Re}$ is the Hermitian real part, which is the entrywise real part for these complex symmetric resolvents. Integrating against $l_k,r_k$ yields absolute value at least $\mu_\rho/5$ for the dimer approximation. By increasing a threshold $k_0(\rho)$, the integrated error bound gives

$$
\left|\int_{\mathcal B_k} l_k^*\operatorname{Re}(H^{(0)}-i\omega)^{-1}r_k\,d\omega\right|
\ge\frac{\mu_\rho}{10}\qquad(k_0(\rho)\le k<K).
$$

**Protection against attached sites.** For an arbitrary positive-hopping open path with sites numbered $0,\ldots,d-1$ from an endpoint, denote its hoppings by $u_r$. For $\omega>0$ the endpoint column of $(H-i\omega)^{-1}$ has entries $i(-i)^r v_r$. Substitution gives $\omega v_0+u_0v_1=1$ and $u_{r-1}v_{r-1}=\omega v_r+u_rv_{r+1}$ for $r\ge1$, with $u_{d-1}=v_d=0$. Backward iteration from a positive $v_{d-1}$ and normalization give $v_r>0$. Multiplication by $v_r$ and telescoping give $\Phi_r=\omega\sum_{n\ge r}v_n^2=(\omega v_r+u_rv_{r+1})v_r$.

For a contiguous site block $J$ define $d_J=\det(\omega+iH_J)$, with $d_\varnothing=1$ and $d_{[r,r]}=\omega$. Expansion along the first row gives $d_{[r,q]}=\omega d_{[r+1,q]}+u_r^2 d_{[r+2,q]}$ for $r<q$, so these polynomials have nonnegative coefficients. Across an even prefix $B=[0,q]$ with $q<d-1$, the backward equation gives

$$
\left(\prod_{r=0}^{q-1}u_r\right)
\binom{\omega v_0+u_0v_1}{v_0}
=
\begin{pmatrix}d_{[0,q]}&d_{[0,q-1]}\\ d_{[1,q]}&d_{[1,q-1]}\end{pmatrix}
\binom{v_q}{u_qv_{q+1}} .
$$

Each backward step on $(\omega v_{r+1}+u_{r+1}v_{r+2},v_{r+1})^{\mathsf T}$ uses $u_r^{-1}\begin{pmatrix}\omega&u_r^2\\1&0\end{pmatrix}$. Starting at $q$ with $(\omega v_q+u_qv_{q+1},v_q)^{\mathsf T}$, the product obeys the determinant recurrence, giving the displayed entries. Keep the diagonal terms on the right and multiply. At zero frequency the only matching of an even path pairs successive sites, so $d_{[0,q]}(0)d_{[1,q-1]}(0)=(\prod_{r=0}^{q-1}u_r)^2$. Since $d_{[1,q-1]}(\omega)\ge d_{[1,q-1]}(0)$, we obtain

$$
\frac{\Phi_{q+1}}{\Phi_0}\le\frac{d_B(0)}{d_B(\omega)}
=\prod_{\lambda>0,\ \lambda\in\operatorname{Spec}H_B}
  \frac{\lambda^2}{\lambda^2+\omega^2}
\le \left(\frac{\delta_B}{\omega}\right)^2,\qquad
\delta_B=\min_{\lambda\in\operatorname{Spec}H_B}|\lambda|.
$$

Here alternating site signs pair the energies $\pm\lambda$, counted with multiplicity, and the zero-frequency matching gives invertibility. The full endpoint column has norm at most $1/\omega$. The ratio of the squared norm on the tail to the full squared norm is $\Phi_{q+1}/\Phi_0$, so its tail norm is at most $\delta_B/\omega^2$.

Use the initial span $R^{K-1}(A)$ at each end of the isolated palindrome, reading inward from that end, as an even site buffer $B$. Its endpoint-to-endpoint inverse entry at zero has absolute value $\prod_{r\ \mathrm{odd}}u_r/\prod_{r\ \mathrm{even}}u_r=\rho^{-a_{K-1}}$. Indeed the endpoint cofactor has absolute value $\prod_{r=0}^{q-1}u_r$, and the determinant has absolute value $(\prod_{r\ \mathrm{even}}u_r)^2$ by the matching. The alternating exponent for the span is $a_{K-1}$ by the recurrence for $R$. Thus $\delta_B\le\rho^{a_{K-1}}$. On either side of the palindrome, the next two spans have types $B,A$ and lengths at least $7^{K-1}$ each. For all sufficiently large $K$, $2\cdot13^{K/2}<2\cdot7^{K-1}$. Hence for $k\le K/2$ both probes lie beyond each endpoint buffer when read from that endpoint.

Now take any actual even chain $H$ containing the palindrome. Let $H_0$ be the same chain with the at most two bonds attaching the palindrome to the exterior deleted, so its resolvent on the palindrome equals that of $H^{(0)}$. For $G_H=(H-i\omega)^{-1}$ and $G_0=(H_0-i\omega)^{-1}$,

$$
G_H-G_0=-G_H(H-H_0)G_0 .
$$

Since $G_0r_k$ is supported in the palindrome, each attaching bond contributes only a term taking its endpoint coordinate to the adjacent exterior site, with hopping at most one. By symmetry of the palindrome resolvent as a matrix, the scalar from its endpoint to $r_k$ is bounded by the endpoint column's tail norm. Together with $\|G_H\|\le1/\omega$ this bounds the error in the probe pair by $2\delta_B/\omega^3$, also for its real part. Integration over $\mathcal B_k$ costs at most $\delta_B/f_k^2$. From $M_k\le13^k$ and the explicit exponents, for $k\le K/2$ this is bounded by

$$
13^{2k}\rho^{a_{K-1}-2c_k}\le13^K\rho^{K^2-2K-2}\longrightarrow0 .
$$

For all sufficiently large $K$, each band with $k_0(\rho)\le k\le\lfloor K/2\rfloor$ therefore has absolute integrated probe value at least $\mu_\rho/20$ on every such containing chain. This includes the isolated palindrome.

**Adding bands in the occupied projection.** On a positive-hopping chain, each entry of $\operatorname{Re}G_H$ has a fixed sign as $\omega$ varies. For $i<j$, the cofactor of the inverse entry is $(-1)^{i+j}$ times the intervening hopping product times the determinants on the sites before $i$ and after $j$. This follows by expanding the minor along the tridiagonal entries linking $i$ and $j$, which forces the intervening bonds. The determinant on a block of $m$ sites is $\det(H_J-i\omega)=(-i)^m d_J(\omega)$. Dividing by the full determinant leaves phase $i(-i)^{j-i}$ times a positive quantity. Thus the real entry vanishes at even distances and has sign $(-1)^{(j-i-1)/2}$ at odd distances.

Let $Q$ project onto the prefix up to the central bond, whether in the isolated palindrome or a containing chain. The finite even chain is invertible, so the resolvent real part is absolutely integrable in operator norm by the spectral decomposition. Integrating on each eigenspace gives

$$
P_-=\frac{1-\operatorname{sgn}H}{2},\qquad
\operatorname{sgn}H=\frac{2}{\pi}\int_0^\infty\operatorname{Re}G_H\,d\omega .
$$

Because $l_k,r_k$ are supported on opposite sides, each band integral of $Q\operatorname{Re}G_H(1-Q)$ has Hilbert–Schmidt norm at least $\mu_\rho/20$. Entry by entry, the square of the full integral dominates the sum of the squares of the disjoint band integrals by the fixed signs. For the compression $C_I$ of $P_-$ to the prefix $I$, $C_I(1-C_I)$ is the product of the cross block of $P_-$ with its adjoint, by $P_-^2=P_-$. The scalar inequality $-\log u\ge1-u$ gives $h(x)\ge2x(1-x)$ for the entropy function, including the endpoints by continuity. Thus

$$
S(I)\ge 2\|QP_-(1-Q)\|_{\mathrm{HS}}^2
\ge \frac{2}{\pi^2}\bigl(\lfloor K/2\rfloor-k_0(\rho)+1\bigr)
 \left(\frac{\mu_\rho}{20}\right)^2 .
$$

This proves the lower bound proportional to $K$ at the physical cut of the palindrome in any containing even chain, uniformly over the attachments. For the isolated palindrome, $\log N_K\le K\log13+\log2$.

**Which starts and cuts are covered.** Define $p_0$ to be empty and $p_{n+1}=\sigma(p_n)A$. These are prefixes of $W$, since each letter image begins with $A$. Here $p_3=P$, $p_4=P^2$, and $p_{n+4}=\tau(p_n)p_4=PR(p_n)P$. It follows that $p_{4K-1}=D_{K-1}R^K(C)\operatorname{rev}(D_{K-1})$ for $K\ge1$, where $\operatorname{rev}$ reverses a word. These prefixes are odd palindromes whose middle bonds give the same lower bound. Their lengths have logarithm $O(K)$ since $|D_{K-1}|=\sum_{j=1}^{K-1}|R^j(C)|\le|R^K(C)|/6$. For each fixed start $s$, trimming $s$ sites from either end of these prefix chains preserves the centered palindrome $R^K(C)$ once $|D_{K-1}|\ge s$. This gives a midpoint subsequence at that start.

Every block $R^{K+1}(X)$ contains $R^K(C)$ because each $R(X)$ contains $C$. In $W=D_{K+1}R^{K+1}(W)$, the initial word has length at most $(13/12)13^{K+1}$ and each subsequent block has length at most $13^{K+1}$. Every bond interval of length $4\cdot13^{K+1}$ therefore contains a whole block $R^{K+1}(X)$. After the initial word, it has room for the remainder of its first block and one complete next block. In an $N$-site chain, the sites from $\lceil N/3\rceil$ to $\lfloor 2N/3\rfloor$ contain at least $N/3-2$ bonds. Choose the largest $K$ for which $4\cdot13^{K+1}$ fits in those bonds. Then $K=\log_{13}N+O(1)$, and the cut from the contained palindrome lies in the middle third. Also, for any sufficiently large even $N$, taking the largest $K$ with $13^K+1\le N$ yields $K=\log_{13}N+O(1)$. The occurrences of $R^K(C)$ arbitrarily far to the right allow an extension by $(N-N_K)/2$ sites on each end, giving a midpoint witness at some start for that length.

At each prescribed start the next argument also gives an infinite sequence of half-lengths with bounded midpoint entropy. The prescribed prefixes of Appendix O.2.3 are treated in [@rem-ch39-p2e-tribonacci-prefix-midpoint-parity]. Lower bounds for other prescribed moving cuts and leading entropy coefficients remain open. See [@prob-ch39-p2e-fractal-horizon].
:::

::: {.remark #rem-ch39-p2e-tribonacci-bounded-midpoints title="Bounded Midpoint Entropy on a Subsequence at Every Start"}
**Manual derivation.** In the actual half-filled chain, fix $0<\rho<1$ and write $\Lambda=\beta^4$. For every starting bond $s\ge0$ and integer $K\ge1$, there are $2^K$ distinct half-lengths $n\asymp\Lambda^K$ for which the $2n$-site chain starting at $s$ has midpoint entropy at most $C_\rho$. The length comparisons are absolute, the entropy bound is uniform in $s,K$, and the lengths depend only on $s,K$ and the word.

Use the substitution $R$ and the identity $W=D_K R^K(W)$ from [@rem-ch39-p2e-tribonacci-log-entropy-lower]. The images of $R$ and $\sigma^4$ have the same letter counts. The positive letter weights $(1,\beta-1,\beta^{-1})$ have their total multiplied by $\beta$ under $\sigma$, by $\beta^3=\beta^2+\beta+1$. Thus $R$ multiplies the total weight by $\Lambda$. Comparing weight and bond count gives $|R^K(X)|\asymp\Lambda^K$ for all three letters, and summing the lengths of the terms in $D_K$ gives $|D_K|=O(\Lambda^K)$.

Let $L=|R^K(A)|$ and take the first $R^K(A)$ tile in this decomposition whose starting bond $p$ is at least $\max\{|D_K|,s+L\}$. Every non-$A$ letter of $W=\sigma(W)$ is followed by $A$, so a tile of type $A$ follows within a bounded number of tiles. In particular $L\le p-s=O(\Lambda^K)$. Within this tile, descend $K$ times, choosing child $4$ or $8$ of $R(A)=ABACABABACABA$ at each step (indices start at zero). Both children are $A$. Distinct addresses enter disjoint bond subwords at their first difference, so the resulting bonds $b=p+h$, $0\le h<L$, are distinct. Set $n=b-s+1$. The sites of the chain are $s,\ldots,s+2n-1$, with midpoint bond $b$. The tile occupies sites $p,\ldots,p+L$, and
$s+2n-1-(p+L)=p-s+2h+1-L\ge1$.
Hence the whole tile lies in the chain and $n\asymp\Lambda^K$.

At level $k$, eliminate only within the tile, keeping both tile endpoints and all exterior sites. The Schur calculation at zero in [@rem-ch39-p2e-tribonacci-log-entropy-lower] uses individual odd spans $R(X)$ and applies to the successive tile words $R^{K-k}(A)$. In removed–retained order the pivot is the direct sum of the interior paths of these spans. The two tile endpoints and every exterior coordinate belong to the retained block. Thus physical exterior bonds remain in the unnormalized Schur matrix, and its tile hoppings have magnitudes $\rho^{a_k},\rho^{b_k},\rho^{c_k}$, with
$c_k=2k^2+4k$, $b_k=c_k+2k+1$, and $a_k=b_k+1$. Each column of the harmonic lift $L_k$ is supported on its seed and the sites of the same physical parity in its incident spans. The supports are disjoint, and sites outside the tile have unit columns. With $m_k,M_k$ the lower proof's interior squared column norm bounds, the tile endpoints have squared norms in $[m_k/2,M_k]$. In particular $\gamma^k\le m_k\le M_k\le C_\rho\gamma^k$ for $\gamma=1+2\rho^2$, and $m_k$ increases. The cumulative removed block $D$ for $1\le k<K$ has the same pivots and restricted lift columns as the isolated tile. The lifted inverse sum gives $\|D^{-1}\|\le C_\rho m_k\rho^{-b_{k-1}}$. These identities apply with arbitrary positive hoppings and arbitrary finite lengths in the attached exterior, because every exterior site is retained.

Write $Q$ for the physical projection onto the left half and $G(t)=(H-it)^{-1}$. Let $V=L_k(L_k^*L_k)^{-1/2}$ and let $T$ be the corresponding normalized Schur matrix. In the imaginary-axis comparison in [@rem-ch39-p2e-tribonacci-log-entropy-lower], use $T$ itself as the comparison matrix. The normalized Schur remainder is at most $t^2\|D^{-1}\|$, and each frequency-dependent lift differs from $V$ by at most $t\|D^{-1}\|$. In the notation of that comparison the exact inverse is $G(t)=\operatorname{diag}((D-it)^{-1},0)+V_{it}M(it)^{-1}V_{-it}^*$. When $t\|D^{-1}\|\le1/2$, the resolvent identity bounds $\|M(it)^{-1}-(T-it)^{-1}\|$ by $2\|D^{-1}\|$. Substitution of this and the two lift bounds gives

$$
t\|G(t)-V(T-it)^{-1}V^*\|\le C t\|D^{-1}\|
\qquad (t\|D^{-1}\|\le1/2).
$$

At every level $k<K$, the crossed coarse bond is child $4$ or $8$ in a copy of $R(A)$. Child $4$ follows the $C$ at $3$, and child $8$ precedes the $C$ at $9$. Each of these $C$ bonds has two $A$ attachments, all with endpoints strictly inside this image. In $T$, write $f$ for the magnitude of the $C$ hopping and let $d$ bound its two attachment magnitudes. The squared norm bounds give $f\asymp_\rho \rho^{c_k}/m_k$ and $d=O_\rho(\rho^{a_k}/m_k)$. Define $T_0$ by removing both attachments. To compare resolvents, write $B$ for the inverse of the isolated dimer at $it$, with $\|B\|\le1/f$, and $E$ for the block with complement sites as rows and left and right dimer sites as columns. The two columns are the signed attachment hoppings times the distinct coordinate vectors at the left and right neighbors. Thus $E^*E$ is diagonal with entries at most $d^2$. Let $X$ be the compression of $(T-it)^{-1}$ to the complement of the dimer and $X_0$ the corresponding compression for $T_0$. Schur inversion gives $X-X_0=X_0EBE^*X$. The mixed blocks have norms at most $d/(ft)$, and the change in the dimer block is $BE^*XEB$. Since $\|X\|,\|X_0\|\le1/t$,

$$
t\|(T-it)^{-1}-(T_0-it)^{-1}\|
 \le \frac{d^2}{ft}+\frac{2d}{f}+\left(\frac{d}{f}\right)^2.
$$

The estimate includes the second-order coupling through the dimer and works even when its complement has zero modes.

Only the two columns of $V$ at the ends of the crossed span $R^k(A)$ can extend across the physical cut. For $k\ge1$, regard the span as $R^{k-1}(R(A))$ and number its junctions from $0$ to $13$. In the lift from the left end, the first two contributing junctions are $0,2$. Their level-$(k-1)$ columns stay on the left for either child choice, since their support inside the span ends no later than junction $3$. From the right, the junctions are $13,11$, with support beginning no earlier than junction $10$. All other contributing junctions from either end have amplitudes at most $\rho^{2k+1}$ by the alternating products in the lower proof with $j=k-1$. There are at most five such junctions per end. Thus the squared mass on the wrong side of each normalized column is at most $5\rho^{4k+2}M_{k-1}/(m_k/2)$. Clip each column to the side of its seed, obtaining $\widetilde V$. By disjointness of supports, $\|V-\widetilde V\|=O_\rho(\rho^{2k+1})$ and $\|\widetilde V\|\le1$. The removed attachments include the crossed coarse bond, so the cross block of $\widetilde V(T_0-it)^{-1}\widetilde V^*$ vanishes.

Set $t_k=\rho^{c_k-k}/m_k$. These cutoffs decrease, and $\log(t_k/t_{k+1})=O_\rho(k+1)$. For $t_{k+1}\le t\le t_k$ the preceding errors satisfy

$$
t\|D^{-1}\|=O_\rho(\rho^{k+3}),\qquad
\frac d f=O_\rho(\rho^{2k+2}),\qquad
\frac{d^2}{ft}=O_\rho(\rho^{k-1}).
$$

Indeed $c_k-k-b_{k-1}=k+3$ and $2a_k-c_k-(c_{k+1}-(k+1))=k-1$, with $m_{k+1}/m_k$ bounded. Clipping the lifts costs at most $2\|V-\widetilde V\|/t$ in operator norm. Choose $k_0\ge1$ depending only on $\rho$ so that $t_k\|D^{-1}\|\le1/2$ for $k\ge k_0$. The comparison gives $t\|QG(t)(1-Q)\|=O_\rho(\rho^{k-1})$ on each band with $k_0\le k<K$.

The physical cross block has rank at most one by the single-bond resolvent factorization in [@rem-ch39-p2e-tribonacci-log-interval-entropy]. Its trace norm equals its operator norm. The same trace-norm bound holds for the block of $\operatorname{Re}G(t)$ by averaging with the entrywise conjugate. The integrals on these bands therefore cost in total $O_\rho(\sum_{k\ge k_0}(k+1)\rho^{k-1})=O_\rho(1)$. Above $t_{k_0}$, the block of $\operatorname{Re}G(t)$ has rank at most two and norm at most $\|H\|/t^2\le 2/t^2$, so this part costs at most $4/t_{k_0}$ before multiplication by $2/\pi$.

For $0<t\le t_K$, use the near-zero count of Appendix O.2.6 through the trace estimate in [@rem-ch39-p2e-tribonacci-log-interval-entropy]. Take $J=\lfloor K\log\Lambda\rfloor$ in that estimate's scale $T_J=\exp(-a_\rho J^2)$, where $a_\rho=2\log(1/\rho)/(\log\Lambda)^2$. Then $t_K\le\rho^{2K^2}\le T_J$. Apply the estimate to the full actual chain, of length $2n=O(\Lambda^K)$. For all large $K$, the normalized integral $F=(2/\pi)\int_0^{t_K}\operatorname{Re}G(t)\,dt$ satisfies

$$
\|QF(1-Q)\|_1\le\|F\|_1\le
\operatorname{Tr}\!\left[T_J(H^2+T_J^2)^{-1/2}\right]
\le C_\rho(1+2n e^{-J})=O_\rho(1).
$$

Here the eigenvalue inequality used in the trace estimate bounds the normalized arctangent filter. Combining the ranges in the sign formula gives $\|Q\operatorname{sgn}H(1-Q)\|_1=O_\rho(1)$. The even chain is invertible, and $P_-=(1-\operatorname{sgn}H)/2$, so the entropy inequality $S\le2\|QP_-(1-Q)\|_1$ gives the claimed bound. For the finitely many smaller $K$, the uniform length upper bound and $S\le n\log2$ suffice.

For each $s$ the union of the selected half-lengths has natural density zero. The count up to $x$ is at most the sum of $2^K$ over $K\le \log x/\log\Lambda+O(1)$, which is $O(x^{\log 2/\log\Lambda})$ with $\Lambda>2$. These lengths refute divergence through all even lengths at every start. The density-one divergence in Appendix O.2.6 still holds, and the logarithmic midpoint lower subsequence above gives unbounded entropy at the same start. The growth rate on the density-one set remains open.
:::

::: {.remark #rem-ch39-p2e-tribonacci-prefix-midpoint-parity title="Midpoint Entropy Alternates with the Substitution Index on the Prescribed Even Prefixes"}
**Manual derivation.** Fix $0<\rho<1$ and take the half-filled open chain of Appendix O.2.3 starting at site $0$. Put $L_j=|\sigma^j(A)|$ and $N_j=2\lfloor L_j/2\rfloor$, with hoppings $(\rho^2,\rho,1)$. Let $S_j$ be the entropy of sites $0,\ldots,N_j/2-1$ across the physical midpoint. As $j$ grows in each residue class,

$$
S_j=
\begin{cases}
\Theta_\rho(\log N_j), & j\equiv 0,2\pmod 4,\\
\Theta_\rho(1), & j\equiv 1,3\pmod 4 .
\end{cases}
$$

The constants and the threshold may depend on the fixed $\rho$. [@rem-ch39-p2e-physical-tribonacci-interface]

**Address of the midpoint bond.** Use $R$, $P=R(C)$, and the decomposition $W=D_K R^K(W)$, where $D_K=P R(P)\cdots R^{K-1}(P)$, from [@rem-ch39-p2e-tribonacci-log-entropy-lower]. Order the letters as $A,B,C$. Let $M$ be the row count matrix, $\ell_h$ the column of level-$h$ word lengths, and $e_X$ the unit row for letter $X$.

$$
M=\begin{pmatrix}7&4&2\\6&3&2\\4&2&1\end{pmatrix},
\qquad \ell_h=M^h(1,1,1)^{\mathsf T}.
$$

Write $j=4(K+1)+r$ with $K\ge 0$ and $0\le r<4$. The zero-based index $p$ selects the tile type $X=W_p$, and the zero-based index $i$ selects the child of type $X$ in $R(X)$. The rows $v,u,q$ count letters in $\sigma^r(A)$, the prefix of $W$ before $p$, and the prefix of $R(X)$ before $i$, respectively.

| $r$ | $p$ | $X$ | $i$ | $v$ | $u$ | $q$ | $L_{4+r}$ | $vM(M-I)$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $0$ | $5$ | $B$ | $9$ | $(1,0,0)$ | $(3,1,1)$ | $(5,2,2)$ | $13$ | $(74,40,22)$ |
| $1$ | $11$ | $A$ | $4$ | $(1,1,0)$ | $(6,3,2)$ | $(2,1,1)$ | $24$ | $(136,74,40)$ |
| $2$ | $21$ | $B$ | $1$ | $(2,1,1)$ | $(12,6,3)$ | $(1,0,0)$ | $44$ | $(250,136,74)$ |
| $3$ | $39$ | $A$ | $8$ | $(4,2,1)$ | $(21,12,6)$ | $(4,3,1)$ | $81$ | $(460,250,136)$ |

Because $R(X)_i=X$, one can descend through child $i$ at each of the $K$ levels of $R^K(X)$. The resulting single bond has index $p_K+h_K$, where

$$
p_K=|D_K|+u\ell_K=\sum_{h=1}^{K}e_C\ell_h+u\ell_K,\qquad
h_K=\sum_{h=0}^{K-1}q\ell_h.
$$

In each row, substitution into the matrix gives $vM(M-I)=2[e_CM+u(M-I)+q]$. The count matrix of $\sigma^4$ is also $M$, so $L_j=vM\ell_K$. Multiplying the matrix identity on the right by $\ell_K$ shows that increasing $K$ by one gives equal increments for $L_j$ and $2(p_K+h_K)$. Every image of $R$ has odd length, so all entries of $\ell_K$ are odd. The parities of $L_j$ are odd, even, even, and odd in the four rows. At $K=0$, $\lfloor L_{4+r}/2\rfloor-1=p$. Thus $p_K+h_K=N_j/2-1$ for every $K$, exactly the physical midpoint bond. Since $u\ge e_X$ componentwise, the last site of the tile satisfies $p_K+e_X\ell_K\le 2p_K\le N_j-2$, and its first site satisfies $p_K\ge0$. The comparison by letter weights in [@rem-ch39-p2e-tribonacci-bounded-midpoints] gives $N_j\asymp\Lambda^K$, where $\Lambda=\beta^4$. The indices $1\le j\le3$ give only finitely many short chains. The initial values and the same recurrence give $L_j-2(p_K+h_K)=3,2,2,3$ in residue order $r=0,1,2,3$.

**Elimination inside the actual chain.** Eliminate only sites inside the selected tile and retain both endpoints and all exterior sites. At level $k$ ($1\le k<K$), the retained tile sites are joined by odd spans $R^k(Y)$. The zero-energy Schur complement gives the hopping exponents $(a_k,b_k,c_k)$, with $c_k=2k^2+4k$, $b_k=c_k+2k+1$, and $a_k=b_k+1$. Use the squared lift-column norm bounds $m_k,M_k$. At tile junctions the squared norm lies in $[m_k,M_k]$, at tile endpoints it lies in $[m_k/2,M_k]$, and the exterior columns are unit coordinate vectors. Each column occupies its seed and sites of the same parity in the adjacent span interiors, so the supports are disjoint. Here $m_k,M_k\asymp_\rho(1+2\rho^2)^k$. [@rem-ch39-p2e-tribonacci-log-entropy-lower] [@rem-ch39-p2e-tribonacci-bounded-midpoints]

Let $H$ be the full chain matrix, $G(t)=(H-it)^{-1}$, $Q$ the projection onto the physical left half, and $Q^\perp=1-Q$. Normalize the lift columns to obtain the isometry $V$, and use the same diagonal factors on both sides of the Schur matrix to obtain the signed, zero-diagonal path $T$. The removed block $D$ satisfies $\|D^{-1}\|=O_\rho(m_k\rho^{-b_{k-1}})$. The exterior bonds survive in the unnormalized Schur complement and all pivots of $D$ are internal to the tile. With $T$ as the comparison matrix, the normalized Schur remainder has norm at most $t^2\|D^{-1}\|$, and each frequency-dependent lift differs from $V$ by at most $t\|D^{-1}\|$. Thus when $t\|D^{-1}\|\le1/2$,

$$
t\|G(t)-V(T-it)^{-1}V^*\|=O(t\|D^{-1}\|).
$$

This comparison includes the physical boundaries and all connections to the tile. [@rem-ch39-p2e-tribonacci-bounded-midpoints]

**Odd substitution indices.** At each $k<K$, the cut lies in the $A$ span that is child $4$ or $8$ of $R(A)$. The adjacent $C$ bond is at index $3$ or $9$, respectively. Its two $A$ attachments and all of their endpoints lie inside this image of $R(A)$. In the crossed span $R^k(A)$, the first contributing finer junctions from the left are $0,2$, and their supports reach at most junction $3$. From the right the corresponding junctions are $13,11$, with supports starting no earlier than junction $10$. Both addresses keep these supports on the side of their seed. All other nonzero coefficients have magnitude at most $\rho^{2k+1}$. These are the conditions for clipping the lift tails and disconnecting the two attachments of the adjacent $C$ dimer in [@rem-ch39-p2e-tribonacci-bounded-midpoints].

Specifically, let $f_C\asymp_\rho\rho^{c_k}/m_k$ be the normalized dimer hopping magnitude and let $d=O_\rho(\rho^{a_k}/m_k)$ bound its two attachments. Multiplying the resolvent error from disconnecting them by $t$ gives a bound of $2d/f_C+(d/f_C)^2+d^2/(f_Ct)$. Clipping the lifts contributes $O_\rho(\rho^{2k+1})$ on the same scale. The disconnected path with the clipped lifts gives a zero cross block. Put $t_k=\rho^{c_k-k}/m_k$. On $[t_{k+1},t_k]$, the errors satisfy $t\|D^{-1}\|=O_\rho(\rho^{k+3})$, $d/f_C=O_\rho(\rho^{2k+2})$, and $d^2/(f_Ct)=O_\rho(\rho^{k-1})$. Combining the bounds gives $t\|QG(t)Q^\perp\|=O_\rho(\rho^{k-1})$ for $k_0(\rho)\le k<K$. The complex cross block has rank at most one by the single-bond factorization. Its entrywise real part is the average with its conjugate and obeys the same trace-norm bound. The integrals on these bands thus cost $O_\rho(\sum_{k\ge k_0}(k+1)\rho^{k-1})=O_\rho(1)$ in total. Above $t_{k_0}$ the real part decays as $t^{-2}$ and the cross block has rank at most two. [@rem-ch39-p2e-tribonacci-bounded-midpoints]

For $0<t\le t_K$, take $J=\lfloor K\log\Lambda\rfloor$. Then $t_K\le\rho^{2K^2}\le\exp(-a_\rho J^2)$, where $a_\rho=2\log(1/\rho)/(\log\Lambda)^2$. Apply the spectral trace estimate of Appendix O.2.6 to the full $N_j$-site chain. The arctangent filter integral has trace norm $O_\rho(1+N_je^{-J})=O_\rho(1)$. The sign integral now gives $\|QP_-Q^\perp\|_1=O_\rho(1)$, where $P_-=(1-\operatorname{sgn}H)/2$. The entropy bound $S_j\le2\|QP_-Q^\perp\|_1$ gives the upper bound on the odd classes, with finitely many small $K$ absorbed into the constant. [@rem-ch39-p2e-tribonacci-log-interval-entropy] [@rem-ch39-p2e-tribonacci-half-filled-interval]

**Even substitution indices.** At each $k<K$, the cut lies in the $B$ span that is child $9$ or $1$ of $R(B)$. An $A$ bond attaches to either end of this $B$. Write $u_k$ for the signed hopping across $B$ in $T$, $f_k=|u_k|\asymp_\rho\rho^{b_k}/m_k$, and $d_L,d_R$ for the two adjacent $A$ hoppings. Even when an $A$ edge meets a tile endpoint, the squared norms used in its normalization lie in $[m_k/2,M_k]$, so $|d_L|,|d_R|=O_\rho(f_k)$.

After removing the two seeds, let $J_\alpha$ be the left or right path connected to its seed by $d_\alpha$. Its diagonal resolvent at the endpoint vector $e_\alpha$ is $i\eta_\alpha(t)$. Alternating site signs conjugate $J_\alpha$ to $-J_\alpha$, so
$\eta_\alpha(t)=t\langle e_\alpha,(J_\alpha^2+t^2)^{-1}e_\alpha\rangle\in[0,1/t]$. For a missing attachment set its self-energy to zero. Eliminating the two sides of $T-it$ gives the seed block with diagonal entries $-i(t+\Sigma_L),-i(t+\Sigma_R)$ and off-diagonal entry $u_k$, where $\Sigma_\alpha=d_\alpha^2\eta_\alpha(t)$. Its inverse gives the real resolvent entry between the seeds $L,R$,

$$
\operatorname{Re}[(T-it)^{-1}]_{L,R}
=\frac{u_k}{(t+\Sigma_L)(t+\Sigma_R)+f_k^2},
\qquad 0\le\Sigma_\alpha\le C_\rho f_k^2/t.
$$

On $\mathcal B_k=[f_k,2f_k]$ the entry has fixed sign and magnitude at least $c_\rho/f_k$. This two-site estimate retains the effect of both attached paths.

The first and last children of the crossed span $R^k(B)$ are $R^{k-1}(A)$. The cut lies in an interior child, so each endpoint's level-$(k-1)$ lift column stays entirely on the side of its seed. It enters the level-$k$ column with coefficient one, with support disjoint from the other finer columns. Thus each normalized column has squared mass at least $m_{k-1}/(2M_k)\ge\mu_\rho>0$ on its own side. Restrict them to their own sides and normalize them to unit probes $l_k,r_k$. Disjointness of the level-$k$ columns means $V^* l_k,V^* r_k$ are supported on their respective seed coordinates with magnitudes at least $\sqrt{\mu_\rho}$. On $\mathcal B_k$ the integrated Schur error in this pairing is $O_\rho(\rho^{b_k-b_{k-1}})=O_\rho(\rho^{4k+4})$. For all sufficiently large $k<K$,

$$
\left|\int_{\mathcal B_k} l_k^*\operatorname{Re}G(t)r_k\,dt\right|\ge c_\rho'>0 .
$$

Set $Y_k=\int_{\mathcal B_k}Q\operatorname{Re}G(t)Q^\perp\,dt$. Both probes have unit norm, so $\|Y_k\|_{\mathrm{HS}}\ge |l_k^*Y_kr_k|\ge c_\rho'$. Positive hoppings give fixed signs for the physical real resolvent. For $x<y$, the entry is zero at even distance and has sign $(-1)^{(y-x-1)/2}$ at odd distance. If the physical seeds are $a<b$, the two probe signs at contributing sites $x,y$ are $(-1)^{(x-a)/2}$ and $(-1)^{(y-b)/2}$ by the zero-energy alternating ratios. The product of the three signs is always $(-1)^{(b-a-1)/2}$, so the physical probe terms add with the same sign. The bands are eventually disjoint since $f_{k+1}/f_k=O_\rho(\rho^{4k+8})$. Entry by entry, the fixed sign also ensures that the square of the full integral bounds the sum of the squared band integrals. Using $QP_-Q^\perp=-\pi^{-1}\int_0^\infty Q\operatorname{Re}G(t)Q^\perp\,dt$ and $S_j\ge2\|QP_-Q^\perp\|_{\mathrm{HS}}^2$, the $K-O_\rho(1)$ bands give $S_j\ge c_\rho'' K$. The uniform interval bound of Appendix O.2.6 gives the matching logarithmic order. [@rem-ch39-p2e-tribonacci-log-entropy-lower] [@rem-ch39-p2e-tribonacci-log-interval-entropy]

Summing entrywise over the disjoint bands gives

$$
\|QP_-Q^\perp\|_{\mathrm{HS}}^2\ge\pi^{-2}\sum_k\|Y_k\|_{\mathrm{HS}}^2\ge\pi^{-2}(c_\rho^{\prime})^2(K-O_\rho(1)).
$$

For a positive lower bound on the odd classes, apply the same two-site formula directly to the physical midpoint bond. Its hopping lies in $[\rho^2,1]$, and each adjacent hopping is at most one. For $1\le t\le2$, both self-energies are at most $1/t$. The denominator is at most $3^2+1=10$, giving a real resolvent entry across the bond of at least $\rho^2/10$. Its fixed positive sign makes the full integral at least $\rho^2/10$, giving $S_j\ge\rho^4/(50\pi^2)$.

This classifies the prescribed even sizes at $s=0$, indexed by the substitution count $j$. The odd indices give a bounded subsequence and the even indices give a logarithmically growing subsequence. The growth rate at typical physical half-lengths and the leading constants on these subsequences remain open. [@prob-ch39-p2e-fractal-horizon]
:::
