# Appendix E The CKM Transition Near Orthogonal Mass Lines

This focused dossier complements the quark-mixing and $C_3$-breaking analysis of [Chapter 8](ch08-flavor-hierarchy-and-ckm.md) (matching Pillar 4, Flavor Physics, in [Appendix B.5](appendix-b-known-physics-atlas.md)), deriving the uniform asymptotic scaling law as the angle between the top and bottom heavy mass eigenlines approaches orthogonality at $\pi/2$. [The Chapter 8 experiment and film](ch08-flavor-hierarchy-and-ckm.md) show how a mass frame rotates.

**The transition near orthogonal mass lines (hand derivation).** When the top–bottom angle is $\pi/2-\mu\varepsilon$ with $\mu>0$, choose an orthonormal basis of endpoint heavy lines $e_0,e_1$ and plane normal $e_2$. Rotate the entire down-type mass basis toward the up-type heavy line within their plane. After removing the common factor $\varepsilon$ from the middle eigenvalues, let $C,S$ be the off-diagonal entries of the two rank-one light blocks, and $p,p_2$ the up-type diagonal entries. Set $q=|C|^2$, $L=|(p-p_2)C|$, $k=(q-|S|^2-\mu^2)/\varepsilon^{2/3}$, and $x_+=\max(x,0)$. When both light couplings approach nonzero limits and the limiting up-type diagonal entries differ, the asymptotic formula is uniform for bounded $k$.

$$
\begin{aligned}
D_{\mathrm{plane}}-D_*&=\frac{\sqrt6\,\varepsilon^{7/3}}{2\sqrt q}
\left[\frac{(-k)_+^2}{4\mu^2}-m(k)\right]+O(\varepsilon^{8/3}),\\
m(k)&=\min_{s\ge0}\left\{\frac{(s^2-k)_+^2}{4\mu^2}-2Ls\right\}.
\end{aligned}
$$

Here $D_{\mathrm{plane}}$ is the minimum defect with the plane normal fixed, and $D_*$ allows all complex rotation eigenbases. The normal tilts by $O(\varepsilon^{4/3})$ in the original basis. Its linear benefit in the up sector competes with the quartic cost induced by the down sector. The bracket is strictly positive, and its minimizer in the quartic problem satisfies $s>\sqrt{k_+}$ and $s(s^2-k)=2\mu^2L$. Thus the planar penalty retains order $7/3$ across the leading angle-split cutoff, with a coefficient that varies continuously with the detuning. [Uniform matching bounds and matrix calculations](https://github.com/the-omega-institute/trureturing-books/issues/2033#issuecomment-7239259812)
