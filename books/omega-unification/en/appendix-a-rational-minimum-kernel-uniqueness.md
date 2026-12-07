# Kernel Uniqueness for the Minimum Faithful Rational Quaternion Heap Quotient {#ou-rational-minimum-kernel-uniqueness}

`ARGUED` Twenty-four states suffice to retain every word transformation of the native dictionary. At that minimum, which original rays must be identified? There is a unique answer: every normal subgroup of index twenty-four in the full rational projective Hamilton group whose quotient retains the native action faithfully is the kernel $L_*$ obtained by removing the central involution from conjugation modulo four. The minimum therefore fixes the equality relation on the source, as well as the target group's isomorphism type.

The obstacle is that an arbitrary candidate kernel initially has no residue coordinates. We pull it back to the signed norm-one group and use the normal-subgroup theorem of Segev and Seitz, followed by a dyadic argument, to force it to contain $M$. Only then do we enter the forty-eight-class coordinates, where a rational frame shear forces the exact pullback $J$. A centralizer argument determines the map on every rational ray. This is a manual written proof; its complete dependencies are given here and in the precisely linked parent proofs, with no new Lean kernel verification.

## Exact statement and rational realization of the construction {#ou-minimum-kernel-statement}

Retain the [carrier and dictionary](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-setting)

$$
D=(-1,-1)_{\mathbb Q},\qquad
\mathcal P=D^\times/\mathbb Q^\times,\qquad
G=\{q\in D:\nu(q)=1\},\qquad [x,y,z]=xy^{-1}z.
$$

Here $k=ij$, $\nu(a+bi+cj+dk)=a^2+b^2+c^2+d^2$, and $\bar G$ is
the normal image of $G$ in $\mathcal P$. Native letters remain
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

The exact statement to prove is: for **every** $L\triangleleft\mathcal P$,

$$
\bigl([\mathcal P:L]=24\ \text{and the original }A_4\times A_4\text{ action is faithful}\bigr)
\quad\Longleftrightarrow\quad L=L_*.
\tag{U3}
$$

Consequently, any nonzero rational representatives $x,y$ satisfy, in every
such quotient,

$$
\begin{aligned}
x\sim y
&\Longleftrightarrow f([x])=f([y])\\
&\Longleftrightarrow c(x)^{\mathsf T}c(y)\in\{I,B\}\\
&\Longleftrightarrow c(y)=c(x)\ \text{or}\ c(y)=Bc(x).
\end{aligned}
\tag{U4}
$$

For any surjective heap map $\pi:\mathcal P\twoheadrightarrow Y$ to a
twenty-four-element heap, anchor at $o=\pi(1)$. Its native action is
faithful if and only if there is a unique group isomorphism, also a heap
isomorphism,

$$
\eta:W\longrightarrow Y_o,\qquad \pi=\eta\circ f,\qquad \eta(I)=o.
\tag{U5}
$$

Uniqueness fixes the source maps. We first prove necessity in (U3), then
establish all the equivalences and converses.

## From an arbitrary minimum kernel to its signed pullback {#ou-minimum-kernel-arbitrary}

Fix any $L$ satisfying the left side of (U3).
The [twenty-four-class lower-bound proof](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-minimum),
immediately before (21), uses pure left native words to force $A\cap L=1$
and the trivial center of $O$ to force $O\cap L=1$.
Index twenty-four makes the actual inclusion $O\to\mathcal P/L$ an
isomorphism. Its inverse gives a retraction

$$
r:\mathcal P\twoheadrightarrow O,\qquad r|_O=\mathrm{id},\qquad \ker r=L.
\tag{U6}
$$

Write

$$
\varphi:G\longrightarrow O,\quad \varphi(q)=r([q]),\qquad K=\ker\varphi.
\tag{U7}
$$

