# Angle dependence at the fifth-root saturation radius {#ou-native-endpoint-angle-transition}

When the resolvent minimum aligns with the band endpoint in the two-target model, how does recovery at the fixed noise radius $E=B^{4/3}$ depend on the angle between the observation planes? We prove that the risk is uniformly comparable to $d\max\{\rho^{2/9},s_\theta^{1/5}\}$, where $\rho=g^3/B$. The angular contribution $ds_\theta^{1/5}$ meets the cubic contribution $d\rho^{2/9}$ at $s_\theta=\rho^{10/9}$. The [all-radius result](#ou-native-aligned-endpoint-all-noise) then determines recovery at every noise radius under $a_X\le C_a\rho^2$.

Keep the [two-target deterministic model](appendix-g-native-width-band-endpoint.md#ou-native-two-width-rate), the [finite-scale endpoint geometry](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-low-noise) and the legal radius $d$ from the endpoint appendix. The argument below is a written derivation. It retains the actual $H_X,M_X$ and target weights throughout, without replacing them by the limiting resolvent.

## Uniform order at the fixed radius {#ou-native-endpoint-angle-rate}

Fix a positive one-sided width band

$$
K=\{1+\sigma\tau:0\le\tau\le b_K\},\qquad
\sigma\in\{-1,1\},\qquad b_K>0.
$$

Keep the original model's two coalescing targets $y_i=x_i/X\to1$, gap $g=y_2-y_1>0$, shared real orthonormal frame and legal offset box. Require the actual finite-scale minimum to satisfy $r_*=1$, so $D=w=g$. Write

$$
\rho=\frac{g^3}{B},\qquad a_X=\frac Bg,\qquad
s=s_\theta=\sqrt{1-\cos\theta}\in(0,1],\qquad
E=B^{4/3},\qquad \xi=sE.
$$

Fix $C_a>0$ and the uniform finite-scale geometric constants listed in the next section. There are $\rho_0>0$ and $c,C>0$, depending only on these constants and $C_a$, such that every finite $X$ satisfying that geometry and the conditions

$$
0<\rho\le\rho_0,\qquad a_X\le C_a\rho^{10/9},
$$

obeys

$$
c d\max\{\rho^{2/9},s^{1/5}\}
\le \mathfrak R_X^{\mathrm{ad},2}(B^{4/3})
\le C d\max\{\rho^{2/9},s^{1/5}\}.
$$

The comparison is uniform over $0<s\le1$. Each original reading still has error at most $\xi$ separately in each plane. The risk allows at most two adaptive paired queries and measures offset error modulo one common sign. This is a two-sided estimate at finite $X$. The endpoint appendix proves the required geometry for sufficiently large $X$ in its model, with constants depending only on the fixed band and spectrum. The displayed conditions and fixed geometric constants uniformly control the small quantities used in the proof.

## Geometry and compatible fits used here {#ou-native-endpoint-angle-geometry}

Write $q=2Bp$. Legality is exactly $\mathcal L_X(q)\le2B$, and the offsets are $d_i=d\rho_i q(-y_i)/(2B)$. Here $\rho_i$ are the original signed target weights, distinct from the scalar $\rho$ on this page. For any two distinct widths put

$$
L=|r_2-r_1|,
\qquad h=I_{\{r_1,r_2\}}H_X,
\qquad W=\mathcal L_X(h).
$$

The [endpoint geometry](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise) gives

$$
cg\le W\le C,\qquad L\le C(g+W).
$$

All these affine interpolants have uniformly bounded coefficients and derivatives, and $H_X,M_X$ are uniformly positive and bounded. There is a tuned distance $L_0\asymp g$ whose interpolant with first width $1$ satisfies $W_{L_0}\asymp g$. For a fixed small distance $\tau_0>0$ inside the band we also have

$$
h_\tau=I_{\{1,1+\sigma\tau\}}H_X,
\qquad W_\tau\le C(g+\tau),
\qquad -\sigma h_{\tau_0}(-y_*)\ge c_0>0,
$$

where $w_*=1$. These are the previously proved finite-scale estimates. We use them here without repeating their curvature proof.

The upper bound queries $r_1=1$ first. A second distance $\tau>0$ means $r_2=1+\sigma\tau$. Set

$$
\ell_\tau(r)=H_X(r_2)\frac{r-1}{r_2-1},\qquad
q=ch_\tau+t\ell_\tau.
$$

The distance $L=\tau$ is always positive, while the denominator $r_2-1=\sigma\tau$ keeps its sign. In particular, $\ell_\tau(-y_i)$ has sign $-\sigma$ and $\mathcal L_X(\ell_\tau)\asymp1/\tau$. The normalized vectors satisfy

$$
Z_1=\frac{Y(1)}{H_X(1)}=n+cm,
\qquad Z_2-Z_1=tm,
\qquad |c|\le C a_X.
$$

The last bound follows by extrapolating a legal affine polynomial from its target values. Let $e$ be a weakest unit singular direction of the two-plane operator, and let $\Pi$ project onto $e^\perp$. The two strong singular values are at least one, so reconstruction has weak-coordinate error $O(E)$ and strong-coordinate error $O(\xi)$. Denote the first reconstructed vector by $\widetilde Z_1$ and define

$$
x=|e\cdot\widetilde Z_1|,
\qquad A=\sqrt{(\|\widetilde Z_1\|^2-1)_+}.
$$

Every compatible legal fit, with $\alpha=e\cdot Z_1$, satisfies

$$
\bigl||\alpha|-x\bigr|\le CE,
\qquad |A^2-c^2|\le C(xE+E^2+\xi).
$$

For the second estimate, expand the squared norm using $\|Z_1\|^2=1+c^2$. The weak-coordinate contribution is at most $C(xE+E^2)$, and the bounded strong coordinates contribute $O(\xi)$. Across fits, the strong first vectors and strong difference vectors each differ by $O(\xi)$. The ordinary difference-norm comparison also gives

$$
\bigl||t|-|t'|\bigr|\le CE.
$$

If the squared-pilot error is $\epsilon$ and $\epsilon/T^2$ is sufficiently small, then for $A>T$ orient every fit with $c>0$. We obtain $c\asymp A$ and $|c-c'|\le C\epsilon/A$. Use the [signed-crossing rule](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-cubic-window) from a base distance $v\ge L_0$ toward $\tau_0$. Explicitly, put $\Psi(\tau)=-\sigma h_\tau(-y_*)$. Use the base if $\Psi(v)\ge\kappa_0B/A$, and otherwise take the first distance attaining this threshold. Fix $\kappa_0\ge8$. A sufficiently large $T/B$ ensures that the crossing exists and gives

$$
L\ge v,\qquad W\le C(v+B/A),\qquad t,t'<0.
$$

Indeed, $ch(-y_*)$ and $\ell(-y_*)$ both have sign $-\sigma$, and the former has magnitude greater than $2B$. Legality forces $t<0$. Thus $|t-t'|\le CE$ in the same orientation. For $A\le T$, instead orient each fit with $t\ge0$, including zero.

## Upper bound {#ou-native-endpoint-angle-upper}

Put

$$
r=\max\{\rho^{2/9},s^{1/5}\},\qquad u=r^5,
\qquad z=C_1Br.
$$

Here $r$ is the risk scale, rather than a query width. First fix $M$ sufficiently large depending on $C_a$ and the geometric constants, then choose $C_1,C_0$. If $z\ge B$, the zero estimator has risk $d\le C_1dr$. Hence suppose $z<B$. The identities and finite hypotheses imply

$$
\begin{aligned}
g^2&=a_X\rho,
& B^{2/3}&=a_X\rho^{1/3},\\
B&\le C\rho^{13/6},
& E&\le C\rho^{26/9},\\
u&\ge\rho^{10/9},
& s&\le u.
\end{aligned}
$$

Consequently, uniformly in the angle,

$$
\begin{aligned}
\frac Eu&\le C\rho^{16/9}\le Cr^3,
&\frac Eu&\longrightarrow0,\\
\frac{B}{ur}&\le C\rho^{5/6}\longrightarrow0,
&\frac{B^{1/6}}r&\le C\rho^{5/36}\longrightarrow0.
\end{aligned}
$$

These limits serve only to choose a fixed $\rho_0$ for the finite inequalities below.

### Small first weak coordinate

If $x\le Mu$, for a fixed $M$, the squared-pilot error can be taken as $\epsilon=CuE$, since $E\ll u$ and $\xi=sE\le uE$. Choose

$$
v=\frac Ez=\frac{B^{1/3}}{C_1r},
\qquad T=C_0\frac zv.
$$

We have $v=o(1)$ and

$$
\frac vg=\frac{\rho^{-1/3}}{C_1r}\longrightarrow\infty.
$$

Thus the base width lies in the band, $v\ge L_0$ and $W_v=O(v)$. Since $E^3=B^4$ and $r^5=u$,

$$
BE^2\epsilon\le CBE^3u=CB^5u,
\qquad z^5=C_1^5B^5u.
$$

First fix $C_1$ sufficiently large, then fix $C_0$ sufficiently large. We obtain

$$
\frac{B\epsilon}{T^2}
=\frac{BE^2\epsilon}{C_0^2z^4}\le Cz,
\qquad \frac\epsilon{T^2}\ll1,
\qquad \frac TB=C_0C_1^2\frac{r^2}{B^{1/3}}\longrightarrow\infty.
$$

For $A\le T$, query the base and orient $t,t'\ge0$. The weighted fit diameter is at most

$$
C(vT+E/v)=O(z).
$$

For $A>T$, use the signed crossing above. Now $|c-c'|\le C\epsilon/A$, so $q-q'=(c-c')h+(t-t')\ell$ gives the diameter bound

$$
C\left(\frac Ev+\frac{v\epsilon}T+\frac{B\epsilon}{T^2}\right)=O(z).
$$

Here $E/v=z$ and $v\epsilon/T=(vT)(\epsilon/T^2)=O(z)$. This handles the small weak coordinate.

### Root comparison for a large first weak coordinate

If $x>Mu$, choose $M$ larger than the fixed constant in $|c|\le Ca_X\le CC_a u$. Then $|\alpha|\asymp x$ and $|\alpha|-|c|\ge cx$. We derive the improved difference comparison needed in this case.

For two fits whose $t,t'$ share a sign $\varepsilon\in\{-1,1\}$, write

$$
Z_1=\alpha e+U,
\qquad \Delta=Z_2-Z_1=ye+V_\perp,
\qquad t=\varepsilon\|\Delta\|,
\qquad U,V_\perp\perp e.
$$

Since $Z_1\cdot\Delta=ct$, the weak difference coordinate is a root of

$$
F(y)=\alpha y+U\cdot V_\perp
-\varepsilon c\sqrt{y^2+\|V_\perp\|^2}=0.
$$

The square root is $1$-Lipschitz in $y$, and hence

$$
|F(y)-F(y')|\ge (|\alpha|-|c|)|y-y'|\ge cx|y-y'|.
$$

Insert the second fit's root into the first equation. The weak first-coordinate discrepancy multiplies $|y'|\le|t'|$, the $c$ discrepancy multiplies $|t'|$, and the two bounded strong-vector discrepancies contribute $O(\xi)$. Therefore

$$
|F(y')|\le C\bigl((E+|c-c'|)|t'|+\xi\bigr),
$$

$$
|t-t'|\le C\frac{(E+|c-c'|)|t'|+\xi}{x}.
$$

The last step also uses $\|V_\perp-V_\perp'\|=O(\xi)$ and $x=O(1)$. At the unit-weight target, $|q'(-y_*)|\le2B$ and $|\ell(-y_*)|\asymp1/L$ give

$$
\frac{|t'|}{L}\le C(B+|c'|W).
$$

Here the squared-pilot error is $\epsilon=CxE$. Set

$$
v=\max\left\{L_0,\frac{\xi}{zx}\right\},
\qquad G=v+\frac Bx,
\qquad T=C_0\frac zG.
$$

Since $s\le u<x/M$, we have $v\le Cg+E/z$. Also

$$
\frac{g+E/z}{r}
\le C\left(\frac{B^{1/3}\rho^{1/3}}r+
\frac{B^{1/3}}{r^2}\right)=o(1),
\qquad \frac{B}{xr}\le\frac{B}{Mur}=o(1).
$$

Thus $G=O(r)$, $v=o(1)$, the base has $W_v=O(v)$, and $T/B$ is sufficiently large. Check the required pilot inequality $B\epsilon G^2\le Cz^3$ term by term. The $g$ contribution to the distance satisfies

$$
BxEg^2\le CBg^2E=C(B\rho^{2/9})^3\le Cz^3.
$$

The $B/x$ contribution satisfies

$$
BxE(B/x)^2=B^3E/x\le CB^3E/u\le CB^3r^3\le Cz^3.
$$

The $\xi/(zx)$ contribution satisfies

$$
BxE\left(\frac{\xi}{zx}\right)^2
=\frac{BE\xi^2}{z^2x},
\qquad
\frac{BE\xi^2}{x}=B^5\frac{s^2}{x}\le CB^5u\le Cz^5.
$$

Combine these terms using $(a+b+c)^2\le3(a^2+b^2+c^2)$. It follows that

$$
\frac{B\epsilon}{T^2}\le Cz,
\qquad \frac\epsilon{T^2}\ll1,
\qquad G\epsilon/T=O(z).
$$

The second bound follows by increasing the fixed $C_0$, since $z<B$. The third uses $G\epsilon/T=\epsilon G^2/(C_0z)\le Cz^2/B\le Cz$.

For $A\le T$, query the base and orient $t,t'\ge0$. We have $|c|+|c'|\le CT$ and $|c'|\le Cx$. The root comparison and legality inequality bound the weighted diameter by

$$
C\left(GT+GE+\frac{\xi}{xv}\right)=O(z).
$$

Indeed, $W_v|c-c'|=O(vT)$ and the difference term is bounded by $(E+T)(B/x+v)$. Also $GT=C_0z$, $GE=O(rE)=O(z)$ and $\xi/(xv)\le z$.

For $A>T$, orient $c,c'>0$ and use the signed crossing from $v$. It gives $W\le C(v+B/A)$, $L\ge v$, $t,t'<0$ and $|c-c'|\le C\epsilon/A$. Since $A\asymp|c'|\le Cx$,

$$
\frac{B+|c'|W}{x}\le CG.
$$

The root comparison now gives weighted diameter

$$
C\left(\frac{G\epsilon}{T}
+\frac{B\epsilon}{T^2}+GE+\frac{\xi}{xv}\right)=O(z).
$$

In either weak-coordinate case choose any compatible legal fit, which exists because the true model is compatible. Convert the diameter with the residue factor $d/(2B)$ to obtain the upper bound $Cdr$.

## Causal lower bound {#ou-native-endpoint-angle-lower}

The [existing causal cubic witness](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise) gives $d(g^2E/B^2)^{1/3}$ on $gB^2\le E\le B^2/g^2$. Here

$$
\frac{B^{4/3}}{gB^2}=\frac1{gB^{2/3}}>1,
\qquad \frac{B^{4/3}}{B^2/g^2}=\rho^{2/3}<1,
$$

so it supplies the lower bound $cd\rho^{2/9}$. This suffices when $s\le\rho^{10/9}$. For $s\ge1/4$, the [bounded-angle all-noise theorem](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise) gives $cd$ at this radius. Indeed, $g<B^{1/3}$ implies $E/g>B$, while $(BE^3)^{1/5}=B$, so its capped formula equals $B$. It remains to cover the closed interval

$$
\rho^{10/9}\le s\le1/4.
$$

Fix a sufficiently small $\kappa>0$ and put

$$
z=\kappa B s^{1/5},\qquad a=z^2/E.
$$

The following four scale relations control legality and the noise bounds

$$
\begin{aligned}
\frac as&=\kappa^2B^{2/3}s^{-3/5}
\le C\kappa^2\rho^{7/9},\\
\frac{ag}{z}&=\kappa\rho^{1/3}s^{1/5}
\le\kappa\rho^{1/3},\\
\frac{zB}{sE}&=\kappa B^{2/3}s^{-4/5}
\le C\kappa\rho^{5/9},\\
\frac E{zg}&=\kappa^{-1}\rho^{-1/3}s^{-1/5}
\longrightarrow\infty.
\end{aligned}
$$

The first and third power bounds use $B^{2/3}\le C\rho^{13/9}$ and $s\ge\rho^{10/9}$. Choose a unit $f\perp e$, with the same weakest unit direction $e$, and define tilted frames by

$$
\gamma_b=\sqrt{1-b^2},\qquad
n_b=be-\gamma_b f,\qquad m_b=\gamma_b e+bf,
\qquad V_0=n_s+a m_s.
$$

At the strategy's first chosen width $r_1$, issue the two plane projections of $H_X(r_1)V_0/M_X(r_1)$. This reply is fixed before the second width is chosen. Once that width is fixed, use $h,W,L$ and set

$$
\ell_0(r)=r-r_1,
\qquad t_0=-\frac{ah(-y_*)}{\ell_0(-y_*)},
\qquad q_a=ah+t_0\ell_0.
$$

Here $\ell_0(-y_i)<0$, with magnitude uniformly bounded below regardless of the order of the widths. By comparison, $\ell_0(r_2)=r_2-r_1$ can have either sign, and error estimates use only its magnitude $L$. The uniform derivative bound and $q_a(-y_*)=0$ give

$$
|t_0|\le CaW,\qquad
\mathcal L_X(q_a)\le Cag=o(z).
$$

### Small width separation

If $L\le E/z$, use $q_a$ and $q_a+\eta z\ell_0$ in the same frame $(n_s,m_s)$, with fixed sufficiently small $\eta>0$. Both first means equal the issued reply exactly. Their second-mean difference lies along $m_s$ and has magnitude $\eta zL$. Since $\|P_\ell e\|\le s$,

$$
\|P_\ell m_s\|\le\gamma_s\|P_\ell e\|+s\|P_\ell f\|\le2s.
$$

After division by $M_X$, which is bounded below, the second midpoint reply has error at most $C\eta s zL\le C\eta\xi$ in each plane. At the cancelling target $-y_*$, the sum and difference of the two polynomials both have magnitude $\eta z|\ell_0(-y_*)|\asymp\eta z$. Moreover, $\mathcal L_X(q_a)=o(z)$, $\mathcal L_X(\ell_0)=O(1)$ and $z\le\kappa B$. Both models therefore satisfy $\mathcal L_X(q)\le2B$ and are separated by at least $cz$ under either common sign.

### Large separation with $aW\le B$

Now suppose $L>E/z$. The geometric bound $L\le C(g+W)$ and $E/(zg)\to\infty$ imply

$$
W\ge cL,\qquad W/g\longrightarrow\infty,
\qquad aW\ge c aE/z=cz.
$$

For $aW\le B$, use the frame

$$
n_- =\frac{(1-a^2)n_s+2a m_s}{1+a^2},
\qquad m_- =\frac{(1-a^2)m_s-2a n_s}{1+a^2}.
$$

Since $(1-a^2)^2+4a^2=(1+a^2)^2$, this is again an orthonormal frame, and it satisfies $n_--a m_-=n_s+a m_s=V_0$. Write

$$
\beta_-=(m_-)_f
=\frac{(1-a^2)s+2a\gamma_s}{1+a^2}
=s\bigl(1+O(a/s)\bigr)>0.
$$

In the plus frame $(n_s,m_s)$ and minus frame $(n_-,m_-)$ take, respectively,

$$
q_+=ah+\eta z\ell_0,
\qquad q_-=-ah+\eta z\frac s{\beta_-}\ell_0.
$$

At the query nodes their means are $H_XV_0+\eta z\ell_0m_s$ and $H_XV_0+\eta z\ell_0(s/\beta_-)m_-$. Their strong $f$ components agree exactly, both equalling $H_X(V_0)_f+\eta z s\ell_0$. Direct expansion gives the difference of their weak coefficients

$$
(m_s)_e-\frac{s(m_-)_e}{\beta_-}
=\gamma_s-\frac{s[(1-a^2)\gamma_s-2as]}{(1+a^2)\beta_-}
=\frac{2a}{(1+a^2)\beta_-}.
$$

Thus the second weak means differ by at most

$$
C\eta\frac{azL}{s}\le C\eta\frac{zB}{s}=o(E).
$$

After projection their midpoint obeys each plane's constraint $\xi=sE$, while the first reply agrees exactly. The polynomial sum has norm $\asymp\eta z$, and the difference satisfies

$$
\mathcal L_X(q_+-q_-)
\ge2aW-C\eta z\frac as\ge cz.
$$

Here we used $aW\ge cz$ and $a/s=o(1)$. Legality follows from

$$
\mathcal L_X(q_\pm)\le aW+C\eta z\le B+C\eta\kappa B<2B.
$$

### Large separation with $aW>B$

Preserve the strong first coefficient

$$
A_0=-\gamma_s+as.
$$

For the tilted frame with $b$ near $s$, define

$$
c(b)=\frac{A_0+\gamma_b}{b},
\qquad x(b)=\frac{1+A_0\gamma_b}{b}.
$$

Then $n_b+c(b)m_b=x(b)e+A_0 f$, with $c(s)=a$ and $x(s)=s+a\gamma_s$. Direct differentiation gives

$$
\frac{dc}{db}=-\frac{x}{b\gamma_b},
\qquad \frac{dx}{db}=-\frac c{b\gamma_b},
\qquad \frac{dx}{dc}=\frac cx,
\qquad \frac{d(\gamma_b/b)}{dc}=\frac1{bx}.
$$

To control the inverse branch, first note that for $s/2\le b\le3s/2$,

$$
1-\gamma_s\gamma_b
=\frac{s^2+b^2-s^2b^2}{1+\gamma_s\gamma_b}\asymp s^2+b^2.
$$

Since $a=o(s)$ and $s\le1/4$, we obtain $x(b)\asymp s$, $b\asymp s$ and $\gamma_b\asymp1$. Hence $-dc/db\asymp1$. Put

$$
\varepsilon=\eta z/W,
\qquad \frac\varepsilon a<\eta\frac zB\le\eta\kappa.
$$

Thus $\varepsilon\ll a\ll s$, and this monotone branch contains a unique $b<s$ with $c(b)=a+\varepsilon$. The mean value theorem also gives the required absolute displacement bound

$$
|b-s|\le C\varepsilon.
$$

Throughout $a\le c\le a+\varepsilon$ we have $c\asymp a$ and $b\asymp x\asymp s$. In the corresponding frame take

$$
q_c=ch+t_0\frac sb\ell_0.
$$

The full means at the two nodes are

$$
Y_c(r_j)
=\left[H_X(r_j)x(b)+t_0s\ell_0(r_j)\frac{\gamma_b}{b}\right]e
+\left[H_X(r_j)A_0+t_0s\ell_0(r_j)\right]f.
$$

Thus both readings have exactly the same strong coefficient as the baseline $c=a,b=s$. The derivative of the weak coefficient with respect to $c$ is

$$
H_X(r_j)\frac cx+t_0s\ell_0(r_j)\frac1{bx}.
$$

The prefactor $s$ in the second term is essential. Using $|t_0|\le CaW$, $|\ell_0(r_j)|\le L$ and bounded $W,L$, this derivative has magnitude at most $Ca/s$. Both weak means therefore change by at most $Ca\varepsilon/s$, and

$$
\frac{a\varepsilon}{s}
<\eta\frac{a^2z}{sB}
=\eta\frac{z^5}{sBE^2}
=\eta\kappa^5E.
$$

The issued first reply is exact for the baseline and within the allowed noise of the perturbation. At the second query use the midpoint. Since $\|P_\ell e\|\le s$ and $M_X$ has a positive lower bound, each plane's error is at most $\xi$.

Finally check legality and separation modulo a common sign. Since $|s/b-1|\le C\varepsilon/s$,

$$
\mathcal L_X(q_c-q_a)
\le W\varepsilon+C aW\frac\varepsilon s
\le C\eta z.
$$

The baseline has norm $O(ag)=o(z)$, so both models lie strictly within the legal bound $2B$. At the unit-weight target, $|h(-y_*)|\ge W-Cg\ge W/2$ and

$$
q_c(-y_*)-q_a(-y_*)
=h(-y_*)\left[\varepsilon-a\left(\frac sb-1\right)\right].
$$

The bracket is $\varepsilon(1+O(a/s))$, with magnitude at least $\varepsilon/2$. Since $q_a(-y_*)=0$, the sum and difference both have magnitude at least $W\varepsilon/4=\eta z/4$ at that target. This supplies separation for both common signs.

### Causal order of replies and boundaries

All three constructions use the same previously issued first reply. After the second width is fixed, each selected model explains both readings with one fixed legal polynomial and one fixed frame. On a repeated query reuse the first reply. After a stop at one query, pad the construction with a distinct unread width, retaining only the first reply in the actual record. With no query, zero offsets and a legal model with maximal offset $d$ share the empty record and give the lower bound $d/2$ directly.

Every deterministic two-query strategy therefore has a common complete record forcing error at least $cdz/B=cds^{1/5}$ under one model. This uses the residue factor $d/(2B)$ and half the two-model distance modulo sign. Combining this with the cubic lower bound and $s\ge1/4$ proves the uniform lower bound for all positive angles. At $s=\rho^{10/9}$ both branches equal $d\rho^{2/9}$, and at the endpoint $s=1$ the order is $d$.

## All angles and all noise radii at an aligned endpoint {#ou-native-aligned-endpoint-all-noise}

Keep the model, legal radius $d$ and [finite geometry](#ou-native-endpoint-angle-geometry), with the actual minimum satisfying $r_*=1$, hence $D=w=g$. Fix $C_a>0$. For sufficiently small $\rho_0>0$, assume

$$
0<\rho=\frac{g^3}{B}\le\rho_0,\qquad
a_X=\frac Bg\le C_a\rho^2.
$$

The second condition is equivalent to $B^3\le C_a g^7$. In this section $E\ge0$ is arbitrary, $0<s=s_\theta\le1$ and $\xi=sE$. The deterministic risk with at most two adaptive paired queries has the following sharp order.

$$
\mathfrak R_X^{\mathrm{ad},2}(E)\asymp
\begin{cases}
0,&E=0,\\[2pt]
d\sqrt{gE}/B,&0<E\le gB^2,\\[2pt]
\displaystyle\frac dB\min\left\{B,\max\left\{(Bg^2E)^{1/3},(BsE^3)^{1/5}\right\}\right\},&E\ge gB^2.
\end{cases}
$$

At $E=0$ the equality is exact. All errors are measured modulo one common sign. The comparison constants and $\rho_0$ depend only on the fixed geometric constants and $C_a$, uniformly in the qualifying gap, legal radius, angle and noise radius. The [fixed-radius theorem](#ou-native-endpoint-angle-rate) also applies under its hypothesis $a_X\le C_a\rho^{10/9}$.

### Adaptive upper bound at variable radius

Exact recovery and the range $0<E\le gB^2$ follow from the [endpoint low-noise theorem](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-low-noise). For $E\ge gB^2$, write

$$
C_E=(Bg^2E)^{1/3},\qquad F_E=(BsE^3)^{1/5},\qquad
Z=\max\{C_E,F_E\},\qquad E_c=\frac{B^2}{g^2}=a_X^2.
$$

If $Z\ge B$, the zero estimator has error at most $d$. Suppose $Z<B$, so $E<E_c$. Put $E_t=\sqrt B\,g^{5/2}$. The identities

$$
\frac{E_t}{gB^2}=a_X^{-3/2}>1,\qquad
\frac{E_t}{B}=g\sqrt\rho<1,\qquad
\frac{E_t}{E_c}=\rho^{3/2}<1
$$

show that the [angle-uniform cubic window](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-cubic-window) covers $gB^2\le E\le E_t$. There $F_E\le C_E$, since $s\le1$. This gives the upper bound on that closed interval.

For $E>E_t$, set $S=E/Z$ and $u=\max\{s,\rho^2\}$. The scale hypothesis gives

$$
\begin{aligned}
g^2&=\rho a_X,& B^{2/3}&=a_X\rho^{1/3},\\
g&=O(\rho^{3/2}),& B&=O(\rho^{7/2}),\\
E&<E_c=O(\rho^4),& E/u&=O(\rho^2),\\
Z/B&\ge\sqrt\rho,& S&\le B/g^2=O(\sqrt\rho).
\end{aligned}
$$

The bound for $S$ follows by maximizing $E/C_E$ at $E_c$. Moreover,

$$
\frac{BE}{Z^2}\le\frac{BE}{C_E^2}\le\frac B{g^2},\qquad
g+S+B/u\le C Z/B,\qquad
Z^5\ge BuE^3.
$$

For the middle inequality use $B/u\le C_a g$ and $g=O(\rho^{3/2})$. For the last inequality, $F_E^5=BsE^3$ covers the $s$ term, and

$$
\frac{B\rho^2E^3}{C_E^5}=\left(\frac E{E_c}\right)^{4/3}\le1
$$

covers the $\rho^2$ term. In particular $E\le Z$ for sufficiently small $\rho_0$, so the direct noise floor is included in this scale.

Query width $1$ and use $x,A$ and the compatible fits from [the geometry section](#ou-native-endpoint-angle-geometry). Their squared-pilot error is $O(xE+E^2+\xi)$. If $x\le Mu$, take $\epsilon=CuE$ and

$$
v=\max\{L_0,S\},\qquad T=C_0Z/v.
$$

The base lies inside the band, with $v=o(1)$, $W_v=O(v)$, $E/v\le Z$ and $v\le CZ/B$. The two contributions to its pilot inequality are

$$
B\epsilon v^2\le C\left(BuEg^2+\frac{BuE^3}{Z^2}\right)\le CZ^3,
$$

using $u\le1$, $C_E^3=Bg^2E$ and $Z^5\ge BuE^3$. A sufficiently large fixed $C_0$ makes $T/B$ large and $\epsilon/T^2$ small. For $A\le T$, choose the base and orient $t,t'\ge0$. For $A>T$, orient $c,c'>0$ and use the signed crossing from $v$, giving $L\ge v$, $W\le C(v+B/A)$ and $t,t'<0$. The [small-weak-coordinate proof](#ou-native-endpoint-angle-upper) gives the respective weighted diameters

$$
O(vT+E/v),\qquad
O\left(E/v+v\epsilon/T+B\epsilon/T^2\right).
$$

Both are $O(Z)$, because $vT=C_0Z$, $B\epsilon/T^2\le CZ$ and $v\epsilon/T=(vT)(\epsilon/T^2)=O(Z)$.

If $x>Mu$, choose $M$ large relative to $C_a$ and the geometric constants. Since $E=o(u)$ and $|c|\le Ca_X\le CC_a u$, every fit has $|\alpha|-|c|\ge cx$. The [root comparison](#ou-native-endpoint-angle-upper) therefore applies in common-sign orientations of $t,t'$. Here $\epsilon=CxE$. Choose

$$
v=\max\{L_0,\xi/(Zx)\},\qquad G=v+B/x,\qquad T=C_0Z/G.
$$

We have $v\le C(g+S)=o(1)$ and $G\le C(g+S+B/u)\le CZ/B$. To check $B\epsilon G^2\le CZ^3$, use bounded $x$ and expand the three contributions:

$$
\begin{aligned}
BxEg^2&\le C C_E^3,\\
B^3E/x&\le C B^3E/u
=C\frac{a_X^2}{u}C_E^3\le C\rho^2 Z^3,\\
BxE\left(\frac{\xi}{Zx}\right)^2
&=\frac{BE\xi^2}{Z^2x}\le C\frac{BsE^3}{Z^2}\le CZ^3.
\end{aligned}
$$

The last line uses $x>Mu\ge Ms$. Thus $T/B$ is sufficiently large, $\epsilon/T^2$ is small, and

$$
\frac{B\epsilon}{T^2}=O(Z),\qquad
\frac{G\epsilon}{T}=O(Z^2/B)=O(Z),\qquad
GE\le CZ\frac{E_c}{B}=O(\sqrt\rho\,Z),\qquad
\frac{\xi}{xv}\le Z.
$$

For $A\le T$, use the base with $W_v=O(v)$ and orient $t,t'\ge0$. Legality at the unit-weight target gives $|t'|/L\le C(B+|c'|W)$, with $|c'|\le Cx$ and $|c-c'|\le CT$. The root comparison yields diameter $O(GT+GE+\xi/(xv))=O(Z)$. For $A>T$, the signed crossing gives $W\le C(v+B/A)$, $c'\asymp A\le Cx$, $t,t'<0$ and $|c-c'|\le C\epsilon/A$. The same comparison yields

$$
O\left(G\epsilon/T+B\epsilon/T^2+GE+\xi/(xv)\right)=O(Z).
$$

The true model supplies a compatible legal fit in every branch. Selecting one such fit preserves $\mathcal L_X(q)\le2B$, and the residue factor $d/(2B)$ converts its diameter modulo sign to the asserted upper bound.

### The same tilted preparations at variable radius

The [causal cubic witness](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise) supplies $cd\min\{B,C_E\}/B$ on $gB^2\le E\le E_c$ and its cap above $E_c$. For $s\ge1/4$, apply the bounded-angle theorem there. Its two transition radii coincide at $E_t$ when $D=w=g$. In this angle range, $s^{1/5}\asymp1$.

It remains to cover $0<s\le1/4$, $E<E_c$ and $F_E\ge C_E$. Put

$$
e_0=E/B^{4/3},\qquad z=\kappa\min\{B,F_E\},\qquad a=z^2/E.
$$

Angular dominance and $E<E_c$ give

$$
\rho^{5/6}\le e_0<\rho^{-2/3},\qquad
s\ge\rho^{10/9}e_0^{-4/3}\ge\rho^2.
$$

All radius-dependent bounds for the [three exact tilted constructions](#ou-native-endpoint-angle-lower) now follow from

$$
\begin{aligned}
\frac{ag}{z}&\le\kappa\rho^{1/3}s^{1/5}e_0^{-2/5}\le\kappa,\\
\frac as&\le\kappa^2B^{2/3}\rho^{-2/3}e_0\le C\kappa^2\rho,\\
\frac{zB}{sE}&\le\kappa B^{2/3}\rho^{-8/9}e_0^{2/3}\le C\kappa\rho,\\
\frac E{zg}&\ge\kappa^{-1},\qquad
z/B\le\kappa,\qquad z^5\le\kappa^5BsE^3.
\end{aligned}
$$

The bounds for $a/s$ and $zB/(sE)$ use $B^{2/3}\le C_a\rho^{7/3}$ and the displayed lower bound for $s$. Fix sufficiently small $\kappa$, then a fixed large $C_*$ and sufficiently small $\eta$ relative to $C_*$. The bounds above make $a/s$ small uniformly.

Use precisely the preceding frames $(n_b,m_b)$, $V_0=n_s+a m_s$ and cancelling polynomial $q_a=ah+t_0\ell_0$. Issue the projections of $H_X(r_1)V_0/M_X(r_1)$ before the second width is chosen. After its choice, $h,W,L,\ell_0,t_0$ have the same definitions as in that proof. Its exact cancellation and derivative bounds give

$$
q_a(-y_*)=0,\qquad |t_0|\le CaW,\qquad
\mathcal L_X(q_a)\le Cag\le C\kappa z.
$$

If $L\le C_*E/z$, use $q_a$ and $q_a+\eta z\ell_0$ in $(n_s,m_s)$. Their first replies agree exactly. Since $\|P_\ell m_s\|\le2s$, the projected second discrepancy is at most $C\eta szL\le C\eta C_*\xi$. Choose $\eta$ so its midpoint is admissible in each plane. Both legal norms are at most $C\kappa z+C\eta z<2B$. At $-y_*$ their sum and difference both have magnitude $\eta z|\ell_0(-y_*)|\asymp\eta z$.

If $L>C_*E/z$, the estimates $E/z\ge g/\kappa$ and $L\le C(g+W)$ imply $W\ge cL$ and

$$
W/g\ge cC_*/\kappa,\qquad aW\ge cC_*aE/z=cC_*z.
$$

When $aW\le B$, use the earlier rotation $(n_-,m_-)$ and $\beta_-=(m_-)_f$, with

$$
q_+=ah+\eta z\ell_0,\qquad
q_-=-ah+\eta z(s/\beta_-)\ell_0.
$$

The identity $n_--a m_-=V_0$ keeps the first reply exact for both. Their strong data agree because the $f$ slopes both equal $\eta zs$. The exact weak-coefficient difference $2a/((1+a^2)\beta_-)$ gives a second discrepancy bounded by

$$
C\eta azL/s\le C\eta zB/s\le C\eta\kappa\rho E.
$$

Projection and the positive lower bound for $M_X$ give an admissible midpoint. Also $\beta_-/s=1+O(a/s)$, so their polynomial sum has norm $\asymp\eta z$ and their difference has norm at least $2aW-C\eta za/s\ge cz$. Legality follows from $\mathcal L_X(q_\pm)\le aW+C\eta z\le B+C\eta\kappa B<2B$.

When $aW>B$, use the earlier fixed-strong-coordinate curve $c(b),x(b)$ with $A_0=-\gamma_s+as$. Set $\varepsilon=\eta z/W$. Here

$$
\varepsilon/a<\eta z/B\le\eta\kappa,\qquad
W/g>B/(ag)\ge\kappa^{-2}.
$$

The derivative identities $dc/db=-x/(b\gamma_b)$ and $dx/dc=c/x$ therefore apply on the same branch $b\asymp x\asymp s$. They give a unique $b<s$ with $c(b)=a+\varepsilon$ and $|b-s|\le C\varepsilon$. Use $q_c=ch+t_0(s/b)\ell_0$ and the baseline $q_a$ in their corresponding fixed frames. Their strong coefficients agree at both nodes. The derivative of their weak coefficient is exactly

$$
H_X(r_j)\frac cx+t_0s\ell_0(r_j)\frac1{bx},
$$

of magnitude at most $Ca/s$. Hence each full weak discrepancy is bounded by

$$
C a\varepsilon/s
<C\eta\frac{a^2z}{sB}
=C\eta\frac{z^5}{sBE^2}\le C\eta\kappa^5E.
$$

This bounds the entire first discrepancy from the issued baseline reply and the half discrepancy of the second midpoint. Projection by $\|P_\ell e\|\le s$ and division by $M_X$ make both admissible. For legality and separation use

$$
\mathcal L_X(q_c-q_a)\le W\varepsilon+CaW\varepsilon/s\le C\eta z,\qquad
|h(-y_*)|\ge W-Cg\ge W/2.
$$

Together with $\mathcal L_X(q_a)\le C\kappa z$, these bounds put both norms below $2B$. At the cancelling target their difference is $h(-y_*)[\varepsilon-a(s/b-1)]$, whose bracket has magnitude at least $\varepsilon/2$ because $a/s$ is small. Their sum has the same value there, since $q_a(-y_*)=0$. Both common signs therefore give separation at least $W\varepsilon/4=\eta z/4$.

All three cases retain the [causal order and repeated-query and stopping conventions](#ou-native-endpoint-angle-lower). Each completed record is explained by two fixed legal models, each with one shared frame across the widths. The residue map and half the distance modulo sign give error at least $cdz/B$. This proves the capped angular lower bound throughout its required region.

### Saturation, equalities and matching statements

The cubic witness gives $cd$ at $E_c$. If $E_5=B^{4/3}s^{-1/3}<E_c$, the angular lower bound at $E_5$ also gives $cd$. For $s\le1/4$ it uses $z=\kappa B$ in the tilted witness, and for $s\ge1/4$ it follows from the bounded-angle theorem. For fixed targets, $d$ and planes, the admissible noise sets increase with $E$. Monotonicity extends either lower bound above its radius, and the zero estimator supplies the upper cap. Thus the saturation scale is

$$
E_{\mathrm{sat}}=\min\{E_c,E_5\}.
$$

The two uncapped terms are equal at $E_\times=\sqrt B\,g^{5/2}s^{-3/4}$, and

$$
\frac{E_\times}{E_c}=\left(\frac{\rho^2}{s}\right)^{3/4},\qquad
\frac{E_5}{E_c}=\left(\frac{\rho^2}{s}\right)^{1/3},\qquad
\frac{E_\times}{E_5}=\left(\frac{\rho^2}{s}\right)^{5/12}.
$$

Consequently an uncapped fifth-root interval occurs precisely for $s>\rho^2$. At $s=\rho^2$, the crossing and both cap radii coincide. For $s<\rho^2$, the cubic term reaches the cap first. At $E=gB^2$, $(F_E/C_E)^5=s a_X^2<1$, and the low-noise and cubic expressions both equal $dg$.

At $E=B^{4/3}$ this law gives $d\max\{\rho^{2/9},s^{1/5}\}$, matching the [fixed-radius theorem](#ou-native-endpoint-angle-rate) on the common hypotheses. For $s$ bounded below, it matches the [bounded-angle all-radius formula](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise) with $D=w=g$. In the [nearly coincident sector](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-small-angle), $s\lesssim g^2=\rho a_X\lesssim\rho^3<\rho^2$, so the same formula gives the cubic law through saturation.

## Actual fixed-radius zeta targets and the all-radius results {#ou-native-endpoint-angle-actual}

The [endpoint result for nearly coincident planes](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-small-angle) already constructs infinitely many actual simple-zero target pairs whose squares carry the mass of both signed ordinates, with known scales $X$ satisfying $r_*=1$ exactly. Fix any legal radius $0<d\le2$. The same target selection and scale tuning are independent of $d$, while $B$ varies linearly with $d$. The asymptotics there consequently give

$$
g\asymp\frac1{\sqrt X\log X},\qquad
a_X=\frac Bg\sim\frac{4d}{X\Lambda_X},\qquad
\rho=\frac{g^3}B\asymp(\log X)^{-1},
\qquad \Lambda_X=\log X-2\log(2\pi).
$$

In particular, $\rho\to0$ and

$$
\frac{a_X}{\rho^{10/9}}
\asymp\frac{(\log X)^{1/9}}X\longrightarrow0.
$$

For these actual targets with fixed $d$, at $E=B^{4/3}$ and $\xi=s_\theta B^{4/3}$, the risk for all positive angles is given below. The comparison constants in this corollary may depend on the fixed $d$.

$$
\mathfrak R_X^{\mathrm{ad},2}(B^{4/3})
\asymp d\max\{(\log X)^{-2/9},s_\theta^{1/5}\}.
$$

The angular crossover is $s_\theta=\rho^{10/9}\asymp(\log X)^{-10/9}$. Below it, the risk stays of order $d(\log X)^{-2/9}$. Above it, the risk grows as $ds_\theta^{1/5}$ to order $d$ for angles bounded below.

This agrees with the [bounded-angle all-radius formula](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise) at its saturation radius. On the common hypotheses of the fixed-radius theorem and the all-radius theorem for nearly coincident planes, $s_\theta\lesssim g^2=a_X\rho\lesssim\rho^{19/9}$ lies below the crossover, and that theorem's cubic value at this radius is exactly $d\rho^{2/9}$.

These same actual targets also satisfy

$$
\frac{a_X}{\rho^2}\asymp\frac{\log X}{X}\longrightarrow0
$$

for every fixed legal $d$. Thus the [aligned all-radius law](#ou-native-aligned-endpoint-all-noise) applies for sufficiently large $X$. Its uncapped fifth-root interval occurs exactly for $s_\theta>\rho^2$, with threshold $\rho^2\asymp(\log X)^{-2}$. The fixed-noise-radius angular crossover remains $\rho^{10/9}\asymp(\log X)^{-10/9}$, and the displayed actual fixed-radius corollary follows by substitution.

## All angles and all noise radii for a signed endpoint displacement {#ou-native-signed-endpoint-all-noise}

When the minimum moves to either side of the endpoint, the fifth-root contribution is also limited by $E/D$. Keep the original two-target model, legal radius $d$ and band orientation $\sigma\in\{-1,1\}$ of the [endpoint low-noise theorem](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-low-noise), and put
$$
s_*=\sigma(r_*-1),\qquad \delta=(s_*)_+,\qquad \lambda=(-s_*)_+,
\qquad w=g+\lambda,\qquad D=w+\delta.
$$
Require that page's [finite-scale geometry through saturation](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise), which gives $D\ge w\ge g>0$, $w,D\to0$, uniformly positive bounded $H_X,M_X$, comparable target weights with maximum one, uniformly bounded affine interpolation coefficients and derivatives, and
$$
cw\le W\le C,\qquad L\lesssim D+W,\qquad
L_0\asymp D,\quad W_{L_0}\asymp w,\qquad W_v\lesssim D+v.
$$
The last bound concerns pairs with first width $1$ and small inward distance $v$. Retain the signed-crossing condition $-\sigma h_{\tau_0}(-y_*)\ge c_0>0$ at the fixed interior width there. Require the original model's established physical legality bound $B/g=o(1)$, so all legal fits have uniformly bounded normalized vectors. Fix $C_a>0$ and assume
$$
0<\rho=\frac{w^3}{B}\le\rho_0,\qquad
a_w=\frac Bw\le C_a\rho^2
\quad\Longleftrightarrow\quad B^3\le C_a w^7,
$$
where $\rho_0$ is sufficiently small for the fixed geometric constants and $C_a$. The ratio $w/g$ may grow without bound, so we keep $a_X=B/g$ and $a_w=B/w$ distinct. For every $0<s=s_\theta\le1$, with $\xi=sE$, the deterministic risk with at most two adaptive paired queries satisfies
$$
\mathfrak R_X^{\mathrm{ad},2}(E)\asymp
\begin{cases}
0,&E=0,\\[2pt]
d\sqrt{wE}/B,&0<E\le wB^2,\\[2pt]
\displaystyle\frac dB\min\left\{B,\max\left\{(Bw^2E)^{1/3},
\min\left(\frac ED,(BsE^3)^{1/5}\right)\right\}\right\},&E\ge wB^2.
\end{cases}
$$
Recovery at $E=0$ is exact, and errors remain modulo one common sign. The constants depend only on the stated fixed constants, uniformly in the qualifying finite scale, displacement, legal radius, angle and noise radius.

### Upper bound with a separate norm-pilot branch

Zero noise and $E\le wB^2$ follow from the endpoint low-noise theorem. For $E\ge wB^2$, write
$$
C_E=(Bw^2E)^{1/3},\qquad F_s=(BsE^3)^{1/5},\qquad
Z=\max\{C_E,\min(E/D,F_s)\},\qquad E_c=B^2/w^2.
$$
If $Z\ge B$, output zero. Otherwise $E<E_c$ and we put $S=E/Z$. If $S\le D$, use the tuned pair at distance $L_0$ with $W_{L_0}\asymp w$, and threshold $T=C_0(BE/w)^{1/3}\gtrsim\max(B,\sqrt E)$. Before absorbing $E/D$, the [signed cubic upper bound](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-cubic-window) already gives diameter $O(C_E+E/D)=O(Z)$, using $E/D\le Z$. Orient by $t\ge0$ for $A\le T$. For $A>T$, orient by $c>0$ and use the signed crossing from $L_0$ to force $t<0$.

Now suppose $S>D$. Then $Z\ge F_s$, and $C_E\le Z<E/w$ implies $E>\sqrt B\,w^{5/2}$. With $u=\max(s,\rho^2)$,
$$
\begin{aligned}
w^2&=\rho a_w,& B^{2/3}&=a_w\rho^{1/3},&
Z/B&\ge\sqrt\rho,& S&\le B/w^2=O(\sqrt\rho),\\
E&<E_c=O(\rho^4)=o(u),& B/u&\lesssim w=O(\rho^{3/2}),&
w+S+B/u&\lesssim Z/B,& Z^5&\ge BuE^3.
\end{aligned}
$$
For the last bound, $Z\ge F_s$ covers $s$, and $B\rho^2E^3/C_E^5=(E/E_c)^{4/3}\le1$ covers $\rho^2$. Also $E\le Z$. Fix sufficiently large $M$, and take the threshold constants $C_0$ below sufficiently large. Query the endpoint and use $x,A,\alpha,c,t$ from the [compatible-fit geometry](#ou-native-endpoint-angle-geometry). Their squared-pilot error remains $O(xE+E^2+\xi)$, uniformly in $w/g$ by the physical legality bound.

If $x\le Mu$, take $\epsilon=CuE$, $v=\max(L_0,S)\lesssim S$ and $T=C_0Z/v$. Then $W_v=O(v)$, $v\lesssim Z/B$, $E/v\le Z$, and $B\epsilon v^2\lesssim BuE^3/Z^2\le Z^3$. A sufficiently large fixed $C_0$ makes $T/B$ large and $\epsilon/T^2$ small. For $A\le T$, use the base and orient $t,t'\ge0$. For $A>T$, orient $c,c'>0$ and cross from $v$, giving $L\ge v$, $W\lesssim v+B/A$ and $t,t'<0$. The [small-weak-coordinate proof](#ou-native-endpoint-angle-upper) gives, respectively,
$$
O(vT+E/v),\qquad O(E/v+v\epsilon/T+B\epsilon/T^2)=O(Z).
$$

If $x>Mu$, then $\epsilon=CxE=o(x^2)$ and every fit has $|\alpha|\asymp x$. Split again using the norm pilot. Fix small $\kappa_p>0$. If $A\ge\kappa_px$, orient $c,c'>0$, so $c,c'\asymp A$ and $|c-c'|\lesssim xE/A=O(E)$. Choose a fixed separated second width, with $W,L^{-1}=O(1)$. For common signs of $t,t'$, ordinary magnitude comparison gives $|t-t'|=O(E)$. For opposite signs, write $Z_1=\alpha e+U$, $tm=ye+V_\perp$, and $ct=\alpha y+U\cdot V_\perp$. Weak-coordinate discrepancies are $O(E)$ and strong discrepancies are $O(\xi)$, hence
$$
A(|t|+|t'|)\lesssim |ct-c't'|
\lesssim xE+\xi+E(|t|+|t'|).
$$
Since $A\gtrsim x\gg E$ and $\xi\lesssim xE$, absorption gives $|t|+|t'|=O(E)$. Both sign cases have weighted diameter $O(E)=O(Z)$.

If $A<\kappa_px$, sufficiently small $\rho_0$ ensures $|c|\le2\kappa_px$ for every fit, so $|\alpha|-|c|\ge cx$. The [root comparison](#ou-native-endpoint-angle-upper) applies in common-sign orientations of $t,t'$ and gives
$$
|t-t'|\lesssim\big((E+|c-c'|)|t'|+\xi\big)/x.
$$
Choose
$$
v=\max\{L_0,\xi/(Zx)\},\qquad
v_*=\begin{cases}w,&v=L_0,\\v,&v>L_0,\end{cases}
\qquad G=v_*+B/x,\qquad T=C_0Z/G.
$$
At $v=L_0$, use the tuned bound $W_v=O(w)$. For $v>L_0\asymp D$ we have $W_v=O(v)$. Thus $W_v=O(v_*)$, $G\lesssim w+\xi/(Zx)+B/u\lesssim Z/B$, and
$$
B\epsilon G^2\lesssim Bw^2E+B^3E/u+
\frac{BE\xi^2}{Z^2x}\lesssim Z^3.
$$
The middle term is $(a_w^2/u)C_E^3=O(\rho^2 C_E^3)$. For the last term use $\xi^2/x\lesssim sE^2$. Hence $T/B$ is large and $\epsilon/T^2$ small. For $A\le T$, use the base and orient $t,t'\ge0$. For $A>T$, orient $c,c'>0$ and use the signed crossing, giving $L\ge v$, $W\lesssim v_*+B/A$ and $t,t'<0$. Legality at the unit-weight target gives $|t'|/L\lesssim B+|c'|W$. The [all-radius upper-bound diameter comparison](#ou-native-aligned-endpoint-all-noise) therefore gives the two bounds
$$
O(GT+GE+\xi/(xv)),\qquad
O(G\epsilon/T+B\epsilon/T^2+GE+\xi/(xv)).
$$
Both are $O(Z)$ by the pilot inequality, $Z<B$, $GE\lesssim ZE_c/B=O(\sqrt\rho Z)$ and $\xi/(xv)\le Z$. The true model supplies a compatible legal fit. The residue factor $d/(2B)$ converts these diameters into the upper bound.

### The three exact lower constructions at signed scales

The [endpoint all-noise lower bound](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise) supplies the capped cubic contribution and the matching law for $s\ge1/4$. It remains to treat $0<s\le1/4$, $E<E_c$ and $\min(E/D,F_s)\ge C_E$. Put
$$
z=\kappa\min(B,E/D,F_s),\qquad a=z^2/E,\qquad e_0=E/B^{4/3},
$$
with fixed sufficiently small $\kappa>0$. Since $F_s\ge C_E$ and $E<E_c$,
$$
\rho^{5/6}\le e_0<\rho^{-2/3},\qquad
s\ge\rho^{10/9}e_0^{-4/3}\ge\rho^2.
$$
The [variable-radius tilted scale estimates](#ou-native-aligned-endpoint-all-noise), with $w$ replacing $g$ and $z\le\kappa F_s$, give term by term
$$
\frac{ag}{z}\le\frac{aw}{z}=\frac{zw}{E}\le\kappa,\qquad
\frac as\le C\kappa^2\rho,\qquad
\frac{zB}{sE}\le C\kappa\rho,\qquad
z^5\le\kappa^5 BsE^3,\qquad E/z\ge D/\kappa.
$$
The bounds for $a/s$ and $zB/(sE)$ use $B^{2/3}=a_w\rho^{1/3}\le C_a\rho^{7/3}$. Decreasing $z$ preserves them. Use the tilted frames and $V_0,h,W,L,\ell_0,t_0,q_a$ defined in the [causal lower bound](#ou-native-endpoint-angle-lower), with their formulas unchanged. Issue the two plane projections of $H_X(r_1)V_0/M_X(r_1)$ before the second width is selected. Exact cancellation still gives $q_a(-y_*)=0$, $|t_0|\lesssim aW$ and $\mathcal L_X(q_a)\lesssim ag\le\kappa z$.

In that section's “Small width separation” construction, replace the boundary by $L\le C_*E/z$. The same-frame slope perturbation $\eta z\ell_0$ has per-plane effect at most $C\eta szL\le C\eta C_*\xi$. Fix large $C_*$ and then sufficiently small $\eta$ to make the midpoint admissible. Exact cancellation gives target separation $\gtrsim\eta z$ for both common signs, and both model norms are below $2B$.

If $L>C_*E/z$, then $E/z\ge D/\kappa$ and $L\lesssim D+W$ give $W\gtrsim L$, $W/g\ge cC_*/\kappa$ and $aW\gtrsim C_*z$. In the same section's “Large separation with $aW\le B$” opposite-frame construction, the first reply remains exact and the strong data match exactly. The weak discrepancy is at most $C\eta azL/s\le C\eta zB/s\le C\eta\kappa\rho E$. Legality follows from $\mathcal L_X(q_\pm)\le B+C\eta z<2B$. The estimate $\beta_-/s=1+O(a/s)$ and $aW\gtrsim C_*z$ make both the sum and difference norms at least $cz$.

In that section's “Large separation with $aW>B$” fixed-strong-coefficient rotation curve, set $\varepsilon=\eta z/W$. Now $\varepsilon/a<\eta\kappa$ and $W/g>\kappa^{-2}$, so the original inverse branch and derivative identities apply, with $b\asymp x(b)\asymp s$ and $|b-s|\lesssim\varepsilon$. The nodewise weak-data derivative remains $O(a/s)$, so every full weak discrepancy is at most
$$
C a\varepsilon/s<C\eta\frac{z^5}{sBE^2}\le C\eta\kappa^5E.
$$
Strong coefficients agree exactly at both nodes. The bounds $\|P_\ell e\|\le s$ and $M_X\ge c>0$ convert the weak discrepancies in both large-separation cases into per-plane errors at most $\xi$. The issued first reply is exact for the baseline and admissible for the perturbation. Use the midpoint for the second reply. The original bounds $\mathcal L_X(q_c-q_a)\lesssim\eta z$, $|h(-y_*)|\ge W-Cg\ge W/2$ and the bracket $\varepsilon(1+O(a/s))$ prove legality and separation $\gtrsim\eta z$ under both common signs. The cancellation cost in the small-separation and rotation-curve constructions remains $O(ag)$.

All three constructions explain the same issued first reply. Under that section's “Causal order of replies and boundaries”, a repeated second width or a stop after one query is handled by constructing with any unread distinct width, retaining the first reply and reusing it on a repeat. The empty-record lower bound covers zero queries. Each completed record is explained by two fixed legal models, each sharing one fixed frame across both queries. The residue factor $d/(2B)$ and half the two-model distance give $cdz/B$. Taking the maximum with the cubic contribution proves the lower bound.

### Saturation and equality cases

The angular contribution reaches $B$ exactly when $E\ge BD$ and $E\ge E_5:=B^{4/3}s^{-1/3}$. The cubic term reaches $B$ at $E_c$, so the saturation scale is
$$
E_{\mathrm{sat}}=\min\{E_c,\max(BD,E_5)\}.
$$
At this radius the preceding witnesses or the cubic cap give the lower bound. Monotonicity of the noise sets extends it to larger radii, and the zero estimator gives the upper bound $d$. If $B\le w^2D$, then $E_c\le BD$ and the cubic scale saturates for every angle. If $B>w^2D$, the angular term reaches the cap strictly earlier exactly when $s>\rho^2$. In the case $B>w^2D$, the two saturation radii agree at $s=\rho^2$ because $E_5=E_c$. When $B=w^2D$, $BD=E_c$, with a tied cap for $s\ge\rho^2$ and a later angular cap for $s<\rho^2$. The two angular cap radii can agree at an admissible angle exactly when $B/D^3\le1$, and then equality holds at $s=B/D^3$. If also $B=w^2D$, then $s=\rho^2$ makes all three cap radii equal.

The three pairwise equality radii before capping are
$$
E_{CL}=\sqrt B\,wD^{3/2},\qquad
E_{L5}=\sqrt{Bs}\,D^{5/2},\qquad
E_{C5}=\sqrt B\,w^{5/2}s^{-3/4}.
$$
If $s>(w/D)^2$, the envelope runs through cubic, linear and fifth-root branches, agreeing at each boundary until capped. Equality $s=(w/D)^2$ makes all three radii coincide. If $s<(w/D)^2$, the linear term never dominates, and the envelope passes directly from cubic to fifth root at $E_{C5}$ if still uncapped. At $E=wB^2$, the added term is at most $E/D\le wB$, and the low-noise and cubic values both equal $dw$. For $D=w$, $F_s>E/w$ requires $E<\sqrt{Bs}\,w^{5/2}$, whereas $F_s>C_E$ requires $E>\sqrt B\,w^{5/2}s^{-3/4}$. These cannot both hold for $s\le1$, so the formula reduces to the aligned expression with $w$ replacing $g$, including the triple equality at $s=1$. At $D=w=g$ it recovers that theorem exactly.

## Actual zeta targets with three recovery regimes {#ou-native-signed-endpoint-actual-three-regimes}

Fix a legal radius $0<d\le2$ and two fixed width bands with common endpoint $1$, one on each side. For the actual simple-zero pairs below, tune the common physical scale so that the finite-scale critical point lies at distance $(R-1)g$ from $1$, on either prescribed side. Then $D=Rg$. The band containing the critical point has $w=g$, and the other band has $w=D$. With at most two queries in each band, the infimum of the ratio of the containing band’s risk to the other band’s risk as the common positive noise radius varies is of order $R^{-2/3}$, uniformly over all positive plane angles. At fixed angle the containing band can exhibit uncapped cubic, linear and fifth-root regimes on separated noise intervals.

Use the [simple-zero pairs with two-sided gap estimates](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-small-angle). That selection uses the frozen classical RH in identifying the full zero spectrum and in applying the [restricted-band pair estimate](appendix-a-native-observer-prime-residues.md). Write $A=(x_1+x_2)/2$, $\Lambda_Y=\log Y-2\log(2\pi)$, and vary $X$ over $[A/(1+8/\Lambda_A),A]$ as in the [aligned tuning](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise). Uniformly in this interval,
$$
g\asymp X^{-1/2}(\log X)^{-1},\qquad B/g\sim4d/(X\Lambda_X),\qquad \rho_g=g^3/B\asymp\Lambda_A^{-1}.
$$
The uniform curvature $G_X''\to G''$ near $1$, with $G''(1)=1/2$, converts the opposite endpoint derivatives of $G_X$ into displacements $+(4+o(1))/\Lambda_A$ and $-(4+o(1))/\Lambda_A$, respectively. The first width derivative is continuous in $X$ by domination of the resolvent integrals. Any subsequential limit of the critical points as $X_n\to X$ solves $G_X'(r)=0$ in the common neighborhood, where the root is unique. Thus $r_*(X)$ is continuous.

Take $R=\Lambda_A^\beta$ for fixed $0<\beta<1/3$. Since $(R-1)g(X)=o(\Lambda_A^{-1})$ uniformly, each of the continuous functions $r_*(X)-1\mp(R-1)g(X)$ changes sign across the interval. At the corresponding scale, the displacement holds exactly and the critical point lies in the prescribed band. Both bands use the same $B$, $D$, weights, and physical error $\xi=sE$ because these depend only on the targets, common scale, displacement magnitude and plane angle. Both satisfy the signed theorem since
$$
\rho_D=D^3/B=R^3\rho_g\to0,\qquad
\frac{B/D}{\rho_D^2}=R^{-7}\frac{B/g}{\rho_g^2}\to0,\qquad
\frac{B/g}{\rho_g^2}\to0.
$$

For the band containing the critical point, the crossover scales are $E_{CL}=\sqrt B\,gD^{3/2}$ and $E_{L5}=\sqrt{Bs}\,D^{5/2}$. Write $E_5=B^{4/3}s^{-1/3}$ and $E_{c,\mathrm{in}}=B^2/g^2$. For fixed $s>0$,
$$
\frac{gB^2}{E_{CL}}=(B/D)^{3/2}\to0,\qquad
\frac{E_{CL}}{E_{L5}}=\frac1{R\sqrt s}\to0,\qquad
\frac{E_{L5}}{E_5}=(s\rho_D)^{5/6}\to0,\qquad
\frac{E_5}{E_{c,\mathrm{in}}}=(\rho_g^2/s)^{1/3}\to0.
$$
Also $BD/E_5=(s\rho_D)^{1/3}\to0$. The three consecutive uncapped regimes run from $gB^2$ to $E_{CL}$, then to $E_{L5}$, and then to $E_5$. In the other band, $D=w$ and the cubic and fifth-root terms alone give the envelope.

To compare the risks, omit their common factor $d/B$ and write $J(E)=\min(E/D,(BsE^3)^{1/5})$ for the shared angular term. The ratio of the comparison expressions is $R^{-1/2}$ up to $gB^2$. For $gB^2\le E\le DB^2$, the containing band has cubic expression $(Bg^2E)^{1/3}$, since $J(E)\le B^2=o(Bg)$ and the cubic term stays below $B$. The other band has square-root expression $\sqrt{DE}$. Their ratio decreases as $E^{-1/6}$ to $R^{-2/3}$ at $DB^2$. For $E\ge DB^2$, the cubic expressions have constant ratio $R^{-2/3}$. Taking both maxima with the same $J(E)$ and both caps at $B$ preserves the lower bound on their ratio. Uniform comparison in the signed theorem now gives
$$
\inf_{E>0}
\frac{\mathfrak R_{\mathrm{in}}^{\mathrm{ad},2}(E)}
     {\mathfrak R_{\mathrm{out}}^{\mathrm{ad},2}(E)}
\asymp R^{-2/3},
$$
attained in order already at $E=DB^2$. Here “in” refers to the band containing the critical point, so the bands exchange roles when the displacement changes sign.

For this fixed-$d$ target family the common signed sector forces $R\lesssim\Lambda_A^{1/3}$ through $\rho_D=R^3\rho_g\le\rho_0$. The same tuning attains $R=c\Lambda_A^{1/3}$ with fixed $c>0$ small enough that the last inequality holds uniformly. The remaining sector ratios still tend to zero. Thus $\Lambda_A^{-2/9}$ is the smallest order of the risk ratio in this tuning bracket under the common signed-sector assumptions. At this largest order of $R$, choosing $s=\Lambda_A^{-\alpha}$ with $0<\alpha<2/3$ makes the displayed crossover ratios tend to zero, so the three separated regimes and the smallest-order risk ratio occur for the same tuned targets.
