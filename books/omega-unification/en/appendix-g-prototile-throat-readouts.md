# Section measurements and Berry phase at the prototile throat

The [octant address](appendix-g-octant-gate-area.md) specifies a cell. Its measured weight also depends on the section used to sample the rays in that cell.

## Inherited sections and closed arcs

<a id="mirror-arc-qomega-prototile-inherited-cut"></a>

**Can a quantum spacetime prototile retain its parent observer's sampling rule at the throat?** `MODEL / ARGUED` Section 30.11 of *Quantum Geometry* subdivides an octant using integer edge sums. Section 30.12 gives the prototile $\mathcal Q_\Omega$ an eight-slot density matrix. Choose planar area sampling and four pair subspaces as an additional model connecting the two. Section 30.11.3 separately specifies a radial reset and a Klein reflection. Project rays in the positive octant onto $\ell(v)=v_1+v_2+v_3=1$, sample uniformly in this plane, and normalize the root triangle to area $1$. [Subdivision and throat in §30.11](https://github.com/the-omega-institute/trureturing-books/blob/6b00bf5edbd2b203630f1a3a782369e8b0c23cac/books/quantum-geometry/en/ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#30113-halting-is-not-a-dead-wall-klein-throat-renormalization-l--3-mapsto-l--0-and-the-four-beat-breathing-cycle-sec-ch30-11-3) and [the eight-slot model in §30.12](https://github.com/the-omega-institute/trureturing-books/blob/6b00bf5edbd2b203630f1a3a782369e8b0c23cac/books/quantum-geometry/en/ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#30121-core-algebraic-synthesis-why-l_max--3-64-halting-and-chair44-7--1--8-lock-into-the-8-times-8-rational-density-operator-mathcalq_omega-sec-ch30-12-1). A cell with positive-ray integer representatives in the columns of $V=[a,b,c]$ then has probability

$$
m(V)=\frac{|\det V|}{\ell(a)\ell(b)\ell(c)}.
$$

Divide each column by its $\ell$ value to locate the three vertices in the plane. The tetrahedra over this triangle and over the root triangle have the same altitude from the origin, so the area ratio equals the absolute determinant of the normalized columns. In child coordinates $v=Vu$, the inherited section is $(\ell V)u=1$. Use the integer representatives specified by the subdivision to take edge sums. With $x=\ell(a),y=\ell(b),z=\ell(c)$, the conditional probabilities of the three corners followed by the centre are

$$
\frac{yz}{(x+y)(x+z)},\quad
\frac{xz}{(x+y)(y+z)},\quad
\frac{xy}{(x+z)(y+z)},\quad
\frac{2xyz}{(x+y)(y+z)(z+x)}.
$$

The four triangles partition their parent. The ratio of the first two weights is $y(y+z)/(x(x+z))$, which equals one precisely when $x=y$. Cycling the labels shows that all four probabilities agree precisely when $x=y=z$. The central child has column sums $(x+y,y+z,z+x)$, all equal precisely when the parent's sums agree. Each corner child retains one column sum and has two adjacent new sums strictly larger than it. Thus exactly one of the $64$ depth-three addresses splits equally at the next step, namely the address that selects the centre three times. Resetting the section to the standard one in the new coordinates instead gives four equal weights at every fresh root.

For example, retaining the $e_1$ corner three times gives $V=[(1,0,0),(3,1,0),(3,0,1)]$. The inherited probabilities are $(16/25,1/10,1/10,4/25)$ and the fresh probabilities are $(1/4,1/4,1/4,1/4)$. The largest event-probability difference is $39/100$, attained by counting visits to the first corner. Assign each branch to one adjacent pair of the eight slots. The integer pure-state amplitudes $(4,4,1,2,1,2,2,2)$ realize the inherited law. Eight unit amplitudes realize the fresh law. After an unread projective measurement of the pair label, each nonzero block has rank one, so the purity is the sum of the four squared probabilities, respectively $569/1250$ and $1/4$. On every input matrix, measuring the joint pair label and discarding the outcome gives exactly the same reduced state as successively measuring its two commuting binary digits and discarding both outcomes. Both preserve exactly the entries with matching row and column labels. The projectors specify four pair subspaces and the record resolution. Arbitrary changes of basis within a pair preserve the channel. The weights above refer to the chosen planar area. Spherical solid angle, Berry transport and clock rate require their own measurements.

