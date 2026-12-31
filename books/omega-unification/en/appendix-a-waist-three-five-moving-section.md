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

### Rational comparison on every strictly acute marked band

Take the two preparation tangents of the fixed CRT pencil. The local argument below only uses that their reductions modulo 239 are $(5,37)$. For the third rational tangent let $L=P+Q$ be the comparison length, $C=\cos L$, $S=\sin L$, $h=\cos P\cos Q$, and
$$
U=\cos^2 Q,\qquad V=\cos^2 P,\qquad T=U+V=S^2+2hC,\qquad UV=h^2 .
$$
The preparation makes $T,h,C,S$ rational. The strict comparison angles give $S,h>0$. Write $q=\cos Q$, $w=\sin Q$, $n=\sin P\cos Q$ and $d=1-U+h^2$. The odd $[39]$ Jacobi ratios $L_0,K_0,R_0$ describe each signed mark as $(\alpha wL_0,\beta hK_0,\gamma qR_0)$ with a fixed choice of three signs at the preparation under consideration. These ratios are rational in $U,h$. In the real comparison range $0<d<1$. Every Jacobi addition divisor $1-\ell_a^2\ell_b^2/d$ is at least $1-d>0$, since both squared Jacobi coordinates are at most $d$. At the first doubling the cancelled divisor $1+V-U$ is also positive. The same checks hold at the conjugate value $V$, which interchanges the comparison angles.

Put $K=\mathbf Q(U)$. The comparison formula gives $w/q=(h/U-C)/S$ and $n=(U-hC)/S$. If $q\notin K$, the automorphism fixing $K$ and negating $q$ negates $w,\ell,r$ and fixes $k,n$. It extends fixing $i$ because the field generated by the real quantities is real. In the three marked phases
$$
z_1=\frac{hk+w\ell+i(wk-h\ell)}d,\qquad z_2=\frac{k+in}r,\qquad z_3=r+i\ell ,
$$
its action is $(z_1,z_2,z_3)\mapsto(\overline z_1,-z_2,-z_3)$. Each signed factor has determinant equal to its phase. A rational reply makes the marked determinant $z_1z_2z_3$ rational over $\mathbf Q(i)$, so the automorphism forces $z_1=\overline z_1$. Strict acuteness of the first marked phase makes its imaginary part positive. Thus $q\in K$.

If $U$ were quadratic irrational, its conjugation $\sigma$ in $K$ would send $q$ to one of $\pm h/q$. Consequently
$$
(q+\sigma(q))^2=T\pm2h
$$
would be a nonzero rational square for at least one sign. The same conjugation must fix the rational reset, which is one of
$$
F_\pm(U)=\frac{h\bigl(h^2K_0(U)^2\pm(1-U)K_0(U)L_0(U)\bigr)}{1-U+h^2}.
$$
In the quadratic algebra with basis $1,U$, this requires the coefficient of $U$ in the chosen reset to vanish.

For each of the 240 projective third tangents modulo 239, the preparation circle denominator is a unit. In the algebra given by $U^2-TU+h^2=0$, the replay cancels $U$ from the initial duplication divisor using $d-(1-U)^2=U(1+V-U)$. It then computes the even multiples by the chain $2,4,8,16,32,36,38$, followed by addition of the initial point. A divisor is used only if its quadratic norm is a unit. A nonzero residue of the reset coefficient then proves that the corresponding characteristic-zero coefficient is nonzero. All charts with a nonunit divisor are kept. There are four unresolved charts $178,189,192,196$, common to the two signs. For the minus sign there are four more residues $15,158,180,223$ that have zero reduced coefficient. In order $15,158,178,180,189,192,196,223$, the pairs $(T-2h,T+2h)$ reduce to
$$
(7,103),(126,115),(41,190),(115,126),(188,70),(190,41),(70,188),(103,7).
$$
Both entries of every pair are nonsquares in $\mathbf F_{239}$. A rational square that is 239-integral has a 239-integral square root, so these eight classes are all excluded. This argument also applies when the quadratic algebra splits in the residue field.

Thus $U$ is rational. We already have $q\in\mathbf Q(U)$, and $h/q$, $w$ and $n/q$ are rational as well. This proves rationality of both comparison phases on every stated physical band, including $U=V$. The fixed CRT preparation quartic chart is valid because its perpendicular vector cannot vanish. Vanishing would give $\|\mathbf v\|^2=v_1$ by $\|(\cos^2P,\cos P\sin P)\|^2=\cos^2P$, whereas $v_1-\|\mathbf v\|^2\equiv4\pmod7$. The inverse chart recovers the third preparation tangent.

### Finiteness across all marked signs

Off the zeros and poles of the signed chord formulas, their rational mark triple $(\ell_0,k_0,r_0)$ has the required squares, and the positive physical triple equals $(\sigma\ell_0,\tau k_0,\nu r_0)$ for some three signs. The choices are independent because positive square roots need not preserve the sign of the chord product across bands. All eight sign triples define rational marked targets on the fixed CRT preparation quartic. The polynomials for masks 11 and 15 agree for every triple since their first and last signs, which enter the eliminant normalization, agree.

The arithmetic replay checks the 21 additional degree-twenty polynomials over the function field for the seven nonbaseline triples and three distinct masks. At the four rational sections obtained from the anchor by the quartic sign change and reciprocal involution, the unit-leading reductions at 31, 43 and 59 leave no common proper factor degree for any polynomial. A second replay gives a simple ramification witness for each of the 21 covers, at primes among 31, 43, 71, 79, 83 and 103. It checks the single double root and the nonzero second derivative in the reply tangent. Two preparation lifts modulo $p^2$ in the same regular quartic chart give a nonzero derivative in the preparation direction. The earlier fixed-chart certificates give the remaining three covers.

Each arithmetically irreducible cover has ramification on every geometric component by conjugacy. The base has genus one, so the smooth normalizations have genus at least two. Faltings's theorem gives finitely many rational points on each. The rational chord functions have only finitely many exceptional chart points, which are included separately. Therefore only finitely many rational third preparation tangents anywhere on the strictly acute positive marked bands of this fixed CRT pencil can admit a rational reply in masks 11, 14, 15 or 27. The proof allows all eight sign choices and leaves the finite exception set undetermined.

### Equality of total marked length up to five angles per side

Take two nonempty words of at most five strictly acute phases each, with the same product of cosines and the same signed matrix. An axis sign leaves the determinant of each phase factor equal to that phase. Thus the two ordinary angle sums differ by a multiple of $2\pi$. If they differ, write the smaller sum as $s$ and the larger as $s+2\pi$. The longer word must have five angles, and their sum is less than $5\pi/2$, so $0<s<\pi/2$.

On the shorter side, repeated use of $\cos(x+y)\leq\cos x\cos y$ for positive partial sums at most $s$ gives a cosine product at least $\cos s$. On the longer side put $d_j=\pi/2-\theta_j>0$ for its five angles. Their deficits sum to $D=\pi/2-s$, so each $d_j<D<\pi/2$. Its cosine product is $\prod_j\sin d_j<\sin D=\cos s$. This contradicts equality of the products. The two sums are therefore equal as real lengths. The argument uses the actual marked return phases, so it applies to the full signed matrix and reset on the strictly acute $3+5$, $4+4$ and $4+5$ strata.

#### Regular signed reduction at 139

On the fixed oriented positive [39] branch, the previously unresolved reduction classes on the preparation elliptic curve at 139 can both be evaluated. The three classes in the pinned coset are $(59,1)$, $(59,-1)$ and $(118,0)$. Their comparison quartic coordinates are $(40,90)$, $(52,42)$ and $(23,9)$ respectively, all in regular finite charts.

Write $p_0=\cos P$, $s_0=\sin P$, $q=\cos Q$, $w=\sin Q$ and $d=1-s_0^2q^2$. The initial Jacobi triple is $(w,p_0q,q)$. For an even multiple use coordinates $(X,K,R)=(\sqrt d\,\ell,k/\sqrt d,r)$, which satisfy rational addition formulas even when $\sqrt d$ is not rational. In the first duplication cancel $q^2$ by the identity $d-w^4=q^2(1+p_0^2-q^2)$. With $B=1+p_0^2-q^2$, the doubled coordinates are $(2wp_0d/B,(p_0^2-w^2)/B,(d-w^2p_0^2)/B)$.

For two even multiples with coordinates $(X,K,R)$ and $(Y,L,S)$, set $D=1-X^2Y^2/d^3$. Their sum has coordinates $((XLS+YKR)/D,(KL-XYRS/d^2)/D,(RS-XYKL/d)/D)$. The chain $2,4,8,16,32,36,38$ avoids the interruption at the smooth two-torsion reduction in the old chord ladder. For the final addition, put $J=1-X^2w^2/d^2$ using the coordinates at 38. Then the physical signed coordinates satisfy
```text
ell = (X*p0*q^2/d + w*K*R)/J
k/q = -(K*p0 - X*w*R/d)/J
r/q = (R - X*w*K*p0/d)/J
```
The negative sign on $k$ is the fixed correction on this branch. In the second marked phase use $(k/r,n/r)=((k/q)/(r/q),s_0/(r/q))$ with $n=s_0q$. This expression remains regular at the singular reduction $q=0$: on the class $(118,0)$ at 139, $(k/q,r/q)=(82,75)$, and the phase is $(116,58)$. All chart, frame and Jacobi divisors in these formulas are units on each of the three residue classes.

The homogeneous Cayley test at $(59,-1)$ has no projective root in any of masks 11, 14, 15, 27. It therefore excludes the whole class for these four masks on the stated branch. At $(59,1)$ it excludes masks 11 and 15; masks 14 and 27 have exact residue replies of rank five. At $(118,0)$ all four masks have exact rank-five residue replies. These survivals give local information for the stated branch. The remaining rational fibres and other sign choices require further analysis.

The same initial and final cancellations work in the mod-7 disk $q=0$ and $p_0^2=4$. The first duplication divisor $B$ is 5, and the computed $r/q$ is 5. The four signed charts have $(\ell,k/q,r/q)=(-w,0,5)$ and exact finite-field replies in all four masks. For masks 11 and 15 the reply counts are $9,3,12,12$ and for masks 14 and 27 they are $6,6,6,6$, in the lexicographic order of $(\cos C,w)\in\{1,6\}^2$, where $C$ is the last preparation phase. Together with the earlier $q^2=4$ reductions, this resolves the first-residue test at 7. It leaves higher local precision and rational existence open.

#### All eight signed mark variants at 139

For the full translate $R+[48]E(\mathbf F_{139})$, change the signs of the regular marked coordinates independently by $(\alpha,\beta,\gamma)\in\{1,-1\}^3$. In the middle target phase use
$$
\left(\frac{\beta(k/q)}{\gamma(r/q)},\frac{s_0}{\gamma(r/q)}\right).
$$
The cancellation of $q$ precedes specialization. Thus the formula applies also at $(118,0)$, where $q=0$ in the residue field and $r/q=75$ is a unit. Use $(\alpha\ell,\beta k,\gamma r)$ in the other two phases and in the reset.

Among the 32 sign-and-mask pairs for each preparation class, the projective Cayley test excludes 11 at $(59,1)$ and 16 at $(59,-1)$. Every surviving pair on these two classes has an exact rank-five reply. In particular, at $(59,-1)$ both $+++$ and $--+$ exclude all four masks, while $+-+$ and $-+-$ admit residue replies in all four. There is no exclusion of that preparation class uniformly in the signs. The smaller orbit $R+[48n]W$ reduces only to $(59,1)$, since $[48]W=O$ modulo 139.

At $(118,0)$ all 32 pairs admit rank-five replies. Six pairs require a different recovery because the coefficient of the linear reset equation is zero at every qualifying central root. In the outer eigenbases write the target as $(a,b;c,d)$ and the middle block as $(m,n;o,r)$. The matching equations for the two outer phases are
$$
r=d,\qquad z_1n=b,\qquad o z_5=c,\qquad z_1 m z_5=a .
$$
For fixed second and central phases, the equation $r=d$ is affine in the fourth phase. Enumerate the norm-one fourth phases only when both its slope and residual vanish. Then use the displayed outer equations, checking the original signed matrix and reset for every candidate. Each of the six pairs gives 12 exact replies over the residue field, nine of rank five. Rank five allows the full signed matrix and reset to lift locally for any compatible target in the residue disk. The surviving pairs still require the real acute, length and rationality tests.

#### Higher local lifting at 7

Use the four regular unitary matrix coordinates and the signed reset coordinate. Compute the reply differential by shifting each half-angle tangent by 7 and dividing its coordinate difference by 7 modulo 7. The reciprocal Cayley chart covers the phase $-1$. The replay compares the rank with that obtained from all eight real and imaginary matrix entries and the reset.

All 16 class-and-mask pairs with $q^2=4$ have rank-five replies. With $q=0$, the only pairs whose exact residue replies all have rank four are $(\cos C,w)=(1,6)$ for masks 11 and 15, and $(\cos C,w)=(6,1),(6,6)$ for masks 14 and 27. Their matrix differential has rank four. The first-order reset row vanishes: each such reply has at least two zero cosine factors modulo 7. The target reset also vanishes modulo 49 on the corresponding disk, since its factor $k=q(k/q)$ has both factors zero modulo 7.

