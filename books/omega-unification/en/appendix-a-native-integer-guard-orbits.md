# G.6.1 Integer Guards, Orbits, and Scale for Native Gates {#sec-ou-native-integer-guard-orbits}

Fix an integer input, allow any native gate that passes its divisibility guard, and stop after any finite number of steps. Which integer points can be reached? The parity of the squared norm determines the answer: an odd norm gives an orbit of a subgroup of index $3$, while an even norm gives the full bilateral group orbit. This also determines exactly when execution descends to rational rays: the reachable ray set is independent of the integer representative if and only if a primitive integer representative has even squared norm.

More generally, when do two presented finite words have exactly the same behavior as partial maps on integer inputs? Here one observation reply means the **complete four-coordinate signed exact integer endpoint** in a fixed calibrated basis, or a separate symbol $\bot$ reporting that the word is illegal. In this model the words have exactly $384$ classes: the total operator and one domain mark give the complete classification. The reply at the fixed input $2+4i+8j+16k$ constructively recovers the entire signed matrix of the total operator. Adding the reply at $1$ faithfully distinguishes all partial maps, and the worst case requires exactly two replies, even with deterministic adaptive input selection. This classification still omits the presented word's length and prefix path.

If endpoints report only unoriented rational rays, with separate zero and undefined reports, behavior on all integer inputs has exactly $192$ classes: the domain mark is retained and the total operator is determined modulo the central sign $\pm I$. Two fixed inputs still attain the sharp worst-case reply bound. In contrast, **complete ordered prefix records** at the same seed recover the actual six-sign letter word, whether coordinates or rays are retained. For fixed shared length $n$ and no free per-word side data, either record set has exactly $64^n$ members and a sharp common-length binary minimum of $6n$ bits. In a different model supplying $n$ and the endpoint, with one interior report from the same history per call, the sharp deterministic adaptive worst-case extra cost is $\max(n-1,0)$ calls. Consecutive prefixes recover actual letters; an isolated endpoint recovers only an operator quotient.

`ARGUED` This is an algebraic derivation in the book's [Appendix B.2, Tier 3](appendix-b.md#sec-ou-appb-epistemic-ledger), with the complete argument on this page. It connects the [integer parity argument in G.6](appendix-a-rational-orthogonal-gates.md#ou-native-integral-clock-gap) and [§15.5.3 and its fixed 64-gate definition](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3) to guards at every step, all integer inputs, and changes of scale. Guards are always checked at the original integer scale; common coordinate factors are never removed during execution.

## G.6.1.1 The fixed alphabet and the exact result {#ou-integer-guard-main}

Work in the rational Hamilton quaternion algebra with basis $1,i,j,k$ and relations $i^2=j^2=k^2=ijk=-1$. For $x=x_0+x_1i+x_2j+x_3k$, write $\bar x$ for its conjugate and $N(x)=x\bar x=\sum_{r=0}^3x_r^2$ for its squared norm. Identify the integer coordinate points with $\mathbb Z^4$. For arbitrary unit-norm factors, define $L(U,V)x=UxV^{-1}$. Take the following set of eight factors and use all bilateral pairings as letters:

$$
A_8=\left\{\frac{1+pi+qj+rk}{2}:p,q,r\in\{\pm1\}\right\},
\qquad L(a,b)x=axb^{-1}\quad(a,b\in A_8).
$$

Each factor has squared norm $1$, so $b^{-1}=\bar b$. With $h_a=2a,h_b=2b$, we have $L(a,b)x=h_ax\bar h_b/4$, the original mod-$4$ gate. For integer $x$, the gate is enabled exactly when all four coordinates of this integer numerator are divisible by $4$, equivalently when $L(a,b)x\in\mathbb Z^4$.

Define $E(x)$ to be the set of all endpoints $x_\ell$ with $\ell\ge0$, $x_0=x$, and arbitrary choices $a_t,b_t\in A_8$ at each step such that

$$
x_t=L(a_t,b_t)x_{t-1}\in\mathbb Z^4
\qquad(1\le t\le\ell).
$$

The empty word is allowed, so $x\in E(x)$. This reachability relation allows any enabled letter and any finite stopping point; it specifies no instruction priority or mandatory scheduler.

To state the answer, put

$$
\begin{aligned}
Q_8&=\{\pm1,\pm i,\pm j,\pm k\},\qquad u=(1+i+j+k)/2,\\
T&=Q_8\cup Q_8u\cup Q_8u^2,\qquad
c(qu^s)=s\pmod3\quad(q\in Q_8,\ s\in\{0,1,2\}),\\
B_T&=\{L(U,V):U,V\in T\},\\
B_{\mathrm{diag}}&=\{L(U,V):U,V\in T,\ c(U)=c(V)\}.
\end{aligned}
$$

The next section proves that $T$ is a group of order $24$, that $c:T\to\mathbb Z/3\mathbb Z$ is a homomorphism, and that the two operator groups have orders $288,96$, respectively. Write $Bx=\{Mx:M\in B\}$. For every $x\in\mathbb Z^4$, the exact answer is

$$
E(x)=
\begin{cases}
B_{\mathrm{diag}}x,&N(x)\equiv1\pmod2,\\
B_Tx,&N(x)\equiv0\pmod2,
\end{cases}
\qquad E(x)=(B_Tx)\cap\mathbb Z^4.
$$

Every integer state of odd norm has exactly $32$ enabled letters. Every integer state of even norm has all $64$ letters enabled, including $x=0$, where $E(0)=\{0\}$.

For a nonzero rational vector, use the ray convention $[x]=\{\lambda x:\lambda\in\mathbb Q,\lambda\ne0\}$, including positive and negative multiples. Write $\mathcal R(x)=\{[y]:y\in E(x)\}$, used only for $x\ne0$. Every such ray has a primitive integer representative $v$, meaning that its coordinates have greatest common divisor $1$. The full scale criterion is

$$
\mathcal R(mv)=\mathcal R(v)\quad(\forall m\in\mathbb Z\setminus\{0\})
\quad\Longleftrightarrow\quad N(v)\equiv0\pmod2.
$$

If $N(v)$ is odd, odd and even multiples give two different reachable ray sets. The former is strictly contained in the latter, whose cardinality is exactly $3$ times as large. We prove the group and actual-letter generation statements first, then the uniform parity guard, the orbit formula, and the scale criterion.

## G.6.1.2 Ternary grading and the groups generated by actual letters {#ou-integer-guard-groups}

First check the operations. Conjugation reverses products, and $x\bar x=N(x)$ is scalar, so $N(xy)=N(x)N(y)$. Thus unit-norm factors give rational linear isometries $L(U,V)$, with

$$
\begin{aligned}
L(U,V)\circ L(U',V')&=L(UU',VV'),\\
L(U,V)^{-1}&=L(U^{-1},V^{-1}).
\end{aligned}
$$

$A_8$ is closed under inversion. If $(a_1,b_1)$ is applied first and $(a_\ell,b_\ell)$ last, the total operator has factors $(a_\ell\cdots a_1,b_\ell\cdots b_1)$; no letters have been commuted.

