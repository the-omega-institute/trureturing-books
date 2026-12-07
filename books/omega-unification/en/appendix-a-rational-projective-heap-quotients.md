# Finite Heap Quotients of Rational Quaternion Rays {#ou-rational-projective-heap-quotients}

`ARGUED` When the state carrier expands from rational norm-one quaternions to all nonzero rational quaternion rays, how many composable state classes are needed to retain every word transformation of the original native dictionary? The exact minimum is **24**, and the source equality relation attaining it is unique: the rays whose conjugation matrix modulo four is $I$ or an explicit central involution $B$ form its kernel $L_*$. Every such twenty-four-class heap quotient, anchored at the image of the source identity, has a unique isomorphism with $W\cong S_4$ commuting with the source maps. If the quotient must also preserve exactly the joint relation $M$ on the original signed states, its coarsest exact extension has **192** states. The first task requires retention of transformations; the second also prescribes the signed pullback relation.

[Rational Observer Frames](appendix-a-rational-observer-frames.md#ou-rational-frame-c79-joint-record) already supplies twelve-class and forty-eight-class records on the signed norm-one group. This page proves the constructions, lower bounds, exact pullbacks and universal properties on the full projective carrier used in D.6 and D.7. Integrality at two gives a modulo-four matrix for every rational ray, and the rational octahedral subgroup forces the twenty-four-state lower bound. The [complete kernel-uniqueness proof](appendix-a-rational-minimum-kernel-uniqueness.md#ou-rational-minimum-kernel-uniqueness) starts with any kernel attaining that bound and determines the same source relation. This page also computes the conjugation image on the forty-eight-class joint group to obtain the coarsest exact $M$ extension. The evidence consists of written algebraic proofs, with no new Lean kernel verification.

## Carrier, dictionary, and heap quotients {#ou-projective-heap-setting}

Let

$$
D=(-1,-1)_{\mathbb Q}
=\mathbb Q\langle i,j\rangle/(i^2=j^2=-1,\ ij=-ji),\qquad k=ij.
$$

For $q=a+bi+cj+dk$, set

$$
\bar q=a-bi-cj-dk,\qquad \nu(q)=q\bar q=a^2+b^2+c^2+d^2.
$$

Multiplication gives $\overline{qr}=\bar r\bar q$ and
$\nu(qr)=\nu(q)\nu(r)$. Positivity over $\mathbb Q$ gives
$q^{-1}=\bar q/\nu(q)$ for every nonzero $q$. Define

$$
\mathcal P=D^\times/\mathbb Q^\times,\qquad
G=\{q\in D:\nu(q)=1\},\qquad [x,y,z]=xy^{-1}z.
\tag{1}
$$

Scalars are central, so $\mathcal P$ is a group. Replacing $x,y,z$ by
$\lambda x,\mu y,\eta z$, with nonzero rational scalars, multiplies
$xy^{-1}z$ by $\lambda\mu^{-1}\eta$; its ray is unchanged.
Group cancellation and associativity give the heap identities
$[x,x,z]=z$, $[x,z,z]=x$ and $[[x,y,z],u,v]=[x,y,[z,u,v]]$.
The image $\bar G\subset\mathcal P$ is normal, since conjugation preserves
norm. The kernel of $G\to\bar G$ is exactly $\{1,-1\}$.
For $h\in D^\times$, write $\Phi_h(q)=hqh^{-1}$. This automorphism
depends only on the projective class $[h]$.

The literal native factors and transformations are

$$
u_\sigma=\frac{1+\sigma_1i+\sigma_2j+\sigma_3k}{2},\qquad
H_{\sigma,\tau}(x)=u_\sigma x u_\tau^{-1},
\qquad \sigma,\tau\in\{1,-1\}^3.
\tag{2}
$$

In the source's six-prime convention, divisibility by $2,3,5$ gives
the positive left signs, and divisibility by $7,11,13$ gives the positive
right signs, in that order. The right factor is inverted.

An admissible finite record is a surjective heap map from $\mathcal P$ to a
nonempty finite heap, with the descended action of (2). Anchoring the target
at $o=f(1)$ turns it into a group by
$a\cdot b=[a,o,b]$, $a^{-1}=[o,a,o]$.
Associativity follows from ternary associativity; the inverse identities are
$[a,o,[o,a,o]]=[a,a,o]=o$ and
$[[o,a,o],o,a]=[o,a,a]=o$.
The original operation is $ab^{-1}c$ by the same identities.
A heap map then preserves $[x,1,y]=xy$, hence is a group homomorphism.

Equivalently, a heap congruence on a group is a normal-subgroup coset
relation. Its identity class $L$ is a subgroup using $[a,1,b]$ and
$[1,a,1]$. Left and right multiplication preserve the relation, so
$gag^{-1}\sim1$ if $a\sim1$, proving normality. Moreover

$$
x\sim y\quad\Longleftrightarrow\quad x^{-1}y\in L.
\tag{3}
$$

Apply $[1,x,y]$ for necessity and $[x,1,\cdot]$ for sufficiency.
Conversely a normal subgroup gives a heap congruence through its quotient
group. Thus every admissible heap quotient is $\mathcal P/L$, up to a
target heap isomorphism.

For $L\triangleleft\mathcal P$, the bilateral map
$T_{p,q}(x)=pxq^{-1}$ descends, is bijective, and preserves the heap by
cancellation. Its exact identity-action criterion is

$$
T_{p,q}=\mathrm{id}_{\mathcal P/L}
\quad\Longleftrightarrow\quad
pL=qL\ \text{and}\ qL\in Z(\mathcal P/L).
\tag{4}
$$

Evaluation at $1L$ gives the first equality; the remaining identities
say the common coset commutes with every coset.
For a subgroup $A$ whose pure left and right translations are native
words, faithfulness of $A\times A$ is therefore equivalent to

$$
A\cap L=1,\qquad \overline A\cap Z(\mathcal P/L)=1,
\tag{5}
$$

where $\overline A$ is its image. Necessity uses pure left translations
and diagonal conjugations; sufficiency is (4). This fixes the category
of every universal claim below.

## The actual native group and a rational octahedral subgroup {#ou-projective-heap-native-group}

Put

$$
u=u_{+++},\quad v=u_{++-},\quad
Q_8=\{\pm1,\pm i,\pm j,\pm k\},\quad
H=Q_8\sqcup Q_8u\sqcup Q_8u^2.
\tag{6}
$$

Hamilton multiplication gives

$$
u^3=v^3=-1,\quad uv=j,\quad vu=i,\quad
uiu^{-1}=j,\quad uju^{-1}=k,\quad uku^{-1}=i.
\tag{7}
$$

Thus (6) is a group of 24 elements, its three cosets being distinct.
It consists of the eight axial units and the sixteen half-units
$(\pm1\pm i\pm j\pm k)/2$. All eight trigrams belong to it.
The pure numerator of each trigram squares to $-3$, giving
$u_\sigma^2=u_\sigma-1$ and $u_\sigma^3=-1$.
A bilateral letter therefore has cube the identity and inverse its square.

The pairs in (2) generate $H\times H$. Two pairs with the same right
factor supply $(ll'^{-1},1)$. Trigram inverses are trigrams.
The choices
$(l,l')=(v,u^{-1}),(u,v^{-1}),(u,u^{-1})$ supply pure left factors
$i,j,u^2$. These generate $H$, since $i,j$ generate $Q_8$ and
$u^4=-u$. Fixing the left factor gives every pure right factor.
In the transformation group, inverses of letters are their positive
squares, so all generated transformations are finite positive native words.

Write $A=\bar H=H/\{\pm1\}\subset\mathcal P$. Conjugation identifies
$A$ with the twelve proper signed coordinate permutations having a cyclic
underlying permutation of $i,j,k$: four even diagonal sign changes and
their products with the cycle from $u$. It is $A_4$, for example by
its permutation action on the four unoriented cube body diagonals.

If $(l,r)\in H\times H$ acts trivially on every rational ray, evaluation
at $[1]$ gives $l=\lambda r$ with $\lambda=\pm1$ by their unit norms.
Conjugation by $r$ must then fix every rational ray. Apply it to
$1+i$ and $1+j$; preservation of scalar part makes the projective
multipliers exactly $1$. Hence $r$ commutes with $i,j$.
Commutation first with $i$ removes its $j,k$ coordinates, then with
$j$ removes its $i$ coordinate. Thus $r=\pm1$. Conversely independent
central signs act trivially. The actual projective word group is

$$
\mathcal A=A\times A\cong A_4\times A_4,\qquad |\mathcal A|=12^2=144.
\tag{8}
$$

For a word executed from letter $1$ through letter $m$, the source's
chronological convention is

$$
L_W=u_{\sigma_m}\cdots u_{\sigma_1},\qquad
R_W=u_{\tau_m}\cdots u_{\tau_1},\qquad H_W(x)=L_WxR_W^{-1}.
\tag{9}
$$

The empty word has both factors $1$. Equality of transformations is exactly

$$
L_{W'}=\epsilon L_W,\qquad R_{W'}=\delta R_W,
\qquad \epsilon,\delta\in\{\pm1\}\ \text{independently}.
\tag{10}
$$

All eight trigrams have different images in $A$, because equality up to
sign and their common scalar part $1/2$ force literal equality.
Hence all 64 letters are different transformations.

Let $W_{\mathrm{rot}}$ be the group of real signed permutation matrices
of size three and determinant $1$. It has $3!\,2^2=24$ elements:
a permutation fixes the required product of the three signs and leaves
four choices. Define

$$
s=[1+i]\in\mathcal P,\qquad O=\langle A,s\rangle.
$$

Conjugation by $1+i$ fixes $i$, sends $j$ to $k$, and $k$ to
$-j$. Its underlying permutation is odd, so together with $A$ it
generates all of $W_{\mathrm{rot}}$.
Conjugation of the pure space is injective on $\mathcal P$, since its
kernel commutes with $i,j$ and is scalar. Consequently

$$
O\cong W_{\mathrm{rot}},\quad |O|=24,\quad A\triangleleft O,\quad [O:A]=2.
\tag{11}
$$

Its action on the four lines of
$(1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1)$ identifies it with $S_4$.
Indeed a matrix fixing all four lines sends these vectors to individual
signs of themselves; their pairwise dot products $-1$ force all signs
equal. They span the space, and determinant $1$ excludes $-I$.
This gives an injection into $S_4$, hence an isomorphism by the count.
The subgroup $A$ consists of its even permutations.
Also $Z(O)=1$: commuting with every transposition in $S_4$ fixes each
unordered pair and therefore each point.

This octahedral subgroup belongs to the full rational projective carrier.
Its extra coset has representatives such as $1+i$ of nonsquare norm 2.
No rational norm-one normalization has been used.

## Uniform reduction of conjugation modulo four {#ou-projective-heap-mod-four}

For $h=a+bi+cj+dk\ne0$, $n=\nu(h)>0$, the conjugation matrix is

$$
C(h)=\frac1n
\begin{pmatrix}
a^2+b^2-c^2-d^2&2(bc-ad)&2(bd+ac)\\
2(bc+ad)&a^2-b^2+c^2-d^2&2(cd-ab)\\
2(bd-ac)&2(cd+ab)&a^2-b^2-c^2+d^2
\end{pmatrix}.
\tag{12}
$$

Writing $h=a+x$, the vector part of $(a+x)y(a-x)$ for pure $y$ is
$(a^2-|x|^2)y+2(x\cdot y)x+2a(x\times y)$; its scalar part vanishes.
This proves (12). Norm preservation gives orthogonality,
$C(gh)=C(g)C(h)$, and $C(h^{-1})=C(h)^{\mathsf T}$.
The determinant is $1$. If $x\ne0$, its axis is fixed, and on the
perpendicular plane the numerator has determinant
$(a^2-|x|^2)^2+4a^2|x|^2=n^2$. Dividing by $n$ gives plane
determinant $1$. For $x=0$, the matrix is $I$.
This includes pure frames $a=0$.

Set $A_2=\mathbb Z_{(2)}$, $S=A_2+A_2i+A_2j+A_2k$.
Every rational pure unit is integral at two. In primitive integer form
$(Bi+Cj+Dk)/m$, an even $m>0$ in
$B^2+C^2+D^2=m^2$ forces all three numerators even modulo four,
contradicting primitivity. Apply this to each column of $C(h)$ and
$C(h^{-1})$. Then

$$
C(h)\in\mathrm{SO}_3(A_2),\qquad
\Phi_h(S)=S,\qquad\Phi_h(4S)=4S.
\tag{13}
$$

Thus $c(h)=C(h)\bmod4$ is defined on every rational ray.
One forms the rational entries in (12), cancels their factors, then reduces
odd denominators. An even displayed $n$ is not inverted modulo four.
Nonzero rational rescaling of $h$ changes none of these matrices.

Here is the Frames matrix argument. A column of any
$C\in M_3(A_2)$ with $C^{\mathsf T}C=I$ has one or three odd entries.
Three would force every orthogonal column to have even coordinate sum
modulo two and hence even norm, a contradiction. Each column has one odd
entry, and orthogonality places them in different rows. Odd squares are
$1\bmod8$; an even square is $0$ or $4\bmod8$ according as its entry
is $0$ or $2\bmod4$. Therefore the two even entries in any column
are both zero or both two modulo four. Two columns of different types
would have dot product $2\bmod4$, contributed by the odd row of the
zero-type column. Thus all columns have the same type.

In matrices over $\mathbb Z/4\mathbb Z$, set

$$
B=\begin{pmatrix}1&2&2\\2&1&2\\2&2&1\end{pmatrix}.
\tag{14}
$$

Direct multiplication gives $B^2=I$, $\det B=5=1\bmod4$.
It commutes with every signed permutation: conjugation permutes the
off-diagonal entries and changes signs of twos, with $2=-2\bmod4$.
Let $W$ be the reduction of $W_{\mathrm{rot}}$. Reduction is injective
on these matrices, so $|W|=24$, $W\cong S_4$.
The alternatives above give the unique expression

$$
c(h)=B^{e(h)}P(h),\qquad e(h)\in C_2,\quad P(h)\in W.
\tag{15}
$$

For the second type, multiplication by $B$ cancels both even entries
of each column and preserves its odd entry; the determinant stays $1$.
For the first type no multiplication is needed. Uniqueness follows because
$B\notin W$. Centrality of $B$ proves

$$
e(gh)=e(g)+e(h),\qquad P(gh)=P(g)P(h).
\tag{16}
$$

The exact image is

$$
c(\mathcal P)=\mathscr D=\langle B\rangle\times W,\qquad|\mathscr D|=48.
\tag{17}
$$

Indeed $O$ realizes all $W$, while for $h_0=1+i+j$,

$$
c(h_0)=\begin{pmatrix}3&2&2\\2&3&2\\2&2&1\end{pmatrix}
=B D_k,\qquad D_k=\operatorname{diag}(-1,-1,1)=c(k).
\tag{18}
$$

Multiplying its rational representative by $k^{-1}$ realizes $B$.
Thus surjectivity in (17) is on rational points.
The 48-element matrix image $\mathscr D$ is a different object from the
48-element signed-state quotient $G/M$ below.

## The minimum native-faithful quotient has twenty-four states {#ou-projective-heap-minimum}

Define

$$
f:\mathcal P\twoheadrightarrow W,\qquad
f([h])=P(h)=B^{e(h)}c(h),\qquad
L_*=\ker f=\{[h]:c(h)\in\{I,B\}\}.
\tag{19}
$$

Equations (12)--(18) prove uniform definition, surjectivity, and group and
heap preservation on every rational ray. It is a genuine 24-state quotient.

Its restriction to $A$ is the injective inclusion as the even signed
permutations. The descended native action is

$$
w\longmapsto f([u_\sigma])w f([u_\tau])^{-1}.
\tag{20}
$$

It is faithful already on the invariant subset $A\subset W$: an element
$(p,q)\in A\times A$ fixing it pointwise has $p=q$ by evaluation at
the identity; this element belongs to $Z(A)=1$.
To see the latter directly, write $A=E\rtimes C_3$, $E=C_2^2$,
with the cycle permuting the three nonzero translations. Commutation with
all translations first forces cyclic exponent zero; commutation with the
cycle then forces translation zero.
Thus (20) retains all 144 transformations and all 64 different letters,
with exact word equality (10).

For a lower bound valid for every admissible quotient, let
$L\triangleleft\mathcal P$ have finite native-faithful quotient.
Pure-left native words force $A\cap L=1$.
Then $T=L\cap O\triangleleft O$ injects into $O/A=C_2$.
If $T$ had order two, its unique nonidentity element would be fixed
by every conjugation in $O$, contradicting $Z(O)=1$.
Hence $T=1$, and all 24 members of $O$ have different cosets. Therefore

$$
|\mathcal P/L|\ge24,
\tag{21}
$$

with attainment by (19). At equality the inclusion $O\to\mathcal P/L$
is an isomorphism. Every minimum target is consequently $S_4$, with the
native $A_4$ embedded in it. More strongly, for **every** normal subgroup
$L\triangleleft\mathcal P$ of the original group,

$$
\bigl([\mathcal P:L]=24\ \text{and the native }A_4\times A_4\text{ action is faithful}\bigr)
\quad\Longleftrightarrow\quad L=L_*.
\tag{21a}
$$

This classifies all source kernels attaining the faithful minimum.
For any nonzero rational representatives $x,y$, the relation is exactly

$$
\begin{aligned}
x\sim y
&\Longleftrightarrow f([x])=f([y])\\
&\Longleftrightarrow c(x)^{\mathsf T}c(y)\in\{I,B\}\\
&\Longleftrightarrow c(y)=c(x)\ \text{or}\ c(y)=Bc(x).
\end{aligned}
\tag{21b}
$$

Equivalently, let $\pi:\mathcal P\twoheadrightarrow Y$ be any surjective
heap map with $|Y|=24$, and anchor at $o=\pi(1)$. Its native action is
faithful if and only if there is a unique group isomorphism

$$
\eta:W\longrightarrow Y_o,\qquad \pi=\eta\circ f.
\tag{21c}
$$

It is also a heap isomorphism, and $\eta(I)=o$; uniqueness fixes both
source maps. The [complete proof](appendix-a-rational-minimum-kernel-uniqueness.md#ou-minimum-kernel-arbitrary)
starts with an arbitrary $L$ satisfying the left side of (21a).
It assumes neither factorization through $c$ or $\theta$ nor containment
of $M$ or equality with the signed kernel $J$ below. It first forces
that containment, then uses a rational frame shear to force the exact
pullback $J$, and finally determines the map on all rays by a centralizer
argument. Greatestness across all finite or infinite faithful quotients
remains a separate open question.

## Signed restrictions, the third pullback, and nonextension {#ou-projective-heap-restrictions}

Retain the signed $G$ of the Frames page and reduction
$\rho_4:S\to S/4S$. The inherited records have the exact definitions

$$
R=G\cap S,\quad
N=\{q\in R:\rho_4(q)\in\rho_4(Q_8)\},\quad
N'=\Phi_{h_0}(N),\quad
M=\{q\in R:\rho_4(q)=1\text{ or }-1\}=N\cap N'.
\tag{22}
$$

The [coordinate-circle normal-closure proof](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-global)
identifies $N$ as the abstract normal closure of the three rational coordinate
circles in this signed $G$. The [rational-quadrant components](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components)
identify $R$ as the group of finite products of all rational pure norm-one units.
The [complete frame classification](appendix-a-rational-observer-frames.md#ou-rational-frame-c80-classification)
proves that the entire family $N_h=\Phi_h(N)$, for every $h\in D^\times$,
is exactly $N,N'$; thus $M=\bigcap_hN_h$.
These inherited identifications keep their carriers and quantifiers.
Here are the finite coordinates and rational coverage needed below.

In primitive norm-one four-square coordinates an even least denominator
forces all four numerators odd modulo four; modulo eight then shows the
denominator has exactly one factor of two. For
$q=(a+bi+cj+dk)/2$, with $a,b,c,d$ odd in $A_2$, the numerators
over denominator four of $u^{-1}q$ are

$$
a+b+c+d,\ b-a+c-d,\ c-a+d-b,\ d-a+b-c;
$$

those of $uq$ are

$$
a-b-c-d,\ a+b+d-c,\ a+c+b-d,\ a+d+c-b.
$$

Within each list all entries agree modulo four, and the first entries
sum to $2a=2\bmod4$. Exactly one list is divisible by four.
Since $u$ normalizes $R$, this proves
$G=R\sqcup Ru\sqcup Ru^2$, with distinct cosets: $u,u^2\notin S$, and $u^{-1}u^2=u\notin S$.

Set

$$
\mathcal B=\{1,1+2(j+k),1+2(k+i),1+2(i+j)\}\subset S/4S.
\tag{23}
$$

Multiplication adds the even imaginary bits, so this is an elementary
abelian group of order four. It is central in the reduced ring: its commutator with each pure basis vector has a factor four.
For $r\in R$, the norm equation modulo four forces exactly one odd
coordinate. An axial multiplier moves it to scalar position and makes
it $1\bmod4$. The norm equation modulo eight then permits zero or two
imaginary coordinates equal to two. Thus, uniquely,

$$
\rho_4(R)=\rho_4(Q_8)\mathcal B\cong Q_8\times\mathcal B.
\tag{24}
$$

The reverse inclusion is attained by rational points. The axial units
give $Q_8$, and

$$
w_0=(-1+2j-2k)/3,\quad uw_0u^{-1},\quad u^2w_0u^{-2}
\tag{25}
$$

have norm one and the three nonidentity residues in (23).
The factors commute and intersect in $1$, proving uniqueness.
Dividing the reduction by its two scalar signs gives

$$
F=G/M=(E\oplus E)\rtimes_\alpha C_3,\qquad |F|=4\cdot4\cdot3=48,
\tag{26}
$$

$$
(a,b,t)(c,d,s)=(a+\alpha^t c,b+\alpha^t d,t+s).
\tag{27}
$$

The nonzero $e_i,e_j,e_k$ of $E=C_2^2$, with $e_i+e_j=e_k$, are
cyclically permuted by $\alpha$. The first $E$ records the unsigned
axial factor; the second
identifies $1+2(j+k)$ with $e_i$, and cyclically.
All 48 triples have actual rational representatives

$$
a_0b_0u^t,\quad
a_0\in\{1,i,j,k\},\quad
b_0\in\{1,w_0,uw_0u^{-1},u^2w_0u^{-2}\},\quad t\in\{0,1,2\}.
\tag{28}
$$

The coverage and unique reduction factorization prove both distinctness
and surjectivity. This supplies the rational proof of the Frames $G/M$ normal form.

The original maps are precisely

$$
\begin{array}{c|c|c}
\text{kernel in }G&\text{kernel modulo }M&\text{quotient map}\\ \hline
N&\{(a,0,0)\}&(a,b,t)\mapsto(b,t)\\
N'&\{(a,a,0)\}&(a,b,t)\mapsto(a+b,t)\\
R&\{(a,b,0)\}&(a,b,t)\mapsto t .
\end{array}
\tag{29}
$$

For $N'$, the columns of (18) send an axial residue to its axial
residue times the corresponding $\mathcal B$ residue, proving the
diagonal description. Each first target is $E\rtimes_\alpha C_3=A_4$.

Centrality of $\mathcal B$ in the reduced ring implies that conjugation
by an $r$ with residue $q_8b$ acts on the pure lattice modulo four
exactly as $q_8$ does. Therefore

$$
c(q)=D_aU^t\quad\text{when }qM=(a,b,t),
\tag{30}
$$

where $D_{e_i}=\operatorname{diag}(1,-1,-1)$, cyclically, and $U=C(u)$
cycles the axes. All these are signed permutations; hence $e(q)=0$
for every $q\in G$. The exact signed pullback of (19) is

$$
J=\{q\in G:f([q])=1\}
 =\{q\in R:\rho_4(q)\in\{1,-1\}\mathcal B\},\qquad
J/M=\{(0,b,0)\}.
\tag{31}
$$

Here $J$ denotes this third pullback kernel. It is not a third frame
relation, the generated join $J=R$ in the Frames page's (7),
D.6's predictive factor $J(x,\lambda)$, or its encoded state
$\lvert J(q)\rangle$. Its quotient map is

$$
G\longrightarrow G/J=A_4,\qquad (a,b,t)\longmapsto(a,t),
\tag{32}
$$

identified by (30) with the subgroup $A\subset W$. In particular, for
signed $q,r\in G$,

$$
f([q])=f([r])\quad\Longleftrightarrow\quad q^{-1}r\in J.
\tag{33}
$$

This is an exact equality relation on the original states, not merely an
isomorphism of targets.

The three four-element subgroups $N/M,N'/M,J/M$ are pairwise distinct,
have pairwise trivial intersections, and any two generate $R/M$.
For distinct $X,Y\in\{N,N',J\}$, it follows that

$$
X\cap Y=M,\qquad XY=R.
\tag{34}
$$

For the product statement, express any $(a,b)$ as a sum from the two
specified subgroups and choose rational lifts by (28); the discrepancy
is in $M$, contained in both. Each subgroup has four classes over
$M$, index twelve in $G$, and is properly between $M$ and $R$.
Examples are $i\in N\setminus(J\cup N')$,
$w_0\in J\setminus(N\cup N')$, and
$\Phi_{h_0}(i)\in N'\setminus(N\cup J)$.
The minimum construction consequently forgets part of each original
frame record. Its restriction has the same native action as $G/N'$,
through their respective bijections from $A$, but has a different
kernel. It is not an exact extension of $G/N'$ or of $G/M$.

For any $L\triangleleft\mathcal P$, its signed pullback
$\{g\in G:[g]\in L\}$ must be invariant under every rational $\Phi_h$.
The rational preimage argument is explicit in (13)--(15):
$\Phi_h(N)=N$ for $e(h)=0$, and $\Phi_h(N)=N'$ for $e(h)=1$.
Indeed reduction of the axial residue set is respectively itself or the
set with one odd pure coordinate and two twos, along with scalar signs;
applying $\Phi_{h^{-1}}$ proves the reverse rational inclusion as well.
Thus $h_0$ exchanges the distinct kernels $N,N'$. Neither one is an
exact signed pullback of a full-domain heap quotient, finite or infinite.

For $R$, reduction modulo two gives a surjective homomorphism

$$
g:\mathcal P\twoheadrightarrow S_3,\qquad
g([h])=\text{the coordinate permutation of }c(h)\bmod2.
\tag{35}
$$

It is surjective on $O$; by (30), its exact signed pullback is $R$.
This six-state quotient is not native-faithful because it kills the
native axial $V_4$. Six is also the least size of an exact $R$-extension.
Such an extension contains $G/R=C_3$. Conjugation by $s=[1+i]$
inverts this group: (35) identifies its generator with a 3-cycle and
$s$ with a transposition. Since (35) is injective on $G/R$, this is
the actual inversion on that quotient. The image of $s$ cannot belong
to the embedded abelian $C_3$. There must be at least two cosets of
that $C_3$, giving at least six states; (35) attains the bound.

## The coarsest exact M extension has one hundred ninety-two states {#ou-projective-heap-exact-m}

Conjugation by every rational frame permutes the family $N_h$:
$\Phi_x(N_h)=N_{xh}$. Hence its intersection $M$ is invariant under
every frame. This also follows from (13) and its scalar residue definition.
Its image $\bar M$ is therefore normal in $\mathcal P$, and

$$
\theta:\mathcal P\longrightarrow\operatorname{Aut}(F),\qquad
\theta([h])(qM)=(hqh^{-1})M,\qquad F=G/M
\tag{36}
$$

is a homomorphism. It is defined for every rational ray: scalar
representatives give the same conjugation, representatives modulo $M$
give the same class by invariance, and norm one is preserved.

The center of $F$ in (26) is trivial. Commutation of $(a,b,t)$
with $V=E\oplus E$ forces $t=0$, since nontrivial powers of
$\alpha$ fix no nonzero element of $E$. Commutation with
$(0,0,1)$ then forces $a=b=0$. Consequently

$$
Z(F)=1,\qquad \theta(\bar G)=\operatorname{Inn}(F)\cong F.
\tag{37}
$$

Thus $K_M=\ker\theta$ has exact signed pullback $M$.

We count the exact image without assuming an automorphism classification.
The group $V=R/M$ is the commutator subgroup of $F$: all commutators
lie in it, and commutators with the order-three generator contain
$(1-\alpha)V=V$, since $1-\alpha$ is invertible on each summand.
Thus $V$ is characteristic. If $\pi_h=g([h])\in S_3$ acts on the
three nonzero elements of $E$, then restriction of $\theta([h])$
to $V$ is exactly

$$
(a,b)\longmapsto
\bigl(\pi_h a,\ \pi_h b+e(h)\pi_h a\bigr).
\tag{38}
$$

For an axial generator $i$, (15) gives its permuted axial residue
with the other two entries equal to $2e(h)$. Modulo scalar signs this
is
$i_{\pi(i)}(1+2e(h)(i_{\pi(j)}+i_{\pi(k)}))$, giving
$(e_{\pi(i)},e(h)e_{\pi(i)})$.
For $1+2(j+k)$, multiplication by two removes the extra even entries
of $C(h)$, so its image is
$1+2(i_{\pi(j)}+i_{\pi(k)})$, giving $(0,e_{\pi(i)})$.
The cyclic versions prove (38) on all generators of the additive $V$.

All six $\pi_h$ occur in $O$, where $e=0$; equation (18) has
$\pi_{h_0}=1,e(h_0)=1$. Thus all twelve maps in (38) occur.
They are different: the action on $(0,b)$ recovers $\pi_h$,
then the action on $(a,0)$ recovers $e(h)$.
So the restriction image has size $6\cdot2=12$.

The kernel of restriction
$\operatorname{Aut}(F)\to\operatorname{Aut}(V)$ has exactly 16 elements,
all inner. An automorphism fixing $V$ pointwise sends the order-three
generator $c=(0,0,1)$ to $vc^\delta$, $v\in V,\delta=\pm1$.
Its conjugation on $V$ must remain $\alpha$, forcing $\delta=1$.
Each of the sixteen choices $v$ gives an automorphism, since
$(vc)^3=1$ by $1+\alpha+\alpha^2=0$, and the semidirect relation
is preserved. It is conjugation by the unique $w\in V$ satisfying
$w-\alpha w=v$, whose existence follows from invertibility of
$1-\alpha$. Equation (28) supplies rational $G$ representatives for these inner frames,
so all sixteen lie in $\theta(\bar G)$.
The restriction kernel on $\theta(\mathcal P)$ has size 16, so

$$
Q_M=\theta(\mathcal P),\qquad |Q_M|=16\cdot12=192,\qquad
\mathcal P/K_M\cong Q_M.
\tag{39}
$$

Every allowed restriction has a rational frame, and rational inner
frames give all sixteen lifts. This proves the exact image and its
surjectivity on rational points, with no appeal to completion density.

The native action on $Q_M$ is faithful already on
$\theta(A)\cong A_4$. This subgroup embeds, because (24),(28) give
$H\cap M=\{\pm1\}$, and (37) identifies inner automorphisms with $F$.
The same evaluation-at-identity and center argument as in (20) proves
faithfulness of $A\times A$. Its exact signed restriction is

$$
\theta([q])=\theta([r])\quad\Longleftrightarrow\quad q^{-1}r\in M
\qquad(q,r\in G),
\tag{40}
$$

and its image on $G$ is all 48 elements of $F$, with the joint native action of the Frames page.

For the universal property, let $L\triangleleft\mathcal P$ have exact
signed pullback $M$. For $\ell\in L,x\in\bar G$, the commutator
belongs to both $L$ and $\bar G$, hence to $\bar M$.
Thus $\ell$ acts trivially on $F=\bar G/\bar M$, proving

$$
L\subseteq K_M.
\tag{41}
$$

Conversely $K_M$ has this exact pullback by (37).
The formula $xL\mapsto xK_M$ is well-defined by (41) and gives a
natural surjective heap map $\mathcal P/L\to\mathcal P/K_M$ commuting
with the source maps. Its formula preserves the heap, and source
surjectivity makes it unique.
This proves coarseness among all exact $M$-extensions, finite or infinite.
For a finite extension the index formula gives

$$
[\mathcal P:L]=192[K_M:L]\ge192,
\tag{42}
$$

with equality if and only if $L=K_M$.
This settles the least exact-$M$-extension problem separately from (21).

There is also a natural coarsening $Q_M\to W$.
If $\theta([h])=1$, (38) forces $\pi_h=1,e(h)=0$;
hence $c(h)=D$ is an even diagonal sign matrix.
Also $\Phi_h(u)=m u$ for some $m\in M$.
Multiplying by two and reducing modulo four, using $\rho_4(m)=\pm1$, gives

$$
1+C(h)(i+j+k)=\pm(1+i+j+k)\pmod4.
$$

Its scalar coefficient is $1$, so the sign is plus.
Thus $D(1,1,1)^{\mathsf T}=(1,1,1)^{\mathsf T}\bmod4$, forcing $D=I$.
Therefore $K_M\subset L_*$.
The induced surjection $Q_M\to W$ has eight-element fibers.
On its $G$-image the exact kernel is $J/M$, of order four.

## Record choices, boundaries, and the open greatest-kernel question {#ou-projective-heap-boundaries}

D.7's [native ternary descent](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-native-ternary-descent)
and [complete twelve-reference composition](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition)
involve the following different tasks.

| Required information and actual carrier | Proved conclusion |
|---|---|
| All unchanged native word transformations on full $\mathcal P$, in surjective heap quotients | (19)--(21c): exact minimum 24, unique source kernel $L_*$, and faithful group $A_4\times A_4$ |
| Restriction of that construction to signed $G$ | Exact kernel $J$, twelve classes, distinct from both original frame kernels |
| Exact extension of the fixed $N$- or $N'$-relation | Impossible for every full-domain heap quotient, including infinite quotients |
| Exact extension of the joint $M$-relation | (36)--(42): the coarsest extension, exact minimum 192, and natural factor maps |
| Exact extension of the $R$-relation | (35): least size six, losing native axial distinctions |
| Arbitrary full rational projective endpoints and ordered projective multiplication | The existing injective numerical twelve-reference projector record |
| Signed endpoints or ordered signed interval transport | The existing sign-resolved record with its metric, interval and sewing hypotheses |

Twelve references mean twelve numerical expectation settings, not twelve state values.
The native-faithful minimum on signed $G$ remains twelve, and the all-frame
information minimum there is forty-eight. On full $\mathcal P$, the tasks here
instead have minima twenty-four for native faithfulness and one hundred
ninety-two for exact $M$ extension. The forty-eight-element matrix image
$\mathscr D$ and the forty-eight-element signed quotient $F=G/M$ are also distinct.

Minimum cardinality, a coarsest faithful quotient, and classification of
minimizers are different assertions. Equations (21a)--(21c) determine the
minimum and the unique source relation attaining it. What remains open is
whether a greatest native-faithful normal kernel in $\mathcal P$ exists
across all finite or infinite targets, equivalently a coarsest faithful
heap quotient. Another faithful kernel need not be comparable with $L_*$,
so uniqueness at index twenty-four does not prove greatestness.
In contrast, the exact-$M$ task specifies its pullback relation, for which
(41)--(42) prove coarseness, minimum, and the equality case.

All scalar and sign cases use the same formulas. If $\nu(h)=r^2$,
$r\in\mathbb Q^\times$, then $h/r\in G$; conversely a rational norm-one
representative of its ray forces a rational square norm.
The norms two and three in (11),(18) are genuine extra rational ray classes.
Negative and arbitrary nonzero rational rescaling leaves
(12),(15),(19),(36) unchanged. Zero is excluded because it has no inverse.
Pure frames, zero coordinates, inverse frames and even displayed norms
are included by (12)--(13).

A faithful action distinguishes transformations on all inputs. It does
not decode sixty-four addresses from one output or retain free word history.
Nor do the finite quotients inherit every endpoint comparison.
The noncentral $m=(-3+4i)/5\in M\subset J$ has squared projective overlap
$9/25$ with $1$, whereas $1$'s self-overlap is one, although these states
agree in both new quotients. Both signs lie in $M$, so the signed reading
also fails to descend. The existing [comparison and continuity boundaries](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-limits)
remain in force: a finite action record supplies neither the complete fidelity
and Gram reconstruction nor the Mother Laws' feature-rank minimality.

[Finite-height separation and decoding](appendix-a-rational-height-separation.md#ou-rational-height-result)
retain their original fixed-coordinate height bound, applying to the $M,N'$
records when both truth and candidates satisfy that bound. Those height results
are not extended here to $J$ or full $\mathcal P$, and no other height constraint
is optimized. D.6's [guards and raw clocks](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-guarded-addressed-state)
retain original addresses, legality, probabilities, positive raw durations
and successor classes; the finite heap task here adds no retention result
for those requirements. The [persistent-mark predictive factor](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-least-predictive-factor)
also keeps its own latent state and preparation scope.

The finite constructions, lower bound, and exact $M$-extension calculation
on this page use no limit. The [uniqueness proof](appendix-a-rational-minimum-kernel-uniqueness.md#ou-minimum-kernel-force-m)
proves its density and closed-subgroup limiting steps in $\mathbb Q_2$.
Those steps pass no arithmetic label through D.7's ordered-sewing limit,
which takes place in a complete real
unit-spinor space with its own all-subinterval metric-defect and sign
hypotheses. The rational states are not thereby made complete.
RH and Dirichlet GRH retain their supplied proved arithmetic scopes and cited
axiom scopes; this algebra introduces no new RH dependence.
The [twelve-reference readout](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout)
still requires its repeatable preparation, comparator, common frame, calibration
and independent spectral sampling. Heap composition and native order sensitivity
supply no acquisition cost, hardware performance or physical first-principles
unification result.

## Mathematical sources and applicable hypotheses {#ou-projective-heap-sources}

The matrix, coverage, lower-bound and exact-extension arguments are written
out above. The inherited book results below are cited at revision
`e785a45c861bedfdb398c3aaeae93c1a4c2c36c2` at these specific scopes.

- **[F] Rational Observer Frames and a Common Heap Quotient**, English, [complete frame classification](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/en/appendix-a-rational-observer-frames.md#ou-rational-frame-c80-classification) and [joint-record proof](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/en/appendix-a-rational-observer-frames.md#ou-rational-frame-c79-joint-record). The carrier is the same signed $G$, the frames are all nonzero rational quaternions, and the kernels are precisely (22); see its (C79.4)--(C79.7), (C79.17)--(C79.25). The modulo-four matrix argument and rational normal form are reproduced here. The literal factors, chronological order and six-prime signs are its (C79.8)--(C79.10), (C79.29)--(C79.39).
- **[A] Rational Arc-Body States and Matched Clocks**, English, [coordinate-circle normal-closure statement](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/en/appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-statement), [global inclusions](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/en/appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-global), and [pure-unit comparison](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/en/appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-universal), (C1)--(C25). Only the abstract normal-closure identification of the three rational coordinate circles in signed norm-one $G$ is inherited. That global theorem is not transplanted to $\mathcal P$.
- **[R] Three-Clock Cycles, Prime Diagonals, and Equal-Clock Reunions**, English, [three rational quadrant labels](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/en/ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-path-three-classes) and [finite-path components](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/en/ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components). Its pure-unit generated group is called $N$ there and $R$ here; it permits all rational pure norm-one steps and finite paths. The three-coset calculation is also given here.
- **[D6] D.6 Integer Squares and Spinor Reconstruction**, English, [twelve-native-reference readout](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/en/ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout) and [mark-erasure classification](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/en/ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure). The full projective carrier, numerical readout and octahedral rays are inherited; the subgroup lower-bound proof is given here. Preparation and error premises retain their original scope.
- **[D7] D.7 Spinor Clocks and Native Gate Readouts**, English, [native ternary descent](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/en/ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-native-ternary-descent), [twelve-reference composition](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/en/ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition), and its ordered-sewing argument. Full observation, sign lifting and the complete real metric retain their own hypotheses.
- **[O] OMEGA MATH, Chapter 4**, English, [Origin-Free Heaps, Lie Triple Curvature, and Signed Spinor Double Covers](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-math/en/ch04-heaps-and-lie-triple-curvature.md), Sections 4.1 and 4.3.1. Heap anchoring and rational projective comparisons use those conventions. Equations (1)--(5) supply all group and congruence arguments needed here; formal verification of the complete comparison structure does not supply that reading on these finite quotients.
- **[V] John Voight, Quaternion algebras**, [author's version 1.0.5](https://jvoight.github.io/quat-book-v1.0.5.pdf), Sections 11.1--11.2, especially Lemmas 11.1.2, 11.2.1 and exact sequence (11.2.3), printed pp. 160--162. Its rational Hamilton algebra is $(-1,-1)_{\mathbb Q}$ with $k=ij$; these passages give the Hurwitz order, its twenty-four units and central-sign quotient $A_4$. Equations (6)--(11) give the elementary proof of the concrete realization needed here.
- **[SS] Yoav Segev and Gary M. Seitz**, *Anisotropic groups of type $A_n$ and the commuting graph of finite simple groups*, *Pacific Journal of Mathematics* **202**(1) (2002), 125--225, [10.2140/pjm.2002.202.125](https://doi.org/10.2140/pjm.2002.202.125), [publisher text](https://msp.org/pjm/2002/202-1/pjm-v202-n1-p07-s.pdf). Pages 125--126 and Theorem 2 concern noncentral abstract normal subgroups of the simply connected norm-one group over a number field, without a finite-index premise. The normal-closure identification of [A] is inherited through (22); this page's finite maps, bounds and exact-extension calculations make no further use of the theorem. The [separate application for (21a)](appendix-a-rational-minimum-kernel-uniqueness.md#ou-minimum-kernel-signed-local) checks the signed simply connected group, central division algebra of degree two, sole nonarchimedean anisotropic place two, and noncentrality of the arbitrary pullback kernel, then derives the required continuity. This external theorem supplies that normal-subgroup step; the subsequent book argument establishes the new source-kernel classification.
