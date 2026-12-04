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

<a id="mirror-arc-qomega-six-block-records"></a>

**How many final register readings do 64 six-block paths produce?** `MODEL / ARGUED` Use the observer register of the [two-block order experiment](#mirror-arc-qomega-native-cut-order-bracket). Apply $F(p,q)=(q,p+q)$ after each block. The final update is common and invertible. On projective coordinates, blocks $A,B$ together with the update act by $FJ,F$, respectively. Since $JFJ^{-1}=-F^{-1}$, each word of length $n\ge1$ acts projectively by $F^kJ^e$. Write $a_i=1$ for $A$ and $a_i=0$ for $B$. Let $s_j=\sum_{i>j}a_i\bmod2$ for $0\le j\le n$ be the suffix parities. Then $e=s_0$ and $s_n=0$. Moving the quarter turns through the successive updates gives $k=n-2m$ where $m=s_1+\cdots+s_{n-1}$. Since $a_i=s_{i-1}\mathbin{\mathrm{xor}}s_i$, each pair $(m,e)$ represents exactly $\binom{n-1}{m}$ words.

All $2n$ endpoint rays are distinct for every nonzero rational input ray. For the same $e$, equality at different exponents would give a rational eigenline of a nonzero power of $F$. Its eigenvalues have distinct absolute values, and both eigenlines have irrational slopes. For different $e$, the exponents differ by an even integer. Equality would require a real eigenline of $F^{2j}J$, whose square equals $-I$.

At $n=6$ all 64 paths have 48 native edges and signed transport $H^6$. The register has 12 rational projective endpoints. A signed representative can acquire a word-dependent overall sign. For each parity the six projective multiplicities are $1,5,10,10,5,1$. Restricting to three $A$ blocks leaves 20 paths with the same nine right turns. Now $s_0=1,s_6=0$, and the suffix string has two runs of ones and two runs of zeros. For $m=1,2,3,4$, splitting the $m+1$ ones and $6-m$ zeros into two nonempty runs each gives $m(5-m)$ choices. The four multiplicities are $4,6,6,4$. Under the uniform prior on these 20 paths, a single final reading gives optimal success $4/20$ for guessing the entire word. The 64 paths here are six-letter words. A correspondence with the bilateral gates of §38.18 would require an explicit encoding.

<a id="mirror-arc-qomega-six-native-reading-cost"></a>

**How many join updates recover the order of six blocks from a single endpoint?** `MODEL / ARGUED / CERT` In the [six-block register](#mirror-arc-qomega-six-block-records), apply $F$ a positive integer number $c_j$ of times at join $j$, for $j=1,\dots,5$. Use the same schedule for every candidate path and read the register immediately after the last block. Put $C=\sum_jc_j$ and $M=\sum_jc_js_j$, where $s_j$ is the parity of the number of $A$ blocks after join $j$. The endpoint ray is $F^{C-2M}J^{s_0}[v]$. On a nonzero rational input, two endpoint rays agree exactly when $(M,s_0)$ agrees. The five suffix bits vary independently, so recovery of all 64 words requires 32 distinct subset sums at either parity. Those integer sums lie between $0$ and $C$, forcing at least 31 updates. The schedule $(1,2,4,8,16)$ attains 31.

If exactly three blocks are $A$, all native readings give 48 edges, signed transport $H^6$, and nine right turns. The minimum cost to distinguish all 20 routes falls to 26 updates. For example, $(1,2,4,12,7)$ gives the 20 distinct scores $2,4,5,6,7,8,10,12,13,14,15,16,17,18,19,20,22,23,24,25$. For a finite check of the lower bound, subtract one from each positive weight. Cost at most 25 corresponds to five nonnegative integers summing to at most 20, giving $\binom{25}{5}=53130$ schedules. List the 20 words with three $A$ blocks in lexicographic order and compute the scores from their suffix parities. Each schedule in the bounded search has a repeated score. The Lean kernel checked the exhaustion, its relation to the twenty scores, and the witness of cost 26. This cost counts updates to the observer register. [Score list and kernel replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7396754336)

<a id="mirror-arc-qomega-six-finite-resolution"></a>

**Can a finite register still distinguish the same paths?** `MODEL / ARGUED / CERT` Use the [six-block update schedules](#mirror-arc-qomega-six-native-reading-cost) and read a primitive integer endpoint projectively modulo $m$, up to multiplication by a unit. Two endpoint readings agree exactly when $m$ divides their determinant. Indeed, complete the first vector to an integral unimodular basis. The second coordinate of the other vector in this basis is the determinant. If this coordinate vanishes modulo $m$, primitivity makes the first coordinate invertible.

For preparation $v=(p,q)$ put $d=p^2+pq-q^2$. Two words of matching $A$-count parity and seam scores $M,M'$ have determinant of magnitude $|d|f_{2|M-M'|}$, with $f_k$ the Fibonacci numbers. This follows from $\det(v,F^kv)=d f_k$ and $\det F=-1$. On $Jv$ the defect changes only in sign. Put $u=m/\gcd(m,d)$. If $u=1$, all scores of that parity coincide. Otherwise let $z(u)$ be the smallest positive index with $u\mid f_z$. Since $F^k=f_kF+f_{k-1}I$, the zero residues occur precisely when $F^k$ is scalar modulo $u$. These indices are the multiples of $z(u)$. The reading therefore retains the score modulo $z(u)/\gcd(2,z(u))$.

| Candidate paths | Updates | Smallest integer modulus | Smallest prime |
| --- | ---: | ---: | ---: |
| 20 with nine right turns | 26 | 25, seed $(3,1)$ | 53, same seed |
| All 64 | 31 | 50, seed $(0,1)$ | 67, every primitive seed |

For the 20 paths, every modulus below 25 has score period below 20. Modulo 25 the scores of $(1,2,4,12,7)$ are all distinct. Among primes below 53 only 43 has a score period of at least 20. Its period is 22, and enumerating five weights in that cyclic group forces two scores to coincide. Modulo 53 the period is 27. For all 64 paths each parity needs 32 scores, beyond the period of every modulus below 50. Modulo 50 the seed $(0,1)$ and weights $1,2,4,8,16$ give 64 different endpoints. The projective line of a prime below 67 has at most 62 points. Modulo 67 the score period is 34 and $(F^{2j}J)^2=-I$. Since $-1$ is a nonsquare there, the two parities have disjoint rays. These minima concern one final projective reading with a chosen preparation. [Periods, enumeration and witnesses](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7396970189)

<a id="mirror-arc-qomega-six-prime-preparation-cost"></a>

**How much does changing the incident direction cost when identifying the same paths?** `MODEL / ARGUED` Take the $N=20$ nine-turn paths of the [finite-modulus experiment](#mirror-arc-qomega-six-finite-resolution), with equal path probabilities and the same five join weights $(1,2,4,12,7)$. For a fixed primitive preparation $v=(p,q)$, let $b_m(v)$ count the different projective endpoints modulo $m$. Each distinct reading permits one correct guess among its words, giving optimal error $1-b_m(v)/N$. Take $v_*=(0,1)$ as reference and set $b_1=1$. For a prime $\ell$ and $h=v_\ell(|p^2+pq-q^2|)$, every $j\ge1$ satisfies

$$
b_{\ell^j}(v)=b_{\ell^{\max(0,j-h)}}(v_*).
$$

This follows from the pairwise collision criterion. All determinants for these words of the same parity carry the same defect factor. For $j\le h$ the words fall in a single class. Above those $h$ levels the entire partition reproduces the successive reference partitions.

Choose the modulus independently with weight $\Lambda(m)e^{-m/X}$, where $\Lambda$ is the von Mangoldt function. The prime number theorem and partial summation give total weight asymptotic to $X$. The nonzero integer determinant of two different rational rays has finitely many divisors, so only finitely many moduli contribute to the error numerator. The optimal error $P_v(X)$ in this sampling protocol therefore satisfies

$$
\lim_{X\to\infty}XP_v(X)=K(v)
=\frac1N\sum_\ell\log\ell\sum_{j\ge1}\bigl(N-b_{\ell^j}(v)\bigr)
=K(v_*)+\frac{N-1}{N}\log|p^2+pq-q^2|.
$$

The last equality counts $h$ additional full-collision levels at each prime, each contributing $N-1$. For example, $K(0,1)\simeq47.84723987$ and $K(3,1)\simeq50.12524038$ differ by exactly $(19/20)\log11$. All unit-defect preparations minimize the error at each modulus and hence under every nonnegative weighting of the moduli. The logarithmic term measures a loss of route information due to the incident frame. [Counts and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397086134)

<a id="mirror-arc-qomega-six-octant-cut"></a>

**Which bits survive when the observer splits a six-block path in half?** `MODEL / ARGUED` In the [six-block register](#mirror-arc-qomega-six-finite-resolution), prepare $(0,1)$ and apply $1,2,4,8,16$ updates at successive seams. Write the six chronological choices as $(x_1x_2x_3,y_1y_2y_3)$ and read the projective endpoint modulo seven. The recorded address is exactly

$$
(x_1,\ x_2,\ x_3\mathbin\oplus y_1\mathbin\oplus y_2\mathbin\oplus y_3).
$$

`CERT` Exhaust the 64 six-bit addresses for the stated seed and seam schedule. In binary order the eight three-bit readings correspond to slopes $\infty,0,2,3,6,1,5,4$. Indeed $F^8=-I\bmod7$, so the last two seams are scalar in the projective reading. The parity of the last three blocks decides whether to apply one extra quarter-turn. Evaluating the eight prefixes gives the listed slopes.

With a known prefix the eight suffixes split into two parity classes of four. With a known suffix the eight prefixes give distinct readings. Prepare an equal superposition of the eight alternatives, copy the terminal label into orthogonal records, and discard the records. Each class of size $k$ contributes one eigenvalue $k/8$. In the first cut the purity is $1/2$ and the best guessing probability is $1/4$. In the second they are $1/8$ and one. Both experiments use the same native loops and the same terminal instrument. Assigning the six chronological bits to two octant labels is a coding choice, and the readout depends on the stated seam operations. [Reproducible finite certificate](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397220615)

<a id="mirror-arc-qomega-six-prime-smoothing-crossings"></a>

**In which direction does linear normalization bias the prime-weighted observation?** `MODEL / ARGUED` Take the twenty paths of the [nine-turn experiment](#mirror-arc-qomega-six-prime-preparation-cost) with seed $(3,1)$. Give modulus $m$ weight $\Lambda(m)g(m/X)$, with $g(t)=t^4e^{-t}/24$. Write $b_m$ for the number of distinguishable classes and set

$$
 A(X)=\sum_m(1-b_m/20)\Lambda(m)g(m/X),\qquad Z(X)=\sum_m\Lambda(m)g(m/X).
$$

Distinct rational rays can collide at only finitely many moduli, so the numerator is a finite sum. The exact error probability is $A/Z$. Replacing the normalizer with its prime-number-theorem main term gives $A/X$.

`CERT` Fix these twenty paths, the seed and the smoothing kernel. At $X=70,80,90$ the exact probability minus the linear estimate is approximately $+5.87\cdot10^{-9},-2.98\cdot10^{-9},+8.50\cdot10^{-10}$, respectively. Interval arithmetic sums the prime powers and bounds the omitted terms by a positive geometric tail. All three intervals exclude zero, so the bias changes sign at least once in each of $(70,80)$ and $(80,90)$.

The geometry determines which moduli can confuse two paths. The arithmetic assigns the weights. The Mellin inversion factor for $Z(X)$ is $-\Gamma(s+4)\zeta'(s)/(24\zeta(s))$. The book's frozen [critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) locates the poles corresponding to nontrivial zeros on $\operatorname{Re}s=1/2$. The interval computation determines the signs at these three finite scales. [Exact replay and tail bound](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397309042)

<a id="mirror-arc-qomega-bilateral-hopf-cuts"></a>

**What does it matter which octant label the observer already knows?** `MODEL / ARGUED` Prepare the projective quaternion $q=[1:2:3:4]$ in the bilateral gates of *Quantum Geometry* §38.18. Each label selects one of the eight rotors $u_\sigma=(1+\sigma_1 i+\sigma_2 j+\sigma_3 k)/2$. Read the oriented Hopf vector $g n\bar g/\|g\|^2$ of $g=u_\sigma q\bar u_\tau$ along the same unit pole $n$. At $n=i$, holding the left label fixed partitions the eight right labels into four pairs. Holding the right label fixed gives eight different outputs. Prepare the eight candidates with equal amplitudes, copy distinct outputs to orthogonal environment records, and discard the records. Each class of size $k$ leaves a square block with every entry $1/8$, whose sole nonzero eigenvalue is $k/8$. The two cuts therefore give purities $1/4$ and $1/8$. Eight of the 56 ordered off-diagonal entries survive the first cut and none survive the second. Mixing the recording channel with the identity at strength $\eta$ gives linear entropies $\tfrac34\eta(2-\eta)$ and $\tfrac78\eta(2-\eta)$, respectively.

Two addresses $g,h$ give the same reading precisely when $\bar h g$ commutes with $n$. All 64 output rotors are projectively distinct at this preparation. Each pair thus contributes one exceptional pole line $\mathbb R\,\operatorname{Im}(\bar h g)$.

`CERT` For this rational preparation, reducing integer coordinates for all 2016 address pairs gives 367 exceptional pole lines. On 272 of them the instrument distinguishes 60 outputs, on 88 it distinguishes 56, and on seven it distinguishes 32. Along $(1,1,0)$ every row and every column resolves its own eight addresses, yet eight pairs remain ambiguous when both labels are hidden. Along $(1,2,0)$ all 64 addresses are distinguishable in one reading. Their minimum squared chord distance on the unit sphere is $2/375$. Coupling such records to proper time or gravity requires a separate dynamical law. [Exact replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397249297)

<a id="mirror-arc-qomega-bilateral-ray-readout"></a>

**What changes if the detector identifies opposite directions?** `MODEL / ARGUED` Keep the [bilateral preparation](#mirror-arc-qomega-bilateral-hopf-cuts) $q=[1:2:3:4]$ and read only the line $[d]$, equivalently the projector $dd^\top/(d^\top d)$. Its entries are rational whenever the probe pole has rational homogeneous coordinates. Equal records now allow a relative rotation to send the probe pole $n$ either to $n$ or to $-n$. The second case requires a half-turn about an axis perpendicular to the pole. Thus the bad set on the real projective plane of poles is the union of the previous 367 points with projective lines. Of the 2016 unordered pairs, 192 have relative half-turns about exactly 27 different axes, contributing 27 lines. Some exceptional points can lie on those lines.

Along $(1,2,0)$ the oriented detector resolved all 64 addresses. Recording the projector instead gives 32 pairs. At $(1,2,1)$ the same projector-valued instrument again resolves every address. Define integer height as the largest absolute coordinate of a primitive pole. Every height-one pole has collisions. Among all 49 pole lines of height at most two, eight already distinguish every address. The sign of a rotor disappears when it acts by conjugation. Whether a detector keeps the sign of the resulting vector is a separate, experimentally specified choice. [Integer replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397291038)

<a id="mirror-arc-qomega-bilateral-single-qubit"></a>

**How well can an observer guess the address from one qubit?** `MODEL / ARGUED` The [oriented Hopf reading](#mirror-arc-qomega-bilateral-hopf-cuts) supplies three exact coordinates. Give the observer a single pure spin-$1/2$ system encoding a uniform address and allow any quantum measurement. When either octant label is known, the optimal probability of guessing the other is $1/4$. With both labels hidden, the probability of correctly guessing the pair is $1/32$. Both values hold for every initial rotor and every unit probe pole.

Write $R_\sigma$ for the rotations of the eight octant rotors. Their diagonal entries vanish. Each off-diagonal entry is a signed half-sum of one coordinate sign and a product of two different signs. Both terms average to zero over the cube, giving $\sum_\sigma R_\sigma=0$. Averaging either free label in $R_\sigma R_q R_\tau^\top n$ therefore gives zero mean Bloch vector. For $N=8$ or $64$ candidate states, $\sum_j\rho_j=NI/2$. Any measurement $\{M_j\}$ succeeds with probability at most $\sum_j\operatorname{Tr}(M_j)/N=2/N$, since $\rho_j\le I$. The effects $M_j=2\rho_j/N$ sum to the identity and attain the bound because $\operatorname{Tr}\rho_j^2=1$. The purity of the eight-dimensional path register is the sum of squared class sizes divided by 64. Identifying the surviving matrix entries also requires the membership of each class. The resources available for guessing a label from one qubit enter through the dimension of the measured system. [Derivation and finite geometry certificate](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397346399)

<a id="mirror-arc-qomega-octant-second-copy"></a>

**At which copy do the left and right cuts become distinguishable as address-reading tasks?** `MODEL / ARGUED` Both cuts gave a one-copy guessing probability of $1/4$. Keep $q=[1:2:3:4]$ and the axial pole $i$. Prepare two identical copies with the same hidden address and allow a joint measurement. With the left octant known, the right addresses give four equally spaced equatorial directions, each used twice. The two-copy state occupies three quarter-turn character components of weights $1/4,1/2,1/4$. Averaging the measurement over those rotations fixes the diagonal of its seed effect at $1/4$ on each component. Positivity bounds the off-diagonal magnitudes by $1/4$, attained when all phases agree. Guessing the original address thus succeeds with probability $(3+2\sqrt2)/16\simeq0.364277$.

With the right octant known, the left addresses comprise two orbits of four under diagonal sign rotations. In Cartesian spin-one coordinates their representative weights are $A_i=(1-v_{i+1}^2)/2$ and $B_i=(1-v_{i+2}^2)/2$, with cyclic indices. The known address selects $v=\pm(2,-5,14)/15$ or $\pm(11,10,2)/15$. Averaging the measurement dual gives three positive variables $y_i$ minimizing $\sum_i y_i/8$ subject to $\sum_i A_i/y_i,\sum_i B_i/y_i\le1$. For $m_i=tA_i+(1-t)B_i$, Cauchy–Schwarz gives a lower bound $(\sum_i\sqrt{m_i})^2/8$. Its maximum on $0\le t\le1$ occurs in the interior in both cases. Taking $y_i=\sqrt{m_i}\sum_j\sqrt{m_j}$ there saturates both constraints by stationarity. The two known-right success probabilities are $0.3678436711$ and $0.3721259232$. The second copy is the first at which the two cuts differ in this task. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397473281)

<a id="mirror-arc-qomega-route-copy-count"></a>

**How many spins can reveal which of two octant routes reached the same point?** `MODEL / ARGUED` Follow the two paths of *Quantum Geometry* §30.10 from $e_1$ to $e_2$, directly or via $e_3$. Place a tangent probe along $e_2$ at the start and apply the shortest rotation on each arc. The direct route sends the probe to $-e_1$ and the detour sends it to $-e_3$. Encode the transported direction in $t$ identically prepared spins, then apply the same unknown uniform octant rotor. Each coordinate axis is sent uniformly to the four signed directions on the other two axes. Both routes include the outputs along $\pm e_2$ with equal weights.

Let $P_a$ project onto the span of $\lvert +a\rangle^{\otimes t},\lvert -a\rangle^{\otimes t}$. The shared terms cancel in the difference of route density matrices, leaving $\pm(P_z-P_x)/4$. Up to row and column phase, the overlap matrix between these bases is $2^{-t/2}\left(\begin{smallmatrix}1&1\\1&(-1)^t\end{smallmatrix}\right)$. Each singular value $s$ contributes eigenvalues $\pm\sqrt{1-s^2}$ to the projector difference, omitting zero eigenvalues. With equal priors the best success probability is $1/2+g_t$, where

$$
g_t=\begin{cases}\tfrac14\sqrt{1-2^{1-t}},&t\text{ odd},\\[2pt]\tfrac18(1+\sqrt{1-2^{2-t}}),&t\text{ even}.\end{cases}
$$

This gives $1/2$ with one copy, $5/8$ with two, and a limit of $3/4$. Resampling the hidden rotor independently on every copy gives $(I/2)^{\otimes t}$ for both routes and success $1/2$ for every sample size. The two routes reach a common endpoint with a quarter-turn between their transported tangents. Sharing one hidden rotor draw across the entire batch of $t$ spins preserves the correlations measured here. [Multi-copy discrimination derivation](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397473720)

<a id="mirror-arc-qomega-balanced-six-copies"></a>

**Can the two native routes be distinguished after balancing the octant frame?** `MODEL / ARGUED` The eight octant rotations occupy two four-element cosets of the tetrahedral rotation group. The remaining coset contains the identity and three diagonal half-turns. One uniform gate reaches the first two cosets. After two gates the probability of returning to the identity coset is $1/2$. Choosing one or two gates with probabilities $1/3,2/3$ makes all twelve final frames equally likely. An independently preselected positive gate count $K$ must satisfy $\mathbb E[(-1/2)^K]=0$ to balance the cosets. The inequality $k\ge5/3+(4/3)(-1/2)^k$, with equality only at $1,2$, gives minimum mean cost $5/3$. The one- and two-step coordinate product averages also have a [frozen calculation](lean:D5/S3/Geometry/UnitQuaternions/HurwitzAxisCovariance.coordinate_moments).

Share the final frame across $t$ identical preparations. The direct and detour arcs send the initial tangent $ce_2+se_3$, with $c^2+s^2=1$, to $(-c,0,s)$ and $(-s,0,-c)$. Diagonal sign averaging and the zero coordinate leave only even exponents. Cyclic coordinate averaging then makes every moment through degree five symmetric in $c^2,s^2$. Any joint measurement on at most five copies therefore guesses at chance. Degree six first reads $W=c^2s^2(c^2-s^2)$. Four Pauli readings along one axis and two along another have a product expectation differing by $\pm W/3$. If $W=0$, both directions lie in the same tetrahedral orbit and every copy count gives the same state. For $W\ne0$, six copies are necessary and sufficient.

The optimal six-copy route success is $1/2+\sqrt{15}|W|/16$. In the tensor expansion every differing moment at this order is proportional to $W$. Substituting $(3/5,4/5)$ gives the characteristic polynomial $x(x^2-5/192)^3$ for the density difference divided by $W$ on the seven-dimensional symmetric subspace. Its trace norm yields the stated probability, whose maximum over all tilts is $1/2+\sqrt5/96$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397635848)

<a id="mirror-arc-qomega-route-li-deficit"></a>

**What does zero positivity measure in the two-arc experiment?** `MODEL / ARGUED` Use the book's [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) and write $z_\rho=1-1/\rho$ for each nontrivial zero. Its modulus is one, so $C=\operatorname{Re}z_\rho^n$ lies in $[-1,1]$. In the [tangent-probe experiment](#mirror-arc-qomega-route-copy-count) choose the initial tangent $e_2$ with probability $(1+C)/2$, and $e_3$ otherwise. The copies share both this choice and the hidden rotor. Switching the initial tangent interchanges the two output axes, so the route density difference is multiplied by $C$. Keeping the original interpretation of the outcomes gives success $1/2+g_t C$. An observer who knows the calibration and can swap labels attains $1/2+g_t|C|$.

Relative to the axial benchmark $1/2+g_t$, sum the fixed rule's deficits over conjugate zero pairs with multiplicity. The result is

$$
 \sum_{\rho} g_t(1-\operatorname{Re}z_\rho^n)=g_t\lambda_n .
$$

Each deficit is nonnegative and is $O_n(|\operatorname{Im}\rho|^{-2})$ at large height. Here $\lambda_n$ is the classical Li coefficient. The sum is across calibrations. Assigning the arithmetic phase to the preparation coin is part of the experiment.

`NUM` The first harmonic where swapping labels improves any reading is $n=23$. For positive ordinates the phase $\theta_j=2\arctan(1/(2\gamma_j))$ decreases with height, and $\pi/(2\theta_1)=22.2120321\ldots$. At $n=23$ we have $23\theta_1<\pi$ and $23\theta_2<\pi/2$, so only the lowest conjugate pair switches. With two copies $g_2=1/8$. The two summed deficits agree at $1.31233102\ldots$ for $n=22$. At $n=23$ they are $1.42627148\ldots$ and $1.39842403\ldots$, using an independent evaluation of the coefficients of $\log\xi(1/(1-u))$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397473720)

<a id="mirror-arc-qomega-walsh-centroid-entropy"></a>

**Which subcell can an observer recover after complete dephasing?** `MODEL / ARGUED` Apply three levels of the integer edge-sum subdivision and take the vertex-sum ray $v=a+b+c$ in each triangle. To connect the ray to the eight sign slots, choose a Walsh encoding with amplitude proportional to $\epsilon\cdot v$ in slot $\epsilon\in\{\pm1\}^3$. Complete dephasing leaves populations $p_\epsilon=(\epsilon\cdot v)^2/(8\|v\|^2)$. The fourth sign moment gives linear entropy $S=1-\sum_\epsilon p_\epsilon^2=5/8+\sum_i v_i^4/(4\|v\|^4)$. A boundary axis attains $7/8$, and the central direction $[1:1:1]$ gives $17/24$.

`CERT` Among the $64$ depth-three centroids there are $15$ distinct entropy values, ranging from $17/24$ to $1979/2312$.

`ARGUED` For distinct indices $i\ne j$, keeping the slot labels gives the correlations $m_{ij}=\sum_\epsilon\epsilon_i\epsilon_jp_\epsilon=2v_iv_j/\|v\|^2$. All centroid coordinates are positive, so $m_{12}m_{13}/(2m_{23})=v_1^2/\|v\|^2$ and cyclic permutations recover the whole ray.

`CERT` All $64$ address distributions differ, with minimum total variation distance $2/75$. These probabilities can be estimated on repeated preparations. With equally likely addresses and a single slot reading, optimal guessing succeeds with probability $49/1600$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398289776)

<a id="mirror-arc-qomega-many-copy-arc-error"></a>

**After the sixth copy reveals the first difference, how far can more copies reduce the error?** `MODEL / ARGUED` Keep the [balanced tetrahedral frame](#mirror-arc-qomega-balanced-six-copies) shared across all copies. The known initial tangent is $ce_2+se_3$, routes have equal priors, and joint measurements are allowed. If $cs(c^2-s^2)=0$, the two direction orbits coincide and the error stays at one half for every sample size. Otherwise each route has twelve directions and the two sets are disjoint. Put $r=\max(|c|,|s|)/\min(|c|,|s|)>1$. The greatest cross-route dot product in a common coordinate plane is $2r/(1+r^2)$. Across distinct planes it is $r^2/(1+r^2)$. The closest pair therefore has fidelity $f=(1+\max(2r,r^2)/(1+r^2))/2$.

With $t$ copies the optimal error is asymptotic to $m f^t/48$. There are $m=12$ closest pairs for $1<r<2$, 36 at $r=2$, and 24 for $r>2$. Put the twelve tensor-power kets of each route into column matrices $U,V$. Distinct directions on the same route have exponentially decreasing overlaps, so both within-route Gram matrices tend to identity. Each uniform mixture is then bounded above and below by the uniform state on its support with multiplicative factors tending to one. The overlap singular values $s_j$ of the two support spaces vanish. Their subspace error $\sum_j(1-\sqrt{1-s_j^2})/24$ is asymptotic to $\|U^*V\|_F^2/48$. Expanding the squared norm leaves the nearest pairs as the leading terms. The coordinate ratio $2:1$ achieves the best fixed exponent, with error asymptotic to $\tfrac34(9/10)^t$. This experiment distinguishes routes with the same endpoint for a specified tangent and shared observation frame. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397976052)

<a id="mirror-arc-qomega-hidden-tangent-onset"></a>

**When the observer knows only the tangent distribution, how many copies reveal the route?** `MODEL / ARGUED` In the [balanced frame](#mirror-arc-qomega-balanced-six-copies), draw the tangent once for the entire preparation and disclose its distribution. Write $X=c^2-s^2$, $C=(1+X)/2$, $S=(1-X)/2$, and $A_j=\mathbb E[X^{2j+1}(1-X^2)]$. If $A_j$ is the first nonzero member, the first copy count permitting success above chance for the two equally likely routes is exactly $4j+6$.

With one coordinate zero, sign averaging leaves only even powers of the two active coordinates as possible distinguishing moments. A single-axis moment is the same for both routes. Measuring $2a,2b$ spins along two axes gives a product expectation difference of $\pm\mathbb E[C^a S^b-C^b S^a]/3$. The polynomial inside the expectation factors into $X(1-X^2)$ times a polynomial in $X^2$ of degree at most $\lfloor(a+b-3)/2\rfloor$, with zero difference at $a=b$. Taking $a=2j+2,b=1$ leaves an absolute gap $|A_j|/(12\cdot4^j)$ after the lower terms vanish. All tensor-state coefficients are determined by such moments, which rules out earlier detection even by joint measurements.

For a uniform table of 64 addresses, assign 27, 36, and one to tangent ratios $2:1,1:3,1:1$, and hide the selected address. These correspond to $X=3/5,-4/5,0$. The two routes give identical states through nine copies. At ten copies, eight Pauli readings along one axis and two along another have an absolute product expectation gap of $189/200000$. The limiting error is $1/128$. The one equal-component address always guesses at chance; the four route-dependent direction orbits for the other two preparations are pairwise disjoint. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398044847)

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

<a id="mirror-arc-qomega-corotating-reference"></a>

**Give the observer a directional reference.** `MODEL / ARGUED` One spin follows the arc while a second is kept as a reference. The routes are equally likely. Fix the same preparation in advance for either choice of route. At readout a single uniform tetrahedral rotation acts on both spins, and its value is hidden from the observer. The travelling spin alone reads $I/2$ on either route. The joint output is determined by its singlet probability $p$ and is uniform in the triplet sector. For a product preparation with directions $v,w$, transport by $G$ gives $p_G=(1-Gv\cdot w)/4$. The relative rotation is a quarter turn. For an initial tangent $v$, pointing the reference $w$ along the difference of the final tangents attains the optimal joint success probability $1/2+\sqrt2/8$ for product preparations. With entangled preparation, the two pulled-back singlet projections have squared overlap $1/2$. An extremal eigenstate of their difference raises the optimum to $1/2+\sqrt2/4$. With separate detectors, measuring the same spin axis and comparing signs attains the separable-readout optimum of $1/2+\sqrt2/12$ and $1/2+\sqrt2/6$ for the two preparations respectively. If the travelling spin and the reference receive independently sampled, hidden uniform tetrahedral rotations, even the joint output becomes $I/4$. Which transport information survives at the common endpoint therefore depends on the reference the observer retains. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398200545)

<a id="mirror-arc-qomega-adaptive-li-asymptotic"></a>

**How much of a Li coefficient survives optimal relabelling at every zero?** `MODEL / ARGUED` In the [two-route calibration](#mirror-arc-qomega-route-li-deficit), fix $t\ge2$ and divide both summed deficits by $g_t$. The fixed rule gives $\lambda_n$. With $\theta_\gamma=2\arctan(1/(2\gamma))$, the optimal rule gives

$$
B_n=\lambda_n+4\sum_{\gamma>0:\,\cos(n\theta_\gamma)<0}\cos(n\theta_\gamma).
$$

Every switched positive ordinate lies below $\tfrac12\cot(\pi/(4n))$, so the correction uses only finitely many zeros.

`NUM` At harmonics $32,64,128$ the ratios $B_n/\lambda_n$ are approximately $0.877289,0.807424,0.746154$.

`ARGUED` The ratio tends to $2/\pi$. Take $f(u)=1-\cos u$ for the fixed rule and $f(u)=1-|\cos u|$ for the optimal one. Split the positive zero count at $Y=\sqrt n$. The low portion costs $O(Y\log Y)$. On the high portion, replacing the phase by $n/\gamma$ costs $O(n\log Y/Y^2)$ in total. Integrating by parts against the $O(\log T)$ remainder of the zero-counting formula costs $O(\sqrt n\log n)$. Substituting $u=n/T$ in the main integral gives leading term $(n\log n/\pi)\int_0^\infty f(u)\,du/u^2$ for the paired sum. The fixed-rule integral is $\pi/2$. For the optimized rule fold the integral into half a period, using $\sum_{k\in\mathbb Z}(u+k\pi)^{-2}=\csc^2u$. This gives $\int_0^{\pi/2}(1+\cos u)^{-1}du=1$. The two observers thus have different leading deficits on the same preparations. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397676760)

<a id="mirror-arc-qomega-blind-cut-inverse"></a>

**Can terminal readings identify both the positions and the strengths of the cuts?** In a common-axis Bell transport of total angle $\pi/2$, let $m$ internal stations be switchable independently. The cumulative angles $0<t_1<\cdots<t_m<\pi/2$ and reproducible losses $0<s_i\le1$ are unknown. Enabling station $i$ multiplies the off-diagonal by $1-s_i$, and disabling it leaves coherence intact. For an enabled set $T$ read only the terminal return probability $P_T$, with contrast $Z_T=2P_T-1$. Put $x_i=\tan t_i$. A single station gives $G_i=Z_{\{i\}}=s_ix_i/(1+x_i^2)$. For $i<j$, expanding the mixture of complete projection and coherent passage gives $H_{ij}=(G_i+G_j-Z_{\{i,j\}})/(G_iG_j)=x_i+1/x_j$, eliminating the unknown losses. If $m\ge4$, the differences $H_{3m}-H_{2m}$ and $H_{12}-H_{13}$ give $x_3-x_2$ and $1/x_2-1/x_3$. Their ratio is $x_2x_3$, fixing the two ordered positive numbers. Substitution recovers the remaining positions and $s_i=G_i(x_i+1/x_i)$. In total, $m$ single-station and $m$ two-station settings suffice, using repeated preparations to estimate each probability. With three stations, two different rational tangent and loss lists can agree at all eight terminal settings. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399847080)

<a id="mirror-arc-qomega-clock-transport-inverse"></a>

**Do a relative clock and a transport reading determine the cell metric?** In the [three-channel phase metric](#mirror-arc-qomega-spectral-centroid-map), write $a$ for the adjacent-axis dot product and $b$ for the end-to-end dot product. Assume positive definiteness. The detour adds $\ell=\arccos b$ to the direct unit-speed travel time. Orient the triangle positively in axis order and take its spherical area $\Omega\in(0,2\pi)$ as the representative of the oriented transport angle. Put $k=\cos(\ell/2)$ and $t=a/k$. The solid-angle formula gives $\cos(\Omega/2)=(k+t)/(1+kt)$. With $h=\cos(\Omega/2)$ the inverse is $a=k(h-k)/(1-kh)$ and $b=\cos\ell$, recovering every dot product. If the observer records only a tangent line, rotations differing by $\pi$ act identically. For $\ell=\pi/2$, the metrics $(a,b)=(0,0)$ and $(-2/3,0)$ have Gram determinants $1$ and $1/9$ and oriented turns $\pi/2$ and $3\pi/2$. They give the same final line for every unoriented starting tangent. A directed tangent or a separate measurement of the direct travel time distinguishes them. Both metrics have positive calibrations on actual base-two zero phases, using the first, second and sixth positive zeta zeros for the first metric and the first, second and fourth for the second metric. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399233171)

<a id="mirror-arc-qomega-partial-bell-order"></a>

**Can a detector read the order of three loops about a common axis?** Start with the same Bell pair and three positively oriented based loops of areas $A,B,C$. Between consecutive loops dephase in the accessible two-state Bell basis, keeping the two diagonal entries and multiplying each off-diagonal entry by the same $r\in[0,1]$. Let $P$ be the probability of projecting back onto the initial state at the end. A loop gives a planar rotation in the Bloch coordinates of this subspace, and each cut contracts the transverse component by $r$. Multiplication gives

$$
P(A,B,C;r)-P(B,A,C;r)=\tfrac12r(1-r)\sin(A-B)\sin C.
$$

At $r=0,1$ the readings agree. At intermediate retention they distinguish the orders whenever $A\ne B$ in the octant mesh. For a zero-phase calibration at fixed base $x>1$, draw two independent phases with multiplicity from conjugately paired nontrivial zeros $0<|\operatorname{Im}\rho|\le T$ at each cut. Apply their relative phase to the second Bell state, discard the record and draw afresh at the next cut. The book's classical RH result [@thm-ou-ch03-imported-rh] supplies unit phases, giving $r=(N(T)^{-1}\sum_{0<\gamma\le T}\cos(\gamma\log x))^2$. For fixed prime $x=p$, the fixed-base Landau formula gives limiting signed order difference $(\log p)^2\sin(A-B)\sin C/(8\pi^2p)$ after multiplication by $(N(T)/T)^2$. This coefficient uses the independent sampling rule specified here. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399682045)

<a id="mirror-arc-qomega-hidden-station-order"></a>

**What if the observer also forgets the order of the stations?** In the [quarter-turn Bell experiment](#mirror-arc-qomega-bell-composed-monitoring) each interior cut retains a switch label and has fixed positive loss. Write $x_i=\tan t_i$ for the distinct cumulative turns $t_i\in(0,\pi/2)$. Single and double terminal readings give $H_{ij}=\min(x_i,x_j)+1/\max(x_i,x_j)$ for any two labels. From a given label this quantity strictly decreases as one moves away along either side. Its minimum therefore selects an endpoint, with either endpoint valid in a tie. Sorting the other labels by decreasing $H$ from this endpoint recovers their order. For $m\ge4$, the $m$ single readings and at most $2m-3$ double settings suffice for sorting. Number the stations in this order. All pairs with the first endpoint are now known, so adding $(2,m),(3,m)$ recovers [the turns and cut strengths](#mirror-arc-qomega-blind-cut-inverse). Reflecting every $t_i$ to $\pi/2-t_i$ preserves the single readings and reverses the product of adjacent pair factors in every mixed difference. All switch schedules therefore leave a global reversal ambiguity. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399968570)

<a id="mirror-arc-qomega-klein-eight-octant-curvature"></a>

**What happens to positive spherical curvature when eight octants are sewn into a Klein bottle?** Pair the full edges of eight right-angled spherical triangles on the unit sphere by isometries, with a closed Klein bottle as the quotient. Counting incidences gives eight faces and twelve edges. Euler characteristic zero then gives four vertices. If $q_v$ right corners meet at vertex $v$, counted with multiplicity, then $\sum_v q_v=24$ and the signed angle defect is $d_v=2\pi-q_v\pi/2$. The face excesses sum to $4\pi$ and the vertex defects to $-4\pi$, so some $d_v\le-\pi$. Equality at every vertex is attainable. On a triangular lattice in a basis at $60^\circ$, identify $(u,v)\mapsto(u+2,v)$ and the glide reflection $(u,v)\mapsto(-u-v,v+2)$, then give every triangular face the same spherical octant metric. Each of the four vertices has one cyclic link with six right corners and defect $-\pi$. Refining each face into $64$ cells in the inherited metric preserves these defects. Parallel transport around a shrinking loop enclosing just one of these vertices approaches a half-turn of a directed tangent. An unoriented tangent line reads this limiting rotation as the identity. A positive Gram determinant for an independent triple inside a face is compatible with a negative defect at a vertex. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400027640)

<a id="mirror-arc-qomega-klein-three-axis-cover"></a>

**Does the cyclic permutation of three axes in one octant extend across the Klein seam?** For the [Klein gluing with four six-corner vertices](#mirror-arc-qomega-klein-eight-octant-curvature) the glide has linear part $J(u,v)=(-u-v,v)$ in triangular lattice coordinates. The deck transformations have just two linear parts, $I,J$. A rotation cycling the vertices of a fixed face has linear part $R(u,v)=(-u-v,u)$ or $R^{-1}$. The images of its three corners determine the adjacent faces and thus its lift across the tiling. Descent requires conjugation to preserve the deck group. But $RJR^{-1}(u,v)=(v,u)$ lies outside the two allowed linear parts. Tracking the three unoriented lattice edge directions through the glide fixes the horizontal class and exchanges the other two. This is a reading of combinatorial edge labels.

What is the smallest connected finite cover on which the face cycle acts? Any remaining glide gives the same obstruction. The orientation double cover has translation lattice $L=2\mathbb Z\times4\mathbb Z$. If $L'\subseteq L$ is stable under $R$, every $(u,v)\in L'$ has $v$ divisible by four. After one rotation its second coordinate is $u$, which must also be divisible by four. Hence $L'\subseteq4\mathbb Z^2$. Equality works because the affine rotation $z\mapsto Rz+(1,0)$ cycles the three standard triangle vertices. This lattice has index two in the orientation cover’s translation lattice. The least cover degree is therefore four, giving $32$ spherical triangles. The minimum concerns this gluing and actions preserving its faces. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400112884)

<a id="mirror-arc-qomega-rational-cone-polygon"></a>

**Can finitely many rational states detect the seam?** In the [gluing with four six-corner vertices](#mirror-arc-qomega-klein-eight-octant-curvature), mark each edge leaving a vertex at the same radius with $\cos r=24/25$ and $\sin r=7/25$. Join consecutive marks by shorter great-circle arcs. The same construction using four right sectors at a regular interior point gives a quadrilateral, while the seam vertex gives a hexagon. Every edge has endpoint dot product $(24/25)^2$, so the hexagon and quadrilateral completion times at common arc speed are in the ratio $3:2$. The area $\omega$ of each wedge triangle satisfies $\tan(\omega/2)=(1-\cos r)/(1+\cos r)=1/49$, giving tangent rotation phase $z=(1200+49i)/1201$. Quadrilateral transport is $z^4$. Including the seam defect of minus half a turn gives hexagon transport $-z^6$. Their relative transport is $-z^2=(-1437599-117600i)/1442401$. If the final tangent is read as an unoriented line, the square of the relative phase still differs from $1$. Applying rational rotation matrices along the edges and identifying the final chart with the initial one independently reproduces this value. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400027640)

<a id="mirror-arc-qomega-klein-clock-cone"></a>

**Can an observer with an unoriented tangent line still detect the seam at finite radius?** In the [eight-octant gluing](#mirror-arc-qomega-klein-eight-octant-curvature) take a circle of geodesic radius $r$ inside the cone chart where $q$ right corners meet. Choose a local orientation of the disk and traverse its positively oriented boundary. Set $k=q/4$. Let $\ell,a,h$ denote the circumference, enclosed regular curvature integral and oriented transport angle, each divided by $2\pi$. The angular range is $2\pi k$, giving $\ell=k\sin r$ and $a=k(1-\cos r)$. Adding the defect $1-k$ selects the real representative $h=1-k\cos r$. If this lift is retained, $\ell^2+(1-h)^2=k^2$ recovers $q$ from two readings. The circumference also gives travel time at unit speed. Take $\cos r=24/25$ and $\sin r=7/25$. Around a regular point the readings are $(\ell,a,h)=(7/25,1/25,1/25)$, and around a vertex with six corners they are $(21/50,3/50,-11/25)$. At this common radius the seam and regular clocks take times in the ratio $3:2$. Directed tangent transport differs by $-12/25$ turn. On an unoriented line the difference modulo half a turn is still $1/50$ turn. That line difference tends to zero as the circle shrinks. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400027640)

<a id="mirror-arc-qomega-joint-seam-zero-detector"></a>

**How well can a single final state identify the seam under a prime clock?** Write the directed tangent transport of the [rational polygon](#mirror-arc-qomega-rational-cone-polygon) as the phase of one coherent arm of the [eight-slot density matrix](#mirror-arc-qomega-prime-cube-density-clocks), with the other arm as reference. Use equal amplitudes at addresses $000,110$ and equal prior probabilities for the regular quadrilateral and the seam hexagon. Withhold edge count and travel time. The final states differ only in the phase of their off-diagonal entry of magnitude $r/2$. Their phases are $U_4=z^4$ and $U_6=-z^6$, with $z=(1200+49i)/1201$. The difference matrix has eigenvalues $\pm r|U_4-U_6|/2$. Measuring its positive and negative eigenspaces gives optimal single-run identification probability $1/2+r|1+z^2|/4=1/2+600r/1201$. A shared zero clock gives $r=C_T(6)^2$ and independent prime draws give $r=C_T(2)^2C_T(3)^2$. Under the classical RH input [@thm-ou-ch03-imported-rh] and the fixed-base Landau formula, the shared advantage over chance is $O(T^{-2})$. The independent advantage times $(N(T)/T)^4$ tends to the positive constant $600(\log 2\,\log 3)^2/(1201\cdot6(2\pi)^4)$. The calculated identification probabilities for the first hundred thousand zeros are approximately $0.500000000131$ and $0.50000975134$, respectively. Writing tangent transport as an address phase is the coupling specified in this experiment. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400222711)

<a id="mirror-arc-qomega-one-bend-inverse"></a>

**Between the direct quadrant arc and the two legs over the pole, do time and transport locate the bend?** In the unit spherical octant join $e_1$ to $e_2$ through any nonnegative unit pivot $(x,y,z)$ by shorter great-circle arcs. The spherical triangle inequality and the two quadrant-length caps give $\pi/2\le L\le\pi$. The leg lengths are $a=\arccos x$ and $b=\arccos y$. Unit arc speed gives $L=a+b$. Read tangent transport on the positively oriented triangle boundary with area representative $\Omega\in[0,\pi/2]$. Then $\tan(\Omega/2)=z/(1+x+y)$. Set $v=\cos(L/2)$, $u=\cos((a-b)/2)$ and $H=\sqrt2\cos(\Omega/2)$. Half-angle identities give $H=(1+2vu)/(v+u)$. For $L>\pi/2$ we have $H-2v=(1-2v^2)/(v+u)>0$, hence $u=(1-Hv)/(H-2v)$. The leg lengths are $L/2\pm\arccos u$. The two readings therefore recover the pivot up to exchanging $x,y$. At $L=\pi/2$ every base-edge pivot traces the same direct arc with zero area. At the opposite endpoint $L=\pi$ both legs must be quadrants. The unique pivot is $e_3$ and $\Omega=\pi/2$.

At fixed $\pi/2<L<\pi$ each leg spans at most a right angle, so $u$ ranges from $\sin(L/2)$ to $1$. The quantity $H$ strictly decreases on this interval. The smallest $\Omega$ is $L-\pi/2$ at a boundary pivot. The largest is $2\arccos((1+2v)/(\sqrt2(1+v)))$, attained at the real unit pivot $(v,v,\sqrt{1-2v^2})$. The full real equal-leg locus extends the integer rays of §30.10.1. With the [depth-three vertex sums](#mirror-arc-qomega-centroid-gram-flats) as pivots, the sixty-four routes give eight fixed points and twenty-eight reflected pairs. Interval arithmetic separates all thirty-six classes on this particular catalogue using either $L$ alone or $\Omega$ alone. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400306074)

<a id="mirror-arc-qomega-one-bend-departure-marker"></a>

**Which reflected routes can an observer distinguish using a stored departure direction?** Choose uniformly among the [sixty-four pivots](#mirror-arc-qomega-one-bend-inverse) and supply the exact total arc length at the endpoint. At departure prepare a separate two-slot memory of the initial tangent with real amplitudes proportional to $(y,z)$. Multiply its off-diagonal entries by $r\in[0,1]$ and measure the memory once after arrival. In a pair exchanging $x,y$, put $D=(x^2+z^2)(y^2+z^2)$, $d=z^2(y^2-x^2)/D$ and $h=z(y-x)(z^2-xy)/D$. The difference of the two density matrices has eigenvalues $\pm\sqrt{d^2+r^2h^2}$. The eight fixed pivots are already identified, making the optimum address success probability $P(r)=(36+\sum_{\rm pairs}\sqrt{d^2+r^2h^2})/64$. Length alone gives $36/64$. A fully dephased departure memory gives $P(0)=34547153/49462400$, and preserving coherence gives $P(1)\approx0.723619$. The pair of addresses $002,112$ satisfies $z^2=xy$, so the optimum probability of distinguishing these two is $9/10$ at every retention.

For a unit-phase calibration use the book’s classical RH input [@thm-ou-ch03-imported-rh]. Draw twice independently and uniformly by multiplicity from the conjugately paired ordinates $0<|\gamma|\le T$, apply their relative base-two phase to the second memory slot and discard the draws. This gives $r=C_T^2$, where $C_T$ is the mean of $\cos(\gamma\log2)$ on the $N(T)$ positive ordinates. All twenty-eight pairs have nonzero $d$. Rational summation gives $\sum h^2/(128|d|)=5833691/173118400$. The fixed-base Landau formula then gives the limit of $(N(T)/T)^4(P(C_T^2)-P(0))$ as this fraction times $(\log2/(2\pi\sqrt2))^4$. This gain uses the specified memory preparation and independent sampling. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400306074)

<a id="mirror-arc-qomega-two-bend-three-symbols"></a>

**How many paths do the clocks and transport identify with two intermediate marks?** Fix $A=e_1$, $B=e_2$. Choose distinct ordered $u,v$ from the [sixty-four depth-three centroids](#mirror-arc-qomega-one-bend-inverse) and join $A,u,v,B$ by shorter great-circle arcs, giving $4032$ schedules. Read the total unit-speed length $L$ and the signed area $\Omega$ along $A,B,v,u,A$ in the outward sphere orientation. Removing a waypoint lying between its neighbors on the same short arc preserves both readings. So does swapping the first two coordinates everywhere and reversing the route. These identifications yield $1979$ classes. Interval evaluation of arc lengths and triangle areas puts $\max(|\Delta L|,|\Delta\Omega|)$ above $0.00028850$ radians for every distinct pair of classes. The two identifications thus exhaust the terminal ambiguities on this catalogue.

Interval evaluation with both intermediate arrival times gives $3972$ singletons and $30$ doubletons. Each remaining pair consists of reflected reverse schedules with equal first and last legs. An integer test selects this part of the catalogue. Take each pivot to be the sum of the three integer vertices of a native depth-three cell. Write $J(x,y,z)=(y,x,z)$ and let $[w]$ denote a positive ray. Among the ordered pairs $(u,v)$ of pivots from the $64$ cells, retain those satisfying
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

Thus the smallest alphabet for distinguishing these mirror candidates has three symbols when the encoder observes only the launch slope, its rule is fixed, and the clock and transport readings become available at arrival.

<a id="mirror-arc-qomega-launch-rational-qubit"></a>

**With a single qubit for the [launch record](#mirror-arc-qomega-two-bend-three-symbols), what accuracy can the hardest pair attain?** The encoder sees only the launch slope and prepares its prespecified state. The decoder receives the clock and transport record before measuring once between the two equal-prior candidates. There is no additional shared random seed or entangled resource. Each pair among slopes $1/7,1,7$ can be candidates together. Their Bloch vectors $b_1,b_2,b_3$ obey $\sum_{i<j}|b_i-b_j|^2=3\sum_i|b_i|^2-|\sum_i b_i|^2\le9$. Some pair therefore has distance at most $\sqrt3$ and optimal success at most $1/2+\sqrt3/4$. Assigning the three comparison outcomes unit Bloch vectors separated by $120^\circ$ attains this success on every ambiguous pair.

If all Bloch coordinates must be rational, the same value is a supremum. Attainment would require unit vectors with all pairwise dot products $-1/2$. A rational Householder reflection carrying the first vector to the north pole would put the other vector’s third coordinate at $-1/2$, requiring two rational squares to sum to $3/4$. Clearing denominators and common factors gives $a^2+b^2=3c^2$. Reduction modulo three forces $3$ to divide $a,b$ and then $c$, a contradiction. The north pole and $(\pm2t/(1+t^2),0,(1-t^2)/(1+t^2))$ approach the optimum as positive rational $t$ tends to $\sqrt3$. Three orthogonal memory states permit perfect pairwise discrimination using rational coordinates. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400389230)

<a id="mirror-arc-qomega-launch-angle-noise"></a>

**How much angular error can one more memory symbol tolerate?** Use the [two-bend schedules](#mirror-arc-qomega-two-bend-three-symbols). Supply $L,\Omega$ and the lengths of the first and last legs at arrival. The minimum sup-norm separation of the $4002$ distinct four-coordinate records exceeds $0.00066058$ radians. If all input errors are below $0.00033029$, the nearest record remains unique. When deriving the final leg length by subtracting two noisy timestamps, include both timestamp errors.

Write the centered launch angle as $\theta=\arctan(z_u/y_u)-\pi/4$. Put $\alpha=\arctan(3/4)$ and $\beta=\arctan(1/7)$. Three pairwise confusable directions are $-\alpha,0,\alpha$, and the closest reciprocal slopes give $-\beta,+\beta$. Encoding takes place before the terminal record is supplied to the decoder. For a worst-case angular error $\varepsilon<\beta/2$, thresholds at $-\beta/2,+\beta/2$ distinguish every pair with three symbols. Conversely the three pairwise confusable directions must each occupy its own symbol, forcing the whole error interval around zero to one symbol. At $\varepsilon=\beta/2$ this interval intersects both error intervals for $-\beta,+\beta$, allowing a common output. With four symbols, thresholds at $-\alpha/2,0,+\alpha/2$ work for every $\varepsilon<\beta$. At $\varepsilon=\beta$ the two closest directions can produce the same input angle. A fourth symbol thus doubles the angular error supremum in this model from about $0.070949$ to $0.141897$ radians. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400521926)

<a id="mirror-arc-qomega-uniform-reset-history"></a>

**If every frame resets, how much memory recovers the entire itinerary afterwards?** Repeat the [two-bend experiment](#mirror-arc-qomega-launch-angle-noise) independently for $n\ge1$ frames with a fixed $B\to A$ return arc between them. The encoder sees only the noisy launch directions and may encode the whole sequence jointly. At decoding supply each frame’s clock and transport readings. Require recovery of every waypoint for all admissible routes and errors. Put $\beta=\arctan(1/7)$. For $\varepsilon<\beta/2$ the least number of distinguishable records is $3^n$. For $\beta/2\le\varepsilon<\beta$ it is $4^n$. Separate frame codes attain both bounds. In the first regime three observed launch values are pairwise confusable. In the second use the centered values $-\alpha,-\beta/2,\beta/2,\alpha$, with $\alpha=\arctan(3/4)$. The interior two can arise from the closest conflicting pair or from the middle direction. That middle direction conflicts with either outer direction, and the outer two also conflict. All four received values are therefore pairwise confusable. Given two distinct length-$n$ words on the corresponding alphabet, choose common decoder side information in each frame. The two whole words must have distinct encodings. At $\varepsilon\ge\beta$ two schedules already permit an identical input within one frame. The history to be recovered includes each intermediate mark.

Take the three-mask relative-phase instrument as the final integer output, with $m$ nonzero mask-difference columns. By [@thm-ou-relative-record-bound] and [@thm-ou-relative-record-exist] its maximum record count is $1+m+\lfloor m^2/3\rfloor$. In a regime requiring $k^n$ messages, this forces $m\ge\lceil(\sqrt{12k^n-3}-3)/2\rceil$. This output-capacity condition also suffices if a separate encoder may assign messages to attainable records and choose a binary word realizing each record. With $64$ active columns there are at most $1430$ records, enough to distinguish six complete low-error frames or five intermediate-error frames. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400581734)

<a id="mirror-arc-qomega-streaming-frame-writes"></a>

**Can each incoming launch symbol be written immediately to the [history record](#mirror-arc-qomega-uniform-reset-history)?** For six ternary symbols, send the odd frames to the first axis and the even ones to the second. On each use place weights $1,3,9$. A current digit $d$ at weight $w$ activates $dw$ out of $2w$ reserved columns. With $52$ columns the two outputs independently range from $0$ to $26$, recovering every one of the $729$ histories by place value. For four-valued symbols split each into two binary digits. Use place weights $1,2,4,8,16$ on both axes. This costs $62$ columns and distinguishes all $1024$ five-frame histories. By [@thm-ou-relative-record-bound], $64$ active columns allow at most $1430$ integer records. Six and five are therefore the exact achievable frame limits in the respective error ranges. The decoder here receives the ideal integer record.

For three ternary frames, fix the frame allocation and signed mask direction of every column in advance. A flag can select which of these columns to activate. With tables depending only on the current digit, enumerating the three-point subsets of each frame’s reachable set gives a minimum of nine columns. Eight suffice if a classical flag also controls the last frame. Write the first two trits $a,b$ with two diagonal columns followed by two vertical columns, giving $(a,a+b)$. Reserve two horizontal and two diagonal columns for the last trit. For $a=0$ its three increments are $(0,0),(1,0),(2,0)$. For $a>0,b=2$ they are $(0,0),(2,2),(4,2)$. In the remaining case they are $(2,0),(2,2),(4,2)$. The $27$ outputs are distinct. With fixed tables for the first two frames and a last-frame flag determined by $(a,b)$ alone and held fixed for all three possible final trits, finite enumeration excludes every eight-column solution with a binary flag, so three flag values are necessary at eight columns. Allowing the flag also to change the final column directions admits an eight-column binary-flag design. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400828783)

<a id="mirror-arc-qomega-octant-sign-fringe"></a>

**Can a detector distinguish one orthogonal arc from two when endpoint and purity agree?** On the round unit octant, compare the direct arc $e_1\to e_3$ with the route via $e_2$. Carry a frame by the minimal rotation along each short great-circle edge. The two transports are $D(x,y,z)=(-z,y,x)$ and $T(x,y,z)=(-y,-z,x)$. Both take $e_1$ to $e_3$. Their relative transport $H=D^{-1}T$ takes $(x,y,z)$ to $(x,-z,y)$, a quarter-turn about the launch axis. At unit speed the travel times are $\pi/2$ and $\pi$. Counting each arm as one beat gives a separate clock convention.

Retain all eight oriented sign octants and represent $H$ by the permutation $P$. It gives one four-cycle on each side of $x=0$. With real signs $s_i=\pm1$, prepare $\rho_{ij}=s_i s_j/8$. For dephasing strength $0\le\eta\le1$, dephasing in this basis gives $\rho_\eta=(1-\eta)\rho+\eta I/8$. Every sign choice has the same [linear entropy](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-arc-purity-clock), $1-\operatorname{Tr}\rho_\eta^2=(7/8)\eta(2-\eta)$. Feed the two arms equally and in phase, then recombine. The plus-port probability is $(1+C)/2$, with $C=\operatorname{Re}\operatorname{Tr}(\rho_\eta P)=(1-\eta)\sum_i s_i s_{Hi}/8$. This samples eight of the $56$ ordered off-diagonal entries. Around a four-cycle the adjacent sign products sum to $4,0,-4$ in $2,12,2$ ways. Combining the cycles and removing the overall sign gives $2,24,76,24,2$ distinct densities at the five values $-1,-1/2,0,1/2,1$ of $C/(1-\eta)$ for $0\le\eta<1$. At $\eta=0$ the same endpoint and purity allow a dark or fully bright plus port and three intermediate probabilities. At $\eta=1$ every case returns to $1/2$. The five levels depend on this permutation representation and the chosen interference measurement. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401288557)

<a id="mirror-arc-qomega-grid-positive-phase-copy"></a>

**Which histories can be identified without errors when the [two integer counts](#mirror-arc-qomega-streaming-frame-writes) are written into phases?** For $0\le X,Y<M$ prepare a separate pure three-level state $(|0\rangle+q^X|1\rangle+q^Y|2\rangle)/\sqrt3$. The observer knows the unit phase $q$ and receives $n$ independent preparations of the same unknown address. An inconclusive outcome is allowed. Every address must sometimes be identified, and a conclusive answer must always be correct. If $1,q,\dots,q^{M-1}$ are distinct, the occupation rows of $n$ copies are proportional to $(q^X)^a(q^Y)^b$ with $a+b\le n$. Reducing each variable by $\prod_{j=0}^{M-1}(Z-q^j)$ never increases total degree. The surviving rectangular monomials are independent by the tensor product of the two Vandermonde matrices. The rank is exactly the number of pairs $0\le a,b<M$ with $a+b\le n$. The threshold for unambiguous identification of all addresses is $n=2M-2$.

Use a fixed positive ordinate $\gamma$ and the book’s classical RH result [@thm-ou-ch03-imported-rh] to set $q=\exp(i\gamma\log p)$ on every preparation. For an instrument calibrated to that phase, the optimum least-address success probability is the smallest Gram eigenvalue. At $M=27$, using positive zero number $82216$ and $p=2$, this value lies between $5.3837\cdot10^{-8}$ and $5.5958\cdot10^{-8}$ for $52$ copies. At $M=32$, using positive zero number $39785$ and $p=13$, it lies between $1.2064\cdot10^{-9}$ and $1.2577\cdot10^{-9}$ for $62$ copies. The interval calculation bounds the optimum for each possible true phase. The measurement still requires knowledge of that phase. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400892012)

<a id="mirror-arc-qomega-antipodal-proper-rotations"></a>

**Which rotations can read the antipodal parity?** In the [two-arm octant experiment](#mirror-arc-qomega-octant-sign-fringe), let $Jv=-v$ and fix $s_{Jv}=\epsilon s_v$ with $\epsilon=\pm1$. Since $JH=HJ$, the adjacent sign products agree on the two four-cycles. Each parity has eight rays up to overall sign, with counts $1,6,1$ at normalized contrasts $-1,0,1$. Both lifts therefore give the same distribution in the single route comparison. If one arm is assigned reference phase $\pm\gamma\log p$ from the conjugate zero pair $1/2\pm i\gamma$, the real contrast $C$ is multiplied by $\cos(\gamma\log p)$ and the degeneracy persists. Assigning that phase to the arm is a coupling choice.

Suppose the $24$ proper cube rotations are available as controlled transports on the eight slots. Write $E$ for the permutation average over the six half-turns about opposite edge midpoints and $Q$ for the average over the six signed face quarter-turns. Then $J=2E-Q$. At any vertex the six edge rotations hit its antipode three times and each neighbor once. The six face rotations hit each neighbor twice. Taking twice the first ensemble's mean contrast minus the second's gives $\operatorname{Tr}(\rho_\eta J)=\epsilon(1-\eta)$. For reconstruction on all eight slots, the least possible sum of absolute rotation coefficients is three. Their sum is one by the uniform vector. Each proper rotation hits at most four of the eight antipodal targets, forcing positive coefficient mass at least two. The displayed averages attain the bound. The experiment retains both slots for each antipodal pair. On the scalar four-slot quotient $J$ acts as the identity. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401348227)

<a id="mirror-arc-qomega-common-zero-sign-threshold"></a>

**What does it cost to forget just the sign of the zero ordinate?** In the [three-level grid](#mirror-arc-qomega-grid-positive-phase-copy), calibrate $q=p^{i\gamma}$, take $M\ge2$, put $m=M-1$, and assume $q^{-m},\ldots,q^m$ are distinct. With one hidden sign throughout the run the possible nodes are $(q^{\pm X},q^{\pm Y})$ with the same sign in both slots. The exact address-only threshold for unambiguous address readout is $2M-1$ copies. For the upper bound interpolate on the lines $z=q^k w$. The line $k=0$ has $2M-1$ nodes and each line $k=\pm j$ has $2(M-j)$. Sort by decreasing occupancy. To correct the values on line $i$, multiply the previous $i-1$ line equations and interpolate on its $n_i$ nodes in one variable. The largest required total degree is $\max_i(i-1+n_i-1)=2M-1$.

For necessity consider an amplitude polynomial $F$ reporting the zero address. If its total degree were at most $2m$, its diagonal restriction $F(w,w)$ would vanish on $2m$ nonzero-address nodes and be nonzero at $w=1$. Normalize $F(0,0)=1$. On the lines $k=\pm1$ there are also $2m$ competing nodes. Their roots determine the linear coefficients $c_k$ of $F(q^k w,w)$ on the three lines, giving $c_1-c_0=q^{-m}-1$ and $c_{-1}-c_0=q^m-1$. Yet the chain rule gives $c_k=q^k F_z(0,0)+F_w(0,0)$. The two divided differences must agree, forcing $q^{m+1}=1$, contrary to the assumption. The two grid thresholds are thus $53,63$ copies. One unit-exposure pilot $(|0\rangle+q^{\pm1}|1\rangle)/\sqrt2$ sharing the hidden sign has two distinct rays. Unambiguous sign discrimination may therefore precede calibrated address readout. At either fixed sign the pilot is independent of the address, so the calibrated lower bound still applies. Exactly $2M-2$ address copies plus one pilot suffice, giving $52$ or $62$ address copies on the two grids. If each preparation independently redraws an equiprobable sign, every nonzero horizontal address has density support $\{(a,b,a):a,b\in\mathbb C\}$. For $M\ge3$ at least two addresses share this support. No finite number of independent copies then permits an error-free conclusive outcome with positive probability at every address. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401021537)

<a id="mirror-arc-qomega-unknown-phase-pilot-threshold"></a>

**How many internal references identify a rectangular grid when the common phase is known only on an interval?** For the [common-phase preparation](#mirror-arc-qomega-grid-positive-phase-copy), take $0\le X<M_x,\ 0\le Y<M_y$ for positive side lengths. All address states and unit references $(|0\rangle+t|1\rangle)/\sqrt2$ share one unknown unit phase $t$. Require a fixed measurement to identify every address unambiguously with positive probability throughout an angular interval with nonempty interior. Assume $t^j\ne1$ on it for $1\le j<\max(M_x,M_y)$. With $n$ address copies and $s$ references a measurement amplitude is $F(z,w,t)$, with $z=t^X,w=t^Y$, of total address degree at most $n$ and reference degree at most $s$.

The two simultaneously attainable minima are $n=M_x+M_y-2$ and $s=\binom{M_x}{2}+\binom{M_y}{2}$. For each target use $\prod_{0\le i<M_x,\ i\ne X}(z-t^i)\prod_{0\le j<M_y,\ j\ne Y}(w-t^j)$. It is nonzero precisely at that target on the grid. Scale the effects together. At one fixed phase the corner Lagrange polynomial on the rectangular grid has a nonzero $z^{M_x-1}w^{M_y-1}$ coefficient. Reducing higher powers along either axis does not raise total degree, giving the address lower bound. For the pilot lower bound take a nonzero conclusive amplitude at the origin and reduce in $\mathbb C[t]$ by the two monic polynomials $\prod_{0\le i<M_x}(z-t^i)$ and $\prod_{0\le j<M_y}(w-t^j)$. Vanishing on the interval gives polynomial identities. Rectangular interpolation over $\mathbb C(t)$ gives remainder $A(t)\prod_{i=1}^{M_x-1}(z-t^i)\prod_{j=1}^{M_y-1}(w-t^j)$, whose leading bidegree coefficient $A(t)$ belongs to $\mathbb C[t]$. At $z=w=1$ the two factor degrees add to give the pilot lower bound. For instance a $2\times3$ grid needs $(n,s)=(3,4)$. The frame squares require $(52,702)$ and $(62,992)$ respectively. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400943978)

<a id="mirror-arc-qomega-six-parity-settings"></a>

**How many distinct settings give the optimal antipodal readout?** In the [eight-slot reconstruction](#mirror-arc-qomega-antipodal-proper-rotations), let $F_i$ flip just coordinate $i$. The two half-turns about diagonals in the plane $x_i=0$ have permutation sum $J+F_i$. At any vertex one reaches its antipode and the other flips coordinate $i$ alone. The two face quarter-turns about axis $i$ have sum $F_j+F_k$, where $\{i,j,k\}=\{1,2,3\}$. Choose any face axis $i$. Give weight $1/2$ to the four edge half-turns in planes $x_j=0$ and $x_k=0$, and weight $-1/2$ to the two quarter-turns about $i$. These six settings recover $J$.

Six is the minimum among reconstructions with optimal absolute coefficient sum three. Equality in the antipodal-entry bound confines positive weights to edge half-turns and excludes negative antipodal contributions. Positive rotations hit only antipodes and neighbors. At each remaining matrix entry both $J$ and the positive part vanish, so a negative contribution there would violate the operator identity. Each negatively weighted rotation therefore takes every vertex to a neighbor. Only the six face quarter-turns do so. Write the vertex signs as $(x,y,z)$. Which half-turn in a plane hits the antipode is selected by one of $xy,xz,yz$. Those three characters and the constant are independent, so the two positive weights within each plane coincide, say $A_i$. Similarly, at the neighbor obtained by flipping coordinate $k$, independence of the two selecting characters forces the negative magnitudes about each face axis to agree, say $B_i$. Cancellation at that neighbor gives $A_k=B_i+B_j$, while the total negative mass gives $\sum_i B_i=1/2$. At least one quarter-turn pair and two half-turn pairs must occur. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401348227)

<a id="mirror-arc-qomega-parity-fixed-shot-minimax"></a>

**How many preparations resolve antipodal parity if each detector returns one bit?** Prepare independent copies of any fixed density supported in parity sector $\epsilon=\pm1$, allowing mixed states. Let $r=1-\eta$ for octant-basis dephasing of strength $0\le\eta\le1$. On each preparation use a balanced two-arm interferometer with one proper cube rotation and read its output port. Choose uniformly among the [six settings](#mirror-arc-qomega-six-parity-settings) and multiply the observed sign by the coefficient sign. The resulting bit has mean $\epsilon r/3$. To see optimality in the worst case, compare an equal mixture of the normalized even Walsh vectors $xy,xz,yz$ with an equal mixture of the odd vectors $x,y,z$. Both have diagonal $I/8$. For this pair the twelve informative rotations yield a binary bias of $r/3$ up to outcome reversal. The remaining rotations are uninformative. Even an adaptive choice of rotations can be simulated one step at a time from independent bits of this bias.

Now permit a random input phase mask $D(x,y,z)=xy$. Choose one of the two edge half-turns in the plane $x=0$ and independently decide whether to apply $D$. The half-turns sum to $J+F_x$, with $F_x$ flipping the first coordinate only. Since $DJD=J$ and $DF_xD=-F_x$, the four settings average to $J/2$, yielding bit mean $\epsilon r/2$. This is optimal too. The uniform sector mixtures $(I+\epsilon J)/8$ dephase to $(I+\epsilon rJ)/8$, which every parity-preserving diagonal mask preserves. Only the six edge half-turns distinguish them, all with bias $r/2$. A direct parity projection, when available, gives bias $r$. For each protocol take the majority of independent bits and break ties by a fair coin. The exact binomial tails give the minimum counts for worst-case error at most $5\%$. For bare rotations, masked rotations and direct projection respectively, they are $23,9,1$ at $\eta=0$, $97,43,9$ at $\eta=1/2$, and $389,173,43$ at $\eta=3/4$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401464012)

<a id="mirror-arc-qomega-paired-zero-reference"></a>

**Can a shared zero serve as an internal reference for the two paths?** Add a unit-visibility reference path to the [prime-phase port](#mirror-arc-qomega-prime-path-phase-bit). Within each pair the signal and reference both acquire $\phi=\gamma\log p$, and the two measured ports are conditionally independent given $\phi$. Multiplying their cosine-port signs gives mean $\epsilon b\,\mathbb E\cos^2\phi$. Independent zero draws at the two ports instead give $\epsilon b(\mathbb E\cos\phi)^2$. By $\cos^2\phi=(1+\cos2\phi)/2$ and [appendix C.1](appendix-c.md) at $p^2$, the shared-zero multiplier is $1/2-(\log p)/(2p\log T)+o(1/\log T)$. On the first 100,000 positive ordinates at $p=2$, the two multipliers are approximately $0.479348$ and $0.003413$.

Alternatively, choose with equal probabilities to measure either both cosine quadratures or both sine quadratures on each pair. Even for distinct phases $\phi_s,\phi_r$ the mean signed product is exactly $\epsilon b\cos(\phi_s-\phi_r)/2$, eliminating any common phase. With access to the two path qubits before measurement, resolve the one-excitation states $(|01\rangle\pm|10\rangle)/\sqrt2$ and record the rest as inconclusive. For a common phase the three probabilities are $(1+\epsilon b)/4,(1-\epsilon b)/4,1/2$. Retain the inconclusive flag and take the majority over informative pairs. For a fresh uniform common phase per pair the averaged densities are diagonal in this measurement basis, so this attains the optimal error even among joint measurements. At $\eta=0$ and error at most $5\%$, a bare rotation signal ($b=1/3$) needs $97$ pairs with the quadrature product and $47$ with the inconclusive flag. The masked signal ($b=1/2$) needs $43$ and $20$, respectively. Each pair consumes one signal and one reference. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401614408)

<a id="mirror-arc-qomega-pure-octant-decision-tree"></a>

**Can the antipodal parity of a fixed pure sign state be read out with guaranteed zero error?** In the [single-bit parity experiment](#mirror-arc-qomega-parity-fixed-shot-minimax), promise the same real equal-amplitude sign state on every preparation and set $\eta=0$. With $s_{-v}=\epsilon s_v$, there are eight rays per parity up to overall sign. Every setting has contrast in $\{-1,0,1\}$, and a zero contrast allows either port. With proper rotations alone, a predetermined list needs exactly eight preparations to guarantee the answer. Choosing the next setting from the previous outputs reduces the worst-case minimum to six. Allowing the input mask $D(x,y,z)=xy$ gives eight and five respectively. With any real sign mask satisfying $d(-v)=d(v)$, the minima become six and three.

For a fixed list, two opposite-parity candidates have disjoint output records precisely if some setting gives them opposite deterministic ports. A minimum cover of the $8\times8$ opposite-parity pairs gives the fixed counts above. For an adaptive tree, keep every ray still possible at a node, passing a zero-contrast ray to both children. Minimizing depth over settings for which both children resolve parity within the remaining depth gives the three adaptive counts. At $0<\eta\le1$ each dephased equal-amplitude density is full rank. Every finite tensor power then has the same support, precluding guaranteed zero error with any finite number of preparations. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401508326)

<a id="mirror-arc-qomega-pulse-observer-axis-conic"></a>

**With the same total exposure on the two orthogonal routes, where is the second control axis held?** In the [root-octant frame experiment](#mirror-arc-qomega-octant-sign-fringe), prescribe both base paths and apply the pulses only to an auxiliary spin transported along them. Use $D=(1-j)/\sqrt2$ for the direct lift and $A=(1+k)/\sqrt2,\ B=(1+i)/\sqrt2$ in that order for the detour, giving $H=D^{-1}BA=(1+i)/\sqrt2$. For a unit imaginary axis $n=xi+yj+zk$, put $P=\cos(\phi/2)+n\sin(\phi/2)$. The direct arm receives both pulses before launch, giving $DP^2$. The detour receives one at the start of each edge. If the second axis follows the transported frame, its control is $APA^{-1}$, giving $BAP^2$. The relative spinor $P^{-2}HP^2$ has constant scalar part $1/\sqrt2$. With the second control on the original laboratory axis the detour becomes $BPAP$. Since $A^{-1}nA=yi-xj+zk$, the real contrast with a maximally mixed spin is then

$$
C=\frac{1+K+(1-K)\cos\phi+(x-y)\sin\phi}{2\sqrt2},\qquad K=z^2-z(x+y).
$$

Assign $\phi=\pm\gamma\log p$ and average conjugate zeros with equal weights. The sine term drops out. Provided the catalogue's mean cosine differs from one, the axes giving the same laboratory and moving-frame readouts form the projective conic $X^2+Y^2+Z(X+Y)=0$, where $[X:Y:Z]$ denotes the axis. Resolving the phase sign and demanding agreement of the real contrast at every angle also imposes $x=y$, leaving $[0:0:1]$ and $[1:1:-1]$. Requiring the full relative spinors to agree instead imposes $A^{-1}PA=P$. For a pulse with $\sin(\phi/2)\ne0$ this leaves only $[0:0:1]$. Assigning the arithmetic angle to this auxiliary spin pulse is a coupling choice. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402220172)

<a id="mirror-arc-qomega-charge-ladder"></a>

**Which gaps can a 64-slot cell bridge as a phase reference?** In the [common-phase comparison](#mirror-arc-qomega-paired-zero-reference), let the signal have unit exposure and the reference have a set $S$ of integer charges. A common uniformly unknown phase $\phi$ acts by $e^{ij\phi}$ in charge sector $j$. Choose one unit vector in each occupied sector, with amplitude magnitude $a_j$ and $\sum a_j^2=1$. In each total-charge block the difference between the two signal hypotheses has only the off-diagonal coupling of magnitude $b a_j a_{j-1}$ between $|0,j\rangle$ and $|1,j-1\rangle$. The optimal equal-prior success probability is $(1+b\sum_j a_ja_{j-1})/2$. If the longest consecutive run in $S$ has $\ell$ charges, the maximum of the sum is $\cos(\pi/(\ell+1))$. It is the Rayleigh quotient of half the path adjacency matrix, whose top eigenvector is a sine wave on a longest run.

Assign the six binary places to the reference. Unit exposure at each place gives charges $0,\ldots,6$ and a maximum visibility factor $\cos(\pi/8)$. Weights $1,2,4,8,16,32$ give $\cos(\pi/65)$ at total exposure $63$. Doubling all six weights preserves 64 distinct charges but leaves no adjacent pair, giving zero visibility for a unit signal. For $k\ge1$ unit places and pure rational projective amplitudes in the computational basis, attainment occurs exactly at $k=1,2,4$. The optimal sector norms satisfy $a_1^2/a_0^2=2+2\cos(2\pi/(k+2))$. For rational amplitudes this ratio is both rational and an algebraic integer, hence integral. The three possible $k$ have squared sector norms proportional to $[1,1]$, $[1,2,1]$, and $[1,3,4,3,1]$. For the last example, put three unit entries in each of the weight-one and weight-three sectors and a single entry of magnitude two in the weight-two sector. At six places integer amplitudes can approach the supremum. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401689017)

<a id="mirror-arc-qomega-face-vertex-orientation"></a>

**If an observer records one of a face's own vertices, what else recovers the face?** At level three [@thm-ou-octant-census-faces] gives $64$ faces, while [@thm-ou-octant-census-count] and [@thm-ou-octant-census-ray] give $45$ distinct generated vertex rays. By [@thm-ou-octant-census-primitive], every common natural divisor of the three actual integer coordinates is one. Supply encoder and decoder with the same preferred root axis. Use the integer triangular chart corresponding to the fan, with barycentric coordinate sum $q=2^n$ at depth $n$. On refinement double an old chart vertex and label each new chart vertex by the sum of its old endpoints. The actual fan retains old rays and uses its production edge sums for new rays. On a positive affine slice each edge-sum ray meets the relative interior of the corresponding edge, and joining the three points preserves the chart incidences.

Along the preferred axis one vertex of a small triangle has a coordinate different from the other two. Report its actual ray and one bit specifying whether its chart coordinate is higher or lower. To decode, let $h$ be the apex coordinate, taking $s=1$ for higher and $s=-1$ for lower. Its two neighbors on row $h-s$ are the opposite endpoints. At depth three the signs cover $36$ and $28$ faces respectively. Since $64>45$, reporting only a vertex cannot distinguish every face. Requiring equivariance under root-axis permutations also costs a setup choice. The central face $333$ has actual vertices $(2,3,3),(3,2,3),(3,3,2)$. A cyclic coordinate rotation preserves the face and cycles those three vertices. On a set of only one or two observer orientations that rotation must act trivially, precluding an equivariant choice of one incident vertex. Three preferred-axis orientations suffice, after which only the one per-face bit is needed. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402085537)

<a id="mirror-arc-qomega-leaf-holonomy-budget"></a>

**How much of the root octant's quarter-turn can be read after subdivision?** On each actual edge-sum leaf $f$ of the [root comparison](#mirror-arc-qomega-octant-sign-fringe), compare one direct short edge with the detour along the other two short edges to the same endpoint. Each leaf uses its own short arcs. Orient every leaf with the root. After either route, apply the same inverse direct-edge reference transport back to the launch vertex. Use the same orientation-preserving round transports between successive launch frames under both hypotheses and read only the spin. For a shared-edge pair, launch and close both comparisons at the same vertex of its common edge. On the unit sphere the relative parallel-transport angle is the leaf solid angle $A_f$. Take continuous spin lifts so the relative rotations share an axis. The two equal-prior hypotheses choose direct everywhere or detour everywhere, visiting each leaf once. Keep coherence within each group $B$, and prepare probes independently across groups. Write $s_B=\sum_{f\in B} A_f$. An equatorial spin minimizes the group output overlap at $\cos(s_B/2)$. An unrestricted final joint measurement attains
$$P=\frac{1+\sqrt{1-\prod_B\cos^2(s_B/2)}}2.$$
One coherent probe across all leaves has $\sum_f A_f=\pi/2$, hence $P=(1+1/\sqrt2)/2$ at every depth. Independent probes on all level-three leaves give approximately $0.553913$. Grouping each four production siblings gives approximately $0.601030$, the same as reading individual level-two parents.

If each probe can visit at most two faces with unrestricted transfers, pair the two largest areas first and continue in descending order. This attains $P\approx0.576013$: these grouped sums have largest possible partial sums in descending order, and $\log\cos(s/2)$ is concave. Requiring each pair to share an edge instead gives a bipartite graph with parts of sizes $36$ and $28$. Pairing $f,g$ saves $-\log(1-\tan(A_f/2)\tan(A_g/2))$ in log overlap. Interval weights and integer primal and dual assignment bounds certify the optimal $P\approx0.573135$, using $28$ adjacent pairs and eight singletons. Free transfers and shared-edge transfers are distinct specified probe access rules. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402490541)

<a id="mirror-arc-qomega-clifford-klein-descent"></a>

**Which bilateral rotors can act on the same Klein waist?** Write a unit quaternion as $q=z+w j$ and take the Clifford torus $|z|=|w|$. Right multiplication by $j$ sends $(z,w)$ to $(-w,z)$ and squares to the antipodal map. It acts freely and interchanges the two circle coordinates on the torus. The quotient by $\langle j\rangle$ contains an embedded flat Klein waist whose orientation double cover is the projective torus in $\mathbb{RP}^3$. This order-four identification specifies the extra throat operation. A §38.18 gate $q\mapsto a q\bar b$ acts on the right quotient $S^3/D$ precisely when $bD\bar b=D$. All eight right rotors send the $j$ axis to $i$ or $k$, so all 64 one-step gates change the fixed throat axis. All 64 remain distinguishable on the ambient projective double cover. Enlarge the right deck group to $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$ and every gate descends to the same three-dimensional quotient. The eight right rotors occupy just two cosets, giving 16 distinct ambient maps with four addresses apiece. The image of the original torus is still an embedded Klein bottle, and a gate may carry it to a different waist. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402751414)

<a id="mirror-arc-qomega-orientation-memory"></a>

**Orientation memory across the throat.** Give the direct and detour routes equal prior probability. If all leaves share one fair unrecorded orientation relative to the laboratory, the spin accumulates $\pm A$ with $A=\sum_f A_f=\pi/2$. An equatorial probe identifies the route with optimal probability $(1+\sin^2(A/2))/2=3/4$. The same upper bound holds for commuting parallel transports whose eigenphases lie on an arc of width $A$. If the hidden sign is redrawn independently on each face, the detour applies a phase flip there with probability $p_f=\sin^2(A_f/2)$. Separate leaf readouts detect every nonempty flip pattern and attain the optimum $1-\tfrac12\prod_f(1-p_f)$. One equatorial spin carried across the leaves records only the parity of the number of flips. On the actual $64$ faces the respective success probabilities are $0.505813$ and $0.505780$. A change of chart with its transition maps retained preserves the prediction. These experiments specify which orientation records the laboratory loses. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402588213)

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

**When does a tangent chosen by a zeta zero reveal the route?** `MODEL` Draw one positive zero ordinate $\gamma\le T$ uniformly with multiplicity and set the difference of the initial squared tangent components to $X=\cos(\gamma\log x)$. Use the [two octant transports with an undisclosed tangent](#mirror-arc-qomega-hidden-tangent-onset). Independently of the zero, draw one hidden final rotation uniformly from the twelve tetrahedral rotations. All copies share both draws.

`ARGUED` The [frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) gives the unit phase $x^{\rho-1/2}$. Write $N(T)$ for the number of ordinates in the sample and fix $x=p^{1/d}$ for a prime $p$. For odd $d\ge3$, the first nonzero limit for the difference of the two averaged densities scaled by $N(T)/T$ occurs at $2d$ copies. Each route-dependent coefficient on $t$ copies is an odd polynomial in $X$ of degree at most $\lfloor t/2\rfloor$. In the fixed-base Landau formula only integer prime powers $x^k$ contribute a main term, so the first harmonic to contribute is $k=d$. Put $C=(1+X)/2$ and $S=1-C$. Take $2d-2$ local Pauli readings on one axis and two on another. In the route order yielding $(C^{d-1}S-CS^{d-1})/3$, the coefficient at harmonic $d$ is $-1/(3\cdot4^{d-1})$ and the scaled reading tends to $\log p/(6\pi\sqrt p\,4^{d-1})$. For even $d\ge2$, every odd harmonic misses the integer prime powers, so the leading difference vanishes for each fixed number of copies. Finite-height readings can differ. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398076858)

<a id="mirror-arc-qomega-six-prime-same-spectrum"></a>

**Can scalar intensities at every zeta-zero phase recover an eight-slot state?** `MODEL` Use six primes $p\in\{2,3,5,7,11,13\}$ as switches, with $B$ the set of flipped primes. In this preparation the eight integer amplitudes $a_j$ are the coefficients of

$P_B(z)=(1+4z)\prod_{p\notin B}(1+pz)\prod_{p\in B}(p+z).$

`ARGUED` For $|z|=1$, $|1+pz|^2=|p+z|^2=1+p^2+2p\operatorname{Re}z$. Thus the $64$ addresses have identical positive intensity on the whole unit circle, including every phase $z=x^{\rho-1/2}$ supplied by the book's classical RH result [@thm-ou-ch03-imported-rh] for each nontrivial zeta zero $\rho$ and $x>0$.

`CERT` The common squared norm is $D=\sum_j a_j^2=67882926404$.

`MODEL` Prepare the rank-one density $aa^\ast/D$ and project onto $(1,\bar z,\ldots,\bar z^7)/\sqrt8$. Each slot has squared probe amplitude $1/8$. Multiply the off-diagonal entries in the slot basis by $1-\eta$ using the same $0\le\eta\le1$ for every address.

`ARGUED` The detection probability is $(1-\eta)|P_B(z)|^2/(8D)+\eta/8$ for every address. Reading the population of slot zero gives $(\prod_{p\in B}p)^2/D$, from which prime factorization recovers all six switches.

`CERT` The fully dephased linear entropy $1-\sum_j a_j^4/D^2$ takes exactly $64$ different values, with extrema numerically approximated by $0.57131$ and $0.61336$ (`NUM`). Estimating populations takes repeated preparations. These states agree in their spectral readings while retaining distinguishable internal populations. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398813859)

<a id="mirror-arc-qomega-prime-word-phase-slope"></a>

**What can an observer recover after the prime switches are concatenated?** `MODEL` Relative to the unflipped preparation, flipping prime $p$ contributes the unit-modulus transfer $h_p(z)=(p+z)/(1+pz)$. A word with signed net counts $n_p$ has transfer $\prod_p h_p^{n_p}$.

`ARGUED` Its complete complex transfer depends only on these six counts. Equality on the entire circle gives equal zero or pole orders at each $-p$, recovering the counts individually. The total winding reads $-\sum_p n_p$. At $z=e^{i\phi}$, the negative phase derivative relative to the unflipped reference reads $\sum_p n_p(p^2-1)/(p^2+1+2p\cos\phi)$ and adds under concatenation.

`CERT` Among the $64$ binary addresses, a single slope at $\cos\phi=0$ gives $64$ values with minimum gap $24/5185$. At $\cos\phi=1$ it gives $52$ values.

`ARGUED` Even arbitrary real weights are recovered from any six distinct sample cosines. The difference of two responses has a common-denominator numerator of degree at most five, so six roots force it to vanish; the different poles then identify each weight. The slope here is a derivative with respect to the phase setting. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398813859)

<a id="mirror-arc-qomega-spectral-centroid-map"></a>

**How does positivity of a zero spectrum reach the cell?** `MODEL` Fix a prime $p$. The book's classical RH result [@thm-ou-ch03-imported-rh] gives $z=p^{\rho-1/2}=p^{i\gamma}$. Use positive primitive representatives of the [64 vertex-sum centroid rays](#mirror-arc-qomega-centroid-gram-flats) in both encodings. Each ray is represented by the sum of the three vertices of its leaf. A negative ordinate supplies the conjugate of its positive partner, so equally weighted pairs give the real part of the positive-ordinate average. Average over one sample of positive zero ordinates with multiplicity and take the real inner product $\operatorname{Re}\mathbb E(f\bar g)$. Encode a centroid $v$ as $v_1+v_2z+v_3z^2$, and write $c_j=\mathbb E\cos(j\gamma\log p)$.

`ARGUED` The Gram matrix $H$ of the three axis images has diagonal entries $1$, adjacent entries $c_1$ and end-to-end entry $c_2$. Its determinant is $(1-c_2)(1+c_2-2c_1^2)=4\,\mathbb E[\sin^2(\gamma\log p)]\,\operatorname{Var}[\cos(\gamma\log p)]$.

`CERT` At $p=2$ the first two positive ordinates already give $0.12460375\pm8\cdot10^{-9}$.

`ARGUED` For any centroid triple with column matrix $V$, the identity $\det(V^\top H V)=\det(H)\det(V)^2$ holds. At base two on these first two ordinates the positive semidefinite $H$ has strictly positive determinant, so the real linear map is injective and $\operatorname{rank}(V^\top H V)=\operatorname{rank}(V)$. This preserves the ranks of all $684$ flat triples and all $40980$ independent triples.

`MODEL` Alternatively, choose the positive primitive coordinates of each $v$ and encode the multiplicative address $(2^{v_1}3^{v_2}5^{v_3})^{i\gamma}$.

`CERT` On the very same two ordinates the flat triple $[1:1:1],[3:1:1],[5:2:2]$ then has Gram determinant $0.7496831\pm6\cdot10^{-8}$. Both observations give positive semidefinite Gram matrices. Their explicit maps determine which incidences survive. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398737861)

<a id="mirror-arc-qomega-spectral-octant-holonomy"></a>

**How do a route clock and the transport angle respond to a spectrum of zeros?** `MODEL` In the [linear three-phase encoding](#mirror-arc-qomega-spectral-centroid-map), assume $H$ is positive definite for the spherical construction.

`ARGUED` For fixed $p$, since $b_T=N(T)/T\to\infty$, the Landau formula below gives $H\to I$ and hence positivity for all sufficiently large cutoffs.

`MODEL` Run its shorter great-circle arcs at unit speed on the unit sphere.

`ARGUED` From the first axis to the second, taking the detour through the third adds exactly $\ell=\arccos c_2$ to the travel time. Orient axes one, two and three positively. Closing the first-to-second-to-third route back to the first gives positive area; the detour followed by the inverse direct route gives the opposite sign. The positive area represents the parallel-transport angle modulo one turn and equals $\Omega=2\operatorname{atan2}(\sqrt{\det H},1+2c_1+c_2)$. Use all positive ordinates $0<\gamma\le T$, fix the prime $p$, and put $b_T=N(T)/T$ and $a=\log(p)/(2\pi)$. The fixed-base Landau formula gives $b_T c_j\to-a/p^{j/2}$. Near the orthogonal octant, $\Omega-\pi/2=-2c_1-c_2+O(\max_j|c_j|^2)$ and $\ell-\pi/2=-c_2+O(|c_2|^3)$, with $j=1,2$. The direct and detour times are $\arccos c_1$ and $\arccos c_1+\arccos c_2$. Subtracting their baselines $\pi/2,\pi$ and multiplying by $b_T$ gives respective limits $a/\sqrt p$ and $a(1/\sqrt p+1/p)$. Thus $b_T(\ell-\pi/2)\to a/p$ and $b_T(\Omega-\pi/2)\to a(2/\sqrt p+1/p)$. The ratio of the two corrections tends to $1+2\sqrt p$. The squared volume factor changes at second order, with $b_T^2(1-\det H)\to a^2(2/p+1/p^2)$.

`NUM` For $p=2$ and the first 100,000 positive ordinates, the observed correction ratio is about $4.040395$, compared with its limit of about $3.828427$. The timing uses the specified unit-speed convention. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398737861)

<a id="mirror-arc-qomega-zero-phase-coherent-sampling"></a>

**How many real amplitudes can the positive-zero phases sample?** `MODEL` Give the detector a common phase reference and read both real and imaginary parts of the real-coefficient polynomial $P(z)=\sum_{j=0}^{d-1}v_j z^j$ at each $z=2^{i\gamma}$.

`ARGUED` For $d=2n$, fewer than $n$ positive ordinates provide fewer than $d$ real linear readings. If the $n$ phases are nonreal and have distinct real parts, zero readings force $P$ to vanish at all of them and their conjugates. Its degree is at most $2n-1$, so every coefficient vanishes.

`CERT` An interval check on the zero table shows that the first four positive ordinates distinguish any eight real amplitudes, and the first 32 distinguish any 64 real coefficients. Here each coefficient is an independent linear input.

`NUM` With exactly those 32 ordinates, the base-ten logarithm of the normalized 64-dimensional Gram determinant is about $-202.8340$.

`CERT` With the first 100,000, the off-diagonal absolute row sums are all below $0.468$, so every measured squared norm lies between $0.532$ and $1.468$ times its input value. These readings retain phase. An intensity-only detector can exhibit the eight-slot ambiguity on the entire circle. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398737861)

