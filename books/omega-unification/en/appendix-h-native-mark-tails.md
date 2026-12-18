# Tail Probabilities for Absolute Zero Ordinates on the Global Raw Clock

Can we tell sampling by instruction count from sampling by elapsed time if we see only the zero mark? Yes. It suffices to ask whether the absolute ordinate reaches a given threshold. At every sufficiently high threshold, sampling by time gives a strictly smaller probability of a yes. We can detect this difference even when the source of the gate is hidden.

Can we recover the law at instruction epochs if we observe both the signed zero occurrence and the **full duration** of the current instruction? Longer instructions are more likely to be seen. Weighting by reciprocal duration and normalizing [recovers the entire epoch mark law](#ou-mark-duration-recovery) exactly from the stationary law of this pair. For any bounded complex function $f$ of the mark chosen in advance, the same rule estimates its epoch mean from $N\ge1$ independent draws from the same stationary suspension with [mean squared error](#ou-mark-duration-risk) at most $45(\log 2)\|f\|_\infty^2/N$.

What if we see only the smallest multiple of $\epsilon$ at least as large as the full duration, together with the mark? Use the reciprocal of the reported duration. For $0<\epsilon\le\log 2$, the [corrected population law](#ou-mark-rounded-recovery) is within $45\epsilon/(4+45\epsilon)$ of the epoch law in total variation. Even though instructions can be arbitrarily short, the coefficient of $1/N$ in the [mean squared error bound](#ou-mark-rounded-risk) stays the same. The additional term tends to zero quadratically in the bin width.

## A tail inequality for the zero mark {#ou-mark-tail-law}

**Model and result.** We use the `MODEL` of [gates with halved factors](appendix-a-native-factor-halving.md#ou-factor-half-operators) and [one global raw clock](appendix-a-native-factor-halving.md#ou-factor-half-suspension). The proof is a manual argument within this model, `ARGUED`.

On the signed rational unit sphere $Q=S^3\cap\mathbb Q^4$ use all 64 ordered addresses $a=(\alpha,\beta)$. Each coordinate of the two imaginary triples takes the values $\pm1$ independently. We count addresses separately even when successors coincide. Quaternion multiplication and extraction of the scalar part give

$$
\begin{aligned}
M_aq&=(3+\alpha)q(3-\beta)/12,\\
s=s_a(q)&=q\cdot M_aq=(9+\alpha\cdot(q\beta\bar q))/12.
\end{aligned}
$$

Fix one pointwise finite, strictly positive Borel weight $w:(0,1)\to(0,\infty)$ for every address, state and mark. Only inside the strict guard $0<s<1$ do we set $b_z(q,a)=w(s)s^z$ and assign duration $\tau=-\log s$. Elsewhere set $b_z=0$ without evaluating $w$. Use the [original row sum and kernel](appendix-a-native-factor-halving.md#ou-factor-half-degree) $D_z(q)=\sum_a b_z(q,a)$ and $K_z(q,a)=b_z(q,a)/D_z(q)$. Since $1/2\le s\le1$, only fixed slots are forbidden. For each $\beta$ at most one $\alpha$ fixes the state, so the row sums are positive and finite at every finite $z\ge0$.

Both $q\beta\bar q$ and $\alpha$ have length $\sqrt3$. The endpoints $s=1/2$ and $s=1$ occur precisely when these vectors point in opposite directions and in the same direction, respectively. The two factors $3+\alpha,3-\beta$ each have squared norm 12, so $M_a$ preserves unit norm and $s=1$ means exactly $M_aq=q$.

Let $H$ be the [24 Hurwitz units](#ou-mark-tail-count) and $G$ the group of maps $q\mapsto lq\bar b$ with $l,b\in H$. For a map fixing every point, fixing $1$ gives $l=b$ and commuting with $i,j,k$ forces $l=\pm1$. Thus only simultaneous sign reversal leaves the action unchanged, giving $24^2/2=288$ distinct maps. We still count $q$ and $-q$ separately. Write $h(Gq)$ for the least positive common coordinate denominator attained on that orbit. Take the [per-point height law](appendix-a-native-factor-halving.md#ou-factor-half-degree) $\mu(q)=h(Gq)^{-6}/Z$, where $Z=\sum_{q\in Q}h(Gq)^{-6}\in(0,\infty)$.

The [full zero preparation](appendix-a-native-factor-halving.md#ou-factor-half-product) uses the zeros $1/2+i\gamma_\ell$ supplied by classical RH [@thm-ou-ch03-imported-rh], retaining both signs and every occurrence up to analytic multiplicity. For any real center $u_0$ and width $a_0>0$ take $p_\ell$ proportional to $a_0/(a_0^2+(u_0-\gamma_\ell)^2)$. We also allow the prescribed mixtures of separately normalized laws. The cited section proves normalization and unbounded support by a right-closed count with multiplicities and a dyadic sum over both signs. Each probability is positive and $0<|\gamma_\ell|<\infty$. Draw $\ell$ once and keep it for the entire path. Fix $0<\kappa<\infty$ and use $K_{z_\ell}$ at every step, where $z_\ell=\kappa|\gamma_\ell|$.

Let $\Pi(q,\ell)\ge0$ be any stationary joint law at instruction epochs with marginals $\mu,p$. Each edge displays its signed source throughout $[0,\tau)$. Normalize by duration once across all paths and let $\rho_{\rm mark}$ be the resulting mark law. There exists a finite threshold $y_0>0$ such that for every finite $y\ge y_0$,

$$
\begin{aligned}
E_y&=\{\ell:z_\ell\ge y\},\\
\rho_{\rm mark}(E_y)&<p(E_y).
\end{aligned}
$$

The threshold may depend on $w$. In absolute ordinates the threshold is $y_0/\kappa$. The inequality compares the total mass of the tail. It makes no claim of a decrease at every individual occurrence in it. The two marginals are [jointly attainable at epochs](appendix-a-native-factor-halving.md#ou-factor-half-margins), and we allow every joint law meeting the hypotheses. We impose no requirement that the source law in ordinary time remain $\mu$.

**Proof idea.** Within a communicating class, increasing the tilt favors shorter edges. But different marks may fall in entirely different classes. We first compare the mean duration on the part of the tail assigned to each class with the mean for that class as a whole. The height law at the two endpoints then forces a gap between the class mean and the global mean in all but finitely many classes. Only in those remaining classes do we need to increase the tilt class by class.

## Comparing the actual tail within each class {#ou-mark-tail-mixtures}

All epoch probabilities and expectations below include the address drawn from the kernel, giving law $\Pi(q,\ell)K_{z_\ell}(q,a)$. The [proof for the two suspension normalizations](appendix-a-native-factor-halving.md#ou-factor-half-suspension) gives nonexplosion in both directions. Integrating over age on each edge gives

$$
\begin{aligned}
t_\ell(q)&=\sum_{a:\,0<s_a(q)<1}K_{z_\ell}(q,a)\tau(q,a),\\
T&=\sum_{q,\ell}\Pi(q,\ell)t_\ell(q)=\mathbb E\tau,\\
\rho(q,\ell)&=\Pi(q,\ell)t_\ell(q)/T.
\end{aligned}
$$

Every legal duration is positive, with maximum $\log2$ only at $s=1/2$. Since $\mu(1)>0$ and the addresses of overlap $5/6$ at $1$ have positive probability at every mark, $0<T<\log2$. To compare means, measure the shortfall from the maximum duration. Put

$$
\begin{aligned}
X&=2s-1,\qquad 0\le X<1,\\
\Delta&=\log2-\tau=\log(1+X),\\
B&=\mathbb E\Delta=\log2-T.
\end{aligned}
$$

Every finite threshold has $p(E_y)>0$. Summing the formula for $\rho$ gives

$$
\frac{\rho_{\rm mark}(E_y)}{p(E_y)}
=\frac{\log2-\mathbb E(\Delta\mid E_y)}{T}.
$$

Thus it suffices to show that the mean shortfall in the tail strictly exceeds $B$. We will place one number, $1/20$, strictly between them.

### The edge law, including zero cells {#ou-mark-tail-edges}

By [legal reachability](appendix-a-native-factor-halving.md#ou-factor-half-words), the orbits of the half-step group $\Gamma=\langle M_a\rangle$ are exactly the closed communicating classes. Persistence lets us apply the [total-degree criterion](appendix-a-native-factor-halving.md#ou-factor-half-degree) separately at each mark. Since $\mu$ is positive at every point, each class has positive mass at some mark. Thus every class has finite $S_C(0)$, where $S_C(z)=\sum_{q\in C}D_z(q)$. The bounds $2^{-z}D_0\le D_z\le D_0$ allow normalization at every finite $z\ge0$.

Put $u_{C\ell}=\sum_{q\in C}\Pi(q,\ell)$. The [classification of conditional laws](appendix-a-native-factor-halving.md#ou-factor-half-product) gives

$$
\begin{aligned}
\sum_\ell u_{C\ell}&=\mu(C),\\
\sum_C u_{C\ell}&=p_\ell,\\
\Pi(q,\ell)&=u_{C\ell}\frac{D_{z_\ell}(q)}{S_C(z_\ell)}
\qquad(q\in C).
\end{aligned}
$$

We still require $\sum_\ell\Pi(q,\ell)=\mu(q)$ pointwise. When $u_{C\ell}=0$ all the corresponding point masses vanish. We condition on the cell only when $u_{C\ell}>0$. Multiplying by $K_{z_\ell}$ cancels the row sum, giving the following addressed edge law at $z=z_\ell$.

$$
\begin{aligned}
P_{C,z}(q,a)&=b_z(q,a)/S_C(z)\qquad(q\in C),\\
g_C(z)&=\mathbb E_{P_{C,z}}\Delta .
\end{aligned}
$$

For $z'>z$ the common weight $w$ lets us multiply this edge law by $s^{z'-z}$ and renormalize. Hence

$$
g_C(z')-g_C(z)
=\frac{\operatorname{Cov}_{P_{C,z}}(\Delta,s^{z'-z})}
{\mathbb E_{P_{C,z}}s^{z'-z}}\ge0.
$$

The denominator is positive. On two independent samples, take the difference of the values of each function and multiply the two differences. The expectation is twice the covariance. Both functions are bounded and strictly increasing in $s$, so the covariance is positive if there are two distinct legal overlaps and zero if there is only one.

### Allowing the class weights to vary {#ou-mark-tail-weights}

Write $B_C=\sum_\ell u_{C\ell}g_C(z_\ell)/\mu(C)$ for the epoch mean shortfall conditional on the class. Put $U_C(y)=\sum_{\ell\in E_y}u_{C\ell}$. Comparing the tail within this class to the entire class gives

$$
\begin{aligned}
&\mu(C)\left(\sum_{\ell\in E_y}u_{C\ell}g_C(z_\ell)-U_C(y)B_C\right)\\
&\quad=\sum_{\ell\in E_y,\ j\notin E_y}
u_{C\ell}u_{Cj}\big(g_C(z_\ell)-g_C(z_j)\big)\ge0.
\end{aligned}
$$

On expanding the left side, the terms with both indices in the tail cancel in pairs. The sum of absolute values of the weighted differences is at most $\mu(C)^2\log2$, and the remaining pairs have $z_\ell\ge y>z_j$. We include all occurrences tied at the threshold. Equality holds if the tail or its complement has zero mass in the class. If both have positive mass and there is more than one overlap, the inequality is strict. The comparison allows the class weights to vary with the mark throughout.

## A strict gap forced by the height law {#ou-mark-tail-gap}

We use three arithmetic facts, proved below.

- The [height count](#ou-mark-tail-count) gives $24h^2\prod_{p\mid h}(1+1/p)$ signed points at each odd height $h$, with the product over prime divisors. Only odd heights occur. For any event invariant under left multiplication by $H$, the uniform average over primitive integral numerators in $q=x/h$, $|x|^2=h^2$, gives its proportion in the whole layer.
- The [classification of communicating classes](#ou-mark-tail-classes) gives exactly one class $C_D$ for each positive integer $D$ coprime to six. It comprises all the points at heights $D3^n$, $n=0,1,\ldots$. We call the layer of height $D$ the bottom layer.
- The [distribution of directions on four squares](#ou-mark-tail-directions) shows that as $D$ tends to infinity through integers coprime to six, the directions $x/D$ of primitive integral numerators in the bottom layer become uniform on the round sphere, even within each residue $x\bmod3$ of norm one modulo three.

### Why the global mean duration is close to the maximum {#ou-mark-tail-overall}

The height-one layer is exactly $H$. If both ends of an edge are in $H$, the overlap is the real part of a Hurwitz unit. The only legal value is $1/2$, with zero shortfall. Thus $\Delta>0$ requires at least one endpoint outside $H$. Both endpoints have epoch law $\mu$ by stationarity, so

$$
B\le 2(\log2)\mu(Q\setminus H).
$$

Multiply the point count by the mass per point and compare the other layers with the height-one layer to obtain

$$
\begin{aligned}
\frac{\mu(Q\setminus H)}{\mu(H)}
&=\sum_{\substack{h\ge3\\2\nmid h}} h^{-4}
       \prod_{p\mid h}(1+1/p)\\
&\le\left(\sum_{\substack{k\ge1\\2\nmid k}} k^{-4}\right)
    \left(\sum_{\substack{d\ge1\\2\nmid d}} d^{-5}\right)-1.
\end{aligned}
$$

Expand the product into a sum of reciprocals of squarefree divisors, allow all divisors and write $h=kd$ to get the upper bound. For $j=4,5$ the sum over odd integers at exponent $j$ is at most

$$
1+3^{-j}+\tfrac12\int_3^\infty t^{-j}\,dt,
$$

Indeed, from five onward each term is bounded by the average over the preceding interval of length two. The two bounds are $55/54,1955/1944$. Their product minus one is $2549/104976<1/40$. Thus $\mu(Q\setminus H)<1/40$ and $B<1/20$.

### How the bottom layer limits long instructions {#ou-mark-tail-bottom}

Let $\Pr_D$ denote the epoch probability conditional on $C_D$, still including the sampled address. Since no edge crosses between classes, conditioning on the source being in this class is equivalent to conditioning on the destination being there. By stationarity the law of either endpoint is $\mu|_{C_D}/\mu(C_D)$. This requires no Markov property after hiding the mark.

The height count gives the ratio of the total mass above the bottom layer to its mass as

$$
(1+1/3)\sum_{n\ge1}3^{-4n}=\frac1{60}.
$$

Thus each endpoint lies outside the bottom layer with probability $1/61$. If both are in the bottom layer, their coordinate denominators are prime to three. The same holds for the reduced denominator of their inner product $s$. Long instructions require small $X=2s-1$. Combining these two requirements limits the choice of address.

For $0\le t\le1/8$ let $F_D(t)$ be the fraction of bottom-layer sources admitting some address for which the denominator of $s$ is prime to three and $X\le t$. Left multiplication by $H$ merely permutes the choices of $\alpha$ in the overlap formula by even sign flips and cyclic permutations. The event is therefore invariant under this action, and we can use primitive integral numerators in $q=x/D$. Since $N(x)=D^2$ is prime to three, the [level-zero calculation at three](appendix-a-native-factor-halving.md#ou-factor-half-height) makes the denominator condition equivalent to

$$
\alpha\cdot(x\beta\bar x)\equiv0\pmod3.
$$

Fix $x\bmod3$. Invertibility of $x$ modulo three makes $x\beta\bar x$ a nonzero imaginary vector there. Its squared length $3D^4$ is divisible by three, so all three coordinates are nonzero modulo three. For each $\beta$ only the two choices of $\alpha$ matching this vector up to overall sign modulo three qualify. Among these 16 addresses, $(\alpha,\beta)$ and $(-\alpha,-\beta)$ give the same overlap. Thus at most eight projections enter the union bound. The transition kernel still counts all 64 addresses.

For uniform $q$ on the round $S^3$, the vector $q\beta\bar q$ is uniform on the two-sphere of radius $\sqrt3$. Indeed, left unit multiplication preserves round measure, and [axis-angle conjugations](appendix-a-native-factor-halving.md#ou-factor-half-midpoints) give every rotation in three dimensions. The polar angle $\theta$ from the direction of $\alpha$ has distribution proportional to $\sin\theta\,d\theta$, so

$$
X=\frac{3+\alpha\cdot(q\beta\bar q)}6
  =\frac{1+\cos\theta}{2}
$$

is uniform on $[0,1]$. The boundary $X=t$ is null, including at $t=0$. In each residue, apply convergence of directions and the union bound to at most eight events. A weighted average over the finitely many residues then gives $\limsup_D F_D(t)\le8t$. We need no independence between projections. Here and below $D$ tends to infinity through integers coprime to six.

Conditional on membership in the bottom layer, the source is uniform there. Allowing for the two exceptional endpoint events gives

$$
\begin{aligned}
\Pr_D\{X\le t\}&\le 2/61+(60/61)F_D(t),\\
\liminf_D\Pr_D\{X>t\}&\ge b-8t,\qquad b=59/61 .
\end{aligned}
$$

The second line uses one as a larger coefficient of $F_D(t)$. Write $\log(1+X)=\int_0^1\mathbf1_{\{t<X\}}\,dt/(1+t)$. Apply Tonelli, then Fatou's lemma on the fixed interval $[0,b/8]$ with $1/(1+t)\ge8/9$, to obtain

$$
\begin{aligned}
\liminf_D B_{C_D}
&\ge \frac89\int_0^{b/8}(b-8t)\,dt\\
&=\frac{b^2}{18}>\frac1{20}.
\end{aligned}
$$

The last comparison is $20\cdot59^2=69620>66978=18\cdot61^2$. Only the endpoint laws entered this bound. Indeed we may replace $\Pr_D\{X>t\}$ by the lower bound $\max(0,b-F_D(t))$ before integration to obtain the same estimate independently of the edge flow. Thus $B_{C_D}>1/20$ for all sufficiently large $D$, with the lower cutoff on $D$ independent of the particular coupling.

### One finite threshold for the remaining classes {#ou-mark-tail-cutoff}

In each remaining class $C$ choose a source and a legal address with overlap $s_0\ge3/4$. In fact, for any source and $\beta$, match $\alpha$ to the signs of the components of $q\beta\bar q$, using either sign at zero. The dot product is positive and at most three. At equality the vectors coincide, and flipping one sign gives dot product one. This gives $3/4\le s_0<1$.

Keep just that slot in the normalizing denominator to obtain

$$
P_{C,z}\{s\le2/3\}
\le\frac{S_C(0)}{w(s_0)}
      \left(\frac{2/3}{s_0}\right)^z
\longrightarrow0.
$$

The prefactor is finite and the base is at most $8/9$. On the complement, $\Delta>\log(4/3)>1/20$, the last comparison following by integration of $1/(1+t)$ on $[0,1/3]$. Thus $g_C(z)$ eventually exceeds $1/20$. Taking the maximum of the thresholds needed for just these finitely many classes gives one finite $y_0>0$. We compare only finite tilts, and the prefactor depends on $w$.

Now fix any finite $y\ge y_0$. For sufficiently large $D$, use the [within-class tail comparison](#ou-mark-tail-mixtures) and $B_{C_D}>1/20$. For the remaining classes use the termwise bound just proved. In every class,

$$
\sum_{\ell\in E_y}u_{C\ell}g_C(z_\ell)\ge U_C(y)/20,
$$

with strict inequality when $U_C(y)>0$. The terms are nonnegative and the left side is bounded by $U_C(y)\log2$. The countably many $U_C(y)$ sum to $p(E_y)>0$, so at least one is positive. Summation preserves strictness, and division by the tail probability gives

$$
\mathbb E(\Delta\mid E_y)>1/20>B .
$$

Substitution in the [probability ratio](#ou-mark-tail-mixtures) gives the strict inequality in the stated direction. It remains to prove the arithmetic facts. We count points first, then use one estimate for four squares at a fixed modulus in two ways. Modulo $D^2$ it supplies the multipliers needed for the class argument. Modulo three it gives the distribution of directions in the bottom layer.

## Counting signed points at each height {#ou-mark-tail-count}

By [removal of the factor two](appendix-a-native-factor-halving.md#ou-factor-half-height), the height is the odd part of the least positive denominator. To include both integral and half-integral numerators, use the Hurwitz order

$$
\mathcal O=\mathbb Z^4\cup(\mathbb Z+\tfrac12)^4.
$$

The norm $N(A)=A\bar A$ takes integer values, since in the half-integral case four odd squares sum to a multiple of four. Conjugation preserves the order. The coordinate units and $\eta=(1+i+j+k)/2$ generate its additive group. Since $\eta^2=\eta-1$ and multiplication by a coordinate unit on either side permutes coordinates with signs, the order is closed under multiplication. Its units are exactly the norm-one elements $H$.

### Left ideals and matrices at odd moduli {#ou-mark-tail-ideals}

Every nonzero left ideal has the form $\mathcal O A$. Take a nonzero $A$ of least norm in the ideal. For any $Y$ in it, approximate $YA^{-1}$ by a point $B$ of $\mathcal O$ at distance strictly less than one. Rounding each coordinate to the nearest integer gives distance at most one. Equality occurs only if all four coordinates are half-integers, in which case take the point itself. Thus $Y-BA$ lies in the ideal and has norm less than $N(A)$, so it vanishes. Right multiplication by $A$ scales lengths by $\sqrt{N(A)}$ in dimension four. Comparing lattice covolumes gives index $[\mathcal O:\mathcal O A]=N(A)^2$.

For any odd $m>1$ we have a ring isomorphism

$$
\mathcal O/m\mathcal O\simeq M_2(\mathbb Z/m\mathbb Z).
$$

First solve $u^2+v^2\equiv-1\pmod m$. Modulo each prime divisor $p$, the squares and minus one minus the squares each form a set of size $(p+1)/2$, so they intersect. Some coordinate of the solution is nonzero. Given a solution modulo $p^j$, adding $p^j t$ to this coordinate $c$ changes the sum of squares by $2cp^j t$ modulo $p^{j+1}$. Since $2c$ is a unit modulo $p$, we can choose $t$ to lift one digit at a time. Combine the solutions by the Chinese remainder theorem.

As two is invertible, the four coordinate units give a basis modulo $m$. Send $1$ to the identity matrix and take

$$
\begin{aligned}
i&\longmapsto\begin{pmatrix}0&1\\-1&0\end{pmatrix},\\
j&\longmapsto\begin{pmatrix}u&v\\v&-u\end{pmatrix}.
\end{aligned}
$$

Both matrices square to $-I$ and they anticommute. Together with $I$ and their product they span the matrix ring. Indeed, the two symmetric traceless directions $(u,v),(v,-u)$ have determinant one, and two is invertible. The trace equals twice the scalar coordinate, so conjugation corresponds to the adjugate and norm to determinant.

### From row lines to point counts {#ou-mark-tail-lines}

In the following counts $p$ denotes a prime. The points of odd height $h$ are exactly the $A/h$ with

$$
\begin{aligned}
&A\in\mathcal O,\qquad N(A)=h^2,\\
&A\notin p\mathcal O\quad(p\mid h).
\end{aligned}
$$

Indeed, the least denominator can only be $h$ or $2h$. In the latter case the four coordinates of the primitive numerator are odd, so $hq\in\mathcal O$ in either case. Since two is a unit at each odd prime, a factor $p\mid h$ can be canceled exactly when $hq\in p\mathcal O$. This also proves the converse.

Suppose $h>1$. Represent such an $A$ by a matrix modulo $h^2$. At each $p^e\Vert h^2$ the matrix has a unit pivot and determinant zero. Use the pivot row to eliminate the corresponding entry of the other row. The remaining entry vanishes by the determinant condition. Thus the two rows span a line, a free rank-one direct summand generated by a row with a unit coordinate. The local lines combine by the Chinese remainder theorem.

Since $\bar A A=h^2$, the left ideal $\mathcal O A$ contains $h^2\mathcal O$. Its image modulo $h^2$ consists of all matrices with both rows on that line, since left multiplication takes independent linear combinations of the rows. Conversely, for a given line of this kind the preimage of those matrices is a left ideal. Each row has $h^2$ choices out of $h^4$, giving index $h^4$. Its generator must have norm $h^2$ and be indivisible by each $p\mid h$, since otherwise all matrices of the ideal would vanish modulo that prime. Its row line is the one prescribed.

Generators of the same left ideal are left multiples of each other with equal norms, so they differ precisely by a left unit. Modulo $p^e$ there are $p^{2e}-p^{2e-2}$ rows with a unit coordinate. Those generating the same line are the $p^e-p^{e-1}$ distinct unit multiples of any one of them. The total number of lines is therefore

$$
\prod_{p^e\Vert h^2}
\frac{p^{2e}-p^{2e-2}}{p^e-p^{e-1}}
=h^2\prod_{p\mid h}(1+1/p).
$$

Left multiplication by $H$ gives 24 distinct points for each nonzero generator. At $h=1$ we have the 24 units directly, consistent with the empty product.

Each left-unit orbit has an integral numerator representative, since removing the factor two used only left multiplication. An integral numerator of odd square norm has exactly one odd coordinate by reduction modulo four. The eight axial units preserve integrality, while the sixteen half-integral units give a nonintegral half-integer in every coordinate. Thus each orbit has **exactly eight** integral numerators. Any left-invariant event has the same proportion in this third of the representatives as in the whole layer. We still count all states individually. In particular the total number of primitive integral vectors is

$$
N_h^*=8h^2\prod_{p\mid h}(1+1/p)\ge8h^2 .
$$

This lower bound is independent of the classification of communicating classes.

## The part of the height coprime to six identifies the class {#ou-mark-tail-classes}

Write $\mathcal O_3=\mathcal O[1/3]$ and $\mathcal U=\{U\in\mathcal O_3:N(U)=1\}$. We first show that $\Gamma$ allows independent left and right multiplication by arbitrary elements of $\mathcal U$. Put

$$
\begin{aligned}
F_\alpha&=(3+\alpha)/2,\\
N(F_\alpha)&=3,\\
v_\alpha&=F_\alpha/\sqrt3 .
\end{aligned}
$$

By the [even-word decomposition of the half-step group](appendix-a-native-factor-halving.md#ou-factor-half-words), squares give the original gates, so we can multiply by $H$ on either side alone. Padding the other side with inverse pairs realizes any even word in the $v_\alpha$ on one side. The action conjugates the right factor, which amounts to inversion in the norm-one group.

Modulo three, $F_\alpha$ gives a nonzero two-by-two matrix of trace and determinant zero. It has rank one and square zero, so its kernel equals its image. Two such matrices with the same row line have the same kernel and hence the same image. They map the same one-dimensional quotient to the same line, so they are proportional. The only nonzero scalars modulo three are $\pm1$. The sign triples up to simultaneous sign reversal therefore give four distinct row lines, exhausting all four.

The left ideal $\mathcal O F_\alpha$ contains $3\mathcal O$ and reduces to all matrices with both rows in the associated line. Every element of norm divisible by three has rank at most one upon reduction, so we can take out some $F_\alpha$ as a right factor. This also works for the zero matrix. Each division divides the norm by three. For $A/3^n\in\mathcal U$ with $A\in\mathcal O$ we have $N(A)=3^{2n}$. After extracting $2n$ factors only a Hurwitz unit remains. Thus $A/3^n$ is a unit times an even word in the $v_\alpha$, proving availability on both sides.

### From row lines modulo a square to exact rational points {#ou-mark-tail-lifting}

The [height decomposition](appendix-a-native-factor-halving.md#ou-factor-half-height) shows that the part $D$ coprime to six in $h(Gq)=D3^n$ is constant on each $\Gamma$-orbit. Conversely take $q,q'$ with the same $D$ and set

$$
\begin{aligned}
A&=Dq,\\
A'&=Dq',\\
N(A)&=N(A')=D^2 .
\end{aligned}
$$

Both belong to $\mathcal O_3$, and the exact height makes both nonzero modulo every $p\mid D$. For $D>1$ fix $m=D^2$. Three is invertible modulo $m$, so the matrix representation still applies, and the rows of each of $A,A'$ span a line.

**Lifting multipliers.** For any fixed $m>1$ coprime to six, $\mathcal U$ maps onto $\mathrm{SL}_2(\mathbb Z/m\mathbb Z)$ by reduction. Indeed, write the prescribed matrix as a quaternion $r$ of norm one modulo $m$. Periodicity of three in the finite unit group gives arbitrarily large $R=3^n\equiv1\pmod m$. By the [fixed-modulus count](#ou-mark-tail-directions) in the next section, for every sufficiently large such $R$ there is a primitive integral vector $x\equiv r\pmod m$ with $N(x)=R^2$. Thus $x/R\in\mathcal U$ reduces to $r$. We fix $D$ first, so no uniform estimate for growing moduli is required.

In each prime-power component complete a generating row of each line to the first row of a determinant-one matrix. A unit coordinate suffices. The inverse of the first matrix times the second carries the first row line to the second by right multiplication. Combine by the Chinese remainder theorem and lift to $U\in\mathcal U$ as above. Modulo $D^2$, each row of $A'$ is a linear combination of the rows of $AU$. Since $(AU)\overline{AU}=D^2$, this gives $A'\overline{AU}\equiv0\pmod{D^2}$. Hence

$$
\begin{aligned}
V&=\frac{A'\overline{AU}}{D^2}\in\mathcal O_3,\\
N(V)&=1,\\
VqU&=q'.
\end{aligned}
$$

The last identity follows from $V(AU)=A'$. For $D=1$ set $U=1$ and use the same formula without any congruence. Thus any two points in $C_D$ are in the same orbit and communicate by legal words. The [height count](#ou-mark-tail-count) ensures that every listed layer is nonempty.

## Residues and directions on four squares at a fixed modulus {#ou-mark-tail-directions}

Fix odd $m>1$ and let $R$ run through the positive odd integers coprime to $m$. Set

$$
\mathcal A_R=\{r\in(\mathbb Z/m\mathbb Z)^4:|r|^2\equiv R^2\pmod m\}.
$$

Let $N_R^*(r)$ count primitive integral vectors with $|x|^2=R^2$ and $x\equiv r\pmod m$. For each $r\in\mathcal A_R$ and $0<\epsilon<1/4$ we have

$$
N_R^*(r)=\frac{N_R^*}{|\mathcal A_R|}+O_{m,\epsilon}(R^{7/4+\epsilon}).
$$

Within each such residue the empirical distribution giving equal mass to the directions $x/R$ converges to normalized round measure on $S^3$. The [independent point count](#ou-mark-tail-count) $N_R^*\ge8R^2$ will ensure that every allowed residue occurs for all sufficiently large $R$.

First drop primitivity. For a homogeneous polynomial $P$ in four real variables write

$$
S_r(P)=\sum_{\substack{x\in\mathbb Z^4,\ |x|^2=R^2\\x\equiv r\ (m)}}P(x/R).
$$

For $P$ of spherical mean zero we will prove $S_r(P)=O_{P,m,\epsilon}(R^{7/4+\epsilon})$. For $P=1$ we will prove the same bound for the difference $S_r(1)-S_{r'}(1)$ at any two allowed residues $r,r'$. This formulation cancels the zero frequency before we estimate the sums.

### Dividing the circle into arcs about rational points {#ou-mark-tail-arcs}

In this section $q$ denotes a denominator. Put $e(v)=\exp(2\pi i v)$ and $e_q(v)=e(v/q)$. Define

$$
\begin{aligned}
f_t(v)&=P(v)\exp(-\pi|v|^2)e(t|v|^2),\\
\widehat f_t(\xi)&=\int_{\mathbb R^4}f_t(v)e(-v\cdot\xi)\,dv .
\end{aligned}
$$

Orthogonality of the integer frequencies gives

$$
\begin{aligned}
&\exp(-\pi)S_r(P)\\
&\quad=\int_{\mathbb R/\mathbb Z} e(-R^2\theta)
\sum_{x\equiv r\ (m)} f_0(x/R)e(\theta|x|^2)\,d\theta .
\end{aligned}
$$

Gaussian decay ensures absolute convergence. Integration keeps only the terms with $|x|^2=R^2$, where the Gaussian factor equals $\exp(-\pi)$.

Order the reduced fractions $b/q$ with $q\le R$ around the circle, separating neighbors at their mediant, the sum of the numerators divided by the sum of the denominators. For $q>1$ the left and right neighbor denominators $q_-,q_+$ are the unique integers in $(R-q,R]$ congruent to $b^{-1},-b^{-1}\pmod q$, respectively. Indeed, taking numerators $(bq_--1)/q,(bq_++1)/q$ gives determinants of absolute value one with the original fraction. For any fraction strictly between a proposed neighbor and $b/q$, the numerator-denominator vector has positive integer coefficients in that integral basis. Its denominator is therefore at least the sum of the two denominators, exceeding $R$.

The arc thus extends by $1/[q(q+q_-)]$ to the left and $1/[q(q+q_+)]$ to the right. At $0/1$ both neighboring denominators equal $R$. Ignoring the null endpoints, the displacement $\delta=\theta-b/q$ satisfies $|\delta|\le1/(qR)$. For fixed $q>1$ and nonzero $\delta$, requiring the arc to admit that displacement just places an upper bound on the neighbor denominator on the relevant side. The selected $b$ are therefore exactly the units whose inverses lie in a cyclic interval modulo $q$. Negation only reverses the interval. At $\delta=0$ all are selected.

### Coset expansion and cancellation at zero frequency {#ou-mark-tail-cosets}

Set $t=R^2\delta$. On each arc group $x$ by its vector residue $c$ modulo $mq$. The integrand becomes

$$
\begin{aligned}
&e(-R^2\delta)e_q(-bR^2)\left(\frac{R}{mq}\right)^4\\
&\quad{}\times\sum_{k\in\mathbb Z^4}\widehat f_t(Rk/(mq))G_r(b,q,k),\\
&G_r(b,q,k)=\sum_{\substack{c\bmod mq\\ c\equiv r\ (m)}}
 e_q(b|c|^2)e_{mq}(k\cdot c).
\end{aligned}
$$

To see this, periodize $f_t(x/R)$ with period $mq$ in each coordinate. Integrating over one period and changing variables gives Fourier coefficient $(R/(mq))^4\widehat f_t(Rk/(mq))$ at $k$. Evaluation at $c$ gives the positive phase $e_{mq}(k\cdot c)$. The Gaussian and its derivatives decay rapidly, so repeated integration by parts after periodization gives absolutely summable coefficients. For fixed $R$ there are finitely many arcs and $t$ is bounded. These estimates hold uniformly on the arcs, justifying termwise integration.

To see that the series recovers the periodic function, convolve on the rescaled unit torus with the product of four one-dimensional Fejér kernels. Each kernel $n^{-1}|\sum_{j=0}^{n-1}e(ju)|^2$ has integral one. The geometric sum formula shows its mass outside every neighborhood of zero tends to zero. The product kernel has the same property. Uniform continuity then gives uniform convergence of the convolutions to the original function. Since the kernels are trigonometric polynomials, two continuous functions with equal coefficients have identical convolutions and thus coincide in the limit.

For a homogeneous $P$ of spherical mean zero, radial integration gives $\widehat f_t(0)=0$. For a difference of counts it suffices to show that $G_r(b,q,0)$ is independent of the allowed residue $r$. Modulo $m$, the quaternion $r'\bar r/R^2$ has norm one and carries $r$ to $r'$ by left multiplication. Lift it to norm one modulo $mq$. At each prime dividing $m$, some coordinate is a unit and twice that coordinate is a unit as well. The digit correction above therefore lifts the norm equation to the required prime power. At the other prime powers take the identity, then combine by the Chinese remainder theorem. Even when $m,q$ have common factors, left multiplication gives a norm-preserving bijection between the two summation sets, with conjugation giving the inverse multiplier. This preserves the quadratic phase and cancels the zero frequency.

### Summing over the selected numerators {#ou-mark-tail-sums}

Let $d$ be the product of the primes with $p\Vert q$ and $p\nmid 2mR$. Write $q=d n$, so $(d,n)=1$. Let $\omega(d)$ count distinct prime factors and let $\mathcal I(q,\delta)$ be the set of reduced numerators selected above. For fixed $q,\delta,k,r$ we claim

$$
\begin{aligned}
&\left|\sum_{b\in\mathcal I(q,\delta)}
   e_q(-bR^2)G_r(b,q,k)\right|\\
&\qquad\ll_m \log(2q)\,q^3\,2^{\omega(d)}d^{-1/4}.
\end{aligned}
$$

At $q=1$ there is just one term and $c$ is specified modulo $m$, giving the bound directly. For $q>1$ expand the cyclic interval indicator in characters of $b^{-1}$. Among the Fourier coefficients normalized by $1/q$, the constant term is at most one. For $1\le j<q$ the geometric sum gives a bound $O(1/\min(j,q-j))$ since $|1-e_q(j)|=2|\sin(\pi j/q)|$. The absolute values thus sum to $O(\log(2q))$. It suffices to bound the complete sum with extra factor $e_q(jb^{-1})$ uniformly in $j$.

Take an integral representative of $r$ and write $c=r+my$ with $y$ ranging over all four-vectors modulo $q$. This parametrization works without coprimality of $m,q$. Apart from the constant factor $e_{mq}(k\cdot r)$, the summand over units $b$ and vectors $y$ modulo $q$ is

$$
e_q\big(b(|r+my|^2-R^2)+k\cdot y+jb^{-1}\big).
$$

The Chinese remainder theorem factors the sum into a term modulo $n$ and a term modulo each $p\mid d$. In each coprime component the local phase is multiplied by the inverse of the product of the other moduli in that component.

**The factor modulo $n$.** For fixed unit $b$ each coordinate gives a quadratic sum with leading coefficient $A$ equal to $m^2$ times a unit. For any linear coefficient $B'$,

$$
\left|\sum_{v\bmod n}e_n(Av^2+B'v)\right|^2
\le n\gcd(2A,n).
$$

Expand the squared modulus and put the two variables a difference $h$ apart. The resulting linear sum vanishes unless $2Ah\equiv0\pmod n$. There are $\gcd(2A,n)\le2m^2$ such differences. Multiply the four coordinate bounds and sum over at most $n$ choices of $b$ to get $O_m(n^3)$, including even moduli. At modulus one take the factor to be one.

**The factor modulo $p\mid d$.** Call the unit multiplying the local phase $c_p$. The substitution $v=r+my$ gives linear coefficient vector $c_p m^{-1}k$. Completing the square in each coordinate gives, up to a factor of absolute value one independent of $b$,

$$
\begin{aligned}
&\sum_{b\in\mathbb F_p^\times}G(c_p b)^4
 e_p(Ab+B'/b),\\
&A=-c_p R^2,\\
&B'=c_p\left(j-\frac{|k|^2}{4m^2}\right),\\
&G(a)=\sum_{v\bmod p}e_p(av^2).
\end{aligned}
$$

Fractions here are field operations in $\mathbb F_p$. For $a\ne0$ the difference calculation for the squared modulus leaves only $h=0$, so $|G(a)|=\sqrt p$. Let $\chi$ be the quadratic character with $\chi(0)=0$. Count square roots by $1+\chi(v)$. The constant part sums to zero, and substitution of $av$ in the character part gives $G(a)=\chi(a)G(1)$. Thus the fourth power is independent of $b$ and has magnitude $p^2$.

Write the remaining sum as $K(A,B')=\sum_{b\ne0}e_p(Ab+B'/b)$. For $A\ne0$ we have $|K(A,B')|\le2p^{3/4}$. To see this, sum $|K|^4$ over all $A,B'\bmod p$. Orthogonality gives $p^2$ times the number of ways to choose two ordered pairs of nonzero elements with equal sums and equal reciprocal sums. If the common sum is nonzero, dividing by the reciprocal sum gives the product, leaving at most two choices of second pair per first pair. At sum zero there are $(p-1)^2$ choices of both pairs together. Thus

$$
\sum_{A,B'\bmod p}|K(A,B')|^4\le3p^2(p-1)^2.
$$

Scaling the variable gives the same value at $(uA,B'/u)$, yielding $p-1$ distinct parameter pairs as $u$ runs over the units. Thus $|K(A,B')|^4\le3p^2(p-1)$, including $B'=0$. Here $A=-c_pR^2\ne0$, so restoring the fourth power gives the local bound $2p^{3-1/4}$. Multiplying the factors and accounting for the interval expansion proves the claimed bound, with an empty product when $d=1$.

### Total contribution of the nonzero frequencies {#ou-mark-tail-frequencies}

For some $c>0$ we have

$$
|\widehat f_t(\xi)|\ll_P(1+|t|)^{-2}
\exp\left(-\frac{c|\xi|^2}{(1+|t|)^2}\right).
$$

First take $P=1$ and set $a=1-2it$. The transform is $a^{-2}\exp(-\pi|\xi|^2/a)$. Indeed, for real $a>0$ integration by parts gives $F'(\xi)=-2\pi\xi F(\xi)/a$ for the one-dimensional Gaussian transform $F$. Squaring the integral and using polar coordinates gives $F(0)=a^{-1/2}$. Take the product in four dimensions and extend analytically to $\operatorname{Re}a>0$ by local Gaussian domination. Multiplying by a coordinate acts by differentiation in the corresponding frequency divided by $-2\pi i$. The same domination permits differentiation under the integral. Since $|a|\ge1$, the resulting polynomial factors are bounded by a constant times a fixed power of $(1+|\xi|/|a|)$. As $\operatorname{Re}(1/a)=|a|^{-2}$, reducing the positive constant in the exponential absorbs these powers.

For $u>0$,

$$
\sum_{k\in\mathbb Z^4\setminus\{0\}}\exp(-c|k|^2/u^2)\ll_c u^4.
$$

When $u\ge1$, compare each of the four one-dimensional sums with an integral. When $u<1$, extract $\exp(-c/(2u^2))$ and bound the remainder by the Gaussian sum at $u=1$ with constant $c/2$. The extracted factor is $O_c(u^4)$. Taking $u=mq(1+|t|)/R$ therefore gives

$$
\begin{aligned}
&\int_{|t|\le R/q}\sum_{k\ne0}|\widehat f_t(Rk/(mq))|\,dt\\
&\qquad\ll_{P,m}(q/R)^4\int_0^{R/q}(1+t)^2\,dt
\ll_{P,m}q/R,
\end{aligned}
$$

since $R/q\ge1$. For each $q,\delta$ sum over the selected $b$ first, since the transform is independent of $b$. Combine the [numerator sum bound](#ou-mark-tail-sums) with this integral and use $d\delta=dt/R^2$. The powers give $R^{-2}(R/q)^4 q^3(q/R)=R$. Thus in both applications the nonzero frequencies contribute at most a constant times

$$
R\sum_{q\le R}\log(2q)\,2^{\omega(d)}d^{-1/4}.
$$

For fixed $n$ sum first over $d\le R/n$. For any $\eta>0$, $2^{\omega(d)}\ll_\eta d^\eta$ by absorbing the finitely many primes with $p^\eta<2$ into the constant. Since $\sum_{d\le Y}d^{-1/4}\ll Y^{3/4}$, this part costs at most $O_\eta(R^\eta(R/n)^{3/4})$ apart from the logarithm.

In a possible $n$, primes dividing $2mR$ may have arbitrary exponents. Every other prime that occurs has exponent at least two. Write $\mathcal N$ for the set of these possible $n$. Then

$$
\begin{aligned}
\sum_{n\in\mathcal N} n^{-3/4}
&\le\prod_{p\mid 2mR}(1-p^{-3/4})^{-1}\\
&\quad{}\times\prod_{p\nmid 2mR}
\left(1+\frac{p^{-3/2}}{1-p^{-3/4}}\right)
\ll_{m,\eta} R^\eta .
\end{aligned}
$$

The second product is uniformly bounded by convergence of $\sum_{j\ge2}j^{-3/2}$. In the first, each sufficiently large prime contributes at most $p^\eta$. The product of these distinct primes is at most $2mR$, and the small primes cost a bounded factor. Take $\eta=\epsilon/3$ and use $\log(2R)\ll_\eta R^\eta$ to get the required $O_{P,m,\epsilon}(R^{7/4+\epsilon})$.

### Removing common factors and taking the direction limit {#ou-mark-tail-primitive}

Any prime dividing all coordinates of $x$ also divides $R$. Apply inclusion-exclusion over the prime divisors of $R$. For each squarefree $l\mid R$, in the terms with all coordinates divisible by $l$ substitute $x/l$. The radius becomes $R/l$ and the residue becomes $l^{-1}r\bmod m$. Since $(R,m)=1$, this inverse exists and the new residue is allowed at the new radius. The direction is unchanged. As $\sum_{l\ge1}l^{-7/4-\epsilon}<\infty$, both the mean-zero sum and the count difference retain the same error bound on restriction to primitive points. We can absorb radius one in the constant.

Average the count differences over the second residue to get the counting formula at the start of this section. Since $|\mathcal A_R|\le m^4$ and $7/4+\epsilon<2$, each allowed residue eventually contains at least a positive constant times $R^2$ primitive points. Dividing by the count in that residue shows that averages of homogeneous polynomials of spherical mean zero tend to zero.

For an even-degree homogeneous polynomial, subtract its spherical mean times $|v|^{\deg P}$ to reach this case. Odd degrees have spherical mean zero by antipodal symmetry. Summing by degree gives convergence of averages for every polynomial. Extend a continuous function $f$ on the sphere to $[-1,1]^4$ by $f(v/|v|)\min(1,2|v|)$ away from zero and zero at zero. Rescale the cube to $[0,1]^4$. At each point, take four independent binomial proportions from $n$ trials each, using the four coordinates as success probabilities. The expected value of the extended function at this random vector is a polynomial in the coordinates by the binomial expansion. The four variances sum to at most $1/n$, so the probability of distance greater than $\delta>0$ from the given point is at most $1/(n\delta^2)$. Use uniform continuity nearby and twice the supremum norm times that probability farther away. This gives uniform polynomial approximation, proving convergence for continuous tests of direction.

Finally, bound the indicator of the [bottom-layer projection event](#ou-mark-tail-gap) $X\le t$ from below and above by continuous functions decreasing linearly from one to zero on $[t-\delta,t]$ and $[t,t+\delta]$, respectively, and extended by one on the left and zero on the right. First take the direction limit, then let $\delta\downarrow0$. The bounds agree since $X=t$ has round measure zero. Here $m=3$ is fixed and $R=D$. For the earlier [lifting of multipliers](#ou-mark-tail-classes) we fixed $m=D^2$ and took $R=3^n$, using only the counting result. This proves both arithmetic inputs to the strict tail inequality.

## Recovering the epoch mark law from full durations {#ou-mark-duration-recovery}

**Observation hypothesis.** We keep [all the hypotheses of the tail inequality](#ou-mark-tail-law). This is a manual argument (`ARGUED`) within the same `MODEL`. For each admissible common weight, full zero preparation and finite positive gain, take any stationary epoch joint law $\Pi$ satisfying those hypotheses. Existence for every weight is not required. Marks may depend on the communicating class, and [class and mark cells](#ou-mark-tail-edges) may have zero mass.

Let $\mathcal L$ be the countable set of zero occurrences. At an ordinary instant we observe only $(\ell,r)$. The slot $\ell\in\mathcal L$ distinguishes both signs and all copies of a multiple zero. The duration $r=\tau(q,a)$ is the actual time from start to finish of the current instruction. The source, address, class, age and remaining time are hidden. We stipulate this extra duration reading without assuming that a physical probe can supply it.

Write $P_0,P$ for the laws of the same pair at instruction epochs and in ordinary time, respectively, on the product of the discrete set $\mathcal L$ and the interval $(0,\log 2]$ with its Borel sets. For legal addresses $a\in\mathcal A(q)$ put

$$
\Lambda(q,\ell,a)=\Pi(q,\ell)K_{z_\ell}(q,a).
$$

The [global suspension](appendix-a-native-factor-halving.md#ou-factor-half-suspension) has mass element $\Lambda(q,\ell,a)\,dv/T$ on $0\le v<\tau$ with [one common mean](#ou-mark-tail-mixtures) $0<T=\mathbb E_\Lambda\tau<\log 2$. For any nonnegative measurable $g$, integrate out the age $v$. The endpoints have measure zero, so

$$
\begin{aligned}
\int g\,dP
&=\frac1T\sum_{q,\ell}\sum_{a\in\mathcal A(q)}
  \Lambda(q,\ell,a)\,\tau\,g(\ell,\tau)\\
&=\frac1T\int r\,g(\ell,r)\,dP_0 .
\end{aligned}
$$

We count addresses separately. Even when many edges give the same pair of readings, they all acquire the same factor $r/T$. The formula extends from nonnegative simple functions by monotone convergence, and nonnegative terms may be summed in any order. Zero cells contribute nothing and require no conditioning. Since $0<r/T<\infty$, the laws have the same null sets.

Put $W=1/r$. For any $E\subseteq\mathcal L$ substitute $W$ and $W\mathbf 1_{\{\ell\in E\}}$ for $g$. Each epoch row of address probabilities sums to one and $\Pi$ has mark marginal $p$, so

$$
\begin{aligned}
m&=\mathbb E_P W=1/T,\\
\mathbb E_P[W\mathbf 1_{\{\ell\in E\}}]&=p(E)/T,\\
\mathcal R(P)(E)
&=\frac{\mathbb E_P[W\mathbf 1_{\{\ell\in E\}}]}{\mathbb E_P W}=p(E).
\end{aligned}
$$

The denominator is finite and positive. Monotone convergence over finite partial unions of disjoint sets gives countable additivity of the probability law $\mathcal R(P)$. We recover each occurrence separately even when tilts coincide. The ratio uses only the observed law $P$, with no input of $p,w,\kappa,\Pi,T$ or any conditional mean duration. The raw readings still satisfy $P(\ell\in E_y)<\mathcal R(P)(E_y)$ for every sufficiently high finite $y$, and the [raw source law still changes](appendix-a-native-factor-halving.md#ou-factor-half-global-clock).

### How large can the weight of a short instruction be? {#ou-mark-duration-moment}

For a fixed address, [density of rational points](appendix-a-native-factor-halving.md#ou-factor-half-clock) lets $x>0$ approach zero, so $s=1-x/2$ approaches one from below. Each such source has positive $\mu$ mass, and the legal address has positive probability at every finite tilt. Thus $W$ is unbounded. To control the sampling error we need to bound

$$
\mathbb E_P W^2=\frac1T\,\mathbb E_\Lambda\frac{1}{\tau} .
$$

This is the nonnegative integral formula above with $g=1/r^2$, without any presumption that the second moment is finite. The key is to bound the shortest possible instruction from a rational point in terms of its height.

Set $h=h(Gq)$. By the [representation at odd height](#ou-mark-tail-lines), $A=hq$ belongs to the [Hurwitz order](#ou-mark-tail-count) $\mathcal O$, allowing all four coordinates to be half-integers. Using the [half-step factors](#ou-mark-tail-classes) $F_\alpha=(3+\alpha)/2\in\mathcal O$, put $U=F_\alpha A\overline{F_\beta}$. Closure under multiplication and conjugation gives $U\in\mathcal O$. Thus

$$
\begin{aligned}
M_aq&=\frac{U}{3h},\\
6h^2s&=2A\cdot U\\
&=|A+U|^2-|A|^2-|U|^2\in\mathbb Z ,
\end{aligned}
$$

since every element of $\mathcal O$ has integral squared norm. On a legal edge $6h^2(1-s)$ is a positive integer, so

$$
\tau=\int_s^1\frac{dt}{t}>1-s\ge\frac1{6h^2}.
$$

This includes $s=1/2$. Addresses with $s=1$ are forbidden and $s=0$ cannot occur. We evaluate neither the weight nor the reciprocal duration outside the guard.

The [layer count](#ou-mark-tail-lines) gives 24 units at height one, so $Z\ge24$. Count all signed points in each layer. Summing over positive odd integers and taking the product over prime divisors gives

$$
\begin{aligned}
\mathbb E_\mu h^2
&=\frac{24}{Z}\sum_h\frac1{h^2}
   \prod_{b\mid h}(1+1/b)\\
&\le\sum_h\frac1{h^2}\sum_{d\mid h}\frac1d\\
&=\left(\sum_k k^{-2}\right)\left(\sum_d d^{-3}\right)
\le\frac{15}{8}.
\end{aligned}
$$

The expansion of the product uses only squarefree divisors. Allow all divisors and write $h=kd$. Nonnegativity permits separation of the sums. For $j=2,3$ and odd $n\ge3$ we have $n^{-j}\le\tfrac12\int_{n-2}^n t^{-j}\,dt$. Thus the sums are bounded by $1+1/[2(j-1)]$, giving $3/2$ and $5/4$ respectively.

Sum first over addresses, then use $\sum_\ell\Pi(q,\ell)=\mu(q)$ to obtain

$$
\begin{aligned}
\mathbb E_\Lambda(1/\tau)&\le6\mathbb E_\mu h^2\le45/4,\\
\frac{\mathbb E_P W^2}{m^2}
&=T\,\mathbb E_\Lambda(1/\tau)<\frac{45}{4}\log 2 .
\end{aligned}
$$

This bound is uniform over all the admitted preparations. It requires no extra moment condition on the zero ordinates or tilts.

### Mean squared error under independent sampling {#ou-mark-duration-risk}

Before seeing the data, fix any bounded function $f:\mathcal L\to\mathbb C$ and write $F=\|f\|_\infty$, $\theta=p(f)=\sum_\ell p_\ell f(\ell)$. Take one reading from each of $N\ge1$ **independent copies of the same stationary suspension**, obtaining pairs $(\ell_i,r_i)$. Repeated readings on one path would always give the same $\ell$ and fail this sampling condition. Applying the recovery formula to the empirical distribution gives the estimate and bound

$$
\begin{aligned}
\widehat\theta_N
&=\frac{\sum_{i=1}^N f(\ell_i)/r_i}{\sum_{i=1}^N 1/r_i},\\
\mathbb E|\widehat\theta_N-\theta|^2
&\le \frac{45(\log 2)F^2}{N}.
\end{aligned}
$$

To prove the bound, put $Y=Wf(\ell)$. Since $|Y|\le FW$, the real and imaginary parts can be summed absolutely to give $\mathbb E_P Y=m\theta$, and $Y$ is square integrable. Let bars denote sample means. Every $W_i$ is finite and at least $1/\log 2$, so the ratio is always defined. It is a convex combination of the $f(\ell_i)$ and has modulus at most $F$. From $\widehat\theta_N\bar W=\bar Y$ we obtain

$$
m(\widehat\theta_N-\theta)
=(\bar Y-m\theta)-\widehat\theta_N(\bar W-m).
$$

For $V=Y,W$, expand the squared modulus of the centered sample mean. Independence makes each product of a centered term and the conjugate of another copy have mean zero. The $N$ diagonal terms give

$$
\mathbb E|\bar V-\mathbb E_P V|^2
=\frac{\mathbb E_P|V|^2-|\mathbb E_P V|^2}{N}.
$$

Thus $|u-v|^2\le2|u|^2+2|v|^2$ gives the following estimate without requiring independence between numerator and denominator.

$$
\begin{aligned}
m^2\mathbb E|\widehat\theta_N-\theta|^2
&\le \frac{2}{N}\left(\mathbb E_P|Y|^2+F^2\mathbb E_P W^2\right)\\
&\le \frac{4F^2}{N}\mathbb E_P W^2 .
\end{aligned}
$$

The [second moment bound for reciprocal weights](#ou-mark-duration-moment) proves the stated inequality, which is strict for $F>0$. Constant functions always give zero error. Conversely, every slot has positive probability in ordinary time, so there is positive probability of seeing that slot in all $N$ draws. Zero mean squared error forces $f(\ell)=\theta$ on each such event.

For $N=1$ the estimate is just $f(\ell_1)$. Take the indicator of a sufficiently high tail and its expectation is strictly below the target. Exact recovery concerns the population law. The finite-sample guarantee applies to each function fixed in advance.

## How accurate is recovery from rounded durations? {#ou-mark-rounded-recovery}

Rounding gives long and short instructions in the same bin the same weight. How much mass do the shortest instructions lose? One quantity we have already bounded controls the loss. It is the epoch mean of the reciprocal duration, and it also controls the sampling error.

**Readings and result.** Keep the [model and epoch law used for full durations](#ou-mark-duration-recovery). The argument is again manual, `ARGUED` within `MODEL`. Write $L=\log 2$. Before seeing the data, fix a bin width $0<\epsilon\le L$ and a bounded function $f:\mathcal L\to\mathbb C$ with $F=\|f\|_\infty$. The target is $\theta=p(f)$, an absolutely convergent sum since $\sum_\ell p_\ell|f(\ell)|\le F$.

At an ordinary instant we observe only $(\ell,u)$. The slot $\ell$ still distinguishes both signs and each occurrence up to analytic multiplicity. The actual full duration $r$ of the current instruction determines the report

$$
u=\epsilon\lceil r/\epsilon\rceil .
$$

Write $P_\epsilon$ for the stationary law of this pair. For any probability law $R$ on the readings, use the following correction for every event $E\subseteq\mathcal L$. Applying it to the population law gives $\nu_\epsilon$.

$$
\begin{aligned}
\mathcal R_\epsilon(R)(E)
&=\frac{\mathbb E_R[\mathbf 1_{\{\ell\in E\}}/u]}
        {\mathbb E_R[1/u]},\\
\nu_\epsilon&=\mathcal R_\epsilon(P_\epsilon).
\end{aligned}
$$

Take one reading from each of **$N\ge1$ independent copies of the same stationary suspension**. Apply the same correction to their empirical distribution and integrate $f$ to obtain

$$
\widehat\theta_{N,\epsilon}
=\frac{\sum_{i=1}^N f(\ell_i)/u_i}{\sum_{i=1}^N 1/u_i}.
$$

In both ratios the bin number $u/\epsilon$ can replace $u$ since the common factor cancels. The true duration $r$, source, address, class, age and remaining time are hidden. Neither calculation requires the preparation parameters, $p,w,\kappa,\Pi,T$ or any conditional mean. Repeated readings along one path retain the same mark and cannot replace independent copies.

Uniformly over [all admitted preparations, common weights, finite positive gains and stationary couplings](#ou-mark-tail-law), we have

$$
\begin{aligned}
D_\epsilon&=\frac{45\epsilon}{4+45\epsilon},\\
\|\nu_\epsilon-p\|_{\mathrm{TV}}&<D_\epsilon,\\
\mathbb E|\widehat\theta_{N,\epsilon}-\theta|^2
&\le F^2\left(\frac{45\log 2}{N}+4D_\epsilon^2\right).
\end{aligned}
$$

For $F>0$ the mean squared error is also strictly below its bound. We can [increase the sample size and reduce the bin width](#ou-mark-rounded-limits) at any relative rates.

**Bins and endpoints.** There are $J=\lceil L/\epsilon\rceil$ bins. For $k=1,\ldots,J$, bin $k$ is the Borel set $((k-1)\epsilon,k\epsilon]\cap(0,L]$ with report $k\epsilon$. Positive exact multiples are unchanged. The first bin contains arbitrarily short legal instructions and zero duration never occurs. Even if the last bin is only partly filled, $r=L$ gives $J\epsilon$ without clipping to $L$. Outside the guard we assign no report or reciprocal. Thus

$$
\begin{aligned}
0&\le u-r<\epsilon,\\
r&\le u\le J\epsilon<L+\epsilon,\\
\frac1{J\epsilon}&\le\frac1u\le\frac1\epsilon .
\end{aligned}
$$

The space of readings is the discrete set $\mathcal L\times\{k\epsilon:1\le k\le J\}$. Both denominators are finite and strictly positive. Monotone convergence of the numerator over partial unions of disjoint events gives countable additivity. On the whole space the numerator equals the denominator, so the correction gives a probability law.

At $\epsilon=L$ the weights all coincide. The sample ratio reduces to the arithmetic mean and the population correction returns the raw ordinary-time mark law $\rho_{\rm mark}$. The [strict discrepancy in sufficiently high tails](#ou-mark-tail-law) shows that $\nu_L\ne p$.

### Mass lost to rounding and total variation {#ou-mark-rounded-loss}

First specify the law under which we average. For each $x\in Q$ and each $\ell$, [stationarity with a persistent mark](appendix-a-native-factor-halving.md#ou-factor-half-product) means

$$
\Pi(x,\ell)=\sum_q\ \sum_{\substack{a\in\mathcal A(q)\\M_aq=x}}
                 \Pi(q,\ell)K_{z_\ell}(q,a).
$$

Draw the mark once from $p$, then draw the source conditionally from $\Pi(\cdot,\ell)/p_\ell$. The equation counts every address leading to $x$. Summing the addressed epoch law $\Lambda=\Pi K_{z_\ell}$ over all legal addresses gives back $\Pi$ with exact marginals $\mu,p$. We allow every such coupling, including [zero cells for classes and marks](#ou-mark-tail-edges), without assuming that every $w$ admits one.

By [nonexplosion in both directions](appendix-a-native-factor-halving.md#ou-factor-half-words) and [stationarity of the global suspension](appendix-a-native-factor-halving.md#ou-factor-half-suspension), the current addressed edge and age still have measure $\Lambda(q,\ell,a)\,dv/T$ on $0\le v<r$, with $0<T=\mathbb E_\Lambda r<L$. For every nonnegative measurable function $g$ of the readings,

$$
\mathbb E_{P_\epsilon}g(\ell,u)
=\frac1T\mathbb E_\Lambda\big[r\,g(\ell,\epsilon\lceil r/\epsilon\rceil)\big].
$$

For events, integrate out the age on each edge. Age endpoints have measure zero, while duration atoms at bin boundaries count in full according to the right-closed convention. Approximation by nonnegative simple functions and monotone convergence give the general formula. Tonelli permits all nonnegative regroupings. For absolutely integrable complex functions, apply the formula to real and imaginary parts.

Several edges can give the same pair of readings, each with its own factor $r/T$. This factor is strictly positive and finite, so an event of readings is null exactly when its epoch preimage is null. No conditioning on empty cells is needed and each slot has positive probability in ordinary time.

**The fraction retained on each edge.** Weighting by $1/u$ and removing the common factor $1/T$ leaves $t=r/u$. Write $a_\epsilon=\mathbb E_\Lambda t$ and $\delta=1-a_\epsilon$. Then $0<t\le1$, with $t=1$ exactly at grid points. Set $C=45/4$. The [reciprocal moment estimate](#ou-mark-duration-moment) gives

$$
\mathbb E_\Lambda(1/r)\le 6\mathbb E_\mu h^2\le C.
$$

This uses the [count at each odd height](#ou-mark-tail-lines) and the fact that $6h^2(1-s)$ is a positive integer on legal edges. It requires neither a uniform positive lower bound on durations nor any moment of the unbounded tilts $z_\ell$. Even in the first bin, $u-r<\epsilon$ gives

$$
\begin{aligned}
1&\le t^{-1}<1+\epsilon/r,\\
1&\le a_\epsilon\mathbb E_\Lambda(t^{-1})
   <a_\epsilon(1+C\epsilon).
\end{aligned}
$$

The lower bound in the second line is Cauchy–Schwarz applied to $\sqrt t,1/\sqrt t$, both square integrable by the first line and the moment bound. Integrating the strict inequality in the first line against the epoch probability gives the upper bound. Thus $a_\epsilon>1/(1+C\epsilon)$ and $\delta<D_\epsilon$.

Equality in Cauchy–Schwarz requires $t$ to be constant almost surely. Zero loss would require $t=1$ almost surely. Both are impossible here. At source $1$, triples differing in $j$ signs give $s=1-j/6$ at $8\binom3j$ addresses. After excluding $j=0$, every remaining address has positive probability in every row there. Since $\mu(1)>0$, both $L$ and $\log(6/5)$ have positive epoch mass. Their ratio is irrational, since otherwise $2^m=(6/5)^n$ for positive integers $m,n$, contrary to prime factorization. The ratio of their reports is rational, so $t$ cannot be constant. In particular $\delta>0$.

**The effect of normalization.** Let the nonnegative measure $\xi$ record the mass lost at each slot. Substituting the reciprocal weight into the integral formula gives, for every $E\subseteq\mathcal L$,

$$
\begin{aligned}
\xi(E)&=\mathbb E_\Lambda[(1-t)\mathbf 1_{\{\ell\in E\}}],\\
\xi(\mathcal L)&=\delta,\\
T\mathbb E_{P_\epsilon}(1/u)&=a_\epsilon,\\
a_\epsilon\nu_\epsilon(E)
&=\mathbb E_\Lambda[t\mathbf 1_{\{\ell\in E\}}]\\
&=p(E)-\xi(E).
\end{aligned}
$$

Hence $\nu_\epsilon-p=\delta\nu_\epsilon-\xi$. The two measures on the right each have mass $\delta$. Their differences at the slots are absolutely summable and sum to zero. Taking the event of all positive differences attains the largest absolute discrepancy, half the sum of absolute values. Thus

$$
\begin{aligned}
\|\nu_\epsilon-p\|_{\mathrm{TV}}
&=\sup_{E\subseteq\mathcal L}|\nu_\epsilon(E)-p(E)|\\
&=\tfrac12\sum_\ell|\nu_\epsilon(\{\ell\})-p_\ell|
<\delta<D_\epsilon .
\end{aligned}
$$

Cancellation gives the strict inequality. Since $t>0$ and every $p_\ell>0$, $\nu_\epsilon$ gives positive mass to every slot. The measure $\xi$ has positive mass on a countable set, so it has at least one positive atom. There is strict cancellation at that slot.

At fixed bin width, $\nu_\epsilon=p$ exactly when $\xi=\delta\nu_\epsilon$. Positive loss alone does not determine the bias after normalization. For the chosen $f$, absolute summation gives $|\nu_\epsilon(f)-\theta|\le2F\|\nu_\epsilon-p\|_{\mathrm{TV}}$. This bias vanishes exactly when $\xi(f)=\delta\nu_\epsilon(f)$.

### Why the sampling coefficient stays the same {#ou-mark-rounded-risk}

For the proof alone, multiply numerator and denominator by the unknown $T$. For one ordinary-time reading put

$$
\begin{aligned}
X&=T/u,\\
Y&=Xf(\ell).
\end{aligned}
$$

Expectations are under $P_\epsilon$ or its independent product. By the [integral formula and the measure of lost mass](#ou-mark-rounded-loss),

$$
\begin{aligned}
\mathbb E X&=1-\delta,\\
\mathbb E Y&=\theta-\xi(f),\\
\mathbb E X^2&=T\mathbb E_\Lambda(r/u^2)\\
&\le T\mathbb E_\Lambda(1/r)<LC,\\
\mathbb E|Y|^2&\le F^2\mathbb E X^2 .
\end{aligned}
$$

Since $u\ge r>0$, we can apply the integral formula to the nonnegative square before using the reciprocal moment bound. The complex first moment is absolutely convergent by $|Y|\le FX$. We need no common pointwise upper bound on $1/u$ as the bin width shrinks.

Use bars for sample means and abbreviate $\widehat\theta=\widehat\theta_{N,\epsilon}$. The ratio $\bar Y/\bar X$ is a convex combination of the observed function values, so $|\widehat\theta|\le F$. Compare the two sample means with the original epoch target $\theta$ and total mass $1$ to obtain

$$
\widehat\theta-\theta
=(\bar Y-\theta)-\widehat\theta(\bar X-1).
$$

This puts both rounding errors into differences without dividing by the retained mass $a_\epsilon$. For $V=X,Y$ and any constant $c\in\mathbb C$,

$$
\mathbb E|\bar V-c|^2
=\frac{\mathbb E|V|^2-|\mathbb E V|^2}{N}
 +|\mathbb E V-c|^2.
$$

Indeed, the cross term between the centered mean and the constant shift has expectation zero. Expand the squared modulus of the centered mean. The second moments make all products integrable. By independence, a centered term from one copy times the conjugate of a centered term from another has expectation zero. Each of the remaining $N$ terms contributes $\mathbb E|V|^2-|\mathbb E V|^2$ before division by $N^2$.

Using $|b-d|^2\le2|b|^2+2|d|^2$ and $|\xi(f)|\le F\delta$ gives

$$
\begin{aligned}
\mathbb E|\widehat\theta-\theta|^2
&\le 2\mathbb E|\bar Y-\theta|^2+2F^2\mathbb E|\bar X-1|^2\\
&\le 4F^2\left(\frac{\mathbb E X^2}{N}+\delta^2\right)\\
&\le 4F^2\left(\frac{LC}{N}+D_\epsilon^2\right).
\end{aligned}
$$

The last step is strict for $F>0$, and $4LC=45\log 2$. Since $|\theta|\le F$, we may also cap the bound at $4F^2$. The argument assumes neither independence of numerator and denominator nor unbiasedness of the ratio.

For $N=1$ the ratio is $f(\ell_1)$ at every resolution, with expectation $\mathbb E_\Lambda[r f(\ell)]/T$. For the indicator of a sufficiently high tail this expectation is strictly below the target. For every finite $N$, constant functions give the target exactly, and only the zero function makes the displayed bound vanish as well. Conversely, each slot has positive probability of appearing in all $N$ independent copies at once. On that event the ratio equals the function value at that slot. Zero mean squared error thus forces $f(\ell)=\theta$ at every slot.

### Finer bins and larger samples {#ou-mark-rounded-limits}

**Population.** As $\epsilon\to0$, $D_\epsilon\to0$. The [total variation bound](#ou-mark-rounded-loss) holds uniformly over the admitted models, so it recovers the entire countable mark law, retaining each sign and multiplicity slot. It controls all events directly without interchanging a pointwise limit and an infinite sum. The grids need not be nested.

**Fixed bin width.** The mean square limit of the sample ratio is $\nu_\epsilon(f)$. Indeed $\bar X\ge T/(J\epsilon)>0$, and $Y-\nu_\epsilon(f)X$ has mean zero by the population ratio and finite second moment. Dividing the sample mean of these centered variables by $\bar X$ gives the bound

$$
\mathbb E|\widehat\theta_{N,\epsilon}-\nu_\epsilon(f)|^2
\le\left(\frac{J\epsilon}{T}\right)^2
\frac{\mathbb E|Y-\nu_\epsilon(f)X|^2}{N}.
$$

**Joint limit.** Along every sequence with $N\to\infty$ and $\epsilon\to0$, the [finite-sample estimate](#ou-mark-rounded-risk) gives mean square convergence to $p(f)$ uniformly over models for each prespecified $f$. For any $\eta>0$, Markov's inequality gives

$$
\Pr\big(|\widehat\theta_{N,\epsilon}-p(f)|>\eta\big)
\le \frac{F^2}{\eta^2}\left(\frac{45\log 2}{N}+4D_\epsilon^2\right)
\longrightarrow 0 .
$$

Each sample must consist of independent draws from the same stationary suspension. No coupling between samples of different sizes or resolutions is needed. The population guarantee gives no bound here on expected empirical total variation, and the function must be chosen before seeing the data. We claim no general exactness at fixed positive bin width or with finite data, unbiasedness, optimality or identification of hidden parameters. The readings and independent copies are model assumptions. The argument supplies no physical instrument or sampler.

## Which preparations can still preserve the mark? {#ou-mark-tail-boundary}

If we first normalize the [conditional suspension](appendix-a-native-factor-halving.md#ou-factor-half-suspension) of each mark by its own mean duration $m_\ell$ and then mix with $p_\ell$, we preserve $p$ occurrence by occurrence. With a single effective tilt $z_*$, including $z_*=0$ at zero gain, the [prescribed-tilt weight](appendix-a-native-factor-halving.md#ou-factor-half-height) makes $\mu\otimes p$ stationary at epochs. Each mark then has the same source law and kernel, so $m_\ell=T$ and even global normalization preserves the mark. The [source law still changes](appendix-a-native-factor-halving.md#ou-factor-half-global-clock).

The full zero law at finite positive gain gives unbounded, individually finite tilts. For this preparation the mark alone distinguishes sampling on the global raw clock from sampling at epochs. The duration rule and the [geometric comparison of two identical half steps](ch15-s05-s03-spin-minimizing-arc-signs.md#ou-spin-factor-halving) are unchanged. The probability difference selects no physical clock or master connection.