Fix one of these words and a first preparation digit. Write the reply tangents as $t_i=t_{i,0}+7d_i$ in their regular charts. Divide the four matrix residual coordinates by 7 and the reset residual by 49. The resulting equations are integral on the whole disk. Four of the reply digits are determined by the linear matrix equations modulo 7. The remaining equation is a quadratic or lower-degree polynomial in the free reply digit, since a reply with two zero cosines has reset divided by 49 equal modulo 7 to a product of two affine first-digit factors, and the quotient vanishes for a word with three zero cosines. A simple root gives an invertible Jacobian for the scaled equations and hence a lift for every preparation with the given first digit.

Each of the 42 exceptional class, mask and first-digit combinations has a reply modulo 343, checked against the full signed matrix and reset. Forty have simple roots of the scaled system. The remaining two are masks 11 and 15 on the comparison quartic disk $(p,y)=(33,27)\bmod 49$ with $(\cos C,w)=(1,6)$, where $p$ is the comparison half-angle tangent. Every reduced reset root on those two subdisks has zero derivative.

On these two disks, first eliminate the four matrix variables by the integral implicit function theorem. If the free first reply digit is $f$ and the second preparation digit is $d=(p-33)/49\bmod 7$, the pivot first digits are affine in $f$, and the next pivot correction has degree at most two in $f$. The two vanishing cosine factors then give a degree at most two for the reset coefficient at order two and degree at most three at order three. The order-two residual vanishes at all seven $f$ and thus vanishes polynomially. This justifies dividing the reset residual by 343 on the matrix solution manifold.

In the three residue reply words, this divided residual reduces to
$$
5f^3+3f^2+(4+4d)f+3+2d,\qquad 4-2d,\qquad
2f^3+6f^2+(2-d)f+4-2d .
$$
In each mask the word order is the lexicographic order of the half-angle labels $0,\ldots,6$ with label 7 at infinity. All seven second preparation digits have exact replies modulo $7^4$. The numbers of simple roots in corresponding order are $2,1,2,0,1,2,1$. Therefore only $d=3$ requires further analysis. Its sole surviving word is the first one, at $f=4$, where the first cubic has a triple root.

Use $p=180+343e\bmod 2401$ on this disk. By exhaustive rank-four matrix corrections for the two free reply digits after $f=4$, the reset residual divided by $7^4$ reduces to $4+4e$ modulo 7 in both masks. Higher digits of the preparation and reply cannot change it. The preparation reset is a product of two factors divisible by 7, and the reply reset has at least two vanishing cosine factors modulo 7. Hence digits $e=0,1,2,3,4,5$ are excluded, leaving $(p,y)=(2238,2379)\bmod 2401$ on the ordinate branch $y=27\bmod 49$.

In that branch set $p=2238+2401j$ and write the free first reply coordinate as $4+7g$. After solving the matrix equations, the reset residual divided by $7^5$ is integral in these variables. Indeed the previously scaled residual is integral, vanishes modulo $7^2$ on the restricted disk, and its derivative in the free first coordinate vanishes modulo 7 at the triple root. After substitution these give divisibility of its constant and linear terms by $7^2$, with quadratic and higher terms divisible by $7^2$ from the substitution itself. Its reduction is $2+4j+6g$. The residue is affine in $g$: the possible quadratic coefficient is zero by the second derivative at the triple root. The replay matches all seven preparation digits and seven free digits, with exact full matrix and reset witnesses modulo $7^6$. Its derivative 6 is a unit, so a local reply lifts for every preparation on this surviving disk. This completes the fixed-sign local criterion on the specified disks. It concerns the signed matrix and reset over $\mathbf Q_7$.

### Varying the two fixed preparation tangents

The determinant and reset proof above can be applied to other initial preparation pairs. For an inert prime $p$, let $(h,T)$ run over the residue pairs from the three preparation circles. If both $T-2h$ and $T+2h$ are nonsquares, the trace-square necessity excludes quadratic irrational $U$. Otherwise evaluate the reset functions in the quadratic algebra. Since $h$ is nonzero at every strictly acute real preparation, rationality of the reset implies rationality of $F_\pm/h$. Divide out $h$ before reduction, including when $h$ is zero modulo $p$. If all remaining divisors have unit norm and the $U$ coefficients of both $F_+/h$ and $F_-/h$ are nonzero, the residue pair also excludes quadratic irrational $U$. Keep every other case.

The test depends on $h$ only through $h^2$ and the unordered pair $\{T-2h,T+2h\}$. The replay constructs its table using one of $h,-h$, then evaluates every one of the $(p+1)^3$ projective triples of preparation tangents. At $p=239$ there are $3024$ ordered residue pairs $(A,B)$ for which the test excludes quadratic irrational $U$ for every third tangent residue. Thus for any rational preparation pair reducing to one of these $3024$ pairs, every rational physical reply on the stated strict acute comparison and marked bands has rational comparison phases. The count describes what the finite test certifies.

There is also a two-parameter congruence family with the all-sign finiteness result. Let $(A_0,B_0)$ be the fixed CRT pair of the preceding proof, and require the rational parameters to be integral at the primes dividing
$$
M=7\cdot239\cdot59\cdot31\cdot43\cdot71\cdot79\cdot83\cdot103.
$$
At every listed prime other than 239 require congruence to $(A_0,B_0)$, and at 239 allow any of the 3024 certified pairs. Thus the family is the union of 3024 congruence classes modulo $M$. The mod-7 chart inequality and the mod-239 rationality proof both apply. Smoothness of the preparation quartic is witnessed by its smooth degree-four reduction at 31.

For irreducibility use the same rational sections at 31, 43 and 59. The tangent parabola at the rational comparison boundary meets the quartic with multiplicity two at its tangent point and also meets its opposite half-angle point. Its fourth intersection defines a rational section in the two preparation parameters. The factors $A$, $2\eta$, $-1/A-A$, and the leading coefficient of the quartic minus the squared parabola are all units at these three places. The resulting section has a unit first coordinate, so its sign change and both reciprocal sections remain regular. The symmetric quartic identity $f(-1/x)=f(x)/x^4$ verifies the reciprocal formulas. Every signed target and unit-leading factorization used in the degree tests therefore has the same residue as before. Their subset-degree intersections exclude all proper degrees for each of the 24 covers.

At the six ramification primes, equality modulo $p$ preserves the regular marked target, the degree and the nonzero derivatives of the central equation. In an integral local chart the equations $F=F_t=0$ have Jacobian determinant $F_xF_{tt}$, since $F_t=0$ at the residue point. The ordinate is an analytic function of $x$ there because $2y$ is a unit. Thus a nonzero determinant gives a new Hensel lift for each pencil, and that lift is simple ramification. The stored finite differences modulo $p^2$ compute this Jacobian on the reference pencil, so the parameter congruences need only be modulo $p$. On each fixed pencil, the simple ramification argument and Faltings give finitely many rational candidate preparations across the eight marked sign choices. This is a separate finiteness statement for each fixed pair. The congruences allow infinitely many rational pairs in every real neighborhood of $(A_0,B_0)$. Any use of a separately certified real window requires the pair to lie in that window. The replay recomputes all 67 factor tests and all 24 ramification checks on a second rational pair with mod-239 residues $(1,2)$, different from $(5,37)$, and which also differs modulo $p^2$ at all six ramification primes. All 21 stored nonbaseline lift pairs have changed values modulo $p^2$ while retaining the required derivatives.

### A smaller residue set on the cyclic mask-14 family

Use the fixed oriented mark and the preparations $R+[48n]W$. For mask 14, intersect the previously retained progression conditions with the remaining verified condition at 251, of period 17 with ten surviving indices, and the four additional tests below. The test at 311 is included, so the combined residues modulo 7 are $1,4,5,6$.

| Prime | Period of the preparation orbit | Retained index residues |
|---:|---:|---:|
| 263 | 31 | 20 |
| 269 | 73 | 49 |
| 271 | 37 | 24 |
| 277 | 71 | 54 |

At each place evaluate every residue of the index. Keep every undefined target chart and every allowed projective central root, including infinity. The four new periods and period 17 are pairwise coprime and coprime to the previous combined modulus 94185. The exact count is therefore
$$
6912\cdot10\cdot20\cdot49\cdot24\cdot54
=87787929600
$$
classes modulo $9518648511645$. The replay also retains the vacuous period four at 191, multiplying both the count and modulus by four. The proportion $278691840/30217931783$ is about $0.922273\%$. This gives a necessary condition for a rational reply on the stated fixed orbit.

### Five primes exclude all signed variants on the cyclic family

For the same CRT preparation curve, let $R$ be the anchor, $W$ the boundary generator, and take the preparations in
$$
R+[48]\mathbf Z W+[5472]E(\mathbf Q).
$$
At each of $31,107,131,139,1171$, the point $[48]W$ reduces to the identity. The images of multiplication by 48 on the full reduced groups have orders $1,1,3,3,38$ respectively. Thus the shift by $5472=48\operatorname{lcm}(1,1,3,3,38)$ also reduces to the identity at every one of these places. Each preparation in the displayed set reduces to $R$ at all five primes.

Use the same three sign choices at every place. The base Jacobi triple with the fixed correction on its second component and the base signed chord triple are rational functions on the preparation curve. They have the same squares, and all three corresponding components are positive on the same reference interval. Hence they agree on that interval and are identical on the integral curve. The quotient formulas at 139 therefore specialize the same rational triple even when the original chord expression has a nonunit divisor.

Test the eight sign triples and all four masks with the homogeneous central Cayley equation. The numbers of surviving sign-and-mask pairs after the five successive constraints are $27,16,7,3,0$. After the first four tests, only sign $(-1,1,1)$ in masks 11 and 15 and sign $(1,1,1)$ in mask 14 remain. At 1171 each of these has a degree-20 polynomial with unit leading coefficient and no root in the residue field. The leading coefficient excludes infinity. Thus the entire displayed set has no strictly acute rational marked reply with the stipulated matrix and reset, for any of the eight sign choices. In particular it contains the whole cyclic orbit. The earlier smaller-prime mask-14 density describes only the subset of places in that sieve.

### Eleven residue tests on the full rational translate

Retain the fixed CRT preparation parameters and consider $R+[48]E(\mathbf Q)$. At every prime in the table, enumerate the full finite group, apply multiplication by 48, and add the reduced anchor. For each resulting preparation, test the same eight signed marks and four reply masks. The first two primes use complete finite signed word enumeration. The others use the necessary homogeneous central equation, retaining any undefined chart. At 131 the missing chord quotient is recovered by $r=-y([39]G)/(\ell k)$ with unit denominator. At 139 use the already verified regular signed Jacobi formulas.

| Prime | Size of the translated image |
|---:|---:|
| 11 | 1 |
| 19 | 1 |
| 31 | 1 |
| 107 | 1 |
| 131 | 3 |
| 139 | 3 |
| 1171 | 38 |
| 1367 | 14 |
| 1427 | 15 |
| 1523 | 16 |
| 3499 | 12 |

The first seven places retain 1153 of the 10944 sign, mask and preparation residue tuples in the Cartesian product. A search through the 240 primes congruent to 3 modulo 4 in $1171<p\le5000$ found exactly the four additional places in the table with full image size at most 16. Their 57 preparation rows all have regular target charts. Across the eight sign triples and four masks, the 1824 central polynomials all have degree 20. Of these, 656 have no projective root.

To combine the tests, for each fixed sign and mask multiply the number of retained preparation residues at each prime, then sum over the signs and masks. This gives 9016104 retained tuples out of 441262080, or $375671/18385920\approx2.043254\%$. Twelve sign-and-mask pairs have a nonempty product. Every rational reply on the full translate must reduce to one of these tuples. The simultaneous reductions of rational points form a subset of this Cartesian product, so the percentage describes the finite tests.

### What a rational reply would imply for the preparation rank

On this fixed preparation curve, direct rational addition gives a nonzero two-torsion point $T=R+W=(z,0)$. Write the cubic after shifting $x$ by $z$ as $X(X^2+aX+b^2)$, with $b>0$. Here $b$ and $v=\sqrt{a-2b}$ are rational, and the point $H=(z-b,bv)$ in the original chart doubles to $T$. The replay verifies all these identities exactly. The good reductions at 7 and 11 have orders 8 and 12, so the rational torsion order divides 4. The point $H$ has order four and generates the torsion. The reductions of $W$ have orders 8 and 12, so $W$ has infinite order.

At $(\ell,p)=(2,7),(3,11),(19,647)$, enumerate the full reduced group and the image of multiplication by $\ell$. Their sizes are respectively $(8,4),(12,4),(608,32)$. In each case none of the four reductions of $W+jH$, for $0\le j<4$, belongs to the image of multiplication by $\ell$. Hence the class of $W$ in the rational group modulo torsion is divisible by none of $2,3,19$.

If the rational rank is one, write $W=kG+T_0$ with $G$ a generator modulo torsion and $T_0$ torsion. Then $k$ is coprime to $114=2\cdot3\cdot19$. Choose integers $u,v$ with $uk+114v=1$. Multiplication by 48 kills $T_0$, so
$$
[48]G=[48u]W+[5472v]G.
$$
Every preparation in $R+[48]E(\mathbf Q)$ then belongs to the five-prime excluded set $R+[48]\mathbf ZW+[5472]E(\mathbf Q)$. Thus a rational physical reply on the full translate requires rational rank at least two.

