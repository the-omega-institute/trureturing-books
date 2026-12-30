# Rational Moving Targets for Three-to-Five Returns

## A dense family of rational targets with four algebraic replies

Fix the first two prefix half-angle tangents at $1/18,1/21$. Near the reference prefix with third tangent $11/24$ and comparison radicals $(87/40,-29/120)$, vary the third tangent and a three-edge mark independently. There is a dense set of rational prefix–mark pairs with exactly four strictly acute real replies, in directions $11,14,15,27$. All four match the actual length, signed Spin and the positive clock readings. Each first reply half-angle tangent has degree 20 over $\mathbb Q$, and none of these targets has a rational five-edge reply. The construction also gives infinitely many distinct rational mark sections with this degree-20 property for all but finitely many rational prefixes on each section.

### The mark curve and its reduction

Let $B$ be the prefix curve with third half-angle tangent $t$ and comparison radicals $U_\pm$. With $(k_0,u_0,v_0,m)=(416/425,71816/71825,471/1105,39/377)$, its equations are
$$
 U_\pm^2=(1+k_0)\bigl(1+t^2\pm[u_0(1-t^2)+2v_0t]\bigr).
$$
Use the rational origin above $t=0$. Recover the comparison angles $p,q$ by $c_p+c_q=U_+(1-mt)/(1+t^2)$ and $c_p-c_q=U_-(m+t)/(1+t^2)$. For the common prefix phase $L$ with half-angle tangent $(m+t)/(1-mt)$, their sines are $(c_q-c_p\cos L)/\sin L$ and $(c_p-c_q\cos L)/\sin L$. Put $H=c_pc_q$, $n=s_pc_q$, $w=s_q$ and $d=1-n^2$. On the mark curve $C$ use $k^2=d-\ell^2$, $r^2=1-\ell^2$ and origin $Z=(w,H,c_q)$. The map
$$
 (\ell,k,r)\longmapsto (\ell^2,\ell k r)\quad\text{on}\quad
 E:y^2=x(x-1)(x-d)
$$
has degree four. Translating its value at $Z$ to zero makes it an isogeny. In the smooth fibres with $d\ne0,1$, the map extends to the projective curves. Write $P=(w^2,wHc_q)$ and let $S$ be the rational mark above the abscissa of $[39]P$ whose coordinates are positive at the reference prefix. The signed square roots are rational functions. If $Q=[19]P$ and $T=[2]Q$, the tangent at $Q$ gives a square root of $x(T)-e$ by dividing its value at $e$ by $x(Q)-e$. Dividing the chord through $T,P$ at $e$ by that root and the corresponding root at $P$ gives the signed roots for $e=0,d,1$. The signs at the reference prefix distinguish $S$.

Modulo $27697$ the marking generator $P$ is $(19625,4700)$ on the curve with $d=3742$ and has order 580. The translated image of $S$ is a nonzero integer multiple of $P$ over $\mathbb Q$. At each rational prefix whose reduction is the reference point at this prime, $P$ is nontorsion by good reduction and Mazur's torsion bound. Thus $S$, with $Z$ as origin, has infinite order there.

### Full reply groups on infinitely many sections

At $1009$ the fixed prefix parameters and the marked section $S$ give a certificate for the 32 normalized degree-20 reply projections. The 142 test points on $B$ lie in one class modulo twice its finite elliptic group. They arise as residual points of plane sections $2Q_0+O+R_0$ through a fixed $O$. The 32 discriminant-character differences have rank 32, and 96 cycle witnesses give a derangement, a 19-cycle and an isolatable prime cycle in each of the 32 projections. The witnesses imply that each group contains $A_{20}$.

The projections use the first and last stripped phases $x,y$ and the two outer axis signs. If the stripped phase matrix has entries $a,b,c,h$ and determinant $\Delta$, put $z=2\epsilon h-1$ and $J=\epsilon h-1$ for the middle axis sign $\epsilon$. The two equations are
$$
\begin{aligned}
 F&=az-\Delta h,\\
 G&=(1+x^2)(1+y^2)(1+z^2)\bigl((b^2+c^2)z^2+(\Delta^2+z^2)J^2\bigr)
       -32xy\rho\Delta z^2J^2 ,