Put $w=i+j+k$. Cancellation of cross terms gives $w^2=-3$, hence $u^2=(-1+w)/2$ and $u^3=-1$. Direct multiplication also gives $ui=ju,uj=ku,uk=iu$. Conjugation by $u$ therefore cycles $i,j,k$ and normalizes $Q_8$. These identities collect products and inverses of $qu^s$ into the three displayed cosets. The cosets are disjoint: both $u,u^2$ lie outside $Q_8$, and equality of their cosets would also force $u\in Q_8$. Consequently $|T|=24$, $Q_8$ is normal, and $c$ is an onto homomorphism with kernel $Q_8$.

Left multiplication by a basis unit permutes coordinates with signs. The $16$ elements in the last two cosets therefore have all four coordinate magnitudes equal to $1/2$ and exhaust all such sign patterns. Thus $T\cap\mathbb Z^4=Q_8$. The four positive-scalar elements of $Q_8u$ are $u,-iu,-ju,-ku$, with imaginary sign triples $(+++),(-+-),(--+),(+--)$, respectively. Each triple has product $+1$. Inversion keeps the scalar part positive, reverses all three imaginary signs, and takes grade $1$ to grade $-1$, giving the other four letters. Hence

$$
c\left(\frac{1+pi+qj+rk}{2}\right)=
\begin{cases}1,&pqr=1,\\-1,&pqr=-1.\end{cases}
$$

Each grade contains four factors from $A_8$.

For generation, distinguish ratios within one grade from unrestricted ratios. Take $v=(1+i-j-k)/2$. Then $c(v)=c(u)=1$, and

$$
uv^{-1}=\frac{(1+i+j+k)(1-i+j+k)}4=k.
$$

Cyclic substitution of $i,j,k$ fixes $u$ and produces same-grade ratios $i,j$ as well. These three ratios generate $Q_8$. Every same-grade ratio $aa'^{-1}$ lies in $\ker c=Q_8$, so the group they generate is exactly $Q_8$. Unrestricted $A_8$ ratios also include $u(\bar u)^{-1}=u^2$. Since $(u^2)^2=-u$ and $-1\in Q_8$, they generate $u$ too. Thus all ratios together generate $T$.

Now consider actual letters in the pair group $T\times T$. Let $J$ be generated by the pairs with $c(a)=c(b)$. The homomorphism property of the grading keeps the grades equal in every element it generates. There are exactly $4\cdot4+4\cdot4=32$ such pairs, and they are closed under inversion. Fix $b=u$ and use grade-$1$ factors $a,a'$ to obtain

$$
(a,u)(a',u)^{-1}=(aa'^{-1},1).
$$

The ratio argument gives $Q_8\times\{1\}\subseteq J$. Fixing the first factor at $u$ and varying the second similarly gives $\{1\}\times Q_8\subseteq J$. Moreover, $(u,u)$ is itself an actual letter pair. For any equal-grade pair $(U,V)$, right multiplication by $(u,u)^{-s}$ puts it in $Q_8\times Q_8$, where $s=c(U)=c(V)$ is represented by $0,1,2$. This proves $J=\{(U,V):c(U)=c(V)\}$, of order $3\cdot8^2=192$. With all $64$ letter pairs, the same pair products allow unrestricted grades. All ratios generate $T$, giving both $T\times\{1\}$ and $\{1\}\times T$, so the generated group is exactly $T\times T$.

Passing from pairs to signed operators has a kernel that must be removed explicitly. If $L(U,V)=\mathrm{id}$, evaluation at $1$ gives $U=V$; commutation with $i,j$ then forces the imaginary part of $U$ to vanish. Its scalar norm is $1$, so the kernel is exactly $\{(1,1),(-1,-1)\}$. Thus $|B_T|=24^2/2=288$ and $|B_{\mathrm{diag}}|=192/2=96$, generated by the actual sets of $64,32$ letters, respectively. The common negative sign in the kernel does not change grades, so

$$
\delta:B_T\longrightarrow\mathbb Z/3\mathbb Z,
\qquad \delta(L(U,V))=c(U)-c(V)
$$

is well-defined and is a homomorphism by the composition formula and the homomorphism property of $c$. It is onto since $L(u,1)$ has value $1$, and its kernel is $B_{\mathrm{diag}}$, which is therefore normal of index $3$. If two actual letters give the same operator, their pairs can differ only by this common negative sign. But every factor in $A_8$ has scalar part $+1/2$, so common negation leaves the alphabet. The count is indeed of $64$ distinct operators. We must also retain $-\mathrm{id}=L(-1,1)\in B_{\mathrm{diag}}$, distinct from $\mathrm{id}=L(-1,-1)$.

## G.6.1.3 How parity determines every guarded prefix {#ou-integer-guard-prefixes}

We now give the needed G.6 parity argument locally and check it for every pair of factors in $T$. Let $M=L(U,V)$ and $e_0=1,e_1=i,e_2=j,e_3=k$. Column $r$ of its matrix is $Ue_rV^{-1}\in T$, of grade $\delta(M)$ because $e_r\in Q_8$. Norm preservation and polarization give $M^{\mathsf T}M=I$. If $\delta(M)=0$, all columns lie in $Q_8$, and orthogonality makes the matrix a signed coordinate permutation. If $\delta(M)\ne0$, every matrix entry is $\pm1/2$.

In the latter case, each output coordinate on integer $x$ has the form $\frac12\sum_{r=0}^3\epsilon_rx_r$, with $\epsilon_r\in\{\pm1\}$. Reduced modulo $2$, the numerator in every row is $\sum x_r$, while $x_r^2\equiv x_r\pmod2$. Therefore

$$
Mx\in\mathbb Z^4
\quad\Longleftrightarrow\quad
\bigl(\delta(M)=0\ \lor\ N(x)\equiv0\pmod2\bigr).
$$

When $\delta(M)\ne0$ and $N(x)$ is odd, all four output coordinates are nonintegral half-integers. This criterion does not require primitive $x$, nonzero coordinates, or distinct coordinate magnitudes. For actual letters, $\delta=0$ means equal factor grades, giving the exact enabled-letter counts $32/64$. It also reconnects to the trigram split: the two products of three signs agree exactly when the number of flips is even. Zero and two flips give $8,24$ pairs, respectively; one and three flips give $24,8$ pairs.

Every step preserves $N(x)$, so at any integer prefix the norm parity is still the initial one. At odd norm, every legal word uses equal-grade letters, and its endpoint lies in $B_{\mathrm{diag}}x$. Conversely, the generation proof expresses every element of that group as a finite product of equal-grade letters; inverse letters are actual letters as well. Starting from the integer input, induction applies the guard criterion at each step and keeps every output integral. Hence every group-orbit point is reachable. At even norm, the same induction allows all letters and yields $E(x)=B_Tx$. The empty word supplies the induction base. Applying inverse letters in reverse order retraces the integral prefixes, so reachability is reversible.

