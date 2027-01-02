# Axis tolerance for strictly trimmed Clairaut joint tails

The perpendicular joint tail in the frozen equal-angle construction of [J, (1)–(6)] is uniformly stable precisely on angular envelopes of size $o(t^{-2})$, where $t$ is the inverse-norm threshold. Here the registered axis parameter is $c=\cos\theta$, with perpendicularity at $c=0$. We prove a uniform finite-height formula for every common registered $c\in[-1,1]$; it retains the exact second strict threshold and trim, including its moving cancellation zero. Its bounded-$t^2c$ limit gives the crossover coefficient and a necessary and sufficient worst-case stability criterion. A second scale, $t|c|$, determines whether the second threshold is possible. At its boundaries, replacing the second probe by its leading approximation can change a positive limiting mass to zero. Conditional on the named frozen classical RH premise, the formula applies to actual zero-height sampling when $t=o(\log T)$.

Throughout, $r>0$ is the same actual waist radius as in [J],
$$
 \lambda=\sqrt2,\qquad b=\log\lambda,\qquad 0<\sigma<b/3
 \tag{1}
$$
are fixed, and all inequalities defining retention and threshold exceedance are strict. The proofs of the uniform formula and boundary statements also work for $0<\sigma<b/2$; the smaller range in (1) is needed for a positive perpendicular comparison. The threshold $t$ and the zero height $T$ are distinct variables. At each height, $c$ is common to the whole sample. Uniformity permits height-dependent choices of $c$, but does not permit assigning a different $c$ to each zero. Geometry, finite probe families and calibration accuracy may depend on height.

## The exact event and the main finite-height formula

Let $x\in\mathbb R/\mathbb Z$, $z=|\cos\pi x|$, $y=-\log z$ with $-\log0=+\infty$, and $\alpha=\arccos z$. Choose unit imaginary quaternion axes $u_1,u_2$ with $u_1\cdot u_2=c$, and use the same lifts and turn convention as [J, (1)]:
$$
 q_a=\cos\alpha+u_a\sin\alpha.
$$
Quaternion multiplication gives, exactly,
$$
 \operatorname{Re}(q_2q_1)=z^2-c(1-z^2),\qquad
 w_c(z)=\big|(1+c)z^2-c\big|,\qquad Y_c(z)=-\log w_c(z).
 \tag{2}
$$
Thus $c=0$ gives $Y=2y$, $c=1$ gives the coaxial doubled-phase scalar, and $c=-1$ gives $w=1$. This calculation concerns registered rotations; the duration of the two equal-angle turns is unchanged as $c$ varies at a fixed angular speed.

For $y=(j-1)b+s$, $j\ge1$, $0<s<b$, reuse the exact pointwise Clairaut inverse norm from [J, (2)]:
$$
 f_j=r\lambda^{-j},\quad a_j=1+\frac{\lambda^j}{2r},\quad
 A(y)=A_j(s)=\sqrt{1+\frac{a_j^2}{e^{2s}-1}}.
 \tag{3}
$$
For $t>1$, define $E_t(y)$ to be one if $\sigma<s<b-\sigma$ and $A_j(s)>t$, and zero otherwise. In particular $E_t(0)=E_t(+\infty)=0$, and band endpoints are excluded. Put $\Psi_t(w)=E_t(-\log w)$ for $0<w<1$, and set $\Psi_t(w)=0$ outside $(0,1)$. The exact joint event is
$$
 \mathcal E_{t,c}=\{x:E_t(y(x))\Psi_t(w_c(z(x)))=1\}.
 \tag{4}
$$
Let $J_c(t)$ denote its Haar probability on the phase circle.

We use the following functions, all with the fixed $r,\sigma$:
$$
 \begin{split}
 R(s)&=\mathbf1_{\{\sigma<s<b-\sigma\}},\\
 q(s)&=\frac1{2r\sqrt{e^{2s}-1}},\quad
 g(s)=\lambda e^{-s}q(s),\\
 G&=g(\sigma),\quad g_*=g(b-\sigma)>0,\quad U=2G+1,\\
 s_v(u)&=b\left\{\frac{v-\log u}{b}\right\}\quad(u>0),\\
 m_v(u)&=R(s_v(u))\mathbf1_{\{u<g(s_v(u))\}}.
 \end{split}
 \tag{5}
$$
In $m_v$, a nonretained value is zero before $g$ is evaluated. Its support is contained in $0<u<G$. For $u<g_*$, the threshold factor is automatically one. Values at $u=0$ may be set to zero. Define the exact-second-probe rescaling
$$
 \mathcal K_{t,c}(v)=\frac2\pi\int_0^U m_v(u)
 \Psi_t\!\left(\left|(1+c)\frac{u^2}{t^2}-c\right|\right)\,du.
 \tag{6}
$$
The $t$ in $\Psi_t$ is the original threshold. In particular, (6) makes no replacement of the second band index, second strict threshold, trim, or cancellation zero.