<a id="mirror-arc-qomega-positive-zero-octant-rule"></a>

**Which positive zeros first allow the observer to restore three orthogonal phase axes?** `MODEL` At base two let $u_i=\cos(\gamma_i\log2)$, ordered by increasing positive zero ordinate. For real-coefficient inputs define $z_i=2^{i\gamma_i}$ and use the real inner product $\langle f,g\rangle=\operatorname{Re}\sum_i w_i f(z_i)\overline{g(z_i)}$. Equivalently, sample $z_i$ and $\overline{z_i}$ with weight $w_i/2$ each in the complex Gram matrix. Its $(j,k)$ entry for the power channels is $\sum_i w_i\cos((j-k)\gamma_i\log 2)$.

`ARGUED` For the channels $1,z,z^2$ to have Gram matrix exactly $I_3$, normalized nonnegative weights must satisfy $\sum_i w_i u_i=0$ and $\sum_i w_i u_i^2=1/2$. Choose ordinates $1,2,6$. On these three distinct nodes degree-two Lagrange interpolation gives $w_i=(1/2+u_ju_k)/[(u_i-u_j)(u_i-u_k)]$, where $j,k$ are the other two node indices.

`CERT` Interval arithmetic certifies that all three are positive, `NUM` approximately $0.31229,0.12252,0.56519$.