For odd-norm input, the uniform matrix criterion also says that within the $B_T$ orbit, only operators with $\delta=0$ can give integer outputs. At even norm, the entire orbit is integral. This proves the intersection formula stated above, including zero. All letters are enabled at zero, but every output remains zero.

A presented word must be distinguished from its total operator. Even if rational intermediate states are allowed temporarily, the grade difference of raw prefix $t$ is the sum of the first $t$ letter differences $\delta$. For odd-norm integer input, that prefix is integral exactly when this cumulative sum vanishes. Thus a presented word passes every guard if and only if every letter has grade difference zero; integrality of the final endpoint requires only the final cumulative sum to vanish. The latter ensures that some legal word reaches that endpoint, but does not make the presented word pass its guards. At even norm, every raw word is legal.

## G.6.1.4 Changes of scale and primitive rays {#ou-integer-guard-scaling}

First prove the strict factor of three for odd-norm orbits. The three fibers of $\delta$ are the three cosets of $B_{\mathrm{diag}}$. Choose representatives $b_0,b_1,b_2$ with $\delta(b_s)=s$. Normality makes the three sets $B_{\mathrm{diag}}b_sx=b_sB_{\mathrm{diag}}x$ equally large. If two intersect, then $h_rb_rx=h_sb_sx$ for $r\ne s$ and $h_r,h_s\in B_{\mathrm{diag}}$. The operator $(h_sb_s)^{-1}h_rb_r$ fixes $x$ but has grade difference $r-s\ne0$. It takes odd-norm integer $x$ to four nonintegral half-integers and therefore cannot fix $x$. The three sets are consequently disjoint, proving

$$
|B_Tx|=3|B_{\mathrm{diag}}x|
\qquad(x\in\mathbb Z^4,\ N(x)\equiv1\pmod2).
$$

This does not identify orbit size with group order; inputs with stabilizers are included.

For any integer $m$, multiply every state of a legal word by $m$. Linearity preserves the letter equations, and integrality is preserved too, so $mE(x)\subseteq E(mx)$. If $m\ne0$, the identity $N(mx)=m^2N(x)$ and the orbit formula give the following classification. When $m$ is odd or $N(x)$ is even, both sides use the same group and are equal. When $N(x)$ is odd and $m$ is even, they are $mB_{\mathrm{diag}}x$ and $mB_Tx$, respectively. Nonzero scaling is injective, so the factor just proved gives

$$
mE(x)\subsetneq E(mx),\qquad |E(mx)|=3|E(x)|
\quad(m\in2\mathbb Z\setminus\{0\},\ N(x)\equiv1\pmod2).
$$

The newly admitted unscaled points are exactly the half-integer points in $B_Tx\setminus B_{\mathrm{diag}}x$; an even multiplier makes them integral. Negative $m$ obeys the same classification. For $m=0$, both sides are $\{0\}$, with no ray or strict factor-of-three statement.

Ray counts require care with signs. If two nonzero orbit points satisfy $y=\lambda z$ with $\lambda\in\mathbb Q\setminus\{0\}$, their common positive squared norm gives $\lambda^2=1$, hence $y=\pm z$. Since $-\mathrm{id}\in B_{\mathrm{diag}}$, every orbit contains $y,-y$ in pairs. Each ray therefore contains exactly two orbit points, and the ray count is half the signed-point count. The three disjoint subgroup orbits cannot merge on rays either, since negation already acts within each subgroup orbit. Thus the strict inclusion and factor of three also hold for reachable ray sets. This uses only $N(x)>0$, with no normalization to $1$; nonsquare norms, zero coordinates, equal coordinate magnitudes, and nonprimitive inputs are all covered.

Finally, clearing denominators of a rational vector and dividing by the coordinate greatest common divisor gives a primitive integer representative $v$ of every nonzero rational ray. If a reduced fraction $a/b$ satisfies $(a/b)v\in\mathbb Z^4$, then $b$ divides every coordinate of $v$, so $b=1$. All integer representatives on the ray are therefore exactly $mv$, with $m\in\mathbb Z\setminus\{0\}$, and the primitive representatives are $v,-v$. If $N(v)$ is even, all these inputs use $B_T$, and multiplication does not change rays, so the reachable ray set is the same. If $N(v)$ is odd, odd $m$ use $B_{\mathrm{diag}}$ and even $m$ use $B_T$, with a strict factor of three between the sets. This proves both directions of the equivalence. Taking a primitive representative classifies the input ray; it is not an execution step.

## G.6.1.5 The same input ray and the same identity word {#ou-integer-guard-examples}

The two smallest positive scalar inputs expose the scale difference directly. For $x=1$, equal-grade $U,V$ satisfy $UV^{-1}\in Q_8$, and each $q\in Q_8$ is attained by $L(q,1)$. For $x=2$, the full group gives $2UV^{-1}\in2T$, and each $2t$ is attained by $L(t,1)$. The actual-letter generation proof ensures legal words for these operators in the respective cases. Thus

$$
\begin{aligned}
E(1)&=Q_8,& |E(1)|&=8,&|\mathcal R(1)|&=4,\\
E(2)&=2T,& |E(2)|&=24,&|\mathcal R(2)|&=12.
\end{aligned}
$$

Although $[1]=[2]$, we have $\mathcal R(1)\subsetneq\mathcal R(2)$. This falsifies the statement that every input ray has a reachable ray set independent of its integer representative.

Now fix the same actual letter $G=L(u,\bar u)$, acting by $G(x)=uxu$. Since $u^3=-1$, the raw word consisting of three copies satisfies $G^3=L(-1,-1)=\mathrm{id}$ as a signed operator. With $w=i+j+k$, its raw prefixes from the two inputs are

$$
\begin{aligned}
1&\xrightarrow{G}\frac{-1+w}{2}
\xrightarrow{G}\frac{-1-w}{2}\xrightarrow{G}1,\\
2&\xrightarrow{G}-1+w
\xrightarrow{G}-1-w\xrightarrow{G}2.
\end{aligned}
$$

The first row is rejected at its first guard. Every prefix in the second row is integral at the original scale, with squared norm $4$ throughout. More generally, $\delta(G)=1-(-1)=2\ne0$, so this presented $G^3$ word is legal exactly on even-norm integer inputs, including zero. The identity operator itself has a legal empty word on every integer input. Legality of a presented word therefore cannot be replaced by its total operator being the identity or its final output being integral.

An endpoint does not determine a global operator either: $L(u,u)$ fixes $1$ while cycling $i,j,k$. Thus the reachable set from a fixed input, a word's partial map on all inputs, and its complete execution history are three different objects. We next classify the partial maps and determine which information exact endpoint replies recover.

## G.6.1.6 Partial maps of all finite words {#ou-integer-guard-partial-maps}

Put

$$
X=\mathbb Z^4,\qquad
D=\left\{x\in X:\sum_{r=0}^3x_r\equiv0\pmod2\right\},\qquad
A_0=X,\quad A_1=D.
$$

