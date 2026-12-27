# Rational Six-Cycle Denominator Frontiers

We continue the exact signed six-cycle repair problem with rational controls and a finite matrix-denominator budget. The native lift, the bilateral action and the real hybrid-path lower bound are defined in [Exact Repair of a Native Six-Cycle](appendix-c-native-six-cycle-repair.md).

## Faithful stationary rational repair

Fix an arbitrary native lift $X=[i,b]$, $b=u^2r$, $r\in Q_8$, and put $\epsilon=2\operatorname{Re}b\in\{1,-1\}$. Among rational $Y\in\mathrm{SO}(4)$ of exact order six the infimum of $\|Y-X\|_{\rm op}$ is
$$
 \delta=\sqrt{2-\sqrt3}.
$$
This value is unattained. It remains the infimum even when rational unit factors in the bilateral representation of $Y$ are required.

The hybrid-path lower bound already applies to six copies of $Y$. There is also a direct arithmetic obstruction at equality. If rational $Y$ attained $\delta$, the rational symmetric matrix $(Y-X)^{\mathsf T}(Y-X)$ would have largest eigenvalue $2-\sqrt3$. Its rational characteristic polynomial would contain the irreducible factor $x^2-4x+1$, forcing the larger conjugate $2+\sqrt3$ to be an eigenvalue as well.

An explicit faithful stationary family approaches the lower bound. For rational $t<-1/2$ put
$$
 x(t)=\frac{2t^2-4t-1}{2(1+2t^2)},\qquad
 y(t)=\frac{1-2t-2t^2}{2(1+2t^2)},\qquad
 a_\epsilon(t)=-\epsilon/2+x(t)i+y(t)j+y(t)k.
$$
Expansion gives $x(t)^2+2y(t)^2=3/4$, so $a_\epsilon$ is a rational unit. Its cubic is $a_\epsilon^3=\epsilon$, while $b^3=-\epsilon$. As a result $Y(t)=[a_\epsilon(t),b]$ satisfies $Y(t)^3=-I$ and $Y(t)^6=I$. Orders one and three are impossible. Order two would imply $Y(t)=-I$, which requires both bilateral unit factors to be central and opposite. Here $b$ is a noncentral half-unit, so the order is exactly six.

Norm multiplicativity gives the exact operator error
$$
 (Y(t)-X)^{\mathsf T}(Y(t)-X)=(2-2x(t))I.
$$
Let rational $t$ tend to $-(1+\sqrt3)/2$ from within $t<-1/2$. Then $x(t)\to\sqrt3/2$, $y(t)\to0$ and the error approaches $\delta$. Every allowance strictly exceeding $\delta$ therefore admits a faithful stationary rational control. The same lower bound applies if only $Y^6=I$ is required.

These controls belong to the enlarged rational bilateral system. The left factor has $1/2<x(t)<\sqrt3/2$, so the control lies outside the native Hurwitz group. Its six-step signed closure is exact in the enlarged system. Executable integer guards and registered elapsed time require further premises.

## Exact denominator-limited stationary repair

For a rational quaternion define its denominator as the least positive integer clearing its four coordinates. Allow any rational bilateral unit factors $a,b'$ of a control $Y=[a,b']$ of exact order six, each with denominator at most the integer $H\ge2$. Let
$$
 (A_0,q_0)=(1,1),\qquad
 (A_{n+1},q_{n+1})=(2A_n+3q_n,A_n+2q_n).
$$
Choose the unique $n$ with $q_n\le\lfloor H/2\rfloor<q_{n+1}$. The exact minimum error is
$$
 e_H=\sqrt{2-A_n/q_n}.
$$
In particular $e_H-\delta=\Theta(H^{-2})$. This budget bounds the two unit-quaternion denominators individually.