`ARGUED` Using the exact weights restores every dot product in the three-dimensional linear encoding, including the original octant edge lengths and quarter-turn holonomy.

`CERT` The first five nodes cannot do this. Their cosine range $[m,M]$ satisfies $-mM<0.055$, and every mean-zero distribution on that interval satisfies $\mathbb E u^2\le-mM$, below the required $1/2$. Thus the sixth ordinate gives the earliest prefix permitting this positive calibration. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398737861)

<a id="mirror-arc-qomega-positive-eight-phase-rule"></a>

**Once eight coefficients can be identified, how soon can all their distances be recovered isometrically?** `MODEL` Fix base two, retain complex amplitude readings and use normalized nonnegative sampling weights. The coefficients are real. Compute their Gram matrix using the real part of the weighted inner product on the measured amplitudes, equivalently by assigning half of each weight to each member of the conjugate pair.

`ARGUED` For the channels $1,z,\ldots,z^7$ to have Gram matrix $I_8$, their first seven cosine moments must vanish; these conditions also suffice.

`CERT` The first feasible prefix of positive zeros ends at ordinate 18. Choose indices $1,2,3,4,6,7,8,18$ and solve the normalization and seven moment equations for the eight weights. Interval linear algebra verifies that every component of their unique solution is strictly positive. The first 17 nodes have a direct exclusion certificate. Form the cosine polynomial with coefficients $-43618,-39865,0,0,1330,19528,12005$ at harmonics one through seven. Its value exceeds $9999$ at all 17 samples, so any normalized nonnegative average is positive; seven vanishing cosine moments would instead give it zero average.

