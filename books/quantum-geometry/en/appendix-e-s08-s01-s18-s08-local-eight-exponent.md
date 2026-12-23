# E.8.1.18.8 An eleven-thirds rate near the pinned endpoint {#local-eight-page-exponent}

**Manual derivation with an integer interval certificate.** Let $e_b$ denote the critical defect and $u_b$ its pinned height. The value $u_b$ is the unique root in $(0,1)$ of the cubic below. For defects $e$ increasing to $e_b$, the pinned radius $r(e)$ has cosine $u>0$.

$$
 \begin{aligned}
  2u_b^3-5u_b^2-2u_b+1&=0, & \cos e_b&=-\frac{1+u_b}{3-u_b},\\
  \tau&=\cos e-\cos e_b, & u&=\cos r(e),\\
  1-2(u/K)^2&=u, & K&=\cos(e/2).
 \end{aligned}
$$

For page $i$ write $P_i,Q_i,S_i,T_i$ for its four unit-quaternion centers. With the first shared potential fixed at $1$, write $W$ for the second. The best private score is $F_i(W)$, the common height is $B(W)$, and the height gap for the full sphere of shared potentials is $G$.

$$
 \begin{aligned}
  F_i(W)&=\max_{|y|=|z|=1}\min\{y\cdot P_i,\ y\cdot WQ_i,\ z\cdot S_i,\ z\cdot WT_i,\ y\cdot z\},\\
  B(W)&=\min\{\operatorname{Re}W,F_1(W),\ldots,F_8(W)\},\\
  G&=\max_{|W|=1} B(W)-u .
 \end{aligned}
$$

