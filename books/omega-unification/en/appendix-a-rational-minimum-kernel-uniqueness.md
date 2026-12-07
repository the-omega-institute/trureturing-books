# The Greatest Native-Faithful Kernel of Rational Quaternion Rays {#ou-rational-minimum-kernel-uniqueness}

`ARGUED` Which heap quotients of all rational quaternion rays retain every word transformation of the native dictionary? For every abstract normal source kernel $L$, the answer is the same containment criterion: $L\subseteq L_*$, where $L_*$ is the explicit kernel obtained by removing the central involution from conjugation modulo four. It is the greatest kernel across finite and infinite faithful quotients. Every such record maps uniquely onto the twenty-four-class record; the minimum of twenty-four states and uniqueness of the attaining source relation follow.

An arbitrary kernel need not contain a prescribed congruence subgroup. The proof handles a central signed pullback directly. For a noncentral pullback, the Segev--Seitz normal-subgroup theorem gives an open local subgroup; a square-generation argument and a rational frame shear then put the pullback inside $J$. Norm-one commutators and a trivial centralizer return to every rational ray. This is a complete written argument, with construction and exact-comparison dependencies at the precisely linked parent proofs, and no new Lean kernel verification.

## Exact statement and rational realization of the construction {#ou-minimum-kernel-statement}

Retain the [carrier and dictionary](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-setting)

$$
D=(-1,-1)_{\mathbb Q},\qquad
\mathcal P=D^\times/\mathbb Q^\times,\qquad
G=\{q\in D:\nu(q)=1\},\qquad [x,y,z]=xy^{-1}z.
$$

Here $k=ij$, $\nu(a+bi+cj+dk)=a^2+b^2+c^2+d^2$, and $\bar G$ is
the normal image of $G$ in $\mathcal P$. Write $\Phi_h(q)=hqh^{-1}$ for conjugation by nonzero rational $h$. Native letters remain
$u_\sigma x u_\tau^{-1}$, with
$u_\sigma=(1+\sigma_1i+\sigma_2j+\sigma_3k)/2$.
In the six-prime encoding, divisibility by $2,3,5$ supplies the positive
left signs and divisibility by $7,11,13$ the positive right signs, in order.
The right factor is inverted. In chronological execution, each later
factor multiplies the accumulated factor on the left on both sides.
Equations (6)--(11) of the [native-group proof](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-native-group)
give the signed Hurwitz group $H$, $A=H/\{\pm1\}\cong A_4$, the actual
native group $A\times A$ of order one hundred forty-four, and
$O=\langle A,[1+i]\rangle\cong S_4$ of order twenty-four.
Write $u=u_{+++}$ and $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$.
The native axial subgroup is $E=\{1,[i],[j],[k]\}\cong C_2^2$, and
$A=E\rtimes\langle[u]\rangle$, with $[u]$ cycling the three nonidentity elements of $E$.
All sixty-four letters are different. Word transformations agree exactly
when their accumulated left and right factors independently differ by
central signs, including the empty word.

Put $A_2=\mathbb Z_{(2)}$ and $S=A_2+A_2i+A_2j+A_2k$.
Equations (12)--(18) of the [conjugation-modulo-four proof](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-mod-four)
give the pure-space matrix $C(h)\in\mathrm{SO}_3(A_2)$ for every nonzero
rational $h$, with

$$
\begin{gathered}
C(h^{-1})=C(h)^{\mathsf T},\qquad \Phi_h(S)=S,\quad \Phi_h(4S)=4S,\\
c(h)=C(h)\bmod4=B^{e(h)}P(h),\\
B=\begin{pmatrix}1&2&2\\2&1&2\\2&2&1\end{pmatrix}.
\end{gathered}
\tag{U1}
$$

The decomposition is unique. The matrix $B$ is a central element of
order two, and $P(h)$ belongs to the reduction $W\cong S_4$ of the
proper signed permutations. The actual rational image is
$c(\mathcal P)=\langle B\rangle\times W$, of order forty-eight.
For example, $h_0=1+i+j$ satisfies $c(h_0)=BD_k$, where
$D_k=\operatorname{diag}(-1,-1,1)=c(k)$, so
$[-i+j-k]=[h_0k^{-1}]$ realizes $B$. Define

$$
f:\mathcal P\twoheadrightarrow W,\qquad f([h])=P(h),\qquad
L_*:=\ker f=\{[h]:c(h)=I\text{ or }B\}.
\tag{U2}
$$