`ARGUED` In this observation model the first four positive ordinates identify every eight-dimensional input, and the eighteenth gives the first opportunity to preserve every input length exactly. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398737861)

<a id="mirror-arc-qomega-positive-sixtyfour-rule"></a>

**Increase the input to 64 independent real amplitudes.** `MODEL` Encode channel $j$ by $z^j$, $0\le j<64$, and read complex amplitudes at conjugate zero phases. Assign half of a positive ordinate’s weight to each conjugate phase. The resulting Gram entry for channels $j,k$ is the weighted cosine moment of order $|j-k|$.

`CERT` At base two the first 32 positive ordinates identify every input. If one normalized nonnegative weight rule must preserve all input dot products exactly, the earliest available prefix ends at the 301st positive ordinate. For the upper bound, select 64 nodes in this prefix and solve for the cosine moments of orders zero through 63. An interval solve at the published ordinate errors certifies strictly positive weights. For the lower bound, the published integer coefficients give a cosine polynomial with zero constant term whose value exceeds 9985 on each of the first 300 nodes.

`ARGUED` Exact isometry would give zero for all 63 nonconstant cosine moments and hence zero mean for the polynomial, contradicting its pointwise positivity. This threshold concerns arbitrary inputs of 64 independent coefficients. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398737861)