The torsion relation has a symbolic form. In the quartic chart with origin $(A,\eta)$, the following identities hold over $\mathbf Q(A,B)$. The point $T$ is the image of $(-1/A,\eta/A^2)$ and the image of $(B,2\sin(\mathrm{first}))$ doubles to $T$. The parabola anchor satisfies $R+W=T$. The replay substitutes both rational half-angle phases into the quartic coefficients, applies the cubic chart, and verifies the three identities by exact rational-function arithmetic. These identities specialize wherever the displayed formulas are regular and the cubic is smooth. The rank-one exclusion uses the additional reduction tests on the fixed pencil.

### A congruence family with the rank-one obstruction

Keep the preparation pairs of the preceding congruence family and impose six further prime conditions. At every prime dividing
$$
N=7\cdot11\cdot31\cdot43\cdot59\cdot71\cdot79\cdot83\cdot103\cdot107\cdot131\cdot139\cdot647\cdot1171
$$
take the residues of the fixed CRT pair. At 239 allow any of the 3024 certified pairs. This gives 3024 classes modulo $239N=102447789846674420852214668311$. For each fixed rational pair in this family, the comparison rationality and all-sign finiteness theorems apply. Moreover, if the preparation curve has rational rank one, the full translate $R+[48]E(\mathbf Q)$ admits no strictly acute rational physical reply in any of the four masks.

To see the transfer, take $H$ from the quartic point $(B,2\sin(\mathrm{first}))$ and $T=2H$. Use the anchor $R=T-W$, which agrees with the three-point parabola anchor by the rational-function identity above. In the elliptic chart written as $y^2=x^3+c_2x^2+a_4x+a_6$, the boundary point $W$ uses the denominator $4\eta^2$ in its first coordinate and $4\eta$ in its second. The chart for $H$ uses $B-A$ and $\eta$. For $R$ the difference between the first coordinates of $T$ and $W$ is a unit, and the inverse quartic chart at $R$ has a unit denominator. These facts hold at $7,11,31,107,131,139,647,1171$ by reduction. Each new pair therefore has the same reduced cubic, points and chart at the eight places.

The sign labels can be fixed uniformly. Over the function field of the generic preparation quartic the signed chord and corrected Jacobi components have equal squares. The quartic is geometrically integral over the parameter field, since its smooth degree-four specialization at 31 witnesses a nonzero discriminant. Each ratio of the two corresponding components is thus a constant sign. A common positive reference interval gives the positive sign for all three, so the rational formulas agree identically. This identity specializes wherever the expressions are regular. In particular at 139 the cancelled Jacobi formulas evaluate the same signed target as the chord formulas on the other places.

The reductions at 7 and 11 force the same order-four rational torsion and infinite order of $W$. The three divisibility witnesses at 7, 11 and 647 transfer because the full reduced groups and the points $W+jH$ are unchanged. At the other five primes the same 160 signed central tests on the reduced anchor apply. The proof now uses the same rank-one decomposition in each fibre. For a second rational parameter pair with residues $(1,2)$ at 239, the replay checks all eight groups and the required denominators, all three divisibility witnesses and all 160 signed tests. The rank hypothesis remains a condition on the individual curve.

### A normalized cubic and explicit sections

Write $\alpha=2\arctan A$ and $\beta=2\arctan B$ for the first two preparation phases. Set
$$
s=\frac{4A}{(1+A^2)(1+B^2)},\qquad t=s^2+s\sin(\beta-\alpha).
$$
If $T=(z,0)$ in the original cubic, the change $x=z+4X$, $y=8Y$ gives
$$
Y^2=X\bigl(X^2+(1+2t)X+t^2\bigr).
$$
Its discriminant is $16t^4(1+4t)$. The sections on this model are
$$
T=(0,0),\qquad H=(-t,t),\qquad W=(-s^2,s^2\cos(\beta-\alpha)).
$$
For the last point, the cubic evaluated at $X=-s^2$ becomes
$s^4\bigl(1-((t-s^2)/s)^2\bigr)=s^4\cos^2(\beta-\alpha)$. The translation and scaling, and the coordinates of all three points, are exact identities over $\mathbf Q(A,B)$. Thus the elliptic model depends on a single rational parameter $t$, and the boundary section retains the explicit geometric data $s$ and $\beta-\alpha$.

### Rank on the normalized base and the marked double cover

Over $\mathbf C(t)$ the normalized cubic has discriminant $16t^4(1+4t)$ and invariant $c_4=16(t^2+4t+1)$. At infinity put $u=1/t$ and use the minimal model with coefficients $a_2=u^2+2u$, $a_4=u^2$. The valuations of $(c_4,c_6,\Delta)$ are $(2,3,7)$ there. The only singular fibres are thus of types $I_4$ at 0, $I_1$ at $-1/4$, and $I_1^*$ at infinity. The elliptic surface is rational: the equation is $Y^2-X^2=X(t+X)^2$, and the rational variables $a=Y/X$, $b=(t+X)/X$ give
$$
X=(a^2-1)/b^2,\qquad Y=aX,\qquad t=(b-1)X.
$$
The relatively minimal rational elliptic surface has Picard number ten. The root lattices of the reducible fibres are $A_3$ and $D_5$ of ranks three and five. Shioda--Tate gives geometric generic rank $10-2-3-5=0$. The trivial lattice has discriminant of magnitude 16, since each of $A_3,D_5$ has discriminant four. Unimodularity of the Néron--Severi lattice of the rational surface then gives torsion of order four. The section $H=(-t,t)$ generates it.

Let $q=\tan((\beta-\alpha)/2)$, so the added comparison data satisfy
$$
t=s^2+2sq/(1+q^2).
$$
Over $K=\mathbf C(t)$ the smooth projective curve $D$ of these data has quartic model
$$
Z^2=t(1+q^2)^2+q^2,\qquad Z=s(1+q^2)+q .
$$
The boundary point defines the map $D\to E$ by $X=-s^2$, $Y=s^2(1-q^2)/(1+q^2)$. Conversely $q=s(t+X)/(Y-X)$. Hence this is the quadratic base extension obtained by adjoining $\sqrt{-X}$. The divisor of $X$ on $E$ is $2(T)-2(O)$. The divisor $(T)-(O)$ is nonprincipal on the elliptic curve, even after extending the constant field. Thus the double cover is connected and étale. Its smooth projective normalization has genus one. At $(q,Z)=(i,-i)$ the value of $s$ has a simple pole, so this point maps to $O$. Choosing that point as origin makes the degree-two map an isogeny.

For this base change, the group $E(K(D))$ consists of constant points in $E(K)$ and morphisms from $D$ to $E$ taking the chosen origin to $O$. Such morphisms are elliptic homomorphisms. The nonconstant $j$ invariant of $E$ gives geometric endomorphism ring $\mathbf Z$. Since $D$ is isogenous to $E$, this homomorphism group has rank one, and the constant points have rank zero. The covering map itself is primitive in the free group because its degree is two, whereas composition with multiplication by an integer of absolute value at least two would have degree divisible by four. Therefore over the intermediate marked function field the free part has rank one and is generated by $W$.

The full preparation field still contains a further extension. In terms of $q$ and $B$ one has $A=(B-q)/(1+Bq)$ and
$$
s=\frac{4(B-q)(1+Bq)}{(1+q^2)(1+B^2)^2}.
$$
This rational map has degree four in $B$ over $\mathbf C(q)$. The replay checks coprimality of numerator and denominator. The rank-one result is for the intermediate field with $s,q$ transcendental and the indicated $t$ relation. The next section determines the rank after the additional degree-four extension. The rank at fixed rational preparations remains open.

### Generic rank on the full two-parameter preparation field

The normalized elliptic curve has rank one over $\mathbf C(A,B)$. This concerns rational functions of the two preparation parameters. A fixed rational preparation can have additional rational points.

Use $v=2B/(1+B^2)$, $w=(1-B^2)/(1+B^2)$, $c=1+w$, and $z=2A/(1-A^2)$. Write $D=1+z^2$ and $n=cz(z+v)$. The normalized parameter is $t=n/D$. The extension from $\mathbf C(B,z)$ to $\mathbf C(B,A)$ is quadratic with square class $D$, since $(1+A^2)/(1-A^2)$ is a square root and $A=z/(1+\sqrt D)$. Denote the curve over $\mathbf C(B,z)$ by $E$, and denote the $D$-twist by $E^{(D)}$.

**The quotient has geometric rank zero.** For the elliptic surface over the $z$-line, the simple zeros of $n$, $D+4n$, and $D$ give two fibres of each type $I_4$, $I_1$, and $I_1^*$, respectively. The three quadratics are pairwise coprime and squarefree in projective coordinates. A global Weierstrass model uses $X_0=D^2 X,\ Y_0=D^3Y$ and coefficients $a_2=D(D+2n),\ a_4=D^2n^2$, with $D,n$ viewed as quadratic binary forms. At a zero of $D$ the invariant orders are $2,3,7$. The model is minimal, the Euler number is 24, and the resolved elliptic surface is K3. Its trivial lattice has rank $2+2\cdot3+2\cdot5=18$.

Specialize first at $B=2$, then reduce modulo 13. The six projective fibre locations remain distinct in both specializations. Modulo 13 the $I_4$ fibres are at 0 and 7, the $I_1^*$ fibres at 5 and 8, and the $I_1$ fibres at 11 and infinity. At infinity $D+4n$ has a simple zero, as its homogeneous reduction is $Z(7z+Z)$. The Weierstrass models have the same rational double point types $A_3,D_5$ throughout these specializations. The simultaneous-resolution theorem for rational double points gives smooth proper models after a finite base change of the specialization traits. It applies here to the tame $A_3,D_5$ points, including in residue characteristic 13. Smooth proper specialization therefore injects geometric Néron–Severi groups after tensoring with $\mathbf Q$. See M. Artin, *Algebraic construction of Brieskorn's resolutions*, J. Algebra 29 (1974), 330–348.

Over $\mathbf F_{13^m}$, the trace on the four-dimensional orthogonal complement of the trivial lattice in degree-two étale cohomology is $-\sum_z a_z$. Here $a_z=-\sum_x\chi(x((x+t)^2+x))$ in a finite-$t$ fibre, with the same formula for the two nodal fibre types. Additive fibres contribute zero. This follows by summing the fibre trace formula: degree zero contributes $1+13^m$ over the base and degree two contributes $13^m(1+13^m)$ and the trace on the extra fibre components. Their sum accounts for degrees zero and four of the surface and the trivial lattice in degree two. The replay includes $z=\infty$, with $t=c$. The traces for $m=1,2$ are $12,-220$. The second elementary symmetric coefficient is $182$. Poincaré duality pairs eigenvalues by $\lambda\mapsto 13^2/\lambda$, and the nonzero middle coefficient forces determinant $13^4$. The polynomial for the eigenvalues divided by 13 is, up to a nonzero scalar,
$$
13U^4-12U^3+14U^2-12U+13.
$$
For any root $U$, the sum $U+U^{-1}$ has irreducible polynomial $13V^2-12V-12$. Its trace $12/13$ is nonintegral, so $U$ is no root of unity. Divisor classes defined over a finite extension would give eigenvalues that become 1 after a power on the Tate-twisted cohomology. The rank of the geometric Néron–Severi group is therefore exactly 18 on the reduction and at most 18 generically. Shioda–Tate gives quotient rank zero.

**The twist has rank one over $\mathbf C(B,z)$.** The twisted model is
$$
y^2=x\big((x+n)^2+Dx\big).
$$
The discriminant is $16n^4D(D+4n)$. The surface has two $I_4$ and four $I_1$ fibres, so it is a rational elliptic surface with geometric Mordell–Weil rank $10-2-2\cdot3=2$. The geometric torsion is generated by $(0,0)$. Indeed, torsion injects into the component groups of the two $I_4$ fibres by the height formula, so its exponent divides four. The other two points of order two require $\sqrt{D(D+4n)}$. A half of $(0,0)$ must have $x=\pm n$ by the duplication formula, and its squared ordinate would be $n^2(D+4n)$ or $n^2D$. Neither is a square over the geometric constant field with $z$ variable.

Set $u=1+v^2$. Two explicit points are
$$
W'=(-c^2z^2,\ c^2z^2(w+vz)),\qquad
P=(-uz^2,\ \sqrt u\,z^2(c-u-cvz)).
$$
Both have infinite order by the torsion calculation. The numerator of $u=(B^4+6B^2+1)/(1+B^2)^2$ has four simple zeros, so $u$ is not a square in $\mathbf C(B)$. The constant involution sends $P$ to $-P$ and fixes $W'$. Thus the two points are independent and span the two geometric rank directions over $\mathbf Q$. The invariant direction is precisely the rational span of $W'$. The quadratic rank decomposition now gives
$$
\operatorname{rank} E(\mathbf C(A,B))=0+1=1.
$$
The section $W'$ corresponds to the boundary point $W$. It is also possible to determine the generators over the full preparation field.