To prove the lower bound, $Y^6=I$ forces $a^6=(b')^6=1$ or both powers equal to $-1$. In the latter case rational real parts of the unit factors, which must be cosines of odd multiples of $\pi/6$, both vanish. Then $Y^2=I$, contrary to exact order six. In the former case each scalar part is in $\{1,-1,1/2,-1/2\}$.

An error-one control exists already at denominator two by the construction below. Thus it suffices to consider errors at most one. Simultaneously negate the two factors if needed so that $x=\operatorname{Re}(\bar i a)\ge0$. Set $\alpha=\arccos x\le\pi/2$ and $\beta=\arccos\operatorname{Re}(\bar b b')\le\pi$. The two rotation angles of the relative bilateral action are $\alpha+\beta$ and $\alpha-\beta$, by independently conjugating its unit factors to the same imaginary axis. The error bound implies $\cos(\alpha+\beta)\ge1/2$. Since $0\le\alpha+\beta\le3\pi/2$, it follows that $\alpha+\beta\le\pi/3$ and $e\ge\sqrt{2-2x}$. The left scalar cannot be central. With scalar part $\pm1/2$, its reduced denominator is $2q$ and
$$
 x=A/(2q),\qquad A^2+B^2+C^2=3q^2
$$
for integers $A,B,C$.

The recurrence gives $A_n^2-3q_n^2=-2$, with both coordinates odd. Write $P=(A_n+3q_n)/2$, $p=(A_n+q_n)/2$. Then
$$
 P^2-3p^2=1,\qquad Pq_n-A_np=1,\qquad
 3q_np-A_nP=1.
$$
The two rational bounds $A_n/q_n<\sqrt3<P/p$ are unimodular neighbors, with $q_n\le p<2q_n$ and $q_{n+1}=q_n+2p$. Suppose $A/q>A_n/q_n$ with $A^2\le3q^2$ and $q<q_{n+1}$. Since $A/q$ lies strictly between the neighbors, the integer vector $(A,q)$ is a positive integral combination $k(A_n,q_n)+l(P,p)$. The denominator bound forces $l=1$, $k\in\{1,2\}$. But then
$$
 3q^2-A^2=2k^2+2kl-l^2\in\{3,11\},
$$
which is impossible for a sum of two integer squares modulo four. This proves $2x\le A_n/q_n$ even for unreduced ratios $A/q$.

For attainment take $b'=b$ and
$$
 a=-\epsilon/2+\frac{A_n i+j+k}{2q_n}.
$$
The Pell identity makes $a$ a unit, its reduced denominator is $2q_n$, and the cubic and noncentrality argument above give exact order six. The error Gram identity gives $e_H^2=2-A_n/q_n$. Finally $\sqrt3-A_n/q_n=2/[q_n^2(\sqrt3+A_n/q_n)]$ and $q_{n+1}/q_n<2+\sqrt3$ give the claimed uniform quadratic rate. An exact finite replay checks the optimal coordinate staircase through $\lfloor H/2\rfloor=1024$. The unimodular argument proves it for every denominator bound.

## Exact matrix-denominator frontier over rational orthogonal controls

Now bound the denominator of the entire rational matrix $Y\in\mathrm{SO}(4,\mathbb Q)$ by $H\ge1$, allowing arbitrary real unit factors in a bilateral representation $Y=[a,b']$. The denominator is the least positive integer clearing all sixteen matrix entries. With the same Pell sequence, choose $n$ by $q_n\le H<q_{n+1}$. The exact minimum signed operator error among matrices of order six is again
$$
 E_H=\sqrt{2-A_n/q_n}.
$$
The matrix budget therefore has thresholds at $q_n$, rather than the individual-factor budget thresholds at $2q_n$.

For the proof let $D$ be the denominator of $Y$. The sixteen real matrices $[e_i,e_j]$ for quaternion basis elements $e_0=1,e_1=i,e_2=j,e_3=k$ are Frobenius-orthogonal with squared norm four. Indeed the trace of $[p,q]$ is $4\operatorname{Re}p\operatorname{Re}q$, by the quaternion basis multiplication table. Taking inner products against the sixteen matrices gives $4D a_i b'_j\in\mathbb Z$ for each coefficient product. This applies to any real unit factors. As above suppose $\|Y-X\|\le1$, negate both factors if necessary to put $x=\operatorname{Re}(\bar i a)\ge0$, and use relative angles $\alpha=\arccos x$, $\beta=\arccos\operatorname{Re}(\bar b b')$. Then $\alpha+\beta\le\pi/3$ and
$$
 \|Y-X\|^2\ge 2-2\cos(\alpha+\beta).
$$

First suppose $a^6=(b')^6=1$. The scalar parts belong to $\{1,-1,1/2,-1/2\}$. The left factor cannot be central, as that gives $\alpha=\pi/2$. The right factor cannot be central either, since then $\beta\ge\pi/3$ and $\alpha>0$. Therefore $b'_0=\pm1/2$, with $a_0=\pm1/2$. Extraction yields $2D a_i\in\mathbb Z$ for each coordinate. Write $x=A/(2D)$ and the remaining imaginary coordinates as $B/(2D),C/(2D)$, giving $A^2+B^2+C^2=3D^2$. The integer-neighbor proof above applies with $D\le H$, so $2x\le A_n/q_n$ and $\|Y-X\|^2\ge2-A_n/q_n$.

The remaining case is $a^6=(b')^6=-1$. Both scalar parts belong to $\{0,\sqrt3/2,-\sqrt3/2\}$. If $a_0\ne0$, then $x\le1/2$ and the error is at least one, already sufficient. Otherwise $a$ is pure. Both factors cannot be pure, since then $Y^2=I$. Thus $b'_0=\pm\sqrt3/2$. The extraction integrality becomes $2D\sqrt3\,a_i\in\mathbb Z$ for the three imaginary coordinates. Their integer squares sum to $12D^2$, so reduction modulo four forces all three integers even. Hence the integers $D\sqrt3\,a_i$ have squared sum $3D^2$. The same Pell bound gives $x\le A_n/(\sqrt3 q_n)$. The scalar parts and imaginary lengths of the reference $b$ and new $b'$ give $\operatorname{Re}(\bar b b')\le\sqrt3/2$, so $\beta\ge\pi/6$. It follows that
$$
 \|Y-X\|^2\ge2-\sqrt3 x+\sqrt{1-x^2}
 >2-A_n/q_n.
$$
This includes matrices whose unit factors have irrational coordinates.

For attainment write the native half-unit $b=(\epsilon,s_1,s_2,s_3)/2$ in quaternion coordinates, where all signs are in $\{1,-1\}$. Choose
$$
 a=\frac{(-\epsilon q_n,A_n,1,\sigma)}{2q_n},
 \qquad \sigma\in\{1,-1\},
$$
with the sign chosen so that the product of the four integer numerators of $a$ and the four signed numerators of $b$ is $1$ modulo four. This choice exists since $A_n,q_n$ are odd. Every entry of $[a,b]$ has denominator dividing $4q_n$ from its bilinear formula. Its numerator is a sum of four odd signed products. The product of their four signs is positive, because left and right multiplication by each quaternion basis unit is an even signed permutation with an even underlying coordinate permutation. More explicitly, the entry at row $r$, column $s$ is the dot product of $a e_s$ and $e_r b$, whose coordinate multiplications have that sign parity. Thus the four odd summands have product $1$ modulo four, so an even number are $-1$ modulo four and their sum is divisible by four. The matrix denominator divides $q_n$. Extraction with $b_0=\epsilon/2$ and the $j$-coordinate $1/(2q_n)$ of $a$ forces $q_n$ to divide the matrix denominator. Consequently it is exactly $q_n$. The cubic identities give exact order six, and the error Gram matrix is $(2-A_n/q_n)I$. This proves attainment and the full matrix frontier. Exact replay checks coefficient extraction and 192 attaining matrices over the first twelve Pell pairs and all sixteen half-unit sign patterns.

## Sharp denominator rate for arbitrary six-step repair

Allow six independent rational special orthogonal controls, each matrix denominator at most $H$, with exact ordered product $T_6\cdots T_1=I$. Let $e_H^{\rm all}$ be the minimum of their maximum signed operator error relative to $X$. This minimum exists by finiteness, since every entry of an orthogonal matrix has absolute value at most one. With $\delta=\sqrt{2-\sqrt3}$, one has
$$
 \frac{1}{128H^2}\le e_H^{\rm all}-\delta
 \le E_H-\delta=O(H^{-2}).
$$
Thus allowing different controls at successive steps preserves the sharp denominator exponent.

Indeed, the stationary construction ensures the minimum is at most one. For any repair with $e=\max_j\|T_j-X\|\le1$, each hybrid path angle $\theta_j(q)$ is in $[0,\pi/3]$ and their sum is at least $\pi$ for every unit $q$. Average over an orthonormal quaternion basis of initial vectors. The mean cosine for step $j$ is
$$
 c_j=\tfrac14\operatorname{tr}(X^{\mathsf T}T_j),
$$
because the orthogonal tail of the hybrid path cancels from the inner product and $X^{j-1}$ maps that basis to another orthonormal basis. Since arccos is concave on $[1/2,1]$, the mean angle is at most $\arccos c_j$. Thus $\sum_j\arccos c_j\ge\pi$ and some $c_j\le\sqrt3/2$. The target is irrational, whereas $c_j=m/(8D_j)$ for an integer $m$, where $D_j\le H$ is the denominator of $T_j$ and every entry of $X$ is a half-integer. Hence for that step
$$
 \frac{\sqrt3}{2}-c_j
 =\frac{48D_j^2-m^2}{64D_j^2(\sqrt3/2+c_j)}
 \ge\frac{1}{128H^2}.
$$
The worst squared chord error is at least the mean squared chord error $2-2c_j$. Therefore $e^2-\delta^2\ge1/(64H^2)$ and $e+\delta\le2$ gives the lower bound. The stationary Pell construction gives the upper bound at every budget. A finite exact formula for independently chosen controls would require further closure restrictions, beyond this rate theorem.

## Small-height exact nonstationary frontier

For all eight reference lifts, independent six-step controls attain the same optimum as stationary ones for $1\le H\le10$. In particular $e_H^{\rm all}=1$ for $H=1,2$ and $e_H^{\rm all}=1/\sqrt3$ for $3\le H\le10$.

For matrix denominator at most two, every column of the control has either a single entry $\pm1$ or four entries $\pm1/2$. Every column of $X$ has four entries $\pm1/2$. A control different from $X$ therefore has a column at Euclidean distance at least one from the corresponding column of $X$. If the maximum error is less than one, all six controls must equal $X$, whose sixth power is $-I$. The stationary construction attains one.

To exclude an improvement below $1/\sqrt3$ for $H\le10$, fix $X=[i,u^2]$, and write $X_2=2X$. Any candidate $T=N/D$ has integer columns of squared norm $D^2$, mutually orthogonal, with determinant $D^4$ and $1\le D\le10$. For each column the corresponding column of $X_2$ consists of signs. Multiplying the candidate integer coordinates by these signs gives $v\in\mathbb Z^4$ with $\|v\|^2=D^2$ and $3\sum_i v_i>5D$ if the operator error squared is strictly below $1/3$. These exact constraints enumerate a finite column set, by looping over three coordinates and solving the fourth square. After requiring pairwise orthogonality and determinant $D^4$, exact positive definiteness of
$$
 3(X_2^{\mathsf T}N+N^{\mathsf T}X_2)-10D I
$$
is equivalent to strict improvement. Sylvester's criterion uses the signs of the four integer leading principal minors. Deduplicating rational matrices gives 129 candidates at $H=10$.

A complete triple-product comparison excludes six-step closure among them. Scale all candidate matrices by their common denominator, enumerate the $129^3$ ordered triples as integer matrix products, and test for equality of a triple with the transpose of another. Equal matrices must give equal modular linear fingerprints, so a fixed integer fingerprint modulo $2^{64}$ provides an exact screening condition. For any equal fingerprint the full rational triple products are compared. The replay checks every comparison and finds no such pair even at $H=10$. This excludes all six-step products equal to the identity under the strict error bound, including repeated controls.

The other three lifts with right scalar part $-1/2$ come from $u^2$ by right $Q_8$ conjugation, which is a signed coordinate permutation of the bilateral representation. The four remaining lifts are their negatives. Conjugating every control by the same signed permutation preserves denominators, operator error and closure. Negating all six controls preserves closure and the relative error to the negated reference. Thus the exclusion applies to all eight native lifts. The stationary Pell construction attains the displayed values throughout these finite budgets.

## High-denominator rigidity of near-optimal six-step repairs

At every matrix budget $H\ge153$, any six-step closure with maximum error at most $E_H$ has all six relative corrections $R_j=X^{-1}T_j$ given by nontrivial rational unit-quaternion multiplications on the same side.

Put $\gamma=\arccos(A_n/(2q_n))=\pi/6+\eta$ and recall $q_n\le H<q_{n+1}<(2+\sqrt3)q_n$. The scalar derivative bound $| (\arccos)'(x)|\le2$ on $[A_n/(2q_n),\sqrt3/2]$ gives
$$
 0<\eta\le\sqrt3-A_n/q_n
 =\frac{2}{q_n^2(\sqrt3+A_n/q_n)}<q_n^{-2}.
$$
For each unit initial vector, the six hybrid path angles sum to at least $\pi$, with each angle at most $\gamma$. Every angle therefore belongs to $[\pi-5\gamma,\gamma]$. As the initial vector ranges over the unit sphere, this bounds all angular displacements of each relative rotation $R_j$.

Choose the simultaneous signs of its unit Spin factors so that their respective angular arguments satisfy $\alpha\le\pi/2$ and $\beta\le\pi$. The error bound forces $\alpha+\beta\le\gamma$. The two rotation planes have angular displacements $\alpha+\beta$ and $|\alpha-\beta|$, so
$$
 2\min(\alpha,\beta)\le6\eta.
$$
If both angles are positive, each factor has a nonzero imaginary coordinate. The denominator of $R_j$ divides $2D_j$, where $D_j$ is the denominator of $T_j$. Frobenius extraction makes $8D_j$ times each product of factor coordinates integral. A nonzero product of two imaginary coordinates therefore implies
$$
 \sin\min(\alpha,\beta)\ge\frac1{8D_j}\ge\frac1{8H}.
$$
For $H\ge153$ one has $q_n\ge153>24(2+\sqrt3)$, hence $3\eta<3/q_n^2<1/(8H)$, a contradiction. Thus each $R_j$ is a one-sided unit-quaternion action. Its noncentral factor is rational, since evaluating $R_j$ at the rational quaternion $1$ recovers that factor or its conjugate.

Set $C_j=X^{-(j-1)}R_jX^{j-1}$. Then
$$
 T_6\cdots T_1=X^6 C_6\cdots C_1=-C_6\cdots C_1,
$$
so the ordered product of the $C_j$ is $-I$. Conjugation preserves the side of a factor and its angular argument. Left and right actions commute with each other, so one of the two cumulative unit-quaternion products must be $-1$, the other $1$. The quaternion-sphere triangle inequality requires at least six nontrivial factors on the side reaching $-1$, since $5\gamma<\pi$. Therefore every relative correction is on that same side. This proves that the large-denominator search at or below the stationary bound reduces to a single unit-quaternion product problem with six ordered factors.

## Rigidity for every remaining denominator budget

The same-side rigidity above in fact holds for every $H\ge11$. For a hypothetical mixed relative rotation $R_j$, write its larger and smaller positive Spin angles as $\alpha,\beta$, respectively. The rational coefficient products of its two factors determine rational ratios within each factor. Thus their unit-coordinate vectors may be written $p/\sqrt N$ and $r/\sqrt M$ using primitive integer vectors $p,r$, with $N=\|p\|^2$, $M=\|r\|^2$. Frobenius extraction makes $(8D_j/\sqrt{NM})p_i r_k$ integral for all indices. Primitivity gives an integer linear combination of the products $p_i r_k$ equal to one. Therefore $8D_j/\sqrt{NM}$ is a positive integer, implying
$$
 \sin\beta\ge\frac1{\sqrt M}\ge\frac{\sqrt N}{8D_j}.
$$

For $q_n\ge11$, the earlier bounds give $0<\eta\le\sqrt3-19/11<1/200$, and $\pi/6-5\eta\le\alpha\le\gamma$. Consequently $1/2<\tan\alpha<3/5$. For the lower inequality, the arctangent difference between $1/2$ and $1/\sqrt3$ exceeds $\tfrac34(1/\sqrt3-1/2)>1/40$. For the upper inequality, $\tan\gamma\le\sqrt{123}/19<3/5$. Write $Q=p_1^2+p_2^2+p_3^2$. Then $p_0>0$ and
$$
 p_0^2/4<Q<9p_0^2/25.
$$
In particular $p_0\ge3$ because no integer $Q$ satisfies these inequalities for $p_0=1,2$.

When $q_n\ge41$, one has $q_n>8(2+\sqrt3)$ and therefore
$$
 \sin\beta\ge\frac{3}{8H} >3/q_n^2>3\eta,
$$
contrary to $\beta\le3\eta$. The only remaining Pell denominator is $q_n=11$, for which $H\le40$. If $p_0\ge5$ then $\sin\beta\ge5/320>3/200>3\eta$. If $p_0=3$, then $Q=3$ and $\alpha=\pi/6$, so $\beta\le\gamma-\alpha=\eta<1/200<3/320\le\sin\beta$. If $p_0=4$, then $Q=5$ and $\alpha=\arctan(\sqrt5/4)$. The arctangent difference satisfies
$$
 \pi/6-\alpha\ge\tfrac34(1/\sqrt3-\sqrt5/4)>51/4000.
$$
Using $\alpha-\beta\ge\pi/6-5\eta$ gives $\beta<49/4000<4/320\le\sin\beta$. This exhausts all possibilities. Thus mixed relative rotations are impossible at or below the stationary bound for any $H\ge11$, and the same-side conclusion follows as above.

## Exact nonstationary denominator frontier for all budgets

In fact $e_H^{\rm all}=E_H$ for every integer $H\ge1$. The finite comparison already proves this through $H=10$. For $H\ge11$ suppose that a strict improvement over $E_H$ exists. All relative corrections are one-sided rational actions by the rigidity just established. For each correction write $c$ for its unit-quaternion factor chosen with positive scalar part, and let $D$ be the matrix denominator of its original control. Then $m=2D\operatorname{Re}c$ is integral and
$$
 m\equiv D\pmod2.
$$

For a left correction $R=[c,1]$, the control is $T=[ic,b]$. Since $b$ is a half-unit, coefficient extraction gives $p=2D c\in\mathbb Z^4$. Each matrix position of $DT$ is a signed sum of the four coordinates of $p$ divided by four, hence that signed sum is divisible by four. The identity $\sum p_i^2=4D^2$ modulo four forces the four coordinates all even or all odd. In the all-odd case reduction modulo eight forces $D$ odd. In the all-even case put $v=p/2$. The signed sum of $v$ is even, so $D^2=\sum v_i^2\equiv\sum v_i\equiv0\pmod2$, making $D$ even. This gives the claimed parity of $m$.

For a right correction $R=[1,c]$, the control is $T=[i,bc]$. The four coordinates of the rational unit $bc$ occur, up to signs, in its signed-permutation multiplication matrix, so their denominators divide $D$. The integer $2D\operatorname{Re}c=2D\operatorname{Re}(\bar b\,bc)$ is a signed sum of the four integer coordinates of $D bc$, because $2b$ has all coordinates equal to signs. This sum is congruent modulo two to their squared sum $D^2$, giving the same parity.

The hybrid triangle inequality requires some relative correction angle at least $\pi/6$. Strict improvement requires every such angle strictly below $\arccos(A_n/(2q_n))$. For the indicated step,
$$
 A_n/q_n<m/D<\sqrt3.
$$
Its denominator obeys $D\le H<q_{n+1}$. The unimodular Pell-neighbor argument above forces $(m,D)=k(A_n,q_n)+(P,p)$ for $k=1$ or $2$. Both $A_n,q_n$ are odd, whereas $P,p$ have opposite parity by $P^2-3p^2=1$. Hence $m,D$ have opposite parity, a contradiction. The stationary construction supplies the matching attainable bound at every $H$. This proves the complete nonstationary denominator staircase, including every rational matrix and every six-step ordered closure.

## Analytic exclusion at the first two Pell plateaus

The finite exclusion through $H=10$ also follows from unit-quaternion arithmetic. For $3\le H\le10$, suppose a repair strictly improves $1/\sqrt3$ and put $\gamma=\arccos(5/6)$, $\eta=\gamma-\pi/6$. The tangent difference formula gives
$$
 \tan\eta=\frac{\sqrt{33}-5}{5\sqrt3+\sqrt{11}}<\frac{149}{2390}<1/16,
$$
hence $\eta<1/16$. Every relative rotation has two Spin angles with nonnegative sum strictly below $\gamma$. Ordered closure requires one side's cumulative unit-quaternion product to be $-1$, so some step has one factor angle $\alpha\ge\pi/6$. If the other angle $\beta$ is positive, the primitive factor argument gives $\sin\beta\ge\sqrt N/(8D)$, while
$$
 p_0^2/3\le Q<11p_0^2/25.
$$
There is no possible $Q$ for $p_0=1,2$. For $p_0\ge5$, $\sin\beta\ge5/80=1/16>\eta>\beta$. For $p_0=4$, $Q\ge6$, so $\alpha-\pi/6\ge\arctan(\sqrt6/4)-\arctan(1/\sqrt3)>1/80$, giving $\beta<1/20\le\sin\beta$. For $p_0=3$, the only possible $Q$ is three, hence $N=12$. The positive integer $8D/\sqrt{12M}$ forces $M=3l^2$ with integer $l$ and $3\mid D$. Since $\beta>0$, the imaginary squared sum of the smaller factor is at least two, by reduction modulo three. Therefore $\sin\beta\ge\sqrt{24}/(8D)\ge\sqrt{24}/72>1/16$. All mixed possibilities contradict the error bound.

The step with $\alpha\ge\pi/6$ must therefore be one-sided. Its same-parity integers $m,D$ would satisfy $5/3<m/D<\sqrt3$. Writing $k=(m-D)/2$ gives $1/3<k/D<3/8$. But $D\le10$ forces $k=1,2,3$, and no integer $D$ satisfies $8k/3<D<3k$. This proves the exclusion analytically, in addition to the exact finite replay. The column-distance argument covers $H=1,2$.

## Classification of all stationary minimizers

The set of exact-order-six stationary minimizers consists of precisely two matrices for $q_n\le H<2q_n$ and four for $2q_n\le H<q_{n+1}$. Writing $b=(\epsilon,s_1,s_2,s_3)/2$, they are
$$
 Y=[a,b],\qquad
 a=\frac{(-\epsilon q_n,A_n,\sigma_1,\sigma_2)}{2q_n},
 \qquad \sigma_1,\sigma_2\in\{1,-1\},
$$
subject only to their matrix height. The product of the four integer numerators of $a$ with the four signs of $2b$ is either $1$ or $-1$ modulo four. The matrix height is $q_n$ for the first case and $2q_n$ for the second. In particular, the two controls of height $q_n$ are distinct. Calling them $Y_1,Y_2$, the nonconstant schedule consisting of three applications of $Y_1$ followed by three of $Y_2$ achieves the same optimum, since $Y_2^3Y_1^3=I$.

Here is necessity. At the exact stationary optimum, the common sixth-power minus-one case with a nonpure left factor can tie the error bound of one only if $\alpha=\pi/3$ and $\beta=0$. The latter would force $b'=b$, incompatible with the common minus-one case. The pure-left, nonpure-right case is strictly excluded by the earlier estimate. The pure-pure case has order at most two. Thus an order-six minimizer has common sixth power one and equality forces the relative right angle to be zero and the left $i$-coordinate to be $A_n/(2q_n)$. Its left scalar is $-\epsilon/2$ because the alternative scalar $\epsilon/2$ gives the third power equal to the identity. If $D$ is its reduced matrix denominator, the coefficient extraction and $\gcd(A_n,q_n)=1$ imply $D=kq_n$. Since $H<q_{n+1}<4q_n$, one has $k\in\{1,2,3\}$. The remaining two integer imaginary coordinates satisfy $B^2+C^2=2k^2$, hence $|B|=|C|=k$ in all three cases. This identifies the four sign choices. Each matrix entry numerator is a sum of four odd signed terms. Their product is $1$ modulo four for one sign parity and $-1$ for the other, giving the claimed exact denominator, using the extraction lower bound.

If the stationary constraint is instead $Y^6=I$, with no restriction on its exact order, there are two additional classes of minimizers. Order-three controls are the same displayed left family with scalar $+\epsilon/2$. Their two height-$q_n$ sign choices and two height-$2q_n$ sign choices follow from the same product test.

Order-two controls have $a=i$ and $b'$ pure. For $H\ge11$ this follows from the one-sided rigidity. For $3\le H\le10$ the analytic mixed-angle exclusion above remains valid with the non-strict cap $\alpha+\beta\le\gamma$, because all bounds excluding mixed angles are strict and the pure right factor has relative angle at least $\pi/6$. Write
$$
 b'=(0,s_1w_1,s_2w_2,s_3w_3)/D.
$$
The matrix denominator is the coordinate denominator of $b'$. Equality gives $\sum_i w_i=kA_n$ and $\sum_i w_i^2=k^2q_n^2$, with $D=kq_n$ and $k=1,2,3$. Consequently
$$
 (w_1-w_2)^2+(w_2-w_3)^2+(w_3-w_1)^2=2k^2.
$$
After sorting the three integers, the two successive differences $x,y\ge0$ obey $x^2+xy+y^2=k^2$. For $k=1,2,3$ the nonnegative solutions are $(0,k),(k,0)$. Thus $w$ is a permutation of $(t,t,t+\sigma k)$, where $\sigma\in\{1,-1\}$ and $t=k(A_n-\sigma)/3$. For $k=1,2$, integrality forces $\sigma\equiv A_n\pmod3$, and the $k=2$ representation reduces to denominator $q_n$. For $k=3$, the same sign again reduces to $q_n$. The opposite sign gives denominator exactly $3q_n$, since any common divisor of all three numerators divides three, and they are not divisible by three. Hence there are exactly three order-two minimizers of height $q_n$ and three additional ones of height $3q_n$ if this is within the budget.

The remaining budgets $H=1,2$ are covered by exact enumeration. Every special orthogonal matrix of denominator at most two is either a signed permutation or a half-integer Hadamard matrix. Testing $Y^6=I$ and positive semidefiniteness of $X^{\mathsf T}Y+Y^{\mathsf T}X-I$ by all principal minors gives, at denominator one, three order-two, two order-three and two order-six matrices, and at reduced denominator two, two order-three and two order-six matrices. These are precisely the displayed families, with $q_0=1$. Thus the classification covers every budget. The arithmetic replay checks all sign patterns and the first twelve Pell pairs, including the exact order and height of 768 order-six controls and 1920 order-two or order-three controls.

## Every optimal angle on the first half of a Pell plateau

For $q_n\ge11$ and $q_n\le H<2q_n$, every optimal six-step schedule has all six relative quaternion factors of scalar part $A_n/(2q_n)$ and all six original control matrices of exact denominator $q_n$.

Write $A=A_n$, $q=q_n$, $r=A/q$, $\theta_0=\pi/6$, $\gamma=\arccos(r/2)$ and $\eta=\gamma-\theta_0$. By the rigidity theorem all corrections lie on one side. Their conjugated factors $c_j$ have ordered product $-1$. Each has angle in $[\theta_0-5\eta,\gamma]$. For its original matrix denominator $D$, write $m=2D\operatorname{Re}c_j$. The same-parity condition and the unimodular Pell-neighbor representation give
$$
 (m,D)=j(A,q)+k(3q,A),\qquad
 m/D-r=2k/(qD),\qquad k\ge0.
$$
The angle band gives $m/D-r\le\sqrt3-r+5\eta\le6(\sqrt3-r)<3.5/q^2$. Since $D<2q$, one has $k\le3$ and $0<j+kr<2$. For $k=0$ this gives $(m,D)=(A,q)$. For $k=1$ it gives $(3q-A,A-q)$ or $(3q,A)$. For $k=2$ the smaller denominator $2A-3q<q/2$ violates the gap bound, and the other possibility doubles $(3q-A,A-q)$. For $k=3$, even the larger denominator $3A-4q<5q/4$ violates the gap bound. Thus there are three scalar types, with ratios $r$, $(3-r)/(r-1)$ and $3/r$, respectively.

The latter two types have angles below $\theta_0$. For the second, differentiating $(3-r)/(r-1)$ on $[r,\sqrt3]$ shows its ratio exceeds $\sqrt3$ by at least $(2+\sqrt3)(\sqrt3-r)>3\eta$. Because the derivative of $2\cos\theta$ has absolute value at most one for $0\le\theta\le\theta_0$, the angle deficit is strictly larger than $3\eta$. For the third, let $\theta_C=\arccos(3/(2r))$. Then
$$
 \cos(\gamma+\theta_C)=\tfrac34-\sqrt{(1-r^2/4)(1-9/(4r^2))}>\tfrac12,
$$
because $r^2+9/r^2>6$. Hence $\theta_C<\theta_0-\eta$. A closed six-factor word must have total angle at least $\pi$. Its possible multisets are therefore six Pell factors, five Pell factors and a single second or third type, or four Pell factors and two third types. A type occurring once with matrix denominator $A-q$, $2(A-q)$, or $A$ is impossible. Some prime divides this denominator and none of the five remaining matrix denominators $q$. Closure would express that matrix as a product of transposes of matrices integral at the prime, contradicting the reduced denominator.

It remains to exclude four Pell factors and two third-type factors. At each step $D c_j$ belongs to the Hurwitz order, the quaternions with either integral coordinates or all four coordinates half-integral with odd doubled coordinates. This follows from the coefficient extraction and the common coordinate parity proved above. This order is closed under multiplication and the conjugations by $i$ and $b$ preserve it. Thus products with denominators $D_1,\ldots,D_s$ have scalar denominator dividing $2D_1\cdots D_s$.

Cyclically rotate the word so the shorter Pell segment between the two third-type factors has length $\ell\in\{0,1,2\}$. Since the product is $-1$, the angle of any segment and that of its complementary segment sum to $\pi$. If $\ell=0$, the scalar of the product of the two consecutive third-type factors has denominator dividing both $2A^2$ and $2q^4$, hence belongs to $\tfrac12\mathbb Z$. Its angle lies in $[\pi-4\gamma,2\theta_C]$, so its scalar lies strictly between $1/2$ and $3/4$, a contradiction. If $\ell=1$, the product of the segment consisting of two third-type factors and one Pell factor has scalar denominator dividing $\gcd(2A^2q,2q^3)=2q$. Its angle belongs to $[\pi-3\gamma,2\theta_C+\gamma]$. Its scalar is then positive and at most $\sin(3\eta)<3/q^2<1/(2q)$, again impossible.

Finally let $\ell=2$. Each of the two consecutive Pell pairs has angle strictly larger than $\pi/3$, since its complementary segment has angle at most $2\gamma+2\theta_C<2\pi/3$. For any such pair with imaginary integer numerators $v,w$ in the denominator $2q$, both squared norms equal $q^2+2$, and the product scalar is
$$
 \tfrac12-1/q^2+\|v-w\|^2/(8q^2)<\tfrac12.
$$
Thus $\|v-w\|^2<8$. All their coordinates are odd, so either $v=w$ or exactly one coordinate changes by two. The latter cannot occur because both conjugated factors still give an integral matrix after multiplying $X c_j$ on the corresponding side and scaling by $q$. The signed permutations of imaginary numerators induced by conjugation with $i$ or the native $b$ preserve the mod-four sign-product condition. Changing a single numerator by two changes that scaled matrix by half-integers in its bilinear entry formula. Consequently each pair consists of two identical factors. Denote their products by $U,W$, so that $U=c^2=-1+(A/q)c$ and likewise for $W$.

Writing the two third-type factors as $P,P'$, the product identity becomes $PUP'W=-1$. Work in the rational quaternion ring with denominators coprime to $A$, where $U,W$ and their inverses are congruent to $-1$ modulo $A$. Both $AP'$ and $AP^{-1}$ have half-integral coordinates and are in this ring because $A$ is odd. The identity
$$
 AP'=-U^{-1}(AP^{-1})W^{-1}
$$
then reduces to $AP'\equiv-AP^{-1}\pmod A$. Their scalar parts are both $3q/2$, so $A$ divides $3q$, contradicting $\gcd(A,q)=1$ and $A\ge19$. All mixed scalar patterns have been excluded. Thus every optimal relative factor has the Pell angle itself and every original control has reduced denominator $q$ on the stated half-plateau.

## Different optimal angles do occur on a later half-plateau

The first-half angle theorem cannot be extended to all $H$. Take the Pell pair $(A,q)=(265,153)$ and the reference right half-unit $b=(-1+i+j+k)/2$. At height $H=418$, the following left-sided conjugated factors are unit quaternions:
$$
 c=\frac{181-82i-64j+10k}{209},\qquad
 d=\frac{265-119i-95j+15k}{306}.
$$
Their scalar parts satisfy $\operatorname{Re}c=181/209>265/306=\operatorname{Re}d$. Their product has scalar part $1/2$, as is seen directly from
$$
 cd=(31977-43279i-34115j+5539k)/63954.
$$
The unit-quaternion cubic identity gives $(cd)^3=-1$. Use these two factors alternately as the conjugated corrections $C_j$. Undo the conjugation by taking $R_j=X^{j-1}C_jX^{-(j-1)}$ and $T_j=XR_j$, with the factors acting by left multiplication. The ordered product of the six $T_j$ is the identity. Their reduced matrix denominators are alternately $418$ and $153$, and each error Gram matrix is $(2-2\operatorname{Re}c_j)I$. The maximum error is therefore exactly $\sqrt{2-265/153}$. There is also a right-sided realization obtained by changing the signs of the $k$ coordinates of both quaternions. These are explicit optimal schedules with two distinct correction angles.

An exhaustive exact check establishes the first mixed-scalar threshold on each of the Pell plateaus with $q=11,41,153$. For a fixed plateau, enumerate every potential numerator $m$ at every denominator $D\le q_{n+1}-1$ in the closed interval
$$
 2D\cos\gamma\le m\le-2D\cos(5\gamma).
$$
Both bounds are rational polynomials in $\cos\gamma=A/(2q)$. Enumerate the remaining three integer coordinates of squared sum $4D^2-m^2$, and use the exact bilinear integrality test for the corresponding side. Deduplicate rational quaternions, remembering their least feasible denominator. The pair-product scalar must be at most $-\cos(4\gamma)$ for every adjacent pair in a closed six-factor word. The scalar of each three-factor segment lies in $[\cos(3\gamma),-\cos(3\gamma)]$. These are necessary conditions by the complementary-segment triangle inequalities. For all surviving ordered triples, compare their exact rational products against the negatives of the inverses of other triples, including a triple against itself. This certifies the existence or absence of every allowed six-factor closure, using integer comparisons and no angular floating-point tolerance.

The candidate counts per side are $516,1920,7464$ on the three plateaus. The first two admit no mixed-scalar optimal closure at any height on their plateaus. The third admits mixed-scalar closures exactly from height $418$ onward, and their denominator multisets are $\{418,418,418,kq,kq,kq\}$ with $k=1,2,3$ when permitted by the budget. The explicit pair above realizes the least threshold. This distinguishes rigidity of the optimal error from rigidity of its realizing angles.

## An exact Eisenstein norm criterion for alternating mixed angles

Let $n\ge1$, $(A,q)=(A_n,q_n)$, $p=(A+q)/2$, $P=(A+3q)/2$ and $g=pq-1$. There exists an optimal alternating schedule with scalar parts $P/(2p)$ and $A/(2q)$, whose consecutive pair has scalar product part $1/2$, precisely when $n$ is even and
$$
 \frac g2=x^2+xy+y^2\qquad(x,y\in\mathbb Z).
$$
In that case it can be realized at matrix budget $H=2p=A+q$. This criterion concerns the indicated two scalar types. It permits a global construction from a binary quadratic norm certificate.

Indeed, write the two units as $(P,u)/(2p)$ and $(A,v)/(2q)$. Their norm and product equations are exactly
$$
 \|u\|^2=p^2-1,\qquad
 \|v\|^2=q^2+2,\qquad
 u\cdot v=g.
$$
Here $P^2-3p^2=1$. The Gram determinant is $4g$ by $2p^2-2pq-q^2=-1$. If $n$ is odd, $p$ is divisible by four, so the first squared sum equals seven modulo eight, an impossibility. For even $n$, $p,q$ are odd and $P$ even. Every representation of $p^2-1$ by three integer squares has all coordinates even by reduction modulo eight, and every representation of $q^2+2$ has all coordinates odd. Moreover, $u/2$ has integer coordinates. Put $x_0=u/2$.

Here are the exact local conditions for the Gram embedding into three integral squares. Over $\mathbb Z_2$, prescribe the odd-coordinate vector $v=(q,1,1)$ of unit norm squared $q^2+2$. Its orthogonal complement is an even unimodular binary lattice of determinant square class three, since the full lattice has determinant one and the prescribed unit norm is three modulo eight. Such a binary lattice has norm form twice a unit multiple of the unramified quadratic norm. The latter has even valuations and represents all units. The squared norm of the component of $x_0$ orthogonal to $v$ is $g/(q^2+2)$. Therefore local existence is equivalent to the valuation of $g$ at two being odd. Conversely a vector of the prescribed norm in that complement, plus the integral projection $(g/(2(q^2+2)))v$, yields the required $x_0$.

For an odd prime $\ell\ne3$ dividing $g$, the Pell relation and $pq\equiv1$ give $(q^2-1)(q^2+2)\equiv0\pmod\ell$. If $q^2\equiv1$, the prescribed squared norm of $v$ is a unit of square class three. Its complement is binary unimodular of discriminant square class $-3$. If $q^2\equiv-2$, prescribe the vector $u$, whose norm squared is a unit of class $-3/2$, and the complementary discriminant is again $-3$ since $-1/2$ is a square. All prescribed unit norms occur in the ternary unimodular lattice over $\mathbb Z_\ell$, by a nonsingular finite-field solution and Hensel lifting. The complementary squared norm is the Gram determinant divided by the prescribed unit norm. In the split binary complement all integral values occur. In the nonsplit binary complement, the unramified quadratic norm represents exactly values of even valuation. Consequently local existence at $\ell\ne2,3$ is equivalent to an even valuation of $g$ whenever $\ell\equiv2\pmod3$. When $\ell$ does not divide $g$, the Gram lattice is unimodular and embeds by diagonalizing it into unit norms and applying the same finite-field and lifting argument.

For completeness the condition at three adds no independent global obstruction. Consider the positive ternary rational form given by the required binary Gram matrix orthogonally summed with the one-dimensional form of coefficient $(4g)^{-1}$. Its determinant is one. Once the local conditions above hold, its Hasse invariants agree with the standard sum of three squares at every finite prime except possibly three, and at the real place. Hilbert reciprocity forces agreement at three as well, and the Hasse–Minkowski theorem gives a rational ternary isometry. If three does not divide $g$, the unimodular argument already gives the local integral embedding. If three divides $g$, all three Gram coefficients are divisible by three, and
$$
 2(p^2-1)-2g-(q^2+2)=-3
$$
shows their minimum valuation is exactly one. Integral diagonalization at three gives norms $3a$ and $3^{e-1}c$, with $a,c$ units and $e=v_3(g)\ge2$. In the standard ternary lattice at three, choose an integral hyperbolic pair $e_1,f_1$ with inner product one, and an orthogonal vector of norm $-1$ after unit rescaling. Such a pair follows by lifting a nonzero isotropic vector modulo three and completing it. The primitive vector $e_1+(3a/2)f_1$ has norm $3a$ and integral complement with basis norms $-3a,-1$. A rational representation of $3^{e-1}c$ in this complement exists by the local rational isometry and extension of isometries of a nondegenerate subspace. The two terms in its binary norm have valuations of opposite parity, so they cannot cancel. Their sum is integral only if both coordinates are integral. This gives the required local integral representation.

The local integral embeddings can be assembled into a global one. Use the rational ternary isometry and transport the standard local unimodular lattices so that they contain the two fixed rational Gram vectors at every prime. At all but finitely many primes the standard lattice suffices. Intersecting these local lattices in the rational vector space produces a positive integral unimodular lattice of rank three containing both vectors. Every such rank-three lattice is isometric to the standard integer lattice. Indeed Minkowski's convex body theorem applied to a ball of radius strictly less than $\sqrt2$ gives a vector of norm one in rank three, since a ball with radius just below $\sqrt2$ has volume greater than eight. The integral norm-one vector splits off an orthogonal summand. The rank-two complement likewise has a norm-one vector by the disk area bound, leaving rank one. Thus the two Gram vectors have integer coordinates in a common orthonormal basis.

The preceding local conditions are equivalent to the displayed Eisenstein norm equation by the norm factorization theorem in the Euclidean ring of Eisenstein integers. Its inert rational primes are those congruent to two modulo three, including two. The even valuation condition for $g/2$ at two is precisely the odd valuation condition for $g$.

The matrix budget follows directly from the parity of the vectors. Since $u$ is even and $P$ even, the first unit has denominator $p$. The scalar numerator $P/2$ is coprime to $p$ and the matrix obtained by composing with the native half-unit has denominator $2p$: each numerator sum of its four signed entries is odd, because the sum of their squares is $p^2$. The other unit has odd doubled numerators and denominator $2q$. Reversing the same imaginary-coordinate sign in both vectors preserves all Gram equations and exchanges the two matrix denominator possibilities $q,2q$ of the latter unit. Thus it can be chosen with matrix denominator $q$. The same statement holds for the right-side action. The six conjugated alternating factors have product $-1$, and the original six controls have identity product and exact maximum error $E_H$.

The criterion also covers the existence question if the second unit initially uses matrix denominator $2q$ or $3q$ within the same plateau. Its imaginary numerators at denominator $2kq$, $k=2,3$, give the same Gram matrix upon division by $k$. For $k=2$ the common parity forces integral divided coordinates, and for $k=3$ they are integral at every prime except three. Thus all the necessary local conditions at two and the other inert primes still hold, and the sufficiency argument produces a realization using matrix denominator $q$.

A second exact witness has index $n=52$,
$$
 A=752889512610912685804277096425,\quad
 q=434680962775956580904376592953,\quad
 p=593785237693434633354326844689.
$$
The integers $x=239184963766157677934680228534$ and $y=154751545506065984799572700128$ satisfy $x^2+3y^2=g/2$. Therefore $(x-y,2y)$ gives the required Eisenstein norm. This is an existence certificate for the much larger plateau without large-prime factorization.

The index $n=52$ also has explicit integral Gram vectors
$$
\begin{aligned}
 u={}&(161173727752809251075853146420,\\
 &477401347661430350326526695552,\\
 &-314152655942874531795954391796),\\
 v={}&(117987357560330382798891506997,\\
 &349482042090020437314816553441,\\
 &-229975705482888959568217067189).
\end{aligned}
$$
Their three Gram identities hold exactly. The replay recovers the six original matrices, verifies their product is the identity, and checks the alternating reduced denominators $2p,q$ and both error Gram matrices.

For the infinitude question, write $(2+\sqrt3)^n=V_n+U_n\sqrt3$. Then $p-q=U_n$, $2p+q=q_{n+1}$ and $g=U_nq_{n+1}$. For even $n$, the doubling formula $U_{2m}=2V_mU_m$ gives $v_2(g)=1+v_2(n)$. Also $q_{n+1}=3V_n+5U_n$, so the two factors share at most a factor of three. Thus the norm criterion requires even valuation of every odd inert prime separately in both factors, and $v_2(n)$ must be even. These identities reduce infinitude to an explicit norm problem for the Pell sequences. A proof of infinitely many satisfying indices remains open in this construction.

## Arithmetic progressions cannot guarantee the alternating construction

Every infinite arithmetic progression of indices contains infinitely many failures of the alternating norm criterion. To prove this, fix the progression $n\equiv n_0\pmod M$, $M>0$. By the Chinese remainder theorem and Dirichlet's theorem on primes in arithmetic progressions, choose a prime $\ell> M+3$ with $\ell\equiv11\pmod{24}$ and $\ell\not\equiv1\pmod r$ for every prime $r\ge5$ dividing $M$. Such residues can be chosen nonzero modulo every $r$. In particular $\ell$ is Eisenstein inert, three is a square modulo $\ell$, and two is a nonsquare. The element $\lambda=2+\sqrt3=(1+\sqrt3)^2/2$ modulo $\ell$ is a nonsquare, while $v_2(\ell-1)=1$. Its order therefore has the form $2d$ with $d$ odd. The prescribed residues give $\gcd(d,M)=1$, including at three because $3\nmid\ell-1$.

The expression for $U_m$ in terms of $\lambda^m$ shows that $q_{n+1}=U_{n+2}-U_{n+1}$ is, up to an $\ell$-adic unit, $\lambda^{2n+3}+1$. This identity uses either of the square roots of three lifted to $\mathbb Z_\ell$, since $2\sqrt3$ and $\lambda-1$ are units. For $L=2n+3=d k$ with $k$ odd, lifting the exponent gives
$$
 v_\ell(q_{n+1})=v_\ell(\lambda^d+1)+v_\ell(k).
$$
The Chinese remainder theorem lets $n$ vary in the prescribed progression while imposing $d\mid L$ and $v_\ell(k)=0$ or $1$, as needed to make the displayed valuation odd. Each resulting congruence class contains infinitely many positive indices. Since $\gcd(U_n,q_{n+1})\mid3$, the other factor of $g$ cannot cancel that odd valuation. Therefore the Eisenstein norm criterion fails on infinitely many indices in every progression.

A fixed rational affine formula for the first integer vector also cannot provide infinitely many solutions. Indeed suppose $u=pa+qb+c$ for fixed rational three-vectors $a,b,c$ and $\|u\|^2=p^2-1$ on infinitely many Pell pairs. The difference of these two polynomials of degree at most two vanishes on the irreducible conic $2p^2-2pq-q^2+1=0$ and must be its constant multiple. Evaluation at zero forces that multiple to be $1+\|c\|^2>0$, while comparison of the $q^2$ coefficient would give $\|b\|^2<0$. This excludes affine formulas of this particular type.

## Complete two-period classification and the sparseness of its indices

Consider optimal alternating one-sided corrections with two distinct quaternion angles for $n\ge2$ and $q_n\le H<q_{n+1}$. For $q_n\ge11$ every optimal schedule has one side by rigidity. If the schedule alternates a pair $c,d$ with $(cd)^3=-1$, their larger angle must be the Pell angle $\gamma$, by the exact optimal error. The product angle must be $\pi/3$, since the sum of both angles is less than $2\pi/3$. Thus the smaller angle belongs to $[\pi/6-\eta,\gamma)$. Writing its scalar as $m/(2D)$, the parity and neighbor calculations give
$$
 (m,D)=j(A,q)+k(3q,A),\qquad
 0<m/D-A/q=2k/(qD)\le2(\sqrt3-A/q).
$$
Here $D<(A/q+2)q$ gives $k\le2$. If $k=2$, the bound on the gap implies $D/q\ge\sqrt3+A/q$. In the representation $D/q=j+2A/q<A/q+2$ one has $j\le0$, a contradiction. If $k=1$, the possible $j$ are $-1,0,1$. The first two produce the previously excluded angle deficits greater than $\eta$. The last produces the upper-neighbor ratio $(A+3q)/(A+q)=P/p$. Thus the Eisenstein criterion is necessary and sufficient for every such alternating pair. The same calculation works under the one-sided hypothesis for the smaller Pell pair $q=3$. The scalar parity and all denominator arguments remain explicit.

Let $Z(N)$ count the positive indices $n\le N$ satisfying this criterion. In fact
$$
 Z(N)=O\left(N\sqrt{\frac{\log\log N}{\log N}}\right),
$$
so successful indices have natural density zero. This bound uses the following prime divisibility obstruction.

For odd $L$ put $Q_L=q_{(L-1)/2}$. For any prime $r\equiv5,7\pmod{12}$, the sequence $q_m$ modulo three has period six with values $1,0,2,2,0,1$. Consequently $Q_r\equiv2\pmod3$. Since $Q_r$ is odd, choose an odd prime $\ell_r\equiv2\pmod3$ which divides $Q_r$ to odd order. In the unramified local field containing $\sqrt3$, the formula for $U_m$ shows that $Q_L$ is an $\ell_r$-adic unit times $\lambda^L+1$, with $\lambda=2+\sqrt3$. Thus $\lambda^r=-1$ over the residue field. The order of $\lambda$ is $2r$ because order two would force $\ell_r\mid6$. As $\lambda$ belongs to the norm-one torus (or the split multiplicative group), its order divides $\ell_r-(3/\ell_r)$. Hence $\ell_r\ge2r-1>r$. For $L=2n+3$ divisible by $r$, the quotient $L/r$ is odd and lifting the exponent gives
$$
 v_{\ell_r}(Q_L)=v_{\ell_r}(Q_r)+v_{\ell_r}(L/r).
$$
The two factors of $g$ share at most a factor of three, so the norm criterion requires $\ell_r\mid L$ whenever $r\mid L$. This gives an obstruction for every prime in the two stated progressions.

A short upper-bound sieve makes the estimate quantitative. Take $R=\log N$, $z=N^{1/8}$ and $x=z^c$ for a fixed sufficiently small positive constant $c$. Let $P_0$ be the product of primes $r\equiv5,7\pmod{12}$ in $[R,x]$. Every successful index either has no divisibility $r\mid 2n+3$ for this set, or has a simultaneous divisibility $r\ell_r\mid 2n+3$ for at least one $r$. Because the moduli are odd and $\ell_r>r$, the latter indices number at most
$$
 \sum_{R\le r\le x}\left(\frac{N}{r\ell_r}+1\right)=O(N/R+x).
$$

For the first set, use the divisor family $\mathcal D=\{d:d\mid P_0,d\le z\}$ and
$$
 G=\sum_{d\in\mathcal D}\frac{1}{\varphi(d)},\qquad
 y_d=\frac{\mu(d)}{G\varphi(d)},\qquad
 \lambda_d=d\sum_{e\in\mathcal D:d\mid e}\mu(e/d)y_e .
$$
The divisor family is closed under taking divisors, so inversion gives $y_e=\sum_{d\in\mathcal D:e\mid d}\lambda_d/d$, while $\lambda_1=1$. Also $|\lambda_d|\le d$ since the sum of $1/\varphi(e)$ over any subfamily is bounded by $G$. For every unsieved index the squared sum of the weights over divisors of $2n+3$ is one. Expanding those squares and using the single residue class modulo every odd least common multiple bounds the count from above by
$$
 N\sum_{d,e\in\mathcal D}\frac{\lambda_d\lambda_e}{[d,e]}
 +O\left(\bigl(\sum_{d\in\mathcal D}|\lambda_d|\bigr)^2\right)
 =\frac{N}{G}+O(z^4).
$$
The equality in the main term follows from $\gcd(d,e)=\sum_{k\mid d,e}\varphi(k)$ and the stated inversion, giving $\sum_k\varphi(k)y_k^2=1/G$.

The full divisor weight $W=\sum_{d\mid P_0}1/\varphi(d)$ equals $\prod_{r\mid P_0}(1-1/r)^{-1}$. Under the probability weights $1/(W\varphi(d))$, each prime is independently included in $d$ with probability $1/r$. In particular the mean of $\log d$ is $\sum_{r\mid P_0}\log r/r=O(\log x)$. Choosing $c$ small enough makes this mean at most $(\log z)/2$. Markov's inequality gives $G\ge W/2$. Mertens' theorem in the two prime progressions yields
$$
 W^{-1}\ll\sqrt{\frac{\log R}{\log x}}.
$$
Combining this estimate with $z^4=N^{1/2}$ and the simultaneous-divisibility bound proves the stated upper estimate for $Z(N)$. It remains compatible with infinitely many successful indices.

## A two-sequence sieve removes the logarithmic loss

The successful-index estimate strengthens to
$$
 Z(N)=O(N/\log N).
$$
Use the other factor $U_n$ of $g$ as well. For every prime $r\equiv5\pmod6$, the recurrence for $U_m$ modulo three gives $U_r\equiv2\pmod3$. Since $U_r$ is odd, choose an inert prime $m_r\equiv2\pmod3$ dividing it to odd order. The residue-field order of $\lambda=2+\sqrt3$ is $r$ or $2r$ because $\lambda^{2r}=1$ and orders one and two would force the prime to divide six. Thus $m_r>r$, and different source primes have different chosen targets. For $r\mid n$, the same local lifting calculation gives $v_{m_r}(U_n)=v_{m_r}(U_r)+v_{m_r}(n/r)$. Therefore success requires $m_r\mid n$ whenever $r\mid n$. The two sets of implications now concern respectively $n$ and $L=2n+3$.

Truncate both source sets at $x$. In each directed graph the edges go from a source to its chosen target. They are injective and strictly increasing, so the finite graph consists of disjoint paths. On a path $v_1\to\cdots\to v_k$, divisibility of any source forces divisibility of the remainder of the path, including its final target. Encode a divisibility pattern by the product of the primes in this nonempty tail, or by one when none of its sources divide the indicated integer. In the latter case the final target may be ignored. Let $a$ be the product of these path contributions for the first graph, concerning $n$, and $b$ for the second graph, concerning $L$. Thus $a\mid n$, $b\mid L$, and every source prime outside the respective product fails to divide its indicated integer. Necessarily $\gcd(a,b)=1$, since all primes in the graphs exceed three and $L-2n=3$.

For either graph and any fixed $s>1/2$, the sum of the reciprocal $s$-powers of all possible products is bounded independently of $x$. On a nontrivial path the nonempty-tail contribution is at most $C_s/(v_{k-1}v_k)^s$, by comparing the shorter tails with a geometric series of ratios at most $5^{-s}$. The product over paths is bounded by $\exp(C_s\sum_{j\ge5}j^{-2s})$, because their final edges are distinct and increasing. The same argument gives a uniform bound for the sum of weights
$$
 \frac1a\prod_{p\mid a}(1-2/p)^{-1}
$$
over the path products, since its factor for each prime is $1/(p-2)$ and the final-edge series again converges. Both estimates hold for the analogous products $b$.

Set $\varepsilon=1/16$, $z=N^{1/16}$ and $x=z^c$ for a sufficiently small fixed $c>0$. With $s=3/4$, indices whose products satisfy $a>N^\varepsilon$ are at most
$$
 \sum_{N^\varepsilon<a\le N}(N/a+1)
 =O(N^{1-\varepsilon(1-s)}+N^s).
$$
The sum here ranges over the possible path products, using their uniformly bounded $s$-power sum. The same estimate holds for $b>N^\varepsilon$, since $b\mid 2n+3$ and $b\le2N+3$. Both are smaller than the desired bound.

For each remaining pair $a,b\le N^\varepsilon$, impose the unique Chinese remainder class modulo $ab$ making $a\mid n$ and $b\mid L$. Sieve all the source primes at most $x$ which do not divide $ab$. A prime in the first source set forbids the residue $n=0$ and a prime in the second forbids $2n+3=0$, modulo that prime. These residues are distinct if both occur. Let $\omega(p)$ be the number of forbidden residues, equal to one or two, and set $g_0(p)=\omega(p)/p$, $h(p)=g_0(p)^{-1}-1$, extending both multiplicatively to squarefree products of these primes. On the divisor family $\mathcal D$ of such products at most $z$, set
$$
 G=\sum_{d\in\mathcal D}1/h(d),\qquad
 y_d=\mu(d)/(G h(d)),\qquad
 \lambda_d g_0(d)=\sum_{e\in\mathcal D:d\mid e}\mu(e/d)y_e.
$$
As before $\lambda_1=1$ and $|\lambda_d|\le1/g_0(d)\le d$. Expanding the square of the sieve weights, a least common multiple $[d,e]$ imposes $\omega([d,e])$ residue classes in the progression, each with count $N/(ab[d,e])+O(1)$. Since $g_0([d,e])=g_0(d)g_0(e)\sum_{k\mid d,e}h(k)$, the main quadratic form equals $1/G$. The error is $O(z^6)$, using $\omega([d,e])\le de$ and $|\lambda_d\lambda_e|\le de$. Thus the count is at most $N/(abG)+O(z^6)$.

The full divisor weight equals $\prod_p(1-\omega(p)/p)^{-1}$. In its normalized distribution the chance of including a prime is $\omega(p)/p$, so the mean logarithm of its divisor is $O(\log x)$. As above Markov's inequality ensures at least half the weight lies below $z$ when $c$ is small enough. Without the deleted primes dividing $ab$, the inverse product is $O((\log x)^{-1})$ by Mertens' theorem, since each of the two source families has prime density one half and their overlap contributes two forbidden residues. Deletion multiplies this upper bound by at most $\prod_{p\mid ab}(1-2/p)^{-1}$. The uniformly bounded sums of the weighted path products thus give
$$
 \sum_{a,b\le N^\varepsilon}\frac{N}{abG}=O(N/\log x).
$$
The errors sum to $O(N^{2\varepsilon}z^6)=O(N^{1/2})$. Combining the estimates and $\log x\asymp\log N$ proves the stronger count. Infinitude of successful indices is still an open question.

## Reduction of general optimal six-factor scalar patterns

For $q=q_n\ge11$ set $A=A_n$, $r=A/q$, $p=(A+q)/2$ and $P=(A+3q)/2$. The preceding angle band and parity show that the scalar of every conjugated one-sided factor is $m/(2D)$ with $(m,D)=j(A,q)+k(3q,A)$, $0<D<(r+2)q$, $k\ge0$ and
$$
 2k/(qD)\le6(\sqrt3-r).
$$
In particular $k\le6$. Using $19/11\le r<\sqrt3$ and $k(\sqrt3+r)/6\le j+kr<r+2$ for $k>0$, the possible pairs $(j,k)$ are
$$
 (1,0),(2,0),(3,0);
 \quad (-1,1),(0,1),(1,1);
 \quad(-2,2),(-1,2),(0,2);
 \quad(-3,3),(-2,3);\quad(-4,4);\quad(-5,5).
$$
Their distinct ratios $m/D$ consist of the Pell ratio $r$ and five others. In this section denote their types by $B,C,D_*,E,F$, corresponding respectively to $(j,k)=(-1,1),(0,1),(1,1),(-1,2),(-2,3)$. If $\theta$ is the angle of one of these five types, the angular budget cost $1+(\pi/6-\theta)/\eta$ has strict lower bounds
$$
 3+\sqrt3,\quad 2,\quad 3-\sqrt3,\quad
 1+11/(2\sqrt3-1)^2,\quad1+23/(3\sqrt3-2)^2
$$
respectively. Indeed each non-Pell ratio exceeds $\sqrt3$ by $(\sqrt3-r)(k\sqrt3-j)/(j+kr)$, and $2\cos\theta$ has derivative of magnitude at most one below $\pi/6$. The sum of these costs in a six-factor closure is at most six, by the spherical triangle inequality. Listing the non-Pell multisets of cost less than six gives
$$
\begin{gathered}
 B;\quad F,FD_*,FD_*^2,FC;\quad
 E,ED_*,ED_*^2,EC,E^2;\\
 C,CD_*,CD_*^2,CD_*^3,C^2,C^2D_*;\quad D_*,D_*^2,D_*^3,D_*^4.
\end{gathered}
$$
In each case the remaining factors are Pell factors.

The Hurwitz order improves denominator exclusion. If $H_0$ is the actual matrix denominator of a one-sided correction $c$, the doubled coordinates of $H_0c$ are integral and all have the same parity. Thus $H_0c$ belongs to the Hurwitz order, and if $H_0$ is even then $(H_0/2)c$ also belongs to it. This is unaffected by the conjugations defining $C_j$. A product in the order has half-integral scalar. If one factor occurs singly with twice-scalar reduced denominator $s$, closure implies $s$ divides the product of the Hurwitz clearing denominators of all other factors. The Pell type has clearing denominator $q$ or $3q$. Types $C,D_*,E,F$ have clearing denominators $A,p,e=2A-q,f=3A-2q$, respectively. Type $B$ has twice-scalar denominator $u=(A-q)/2=U_n$. The scalar ratios of $E,F$ are already reduced: their numerator-denominator gcd divides $2k$ by the determinant identity, and for $F$ its numerator is prime to three.

The isolated $B$ is impossible because $\gcd(u,q)=1$ and $u$ is not a power of three for $n\ge2$. For even $n$ it is even, and for odd $n$ this follows by factoring $(V_n-1)(V_n+1)=3U_n^2$ into coprime odd factors. A power of three would force $V_n=2,U_n=1$. The isolated $C$ is impossible since $A$ is coprime to all other denominators in its listed patterns, including three. The same power-of-three argument excludes isolated $D_*$ when only Pell factors and $C$ factors remain.

For isolated $E$, one has $\gcd(e,q)=\gcd(e,A)=1$ and $\gcd(e,p)\mid3$. Hence $e$ would be a power of three. If $v_3(e)>1$, the relation $e=4p-3q$ forces $v_3(p)=1$, so each of the other five clearing denominators contributes at most one factor of three. Thus $e\le243$. The two small plateaus give $e=27,101$ for $q=11,41$. The latter is not a power of three and the former is excluded by the exact replay. Similarly $\gcd(f,q)\mid3$, $\gcd(f,p)\mid5$, $\gcd(f,A)=1$. If $v_3(f)>1$, then $v_3(q)=1$, and if $v_5(f)>1$, then $v_5(p)=1$, by $f=3A-2q=6p-5q$. The listed isolated $F$ patterns therefore give $f\le3^{10}=59049$. The values $f$ for indices $2$ through $7$ are $35,131,489,1825,6811,25419$, each with a prime divisor outside $\{3,5\}$. All later values exceed the bound. This excludes isolated $F$.

Consequently every mixed closure has one of the non-Pell multisets
$$
 C^2,\quad E^2,\quad D_*^2,\quad D_*^3,\quad D_*^4.
$$
The fourth-power case $D_*^4$ can also be excluded. When $D_*$ exists, $p$ is odd and the factor is an integral numerator over $p$, by the upper-neighbor parity calculation. Let its angle be $\theta_D$, and write $\delta_D=\pi/6-\theta_D> (2-\sqrt3)(\sqrt3-r)$. Between the two Pell factors the shorter cyclic gap contains zero, one or two $D_*$ factors. With gap zero, the Pell pair scalar is in $[1/2-1/q^2,1/2)$, since its complement has four angles below $\pi/6$. Its denominator divides $\gcd(2(3q)^2,p^4)\le9$, impossible. With gap one, the Pell–$D_*$–Pell triple scalar is strictly between $-2\eta$ and zero, with denominator dividing $\gcd(18q^2p,p^3)\le9p$. For $q\ge41$ this contradicts $2\eta<2/q^2<1/(9p)$. The smaller plateau was exactly excluded.

With gap two, both adjacent $D_*$ pairs must consist of identical factors. For such a pair written $c=(S,u)/p,c'=(S,v)/p$, the difference between its maximum possible product angle $2\theta_D$ and its actual angle is at most $2\eta-4\delta_D<(4\sqrt3-6)(\sqrt3-r)$. Thus
$$
 \|u-v\|^2 < \sqrt3 p^2(4\sqrt3-6)(\sqrt3-r)\le\sqrt3.
$$
The squared difference is an even integer because $u,v$ have equal integral squared norm, so it is zero. Write the closure as $d c^2 d' c'^2=-1$ with Pell factors $d,d'$. The opposite signed triple scalars and $c^2=-1+(P/p)c$ imply, with $s=\operatorname{Re}(dc)$, $s'=\operatorname{Re}(d'c')$,
$$
 (P/p)(s+s')=A/q.
$$
The Hurwitz denominator gives $6pq(s+s')\in\mathbb Z$, hence $P\mid6A p^2$. But $\gcd(P,p)=\gcd(P,A)=1$ and $P>6$. This contradiction eliminates $D_*^4$.

For $C^2$ or $E^2$, two adjacent non-Pell factors have scalar strictly above $1/2$ and at most $1/2+4\eta$, with denominator dividing $\gcd(2s^2,2(3q)^4)\le162$ for $s=A,e$. This is impossible for $q\ge41$ and the smaller case is covered exactly. If their shorter gap is one Pell factor, the corresponding triple scalar is positive and below $3\eta<3/q^2$, with denominator dividing $54q$. This is impossible for $q\ge2131$ and the lower plateaus are covered by exact replay. Hence these two multisets require cyclically alternating pairs of Pell factors separated by the two non-Pell factors. The remaining mixed cases are $C^2,E^2,D_*^2,D_*^3$.

## Exact search on two further complete plateaus

An improved integer search uses the same scalar and norm enumeration, generating sorted nonnegative coordinate triples and then their signed permutations. The adjacent pair test implies
$$
 \|c-d\|^2\le2-4\cos^2\gamma-2\cos4\gamma
 =6/q^2-4/q^4<9/q^2.
$$
Thus the integer cell indices of the imaginary coordinates, obtained by taking floors after scaling by $q$, differ by at most three. Examining only these cells and then performing the exact rational scalar test retains every eligible pair. This avoids quadratic pair comparisons and fixed-width integer overflow.

With this search, the full plateaus for $q=571$ and $q=2131$ have respectively $24096$ and $85536$ candidate quaternions per side and $18144$ and $66432$ eligible ordered adjacent pairs. Exact triple-product intersection shows that every optimal closure in both plateaus uses only Pell scalars. Together with the previous plateaus, this verifies no mixed closure at $q=11,41,571,2131$ and the first mixed closure at $q=153,H=418$.

## Eliminating two further-angle factors by paired scalar sums

The remaining $E^2$ case is impossible at every plateau. The preceding cyclic-gap result reduces it to the word $EPP EPP$, where $P$ here designates a Pell factor. Let $e=2A-q$, $m=6q-A$. The $E$ quaternion has denominator $2e$ and three odd imaginary numerators $u$ of squared norm $e^2-22$, since $m^2-3e^2=22$. Write a Pell factor with common denominator $6q$ and imaginary numerator $v$ of squared norm $9(q^2+2)$. All coordinates of $v$ are odd. The Pell identity gives
$$
 (e^2-22)(q^2+2)=(eq-2)^2-64.
$$
Cauchy–Schwarz then implies $u\cdot v<3eq-6$. Since this dot product is odd, it is at most $3eq-8$. With $mA=3eq+2$, every mixed $E$–Pell pair has product scalar at least
$$
 \frac{3mA-u\cdot v}{12eq}\ge\frac12+\frac7{6eq}.
$$
For a six-factor word closing to $-1$, divide the cyclic word into three adjacent pairs. The product angles sum to at least $\pi$. Their scalars are positive, as their angles are at most $2\gamma<\pi/2$ for $q\ge11$. Concavity of arccos implies their scalar sum is at most $3/2$.

Choose a pairing containing either of the two consecutive Pell pairs, so the other two pairs are mixed. If its two Pell factors are distinct, their common odd numerators differ by a vector of squared norm at least four. Its scalar is therefore at least $1/2-1/q^2+4/(72q^2)=1/2-17/(18q^2)$. The two mixed surpluses are at least $7/(3eq)>17/(18q^2)$ because $e/q<2\sqrt3-1<42/17$. The scalar sum would exceed $3/2$. Consequently each Pell pair must consist of identical factors. Let the word be $S d^2 S' d'^2=-1$. The scalar parts of its two triple products are negatives of one another and $d^2=-1+(A/q)d$. Hence
$$
 (A/q)\bigl(\operatorname{Re}(Sd)+\operatorname{Re}(S'd')\bigr)=m/e.
$$
Both scalars on the left have denominator dividing $6eq$, so $6q^2 m/A$ is an integer. As $\gcd(A,q)=1$ and $m=6q-A$, this requires $A\mid36$. For $q\ge41$ it is impossible, and the $q=11$ plateau was already exactly excluded.

The same argument restricts $C^2$ to heights $H\ge3q$. For a $C$ quaternion $s=A,m=3q$, its imaginary squared norm is $A^2-6$. If a Pell factor has integral imaginary numerators $v$ over $2q$, then
$$
 (A^2-6)(q^2+2)=(Aq)^2-16.
$$
The dot product of the odd integer vectors is odd and strictly below $Aq$, hence at most $Aq-2$. Every such mixed pair has scalar at least $1/2+1/(2Aq)$. If all four Pell factors admit this denominator, a distinct adjacent Pell pair has product scalar at least $1/2-1/(2q^2)$. The other two mixed pairs contribute surplus at least $1/(Aq)>1/(2q^2)$, so the pair-sum argument again forces identical Pell pairs. The same triple identity with $m=3q$ now gives $A\mid18$, impossible for $q\ge11$. Thus a remaining $C^2$ word needs a genuine Pell factor of height $3q$.

Finally, the Eisenstein criterion extends to every alternating word of three upper-neighbor and three Pell factors when all Pell factors admit denominator $2q$, even if the quaternion factors vary between applications. For an upper-neighbor factor $(P,u)/(2p)$, $u$ has even coordinates. For a Pell factor $(A,v)/(2q)$, $v$ has odd coordinates. The exact identity
$$
 (p^2-1)(q^2+2)=(pq+1)^2-4
$$
gives $u\cdot v<pq+1$, and since the dot product is even, $u\cdot v\le pq-1$. The mixed pair scalar is therefore at least $1/2$. For an alternating six-factor closure the three mixed pair scalars sum to at most $3/2$. All must equal $1/2$, so each pair satisfies exactly the integral Gram equations of the Eisenstein criterion. Conversely the already constructed repeating pair achieves closure. Thus every alternating mixed word at budgets $H<3q$ obeys that criterion whenever the three non-Pell factors have the upper-neighbor angle. The remaining general mixed patterns are $C^2$ at $H\ge3q$ and the upper-neighbor patterns $D_*^2,D_*^3$.

## Complete mixed-scalar existence below height three times the Pell denominator

For each plateau $q=q_n\ge11$ and $q\le H<3q$, a mixed-scalar optimal six-factor closure exists if and only if $H\ge2p$ and the Eisenstein norm criterion holds.

We first reduce the $D_*^3$ patterns. If the three upper-neighbor factors are consecutive, their product scalar is positive because three times their angle is below $\pi/2$, and at most $\sin(3\eta)$ because the complement consists of three Pell factors. This scalar has denominator dividing $\gcd(p^3,2(3q)^3)\le27$, contradicting $0<\sin(3\eta)<3/q^2<1/27$. All other cyclic arrangements of three upper-neighbor factors and three Pell factors admit a partition into three adjacent mixed pairs. Below height $3q$ every Pell factor admits denominator $2q$. The previous mixed-pair inequality makes the scalar sum at least $3/2$, and closure makes it at most $3/2$. Every mixed pair must attain $1/2$, yielding exactly the Eisenstein norm equations regardless of whether the cyclic word itself alternates.

For $D_*^2$, an adjacent pair of upper-neighbor factors has scalar strictly above $1/2$ and at most $1/2+4\eta$. Its scalar denominator divides $\gcd(p^2,2(3q)^4)\le81$, so this gap is impossible for $q\ge41$ and the smaller plateau is excluded by the exact search. If the shorter cyclic gap contains one Pell factor, the three-factor product has scalar of absolute value at most $3\eta<3/q^2$. Its denominator divides $54q$ by complementary three-factor denominators. Hence it must be pure imaginary for $q\ge2131$. The smaller plateaus have no such pattern by exact search.

Write that triple as $c d c'$ with upper-neighbor $c,c'$ and Pell $d$. Cyclic invariance of its scalar implies $c'c d$ is pure, so the angle of $c'c$ is at least $\pi/2-\gamma$. If $c=(S,u)/p,c'=(S,u')/p$, the pair scalar satisfies
$$
 \frac12+\frac1{2p^2}+\frac{\|u-u'\|^2}{2p^2}
 \le\sin\gamma=\tfrac12\sqrt{1+2/q^2}.
$$
It follows that $\|u-u'\|^2<p^2/q^2-1<\sqrt3/2<1$, so $c=c'$. The pure triple identity then gives $(P/p)\operatorname{Re}(cd)=A/(2q)$. Since the mixed scalar denominator divides $6pq$, it requires $P\mid3A p^2$. This contradicts coprimality and $P>6$. Thus a remaining $D_*^2$ word has cyclic arrangement $D_*PPD_*PP$.

Below $3q$, if a mixed pair in this arrangement has product scalar $1/2$, it already yields the norm criterion. Otherwise every mixed adjacent pair has product scalar at least $1/2+1/(2pq)$ from the even integer dot-product spacing of the unscaled vectors. For a partition containing a pair of distinct Pell factors the pair scalar is at least $1/2-1/(2q^2)$. Because $1/(pq)>1/(2q^2)$, the two mixed pairs would make the scalar sum exceed $3/2$. Consequently both Pell pairs must be identical. Writing the word as $c d^2 c' d'^2=-1$, the opposite triple scalars now imply
$$
 (A/q)\bigl(\operatorname{Re}(cd)+\operatorname{Re}(c'd')\bigr)=P/p.
$$
The mixed scalars have denominator dividing $2pq$, so $A\mid2Pq^2$, again impossible by coprimality and $A>2$. Thus $D_*^2$ also requires the norm criterion. The previously proved $C^2$ restriction excludes $C^2$ below height $3q$, and all other non-Pell patterns have been eliminated. Conversely the constructed alternating pair achieves the optimum at height $2p$. Every upper-neighbor factor has actual height $2p$, completing the equivalence.

For the full platform including $H\ge3q$, the remaining patterns have only three possible non-Pell multisets: $C^2,D_*^2,D_*^3$. The $C^2$ and $D_*^2$ cases require their two non-Pell factors to be separated in both directions by two Pell factors, and $D_*^3$ admits a partition into three adjacent mixed pairs. The higher height admits Pell factors with genuine denominator $6q$, so the preceding unscaled integer dot-product restriction requires further extension there.

## Excluding the two C-type factors on the full height interval

The remaining $C^2$ case can be eliminated even with Pell factors of genuine denominator $6q$. As already proved, its circular order would have to be $C PP C PP$. Partition the word into complementary triples centered at the two $C$ factors, and rotate each triple internally for computing its scalar. In a triple write the $C$ imaginary numerator as $z$ and the two Pell imaginary numerators at common denominator $6q$ as $V,W$. Write
$$
 z\cdot V=3Aq-2a,\quad z\cdot W=3Aq-2b,
 \quad T=(V+W)/2,\quad h=(W-V)/2,
 \quad k=\|h\|^2,\quad t=a+b,\quad d=a-b.
$$
All vectors are integral. Both $C$–Pell mixed pairs are adjacent in the original word. Their product scalars are $1/2+a/(6Aq)$ and $1/2+b/(6Aq)$. Cauchy–Schwarz gives $a,b\ge1$ by $(A^2-6)(q^2+2)=(Aq)^2-16$. In either adjacent-pair partition containing one such pair, the other mixed surplus is at least $1/(6Aq)$ and the remaining Pell pair scalar is at least $1/2-1/q^2$. The scalar-sum inequality gives $a+1\le6A/q<11$ and likewise for $b$. Thus $a,b\in\{1,\ldots,9\}$.

The Gram identities give $T\cdot h=0$, $\|T\|^2=9q^2+18-k$, $z\cdot T=3Aq-t$ and $z\cdot h=d$. Set $J=z\cdot(T\times h)$. Then its square is the Gram determinant
$$
 J^2=k[-3kq^2+6Aqt-8(18-k)-t^2]-(9q^2+18-k)d^2.
$$
For $k>0$, nonnegativity gives $k<6(A/q)t/(3-8/q^2)<64$ when $q\ge11$. For $k=0$ one has $d=0$ and $J=0$. Direct quaternion multiplication gives the triple scalar with common positive denominator and numerator proportional to
$$
 3q(k-12)+3At-J.
$$
The two triples must have opposite scalars, so their respective integer data satisfy
$$
 J_1+J_2=R=3q(k_1+k_2-24)+3A(t_1+t_2).
$$

Write $S_i=J_i^2$. The necessary identity $(R^2-S_1-S_2)^2=4S_1S_2$, using $A^2=3q^2-2$, becomes
$$
 M q^4+N A q^3+R_2q^2+S_2' A q+T_0=0
$$
for integer coefficients determined by the bounded triple data. The coefficients of each $S_i$ in the basis $q^2,Aq,1$ have absolute value less than $50000$ (use $0\le k\le63$, $2\le t\le18$, $|d|\le8$). The coefficients of $R^2-S_1-S_2$ have absolute value below $200000$ by the same bounds. Squaring and reducing $(Aq)^2=3q^4-2q^2$ gives all five displayed coefficients of absolute value below $10^{12}$.

Its leading algebraic coefficient $M+N\sqrt3$ cannot vanish for feasible data. Indeed the limits of $S_i/q^2$ are
$$
 s_i=-3k_i^2-9d_i^2+6\sqrt3\,k_it_i .
$$
If the leading identity holds for these two squares and the limiting sum, the roots can be recovered in the field by the formula $j_1=(R_0^2+s_1-s_2)/(2R_0)$ and $j_2=R_0-j_1$, where $R_0$ is that sum. Here $R_0=3(k_1+k_2-24)+3\sqrt3(t_1+t_2)$ is nonzero because $t_1+t_2>0$. The formulas give $j_i^2=s_i$ by the leading identity. But for $k_i>0$ the conjugate of $s_i$ is strictly negative, so it cannot be a square in the real quadratic field. If both $k_i=0$, feasibility gives $d_i=0$, and both roots vanish while their sum does not. Thus the leading identity is impossible.

Because $M,N$ are integers of magnitude below $10^{12}$, a nonzero $M+N\sqrt3$ has magnitude greater than $1/(3\cdot10^{12})$ by its integral algebraic norm. Dividing the finite polynomial identity by $q^4$ and using $\sqrt3-A/q<1/q^2$ bounds its magnitude above by $5\cdot10^{12}/q^2$. Consequently $q<4\cdot10^{12}$, and the only remaining indices are $2\le n\le22$.

The exact finite check enumerates all $1\le a,b\le9$, $0\le k\le63$ at those Pell pairs, retains nonnegative perfect-square values of the displayed determinant and both signs of the integer $J$, and checks for a pair of opposite triple numerators. None exists. This check even omits the additional constraints on matching quaternion vectors, so its exclusion is complete. Therefore $C^2$ is impossible throughout the full plateau.

## The two upper-neighbor factors require the norm criterion at every height

Suppose a word with two upper-neighbor factors and four Pell factors exists. Its circular order has been reduced to $D_* PP D_* PP$. Use complementary upper-neighbor-centered triples. Let $u$ be the upper-neighbor imaginary numerator at denominator $2p$, and let $V,W$ be the Pell imaginary numerators at denominator $6q$. Write $g=pq-1$ and
$$
 u\cdot V=3g+2a,\quad u\cdot W=3g+2b,
 \quad T=(V+W)/2,\quad h=(W-V)/2,\quad
 k=\|h\|^2,\ t=a+b,\ d=b-a.
$$
The parity of these dot products follows from the even coordinates of $u$ and odd coordinates of $V,W$. Cauchy–Schwarz gives $a,b\le2$, using $(p^2-1)(q^2+2)=(pq+1)^2-4$. Each mixed pair scalar is $1/2-a/(6pq)$. The pair-sum bound applied to either mixed pair, a second mixed pair whose offset is at most two, and a Pell pair of scalar at least $1/2-1/q^2$, gives $a\ge-10$ and likewise for $b$. Offset one is impossible: for that offset the squared norm of $(u\times V)/2$ is $6g-1$, which is seven modulo eight because $4\mid g$ for even $n$. Offset zero gives exactly the Gram norm criterion, even if the Pell vector is divided by three. Therefore, assuming the norm criterion fails, both offsets belong to $\{-10,\ldots,-1,2\}$.

The exact determinant and triple numerator are now
$$
 S=J^2=k[6g(6-t)-t^2-k(p^2-1)]-(9q^2+18-k)d^2,
 \qquad
 Pk-18q-3At-J,
$$
where $J=u\cdot(T\times h)$. Nonnegativity implies $k<6g(6-t)/(p^2-1)<156$ for positive $k$, and $k=0$ requires $d=0$. As before the two triples have opposite scalars. With $K=k_1+k_2$, $T_0=t_1+t_2$, this gives
$$
 J_1+J_2=R=PK-36q-3AT_0.
$$
The leading terms of $S_i/q^2$ in $\mathbb Q(\sqrt3)$, writing $s=(1+\sqrt3)/2$, are
$$
 s_i=s[6k_i(6-t_i)-k_i^2]-k_i^2/2-9d_i^2.
$$
For $k_i>0$, the rational part in the basis $1,\sqrt3$ or the conjugate is negative whenever the real value is nonnegative, since a positive real value forces $6k_i(6-t_i)-k_i^2>0$ and $s$ has negative conjugate. A negative real value is also incompatible with a square in the field. Thus $s_i$ is not a square in the field unless $k_i=d_i=0$. The limiting sum is
$$
 R_0=(3K/2-36)+\sqrt3(K/2-3T_0).
$$
If it is nonzero, the leading squared-sum identity is impossible by the same algebraic extraction used for $C^2$. If it is zero, one has $K=24,T_0=4$, making $R$ identically zero. In that case $S_1=S_2$. Their leading coefficients of $s$ differ by $288-144t_1$ after substituting $k_2=24-k_1,t_2=4-t_1$, so equality requires $t_1=t_2=2$. But two offsets from $\{-10,\ldots,-1,2\}$ cannot sum to two. Hence the leading difference in this exceptional case is nonzero as well.

For a uniform effective bound, express
$$
 2S=k[6(q^2+Aq-2)(6-t)-2t^2-k(2q^2+Aq-3)]-2(9q^2+18-k)d^2.
$$
Its three coefficients in the basis $q^2,Aq,1$ have magnitude below $3\cdot10^5$ from $k\le155,\ -20\le t\le4,\ |d|\le12$. Also $2R=(3K-72)q+(K-6T_0)A$ has coefficients of magnitude at most $858,550$. Consequently $4R^2-4S_1-4S_2$ has its three reduced coefficients of absolute value below $3\cdot10^6$. The squared relation obtained from $J_1+J_2=R$ then has the five reduced integer coefficients in $q^4,Aq^3,q^2,Aq,1$ of magnitude below $10^{14}$. In the exceptional case use instead the nonzero leading coefficient of $2(S_1-S_2)$. The integral algebraic norm and $\sqrt3-A/q<1/q^2$ give in either case $q<4\cdot10^{14}$. The next even Pell index after twenty-four exceeds this bound.

The finite replay scans all even indices $2\le n\le24$, all $a,b\in\{-10,\ldots,-1,2\}$ and $0\le k\le155$, retaining each integer square determinant and both signs of $J$. No two resulting triple numerators are opposite. This proves that every two-upper-neighbor mixed closure on a plateau requires the Eisenstein norm criterion. Together with the complete $C^2$ exclusion, the only possible mixed words without that criterion would have three upper-neighbor and three Pell factors at height at least $3q$.

## Complete mixed-angle criterion on the full Pell plateau {#native-fractran-complete-mixed-criterion}

For $q=q_n\ge11$, $q\le H<q_{n+1}$, write $A=A_n$, $p=(A+q)/2$, $P=(A+3q)/2$. A mixed-scalar six-step optimal word exists exactly when
$$
 H\ge2p=A+q,\quad n\text{ even},\quad
 (pq-1)/2=x^2+xy+y^2\quad(x,y\in\mathbb Z).
$$
The alternating construction provides sufficiency. Previous exclusions leave only the three-upper-neighbor, three-Pell pattern when the norm criterion fails, and only at height $H\ge3q$. It remains to exclude that pattern.

The arrangement with three consecutive upper-neighbor factors has already been excluded. Every other circular arrangement has a contiguous triple of upper-neighbor, Pell, upper-neighbor factors, with a complementary triple of one upper-neighbor and two Pell factors. Its first triple has both mixed edges adjacent, and the other triple has at least one adjacent mixed edge with the other separated by at most two steps.

An upper-neighbor factor admits denominator $2p$ with even imaginary numerator, and it exists only for even $n$. For a Pell factor use common denominator $6q$ with odd imaginary numerator. Put $g=pq-1$. A mixed dot product has the form $3g+2a$ and the corresponding product scalar is $1/2-a/(6pq)$. As before $a\le2$, offset one is impossible by the three-square obstruction, and zero implies the norm criterion. Any adjacent mixed edge lies in a pairing of either three mixed pairs, or one mixed pair and one pair of each homogeneous type. In the first case the offsets sum to a nonnegative number and each is at most two, giving $a\ge-4$. In the second, the homogeneous scalars are at least $1/2+1/(2p^2)$ and $1/2-1/q^2$, giving $a\ge3q/p-6p/q>-6$. Thus adjacent offsets are in $\{-5,\ldots,-1,2\}$ if the norm criterion fails.

For the mixed edge whose endpoints are separated by two steps, the adjacent distance bound gives squared imaginary distance below $24/q^2$. For an upper-neighbor numerator $u$ and a Pell numerator $V$ this squared distance is exactly
$$
 \|u/(2p)-V/(6q)\|^2
 =1/(2pq)+1/(2q^2)-1/(4p^2)-a/(3pq).
$$
The first three terms have positive sum, so $a>-72p/q>-100$. It is enough to allow offsets $\{-100,\ldots,-1,2\}$ at this edge.

For the first triple take its two upper-neighbor imaginary numerators $u,w$ and the Pell numerator $V$. Put $T=(u+w)/2$, $h=(w-u)/2$, $k=\|h\|^2$ and write $V\cdot u=3g+2a$, $V\cdot w=3g+2b$, $t=a+b$, $d=b-a$. The determinant and the scalar numerator are
$$
 \begin{aligned}
 S_D=J_D^2&=k[6g(6-t)-t^2-9k(q^2+2)]-(p^2-1-k)d^2,\\
 B_D&=3q+3A(1+k)-Pt-J_D,
 \end{aligned}
$$
where $J_D=V\cdot(T\times h)$. Indeed $T\cdot h=0$, $\|T\|^2=p^2-1-k$, $V\cdot T=3g+t$ and $V\cdot h=d$. The triple scalar is $B_D/(12p^2q)$, as follows by direct multiplication using $Pq-Ap=1$. Here $0\le k\le14$ since the square is nonnegative, $t\ge-10$, and $6g(6-t)/(9(q^2+2))<15$.

For the complementary triple use the upper-neighbor-centered formula from the two-factor proof. Denote its integer data by $k',t',d',J_P$, with squared determinant
$$
 S_P=J_P^2=k'[6g(6-t')-t'^2-k'(p^2-1)]-(9q^2+18-k')d'^2.
$$
Its scalar numerator is $B_P=Pk'-18q-3At'-J_P$, with denominator $36pq^2$. Here $0\le k'\le665$ from $t'\ge-105$ and $g/(p^2-1)<1$. The two triple scalars must sum to zero, or
$$
 3qJ_D+p J_P=R
 =3q[3q+3A(1+k)-Pt]+p[Pk'-18q-3At'].
$$

We obtain a finite effective obstruction. Write $s=(1+\sqrt3)/2$ and take the homogeneous leading coefficients as $A/q\to\sqrt3$, $p/q\to s$. The leading squared determinants are
$$
 j_D^2=k[6s(6-t)-9k]-s^2d^2,
 \qquad
 j_P^2=s[6k'(6-t')-k'^2]-k'^2/2-9d'^2.
$$
With $t\le4$, the first expression has strictly negative conjugate if $k>0$, and likewise the second if $k'>0$ and its real value is nonnegative. A negative real value is also impossible for a square in the real quadratic field. When $k=0$ or $k'=0$, feasibility requires the corresponding difference $d$ or $d'$ to vanish. The leading sum $R/q^2$ is
$$
 R_0=s(18k+2k'-3(t+t'))+(-9k+k'/2-3(t+t')).
$$
If $R_0\ne0$, the identity $3j_D+s j_P=R_0$ and the two squared values force both weighted radicals into $\mathbb Q(\sqrt3)$ by algebraic extraction. This contradicts the square obstructions unless both vanish, which would contradict the nonzero sum. If $R_0=0$, its two field coefficients imply $k=k'=0$, $t+t'=0$. Then both determinants vanish and the exact sum simplifies to $R=-3t$, using $Pq-Ap=1$. This would force $t=t'=0$ and, by $d=d'=0$, all four offsets zero. This case gives the norm criterion and is excluded under the current hypothesis.

For the quantitative bound, set $x=q^2,y=Aq$, with $y^2=3x^2-2x$. Use reduced polynomials in $x,y$ with at most one power of $y$ and coefficient absolute sum as norm. For products of the polynomials used below, reduction multiplies the product of coefficient norms by at most five. The bounded data give
$$
 \|2S_D\|_1<3\cdot10^4,\quad
 \|2S_P\|_1<4\cdot10^7,\quad \|2R\|_1<7000.
$$
For the first bound use $2S_D=k[6(x+y-2)(6-t)-2t^2-18k(x+2)]-(2x+y-3-2k)d^2$ and $|d|\le7$, and for the second use the doubled previously displayed $S_P$ formula with $|d'|\le102$. The last bound follows from the exact expression
$$
 2R=(3k'-9(t+t'))x+(18k+2k'-3(t+t'))y+(6t'-k').