<a id="mirror-arc-qomega-prime-cube-density-clocks"></a>

**Can eight octants share a zero-phase clock without leaving a trace in the density matrix?** Give the eight three-bit labels $u$ the addresses $a_u=2^{u_1}3^{u_2}5^{u_3}$ and start from their uniform coherent superposition. The book’s classical RH input [@thm-ou-ch03-imported-rh] supplies unit phases. Write $C_T(x)=N(T)^{-1}\sum_{0<\gamma\le T}\cos(\gamma\log x)$, counting positive ordinates with multiplicity. A shared clock draws two independent uniform signed ordinates $\gamma,\gamma'$ from the conjugate pairs and multiplies amplitude $u$ by $a_u^{i(\gamma-\gamma')}$. Independent clocks draw a fresh pair for each prime axis. After averaging, both matrices have eight diagonal entries equal to $1/8$. There are respectively $24,24,8$ ordered off-diagonal entries between labels differing in one, two or three bits. All one-bit entries agree. For multiple changed bits the shared retention is $C_T(a_u/a_v)^2$, while the independent retention is the product of $C_T(p)^2$ over the changed bits. Only prime powers contribute a leading term in the fixed-base Landau formula. Neither a multiple-bit address ratio nor its reciprocal can be an integer prime power. For both channels the excess purity $\operatorname{Tr}(\rho_T^2)-1/8$ multiplied by $(N(T)/T)^4$ therefore tends to $\frac18\sum_{p\in\{2,3,5\}}(\log p/(2\pi\sqrt p))^4$. Preparing an equal superposition of just the labels $000,110$ and testing return to that state distinguishes the channels. The calculated probabilities from the first hundred thousand zeros are approximately $0.500000000131$ and $0.50000975946$, with disjoint error intervals. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400031705)