**Generators on the full preparation field.** On the rational twisted surface, $W'$ is disjoint from the zero section. At $z=0$ it and $T=(0,0)$ meet component 2 of $I_4$. For $W'$, this follows in the local split node chart: the abscissa has order two, both nodal branch coordinates have order at least two, and the smoothing parameter has order four, so the orders are $(2,2)$. At $z=-v$ its abscissa is nonzero and it meets the identity component. Shioda's height formula gives $h(W')=2-1=1$, and the quadratic pullback doubles it to $h(W)=2$. The full surface has four $I_4$, two $I_2$ and four $I_1$ fibres. The $I_2$ fibres are over the two ramified poles of $t$; the original $I_1^*$ valuations $(2,3,7)$ double and minimalization subtracts $(4,6,12)$. All heights are in $\tfrac14\mathbf Z$. Thus the index of $W$ modulo torsion is either one or two. Torsion injects into the component groups and has exponent dividing four. The discriminant $1+4t=(D+4n)/D$ has simple unramified zeros of odd valuation, so $T$ is the only nonzero point of order two. The full torsion is generated by $H=(-t,t)$ of order four.

It remains to rule out halves of $W+jH$. On the model with rational two-torsion at the origin, the abscissa square class is a homomorphism, with the value at $T$ given by the second coefficient $a_4$. The class of $W$ is trivial and that of $H$ is the class of $n$, which has two simple unramified zeros. This rules out the two odd shifts. On the twist over the same quadratic field, the remaining candidates are $W'$ and $W'+T$. Their abscissas are $-c^2z^2$ and $-(z+v)^2$, respectively. For a point with abscissa $x=r^2\ne0$, ordinate $y$, on $y^2=x(x^2+a x+b)$, a necessary condition for a half is that one of $a+2x\pm 2y/r$ be a square. Indeed the preimages under the dual two-isogeny have abscissas $a+2x\pm 2y/r$, obtained from the dual abscissa formula $x=(x'-2a+(a^2-4b)/x')/4$. A point coming from the forward two-isogeny has square abscissa, by its formula $x'=y_0^2/x_0^2$.

Take $a=D+2n$ on the twist. For $W'$ and $W'+T$, the respective plus candidates factor as
$$
(1+iz)(1-iz+2cz(v+iw)),\qquad
(1-iz)(1+iz+2(z+v)(-v+iw)).
$$
Replacing $i$ by $-i$ gives the minus candidates. In either pair the two candidates multiply to $D(D+4n)$. Each has exactly one simple zero of $D+4n$, away from the branch locus of adjoining $\sqrt D$, so each remains nonsquare after the quadratic extension. This rules out both even shifts and proves
$$
E(\mathbf C(A,B))=\mathbf Z W\oplus(\mathbf Z/4\mathbf Z)H.
$$
The generators are defined over $\mathbf Q(A,B)$, so the same formula holds there. The generic calculation leaves the arithmetic rank at fixed $A,B$ open.

### Constraints on rational-function families of five-phase replies

Let $K=\mathbf Q(A,B)$, and suppose the third preparation tangent and all five reply tangents are rational functions in $K$. Suppose they satisfy the signed matching problem on a nonempty real open set of first and middle preparation parameters, with strict acute preparation, comparison, and marked angles. The clock is the stated reset, and the return uses the degree-$[39]$ mark.

**Comparison rationality over the function field.** Use $U=\cos^2 Q$, $V=\cos^2 P$ and the preparation invariants $T=U+V$, $UV=h^2$. If $U^2-TU+h^2$ is irreducible as a polynomial in $U$ over $K$, Hilbert irreducibility with weak approximation gives a rational specialization in the physical real open set and in the $239$-adic class $(A,B)=(5,37)\bmod239$ where the polynomial stays irreducible. One can avoid the proper loci where the input rational functions have poles or the discriminant vanishes. The residue certificate at 239 applies to every projective residue of the third tangent, so the rational physical reply at this specialization forces both comparison phases to be rational. This contradicts irreducibility. If the discriminant vanishes identically, the double root is already rational over $K$. Thus $U$ and $V$ belong to $K$.

Apply the determinant sign argument over $K$, now inside $K(\sqrt U,i)$. If $\cos Q\notin K$, its sign involution fixes $i$ because $K(\sqrt U)$ embeds in the real analytic branches of the physical open set. It conjugates the first marked phase and negates the second and third. The marked determinant is rational over $K(i)$, so the first marked phase would be real. Its sine is strictly positive. Therefore $\cos Q\in K$, and the rational companion formulas give the remaining comparison coordinates. The perpendicular vector used in the quartic chart is generically nonzero, since it can vanish only when $\|\mathbf v\|^2=v_1$, a nonidentity in $A,B$. The reconstructed comparison consequently defines a point of the preparation elliptic curve over $K$.

**Boundary sections.** The function-field generators give a unique preparation section of the form $nW+jH$ with $n\in\mathbf Z$ and $j\in\{0,1,2,3\}$. The eight exact sections with $n=0$ or $1$ are excluded by strict acuteness of the third preparation angle. In the quartic coordinate $(p,y)$, the four torsion points have coordinates
$$
(A,\eta),\quad (B,2\sin\alpha),\quad
(-1/A,\eta/A^2),\quad (-1/B,2\sin\alpha/B^2)
$$
in order $O,H,2H,3H$. The quartic ordinate involution takes a point $P$ to $W-P$. In the four listed cases the reconstructed last phases are $(1,0),(-1,0),(1,0),(-1,0)$, and reversing the ordinate negates that phase. The symbolic replay checks the group and reconstruction identities over $K$.

**Specialization of the necessary signed equation.** At each selected inert prime $p$ and residue pair $(a,b)$, the pointed quartic and the cubic have good reduction, and the order of the reduced $W$ divides 48. The check therefore depends on $(n\bmod48,j)$, the eight mark sign triples and four masks. Choose algebraically independent lifts of $a,b$ in the corresponding $p$-adic balls. Such lifts exist since the algebraic closure of any countable subfield in $\mathbf Q_p$ is countable and a residue ball is uncountable. Evaluation embeds $K$ into $\mathbf Q_p$. All rational-function identities of the assumed reply remain identities after this embedding, and its projective centre phase has a residue even when the affine tangent has a pole. Elliptic reduction commutes with multiplication and addition. Whenever the target chart has unit divisors, the degree-twenty homogeneous Cayley polynomial specializes to that chart's residue polynomial. Full affine degree excludes the point at infinity. Coprimality with $X^p-X$ excludes every finite residue, and hence excludes the whole integer section class for that sign and mask. A degree drop or undefined chart leaves the class in the test. The equations keep their signs throughout. No lower-dimensional parameter family can be inferred from this two-parameter specialization argument.

Across the 35 selected good residue pairs, the root tests reduce the $48\cdot4\cdot8\cdot4=6144$ labels to 64. The first 34 checks leave 67 labels. The last pair, $(A,B)=(5,8)\bmod31$, removes the three labels with $(n,j)=(25,2)\bmod(48,4)$. Every surviving label satisfies
$$
j=0,\qquad n\equiv 0\ \text{or}\ 1\pmod{48}.
$$
The exact sections $n=0$ and $n=1$ are excluded by the earlier acuteness calculation. Other integers in these two residue classes still require a reply test. The calculation also leaves the arithmetic rank of a fixed rational preparation curve open.

### Finiteness on the two-parameter function field

Let $K=\mathbf Q(A,B)$. For each sign triple and each of the three distinct masks, let $C$ be the smooth proper normalization of the degree-twenty central Cayley cover of the generic preparation elliptic curve $E/K$. There are 24 such covers. Each $C(K)$ is finite. In particular, only finitely many integers $n$ can occur for physical rational-function replies on the marked branch.

**Generic covers.** The parameter-neighborhood certificates give a common two-parameter congruence class on which every one of the 24 central polynomials has degree twenty and is irreducible over the function field of its specialized elliptic curve. This class is Zariski dense in the parameter plane: one may take an entire product of integral arithmetic progressions. A generic proper factorization would specialize to a proper factorization over the specialized elliptic function field on a nonempty parameter open set. Indeed one can write its monic factors and their denominators in the quartic function field, then remove the proper parameter locus where any denominator is identically zero on the elliptic fibre. The degree in the central variable of each monic factor is preserved. Density contradicts the certified irreducible specializations, so each generic cover is arithmetically irreducible.

Each generic cover also has simple ramification after passing to an algebraic closure of $K$. Use the ramification incidence given by the quartic equation and by $F=F_t=0$, with $t$ the central reply tangent. At the stored finite-field witness the derivative $2y$ of the quartic equation in the signed ordinate is a unit. After eliminating the ordinate locally, the determinant for the remaining equations in $(x,t)$ is $F_x F_{tt}$, which is nonzero by the certificate. Take the integral parameter base over $\mathbf Z[1/N]$ with the chart denominators inverted and $p\nmid N$ at the selected witness. The relative Jacobian criterion makes the incidence étale over this base at the witness. The chart denominators and these derivatives remain units on a neighborhood of the witness. The image of that étale neighborhood is open and meets the generic parameter point. Thus the generic equations have a point with $F=F_t=0$, $F_xF_{tt}\ne0$. There the cover is smooth and the projection to the preparation has ramification index two. The geometric components of the normalization are permuted transitively by Galois because the generic cover is arithmetically irreducible. Hence each component ramifies. Riemann–Hurwitz over the genus-one base gives genus at least two on each component.

**A common specialization.** Spread out the smooth proper normalizations and their morphisms to the elliptic family over a nonempty open subset of the rational parameter plane. Shrink this open subset so that all models are smooth proper and every component of every geometric fibre has genus at least two. One can first separate the generic components after a finite extension, spread them out with their constant genera, and shrink before descending this fibrewise property. The elliptic family and its sections $W,H$ also extend over this open. Choose a rational parameter pair in it and in the dense congruence class which retains the certified reductions of $W$ and $H$ at 7 and 11. At such a pair $b$, $H_b$ has order four and $W_b$ has infinite order, so the specialization
$$
E(K)=\mathbf ZW\oplus(\mathbf Z/4)H \longrightarrow E_b(\mathbf Q)
$$
is injective. No upper bound on the rank of $E_b(\mathbf Q)$ is needed.

A $K$-rational point of a generic normalization gives a rational section over the parameter surface. Resolve its indeterminacy near $b$ by point blowups. Each exceptional geometric rational curve maps into a geometric fibre of the smooth model. Since every fibre component has genus at least two, each such rational curve maps to a point. The connected exceptional fibre maps to one point. The section descends over $b$: the closure of its graph has singleton geometric fibres near this point, and the proper birational graph projection is then finite and is an isomorphism onto the normal base there. This gives a rational specialization in $C_b(\mathbf Q)$ for every generic point. Compatibility with the elliptic projection follows by separatedness. Faltings gives a finite set $C_b(\mathbf Q)$. Injectivity on $E(K)$ bounds the possible elliptic images of $C(K)$ by a finite set, and the finite cover has only finitely many points over each image. This reasoning does not require injectivity of specialization on $C(K)$ itself.

For physical replies on a nonempty real open set, comparison rationality gives a generic preparation section as above. The regular Cayley chart gives a point of one of the normalizations, except possibly at singular points of the affine cover. Those singular points and the finitely many target poles and omitted charts have only finitely many elliptic images on the generic curve. They add at most finitely many indices. Thus the proof gives finiteness of the integer preparation indices, including chart exceptions. The proof is ineffective and does not identify the finite set or assert a fixed-preparation rank.

### Refinement of the preparation-index congruence

The remaining generic preparation sections have the form $nW$ with $n\equiv0$ or $1\pmod{48}$. To refine the integer condition, test finite reductions for which the exact order $d$ of $W$ divides a new modulus $L$ containing 48 as a divisor. Each initial signed label lifts to $L/48$ labels, with the same sign and reply mask. At each selected residue pair the section $nW$ reduces to the multiple indexed by $n\bmod d$. The cubic and quartic must have good reduction. The replay only excludes a label at an integral signed target in a regular chart where the Cayley polynomial has exact degree 20 and is coprime to $X^p-X$. This tests all projective central tangents. It retains undefined targets, the two boundary reductions, and degree drops.

| Modulus $L$ | Residue pairs | Initial labels | Retained labels |
|---:|---:|---:|---:|
| 96 | 8 | 128 | 64 |
| 240 | 16 | 320 | 64 |
| 336 | 17 | 448 | 64 |
| 528 | 18 | 704 | 64 |
| 624 | 18 | 832 | 64 |

In each row the exact retained labels have index 0 or 1, with all eight sign triples and all four masks retained at those two residues. The individual signs remain fixed across specializations. Because all five moduli are divisible by 48, their choices of 0 or 1 must agree modulo 48 and hence agree as choices. Their least common multiple is 480480. Any physical rational-function family on the stated two-parameter marked branch therefore requires
$$
n\equiv0\quad\text{or}\quad n\equiv1\pmod{480480}.
$$
The two exact sections at $n=0,1$ fail strict preparation acuteness. Consequently any remaining integer index has $|n|\ge480479$. This is a bound on the section coefficient in the generic Mordell–Weil group. The existence of a reply at a remaining index and the enumeration of the finite exceptional set remain open.