::: {.theorem #thm-ou-clairaut-axis-finite-height title="Uniform finite-height Clairaut tails for tilted axes" status="written-proof" proof="pf-ou-clairaut-axis-finite-height" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4765"}
Suppose the frozen classical RH premise in [RH] holds, and count $0<\gamma\le T$ with analytic multiplicity, normalized by its total $N(T)$. Set
$$
 x_\gamma=\left\{\frac{\gamma\log2}{2\pi}\right\},\qquad
 J_{T,c}(t)=\frac1{N(T)}\sum_{0<\gamma\le T}
       \mathbf1_{\mathcal E_{t,c}}(x_\gamma).
$$
Let $L=\log T$, $K=\lfloor L/(4\log6)\rfloor$. For sufficiently large $t,T$, with $t\le K/4$, uniformly for every real $c\in[-1,1]$,
$$
 \begin{split}
 tJ_{T,c}(t)&=\mathcal K_{t,c}(\log t)
   +O_{r,\sigma}\!\left(
      \frac1t+\frac tK\log\frac{eK}{t}
       +\frac1L+K T^{-3/4}L\right),\\
 tJ_c(t)&=\mathcal K_{t,c}(\log t)+O_{r,\sigma}(t^{-1}).
 \end{split}
 \tag{7}
$$
The normalized sampling error has scale
$(t/\log T)\log(e\log T/t)$. Thus $t\to\infty$, $t=o(\log T)$ suffices, without any hypothesis excluding empirical atoms at endpoints.

:::

::: {.proof #pf-ou-clairaut-axis-finite-height}
*Haar rescaling.* For $z=\lambda^{1-j}e^{-s}$, (3) implies
$$
 Az=\sqrt{z^2+\frac{(z+\lambda e^{-s}/(2r))^2}{e^{2s}-1}}.
$$
The triangle inequality in two dimensions gives
$$
 g(s)\le Az\le g(s)+C_\sigma z,\qquad
 C_\sigma=\sqrt{1+(e^{2\sigma}-1)^{-1}}.
 \tag{8}
$$
Consequently the exact first event has $z\le G/(t-C_\sigma)$, hence $u=tz<U$ for large $t$. Its model is $m_{\log t}(u)$. The model is contained in the exact first event, and any difference requires
$$
 g(s)\le u<g(s)/(1-C_\sigma/t).
$$
Within a band $u/g(s)=t\lambda^{-j}/q(s)$, and
$|d\log q/ds|=e^{2s}/(e^{2s}-1)\ge1$. The difference therefore occupies $O_{r,\sigma}(t^{-1})$ of the $s$-coordinate in that band. Its $u$-length is $O_{r,\sigma}(\lambda^{-j})$. Only $j\ge\log_\lambda t-O_{r,\sigma}(1)$ can contribute, so summing the geometric series gives total $u$-length $O_{r,\sigma}(t^{-1})$. Intersecting with any second event cannot increase this bound.

The Haar density of $z$ is $2/(\pi\sqrt{1-z^2})$, by [J, (2)]. After $u=tz$, the normalized density is
$(2/\pi)(1-u^2/t^2)^{-1/2}\,du$, whose difference from $2\,du/\pi$ on $0<u<U$ is $O_{r,\sigma}(t^{-2})\,du$. This proves the second line of (7), uniformly in an arbitrary second mask, and in particular in (6).

*Proof of the sampling bound.* We first establish an interval count that is uniform in $c$. Fix $0<\varepsilon<1/4$. On the exact first event we have $z<U/t$. Discard $z<\varepsilon/t$. The remaining first logarithm ranges over an interval of length $O_{r,\sigma}(1+\log(1/\varepsilon))$, so its event is a union of that many intervals: within each band $A_j(s)$ decreases strictly with $s$.

If $|c|\ge4U^2/t^2$, then on $z<U/t$
$$
 |c|/2\le w_c(z)\le3|c|/2.
 \tag{9}
$$
Its nonconstant logarithm therefore ranges over at most $\log3$, and the second event has $O_{r,\sigma}(1)$ intervals. The constant case $c=-1$ has no event. If $|c|<4U^2/t^2$, then $1+c\ge1/2$ for large $t$. Discard also $w_c(z)<\varepsilon^2/t^2$. In the $u$-coordinate this discarded set satisfies
$$
 |(1+c)u^2-t^2c|<\varepsilon^2.
 \tag{10}
$$
Its total $u$-length is $O(\varepsilon)$, uniformly in the location of the nonnegative cancellation root: for $a\ge1/2$, the positive preimage of an interval of length $2\varepsilon^2$ under $u\mapsto au^2$ has length $O(\varepsilon)$. Its phase preimage has a bounded number of intervals and length $O(\varepsilon/t)$. On the remainder,
$$
 \varepsilon^2/t^2\le w_c(z)\le6U^2/t^2.
$$
Thus the second logarithm ranges over length $O_{r,\sigma}(1+\log(1/\varepsilon))$.

Each second band contributes an interval in $Y$, because its exact condition is
$$
 \sigma<s<\min\{b-\sigma,S_j(t)\},\qquad
 S_j(t)=\frac12\log\left(1+\frac{a_j^2}{t^2-1}\right).
 \tag{11}
$$
The map $z\mapsto w_c(z)$ is monotone on each side of its at most one cancellation zero. Consequently its preimages multiply the interval count by at most two. Intersecting the first and second interval unions adds their endpoint counts, rather than multiplying them. The truncated joint event thus has
$O_{r,\sigma}(1+\log(1/\varepsilon))$ intervals. All discarded phases have a covering by a bounded number of intervals of total length $O_{r,\sigma}(\varepsilon/t)$. This argument includes a cancellation zero exactly at the half-turn phase.

Use the one-sided interval polynomials of degree $K$ employed in [J, proof of (13)] for the truncated event and the discarded covering. They give pointwise bounds
$$
 P_-\le\mathbf1_{\mathcal E_{t,c}}\le P_+,\qquad P_+\ge0,
$$
whose Haar integral errors are at most
$$
 e=O_{r,\sigma}\!\left(
       \frac{1+\log(1/\varepsilon)}K+\frac\varepsilon t\right).
 \tag{12}
$$
Open, closed and excluded endpoints can be bounded pointwise in these polynomials, exactly as in [J]. In particular an empirical phase at a trim or threshold endpoint is not discarded on the assertion that it has zero mass. Since the first Haar tail is $O_{r,\sigma}(1/t)$,
$\|P_\pm\|_1=O_{r,\sigma}(t^{-1}+e)$. To see the assertion for the possibly signed lower polynomial, use $P_+-P_-\ge0$ and its integral $O(e)$.

The accepted mode estimate is the consequence of the **sharp-height Landau bound in [L, C.1]**, instantiated in [J, (12)]. Under [RH], for $0<|l|\le K$,
$$
 \frac1{N(T)}\sum_{0<\gamma\le T}e^{2\pi i l x_\gamma}
 =-\frac{T\log2}{2\pi N(T)}2^{-|l|/2}+O(E_T),
 \quad E_T=O(T^{-3/4}\log T).
 \tag{13}
$$
Here [L] is used in its varying-base form, not merely its fixed-base limit. The sum of the absolute main terms in (13) is $O(1/L)$, since $N(T)\asymp T\log T$, as used in [J]. Every Fourier coefficient of $P_\pm$ is bounded by its $L^1$ norm. Integrating the pointwise bounds against the empirical measure therefore yields
$$
 |J_{T,c}(t)-J_c(t)|
 \le O_{r,\sigma}\bigl(e+(t^{-1}+e)(L^{-1}+K E_T)\bigr).
 \tag{14}
$$
Choose $\varepsilon=t/K\le1/4$, multiply by $t$, and use the Haar estimate already proved. This proves (7). The sharp inclusive height cutoff and analytic multiplicities in (13) agree exactly with the sampling convention in the theorem.
:::

## The crossover and the sharp uniform tolerance

For $a>0$, define
$$
 R_v^{(2)}(a)=R\!\left(b\left\{\frac{2v-\log a}{b}\right\}\right),
 \qquad R_v^{(2)}(0)=0,
$$
and set
$$
 H(v,\kappa)=\frac2\pi\int_0^U m_v(u)R_v^{(2)}(|u^2-\kappa|)\,du.
 \tag{15}
$$
This function is $b$-periodic in $v$. The cancellation point $u=\sqrt\kappa$, when it exists, is excluded, as required by the exact event.

For comparison with [J, (3)–(4)], let
$$
 \begin{split}
 d(s)&=\frac{2\lambda}{\pi}e^{-s},\\
 F_I(v)&=\int_I d(s)q(s)
       \frac{\exp\!\left(b\{(v-\log q(s))/b\}\right)}{\lambda-1}\,ds,\\
 F_\sigma&=F_{(\sigma,b-\sigma)},\\
 I_\sigma&=\left(\sigma,\frac{b-\sigma}{2}\right)
       \cup\left(\frac{b+\sigma}{2},b-\sigma\right).
 \end{split}
 \tag{16}
$$
A geometric band sum gives
$$
 \frac2\pi\int_0^U m_v(u)\,du=F_\sigma(v),\qquad
 H(v,0)=F_{I_\sigma}(v).
 \tag{17}
$$
Indeed, choose a representative $v=\log t$ with $t$ sufficiently large. Parametrize the whole model integral by $u=t\lambda^{1-j}e^{-s}$ with $j\in\mathbb Z$, $0<s<b$. On $0<u<G$, all nonzero terms have $j\ge1$ for that choice of representative. In each band,
$(2/\pi)|du|=t\lambda^{-j}d(s)\,ds$. Sum over
$j>\log_\lambda(t/q(s))$; the resulting geometric sum is the kernel in (16). If $a=\log_\lambda(t/q(s))$ is an integer, the first allowed index is $a+1$, and the sum is $q(s)/(\lambda-1)$, exactly the fractional-part-zero value in (16). Thus the kernel also matches the strict convention at equality, and (17) holds as an identity of integrals. When $\kappa=0$, the second residue is $2s\pmod b$, so the two trims intersect exactly in $I_\sigma$. In (1),
$$
 0<F_{I_\sigma}(v)<F_\sigma(v)\quad\hbox{for every }v,
 \tag{18}
$$
with uniform positive lower and upper gaps on the compact period: both $I_\sigma$ and its complement inside $(\sigma,b-\sigma)$ have positive length, and the kernel is positive and bounded above and below there. For fixed $\sigma>0$, the perpendicular coefficient $D_\sigma(v,t^2\sigma)$ in [J, (4), (6)] equals $F_{I_\sigma}(v)$ whenever $t\ge a_1/(2\sqrt\sigma)$.

::: {.theorem #thm-ou-clairaut-axis-sharp-envelope title="The sharp perpendicularity envelope for Clairaut tails" status="written-proof" proof="pf-ou-clairaut-axis-sharp-envelope" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 2" request="https://github.com/the-omega-institute/trureturing-requests/issues/4766"}
Uniformly on bounded $|\kappa|\le M$,
$$
 tJ_{\kappa/t^2}(t)=H(\log t,\kappa)+o_{r,\sigma,M}(1).
 \tag{19}
$$
The same is true of $J_{T,\kappa/t^2}(t)$ when $t=o(\log T)$. The function $H$ is jointly continuous on the phase circle times $\mathbb R$.

More precisely, let $t_n\to\infty$, and let $0\le\rho_n\le1$. Then
$$
 \sup_{|c|\le\rho_n}
 \left|t_nJ_c(t_n)-F_{I_\sigma}(\log t_n)\right|\longrightarrow0
 \quad\Longleftrightarrow\quad t_n^2\rho_n\longrightarrow0.
 \tag{20}
$$
Replacing $J_c$ by $J_{T_n,c}$ leaves this equivalence valid whenever $t_n=o(\log T_n)$. Hence the worst-case angular envelope about $\pi/2$ is exactly $o(t^{-2})$, since $|\cos(\pi/2+\delta)|\sim|\delta|$.

:::

::: {.proof #pf-ou-clairaut-axis-sharp-envelope}
*The crossover and continuity.* For $c=\kappa/t^2$, the exact second scalar in (6) is
$$
 w=t^{-2}\left|(1+\kappa/t^2)u^2-\kappa\right|.
 \tag{21}
$$
On bounded $u,\kappa$, it is $O_M(t^{-2})$. On retained second bands, (8) gives $A(Y)w\ge g_*$, so their second threshold is automatic for sufficiently large $t$. The remaining second decision is precisely its trim.

For fixed $v,\kappa$, the exceptional $u>0$ where this trim changes discontinuously are solutions of
$|u^2-\kappa|=\exp(2v-lb-\sigma)$ or
$|u^2-\kappa|=\exp(2v-lb-(b-\sigma))$, together with cancellation. These are countably many points. The first trim and first model threshold also have only countably many exceptional points. Consequently dominated convergence proves continuity of (15), and also of the variant replacing $u^2$ by $a u^2$, jointly near $a=1$. Compactness makes this continuity uniform for $v\pmod b$, $|\kappa|\le M$, $a$ near one. Equation (21) therefore converges to (15) uniformly on that compact parameter set. Combined with (7), this proves (19). In particular the Haar error may be written $O_{r,\sigma}(t^{-1})+\omega_M(O_M(t^{-2}))$, for a modulus $\omega_M(h)\to0$. The sampling error is the explicit one in (7).

We supply the small-radius argument needed for the necessity in (20), rather than inferring necessity from a single large critical constant. Fix a phase $v$. The retained set of positive arguments of $R_v^{(2)}$ is the union of intervals
$$
 (\ell_l,r_l)=
 \left(e^{2v-lb-(b-\sigma)},e^{2v-lb-\sigma}\right),\qquad l\in\mathbb Z.
 \tag{22}
$$
Choose any lower endpoint $k_0=\ell_l>0$, as small as desired. For $0<h\ll k_0$, compare $H(v,-(k_0-h))$ with $H(v,-k_0)$. Near $u=0$, the latter second mask is one, while the former loses exactly $0<u\le\sqrt h$. Choose a fixed small neighbourhood in $u^2$ meeting no other endpoint in (22). Outside that neighbourhood, only finitely many endpoints can affect $0<u<U$; all are bounded away from $u=0$. Moving $k_0$ by $h$ changes their preimage lengths by $O_{v,k_0}(h)$. Since $0\le m_v\le1$,
$$
 H(v,-(k_0-h))-H(v,-k_0)
 =-\frac2\pi\int_0^{\sqrt h}m_v(u)\,du+O_{v,k_0}(h).
 \tag{23}
$$
For small $h$ the first threshold is automatic on this interval. In every shell $(a/\lambda,a)$, the residue $s_v(u)$ traverses a whole period; using $du=u\,|ds|$ gives
$$
 \int_0^a m_v(u)\,du\ge\frac{b-2\sigma}{\lambda}\,a
 \quad(0<a<g_*).
 \tag{24}
$$
The square-root term in (23) dominates its $O(h)$ remainder. Thus $H(v,\kappa)$ is not constant on any interval $(-\varepsilon,0)$, however small. In particular,
$$
 \forall v\ \forall\varepsilon>0\ \exists\kappa\in(-\varepsilon,0):
 H(v,\kappa)\ne H(v,0).
 \tag{25}
$$

If $t_n^2\rho_n\to0$, uniform continuity and (19) prove (20). Conversely, if this fails, take a subsequence with $t_n^2\rho_n\ge\varepsilon>0$ and $\log t_n\pmod b\to v$. By (25), choose a fixed $\kappa\in(-\varepsilon,0)$ with $H(v,\kappa)\ne H(v,0)$. Then $c_n=\kappa/t_n^2$ is admissible on the subsequence, and (19) and continuity give a nonzero limiting discrepancy. The uniform sampling error in (7) proves the empirical version.
:::

There is also a direct empty-event witness with no limiting integral to evaluate. Fix any phase $v_0\in[0,b)$. Choose an integer $M$ so large that, for
$$
 Q=e^{2v_0}\lambda^M,\qquad \log(1+U^2/Q)<\sigma,
$$
and put $t_n=e^{v_0}\lambda^n$, $c_n=-Q/t_n^2$. For large $n$, $c_n\in[-1,0)$, and every exact first-tail point has $0<u<U$. Its second logarithm is
$$
 Y=(2n-M)b-\log\left(1+(1-Q/t_n^2)u^2/Q\right).
 \tag{26}
$$
Its residue lies strictly in $(b-\sigma,b)$, so the joint event is empty. At $u=0$ the first event is excluded anyway. In contrast, the perpendicular normalized tail converges to $F_{I_\sigma}(v_0)>0$. Thus the assertion that *all* $c=O(t^{-2})$ preserve the perpendicular coefficient is false, with an explicit constant-multiple-$t^{-2}$ witness.

An aggregate leading coefficient need not identify the registered axes. In fact, for each prescribed phase $v$, there are nonzero constants $\kappa_-<0<\kappa_+$ with
$$
 H(v,\kappa_-)=H(v,\kappa_+)=F_{I_\sigma}(v).
 \tag{27}
$$
To prove this, take $|\kappa|\gg U^2$. On either sign half-line, $|u^2-\kappa|$ is then uniformly close, in logarithmic relative distance, to $|\kappa|$. Choose arbitrarily large $|\kappa|$ for which $2v-\log|\kappa|\pmod b$ is at the centre of an excluded gap; the whole second mask is zero. Choose others at the centre of the retained interval; the whole mask is one. These choices are possible at every large scale by the period $b$, and give respectively $H=0$ and $H=F_\sigma(v)$ on each half-line. Continuity, (18), and the intermediate value theorem prove (27). Along any thresholds with $\log t_n\pmod b\to v$, the two registered sequences $c_{\pm,n}=\kappa_\pm/t_n^2$ have the same perpendicular leading frequency, by (19). The axes can be chosen explicitly as $u_1=i$, $u_2=c i+\sqrt{1-c^2}\,j$. They are distinct registered configurations at each large $n$. Equation (27) is coincidental equality of a frequency; (20) is a worst-case statement over an entire envelope.

The choices can also be made for an arbitrary prescribed sequence of phases, without assuming a phase limit. To check the required uniform bound, choose an integer $M$ large enough, and for $0\le v<b$ use test magnitudes
$$
 K_{\rm out}(v)=e^{2v+Mb},\qquad
 K_{\rm in}(v)=e^{2v+Mb-b/2}.
$$
Their frozen second residues are respectively $0$ and $b/2$. Taking $M$ sufficiently large makes the logarithmic variation over $0<u<U$ smaller than both $\sigma$ and $b/2-\sigma$, uniformly in $v$ and in the sign of $\kappa$. Thus $H(v,\pm K_{\rm out}(v))=0$ and $H(v,\pm K_{\rm in}(v))=F_\sigma(v)$. The intermediate-value choices in (27) lie in one fixed compact annulus of nonzero $|\kappa|$. For any prescribed thresholds $t_n\to\infty$, select such $\kappa_{\pm,n}$ at $v_n=\log t_n\pmod b$. Uniformity in (19) gives
$$
 t_nJ_{\kappa_{\pm,n}/t_n^2}(t_n)
       -F_{I_\sigma}(\log t_n)\longrightarrow0
$$
for both distinct registered sequences, with the same empirical conclusion when $t_n=o(\log T_n)$.

## The intermediate regime and the signed strict boundaries

We now retain the exact second threshold when its scalar nearly freezes. Write
$$
 C=|c|>0,\qquad \epsilon=\operatorname{sgn}c,\qquad y_0=-\log C,
 \qquad a=\frac{1+c}{t^2C}.
$$
When $t^2C\to\infty$, the cancellation root is outside the bounded first-tail support for large $t$, and (2) gives the exact identity there
$$
 Y=y_0-\log(1-\epsilon a u^2),\qquad
 Y-y_0=\epsilon a u^2+O_{r,\sigma}(a^2),\qquad a\to0.
 \tag{28}
$$
The case $c=-1$ has no event. Other cases near a band endpoint of $y_0$ remain outside the second trim for large $t$, unless the residue of $y_0$ is in $[\sigma/2,b-\sigma/2]$; this follows directly from (28). On a sequence where the second event can survive, write $y_0=(k-1)b+s_0$ in that central interval and keep
$$
 B_t=\min\{b-\sigma,S_k(t)\},\quad
 \mathcal L_t=\frac{\sigma-s_0}{a},\quad
 \mathcal H_t=\frac{B_t-s_0}{a},
 \tag{29}
$$
where $S_k(t)$ is the **exact** value (11).

Suppose along a sequence that $\epsilon$ is fixed, $\log t\pmod b\to v$, and
$\mathcal L_t\to\mathcal L$, $\mathcal H_t\to\mathcal H$ in the extended real line. Then
$$
 tJ_c(t)\longrightarrow
 \frac2\pi\int_0^U m_v(u)
          \mathbf1_{\{\mathcal L<\epsilon u^2<\mathcal H\}}\,du.
 \tag{30}
$$
The same holds for $J_{T,c}$ under $t=o(\log T)$. Indeed, (28) divided by $a$ converges uniformly to $\epsilon u^2$. Equation (11) becomes precisely the two strict comparisons in (29). Every finite equality $\epsilon u^2=\mathcal L$ or $\mathcal H$ has zero Lebesgue measure, and dominated convergence with (7) proves (30), including empty or coincident limiting bounds. Formula (30) is the signed boundary description: it does not decide a strict threshold by substituting equality into a frozen leading value.

Several consequences locate the two competing scales.

* If $t^2C\to\infty$ and $tC\to0$, the second threshold is automatic whenever its trim holds, since $A(Y)w\ge g_*$ and $w/C\to1$. If the frozen residue $s_0$ stays inside the retained interval at distance much larger than $a$ from its endpoints, then
  $tJ_c(t)-F_\sigma(\log t)\to0$. If it stays outside at such a distance, then $tJ_c(t)\to0$. At a boundary, (29)–(30) give the split between these alternatives. Oscillations of $-\log|c|\pmod b$ can therefore prevent any single intermediate limiting coefficient.
* If $tC\to\beta\in(0,\infty)$ and $s_0\to s\in(\sigma,b-\sigma)$, the strict nonboundary decision is $g(s)>\beta$ for the full single-tail coefficient, and $g(s)<\beta$ for zero. Equality must use (29), because here $a\sim1/(\beta t)$ and the exact $S_k(t)$, including the additive one in $a_k$, can affect the limit.
* Every joint-tail point obeys the explicit cutoff bound below, obtained by applying (8) twice.

The cutoff bound is
$$
  |c|\le w_c(z)+(1+c)z^2
       \le\frac{G}{t-C_\sigma}
          +\frac{2G^2}{(t-C_\sigma)^2}.
  \tag{31}
$$
The nonboundary decisions above also follow quantitatively from (8): on the retained second band, $A(Y)w=g(s(Y))+O_{r,\sigma}(w)$. Under $tC\to\beta>0$, (28) gives $w/C\to1$ and $s(Y)-s_0\to0$, so $A(Y)/t\to g(s)/\beta$. Under $tC\to0$, the same identity bounds $A(Y)/t$ below by $g_*/(tw)\to\infty$.

Thus $\liminf t|c|>G$ makes the event eventually empty; in particular $t|c|\to\infty$ does so. Fixed nonzero registered axes have an eventual empty joint tail. This includes the coaxial endpoint of [J]; the antiparallel endpoint is already empty from $w=1$.

Here are two exact boundary witnesses. They also show why a finite diagnostic cannot replace the boundary argument.

First take
$$
 c_n=e^{-(4nb+\sigma)},\qquad
 t_n=e^{3nb+3\sigma/4}.
 \tag{32}
$$
Then $t_n^2c_n\to\infty$, $t_nc_n\to0$, and $y_{0,n}=4nb+\sigma$ lies exactly at the excluded lower trim endpoint. Nevertheless (28) gives $Y>y_0$ for every nonzero first-tail point, with a uniformly vanishing positive displacement. Thus all such points satisfy the second trim for large $n$, and the second threshold is automatic. Consequently
$$
 t_nJ_{c_n}(t_n)\longrightarrow F_\sigma(3\sigma/4)>0.
 \tag{33}
$$
Freezing $Y$ at $y_0$ and applying the strict trim there would instead give zero.

For a strict threshold witness, fix any $s_*\in(\sigma,b-\sigma)$, and, for integers $k\to\infty$, put
$$
 C_k=e^{-((k-1)b+s_*)},\quad t_k=A_k(s_*),\quad
 c_k^+=C_k,\quad c_k^-=-C_k.
 \tag{34}
$$
Here $t_kC_k\to g(s_*)$, $\log t_k\pmod b\to v_*:=\log q(s_*)\pmod b$, and the frozen second norm is exactly $t_k$. For $c_k^+$, (28) gives $Y>y_0$, so strict monotonicity of $A_k$ makes the joint event empty for large $k$. For $c_k^-$, $Y<y_0$, so every first-tail point has $A(Y)>t_k$, and its second trim holds. Therefore
$$
 t_kJ_{c_k^+}(t_k)=0,\qquad
 t_kJ_{c_k^-}(t_k)\longrightarrow F_\sigma(v_*)>0.
 \tag{35}
$$
The common band index remains $k$, since the displacement is $O(1/t_k)$ and $s_*$ is strictly inside the retained interval.

There is a second, independent way to lose mass in (34): replacing the exact inverse norm by $A^0(y)=\lambda^j q(s)$ on the band $y=(j-1)b+s$. Write
$$
 B_*=(e^{2s_*}-1)^{-1/2}>0,\qquad
 D_*={e^{2s_*}\over e^{2s_*}-1}>0,\qquad g_0=g(s_*)>0.
$$
The expansion of (3) is
$$
 A_k(s_*)=\lambda^kq(s_*)+B_*+O_{r,s_*}(t_k^{-1}).
$$
For the negative sign in (34), uniformly on bounded $u$, (28) and differentiation of $q$ give
$$
 t_k\left({A^0(Y)\over t_k}-1\right)
      \longrightarrow -B_*+{D_*\over g_0}u^2.
 \tag{36}
$$
Hence the approximate second threshold rejects the interval
$0<u^2<B_*g_0/D_*$, although the exact threshold accepts every $u>0$. The first model has positive mass in every interval $(0,\delta)$, by (24). The rejected leading mass is therefore strictly positive. More explicitly, the approximate joint coefficient converges to
$$
 \frac2\pi\int_0^U m_{v_*}(u)
       \mathbf1_{\{u^2>B_*g_0/D_*\}}\,du
       <F_\sigma(v_*).
$$
This is an analytic witness that dropping the lower-order inverse-norm contribution at a frozen strict threshold gives the wrong limiting mass. The sampling argument also applies to this approximate event, since its second-band threshold is still monotone. Thus the frequency comparisons in (33)–(36) transfer to sampled zeros under the growth hypothesis of Theorem 1.

## Finite-family geometric calibration and bilateral transfer

The probability laws so far concern the pointwise inverse norm (3) and exact registered scalar preparation (2). We now specify a sufficient accuracy for transferring them to the actual geometric probes. This is a conditional, height-dependent realization using the finite-family calibration already proved in [C, (14)–(16), (55)–(56)] and [J, full-slot realization]. It retains the physical rotation angle $h$ and the menu Gram matrix $G_D$. These quantities, and $A_D$ below, are evaluated for the particular calibrated probe; all uniform bounds range over both finite probe families.

At each height use the truncation in the proof of Theorem 1 with $\varepsilon=t/K\to0$. It removes $O(\varepsilon/t)$ Haar phase mass, and its empirical normalized mass is
$O_{r,\sigma}(\varepsilon+t/K)$. The first retained logarithms have $z\ge\varepsilon/t$; the second have $w\ge\varepsilon^2/t^2$ whenever cancellation is possible. In the large-$|c|$ case (9) already gives that latter cutoff for sufficiently small $\varepsilon$. There are therefore finitely many first and second bands at every height, including when the cancellation zero moves with $c$. Their closures at $s=\sigma,b-\sigma$ are compact subsets of the original strict bands $0<s<b$. In the inherited momentum coordinates these compact intervals are exactly
$$
 P_{j,\sigma}=[f_j e^{\sigma-b},f_j e^{-\sigma}]
 =\left[r\lambda^{-j}e^\sigma/\sqrt2,
             r\lambda^{-j}e^{-\sigma}\right],
$$
as in [C, (55)]. The trim parameter in that equation is $\sigma$ here; it is distinct from the physical slot angle $h$ below. These families are eligible for the common positive prefix, common spanning menu and uniform small-$D$ expansions in [C]. If its control-distance conclusion (56) is also used, its separate auxiliary tolerance must satisfy $\epsilon(D)\to0$ and $\sup\theta(D)/\epsilon(D)\to0$; on each such finite family $\epsilon(D)=D^a$, $0<a<2$, meets those conditions. This auxiliary tolerance does not replace the inverse-norm accuracy required below. The scalar trim decisions remain the exact decisions in (4).

For each forward full slot $g_i$ and its reverse, use the same initial meridional unit probe $\xi$. The exact Rodrigues identity from [J, (14)] is
$$
 {\pi(g_i)\xi-\pi(g_i^{-1})\xi\over2\sin h}=K_i\xi.
 \tag{37}
$$
For the departure-registered plane generator $w\wedge v$, $v\perp w$,
$$
 \langle(w\wedge v)\xi,(w\wedge v')\xi\rangle
 =\langle w,\xi\rangle^2\langle v,v'\rangle
       +\langle v,\xi\rangle\langle v',\xi\rangle.
 \tag{38}
$$
Thus its singular values on the meridional menu space are $1$ and
$|\langle w,\xi\rangle|$, with the latter repeated in the remaining directions. The common prefix is orthogonal and preserves this calculation. Form the column matrix in (37), multiply by $G_D^{-1/2}$, and take the reciprocal of its smallest singular value. The uniform transport expansions on compact strict families in [C] and the singular-value realization of (3) in [J] give a recovered inverse norm $\widehat A$ with
$$
 \sup_{\text{retained family}}|\widehat A/A-1|\le\eta_T
 \tag{39}
$$
after choosing a sufficiently small $D=D_T>0$. This is a choice at each height, not a uniform rate for a fixed device.

For the bounded critical crossover $t^2c=O(1)$, or the intermediate regime with $t|c|\to0$, the retained second threshold is automatic. There $\eta_T\to0$ suffices for threshold stability. To retain the exact-threshold uniform law for **all** $c$, including (34), choose instead
$$
                  t\eta_T\longrightarrow0.
 \tag{40}
$$
We justify both the sufficiency and its worst-case order.

For sufficiently small relative error, the measured joint event lies between the exact events with both thresholds $t/(1-\eta_T)$ and $t/(1+\eta_T)$. The first threshold strip has normalized Haar mass $O_{r,\sigma}(\eta_T)$: on each band, $|d\log A_j/ds|$ is bounded below on the fixed trim for large $t$, and the same geometric sum as in the proof of (8) applies.

If a second threshold strip is met on a first-tail point, then its second retained norm is $A(Y)\asymp t$. Equation (8), now in both directions, gives $w\asymp1/t$; the first tail gives $z=O(1/t)$. It follows that $|c|\asymp1/t$ and $1+c\asymp1$. On the bounded $u$-support its logarithm ranges over $O(1/t)$, so only $O_{r,\sigma}(1)$ second bands can meet the strip. On a retained band the exact derivative $|d\log A_k/ds|$ is bounded above and below by positive constants when $A_k\asymp t$. Thus the strip has $Y$-width $O_{r,\sigma}(\eta_T)$, $w$-width $O_{r,\sigma}(\eta_T/t)$, and, from (2), $u^2$-width $O_{r,\sigma}(t\eta_T)$. Its total $u$-length is at most $O_{r,\sigma}(\sqrt{t\eta_T})$, including a root at $u=0$. Hence the normalized Haar discrepancy caused by (39) is at most
$$
 O_{r,\sigma}\bigl(\eta_T+\sqrt{t\eta_T}\bigr).
 \tag{41}
$$
The proof of Theorem 1 applies unchanged to two unequal thresholds comparable to $t$: the same interval counts, discarded coverings and mode bounds hold. Applying it to the two enclosing exact events therefore controls empirical atoms as well, with the same vanishing sampling error as in (7). Equations (40)–(41) prove the uniform threshold transfer. Exact registered scalar preparation means that no trim decision itself is perturbed by (39).

Writing $\widehat J_{T,c}$ for the resulting calibrated frequency on the retained finite family (and rejecting the discarded covering), this gives the quantitative form
$$
 \begin{split}
 t\widehat J_{T,c}(t)
 &=\mathcal K_{t,c}(\log t)\\
 &\quad+O_{r,\sigma}\!\left(
 \frac1t+\frac tK\log\frac{eK}{t}+\frac1L+KE_T
       +\eta_T+\sqrt{t\eta_T}\right).
 \end{split}
$$
The discarded covering contributes $O_{r,\sigma}(\varepsilon+t/K)$ after normalization, by the same endpoint-safe polynomial bound, and is absorbed here. For each given $c$, the finite family and $D_T$ may be chosen separately; the probability and perturbation estimates themselves are uniform in $c$.

For guarantees based solely on the relative-error bound (39), the order in (40) cannot in general be relaxed to merely $\eta_T=o(1)$, or even $\eta_T=O(1/t)$, while demanding uniform validity of strict threshold coefficients. For $c_k^+$ in (34), let the second norm be overestimated by a relative $\delta/t_k$, with any fixed $\delta>0$, and keep the first norm exact. Direct differentiation of (3) and (28) gives
$$
 t_k\left({A(Y)\over t_k}-1\right)
       \longrightarrow-{D_*\over g_0}u^2.
 \tag{42}
$$
The overestimate consequently accepts $0<u^2<\delta g_0/D_*$, of positive first-model mass by (24), whereas the exact event is empty. Thus a relative error of a fixed multiple of $1/t$ already changes the leading coefficient at a permissible strict threshold. A condition more adapted to a particular frozen boundary is that its logarithmic threshold error be $o(a)$, with $a$ from (28); at the $t|c|\asymp1$ boundary this is exactly the order $o(1/t)$. The exact finite-height family allows the stronger choice (40). This sharpness argument concerns what the accuracy bound guarantees; it does not posit a physical detector-noise distribution.

Finally, the bilateral realization is the one already established in [J]: specified forward and reverse slot lifts in three-dimensional registration can be synthesized and decoded through the fixed 66-rule integer system, starting at the common calibrated state. It is not an additional exact-scalar preparation theorem. If the decoded vector error is at most $\delta_T$, the perturbation of the smallest singular value for a three-column menu is bounded there by
$$
 B_T^{\rm replay}
 =\frac{\sqrt3\,\delta_T\|G_D^{-1/2}\|}{|\sin h|}.
 \tag{43}
$$
Choose $D_T$ so that its geometric relative inverse-norm error is $o(1/t)$, and then choose the synthesis accuracy so that, uniformly on the finite retained family,
$$
              t A_{D_T} B_T^{\rm replay}\longrightarrow0.
 \tag{44}
$$
Indeed if $s_{\min}=1/A_{D_T}$ and its perturbation is $\Delta$, then
$|(s_{\min}+\Delta)^{-1}/A_{D_T}-1|\le A_{D_T}|\Delta|/(1-A_{D_T}|\Delta|)$.
Equations (43)–(44) therefore make the replay contribution satisfy (40). The frozen synthesis and integer replay theorem in [J] supplies arbitrarily small $\delta_T$ on each such finite family. Its address duration is computed from its replay overlaps; $h$ and $G_D$ in (37), (43) come from physical calibration and cannot be replaced by address counts.

The resulting statement is a calibrated, conditional law for registered geometry and exact-tail frequencies. It uses the actual $r$, exact common registered $c$, the frozen RH sampling premise, and finite geometry and accuracies chosen at each height. It establishes both aggregate non-identifiability (27) and the sharp uniform stability envelope (20). To turn it into a detector claim, one would still need a specified preparation/measurement error model and a proof that it preserves the scalar trim decisions, the inverse-norm accuracy (40), and the finite-height hypotheses. No universal clock, detector-noise equivalence, or fixed-hardware law follows from the present construction.

## Recovering the registered angle from two scalar readings

For the equal-angle quaternion preparation in (2) and [J], let $c\in[-1,1]$ be the inner product of the oriented axes. At a known first scalar $z\in(0,1)$, the second scalar is $w=\lvert z^2-c(1-z^2)\rvert$. Dividing by $1-z^2$ gives the distance $\lvert c-d\rvert$ to the known anchor $d=z^2/(1-z^2)$. How accurately must two such distances be measured to resolve the reflection ambiguity in $c$?

::: {.theorem #thm-ou-clairaut-axis-two-readings title="The sharp angular ambiguity of two unsigned scalar readings" status="written-proof" proof="pf-ou-clairaut-axis-two-readings" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 3" request="https://github.com/the-omega-institute/trureturing-requests/issues/4767"}
Choose $0<z_1<z_2<1/\sqrt2$, so $0<d_1<d_2<1$, and put $D=d_2-d_1$. The reports $y_1,y_2$ obey deterministic additive bounds $\lvert y_i-\lvert c-d_i\rvert\rvert\le\epsilon$ in these normalized distance coordinates. The smallest worst-case absolute error of estimating $c$ is
$$
\mathcal R(\epsilon)=
\begin{cases}
\epsilon,&0\le\epsilon<D/2,\\
1-d_2+\epsilon,&D/2\le\epsilon<d_2,\\
1,&\epsilon\ge d_2.
\end{cases}
$$
In particular, crossing $D/2$ changes the worst-case error from just below $D/2$ to $1-(d_1+d_2)/2$. Exact readings determine $c$.

For the angle $\theta=\arccos c$, with loss measured in radians, the same observations give the minimax radius
$$
\mathcal R_\theta(\epsilon)=
\begin{cases}
\arcsin\sqrt{\epsilon},&0\le\epsilon<D/2,\\
\arccos\sqrt{d_2-\epsilon},&D/2\le\epsilon<d_2,\\
\pi/2,&\epsilon\ge d_2.
\end{cases}
$$
:::

::: {.proof #pf-ou-clairaut-axis-two-readings}
Take two candidate inner products $c,c'$ and put $m=(c+c')/2$ and $\Delta=\lvert c-c'\rvert$. If an anchor is outside their interval, the two distances to it differ by $\Delta$. If it lies inside, the difference in absolute value is $2\lvert m-d_i\rvert$. Hence the maximum difference between their two ideal reports is
$$
\min\bigl(\Delta,\ 2\max(\lvert m-d_1\rvert,\lvert m-d_2\rvert)\bigr).
$$
The candidates can give a common observed pair exactly when this difference is at most $2\epsilon$. One direction follows from the triangle inequality. For the other, take the coordinatewise midpoint of the two ideal report pairs.

For every observed pair with a nonempty feasible set of inner products, take the midpoint of that set's minimum and maximum. Its worst error for the given pair is half the set's diameter, and any estimate has at least that error for one of the two extrema. Thus $\mathcal R(\epsilon)$ is half the largest separation between compatible candidates.

If $\epsilon<D/2$, the anchor-distance term is at least $D>2\epsilon$ for every $m$, so compatibility requires $\Delta\le2\epsilon$. This separation is attained by a pair centered at zero. If $\epsilon\ge D/2$, pairs with $\Delta>2\epsilon$ can instead be compatible when $m\in[d_2-\epsilon,d_1+\epsilon]$. At a given midpoint $m\in[-1,1]$, the greatest possible separation is $2(1-\lvert m\rvert)$. For $D/2\le\epsilon<d_2$, choose $m=d_2-\epsilon$, the feasible midpoint nearest zero. Its separation $2(1-d_2+\epsilon)$ exceeds $2\epsilon$ and attains the upper bound. For $\epsilon\ge d_2$, the endpoints $c=-1,1$ are compatible.

The optimal estimate for a given feasible report is the midpoint of the smallest and largest feasible angles. Its worst error is half their separation. To maximize this separation among compatible pairs, first fix the inner-product separation $\Delta$. The angular separation is
$$
\arccos(m-\Delta/2)-\arccos(m+\Delta/2).
$$
It is even in $m$. For $m\ge0$ its derivative on the interior is $[1-(m+\Delta/2)^2]^{-1/2}-[1-(m-\Delta/2)^2]^{-1/2}\ge0$, since $\lvert m+\Delta/2\rvert\ge\lvert m-\Delta/2\rvert$. By continuity the maximum is attained with one inner product at an endpoint of $[-1,1]$. For compatible pairs with $\Delta\le2\epsilon$ and $\epsilon<d_2<1$, the maximum angular separation is therefore $\arccos(1-2\epsilon)$.

For a compatible pair with $\Delta>2\epsilon$ in the middle regime, its midpoint satisfies $m\ge d_2-\epsilon>0$. At a fixed such $m$, expanding the interval to $[2m-1,1]$ increases its angular separation and preserves compatibility, since both anchor constraints depend only on $m$. The separation $\arccos(2m-1)$ is largest at $m=d_2-\epsilon$, where it exceeds $\arccos(1-2\epsilon)$ because $d_2<1$. The half-angle identities give the first two branches. In the last regime, the compatible pair $(-1,1)$ already spans the full angular range.
:::

Thus the worst-case angular error is asymptotic to $\sqrt\epsilon$ below the reflection threshold as $\epsilon\to0$. The endpoint pair shows that this rate is attained near parallel or antiparallel axes. On a fixed interior range $\lvert c\rvert\le a<1$, clipping the inner-product estimate to that range and applying the mean value theorem instead gives angular error at most $\epsilon/\sqrt{1-a^2}$ below the same threshold.

### Two preparations at the joint-tail scale

For $z_i=u_i/t$ with fixed $0<u_1<u_2$, the sharp deterministic error threshold is
$$
\frac{D}{2}
=\frac{(u_2^2-u_1^2)t^{-2}}{2(1-u_1^2/t^2)(1-u_2^2/t^2)}.
$$
Thus two registered scalar preparations in the high-threshold range resolve the signed axis inner product with absolute error at most $\epsilon$ when their normalized report error is less than this threshold. At or above it, an unrestricted pair of signed axis inner products can give indistinguishable reports even when their separation tends to two. This concerns two individual scalar reports at known preparations, before the Clairaut retention and frequency aggregation. The error model uses a common $c$, known $z_1,z_2$, and deterministic bounds on the normalized reports.

### Choosing the preparations from finite-height zero phases

Assume the frozen classical RH premise in [RH] and count the phases $x_\gamma=\{\gamma\log 2/(2\pi)\}$, $0<\gamma\le T$, with analytic multiplicity. For a circle interval $I$, its empirical proportion differs from its length by $O(1/\log T)$, uniformly in the endpoints. In fact, take the degree $K=\lfloor\log T/(4\log6)\rfloor$ from Theorem 1. The one-sided interval polynomials have integral error $O(1/K)$ and bounded $L^1$ norms. The absolute sum of the nonzero mode main terms in (13) is $O(1/\log T)$, and the sum of the mode remainders is $O(KT^{-3/4}\log T)$. The upper and lower polynomials hold pointwise for the open interval, including its endpoints.

Given any fixed $0<u_1<u_2$ and $t\to\infty$ with $t=o(\log T)$, put $\delta_T=\sqrt{t/\log T}$. Each condition $\lvert t\lvert\cos\pi x_\gamma\rvert-u_i\rvert<\delta_T$ defines two phase intervals of total length at least $4\delta_T/(\pi t)$, by the density $2/\bigl(\pi\sqrt{1-z^2}\bigr)$ of $z=\lvert\cos\pi x\rvert$. This length dominates the interval error, so the two disjoint windows each contain a sampled phase for all sufficiently large $T$. Prepare the pair at the resulting known values $z_i=(u_i+O(\delta_T))/t$ with a common registered $c$. Their threshold remains $(u_2^2-u_1^2+o(1))/(2t^2)$. This establishes the existence of the preparations in the inclusive finite-height sample. The deterministic report error bounds are separate assumptions of the measurement result.

## Sources

The finite-height estimates, geometric calibration and integer replay use the following fixed sources.

* **[J]** *Phase Tails and Bilateral Replay for Equal-Time Turns*, Books frozen revision [a2544a7, appendix-g-clairaut-joint-readouts.md](https://github.com/the-omega-institute/trureturing-books/blob/a2544a7075f7669b439af513180394fe2bf31379/books/omega-unification/en/appendix-g-clairaut-joint-readouts.md). Used at (1)–(3) for quaternion and pointwise inverse-norm conventions, (3)–(4), (8), (11) for the prior single/perpendicular coefficients, (12) and its proof for modes and endpoint-safe interval bounds, and “Full-slot realization and fixed integer readouts,” including (14)–(15), for finite-family slot calibration, synthesis and bilateral decoding.
* **[L]** Books frozen revision [1cbfdff, appendix-c.md, C.1](https://github.com/the-omega-institute/trureturing-books/blob/1cbfdff43e234ea9a88f282c2a19e5a29ee67a61/books/omega-unification/en/appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff). Its explicit varying-base sharp-cutoff Landau bound supplies (13), under the same RH and analytic-multiplicity convention as [J]. Its fixed-base limit alone would not prove Theorem 1.
* **[C]** *Control-distance limit for equal-slot Clairaut comparisons*, Books frozen revision [f4b2636, appendix-g-clairaut-control-distance.md](https://github.com/the-omega-institute/trureturing-books/blob/f4b2636c550001d7b381665eaaab85d245b481e0/books/omega-unification/en/appendix-g-clairaut-control-distance.md), (14)–(16), (55)–(56). These provide departure registration, exact full-slot lifts, uniform small-scale transport expansions and compact strict finite-family calibration; the calibrated singular-value readout is used as in [J].
* **[RH]** The named frozen classical RH premise imported by [J], [trureturing e63b1eb, D5/S3/Zeros/GRH.lean, line 18](https://github.com/the-omega-institute/trureturing/blob/e63b1ebbbc1220fcf01fd696a1ffbb1c9a17aeaa/D5/S3/Zeros/GRH.lean#L18). It is taken as a premise here, not proved or independently revalidated. All new arguments in this note are written analytic proofs; no new formal-verification claim is made.
