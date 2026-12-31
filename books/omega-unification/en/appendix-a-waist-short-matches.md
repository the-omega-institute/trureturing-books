# Short waist matches and rational obstructions

## Five edges cannot match the displayed rational three-edge returns {#ou-waist-three-five-fixed-targets}

Fix any of the displayed rational three-edge returns at $z=11/24$, on either arm of any reflected pair. No rational five-edge return on the opposite arm simultaneously matches its physical length, reset product and common ordinary transport. [Rational three-edge target construction](appendix-a-waist-genus-one.md#ou-waist-independent-rational-return)

Pull back to $A\to D$. For the other arm let $u$ be its incoming reference tangent, $p=P u$ the transport of $u$ along the fixed three-edge return, $w=A\times u$, and $v=D\times p$. After four right joins the transported incoming reference is normal to the last edge plane. Hence signed first and last angles $a,d$ give
$$
Y=\cos a\,A+\sin a\,w,\quad T=-\sin a\,A+\cos a\,w,\quad
W=\cos d\,D-\sin d\,v,\quad U=\sin d\,D+\cos d\,v.
$$
The sign chosen for the last tangent orientation is included in $d$. The second and fourth edge planes have normals $T,U$. The middle edge plane contains both, since its tangent at each middle join is perpendicular to the adjoining edge tangent.

Put $c=T\cdot U,\ q=1-c^2,\ B=Y\cdot U,\ F=u\cdot U,\ E=T\cdot W,\ G=T\cdot p$. If $T,U$ are parallel, the middle edge has collinear endpoints. If $c=0$, the middle edge has angle $\pi/2$. Both are excluded by strict acuteness. The two middle vertices are therefore the normalized projections of $U$ and $T$ off each other, with their signs fixed by $B,E$. Their mutual cosine is $k=-\operatorname{sgn}(B)\operatorname{sgn}(E)c>0$, and the sine is $\sqrt q$. The reset product and length phase are
$$
\rho_5=-\frac{\cos a\cos d\,cBE}{q},\qquad
e^{iL_5}=H_5(k+i\sqrt q)/q,\quad
H_5=(\cos a+i|\sin a|)(\cos d+i|\sin d|)
          (|B|+i|F|)(|E|+i|G|).
$$
Here $B^2+F^2=E^2+G^2=q$. Thus for rational outer controls, rationality of the interior marks is equivalent to rationality of the length phase. In particular, matching the rational target phase $U_3=e^{iL_3}$ gives $\operatorname{Re}(U_3\overline{H_5})=kq$ and $\operatorname{Im}(U_3\overline{H_5})>0$. The latter two conditions also recover $\sqrt q=\operatorname{Im}(U_3\overline{H_5})/q$ exactly.

The real-part equation and $\rho_5=\rho_3$ already suffice for the exclusion. Because $cBE<0$, the sign choices for $(B,F,c)$, or independently $(E,G,c)$, can be reversed together without changing the necessary equality. Normalize the sign multipliers for $B,E$ to positive and that of $c$ to negative. The remaining four bits give $16$ formal sign choices. No sign inequalities are added to the polynomial systems. Clearing denominators produces polynomials in $t=\tan(a/2)$ and $s=\tan(d/2)$. At an acute candidate all removed factors are nonzero. For each of the eight displayed targets, every resultant eliminating $s$ is nonzero, and all rational linear roots lie outside $(-1,1)$. The first edge is acute, so its signed half-angle tangent lies in that interval. This excludes the five-edge match to each fixed target. The rational family of possible three-edge targets remains available to the general three-versus-five problem.

### Targets with first half-angle denominator at most 262144

Keep the same four mountings and both choices of the target departure. Write the target's signed first half-angle control as $v=n/d$ in lowest terms. There is no strictly acute rational five-edge match to any strictly acute rational three-edge target with $d\le262144$. The five-edge controls may have arbitrary height.

Let $u$ be the target departure normal and $w=A\times u$. Write $(A\cdot D,w\cdot D,u\cdot D)=(h_0,w_0,u_0)/L$ with integer numerators and positive $L$. Put $C=d^2-n^2$ and $S=2nd$. For $0<|n|<d$, the target's first vertex is $(CA+Sw)/(d^2+n^2)$. Define $X=h_0C+w_0S$ and $Y=u_0(d^2+n^2)$. The endpoint condition forces the square of the last cosine to be $(X^2+Y^2)/(L^2(d^2+n^2)^2)$. Strict acuteness requires $X>0$ and $w_0C-h_0S\ne0$. Together with the positive rational square root these conditions construct the acute target. A scan over primitive $(n,d)$ with an integer square test therefore enumerates every target in the stated range.

The exact count is four on each original three-edge departure, two on each short-first one-turn departure, and fifteen on each long-first one-turn departure, giving 50 labeled targets across the four mountings. The 800 affine resultants have $t=\pm1$ as their only rational linear roots. Both roots force a right angle. Through denominator 65536, independent Python and C++ enumerations agree on 42 targets, and the elimination checks 672 resultants. Above that cutoff, both enumerations add the original-departure control $-25690/82549$ with last cosine $2784/3145$ in all four mountings, and the two long-first one-turn controls $-2573/160675$ and $-107525/236292$ in the negative mounting. Their positives belong to the positive mounting. This adds eight labeled targets and 128 resultants.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-five-bounded-targets.py
~~~

### Every algebraic family over the three-edge target has even degree

The same exclusion holds as a specialization of the rational function field of the three-edge return curve. Suppose two rational functions on that curve supplied the first and last half-angles of a matching five-edge arm at infinitely many points. There are finitely many length-factor signs, so at least one choice gives identities in the reset and phase polynomials. At the corresponding displayed rational three-edge point, each rational function has a well-defined projective value. The ordinary transport and the reset of the three-edge arm are regular at that point. For its length phase the replay allows all eight formal choices of the three sine signs, covering continuation of the polynomial identity beyond the original real sign region.

At each displayed target let $p=P u$ as above. The rational number $1-(u\cdot p)^2$ is positive and nonsquare. In an odd-degree number field it remains nonsquare, and so does $-1$. Thus the finite half-angle denominators are nonzero. An odd-degree number field has a real embedding, so if $q=0$ the unit directions $T,U$ are parallel. They would lie on the common line of $u^\perp$ and $p^\perp$, which has no unit vector over this field because $1-(u\cdot p)^2$ is nonsquare. Hence the factors stripped from the affine elimination are all nonzero.

The 1024 affine resultants at the eight targets, over all phase and sign choices, have only the linear factors $t\pm1$ and irreducible factors of even degree. For each nonlinear factor the replay finds a prime where its monic reduction has a constant GCD with $X^{p^k}-X$ for every positive odd $k$ below its degree. A rational monic factor reduces with the same degree at that prime and its reduction can use only even-degree irreducible factors. There can therefore be no nonlinear root in an odd-degree number field. At $t=\pm1$ the first cosine is zero, which contradicts the nonzero $q$ and positive target reset. The projective boundary equations have no common point over an algebraic closure, by the constant GCD and double-infinity checks.

Now suppose an integral smooth projective curve supplies such half-angles in its function field and maps finitely and dominantly to the three-edge target curve. If the degree were odd, a fibre above one of the displayed smooth rational points would contain a closed point of odd residue degree. This follows because the degrees weighted by the ramification indices sum to the degree of the map. The two half-angles extend as maps to projective lines and satisfy the homogeneous equations at this closed point, while the target coefficients remain regular there. The preceding odd-degree obstruction gives a contradiction. In particular, two rational functions of the target cannot supply a matching five-edge arm. Individual rational matches on other fibres remain open.

### A rational test retains the signed Spin lift

For each rational arm let $c_j,s_j$ be its edge cosine and positive sine, $N$ the ordered product of the quaternions $(1+c_j,X_{j-1}\times X_j)$, and $C=\prod_j(1+c_j+i s_j)$ with $i$ commuting with the quaternion coefficients. The rational element $J=N/C$ equals $e^{-iL/2}Q$ for the signed shortest-arc lift $Q$. Quaternion conjugation fixes the central $i$, so $J\overline J=e^{-iL}$. Equal $J$ gives equal length phases and couples a $2\pi$ change of total angle to a sign change in the lift. For four edges on each side both total angles are in $(0,2\pi)$, so equality of $J$ is equivalent to exact length and signed Spin equality.

For $m$ against five edges with $m=3$ or $4$ and equal reset, the same equivalence holds. The only possible nonzero phase wrap has $L_5=L_m+2\pi$, with $L_m<\pi/2$. Removing any edge from the five-edge path leaves four acute angles of sum less than $2\pi$, so every angle on that arm exceeds $L_m$. Every angle on the shorter arm is at most $L_m$. This gives $\rho_5<\cos^5 L_m<\cos^m L_m\le \rho_m$, contrary to equal reset. The argument requires only the acute angle lists and their equal reset products.

For an arbitrary number of acute edges, augment $J$ by an integer counted from the rational prefix phases $z_j=\prod_{k\le j}(c_k+i s_k)$. Assign the upper and lower half-circles arguments in $[0,\pi)$ and $[\pi,2\pi)$ respectively. The signs of the two rational coordinates decide membership, with $1$ in the upper half and $-1$ in the lower. Each step increases the unwrapped angle by less than $\pi/2$. A crossing from the lower half to the upper therefore counts exactly one passage through the positive real cut, including a step that lands on $1$. The count is $\lfloor L/(2\pi)\rfloor$. Equality of both the count and $J$ is equivalent to equality of the entire angle and signed Spin lift, even in the three-versus-six branch.

The signed Spin check also follows from ordinary transport for paths inside a common clock cap of sufficient margin. For a unit clock direction $K$, use the positive shortest-arc lift $G(X)$ from $K$ to $X$ at every vertex. In this gauge the signed edge lift from $X$ to $Y$ normalizes the axial quaternion $S+TK$, where $S=1+K\cdot X+X\cdot Y+Y\cdot K$ and $T=K\cdot(X\times Y)$. This follows by multiplying $G(Y)^{-1}E(X,Y)G(X)$ and using the positive normalization. For angular radii $r_X,r_Y$ from $K$, its phase is the argument of $1+\tan(r_X/2)\tan(r_Y/2)e^{i\phi}$, with $\phi$ the azimuth difference. Thus if both endpoints have overlap at least $c>0$, the phase magnitude is at most $\arcsin((1-c)/(1+c))$. The edge gauges cancel in the ordered path product, leaving an axial phase which sums these signed contributions. Equal ordinary transports require the two angular sums to differ by a multiple of $\pi$. For four and five edges with all overlaps at least $1/2$, the difference has magnitude at most $9\arcsin(1/3)<\pi$. The inequality follows from $\sin(3\arcsin(1/3))=23/27<\sqrt3/2$ and $3\arcsin(1/3)<\pi/2$. This forces equal signed lifts. Any opposite-sign pair with positive clock must therefore reach an overlap below $1/2$.

The rank-two base curve gives another fixed target in the long-first negative mounting on the original one-turn departure. Take signed first half-angle tangent $-10334/19115$ and last cosine $75093987/81409445$. All three arcs are strictly acute. The four vertex overlaps with the reflected fixed-start clock are above $1/2$, giving the same lower clock bound along the minor arcs. Substituting its actual phase and reset into the five-edge equations gives 16 degree-96 resultants. Their only rational linear roots are $\pm1$, excluded by strict acuteness. Thus this additional target admits no rational five-edge match at any control height.

### A six-edge arm reduces to a four-edge middle path

At a fixed three-edge target let $P$ be its ordinary transport and $p=P u$ for the other incoming unit tangent $u$. On a matching six-edge arm five right turns exchange tangent and normal lines an odd number of times. The final tangent line must therefore be that of $p$. Use signed outer angles $\alpha,\beta$ and points $Y=\cos\alpha\,A+\sin\alpha(A\times u)$ and $W=\cos\beta\,D-\sin\beta\,p$. Let $T$ be the signed reference arrival tangent at $Y$, obtained by the ordinary rotation $P_1$ on the first edge from $A$ to $Y$. Let $P_6$ be the ordinary rotation from $W$ to $D$ on the last edge. The required middle transport is $P_6^{-1} P P_1^{-1}$. It maps $T=P_1(A\times u)$ to $D\times p$, since the last edge preserves that normal.

The four-edge formula now applies from $Y$ to $W$ with incoming $T$ and terminal reference $D\times p$. The outer angle choices and the signed first angle of this middle path give three rational half-angle controls. A collapse of the middle normalization root would make the two vertices of its third edge collinear, which strict acuteness excludes. With nonzero positive root $q_M$, the rational middle phase data are $B_M$ and $\Lambda_M$ in the earlier four-edge formula $e^{iL_M}=B_M(\Lambda_M+i q_M)$. If $\xi_\alpha,\xi_\beta$ are the two rational outer edge phases, equality with the target phase $U_3$ forces
$$
\operatorname{Re}(U_3/(\xi_\alpha\xi_\beta B_M))=\Lambda_M,\qquad
q_M=\operatorname{Im}(U_3/(\xi_\alpha\xi_\beta B_M))>0.
$$
These identities recover the middle radical from the three rational controls. The reset product of the middle path is multiplied by $\cos\alpha\cos\beta$. Checking that product, the signs and inequalities of the marked path, and the rational $J$ with its winding count gives an exact test for a fixed-target three-versus-six candidate.

At the eight displayed targets the reset alone excludes six-edge arms whose two outer half-angle tangents both have reduced denominator at most 24. For each fixed pair of outer controls the middle reset equation, after clearing the positive denominators, has degree at most eight in the signed first half-angle of the middle path. The replay computes all $128164$ nonzero reset polynomials for each target and finds no rational root compatible with a strict first angle and a positive middle normalization. The middle half-angle has no height restriction in this calculation.

There is also an infinite excluded family beyond that denominator bound. Put $M=284487=3\cdot7\cdot19\cdot23\cdot31$ and take the outer half-angle tangents $1/(25+Mj)$ and $1/(2+Mk)$ for integers $j,k\ge0$. For the eight targets in table order, with each original departure first, the seed polynomial at $(1/25,1/2)$ has no root over the entire projective line modulo the respective primes $7,3,31,19,7,31,7,23$. The original data and outer angle formulas have unit denominators there. Both outer controls retain their seed residues and the homogeneous degree-eight reset polynomial retains its reduction for every $j,k$. A rational middle half-angle would reduce to a projective root, which gives the exclusion.

The reset also rules out winding at these eight fixed targets. If the length phases agree and the angles differ, the acute edge counts allow only $L_6=L_3+2\pi$. Strict concavity of $\log\cos$ on $(0,\pi/2)$ gives

$$
\rho_6\le \cos^6(L_6/6)<\cos^6(\pi/3)=1/64.
$$

All eight exact target resets exceed $1/64$. Equality of reset and $J$ therefore gives equality of full length and signed Spin.

The simultaneous congruences impose no bound on the outer denominators. Let $V$ be the first endpoint of the middle path, $U$ its reference arrival tangent, and $H=D\times p$. Put $\ell=U\cdot(W\times H)$, $m=U\cdot W$, $n=U\cdot H$, $q=q_M$, and $(M,N)=(m/q,n/q)$. Represent the normalization by the two circle points $(\ell,q)$ and $(M,N)$ with relation $q(M,N)=(m,n)$. At an inert prime $p_0\equiv3\bmod 4$ the coordinates of every rational circle point are integral, since leading terms at a negative valuation would give a nonzero solution of $X^2+Y^2=0$. At modulus $8$ use the eight residue pairs satisfying $X^2+Y^2=1\bmod16$. This covers every rational circle point because the sum of two odd squares has 2-adic valuation one, which also rules out negative coordinate valuations for norm one.

For each outer pair, enumerate the middle first angle and the compatible normalizations. With $F=MW+NH$, the six-edge reset is the product of $M(V\cdot F)$ and the cosines of edges one, two and six. A single edge contributes $((1+c)+s v+i(-s+(c-1)v))/2$ to $J$, where $c,s$ are its cosine and positive sine and $v$ is its directed unit axis with $X\times Y=sv$. This follows by expanding the signed shortest-arc lift times the inverse half-angle phase. The replay keeps each sine sign tied to its axis and clears the powers of two before comparing the two ordered products. When the normalization vanishes modulo an inert prime, the replay still enumerates the entire allowed direction circle.

Among the $64$ outer pairs modulo $8$, the four original three-edge departures each retain $64$ and the other four each retain $16$. Combining the reset, length phase and $J$ tests modulo $8$ and the primes $3,7,11,19,23,31,43,47$ leaves fewer than $14/100000$ of the Chinese remainder classes at each of the eight targets. Every excluded class applies at arbitrary height. Rational synchronization in the remaining classes remains open.

The outer frames also give a direct test when they coincide modulo a prime power. Suppose $u\cdot H=0\bmod p_0^k$ and put $Y_0=u\times H$. The conditions $H=\delta T$ and $W=\epsilon Y$ modulo $p_0^k$ specify four outer control pairs. The first pair is $\delta(H\cdot(A\times u),-H\cdot A)$ and the last is $\epsilon\delta(D\cdot Y_0,-p\cdot Y_0)$, with independent signs $\delta,\epsilon$. These are the coordinates in the two orthonormal frames.

Put $a_0=H\cdot(A\times u)$ and $b_0=D\cdot Y_0$ and suppose both valuations are below $k$. With $X=cM$ and $Z=V\cdot F$, where $c$ is the first middle cosine, we have $Z=\epsilon X\bmod p_0^k$ and $\cos\alpha\cos\beta=\epsilon a_0b_0\bmod p_0^k$. If the valuation of $X$ reaches $k$, the normalized reset $\rho/(a_0b_0)$ has valuation at least $2k$. Otherwise $XZ$ has valuation $2v_{p_0}(X)$ and its leading unit is $\epsilon$ times a nonzero square. The outer cosine product cancels $\epsilon$. Thus a normalized reset of valuation below $2k$ must have even valuation and square leading unit modulo $p_0$.

This test excludes six families of outer residue classes, with four signed outer pairs in each family. For example, the original three-edge departure in the long-first positive mounting has base controls $(110,120)$ and $(120,99)$ modulo $121$. The first and last outer cosines have $11$-adic valuations one and zero, and the target reset has valuation two. The normalized valuation is one, excluding all four sign choices.

When both outer cosines are units modulo an inert prime $p_0$, the length phase gives a further test. If the first middle circle is $(c,s)$, then $m=-\epsilon s$, $n=0$ and $\ell=\epsilon\delta c$. For $s\ne0$, we have $M=\pm1,N=0$, giving $F=\epsilon MY,\ Z=-\delta MV$. Removing the two pure sign factors reduces the middle phase to $\epsilon(c\pm is)(c\pm is)$. For $s=0$, we have $q=0,c=\pm1$ and $F=\epsilon MY+\delta NT$, $Z=c(-\epsilon NT-\delta MY)$. The product is now $\epsilon(M\pm iN)(M\pm iN)$. The two signs are independent. Put $R=\rho/(a_0b_0)$, so $R=c^2M^2$ modulo $p_0$. The outer phase product contributes the same sign $\epsilon$, which cancels. Thus dividing the target phase by the four signed products of the base outer phases must produce at least one real part equal to $1$ or $2R-1$. The replay excludes one family at each of $1571,4211,271,78979,256771$, where all five normalized resets already satisfy the square condition.

Prime-power congruences also exclude outer frames that do not coincide. For the short-first negative three-edge target on the one-turn departure, the endpoint and tangent data modulo $49$ are $A=(12,0,47)$, $D=(21,0,48)$, $u=(47,0,37)$, $p=(1,42,21)$, with reset $28$. The outer pairs $(30,40),(35,48)$ produce noncoincident frames modulo $7$. This class passes the joint tests modulo $7$. All $56$ compatible normalized directions violate reset modulo $49$. The same exclusion holds for all targets with those data modulo $49$. The outer half-angle tangents $1/(2+49j),1/(13+49k)$ stay in the excluded class for independent integers $j,k\ge0$.

For that same short-first negative target, use the signed six-edge chart with vertices $A,Y,V,-Z,F,W,D$. In phase order the six signed sines are $-s_\alpha,s_c,T\cdot Z,q,-N,s_\beta$, where $s_c$ is the sine of the first middle control and $T$ is the first edge's reference arrival tangent. Keeping these signs tied to the axes in $J$, the projective replay gives the following necessary residues of the central sine $q$.

| Prime | Allowed residues of $q$ |
|---:|---|
| 31 | $2,4,10,13,18,20,21,24,27,29$ |
| 43 | $2,3,7,8,9,13,17,18,20,25,26,30,34,35,36,40,41$ |

The replay again retains every compatible direction when $q=0$ modulo the prime. Neither set contains zero, so $q$ is a unit at both primes on every rational solution of these signed equations. These restrictions apply to arbitrary rational central controls.

This fixed signed system has a real obstruction to a physical match. Put $w=A\times u$. The exact target gives $A\cdot H<-1/4$, $w\cdot H>1/4$, and $u\cdot H<-1/4$. If the first and second declared angles and $q$ are positive acute, then $c_\alpha-s_\alpha>1$ and $c_c+s_c>1$. Hence
$$
-Y\cdot H>\frac{c_\alpha-s_\alpha}{4}>\frac14,
\qquad U\cdot H=-s_c(Y\cdot H)-c_c(u\cdot H)>\frac14.
$$
The normalization gives $N=(U\cdot H)/q>1/4$. The fifth declared sine $-N$ is then negative. Therefore every strictly acute spatial path in the fixed signed system has a negative declared angle somewhere.

Changing a negative declared angle $\theta$ to its physical positive angle reverses its axis and preserves the short-edge Spin lift. It multiplies its $J$ factor by $\exp(-i|\theta|)$. Let $S_-$ be the sum of these absolute values over all negative declared angles. Since the matched reset exceeds $1/64$, the total physical length $L$ is less than $2\pi$ by the log-cosine bound above. Thus $0<S_-\le L<2\pi$, and the factor $\exp(-iS_-)$ changes the full joint invariant. Equality of the declared $J$ with the target excludes equality of physical $J$ throughout this fixed chart.

#### The clock obstruction in an acute six-edge chart

Use the short-first negative one-turn target with signed first control $-615/748$ and last cosine $4/5$. Its reflected fixed-start clock is the overlap with the unit direction $K$. In the six-edge chart $A,Y,V,Z,-F,W,D$, take signed outer angles $a<0$, $b>0$, and positive first middle angle $c$. Put $w=A\times u$, $Y=\cos a\,A+\sin a\,w$, $U=-\sin c\,Y-\cos c\,u$, and $W=\cos b\,D-\sin b\,p$. Let $H=D\times p$, $L=W\times H$, $\ell=U\cdot L$, and $q=\sqrt{1-\ell^2}$. The middle vertex is $Z=(L-\ell U)/q$.

Write $U=-xA+yw-zu$, with $x,y,z\ge0$ and $x^2+y^2+z^2=1$. For $P_v(U)=K\cdot v-(K\cdot U)(v\cdot U)$, the exact coefficients give lower bounds

$$
\begin{aligned}
P_p(U)&>\frac{(2x-5z)^2}{50}+\frac{x^2}{50}+\frac{3y^2}{10}+\frac{z^2}{5}\ge\frac1{50},\\
P_D(U)&>\frac{(y-z)^2}{4}+\frac{x^2}{10}+\frac{7y^2}{20}+\frac{z^2}{4}\ge\frac1{10}.
\end{aligned}
$$

Since $L=-\cos b\,p-\sin b\,D$, we obtain $K\cdot Z=-(\cos b\,P_p+\sin b\,P_D)/q<-1/50$ throughout the acute chart. Here $0<q\le1$ and $\cos b+\sin b\ge1$. The signed half-angle controls $(-1/20,1/10,3/4)$ give an explicit acute right-join path in the chart. Its negative overlap precludes a positive fixed-start clock. The same obstruction applies throughout this chart before any matching tests on reset and signed Spin.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-clock-obstruction.py
~~~

For the middle signs $(e_Z,e_F)$ the actual transport takes $u$ to $-e_Ze_Fp$. Along the first two arcs the vector becomes $-U$. The third arc preserves that normal. On the middle arc $F=qU-\ell Z$, so the rotation from $e_ZZ$ to $e_FF$ takes $-U$ to $e_Ze_FL$. The fifth arc preserves $L$, and the last takes $L$ to $-p$. Equal middle signs therefore exclude common ordinary transport in every acute control sector.

In the sector $a<0,b>0,c>0$, the negative clock bound excludes $(+Z,-F)$. For $(-Z,F)$, positive overlaps at $Y,W$ bound the absolute first and last half-angle controls by $1/2$. The exact inequalities are $K\cdot A<(4/3)K\cdot w$ and $K\cdot D<(4/3)K\cdot p$. The projection $U\cdot H>1/4$ bounds the middle normalization away from zero. On the resulting compact control box the two middle exterior cosines are $-V\cdot L/q$ and $(U\cdot W)/q$, with central cosine $\ell$. The interval replay compares the product of the six cosines and the sum of their arccosines with the target reset and length. After 5996 bisections every box is excluded, so this entire sector has no acute positive-clock synchronization.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-octant-exclusion.py
~~~

#### One complete real control octant for the short-first six-edge reply {#ou-waist-three-six-physical-octant}

Take the short-first negative one-turn target with signed first half-angle tangent $-615/748$ and last cosine $4/5$. There is no strictly acute six-edge reply with positive fixed-start clock, matching ordinary transport, equal reset, and equal actual length in the entire control octant $a<0,\ b>0,\ c>0$. The three controls are the first and last outer angles and the first interior angle, respectively, and all three magnitudes are less than $\pi/2$.

Use $u$ for the reply departure normal and $p$ for its target transport. With $w=A\times u$, $H=D\times p$, set
$$
Y=\cos a\,A+\sin a\,w,\quad
V=\cos c\,Y-\sin c\,u,\quad
U=-\sin c\,Y-\cos c\,u,
\qquad
W=\cos b\,D-\sin b\,p,\quad
L=W\times H.
$$
Define $\ell=U\cdot L$, $m=U\cdot W$, $n=U\cdot H$, $q=\sqrt{m^2+n^2}$, $Z=(L-\ell U)/q$, and $F=(mW+nH)/q$. The four middle sign choices give vertices $A,Y,V,e_zZ,e_fF,W,D$.

Ordinary transport fixes $u$ on the first edge, sends it to $-U$ on the second edge, and fixes $-U$ on the third edge. The identities $L=qZ+\ell U$ and $F=qU-\ell Z$ show that the fourth edge sends $-U$ to $e_ze_f L$. The fifth fixes that result and the last sends $L$ to $-p$. Thus the transported vector is $-e_ze_f p$. The same-sign choices are excluded by transport. The fixed-start clock estimate $K\cdot Z<-1/50$ excludes every occurrence of $+Z$ in the specified octant. Its proof also gives $q\ge|K\cdot(L-\ell U)|>1/50$, and the lower quadratic forms apply to the closed octant.

For the remaining choice $(-Z,F)$ put $g=-V\cdot L$. Its actual edge cosines are
$$
\cos a,\quad \cos c,\quad g/q,\quad \ell,\quad m/q,\quad \cos b.
$$
The reset equation after multiplication by $q^2$ is $\cos a\cos b\cos c\,g\ell m=\rho_3 q^2$, where $\rho_3=135596692/961172225$. The length is the sum of the six principal arccosines, with target cosines $(181279/937729,187/205,4/5)$. Both lengths are measured in the same waist-radius unit.

The interval replay bisects the half-angle box $[-1,0]\times[0,1]\times[0,1]$ in cyclic coordinate order using exact dyadic endpoints. It evaluates the displayed formulas with outward real ball bounds. It discards a box if an edge cosine or clock overlap cannot be positive, or if the interval for the cleared reset or actual length difference omits zero. The length test first bounds each admissible cosine within $[0,1]$, then uses monotonicity of arccosine on that interval. The lower bound for $q$ makes every division valid. The replay exhausted 4582 boxes, with 41 excluded by acuteness, 95 by the clock, 1774 by the reset and 2672 by length.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-physical-octant.py
~~~

#### All real control octants for a fixed short-first six-edge reply {#ou-waist-three-six-all-clock-sectors}

For the same target, both signs of each of the three controls can be included. No strictly acute positive-clock six-edge reply matches the target's ordinary transport, reset product and actual length.

The middle edge plane contains both $U$ and $L$ by the right joins. If these vectors are parallel, both middle vertices lie on its line in $U^\perp$, which makes a strictly acute middle edge impossible. Hence $q>0$. For the matching sign choices put $s=e_f=-e_z$. The two middle vertices are
$$
F_s=MW+NH,\qquad Z_s=\ell F_s-sqL,\qquad (M,N)=s(m,n)/q.
$$
Their cosine is $\ell$ and the fifth edge cosine is $M$. Write $g=-s V\cdot L$. The third edge cosine is $g/q$ and also $V\cdot Z_s=\ell V\cdot F_s+qg$. This last formula is regular at $q=0$ in the variables $(q,M,N)$.

Let $C=\cos a\cos b\cos c$, $R=\rho_3/C$, and let $P$ be the product of the third and fifth cosines. A reply has $C\ge\rho_3$, $\ell P=R$, and $C\ell g s m=\rho_3q^2$. The line perpendicular to both $U$ and $L$ is the common perpendicular to $Z_s$ in $U^\perp$ and to $F_s$ in $L^\perp$. Resolving $V$ and $W$ in these two planes gives
$$
\sin\gamma_3\sin\gamma_5=|V\cdot W-R|,\qquad
\cos(\gamma_3+\gamma_5)=P-|V\cdot W-R|,
$$
where $\gamma_3,\gamma_5$ are the respective acute edge angles. Thus the total length can be bounded without dividing by $q$. Since $\gamma_3+\gamma_5\in(0,\pi)$, its principal arccosine is the actual sum.

Positivity restricts the first half-angle tangent to $[-1/2,1]$ and the last to $[-1,1/2]$. The replay verifies $0<K\cdot A<(4/3)K\cdot w$ and $0<K\cdot D<(4/3)K\cdot p$ over the rationals. For a half-angle tangent $a_*\le-1/2$, the numerator of $K\cdot Y$ is $(1-a_*^2)K\cdot A+2a_*K\cdot w<0$. For $b_*\ge1/2$ the numerator of $K\cdot W$ is negative by the second inequality. The remaining control spans $[-1,1]$ in half-angle coordinates. Closed sign boxes cover every positive-clock acute candidate.

The replay bounds sines, cosines and unsigned angles from the exact endpoints of each sign interval. It tests acuteness and positive clock, the cleared reset and the length identity, and encloses $q^2$ by both $m^2+n^2$ and $1-\ell^2$. When a sufficiently small outer box still contains $q=0$, it adds the half-angle coordinate of $(M,N)$ on $M\ge0$, imposing $qM=sm$ and $qN=sn$. It then uses the regular vertex formulas for both the acute cosines and the clock overlaps. The projective chart covers the closed semicircle $M\ge0$ with half-angle tangent in $[-1,1]$. Every exclusion uses outward Arb bounds. All sixteen combinations of control signs and $s$ terminate with zero unresolved intervals.

The same interval calculation excludes five further targets. These are the short-first positive one-turn target with signed half-angle tangent $-8/25$ and last cosine $84/205$, and all four original-departure targets with half-angle tangent $35/86$ and last cosine $2784/3145$. Each uses its own transported terminal frame, reset, length, and fixed-start clock. The interval replay closes all sixteen combinations for each of the six targets. Near a zero internal angle it also bounds the angle by its sine. The third, fourth, and fifth sines are $|N(V\cdot W)-M(V\cdot H)|$, $q$, and $|N|$, respectively.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-all-clock-sectors.py
~~~

#### Real replies to both long-first one-turn targets {#ou-waist-three-six-real-existence}

The two long-first one-turn targets with first control $\pm40/187$ and last cosine $2805/2813$ each admit positive-clock strictly acute real six-edge replies. Both matching transport sign choices occur. For fixed rational $c_*$ near a root, let $f(a_*,b_*)$ be the vector of reset and actual length differences. On each of four rational boxes of radius $r=10^{-10}$ the interval replay bounds all six edge cosines strictly between zero and one and the five interior clock overlaps above $7/10$.

At the rational center $x_0$, the replay constructs an invertible constant dyadic preconditioner $B$ from the midpoint of the two-variable Jacobian. With that same $B$ on the full box $X$, the verified bounds are $\|I-BDf(X)\|_\infty<1/2$ and $\|Bf(x_0)\|_\infty+r\|I-BDf(X)\|_\infty<r$, using row-wise bounds. The map $x\mapsto x-Bf(x)$ is a contraction from the closed box into its interior. Its fixed point solves both matching equations. The same derivative bound proves that $Df$ is invertible there. The implicit function theorem extends the point to a real analytic branch as $c_*$ varies. Rational marking on these branches is open.

The replay also verifies equality of the signed Spin lifts. For each ordered edge from $X$ to $Y$, the quaternion $(1+X⋅Y,X×Y)$ is a positive multiple of its shortest rotation lift. Interval evaluation of the scalar product of the ordered reply and target quaternion products gives a positive lower bound in all four boxes. Common ordinary transport and common endpoints make the resulting normalized Spin lifts equal up to sign, so the positive lower bound selects equality. Together with the matching length this gives the same physical joint invariant $J$.

The sign conclusion also follows from a length bound for all eight fixed targets. Their rational reset products exceed $1/8$. Concavity of $\log\cos$ gives $\rho_3\le\cos^3(L_3/3)$, so $L_3<\pi$. In the round metric of unit quaternions each edge lift has distance half its arc angle from the identity. Left and right quaternion multiplication preserve that metric. Hence either complete lift is at distance at most $L_3/2$ from the identity when lengths match, and the distance between the two lifts is at most $L_3<\pi$. Opposite unit quaternions have distance $\pi$. Thus common ordinary transport and equal actual length already force the signed lift for these target data.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-real-existence.py
~~~

#### Rational finiteness for all eight fixed targets {#ou-waist-three-six-local-rational-finiteness}

Use the signed half-angle coordinates $(a_*,b_*,c_*)$ of the real certificates. Write $D_0=(1+a_*^2)(1+b_*^2)(1+c_*^2)$. Let $E,M,N,G,T$ be the polynomial numerators over $D_0$ of $\ell,m,n,-V\cdot L,V\cdot(U\times L)$, respectively. In particular $V\times U=\sin(a)A-\cos(a)w$ is independent of $c$, simplifying the numerator $T$. The polynomial $Q=M^2+N^2$ also equals $G^2+T^2=D_0^2-E^2$. The replay checks these norm identities directly over $\mathbb Q$.

The unnormalized product of the signed outer phases is $O$ with $|O|^2=D_0^2$. When the signs of $T,N$ are fixed, put $H=(sG+i|T|)(sM+i|N|)$. Denote the exact rational target length phase by $\Phi$. For a matching acute path,
$$
\Phi=\frac{OH(E+i\sqrt Q)}{D_0^2 Q},\qquad
C_a C_b C_c EGM=\rho_3D_0^2 Q,
$$
where $C_j$ are the outer cosine numerators. The phase equality implies $\operatorname{Re}(\Phi\overline{OH})=EQ$ since $|H|^2=Q^2$. The conjugated imaginary part gives $Q\sqrt Q$. Thus the phase and reset supply polynomial equations of degrees six and eight in each control.

For each of the four certified points the replay fixes the phase signs on the rational box and takes the exact resultant eliminating $c_*$. It recovers the characteristic-zero coefficients by the Chinese remainder theorem using a Sylvester determinant coefficient bound, then factors and verifies the product. Interval evaluation excludes every factor except one of bidegree $(20,20)$ on each box. The argument also holds in a neighborhood of each point when $c_*$ varies, by continuity of the strict sign and interval exclusions.

Each selected factor has an irreducible bidegree-preserving reduction at $101$ with a smooth rational point, which makes that reduction geometrically irreducible. Its projection in the first control has 236 simple discriminant zeros away from the leading coefficient. These lift to distinct simple branch values in characteristic zero, giving geometric genus at least $1-20+236/2=99$ by Riemann–Hurwitz. Faltings' theorem makes the rational outer pairs finite in these neighborhoods. Each outer pair has only finitely many middle controls. In the raw reset equation, at $c_*=1$ the cosine numerator $C_c$ vanishes. If the raw polynomial were identically zero in $c_*$, one would have $Q=0$ there, so $L$ is parallel to $Y$. At $c_*=0$ one then has $E=0$ and $Q>0$, which contradicts the nonzero target reset. This proves local finiteness of rational replies on the four certified branches. Their rational point sets remain to be determined.

The finiteness extends to the entire acute matching locus of both long-first one-turn targets. Simultaneously changing $s$ and both sine multipliers in $H$ negates each of its two factors and leaves their product unchanged. It suffices to keep $s=1$ and take all 32 choices of the three outer sine signs and the two signs in $H$. The replay computes the exact rational resultant for each choice. It removes only powers of $1+a_*^2$, $1+b_*^2$, $1-a_*^2$ and $1-b_*^2$ from the outer projection. None vanishes at an acute rational marker.

For each sign choice, the remaining factorization has five factors of bidegree $(2,2)$ and two simple factors of bidegree $(20,20)$. At every acute point $T\ne0$ because the third sine is $|T|/\sqrt Q$. This discards the small factor dividing $T/(1+c_*^2)$. For each of the four other small factors the primitive bihomogeneous polynomial has no point on $\mathbb P^1(\mathbb F_{19})\times\mathbb P^1(\mathbb F_{19})$. Rational projective pairs admit well-defined reduction in both coordinates, so these four factors admit no rational outer pair, including at reductions with a zero denominator.

On each of the 128 remaining factor occurrences, the replay checks a bidegree-preserving irreducible reduction with a smooth rational point and simple branch values away from the leading coefficient. The smallest geometric genus bounds are 93 for the negative mounting and 94 for the positive mounting. Faltings' theorem gives finitely many rational points on each smooth normalization. Singular plane points form a finite set as well, and the reset gives finite middle-coordinate fibres. This proves finiteness without any height bound at the two long-first one-turn targets. The other six fixed targets have no real acute positive-clock replies by the preceding interval proof. The enumeration of rational replies at the two long-first one-turn targets remains open.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-outer-projection.py
~~~

### Three fixed four-edge targets admit no five-edge match

For the long-first negative mounting, take terminal reference $S(u_{\rm other})$ and use the four-edge formula. The first half-angle tangents $-45/112$ and $-119/220$ on the original three-leg departure arm, and $-69/85$ on the other arm, give rational marks. All edge angles are acute and all fixed-start overlaps exceed $7/50$. Hold each four-edge arm fixed and apply the five-edge reset and phase equations with its actual transport as target. Each of the 48 exact resultants has rational linear roots only among $0,1,-1$. Strict acuteness requires the first five-edge half-angle tangent to have absolute value strictly between zero and one, excluding all three fixed targets irrespective of the other half-angle. The unrestricted four-versus-five comparison remains open.

### Rational four-edge arms approximate a common signed transport

The two witnesses with first tangents $-45/112$ and $-69/85$ both have ordinary relative Cayley parameter $-121/315$. The Jacobi curves of the first-angle marks at this fixed transport have $\delta=|u\cdot(D\times P_\tau u)|$ equal to $1771/3485$ and $7700/11849$. Each has an explicit point of infinite order. The reduction orders at $13,19$ are $16,24$ on the first curve and $8,24$ on the other. In both cases the exact doubled witness has $x$ distinct from the three roots.

For a fixed arm the real part of the Jacobi covering with $q>0$ is a circle. Indeed $(\ell,k)$ ranges over $\ell^2+k^2=1-\delta^2$ and $q=\sqrt{1-\ell^2}$ is strictly positive there. Select a rational point on this component as origin. The covering is isogenous to its elliptic model, so it has positive rank. The even multiples of a point of infinite order lie in the identity component and are dense there. Hence rational marks are dense on the $q>0$ circle. Near the algebraic synchronization at $\tau=-121/315$, the four-edge reconstruction is continuous and all acute and clock conditions are strict. In a sufficiently small interval the reconstructed ordinary transport stays equal to $P_\tau$, since the only other transport with the same terminal tangent line is a half-turn away. The signed lift also remains the one of the algebraic witness by continuity. Thus there are rational pairs with exact endpoint, right joins, equal signed Spin and terminal fixed-start clock, with physical length and reset discrepancies arbitrarily small.

On its first-angle box let $F(a,b)$ be the two discrepancies in reset product and angular length, and let $(a_*,b_*)$ be the certified zero. The same interval replay gives $\|D F\|_\infty<2$ and an approximate inverse $M$ with $\|M\|_\infty<65/4$ and $\|I-M D F\|_\infty<10^{-4}$ throughout the box. Integration along the segment to the zero gives
$$
\frac1{17}\|(a,b)-(a_*,b_*)\|_\infty
\le \|F(a,b)\|_\infty
\le 2\|(a,b)-(a_*,b_*)\|_\infty .
$$
At the fixed transport the exact rational obstruction prevents either residual pair being identically zero. The estimate quantifies how discrepancies contract as the rational marks approach the algebraic match.

For a finite replay, take the $85$th and $481$st multiples of the two displayed elliptic witnesses. Choose the signs of $(\ell,k)$ as $(+,-)$ and $(+,+)$ respectively. The reconstructed marks have exact common signed transport and fixed-start overlap greater than $1/10$ on both arms. Their reset products differ by less than $1/2400$ and their angular lengths differ by less than $1/500$, certified directly at these rational marks.

### A rank-one four-edge target family in every mounting

On the original three-leg departure arm keep its first half-angle tangent $35/86$ and vary its terminal reference $p$. With $T$ the first signed arrival tangent, $m=T\cdot D$ has absolute value $1463/3145$. Write $n=T\cdot p$ and $\ell=T\cdot(D\times p)$. A rational four-edge path requires the two quadrics $\ell^2+n^2=1-m^2$ and $\ell^2+q^2=1$. Conversely on the admissible real neighborhood, rational $(\ell,n,q)$ give a rational terminal reference
$$
p=\frac{n(T-mD)-\ell D\times(T-mD)}{1-m^2}
$$
and rational turning marks by the four-edge formula.

This Jacobi cover is given by the class $(1,-1,-1)$ on the integral elliptic model with roots $0,3145^2,2784^2$. The exact two-Selmer group has order eight. On the elliptic model $P=(3771450,9583254450)$ is non-torsion, by good reduction orders $16,24$ at $13,23$ and by the non-root coordinate of $2P$. Thus the rank is one. Translating $2P$ by $(2784^2,0)$ and choosing the displayed coordinate signs gives the rational Jacobi point $(\ell,q,n)=(34944,70433,-60192)/78625$. The replay verifies that this same choice gives acute angles, right joins, and fixed-start clock overlap above $9/50$ in every mounting. Nearby rational points on the Jacobi cover give infinitely many four-edge targets.

At this witness for each mounting, all 16 formal target phases and the 16 five-edge sign lists give 256 affine systems. The 533 distinct nonlinear factors across the four collections have no odd-degree factors by the same modular Frobenius test. The only rational linear roots are $t=\pm1$, which violate the nonzero reset. The raw boundary equations have no common point in either chart at infinity. The squared norm of the cross product of the second incoming line and its target terminal reference is nonsquare in all four mountings, so normalization denominators remain nonzero over any odd-degree field. The specialization by residue degrees therefore applies to this four-edge target family as well. Every dominant algebraic matching branch over its Jacobi curve has even degree. Individual rational matches on the other fibres are still open.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-five-fixed-scan.py
python3 experiments/ch39-omega-research/replay/waist-three-six-bounded-outer.py
python3 experiments/ch39-omega-research/replay/waist-three-six-joint-residue.py
python3 experiments/ch39-omega-research/replay/waist-three-six-frame-collision.py
python3 experiments/ch39-omega-research/replay/waist-four-five-fixed-targets.py
python3 experiments/ch39-omega-research/replay/waist-four-five-fixed-four.py
~~~

### The three-edge target curves have rational points of infinite order

For the three-edge arm let $\delta=|u\cdot D|=a/b$, $r=b^2-a^2$, $w=A\times u$, and let $\theta$ be the signed first angle. Put $H=A\cdot D$, $\chi=w\cdot D$, $k=H\cos\theta+\chi\sin\theta$, and $\ell=-H\sin\theta+\chi\cos\theta$. The last-edge cosine $q$ satisfies
$$
k^2+\ell^2=1-\delta^2,\qquad q^2+\ell^2=1.
$$
The arithmetic base of the three-edge problem is thus the class $(1,-1,-1)$ on $E:y^2=x(x-b^2)(x-r)$, using $x=(b\ell)^2$, $y=b^3\ell qk$.

| Departure line on the three-edge arm | $\delta$ | Two-Selmer size | Mordell–Weil rank |
| --- | --- | ---: | ---: |
| Original three-leg departure | $201696/296225$ | 32 | 1 |
| Original one-turn departure, short first | $336/1025$ | 8 | 1 |
| Original one-turn departure, long first | $561/1025$ | 16 | 2 |

The local Kummer images are computed with the same two-descent as for the four-edge reflected cover. For each row there are two good odd reductions with group orders of greatest common divisor eight. The rational torsion has full two-torsion, so its exponent is at most four. The exact doubled witness on every row has $x$ distinct from the three roots, so the displayed class contains a point of infinite order. Adding even multiples gives infinitely many distinct rational points in the class, accumulating at each witness. This also shows why a finite enumeration of particular targets leaves the general five-edge matching problem open.

On the original three-leg curve, the two-Selmer classes $(9553,123,9553\cdot123)$ and $(1,66,66)$ have Cassels pairing $-1$. In the first covering, write $b_j U_j^2=x-e_j T^2$ with $e=(0,b^2,r)$ and $b_j$ the three class representatives. The tangent points on the conics omitting $U_1,U_2,U_3$ have coordinates $(U_j,U_k,T)$ equal to $(344564,8404,41)$, $(965263,65388,287)$, and $(7225,57800,1)$ respectively. The replay checks the conic points and uses certified local square roots to evaluate the tangent forms. Only the place at two contributes a negative factor. At the real place the second class is positive. At every omitted odd prime the diagonal coefficients and root differences are units. A primitive tangent point on the projected conic completes to a hyperbolic pair over the local integers. In its coordinates the equation is $2xy+\eta z^2=0$ for a unit $\eta$, with tangent form a unit times $y$. If $y$ is not a unit, primitivity forces $x$ to be a unit, so $y$ has even valuation. The Hilbert symbols there are all trivial because the second class has unit coordinates. The nonzero alternating pairing cuts the possible rank by at least two, proving rank one.

For the long-first one-turn curve, the torsion is generated by $(0,0)$ and the order-four point $(b(b+a),ab(b+a))$. Their first Kummer coordinates have squarefree representatives $2\cdot13\cdot29\cdot61$ and $2\cdot13\cdot41\cdot61$. Their products give four distinct first coordinates. The class $(1,-1,-1)$ therefore adds an independent direction to the torsion image modulo doubling. The point $(18132250/529,-1902199950750/12167)$ introduces a factor of $5$ in its first square class, so it is independent of those three directions. The four independent directions attain the Selmer upper bound, giving rank two.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-edge-base-ranks.py
~~~

#### A global small-denominator exclusion at both fixed long-first targets {#ou-waist-three-six-all-sign-inner-height24}

For either fixed long-first target, no strictly acute rational six-edge reply has reduced denominator at most $24$ in its signed first interior half-angle control $c$. The bound covers all physical sign charts and places no height bound on the other controls.

Specialize the exact reset and phase polynomials at each of the $358$ reduced nonzero fractions $c\in(-1,1)$ with denominator at most $24$. The outer phase sign at $c$ is its actual real sign. Fix the common multiplier of the third and fifth cosines to $+1$ by simultaneously reversing both sine signs if needed. There remain $16$ choices of the two outer and two inner sine signs per $c$. Every matching rational path in that slice gives a common root of the specialized polynomials with $0<|a|,|b|<1$.

For each target, the replay computes the $5{,}728$ exact univariate resultants eliminating $b$ over $\mathbb Q$. Each is nonzero. The union of their rational roots is $\{-1,1\}$. Those values force a right angle in the first outer edge and are outside the strictly acute range.

For target $6$, the congruence $3c=1$ at all five primes $31,59,71,83,151$ also excludes every rational marking at arbitrary height. In each of the $32$ sign systems, reduce the primitive reset and phase forms after imposing that residue of $c$. The test uses their full bihomogeneous degrees in $a,b$, so it includes both projective points at infinity. In prime order the empty projective fibres remove $16,2,4,8,2$ of the remaining sign systems. The combined congruence class is dense in the real line. It thus gives infinitely many rational values of $c$ on each of target $6$'s two certified real branches with no rational marking in any sign chart.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-fixed-inner-elimination.py --height 24
~~~

#### Monodromy and low-degree markings of the degree-twenty projections {#ou-waist-three-six-outer-monodromy}

For every occurrence of a degree-$(20,20)$ factor in the outer projections of targets $4$ and $6$, its degree-twenty projection to the first outer control has arithmetic and geometric monodromy $S_{20}$. Its geometric gonality is at least six. The replay certifies gonality at least seven in $48$ of the $64$ occurrences at target $4$ and $56$ at target $6$.

On each component the earlier degree-preserving irreducible reduction and simple branch certificates apply. In that same reduction modulo $101$, the replay finds a squarefree degree-twenty fibre with a Frobenius cycle of prime length $11$, $13$, $17$ or $19$. A suitable power removes the other cycles. The arithmetic action is transitive by irreducibility. A nontrivial block system in degree twenty has at most ten blocks, each of at most ten sheets. The long prime cycle would fix every block and cannot fit into one, so the action is primitive.

Any of the simple branch values supplies a transposition in the geometric group. The geometric group is normal in the arithmetic group. The connected components in the graph of arithmetic conjugates of this transposition are blocks. Primitivity makes their graph connected, so those transpositions generate $S_{20}$. Its point stabilizer is maximal, which rules out any proper intermediate cover. A line map of degree $e<20$ consequently gives a birational joint image with the original projection in $\mathbb P^1\times\mathbb P^1$. That image has arithmetic genus $19(e-1)$. The certified geometric genera thus give the stated gonality bounds.

In particular, each of these smooth projective curves has only finitely many closed points of degree at most two over $\mathbb Q$, and the curves with certified gonality at least seven have finitely many of degree at most three. Indeed, infinitely many points of one fixed degree $d$ give infinitely many rational effective divisors of degree $d$. If infinitely many lie over one Abel–Jacobi point, their linear system already gives gonality at most $d$. Otherwise Mordell–Lang gives a positive-dimensional abelian translate inside the Abel–Jacobi image of the symmetric power. Over the algebraic closure, opposite points of the translate give pairs of effective divisors with constant sum class of degree $2d$. There are infinitely many such sums since each effective divisor has only finitely many decompositions. The associated linear system gives gonality at most $2d$. The finiteness assertion concerns the degree-twenty components.

The interior control can be recovered rationally on a dense open set of each component. The reset and phase polynomials have interior degrees eight and six. Their leading coefficients have degree at most eight in each outer control, so neither can vanish identically on a degree-$(20,20)$ component. The Sylvester determinant contains the component with multiplicity one, so over its function field the Sylvester matrix has nullity one. Its common interior factor is linear. This also holds at any smooth affine rational point away from the other resultant factors and the leading-coefficient zeros. A matrix there of corank at least two would have zero adjugate, giving both partial derivatives of the determinant zero, whereas the component has a nonzero gradient and occurs once. Thus the recovered interior control is rational and unique there.

With the notation of the phase projection, put $B=\operatorname{Im}(\Phi\overline{OH})$. The exact real-part equation and $|OH|^2=D_0^2Q^2$ give $B^2=Q^3$. When $Q>0$, this determines the real normalization $\sqrt Q=|B|/Q$. The physical branch additionally has $B>0$ under the stated phase convention. Thus the projection admits rational reconstruction wherever these sign and nonvanishing conditions hold, without a further square test over $\mathbb Q$.

The phase form also compares two error models at the same reply. With exact $OH$ fixed, a unit phase error $e^{i\delta}$ in $\Phi$ rotates the normalized pair $(\ell,q)=(E,\sqrt Q)/D_0$. The recovered fourth-edge sine is then $q\cos\delta+\ell\sin\delta$. Its absolute error is at most $2|\sin(\delta/2)|$, uniformly even as $q$ tends to zero. A reconstruction from an independently measured $\ell$ by $\sqrt{1-\ell^2}$ instead has local derivative $-\ell/q$. This calculation identifies which measurement must retain its phase relation to obtain the uniform bound. Normalizing the remaining middle vertices still requires division by the actual positive $q$.

Three projective changes reduce future polynomial searches to four phase charts at each target. The change $(a,c)\mapsto(-1/a,-c)$ reverses $Y,V$ and fixes $U,W$, so toggling the outer phase sign at $c$ gives the same equations. The change $b\mapsto-1/b$ reverses $W,L$, and toggling the fifth sine sign preserves the reset and reverses both sides of the phase equation. The change $c\mapsto-1/c$ reverses $V,U$ and fixes $W,L$. Toggling the third sine sign again preserves the reset and reverses both sides of the phase equation. The replay clears the homogeneous coordinate power and verifies each identity over $\mathbb Q$ across all charts. These independent toggles allow fixing the three affected phase signs. Tests for physical acuteness use the inverse coordinate change in the original chart.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-outer-monodromy.py
python3 experiments/ch39-omega-research/replay/waist-three-six-sign-symmetry.py
~~~

#### Common reset forces positive clock and fixes the Spin sign {#ou-waist-three-six-clock-spin}

For fixed long-first targets $4$ and $6$, both three-edge targets have reset $\rho=80196518556/105440311925$. The exact bounds $\rho>1/8$ and $\rho>\cos(3/10)^6$ imply $L_3<\pi$ and $L_6<9/5<\pi$ for an acute six-edge path with the same reset. Indeed, for $k$ acute edges of total angle $L_k$, concavity gives $\prod\cos(\theta_j)\le\cos(L_k/k)^k$. The target length satisfies $L_3<27/25$ by its exact cosine $296616696/626874625$. On the common-reset locus equality of length phases gives equality of actual length, since both angles lie in $(0,\pi)$ and use the same waist radius.

Let $K$ be the reflected fixed-start clock direction. Its latitude function $b(X)=\arcsin(K\cdot X)=\pi/2-d(K,X)$ is $1$-Lipschitz in spherical distance. At angular progress $t$ along a path between $A$ and $D$ of length $L$, the triangle inequality gives

$$
b(X)\ge\max(b(A)-t,b(D)-(L-t))\ge \frac{b(A)+b(D)-L}{2}.
$$

The exact endpoint dots give $b(D)>81/100$ and $b(A)>113/100$ or $33/25$, for targets $4$ and $6$, respectively. The bound $L_6<9/5$ then gives $K\cdot X>1/16$ and $K\cdot X>4/25$ along the respective paths. With equal lengths it gives $K\cdot X>2/5$ and $K\cdot X>1/2$. These bounds hold between vertices as well. The replay verifies all numerical inequalities by rational Taylor bounds.

The shortest-arc lift of an edge of angle $\theta$ has round distance $\theta/2$ from $+1$ in the unit quaternions. By bi-invariance, the two ordered products have distances at most $L_3/2,L_6/2$, both strictly below $\pi/2$. Ordinary transport equality gives equality up to the central sign. The distance between antipodal lifts is $\pi$, so the two products agree with sign. Thus an acute six-edge candidate with equal reset and ordinary transport already has defined clock and equal signed Spin on both targets.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-clock-spin.py
~~~

#### Projective congruences rule out inner controls of unbounded height {#ou-waist-three-six-inner-projective-classes}

The rational inner control $c$ of the positive fixed long-first target with signed departure $40/187$ cannot satisfy $c\equiv0\pmod{19}$ and $c\equiv-1\pmod{31}$ simultaneously. For a denominator coprime to $589$ this is the single class $c\equiv247\pmod{589}$. In particular it excludes the slice $c=5164212005502811/10^{17}$, which intersects the certified real branch of this target.

Take primitive integral representatives of the degree $(8,8,8)$ reset polynomial and the degree $(6,6,6)$ length-phase polynomial for each of the thirty-two normalized sign systems. Homogenize separately in the first, last and inner controls $a,b,c$. A rational solution reduces to a projective common zero at every prime, since each coordinate has a primitive pair of integer entries. For each $c$ in $\mathbb P^1(\mathbb F_p)$, enumerate the first coordinate $a$ in the same projective line. At finite $b$ a linear factor of the univariate gcd detects a common zero. The leading homogeneous coefficients test $b=\infty$. The replay retains exactly the sign systems for which some $(a,b)$ passes. Modulo $19$ at $c=0$ there are twenty surviving sign systems, all of which are excluded modulo $31$ at $c=-1$.

For the two fixed long-first targets, the full product of the projective lines at $19,31$ has $640$ residue classes. This test excludes $100$ classes for the negative departure and $106$ for the positive departure. At the six primes $19,31,43,59,71,83$, it excludes $2071056556$ and $2894705648$ classes, respectively, out of $10218700800$. To count, group the local $c$ residues by their sets of surviving signs at each prime. Intersect the sets when adjoining a prime and multiply their multiplicities. The classes with empty intersection cannot contain a rational reply regardless of the height of any of the controls.

These fractions are also the limiting proportions of reduced acute controls rejected by this test as the denominator bound grows. For the fixed product $M$ of the six primes, each projective residue tuple has exactly $\prod_{p\mid M}(p-1)$ primitive lifts modulo $M$. Among integer pairs $(n,d)$ in $0<|n|<d\le B$, impose $\gcd(n,d)=1$ by Möbius inversion. In any of these primitive classes the common divisors in the inversion are coprime to $M$, and multiplication by their inverses modulo $M$ gives the same main lattice count for each class. The boundary errors sum to $O_M(B\log B)$. This proves equal limiting frequency for each projective tuple.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-inner-projective-classes.py
~~~

#### An inert-prime sieve from the common reset and transport {#ou-waist-three-six-reset-prime-sieve}

For either fixed long-first target and for each of the three rational controls independently, at most $O(B^2/\log B)$ reduced acute values with denominator at most $B$ survive the following sieve. It uses the common reset and ordinary transport.

Let $p\equiv 3\pmod4$ be an odd prime at which the fixed endpoint and tangent frames are integral. In the six-edge chart write $C(t)=(1-t^2)/(1+t^2)$ and $S(t)=2t/(1+t^2)$. For a reduced rational $t=n/d$, $d^2+n^2$ is a unit at $p$, so both circle functions are integral even when the reduced projective coordinate is infinite. In the moving frames of the six-edge chart, $(U,V,U\times V)$ and $(L,W,H)$ are orthonormal. Write $\ell=U\cdot L$, $m=U\cdot W$, $n_5=U\cdot H$, $g=-V\cdot L$, and $h=(U\times V)\cdot L$. The rational controls give integral entries for all these vectors and scalar products, and orthogonality gives

$$m^2+n_5^2=1-\ell^2=g^2+h^2.$$

The common reset identity is $C(a)C(b)C(c)\ell gm=\rho(m^2+n_5^2)$. The common squared norm is positive for a strictly acute reply. Since $-1$ is a nonresidue at $p$, the valuation of each of these sums of two squares is twice the minimum valuation of its two entries. Thus $v_p(m)=v_p(m^2+n_5^2)/2$ or larger, and likewise for $g$. This gives the exact bound

$$v_p(C(a))+v_p(C(b))+v_p(C(c))+v_p(\ell)\le v_p(\rho).$$

For both fixed long-first targets, every frame denominator has only prime factors $1$ modulo $4$. The reset is $80196518556/105440311925$, with numerator $2^2\cdot3^4\cdot7^3\cdot11\cdot17^2\cdot227$ and denominator $5^2\cdot13\cdot29^2\cdot41\cdot97^2$. Consequently the product of all inert-prime parts of the six positive integers $d\pm n$ from the three controls divides $3^4\cdot7^3\cdot11\cdot227$. Every inert prime outside this budget excludes the residues $\pm1$ for each control separately. For example, the positive real branch has a certified reply at $c=6455265006878513758372520491/125000000000000000000000000000$. This control survives the six-prime phase test and has $c=1$ modulo $23$.

The three controlled reset readings $-\log C(a),-\log C(b),-\log C(c)$ cannot be combined with rational gains to produce $\log19$. If such an identity held, clearing the coefficient denominators and exponentiating would make a product of integer powers of the three cosines equal a positive power of $19$. The cosines have zero $19$-adic valuation. This gives an obstruction to using these controls as the $19$ clock from the rational waist right-join calibration.

For any surviving control $a/b$ in $(-1,1)$, neither $b-a$ nor $b+a$ has a prime factor among the primes $p\equiv3\pmod4$ outside a fixed finite exceptional set. Write $f(n)$ for the completely multiplicative indicator of integers with no such prime factor, and $F(X)=\sum_{n\le X}f(n)$. The identity $\log n=\sum_{p^j\mid n}\log p$ and the Chebyshev estimate give $\sum_{n\le X} f(n)\log n\ll X\sum_{n\le X} f(n)/n$. Also $\sum_{n\le X}f(n)\log(X/n)\le X$. The harmonic sum is bounded by the product of $(1-1/p)^{-1}$ over allowed primes up to $X$. The Mertens estimate in the two classes modulo four shows that this product is $O(\sqrt{\log X})$. Hence $F(X)\ll X/\sqrt{\log X}$. The map $(a,b)\mapsto(b-a,b+a)$ is injective and its entries lie between $1$ and $2B$. Therefore at most $F(2B)^2$ controls survive.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-reset-prime-sieve.py
~~~

#### Split-prime compensation for length and reset {#ou-waist-split-prime-phase-budget}

Suppose a strictly acute route has rational cosine and sine at every edge. Write $z_j=C_j+iS_j$ for its unit edge phases, $\Phi=\prod_j z_j$ for its length phase, and $\rho=\prod_j C_j$ for its reset. At a split prime $p\equiv1\pmod4$, fix one of the two places $\pi$ of $\mathbb Q(i)$ over $p$, normalized by $v_\pi(p)=1$. Set $k_j=v_\pi(z_j)$. Then

$$\sum_j k_j=v_\pi(\Phi),\qquad \sum_{j:k_j=0}v_p(C_j)=v_p(\rho)+\sum_j|k_j|.$$

Indeed, $C_j=(z_j+z_j^{-1})/2$. When $k_j\ne0$, the two summands have distinct valuations, giving $v_p(C_j)=-|k_j|$. When $k_j=0$, the cosine is integral at $p$. Summing gives the second identity. The two places over $p$ reverse all the $k_j$ by conjugation, so the absolute-valuation identity is independent of this choice.

In particular, take a split prime at which both the target phase and the target reset are units. If $p$ enters any edge denominator of a matching rational route, at least two edge denominators must contain $p$. Their phase valuations have both signs. The sum of their absolute valuations is positive and even, so a third edge with unit phase must have positive cosine valuation. Its cosine and the cosines of any other compensating edges have an even total valuation. This restriction uses the common length phase as well as the common reset. At either fixed long-first target the reset in the preceding section and the phase $(296616696+552259297i)/626874625$ show that the rule applies to every split prime outside $5,13,17,29,41,97$.

#### The unique even cosine lies on an odd-numbered edge {#ou-waist-three-six-dyadic-edge}

In a rational strictly acute reply to either fixed long-first target, exactly one of the six edge cosines has positive $2$-adic valuation. Its valuation is two and its edge number is $1,3$, or $5$.

Start with a rational unit tangent and a rational unit normal in the first edge plane. A rational end vertex determines the cosine and signed sine by dot products with the start vertex and the unit tangent. The arrival tangent is rational, and a right join swaps it with the unit plane normal, with the join signs included. Thus all six sines and cosines are rational. A rational pair $C^2+S^2=1$ is $2$-integral, since clearing a negative minimum valuation would give one or two odd squares summing to zero modulo four. Exactly one entry is odd, and the even entry has valuation at least two by reduction modulo eight. The shared reset has valuation two, so there is exactly one even cosine and its valuation is two.

Reduce the moving vertex, tangent and normal frame modulo two. At an odd cosine the edge preserves the three frame axes. At the even cosine it swaps the vertex and tangent axes. A right join interchanges tangent and normal for either sign. The fixed frames have $A=e_1,D=e_2,u=e_3$ modulo two, so the first moving frame is $(e_1,e_2,e_3)$. Before edge $j$, the tangent is $e_2$ for odd $j$ and $e_3$ for even $j$, provided the even cosine has yet to occur. The exceptional edge makes that tangent the vertex, which stays fixed through all subsequent edges and joins. The target vertex $e_2$ therefore forces $j$ odd.

The half-angle controls $c,b$ are on edges $2,6$. Their primitive numerators and denominators have opposite parity. If the first control $a=n/d$ has both entries odd, its edge is exceptional and $v_2(d^2-n^2)=3$. Equivalently, the two odd squares have different residues modulo sixteen.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-dyadic-edge.py
~~~

#### Edge positions forced by the reset at three {#ou-waist-three-six-local-valuations}

At either fixed long-first target $4$ or $6$, a strictly acute rational six-edge reply with the same reset and ordinary transport has exactly three cosines divisible by three, with valuations $1,1,2$ in some order. Their positions belong to the eight sets

$$
\{1,2,3\},\{1,2,5\},\{1,4,5\},\{2,3,4\},\{2,3,6\},\{2,5,6\},\{3,4,5\},\{4,5,6\}.
$$

Each edge supplies a rational circle pair by the six-edge reconstruction and the preceding [dyadic placement argument](#ou-waist-three-six-dyadic-edge). The middle normalization is rational because $q(M,N)=(m,n)$ and at least one of the rational coordinates $M,N$ is nonzero. Circle pairs are integral at three since $-1$ is a nonsquare. Exactly one coordinate is nonzero modulo three. An edge with unit cosine preserves its supporting unoriented axes. An edge with nonunit cosine exchanges the vertex and tangent axes. The edge rotation fixes the normal. The following right join exchanges tangent and normal up to signs. The initial integral frame remains integral, and each integral unit vector reduces to a signed coordinate axis by its norm equation modulo three.

At three the start is $-e_1$, the finish is $e_1$, and the prescribed transport maps the incoming normal $e_3$ to $e_2$. Hence it swaps the unoriented axes $e_2,e_3$ while fixing $e_1$. Each nonunit cosine gives one transposition in the ordinary transport, so their number is odd. One transposition cannot return the vertex to its initial unoriented axis, and the target reset has $v_3(\rho)=4$, leaving exactly three moves. Their valuations must sum to four. Starting with ordered frame $(e_1,e_2,e_3)$, apply the vertex–tangent exchanges at the three selected edges and the tangent–normal exchange at the joins. Keeping the rows ending at $e_1$ gives the eight displayed sets.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-mod3-placements.py
~~~

#### Length phase and transport restrict the allocation modulo 27 {#ou-waist-three-six-mod27-allocations}

Of the 24 assignments of the valuation-two cosine to one of the three positions in the preceding table, only 18 at target $4$ and 14 at target $6$ pass the following simultaneous length and ordinary-transport check modulo $27$.

Use the positively oriented first frame $F_0=(A,w,-u)$, with $w=A\times u$. At each join choose the next frame tangent to be the preceding frame normal and use a signed sine $S_j$ on each edge. This convention covers both directions of the perpendicular tangent by the sign of $S_j$. The two right actions on the columns are

$$
A_j=\begin{pmatrix}C_j&-S_j&0\\S_j&C_j&0\\0&0&1\end{pmatrix},\qquad
B=\begin{pmatrix}1&0&0\\0&0&-1\\0&1&0\end{pmatrix}.
$$

$A_j$ transports the frame along the edge and $B$ changes the local frame at the join. Initially $u$ is the negative third column. Its coordinates are unchanged along each edge and change by $B^{-1}$ at each join. After five joins it is the negative second column. Thus the target frame is $F_*=(D,-p,D\times(-p))$, where $p$ is the required transport of $u$. The necessary matrix equation is $A_1BA_2BA_3BA_4BA_5BA_6=F_0^{\mathsf T}F_*$. The necessary phase equation is $\prod_j(C_j+i\epsilon_j S_j)=\Phi$ for some $\epsilon_j\in\{-1,1\}$, where $\Phi$ is the exact positive-angle phase of the three-edge target. The independent sign choices cover the positive sine on every physical edge.

Over $\mathbb Z/27\mathbb Z$, enumerate the two Cayley charts because $n^2+d^2$ is a unit on a primitive pair. Discard any cosine divisible by 27. Build the two sets of three-edge words, with the join after the third edge included in the first word. Store each half's matrix, phase and valuation triple. For a left matrix and phase $(M,z)$, the right half must have matrix $M^{\mathsf T}F_0^{\mathsf T}F_*$ and phase $\bar z\Phi$, since the matrices are orthogonal and phases of norm one. The replay retains the pairs with the required multiset of valuations and gives the excluded position assignments explicitly. The unit of the six-edge reset modulo 3 is the product of the units $C_j/3^{v_3(C_j)}$. All these units are already readable modulo 27 because no valuation exceeds two. Imposing this unit comparison enforces the reset modulo 243 and retains all 18 and 14 of the preceding allocations.

For every one of the 18 surviving allocations at target $4$, and for 10 at target $6$, the ordinary transport, length phase and full reset equations have a simultaneous $\mathbb Z_3$ lift. For a candidate modulo 27 let $j_*$ denote its valuation-two edge and keep the chosen signs $\epsilon_j$ fixed. Let $N_j$ denote the oriented edge normal expressed in the initial frame. The replay checks whether the five columns $(N_j,\epsilon_j)$ with $j\ne j_*$ span $\mathbb F_3^4$. Each $N_j$ reduces to a signed coordinate axis. After rescaling each column to give a positive coordinate axis, spanning requires all three axes and both phase signs within at least one axis. This tests the rank without lifting the frame matrices.

Assume the matrix and phase agree with the target modulo $3^h$, and the reset agrees modulo $3^{h+2}$, starting at $h=3$. Take a circle perturbation whose sine is $3^h x_j$ modulo $3^{h+1}$ and whose cosine is one there. Such perturbations lie in $\mathbb Z_3$ by the Cayley chart. The first-order matrix correction, after right-translating to the identity, is the skew matrix with axis $\sum_j x_jN_j$. The phase correction after dividing by the current phase is $i\sum_j\epsilon_j x_j$, using scale $3^h$ in both cases. The required residuals belong to these tangent spaces by the orthogonality and unit-norm equations. For the reset use scale $3^{h+2}$. Its correction modulo three is $-x_{j_*}S_{j_*}\prod_{i\ne j_*}(C_i/3^{v_3(C_i)})$. The other linear terms have valuation at least $h+3$, as do all terms of order two or more. The displayed coefficient is a unit. Choose $x_{j_*}$ for the reset digit and solve for the other digits using the rank condition. Iteration preserves the valuation allocation and converges to a solution of the three equations.

The same lifts can satisfy the signed joint invariant. Its edge factor with a central imaginary unit $i$ is

$$
J_j=\frac{1+C_j+S_jN_j+i\epsilon_j((C_j-1)N_j-S_j)}2.
$$

It is the rationalized quotient of $1+C_j+S_jN_j$ by $1+C_j+i\epsilon_j S_j$. The polynomial form is integral at three. Compose the factors chronologically, multiplying the new factor on the left. The replay also checks equality of this product with the target modulo three. It retains all 18 and 14 candidates and certifies 18 and 10 full-rank lifts with that residue. Along a lift the residue of the product is fixed. Exact agreement of ordinary transport and length phase makes the lifted product and the target act by the same quaternion conjugation and have the same quaternion norm with central $i$ held fixed. Their ratio is a central scalar of square one and is therefore $\pm1$. The common nonzero residue forces $+1$.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-mod27-allocations.py
~~~

#### Hensel certificates for the four other allocations {#ou-waist-three-six-singular-hensel}

The four other allocations at target $6$ also have local lifts of the same equations and signed joint invariant. In each case the three positions are consecutive and the middle one has valuation two. The independent clock-observable computation supplies Cayley parameters and phase signs. The replay verifies them directly modulo $3^{16}$.

Write $R$ for the frame product multiplied by $(F_0^{\mathsf T}F_*)^{\mathsf T}$ on the right and let $z$ be the computed phase multiplied by $\bar\Phi$. At the supplied approximations $R$ and $z$ are identities modulo three. Use the five equations consisting of $(R_{32},R_{13},R_{21})$, $\operatorname{Im}(z)$ and the reset difference. If the first three entries vanish, orthogonality of adjacent rows and the fact that the diagonal entries are units force the other three off-diagonal entries to vanish. Each diagonal is then $+1$ by reduction modulo three. Likewise $\operatorname{Im}(z)=0$ forces $z=1$ in the identity residue class. Thus these five equations enforce the full matrix, phase and reset equalities.

Perturb each edge on its rational unit circle using a Cayley coordinate offset from its supplied circle point. The derivatives of its circle pair at offset zero are $(-2S_j,2C_j)$. All five equations are integral analytic in these offsets. In each certificate one coordinate is kept fixed and the other five form a square Jacobian minor of valuation three. The five residuals have valuation at least ten. The multivariate Hensel inequality $10>2\cdot3$ gives a root with offset valuation at least seven. This preserves the specified cosine valuations and the nonzero sines. The signed joint invariant agrees modulo three at the approximations and hence at the roots. The previous conjugation and norm argument applies unchanged. Thus all 14 surviving allocations at target $6$ admit local lifts.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-singular-hensel.py
~~~

#### Divisibility positions at seven and eleven {#ou-waist-three-six-prime7-11-placements}

For either target, the reset valuations at seven and eleven are three and one. At seven the preceding frame, phase and signed joint tests retain 19 sets of positions for nonunit cosines. They consist of the six singletons, seven pairs $\{1,2\},\{1,4\},\{2,3\},\{3,4\},\{3,6\},\{4,5\},\{5,6\}$, and six triples $\{1,2,3\},\{1,2,5\},\{2,3,4\},\{2,5,6\},\{3,4,5\},\{4,5,6\}$. At eleven all six singleton positions survive.

The replay verifies rank four for the frame and phase columns outside the nonunit positions at a representative of each singleton or pair at seven and each singleton at eleven. For a singleton at seven, use its first two digits to make its cosine divisible by $7^3$. The next digit fixes the reset unit. At eleven the first digit of the exceptional cosine already fixes the reset unit. For a pair at seven, either designation of valuations one and two is possible. At the first step choose a nonzero residue after dividing the valuation-one cosine by seven and make the other cosine divisible by $7^2$. Its next digit fixes the reset unit, since the other five cosines have total valuation one. At each step these choices leave the rank-four columns available for the frame and phase corrections. From the first correct reset unit onward, the same digit argument preserves the allocation and solves the full reset. The mod-prime signed joint equality fixes the sign after lifting, as at three.

For each triple at seven all three valuations are one. The replay enumerates the affine solutions for the first new digit of the four frame and phase equations. It takes a solution for which the three corrected cosines divided by seven are nonzero modulo seven and their product times the three unit cosines is the target reset unit. This gives the frame and phase modulo $7^2$ and the reset modulo $7^4$. In the following digit steps the reset derivative at scale $7^{h+2}$ has entries $-S_j (\rho/7^3)/(C_j/7)$ modulo seven at the three nonunit positions and zeros elsewhere. Each chosen first digit gives rank five when this row is adjoined. Iterating therefore gives the exact local equations and preserves the signed joint residue. All 19 patterns at seven and all six at eleven have local lifts.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-prime7-11-placements.py
~~~

#### The length phase removes the first-edge dyadic placement {#ou-waist-three-six-dyadic-phase-positions}

For both fixed long-first targets, the unique even cosine of a matching rational six-edge reply can occur only at edge $3$ or $5$. In the alternating frame convention used for the odd-prime computations, the ordinary frame, actual length phase and reset already exclude edge $1$ modulo $16$. The comparison of the signed invariant $2J$ modulo $8$ retains both positions.

The replay enumerates the two primitive Cayley charts modulo $32$. Their sum of squares has valuation at most one, so after cancellation the resulting circles give every reduction modulo $16$. Keep odd cosines and even cosines of valuation two, allowing exactly one of the latter and using the preceding parity restriction to place it at $1$, $3$ or $5$. For every half word, compute its full matrix, reset and complex phase modulo $16$. Use the target matrix and phase to obtain the complementary readings and require the product of half resets to match the target. This excludes position $1$ for both targets.

For the signed comparison, the edge factor $J_j$ in the preceding construction is integral at two when $C_j$ is odd. Indeed its four displayed numerator terms are even, including both terms with $S_j$. At the one even cosine, store $2J_j$. The ordered product of these choices gives $2J$ and uses only the cosines, sines and frames modulo $16$ to determine it modulo $8$. Both targets also have one even cosine. Equating these scaled products modulo $8$ confirms that positions $3$ and $5$ survive that signed residue test.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-dyadic-phase-positions.py
~~~

Both remaining positions lift at both targets. Fix the sixth circle coordinate and use Cayley offsets at the other five. With the notation of the three-adic certificates, solve the three off-diagonal matrix equations, the phase's imaginary residual and the reset difference. The following exact tests use arithmetic modulo $2^{40}$.

| Target | Position | Jacobian determinant valuation | Minimum residual valuation |
| --- | ---: | ---: | ---: |
| $4$ | $3$ | $7$ | $17$ |
| $4$ | $5$ | $14$ | $32$ |
| $6$ | $3$ | $6$ | $21$ |
| $6$ | $5$ | $12$ | $34$ |

Every residual valuation exceeds twice the determinant valuation. Hensel lifting gives a correction of valuation at least their difference, which preserves the original frame and phase residues modulo $16$, the even cosine position and every nonzero sine. The full frame and phase are recovered from the five equations because the frame and phase initially lie in the identity class modulo $16$. The scaled product $2J$ stays in its prescribed residue modulo $8$. The target has an odd coordinate in that scaled product, so the two possible signs are distinct modulo $8$. This gives the stated local lifts of the signed matching equations.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-dyadic-hensel.py
~~~

#### Every position is locally possible at 227 {#ou-waist-three-six-prime227-witnesses}

The target reset has valuation one at the inert prime $227$. There is one nonunit cosine in any matching six-edge residue word. For both targets and each of the six positions, the replay finds a word with all six sines nonzero modulo $227$ and matching ordinary transport, length phase and signed joint invariant. The five frame and phase columns off the exceptional edge have rank four. As at eleven, the exceptional edge fixes the reset digit while those columns correct the frame and phase. Thus every position has an exact local lift with the requisite valuation and signed joint invariant.

For the finite search, put the exceptional edge in one of the two three-edge halves, try both of its sine residues, and enumerate the other two circle points in that half. The target frame determines the complementary half's matrix. Its three rotations with two joins can be written $A_z(\alpha)A_{-y}(\beta)A_z(-\gamma)B^2$, using that $B$ sends $e_3$ to $-e_2$. Strip $B^2$. The bottom-right entry is $\cos\beta$. If the sine of $\beta$ is nonzero, the remaining entries of the third column and row recover the two circle pairs of $\alpha,\gamma$. The zero-sine case can enumerate the first circle pair and recover the last rotation by multiplication with the inverse prefix. The replay checks the full product and then the phase signs and rank. It needs only one witness per position.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-prime227-witnesses.py
~~~

#### First-control denominators through 65536 on the four certified components {#ou-waist-three-six-projective-fibre-bound}

For the four bidegree-$(20,20)$ outer components selected by the real six-edge branches at targets $4$ and $6$, the first signed half-angle parameter $a=n/d$ of a rational point has reduced denominator $d>65536$ whenever $0<|n|<d$. This conclusion imposes no height bound on the second outer parameter or the middle control.

For each integral primitive component equation $F(a,b)$, homogenize both coordinates to degree twenty. In each of 32 prime fields from $19$ through $311$, compute the first-coordinate support by finding all $a\in\mathbb P^1(\mathbb F_p)$ at which the polynomial in the second coordinate has a projective root. At a finite first coordinate the coefficient of $b^{20}$ tests the second point at infinity. At the first point at infinity evaluate the leading first-coordinate coefficient in each second-coordinate coefficient. Both reductions apply to a primitive integral representative of any rational point, including when either rational denominator is divisible by the test prime.

For each $2\le d\le65536$, mark the integers $1-d,\ldots,d-1$. Each support restricts the marked integers periodically modulo its prime. When $p\nmid d$, a numerator survives if $nd^{-1}$ is in the finite support. When $p\mid d$, it survives only if infinity is in the support and $p\nmid n$. Intersect these masks and retain the nonzero numerators coprime to $d$. For the components in order $(4,-),(4,+),(6,-),(6,+)$, with the signs denoting the middle branch, the survivor counts are $78,92,135,143$.

For each of the $448$ survivors a prime between $313$ and $389$ makes its entire second-coordinate fibre empty in $\mathbb P^1(\mathbb F_p)$. The replay recomputes the four selected factors from the exact projection, tests every finite second-coordinate residue in each excluding fibre and checks the point at infinity. Thus the four certified components have no such rational point in the stated range. The other sign components and the range above this bound remain part of the global problem.

The same components have more specific restrictions at arbitrary height. Modulo $17$ the affine reduction is a nonzero multiple of $a^2b^2(a^2-1)^8(b^2-1)^8$. Its bidegree-twenty homogenization adds the points at infinity. Thus one of the two outer controls reduces to $0,\infty,1$ or $-1$. Suppose it reduces to $0$ or $\infty$ and the other control has residue $t\notin\{0,\infty,1,-1\}$. Take the local coordinate $x$ or $1/x$ that vanishes at the first of these two points. In each of the four choices of outer control and local coordinate, write that vanishing coordinate as $17X$. After division by $17^2$, the equation modulo $17$ is a nonzero multiple of $X^2$. Upon writing the vanishing coordinate as $17^2Y$ and dividing by $17^4$, the residual is a quadratic with two simple roots for every such $t$. The replay checks the coefficient divisibilities and both simple roots. Each root gives a unique $17$-adic solution in its digit class at every fixed lift of the other control.

At $29$ all projective residue zeros are singular and survive modulo $29^2$. In each affine chart substitute two new digits, divide the residual by $29^2$ and reduce modulo $29$. The replay recovers this quadratic in the two digits by finite differences. It has no root in $16$ projective residue pairs at either component for target $4$, and in $18$ at either component for target $6$. These residue pairs are excluded for rational controls of every height.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-projective-fibre-bound.py
~~~

#### Local evaluations of the six cosine Brauer classes {#ou-waist-three-six-outer-brauer}

Let $X$ be the smooth projective normalization of one of the four certified outer factors. The quaternion algebras $(-1,C(a))$ and $(-1,C(b))$, where $C(t)=(1-t^2)/(1+t^2)$, extend to $\operatorname{Br}(X)$. If $X$ has an adelic point, it also has one orthogonal to the subgroup generated by these two classes.

On a dense open of each curve the outer pair determines the complete algebraic marking rationally. Over the function field of the outer factor $F$, the leading coefficients in $c$ of the two projection equations remain nonzero, since their degrees in $b$ are below twenty. The Sylvester determinant has valuation one in the discrete valuation ring at $F$, by the simple-factor calculation above. Its reduction can have nullity at most one, since row and column operations lifting a full-rank minor would otherwise leave a block of size at least two divisible by $F$. The determinant vanishes in the residue field, so the nullity is exactly one. The polynomial gcd in $c$ is therefore linear and gives $c$ in the outer function field.

For the recovered marking write $P=OH$ with the fixed phase signs of this component. The phase equation is $\operatorname{Re}(\Phi\bar P)=EQ$, while $P\bar P=D_0^2Q^2$ and $D_0^2-E^2=Q$. Set $q=\operatorname{Im}(\Phi\bar P)/Q$ away from $Q=0$. These identities give $q^2=Q$ and $\Phi=P(E+iq)/(D_0^2Q)$. Thus the signed square root in the middle frame is also rational in the outer functions. The certified real branch selects the required sign. This proves birational reconstruction of the two polynomial equations with the signed middle root on the open chart. The strict real clock and acuteness conditions apply at the reconstruction stage.

In fact all six reconstructed edge cosines $C_j$ give classes $(-1,C_j)$ in $\operatorname{Br}(X)$. Each has a rational sine $S_j$ with $C_j^2+S_j^2=1$. The controlled pairs use their Cayley coordinates, the third and fifth pairs use $G,T$ and $M,N$ divided by $q$, and the fourth pair uses $E,q$ divided by $D_0$. At a place of the function field whose residue field lacks $i$, a rational circle pair cannot have a pole. The poles would have the same order and their leading coefficients would give a square root of $-1$ in the residue field. Thus all six cosines have nonnegative valuation. Their product is the nonzero constant $\rho_3$, so each valuation is zero. At the other places $-1$ is already a residue square. The tame residue consequently vanishes everywhere. The six classes sum to the constant algebra $(-1,\rho_3)$.

The only zeros or poles of $C(a)$ lie over $a=\pm1$ and $a=\pm i$. At a pole the residue field contains $i$. At either zero the exact specialized polynomial in $b$ still has degree twenty. In each case it factors over $\mathbb Q$ into three quadratics with respective multiplicities $2,4,4$. Every discriminant is minus a nonzero rational square. Thus the residue field at each projective point of the fibre contains $i$. Normalization may extend these residue fields and retains $i$. The tame residue of the algebra is represented by $(-1)^{\operatorname{ord}_P C(a)}$, hence trivial at every point. Purity for the smooth curve gives the extension. Interchanging the two coordinates gives the same argument for $C(b)$.

For an odd inert prime, twice the local invariant modulo two is the valuation parity of the cosine. At $7$, fix an integer $a$ and specialize the degree-twenty polynomial in $b$. Divide out the largest common power of $7$ and check a simple residue root $b$ off $\pm1$. This yields an exact local point by Hensel lifting with the $b$-invariant zero. The replay supplies such points with both parities for $C(a)$. At $227$ the transposed computation fixes $b$ and supplies both parities for $C(b)$ with the $a$-invariant zero.

Given an adelic point on $X$, keep all local points other than at $7$ and $227$. These two local choices can cancel the two sums of invariants separately. Their separate variation also proves independence of the two classes modulo constant algebras. Each witness is smooth on its specialized slice. Its evaluation persists on a local neighborhood, so the two adjustable places may be chosen away from the finite exceptional set of the rational reconstruction.

At $227$, all six single-coordinate vectors occur as the joint evaluation of the six classes on each of the four curves. Here $e_j$ means twice the local invariant is one at edge $j$ and zero at all other edges, with entries read in $\mathbb F_2$. Use the 24 signed residue words in the replay. For each word the exact frame and length phase agree with their targets modulo $227$. The signed joint product also agrees, and the only vanishing residue cosine is at the specified edge. In integral Cayley coordinates hold one coordinate fixed and use the other five to solve the three cyclic off-diagonal frame equations, imaginary phase equation and reset. The verified Jacobian minor is a unit. Hensel lifting produces an exact local word. The identity residues select the full frame and phase, and the residue of the signed joint product fixes its sign. The reset has valuation one, so the exceptional cosine has valuation exactly one.

The two outer controls of the lifted word are $a=t_1$ and $b=-t_6$, and the inner control is $c=t_2$, with $t_j=S_j/(1+C_j)$. The exact middle-frame formulas identify the fixed phase signs by their residues, using the unit fourth sine and unit third and fifth sines. The lifted word therefore solves the two projection equations of that sign system. Select the irreducible factor by the certified real box, and evaluate every competing factor on the lifted outer pair modulo $227^{10}$ after primitive integral normalization. Every competing factor is nonzero, as are the removed factors. The resultant identity forces the selected factor to vanish at the exact lift. A nonzero partial derivative of the selected factor and nonzero leading coefficients of both equations in $c$ are also detected at that precision. The lift lands at a smooth point of the outer curve, and the simple-factor resultant then supplies the unique reconstructed $c$ there. Thus these evaluations are on the same smooth projective normalization that contains the certified real branch.

For $\lambda\in\mathbb F_2^6$, the invariant of $\sum_j\lambda_j(-1,C_j)$ runs through the entries $\lambda_j/2$ at these six points. A constant algebra has the same invariant at all six. Together with the reset relation, this proves that the six classes span dimension five modulo constant algebras. For every single nonconstant combination, the two values at $227$ also let one cancel its Brauer–Manin sum whenever the curve has an adelic point.

The full five-dimensional subgroup also admits simultaneous cancellation. On each of the four curves the joint evaluation at $7$ realizes all six singletons and the two complementary triples $\{1,2,3\}$ and $\{4,5,6\}$. At $11$ it realizes at least the first five singletons. The replay matches the full signed frame and phase in the residue field. It uses the finite or reciprocal Cayley chart at each edge. With $k$ nonunit cosines, write each chart coordinate as $t_j=t_{j,0}+p x_j$. Divide the frame and phase defects by $p$ and the reset defect by $p^k$. These functions are integral and analytic on the residue ball. Choose the first digits of $x$ to make the five scaled defects vanish modulo $p$, then lift with a unit five-column minor. For each certified word the reset valuation is odd in the indicated coordinates and zero elsewhere. The replay identifies the signed chart, excludes each competing factor and certifies smoothness and the two leading coefficients in homogenized coordinates modulo $p^{16}$.

The sum of the three evaluation sets at $7,11,227$ contains every odd vector of length six. For a vector of weight one, take that singleton at $7$ and repeat any of the first five singletons at $11$ and $227$. For weight three, use its three distinct indices, placing one of the first five at $11$. For weight five, its support contains one of the two complementary triples. Use that triple at $7$, and put the remaining indices at $11$ and $227$, choosing an index at most five for $11$. All evaluations at these primes have odd total parity by the reset relation, so the sumset consists of exactly the 32 odd vectors.

Take any adelic point on $X$. On each of these three places the constant $(-1,\rho_3)$ has invariant $1/2$ because $v_7(\rho_3)=3$ and $v_{11}(\rho_3)=v_{227}(\rho_3)=1$. Global reciprocity for this constant and the relation $\sum_j(-1,C_j)=(-1,\rho_3)$ imply that the vector of evaluation sums over all other places is odd. Choose the three local points to match it. The resulting adelic point pairs trivially with all six classes and retains the original real point. This gives $X(\mathbb{A}_{\mathbb{Q}})^{\langle(-1,C_j)\rangle}\ne\varnothing$ whenever $X(\mathbb{A}_{\mathbb{Q}})\ne\varnothing$. Rational points and obstructions from other Brauer classes remain open.

This exhausts the unramified classes of the form $(-1,f(a)g(b))$ with the divisors of $f,g$ supported on $0,\infty,\pm1,\pm i$. For each outer coordinate its zero and infinity fibres are irreducible degree-twenty polynomials in the other coordinate. Each fibre has a squarefree degree-preserving reduction at an inert prime with an odd-degree factor. Hensel lifting in the corresponding odd-degree unramified local extension gives a fibre point over a field without $i$. The zero or infinity coordinate has order one at that smooth point, and the other coordinate misses all six boundary values by irreducibility of its fibre. Consequently extension of the algebra requires even orders of each of $f$ and $g$ at zero and infinity. Up to squares and Gaussian norms, the only remaining nonconstant factors are products $(t-1)(t+1)$, equal to $C(t)$ up to a constant and a norm. Hence the two cosine classes and constants account for the stated family.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-outer-brauer.py
python3 experiments/ch39-omega-research/replay/waist-three-six-projective-letter-lifts.py
python3 experiments/ch39-omega-research/replay/waist-three-six-joint-evaluation.py
~~~

#### Local points on the selected outer curves {#ou-waist-three-six-adelic-points}

For each of the four selected outer curves there is a smooth local point at every prime $p\le 530\,000$. The replay reconstructs the selected $(20,20)$ factor and verifies roots at all 43,825 primes in this range. In the ordinary case it fixes $a$ at a residue and finds a simple root in $b$. At the exceptional primes the replay fixes an integer $a$, uses $b$ or $1/b$, substitutes an affine residue ball and divides out the common coefficient content. The resulting univariate polynomial has a simple root modulo $p$. Hensel lifting gives a root in the specified ball. Its nonzero derivative before translation and scaling certifies a smooth point on the outer curve and hence a point on its normalization.

A larger prime $p>530\,000$ has a local point whenever the reduced affine polynomial is geometrically integral. Its closure in $\mathbb P^1\times\mathbb P^1$ has both degrees at most 20, so its arithmetic genus is at most $361$. Let $g$ denote the genus of the smooth normalization. The sum of geometric delta invariants at singular points is at most $361-g$. At a point with $r$ branches, the delta invariant is at least $r-1$, and at a singular point with one branch it is at least one. Thus at most $2(361-g)$ points of the normalization lie over singular points. Each of the two infinity fibres contains at most 20 normalized points. Hasse–Weil supplies at least $p+1-2g\sqrt p>762$ rational points of the normalization, so one lies over a smooth affine point and lifts to $\mathbb Q_p$. The remaining local question is at the larger primes with geometrically nonintegral reduction.

For the large primes, use the linear system of logarithmic differentials. Write $F$ for a primitive affine equation of a selected outer curve. For polynomial numerators $G,H$ of bidegrees at most $(19,20)$ and $(20,19)$, respectively, impose
$$
 F(G_b-H_a)-GF_b+HF_a=0.
$$
This is the closedness equation for $(G\,da+H\,db)/F$. It has $840$ unknown coefficients. Over any algebraically closed field of characteristic greater than $530\,000$, distinct irreducible factors $f_i$ of a nonconstant $F$ give independent solutions $df_i/f_i$. Indeed, after clearing the product of the distinct factors, reducing modulo $f_i$ isolates its coefficient because some partial derivative of $f_i$ is nonzero. For a repeated factor $f_i^2\mid F$, the closed form $df_i/f_i^2$ has the same numerator degree bounds. If there is only one distinct factor, this form and $df_i/f_i$ are independent. If $F$ is constant the two constant coordinate forms already give two independent solutions. Consequently a nonzero $839$-row and $839$-column minor forces $F$ to be geometrically integral. Rank persists under extension from the prime field to its algebraic closure.

For target $4$, use two integral maximal minors chosen by pivoting modulo $1\,000\,003$. After removing all prime factors at most $530\,000$, the gcd of their absolute values is
$$
 29442554411\cdot1480337664263\cdot1252424387275380857763959 .
$$
These are primes. The three exceptional reductions have simple affine fibre roots at the respective pairs
$$
 (0,27940509267),\quad (3,195779151240),\quad
 (4,292929080665202665970114).
$$
Thus every larger prime also has a local point for the negative middle sign at target $4$. The integral projective transform $a\mapsto-1/a$ carries that primitive factor to the target $4$ positive-middle factor, up to sign, and supplies its remaining local points as well. The real points come from the two certified real boxes. Since the normalized curves are proper, the local points give adelic points on both curves.

For target $6$, the gcds of the two maximal minors after stripping small primes are the products of the two and three primes listed for the respective middle signs. Each has the simple affine root shown below. Both curves therefore have adelic points, using the certified real boxes at infinity. The three-prime evaluation sumset gives points orthogonal to all six cosine classes on each of the four curves.

| Middle sign | Prime | First control $a$ | Second control $b$ |
| --- | ---: | ---: | ---: |
| -1 | 145420724748411018683253436153451 | 0 | 127825529368255480092823178139328 |
| -1 | 406781000132505459039465236610367 | 2 | 34594775797560221013987596819449 |
| +1 | 37383323944179373 | 3 | 27389421592150806 |
| +1 | 95632068126181597429453903481970439 | 0 | 24884058642982894492954735792671374 |
| +1 | 119107997012416685987236890909592953996263 | 2 | 42294748062125954171250205897008837013596 |

The signed edge equations are available on the same nonempty open set of each normalized curve. The rational reconstruction gives the edge rotations, length phase and reset there. The ordinary transport identities on the certified real arc extend as rational identities, because a nonempty arc on the irreducible curve is Zariski dense. In the quaternion algebra over the function field with central $i$ adjoined, the factor at an oriented normal $N_j$ is
$$
J_j=\frac{1+C_j+S_jN_j}{1+C_j+i\epsilon_jS_j}.
$$
Its conjugation gives the edge rotation and its quaternion norm is $C_j-i\epsilon_jS_j$. Hence the product $J$ and the target $J_*$ have the same conjugation and norm. Their ratio is a central scalar with square one, so it is constant on the component. A smooth marked point from the exact $227$-adic replay evaluates this ratio to $+1$. Thus the reconstructed signed joint invariant agrees with the target on the open set. At each local field, a smooth curve point has arbitrarily close points outside any finite exceptional set. The local existence results can therefore be realized in the full signed reconstruction chart.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-local-slices.py
python3 experiments/ch39-omega-research/replay/waist-three-six-geometric-reduction.py
~~~

#### Ramification of sums and differences of the outer circle coordinates {#ou-waist-three-six-mixed-letter-ramification}

Write $C(t)=(1-t^2)/(1+t^2)$, $S(t)=2t/(1+t^2)$, and take $X$ to be the smooth projective normalization of any of the four selected outer curves. For $\phi,\psi\in\{C,S\}$, consider the symbols $(-1,\phi(a)\pm\psi(b))$. Each ramifies on $X$. Any sum of these symbols that extends to $\operatorname{Br}(X)$ is constant.

To check all combinations, use these eight graph equations:
$$
\begin{aligned}
(r_1,r_2,r_3,r_4)&=(b-a,b+a,1-ab,1+ab),\\
(s_1,s_2,s_3,s_4)&=(1-a-b-ab,1+a-b+ab,1-a+b+ab,1+a+b-ab).
\end{aligned}
$$
The common denominator $(1+a^2)(1+b^2)$ and the factor $2$ are Gaussian norms. Up to a rational constant, the numerators for $C(a)-C(b), C(a)+C(b), S(a)-S(b), S(a)+S(b)$ are $r_1r_2,r_3r_4,r_1r_3,r_2r_4$. The analogous numerators for $C(a)-S(b), C(a)+S(b),S(a)-C(b),S(a)+C(b)$ are $s_1s_2,s_3s_4,s_1s_3,s_2s_4$. The replay verifies these identities.

For each graph on each selected curve the replay finds an odd inert prime and a finite intersection where the other seven graph functions are nonzero and $a,b$ avoid $0,\pm1$. The two-variable Jacobian determinant for the graph and curve equations is a unit. Hensel lifting gives a transverse characteristic-zero intersection, isolated over $\mathbb Q$, whose residue field embeds into the inert local field. This is a smooth point of the curve. There the chosen graph has order one and the others have order zero, with $-1$ nonsquare in the residue field. An odd exponent of that graph therefore gives a nontrivial tame residue. Extension to $\operatorname{Br}(X)$ forces all eight exponents to be even. Up to constants and Gaussian norms the product is then a square.

The witnesses also avoid $a,b=\pm i$ since the witness primes are inert. Thus multiplying by $f(a)g(b)$ with divisors supported in $0,\infty,\pm1,\pm i$ cannot cancel these eight residue tests. In the combined family the unramified subgroup modulo constants is still generated by the two outer cosine classes.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-mixed-letter-ramification.py
~~~

#### Independent residues of the third and fourth sine symbols {#ou-waist-three-six-middle-sine-ramification}

On each of the four selected normalizations, $(-1,S_3)$ and $(-1,S_4)$ have independent nonzero residues, even after adjoining the outer coordinate graph symbols and the separable boundary family. Here $S_j$ is the reconstructed sine, with the fixed signs of the selected phase system.

In the projection formulas write $T=(1+c^2)K$ for the third-sine numerator, with $K$ depending only on $a,b$. The reconstructed product $S_3S_4$ is a nonzero constant times $K/((1+a^2)(1+b^2))$. This follows by multiplying the third sine proportional to $T/q$ by the fourth sine proportional to $q/D_0$. At a transverse finite cut $F=K=0$ over a residue field that embeds into an odd inert local field, $K$ has order one. The six circle pairs there are regular, since a pole would put a square root of $-1$ in the residue field. Thus the two sines have nonnegative orders summing to one.

The following transverse residue cuts all avoid the eight outer graph divisors and the separable outer boundary. The column $j$ records the sine certified to be a unit at the lift.

| Target | Middle sign | $j$ | Prime | $(a,b)$ | Jacobian modulo the prime |
| --- | --- | ---: | ---: | --- | ---: |
| 4 | − | 3 | 19 | (9, 15) | 16 |
| 4 | − | 4 | 19 | (8, 13) | 15 |
| 4 | + | 3 | 19 | (2, 15) | 12 |
| 4 | + | 4 | 19 | (7, 13) | 6 |
| 6 | − | 3 | 31 | (6, 18) | 22 |
| 6 | − | 4 | 47 | (2, 21) | 24 |
| 6 | + | 3 | 43 | (23, 35) | 30 |
| 6 | + | 4 | 23 | (12, 4) | 9 |

To certify the unit, reduce the marked edge equations in the indicated local field. The ordinary frame, phase, reset and signed joint identities extend to the cut, since each is a polynomial identity in integral circle pairs with the fixed signs. If the indicated sine vanished in the residue field, its cosine would be $1$ or $-1$. Enumerate these two values, the second circle pair and the other of the third and fourth pairs. The first and sixth pairs are prescribed by $a,-b$. The ordinary frame equation determines the fifth rotation by multiplying by the inverses of the known inputs on its left and right. Check that the result is a circle rotation, then check reset, actual length phase with the prescribed outer signs, and signed joint invariant. The replay excludes every such residue word. The indicated sine is therefore a unit, and the other sine has order one at that cut.

The two tame residue rows are consequently $(0,[-1])$ and $([-1],0)$. The eight graph factors and separable boundary functions are units at these cuts, and every class already in $\operatorname{Br}(X)$ has zero residue there. Thus neither sine symbol can be repaired by the other or by the earlier families. The result leaves the rational points open.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-third-sine-ramification.py
python3 experiments/ch39-omega-research/replay/waist-three-six-degenerate-letter-residues.py
~~~

#### The second and fifth sine residues {#ou-waist-three-six-fixed-sine-cuts}

On each of the four selected curves $X$, there is a closed point where $S_2$ has order one and the other five sines are units. There is a second point with the same property for $S_5$. At both points the residue field lacks $i$, the six cosines are units, and the eight outer graph factors and all separable outer boundary factors are units.

Use the signed residue words in the replay at $p=31$ for target 4 and $p=19$ for target 6. The replay checks the signed joint product modulo $p$. Write edge $j$ in the Cayley chart $x_j$ with cosine $\eta_j(1-x_j^2)/(1+x_j^2)$ and sine $2x_j/(1+x_j^2)$, where $\eta_j=-1$ chooses the reciprocal chart. For the vanishing edge $k$, fix $x_k=u$. The determinant of the five normalized frame, phase and reset derivatives in the other five controls is a unit in each case.

| Target | Middle sign | $p$ | Minor for $k=2$ | Minor for $k=5$ |
| --- | --- | ---: | ---: | ---: |
| 4 | − | 31 | 13 | 23 |
| 4 | + | 31 | 12 | 16 |
| 6 | − | 19 | 18 | 15 |
| 6 | + | 19 | 4 | 14 |

Hensel lifting gives a unique analytic branch on $u\in p\mathbb Z_p$ through the chosen residue word. Indeed, after writing the five dependent controls as their residues plus $p$ times new variables, the five defects divided by $p$ are an invertible affine system in the new variables modulo $p$. Its nonlinear part is divisible by $p$. Iterating with the inverse of the linear part modulo $p$ gives convergent power series in $u/p$ on the disk. The three frame entries and imaginary phase determine the full frame and phase on the identity residue balls. On the branch $S_k=2u/(1+u^2)$.

To identify the projected branch, lift at $u=p$ and evaluate modulo $p^{14}$. The exact circle and frame identities determine the signs whenever the relevant quantities are nonzero. The finite residue comparisons at this precision distinguish the two possibilities for every sign used in the chosen projection. The lifted word solves the corresponding reset and phase equations. The lift has finite $c$ and nonzero leading coefficients in $c$. The factors removed from the resultant are units because $a,b$ avoid $0,\pm1$ modulo the inert prime. The replay excludes every competing factor at $u=p$, so the resultant forces the selected factor $F$ to vanish there and throughout a neighborhood of $p$. The identity theorem for the analytic function $F(a(u),b(u))$ extends this to the disk, including $u=0$ when the reciprocal chart puts $c$ at infinity. On the neighborhood of $p$ the rational reconstruction by the simple resultant factor agrees with the word. At $u=0$ the replay detects a nonzero partial derivative of $F$, so the projected point lifts to the smooth normalization there.

The two computed outer pairs at $u=0,p$ differ modulo $p^{14}$, so the projection is nonconstant. The pullbacks of the rational circle coordinates agree with the analytic word by the identity theorem for meromorphic functions. At $u=0$ the pullback of $S_k$ has order one, so its order on the smooth curve is one too, by multiplicativity of orders under the local map. The resulting zero lies above a closed point, since the zero divisor of a nonzero rational function on $X$ is finite over $\mathbb Q$. Its residue field embeds in $\mathbb Q_p$. The other sines and all cosines have nonzero reduction by the residue word. The outer coordinates avoid $0,\pm1$ and the eight graph equations modulo $p$.

The two cuts force the coefficients of $(-1,S_2)$ and $(-1,S_5)$ to vanish in any unramified combination with the other sine symbols, cosine symbols, outer graph symbols and separable outer boundary symbols. The earlier third- and fourth-sine cuts then force the coefficients of $(-1,S_3)$ and $(-1,S_4)$ to vanish. The first and sixth sine symbols already belong to the separable outer boundary family. Its residue tests and the outer graph tests therefore leave exactly the span of the six cosine classes modulo constants, of dimension five on each curve. The simultaneous local cancellation of that span applies to the entire unramified part of this family. The existence of rational points remains open.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-fixed-sine-cuts.py
~~~

#### Étale subextensions of the first-control Galois closure {#ou-waist-three-six-galois-etale-obstruction}

For each of the four selected curves, the geometric Galois closure of the first-control projection produces no nontrivial intermediate cover étale over the curve. This follows from the [simple branch and monodromy certificates](#ou-waist-three-six-outer-monodromy), which give a fibre of cycle type $(2,1^{18})$ and geometric monodromy $S_{20}$.

Work over $k=\overline{\mathbb Q}$ and write $L/k(a)$ for the Galois closure. Then $k(X)=L^H$ for the point stabilizer $H=S_{19}$. Choose an unramified point $P$ of $X$ over a simple branch value of the projection. Its sheet is fixed by the transposition at that branch value. At a chosen point over $P$ in $L$, the inertia group for $L/k(X)$ is therefore generated by a transposition in $H$. For an intermediate field $L^K$, $K\le H$, the ramification indices over $P$ are the sizes of the orbits of this inertia group on the cosets $H/K$. If the intermediate cover is étale at every point above $P$, the transposition acts trivially on every coset. The kernel of the coset action is normal in $H$, and the conjugates of a transposition generate $S_{19}$. Thus the whole action is trivial and $K=H$.

In particular the discriminant square root produces a ramified quadratic extension. Write $\Delta(a)=\operatorname{disc}_b F(a,b)$ away from the leading-coefficient divisor. Each of the 236 certified simple branch values gives order one for $\Delta(a)$ at its eighteen unramified points on $X$. Each selected curve therefore has at least 4248 geometric points where the discriminant extension ramifies. Constant twists have the same geometric orders. Since the arithmetic and geometric groups both equal $S_{20}$, the arithmetic Galois closure has constant field $\mathbb Q$. The same obstruction holds for its intermediate covers over $\mathbb Q$. Any nontrivial geometric étale descent cover, including one from a new rational Jacobian class of order two, must come from outside this Galois closure.

#### Two rational Jacobian classes of order two {#ou-waist-three-six-kummer-cover}

On each of the four selected smooth normalizations $X$, put $f_a=(a-1)/(a+1)$ and $f_b=(b-1)/(b+1)$. Each has divisor twice a rational divisor of degree zero. The two resulting classes are independent in $J_X(\mathbb Q)[2]$. Adjoining both square roots gives a geometrically connected finite étale cover of degree four and genus $4g(X)-3\ge393$.

For $t=a$ or $b$, write $z$ for the other coordinate. At $t=\varepsilon\in\{-1,1\}$ the degree-twenty specialization has three distinct irreducible quadratic factors of multiplicities $2,4,4$. Let $r$ be a root of one factor. In the expansion $F(\varepsilon+x,r+y)=\sum A_{uv}x^u y^v$, the coefficients are computed exactly over $\mathbb Q(r)$. For multiplicity two the replay gives $A_{10}\ne0$ and the fibre multiplicity gives $A_{02}\ne0$. The smooth branch expresses $x$ as a unit times $y^2$. For multiplicity four all terms with $2u+v<4$ vanish, and the replay gives
$$ A_{20}A_{04}(A_{12}^2-4A_{20}A_{04})\ne0. $$
Substitute $x=y^2 w$ and divide by $y^4$. At $y=0$ the equation $A_{20}w^2+A_{12}w+A_{04}=0$ has two distinct nonzero roots. Formal Hensel lifting gives two branches parametrized by $y$, each with order two for $x$. Their summed orders exhaust the fibre multiplicity four. The three quadratic factors therefore give ten geometric points of index two in each boundary fibre. The full degree leaves no further points over that fibre. It follows that $\operatorname{div}(f_a)=2D_a$ and $\operatorname{div}(f_b)=2D_b$ as rational divisors.

For $C(t)=(1-t^2)/(1+t^2)$, the identity $f_t=-C(t)(1+t^2)/(t+1)^2$ identifies $(-1,f_t)$ with $(-1,C(t))$ modulo the constant algebra $(-1,-1)$. The two cosine classes have independent local variations at $7$ and $227$ by the earlier calculation. If a nonzero sum of $D_a,D_b$ were geometrically principal, Hilbert 90 would give a rational function with that divisor. The associated product of $f_a,f_b$ would then be a square times a rational constant, contrary to those local variations. This proves geometric independence and connectedness of the degree-four cover. Even divisor orders make it étale, and Riemann–Hurwitz gives its genus. The first-control Galois closure excludes such an intermediate cover by its inertia action, so this cover comes from outside that closure.

At a point of the physical chart, $|a|,|b|<1$ and both values $f_a,f_b$ are negative. A rational point in that chart lifts to a twist
$$ y_a^2=d f_a,\qquad y_b^2=e f_b,
   \qquad a=\frac{d+y_a^2}{d-y_a^2},\quad b=\frac{e+y_b^2}{e-y_b^2}, $$
where $d,e$ may be taken to be negative squarefree integers. In particular the $(-1,-1)$ twist has real points over the certified arc. It has local points at every prime through $101$ on all four curves. Substitute the displayed projective maps into $F$ and clear the homogeneous denominators. The transformed equation has bidegree $(40,40)$. On a singular residue ball, translate the two controls to the recorded residues, scale both by $p$, and divide the exact polynomial by its common coefficient content. The replay repeats this until a partial derivative is nonzero modulo $p$. Each such certificate yields a smooth local point in characteristic zero by Hensel's lemma. The four $29$-adic witnesses require a single rescaling.

| Target | Middle sign | First digits $(y_a,y_b)$ | Next digits | Gradient modulo $29$ |
| --- | --- | --- | --- | --- |
| 4 | − | $(3,21)$ | $(0,0)$ | $(7,15)$ |
| 4 | + | $(4,21)$ | $(0,11)$ | $(11,10)$ |
| 6 | − | $(5,3)$ | $(0,3)$ | $(19,16)$ |
| 6 | + | $(1,2)$ | $(0,9)$ | $(25,2)$ |

The following explicit support bound makes the family of twists finite. In each of the four boundary fibres for a given component, choose the three primitive integral quadratics $h_i(z)$, and let $m_i$ be their multiplicities. Include $2$, the leading coefficient of $F(\varepsilon,z)$, the resultants $\operatorname{Res}(h_i,h_i')$ and $\operatorname{Res}(h_i,h_j)$ for $i<j$, and
$$\operatorname{Res}\left(h_i(z),[x^{m_i/2}]F(\varepsilon+x,z)\right).$$
All listed integers are nonzero. Let $S$ be the prime divisors of these integers over both outer coordinates. At a prime outside $S$, if $t$ reduces to $\varepsilon$, then $z$ is integral and its residue belongs to one simple root of one of the quadratics. Hensel gives the corresponding quadratic root $r$ in $\mathbb Z_p$. In the local expansion the coefficient of $x^{m_i/2}$ is a unit by the last resultant, and the coefficient of $y^{m_i}$ is a unit by the fibre factorization. All coefficients of weight $2u+v<m_i$ vanish. For $v_p(x),v_p(y)>0$, if $v_p(x)<2v_p(y)$ the pure $x^{m_i/2}$ term has strictly smallest valuation, and if $v_p(x)>2v_p(y)$ the pure $y^{m_i}$ term has strictly smallest valuation. Neither is compatible with the equation, so $v_p(x)=2v_p(y)$ is even. Away from the two boundary residues, including at infinity, $f_t$ has valuation zero. Thus the negative squarefree classes $d,e$ of a physical rational point are supported on this explicit finite set. Larger-prime solubility of the tested twist and the global rational-point question remain open.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-cover-hensel.py
python3 experiments/ch39-omega-research/replay/waist-three-six-kummer-support.py
~~~

#### Two everywhere locally soluble four-sheeted twists {#ou-waist-three-six-kummer-adelic-first}

For target $4$ with either middle sign, the $(-1,-1)$ twist of the four-sheeted Kummer cover has points at every place of $\mathbb Q$. On all four selected twists of this sign pair the finite-prime replay finds local points at every prime through $9\,253\,764$.

The small exceptional reductions use the rescaled residue balls above. For primes above $20\,000$, fix a positive integer $x$ and specialize the outer coordinate to $a=(1-x^2)/(1+x^2)$. The replay stores a simple residue root $b$ of the specialized polynomial with $b\ne\pm1$ and $(1-b)/(1+b)$ a nonzero residue square. It also checks $1+x^2\not\equiv0$. Hensel lifts $b$ with $x$ fixed and lifts that square root. The exact sweep checks all $618\,302$ primes through the cutoff, including the small-prime replays. The real point follows from the strict acuteness box of the selected arc.

The primitive model after the substitutions $a=(1-x^2)/(1+x^2)$ and $b=(1-y^2)/(1+y^2)$ is $P(x,y)$, of bidegree $(40,40)$ and even in both variables. The closed differential equations $P(G_y-H_x)-GP_y+HP_x=0$, for $G,H$ of degrees at most $(39,40),(40,39)$, split into four blocks under the two reflections. The characters of $x^iy^j\,dx$ and $x^iy^j\,dy$ are $(i+1,j)$ and $(i,j+1)$ modulo two. The block column counts in order $(0,0),(0,1),(1,0),(1,1)$ are $840,820,820,800$. Their certified ranks are $839,820,820,800$ away from the prime divisors of the corresponding exact minors. For characteristic above the cutoff, each distinct irreducible factor $h$ of multiplicity $m$ gives the independent forms $dh/h^k$ for $1\le k\le m$. Indeed the highest pole on each factor detects its coefficient, since some partial derivative of $h$ is nonzero modulo $h$. Multiplying by $P$ puts all these forms in the stated degree bounds. Nullity at most one thus makes the reduction geometrically integral. A constant polynomial would have more closed forms and is excluded by the same rank.

For the negative middle sign of target $4$, take two integral maximal minors of each block, by pivoting modulo $1\,000\,003$ in two row orders. The gcd in each block after stripping primes through the cutoff is respectively $49446253^9,49446253^9,49446253^{17},49446253^{19}$. The two target-$4$ outer factors are carried to one another by $a\mapsto-1/a$. After the twist substitutions the corresponding map over the algebraic closure is $x\mapsto i/x$. This is a projective change in every odd characteristic, with $i^2=-1$. Exact comparison of the primitive polynomials verifies the substitution, so geometric integrality transfers between the two reductions. At the exceptional prime $49446253$, both signs have simple fibre certificates with $x=1$. The negative sign uses $b=3935042$, and the positive sign uses $b=40111802$.

For every other larger prime, the reduced model is geometrically integral. Let $g$ be the genus of its smooth normalization. The arithmetic genus is at most $39^2=1521$. A singularity with delta invariant $d$ has at most $d+1\le2d$ geometric normalization points above it. The number of smooth rational points on the reduction is therefore at least $p+1-2g\sqrt p-2(1521-g)$. This is positive for $p>(2\cdot1521)^2=9\,253\,764$. A smooth projective residue point lifts in an affine chart by Hensel's lemma. This completes the local test for the two target-$4$ twists. Their global rational points remain open.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-cover-prime-sweep.py <certificate-directory> --start 103
python3 experiments/ch39-omega-research/replay/waist-three-six-cover-geometric-reduction.py --target 4 --sign -1 --checkpoint-dir <minor-directory>
python3 experiments/ch39-omega-research/replay/waist-three-six-cover-large-primes.py <minor-directory> <result.json> --target 4 --sign -1 --require-all
~~~

#### The dyadic squareclasses of the outer Kummer controls {#ou-waist-three-six-dyadic-twist}

For either fixed long-first target, a rational six-edge match has odd squarefree twist representatives $d,e$ for its outer controls. If the even cosine is at edge $5$, then $e$ also belongs to the classes $1,7$ in $\mathbb Q_2^\times/\mathbb Q_2^{\times 2}$. Equivalently, $e\equiv\pm1\pmod8$. The residue restriction applies to every rational matching height and either of the certified middle signs.

The unique even cosine is at edge $3$ or $5$ by the preceding frame and phase comparison. The outer cosines are therefore odd. For an outer Cayley control $t$, the signed moving-frame circle satisfies
$$
\frac{t-1}{t+1}=-\frac{C(t)}{1+S(t)},\qquad
C(t)=\frac{1-t^2}{1+t^2},\quad S(t)=\frac{2t}{1+t^2}.
$$
With odd cosine, the primitive Cayley chart has numerator and denominator of opposite parity, and the sine is divisible by four. The displayed quotient is a $2$-adic unit, with squareclass determined by its residue modulo eight. Its squareclass is also that of the corresponding twist parameter, since their product is a square. Reversing the sign of the last half-angle inverts the quotient and gives the same squareclass.

The exact half-word replay retains the two outer quotient residues along with the frame, phase, reset and signed comparison $2J$. With the even cosine at edge $3$, all sixteen pairs of unit squareclasses occur among the retained residue words. At edge $5$, both targets retain exactly the pairs in $\{1,3,5,7\}\times\{1,7\}$. These are necessary restrictions on the marked matches from the full invariants. The residue words alone provide the exclusions.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-dyadic-twist.py
~~~

#### Local squareclasses at three {#ou-waist-three-six-kummer-twist-three}

On each of the four selected components, the smooth Kummer twist has a $\mathbb Q_3$-point exactly when at least one of the twist parameters $d,e$ has even $3$-adic valuation. Each squareclass has a representative in $\{1,2,3,6\}$. The only plane points with both valuations odd occur for target $6$ with negative middle sign and $d=e=3$ or $d=e=6$. They are isolated singular points with irrational first outer control.

The replay reconstructs each selected outer factor and substitutes the two twist maps above. It covers each projective coordinate by its integral chart and its reciprocal chart with coordinate in $3\mathbb Z_3$. Within each chart it enumerates every pair of residues modulo $3$ of the primitive integral equation. For each retained pair $(r,s)$ it substitutes $(r+3x,s+3y)$, divides by the common coefficient content, and repeats the calculation. Every $3$-adic solution would survive at each step, since the substitutions exhaust the residue balls and division preserves the exact zero set.

For the twelve pairs per component with at least one even valuation, the replay produces a residue zero with a nonzero partial derivative after at most four rescalings. Hensel's lemma gives a smooth point over $\mathbb Q_3$ for each. The two deepest witnesses use the finite charts for target $4$. In the negative middle sign, the pair $(1,3)$ uses $(x,y)\equiv(1,111)\bmod 3^5$ and has final gradient $(2,2)$. In the positive middle sign, the pair $(2,3)$ uses $(13,156)\bmod 3^5$ and has gradient $(1,2)$.

For target $4$ with either sign and for target $6$ with positive middle sign, the successive counts are $7,0$ for each pair. For target $6$ with negative middle sign, the mixed pairs have counts $12,12,0$. For the equal-class pairs the first six counts are $12,12,36,36,36,36$. For $d=e=3$ the last balls are in the reciprocal first-coordinate chart and satisfy $(x,y)\equiv(\pm279,\pm25)\bmod(3^6,3^4)$. For $d=e=6$ they are in the reciprocal second-coordinate chart and satisfy $(x,y)\equiv(\pm17,\pm171)\bmod(3^4,3^6)$. The signs are independent. The plane polynomial is even in each variable.

An exact coordinate certificate gives polynomials $A,B$ with $\deg A=20$ and $\deg B=19$. For the selected outer equation $F$, the replay verifies $F(a,B(a))=F_a(a,B(a))=F_b(a,B(a))=0$ in $\mathbb Q[a]/(A)$. It also checks that $A$ has no rational root. Strong Hensel lifting from $a=379322$ and $a=231359$ gives a root of $A$ in the respective charts. The companion value is $B(a)$. Applying strong Hensel to the two square-root equations places a lift in each displayed positive-sign ball, with the other lifts obtained by sign changes. These are exact singular points because the three identities survive the chart substitutions and denominator clearing.

In each ball, rescale to integral coordinates and make the polynomial primitive. Its reduction modulo $3$ has exactly one zero. The homogeneous quadratic part is anisotropic over $\mathbb F_3$. Translate by the exact singular point. The constant and linear terms vanish. At any other point in its residue class, let $m>0$ be the smaller valuation of the two coordinate differences. The quadratic term has valuation $2m$, and every term of degree at least three has valuation at least $3m$. The equation cannot vanish there. A smooth $\mathbb Q_3$-point above an isolated plane point would have a one-dimensional local analytic neighborhood. The finite normalization map would send infinitely many points in that neighborhood to distinct nearby plane points. This excludes the two remaining pairs on the smooth curves.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-kummer-twist-three.py
~~~

#### Local squareclasses at five {#ou-waist-three-six-kummer-twist-five}

On each of the four selected components, the smooth Kummer twist has a $\mathbb Q_5$-point exactly when at least one of the two twist valuations at $5$ is even. The replay gives smooth Hensel lifts for all twelve pairs of that form per component, with classes represented by $1,2,5,10$.

For the pairs with both valuations odd, and outer controls $a,b$ away from $\pm1$, one must have $b\equiv21\pmod{25}$, second squareclass $10$, and $v_5(a-s)=1$ for $s\in\{-1,1\}$. The possible unit digits of $(a-s)/5$ are as follows.

| Target | Middle sign | $s=-1$ | $s=1$ |
| --- | --- | --- | --- |
| 4 | − | $3$ | $4$ |
| 4 | + | $4$ | $3$ |
| 6 | − | $1$ | $2$ |
| 6 | + | $2$ | none |

Each of the seven nonempty entries contains exactly one isolated singular point of the plane curve $F(a,b)=0$. The first coordinate at each of these points is quadratic over $\mathbb Q$.

For the leading-weight check, expand $F(s+x,t+y)$ at the four sign corners. Odd valuations of the squareclasses imply $m=v_5(x)$ and $n=v_5(y)$ are both positive odd integers. Each monomial of the expansion has weight $im+jn+v_5(A_{ij})$. The constant coefficient bounds the least weight. Once either order exceeds that bound, every term of positive degree in the corresponding variable is above the least weight. This makes the weight and unit-digit enumeration finite. It gives $n=1$, $y/5\equiv-1\pmod 5$, and $m\ge3$ in the negative second chart.

For the negative second chart at each first sign, the boundary fibre has a double root $r\equiv-6\pmod {25}$ obtained from its quadratic factor by Hensel lifting. Expand at $(s,r)$ and put $z=b-r$. The terms of weight $2i+j<2$ vanish. The coefficients of $x$ and $z^2$ both have valuation $2$. The replay checks that all higher weighted terms have valuations above the smaller of the two leading valuations when $m\ge3$ and $v_5(z)\ge2$. The leading valuations cannot coincide for odd $m$.

For the positive second chart and $m\ge5$, a residue calculation in $b$ places every possible solution in one of two verified balls about exact double or quadruple roots $r$ of the first boundary fibre. The enumeration allows every first-coordinate residue at each step. In each ball let $L$ be the boundary multiplicity and $c_i=v_5(A_{i,L-2i})$. All terms of weight $2i+j<L$ vanish by the boundary expansion. Write $D=(c_{L/2}-c_0)/(L/2)$. If the ball has precision $N$, the replay verifies for each higher-weight coefficient that
$$
v_5(A_{ij})-iD+(2i+j-L)\min((5+D)/2,N)>c_0.
$$
This puts every higher term above the smaller pure leading term. Among the remaining terms the relative weights are $i(m-2v_5(b-r))+c_i$. Their minimum is unique for odd $m$. The possible ties are checked by intersecting the finitely many affine weight functions. The same pure-term inequalities cover $b=r$ by setting its difference to zero in the polynomial. Thus the entire range $m\ge5$ is excluded. The finite residue refinement excludes $m=3$ and gives the displayed digits for $m=1$.

In the $m=1$ charts, further residue refinement puts every remaining point within coordinate differences of valuation at least $44$ from an exact algebraic point $(\alpha,\beta)$. The coordinate certificate has a quadratic polynomial $A$ for $\alpha$ and a linear expression $B(\alpha)$ for $\beta$. Hensel locates the indicated root of $A$, which has no rational root. Write $a=\alpha+x$, $b=\beta+\lambda x+y$ with $\lambda=-F_{ab}(\alpha,\beta)/F_{bb}(\alpha,\beta)$. The identities in the quadratic field make all terms of weight $i+2j<4$ vanish. The weight-four part is $C y^2+E x^2y+G x^4$ with $v_5(C)=14$, $v_5(E)\ge14$ and $v_5(E^2-4CG)=35$. Both the shear and the further substitution $y=z-E x^2/(2C)$ have integral coefficients.

The weight-four part in $x,z$ has pure coefficients of valuations $14$ and $21$ on $z^2$ and $x^4$. At a point distinct from the centre the least finite valuation of these two terms is unique, by parity. Put $\eta=\min(v_5(x),v_5(z)/2)\ge22$. The least valuation is at most $4\eta+21$, whereas every higher-weight term has valuation at least $5\eta$. This leaves only the isolated centre. A smooth $\mathbb Q_5$-point over an isolated plane point or over a boundary fibre would have nearby points away from those finitely many plane points, by the local analytic parameter and finiteness of the morphism to the plane curve. This excludes all sixteen double-odd pairs across the four smooth curves.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-kummer-twist-five.py
~~~

#### Local squareclasses at seven and shared twist support {#ou-waist-three-six-kummer-twist-seven}

On all four selected components, a smooth Kummer twist has a $\mathbb Q_7$-point exactly when at least one twist valuation at $7$ is even. The replay uses representatives $1,3,7,21$. In each component the twelve pairs with at least one even valuation have Hensel lifts. The complete projective residue trees for the four remaining pairs are empty after one rescaling for target $4$ with positive middle sign and target $6$ with negative middle sign. They are empty after two rescalings for the other two components.

The three local tests at $3,5,7$ constrain the common support of the two squarefree parameters of any rational marked physical solution. For a prime $p\equiv3\pmod4$, every rational circle pair $C_j,S_j$ with $C_j^2+S_j^2=1$ has both entries $p$-integral. A pole would force a pole of the same order in the other entry and a square root of $-1$ in the residue field. The six cosine valuations therefore sum to $v_p(\rho)$, using the common reset product $\rho=80196518556/105440311925$. Its only inert prime divisors are $3,7,11,227$, with respective valuations $4,3,1,1$.

For an outer control $t=a,b$, the function $f_t=(t-1)/(t+1)$ is a unit unless $t\equiv1$ or $-1\pmod p$ in a finite chart. At either of those residues exactly one of $t-1,t+1$ is a nonunit, and $C(t)=(1-t^2)/(1+t^2)$ has valuation $|v_p(f_t)|$. Thus odd valuation of either twist parameter costs at least one unit of the reset valuation. The budgets at $11,227$ exclude a shared factor at those primes. Together with the local tables and the [dyadic exclusion](#ou-waist-three-six-dyadic-twist) for marked matches, this shows that every prime dividing $\gcd(|d|,|e|)$ must be congruent to $1\pmod4$ and distinct from $5$.

~~~sh
python3 experiments/ch39-omega-research/replay/waist-three-six-kummer-twist-seven.py
~~~

### The sharp reset test for a six-angle length difference

Assume two nonempty words have strictly acute phase angles, one with $m\le5$ angles and the other with six. Equality of signed matrices implies congruence of the two angle sums modulo $2\pi$, since the individual determinants are the phases. Assume also that the two cosine products equal a common reset $r$.

If the smaller-count word has the longer sum, it must have five angles and the other sum $s$ must satisfy $0<s<\pi/2$. The five complementary angles then sum to $\pi/2-s$, so the cosine product of the word with longer sum is less than $\cos s$. The smaller sum has cosine product at least $\cos s$. Therefore any nonzero difference has the six-angle word longer, with sums $s+2\pi$ and $s$ for $0<s<\pi$.

By concavity of $\log\cos$, the longer word has reset at most
$$
B(s)=\cos^6((2\pi+s)/6).
$$
For $0<s<\pi/2$, the smaller sum has cosine product at least $\cos s$, with strict inequality when $m\ge2$. This follows by iterating $\cos a\cos b-\cos(a+b)=\sin a\sin b$. There is a unique $s_*$ in $(2\pi/5,\pi/2)$ with $B(s_*)=\cos s_*$. For $s\le2\pi/5$, $B(s)\le 1/64<\cos(2\pi/5)$. Thereafter $\log(B(s)/\cos s)$ has positive derivative $\tan s-\tan((2\pi+s)/6)$ and tends to infinity. Define $r_* = B(s_*)$. For $m\ge2$ a nonzero difference requires $s>s_*$, hence $r<r_*$ by strict decrease of $B$.

This threshold is sharp for the sum and reset conditions. For each $0<r<r_*$, take the unique $s\in(s_*,\pi)$ with $B(s)=r$, and take six equal angles for the longer sum. On the connected open simplex of smaller-side angles summing to $s$, the infimum of the cosine product is $\cos s$ for $s<\pi/2$ and zero otherwise, by approaching its boundary. Both bounds are strictly below $B(s)$. The maximum is $A_m(s)=\cos^m(s/m)$. For $m\ge2$, $A_m(s)\ge A_2(s)$ because $n\log\cos(s/n)$ is increasing for real $n\ge2$. With $t=(\pi-s)/6$, one has
$$
A_2(s)=\sin^2(3t)>\sin^6t=B(s)
$$
from $\sin(3t)-\sin^3t=\sin t(3-5\sin^2t)>0$. Continuity supplies strictly acute angles with exactly the desired sum and reset. For one smaller-side angle the achievable interval is $(0,r_*]$. The endpoint uses that angle equal to $s_*$ and six equal longer angles. Below the endpoint take $s=\arccos r$ and vary the six-angle product from its zero infimum to $B(s)>r$ at the fixed longer sum.

The threshold is $r_*=x_*^3\approx0.0003009297221$, with $x_*$ the root in $(0.067012,0.067013)$ of
$$
31x^3-48x^2+18x-1=0.
$$
This follows by setting $x=\cos^2((2\pi+s_*)/6)$ and equating the sixth-angle cosine to $x^3$. The replay verifies this rational root isolation. In particular, reset at least $r_*$ implies actual length equality for strictly acute $3+6$ and $4+6$ signed matrix matches. The constructions below the threshold establish sharpness for phase sums and reset.

### Equal length strengthens the four-to-five signed transport test

For nonzero strictly acute right-joined paths of four and five edges, suppose the actual angular lengths agree and the products of edge cosines have common value $\rho$. If $\rho\ge69/1000$, equality of ordinary transport implies equality of the signed shortest-arc lifts. The same criterion applies when equal actual length is obtained from the full-angle phase and the equal-reset no-wrap argument.

Use a body frame obtained by transporting the initial frame along the preceding arcs. At a right join, the next directed axis equals the incoming tangent up to sign. Pullback by the accumulated proper rotation makes the signed axes alternate along two fixed perpendicular directions $i,j$. For a five-edge lift write its body-frame product as $e^{\pm ai}e^{\pm bj}e^{\pm ci}e^{\pm dj}e^{\pm ei}$, with $a,b,c,d,e$ the positive half-magnitudes. Right multiplication in the body frame is equivalent to left multiplication by the actual spatial lift. The scalar part is unchanged by cyclically moving the last factor to the front. If $U$ is the signed sum of $a$ and $e$, $P=\cos b\cos d$, and $Z=\pm\sin b\sin d$, the scalar is $(P-Z)\cos U\cos c-(P+Z)\sin U\sin(\pm c)$. Since $|U|\le a+e<\pi/2$ and $P>|Z|$, it is at least
$$
\cos(b+d)\cos(a+e)\cos c-\cos(b-d)\sin(a+e)\sin c.
$$

Put $p=\cos(2a)\cos(2e)$, $q=\cos(2b)\cos(2d)$ and $z=\cos(2c)$, so $pqz=\rho$. The identity $\cos^2(a+e)-p=\sin^2(a-e)$ and its even-edge counterpart give
$$
\operatorname{Re}Q_5\ge \sqrt{pq}\cos c-\sqrt{1-p}\sin c
>\cos(t+c),\qquad t=\arccos\sqrt{pq}.
$$
Concavity of $\log\cos$ applied to $t,t,2c$ gives $t+c\le(3/2)\arccos(\rho^{1/3})$. This strict five-edge envelope is sharp as a supremum: the two even angles may tend to zero while the three positive odd angles remain equal at each fixed reset. For the four-edge lift the two-pair bound gives $\operatorname{Re}Q_4\ge(\sqrt\rho+2\rho^{1/4}-1)/2$. Together these two separate bounds give a positive scalar sum for $\rho\ge71/1000$. The exact threshold of this separate-envelope argument is the unique solution $\rho_*$ of
$$
2\arccos((1+\rho_*^{1/4})/2)+(3/2)\arccos(\rho_*^{1/3})=\pi.
$$
For $v=\rho_*^{1/12}$ it is isolated by the signs of $7v^{12}-4v^9-2v^6-6v^4+4v^3+1$ at $110142741107/137438953472$ and $5507137055351/6871947673600$. The root lies near $0.0701701639532$ in the $\rho$ coordinate. The five-edge envelope and its isolation are from the archived single-arm calculation. The following comparison uses the additional common-length hypothesis.

It is enough now to treat $7/100\le\rho\le71/1000$. Write $L$ for the common length. First suppose $L\le39/10$. For a four-edge angle use $u=-\log\cos\theta$, $\theta(u)=\arccos(e^{-u})$ and $f(u)=(\log 2-\log(1+e^{-u}))/2$. A right-joined pair has distance $\arccos(e^{-f(u)-f(v)})$. Jensen's inequality on the two pair distances gives $\operatorname{Re}Q_4\ge2\exp(-\sum_jf(u_j))-1$. Let $k=7/200$, $u_0=-\log(13/25)$ and $g=f-k\theta$. The tangent to $g$ at $u_0$ is a global upper bound. Indeed, with $x=e^{-u}$ the ratio $f''/\theta''=(1-x)^{3/2}/(2\sqrt{1+x})$ increases from zero to $1/2$. Thus $g$ is convex and then concave, and $u_0$ is in the concave interval. The tangent has positive value at zero. On the concave interval it dominates by concavity. On the initial convex interval the difference between $g$ and this tangent is convex and nonpositive at both endpoints. Hence
$$
\sum_j f(u_j)\le4 f(u_0)+k(L-4\theta(u_0))+g'(u_0)(-\log\rho-4u_0)<5487/10000.
$$
The replay verifies the tangent intercept, the positive slope, and the last inequality by rational enclosures for logarithm, arcsine and exponential. At $\rho=7/100$ this improves the lower bound for the scalar sum to more than $7/1000$.

Next suppose $L>39/10$. Jensen's inequality on odd and even angles separately shows that $q\ge19/20$ would give $L\le3\arccos((7/100)^{1/3})+2\arccos(\sqrt{19/20})<39/10$. Hence $q<19/20$. If $z\ge3/5$, the quantity $t+c=\arccos\sqrt{\rho/z}+\tfrac12\arccos z$ decreases with $z$ on this range, since the derivative has the sign of $\rho-z^3$. It also decreases with $\rho$, so its value at $\rho=7/100$, $z=3/5$ bounds the five-edge distance above. The four-edge bound and this bound give a strictly positive scalar sum by the rational replay. For $z<3/5$, write $A=pq=\rho/z>7/60$. Now
$$
\sqrt{1-A}-\sqrt{1-p}\ge (p-A)/2\ge A(1-q)/2>7/2400,
\qquad \sin c>1/\sqrt5.
$$
Restoring this loss in the five-edge scalar bound improves the sum of the separate lower bounds by more than $7/(2400\sqrt5)$. At $\rho=7/100$ the resulting sum exceeds $1/4000$, checked by rational square-root enclosures. The separate lower bounds increase with $\rho$, so the comparison is uniform on the interval.

For the stronger threshold $\rho_0=69/1000$, keep the even product $q$ and middle cosine $z$ in the same computation. The common length satisfies
$$
L\le3\arccos((\rho/q)^{1/3})+2\arccos\sqrt q.
$$
Substituting this bound into the supporting tangent gives a four-edge scalar lower bound. Take its maximum with the separate four-edge bound. The five-edge lower bound remains
$$
\sqrt{\rho(1+z)/(2z)}-\sqrt{(1-\rho/(qz))(1-z)/2}.
$$
At fixed $q,z$, all scalar lower bounds increase when $\rho$ increases, since the displayed length bound and $-\log\rho$ decrease, and the tangent slope is positive. It suffices to check $q,z\in[\rho_0,1]$ with $qz\ge\rho_0$. The exact replay bisects a rational cell until its scalar lower margin exceeds $10^{-5}$. On a cell $[q_-,q_+]\times[z_-,z_+]$, bound the odd-angle term using $q_+$ and the even-angle term using $q_-$. In the five-edge scalar bound, use $z_+$ in the positive term, and use $q_+z_+$ and $z_-$ in the two factors of the subtracted radicand. The rational enclosures certify all $1468$ covering cells with maximum depth $20$.

Opposite lifts would have zero scalar sum. For the prescribed $z=11/24$ geometry, the common signed prefixes cancel and have reset product $257488/546325$. The sufficient total reset product under equal length is $2220834/68290625$ for all four mountings and either suffix assignment. Prescribed rational existence and the shortest rational length remain open.