**Degree of the elliptic section.** Fix $B$ as a transcendental constant and use the minimal K3 surface over the $A$-line. Put $D=(1+A^2)^2$ and $N=Dt$. The integral model has abscissa $x_{mathrm{int}}=DX$ and coefficients $a_2=D+2N$, $a_4=N^2$. Its four $I_4$, two $I_2$, and four $I_1$ fibres give $\chi=2$. By the height calculation for $W$, the section $P=nW$ satisfies
$$
2n^2=4+2(P\cdot O)-\sum_v\operatorname{contr}_v(P),\qquad P\cdot O\ge n^2-2 .
$$
At a finite place of the $A$-line where $P$ meets the zero section with multiplicity $m$, the integral abscissa has a pole of order $2m$. Division by the polynomial $D$ cannot reduce this pole order. At infinity use the scaled abscissa $A^{-4}x_{\mathrm{int}}$ and the unit $A^{-4}D$. Summing the resulting poles of $X=x_{\mathrm{int}}/D$ gives
$$
\deg_A X(nW)\ge 2n^2-4\ge 461720138878 .
$$
Here degree means the larger of the numerator and denominator degrees after cancellation. The bound applies to the normalized elliptic abscissa for any remaining integer index.

**Degree of the third preparation tangent.** Write $m$ for the degree in $A$ of the third preparation half-angle tangent, and $M$ for that of the first comparison tangent $p$. The total rotation coordinates $C,S$ and the comparison product $h$ have a common denominator of degree at most $2m+2$ in $A$, with numerators bounded by the same degree. The comparison equation is
$$
C(1-p^2)^2+2S p(1-p^2)-h(1+p^2)^2=0.
$$
After clearing that common denominator, the nonzero polynomial has $A$-degree at most $2m+2$. It is nonzero because otherwise its coefficients would give $C=S=h=0$, contradicting $C^2+S^2=1$. Writing $p=u/v$ in coprime polynomials, the primitive factor $v p_{\mathrm{var}}-u$ divides the polynomial with indeterminate $p_{\mathrm{var}}$. Additivity of $A$-degree in this product shows $M\le2m+2$.

For the remaining sections $p\ne A$ identically, since the two ordinates over $A$ give $O,W$. The strictly acute first comparison angle also ensures a finite half-angle tangent. Put $\delta=p-A$, let $f$ denote the preparation quartic, and set $\lambda=f'(A)$ with differentiation in the quartic variable. The preparation cubic abscissa and the abscissa of its two-torsion point satisfy
$$
x=\frac{2\eta(y+\eta)}{\delta^2}+\frac{\lambda}{\delta},\qquad
x_T=\frac{2\eta^2-A\lambda}{1+A^2},\qquad X=(x-x_T)/4 .
$$
The identity for $x_T$ comes from the quartic point $(-1/A,\eta/A^2)$.

To bound poles, the coefficients of $f$ have pole order at most two at $A=\pm i$ and are regular everywhere else, including infinity. This follows from their formulas in the preparation vector. Its components have denominators dividing $(1+A^2)^2$ up to constants in $B$, and its squared norm is $(\cos\alpha\cos\beta)^2+\sin^2\alpha$. Thus at a point where $p$ has pole order $k$ (taking $k=0$ if it is regular), $y^2=f(p)$ bounds the pole order of $y$ by $2k+1$ at $\pm i$ and by $2k$ elsewhere. The polynomial $\eta$ has degree at most two. The pole orders of $\lambda$ are at most two at $\pm i$, at most three at infinity, and zero elsewhere. The displayed expression for $x_T$ gives the bounds three, two, and zero at the same places.

At each place put $e=\max(0,\operatorname{ord}\delta)$. At a finite place other than $\pm i$, the pole order of $X$ is at most $2e$. If $p$ has a pole there then $\delta$ has the same pole and cancels the possible poles from $y$ in the first term. At $\pm i$ the same argument gives a bound $2e+3$, including subtraction of $x_T$. At infinity, when $k>1$, $\delta$ has pole order $k$ and the two terms of $x$ have poles of order at most two. When $k\le1$, the bounds on $y,\eta,\lambda$ give a pole of order at most $2e+4$. Summing gives $\deg_A X\le2\deg_A\delta+10\le2M+12\le4m+16$. Consequently any remaining rational-function family satisfies
$$
m\ge \left\lceil\frac{461720138878-16}{4}\right\rceil=115430034716 .
$$
This is a lower bound on the degree of the third preparation tangent itself.

### Coefficient degrees and bad fibres of the generic reply cover

Fix $B$ as a transcendental constant and let $k$ be an algebraic closure of $\mathbf Q(B)$ enlarged to contain $i$. Use the surface that doubly covers $\mathbf P^1_A\times\mathbf P^1_p$ with equation
$$
Y^2=F_{4,4}(A,p),\qquad Y=(1+A^2)y .
$$
A scalar depending only on $B$ can be absorbed into $Y$. The replay verifies that the cleared quartic has bidegree $(4,4)$, has no $A$-only factor, and is generically squarefree of degree four in $p$. The leading degrees rule out an entire fibre at $A=\infty$ or a horizontal component at $p=\infty$. The branch divisor is thus reduced and the double cover is normal. Its pushforward of the structure sheaf is $\mathcal O\oplus\mathcal O(-2,-2)$. In the degree calculations below all indicated line bundles on the product are pulled back to this double cover.

Put $J=1+A^2$ and $G=1+p^2$. The total preparation circle has denominator $JGY$ of bidegree $(4,4)$, as follows by substituting the preparation vector and $y=Y/J$ into the reconstruction formula. The second comparison phase uses one additional $G$, and the products $h=\cos P\cos Q$ and $\nu=\sin P\cos Q$ use one further $G$. Thus these phases and products, including $w=\sin Q$ and $q=\cos Q$, have common effective pole bound $D$ given by $JG^3Y$, with class $L=(4,8)$. The third preparation phase uses one additional factor $J$ beyond the total circle. The two numerators for the frame axes then use one further factor $J$ to form the along and across expressions. These expressions have common pole bound of class $(8,4)$. Multiplying by $\nu,w$ and dividing by $1-h^2$ gives a common pole bound for the axes of class at most $(8,4)+3L$.

The marked Legendre model is $y_L^2=x_L(x_L-1)(x_L-d)$, $d=1-\nu^2$, and $G_L=(w^2,whq)$. In the Weierstrass division polynomials give $x_L,y_L,a_2,a_4$ weights $2,3,2,4$. The polynomials $\psi_{39}$ and $\phi_{39}$ have weights $1520$ and $3042$. If $s_D$ is a section defining $D$, the numerator $s_D^{3042}\phi_{39}$ is regular in its bundle, and
$$
x_L([39]G_L)=
\frac{s_D^{3042}\phi_{39}}{s_D^2(s_D^{1520}\psi_{39})^2}.
$$
Consequently its poles are bounded by twice $D_{39}=D+(s_D^{1520}\psi_{39})_0$, of class $M=1521L$. The exact square identities for $\ell,k,r$ give the common pole bound $D_{39}$ for all three. For the second marked phase, both numerator $k+i\nu$ and denominator $r$ become regular sections of this same bundle after multiplying by its defining section. Its pole bound therefore has class $M$. The first phase has class bound $M+3L$, and the third has bound $M$. Multiplying the three axis factors yields a joint effective denominator for all matrix entries of class
$$
T=3M+12L+3(8,4)=(18324,36612).
$$
The reset is the first cosine times $k$ and is also bounded by this denominator: the common bound uses $D_{39}$ twice and uses the first-phase denominator.

The normalized determinant is, up to sign, the product of the three marked phases. It has a pole bound of class $3M+3L$, with an effective denominator dividing the same common denominator of class $T$. In the raw central eliminant, assign weight one to this determinant as well as to each matrix entry and the reset. The degree replay then gives total weight at most 24. The unitary normalization uses only linear combinations of the entries and a sign on the reset. For polynomial degree purposes use the unscaled Cayley homogenization, whose coefficients have joint bound $24T$. Thus in the product of the generic elliptic fibre with the central projective line the closure has central degree at most 20 and coefficient-bundle degree at most $2\cdot24\cdot36612$. Adjunction on the product gives arithmetic genus $1+(e-1)d$ for a component of central degree $e$ and coefficient degree $d$. The genus of its normalization is therefore at most $33390145$.

For a component, choose a primitive parameter $z=t_{\rm cent}+\lambda Y$ with generic constant $\lambda$. The linear shift adds at most $(40,40)$ to the coefficient bounds. Any section of a pulled-back bundle of class $(a,b)$ is represented by $U+YV$, with $U,V$ of bidegrees at most $(a,b)$ and $(a-2,b-2)$, respectively. Its norm is $U^2-F_{4,4}V^2$ and has bidegree at most $(2a,2b)$. Thus the shifted norm gives a plane equation in $(A,p,z)$ with degrees at most $879632$ in $A$, $1757456$ in $p$ and 40 in $z$. Primitive squarefree factor extraction preserves the bounds and yields an equation of the chosen function field.

Take the resultant of this equation and its $z$ derivative. It is nonzero and has degrees bounded by $79$ times the respective coefficient bounds. Write it as an $A$-content times horizontal factors. Remove repetitions in the horizontal factors to obtain $S(A,p)$. Away from the zeros of the content, the leading coefficient of $S$ in $p$, and $\operatorname{Res}_p(S,S_p)$, the potential finite branch points are disjoint étale over the $A$-line. Include $p=\infty$ as another branch section. The normalized cover of this projective line is smooth on these fibres. In characteristic zero this follows locally by tame normalization along the disjoint smooth branch divisor and étale descent. The leading coefficient must be included to prevent a finite branch point from escaping to infinity. For resultant bidegree bounds $(a,r)$ the excluded polynomials have combined $A$-degree at most $2ar$. Including the base point at infinity gives at most $19296105240748545$ potentially bad fibres with these bounds.

These are upper bounds from the coefficient model. To use an effective height inequality on the normalized cover one still needs a bound for the vertical correction that compares the relative dualizing height with the degree of the elliptic abscissa. The displayed coarse constants alone do not eliminate the indices allowed by the congruence sieve.

### The preparation degeneration at infinite middle tangent

Let $v=1/B$ and work over $\mathbf Q(A)((v))$, with $n$ a fixed integer and $nW$ the preparation section. Write $c_a=\cos\alpha$, $s_a=\sin\alpha$. The normalized model has $t=2s_a^2v^2+O(v^3)$ and split multiplicative reduction of type $I_8$. Indeed $c_4$ is a unit and $\Delta=16t^4(1+4t)$ has order eight. The leading terms of $W$ are $X=-4s_a^2v^4+O(v^6)$ and $Y=-4c_a s_a^2 v^4+O(v^5)$. Doubling gives a smooth point on the nodal cubic $Y^2=X^2(X+1)$, with limiting slope $(1+c_a^2)/(2c_a)$. The nodal group coordinate $R=(Y+X)/(Y-X)$ of this doubled point is $A^4$.

For an even nonzero integer $n$, specialization of multiples on the identity component gives $R(nW)=A^{2n}$. The nodal abscissa and ordinate are
$$
X=\frac{4R}{(R-1)^2},\qquad
Y=\frac{4R(R+1)}{(R-1)^3}.
$$
Here $R$ is generically neither zero nor one. At the same limit the preparation quartic becomes $y^2=4p^2$, the origin ordinate becomes $\eta=-2A$, and the cubic chart is $(x,y_{\rm cub})=(4X,8Y)$. On the branch $y=-2p$ the chart substitution gives $p=A/R$. Consequently $p\to A^{1-2n}$ on every even section under consideration. The quartic involution takes $P$ to $W-P$, preserves $p$, and reverses $y$. For odd $n\ne1$, apply it to $(1-n)W$. This gives $p\to A^{2n-1}$ and $y\to2p$. The boundary indices $0,1$ are already excluded by the strict preparation angles.

Let $z$ be the limiting first comparison phase, with cosine $c_p$ and sine $s_p$. The phase reconstruction on the quartic gives second comparison phase $(e,0)$, with $e=-1$ on the even side and $e=1$ on the odd side. The final preparation phase tends to $-e$ times $z$ multiplied by the conjugate first preparation phase. The frame formulas therefore have limiting axis pairs $(0,1),(1,0),(0,1)$. In the marked Legendre model $d=1-(\sin P\cos Q)^2$ tends to $c_p^2$, so the marked generator tends to the smooth two-torsion point $(0,0)$.

The signed chord ratios have removable limits there. In a local displacement $w=\sin Q$ from this point, $G$ has leading coordinates $(w^2,wc_p)$ and $[19]G$ has leading coordinates $(19^2w^2,19wc_p)$, since odd multiplication has local derivative 19 at the two-torsion point. The tangent at $[19]G$ and the chord from $[38]G$ to $G$ have opposite leading slopes. In the prescribed chord formulas this gives $\ell/w\to39$, $k\to-e c_p$ and $r\to e$. These statements are identities of local leading terms, and also apply to a higher-order vanishing displacement $w$ by substitution. With independent mark signs $(a,b,c)$, the three signed factors have limiting phases
$$
(-b,0),\qquad (-bc\,c_p,c\,s_p),\qquad(ec,0)
$$
and limiting reset $e c_p$.