$$
Put $S_1=9q^2 S_D$, $S_2=p^2 S_P$. Then $4S_1=18x(2S_D)$ and $4S_2=(2x+y-1)(2S_P)$. Thus $U=4R^2-4S_1-4S_2$ has norm below $1.1\cdot10^9$, and the exact necessary identity
$$
 F=U^2-4(4S_1)(4S_2)=0
$$
has reduced coefficient norm below $10^{19}$. Its highest homogeneous coefficient in $q$ is a nonzero element $M+N\sqrt3$ with integers $M,N$, by the preceding field argument. Its magnitude is greater than $1/(3\cdot10^{19})$ by the integral algebraic norm. After dividing the identity by $q^8$, replacing $A/q$ by $\sqrt3$ changes the leading terms by less than $10^{19}/q^2$ and lower-degree terms contribute at most $2\cdot10^{19}/q^2$. Hence $q<4\cdot10^{19}$. The next even Pell index after thirty-four exceeds this bound.

The integer replay scans every even index from two through thirty-four. It enumerates both adjacent offsets in $\{-5,\ldots,-1,2\}$ for the first triple and $0\le k\le14$. For the second triple it enumerates one offset in that set, the other in $\{-100,\ldots,-1,2\}$ and $0\le k'\le665$. Keep every nonnegative perfect-square determinant, including both signs of its integer square root, and compare the scaled numerators $3qB_D$ and $pB_P$. There is no opposite pair. This finite check includes a superset of feasible quaternion data, so it excludes the final mixed pattern whenever the norm criterion fails. The full plateau equivalence follows, and the rare-index estimate from the two Pell factors now applies to all mixed-scalar optimal closures, including those of genuine height $3q$.

