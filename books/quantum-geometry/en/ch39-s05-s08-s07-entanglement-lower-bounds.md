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

At each prescribed start the next argument also gives an infinite sequence of half-lengths with bounded midpoint entropy. The prescribed prefixes of Appendix O.2.3 are treated in [@rem-ch39-p2e-tribonacci-prefix-midpoint-parity]. The even substitution levels have the coefficient computed in [@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient]. The coefficient at typical half-lengths is determined in [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]. Lower bounds for other prescribed moving cuts remain open. See [@prob-ch39-p2e-fractal-horizon].
:::

::: {.remark #rem-ch39-p2e-tribonacci-centered-palindrome-entropy title="The Logarithmic Entropy Coefficient of Centered Tribonacci C Palindromes"}
**Manual derivation.** Fix $0<\rho<1$. In an actual even half-filled Tribonacci open chain with hoppings $(\rho^2,\rho,1)$ whose bond word contains a complete $R^K(C)$, let $S$ be the entropy across the central bond of that tile. Set $\Lambda=\beta^4$, where $\beta>1$ and $\beta^3=\beta^2+\beta+1$. For arbitrary exterior segments,
$$
S\ge K\log 2-O_\rho(1).
$$
If the number of sites satisfies $N\le B\Lambda^K$ for a fixed $B$, then
$$
S=K\log 2+O_{\rho,B}(1)
 =\frac{\log 2}{\log\Lambda}\log N+O_{\rho,B}(1).
$$
The errors are uniform in the occurrence and the chain start. All logarithms are natural.

Eliminate sites only inside the selected tile, retaining its endpoints, the exterior, and the level-$k$ junctions. Use the normalized zero-energy lift $V_k$, the extrema $m_k,M_k$ of the squared column norms over the nine interior junction types, and the hopping exponents from O.2.7,
$$
c_k=2k^2+4k,\qquad b_k=c_k+2k+1,\qquad a_k=b_k+1,\qquad
\gamma=1+2\rho^2.
$$
The columns have disjoint supports, and $\gamma^k\le m_k\le M_k\le C_\rho\gamma^k$. For $k\ge1$ the cumulative eliminated block satisfies $\|D_{\rm el}^{-1}\|=O_\rho(m_k\rho^{-b_{k-1}})$. When $t\|D_{\rm el}^{-1}\|\le1/2$, the difference between the physical resolvent and the resolvent of the normalized Schur matrix lifted by $V_k$, multiplied by $t$, has operator norm $O(t\|D_{\rm el}^{-1}\|)$. These estimates retain every exterior hopping. [@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient]

For each $k<K$, the central $C$ is bond $3$ of its seven-bond parent $ABACABA$, with indices starting at zero. Its endpoints are $3,4$ and its two $A$ attachments lead to $2,5$. All four sites are interior to the parent, including at $k=K-1$. The normalized dimer hopping has magnitude $f_k\asymp_\rho\rho^{c_k}/m_k$, and the attachment matrix has norm $d_k=O_\rho(\rho^{a_k}/m_k)$. Use
$$
t_k=\rho^{c_k-k}/m_k,\qquad \mathcal I_k=[t_{k+1},t_k],\qquad k_0\le k<K,
$$
where $k_0\ge1$ is sufficiently large and depends only on $\rho$. By the dimer block inverse estimate in O.2.7, detaching the two $A$ bonds changes the resolvent, after multiplication by $t$, by at most $d_k^2/(f_kt)+2d_k/f_k+(d_k/f_k)^2$. The dimer inverse has norm at most $1/f_k$ and the complementary resolvent blocks have norm at most $1/t$. The Schur error at the upper edge is $O_\rho(\rho^{k+3})$ and the second-order attachment error at the lower edge is $O_\rho(\rho^{k-1})$, since
$$
c_k-k-b_{k-1}=k+3,\qquad
2a_k-c_k-(c_{k+1}-(k+1))=k-1.
$$
Also $d_k/f_k=O_\rho(\rho^{2k+2})$. The bounds on the masses, including $m_{k+1}\ge\gamma m_k$, give $t_{k+1}<t_k$ and $\log(t_k/t_{k+1})=O_\rho(k+1)$. [@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient]

Let $Q$ project onto the sites left of the cut and $Q^\perp=I-Q$. Only the two dimer columns can straddle the cut. In the finer grid of the crossed $R^k(C)$ span, the supports at slots $0,2$ reach at most slot $3$, and those at $7,5$ begin at or beyond slot $4$. The remaining inward raw coefficients begin at offset four and have magnitude at most $\rho^{2k+1}$. Disjoint finer supports and the mass bounds give a norm error $O_\rho(\rho^{2k+1})$ when each column is clipped and renormalized on its seed side. At level zero both columns are single sites. After clipping, only the detached dimer contributes to the lifted cross block. The physical complex cross resolvent has rank at most one by the left block equation, whose right-hand side factors through the single cut hopping. Its real part has cross rank at most two, and the clipped comparison has rank one. Write $F_{\mathcal I}=(2/\pi)\int_{\mathcal I}\operatorname{Re}(H-it)^{-1}\,dt$. The pointwise rank bounds turn the integrated operator error into a trace-norm error $O_\rho((k+1)\rho^{k-1})$. Extending the dimer integral to the full positive axis costs a further
$$
O_\rho(f_k/t_k+t_{k+1}/f_k)=O_\rho(\rho^k+\rho^{3k+5}).
$$
The complete dimer integral gives one signed outer product of unit vectors. The errors sum to a constant, with the last band ending at $t_K$. For the isolated tile, level $K$ has only two retained sites. The physical trace estimate below handles the range below $t_K$.

For arbitrary exteriors, compute the physical resolvent signs directly. For physical sites $x<y$ with intervening hoppings $w_j>0$, put $d_J(t)=\det(t+iH_J)$, with empty determinant one. The cofactor formula gives
$$
(H-it)^{-1}_{xy}
 =i(-i)^{y-x}\,
 \frac{d_{<x}(t)\,d_{>y}(t)}{d_{\rm full}(t)}
 \prod_{j=x}^{y-1}w_j .
$$
Here $<x$ and $>y$ denote the contiguous end blocks. The recurrence $d_{[r,q]}=t d_{[r+1,q]}+w_r^2d_{[r+2,q]}$ and the single-site value $t$ give positive determinants for $t>0$. The real part vanishes for even $y-x$ and otherwise has sign $(-1)^{(y-x-1)/2}$. Gauging physical sites and their seed coordinates by $(-1)^{\lfloor x/2\rfloor}$ makes the alternating harmonic columns nonnegative. Then multiplying the left cross rows by $(-1)^x$ makes the physical real cross resolvent entrywise nonnegative. For a dimer seeded at $x,x+\ell$, eliminating its odd span gives hopping sign $(-1)^{(\ell-1)/2}$, which becomes $(-1)^x$ after the site gauges. The left lift has support of the seed’s parity, so the row multiplication makes the outer product positive. Write $\widehat F_{\mathcal I}$ for the cross block of the integral after these transformations, $\widehat Z$ for the corresponding cross block of $\operatorname{sgn}H$, and $u_k,v_k$ for the clipped nonnegative unit columns. Thus
$$
\|\widehat F_{\mathcal I_k}-u_kv_k^*\|_1\le\epsilon_k,
\qquad
\epsilon_k=O_\rho((k+1)\rho^{k-1}),
\qquad
u_k^*\widehat Z v_k\ge 1-\epsilon_k .
$$
The last inequality follows from the entrywise signs, which make the out-of-band integral nonnegative in this pairing as well. [@rem-ch39-p2e-tribonacci-log-entropy-lower]

The same seven-bond grid determines the interscale overlaps. In a refinement from level $k+1$ to $k$, the central slots $3,4$ descend only from the parity-matched coarse seeds $7,0$, respectively. Both offsets are four, with raw coefficient of magnitude $\rho^{2a_k-b_k-c_k}=\rho^{2k+3}$. For an overlap with level $\ell>k$, further raw factors have magnitude at most one and the square root of the mass ratio is $O_\rho(\gamma^{-(\ell-k)/2})$. A coarser column lies in the finer lift range and $V_k^*QV_k$ is diagonal, so projecting multiplies an overlap by the finer column’s mass on that side. Renormalization contributes only a bounded factor. Each side therefore has interscale overlaps $O_\rho(\rho^{2k+3}\gamma^{-(\ell-k)/2})$. Collect the columns $u_k,v_k$ into matrices $U,V$ with $m=K-k_0$ columns. The sum of absolute off-diagonal entries bounds each Gram’s trace-norm distance from identity by $O_\rho(1)$. Increasing the fixed $k_0$ makes this sum less than $1/2$. For the isometric polar factors $U_o,V_o$, the inequality $|\sqrt{x}-1|\le|x-1|$ gives
$$
\|U-U_o\|_1+\|V-V_o\|_1=O_\rho(1).
$$

The even physical chain is invertible and its half-filled projection is $(I-\operatorname{sgn}H)/2$. The left compression $C_I$ obeys $C_I(I-C_I)=ZZ^*/4$, where $Z=Q\operatorname{sgn}(H)Q^\perp$ has the same singular values as $\widehat Z$. Hence $S=\sum_i\varphi(s_i(\widehat Z))$, where
$$
\varphi(s)=h\!\left(\frac{1+\sqrt{1-s^2}}{2}\right),\qquad 0\le s\le1 .
$$
Here $h$ is binary entropy, $\varphi$ with its constant extension to $s>1$ is $1$-Lipschitz, and $\varphi(0)=0$, $\varphi(1)=\log 2$. Since $\|\widehat Z\|\le1$, replacing $U,V$ by $U_o,V_o$ in the sum of diagonal pairings costs $O_\rho(1)$. The Ky Fan inequality gives
$$
\sum_{i=1}^m s_i(\widehat Z)\ge
 \operatorname{Re}\operatorname{Tr}(U_o^*\widehat Z V_o)
 \ge m-O_\rho(1).
$$
The top $m$ singular values have bounded total deficit from one. Thus $S\ge m\log 2-O_\rho(1)$ for arbitrary exteriors. [@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient]

The upper bound also uses the physical integral outside the bands. Above $t_{k_0}$, cross rank two and $\|\operatorname{Re}(H-it)^{-1}\|\le2/t^2$ give a trace-norm cost $O_\rho(1)$. At low frequency take $J=\lfloor K\log\Lambda\rfloor$ and the O.2.6 scales
$$
a_\rho=\frac{2\log(1/\rho)}{(\log\Lambda)^2},\qquad
T_J=e^{-a_\rho J^2},\qquad t_K\le\rho^{2K^2}\le T_J .
$$
At a full-chain energy $\lambda$, the integral below $t_K$ has multiplier of magnitude at most $(2/\pi)\arctan(t_K/|\lambda|)\le T_J/\sqrt{\lambda^2+T_J^2}$. Choose $k_0$ large enough that for $K>k_0$, $J$ meets the threshold of O.2.6. Its full-chain trace estimate gives $O_\rho(1+Ne^{-J})=O_{\rho,B}(1)$. Together with the band errors and the polar estimates, this gives $\|\widehat Z-U_oV_o^*\|_1=O_{\rho,B}(1)$. The comparison has $m$ unit singular values and all others zero. Singular-value variation in trace norm and the Lipschitz bound on $\varphi$ give $S=m\log 2+O_{\rho,B}(1)$. The finitely many $K\le k_0$ are covered by $S\ge0$ and, for the length-restricted case, $S\le(N/2)\log 2$. The isolated $K=0$ tile is a two-site chain with entropy $\log 2$. [@rem-ch39-p2e-tribonacci-log-interval-entropy]

The palindromic prefixes in O.2.7 satisfy $p_{4K-1}=D_{K-1}R^K(C)\operatorname{rev}(D_{K-1})$. The isolated chain has $|R^K(C)|+1$ sites. Trimming $s$ sites from each end of the prefix chain keeps the same central tile for $0\le s\le |D_{K-1}|$, with $|p_{4K-1}|+1-2s$ sites. The letter length weights $(1,\beta-1,\beta^{-1})$ scale by $\Lambda$ under $R$, so $\beta^{-1}\Lambda^K\le |R^K(X)|\le\beta\Lambda^K$. Both families have $\Theta(\Lambda^K)$ sites with constants uniform in the permitted trims. At each fixed start $s$ the trims are available for all sufficiently large $K$, with midpoint coefficient $\log 2/\log\Lambda$. [@rem-ch39-p2e-tribonacci-log-entropy-lower]

In $W=D_jR^j(W)$, the prefix has length $|D_j|<3\Lambda^j$ and the subsequent tiles have length at most $\beta\Lambda^j$. Any interval of at least $7\Lambda^j$ bonds has room to pass the prefix or first partial tile and include one complete level-$j$ tile. Take the largest integer $K$ with $7\Lambda^{K+1}\le N/3-2$. The middle third of every sufficiently long chain then contains a complete level-$(K+1)$ tile, which contains $R^K(C)$. Since $K=\log N/\log\Lambda+O(1)$ and $N=O(\Lambda^K)$, its central cut has entropy $(\log 2/\log\Lambda)\log N+O_\rho(1)$ uniformly over starts. This is a lower bound with the same coefficient for the maximum over cuts. The specified even $B$ prefix midpoints have a strictly smaller coefficient. Their binary entropy average has $b>0$, and binary entropy attains $\log 2$ only at argument $1/2$. These midpoints eventually fail to maximize. Appendix O.2.8 gives the matching upper coefficient with an additive error bounded in terms of the hopping ratio. [@rem-ch39-p2e-tribonacci-maximal-entropy-coefficient] The typical midpoint coefficient is determined in [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]. [@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient] [@prob-ch39-p2e-fractal-horizon]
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

For each $s$ the union of the selected half-lengths has natural density zero. The count up to $x$ is at most the sum of $2^K$ over $K\le \log x/\log\Lambda+O(1)$, which is $O(x^{\log 2/\log\Lambda})$ with $\Lambda>2$. These lengths refute divergence through all even lengths at every start. The density-one divergence in Appendix O.2.6 still holds, and the logarithmic midpoint lower subsequence above gives unbounded entropy at the same start. The logarithmic order at typical half-lengths is established below. [@rem-ch39-p2e-tribonacci-typical-midpoint-order]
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

This classifies the prescribed even sizes at $s=0$, indexed by the substitution count $j$. The odd indices give a bounded subsequence and the even indices give a logarithmically growing subsequence. At typical physical half-lengths, logarithmic growth holds outside a power-saving exceptional set. [@rem-ch39-p2e-tribonacci-typical-midpoint-order] The two even residue classes have the common logarithmic coefficient computed below. [@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient] The unscaled entropy in each odd class has two subsequential limits differing by $\log 2$. [@rem-ch39-p2e-tribonacci-odd-prefix-entropy-limits] [@prob-ch39-p2e-fractal-horizon]
:::

::: {.remark #rem-ch39-p2e-tribonacci-typical-midpoint-order title="Actual Midpoint Entropy Has Logarithmic Order at Typical Half-Lengths"}
**Manual derivation.** Fix $0<\rho<1$. Let $E_s(n)$ be the entropy of the left half of the actual half-filled open chain on $2n$ sites starting at $s$, with hoppings $(\rho^2,\rho,1)$ and natural logarithms. There are $c_\rho,C_\rho>0$ and an integer $M_\rho$ such that every integer $M\ge M_\rho$ satisfies

$$
\sup_{s\ge0}\#\{\,M\le n<2M:E_s(n)<c_\rho\log n\,\}
\le C_\rho M^{1-\eta},
\qquad
\eta=\frac{-\log(1-63p/64)-(p/64)\log 64}{2\log\Lambda}>0,
\qquad p=\frac1{131},\quad \Lambda=\beta^4 .
$$

Here $s,n$ are integers and $\beta$ is the Tribonacci root. The uniform interval upper bound gives $E_s(n)=\Theta_\rho(\log n)$ outside the counted exceptions. For any fixed sufficiently large $n$, in every block of $L\ge n$ consecutive starts, at most $C_\rho L n^{-\eta}$ starts have midpoint entropy below $c_\rho\log n$. [@rem-ch39-p2e-tribonacci-half-filled-interval] [@rem-ch39-p2e-tribonacci-log-interval-entropy]

**Frequency bands at one physical cut.** Use the tiling $W=D_KR^K(W)$, where $D_K=R(C)R^2(C)\cdots R^K(C)$, and write $\ell_j(X)=|R^j(X)|$. Fix a physical bond cut in a complete tile $R^K(X)$ contained in the chain. Record a hit at level $k$, with $1\le k<K$, if the cut lies in a $C$ child $R^k(C)$ of $R^{k+1}(Y)$ and also in the central child $R^{k-1}(C)$ of that $C$ tile. Every such $C$ is flanked by $A$ on each side in $R(Y)$, and the four sites of the three coarse bonds are strictly inside that image. [@rem-ch39-p2e-tribonacci-log-entropy-lower]

Eliminate sites inside the complete level-$K$ tile, retaining both tile endpoints and all exterior sites. The pivots at each step are the same local odd-span eliminations for all three tile types. Let $H$ be the actual chain matrix, $D$ the block on all eliminated sites, $L_k$ the zero-energy lift, $V=L_k(L_k^*L_k)^{-1/2}$ its normalization, and $T$ the Schur matrix normalized by the same factors. The hopping exponents and squared lift-column norm bounds from the preceding derivations give

$$
\begin{gathered}
c_k=2k^2+4k,\qquad b_k=c_k+2k+1,\qquad a_k=b_k+1,\qquad
\gamma=1+2\rho^2,\\
\gamma^k\le m_k\le M_k\le B_\rho\gamma^k,\qquad
\|D^{-1}\|=O_\rho(m_k\rho^{-b_{k-1}}),\\
t\|(H-it)^{-1}-V(T-it)^{-1}V^*\|=O(t\|D^{-1}\|)
\qquad (t\|D^{-1}\|\le 1/2).
\end{gathered}
$$

For a hit, write $w_k$ for the signed normalized $C$ hopping and $f_k=|w_k|$. The two dimer sites and their outer neighbors are interior junctions, with squared lift-column norms in $[m_k,M_k]$. Thus $f_k\asymp_\rho\rho^{c_k}/m_k$ and the two adjacent normalized $A$ hoppings have magnitude $O_\rho(\rho^{a_k}/m_k)$. Delete just these two $A$ edges from $T$ to obtain $T_0$. The selected $C$ bond becomes an isolated dimer and the exterior is identical in the two matrices. Both matrices are self-adjoint, so their resolvents at $it$ have norm at most $1/t$. The resolvent identity gives

$$
t\|(T-it)^{-1}-(T_0-it)^{-1}\|\le\frac{\|T-T_0\|}{t}.
$$

On the band $\mathcal B_k=[f_k,2f_k]$, the right side is $O_\rho(\rho^{a_k-c_k})=O_\rho(\rho^{2k+2})$ and the lift comparison has $t\|D^{-1}\|=O_\rho(\rho^{c_k-b_{k-1}})=O_\rho(\rho^{2k+3})$. For sufficiently large $k$, comparison of the actual resolvent with $V(T_0-it)^{-1}V^*$ therefore costs $O_\rho(\rho^{2k+2})$ in integrated operator norm on the band. These bounds allow actual exteriors of arbitrary length. [@rem-ch39-p2e-tribonacci-bounded-midpoints]

**Probes on opposite sides.** Both flanks of the central child are $R^{k-1}(ABA)$, of length $2\ell_{k-1}(A)+\ell_{k-1}(B)$. Looking inward from either end of $R^k(C)$, the level-$(k-1)$ lift column reaches only into the first $R^{k-1}(A)$ span. Each of these two columns therefore stays wholly on the side of its seed, including cuts at the first and last bonds of the central child. Normalize these columns to obtain physical unit vectors $l_k,r_k$. If their seeds are $u,v$, each finer column enters the corresponding level-$k$ column with coefficient one. Because the finer column supports are disjoint,

$$
V^*l_k=\alpha_k e_u,\qquad V^*r_k=\zeta_k e_v,\qquad
\alpha_k,\zeta_k\ge\sqrt{\mu_\rho},\qquad
\mu_\rho=(2B_\rho\gamma)^{-1}.
$$

For example, $\alpha_k=\|L_{k-1}e_u\|/\|L_ke_u\|$, with square at least $m_{k-1}/(2M_k)$. The isolated dimer has real cross-bond resolvent entry $w_k/(f_k^2+t^2)$, so its integrated probe pairing has magnitude at least $\mu_\rho(\arctan 2-\pi/4)$. Choose an integer $k_0\ge4$, depending only on $\rho$, large enough that for every $k\ge k_0$ the integrated error is at most half this constant. Increase $k_0$ so the bands for distinct hit levels are disjoint. This follows from $f_k\asymp_\rho\rho^{c_k}/\gamma^k$ and $c_{k+1}-c_k=4k+6$, uniformly over the hit locations. Let $b_\rho=\frac12\mu_\rho(\arctan 2-\pi/4)>0$ be the lower bound for the magnitude of the actual integrated probe pairing. [@rem-ch39-p2e-tribonacci-log-entropy-lower]

All hits use the same physical cut. For physical sites $x<y$, the actual real resolvent entry vanishes at even distance and has sign $(-1)^{(y-x-1)/2}$ at odd distance, by the cofactor formula for $t>0$. On their supports, the probes have signs $(-1)^{(x-u)/2}$ and $(-1)^{(y-v)/2}$ by the alternating zero-energy ratios for positive hoppings. Since $v-u$ is odd, every nonzero summand in the physical probe pairing has the same sign $(-1)^{(v-u-1)/2}$. The probe contributions within a band thus add in magnitude. Across bands, use the sign property entry by entry in the physical coordinates. Let $Q$ project onto the left of the cut, $Q^\perp=1-Q$, and $P_-$ be the actual negative-energy projection. If $Z$ is the number of counted hits, the sign integral and the half-filled entropy inequality give

$$
S\ge 2\|QP_-Q^\perp\|_{\mathrm{HS}}^2
\ge \frac{2}{\pi^2}\sum_{\mathcal B_k}
 \left\|\int_{\mathcal B_k} Q\,\operatorname{Re}(H-it)^{-1}Q^\perp\,dt\right\|_{\mathrm{HS}}^2
\ge A_\rho Z,\qquad A_\rho=\frac{2b_\rho^2}{\pi^2}.
$$

The second inequality holds entry by entry because the bands are disjoint and the integrands have fixed signs. The last inequality uses the two unit probes for each band. [@rem-ch39-p2e-tribonacci-log-entropy-lower]

**Counting pairs of address steps by bond length.** Sample a physical bond uniformly from a complete level-$K$ tile. Descend from the top, revealing two address steps at a time. A hit selects any $C$ child and then its central $C$ child. Conditional on the full prefix already revealed, the bond remains uniform in the current tile. If that tile is $R^{k+1}(Y)$, put $j=k-1$. For parent types $A,B,C$, respectively, the numbers of hit bonds are $2\ell_j(C),2\ell_j(C),\ell_j(C)$.

Let $J$ be the row matrix of letter counts and $\boldsymbol{1}=(1,1,1)^{\mathsf T}$. The column of the three level-$j$ lengths is $J^j\boldsymbol{1}$. Each of the first two rows is bounded entry by entry by twice the third, so $\ell_{j+2}(A),\ell_{j+2}(B)\le2\ell_{j+2}(C)$. For the third row, use the entrywise inequality

$$
J=\begin{pmatrix}7&4&2\\6&3&2\\4&2&1\end{pmatrix},\qquad
(J^3)_{C,*}=(504,274,149),\qquad
(J^5)_{C,*}=(66012,35890,19513)\le131(J^3)_{C,*}.
$$

Multiplying on the right by $J^{j-3}\boldsymbol{1}$ gives $\ell_{j+2}(C)\le131\ell_j(C)$ for $j\ge3$. Each trial therefore has hit probability at least $p=1/131$ conditional on any previously revealed prefix.

From level $K$, count at $k=K-1,K-3,\ldots$, stopping when the next term would be smaller than $k_0$. For $K\ge k_0$ this gives $m=\lfloor(K-k_0+1)/2\rfloor$ trials. A hit multiplies $64^{-Z}$ by $1/64$, so successive conditional expectations give $\mathbb E(64^{-Z})\le(1-63p/64)^m$. With $\kappa=2\eta\log\Lambda$, Markov's inequality gives

$$
\mathbb P\{Z<\lceil pm/64\rceil\}
\le 64^{pm/64}(1-63p/64)^m=e^{-\kappa m},
\qquad
\kappa\ge\frac{p}{64}(63-\log 64)>0 .
$$

This bounds the fraction of physical bonds in a complete tile that fall short of the integer threshold. For integer $Z$, the event in the bound is exactly $Z<pm/64$.

**From tile counts to actual midpoints.** For sufficiently large $M$, take $K=\lfloor\log_\Lambda((M-1)/4)\rfloor$. The letter-weight comparison for the bounded subsequence gives $\ell_K(X)\le\beta\Lambda^K<2\Lambda^K$. Since $\beta<2$ and $\Lambda>3$, summing $\ell_j(C)$ gives $|D_K|<3\Lambda^K$. For $M\le n<2M$, the actual midpoint bond $b=s+n-1$ is therefore past $D_K$ and has $n-1$ bonds available to either side within the chain. Its complete level-$K$ tile is at most $(M-1)/2$ bonds long, so the tile and both its endpoints lie within that chain.

These midpoint bonds form one consecutive interval of $M$ indices. Charge every intersecting level-$K$ tile at full length, including the two tiles that may meet only part of the interval. Their total length is at most $M+2\max_X\ell_K(X)\le2M$, so at most $2M e^{-\kappa m}=O_\rho(M^{1-\eta})$ midpoints fall short of the hit threshold. Here $m=\log M/(2\log\Lambda)+O_\rho(1)$, so rounding affects only the counting constant. In particular, when $\log_\Lambda M\ge2(k_0+1+\log_\Lambda 8)$ and $M\ge2$, we have $m\ge\log M/(4\log\Lambda)$. Reaching $\lceil pm/64\rceil$ hits then gives $E_s(n)\ge c_\rho\log n$ with $c_\rho=A_\rho p/(512\log\Lambda)$, using $\log n\le2\log M$.

For fixed $n$, set $M=n$. Any $L\ge n$ consecutive starts also give $L$ consecutive midpoint bonds. The same containment holds for each bond and the total length of the intersecting complete tiles is at most $L+2\max_X\ell_K(X)\le2L$. This gives $O_\rho(Ln^{-\eta})$ exceptions. Summing over dyadic half-length intervals also gives

$$
\sup_{s\ge0}\#\{\,1\le n\le x:E_s(n)<c_\rho\log n\,\}=O_\rho(x^{1-\eta}).
$$

At each start, the logarithmic order thus holds on a set of natural density one, and the exceptional fraction tends to zero uniformly over starts. In the tiles used to construct the bounded subsequences, the addresses that choose $A$ child $4$ or $8$ at every level contain no such hits. The bounded subsequences persist at every start. For each fixed hopping ratio, $E_s(n)/\log n$ converges in density to a single constant, uniformly in the starting site. [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient] [@rem-ch39-p2e-tribonacci-bounded-midpoints]
:::

::: {.remark #rem-ch39-p2e-tribonacci-prefix-entropy-coefficient title="The Logarithmic Midpoint Entropy Coefficient of the Prescribed Tribonacci Prefixes"}
**Manual derivation.** Fix $0<\rho<1$. Take the actual half-filled open chain starting at $s=0$, with hopping magnitudes $(\rho^2,\rho,1)$ and even site count $N_j=2\lfloor|\sigma^j(A)|/2\rfloor$. Let $S_j$ be its entropy across the physical midpoint and let $h(p)=-p\log p-(1-p)\log(1-p)$, with $0\log 0=0$. All logarithms are natural. Write $\Lambda=\beta^4$, with $\beta^3=\beta^2+\beta+1$, $\beta>1$, and set

$$
\gamma=1+2\rho^2,\qquad q=\gamma^{-1/2},\qquad
\alpha=\rho q,\qquad a=\frac{1+q}{2},\qquad b=\alpha a,\qquad
d=\sqrt{1-4b^2}.
$$

For $j=4(K+1)+r$, $r\in\{0,2\}$, both limits are

$$
\lim_{K\to\infty}\frac{S_j}{\log N_j}
=\frac{1}{2\pi\log\Lambda}\int_0^{2\pi} h\!\left(\tfrac12+b\cos\theta\right)\,d\theta
=\frac{\log(4/(1+d))-1+d}{\log\Lambda}.
$$

The proof keeps $\rho$ fixed and gives $S_j=K(2\pi)^{-1}\int_0^{2\pi}h(\tfrac12+b\cos\theta)\,d\theta+o_\rho(K)$.

**Location of the finite-chain cut.** The substitution is $\sigma(A)=AB,\ \sigma(B)=AC,\ \sigma(C)=A$, with fixed word $W$ starting at $A$. Use $R(A)=ABACABABACABA,\ R(B)=ABACABACABA,\ R(C)=ABACABA$. With $P=R(C)$, one checks $\sigma^4(X)P=PR(X)$ on the three letters, so $W=P R(P)\cdots R^{K-1}(P)R^K(W)$. The midpoint address in the selected $R^K(B)$ tile repeats child $9$ for $r=0$ and child $1$ for $r=2$, with indices starting at zero. To verify the address, let $M$ have rows $(7,4,2),(6,3,2),(4,2,1)$, put $\ell_h=M^h(1,1,1)^{\mathsf T}$, and let $e_C=(0,0,1)$. The rows $v,u,w$ counting $\sigma^r(A)$, the prefix of $W$ before the selected $B$, and the prefix of $R(B)$ before the selected child are $((1,0,0),(3,1,1),(5,2,2))$ and $((2,1,1),(12,6,3),(1,0,0))$, respectively. The bond index is $x_K=\sum_{h=1}^K e_C\ell_h+u\ell_K+\sum_{h=0}^{K-1}w\ell_h$. Both rows satisfy $vM(M-I)=2(e_CM+u(M-I)+w)$, so $vM\ell_K-2x_K$ is constant in $K$, equal to $3$ and $2$, respectively. This gives $x_K=N_j/2-1$. The tile begins at $p_K=\sum_{h=1}^K e_C\ell_h+u\ell_K$. Since $u$ dominates the unit row for $B$, its last site is at most $2p_K\le N_j-2$. Positive letter weights $(1,\beta-1,\beta^{-1})$ multiply by $\Lambda$ under $R$. Thus $N_j\asymp\Lambda^K$ and $\log N_j=K\log\Lambda+O(1)$. [@rem-ch39-p2e-tribonacci-prefix-midpoint-parity]

Reflect the entire finite chain in the child-$9$ case. The tile images are palindromes, and reflection exchanges the two halves and preserves the singular values across the cut. In this orientation the address always repeats child $1$. For $k\le K-2$ the crossed level-$(k+1)$ $B$ tile follows an $A$ tile in the same $R^{k+2}(B)$ parent. At level $k$ the suffix and prefix at this junction are $\mathrm{ACABA}\mid\mathrm{ABACA}$. Deleting the two $A$ attachments of each flanking $C$ dimer leaves the bonds $BAAB$ on sites $-2,-1,0,1,2$ around that junction, with the cut in the span between $1$ and $2$. The attachments and their endpoints lie strictly inside the selected tile.

**Zero-energy lifts and the five-site resolvent.** At level $k$ keep all sites outside the selected tile, its endpoints, and the junctions of its $R^k(X)$ spans. Write $L_k$ for the map that extends values at these sites by the zero-energy equations inside the spans. In a span with odd length and hoppings $u_i$, the lift from its left endpoint has coefficients obtained from $v_{2i+2}=-u_{2i}v_{2i}/u_{2i+1}$, with all odd coordinates zero. The signed hopping after elimination has magnitude given by the product of the even-indexed magnitudes divided by the product of the odd-indexed ones. Thus the hopping exponents at level $k$ are

$$
c_k=2k^2+4k,\qquad b_k=c_k+2k+1,\qquad a_k=b_k+1
$$

for $C,B,A$, respectively. Indeed the alternating counts in the three images give the recurrence $(7a_k-4b_k-2c_k,\,6a_k-3b_k-2c_k,\,4a_k-2b_k-c_k)$ from the initial $(2,1,0)$. At each step the removed pivot inside an image is an even path. Its parity block is bidiagonal, with diagonal magnitudes at least $\rho^{b_k}$ and shift norm at most $\rho^{a_k}$. Its inverse norm is at most $\rho^{-b_k}/(1-\rho)$.

The lift columns have disjoint supports. Adjacent seeds have opposite parity, and each column extends only into its incident spans. The squared norm at an interior junction of types $U,V$ is $g_k(U,V)=1+h_k(U)+h_k(V)$, where $h_k(X)$ is the interior mass of the lift from either end of $R^k(X)$. Endpoint masses lie between $m_k/2$ and $M_k$, where $m_k=\min g_k,\ M_k=\max g_k$ over the nine pairs. In a single refinement from level $k+1$ to $k$, the unnormalized coefficients at the seed and offsets $\pm2$ have magnitudes $1,\rho,\rho$. The next pair within either incident image is $AC$, so every remaining nonzero coefficient has magnitude at most $\rho^{2k+3}$. There are at most ten such coefficients. Disjointness gives

$$
g_{k+1}(U,V)=g_k(A,A)+2\rho^2g_k(A,B)+r_k(U,V),
\qquad 0\le r_k(U,V)\le 10\rho^{4k+6}M_k .
$$

Consequently $\gamma^k\le m_k\le M_k\le C_\rho\gamma^k$ by the convergent product of $1+10\rho^{4k+6}/\gamma$. The spread of $g_k$ is at most $10\rho^{4k+2}M_{k-1}$ for $k\ge1$. In particular $M_k/m_k=1+O_\rho(\rho^{4k+2})$, and $g_{k+1}(U,V)/g_k(U',V')=\gamma+O_\rho(\rho^{4k+2})$.

Let $D_{\rm el}$ be the block on sites eliminated up to level $k$, and write the physical matrix $H$ in removed–retained order as $\bigl(\begin{smallmatrix}D_{\rm el}&E\\E^*&A_0\end{smallmatrix}\bigr)$. Its removed-block pivots are exactly the successive internal pivots above. Applying the block inverse formula at zero writes $D_{\rm el}^{-1}$ as the sum of the pivot inverses conjugated by the earlier lift columns restricted to the removed rows. Each conjugating map at level $\ell$ has squared norm at most $M_\ell$. Thus $\|D_{\rm el}^{-1}\|\le (1-\rho)^{-1}\sum_{\ell<k}M_\ell\rho^{-b_\ell}=O_\rho(m_k\rho^{-b_{k-1}})$. The exterior hoppings are retained in the Schur complement. Since the removed part of $L_k$ is $-D_{\rm el}^{-1}E$, its Gram matrix is $L_k^*L_k=I+E^*D_{\rm el}^{-2}E$. Set $V_k=L_k(L_k^*L_k)^{-1/2}$ and $T=(L_k^*L_k)^{-1/2}(A_0-E^*D_{\rm el}^{-1}E)(L_k^*L_k)^{-1/2}$. The normalized Schur matrix at $z=it$ is $T-z-z^2F^*(D_{\rm el}-z)^{-1}F$, with $F=D_{\rm el}^{-1}E(L_k^*L_k)^{-1/2}$ and $\|F\|\le1$. This follows by expanding $(D_{\rm el}-z)^{-1}$ through its linear term. Each frequency-dependent normalized lift differs from $V_k$ by at most $t\|D_{\rm el}^{-1}\|$. Since $\|(T-it)^{-1}\|\le1/t$, the resolvent identity bounds the difference of the two retained inverses by $2\|D_{\rm el}^{-1}\|$ when $t\|D_{\rm el}^{-1}\|\le1/2$. The direct removed-block inverse has norm at most $\|D_{\rm el}^{-1}\|$. Combining these bounds in the block inverse gives

$$
t\|(H-it)^{-1}-V_k(T-it)^{-1}V_k^*\|=O(t\|D_{\rm el}^{-1}\|).
$$

[@rem-ch39-p2e-tribonacci-log-entropy-lower] [@rem-ch39-p2e-tribonacci-bounded-midpoints]

For one $C$ dimer let $f\asymp_\rho \rho^{c_k}/m_k$ be its normalized hopping magnitude and $D_A=O_\rho(\rho^{a_k}/m_k)$ bound its two attachments. Their coupling matrix $E_C$ has norm at most $D_A$, as the two attachments meet distinct exterior coordinates of that dimer. The isolated dimer inverse $B_C$ at $it$ has norm at most $1/f$. If $Y,Y_0$ are the complementary resolvent blocks with and without the attachments, then $Y-Y_0=Y_0E_CB_C E_C^*Y$. The mixed blocks have norms at most $D_A/(ft)$, and the change to the dimer block has norm at most $D_A^2/(f^2t)$, since $\|Y\|,\|Y_0\|\le1/t$. The resolvent error multiplied by $t$ is at most $D_A^2/(ft)+2D_A/f+(D_A/f)^2$. Use this twice to detach the flanking dimers. Only the columns at the two ends of the crossed span can straddle the physical cut, and both lie in the isolated five-site component. Hence that component supplies the entire lifted cross block after the detachment.

Use $t_k=\rho^{c_k-k}/m_k$, $f_k=\rho^{b_k}/m_k$, and bands $\mathcal I_k=[t_{k+1},t_k]$ for $k_0\le k\le K-2$, with $k_0(\rho)$ fixed sufficiently large. The identities

$$
c_k-k-b_{k-1}=k+3,\quad a_k-c_k=2k+2,\quad
2a_k-c_k-(c_{k+1}-(k+1))=k-1
$$

bound the scaled Schur and detachment errors by $O_\rho(\rho^{k-1})$. The physical complex cross resolvent has rank at most one. In the block equation for its left rows and right columns, multiplication by $H_L-it$ gives the product of the rank-one cut hopping with the right-right resolvent block, up to a minus sign. Here $H_L$ is the physical matrix restricted to the left half. Its real part has cross rank at most two, and the lifted five-site comparison has cross rank at most five. The real cross-block difference therefore has integrated trace norm $O_\rho((k+1)\rho^{k-1})$, using $\log(t_k/t_{k+1})=O_\rho(k+1)$.

For the static five-site sign, gauge a physical site $x$ by $(-1)^{\lfloor x/2\rfloor}$, using the same sign on its seed coordinate. The raw harmonic coefficients become nonnegative. An odd span of length $\ell$ starting at $x$ has ungauged hopping sign $(-1)^{(\ell-1)/2}$ by direct elimination of its positive physical hoppings. Multiplying by the two endpoint gauges changes it to $(-1)^x$. Let $\epsilon_k$ be this sign at the first bond of the core, equivalently the parity sign at its center. The finer center is the coarser site $+1$, so $\epsilon_{k+1}=-\epsilon_k$. Set $g=g_k(A,B)$, $g_0=g_k(A,A)$, and $u_k=\rho\sqrt{g/g_0}$. All core junctions other than the center have squared norm $g$. The exact core $J_k$ has bonds $\epsilon_k(\rho^{b_k}/g)(1,-u_k,u_k,-1)$. Its two positive and two negative energies have magnitudes $\rho^{b_k}/g$ and $(\rho^{b_k}/g)\sqrt{1+2u_k^2}$. To see this, in even-slot rows $(-2,0,2)$ and odd-slot columns $(-1,1)$ the bond block after rescaling is

$$
F(u)=\begin{pmatrix}1&0\\-u&u\\0&-1\end{pmatrix}.
$$

The eigenvectors $(1,1)$ and $(1,-1)$ of $F(u)^*F(u)$ have eigenvalues $1$ and $1+2u^2$. The remaining core eigenvalue is zero and its real resolvent is zero there. The sign matrix has the polar block $F(u)(F(u)^*F(u))^{-1/2}$. Since $u_k=\rho+O_\rho(\rho^{4k+2})$, this explicit block differs by $O_\rho(\rho^{4k+2})$ from its value at $\rho$. Denote the limiting sign by $U_0$. With $\eta=(1-q)/2$, its even-by-odd block is

$$
\begin{pmatrix}a&\eta\\-\alpha&\alpha\\-\eta&-a\end{pmatrix}.
$$

The odd-by-even block is its adjoint, the parity-diagonal blocks vanish, and its unit kernel vector is $\zeta=(\alpha,0,q,0,\alpha)^{\mathsf T}$.

Each core's four nonzero energies are comparable to $f_k$. Extending its real resolvent integral from $\mathcal I_k$ to all positive $t$ costs $O_\rho(t_{k+1}/f_k+f_k/t_k)=O_\rho(\rho^{k+4}+\rho^{3k+1})$ in trace norm, by integrating $|\lambda|/(\lambda^2+t^2)$ on the two tails. For the full physical resolvent above $t_{k_0}$, the rank-two bound and $\|H(H^2+t^2)^{-1}\|\le2/t^2$ give a finite uniform cost. Below $t_{K-1}$, use the O.2.6 trace estimate at $J=\lfloor(K-1)\log\Lambda\rfloor$. With $T_J=\exp[-2\log(1/\rho)J^2/(\log\Lambda)^2]$, one has $t_{K-1}\le\rho^{2(K-1)^2}\le T_J$. The absolute arctangent multiplier $(2/\pi)\arctan(t_{K-1}/|\lambda|)$ is bounded by $T_J/\sqrt{\lambda^2+T_J^2}$, using $(2/\pi)\theta\le\sin\theta$ for $0\le\theta\le\pi/2$. Its trace is $O_\rho(1+N_je^{-J})=O_\rho(1)$ on the full actual chain by the O.2.6 estimate. Reflection preserves this trace. [@rem-ch39-p2e-tribonacci-log-interval-entropy]

Let $Q$ be the projection on the oriented physical left half, $Q^\perp=I-Q$, and $W_k$ the five core columns of $V_k$ in the chosen gauge. The preceding summable estimates and the spectral sign integral give

$$
Z=Q\operatorname{sgn}(H)Q^\perp,\qquad
\left\|Z-\sum_{k=k_0}^{K-2}\epsilon_k QW_k U_0W_k^*Q^\perp\right\|_1
=O_\rho(1),
\qquad
\operatorname{sgn}(H)=\frac{2}{\pi}\int_0^\infty H(H^2+t^2)^{-1}\,dt .
$$

The rank bounds used in the integral are pointwise in $t$. The resulting physical cross block can have many more singular values than the comparison sum.

**Overlap of the physical lift columns.** Let $e_i$ denote core coordinate $i\in\{-2,-1,0,1,2\}$. The normalized single-refinement coefficients for an interior column are $\alpha,q,\alpha$ at offsets $-2,0,2$, with errors $O_\rho(\rho^{4k+2})$ for the transition from $k+1$ to $k$. This follows by multiplying each raw coefficient by the square root of the finer-to-coarser mass ratio. Its other coefficients have total norm $O_\rho(\rho^{2k+3})$. The exact matrix $D_k=W_k^*QW_k$ is diagonal. The three columns before the left end of the crossed span lie wholly on the left. In the crossed $R^k(B)$ span, the finer grid runs from $0$ to $11$ with the cut in child $1$. From the right end the dominant inward coordinates $11,9$ and their finer supports stay right, so the right seed's left mass is $O_\rho(\rho^{4k+2})$. From the left end the seed and its outward offset-two column stay left. Its inward offset-two column is the finer right seed, whose right mass is $1-O_\rho(\rho^{4(k-1)+2})$ by the same right-end estimate at level $k-1$. The other contributions are bounded by squared tails because the finer columns are disjoint. This proves

$$
D_k=D+O_\rho(\rho^{4k-2}),\qquad D=\operatorname{diag}(1,1,1,1-\alpha^2,0).
$$


In the fine grid at level $k$, the center of $W_k$ is the coarser site $+1$ of $W_{k+1}$. The nearest other coarser seeds lie $13$ fine bonds to its left and $11$ to its right, the lengths of $R(A)$ and $R(B)$. Thus the only leading overlap with the five fine slots is the triple $\zeta$ from this coarser $+1$. The fine slots $-1,+1$ lie at offsets $12,10$ from their respective same-parity coarser endpoints. Their raw coefficients are exactly $\rho^{4k+8}$ and $\rho^{4k+7}$ in this gauge. The first offset uses four $AB$ and two $AC$ pairs in $R(A)$, and the second uses three $AB$ and two $AC$ pairs from the right of $R(B)$. These coefficients are nonzero. The fine odd slots belong to the nonzero sector of its five-site sign, and the coarser even slot $0$ has a nonzero component in the coarser nonzero sector because the coarser null vector has nonzero outer coordinates. Thus the two exact nonzero sectors are already nonorthogonal where the slot $-1$ overlaps the coarser slot $0$. In the following refinement the intervening $+1$ slot is at offset $1$ from the left seed of the next parent $R(B)$, and therefore at offset $10$ from its same-parity right seed. A path across two refinement steps from a fine core slot either takes a small coefficient in the first step or takes that offset-$10$ coefficient in the second.

The ranges of the full lifts are nested by uniqueness of the interpolation equations. The support of a finer column belongs to at most one coarser column in each refinement. Consequently an overlap entry across several refinements is a single product of raw coefficients of magnitude at most one, times the square root of the fine-to-coarse squared mass ratio. Since the starting and ending core junctions are interior, the latter is $O_\rho(\gamma^{-(\ell-k)/2})$. Together these observations give

$$
W_k^*W_{k+1}=\zeta e_1^*+O_\rho(\rho^{2k+3}),\qquad
\|W_k^*W_\ell\|\le C_\rho \rho^{2k+3}\gamma^{-(\ell-k)/2}\quad(\ell\ge k+2).
$$

For every $\ell>k$, $W_k^*QW_\ell=D_k W_k^*W_\ell$ exactly. In fact $W_\ell$ expands in the full level-$k$ isometry, and $Q$ preserves disjointness of its column supports. The identity with $Q^\perp$ uses $I-D_k$. These identities retain the overlaps before any spectral limit.

**Periodic matrix and entropy.** Concatenate $L=[QW_k]_k$, $R_0=[\epsilon_k Q^\perp W_k]_k$, and let $\mathcal U$ be block diagonal with $U_0$ on each of the $m=K-1-k_0$ blocks. The sign comparison is $\widetilde Z=L\mathcal U R_0^*$. The two Grams $L^*L$ and $R_0^*R_0$ are within $O_\rho(1)$ in trace norm of their finite Toeplitz sections. The diagonal and first off-diagonal errors sum by the exponential estimates. At greater lags the sum of block trace norms is bounded by $C_\rho\sum_k\rho^{2k+3}\sum_{d'\ge2}\gamma^{-d'/2}$. The comparison also gives uniform operator norms, since the sections have bounded block row sums and the errors have bounded trace norm.

Take $z=e^{i\theta}$, with $z$ marking the block from row $k$ to column $k+1$. The two symbols are

$$
G_L(z)=D+z(\alpha e_{-2}+qe_0)e_1^*+\bar z e_1(\alpha e_{-2}+qe_0)^*,
\qquad
G_R(z)=vv^*,\qquad v=e_2-\alpha\bar z e_1 .
$$

The minus on the right comes from $\epsilon_k\epsilon_{k+1}=-1$. The left symbol is positive semidefinite since $\alpha^2+q^2=1-\alpha^2$, which is its $+1$ diagonal entry and the squared norm of the vector coupling to that entry. The right symbol is positive semidefinite by its factorization. Replacing the two finite sections by their block circulants costs only the two corner blocks in each Gram, a uniformly bounded trace-norm change. The circulants diagonalize by the Fourier modes $z^k$ with $z^m=1$, with symbols as displayed.

For any two positive Grams $A,B$, the squared singular values of $A^{1/2}\mathcal U B^{1/2}$ have $p$-th power sum $\operatorname{Tr}[(\mathcal U A\mathcal U B)^p]$ for integer $p\ge1$, by cyclicity. For the true Grams these are the moments of $\widetilde Z^*\widetilde Z$ by the polar decompositions of $L,R_0$, with zeros inserted as needed. Replacing either Gram by its circulant changes each fixed power trace by $O_{\rho,p}(1)$. Indeed, telescope the products with one Gram difference in each term, and use its trace norm times the product of the bounded operator norms of the remaining factors.

The circulants reduce to one scalar branch per frequency because $G_R=vv^*$. To compute it, use

$$
U_0e_2=-\eta e_{-1}-ae_1,\qquad U_0e_1=\eta e_{-2}+\alpha e_0-ae_2.
$$

The diagonal contribution to $(U_0v)^*G_L(U_0v)$ is $\eta^2+(1-\alpha^2)a^2+\alpha^2(\eta^2+\alpha^2)=1-2b^2$, using $\eta^2+\alpha^2=1-a^2$. If $l=\alpha e_{-2}+qe_0$, then $l^*U_0v=-\alpha\bar z\,\alpha(\eta+q)=-\alpha b\bar z$, while $e_1^*U_0v=-a$. Hence the two off-diagonal terms are $b^2(z^2+\bar z^2)$. Equivalently, on $m$ scalar frequency coordinates the squared sign-cross matrix is Fourier equivalent to $(1-2b^2)I+b^2(T_m^2+(T_m^*)^2)$, where $T_m$ is the cyclic shift. Its eigenvalues are

$$
y(\theta)=1-2b^2+2b^2\cos(2\theta)=1-4b^2\sin^2\theta .
$$


The even physical chain is invertible because in parity order the off-diagonal block is square bidiagonal with nonzero diagonal. Its negative-energy projection is $P_-=(I-\operatorname{sgn}H)/2$, so the occupied cross block is $X=QP_-Q^\perp=-Z/2$. For $C=QP_-Q$ on the left, $C(I-C)=XX^*$, and its entropy is $\operatorname{Tr}h(C)$. Define

$$
\varphi(s)=h\!\left(\frac{1+\sqrt{1-s^2}}{2}\right),\qquad 0\le s\le1 ,
$$

extended constantly to $s>1$. The physical entropy is the sum of $\varphi$ on the singular values of $Z$, with $\varphi(0)=0$. For $u=\sqrt{1-s^2}$, the derivative is $s\,\operatorname{atanh}(u)/u\le1$, because $\operatorname{atanh}(u)\le u/\sqrt{1-u^2}$. The bound follows by integrating the derivative of $u/\sqrt{1-u^2}-\operatorname{atanh}(u)$ from zero and extends to both endpoints by continuity. The singular-value trace-norm inequality $\sum_i |s_i(A)-s_i(B)|\le\|A-B\|_1$ now gives an $O_\rho(1)$ physical-to-model entropy error independent of $N_j$.

For the model, approximate the continuous function $y\mapsto\varphi(\sqrt y)$ uniformly by polynomials with zero constant term on a fixed compact interval containing all squared singular values of the model and the circulants. One obtains such polynomials by subtracting their value at zero from ordinary uniform approximants. There are at most $5m$ nonzero model singular values. At any fixed approximation error $\varepsilon$, the polynomial trace comparison costs $O_{\rho,\varepsilon}(1)$, and the uniform approximation costs at most $10m\varepsilon$ in comparing the sums. Taking $K\to\infty$ and then $\varepsilon\to0$ gives an $o_\rho(K)$ comparison. The Fourier sum divided by $m$ converges to the circular mean of $\varphi(\sqrt{y(\theta)})=h(\tfrac12+b\sin\theta)$, by continuity and the symmetry of $h$. This is the same mean with cosine.

**The mixed fourth moment and the competing integral.** In the actual occupied normalization the nonzero bulk squared singular-value branch is $y(\theta)/4=1/4-b^2\sin^2\theta$. In particular the power traces give

$$
\frac1K\operatorname{Tr}(X^*X)\longrightarrow\frac{1-2b^2}{4},
\qquad
\frac1K\operatorname{Tr}[(X^*X)^2]\longrightarrow\frac{1-4b^2+6b^4}{16}.
$$

These polynomial moments also transfer from $\widetilde Z/2$ to $X$ by singular-value trace-norm variation on their bounded spectral range. For a single broad band, the limiting squared sign-cross singular values are $x=1-\alpha^2-b^2$ and $y_0=\alpha^2-b^2$. Indeed the two right coordinates have weights $1,\alpha^2$, and their images under $D^{1/2}U_0$ are in opposite parities. Their squared lengths with those weights are $\eta^2+(1-\alpha^2)a^2$ and $\alpha^2(\eta^2+\alpha^2)$. The band estimates and the bounds on $D_k$ give summable errors in the individual fourth moments. The total occupied fourth moment per scale exceeds the sum of the separate broad-band fourth moments per scale by the limit $(2xy_0+2b^4)/16>0$. This follows from $x+y_0=1-2b^2$ and the mean of $y(\theta)^2$. The mixed terms survive at order $K$.

To identify the spectral variable, put $B_R=Q^\perp\operatorname{sgn}(H)Q^\perp$ on the right half. The full sign squares to the identity, giving $Z^*Z=I_R-B_R^2$. Thus the complementary bulk branch $4b^2\sin^2\theta$ belongs to the square of the compressed sign, while the occupied-cross squared branch is $(1-4b^2\sin^2\theta)/4$. Inserting $b^2\sin^2\theta$ as a squared occupied-cross singular value gives the competing mean of $h((1+\sqrt{1-4b^2\sin^2\theta})/2)$. After shifting the angle by $\pi/2$ in the competing mean, the true squared branch exceeds that input by $1/4-b^2>0$ at every angle. In fact $4b^2=(1-q)(1+q)^3/2\le27/32$, by maximizing on $0\le q\le1$. The function of the squared cross singular value is strictly increasing on $[0,1/4]$, so the competing mean is strictly smaller at every fixed $0<\rho<1$.

Finally $1+2b\cos\theta=((1+d)/2)|1+\xi e^{i\theta}|^2$ for $\xi=2b/(1+d)<1$. The logarithm series gives mean $\log((1+d)/2)$ and first cosine moment $\xi$ for the logarithm of the left side. By translating the angle by $\pi$, the two terms in the binary entropy have equal means. Hence the mean entropy equals $\log 2-\log((1+d)/2)-2b\xi=\log(4/(1+d))-1+d$.

For $r=1,3$, the bounded entropy gives $S_j/\log N_j\to0$. The subsequential limits of the unscaled entropy in both odd classes are computed below. [@rem-ch39-p2e-tribonacci-odd-prefix-entropy-limits] Stationary moments determine the leading logarithmic coefficient at typical half-lengths. [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient] [@rem-ch39-p2e-tribonacci-prefix-midpoint-parity] [@prob-ch39-p2e-fractal-horizon]
:::

::: {.remark #rem-ch39-p2e-tribonacci-odd-prefix-entropy-limits title="Two Midpoint Entropy Limits for Prescribed Even Prefixes at Odd Substitution Levels"}
**Manual derivation**

Fix $0<\rho<1$ and take the actual half-filled open chain of $N_j=2\lfloor|\sigma^j(A)|/2\rfloor$ sites starting at site $0$. For $j=4(K+1)+r$, $r\in\{1,3\}$, its midpoint entropy satisfies

$$
S_j=S_{\rm loc}(\rho)+(K\bmod 2)\log 2+o_\rho(1).
$$

Both prefix classes share the same finite local term $S_{\rm loc}(\rho)$. Write $Q$ for the projection onto the physical left half and $X=QP_-Q^\perp$ for the occupied cross block. The hopping, energy, and entropy conventions are those of the actual chain. [@rem-ch39-p2e-physical-tribonacci-interface] [@rem-ch39-p2e-tribonacci-half-filled-interval]

**The physical cut and the complete tiles**

Put $J=K+1$ and write $A_h=R^h(A)$, $B_h=R^h(B)$, $C_h=R^h(C)$. The decomposition $W=D_JR^J(W)$, with $D_J=C_1\cdots C_J$, gives the initial $C_h$ spans. After them, take the complete tile $A_J$ for $r=1$ or the complete tiles $A_JB_JA_JC_JA_J$ for $r=3$, and retain every physical site beyond these tiles. Indeed, $\sigma(A)=AB$, $\sigma^3(A)=ABACABA$, and $R$ and $\sigma^4$ have the same letter counts. The physical bond count is $|R^J(\sigma^r(A))|$ less $1$ or $2$ for $r=1$ or $3$, respectively. The identity

$$
|B_J|-|C_J|=2|A_{J-1}|+|B_{J-1}|+|C_{J-1}|
$$

and $|D_0|=0=|B_0|-1$ give $|D_J|\le |B_J|-1$ by induction. Thus $|D_J|+1\le |B_J|$ and $|D_J|+2\le |B_J|+|A_J|$. These inequalities ensure that the complete spans fit in the actual chain for the two residues, respectively.

At level $K$, child $4$ or $8$ of the chosen level-$J$ $A$ tile has index $7+4=11$ or $7+13+11+8=39$, counting from the end of $D_K$. The midpoint address identity therefore places the actual midpoint bond inside the chosen $A_J$, repeating child $4$ or $8$ through all $J$ levels. In the level-$K$ midpoint formula, $|D_K|$ has parity $K$, the tile indices $11,39$ are odd, the descendant indices $4,8$ are even, and every tile length is odd. Thus the left half has $n=N_j/2\equiv K\pmod 2$ sites. [@rem-ch39-p2e-tribonacci-log-entropy-lower] [@rem-ch39-p2e-tribonacci-prefix-midpoint-parity]

**The low-frequency Schur complement**

Eliminate the interiors of the complete odd bond spans above. Write $D$ for the direct sum of their interior blocks, $V$ for the normalized harmonic lift, and $T$ for the normalized signed path. Use the hopping exponents

$$
c_k=2k^2+4k,\qquad b_k=c_k+2k+1,\qquad a_k=b_k+1,
$$

and the squared lift norm bounds $m_k,M_k\asymp_\rho(1+2\rho^2)^k$. At a site $i$ between complete retained spans $R^h(U),R^\ell(U')$, the unnormalized lift has squared norm $\mu_i=1+h_h(U)+h_\ell(U')$, where $h_k(U)$ is the mass in the interior of $R^k(U)$ from a seed at one end. A side without a complete span contributes zero. In particular the initial mass in the denominator is $1+h_1(C)$, and at a level-$J$ endpoint with a single collapsed span it is $1+h_J(U)$. The one-sided mass satisfies

$$
\frac{m_k}{2}\le 1+h_k(U)=\frac{1+g_k(U,U)}2\le M_k.
$$

Thus a junction mass is comparable to $m_k$ at the larger of the two incident levels. A complete span of type $U$ at level $k$ has normalized hopping magnitude exactly $\rho^{e_k(U)}/\sqrt{\mu_i\mu_{i+1}}$, where $e_k(A)=a_k,\ e_k(B)=b_k,\ e_k(C)=c_k$. The blocks of $D$ are individual span interiors. Applying the same pivot bound to each span and taking the direct sum gives $\|D^{-1}\|\le C_\rho m_J\rho^{-b_{J-1}}$. [@rem-ch39-p2e-tribonacci-log-entropy-lower] [@rem-ch39-p2e-tribonacci-bounded-midpoints]

Set $\tau_k=\rho^{c_k-k}/m_k$ and define

$$
F_\eta(H)=-\frac1\pi\int_0^\eta\operatorname{Re}(H-it)^{-1}\,dt,\qquad
Y=QF_{\tau_J}(H)Q^\perp.
$$

Here $\operatorname{Re}$ is the Hermitian real part, which agrees with the entrywise real part. The spectral function of $F_\eta$ is $-\pi^{-1}\arctan(\eta/\lambda)$ for $\lambda\ne0$ and its operator norm is at most $1/2$. The normalized Schur resolvent comparison gives an operator norm error of $O(\|D^{-1}\|)$. The physical complex cross resolvent has rank at most one. Clip the two columns of $V$ that straddle the cut to the sides of their seeds, giving $\widetilde V$ with $\|V-\widetilde V\|=O_\rho(\rho^{2J+1})$. With $\widetilde V$, the lifted coarse complex cross resolvent has rank at most one. Restoring $V$ adds at most four to the rank because $V-\widetilde V$ has rank at most two. Taking real parts at most doubles the rank. The integrated cross-block comparison thus costs $O_\rho(\tau_J\|D^{-1}\|)=O_\rho(\rho^{J+3})$ in trace norm. After the comparison, clipping the integrated lift costs another $O_\rho(\rho^{2J+1})$ by $\|F_{\tau_J}(T)\|\le 1/2$ and the same rank bound. Hence $Y$ is approximated in trace norm, with vanishing error, by the cross block of $F_{\tau_J}(T)$ lifted by $\widetilde V$. [@rem-ch39-p2e-tribonacci-bounded-midpoints] [@rem-ch39-p2e-tribonacci-log-interval-entropy]

**The left spectral gap**

The left coarse path $T_L$ has bonds $C_1,\ldots,C_J$, with $A_J,B_J$ appended for $r=3$. Its site count is $J+1$ or $J+3$, and its kernel has dimension $\varepsilon=K\bmod 2$ in both cases. To see the rank and the gap, delete the last site if the path is odd. Number the bonds of the remaining even path from $1$ and write their signed hoppings as $w_i$. The parity block is $(I+L)\operatorname{diag}(w_1,w_3,\ldots)$ with $L_{\ell+1,\ell}=w_{2\ell}/w_{2\ell-1}$, indexing rows and columns from $1$. The mass denominators above bound the shift ratios between $C_h,C_{h+1}$ by $O_\rho(\rho^{4h+6})$. For $r=3$ and odd $J$, the last shift ratio is $O_\rho(\rho^{2J+2})$ from $A_J/C_J$. For even $J$, the last matched bond is $A_J$, and the preceding shift comes from $C_J/C_{J-1}$. Outside a fixed number of early terms these ratios are at most $1/2$, so their products give a uniform bound on $\sum_{p\ge0}\|L^p\|$. The smallest matched magnitude is bounded below by a constant times $\rho^{c_J}/m_J$ for $r=1$ or $\rho^{b_J}/m_J$ for $r=3$, using $\rho^{a_J}=\rho\,\rho^{b_J}$. Restoring a deleted site adds a positive semidefinite term to the Gram matrix on the smaller parity subspace. Consequently the nonzero energies of $T_L$ have magnitude at least $g$, with

$$
g=\kappa_\rho\,\rho^{c_J}/m_J\quad(r=1),\qquad
g=\kappa_\rho\,\rho^{b_J}/m_J\quad(r=3)
$$

for some $\kappa_\rho>0$ independent of $J$.

**Low frequencies on the nonzero left rows**

On the coarse path let $P_{\rm nz}$ project onto the nonzero spectral space of $T_L$, and let $Q_{c,R}$ project onto the right. Write $e_L,e_R$ for the two coordinates at the cut and $d$ for the cut hopping magnitude. Set $t_0=g\rho^J$. For $r=1$, $d/g=O_\rho(\rho^{2J+2})$. Project the left block equation of the full resolvent onto $P_{\rm nz}$ and use $\|P_{\rm nz}(T_L-it)^{-1}\|\le 1/g$. The projected cross block has norm at most $d/(gt)$. For $r=3$, the cut adjoins a right $C_J$ dimer with sites $R,F$, followed by site $G$. The three relevant magnitudes are $d=\rho^{a_J}/\sqrt{\mu_L\mu_R}$, $f=\rho^{c_J}/\sqrt{\mu_R\mu_F}$, and $d_{\rm out}=\rho^{a_J}/\sqrt{\mu_F\mu_G}$. All four masses are comparable to $m_J$, so $f\asymp_\rho\rho^{c_J}/m_J$ and both $A_J$ attachments have magnitude at most $C_\rho g$. Disconnecting both attachments gives a zero cross block. The dimer resolvent comparison integrated over $[t_0,\tau_J]$ costs

$$
O_\rho\!\left(\frac{g}{f}\log\frac{\tau_J}{t_0}+\frac{g^2}{ft_0}\right)
=O_\rho\bigl(J\rho^{2J+1}+\rho^{J+1}\bigr).
$$

Here $g/f=O_\rho(\rho^{2J+1})$ and $\log(\tau_J/t_0)=O_\rho(J)$ for both residues. The actual coarse complex cross resolvent has rank at most one, so these norm integrals also bound the trace norm after projection and taking real parts. For $r=1$ the corresponding bound is $O_\rho(J\rho^{2J+2})$. [@rem-ch39-p2e-tribonacci-bounded-midpoints]

On $[0,t_0]$ put $E=\mathbf 1_{\{|T|\le g/2\}}$. The operator norm of $F_{t_0}(T)(I-E)$ is at most $2t_0/(\pi g)$. Restricting to the $O(J)$ rows of $P_{\rm nz}$ costs $O(Jt_0/g)$ in trace norm. Extend a normalized eigenvector $v$ of $T_L$ with nonzero eigenvalue $\lambda_v$ to the coarse path by zero. Then $(T-\lambda_v)v=\pm d\,v(e_L)e_R$. Since $|\lambda_v|\ge g$,

$$
\|Ev\|\le \frac{2d}{g}|v(e_L)|\,\|Ee_R\|,\qquad
\|P_{\rm nz}E\|_{\rm HS}\le \frac{2d}{g}\|Ee_R\|.
$$

The second inequality sums the squared bounds over an orthonormal eigenbasis and uses $\sum_v |v(e_L)|^2\le1$. For $r=1$, use $\|Ee_R\|\le1$. For $r=3$, let $e_F$ be the far dimer site. The two components of $Te_F$ are $\pm f e_R$ and a hopping of magnitude $O_\rho(g)$ to the next site. Hence $f\|Ee_R\|\le \|TEe_F\|+O_\rho(g)\le g/2+O_\rho(g)$. The finite row rank gives

$$
\|P_{\rm nz} F_{t_0}(T)E Q_{c,R}\|_1
\le \tfrac12\sqrt{\operatorname{rank}P_{\rm nz}}\,\|P_{\rm nz}E\|_{\rm HS}.
$$

The right side is $O_\rho(\sqrt J\,\rho^{2J+2})$ for $r=1$ and $O_\rho(\sqrt J\,\rho^{2J+1})$ for $r=3$. The projected trace norm tends to zero over the two frequency ranges together. The remaining left subspace is the kernel of $T_L$. Hence $Y$ is within $o_\rho(1)$ in trace norm of a matrix of rank at most $\varepsilon$. This bound controls the possible paired terminal singular values.

**The local limit and separation in space**

Center the cut at $0\mid 1$ and embed both sides in the same integer lattice. For every $k<J$, the crossed $R^k(A)$ span and both attachments of the adjacent $C$ dimer lie inside a complete $R^{k+1}(A)$ parent. The existing cross trace-norm integral bound $O_\rho((k+1)\rho^{k-1})$ on $[\tau_{k+1},\tau_k]$ therefore applies for $k_0(\rho)\le k\le J-1$. Each fixed band and the high-frequency tail have trace-norm limits. In fact, the repeated child choices stabilize each bond in a fixed window about the cut. Within its parent, child $4$ or $8$ has at least four siblings on each side, so the nested spans exhaust every fixed window. The palindrome $R(A)$ reflects child $4$ to child $8$, and $x\mapsto1-x$ interchanges the two limiting paths.

At a fixed $t>0$, let $J_L,J_R$ be the disconnected physical halves. Write $G_\alpha^\pm=(J_\alpha\mp it)^{-1}$ and $z_\alpha=\langle e_\alpha,G_\alpha^+e_\alpha\rangle$, where $e_L,e_R$ are the physical cut coordinates, and let $u$ be the physical cut hopping. The cross block is

$$
-\frac{u}{1-u^2z_Lz_R}\,G_L^+e_L(G_R^-e_R)^*.
$$

Chiral symmetry gives $z_\alpha=i\eta_\alpha$ with $\eta_\alpha\ge0$, so the denominator is at least one. Local bond stabilization and a uniform operator norm bound give strong convergence of the two half-paths. The resolvent identity then gives norm convergence of the two endpoint vectors. The rank-one factorization gives trace-norm convergence at each fixed $t$. At high frequency the real cross block has trace norm at most $4/t^2$. The lower band bounds are summable, so $X-Y$ converges in trace norm to a local cross block $X_{\rm loc}^{(r)}$. [@rem-ch39-p2e-tribonacci-prefix-midpoint-parity] [@rem-ch39-p2e-tribonacci-log-interval-entropy]

More explicitly, on band $k$ let $D$ be the interior pivot, $f$ the normalized hopping on the neighboring $C$ dimer, and $d$ its largest attachment. With both physical ends retained, clipping the lifts and removing the two attachments gives zero cross block. The physical cross resolvent norm times $t$ is therefore bounded by a constant times $t\|D^{-1}\|+\rho^{2k+1}+2d/f+(d/f)^2+d^2/(ft)$. Evaluating at the respective band edges $\tau_k,\tau_{k+1}$ gives $O_\rho(\rho^{k-1})$. Only bonds inside the complete parent enter these bounds. The complementary resolvents of both actual continuations have norm at most $1/t$. Since the physical real cross rank is at most two and $\log(\tau_k/\tau_{k+1})=O_\rho(k+1)$, for every $J>L\ge k_0$ the trace norm of the cross integral from $\tau_J$ to $\tau_L$ is bounded uniformly by $C_\rho\sum_{k\ge L}(k+1)\rho^{k-1}$, tending to zero as $L$ grows. With $L$ fixed, the converging endpoint vectors and the bound $2/t$ give dominated convergence on $[\tau_L,T]$. The high-frequency tail costs at most $4/T$. Taking the chain limit first and then letting $T,L$ grow gives the claimed trace-norm limit.

For a fixed centered coordinate $x$, eliminate only the interiors of fixed level-$k$ spans within the chosen large tile. Write $D^{(k)}$ for this removed block and $V_k$ for the normalized lift. For the near-zero spectral projection $E_\delta=\mathbf 1_{\{|H|\le\delta\}}$, subtract the zero-energy extension of a vector's retained values to obtain

$$
\|(I-V_kV_k^*)E_\delta\|\le\delta\|(D^{(k)})^{-1}\|.
$$

The difference lives on removed coordinates and equals $(D^{(k)})^{-1}$ applied to the output of $H$ on those coordinates. Orthogonal projection gives the inequality. Eventually $x$ lies in the large tile. Every physical coordinate belongs to at most one lift column, with unnormalized coefficient of magnitude at most one. Thus $\|E_\delta e_x\|\le\sqrt{2/m_k}+\delta\|(D^{(k)})^{-1}\|$, with a uniform inverse bound at fixed $k$. Choose $k$ large and then $\delta$ small. The bound $|F_{\tau_J}(\lambda)|\le\tau_J/(\pi\delta)$ for $|\lambda|>\delta$ now gives vanishing of $Y$ and $Y^*$ on every fixed window. For a continuous spectral cutoff supported in $[-\delta,\delta]$ and equal to one at zero, pass to the strong limit of the stabilized full paths in the same estimate. This excludes a zero-energy eigenspace of the limiting path. To identify that limit, take a bounded continuous function $p_\delta$ equal to the negative-energy indicator outside $[-\delta,\delta]$, interpolating linearly from one to zero inside. Extend the finite paths by zero outside their sites. Continuous functional calculus gives strong convergence of $p_\delta(H)$ on each fixed $e_x$. Its difference from the finite negative-energy projection on $e_x$ has norm at most $\|E_\delta e_x\|$. The uniform estimate above makes the limsup of this error tend to zero as $\delta\downarrow0$. On the limit path the spectral theorem and the absence of a spectral atom at zero give the same vanishing error. Hence the negative-energy projections converge on each $e_x$ and, by uniform boundedness, strongly. Together with vanishing of $Y$ on fixed coordinates and trace-norm convergence of $X-Y$, this identifies $X_{\rm loc}^{(r)}$ with the cross block of the negative-energy projection of the limit path. Reflection exchanges the two halves between the residues, so the local singular values agree.

Let $P_L^w,P_R^w$ project onto fixed centered windows in the two halves. The trace norm of the selected rows or columns of $Y$ is bounded by the sum of their individual norms and tends to zero at fixed $w$. The compression $P_L^w X_{\rm loc}^{(r)}P_R^w$ approximates $X_{\rm loc}^{(r)}$ in trace norm as the windows grow. Taking the $J$ limit first and then enlarging the windows approximates $X$ by the direct sum of the local window block and the block of $Y$ outside both windows, with arbitrarily small trace-norm error. This separation also applies to the row restrictions on either left sublattice.

**The chiral trace and the entropy**

In centered coordinates write the finite $\operatorname{sgn}H$ in parity order with off-diagonal blocks $U,U^*$, where $U$ is unitary because the even path has a nonzero matching and is invertible. Let $B$ be the compression of $U$ from left odd sites to left even sites, and let $X_{\rm e},X_{\rm o}$ be the corresponding left row restrictions of $X$. Unitarity gives

$$
4 X_{\rm e}X_{\rm e}^*=I_{\rm e}-BB^*,\qquad
4 X_{\rm o}X_{\rm o}^*=I_{\rm o}-B^*B .
$$

The left site at the cut has coordinate $0$, so the number of left even sites exceeds the number of left odd sites by $\varepsilon$. Taking traces yields $4(\|X_{\rm e}\|_{\rm HS}^2-\|X_{\rm o}\|_{\rm HS}^2)=\varepsilon$. Along even $K$, $Y$ tends to zero in trace norm, so the two local row restrictions have equal squared Hilbert–Schmidt norms for each $r$. Along odd $K$, window separation and the trace identity give $\|Y_{\rm e}\|_{\rm HS}^2-\|Y_{\rm o}\|_{\rm HS}^2\to1/4$. Since $\|Y\|\le1/2$ and the sum of all but its largest singular value tends to zero, the largest tends to $1/2$. Each singular vector can be written as the image of the other under $Y$ or $Y^*$, divided by the singular value. Hence both have vanishing norm on every fixed midpoint window.

For the binary entropy $h$, put $\phi(s)=h((1+\sqrt{1-4s^2})/2)$ for $0\le s\le1/2$. The occupied projection identity $C(I-C)=XX^*$, with $C=QP_-Q$, gives $S_j=\sum_i\phi(s_i(X))$. We have $\phi(0)=0$, $\phi(1/2)=\log 2$, and $\phi$ is $2$-Lipschitz. Indeed, with $u=\sqrt{1-4s^2}$, $\phi'(s)=4s\,\operatorname{atanh}(u)/u\le2$, using $\operatorname{atanh}(u)\le u/\sqrt{1-u^2}$ by comparison of derivatives, with continuity at the endpoints. The trace-norm variation bound for singular values transfers the window separation to the entropy. The local term is

$$
S_{\rm loc}(\rho)=\sum_i\phi(s_i(X_{\rm loc}^{(r)})),
$$

and the entropy of the terminal singular values tends to zero along even $K$ and to $\log 2$ along odd $K$. Each prefix class thus has two distinct subsequential limits. The local term is expressed by the limiting projection. Its evaluation in closed form remains open. The typical midpoint coefficient is determined in [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]. [@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient] [@rem-ch39-p2e-tribonacci-typical-midpoint-order] [@prob-ch39-p2e-fractal-horizon]
:::

::: {.remark #rem-ch39-p2e-tribonacci-typical-entropy-coefficient title="The Half-Filled Midpoint Entropy Coefficient at Typical Half-Lengths"}
**Manual derivation.** Fix $0<\rho<1$ and use the actual $2n$-site open chain, integer start $s\ge0$, and physical midpoint entropy $E_s(n)$ defined above. There is a coefficient $c(\rho)>0$ depending only on $\rho$. For a fixed tolerance $\varepsilon>0$, let $D_s(I)$ count the integer half-lengths $n\ge2$ in $I$ with $|E_s(n)/\log n-c(\rho)|>\varepsilon$. For some $\eta=\eta(\rho,\varepsilon)\in(0,1)$,

$$
\sup_{s\ge0}D_s([M,2M))=O_{\rho,\varepsilon}(M^{1-\eta}),\qquad
\sup_{s\ge0}D_s([2,x])=O_{\rho,\varepsilon}(x^{1-\eta}).
$$

For $0<\varepsilon<c(\rho)$, every sufficiently large integer $M$ and every start also give at least a constant times $M^{\log 2/\log\Lambda}$ half-lengths on the low side of this deviation. Stationary polynomial moments of finite cylinder functions determine $c(\rho)$ implicitly. [@rem-ch39-p2e-tribonacci-typical-midpoint-order] [@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient]

**A buffer within the actual chain.** Set $\Lambda=\beta^4$, $\gamma=1+2\rho^2$, $q=\gamma^{-1/2}$, and $\alpha=\rho q$. Use the odd substitution images $R(A)=ABACABABACABA$, $R(B)=ABACABACABA$, and $R(C)=ABACABA$. Write $\ell_j(X)=|R^j(X)|$. For large $M$ let $K=\lfloor\log_\Lambda((M-1)/16)\rfloor$. The bounds $W=D_K R^K(W)$, $D_K=R(C)\cdots R^K(C)$, $|D_K|<3\Lambda^K$, and $\ell_K(X)<2\Lambda^K$ put the midpoint bond $b=s+n-1$ in a regular level-$K$ tile with complete neighbors on both sides. For the first regular tile, its predecessor is the final tile $R^K(C)$ of $D_K$. In either direction from the midpoint the union of these three tiles extends by at most $4\Lambda^K$ bonds beyond the cut bond. The actual chain has $n-1$ bonds on each side. Eliminate within this three-tile interval, retaining its two endpoints and every exterior site and hopping.

At level $k<K$ the coarse bonds are the spans $R^k(X)$. Let $p$ be the coarse bond containing the cut, with sites $p,p+1$. Its enclosing $R$ image has complete preceding and following images in the buffer. The $C$ indices of the three images are $(3,9),(3,7),(3)$, so consecutive $C$ bonds have spacings $4,6,7$. Bracket $p$ by the nearest $C$ bonds $i\le p-2$ and $j\ge p+2$, and delete both $A$ attachments of each $C$ dimer in $[i,j]$. The dimers and attachment endpoints are interior to the buffer. Indeed, with the enclosing image at $[0,d)$, the preceding image has its last $C$ at $-4$ and the following image has its first $C$ at $d+3$, with sites beyond each. Between detached dimers, the remaining paths are $B$, $BAB$, and $BAAB$ for the respective spacings $4,6,7$. Keep the components containing $p$ or $p+1$, counting a shared component once. For a cut on a deleted attachment, this keeps the dimer and the adjacent residual path. The selected set has at most seven sites, each within eight coarse grid steps of the cut endpoints.

**Sign matrices on broad frequency bands.** Let $H$ be the actual hopping matrix, $Q$ the projection onto physical sites $x\le b$, and $Q^\perp=1-Q$. Use the normalized zero-energy lift $V_k=L_k(L_k^*L_k)^{-1/2}$ and the coarse hopping exponents

$$
c_k=2k^2+4k,\qquad b_k=c_k+2k+1,\qquad a_k=b_k+1 .
$$

Write $h_k(X)$ for the squared mass of the lift from either end of $R^k(X)$ on the interior sites of that span. The raw squared norm at an interior seed is $g_k(U,V)=1+h_k(U)+h_k(V)$, with minimum and maximum $m_k,M_k$. The preceding mass recursion and block inverse proof apply to the union of complete tiles, since each step eliminates the interiors of odd spans and all exterior sites are retained. In particular,

$$
\gamma^k\le m_k\le M_k\le B_\rho\gamma^k,\quad
M_k/m_k=1+O_\rho(\rho^{4k+2}),\quad
\|D_{\rm el}^{-1}\|=O_\rho(m_k\rho^{-b_{k-1}}).
$$

Let $T$ be the normalized Schur matrix and $t_k=\rho^{c_k-k}/m_k$. On $\mathcal I_k=[t_{k+1},t_k]$, the norm of the difference between the physical resolvent and $V_k(T-it)^{-1}V_k^*$, multiplied by $t$, is $O_\rho(t\|D_{\rm el}^{-1}\|)=O_\rho(\rho^{k+3})$ for $k\ge k_0(\rho)$ sufficiently large. Here $c_k-k-b_{k-1}=k+3$. Each bracketed $C$ dimer has normalized hopping magnitude $f\asymp_\rho\rho^{c_k}/m_k$ and attachment matrix norm $d_A=O_\rho(\rho^{a_k}/m_k)$. The preceding block inverse estimate bounds the resolvent error from detaching each dimer, multiplied by $t$, by

$$
d_A^2/(ft)+2d_A/f+(d_A/f)^2=O_\rho(\rho^{k-1}),
$$

since $2a_k-c_k-(c_{k+1}-(k+1))=k-1$ and $m_{k+1}/m_k$ is bounded. There are boundedly many bracketed dimers. Each successive detachment leaves a self-adjoint complementary matrix. The disjoint lift columns extend only into incident spans, so only the columns at $p,p+1$ can straddle the cut. The selected components therefore supply the entire detached real cross resolvent, including the lift tails of both components at a deleted attachment. Denote the actual selected normalized lift columns by $W_k$ and their component hopping matrix by $J_k$. The physical complex cross resolvent has rank at most one, its real part has cross rank at most two, and $QW_k\operatorname{Re}(J_k-it)^{-1}W_k^*Q^\perp$ has rank at most seven. The integrated cross-block trace-norm error is consequently $O_\rho((k+1)\rho^{k-1})$, using $\log(t_k/t_{k+1})=O_\rho(k+1)$.

Use the gauge $(-1)^{\lfloor x/2\rfloor}$ at every physical site and its seed coordinate. The lift coefficients become nonnegative. An odd span of length $\ell$ starting at $x$ has original effective hopping sign $(-1)^{(\ell-1)/2}$ and gauged sign $(-1)^x$. Thus the hopping signs within each coarse component alternate, starting with the physical parity sign of its first seed. Divide the $C$ dimer by $\rho^{c_k}/m_k$ and the other components by $\rho^{b_k}/m_k$. The normalized magnitudes tend to $1$ and to $(t_A,t_B)=(\rho,1)$, respectively, with error $O_\rho(\rho^{4k+2})$. After removing the common first-bond sign, the limiting even-row, odd-column hopping blocks of $C,B,BAB,BAAB$ are respectively

$$
[1],\quad [1],\quad
\begin{pmatrix}1&0\\-\rho&1\end{pmatrix},\quad
\begin{pmatrix}1&0\\-\rho&\rho\\0&-1\end{pmatrix}.
$$

Each block $F$ has full column rank. The corresponding sign block is $F(F^*F)^{-1/2}$, with adjoint in the other off-diagonal block, zero diagonal blocks, and sign zero on the kernel. The nonzero singular values of the actual rescaled blocks are uniformly bounded away from zero. The sign blocks therefore have error $O_\rho(\rho^{4k+2})$ by the inverse square-root resolvent integral on a fixed positive spectral interval. Restore each first-bond sign and take the direct sum over the selected components to define $U_k$. The real resolvent is zero on zero modes. Every nonzero energy magnitude lies between constant multiples of $\rho^{b_k}/m_k$ and $\rho^{c_k}/m_k$. Integrating the two tails to extend the band integral to the full positive axis thus costs at most

$$
O_\rho\!\left(t_{k+1}m_k/\rho^{b_k}+\rho^{c_k}/(m_kt_k)\right)
=O_\rho(\rho^{k+4}+\rho^k)
$$

in trace norm.

Keep the bands $k_0\le k\le K-2$. Above $t_{k_0}$ the cross rank bound of two and the norm bound $2/t^2$ give a uniform finite cost. Below $t_{K-1}$ put $J=\lfloor(K-1)\log\Lambda\rfloor$. The critical coefficient of Appendix O.2.6 is $a_\rho=2\log(1/\rho)/(\log\Lambda)^2$. We have $t_{K-1}\le\rho^{2(K-1)^2}\le T_J=e^{-a_\rho J^2}$. On the full actual chain with $2n=O(\Lambda^K)$, the absolute arctangent multiplier $(2/\pi)\arctan(t_{K-1}/|\lambda|)$ is bounded by $T_J/\sqrt{\lambda^2+T_J^2}$, whose trace is $O_\rho(1+2ne^{-J})=O_\rho(1)$ by O.2.6. This uses the critical quadratic coefficient $a_\rho$. The exponent in $t_{K-1}$ is $2(K-1)^2+3(K-1)$ and the denominator is $m_{K-1}\ge1$. The summable estimates give

$$
Z=Q\operatorname{sgn}(H)Q^\perp,\qquad
Y=\sum_{k=k_0}^{K-2} QW_k U_k W_k^*Q^\perp,
\qquad \|Z-Y\|_1=O_\rho(1).
$$

The physical matrices here use the same gauge and $\operatorname{sgn}(H)=(2/\pi)\int_0^\infty\operatorname{Re}(H-it)^{-1}dt$. The comparison is uniform over all these actual midpoints and exteriors. The rank of $Y$ is at most $7K$. [@rem-ch39-p2e-tribonacci-log-interval-entropy] [@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient]

**Mixed moments and local lifts.** Write $L=[QW_k]_k$, $R_0=[Q^\perp W_k]_k$, $A=L^*L$, $B=R_0^*R_0$, and $U=\bigoplus_k U_k$. Polar decomposition and cyclicity give, for every integer $m\ge1$,

$$
\operatorname{Tr}[(Y^*Y)^m]=\operatorname{Tr}[(UAUB)^m].
$$

This retains mixed terms between scales. For $k\le l$ put $H_{kl}=W_k^*W_l$ and $D_k=W_k^*QW_k$, with $D_k$ diagonal. The full-grid lifts are nested and their same-level supports are disjoint, so $A_{kl}=D_kH_{kl}$ and $B_{kl}=(1-D_k)H_{kl}$. Use the adjoints for reverse blocks. To compute overlaps across levels, follow seeds on the full finer grids and then restrict to selected sites. In an odd span each finer seed belongs to just one coarser seed, with a junction belonging to itself. An overlap entry is a single path product of raw refinement coefficients times the square root of the raw squared norm ratio for its initial and final seeds. The raw coefficients have magnitude at most one, so $|(H_{kl})_{uv}|\le C_\rho q^{l-k}$. The block row sums give a common operator norm bound $C$ for both Grams. Removing blocks at distances $|k-l|>d$ costs $O_\rho(q^d)$ in operator norm. Telescoping the product, with total dimension at most $7K$ and bounded norms of the remaining factors, gives an error $O_{\rho,m}(q^d)$ in the normalized $m$th moment. The truncated matrices enter only polynomial traces.

At finer level $j$, the first bond pair from either end of an $R$ image is $AB$ and the next is $AC$. The zero-energy ratios give raw refinement coefficients $1,\rho,\rho$ at offsets $0,\pm2$ from each coarse seed in the finer grid. The other nonzero coefficients have magnitudes at most $\rho^{2j+3}$, with at most ten such terms. The preceding mass recursion gives

$$
g_{j+1}(U,V)=g_j(A,A)+2\rho^2g_j(A,B)+r_j(U,V),
\quad 0\le r_j\le 10\rho^{4j+6}M_j.
$$

Together with the mass spread bound, this yields $g_{j+1}(U,V)/g_j(U',V')=\gamma+O_\rho(\rho^{4j+2})$ for any interior types. The normalized refinement entries therefore tend to $\alpha,q,\alpha$ at offsets $-2,0,2$ and to zero elsewhere. Each finer slot belongs to at most one column. Multiply full-grid refinements to compute any fixed-lag limiting overlap. To approximate $D_k$, descend $h$ levels and replace the left mass of each finer column by the indicator that its seed lies on the left. The exact same-level left mass matrix is diagonal. The replacement affects at most the two finer seeds at the crossed span, whose squared coefficients in any selected coarse column are at most $C_\rho q^{2h}$ by the single ancestry path and endpoint norm ratio. The error in $D_k$ is thus $O_\rho(q^{2h})$. At a cut immediately after a seed, the same rule assigns that seed to the left, since its physical coordinate is at most $b$.

**Definition of the finite cylinder function.** Fix $m,d,h,r\ge1$. Index the trace center by level $0$, put $a=2md$, take the upper ancestor at level $T=a+r$, and clip at the bottom level $F=-a-h$. The input is an indexed child address from $T$ through $F$, each step specifying an index $i$ in $R(X)$ and its type $X'$. From the ancestor type $X$ expand the grids $R^{T-j}(X)$ at levels $F\le j\le T$. The crossed bond index $o_j$ comes from the first $T-j$ steps. At step $t$ add the lengths $\ell_{T-j-t}$ of all children preceding the selected one. Each grid has one more site than bonds. If $o_a<20$ or $o_a\ge\ell_r(X)-20$, set the cylinder score to zero and the bad-boundary indicator to $I=1$. Otherwise set $I=0$. At a good boundary the highest used level $a$ has twenty spare coarse spans on either side, and every finer used level has at least as many. This margin contains the bracketing dimers, the selected seeds, and their incident spans. Refining the selected columns further keeps their support within those incident spans, so every needed descendant lies inside the ancestor. The actual refinement coefficients within this window use interior masses.

For each used level $-a\le j\le a$, detach the $C$ attachments and select components as above. The sign of a bond starting at relative grid index $x$ is $(-1)^{e+x}$, where $e$ is the physical parity of the ancestor's first site. Every coarse span has odd physical length. Form $U_j$ from the limiting signs above. Between adjacent levels form the full-grid matrix $S_j$ with rows at the finer level $j$ and columns at $j+1$. Embed each coarse seed in the finer grid and insert coefficients $\alpha,q,\alpha$ at offsets $-2,0,2$. All other entries are zero. Omit slots beyond the ancestor grid. The margin keeps every used column and its finer support clear of this endpoint treatment. Start with $P_F(x)=1_{\{x\le o_F\}}$ and compute

$$
P_{j+1}(v)=\sum_x |S_j(x,v)|^2 P_j(x),\qquad
H^{\rm loc}_{jl}=S_jS_{j+1}\cdots S_{l-1}\quad(j<l),
$$

with the identity at equal levels. Compute $A^{\rm loc}_{jl}=\operatorname{diag}(P_j)H^{\rm loc}_{jl}$ and $B^{\rm loc}_{jl}=\operatorname{diag}(1-P_j)H^{\rm loc}_{jl}$ on the full grid and restrict the rows and columns to the selected sites. Use adjoints below the diagonal and set blocks beyond lag $d$ to zero. Define the score at level zero by

$$
f_{m,d,h,r}=\operatorname{tr}\big[((U A^{\rm loc} U B^{\rm loc})^m)_{00}\big].
$$

The bad-boundary score is the zero specified above. A closed product has $2m$ Gram factors, so with the lag cutoff a term rooted at level zero uses only levels in $[-a,a]$. Each limiting refinement coefficient has magnitude at most $q$ and each overlap has one path, giving an overlap bound of $q^{|j-l|}$. Geometric block row sums bound both truncated Gram norms. Thus $|f_{m,d,h,r}|$ and the absolute block traces of the actual truncated product are bounded by $C_{\rho,m}$ independently of $d,h,r$.

Center this construction at level $k$ of the actual model. At fixed $m,d,h,r$, incomplete windows and the finitely many excluded bottom levels cost $o(1)$ in the normalized average. For complete windows with $k-a-h$ large, the finitely many levels of actual refinement coefficients converge uniformly to the specified limiting ones. The average of the coefficient errors tends to zero by discarding a fixed bottom segment and then taking that segment sufficiently large. At a good boundary the clipping error and the block row bounds give a score error of $O_{\rho,m,d}(q^{2h})$ plus this vanishing average error. At a bad boundary use the uniform score bound times $I$. If $\mathcal F_K$ and $\mathcal I_K$ are the sums of the cylinder scores and bad-boundary indicators over complete windows, divided by $K$, then uniformly

$$
\left|K^{-1}\operatorname{Tr}[(Y^*Y)^m]-\mathcal F_K\right|
\le C_{\rho,m}q^d+C_{\rho,m,d}q^{2h}+C_{\rho,m}\mathcal I_K+o(1).
$$

**The physical address law and stationary expectations.** Let $J_R$ be the child-count matrix and set

$$
J_R=\begin{pmatrix}7&4&2\\6&3&2\\4&2&1\end{pmatrix},
\quad w=(1,\beta-1,\beta^{-1})^{\mathsf T},\quad v=(1,\beta^{-1},\beta^{-2}).
$$

The identity $\beta^3=\beta^2+\beta+1$ gives $J_Rw=\Lambda w$ and $vJ_R=\Lambda v$. From parent type $X$, choose each indexed child of type $X'$ with probability $w_{X'}/(\Lambda w_X)$. Include the first site's physical parity $e$ in the state, so child $i$ updates it to $e+i\bmod 2$. Every image starts with $ABAC$. From any $(X,e)$ the two-step indices $(0,0),(1,0),(1,1),(0,1),(1,3),(0,3)$ reach $(A,e),(A,1-e),(B,e),(B,1-e),(C,e),(C,1-e)$, respectively. The six-state transition matrix thus has a positive square. Direct summation gives its unique stationary law $\pi(X,e)=v_X w_X/(2vw)$. To compute a stationary cylinder expectation $\mathbb E_\pi$, sum over its initial state with this law and then over the successive indexed choices with the stated probabilities. This preserves the relative parity signs across scales. Flipping the ancestor parity reverses all sign blocks together and leaves the closed moments invariant.

A complete $K$-step address ending at $Y'$ has probability $w_{Y'}/(\Lambda^K w_X)$ from its fixed root state, while uniform physical bond sampling assigns it probability $1/\ell_K(X)$. Since $w\le\boldsymbol 1\le\beta w$ and $J_R^Kw=\Lambda^K w$, the physical-to-Markov likelihood ratio lies in $[\beta^{-1},\beta]$. This bound applies to full path events, even though the terminal physical type has its own distribution.

**Exponential concentration for fixed windows.** Let $P$ be the six-state transition matrix. All rows of $P^2$ share positive mass, so $\operatorname{osc}(P^j g)\le\theta^{\lfloor j/2\rfloor}\operatorname{osc}(g)$ for some $\theta<1$, where the oscillation is the maximum minus the minimum. Let $f$ read the starting state and the next $u$ indexed child choices, with $|f|\le B$. Write $T_K$ for the sum of the scores of all complete windows in a depth-$K$ path. If $g$ is the conditional mean of $f$ given the window's starting state, then the expected score of the window starting after $j$ steps is $P^jg$ at the root. Summing over $j$ and accounting for the $u-1$ missing terms gives $|\mathbb E T_K-K\mathbb E_\pi f|\le (u-1)B+4B/(1-\theta)$ uniformly over root states.

Reveal the indexed choices in order and take successive conditional expectations of $T_K$. Compare two choices for the next edge following the same prefix. At most $u$ windows contain that edge, each with conditional means differing by at most $2B$. For a window starting $j$ steps after the newly revealed state, the difference is at most $2B\theta^{\lfloor j/2\rfloor}$. Earlier completed windows are fixed. Each martingale increment is therefore bounded in absolute value by $2Bu+4B/(1-\theta)$. The Azuma–Hoeffding inequality gives $\mathbb P(|T_K/K-\mathbb E_\pi f|>t)\le C e^{-\kappa K}$ for each fixed $t>0$, with $\kappa>0$ depending on the window, score and tolerance. Omitting a fixed number of extra end levels changes the average by $O(1/K)$. The same estimate applies to the bad-boundary indicator. Given the ancestor type, at most forty depth-$r$ paths give a bad boundary, each with probability at most $\beta\Lambda^{-r}$. Hence $\mathbb E_\pi I\le40\beta\Lambda^{-r}$.

The bounded likelihood ratio transfers this probability bound to uniform physical bonds in each complete level-$K$ tile. For every start $s$, the midpoints for $M\le n<2M$ form an interval of $M$ consecutive bonds. Charge every intersected tile at full length. Their total length is at most $M+2\max_X\ell_K(X)\le2M$. Thus for a fixed cylinder score and boundary indicator, each with a fixed positive tolerance, the exceptional count is at most $CM e^{-\kappa K}$ uniformly over starts. The entropy comparison uses the actual ends of each chain.

**Order of limits.** For fixed $m,d,h,r$ first let $M\to\infty$. The normalized moment differs from $\mu_{m,d,h,r}=\mathbb E_\pi f_{m,d,h,r}$ by at most

$$
C_{\rho,m}q^d+C_{\rho,m,d}q^{2h}+40\beta C_{\rho,m}\Lambda^{-r}
$$

in the following sense. For any positive extra tolerance, the exceptional fraction beyond this error plus the tolerance tends to zero uniformly over starts. Compare two cylinder means to the same actual normalized moment. Their good events eventually intersect even at $s=0$, so their difference is bounded by the sum of the two errors. For fixed $d$, compare to the same actual lag-truncated moment, which removes the first error term $C_{\rho,m}q^d$. The joint limit $\mu_{m,d}$ as $h,r\to\infty$ therefore exists. Comparing to the untruncated moment gives $|\mu_{m,d}-\mu_{m,d'}|\le C_{\rho,m}(q^d+q^{d'})$. This defines a unique $\mu_m=\lim_{d\to\infty}\mu_{m,d}$. Every choice of windows along which all three error terms vanish gives the same limit. For any desired moment tolerance, choose finite $d$, then $h,r$, then take $M\to\infty$. This proves convergence of $K^{-1}\operatorname{Tr}[(Y^*Y)^m]$ to $\mu_m$ in density uniformly over starts.

Write $h_{\rm bin}$ for the binary entropy with natural logarithms. Use $\varphi(z)=h_{\rm bin}((1+\sqrt{1-z^2})/2)$ on $0\le z\le1$, extended constantly above one. The actual even chain is invertible and $P_-=(1-\operatorname{sgn}H)/2$, so the occupied cross block is $-Z/2$ and the compressed occupancy $C_Q=QP_-Q$ has $C_Q(1-C_Q)=ZZ^*/4$. Thus $E_s(n)=\sum_i\varphi(\sigma_i(Z))$. The 1-Lipschitz bound for $\varphi$ and trace-norm variation of singular values give an $O_\rho(1)$ error on replacing this sum by $\sum_i\varphi(\sigma_i(Y))$. The spectral variable of the moments above is the **squared singular value of the sign cross block**. Occupied-cross moments acquire a factor $4^{-m}$.

The mass recursion permits $B_\rho=\exp[10\rho^6/(\gamma(1-\rho^4))]$, which bounds $\prod_{j\ge0}(1+10\rho^{4j+6}/\gamma)$. Each overlap entry is bounded by $\sqrt{B_\rho}q^{|k-l|}$, so the block row sums place the spectrum of $Y^*Y$ in $[0,B_*]$ with $B_*=[7\sqrt{B_\rho}(1+q)/(1-q)]^2$. Choose polynomials $P_\nu(y)=\sum_{m\ge1}p_{\nu m}y^m$ converging uniformly to $y\mapsto\varphi(\sqrt y)$ on $[0,B_*]$, with errors $\delta_\nu\to0$. Subtracting the value at zero from ordinary uniform approximants gives the required zero constant term. Since $\operatorname{rank}Y\le7K$, the normalized trace error is at most $7\delta_\nu$ and zero eigenvalues contribute nothing. Comparing two polynomial traces on the same actual model and taking their density limits shows that $\sum_m p_{\nu m}\mu_m$ is Cauchy with limit independent of the approximants. The coefficient is

$$
c(\rho)=\frac1{\log\Lambda}\lim_{\nu\to\infty}\sum_{m\ge1}p_{\nu m}\mu_m.
$$

Fix $\rho,\varepsilon$ and choose the polynomial so that the normalized trace error and the coefficient approximation error in units of $K$ are each less than $\varepsilon\log\Lambda/8$. For the finitely many nonzero coefficients $p_{\nu m}$, choose $d$, then $h,r$, then positive score and indicator tolerances so that the total moment error weighted by $|p_{\nu m}|$ sums to less than $\varepsilon\log\Lambda/4$. The deterministic comparison and the successive limits of the cylinder means allow these choices. All windows are now fixed. For large $M$ the uniform $o(1)$ comparison error, the $O_\rho(1)/K$ physical-to-model error and the error from changing the denominator using $\log n=K\log\Lambda+O(1)$ fit within the remaining tolerance. Take the union of the exceptional sets for these finitely many scores and indicators and the smallest of their exponents $\kappa$. Since $K=\log_\Lambda M+O(1)$, one may take $\eta=\min\{1/2,\kappa/\log\Lambda\}$. This gives the first counting bound. The preceding typical logarithmic lower bound gives $c(\rho)>0$. For the second bound, sum over $[2^j,2^{j+1})$, charging the last window at full length. As $\eta<1$, the geometric sum is $O_{\rho,\varepsilon}(x^{1-\eta})$. The same upper bound holds on restricting to either half-length parity. For each fixed start a diagonal choice of decreasing tolerances on sufficiently late windows also gives a set of half-lengths of natural density one along which the normalized entropy converges to $c(\rho)$.

**Lower-tail witnesses in every length window.** Use the same $K$. The midpoint bond interval $[s+M-1,s+2M-2]$ begins beyond the initial prefix of length less than $3\Lambda^K$. Skip any tile cut by the left endpoint. The next two complete tiles include an $R^K(A)$ since every non-$A$ letter of $W$ is immediately followed by $A$. The three tiles together have length less than $6\Lambda^K<M$. In the $A$ tile, independently taking child $4$ or $8$ at every level gives $2^K$ distinct midpoint bonds. Each midpoint has $n-1\ge M-1$ physical bonds on either side, so the entire tile of length less than $2\Lambda^K$ fits in the chain. Also $2n=O(\Lambda^K)$. The level-by-level decoupling and the full-chain low-frequency trace estimate of the bounded-midpoint proof therefore give the same bound $E_s(n)\le C_\rho$ on every selected address. For $0<\varepsilon<c(\rho)$ and sufficiently large $M$, each has $E_s(n)/\log n<c(\rho)-\varepsilon$. The lower bound follows from $2^K\asymp M^{\log 2/\log\Lambda}$. [@rem-ch39-p2e-tribonacci-bounded-midpoints]

For thresholds between the typical coefficient and either extreme, a constrained entropy rate determines the counting exponent in each length window. For an integer half-length chosen uniformly from $[M,2M)$, the fluctuations around $c(\rho)\log n$ have scale $\sqrt{\log n}$ and a Gaussian limit of positive variance, uniformly in the chain start. [@rem-ch39-p2e-tribonacci-midpoint-clt] The scalar integral in [Appendix O.2.7.1](ch39-s05-s08-s07-s01-midpoint-coefficient.md) evaluates the typical coefficient with a geometric truncation bound. A finite elementary expression remains open. [@rem-ch39-p2e-tribonacci-midpoint-tail-exponents]
:::

::: {.remark #rem-ch39-p2e-weak-modulation-midpoint-edge title="A Sharp Uniform Entropy Lower Bound near the Homogeneous Chain"}
**Manual derivation.** Consider an actual half-filled open path of $2n$ sites, zero on-site terms and nearest-neighbor hopping magnitudes in $[\rho^2,1]$. A diagonal gauge makes every hopping positive. Let $E_\alpha(n)$ be the Rényi entropy of the first $n$ sites in nats, with $\alpha=1$ denoting von Neumann entropy. As $n\to\infty$ and $\rho\uparrow1$, with arbitrary relative speeds, put $L=\min(n,(1-\rho)^{-1})$. Uniformly over the hopping words,

$$
 \liminf\frac{E_\alpha(n)}{\log L}\ \ge\ \frac{1+1/\alpha}{12}\qquad (0<\alpha\le\infty),
$$

with $1/\infty=0$. If $n(1-\rho)=o(\log n)$, the ratio converges to the displayed coefficient for each fixed order, uniformly over all hopping words. For example, every Tribonacci start attains it when $1-\rho=(\log\log n)/n$. For the actual Tribonacci chains put $\eta=-\log\rho$. Whenever $\eta\log^2 n\to0$, one has $E_\alpha(n)/\log n\to(1+1/\alpha)/12$. Taking the long-chain limit first, their minimum midpoint entropy grows at least on the scale $\eta^{-1/2}$. Subtracting the bounded parity term preserves these asymptotics.

**A clean block within the physical cut.** Let $H_0$ be the homogeneous path, $H$ the given path, $N=2n+1$, and $\epsilon=2(1-\rho^2)$. Row sums give $\|H-H_0\|\le\epsilon$. Write $S=\operatorname{sgn}H$, $S_0=\operatorname{sgn}H_0$. For small $\epsilon>0$ every coordinate vector satisfies

$$
 \|(S-S_0)e_i\|\le C(N^{-1/2}+\sqrt\epsilon).
$$

Indeed the clean eigenvalues are $2\cos(\pi k/N)$ and the squared coordinate weights are at most $2/N$. Their absolute energies are at least $4|k-N/2|/N$. Thus for $R_0(t)=(H_0-it)^{-1}$,

$$
 t^2\|R_0(t)e_i\|^2\le \frac4N\sum_{a=0}^{n-1}
 \frac{t^2}{t^2+[4(a+1/2)/N]^2}\le C(N^{-1}+t).
$$

The second bound follows by comparison with the integral of the decreasing summand. In the integral $S=(2/\pi)\int_0^\infty\operatorname{Re}(H-it)^{-1}\,dt$ the part below $\epsilon$ has multiplier of absolute value at most $\epsilon/\sqrt{\lambda^2+\epsilon^2}$, since $(2/\pi)\arcsin x\le x$. The resolvent identity at $t=\epsilon$ bounds the perturbed column norm there by twice the clean one. Above $\epsilon$ the column difference is bounded by $(\epsilon/t)\|R_0(t)e_i\|$, also for the conjugate resolvents. Integration over $[\epsilon,1]$ uses the displayed bound, and over $[1,\infty)$ it uses $\|R_0(t)\|\le1/t$. This proves the column estimate.

Use $r=2\lfloor\min(n,\epsilon^{-1})/4\rfloor$ sites on either side of the cut. On this rectangle the sign difference has Hilbert–Schmidt norm $O(1)$, since $r/N+r\epsilon=O(1)$. Write the distances of the row and column from their respective boundary sites as $p,q=0,\ldots,r-1$, so $i=n-p$ and $j=n+1+q$. Summing the clean sine eigenvectors gives

$$
 (S_0)_{ij}=\frac1N\left[
 \frac{\sin(\pi(i-j)/2)}{\sin(\pi(i-j)/(2N))}
 -
 \frac{\sin(\pi(i+j)/2)}{\sin(\pi(i+j)/(2N))}\right].
$$

Even on the full $n$ by $n$ cut this differs entrywise from $2\sin(\pi(i-j)/2)/(\pi(i-j))$ by $O(1/N)$. The function $\csc z-1/z$ stays bounded for $|z|\le\pi/2$, and $|\sin(\pi(i+j)/(2N))|\ge1/2$. Thus replacing the physical rectangle by this last kernel costs $O(1)$ in Hilbert–Schmidt norm. After diagonal sign changes its two nonzero parity blocks, with $m=r/2$, are

$$
 \left[\frac1{\pi(a+b+\nu)}\right]_{0\le a,b<m},\qquad
 \nu=\tfrac12,\ \tfrac32 .
$$

**Moments of the cross singular values.** Embed either block as a step kernel on unit cells in $[1,m+1]$. It differs from the integral kernel $1/[\pi(x+y)]$ by at most $C/(1+a+b)^2$ on cell $(a,b)$, so their Hilbert–Schmidt distance is bounded. The unitary change $x=e^s$ sends this integral operator to convolution by $k(t)=1/[2\pi\cosh(t/2)]$ restricted to $[0,\ell]$, $\ell=\log(m+1)$. Its norm is at most one by $\int k=1$. Its Hilbert–Schmidt norm is $O(\sqrt\ell)$, as is that of the step kernels. The physical cross rectangle is a contraction. For two such bounded operators at Hilbert–Schmidt distance $O(1)$, the traces of $(X^*X)^a$, $a\ge1$ integral, differ by $O_a(\sqrt\ell)$. Indeed $\|X^*X-Y^*Y\|_1\le(\|X\|_2+\|Y\|_2)\|X-Y\|_2$, and the higher powers telescope.

For the restricted convolution the trace of the $2a$th power divided by $\ell$ tends to $k^{*2a}(0)$. In the cyclic integral fix the $2a-1$ relative positions and integrate the common translation. Its allowed length divided by $\ell$ tends to one and is bounded by one. The product of kernels is integrable since $k$ is bounded and integrable. Its Fourier transform is $\widehat k(t)=\operatorname{sech}(\pi t)$, by $\int_0^\infty x^{-1/2-it}/(1+x)\,dx=\pi/\cosh(\pi t)$. Thus for any polynomial $P$ with $P(0)=0$, the two parity blocks give

$$
 \lim \frac{\operatorname{Tr}P(Z_r^*Z_r)}{\log L}
 =\frac1\pi\int_{\mathbb R}P(\operatorname{sech}^2(\pi t))\,dt ,
$$

where $Z_r$ is the actual cross rectangle. Here $\ell=\log L+O(1)$.

A cross singular value $z$ contributes $\varphi_\alpha(z)=h_\alpha((1-\sqrt{1-z^2})/2)$, where $h_\alpha(p)=\log(p^\alpha+(1-p)^\alpha)/(1-\alpha)$ with the continuous limits at one and infinity. This follows by diagonalizing the reduced Slater correlation matrix, since $C(I-C)=ZZ^*/4$ for the full sign cross block $Z$. Compressing $Z$ decreases each singular value, and $\varphi_\alpha$ is increasing. To approximate from below, truncate $\varphi_\alpha(\sqrt x)/x$ at height $B$ and extend the truncated function continuously to zero. Approximate it uniformly from below by polynomials, then multiply by $x$. Apply the moment limit and send the approximation error to zero and $B$ to infinity. The limiting lower coefficient is

$$
 \frac1\pi\int_{\mathbb R}\varphi_\alpha(\operatorname{sech}(\pi t))\,dt
 =\frac1{\pi^2}\int_0^\infty h_\alpha\bigl((1+e^v)^{-1}\bigr)\,dv
 =\frac{1+1/\alpha}{12}.
$$

For $\alpha\ne1,\infty$ the last integrand is $[\log(1+e^{-\alpha v})-\alpha\log(1+e^{-v})]/(1-\alpha)$, and $\int_0^\infty\log(1+e^{-v})\,dv=\pi^2/12$ by its alternating series. At $\alpha=1$ the integrand is $\log(1+e^{-v})+v/(1+e^v)$, whose two terms each integrate to $\pi^2/12$. At $\alpha=\infty$ only the first term remains.

**When the whole cut has the homogeneous coefficient.** Suppose $n(1-\rho)=o(\log n)$. The full cross block $Z$ is within Hilbert–Schmidt distance $O(\sqrt{1+n\epsilon})=o(\sqrt{\log n})$ of the clean one by the column estimate. For odd $n$, omitting one row and one column costs $O(1)$ in this norm because the block is a contraction. The same two parity kernels on the full clean cut have $\ell=\log n+O(1)$ and Hilbert–Schmidt norm $O(\sqrt{\log n})$. The trace-norm inequality above now gives the same polynomial moment limit for the full physical cut, with denominator $\log n$.

Small singular values matter particularly at low Rényi orders. For every $p>0$ the full cut satisfies

$$
 \sum_i s_i(Z)^p\le C_p\bigl(1+\log n+n\log(1/\rho)\bigr).
$$

To see this, order the sites by parity. The off-diagonal block of $H$ is bidiagonal, and its inverse entries are products of at most $n-1$ off-diagonal hoppings divided by at most $n$ diagonal hoppings. Thus their magnitudes are at most $\rho^{-2n}$, and all absolute energies lie in $[g,2]$ for $g=\rho^{2n}/n$.

In the sign integral, approximate each scalar integrand $\lambda/(\lambda^2+t^2)$ over $[0,g]$, over dyadic intervals $[a,2a]$ starting at $g$ up to a final endpoint $T\in[4,8)$, and over $[T,\infty)$. On each finite interval let $b$ be the midpoint of its range of $t^2$. Expand about the denominator $\lambda^2+b$, keeping $k$ terms of the geometric series. The error divided by the absolute original integrand is at most $(3/5)^k$, since $|t^2-b|/(\lambda^2+b)\le3/5$, also on the first interval by $|\lambda|\ge g$. On the last interval expand in $\lambda^2/t^2\le1/4$. Because the scalar integrand has constant sign, integration and the spectral theorem give operator error at most $(3/5)^k$ for the sign itself.

After integration, each finite interval gives a rational function of $H$ with poles at $\pm i\sqrt b$ of orders at most $k$. For either pole $z$ the cross block of $R=(H-z)^{-1}$ has rank at most one by Schur inversion across the single connecting bond. If $Q$ projects onto the left half, the ranges of $QR^j(1-Q)$ for $1\le j\le k$ lie in the span of $(QRQ)^h\operatorname{ran}(QR(1-Q))$, $0\le h<k$, by multiplying out once at each step. Partial fractions therefore give cross rank at most $2k$ per interval. The tail gives a polynomial of degree at most $2k-1$ in the tridiagonal $H$ and has cross rank at most $2k$ by bandwidth. With $D=O(1+\log(1/g))$ intervals, all singular values beyond index $2kD$ are at most $(3/5)^k$. Summing in groups of $2D$ proves the bound.

Under the stated growth condition the right side is $O_p(\log n)$. Choose $0<p<\min(2,2\alpha)$, so $\varphi_\alpha(z)=o(z^p)$ at zero, including the logarithm at order one. For every $\eta>0$ the truncated-ratio approximation above gives a polynomial $P(0)=0$ with $|\varphi_\alpha(z)-P(z^2)|\le\eta z^p$ on $[0,1]$. Indeed a large truncation height affects only small $z$, and the uniform approximation to the truncated ratio contributes an error times $z^2$. The resulting trace error is $O_p(\eta\log n)$, and $\operatorname{sech}^p(\pi t)$ is integrable on the limiting side. Sending $\eta$ to zero gives the stated coefficient for every hopping word in this regime, including every Tribonacci start. Here $\log L/\log n\to1$. [Cross singular values and midpoint entropy](ch39-s05-s08-s07-s02-midpoint-clt.md)

**How far the Tribonacci chain stays close to the homogeneous chain.** Write $\eta=-\log\rho$. On any segment of $m$ bonds choose positive numbers $d_i$ by taking $d_1=1$ at its first site and $d_{i+1}=t_i/d_i$ for hopping $t_i$. Each $\log d_i$ is, up to sign, $\eta$ times the alternating charge of a prefix of the segment. The frozen interval bound gives $|\log d_i|\le C\eta\log^2(m+2)$ at every start. [@thm-ch39-p2e-tribonacci-uniform-log-squared]

On the full chain this writes $H=D H_0 D$, $D=\operatorname{diag}(d_i)$. Suppose $\delta=C\eta\log^2(2n+2)\to0$. Then $\|D^{\pm1}-I\|=O(\delta)$ and the gap is at least $c/n$ by $H^{-1}=D^{-1}H_0^{-1}D^{-1}$. In the preceding rational approximation use $g=c/n$, giving $\sum_i s_i(Z)^p=O_p(\log n)$ for every $p>0$. The two full cross blocks now differ in trace norm by $O(1+\delta\log n)$. Indeed

$$
 (H-it)^{-1}=D^{-1}(H_0-itD^{-2})^{-1}D^{-1}.
$$

On $1/n\le t\le1$ the middle inverse has norm at most $\|D\|^2/t$ by its imaginary part. The resolvent identity bounds the difference from the clean resolvent by $O(\delta/t)$, including the two outer factors. The real cross blocks have rank at most two each. Below $1/n$ the gaps bound both resolvent norms by $O(n)$, and above one their real parts have norm at most $2/t^2$. Integrating proves the trace-norm estimate. Telescoping moments of the two contractions now costs $o(\log n)$, so the entropy approximation gives $E_\alpha(n)/\log n\to(1+1/\alpha)/12$ uniformly in the start whenever $\eta\log^2 n\to0$.

Even if the chain is arbitrarily long, the same control on a segment about the midpoint gives absolute constants $c,C'>0$ such that for small $\eta$

$$
 E_\alpha(n)\ \ge\ c\min\{\log n,\eta^{-1/2}\}-C' \qquad(0<\alpha\le\infty).
$$

To see this, fix an odd separation $l\ge3$ with $l\le n/3$ and $C\eta\log^2(3l+2)\le1$. For each pair $x\le n<y$ at this separation take the segment $[x-l,y+l]$. There $e^{-1}\le d_i\le e$. After the diagonal change above the interior hoppings are one and, at $1/l\le t\le2/l$, the diagonal imaginary masses $\tau_i=t/d_i^2$ lie between $e^{-2}/l$ and $2e^2/l$. Extend $D$ by one outside the segment. Eliminating either exterior adds a nonnegative mass at its boundary, by the positive determinant recurrence for the imaginary resolvent.

Eliminating $l$ buffer sites towards $x$ or $y$ sends this arbitrary incoming mass into a bounded interval independent of $l$. For a unit bond the recursion is $v\mapsto1/(\tau_i+v)$, represented by $\left(\begin{smallmatrix}0&1\\1&\tau_i\end{smallmatrix}\right)$. A product of $l$ such matrices has norm at most $(1+2e^2/l)^l$. Pairing successive factors gives matrices with diagonal entries at least one and off-diagonals at least $e^{-2}/l$. The product of the $\lfloor l/2\rfloor$ pairs therefore has every entry bounded below by an absolute constant. A remaining factor interchanges the rows or columns and adds a nonnegative multiple of one to the other, preserving this bound. The ratio of the two output coordinates stays bounded for every nonnegative input.

The interval $[x,y]$ now has bounded additional masses at both ends. Its positive determinant for the imaginary resolvent is bounded above independently of $l$: the interior continuant matrices $\left(\begin{smallmatrix}\tau_i&1\\1&0\end{smallmatrix}\right)$ have product norm at most $(1+2e^2/l)^{l+1}$, and the two endpoint factors are bounded. The endpoint cofactor has magnitude one since the interior bonds are one. Restoring $d_x^{-1}d_y^{-1}$ gives $|\operatorname{Re}(H-it)^{-1}_{xy}|\ge c_0>0$ on the chosen frequency interval. Here the odd separation makes the entry real, with the same sign at every positive frequency by the cofactor formula above. Integration yields $|S_{xy}|\ge c_1/l$. Exactly $l$ such pairs cross the midpoint at separation $l$. Summing their squares over the allowed odd separations gives $\|Z\|_2^2\ge c_2\min(\log n,\eta^{-1/2})-C_2$. Finally every order has $\varphi_\alpha(z)\ge\varphi_\infty(z)\ge z^2/4$. Thus the macroscopic Tribonacci lower edge divided by $\log(1/(1-\rho))$ diverges when the length limit is taken first. Its precise growth on the larger scale remains open.
:::
