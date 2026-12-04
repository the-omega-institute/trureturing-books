# Exact Calibration at the S-Arc Junction

## Exact dilation and radial phase from three marked Hopf vectors {#ou-exact-three-vector-s-arc}

On either side of the zero-pi join, the chart dilation $R>0$ gives $x=eR\sin^2(2s)$ and $|z|^2=R^2\sin^2(2s)$, where $s$ is signed planar arclength, $z=x+{\rm i}y$, and $e=\operatorname{sgn}s$. The unit Hopf vector satisfies
$$N_i-eRN_k=1.$$
Indeed $N_i=(1-|z|^2)/(1+|z|^2)$ and $N_k=-2x/(1+|z|^2)$. Thus each side lies in a circle plane at distance $(1+R^2)^{-1/2}$ from the origin.

Let $X_0$ be the observed join and $X_1,X_2$ two distinct nearby reports on the same side. They can share an unknown spatial rotation and can have independent right fiber phases. The Hopf vectors ignore those phases. Put $W=(X_1-X_0)\times(X_2-X_0)$ and $c=|W\cdot X_0|/|W|$. The points are noncollinear because they are distinct points of one circle. Their normal recovers $R=\sqrt{1-c^2}/c$ exactly. The times can come from any increasing clock because the fit uses the plane alone.

From either nonzero report $X$, put $D=|X-X_0|$, $\rho=D/\sqrt{4-D^2}$ and $u=\arcsin(\rho/R)$ in the near-join branch. The radial-loop circulation and horizontal holonomy are
$$
\Phi=u-\frac{\arctan(\sqrt{1+R^2}\tan u)}{\sqrt{1+R^2}},
\qquad \exp(-{\rm i}\Phi).
$$
The chord reads $\rho=|z|=R\sin u$. On either outward side the Hopf connection form is $(x\,dy-y\,dx)/(1+|z|^2)=R^2\sin^2u\,du/(1+R^2\sin^2u)$. The radial return keeps the argument constant. Integration gives the displayed formula.

For samples at $0,eh,2eh$ with $s(t)=v t+o(t)$ and $v>0$, the optimal deterministic error orders under Euclidean sample noise $\delta\le c_0h^2$ are $\delta/h^2$ for $R$ and $\delta h$ for $\Phi$, with $R,v$ in positive compact ranges. The one-sided jets are $V=4Rj$ and $A_e=-16R^2 i-16eRk$. Consequently $W=\tfrac12s_1s_2(s_2-s_1)V\times A_e+o(h^3)$ has magnitude comparable to $h^3$. Noise changes it by $O(\delta h+\delta^2)$, giving the stated error in its unit direction and in $R$. The phase formula can also be written as $\int_0^\rho w^2/((1+w^2)\sqrt{R^2-w^2})\,dw$. Its partial derivatives in $R,\rho$ have orders $O(h^3),O(h^2)$. For the lower bounds, vary $R$ using clocks $s_R(t)=v_{\rm obs}t/(4R)$ with the same observed first derivative. Their triples differ by $O(|\Delta R|h^2)$, while the phases differ by a constant times $|\Delta R|h^3$ for sufficiently small $h$. Midpoint perturbations give both lower bounds. A join and just one observation leave $R$ undetermined because nearby $R$ give the same chord after choosing $s=e\arcsin(\rho/R)/2$ and rotating about the join.

The join can itself be read from five unmarked reports with known side labels. Use three on one side to recover its oriented unit normal $n_+$ and positive offset $c$. For the other two points $Y_1,Y_2$, solve $n_-\cdot Y_1=n_-\cdot Y_2=c$ and $n_-\cdot n_+=2c^2-1$. The latter equality comes from the two rotated normals $(i\mp Rk)/\sqrt{1+R^2}$. The linear equations are nonsingular sufficiently near the join. After subtracting the first two rows and dividing by their arclength separation, the limiting rows are the rotated $i,4Rj,n_+$, whose determinant is nonzero because $n_+$ has a nonzero $k$ component. This gives the join vector $(n_++n_-)/(2c)$ and the same radial-phase readout. [Exact rational plane and chord replay](../replay/zero-pi-join-exact-three-vector-calibration.py)

Four unmarked vectors suffice when the two reports on each labelled side approach the join with separated nonzero scaled tangent offsets $a,b,-c,-d$, with $0<a<b$ and $0<c<d$. Restrict possible scales to a fixed positive compact interval. In the true frame the report of tangent offset $v$ has expansion $i+vj+(-i-e k/R_0)v^2/2+O(v^3)$ on side $e$. For a candidate scale $|u|$, each side's two plane equations intersect the normal sphere of radius $\sqrt{1+u^2}$ in two branches. Using the first sample row and the divided difference of the two rows, the limiting rows are $i,j$, so the branches tend to $i\pm |u|k$ and are uniformly transverse. A compatible pair must take opposite branches since its dot product must be $1-u^2$. Use signed $u$ so that the branch normals $M_e$ tend to $i-euk$.

