# Native-Equivariant Set Records of Rational Quaternion Rays {#ou-rational-equivariant-set-records}

`ARGUED` Suppose the record map is surjective and equivariant under every native quaternion update, and the native transformation group acts faithfully on the whole target.
How many values are needed if the record need not preserve heap composition?
On all nonzero rational Hamilton rays, the exact answer is nine: one fixed point and two four-point orbits, detecting the left and right native factors separately.
We classify every map attaining this bound and its equality relation on the original source, and prove that there is no greatest finite faithful set relation.
Without faithfulness, sending every ray to a single fixed point gives an equivariant surjection onto a singleton.
With faithfulness required, the information a record must retain depends on whether it must also preserve ternary composition.

The [record selector in the Frames page](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-decision) distinguishes the tasks.
This page gives the complete set-category proof; the [Heap page](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-minimum) retains the coarsest faithful twenty-four-state heap quotient,
and the [greatest-kernel page](appendix-a-rational-minimum-kernel-uniqueness.md#ou-minimum-kernel-statement) retains the complete proof for arbitrary normal kernels.
The nine-state source relations are incomparable with that actual heap relation, with no source-commuting factor in either direction.

Faithfulness here compares words as transformations on all inputs. If a record must also retain exactly whether two word outputs agree at each fixed ray,
use [records preserving native word equality at each input](appendix-a-rational-native-word-equality.md#ou-rational-native-word-equality-result), whose exact minimum is three hundred thirty-six.
The [actual nine- and twenty-four-state comparisons](appendix-a-rational-native-word-equality.md#ou-rational-native-word-equality-comparison) give original-word witnesses and the complete source-commuting factor criteria.

## Source, record category, and the nine-state result {#ou-set-record-statement}

Let

$$
D=(-1,-1)_{\mathbb Q},\qquad i^2=j^2=k^2=-1,\quad ij=k=-ji,
\qquad P=D^\times/\mathbb Q^\times.
\tag{1}
$$

For $h=a+bi+cj+dk$, write $\bar h=a-bi-cj-dk$ and $\nu(h)=a^2+b^2+c^2+d^2$.
Quaternion conjugation reverses products, so $\nu(hg)=\nu(h)\nu(g)$; positivity gives $h^{-1}=\bar h/\nu(h)$ for $h\ne0$.
Brackets $[h]$ denote rational rays, allowing every nonzero rational scalar, including negative scalars. Put

$$
u_\sigma=\frac{1+\sigma_1i+\sigma_2j+\sigma_3k}{2}
\quad(\sigma\in\{1,-1\}^3),\qquad
A=\{[1],[i],[j],[k]\}\ \cup\ \{[u_\sigma]:\sigma\in\{1,-1\}^3\}.
\tag{2}
$$

The next section proves that $A$ is the projective Hurwitz group $A_4$. Throughout, the two factors of

$$
E=A\times A,\qquad (a,b)\cdot p=apb^{-1}
\tag{3}
$$

are fixed and ordered. Associativity and cancellation make this a left action on the actual group $P$.
Here $E$ denotes the entire product, in contrast to the local Klein-four notation $E$ in the Frames and Heap pages.

A **finite faithful record** is a finite nonempty $E$-set $Y$ with a surjective map $\pi:P\to Y$ satisfying
$\pi(gp)=g\pi(p)$ for every $g\in E,p\in P$, such that the action of $E$ on all of $Y$ is faithful.
Its source relation is $R_\pi=\{(p,q):\pi(p)=\pi(q)\}$.
Faithfulness means that only the identity of $E$ acts identically on all of $Y$.
Conversely, every $E$-invariant equivalence relation with finitely many classes gives the canonical surjective map $P\to P/R$; this is a faithful record exactly when the quotient action is faithful.
No heap operation, transitivity, topology, continuity, or numerical fidelity is required of the target or source map.

Let $X$ be the set of the four subgroups of order three in $A$, with natural conjugation action $a\cdot C=aCa^{-1}$. Define

$$
Y_9=\{*\}\ \sqcup\ (\{L\}\times X)\ \sqcup\ (\{R\}\times X),
\tag{4}
$$

with $*$ fixed and the other two orbits acted on by

$$
(a,b)(L,C)=(L,aCa^{-1}),\qquad
(a,b)(R,C)=(R,bCb^{-1}).
\tag{5}
$$

**Exact result.** For the full source and unchanged native action (1)--(3), the written argument establishes the following.

1. Every finite faithful record has at least nine values, and the original $P$ admits a surjective equivariant map onto $Y_9$.
2. Every target attaining the minimum is $E$-isomorphic to $Y_9$, with $\operatorname{Aut}_E(Y_9)=1$. Thus that isomorphism is unique with the ordered native factors fixed.
3. All minimum maps and their source relations are parametrized by (15)--(19): choose one explicitly permitted value for each actual double coset $ApA$.
   The map is surjective exactly when at least one source orbit is assigned to each four-point target orbit, as in (20).
   Two families satisfying this condition give the same source relation if and only if they agree at every parameter.
4. Distinct minimum source relations are incomparable, and no faithful equivariant equivalence relation contains two distinct ones.
   Consequently there is no greatest finite faithful set relation, and no coarsest record receiving the unique factor from every record with its map from $P$ fixed.
5. Let $f:P\twoheadrightarrow W\cong S_4$ be the actual heap record specified in (23)--(25), with source relation $R_*$.
   Its twenty-four-state minimum and greatest-relation property in the heap category remain valid.
   Every minimum set relation $R_\pi$ is incomparable with $R_*$: neither a map $Y_9\to W$ satisfying $\beta\pi=f$ nor a map $W\to Y_9$ satisfying $\gamma f=\pi$ exists.
   More strongly, there is no $E$-map $Y_9\to W$, and the only $E$-map $W\to Y_9$ is constant at $*$.

The proof first classifies small actions, uses the stabilizer of the source point $[1]$ to exclude eight states, and attains nine on actual rational orbits.
The standard orbit, stabilizer, and core framework is in Milne, Chapter 4, printed pp. 57--61; all small-orbit, orbit-map, and factor arguments needed here are given below.
The heap comparison uses [the greatest-kernel result (U3)--(U5)](appendix-a-rational-minimum-kernel-uniqueness.md#ou-minimum-kernel-statement) precisely within its normal-kernel scope.

## The native group and its four-point actions {#ou-set-record-native}

Set $u=u_{+++}$, $v=u_{++-}$, and $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$. Hamilton multiplication gives

$$
u^3=v^3=-1,\quad uv=j,\quad vu=i,\quad
uiu^{-1}=j,\quad uju^{-1}=k,\quad uku^{-1}=i.
\tag{6}
$$

It follows that $H=Q_8\sqcup Q_8u\sqcup Q_8u^2$ is a group of order twenty-four, consisting of the eight axial units and the sixteen half-units $(\pm1\pm i\pm j\pm k)/2$.
Its quotient by scalar signs is exactly the twelve-element set in (2), and

$$
V=\{[1],[i],[j],[k]\}\cong C_2^2,\qquad
A=V\rtimes\langle[u]\rangle,
\tag{7}
$$

where conjugation by $[u]$ cycles the three nonidentity elements of $V$. Write $V_1=V\times1$, $V_2=1\times V$.

Conjugation on pure quaternions identifies $A$ with the proper signed coordinate permutations whose underlying axis permutation is cyclic.
They act faithfully on the four unoriented body diagonals represented by

$$
(1,1,1),\ (1,-1,-1),\ (-1,1,-1),\ (-1,-1,1).
$$

Indeed, a rotation fixing all four lines sends each displayed vector to a sign times itself; their pairwise inner products are $-1$, so all signs agree.
The vectors span the pure space, and determinant one excludes the common negative sign. The action is therefore faithful, with image of order twelve.
Equivalently, label the four points by $V$ in (7): $V$ acts regularly by translations, and the order-three complement cycles the three nonzero translations.
These are the usual even permutations on four points, giving the natural $A_4$ action.

Every nonidentity element of $A$ has order two or three: the three axial rays have order two, and each trigram ray has order three.
The point stabilizers of the natural action have order three; conversely, each order-three subgroup fixes exactly one point, so these are all four such subgroups.
They are conjugate. Write $N_A(C)=\{a\in A:aCa^{-1}=C\}$ for the normalizer. Then

$$
N_A(C)=C\quad(C\in X).
\tag{8}
$$

A normalizer preserves the unique point fixed by $C$, so belongs to that point stabilizer $C$.
Consequently conjugation on $X$ is the same natural four-point action, with stabilizer $C$ at the point $C$.

We also need the subgroup orders and normal subgroups.
A nontrivial normal subgroup containing an involution contains all three involutions by (7), hence contains $V$; since $A/V$ has prime order three, it is $V$ or $A$.
If it contains an element $x$ of order three, conjugation by $x$ cycles the three nonidentity elements of $V$. For nonidentity $t\in V$, the commutator $xtx^{-1}t^{-1}$ is a nonidentity element of $V$ in that normal subgroup.
The subgroup then contains $V$ and $x$, so is all of $A$. Thus

$$
\{N:N\triangleleft A\}=\{1,V,A\}.
\tag{9}
$$

By Lagrange's theorem, a proper subgroup has order $1,2,3,4$, or $6$.
Order six would give an index-two normal subgroup, excluded by (9). An order-four subgroup has its nonidentity elements among the three involutions, so equals $V$.
Hence the complete list of possible proper subgroup orders is $1,2,3,4$.
Also $Z(A)=1$: commuting with all of $V$ in (7) forces cyclic exponent zero, and commuting with $[u]$ then forces translation zero.

The literal native letters are the pairs $([u_\sigma],[u_\tau])$ in (3), and they generate all of $E$.
Taking two letter pairs with the same right factor supplies $(ll'^{-1},1)$; inverses of positive-scalar trigrams are again positive-scalar trigrams.
The choices $(l,l')=(v,u^{-1}),(u,v^{-1}),(u,u^{-1})$ give the pure left factors $[i],[j],[u^2]$, which generate $A$ by (7).
Fixing the left factor instead gives every pure right factor.
The pure numerator of each trigram squares to $-3$, so $u_\sigma^2=u_\sigma-1$ and $u_\sigma^3=-1$.
Each bilateral letter has cube the identity and inverse its positive square; every element generated above is therefore a finite positive native word.

The action (3) is faithful on $P$. A pair acting identically has $a=b$ by evaluation at $[1]$.
Conjugation by a unit representative of $b$ fixes the rays of $1+i,1+j$; preservation of scalar part forces both projective multipliers to be one, so it commutes with $i,j$.
Commutation with $i$ removes its $j,k$ coordinates, and commutation with $j$ removes its $i$ coordinate. It is scalar, so $a=b=1$.
Thus the actual native group is exactly $A_4\times A_4$, of order one hundred forty-four.
The eight positive-scalar trigrams are distinct in $A$, since their common scalar part $1/2$ excludes equality with opposite sign; all sixty-four letters are therefore distinct.

In the six-prime encoding, divisibility by $2,3,5$ gives the positive left signs, and divisibility by $7,11,13$ gives the positive right signs, in order. The right factor remains inverted.
Chronological execution from letter one through letter $m$ gives

$$
L_W=u_{\sigma_m}\cdots u_{\sigma_1},\qquad
R_W=u_{\tau_m}\cdots u_{\tau_1},\qquad
H_W([h])=[L_WhR_W^{-1}].
\tag{10}
$$

The empty word has factors $1,1$. Equality of transformations on $P$ is exactly equality of the two classes in $A$; on signed unit lifts this is

$$
L_{W'}=\epsilon L_W,\qquad R_{W'}=\delta R_W,
\qquad \epsilon,\delta\in\{1,-1\}\text{ independently}.
\tag{11}
$$

Every faithful $E$-set retains this same transformation-equality criterion. Passing to a record changes no letter, sign, or word convention.

## Small orbits and the nine-state lower bound {#ou-set-record-minimum}

For an orbit $E/H$, the action kernel is its core $\bigcap_{g\in E}gHg^{-1}$.
A normal subgroup $N\triangleleft E$ acts trivially on this orbit if and only if $N\subseteq H$: normality makes containment in $H$ equivalent to containment in every conjugate.
This is the core criterion used below.

**Small-orbit lemma.** If $E$ acts transitively on at most nine points and $V_1$ acts nontrivially,
the orbit is isomorphic to $E/(C\times A)$, where $C$ in the first factor has order three or two. Its size is respectively four or six, and the entire second factor acts trivially.
The corresponding assertion holds with the factors exchanged.

Let $H$ be a point stabilizer. Orbit--stabilizer gives $|H|=144/|E/H|\ge16$.
Put $B=\operatorname{pr}_1H$, $C'=\operatorname{pr}_2H$, and identify

$$
N_1=\{a:(a,1)\in H\}\triangleleft B,\qquad
N_2=\{b:(1,b)\in H\}\triangleleft C'.
$$

The kernels of the two projection homomorphisms give

$$
|H|=|B|\,|N_2|=|C'|\,|N_1|.
\tag{12}
$$

If both projections are proper, their orders are at most four, so $16\le|H|\le|B||C'|\le16$.
Equality forces $B=C'=V$ and $H=V\times V$, making $V_1$ act trivially, contrary to the premise.
If $B=A$, then $N_1\triangleleft A$. Nontrivial action of $V_1$ gives $V\not\subseteq N_1$ by the core criterion, so (9) forces $N_1=1$.
But (12) gives $|H|=|C'|\le12$, again a contradiction. Consequently $B$ is proper and $C'=A$.

Now $|H|=12|N_1|$, and $N_1$ cannot be $V$, so its order is $1,2$, or $3$.
Order one gives an excluded twelve-point orbit.
At order three, the proper subgroup $B$ containing it must equal it; $H\subseteq B\times A$ has that product's full order, so $H=N_1\times A$.
At order two, $B$ has order two or four. The latter would give $|N_2|=24/4=6$ in (12), although $N_2\triangleleft A$, contradicting (9).
Thus again $B=N_1$ and $H=N_1\times A$. This proves both possibilities, and exchanging the projections proves the other assertion.

A faithful action must have an orbit on which $V_1$ acts nontrivially and an orbit on which $V_2$ acts nontrivially.
If the total size is at most nine, the lemma makes these different orbits, each of size four or six; the total size forces both to have size four.
At most one further point remains, and it must be fixed. All order-three subgroups in each factor are conjugate, so the four-point orbits are the two natural factor actions.
Conversely their union is faithful, since each natural $A$ action is faithful and detects its own factor. Hence

$$
\begin{gathered}
\text{Every faithful }E\text{-set of size at most nine has size eight or nine,}\\
\text{and consists of the two natural four-point factor orbits}\\
\text{and respectively zero or one fixed point.}
\end{gathered}
\tag{13}
$$

The original source excludes size eight: the stabilizer of $[1]$ is $\Delta A=\{(a,a):a\in A\}$.
Equivariance requires $\pi([1])$ to be fixed by this subgroup, but it acts transitively and nontrivially on each four-point factor orbit, leaving no fixed point there.
Thus an eight-point faithful target admits no equivariant map from $P$, let alone a surjection.
Every finite faithful record has at least nine values. At nine, (13) gives exactly (4)--(5), and every equivariant map has $\pi([1])=*$.

For target automorphisms, the two four-point orbits have action kernels $1\times A$ and $A\times1$, so an $E$-isomorphism cannot exchange them. The fixed point is unique.
Within a four-point orbit, an equivariant automorphism must send $C$ to a point fixed by $C$.
By (8), an order-three subgroup normalized by $C$ must contain $C$ and hence equal it. This fixes that point, and transitivity fixes the whole orbit. Therefore

$$
\operatorname{Aut}_E(Y_9)=1.
\tag{14}
$$

Two $E$-isomorphisms to $Y_9$ differ by such an automorphism and thus coincide.
We next specify all source maps, then attain nine values on the actual rational source to complete the existence assertion.

## All minimum maps and source relations {#ou-set-record-all-maps}

Every ray has a unique primitive integer coordinate tuple whose first nonzero coordinate is positive: clear denominators, divide by the positive greatest common divisor, and choose that sign.
Order the tuples first by $|a|+|b|+|c|+|d|$, then lexicographically. Each height has finitely many tuples, so this is a well-order.
The $E$-orbits are exactly the double cosets $ApA$. Let $\mathcal T$ contain the least ray in each double coset, specifying one representative for every orbit on the full source.
There are countably infinitely many: $P$ is countable, the rays $[1+ti]$ for $t\in\mathbb Q$ are distinct, and each $E$-orbit has at most one hundred forty-four points.

For each $t\in\mathcal T$, define the actual subgroups

$$
C_t=A\cap t^{-1}At,\qquad
B_t=A\cap tAt^{-1}=tC_tt^{-1}.
\tag{15}
$$

The exact stabilizer is

$$
K_t=\operatorname{Stab}_E(t)
 =\{(tct^{-1},c):c\in C_t\}.
\tag{16}
$$

Indeed, $atb^{-1}=t$ in $P$ is equivalent to $a=tbt^{-1}$ with $a,b\in A$.
Its two projections are exactly $B_t,C_t$, and the orbit is $E/K_t$, of size $144/|C_t|$.
The permitted values at this representative form

$$
\mathcal D_t=\{*\}
\ \cup\ \{(L,C):C\in X,\ B_t\subseteq C\}
\ \cup\ \{(R,C):C\in X,\ C_t\subseteq C\}.
\tag{17}
$$

By (5), (8), and the exact projections, these are precisely the points of $Y_9$ fixed by $K_t$.
If $C_t=1$, both projections are trivial and all nine values are allowed.
If $|C_t|=3$, the choices are exactly $*,(L,B_t),(R,C_t)$.
If $|C_t|$ is $2,4$, or $12$, only $*$ is allowed.
The subgroup-order argument after (9) exhausts every actual $C_t$. These cases are conditional on (15), without asserting that every conditional orbit type occurs rationally.

There is also a completely rational membership test. Let $\mathcal U=\{1,i,j,k\}\cup\{u_\sigma\}$ be the twelve unit representatives in (2).
If $t=[h]$, then

$$
C_t=\left\{[\beta]:\beta\in\mathcal U,\quad
\frac{h\beta\bar h}{\nu(h)}=\epsilon\alpha
\text{ for some }\alpha\in\mathcal U,\ \epsilon\in\{1,-1\}\right\}.
\tag{18}
$$

The equality is in four rational coordinates. Conjugation preserves the unit norm of $\beta$; a rational proportionality to a unit-norm $\alpha$ must have multiplier whose square is one.
This proves both directions of the test. Once $C_t$ is known, its conjugates $[h\beta h^{-1}]$ give $B_t$.
The criterion admits every nonzero rational $h$ and is invariant under nonzero rational scaling; it is not a bounded sample offered as an all-input proof.

Choose independently $\eta_t\in\mathcal D_t$ for every $t$, forming $\eta=(\eta_t)_{t\in\mathcal T}$. Define on every ray

$$
\pi_\eta(atb^{-1})=(a,b)\eta_t
\qquad(a,b\in A,\ t\in\mathcal T).
\tag{19}
$$

Every ray has such a presentation, with unique $t$.
If $gt=g't$, then $g'^{-1}g\in K_t$. Since $K_t$ fixes $\eta_t$, we have $g\eta_t=g'\eta_t$, proving well-definedness for all presentations.
For every $e\in E$, $\pi_\eta(e(gt))=eg\eta_t=e\pi_\eta(gt)$, proving all-input equivariance.
Conversely, any equivariant map $\pi:P\to Y_9$ has $\eta_t=\pi(t)$ fixed by $K_t$, hence in (17), and equivariance forces (19).
Thus each source orbit's permitted parameter is necessary and sufficient; the index set, permitted values, and output at every ray are specified.

A source orbit assigned a point of a four-point target orbit maps onto that whole orbit by transitivity; an orbit assigned $*$ has image $\{*\}$.
The source orbit $A=E[1]$ has both stabilizer projections equal to $A$, so (17) forces it to $*$, whatever its canonical representative is.
Consequently

$$
\begin{aligned}
\pi_\eta\text{ is surjective}\quad\Longleftrightarrow\quad
&\{t:\eta_t\in\{L\}\times X\}\ne\varnothing,\\
&\{t:\eta_t\in\{R\}\times X\}\ne\varnothing.
\end{aligned}
\tag{20}
$$

Every family satisfying (20) gives a minimum faithful record: faithfulness is the already proved property of the full target action (5).
An empty assignment on either side fails surjectivity and is not a record in the defined category.

The source relation can be written for each pair. Let $p=atb^{-1}$ and $q=a's(b')^{-1}$ use their unique orbit representatives.
They are equivalent if both chosen values are $*$.
If $\eta_t=(L,C)$ and $\eta_s=(L,D)$, they are equivalent exactly when $aCa^{-1}=a'D(a')^{-1}$.
If $\eta_t=(R,C)$ and $\eta_s=(R,D)$, they are equivalent exactly when $bCb^{-1}=b'D(b')^{-1}$.
In all other cases they are inequivalent. Well-definedness of (19) makes every test independent of the presentations; they are equivalence relations as equality kernels, and $E$-invariant by equivariance.

For the converse classification of source relations, suppose surjective equivariant maps $\pi,\pi':P\to Y_9$ have the same equality kernel. Define

$$
\theta(\pi(p))=\pi'(p).
$$

Equality of kernels gives well-definedness and injectivity, surjectivity gives surjectivity, and the two source equivariance identities make $\theta$ equivariant.
Equation (14) forces $\theta=1$, hence $\pi=\pi'$ and all representative values $\eta_t$ agree.
Conversely, equal parameters immediately give the same map and source relation by (19).

For a minimum record $\pi:P\twoheadrightarrow Y$ on any target, its unique $E$-isomorphism $Y\to Y_9$ converts it to exactly one family above.
Conversely, follow any family satisfying (20) by any bijection $\lambda:Y_9\to Y$, and give $Y$ the transported action
$g\mapsto\lambda\rho_9(g)\lambda^{-1}$, where $\rho_9$ denotes (5). This gives a minimum record.
Two such records have the same source relation if and only if the unique $E$-isomorphism between their targets carries one source map to the other.
Necessity is the equality-kernel construction just given; sufficiency follows from injectivity of the target isomorphism.
Relabeling the target preserves the source relation. Exchanging the four-point orbits is not an $E$-automorphism with the native factors fixed.

## Rational attainment and distinct relations {#ou-set-record-attainment}

Take the two actual rays

$$
z=i+j+k,\qquad p_1=[z],\qquad p_2=[2+z],\qquad
C_0=\langle[u]\rangle\in X.
\tag{21}
$$

Both representatives commute with $u=(1+z)/2$, so $C_0\subseteq C_{p_1},C_{p_2}$, with (15) used at these actual base points.
Neither normalizes $A$, since direct multiplication gives

$$
ziz^{-1}=\frac{-i+2j+2k}{3},\qquad
(2+z)i(2+z)^{-1}=\frac{3i+6j-2k}{7}.
\tag{22}
$$

Neither image is axial. A normalizer of $A$ would permute its three involutions $[i],[j],[k]$, contradicting (22).
By the subgroup-order list, a subgroup of $A$ containing $C_0$ is $C_0$ or $A$, so $C_{p_1}=C_{p_2}=C_0$.
Conjugation fixes $C_0$ pointwise here; both left projections also equal $C_0$, and both source stabilizers are $\Delta C_0$.

The source orbits $\mathcal O_1=Ep_1$, $\mathcal O_2=Ep_2$ are distinct.
The rational square class of the norm is native-invariant: elements of $A$ have rational unit-norm lifts, and rational rescaling multiplies the norm by a rational square.
The norms here are three and seven, and $7/3$ is not a rational square, having odd exponent at the prime three.
Neither orbit is the identity orbit $A$, whose norm square class is one.

On the original full $P$, define

$$
\begin{aligned}
\pi_+(ap_1b^{-1})&=(L,aC_0a^{-1}),\\
\pi_+(ap_2b^{-1})&=(R,bC_0b^{-1}),
\end{aligned}
$$

and set the value to $*$ on every other source orbit.
Define $\pi_-$ using $(R,bC_0b^{-1})$ on $\mathcal O_1$, $(L,aC_0a^{-1})$ on $\mathcal O_2$, and $*$ elsewhere.
The two stabilizers $\Delta C_0$ fix the specified values, so the all-presentation well-definedness and equivariance proof of (19) applies with these convenient actual base points.
Each assigned orbit maps onto its four-point target orbit, and $[1]$ supplies $*$; both maps are surjective.
This attains nine on the actual rational source and completes the minimum proof.

Let $s=[i]\notin C_0$. Since $N_A(C_0)=C_0$,

$$
\pi_+(p_1)\ne\pi_+(sp_1),\qquad
\pi_-(p_1)=\pi_-(sp_1).
$$

In the other direction,

$$
\pi_+(p_1)=\pi_+(p_1s^{-1}),\qquad
\pi_-(p_1)\ne\pi_-(p_1s^{-1}).
$$

All these points are original rational rays, and the inequalities also show the compared rays are distinct.
The two pairs witness both noncontainments between $R_{\pi_+}$ and $R_{\pi_-}$.
The construction requires neither a census of other rational orbits nor numerical approximation.

## Factor orientation, maximality, and greatestness {#ou-set-record-factors}

For surjective equivariant records $\pi:P\to Y$, $\psi:P\to Z$, the exact factor criterion is

$$
\exists\beta:Y\to Z\text{ with }\beta\pi=\psi
\quad\Longleftrightarrow\quad R_\pi\subseteq R_\psi.
$$

A factor, if it exists, is automatically unique, surjective, and equivariant.
Necessity follows by applying $\beta$ to equal $\pi$-values.
For sufficiency, define $\beta(\pi(p))=\psi(p)$: relation inclusion gives well-definedness, surjectivity of $\psi$ gives surjectivity, the two source identities give equivariance, and surjectivity of $\pi$ gives uniqueness.
The record with the larger source relation therefore receives a factor from the record with the smaller relation, fixing the coarsening direction.

If an equivariant equivalence relation $S$ coarsens a nine-class relation $R$, it has at most nine classes.
If its descended action is faithful, the lower bound forces exactly nine.
A proper coarsening of a finite partition merges at least two classes and strictly reduces their number, so $S=R$.
Every minimum relation is therefore **maximal** among faithful equivariant source relations.
The argument even covers a proposed coarsening initially allowed an infinite target: coarsening nine classes already forces a finite target.

Thus different minimum relations cannot contain one another.
If a faithful relation $S$ contained two distinct minimum relations $R,R'$, their maximality would give $S=R=R'$, a contradiction.
The actual pair in the preceding section therefore excludes a **greatest** finite faithful relation.
Equivalently, a universal coarsest faithful record with its source map fixed would receive the unique source-commuting factor from both records, so its equality kernel would contain both, which is impossible.
Maximality of every minimum relation and failure of greatestness are distinct conclusions proved here.

## Comparison with the actual twenty-four-state heap record {#ou-set-record-heap-comparison}

### The matrix and quotient map on the full rational domain {#ou-set-record-heap-matrix}

First specify $f$ on the same full source. For nonzero $h=a+bi+cj+dk$, conjugation on the pure basis $(i,j,k)$ has matrix

$$
C(h)=\frac1{\nu(h)}
\begin{pmatrix}
a^2+b^2-c^2-d^2&2(bc-ad)&2(bd+ac)\\
2(bc+ad)&a^2-b^2+c^2-d^2&2(cd-ab)\\
2(bd-ac)&2(cd+ab)&a^2-b^2-c^2+d^2
\end{pmatrix}.
\tag{23}
$$

Writing $h=a+x$, for pure $x,y$ the pure part of $(a+x)y(a-x)$ is
$(a^2-|x|^2)y+2(x\cdot y)x+2a(x\times y)$, with scalar part zero, proving the formula.
Norm preservation gives $C(h)^{\mathsf T}C(h)=I$, multiplicativity gives $C(hg)=C(h)C(g)$, and hence $C(h^{-1})=C(h)^{\mathsf T}$.
The determinant is one: for $x\ne0$ its axis is fixed, while the numerator determinant on the perpendicular plane is
$(a^2-|x|^2)^2+4a^2|x|^2=\nu(h)^2$, giving plane determinant one after division; for $x=0$ the matrix is $I$.

A rational pure unit in primitive integer form $(B_0i+C_0j+D_0k)/m$, $m>0$, must have odd denominator.
Otherwise $B_0^2+C_0^2+D_0^2=m^2$ modulo four forces all numerators even, contrary to primitivity.
Apply this to each column to obtain $C(h)\in\mathrm{SO}_3(\mathbb Z_{(2)})$, where $\mathbb Z_{(2)}$ is the ring of rationals with odd denominator.
Thus $c([h])=C(h)\bmod4$ is defined on every ray: cancel the rational entries first, then reduce by inverses of odd denominators. No even displayed norm is inverted modulo four.

Let $W$ be the reductions modulo four of the proper signed permutation matrices of size three, and put

$$
B=\begin{pmatrix}1&2&2\\2&1&2\\2&2&1\end{pmatrix}.
$$

Each axis permutation allows four determinant-one sign choices, so there are $3!\,2^2=24$ such matrices. Reduction is injective on them, giving $|W|=24$.
There is a unique decomposition

$$
c(p)=B^{e(p)}f(p),\qquad e(p)\in\{0,1\},\quad f(p)\in W.
\tag{24}
$$

Here is the all-input reason. A column of an orthogonal matrix over $\mathbb Z_{(2)}$ has one or three odd entries.
Three would force each orthogonal column to have even coordinate sum modulo two, and hence even squared norm, a contradiction.
Each column therefore has one odd entry, and orthogonality makes their odd rows distinct.
Odd squares are one modulo eight, so the column norm equation makes its two even entries both zero or both two modulo four.
Columns of different kinds would have dot product two modulo four, so all columns have the same kind.
In the zero kind the residue is a signed permutation; in the other kind multiplication on the left by $B$ removes the even entries and preserves the odd entry.
Direct multiplication gives $B^2=I$ and $\det B=1$ modulo four.
It commutes with every signed permutation, since sign changes preserve twos modulo four, and $B\notin W$.
This proves existence, uniqueness, and multiplicativity of both factors in (24).

Conjugation on the pure space is injective on $P$, since its kernel commutes with $i,j$ and is scalar.
The rational subgroup $O=\langle A,[1+i]\rangle$ realizes all proper signed permutations: $1+i$ sends $(i,j,k)$ to $(i,k,-j)$, adding an odd axis permutation to those of $A$.
Hence $f|_O$ is an isomorphism onto $W$.
The action on four body diagonals, by the earlier faithful four-line argument and order twenty-four, gives $W\cong S_4$, with $f(A)$ its alternating subgroup.
Thus $f:P\twoheadrightarrow W$ is a surjective group homomorphism, with

$$
L_*:=\ker f=\{p:c(p)\in\{I,B\}\},\qquad
R_*:\ p\sim_*q\ \Longleftrightarrow\ f(p)=f(q).
\tag{25}
$$

This supplies on the actual domain all the construction needed here from [the Heap page, (12)--(20)](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-mod-four).
Its descended action is $(a,b)w=f(a)wf(b)^{-1}$, faithful already on $f(A)$: pointwise fixation gives $a=b$ at the identity, and then that common element centralizes the centerless $A$, forcing it to be one.
Thus $f$ is a faithful twenty-four-state heap record for $[x,y,z]=xy^{-1}z$.

### The exact normal-kernel input and heap factors {#ou-set-record-heap-factors}

The prior result needed for comparison is: for every abstract normal subgroup $L\triangleleft P$, including infinite-index subgroups,

$$
P/L\text{ has faithful native action}
\quad\Longleftrightarrow\quad L\cap A=1
\quad\Longleftrightarrow\quad L\subseteq L_*.
\tag{26}
$$

This is [(U3) of the greatest-kernel page](appendix-a-rational-minimum-kernel-uniqueness.md#ou-minimum-kernel-statement).
Its source is exactly (1), its embedded $A$ is (2), and its action is (3), with the same right inverse and native words.
It prescribes no continuity, congruence-subgroup containment, or signed pullback.
Its [complete proof](appendix-a-rational-minimum-kernel-uniqueness.md#ou-minimum-kernel-arbitrary) handles the central pullback separately; for a noncentral pullback it uses Segev--Seitz, rational dyadic density, square generation, and a rational frame shear,
then returns to every ray through norm-one commutators and the $A$ centralizer.
We import precisely (26) for normal source kernels, without extending it to general set relations.

To reconnect this with heaps, a heap is a nonempty set satisfying $[x,x,z]=z$, $[x,z,z]=x$, and
$[[x,y,z],u,v]=[x,y,[z,u,v]]$.
Anchoring at $o$ defines $xy=[x,o,y]$ and $x^{-1}=[o,x,o]$.
Cancellation gives the identity and ternary associativity gives multiplication associativity. The two inverse products are

$$
\begin{aligned}
[x,o,[o,x,o]]&=[[x,o,o],x,o]=o,\\
[[o,x,o],o,x]&=[o,x,[o,o,x]]=o.
\end{aligned}
$$

The original operation is recovered by

$$
\begin{aligned}
xy^{-1}z&=[x,o,[[o,y,o],o,z]]\\
&=[x,o,[o,y,z]]=[[x,o,o],y,z]=[x,y,z].
\end{aligned}
$$

A surjective heap map from $P$, anchored at the image of $1$, preserves $[p,1,q]=pq$ and is therefore a group homomorphism.
Its equality relation is $p^{-1}q\in L$ for a normal $L\triangleleft P$; conversely, every normal subgroup gives such a heap relation by its group quotient.
Applying (26) to exactly these kernels gives the greatest faithful heap relation $R_*$, with unique source-commuting surjection

$$
P/L\longrightarrow P/L_*\cong W,\qquad pL\longmapsto f(p).
\tag{27}
$$

Containment $L\subseteq L_*$ makes it well-defined, and its formula preserves the heap; surjectivity of $f$ gives surjectivity, and the source projection gives uniqueness.
Conversely, a heap factor with this source-commuting formula forces $f(\ell)=I$ on $L$, hence $L\subseteq L_*$ and faithfulness by (26).
Every fiber is a coset of $L_*/L$, of cardinality $[L_*:L]$.
For finite index, $[P:L]=24[L_*:L]$, attaining twenty-four exactly when $L=L_*$. Then (27) is an isomorphism, whose inverse is the unique anchored isomorphism commuting with the source maps.
This preserves the heap minimum, equality case, and greatestness, with every hypothesis of the cited result matched.

Equations (23)--(25) also give the explicit original-ray equality test

$$
\begin{aligned}
[x]\sim_*[y]
&\Longleftrightarrow c([x])^{\mathsf T}c([y])\in\{I,B\}\\
&\Longleftrightarrow c([y])=c([x])\text{ or }Bc([x]).
\end{aligned}
\tag{28}
$$

Indeed, $c([x]^{-1}[y])=c([x])^{\mathsf T}c([y])$, while $B$ is central and self-inverse.

### Incomparability of the actual source relations {#ou-set-record-heap-incomparable}

Identify $f(A)$ with $A\triangleleft W\cong S_4$. The stabilizer of any $w\in W$ under its left-right action is

$$
\{(wbw^{-1},b):b\in A\}.
\tag{29}
$$

Normality of $A$ in $W$ makes both projections the whole $A$.
Such a subgroup fixes no point of either four-point orbit in $Y_9$, since the corresponding projection is transitive there.
Its only fixed target point is $*$.
Every $E$-map $W\to Y_9$ must therefore send each $w$ to $*$; conversely, this constant map is equivariant.
There is no $E$-map $Y_9\to W$: $*$ would have to map to an $E$-fixed point, but pure left multiplication by any nonidentity $a\in A$ fixes no $w$.

For any minimum record $\pi$, if $R_*\subseteq R_\pi$, the factor criterion would give a source-commuting surjective $E$-map $W\to Y_9$, contradicting the fact that its only map is constant.
If $R_\pi\subseteq R_*$, it would give a source-commuting surjection $Y_9\to W$, also impossible.
Every minimum set relation is therefore incomparable with $R_*$, and both source-commuting factor directions are excluded.
The argument uses the actual source maps $f,\pi$ and their stabilizers; comparing the numbers nine and twenty-four alone would not prove this conclusion.

## Domain and information boundaries {#ou-set-record-boundaries}

The canonical double-coset representative and exact stabilizer formulas (15)--(18) cover every rational input.
They invert only nonzero rational quaternions, so pure inputs, zero scalar part, individual zero coordinates, arbitrary denominators, and nonsquare norms require no further exclusion.
In (23), nonzero rational scaling multiplies numerator and denominator by the same square; in (18), the scalar cancels from conjugation.
The primitive representative convention selects a sign without changing the ray, including under negative rescaling.
A ray has a rational norm-one representative exactly when its norm is a rational square: divide by a rational square root for sufficiency, and compare rational representatives and take norms for necessity.
The norm-three and norm-seven attainment witnesses, and the norm-two $[1+i]$ in the heap construction, remain genuine additional rays.
Zero alone is excluded for lack of an inverse. The new set proof and finite constructions use no limit or completion of the rational carrier; the local limits behind (26) retain their closed-subgroup scope in its cited complete proof.

Faithfulness distinguishes native transformations on all record inputs, retaining (10)--(11); it neither decodes every address from one output nor retains free word history, since a letter cube is already the identity transformation.
Numerical overlap, signed comparison fidelity, height bounds, integer guards, clocks, and acquisition conditions are not premises of this category.
Write $G=\{q\in D:\nu(q)=1\}$ for the signed norm-one group. Its twelve-class faithful heap quotient and forty-eight-value joint-frame record retain their respective tasks;
the twenty-four-class faithful heap quotient, one-hundred-ninety-two-class exact $M$ extension, and six-class exact $R$ extension on full $P$ also retain their own requirements.
The thirty-six-class operator projection and the signed operator group of order two hundred eighty-eight concern operator tasks, distinct from the nine-state set carrier here.

The complete twelve-reference readout counts numerical settings and retains its preparation, common-frame, comparator, calibration, and independent spectral-sampling premises.
Height separation, original addresses and guards, raw clocks, sign resolution, and ordered sewing in a complete real space continue to use the [precise Frames boundaries](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-limits) and [Heap boundaries](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-boundaries).
This set classification proves none of those additional information, continuity, or error conditions.
The supplied proved RH and Dirichlet GRH retain their arithmetic scopes and are unused in this algebra.
Heap laws and other Omega axioms are mathematical assumptions when imposed; this comparison supplies neither an arithmetic-to-physics bridge nor a physical necessity to impose those laws.

## Mathematical sources and proof dependencies {#ou-set-record-sources}

Milne, J. S. 2025. *Group Theory*, version 4.01, Chapter 4, printed pp. 57--61, [author's text](https://www.jmilne.org/math/CourseNotes/GT.pdf).
Definition 4.1 and the equivariance definition use left actions; Lemma 4.4, Proposition 4.7, and Corollary 4.8 give stabilizers, orbit presentations, and sizes, while Proposition 4.9 and Lemma 4.10 give the core criterion.
Here the group is the concrete finite $E$ of (3); $P$ may be infinite, but each $E$-orbit is finite.
The required small-orbit exclusions, fixed-value conditions, orbit maps, and all factor converses are proved on this page.

[The Coarsest Native-Faithful Heap Quotient of Rational Quaternion Rays](appendix-a-rational-projective-heap-quotients.md#ou-rational-projective-heap-quotients), English,
especially [the carrier and heap correspondence](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-setting), (1)--(5),
[the native group](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-native-group), (6)--(11), and
[the modulo-four construction](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-mod-four), (12)--(20).
This page reproduces the actual full rational domain, literal dictionary, and matrix construction needed for comparison; the independent exact-pullback and extension proofs remain there in (22)--(42).

[The Greatest Native-Faithful Kernel of Rational Quaternion Rays](appendix-a-rational-minimum-kernel-uniqueness.md#ou-minimum-kernel-statement), English, (U1)--(U5) and the complete subsequent proof.
Equation (26) here imports exactly (U3), solely for abstract normal source kernels; heap anchoring then yields the factors, fibers, and equality case of (27).
Its [signed local bridge](appendix-a-rational-minimum-kernel-uniqueness.md#ou-minimum-kernel-signed-local) checks the Segev--Seitz hypotheses,
and subsequent square generation, shear, and commutator return prove the necessary containment. The set conclusions use the orbit proof here, without substituting those normal-kernel arguments for it.

[Rational Observer Frames and a Common Heap Quotient](appendix-a-rational-observer-frames.md#ou-rational-observer-frames), English,
especially (C79.8)--(C79.10), (C79.29)--(C79.39), [the oblique quotient and its minimum](appendix-a-rational-observer-frames.md#ou-rational-frame-c79-joint-record), and
[comparison and sewing boundaries](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-limits).
Its dictionary, chronological order, and signed/projective distinction match this page; its other information and analytic tasks are not premises for the nine-state result.

These are written algebraic arguments, with (26) the precisely identified prior manual heap result. This page adds no computational or Lean kernel verification.