## Prime support of admissible indices

The two-factor sieve admits a sharper source restriction. Every successful index $n$ has prime support contained in two and primes congruent to one modulo twelve, and the valuation of $n$ at two is positive and even.

First suppose an odd Eisenstein inert prime $r\mid n$. The previously proved obstruction from $U_r$ selects an odd inert prime $m_r>r$ which must also divide $n$. This target itself belongs to the same source family. Iteration would give an infinite strictly increasing sequence of prime divisors of the fixed integer $n$, an impossibility. Thus no odd inert prime divides a successful index.

For an odd prime $r=2m+1$ the Lucas identities give
$$
 U_r=U_{m+1}^2-U_m^2=(U_{m+1}-U_m)(U_{m+1}+U_m)=q_mA_m .
$$
These factors are coprime. If $r\equiv7\pmod{12}$, then $m\equiv3\pmod6$ and $q_m\equiv2\pmod3$. The odd integer $q_m$ has an inert prime $\ell$ to odd valuation. Since $\ell$ does not divide $A_m$, the valuation in $U_r$ is likewise odd. If $r\mid n$, lifting the exponent as before forces $\ell\mid n$, which has just been excluded. Also $3\nmid n$, because $U_3=15$ has odd valuation at five. The only remaining odd prime class is one modulo twelve. The even-valuation requirement on $v_2(n)$ follows from $v_2(g/2)=v_2(n)$ and the Eisenstein norm criterion.