\end{aligned}
\qquad \rho=k\frac{Hk+w\ell}{d}.
$$
The first-phase polynomial is the resultant in $y$ after division by $x^2 z(x,0)^2([y]h)^4$. The exact reductions check that the resultant has the prescribed boundary factors, that the leading coefficient of the normalized projection is a unit, and that its zeros are simple and disjoint from the discarded factors. The four target masks up to global sign and eight reply sign choices give the 32 coordinates. The physical target uses mask zero.

If a discriminant product had even geometric divisor on $B$, its half divisor would give a class killed by doubling. Pull back by multiplication by two followed by translation to the class of the residue tests. The product becomes a square times a constant over the completion at $1009$. The test points lift through this map by smoothness and étaleness. Their product characters must be equal, contradicting the rank test. Hence the geometric group has full signs. In each coordinate the geometric group is normal in the arithmetic group, and the degree-20 witnesses and sign character give $S_{20}$. The derived group projects onto $A_{20}$ in every coordinate. Any diagonal link would force equality of two sign characters since conjugation of $A_{20}$ by an odd permutation is outer. The independent signs exclude every link, giving $S_{20}^{32}$ over both the geometric and arithmetic function fields.

For a connected unramified intermediate cover of the genus-one base, a choice of origin makes the map an isogeny, hence the corresponding quotient is abelian. The abelianization of $S_{20}^{32}$ has exponent two. A nontrivial unramified intermediate cover would therefore supply a quadratic subcover with even branch divisor, already excluded. Every proper-subgroup quotient has genus at least two. Faltings's theorem on each of the finitely many such quotients gives full specialized group at all but finitely many rational prefixes for the section.

The test fibres at $1009$ give 81 distinct smooth values of $d$ and 16 distinct group orders. The order at the reference fibre modulo $27697$ is $27840$. The group orders are those of $E$ because the mark curve with its origin is isogenous to $E$. Let $N=441543425323450130448768000$, the least common multiple of these orders and two. The rational sections $S_j=S+[jN]S$ have the same reductions as $S$ at all the test fibres. Multiplication and translation on the smooth elliptic models give the required sections locally at those places. The rank and cycle arguments apply to every $S_j$, and each has its own finite exceptional set of rational prefixes.

### Density and the four physical replies

The prefix curve orders at $1009,27697$ are $1044,27504$. Translate the reference point by multiples of $797616$ times itself. This point is nontorsion on $B$, and the even congruence step lies in the real identity component and in both reduction kernels. The resulting rational prefixes are dense on the real component near the reference point. At each of them $S$ is nontorsion as above, and the even multiples of $[N]S$ give a dense set of rational marks on its real component. In any chosen open mark interval in that component, one can first choose a section entering the interval at such a prefix. Continuity then gives a smaller prefix interval where the section stays in the mark interval. Removing its finite exceptional set preserves density there. This proves density in the local real prefix and mark coordinates together.

The interval replay allows $|t-11/24|\le10^{-32}$ and independently $|\ell-\ell_0|\le10^{-26}$ on the branch $k,r>0$, where $\ell_0$ is the reference $[39]$ mark. It checks the four signed contraction boxes and exhausts the outer-control square in 1752 boxes. The length phase has the required lift with no wrap, the reset agrees on both arms, and the signed quaternion dot products are positive. The pole overlaps along the minor arcs give positive clocks. The eight physical-mask projections at the preserved $27697$ reduction have integral coefficients, full degree and no linear factor, so a rational phase has neither an integral root nor a pole there. This excludes rational replies even at the exceptional prefixes in that congruence class. At full-group prefixes the physical phase and the signed half-angle tangent are related by an invertible fractional linear transformation over $\mathbb Q(i)$, giving degree 20 over $\mathbb Q$ for the real tangent.

### A real denominator obstruction for the moving mask-14 reply

Take the first two preparation half-angle tangents
$$
 A=\frac{33216965533888888888888888888888888893151606114}{597905379610000000000000000000000000000000000001},\qquad
 B=\frac{28471684743333333333333333333333333339010789837}{597905379610000000000000000000000000000000000001}.