<a id="mirror-arc-qomega-optimal-prime-launch-qubit"></a>

**What coherence advantage survives even if the departure memory is reoptimized for the prime clock?** Use the [three pairwise confusable directions](#mirror-arc-qomega-launch-rational-qubit) and a single equal-prior pair measurement. Dephasing acts on the Bloch ball by $(x,y,z)\mapsto(rx,ry,z)$. Let $d_*(r)$ be the largest achievable minimum pair distance among three output vectors. Three mutually confusable directions give the upper bound, and encoding the three slope comparison outcomes achieves any such triple’s performance on the full graph. The optimal worst-pair success is $P_*(r)=1/2+d_*(r)/4$.

The north pole, an equatorial point and the south pole give $d_*(r)\ge\sqrt{1+r^2}$. Order an optimal triple by vertical coordinate. Horizontal output distances are at most $2r$, so both adjacent vertical gaps are at least $h=\sqrt{1-3r^2}$. For $0\le r\le1/2$ the two outer states have vertical coordinates of magnitude at least $2h-1$, hence horizontal radii before dephasing at most $a=\sqrt{1-(2h-1)^2}=O(r)$. One adjacent vertical gap is at most $1$, and that pair has output distance at most $\sqrt{1+r^2(1+a)^2}$. The two bounds yield $P_*(r)=3/4+r^2/8+O(r^3)$. Draw two independent uniform conjugately paired zero ordinates by multiplicity and apply their relative base-two phase to the second slot. The classical RH input [@thm-ou-ch03-imported-rh] gives $r=(N(T)^{-1}\sum_{0<\gamma\le T}\cos(\gamma\log2))^2$. The fixed-base Landau formula gives the limit of $(N(T)/T)^4(P_*(r)-3/4)$ as $(\log2/(2\pi\sqrt2))^4/8$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400625570)

