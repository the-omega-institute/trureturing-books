# Clock Tomography with an Unknown Fixed Axis Ratio

[The fixed-axis-ratio question in meridian clock tomography](appendix-a-meridian-clock-tomography.md#ou-forward-clock-lorentz-fixed-axis-ratio)

`MODEL / ARGUED` Put $\tau=s+t$, $A=z(\tau)(1+\lambda)$, $B=z(\tau)(1-\lambda)$, and $D=dzw$, with unknown constant $|\lambda|\le\lambda_0<1$. Keep the previous range and smoothness assumptions on $z,w$. Use widths $h_z=(\eta/(d^2L))^{1/(\beta+1)}$ and $h_w=(\eta/(dL))^{1/(\beta+1)}$. Three long and two short comparisons attain the same optimal errors $R_z,R_w$ and estimate $\lambda$ to error $O(R_w)$.

At direction ratio $t$ write $q_t=1+\lambda(2t-1)$, $x_t=t(1-t)$ and $U_t=G_t/(dx_t)$. Within each cell compare a straight segment with a gated axis route whose gate $\chi$ has target duty $t$ and matches moments through degree $k$. Both reach the same cell endpoint. Applying the sign weight gives the integral of $G_t$ plus the integral of $(t-\chi)(A-B)$. At total width $h$ and maximum cell width $h/m$, the latter has order at most $Lh(h/m)^\beta$. Use $m=\lceil d^{-2/\beta}\rceil$ in long comparisons and $m=\lceil d^{-1/\beta}\rceil$ in short ones.

Take all three long readings at $t=1/4,1/2,3/4$ with the same width. Let $\ell$ be the second difference and $Q_i=1/U_i$. The identity $wQ_i=q_i+dx_iU_i/(2z)$ gives
$$
zw=\frac{\ell(xU)}{2\ell(Q)/d},\qquad
z=(zw)Q_2-\frac{d\,x_2U_2}{2}.
$$
Strict concavity of the direct-minus-broken defect bounds $\ell(Q)/d$ away from zero on the parameter range. The common sign weight preserves the leading cancellation. Write $U_i=w/q_i+dV_i$, with uniformly smooth $V_i$ even as $d$ tends to zero. For signed averages indicated by bars,
$$
\frac{1}{\overline U_i}
=\frac{q_i}{\overline w}
-d\frac{q_i^2\overline V_i}{\overline w(\overline w+dq_i\overline V_i)} .
$$
The second difference kills the first term exactly. Bias from the other averages is $O(Lh_z^\beta)$ after the difference is divided by $d$. Including gate error and observation noise gives $O(Lh_z^\beta+\eta/(d^2h_z))$ error in $z$.

The two short readings at the outer directions give $U_1,U_3$ to error $O(R_w)$. Solve $w-\lambda(2t_i-1)U_i=U_i+dx_iU_i^2/(2z)$ for $w,\lambda$. The coefficients of $\lambda$ have opposite signs and magnitudes bounded below. Error in $z$ enters with an $O(d)$ factor, leaving error $O(R_w+dR_z)=O(R_w)$ in both. The subclass $\lambda=0$ gives the same lower bounds for $z,w$.
