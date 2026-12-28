# Exact native clock lifts at fixed endpoints

The limiting native clock configurations have different relations to the endpoint height. This appendix determines which shapes extend to exact body-metric right joins and the exact full-span reset clock. [Finite-station constraints](appendix-a-native-rh-finite-stations.md)

## Terminal slack for the nondegenerate native clock limit {#ou-rh-thin-native-nondegenerate-lift}

The sole nondegenerate real orbit from the saturated chart has an exact lift to body-metric double-right routes at the prescribed signed endpoints and exact full-span clock when the normalized terminal slack exceeds a second threshold. If that slack tends to a finite number $L$, the threshold lies in $(43.92100,43.92101)$. Below it no route converges to the nondegenerate orbit. Above it the representative chart gives two solutions for every sufficiently short span. The lifts also exist for logarithmically growing slack. They have total body length asymptotic to the nondegenerate normalized length $1.15263\ldots\,\alpha$.

Use the representative $A,B,C$ identified by the real quintic chart. Put $u=(x,y,1)$, let $t_i=(A_i-I)u/|(C-I)u|$ for $A_i=I,A,B,C$, and write $n=t_3$, $v_i=t_i\cdot n$, and $t_i^\perp=t_i-v_i n$. Let $\epsilon=\sqrt{2(1-c)}$. The signed native normals have common real part chosen for unit norm, with imaginary parts $\epsilon A_i u/|(C-I)u|$. Their direct overlap is exactly $c$, and the normal overlap on any pair is exactly $1-\epsilon^2|t_i-t_j|^2/2$.

Let $S,T$ be the unit endpoint sum and difference, respectively. If the perpendicular height-axis component has length $\xi$, its coordinates on $S,T$ are $\epsilon\sqrt{1-\xi^2}/2$ and $\sqrt{1-\epsilon^2/4}\sqrt{1-\xi^2}$. Choose an endpoint-perpendicular orthonormal frame whose imaginary part tends to a frame of $n^\perp$. Describe the perpendicular height component as $\epsilon^2 M$ in that frame. The coefficient of $\epsilon^3$ in the $i$-th height is
$$
h_i=\epsilon v_i+\epsilon^3 B_i+O(\epsilon^5),\qquad
B_i=\tfrac18 v_i-\tfrac14|t_i|^2+M\cdot t_i^\perp.
$$
Indeed the endpoint-difference pairing of the $i$-th vertex equals $\epsilon(v_i-1/2)$. Its endpoint-sum pairing is the sum of its two endpoint overlaps divided by $2\sqrt{1-\epsilon^2/4}$. These identities give the constant part of $B_i$; the product with the perpendicular height-axis component gives its linear term. The estimates are local analytic expansions for bounded $M$.

Set $a_i=t_i-t_{i-1}$, $s_i=|a_i|^2$, and $w_i=v_i-v_{i-1}$. Consider the three residuals consisting of the full clock product minus $c$ and the two body-angle numerators. Divide them by $\epsilon^2$. Their constant terms are the normalized leading clock and leading body polynomials from the preceding section. The coefficient of $\epsilon^2$ in the clock residual is $\sum_{i<j}s_i s_j/4$. Write $\gamma=R_*-1$ and $\gamma_2=\gamma+R_*/(2\mu)$. The coefficient in the residual at join $i$ is
$$
\frac{s_i s_{i+1}}4+
\gamma\bigl[w_i(B_{i+1}-B_i+s_{i+1}v_i/2)
            +w_{i+1}(B_i-B_{i-1}-s_i v_i/2)\bigr]
+\gamma_2 v_i^2w_iw_{i+1}.
$$
The first term expands the round cosine product. The remaining terms expand the two unnormalized height velocities and the even meridional correction factor, whose expansion is $\gamma+\gamma_2h^2+O(h^4)$.

At the leading root, let $J$ be the $3\times2$ Jacobian in $x,y$ of the normalized residuals, and let $N=J_1\times J_2$ be the cross product of its columns. Taking the dot product with $N$ kills any first-order change of the seed direction. Denote the resulting constant and linear terms in the coefficient above by $C_0$ and $B_0\cdot M$. The exact rational isolating interval for the quintic root and outward-rounded evaluation give
$$
1.65202\cdot10^{-5}<|N_3|<1.65203\cdot10^{-5},\quad
1.10613\cdot10^{-5}<C_0<1.10614\cdot10^{-5},\quad
2.01476\cdot10^{-6}<|B_0|<2.01478\cdot10^{-6}.
$$
The replay uses finer enclosures to put $8|C_0|/|B_0|$ in the stated interval.

The nonzero minor $N_3$ allows the clock and the first angle equation to solve analytically for $x,y$. In the remaining equation the perpendicular height-axis coordinates may first be treated as an independent vector $\eta$. After elimination the residual, scaled by the nonzero Jacobian minor, has expansion $\epsilon^2 C_0+B_0\cdot\eta+O((\epsilon^2+|\eta|)^2)$. The construction is analytic in $\epsilon^2,\eta$: the height divided by $\epsilon$, the angle numerators divided by $\epsilon^2$, and the endpoint frame pairings have even expansions in $\epsilon$. Substituting $\eta=\epsilon^2 M$ and dividing by $\epsilon^2$ leaves the line equation $C_0+B_0\cdot M=0$ with a remainder $O(\epsilon^2(1+|M|)^2)$, along with the corresponding derivative bounds. Since $\rho/\epsilon^2\to1/8$, normalized terminal slack $L$ gives a circle of radius $L(1+o(1))/8$ in $M$. A transverse line-circle intersection continues to an exact solution. Below the critical radius the line misses the circle by a positive distance. For $L=O(\ell)$ tending to infinity, parameterize the circle near each intersection by the coordinate parallel to $B_0$. The derivative of the remaining equation in this coordinate tends to $|B_0|$, and the residual remainder tends to zero uniformly. This again gives two exact nearby lifts. They exhaust this chart because any solution must have the same parallel coordinate to within $o(1)$. For bounded slack near the threshold, the solution curve has a unique nondegenerate local minimum of the squared radius, giving an analytic finite-span threshold with correction $O(\epsilon^2)$.

The height axis and the two signed endpoints in the constructed chart have the specified Gram entries, so one common orthogonal map registers all three. The leading nondegenerate shape stays acute at short spans. The induced body length follows from the positive chord lengths in the limiting waist metric.