This prime-support restriction enhances the prior upper bound to
$$
 Z(N)=O\left(N/(\log N)^{5/4}\right).
$$
Use the previous weighted-path sieve for the $Q_L$ implications, where $L=2n+3$, and sieve the prime-support condition directly on $n$. The latter forbids $n=0$ modulo every prime at most $x$ in the three classes $5,7,11$ modulo twelve, of combined density $3/4$. The $Q_L$ graph encodes its tails by a squarefree product $b\mid L$ with the previously verified uniform sum bounds. For $b\le N^{1/16}$, impose the residue class $b\mid L$, and remove all primes dividing $b$ from the sieve. The two forbidden residues at intersecting source primes remain distinct. The same Selberg weights with one or two forbidden residues and $z=N^{1/16}$ give $N/(bG)+O(z^6)$. The Euler product before deletion is $O((\log x)^{-5/4})$ by the two source densities $3/4$ and $1/2$. The deletion factor is bounded by $\prod_{\ell\mid b}(1-2/\ell)^{-1}$, and its sum weighted by $1/b$ is uniformly bounded by the tail-series argument. Larger $b$ are bounded by the same reciprocal $s$-power estimate with $s=3/4$. Summing the errors gives $O(N^{1/16}z^6)$, and taking $x=z^c$ gives the claimed bound. This leaves infinitude open.