All twenty-four target values also have explicit rational representatives.
The twelve in $A$ are the four axial rays $[1],[i],[j],[k]$ and the
eight trigrams. The other twelve are $[e_r+e_s],[e_r-e_s]$ for the six
pairs of indices in the ordered basis $(e_0,e_1,e_2,e_3)=(1,i,j,k)$.
The scalar-pure pairs $1\pm i$ and their cyclic versions act by quarter
turns. The pure pair $i+j$ sends $i,j,k$ to $j,i,-k$, and $i-j$
sends them to $-j,-i,-k$; cyclic versions give the rest.
Thus all these classes lie in $O$. Different supports or relative signs
give different rays. Their norm two is not a rational square, so they
lie outside $A$, whose classes have norm-one representatives.
Since $|O|=24$, they exhaust $O$, and $f|_O:O\to W$ is an isomorphism.

The assertion is: for **every abstract normal subgroup** $L\triangleleft\mathcal P$,

$$
\begin{aligned}
&\text{the original }A_4\times A_4\text{ action on }\mathcal P/L\text{ is faithful}\\
&\quad\Longleftrightarrow L\cap A=1
\quad\Longleftrightarrow L\subseteq L_*.
\end{aligned}
\tag{U3}
$$

There is no finite-index, continuity, or factorization hypothesis through $c$ or $\theta$, and no prescribed signed pullback.
For any nonzero rational representatives $x,y$, the greatest faithful source relation is

$$
\begin{aligned}
[x]\sim_*[y]
&\Longleftrightarrow f([x])=f([y])\\
&\Longleftrightarrow c(x)^{\mathsf T}c(y)\in\{I,B\}\\
&\Longleftrightarrow c(y)=c(x)\ \text{or}\ c(y)=Bc(x).
\end{aligned}
\tag{U4}
$$

Equivalently, take any surjective heap map $\pi:\mathcal P\twoheadrightarrow Y$ to a nonempty heap.
Anchor it at $o=\pi(1)$ and write $L$ for its normal kernel.
Its native action is faithful if and only if there is a unique surjective heap map

$$
\beta:Y\longrightarrow W,\qquad \beta\circ\pi=f,
\qquad \beta(o)=I.
\tag{U5}
$$

It is also a homomorphism of the anchored groups, given in quotient coordinates by $pL\mapsto pL_*$.
Every fiber has cardinality $[L_*:L]$, and $\beta$ is an isomorphism if and only if $L=L_*$.
For finite $Y$, its size is $24[L_*:L]$, so a faithful twenty-four-class quotient has precisely kernel $L_*$.
At equality the unique source-commuting isomorphism in the reverse direction, $\eta:W\to Y_o$, is $\beta^{-1}$.
An infinite target and each of its fibers are countably infinite. We prove these assertions and their converses below.

## From an arbitrary faithful kernel to its signed pullback {#ou-minimum-kernel-arbitrary}