The pinned-height formula and the center coordinates are from the four-terminal calculation. [Pinned height and private fits](appendix-e-s08-s01-s18-s01-four-terminal.md#four-terminal-cubic-coefficient)

Measure the angle of $W$ from $1$. The closed cap used here is

$$
 \{W=\exp X:\ X\in\operatorname{Im}\mathbb H,\ |X|\le v_0\}
 =\{W:\ |W|=1,\ \operatorname{Re}W\ge7/9\},
 \qquad v_0=2\arcsin(1/3).
$$

There is a family of physical eight-page books of defect exactly $e$ whose maximum height on this cap satisfies

$$
 \max_{0\le |X|\le v_0} B(\exp X)
   =u+g_{\mathrm{loc}}\tau^{11/3}+o(\tau^{11/3}),\qquad g_{\mathrm{loc}}>0 .
$$

The same family admits a turn outside the cap that raises the height above $u$ by at least a fixed positive amount. The common line of the two limiting planes constrains the turns in the cap that all eight pages can fit.

## Frames and exact face defects

Put $\epsilon=\tau^{1/3}$ and choose an oriented orthonormal imaginary quaternion basis $(e_x,e_y,n)$ with $e_xe_y=n$. Write $\operatorname{unit}$ for normalization and set $(c_\phi,s_\phi)=\operatorname{unit}(57790,81610)$, $e_\phi=c_\phi e_y+s_\phi n$. The three early limiting axes lie in the plane $\mathcal Q=\operatorname{span}(e_x,e_y)$, and the middle and terminal limiting axes lie in $\mathcal P=\operatorname{span}(e_x,e_\phi)$. Normalize the two integer pairs in each row to obtain the limiting cap angle $(c,s)$ and roll $(c_\omega,s_\omega)$.

| Page | Cap angle | Roll |
| ---: | ---: | ---: |
| 1 | (21895, 97574) | (27118, -96253) |
| 2 | (-99975, 2253) | (-99359, 11306) |
| 3 | (-1909, -99982) | (8164, 99666) |
| 4 | (1, 0) | (67366, 73904) |
| 5 | (48559, 87418) | (-73636, -67658) |
| 6 | (-55466, -83208) | (-62500, -78063) |
| 7 | (53573, -84439) | (-65023, -75974) |
| 8 | (-53573, 84439) | (66388, 74784) |

For $r_i=e_y$ on $i\le3$ and $r_i=e_\phi$ on $i\ge4$, set

$$
 \begin{aligned}
 \mathbf a_i^*&=ce_x+sr_i,\\
 b_i^*&=c_\omega(-se_x+cr_i)+s_\omega(e_x\times r_i),\\
 N_i^*&=-\mathbf a_i^*\times b_i^* .
 \end{aligned}
$$

The three cyclic determinants in each triple are strictly positive, so each triple positively spans its plane. The terminal axes are opposite. The limiting axis of page $4$ lies on the common line, and $\xi=(b_4^*\cdot n)^2-(N_4^*\cdot n)^2>0$. Take the actual cap axes $\mathbf a_i$ to be $\operatorname{unit}(\mathbf a_i^*-\epsilon n)$ on the early pages, $\operatorname{unit}(e_x+M\epsilon e_\phi)$ on page $4$, and $\mathbf a_i^*$ elsewhere. Project $b_i^*$ onto $\mathbf a_i^\perp$ and normalize to obtain $b_i$. Put $I_i=-\mathbf a_i$ and $N_i=I_i b_i$.

Set $\psi_i=A\epsilon^6$ on the early pages, $B\epsilon^8$ on the middle pages, and zero on the terminal pages. We choose the constants $A,M,B$ in that order below. With $k=\cos e$ and $K=\cos(e/2)$, solve for $m$ near $K$ on each page.

$$
 \begin{aligned}
 b_m&=\sqrt{1-m^2}, & d&=\frac{k+m^2}{1-m^2},\\
 D&=\sqrt{(1-d)/2}, & E&=\sqrt{(1+d)/2},\\
 (2m^2-1)\sqrt{1-\psi_i^2}+2mb_mD\psi_i&=k .
 \end{aligned}
$$

At $\psi_i=0$ the derivative of the left side with respect to $m$ is $4K>0$, giving a unique nearby root. Put $U=DI_i+Eb_i$, $V=-DI_i+Eb_i$, and $R_i=\sqrt{1-\psi_i^2}+\psi_i I_i$. The four centers are

$$
 (P,Q,S,T)=\bigl(m+b_m U,\ R_i(m-b_m U),\ -m+b_m V,\ R_i(-m-b_m V)\bigr).
$$

All four are unit quaternions. Give the spokes from vertex $0$ unit gain and place gains $QP^{-1},PS^{-1},ST^{-1}$ on the oriented rim edges $12,23,31$, respectively. Use the inverse gain on each reversed edge. The private vertex potentials $x_2=yP_i^{-1}$ and $x_3=zS_i^{-1}$ give the five cosines defining $F_i(W)$. The four face cosines are $P\cdot Q$, $S\cdot T$, $P\cdot S$, and $Q\cdot T$. The scalar equation makes the first two equal to $k$, and the last two both equal $-m^2+b_m^2d=k$. Each face angle is therefore exactly $e$ for every sufficiently small positive $\tau$, since face angles use $\arccos$ on $[0,\pi]$. Any rational $A,M,B$ satisfying the strict bounds below give a semialgebraic family by the root selection and normalizations above. [The axial shift and the exact face equation](appendix-e-s08-s01-s18-s01-four-terminal.md#four-terminal-cubic-coefficient)

## The two private branches and the shared endpoint scale

Write $W=\exp X$ and $v=|X|$. Near $W=1$, the four-terminal calculation gives the exact optimum $F_i=\max(F_{i,+},F_{i,-})$ from a weak branch $F_{i,+}$ and a strong branch $F_{i,-}$. Use its critical constants $\lambda,\beta,\kappa$. Divide its weak slope coefficient in $e_b-e$ by $2K_bH_b$ to obtain $\mu>0$, the weak slope coefficient in $\tau$, where $K_b=\cos(e_b/2)$ and $H_b=\sin(e_b/2)$. [Private branch calculation](appendix-e-s08-s01-s18-s01-four-terminal.md#four-terminal-cubic-coefficient)

In the actual page frame, the quadratic form is

$$
 q_i(X)=(N_i\cdot X)^2-(b_i\cdot X)^2-\kappa(\mathbf a_i\cdot X)^2 .
$$

For $\sigma_i=\arcsin\psi_i$, the reference page uses the four centers with the left shift $R_i$ removed from $Q_i,T_i$, keeping the chosen $m$ and frame. Its shared turn is $WR_i$. Since $\sigma_i=\psi_i+O(\psi_i^3)$, the logarithm near $W=1$ satisfies

$$
 \log(WR_i)=X-\sigma_i\mathbf a_i+O(\psi_i v).
$$

The reference pinned height shifts by $-\lambda\psi_i/2+O(\tau\psi_i+\psi_i^2)$. The two branch expansions therefore hold uniformly as $\tau,v,\psi_i$ tend to zero together.

$$
 \begin{aligned}
 F_{i,+}-u&=-\lambda\psi_i/2+(\mu+O(\tau))\tau\,\mathbf a_i\cdot X
              +\beta q_i(X)+R_{i,+},\\
 R_{i,+}&=O\bigl(\tau\psi_i+\psi_i^2+\psi_i v+(\tau+\psi_i)v^2+v^3\bigr),\\
 F_{i,-}-u&=\lambda\psi_i/2-(\lambda+O(\tau))\,\mathbf a_i\cdot X+R_{i,-},\\
 R_{i,-}&=O(\tau\psi_i+\psi_i^2+\psi_i v+v^2).
 \end{aligned}
$$

The $O(\psi_i v)$ term includes the shift's $O(\psi_i)$ change in the weak slope. The expansions use orthonormal coordinates on each page and remain uniform as the frames rotate. At the pin the shifted pages have slack $\lambda\psi_i/2+o(\psi_i)$, and the terminal slacks are zero. The three groups thus have slack orders $2$, $8/3$, and $+\infty$. On a sufficiently small neighborhood, $|R_{i,+}|\le\lambda\psi_i/6+\eta v^2$ for any fixed $\eta>0$. Choose an ample rational $\chi>0$ so that the strong branch is at most $u+\lambda\psi_i-\Lambda(\tau)\mathbf a_i\cdot X+\chi v^2$, where $\Lambda(\tau)=\lambda+O(\tau)\ge\lambda/2$.

On the closed cap put $w=\tan(v/2)$ and, for $v>0$, $t=X/v$. Each direction chart fixes one coordinate to $+1$ or $-1$, ranges the other two over $[-1,1]$, and normalizes the vector. The replay covers $0\le w\le1/\sqrt8$ in six closed direction charts. On every box it finds a page whose limiting cap projection $c=\mathbf a_i^*\cdot t$ and three weighted two-column margins are all at least $10^{-14}$. Thus for each $0<v\le v_0$, some limiting private height is strictly below $u_b$. At $w=0$ the second margin reduces to

$$
 \frac{c}{\rho}\bigl(c^2+5p^2-q^2/\kappa\bigr)
 \ \le\ -\frac{c}{\rho\kappa}\,q_i^*(t),\qquad
 \rho=h_b/j_b,\quad p=b_i^*\cdot t,\quad q=N_i^*\cdot t .
$$

Here $q_i^*$ uses the limiting frame, $h_b^2=(1+u_b)/2$, $j_b^2=(1-u_b)/2$, and $5\kappa<1$. Every direction therefore has a page with $c\ge10^{-14}$ and $q_i^*(t)\le-d_*$, where $d_*=\rho\kappa\,10^{-14}$ suffices. [Weighted two-column bound at the critical angle](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

Compactness and continuity force $v\to0$ for every endpoint in the cap with height at least $u$. Fix $0<\eta\le\min(\beta d_*/4,\beta\xi/4,1)$. On the selected page the current quadratic form satisfies $q_i(X)\le-d_*v^2/2$ and the current cap projection stays uniformly positive. If $v\ge C_0\tau$ with rational $C_0>1+16\mu/(\beta d_*)$, the weak branch is bounded above by $u-\lambda\psi_i/3+2\mu\tau v-\beta d_*v^2/4<u$. The strong branch also lies below $u$, since $\psi_i=O(\tau^2)$ and $v^2$ are both $o(v)$. It remains to consider $v\le C_0\tau$.

Choose rational $A$ with $\lambda A/3>2\mu C_0+(\beta+1)C_0^2$. The three early weak branches then lie below $u$ throughout that range. For $B(\exp X)\ge u$ the early strong bounds give

$$
 \epsilon z+C_E\epsilon^6\ge0,\qquad
 |\pi_{\mathcal Q} X|\le K_{\mathcal Q}(\epsilon z+C_E\epsilon^6),\qquad z=n\cdot X .
$$

Here $\pi$ denotes orthogonal projection. Take rational $C_E>4(A+\chi C_0^2/\lambda)$ and $K_{\mathcal Q}>1/\min_{|t|=1,\ t\in\mathcal Q}\max_{i\le3}\mathbf a_i^*\cdot t$. Multiply the three strong inequalities by the axis normalization factor and apply the positive spanning bound for the early axes to obtain both estimates.

Choose rational $V_0>4(C_E+1)$. For $V_0\epsilon^5\le v\le C_0\tau$ the estimates imply $z\ge v/2$ and $|\pi_{\mathcal Q}X|\le2K_{\mathcal Q}\epsilon v$. Take rational $M>(16K_{\mathcal Q}+4)/s_\phi$ and set $J=M+2K_{\mathcal Q}$. For small $\tau$, page $4$ has $\epsilon v\le\mathbf a_4\cdot X\le J\epsilon v$. In this range $X/v$ tends uniformly to $n$, giving $q_4(X)\le-\xi v^2/2$. The strong branch falls below $u$ since $\psi_4+v^2=O(\epsilon^2)\epsilon v$. Completing the square bounds the weak surplus above by

$$
 -\lambda B\epsilon^8/3+2\mu J\epsilon^4v-\beta\xi v^2/4
 \ \le\ \left(-\lambda B/3+\frac{4\mu^2J^2}{\beta\xi}\right)\epsilon^8 .
$$

Take rational $B$ with $\lambda B/3>1+2\mu V_0+4\mu^2J^2/(\beta\xi)$ to exclude this range. The same $B$ forces all three middle weak branches below $u$ when $v\le V_0\epsilon^5$, since $\tau v\le V_0\epsilon^8$ and $v^2=O(\epsilon^{10})$.

## The local coefficient and a finite turn

At $W=1$, the six shifted pages have positive slack, the two unshifted pages have height $u$, and the shared edge has score $1$. Thus $B(1)=u$. Any remaining endpoint of height at least $u$ must satisfy the three middle strong inequalities. The current middle axes uniformly positively span the fixed plane $\mathcal P$, so $|\pi_{\mathcal P}X|=O(\epsilon^8)$. The two plane projections together control $|X|$. Combining this estimate with the early projection bound and absorbing $O(\epsilon v)$ gives $v=O(\epsilon^6)$. Every limit of $Y=\pi_{\mathcal P}X/\epsilon^8$ therefore lies in the compact triangle

$$
 \Delta_B=\{Y\in\mathcal P:\ \mathbf a_i^*\cdot Y\le B/2,\ i=4,5,6\}.
$$

Here $B$ is the middle shift amplitude. The bound $B/2$ comes from the strong pinned increment $\lambda B\epsilon^8/2+o(\epsilon^8)$. Select the terminal page with cap projection $|\mathbf a_7^*\cdot X|$. Its strong surplus is at most $O(v^2)$ and its weak surplus is at most $(\mu+O(\tau))\tau|\mathbf a_7^*\cdot X|+O(v^2)$. Since $v^2=O(\epsilon^{12})=o(\epsilon^{11})$, the normalized upper limit of the cap maximum is at most

$$
 g_{\mathrm{loc}}=\mu\max_{Y\in\Delta_B}|\mathbf a_7^*\cdot Y|
 =\frac{\mu B}{2}\max_{4\le i<j\le6}
   \frac{|\mathbf a_7^*\cdot(\mathbf a_i^*+\mathbf a_j^*)|}
        {1+\mathbf a_i^*\cdot\mathbf a_j^*}.
$$

The cap lines for $i,j$ meet at

$$
 Y_{ij}=\frac{B}{2}\,\frac{\mathbf a_i^*+\mathbf a_j^*}{1+\mathbf a_i^*\cdot\mathbf a_j^*}.
$$

Each intersection satisfies the third inequality by the strictly positive dependence of the axes. Conversely, for any fixed interior point $Y\in\Delta_B$ with $\mathbf a_7^*\cdot Y\ne0$, use the single endpoint $X=\epsilon^8Y$. All six shifted strong branches have strict positive surpluses of order $\epsilon^6$ or $\epsilon^8$. The terminal pages obtain gains of $\mu|\mathbf a_7^*\cdot Y|\epsilon^{11}+o(\epsilon^{11})$ and $\lambda|\mathbf a_7^*\cdot Y|\epsilon^8+o(\epsilon^8)$, respectively, and the shared cosine tends to $1$. Approaching a supporting vertex from the interior gives the matching lower bound. The triangle contains the origin in its interior, so $g_{\mathrm{loc}}>0$.

For the finite turn, use the original imaginary basis $(e_x,e_y,n)$ for the coordinates of $t$.

$$
 v=2\arctan w,\qquad
 w=\frac{7330666}{10000000},\qquad
 t=\operatorname{unit}(9971078,-742432,-162503),\qquad W=\exp(vt).
$$

Here $w>1/\sqrt8$, so the endpoint lies outside the closed cap. At $\tau=0$, the replay left multiplies the four moved centers $(P_i,WQ_i,S_i,WT_i)$ by $W^{-1/2}=\exp(-vt/2)$. It checks a pair of normalized integer vectors per page in the resulting symmetric coordinates, with components in the page basis $(1,I_i^*,b_i^*,N_i^*)$, where $I_i^*=-\mathbf a_i^*$. The shared cosine exceeds $u_b+1/80000$, and all five private cosines on every page exceed $u_b+39/100000$. Left multiplying both private vectors by $W^{1/2}$ returns them to the original frame. Continuity preserves the strict margins, giving the following bounds for every sufficiently small positive $\tau$.

$$
 G\ge B(W)-u>6\cdot10^{-6}.
$$

The same finite turn works for any arc whose normalized centers converge to these limiting centers. Whether the global optimization attains $11/3$, or whether any global supercubic arc exists, remains open.

Run the following command from the experiment repository root to check the two positive dependences, the roll gap, the closed cap, the triangle support, and the finite turn. Interval endpoints are rounded outwards in units of $10^{-14}$. [Exact interval replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/two-page-quaternion-check.py)

    python3 experiments/quantum-geometry/replay/two-page-quaternion-check.py --local-eight-exponent
