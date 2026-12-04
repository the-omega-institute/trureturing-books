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

Let $a_n$ be the first vertex of the central triangle at depth $n$. Use the integer quaternion $E_{pr}=(p\cdot p+p\cdot r,\ p\times r)$ on the directed edge $p\to r$. The ordered boundary product is $Q_n=E_{ca}(E_{bc}E_{ab})$.

::: {.theorem #thm-ou-octant-central-integer-hamilton title="The integer boundary product at every central depth" lean="D5/S3/Geometry/UnitQuaternions/CentralOctantHamiltonLaw.integerBoundary_eq"}
For every natural number $n$, put $h=(4^n-1)/3$. Then

$$
Q_n=2(1+h)\big((1+h)(1+4h),\,2^n a_n\big).
$$
:::

::: proof
The central Gram matrix gives squared norm $1+h$ at each vertex and dot product $h$ for each distinct pair. The oriented determinant is $2^n$. Substitution into the three-edge Hamilton product gives the displayed factor and an imaginary part parallel to the first vertex. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-octant-central-hamilton-phase-square title="The squared phase ratio of the central boundary" lean="D5/S3/Geometry/UnitQuaternions/CentralOctantHamiltonLaw.phaseSq_integerBoundary"}
For every natural number $n$, the real part of $Q_n$ is positive, and

$$
\frac{\|\operatorname{Im}Q_n\|^2}{(\operatorname{Re}Q_n)^2}=\frac{4^n}{(1+h)(1+4h)^2}.
$$
:::

::: proof
Cancel the common factor $2(1+h)$. The squared imaginary length is $4^n(1+h)$ and the scalar is $(1+h)(1+4h)>0$. Their ratio after squaring the scalar yields the formula. The full proof is checked by the Lean kernel.
:::

At the root the squared ratio is $1$. Three central selections give $Q_3=88(935,8,12,12)$ and the ratio $32/79475$. For a phase measurement, realize the directions as Bloch states and compare a direct arm with a two-edge detour, both Pancharatnam-parallel along the short great-circle arcs. Under the spin-$1/2$ convention $\gamma=-\Omega/2$, the ratio reads $\tan^2\gamma$. Reversing the boundary reverses the phase. Carrying the parent section reproduces the address probabilities. Carrying the parent metric allows the angles between the rays to be measured. Extracting the geometric phase from interference fringes requires the relative dynamical and instrumental phases to cancel or to be independently calibrated and subtracted.

<a id="mirror-arc-qomega-zero-phase-density"></a>

**If paired Riemann zeros set the observer's azimuth, which reading retains the prime-power signal?** `MODEL / ARGUED` Start with the [two-slot rational arc instrument](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-arc-purity-clock). The [frozen classical RH statement](lean:D5/S3/Zeros/GRH.riemannHypothesis) in [@thm-ou-ch03-imported-rh] gives the paired nontrivial zeros $\rho=1/2\pm i\gamma$. Fix $x>1$. Draw one of the $N=N(Y)>0$ positive ordinates $0<\gamma\le Y$ uniformly with multiplicity, then choose either sign with equal probability. Put $\phi=\pm\gamma\log x$. Then $x^{\rho-1/2}=e^{i\phi}$ has unit modulus. Set the second Bloch axis to $(R\cos\phi,R\sin\phi,c)$, with the same initial coordinate state. Write $M_k=N^{-1}\sum_\gamma\cos(k\gamma\log x)$. Discard the measurement outcomes and the phase label. The resulting two-slot state has Bloch vector $(cRM_1,0,c^2)$, hence

$$
\langle X\rangle=cRM_1,\qquad \mathcal P=\tfrac12(1+c^4+c^2R^2M_1^2).
$$

The transverse measurement gives a signed response. Purity retains its square. Landau's fixed-base formula gives $NM_k/Y\to-\Lambda(x^k)/(2\pi x^{k/2})$, while $N/Y\to\infty$. For $cR\ne0$ the observable $(N/Y)\langle X\rangle$ thus retains a signed prime-power term. Subtracting the purity baseline $(1+c^4)/2$ and scaling by $(N/Y)^2$ gives the limit $c^2R^2\Lambda(x)^2/(8\pi^2 x)$. Both endpoints have $cR=0$. At $\kappa=1$ ($\nu=0$) the axes coincide, the output remains the coordinate pure state, and the purity is $1$. At $\kappa=1/2$ ($\nu=1$) the output is $I_2/2$ with purity $1/2$. The transverse reading vanishes at both ends. RH supplies the unit phase, the fixed-base formula supplies its mean, and the observer axis and phase sampling specify the experiment. [Instrument and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7394170778)

<a id="mirror-arc-qomega-common-zero-phase"></a>