<a id="mirror-arc-qomega-exact-prime-launch-qubit"></a>

**Can the [optimal launch memory](#mirror-arc-qomega-optimal-prime-launch-qubit) be written exactly under strong dephasing?** Put $q=r^2$ and order the three input states by vertical coordinate. Compare the middle state with the highest one if its vertical coordinate is nonnegative, or with the lowest otherwise. Writing $z$ for the magnitude of the chosen outer coordinate, their vertical gap is at most $z$ and their horizontal output gap at most $r(1+\sqrt{1-z^2})$. Set $u=\sqrt{1-z^2}$. The minimum squared distance among any three output states is at most the maximum of $1-u^2+q(1+u)^2$ on $0\le u\le1$. For $q\le1/2$ that maximum is $1/(1-q)$, attained at $u=q/(1-q)$. Using this $u$, prepare the Bloch vectors $(-1,0,0)$ and $(u,0,\pm\sqrt{1-u^2})$. The first vector and each other vector achieve the bound in squared output distance. The remaining squared distance is $4(1-u^2)$, at least the bound for $q\le3/7$. On this interval the optimal worst-pair success is exactly $P_*(r)=1/2+1/(4\sqrt{1-r^2})$.

For the independent-draw base-two zero clock above, the first hundred thousand positive ordinates give the calculated value $P_*\approx0.750001455767$. Using classical RH [@thm-ou-ch03-imported-rh] and the fixed-base Landau formula, subtract the observed retention term $r^2/8$. Then $(N(T)/T)^8(P_*(r)-3/4-r^2/8)$ tends to $3(\log2/(2\pi\sqrt2))^8/32$. The quadratic term here uses the finite-cutoff value of $r$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400625570)

