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