Since $x_r^2\equiv x_r\pmod2$, $D$ is exactly the even-norm sublattice. The [parity guard criterion](#ou-integer-guard-prefixes) shows that each $g\in B_T$ maps $D$ into $D$: its output is integral and still has even norm. Applying the same criterion to $g^{-1}$ gives $g(D)=D$. Each $h\in B_{\mathrm{diag}}$ is a signed coordinate permutation, so it also satisfies $h(X)=X$ and $h^{-1}(D)=D$.

For a finite word $W=(M_1,\ldots,M_\ell)$ presented in execution order, with every $M_t$ an original actual letter, define

$$
g_W=M_\ell\cdots M_1,\qquad
e_W=\bigvee_{t=1}^{\ell}[\delta(M_t)\ne0].
$$

Brackets denote an indicator with values $0,1$, and $\vee$ denotes logical OR; for the empty word set $g_W=I,e_W=0$. Let the domain of $F_W$ consist of the inputs at which every original prefix passes its integer guard, and let its value be the endpoint. Then exactly

$$
F_W=g_W|_{A_{e_W}},\qquad
\mathcal S=(B_{\mathrm{diag}}\times\{0\})\cup(B_T\times\{1\}).
$$

First prove the domain statement. For $x\in D$, every letter maps $D$ back into $D$, so induction makes all prefixes legal. If every letter has $\delta=0$, every step is a signed coordinate permutation and is legal on all of $X$. Otherwise take the first letter with $\delta\ne0$. Starting from $x\notin D$, all preceding states remain odd-norm integers. That letter has four nonintegral half-integer output coordinates, so the word is rejected at that step. Thus the domain is exactly $X$ or $D$, according to $e_W$; substitution gives the value $g_Wx$ on this domain. In particular, $e_W$ is not $[\delta(g_W)\ne0]$: cancellation of the total grade does not remove a prefix guard.

Next prove that every listed pair is attained. The [actual-letter generation result](#ou-integer-guard-groups) gives each $h\in B_{\mathrm{diag}}$ a word of equal-grade letters, realizing $(h,0)$. For any $g\in B_T$, the same generation proof gives an actual word with total operator $g$. Execute the preceding section's actual word $G^3$ before it. The total operator remains $g$, while the mark becomes $1$, realizing $(g,1)$. Every inverse letter remains in the original alphabet, so these really are finite words of original letters. Consequently each $h\in B_{\mathrm{diag}}$ has representatives with both domains, whereas each $g\notin B_{\mathrm{diag}}$ has only representatives with domain $D$. Neither an empty domain nor a domain consisting only of zero occurs, since every word is legal throughout $D$.

Two partial maps are equal if and only if their total operators and domain marks are both equal. Different marks give different domains, as witnessed by $1\in X\setminus D$. Two operators $g,h$ equal on a common domain must agree at the four points $2e_r\in D$, where $e_0=1,e_1=i,e_2=j,e_3=k$. Rational linearity gives $ge_r=he_r$, so every column agrees and $g=h$; the converse is immediate. There are therefore exactly $96+288=384$ partial maps, each with a unique rational-linear total extension. Forgetting the mark has two preimages over every operator in $B_{\mathrm{diag}}$ and one preimage over each of the other $192$ operators.

Interpret $(g,e)$ as $g|_{A_e}$, with multiplication denoting composition in which the right factor acts first. Its operations are

$$
(g,e)(h,f)=(gh,e\vee f),\qquad
1_{\mathcal S}=(I,0),\qquad
(g,e)^{-1}=(g^{-1},e).
$$

The domain of the composite is $\{x\in A_f:hx\in A_e\}$. If $e=0$, this is $A_f$. If $e=f=1$, the identity $h(D)=D$ makes it $D$. If $e=1,f=0$, then $h\in B_{\mathrm{diag}}$, and $h^{-1}(D)=D$ also makes it $D$. These cases give exactly $A_{e\vee f}$, with value $ghx$. When the new mark is zero, both coefficients belong to $B_{\mathrm{diag}}$ and so does their product, proving closure. Associativity follows from that of group multiplication and logical OR. In particular, the classified equality is preserved when arbitrary words are attached before or after a word.

Each $g$ maps its own domain $A_e$ bijectively to itself, so the displayed inverse is indeed the inverse partial bijection. Reversing a word and inverting its individual letters gives an actual word for it, with zero versus nonzero grade status unchanged. The inverse is also unique in the abstract semigroup sense. If $p=(g,e),q=(k,f)$ satisfy $pqp=p,qpq=q$, their mark equations give $e\vee f=e$ and $e\vee f=f$, hence $e=f$. The coefficient equation $gkg=g$ then forces $k=g^{-1}$. Thus $\mathcal S$ is a finite inverse monoid, although its elements have infinite lattice domains.

Idempotency requires $g^2=g$, equivalent in a group to $g=I$. There are therefore exactly two idempotents,

$$
E_0=(I,0)=\mathrm{id}_X,\qquad E_1=(I,1)=\mathrm{id}_D.
$$

Both are central, since multiplication by $E_a$ on either side gives $(g,e\vee a)$. The entire mark-zero layer is a group with identity $E_0$, isomorphic to $B_{\mathrm{diag}}$; the entire mark-one layer is a group with identity $E_1$, isomorphic to $B_T$. Any subgroup's identity must be idempotent, hence some $E_a$. Its group inverse also satisfies the semigroup inverse equations just proved, so an element $(g,e)$ multiplied by its inverse gives $E_e$, forcing $e=a$. That subgroup is contained in the corresponding whole layer. This proves that these are exactly the two maximal subgroups.

The global unit group is $B_{\mathrm{diag}}\times\{0\}$. The local monoid $E_1\mathcal S E_1$ is the second group, whereas $E_0\mathcal S E_0=\mathcal S$ is itself not a group. Restriction $(h,0)\mapsto(h,1)$ is an injective group homomorphism, equal on coefficients to $B_{\mathrm{diag}}\hookrightarrow B_T$. This describes a semilattice of groups over two elements: the central idempotents multiply by OR and have restriction order $E_1\le E_0$.

## G.6.1.7 One legal seed and exactly two replies {#ou-integer-guard-observer}

Now fix the observation model. The unknown object is promised to lie in the classified set $\mathcal S$. For an original integer input $x$, one partial evaluation replies only

$$
q_x(F)=\begin{cases}F(x),&x\in\operatorname{dom}F,\\
\bot,&x\notin\operatorname{dom}F.\end{cases}
$$

A defined value consists of all four exact signed integer coordinates in the calibrated basis $1,i,j,k$. The symbol $\bot$ differs from every integer vector, including zero. One reply is not a scalar, a ray, or a physical measurement; it contains no failed-prefix index, duration, or path. For a presented finite word, reporting either its terminal result or rejection at a guard is a hypothesis of this mathematical model. No physical preparation or reset apparatus, or default FRACTRAN priority scheduler, is supplied here.

Take the same original integer seed

$$
s=2+4i+8j+16k,\qquad N(s)=4(1+4+16+64)=340.
$$

It belongs to $D$, so every prefix of every finite word is legal at this input. Write its reply as $y=g(s)$, and the total operator's matrix as $M=(M_{rj})_{0\le r,j\le3}$. The [column dichotomy](#ou-integer-guard-prefixes) gives the following direct decoder.

If $g\in B_{\mathrm{diag}}$, its matrix is a signed coordinate permutation. Each row replies $y_r=\pm2^{j+1}$, with magnitudes $2,4,8,16$ each occurring once. The magnitude $|y_r|$ identifies the unique column $j$ in that row. Set $M_{rj}=\operatorname{sgn}(y_r)$ and the other three coefficients to zero, recovering the entire row. Every reply coordinate is even.

If $g\notin B_{\mathrm{diag}}$, write $M_{rj}=\epsilon_{rj}/2$, where $\epsilon_{rj}\in\{\pm1\}$. Then

$$
y_r=\sum_{j=0}^3\epsilon_{rj}2^j,\qquad
n_r=\frac{y_r+15}{2}\in\{0,\ldots,15\}.
$$

Each $y_r$ is odd and lies between $-15$ and $15$, with negative values included. Take the four binary digits of $n_r$, explicitly setting

$$
\begin{aligned}
b_{rj}&=\left\lfloor\frac{n_r}{2^j}\right\rfloor
-2\left\lfloor\frac{n_r}{2^{j+1}}\right\rfloor,\\
M_{rj}&=\frac{2b_{rj}-1}{2}\qquad(0\le j\le3).
\end{aligned}
$$

This is correct and unique: substituting $\epsilon_{rj}=2b_{rj}-1$ gives $y_r=2\sum_j b_{rj}2^j-15$, and an integer $0\le n_r\le15$ has a unique binary expansion. Under the finite-group promise, the parity of $y_0$ distinguishes the two matrix shapes, and the four row rules recover all sixteen signed rational coefficients. Thus $g\mapsto g(s)$ is injective on all $288$ total operators. Its recovered action on any rational input is $(gx)_r=\sum_jM_{rj}x_j$. No enumeration table replaces the coefficient argument.

Now take the fixed input $1\notin D$. From the two replies $(y,z)=(q_s(F),q_1(F))$, first recover $g$. If $g\notin B_{\mathrm{diag}}$, the classification already forces mark $1$ and $z=\bot$. If $g\in B_{\mathrm{diag}}$, then $z=g(1)\in Q_8$ corresponds exactly to mark $0$, and $z=\bot$ corresponds exactly to mark $1$. This constructs a recovery function for the complete partial map. Conversely, the same pair gives the same partial evaluation at every input. Hence the fixed reply pair faithfully distinguishes all $384$ classes. The first reply has $288$ possible values, with $96$ fibers containing two partial maps each and the other $192$ containing one each. The second reply splits exactly the former fibers, so every final reply-pair fiber is a singleton.

The worst-case bound of two is sharp, with a lower bound for every original integer first input. If $x\in D$, the distinct maps $\mathrm{id}_X,\mathrm{id}_D$ both reply $x$. If $x\notin D$, the distinct maps $\mathrm{id}_D,(-I)|_D$ both reply $\bot$. They are indeed different, giving $2,-2$ at input $2$, and both belong to $\mathcal S$ since $-I\in B_{\mathrm{diag}}$. Thus no single input distinguishes every map. A deterministic adaptive method with at most one query in the worst case must also select its first input before any reply and obeys the same lower bound. Zero queries also cannot distinguish the maps. The fixed seed and $1$ give the matching upper bound of two. An adaptive method can also query $s$ first, stop if the decoded $g$ is outside $B_{\mathrm{diag}}$, and otherwise query $1$. This asserts no per-element or average-cost optimality.

The entire seed execution remains at the original integer scale with norm $340$. Substituting the endpoint into an offline decoder neither repairs a prefix guard nor takes a primitive representative during execution. Replacing the input by $s/2=1+2i+4j+8k$ gives odd norm $85$, at which the same $G^3$ is rejected, so taking a primitive representative cannot replace the seed execution. For a separately chosen input $ks$, with known $k\in\mathbb Z\setminus\{0\}$, every word is still legal and replies $kg(s)$. Dividing by the known $k$ after observation permits the same decoding; at $k=0$ all replies are zero and the information is lost. Negative $k$ is included. Changing both factor signs leaves the operator unchanged, while changing one sign turns $g$ into $-g$. Their seed replies differ because $g(s)$ has norm $340$ and is nonzero. These arguments use exact calibration and the finite $B_T$ promise. They give no guarantee for noise, unknown frames, arbitrary rational orthogonal matrices, nonunit lifts, or minimum seed height.

## G.6.1.8 The central quotient of unoriented endpoints and two replies {#ou-integer-guard-ray-endpoints}

Change only the output report, still executing all guards at an original integer input $x\in X$. For $(g,e)\in\mathcal S$, define

$$
r_x(g,e)=
\begin{cases}
\bot,&x\notin A_e,\\
\mathsf z,&x=0,\\
[gx],&0\ne x\in A_e.
\end{cases}
$$

The zero report $\mathsf z$ and undefined report $\bot$ differ from each other and from every ray. Since $0\in D$ and $g$ is invertible, the three cases are disjoint and exhaustive. A nonzero ray still includes both positive and negative rational multiples. Its report is exact in the calibrated coordinates, for example through any nonzero rational representative. No varying history data is supplied free with a word.

First recover the total operator's central sign class from the seed. Write $\langle g\rangle=\{g,-g\}$, distinct from a vector ray $[x]$. For all $g,h\in B_T$,

$$
[g(s)]=[h(s)]\quad\Longleftrightarrow\quad g=\pm h.
$$

If $g(s)=\lambda h(s)$, both squared norms are $340$, so $\lambda^2=1$. The preceding signed injective decoder gives $g=h$ or $g=-h$, respectively, using $-h\in B_T$. The converse follows from the ray definition. Negation has no fixed point on invertible matrices, so exactly $144$ seed rays occur.

The inverse is constructive. Given any nonzero rational representative $r=qg(s)$ of the report, compute

$$
\alpha=\sqrt{340/N(r)},\qquad y=\alpha r.
$$

The report promise gives $340/N(r)=1/q^2$. Its reduced positive numerator and denominator are integer squares, so exact integer square roots construct the rational number $\alpha=1/|q|$. Thus $y=\pm g(s)$ is an integer vector of norm $340$. Apply the preceding row decoder to $y$, obtain $M$, and return $\{M,-M\}$. Changing the rational representative, including its sign, changes at most one global sign and leaves this matrix class unchanged; signs cannot be chosen independently by row. One may fix a representative offline by making its first nonzero coordinate positive. This uses the known seed, calibrated basis, exact rational report, known Euclidean metric, and finite $B_T$ promise. It neither normalizes execution nor recovers the actual total operator's sign from an isolated ray.

Consequently equality of replies at all original integer inputs is characterized exactly by

$$
\bigl(r_x(g,e)=r_x(h,f)\quad\forall x\in X\bigr)
\quad\Longleftrightarrow\quad e=f\ \text{and}\ g=\pm h.
$$

Different marks give a nonzero ray and $\bot$ at input $1$. For equal marks, equality of all replies includes equality at the common legal seed, giving $g=\pm h$ as just proved. Conversely this condition preserves the domain, zero, and every nonzero ray. A direct linear check also makes the dependence explicit: the common domain contains $2e_r$ and $2e_r+2e_t$. If $h^{-1}g$ preserves their rays, it multiplies each basis vector by some $\lambda_r$. Isometry gives $\lambda_r=\pm1$, and each two-basis-vector sum forces $\lambda_r=\lambda_t$. Their common value is therefore $\pm1$. This also proves that two total operators act equally on all rational rays exactly when they differ by $\pm I$.

Put $Z=\{I,-I\}$, a central subgroup, and define

$$
\begin{aligned}
\mathcal P&=B_T/Z,\qquad \mathcal H=B_{\mathrm{diag}}/Z,\\
\mathcal Q&=(\mathcal H\times\{0\})\cup(\mathcal P\times\{1\}).
\end{aligned}
$$

Since $Z\subset B_{\mathrm{diag}}$, these groups have orders $144,48$, and $\mathcal H$ is normal of index $3$ in $\mathcal P$. Each response-equivalence class contains exactly two original signed partial maps, $(g,e),(-g,e)$, giving exactly $48+144=192$ classes. The earlier actual-word construction for every signed pair also attains every quotient class. This does not assert $192$ classes at each fixed length. Zero and undefined are reply symbols, not additional monoid elements.

The central unit $(-I,0)$ sends $(g,e)$ to $(-g,e)$. Replacing two product representatives by $\sigma g,\tau h$, with $\sigma,\tau\in\{\pm1\}$, changes their product only to $\sigma\tau gh$ and leaves the mark unchanged. Thus response equality is a two-sided congruence. The original multiplication and inverse descend to

$$
\begin{aligned}
(\langle g\rangle,e)(\langle h\rangle,f)
  &=(\langle gh\rangle,e\vee f),\\
1_{\mathcal Q}&=(\langle I\rangle,0),\\
(\langle g\rangle,e)^{-1}&=(\langle g^{-1}\rangle,e).
\end{aligned}
$$

The right factor acts first. Mark-zero coefficients belong to the subgroup $\mathcal H$, proving closure; group multiplication and OR prove associativity. The map $(g,e)\mapsto(\langle g\rangle,e)$ is an onto monoid homomorphism, so attaching arbitrary words on either side preserves response equivalence.

The two inverse equations follow directly from the formulas. If $p=(a,e),q=(b,f)$ satisfy $pqp=p,qpq=q$, the marks give $e\vee f=e=f$, and the group coefficients give $aba=a$, hence $b=a^{-1}$. The inverse is unique. An idempotent coefficient satisfies $a^2=a$ in a group and must be its identity. There are exactly two central idempotents,

$$
\bar E_0=(\langle I\rangle,0),\qquad
\bar E_1=(\langle I\rangle,1).
$$

Input $1$ distinguishes them. Their multiplication is OR, with restriction order $\bar E_1\le\bar E_0$. The whole zero layer is a group of order $48$, and the whole one layer a group of order $144$, with identities $\bar E_0,\bar E_1$, respectively. Any subgroup identity must be one of these idempotents. Its group inverse is the unique semigroup inverse just proved, so multiplying an element by its inverse gives $\bar E_e$ of the same mark. Every element must therefore lie in the identity's layer. These are exactly the two maximal subgroups. The global unit group is the zero layer. The local monoid $\bar E_1\mathcal Q\bar E_1$ is the one layer, while $\bar E_0\mathcal Q\bar E_0=\mathcal Q$ is not a group. The restriction homomorphism $(a,0)\mapsto(a,1)$ is the injective inclusion $\mathcal H\hookrightarrow\mathcal P$.

One ray reply at $s$ recovers $\langle g\rangle$. If it is outside $\mathcal H$, the mark must be $1$. Otherwise query the original input $1$: a nonzero ray means mark $0$, and $\bot$ means mark $1$. Thus fixed inputs $(s,1)$ faithfully distinguish all $192$ classes. Of the $144$ first-reply fibers, $48$ admit both marks and the other $96$ only one; the second query splits exactly the former pairs. An adaptive procedure may stop when the first coefficient class is outside $\mathcal H$.

The lower bound holds for every first integer input and for deterministic adaptivity. If $x\in D$, the distinct $\bar E_0,\bar E_1$ both reply $[x]$, or both $\mathsf z$ at zero. If $x\notin D$, take $C=L(u,u)$. The distinct elements $(\langle I\rangle,1),(\langle C\rangle,1)$ both reply $\bot$, but at the legal input $2i$ they give different rays $[2i],[2j]$. Both are attained by the earlier construction. A deterministic method using at most one query in the worst case must choose it before any reply. This collision forces the same reply, stopping decision, and answer on two distinct objects, so both cannot be identified correctly. Zero queries cannot distinguish $192$ objects either. Hence both fixed and deterministic adaptive worst-case minima are exactly two. The signed lower-bound pair $\mathrm{id}_D,(-I)|_D$ is one quotient element here and cannot witness this lower bound.

This is an abstract central quotient inherited from original integer partial bijections. It differs from the coset set of a nonnormal stabilizer $K$: here normality of the central subgroup makes group multiplication independent of representatives. Nor is $\mathcal Q$ ordinary composition of partial bijections on **all input rays**. The actual word $G^3$ represents $(\langle I\rangle,1)$, which is undefined at $1$ but replies $[2]=[1]$ at the integer representative $2$ of the same ray. Even definedness cannot descend independently of representatives to all input rays. A ray report discards original scale and cannot be fed directly to another native gate as its integer input. The abstract congruence does not supply that feedback execution.

## G.6.1.9 Complete prefix records recover the same actual word {#ou-integer-guard-records}

An endpoint retains total action; a complete record also retains the position of every update. Let $\mathcal A=\{L(a,b):a,b\in A_8\}$ be the actual alphabet. A letter's address is the ordered six signs $(p,q,r,p',q',r')$ of its two factors. For $W=(M_1,\ldots,M_n)\in\mathcal A^n$ in execution order, put $P_0=I,P_t=M_t\cdots M_1$, so $P_n=g_W$. Suppose either of the following **complete ordered finite records** is supplied:

$$
\begin{aligned}
\tau(W)&=(s,P_1s,\ldots,P_ns),\\
R(W)&=([s],[P_1s],\ldots,[P_ns]).
\end{aligned}
$$

Every position, repeated entry, and finite end boundary is retained; position $t$ reports original prefix index $t$. All entries come from the same actual-letter word and seed execution, rather than a set of distinct states or selected prefixes. Since the seed belongs to $D$, every one of the $64^n$ words is legal at every prefix, and these records contain neither zero nor rejection. Each ray entry may be supplied through any exact nonzero rational representative.

For the signed record, apply the row decoder to each entry to recover $P_t$, then compute in chronological order

$$
M_t=P_tP_{t-1}^{-1}.
$$

This is exactly letter $t$, because $P_t=M_tP_{t-1}$. The address inverse is constructive as well: list the eight specified $A_8$ factors, calculate all $8\cdot8$ matrices $L(a,b)$ exactly, and compare them with the recovered matrix. The actual-word promise gives existence of a match. The [common-sign kernel proof](#ou-integer-guard-groups) and positive scalar parts give uniqueness. Exactly one six-sign address is found, with no additional closed-form address formula needed.

For rays we must first show that the actual alphabet still embeds projectively. For $a=(1+w)/2\in A_8$, where $w=pi+qj+rk$, anticommutation gives $w^2=-3$, so

$$
a^2=(-1+w)/2,\qquad a^3=-1,\qquad
L(a,b)^3=L(-1,-1)=I.
$$

Thus the opposite lift of each actual letter $J$ satisfies $(-J)^3=-I$. Two actual letters with the same central sign class are equal or opposite; the latter case contradicts their cubes being $I$ rather than $-I$. The $64$ actual letters therefore give $64$ distinct projective classes. In a class promised to come from an actual letter, exactly one lift has cube $I$, and it is that actual letter.

Apply the seed-ray decoder to each entry of $R(W)$ to recover $\langle P_t\rangle$. Choose any representative matrix $H_t$ and take $H_0=I$. Compute $J_t=H_tH_{t-1}^{-1}$; then $J_t=\pm M_t$. If $J_t^3=I$, take $M_t=J_t$; if $J_t^3=-I$, take $M_t=-J_t$. This recovers the same unique actual letter independently of all representative signs. Use the finite address inverse above to find its six signs, then multiply in the original order to recover every **signed** $P_t$, the total operator, and the seed coordinate path. The cube rule applies only to consecutive quotients promised to represent actual letters. It cannot orient arbitrary prefix classes: $L(i,1)^2=-I$, and neither of its two lifts has cube $I$. An actual word with total $-I$ will also appear below.

Consequently projection from complete signed records to complete ray records is a bijection on these actual histories, and both recover the same literal word. The finite end boundary supplies $n$, positions supply order, and repetitions cannot be removed. Two words are literally equal if and only if their complete records have the same length and entries. If $U,V$ have lengths $n,m$, then $U$ is a literal prefix of $V$ if and only if $n\le m$ and its record equals the first $n+1$ entries of $V$'s record. The forward implication follows from common execution prefixes; the reverse follows by consecutive quotients and the unique address inverse at each position. Both signed and ray records satisfy these equivalences. Set $e_0=0$ and $e_t=\bigvee_{j=1}^t[\delta(M_j)\ne0]$ from the recovered letters. This gives every prefix domain mark and partial map $P_t|_{A_{e_t}}$, including $e_n=e_W$. Thus total-operator equality, partial-map equality, and ray-response equivalence can be computed too; each differs from literal word equality.

At $n=0$ the records are $(s),([s])$, the sole word is empty, its total is $I$, its mark is $0$, and it is a prefix of every word. At $n=1$ the initial and terminal entries already recover the unique actual letter, including for ray reports. For a separately chosen original integer input $ks$, with known signed $k\in\mathbb Z\setminus\{0\}$, every prefix is still legal and equals $kP_ts$. The ray record is unchanged, so the same word decoder applies; after recovery the known $k$ gives this execution's signed path. Rays alone do not determine unknown $k$ or its sign. At $k=0$ every record entry is the zero report, and no letters can be recovered for fixed $n\ge1$, although the finite boundary still gives the length. Zero is not a ray. The nonprimitive seed and the guard failure at $s/2$ retain their earlier roles; offline report normalization is not primitive reduction during execution. Arbitrary nonzero inputs have no such guarantee: both actual letters $C$ and $C^{-1}$ fix input $2$.

## G.6.1.10 Encoding complete records and querying interior positions {#ou-integer-guard-record-costs}

First fix a nonnegative integer $n$, with $n$, the seed, alphabet, frame, and decoder shared. No varying per-word endpoint or other side data is free. Each position admits $64$ independent actual letters, all words are legal at the seed, and the preceding section gives an injective inverse for either complete record. Both record sets therefore have **exactly** $64^n=2^{6n}$ members. The finite number of possible isolated endpoints does not restrict this count of ordered histories.

A lossless binary code assigning every complete record a string of one common length $b$, and decoding it back to that record, must be injective. Hence $2^b\ge64^n$, or $b\ge6n$. Encode the six signs of each recovered letter address by minus $=0$, plus $=1$, and concatenate in order. This uses exactly $6n$ bits. Decoding each six-bit block gives an actual letter; evaluating all prefixes from the seed recovers the signed or ray record and attains the bound. At $n=0$ there is one record and the empty string attains zero bits. The comparison concerns common-length codes at the same fixed $n$.

Now change the information model: $n$ **and** the signed endpoint $P_ns$ or terminal ray $[P_ns]$ are supplied. Each extra call selects exactly one $k\in\{1,\ldots,n-1\}$ and returns that signed or ray prefix from the same retained history. A deterministic procedure may use earlier replies to choose its next index, stopping decision, and answer. It must terminate and output the literal word correctly for all $64^n$ words. Repeated calls count, while computation is uncharged. The sharp worst-case extra number of calls is

$$
\min_{\mathcal D}\ \max_{W\in\mathcal A^n}
\operatorname{calls}_{\mathcal D}(W)=\max(n-1,0).
$$

For the upper bound at $n\ge2$, query all $n-1$ interior positions, combine them with the initial and supplied terminal reports, and decode the complete record. At $n=0$ output the empty word. At $n=1$ the supplied terminal identifies the unique actual letter. Neither small case needs an extra call.

For the lower bound, use fixed alternatives affecting one index each, with a distinction that survives projection to rays. Both $C=L(u,u)$ and $C^{-1}=L(\bar u,\bar u)$ are actual equal-grade letters. We have $C^3=I$ and $C\ne C^{-1}$ because $C$ cycles the three imaginary basis vectors. They are not opposites either, since both take value $1$ at $1$, so their projective classes differ. For fixed $n\ge2$, choose the baseline word with $C$ at odd positions and $C^{-1}$ at even positions. For each interior $k$, fix an alternative $W^{(k)}$ that swaps only letters $k,k+1$. The two letters are inverses, so either chronological pair product is $I$. Prefix matrices before $k$ and from $k+1$ onward therefore agree, including the signed terminal; only prefix $k$ changes. The baseline prefixes are $C$ at odd indices and $I$ at even indices, while the changed prefix at $k$ is $C^2$. The three seed values

$$
\begin{aligned}
s&=(2,4,8,16),\\
Cs&=(2,16,4,8),\\
C^2s&=(2,8,16,4).
\end{aligned}
$$

have pairwise distinct rays: equal norm forces proportionality by $\pm1$, their positive first coordinates exclude minus, and the remaining coordinates exclude equality. Thus the full indexed reply functions of the baseline and $W^{(k)}$ differ at exactly $k$. All words are legal on all of $X$, and the alternatives are fixed independently of the query algorithm.

Take any deterministic terminating procedure correct on every word and run it on the baseline. If it stops with some $k$ unqueried, compare its run on the fixed $W^{(k)}$. Initial $n$ and terminal reports agree. Identical earlier queries and replies force the same next query or stopping decision and answer. Every index visited in the baseline run avoids $k$, so replies stay identical throughout both runs. Their final answers coincide but cannot equal two different literal words, a contradiction. The procedure must therefore visit every interior index on the baseline; repetitions cannot reduce the call count. Combining the bounds proves the optimum. At $n=2$, the explicit pair $(C,C^{-1})$ and $(C^{-1},C)$ has common terminal $s$ but different first-prefix rays, requiring exactly one call. At $n=0,1$ exactly zero calls suffice.

The coding model supplies no free varying terminal, whereas the query model explicitly supplies it; the models cannot be interchanged. Their optima concern common-length binary strings and deterministic worst-case calls, respectively. They assert no per-word, per-terminal-fiber, randomized, average, variable-length, self-delimiting, entropy, noise, physical-memory, arithmetic-operation, or physical-access-time optimum, and assign no optimum to batching, failure-index, or timing side channels. Availability of indexed reports is a model condition; no production, storage, or readout apparatus is constructed.

## G.6.1.11 Endpoint fibers and the history that remains {#ou-integer-guard-history}

Set $\pi(W)=(g_W,e_W)$ and $\rho(W)=(\langle g_W\rangle,e_W)$. The former exactly classifies all signed endpoint/undefined replies; the latter exactly classifies all ray/zero/undefined replies. With common side inputs fixed, the complete transcript of any deterministic procedure choosing its next integer input, stop, and answer from earlier endpoint replies factors through $\pi$ or $\rho$, respectively. Equal invariants give the same first input and reply; induction gives every later decision, including repeated queries. Even all integer-input replies cannot split a fiber. A target is recoverable as a function of these replies if and only if it is constant on every corresponding fiber. Necessity follows from identical replies; sufficiency recovers the invariant using $(s,1)$ and takes the fiber's common target value. This is an information criterion, without a computation-cost bound for an arbitrary target.

If length $n$ is additionally supplied, the invariants become $(\pi,n)$ or $(\rho,n)$; varying $n$ is not information supplied by endpoints themselves. Every fixed $n\ge2$ still admits history ambiguity: append the same $n-2$ actual letters to $(C,C^{-1})$ and $(C^{-1},C)$. Their total operators and marks agree, but their first-prefix rays differ. The sole empty word at $n=0$ and actual-letter injection at $n=1$ are precisely the exceptions.

Domain and length require separate witnesses. The empty word and $G^3$ have the same signed total $I$, but give $\mathrm{id}_X,\mathrm{id}_D$, distinguished at $1$. The empty word and $C^3$ instead give $\mathrm{id}_X$ at every original integer input, with lengths $0,3$. The latter has the legal path $i\to j\to k\to i$ and the seed path $s\to Cs\to C^2s\to s$ listed above. Prepending any number of $C^3$ loops to any word preserves total operator and mark, adding three steps each time. Endpoint replies therefore do not supply a finite history's end boundary.

There is also a pair of actual three-step words with opposite signed totals. Reuse $v=(1+i-j-k)/2$, and put

$$
\begin{aligned}
a_*&=vu=(1+i-j+k)/2,\\
b_*&=a_*^{-1}=(1-i+j-k)/2,\\
D_2&=L(u,v),\qquad D_3=L(u,b_*).
\end{aligned}
$$

Direct multiplication has scalar numerator $2$ and imaginary numerator $(2,-2,2)$, giving the displayed $vu$. The imaginary sign triples of $u,v,b_*$ are $(+++),(+--),(-+-)$, each with positive product. All belong to $A_8$ and have grade $1$, while $a_*$ has grade $-1$. Thus $C,D_2,D_3$ are actual letters with $\delta=0$ and six-sign addresses $(+++;+++),(+++;+--),(+++;-+-)$, respectively. The chronological words

$$
W_+=(C,C,C),\qquad W_-=(C,D_2,D_3)
$$

both have length $3$, mark $0$, and every prefix legal on all $X$ under the original guards. Their total factor pairs, in the original chronological order, give

$$
\begin{aligned}
g_{W_+}&=L(u^3,u^3)=L(-1,-1)=I,\\
g_{W_-}&=D_3D_2C=L(u^3,b_*vu)=L(-1,1)=-I,
\end{aligned}
$$

because $b_*vu=b_*a_*=1$, without commuting right factors. One can also check directly on arbitrary coordinates $(a,b,c,d)$ that

$$
\begin{aligned}
C(a,b,c,d)&=(a,d,b,c),\\
D_2(a,b,c,d)&=(-c,b,-d,a),\\
D_3(a,b,c,d)&=(-d,a,c,-b).
\end{aligned}
$$

The legal seed paths are therefore

$$
\begin{aligned}
W_+:\quad &(2,4,8,16)\to(2,16,4,8)\\
&\to(2,8,16,4)\to(2,4,8,16),\\
W_-:\quad &(2,4,8,16)\to(2,16,4,8)\\
&\to(-4,16,-8,2)\to(-2,-4,-8,-16).
\end{aligned}
$$

Every point has norm $340$. The second-prefix first-coordinate magnitudes are $2,4$, so these vectors are neither equal nor opposite, and their rays differ. Nevertheless every original nonzero integer input $x$ gives endpoint replies $[x],[-x]=[x]$; zero gives $\mathsf z$ for both, and no input is undefined. Thus their all-input ray/zero/undefined replies and lengths agree while their signed totals differ. Complete ray-record recovery of the sign is consistent with this: consecutive quotients carry the actual-letter promise, and the second prefix explicitly supplies information absent from $\rho$ and the length.

A complete record supplies every update position, all prefix values, and the end boundary. The indexed model supplies $n$, the endpoint, and interior reports from the same retained history. No producer for these data is invented, and they are not recovered from endpoints. Any separately specified clock target that varies within an endpoint fiber, such as update count, cannot be recovered from that endpoint channel. Physical timing still needs dynamics and a readout specification; this is no impossibility theorem for arbitrary observers.

Zero always belongs to $D$, and every finite word is legal there with only zero replies. Zero has no ray and does not identify different global partial maps. The empty word has vacuous guards and domain $X$. Negative coordinates, zero coordinates, repeated magnitudes, nonprimitive inputs, and negative nonzero integer multiples obey the uniform guard and scale classification above. All arguments hold directly at every finite length, without a limit. Exact reports, the finite alphabet/group, a common frame and metric, and the same-word history promise are hypotheses of the recovery results; they give no arbitrary-seed, arbitrary rational $\mathrm{SO}(4)$, noise, or unknown-frame guarantee.

The unit-norm $L$ operators preserve $N(gx-gy)=N(x-y)$ exactly and are Euclidean isometries. The losses concern domain, sign, or history information in observations and do not imply universal error amplification by linear operations. This finite argument does not use the Riemann hypothesis or certify its proof. It gives exact native-word semantics and conditional observation bounds, without resolving unrestricted $K$, support, word-length, or termination problems. Full unification and a physical clock construction still require their respective arguments.