**Central equation at the limit.** The three corrected frame axes are $X,Z,X$. If
$$
F_X(V)=\tfrac12\begin{pmatrix}1+V&V-1\\ V-1&1+V\end{pmatrix},
$$
the limiting target matrix is exactly
$$
F_X(-b)\begin{pmatrix}-bc z^{-b}&0\\0&1\end{pmatrix} F_X(ec).
$$
Its reset is $e c_p=e(z+z^{-1})/2$. Apply the existing signed mask normalization to this matrix and let $U$ be the central reply phase. The replay factors all 24 resulting raw degree-20 polynomials in $\mathbf Q[U,z]$, after clearing denominators and removing factors depending only on $z$. The factors with positive degree in $U$ have degrees one and nine. Every linear factor gives a phase in $\{1,-1,z,-z,z^{-1},-z^{-1}\}$.

In this degeneration $z=(1+ip)/(1-ip)$ with $p=A^m$, where $m=1-2n$ for even $n$ or $m=2n-1$ for odd $n$. The remaining congruence implies $m\equiv1\pmod{960960}$. The extension $\mathbf Q(i)(p)\subset\mathbf Q(i)(A)$ has degree $|m|$. Any root of an irreducible factor over the smaller field has minimal degree dividing $|m|$. An irreducible factor of degree $d$ over $\mathbf Q(z)$ has irreducible factors of degree either $d$ or $d/2$ after adjoining $i$. A nonlinear factor has degree nine and stays irreducible over the quadratic constant extension. Its degree cannot divide $|m|$, since $m$ is prime to 3. Thus every rational-function central phase must have one of the listed linear limits.

All 24 classes retain linear candidates. The full signed matrix and reset impose additional conditions on these candidates, as proved below. A rational central phase with norm one is regular and nonzero at $v=0$, since conjugation fixes $v$ and additivity of the valuation forces zero valuation from norm one. Its limiting phase is therefore a finite nonzero root of the specialized polynomial. The proof does not require strict acuteness at the limiting boundary.

### Full boundary words and their first-order lifts

Use the limiting target and reset $e c_p$ above, and write $c,p_1,q_1,d$ for the four normalized target entries. Distinguish the preparation tangent $p$ from the entries $p_1,q_1$. Write $\sigma=\epsilon_1\epsilon_5$, $\tau=\epsilon_1\epsilon_3$, $X=\tau z_2$ and $Y=\tau\sigma z_4$, where the $\epsilon_j$ are the five reply axis signs. With central phase $U$, put $a_0=U+1$, $b_0=U-1$. The normalized reply matrix is $\operatorname{diag}(z_1,1)K\operatorname{diag}(z_5,1)$, with
$$
4K=
\begin{pmatrix}
a_0(1+XY)+b_0(X+Y)&a_0(1-XY)+b_0(X-Y)\\
a_0(1-XY)-b_0(X-Y)&a_0(1+XY)-b_0(X+Y)
\end{pmatrix}.
$$

**Nonconstant central phases.** For every nonconstant linear root in the preceding list, the signed target satisfies
$$
(c,p_1;q_1,d)=\tfrac12(\epsilon a_0,\eta b_0;\epsilon\eta b_0,a_0),
\qquad \epsilon,\eta\in\{\pm1\}.
$$
The bottom right entry gives $a_0(XY-1)=b_0(X+Y)$. Substituting this in the off-diagonal entries gives $z_1=-\eta/Y$ and $z_5=-\epsilon\eta/X$. Their cosine product, together with the other three phases, makes the physical reset
$$
\epsilon\sigma\cos U\bigl(\cos X\cos Y\bigr)^2.
$$
Here for a unit phase $V$ its cosine means $(V+V^{-1})/2$. Since $\cos U=\pm c_p$, the required reset forces the square on the right to equal $1$ or $-1$. At real regular values of $A$ the two cosines lie in $[-1,1]$. The negative value is impossible. The positive value forces $X,Y$ to be constant signs, and none of the four pairs of signs satisfies the middle equation for nonconstant $U$. Thus the full boundary word has central phase $U=1$ or $U=-1$.

**The constant central phases.** Each normalized boundary target has $c=\epsilon d$, $q_1=\epsilon p_1$ for a sign $\epsilon$, with all entries nonzero generically. Write $2d=h_0(1+t_0)$ with $h_0=\pm1$ and $t_0\in\{z,-z,z^{-1},-z^{-1}\}$. For $U=1$, the middle product is $XY=2d-1$. The norm-one condition rules out $h_0=-1$, since $-2-t_0$ is not a unit phase. For $h_0=1$ the outer phases are $p_1/(1-d)$ and $q_1/(1-d)$, both constant signs. The reset condition becomes $\cos X\cos Y=\pm\cos t_0$. From $XY=t_0$ we get
$$
2\cos X\cos Y=\cos t_0+\cos(X/Y).
$$
The negative case would give $\cos(X/Y)=-3\cos t_0$, impossible as $A$ approaches a real boundary where $|\cos t_0|=1$. In the positive case $X/Y=t_0$ or $t_0^{-1}$, so $(X,Y)=(s,st_0)$ or $(st_0,s)$ for a sign $s$.

For $U=-1$ the bottom right entry gives $X+Y=2d$. Conjugating and using norm one yields $XY=t_0$. Hence $\{X,Y\}=\{h_0,h_0t_0\}$, with the outer phases recovered from the two off-diagonal entries. Both are signs. In both central cases the physical reset of these candidates is $\epsilon\sigma \cos t_0$, so retain precisely the words satisfying $e c_p=\epsilon\sigma\cos t_0$. The replay checks the full matrix and reset of every retained word. Including both choices of the first mark sign, there are 144 words per parity over the four original masks and all mark signs. The independent finite-word enumeration at $A=2$ in $\mathbf F_{31}$ gives two or six words per label, with exactly the same counts. There $p=2$ for all allowed $m$ because $2$ has order five and $m\equiv1\pmod{960960}$. All 32 circle phases, including $-1$, enter the enumeration.

**First-order liftability.** Put $v=1/B$ and freeze $z$ when differentiating. This subtracts the contribution of the unknown derivative of $p$ by using the exact varying-$p$ boundary word. The first-order frame velocity is
$$
\lambda=\frac{2(1-\cos(\arg z-\alpha))}{s_p}.
$$
Indeed $w=-2ev+O(v^2)$, the along component has first derivative $-2e\cos(\arg z-\alpha)$, and the across component and normal tend to $-e s_p$ and $e s_p$. The frame coordinates are $(\lambda v+O(v^2),-1+O(v^2))$. The marked ratio $\ell/w\to39$ and the square identities give derivatives of the three target phases equal to $2i(b+39a)/c_p$, $0$, and $-78iae$, respectively. Here $a$ is the first mark sign. The reset derivative is zero at fixed $z$.

The replay differentiates all four complex matrix entries and the real reset in the five reply phase directions. After dividing the tangent equation by $i$, the coefficients on the left belong to $\mathbf Q(z)$, and the right side depends affinely on $L=\lambda/i$. Gaussian elimination gives an incompatible equation for 64 of the 144 words on each parity. Each recorded nonzero witness still obstructs after the substitution $p=A^m$. To see this, a witness with a nonzero coefficient of $L$ could vanish only if $L\in\mathbf Q(i)(p)$. Then $\xi=1-iLs_p/2$ would belong to that field and satisfy
$$
(\xi+c_p)A^2-2s_p A+(\xi-c_p)=0.
$$
This contradicts $[\mathbf Q(i)(A):\mathbf Q(i)(p)]=|m|>2$. The polynomial is nonzero since $s_p$ is nonzero. A witness independent of $L$ remains nonzero by the transcendence of $p$. This proves the obstruction uniformly for the stated remaining integer indices.

Each parity also has 64 words of full Jacobian rank, two for every mask and mark-sign label. These words have formal lifts. Use a Cayley coordinate for each unit phase at its limiting value and the matrix Cayley chart at the target matrix. The unitary tangent space has four real coordinates, so together with the reset this is a square five-equation implicit system. The matrix normalization and division by $i$ preserve the rank after extending constants, and full rank gives an invertible Jacobian over $\mathbf Q(A)$ in these real coordinates. Formal implicit lifting produces unique series in $\mathbf Q(A)[[v]]$ in each of these charts. The argument does not make the series rational functions of $B$, and leaves the 16 compatible rank-four words per parity unclassified at higher order.

### Second-order exclusion of the rank-four boundary words

The 16 first-order compatible rank-four words on each parity all have mask 14 and $c=eb$. Fix the limiting $z$ as before, and write $t=iv$ and $L=\lambda/i$. For a boundary word with phases $V_j$, write the reply phases as $V_j\exp(x_jt+y_jt^2+O(t^3))$. At first order solve the matrix and reset equations for the five real log speeds $x_j$, retaining one free coordinate $T=x_k$. At second order the same Jacobian multiplies the $y_j$. The coefficient computed with every $y_j=0$ is denoted $Q(x)$, and the target coefficient of $t^2$ is $H$. A left null row of the Jacobian gives the necessary equation $w(Q(x)-H)=0$. Freezing the varying $z$ remains valid in this equation. Differentiating the exact boundary match and the first-order identity along the varying $z$ cancels the extra terms. Equivalently, use the boundary phases and the first-order solution evaluated at $z(v)$ before expanding in $t$.

For the target second jet, the left null row annihilates the independent accelerations of the first and last phases and the tangential acceleration of the frame. The circle constraint fixes the frame's normal acceleration from $L$. Put $S=(z-z^{-1})/2=i s_p$. The second comparison cosine is $q=e(1-2v^2)+O(v^3)$, and $\ell^2=6084v^2+O(v^3)$. Hence $d=c_p^2+4s_p^2v^2+O(v^3)$, $k/k(0)=1+(4s_p^2-6084)v^2/(2c_p^2)+O(v^3)$, and $r/r(0)=1-3042v^2+O(v^3)$. These follow from $w=-2ev+O(v^2)$ and the squared mark identities. The second coefficient in $t$ of the middle phase is $3040c(bS^2/c_p-S)$. For the reset, the first marked cosine has boundary value $-b$ and relative $t^2$ coefficient $2(b+39a)^2/c_p^2$. Together with $k$ this gives reset coefficient $e(3042+2(b+39a)^2-2s_p^2)/c_p$. This determines the required projection of $H$.

**Central phase $+1$.** The compatibility equation for each of the eight words per parity is independent of $T$ and has the form $L(f(z)L+g(z))=0$ with $f\ne0$. The preceding field-degree argument gives $L\notin\mathbf Q(i)(p)$, which excludes this equation.

**Central phase $-1$.** The other eight words per parity give a monic quadratic in $T$. Its coefficients are fixed by $z\mapsto z^{-1}$ and $L\mapsto-L$, so they are real for real regular $A$. Write its discriminant as $D_2(z)L^2+D_1(z)L+D_0(z)$. The exact replay gives, for each word,
$$
\lim_{z\to-e}(z+e)^2D_2(z)=-12,\qquad
\lim_{z\to-e}\frac{D_1(z)}{D_2(z)}=\lim_{z\to-e}\frac{D_0(z)}{D_2(z)}=0.
$$
For $e=-1$ take $p\to0$ along positive real $A$, and for $e=1$ take $p\to\infty$. In tangent coordinates the speed is $\lambda=2(p-A)^2/[p(1+A^2)]$. When $p=A^m$ and $|m|>2$, $|L|$ tends to infinity at both endpoints. For $p\to0$ its asymptotic is $2A^2/p$ for $m>2$ and $2/p$ for $m<-2$. For $p\to\infty$ it is $2p/A^2$ for $m>2$ and $2p$ for $m<-2$. In either case $z+e$ has a nonzero purely imaginary leading term and $L$ is purely imaginary. The real discriminant is asymptotic to $-12L^2/(z+e)^2$ and is therefore negative on an open real interval with the appropriate endpoint. A rational-function speed $T$ would be real on that interval away from its finitely many poles, which is impossible.

Thus every first-order compatible rank-four word fails to lift to second order over $\mathbf Q(A)$. Each signed label retains its two full-rank formal lifts. Their global rationality remains open.

### Specialization at zero first preparation tangent

Keep the middle tangent $B$ transcendental and specialize the first tangent $A$ to zero. Write $c_b=\cos\beta$ and $s_b=\sin\beta$. In the normalized model $t=\sin\alpha(1+c_b)(\sin\alpha+\cos\alpha\,s_b)$ has a simple zero, while $c_4$ is a unit and $\Delta=16t^4(1+4t)$ has order four. The special cubic is $Y^2=X^2(X+1)$ with split multiplicative reduction of type $I_4$. At $W=(-s^2,s^2\cos(\beta-\alpha))$, the doubling slope tends to $-(1+c_b^2)/(2c_b)$. The doubled point is smooth and has nodal group coordinate $R=(Y+X)/(Y-X)=B^{-4}$. It follows that for even $n\ne0$ the section $nW$ has $R=B^{-2n}$.

The specialized quartic is the square of $s_b(p^2-1)+2c_b p$. Use the ordinate of this sign, which contains the origin $p=0,y=-s_b$. Substitution in the cubic chart gives
$$
R=\frac{B-p}{B(1+Bp)},\qquad p=\frac{B(1-R)}{1+B^2R}.
$$
The normalized reconstruction gives $Q=\beta$ and the last preparation phase equal to the first comparison phase $P$ in their unit-circle coordinates. On the other quartic component the involution $nW\mapsto(1-n)W$ preserves $p$ and reverses $y$. Thus for odd $n\ne1$ use $R=B^{-2(1-n)}$ and the negative of the displayed ordinate. This reverses both the second comparison phase and the last preparation phase by multiplication of their unit phases by $-1$. The preparation and frame identities are checked by the symbolic replay.