The [parent's identity-action criterion](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-setting), (4), says that
$(p,q)\in A\times A$ acts identically on $\mathcal P/L$ if and only if $pL=qL\in Z(\mathcal P/L)$.
Pure left translations make $A\cap L=1$ necessary for faithfulness.
Conversely, with this intersection trivial, the image of $A$ is still a copy of $A_4$, whose center is trivial.
Indeed in $A=E\rtimes_\alpha C_3$, commutation with all translations first forces cyclic exponent zero,
and commutation with the cycle then forces translation zero.
The common coset in the criterion must therefore be one, and injectivity on $A$ gives $p=q=1$.
This proves the first equivalence in (U3) without a cardinality premise.

Fix any $L\triangleleft\mathcal P$ with $L\cap A=1$, and define its signed pullback

$$
K=\{q\in G:[q]\in L\}.
\tag{U6}
$$

It is normal in $G$ and contains both scalar signs.
Normality of $L$ in the entire $\mathcal P$ also gives $\Phi_h(K)=K$ for every nonzero rational $h$.
The native intersection condition gives exactly $K\cap H=\{1,-1\}$.
The coordinate calculation for commutation with $i,j$ gives $Z(G)=\{1,-1\}$.
If $K$ is central, then $K=\{1,-1\}\subseteq J$ directly, without applying the noncentral normal-subgroup theorem.
Here $J$ is the third pullback in the parent's (31); its complete rational coordinates will be used at the shear step.

The signed group itself is infinite. To make this explicit, for $e=i,j,k$ set

$$
C_e(t)=\frac{1-t^2+2te}{1+t^2}\quad(t\in\mathbb Q).
\tag{U7}
$$

The denominator is positive, and $(1-t^2)^2+4t^2=(1+t^2)^2$ gives norm one.
If $C_e(t)=a+be$, then $1+a=2/(1+t^2)\ne0$, so $t=b/(1+a)$ and these points are distinct.
This does not force $K$ to be noncentral: the central branch has already been handled.
The local argument below applies to noncentral $K$.

## The signed abstract-to-local bridge {#ou-minimum-kernel-signed-local}

We use Segev--Seitz (2002), the Margulis--Platonov statement on printed
pp. 125--126 and Theorem 2 on p. 126
([publisher text](https://msp.org/pjm/2002/202-1/pjm-v202-n1-p07-s.pdf),
[DOI 10.2140/pjm.2002.202.125](https://doi.org/10.2140/pjm.2002.202.125)).
For a finite-dimensional central division algebra $D_F$ over a number
field $F$, that assertion holds for $\mathbf G=\mathrm{SL}_{1,D_F}$:
if $T$ is its set of nonarchimedean anisotropic places, every noncentral
abstract normal subgroup $K_0\triangleleft\mathbf G(F)$ is the diagonal
preimage of an open normal subgroup of $\prod_{v\in T}\mathbf G(F_v)$.
There is no finite-index hypothesis on $K_0$.

Here $F=\mathbb Q$. The algebra $D$ has dimension four and center
$\mathbb Q$; positivity of its norm and the inverse formula make it a
division algebra of degree two. After splitting the algebra, its
norm-one algebraic group is the determinant-one matrix group of size
two, the simply connected inner form of $\mathrm{SL}_2$.
The application is therefore on the signed norm-one group $G$.
It is not on the adjoint group $\mathcal P$.

We check $T=\{2\}$. A nonzero isotropic four-square vector over
$\mathbb Q_2$ could be scaled to integral coordinates with at least one
odd coordinate. Reduction modulo four forces all four to be odd, whose
squared sum is four modulo eight, contradicting zero norm. Thus
$D_2=D\otimes\mathbb Q_2$ is division.
For an odd prime $p$, the residue sets $\{x^2\}$ and $\{-1-y^2\}$
each have $(p+1)/2$ elements and must meet. In the resulting solution
of $x^2+y^2=-1\bmod p$, at least one derivative $2x,2y$ is a unit.
Fix the other variable and write the polynomial as $\psi(z)=z^2+c$, with $c$ fixed.
If $\psi(z_n)\equiv0\pmod{p^n}$, $n\ge1$, choose
$a_n\equiv-(\psi(z_n)/p^n)(2z_n)^{-1}\pmod p$ and set $z_{n+1}=z_n+p^na_n$.
The exact expansion

$$
\psi(z_{n+1})=\psi(z_n)+p^na_n(2z_n)+p^{2n}a_n^2
\equiv0\pmod{p^{n+1}}
$$

proves the digit lift. The derivative remains a unit because $z_{n+1}\equiv z_n\pmod p$.
The corrections have $p$-adic absolute value at most $p^{-n}$, so the sequence converges in $\mathbb Z_p$;
polynomial continuity gives an exact solution. Then

$$
i\longmapsto\begin{pmatrix}0&1\\-1&0\end{pmatrix},\qquad
j\longmapsto\begin{pmatrix}x&y\\y&-x\end{pmatrix}
\tag{U8}
$$

satisfy the Hamilton relations and give
$D\otimes\mathbb Q_p\cong M_2(\mathbb Q_p)$.
Indeed $I$ is scalar, $i$ is skew-symmetric, and $j,ij$ are symmetric
traceless matrices whose coefficient determinant is
$-(x^2+y^2)=1$. The four images are linearly independent.
At odd places the norm-one group consequently contains the diagonal
split torus. If a nontrivial split torus existed at two, its
two-dimensional representation after splitting the algebra would have
nonzero opposite weights. Choose a local rational point $q$ with weight
value $t\ne\pm1$. Its reduced characteristic equation in the division
algebra gives $(q-t)(q-t^{-1})=0$, forcing $q=t$ or $t^{-1}$ to be
scalar. Its reduced norm would be $t^2$ or $t^{-2}$, rather than one,
a contradiction. The real anisotropic place is excluded from the
nonarchimedean set in the theorem. Hence $T=\{2\}$ as asserted.

Apply the theorem to the noncentral normal $K$ in (U6). It gives the exact equality

$$
G_2=\{q\in D_2:\nu(q)=1\},\qquad
K=G\cap\mathcal W,\qquad \mathcal W\triangleleft G_2\text{ open}.
\tag{U9}
$$

An open subgroup is closed, since its complement is a union of open cosets.
We must check rational density before transferring rational frame invariance to $\mathcal W$.
For $q=a+v\in G_2$, $q\ne-1$, the case $a=-1$ would force $v=0$ by anisotropy of the pure norm.
Thus $t=v/(1+a)$ is defined. Substitution in the norm equation gives

$$
q=\frac{1-\nu(t)+2t}{1+\nu(t)},\qquad
1+\nu(t)=\frac2{1+a}\ne0.
\tag{U10}
$$

Truncating dyadic expansions, including their finite negative parts, approximates the coordinates of $t$ by rationals.
By polynomial continuity the denominators tend to the nonzero $1+\nu(t)$, and eventually have its dyadic absolute value.
Inversion and finite multiplication therefore preserve convergence along these expressions.
The four-square identity makes each rational approximating point have norm one, so it lies in $G$ and converges to $q$.
The omitted point $-1$ is already rational. Hence $G$ is dense in $G_2$.
Since $\mathcal W$ is open, every neighborhood in it meets $G\cap\mathcal W=K$; closedness then gives

$$
\overline K^{\,G_2}=\mathcal W.
\tag{U11}
$$

In particular conjugation by $h_0=1+i+j$ is a homeomorphism of $G_2$, and (U6) gives $\Phi_{h_0}(K)=K$.
Applying that homeomorphism and its inverse to (U11) proves $\Phi_{h_0}(\mathcal W)=\mathcal W$.
The abstract rational $K$ has not been treated as closed; local invariance follows from the exact preimage and rational normality.

## Squares generate the dyadic congruence subgroup {#ou-minimum-kernel-force-m}

Write

$$
\begin{gathered}
\mathcal L=\mathbb Z_2+\mathbb Z_2i+\mathbb Z_2j+\mathbb Z_2k,\\
H_2=G_2\cap\mathcal L,\\
U_d=\{q\in G_2:q\equiv1\pmod{2^d\mathcal L}\}\quad(d\ge2).
\end{gathered}
\tag{U12}
$$

Multiplication and the norm-one inverse $\bar q$ show that these are
subgroups; each $U_d$ is normal in $H_2$.
Every element of $G_2$ is integral or has denominator exactly two with
all four numerators odd. Indeed, if $m>0$ is least such that $2^mq$
is integral, at least one numerator is odd. The norm equation modulo
four forces all four odd, and modulo eight then forces $m=1$.
For $q=(a+bi+cj+dk)/2$ with all four numerators odd, the numerator
lists over denominator four for $u^{-1}q$ and $uq$ are respectively

$$
\begin{gathered}
a+b+c+d,\ b-a+c-d,\ c-a+d-b,\ d-a+b-c,\\
a-b-c-d,\ a+b+d-c,\ a+c+b-d,\ a+d+c-b.
\end{gathered}
\tag{U13}
$$

The four entries within each row agree modulo four. The first entries
of the two rows sum to $2a\equiv2\bmod4$, so exactly one row is
divisible by four throughout. Conjugation by $u=(1+i+j+k)/2$ cycles
the pure basis and normalizes $H_2$, and $u^3=-1\in H_2$.
This proves coverage and normality. The nonintegrality of $u,u^2$,
and $u^{-1}u^2=u$, make the three cosets distinct. Hence

$$
G_2=H_2\sqcup H_2u\sqcup H_2u^2,\qquad G_2/H_2\cong C_3.
\tag{U14}
$$

Also write $\rho_4$ for reduction $\mathcal L\to\mathcal L/4\mathcal L$;
on $S$ it agrees with rational reduction. In this reduced ring, put

$$
\mathcal B=\{1,1+2(j+k),1+2(k+i),1+2(i+j)\}.
$$

This is a central subgroup of order four: multiplication adds the even
imaginary bits, and commutators with any basis element have a factor
four. For $h\in H_2$, the norm equation modulo four forces exactly one
odd coordinate. An axial left multiplier moves it to the scalar
position and makes it $1\bmod4$; the others are even. The norm
equation modulo eight permits zero or two imaginary coordinates equal
to $2\bmod4$. The resulting factorization is unique, giving

$$
\rho_4(H_2)=(Q_8\bmod4)\mathcal B\cong Q_8\times\mathcal B.
\tag{U15}
$$

The two factors have trivial intersection. Actual rational points give
the reverse inclusion: the axial units give $Q_8$, and
$w_0=(-1+2j-2k)/3$ and its two $u$-conjugates have norm one and
realize the three nonidentity elements of $\mathcal B$.
Thus $H_2/U_2$ has order thirty-two. The $U_d$ form a neighborhood basis at one.
For $d\ge2$, multiplication of $1+2^dz$ gives an additive injection of $U_d/U_{d+1}$ into $\mathcal L/2\mathcal L$.
Every layer has order a power of two, so each $H_2/U_n$ is a finite 2-group.
An open normal subgroup $V\triangleleft H_2$ contains some $U_n$, making $H_2/V$ a finite 2-group as well.

The square-generation assertion we need is the following. If $D_{\mathrm{sq}}$ is the closure in $H_2$ of the subgroup generated by all squares, then

$$
\{1,-1\}U_2\subseteq D_{\mathrm{sq}}.
\tag{U16}
$$

First, $-1=i^2$ belongs to that subgroup. Formula (U7) at even integer parameters gives rational points in $H_2$.
The scalar and imaginary coefficients of their squares are

$$
1-\frac{8t^2}{(1+t^2)^2},\qquad
\frac{4t(1-t^2)}{(1+t^2)^2}e.
\tag{U17}
$$

For every $d\ge3$, take $t=2^{d-2}$ and call the square $s_{e,d}$.
Its imaginary coefficient is $2^d$ times an odd unit, and the scalar correction has valuation $2d-1\ge d+1$, including the initial case $d=3$.
Consequently

$$
s_{e,d}\equiv1+2^de\pmod{2^{d+1}\mathcal L}.
\tag{U18}
$$

Given $x\in U_3$, start with $g_3=1$ and construct finite products of these squares satisfying $g_d\equiv x\bmod2^d\mathcal L$.
Once $g_d$ is constructed, write $g_d^{-1}x=1+2^dz$. The norm-one equation gives the exact identity

$$
\operatorname{Re}z=-2^{d-1}\nu(z).
\tag{U19}
$$

The scalar digit is therefore even. Choose the three imaginary bits of $z\bmod2$ and multiply $g_d$ on the right by the corresponding $s_{e,d}$.
Cross terms are divisible by $2^{2d}$, hence by $2^{d+1}$, so $g_{d+1}$ matches the next digit.
All these products lie in $U_3$, and their coordinate errors are at most $2^{-d}$, so $g_d\to x$.
Taking this limit in the closed subgroup $D_{\mathrm{sq}}$ proves

$$
U_3\subseteq D_{\mathrm{sq}}.
\tag{U20}
$$

Depth two needs its own witnesses. Retain the rational lift $w_0=(-1+2j-2k)/3$ from the parent's (25), and put

$$
w_j=uw_0u^{-1}=\frac{-1-2i+2k}{3},\qquad
iw_j=\frac{2-i-2j}{3}.
$$

Both lie in $H_2$. Squaring explicitly gives

$$
y_i:=-(iw_j)^2=\frac{1+4i+8j}{9}
\equiv1+4i\pmod{8\mathcal L}.
\tag{U21}
$$

Its minus sign is itself the square $i^2$, so $y_i\in D_{\mathrm{sq}}\cap U_2$.
Conjugation by $u$ normalizes $H_2$ and takes squares to squares.
Thus its two cyclic conjugates $y_j,y_k$ also lie in this closed subgroup, with residues $1+4j,1+4k$ respectively.

The map

$$
\Delta:U_2\longrightarrow\mathbb F_2^3,\qquad
\Delta(x)=\operatorname{Im}((x-1)/4)\bmod2
\tag{U22}
$$

is an additive homomorphism. Multiplication has cross terms divisible by sixteen,
and (U19) at $d=2$ makes the omitted scalar digit zero. Its kernel is therefore exactly $U_3$.
Equation (U21) and its two conjugates realize all three basis digits.
For any $x\in U_2$, a finite product of $y_i,y_j,y_k$ has the same digit, and the residual factor is in $U_3$.
Equation (U20) puts $x$ in $D_{\mathrm{sq}}$. Together with $-1=i^2$, this proves (U16).

It follows that

$$
V\triangleleft H_2\text{ open},\quad -1\in V,\quad VU_2=H_2
\quad\Longrightarrow\quad V=H_2.
\tag{U23}
$$

Indeed $T=H_2/V$ is a finite 2-group. Let $T^2$ be its subgroup generated by squares.
The inverse image of $T^2$ is closed and contains all squares of $H_2$, hence contains $D_{\mathrm{sq}}$ and, by (U16), $U_2$.
The equality $VU_2=H_2$ forces $T=T^2$.
Every nontrivial finite 2-group has a surjection onto $C_2$. For an elementary proof, the class equation makes its center have positive even order.
A suitable power of a nonidentity central element gives a central subgroup $C$ of order two.
Induct on the group order: if $T/C$ is nontrivial, compose its inductively obtained surjection to $C_2$;
if it is trivial, $T=C$ is already $C_2$.
Every square maps to one, contradicting $T=T^2$. Thus $T=1$, proving the assertion.

The approximations in (U10) and (U18)--(U20) take place in complete local fields.
The square-generated closure is a subgroup of $H_2$; no infinite rational product has been put in the abstract rational kernel $K$.

## Rational coverage and the shear forcing containment in J {#ou-minimum-kernel-shear}

Equations (23)--(31) of the parent's [signed-restriction proof](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-restrictions)
give exact coordinates on the actual rational group:

$$
F=G/M=(E\oplus E)\rtimes_\alpha C_3,\qquad
(a,b,t)(a',b',t')=(a+\alpha^ta',b+\alpha^tb',t+t').
\tag{U24}
$$

The first $E$ records the unsigned axial factor; the second identifies $1+2(j+k)$ with $e_i$, cyclically.
The parent's (28) gives all representatives $a_0b_0u^t$, with
$a_0\in\{1,i,j,k\}$, $b_0\in\{1,w_0,uw_0u^{-1},u^2w_0u^{-2}\}$ and $t=0,1,2$.
The three distinct cosets and unique residue factorization give forty-eight distinct rational classes and cover all of $G$.
Its (30)--(31) prove

$$
f([q])=D_aU^t\quad(qM=(a,b,t)),\qquad
J=\{q\in R:\rho_4(q)\in\{1,-1\}\mathcal B\},\quad
J/M=\{(0,b,0)\}.
\tag{U25}
$$

Here $U=C(u)$ and $D_{e_i}=\operatorname{diag}(1,-1,-1)$, cyclically.
In particular $f(\bar G)=f(A)$, and $c(G)$ has no $B$ factor.
These coordinates describe $J$; they do not assume $M\subseteq K$ for an arbitrary pullback.

Return to noncentral $K$ and the $\mathcal W$ in (U9). Both scalar signs belong to $\mathcal W$. First,

$$
\mathcal W\subseteq H_2.
\tag{U26}
$$

Otherwise its image in $G_2/H_2=C_3$ is the whole group, so $\mathcal WH_2=G_2$.
Then $G_2/\mathcal W\cong H_2/(H_2\cap\mathcal W)$.
The intersection $H_2\cap\mathcal W$ is open and normal in $H_2$, so this quotient is a finite 2-group.
But $u^3=-1\in\mathcal W$ makes the order of the image of $u$ divide three, so that image is one.
The rational $u$ would lie in $G\cap\mathcal W=K$, contradicting $K\cap H=\{1,-1\}$.

Set

$$
M_2=\{1,-1\}U_2,\qquad V_2=H_2/M_2\cong E\oplus E.
\tag{U27}
$$

By (U15), these are the same residue coordinates as in (U24), and $M_2$ has exact rational pullback $M$.
Conjugation by $u$ acts on $V_2$ as $(a,b)\mapsto(\alpha a,\alpha b)$.
Conjugation by the rational frame $h_0$ acts as

$$
(a,b)\longmapsto(a,b+a).
\tag{U28}
$$

To check well-definedness on the whole local quotient, the dyadic integrality of $C(h_0)$ and its inverse in (U1)
makes conjugation preserve $\mathcal L,4\mathcal L,H_2,M_2$.
Its three axial residues are
$-i(1+2(j+k))$, $-j(1+2(k+i))$, and $k(1+2(i+j))$.
After division by scalar signs they give $(e_i,e_i),(e_j,e_j),(e_k,e_k)$.
Also $C(h_0)\bmod2=I$; the factor two in each $\mathcal B$ generator removes the extra even entries and leaves that residue fixed.
These two sets generate all of $V_2$, proving (U28) everywhere.

Let $S_0$ be the image of $\mathcal W$ in $V_2$.
It is an additive subgroup invariant under $u$ by normality and under $h_0$ by (U11).
If it contains $(a,b)$ with $a\ne0$, subtracting its image under (U28) gives $(0,a)\in S_0$.
Its $\alpha$-orbit gives every nonzero second coordinate, hence $0\oplus E\subseteq S_0$.
Subtract $(0,b)$ to obtain $(a,0)$; its orbit supplies $E\oplus0$. Therefore

$$
S_0=V_2\quad\Longrightarrow\quad
\mathcal WM_2=H_2\quad\Longrightarrow\quad\mathcal WU_2=H_2.
\tag{U29}
$$

The last implication uses both signs already lying in $\mathcal W$.
Equation (U23) would give $\mathcal W=H_2$, forcing the native $i$ into $K$, again a contradiction.
Thus $S_0\subseteq0\oplus E$, or
$\mathcal W\subseteq J_2^*:=\{q\in H_2:\rho_4(q)\in\{1,-1\}\mathcal B\}$.
Since $\mathbb Q\cap\mathbb Z_2=\mathbb Z_{(2)}$ and its reduction agrees with odd-denominator reduction,
the exact rational pullback of $J_2^*$ is the $J$ in (U25).
Take rational preimages using (U9), and include the central case handled earlier. We have proved

$$
\{q\in G:[q]\in L\}=K\subseteq J.
\tag{U30}
$$

This covers every original $L$ with $L\cap A=1$, including pullbacks smaller than $M$.
Openness and the local invariances followed from the signed theorem and rational normality; they were not additional source-quotient premises.

## The centralizer returns to every ray and its record {#ou-minimum-kernel-full-source}

First $C_W(f(A))=1$. Through $f|_O$, it suffices to calculate $C_O(A)$ in $O\cong S_4$.
In the four-point realization, $E$ is a regular translation group: its three nonidentity elements are fixed-point-free double transpositions.
Label the four points by $E$. A permutation commuting with every translation is determined by its value at zero and is itself a translation.
Commuting also with the three-cycle of $A$ makes that translation fixed by $\alpha$, hence zero. This proves the trivial centralizer.

Take any $\ell=[h]\in L$, with any nonzero rational representative $h$, without a square-norm condition.
For every $q\in G$, the quaternion $hqh^{-1}q^{-1}$ has norm one,
and its projective class lies in $L$ by normality.
It therefore belongs to the $K$ in (U6), and (U30) puts it in $J$. Applying $f$ gives

$$
f(\ell)f([q])f(\ell)^{-1}f([q])^{-1}=1.
\tag{U31}
$$

Equation (U25) gives $f(\bar G)=f(A)$, so $f(\ell)$ centralizes $f(A)$ in $W$ and must be one.
Thus $L\subseteq L_*$. Conversely the construction (U1)--(U2) is injective on $O$, so $L_*\cap A=1$.
Every $L\subseteq L_*$ has $L\cap A=1$, and the identity-action criterion proves faithfulness.
This completes all equivalences in (U3).

The parent's [heap anchoring and normal-kernel correspondence](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-setting), (1)--(5),
identifies any $\pi$ with $\mathcal P/L$ and explicitly recovers its original ternary operation.
Under faithfulness, (U3) makes

$$
\beta(\pi(p))=f(p)
\tag{U32}
$$

well-defined: equal $\pi$-values have relative element in $L\subseteq\ker f$.
The formula preserves multiplication and the heap, is onto by surjectivity of $f$, is unique by surjectivity of $\pi$, and gives $\beta(o)=I$.
Conversely the factor equation gives $f(\ell)=\beta(o)=I$ for every $\ell\in L$.
Hence $L\subseteq L_*$ and (U3) gives faithfulness. This proves both directions of (U5).

In quotient coordinates $\ker\beta=L_*/L$, and every fiber is its coset. Thus

$$
|\beta^{-1}(w)|=[L_*:L],\qquad
[\mathcal P:L]=24[L_*:L]\quad\text{when the index is finite}.
\tag{U33}
$$

The map $\beta$ is bijective if and only if $L=L_*$, so the finite faithful minimum is twenty-four and its attaining kernel is unique.
At equality, $\eta(f(p))=\pi(p)$ is the inverse of $\beta$. It preserves the group and heap, sends $I$ to $o$,
and is unique with the source maps fixed because $f$ is surjective.
Conversely its existence transfers the faithful action from $W$.
This retains the full anchored-isomorphism assertion at twenty-four states.

The group $\mathcal P$ is a quotient of a countable set, so an infinite surjective target is countably infinite and cannot be uncountable.
The twenty-four $\beta$-fibers have equal cardinality. If one were finite, they would all be finite and so would the target.
Thus every fiber in the infinite case is countably infinite.
The choice $L=1$ gives an infinite faithful record: $L\cap A=1$, and the rays $[1+ti]$, $t\in\mathbb Q$, are distinct,
as comparison of their scalar coefficients recovers $t$.
Equation (U33) is a necessary form for finite sizes; it neither proves that every multiple of twenty-four occurs nor classifies all smaller normal kernels.

Finally $c(x^{-1}y)=c(x)^{\mathsf T}c(y)$, $\ker f=c^{-1}(\{I,B\})$, and centrality and self-inverseness of $B$ give (U4).
An arbitrary faithful quotient retains its exact relation $[x]^{-1}[y]\in L$, which automatically implies (U4).
If the relations agree on every source pair, take one endpoint to be the identity to recover $L=L_*$; the converse is immediate.
For example $m=(-3+4i)/5\in M\subset J$ from the parent's (22) has $[m]\in L_*$ but $[m]\ne1$.
The faithful quotient with $L=1$ still separates it from the identity.
Thus the unique natural surjection, abstract isomorphism of targets, and exact source relation have distinct meanings.

## Boundaries and existing exact extensions {#ou-minimum-kernel-boundaries}

The matrix formula behind (U1) gives $I$ for scalar frames. For pure frames set the scalar coordinate to zero;
any other zero coordinate simply removes the corresponding terms. Positive definiteness keeps the denominator nonzero for every nonzero representative.
Inverse frames give the transpose, and the parent's (13) proves equality of the lattice image and inverse image.
Regardless of how many factors of two a displayed norm has, form and cancel the rational entries before reducing their odd denominators modulo four.
No even norm is inverted modulo four. Any nonzero rational rescaling, including a negative one, multiplies matrix numerator and denominator by the same square,
so every map is unchanged; zero is excluded for lack of an inverse.
A ray has a rational norm-one representative exactly when its norm is a nonzero rational square:
one direction takes norms in $h=\lambda q$, and the other divides by a rational square root.
The norm-two octahedral representatives and norm-three shear frame are genuine extra classes, covered by arbitrary $h$ in (U31).

The parent's [third-pullback and nonextension proof](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-restrictions), (22)--(35),
completely proves $N/M=\{(a,0,0)\}$, $N'/M=\{(a,a,0)\}$ and $J/M=\{(0,b,0)\}$,
with pairwise intersections $M$, pairwise products $R$, and all rational lifts.
This $J$ is neither a third frame type nor the Frames page's generated join $J=R$.
Since $h_0$ exchanges fixed $N,N'$, neither extends exactly to any finite or infinite full-domain heap quotient.
The minimum exact $R$ extension is six; the coordinate-permutation map modulo two attains it but kills native axial $E$ and is not faithful.

The [exact M-extension proof](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-exact-m), (36)--(42),
uses $Z(F)=1$ and the actual rational conjugation image to give the one hundred ninety-two states of $Q_M$ with exact pullback $M$.
For every exact $M$ source kernel $L$, its commutators satisfy $[L,\bar G]\subseteq\bar M$, so $L\subseteq K_M$.
This gives the unique natural surjection $\mathcal P/L\to Q_M$ for finite and infinite targets.
Finite size is $192[K_M:L]$, with equality if and only if $L=K_M$.
The same proof gives $K_M\subset L_*$ and fibers of size eight for $Q_M\to W$, or four on its $G/M$ image, with exact kernel $J/M$.
These prescribed-pullback results have their complete proof in the parent and remain distinct from (U3) for arbitrary faithful kernels.

Each order belongs to its own object: twenty-four for signed $H$, twelve for $A$, twenty-four for $O$,
forty-eight for $c(\mathcal P)$, forty-eight for signed $G/M$, one hundred forty-four for the native transformation group,
and one hundred ninety-two for the exact $M$ extension.
Faithfulness distinguishes transformations on all inputs; one output does not decode sixty-four addresses.
A letter cube equals the empty transformation, so free word history is not retained.
Numerical readings also fail to descend: the above $m$ agrees with $1$ but has squared overlap $9/25$;
both scalar signs agree, although their signed readings against $1$ are one and zero.
Twelve complete references count numerical settings, not state classes.

The [parent's boundaries](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-boundaries) and the
[Frames comparison and sewing conditions](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-limits)
retain their separate premises for fixed coordinate height, a common bound on truth and candidates, integer guards, addresses, raw clocks, preparation and acquisition.
This proof's odd-prime digit lift, dyadic density in (U10)--(U11), and congruence approximation in (U18)--(U20)
take place in the specified complete local fields. Only explicitly closed local subgroups receive limits;
the return to rational $K$ uses the exact equality (U9).
D.7's sewing instead takes place in the complete real unit-spinor sphere and requires full ordered interval readings,
identity on zero-length intervals, a bi-invariant chord metric, sign control and
$d(A_{s,u},A_{t,u}A_{s,t})\le L(u-s)^\beta$, $\beta>1$, on all subintervals.
Its error bound $2^\beta\zeta(\beta)Lh\delta^{\beta-1}\to0$ does not pass finite arithmetic labels through that limit;
the resulting real state need not be rational.
RH and Dirichlet GRH retain their supplied proved arithmetic scopes and are unused in this algebra.
Physical unification, fields and couplings, clock calibration and acquisition still require their own bridges;
the result here concerns the algebra of native actions and source relations.

## Mathematical sources and proof dependencies {#ou-minimum-kernel-sources}

Segev, Yoav, and Gary M. Seitz. 2002. "Anisotropic groups of type $A_n$ and the commuting graph of finite simple groups."
*Pacific Journal of Mathematics* **202**(1): 125--225.
[10.2140/pjm.2002.202.125](https://doi.org/10.2140/pjm.2002.202.125).
The primary input is the MP assertion on printed p. 125 and Theorem 2 on printed p. 126 of the
[publisher text](https://msp.org/pjm/2002/202-1/pjm-v202-n1-p07-s.pdf).
The [signed local bridge](#ou-minimum-kernel-signed-local) checks the number field, central division algebra,
simply connected signed group, anisotropic places and noncentral kernel.
This source supplies (U9). Square generation, the two local invariances, the shear, the commutator return and greatestness in (U3) are proved here.

The [parent page](appendix-a-rational-projective-heap-quotients.md#ou-rational-projective-heap-quotients), (1)--(20),
completely proves the heap category, original dictionary, $A,O$ and full rational modulo-four construction used in (U1)--(U2).
Its (22)--(35) completely prove the rational coordinates and coverage, exact pullbacks and nonextensions used in (U24)--(U25).
Its (36)--(42) and subsequent fiber argument give the independent exact $M$ proof.
Starting from arbitrary $L\cap A=1$, this page does not use the parent's greatestness assertion (20a) as a premise.
Equations (U9), (U11), (U16)--(U30) and (U31) prove the necessary containment;
the subsequent argument proves the heap factor, fibers, equality case and exact source relations.