Write $S_e$ and $B_e$ for the sum and product of the two observed tangent offsets divided by $h$, and set $S=S_++S_-$, $B=B_++B_-$, $g=(u/R_0-1)/2$. Subtracting each side's two plane equations and then substituting one gives
$$
(M_e)_j=-ghS_e+O(h^2),\qquad (M_e)_i=1+gh^2B_e+O(h^3),\qquad (M_e)_k=-eu+O(h^2).
$$
For $J=(M_++M_-)/2$ the exact tangency condition is $|J|=1$. Its expansion is $(|J|^2-1)/h^2=gB+g^2S^2/4+O(h)$, and $J_j/h=-gS/2+O(h)$. The second candidate limiting root, if $S\ne0$, would put the join at $2B/S$. For $S>0$ this is greater than $2ab/(a+b)\ge a$. For $S<0$ it is less than $-2cd/(c+d)\le-c$. A nearby compatible join must project between the two labelled sides because their tangent projection is monotone there. Thus all compatible candidates approach the true $u=R_0$. The derivative of the scaled root equation there tends to $(ab+cd)/(2R_0)>0$ by the transverse normal formula. The true root is therefore unique for sufficiently small $h$.

Three unmarked reports cannot jointly recover the scale and join under the same model. For a two-plus-one split, choose the two-report normal branch at each nearby radius $u$. The other normal $M$ solves $M\cdot Y=1$, $|M|^2=1+u^2$ and $M\cdot M_+(u)=1-u^2$. The gradients $Y,2M,M_+(u)$ are independent at the true pair since the normals span the radial-normal plane and $Y$ has nonzero tangent component. The implicit function theorem yields identical three-report data for a local continuum of radii. Three on one side determine its plane, along which the join can move.

The local four-point reconstruction has errors $O(\delta/h^2)$ in radius, $O(\delta/h)$ in join position and $O(\delta h)$ in radial phase for $\delta\le c_0 h^2$. With normalized noisy reports the first row of each plane fit changes by $O(\delta)$, and its divided difference by $O(\delta/h)$. The transverse norm intersection then gives normal errors $O(\delta/h)$. The first plane row and the fixed norm improve the radial and normal component errors to $O(\delta)$, using that the tangent component is $O(h)$. The same bounds hold for the radius derivatives. Thus the squared norm residual and its radius derivative change by $O(\delta)$, which costs $O(\delta/h^2)$ in its scaled root equation. The join's radius derivative is $O(h)$, giving the stated join error. The chord and phase derivative bounds above give $O(\delta h)$ for phase. The marked two-radius family yields the same lower error orders for radius and phase on the four separated sample times.

For rational input coordinates the four-point reconstruction uses a polynomial of degree at most four. For each pair $(X_1,X_2)$ set $p=(X_1+X_2)/(1+X_1\cdot X_2)$ and $d=X_1\times X_2$. Its normals with offset one are $p+s d$. Set $Q=1+u^2$, $U_\pm=(Q-|p_\pm|^2)/|d_\pm|^2$, $A=p_+\cdot p_--2+Q$, $B=d_+\cdot p_-$, $C=p_+\cdot d_-$ and $E=d_+\cdot d_-$. The signed equation is $A+Bs+Ct+Est=0$ with $s^2=U_+$ and $t^2=U_-$. Squaring after grouping the $t$ terms and then eliminating $s$ yields
$$
\big[A^2+B^2U_+-U_-(C^2+E^2U_+)\big]^2
-4U_+(AB-U_-CE)^2=0 .
$$
Evaluate the signed equation and side constraints at the candidate roots. The local uniqueness proof selects the exact reconstruction. [Rational quartic replay](../replay/zero-pi-join-exact-three-vector-calibration.py)

The four-point join error is sharp for an unknown monotone clock. Rotate the whole path in the $i,j$ plane through $\tau$ and replace every observed tangent arclength coordinate $v$ by $v-\tau$ on its own side. For $|\tau|\le c h$ the signs and the within-side orders remain valid. If $K$ generates the rotation, then $KN_e(0)=N_e'(0)$, so the derivative of the changed sample with respect to $\tau$ is $O(h)$ near the join. The join itself moves by order $|\tau|$. Taking $|\tau|$ of order $\delta/h$ and using midpoint perturbations proves the lower bound.

For this family of S-arc germs, $R$ completely classifies the images up to common rotation, regular increasing changes of clock and pointwise right fiber phase. The circle-plane distance proves necessity. For sufficiency align the reference frames and compare equal signed planar arclengths using the inverse clocks. Equal Hopf vectors then have unit lifts that differ by a right unit complex factor, because their quotient commutes with $i$. If reversal is permitted, $N_R(-s)$ is obtained by a half-turn about the join axis.