**Specializing the signed reply.** A rational norm-one phase over $\mathbf Q(i)(A,B)$ has zero $A$-valuation, since conjugation fixes $A$ and the sum of the conjugate valuations is zero. Hence all five reply phases specialize over $\mathbf Q(i)(B)$, and the matrix and reset equations specialize wherever the signed target is defined. Choose $B$ transcendental over $\mathbf Q$ in the $\ell$-adic ball of a selected nonzero residue $b$, for an inert prime $\ell$. This again preserves rational identities. Since $\mathbf Q_\ell(i)/\mathbf Q_\ell$ is unramified quadratic, the phases are units and their reductions lie on the whole norm-one circle. The Cayley coordinate for the central phase includes both finite tangents and infinity.

Put $d=\operatorname{ord}_{\mathbf F_\ell^\times}(b^2)$. The two parity formulas for $p,y$ depend on $n$ modulo $\operatorname{lcm}(2,d)$. Use the pinned signed degree-39 mark and the physical reset equal to the first marked cosine times signed $k$. If a specialization denominator is zero, retain the label. In a regular chart the signed central eliminant gives the homogeneous degree-twenty Cayley equation. Its leading coefficient and its gcd with $X^\ell-X$ certify absence of a projective root. In particular the completeness of the exclusion does not require dividing by recovery denominators of the other reply phases.

Starting from $n\equiv0,1\pmod{480480}$, the replay eliminates the displayed numbers of signed labels. Each remaining residue retains the eight mark sign triples and four masks.

| Inert prime $\ell$ | Extension factor | New modulus | Eliminated labels |
|---:|---:|---:|---:|
| 127 | 3 | 1441440 | 128 |
| 151 | 5 | 2402400 | 256 |
| 163 | 9 | 4324320 | 512 |
| 103 | 17 | 8168160 | 1024 |
| 191 | 19 | 9129120 | 1152 |

In each row the only retained residues are 0 and 1. These choices agree modulo 480480, so their least common multiple gives $n\equiv0,1\pmod{6983776800}$. The exact sections $0,1$ are outside the strictly acute preparation, leaving $|n|\ge6983776799$. This is a necessary condition for generic rational-function replies on the specified marked branch. It does not classify isolated rational preparations.

### An odd-index mask exclusion on the second nodal divisor

On the parameter divisor $F=A(1+B^2)+B(1-A^2)=0$, the normalized parameter $t$ vanishes. Set $s_a=\sin\alpha$, $c_a=\cos\alpha$ and $D=\cos(\beta-\alpha)$. The point $W$ is generically smooth on the nodal cubic. Its coordinate $R=(Y+X)/(Y-X)$ is
$$
R(W)=\frac{D-1}{D+1}=-\frac{(A-B)^2}{(1+AB)^2}.
$$
The quartic specializes to $y^2=[s_a(p^2-1)+2c_a p]^2$. Its origin $p=A$ lies at a node. The marked target of $nW$ is obtained by a transverse expansion of the quartic chart there.

Use $\eta=-(1+A^2)(\cos\alpha\sin\beta+\sin\alpha)$ as transverse parameter, keeping $A$ fixed. Let $d$ be the derivative of the preparation quartic polynomial at $p=A$, and let $(v_0,v_1)$ be its reconstruction vector. On $F=0$ the exact limits $h=d/\eta$ and $u_j=\partial v_j/\partial\eta$ are
$$
\begin{aligned}
h&=-\frac{4(A^4-2A^3 B-6A^2+2AB+1)}{(A^2-1)(A^2+1)},\\
u_0&=-\frac{4A^2 B}{(A^2-1)(A^2+1)^2},\\
u_1&=\frac{A^4-2A^3 B+2A^2+2AB+1}{(A^2-1)(A^2+1)^2}.
\end{aligned}
$$
The original cubic has limiting equation $Y_c^2=x^2(x+4)$. For $r=R(W)^n$ substitute $x=16r/(r-1)^2$, $Y_c=32r(r+1)/(r-1)^3$. The inverse chart gives $p=A+\kappa\eta+O(\eta^2)$ and $y=\mu\eta+O(\eta^2)$, where
$$
\kappa=\frac{2Y_c+hx}{x^2},\qquad \mu=\frac{x\kappa^2-h\kappa-2}{2}.
$$
On the open chart with these denominators and $\mu$ nonzero, let $\phi(p)=(c_p,s_p)$ be the circle parametrization. The coordinates of the total phase are
$$
Z=\frac{1+A^2}{\mu}\left(\kappa(c_ps_p)'\big|_{p=A}-u_1,\ u_0-\kappa(c_p^2)'\big|_{p=A}\right).
$$
The symbolic replay checks its unit norm on the cubic over the divisor field. The comparison phases are $\phi(A)$ and $Z\overline{\phi(A)}$, and the last preparation phase is $Z\overline{\phi(A)\phi(B)}$.

**Four exact fixtures.** At each recorded inert prime $\ell$, choose a transcendental $\ell$-adic $A$ lifting the specified residue. The unit derivative $F_B$ gives a Hensel lift of $B$ on the divisor. Its field embeds in $\mathbf Q_\ell$ and the recorded chart denominators are units. A rational norm-one reply also specializes to the divisor field because conjugation preserves its divisor valuation. As on the preceding inert reductions, conjugation then forces the phases to be $\ell$-adic units. At the four displayed fixtures $R(W)^{480480}=1$ after reduction, so every index $n\equiv1\pmod{480480}$ gives $r=R(W)$ in the residue field. The signed degree-39 mark and the central polynomial are evaluated in the regular chart. Each listed label for mask 27 has full degree twenty and no projective Cayley root.

| $\ell$ | $A$ | $B$ | $r$ | Excluded mark signs |
|---:|---:|---:|---:|:---|
| 23 | 2 | 17 | 20 | $+++, ++-, -++, ---$ |
| 23 | 2 | 19 | 11 | $--+$ |
| 23 | 5 | 2 | 10 | $+-+, -+-$ |
| 67 | 2 | 62 | 30 | $+--$ |

The eight exclusions remove mask 27 entirely on the odd congruence class. The other masks remain possible under these tests, and when $r=1$ the transverse chart used here is singular.

### Further congruences using the order-four mark

At some further inert fixtures the ordinary chord formula for $r$ has a removable singularity. Suppose the reduced marking generator $G=(w^2,whq)$ has $2G=(1,0)$ on the smooth Legendre curve, with $w,h,q$ nonzero. Then $[19]G=-G$, $[38]G=(1,0)$ and $[39]G=-G$. The tangent at $-G$ and chord through $(1,0),G$ are opposite lines through $(1,0)$, in the sense that their ordinates at any common abscissa sum to zero. At the abscissae 0 and $d$ the signed chord ratios therefore give $\ell=-w$ and $k=-h$, using $d=h^2+w^2$. Their divisors are units. The identity $-\ell k r=y([39]G)=-whq$ then gives $r=q$, with a unit divisor as well. This is a regular evaluation of the same signed mark at the order-four reduction. The replay uses it only after verifying the stated point, smoothness and unit conditions, and retains any other undefined chart.

Starting with the modulus $M=6983776800$, four pairs of inert primes extend the sieve. For each extension, the first prime eliminates the listed number of labels using the original chart. The two primes together eliminate the remaining labels with the regular chart. The final two residues again retain all 32 labels each.

| Inert primes | Factor $L/M$ | First chart exclusions | Further exclusions |
|:---|---:|---:|---:|
| 47 and 139 | 23 | 1342 | 66 |
| 59 and 523 | 29 | 1728 | 64 |
| 83 and 739 | 41 | 2496 | 64 |
| 107 and 743 | 53 | 3264 | 64 |

Every row has precisely $n\equiv0,1\pmod L$ after the two tests. As before their choices agree because the common modulus $M$ separates 0 and 1. Thus the combined modulus is $10122223239928800$, and the smallest possible absolute index after removing $0,1$ is $10122223239928799$. These tests exclude generic rational-function replies at all other indices on the stated marked branch.

### Exclusion of the generic rational-function family by effective height

We use the preceding two-parameter Mordell--Weil calculation, the nodal congruence modulus $M_0=10122223239928800$, and the bounds for the central cover. Suppose that a strictly acute signed three-to-five reply on the degree-39 marked branch is given by rational functions of $A,B$ on a nonempty real open set. Its preparation is $nW$, with $n\equiv0,1\pmod{M_0}$ and $n\ne0,1$. Fix $B$ as a transcendental constant and pass to the algebraically closed constant field $k=\overline{\mathbf Q(B)}$. Write $H_p=\deg_A p$ and $H_X=\deg_A X(nW)$. The preceding elementary preparation estimate and elliptic section height give
$$
2(M_0-1)^2-4\le H_X\le2H_p+12.
$$
In particular $H_p>69490928$.

**The smooth cover containing the reply.** The common effective coefficient and target denominators above are sections of pulled-back bundles on the double cover. Their nonzero norms on the base have $A$-degrees at most the doubled coefficient bound $879632$. If $p=p(A)$ makes any such norm vanish identically, its primitive linear equation in the variable $p$ divides that polynomial, implying $H_p\le879632$. The same argument applies to discarded factors depending only on $A,p$. Thus the central equation on the putative section is defined in the relevant generic chart after clearing denominators. Use the primitive parameter $z$ above and the irreducible factor $P(A,p,z)$ containing the section, with multidegrees at most $(879632,1757456,40)$. In the following, a factor is taken before substituting $p(A)$. The resultant of $P$ with $P_z$ is nonzero and has $A$-degree at most $69490928$. Its leading-coefficient factor also tests a root at $z=\infty$. If the section were on that resultant locus, the same primitive-linear-factor argument would bound $H_p$ by $69490928$. Away from it the simple root is a smooth point of the curve over $k(A)$ and lifts to its normalization. A smooth proper connected component containing this rational point is geometrically connected, since evaluation of its field of global constants at the rational point forces those constants to be $k(A)$.

Let $f:S\to\mathbf P^1_A$ be its relatively minimal regular projective surface model. As previously proved, every geometric component of the generic central cover has genus $g\ge2$, and the generic preparation curve has nonconstant $j$. The reply component is nonisotrivial. Indeed an isotrivial smooth curve of genus at least two has a fixed complex Jacobian after a finite base extension. Every elliptic quotient of a fixed abelian variety is isogenous to one of its finitely many simple factors of dimension one, by Poincare reducibility. Each of these isogeny classes is countable. The elliptic curve quotient supplied by the finite map to the preparation curve therefore cannot have a nonconstant $j$ in a complex algebraic family. We can work over the complex numbers by embedding the algebraically closed countable field $k$ in them. The genus, intersection numbers, and singular-fibre count are preserved there. Write $K_f$ for the relative canonical divisor on $S$ and $s_f$ for its number of singular fibres. The coefficient and branch-resultant estimates above give $g\le33390145$ and $s_f\le19296105240748545$.

**Height comparison by the comparison tangent pencil.** Regard $p$ as a rational pencil on $S$. Let $D$ be the divisor of zeros of $p-c$ for a general constant $c$. It has no vertical components, since any vertical component where $p$ is constant has a fixed value and there are only finitely many such exceptional fibre components. Thus $D$ is a horizontal Cartier divisor finite flat over the $A$-line, of degree $d\le40$. The general fibre of this pencil, after resolving base points, is the smooth normalization of the plane curve with $p=c$ and bidegree bounded by $(879632,40)$ in $(A,z)$. Taking geometric components if necessary, its arithmetic genus $g_p$ is at most $(879632-1)(40-1)=34305609$. For a reducible curve this follows by summing the genus bounds of the components and subtracting the number of components minus one. Components supported on projective coordinate lines present no larger bound. At each blowup of the pencil with generic multiplicity $m$, the strict transform of $D$ decreases its self-intersection by $m^2$ and increases its relative canonical intersection by $m$. The resolved general fibre has self-intersection zero. Adjunction on the resolved surface gives
$$
D^2\ge0,\qquad K_fD\le2g_p-2+2d.
$$
These inequalities are on the original relatively minimal model used for the height theorem.

