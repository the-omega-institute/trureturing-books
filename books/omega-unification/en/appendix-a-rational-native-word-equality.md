# Finite Records Preserving Native Word Output Equality at Every Rational Quaternion Ray {#ou-rational-native-word-equality}

`ARGUED` Can a finite equivariant record preserve exactly whether any two native words have equal outputs at each fixed rational quaternion ray?
Yes: the exact minimum is **336** values. A minimum target has six orbits, of sizes **144, 72, 48, 48, 12, 12**.
The condition makes the record injective on each individual source orbit, so all six actual source stabilizer types must remain.
Different source orbits of the same type can still be identified in different ways. We classify all these maps, equality relations, target relabelings, and factors, and prove that there is no greatest admissible finite source relation.

The [nine-state set records](appendix-a-rational-equivariant-set-records.md#ou-set-record-statement) retain global distinctions between word transformations but fail this condition at individual inputs;
the [fixed twenty-four-state heap record](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-minimum) fails it too.
Comparison with a nine-state map depends on its actual source parameters, whereas every minimum relation is incomparable with the fixed heap relation.
The common task selector remains in [Frames](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-decision).

## The full source, native words, and exact result {#ou-rational-native-word-equality-result}

Take the rational Hamilton algebra and its ray group

$$
D=(-1,-1)_{\mathbb Q},\qquad i^2=j^2=k^2=-1,\quad ij=k=-ji,
\qquad P=D^\times/\mathbb Q^\times.
\tag{1}
$$

For $h=a+bi+cj+dk$, write $\bar h=a-bi-cj-dk$ and $\nu(h)=a^2+b^2+c^2+d^2$.
Multiplication gives $\overline{hg}=\bar g\bar h$ and $\nu(hg)=\nu(h)\nu(g)$, so every nonzero rational quaternion has inverse $\bar h/\nu(h)$.
The ray $[h]$ identifies all nonzero rational scalar multiples, including negative ones; a norm-one representative is not required. Put

$$
u_\sigma=\frac{1+\sigma_1i+\sigma_2j+\sigma_3k}{2}
\quad(\sigma\in\{1,-1\}^3),\qquad
u=u_{+++},\quad v=u_{++-},\quad z=i+j+k,
$$

$$
\begin{aligned}
A&=\{[1],[i],[j],[k]\}\ \cup\ \{[u_\sigma]:\sigma\in\{1,-1\}^3\},\\
E&=A\times A,\qquad (a,b)p=apb^{-1}.
\end{aligned}
\tag{2}
$$

We prove below that $A\cong A_4$. The two native factors remain fixed and ordered; here $E$ denotes the entire product, not the local Klein-four notation of other pages.
A literal letter is $([u_\sigma],[u_\tau])$. In the six-prime address, divisibility by $2,3,5$ supplies the positive left signs and divisibility by $7,11,13$ the positive right signs, respectively; the right factor is inverted.
For execution chronologically from letter one through letter $m$,

$$
\begin{aligned}
L_W&=u_{\sigma_m}\cdots u_{\sigma_1},\\
R_W&=u_{\tau_m}\cdots u_{\tau_1},\\
W[h]&=[L_WhR_W^{-1}].
\end{aligned}
\tag{3}
$$

The empty word has both factors $1$. An **admissible record** here is a finite nonempty faithful left $E$-set $Y$ with a surjective equivariant map $\pi:P\to Y$ satisfying

$$
\pi(Up)=\pi(Vp)\quad\Longleftrightarrow\quad Up=Vp
\quad(p\in P,\ U,V\text{ any finite native words}).
\tag{4}
$$

Write $R_\pi$ for its equality relation. The definition imposes no heap operation, normal kernel, transitive target action, metric, or continuity.
To specify the result, put $c=[u]$, $d=[i]$, $C=\langle c\rangle$, $I=\langle d\rangle$, and $s=[1+i]$.
Conjugation by $s$ normalizes $A$; call this automorphism $\varphi$. The following table specifies the six target orbits, with the type retained in a point's label:

$$
\begin{array}{c|c|c}
\lambda&H_\lambda\le E&[E:H_\lambda]\\ \hline
0&1&144\\
2&\{(x,x):x\in I\}&72\\
3+&\{(c^r,c^r):r\in\mathbb Z/3\}&48\\
3-&\{(c^{-r},c^r):r\in\mathbb Z/3\}&48\\
A+&\{(a,a):a\in A\}&12\\
A-&\{(\varphi(a),a):a\in A\}&12.
\end{array}
\tag{5}
$$

Set $X_\lambda=E/H_\lambda$ with its left coset action, and $Y_{336}=\coprod_\lambda(\lambda,X_\lambda)$.
**The exact result is as follows.**

1. For a surjective equivariant map, (4) is equivalent to equality of source and target stabilizers at every point, and to injectivity on each individual source orbit. It implies global faithfulness.
2. The six groups in (5) are exactly the $E$-conjugacy classes of all rational source stabilizers. They are distinct and have rational witnesses.
   The minimum is $144+72+48+48+12+12=336$, attained on all of $P$; minimum targets are exactly $Y_{336}$ up to $E$-isomorphism.
3. Equations (15)--(18) classify all finite records and all minimum source maps and relations, including every converse and surjectivity condition.
   The minimum target has automorphism group $E\times C_2^3\times C_3\times C_3$; two surjective minimum maps have the same equality kernel exactly when one global target automorphism carries one to the other.
4. Maximal admissible finite relations are exactly minimum relations. Two actual distinct minimum relations have no admissible common coarsening.
   There is therefore no greatest admissible finite relation and no universal coarsest finite record with its source map fixed.
5. Every nine-state map and the fixed heap map $f:P\to W$ fail (4) on explicit original rays and words, so neither old record can determine an admissible record through a source-commuting factor.
   A minimum record factors to a specified nine-state map exactly under (25); the two fixed nine-state examples fail this criterion for every minimum record.
   Every minimum relation is incomparable with $R_f$. Common refinements use the actual joint source image, without presuming the full Cartesian product.

The proof passes from positive native words to point stabilizers, the six all-rational types, orbit parameters, and actual source factors.
Milne, Chapter 4, printed pp. 57--61, gives the standard finite-action framework; the orbit and factor arguments used here are included.

## The native group and the condition at each input {#ou-native-word-equality-criterion}

Hamilton multiplication gives

$$
\begin{aligned}
u^3=v^3&=-1,\qquad uv=j,\quad vu=i,\\
uiu^{-1}&=j,\quad uju^{-1}=k,\quad uku^{-1}=i.
\end{aligned}
\tag{6}
$$

Thus $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$ is normalized by $u$, and
$Q_8\sqcup Q_8u\sqcup Q_8u^2$ is a group of order twenty-four.
Neither $u$ nor $u^2$ is axial, and $u^{-1}u^2=u\notin Q_8$, so the cosets are distinct.
The two nonaxial cosets supply sixteen distinct half-units $(\pm1\pm i\pm j\pm k)/2$. Dividing by scalar signs gives exactly $A$ in (2), with

$$
V=\{[1],[i],[j],[k]\}\cong C_2^2,\qquad
A=V\rtimes\langle c\rangle,
\tag{7}
$$

where $c$ cycles the three nonidentity translations. Conjugation on the pure space identifies $A$ with the twelve proper signed coordinate permutations whose underlying permutation is cyclic.
The four body-diagonal lines represented by $(1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1)$ give a faithful four-point action:
a rotation fixing all four lines sends these vectors to individual signs of themselves; their pairwise inner products $-1$ force the signs to agree, and spanning together with determinant one excludes a common negative sign.
Alternatively, label four points by $V$: its translations and the cycle of its three nonzero elements give twelve even permutations. This is the concrete projective Hurwitz group $A_4$.

We record the subgroup facts needed later. Every nonidentity element has order two or three:
in either nonzero cyclic layer, $1+\alpha+\alpha^2=0$ makes the cube one, where $\alpha$ cycles the nonzero elements of $V$.
The normal subgroups are exactly $1,V,A$. One containing an involution contains $V$ by normality and (7), and is $V$ or $A$ because $A/V$ has prime order three.
One containing an order-three element $x$ contains the nonidentity element $xtx^{-1}t^{-1}\in V$ for any nonidentity $t\in V$; it then contains $V,x$ and equals $A$.
A proper subgroup can have order only $1,2,3,4$: the remaining order six allowed by Lagrange would give an excluded index-two normal subgroup; an order-four subgroup must be the unique $V$.
The four order-three subgroups are conjugate and self-normalizing: each is a point stabilizer fixing exactly one point in the natural action, and its normalizer must preserve that point.
Hence no inner conjugation in $A$ inverts a nonidentity element of one of them. Also $Z(A)=1$: commutation with $V$ forces cyclic exponent zero, and commutation with $c$ forces translation zero.
Define the character, unchanged by inner automorphisms,

$$
\chi:A\longrightarrow A/V\cong\mathbb Z/3,\qquad \chi(c)=1.
\tag{8}
$$

Its restriction to every order-three subgroup is an isomorphism.

The sixty-four literal letters generate all of $E$ by positive native words. Two pairs with the same right factor supply $(ll'^{-1},1)$.
Inverses of positive-scalar trigrams are again positive-scalar trigrams; choosing
$(l,l')=(v,u^{-1}),(u,v^{-1}),(u,u^{-1})$ gives pure left factors $[i],[j],[u^2]$ by (6), and they generate $A$.
Fixing the left factor instead gives all pure right factors. Each trigram's pure numerator squares to $-3$, so
$u_\sigma^2=u_\sigma-1$ and $u_\sigma^3=-1$; a bilateral letter has cube the identity and inverse its positive square.
Thus all these group operations can be expressed by positive words, and the positive-word monoid is $E$.

The action on $P$ is faithful. If $(a,b)$ fixes every ray, evaluation at $[1]$ gives $a=b$.
A norm-one representative of this common ray conjugates $1+i,1+j$ to proportional copies of themselves; preservation of scalar part forces both multipliers to be one, so it commutes with $i,j$.
The two commutation equations remove respectively the $j,k$ coordinates and the $i$ coordinate, leaving a scalar; hence $a=b=1$.
The common scalar part $1/2$ of the eight trigrams excludes equality with opposite sign, so all sixty-four letters are distinct.
Global word transformations agree exactly when the two accumulated projective factors agree, or on signed unit lifts,

$$
L_{W'}=\epsilon L_W,\qquad R_{W'}=\delta R_W,
\qquad \epsilon,\delta\in\{1,-1\}\text{ independently}.
\tag{9}
$$

Condition (4) instead retains equality of outputs at every fixed input.

**Point stabilizer criterion.** For any equivariant $\pi$, the source stabilizer is contained in the stabilizer of its image.
If (4) holds, compare a positive word representing any $g\in E$ with the empty word to obtain the reverse inclusion.
Conversely, when the two stabilizers agree, for words representing $g,h$,
$g\pi(p)=h\pi(p)$ is equivalent to $h^{-1}g$ belonging to that common stabilizer, hence to $gp=hp$.
This equivalence for arbitrary $g,h$ is precisely injectivity of $\pi|_{Ep}$, proving the equivalence of all three conditions.
If $g$ fixes all target points, $\pi(gp)=\pi(p)$ and orbit injectivity give $gp=p$ everywhere; faithfulness on the source forces $g=1$.

Consequently an $E$-invariant equivalence relation with finitely many classes is admissible exactly when its restriction to every source orbit is diagonal.
Necessity is orbit injectivity; sufficiency applies the criterion to the canonical surjection $P\to P/R$, also giving faithfulness.
No separately selected target is needed.

The orbit presentation used below follows directly. For a point $p$ with stabilizer $K$, the map $gK\mapsto gp$ is well-defined, surjective, and equivariant,
and $gp=hp\Longleftrightarrow h^{-1}g\in K$ proves injectivity.
The orbit has size $[E:K]$, and $K_{gp}=gK_pg^{-1}$; two transitive $E$-sets are isomorphic exactly when their stabilizers are conjugate.
These arguments apply to the infinite source $P$ because the acting group $E$ is finite.

## Exactly six actual stabilizer types {#ou-native-word-equality-types}

For any $p\in P$, put

$$
\begin{aligned}
C_p&=A\cap p^{-1}Ap,\\
B_p&=A\cap pAp^{-1}=pC_pp^{-1},\\
K_p&=\{(pc_0p^{-1},c_0):c_0\in C_p\}.
\end{aligned}
\tag{10}
$$

This is the exact point stabilizer, since $apb^{-1}=p$ is equivalent to $a=pbp^{-1}$ with $a,b\in A$.
Both projections are injective, with images $B_p,C_p$. The subgroup orders initially allow $1,2,3,4,12$; we exclude order four and distinguish the graphs on the full rational domain.

### The normalizer and the graph types {#ou-native-word-equality-normalizer}

The normalizers of $V,A$ in $P$ coincide and equal

$$
N_P(V)=N_P(A)=O=\langle A,s\rangle,\qquad
s=[1+i],\quad |O|=24,\quad O\cong S_4.
\tag{11}
$$

Here is the proof. The [full rational conjugation matrix and determinant proof](appendix-a-rational-equivariant-set-records.md#ou-set-record-heap-matrix), equation (23) there,
uses exactly the algebra (1) and the ordered pure basis here, and proves that every nonzero rational quaternion induces an orthogonal transformation of determinant one.
This representation is injective on $P$, because its kernel commutes with $i,j$ and is scalar.
A ray normalizing $V$ permutes the three axial lines, so orthogonality makes its rotation a signed permutation.
All proper signed permutations normalize $A$: it is the inverse image of the normal cyclic subgroup of $S_3$ under the underlying-axis-permutation map, whose kernel is the four determinant-one diagonal sign changes.
Conjugation by $1+i$ sends $(i,j,k)$ to $(i,k,-j)$, adding an odd axis permutation; together with $A$ it generates all $3!\,2^2=24$ proper signed permutations.
Injectivity gives the full $N_P(V)$. Normalizing $A$ also normalizes its unique order-four subgroup $V$, so the normalizers coincide.
The earlier faithful four-line argument gives $O\cong S_4$, with $A$ its index-two alternating subgroup.
The underlying transposition of $s$ inverts the cyclic axis permutation, so $\varphi$ reverses $\chi$.

If $|C_p|=4$, then $C_p=B_p=V$, so $p\in N_P(V)=O$ also normalizes $A$, forcing $C_p=A$, a contradiction.
Thus a proper intersection has order only one, two, or three.
For order two, each projected subgroup can be conjugated to $I$ within $A$, and the isomorphism between two groups of order two is unique. Independent conjugations put the graph into $H_2$.

For order three, its graph isomorphism has a slope $\varepsilon\in\{1,-1\}$ defined by

$$
\chi(pc_0p^{-1})=\varepsilon\chi(c_0)\quad(c_0\in C_p).
\tag{12}
$$

Both character restrictions are isomorphisms, so these are the only possibilities. Inner conjugation in either factor preserves $\chi$, making the slope an $E$-conjugacy invariant.
Conversely, conjugate both projections to $C$. Their $\chi$-oriented generators are then $c$, and the graph is exactly $H_{3+}$ or $H_{3-}$.
This proves completeness and nonconjugacy; retaining only the abstract group $C_3$ would lose the distinction.

If $C_p=A$, (11) gives $p\in O$.
For $p\in A$ the graph is conjugate to $H_{A+}$; for $p\in As$ it is conjugate to $H_{A-}$. They preserve and reverse $\chi$, respectively, a distinction independent inner conjugations cannot change.
Explicitly, graphs of automorphisms $\psi,\psi'$ are conjugate exactly when
$\psi'=\operatorname{Ad}_a\psi\operatorname{Ad}_{b^{-1}}$ for $a,b\in A$.
The two cosets in $O/A$ supply precisely these possibilities. Thus the six types in (5) are exhaustive and pairwise nonconjugate.
There is also exactly one source orbit of each full-$A$ type, namely $A$ and $As$, each containing twelve rays.

### Rational witnesses and orbit multiplicities {#ou-native-word-equality-witnesses}

Each type has an actual rational representative:

$$
\begin{array}{c|c}
\lambda&p\\ \hline
0&[1+2i+3j+4k]\\
2&[1+2i]\\
3+&[2+i+j+k]\\
3-&[i+j-2k]\\
A+&[1]\\
A-&[1+i].
\end{array}
\tag{13}
$$

The final two rows follow from the normalizer proof.
The quaternion $1+2i$ centralizes $[i]$ but sends $j$ to $(-3j+4k)/5$, so it does not normalize $A$.
Its intersection contains an involution; order four has been excluded, and the only larger permitted subgroup containing one is $A$. Hence the intersection is exactly $I$, with graph $H_2$.
The quaternion $2+z$ commutes with $u$, and

$$
(2+z)i(2+z)^{-1}=(3i+6j-2k)/7.
$$

It is outside the normalizer, so its intersection is exactly $C$ and its graph is $H_{3+}$.
For $w=i+j-2k$, the pure vectors $w,z$ are perpendicular, giving $wz=-zw$ and $wzw^{-1}=-z$, so it conjugates $u$ to $u^{-1}$.
Also $wiw^{-1}=(-2i+j-2k)/3$ excludes the normalizer. Its intersection is exactly $C$, with graph $H_{3-}$.

The conjugation matrix for the first row is

$$
\frac1{30}\begin{pmatrix}-20&4&22\\20&-10&20\\10&28&4\end{pmatrix}.
\tag{14}
$$

Each column has three nonzero entries, so no axial line maps to an axial line.
For a body-diagonal vector $(\epsilon_1,\epsilon_2,\epsilon_3)$, the first coordinate numerator has absolute value $2,6,38$, or $46$, never $30$; thus no body diagonal maps to a body diagonal.
The nonidentity elements of $A$ are exactly its axial involutions and the order-three rotations about those diagonals.
For the latter, conjugation preserves the scalar part $1/2$ of norm-one trigram representatives, so projective signs introduce no further possibility.
Hence $C_p=1$. This proves the free witness without a generic-input or sampling assumption.

Each of the four proper-intersection types occurs on infinitely many source orbits.
The rays $[1+ni]$, integers $n\ge2$, are distinct and of type $2$, since the $j$ image has nonzero $j,k$ components.
The rays $[r+z]$, integers $r\ge2$, are distinct and of type $3+$, because

$$
(r+z)i(r+z)^{-1}
=\frac{(r^2-1)i+2(1+r)j+2(1-r)k}{r^2+3}
$$

has three nonzero coordinates. The pure rays $[i+rj-(1+r)k]$, integers $r\ge2$, are distinct; their vectors are perpendicular to $z$, and all off-diagonal conjugation-matrix entries are nonzero, excluding signed permutations. They have type $3-$.
The same subgroup-order argument in each family proves the exact intersection, rather than merely a subgroup containment.

Infinitely many free rays require another argument. Put $h_r=1+2i+3j+rk$, $r\in\mathbb Q$.
A nonidentity stabilizer would require $h_r\beta h_r^{-1}=\pm\alpha$, with $\alpha,\beta$ among the twelve fixed norm-one representatives of $A$ and $[\beta]\ne1$.
Multiplying by $\nu(h_r)$ gives finitely many systems of coordinate polynomials of degree at most two in $r$.
By (14), each system has some coordinate polynomial nonzero at $r=4$, hence a nonzero polynomial with only finitely many rational roots.
The finite union of exceptional sets is finite, and every other $r$ gives a free ray; the scalar coordinate one makes the rays for distinct $r$ distinct.
Every $E$-orbit has at most one hundred forty-four points, so each of the four infinite ray families gives infinitely many source orbits.
This proves the supply of multiplicities; all-input coverage was established by the subgroup and normalizer arguments (10)--(12).

## All finite records and the minimum {#ou-native-word-equality-maps}

A ray has a unique primitive integer coordinate tuple whose first nonzero coordinate is positive: clear denominators, divide by the positive greatest common divisor, and select the sign.
Order these tuples first by the sum of absolute coordinates, then lexicographically. Each height is finite, so this is a well-order.
Let $\mathcal T$ contain the least ray in each actual double coset $ApA=Ep$. It covers every orbit without a height cutoff.
Write $\lambda(t)$ for the type of $K_t$ and $\mathcal T_\lambda=\{t:\lambda(t)=\lambda\}$. Define the nonempty finite set

$$
\mathcal D_t=\{xH_\lambda\in E/H_\lambda:
xH_\lambda x^{-1}=K_t\}\qquad(t\in\mathcal T_\lambda).
\tag{15}
$$

Nonemptiness follows from the conjugacy classification. The actual subgroup can also be defined by rational coordinates: for $t=[h]$, let
$\mathcal U=\{1,i,j,k\}\cup\{u_\sigma\}$. Then

$$
C_t=\{[\beta]:\beta\in\mathcal U,\quad
h\beta\bar h/\nu(h)=\epsilon\alpha
\text{ for some }\alpha\in\mathcal U,\ \epsilon\in\{1,-1\}\}.
\tag{16}
$$

Conjugation preserves norm one, so a rational proportionality to a unit representative has multiplier $\pm1$, proving both directions.
Equation (10) then specifies the graph $K_t$, and (15) applies. This is a defining test on an arbitrary nonzero input, not a finite program replacing an all-input proof.

**Parameters for all finite records.** Choose positive finite integers $m_\lambda$ and form

$$
Y(m)=\coprod_\lambda\coprod_{j=1}^{m_\lambda}(\lambda,j,E/H_\lambda).
$$

For each $t\in\mathcal T_\lambda$, choose a copy index $j(t)\in\{1,\ldots,m_\lambda\}$ and
$\eta_t=x_tH_\lambda\in\mathcal D_t$, requiring $j$ to be onto the copies of each type. Define on the full source

$$
\pi(gt)=(\lambda(t),j(t),gx_tH_{\lambda(t)})\qquad(g\in E).
\tag{17}
$$

These give exactly all finite records up to $E$-isomorphism of targets, with
$m_{A+}=m_{A-}=1$, while $m_0,m_2,m_{3+},m_{3-}$ may independently be any positive finite integers.

To verify every assertion, $gt=g't$ holds exactly when $g'^{-1}g\in K_t=x_tH_\lambda x_t^{-1}$,
which is exactly $gx_tH_\lambda=g'x_tH_\lambda$.
Thus (17) is well-defined for all presentations and injective on each source orbit; the unique orbit representative $t$ removes ambiguity between different source orbits.
Left multiplication proves equivariance. Each occupied copy is the full image of a source orbit, so occupying every copy of every type is precisely surjectivity.
The point stabilizer criterion gives (4) and faithfulness.

Conversely, any admissible finite record maps each source orbit onto a target orbit, and orbit injectivity makes the restriction an equivariant bijection.
Surjectivity makes every target orbit arise this way. The six-type result therefore presents the target as $Y(m)$, with every $m_\lambda\ge1$.
The value at $t$ must have exactly stabilizer $K_t$, so belongs to (15); equivariance forces (17), and every copy must be occupied.
Each full-$A$ type has one source orbit, so one target copy. For each other type, infinitely many source orbits permit any positive finite multiplicity: assign at least one orbit to each copy and all remaining orbits to occupied copies.
The cosets needed exist by (15). This proves necessity, sufficiency, and actual realization of every allowed multiplicity.

Every target consequently contains at least one copy of each $X_\lambda$, giving the sharp lower bound

$$
|Y|\ge144+72+48+48+12+12=336.
$$

Equality holds exactly when all $m_\lambda=1$.
Conversely, take these multiplicities, fix an order on the finite group $E$, and choose the first permissible coset in each (15). This specifies a map on every actual source orbit.
The six rational witnesses (13) supply the six target orbits, so it is onto on all of $P$; the free target orbit also proves faithfulness directly.
This proves equality, full-source attainment, and the minimum-target classification.

For minimum maps omit $j(t)$ in (17). Their source relation is exactly

$$
\begin{aligned}
gt\ R_\eta\ hs\quad\Longleftrightarrow\quad
&\lambda(t)=\lambda(s)=\lambda,\\
&gx_tH_\lambda=hx_sH_\lambda.
\end{aligned}
\tag{18}
$$

The last condition is equivalently $x_s^{-1}h^{-1}gx_t\in H_\lambda$.
For general finite records, require also $j(t)=j(s)$. Presentation independence was proved with (17); equality kernels give equivalence relations, and equivariance gives $E$-invariance.
The preceding converse shows that these are all finite and all minimum source relations.

## Target automorphisms and global relabeling {#ou-native-word-equality-relabeling}

An automorphism of a transitive left coset action $E/H$ is determined by the image of $H$. That image still has stabilizer $H$, so is $n^{-1}H$ for some $n\in N_E(H)$.
Its formula is

$$
\theta_n(gH)=gn^{-1}H.
\tag{19}
$$

Normalization gives well-definedness, and $\theta_n\theta_m=\theta_{nm}$, identifying the automorphism group with $N_E(H)/H$.
The six stabilizers are pairwise nonconjugate, so the six orbits of $Y_{336}$ cannot be exchanged, even when their sizes agree.

For $H_0$, the normalizer quotient is $E$.
For $H_2=\Delta I$, each projection of a normalizing pair must lie in $N_A(I)=V$: the involution has a conjugacy class of size three, so this is indeed its normalizer.
All of $V\times V$ centralizes the graph, giving $N_E(H_2)=V\times V$ and quotient $C_2^3$ by $\Delta I$.
For either $H_{3\pm}$, the projections lie in $N_A(C)=C$, and $C\times C$ centralizes the graph, giving quotient $C_3$.
For the graph of an automorphism $\psi$ of all of $A$, normalization by $(a,b)$ is equivalent to
$\operatorname{Ad}_a\psi=\psi\operatorname{Ad}_b$; since $Z(A)=1$, this is exactly $a=\psi(b)$.
The normalizer is the graph itself, so both corresponding quotients are trivial. Therefore

$$
\operatorname{Aut}_E(Y_{336})\cong E\times C_2^3\times C_3\times C_3.
$$

Once one conjugating coset is fixed, all other values in (15) differ by the corresponding normalizer quotient. Thus $|\mathcal D_t|$ is respectively $144,8,3,3,1,1$.

Two surjective minimum maps $\pi,\pi':P\to Y_{336}$ have equal kernels exactly when one global
$\theta\in\operatorname{Aut}_E(Y_{336})$ satisfies $\pi'=\theta\pi$.
For necessity define $\theta(\pi(p))=\pi'(p)$: equality of kernels gives well-definedness and injectivity, the surjections give surjectivity, and the two source identities give equivariance.
Conversely a bijection applied to outputs preserves their equality; surjectivity of $\pi$ also makes $\theta$ unique. In parameters this is exactly the existence of one
$n_\lambda\in N_E(H_\lambda)$ for each type, independent of $t$ within that type, such that

$$
\eta'_t=x_tn_{\lambda(t)}^{-1}H_{\lambda(t)}
\quad(t\in\mathcal T).
\tag{20}
$$

Only normalizer cosets matter. The identification is global for each type; independent relabelings on individual source orbits do not in general preserve the source kernel.
Equality of all parameters is stronger than equality of relations.
Every record on another minimum target is (17) followed by an $E$-isomorphism, and conversely; transporting the action along an arbitrary bijection permits arbitrary target labels.
More generally, equal kernels for any two surjective equivariant records give the unique source-commuting $E$-isomorphism by the same formula, with the converse following from injectivity.
The two native factors are never exchanged here.

## Source-commuting factors, maximal relations, and no greatest relation {#ou-native-word-equality-factors}

For any surjective equivariant maps $\pi:P\to Y$, $\psi:P\to Z$, whether or not they satisfy (4),

$$
\exists\beta:Y\to Z\text{ with }\beta\pi=\psi
\quad\Longleftrightarrow\quad R_\pi\subseteq R_\psi.
\tag{F1}
$$

The factor, if it exists, is unique, onto, and equivariant.
Necessity applies $\beta$ to equal $\pi$-values; sufficiency defines $\beta(\pi(p))=\psi(p)$.
Relation inclusion makes this well-defined, surjectivity of $\psi$ makes it onto, the two source identities give equivariance, and surjectivity of $\pi$ proves uniqueness.
A larger source relation thus receives a factor from the finer record, fixing the orientation.

For the general finite parameters (17), a factor to specified $\psi$ exists exactly when each target copy has a point $d_{\lambda,j}\in Z$ satisfying

$$
\begin{aligned}
H_\lambda&\subseteq\operatorname{Stab}_E(d_{\lambda,j}),\\
\psi(t)&=x_td_{\lambda(t),j(t)}\quad(t\in\mathcal T).
\end{aligned}
\tag{F2}
$$

Necessity takes $d_{\lambda,j}=\beta(\lambda,j,H_\lambda)$.
Conversely define $\beta(\lambda,j,gH_\lambda)=gd_{\lambda,j}$. Stabilizer containment is exactly well-definedness; the second equation gives the factor identity on representatives, and equivariance extends it to every ray.
If $\psi$ also satisfies (4), choose a representative assigned to that copy and compare its source and image stabilizers. The containment in the first line must then be equality.
The factor consequently restricts to an isomorphism on each target orbit.
This classifies source factors among admissible finite records and also applies to the older records below.

Each minimum relation is maximal: an admissible coarsening has at most three hundred thirty-six classes, and the lower bound forces exactly that many;
a proper coarsening of a finite partition merges at least two classes and reduces their number, so it must be the original relation.
The argument also covers an initially unrestricted target, because coarsening a finite partition already forces finiteness.
Conversely, a nonminimum record (17) has at least two copies of some type. Identify two copies by an equivariant isomorphism and keep the others.
The new map is still a bijection from each source orbit onto its image orbit, and is onto its new target; the criterion gives admissibility and faithfulness.
Surjectivity of the original source map ensures that different classes really merge, so this is a proper coarsening. Repetition gives a minimum coarsening.
Thus maximal finite relations are exactly minimum relations, with uniqueness requiring a separate argument.

Here are actual distinct minimum relations. Put $p=[z]$, $q=[2+z]$. Both commute with $u$, while

$$
ziz^{-1}=(-i+2j+2k)/3,\qquad
(2+z)i(2+z)^{-1}=(3i+6j-2k)/7
$$

exclude the normalizer, so both stabilizers are exactly $H_{3+}=\Delta C$.
The norm square class is invariant under $E$, since its factors have rational norm-one lifts and rescaling multiplies the norm by a rational square.
The norms are three and seven, and $7/3$ has odd exponent at three, so their source orbits differ.
Use these actual points as bases of their two orbits in (17), choosing a minimum map $\pi_0$ taking both to $H_{3+}$ in $X_{3+}$ and any permissible values elsewhere.
Changing representatives is legitimate by the same proof of (17). Let $n=(c,1)$, which normalizes $H_{3+}$ but does not belong to it;
change only the base value at $q$ to $nH_{3+}$, giving another minimum map $\pi_1$. Then

$$
\begin{aligned}
\pi_0(p)&=\pi_0(q),&\pi_1(p)&\ne\pi_1(q),\\
\pi_1(p)&=\pi_1(n^{-1}q),&\pi_0(p)&\ne\pi_0(n^{-1}q).
\end{aligned}
$$

All are actual rational source points, witnessing both noncontainments.
An admissible common coarsening would equal each relation by maximality, a contradiction.
There is no greatest admissible finite relation. By (F1), a universal coarsest finite record with source map fixed would receive factors from both, so its kernel would contain both, which is impossible.
These statements use the category (4); global faithfulness alone is a different condition.

## The actual nine- and twenty-four-state maps and native-word witnesses {#ou-rational-native-word-equality-comparison}

### The fixed mod-four heap map {#ou-native-word-equality-heap}

Use the [complete matrix construction in the set-record page](appendix-a-rational-equivariant-set-records.md#ou-set-record-heap-matrix), whose (23)--(25) have the same source, $A$, basis, and right-inverse convention as (1)--(3) here.
Explicitly, for $h=a+bi+cj+dk\ne0$, the pure-space conjugation matrix is

$$
C(h)=\frac1{\nu(h)}
\begin{pmatrix}
a^2+b^2-c^2-d^2&2(bc-ad)&2(bd+ac)\\
2(bc+ad)&a^2-b^2+c^2-d^2&2(cd-ab)\\
2(bd-ac)&2(cd+ab)&a^2-b^2-c^2+d^2
\end{pmatrix}.
\tag{21}
$$

The cited proof expands $(a+x)y(a-x)$ for the formula, uses norm preservation for orthogonality, and computes the determinant on the axis and its perpendicular plane to obtain $\det C(h)=1$, including pure and scalar cases.
It also proves $C(hg)=C(h)C(g)$ and $C(h^{-1})=C(h)^{\mathsf T}$.
A primitive rational pure unit $(B_0i+C_0j+D_0k)/m$ cannot have even $m$: its three-square norm equation modulo four would force all numerators even.
Applying this to the columns gives $C(h)\in\mathrm{SO}_3(\mathbb Z_{(2)})$ for every nonzero rational $h$, where $\mathbb Z_{(2)}$ is the ring of rationals with odd denominator.
Thus first cancel the rational entries, then reduce odd denominators by their inverses to form $c(h)=C(h)\bmod4$; an even displayed norm is never inverted modulo four.

Let $W$ be the reductions of the twenty-four proper signed permutation matrices, injective under reduction, and put

$$
B=\begin{pmatrix}1&2&2\\2&1&2\\2&2&1\end{pmatrix},\qquad
c(h)=B^{e(h)}f([h]),\quad e(h)\in\{0,1\},\ f([h])\in W.
\tag{22}
$$

The decomposition is unique on all inputs. The decisive steps of the cited full proof are these: each orthogonal-matrix column has one odd entry; three odd entries would force an orthogonal column to have even norm modulo two.
The odd rows are distinct, and column norms modulo eight make the two even entries both zero or both two modulo four. Columns of different types have dot product two, so all are of one type.
The zero type is already a signed permutation, and multiplication by $B$ removes the even entries of the other type.
Direct multiplication gives $B^2=I$, $\det B=1\bmod4$; $B$ commutes with signed permutations and lies outside $W$, proving existence, uniqueness, and multiplicativity of both factors.
Every nonzero rational rescaling leaves the matrix unchanged.
By (11), $f|_O:O\to W$ is an isomorphism. This is therefore the actual surjective group and heap map, with $W\cong S_4$, $f(A)=A_4\triangleleft W$, and

$$
\ker f=\{p:c(p)\in\{I,B\}\},\qquad
(a,b)w=f(a)wf(b)^{-1}.
$$

Identify $A$ with its injective image in $W$ below. The action is faithful already on $A$: evaluation at the identity gives $a=b$, and $Z(A)=1$ forces that common factor to be one.
The heap retained by $f$ is the original $[x,y,z]=xy^{-1}z$.

Nevertheless (4) fails. Take $p_0=[1+2i]$, $p_0'=[1+2j]$.
The $j,k$ block of (21) at $1+2i$ is $\left(\begin{smallmatrix}-3/5&-4/5\\4/5&-3/5\end{smallmatrix}\right)$, the identity modulo four, so $f(p_0)=I$.
The single original letter $X=(c,c)$, address $30030$, conjugates $p_0$ to $p_0'$, while $f(p_0')=f(c)If(c)^{-1}=I$.
The rays have the same scalar coordinate and different imaginary coordinates, so they differ. This is a single-letter versus empty-word witness at the original input $p_0$.

### The entire nine-state parameter family {#ou-native-word-equality-nine}

Let $\mathcal X$ be the four order-three subgroups of $A$, and take

$$
\begin{aligned}
Y_9&=\{*\}\sqcup(\{L\}\times\mathcal X)\sqcup(\{R\}\times\mathcal X),\\
(a,b)(L,D_0)&=(L,aD_0a^{-1}),\\
(a,b)(R,D_0)&=(R,bD_0b^{-1}),
\end{aligned}
\tag{23}
$$

with $*$ fixed. Each natural four-point action has kernel contained in the intersection of its distinct order-three stabilizers, hence trivial; together the two factor orbits give a faithful $E$-action.
The [complete nine-state map classification](appendix-a-rational-equivariant-set-records.md#ou-set-record-all-maps), on the same $\mathcal T$, is

$$
\begin{aligned}
\zeta_t\in\{*\}
&\cup\{(L,D_0):B_t\subseteq D_0\in\mathcal X\}\\
&\cup\{(R,D_0):C_t\subseteq D_0\in\mathcal X\},\qquad
\rho_\zeta(gt)=g\zeta_t.
\end{aligned}
\tag{24}
$$

The choices for $\zeta_t$ in (24) are exactly the $K_t$-fixed points, because a subgroup of $A$ fixes $D_0\in\mathcal X$ exactly when it is contained in $N_A(D_0)=D_0$.
The orbit-map argument gives well-definedness for every presentation and equivariance; conversely, every equivariant map has fixed representative values, hence belongs to this family.
At each point of the source orbit $A$, both stabilizer projections are $A$, forcing the value $*$. Choosing a nonfixed value maps the corresponding source orbit onto the entire four-point orbit of that value.
Thus an equivariant map in (24) is surjective if and only if the left and right four-point target orbits each contain at least one chosen $\zeta_t$.
In the comparisons of records and their factors below, the nine-state records are the maps in (24) that satisfy this surjectivity condition.
By the type classification proved here, a free type permits all nine values, either order-three type permits $*,(L,B_t),(R,C_t)$, and the order-two and full-$A$ types permit only $*$.

Every map (24) fails (4) on the same original orbit: $[1],[i]\in A$ both map to $*$.
A literal witness executes $(c,c)$ first and $([v],[u^{-1}])$ second. Both letters use positive-scalar trigrams, with $u^{-1}=(1-i-j-k)/2$.
The chronological left factor is $vu=i$ and the right factor is $u^{-1}u=1$, so this two-letter word sends $[1]$ to $[i]$, while the empty word leaves $[1]$.
These are different rays with the same value for every nine-state record.
Orbit injectivity makes every admissible $\pi$ separate both source pairs just exhibited. Thus
$R_{\rho_\zeta}\nsubseteq R_\pi$ and $R_f\nsubseteq R_\pi$ for every admissible record.
By (F1), neither old record has a source-commuting factor to any admissible record. The reverse directions require separate proofs.

## Exact factors from the new records to the old ones {#ou-native-word-equality-old-factors}

For a general finite record (17), the necessary and sufficient conditions for a factor to $\rho_\zeta$ or $f$ are (F2) with $Z=Y_9,W$ and $\psi=\rho_\zeta,f$, respectively.
Every datum is an actual source value or an explicitly specified finite action, so this also completely handles records larger than the minimum.

For minimum records, a factor to a specified nine-state map exists exactly when six points $d_\lambda$ satisfy

$$
\begin{array}{c|c}
\lambda&\text{permitted }d_\lambda\\ \hline
0&Y_9\\
2,A+,A-&\{*\}\\
3+,3-&\{*,(L,C),(R,C)\}
\end{array}
\qquad
\zeta_t=x_td_{\lambda(t)}\quad(t\in\mathcal T).
\tag{25}
$$

The table is exactly $Y_9^{H_\lambda}$ by the projections in (5), so this is the necessary and sufficient specialization of (F2).
Since $H_\lambda$ fixes $d_\lambda$, it does not depend on a representative of $x_tH_\lambda$; surjectivity of the specified old map makes the factor onto.
Explicitly, all source orbits within each order-three type must have one common target-orbit tag among $*,L,R$. A tag $L$ or $R$ then forces the subgroup value through $B_t$ or $C_t$.
Free orbits must likewise share one tag. Write $x_t=(a_t,b_t)$. For tag $L$, the subgroups
$a_t^{-1}D_ta_t$ obtained from $\zeta_t=(L,D_t)$ must be one constant member of $\mathcal X$; for tag $R$, use $b_t^{-1}D_tb_t$; for the star tag all values must be $*$.
The other three types are automatically star. The nonstar assignments must still supply both sides for a surjective nine-state map.
These are all tag and alignment conditions for the two specified source maps.

Every minimum map has compatible nine-state factors: in (25) choose $d_0=(L,C)$, $d_{3+}=(R,C)$, and all other $d_\lambda=*$.
This defines a surjective equivariant $\beta$, so $\beta\pi$ is an actual member of (24), strictly coarsening the new relation; the two-letter witness at $[1]$ excludes reverse inclusion.

The two fixed examples have a different answer. On the two distinct source orbits based at $p=[z]$, $q=[2+z]$, define

$$
\begin{array}{c|cc}
&apb^{-1}&aqb^{-1}\\ \hline
\rho_+&(L,aCa^{-1})&(R,bCb^{-1})\\
\rho_-&(R,bCb^{-1})&(L,aCa^{-1}),
\end{array}
\qquad
\rho_\pm=*\text{ on all other source orbits}.
\tag{26}
$$

The base stabilizers $\Delta C$ fix the specified values, so (24) gives well-definedness, equivariance, and surjectivity. These are [the original two maps](appendix-a-rational-equivariant-set-records.md#ou-set-record-attainment).
Both source orbits have type $3+$, so any minimum record sends them into the same transitive orbit $X_{3+}$.
An equivariant map from this orbit to $Y_9$ has only one target orbit as image, whereas each row of (26) has different tags. Thus (25) fails for every minimum parameter family.
Together with the old-to-new noninclusion and (F1), both fixed examples are incomparable with every minimum relation.

There is also uniform incomparability with the fixed twenty-four-state map. One direction was proved above; for the other use

$$
p_0=[1+2i],\qquad q_0=p_0s=[-1+3i].
\tag{27}
$$

Both commute with $[i]$, and their $j$ images are $(-3j+4k)/5$ and $(-4j-3k)/5$, so neither normalizes $A$.
The subgroup argument makes both stabilizers exactly $H_2=\Delta I$.
We have $f(p_0)=I$, whereas $f(q_0)=f(s)\notin A$; their source orbits also differ by norm square classes five and ten.
The two $E$-orbits in $W$ are $A$ and its odd coset: both factors lie in $A$, and left multiplication is transitive within either coset.
A minimum $\pi$ sends both points in (27) into its unique $X_2$. By transitivity choose $g\in E$ with $g\pi(p_0)=\pi(q_0)$.
Then $gp_0\ R_\pi\ q_0$, but $f(gp_0)\in A$ and $f(q_0)\notin A$, an actual source pair in
$R_\pi\setminus R_f$. Using these points as parameter bases, one may take $g=x_{q_0}x_{p_0}^{-1}$.
Every such $g$ is an unchanged positive native word, so the proof works for all minimum alignment parameters.
This excludes a source-commuting factor from a minimum record to $f$; the obstruction is in the actual source assignments, not the absence of abstract equivariant maps between targets.

The old nine- and twenty-four-state relations themselves remain incomparable.
Each $w\in W$ has stabilizer $\{(wbw^{-1},b):b\in A\}$, whose two projections are all of $A$ because $A\triangleleft W$.
Its only fixed point in $Y_9$ is $*$, so every $E$-map $W\to Y_9$ is constant there; conversely that constant is equivariant.
There is no $E$-map $Y_9\to W$, since $*$ would need an $E$-fixed image, while a nonidentity pure left translation fixes no $w$.
A source-commuting factor must be onto, excluding both directions for every surjective map in (24). Comparing the cardinalities nine and twenty-four is not a substitute for this source-relation argument.

## Common refinements on the actual joint image {#ou-native-word-equality-refinements}

Let $\pi:P\to Y$ be any admissible finite record, and let $\psi_1,\ldots,\psi_r$ be surjective equivariant maps from the same source to finite nonempty $E$-sets, with or without (4). Define

$$
\begin{aligned}
Z&=\{(\pi(p),\psi_1(p),\ldots,\psi_r(p)):p\in P\},\\
\xi(p)&=(\pi(p),\psi_1(p),\ldots,\psi_r(p)).
\end{aligned}
\tag{28}
$$

Equivariance makes this image stable under the coordinatewise action. It is finite and nonempty, and $\xi$ is onto by definition.
If two word outputs at one input have equal $\xi$-values, they have equal $\pi$-values, so (4) forces equality of the original outputs; the converse is immediate.
It is therefore admissible and faithful by the stabilizer criterion, with exact relation $R_\xi=R_\pi\cap R_{\psi_1}\cap\cdots\cap R_{\psi_r}$.
Each projection is a surjective source-commuting equivariant factor.
Conversely, if any surjective equivariant map determines each coordinate, those coordinates uniquely define a map from its image to $Z$:
equal source records give equal coordinates, proving well-definedness; source surjectivity gives uniqueness and surjectivity, and coordinate equivariance gives equivariance.
This is the common-refinement universal property. In particular the intersection of two admissible finite relations is an admissible finite common refinement.
The target is the actual image; it has not been asserted to be the whole Cartesian product.

Taking $\psi_1=\rho_\zeta$, $\psi_2=f$ gives a finite record retaining both old maps and (4).
The joint old record alone is always insufficient: $p_0,p_0'$ both have type $2$, so every map (24) sends them to $*$ and $f$ sends both to $I$.
Their pair thus still identifies the different outputs of the original letter $(c,c)$ and the empty word at $p_0$.
This actual source witness applies to every nine-state parameter family.

## Domains, prior results, and proof dependencies {#ou-native-word-equality-boundaries}

Equations (10)--(18) cover all nonzero rational rays.
A pure quaternion still has nonzero norm and the same inverse formula; no step presumes a nonzero scalar or any particular imaginary coordinate.
Clearing denominators only specifies representatives, without restricting inputs. Every nonzero rational scalar cancels in conjugation and (21), including negative scalars.
A ray has a rational norm-one representative exactly when its norm is a rational square: divide by a rational square root for sufficiency, and compare $h=\lambda q$ and take norms for necessity.
That restriction has not been imposed. The witnesses of norms two, three, five, six, seven, ten, and thirty, the pure witnesses, and the four axial rays all remain.
Zero alone is excluded because it has no inverse.

The new result uses no limiting passage. The representative family is countable, with finite $E$-orbits; selecting a permissible finite coset at each representative defines a function, not a completion or limiting extension.
The supply of infinitely many orbits is proved by exact algebra too. Records carry no topology, continuity, or numerical-fidelity premise.

The [complete nine-state proof](appendix-a-rational-equivariant-set-records.md#ou-set-record-minimum) still establishes minimum nine for globally faithful surjective equivariant set records; it did not require (4).
The [greatest heap-kernel theorem](appendix-a-rational-minimum-kernel-uniqueness.md#ou-minimum-kernel-statement) instead proves, for every abstract normal $L\triangleleft P$, including infinite-index subgroups,
that native faithfulness is equivalent to $L\cap A=1$, equivalently $L\subseteq L_*:=\ker f$.
A surjective heap map anchored at the image of $1$ is a group homomorphism, with relation $p^{-1}q\in L$;
in that category $R_f$ is greatest, every faithful record has the unique source-commuting heap factor to $W$, finite size is $24[L_*:L]$, and equality at twenty-four means $L=L_*$.
The complete anchoring, converse, fiber, and equality arguments are in [the set-record page's heap-factor section](appendix-a-rational-equivariant-set-records.md#ou-set-record-heap-factors), with exactly the same $P,A,E$.
The new classification here does not use that normal-kernel theorem. Properties of the actual $f$ needed here follow from (21)--(22) and the precisely matched construction proof.

The twelve-class faithful heap task and forty-eight-class all-frame task on signed norm-one $G$, and the twenty-four-class heap,
one-hundred-ninety-two-class exact $M$ extension, and six-class exact $R$ extension on full $P$, keep their respective carriers and information requirements.
The thirty-six-class operator projection and the signed operator group of order two hundred eighty-eight are also distinct from the state minimum here.
Condition (4) retains orbit distinctions at each fixed input, not free word history: a letter cube already equals the empty transformation.
Original addresses, integer guards, height promises, complete comparisons, clocks, sign resolution, and ordered real sewing retain their [existing conditions](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-limits).
Twelve complete references count numerical settings, not twelve state values.
The proved RH and Dirichlet GRH retain their evidenced arithmetic and axiom scopes and are unused in this finite-action proof.
Heap and other Omega laws remain additional mathematical hypotheses when imposed. This supplies no physical measurement, acquisition, arithmetic-to-physics, or completed-unification conclusion.

## Mathematical sources {#ou-native-word-equality-sources}

Milne, J. S. 2025. *Group Theory*, version 4.01, Chapter 4, printed pp. 57--61, [author's text](https://www.jmilne.org/math/CourseNotes/GT.pdf).
Definition 4.1 uses left actions; Lemma 4.4, Proposition 4.7, and Corollary 4.8 give stabilizer conjugation, orbit presentation, and size; Proposition 4.9 and Lemma 4.10 give the core criterion.
Here $E$ is concrete and finite, while $P$ may be infinite; the orbit arguments used are written out. This standard framework supplies neither the six rational types nor the number three hundred thirty-six.

[Native-Equivariant Set Records of Rational Quaternion Rays](appendix-a-rational-equivariant-set-records.md#ou-rational-equivariant-set-records), English,
[the native group](appendix-a-rational-equivariant-set-records.md#ou-set-record-native), [all maps](appendix-a-rational-equivariant-set-records.md#ou-set-record-all-maps),
[rational attainment](appendix-a-rational-equivariant-set-records.md#ou-set-record-attainment), and [the matrix construction](appendix-a-rational-equivariant-set-records.md#ou-set-record-heap-matrix).
Its full nonzero rational carrier, letters, and chronological order match this page; (23)--(26) restate and verify the actual old maps and examples.

[The Coarsest Native-Faithful Heap Quotient of Rational Quaternion Rays](appendix-a-rational-projective-heap-quotients.md#ou-rational-projective-heap-quotients), English,
(1)--(20), for the complete carrier, dictionary, octahedral subgroup, and mod-four construction, and
[The Greatest Native-Faithful Kernel](appendix-a-rational-minimum-kernel-uniqueness.md#ou-minimum-kernel-statement), (U3)--(U5) and the complete proof.
The latter's normal subgroups, signed pullback, local steps, and return to all rays are used only for the scoped heap statements above, not for the new stabilizer classification or failure of greatestness.

[Rational Observer Frames and a Common Heap Quotient](appendix-a-rational-observer-frames.md#ou-rational-observer-frames), English,
especially the native conventions (C79.8)--(C79.10), (C79.29)--(C79.39), and [readout boundaries](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-limits).
Its signed-state, operator, readout, and Mother-Law tasks keep their own hypotheses.
These are manual written algebraic arguments; this page adds no numerical experiment, Lean declaration, or kernel verification.
