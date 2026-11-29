# M.5.1 Polygon certificates for planar anchor errors {#sec-appm-nyman-planar-certificates}

The [rational certificates in M.5](appendix-m-nyman-gram-certificates.md) enclose the anchor error in a computable set. When two coordinates share a logarithm interval, its error should retain its direction: one line segment moves both coordinates together. Even a sum of many planar segments can have few edges. We first construct the entire boundary, then use the actual Nyman residues to reduce every anchor cutoff to four directions. This section consists of **manual derivations, not separately checked in Lean**.

## M.5.1.1 From generator signs to the polygon boundary {#sec-appm-nyman-planar-walk}

Let $u_1,\ldots,u_r\in\mathbb Q^2$ be rational generators and let $W$ be a rational symmetric positive semidefinite matrix. Put

$$
\mathcal Z=\left\{\sum_{j=1}^r t_ju_j:\ |t_j|\le1\right\},\qquad
H(W)=\max_{e\in\mathcal Z}e^{\top}We.
$$

Such a sum of segments is called a zonotope. Coordinatewise convexity on the parameter box places a maximum at generator signs, but distinct parameter signs need not represent distinct geometric vertices. To walk only the boundary, discard zero generators and orient each remaining generator into the half-plane

$$
\mathcal H=\{(x,y):y>0\}\cup\{(x,0):x>0\}.
$$

Changing a generator's sign preserves its segment. For two distinct directions in this half-plane, place $g$ before $h$ when $\det(g,h)>0$; a zero determinant means the vectors have the same direction, so merge them by addition. This produces nonzero vectors $g_1,\ldots,g_s$ in direction order, with $s\le r$. Comparisons use rational determinants and require no inverse trigonometric functions.

For $s\ge1$, define

$$
\begin{aligned}
w_0&=-\sum_{j=1}^s g_j,&
w_i&=w_0+2\sum_{j=1}^i g_j\quad(1\le i\le s),&
w_s&=-w_0,\\
\mathcal V&=\{w_0,\ldots,w_{s-1},-w_0,\ldots,-w_{s-1}\},\\
\mathcal Z&=\operatorname{conv}(\mathcal V),&
H(W)&=\max_{0\le i<s}w_i^{\top}Ww_i.
\end{aligned}
$$

Why does the walk miss no corner? For a nonzero normal vector $c$, the support function is $\sum_j|c^{\top}g_j|$. As $c$ rotates through a suitable half-turn, the directions at which $c^{\top}g_j$ changes from negative to positive occur in order. Parallel generators have been merged, so each crossing involves just one direction. Between successive crossings, the unique support point is a $w_i$ with a positive prefix and negative remaining generators; at a crossing, the support face is the segment joining adjacent points, with edge vector $2g_i$. The other half-turn gives their central reflections. This enumerates every support face, so the convex hull is the original set. A positive semidefinite quadratic form is convex: its value at a convex combination is at most the largest vertex value. Central reflection preserves energy, giving the last formula.

If $s=0$, the set is the origin and its maximum is zero; if $s=1$, it is a segment and one endpoint suffices. For $s\ge2$, distinct directions make the set two-dimensional, with exactly $2s$ vertices. Sorting and merging take $O(r\log r)$ rational comparisons/arithmetic operations, followed by at most $s$ energy evaluations. This counts arithmetic operations, without treating rational bit lengths as constant. Positive semidefiniteness is necessary: on the segment $[-1,1]\times\{0\}$, the maximum for $W=\operatorname{diag}(-1,0)$ occurs at the origin, while both endpoint values are negative.

## M.5.1.2 The actual residues leave only four directions {#sec-appm-nyman-planar-residues}

Fix $K=3$ and use the zero-tail basis and anchor $q$ from M.5. Its step values and coordinate bounds are

$$
v_j=\begin{pmatrix}(j\bmod2)/2\\(j\bmod3)/3\end{pmatrix},\qquad
\beta=\begin{pmatrix}1/2\\2/3\end{pmatrix}.
$$

Choose an integer anchor cutoff $J\ge2$, independently of the Gram cutoff. For each $1\le j<J$, fix rationals $m_j,h_j$ satisfying $h_j\ge0$ and $|\log((j+1)/j)-m_j|\le h_j$. The positive series in M.5 supplies these intervals. The actual anchor tail $Q_J$ satisfies $0\le Q_J\le\beta/J$, hence

$$
\begin{aligned}
\widehat q&=\sum_{j=1}^{J-1}v_j\left(m_j-\frac1{j+1}\right)+\frac\beta{2J},\\
q-\widehat q&\in\mathcal Z
 =\sum_{j=1}^{J-1}[-h_jv_j,h_jv_j]
 +\left[-\frac1{4J},\frac1{4J}\right]\!\times\!
  \left[-\frac1{3J},\frac1{3J}\right].
\end{aligned}
$$

The last term encloses the anchor tail after subtracting its midpoint; each shared logarithm error propagates along its entire vector $v_j$. Not every point in this set need be jointly realized by the actual logarithms and tail. All generators are nonnegative, and grouping by $j\bmod6$ gives the complete direction table:

| $j\bmod6$ | $v_j^{\top}$ | Direction |
| --- | --- | --- |
| $0$ | $(0,0)$ | Zero generator |
| $1$ | $(1/2,1/3)$ | Slope $2/3$ |
| $2$ | $(0,2/3)$ | Vertical axis |
| $3$ | $(1/2,0)$ | Horizontal axis |
| $4$ | $(0,1/3)$ | Vertical axis |
| $5$ | $(1/2,2/3)$ | Slope $4/3$ |