## Prime-power constraints for the shifted Pell index

Let $L=2n+3$. For every prime $r\equiv5,7\pmod{12}$ and every $a\ge1$ with $r^a\mid L$, write $Q_d=q_{(d-1)/2}$ for odd $d$. The integer quotient $Q_{r^a}/Q_{r^{a-1}}$ is odd and congruent to minus one modulo three, by the period-six residues and divisibility of odd-index Lucas values. It contains some inert odd prime $\ell_{r,a}$ to odd valuation. This prime has exact half-order rank $r^a$. Indeed any smaller rank divides $r^{a-1}$, in which case lifting the exponent makes the quotient valuation equal to $v_\ell(r)$. The prime $r$ cannot itself have rank divisible by $r$, since the residue-field norm-one order divides $r- (3/r)$. Thus $\ell_{r,a}\ge2r^a-1>r^a$ by the order bound, and the chosen primes are distinct for different pairs $(r,a)$.

Success of the index forces each $\ell_{r,a}$ to divide $L$ to odd order, by the same lifting formula and the coprimality of the two factors of $g$ outside three. Consequently $r^e\mid L$ implies
$$
 L>r^{e(e+3)/2},\qquad P^+(L)\ge2r^e-1,
$$
where $P^+(L)$ is its largest prime factor. The chosen inert targets have residue classes eleven or seventeen modulo twenty-four, since $A_m^2\equiv-2\pmod\ell$ whenever $\ell\mid q_m$. Those of class seventeen remain source primes and those of class eleven are terminal in the source graph. The edges from each source $r$ to its $e_r=v_r(L)$ targets form a finite directed forest of strictly increasing primes with indegree at most one. If its source set is nonempty, there are at least $1+\sum_r(e_r-1)$ distinct terminal primes of class eleven modulo twenty-four dividing $L$ to odd order.

More intrinsically, for every odd inert prime $\ell\ge5$ whose order of $2+\sqrt3$ in the residue-field norm-one torus is $2d$ with $d$ odd, the exact condition from $Q_L$ is
$$
 d\mid L\quad\Longrightarrow\quad
 v_\ell(L)\equiv v_\ell(Q_d)\pmod2.
$$
If $d$ does not divide $L$ the prime does not divide $Q_L$. These conditions characterize the $Q_L$ part of the norm criterion, since $Q_L$ is odd. Similarly the $U_n$ part can be described by the ranks $h_\ell=\operatorname{ord}_\ell((2+\sqrt3)^2)$: whenever $h_\ell\mid n$ its valuation equals $v_\ell(U_{h_\ell})+v_\ell(n/h_\ell)$. On the already established prime support of $n$, the second valuation vanishes. The doubling identities $U_{2m}=2V_mU_m$ and $V_m^2-3U_m^2=1$ show that $V_m$ has no odd inert prime divisor. Hence stripping powers of two from $n$ preserves its odd-prime $U_n$ norm condition.
