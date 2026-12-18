# Coherent Lifts, Signed Joint-Reference Separation, and Ambient Report Errors {#coherent-lifts-of-the-native-gate-quotient}

How far apart can the signed totals be when their endpoints are projected jointly with a known reference? For the native probe $v=(2,4,8,20)$, the unique optimal reference squared norm is $14$ and the minimum angle is $\arccos(235/249)$. Uniform decoding from closed ambient angular-error balls requires strictly less than half that angle. The proof passes from the native guards to three exact group families, their extremal correlations, and projective metric balls.

`ARGUED` This is a self-contained written argument under [Appendix B.2, Tier 3](appendix-b.md#sec-ou-appb-epistemic-ledger). Start with the [native alphabet, generation, guards, and partial maps](appendix-a-native-integer-guard-orbits.md#ou-integer-guard-main). We give the exact group families and original guards, then the joint model, all-pairs angle, coordinate resources, and ambient error theorem. The later 36-class quotient, 144-class tensor compensation, and coherent purification-control results retain their own carriers, objectives, and added controls; they are independent of the block-model proof.

## The exact signed carrier and its three families {#ou-signed-joint-reference-carrier}

Write

$$
A_8=\left\{a_{pqs}=\frac{1+pi+qj+sk}{2}:p,q,s\in\{\pm1\}\right\},
\qquad L(a,b)x=axb^{-1},
$$

in the Hamilton algebra with basis $e_0=1,e_1=i,e_2=j,e_3=k$,
relations $i^2=j^2=k^2=ijk=-1$, and $N(x)=\sum_{j=0}^3x_j^2$.
For arbitrary unit factors use $L(U,V)x=UxV^{-1}$. Put

$$
Q_8=\{\pm1,\pm i,\pm j,\pm k\},\quad
u=a_{+++},\quad T=Q_8\cup Q_8u\cup Q_8u^2,
$$

and let $c(qu^m)=m\pmod 3$ for $q\in Q_8$ and $m=0,1,2$. The relations
$u^3=-1$, $ui=ju$, $uj=ku$, and $uk=iu$ show directly that $T$ is a
24-element group with kernel $Q_8$ for $c$. The pair kernel of
$L(U,V)$ is $\{(1,1),(-1,-1)\}$: evaluate at $1$ to get $U=V$, then
commutation with $i,j$ forces a unit scalar. Thus

$$
B_T=\{L(U,V):U,V\in T\},\qquad |B_T|=288,
$$

and $\delta(L(U,V))=c(U)-c(V)$ is a well-defined surjection onto
$\mathbb Z/3\mathbb Z$. Write $B_{\rm diag}=\ker\delta$.
The [native generation proof](appendix-a-native-integer-guard-orbits.md#ou-integer-guard-groups)
uses $u a_{+--}^{-1}=k$ and its cyclic substitutions to generate $Q_8$
by same-grade ratios; unrestricted ratios also give $u^2$ and hence $u$.
Taking pair ratios on each side and the actual pair $(u,u)$ generates every
equal-grade pair, and all pairs generate $T\times T$. Inverse factors remain
in $A_8$. Thus these are actual signed totals and equal-grade totals have
words legal on every integer input, as proved with the original guards there.

The original guard is still the one checked at every chronological prefix:
$L(a,b)x$ is allowed only when the four coordinates of
$(2a)x\overline{(2b)}$ are divisible by $4$. The column $j$ of an element of
$B_T$ is $Ue_jV^{-1}$. If $\delta=0$ it is a signed coordinate unit; if
$\delta\ne0$ every matrix entry is $\pm1/2$. Therefore, for an original
integer input,

$$
L(U,V)x\in\mathbb Z^4
\quad\Longleftrightarrow\quad
\delta(L(U,V))=0\ \text{or}\ N(x)\equiv0\pmod2.
$$

Norm preservation follows from $N(xy)=N(x)N(y)$. This is the complete guard criterion: in the half-entry case every row
numerator has the same parity as $\sum x_j$, which equals $N(x)$ modulo $2$.
It is independent of a reference coordinate and of a reported noisy vector.

Let $E$ be the set of matrices

$$
(Bx)_i=s_i x_{p(i)},\qquad p\in A_4,\qquad s_i\in\{\pm1\},\quad\prod_i s_i=+1.
$$

The group $A_4$ here means the even permutations of four coordinate positions.
The symbol $E$ in this section denotes a matrix group, distinct from the native
page's reachable set $E(x)$. It has $12\cdot8=96$ elements. We prove both containments
$B_{\mathrm{diag}}=E$. An equal-grade pair is
$(qu^m,q'u^m)$, hence its operator is $L(q,q')C^m$ with
$C=L(u,u)$ and $C(x_0,x_1,x_2,x_3)=(x_0,x_3,x_1,x_2)$. The four maps

$$
\begin{aligned}
L(i,1)x&=(-x_1,x_0,-x_3,x_2),&
L(j,1)x&=(-x_2,x_3,x_0,-x_1),\\
L(1,i)x&=(x_1,-x_0,-x_3,x_2),&
L(1,j)x&=(x_2,x_3,-x_0,-x_1)
\end{aligned}
$$

and $C$ all have even underlying permutation and an even number of minus
signs. They generate the equal-grade group, proving $B_{\mathrm{diag}}\subseteq
E$. Conversely, $L(i,i)=\operatorname{diag}(1,1,-1,-1)$,
$L(j,j)=\operatorname{diag}(1,-1,1,-1)$, and $-I$ span all eight even-sign
diagonals: their sign vectors $(0,0,1,1),(0,1,0,1),(1,1,1,1)$ are independent
over $\mathbb F_2$. The underlying permutations of $L(i,1)$ and $L(j,1)$ generate the
four-element group $V_4$ consisting of the identity and three double transpositions;
$C$ cycles its three nonidentity elements and is a three-cycle, so neither
$C$ nor $C^2$ belongs to $V_4$. Thus
the twelve distinct permutations $V_4C^m$ ($m=0,1,2$) are closed and even,
hence exhaust $A_4$. The available diagonals
correct their signs. Hence $E\subseteq B_{\mathrm{diag}}$ as well. Odd
underlying permutations and the other determinant-one signed permutations are
not silently included.

Set $F=L(u,1)$, so $\delta(F)=1$. The exact family decomposition is

$$
B_T=E\;\dot\cup\;EF\;\dot\cup\;EF^{-1},
$$

For $s=\delta(M)\in\{0,1,-1\}$, set $B=MF^{-s}$; then
$\delta(B)=0$ and $M=BF^s$. Conversely every such product has that grade,
so the families are disjoint and each has $96$ elements. For the fixed original probe

$$
v=(2,4,8,20),\qquad N(v)=484,
$$

we have

$$
Fv=(-15,9,-3,13),\qquad F^{-1}v=(17,-5,11,7).
$$

For clarity, the exact matrix of $F$ is

$$
F=\frac12\begin{pmatrix}
1&-1&-1&-1\\1&1&-1&1\\1&1&1&-1\\1&-1&1&1
\end{pmatrix},\qquad F^{-1}=F^{\mathsf T}.
$$

The three families therefore have absolute-value sets
$\{2,4,8,20\}$, $\{3,9,13,15\}$, and $\{5,7,11,17\}$. Each has four
distinct nonzero coordinates, so an element of $E$ fixing one of these vectors
is the identity, and families cannot collide. The orbit has all $288$ distinct
points. The exact orbit is $Ev\;\dot\cup\;E(-15,9,-3,13)\;\dot\cup\;E(17,-5,11,7)$.
Since $N(v)$ is even and the norm is preserved, the guard criterion
also proves by induction that every original prefix of every finite actual word
is legal at $v$.

Retain $X=\mathbb Z^4$, its even-norm sublattice $D$, and $A_0=X,A_1=D$.
Write $\langle g\rangle=\{g,-g\}$ and $\mathcal P=B_T/\{I,-I\}$.
For a chronological word, $g_W=M_n\cdots M_1$ and
$e_W=\bigvee_t[\delta(M_t)\ne0]$; the native [partial-map classification](appendix-a-native-integer-guard-orbits.md#ou-integer-guard-partial-maps)
proves its domain is exactly $A_{e_W}$. Below $v=\xi$, and
$C=L(u,u)$, $D_2=L(u,a_{+--})$, $D_3=L(u,a_{-+-})$
are the native full-domain witness letters.

## The joint-reference model, exact inverses, and centre-pair comparison {#ou-signed-joint-reference-model}

An isolated ray forgets sign because the whole vector may change sign together. Projecting it jointly with an unchanged reference fixes that common ratio.
Explicitly add an integer $k\ge1$, a fixed known nonzero vector $\mathbf r\in\mathbb R^k$ in the same calibrated frame and Euclidean metric, and the action of the **signed** group $B_T$

$$
A(g)=\operatorname{diag}(g,I_k),\qquad (x,\mathbf r)\longmapsto(gx,\mathbf r).
$$

A joint unoriented ray identifies the entire nonzero vector under **one common** nonzero real multiplier; rational constructions use rational coordinates and exact rational representatives.
At an original integer input $x$, execute every original four-coordinate prefix guard and reply $\bot$ on failure; only on legal inputs is the exact joint report $[(gx,\mathbf r)]$ supplied.
Joint preparation, reference retention, the block action, and joint readout are the added conditions here.

Block multiplication and transposition give directly

$$
\begin{aligned}
A(g)A(h)&=A(gh),& A(I)&=I,\\
A(g)^{-1}&=A(g^{-1}),& A(g)^{\mathsf T}A(g)&=I.
\end{aligned}
$$

The extended chronological total is $A(M_n)\cdots A(M_1)=A(g_W)$, with the reference unchanged. Equality of linear blocks forces $g=h$, proving linear faithfulness.
If two actions agree on the entire ambient projective space, then for every $x\in\mathbb R^4$ we have $[(gx,\mathbf r)]=[(hx,\mathbf r)]$.
A nonzero reference component forces the ratio to be $1$, so all $gx=hx$ and $g=h$. The ambient projective action is faithful as well.

Specifically, if a report representative is $(b,t)=\lambda(y,\mathbf r)$, choose any known nonzero $r_j$. Then

$$
t_j\ne0,\qquad y=\frac{r_j}{t_j}b,\qquad
t=\frac{t_j}{r_j}\mathbf r.
$$

The last equality checks that all reference components share the same ratio; other reference coordinates may be zero.
Every positive or negative nonzero $\lambda$ cancels, with no square root. Thus $y\mapsto[(y,\mathbf r)]$ is injective and recovers all four signed coordinates relative to the known reference.

On the block action's fixed-reference slice, the algebraic probe map $g\mapsto[(gx,\mathbf r)]$ has equal values exactly when $gx=hx$, equivalently when $h^{-1}g$ fixes $x$.
Hence this map recovers every $g\in B_T$ if and only if

$$
\operatorname{Stab}_{B_T}(x)=\{I\}.
$$

For necessity compare a nonidentity stabilizer element with $I$; sufficiency follows from the condition on $h^{-1}g$.
Supplying these values in execution also requires the original word to be legal there; the probe $\xi$ below meets this for every word.
Nonzero is insufficient: $C=L(u,u)\ne I$ fixes input $2$. Every nonzero $x$ does separate the algebraic joint values for $g,-g$: equality would force $gx=-gx=0$, contradicting invertibility of $g$.

This representation does not factor through the old quotient $\mathcal P$: $g,-g$ have the same old class but different actions at a nonzero probe.
Also $A(g)=\lambda A(-g)$ would force $\lambda=1$ from the identity reference block and then a contradiction.
It is an added representation of the signed group, not a section selecting its actual lifts from the quotient; the [group and monoid nonsplitting obstructions](appendix-a-native-integer-guard-orbits.md#ou-integer-central-lifts) remain.

The distinction occurs for original actual words. The [opposite-length result](appendix-a-native-integer-guard-orbits.md#ou-integer-word-lengths) gives $U_2=(C,C),V_2=(D_2,D_3)$, legal on all $X$, with totals $C^2,-C^2$.
Appending the same copies of $C$ gives opposite words at every common length $n\ge2$.
All original-input old ray, zero, and undefined replies and domain marks agree, whereas joint reports differ at every nonzero input.
Even supplying their common length, tables, calibration, and reference number cannot make old endpoint data produce both correct new reports.

Deterministic adaptive old queries obey the same obstruction: equal earlier replies force the same next input, stopping decision, and answer, inductively.
Projectivizing $[gx]$ and $[\mathbf r]$ separately, or appending a reference number after sign loss, preserves this collision and supplies no joint vector at one common scale.
Physically providing joint preparation, action, and readout is a separate implementation condition.

For a free probe with a rational balanced reference, retain the original seed $s=(2,4,8,16)$ and its [complete decoder](appendix-a-native-integer-guard-orbits.md#ou-integer-guard-observer), and additionally put

$$
\xi=(2,4,8,20)=2\xi_*,\qquad \xi_*=(1,2,4,10),
\qquad N(\xi)=4+16+64+400=484=22^2.
$$

The [uniform guard](appendix-a-native-integer-guard-orbits.md#ou-integer-guard-prefixes) enables every actual letter at $\xi$ because its norm is even. Norm preservation and induction make every prefix of every finite word, including the empty word, legal at the original scale.
Reference $22$ does not enter the native guard. Write $y=g\xi$, $M=(M_{ij})_{0\le i,j\le3}$; the following row rules recover all sixteen coefficients.

For $g\in B_{\mathrm{diag}}$, the matrix is a signed permutation. The distinct reply magnitudes $2,4,8,20$ occur once each.
In row $i$, $|y_i|=\xi_j$ locates the unique nonzero column $j$; set $M_{ij}=\operatorname{sgn}(y_i)$ and the other three entries to zero. All four reply coordinates are even.

For $g\notin B_{\mathrm{diag}}$, write $M_{ij}=\epsilon_{ij}/2$. Then

$$
y_i=\epsilon_{i0}+2\epsilon_{i1}+4\epsilon_{i2}+10\epsilon_{i3},
\qquad \epsilon_{ij}\in\{\pm1\}.
$$

Each $y_i$ is odd. Since $10>1+2+4=7$, it is nonzero and $\epsilon_{i3}=\operatorname{sgn}(y_i)$. Removing that term, put

$$
\begin{aligned}
d_i&=y_i-10\operatorname{sgn}(y_i),& n_i&=(d_i+7)/2\in\{0,\ldots,7\},\\
b_{ij}&=\left\lfloor\frac{n_i}{2^j}\right\rfloor
-2\left\lfloor\frac{n_i}{2^{j+1}}\right\rfloor&& (j=0,1,2),\\
M_{ij}&=(2b_{ij}-1)/2&& (j=0,1,2),\\
M_{i3}&=\operatorname{sgn}(y_i)/2.
\end{aligned}
$$

Correctness and uniqueness follow from $d_i=2(b_{i0}+2b_{i1}+4b_{i2})-7$: the unique three binary digits of $n_i$ recover the first three signs, while weight $10$ already fixes the fourth.
Parity of $y_0$ separates the matrix shapes, excluding collisions between them. Every row coefficient is determined, so $g\mapsto g\xi$ is injective on all $288$ totals and $\xi$ has trivial stabilizer.
This uses the actual $B_T$ promise, frame, metric, and exact reports; it is not a decoder for arbitrary orthogonal matrices.

From any representative $(b,t)$ of $[(g\xi,22)]$, first take $y=22b/t$ and then decode the rows.
[Actual attainment](appendix-a-native-integer-guard-orbits.md#ou-integer-guard-partial-maps) and injectivity give exactly $288$ joint probe rays. The old probe rays satisfy

$$
[g\xi]=[h\xi]\quad\Longleftrightarrow\quad g=\pm h,
$$

since common positive squared norm $484$ forces ratio $\pm1$, followed by the signed inverse; the converse is immediate. Thus there are exactly $144$ old rays.
An old-ray inverse can multiply a representative $b=qg\xi$ by $\sqrt{484/N(b)}=1/|q|$ and decode $\pm g\xi$; the exact rational report guarantees a rational square root.

The two center-pair vectors satisfy

$$
(g\xi,22)\cdot(-g\xi,22)=-484+484=0,\qquad
\|(\pm g\xi,22)\|^2=968>0.
$$

Every center pair is therefore orthogonal as vectors and unoriented rays. This is the centre-pair conclusion; the all-pairs optimum is proved below. No minimum probe height is asserted.

The general angle explains reference balancing. Let the two **squared lengths** be $N=\|x\|^2>0$ and $H=\|\mathbf r\|^2>0$.
Isometry gives center-pair dot product $H-N$ and both squared lengths $H+N$. The smaller unoriented angle is

$$
\theta=\arccos\frac{|H-N|}{H+N}
=2\arctan\sqrt{\frac{\min(N,H)}{\max(N,H)}}.
$$

For the second form put $t=\sqrt{\min(N,H)/\max(N,H)}\in(0,1]$ and use $\cos(2\arctan t)=(1-t^2)/(1+t^2)$.
Positive $N,H$ give $|H-N|<H+N$, so $0<\theta\le\pi/2$, with equality if and only if $H=N$; conversely, balance attains zero dot product.
If exactly one squared length is zero, the two existing rays coincide and the angle is zero; if both vanish, no ray exists.

For fixed $N>0$, the cosine ratio tends to $1$ as $H\to0^+$. As $H\to\infty$, divide numerator and denominator by $H$ for the same limit $1$.
Continuity of $\arccos$ at $1$ gives $\theta\to0$ at both ends. Thus no uniform positive angular lower bound exists without restricting the reference ratio.
These limits give no additional equality cases at positive $N,H$.

In this fixed-reference block family one real coordinate $\pm\sqrt N$ attains orthogonality.
A rational scalar does so if and only if $N$ is a rational square, since the exact condition is $r_1^2=N$; for $\xi$, take $\pm22$.
With no reference coordinate, $[gx]=[-gx]$, so central distinction within this family requires at least one nonzero reference coordinate.

For the retained original seed $s$, $N(s)=340$ is not a rational square.
If reduced $a/b$ satisfied $a^2=340b^2$, then $5\mid a$; writing $a=5c$ gives $5c^2=68b^2$, hence $5\mid b$, a contradiction. However,

$$
18^2+4^2=340,
\qquad (gs,18,4)\cdot(-gs,18,4)=0.
$$

A representative $(b,t_1,t_2)$ gives $gs=18b/t_1=4b/t_2$, with both denominators nonzero under the report promise.
Thus **at this fixed seed in this rational fixed-reference block family**, orthogonality needs exactly two reference coordinates, total dimension six.
Central distinction alone already needs only one nonzero rational scalar, total dimension five.
This gives no global representation-dimension or physical-resource result, or two-squares statement for arbitrary positive rationals.

One rational reference at norm $340$ still has unattained angular supremum $\pi/2$. For positive integers $\ell$, put

$$
q_\ell=\frac{\lfloor\ell\sqrt{340}\rfloor}{\ell}.
$$

It is eventually positive. The proved irrationality gives $0<\sqrt{340}-q_\ell<1/\ell$.
Multiplication by $\sqrt{340}+q_\ell<2\sqrt{340}$ gives $0<340-q_\ell^2<2\sqrt{340}/\ell$.
Since $340+q_\ell^2\ge340$, the cosine ratio tends to zero. Continuity of $\arccos$ at zero makes the angle tend to $\pi/2$.
No rational scalar attains equality; $(18,4)$ attains it exactly.

Scale distinguishes a report representative from an actual preparation. For a separately chosen original integer input $m\xi$, with known signed nonzero integer $m$, squared norm $484m^2$ is even and every word remains legal.
With reference $22$ fixed, normalization gives $mg\xi$; divide by known $m$ after observation, including negative $m$.
Here $N=484m^2,H=484$, so the center pair is orthogonal exactly when $|m|=1$.
Preparing both parts as $(m\xi,22m)$ instead makes every output a common nonzero multiple of $(g\xi,22)$, preserving its joint ray and orthogonality.

More generally, for real $m$, $m\xi\in\mathbb Z^4$ if and only if $2m=a\in\mathbb Z$, since the first coordinate of $\xi_*$ is $1$.
Input $a\xi_*$ has squared norm $121a^2$. It permits every finite actual word if and only if $a$ is even, equivalently $m$ is integer.
For even $a$ use the uniform guard inductively; for odd $a$ the first $G=L(u,\bar u)$ already fails. Explicitly,

$$
N(\xi_*)=121,\qquad
G\xi_*=\frac{(-17,-11,-7,5)}2.
$$

To check with $u=(1,1,1,1)/2$, first compute $u\xi_*=(-15,9,-3,13)/2$, then multiply by $u$ on the right.
Thus the original word $G^3$, despite total $I$, fails at its first guard. At $a=0$ the zero input is legal but represents no nonzero ray.
A known multiplier permits offline division only of an **actually legal** reply. The original odd-norm-$85$ failure at $s/2$ remains.
Reference coordinates, gcd reduction, final integrality, and offline normalization cannot repair an original four-coordinate guard.

The zero cases are distinct. At $x=0,\mathbf r\ne0$, every word is legal and gives the same nonzero joint ray $[(0,\mathbf r)]$, recognizing native zero but no total.
At $x\ne0,\mathbf r=0$, the old $[gx]$ loses the central sign. This zero-reference-slice degeneracy does not affect ambient faithfulness for $k\ge1$ on other rays.
If both parts vanish, use a separate zero report because no ray exists. The symbol $\bot$ always reports an original prefix failure and differs from these defined cases.

Return to a fixed nonzero reference. Joint reports and [signed partial evaluations](appendix-a-native-integer-guard-orbits.md#ou-integer-guard-observer) convert pointwise in both directions: recover $gx$ using the reference component, or form the joint ray of $gx$ with the known reference.
Both preserve $\bot$, and recovered coordinates recognize native zero. The all-input invariant is exactly $(g,e)$, still $384$ partial maps; the old invariant remains $(\langle g\rangle,e)$ with $192$ classes.
Different marks differ at $1$. With equal marks, common legal inputs $2e_j$ recover every column, so equality is exactly $g=h$.

One reply at $\xi$ has $288$ total values: the $96$ fibers over $B_{\mathrm{diag}}$ each admit two marks, and the other $192$ admit one.
The empty word and $G^3$ give the same $I$ endpoint with different domains, so the mark remains independent. A second query at $1$ splits exactly the double fibers.
The [signed two-reply lower bound](appendix-a-native-integer-guard-orbits.md#ou-integer-guard-observer) also transfers: an even-norm first input makes $\mathrm{id}_X,\mathrm{id}_D$ collide; an odd-norm first input gives $\bot$ for $\mathrm{id}_D,(-I)|_D$, whose joint replies differ at $2$.
A deterministic first query is chosen before any reply, so the worst case is still exactly two.

Fix the old class $a=\langle g\rangle$, free probe, reference, calibration, and section $\eta$.
The joint endpoint and relative central bit determine one another: decode $g$ and compare $g=\varepsilon^z\eta(a)$ for the unique $z$; conversely $(a,z)$ reconstructs $g$ and the joint ray.
Retain $e$ separately unless it is in the quotient state or forced by $g\notin B_{\mathrm{diag}}$.
The [sign register's](appendix-a-native-integer-guard-orbits.md#ou-integer-sign-register) streamed update additionally requires the next actual letter, address, or signed matrix, or a class with the actual-letter promise, and exact multiplication, section, and defect operations.
The cube rule does not apply to an arbitrary $\langle R\rangle$, and choosing a set representative produces no historical sign.
That section's relative-bit bound at every fixed $n\ge2$ and $n=0,1$ exceptions remain. Static information equivalence supplies neither streamed operations nor physical storage.

For comparison, [sections of the 36-class quotient](#ou-native-gate-quotient-sections) concern a different projection to $A_4\times C_3$.
The same page's "Tensor compensation for the 144-class central-sign quotient" represents that quotient while compensating its multiplier. Here $A$ represents the signed $288$-element group and deliberately retains its center.
[Independent purification control](#ou-native-purifier-phase-control) explicitly supplies coherent controls and calibrated readout; its conditions and resource bounds do not transfer to this block family.
After the ambient error theorem, we apply the exact report conversions to histories of the same word.

## Complete correlations and actual sharp witnesses {#ou-signed-joint-reference-correlations}

Let $C(M)=\langle v,Mv\rangle$. For $M\in E$, write its permutation and
signs as $(p,s_i)$. Positive $v_i$ means that, for a fixed $p$, every negative
sign strictly lowers $C(M)$. If $p=I$ and $M\ne I$, at least two signs are
negative, so $C(M)\le484-2(2^2+4^2)=444$. The nonidentity even permutations
are exactly the two orientations of the four three-coordinate supports and three double
transpositions. With all signs positive, their losses from $484$ are

| cycle or pairing of the magnitudes | loss |
| --- | ---: |
| $(2,4,8)$ | $28$ |
| $(2,4,20)$ | $292$ |
| $(2,8,20)$ | $252$ |
| $(4,8,20)$ | $208$ |
| $(2,4)\mid(8,20)$ | $148$ |
| $(2,8)\mid(4,20)$ | $292$ |
| $(2,20)\mid(4,8)$ | $340$ |

For a three-cycle the loss is
$a^2+b^2+c^2-ab-bc-ca$; for a pairing it is the sum of the two squared
differences. Thus the unique nonidentity maximum in $E$ is $456$, attained
only by the two cycles of the first three coordinates with the fourth fixed.
Call the corresponding permutation $P(x_0,x_1,x_2,x_3)=(x_1,x_2,x_0,x_3)$;
the operators are $P$ and $P^{-1}$.

For $EF$, the output magnitudes are $3,9,13,15$ and their sign product is
positive. Dropping the even-permutation condition only enlarges the set. A
negative sign decreases the positive-weight dot product, and the elementary
rearrangement swap
$(\beta-\alpha)(a-b)>0$ for $\alpha<\beta$ and $a>b$ gives

$$
C(M)\le2\cdot3+4\cdot9+8\cdot13+20\cdot15=446.
$$

Equality forces the ordered positive output and is attained by
$H_+=L(e,f)$, where $e=a_{++-}$ and $f=a_{--+}$. For $EF^{-1}$ the
magnitudes are $5,7,11,17$ and the sign product is negative. In the relaxed family, three negative signs cannot maximize: changing two
to positive preserves the sign product and strictly raises the sum. With one
negative magnitude $b_j$ among $b_1<b_2<b_3<b_4$, rearrangement sorts the
signed values as $(-b_j,b_1,\ldots,\widehat{b_j},\ldots,b_4)$.
For $j>1$ this vector is componentwise no greater than
$(-b_1,b_2,b_3,b_4)$ and strictly smaller somewhere. Positive weights make its
sum strictly smaller. Hence

$$
C(M)\le-2\cdot5+4\cdot7+8\cdot11+20\cdot17=446,
$$

with equality only at output $(-5,7,11,17)$, attained by
$H_-=L(f,e)$. Negation lies in $E$ and preserves all three families, so each
half family has minimum $-446$, with equality only at $-H_+$ or $-H_-$.
The free probe makes each unique equality output identify a unique operator.
Finally,

$$
\|Mv+v\|^2=968+2C(M)\ge0,
$$

so $C(M)\ge-484$, with equality meaning $Mv=-v$ and hence $M=-I$ by freeness; similarly
$C(M)=484$ only for $I$. We have therefore proved the complete sharp extremal bounds

$$
\begin{aligned}
C(I)&=484,\\
\max_{M\ne I}C(M)&=456\quad\text{exactly at }P,P^{-1},\\
\min_{M\ne I}C(M)&=-484\quad\text{exactly at }-I,\\
-446&\le C(M)\le446\quad(M\in EF\cup EF^{-1}),
\end{aligned}
$$

and, after excluding both $I$ and $-I$, $-456\le C(M)\le456$ with lower
equality exactly at $-P,-P^{-1}$. For distinct $g,h$, isometry gives
$\langle gv,hv\rangle=C(g^{-1}h)$ and
$\|gv-hv\|^2=968-2C(g^{-1}h)$. The sharp squared distances are therefore
$56$ exactly for relative totals $P,P^{-1}$, and $1936$ exactly for $-I$.
Each nonidentity relative total occurs, for example with $g=I$.

These equality cases are attained by original words with their guards. Put
$t=a_{+--}$, $b=a_{-+-}$, $d=a_{-++}$. Direct Hamilton multiplication gives
$P=L(b,t)$ and $P^{-1}=L(\bar b,\bar t)$; they are one-letter equal-grade
witnesses with outputs $(4,8,2,20)$ and $(8,2,4,20)$. Put
$C_0=L(u,u)$, $D_2=L(u,t)$, and $D_3=L(u,b)$. Their coordinate actions are

$$
C_0x=(x_0,x_3,x_1,x_2),\quad
D_2x=(-x_2,x_1,-x_3,x_0),\quad
D_3x=(-x_3,x_0,x_2,-x_1).
$$

The three letters have grade difference zero. The chronological word $(C_0,D_2,D_3)$ has total $-I$ because
$D_3D_2=-C_0^2$, and its legal path at $v$ is

$$
(2,4,8,20)\to(2,20,4,8)\to(-4,20,-8,2)\to(-2,-4,-8,-20).
$$

For the half-family maxima, $H_+=L(e,f)$ has output $(3,9,13,15)$ and
$H_-=L(f,e)$ has output $(-5,7,11,17)$. More explicitly, set
$S_1x=(-x_2,x_1,x_3,-x_0)$ and $S_2x=(x_1,x_3,x_2,x_0)$.
Their row-source permutations $(2,1,3,0)$ and $(1,3,2,0)$ each have four
inversions; the first has two minus signs and the second none. Thus both lie
in $E$. Hamilton multiplication gives $S_1=L(b,f)$, $S_2=L(d,e)$,
$bu=e$, and $d\bar u=f$, proving $S_1F=H_+$ and $S_2F^{-1}=H_-$.
The factor grades are $c(t)=c(b)=c(f)=1$ and $c(d)=c(e)=-1$;
so $\delta(H_+)=1$ and $\delta(H_-)=-1$. These single-letter witnesses
pass the original guard at $v$. Their negatives, and $-P,-P^{-1}$, are attained
by appending the displayed full-domain $-I$ word. The empty word attains $I$.
Finally $ed=u$, so the chronological actual word
$(L(d,u),L(e,\bar u))$ totals $L(ed,\bar u u)=F$.
Reverse and invert these two letters to attain $F^{-1}$. The columns of $2H_+$ are
$(-1,1,1,-1),(-1,1,-1,1),(-1,-1,1,1),(1,1,1,1)$;
those of $2H_-$ are
$(-1,-1,-1,1),(1,1,-1,1),(1,-1,1,1),(-1,1,1,1)$.
They verify the two outputs and norms directly. The basis images of $P$ are
$(e_2,e_0,e_1,e_3)$, fixing its stated coordinate convention.
Every other total is
attained by the [actual-letter generation proof](appendix-a-native-integer-guard-orbits.md#ou-integer-guard-groups), and the even-norm induction keeps
all original prefixes legal. For arbitrary $g$, pair equality witnesses are
obtained by taking $g$ and $gM$; no equal-length or physical preparation claim
is being added.

## The all-pairs separation and its unique strength {#ou-all-pairs-joint-reference}

Use the declared signed block action and common-scale reports from
[the reference model](#ou-signed-joint-reference-model), now at $v=\xi$ and
with any known $\mathbf r\ne0$. Put $R=\|\mathbf r\|^2>0$ and
$q_g(\mathbf r)=[(gv,\mathbf r)]$. All comparisons use its common calibrated
frame and Euclidean metric. The exact inverse above already distinguishes all
signed totals; the question now is the smallest distance between distinct
joint templates.

For $g\ne h$, let $M=g^{-1}h$. The two templates have squared norm
$484+R$ and inner product $R+C(M)$. Their angle is
$\arccos(|R+C(M)|/(484+R))$. Define $\Delta(R)$ as the minimum of these
angles over $g\ne h$. The proved extremal correlations give

$$
\boxed{\displaystyle
\Delta(R)=\arccos\!\left(\frac{\max\{484-R,R+456\}}{484+R}\right)}.
$$

Indeed $|R+c|$ on $[-484,456]$ is maximized at an endpoint, and for
$R\ge484$ the term $|R-484|$ is smaller than $R+456$. Equivalently,

$$
\Delta(R)=
\begin{cases}
\arccos\dfrac{484-R}{484+R}=2\arctan\dfrac{\sqrt R}{22},&0<R\le14,\\[6pt]
\arccos\dfrac{R+456}{R+484},&R\ge14.
\end{cases}
$$

For $0<R<14$, the nearest pairs are exactly $h=-g$. At $R=14$ they are
exactly the relative totals $-I,P,P^{-1}$. For $R>14$ they are exactly
$P,P^{-1}$. To see necessity, the first branch has its strict maximum only at
$C=-484$; at $14$ both endpoint correlations tie and every interior one is
strict. After $14$, a negative tie would require
$C=-2R-456<-484$, which is impossible, so only $C=456$ remains.
The branch values agree at $14$ because $484-14=14+456=470$. The first branch has derivative
$-968/(484+R)^2$ as a cosine, and the second has derivative
$28/(484+R)^2$; since $\arccos$ decreases, $\Delta$ strictly increases to
$R=14$ and strictly decreases afterwards. Therefore

$$
\Delta_* = \arccos\frac{235}{249}
          =2\arctan\frac{\sqrt{14}}{22},
$$

and $R=14$ is the unique optimal strength. Its value is approximately
$0.33692675189754447$ radians; the exact expressions govern all comparisons. The small-$R$ cosine tends to $1$; on the large-$R$ branch, dividing numerator
and denominator by $R$ gives the same limit. Continuity of $\arccos$ at $1$
therefore gives angle $0$ at both limits. For every positive $R$, the
maximizing cosine is positive and strictly below $1$, so
$0<\Delta(R)<\pi/2$. Every reference direction with squared norm $14$ attains the
same value. The old centre-pair objective is different: it is maximized at
$R=484$, but then the all-pairs angle is $\arccos(235/242)<\Delta_*$. No
positive strength makes all distinct templates orthogonal.

## Exact reference resources and lower-dimensional limits {#ou-joint-reference-resources}

Within this fixed probe and block family, exact optimum is equivalent to
$\sum_jr_j^2=14$. Thus one real coordinate $r=\pm\sqrt{14}$ is necessary and
sufficient, giving total dimension five. With no reference coordinates,
$R=0$ and the old rays identify $g,-g$, so zero coordinates cannot suffice.
Three rational coordinates suffice:
$r=(1,2,3)$, giving total dimension seven. If two rational coordinates had squared sum $14$, clearing a
common positive denominator and dividing all three integers by their common gcd
would give $D>0$, $\gcd(A,B,D)=1$, and

$$
A^2+B^2=14D^2.
$$

Modulo $7$, the square residues are $0,1,2,4$, and only $0+0$ is $0$; hence
$7\mid A,B$. With $A=7A_1,B=7B_1$, division gives
$7(A_1^2+B_1^2)=2D^2$, forcing $7\mid D$ and contradicting primitivity.
This includes zero or negative numerators and the one-coordinate case, so
three is the minimum rational dimension. It is a coordinate statement in this
declared family, not a universal sum-of-squares or physical minimum.

For one rational coordinate and positive integers $m$, let
$q_m=\lfloor m\sqrt{14}\rfloor/m$. Irrationality gives
$q_m>0$ and $0<\sqrt{14}-q_m<1/m$, hence
$0<14-q_m^2<2\sqrt{14}/m$. Continuity of the displayed formula gives
$\Delta(q_m^2)\to\Delta_*$, but uniqueness of $R=14$ means no rational scalar
attains it. Two rational coordinates have the same unattained supremum by
$(q_m,0)$; if both coordinates must be nonzero, use
$(1,\lfloor m\sqrt{13}\rfloor/m)$. Writing $p_m=\lfloor m\sqrt{13}\rfloor/m>0$ gives
$0\le13-p_m^2<2\sqrt{13}/m$, so $1+p_m^2\to14$.
Both coordinates are nonzero, and the mod-$7$ descent forbids equality.
Thus each positive rational dimension $k=1,2$ has supremum $\Delta_*$ and
no maximum. Larger rational dimensions may pad
$(1,2,3)$ with zeros.

## Ambient report errors and exact boundary cases {#ou-ambient-joint-report-errors}

On nonzero real projective vectors use

$$
d_{\rm ang}([x],[z])=\arccos\frac{|\langle x,z\rangle|}{\|x\|\,\|z\|}\in[0,\pi/2].
$$

This is the spherical metric modulo the common sign. For the needed triangle
inequality, orient unit representatives $x,z$ to have nonnegative inner
products with a unit $y$, and write their angles to $y$ as $\alpha,\beta$.
Write $x=\cos\alpha\,y+x_\perp$ and
$z=\cos\beta\,y+z_\perp$, with perpendicular lengths $\sin\alpha$ and
$\sin\beta$. Cauchy gives
$\langle x,z\rangle\ge\cos\alpha\cos\beta-\sin\alpha\sin\beta
=\cos(\alpha+\beta)$. When $\alpha+\beta\le\pi/2$, taking the absolute
dot can only decrease the angle; otherwise the diameter bound gives the
triangle inequality. Symmetry and nonnegativity are immediate, and zero
distance means linearly dependent nonzero vectors, hence the same real ray.
Thus this is a metric for arbitrary ambient reports.

Require uniform identification for every true $g$ and every ambient report $Y$
with $\varepsilon\ge0$ satisfying the **closed** promise
$d_{\rm ang}(Y,q_g(\mathbf r))\le\varepsilon$. If
$2\varepsilon<\Delta(R)$, two template balls are disjoint. The finite rule
“return the unique template within the closed radius, and use a fixed value if
none exists” is deterministic and correct. Fix any ordering of the $288$
totals to resolve ties outside the promise. If the true distance is
$d_g\le\varepsilon$, each other distance is at least
$\Delta-d_g>\varepsilon\ge d_g$ by the triangle inequality. Thus the
true template is uniquely nearest. Equivalently, for any nonzero vector
representative $Y$, maximize
$\langle Y,Z_g\rangle^2$ over the finite templates
$Z_g=(gv,\mathbf r)$; their squared normalized dots have common denominator
$\|Y\|^2(484+R)$. This is an exact
finite nearest-template rule. The group families above give all native parts by finite exact rational
arithmetic; appending the supplied reference gives the templates. For rational $\mathbf r,Y$, or specified real-algebraic
$\mathbf r,Y$, the squared-dot order comparisons are exact; no angular
threshold evaluation is needed for nearest selection. For general real inputs
this first defines an information-theoretic function; no arbitrary-real computability is
claimed. A common nonzero change of report representative scales every score
by the same positive square and leaves the rule unchanged.

Conversely, orient unit representatives $a,b$ of a nearest pair so that
$\langle a,b\rangle=\cos\Delta>0$. Then
$\|a+b\|^2=2+2\cos\Delta$ and its dot with either unit vector is
$1+\cos\Delta$. The ray $[a+b]$ therefore has cosine
$\sqrt{(1+\cos\Delta)/2}=\cos(\Delta/2)$ to both. A single report is
allowed for two distinct true totals, so no deterministic decoder can be
correct for both. The closed balls intersect when
$2\varepsilon\ge\Delta(R)$. The obstruction uses actual attainable totals.
For $0<R<14$, use $h=-g$ and reverse the sign of the entire second
representative: align $(gv,\mathbf r)$ with
$-(-gv,\mathbf r)=(gv,-\mathbf r)$. Their midpoint is $[(gv,0)]$, with cosine
$22/\sqrt{484+R}$ and distance $\arctan(\sqrt R/22)=\Delta(R)/2$ to either.
The same centre midpoint remains a nearest-pair witness at $R=14$. It is outside every chart selected by a nonzero reference component and
the shared-reference slice, but is allowed by the ambient promise. For
$R\ge14$, use $g=I,h=P$; the midpoint is

$$
Y=[(3,6,5,20,\mathbf r)],
$$

whose native squared norm is $470$, total squared norm is $R+470$, and dot
product with either template is $R+470$. It lies in the affine slice with
reference $\mathbf r$ and in each chart selected by a nonzero $r_j$.
Its distance cosine is $\sqrt{(R+470)/(R+484)}=\cos(\Delta(R)/2)$.
For $k>1$ the slice $\{[(x,\mathbf r)]:x\in\mathbb R^4\}$ is only a
four-dimensional affine subset of the ambient chart. The model
does not impose native norm $484$ or chart membership on a noisy report.

Therefore closed deterministic zero-error identification holds exactly when
$2\varepsilon<\Delta(R)$, including exact reports at $\varepsilon=0$; the
closed threshold itself is not tolerable. The supremum tolerable radius at
optimum is $\varepsilon_*=\Delta_*/2=\arctan(\sqrt{14}/22)$, approximately
$0.16846337594877223$ radians, and that supremum is excluded. At the optimum, with
$\mathbf r=(1,2,3)$,

$$
Z_I=(2,4,8,20,1,2,3),\quad
Z_P=(4,8,2,20,1,2,3),\quad
Y=(3,6,5,20,1,2,3).
$$

Their squared norms are $498,498,484$; both template dots with $Y$ are $484$,
and the template dot is $470$, giving the exact half-angle witness
$\cos(\Delta_*/2)=\sqrt{242/249}$.

For the **open** promise $d_{\rm ang}(Y,q_g)<\varepsilon$ with
$\varepsilon>0$, the exact condition is $2\varepsilon\le\Delta(R)$; equality
is safe: compatibility with two templates would give their distance
$<2\varepsilon\le\Delta$, a contradiction. The true template is uniquely
nearest by $d_g<\varepsilon$ and $d_h\ge\Delta-d_g>d_g$.
If $2\varepsilon>\Delta$, the same midpoint is strictly inside both balls,
proving necessity. Open $\varepsilon=0$ permits no
report and is vacuous. Closed radii at least $\pi/2$ cover the whole projective
space; open radii greater than $\pi/2$ do likewise, and open $\pi/2$ already
fails because every nearest-pair midpoint is closer than $\pi/2$.

## Joint records, costs, and endpoint fibres {#ou-joint-reference-history-transfer}

Use the native page's [complete records and adjacent-quotient inverse](appendix-a-native-integer-guard-orbits.md#ou-integer-guard-records), [common-length coding and single-index lower bound](appendix-a-native-integer-guard-orbits.md#ou-integer-guard-record-costs), and [endpoint-fibre criterion](appendix-a-native-integer-guard-orbits.md#ou-integer-guard-history). Write $P_0=I,P_t=M_t\cdots M_1$; $n$ is the finite boundary of a separately supplied record. The seeds $s=(2,4,8,16)$ and $\xi=v$ use their proved decoders.

For an independently supplied complete joint record $([(\xi,\mathbf r)],[(P_1\xi,\mathbf r)],\ldots,[(P_n\xi,\mathbf r)])$,
apply the [reference inverse and $\xi$ decoder](#ou-signed-joint-reference-model) entry by entry to recover signed $P_t$ and hence the old signed entries $P_ts$.
Conversely, a complete $s$ record recovers the actual word and all $P_t$, then constructs each joint entry.
This bijection preserves every position, repetition, same-word promise, and finite end boundary. The existing $M_t=P_tP_{t-1}^{-1}$ and unique six-sign inverse apply directly, including all prefix domain marks.
A complete old ray record at $\xi$ also recovers each $\langle P_t\rangle$ and uses the same adjacent-actual-letter cube rule.
The native record theorem's $n=0,1$, known nonzero integer scaling, and zero-input boundaries remain; arbitrary nonzero probes still give no such guarantee.

The joint-record bijection makes the same $64^n/6n$ proof apply: fix shared $n$, probe, reference, frame, alphabet, and decoder, with no free per-word endpoint; every word is legal and the record inverse is injective.
In the separate indexed model, supply $n$ and the joint endpoint and read one interior entry of the same history per call.
One joint $\xi$ reply decodes $P_t$ and converts to signed $P_ts$; one signed $s$ reply decodes $P_t$ and constructs the joint reply.
These conversions preserve the index and exactly one call, so both bounds for $\max(n-1,0)$ transfer without adding free history data.

For old ray records at $\xi$, the same single-index witness still works: $\xi,C\xi,C^2\xi$ are $(2,4,8,20),(2,20,4,8),(2,8,20,4)$.
Common norm allows only ratios $\pm1$, positive first coordinates exclude minus, and the other coordinates exclude equality. Their rays are pairwise distinct.
Thus the fixed swaps at positions $k,k+1$ in the linked native proof apply unchanged, including zero extra calls at $n=0,1$.
The conversions preserve the two cost models' different side inputs and supply no record producer or indexed-readout apparatus.

By pointwise report equivalence, joint endpoint queries also factor exactly through $\pi=(g,e)$. The linked native target-recovery criterion, and $(\pi,n)$ when length is supplied, apply directly. A target is recoverable exactly when it is constant on each corresponding fibre: identical replies prove necessity, and two replies recover the invariant for sufficiency.
The empty word versus $C^3$, inserted loops, and swapped words at fixed $n\ge2$ still have equal joint endpoints with different lengths or prefixes.
In particular, take one swapped word as the comparison word: it is a literal prefix of itself, whereas the other equal-length word is not, despite identical endpoints and supplied lengths.
Known $n=0$ and the actual-letter promise at $n=1$ remain the exceptions. Nonrecoverability constrains only a separately specified time target varying within this fiber; no physical time law is supplied here.

All statements retain the original domain mark and the distinction between zero and undefined. Angular decoding recovers the total, not history data absent even from an exact template. Native and block maps preserve Euclidean distances exactly. This argument does not use RH or supply physical preparation, readout, a scheduler, or a clock. It proves no universal linear error amplification, spacetime equivalence, unrestricted $K$, support, word-length or termination result, or full unification. We now turn to the independent comparisons using different quotients and stronger controlled carriers.

## Independent comparisons with coherent lifts and controlled carriers

### Coherent lifts of the 36-class quotient {#ou-native-gate-quotient-sections}

Let $U=2T$ be the Hurwitz units and $Q=Q_8$. The signed bilateral group generated by the 64 addresses is $G=(U\times U)/\{\pm(1,1)\}$. The quotient

$$
\pi([a,b])=(a\bmod\{\pm1\},b\bmod Q)\in A_4\times C_3
$$

retains left spatial rotation and the right cyclic residue. A section on a subgroup assigns signed lifts that preserve every composition there. Of the 30 subgroups, 24 admit a section.

Write $P$ for the first projection of a subgroup $H$. If $H$ contains the independent right $C_3$, then $H=P\times C_3$. Otherwise projection to $P$ is bijective and $H$ is the graph of a homomorphism $P\to C_3$. The subgroups $P\le A_4$ have orders $1,2,3,4,12$, with multiplicities $1,3,4,1,1$. The order-four group is $V_4$. If $|P|=1$ or $3$, the product splits by independent order-three lifts in the two coordinates, and all graphs split by restriction. For $|P|=2$ or $4$ the only graph has trivial right projection. It splits by the diagonal lift $a\bmod\{\pm1\}\mapsto[a,a]$ with $a\in Q$. The common sign cancels in $G$.

For $P=A_4$, let $\mathrm{ab}:A_4\to C_3$ be the quotient by $V_4$. The graph of $\mathrm{ab}$ has the same diagonal lift. The graph of its inverse character uses $[a,SaS^{-1}]$ with $S=(1+i)/\sqrt2$. This conjugation preserves $U$, fixes the $i$ line and exchanges the $j,k$ lines. It therefore inverts the cyclic permutation quotient $U/Q$. These give the two nontrivial graphs, since $[A_4,A_4]=V_4$.

If $P$ contains an involution and $H=P\times C_3$, any order-two lift of a left involution is $[a,b]$ with both $a,b$ pure axial units. Indeed $a^2=-1$ and order two in $G$ requires $b^2=-1$. A lift $[1,h]$ of the independent right generator has $h\notin Q$. Commutation would require $hbh^{-1}=b$, since the fixed left coordinate excludes a common sign change. Every $h\notin Q$ cycles the three axial lines, so a section is impossible. In particular each cyclic order-six product is nonsplit even though its prime-order subgroups split.

The trivial graph $A_4\times\{1\}$ is also nonsplit. A section on its $V_4$ would give three distinct right axial lines to its three involutions. Two equal right lines would make the product lift have order four, since the left product is axial and the right product central. A left three-cycle permutes those involutions, but the right coordinate of its lift lies in $Q$ and conjugation there preserves every axial line. This is incompatible with that permutation.

The six nonsplit subgroups are thus the three order-six products, $V_4\times C_3$, the trivial $A_4$ graph and the full quotient. The total count follows from the product-or-graph alternatives for each possible $P$. The finite classification can also be replayed by closing subgroups of the 36-element quotient and testing the eight possible lifts of each generator along its multiplication edges.

Each nontrivial $A_4$ graph has exactly twelve sections. Given a section, fix $a\in U$ and use the unique right factor $f(a)$ representing its value as $[a,f(a)]$. The common-sign rule gives $f(-a)=-f(a)$, and multiplying these representatives shows that $f$ is a homomorphism. It permutes the three axial lines in $Q$ and induces the given nontrivial character on $U/Q$, hence is an automorphism. Its images of $i,j$ are any two perpendicular signed axial units. These images are realized by a proper signed coordinate permutation and its binary octahedral conjugation. An automorphism agreeing on $Q$ with this conjugation can differ on an order-three generator only by a factor centralizing $Q$. That factor is $\pm1$ and the cube condition fixes the sign. Consequently the 24 proper signed coordinate permutations give all sections, twelve for each cyclic slope.

For every such section the literal native word lengths are zero at the identity, one for each of the eight order-three elements, and two for each of the three involutions. In the order-three case choose the representative with scalar $1/2$. Its automorphic image has the same scalar, so both factors are a single address. An involution has two pure axial factors, which require two addresses. Two suffice since $[(1+i+j+k)/2][(1+i-j+k)/2]=i$, and proper signed coordinate permutations carry this to each signed axis while preserving the alphabet. Choose the two factorizations independently on each side. Exact breadth-first enumeration of the 288 operators gives the same lengths for every section.

With a restricted alphabet, two addresses are necessary and sufficient to generate a graph. Choose two three-cycles from distinct cyclic subgroups. Among the eight available addresses there are twelve generating pairs of equal residue sign and twelve of opposite sign. The stabilizer of one three-cycle permutes the other three cyclic subgroups and preserves the residue sign. Thus it suffices to compute one pair of each type. The exact positive-word length counts at lengths zero through four are $(1,2,4,3,2)$ for equal signs and $(1,2,4,4,1)$ for opposite signs. For the identity diagonal an optimal opposite-sign choice is $1,14$. For the graph conjugated by $(1+i)/\sqrt2$ one choice is $5,11$.

### Sections up to conjugacy by the kernel {#ou-native-36-quotient-section-conjugacy}

Fix each subgroup of the 36-class quotient as the domain. Two sections $s,s'$ are conjugate by the kernel if a single $q\in Q_8$ has $s'(h)=[1,q]s(h)[1,q]^{-1}$ for every $h$ in that domain. The 24 splitting subgroups have 123 sections in 39 classes under this action. No domain subgroup is identified with another in these counts.

Let $U$ be the 24 Hurwitz units, $Q=Q_8$, $A=U/\{\pm1\}\cong A_4$ and $\chi\colon A\to U/Q\cong C_3$. The carrier is the simultaneous sign quotient of $U\times U$, with $[a,b][c,d]=[ac,bd]$, and its projection is $[a,b]\mapsto(a\{\pm1\},bQ)$. Fix a section of the graph of $\chi$ or $\chi^{-1}$. Choosing the specified representative $a$ of the left coordinate fixes the right coordinate uniquely as $f(a)$. The section laws give $f(ac)=f(a)f(c)$ and $f(-1)=-1$. Moreover $f(a)Q=(aQ)^{\pm1}$, with the sign of the graph. The images of $i,j$ have square $-1$ and anticommute, so they are on two distinct unsigned axes of $Q$. Thus $f|_Q$ is injective, and so is $f$ since any element of its kernel lies in $Q$.

Every such automorphism is a proper signed permutation of the imaginary axes. Its images of $i,j$ specify one such permutation and its image of $k=ij$ follows. Composing with the inverse permutation reduces to an automorphism fixing $Q$ pointwise. Put $t=-(1+i+j+k)/2$, which has order three and cycles $i,j,k$ by conjugation. The image of $t$ must still induce this cycle on $Q$. The centralizer of $Q$ in $U$ consists of $\pm1$, so the image is $t$ or $-t$, and order three forces $t$. The sign of the induced map on $U/Q$ is the parity of the unsigned axis permutation because a permutation conjugates the cyclic axis permutation to itself or its inverse. Kernel conjugation changes exactly the four diagonal sign choices of product $+1$, fixing the unsigned permutation. Each graph therefore has three classes of size four. Explicit representatives are $[a,C^j(a)]$ and $[a,D C^j(a)]$ on the positive and negative graphs respectively, for $j=0,1,2$, where $C(w,x,y,z)=(w,z,x,y)$, $D(w,x,y,z)=(w,x,-z,y)$.

| Domain subgroup | Number of domains | Sections per domain | Classes per domain |
|---|---:|---:|---:|
| Trivial | 1 | 1 | 1 |
| Right $C_3$ | 1 | 4 | 1 |
| Left $C_2$ | 3 | 6 | 3 |
| Zero graph over a left $C_3$ | 4 | 1 | 1 |
| Nonzero graph over a left $C_3$ | 8 | 4 | 1 |
| $C_3\times C_3$ | 4 | 4 | 1 |
| Left $V_4$ | 1 | 24 | 6 |
| Each nonzero graph over $A_4$ | 2 | 12 | 3 |

For a left $C_2$, take a fixed pure axial lift $a$ of the generator. Its image $[a,b]$ has order two exactly for $b=\pm i,\pm j,\pm k$. Conjugation in $Q$ gives the three unsigned axes. For $V_4$, the representative argument identifies sections with automorphisms of $Q$ fixing $-1$, hence with 24 proper signed axis maps in six classes. For left $C_3$, choose an order-three lift $a$ of its generator. A graph lift $[a,b]$ requires $b^3=1$ in the given right coset. The identity coset supplies only $1$, and each other coset supplies four order-three units because exactly one of each opposite pair of half-units has real part $-1/2$. Those four are a single $Q$ orbit. An element outside $Q$ cyclically permutes the unsigned axes, so its centralizer in $Q$ is $\{\pm1\}$. On $C_3\times C_3$, the lift of the left generator is $[a,1]$, and any of the four right order-three lifts $[1,b]$ commutes with it. The right $C_3$ case needs just the latter choice. These rows and the two graph classifications give the totals. [Replay in doubled integer Hamilton coordinates](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/native-36-quotient-section-conjugacy.py)

### The common integer domain and a minimal address readout {#ou-native-64-state-parity-guard}

Let $D_4=\{q\in\mathbb Z^4:\sum_jq_j\equiv0\pmod2\}$. For a bilateral Hurwitz operator $[a,b]:q\mapsto aq\bar b$, the domain on which its output is integral is $\mathbb Z^4$ if $aQ_8=bQ_8$, and $D_4$ otherwise. The four columns are $ae\bar b$ for $e=1,i,j,k$, all in the coset $(aQ_8)(bQ_8)^{-1}$. If that coset is trivial the columns give a signed permutation. Otherwise the matrix has all entries $\pm1/2$, so each numerator is congruent to $\sum_jq_j$ modulo two. In the latter case twice the matrix is a sign matrix with pairwise orthogonal columns. Two distinct columns differ in two signs, so their sums are congruent modulo four. The common residue of their sums is even. Dividing their weighted sum by two therefore preserves the even parity condition on $D_4$. Signed permutations preserve both parities.

The two nontrivial cosets contain four scalar-positive half-units each. The 64 addresses thus have 32 full guards and 32 guards requiring $D_4$. The complete 288-element carrier has $3\cdot8^2/2=96$ full guards and 192 guards requiring $D_4$. Each primitive chiral half-step has domain $D_4$. This lattice is the largest integer domain supporting every native instruction, including all intermediate chiral steps. It supports arbitrarily long prescribed words. In a fixed ordered bilateral table whose only conditions are these integer guards, every rule is enabled on even states and the first one repeats. On odd states exactly the full-guard rules are enabled. The first such rule repeats, or the machine halts if the table has none.

For a finite readout reduce in $D_4/mD_4$. Its basis vectors are $(1,0,0,-1),(0,1,0,-1),(0,0,1,-1),(0,0,0,2)$, so the coordinates are $(q_0,q_1,q_2,\sum_jq_j/2)$. All 64 matrices are integral in this basis. For each modulus, enumerate the $m^4$ inputs in these coordinates. Compute every image by multiplying the basis vectors by the doubled Hurwitz factors, dividing by four exactly, converting to the lattice basis and then reducing modulo $m$. For the readout up to sign, identify $v$ and $-v$ in this quotient. The maxima for $m=1,\ldots,6$ are respectively $1,12,31,54,54,64$ for signed outputs and $1,12,16,48,48,64$ for outputs up to sign. Thus six is the least modulus for one preparation to distinguish all 64 addresses even up to sign. The witness has lattice coordinates $(0,1,1,3)$ and integer quaternion coordinates $(0,1,1,4)$. [Exact parity and quotient replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/native-64-state-parity-guard.py)

One fixed modular guard table also executes every address once per period. Number the eight half-units by lexicographic order of their imaginary sign triples starting at zero, and use address $8a+b$ for left number $a$ and right number $b$. The replay lists the 64-address permutation and checks that from $(0,1,1,4)$ its 64 pre-step residues in $D_4/6D_4$ are distinct up to sign. The product on the orbit is exactly the identity operator because the two accumulated unit factors are the same central sign. Give each address the guard matching its pre-step residue up to sign and retain its original bilateral update. This guard is given by coordinate congruences modulo six and a coordinate-sum congruence modulo twelve. At each visited state exactly one of these extra guards holds, so the first-enabled rule follows the recorded cycle. The integrality test holds throughout, and the integer seed returns exactly after the 64th step.

The same cycle has a chiral integer FRACTRAN realization. Write its $j$-th address as $[a_j,b_j]$, with doubled integer rotors $A_j=2a_j$ and $B_j=2b_j$. Choose distinct primes $P_j,R_j>3$. The two literal rules are
$$
X\ \longmapsto\ \frac{R_j A_jX}{2P_j},
\qquad
X\ \longmapsto\ \frac{P_{j+1} X\overline{B_j}}{2R_j},
$$
where $P_{64}=P_0$. The state $P_j q$ encodes a left stage, and $R_j q'$ a right stage. Take payloads in $D_4$ whose reductions modulo all the chosen primes are nonzero vectors. This property survives either literal half-step since its unit matrix has denominator two and is invertible modulo each odd prime. The seed $(0,1,1,4)$ has this property. At an encoded state only the rule with its source prime can fire. For any other source prime, both the state's tag and the rule's numerator tag are invertible modulo that prime. Its doubled rotor is also invertible because its norm is four. The resulting numerator is a nonzero vector modulo the denominator prime, so some component fails the integer test. For the matching source prime, that prime divides the state and the even-sum lattice supplies the remaining division by two. The exact first-enabled scan starts at $P_0(0,1,1,4)$, visits 128 distinct integer states, and returns exactly. At every pair of steps the unscaled payload follows the modular guard table. The same encoding works on the union of its 64 signed residue classes whenever the payload is nonzero modulo each chosen prime.

Two control primes suffice if the table uses priority. Use $P=3$, $R=5$, replace $P_j,R_j$ by $P^{j+1},R^{j+1}$, and again reset $P_{64}=P_0$. Scan each side's rules in descending source exponent. A state $P^e q$ disables the right rules by their $R$ guards. Its enabled left rules are exactly those with source exponent at most $e$, because the payload and doubled rotor have nonzero product modulo $P$. The first left rule therefore has exponent $e$. The right phase obeys the same argument. Starting at $3(0,1,1,4)$, the replay checks the same 128-step period using only $3$ and $5$. Since the payload norm is 18, every encoded coordinate fits in 151 bits.

With a single odd control prime $p$ and payloads nonzero modulo $p$, any exact $n$-step tag cycle using $n$ distinct rules once has maximum exponent at least $2^{n-1}-1$. A nonnegative change of exponent has a uniform guard on this domain. Only the first such rule can ever fire, and one must increase the exponent to close a cycle. Starting just after that increase, all remaining changes decrease exponents $a_0>a_1>\cdots>a_{n-1}\ge0$. If the rule that sent $a_j$ to $a_{j+1}$ remained enabled, every rule enabled at the new exponent was also enabled at the old one, so the same rule would again be first. Thus its guard exponent $a_j-a_{j+1}$ exceeds $a_{j+1}$, proving the bound by induction. Equality is attained by $a_{n-1}=0$, $a_j=2a_{j+1}+1$, and a chronological scan with the increasing reset last.

For this fixed cycle the optimal height among tags in $\{1\}\cup\{3^a:a\ge1\}\cup\{5^b:b\ge1\}$ is $3^{89}$ in absolute state coordinates. To attain it, use consecutive tags $(3^{a_i},3^i,5^i)$ for $i=1,\ldots,6$, where $(a_1,\ldots,a_6)=(63,66,70,75,81,88)$. Continue with $(3^i,5^i)$ for $i=7,\ldots,60$ and end with $(3^{61},1)$. Each primitive chirality and payload update retains its position in the fixed cycle. The guard threshold of a transition with source and destination tags $s,t$ is $s/\gcd(s,t)$, since the chiral rotor is invertible modulo each odd prime and the even-sum lattice supplies division by two. Scan positive prime-power thresholds in descending order on each axis and place the uniform reset last. The six thresholds for $3^{a_i}\to3^i$ have exponents $62,64,67,71,76,82$. The alternation gives the other $3$ thresholds $1,\ldots,61$ and $5$ thresholds $1,\ldots,60$. The next larger threshold always exceeds its intended source exponent, so every rule fires in the required order. The maximum tag is $3^{88}$, and the integer replay checks that the largest coordinate is $3^{89}$, which takes 142 bits.

For the lower bound, distinct once-only rules require distinct tags because the enabled set depends only on the tag. At most one uniform rule can ever fire. A selected transition $3^a\to3^b$ with $a>b>0$ excludes every other source exponent in $[a-b,a)$. Otherwise its rule stays enabled at the smaller exponent, where all enabled rules were already enabled at $a$. It would then still fire first. These forbidden intervals for different decreases are disjoint, since a larger source interval cannot contain any smaller source. If there are $d$ such decreases and $n_3$ tags on the $3$ axis, the largest $3$ exponent is at least $n_3+d(d+1)/2$ because the $d$ positive targets $b$ are distinct. With $n_5$ tags on the $5$ axis, there are at least $n_3-n_5-1$ such decreases. Departures to the other axis have distinct targets. A departure to tag one or a same-axis increase can account for at most one remaining step because leaving tag one consumes the unique uniform rule. If all tags were smaller than $3^{88}$, then $n_5\le60$, $n_3\ge67$ and $d\ge6$. This forces the largest $3$ exponent to be at least $67+21=88$. Every payload of squared norm 18 has a coordinate of magnitude at least three. Hence the maximum coordinate is at least $3^{89}$, as attained by the trace.

Allowing mixed $3,5$ tags gives a cycle with maximum coordinate $3^{83}$, which takes 132 bits. For $i=1,\ldots,55$ take the first sixteen $c_i$ to be $(1,1,1,1,1,1,1,1,2,1,2,3,3,2,3,2)$ and set the rest to zero. Let $s_i=\sum_{j\le i}c_j$. Append $3^{i+s_i}$, then a mixed tag $3^{c_i}5^{d_i}$ if $c_i>0$, then $5^i$. Within each positive $c$ group, $d_i$ is the sum of $j+1$ over occurrences of $c_j=c$ with $j\le i$. End with $3^{82},1$. Scan mixed thresholds first by decreasing $c$ and then decreasing exponent of $5$. A mixed source cannot enable a larger $c$ group. Within its own group, its guard is $3^{c_i}5^{d_i-i}$ and the next guard requires $d_i+1$ at $5$. For each pure $3$ source the guard exponent is $i+s_{i-1}$, and the next guard exceeds its source exponent. Each pure $5$ source takes its full threshold. Put the uniform reset last. The largest tag is $3^{82}$. The largest mixed tags in the three groups are $3\cdot5^{55}$, $3^2 5^{54}$, and $3^3 5^{43}$. Even multiplied by the largest untagged coordinate, four, these are less than $3^{83}$. The exact replay verifies 128 distinct integer states, the return, and the stated maximum coordinate.

Within this grouped scheme 132 bits are necessary. For $k$ blocks the number of mixed tags is $m=126-2k$. The untagged integer payload has squared norm 18, so its largest coordinate is at least three. A 131-bit bound would imply $k\le 55$ from $5^k$ and $s_k\le 80-k$ from the final pure $3$ tag. Thus $\sum_{c_i>0}(c_i-1)\le k-46$. The loads of groups one and two can be at most 55 and 54. If $k\le 54$, at least $172-3k\ge 10$ mixed tags must belong to group one. Their distinct block weights $i+1$ total at least 65, already exceeding 55. If $k=55$, then $m=16$ and the excess group cost is at most nine. Three or more tags with $c_i\ge 3$ would leave at most six tags outside group one, giving the same contradiction. Otherwise there are at most two tags with $c_i\ge 3$. Compress the sixteen occupied block weights to $2,\ldots,17$ in their original order, decreasing every group load. The total 152 then exceeds $55+54+17+16$. The optimum over general mixed tag orders remains open.

### Five mixed tags at the start of a 126-bit cycle {#ou-native-64-mixed-chain}

The fixed sequence of 128 chiral actions admits a static first-enabled realization with initial integer quaternion $(0,1,1,4)$ and maximum absolute coordinate $27\cdot5^{52}$, which takes 126 bits. The rule numerators and denominators still use the two prime powers in each tag and the native Hurwitz half-unit. For a source with exponent pair $(a,b)$ and destination $(a',b')$, the reduced odd guard is $((a-a')_+,(b-b')_+)$. The native matrices preserve the minimum coordinate valuation at 3 and 5 since their doubled integral matrices have inverse up to multiplication by 4.

Begin the chronological tags with $1$, followed by the five exponent pairs
$$
 (39,15),\quad(35,7),\quad(31,3),\quad(15,2),\quad(7,1).
$$
Next use 53 blocks. The first fifteen group exponents $c_i$ are $(2,1,1,1,1,1,1,1,1,2,2,2,2,3,3)$, and the rest are zero. In block $i$ use $3^{i+s_i}$, then $3^{c_i}5^{d_i}$ if $c_i>0$, then $5^i$. Here $s_i=\sum_{j\le i}c_j$, and $d_i$ is the sum of $j+1$ over the occurrences $j\le i$ of that group. Finish with $3^{78}$ and return to $1$. There are $1+5+106+15+1=128$ distinct tags.

Scan the five initial mixed rules first in chronological order. Their guards are $(4,8),(4,4),(16,1),(8,1),(4,1)$. Each is enabled at its own source and fails at every later initial mixed tag, because it exceeds the corresponding next exponent in at least one coordinate and the tags in this initial chain decrease in both coordinates. Every ordinary mixed tag has 3-exponent at most three. The initial guards therefore fail at those tags, and their two positive exponents exclude every pure tag. Next scan ordinary mixed guards by decreasing 3-exponent and then decreasing 5-exponent, followed by the pure guards in decreasing thresholds within each prime and the uniform guard last. A pure 3 block has threshold $i+s_{i-1}$, with the next threshold exceeding the source exponent. A pure 5 block has threshold $i$. Within each ordinary mixed group, the next guard threshold in 5 equals the current source exponent plus one. This yields the prescribed first-enabled action at every stage.

The replay gives literal signed return after all 128 stages. Distinct tags give distinct squared norms $18t_i^2$, so the period is 128. The largest coordinate occurs at tag $3^2 5^{52}$ on unscaled payload $(2,-3,1,-2)$, using zero-based stage 43. The final pure 3 tag has coordinate height $3^{79}$, and the other tag classes are bounded using unscaled maximum four. The general minimum bit length remains open. [Exact replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/native-64-mixed-chain.py)

The 126-bit bound is sharp in the following family. Start with the unit tag and a chain of $r$ mixed tags decreasing strictly in both exponents, followed by $k$ ordinary blocks of the form just used, then $3^{k+1+\sum_i c_i}$. Each initial guard must have 3-exponent greater than the largest ordinary group $C=\max_i c_i$. The mixed group $C=0$ denotes no ordinary mixed tags. Any static priority realizing the cycle must put each initial chain rule before the next one, since the current source dominates the next source. The current guard must therefore exceed the next source in at least one coordinate.

Suppose the height fits in 125 bits. Every untagged state has largest coordinate at least three, from its squared norm 18. This gives $k\le53$ and $k+1+\sum_i c_i\le77$. The ordinary groups one and two have respective load bounds 52 and 51. To bound the initial chain, start at the last initial mixed tag with minimal possible exponents $(C+2,1)$, since it leads to a pure 3 tag of exponent at least one. From any successor $(a,b)$, the two componentwise minimal predecessors are
$$
 (\max(2a+1,a+C+1),b+1),\qquad (a+C+1,2b+1).
$$
Both maps are coordinatewise increasing. Enumerating these two choices at each of at most eleven steps gives an exact finite lower bound for the largest tag. With $C=1,2,3$, the respective lengths $12,8,6$ already force three times this tag to exceed $2^{125}-1$. Larger $C$ only increases the bound. When $C=0$, there must be at least 20 initial mixed tags to make 128 stages. At least one exponent then more than doubles in at least ten backward steps, which exceeds the bound as well.

Let $m=126-2k-r$ be the number of ordinary mixed tags. For $C=1$, load 52 permits at most eight distinct block weights, since the smallest nine sum to 54. Then $r\ge12$. For $C=2$, the combined load 103 permits at most twelve block weights, since the smallest thirteen sum to 104. Then $r\ge8$. Both lengths are excluded. For $C\ge3$ we have $r\le5$, and the extra group cost satisfies $D=\sum_i c_i-m\le k+r-50$. If $k\le52$ or $r\le4$, at least $m-D\ge9$ tags must lie in group one, exceeding its load. The last case has $k=53,r=5,m=15,D\le8$. Three or more tags with $c_i\ge3$ would leave at most five tags outside group one, again exceeding its load. With at most two such tags, compress the fifteen occupied weights to $2,\ldots,16$ in order. Their sum 135 exceeds $52+51+16+15$. This proves the lower bound throughout this initial-chain family.

### An 86-bit cycle using the control primes 2 and 3 {#ou-native-64-mixed-chain-even-control}

The norm-18 orbit allows 2 as a control prime. To determine the enabled rules at an intended tag times a payload $q\in D_4$, first carry out the native half-unit action on $q$. The result is integral by $D_4$ invariance. It has norm squared 18, so at least one coordinate is odd. At the prime 3, preservation of the minimum valuation follows from the doubled integral matrix and its conjugate having product $4I$. The scalar guard after the native action is therefore the coordinatewise positive part of the source exponent minus the destination exponent, also for the pair $2,3$.

Start with $1$ and then the four exponent pairs for $2^a3^b$
$$
 (46,7),\quad(39,3),\quad(19,2),\quad(9,1).
$$
Use the same ordinary block rule as above, now with 53 blocks and the first sixteen group exponents
$$
 (1,1,2,1,2,2,2,1,3,2,3,3,3,2,1,1).
$$
Set the rest to zero, end with $2^{84}$, and return to $1$. The ordinary mixed-group loads are $52,51,49$. The four initial guards are $(7,4),(20,1),(10,1),(7,1)$. Use the same static priority. Each initial guard exceeds the next source in one coordinate, exceeds all ordinary mixed sources in its first coordinate, and requires both coordinates. The same ordinary threshold argument then selects all 128 actions in order. The exact integer replay gives literal signed return from $(0,1,1,4)$, and the maximum absolute coordinate is $3^{54}$, attained at the last pure-3 block. The final $2^{84}$ tag has payload coordinate height three. All intermediate heights, including candidates using the even scalar tags, are checked by the integer replay linked above.

In the same descending initial-chain family, with 2 as the first control and 3 as the second, 86 bits are necessary. At a putative height $2^{85}-1$, the norm bound gives $k\le52$ and $k+1+\sum c_i\le83$. The first three mixed groups have load bounds $51,51,50$. The preceding bridge recurrence, evaluated with a tag height of at least $3\cdot2^a3^b$, allows at most six initial mixed tags for $C\ge1$. For $C=0$ at least 22 initial tags would be required, exceeding the exponent bound by the doubling condition. For $C\le3$, at least sixteen ordinary mixed entries are needed. The minimum sum of their weights is $2+\cdots+17=152$, exactly the total capacity of the first three groups. Thus $C=3$, $k=52$, $r=6$, and the first block has a positive group exponent. Its first pure tag has exponent at least two. The recurrence with this initial destination already excludes six initial mixed tags. For $C\ge4$, the recurrence allows at most five initial tags, so at least seventeen ordinary mixed tags are required. Retain any seventeen, discarding at least $126-2k-r-17$ units of group cost. The remaining cost is at most $k+r-27\le30$. Compress their weights to $2,\ldots,18$. There can be no group exponent greater than 14 under this cost. The exact recurrence in the replay assigns each weight to a group of sufficient remaining capacity and subtracts that group index from the budget. The initial bounds reject every assignment. This proves the family lower bound.

There is a 49-bit lower bound for arbitrary two-prime scalar tag orders on this fixed orbit. Relabelling any two control primes in increasing order by 2 and 3 preserves the exact guards by the primitive-coordinate argument and can only reduce scalar heights.

In a faithful cycle the exponent pairs and guards are both distinct. Equal tags enable identical rules, and equal guards always compete in the same order. The unit tag contributes the only zero guard. Let $h,v$ count the positive guards on the first and second axes, leaving $127-h-v$ mixed guards. Let $A,B$ be the respective maximum exponents permitted by the height bound. Sort the pure second-axis guards by increasing drop $g_i$. The source of $g_{i+1}$ enables $g_i$, so the source of $g_i$ must have second exponent at most $g_{i+1}-1$ to avoid mutual enabling. Its destination exponent is at most $g_{i+1}-g_i-1$. The last destination exponent is at most $B-g_v$. The sum of second exponents at these $v$ destinations is at most $B-v$. Interchanging the axes gives a bound of $A-h$ on the first exponents at the pure first-axis destinations.

At least $\max(0,2v-B)$ of the pure second-axis destinations lie on the first axis. If exactly $s$ do, charge the other $v-s$ destinations using the largest $v-s$ first exponents among distinct feasible labels with positive second exponent. Every positive first-axis destination is itself the source of a pure first-axis guard. Cancel this guard's first-axis drop against the destination's contribution to the rise budget. The uncancelled part from the $s$ axis labels is at most $A-h$ by the first-axis bound. At least $t=\max(0,h-s)$ pure first-axis drops remain, so the net contribution after all pure first-axis drops is at most $A-h-t(t+1)/2$. It is also bounded by the sum of the largest $s$ first-axis exponents minus $h(h+1)/2$. Use the smaller bound and maximize over feasible $s$, with at most one unit destination. For $s=0$ the contribution is just $-h(h+1)/2$. Interchanging the axes gives the second budget.

At 48 bits the feasible tags and guards lie in $2^a3^b\le (2^{48}-1)/3$ because every untagged payload has a coordinate of magnitude at least three. For nonnegative weights $u,w$, the mixed drops cost at least the sum of the $127-h-v$ smallest distinct mixed costs $ua+wb$. Total rises equal total drops, so that sum must fit in the two weighted budgets plus the maximum of $ua+wb$ over one feasible destination of the zero guard. The integer replay checks all $h,v$ and weights up to 16 with greatest common divisor one. The inequalities exclude all cases. The unrestricted optimum remains between 49 and 86 bits.

### A neighbourhood excluded at 125 bits for controls 3 and 5 {#ou-native-64-mixed-nearby-obstruction}

Let $v^*$ be the exponent table of the 126-bit witness above. Every realization of the same 128 actions with controls 3 and 5, the same seed and maximum coordinate at most $2^{125}-1$ has

$$
\sum_{i=0}^{127}\|v_i-v_i^*\|_1\ge11.
$$

The bound allows any static priority. The independent calculation on two small supports first showed that six units of change are necessary. The replay here excludes every table within distance ten using all stages and the exact payload heights.

From a proposed table, draw $i\to j$ for $i\ne j$ when source $i$ enables rule $j$. Every suitable priority places $i$ before $j$, so a directed cycle excludes the table. A repeated tag also excludes it, because the two sources enable the same rules. For two control coordinates it suffices to rule out mutual enabling. An independent proof takes a shortest directed cycle of length at least three and chooses a vertex $r$ whose first source exponent is least on the cycle. Write $p,r,s$ for its predecessor, itself and successor. The guards $g_r,g_s$ are both bounded by $v_r$, so their first coordinates are bounded by every cycle source. The edges $s\to r$ and $p\to s$ would shorten the cycle. Their failures must be in the second coordinate. Since $g_s\le v_s$ and $p$ enables $g_r$, this forces $(g_s)_2\le(v_s)_2<(g_r)_2\le(v_p)_2<(g_s)_2$, a contradiction. Thus a static priority exists exactly when mutual enabling is absent. At stages $i,j$ this is the disjunction of four strict inequalities, one per coordinate in each direction. For example, rule $i$ fails at source $j$ in the first coordinate exactly when $a_i\ge a_{i+1}+a_j+1$. The other three inequalities follow by exchanging the two coordinates and the two stages. To complete a partial assignment, start from $v^*$ and hold the changed entries fixed. Choose any existing violation. An excessive height requires editing that stage, repeated tags require editing at least one of the two stages, and mutual enabling requires changing at least one of the two stages or one of their chronological successors. These are the entries on which the offending tests depend. Branch on those stages, enumerating their nonnegative exponent pairs within the remaining distance and the exact height limit. The initial exponent pair remains $(0,0)$. A final feasible table would survive at least one branch at every step, since any violation must change on its support. The integer replay visits 796615 distinct partial assignments and exhausts the search at radius ten. The global 125-bit existence question for these controls remains open. [Exact replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/native-64-mixed-nearby-obstruction.py)

## Tensor compensation for the 144-class central-sign quotient

`MODEL / ARGUED` Let $G$ be the signed bilateral Hurwitz group and $P=G/\{I,-I\}\cong A_4\times A_4$ its central-sign quotient. For a normalized signed section $S$, write $S_g S_h=c(g,h)S_{gh}$ with $c(g,h)=\pm1$. Require a finite auxiliary space $E$ and unitary $K_g$ on $E$ such that $S_g\otimes K_g$ is a representation of $P$. The choice $K_g=S_g$ works in dimension four.

On the subgroup $N=V_4\times V_4$, two left and two right coordinate half-turns give two anticommuting pairs. Within a pair the signed lifts square to $-I$, and operators from different pairs commute. These relations also hold for $K$. The first member of each pair, multiplied by $i$, gives commuting Hermitian involutions. The second members biject their four joint eigenspaces by the two sign flips. Hence the auxiliary dimension is a multiple of four, and the auxiliary operators on $N$ have no common invariant ray. Identifying the four joint eigenspaces by the same flips puts $K_h=S_h\otimes I$ for $h\in N$, with the phase-normalized products spanning the full four-dimensional matrix algebra on the first factor. For general $g$, normality of $N$ and the common multiplier give identical conjugation actions by $K_g$ and $S_g\otimes I$ on this algebra. Thus $K_g=S_g\otimes T_g$, where $T$ is an ordinary representation of $P/N\cong C_3^2$ on the multiplicity space. It diagonalizes into characters.

Consider the equal superposition of all 144 labels and a common auxiliary input $\eta$. After factoring out the prescribed $S_g$ and discarding the auxiliary space, the fidelity with the ideal superposition is $\|144^{-1}\sum_g e^{i\theta_g}K_g\eta\|^2$ for any calibrated label phases $\theta_g$. By taking the inner product with a unit analyzer and using the character decomposition, the norm is at most the maximum of $\mathbb E_g|\langle v,S_g w\rangle|$ for unit four-dimensional $v,w$. Indeed, each multiplicity component contributes that bound times the product of its two input norms, and these products sum to at most one.

In the Bell encoding, put $p_g=|\langle v,S_g w\rangle|^2$, and let $a,b\in[0,1]$ be the squared local Bloch lengths of $v,w$. The two local tetrahedral rotations are independent. Their mean is zero and their covariance is $\mathbb E R_{ij}R_{kl}=\delta_{ik}\delta_{jl}/3$, by even sign flips and cyclic coordinate permutations. The pure-state correlation matrices have squared norms $3-2a$ and $3-2b$. Expanding the overlap in the Pauli tensor basis therefore gives $\mathbb E p_g=1/4$ and variance $(9-6a-6b+10ab)/144\ge1/48$.

For $t=\sqrt2/3$ the polynomial $t+(x-t^2)/(2t)-(x-t^2)^2/(2t(1+t)^2)$ majorizes $\sqrt x$ on $[0,1]$. Their difference equals $(\sqrt x-t)^2/(2t)$ times $1-(\sqrt x+t)^2/(1+t)^2$. The polynomial has negative quadratic coefficient and $\mathbb E p_g^2\ge1/12$. The two-point law with weights $27/28$ at $2/9$ and $1/28$ at $1$ has the comparison moments and attains the pointwise bound at both supports. It follows that $\mathbb E_g\sqrt{p_g}\le(1+9\sqrt2)/28$. Measuring the projector onto the ideal label output witnesses a half diamond distance of at least $(621-18\sqrt2)/784>3/4$ for the compensated channel with the auxiliary space discarded.

### Exact joint-return error for the prescribed signed lifts

Allow any ordinary unitary representation $U$ of $P$ and an isometry $J$ of the four-mode system into its space. The minimum of $\max_g\|U_gJ-\lambda_g JS_g\|$ over $U,J$ and calibrated label phases $\lambda_g$ is $2/\sqrt3$. Put $t_g=\operatorname{Tr}(S_g^\dagger J^\dagger U_gJ)/4$. The normalized trace of the squared residual is $2-2\operatorname{Re}(\overline{\lambda_g}t_g)$, giving a norm lower bound. On the normalized vector $\eta=2^{-1}\sum_i e_i\otimes Je_i$, the auxiliary action $\overline{S_g}\otimes U_g$ has expectation $t_g$ and inverse multiplier. Restricted to $N$, its Pauli factors are copies of the four-dimensional representation above. Thus $t_g$ on $N$, up to phase, is a Pauli expectation in one two-qubit density matrix.

Use the Peres–Mermin square with rows $(XI,IX,XX)$, $(IY,YI,YY)$ and $(XY,YX,ZZ)$, writing juxtaposition for tensor products. The six row and column products are $I$ except the last column, with product $-I$. For any commuting triple $ABC=\sigma I$, if the signs of its three expectations have product different from $\sigma$, their simultaneous opposites form a legal joint result. Its probability is $(1-|\langle A\rangle|-|\langle B\rangle|-|\langle C\rangle|)/4$, obtained from the joint projector for the first two signs. If all nine expectation moduli exceeded $1/3$, each context would enforce the correct product sign. Multiplying the six signs would give both $1$ and $-1$. Therefore some $|t_g|\le1/3$.

For attainment take the ordinary representation $S_g\otimes S_g$ with a fixed product auxiliary state in the Bell encoding. The local Bloch vectors have all three component moduli $1/\sqrt3$. Each local Hurwitz overlap has modulus $1$ or $1/\sqrt3$. In the first case its phase is a multiple of $\pi/3$. In the second case its phase is an odd multiple of $\pi/6$. The bilateral overlaps of modulus $1$ or $1/3$ thus calibrate exactly on the six-root phase grid. Those of modulus $1/\sqrt3$ round within $\pi/6$, retaining calibrated real part at least $1/2$. The largest joint error is $\sqrt{2-2/3}=2/\sqrt3$ even with these six allowed phases.

The same bound and attainer apply to the 48 projective classes allowed by strict words on the registered lift $1$, since they contain $N$. The nine Pauli labels above have equal two-address schedules in row order $(11,273)$, $(13,30)$, $(13,3)$, $(11,2310)$, $(13,385)$, $(13,455)$, $(13,273)$, $(11,715)$ and $(11,2)$. Both successive overlaps equal $1/2$ on the registered lift. The attainment uses a separate complex auxiliary state, whose literal first-letter overlap modulus is $1$, $1/\sqrt3$ or $1/3$. [Strict words on the registered lift](appendix-g-two-route-arrival-and-proper-time.md#ou-waist-strict-guard-zero-replay)

### Strict timing on the evolving product auxiliary

In the tensor realization $K_g=S_g$, also require full complex overlap $1/2$ on the evolving pure product auxiliary at every literal exposure. In coordinates that absorb right conjugation, the local Bloch vectors $r,s$ give first-letter overlap $(1+xy+i(y-x))/4$ for trigram projections $x=a\cdot r$ and $y=b\cdot s$. The guard requires $x=y=\pm1$. A nonaxial unit vector admits at most one trigram with dot product $1$. Indeed, after reflecting the first trigram to $(1,1,1)$, a second solution that flips one coordinate forces that coordinate to vanish. Sum one and squared norm one on the other two then give an axis. Flipping two forces the unchanged coordinate to equal one. Flipping all three changes the sign of the dot product.

At every step the accumulated action conjugates the alphabet and pulls both guards back to the initial states. A nonaxial factor therefore remains in a single local subgroup of order at most three. Covering the 48 classes requires two axial factors. Exact multiplication of the jointly admitted relative letters gives counts at lengths zero through four. Aligned axes give signed counts $(1,16,70,94,96)$ and projective counts $(1,16,44,48,48)$. Opposite axes give $(1,8,45,92,96)$ and $(1,8,39,48,48)$. Distinct axes give $(1,12,59,94,96)$ and $(1,12,44,48,48)$. Hence the minimal common length is three for projective classes and four for prescribed signed endpoints. A local Pauli half-turn perpendicular to either axial reference has zero auxiliary overlap. Choosing a scalar sign to make every other calibrated real overlap nonnegative attains worst joint error $\sqrt2$ in this guarded product model.

An entangled pure auxiliary satisfying both guards gives a smaller attained error. In the complexified quaternion basis use
$$
\eta=\frac{(4,\ 1+i\sqrt3,\ 2+2i\sqrt3,\ 3-i\sqrt3)}{\sqrt{48}}.
$$
The coefficient matrix in Bell coordinates sends the quaternion basis to $(I,-iX,-iY,-iZ)/\sqrt2$. Its numerator has determinant $12+4i\sqrt3$, so the state has Schmidt rank two. Direct substitution gives the six common first addresses $2,5,42,715,6006,15015$. Conjugating back to the two initial states at each step gives signed endpoint counts $(1,6,29,78,96)$ and projective counts $(1,6,25,48,48)$. The 48 classes can therefore use a common three-step duration, and every prescribed signed endpoint has a four-step schedule. For $z_g=\langle\eta,S_g\eta\rangle$, the best real overlap on the six-phase grid is $\max(|\operatorname{Re}z_g|,(|\operatorname{Re}z_g|+\sqrt3|\operatorname{Im}z_g|)/2)$. Exact multiplication on the 48 classes gives a minimum of $1/6$. The resulting joint-return error is $\sqrt{5/3}$. The optimal value over all entangled references with both guards remains open.

The additional guard forces a strict gap above $2/\sqrt3$, even allowing mixed auxiliaries or spectator purification. If all 15 nonidentity Pauli expectations have modulus at least $1/3$, each inconsistent commuting triple forces its opposite-sign joint projector to annihilate the density's support. Of the $2^{15}$ sign patterns, the exact singular-sum test leaves 640. They are precisely the signed Pauli permutations of the all-positive pattern generated by local Hadamard gates, phase gates and controlled NOT. For the all-positive pattern, three negative-product triples cover the nine correlations and force each to $1/3$. The density is supported on the two equal-sign product eigenvectors of $(X+Y+Z)/\sqrt3$ on each side. Its off-diagonal coefficient vanishes by the two transverse correlations, so the remaining six local coefficients all equal one parameter $c\in[1/3,1/\sqrt3]$. Every other pattern is its Clifford conjugate. The real and imaginary guard conditions for the 24 candidate first letters then reduce to two linear equations in $3c$ per pattern and address. Exact rational comparisons show that none is solvable in $[1,\sqrt3]$. The union of the first-letter guard sets is compact. Thus the largest minimum Pauli overlap under a common first guard is strictly less than $1/3$.

A density over $\mathbb Q(\sqrt3)$ gives a stronger construction with spectator purification. Set $m=1797/10000$, $b=4127/20000$, $d=3303/10000$, $a=2m/\sqrt3$ and $c=1-m-d$. In the conjugated right Pauli convention the local vectors are $(a,-a,-a)$ and $(-a,-a,-a)$, with correlation rows $(-m,-b,-c)$, $(4m,b,-d)$ and $(m,-2m,m)$. The four leading principal minors are positive and the partial transpose has negative determinant. The six common first letters are $13,42,66,455,715,2310$. Exact multiplication reaches all 48 projective classes at length three and all 96 signed endpoints at length five. The minimum six-phase real overlap on these classes is $m$. A four-dimensional spectator purifies this density with the same overlaps, giving error $\sqrt{8203/5000}$.

The spectral certificate excludes all nonsingular sign patterns whenever every Pauli magnitude is at least $3/10$. In fact, for $n$ forbidden projections and their fourfold sum $M$, the leading minors of $8M-nI$ are positive, whereas the expected value of $M$ would be at most $3n(1/3-3/10)=n/10$. For each of the remaining 640 patterns use simultaneous proper signed coordinate permutations to send its geometrically admitted first letter to address $2$. Those permutations preserve all Pauli magnitudes and the registered lift. In the standard Pauli basis let $H$ and $A$ have expectations $4\operatorname{Re}\langle G\rangle-1$ and $4\operatorname{Im}\langle G\rangle$ for that address, reflecting the right $Y$ sign when expanding the complex-conjugate factor.

For each sign pattern $s$, exact Gaussian-integer determinant tests give
$$
\frac3{10}I-\sum_j w_j s_j P_j-u(H-I)-vA
-\frac4{1250}(|u|+|v|)I \succ 0
$$
for certified rational $u,v$ and normalized nonnegative weights $w_j$. Under a common first guard with error at most $1/1250$ in each quadrature, the shifts can lose at most $4(|u|+|v|)/1250$ in expectation. If all Pauli magnitudes were at least $3/10$, taking the expectation would contradict the strict matrix inequality. Thus the worst joint-return error under exact double guards is at least $\sqrt{7/5}$. The interval test of the saturation families also excludes a common first letter when each Pauli magnitude is at least $1/3-1/400$ and the guard tolerance is $1/300$ in each quadrature.

With the same affine family, write $F=(\det(4\rho),\partial_b\det(4\rho),\partial_d\det(4\rho))$. Its unique root in the box of radius $10^{-9}$ centered at $(0.179717834162,0.206352442527,0.330297123611)$ gives the exact optimum of this family. The rational interval check gives a contraction into the box and positive first three leading minors. At the root the remaining determinant vanishes, so the density is positive semidefinite of rank three. Its 48 scores are at least $m$, with equality on a real Pauli label. For a kernel vector, the two derivative equations force zero expectations of the $b$ and $d$ coefficient matrices. Evaluating at the strictly positive $4\rho(0,0,1/2)$ then forces the kernel expectation of the $m$ coefficient matrix to be negative. All larger $m$ therefore violate positivity in this family.

The six-phase lower bound on error improves when the generating addresses are considered together. A score at least $7/25$ requires magnitude at least $7/25$ on the two-body Pauli labels and at least $(23/20)(7/25)$ on the local Pauli labels. The latter are purely imaginary, so six-phase calibration retains a factor $\sqrt3/2$. If $n$ contexts have forbidden joint outcomes and $k$ of these contain two local labels, the expectation of four times their projector sum $M$ is at most $(40n-21k)/250$. Exact positivity of $250M-(40n-21k)I$ excludes all patterns outside the 640 Clifford patterns.

The admitted relative letters must include one of the 188 triples of inverse pairs that generate all 48 classes. They reduce to ten triples under simultaneous proper signed permutations of the three imaginary coordinates. For every triple representative and surviving sign pattern, the exact certificate supplies nonnegative Pauli weights $w_j$ with positive sum and six real guard coefficients $u_l$. With $C_l$ the two quadratures per letter scaled by four, $h=(1,0,1,0,1,0)$ their stated targets after subtracting the scalar part, and $\alpha_j$ equal to $23/20$ for local labels and $1$ otherwise, the certificate verifies
$$
\frac7{25}\sum_j \alpha_j w_j I
-\sum_jw_j s_j P_j -\sum_lu_l(C_l-h_l I)
-\frac4{2500}\sum_l|u_l|I\succ0.
$$
All four leading minors are checked after clearing denominators. Taking the expectation contradicts the score assumption even when each unscaled auxiliary guard quadrature differs from its target by at most $1/2500$. The worst joint-return error under exact double guards and six allowed phases is therefore at least $6/5$.

Including the half-unit phase branches gives the stronger bound $\sqrt{37}/5$. At score threshold $13/50$, the spectral filter instead checks $500M-(110n-39k)I$, leaving 6976 sign patterns. For a half-unit overlap $x+iy$ the six allowed real scores are $\pm x$ and $(\pm x\pm\sqrt3y)/2$. Replacing $\sqrt3$ with $7/4$ only raises their maximum. At least one of these six rational affine expressions would therefore have to reach $13/50$ at each selected half-unit label. The certificate covers the remaining sign patterns by their nonzero Pauli weights, and branches over all six options where an additional phase constraint is needed. Each terminal matrix includes the selected affine phase inequalities with nonnegative weights, in addition to the weighted Pauli inequalities and the three guard shifts. Its four leading minors remain strictly positive with error $1/300$ in each unscaled auxiliary guard quadrature. This rules out score $13/50$ over the 48 classes. The interval root above gives an attained score near $0.179717834162$, with the unrestricted reference optimum under these guards still open.

A further certificate lowers the excluded score to $6/25$. It checks the spectral matrix $125M-(35n-9k)I$, leaving 10816 sign patterns. The ten triple representatives and the half-unit phase disjunctions cover these patterns, and all integer leading minors stay positive with error $1/4000$ in each auxiliary guard quadrature. Consequently the worst return error under both exact guards and six correction phases is at least $\sqrt{38}/5$. The $13/50$ certificate admits the larger tolerance $1/300$.

The full phase-branch certificate excludes score $21/100$ with tolerance $1/8000$ in each auxiliary guard quadrature. Its spectral filter is $1000M-(370n-63k)I$ and leaves 19456 sign patterns. The exact endpoint certificate verifies phase coverage and positive integer minors for all ten generating representatives.

A rational density in the standard Pauli basis gives a higher attainable score. Order the Pauli products row by row in $(I,X,Y,Z)^2$ and omit $II$. Take their expectations to be $(-1187,-3561,1187,-1187,1033,1828,1269,1187,1270,-1827,1032,1187,-1108,-1345,1108)/5000$. Its four leading principal minors are positive and its partial transpose has negative determinant. Its common first addresses are $2,130,165,182,231,15015$. They give all 48 projective classes in three steps and all 96 signed endpoints in five. The six-phase minimum is $1187\sqrt3/10000$. The subsequent $26/125$ threshold uses the spectral matrix $625M-(235n-39k)I$. The same 19456 sign patterns and ten generating representatives pass the exact phase-branch certificate with $1/10000$ tolerance per auxiliary quadrature. The generating guard sets form a finite union of compact density sets, and the score is continuous. The maximum is attained. With spectator purification the optimal worst joint-return error therefore satisfies $\sqrt{198/125}<\varepsilon_{\mathrm{opt}}\le\sqrt{2-1187\sqrt3/5000}$.

A sharper rational phase envelope uses $1351/780>\sqrt3$ and the local Pauli factor $11547/10000<2/\sqrt3$. At threshold $103/500$, the spectral filter $2500000M-(955000n-159341k)I$ leaves 24640 patterns. All ten generating representatives pass the exact branch test with tolerance $1/200000$ per auxiliary quadrature.

In the same standard Pauli basis, the vector $(-237802,-713406,237802,-237802,205944,365951,251879,237802,251880,-365950,205943,237802,-222163,-268099,222163)/10^6$ specifies a positive definite density with negative partial-transpose determinant. It keeps the same six common addresses and both common schedule lengths. The exact minimum six-phase score rises to $118901\sqrt3/10^6$, which gives the tighter bound $\sqrt{397/250}<\varepsilon_{\mathrm{opt}}\le\sqrt{2-118901\sqrt3/500000}$. The exact optimum remains open.

[Integer upper-bound replay](https://github.com/the-omega-institute/trureturing-experiments/blob/12885217fc7c6894ea230870c633f733fce728e9/experiments/ch39-omega-research/replay/native-quotient-guard-gap-replay.py) · [Exact density and schedule replay](https://github.com/the-omega-institute/trureturing-experiments/blob/12885217fc7c6894ea230870c633f733fce728e9/experiments/ch39-omega-research/replay/native-quotient-tensor-coherence-replay.py)

## The exact six-phase optimum with both evolving guards

Keep the compensation $K_g=S_g$, the two strict overlaps $1/2$, and the six scalar corrections. The maximum of the minimum calibrated score over the 48 projective classes is $m_*=0.205942949254405\ldots$. The associated worst joint-return error is $\sqrt{2-2m_*}$. A rank-three reference attains it and can be purified with a three-dimensional spectator.

Order the nonidentity Pauli products by $(I,X,Y,Z)^2$ and set
$$
x=(-a,-3a,a,-a,m,b,c,a,c,-b,m,a,-d,-e,d),
\qquad
a=2m/\sqrt3,\quad c=3m-b,\quad d=1-2m-b,\quad e=1-2b.
$$
Write $G(m,b)=I+\sum_j x_jP_j$. The exact pair $(m_*,b_*)$ is the unique joint zero of $\det G$ and $\partial_b\det G$ in the coordinate box of radius $10^{-11}$ about $(0.205942949254405,0.365951020051047)$. The rational interval check gives a contraction into the box and proves positivity of the first three leading minors. The zero determinant gives a positive semidefinite matrix of rank three. The reference $G/4$ satisfies both guards at the six common relative addresses $2,130,165,182,231,15015$. Their products reach all 48 projective classes at the common length three. Exact phase comparisons give score at least $m_*$ on each class, with equality at $X\otimes X$.

For the upper bound, use the rational cutoff $q=10297147/50000000<m_*$. Any score above $m_*$ satisfies the necessary inequalities at $q$. The spectral sign test retains 24,640 Pauli sign patterns for the ten generating triple representatives. The local Pauli factor $1154700538/10^9<2/\sqrt3$ gives a necessary Pauli inequality. The upper estimate $18817/10864>\sqrt3$ gives a necessary disjunction over the six real phase expressions at a half-unit. The certificate uses 2,982 direct sign certificates and 172 phase trees. Positive definite Gaussian-integer matrices exclude every terminal case except twelve leaves. All twelve use two actual positive real half-unit expressions.

The twelve leaves share one algebraic certificate. The replay matches their prescribed guard equalities and seven score inequalities to the canonical leaf via independent proper rotations of the two Pauli triples, conjugation followed by exchange of factors, and simultaneous spin flip. These maps preserve positive semidefiniteness. The match is on the rows used by the certificate. The canonical guards have representative addresses $2,182,130$. Its required score rows use $IZ,-XI,XX,YI,YZ$ with the local factor $\sqrt3/2$ and the two real half-unit overlaps with trigram pairs $(-1,-1,-1)/(-1,-1,1)$ and $(-1,-1,1)/(1,1,-1)$.

At the isolated root, put $A=\operatorname{adj}G(m_*,b_*)$. This positive semidefinite matrix is supported on the kernel of $G(m_*,b_*)$. The negative Pauli coefficients $-\operatorname{tr}(AP_j)$ equal a positive combination of the seven score normals plus a real combination of the six guard normals. To verify the identity, solve its first thirteen rows. The two residuals are $\tfrac12\partial_b\det G$ and zero. Exact interval evaluation proves positivity of all seven score multipliers. For another feasible $G'$, the guard differences vanish. A score strictly above $m_*$ makes the weighted sum of the seven score differences positive, which would imply $-\operatorname{tr}(A(G'-G(m_*,b_*)))>0$. Positivity of both $A$ and $G'$ and the equality $\operatorname{tr}(AG(m_*,b_*))=0$ exclude that possibility. The same bound therefore holds at every algebraic leaf.

[Exact global optimum replay](https://github.com/the-omega-institute/trureturing-experiments/blob/be8aea81090e5b7a6f1579630b35001b680fcd1d/experiments/ch39-omega-research/replay/native-quotient-exact-optimum-replay.py)

### Optimal rank and the signed Landau readout

Equality in the algebraic bound makes the seven selected score constraints tight. It also forces the candidate difference $H$ to satisfy $H\operatorname{adj}G_*=0$. The guard and score equations leave two homogeneous directions. The real and imaginary parts of the first diagonal entry of $H\operatorname{adj}G_*$ have nonzero determinant on those directions by exact interval evaluation. Hence the canonical leaf has a unique optimizer. Its images under the leaf maps cover all optimizers and preserve rank. Every optimum therefore uses a rank-three reference and a pure preparation requires a spectator of dimension at least three.

[Equality and rank replay](https://github.com/the-omega-institute/trureturing-experiments/blob/623bfe09e4df8c2023428f570d9f9250657a2056/experiments/ch39-omega-research/replay/native-quotient-optimal-rank-replay.py)

The two optimal references $\rho_+=G_*/4$ and $\rho_-=(Y\otimes Y)\overline{\rho_+}(Y\otimes Y)$ have the same strict schedules and calibrated score at every label. The antiunitary conjugates each literal return overlap. It thus preserves the real guard and the maximum over the six conjugation-invariant correction phases. The states have trace distance $2\sqrt{11/3}\,m_*$, since their difference consists of the two commuting local Bloch terms with norms $\sqrt3\,a$ and $\sqrt{11}\,a$.

The literal programs $(231,231,231)$ and $(231,715,2)$ take three steps and close at the same signed registered lift. They implement $I$ and $Z\otimes Z$. The replay checks the two forward programs and both forward-then-adjoint concatenations on both evolving references. With scalar contrast $D$ in the signed Landau tester, the relative residual has square $I$. The corrected per-mark response is $e^{-i\gamma D}$ in both states, giving the same signed prime-power coefficient after taking the RH-input limit. The additional literal probe $(231,231,7,30,429)$ implements $iI\otimes Y$. Its expectations are $-3ia$ and $3ia$, so its calibrated imaginary component separates the alternatives at absolute error below $3a$. This construction uses the controlled native comparison on the same register.

[Matched programs and signed probe replay](https://github.com/the-omega-institute/trureturing-experiments/blob/623bfe09e4df8c2023428f570d9f9250657a2056/experiments/ch39-omega-research/replay/native-quotient-landau-spin-flip-replay.py)

## Exact guarded phases using the rank-three purification {#ou-native-purifier-phase-control}

Keep the signed registered lift $1$, both strict overlaps $1/2$, and the canonical rank-three optimum $\rho$ above. Supply coherent unitary control of its three-dimensional purification. Each literal address acts on the registered lift and the original auxiliary by its native operator, while a programmed unitary acts on the purification. The auxiliary guard is imposed on the full purified state.

For a relative letter $g$ passing the registered guard, let $M_g=\sqrt\rho S_g\sqrt\rho$ on the support of $\rho$. In a Schmidt basis the joint overlap is $\operatorname{tr}(M_g U^\mathsf{T})$, with $U$ the purification update. Its attainable values fill a disk of radius $\|M_g\|_1$. A singular value decomposition gives the maximum, and a cyclic permutation with zero diagonal gives zero in the same singular bases. Connectedness of the unitary group and multiplication by a scalar realize all intermediate moduli and phases. The guard is feasible precisely when $\|M_g\|_1\ge1/2$.

The exact interval replay admits 22 addresses out of the 24 registered-legal first letters, excluding $13$ and $2310$. It replaces $\rho$ by a rational positive density $\rho_c$ with $\|\rho-\rho_c\|_1<10^{-7}$. The Powers–Størmer inequality and the Hilbert–Schmidt product bound change the trace norm of the overlap matrix by less than $2\sqrt{10^{-7}}<1/1000$. Polynomial sign changes isolate three squared singular values of the rational sample in disjoint intervals. The exact trace bounds the remaining value. Each resulting interval separates from $1/2$. The spin flip gives the same threshold classification. For a separate factored orientation update on these preparations, the six ordinary common letters have raw overlap $1/2$ and each of the remaining eighteen has squared modulus below $6/25$. A factored orientation update thus preserves the guard only on one of the six letters and with orientation overlap equal to one.

### Exact phase generation with two native letters

Use the common letter $g=2$ and its inverse. The replay proves that $\rho(S_g\rho S_g^\dagger-S_g^\dagger\rho S_g)\rho$ has positive first diagonal entry. Thus $M=M_g$ is nonnormal. The two Hermitian parts of $M^\mathsf{T}$ are linearly independent, and their real span excludes identity, since either failure would make them commute.

The guard set $\mathcal K=\{U\in U(3):\operatorname{tr}(MU^\mathsf{T})=1/2\}$ contains identity. The implicit function theorem gives a seven-dimensional tangent space $T$ there by the two real guard equations. The exclusion of identity from the Hermitian constraint span makes $T$ contain a direction with nonzero trace. Its generated Lie algebra $\mathfrak l$ has $\dim(\mathfrak l\cap\mathfrak{su}(3))\ge6$. If that intersection were proper, its orthogonal complement inside $\mathfrak{su}(3)$ would have dimension one or two and would be invariant under the adjoint action. The action on that complement has image of dimension at most one. Its kernel of dimension at least five would centralize a nonzero traceless skew-Hermitian matrix, whose centralizer in $\mathfrak{su}(3)$ has dimension at most four. Therefore $\mathfrak l=\mathfrak u(3)$.

Let $G_c$ be the subgroup generated by $\mathcal K$ and their inverses. The span of $\operatorname{Ad}_P T$ over $P\in G_c$ is invariant under brackets with $T$, by differentiating the smooth curves through identity in $\mathcal K$. It consequently equals $\mathfrak u(3)$. Choose nine independent conjugated tangents and multiply their corresponding curves. The inverse function theorem puts a neighborhood of identity inside $G_c$, so connectedness gives $G_c=U(3)$ by finite products.

One element $U\in\mathcal K$ is implemented by the literal two-step loop $(g,g^{-1})$ with relative purifier updates $(U,I)$. Its first guard holds by definition, and its second uses the conjugate of the ordinary real half overlap. The updates $(I,U^\dagger)$ implement the inverse on the same two native letters using the conjugate of the defining guard. At a prior purifier prefix $P$, the hardware update for a relative $U$ is $PUP^\dagger$. Every loop returns the original native operators to identity. Select the final purifier operator $e^{i\theta}I$. A stationary comparator uses the same number of native loops with identity purifier updates. Both paths have equal native duration and the same signed final lift and auxiliary ray. Their difference is the prescribed scalar. Each crossed actual adjoint preserves the strict guards because the starting joint states of the reversed branches differ only by a scalar. The local product neighborhood gives a uniform finite loop count for the full phase circle by dividing each angle and repeating the same template.

The model equips the rank-three purification with independent coherent control and preserves the programmed relative phase of the two branches. Physical timing requires the purifier drives to fit the identical overlap-clock steps. Synchronizing this exact native phase port with the actual continuous S-arc and the height-marked RH comparison remains an implementation condition.

[Purification guard replay](https://github.com/the-omega-institute/trureturing-experiments/blob/432911d149fdc99a7afedc11ab842fd8845f1150/experiments/ch39-omega-research/replay/native-purifier-guard-replay.py) · [Factored update comparison](https://github.com/the-omega-institute/trureturing-experiments/blob/432911d149fdc99a7afedc11ab842fd8845f1150/experiments/ch39-omega-research/replay/s-arc-path-charge-port-replay.py)

## Identifying optimal references from the strict address set

In the exact double-guard six-phase model, every optimum is an image of the isolated rank-three reference under the positivity-preserving transformations in the global certificate. These act on the standard Pauli coordinates by independent proper signed permutations, conjugate exchange of the factors, and spin flip. Applying these transformations to the reference gives 1152 distinct candidates. The replay uses the linear basis $1,m_*,b_*,a$ with $a=2m_*/\sqrt3$ and the rational root enclosure. Each nonzero comparison in the enumeration has a strict interval sign.

For a candidate, test the 24 first addresses allowed by the registered lift for both auxiliary guard quadratures. Keep the candidates whose admitted relative products reach all 48 projective classes. The exact enumeration gives 120 distinct admitted sets, each with six addresses and exactly two candidates. The Pauli scores and the 32 half-unit phase scores are at least $m_*$ at both candidates, so each is an optimum. The two candidates have identical correlations and opposite local Bloch vectors under spin flip.

The relative products are literal schedules under conjugation. If $P$ is the prefix and $h$ an admitted relative move, choose $g=PhP^{-1}$. Quaternion conjugation preserves the half-unit alphabet. Thus $S_gS_P=S_PS_h$ on the registered real quaternion and on the complex four-mode auxiliary, where $S_{L,R}=U_L\otimes\overline{U_R}$. Orthogonality on the first carrier and trace cyclicity on the second give the initial overlaps exactly. Consequently the known six-address set can be used to choose an actually guarded word with endpoint $\pm iI\otimes Y$ in at most three legs. Its sign is known from the word. The signed imaginary quadrature then gives the $I\otimes Y$ Pauli moment. That moment takes opposite values in the two candidates, with absolute value $a$ or $3a$. In this calibrated model the strict address set and one signed quadrature determine the full reference.

For every excluded first address of every optimum, the exact interval calculation shows that at least one guard residual has absolute value greater than $1/100$. Thus quadrature errors below $1/200$ suffice to identify the address set with the threshold $1/200$. The final signed quadrature distinguishes the two states for absolute error below $a$. The measurement contract supplies the labelled guard readings and a calibrated signed phase. The quadratic Landau statistic leaves the spin-flip ambiguity.

Exactly ten binary guard tests are necessary and sufficient in the worst case to identify the set when tests can adapt to earlier answers. Each address and its inverse give the same pass bit, so there are twelve distinct tests. For a remaining family $C$ and a test with passing family $A_j$, the worst optimal depth is zero for $|C|=1$ and otherwise is one plus the minimum of $\max(d(C\cap A_j),d(C\setminus A_j))$ over tests that split $C$. The exact recursion on the 120 sets gives depth ten. This count concerns the pass bits. The signed quadrature supplies the additional orientation.

At length three each address set admits words for the identity and both signs of the $iI\otimes Y$ endpoint. Let the calibrated overlaps from the stationary and the chosen signed probe words be $z_0=e^{i\alpha_0}$ and $z_1=i r e^{i\alpha_1}$, where $r$ is the moment with the known endpoint sign included. If the relative phase error satisfies $|\alpha_1-\alpha_0|\le\eta<\pi/2$, then $\operatorname{Im}(z_1\bar z_0)$ has the sign of $r$ and magnitude at least $|r|\cos\eta$. If the two complex readings have absolute errors at most $\delta$, the product error is at most $\delta(1+|r|)+\delta^2$. This proves a deterministic test whenever that error is below $|r|\cos\eta$. At $\eta=\pi/2$ the two orientations can agree in both readings. Equal duration supplies a setting for the stationary comparison. A bound on relative scalar drift is part of the calibrated port.

The ambiguity persists under adaptive experiments whose instruments are covariant under spin flip and whose classical outcome labels are fixed. Indeed, for an outcome map $\mathcal I_x$ and the antiunitary conjugation $\Theta$, covariance gives $\mathcal I_x(\Theta\rho)=\Theta\mathcal I_x(\rho)$, and trace is invariant on the positive output. Hence the two states have the same outcome probabilities, and their conditional states remain related by $\Theta$. Induction on the chosen adaptive instruments gives the same full record law. Native words with real control amplitudes and real-reference effects obey this covariance. The calibrated imaginary quadrature supplies an effect with a spin-flip-odd component.

### Removing the registered path record with a common fourth gate

For each of the 120 address sets, exactly one of the six local Pauli axes permits the following four-leg arrangement. The first three legs implement the stationary identity or a signed local Pauli word $W$ on the complex auxiliary. If $L$ is the common relative alphabet, the possible literal fourth gates are $L\cap WLW^{-1}$. The replay finds exactly four such gates on the selected axis. Hence both evolving registers pass the same fourth literal gate on each arm. The six axes each serve twenty address sets.

The registered real endpoints before that gate are $1$ and a signed coordinate unit. After the common gate, both registered coordinate vectors have entries $\pm1/2$. Their sign ratios have two positive and two negative entries. A coordinate measurement on this registered carrier therefore gives each outcome with probability $1/4$, independently of the control and auxiliary. For outcome $j$, the induced map on the control and auxiliary is the coherent identity-versus-$W$ map followed by the common auxiliary unitary, with an overall scalar of modulus $1/2$ and with the known sign ratio on the second arm. Applying that sign to the control removes the recorded distinction for every input, including inputs with a spectator. Discarding the registered outcome then preserves the complex overlap of the two auxiliary arms. A calibrated imaginary control readout determines the selected local Pauli moment, whose absolute value is still $a$ or $3a$. This arrangement requires a coordinate measurement on the registered carrier and the calibrated imaginary control readout.

The registered measurement can also return one bit. Group the two coordinates with positive sign ratio and the two with negative ratio. Projection onto either plane leaves the same registered vector on the two arms up to the known ratio. Both outcomes have probability $1/2$, so the same sign correction works coherently. The two planes are the eigenspaces of conjugation by one coordinate quaternion, with the eigenvalues exchanged if the scalar coordinate has negative ratio.

[Optimal-reference address replay](https://github.com/the-omega-institute/trureturing-experiments/blob/f6f1458a719b63248621c594a87a2e95a491829d/experiments/ch39-omega-research/replay/native-quotient-optimal-address-tomography.py)