<a id="mirror-arc-qomega-prime-path-phase-bit"></a>

**Which bit of a zero phase matters to the octant parity detector?** For each preparation in the [binary experiment](#mirror-arc-qomega-parity-fixed-shot-minimax), draw uniformly and independently from positive ordinates $0<\gamma\le T$, with multiplicity. Impose the arm phase $\gamma\log p$ for a fixed prime $p$. Use $b=(1-\eta)/3$ for the rotation receiver and $b=(1-\eta)/2$ with the preceding mask. Conditioned on the zero, the output sign has mean $\epsilon b\cos(\gamma\log p)$. With the index hidden, correcting once for the known sign of the catalogue average gives bias $b|\mathbb E_T\cos(\gamma\log p)|$. A monitor reporting the sign of the cosine on each preparation lets us multiply it into the port sign before discarding the reference. The single retained bit then has bias $b\mathbb E_T|\cos(\gamma\log p)|$.

By the [book's frozen classical RH statement](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the [appendix C.1](appendix-c.md) Landau formula at $p$, the first cosine mean is asymptotic to $-(\log p)/(\sqrt p\log T)$. Applying the formula at each fixed $p^k$ gives circular equidistribution, so the second absolute mean tends to $2/\pi$. At fixed $b>0$ and error tolerance $0<\alpha<1/2$, the hidden-index majority count is therefore asymptotic to $[\Phi^{-1}(1-\alpha)]^2 p(\log T)^2/[b^2(\log p)^2]$, with $\Phi$ the standard normal distribution function. The sign-corrected count stays bounded. On the first 100,000 positive ordinates use intervals of radius $3\cdot10^{-9}$ and take $\eta=0,\ p=2$. Interval enclosures of the binomial tails certify the $5\%$ thresholds. The bare rotation receiver needs $7135$ or $63$ preparations with the sign hidden or corrected. The masked receiver needs $3171$ or $27$, respectively. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401544880)

<a id="mirror-arc-qomega-matched-filter-prime-bias"></a>

**The [internal reference filter](#mirror-arc-qomega-unknown-phase-pilot-threshold) has nonnegative intensity at every phase. On which side of the circle average does zero sampling place it?** Put $m=M-1$ and evaluate the filter at its own target. Up to a factor of unit modulus it gives $P_{XY}(t)=\prod_j\prod_{d=1}^j(1-t^d)$, taking $j=X,m-X,Y,m-Y$ with multiplicity. Before common measurement scaling the intensity is $H=|P_{XY}|^2=h_0+\sum_{k\ge1}h_k(t^k+t^{-k})$, a finite sum with uniform circle average $h_0$. Fix a prime $p$, use classical RH [@thm-ou-ch03-imported-rh] for $t=p^{i\gamma}$, and average positive ordinates $0<\gamma\le T$ with multiplicity. Applying the fixed-base Landau formula to each $p^k$ gives the limit of $(N(T)/T)(\mathbb E_T H-h_0)$ as $-(\log p/\pi)\sum_{k\ge1}h_k p^{-k/2}$. The Fourier sum has an exact sign in the following field, and the negative prefactor reverses it for the centered limit. The field is $\mathbb Q(\sqrt p)$.

Identify each coordinate with its reflection about $m/2$ and allow the two axes to exchange. Of the $105$ classes for $M=27,p=2$, the centered limit is positive on $41$ and negative on $64$. Of the $136$ classes for $M=32,p=13$, it is positive on $21$ and negative on $115$. For the first hundred thousand positive zeros on the $27$-grid, $\mathbb E_T H/h_0$ is about $0.72566$ at $(0,0)$ and $1.04931$ at $(2,10)$. The same arithmetic input and nonnegative measurement allow opposite centered biases. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401103902)

<a id="mirror-arc-qomega-six-prime-frame-harmonics"></a>

**Which path phases can six prime registers retain?** Set $P=\{2,3,5,7,11,13\}$ and assign the six-bit address $a$ its squarefree product $m_a=\prod_j p_j^{a_j}$, acting by $m_a^{i\gamma}$ at zero ordinate $\gamma$. Give the signal the phase $s^{i\gamma}$ for positive rational $s$. Sample conjugate zeros up to height $T$ symmetrically, and put $C_T(x)=\mathbb E_T\cos(\gamma\log x)$. For reference amplitudes $u_a$, the difference of the parity densities has off-diagonal blocks $bK$ and its adjoint, with $K_{ab}=u_a\overline{u_b}C_T(m_a/(s m_b))$. The optimal single-trial success probability is $(1+b\|K\|_1)/2$, where $\|\cdot\|_1$ is the sum of singular values. By the [frozen classical RH input](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the fixed-frequency formula in [appendix C.1](appendix-c.md), only edges $m_a=s m_b$ survive in the limit. An in-frame prime gives $32$ disjoint edges and a ratio of two distinct in-frame primes gives $16$. Equal weights on one edge attain the optimal visibility factor $1/2$. A prime square or an absent prime gives no exact matches. Assigning the same primes as [integer weights of one phase](#mirror-arc-qomega-charge-ladder) instead yields the longest run $7,\ldots,34$ and unit-signal optimum $\cos(\pi/29)$.

A missing harmonic still has a finite-height response. For an absent prime $\ell$, only $a=b$ can give a prime-power frequency or its reciprocal, so $\|K\|_1\sim(\log\ell)/(\sqrt\ell\log T)$ for every normalized reference. For $s=p^h$ with $p\in P,\ h\ge2$, the leading matrix splits by the five other bits. After removing the common factor $-(\log p)/(p^{h/2}\log T)$ each occupied two-dimensional block has rank one. Writing $x=|u_0|^2,y=|u_1|^2$, its singular value is $\sqrt{(x+py)(x+y/p)}$, largest at $x=y$ for fixed $x+y$. Relative to one occupied address the sharp leading gain is $(p+1)/(2\sqrt p)$, attained with just one balanced pair. On the first 100,000 positive ordinates and their conjugates, the balanced-pair factor at $13^2$ is approximately $0.045714$, against $0.023455$ with a single occupied slot. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401718717)

<a id="mirror-arc-qomega-rh-shared-orientation"></a>

**How far does a single prime phase survive refinement?** Sample a positive zero ordinate $0<\gamma\le T$ uniformly with multiplicity and set $z=\cos(\gamma\log p)$. Assign probability $(1+z)/2$ to positive spin transport on each face. This coupling specifies the experiment. The [classical RH input](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the [Landau formula in Appendix C.1](appendix-c.md) give the average of each fixed prime-power harmonic. Carry one equatorial spin successively through faces of areas $A_f$ and write $F(z)=\prod_f(\cos A_f+i z\sin A_f)$. If a single zero drives conditionally independent orientations on all faces, the coherence is $\mathbb EF(z)$. Fresh independent draws of the zero and orientation on each face give $F(\mathbb Ez)$. Both preparations have the same one-face orientation distribution. In the equal-prior route experiment the optimal final readout has success probability $1/2+|1-c|/4$ for coherence $c$. With the first 100,000 positive ordinates, $p=2$, and the actual 64 leaves, these two probabilities are $0.630127$ and $0.523395$. As the prime phase becomes equidistributed and the maximum leaf area vanishes with total area $\pi/2$, the respective coherences tend to $J_0(\pi/2)$ and $1$. The corresponding success probabilities tend to $0.631999696$ and $1/2$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402669875)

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

<a id="mirror-arc-qomega-bell-return-field"></a>

**How much of the shortest-arc field survives one Bell-return reading?** `MODEL` Prepare a maximally entangled spin pair. Send the first spin around the shortest-edge boundary of a leaf face, retain the other as a reference, then project back onto the original Bell state.

`ARGUED` For the closed spin transport $U_f$, the return probability is $\kappa_f=|\operatorname{tr}U_f/2|^2=\cos^2(\Omega_f/2)$, where $\Omega_f$ is the spherical excess. For integer vertices $a,b,c$ write $A=a\cdot a,B=b\cdot b,C=c\cdot c$, $D=\det[a,b,c]$, and $X=\sqrt{ABC}+(a\cdot b)\sqrt C+(b\cdot c)\sqrt A+(c\cdot a)\sqrt B$. The solid-angle formula gives $\kappa_f=Y/(1+Y)$ for $Y=X^2/D^2$. All three edge dot products of each depth-three face are positive. The radical expansion of $Y$ therefore has positive coefficients and contains the three square classes generating the [projective field of the face](#mirror-arc-qomega-six-prime-transport-field). Changing the sign of any such generator lowers $Y$. Every conjugate is still a nonnegative square, so the same sign change lowers $\kappa_f$. A mixture of faces with strictly positive rational sampling probabilities consequently has a mean return probability generating the compositum of the supported face fields.

`NUM` For all $64$ faces sampled uniformly the probability is about $0.99981730880844$. `ARGUED` The exact probability has degree $64$ over $\mathbb Q$.

`CERT` Three faces are necessary and sufficient to attain that degree: in upstream order with corners $0,1,2$ and central child $3$, one example is $001,011,301$. Exactly $1080$ three-face subsets suffice. Finite trials give an estimate of this exact probability. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399414202)

<a id="mirror-arc-qomega-bell-field-twelve-faces"></a>

**Which lost faces shrink the field of the mean return probability?** `MODEL` In the [Bell-return experiment](#mirror-arc-qomega-bell-return-field), give every retained face a strictly positive rational weight, with total weight one.

`ARGUED` A radical sign change fixes the mean precisely when it fixes every retained face field.

`CERT` Among the $63$ nonidentity sign changes of the six prime radicals, the largest fixed set has $52$ faces. Only the sign change of $\sqrt{11}$ attains it.

`ARGUED` Deleting any eight faces, or even any eleven, therefore leaves a mean generating the full six-prime field.

`CERT` There is a unique smallest loss that shrinks it: delete the twelve faces $3ij$ with $i\ne j$ and $i,j\in\{0,1,2,3\}$ in upstream branch order. The remaining $52$ faces generate $\mathbb Q(\sqrt2,\sqrt3,\sqrt5,\sqrt7,\sqrt{13})$ of degree $32$. Three suitably chosen faces can already generate the full field; retaining $53$ guarantees it for every choice. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399414202)

<a id="mirror-arc-qomega-bell-composed-monitoring"></a>

**When should a detector read a spin that traverses all 64 faces?** `MODEL` For each face of the [shortest-arc Bell experiment](#mirror-arc-qomega-bell-return-field), take a connector from one common base point, follow the positively oriented boundary, and retrace the connector using inverse transport.

`ARGUED` Each based loop rotates about the same base normal through the face's spherical area $\Omega_f$. The faces partition the octant, so $\sum_f\Omega_f=\pi/2$.

`MODEL` Prepare a maximally entangled spin pair, send its first spin around all these loops in sequence, and keep the second as a reference.

`ARGUED` Projecting onto the original Bell state only at the end succeeds with probability $\cos^2((\sum_f\Omega_f)/2)=1/2$. If a binary projection follows every loop and every test must pass, the probability is $\prod_f\kappa_f\approx0.9883737138$, with $\kappa_f=\cos^2(\Omega_f/2)$. Making the same measurements but keeping only the last outcome gives a final pass probability of $(1+\prod_f(2\kappa_f-1))/2\approx0.9884391838$. `NUM` Evaluating the two finite products gives the displayed decimal approximations.

`ARGUED` After each unread measurement the two accessible orthogonal Bell states exchange populations with probability $1-\kappa_f$. The final-outcome event includes records that left the initial state and subsequently returned. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7399682045)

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
