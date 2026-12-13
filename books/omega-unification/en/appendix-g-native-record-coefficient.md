# Optimizing the native independent-record coefficient

## Complement masks and the three-bit boundary {#ou-native-slot-complement-bound}

In the [conditional construction](appendix-g-native-bypass-depth.md#ou-native-slot-conditional) only masks of size at most three need nonnegative preliminary masses. This reduces the full-model bound to $C_*<2.024238$.

Fix the ratios and take $p=Cg^{2/3}$ on the same regular branch. Let $D_M$ be the negative part of the provisional zero-mode mass at a mask $M$ of size at least four. The debit ratios are bounded, so $D_M=O(Q(M))=O(p^4)$. At $N=M^c$ apply the [commuting correction](appendix-g-native-bypass-depth.md#ou-native-slot-advantage) with multiplier $D_M$, adding $D_M A_k$ at $N$ and $D_M B_k/6$ at each neighbour in mode $k$. It preserves the entire overlap table.

Write $\chi_N(H)=(-1)^{|N\cap H|}$. Since $A_6=1$ and $(-1)^j\chi_N(H)=\chi_M(H)$, move the new sixth-mode credit to mode zero at $M$. All even corrections are nonnegative. Negative corrections occur only at odd modes on masks of size at most three. There the original mass is at least a constant times $D\ell p^3$, which dominates the total debit $O(p^4)$ since $p=o(D\ell)$. This repairs all 22 large masks simultaneously.

Restrict the graph to masks of size at most three. Edges leaving this set contribute only $1/r$ at their retained end, arbitrarily small for a sufficiently large fixed ratio. The component with highest bit five has 16 vertices. It is connected by deleting optional bits. Every other nonempty mask component embeds by moving its highest bit to five and keeping all lower bits, preserving the number of later present bits. The empty mask is isolated. Thus the largest spectral radius $\rho_3$ occurs on this component.

For its adjacency matrix $G$ set $x=(6I+G)^{300}\mathbf1$. Every ratio $(Gx)_M/x_M$ lies between $4.91646455282$ and $4.91646455283$ by integer comparison. Applying the Perron ratios on retained edges and allowing strict slack for the boundary gives
$$
C_*\le[(2-\sqrt2)\rho_3]^{2/3}<2.024238.
$$

### Necessity for a restricted simulator

Keep the prescribed conditional pair masses, allowing the early probabilities to vary with $g$. Require the remaining draws to repeat an orthogonal endpoint with an arbitrary sign mask. For every $H$ partition its positions into two histories with $j=0$ or $1$ according to parity. A repeated draw with one-step overlap $c$ and mask $N$ gives
$$
\frac{1+c}{2}\chi_N(H)+\frac{1-c}{2}\chi_{N^c}(H).
$$

All Walsh coefficients of the residual are therefore nonnegative. From the provisional signed representation, the coefficient at $M$ before the pair debit and neighbour shifts is $A Q(M)+(1-A)Q(M^c)$ with $A=\sum_k u_k(1+\cos(k\pi/6))/2$. For retained masks this is at most $Q(M)$, and the shifts divided by that mass are $O(g/p)$. Hence the pair debit ratio is at most $1+o(1)$ at every retained vertex when $p\sim Cg^{2/3}$ with $C>0$.

On an internal edge with early probability $u$, its two exact debit ratios are $K/R$ and $KR$, where
$$
R=\sqrt{\frac{u(1-p)}{p(1-u)}},\qquad
K=\frac{2gv^2 q}{\beta p^{3/2}\sqrt{1-p}}.
$$
Weight by squared Perron coordinates and use the arithmetic-geometric mean inequality on each internal edge. This gives $K\rho_3\le1+o(1)$, forcing $C\ge[(2-\sqrt2)\rho_3]^{2/3}$ in this restricted class. The argument does not impose this lower bound on arbitrary native draws.
Commutativity alone does not ensure this Walsh positivity. Uniformly permute the quarter-turn exponents $k=(0,0,0,1,2,3)$ over the six positions on a common rotation plane. For any balanced partition of each difference set the empty-mask coefficient equals
$$
\frac1{64}\sum_{\substack{\delta\in\{-1,0,1\}^6\\\sum_i\delta_i\in\{0,1\}}}
\frac{\cos(\pi k\cdot\delta/2)}{\binom{\|\delta\|_1}{\#\{i:\delta_i=1\}}}
=-\frac1{60}.
$$
Indeed permutation averaging and summing over difference sets is equivalent to averaging the positive positions uniformly within each set. The finite sum uses only integer cosines. This example tests the sign argument alone.
