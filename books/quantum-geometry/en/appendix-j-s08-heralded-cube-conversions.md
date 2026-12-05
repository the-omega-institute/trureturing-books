# J.8 Exact success rates for heralded cube conversions {#sec-heralded-cube-conversions}

A device receives $n$ identical copies of a pure qubit at an unknown vertex of the Bloch cube. It may report failure. When it reports success, it must return $m$ perfect copies of the antipodal qubit. What is its greatest success probability on the least favorable vertex? For eight inputs and ten outputs the answer is $4/5$. The same two-dimensional calculation works for arbitrary positive integers $n,m$. The underlying graph and the reversible six-copy case appear in [§39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#thm-klein64-reversible-cube-code).

For a prescribed output count $m=6a+r\ge1$, $0\le r<6$, the least input count for an exact antipodal conversion is $6a+b_r$, where $(b_0,\ldots,b_5)=(0,5,6,6,6,6)$. [All deterministic copy conversions](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7429154132)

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

## Do the two addresses belong to the same tetrahedron?

Write a Klein64 address as an ordered pair of cube vertices $(v,w)$. Send $n$ identical pure qubits at $v$ and $m$ at $w$, all subject to the same arbitrary unknown rotation, with no additional reference system. The product of the two tetrahedral signs is $(-1)^d$, where $d$ is the Hamming distance between the coordinate signs of $v$ and $w$. The two tetrahedra agree at even $d$.

::: {.theorem #thm-klein64-relative-parity title="Reading relative tetrahedral parity without a reference" status="written-proof" proof="pf-klein64-relative-parity" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Relative tetrahedral parity" request="https://github.com/the-omega-institute/trureturing-requests/issues/1545"}
For every finite $n,m\ge1$, any error-free parity measurement is inconclusive on all 64 addresses. If a decision is compulsory, the optimal worst-case accuracy exceeds $1/2$ exactly when both registers have at least three copies. At $n=m=3$ it is $94/185$. It tends to one as $\min(n,m)$ tends to infinity.
:::

::: {.proof #pf-klein64-relative-parity}
The squared spinor overlap is $c=1-d/3$. Average the measurement over the common rotation. The guarantee at the worst input survives averaging. Spins $n/2$ and $m/2$ couple without multiplicity, so an averaged measurement reads total spin $J=(n+m)/2-k$ and then randomizes its answer, with $0\le k\le\min(n,m)$. Whenever $v,w$ are distinct rays, every sector has positive probability. Indeed the equivariant map to this sector contracts $k$ pairs by the alternating determinant and symmetrizes the remaining spinors. It gives $[v,w]^k\operatorname{Sym}(v^{\otimes(n-k)}\otimes w^{\otimes(m-k)})$, which is nonzero. Distances one and two cover opposite parities and both meet every sector. Thus both conclusive effects of an averaged error-free measurement vanish on the signal space. Positivity gives the same conclusion before averaging, since averaging preserves the trace there. [Relative spin measurements](https://doi.org/10.1103/PhysRevA.70.032321)

For a forced decision assign sector $k$ a mean answer $b_k\in[-1,1]$, with $+1$ for even distance. Put the larger register along the quantization axis. In the smaller register of size $s=\min(n,m)$, the number $\ell$ of down spins has probability $\binom{s}{\ell}c^{s-\ell}(1-c)^\ell$. Different $\ell$ have different total magnetic numbers, so they add incoherently in each sector probability. The mean answer is a polynomial in $c$ of degree at most $s$. To beat $1/2$ at each distance it must alternate strictly in sign at $1,2/3,1/3,0$, requiring at least three distinct real roots. Fair guessing attains $1/2$ when $s\le2$.

For three copies in each register the sector probabilities have rows indexed by $d=0,1,2,3$ and columns by $k=0,1,2,3$. The binomial weights above times the squared Clebsch–Gordan coefficients give
$$
A=\begin{pmatrix}1&0&0&0\\61/108&37/108&1/12&1/108\\34/135&11/27&4/15&2/27\\1/20&1/4&9/20&1/4\end{pmatrix},\qquad B=\operatorname{diag}(1,-1,1,-1)A.
$$
The choice $b=(3/185,-1/5,349/555,-1)^T$ gives $Bb=(3/185)\mathbf1$. For the probability vector $\lambda=(19,63,72,31)^T/185$, one has $\lambda^TB=(0,0,0,-3/185)$. Thus the worst signed bias is at most $3/185$ for any $b$, and the displayed decision attains it. This gives accuracy $(1+3/185)/2=94/185$. Extra copies may be discarded. For convergence, a swap test on a pair has antisymmetric probability $d/6$. The four possible means are $1/6$ apart. Using the nearest mean after $s$ independent tests gives error at most $2\exp(-s/72)$ by Hoeffding's inequality. [Sector probabilities and rational bounds](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7430713658)
:::

## Reading eight classes from 64 addresses {#sec-klein64-eight-orbit-readout}

With twelve copies per vertex, the eight independent addresses have nonzero overlaps. A measurement allowed to return “inconclusive” can identify one vertex without error with optimal worst-case success $20/27$. For an ordered pair of independently prepared addresses the optimum is $400/729$. [Reciprocal states and Gram spectrum](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7429121873) When only simultaneous relabeling is known, the optimal eight-class success probability is about $0.7219163$.

Prepare two independent twelve-copy codewords from [§39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#thm-klein64-reversible-cube-code). Each vertex has a tetrahedral sign and a label in a four-element set. If the two registers share the same unknown permutation of those labels, only the two signs and the equality of the labels can be reported invariantly. There are eight classes. A conclusive measurement must identify the entire class correctly on every input. It may instead return “inconclusive.”

::: {.theorem #thm-klein64-eight-orbit-optimum title="Exact unambiguous readout of eight address classes" status="written-proof" proof="pf-klein64-eight-orbit-optimum" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7430368985" request="https://github.com/the-omega-institute/trureturing-requests/issues/1539"}
The optimal worst-case conclusive probability is the smaller eigenvalue $P$ of the real symmetric $2\times2$ matrix $F$ below. It satisfies $0.721916300268<P<0.721916300269$.
:::

::: {.proof #pf-klein64-eight-orbit-optimum}
Within each sign set, the twelve-copy one-register Gram has diagonal one and off-diagonal $b=1/729$. Between opposite sign sets it has zero on equal labels and $a=64/729$ elsewhere. Average the successful output Gram over independent sign flips in the two registers. It then has the same $16\times16$ positive block $S$ for each sign pair, with zero entries between equal and unequal labels. Fourier transformation on the signs turns positivity of the failure Gram into $S\preceq H_e\otimes H_f$ for $e,f=\pm1$, where $H_e=(1-b)I+b\mathbf 1\mathbf 1^T+ea(\mathbf 1\mathbf 1^T-I)$. Conversely, positive success and failure Grams factor into vectors. Attaching distinct orthogonal flags and extending the isometry gives a measurement on the original 64 codewords.

Average further under simultaneous label permutations and register exchange. The four equal pairs carry a constant line and the standard three-dimensional representation. The six symmetric unequal pairs carry constant, standard and two-dimensional components. The six antisymmetric unequal pairs carry standard and alternating-standard three-dimensional components. Thus the success eigenvalues are $A,B$ on the equal and unequal constant lines and $C,D,E$ on the equal, symmetric unequal and antisymmetric unequal standard copies. The two remaining components can take the maximum $M=u_+^2$. The probabilities on equal and unequal inputs are $(A+3C)/4$ and $(B+3D+3E+5M)/12$. Here $(l_+,l_-,u_+,u_-)=(924,540,664,792)/729$ are the constant and standard eigenvalues of $H_\pm$.

Put $h=(l_eu_f+u_el_f)/2$, $z=(l_eu_f-u_el_f)/2$. Changing from the tensor basis to these class components gives the constant and standard upper bounds
$$
U=\tfrac12\begin{pmatrix}1&\sqrt3\\\sqrt3&-1\end{pmatrix},\quad W=\begin{pmatrix}1/\sqrt2&1/\sqrt2&0\\1/\sqrt2&-1/\sqrt2&0\\0&0&1\end{pmatrix},\quad T_{ef}=U^T\operatorname{diag}(l_el_f,u_eu_f)U,\quad N_{ef}=W^T\begin{pmatrix}h&0&z\\0&u_eu_f&0\\z&0&h\end{pmatrix}W.
$$

With $J=\operatorname{diag}(1/2,1/(2\sqrt3))$ and $K=\left(\begin{smallmatrix}\sqrt3/2&0\\0&1/2\\0&-1/2\end{smallmatrix}\right)$, set $F=J^TT_{--}J+K^TN_{+-}K+\operatorname{diag}(0,5M/12)$. For any unit $w=(x,y)^T$, test the two positive residuals on $Jw$ and $Kw$. Their bounds give $x^2 q_{\rm eq}+y^2 q_{\rm neq}\le w^TFw$. Minimizing yields the upper bound $P$.

Choose its lowest eigenvector $w=(1,r)^T$, with $r=(F_{11}-P)/(-F_{12})$. Set $(A,B)=(T_{--}Jw)/(Jw)$ and $(C,D,E)=(N_{+-}Kw)/(Kw)$ by coordinatewise division. The eigenvector equation gives $q_{\rm eq}=q_{\rm neq}=P$. To check feasibility in all 64 inputs, the table gives the floors of $10^4$ times the successive leading principal minors after subtracting these diagonal success matrices. Each final zero holds exactly because the corresponding matrix annihilates $Jw$ or $Kw$. All proper leading minors are positive, so the Schur complements give positive semidefinite failure blocks. Exchanging the signs conjugates the standard block by $\operatorname{diag}(1,1,-1)$. The success eigenvalues are all positive, as their floors after multiplication by $10^4$ are $6938,4789,7312,7745,5708$.

| $ef$ | $T_{ef}$ | $N_{ef}$ |
| --- | --- | --- |
| $++$ | 3299, 1948 | 2607, 303, 177 |
| $+-$ | 2829, 1332 | 2764, 641, 0 |
| $--$ | 3285, 0 | 2612, 217, 50 |

These integer enclosures follow by evaluating the displayed matrices with rational intervals. Enclose each square root of a rational endpoint $c/d$ in $[j,j+1]/10^{16}$ with $j=\lfloor\sqrt{\lfloor10^{32}c/d\rfloor}\rfloor$. This gives $2.080428166<r<2.080428167$. The reconstructed Gram attains the upper bound. [Full block certificate](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7430368985) · [Independent bounds on the 16-dimensional problem](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7430364645)
:::

This probability has algebraic degree eight over $\mathbb Q$. [Degree-eight certificate](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7430405768)

## Reading the sign with a finite quantum reference

Partition the eight cube vertices into two regular tetrahedra by the product of their coordinate signs. A sender prepares $n$ copies of a pure qubit at one vertex and transmits $r$ reference qubits prepared independently of the vertex. The receiver holds no ancillary system pre-entangled with the reference. Both groups undergo the same arbitrary unknown rotation $U\in SU(2)$. The receiver may report either sign or an inconclusive outcome. An incorrect sign must have probability zero at every vertex and orientation. Success is measured at the least favorable vertex and orientation.

::: {.theorem #thm-klein64-quantum-reference title="Tetrahedral signs in an unknown orientation" status="written-proof" proof="pf-klein64-quantum-reference" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, A finite reference for the tetrahedral sign" request="https://github.com/the-omega-institute/trureturing-requests/issues/1542"}
If a shared signal-independent classical random label can select the reference preparation, positive success is possible exactly when $n\ge4$ and $r\ge4$. At $r=4$ and $n\ge4$ the optimal probability is
$$
p_{n,4}=\frac{n-3}{6(n+1)}.
$$
If each run uses a single fixed reference state with no external preparation label, positive success is possible exactly when $n\ge4$ and $r\ge6$. At $(n,r)=(4,6)$ the optimal worst-case success probability is $1/30$.
:::

::: {.proof #pf-klein64-quantum-reference}
Fix one conclusive sign. Write $F$ for its four forbidden vertices and $\psi_i$ for their unit spinors. Choose a row $\langle M|$ of the square root of the corresponding effect and a pure component $\eta$ of the reference. For a two-component vector $y$ and a complex two-by-two matrix $g$, the amplitude $f(y,g)=\langle M,y^{\otimes n}\otimes g^{\otimes r}\eta\rangle$ is polynomial of bidegree $(n,r)$. Zero error gives $f(g\psi_i,g)=0$ on $SU(2)$ for each $i\in F$. Its Zariski closure is $SL_2(\mathbb C)$ because the complex span of $\mathfrak{su}(2)$ is $\mathfrak{sl}_2(\mathbb C)$ and the latter group is connected. Homogeneity extends the identity to all invertible $g$. On the hypersurface $[y,g\psi_i]=\det(y,g\psi_i)=0$, invertible $g$ form a dense subset on which $y$ is proportional to $g\psi_i$. This determinant is irreducible, and different forbidden rays give nonassociate factors. Hence
$$
f(y,g)=Q_F(y,g)h(y,g),\qquad Q_F(y,g)=\prod_{i\in F}[y,g\psi_i].
$$
A nonzero amplitude requires $n,r\ge4$. Zero error is a sum of nonnegative probabilities, so the argument applies to each positive-weight component of a mixed state. For continuous classical randomization take a common full-measure set of labels on a countable dense set of rotations, then use continuity.

Let $s_F=\operatorname{Sym}(\bigotimes_{i\in F}\psi_i)$, using the average over permutations. At $g=u\alpha^T$ the left side becomes $\langle M,y^{\otimes n}\otimes u^{\otimes r}\rangle(\alpha^T)^{\otimes r}\eta$ and the right side contains $[y,u]^4\prod_i(\alpha^T\psi_i)$. For $r=4,5$, the remaining factor $h$ is at most linear in the entries of $g$. A nonzero such $h$ cannot vanish on every rank-one matrix, since these matrices span the matrix space. A row that succeeds on one component therefore has a nonzero measurement factor on the left. Fix $y,u$ where that factor is nonzero. For every pure component the reference polynomial $(\alpha^T)^{\otimes r}\eta$ is divisible by the forbidden quartic, including when the polynomial is zero. If one fixed preparation can report both signs, each component polynomial is divisible by two coprime quartics, and at least one polynomial is nonzero on a successful component. Their product has degree eight, excluding $r=4,5$.

At $r=4$ we have $h=h(y)$. Separating variables in the rank-one identity forces the symmetric reference component of each successful input to be proportional to $s_F$. The row restricted to symmetric signal and reference tensors has polynomial proportional to $[y,u]^4h(y)$. These polynomials form the total spin $J=(n-4)/2$ subspace $W$. Multiplication by the fourth power of the invariant determinant embeds the degree $n-4$ binary forms equivariantly, and this spin occurs once in the tensor product. Polarizing in $u$ and evaluating on $g^{\otimes4}s_F$ recovers the full polynomial $Q_F(y,g)h(y)$ with the coefficient already determined on rank-one matrices. Thus only the two projected components contribute to a successful amplitude. The sum of row effects is at most the identity, so the compressed effect is bounded by the orthogonal projector $P_W$. Measuring $P_W$ with the unit reference $s_F/\|s_F\|$ attains that bound. [Optimal four-reference rate](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7430576838)

Choose the desired vertex as quantization axis. The signal has magnetic number $j=n/2$. Only the $m=-2$ reference component can enter $J=j-2$. Rotational invariance gives the partial trace $\operatorname{tr}_{\rm ref}P_W=(n-3)I/(n+1)$, hence the acceptance coefficient on that component is $(n-3)/(n+1)$. For the forbidden unit Bloch vectors $v_i$ the spin-two coherent-state resolution with uniform sphere probability gives
$$
\|s_F\|^2=\frac5{16}\int_{S^2}\prod_i(1+x\cdot v_i)\,d\mu(x)=\frac19.
$$
The quadratic and quartic terms in the product have means $-2/3$ and $1/45$, and the odd terms average to zero. The squared brackets between the desired vertex and the forbidden spinors are $1,1/3,1/3,1/3$. The normalized reference therefore has weight $(1/27)/(1/9)=1/3$ at $m=-2$. Each classical branch can report only one sign. Choosing which sign to test with equal probability attains the formula, and averaging the two classes equally gives the matching upper bound. At $n=4$ the projector is the spin-two singlet test and the probability is $1/30$. [Normalization at the threshold](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7430513660)

Six reference qubits contain spin two with multiplicity $\binom61-\binom60=5$. Rotations act trivially on the multiplicity space. Pair two orthogonal multiplicity vectors with the two normalized quartic references and prepare their equal-amplitude superposition as one fixed pure state. The receiver reads the invariant multiplicity label and performs the corresponding singlet test on the spin-two factor and four signal copies. This gives $1/30$ on every vertex and orientation. Extra qubits may be discarded. [Fixed-reference obstruction and construction](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7430534801)

For the matching upper bound average the POVM over common rotations and bound the uniform vertex average on each pure token component $\eta$. A multiplicity row of a conclusive effect in total spin $J$ then acts on the four-copy signal space $V_2$ as a map $L:V_2\to V_J$. The four forbidden spinors to the fourth power span a hyperplane. Thus $L=hf^*$ for the unit normal $f$ to that hyperplane. The two sign lines carry the nontrivial one-dimensional characters in $V_2|_{A_4}=1'\oplus1''\oplus3$. Each allowed vertex has squared overlap $1/3$ with its sign normal.

Write $\eta_j$ for the spin-$j$ component of the reference and $c_j$ for the corresponding part of the row. Clebsch–Gordan orthogonality gives $\|\Pi_jL\|_{HS}^2=(2J+1)\|(I\otimes\langle c_j|)\eta_j\|^2/(2j+1)$. The coefficient follows by summing squared norms over a spin-$j$ basis, which gives the projector rank $2J+1$. The highest-spin projection of $hf^*$ is the product of its two binary forms and is nonzero for a nonzero row. The six-qubit token has maximum spin three, so only $J=0,1$ contribute. Spin-zero rows consume at least $5\sum\|h\|^2$ of the token weight on the two orthogonal character lines of its spin-two sector.

For $J=1$ the spin-three component has multiplicity one. Its sextic must be divisible by the forbidden quartic. The two quartics are coprime, so only one sign contributes and all its quadratic factors $h$ are proportional. Combine its rows into a single row $c$ of norm at most one, preserving the sum of squared effective norms. The restriction of $V_1$ to $A_4$ is irreducible. Therefore $\|\Pi_j(hf^*)\|^2_{HS}=(2j+1)\|h\|^2/15$ for $j=1,2,3$, by taking the partial trace of the spin-$j$ projector. The $j=2$ projection lies in the three-dimensional tetrahedral component, orthogonal to the spin-zero rows' two character lines. If $p_1,p_3$ are the token weights at spins one and three and $p_{2,3}$ is its weight on that three-dimensional component, Cauchy–Schwarz gives
$$
\sqrt5\,\|h\|=\sum_{j=1}^3\|(I\otimes\langle c_j|)\eta_j\|\le\sqrt{p_1+p_{2,3}+p_3}.
$$
The spin-zero and spin-one budgets accordingly give $5\sum\|h\|^2\le1$. Each row succeeds on four of eight vertices with squared overlap $1/3$, so the vertex average is at most $1/30$. The same bound holds on mixed tokens by positivity and averaging. [Sharp fixed-token upper bound](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7430669634)
:::

::: {.corollary #cor-klein64-full-vertex-reference title="Identifying the full vertex with a finite reference" status="written-proof" proof="pf-klein64-full-vertex-reference" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comments 7430674315 and 7431033137" request="https://github.com/the-omega-institute/trureturing-requests/issues/1544"}
For error-free identification of the actual cube vertex under a common unknown rotation, a known independent reference-preparation label permits positive worst-case success exactly for $n\ge7$ signals and $r\ge7$ reference qubits. At $r=7$ the optimum is $35(n-6)/(369(n+1))$. With a single fixed token the positivity threshold is $n\ge7$, $r\ge8$. The eight-port protocol below attains $(n-6)/(729(n+1))$ at $r=8$. At $(n,r)=(7,8)$ this product token gives $1/5832$, and the exact optimum over all fixed tokens is $5/198$.
:::

::: {.proof #pf-klein64-full-vertex-reference}
Each reported vertex $v$ has seven forbidden rays. Their seven distinct determinant factors divide its conclusive amplitude, so $n,r\ge7$. At $r=7$ the remaining factor depends only on the signal spinor. The preceding rank-one and polarization argument forces the symmetric reference component into the line of $s_v=\operatorname{Sym}(\bigotimes_{i\ne v}\psi_i)$ and the successful row into the minimum total spin $(n-7)/2$. One fixed preparation can test at most one vertex at $r=7$. Two active reports would require the nonzero degree-seven reference polynomial of a successful component to vanish at all eight roots.

Choose $v$ as the north pole. The south pole and the two triples spaced by $120^\circ$ give the reference polynomial
$$
\frac{Y(2\sqrt2X^3+Y^3)(X^3-2\sqrt2Y^3)}{27}=\frac{2\sqrt2X^6Y-7X^3Y^4-2\sqrt2Y^7}{27}.
$$
Using $\|X^{7-k}Y^k\|^2=1/\binom7k$ gives $\|s_v\|^2=(8/7+49/35+8)/729=41/2835$. Its squared extreme coefficient before normalization is $8/729$, hence its normalized weight is $280/369$. The partial trace of the minimum-spin projector supplies the factor $(n-6)/(n+1)$. A labeled preparation tests one vertex. Uniformly choosing among the eight attains the worst-case upper bound from their average, giving the stated optimum and $35/2952$ at $n=7$.

For a fixed token, send the ordered product of all eight vertex spinors. The receiver guesses $v$ uniformly, discards its reference port and projects the other seven onto their symmetric power. This step succeeds with probability $41/2835$ and prepares $s_v/\|s_v\|$. The minimum-spin test then gives the stated achievable rate and never reports a wrong vertex. [Seven-ray proof and resource bounds](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7430674315)

At $n=7$, the exact fixed-token optimum can be obtained by keeping the coherence between the spin-three and spin-four parts of the eight reference qubits. Write $\hat s_v=s_v/\|s_v\|$ and let $f_v^*$ be the unit covector orthogonal to the seven forbidden signal rays. Under spin duality $f_v^*$ corresponds to $\hat s_v$, and $|f_v^*(\psi_v^{\otimes7})|^2=280/369$. Twirl the POVM over common rotations. On a pure token component, a conclusive multiplicity row has effective map $L=hf_v^*:V_{7/2}\to V_J$. Its highest-spin projection is the product of two binary forms and has spin $J+7/2$. The largest reference spin is four, forcing $J=1/2$.

Spin four occurs once. For any effective row, its highest-spin projection must therefore be proportional to the token's spin-four octic. This octic is divisible by the septic $\hat s_v$. For a mixed token with positive success on every vertex, choose for each vertex a row that succeeds on some pure component. That row has a nonzero scalar coefficient on spin four. It therefore has nonzero highest-spin projection on *every* component with nonzero spin four. Positivity enforces zero error on each such component, so its octic is divisible by all eight septics. It is the product of the eight vertex forms, and $h$ is proportional to the missing spinor $h_v=\psi_v$. Components with zero spin four never give a conclusive output.

Let $t=\|\Pi_4(h_v\otimes\hat s_v)\|^2$. Multiplying the unnormalized septic above by the north spinor $X$ gives an octic with squared norm $(8/8+49/70+8/8)/729=1/270$. Hence $t=(1/270)/(41/2835)=21/82$. Using Clebsch–Gordan Hilbert–Schmidt normalization for a spin-half output, define
$$
y_v=\bigl(\sqrt{7/2}\,\Pi_3(h_v\otimes\hat s_v),\ \sqrt{9/2}\,\Pi_4(h_v\otimes\hat s_v)\bigr),\qquad H=\sum_v y_vy_v^* .
$$
For a pure token write its two relevant coefficient matrices as $B=\operatorname{diag}(B_3,B_4)$, from the multiplicity spaces to the spin spaces. The effective rows for the same vertex are parallel and can be combined. Their eight multiplicity columns form a contraction $C=(c_v)_v$ with $Bc_v=k_vy_v$. Indeed a spin-$j$ partial contraction has squared norm $(2j+1)\|\Pi_jL\|_{HS}^2/2$ by the projector trace argument above. Thus $\sum_v|k_v|^2y_vy_v^*\preceq BB^*$ and $\operatorname{tr}BB^*\le1$. The eight columns $y_v$ have equal squared norms. Taking the trace bounds the vertex-average success on each active component, and hence on a mixed token, by $(280/369)/\operatorname{tr}H$.

To attain the bound, choose consistent phases for the spinors. All eight spin-four projections then equal the same octic. It is invariant under the proper cube rotations. About a face axis the two four-vertex rings give only exponents $0,4,8$ in the octic, so every face quarter-turn fixes it. The spin-three components consequently sum to an invariant vector. In the harmonic-cubic model, invariance under the coordinate half-turns leaves only $xyz$, and a quarter-turn negates that polynomial. Hence the sum vanishes and $H$ has zero cross block. Its spin-three and spin-four blocks have ranks at most seven and one, fitting the physical multiplicities $7$ and $1$. Choose a single pure token with $BB^*=H/\operatorname{tr}H$. If $Y$ has columns $y_v$, polar decomposition gives a contraction $C$ with $BC=Y/\sqrt{\operatorname{tr}H}$. Reading its columns in total spin $1/2$ and assigning the complement to failure yields success on every vertex of
$$
\frac{280/369}{\operatorname{tr}H}=\frac{280/369}{4[7+2(21/82)]}=\frac5{198}.
$$
[Optimal fixed reference and joint measurement](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7431033137)
:::

## Can wrong reports still certify eight-qubit entanglement?

Use seven identical cube-vertex signals and eight fixed reference qubits, all subject to one unknown rotation. Choose the vertex uniformly and independently of the reference, and compare the report with its known preparation label. Write $C,W$ for the probabilities of a correct and a wrong report per **attempted trial**. Abstentions count in the denominator. A biseparable state is a mixture of product states across bipartitions, with the cut allowed to vary between terms.

::: {.theorem #thm-klein64-robust-reference title="Error-tolerant eight-qubit reference witness" status="written-proof" proof="pf-klein64-robust-reference" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Error-tolerant eight-qubit reference witness" request="https://github.com/the-omega-institute/trureturing-requests/issues/1555"}
For the calibrated rotation-invariant reader below, every biseparable reference satisfies
$$
\sqrt C\ \le\ \sqrt{\frac5{198}\frac{179}{264}}+\frac14\sqrt{150W}.
$$
Thus $C\ge1/40$ and $W\le1/20000$ suffice to certify genuine eight-qubit entanglement.
:::

::: {.proof #pf-klein64-robust-reference}
Let $P_j$ project onto total reference spin $j$, $Q=P_3+P_4$ and $T=P_3+P_4/3$. The isometry $D_v$ puts a free qubit in port $v$ and prepares a normalized spin-$7/2$ singlet between the signals and the symmetric power of the other seven reference ports. Measure the ranges of $\sqrt2\,TD_v$ and abstain on their complement. These are eight isometries with orthogonal ranges. Indeed, averaging the free qubit leaves reference marginal $I_2/2\otimes I_8/8$, so $D_v$ has weight $9/16$ in spin four. Its spin-four component is independent of $v$. The spin-three components point along the eight mean-zero one-versus-rest port directions, with mutual inner products $-1/7$ after normalization. Applying $T$ gives the asserted orthogonality. Singlet contraction at input vertex $i$ gives the reference effect for report $v$,
$$
E_{iv}=\tfrac14 T\bigl(I_v\otimes (|\psi_i^\perp\rangle\langle\psi_i^\perp|)^{\otimes7}\bigr)T .
$$

Set $\phi=\bigotimes_v\psi_v$, normalize $(3P_4+P_3)\phi$ to obtain $\eta$, and write $P=|\eta\rangle\langle\eta|$. On this token the reader makes no errors and succeeds with $p=5/198$. Put $A=\sum_v E_{vv}/8$ and $B=\sum_{i\ne v}E_{iv}/8$. Both are supported on $Q$. In the correct effect, the vectors $h_v\otimes(\psi_v^\perp)^{\otimes7}$ give a block Gram matrix whose off-diagonal operator norms sum in each row to $3(2/3)^3+3(1/3)^3=1$. The diagonal blocks are identities, hence the norm is at most two. Including the averaging factor gives $A\le Q/16$.

Exact arithmetic gives $B\ge(Q-P)/150$. To reproduce the computation, take the nine weight indicators of eight-bit strings together with the seven coordinate differences $b_j-b_8$ restricted to each weight $1,\dots,7$ as a 58-column basis $L$ for $Q$. The matrix $(L^*L)^{-1}L^*BL$ has a simple zero eigenvalue. For every other positive-leading factor $f$ of its characteristic polynomial, every coefficient of $(-1)^{\deg f}f(1/150-z)$ is positive, so its nonzero eigenvalues exceed $1/150$. Across the eight singleton cuts of $\eta$, the Schmidt weights are $179/264,85/264$. For the remaining 119 unordered cuts, reshape the amplitudes as a matrix $X$. The maximum of $\operatorname{tr}[(XX^*)^2]$ is $251641/633600<(179/264)^2$. Hence the largest Schmidt weight across any cut is $179/264$. [Matrix construction, factors and cut certificate](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7431835203)

Write $F=\langle\eta|\rho|\eta\rangle$. Split $\sqrt A\sqrt\rho$ over $P$ and $Q-P$ and take Hilbert–Schmidt norms to obtain $\sqrt C\le\sqrt{pF}+\sqrt{150W}/4$. Biseparability bounds $F$ by the largest Schmidt weight above, proving the result. At $W=1/20000$ the biseparable upper bound on $C$ is below $0.023257$. [Reader construction and error bound](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7431811556)
:::

**Finite counts.** For this reader one can test the null that every conditional reference state is biseparable, even if preparations depend on past records. Conditional on the past, the new vertex must still be uniform and independent of the reference. Score a correct report, a wrong report and an abstention by $1,-50,0$. Completing the square in $\sqrt W$ gives a conditional mean score of at most $\beta=895/42471$. If $n_C,n_W$ are the correct and wrong counts through trial $n$, then $E_n=(101/100)^{n_C}(1/2)^{n_W}/(1+\beta/100)^n$ is a nonnegative supermartingale starting at one. Each multiplicative factor has conditional mean at most one, so the probability of ever crossing $1/\alpha$ is at most $\alpha$. For example, a hypothetical record of at least 25,000 correct reports and at most 20 wrong reports in one million attempts gives an anytime-valid $p$-value at most $3.14\times10^{-11}$ with these prespecified factors. [Sequential test and stopping bound](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7431846774)

## How much success can one buy with a small error budget?

With the reader fixed, the preparation of the eight reference qubits is the remaining choice. At zero wrong reports, at most $5/198$ of the attempted trials yield the correct vertex. Allowing about $0.057\%$ wrong reports raises the achievable correct fraction from about $2.525\%$ to $2.910\%$. The curve below specifies the best preparation at each intermediate budget. All eight-qubit states are allowed.

::: {.theorem #thm-klein64-reader-frontier title="Exact success curve of the calibrated cube reader" status="written-proof" proof="pf-klein64-reader-frontier" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Exact success curve of the calibrated cube reader" request="https://github.com/the-omega-institute/trureturing-requests/issues/1557"}
For the uniform independent vertex and the fixed reader above, put $S(w)=\max_{\rho:\operatorname{tr}(B\rho)\le w}\operatorname{tr}(A\rho)$ for $0\le w\le1$. Define $a=253/7776$, $w_*=11635/1967328$ and
$$
h(t)=\frac{1274828544t^3+117549792t^2+3084480t+21600}
{1274828544t^4+125089272t^3+3574131t^2+27830t},\qquad m(t)=-h'(t).
$$
Then $S(0)=5/198$ and $S(w)=a$ for $w\ge w_*$. As $t$ runs from zero to infinity, $w(t)=h(t)/m(t)-t$ increases strictly from zero to $w_*$, and $S(w(t))=a h(t)^2/m(t)$. A pure reference attains each value.
:::

::: {.proof #pf-klein64-reader-frontier}
Set $U=\operatorname{span}\{\eta,A\eta,BA\eta,B^2A\eta\}$ and normalize $A\eta$ to obtain $u$. Multiplication in the 58-column basis above gives four independent vectors spanning a common invariant space. Since $A,B$ are self-adjoint, $U^\perp$ is invariant too. On $U$ the correct effect is $a|u\rangle\langle u|$, with $\langle u,Bu\rangle=w_*<1/150$. The largest eigenvalue of $A$ on $Q\ominus U$ is strictly below $a$. There $B\ge I/150$, so for every $\lambda\ge0$ the value $a-\lambda w_*$ on $u$ exceeds all expectations of $A-\lambda B$ on this complement. Both effects vanish off $Q$, and $\eta$ has strictly positive score. Hence the top eigenvalue of $A-\lambda B$ on the entire reference space is attained in $U$. [Restricted matrices and complementary eigenvalues](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7432006387)

For $t>0$ write $R=(B|_U+tI)^{-1}$. The rank-one determinant identity gives $h=\langle u,Ru\rangle$ from the displayed rational function, and $m=\langle u,R^2u\rangle$. Cauchy–Schwarz in the $B|_U+tI$ inner product gives $A|_U\le ah(B|_U+tI)$, with equality on $Ru$. This pure ray yields $C=ah^2/m$ and $W=h/m-t$. The supporting inequality at $\lambda=ah>0$ proves optimality for every state with $W\le w(t)$. Differentiating gives $w'=2(h\langle u,R^3u\rangle/m^2-1)>0$ by strict Cauchy–Schwarz. Indeed $|\langle\eta,u\rangle|^2=(5/198)/a$ lies strictly between zero and one, and $\eta$ spans the kernel of $B$ inside $U$. The normalized ray approaches $\eta$ as $t$ decreases to zero and $u$ as $t$ tends to infinity. The zero-error kernel and the global maximum of $A$ give the two endpoint values. [Independent moment calculation](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7432059120)
:::

Every optimizing reference along the curve has genuine eight-qubit entanglement. Its squared overlap with $\eta$ is at least $g=(5/198)/a=2160/2783$ because $B\eta=0$ and $t^2m(t)\le1$. Every biseparable reference has overlap at most $\mu=179/264<g$ with $\eta$. Decomposing a product vector across any cut along $\eta$ and its orthogonal complement bounds its squared overlap with the optimizer by $\nu=(\sqrt{g\mu}+\sqrt{(1-g)(1-\mu)})^2$. For every supporting slope the top two eigenvalues of $A-\lambda B$ are separated by at least $a-3/100$. Indeed $A$ has rank one on $U$, and on $Q\ominus U$ it is strictly below $3I/100$ while the wrong probability exceeds $w_*$. It follows that biseparable mixtures, even over varying cuts, fall short of the curve by at least $(a-3/100)(1-\nu)>0.0000308$ in correct probability at the same budget. [Uniform separation proof](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7432103595)

The same effects give a stronger test for **biseparable** references. Count one point for a correct report and subtract four for a wrong one. Write $P=|\eta\rangle\langle\eta|$. The least $d$ such that $A-4B\le dP$ is $440/15843$. To verify the upper bound, the residual has a simple zero on $Q$ and all its other eigenvalues are positive. Lowering $d$ gives a negative expectation on $[(A-4B)|_Q]^{-1}\eta$, where the inverse is taken on $Q$. Since a biseparable state's overlap with $P$ is at most $179/264$, its mean score satisfies
$$C-4W\le895/47529.$$
Thus $C\ge1/40$ and $W\le1/650$ certify genuine eight-qubit entanglement. Determining the optimal biseparable score requires optimizing over bipartitions. [Schur complement proof](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7431961001) · [Independent positivity certificate](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7431979613)

### Can the reference preparation and the detector be optimized together?

::: {.theorem #thm-klein64-gram-detector title="Joint optimization of the reference and detector" status="written-proof" proof="pf-klein64-gram-detector" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Joint optimization of the reference and detector" request="https://github.com/the-omega-institute/trureturing-requests/issues/1566"}
Seven copies of a uniformly chosen cube vertex and eight reference qubits undergo the same unknown rotation. Fix a bipartition of the reference, a pure state on its smaller block and a magnetic line for the highest spin of its larger block. One semidefinite program minimizes the unconditional mean wrong probability over all remaining pure preparations of the larger block and all invariant detectors, subject to a prescribed correct probability at each vertex. For a $7|1$ cut each conclusive matrix has order at most 26. A pure $6|2$ preparation and two conclusive total spins realize correct probability $1/40$ at every vertex with mean wrong probability below $0.002291$.
:::

::: {.proof #pf-klein64-gram-detector}
On the larger block of $b$ qubits write the spin decomposition as $\bigoplus_j V_j\otimes M_j$. At spin $j=b/2-k$ the multiplicity equals $(2j+1)\binom bk/(b-k+1)$. For $k\ge1$ it is at least $2j+1$. Take a canonical vector $\sum_m|jm\rangle|\overline{jm}\rangle$ in each lower spin, and the chosen unit vector in the highest magnetic line. Applying a multiplicity map $L_j$ to each component gives every allowed pure preparation. Its Gram matrices $X_j=L_j^*L_j$ can be arbitrary positive semidefinite matrices with $\sum_j\operatorname{tr}X_j=1$. The highest-spin Gram matrix is a scalar.

Couple the canonical vectors coherently to the fixed small block and the signal at vertex $i$. In each total spin $K$, trace out its magnetic space to get the positive multiplicity matrix $A_{Ki}$. Put $B_{Ki}=\sum_{v\ne i}A_{Kv}/8$. The multiplicity map $L_K$ is the direct sum of the original maps along the coupling paths, acting as identity on the small block's multiplicity coordinates. For the physical effect $E_{Ki}$ set $T_{Ki}=L_K^*E_{Ki}L_K$. At required correct probability $c$ the program is
$$
\min\sum_{K,i}\operatorname{tr}(B_{Ki}T_{Ki}),\qquad
T_{Ki}\succeq0,\quad\sum_iT_{Ki}\preceq L_K^*L_K,\quad
\sum_K\operatorname{tr}(A_{Ki}T_{Ki})\ge c.
$$
The right-hand budget is block diagonal with copies of $X_j$, so all constraints are linear matrix inequalities. Conversely, factor the $X_j$ and use the pseudoinverse of $L_K$ to realize the effects on its range. Assign the unused probability to abstention. With a spectator qubit there are at most two coupling paths for each of the dimensions $2,4,6,1$, giving the order bound. [Primal and dual programs](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7434186977)

For the six-plus-two construction take $(\sqrt6|0,0\rangle+\sqrt{19}|1,0\rangle)/5$ in the two-qubit coupled basis. The independent six-qubit block uses spin two and a spin-three line. Its two Gram matrices have traces $0.5245$ and $0.4755$. Only $K=1/2,3/2$ make reports. Turns of $120^\circ$ about a cube vertex generate the reports on each three-vertex ring. The integer columns in the certificate satisfy the complete Gram budgets by rational positive-pivot elimination. Direct contraction gives all 64 report probabilities. Every raw correct rate $C_i$ exceeds $0.0250748$. Retaining report $i$ with probability $1/(40C_i)$ gives the required eight correct rates and $W=0.00229026723536842359\ldots$. The global optimum over biseparable references is still open. [Construction and certificate](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7434297846)
:::

### How much does knowing the preparation branch help?

::: {.theorem #thm-klein64-biseparable-error-floor title="A wrong-report floor for every biseparable reference" status="written-proof" proof="pf-klein64-biseparable-error-floor" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7434612839" request="https://github.com/the-omega-institute/trureturing-requests/issues/1566"}
The sender chooses a uniform cube vertex and prepares seven identical signals. The independent eight-qubit reference may be a product across any nontrivial cut or a mixture of such preparations. Both registers undergo one common unknown rotation. Even if the receiver knows the preparation branch, the probabilities of a correct and a wrong report per attempted trial satisfy
$$
C\le0.0249+10^{15}W .
$$
A correct probability of at least $1/40$ at every vertex therefore forces $W\ge10^{-19}$. At zero wrong probability the stronger bound $C\le2/81$ holds.
:::

::: {.proof #pf-klein64-biseparable-error-floor}
Fix a pure product branch and its detector. The eight seven-copy signals $u_i$ form a basis with unit reciprocal covectors $f_i^*u_j=\sqrt g\,\delta_{ij}$, where $g=280/369$. Contracting a measurement row for report $i$ with the reference gives a map $A$ of output spin $J$. Put $h=Au_i/\sqrt g$ and $E=A-h f_i^*$. Expanding in the reciprocal basis bounds the summed squared residuals by $\sum\|E\|_{HS}^2\le56W/g\le e^2$, where $e=10\sqrt W$, while $C=(g/8)\sum\|h\|^2$. The reference has spin at most four. For $J>1/2$ the highest-spin projection of $A$ vanishes, whereas that of $hf_i^*$ has squared norm at least $\|h\|^2/\binom{2J+7}{7}$ by symmetrization of two symmetric tensors. Together the higher-spin rows contribute at most $10^6e^2$ to $\sum\|h\|^2$.

Consider $J=1/2$. All actual spin-four projections lie on one reference line $z$, with total squared norm at most $2p_4/9$ for spin-four weight $p_4$. Let $s_i$ be the normalized symmetric product of the seven other vertex spinors. The squared singular values of $M_i h=\Pi_4(h\otimes s_i)$ are $t=21/82$ and $285/328$. Call a label active if its low-spin rows have $\sum\|h\|^2\ge1/80$. As their output is two-dimensional, mixing the rows gives a column of norm at least $1/\sqrt{160}$. The sine distance from $z$ to the range of $M_i$ is consequently at most $2\sqrt{160}\,e$.

For two distinct active labels the two septics between them vanish at all eight evaluation points. Their eight evaluation functionals in degree eight have common kernel the line of the cube octic $o$. Multiplying each degree-seven reciprocal by a unit linear form of value one at that vertex gives an interpolant of norm at most $1/\sqrt g$. Hence the sine distance from $z$ to $o$ is at most $16\sqrt{160/g}\,e$, below $10^{-4}$ for $W\le10^{-15}$. On chordal disks of radius $10^{-4}$ about the ideal roots, Rouché's theorem gives one perturbed root per disk. The two local factors therefore select a bipartition of the labels. For smaller block sizes $1,2,3,4$ the greatest ideal spin-four weights are $21/82,12/41,1/6,3/10$. The trace-distance allowances from perturbing the product state are at most $10^{-4}$ times $83,54,29,24$ respectively. Thus $p_4\le0.3024$ and $\|M_i h\|\ge\sqrt t\|h\|$ gives
$$
C\le\frac g8\left[\frac{(\sqrt{2(0.3024)/9}+e)^2}{t}+10^6e^2\right]<0.0249 .
$$
[Root separation and cut weights](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7434589209)

If at most one label is active, take the label of largest contribution. The pseudoinverse of $M_i$ has norm below two. Project the $M_i h$ columns onto $z$ and apply this inverse to approximate the columns by a rank-one matrix with residual norm at most $2e$. Mixing rows leaves one column to estimate. Clebsch–Gordan normalization and the row budget give $\sqrt{7/2}\|\Pi_3 A\|+\sqrt{9/2}\|\Pi_4 A\|\le1$. The same weighted sum for $hf_i^*$ is at least $5\|h\|/2$, so this column has $\|h\|\le(1+3e)/(5/2)$. The seven remaining labels each contribute at most $1/80$. Substitution again gives $C<0.0249$. For $W>10^{-15}$ use $C\le1$. The resulting linear inequality survives averaging over branches. At $W=0$ two nonzero labels force $z=o$, allowing $3/10$ in place of $0.3024$ and giving $2/81$. A single nonzero label has a smaller bound. [Full row estimates and arithmetic](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7434612839)
:::


## How few wrong reports can an arbitrary invariant detector achieve?

::: {.theorem #thm-klein64-biseparable-detector title="Error bounds over all invariant vertex detectors" status="written-proof" proof="pf-klein64-biseparable-detector" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Error bounds over all invariant vertex detectors" request="https://github.com/the-omega-institute/trureturing-requests/issues/1566"}
Seven identical signals encode one of eight cube vertices. The fixed eight-qubit reference is independent of the vertex and biseparable, meaning a convex combination of product states across nontrivial bipartitions. The receiver has no classical preparation label or shared preparation variable. Signals and reference undergo the same unknown rotation. An arbitrary rotation-invariant measurement reports a vertex or abstains. Write $C_i$ for the probability of a correct report conditional on vertex $i$. Write $W$ for the uniform mean wrong-report probability per attempted trial, including abstentions in the denominator. Let $\tau(1/40)$ be the least $W$ over all such preparations and detectors with $C_i\ge1/40$ for every $i$. Then
$$
0<\tau(1/40)\le \frac{12053}{1375784}-\frac{1768\sqrt3}{859865}
=0.005199489655\ldots .
$$
A fixed $7|1$ preparation attains the displayed upper bound. The optimum remains unknown.
:::

::: {.proof #pf-klein64-biseparable-detector}
The biseparable states form the convex hull of a finite union of compact sets of pure product states. The invariant measurements are also compact in finite dimension. The correct-rate constraints are closed and a uniform guess is feasible, so the minimum is attained. If it were zero, all input vertices would have zero wrong probability. Their worst correct probability could then be at most $4/397<1/40$ for any biseparable reference. This proves positivity. For a fixed optimal measurement take the convex hull of the nine coordinates $(C_1,\ldots,C_8,W)$ of the pure product preparations. An optimum lies on a face of dimension at most eight, since an interior point of a full-dimensional hull would permit reducing $W$ with unchanged correct rates. Carathéodory's theorem therefore gives an optimal reference mixture of at most nine pure product terms. [Zero-error ceiling](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7431466918) · [Compactness and finite support](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7432782448)

Use the spin-$5/2$ sector of seven reference qubits, with multiplicity six. Put $u_i=\psi_i^{\otimes5}$, $S=\sum_i u_i u_i^*$ and $f_i=S^{-1/2}u_i$. Prepare the spin and multiplicity registers with coefficient matrix $S^{-1/2}/\sqrt{\operatorname{tr}S^{-1}}$ in a spin-dual basis. The independent eighth qubit points along a face axis. Couple the seven signals of spin $7/2$ to the reference block and select total spin one. Only the reference weight $-5/2$ along the input axis can survive, and its squared coupling coefficient is $3/8$. The five-copy frame operator $S$ has eigenvalues $10/9$ with multiplicity four and $16/9$ with multiplicity two. Thus the unnormalized multiplicity vector is $\sqrt g f_i$ with $g=5/63$, while the spin-one carrier stays polarized along the input. Reading just the multiplicity and uniformly thinning the reports gives $W=1/120$ at $C_i=1/40$. [Five-copy frame and reference preparation](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7432905723)

Couple the polarized carrier to the eighth qubit. Report only upper-hemisphere vertices on total spin $3/2$ and only lower-hemisphere vertices on spin $1/2$. With $d=1/\sqrt3$, the flag probabilities $(a,b)$ on the reporting and opposite hemispheres are $((2+d)/3,(2-d)/3)$ and $((1+d)/3,(1-d)/3)$ in the respective branches. Set $X=\sum_{v\text{ in reporting hemisphere}} f_vf_v^*$. Its eigenvalues are $1,1,(1+d)/2,(1-d)/2,0,0$. The four-by-four hemisphere Gram matrix has trace three, squared-matrix trace $8/3$, and differs from identity by a matrix of rank at most two. These facts give the listed eigenvalues. Put $R=bI+(a-b)X$ and $D=\operatorname{tr}(XR^{-1})/4$. Face-axis quarter turns give $f_v^*R^{-1}f_v=D$ for every allowed report. Use the multiplicity effects $R^{-1}f_v f_v^*R^{-1}/(40gaD^2)$ and assign the remainder to abstention. Substituting the six eigenvalues $\xi$ of $X$ into $\xi/[40gaD^2(b+(a-b)\xi)^2]$ bounds the two effect-sum norms by $0.574$ and $0.963$. This verifies the measurement.

Each correct probability is exactly $1/40$. Summing the probability of a given report over all eight inputs gives $1/(40aD)$. The respective values of $D$ are $927/770-243\sqrt3/1540$ and $99/32-27\sqrt3/32$. Substitution in $W=\tfrac1{80}\sum(1/(aD)-1)$ gives the stated upper bound. [Hemisphere effects and exact probability](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7432952930)
:::

::: {.theorem #thm-klein64-six-two-detector title="Two-sided detector bounds for a fixed six-plus-two reference" status="written-proof" proof="pf-klein64-six-two-detector" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Two-sided detector bounds for a fixed six-plus-two reference" request="https://github.com/the-omega-institute/trureturing-requests/issues/1566"}
Put a pair of antipodal vertices in two reference ports and the remaining six vertices in the other block. In each block of size $m$, apply $3P_{m/2}+P_{m/2-1}$ to the ordered product of its vertex spinors and normalize. Fix the product of these two blocks as the reference. In the seven-signal model above, require correct probability $C_i\ge1/40$ at every vertex. The minimum wrong-report probability per attempt over all rotation-invariant measurements on this reference satisfies
$$
0.0020211300<\tau_{6|2}^{\rm fixed}(1/40)<0.002743353745.
$$
The right endpoint also bounds the attainable error from above when optimizing over all biseparable references.
:::

::: {.proof #pf-klein64-six-two-detector}
Take the antipodal spinors to be $(1,0),(0,1)$. The other six are $(\sqrt{2/3},\omega^s/\sqrt3)$ and $(1/\sqrt3,-\sqrt{2/3}\,\omega^s)$, where $\omega=e^{2\pi i/3}$ and $s=0,1,2$. In total spin $J=n/2$ let $V_i$ be the joint signal-reference coefficient matrix for vertex $i$, with multiplicity rows and columns in descending magnetic weight. An invariant measurement sees $\sigma_i=V_iV_i^*$ on the multiplicity space. Its trace includes the probability of reaching this sector. Compute $S=\sum_i\sigma_i$ separately in each sector.

In $J=1/2$ use the known zero-error reader on this reference and thin individual outcomes to give each vertex correct probability $p=4/397$. Allocate correct probabilities $c_3=9/1000$ and $c_5=1/40-p-c_3$ to $n=3$ and $n=5$. Write $q_i=\psi_i^{\otimes n}$ in normalized Dicke coordinates and set
$$
z_i=(S+I/1024)^{-1}V_i\overline{q_i},\qquad
d_i=z_i^*\sigma_i z_i,\qquad E_i=c_n z_i z_i^*/d_i .
$$
Then $\operatorname{tr}(E_i\sigma_i)=c_n$. For $Z$ with columns $z_i$, interval $LDL^*$ elimination on $\operatorname{diag}(d_i/c_n)-Z^*Z$ gives minimum pivots above $14$ and $84$ in the respective sectors. The reporting effects thus leave a positive abstention effect in each sector. The two mean wrong probabilities per attempt lie in $(0.00159432524338,0.00159432524340)$ and $(0.00114902850104,0.00114902850106)$. Abstaining on all other sectors gives exactly $1/40$ correct at every vertex. [Zero-error reader](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7431466918)

For a lower bound valid for every measurement on this reference, put $t=23/4$ and $\epsilon=10^{-7}$. In $n=1$ let $A$ have columns $V_i\overline{\psi_i}$ and let $e=(1,\ldots,1)/\sqrt8$. Set $Y_1=\epsilon I+(59/50)A(I-ee^*)A^*$ and $Y_n=\epsilon I$ in the remaining sectors. Interval elimination gives $Y_n+tS-(1+t)\sigma_i\succ0$ at every vertex in all eight sectors. Multiply by each vertex's positive reporting effect, take traces and sum. Since the effects sum to at most $I$ in each sector, $C-tW\le\sum_n\operatorname{tr}(Y_n)/8$ with $C=\sum_i C_i/8$. Substituting $C\ge1/40$ gives $W\ge0.00202113002409\ldots$. The verifier couples the eight reference spins successively to signal spin $7/2$ and uses 256-bit ball arithmetic for the two effect sums and all 64 dual inequalities. [Two-sided proof](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7434231439) · [Fixed verifier](https://github.com/the-omega-institute/trureturing-experiments/tree/52d0e3a162da10b722d4c22023f9124fd03e7a92/experiments/octarcon-six-two-vertex-detector)
:::

::: {.corollary #cor-klein64-reference-score-fidelity title="A wrong-report bound under preparation error" status="written-proof" proof="pf-klein64-reference-score-fidelity" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7434460848" request="https://github.com/the-omega-institute/trureturing-requests/issues/1566"}
Let $|r\rangle$ be the pure six-plus-two reference just constructed. The actual eight-qubit reference $\rho$ is independent of the vertex label and has squared fidelity $F=\langle r|\rho|r\rangle$. With seven signals, a uniform vertex prior and a common unknown rotation, require correct probability at least $1/40$ at every vertex. If $F\ge0.9999$, every invariant detector has mean wrong probability greater than $0.0011011$. Zero wrong probability requires $F\le206713175623/207000000000$. The actual preparation may be mixed or entangled across the cut.
:::

::: {.proof #pf-klein64-reference-score-fidelity}
Score a correct report, a wrong report and an abstention by $h=(1,-t,0)$, with $t=23/4$. For the same detector write $q$ for the outcome law on the nominal reference and $p=(C,W,1-C-W)$ for the actual law. The preceding dual certificate gives $q\cdot h\le b=5351401/400000000$. Preparing the signals from the same uniform prior, reading the detector and scoring its answer against the vertex label defines a three-outcome measurement on the reference. The resulting classical fidelity satisfies $F\le(\sum_k\sqrt{p_kq_k})^2$. To see this, take purifications with overlap $\sqrt F$, apply the positive square root of each effect on both sides, use Cauchy–Schwarz and sum.

For $0<\lambda<1/(t+b)$ put $D_k=1+\lambda(h_k-b)$. Since $\sum q_kD_k\le1$, weighted Cauchy–Schwarz gives $F\le\sum p_k/D_k$. Put $c=1/40$. From $C\ge c$ and $D_C>D_A>D_W$ we obtain
$$
W\ge\frac{F-c/D_C-(1-c)/D_A}{1/D_W-1/D_A}.
$$
At $\lambda=7/200$ and $F=0.9999$ the right side is $0.00110110329\ldots$. For $W=0$, taking the upper limit in $\lambda$ gives $F\le(t+b)[c/(1+t)+(1-c)/t]$, the stated fraction. Three-outcome distributions subject only to this nominal score can attain the endpoint. Its attainment by a physical reference and detector remains open. [Endpoint distributions and other fidelities](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7434460848)
:::