Let $E=f_*\mathcal O_S(40K_f)$ and $V=(f|_D)_*(\mathcal O_S(40K_f)|_D)$. The vector bundle $E$ is globally generated. Indeed Popa and Schnell, [Theorem 1.4](https://arxiv.org/abs/1405.6125) (On direct images of pluricanonical bundles), applied with smooth projective source, base $\mathbf P^1$ and exponent 40, gives global generation of $f_*\omega_S^{40}\otimes\mathcal O(80)=E$. This theorem permits singular fibres. The restriction map $E\to V$ is generically surjective by curve Riemann--Roch and Serre duality, since $40(2g-2)-d>2g-2$. Let $Q$ be its image and $F$ its kernel. Both are vector bundles, and $Q$ is globally generated. Surface Riemann--Roch for the restriction and the fact that $D\to\mathbf P^1$ is finite of degree $d$ give
$$
\deg V=\frac{79K_fD-D^2}{2}\le79(g_p-1+d)\le2710146192.
$$
Since $V/Q$ has finite length, $\deg Q\le\deg V$. The exact sequence twisted by $\mathcal O(-1)$ has $H^1(E(-1))=0$ and $h^0(Q(-1))=\deg Q$. It follows that $h^1(F(-1))\le\deg Q$. By the splitting theorem for vector bundles on $\mathbf P^1$, every summand of $F$ has degree at least $-2710146192$. Thus $F(2710146192)$ is globally generated. On the generic curve, the fibre of $F$ is the complete space of sections of $40K_f-D$, and this line bundle has degree at least $2g$. It is globally generated on that curve by Riemann--Roch. Hence for any section $T$ of $f$, some global section of $\mathcal O_S(40K_f-D+2710146192 f^*O(1))$ is nonzero on its generic point. Restriction to $T$ gives $DT\le40K_fT+2710146192$. The full zero divisor of $p-c$ is linearly equivalent to its full pole divisor. Restricting this pencil to $T$ can cancel common base points, so $H_p\le DT$. For the relative canonical height $h_\omega=K_fT$, we have proved
$$
H_X\le80h_\omega+5420292396.
$$

**Absolute bound and contradiction.** Xiao's slope inequality on a relatively minimal fibration of genus at least two gives $K_f^2\ge4(g-1)\deg(f_*\omega_f)/g\ge0$, using global generation of the latter on $\mathbf P^1$ by the same direct-image theorem with exponent one. The inequality is recalled in [Riva and Stoppino, equation (1.2)](https://arxiv.org/abs/2102.04142). Tan's [Theorem A](https://arxiv.org/abs/alg-geom/9502011) (Height inequality of algebraic points on curves over functional fields) is for a nontrivial relatively minimal smooth projective surface fibration. Its geometric logarithmic discriminant for a rational section over $\mathbf P^1$ is $-2$. It bounds $h_\omega$ by $(2g-1)(s_f-2)-K_f^2$ in the semistable case and strictly by $(2g-1)(3s_f-2)-K_f^2$ in the nonsemistable case. The latter larger expression is a conservative upper bound in both cases. Combining with the preceding comparison gives
$$
H_X\le309263876292384573478527356.
$$
But the required index congruence and the elliptic height lower bound give
$$
H_X\ge204918806637909345532365179164798.
$$
The bounds are incompatible. Thus there is no strictly acute rational-function family in the two independent preparation parameters on this degree-39 marked three-to-five branch, for any of the eight mark signs and four reply masks. This statement leaves isolated rational preparation pairs and families restricted to lower-dimensional parameter loci to be classified. The proof uses the generic elliptic rank and the exact modular sieves, with effective height replacing the earlier ineffective finiteness argument.

### Split-prime projective reductions

The zero-first-tangent specialization also has useful reductions at split primes. Choose a prime $\ell\equiv1\pmod4$, a square root of $-1$ modulo $\ell$, and its Hensel lift to $\mathbf Q_\ell$. Choose a transcendental $B$ in the residue ball of the selected $b$. This embeds $\mathbf Q(i)(B)$ in $\mathbf Q_\ell$. Retain any residue for which the signed target has an undefined denominator. For a regular target, use the degree-twenty homogenization of the raw central polynomial in the phase coordinate $U$ and its homogenizing coordinate. Its coefficients are integral under this embedding. A characteristic-zero reply yields a projective point and hence a root after taking primitive $\ell$-adic coordinates and reducing.

This argument uses the phase directly as a projective coordinate. Values $U=0,\infty$ are tested by the constant and leading coefficients. They correspond to the two Cayley tangents $\pm i$ at which one homogeneous phase coordinate vanishes. The Cayley point at infinity is $U=-1$, tested among the finite values. The projective argument remains valid even when the reply phase has nonzero valuation at the selected split embedding.

Starting with $M_0=10122223239928800$, the following tests rule out every label except those with residue 0 or 1 for each modulus in the table. Each residue class still includes all eight sign triples and four masks. The preparation coordinates depend on the index only through parity and powers of $b^2$. Every modulus used at a prime is even and divisible by $(\ell-1)/2$, so any witness covers its entire index class. The replay reconstructs each regular target and checks full degree twenty and absence of a finite root. An independent enumeration also checks all finite phase coordinates for the recorded witnesses.

| Split primes | Factor over $M_0$ | Excluded signed labels |
|:---|---:|---:|
| 641 | 2 | 64 |
| 709 | 59 | 3712 |
| 733 | 61 | 3840 |
| 269 and 1609 | 67 | 4224 |
| 569 | 71 | 4480 |

Combining the five rows gives $n\equiv0,1\pmod{346593892024952688916800}$. These are independent local necessary conditions for the signed degree-39 marked chart. The preceding global exclusion already uses the smaller inert modulus.

### Rank and signed index conditions with the middle tangent fixed

Let $b$ be a rational middle tangent integral at 13 with $b\equiv2\pmod{13}$, and keep $A$ as the function-field variable. The preparation curve still satisfies
$$
E_b(\mathbf Q(A))=\mathbf ZW\oplus(\mathbf Z/4\mathbf Z)H.
$$
For this assertion only the middle tangent is fixed. In the map $z=2A/(1-A^2)$, retain the binary quadratics $n=cz(z+v)$, $D=1+z^2$, and $D+4n$ as above. At 13 the constants $v,w,c,u=1+v^2$ are $6,2,3,11$ respectively. Homogenizing by $Z$, the three binary quadratics reduce to $3z(z+6Z)$, $z^2+Z^2$, and $Z(7z+Z)$. Their roots are the six distinct points $0,7,5,8,11,\infty$. The discriminants and pairwise resultants are units, so the same smooth and singular fibre types hold over characteristic zero and at reduction.

The quotient elliptic K3 surface reduces to the same surface and has the same Frobenius certificate as before. Tame simultaneous resolution and smooth proper specialization therefore give geometric quotient rank zero. The $D$-twist has geometric rank two. Its two independent points $W'$ and $P$ from the preceding calculation are fixed and negated, respectively, by the automorphism of $\mathbf Q(\sqrt u)/\mathbf Q$ because $u\equiv11\pmod{13}$ is a nonsquare. They span the full geometric free group after tensoring with $\mathbf Q$. The fixed direction is precisely $\mathbf Q W'$, giving arithmetic rank one after the quadratic pullback. In this arithmetic subgroup the height of $W$ is 2 and every height lies in $\tfrac14\mathbf Z$. Hence the index of $W$ modulo torsion is one or two. The dual-isogeny square test above excludes halves of all four torsion translates: the required simple zeros of $n$ and of $D+4n$ remain distinct from the branch of the quadratic extension. The unique nonzero point of order two and component-group exponent four give the stated torsion generated by $H$. This proof allows the geometric rank of the fixed-middle pullback to exceed its arithmetic rank.

**One common local class.** Impose also the fixed middle residues from the earlier cover certificates and $b\equiv37\pmod{239}$. The Chinese remainder theorem combines these conditions with $b\equiv2\pmod{13}$ into the single rational residue class
$$
b\equiv72565253230538590\pmod{82020462035771623}.
$$
Here each congruence includes integrality at the primes dividing the modulus. This class contains rational values in every nonempty real interval by weak approximation. For any such fixed $b$, comparison rationality over $\mathbf Q(A)$ follows from the same proof as over the two-parameter field, now applying Hilbert irreducibility with approximation to $A$ and retaining $A\equiv5\pmod{239}$. A fixed-middle rational-function family can therefore use only $nW+jH$.

At primes 31, 43 and 59 the respective residues of $b$ are $16,22,5$. The replay keeps these residues fixed and uses 27 first-tangent reductions with good elliptic reduction and $\operatorname{ord}(W)$ dividing 48. At each reduction it tests the identical marked signed degree-twenty projective equation. An algebraically independent parameter pair is unnecessary here: a transcendental $A$ lifting the recorded first residue embeds $\mathbf Q(A)$ in the inert local field while $b$ stays fixed. The two-stage label test retains exactly the 64 labels with $j=0$ and $n\equiv0$ or $1\pmod{48}$. The same middle class preserves the earlier irreducibility and simple-ramification witnesses for the covers as $A$ varies. The index refinement and effective exclusion on this fixed-middle locus require further tests.

### Effective exclusion on a fixed-middle congruence class

For every rational middle tangent $b$ in the class
$$
b\equiv1080971217991613230091344624535466886751
 \pmod{1702347325111197701725850734801043721169},
$$
there is no family of degree-39 marked signed three-to-five replies rational in $A$ on a nonempty real interval satisfying the stated strict acuteness and signed matrix and reset conditions. The class consists of rational numbers integral at the primes in its modulus. It is dense on the real line by weak approximation. In particular one can choose $0<b<1$, as required for a strictly acute middle preparation angle.

**Index bounds while the middle tangent stays fixed.** This class refines the preceding rank, comparison-rationality, cover and modulo-48 conditions. Fix $b$ once throughout. The first-tangent residue can vary within each test prime, while the middle residue is the same at that prime throughout the sieve and agrees with the preserved comparison and cover certificates. At each successive modulus test the classes reducing to 0 or 1 at the preceding modulus. The chosen reductions have good elliptic reduction with order of $W$ dividing the new modulus, so the projective central tests apply to whole residue classes. Undefined charts and degree drops are retained. In each row precisely the 64 labels at residues 0 and 1 survive.

| Index modulus | First-tangent fixtures |
|---:|---:|
| 96 | 7 |
| 480 | 15 |
| 3360 | 19 |
| 36960 | 15 |
| 480480 | 19 |
| 8168160 | 14 |
| 155195040 | 19 |
| 3569485920 | 19 |
| 103515091680 | 20 |
| 3208967842080 | 20 |
| 118731810156960 | 20 |

The replay checks every label reduction and the common middle residue class. The exact indices 0 and 1 fail strict preparation acuteness. For the surviving indices, set $M=118731810156960$ and let $H_X$ be the degree of the normalized elliptic abscissa. At any fixed $b$ in the class, the distinct binary roots at 13 preserve the fibre configuration and $h(W)=2$. In the integral K3 model $x_{\rm int}=(1+A^2)^2X$, each intersection of $nW$ with the zero section of multiplicity $m$ gives a pole of order $2m$ in the local minimal abscissa. At infinity, with $u=1/A$, the minimal abscissa is $u^4x_{\rm int}$, and $u^4(1+A^2)^2$ is a unit. The fibre there is $I_4$. Hence the normalization retains the pole order there as well. The height formula gives
$$
H_X\ge2(nW\cdot O)\ge2n^2-4\ge28194485486296304712432255358.
$$

**Height upper bound after fixing $b$.** Construct the central cover and its primitive squarefree factor anew over $\mathbf Q(A)$ with $B=b$. The rational $A$ values satisfying the previously certified local cover conditions are Zariski dense on the line. If a monic proper factor existed over the preparation function field, choose one of these values away from the finitely many points where a factor coefficient denominator vanishes on the entire elliptic fibre. The factors specialize with the same degrees, contradicting the degree-20 irreducibility certificates. The preserved simple-ramification witnesses have unit Jacobian $2yF_pF_{tt}$ in the quartic ordinate and the two central ramification equations, with $p$ the first comparison tangent and $t$ the central tangent. With $A$ a free parameter these equations have an étale lift on a neighborhood of each witness. Thus the generic cover for this fixed $b$ has a simple ramification point. Arithmetic irreducibility and Galois transitivity give ramification on each geometric component. The preparation curve has genus one, so the normalized reply component has genus at least two. The equality of the central polynomials for masks 11 and 15 is preserved.

The cleared preparation quartic still has bidegree $(4,4)$. For finite $A$ off $1+A^2=0$, a common zero of its coefficients would make the preparation vector equal $(1/2,0)$ with squared norm zero, violating the squared norm identity. At $A=\pm i$, the sum of its constant coefficient and half the coefficient of $p^2$ is $-8\sin^2\beta$ in the normalization that clears $(1+A^2)^2$. At $A=\infty$ the leading coefficient in $p$ has leading $A$ coefficient $\sin^2\beta$. Both are nonzero here. The good quartic residue at $(A,b)=(15,16)\pmod{31}$ proves generic squarefreeness. Consequently the same double-cover chart and degree bounds apply. The marked target and central coefficients retain the required regular charts by the preserved unit fixtures. Since $b$ is specialized before choosing the primitive parameter and factor, the new nonzero resultant has the same degree bound without a nonvanishing assumption on specialization of the old resultant. The same estimates apply to the pole degrees of the preparation ordinate and the elliptic abscissa.

The singular chart and resultant loci are excluded by $H_p\ge(H_X-12)/2>69490928$. The given rational point therefore lifts to a geometrically connected normalized component. The nonconstant $j$ of the preparation forces that component to be nonisotrivial. The preceding comparison-pencil proof and Tan's inequality, now applied to its relatively minimal smooth model over the $A$-line, give the same conservative upper bound $H_X\le309263876292384573478527356$. This contradicts the section lower bound. The exclusion concerns rational-function families at fixed middle tangents in this class. Individual rational preparations with both tangents fixed remain to be classified.
