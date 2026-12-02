# O.2.8 Maximal cut entropy of half-filled open chains {#sec-ch39-s05-s08-s08-maximal-cut-entropy}

::: {.remark #rem-ch39-p2e-tribonacci-maximal-entropy-coefficient title="The Maximal-Cut Entropy Coefficient of Actual Half-Filled Tribonacci Chains"}
**Manual derivation.** Fix $0<\rho<1$. Take an actual even open Tribonacci chain starting at any site $s\ge0$. Its $N$ sites are joined by $N-1$ consecutive bonds from the infinite Tribonacci word $W$, with hoppings $\rho^2,\rho,1$ on $A,B,C$, respectively. At half filling, let $S_s(N,m)$ be the entropy of the first $m$ sites, where $1\le m<N$. Set $d=\min(m,N-m)$ and $\Lambda=\beta^4$, where $\beta>1$ satisfies $\beta^3=\beta^2+\beta+1$. All logarithms are natural. There is a constant $C_\rho$ depending only on $\rho$ such that

$$
\begin{aligned}
S_s(N,m)&\le \frac{\log 2}{\log\Lambda}\log(2+d)+C_\rho,\\
\left|\max_{1\le m<N}S_s(N,m)-\frac{\log 2}{\log\Lambda}\log N\right|&\le C_\rho .
\end{aligned}
$$

The constant is uniform over starts, even lengths, and cuts. See the half-filling conventions and the centered-palindrome lower bound. [@rem-ch39-p2e-tribonacci-half-filled-interval] [@rem-ch39-p2e-tribonacci-centered-palindrome-entropy]

**The sign cross block and entropy.** Let $H$ be the zero-diagonal hopping matrix, $Q$ the coordinate projection onto the physical left side, and $Q^\perp=I-Q$. The zero-energy determinant of the even path has a single nonzero matching term from pairing successive sites. Alternating site signs pair positive and negative energies, so the half-filled occupied projection is $P_-=(I-\operatorname{sgn}H)/2$. Set $Z=Q\operatorname{sgn}(H)Q^\perp$ and write $C=QP_-Q$ on the left space. The projection identity gives $C(I-C)=ZZ^*/4$. For $h(u)=-u\log u-(1-u)\log(1-u)$ with continuous endpoint values, this yields

$$
S_s(N,m)=\sum_i\varphi(s_i(Z)),\qquad
\varphi(z)=h\!\left(\frac{1+\sqrt{1-z^2}}2\right),\qquad 0\le z\le1 ,
$$

where $s_i$ are singular values. The two complementary occupancies recovered from $C(I-C)$ give the same value of $h$. The occupied cross block is $-Z/2$. With $u=\sqrt{1-z^2}$, one has $\varphi'(z)=z\,\operatorname{atanh}(u)/u\le1$, since comparing derivatives gives $\operatorname{atanh}(u)\le u/\sqrt{1-u^2}$. The trace-norm variation bound for singular values thus bounds the entropy difference by the trace norm of the difference of the sign cross blocks. The same formula applies to the pure Slater projection $(I-\Sigma)/2$ of any self-adjoint sign involution $\Sigma^2=I$. Both sides have the same nonzero cross singular values and hence the same entropy. Write $\|\cdot\|_1$ for the trace norm and $\|\cdot\|$ for the operator norm.

**Actual frequency bands and the shorter side.** It suffices to consider large $d$, since $S_s(N,m)\le d\log 2$. Use the substitution from Appendix O.2.7,

$$
R(A)=ABACABABACABA,\qquad R(B)=ABACABACABA,\qquad R(C)=ABACABA .
$$

Choose $K=\lfloor \log_\Lambda((d-1)/16)\rfloor$. In the decomposition $W=D_K R^K(W)$, the initial word $D_K=R(C)\cdots R^K(C)$ satisfies $|D_K|<3\Lambda^K$, and every level-$K$ tile has fewer than $2\Lambda^K$ bonds. The global cut bond $b=s+m-1\ge d-1$ therefore lies in a regular tile beyond $D_K$. This tile and both its neighbors lie entirely within the actual chain. If the tile is the first regular one, its left neighbor is the last tile $R^K(C)$ of $D_K$. The outer ends of the three tiles extend by at most $4\Lambda^K$ bonds in either direction from the cut bond, and the actual chain has at least $d-1$ bonds on each side. Apply the broad-band comparison in Appendix O.2.7 by eliminating sites inside the three tiles only, retaining their endpoints and every site and hopping in the actual exterior. The level-$k$ grid consists of the remaining sites in the three tiles. Its bonds are complete spans $R^k(X)$. [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]

On the level-$k$ grid, $k<K$, let $p_k$ denote the bond containing the cut, with grid endpoints $p_k,p_k+1$. Its enclosing $R$ image has a complete image on each side. The zero-based $C$ bond indices in the three images are $(3,9),(3,7),(3)$, respectively. Between the nearest bracketing $C$ bonds $i\le p_k-2$ and $j\ge p_k+2$ there are boundedly many $C$ bonds. Both $A$ attachments of each such dimer and all their endpoints are interior to the buffer. In coordinates where the crossed $R$ image has bond interval $[0,r)$, the preceding image has its last $C$ at $-4$ and the next image has its first $C$ at $r+3$. When the $A$ attachments of the dimers from $i$ to $j$ are detached, keep the components containing $p_k$ or $p_k+1$. Gaps of $4,6,7$ between consecutive $C$ bonds leave $B,BAB,BAAB$, respectively. A cut on a deleted $A$ attachment keeps both incident components, which together have at most seven sites. Columns of the normalized zero-energy lift $V_k$ have disjoint supports, and each reaches only into the spans incident to its seed. Only the two columns at $p_k,p_k+1$ can straddle the physical cut. The lifts of other components lie entirely on their respective sides.

Use the gauge $(-1)^{\lfloor x/2\rfloor}$ on physical sites and their seed coordinates, with $x$ the physical site index. Use this gauge for $H,Z$ below. It preserves the entropy and the cross singular values. The lift coefficients are then nonnegative. A level-$k$ bond starting at $x$ has hopping sign $(-1)^x$, since an odd span of length $\ell$ has original effective sign $(-1)^{(\ell-1)/2}$ and its two site gauges have product $(-1)^{x+(\ell-1)/2}$. Physical parity alternates along each grid because its spans have odd length. With the O.2.7 exponents $c_k=2k^2+4k$, $b_k=c_k+2k+1$, and $a_k=b_k+1$, define $t_k=\rho^{c_k-k}/m_k$, where $m_k$ is the minimum squared norm of an unnormalized interior lift column. Fix a sufficiently large integer $k_0$ depending only on $\rho$. On $[t_{k+1},t_k]$ the operator error in the normalized Schur resolvent, multiplied by $t$, is $O_\rho(\rho^{k+3})$. The corresponding error for detaching the bracketed dimers is $O_\rho(\rho^{k-1})$. The Schur error is controlled by $t\|D_{\rm el}^{-1}\|$, with $\|D_{\rm el}^{-1}\|=O_\rho(m_k\rho^{-b_{k-1}})$ for the eliminated interiors of complete spans. A normalized dimer has magnitude $f\asymp_\rho\rho^{c_k}/m_k$ and attachment norm $\delta=O_\rho(\rho^{a_k}/m_k)$. The dimer block inverse gives $\delta^2/(ft)+2\delta/f+(\delta/f)^2$, using the bound $1/t$ for the actual self-adjoint complement. Substitution at the two band edges gives the exponent differences $c_k-k-b_{k-1}=k+3$ and $2a_k-c_k-(c_{k+1}-(k+1))=k-1$, respectively. The estimates are uniform in the actual exterior. The complex physical cross resolvent has rank at most one from the single cut hopping, and its real part has cross rank at most two. The lifted selected components give cross rank at most seven. The rank bounds and $\log(t_k/t_{k+1})=O_\rho(k+1)$ convert the band error to a trace-norm estimate.

On the selected components use the limiting hopping magnitudes $1$ for $C,B$ and $\rho$ for $A$, with the alternating signs, and set the sign matrix to zero on its kernel. The O.2.7 band extension costs $O_\rho(\rho^k)$, and the limiting polar factors cost $O_\rho(\rho^{4k+2})$. Let $U_k$ be the resulting selected sign and $W_k$ its actual normalized lift columns. Integrating at each nonzero energy gives $\operatorname{sgn}H=(2/\pi)\int_0^\infty\operatorname{Re}(H-it)^{-1}\,dt$. In the same gauge as $Z$, the band integral satisfies

$$
\left\|\frac{2}{\pi}\int_{t_{k+1}}^{t_k}
 Q\operatorname{Re}(H-it)^{-1}Q^\perp\,dt
 -QW_k U_k W_k^*Q^\perp\right\|_1
 \le C_\rho(k+1)\rho^{k-1}.
$$

The comparison uses only the local estimates in complete tiles, so it applies at every cut buffered as above. [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]

The inverse bound used here follows by the direct-sum span argument of Appendix O.2.7. At elimination level $j<k$ each interior pivot has inverse norm at most $\rho^{-b_j}/(1-\rho)$ by bidiagonal inversion. Its lift back into the eliminated coordinates has squared norm at most $M_j$. At the physical buffer endpoints the one-sided columns only reduce this bound. The block inverse formula sums these lifted pivot inverses and gives $(1-\rho)^{-1}\sum_{j<k}M_j\rho^{-b_j}=O_\rho(m_k\rho^{-b_{k-1}})$. Exterior coordinates are retained throughout and never enter this direct sum. [@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient]

Keep the bands $k_0\le k\le K-2$. Above $t_{k_0}$ the real resolvent has norm at most $2/t^2$ and cross rank at most two, giving integral trace norm $O_\rho(1)$. Below $t_{K-1}$ put $J=\lfloor(K-1)\log\Lambda\rfloor$ and use the critical scale $T_J=\exp[-a_\rho J^2]$ of O.2.6, where $a_\rho=2\log(1/\rho)/(\log\Lambda)^2$. Then $t_{K-1}\le\rho^{2(K-1)^2}\le T_J$. Let $I_{\rm short}$ be the shorter actual side, a contiguous site interval, and $H_{I_{\rm short}}$ its hopping matrix after deleting the cut bond. The low-frequency sign integral has absolute spectral multiplier bounded by $T_J/\sqrt{\lambda^2+T_J^2}$. Let $J_{\rm short}$ include the shorter side's coordinates. Gram comparison bounds the trace norm of the low-frequency cross block by $\|T_J(H-iT_J)^{-1}J_{\rm short}\|_1$, taking the adjoint if the shorter side supplies the rows. This column operator differs from the embedded shorter-side resolvent by rank at most one, since that side meets its exterior through only the cut bond. Singular-value interlacing, $\|T_J(H-iT_J)^{-1}\|\le1$, and the localized trace estimate of O.2.6 give

$$
\left\|\frac{2}{\pi}\int_0^{t_{K-1}}Q\operatorname{Re}(H-it)^{-1}Q^\perp\,dt\right\|_1
\le 1+\operatorname{Tr}\frac{T_J}{\sqrt{H_{I_{\rm short}}^2+T_J^2}}
\le C_\rho(1+d e^{-J})=O_\rho(1).
$$

The local estimate includes odd shorter sides, and $d=O(\Lambda^K)$. The actual full chain can be much longer than the buffer. Summing the band errors and including both frequency tails gives the following bound. [@rem-ch39-p2e-tribonacci-log-interval-entropy]

$$
\left\|Z-\sum_{k=k_0}^{K-2}Q W_k U_k W_k^*Q^\perp\right\|_1=O_\rho(1).
$$

**Kernels and rotations on the full grid.** On each level-$k$ buffer grid, construct a separate block model by detaching the $A$ attachments of all $C$ dimers. The interior components are $C,B,BAB,BAAB$, with $AB,BA$ left over at the ends. Give the outermost $A$ in each end component magnitude $\sqrt{2}\rho$, use the limiting magnitudes above for the other bonds, and keep the alternating site signs. Let $D_k^{\rm model}$ be the direct sum of the component signs, zero on their kernels. A gap of seven occurs precisely across a junction of two $R$ images. The middle site of each $BAAB$ is therefore a level-$(k+1)$ junction. Put $\gamma=1+2\rho^2$, $q=\gamma^{-1/2}$, and $\alpha=\rho q$. The unit kernel vector for $BAAB$ has entries $(\alpha,q,\alpha)$ at seed offsets $-2,0,2$, with the other entries zero. Each end component has a unit kernel vector with entries $(q,\sqrt{2}\alpha)$ at offsets $0,2$ measured inward from the endpoint. These vectors solve the zero-energy equations directly because successive hopping signs are opposite. The parity blocks of $B,C,BAB$ are invertible. Each of the three odd-site component types $AB,BA,BAAB$ has a one-dimensional kernel. The end components lie wholly inside their respective outer tiles, away from the cut. Put the unit kernel columns in the order of the level-$(k+1)$ seeds to form the isometry $B_k$. Thus

$$
D_k^{\rm model}B_k=0,\qquad (D_k^{\rm model})^2=I-B_kB_k^*.
$$

The actual normalized lifts satisfy $V_{k+1}=V_k L_{k\to k+1}$, with $V_k$ restricted to buffer columns and $L_{k\to k+1}$ the normalized zero-energy refinement between the two grids. For an interior seed, the raw coefficients at $0,\pm2$ are $1,\rho,\rho$. Measured inward from either end of an image, the first pair of bonds is $AB$ and the second is $AC$, so every other raw coefficient is at most $\rho^{2k+3}$. The squared-norm recursion gives interior masses $g_k(U,V)\asymp_\rho\gamma^k$ and the ratio $g_{k+1}(U,V)/g_k(U',V')=\gamma+O_\rho(\rho^{4k+2})$ for any interior types. The endpoint mass is $u_k(X)=(1+g_k(X,X))/2$. The first two actual normalized endpoint coefficients are $\sqrt{u_k(A)/u_{k+1}(X)}$ and $\rho\sqrt{g_k(A,B)/u_{k+1}(X)}$. They approach $q$ and $\sqrt{2}\alpha$, respectively, with errors $O_\rho(\rho^{4k+2}+\gamma^{-k})$. The other coefficients are still $O_\rho(\rho^{2k+3})$, since their normalizing mass ratios are uniformly bounded. Each column has boundedly many entries. The Euclidean distance between an actual unit refinement column and its counterpart in $B_k$ is thus at most

$$
\epsilon_k=C_\rho(\rho^{2k+3}+\gamma^{-k}),\qquad
\sum_{k\ge k_0}\epsilon_k<\infty .
$$

[@rem-ch39-p2e-tribonacci-log-entropy-lower] [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]

For example, let $G=g_k(U',V')$ be the squared norm at the first inward offset-two site, and $g=g_k(X,X)$ for the finer span at the endpoint. The two squared coefficients are $u_k(X)/u_{k+1}(Y)$ and $\rho^2G/u_{k+1}(Y)$. Substituting $u_j(X)=(1+g_j(X,X))/2$, using $g/G=1+O_\rho(\rho^{4k+2})$, $g_{k+1}(Y,Y)/G=\gamma+O_\rho(\rho^{4k+2})$, and $G^{-1}=O_\rho(\gamma^{-k})$, gives $q^2$ and $2\alpha^2$ with the stated error. Taking square roots preserves that order for fixed $\rho>0$. Reversing the palindrome gives the same two ratios at the other endpoint. The extension on every fine span is uniquely determined by its two endpoint values. Thus extension in two stages and extension in one stage agree on each span and on the retained exterior sites. Normalizing each intermediate column introduces exactly the finer-to-coarser norm ratio used here.

Both unit vectors for each seed lie in the same actual support, which contains finer grid sites of the seed's physical parity only. An image to either side has at most thirteen bonds, so the support extends at most twelve grid steps from the seed in each direction. It has at most thirteen coordinates and diameter at most twenty-four. The supports for different seeds are disjoint. In the plane spanned by the two vectors use the orthogonal rotation that sends the model unit vector to the actual one, acting as the identity on the remaining coordinates. Use the identity if the vectors coincide. The operator norm of a rotation minus the identity is the distance between these unit vectors, $2\sin(\theta/2)$. Taking the direct sum of the rotations gives $E_k$, with

$$
E_k B_k=L_{k\to k+1},\qquad
\|E_k-I\|\le\epsilon_k,\qquad
(E_k)_{ij}=0\quad (|i-j|>24) .
$$

The rotations commute with physical parity, and $B_k$ preserves the seed parity.

**The finite model and the physical cross block.** The level-$(K-1)$ grid has three complete $R$ images as its bond word. The three odd bond counts sum to an odd number, so the grid has an even number of sites, at most forty. Pair successive sites and take the two-site exchange on each pair as the terminal sign $\Sigma_{K-1}$. Recurse downwards by setting

$$
X_k=D_k^{\rm model}+B_k\Sigma_{k+1} B_k^*,\qquad
\Sigma_k=E_k X_k E_k^*,\qquad k=K-2,\ldots,k_0 .
$$

The two summands act on orthogonal subspaces, so $X_k$ and $\Sigma_k$ are self-adjoint involutions. They anticommute with parity on their respective grids. Their diagonals vanish and their positive and negative eigenspaces have the same dimension. The model occupied projection is $(I-\Sigma_k)/2$. The cross-block estimate below relates it to the actual occupied projection $P_-$.

Expanding the recursion with $V_k E_k B_k=V_{k+1}$ gives

$$
V_{k_0}\Sigma_{k_0}V_{k_0}^*
=\sum_{k=k_0}^{K-2} V_k E_k D_k^{\rm model} E_k^* V_k^*
  +V_{K-1}\Sigma_{K-1}V_{K-1}^* .
$$

The terminal term has norm at most one and rank at most forty. The block $Q V_k D_k^{\rm model} V_k^*Q^\perp$ receives contributions only from the components containing $p_k$ or $p_k+1$, so it is exactly the band model $Q W_k U_k W_k^*Q^\perp$. The lifts of the end components and of all other components stay on their respective sides. Replacing $D_k^{\rm model}$ by its conjugate under $E_k$ gives a difference $\Delta_k$ of norm at most $2\epsilon_k$. Each component has at most five sites, so $D_k^{\rm model}$ has bandwidth at most four and $\Delta_k$ has bandwidth at most $24+4+24=52$. In $Q V_k\Delta_k V_k^*Q^\perp$, the left projection keeps grid rows only for $i\le p_k+1$, and the right projection keeps grid columns only for $j\ge p_k$. With $|i-j|\le52$, the contributing rows lie in $[p_k-52,p_k+1]$ and columns in $[p_k,p_k+53]$, at most fifty-four of each. The lifts are isometries, so this cross error has trace norm at most $108\epsilon_k$. Summation shows that $Z$ differs from $Q V_{k_0}\Sigma_{k_0}V_{k_0}^*Q^\perp$ by $O_\rho(1)$ in trace norm.

Let $Q_k$ be the projection onto the level-$k$ seeds at physical coordinates $x\le b$. Clip the at most two columns of $V_{k_0}$ that straddle the physical cut to their seed sides and renormalize them. Each seed entry is nonzero, so the operation is defined. The clipped lift $\widehat V$ is still an isometry and satisfies $Q\widehat V=\widehat V Q_{k_0}$. The difference $V_{k_0}-\widehat V$ has rank at most two and norm at most two. Expanding the difference of the two conjugated signs gives two terms of trace norm at most four each because $\|\Sigma_{k_0}\|=1$. Consequently

$$
\left\|Z-Q\widehat V\Sigma_{k_0}\widehat V^*Q^\perp\right\|_1=O_\rho(1).
$$

The clipped left and right isometries preserve the nonzero cross singular values. The physical cut entropy is therefore bounded by the seed-cut entropy of $\Sigma_{k_0}$ plus $O_\rho(1)$.

**The entropy increment at one level.** Let $S_k$ be the entropy of the pure projection of $\Sigma_k$ at $Q_k$. First compare $\Sigma_k$ to $X_k$. Factor $E_k$ into rotations entirely on one side and rotations that cross the seed cut. Their disjoint supports make the two factors commute. The first factor acts orthogonally on each side separately and preserves the cross singular values. Write $E_\times$ for the crossing factor. Each crossing support has diameter at most twenty-four, so all these supports lie within twenty-four grid sites on each side of the cut. Put $\mathcal E=E_\times-I$, which has norm at most $\epsilon_k$ and has entries only in those rows and columns. For any contraction $X$,

$$
\begin{aligned}
\|Q_k(E_\times X E_\times^*-X)(I-Q_k)\|_1
 &\le \|Q_k\mathcal E\|_1+\|\mathcal E^*(I-Q_k)\|_1\\
 &\le 48\epsilon_k .
\end{aligned}
$$

The first term comes from $\mathcal E X E_\times^*$ and the second from $X\mathcal E^*$. This estimate allows $B_k\Sigma_{k+1}B_k^*$ to connect arbitrarily distant components. Applying it to $X_k$ and using the entropy Lipschitz bound charges at most $48\epsilon_k$ for the rotations.

Now consider $X_k$. The nonzero local sign modes in a whole component have occupancies zero or one. The coarse pure projection acts on the component kernels through $B_k$. For a seed cut between components, local changes of basis on each side to these modes and kernel coordinates give entropy exactly $S_{k+1}$. When the cut splits a component, choose one side for computing entropy, using purity to equate the two sides. For $BAAB$ choose the side omitting its middle seed. For an even-site component choose the side with the shorter slice of that component. The whole components on the chosen side then contain exactly the coarse seeds on that side. Their joint marginal entropy is $S_{k+1}$, because the nonzero local modes contribute zero and the kernel compression is the corresponding coarse compression. Adding the slice of the split component increases the entropy by at most its own marginal entropy. In fact, for a covariance $C_0$ split into two coordinate sets, diagonalize the two diagonal blocks in their own bases. Scalar concavity applied to the diagonal entries in these bases and the spectral decomposition of $C_0$ gives $\operatorname{Tr} h(C_0)\le \operatorname{Tr}h(C_{0,11})+\operatorname{Tr}h(C_{0,22})$.

Specifically, a detached attachment is a cut between components. In bond order the possible slice sizes on the chosen side are $1$ for $C$ and $B$, $1,2,1$ for $BAB$, and $1,2,2,1$ for $BAAB$. The end components $AB$ and $BA$ lie beyond the bracketing dimers. This exhausts the bond positions of the fine-grid cut.

A one-site slice costs at most $\log 2$. A two-site slice is an outer $B$ pair of $BAAB$ or one of the two pairs in a middle split of $BAB$. Each orientation can occur. The kernel of $BAAB$ corresponds to a single coarse seed, whose diagonal entry in the coarse sign is zero. Thus the compression of $B_k\Sigma_{k+1}B_k^*$ to that component vanishes. The $BAB$ component has no kernel. Chirality gives diagonal occupancies $1/2$ at the two sites. After factoring out the overall first-bond sign, the even-row, odd-column hopping blocks for $BAAB$ and $BAB$ are

$$
F_5=\begin{pmatrix}1&0\\-\rho&\rho\\0&-1\end{pmatrix},
\qquad
F_4=\begin{pmatrix}1&0\\-\rho&1\end{pmatrix}.
$$

The eigenvalues of $F_5^*F_5$ in the symmetric and antisymmetric directions are $1,\gamma$, so both diagonal entries of $(F_5^*F_5)^{-1/2}$ are $(1+q)/2$. The first and last rows of $F_5$ are $(1,0),(0,-1)$, which give absolute sign entries $a_5=(1+q)/2$ on both outer $B$ pairs. The orthogonal polar factor of $F_4$ is $(4+\rho^2)^{-1/2}\begin{pmatrix}2&\rho\\-\rho&2\end{pmatrix}$, since its transpose times $F_4$ is symmetric positive definite. Both $B$ pairs therefore have absolute sign entry $a_4=2/\sqrt{4+\rho^2}$. Reversing the overall sign or reflecting the component preserves these magnitudes. The two-site occupied compressions have eigenvalues $(1\pm a_i)/2$. Throughout $0<\rho<1$, one has $a_5\ge(1+1/\sqrt3)/2>11/14$ and $a_4\ge 2/\sqrt5>11/14$, so the slice entropy satisfies

$$
2h((1-a_i)/2) \le 2h(3/28)<\log 2 .
$$

The last strict inequality is equivalent to the integer inequality $28^{28}<2^{14}\,3^3\,25^{25}$. Both end components are intact at the cut. Hence $S_k\le S_{k+1}+\log 2+48\epsilon_k$ at every level. The forty-site bound controls the terminal entropy, and the summable rotation errors give $S_{k_0}\le K\log 2+O_\rho(1)$.

**Taking the maximum.** The model comparison and $K\le \log_\Lambda(2+d)$ give the upper bound for each physical cut. The centered-palindrome result gives actual entropy at least $L\log 2-O_\rho(1)$ at the center of a complete $R^L(C)$ in any actual even chain, uniformly over its exterior. Every regular level-$(L+1)$ tile contains $R^L(C)$. Any bond interval of length at least $7\Lambda^{L+1}$ contains a complete regular tile, since the initial word has fewer than $3\Lambda^{L+1}$ bonds and each regular tile fewer than $2\Lambda^{L+1}$. Take the largest integer $L$ with $7\Lambda^{L+1}\le N/3-2$. Then $L=\log_\Lambda N+O(1)$, and this gives the lower bound with the same coefficient in the middle third of the chain at every start. For the upper bound on the maximum use $d\le N/2$ and absorb bounded chain lengths into the constant. This yields the stated $O_\rho(1)$ remainder. [@rem-ch39-p2e-tribonacci-centered-palindrome-entropy]
:::