Then $K\triangleleft G$, both $1,-1$ belong to $K$, and its index is
at most twenty-four. Normality of $L$ in the full $\mathcal P$ also gives
$\Phi_h(K)=K$ for every nonzero rational $h$.
The group $G$ is infinite: the circle points
$C_i(t)=(1-t^2+2ti)/(1+t^2)$ are distinct for $t\in\mathbb Q$, since
the parameter is recovered by dividing the imaginary coefficient by
one plus the real part. Commutation with $i,j$ gives $Z(G)=\{1,-1\}$.
If the finite-index $K$ were central, $G$ would be finite, a contradiction.
Thus $K$ is noncentral. The image $\varphi(G)$ contains $A$, because $r$
fixes the projective image of $H$, so at this point it is either $A$ or $O$.
No factorization of $r$ through $c$ or $\theta$, containment $M\subset K$,
or equality $K=J$ has been assumed.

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
Fix the other variable and successively set $z_{n+1}=z_n+p^na_n$,
choosing $a_n$ from that unit derivative and the current error divided
by $p^n$. Each correction solves the equation modulo $p^{n+1}$.
The corrections converge in $\mathbb Z_p$ to an exact solution. Then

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

Apply the theorem to the noncentral normal $K$ of (U7). We obtain

$$
G_2=\{q\in D_2:\nu(q)=1\},\qquad
K=G\cap\mathcal W,\qquad \mathcal W\triangleleft G_2\text{ open}.
\tag{U9}
$$

An open subgroup is closed, because its complement is a union of open
cosets. We also need density of $G$ in $G_2$.
For $q=a+v\in G_2$, $q\ne-1$, anisotropy of the pure norm says that
$a=-1$ would force $v=0$. Thus $t=v/(1+a)$ is defined, and the norm
identity gives

$$
q=\frac{1-\nu(t)+2t}{1+\nu(t)},\qquad 1+\nu(t)=\frac2{1+a}\ne0.
\tag{U10}
$$

Truncating a dyadic expansion, including its finite negative part,
proves that the rationals are dense in $\mathbb Q_2$.
Approximate the coordinates of $t$ by rationals. The denominator remains
nonzero in a neighborhood of $t$, so the rational points in (U10)
converge to $q$. The four-square identity puts each in $G$.
The omitted point $-1$ is rational itself. This proves density.

Every coset of the open $\mathcal W$ meets $G$, so inclusion induces

$$
G/K\xrightarrow{\sim}G_2/\mathcal W.
\tag{U11}
$$

Injectivity uses the exact preimage (U9); surjectivity uses density and
openness. In particular the right side is finite. Composing its inverse
with the map induced by $\varphi$ extends $\varphi$ to a continuous
homomorphism $\varphi_2:G_2\to O$, with kernel $\mathcal W$ and image
exactly $\varphi(G)$. Continuity follows from the open kernel;
uniqueness follows from density and the finite discrete target.
This bridge is derived for the signed restriction of every qualifying
$L$; continuity of the original projective quotient is not a premise.

## Forcing the whole subgroup M into the pullback {#ou-minimum-kernel-force-m}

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
Thus $H_2/U_2$ has order thirty-two. For $d\ge2$, multiplication of
$1+2^dz$ gives an additive injection of $U_d/U_{d+1}$ into
$\mathcal L/2\mathcal L$, so each layer has order a power of two.
Every $H_2/U_n$ is consequently a finite 2-group. Openness gives
$U_n\subset\mathcal W$ for some $n\ge2$, making
$T_2:=\varphi_2(H_2)$ a 2-group.

Put $Q=\varphi_2(G_2)=\varphi(G)$. Since it contains $A$, it is $A$
or $O$. By (U14), $T_2\triangleleft Q$ and $Q/T_2$ is cyclic of
order dividing three. If $Q=O\cong S_4$, every transposition maps
trivially to a group of order three. Transpositions generate $S_4$,
so this cyclic quotient would be trivial. Then $Q=T_2$ would be a
2-group, contradicting $A\subset Q$. Thus $Q=A$.
The image of $T_2$ in $A/E=C_3$ is also trivial, so $T_2\subset E$.
It contains the two independent axial images $[i],[j]$, proving

$$
\varphi(G)=A,\qquad \varphi_2(H_2)=E\cong C_2^2.
\tag{U16}
$$