$$
Use the comparison branch $c_p<c_q$ and the positive mark above $x([39]P)$ as in the mark construction. Let $c$ be the third preparation half-angle tangent, with $|c-11/24|\le10^{-32}$. For the strictly acute mask-14 reply write $t_i$ for the five half-angle tangents in traversal order. If $t_2,t_3,t_4,t_5$ are rational, then
$$
 \max_{2\le i\le5}\operatorname{den}(t_i)>
 3962130779610245710983620462223142530538380756101619282409,
$$
where denominators are positive and reduced. This holds on the whole stated real window.

The real enclosure separates the twenty central roots and leaves only one possible acute branch. Its central derivative is nonzero, and $x=t_4$ has nonzero derivative in $c$. With a common rational center $X$ the replay gives $|x-X|<w=3.31\cdot10^{-32}$ and rational polynomials $P_j$ of degree at most fifteen such that
$$
 t_j=P_j(x-X)+e_j,\quad |e_2|<1.15\cdot10^{-467},\quad
 |e_3|<4.28\cdot10^{-468},\quad |e_5|<1.95\cdot10^{-467}.
$$
Implicit differentiation, series inversion and forward composition are checked through order sixteen. Taylor's theorem on the whole window bounds the remainder, including the shift to $X$ and coefficient truncation.

Use the sixteen squarefree monomials in $t_2,t_3,t_4,t_5$, starting with 1. Substitute $x=X+wu$ with $|u|\le1$ and normalize each error by its certified bound. Expand the monomials in powers of $u$ and products of the three normalized errors. Each of the 196 coefficient slots multiplies a quantity of absolute value at most 1. For each monomial, multiply its coefficients by $S=2^{1700}$ and round down to obtain an integer row of a matrix $M$.

The stored sixteen integral forms have coefficient matrix of determinant 1. For any row $r$ of that matrix, the form has absolute value at most
$$
 \frac{\|rM\|_1+196\|r\|_1}{S}.
$$
The second term accounts for rounding in every slot, including the constant. If $K$ is the maximum numerator in these bounds and $H$ is the displayed denominator threshold, exact integer multiplication gives $H^4K<S$. The verification uses the full matrix and checks the determinant directly.

If all four denominators were at most $H$, their product would make each form an integer of absolute value strictly less than 1. All sixteen forms would then vanish, forcing the constant monomial 1 to vanish by invertibility. This proves the bound without imposing any congruence condition on $c$.

### Independent variation of all three preparation angles

Write $A_0,B_0$ for the two displayed tangents. Let $|A-A_0|,|B-B_0|\le10^{-32}$ independently and retain $|c-11/24|\le10^{-32}$. On this box the same comparison and marked branches remain regular. The real replay encloses the target matrix and reset by integrating bounds for the three parameter derivatives from the center. It isolates the same twenty disjoint central roots throughout the box, with one acute reply, and bounds the derivatives of its recovered tangents.

At each $c$, change $A$ and $B$ in succession from their centers. The resulting perturbation of each tangent is bounded by $10^{-32}$ times the sum of its two absolute derivative bounds. Enlarge the fixed-parameter Taylor interval by this perturbation. For each enlarged interval, the exact replay finds an enclosing Farey pair of determinant one and a mediant in the interval. Any reduced fraction between the pair has denominator at least the sum of the two parent denominators. Thus the displayed least denominators of the enclosing intervals give separate lower bounds whenever the corresponding reply tangent is rational.

| Reply tangent | Reduced denominator at least |
| --- | ---: |
| $t_2$ | 2641067715959187 |
| $t_3$ | 667006570173578 |
| $t_4$ | 909353563817898 |
| $t_5$ | 315326072562769 |

The same isolation and Farey argument applies to the other three masks. For each row the five bounds are in traversal order and apply whenever the corresponding tangent of a physical acute reply is rational.

| Mask | $t_1$ | $t_2$ | $t_3$ | $t_4$ | $t_5$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| 11 | 2097685288813157 | 1433641998459811 | 595606711901840 | 1047354329399561 | 1049082414109555 |
| 15 | 394702536211587 | 942449722646159 | 742233245246379 | 1800533680162957 | 1375870434700322 |
| 27 | 250763528840914 | 1111524051317016 | 4503787431145603 | 2361184352339871 | 1695030271737484 |

### Rational replies force rational comparison phases

