# J.7 Exact success rates for heralded cube conversions {#sec-heralded-cube-conversions}

A device receives $n$ identical copies of a pure qubit at an unknown vertex of the Bloch cube. It may report failure. When it reports success, it must return $m$ perfect copies of the antipodal qubit. What is its greatest success probability on the least favorable vertex? For eight inputs and ten outputs the answer is $4/5$. The same two-dimensional calculation works for arbitrary positive integers $n,m$. The underlying graph and the reversible six-copy case appear in [§39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#thm-klein64-reversible-cube-code).

::: {.theorem #thm-klein64-heralded-copy-frontier title="Optimal heralded cube antipode rates" status="written-proof" proof="pf-klein64-heralded-copy-frontier" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7429598049" request="https://github.com/the-omega-institute/trureturing-requests/issues/1534"}
Put $a=\sqrt{2/3}$, $b=1/\sqrt3$, $g=(a^n,b^n)$, and $s=n+m$. The convex sets $C_k$ repeat with period twelve. If $k\equiv3\pmod6$, take the closed disk of radius $1/\sqrt3$ centered at zero. Otherwise, for both values $\beta=c\pm\sqrt{c^2+3}$ with $c=\cos(k\pi/2)$, take the convex hull of the points
$$
\left(\frac{\pm\sqrt{3+2\beta\cos(k\pi/6)}}3,\frac\beta3\right).
$$
Let $D=\{x:1+3x\cdot y\ge0\text{ for every }y\in C_n\}$ and $E=\operatorname{diag}(a^m,b^m)C_s$. Writing $h_H(w)=\max_{x\in H}w\cdot x$, the optimal probability is
$$
p_{n,m}=\min\!\left(1,\inf_{h_D(w)>h_E(w)}\frac{h_D(w)-w\cdot g}{h_D(w)-h_E(w)}\right).
$$
The infimum over an empty set is $+\infty$. Equivalently, $p_{n,m}$ is the largest $p\in[0,1]$ with $g\in(1-p)D+pE$.
:::

::: {.proof #pf-klein64-heralded-copy-frontier}
Choose a unit spinor for each vertex $i$, with overlap phase $z_{ij}$ on each nonorthogonal pair. Let the Hermitian matrices $A_k,B_k$ have entries $z_{ij}^k$ respectively at Hamming distances one and two, and zeros elsewhere. Their overlap moduli are $a,b$, while opposite vertices are orthogonal. Thus the input Gram matrix is $G_n=I+a^n A_n+b^n B_n$ and the output Gram matrix is $\overline{G_m}$ in the spin-flipped representatives. In an isometric dilation the successful output at $i$ is its prescribed pure state times an environment vector. The Gram matrix $T$ of these vectors is positive, its diagonal gives the individual success probabilities, and the failure Gram matrix is $G_n-\overline{G_m}\circ T\succeq0$, with $\circ$ denoting entrywise product. Conversely, factor both positive matrices into Gram vectors, attach orthogonal success and failure flags, and extend the resulting isometry from the input span. [Success Gram criterion](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7429317615)

Average the instrument over proper cube rotations. All vertices then have the same success probability $p$, at least the original minimum. If a spinor rotates to $d_i\psi_{Ri}$, each distance-class phase transforms as $z_{Ri,Rj}=d_i\bar d_j z_{ij}$. Averaging $T$ with the $(n+m)$th power of these phases preserves both positivity conditions. Each of the two directed distance classes is transitive and includes the reverse of each edge. Hence for $p>0$ the averaged $T/p$ has unit diagonal and entries $xz_{ij}^{s}$ or $yz_{ij}^{s}$ on the respective classes, with $x,y$ real. The free antipodal entries drop out of the failure matrix. The attainable $(x,y)$ are exactly the pairs $(\operatorname{tr}(\tau A_s),\operatorname{tr}(\tau B_s))/3$ for density matrices $\tau$. Averaging $8\tau$ sets its diagonal to one. Each distance class has 24 ordered edges, giving the factor three. Conversely take $\tau=T/(8p)$.

Two paths of length one lead to each distance-two neighbor, with triangle phases $\pm\pi/6$. Two paths of length-two edges through the same tetrahedron have phases $\pm\pi/2$. Counting closed two-step paths gives
$$
A_k^2=3I+2\cos(k\pi/6)B_k,\qquad B_k^2=3I+2\cos(k\pi/2)B_k.
$$
When $\cos(k\pi/6)\ne0$ the two matrices commute. Both roots $\beta$ occur since $B_k$ has trace zero. Conjugating by Hamming parity fixes $B_k$ and negates $A_k$, so every nonzero square root occurs with both signs on its $\beta$ eigenspace. Their joint expectations give the polygon above. At the exceptional residues $A_k^2=B_k^2=3I$ and $A_kB_k+B_kA_k=0$. Indeed, the four mixed paths to a distance-one neighbor sum to $4\cos(k\pi/6)$ times its edge phase. For an antipodal pair $i,-i$, intermediate vertices $j,-j$ give opposite amplitudes because $P_j+P_{-j}=I$ and the endpoints are orthogonal. Their moduli are equal and $k$ is odd. Thus $uA_k+vB_k$ has extreme eigenvalues $\pm\sqrt{3(u^2+v^2)}$ for $(u,v)\ne0$, giving the disk after division by three.

The failure matrix is $(1-p)I+(a^n-pa^m x)A_n+(b^n-pb^m y)B_n$. Testing it against all density matrices gives $g\in(1-p)D+pE$ for $p<1$. At $p=1$ a positive failure matrix has zero trace and hence vanishes, so $g\in E$. At $p=0$ the input Gram is positive. The pairings of the extreme eigenvalues show that $C_n$ contains zero in its interior, so $D$ is bounded. Taking support functions yields the formula, including the endpoints.

For two polygons it suffices to test the outward edge normals of $D$ and $E$. If one shape is curved, use directions $(1,t),(-1,t)$ and the two vertical directions. A polygon support is piecewise affine in $t$. The disk and ellipse supports are $\sqrt{1+t^2}/\sqrt3$ and $\sqrt{a^{2m}+b^{2m}t^2}/\sqrt3$. Split at polygon vertex changes and zeros of $h_D-h_E$. Where the two supports coincide the support inequality already holds because $g\in D$. On each open interval with positive denominator, compare the ratio at its stationary points and its one-sided endpoint limits, including unbounded ends. For a constant interval a single value suffices. Nonconstant algebraic branches have finitely many stationary points. Isolate real roots after clearing radicals and check them in the original equations. This handles contact directions where the ratio itself is undefined. [Derivation of the planar formula](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7429598049)
:::

## Eight copies to ten

Here $g=(16/81,1/81)$. The vertices of $D$ are $(0,1),(\pm2/3,-1/3)$. Before scaling, $C_{18}$ has vertices $(\pm1,-1),(\pm1/3,1/3)$. In direction $w=(2,1)$ the supports are $h_D(w)=1$, $h_E(w)=7/27$, and $w\cdot g=11/27$. The support inequality gives $p\le(1-11/27)/(1-7/27)=4/5$.

For attainability choose $e=(32/243,-1/243)\in E$ and $d=(112/243,19/243)\in D$. The latter lies on $2d_1+d_2=1$. Direct substitution gives $g=d/5+4e/5$. The two certificates therefore determine the optimal probability exactly.