Equation (22) of the parent's [signed-coordinate proof](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-restrictions)
defines $R=G\cap S=G\cap H_2$ and
$M=\{q\in R:\rho_4(q)=\pm1\}$.
Equation (U14) gives $R\triangleleft G$. Equation (U1) preserves
$S,4S$ and scalar residues; applying also the inverse frame gives
$\Phi_h(M)=M$ for every nonzero rational $h$. In particular
$M\triangleleft G$. By (U16), $\varphi(R)=E$, so every square of an
element of $R$ lies in $K$.

We force a local inclusion using these **rational squares**.
For $e=i,j,k$, put $C_e(t)=(1-t^2+2te)/(1+t^2)$.
When $d\ge3$ and $t=2^{d-2}$, we have $C_e(t)\in R$ and

$$
C_e(2^{d-2})^2\in K,\qquad
C_e(2^{d-2})^2\equiv1+2^de\pmod{2^{d+1}\mathcal L}.
\tag{U17}
$$

Its imaginary coefficient is $4t(1-t^2)/(1+t^2)^2$, a multiple of
$2^d$ by an odd unit. Its scalar coefficient is
$1-8t^2/(1+t^2)^2$, whose difference from one has valuation
$2d-1\ge d+1$, including the initial case $d=3$.
Fix $x\in U_3$ and start with $g_3=1$.
If $g_d\in K\cap U_3$ agrees with $x$ modulo $2^d\mathcal L$,
write $g_d^{-1}x=1+2^dz$. The norm-one equation gives

$$
\operatorname{Re}z=-2^{d-1}\nu(z),
\tag{U18}
$$

so its scalar coordinate is even. According to the three imaginary
bits of $z\bmod2$, multiply $g_d$ on the right by the corresponding
squares in (U17). Cross terms have a factor $2^{2d}$, divisible by
$2^{d+1}$. The resulting finite rational product
$g_{d+1}\in K\cap U_3$ agrees with $x$ modulo $2^{d+1}\mathcal L$.
Its coordinate error is at most $2^{-(d+1)}$, so $g_d\to x$.
Since $K\subset\mathcal W$ and $\mathcal W$ is closed, this proves

$$
U_3\subset\mathcal W.
\tag{U19}
$$

The closed subgroup used here is the local open subgroup $\mathcal W$;
the abstract rational group $K$ has not been treated as closed.

One more digit remains. The map

$$
\Delta:U_2\to\mathbb F_2^3,\qquad
\Delta(x)=\operatorname{Im}((x-1)/4)\bmod2
\tag{U20}
$$

is an additive homomorphism. Equation (U18) at $d=2$ makes the scalar
digit even, so its kernel is exactly $U_3$.
The points $C_e(2)=(-3+4e)/5\equiv1+4e\bmod8\mathcal L$ realize
the three basis digits, proving surjectivity. Conjugation by $u$ cycles
the digits. The rational square

$$
w_0^2=(-7-4j+4k)/9\in K\cap U_2
$$

has digit $(0,1,1)$; its two $u$-conjugates supply the other even-sum
digits. Together with $U_3$, they generate the whole preimage under
$\Delta$ of $V_0=\{z\in\mathbb F_2^3:z_1+z_2+z_3=0\}$.
That preimage therefore lies in $\mathcal W$.
For any $x\in U_2$, the commutator $uxu^{-1}x^{-1}$ has digit the
cyclic shift of $\Delta(x)$ minus itself, which lies in $V_0$. Hence

$$
uxu^{-1}x^{-1}\in\mathcal W\qquad(x\in U_2).
\tag{U21}
$$

If $x\in G\cap U_2$, then $x\in R$ and $\varphi(x)\in E$.
The commutator just displayed is rational and lies in
$G\cap\mathcal W=K$, so $\varphi(x)$ commutes with
$\varphi(u)=[u]$. The three-cycle fixes no nonidentity element of $E$,
forcing $\varphi(x)=1$. Every element of $M$ is such an $x$ times
a scalar sign, and both signs lie in $K$. We have proved

$$
M\subset K.
\tag{U22}
$$

This holds for every arbitrary candidate kernel in (U7). Residue
factorization has been obtained only at this point.

## Rational coverage and the shear forcing exact J {#ou-minimum-kernel-shear}

