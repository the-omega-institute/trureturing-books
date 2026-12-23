# The Rational Circle Group and the Octahedral Mod-2 Cochain Complex {#sec-om-appd-circle-and-cochains}

Two geometric tasks are often thought to need the continuum: joining one turn to another, and deciding whether a surface has a hole. The first seems to call for $\pi$ and trigonometric series, the second for manifolds and integrals. This page takes the smallest example of each and reduces it to algebra that can be checked by hand. The first half multiplies pairs of rational numbers. The second adds modulo 2 on the six vertices, twelve edges and eight faces of an octahedron.

Both halves are read the same way. Write down a rule for multiplying or adding, ask which data the rule treats as equal, and count what remains. In the circle group, proportional pairs count as equal. On the octahedron, edge assignments count as equal when they differ by a gradient.

## Integer Pairs up to Scale Form a Group {#sec-om-appd-circle-group}

[Chapter 2](ch02-homogeneous-projective-line.md#sec-ch02-circle-multiplication) views a nonzero pair $(p,q)$ as the Gaussian integer $q+ip$, with product

$$
[p_1:q_1]\odot[p_2:q_2]=[\,p_1q_2+q_1p_2:\;q_1q_2-p_1p_2\,],
$$

and normalized Cayley coordinates $C(p,q)=\bigl(\frac{q^2-p^2}{p^2+q^2},\frac{2pq}{p^2+q^2}\bigr)$. Three frozen facts are already cited there. Squared norms multiply, so the product of two nonzero pairs is never the zero pair ([@thm-ch02-circle-mul-normsq]). A common nonzero factor leaves the fidelity unchanged ([@thm-ch02-int-kappa-scale]). Cayley images lie on the unit circle ([@thm-ch02-cayley-unit]). Chapter 2 used this product to compose a few arcs, without yet asking about it as a whole. Is it a group? Does the Cayley map carry that group intact onto the circle?

The answer sits inside a quotient. Put $z=q+ip$, with conjugate $\bar z=q-ip$. Then

$$
\frac{z}{\bar z}=\frac{z^2}{z\bar z}=\frac{(q^2-p^2)+2pq\,i}{p^2+q^2},
$$

whose real and imaginary parts are exactly the Cayley coordinates. In this form three properties become visible at once. A rational factor $\lambda\ne0$ cancels in $z/\bar z$, so the coordinates depend only on the projective point. The quotient of a product is the product of the quotients, so $\odot$ becomes complex multiplication on the circle. And $z/\bar z=1$ says precisely that $z$ is real, that is $p=0$, so only $[0:1]$ lands on $(1,0)$.

The way back is a one-step formula too. Let $w=x+iy$ lie on the unit circle with $w\ne-1$, and take $z=1+w$. Since $\bar w=w^{-1}$,

$$
\frac{z}{\bar z}=\frac{1+w}{1+w^{-1}}=w,
$$

so $w$ comes from $[y:1+x]$. The one exception, $w=-1$, comes from $[1:0]$, the antipodal pole of Chapter 2.

::: {.theorem #thm-om-appd-rational-circle-group title="The projective rational circle group and the normalized Cayley isomorphism" lean="PENDING/P4a"}
Let $\mathbb{QP}^1$ be the set of nonzero rational pairs $(p,q)$ identified up to a common nonzero rational factor (each class contains a coprime integer representative, in agreement with the convention of Chapter 2). Let $S^1(\mathbb{Q})=\{(x,y)\in\mathbb{Q}^2:\ x^2+y^2=1\}$, with multiplication $(x_1,y_1)(x_2,y_2)=(x_1x_2-y_1y_2,\;x_1y_2+y_1x_2)$.

1. **Group structure**: $\odot$ is well defined on $\mathbb{QP}^1$ and makes it a commutative group, with identity $[0:1]$ and with $[-p:q]$ the inverse of $[p:q]$.
2. **Homogeneous homomorphism identities**: put $X=q^2-p^2$, $Y=2pq$, $R=p^2+q^2$, and mark the quantities of the product by the subscript $\odot$. Then

   $$
   X_\odot=X_1X_2-Y_1Y_2,\qquad Y_\odot=X_1Y_2+Y_1X_2,\qquad R_\odot=R_1R_2.
   $$

3. **Isomorphism and explicit inverse**: $C([p:q])=(X/R,\,Y/R)$ is a group isomorphism from $(\mathbb{QP}^1,\odot)$ to $S^1(\mathbb{Q})$, with inverse

   $$
   (x,y)\longmapsto\begin{cases}[\,y:1+x\,],&(x,y)\ne(-1,0),\\ [\,1:0\,],&(x,y)=(-1,0).\end{cases}
   $$
:::

::: {.proof}
$\odot$ is the multiplication of the numbers $q+ip$, so commutativity and associativity are inherited. Rational factors can be pulled out, which makes the operation independent of representatives. The product of $(p,q)$ and $(-p,q)$ is $(0,p^2+q^2)$, the identity. Part 2 takes real and imaginary parts of $z_1^2z_2^2=(z_1z_2)^2$ and adds norm multiplicativity. In Part 3, the computation with $z=1+w$ above gives surjectivity, and the fact that $z/\bar z=1$ only when $p=0$ gives injectivity. The full proof is checked by the Lean kernel.
:::

::: {.example #ex-om-appd-circle-composition title="Composing, recovering and doubling arcs (manual derivation / NUM)"}
**Composing.** For $[1:2]$ and $[2:3]$,

$$
[1:2]\odot[2:3]=[\,1\cdot3+2\cdot2:\;2\cdot3-1\cdot2\,]=[7:4].
$$

The Cayley images of the three points are $(\frac35,\frac45)$, $(\frac5{13},\frac{12}{13})$ and $(-\frac{33}{65},\frac{56}{65})$. Multiplying directly on the circle confirms the last:

$$
\frac35\cdot\frac5{13}-\frac45\cdot\frac{12}{13}=\frac{15-48}{65}=-\frac{33}{65},\qquad
\frac35\cdot\frac{12}{13}+\frac45\cdot\frac5{13}=\frac{36+20}{65}=\frac{56}{65}.
$$

The norms agree as well: $5\cdot13=65=7^2+4^2$, and $33^2+56^2=1089+3136=4225=65^2$.

**Recovering.** From $(-\frac{33}{65},\frac{56}{65})$, the inverse map gives $[\frac{56}{65}:\frac{32}{65}]=[56:32]=[7:4]$.

**Taking apart.** Multiplying by the inverse $[-1:2]$ removes the first arc: $[-1:2]\odot[7:4]=[-4+14:\;8+7]=[10:15]=[2:3]$.

**Doubling.** $[1:2]\odot[1:2]=[4:3]$, which lands on $(-\frac7{25},\frac{24}{25})$.
:::

The whole procedure uses integer addition, subtraction and multiplication, and divides by the squared norm only when the result is normalized. The classical account reads $p/q$ as the tangent of a half angle and turns composition into the addition of angles by way of the arctangent. It is at this step, to calibrate angles, that $\pi$ comes in. The group operation never used that ruler, so it needs no trigonometric series either.

What is given up along with $\pi$ should be stated just as plainly (manual derivation). $S^1(\mathbb{Q})$ contains only rational points, and the point $(\frac12,\frac{\sqrt3}2)$ for $60^\circ$ is not among them. Few elements ever return to the start: those of finite order are roots of unity in $\mathbb{Q}(i)$, namely $\pm1$ and $\pm i$, the four points $[0:1]$, $[1:0]$, $[1:1]$ and $[-1:1]$ of Chapter 2. Every other rational point can be multiplied by itself forever without coming back. The group handles the composition of rational arcs exactly. It does not replace the full real circle.

## Potentials, Gradients and Curls on the Octahedron {#sec-om-appd-octahedral-complex}

On the circle the question was how to compose. On a surface it is whether local agreement can be assembled into global agreement. Take the six points where the coordinate axes meet the unit sphere as vertices, and join each pair that is not antipodal by a quarter arc. This gives twelve edges, and the three great circles cut the sphere into eight octant triangles. This is the minimal circular-arc body of [§29.14](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch29-s14-what-is-the-minimal-circular-arc-body-oksg-skeleton-holonomy-and-chair7-throat.md) in *Geometric Intuition of Quantum Computing*. Combinatorially it is a regular octahedron, with Euler characteristic $6-12+8=2$.

The numbering below is fixed, and every integer that follows is read from it. Vertices are numbered by bit position:

| Bit | 0 | 1 | 2 | 3 | 4 | 5 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Vertex | $+X$ | $-X$ | $+Y$ | $-Y$ | $+Z$ | $-Z$ |

Edges run through the great circles $XY$, $YZ$, $XZ$, and on each circle the signs of the two ends run through $(+,+),(-,+),(-,-),(+,-)$:

| Circle | $(+,+)$ | $(-,+)$ | $(-,-)$ | $(+,-)$ |
| :---: | :--- | :--- | :--- | :--- |
| $XY$ | 0: $+X,+Y$ | 1: $-X,+Y$ | 2: $-X,-Y$ | 3: $+X,-Y$ |
| $YZ$ | 4: $+Y,+Z$ | 5: $-Y,+Z$ | 6: $-Y,-Z$ | 7: $+Y,-Z$ |
| $XZ$ | 8: $+X,+Z$ | 9: $-X,+Z$ | 10: $-X,-Z$ | 11: $+X,-Z$ |

A face is labelled by three signs $(s_x,s_y,s_z)$. Writing 0 for $+$ and 1 for $-$, read them as a binary number from 0 to 7. Each face has three edges, one from each great circle:

| Face | Signs | Edges | Face | Signs | Edges |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 0 | $(+,+,+)$ | $0,4,8$ | 4 | $(-,+,+)$ | $1,4,9$ |
| 1 | $(+,+,-)$ | $0,7,11$ | 5 | $(-,+,-)$ | $1,7,10$ |
| 2 | $(+,-,+)$ | $3,5,8$ | 6 | $(-,-,+)$ | $2,5,9$ |
| 3 | $(+,-,-)$ | $3,6,11$ | 7 | $(-,-,-)$ | $2,6,10$ |

One small check is worth making first. Every edge number occurs exactly twice in the face table, because each edge lies between exactly two faces. The counting below uses this repeatedly.

::: {.definition #def-om-appd-octahedral-cochains title="Mod-2 cochain complexes of the octahedron and the six-face annulus"}
Let $\mathcal{O}$ be the complex above with 6 vertices, 12 edges and 8 faces, and let $\mathbb{F}_2=\{0,1\}$. Assignments of 0 or 1 to vertices, edges and faces form

$$
C^0=\mathbb{F}_2^6,\qquad C^1=\mathbb{F}_2^{12},\qquad C^2=\mathbb{F}_2^8,
$$

each written as an integer whose binary digits follow the numbering above, with bitwise exclusive or $\oplus$ as addition.

1. The **gradient** $d_0:C^0\to C^1$ assigns to an edge the sum of the values at its two ends.
2. The **curl** $d_1:C^1\to C^2$ assigns to a face the sum of the values on its three edges.
3. The **six-face annulus** $\mathcal{O}_{\mathrm{wh}}$ is obtained from $\mathcal{O}$ by removing the antipodal faces 0 and 7 and keeping all vertices and edges. Its curl $d_1^{\mathrm{wh}}:C^1\to\mathbb{F}_2^6$ consists of the values of $d_1$ on the other six faces.

The first cohomology groups are $H^1(\mathcal{O};\mathbb{F}_2)=\ker d_1/\operatorname{im}d_0$ and $H^1(\mathcal{O}_{\mathrm{wh}};\mathbb{F}_2)=\ker d_1^{\mathrm{wh}}/\operatorname{im}d_0$.
:::

The three levels have $2^6=64$, $2^{12}=4096$ and $2^8=256$ elements. Start with one potential: value 1 at $+X$ and 0 elsewhere, that is the potential $1$. Its gradient is 1 on the four edges $0,3,8,11$ leaving $+X$, which make the integer $1+8+256+2048=2313$. On the three edges of face 0 it reads $1,0,1$, with sum 0. On face 4 it reads $0,0,0$, again with sum 0.

The general case takes one sentence. If a face has vertices $a,b,c$, the gradient sums over its edges to $(\varphi_a+\varphi_b)+(\varphi_b+\varphi_c)+(\varphi_a+\varphi_c)$, where each end has been counted exactly twice, so the sum is zero modulo 2. Hence $d_1d_0=0$: a gradient is always curl-free.

The converse is where the content lies. Is a curl-free edge assignment always the gradient of some potential? Let us try to build the potential, starting from $+X$.

Set $\varphi(+X)=0$ and read the potential at $+Y,-Y,+Z,-Z$ along edges $0,3,8,11$. The four faces $0,1,2,3$ containing $+X$ have zero curl, which is exactly what makes the edges $4,7,5,6$ on the $YZ$ great circle, in that order, agree with these four values. The remaining vertex $-X$ can be reached by four routes. Edge $1$ fixes its value, faces 4 and 5 then force edges $9$ and $10$ to agree, and face 6 forces edge $2$ to agree. All twelve edges are accounted for, and face 7 has not been used. Its curl needs no separate assumption either. Each edge lies between two faces, so the curls of all eight faces always sum to zero, and once the first seven vanish the eighth vanishes by itself.

This count yields everything. The values on the five edges $0,3,8,11,1$ can be chosen freely, and faces 0 to 6 each determine one of the other seven edges, so these seven constraints are independent. On the closed shell $2^{12-7}=32$ assignments are curl-free, and all of them are gradients. The only relation among the eight constraints is that they sum to zero, so once at least one is dropped, those that remain are independent. With faces 0 and 7 removed there are six constraints left, and the number of curl-free assignments rises to $2^{12-6}=64$, exactly double.

::: {.theorem #thm-om-appd-octahedral-cohomology title="First mod-2 cohomology of the octahedral shell and the six-face annulus" lean="PENDING/P4b"}
With the numbering of [@def-om-appd-octahedral-cochains]:

1. **Gradient**: $d_1\circ d_0=0$, $\ker d_0=\{0,63\}$, and $\lvert\operatorname{im}d_0\rvert=32$.
2. **Closed shell**: $\ker d_1=\operatorname{im}d_0$, so $\lvert\ker d_1\rvert=32$ and $H^1(\mathcal{O};\mathbb{F}_2)=0$.
3. **Six-face annulus**: $\lvert\ker d_1^{\mathrm{wh}}\rvert=64$, and there is a disjoint union

   $$
   \ker d_1^{\mathrm{wh}}=\operatorname{im}d_0\;\sqcup\;(2113\oplus\operatorname{im}d_0),
   $$

   so $H^1(\mathcal{O}_{\mathrm{wh}};\mathbb{F}_2)\cong\mathbb{F}_2$, generated by the class of $2113$.
4. **Representative**: $d_1(2113)$ equals 1 on faces 0 and 7 and 0 on the other six faces, and $2113\notin\operatorname{im}d_0$.
:::

::: {.proof}
$d_1d_0=0$ is the statement that each end is counted twice. The edge graph of the octahedron is connected, so $\ker d_0$ contains only the two constant potentials and $\lvert\operatorname{im}d_0\rvert=64/2=32$. The construction from $+X$ above supplies a potential for every curl-free assignment on the shell. Removing two faces lowers the number of independent constraints from seven to six and raises the size of the kernel from 32 to 64. The cochain $2113$ lies in this kernel but has curl 1 on face 0, so it is not a gradient, and its coset supplies the other 32 elements. The full proof is checked by the Lean kernel.
:::

::: {.example #ex-om-appd-curl-2113 title="The curl of the cochain 2113, face by face (NUM)"}
$2113=1+64+2048=\mathtt{0x841}$, so the edges with value 1 are $0$ ($+X,+Y$), $6$ ($-Y,-Z$) and $11$ ($+X,-Z$). The eight faces read:

| Face | Edges | Values | Curl |
| :---: | :---: | :---: | :---: |
| 0 (removed) | $0,4,8$ | $1,0,0$ | $1$ |
| 1 | $0,7,11$ | $1,0,1$ | $0$ |
| 2 | $3,5,8$ | $0,0,0$ | $0$ |
| 3 | $3,6,11$ | $0,1,1$ | $0$ |
| 4 | $1,4,9$ | $0,0,0$ | $0$ |
| 5 | $1,7,10$ | $0,0,0$ | $0$ |
| 6 | $2,5,9$ | $0,0,0$ | $0$ |
| 7 (removed) | $2,6,10$ | $0,1,0$ | $1$ |

As an 8-bit integer the curl is $2^0+2^7=129$.

Where does an attempt to build a potential break down? With $\varphi(+X)=0$ we get $\varphi(+Y)=1$, $\varphi(-Y)=0$, $\varphi(+Z)=0$ and $\varphi(-Z)=1$. Edge $1$ is 0, which requires $\varphi(-X)=\varphi(+Y)=1$. Edge $2$ is 0, which requires $\varphi(-X)=\varphi(-Y)=0$. The two routes give different answers.
:::

The three edges of $2113$ were not picked at random. Cross edge $0$ from face 0 into face 1, cross edge $11$ into face 3, and cross edge $6$ into face 7. Each crossing flips one sign. The cochain records a shortest corridor joining the two openings. Every face along the way is entered once and left once, so its curl cancels, and a 1 survives only at each end.

This also gives a test for whether a curl-free assignment $e$ on the annulus is a gradient (manual derivation): add $e_0,e_1,e_2,e_3$ around the $XY$ great circle. The four faces of the upper hemisphere are $0,2,4,6$. When their curls are added, every edge off the $XY$ great circle appears twice and cancels, leaving exactly this sum. Faces 2, 4 and 6 have zero curl, so the sum equals the circulation around face 0. If it is 0, then $e$ is curl-free on face 0 and therefore on face 7 as well, and $e$ is a gradient. If it is 1, then $e$ belongs to the class of $2113$. The class is thus the circulation once around the annulus. Checking the curls of the remaining faces one at a time cannot detect it; only the sum around the whole loop does.

The same calculation shows two more things. First, the other two great circles give the same sum, so every representative of this class takes at least one edge on each of the three circles, and three edges is the minimum. Exactly six representatives attain it, one for each order in which the three signs can be flipped (`NUM`). Second, the extra class does not depend on the holes being antipodal. If any $k\ge1$ faces are removed, the remaining $8-k$ constraints are independent and the kernel has exactly $2^{12-(8-k)}=2^{4+k}$ elements. Dividing by the 32 gradients gives $\lvert H^1\rvert=2^{k-1}$ (manual derivation). With one face removed the kernel still has 32 elements, and with any two removed it has 64. The first opening creates no new class; from the second on, each further opening adds one bit.

A different numbering changes none of this. The octahedron experiment card in [§38.33](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s33-triad-radix-hexadecimal-4096-yilin-superoperator-and-von-staudt-2730.md) of *Geometric Intuition of Quantum Computing* writes the third great circle as $ZX$ and keeps the same order of signs. The edge $\{+X,-Z\}$ then has number $9$ instead of $11$, and the same cochain is written $1+64+512=577=\mathtt{0x241}$.

## Why the Cone Homotopy Stops Here {#sec-om-appd-cone-comparison}

[Chapter 9](ch09-telescoping-stokes-and-arc-manifold.md#sec-ch09-simplicial-cone-homotopy) proves an exactness result that looks stronger. Placing the two objects side by side makes the difference clear.

The cochains of Chapter 9 are defined on **all** ordered tuples of vertices of an arbitrary vertex type $V$, with coefficients in an arbitrary additive commutative group $A$. Any two or three vertices count as joined. Once a base vertex $b$ is chosen, one can set $(H_1b\,e)(x)=e(b,x)$ and $(H_2b\,F)(x,y)=F(b,x,y)$, and the frozen identity in degree one is

$$
\delta_0(H_1b\,e)(x,y)+H_2b\,(\delta_1e)(x,y)=e(x,y)
$$

([`d0_H1_add_H2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d0_H1_add_H2_d1)). In that complex, $\delta_1e=0$ immediately makes $e$ a gradient.

Take $V$ to be the six vertices and $A=\mathbb{F}_2$, and part of Chapter 9 restricts directly to the octahedron. Modulo 2 the minus signs disappear, and $\delta_1\delta_0f=0$ ([`d1_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0)), evaluated on the eight faces, is the identity $d_1d_0=0$ used here. The vanishing of a gradient summed along a closed vertex chain ([`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)) applies as well. It gives another reason why $2113$ is not a gradient: along $+X\to+Y\to-X\to-Y\to+X$ it sums to 1.

Exactness does not restrict in this way. The cone formula reads $e(b,x)$ and $(\delta_1e)(b,x,y)$, so the base vertex must share an edge with every other vertex and span a face with every edge that does not contain it. Each vertex of the octahedron has an antipode it is not joined to, and for $b=+X$ there is no value $e(+X,-X)$. When we built the potential above, the first five vertices used the cone formula itself. At $-X$ we had to go around, relying on the face constraints to make the routes agree. So $H^1=0$ on the shell is a fact about the octahedron, not a consequence of the theorem in Chapter 9.

The three cases compare as follows:

| Complex | Degree one: is every curl-free assignment a gradient? | Degree two: is every face assignment a curl? |
| :--- | :--- | :--- |
| Chapter 9: all ordered tuples of any vertex type | Yes, the cone formula gives the potential | The closed ones are exactly the curls, with edge potential given by the cone formula |
| Octahedral shell $\mathcal{O}$ | Yes, $32=32$ | No, only $4096/32=128$ of $256$ |
| Six-face annulus $\mathcal{O}_{\mathrm{wh}}$ | No, $64$ against $32$ | Yes, $4096/64=64$ |

The counts in the last two rows are `NUM` and also follow from the hand count above. They show more than the failure of the cone formula: any homotopy put in its place must fail in some degree (manual derivation). Suppose the annulus had maps $h_1:C^1\to C^0$ and $h_2:\mathbb{F}_2^6\to C^1$, with $h_2$ sending zero to zero, such that $d_0h_1e+h_2d_1^{\mathrm{wh}}e=e$ for all $e$. Substituting $e=2113$ would give $2113=d_0(h_1\,2113)$, contradicting the fact that it is not a gradient. On the shell degree one has no obstruction; the obstruction has moved to degree two. The curls of the eight faces always sum to zero, so an assignment equal to 1 on a single face is not the curl of anything. The curls are exactly the 128 face assignments with sum zero, hence $H^2(\mathcal{O};\mathbb{F}_2)=C^2/\operatorname{im}d_1\cong\mathbb{F}_2$, read off by that sum. This bit records the sphere as a whole, just as $2113$ records the loop around the annulus. The Euler characteristics match accordingly: $1-0+1=2$ for the shell and $1-1+0=0$ for the annulus.

## Neighbouring Results and Limits of the Evidence {#sec-om-appd-circle-cochain-boundaries}

One dimension higher, a frozen result describes the same kind of phenomenon. Its object is different, and the comparison is instructive.

::: {.remark #rem-om-appd-cross-polytope-sharpness title="One dimension higher: antipodal defects on the four-dimensional cross-polytope"}
Although its module name says "octahedral", [`antipodal_repair_sharpness`](lean:D5/S3/Combinatorics/Graph/OctahedralCochainSharpness.antipodal_repair_sharpness) concerns the complex on four antipodal pairs of vertices, the boundary of the four-dimensional cross-polytope, with 32 triangles and 16 tetrahedra. It exhibits a mod-2 two-cochain equal to 1 on exactly four triangles, whose coboundary is nonzero only on two antipodal tetrahedra, and proves that adding the curl of any edge assignment leaves at least four nonzero triangles.

One dimension lower is the octahedron on three antipodal pairs. There $2113$ equals 1 on exactly three edges, its curl is nonzero only on two antipodal faces, and adding any gradient leaves at least three nonzero edges. The last statement follows from the great-circle sums on this page (manual derivation). It is not a special case of the frozen theorem.
:::

::: {.remark #rem-om-appd-circle-cochain-sources title="Two uses of 4096, literature sources and evidence layers"}
**A correspondence of encodings (`MODEL`).** $C^1$ has $2^{12}=4096$ elements, and the closed transformation monoid $\mathcal{M}_{4096}$ of [Appendix D](appendix-d.md) also has exactly 4096 words, so both can be written with the same 12-bit integers. This says only that two finite sets have the same size. Under $\oplus$, $C^1$ is a commutative group in which every element is its own inverse. Under composition $\star$, $\mathcal{M}_{4096}$ is noncommutative and contains noninvertible elements. No bijection can turn one operation into the other, and the results on this page about kernels, images and cohomology do not involve $\star$.

**Literature sources (literature results).** Orthogonal transformations given rationally by skew-symmetric matrices go back to A. Cayley ("Sur quelques propriétés des déterminants gauches", *J. Reine Angew. Math.* **32**, 119–123, 1846, [10.1515/crll.1846.32.119](https://doi.org/10.1515/crll.1846.32.119)); in two dimensions they give the circle coordinates used here, missing only the point $(-1,0)$. Rational trigonometry, which replaces lengths and angles by quadratic quantities, is due to N. J. Wildberger (*Divine Proportions: Rational Trigonometry to Universal Geometry*, Wild Egg, 2005). For homology defined through boundary relations, and Betti numbers defined from it in each dimension, see H. Poincaré ("Analysis Situs", *J. Éc. Polytech.* (2) **1**, 1895). For the duality of chains and cochains see J. W. Alexander ("On the chains of a complex and their duals", *Proc. Natl. Acad. Sci. USA* **21**(8), 509–511, 1935, [10.1073/pnas.21.8.509](https://doi.org/10.1073/pnas.21.8.509)). A systematic treatment of exterior calculus by cochains on meshes is given by A. N. Hirani (*Discrete Exterior Calculus*, Ph.D. thesis, California Institute of Technology, 2003, [10.7907/ZHY8-V329](https://doi.org/10.7907/ZHY8-V329)).

**Limits of this page.** The content of [@thm-om-appd-rational-circle-group] and [@thm-om-appd-octahedral-cohomology] is that of the cited declarations. The minimal number of edges, the counts for removing any number of faces, the comparison of the three complexes and the nonexistence of a homotopy are manual derivations or `NUM`. All counts use coefficients in $\mathbb{F}_2$. With integer coefficients the first cohomology of the annulus is $\mathbb{Z}$, and reduction modulo 2 gives the $\mathbb{F}_2$ found here (manual derivation).
:::

Taken together, the circle group loses nothing, since the Cayley map is one-to-one and onto. On the octahedron we can say exactly what is lost: anyone who only checks the curls of the six remaining faces one at a time misses the single bit that runs around the hole. The [next page](appendix-d-divided-power-jets.md) turns to local information and reads, in a nilpotent jet ring, everything a polynomial has to say to second order near a point.