Let $A_0,B_0$ be the two displayed CRT preparation tangents. Let $A,B,c$ be rational preparation half-angle tangents with $|A-A_0|,|B-B_0|,|c-11/24|\le10^{-32}$ independently. Write $C=\cos L$, $S=\sin L$ for the sum $L$ of the three preparation angles, and let $h$ be their preparation height. These three quantities are rational by the half-angle formulas. On the specified positive comparison branch put $U=\cos^2Q$, $V=\cos^2P$, with $P>Q$ and $P+Q=L$. Then
$$
 U+V=S^2+2hC,\qquad UV=h^2.
$$
Write $w=\sin Q$, $q=\cos Q$, $n=\sin P\cos Q$, and $d=1-n^2=1-U+h^2$. The positive marked target uses $\ell^2=x([39]G)$ for $G=(w^2,whq)$ on the cubic $y^2=x(x-1)(x-d)$, with $k=\sqrt{d-\ell^2}$ and $r=\sqrt{1-\ell^2}$.

The required signed ratios can be obtained by Jacobi addition. Start at the positive real parameter $u$ with $(\sqrt d\,\operatorname{sn}u,\sqrt d\,\operatorname{cn}u,\operatorname{dn}u)=(w,h,q)$, using parameter $d$. At an odd multiple of $u$ write the three components as $(wL_0,hK_0,qR_0)$, and at an even multiple as $(whqL_0/\sqrt d,\sqrt d K_0,R_0)$. The Jacobi addition formulas show that $L_0,K_0,R_0$ are rational functions of $U,h$. For example the addition of $u$ and $v$ has denominator $D=1-d\operatorname{sn}^2u\operatorname{sn}^2v$ and numerators
$$
\begin{aligned}
 D\operatorname{sn}(u+v)&=\operatorname{sn}u\operatorname{cn}v\operatorname{dn}v+\operatorname{sn}v\operatorname{cn}u\operatorname{dn}u,\\
 D\operatorname{cn}(u+v)&=\operatorname{cn}u\operatorname{cn}v-\operatorname{sn}u\operatorname{sn}v\operatorname{dn}u\operatorname{dn}v,\\
 D\operatorname{dn}(u+v)&=\operatorname{dn}u\operatorname{dn}v-d\operatorname{sn}u\operatorname{sn}v\operatorname{cn}u\operatorname{cn}v.
\end{aligned}
$$
At the final odd multiple take $L_0,K_0,R_0$ from the sequence of doublings and additions of the initial triple. The Jacobi parametrization $J(u)=(d\operatorname{sn}^2u,d\operatorname{sn}u\operatorname{cn}u\operatorname{dn}u)$ has origin image $T=(0,0)$. Translation by $T$ gives the ordinary elliptic group origin, so $J(39u)=[39]J(u)+38T=[39]G$. In particular the square of $wL_0$ is exactly the first coordinate of the marked point.

Interval evaluation on the entire three-parameter box gives $L_0(U)>0$, $K_0(U)<0$, and nonzero addition denominators at both $U$ and $V$. The positive square roots in the target therefore use $\ell=wL_0(U)$ and $k=hK(U)$ with $K=-K_0$ fixed as a rational function. The target reset is the rational expression
$$
 F(U)=\frac{h\bigl(h^2K(U)^2+(1-U)K(U)L_0(U)\bigr)}{1-U+h^2}.
$$
Its conjugate over $\mathbb Q$, when $U$ is quadratic irrational, is exactly $F(V)$ with the same signed functions. The replay certifies $F(U)-F(V)>1/2$ throughout the box. A rational reply has rational reset, so it forces both $U$ and $V$ to be rational.

It also forces $q$ to be rational. Indeed,
$$
 w=\frac{h/U-C}{S}q,\qquad n=\frac{U-hC}{S}.
$$
Thus $n,d,k$ are rational and $w,\ell,r$ are rational multiples of $q$, where $r=q\lvert R_0(U)\rvert$. If $q$ were irrational, its real quadratic conjugation would send $q$ to $-q$ and hence fix $h,d,n,k$ while negating $w,\ell,r$. The three marked phases are
$$
 z_1=\frac{hk+w\ell+i(wk-h\ell)}d,\quad z_2=\frac{k+in}r,\quad z_3=r+i\ell.