Equations (23)--(31) of the parent's [signed-restriction proof](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-restrictions)
establish the coordinates on the entire rational group,

$$
F=G/M=(E\oplus E)\rtimes_\alpha C_3,\qquad |F|=48,
\tag{U23}
$$

with multiplication
$(a,b,t)(a',b',t')=(a+\alpha^ta',b+\alpha^tb',t+t')$.
The first $E$ records the unsigned axial factor. The second identifies
$1+2(j+k)$ with $e_i$, cyclically, and $\alpha$ cycles the three
nonzero elements. The complete coverage proof uses the rational version
of (U13) to give $G=R\sqcup Ru\sqcup Ru^2$, then the rational version
of (U15) and the three lifts from $w_0$ to give all representatives

$$
a_0b_0u^t,\quad a_0\in\{1,i,j,k\},\quad
b_0\in\{1,w_0,uw_0u^{-1},u^2w_0u^{-2}\},\quad t\in\{0,1,2\}.
\tag{U24}
$$

The three cosets are distinct, the residue factorization is unique,
and only the two scalar signs are divided out. Thus these representatives
are distinct and cover all rational $G$, including its half-integral
elements. The image of native $H$ is $\{(a,0,t)\}\cong A$, mapped
identically onto $A$ by $\varphi$.
Centrality of $\mathcal B$ in the reduced ring makes its conjugation
trivial modulo four. Consequently the parent's (30)--(31) give

$$
f([q])=D_aU^t\quad(qM=(a,b,t)),\qquad
J/M=\{(0,b,0)\},\qquad U=C(u).
\tag{U25}
$$

Here $D_{e_i}=\operatorname{diag}(1,-1,-1)$, cyclically.
In particular $c(G)$ has no $B$ factor. The subgroup $J$ is the
exact signed pullback of the construction (U2).

By (U16), $\varphi$ induces a surjection $G/R\to A/E$.
Both groups have order three, so it is an isomorphism and $K\subset R$.
Using (U22), $|G/M|=48$ and $|\varphi(G)|=12$, we get

$$
S_0:=K/M\subset E\oplus E,\qquad |S_0|=4.
\tag{U26}
$$

Its intersection with the first $E$ is trivial, since that factor is
native and fixed injectively by $\varphi$. Projection onto the second
$E$ is therefore a bijection. There is an additive map $T:E\to E$ with

$$
S_0=\{(Tb,b):b\in E\},\qquad T\alpha=\alpha T.
\tag{U27}
$$

The second equality follows from invariance of $K$ under $u$, whose
action is $\alpha$ on both coordinates. Another invariance already
supplied by (U7) is the rational frame $h_0=1+i+j$. Its exact action
on $R/M$ is

$$
(a,b)\longmapsto(a,b+a).
\tag{U28}
$$

Here is the check on generators. The three columns of $C(h_0)$ modulo
four give $-i(1+2(j+k))$, $-j(1+2(k+i))$, and $k(1+2(i+j))$.
Their unsigned coordinates are $(e_i,e_i),(e_j,e_j),(e_k,e_k)$.
Also $C(h_0)\bmod2=I$. In $1+2(j+k)$ and its cyclic versions, the
factor two removes the extra even entries, leaving the residue unchanged.
These elements generate the entire $R/M$ covered in (U24), so (U28)
holds on the whole quotient.

Apply (U28) to (U27). Invariance of $K$ gives $(Tb,b+Tb)\in S_0$.
The unique first coordinate over this second coordinate is $T(b+Tb)$,
so

$$
T(b+Tb)=Tb,\qquad T^2b=0\quad(b\in E).
\tag{U29}
$$

An additive map commuting with $\alpha$ that has a nonzero kernel
element has all of $E$ as kernel, because $\alpha$ is transitive on
the three nonzero elements. Such a map is zero.
Thus a nonzero $T$ would be injective, hence invertible, contradicting
$T^2=0$. Therefore $T=0$. Equations (U25)--(U27), and containment of
$M$ in both kernels, give

$$
K=J.
\tag{U30}
$$

An abstract isomorphism of target groups has not replaced a source-kernel
calculation: the equality is forced by the full invariance of every
qualifying $L$.

