# Rational Moving Targets for Three-to-Five Returns

### A dense family of rational targets with four algebraic replies

Fix the first two prefix half-angle tangents at $1/18,1/21$. Near the reference prefix with third tangent $11/24$ and comparison radicals $(87/40,-29/120)$, vary the third tangent and a three-edge mark independently. There is a dense set of rational prefix–mark pairs with exactly four strictly acute real replies, in directions $11,14,15,27$. All four match the actual length, signed Spin and the positive clock readings. Each first reply half-angle tangent has degree 20 over $\mathbb Q$, and none of these targets has a rational five-edge reply. The construction also gives infinitely many distinct rational mark sections with this degree-20 property for all but finitely many rational prefixes on each section.

#### The mark curve and its reduction

Let $B$ be the prefix curve with third half-angle tangent $t$ and comparison radicals $U_\pm$. With $(k_0,u_0,v_0,m)=(416/425,71816/71825,471/1105,39/377)$, its equations are
\[
 U_\pm^2=(1+k_0)\bigl(1+t^2\pm[u_0(1-t^2)+2v_0t]\bigr).
\]
Use the rational origin above $t=0$. Recover the comparison angles $p,q$ by $c_p+c_q=U_+(1-mt)/(1+t^2)$ and $c_p-c_q=U_-(m+t)/(1+t^2)$. For the common prefix phase $L$ with half-angle tangent $(m+t)/(1-mt)$, their sines are $(c_q-c_p\cos L)/\sin L$ and $(c_p-c_q\cos L)/\sin L$. Put $H=c_pc_q$, $n=s_pc_q$, $w=s_q$ and $d=1-n^2$. On the mark curve $C$ use $k^2=d-\ell^2$, $r^2=1-\ell^2$ and origin $Z=(w,H,c_q)$. The map
\[
 (\ell,k,r)\longmapsto (\ell^2,\ell k r)\quad\text{on}\quad
 E:y^2=x(x-1)(x-d)
\]
has degree four. Translating its value at $Z$ to zero makes it an isogeny. In the smooth fibres with $d\ne0,1$, the map extends to the projective curves. Write $P=(w^2,wHc_q)$ and let $S$ be the rational mark above the abscissa of $[39]P$ whose coordinates are positive at the reference prefix. The signed square roots are rational functions. If $Q=[19]P$ and $T=[2]Q$, the tangent at $Q$ gives a square root of $x(T)-e$ by dividing its value at $e$ by $x(Q)-e$. Dividing the chord through $T,P$ at $e$ by that root and the corresponding root at $P$ gives the signed roots for $e=0,d,1$. The signs at the reference prefix distinguish $S$.

Modulo $27697$ the marking generator $P$ is $(19625,4700)$ on the curve with $d=3742$ and has order 580. The translated image of $S$ is a nonzero integer multiple of $P$ over $\mathbb Q$. At each rational prefix whose reduction is the reference point at this prime, $P$ is nontorsion by good reduction and Mazur's torsion bound. Thus $S$, with $Z$ as origin, has infinite order there.

#### Full reply groups on infinitely many sections

At $1009$ the fixed prefix parameters and the marked section $S$ give a certificate for the 32 normalized degree-20 reply projections. The 142 test points on $B$ lie in one class modulo twice its finite elliptic group. They arise as residual points of plane sections $2Q_0+O+R_0$ through a fixed $O$. The 32 discriminant-character differences have rank 32, and 96 cycle witnesses give a derangement, a 19-cycle and an isolatable prime cycle in each of the 32 projections. The witnesses imply that each group contains $A_{20}$.

