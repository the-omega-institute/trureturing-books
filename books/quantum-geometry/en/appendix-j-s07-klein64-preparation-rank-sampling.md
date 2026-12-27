# J.7 Sampling preparation ranks in the disk and the ellipse {#sec-klein64-preparation-rank-sampling}

Each step of the two-sheet channel multiplies the coherence coordinate by the retention factor and reverses the difference in sheet weights. Give equal weight to points of least common denominator exactly $D$ in the open input disk and map them to the output ellipse. As $D$ grows, the fraction requiring a rank-two input tends to $1/3$. The direct output experiment below fixes the cumulative retention at $r^n=1/2$, samples every point of least common denominator exactly $D$ in the strict output ellipse, and exhibits three denominator windows with limits $1/12$, $19/36$, and $5/12$. The dyadic grid provides a second comparison. Its value $17/24$ at two steps uses cumulative retention $1/4$, so it is a different sampling experiment. [The channel formula in §39.11.3](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3)

## Reading the preparation rank from the radial deficit {#sec-klein64-rank-predicate}

Write the two-sheet marginal as $S(x,z)=\tfrac12\begin{pmatrix}1+z&x\\x&1-z\end{pmatrix}$. Take a rational retention factor $0<r\le1$ and an integer depth $n\ge1$. With gate labels discarded, the uniform two-sheet channel sends input coordinates $(x,z)$ to $(X,Z)=(r^n x,(-1)^n z)$, with full output matrix $S(X,Z)\otimes I_4/4$. The minimum preparation rank is the smallest matrix rank of a real, rational-entry, positive semidefinite trace-one input producing this entire output. Embedding $S(x,z)$ on the span of the same basis coordinate on each sheet gives a rational input of rank at most two. A rank-one input exists exactly when $1-x^2-z^2$ is a sum of three rational squares. Positive retention makes the deficit uniquely determined by the output. [Rational pure-state reachability and complete dephasing](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#prop-ch39-klein64-rational-pure-reachability)

**How many rational coordinates does each sheet need?** Keep the normalized two-sheet Gram readout and vary the payload multiplicity from four to any positive integer $k$ (the proposition below also lists the degenerate case $k=0$, where no point can be read out). The input partial trace over the payload gives $S(x,z)$. The readout still sends $(x,z)$ to $(X,Z)=(r^n x,(-1)^n z)$ and returns $S(X,Z)\otimes I_k/k$. Write $\Delta=1-x^2-z^2$ for the radial deficit. We compare preparation images on the closed input disk. A rotation lift uses one rational orthogonal matrix to realize the given rotation at every point of the affine output plane.

::: {.proposition #prop-ch39-klein64-payload-multiplicity title="Rational rank-one image for each number of payload coordinates" lean="D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64PayloadGramImage.pure_image_classification"}
Let $k\ge0$ be the number of rational payload coordinates per sheet. For rational $x,z$, there are $a,b\in\mathbb Q^k$ with $L=\|a\|^2+\|b\|^2>0$ and Gram readout $x=2a\cdot b/L$, $z=(\|a\|^2-\|b\|^2)/L$ exactly when the condition in the table holds. Then $(x,z)$ is rank-one preparable with $k$ coordinates per sheet.

| Coordinates per sheet $k$ | Rank-one preparation condition |
| --- | --- |
| $0$ | Never |
| $1$ | $\Delta=0$ |
| $2$ | $\Delta$ is a rational square |
| $3$ | $\Delta$ is a sum of three rational squares |
| $4$ | $\Delta$ is a sum of three rational squares |
| $k\ge5$ | $x^2+z^2\le1$ |
:::

::: {.proof #pf-ch39-klein64-payload-multiplicity}
A rational rank-one input is the normalized outer product of a nonzero rational column $(a,b)$. Any nonzero column of the input matrix spans its rational image line. For $a,b\in\mathbb Q^k$, put $L=\|a\|^2+\|b\|^2$. The Gram readout gives $x=2a\cdot b/L$ and $z=(\|a\|^2-\|b\|^2)/L$, so
$$
\Delta=\frac{4}{L^2}\bigl(\|a\|^2\|b\|^2-(a\cdot b)^2\bigr).
$$
The parenthesis vanishes for $k=1$ and is the square of the two-dimensional determinant for $k=2$. Conversely, for $z>-1$, use $(a,b)=(1,x/(1+z))$ or $a=(1,0)$ and $b=(x,s)/(1+z)$ with $s^2=\Delta$, respectively. At the negative pole $(0,-1)$ take $a=0$ and $b=e_1$ for any $k\ge1$.

For $k=3$ the three coordinates of $u=2(a\times b)/L$ give $\Delta=\|u\|^2$. Conversely, for $z>-1$ and such a rational $u$, choose a nonzero rational vector $a\perp u$ and take $b=(xa+u\times a)/(1+z)$. Then $a\cdot b=x\|a\|^2/(1+z)$ and $\|b\|^2=(1-z)\|a\|^2/(1+z)$, giving the required readout. For example, at $(x,z)=(1/2,0)$, take $u=(1,1,1)/2$ and $a=(1,-1,0)$. The cross-product formula gives $b=(1,0,-1)$. The deficit $3/4$ is a nonsquare and sums three copies of $(1/2)^2$. It separates three and four coordinates from one and two.

For $k=4$, use the rank-one reachability theorem cited above. With $r=1$ and depth two, the output coordinates equal $(x,z)$, so the theorem gives exactly the three-square test. For $k\ge5$, write $\Delta=p/q$ with integers $p\ge0$, $q>0$. Lagrange's four-square theorem represents $pq$ by four integer squares, and dividing by $q^2$ gives $\Delta=\sum_{j=1}^4u_j^2$. For $z>-1$, take $a=e_1$ and $b=(x,u_1,u_2,u_3,u_4,0,\ldots)/(1+z)$. At $(x,z)=(0,1/4)$ the deficit $15/16$ is $(3/4)^2+(1/2)^2+(1/4)^2+(1/4)^2$. Since $15\equiv7\pmod 8$, the integer criterion below rules out a sum of three rational squares. This point makes the image strictly larger for $k\ge5$. For $k=0$ the Gram matrix vanishes and gives no point. The full proof is checked by the Lean kernel.
:::

**Rotation lifts on the whole plane.** The frozen theorem [`liftsRotation_iff`](lean:D5/S3/Quantum/AURICOmega/OutputPlane/Klein64PayloadRotationLift.liftsRotation_iff) states that with $k\ge1$ coordinates per sheet, the rational linear map $(Z,X)\mapsto(cZ-sX,sZ+cX)$ of the coordinate column is realized on the whole output plane by one rational orthogonal matrix exactly when $c^2+s^2=1$ and either $k$ is even or $2(1+c)$ is a rational square. The construction (a manual derivation, not necessarily the route of the Lean proof) is as follows. Write $v=Z+iX$ and $B(v)=\begin{pmatrix}Z&X\\X&-Z\end{pmatrix}$. Given a rational rotation $\rho=c+is$ with $c^2+s^2=1$, let $H$ be the rational matrix of complex multiplication by $1+\rho$, or by $i$ if $\rho=-1$. Then $H^TH=dI_2$ with $d=2(1+c)$ or $d=1$, respectively. Direct multiplication gives $HB(v)H^{-1}=B(\rho v)$. After removing $H\otimes I_k$ from a lift, the remaining matrix must commute with both $B(1)\otimes I_k$ and $B(i)\otimes I_k$. The first forces the off-diagonal blocks to vanish and the second makes the diagonal blocks equal. Thus the lift has the form $H\otimes C$ and orthogonality requires $C^TC=d^{-1}I_k$. For even $k$, use $k/2$ copies of $H/d$ down the diagonal of $C$. For odd $k$, $(\det C)^2=d^{-k}$ forces $d$ to be a rational square, in which case $C=I_k/\sqrt d$ works. The quarter turn $\rho=i$ gives $d=2$, ruling out a lift of this whole-plane rotation for every odd $k$.

**Why four coordinates (manual derivation).** Even $k$ lifts every rational rotation, while odd $k$ fails already for the quarter turn. The frozen theorem [`samePureImage_iff`](lean:D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64PayloadGramImage.samePureImage_iff) states that the multiplicities whose rank-one image equals the four-coordinate image are exactly $k=3$ and $k=4$ (the general coordinate count in [§38.12.6](ch38-s12-spacetime-motion-equivalence-and-memory-schur-split.md#sec-ch38-12-rational-memory-overhead) explains why the two agree). Hence $k=4$ is the unique multiplicity that gives the four-coordinate rank-one image and lifts every rational rotation.

Rational points on the circle have zero deficit and preparation rank one. The counts use the open disk and its corresponding open ellipse. At full dephasing, $r=0$, the reachable region collapses to the closed segment $X=0,\ |Z|\le1$. Every rational output on it, including both endpoints, has preparation rank one. The rank-two locus is empty there, and the ellipse sampling laws apply to $r>0$.

For $(x,z)=(a/T,b/T)$ with integers $a,b$ and positive integer $T$, the deficit inside the open disk is $C/T^2$, where $C=T^2-a^2-b^2>0$. The minimum rank is two exactly when $C$ has the forbidden form $4^j(8m+7)$ with $j,m\ge0$. For other positive integers $C$, Legendre's three-square theorem gives a sum of three integer squares. Dividing by $T^2$ gives the rational representation. Conversely, a rational representation of $C/T^2$ would give an integer representation of $L^2C$ after clearing denominators, for some positive integer $L$. Multiplication by $L^2$ preserves the forbidden form. Write $L=2^t u$ with $u$ odd, so $u^2\equiv1\pmod8$ and $4^t$ simply changes the power of four. In any three-square representation of a forbidden integer, reduction modulo four forces all three bases to be even each time a factor of four is removed. After removing all such factors, three squares with residues $0,1,4$ cannot sum to $7$ modulo eight. The test thus works with any common denominator. [Steve Fan, *On Geometric Proofs of Theorems on Sums of Squares*, Theorem 5.1](https://stvfan.github.io/files/expositions/On%20Geometric%20Proofs%20of%20Theorems%20on%20Sums%20of%20Squares.pdf#page=6)

## Sharp identification by two strict outputs {#sec-klein64-sharp-retention-identification}

Given two exact target pairs $(X,Z)$, ask which effective retention $m$ allows each target its own rational pure preparation with two coordinates per sheet.

::: {.theorem #thm-klein64-sharp-retention-identification title="Sharp identification by two strict outputs" lean="D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64SharpRetention.two_outputs_identify D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64SharpRetention.prescribed_outputs_strict D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64SharpRetention.single_output_infinitely_many"}
For every rational $0<m_*\le1$, set
$$
(X_1,Z_1)=\left(\frac{25m_*}{33},\frac{8}{33}\right),
\qquad
(X_2,Z_2)=\left(\frac{3m_*}{5},0\right).
$$
For a rational $m\in(0,1]$, let $\Delta_i(m)=1-(X_i/m)^2-Z_i^2$. The two targets independently admit rational pure preparations with two coordinates per sheet at the common retention $m$ if and only if $m=m_*$. Both deficits are positive there. Any single target that admits such a preparation with positive deficit at one rational retention admits it with positive deficit at infinitely many rational retentions.
:::

::: {.proof #pf-klein64-sharp-retention-identification}
Put $t=1/m$, $t_*=1/m_*$, and $s=t/t_*=m_*/m$. The two-coordinate preparation criterion [@prop-ch39-klein64-payload-multiplicity] turns the two preparation conditions into the requirement that
$$
\frac{41}{25}-s^2
\quad\text{and}\quad
\frac{25}{9}-s^2
$$
are rational squares, allowing zero. At $s=1$ their positive square roots are $4/5$ and $4/3$, so the deficits have positive square roots $20/33$ and $4/5$.

For the converse, set $x=225s^2$. The two square conditions imply that $x$, $369-x$, and $625-x$ are rational squares. The square root of their product gives a rational ordinate on
$$
D:\qquad Y^2=x(x-369)(x-625).
$$
The fixed source proves rank zero by two-isogeny descent in the section “Two strict outputs suffice, and this number is minimal.” The invertible change $x=4U+333$, $Y=8V+4U+4$ gives
$$
V^2+UV+V=U^3+U^2-6170U+54695.
$$
LMFDB 1230.f6 independently records rank zero and torsion $\mathbb Z/2\mathbb Z\oplus\mathbb Z/4\mathbb Z$ for this equation, so there are exactly eight rational points. Substitution verifies all eight in the original coordinates.
$$
D(\mathbb Q)=\{\infty,(0,0),(369,0),(625,0),(225,\pm3600),(1025,\pm16400)\}.
$$

The physical range $m\in(0,1]$ gives $s\ge m_*>0$, hence $x\ge225m_*^2>0$. The inverse is $m=15m_*/\sqrt{x}$ with the positive square root. The square conditions also give $x\le369$. The integer $369$ lies between $19^2$ and $20^2$, so it cannot be a rational square. This leaves $x=225$, giving $s=1$ and $m=m_*$.

For one target admitting a strict preparation with $X\ne0$, write $A=(1-Z^2)/X^2$ and $y^2=(1-(X/m)^2-Z^2)/X^2$. Then rational retentions are the rational points with $t=1/m\ge1$ on $t^2+y^2=A$. A strict rational point has $y\ne0$, and the second intersections of rational-slope lines through it give dense rational points on the circle. Since $y\ne0$ there, a nearby arc has larger $t$. Infinitely many distinct rational $t$ on this arc give distinct strict retentions. If $X=0$, the deficit is independent of $m$, so infinitely many rational retentions are immediate.

[Fixed written source](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/6dd4c8799bded2bd9069e6ad085e9e5aa62173bc#file-simultaneous-retention-effective-md) · [Independent LMFDB record](https://www.lmfdb.org/EllipticCurve/Q/1230/f/6)
:::

## Choosing the input denominator {#sec-klein64-input-denominator}

::: {.proposition #prop-ch39-klein64-exact-denominator-rank title="Rank-two fraction at an arbitrary exact input denominator" status="written-proof" proof="pf-ch39-klein64-exact-denominator-rank" repository="https://github.com/the-omega-institute/trureturing-books" source="§39.11.3, sampling preparation ranks across denominators" request="https://github.com/the-omega-institute/trureturing-requests/issues/1526"}
Fix a rational retention factor $0<r\le1$ and an integer depth $n\ge1$. For each integer $D\ge2$, sample each rational point in the open unit disk with least common denominator exactly $D$ once and send it through the uniform two-sheet channel. The fraction of outputs whose minimum preparation rank is two is
$$
\frac13+O\!\left(\frac{\log^2(2D)}{D}\right).
$$
The implied constant is independent of $D,r,n$.
:::

::: {.proof #pf-ch39-klein64-exact-denominator-rank}
Let $A(T)$ count all integer points in the open disk $a^2+b^2<T^2$, and let $B(T)$ count those for which $C=T^2-a^2-b^2$ has the forbidden form. Both counts initially allow common factors. For any fixed modulus $d$, each pair of residue classes contains $\pi T^2/d^2+O_d(T)$ points. Tile the plane by squares of side $d$ centered on the points of that class. The disk and the union of tiles whose centers lie in the disk can differ only within a fixed distance of the circle, a region of area $O_d(T)$. In particular, $A(T)=\pi T^2+O(T)$.

**Odd radius.** When $T$ is odd, two odd coordinates give $C\equiv7\pmod8$ and contribute $\pi T^2/4+O(T)$. Two even coordinates give $C\equiv1$ or $5\pmod8$ and contribute nothing. Fix an even $b$ and consider odd $a$. If $b\equiv2\pmod4$, then $C\equiv4\pmod8$, so only $j=1$ can occur. If $4\mid b$, then $8\mid C$, so only $j\ge2$ can occur. For each applicable $j$ the condition is
$$
a^2\equiv T^2-b^2-7\cdot4^j\pmod{8\cdot4^j}.
$$
The right-hand side is one modulo eight and has exactly four roots modulo $2^s$ for $s=3+2j$. The kernel of squaring on the odd units consists of the solutions of $u^2\equiv1$. Exactly one of $u-1,u+1$ is divisible by two only once, so the other must be divisible by $2^{s-1}$. The classes $u\equiv\pm1\pmod{2^{s-1}}$ give four solutions modulo $2^s$. The image of squaring therefore has $2^{s-3}$ elements, all congruent to one modulo eight, which exhausts those classes. Each $j$ thus accounts for a fraction $4/(8\cdot4^j)$ of all integer positions in the row. The classes for different $j$ are disjoint because they fix different valuations of $C$. The two types of even rows have densities $1/8$ and $\sum_{j\ge2}4/(8\cdot4^j)=1/24$.

Extend the row length $L_T(b)=2\sqrt{T^2-b^2}$ by zero outside the disk. The actual count of a residue class in the open row interval differs from its length divided by the modulus by $O(1)$, including when an endpoint is an integer. Since $0<C\le T^2$, the largest possible exponent is $J=\lfloor\log_4(T^2)\rfloor$. The number of contributing indices is $O(\log(2T))$, so the accumulated counting error per row has that same bound. Extending the density sum to infinity adds at most $O(L_T(b)\,4^{-J})=O(1/T)$. The row-length function has total variation $4T$, so on each fixed class modulo four the row lengths sum to $\frac14\int_{\mathbb R}L_T(y)\,dy+O(T)=\pi T^2/4+O(T)$. To see the error bound, compare four times each sampled length with the integral over its interval of width four. The error is bounded by four times the variation on that interval. The contribution from odd $a$ and even $b$ is therefore $(1/8+1/24)\pi T^2/4+O(T\log(2T))$. Swapping the coordinates gives the same count, so mixed parities contribute $\pi T^2/12+O(T\log(2T))$. Together the contributions give $B(T)=\pi T^2/3+O(T\log(2T))$.

**Even radius.** Two odd coordinates give $C\equiv2$ or $6\pmod8$. With exactly one odd coordinate, $C$ is odd and is seven modulo eight exactly when the even coordinate is congruent to $T$ modulo four. The four resulting pairs of residue classes contribute $\pi T^2/4+O(T)$. Halving two even coordinates gives a point in the disk of radius $T/2$, and dividing $C$ by four preserves the forbidden form. This part contributes exactly $B(T/2)$. Subtracting $\pi T^2/3$ from the recurrence $B(T)=\pi T^2/4+B(T/2)+O(T)$ leaves the error at half the radius plus $O(T)$. Iterating down to the odd part of $T$ sums the linear errors to $O(T)$. The odd-radius estimate then gives the same uniform bound.

**Exact denominator.** The least common denominator of $(a/D,b/D)$ is $D/\gcd(a,b,D)$. Cancelling the common divisor gives that denominator, and any further reduction would require a prime that still divides both numerators and the denominator. Select the primitive pairs pointwise with $\mathbf 1_{\gcd(a,b,D)=1}=\sum_{e\mid\gcd(a,b,D)}\mu(e)$, where $\mu$ is the Möbius function. For each $e\mid D$, the points with both coordinates divisible by $e$ biject with the integer points in the open disk of radius $D/e$ after dividing both coordinates by $e$. Multiplication or division of the deficit numerator by $e^2$ preserves the forbidden form. Thus the rank-two count is $\sum_{e\mid D}\mu(e)B(D/e)$ and the total count is $\sum_{e\mid D}\mu(e)A(D/e)$. Both main terms use
$$
J_2(D)=\sum_{e\mid D}\mu(e)(D/e)^2=D^2\prod_{\ell\mid D,\ \ell\ \mathrm{prime}}(1-\ell^{-2})\ge D^2/\zeta(2).
$$
Since $\sum_{e\mid D}1/e\le1+\log D$, the two errors are $O(D\log^2(2D))$ and $O(D\log(2D))$, respectively. The total count consequently grows quadratically. The sample contains $(1/D,0)$ for each $D\ge2$. Dividing the rank-two count by the total gives the claimed fraction. The coordinate map is bijective, so carrying the sample to the output preserves its equal weights.
:::

The table contains exact integer counts. For $2\le D\le65$, enumerating the integers representable by three integer squares also checks the forbidden-form test point by point. Dividing the two counts in a row gives the finite sampling fraction. A [replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/preparation-rank-counts.py) recomputes every count and this pointwise check.

| Exact denominator $D$ | Rank-two points | Total points |
| ---: | ---: | ---: |
| 63 | 3552 | 10856 |
| 64 | 3192 | 9644 |
| 65 | 4176 | 12652 |
| 315 | 86908 | 260580 |
| 1001 | 1013068 | 3040072 |
| 1024 | 823448 | 2470624 |

## Choosing the output denominator {#sec-klein64-output-denominator}

::: {.proposition #prop-ch39-klein64-exact-output-windows title="Three exact-denominator limits for half-retention output sampling" status="written-proof" proof="pf-ch39-klein64-exact-output-windows" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.7, direct output sampling" request="https://github.com/the-omega-institute/trureturing-requests/issues/1540"}
Fix a rational retention factor $0<r\le1$ and a positive integer depth $n$ with $r^n=1/2$. In the strict output ellipse $4X^2+Z^2<1$, sample every rational point of least common denominator exactly $D$ once. Let $Q_D$ be the fraction whose full eight-dimensional output has minimum preparation rank two. As $D$ grows,

$$
Q_D=
\begin{cases}
1/12,& D\text{ odd},\\
19/36,& D\equiv2\pmod4,\\
5/12,& 4\mid D
\end{cases}
\quad+O\!\left(\frac{\log^2(2D)}{D}\right).
$$

The implied constant is uniform across the three classes and independent of $r,n$. The full sequence has no limit.
:::

::: {.proof #pf-ch39-klein64-exact-output-windows}
At fixed $D$, each rational output has a unique pair of numerators $(a,b)=(DX,DZ)$. The least common denominator is $D/\gcd(a,b,D)$, so the sample consists of pairs with $\gcd(a,b,D)=1$. The strict ellipse is $4a^2+b^2<D^2$. Pulling it back through $r^n=1/2$ gives input numerators $(2a,\pm b)$ over the common denominator $D$. Thus the physical obstruction is

$$
C=D^2-4a^2-b^2>0.
$$

The three-square criterion applied to $C/D^2$ gives minimum preparation rank two exactly when $C=4^j(8m+7)$ for integers $j,m\ge0$.

For the raw lattice counts, let $A_{\rm disk}(T)$ and $B_{\rm disk}(T)$ count all points in the strict integer disk $u^2+v^2<T^2$, with $B_{\rm disk}$ restricted to the forbidden defect $T^2-u^2-v^2$. Let $A_{\rm half}(T)$ and $B_{\rm half}(T)$ be the even-first-coordinate slices, written as $(u,v)=(2a,b)$. Hence $A_{\rm half}(T)=\frac12\pi T^2+O(T)$ and $B_{\rm half}$ is exactly the obstruction count in the output ellipse.

Use the estimate $B_{\rm disk}(T)=\pi T^2/3+O(T\log(2T))$ from the input-denominator proof. At odd radius, two odd coordinates give a deficit of seven modulo eight. They contribute $B_{\rm oo}(T)=\pi T^2/4+O(T)$. Two even coordinates give one or five modulo eight. Swapping coordinates pairs the two mixed-parity contributions, so

$$
B_{\rm disk}(T)=B_{\rm oo}(T)+2B_{\rm half}(T),
$$

and therefore

$$
B_{\rm half}(T)=\frac1{12}A_{\rm half}(T)+O(T\log(2T))\qquad(T\text{ odd}).
$$

At even radius, two odd coordinates give a deficit of two modulo four, so every obstructed point has an even coordinate. The union of the even-first and even-second slices is all of $B_{\rm disk}(2t)$, their intersection becomes $B_{\rm disk}(t)$ after division by two, and the two slices have equal size. Thus

$$
2B_{\rm half}(2t)=B_{\rm disk}(2t)+B_{\rm disk}(t).
$$

Substituting the disk estimate gives

$$
B_{\rm half}(T)=\frac5{12}A_{\rm half}(T)+O(T\log(2T))\qquad(T\text{ even}).
$$

Let $A_D^*$ count the points with exact denominator $D$ and $B_D^*$ count the rank-two points among them, so $Q_D=B_D^*/A_D^*$. The indicator for retaining a pair is

$$
\mathbf 1_{\gcd(a,b,D)=1}=\sum_{e\mid\gcd(a,b,D)}\mu(e).
$$

When $e$ divides both numerators and $D$, cancelling it changes the ellipse radius to $D/e$ and divides the deficit numerator by $e^2$. This preserves the forbidden form. Consequently

$$
A_D^*=\sum_{e\mid D}\mu(e)A_{\rm half}(D/e),\qquad
B_D^*=\sum_{e\mid D}\mu(e)B_{\rm half}(D/e).
$$

The total is $A_D^*=(\pi/2)J_2(D)+O(D\log(2D))$, where

$$
J_2(D)=\sum_{e\mid D}\mu(e)(D/e)^2
=D^2\prod_{\ell\mid D,\ \ell\ \mathrm{prime}}(1-\ell^{-2})\ge D^2/\zeta(2).
$$

Here $\sum_{e\mid D}1/e\le1+\log D$. The same bound sums the obstruction-count errors to $O(D\log^2(2D))$, while $A_D^*$ grows quadratically.

If $D$ is odd, every $D/e$ is odd, so the first raw ratio gives $Q_D=1/12+O(\log^2(2D)/D)$. If $4\mid D$, every squarefree $e\mid D$ leaves $D/e$ even, so the second raw ratio gives $Q_D=5/12+O(\log^2(2D)/D)$. Finally let $D=2M$ with $M$ odd. Pair each odd divisor $d$ with $2d$ in the Möbius sums, using $\mu(2d)=-\mu(d)$. The paired numerator and denominator are

$$
\sum_{d\mid M}\mu(d)\bigl(B_{\rm half}(2M/d)-B_{\rm half}(M/d)\bigr),
\quad
\sum_{d\mid M}\mu(d)\bigl(A_{\rm half}(2M/d)-A_{\rm half}(M/d)\bigr).
$$

Since $A_{\rm half}(M/d)=\frac14A_{\rm half}(2M/d)+O(M/d)$, the quadratic terms in the paired differences have ratio

$$
\frac{\frac5{12}-\frac14\frac1{12}}{1-\frac14}=\frac{19}{36},
$$

This ratio cancels the quadratic term in each pair. The summed error is $O(D\log^2(2D))$, which gives the claimed fraction error after division by $A_D^*$. The subsequences $D=4N+1$ and $D=4N$ tend to $1/12$ and $5/12$, respectively, so no overall limit exists.
:::

The following exact counts make the three windows visible before taking limits. They use the integer defect test above, and independent enumeration of sums of three squares gives the same rank classification. A [replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/preparation-rank-counts.py) recomputes each count and fraction.

| Exact output denominator $D$ | Rank-two points | Total points | Fraction |
| ---: | ---: | ---: | ---: |
| 511 | 33,292 | 401,712 | $8323/100428$ |
| 514 | 164,096 | 311,172 | $41024/77793$ |
| 516 | 116,080 | 278,644 | $29020/69661$ |

::: {.corollary #cor-ch39-klein64-closed-output title="Rank-two sampling on the closed output ellipse" status="written-proof" proof="pf-ch39-klein64-closed-output" repository="https://github.com/the-omega-institute/trureturing-requests" source="Issue 1540, closed output ellipse" request="https://github.com/the-omega-institute/trureturing-requests/issues/1540"}
Fix a positive integer depth $n$ and a rational retention factor $0<r\le1$. Write the cumulative retention as $r^n=p/q$ with positive integers $p,q$. In the output ellipse $(qX/p)^2+Z^2\le1$, count each rational point of least common denominator exactly $D$ once. Let $F_D$ and $\bar F_D$ be the fractions of points with minimum preparation rank two in the open and closed ellipses, respectively. When $pD\ge2q$,
$$
0\le F_D-\bar F_D\le\frac{384q^2}{p^2D}.
$$
Hence every subsequential limit for the open ellipse as $D$ tends to infinity also holds for the closed ellipse. At cumulative retention $1/2$, the limits for odd denominators, denominators congruent to two modulo four, and multiples of four are $1/12$, $19/36$, and $5/12$, respectively. The full sequence has no limit.
:::

::: {.proof #pf-ch39-klein64-closed-output}
Write $(X,Z)=(a/D,b/D)$. On the boundary, $(qa)^2+(pb)^2=(pD)^2$. The input has zero radial deficit, so three zero rational coordinates complete it and its minimum preparation rank is one. Since $|a|\le D$ and at most two values of $b$ correspond to each $a$, the boundary count at exact denominator $D$ satisfies $E\le2(2D+1)$.

Set $N=\lfloor pD/(2q)\rfloor$. The square $1\le a,b\le N$ lies inside the open ellipse because each normalized coordinate has absolute value at most $1/2$. At most $N^2\sum_{d=2}^\infty d^{-2}\le3N^2/4$ of these pairs share a common factor, using $1/4+\int_2^\infty x^{-2}\,dx=3/4$. Each coprime pair gives exact denominator $D$, and $N\ge pD/(4q)$, so the interior count satisfies $A\ge N^2/4\ge(pD)^2/(64q^2)$. If $B$ interior points require rank two, the difference in fractions is $B/A-B/(A+E)\le E/A$. Substituting $E\le6D$ gives the bound. [Written proof](https://github.com/the-omega-institute/trureturing-requests/issues/1540#issuecomment-7431262296)
:::

At $p/q=1/2$ and $D=10$, 52 of the 108 interior points require rank two. The boundary adds four rank-one points with numerators $(\pm3,\pm8)$, with independent signs. The rank-two fraction falls from $52/108$ to $52/112$.

::: {.theorem #thm-ch39-klein64-retention-convergence title="Convergence at exact output denominator" status="written-proof" proof="pf-ch39-klein64-retention-convergence" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.7, exact output-denominator sampling" request="https://github.com/the-omega-institute/trureturing-requests/issues/1553"}
Fix a positive integer depth $n$ and a rational retention factor $0<r\le1$. Write the cumulative retention $r^n=p/q$ in lowest terms. In the output ellipse $(qX/p)^2+Z^2<1$, count each rational point of least common denominator exactly $D$ once. Let $F_D$ be the fraction whose full output has minimum rational preparation rank two. As $D$ tends to infinity through all positive integers, $F_D$ converges if and only if $q$ is odd. In that case the limit is $1/3$ for odd $p$ and $1-7/(6\cdot2^s)$ for $s=v_2(p)\ge1$. The same criterion and values hold on the closed ellipse.
:::

::: {.proof #pf-ch39-klein64-retention-convergence}
Write $(X,Z)=(a/D,b/D)$. An interior point requires rank two exactly when $C=(pD)^2-(qa)^2-(pb)^2$ has the form $4^j(8v+7)$. First take $q$ odd and count all integer numerators. For odd $p$, counting rows of the ellipse with odd coefficients gives leading rank-two fraction $L_0=1/3$, with count error $O_{p,q}(D\log(2D))$. This count follows the [proof for arbitrary input denominators](#pf-ch39-klein64-exact-denominator-rank). Odd $p$ and $q$ are units modulo every power of two, so the residues of $qa$ and $pb$ correspond one to one to those of $a$ and $b$, and each row keeps the same class densities. Row lengths become chords of the ellipse, with total variation $O_{p,q}(D)$. For even $D$ the part with both coordinates even again halves $(a,b,D)$. Each time $p$ doubles, the even-$a$ part reproduces the previous count on dividing $C$ by four and occupies half the new area. For odd $a$ at the first doubling, $C$ is seven modulo eight when $b$ and $D$ have the same parity and three otherwise. At each subsequent doubling it is always seven modulo eight. Each parity class has its area share up to $O_{p,q}(D)$ points. Thus $L_1=L_0/2+1/4=5/12$ and $L_s=L_{s-1}/2+1/2$ for $s\ge2$, giving the stated formula.

To retain exact denominator $D$, apply Möbius inversion to $\gcd(a,b,D)$. Cancelling a common factor $e$ divides $C$ by $e^2$ and preserves its forbidden form. The leading fraction $L_s$ is the same at each radius $D/e$, and summing the count errors gives $O_{p,q}(D\log^2(2D))$. The preceding corollary bounds the interior sample size below by a positive multiple of $D^2$, so the fraction tends to $L_s$.

For even $q$, the reduced numerator $p$ is odd. On $D=3^j$, a forbidden integer can only be $0,7,12,15$ modulo sixteen. Even $b$ gives $C\equiv1\bmod4$. For odd $b$, the square $(qa)^2$ is zero or four modulo sixteen, so a forbidden $C$ requires $b^2\equiv D^2\bmod16$, or $b\equiv\pm D\bmod8$. These two classes account for at most a limiting share $1/4$ of all points, while exact denominators account for $1-1/9$. Thus $\limsup_{j\to\infty}F_{3^j}\le9/32$. On $D=2^{j+2}$, even $a$ and odd $b$ give $C\equiv7\bmod8$ throughout. These points account for $1/4$ of all points and the exact-denominator sample for $3/4$, giving $\liminf_{j\to\infty}F_{2^{j+2}}\ge1/3$. Each share follows by counting fixed residue classes in the ellipse. Since $9/32<1/3$, the two sequences cannot have a common limit. The preceding corollary's $O_{p,q}(1/D)$ boundary error transfers all these conclusions to the closed ellipse.
:::

For example, cumulative retentions $1/5$, $2/5$, and $4/5$ give exact-output-denominator limits $1/3$, $5/12$, and $17/24$, respectively.

::: {.theorem #thm-ch39-klein64-output-spectrum title="All subsequential limits for an even retention denominator" status="written-proof" proof="pf-ch39-klein64-output-spectrum" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.7, spectrum of exact output denominators" request="https://github.com/the-omega-institute/trureturing-requests/issues/1561"}
Use the preceding theorem's sampling at exact output denominator $D$. Suppose the cumulative retention $r^n=p/q$ in lowest terms has even denominator $q$, and set $h=v_2(q)$. On both the open and closed output ellipses, the difference between the rank-two fraction and $L_h(v_2(D))$ tends to zero as $D\to\infty$.

To compute these values, put $F(0,t)=1/3$ for $t\ge0$, $F(1,0)=1/12$, and $F(h,0)=1/24$ for $h\ge2$. For $h,t\ge1$,
$$
F(h,t)=\tfrac12 F(h-1,t-1)+
\begin{cases}
1/4,&h=1,\\
0,&h\ge2,\ t=1,\\
1/2,&h\ge2,\ t\ge2.
\end{cases}
$$
Set $L_h(0)=F(h,0)$ and $L_h(t)=(4F(h,t)-F(h,t-1))/3$ for $t\ge1$. The set of all subsequential limits is $\{L_h(0),\ldots,L_h(h+1)\}$. Every $t\ge h+1$ gives the same value $1-7/(6\cdot2^h)$. The set has three distinct elements for $h=1,2$ and $h+2$ for $h\ge3$.
:::

::: {.proof #pf-ch39-klein64-output-spectrum}
First allow common factors. For $C=(pD)^2-(qa)^2-(pb)^2>0$, $F(h,t)$ is the density of the forbidden form $4^j(8v+7)$ when $v_2(D)=t$. Odd coefficients are units modulo each fixed power of two, and every residue class has the same share of the ellipse area. The odd-coefficient count in the preceding theorem gives the case $h=0$. For $t=0$ and $h\ge1$, the admissible $b$ have density $1/8$ if $qa\equiv2\bmod4$ (four odd roots modulo $32$). If $4\mid qa$, their density is $\sum_{j\ge2}4/(8\cdot4^j)=1/24$. The two classes of $a$ have equal weight for $h=1$, and all $a$ lie in the latter class for $h\ge2$. For $h,t\ge1$ the even $b$ occupy half the area, and removing the factor four from $C$ reduces $(h,t)$ to $(h-1,t-1)$. For odd $b$ one reads the answer modulo eight. When $h=1$, half the $a$ give residue seven. For $h\ge2$ the residue is always three at $t=1$ and always seven at $t\ge2$. This gives the recurrence. For $t=0$, even $b$ gives $C\equiv1\bmod4$, which is never forbidden. The count error is as in the preceding theorem: each row and each exponent $j$ contribute $O(1)$, there are $O(\log(2D))$ exponents, the row lengths have total variation $O_{p,q}(D)$, and there are at most $h$ halvings, for a total of $O_{p,q}(D\log(2D))$. For $h\le3$ and $t\le5$ a [replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/preparation-rank-counts.py) encloses these densities in intervals of width less than $1/100$ by counting residues modulo $2^{13}$.

Removing a common odd divisor of the numerators and $D$ preserves $t$ and divides $C$ by a square that preserves the forbidden form. The common leading factor from Möbius inversion cancels in the fraction. For $t>0$ one must also remove the quarter with both numerators even, whose density is $F(h,t-1)$. This gives $L_h(t)$. Summing the row estimates over divisors gives a fraction error tending uniformly to zero as $D$ grows. The preceding boundary corollary transfers the result to the closed ellipse.

The recurrence gives $F(h,t)=1-7/(6\cdot2^h)$ for $t\ge h$, so $L_h(t)$ is constant for $t\ge h+1$, and $F(h,t)=1-(2-F(h-t,0))/2^t$ for $1\le t<h$. Each listed value occurs along $D=2^t(2j+1)$, which proves the claim about all subsequential limits. Substitution gives the cardinalities for $h=1,2$. For $h\ge3$ the first two values are $1/24,1/72$. Expanding the recurrence gives $1-47/(36\cdot2^t)$ for $2\le t\le h-2$, strictly increasing over that range. The last three classes, in increasing order of value, have $t=h-1,h+1,h$ and values $1-5/(2\cdot2^h)$, $1-7/(6\cdot2^h)$ and $1-5/(18\cdot2^h)$. All exceed the earlier values.
:::

| Reduced retention denominator $q$ | $v_2(D)=0$ | $v_2(D)=1$ | $v_2(D)=2$ | $v_2(D)=3$ | $v_2(D)\ge4$ |
| ---: | ---: | ---: | ---: | ---: | ---: |
| $4$ | $1/24$ | $1/24$ | $67/72$ | $17/24$ | $17/24$ |
| $8$ | $1/24$ | $1/72$ | $11/16$ | $139/144$ | $41/48$ |

::: {.theorem #thm-ch39-klein64-output-height title="Rank-two fraction at cumulative output height" status="written-proof" proof="pf-ch39-klein64-output-height" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.7, cumulative output height" request="https://github.com/the-omega-institute/trureturing-requests/issues/1565"}
Fix a positive integer depth $n$ and write the cumulative retention $0<r^n=p/q\le1$ in lowest terms. Take all rational points of the output ellipse whose least common denominator satisfies $D\le H$, counting each point once. Let $R(H)$ be the fraction with minimum rational preparation rank two. On both the open and closed ellipses,

$$
\lim_{H\to\infty}R(H)=
\begin{cases}
1/3,&p,q\ \text{both odd},\\
1-7/(6\cdot2^{v_2(p)}),&p\ \text{even},\\
7/36+1/(18\cdot4^{h-1}),&q\ \text{even},\quad h=v_2(q).
\end{cases}
$$

Among the pooled points, the share with $v_2(D)=s$ tends to $w_0=4/7$ for $s=0$ and $w_s=3/(7\cdot2^s)$ for $s\ge1$. For example, cumulative retentions $1/2,1/4,1/8$ give $1/4,5/24,19/96$, respectively.
:::

::: {.proof #pf-ch39-klein64-output-height}
Write $A=\pi p/q$. The full grid with denominator $d$ contributes $Ad^2+O_{p,q}(d+1)$ points to either ellipse, since only unit squares near the boundary affect the error. Möbius inversion over the common divisors of both numerators and $D$ gives the number of points of least common denominator exactly $D$ as $N_D=A J_2(D)+O_{p,q}(D\log(2D))$, where $J_2(D)=\sum_{e\mid D}\mu(e)(D/e)^2$. Summing through $H$ incurs an error of $O_{p,q}(H^2\log(2H))$.

Sum over $D=ed$ and use $\sum_{d\le y}d^2=y^3/3+O(y^2)$, with $y^3/6+O(y^2)$ for the odd terms. This gives $\sum_{D\le H}J_2(D)\sim H^3/(3\zeta(3))$, and $4H^3/(21\zeta(3))$ as the main term for odd $D$. Their ratio is $4/7$. Write $D=2^s v$ with $v$ odd. For $s\ge1$, multiplicativity gives $J_2(D)=3\cdot4^{s-1}J_2(v)$, with $v\le H/2^s$. The weight of this layer is therefore $w_s=(4/7)\,3\cdot4^{s-1}/2^{3s}$. These weights sum to one, so one can take limits over finitely many valuation layers and then let their number grow.

For odd $q$ the exact-denominator rank fractions have a common limit, and every finite initial set of denominators has vanishing weight. For even $q$ the preceding theorem gives the limit $L_h(s)$ on layer $s$. Insert its correction for primitive pairs and shift the absolutely convergent series to obtain $M_h=\sum_{s\ge0}w_sL_h(s)=\sum_{s\ge0}2^{-s-1}F(h,s)$. The recurrence gives $M_1=1/4$ and $M_h=1/48+M_{h-1}/4+1/8$ for $h\ge2$. The first term comes from $s=0$ and the last from the additive term $1/2$ at $s\ge2$. Solving gives the stated limit.
:::

The cumulative height law gives the weights of the two preparation ranks. Keeping track of where the sampled outputs lie also gives the purity distribution within each rank.

::: {.theorem #thm-ch39-klein64-rank-purity-law title="Joint limit of preparation rank and output purity" status="written-proof" proof="pf-ch39-klein64-rank-purity-law" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.7, rank-conditioned output purity" request="https://github.com/the-omega-institute/trureturing-requests/issues/1570"}
Fix a positive integer depth $n$ and reduced effective retention $m=p/q\in(0,1]$. Let $E_m$ be the open output ellipse $(X/m)^2+Z^2<1$ or its closure. The height of $(X,Z)=(a/D,b/D)$ is the least common denominator of the two coordinates, so $D>0$ and $\gcd(a,b,D)=1$. Let $\mathbb P_H$ be the uniform probability on the rational points in $E_m$ of height $D\le H$, counting each point once. Let $R$ be the minimum rational input-matrix rank needed to prepare the full output, and let $\pi_i$ be the cumulative limiting probability of rank $i=1,2$ from the preceding theorem. For every Jordan-measurable $B\subset E_m$,

$$
\lim_{H\to\infty}\mathbb P_H(R=i,\ (X,Z)\in B)=\pi_i\,\frac{\operatorname{area}(B)}{\pi m}.
$$

Both limiting rank probabilities are positive. For either rank, let $P=\operatorname{Tr}(\rho^2)$ be the purity of the full output and $T=8P-1$. The limiting conditional CDF of $T$ for $0\le t\le1$ is

$$
G_m(t)=\frac{2}{\pi}\int_0^{\pi/2}\min\left(1,\frac{t}{m^2\cos^2\theta+\sin^2\theta}\right)\,d\theta.
$$

It is zero for $t<0$ and one for $t>1$. At $m=1$ it reduces to $G_1(t)=t$ on $[0,1]$. The conditional mean and variance of $P$ satisfy

$$
\begin{aligned}
\lim_{H\to\infty}\mathbb E_H[P\mid R=i]&=\frac{5+m^2}{32},\\
\lim_{H\to\infty}\operatorname{Var}_H(P\mid R=i)&=\frac{3m^4-2m^2+3}{3072}.
\end{aligned}
$$

:::

::: {.proof #pf-ch39-klein64-rank-purity-law}
Represent the points in $B$ by primitive integer triples $(a,b,D)$ in $H K_B$, where $K_B=\{(sX,sZ,s):(X,Z)\in B,\ 0<s\le1\}$ is a Jordan-measurable cone of volume $\operatorname{area}(B)/3$. Fix a modulus $M=2^N$ and a residue class $c$ of triples with at least one odd coordinate. Use Möbius inversion to remove common odd divisors. For each odd $d$, dividing by $d$ leaves the class $d^{-1}c$ in $(H/d)K_B$. By Riemann sums the count in this class divided by $H^3$ tends to $\operatorname{area}(B)/(3M^3d^3)$. There are $O((H/d)^3)$ candidates for $d\le H$ and none for $d>H$. The summability of $d^{-3}$ permits termwise limits. The primitive count in class $c$ divided by $H^3$ thus tends to $\operatorname{area}(B)\sum_{d\ \mathrm{odd}}\mu(d)d^{-3}/(3M^3)$, with a positive coefficient independent of $c$.

By the [pointwise radial-deficit criterion](#sec-klein64-rank-predicate), an interior point has minimum rank two exactly when $Q=(pD)^2-(qa)^2-(pb)^2$ has the form $4^j(8v+7)$. The deficit of the unique input marginal is $Q/(pD)^2$. Reduction modulo $2^N$ decides all cases with $v_2(Q)\le N-3$. Every undecided class satisfies $2^{N-2}\mid Q$. In $\mathbb Z_2^3$ these divisibility sets decrease to the zero set of $Q$. For fixed $(a,b)$ the equation has at most two 2-adic solutions in $D$, so the zero set has Haar measure zero by Fubini. The classes have equal weight, so the undecided share of the total sample vanishes as $H\to\infty$ and then $N\to\infty$. Count the classes decided as rank two in $B$ and in the whole ellipse, normalizing by the total sample in the ellipse. This gives the stated area factor for rank two. Taking its complement in $B$ gives the rank-one law. The cone over the ellipse boundary has volume zero, so including the boundary gives the same limits.

The matrix formula $\rho=S(X,Z)\otimes I_4/4$ gives $T=X^2+Z^2$. Write $(X,Z)=(mU,V)$ with $(U,V)$ uniform in the unit disk. The polar angle is uniform and independent of the squared radius, which is uniform on $[0,1]$. At a fixed angle, $T$ is the squared radius times $m^2\cos^2\theta+\sin^2\theta$. Integrating over the four quadrants gives $G_m$. The threshold sets have area-zero boundaries, so the conditional CDFs converge at every threshold. Polar integration gives $\mathbb E[U^2]=\mathbb E[V^2]=1/4$, $\mathbb E[U^4]=\mathbb E[V^4]=1/8$, and $\mathbb E[U^2V^2]=1/24$. Inserting these into $P=(1+m^2U^2+V^2)/8$ gives the two limiting moments since purity and its square are bounded continuous functions.
:::

At $m=1/2$, the threshold $P\le5/32$ is equivalent to $T\le1/4$. The disk of radius $1/2$ occupies half the ellipse area, so both ranks have limiting conditional probability $1/2$ at this threshold and limiting conditional mean $21/128$. Through $H=192$ in the open ellipse, the threshold fractions are $1163085/2328357$ for rank one and $387530/772586$ for rank two, enumerated point by point by a [replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/preparation-rank-counts.py). These counts pool all heights up to $192$. Conditional probabilities and moments for any single exact denominator require their own counts on that layer.

### Fixing one output purity {#sec-klein64-exact-output-purity}

The cumulative limit assigns probabilities to purity thresholds by measuring areas in the ellipse. Fixing a single purity $P$ selects the rational points on $X^2+Z^2=8P-1$. That circle has area zero, so both ranks give it probability zero in the cumulative limit. To determine the rank at a point, divide its horizontal coordinate by the retention $m$ and then compute the input deficit. One output radius can give different input radii.

::: {.theorem #thm-ch39-klein64-exact-output-purity title="Minimum preparation rank at exact output purity" lean="D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64ExactPurityRank.purity_determines_least_rank_iff"}
Let $r$ be rational and let $n\ge1$ be the depth. Call a rational $8\times8$ matrix $\rho$ reachable if some rational positive semidefinite trace-one input matrix is carried to exactly $\rho$ by $n$ iterations of the algebraic map $\operatorname{step}_r$, and call the least rank of such inputs the minimum preparation rank of $\rho$. Equal purity $\operatorname{Tr}(\rho^2)$ forces equal minimum preparation rank for all reachable $\rho$ exactly when $r\in\{0,1,-1\}$.
:::

::: {.proof #pf-ch39-klein64-exact-output-purity}
Put $m=r^n$. By the [reachability and rank-one reachability theorems of §39.11.3](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#prop-ch39-klein64-rational-pure-reachability), for $r\ne0$ (negative $r$ included: the formulas involve only $m^2$, and the reachability lemma of the cited Lean module is stated for every rational $r$) the reachable outputs are exactly the matrices $S(X,Z)\otimes I_4/4$ with $(X/m)^2+Z^2\le1$, of purity $(1+X^2+Z^2)/8$; the minimum preparation rank is one exactly when the pulled-back deficit $1-(X/m)^2-Z^2$ is a sum of three rational squares, and two otherwise. For $r=0$ every reachable output lies on the segment $X=0$ and has a rank-one preparation. When $m^2=1$ the pulled-back deficit equals $2-8P$ and depends only on the purity $P$. When $m^2\ne1$, the frozen theorem [`opposite_axis_least_ranks`](lean:D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64ExactPurityRank.opposite_axis_least_ranks) chooses a rational $\kappa>0$ such that the axis points $(\kappa,0)$ and $(0,\kappa)$ are both strictly reachable with the same purity, while exactly one of the pulled-back deficits $1-\kappa^2/m^2$ and $1-\kappa^2$ is a sum of three rational squares, so one point has minimum preparation rank one and the other two. The full proof is checked by the Lean kernel.
:::

**Reading the rank from the purity (manual derivation).** Take the physical range $0<m=r^n\le1$ and let $P$ be the purity of the full output matrix. By the [pointwise criterion](#sec-klein64-rank-predicate), for nonnegative input deficit $G=1-X^2/m^2-Z^2$ the minimum preparation rank is one exactly when $G$ is a sum of three rational squares, and two otherwise.

1. At $m=1$, $G=1-(X^2+Z^2)=2-8P$ is constant on the whole reachable circle of a given purity, and its zero value on the boundary also meets the rank-one criterion. So all reachable outputs at a given purity have the same minimum preparation rank (this half is the $r\in\{1,-1\}$ direction of the theorem above): one when $2-8P$ is a sum of three rational squares, and two otherwise.
2. At $m=1/2$, the points $(1/4,0)$ and $(0,1/4)$ both have radius $1/4$, so both have purity $(1+1/16)/8=17/128$. The horizontal point has input deficit $3/4=3(1/2)^2$, a sum of three rational squares. The vertical point has deficit $15/16$, with $15=8+7$ of the forbidden form in the three-square criterion. Both deficits are positive, so both points are strictly reachable, with minimum preparation ranks one and two, respectively.
3. For $m=p/q<1$ in lowest terms, the purity $P=(1+m^2)/8$ selects the circle $X^2+Z^2=m^2$, which lies entirely in the closed output ellipse. Substituting $X^2=m^2-Z^2$ gives
   $$
   G=(m^{-2}-1)Z^2=(q^2-p^2)(Z/p)^2.
   $$
   This vanishes at the two points of tangency $(\pm m,0)$ with the ellipse boundary, which therefore have minimum preparation rank one, and is positive at every other rational point, all of which lie in the open ellipse. At a rational point with $Z\ne0$, multiplying or dividing the three square roots in a representation by $Z/p$ shows that $G$ is a sum of three rational squares exactly when $q^2-p^2$ is. So every other rational point has minimum preparation rank two exactly when $q^2-p^2=4^e(8j+7)$ for nonnegative integers $e,j$, and rank one otherwise.

At $m=3/4$, the tangent circle has purity $(1+9/16)/8=25/128$ and $q^2-p^2=16-9=7$. Every rational point of this purity in the open ellipse requires rank two, including $(0,3/4)$. The closed ellipse adds exactly the two rank-one points $(\pm3/4,0)$.

### Sampling by the denominators of the density matrix

Given an $8\times8$ output density matrix, find the smallest positive integer that clears the denominators of all 64 entries. This is its matrix-entry height. Two outputs of the same coordinate height can have different matrix heights because different factors cancel in those entries.

::: {.theorem #thm-ch39-klein64-matrix-clearing title="Clearing all entries of the rational output matrix" lean="D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64MatrixEntryHeight.exact_height"}
Write the rational output coordinates as $(X,Z)=(a/D,b/D)$ with $D>0$ and $\gcd(a,b,D)=1$. Let $\rho$ be the two-sheet output density matrix. The least positive integer that clears all 64 of its entries is

$$
M=\begin{cases}
4D,&D,b\ \text{odd and}\ a\ \text{even},\\
8D,&\text{otherwise}.
\end{cases}
$$

For every nonnegative integer $H$, all entries of $H\rho$ are integers if and only if $M$ divides $H$. This includes $H=0$.
:::

::: {.theorem #thm-ch39-klein64-coherence-resolution title="Horizontal coherence at a given matrix height" lean="D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64CoherenceResolution.physical_output_resolution"}
Fix a rational parameter $r$ and a positive integer depth $d$ with effective retention $m=r^d>0$. Apply the two-sheet channel to a rational positive semidefinite input of trace one. Fix a positive integer height cap $H$, and suppose a positive integer $M\le H$ clears every entry of the output matrix $\rho$. If $Hm\le8$, the output has coordinates $(X,Z)$ with $(X/m)^2+Z^2\le1$. For $Hm<8$, $X=0$. If $X\ne0$, then $Hm=8$, $(X,Z)=(\pm m,0)$ and $M=H$. In this case $8\mid H$, $H$ is the least positive clearing multiplier, and for every nonnegative integer $K$, all entries of $K\rho$ are integers if and only if $H\mid K$.
:::

::: {.proof #pf-ch39-klein64-coherence-resolution}
One matrix entry is $X/8$. If $X\ne0$, then $MX/8$ is a nonzero integer. The reachable ellipse gives $|X|\le m$, so $8\le M|X|\le Mm\le Hm$. For $Hm\le8$, equality throughout forces $M=H$, $|X|=m$ and $Z=0$. The diagonal entry at the tip is $1/8$, so $8\mid H$. The nonzero coherence entry has magnitude $1/H$, so precisely the multiples of $H$ clear the matrix. The full proof is checked by the Lean kernel.
:::

::: {.corollary #cor-ch39-klein64-coherence-sharp-tips title="Attaining both horizontal tips at the threshold" lean="D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64CoherenceResolution.physical_horizontal_tips_sharp"}
Fix a positive integer $H$ and take retention $m=8/H$. For each choice of $X=\pm m$, the output $(X,0)$ can be reached in one step from a rational positive semidefinite input of trace one and has least positive clearing multiplier $H$ if and only if $8\mid H$.
:::

::: {.proof #pf-ch39-klein64-coherence-sharp-tips}
Take rational positive semidefinite trace-one inputs with horizontal coordinate $\pm1$ and vertical coordinate zero. One step gives $(\pm8/H,0)$. The nonzero entries are $1/8$ and a signed $1/H$, so the least positive clearing multiplier is the least common multiple of $8$ and $H$. It equals $H$ if and only if $8\mid H$. The full proof is checked by the Lean kernel.
:::

At $m=1/3$, for example, the cap $H=12$ forces $X=0$. At $H=24$ both tips $(\pm1/3,0)$ are reachable, each with least clearing multiplier $24$.

The least common denominator of the matrix entries also puts the coherence entry on an integer scale. At fixed retention, which integers can occur on that scale as the matrix height varies?

::: {.theorem #thm-ch39-klein64-coherence-numerator title="Coherence integers for two-coordinate pure preparations" lean="D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64CoherenceNumerator.coherence_numerator_iff"}
Fix a positive integer depth $n$ and a rational $r$ with effective retention $r^n=m=p/q\in(0,1]$ in lowest terms. Let $B$ be the product of the full prime powers in $p$ at $2$ and at all primes congruent to $3$ modulo $4$, with empty product $1$. Consider rational preparation rows whose combined squared norm is positive. Both rows are supported on the same two fixed payload axes and vanish on the remaining two.

Choose either the open or the closed ellipse. For each integer $a$ and each natural number $H$, there is such a pure preparation whose output $(X,Z)$ belongs to the chosen ellipse and whose original $8\times8$ matrix has least positive clearing multiplier $M>H$ with $MX/8=a$ if and only if $-1$ has a square root modulo $(p/\gcd(p,|a|))^2$. This is equivalent to $B\mid |a|$.
:::

::: {.proof #pf-ch39-klein64-coherence-numerator}
The three entry types are $(1+Z)/8$, $(1-Z)/8$, and $X/8$. Multiplying by $M$ gives nonnegative integers $s,t$ for the first two and absolute value $k$ for the third. Thus $d=s+t=M/4$, $Z=(s-t)/d$, and $|X|=2k/d$. By [@prop-ch39-klein64-payload-multiplicity], two-coordinate pure preparation is equivalent to $1-(qX/p)^2-Z^2=w^2$ for some rational $w$. Set $C=pdw/2$. Substitution gives the determinant equation

$$
(kq)^2+C^2=p^2st.
$$

Since $C^2$ is integral, so is $C$. If a prime $\ell\equiv3\pmod 4$ divides a sum of two squares, it divides both bases because $-1$ has no square root modulo $\ell$. If $4$ divides a sum of two squares, both bases are even. Repeatedly dividing out the square of each prime in $B$ gives $B\mid kq$, hence $B\mid k$ since $\gcd(p,q)=1$.

Conversely, suppose $B\mid k$ and put $P=p/B$. At each prime dividing $P$, a square root of $-1$ exists because the prime is $1$ modulo $4$. The derivative $2i$ at any such root is a unit, so the root lifts to all prime powers. The Chinese remainder theorem gives $i^2\equiv-1\pmod{P^2}$, with the condition vacuous for $P=1$. Choose $C>0$ with $C\equiv0\pmod B$ and $C\equiv ikq\pmod{P^2}$. The moduli are coprime, so both congruences can hold and $p^2\mid(kq)^2+C^2$. Take $s=1$, $t=((kq)^2+C^2)/p^2$, $d=1+t$, $X=2k/d$, and $Z=(1-t)/d$. Then $w=2C/(pd)>0$, so the output is in the open ellipse and admits a two-coordinate pure preparation. All entries clear at $4d$, and the first entry type is $1/(4d)$, so $M=4d$ is the least denominator. Its coherence integer is exactly $k$. Increasing $C$ by multiples of $BP^2$ preserves both congruences and makes $M=4(1+t)$ arbitrarily large. Changing the sign of $X$ realizes a negative numerator. [Source proof](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/2a252722ff677356e17167e3e37e23832239c72e#file-numerator-coherence-height-md)

The full proof is checked by the Lean kernel.
:::

Consequently the possible magnitudes $k=|MX|/8$ are exactly the nonnegative multiples of $B$. Zero occurs, and the least positive value is $B$.

For $m=30/31$, the factor $B$ is $6$. Take $k=6$ and $C=102$. Then $186^2+102^2=30^2\cdot 5\cdot 10$. Setting $s=5$ and $t=10$ gives $(X,Z)=(4/5,-1/3)$ with deficit $(34/75)^2$. The entry types are $5/60,10/60,6/60$, so $\gcd(5,10,6)=1$ makes $60$ their least denominator. Thus $k=6$ occurs at height $60$, whereas $k=1$ is excluded at every height.

The coherence criterion ranges over all heights. At a fixed height, the same primes give a way to remove factors from the retention numerator.

::: {.theorem #thm-ch39-klein64-numerator-matrix-height title="Removing retention numerator factors at fixed matrix height" lean="D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64BadNumeratorHeight.numerator_height_equivalence"}
Let $0<p/q\le1$ be in lowest terms and write $p=ba$ with $\gcd(b,q)=1$. Suppose every prime dividing $b$ is either $2$ or an inert prime congruent to $3$ modulo $4$. For each fixed positive integer $M$, the map $(X',Z)\mapsto(bX',Z)$ is a bijection from rational outputs at retention $a/q$ of least even payload two and least matrix-entry denominator exactly $M$ to the corresponding outputs at retention $p/q$. This holds separately in the open and closed ellipses. The map fixes the vertical axis pointwise, including both poles in the closed ellipse.
:::

::: {.proof #pf-ch39-klein64-numerator-matrix-height}
Use the preceding integer numerators $s,t,k,C$ with $C\ge0$. The three entry types have denominator $M=4(s+t)$, so $M$ is least exactly when $\gcd(s,t,k)=1$. The pullback coordinate $qX/p=qX'/a$ and hence the square deficit are unchanged. The open ellipse has $C>0$, and the closed ellipse also includes $C=0$. On the vertical axis the matrix itself is identical.

Starting at retention $p/q$, for each $\ell^e\mid b$ the preceding sum-of-two-squares argument turns $\ell^{2e}\mid(kq)^2+C^2$ into $\ell^e\mid kq,C$. Coprimality with $q$ gives $k=bj$ and $C=bc$. Then $(jq)^2+c^2=a^2st$ and $\gcd(s,t,j)=1$. Keeping the sign of $X$ and setting $X'=X/b$ gives the same least denominator $M$.

In the other direction, take a primitive triple $(s,t,j)$ at retention $a/q$. Scaling gives $(s,t,bj)$ and completion $bc$. A prime $\ell$ dividing $s,t,bj$ would have to divide $b$ by primitivity. Since $\ell^2\mid a^2st=(jq)^2+c^2$, the same divisibility argument forces $\ell\mid jq$, hence $\ell\mid j$ by coprimality. This contradicts primitivity. The scaled triple therefore still has least denominator $M$. The two maps are inverses and preserve whether the completion is zero or positive. [Written proof](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/4ea293cb64e95e1488cffada95ab3b104c3ef127#file-numerator-bad-factor-reduction-md)
:::

The split prime $5$ can lower the height. At retentions $1/6$ and $5/6$, the map takes $(X',Z)=(1/10,0)$ to $(1/2,0)$. Both pull back to $(3/5,0)$ with square deficit $(4/5)^2>0$, placing them in the open ellipse. The entry types change from $1/8,1/8,1/80$ to $1/8,1/8,1/16$, so the least denominator drops from $80$ to $16$.

::: {.theorem #thm-ch39-klein64-matrix-entry-height title="Rank-two fraction at cumulative matrix-entry height" status="written-proof" proof="pf-ch39-klein64-matrix-entry-height" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.7, matrix-entry height" request="https://github.com/the-omega-institute/trureturing-requests/issues/1571"}
Fix a positive integer depth in the equal-weight two-sheet channel and write the effective retention as $m=p/q\in(0,1]$ in lowest terms.

On either the open or the closed output ellipse, count each rational output with $M\le H$ once. As $H\to\infty$, the fraction with minimum rational input-matrix preparation rank two tends to

$$
\begin{cases}
1/4,&p,q\ \text{both odd},\\
1-2^{-v_2(p)},&p\ \text{even},\\
5/36+1/(9\cdot4^{v_2(q)}),&q\ \text{even}.
\end{cases}
$$
:::

::: {.proof #pf-ch39-klein64-matrix-entry-height}
From $\rho=S(X,Z)\otimes I_4/4$, the entries are zero or one of $(D+b)/(8D)$, $(D-b)/(8D)$, and $a/(8D)$. All three fractions occur, so $M=8D/\gcd(8D,D+b,D-b,a)$. Any odd prime in the gcd would divide $a,b,D$, contradicting primitivity. An even gcd requires $a$ even and $D,b$ of the same parity. Primitivity then forces $D,b$ odd. Exactly one of $D+b,D-b$ is two modulo four, so the gcd is two. Call this parity class $S_0$.

Use the triple residue-class count from the [proof of the joint rank and purity law](#pf-ch39-klein64-rank-purity-law). Each of the seven classes with at least one odd entry contributes $1/7$ of the coordinate-height sample asymptotically, and its population grows cubically in the cutoff. Matrix height allows $D\le H/4$ in $S_0$ and $D\le H/8$ in the other six classes. The leading count in $S_0$ is therefore eight times its count at the common cutoff $H/8$. Let $L$ be the coordinate-height rank-two limit and $c$ the rank-two limit within $S_0$. Adding seven copies of $S_0$ to the common-cutoff sample adds $c$ to the rank-two count and $1$ to the total count, in units of the original total. The new fraction is $(L+c)/2$. The boundary has vanishing share under both cutoffs because its cone has volume zero. Boundary points can also be counted directly. A rational boundary output comes from a primitive rational circle point $(\lambda/\gamma,\nu/\gamma)$, that is, $(X,Z)=(m\lambda/\gamma,\nu/\gamma)$. The frozen theorem [`exact_heights`](lean:D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64BoundaryCircleHeight.exact_heights) gives its coordinate height $q\gamma/\gcd(q,|\lambda|)$, and its matrix height is four times the coordinate height when $2^{v_2(q)+1}\mid\lambda$ and eight times otherwise. Both heights are at least $\gamma$, and only $O(T)$ rational circle points have denominator $\gamma\le T$, so both cutoffs see only $O(H)$ boundary points (manual derivation).

Within $S_0$, equiprobable residues modulo powers of two give independent odd $D,b$ and even $a$ in the $2$-adic integers. Odd squares are uniform in $1+8\mathbb Z_2$ since every residue congruent to one modulo eight has four odd square roots modulo $2^k$ for $k\ge3$. Thus $D^2-b^2$ is uniform in $8\mathbb Z_2$ independently of $a$. In the interior, rank two requires $Q=p^2(D^2-b^2)-q^2a^2$ to have even two-adic valuation and odd part seven modulo eight. The [proof of the joint law](#pf-ch39-klein64-rank-purity-law) justifies passing from counts at fixed moduli to this criterion. For uniform $U\in\mathbb Z_2$, the probability that $8U$ meets it is $1/12$. The valuation of $U$ is odd with probability $1/3$, and the four odd parts modulo eight are equiprobable.

- For even $q$, $(qa)^2$ is a multiple of sixteen and $p$ is odd. Hence $Q$ is uniform in $8\mathbb Z_2$ and $c=1/12$.
- For odd $p,q$, the half of the even $a$ divisible by four gives $1/12$. The other half gives $Q$ uniform in $4+8\mathbb Z_2$. Its valuation is two and its odd part is seven modulo eight with probability $1/4$. Averaging gives $c=1/6$.
- For even $p$, put $h=v_2(p)$ and divide $Q$ by four. The resulting variable has the form $2^{2h+1}U-y^2$, where $y=qa/2$ and $U,y$ are independently uniform in $\mathbb Z_2$. If $v_2(y)<h$, the valuation is even and the odd part is seven modulo eight. If $v_2(y)=h$, the factor after removing $2^{2h}$ is uniformly odd, giving probability $1/4$. If $v_2(y)>h$, the variable is uniform in $2^{2h+1}\mathbb Z_2$, giving probability $1/12$. The three cases have weights $1-2^{-h},2^{-h-1},2^{-h-1}$, so $c=1-5/(6\cdot2^h)$.

Substituting these values and the coordinate-height limits $L$ into $(L+c)/2$ gives the three fractions.
:::

Take $m=1/2$. The nonzero entries of the output at $(0,1/3)$ are $1/6$ and $1/12$, giving matrix height $12$. At $(0,2/3)$ the entries are $5/24$ and $1/24$, giving height $24$. Both points have coordinate height $3$, but a matrix-height cutoff of $12$ admits only the first. At matrix cutoff $H$, the $4D$ class accounts for a limiting share of $4/7$. Its additional points with $H/8<D\le H/4$ account for half of the final sample and have limiting rank-two fraction $1/12$. The other half contains all outputs with $D\le H/8$ and has limiting rank-two fraction $1/4$. Their average is $1/6$.

**Frequencies of the least even payload dimension.** Apply the cutoff $M\le H$ to the same eight-dimensional outputs. Recover the input disk coordinates from each output and let $K$ be the least even payload dimension per sheet that prepares the point from a rational rank-one input in the comparison family. This compares preparation resources while always measuring height on the original $8\times 8$ matrix. See [@prop-ch39-klein64-payload-multiplicity].

::: {.theorem #thm-ch39-klein64-payload-frequencies title="Matrix-height frequencies of the least even payload dimension" status="written-proof" proof="pf-ch39-klein64-payload-frequencies" repository="https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/390ef82e95b78e378e4fb2cae5cc90683e4cce01" source="An exact height law for outputs that need only two payload coordinates" request="https://github.com/the-omega-institute/trureturing-requests/issues/1593"}
Fix rational retention $m=p/q\in(0,1]$ and count each distinct rational output with $M\le H$ on the open or closed output ellipse. The limiting shares at $K=2,4,6$, respectively, are $(0,1-P_2(m),P_2(m))$, where $P_2(m)$ is the limiting share of preparation rank two in the original channel under the same cutoff. At full retention the shares are $(0,3/4,1/4)$.

The number of $K=2$ outputs grows as $\Theta_m(H^2)$. At full retention the count on either the open or the closed disk is $C_0 H^2/32+O(H\log(2H))$, where $C_0=3/(4G)$ and $G=1-1/3^2+1/5^2-\cdots$ is Catalan's constant.
:::

::: {.proof #pf-ch39-klein64-payload-frequencies}
The payload classification puts exactly the rank-two outputs of the original channel in $K=6$. Among the remaining outputs, a rational square input deficit gives $K=2$, including deficit zero. The other points have $K=4$. It suffices to show quadratic growth for the square-deficit count. The matrix-height law gives cubic growth for the full population and supplies its rank-two share. See [@prop-ch39-klein64-payload-multiplicity] and [@thm-ch39-klein64-matrix-entry-height].

At full retention write $(X,Z)=(a/D,b/D)$ with $\gcd(a,b,D)=1$. A square deficit is equivalent to an integer coordinate $c$ completing $a^2+b^2+c^2=D^2$. On this sphere $\gcd(a,b,D)=1$ is equivalent to primitivity of the triple. Reduction modulo four excludes even $D$ and forces exactly one odd coordinate for odd $D$. Let $\chi$ be the nonprincipal character modulo four and put $f(D)=D\prod_{\ell\mid D}(1-\chi(\ell)/\ell)$, over prime divisors. The primitive three-square formula counts $6f(D)$ ordered signed triples. Write $4h(D)$ for the equatorial count at $c=0$. The primitive two-square formula gives $h(D)=2^{\omega(D)}$ if every prime divisor is $1\bmod 4$, and zero otherwise, where $\omega(D)$ counts distinct prime divisors. [Cooper and Hirschhorn, Theorems 1 and 2](https://doi.org/10.1007/s11139-006-0240-6)

Permuting coordinates shows that the $4D$ matrix-height class, with $b$ the odd coordinate, takes one third of the triples and half of the equator. The other triples have height $8D$. Projection to $(a,b)$ pairs $c$ with $-c$ and counts each equatorial point once. The two classes therefore contribute $f(D)+h(D)$ and $2f(D)+h(D)$ outputs on the closed disk. On the open disk both $+h(D)$ terms become $-h(D)$. For example, at $D=5$ the closed disk has six outputs of matrix height $20$ and ten of height $40$.

Expand $f(D)=\sum_{j\mid D}\mu(j)\chi(j)D/j$ and use $\sum_{k\le T/j,\ k\text{ odd}} k=(T/j)^2/4+O(T/j+1)$ for the inner sum. The Euler product for $1/G$ gives $\sum_{D\le T,\ D\text{ odd}} f(D)=T^2/(4G)+O(T\log(2T))$. The accumulated equatorial correction is bounded by $\sum_{D\le T}\tau(D)=O(T\log(2T))$, where $\tau(D)$ counts divisors. Cutting off the two classes at $H/4$ and $H/8$ gives the leading coefficient $\bigl(1/4^2+2/8^2\bigr)/(4G)=C_0/32$.

For any fixed retention $p/q$, attenuation and its inverse give $D\le qD_{\rm in}$ and $D_{\rm in}\le pD$, where $D_{\rm in}$ is the input coordinate height. Since $4D\le M\le8D$, the square-deficit count at matrix cutoff $H$ is bounded below and above by full-retention counts at coordinate cutoffs $H/(8q)$ and $pH/4$. Both grow quadratically by the same sum over $f(D)$. Dividing by the cubic total gives a vanishing $K=2$ share. [Full derivation](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/390ef82e95b78e378e4fb2cae5cc90683e4cce01)
:::

### Dyadic output grids as a sampling comparison

::: {.proposition #prop-ch39-klein64-dyadic-output-rank title="Rank-two fraction on the exact dyadic output grid" status="written-proof" proof="pf-ch39-klein64-dyadic-output-rank" repository="https://github.com/the-omega-institute/trureturing-books" source="§39.11.3, direct dyadic output grid" request="https://github.com/the-omega-institute/trureturing-requests/issues/1532"}
Fix a rational retention factor $0<r\le1$ and an integer depth $n\ge1$, and write the accumulated retention $r^n=p/q$ as a reduced positive fraction. Let $h=|v_2(q)-v_2(p)|$, where $v_2$ is the two-adic valuation. In the open output ellipse $(X/r^n)^2+Z^2<1$, sample each rational point of least common denominator exactly $2^k$ once. As $k\to\infty$, the fraction with minimum preparation rank two tends to
$$
P(h)=
\begin{cases}
1/3,& h=0,\\
1-7/(6\cdot2^h),& h\ge1.
\end{cases}
$$
In particular, at $r=1/2$ the one-step limit is $5/12$ and the two-step limit is $17/24$.
:::

::: {.proof #pf-ch39-klein64-dyadic-output-rank}
Write $(X,Z)=(a/2^k,b/2^k)$, so at least one of $a,b$ is odd. The input preimage has common denominator $p2^k$ and numerators $qa$ and $(-1)^n pb$. Cancel the powers of two common to both numerators and the denominator. Cancelling any common odd factor preserves the two-adic valuation of each nonzero numerator. Since at least one of $a,b$ is odd, the exponent cancelled is at most $\max(v_2(p),v_2(q))$. When $k\ge h+2$, the remaining denominator is still divisible by four and at least one remaining numerator is odd. The deficit is positive and the squared denominator is zero modulo eight. Two odd numerators give a deficit numerator of six modulo eight. With exactly one odd numerator, the residue is seven if the other is divisible by four, and three if it is two modulo four. The forbidden form therefore occurs exactly when one reduced numerator is odd and the other is divisible by four.

For points where both numerators are nonzero, set $s=v_2(q)-v_2(p)$. The rank-two condition is $|v_2(a)-v_2(b)+s|\ge2$, because cancelling powers of two subtracts the same amount from both valuations. The axes contain only $O(2^k)$ points in total and can be omitted from the limiting count.

If $h=0$, there are twelve pairs of residue classes modulo four with at least one odd coordinate. Four consist of one odd coordinate and one divisible by four. If $s=h>0$, the rank-one points have $a$ odd and $v_2(b)$ in $\{h-1,h,h+1\}$. Indeed, if $a$ is even, then $b$ is odd and the valuation difference is at least $h+1\ge2$. If $a$ is odd, the difference is $h-v_2(b)$, whose absolute value is at most one exactly for those three valuations. Set $M=2^{h+2}$. The eligible classes of $b$ modulo $M$ are $2^{h-1},2\cdot2^{h-1},\dots,7\cdot2^{h-1}$. There are consequently $7M/2$ rank-one pairs of classes out of $3M^2/4$ pairs with at least one odd coordinate. For $s=-h$ the roles of $a,b$ in the valuation condition are exchanged, giving the same class counts.

The ellipse in the integer coordinates $(a,b)$ has semiaxes $(p/q)2^k$ and $2^k$. Use the same square tiling as for the disk, with fixed modulus four if $h=0$ and $M$ otherwise. Errors come from a region of fixed width around the ellipse boundary. The inverse of the fixed linear scaling maps that region into a strip of fixed width about the circle of radius $2^k$, so its area is $O_{r,n,M}(2^k)$. Each residue class has the same area main term, and the axis points contribute an error of the same order. The limiting rank-two fraction is $4/12$ or $1-(7M/2)/(3M^2/4)$, respectively. At $r=1/2$ we have $h=n$, which gives the stated fractions at $n=1,2$.
:::

The input preimage determines the minimum preparation rank of a given output point. The choice of sampling coordinates determines which points carry equal weight. For instance, at $r=1/2$ and $n=1$, an even $a$ paired with an odd $b$ on the output grid gains an extra factor of two in the coherence numerator when pulled back, so the valuation gap is at least two. If the common denominator is fixed in the input disk, the weights travel with the points and the limiting fraction remains $1/3$.

### Output purity from two-coordinate preparations {#sec-klein64-two-coordinate-purity}

At full retention $m=1$, the [payload criterion](#prop-ch39-klein64-payload-multiplicity) says that a rational pure preparation with two coordinates per sheet exists exactly when $1-X^2-Z^2$ is a rational square, including zero. Filling in $Y=\pm\sqrt{1-X^2-Z^2}$ gives two points on the unit sphere. Both project to the same output $(X,Z)$, and the two lifts coincide on the equator $Y=0$. Purity comes from the original eight-dimensional output $\rho=S(X,Z)\otimes I_4/4$.

::: {.theorem #thm-ch39-klein64-two-coordinate-purity title="Limiting output purity for two-coordinate preparations" status="written-proof" proof="pf-ch39-klein64-two-coordinate-purity" repository="https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/c241795945fdcb57370aa53e32b02b4442fd779d" source="square-purity.md, Direction and purity under either height cutoff" request="https://github.com/the-omega-institute/trureturing-requests/issues/1595"}
At full retention $m=1$, sample the distinct outputs admitting two-coordinate rational pure preparations uniformly at matrix-entry height $M\le H$, where $M$ is the least common denominator of the entries of $\rho$. With either boundary convention, the distribution of $(X,Z)$ converges weakly as $H\to\infty$ to the planar projection of normalized area on the unit sphere. The purity $P=\operatorname{tr}(\rho^2)=(1+X^2+Z^2)/8$ has limiting cumulative distribution
$$
\Pr(P\le u)=
\begin{cases}
0,& u<1/8,\\
1-\sqrt{2-8u},&1/8\le u\le1/4,\\
1,& u>1/4.
\end{cases}
$$
The limiting mean is $5/24$ and the median is $7/32$.
:::

::: {.proof #pf-ch39-klein64-two-coordinate-purity}
Parametrize the rational sphere by coprime Gaussian integer pairs $(\alpha,\beta)$. Each point has four representatives, related by multiplication by a common Gaussian unit. Set $S_0=|\alpha|^2+|\beta|^2$. Then
$$
(X+iY,Z)=\left(\frac{2\alpha\overline\beta}{S_0},\frac{|\alpha|^2-|\beta|^2}{S_0}\right).
$$
The [height parametrization](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/c241795945fdcb57370aa53e32b02b4442fd779d#file-scaled-square-height-md) gives a cancellation factor $\delta$ equal to $2$ when both norms are odd and $1$ otherwise. The projection has common denominator $D=S_0/\delta$ because any prime dividing both projected numerators and the denominator also divides the third numerator by the sphere equation. The [matrix-height formula](#thm-ch39-klein64-matrix-clearing) gives $M=cD$ with $c=4$ or $8$. Both $\delta$ and $c$ are fixed by the pair modulo $4$, so each admissible residue class has a four-ball cutoff $S_0\le\delta H/c$.

Restrict each ball by direction, for example to points whose projection lands in a given rectangle. Scaling to radius one gives a fixed semialgebraic region. At radius $R$ its lattice count in the residue class has a volume main term and error $O(1+R^3)$. Gaussian ideal Möbius inversion imposes coprimality. Each common ideal is coprime to $4$, so dividing by a generator sends the pair to a fixed residue class, preserves its sphere direction, and reduces the radius to $R/\sqrt{N\mathfrak a}$, with $N\mathfrak a$ the ideal norm. There are $O(v)$ ideals of norm at most $v$, so the errors sum to $O(H^{3/2})$ and extending the main series costs $O(H)$. The main series has positive Euler product $\prod_{\mathfrak p\nmid 4}(1-(N\mathfrak p)^{-2})$. Its directional volume fraction is the same in every class, so normalization gives uniform directions in the four-ball. For a uniform direction, polar coordinates in the two complex factors make $|\alpha|^2/S_0$ uniform on $[0,1]$ and independent of the uniform phase difference. Thus $Z$ is uniform on $[-1,1]$ and independent of azimuth, which gives normalized sphere area. The equator has area zero, so its lifts have vanishing proportion. All other lifts project in pairs, giving the same projected limit when each output counts once.

By sphere symmetry, $W=|Y|$ is uniform on $[0,1]$. Taking the trace of the square of the original matrix gives $P=(2-W^2)/8$, so on the support its CDF is $\Pr(W\ge\sqrt{2-8u})$. Integration gives the mean $(2-1/3)/8=5/24$, and $W=1/2$ gives the median $7/32$.

[Written source and localized direction estimate](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/c241795945fdcb57370aa53e32b02b4442fd779d#file-square-purity-md) · [Fixed enumeration receipt](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/c241795945fdcb57370aa53e32b02b4442fd779d#file-direction-enumeration-txt)
:::

### Which exact matrix heights contain outputs? {#sec-klein64-matrix-height-support}

A cumulative sample gathers points of height at most $H$. At a single exact height $M$, the first question is whether there are any points to sample. With retention $m$ fixed, the square-deficit criterion for a two-coordinate preparation is that $1-(X/m)^2-Z^2$ be a rational square. Zero deficit gives the boundary of the ellipse.

::: {.theorem #thm-ch39-klein64-matrix-height-support title="Exact matrix heights of two-coordinate rational pure preparations" status="written-proof" proof="pf-ch39-klein64-matrix-height-support" repository="https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/ff2ca8c1c399374f1a8bd9ecaa61137a35a599ba" source="Appendix J.7, exact height support" request="https://github.com/the-omega-institute/trureturing-requests/issues/1600"}
Fix the reduced effective retention $m=p/q\in(0,1]$ of the equal-weight two-sheet channel. Write $q=2^tq_0$ and $M=2^jR$ with $q_0,R$ odd, where $M$ is the least common denominator of the original $8\times8$ output matrix entries. Let $Q_-$ be the product of the prime-power factors of $q_0$ at primes congruent to three modulo four, with empty product $1$. Put $L_0=R/\gcd(R,Q_-)$.

If the closed ellipse contains an output of exact height $M$ with a rational pure preparation using two coordinates per sheet, then $j$ satisfies the table. There is a threshold $M_0$ depending on $p,q$ such that for every $M\ge M_0$ the table also guarantees such an output in the open ellipse. Thus with either boundary convention, only finitely many heights allowed by the table can be empty.

| Retention denominator | Condition on the odd part | Allowed $j$ |
| --- | --- | --- |
| $t=0$ | Any $R$ | $2,3$ |
| $t\ge1$ | $L_0\equiv1\pmod4$ | $2\le j\le\max(3,t+1)$ or $j=t+3$ |
| $t\ge1$ | $L_0\equiv3\pmod4$ | $j=t+2,t+3$ |

The natural density of occupied heights among positive integers is the same for both boundary conventions. It is $3/16$ for odd $q$, $5/32$ for $q\equiv2\pmod4$, and $1/8$ for $4\mid q$. For example, at $m=1/3$ the table allows $M=12$, but even the closed ellipse contains no such output at that height.
:::

::: {.proof #pf-ch39-klein64-matrix-height-support}
Write an unattenuated sphere lift in primitive integer coordinates as $(a,y,b)/L$, where $a^2+y^2+b^2=L^2$ and $L>0$. Reduction modulo four shows that $L$ is odd and exactly one numerator is odd. The attenuated coordinates are $(pa/(qL),b/L)$. Set $d=\gcd(a,q_0)$ and $h=\gcd(p,b,L)$. Primitivity implies $\gcd(a,b,L)=1$, since a prime dividing $a,b,L$ also divides $y$. The common cancellation is therefore $\gcd(a,q)h$, leaving $(A',B',D')=(pa,qb,qL)/(\gcd(a,q)h)$. The matrix-entry height formula gives $M=4D'$ when $D',B'$ are both odd and $A'$ is even, and $M=8D'$ otherwise. Thus $R=(q_0/d)(L/h)$. [Matrix-entry height formula](#thm-ch39-klein64-matrix-clearing)

If a prime $\ell\equiv3\pmod4$ divides $L$, it divides neither $a$ nor $b$. Otherwise the other two squares sum to zero modulo $\ell$, forcing both numerators to be multiples of $\ell$ and contradicting primitivity. Thus no such prime divides $h$. If $\ell^e\parallel q_0$, write $w=v_\ell(R)$ and $k=v_\ell(d)$. Then $v_\ell(L)=w-e+k$, and $k>0$ forces $v_\ell(L)=0$. Hence $k=\max(e-w,0)$. The factors removed from $R$ at these primes give precisely $\gcd(R,Q_-)$, while the remaining odd factors involved in the cancellation are one modulo four. It follows that $L\equiv L_0\pmod4$.

At $2$, take the sector with $b$ odd. A Gaussian pair for the lift has a $2$-adic Gaussian unit $\alpha$ and a second coordinate $w\alpha$ with $w\in(1+i)\mathbb Z_2[i]$, after interchanging the two if necessary. With $N$ denoting the Gaussian norm, $L=N\alpha(1+Nw)$, and the even numerators are the real and imaginary parts of $w$ times $2N\alpha$, up to signs. Odd Gaussian norms are one modulo four. Thus both even numerators have valuation one if $L\equiv3\pmod4$, and both have valuation at least two if $L\equiv1\pmod4$. The choices $w=1+i$ and $w=2^{s-1}$ for $s\ge2$ realize those respective valuations at a chosen even numerator, since every $2$-adic unit congruent to one modulo four is a Gaussian norm. Permuting the sphere coordinates realizes the other positions of the odd numerator. Put $s=v_2(a)$ with $v_2(0)=+\infty$. Cancellation gives $v_2(D')=\max(t-s,0)$, and the short branch $M=4D'$ occurs exactly when $b$ is odd and $s>t$. If $s<t$, then $j=t+3-s$. If $s=t$, then $j=3$. If $s>t$, then $j=2$ for odd $b$ and $j=3$ for even $b$. Substitution gives the table. [Local constructions in the companion proof](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/ff2ca8c1c399374f1a8bd9ecaa61137a35a599ba#file-coset-challenge-md)

Conversely, for an allowed $M$, choose $h=1$, $d=q_0/\gcd(R,q_0)$ and $L=R/\gcd(R,q_0)$. If a prime congruent to three modulo four divides $d$, then $L$ is a unit there. The odd-prime constructions in the companion proof show that this is the only additional restriction at those primes. Denominator primes congruent to one modulo four allow any required valuation of $d$, and the numerator primes allow $h=1$. Combine these choices and the dyadic sector by the Chinese remainder theorem. This gives a class $r$ of Gaussian pairs modulo $T=2^{t+2}(pq)_{\mathrm{odd}}$, where $(pq)_{\mathrm{odd}}$ is the odd part of $pq$. The class is primitive at every Gaussian prime dividing $T$ and fixes the required cancellation and height branch. For $Q(\alpha,\beta)=N\alpha+N\beta$, the required norm is $n=L$ for odd $b$ or $2L$ for even $b$, and $n\equiv Q(r)\pmod{2T}$. [Odd-prime constructions and congruence conditions](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/ff2ca8c1c399374f1a8bd9ecaa61137a35a599ba#file-coset-challenge-md)

For fixed $T$ and classes satisfying these hypotheses, the coset estimate (7)–(9) gives at least a constant times $n^{1-\varepsilon}$ globally primitive Gaussian pairs for sufficiently large $n$, for example with $\varepsilon=1/8$. The bound is uniform over compatible classes. At fixed $p,q$, $n$ is proportional to $M$ with a factor determined by the chosen branch. The equator $y=0$ accounts for only $O_\varepsilon(L^\varepsilon)$ lifts at each $L$, and each lift has four Gaussian representatives related by common units. Thus every sufficiently large allowed height has a lift with $y\ne0$, which projects into the open ellipse. [Coset count and equatorial estimate](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/ff2ca8c1c399374f1a8bd9ecaa61137a35a599ba#file-coset-main-md)

Among odd classes modulo $4Q_-$, the map $R\mapsto-R$ exchanges the two residues of $L_0$ modulo four, so each has half the density in a fixed $j$ layer. The layer itself has density $2^{-j-1}$. For $t=0$ take all of layers $2,3$. For $t=1$ take half of layer $2$ and all of layers $3,4$. For $t\ge2$ take half of each layer from $2$ through $t+2$ and all of layer $t+3$. Summing gives the three densities. Finite exceptions do not change these limits.

At $m=1/3$ and $M=12$, only the $M=4D'$ branch is possible, so $D'=3$, $A'$ is even and $B'$ is odd. The closed ellipse imposes $|X|\le1/3$, hence $|A'|\le1$ and $A'=0$. Primitivity and $|Z|\le1$ leave $B'=\pm1$. Their deficit $8/9$ is not a rational square, so the shell is empty. [Original written proof](https://gist.github.com/loning/dbf887d89e20a0bccbcec2c66aa3c168/ff2ca8c1c399374f1a8bd9ecaa61137a35a599ba#file-height-support-md)
:::