<a id="mirror-arc-qomega-central-throat-berry"></a>

**Can a closed arc distinguish prototiles with identical address frequencies?** `MODEL / ARGUED` Follow the central child in the [prototile section measurement](#mirror-arc-qomega-prototile-inherited-cut). Order its columns as $a+b,b+c,c+a$. The parent coordinates of the child transform by $C=I+P$, where $P$ cycles $e_1\mapsto e_2\mapsto e_3\mapsto e_1$. After $n$ selections, the section covector obeys $\ell C^n=2^n\ell$. For any finite suffix triangle $W$, the determinant formula gives $m(C^nW)/m(C^n)=m(W)$. Each conditional address probability therefore matches its counterpart at a fresh root, including when different suffixes have different probabilities.

To compute the round metric, write $J$ for the three-by-three all-ones matrix. Since $C$ commutes with its transpose, $C^\top C=I+J$, and $J^2=3J$, the inherited Gram matrix is

$$
(C^n)^\top C^n=I+hJ,\qquad h=(4^n-1)/3.
$$

The squared overlap of any two distinct corner rays is $h^2/(1+h)^2$. It is $0$ at the standard root. After three central selections the vertices are $(2,3,3),(3,2,3),(3,3,2)$ and the squared overlap is $441/484$. One pairwise measurement therefore distinguishes models that agree on every planar address probability.

For a phase measurement, realize the three corners as Bloch directions in the real unit sphere and take the short great-circle arcs. Use Pancharatnam parallel transport on both arms. Compare the detour $1\to2\to3$ relative to the direct edge $1\to3$, closing with $3\to1$. In the spin-$1/2$ convention the oriented boundary has geometric phase $\gamma=-\Omega/2$. In the solid-angle formula for the three unnormalized vectors, the numerator has magnitude $|\det C^n|=2^n$. The denominator is the product of the three norms plus the sum of each pair's dot product times the opposite norm, giving $\sqrt{1+h}(1+4h)$. Hence the orientation-independent reading is

$$
\tan^2\gamma=\frac{4^n}{(1+h)(1+4h)^2}.
$$

The fresh root gives $1$ and the third central descendant gives $32/79475$. Reversing the comparison reverses the phase and preserves this squared reading. Carrying the parent section reproduces the full address distribution. Carrying the parent metric allows an observer to measure the angles between the inherited rays. In a Hamiltonian interferometer, cancel or calibrate and subtract the relative dynamical and instrumental phases to identify the geometric holonomy in the measured fringe.

## Calibration against the Riemann zeros

The [frozen Riemann hypothesis](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) places each nontrivial zero on the critical line. The closed-arc measurement below specifies how those zeros enter the filter.

<a id="mirror-arc-qomega-rh-central-filter"></a>

**Can calibration by critical-line zeros give a throat reading independent of the spectral window?** `MODEL / ARGUED` On the same oriented integer representatives as in the [central child](#mirror-arc-qomega-central-throat-berry), apply the [imported critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh). Choose finitely many nonreal nontrivial zeros with positive conjugation-symmetric weights summing to one. The multipliers $z_\rho=(\rho-1)/\rho$ have unit modulus because $\operatorname{Re}\rho=1/2$. For the axis cycle $P$, specify a measurement by adding each vector to a cyclic copy with multiplier $z_\rho$ and averaging its squared norm over the window. This gives

$$
F_\rho=I+z_\rho P,\qquad K=\sum_\rho w_\rho F_\rho^*F_\rho=(2-t)I+tJ,\qquad t=\sum_\rho w_\rho\operatorname{Re} z_\rho .
$$

Conjugate pairing cancels the imaginary part and $P+P^\top=J-I$. The eigenvalue along $(1,1,1)$ is $k_\parallel=2+2t$. Within the perpendicular plane it is $k_\perp=2-t$. For $\rho=1/2+i\gamma$ one has $\operatorname{Re}z_\rho=(\gamma^2-1/4)/(\gamma^2+1/4)$. The first positive ordinate satisfies $14<\gamma_1<15$, so every zero in the window has $|\gamma|>1/2$. Thus $0<t<1$ and $k_\parallel>k_\perp>0$. [Verified first-zero enclosure](https://flintlib.org/doc/acb_dirichlet/zeta-zeros.html) The weights and the cyclic coupling define this particular instrument.

Take $n$ central steps $C^n=(I+P)^n$. Each step doubles axial lengths, preserves lengths in the perpendicular plane, and $K$ acts by a scalar on each subspace. Its pullback has respective eigenvalues $4^n k_\parallel,k_\perp$. Write $c_n$ for the normalized **signed** inner product of any two distinct new corner directions in this metric. Then

$$
c_n=\frac{4^n k_\parallel-k_\perp}{4^n k_\parallel+2k_\perp},\qquad
\frac{1+2c_n}{1-c_n}=4^n\,\frac{1+2c_0}{1-c_0}.
$$

Using the same zero window and oriented corner representatives before and after a frame of three central steps gives an exact quotient of $64$. This calibration follows from the transfer matrix and the chosen positive spectral kernel. For these oriented representatives $4^n k_\parallel>k_\perp$ for every integer $n\ge0$, so $c_n>0$. An instrument measuring squared fidelity $f_n=c_n^2$ recovers the overlap as $c_n=\sqrt{f_n}$. This construction supplies an inner product from the spectrum. Identifying a clock or a field equation requires a corresponding dynamical law.

## Rational spin holonomy and the transport field

<a id="mirror-arc-qomega-rational-spin-holonomy"></a>

**Which of the 64 short-arc boundary transports admit a single rational projective quaternion?** `MODEL / ARGUED` Use the round metric of the [central cell](#mirror-arc-qomega-central-throat-berry). Follow the oriented boundary $a\to b\to c\to a$ of each triangle in the §30.11 integer edge-sum grid, using the minimal rotation from the starting ray to the terminal ray along each short great-circle edge. The product fixes the direction of $a$ and compares a direct edge with a two-edge detour having the same endpoints. Every pairwise dot product in a depth-three cell is positive. Write $A=a\cdot a,B=b\cdot b,C=c\cdot c$, $u=a\cdot b,v=b\cdot c,w=c\cdot a$, and $\delta=\det[a,b,c]$. The signed solid-angle half-angle formula gives the scalar and vector parts of the projective boundary quaternion as

$$
q=[A\sqrt{BC}+u\sqrt{AC}+vA+w\sqrt{AB}\,:\,\delta a].
$$

The vector part is rational and nonzero. The projective ray therefore admits a rational representative precisely when the scalar part is rational. Extract the square factors from the three radicals. Square roots of distinct positive squarefree integers are linearly independent over the rationals, and like terms have positive coefficients here. Thus $q$ has a rational representative precisely when $AB,BC,CA$ are all perfect squares, or equivalently when the squared vertex norms share their squarefree part. This criterion uses positive pairwise dot products and nondegeneracy.

Enumerating all $4^3$ edge-sum addresses and applying the integer square test leaves exactly the three-times-central cell. Its three squared norms are $22$, all three pairwise products are $21$, $\delta=8$, and $a=(2,3,3)$. Its primitive representative is $q=[935:8:12:12]$. Multiplying the integer quaternions $(22+p\cdot r,p\times r)$ for the three equal-norm edges $p\to r$, with later factors on the left, yields the same result. The three-times-$e_1$ corner gives $[19+6\sqrt{10}:1:0:0]$, exhibiting the required quadratic extension there. Thus all 64 cells have integer addresses and exactly one has a round boundary rotation stored exactly by a single rational projective quaternion. Projectivization identifies opposite lifts. A signed spinor comparison also requires a lift along the path.

<a id="mirror-arc-qomega-six-prime-transport-field"></a>

**Can six prime registers store the boundary transports of all 64 subcells exactly?** `MODEL / ARGUED` For each [short-arc boundary quaternion](#mirror-arc-qomega-rational-spin-holonomy), normalize a nonzero rational entry of its vector part to one. The resulting minimal coefficient field is independent of common scaling. In a depth-three face the scalar before this final normalization contains $\sqrt{AB},\sqrt{BC},\sqrt{CA}$ with positive coefficients, where $A,B,C$ are the squared vertex norms. Work in the real multiquadratic field they generate. Its Galois group acts by sign changes. In the chosen positive real embedding, changing any of these signs strictly decreases the scalar. Its stabilizer therefore consists exactly of the elements fixing all three radicals. Galois correspondence identifies the face field with the field generated by the three radicals. Their square classes multiply to the trivial class, giving rank at most two. Integer squarefree enumeration finds $1$ face of degree $1$, $21$ of degree $2$, and $42$ of degree $4$.

The $45$ vertices of the depth-three mesh are connected by its edges, and $e_1$ has squared norm one. Every edge supplies $\sqrt{AB}$. Dividing by a known $\sqrt A$ along an edge recovers $\sqrt B$, so the common field contains the square root of every vertex norm squared. Conversely these radicals suffice for all faces. The distinct squared norms are

$$
1,\ 2,\ 5,\ 6,\ 10,\ 13,\ 14,\ 18,\ 21,\ 22.
$$

The primes $2,5,13$ occur directly, and $6/2,14/2,22/2$ supply $3,7,11$. Distinct primes have independent rational square classes, so the smallest common field is

$$
E=\mathbb Q(\sqrt2,\sqrt3,\sqrt5,\sqrt7,\sqrt{11},\sqrt{13}),\qquad [E:\mathbb Q]=64 .
$$

This gives the six prime registers an exact arithmetic interpretation. Address a basis element $b_S=\prod_{p\in S}\sqrt p$ by a subset of the six primes and store the $64$ rational coefficients. Multiplication uses $b_Sb_T=(\prod_{p\in S\cap T}p)b_{S\triangle T}$. Splitting an address into two groups of three bits arranges the coefficients in eight rows and eight columns. Under ordinary matrix multiplication, a unital embedding $E\hookrightarrow M_d(\mathbb Q)$ would make $\mathbb Q^d$ a vector space over $E$, so $64\mid d$. Multiplication of $E$ on itself attains $d=64$. This gives an algebraic test for the proposed correspondence to the prototile's eight-slot density operator. The degree calculation concerns projective rotation coefficients. Normalizing a signed unit spinor has separate square-root requirements.

<a id="mirror-arc-qomega-bilateral-register"></a>

**How can the six prime generators act exactly on one eight-by-eight table?** `MODEL / ARGUED` In the subset basis of the [common coefficient field](#mirror-arc-qomega-six-prime-transport-field), assign the address bits for $2,3,5$ to rows and those for $7,11,13$ to columns. For the bit associated with $p$, let $B_p$ take $e_j$ to the bit-flipped $e_{j'}$ when that bit is zero and to $p e_{j'}$ when it is one. Thus $B_p^2=pI$. On a rational coefficient table $X$, multiplication by $\sqrt p$ acts as $X\mapsto B_pX$ for a row bit and as $X\mapsto XB_p^\top$ for a column bit. The six maps commute and their subset products take the unit address to every basis element. These bilateral maps realize faithful regular multiplication on the $64$-dimensional coefficient space.

An observer retaining only the eight row slots can take the marginal $\rho_L(X)=XX^\top/\operatorname{Tr}(XX^\top)$ for $X\ne0$. Compare $X=I$ to $X'=U$, where $U$ swaps each adjacent pair of columns. Both initially give $I/8$. After the right-side $\sqrt7$ update, $B_7^\top B_7$ has alternating diagonal entries $1,49$ on zero-based addresses. The total trace is $200$. The total probability of even rows is $1/50$ in the first preparation and $49/50$ in the second. The initial row marginal therefore cannot determine the subsequent row distribution under this same update. A quantum-filter realization can use the contraction $B_7/7$ and condition on success. Both preparations have success probability $25/49$. Predictions for the full measurement also require the other outcome.