The projections use the first and last stripped phases $x,y$ and the two outer axis signs. If the stripped phase matrix has entries $a,b,c,h$ and determinant $\Delta$, put $z=2\epsilon h-1$ and $J=\epsilon h-1$ for the middle axis sign $\epsilon$. The two equations are
\[
\begin{aligned}
 F&=az-\Delta h,\\
 G&=(1+x^2)(1+y^2)(1+z^2)\bigl((b^2+c^2)z^2+(\Delta^2+z^2)J^2\bigr)
       -32xy\rho\Delta z^2J^2 ,
\end{aligned}
\qquad \rho=k\frac{Hk+w\ell}{d}.
\]
The first-phase polynomial is the resultant in $y$ after division by $x^2 z(x,0)^2([y]h)^4$. The exact reductions check that the resultant has the prescribed boundary factors, that the leading coefficient of the normalized projection is a unit, and that its zeros are simple and disjoint from the discarded factors. The four target masks up to global sign and eight reply sign choices give the 32 coordinates. The physical target uses mask zero.

If a discriminant product had even geometric divisor on $B$, its half divisor would give a class killed by doubling. Pull back by multiplication by two followed by translation to the class of the residue tests. The product becomes a square times a constant over the completion at $1009$. The test points lift through this map by smoothness and étaleness. Their product characters must be equal, contradicting the rank test. Hence the geometric group has full signs. In each coordinate the geometric group is normal in the arithmetic group, and the degree-20 witnesses and sign character give $S_{20}$. The derived group projects onto $A_{20}$ in every coordinate. Any diagonal link would force equality of two sign characters since conjugation of $A_{20}$ by an odd permutation is outer. The independent signs exclude every link, giving $S_{20}^{32}$ over both the geometric and arithmetic function fields.

For a connected unramified intermediate cover of the genus-one base, a choice of origin makes the map an isogeny, hence the corresponding quotient is abelian. The abelianization of $S_{20}^{32}$ has exponent two. A nontrivial unramified intermediate cover would therefore supply a quadratic subcover with even branch divisor, already excluded. Every proper-subgroup quotient has genus at least two. Faltings's theorem on each of the finitely many such quotients gives full specialized group at all but finitely many rational prefixes for the section.

The test fibres at $1009$ give 81 distinct smooth values of $d$ and 16 distinct group orders. The order at the reference fibre modulo $27697$ is $27840$. The group orders are those of $E$ because the mark curve with its origin is isogenous to $E$. Let $N=441543425323450130448768000$, the least common multiple of these orders and two. The rational sections $S_j=S+[jN]S$ have the same reductions as $S$ at all the test fibres. Multiplication and translation on the smooth elliptic models give the required sections locally at those places. The rank and cycle arguments apply to every $S_j$, and each has its own finite exceptional set of rational prefixes.

#### Density and the four physical replies

The prefix curve orders at $1009,27697$ are $1044,27504$. Translate the reference point by multiples of $797616$ times itself. This point is nontorsion on $B$, and the even congruence step lies in the real identity component and in both reduction kernels. The resulting rational prefixes are dense on the real component near the reference point. At each of them $S$ is nontorsion as above, and the even multiples of $[N]S$ give a dense set of rational marks on its real component. In any chosen open mark interval in that component, one can first choose a section entering the interval at such a prefix. Continuity then gives a smaller prefix interval where the section stays in the mark interval. Removing its finite exceptional set preserves density there. This proves density in the local real prefix and mark coordinates together.

The interval replay allows $|t-11/24|\le10^{-32}$ and independently $|\ell-\ell_0|\le10^{-26}$ on the branch $k,r>0$, where $\ell_0$ is the reference $[39]$ mark. It checks the four signed contraction boxes and exhausts the outer-control square in 1752 boxes. The length phase has the required lift with no wrap, the reset agrees on both arms, and the signed quaternion dot products are positive. The pole overlaps along the minor arcs give positive clocks. The eight physical-mask projections at the preserved $27697$ reduction have integral coefficients, full degree and no linear factor, so a rational phase has neither an integral root nor a pole there. This excludes rational replies even at the exceptional prefixes in that congruence class. At full-group prefixes the physical phase and the signed half-angle tangent are related by an invertible fractional linear transformation over $\mathbb Q(i)$, giving degree 20 over $\mathbb Q$ for the real tangent.