$$
Over $\mathbb Q(i)$ the conjugation sends these to $(\overline z_1,-z_2,-z_3)$. Each signed factor has determinant equal to its phase. The rational reply phases have rational Gaussian product, so their equality to the target determinant requires $z_1z_2z_3=\overline z_1z_2z_3$. This contradicts the strict acuteness of $z_1$. Consequently $q$ is rational, as are $\cos P=h/q$, $\sin Q=w$ and $\sin P=n/q$. This establishes the necessity of rational comparison phases for any rational physical reply in this window.

In particular, on the fixed CRT pencil with $c\equiv6\pmod7$, the preparation data reduce to $(A,B,c)=(1,4,6)$. The half-angle formulas have unit denominators, and $(C,S,h,U+V)=(2,5,6,0)$ modulo 7. The discriminant $(U+V)^2-4h^2$ is 3, a nonsquare. The rationality necessity therefore rules out a rational reply for every rational $c$ in this residue disk and real window, including $c=11/24$.

The same criterion extends to projective preparation residues at any prime $p\equiv3\pmod4$. The homogeneous circle denominator is a unit for each primitive residue pair. Rational comparison phases require the discriminant of the quadratic for $U,V$ to be a square and both roots to be squares, allowing zero. Enumerating all eight values of each preparation tangent in $\mathbb P^1(\mathbb F_7)$ leaves 332 of 512 preparation triples by this necessary condition. On the fixed CRT pencil with $A\equiv1,B\equiv4$ only $c\equiv0$ or the reciprocal chart $c=\infty$ survives. The other six projective residues exclude a rational reply throughout the stated real window.

Counting rational $c$ in the window by reduced denominator at most $N$, the 28 tested primes through 251 give a limiting upper proportion of
$$
 \prod_{p}\frac{m_p}{p+1}
 = \frac{12673}{48896144688430448640}
$$
for preparations admitting a rational reply, where $m_p$ counts the retained projective residues. In fact this product is the limiting proportion passing the finite sieve. To see this, write $c=a/b$ and count lattice points in the triangle $0<b\le N$, $c_-b\le a\le c_+b$, where $c_\pm=11/24\pm10^{-32}$. For the product $M$ of the tested primes, each pair residue class modulo $M$ that is primitive at every $p\mid M$ has the same leading primitive lattice count. Möbius inversion sums over common divisors coprime to $M$. For a divisor $d$ the area term is $\tfrac12(c_+-c_-)N^2/(M^2d^2)$, with boundary error $O_M(N/d+1)$. Summing gives an error $O_M(N\log N)$ and the same positive leading constant for each admissible pair residue. Each projective class at $p$ consists of $p-1$ nonzero pair residues. The Chinese remainder theorem then gives the product. Rational replies form a subset of the preparations passing these finite necessary tests.

### Finiteness on the full fixed preparation window

For the fixed CRT pair $A_0,B_0$, rationality of the comparison phases places every potential rational reply on the rational preparation quartic. Put $p=\tan(P/2)$, $\mathbf u=(C,S)$, and let $\mathbf v$ be the vector $(\cos\alpha\cos\beta,\sin\alpha)$ rotated by $\alpha+\beta$, where $\alpha,\beta$ are the first two preparation angles. The vector
$$
 \mathbf m=(\cos^2P,\cos P\sin P)-\mathbf v
$$
is perpendicular to $\mathbf u$. Indeed both terms have scalar product $h$ with $\mathbf u$. Therefore $y=(1+p^2)(m_2 C-m_1 S)$ is rational and $y^2=(1+p^2)^2\|\mathbf m\|^2$, the quartic identity. The uniform enclosure gives $y\ne0$, and $\mathbf u=(1+p^2)(m_2,-m_1)/y$ recovers the original $c$ by removing the first two phase factors.

The signed chord formulas on that quartic are regular throughout the stated window. The replay verifies positive $\ell,k,r$, so their exact square identities identify the target with the positive marked target used above. The degree-twenty root covers of this fixed CRT pencil are arithmetically irreducible and have finitely many rational points by the established ramification and genus argument. Every rational reply gives a rational point of one of those covers, with the finite exceptional chart set included separately. Hence only finitely many rational $c$ throughout the fixed real window can admit a rational reply in masks 11, 14, 15 or 27. Determining the exceptional preparation parameters remains open.
