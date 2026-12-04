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