## The centralizer determines all rays and their equality relation {#ou-minimum-kernel-full-source}

First, $C_O(A)=1$. In the four-point realization $O\cong S_4$, the
three nonidentity elements of $E\triangleleft A$ are fixed-point-free
double transpositions, so its action is regular. Labeling the four points
by $E$ makes this the translation group. A permutation commuting with all translations is
determined by its value at zero and is itself a translation.
To commute also with the three-cycle in $A$, its translation must be
fixed by that cycle, hence zero. This proves the trivial centralizer.

Let $\iota=f|_O:O\to W$ and $r_*:=\iota^{-1}\circ f$.
This also fixes $O$. Equations (U24)--(U30) show that $r,r_*$ agree on
$\bar G$: after removing the $(0,b,0)$ coordinate in their common
kernel, each $(a,b,t)$ has the image of the native class $(a,0,t)$,
which both maps fix.
For any $p\in\mathcal P$ and $g\in\bar G$, normality of $\bar G$
and this agreement give

$$
\begin{aligned}
r(p)r(g)r(p)^{-1}
&=r(pgp^{-1})=r_*(pgp^{-1})\\
&=r_*(p)r(g)r_*(p)^{-1}.
\end{aligned}
\tag{U31}
$$

The common image of $\bar G$ is all of $A$, so
$r_*(p)^{-1}r(p)\in C_O(A)=1$.
Thus the maps agree on the entire $\mathcal P$, including all
nonsquare-norm classes. Taking kernels gives $L=L_*$.
Conversely, the [parent's (19)--(20)](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-minimum)
prove that $L_*$ has index twenty-four and that its action is faithful
already on the invariant $A\subset W$. Both directions of (U3) follow.

Since $C(x^{-1}y)=C(x)^{\mathsf T}C(y)$, equation (U2) gives the first
two equivalences of (U4). Centrality and self-inverseness of $B$ give
the last equivalence.
The [heap-anchoring and normal-kernel correspondence](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-setting),
equations (1)--(5), turn $\pi$ in (U5) into a surjective group
homomorphism to $Y_o$. The anchored multiplication recovers the original
heap operation explicitly:

$$
\begin{aligned}
a\cdot b^{-1}\cdot c
&=[a,o,[[o,b,o],o,c]]\\
&=[a,o,[o,b,c]]\\
&=[[a,o,o],b,c]=[a,b,c].
\end{aligned}
$$

If the action is faithful, (U3) determines its
kernel to be $L_*$. Thus $\eta(f(p))=\pi(p)$ is well-defined,
bijective, preserves multiplication and the heap, and sends $I$ to $o$.
Surjectivity of $f$ forces uniqueness. Conversely, such an isomorphism
intertwines the native left-right actions and transfers faithfulness
from $W$ to $Y$. This proves existence, uniqueness and the converse in (U5).

## Boundaries, existing exact extensions, and the open question {#ou-minimum-kernel-boundaries}

The complete matrix proof behind (U1) includes scalar and pure frames,
zero coordinates, inverse frames, and even displayed norms.
Reduction always follows formation and cancellation of the rational
entries; an even norm is never inverted modulo four.
Any nonzero rational rescaling, including a negative one, multiplies
matrix numerator and denominator by the same scalar square. Thus
(U2)--(U5) are unchanged. Zero is excluded because it has no inverse.
A ray has a rational norm-one representative exactly when its norm is
a nonzero rational square: in that case divide by a rational square
root; conversely $h=\lambda q$, $\nu(q)=1$, forces
$\nu(h)=\lambda^2$. The norm-two octahedral representatives and
norm-three shear frame are therefore genuine extra projective classes.
Equation (U31) explicitly covers them and every other class.

The parent's [third pullback and nonextension proof](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-restrictions),
equations (29)--(35), retains the exact kernels
$N/M=\{(a,0,0)\}$, $N'/M=\{(a,a,0)\}$ and $J/M=\{(0,b,0)\}$.
They have pairwise zero intersections and any two generate $R/M$.
The subgroup $J$ remains a third pullback, not a third observer-frame
type or the Frames page's generated join $J=R$.
Neither fixed $N$ nor fixed $N'$ extends exactly to any finite or
infinite full-domain heap quotient. An exact $R$ extension needs at
least six classes and loses native faithfulness.
Equations (36)--(42) of the [exact M-extension proof](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-exact-m)
still give the coarsest extension $Q_M$ across all finite or infinite
targets, of order one hundred ninety-two, with finite equality exactly
when the kernel is $K_M$. Its natural coarsening to $W$ has
eight-element fibers, and four-element fibers on the $G/M$ image.
These prescribed-pullback results are distinct from (U22), which forces
containment for arbitrary qualifying kernels.

The orders twenty-four for signed $H$, twelve for projective $A$,
twenty-four for $O$, forty-eight for the matrix image, forty-eight for
$G/M$, one hundred forty-four for the native transformation group, and
one hundred ninety-two for the exact $M$ extension belong to their
respective carriers. Faithfulness distinguishes transformations on all
inputs; a single output does not decode sixty-four addresses.
Letter cubes equal the empty transformation, so free word history is
not retained either. Numerical projective overlap and signed comparison
still fail to descend: $m=(-3+4i)/5\in M\subset J$ agrees with $1$,
but its squared overlap with $1$ is $9/25$. The scalar signs also agree
in the quotient, although their signed readings against $1$ are one
and zero. Twelve complete references count numerical settings, not states.

The [parent's boundaries](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-boundaries)
and the [Frames comparison and sewing conditions](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-limits)
retain the separate hypotheses for finite coordinate height, a common
bound on truth and candidates, integer guards, addresses, raw clocks,
preparation, and acquisition.
The limits in (U8)--(U21) take place in the corresponding complete
$p$-adic fields for the abstract-kernel argument.
D.7's sewing limit instead takes place in the complete real unit-spinor
sphere. It requires full ordered interval readings, identity on
zero-length intervals, a bi-invariant chord metric, sign control, and
$d(A_{s,u},A_{t,u}A_{s,t})\le L(u-s)^\beta$, $\beta>1$, on all
subintervals. Its error bound
$2^\beta\zeta(\beta)Lh\delta^{\beta-1}\to0$ passes no finite arithmetic
label through that limit; the resulting real state need not be rational.

Greatestness of a source kernel across all finite or infinite
native-faithful quotients remains open. Uniqueness at index twenty-four
does not make another faithful kernel comparable with $L_*$ and
therefore does not prove greatestness.
RH and Dirichlet GRH retain their established arithmetic roles in the
book. This algebra does not use them or produce a new arithmetic-to-physics
bridge. Native faithfulness and heap composition do not establish the
numerical comparison laws, feature-rank minimality, field equations,
couplings, clock calibration, or physical unification.

## Mathematical sources and proof dependencies {#ou-minimum-kernel-sources}

Segev, Yoav, and Gary M. Seitz. 2002. "Anisotropic groups of type $A_n$ and the commuting graph of finite simple groups."
*Pacific Journal of Mathematics* **202**(1): 125--225.
[10.2140/pjm.2002.202.125](https://doi.org/10.2140/pjm.2002.202.125).
The primary statement used is the MP assertion and Theorem 2 on printed
pp. 125--126 of the [publisher text](https://msp.org/pjm/2002/202-1/pjm-v202-n1-p07-s.pdf).
The [signed local bridge](#ou-minimum-kernel-signed-local) checks its
hypotheses and exact conclusion. This source supplies (U9); it does not
by itself prove the new classification (U3).

Equations (1)--(21) of the [parent page](appendix-a-rational-projective-heap-quotients.md#ou-rational-projective-heap-quotients)
completely prove the heap category, dictionary, $A,O$, full rational
modulo-four construction, and minimum lower bound.
Its (22)--(35) prove the rational coordinates, exact pullbacks and
nonextension results; (36)--(42) prove coarseness and the equality case
for exact $M$ extensions. Here (U6)--(U31) supply the arbitrary-kernel
signed local reduction, containment of all of $M$, shear, and full
projective centralizer argument. The subsequent argument proves every
equivalence for the source relation and anchored isomorphism.
Together these book proofs establish (U3)--(U5).