Specifically, put $H_a=\sum_{1\le j<J,\ j\equiv a\ (\mathrm{mod}\ 6)}h_j$ and set

$$
\begin{aligned}
g_1&=\begin{pmatrix}1/(4J)+H_3/2\\0\end{pmatrix},&
g_2&=H_1\begin{pmatrix}1/2\\1/3\end{pmatrix},\\
g_3&=H_5\begin{pmatrix}1/2\\2/3\end{pmatrix},&
g_4&=\begin{pmatrix}0\\1/(3J)+2H_2/3+H_4/3\end{pmatrix}.
\end{aligned}
$$

These four vectors are already ordered by direction. The sum of segments with the same direction is exactly the segment generated by their vector sum, so they generate the same $\mathcal Z$. Delete either oblique vector if it is zero, reindex the remaining vectors in order, then apply the boundary formula above. Both axis vectors remain nonzero, so $2\le s\le4$. Thus **every anchor cutoff needs at most eight geometric vertices and four energy evaluations**. If both oblique vectors are nonzero, all eight vertices occur; when an oblique vector vanishes, the polygon becomes a hexagon or rectangle. One $O(J)$ rational summation groups the directions, and the actual residues require no sorting.

## M.5.1.3 A fixed polygon and a decreasing certificate {#sec-appm-nyman-planar-energy}

Take the actual Gram inverse $\mathsf J_M=A_M^{-1}$ from M.5, with $M\ge3$, and fix the midpoint, intervals, and polygon above. The vertex construction defines

$$
\begin{aligned}
\mathcal E_M^{\mathrm{poly}}
 &=\max_{0\le i<s}w_i^{\top}\mathsf J_Mw_i
  =\max_{e\in\mathcal Z}e^{\top}\mathsf J_Me,\\
\varepsilon&=\sum_{j=1}^s|g_j|,&
\mathcal E_M^{\mathrm{poly}}
 &\le\max_{|e|\le\varepsilon}e^{\top}\mathsf J_Me,\\
\mathcal E_{M+1}^{\mathrm{poly}}&\le\mathcal E_M^{\mathrm{poly}},&
\mathcal E_M^{\mathrm{poly}}&\downarrow
 \mathcal E_\infty^{\mathrm{poly}}:=\max_{e\in\mathcal Z}e^{\top}A^{-1}e.
\end{aligned}
$$

Set inclusion gives the coordinate-box comparison, and $\mathsf J_{M+1}\preceq\mathsf J_M$ makes each fixed vertex value nonincreasing. Finitely many vertices and $\mathsf J_M\to A^{-1}$ give the limit. Preprocessed vertices can be reused throughout the Gram updates; changing the anchor intervals requires reconstructing the set.

This feeds directly into the energy-splitting certificate in M.5. Retain its $g,B,T,r_M,w_*$ and put

$$
\begin{aligned}
u_M&=\min\{g^{-1},\operatorname{tr}\mathsf J_M\},&
\mathcal F_M&=\widehat q^{\top}\mathsf J_M\widehat q,\\
\|Tr_M-w_*\|_2^2&\le\mathcal S_M^{\mathrm{poly}}
 :=\mathcal E_M^{\mathrm{poly}}+\frac{Bu_M\mathcal F_M}{M}.
\end{aligned}
$$

Indeed, the polygon maximum controls the inverse energy of the anchor error, while the second term controls the omitted Gram energy. Both terms are nonnegative and nonincreasing, and the second tends to zero, so the certificate decreases to $\mathcal E_\infty^{\mathrm{poly}}$. For any computed $M_0\ge3$ and rational tolerance $\eta>0$, an explicit stopping budget is

$$
\begin{aligned}
\Delta_0&=\eta^2-\mathcal E_{M_0}^{\mathrm{poly}}>0,\\
M\ge M_0,\qquad M&\ge\frac{Bu_{M_0}\mathcal F_{M_0}}{\Delta_0}
\quad\Longrightarrow\quad\mathcal S_M^{\mathrm{poly}}\le\eta^2.
\end{aligned}
$$

The tail term is at most $Bu_{M_0}\mathcal F_{M_0}/M$. Whenever $\eta^2>\mathcal E_\infty^{\mathrm{poly}}$, such a strict margin appears after finitely many steps. This controls the worst energy over the certified set; it supplies no lower bound on the actual anchor error, dimension-uniform spectral gap, or original trial sequence attaining the sharp constant.

::: {.example #ex-appm-nyman-planar-six-vertices title="Three energy comparisons for an actual Nyman hexagon (Manual derivation)"}
Take $J=2$. The interval $2/3\le\log2\le25/36$ gives $m_1=49/72$ and $h_1=1/72$, hence

$$
\widehat q=\begin{pmatrix}31/144\\49/216\end{pmatrix},\qquad
\mathsf J_4=\frac1{31}\begin{pmatrix}336&-216\\-216&378\end{pmatrix}.
$$

The nonzero generators lie, in order, along the horizontal axis, slope $2/3$, and vertical axis. Only the following three points need checking; their negatives give all three remaining vertices.

| Point | Coordinates | Inverse energy |
| --- | --- | --- |
| $w_0$ | $(-19/144,-37/216)$ | $689/2976$ |
| $w_1$ | $(17/144,-37/216)$ | $2353/2976$ |
| $w_2$ | $(19/144,-35/216)$ | $2401/2976$ |

Thus $\mathcal E_4^{\mathrm{poly}}=2401/2976$. The box with the same midpoint and coordinate widths has maximum $7691/8928$, larger by $61/1116$. These three rational comparisons compute the exact maximum over the entire correlated-error hexagon. The matrix comes from the actual Nyman basis; the conclusion remains a **manual derivation, not separately checked in Lean**.
:::