**What can the eight-slot cell remember when three local observers see the same density matrices?** `MODEL / ARGUED / CERT` Factor the eight slots into the three labeled two-slot systems of address bits $b_1,b_2,b_3$. Apply the [paired-zero azimuth cut](#mirror-arc-qomega-zero-phase-density) on each, with a product preparation conditional on the phases. Compare independent phase draws with a single shared draw. Every one-factor reduced state agrees across protocols. Set $A=1+c^4$ and $B=c^2R^2$. The trace overlap of two conditional states is $(A+B\cos(\phi-\phi'))/2$. The independent eight-slot purity is consequently $(A+B M_1^2)^3/8$. The shared purity is $\mathbb E[(A+B\cos(\phi-\phi'))^3]/8$, where the expectation uses two independent draws of the common phase. Conjugate pairing gives $\mathbb E\cos(k(\phi-\phi'))=M_k^2$. At fixed $x>1$, widening the zero window gives $M_1,M_2,M_3\to0$ by Landau's formula. Expanding the cube leaves a shared-minus-independent purity difference of $3AB^2/16$. At $\nu=1/2$ its value is $2744928/244140625$.

Two of the three factors distinguish the finite-window protocols whenever $B>0$ and $|M_1|<1$. Measure the Pauli observable $(X\otimes X+Y\otimes Y)\otimes I_2$ on $b_1,b_2$, with the identity on $b_3$. Exchangeability gives the same result for either other pair. For this measurement, the shared-minus-independent expectation is $B(1-M_1^2)$. Take $\nu=1/2$ and the first $100\,000$ positive ordinates with their negative partners. At $128$-bit ball precision and input radius $3\cdot10^{-9}$ per ordinate, the eight-slot purity differences for $x=2,6,13$ lie in $(0.01126638,0.01126639)$, $(0.01124322,0.01124323)$ and $(0.01125650,0.01125652)$, respectively. The common draw produces a classical mixture of product states. This gives a joint phase record that coexists with identical local readings. [Parameters, input table and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7394170778)

<a id="mirror-arc-qomega-three-corner-fixed-metric"></a>

**After three returns through one corner, can a fixed observer still recognize an orthogonal pair?** `MODEL / ARGUED` In the [integer edge-sum subdivision](#mirror-arc-qomega-prototile-inherited-cut), retaining the vertex $e_i$ a total of $n$ times takes child coordinates to parent coordinates by $U_i=I+n e_i u_i^\top$, where $\mathbf1=(1,1,1)^\top$ and $u_i=\mathbf1-e_i$. Give all three branches the same symmetric positive definite metric $G$. The overlap of two rays is $\kappa_G(x,y)=(x^\top G y)^2/[(x^\top Gx)(y^\top Gy)]$. For branch $i$ choose the frame directions $x_i=e_i$ and $y_i=G^{-1}u_i$. These probes can have signed coordinates. Each pair begins orthogonal. The worst overlap among the three pairs has a sharp lower bound,

$$
\min_{G\succ0}\ \max_{i=1,2,3}\ \kappa_G(U_ix_i,U_i y_i)
=\frac{16n^2}{9+16n^2}.
$$

Put $a_i=e_i^\top G e_i$ and $b_i=u_i^\top G^{-1}u_i$. Since $U_i x_i=x_i$ and $U_i y_i=y_i+n b_i x_i$, the overlap is $n^2a_ib_i/(1+n^2a_ib_i)$. To compare the three branches, take the half-turn about $\mathbf1$ in the metric $G$, namely $H=2\mathbf1\mathbf1^\top G/(\mathbf1^\top G\mathbf1)-I$. It fixes $\mathbf1$, has trace $-1$, and preserves the $G$-norm. Thus $\sum_i u_i^\top H e_i=\mathbf1^\top H\mathbf1-\operatorname{Tr}H=4$. Cauchy's inequality gives $u_i^\top H e_i\le\sqrt{a_i b_i}$, so at least one product reaches $16/9$ or more. The rational metric with diagonal entries $1$ and off-diagonal entries $1/4$ gives $a_i b_i=16/9$ for every branch and attains the bound.

Among the 64 depth-three addresses this test uses the three words that always retain the same corner. For the minimizing metric, the first probe pair has representatives $e_1$ and $(-1,2,2)$. The latter becomes $(11,2,2)$ under $U_1$, changing the overlap from $0$ to $16/17$ in the fixed metric. An observer carrying the metric $U_i^{-\top}GU_i^{-1}$ into parent coordinates reads exactly the original angle. These measurements concern frame directions. Relating them to proper time or gravity requires a clock dynamics.

<a id="mirror-arc-qomega-corner-fibonacci-height"></a>

**How close can orthogonal directions look to a rational observer?** `MODEL / ARGUED` Use the [fixed metric for the depth-three corners](#mirror-arc-qomega-three-corner-fixed-metric) with diagonal entries $1$ and off-diagonal entries $1/4$. On the rational frame plane for the first corner, $e=(1,0,0)$ and $f=(-1,2,2)/3$ are orthonormal in this metric. The three-step map $U$ fixes $e$ and takes $f$ to $4e+f$. For coprime integers $p,q$, use the orthogonal rays represented by $x=qe+pf$ and $y=-pe+qf$ as probes. Write $H=p^2+q^2$ for their arithmetic height and $\kappa$ for the overlap of the two images in the fixed metric. With $A=q^2+4pq-p^2$ and $d=p^2+pq-q^2$, we have

$$
\kappa=\frac{16A^2}{H^2+16A^2},\qquad
5H^2-A^2=4d^2,\qquad
\frac{80}{81}-\kappa=\frac{64d^2}{81(81H^2-64d^2)} .
$$

In the $(e,f)$ basis the image vectors have coordinates $(q+4p,p)$ and $(4q-p,q)$. Their dot product is $4A$ and their determinant is $H$, giving the first identity. Expanding the second and substituting it into the first gives the third.

The rational probes in this plane have overlap supremum $80/81$. Every finite integer address has $d\ne0$, since for $q\ne0$ a zero would force $p/q$ to solve $t^2+t-1=0$. An address of height at most $H_0$ therefore misses the supremum by at least $64/[81(81H_0^2-64)]$. Starting from $(p,q)=(0,1)$, iterate $(p,q)\mapsto(q,p+q)$. At each step $d$ changes sign and its magnitude stays $1$. At the resulting Fibonacci heights $H_0=1,2,5,13,\dots$ the gap bound is attained. The first three optimal readings are $16/17,\ 64/65,\ 1936/1961$. Every finite comparison uses integers, and the error along this sequence is known exactly.

Transport the calibration with the branch by setting $G_{\rm tr}=U^{-\top}GU^{-1}$. The same image vectors satisfy $(Ux)^\top G_{\rm tr}(Uy)=x^\top Gy=0$, and both squared norms in this metric equal the original squared norms. Every admissible probe pair therefore has zero overlap under the transported calibration.

<a id="mirror-arc-qomega-corner-height-staircase"></a>

**Does every additional unit of integer address budget improve the observer's resolution?**

::: {.theorem #thm-ou-octant-corner-height-every-budget title="Maximum squared overlap at finite height in the depth-three corner" lean="D5/S3/Geometry/UnitQuaternions/OctantThirdCornerOverlap.every_budget"}
In the specified rational frame plane of the depth-three corner, the shear sends the orthogonal probes $(q,p),(-p,q)$ to $(q+4p,p),(4q-p,q)$. For a signed integer address $(p,q)$, write $H=p^2+q^2$, $A=q^2+4pq-p^2$, $N=16A^2$ and $D=H^2+N$. Let $F_n$ be the Fibonacci numbers with $F_0=0,F_1=1$, and put $h_n=F_n^2+F_{n+1}^2$. For every positive integer budget $B$ there is an $n$ with $0<h_n\le B<h_{n+1}$. Every integer address with $0<H\le B$ has $D>0$, and the maximum of its squared normalized overlap $N/D$ is
$$
\frac{80h_n^2-64}{81h_n^2-64}.
$$
The address $(F_n,F_{n+1})$ has coprime coordinates and gives $N=80h_n^2-64$ and $D=81h_n^2-64$. See the [rational frame construction](#mirror-arc-qomega-corner-fibonacci-height).
:::

::: proof
Put $d=p^2+pq-q^2$. Then $N=80H^2-64d^2$. The overlap increases strictly with $H/|d|$. Modulo $5$, the identity $4d\equiv(2p+q)^2$ restricts $d$ to residues $0,1,4$. The defect of a nonzero finite address is nonzero, so $|d|=1$ or $|d|\ge4$. To list the heights with $|d|=1$, use a simultaneous sign flip or a quarter-turn $(p,q)\mapsto(-q,p)$. Both operations preserve $H$ and $|d|$, allowing a representative with $p\ge0$ and $q>0$. If $p=0$, then $q=1$. If $p>0$, then $p\le q$ since $p>q$ would give $d>1$. The inverse step $(p,q)\mapsto(q-p,p)$ preserves $|d|$ and strictly reduces the sum of the coordinates. It must reach $(0,1)$, which accounts for every unit-defect height.

Successive heights $h,h'$ satisfy $h'<3h$ since $3(p^2+q^2)-[q^2+(p+q)^2]=p^2+(p-q)^2>0$. Whenever $h\le B<h'$, a probe with $|d|\ge4$ has $H/|d|\le B/4<h$, whereas the address of height $h$ attains $h$. The full proof is checked by the Lean kernel.
:::

For instance, raising the budget from $5$ through $12$ leaves the best reading at $1936/1961$. At $13$ it rises to $13456/13625$. The maximum starts at $16/17$ for $B=1$ and then increases exactly at budgets $2,5,13,34,89,\dots$. This budget measures the size of integer probe coordinates. Relating it to elapsed time calls for a separate clock protocol.

<a id="mirror-arc-qomega-corner-prime-gates"></a>

**Which primes can detect departure from an optimal corner address?** `MODEL / ARGUED` Take coprime probe coordinates $p,q$ in the [rational depth-three frame](#mirror-arc-qomega-corner-fibonacci-height). For a modulus $m\ge1$ let the detector record $m\mid d$, where $d=p^2+pq-q^2$. Whenever the detector fires, $q$ is coprime to $m$, since any common prime factor would divide $p$ as well. The event is therefore equivalent to $r=pq^{-1}\pmod m$ satisfying $r^2+r-1=0\pmod m$. Conversely, each root is realized by $(p,q)=(r,1)$. Write $a(m)$ for the number of admissible slope residues and put $a(1)=1$. For example, $(3,1)$ and $(14,1)$ give the same root modulo $11$, with integer defects $11$ and $209$. Allowing nonprimitive coordinates gives defect $4$ at $(2,2)$, while $a(4)=0$.

For primes $\ell\ne2,5$, the identity $4(r^2+r-1)=(2r+1)^2-5$ and quadratic reciprocity give two cases. Primes $\ell\equiv1,4\pmod5$ have two simple roots. Each lifts uniquely to every higher prime power since $2r+1$ is invertible. Primes $\ell\equiv2,3\pmod5$ have no root. Direct substitution also rules out $2$. The only root modulo $5$ is $2$, and $r=2+5k$ gives $r^2+r-1\equiv5\pmod{25}$, excluding all higher powers of $5$. The Chinese remainder theorem gives multiplicativity on coprime arguments. If $m$ is a product of positive powers of $k$ distinct primes congruent to $1$ or $4$ modulo $5$, optionally multiplied by a single factor $5$, then $a(m)=2^k$. All remaining moduli have $a(m)=0$. For all $m,n$ this yields

$$
a(mn)\le a(m)a(n).
$$

When $a(m)$ and $a(n)$ are positive, independently chosen roots must agree at every shared split prime. Each such prime contributes an extra factor of two on the right. If both moduli contain $5$, the combined count vanishes.

Let $\chi_5$ be the real quadratic character modulo $5$ and put $x=\ell^{-s}$. The local series for split, inert and ramified primes are $(1+x)/(1-x),\,1,\,1+x$, respectively. In the half-plane of absolute convergence $\Re s>1$ their product gives

$$
D(s)=\sum_{m\ge1}\frac{a(m)}{m^s}=\frac{\zeta(s)L(s,\chi_5)}{\zeta(2s)} .
$$

This spectral function with nonnegative coefficients comes from a specified divisibility measurement. It counts slope residues. Individual finite addresses in the same residue class can still have different heights and overlaps.

<a id="mirror-arc-qomega-corner-finite-heat-signs"></a>

**Can the divisibility readout cross its linear term at finite scales?** `CERT` For the [corner slope counts](#mirror-arc-qomega-corner-prime-gates) $a(m)$, take $E(X)=\sum_{m\ge1}a(m)\exp(-m/X)-cX$, with $c=L(1,\chi_5)/\zeta(2)$. Grouping the character series modulo $5$ gives $L(1,\chi_5)=-\sum_{j=1}^4\chi_5(j)\psi(j/5)/5$, where $\psi(z)=\Gamma'(z)/\Gamma(z)$ is the digamma function. The constant terms cancel because the character values sum to zero. Interval evaluation gives $0.26165726009230781751<c<0.26165726009230781752$.

| Smoothing scale $X$ | Enclosure for $E(X)$ |
| ---: | ---: |
| $15\,000$ | $(0.00062105,\,0.00062106)$ |
| $20\,000$ | $(-0.00007029,\,-0.00007027)$ |
| $30\,000$ | $(0.00048974,\,0.00048975)$ |
| $50\,000$ | $(-0.00034323,\,-0.00034321)$ |

At each scale take $N=70X$, generate the integer coefficients from the prime-power root counts, and evaluate the finite sum in 128-bit ball arithmetic. There are at most $m$ slope residues modulo $m$. Writing $r=e^{-1/X}$, the omitted positive tail is therefore at most $r^{N+1}[(N+1)-Nr]/(1-r)^2$. The same bound gives uniform convergence on each compact subinterval of the positive real axis, so the residual is continuous. Each open interval between consecutive scales in the table contains at least one zero of $E(X)$. [Finite intervals and full replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7396172715)

<a id="mirror-arc-qomega-corner-three-local-zeros"></a>

**Can a unit-width interval locate a crossing of the linear term?** `CERT` For the [four finite-scale corner readings](#mirror-arc-qomega-corner-finite-heat-signs), each of the following open intervals contains exactly one residual zero. The derivative enclosure covers the whole interval.

| Scale interval | Left residual sign | Right residual sign | Enclosure for $E'(X)$ |
| --- | --- | --- | --- |
| $(19234,19235)$ | $+$ | $-$ | $(-1.17,-0.83)\times10^{-7}$ |
| $(24548,24549)$ | $-$ | $+$ | $(0.70,0.90)\times10^{-7}$ |
| $(43369,43370)$ | $+$ | $-$ | $(-0.87,-0.73)\times10^{-7}$ |

Put $M_j(X)=\sum_{m\ge1}m^j a(m)e^{-m/X}$. The exponential tail on compact intervals permits termwise differentiation, giving $E'=M_1/X^2-c$ and $E''=M_2/X^4-2M_1/X^3$. Each moment increases with $X$. On a unit interval $[\ell,u]$, the second derivative lies between $M_2(\ell)/u^4-2M_1(u)/\ell^3$ and $M_2(u)/\ell^4-2M_1(\ell)/u^3$. Applying this bound to the first derivative at the left endpoint establishes its sign over the full interval. Opposite endpoint signs ensure existence and strict monotonicity gives local uniqueness. [Endpoint enclosures, moment tails and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7396224721)

<a id="mirror-arc-qomega-corner-landau-zero-poles"></a>

**Can the smoothed prime readout of the corner stay on one side of its linear term?** `MODEL / ARGUED` For the nonnegative slope counts $a(m)$ from the [corner divisibility gates](#mirror-arc-qomega-corner-prime-gates), take the exponentially weighted reading $S(X)=\sum_{m\ge1}a(m)e^{-m/X}$, $X>0$. Its Dirichlet series is $D(s)=\zeta(s)L(s,\chi_5)/\zeta(2s)$. The residue at $s=1$ is $c=L(1,\chi_5)/\zeta(2)>0$. The sign also follows by grouping the character series modulo $5$, since $1/(5k+1)-1/(5k+2)-1/(5k+3)+1/(5k+4)>0$ for each $k\ge0$.

Invoke the book's frozen results [@thm-ou-ch03-imported-rh]. Classical RH places each nontrivial zeta zero $\rho$ on the line $\Re\rho=1/2$. The denominator consequently vanishes at $s=\rho/2$, and the numerator's zeta factor has no zero on this line of real part $1/4$. For the factor $L(s,\chi_5)$ we use the separate Dirichlet zero-line result cited in the same theorem. Thus $D$ has a pole at every $\rho/2$ of exactly the multiplicity of $\rho$. On the positive real axis $\zeta(2s)$ has no zero, and its pole at $2s=1$ gives a removable continuation for the quotient.

Set $E(X)=S(X)-cX$. For $\Re s>1$,

$$
\int_1^\infty E(X)X^{-s-1}\,dX
=\Gamma(s)D(s)-\frac{c}{s-1}-\int_0^1 S(X)X^{-s-1}\,dX .
$$

The last term is entire because $S(X)$ decays exponentially at zero. The principal parts at $s=1$ cancel. The right side is analytic on the real axis for $s\ge1/4$ and retains the nonreal poles at $\rho/2$. Fix any real $\beta<1/4$ and $C>0$. If $E(X)+CX^\beta$ is eventually nonnegative, its Mellin transform over $[1,\infty)$ adds $C/(s-\beta)$ to the displayed expression. A nonreal pole places its abscissa of convergence at or to the right of $1/4$. Landau's theorem for an eventually nonnegative integrand then requires a singularity at that real abscissa, contradicting the real-axis analyticity. Apply the same reasoning to $CX^\beta-E(X)$. For each such $\beta,C$, there are arbitrarily large $X$ with $E(X)>CX^\beta$ and, separately, arbitrarily large $X$ with $E(X)<-CX^\beta$. The linear term $cX$ and the signed residual belong to the same specified smoothing protocol.

<a id="mirror-arc-qomega-corner-heat-pole-residue"></a>

**How much two-sided variation does the first pair of zeros force in the measured error?** `MODEL / ARGUED` Use the [corner heat-readout residual](#mirror-arc-qomega-corner-landau-zero-poles) $E(X)=S(X)-cX$. Let $\rho_1$ be the first nontrivial zeta zero of positive ordinate and put $s_1=\rho_1/2=\sigma+i\omega$, where $\sigma=1/4$. The Mellin residue at $s_1$ is

$$
R=\frac{\Gamma(s_1)\zeta(s_1)L(s_1,\chi_5)}{2\zeta'(\rho_1)} .
$$

The factor two comes from differentiating $\zeta(2s)$. Evaluating the first zero and then $\zeta'$ on its enclosure at 160-bit ball precision puts the real part of the derivative in $(0.7832,0.7834)$. Four Hurwitz zeta evaluations give $L(s_1,\chi_5)=5^{-s_1}\sum_{j=1}^4\chi_5(j)\zeta(s_1,j/5)$. The resulting bounds are $1.58461199198\times10^{-5}<|R|<1.58461199200\times10^{-5}$. [Interval replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7396126747)

Fix $A>0$. If $E(X)\le AX^\sigma$ eventually, the Mellin transform $F$ of $AX^\sigma-E(X)$ converges throughout $\Re s>\sigma$. Indeed, put $H_E(s)=\Gamma(s)D(s)-c/(s-1)-\int_0^1 S(X)X^{-s-1}\,dX$. The [Mellin transform of the corner count](#mirror-arc-qomega-corner-landau-zero-poles) continues the transform of $E$ on $[1,\infty)$. Subtraction of the main term cancels the pole at $s=1$, so $H_E$ and hence $F(s)=A/(s-\sigma)-H_E(s)$ are analytic at every real $s>\sigma$. Eventual nonnegativity now rules out an abscissa of convergence in that interval by Landau's theorem. As real $t$ decreases to zero, $tF(\sigma+t)\to A$ and $tF(\sigma+t+i\omega)\to-R$. Removing a fixed initial interval changes these expressions by $O(t)$. Multiplication by $X^{-i\omega}$ in the remaining integral bounds its modulus by the real-axis integral, so $A\ge|R|$. Applying the same argument to the opposite sign gives

$$
\limsup_{X\to\infty}\frac{E(X)}{X^{1/4}}\ge |R|,\qquad
\liminf_{X\to\infty}\frac{E(X)}{X^{1/4}}\le -|R|.
$$

The bound uses a single pole. Other zeros can still affect individual readings and the scale of the first excursion.

<a id="mirror-arc-qomega-native-cut-prime-label"></a>

**How can a prime distinguish one right turn from two on the same pair of eight-edge loops?** `MODEL / ARGUED` The frozen [@thm-ou-eight-loop-native-word] gives blocks $A,B$ with the same signed base vertex, edge count and spin transport, and cyclic right-turn counts $1,2$. Give the observer a coprime integer register $v=(p,q)$. At each right turn, including the closing join, update it by $J(p,q)=(-q,p)$. This independent register has no feedback into the native spin. Block $A$ writes $Jv$ and block $B$ writes $J^2v=-v$. Both preserve the integer height $p^2+q^2$. For the [corner defect](#mirror-arc-qomega-corner-prime-gates) $d(p,q)=p^2+pq-q^2$, expansion gives $d(Jv)=-d(v)$. An observer recording only whether $m\mid d$ therefore gets identical answers at every modulus.

A labeled slope gives a finer readout. Suppose $m>1$ passes the divisibility gate and put $r=pq^{-1}\pmod m$. Then $r(r+1)=1\pmod m$. Block $B$ keeps slope $r$ and block $A$ yields $-r^{-1}=-1-r$. They coincide exactly when $2r+1=0\pmod m$. Since $(2r+1)^2\equiv5\pmod m$, coincidence forces $m\mid5$; the unique root $2$ modulo $5$ is indeed fixed. Thus every passing modulus other than $1,5$ distinguishes the blocks by their labeled residues. The smallest witness is $m=11$ with $v=(3,1)$, giving $7$ for $A$ and $3$ for $B$. An observer who combines the conjugate roots $\{3,7\}$ into one label loses the distinction. Interpreting the register as a proper clock requires a separate coupling law.

A composite modulus identifies the factor at which the labels collide. For each passing $m$, the relation $(2r+1)^2\equiv5\pmod m$ and $25\nmid m$ give $\gcd(2r+1,m)=\gcd(5,m)$. Take $m=55$ and incident slope $r=47$. The outputs $7,47$ both reduce to $2$ modulo $5$ and reduce to $7,3$ modulo $11$.

<a id="mirror-arc-qomega-native-root-memory"></a>

**Can the same apparatus identify the route after discarding the incident slope?** `MODEL / ARGUED` Take the [native one- and two-turn loops](#mirror-arc-qomega-native-cut-prime-label) with equal route priors. Fix $X>0$ and prepare each legal pair $(m,r)$ with probability $e^{-m/X}/S(X)$, where $S(X)=\sum_m a(m)e^{-m/X}$. Each modulus contributes once per root. The observer reads the modulus and final slope. An observer who remembers the incident slope identifies the route on every trial except at $m=1,5$. Each of these moduli has a single root and entails error probability $1/2$. The minimum error is consequently

$$
P_{\rm ref}(X)=\frac{e^{-1/X}+e^{-5/X}}{2S(X)}.
$$

After the incident slope is discarded, route $B$ leaves the uniform root distribution at each modulus intact, and route $A$ permutes the same root set by $r\mapsto-1-r$. Their final distributions agree term for term. The minimum error then equals $1/2$ at every scale. Both experiments use the same preparation and spin transport.

Calibrate the denominator with the linear term $cX$ and call the resulting prediction $P_{\rm lin}$. With $E(X)=S(X)-cX$,

$$
P_{\rm ref}-P_{\rm lin}=-\frac{(e^{-1/X}+e^{-5/X})E(X)}{2cXS(X)}.
$$

The [three enclosed zeros of the corner residual](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7396224721) therefore also locate crossings of the true route error and the linear prediction. Each crossing reverses direction.

<a id="mirror-arc-qomega-native-cut-order-bracket"></a>

**What can record the order of two blocks with one and two right turns?** `MODEL / ARGUED` Compare the chronological words $AB$ and $BA$ in the [right-turn register for the native loops](#mirror-arc-qomega-native-cut-prime-label). By [@thm-ou-eight-loop-native-word], they start and close at the same base and both have $16$ edges, three cyclic right turns, and signed transport $H^2$, where $H$ is the native spin of one block. In both experiments add the same observer operation at the join. Update the integer register by $F(p,q)=(q,p+q)$ a total of $n$ times. Each block still counts its incoming turn according to the original convention. The operation acts on the observer coordinates. Since $A$ writes $J$ and $B$ writes $J^2=-I$, with $J(p,q)=(-q,p)$, the two outputs are $-x,-y$ for $x=F^nJv$ and $y=JF^nv$.

Put $h=p^2+q^2$, $d=p^2+pq-q^2$, and let $f_0=0,f_1=1,f_{k+2}=f_{k+1}+f_k$. For every $n\ge0$,

$$
x\cdot y=(-1)^n h,\qquad \det[x,y]=f_{2n}d,\qquad
x-y=f_n(2p+q,p-2q).
$$

The rows of $F^n$ are $(f_{n+1}-f_n,f_n)$ and $(f_n,f_{n+1})$. Substitution gives the identities using $\det F^n=(-1)^n$ and $f_n(2f_{n+1}-f_n)=f_{2n}$. The common minus sign leaves the dot product, determinant and projective reading unchanged. The squared overlap in the register frame is therefore

$$
\kappa(x,y)=\frac{h^2}{h^2+f_{2n}^2 d^2}.
$$

Starting from $(3,1)$ and updating once at the join gives $x=(3,2)$ and $y=(-4,1)$. Their determinant is $11$. The rational rays differ and have squared overlap $100/221$, yet the two rays agree modulo $11$. Equal native signed transport, edge and turn counts, and even this modular ray reading can thus coexist with an exact coordinate record of the block order.

More generally, take a primitive input and any prime $\ell$. The two output vectors remain nonzero modulo $\ell$ because $F$ and $J$ are unimodular. Their rays coincide modulo $\ell$ exactly when $\ell\mid f_{2n}d$. The signed coordinate pairs agree modulo $\ell$ if and only if $\ell\mid f_n\gcd(5,d)$. Indeed, a common divisor of the linear factors $2p+q,p-2q$ in $x-y$ divides $5p$ and $5q$, so their gcd is $1$ or $5$. Both factors vanish modulo $5$ precisely when $p\equiv2q\pmod5$, equivalently $5\mid d$ by $(2p+q)^2=4d+5q^2$.

- <a id="mirror-arc-qomega-six-block-records"></a> [How many final register readings do 64 six-block paths produce?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-block-records) · [Readouts of the six-block register](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-block-records) <details><summary>Individual studies</summary><a id="mirror-arc-qomega-six-native-reading-cost"></a> [How many join updates recover the order of six blocks from a single endpoint?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-native-reading-cost) · <a id="mirror-arc-qomega-six-finite-resolution"></a> [Can a finite register still distinguish the same paths?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-finite-resolution) · <a id="mirror-arc-qomega-six-prime-preparation-cost"></a> [How much does changing the incident direction cost when identifying the same paths?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-prime-preparation-cost) · <a id="mirror-arc-qomega-six-octant-cut"></a> [Which bits survive when the observer splits a six-block path in half?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-octant-cut) · <a id="mirror-arc-qomega-six-prime-smoothing-crossings"></a> [In which direction does linear normalization bias the prime-weighted observation?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-prime-smoothing-crossings)</details>

- <a id="mirror-arc-qomega-bilateral-hopf-cuts"></a> [What does it matter which octant label the observer already knows?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bilateral-hopf-cuts) · [Copy number and directional information](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bilateral-hopf-cuts) <details><summary>Individual studies</summary><a id="mirror-arc-qomega-bilateral-ray-readout"></a> [What changes if the detector identifies opposite directions?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bilateral-ray-readout) · <a id="mirror-arc-qomega-bilateral-single-qubit"></a> [How well can an observer guess the address from one qubit?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bilateral-single-qubit) · <a id="mirror-arc-qomega-octant-second-copy"></a> [At which copy do the left and right cuts become distinguishable as address-reading tasks?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-octant-second-copy) · <a id="mirror-arc-qomega-route-copy-count"></a> [How many spins can reveal which of two octant routes reached the same point?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-route-copy-count) · <a id="mirror-arc-qomega-many-copy-arc-error"></a> [After the sixth copy reveals the first difference, how far can more copies reduce the error?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-many-copy-arc-error) · <a id="mirror-arc-qomega-hidden-tangent-onset"></a> [When the observer knows only the tangent distribution, how many copies reveal the route?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-hidden-tangent-onset)</details>

<a id="mirror-arc-qomega-balanced-six-copies"></a>

**Can the two native routes be distinguished after balancing the octant frame?** `MODEL / ARGUED` The eight octant rotations occupy two four-element cosets of the tetrahedral rotation group. The remaining coset contains the identity and three diagonal half-turns. One uniform gate reaches the first two cosets. After two gates the probability of returning to the identity coset is $1/2$. Choosing one or two gates with probabilities $1/3,2/3$ makes all twelve final frames equally likely. An independently preselected positive gate count $K$ must satisfy $\mathbb E[(-1/2)^K]=0$ to balance the cosets. The inequality $k\ge5/3+(4/3)(-1/2)^k$, with equality only at $1,2$, gives minimum mean cost $5/3$. The one- and two-step coordinate product averages also have a [frozen calculation](lean:D5/S3/Geometry/UnitQuaternions/HurwitzAxisCovariance.coordinate_moments).

Share the final frame across $t$ identical preparations. The direct and detour arcs send the initial tangent $ce_2+se_3$, with $c^2+s^2=1$, to $(-c,0,s)$ and $(-s,0,-c)$. Diagonal sign averaging and the zero coordinate leave only even exponents. Cyclic coordinate averaging then makes every moment through degree five symmetric in $c^2,s^2$. Any joint measurement on at most five copies therefore guesses at chance. Degree six first reads $W=c^2s^2(c^2-s^2)$. Four Pauli readings along one axis and two along another have a product expectation differing by $\pm W/3$. If $W=0$, both directions lie in the same tetrahedral orbit and every copy count gives the same state. For $W\ne0$, six copies are necessary and sufficient.

The optimal six-copy route success is $1/2+\sqrt{15}|W|/16$. In the tensor expansion every differing moment at this order is proportional to $W$. Substituting $(3/5,4/5)$ gives the characteristic polynomial $x(x^2-5/192)^3$ for the density difference divided by $W$ on the seven-dimensional symmetric subspace. Its trace norm yields the stated probability, whose maximum over all tilts is $1/2+\sqrt5/96$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397635848)

- <a id="mirror-arc-qomega-route-li-deficit"></a> [What does zero positivity measure in the two-arc experiment?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-route-li-deficit) · [Measuring the route deficit from its Fejér spectrum](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-route-li-deficit) <details><summary>Individual studies</summary><a id="mirror-arc-qomega-route-fejer-estimator"></a> [Can bounded native readings estimate the same Li coefficient under the original persistent zero-occurrence law?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-route-fejer-estimator)</details>

<a id="mirror-arc-qomega-walsh-centroid-entropy"></a>

**Which subcell can an observer recover after complete dephasing?** `MODEL / ARGUED` Apply three levels of the integer edge-sum subdivision and take the vertex-sum ray $v=a+b+c$ in each triangle. To connect the ray to the eight sign slots, choose a Walsh encoding with amplitude proportional to $\epsilon\cdot v$ in slot $\epsilon\in\{\pm1\}^3$. Complete dephasing leaves populations $p_\epsilon=(\epsilon\cdot v)^2/(8\|v\|^2)$. The fourth sign moment gives linear entropy $S=1-\sum_\epsilon p_\epsilon^2=5/8+\sum_i v_i^4/(4\|v\|^4)$. A boundary axis attains $7/8$, and the central direction $[1:1:1]$ gives $17/24$.

`CERT` Among the $64$ depth-three centroids there are $15$ distinct entropy values, ranging from $17/24$ to $1979/2312$.

`ARGUED` For distinct indices $i\ne j$, keeping the slot labels gives the correlations $m_{ij}=\sum_\epsilon\epsilon_i\epsilon_jp_\epsilon=2v_iv_j/\|v\|^2$. All centroid coordinates are positive, so $m_{12}m_{13}/(2m_{23})=v_1^2/\|v\|^2$ and cyclic permutations recover the whole ray.

`CERT` All $64$ address distributions differ, with minimum total variation distance $2/75$. These probabilities can be estimated on repeated preparations. With equally likely addresses and a single slot reading, optimal guessing succeeds with probability $49/1600$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398289776)

<a id="mirror-arc-qomega-central-quantum-reset"></a>

**What does it take to recover a state after resetting the central child?** `MODEL / ARGUED` Place each integer edge sum opposite its parent vertex. The central branch has matrix $V=J-I$, with $J$ the three-by-three all-ones matrix. After three descents $A=V^3$ has singular values $8,1,1$. For a passive coordinate change the same metric is represented by $A^\top A=I+21J$ in child coordinates and $A^{-1}$ restores the coordinates. For an active quantum filter on an unknown three-level state with a fixed inner product, the largest allowed success branch is $A/8$. A subsequent reversing filter $A^{-1}$ restores every input with joint success probability $1/64$. A different implementation uses the four diagonal determinant-one sign matrices $D$. The operators $K_D=AD/(2\sqrt{22})$ are the branches of a complete instrument. Record $D$ and apply $DA^{-1}$ on its branch to raise total recovery probability to $1/22$. Discarding $D$ instead gives the channel $\rho\mapsto A\operatorname{diag}(\rho)A^\top/22$. Inputs with the same diagonal now agree at the output, so those data cannot restore an unknown state's coherences. The matrix rank, success probability and sign record each answer a distinct question about the reset. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398314300)

<a id="mirror-arc-qomega-walsh-centroid-fidelities"></a>

**Which centroid pairs become harder to distinguish under dephasing?** `MODEL / ARGUED` For two positive centroid rays $v,w$, the root fidelity of their eight slot distributions is $\sum_\epsilon|(\epsilon\cdot v)(\epsilon\cdot w)|/(8\|v\|\|w\|)$. Dropping the absolute values gives the input overlap. The all-plus term is positive, so equality holds exactly when no sign row changes sign strictly. The planes $v_i=v_j+v_k$ divide the positive octant into four regions.

`CERT` Each of these four regions contains $16$ depth-three centroids, with none on the planes. Of the $2016$ address pairs, the $480$ within a region preserve fidelity, and the $1536$ across regions increase it.

`NUM` Now take independent slot readings from one fixed unknown address. The three hardest pairs come from applying the same coordinate permutation to $[3:1:1]$ and $[5:2:2]$. Combining opposite sign slots gives distributions $p=(25,9,9,1)/44$ and $q=(81,25,25,1)/132$. For fixed positive priors the optimal mean error probability $P_e(n)$ has exponent $\lim_{n\to\infty}-\log P_e(n)/n=-\log\min_{0\le s\le1}\sum_i p_i^s q_i^{1-s}$, approximately $0.0027747351$ per reading in this encoding. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398289776)

<a id="mirror-arc-qomega-centroid-gram-flats"></a>

**For which triples is the Gram determinant strictly positive?** `ARGUED` The three vertices of each leaf form a full-rank frame. Use the [depth-three catalogue of vertex-sum centroids](#mirror-arc-qomega-walsh-centroid-entropy). Number the corners $0,1,2$ by their retained columns. For child $3$, use the opposite-vertex column order $(b+c,c+a,a+b)$. If we choose a centroid from each of three leaves, the words $333,033,030$ give $[1:1:1],[3:1:1],[5:2:2]$. These distinct rays all lie in $y=z$ and have normalized Gram determinant zero.

`MODEL` With the labelled eight-slot Walsh readout, the three addresses have distinct distributions.

`CERT` Take the integer cross product of every pair of the $64$ centroids, divide by its gcd, and fix its sign to group coplanar triples by projective line. For $k=2,3,4,5,6,7,8$, the numbers of lines containing exactly $k$ centroids are $1224,99,33,6,6,3,3$. Summing $\binom{k}{3}$ over those lines gives $684$ vanishing and $40980$ strictly positive determinants among the $\binom{64}{3}=41664$ triples.

`ARGUED` The determinant-square identity and linear independence explain the sign here. Connecting it to RH spectral positivity requires an explicit map between the two forms. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398447053)

<a id="mirror-arc-qomega-frozen-octant-vertex-census"></a>

**How many faces and vertex rays does the depth-three octant cell contain?** For an ordered triangle $t=(a,b,c)$ form the integer edge sums $p=a+b,\ q=b+c,\ r=c+a$. Replace one face by $(a,p,r),(p,b,q),(r,q,c),(p,q,r)$. Let $F_n(t)$ be the ordered face list at depth $n$. For the root formed by the three coordinate unit vectors, collect the nonnegative integer vertex triples appearing in these faces and identify equal triples. Write $V_n$ for the resulting set.

::: {.theorem #thm-ou-octant-census-faces title="Length of the ordered face list" lean="D5/S3/Geometry/UnitQuaternions/OctantVertexCensus.faces_length"}
For every $n\in\mathbb N$ and every starting triangle $t$, the length of $F_n(t)$ is $4^n$.
:::

::: proof
The depth-zero list consists of the root face. Each face contributes four entries at the next depth, multiplying the length by four at each step. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-octant-census-count title="Integer vertex count at the coordinate octant" lean="D5/S3/Geometry/UnitQuaternions/OctantVertexCensus.verticesAtDepth_card"}
For the coordinate octant root and every $n\in\mathbb N$, $|V_n|=(2^n+1)(2^n+2)/2$.
:::

::: proof
Put $C_n=|V_n|$. Each of the four children contributes $C_n$ vertices. The three corner children share three distinct pairwise edge midpoints. The central child's intersection with their union is its entire subdivided boundary. Each edge has $2^n+1$ points, giving $3\cdot2^n$ distinct boundary points after counting each endpoint once. Thus $C_{n+1}=4C_n-3-3\cdot2^n$. Induction from $C_0=3$ gives the formula. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-octant-census-primitive title="Common divisors of a generated vertex" lean="D5/S3/Geometry/UnitQuaternions/OctantVertexCensus.verticesAtDepth_primitive"}
For every $n\in\mathbb N$, $v=(x,y,z)\in V_n$ and $d\in\mathbb N$, if $d\mid x$, $d\mid y$ and $d\mid z$, then $d=1$.
:::

::: proof
Each coordinate unit vertex has mixed parity and no common prime divisor. All four child maps preserve these properties. Integer subtraction recovers the input of each corner map. The central map forms the three pair sums. An odd prime dividing all three sums would divide twice each input coordinate. Mixed input parity excludes two as a common divisor of the sums. Any natural common divisor different from one has a prime divisor, giving a contradiction. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-octant-census-ray title="Integer representatives across subdivision depths" lean="D5/S3/Geometry/UnitQuaternions/OctantVertexCensus.positive_ray_representative_unique"}
If $u\in V_m$ and $v\in V_n$ satisfy $ku=lv$ for some positive integers $k,l$, then $u=v$. The depths $m,n\in\mathbb N$ may differ.
:::

::: proof
Each old vertex survives in a corner child, so both vertices occur at depth $\max(m,n)$. Within one child, its injective linear map pulls proportionality back one level. Different children meet along a shared subdivided edge or at a midpoint, with the same integer representatives on both sides. Induction on depth gives uniqueness. The full proof is checked by the Lean kernel.
:::

At $n=3$ there are $4^3=64$ faces and $(8+1)(8+2)/2=45$ distinct integer vertices. Each vertex represents a distinct positive projective ray. The 64 face addresses at depth three therefore share 45 vertex rays.

<a id="mirror-arc-qomega-face-vertex-orientation"></a>

**If an observer records one of a face's own vertices, what else recovers the face?** At level three [@thm-ou-octant-census-faces] gives $64$ faces, while [@thm-ou-octant-census-count] and [@thm-ou-octant-census-ray] give $45$ distinct generated vertex rays. By [@thm-ou-octant-census-primitive], every common natural divisor of the three actual integer coordinates is one.

`MODEL` Supply encoder and decoder with the same preferred root axis. Use the integer triangular chart corresponding to the fan, with barycentric coordinate sum $q=2^n$ at depth $n$. On refinement double an old chart vertex and label each new chart vertex by the sum of its old endpoints. The actual fan retains old rays and uses its production edge sums for new rays.

`ARGUED` On a positive affine slice each edge-sum ray meets the relative interior of the corresponding edge, and joining the three points preserves the chart incidences.

Along the preferred axis one vertex of a small triangle has a coordinate different from the other two. Report its actual ray and one bit specifying whether its chart coordinate is higher or lower. To decode, let $h$ be the apex coordinate, taking $s=1$ for higher and $s=-1$ for lower. Its two neighbors on row $h-s$ are the opposite endpoints.

`CERT` At depth three the signs cover $36$ and $28$ faces respectively.

`ARGUED` Since $64>45$, reporting only a vertex cannot distinguish every face. Requiring equivariance under root-axis permutations also costs a setup choice. The central face $333$ has actual vertices $(2,3,3),(3,2,3),(3,3,2)$. A cyclic coordinate rotation preserves the face and cycles those three vertices. On a set of only one or two observer orientations that rotation must act trivially, precluding an equivariant choice of one incident vertex. Three preferred-axis orientations suffice, after which only the one per-face bit is needed. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402085537)

<a id="mirror-arc-qomega-corotating-reference"></a>

**Give the observer a directional reference.** `MODEL / ARGUED` One spin follows the arc while a second is kept as a reference. The routes are equally likely. Fix the same preparation in advance for either choice of route. At readout a single uniform tetrahedral rotation acts on both spins, and its value is hidden from the observer. The travelling spin alone reads $I/2$ on either route. The joint output is determined by its singlet probability $p$ and is uniform in the triplet sector. For a product preparation with directions $v,w$, transport by $G$ gives $p_G=(1-Gv\cdot w)/4$. The relative rotation is a quarter turn. For an initial tangent $v$, pointing the reference $w$ along the difference of the final tangents attains the optimal joint success probability $1/2+\sqrt2/8$ for product preparations. With entangled preparation, the two pulled-back singlet projections have squared overlap $1/2$. An extremal eigenstate of their difference raises the optimum to $1/2+\sqrt2/4$. With separate detectors, measuring the same spin axis and comparing signs attains the separable-readout optimum of $1/2+\sqrt2/12$ and $1/2+\sqrt2/6$ for the two preparations respectively. If the travelling spin and the reference receive independently sampled, hidden uniform tetrahedral rotations, even the joint output becomes $I/4$. Which transport information survives at the common endpoint therefore depends on the reference the observer retains. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398200545)

<a id="mirror-arc-qomega-adaptive-li-asymptotic"></a>

**How much of a Li coefficient survives optimal relabelling at every zero?** `MODEL / ARGUED` In the [two-route calibration](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-route-li-deficit), fix $t\ge2$ and divide both summed deficits by $g_t$. The fixed rule gives $\lambda_n$. With $\theta_\gamma=2\arctan(1/(2\gamma))$, the optimal rule gives

$$
B_n=\lambda_n+4\sum_{\gamma>0:\,\cos(n\theta_\gamma)<0}\cos(n\theta_\gamma).
$$

Every switched positive ordinate lies below $\tfrac12\cot(\pi/(4n))$, so the correction uses only finitely many zeros.

`NUM` At harmonics $32,64,128$ the ratios $B_n/\lambda_n$ are approximately $0.877289,0.807424,0.746154$.

`ARGUED` The ratio tends to $2/\pi$. Take $f(u)=1-\cos u$ for the fixed rule and $f(u)=1-|\cos u|$ for the optimal one. Split the positive zero count at $Y=\sqrt n$. The low portion costs $O(Y\log Y)$. On the high portion, replacing the phase by $n/\gamma$ costs $O(n\log Y/Y^2)$ in total. Integrating by parts against the $O(\log T)$ remainder of the zero-counting formula costs $O(\sqrt n\log n)$. Substituting $u=n/T$ in the main integral gives leading term $(n\log n/\pi)\int_0^\infty f(u)\,du/u^2$ for the paired sum. The fixed-rule integral is $\pi/2$. For the optimized rule fold the integral into half a period, using $\sum_{k\in\mathbb Z}(u+k\pi)^{-2}=\csc^2u$. This gives $\int_0^{\pi/2}(1+\cos u)^{-1}du=1$. The two observers thus have different leading deficits on the same preparations. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397676760)

<a id="mirror-arc-qomega-one-bend-inverse"></a>

**Between the direct quadrant arc and the two legs over the pole, do time and transport locate the bend?** In the unit spherical octant join $e_1$ to $e_2$ through any nonnegative unit pivot $(x,y,z)$ by shorter great-circle arcs. The spherical triangle inequality and the two quadrant-length caps give $\pi/2\le L\le\pi$. The leg lengths are $a=\arccos x$ and $b=\arccos y$. Unit arc speed gives $L=a+b$. Read tangent transport on the positively oriented triangle boundary with area representative $\Omega\in[0,\pi/2]$. Then $\tan(\Omega/2)=z/(1+x+y)$. Set $v=\cos(L/2)$, $u=\cos((a-b)/2)$ and $H=\sqrt2\cos(\Omega/2)$. Half-angle identities give $H=(1+2vu)/(v+u)$. For $L>\pi/2$ we have $H-2v=(1-2v^2)/(v+u)>0$, hence $u=(1-Hv)/(H-2v)$. The leg lengths are $L/2\pm\arccos u$. The two readings therefore recover the pivot up to exchanging $x,y$. At $L=\pi/2$ every base-edge pivot traces the same direct arc with zero area. At the opposite endpoint $L=\pi$ both legs must be quadrants. The unique pivot is $e_3$ and $\Omega=\pi/2$.

At fixed $\pi/2<L<\pi$ each leg spans at most a right angle, so $u$ ranges from $\sin(L/2)$ to $1$. The quantity $H$ strictly decreases on this interval. The smallest $\Omega$ is $L-\pi/2$ at a boundary pivot. The largest is $2\arccos((1+2v)/(\sqrt2(1+v)))$, attained at the real unit pivot $(v,v,\sqrt{1-2v^2})$. The full real equal-leg locus extends the integer rays of §30.10.1. With the [depth-three vertex sums](#mirror-arc-qomega-centroid-gram-flats) as pivots, the sixty-four routes give eight fixed points and twenty-eight reflected pairs. Interval arithmetic separates all thirty-six classes on this particular catalogue using either $L$ alone or $\Omega$ alone. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400306074)

<a id="mirror-arc-qomega-one-bend-departure-marker"></a>

**Which reflected routes can an observer distinguish using a stored departure direction?** Choose uniformly among the [sixty-four pivots](#mirror-arc-qomega-one-bend-inverse) and supply the exact total arc length at the endpoint. At departure prepare a separate two-slot memory of the initial tangent with real amplitudes proportional to $(y,z)$. Multiply its off-diagonal entries by $r\in[0,1]$ and measure the memory once after arrival. In a pair exchanging $x,y$, put $D=(x^2+z^2)(y^2+z^2)$, $d=z^2(y^2-x^2)/D$ and $h=z(y-x)(z^2-xy)/D$. The difference of the two density matrices has eigenvalues $\pm\sqrt{d^2+r^2h^2}$. The eight fixed pivots are already identified, making the optimum address success probability $P(r)=(36+\sum_{\rm pairs}\sqrt{d^2+r^2h^2})/64$. Length alone gives $36/64$. A fully dephased departure memory gives $P(0)=34547153/49462400$, and preserving coherence gives $P(1)\approx0.723619$. The pair of addresses $002,112$ satisfies $z^2=xy$, so the optimum probability of distinguishing these two is $9/10$ at every retention.

For a unit-phase calibration use the book’s classical RH input [@thm-ou-ch03-imported-rh]. Draw twice independently and uniformly by multiplicity from the conjugately paired ordinates $0<|\gamma|\le T$, apply their relative base-two phase to the second memory slot and discard the draws. This gives $r=C_T^2$, where $C_T$ is the mean of $\cos(\gamma\log2)$ on the $N(T)$ positive ordinates. All twenty-eight pairs have nonzero $d$. Rational summation gives $\sum h^2/(128|d|)=5833691/173118400$. The fixed-base Landau formula then gives the limit of $(N(T)/T)^4(P(C_T^2)-P(0))$ as this fraction times $(\log2/(2\pi\sqrt2))^4$. This gain uses the specified memory preparation and independent sampling. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400306074)

<a id="mirror-arc-qomega-two-bend-three-symbols"></a>

**How many paths do the clocks and transport identify with two intermediate marks?** `MODEL` Fix $A=e_1$, $B=e_2$. Choose distinct ordered $u,v$ from the [sixty-four depth-three centroids](#mirror-arc-qomega-one-bend-inverse) and join $A,u,v,B$ by shorter great-circle arcs, giving $4032$ schedules. Read the total unit-speed length $L$ and the signed area $\Omega$ along $A,B,v,u,A$ in the outward sphere orientation. `ARGUED` Removing a waypoint lying between its neighbors on the same short arc preserves both readings. So does swapping the first two coordinates everywhere and reversing the route. `CERT` These identifications yield $1979$ classes. Interval evaluation of arc lengths and triangle areas puts $\max(|\Delta L|,|\Delta\Omega|)$ above $0.00028850$ radians for every distinct pair of classes. The two identifications thus exhaust the terminal ambiguities on this catalogue.

`CERT` Interval evaluation with both intermediate arrival times gives $3972$ singletons and $30$ doubletons. Each remaining pair consists of reflected reverse schedules with equal first and last legs. An integer test selects this part of the catalogue. Take each pivot to be the sum of the three integer vertices of a native depth-three cell. Write $J(x,y,z)=(y,x,z)$ and let $[w]$ denote a positive ray. Among the ordered pairs $(u,v)$ of pivots from the $64$ cells, retain those satisfying
$$
[u]\ne[v],\qquad [u]\ne[Jv],\qquad u_x^2\lVert v\rVert^2=v_y^2\lVert u\rVert^2.
$$
The reflected reverse is $(Jv,Ju)$. An independent Lean computation counts $60$ ordered schedules in this filtered list and $30$ pairs after choosing one representative per mirror orbit. [Count and replay](https://github.com/the-omega-institute/trureturing-requests/issues/1411#issuecomment-7403149801)

::: {.theorem #thm-ou-octant-launch-ternary title="The ternary launch comparison separates every eligible mirror pair" lean="D5/S3/Geometry/UnitQuaternions/OctantLaunchLabelCollision.result"}
For every eligible $(u,v)$, comparing $u_z$ with $u_y$ gives a different ordering (less, equal or greater) from comparing $v_z$ with $v_x$.
:::

::: proof
The launch reading uses only integer coordinates. The reflected reverse starts at $Jv$, so its comparator reads $v_z$ against $v_x$. Checking the native list for equality of the two orderings finds no collision among the eligible schedules. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-octant-launch-binary title="Every fixed Boolean encoding of the launch slope has a collision" lean="D5/S3/Geometry/UnitQuaternions/OctantLaunchSlopeBinaryObstruction.result"}
For each fixed function $f:\mathbb R\to\{0,1\}$, some eligible schedule satisfies $f(u_z/u_y)=f(v_z/v_x)$.
:::

::: proof
Three eligible schedules have launch slopes paired with those of their reflected reverses as $(1/7,1)$, $(7,1)$ and $(1/7,7)$. Separating all three pairs would require $f(1/7),f(1),f(7)$ to be pairwise distinct. Two possible values cannot meet this requirement. The full proof is checked by the Lean kernel.
:::

`ARGUED` Thus the smallest alphabet for distinguishing these mirror candidates has three symbols when the encoder observes only the launch slope, its rule is fixed, and the clock and transport readings become available at arrival.

<a id="mirror-arc-qomega-two-bend-one-bit-average"></a>

**How often can one stored launch bit identify a schedule?** `MODEL` Each of the $30$ mirror orbits above contains two directed schedules. At launch the encoder observes only the slope $s$ and stores one bit by a fixed rule. At arrival the decoder knows the mirror orbit and uses the bit to choose between its two orientations. Give each of the $60$ directed schedules prior probability $1/60$.

Take the threshold bit $b(s)=\mathbf 1_{\{s>1\}}$. `CERT` Direct enumeration gives $28$ orbits whose slopes are reciprocal, one below $1$ and one above. The other two orbits have slopes $(1/7,1)$ and $(1,7)$, one orbit each. Only $(1/7,1)$ yields identical threshold bits, so the rule separates $29$ orbits. `ARGUED` Each pair among $1/7,1,7$ occurs together in some mirror orbit. Every fixed binary encoding therefore has a collision on at least one orbit, making $29/30$ the optimal fraction of separated orbits. [Integer enumeration, slope table and reproducible code](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403652937)

| Fixed launch record | Orbits whose two orientations are separated | Optimal success for uniformly sampled directed schedules |
| --- | ---: | ---: |
| One threshold bit $s>1$ | $29/30$ | $(2\cdot29+1)/60=59/60$ |
| Three-way comparison $s<1,\ s=1,\ s>1$ | $30/30$ | $60/60$ |

The two denominators count different outcomes. Both orientations of each separated orbit can be decoded correctly. In a colliding orbit the two orientations remain equally likely given the orbit and the record, so choosing one identifies one schedule correctly. The preceding frozen results give ternary separation and a necessary binary collision. The independent count here supplies the attained fractions.

- <a id="mirror-arc-qomega-launch-rational-qubit"></a> [With a single qubit for the launch record, what accuracy can the hardest pair attain?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-launch-rational-qubit) · [Launch records and memory](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-launch-rational-qubit) <details><summary>Individual studies</summary><a id="mirror-arc-qomega-launch-angle-noise"></a> [How much angular error can one more memory symbol tolerate?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-launch-angle-noise) · <a id="mirror-arc-qomega-uniform-reset-history"></a> [If every frame resets, how much memory recovers the entire itinerary afterwards?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-uniform-reset-history) · <a id="mirror-arc-qomega-streaming-frame-writes"></a> [Can each incoming launch symbol be written immediately to the history record?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-streaming-frame-writes)</details>

- <a id="mirror-arc-qomega-octant-sign-fringe"></a> [Can a detector distinguish one orthogonal arc from two when endpoint and purity agree?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-octant-sign-fringe) · [Detector contrast and antipodal parity](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-octant-sign-fringe) <details><summary>Individual studies</summary><a id="mirror-arc-qomega-grid-positive-phase-copy"></a> [Which histories can be identified without errors when the two integer counts are written into phases?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-grid-positive-phase-copy) · <a id="mirror-arc-qomega-antipodal-proper-rotations"></a> [Which rotations can read the antipodal parity?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-antipodal-proper-rotations) · <a id="mirror-arc-qomega-common-zero-sign-threshold"></a> [What does it cost to forget just the sign of the zero ordinate?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-common-zero-sign-threshold) · <a id="mirror-arc-qomega-unknown-phase-pilot-threshold"></a> [How many internal references identify a rectangular grid when the common phase is known only on an interval?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-unknown-phase-pilot-threshold) · <a id="mirror-arc-qomega-six-parity-settings"></a> [How many distinct settings give the optimal antipodal readout?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-parity-settings) · <a id="mirror-arc-qomega-parity-fixed-shot-minimax"></a> [How many preparations resolve antipodal parity if each detector returns one bit?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-parity-fixed-shot-minimax)</details>

- <a id="mirror-arc-qomega-paired-zero-reference"></a> [Can a shared zero serve as an internal reference for the two paths?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-paired-zero-reference) · [Reference paths and frame harmonics](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-paired-zero-reference) <details><summary>Individual studies</summary><a id="mirror-arc-qomega-charge-ladder"></a> [Which gaps can a 64-slot cell bridge as a phase reference?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-charge-ladder) · <a id="mirror-arc-qomega-six-prime-frame-harmonics"></a> [Which path phases can six prime registers retain?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-prime-frame-harmonics)</details>

- <a id="mirror-arc-qomega-pure-octant-decision-tree"></a> [Can the antipodal parity of a fixed pure sign state be read out with guaranteed zero error?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-pure-octant-decision-tree) · [Octant decision experiments](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-pure-octant-decision-tree) <details><summary>Individual studies</summary><a id="mirror-arc-qomega-pulse-observer-axis-conic"></a> [With the same total exposure on the two orthogonal routes, where is the second control axis held?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-pulse-observer-axis-conic)</details>

- <a id="mirror-arc-qomega-leaf-holonomy-budget"></a>[Leaf holonomy budgets](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-leaf-holonomy-budget)

<a id="mirror-arc-qomega-orientation-memory"></a>

**Orientation memory across the throat.** Give the direct and detour routes equal prior probability. If all leaves share one fair unrecorded orientation relative to the laboratory, the spin accumulates $\pm A$ with $A=\sum_f A_f=\pi/2$. An equatorial probe identifies the route with optimal probability $(1+\sin^2(A/2))/2=3/4$. The same upper bound holds for commuting parallel transports whose eigenphases lie on an arc of width $A$. If the hidden sign is redrawn independently on each face, the detour applies a phase flip there with probability $p_f=\sin^2(A_f/2)$. Separate leaf readouts detect every nonempty flip pattern and attain the optimum $1-\tfrac12\prod_f(1-p_f)$. One equatorial spin carried across the leaves records only the parity of the number of flips. On the actual $64$ faces the respective success probabilities are $0.505813$ and $0.505780$. A change of chart with its transition maps retained preserves the prediction. These experiments specify which orientation records the laboratory loses. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402588213)

<a id="mirror-arc-qomega-bilateral-walsh-detector"></a>

**How much solid angle do eight diagonal addresses cover?** `MODEL` Use [the integer edge-sum fan of the coordinate octant](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md) with unreduced integer columns. The [§30.12 implementation](https://github.com/the-omega-institute/trureturing-books/blob/cc3529b4ab1ab9f752613c68a7dc52d192a5fe3c/books/quantum-geometry/viz/quantum-prototile-chair44-klein-theta-sandbox/main.js#L206-L212) places the central child last. Rename its digit to $0$ for this detector, keeping its source tuple  $(a+b,b+c,c+a)$ and let corner children $1,2,3$ retain $a,b,c$ respectively. At each depth one fixed bijection to $00,01,10,11$ applies to every parent. Only the pair with equal bits affects XOR. Use [the bilateral addresses of §38.18](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) as auxiliary labels. Three levels furnish left and right trigrams $\ell,r$. On an eight-dimensional register, let the label difference $b=\ell\oplus r$ drive a Walsh phase gate $Z_b|x\rangle=(-1)^{b\cdot x}|x\rangle$. This commuting observer reads the address difference. `CERT` The eight diagonal addresses act as identity and each of the seven other differences occurs eight times. `MODEL` Use one visit per face in the [orientation experiment](#mirror-arc-qomega-orientation-memory), with direct identity and detour $\exp(\pm i A_f Z_{b_f}/2)$ under independent fair signs. `ARGUED` Thus the detour on face $f$ triggers $Z_{b_f}$ with probability $\sin^2(A_f/2)$. After composing all gates, the probability of zero net XOR is $w_0=\tfrac18\sum_k\prod_{f:\,k\cdot b_f=1}\cos A_f$. A final Walsh measurement of an initially uniform superposition attains the optimal equal-prior success probability $1-w_0/2$. `MODEL` Label the central child $0$ and the corners $1,2,3$. `NUM` If $\{0,3\}$ gets the two equal-bit labels on every level, the eight diagonal faces occupy $0.286678$ steradians. Assign those labels to $\{1,2\}$ and they occupy $0.220840$ steradians. `CERT` Both assignments select an eighth of the addresses. `NUM` Their final single-readout success probabilities are $0.504408299,0.504825329$. Reading the 56 visible faces separately gives $0.504410882,0.504828833$. An instrument recording every individual error on all 64 faces reaches $0.505813143$. `CERT` The $6^3=216$ choices of one equal-bit pair per level exhaust the assignments. `NUM` Their computed composed success probabilities range approximately between $0.504408299$ and $0.505533125$. `ARGUED` When separately prepared blocks have separate terminal readouts, success is $1-\tfrac12\prod_B w_{0,B}$ for block zero-XOR probabilities $w_{0,B}$. A single block gives the composed result. Refining the readout partition can only increase the set of detected flip patterns. For singleton blocks $w_{0,\{f\}}=1$ when $b_f=0$ and $w_{0,\{f\}}=1-p_f$ otherwise, with $p_f=\sin^2(A_f/2)$. Thus the sharp Walsh-partition upper limit is $1-\tfrac12\prod_{f:b_f\ne0}(1-p_f)$, attained by singleton readouts. The all-face reference detects diagonal errors as well and reaches $1-\tfrac12\prod_f(1-p_f)$. The composed readout misses diagonal errors and visible flip patterns whose labels sum to zero under XOR. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402631950)

<a id="mirror-arc-qomega-throat-walk-returns"></a>

**What returns after two beats?** Choose one of the 64 bilateral addresses independently and uniformly at each beat. Starting from the $j$ axis, the coset of the cumulative right rotor modulo $Q_8$ takes either step with equal probability on three axis classes. The probability of returning to the same unoriented throat after $n$ beats is $r_n=(1+2(-1/2)^n)/3$. Indeed $r_0=1$ and $r_{n+1}=(1-r_n)/2$. The first beat always changes the axis, and half of the two-beat words restore it. For $n\ge1$, the probability that the right rotor returns to the center $\{\pm1\}$ is $r_n/4$. Conditional on the coset increments, each step is uniform on four projective classes and its signed quaternion mean is the real scalar $1/2$. Thus the probability of returning to $+1$ exceeds that of returning to $-1$ by $2^{-n}r_n$. For the complete bilateral endpoint starting at $q=1$, the left and right sequences are independent and the one-step law is invariant under inversion, so the endpoint has the law of a $2n$-step product. After two bilateral beats the probabilities of the initial $Q_8$ coset, the initial ray and the positive spinor are $3/8,\;3/32,\;15/256$, respectively. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402806559)

<a id="mirror-arc-qomega-anonymous-face-vertex"></a>

**Can the face be recovered after the [vertex reader](#mirror-arc-qomega-face-vertex-orientation) forgets which axis it used?** All three axes give the same orientation bit and select the three different incident vertices. Draw the axis uniformly and keep just the vertex and orientation. Under a uniform prior on the $64$ faces the best single guess succeeds with probability $29/64$. There are $45+42=87$ possible vertex-orientation outputs, and each compatible face contributes the same $1/(3\cdot64)$ joint probability. Only $24$ outputs identify a face uniquely, giving average one-shot unambiguous success $1/8$, all from the boundary. Forcing two draws to use different axes always identifies the face from the two distinct vertices and the orientation bit, even when both axis names are discarded.

Alternatively keep an equal coherent superposition of the three vertex labels. Use mutually orthogonal register basis states for the $45$ ray labels and a separate orientation bit. Two same-orientation faces sharing a vertex have overlap $1/3$. Their Gram block is $G_m=I+A_m/3$, where $A_m$ is the triangular grid adjacency with $m$ points along a side, for $m=8,7$ in the two orientations. Within an orientation the columns are translates of a single trinomial. Multiplication by a nonzero polynomial is injective, so the states are linearly independent. Allowing inconclusive outcomes, the optimal worst-case success is the smaller least Gram eigenvalue: reciprocal-state effects of common weight $t$ are feasible exactly when $G_m-tI$ is positive semidefinite. The smaller block is principal in the larger one. Exact characteristic factoring and rational interval tests give the one-copy value $\lambda=(3-\sqrt5)/6$. For $k$ pure copies the nonzero off-diagonals become $3^{-k}$, giving optimal worst-case success $1-3^{1-k}(1-\lambda)$. Let $\Delta$ denote complete pinching in the vertex basis. The measurement receives $\rho_f(\eta)^{\otimes k}$ for $k\ge1$, where $\rho_f(\eta)=(1-\eta)|\psi_f\rangle\langle\psi_f|+\eta\Delta(|\psi_f\rangle\langle\psi_f|)$. For $0<\eta\le1$, the supports fill their three-vertex coordinate spaces. Only words repeating a single shared vertex can then belong to two same-orientation faces, giving exact optimal worst-case success $1-3^{1-k}$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402161403)

<a id="mirror-arc-qomega-one-two-additive-clock"></a>

**Which clock advances if one instruction has the same action as two?** For every bilateral gate $G$ of §38.18, exactly $10$ of the $64^2$ ordered two-beat words give the same action on every signed quaternion. Comparing projective attitudes gives $16$. These counts allow free gate selection; a program's priorities can restrict its executable words. Suppose a clock agrees on every signed one-to-two equality and adds under composition. Each spin factor has cube $-1$, so the two signs cancel in the bilateral action, $G^3=I$, and its inverse is another native instruction. From $G=(G^{-1})^2$ and $G^{-1}=G^2$ follows $3t(G)=0$. Every real additive clock satisfying these requirements assigns zero increment to each gate. For cyclic readings, the $640$ signed one-to-two relations have rank $62$ over $\mathbb F_3$. Two independent three-beat readings survive, the cyclic permutations of the three unoriented axes by the left and right factors. The universal abelian group of additive readings is $(\mathbb Z/3)^2$. Applying this calculation to a specific arc with positive proper time requires a gate-to-path map and a timing rule. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402864877)

<a id="mirror-arc-qomega-face-spectrum-all-depths"></a>

**How does one-copy success for the [coherent vertex readout](#mirror-arc-qomega-anonymous-face-vertex) change with depth?** A triangular side of $m$ sites gives $G_m=I+A_m/3$ with $\lambda_{\min}(G_m)=\tfrac43\sin^2(\pi/(m+2))$. For an octant of side $m=2^n$ the one-copy worst-case unambiguous optimum is therefore asymptotic to $4\pi^2/(3\cdot4^n)$. For two pure copies it is $2/3+\lambda_{\min}(G_m)/3$.

Put $N=m+2$ and $Q=\{v\in\mathbb Z^3:\sum v_i=0\}$. Take permutation-alternating functions on the finite group $\mathbb Z^3/(\mathbb Z(1,1,1)+NQ)$. Repeated residues mod $N$ force a zero by exchange. Every regular orbit has gap coordinates represented by $(0,a,a+b)$ with $a,b>0,\ a+b<N$. Sort the residue lifts within a span below $N$. Moving the earliest one forward by $N$ increments their sum by $N$, allowing the original total to be matched uniquely before a common translation. A unit step of one coordinate gives one of the six triangular neighbors, with zero at a wall. Alternate the characters with $z_1z_2z_3=1$ and all ratios $N$th roots of unity over the six permutations. Distinct triples give the full alternating spectrum by finite Fourier inversion, with eigenvalues $3+2\operatorname{Re}\sum_i z_i$ for $3G_m$.

Write $\delta=2\pi/N$. Minimize the cosine sum over three phases with product one and circular separation at least $\delta$. An interior critical point would have all three sines equal, impossible at three distinct points. On a boundary take two angles $\alpha\pm\delta/2$ and the third $-2\alpha$. The sum is $2\cos(\delta/2)\cos\alpha+\cos2\alpha$. Its unconstrained minima at $\cos\alpha=-\cos(\delta/2)/2$ lie in the forbidden intervals of radius $\delta/2$ around $\pm2\pi/3$. The other stationary points are maxima. Thus the minimizing phases are consecutive with gaps $\delta$ and centered at $\pm2\pi/3$. For $N=3$ they are equally spaced directly. The minimizing triple occurs in the character spectrum and gives $\lambda_{\min}(3G_m)=2-2\cos\delta$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402161403)

<a id="mirror-arc-qomega-scale-resolved-clock"></a>

**How does a positive clock survive a throat reset?** Include the resolution level $L$ in its reading. If a native gate $G$ at level $L$ agrees on all signed states with $KH$ at level $L+1$, require $t_L(G)=t_{L+1}(H)+t_{L+1}(K)$. Write $s(G)$ for the pair of cyclic turn directions, each $\pm1$, of the left and right rotors on the three unoriented axes. Every allowed replacement satisfies $s(H)=s(K)=-s(G)$. On complete levels $0,\ldots,m$ with $m\ge1$, the full family of real solutions is $t_L(G)=2^{-L} C_{(-1)^L s(G)}$, with four freely chosen constants $C_s$. Comparing the ten child-pair sums for each parent gives an integer matrix of rank $60$ modulo $101$, and the four turn-class indicators span its real kernel. With $C_s=1$, three levels divide one unit of time into eight intervals of length $1/8$. The angular mesh at that depth has 64 faces. Make the chosen depth-three angular face the root of the next chart. Count clock levels by binary instruction replacement, keep the inherited gate and turn labels, and set $t'_{L'}(G)=t_{3+L'}(G)$ in the inherited units. Its four root readings in the original clock units are $C'_s=C_{-s}/8$. Every constituent interval can therefore have positive duration while preserving the total budget. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402903208)

<a id="mirror-arc-qomega-clock-mean-detail"></a>

**What does averaging two rational arc readings discard?** `MODEL` Use the book's spreads $1/3$ and $1/2$ for two half-beats. Their time and space vectors are $u=(4/5,3/5)$ and $v=(3/5,4/5)$. `ARGUED` Adding their local durations gives a mean clock rate of $7/10$. A single parent arc with that rate in the same chart would require $\nu^2=3/17$, which has no rational solution. Set $m=(u+v)/2$ and $d=(u-v)/2$. The mean $m=(7/10,7/10)$ retains squared budget $49/50$. The order detail $d=(1/10,-1/10)$ carries $1/50$. Together $(m,d)=(7,7,1,-1)/10$ has squared norm one, and $m\pm d$ recover both readings. Here $m\cdot d=0$. Fix the first coordinate at $7/10$ and the standard Euclidean norm at one. Write two further coordinates as $a/(10c),b/(10c)$ with $c\ne0$ and $\gcd(a,b,c)=1$. Then $a^2+b^2=51c^2$. Reduction modulo three forces both $a$ and $b$ to be divisible by three. Substitution and division by three force the same for $c$, a contradiction. Padding by zero also rules out one transverse coordinate. The displayed lift attains the minimum of three. These coordinates encode signed means and differences. Take eight ordered unit readings on equal intervals of the [level-resolved clock](#mirror-arc-qomega-scale-resolved-clock) and recursively split each block into equal halves. The balanced binary tree has $4+2+1$ internal nodes. Its seven vector details and root mean recover all eight readings. The angular quadtree at the same depth has $4^3=64$ faces. At each internal node $B$, let $d_B$ be half the difference of its two child means and let $|B|$ count its leaves. Weighting by the node's fraction of the frame gives $1=\|m_{\rm root}\|^2+\sum_{B\ {\rm internal}}(|B|/8)\|d_B\|^2$ by applying the parallelogram identity at every pair. Discarding a detail loses its specific term in this sum. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402953303)

<a id="mirror-arc-qomega-native-second-cut"></a>

**Which readout agrees after one and two beats?** `MODEL` Match the eight left trigrams $a$ bijectively to the eight right trigrams $b$. Each slot controls the actual §38.18 bilateral gate $q\mapsto u_a q\bar u_b$. Orthogonal system labels control signed maps in a common phase convention, with positive-real-part rotor lifts. Initialize the environment at $q=1$ on each trial. One beat applies the same controlled gate once. Keep the system and environment coherent and unmeasured between applications and trace out the environment only at the final system readout. `ARGUED` The one- and two-use environment vectors, multiplied by four, are $(1+a\cdot b,a-b-a\times b)$ and $(1+a\cdot b,-a+b-a\times b)$, since $u_a^2=-\bar u_a$. Every bijection has $\sum a=\sum b=0$, so the two sets of vectors have the same mean. For each fixed matching, an equal-amplitude coherent superposition of the eight labels has equal one-use and two-use probabilities of returning to its initial system ray. With equal prior probabilities for the two beat counts, this binary readout gives success $1/2$. `CERT` There are $8!=40320$ matchings. The full reduced densities agree for only $269$ matchings by exact Gram enumeration. `ARGUED` Take the two left/right pairs $((--+),(-+-))$ and $((+++),(+--))$. One use yields $\mathbf k,\mathbf k$, and two yield $\mathbf j,-\mathbf j$. For a fixed matching containing both pairs, prepare these two labels in equal superposition and read their sum and difference. The conditional success is one for each beat count, for any prior. Inferring elapsed proper time also requires a gate-to-path map and a clock law. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403668716)

<a id="mirror-arc-qomega-native-orthogonal-lift"></a>

**A direct arc and a detour with the same projective endpoint.** `MODEL` Join successive signed quaternion endpoints by short great-circle arcs on the unit sphere and project to $\mathbb{RP}^3$. Use the same direct gate $H_{(-,+,-),(+,-,-)}$ on both labels. For the detour, apply each of the [two control gates](#mirror-arc-qomega-native-second-cut) twice on its respective label. `ARGUED` The direct path is $1\to\mathbf j$. The two detours are $1\to\mathbf k\to\mathbf j$ and $1\to\mathbf k\to-\mathbf j$. Consecutive endpoints are orthogonal, and both schedules on both labels end at $[\mathbf j]$. The signed terminal pair is $(\mathbf j,\mathbf j)$ for the direct schedule and $(\mathbf j,-\mathbf j)$ for the detour, so a coherent sum/difference readout identifies the schedule. Close along the inverse of the same direct arc. The two detour loops lift to endpoints $1$ and $-1$. With round parallel transport and the antipodal derivative at the odd endpoint, the initial tangent frame $(\mathbf i,\mathbf j,\mathbf k)$ returns as $(\mathbf i,-\mathbf k,\mathbf j)$ and $(-\mathbf i,-\mathbf k,-\mathbf j)$, respectively. An oriented gyro along $\mathbf j$ gives the same reading on both loops, while one along $\mathbf i$ gives opposite readings. The direct and detour lengths are $\pi/2$ and $\pi$; equal arrival times require a speed convention. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403792459)

<a id="mirror-arc-qomega-orthogonal-clock-match"></a>

**When can one and two orthogonal moves accumulate equal proper time between the same events?** `MODEL` Equip the [projective arcs above](#mirror-arc-qomega-native-orthogonal-lift) with a static product metric $ds^2=-dt^2+d\ell^2$ and set the speed of light to one. Measure length in units of one orthogonal short arc. The direct route has length $1$ and the route via a third ray has length $2$. Allow waiting and piecewise constant speed. Read the cell's rational functions $\dot\tau(\nu)=(1-\nu^2)/(1+\nu^2)$ and $v(\nu)=2\nu/(1+\nu^2)$ as clock rate and spatial speed. `ARGUED` Both clocks can leave and arrive at the same events with identical readings. The direct traveler rests for $3$ and moves at $4/5$ for $5/4$, accumulating $3+(5/4)(3/5)=15/4$. The other spends $17/8$ on each leg at speed $8/17$, accumulating $2(17/8)(15/17)=15/4$. Both take coordinate time $17/4$.

`ARGUED` In general take speed cap $r=v(h)$ with $0<h<1$, duration $T$, and length $L\le rT$. Concavity of $\sqrt{1-v^2}$ gives the upper bound $\tau\le\sqrt{T^2-L^2}$. Its chord between $v=0$ and $v=r$ gives the lower bound $\tau\ge T-hL$. Constant speed attains the upper bound and travel at the cap with waiting attains the lower bound. Combining the two schedules on corresponding fractions of the route attains intermediate values. Thus the length-one and length-two clocks can agree exactly when $T\ge(4+h^2)/(2h)$. At threshold the detour uses $\nu=h/2$. The example takes $h=1/2$. Traversing the same spatial route at another speed preserves its lift endpoint and spatial parallel transport in the round metric. The spacetime metric and permitted motions are separate physical modeling choices. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403904091)

<a id="mirror-arc-qomega-octant-arc-interpolations"></a>

**Which reading distinguishes one orthogonal step from two when they reach the same point?** `MODEL / ARGUED` Choose left and right trigrams $(-,-,-)$ and $(-,+,+)$ in the [bilateral gate of *Quantum Geometry* §38.18.3](https://github.com/the-omega-institute/trureturing-books/blob/e0fa824cf815d4315a0159c20b2ba1c3524b0fe2/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#L247-L250), $H(q)=u_aq\bar u_b$. The resulting $H$ cycles three signed unit quaternions, $1\to-j\to k\to1$. From $1$, one forward gate and two inverse gates via $k$ both end at $-j$. The linear isometry $e_1\mapsto1,e_2\mapsto-j,e_3\mapsto k$ places the [orthogonal octant of §30.7](https://github.com/the-omega-institute/trureturing-books/blob/e0fa824cf815d4315a0159c20b2ba1c3524b0fe2/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) in this two-sphere as a signed realization of [the local cell of $\mathcal Q_\Omega$ in §30.12](https://github.com/the-omega-institute/trureturing-books/blob/6b00bf5edbd2b203630f1a3a782369e8b0c23cac/books/quantum-geometry/en/ch30-s12-quantum-spacetime-prototile-and-attention-operator.md). Give the two routes the same arrival time and compare the transported tangent frames. The reading depends on the curve between ticks.

With the round unit metric, shortest great-circle edges bound a spherical octant. Following the first route and reversing the second fixes $i$ and sends $j\mapsto-k,\ k\mapsto j$. Four circuits restore the frame. If each gate instead follows the constant angular speed orbit of its principal logarithm, the same three vertices lie on the circle centered at $c=(1-j+k)/3$. The short-edge triangle follows the octant boundary. The latitude meets this octant only at the three original vertices and runs outside it on the same great two-sphere between ticks. For example its first midpoint has coordinates $(2/3,2/3,-1/3)$ in the displayed ordered basis. Its polar height $\|c\|=1/\sqrt3$ gives a spherical cap of area $2\pi(1-1/\sqrt3)$. The tangent-plane turn, in revolutions, is $\pm(1-1/\sqrt3)$ and persists after four circuits. Either interpolation allows a common arrival time by assigning half a tick to each inverse step. At equal linear speed along congruent individual segments, the two-step route takes twice as long. The rational gate gives the signed endpoints. The round connection and the motion between ticks are explicit model inputs. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405585507)

<a id="mirror-arc-qomega-inside-equal-clock"></a>

**Can an observer reconstruct a path inside the closed octant from equal-speed segment times?** `MODEL / ARGUED` In the [unit spherical octant of the cell](https://github.com/the-omega-institute/trureturing-books/blob/6b00bf5edbd2b203630f1a3a782369e8b0c23cac/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) fix $A=e_1,B=e_2,C=e_3$ and follow each shortest great-circle segment at one common linear speed. For a two-segment path $A\to v\to B$, the ordered lengths $\ell_1,\ell_2$ give $v_1=\cos\ell_1,\ v_2=\cos\ell_2$. Unit norm and $v_3\ge0$ uniquely determine $v_3$, including on the boundary.

`CERT` For three segments take $m=(2,1,2)/3,\ n=(1,2,2)/3,\ n'=(2,2,1)/3$. Compare $A,m,n,B$ and $A,m,n',B$. In both cases the successive endpoint inner products are $2/3,8/9,2/3$. With a common start time and speed, the first waypoint and every arrival time agree. The intermediate points have strictly positive coordinates. Each shortest arc follows normalized convex combinations of nonnegative endpoints and stays in the cell. Launch the tangent $B$ at $A$ and along each edge $x\to y$ use the round parallel transport $v\mapsto v-(v\cdot(x+y))(x+y)/(1+x\cdot y)$. At $B$ the two tangents are $(-297,0,-304)/425$ and $(-15,0,-8)/17$. Their squared projections on $C$ are $304^2/425^2$ and $8^2/17^2$. For these axial endpoints in the closed octant, three is the minimum number of shortest segments for which ordered lengths allow different transports. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406116183)

<a id="mirror-arc-qomega-full-frame"></a>

**When does a one-gate route deliver the same entire frame as a two-gate route?** `MODEL` Start at $x=1$. Pick one §38.18 gate for the direct route and an ordered pair of independent gates for the detour, allowing repeats and stationary legs. Connect successive signed unit endpoints by short arcs on the covering sphere and transport three oriented orthonormal tangent vectors. `CERT` Of $64^3=262144$ address triples, $22528$ have a common projective endpoint. Compare frames in a common terminal tangent space using the antipodal derivative $-I$ when needed. Exactly $4960$ triples agree on the entire frame. Requiring the initial, intermediate and final lifts to be pairwise orthogonal leaves $3072$ triples with matching projective endpoints. Their complete frames all differ.

`ARGUED` There is a geometric criterion for this count. Suppose the detour through $m$ reaches the same signed endpoint $y$ as the direct route. If the three lifts span at most two dimensions, both paths lie on one great circle. Extra full turns restore the frame, and stationary legs preserve it. For independent lifts put $p=x\cdot m,q=m\cdot y,c=x\cdot y$. Transport the same initial unit tangent in $T_xS^3\cap\operatorname{span}(x,m,y)$ along both routes. The cosine $A$ between its two terminal images satisfies $1-A=\det G(x,m,y)/[(1+p)(1+q)(1+c)]>0$. If the detour reaches $-y$, take an oriented normal perpendicular to $x,m,y$. Every arc preserves it on the cover. The terminal antipodal identification reverses it, so the relative rotation of the oriented three-frame is a half-turn. This occurs in all $10560$ opposite-lift cases. Another $288$ half-turns occur with matching lifts. The rotation angle alone can lose the lift parity. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404248731)

<a id="mirror-arc-qomega-terminal-tangent"></a>

**Can one transported tangent line distinguish two routes to the same endpoint?** `MODEL` Let $x,y$ be orthogonal unit lifts of the endpoint rays. At $[x]$ prepare the tangent line pointing along $y$. At $[y]$ measure its squared overlap with tangent line $[x]$. `ARGUED` Round parallel transport along the direct arc takes $y$ to $-x$, giving one. Via any unit midpoint $m$ orthogonal to both endpoints, $y$ stays fixed on the first leg and turns to $-m$ on the second, giving zero. Reversing the representative of either tangent line preserves the squared readout. `MODEL` Starting at $x=1$, use the [bilateral gate of this chapter](#mirror-arc-qomega-native-second-cut), $H_{a,b}(z)=u_a z\bar u_b$ with $u_a=(1+a_1\mathbf i+a_2\mathbf j+a_3\mathbf k)/2$, as defined in [§38.18.3 of the earlier Quantum Geometry edition](https://github.com/the-omega-institute/trureturing-books/blob/20f9753ab890b93f730eaf55e4c30022eba1658d/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md). `CERT` Repeating this gate makes two such orthogonal moves precisely when its sign triples differ in two positions. The $8\binom32=24$ addresses include eight for each of the three possible terminal rays. `ARGUED` This terminal measurement also distinguishes the routes on the [equal-proper-time schedules in the static product metric](#mirror-arc-qomega-orthogonal-clock-match).

`MODEL` For a displaced midpoint write $p=x\cdot m,\ q=m\cdot y$ and use the signed short arcs with $p,q>-1$. A short round arc $a\to b$ sends tangent $u$ to $u-(u\cdot b)(a+b)/(1+a\cdot b)$. `ARGUED` Applying this twice gives the dot product with the direct reading, $A=1-(1-p^2-q^2)/[(1+p)(1+q)]$. The measured value is $A^2$. Its numerator inside the fraction, $1-p^2-q^2$, is the normalized three-ray Gram determinant. For $|p|,|q|\le1/16$, we have $|A|\le(2/16+3/256)/(1-1/16)^2=7/45$. The detour reading is at most $49/2025$ and the direct reading is one. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403976185)

<a id="mirror-arc-qomega-closed-transport-spectrum"></a>

**How far has a carried frame turned when a route returns to its starting point?** `MODEL` Start uniformly on the twelve projective Hurwitz rays and choose one of the §38.18 bilateral gates independently and uniformly each beat. Let $P$ transfer endpoint masses. Let $K$ average tangent vectors after round parallel transport along the signed short arc. Choose a unit quaternion representative $x$ of each ray and the oriented orthonormal tangent frame $(x\mathbf i,x\mathbf j,x\mathbf k)$. Replacing $x$ by $-x$ transforms the entire frame by the antipodal derivative $-I$.

::: {.theorem #thm-ou-hurwitz-transfer-checker title="An integer certificate for a rational matrix" lean="D5/S3/Geometry/UnitQuaternions/HurwitzTransferKernel.certify_transfer"}
Let $B$ be a finite rational square matrix, and $C,D$ integer matrices of the same size. Suppose that $B=C$ entrywise, $C^\mathsf{T}=C$, $C^2=D$, $DC=20D-64C$, and the traces of $C,D$ are $t_1,t_2$. Then $B$ is symmetric, $B^3=20B^2-64B$, and $(\operatorname{Tr}B,\operatorname{Tr}B^2)=(t_1,t_2)$.
:::

::: proof
Embedding the integer entries into the rationals preserves finite row–column products and diagonal sums. The two tables therefore represent $B$ and $B^2$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-hurwitz-transfer-endpoint title="The cubic identity for endpoint probabilities" lean="D5/S3/Geometry/UnitQuaternions/HurwitzTransferKernel.endpoint_certificate"}
The endpoint matrix $B_P=16P$ on the twelve rays is symmetric, satisfies $B_P^3=20B_P^2-64B_P$, and has $(\operatorname{Tr} B_P,\operatorname{Tr} B_P^2)=(24,288)$.
:::

::: proof
For each starting ray, tally all $64$ gate addresses by destination. The scaled weights and their matrix square supply the two integer tables for the preceding certificate. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-hurwitz-transfer-tangent title="The cubic identity for tangent transport" lean="D5/S3/Geometry/UnitQuaternions/HurwitzTransferKernel.tangent_certificate"}
With three tangent coordinates on each of twelve rays, the $36$-dimensional matrix $B_K=32K$ is symmetric, satisfies $B_K^3=20B_K^2-64B_K$, and has $(\operatorname{Tr} B_K,\operatorname{Tr} B_K^2)=(144,1728)$.
:::

::: proof
Compute the short-arc transport to each signed gate endpoint, apply the antipodal derivative when the lift changes sign, and take coordinates in the destination frame. Summing and scaling gives the integer certificate for $B_K$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-hurwitz-transfer-powers title="Closed-path traces at positive lengths" lean="D5/S3/Geometry/UnitQuaternions/HurwitzClosedTransferTraces.closed_transfer_traces"}
For every integer $n\ge1$ let $s_n=16^n+2\cdot4^n$. Then $\operatorname{Tr}(B_P^n)=s_n$ and $\operatorname{Tr}(B_K^n)=6s_n$. Consequently $\operatorname{Tr}(P^n)=1+2\cdot4^{-n}>0$, $\operatorname{Tr}(K^n)=6\cdot2^{-n}\operatorname{Tr}(P^n)$, hence $\operatorname{Tr}(K^n)/\operatorname{Tr}(P^n)=6\cdot2^{-n}$, and $\operatorname{Tr}(P^n)/12=(1+2\cdot4^{-n})/12$.
:::

::: proof
Multiply the cubic identity by a matrix power and take its trace. The resulting second-order recurrence and the first two traces determine every positive power. Dividing out the two scale factors gives the stated ratios. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-hurwitz-transfer-spectra title="Real spectral multiplicities of the scaled transfers" lean="D5/S3/Geometry/UnitQuaternions/HurwitzClosedTransferTraces.scaled_transfer_multiplicities"}
In the order of real eigenvalues $0,4,16$, the multiplicities of $B_P$ are $(9,2,1)$ and those of $B_K$ are $(18,12,6)$.
:::

::: proof
Symmetry gives an orthogonal real diagonalization. The cubic polynomial $t(t-4)(t-16)$ restricts the eigenvalues. Dimension, trace and squared-matrix trace give three independent equations for the three multiplicities. The full proof is checked by the Lean kernel.
:::

`ARGUED` Undoing the scales gives eigenvalues $1,1/4,0$ for $P$ with multiplicities $1,2,9$, and $1/2,1/8,0$ for $K$ with multiplicities $6,12,18$. Changing the orthonormal frame independently at each ray conjugates $K$ by a block orthogonal matrix, preserving its spectrum and the cubic identity. Each route preserves the length of a transported vector. In the sum-of-squares norm over rays, the averaged field retains at most half its norm per beat, with equality for the six left and right rotation fields.

`ARGUED` Matrix multiplication composes the edge transports in path order. With a uniform starting ray, let $E_n$ be the event that the route is back at that ray at the end of beat $n$, allowing earlier visits. Then $\Pr(E_n)=\operatorname{Tr}(P^n)/12$. For the transported frame rotation $R$ on such a closed route, the conditional mean trace is $\mathbb E[\operatorname{tr}R\mid E_n]=\operatorname{Tr}(K^n)/\operatorname{Tr}(P^n)=6\cdot2^{-n}$. Since $\operatorname{tr}R=1+2\cos\phi$, the mean cosines of the rotation angle on one-, two- and three-beat closed routes are $1,1/4,-1/8$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404330825)

<a id="mirror-arc-qomega-signed-tangent-blind"></a>

**Do the projective samples and a positive Gram determinant determine the terminal tangent-line reading?** `MODEL` Use the ordinary four-dimensional Euclidean dot product of the [terminal tangent experiment](#mirror-arc-qomega-terminal-tangent). For signed rational unit quaternions $a,b$, transport a tangent vector $u$ along the specified lifted short arc by $T_{ab}u=u-(u\cdot b)(a+b)/(1+a\cdot b)$. We use the formula when its denominator is positive.

::: {.theorem #thm-ou-terminal-bearing-law title="Signed tangent comparison and line equality at orthogonal endpoints" lean="D5/S3/Geometry/UnitQuaternions/TerminalTangentBearing.terminal_tangent_bearing"}
Let $x,m,y$ be rational unit quaternions with $x\cdot y=0$, $p=x\cdot m>-1$ and $q=m\cdot y>-1$. Transport the initial tangent $y$ along the direct arc and along the two arcs through $m$. Write $A=(T_{xy}y)\cdot(T_{my}T_{xm}y)$ for the terminal dot product and $D=(1+p)(1+q)$. The Gram determinant $G=1-p^2-q^2$ of the three vectors satisfies

$$
\begin{aligned}
D(1-A)&=G,\\
D(1+A)&=(1+p+q)^2.
\end{aligned}
$$

If $p=q=0$, then $A=0$. The unoriented line reads $A^2=1$ exactly when $G=0$ or $p+q=-1$. If $G\ne0$ and $|p|,|q|\le1/2$, then $A^2=1$ exactly when $p=q=-1/2$.
:::

::: proof
The direct arc takes $y$ to $-x$. Apply the short-arc formula along $x\to m$ and $m\to y$, take the dot product with $-x$, and clear denominators to obtain $D(1-A)=1-p^2-q^2$. In path order the Gram matrix has ones on its diagonal and pairwise dot products $p,q,0$, so its determinant equals the right-hand side. Subtracting this expression from $2D$ gives $(1+p+q)^2$. Since $D>0$, the first defect vanishes when $A=1$ and the second when $A=-1$, with both implications reversible. At full rank with both dot products in $[-1/2,1/2]$, their sum can reach $-1$ only if both equal $-1/2$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-terminal-bearing-obstruction title="Projective samples of bilateral gates do not determine the unoriented tangent reading" lean="D5/S3/Geometry/UnitQuaternions/TerminalBearingProjectiveObstruction.result"}
For this rational short-arc transport, there exist two routes of two native bilateral gates each that start at the same $x$ and reach the same signed orthogonal endpoint $y$. Their midpoints lie on the same projective ray, their Gram determinants agree and are positive, and every transport denominator is positive. Their values of $A^2$ differ.
:::

::: proof
Take $x=1$, $y=\mathbf j$ and $m=(-1,1,-1,1)/2$ in coordinate order $(1,\mathbf i,\mathbf j,\mathbf k)$. The gate addresses $(21,52)$ go through $m$ and the addresses $(59,41)$ go through $-m$, as direct substitution into the bilateral gate action verifies. The first route has $p=q=-1/2$ and the second $p=q=1/2$. Both have $G=1/2$. Substitution in $A=1-G/D$ gives signed readings $-1$ and $7/9$, whose squares are $1$ and $49/81$. The full proof is checked by the Lean kernel.
:::

`ARGUED` The intermediate gate output, $m$ or $-m$, is the junction of the two transports. For junction $w$, the geometric midpoint of the second short arc $w\to y$ is the normalization of $w+y$. On the covering sphere the first route turns through $120^\circ$ on each leg and the second through $60^\circ$. Requiring each leg also to be shortest in real projective space selects the second route. A record of the discrete samples therefore needs to specify the lifted arcs between gates. [Left and right sign triples for the two schedules and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404025436)

<a id="mirror-arc-qomega-midpoint-line-minimax"></a>

**How accurately can the terminal line reading be estimated from the midpoint ray?** `MODEL` Fix signed orthogonal unit endpoints $x,y$. The observer knows the two endpoints, the full projective midpoint $[m]$ and the [specified short-arc transport rule](#thm-ou-terminal-bearing-law). Both rational unit lifts $m,-m$ are admissible, with $|p|,|q|<1$ for $p=x\cdot m$ and $q=m\cdot y$. The observer must report one real number to estimate the actual squared reading $A^2$. Score a report by the larger absolute error over the two lifts.

`ARGUED` Write $G=1-p^2-q^2$, $U=1+pq$, $S=p+q$ and $T=(1-p^2)(1-q^2)>0$. The two denominators $U+S$ and $U-S$ have product $T$. Expanding $A_\pm=1-G/(U\pm S)$ gives $A_\pm=M\pm V$, where $M=1-GU/T$ and $V=GS/T$. Changing the midpoint representative exchanges the two squared readings. Call them $a,b$. Any report $z$ satisfies $|a-b|\le |a-z|+|z-b|$. The midpoint $z=(a+b)/2$ attains an error of $|a-b|/2$ at both ends. Thus for the given midpoint ray the optimal report is $M^2+V^2$ and the sharp worst-case absolute error is $|2MV|$. This criterion requires no prior. If the lifts are drawn with equal probability, the squared reading also has mean $M^2+V^2$ and its variance is $4M^2V^2$.

`CERT` For the [two native bilateral-gate routes](#thm-ou-terminal-bearing-obstruction), the possible readings are $1$ and $49/81$. Reporting $65/81$ gives an error of $16/81$ at either end. This number applies to that observation. The short-arc formula and the gate counterexample have frozen proofs. The optimal report and error bound follow from the two-point estimate above. [Rational replay and derivation](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405569537)

<a id="mirror-arc-qomega-midpoint-radius-domains"></a>

**For which observations is $16/81$ the largest error?** `MODEL` Use the [projective midpoint observer](#mirror-arc-qomega-midpoint-line-minimax). Fix signed rational orthogonal unit endpoints and allow both unit lifts of the midpoint. Write $a,b$ for their squared readings. The optimal report has worst-case absolute error $|a-b|/2$.

`ARGUED` First restrict attention to observations for which at least one terminal line aligns exactly with the direct line. If $G=0$, both signed readings are $+1$. For $G>0$ the [frozen transport identities](#thm-ou-terminal-bearing-law) give $p+q=\pm1$, so $u=pq=G/2>0$. The inequality $(p-q)^2\ge0$ gives $u\le1/4$. The two transport denominators are $u$ and $2+u$, and their signed readings are $-1$ and $(2-u)/(2+u)\ge7/9$. Thus the largest error in this class is $16/81$. Equality holds precisely at $p=q=-1/2$ or $p=q=1/2$. In the first case the chosen lift reads $-1$ and the opposite lift reads $7/9$. In the second case the readings are exchanged. The [two native gate schedules](#thm-ou-terminal-bearing-obstruction) attain equality. [Aligned bound and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405799702)

`ARGUED` Now allow all rational midpoints for which both lifted short-arc routes are admissible. Each squared reading lies in $[0,1]$ because short-arc parallel transport preserves unit tangent length. A half-separation of $1/2$ would require readings $0,1$. Whenever one reading is $1$, the aligned calculation places the other at or above $49/81$. Thus every observation has error strictly below $1/2$.

Take $x=e_1$, $y=e_2$ and $m=(p,q,q,0)$ with $p=(1-2t^2)/(1+2t^2)$ and $q=2t/(1+2t^2)$ for rational $t$ in the open interval $(0,1/\sqrt2)$. Then $p^2+2q^2=1$ and $G=q^2$. The signed readings simplify to $1-(1-p)/(2(1+q))$ and $1-(1+p)/(2(1-q))$. Along $t=1/k$ for integers $k\ge2$, these tend to $1$ and $0$ respectively. Hence the error on the rational sphere has supremum $1/2$ and never attains it. At $t=0$ the opposite lift is antipodal to $x$ and the first denominator vanishes. The irrational upper endpoint $t=1/\sqrt2$ gives $p=0$, $q=1/\sqrt2$, outside the rational family. The sequence approaches the lower endpoint. This rational construction and the extremal bounds are the authors’ deductions from the transport law. [Unrestricted supremum and rational replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405800452)

<a id="mirror-arc-qomega-midpoint-native-prior"></a>

**How much error remains on a midpoint ray when the two gates are sampled uniformly?** `MODEL` Start at the signed lift $x=1$, draw each of two addresses independently and uniformly from the $64$ native bilateral gates, and condition on the signed endpoint $y=+\mathbf j$. The observer knows this condition and the midpoint ray. The addresses and the sign of the midpoint lift are hidden. The quantity to predict is the [squared terminal tangent overlap](#thm-ou-terminal-bearing-law).

`CERT` Evaluate the bilateral actions for all $4096$ ordered gate words and transport the tangent along the signed short arcs. Exactly $192$ words reach the designated endpoint. Their midpoints occupy twelve projective rays. Each count in the second column refers to one ray of the indicated kind. [Original signed histogram](https://github.com/the-omega-institute/trureturing-requests/issues/1422#issuecomment-7404854722) · [Exact replay grouped by ray](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406217035)

| Number of midpoint rays | Word counts for each squared reading on one ray |
| ---: | --- |
| $2$ | $0$ occurs $32$ times |
| $4$ | $1/9$ occurs $6$ times |
| $2$ | $1$ occurs $32$ times |
| $4$ | $49/81$ occurs $9$ times and $1$ occurs once |

`ARGUED` On each of the four ambiguous rays the uniform gate words induce posterior probabilities $9/10$ and $1/10$. Under expected absolute loss the unique median is $49/81$, with risk $(1-49/81)/10=16/405$ on each such ray. They account for $40/192$ of the words and the other rays admit exact reports, giving minimum mean absolute error $2/243$ conditional on the signed endpoint. If the score counts exact predictions of the squared reading, the mode on each ray is correct on $188$ of $192$ words, giving accuracy $47/48$. If the observer instead scores the worst error across the two lifts, the [two-point minimax estimate](#mirror-arc-qomega-midpoint-line-minimax) gives report $65/81$ and error $16/81$ on the same ambiguous ray. These decision results follow from the finite grouping of gate words.

<a id="mirror-arc-qomega-closure-conditioning"></a>

**What changes if a four-beat route must also return halfway through?** `MODEL` Start at $[1]$ in the [uniform gate model for closed frames](#mirror-arc-qomega-closed-transport-spectrum). `CERT` Exactly $384$ of the $64^2$ ordered gate pairs close in two beats. Tracking the positive-real-part rotor convention, $240$ return to the signed lift $+1$ and retrace their first arc. The other $144$ reach $-1$ and yield a half-turn of the frame after antipodal identification. Each coordinate axis occurs $32$ times and each of the four unoriented body diagonals $12$ times. `ARGUED` Conditionally on closure the identity has mass $5/8$ and the half-turns mass $3/8$. The weighted unit projectors of the half-turn axes average to $I/3$, so one closed two-beat block has mean rotation matrix $I/2$.

`ARGUED` If each two-beat block must return, draw $k$ independent blocks and carry the frame across block boundaries. The product has mean trace $3/2^k$. Conditioning only at beat $2k$ uses the [closed-route spectra](#mirror-arc-qomega-closed-transport-spectrum). `CERT` Directly from the gate table the diagonal entries of $16P,(16P)^2$ are $2,24$ at every ray, and the three-dimensional diagonal block traces of $32K,(32K)^2$ are $12,144$ at every ray. `ARGUED` The common cubic recurrence for the two integer matrices extends these equalities across rays to all positive powers. Thus the fixed-ray conditional mean trace also equals $6/4^k$. For four beats the two readings are $3/4$ and $3/8$. `CERT` Only $9/86$ of the paths returning at beat four also return at beat two. `MODEL` Inspecting the already sampled classical labels retains the paths satisfying the specified return condition. Each retained path continues with its frame as transported up to that checkpoint. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404464865)

<a id="mirror-arc-qomega-midpoint-fidelity"></a>

**Where should the observer sample the path to recover its transport?** `MODEL` Sample each signed short arc of $x\to m\to y$ halfway along its length. The resulting rays are $u=[x+m]$ and $v=[m+y]$. Use unit lifts, with $x\perp y$ and distinct non-antipodal adjacent endpoints. Take $p=x\cdot m,\ q=m\cdot y$ with $-1<p,q<1$.

`ARGUED` Expanding their dot products gives

$$\kappa(u,v)=\frac{(1+p+q)^2}{4(1+p)(1+q)},\qquad A=4\kappa(u,v)-1.$$

`MODEL` Record both samples in a common real frame along an undisturbed trajectory, or prepare them at their respective checkpoints on independent repetitions of the same signed round-arc schedule. Only one squared-overlap value is needed. A probabilistic measurement estimates it from repeated preparations.

`ARGUED` It recovers the signed dot product $A$ of the same initially longitudinal unit tangent after transport along the direct and detour routes. The two native routes above have identical projective start, pivot and target. Their interior overlaps are $0$ and $4/9$, giving $A=-1$ and $7/9$. When $m$ is orthogonal to both endpoints, the interior overlap is $1/4$. For these rational unit lifts the unnormalized sums give rational homogeneous coordinates for both interior samples. This reading recovers one direction cosine. A complete transported frame and the elapsed clock readings each require further data. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404100575)

- <a id="mirror-arc-qomega-minimal-pair-probe"></a> [How simple can the two-call detector be?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-minimal-pair-probe) · [Queries of a hidden gate](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-minimal-pair-probe) <details><summary>Individual studies</summary><a id="mirror-arc-qomega-serial-three-query"></a> [How many calls suffice with one evolving register?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-serial-three-query)</details>

- <a id="mirror-arc-qomega-relative-phase-zero"></a>[Relative phase and real frames](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-relative-phase-zero)

<a id="mirror-arc-qomega-equal-clock-pell"></a>

**How much can the final tangent reveal when every segment time agrees?** `MODEL / ARGUED` Keep the [equal-speed three-segment experiment](#mirror-arc-qomega-inside-equal-clock) and allow a path to revisit its starting point. Take $m=(s,r,s)$ with $s,r>0$ and $2s^2+r^2=1$. Compare $A,m,A,B$ and $A,m,C,B$. Both lists of successive inner products are $s,s,0$. The area of the comparison loop is $\Omega=\pi/2-\delta$, where $\delta$ is the area of triangle $A,C,m$. The spherical triangle half-angle formula gives $\tan(\delta/2)=r/(1+2s)$. Encode the two returned unit tangents as equal-prior pure quantum rays and allow an optimal binary measurement. The single-shot error is $(1-\sin\Omega)/2=r^2/((1+2s)^2+r^2)$.

Choose positive integer solutions of $q^2-2p^2=1$ and put $H=q^2+2p^2,\ s=2pq/H,\ r=1/H$. Every point has rational unit coordinates. The error is exactly $1/(1+(H+4pq)^2)$. Iterating $(p,q)\mapsto(3p+2q,4p+3q)$ from $(0,1)$ gives errors $1/1682$ and $1/1940450$ at the first two nontrivial steps. Along this sequence the error tends to zero, while the two alternative routes in each trial retain identical segment-by-segment clock records. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406173761)

<a id="mirror-arc-qomega-chair-corner-purity"></a>

**How can the $56+8$ cells of Chair44 be indexed by entries of an eight-label density matrix?** `MODEL` Put the doubled seven-cube chair carrier in a $4\times4\times4$ cube with coarse corner $111$ missing. Write each fine cell componentwise as $2h+\ell$, with high and low trigrams in $G=(\mathbb Z/2)^3$. Set matrix row and column to $i=\ell,\ j=\ell\oplus h\oplus111$. This is a bijection. The eight vacant cells correspond exactly to $i=j$ and the $56$ occupied cells to $i\ne j$. The eight cells of each coarse corner have one fixed shift $j=i\oplus s$. The indexing chooses a corner and a coordinate frame. The tile's contact rules depend separately on its face geometry.

`ARGUED` For normalized pure-state probabilities $p_i=|\psi_i|^2$, the squared-entry weight in corner $s$ is $c_s=\sum_i|\rho_{i,i\oplus s}|^2=\sum_i p_i p_{i\oplus s}$. Consequently $\sum_s c_s=1$ and the occupied weight $1-c_0$ equals the full-dephasing purity loss. Every Walsh coefficient satisfies $\widehat c(k)=\widehat p(k)^2\ge0$. A prescribed profile still needs a pure-state compatibility test. For example, put $c_0=1/2$ and give each of the three coordinate directions weight $1/6$, with zero elsewhere. The Walsh spectrum with multiplicity is $1,2/3,2/3,2/3,1/3,1/3,1/3,0$. If one pure state produced these data, every two distinct labels in its probability support would have to be cube neighbors. The cube contains no triangle, so at most two labels could occur and only one nonzero edge direction could have weight. The profile can be obtained by preparing three pure states with uniform probabilities on the respective pairs $\{0,e_r\}$ and averaging the three resulting corner profiles. Averaging the three density operators first and then squaring the entries gives $c_0(\bar\rho)=1/3$ and $1/18$ in each unit direction. These weights sum to $\operatorname{Tr}(\bar\rho^2)=1/2$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405817786)

<a id="mirror-arc-qomega-chair-spectral-inversion"></a>

**How ambiguous are rational amplitudes after measuring the eight corner weights?** `ARGUED` Take the [chair corner weights](#mirror-arc-qomega-chair-corner-purity) $c_0=71/512$ and $c_s=63/512$ at all seven other corners. Their Walsh transform is $1$ at zero and $1/64$ at every other frequency. Inversion gives all candidate probabilities,

$$
p_i=\frac{8+\sum_{k\ne0}\epsilon_k(-1)^{k\cdot i}}{64},\qquad \epsilon_k\in\{1,-1\}.
$$

Each numerator is a positive odd integer between $1$ and $15$. The seven signs give $128$ distinct distributions. Each nonzero label translation flips at least one nonzero Fourier coefficient, leaving exactly $16$ translation classes. Taking square roots realizes them all as real pure states.

For a real projective amplitude ray to admit rational coordinates, every ratio of positive probabilities must be a rational square. This condition also suffices. Among the possible odd numerators, the only distinct pair with the same squarefree part is $1,9$. Eight identical odd numerators cannot sum to $64$. The list must therefore contain one $1$ and seven $9$s. Substitution verifies that all eight placements of the smaller probability give the prescribed profile. With rational projective amplitudes the probabilities occupy a single translation class. At each placement there are still $2^7$ amplitude-sign choices modulo overall sign. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405852223)

<a id="mirror-arc-qomega-two-face-order"></a>

**After returning to the same point, can a second octant face reveal the order of two circuits?** `MODEL / CERT` Use the [bilateral gates and round shortest arcs](#mirror-arc-qomega-octant-arc-interpolations). The left and right trigrams $(+,-,+),(-,+,+)$ cycle the signed points $1,i,j$, and $(+,-,-),(-,-,+)$ cycle $1,i,k$. Call the three-edge circuits in these two faces $X,Y$. Each edge covers a quarter great circle at the same linear speed. On the tangent frame at $1$, $X$ sends $i\mapsto j,\ j\mapsto-i,\ k\mapsto k$, and $Y$ sends $i\mapsto k,\ k\mapsto-i,\ j\mapsto j$. Starting with tangent $i$, traversing $X$ then $Y$ gives $j$. Traversing $Y$ then $X$ gives $k$. Both have six ticks, the same endpoint and one visit to each face. A coordinate measurement distinguishes the orders in one trial.

`CERT / ARGUED` Six face choices give $2^6=64$ itineraries, each with eighteen shortest arcs. Here $64$ counts face sequences. The one-tick bilateral gate addresses are indexed separately. Starting from the identity, left-multiply by each of $X,Y$ and merge equal matrices at every round. For lengths $0$ through $6$ the reachable frame counts are $1,2,4,7,10,11,12$. Parallel transport around either circuit induces an odd permutation of the three unoriented coordinate axes. At fixed length at most $12$ of the $24$ proper signed coordinate permutations can occur. Since left multiplication by $X$ is a bijection, every subsequent length still reaches $12$. The exact geometric ray returned from $[1:2:3]$ separates these $12$ frames. A coordinate-ray readout starting on $[i]$ gives multiplicities $22,21,21$ at depth six. If each step independently chooses $X$ or $Y$ with equal probability, the return probability obeys $r_0=1,\ r_{n+1}=(1-r_n)/2$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406266061)

<a id="mirror-arc-qomega-octant-observer-purity"></a>

**What dephasing loss do the cell's $56+8$ matrix positions measure?** `MODEL` Encode the two tangents of the [six-edge transport](#mirror-arc-qomega-rational-octant-hexagon) in eight labels. Use the [integer circuit count from a fixed prime](#mirror-arc-qomega-octant-prime-clock). The hexagon rotates by an irrational number of revolutions, so the same Weyl argument gives a limiting uniform circle angle $t$. Write the returned state in the observer basis as $a\cos t+b\sin t$ for orthonormal columns $a,b$. After the last circuit apply dephasing $D_\eta(\rho)=(1-\eta)\rho+\eta\operatorname{diag}\rho$, $0\le\eta\le1$. With eight label probabilities $p_i$ the purity loss is $S=1-\operatorname{Tr}D_\eta(\rho)^2=\eta(2-\eta)(1-\sum_i p_i^2)$. The numbers $56$ and $8$ count ordered off-diagonal and diagonal positions.

`ARGUED` In a real orthogonal observation basis put $h_i=a_i^2+b_i^2$. The circular average of the squared probability is $3h_i^2/8$. Since $0\le h_i\le1$ and $\sum_i h_i=2$, one has $1/2\le\sum_i h_i^2\le2$. At full dephasing the mean loss across real bases ranges from $1/4$ to $13/16$. The coordinate basis attains the minimum. Taking four rows $(1/2,0)$ and four rows $(0,1/2)$ and completing with two rational order-four Walsh blocks attains the maximum. Partial dephasing multiplies both endpoints by $\eta(2-\eta)$.

If complex unitary bases are available, take the order-eight sign Walsh matrix, multiply the entire matrix by $(1+\mathrm i)/4$, and multiply its second column by $\mathrm i$. The two columns have equal moduli and a relative quarter turn of either sign in every row. Thus every real orbit angle gives $p_i=1/8$. At $\eta=1$ this Gaussian-rational observation basis reads $7/8$ pointwise on both the short-edge triangle and the half-pulse hexagon. Here $7/8$ is the purity loss of a specified observation. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405760775)

<a id="mirror-arc-qomega-hidden-first-hinge"></a>

**Can the terminal frame and four-projector trace recover the last turn after the first turn is forgotten?** `MODEL` Travel at a common constant speed along short great-circle arcs in the closed unit octant, from $A=e_1$ to $B=e_2$. The observer retains each leg duration, the full initial and terminal tangent frames, and the complex trace of the four Pauli projectors in path order. Both interior vertex coordinates are withheld. Write $P_u=(I+u\cdot\sigma)/2$ with $\sigma_x\sigma_y=i\sigma_z$. The target is the local reading $T=\operatorname{tr}(P_uP_vP_B)$ of the last three vertices $u,v,B$.

`CERT` Take $m=(2,1,2)/3$, $n=(2,2,1)/3$ and $r=(1,2,2)/3$. Compare $(A,m,n,B)$ with $(A,n,r,B)$. Both lists of successive endpoint dot products are $(2/3,8/9,2/3)$. The positive-real-part short-arc rotor from $a$ to $b$ is proportional to $(1+a\cdot b,a\times b)$. Multiplying each later factor on the left and normalizing gives the same signed unit quaternion $(4,-1,-1,4)/\sqrt{34}$ for both routes. Edgewise tangent transport also returns the same frame. The initial basis $(e_2,e_3)$ arrives as $((-15,0,-8)/17,(-8,0,15)/17)$. Multiplying the four Pauli projectors in order gives trace $5/9-5i/36$ on both routes. Multiplying only the last three gives $13/18+i/18$ on the first route and $29/36-i/12$ on the second. The shared full-route record thus admits two different local readings. [Exact quaternion, tangent, and Pauli replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406997003)

`MODEL` If the [first turn is registered](#mirror-arc-qomega-inside-equal-clock) at $m$, compare the two routes that then go through $n$ or $r$ to $B$. The last three projectors give imaginary parts $\pm1/18$. Here the observer decides the turn sign from the lag-detector readings alone. The terminal frame and four-projector trace are withheld from this decision. Take a finite positive normalized window on signed zero ordinates $\Gamma$, and put $F(t)=\mathbb E e^{it\Gamma}$. Reuse the same ordinate with probability $q\in[q_0,q_1]\subseteq[0,1]$, otherwise redraw independently. At lag $t_j$ report $\operatorname{Im}(T)C_j(q)+e_j$ with $C_j(q)=q+(1-q)|F(t_j)|^2$. Allow all combinations of errors satisfying $|e_j|\le\varepsilon_j$.

`ARGUED` The turn sign is distinguishable for every admitted reading exactly when some $j$ satisfies $\varepsilon_j<C_j(q_0)/18$. Since $C_j$ is nondecreasing in $q$, that coordinate preserves the sign. If every coordinate misses the strict condition, both branches can produce the zero record at $q=q_0$. For example, retain a positive zero ordinate $\gamma$ and its negative with weights $1/2,1/2$. Then $F(t)=\cos(\gamma t)$ and its squared moduli at $\pi/(2\gamma)$ and $\pi/(4\gamma)$ are $0$ and $1/2$. At $q_0=2/5$ the respective error thresholds are $1/45$ and $7/180$. When the first error radius equals $1/45$, the second radius must be strictly below $7/180$.

<a id="mirror-arc-qomega-two-face-local-factor"></a>

**Which quantities carry positivity and a half-line spectrum in the octant circuit counts?** `MODEL / CERT` For the [two face circuits](#mirror-arc-qomega-two-face-order) take the integer matrix $A_{h,g}=\mathbf1_{h=Xg}+\mathbf1_{h=Yg}$ on all $24$ proper coordinate frames. Iterate integer counts from the identity. Right translations preserve every directed edge, so $24$ times the number of length-$n$ returns to the identity gives $\operatorname{tr}A^n$. Using the traces through $24$ in Newton's identities gives

$$
\det(I-uA)=(1-4u^2)(1-u^2)^5(1-u+2u^2)^3(1+u+2u^2)^3.
$$

For example the traces at $n=2,4,6,8$ are $0,48,192,336$.

`ARGUED` Under the specified clock $u=2^{-s}$, the last two quadratic factors have roots of modulus $1/\sqrt2$. The corresponding poles of the finite closed-walk counting function $1/\det(I-uA)$ lie on $\Re s=1/2$. The first two factors also give poles on $\Re s=1,0$. Writing $Z_A(u)=\det(I-uA)^{-1}$ gives $uZ'_A(u)/Z_A(u)=\sum_{n\ge1}\operatorname{tr}(A^n)u^n$ near zero, equivalently $\log Z_A(u)=\sum_{n\ge1}\operatorname{tr}(A^n)u^n/n$. Each full trace counts closed walks with a marked starting vertex and is nonnegative. After subtracting the real eigenvalues' contributions, the residual vanishes at odd $n$ and equals $12\,2^{n/2}\cos(n\theta)$ at even $n$, with $\cos\theta=1/(2\sqrt2)$. Since $2\cos(2\theta)=-3/2$ is rational and nonintegral, $e^{2i\theta}$ has infinite order. The residual is negative on a set of relative natural density one half among the even indices. This is the spectrum of the finite octant circuit matrix. The [book's frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) concerns the nontrivial zeros of the Riemann zeta function. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406324035)

<a id="mirror-arc-qomega-two-face-spin"></a>

**Can spin retain the face order even after the entire tangent frame agrees?** `MODEL / CERT` Choose the positive-real-part unit spin lifts $x=(1+k)/\sqrt2,\ y=(1-j)/\sqrt2$ for the [two quarter-turn circuit transports](#mirror-arc-qomega-two-face-order). Four repetitions give $x^4=y^4=-1$ and eight restore the lift. The opposite block products with two circuits of each kind give $x^2y^2=i,\ y^2x^2=-i$. Their terminal tangent frames agree on a half-turn around $i$, as do all twelve segment times. A calibrated coherent reference arm with matched dynamical phases permits exact single-trial discrimination of these opposite relative signs. For an isolated output density operator the overall sign cancels.

Left-multiply by the integer quaternions $(1,0,0,1)$ and $(1,0,-1,0)$, dividing out only a positive common factor at each step. The counts of distinct signed lifts at lengths $0$ through $8$ are $1,2,4,7,11,16,21,23,24$. Identifying antipodes gives frame counts $1,2,4,7,10,11,12,12,12$. Four circuits are therefore the first length at which a common frame can hide opposite signs. At length six, nine of the twelve frames admit both signs. With 64 equiprobable face words and access only to their exact terminal frame, choosing a most frequent lift conditional on that frame, with either lift allowed on a tie, has optimal success $54/64$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406500265)

<a id="mirror-arc-qomega-two-face-elliptic"></a>

**Which arithmetic objects realize the two quadratic factors from the octant faces?** `ARGUED` In the [two-face local factor](#mirror-arc-qomega-two-face-local-factor), $X+Y$ acts on the integral lattice spanned by $(i,j+k)$ as $B=\left(\begin{smallmatrix}0&-2\\1&1\end{smallmatrix}\right)$. Consider the curves over $\mathbb F_2$ given by $E_a:y^2+xy=x^3+ax^2+1$, $a=0,1$. The affine partial derivatives vanish together only at $(0,0)$, which is off the curve. The point at infinity is smooth. Counting that point gives four points for $E_0$ and two for $E_1$, hence Frobenius traces $-1,+1$. The elliptic-curve point-count formula gives zeta numerators $1+u+2u^2$ and $1-u+2u^2$, respectively. The correspondence is at the level of characteristic polynomials.

Set $D_n=\det(I-B^n)=\#E_1(\mathbb F_{2^n})$. With $t_0=2,\ t_1=1,\ t_{n+2}=t_{n+1}-2t_n$ one obtains $D_n=2^n+1-t_n$. For $n\mid m$ the matrix geometric sum gives $D_n\mid D_m$. Yet $D_9=518$ divides $D_{12}=4144$, and the intersection of the two rational point groups in a common algebraic closure has only $D_3=14$ points. The prime $37$ occurs in both group orders. Modulo $37$ the Frobenius eigenvalues $9,29$ have multiplicative orders $9,12$, respectively. A divisibility reading of group orders and a reading of the common fixed directions give different information. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406374302)

<a id="mirror-arc-qomega-six-observer-windows"></a>

**When do a few memory windows suffice to recover all 64 itineraries?** `MODEL` In the [six equiprobable face choices](#mirror-arc-qomega-two-face-spin), the initial state is known and the terminal frame is always read. Intermediate readings can store the exact transported frame of the realized path at circuit boundaries. These are classical frame records, assumed to leave subsequent transport undisturbed. A policy may choose the next read using the circuit count and earlier readings. Skipped states cannot be revisited and the policy has no further path-dependent signal. A second idealized reader knows the initial lift, fixes a lift convention, and can measure the signed lift of the realized path at each chosen time. Successive frames $g,h$ determine the intervening block product $hg^{-1}$.

`ARGUED / CERT` The four two-letter products are distinct. At length three, $xyx=yxy=(k-j)/\sqrt2$, even as signed spin lifts. At a reachable read at time $t$ (including the known state at $t=0$), if the next read is at time $u$ with $u-t\ge3$, extend the same prefix by $xyx$ or $yxy$ and then by identical remaining letters until the next read. The next value agrees. With identical suffixes, all subsequent choices and readings agree too. Every successful adaptive branch must therefore have gaps of at most two. This condition permits blockwise decoding with full frames or ideal signed lifts. Readings after circuits $2,4$ and the terminal circuit $6$ recover every word. This is the unique successful schedule with exactly two interior windows. A single interior reading after $a=1,2,3,4,5$ gives respectively $22,40,49,40,22$ possible pairs of full-frame records. The signed-lift counts are $32,44,49,44,32$. All words have equal prior probability, so optimal whole-word success is the number of records divided by $64$, with the common maximum $49/64$ after circuit $3$. If each readout retains only the coordinate ray launched on $[i]$, both $XX$ and $YY$ take any coordinate ray back to itself. Appending these two blocks to a common prefix shows that even an adaptive policy must read every circuit. This suffices because $X,Y$ send each coordinate ray to distinct next rays. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406838093)

<a id="mirror-arc-qomega-operational-unit-budget"></a>

**Can two readings of one device test the rational unit-circle budget?** `MODEL / ARGUED` Keep the terminal frame pointer of the [six-circuit coherent port](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-coherent-word-recombination). Attach pure markers $(1,0),(s,d)$ to the two lifts, with $s,d\ge0$ and $s^2+d^2=1$. In the first experiment prepare the paths coherently, leave the marker unread, and obtain port probability $P_{\rm port}=(78-17s)/1024$. In the second, send one hidden equiprobable word and read the same frame and marker. The difference of the two pure marker density operators has eigenvalues $\pm d$, giving trace distance $d$. Optimal whole-word recovery is therefore $P_{\rm word}=(12+9d)/64$. The measurable relation is

$$
\left(\frac{78-1024P_{\rm port}}{17}\right)^2+
\left(\frac{64P_{\rm word}-12}{9}\right)^2=1.
$$

Choose $\nu\in\mathbb Q\cap[0,1]$. Realize the two rational coordinates of the [equatorial spacetime budget](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget) as this marker's overlap and distinguishability, with $s=(1-\nu^2)/(1+\nu^2)$ and $d=2\nu/(1+\nu^2)$. At $\nu=1/2$ the two probabilities are exactly $339/5120$ and $3/10$. Scanning a relative phase $\theta$ gives port probability $(78-17s\cos\theta)/1024$. The fringe visibility $(P_{\max}-P_{\min})/(P_{\max}+P_{\min})=17s/78$ recovers $s$ after division by the apparatus factor $17/78$. Here $s$ is the marker overlap reconstructed from recombination and $d$ is its distinguishability. The pure device with full marker access attains equality. Discarding additional inaccessible marker degrees of freedom can decrease distinguishability, allowing the left side to fall below $1$. Identifying $s$ with a proper-clock rate would require a specified coupling between clock and marker. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406948511)

<a id="mirror-arc-qomega-rectangular-proper-clock"></a>

**What clock realizes the same unit-budget coordinate as both a clock rate and a coherence overlap?** `MODEL / ARGUED` In the [two calibrated readouts](#mirror-arc-qomega-operational-unit-budget) write $s=(1-\nu^2)/(1+\nu^2)$. Additionally assume that an axial clock accumulates proper time $T$ during laboratory time $T$ while the comparison clock accumulates $Ts$. Their lag is $\delta=T(1-s)$. A balanced two-level clock with fixed energy gap $\hbar\omega$ gives overlap magnitude $|\cos(\omega\delta/2)|$. Near zero lag its loss is quadratic, while the target $1-s=\delta/T$ is linear. More generally, a fixed frequency distribution of finite variance $\sigma^2$ gives magnitude $1-\sigma^2\delta^2/2+o(\delta^2)$.

A normalized rectangular memory window of width $T$ on a circle of circumference $2T$ has overlap $1-\delta/T$ after translation by $0\le\delta\le T$. One rational parameter also has a finite realization. Choose the [normalized binary clock scale](#mirror-arc-qomega-scale-resolved-clock) to calibrate the dimensionless width by $\nu=2^{-L}$. At depth $L=3$ this gives $\nu=1/8$ and repeated lag $\delta=2T/65$. At this lag, give 65 consecutive sites of a 130-site cycle equal amplitudes and shift by two sites per lag. The overlap is $63/65$, the required $s$. Repeating just this lag visits 65 even translates, which are linearly independent. The cyclic first difference of the unnormalized window beginning at site $2j$ is $\delta_{2j}-\delta_{2j+65}$; each positive spike occupies its own even site. Preserving all their signed overlaps therefore requires at least 65 dimensions. A test of only the initial state and its first translate already fits in two. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407053176)

<a id="mirror-arc-qomega-clock-fidelity-compression"></a>

**Can 64 dimensions store the fidelities of all 65 clock states?** `ARGUED` The [two-site rectangular clock](#mirror-arc-qomega-rectangular-proper-clock) has Gram matrix $G_{ij}=g_{j-i}$ with $g_\ell=1-2\min(\ell,65-\ell)/65$, taking indices modulo $65$. Change the phase of lag $1$ in the circulant first row to $\alpha$ and that of lag $64$ to $-\alpha$. This preserves every fidelity and diagonal entry. At $\alpha=0$ the matrix is positive definite. At $\alpha=\pi$ the principal minor on rows and columns $0,1,3$ is $-904964/274625$. Continuity of the smallest eigenvalue gives an intermediate positive semidefinite singular matrix. It realizes all the states as unit vectors in at most 64 complex dimensions. Cyclic shifts preserve inner products, so one unitary advances the states and returns them after 65 applications.

To test the missing phase information, write the first row of any candidate cyclic Gram matrix as $g_j e^{i\phi_j}$. If the triples $(0,1,j+1)$ for $1\le j\le32$ all retain their positive real Bargmann products, then $\phi_{j+1}=\phi_1+\phi_j\bmod2\pi$. Conjugacy gives $\phi_{33}=-\phi_{32}$ and hence $65\phi_1=0\bmod2\pi$. Individual state rephasings now remove every entry phase and the rank must be 65. Thus all pairwise fidelities admit a smaller complex realization, while the 32 three-state phase tests rule out that compression. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407137045)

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

<a id="mirror-arc-qomega-prime-root-copy-count"></a>

**When does a tangent chosen by a zeta zero reveal the route?** `MODEL` Draw one positive zero ordinate $\gamma\le T$ uniformly with multiplicity and set the difference of the initial squared tangent components to $X=\cos(\gamma\log x)$. Use the [two octant transports with an undisclosed tangent](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-hidden-tangent-onset). Independently of the zero, draw one hidden final rotation uniformly from the twelve tetrahedral rotations. All copies share both draws.

`ARGUED` The [frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) gives the unit phase $x^{\rho-1/2}$. Write $N(T)$ for the number of ordinates in the sample and fix $x=p^{1/d}$ for a prime $p$. For odd $d\ge3$, the first nonzero limit for the difference of the two averaged densities scaled by $N(T)/T$ occurs at $2d$ copies. Each route-dependent coefficient on $t$ copies is an odd polynomial in $X$ of degree at most $\lfloor t/2\rfloor$. In the fixed-base Landau formula only integer prime powers $x^k$ contribute a main term, so the first harmonic to contribute is $k=d$. Put $C=(1+X)/2$ and $S=1-C$. Take $2d-2$ local Pauli readings on one axis and two on another. In the route order yielding $(C^{d-1}S-CS^{d-1})/3$, the coefficient at harmonic $d$ is $-1/(3\cdot4^{d-1})$ and the scaled reading tends to $\log p/(6\pi\sqrt p\,4^{d-1})$. For even $d\ge2$, every odd harmonic misses the integer prime powers, so the leading difference vanishes for each fixed number of copies. Finite-height readings can differ. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398076858)

<a id="mirror-arc-qomega-six-prime-same-spectrum"></a>

**Can scalar intensities at every zeta-zero phase recover an eight-slot state?** `MODEL` Use six primes $p\in\{2,3,5,7,11,13\}$ as switches, with $B$ the set of flipped primes. In this preparation the eight integer amplitudes $a_j$ are the coefficients of

$P_B(z)=(1+4z)\prod_{p\notin B}(1+pz)\prod_{p\in B}(p+z).$

`ARGUED` For $|z|=1$, $|1+pz|^2=|p+z|^2=1+p^2+2p\operatorname{Re}z$. Thus the $64$ addresses have identical positive intensity on the whole unit circle, including every phase $z=x^{\rho-1/2}$ supplied by the book's classical RH result [@thm-ou-ch03-imported-rh] for each nontrivial zeta zero $\rho$ and $x>0$.

`CERT` The common squared norm is $D=\sum_j a_j^2=67882926404$.

`MODEL` Prepare the rank-one density $aa^\ast/D$ and project onto $(1,\bar z,\ldots,\bar z^7)/\sqrt8$. Each slot has squared probe amplitude $1/8$. Multiply the off-diagonal entries in the slot basis by $1-\eta$ using the same $0\le\eta\le1$ for every address.

`ARGUED` The detection probability is $(1-\eta)|P_B(z)|^2/(8D)+\eta/8$ for every address. Reading the population of slot zero gives $(\prod_{p\in B}p)^2/D$, from which prime factorization recovers all six switches.

`CERT` The fully dephased linear entropy $1-\sum_j a_j^4/D^2$ takes exactly $64$ different values, with extrema numerically approximated by $0.57131$ and $0.61336$ (`NUM`). Estimating populations takes repeated preparations. These states agree in their spectral readings while retaining distinguishable internal populations. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398813859)

- <a id="mirror-arc-qomega-prime-word-phase-slope"></a> [What can an observer recover after the prime switches are concatenated?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-prime-word-phase-slope) · [Spectral samples and signed transport](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-prime-word-phase-slope) <details><summary>Individual studies</summary><a id="mirror-arc-qomega-spectral-centroid-map"></a> [How does positivity of a zero spectrum reach the cell?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-spectral-centroid-map) · <a id="mirror-arc-qomega-spectral-octant-holonomy"></a> [How do a route clock and the transport angle respond to a spectrum of zeros?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-spectral-octant-holonomy) · <a id="mirror-arc-qomega-clock-transport-inverse"></a> [Do a relative clock and a transport reading determine the cell metric?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-clock-transport-inverse) · <a id="mirror-arc-qomega-zero-phase-coherent-sampling"></a> [How many real amplitudes can the positive-zero phases sample?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-zero-phase-coherent-sampling) · <a id="mirror-arc-qomega-positive-zero-octant-rule"></a> [Which positive zeros first allow the observer to restore three orthogonal phase axes?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-positive-zero-octant-rule) · <a id="mirror-arc-qomega-positive-eight-phase-rule"></a> [Once eight coefficients can be identified, how soon can all their distances be recovered isometrically?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-positive-eight-phase-rule) · <a id="mirror-arc-qomega-positive-sixtyfour-rule"></a> [Increase the input to 64 independent real amplitudes](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-positive-sixtyfour-rule)</details>

<a id="mirror-arc-qomega-klein-eight-octant-curvature"></a>

**What happens to positive spherical curvature when eight octants are sewn into a Klein bottle?** `MODEL` Pair the full edges of eight right-angled spherical triangles on the unit sphere by isometries, with a closed Klein bottle as the quotient.

`ARGUED` Counting incidences gives eight faces and twelve edges. Euler characteristic zero then gives four vertices. If $q_v$ right corners meet at vertex $v$, counted with multiplicity, then $\sum_v q_v=24$ and the signed angle defect is $d_v=2\pi-q_v\pi/2$. The face excesses sum to $4\pi$ and the vertex defects to $-4\pi$, so some $d_v\le-\pi$. Equality at every vertex is attainable.

`MODEL` On a triangular lattice in a basis at $60^\circ$, identify $(u,v)\mapsto(u+2,v)$ and the glide reflection $(u,v)\mapsto(-u-v,v+2)$, then give every triangular face the same spherical octant metric.

`ARGUED` Each of the four vertices has one cyclic link with six right corners and defect $-\pi$. Refining each face into $64$ cells in the inherited metric preserves these defects. Parallel transport around a shrinking loop enclosing just one of these vertices approaches a half-turn of a directed tangent. An unoriented tangent line reads this limiting rotation as the identity. A positive Gram determinant for an independent triple inside a face is compatible with a negative defect at a vertex. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400027640)

<a id="mirror-arc-qomega-klein-three-axis-cover"></a>

**Does the cyclic permutation of three axes in one octant extend across the Klein seam?** `MODEL` For the [Klein gluing with four six-corner vertices](#mirror-arc-qomega-klein-eight-octant-curvature) the glide has linear part $J(u,v)=(-u-v,v)$ in triangular lattice coordinates. The deck transformations have just two linear parts, $I,J$. A rotation cycling the vertices of a fixed face has linear part $R(u,v)=(-u-v,u)$ or $R^{-1}$.

`ARGUED` The images of its three corners determine the adjacent faces and thus its lift across the tiling. Descent requires conjugation to preserve the deck group. But $RJR^{-1}(u,v)=(v,u)$ lies outside the two allowed linear parts. Tracking the three unoriented lattice edge directions through the glide fixes the horizontal class and exchanges the other two. This is a reading of combinatorial edge labels.

What is the smallest connected finite cover on which the face cycle acts? Any remaining glide gives the same obstruction. The orientation double cover has translation lattice $L=2\mathbb Z\times4\mathbb Z$. If $L'\subseteq L$ is stable under $R$, every $(u,v)\in L'$ has $v$ divisible by four. After one rotation its second coordinate is $u$, which must also be divisible by four. Hence $L'\subseteq4\mathbb Z^2$. Equality works because the affine rotation $z\mapsto Rz+(1,0)$ cycles the three standard triangle vertices. This lattice has index two in the orientation cover’s translation lattice. The least cover degree is therefore four, giving $32$ spherical triangles. The minimum concerns this gluing and actions preserving its faces. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400112884)

<a id="mirror-arc-qomega-clifford-klein-descent"></a>

**Which bilateral rotors can act on the same Klein waist?** `MODEL` Write a unit quaternion as $q=z+w j$ and take the Clifford torus $|z|=|w|$.

`ARGUED` Right multiplication by $j$ sends $(z,w)$ to $(-w,z)$ and squares to the antipodal map. It acts freely and interchanges the two circle coordinates on the torus. The quotient by $\langle j\rangle$ contains an embedded flat Klein waist whose orientation double cover is the projective torus in $\mathbb{RP}^3$. This order-four identification specifies the extra throat operation. A §38.18 gate $q\mapsto a q\bar b$ acts on the right quotient $S^3/D$ precisely when $bD\bar b=D$.

`CERT` All eight right rotors send the $j$ axis to $i$ or $k$, so all 64 one-step gates change the fixed throat axis. All 64 remain distinguishable on the ambient projective double cover.

`MODEL` Enlarge the right deck group to $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$ and every gate descends to the same three-dimensional quotient.

`CERT` The eight right rotors occupy just two cosets, giving 16 distinct ambient maps with four addresses apiece.

`ARGUED` The image of the original torus is still an embedded Klein bottle, and a gate may carry it to a different waist. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402751414)

<a id="mirror-arc-qomega-rational-cone-polygon"></a>

**Can finitely many rational states detect the seam?** `MODEL` In the [gluing with four six-corner vertices](#mirror-arc-qomega-klein-eight-octant-curvature), mark each edge leaving a vertex at the same radius with $\cos r=24/25$ and $\sin r=7/25$. Join consecutive marks by shorter great-circle arcs. The same construction using four right sectors at a regular interior point gives a quadrilateral, while the seam vertex gives a hexagon.

`ARGUED` Every edge has endpoint dot product $(24/25)^2$, so the hexagon and quadrilateral completion times at common arc speed are in the ratio $3:2$. The area $\omega$ of each wedge triangle satisfies $\tan(\omega/2)=(1-\cos r)/(1+\cos r)=1/49$, giving tangent rotation phase $z=(1200+49i)/1201$. Quadrilateral transport is $z^4$. Including the seam defect of minus half a turn gives hexagon transport $-z^6$. Their relative transport is $-z^2=(-1437599-117600i)/1442401$. If the final tangent is read as an unoriented line, the square of the relative phase still differs from $1$.

`CERT` Applying rational rotation matrices along the edges and identifying the final chart with the initial one independently reproduces this value. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400027640)

<a id="mirror-arc-qomega-klein-clock-cone"></a>

**Can an observer with an unoriented tangent line still detect the seam at finite radius?** `MODEL` In the [eight-octant gluing](#mirror-arc-qomega-klein-eight-octant-curvature) take a circle of geodesic radius $r$ inside the cone chart where $q$ right corners meet. Choose a local orientation of the disk and traverse its positively oriented boundary. Set $k=q/4$. Let $\ell,a,h$ denote the circumference, enclosed regular curvature integral and oriented transport angle, each divided by $2\pi$.

`ARGUED` The angular range is $2\pi k$, giving $\ell=k\sin r$ and $a=k(1-\cos r)$. Adding the defect $1-k$ selects the real representative $h=1-k\cos r$. If this lift is retained, $\ell^2+(1-h)^2=k^2$ recovers $q$ from two readings. The circumference also gives travel time at unit speed.

`ARGUED` Take $\cos r=24/25$ and $\sin r=7/25$. Around a regular point the readings are $(\ell,a,h)=(7/25,1/25,1/25)$, and around a vertex with six corners they are $(21/50,3/50,-11/25)$. At this common radius the seam and regular clocks take times in the ratio $3:2$. Directed tangent transport differs by $-12/25$ turn. On an unoriented line the difference modulo half a turn is still $1/50$ turn. That line difference tends to zero as the circle shrinks. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400027640)

<a id="mirror-arc-qomega-prime-cube-density-clocks"></a>

**Can eight octants share a zero-phase clock without leaving a trace in the density matrix?** `MODEL` Give the eight three-bit labels $u$ the addresses $a_u=2^{u_1}3^{u_2}5^{u_3}$ and start from their uniform coherent superposition.

`ARGUED` The book’s classical RH input [@thm-ou-ch03-imported-rh] supplies unit phases. Write $C_T(x)=N(T)^{-1}\sum_{0<\gamma\le T}\cos(\gamma\log x)$, counting positive ordinates with multiplicity.

`MODEL` A shared clock draws two independent uniform signed ordinates $\gamma,\gamma'$ from the conjugate pairs and multiplies amplitude $u$ by $a_u^{i(\gamma-\gamma')}$. Independent clocks draw a fresh pair for each prime axis.

`ARGUED` After averaging, both matrices have eight diagonal entries equal to $1/8$. There are respectively $24,24,8$ ordered off-diagonal entries between labels differing in one, two or three bits. All one-bit entries agree. For multiple changed bits the shared retention is $C_T(a_u/a_v)^2$, while the independent retention is the product of $C_T(p)^2$ over the changed bits. Only prime powers contribute a leading term in the fixed-base Landau formula. Neither a multiple-bit address ratio nor its reciprocal can be an integer prime power. For both channels the excess purity $\operatorname{Tr}(\rho_T^2)-1/8$ multiplied by $(N(T)/T)^4$ therefore tends to $\frac18\sum_{p\in\{2,3,5\}}(\log p/(2\pi\sqrt p))^4$.

`MODEL` Preparing an equal superposition of just the labels $000,110$ and testing return to that state distinguishes the channels.

`NUM` The calculated probabilities from the first hundred thousand zeros are approximately $0.500000000131$ and $0.50000975946$.

`CERT` The interval calculation for this same finite table separates the two probabilities. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400031705)

<a id="mirror-arc-qomega-joint-seam-zero-detector"></a>

**How well can a single final state identify the seam under a prime clock?** `MODEL` Write the directed tangent transport of the [rational polygon](#mirror-arc-qomega-rational-cone-polygon) as the phase of one coherent arm of the [eight-slot density matrix](#mirror-arc-qomega-prime-cube-density-clocks), with the other arm as reference. Use equal amplitudes at addresses $000,110$ and equal prior probabilities for the regular quadrilateral and the seam hexagon. Withhold edge count and travel time.

`ARGUED` The final states differ only in the phase of their off-diagonal entry of magnitude $r/2$. Their phases are $U_4=z^4$ and $U_6=-z^6$, with $z=(1200+49i)/1201$. The difference matrix has eigenvalues $\pm r|U_4-U_6|/2$. Measuring its positive and negative eigenspaces gives optimal single-run identification probability $1/2+r|1+z^2|/4=1/2+600r/1201$. A shared zero clock gives $r=C_T(6)^2$ and independent prime draws give $r=C_T(2)^2C_T(3)^2$. The frozen classical Riemann hypothesis theorem [@thm-ou-ch03-imported-rh] places every nontrivial zero on the critical line. The fixed-base Landau formula then shows that the shared advantage over chance is $O(T^{-2})$. The independent advantage times $(N(T)/T)^4$ tends to the positive constant $600(\log 2\,\log 3)^2/(1201\cdot6(2\pi)^4)$.

`NUM` The calculated identification probabilities for the first hundred thousand zeros are approximately $0.500000000131$ and $0.50000975134$, respectively. Writing tangent transport as an address phase is the coupling specified in this experiment. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400222711)

- <a id="mirror-arc-qomega-optimal-prime-launch-qubit"></a> [What coherence advantage survives even if the departure memory is reoptimized for the prime clock?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-optimal-prime-launch-qubit) · [Prime-phase receivers and address filters](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-optimal-prime-launch-qubit) <details><summary>Individual studies</summary><a id="mirror-arc-qomega-exact-prime-launch-qubit"></a> [Can the optimal launch memory be written exactly under strong dephasing?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-exact-prime-launch-qubit) · <a id="mirror-arc-qomega-prime-path-phase-bit"></a> [Which bit of a zero phase matters to the octant parity detector?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-prime-path-phase-bit) · <a id="mirror-arc-qomega-matched-filter-prime-bias"></a> [The internal reference filter has nonnegative intensity at every phase. On which side of the circle average does zero sampling place it?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-matched-filter-prime-bias)</details>

<a id="mirror-arc-qomega-rh-shared-orientation"></a>

**How far does a single prime phase survive refinement?** Sample a positive zero ordinate $0<\gamma\le T$ uniformly with multiplicity and set $z=\cos(\gamma\log p)$. Assign probability $(1+z)/2$ to positive spin transport on each face. This coupling specifies the experiment. The [classical RH input](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the [Landau formula in Appendix C.1](appendix-c.md) give the average of each fixed prime-power harmonic. Carry one equatorial spin successively through faces of areas $A_f$ and write $F(z)=\prod_f(\cos A_f+i z\sin A_f)$. If a single zero drives conditionally independent orientations on all faces, the coherence is $\mathbb EF(z)$. Fresh independent draws of the zero and orientation on each face give $F(\mathbb Ez)$. Both preparations have the same one-face orientation distribution. In the equal-prior route experiment the optimal final readout has success probability $1/2+|1-c|/4$ for coherence $c$. With the first 100,000 positive ordinates, $p=2$, and the actual 64 leaves, these two probabilities are $0.630127$ and $0.523395$. As the prime phase becomes equidistributed and the maximum leaf area vanishes with total area $\pi/2$, the respective coherences tend to $J_0(\pi/2)$ and $1$. The corresponding success probabilities tend to $0.631999696$ and $1/2$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402669875)

<a id="mirror-arc-qomega-native-prime-probe"></a>

**How does a prime input change the one- and two-beat return probabilities?** `MODEL` Use the fixed bijection $b=\pi(a)$ and the common positive-real-part rotor-lift convention of the [one- and two-beat experiment](#mirror-arc-qomega-native-second-cut). Prepare a pure probe with populations $p_a=(1+\lambda a_1)/8$. After one or two coherent uses of the same controlled gate, project the system back onto its own prepared ray. Set $D=\sum p_a(a-b)$ and $C=\sum p_a(a\times b)$. `ARGUED` The return difference is $\Delta=P_1-P_2=-D\cdot C/4$. At uniform weight $D=0$, so each matching has $\Delta=\lambda(A+B\lambda)$. At $\lambda=\pm1$ the absolute probability difference is at most one. It follows that $|\Delta|\le|\lambda|$ throughout the interval. The matching $(x,y,z)\mapsto(-x,-z,y)$ attains the bound everywhere, with returns $(1-\lambda)^2/4,(1+\lambda)^2/4$. The book's [classical Riemann hypothesis theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) places all nontrivial zeros on the critical line. For a fixed prime $p$ take $\lambda=\lambda_p(T)=N(T)^{-1}\sum_{0<\gamma\le T}\cos(\gamma\log p)$, where $N(T)>0$ counts the selected zeros with multiplicity. As $T\to\infty$ with $p$ fixed, the [fixed-frequency Landau formula](appendix-c.md) gives the signed mean asymptotic to $-(\log p)/(\sqrt p\log T)$. The optimal absolute contrast is its magnitude. `MODEL` This experiment allows real preparation amplitudes. `NUM` On the first 100,000 positive ordinates, the optimal contrasts at $p=2$ and $p=13$ are approximately $0.058418$ and $0.084813$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403716103)

<a id="mirror-arc-qomega-frame-prime-squares"></a>

**Does the first prime term see how a closed frame rotated?** Take $t_k=\operatorname{Tr}K^k=6/2^k+12/8^k$ and $r_k=\operatorname{Tr}P^k=1+2/4^k$ from the [closed-route average](#mirror-arc-qomega-closed-transport-spectrum). Define an arithmetic observation by assigning the same local factor $\det(I-p^{-s}K)^{-1}$ to every prime $p$. Their product on $\Re s>1$ defines $F_K$, and likewise $F_P$ for endpoint transfer. Comparing the three tangent components with three endpoint readings gives the trace-weight difference $d_k=t_k-3r_k=(6\,2^{-k}-3)r_k$ at each $p^k$. Thus $d_1=0$, $d_2=-27/16$, and every later weight is strictly negative. Put $\Delta\Psi(X)=\sum_{p^k\le X}d_k\log p$. The [classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) supplies the argument `hRH` to the [frozen Schoenfeld estimate](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le) cited in Chapter 15. For real $y\ge5000$ it gives $|\psi(y)-y|\le(7/8)\sqrt y\log^2 y$. `ARGUED` Write $\theta(y)=\sum_{p\le y}\log p$. Subtract the prime powers with exponents $j\ge2$ from $\psi(y)$. Each exponent contributes at most $y^{1/j}\log y$ and there are at most $\log_2 y$ exponents, giving $\theta(y)=y+O(\sqrt y\log^2y)$. At $y=\sqrt X$ the squares contribute $-(27/16)\theta(\sqrt X)$ with error $O(X^{1/4}\log^2 X)$. The weights $d_k$ are uniformly bounded. Starting the same count at $k=3$ gives a tail of order $O(X^{1/3}\log^2 X)$, hence $\Delta\Psi(X)=-(27/16)\sqrt X+O(X^{1/3}\log^2 X)$. [Chapter 15 derivation](https://github.com/the-omega-institute/trureturing-books/blob/930e7c6b17b0fec7e57ce785a171b6decef2dbad/books/omega-unification/en/ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#L47)

One can check the cancellation at the zeros. Since $t_1=9/2$ and $t_2=27/16$, expanding the Euler-product logarithms gives

$$F_K^{32}=\zeta(s)^{144}\zeta(2s)^{-45}E_K(s),\qquad (F_K/F_P^3)^{32}=\zeta(2s)^{-27}E_\Delta(s).$$

Both remainder logarithms start at $p^{-3s}$ with bounded coefficients, so $E_K,E_\Delta$ are holomorphic and nonvanishing on $\Re s>1/3$. The frozen classical theorem puts the nontrivial zeros of $\zeta(2s)$ at real part $1/4$, so it is nonzero wherever finite on $\Re s>1/3$. Each nonreal classical zero of multiplicity $m$ thus has multiplicity $144m$ in the first continuation and cancels from the second. Since $\zeta(1/2)\ne0$, the simple pole of $\zeta(2s)$ at $s=1/2$ leaves a real zero of order $45$ in $F_K^{32}$ and of order $27$ in $(F_K/F_P^3)^{32}$. Using the same local transport operator at each prime is the chosen definition of this comparison. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404367955)

<a id="mirror-arc-qomega-prime-cube-frame"></a>

**Can a frame observation vanish on both primes and their squares?** Use the preceding correspondence between gate lengths and prime powers. Let $P,K,Q$ transfer endpoint mass, spatial tangent vectors, and five-dimensional real symmetric traceless polarization tensors respectively. A closed rotation acts on the tensor by $X\mapsto R X R^\top$. Set $h_k=\operatorname{Tr}Q^k-\operatorname{Tr}K^k-2\operatorname{Tr}P^k$. On each closed route of rotation angle $\phi$, the difference of the three characters is $(1+2\cos\phi+2\cos2\phi)-(1+2\cos\phi)-2=-4\sin^2\phi$. A one- or two-beat return gives only the identity or a half-turn, so $h_1=h_2=0$. Three beats admit quarter-turns. Appending a stationary gate at the starting ray gives $h_k<0$ for every $k\ge3$.

On a three-beat closed route with $z=\operatorname{tr}R$, the difference equals $(z+1)(z-3)$. Sum this using the [one-gate versus two-gate frame census](#mirror-arc-qomega-full-frame), reversing the direct gate to close the third edge. The $22528$ returns at a fixed starting ray are counted with factor $12/64^3$ to include all twelve initial rays and the gate weights. This gives $h_3=-157/192$. The [classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) supplies `hRH` to the [frozen Schoenfeld estimate](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le) cited in Chapter 15. For $y\ge5000$ it gives $|\psi(y)-y|\le(7/8)\sqrt y\log^2 y$. `ARGUED` Subtract the powers with exponents $j\ge2$ from $\psi(y)$. Their total is $O(\sqrt y\log^2y)$, so $\theta(y)=\sum_{p\le y}\log p=y+O(\sqrt y\log^2y)$. Take $y=X^{1/3}$. The cubes contribute $h_3\theta(X^{1/3})$ with error $O(X^{1/6}\log^2 X)$. The weights $h_k$ are uniformly bounded. Summing from $k=4$ with an upper bound of $X^{1/k}\log X$ per exponent gives a tail of order $O(X^{1/4}\log^2 X)$. Consequently $\sum_{p^k\le X}h_k\log p=-(157/192)X^{1/3}+O(X^{1/4}\log^2 X)$. The coefficient gets its sign from the geometry of the closed routes. [Chapter 15 derivation](https://github.com/the-omega-institute/trureturing-books/blob/930e7c6b17b0fec7e57ce785a171b6decef2dbad/books/omega-unification/en/ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#L47) [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404542689)

<a id="mirror-arc-qomega-prime-route-cancellation"></a>

**Can a terminal direction cancel the main term for a chosen prime?** `MODEL` Take the [two equal-speed three-segment routes](#mirror-arc-qomega-inside-equal-clock), encoding their terminal tangents as pure states $\rho_1,\rho_2$. Fix a design prime $p$ and a test prime $q$. Draw a positive nontrivial zero ordinate $\gamma\le T$ uniformly with multiplicity. Put $\theta=\gamma\log q$ and $f_p=(\cos2\theta-p\cos4\theta)/(1+p)$. One preparation selects route one with probability $(1+f_p)/2$. The other interchanges the two routes. The preparations have equal priors, the zero label is hidden, and the segment clocks coincide.

`ARGUED` Write $L=\mathbb E f_p$. The two terminal mean density operators differ by $L(\rho_1-\rho_2)$, and the trace distance of the two pure states is $D=2184/7225$. The optimal single-shot success is $(1+D|L|)/2$. The [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the [sharp-cutoff Landau sum](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) give

$$
L=-\frac{T\log q}{2\pi N(T)(1+p)}
\left(\frac1q-\frac{p}{q^2}\right)
+O_{p,q}\!\left(\frac{\log^2(3T)}{N(T)}\right).
$$

Both $q^2$ and $q^4$ have von Mangoldt weight $\log q$. Their critical-line square-root factors are $q$ and $q^2$. At $q=p$ the entire $T/N(T)$ main term cancels. At fixed $q\ne p$ the signed reading eventually has the sign of $p-q$ and size of order $1/\log T$. `NUM` For the first 100000 positive ordinates, $p=3$ gives $L\approx0.005154709,-0.000021035,-0.003949604$ at $q=2,3,5$ respectively. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406212852)

<a id="mirror-arc-qomega-octant-prime-clock"></a>

**Which interpolation preserves the initial direction when a prime clock samples whole circuits?** `MODEL` For the [two octant interpolations](#mirror-arc-qomega-octant-arc-interpolations), fix a prime $p$. Draw a nontrivial zero ordinate $0<\gamma\le T$ uniformly with multiplicity and write $x=\gamma\log p/(2\pi)$. Run each comparison for $4\lfloor x\rfloor$ circuits. Launch a unit vector tangent to their common two-sphere at the starting point and measure the squared projection onto its initial line. The short-arc octant always reads $1$. The latitude reads $\cos^2(2\pi\beta\lfloor x\rfloor)$ with $\beta=4(1-1/\sqrt3)$.

`ARGUED` The [book's frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the [sharp-cutoff Landau sum](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) give $\mathbb E e^{is\gamma}\to0$ for each fixed $s\ne0$. For each nonzero integer pair $(h,k)$ the frequency $(h+k\beta)\log p$ is nonzero. The Weyl criterion gives equidistribution of $(\{x\},\{\beta x\})$ on the two-torus. At fixed first coordinate $u$, translating the second coordinate $v$ to $v-\beta u\bmod1$ preserves uniform measure. The fractional-part seam has area zero, so $\beta\lfloor x\rfloor\bmod1$ is equidistributed and the mean squared projection on the latitude tends to $1/2$. `NUM` The first 100000 tabulated positive ordinates give $0.500051118$ for $p=2$ and $0.500067575$ for $p=13$. The specified clock supplies the link between arithmetic zeros and the direction read from the cell. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405650463)

## Rational spin holonomy and the transport field

<a id="mirror-arc-qomega-rational-spin-holonomy"></a>

**Which of the 64 short-arc boundary transports admit a single rational projective quaternion?** `MODEL / ARGUED` Use the round metric of the [central cell](#mirror-arc-qomega-central-throat-berry). Follow the oriented boundary $a\to b\to c\to a$ of each triangle in the §30.11 integer edge-sum grid, using the minimal rotation from the starting ray to the terminal ray along each short great-circle edge. The product fixes the direction of $a$ and compares a direct edge with a two-edge detour having the same endpoints. Every pairwise dot product in a depth-three cell is positive. Write $A=a\cdot a,B=b\cdot b,C=c\cdot c$, $u=a\cdot b,v=b\cdot c,w=c\cdot a$, and $\delta=\det[a,b,c]$. The signed solid-angle half-angle formula gives the scalar and vector parts of the projective boundary quaternion as

$$
q=[A\sqrt{BC}+u\sqrt{AC}+vA+w\sqrt{AB}\,:\,\delta a].
$$

The vector part is rational and nonzero. The projective ray therefore admits a rational representative precisely when the scalar part is rational. Extract the square factors from the three radicals. Square roots of distinct positive squarefree integers are linearly independent over the rationals, and like terms have positive coefficients here. Thus $q$ has a rational representative precisely when $AB,BC,CA$ are all perfect squares, or equivalently when the squared vertex norms share their squarefree part. This criterion uses positive pairwise dot products and nondegeneracy.

::: {.theorem #thm-ou-octant-shortest-oriented-edge-spin title="The minimum rotation angle along an oriented edge" lean="D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.shortestSpin_spec"}
Let $p,q\in\mathbb R^3$ be nonzero with $p\cdot q\ge0$, and let $u=p/\|p\|,\ v=q/\|q\|$. View vectors as pure quaternions. The oriented short-arc rotor $r$ has squared norm one and positive real part. It satisfies $r u\bar r=v$ and $\operatorname{Im}r=k(u\times v)$ for some $k>0$. Its principal angle $2\arccos|\operatorname{Re}r|=\arccos(u\cdot v)$ is minimal among unit quaternions carrying $u$ to $v$ by conjugation.
:::

::: proof
Normalize $(1+u\cdot v,u\times v)$ by its positive norm. Quaternion conjugation then gives $v$. For any unit rotor $s$ carrying the same directions, expanding conjugation gives $2(\operatorname{Re}s)^2-1\le u\cdot v$. The normalized rotor attains the resulting lower bound on the principal angle. The full proof is checked by the Lean kernel.
:::

Enumerating all $4^3$ edge-sum addresses and applying the integer square test leaves exactly the three-times-central cell. Its three squared norms are $22$, all three pairwise products are $21$, $\delta=8$, and $a=(2,3,3)$. Its primitive representative is $q=[935:8:12:12]$. Multiplying the integer quaternions $(22+p\cdot r,p\times r)$ for the three equal-norm edges $p\to r$, with later factors on the left, yields the same result. The three-times-$e_1$ corner gives $[19+6\sqrt{10}:1:0:0]$, exhibiting the required quadratic extension there. Thus all 64 cells have integer addresses and exactly one has a round boundary rotation stored exactly by a single rational projective quaternion. Projectivization identifies opposite lifts. A signed spinor comparison also requires a lift along the path.

<a id="mirror-arc-qomega-rational-octant-hexagon"></a>

**Can inserting rational observations change the returning frame?** `MODEL / ARGUED` On the [native octant route](#mirror-arc-qomega-octant-arc-interpolations), take the half-pulse matrix $J=(2I+2H-H^2)/3$. On the fixed plane $J=I$. On the rotating plane $H^2+H+I=0$, so $J=I+H$ is the positive sixth turn and satisfies $J^2=H$. Insert a half-pulse point between each pair of original ticks, joining consecutive points by shortest great-circle arcs. On $1\to-j\to k\to1$ the inserted signed quaternions, in order, are $(2-2j-k)/3,(-1-2j+2k)/3,(2+j+2k)/3$.

`CERT` All six adjacent inner products are $2/3$. Apply the edge transport $t\mapsto t-(t\cdot(x+y))(x+y)/(1+x\cdot y)$ successively along the six edges $x\to y$. The closed product fixes $i$ and has matrix $\frac1{15625}\bigl(\begin{smallmatrix}-11753&10296\\-10296&-11753\end{smallmatrix}\bigr)$ in the ordered basis $(j,k)$. Its planar trace is rational and nonintegral. A finite-order rotation has algebraic-integer trace, so the frame never returns after a positive integer number of circuits. The original octant restores it after four.

`ARGUED` For this ambient rotation the principal constant-angular-speed $m$-th subpulse is a rational matrix exactly when $m=1,2$. The rotating plane is defined over the rationals, and the rational commutant of the restriction of $H$ is $\mathbb Q[H]\cong\mathbb Q(\sqrt{-3})$. The principal subpulse has a primitive $3m$-th root of unity as eigenvalue, and the roots of unity in this field have orders $1,2,3,6$. This restriction applies to equal-angle subpulses of one rotation. Integer vertex addition in a rational triangular mesh uses a different subdivision rule. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405707639)

<a id="mirror-arc-qomega-internal-octant-hexagon"></a>

**Can the six-edge route be distinguished while staying inside the closed octant?** `MODEL / CERT` In the ordered octant coordinates $(1,-j,k)$ take componentwise absolute values of the three inserted points of the [half-pulse hexagon](#mirror-arc-qomega-rational-octant-hexagon). They become $(2,2,1)/3,(1,2,2)/3,(2,1,2)/3$. The original ticks are still the three coordinate axes. Join successive points by shortest great-circle arcs. Normalized convex combinations of each pair of nonnegative endpoints trace the arc inside the closed octant. All six adjacent inner products remain $2/3$. Successive round tangent transports fix $i$ around the inward route and, in the quaternion basis $(j,k)$, send $j$ to $(11753j-10296k)/15625$ and $k$ to $(10296j+11753k)/15625$.

`ARGUED` The planar trace $23506/15625$ is rational and nonintegral, so the inward hexagon has infinite-order rotation. An observer can stay inside the cell and distinguish it from the short-edge triangle by the frame after four circuits. The inward and outward hexagons have the same original tick positions and the same individual edge lengths. Their oriented turns $t,t'$ satisfy $t'\equiv\pi-t\pmod{2\pi}$ by the displayed matrices. Starting on $j$ and reading only its squared return projection therefore gives $\cos^2(nt')=\cos^2(nt)$ at every integer circuit count $n$. Reading the oriented frame distinguishes more paths than this single squared projection. [Derivation and replay](https://github.com/the-omega-institute/trureturing-requests/issues/1427#issuecomment-7406032675)

<a id="mirror-arc-qomega-hexagon-prime-height"></a>

**How many digits does an exact frame require when every pulse is rational?** `ARGUED` On the $(j,k)$ plane of the [half-pulse hexagon](#mirror-arc-qomega-rational-octant-hexagon), each circuit multiplies the initial direction $(1,0)$ by $z=(-11753-10296\mathrm i)/5^6$. Write $z^n=(A_n+B_n\mathrm i)/5^{6n}$. Since $3^2=-1\bmod5$, setting $\mathrm i\mapsto3$ gives a ring homomorphism from the Gaussian integers to $\mathbb F_5$. The numerator maps to $4$, and its $n$-th power maps to $4^n\ne0$. At least one of $A_n,B_n$ is therefore indivisible by $5$. The reduced common denominator is exactly $5^{6n}$.

Norm preservation gives $A_n^2+B_n^2=5^{12n}$. Any common prime factor would have to be $5$, already excluded. Thus $[A_n:B_n]$ is a primitive projective representative, and its larger absolute coordinate is at least $5^{6n}/\sqrt2$. The two primitive integral lifts of the line are exactly $\pm(A_n,B_n)$, with the oriented sign fixed by $z^n$. Its projective height is $H_n=\max(|A_n|,|B_n|)=5^{6n}\max(|\cos(n\arg z)|,|\sin(n\arg z)|)$, where $A_n+\mathrm i B_n=(-11753-10296\mathrm i)^n$. Each finite number of circuits has a finite exact reading. Storing the primitive coordinates explicitly costs at least linearly many bits in the circuit count. A program that stores the count and the recurrence can recompute the coordinates on demand. [Derivation and replay](https://github.com/the-omega-institute/trureturing-requests/issues/1427)

<a id="mirror-arc-qomega-six-prime-transport-field"></a>

**Can six prime registers store the boundary transports of all 64 subcells exactly?** Let $H_t=r_{ca}(r_{bc}r_{ab})$ be the ordered product of the unit rotors on the three [oriented short arcs](#mirror-arc-qomega-rational-spin-holonomy) of face $t=(a,b,c)$. A nonzero real quaternion has a projective representative over $F$ when a common nonzero real factor puts all four coordinates in $F$.

::: {.theorem #thm-ou-octant-shortest-boundary-field-histogram title="Least projective coefficient fields of the faces and their degree distribution" lean="D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.frame_shortestBoundary_field_histogram"}
In the depth-three integer edge-sum subdivision, let $A,B,C$ be the squared vertex norms of a face $t$ and set $K_t=\mathbb Q(\sqrt{AB},\sqrt{BC},\sqrt{CA})$. For every intermediate field $\mathbb Q\subseteq F\subseteq\mathbb R$, $H_t$ has a projective representative over $F$ exactly when $K_t\subseteq F$. The frame has $64$ faces. The counts at degrees $[K_t:\mathbb Q]=1,2,4$ are $1,21,42$, respectively.
:::

::: proof
Each unnormalized edge quaternion is a positive multiple of its unit rotor. Fix a nonzero rational imaginary coordinate in the projective product. Its scalar is a rational term plus three radical terms with positive coefficients. Any sign automorphism that changes one or more of the radicals strictly decreases that scalar, so it generates $K_t$. The three pairwise norm products multiply to a square. Evaluating their square classes over the actual mesh gives the degree counts. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-octant-common-shortest-boundary-field title="The least common projective field of the frame" lean="D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.frame_common_shortestBoundary_field"}
Let $E=\mathbb Q(\sqrt2,\sqrt3,\sqrt5,\sqrt7,\sqrt{11},\sqrt{13})$. For every intermediate field $\mathbb Q\subseteq F\subseteq\mathbb R$, every face product $H_t$ has a projective representative over $F$ exactly when $E\subseteq F$. Moreover $[E:\mathbb Q]=64$.
:::

::: proof
Start at $e_1$, of squared norm one. Along an incident edge, dividing $\sqrt{AB}$ by the known $\sqrt A$ recovers $\sqrt B$. The mesh is connected, and its distinct squared vertex norms are $1,2,5,6,10,13,14,18,21,22$. The entries $2,5,13$ and the quotients $6/2,14/2,22/2$ recover all six prime roots. Conversely these roots generate all vertex lengths. Independence of the six prime square classes gives degree $2^6$. The full proof is checked by the Lean kernel.
:::

This gives the six prime registers an exact arithmetic interpretation. Address a basis element $b_S=\prod_{p\in S}\sqrt p$ by a subset of the six primes and store the $64$ rational coefficients. Multiplication uses $b_Sb_T=(\prod_{p\in S\cap T}p)b_{S\triangle T}$. Splitting an address into two groups of three bits arranges the coefficients in eight rows and eight columns. Under ordinary matrix multiplication, a unital embedding $E\hookrightarrow M_d(\mathbb Q)$ would make $\mathbb Q^d$ a vector space over $E$, so $64\mid d$. Multiplication of $E$ on itself attains $d=64$. This gives an algebraic test for the proposed correspondence to the prototile's eight-slot density operator. The degree calculation concerns projective rotation coefficients. Normalizing a signed unit spinor has separate square-root requirements.

- <a id="mirror-arc-qomega-bell-return-field"></a> [How much of the shortest-arc field survives one Bell-return reading?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bell-return-field) · [Bell returns and successive observations](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bell-return-field) <details><summary>Individual studies</summary><a id="mirror-arc-qomega-bell-field-twelve-faces"></a> [Which lost faces shrink the field of the mean return probability?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bell-field-twelve-faces) · <a id="mirror-arc-qomega-bell-composed-monitoring"></a> [When should a detector read a spin that traverses all 64 faces?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bell-composed-monitoring) · <a id="mirror-arc-qomega-blind-cut-inverse"></a> [Can terminal readings identify both the positions and the strengths of the cuts?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-blind-cut-inverse) · <a id="mirror-arc-qomega-partial-bell-order"></a> [Can a detector read the order of three loops about a common axis?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-partial-bell-order) · <a id="mirror-arc-qomega-hidden-station-order"></a> [What if the observer also forgets the order of the stations?](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-hidden-station-order)</details>

<a id="mirror-arc-qomega-bilateral-register"></a>

**How can the six prime generators act exactly on one eight-by-eight table?** `MODEL / ARGUED` In the subset basis of the [common coefficient field](#mirror-arc-qomega-six-prime-transport-field), assign the address bits for $2,3,5$ to rows and those for $7,11,13$ to columns. For the bit associated with $p$, let $B_p$ take $e_j$ to the bit-flipped $e_{j'}$ when that bit is zero and to $p e_{j'}$ when it is one. Thus $B_p^2=pI$. On a rational coefficient table $X$, multiplication by $\sqrt p$ acts as $X\mapsto B_pX$ for a row bit and as $X\mapsto XB_p^\top$ for a column bit. The six maps commute and their subset products take the unit address to every basis element. These bilateral maps realize faithful regular multiplication on the $64$-dimensional coefficient space.

An observer retaining only the eight row slots can take the marginal $\rho_L(X)=XX^\top/\operatorname{Tr}(XX^\top)$ for $X\ne0$. Compare $X=I$ to $X'=U$, where $U$ swaps each adjacent pair of columns. Both initially give $I/8$. After the right-side $\sqrt7$ update, $B_7^\top B_7$ has alternating diagonal entries $1,49$ on zero-based addresses. The total trace is $200$. The total probability of even rows is $1/50$ in the first preparation and $49/50$ in the second. The initial row marginal therefore cannot determine the subsequent row distribution under this same update. A quantum-filter realization can use the contraction $B_7/7$ and condition on success. Both preparations have success probability $25/49$. Predictions for the full measurement also require the other outcome.

<a id="mirror-arc-qomega-frozen-nonsquare-edge"></a>

The [projective spin calculation](#mirror-arc-qomega-rational-spin-holonomy) uses the product $\|u\|^2\|v\|^2$ at adjacent integer vertices. On the octant grid produced by three edge-sum subdivisions, the following frozen result identifies an obstruction with an explicit address.

::: {.theorem #thm-ou-octant-depth-three-not-all-square title="A nonsquare product of squared norms in the depth-three octant grid" lean="D5/S3/Geometry/UnitQuaternions/OctantEdgeSumFrame.result"}
Start from the ordered triangle $(e_1,e_2,e_3)$ and apply the following split three times. For $(a,b,c)$ take the unreduced integer sums $U=a+b,V=b+c,W=c+a$. Its ordered children are $(a,U,W),(U,b,V),(W,V,c),(U,V,W)$. In each child follow the edges from the first vertex to the second, the second to the third, and the third back to the first. Some resulting triangle has an edge for which the product of the squared endpoint norms is not a square in the natural numbers.
:::

::: proof
At each level choose the first child $(a,b,c)\mapsto(a,a+b,c+a)$. The third-level vertices are $(1,0,0),(3,1,0),(3,0,1)$. The edge $(1,0,0)\to(3,1,0)$ has squared endpoint norms $1$ and $10$. Since $3^2<10<4^2$, the product is not a square in the natural numbers. The full proof is checked by the Lean kernel.
:::

The square root for this edge introduces $\sqrt{10}$. This tests the normalization factor on one edge. The minimal coefficient field of the entire spin loop also depends on the Hamilton product of the three oriented edge factors and on projective scaling.
