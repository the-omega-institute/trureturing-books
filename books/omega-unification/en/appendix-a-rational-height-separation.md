# Record Separation and Conditional Decoding at Finite Coordinate Height {#ou-rational-height-separation}

`ARGUED` How close can two different arithmetic records of rational unit quaternions be when the least denominator of their four fixed coordinates is at most an integer $H\geq1$? For the 48-class joint record $G/M$ and twelve-class record $G/N'$, the separation is at least $\sqrt{2H^2-1}/H^2$. We construct actual different-label rational pairs attaining this bound at every height $2n^2+1$, including $n=0$. The gaps between these heights give the sharp limit $H\Delta_C(H)\to\sqrt2$ for both records. With truth and all candidates in this domain, the existing full-reference RMS score metric gives universal unique-label recovery exactly when $2\varepsilon<(D/\sqrt6)\Delta_C(H)$. The same condition holds on the exact image of the promised domain under any known original native word.

The [rational frame classification](appendix-a-rational-observer-frames.md#ou-rational-frame-c80-classification) supplies the arithmetic labels and their native action. The [complete twelve-reference table in D.7](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition) supplies the projective metric and closed-ball geometry. This page proves separation on the fixed-coordinate denominator domain and its decoding consequences. The mechanism is an integer gap of at least one below Cauchy–Schwarz equality, together with different-label residue witnesses attaining that gap. The argument is a manual written derivation.

## Height, endpoints, and arithmetic labels {#ou-rational-height-setting}

Work in the rational Hamilton algebra

$$
\mathbb H_{\mathbb Q}=\mathbb Q\langle i,j\rangle/
(i^2=j^2=-1,\ ij=-ji),\qquad k=ij.
$$

For $q=a+bi+cj+dk$, let $\bar q=a-bi-cj-dk$, $\nu(q)=q\bar q=a^2+b^2+c^2+d^2$, and $\operatorname{Re}q=a$. The signed state group and its fixed-coordinate height are

$$
\begin{aligned}
G&=\{q\in\mathbb H_{\mathbb Q}:\nu(q)=1\},\\
h(q)&=\min\{d\in\mathbb Z_{>0}:dq\in\mathbb Z^4\}.
\end{aligned}
\tag{1}
$$

Coordinates always refer to the ordered basis $(1,i,j,k)$. In particular, (1) is the least denominator of a norm-one vector, not the height of an arbitrary representative of a projective ray. A member of $G$ has inverse $\bar q$.

Put $A=\mathbb Z_{(2)}=\{a/b\in\mathbb Q:b\text{ odd}\}$, $S=A+Ai+Aj+Ak$, and $R=G\cap S$. Let $\rho:S\to S/4S$ reduce odd denominators by their inverses modulo four. The [state definitions](appendix-a-rational-observer-frames.md#ou-rational-frame-setting), [full frame classification](appendix-a-rational-observer-frames.md#ou-rational-frame-c80-classification), and [joint-intersection formula (C79.4)](appendix-a-rational-observer-frames.md#ou-rational-frame-c79-joint-record) give the exact normal subgroups

$$
\begin{aligned}
\mathcal A_0&=\{\pm1,\pm i,\pm j,\pm k\},\\
\mathcal A_1&=\{\pm1\}\cup
\{\pm i+2j+2k,\ 2i\pm j+2k,\ 2i+2j\pm k\},\\
N&=\{q\in R:\rho(q)\in\mathcal A_0\},\\
N'&=\{q\in R:\rho(q)\in\mathcal A_1\},\\
M&=N\cap N'=\{q\in R:\rho(q)=1\text{ or }-1\}.
\end{aligned}
\tag{2}
$$

The sets $\mathcal A_0,\mathcal A_1$ in (2) are sets of residues. The source identifies $N'=\Phi_{1+i+j}(N)$, where $\Phi_h(q)=hqh^{-1}$, and proves $N,N',M\triangleleft G$, $G/N'\cong A_4$, and $|G/M|=48$. We use these classifications, including their full rational domain, without changing them. In particular

$$
\{1,-1\}\subset M\subset N'\subset R,\qquad i\notin N'.
\tag{3}
$$

The last assertion follows directly from $\rho(i)=i\notin\mathcal A_1$. The [coordinate-circle normal closure, especially (C22)–(C23)](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-global) explains this $N$. That local proof calls its normal closure $M$; here $M$ always denotes the joint-frame intersection in (2).

Let $[q]=\{q,-q\}$ and, for integer $H\geq1$, define

$$
S_H=\{[q]:q\in G,\ h(q)\le H\}\subset G/\{\pm1\}.
\tag{4}
$$

Both $h(q)$ and the label $\ell_C([q])=qC$, $C\in\{M,N'\}$, are independent of this sign choice by (3). All distances below are distances between the projective endpoints in (4). Set

$$
\begin{aligned}
\kappa(q,r)&=\operatorname{Re}(\bar q r)^2,\\
\delta([q],[r])&=\sqrt{1-\kappa(q,r)},\\
\Delta_C(H)&=\min\{\delta(x,y):x,y\in S_H,
                         \ \ell_C(x)\ne\ell_C(y)\}.
\end{aligned}
\tag{5}
$$

Changing either sign leaves (5) unchanged. The kernel and distance in (5) are the restriction of the existing full projective kernel and metric in [D.7](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition). They measure endpoint distances, with labels selecting the pairs. The [frame readout limits](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-limits) prove that this kernel does not descend to $G/C$, so choosing label representatives cannot define this distance on the finite quotient.

There are finitely many elements of $S_H$. Indeed, if $d=h(q)\leq H$ and $a=dq\in\mathbb Z^4$, then $\sum a_j^2=d^2$, hence $|a_j|\leq d$; there are only finitely many such integer vectors for each of the finitely many $d$. The pair $[1],[i]$ belongs to $S_H$ and has different labels for both records by (3). Thus the minimum in (5) is nonempty, finite and attained for every $H$ under consideration. Its value is positive, as will also follow from (8) below. No value at $H=0$ or convention for an empty different-label minimum is needed here.

## Separation bounds, sharp heights, and the full limit {#ou-rational-height-result}

Define

$$
\begin{aligned}
B(H)&=\frac{\sqrt{2H^2-1}}{H^2},\\
d_n&=2n^2+1\quad(n\in\mathbb Z_{\ge0}),\\
n(H)&=\left\lfloor\sqrt{\frac{H-1}{2}}\right\rfloor.
\end{aligned}
\tag{6}
$$

Then, for every integer $H\geq1$,

$$
B(H)\le\Delta_M(H)\le\Delta_{N'}(H)
          \le B(d_{n(H)}).
\tag{7}
$$

More precisely, every different-label pair in (5) satisfies

$$
\delta([q],[r])\ge B(H).
\tag{8}
$$

Write $q=a/d$, $r=b/e$, where $d=h(q)$, $e=h(r)$ and $a,b\in\mathbb Z^4$. Equality in (8) holds if and only if

$$
d=e=H,\qquad |a\cdot b|=H^2-1.
\tag{9}
$$

Equivalently, both least heights are $H$ and, after a possible sign change of $b$, the two numerators have squared difference two. This equivalence and (9) are assertions on actual admissible different-label pairs; a pair satisfying the numerical equalities must still satisfy the label condition in (5).

For both $C=M,N'$,

$$
\begin{aligned}
\Delta_C(d_n)&=B(d_n)\quad(n\ge0),\\
\Delta_C(1)&=1,\qquad \Delta_C(2)=\frac{\sqrt3}{2},
\qquad C=M,N',
\end{aligned}
\tag{10}
$$

and the full integer-$H$ limits are

$$
\lim_{\substack{H\to\infty\\H\in\mathbb Z}}H\Delta_C(H)=\sqrt2
\qquad(C=M,N').
\tag{11}
$$

## The integer gap and all equality cases {#ou-rational-height-gap}

The coordinate inner product is $q\cdot r=\operatorname{Re}(\bar q r)$. For the numerators above, $|a|=d$, $|b|=e$, and $m=a\cdot b\in\mathbb Z$. Distinct labels imply distinct projective endpoints: $r=\pm q$ would give the same label by (3). Equality in the real Cauchy–Schwarz inequality would make $a,b$ collinear and the norm-one endpoints equal up to sign. Consequently $|m|<de$, and integrality gives

$$
|m|\le de-1,\qquad
\delta([q],[r])\ge\frac{\sqrt{2de-1}}{de}.
\tag{12}
$$

For $t\geq1$, the function $f(t)=\sqrt{2t-1}/t$ is strictly decreasing: its square is $2/t-1/t^2$, with derivative $-2(t-1)/t^3<0$ for $t>1$. Strict decrease also holds from the endpoint $t=1$. Since $de\leq H^2$, (12) implies $\delta\geq f(H^2)=B(H)$.

Both inequalities are equalities exactly when $|m|=de-1$ and $de=H^2$. The bounds $d,e\leq H$ then force $d=e=H$. This proves necessity in (9), including $H=1$, where $m=0$. Conversely (9) substituted in (5) gives $\delta=B(H)$. To express the geometric condition, change the sign of $b$ so that $a\cdot b=H^2-1\geq0$. Then

$$
|a-b|^2=|a|^2+|b|^2-2a\cdot b=2.
\tag{13}
$$

Conversely (13) for two vectors of norm $H$ gives that dot product. An integer vector of squared norm two has exactly two nonzero coordinates, each $1$ or $-1$. Thus one may also describe every equality pair by $v=a-b\in\mathbb Z^4$, $|v|^2=2$, and $a\cdot v=1$, together with the true least heights and the different-label condition. The equation $a\cdot v=1$ follows by expanding $|a-v|^2=|a|^2$; it also proves the converse equal-norm assertion for such data. No unspecified real or projective representative enters this equality characterization.

As $M\subset N'$, a pair with different $N'$-labels necessarily has different $M$-labels. The set minimized over for $N'$ is therefore contained in the one for $M$, proving the middle inequality of (7). The first inequality follows from (8).

## Rational witnesses and both parity rows {#ou-rational-height-witnesses}

For every integer $n\geq0$, put $d=d_n$, $y=2n^2$, $z=2n$, and define

$$
q_n=\frac{1+yj+zk}{d},\qquad
r_n=\frac{i+yj+zk}{d}.
\tag{14}
$$

The identity

$$
1+y^2+z^2=1+4n^4+4n^2=(2n^2+1)^2=d^2
\tag{15}
$$

proves that both are actual rational members of $G$. The scalar coordinate of $q_n$ and the $i$-coordinate of $r_n$ equal $1/d$. If an integer $c>0$ clears the coordinates, then $c/d\in\mathbb Z$, so $d\mid c$. Both true least heights are therefore exactly

$$
h(q_n)=h(r_n)=d_n.
\tag{16}
$$

Their inner product is

$$
\begin{aligned}
q_n\cdot r_n&=\frac{y^2+z^2}{d^2}=1-\frac1{d^2},\\
\delta([q_n],[r_n])&=\frac{\sqrt{2d^2-1}}{d^2}=B(d).
\end{aligned}
\tag{17}
$$

It remains essential to check that this is a different-label pair. The Hamilton multiplication convention $ij=k$ gives the full relative quaternion

$$
\begin{aligned}
\bar q_n r_n
&=\frac{d^2-1+i+(y-z)j+(y+z)k}{d^2}\\
&=\frac{d^2-1+i+2n(n-1)j+2n(n+1)k}{d^2}.
\end{aligned}
\tag{18}
$$

Here $d$ is odd, $d^2\equiv1\pmod4$, and each of $n(n-1),n(n+1)$ is even. The scalar numerator and both displayed even imaginary numerators vanish modulo four, whereas the $i$-numerator is one. Thus, for every $n\geq0$,

$$
\rho(\bar q_n r_n)=i\notin\mathcal A_1.
\tag{19}
$$

By the exact rational preimage definition (2), $\bar q_n r_n\notin N'$. It also fails membership in $M$. Accordingly $q_nN'\ne r_nN'$ and $q_nM\ne r_nM$. This is a uniform residue argument, not an inference from finitely many values of $n$.

For explicit individual labels, let $w=(-1+2j-2k)/3\in G$, the rational lift in [the joint-quotient proof, (C79.20)](appendix-a-rational-observer-frames.md#ou-rational-frame-c79-joint-record). It has norm one and $\rho(w)=1+2j+2k$. Inside $R$, the exact definition of $M$ implies $xM=x'M$ if and only if $\rho(x')=\pm\rho(x)$: multiply by the inverse of $\rho(x)$ in the reduction ring to check both directions. In particular the following table names the actual labels of (14).

| Parity of $n$ | $\rho(q_n)$ | $\rho(r_n)$ | $(q_nM,r_nM)$ | $(q_nN',r_nN')$ |
|---|---|---|---|---|
| even, including zero | $1$ | $i$ | $(M,iM)$ | $(N',iN')$ |
| odd | $-1+2j+2k$ | $-i+2j+2k$ | $(wM,iwM)$ | $(iN',N')$ |

To verify the second row, odd $n$ gives $d\equiv3\pmod4$ and $2n^2\equiv2n\equiv2\pmod4$. Moreover

$$
\rho(iw)=i+2j+2k\in\mathcal A_1,
\qquad \rho(w)\notin\mathcal A_1.
$$

Thus $iw\in N'$, $wN'=i^{-1}N'=iN'$, and the reductions of $q_n,r_n$ are respectively the negatives of those of $w,iw$. The equality $i^{-1}N'=iN'$ uses $i^2=-1\in N'$. For even $n$, $d\equiv1\pmod4$ and $y,z\equiv0\pmod4$, giving the first row. These computations also verify the membership and nonmembership claims at both parities directly. At $n=0$, the pair is exactly $1,i$, and (18)–(19) remain valid.

At $H=d_n$, (8) and (17)–(19) prove equality for both minima in (10). For arbitrary integer $H\geq1$, the definition in (6) gives

$$
d_{n(H)}\le H<d_{n(H)+1}.
\tag{20}
$$

The corresponding pair (14) belongs to $S_H$, so it supplies the last inequality in (7). This finishes the bracket and all its sharp-height witnesses.

## The first two budgets and the full integer limit {#ou-rational-height-budgets}

An integer vector of squared norm one is an axial signed basis vector. Thus $S_1=\{[1],[i],[j],[k]\}$. Distinct such rays have inner product zero, and $[1],[i]$ is admissible for both labels. It follows that both minima at $H=1$ equal one, agreeing with $d_0=1$ and $B(1)=1$.

For a rational unit quaternion with least denominator two, write $q=a/2$, $a\in\mathbb Z^4$, $\sum a_j^2=4$. If one coordinate has magnitude two, the others are zero and the true denominator is one. Otherwise every nonzero coordinate has magnitude one, and the norm equation forces all four coordinates to have magnitude one. Taking the scalar coordinate positive by an overall sign, these are exactly the eight half-unit rays. Consequently

$$
S_2=V:=\{[1],[i],[j],[k]\}\cup
\left\{\left[\frac{1+\sigma_1i+\sigma_2j+\sigma_3k}{2}\right]:
                   \sigma\in\{\pm1\}^3\right\}.
\tag{21}
$$

Two distinct axial rays have overlap zero. An axial ray and a half-unit ray have absolute overlap $1/2$. For two half-unit representatives the overlap is $(1+\sigma\cdot\tau)/4$; distinct sign triples have Hamming distance one, two or three, giving overlap $1/2,0,-1/2$, respectively. Thus every distinct pair in $S_2$ has $\delta\geq\sqrt3/2$. The pair $1,u$, $u=(1+i+j+k)/2$, attains this value and has different labels: $u\notin R$, whereas $C\subset R$ for both $C=M,N'$. This proves the $H=2$ assertion in (10). In particular the weaker lower bracket $B(2)$ is not the exact minimum at that budget.

For (11), write $n=n(H)$. As integer $H\to\infty$, also $n\to\infty$, and (20) implies

$$
1\le\frac{H}{d_n}<\frac{d_{n+1}}{d_n}
=1+\frac{4n+2}{2n^2+1}\longrightarrow1.
\tag{22}
$$

Multiply (7) by $H$. Its lower bound is $HB(H)=\sqrt{2-H^{-2}}\to\sqrt2$; by (22), its upper bound is

$$
HB(d_n)=\frac{H}{d_n}\sqrt{2-d_n^{-2}}\longrightarrow\sqrt2.
\tag{23}
$$

The squeeze theorem proves the limits for both records along every integer budget, including values between successive witness heights. The exact step functions away from the budgets proved in (10), their possible finite-budget difference, and an optimal secondary asymptotic rate remain undetermined.

## The twelve-reference table and closed RMS reports {#ou-rational-height-rms}

Use the twelve labelled representatives in (21), with either sign for an axial ray and the displayed positive scalar sign for the half units. Fix the common calibrated offset $A_0\in\mathbb R$ and positive gain $D>0$ of [D.6, “How do twelve native references feed the RH readout?”](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout), and set

$$
\begin{aligned}
F(q)_v&=A_0+D\kappa(q,v)\quad(v\in V),\\
\|z\|_{\rm RMS}&=\left(\frac1{12}\sum_{v\in V}z_v^2\right)^{1/2}.
\end{aligned}
\tag{24}
$$

The scalar offset is named $A_0$ to distinguish it from the ring $A$ used in (2). Formula (24) is the source's Bell/$\kappa$-comparator normalization. In the source's Pauli version its distinct effective offset and gain must instead be used consistently; there is no change of normalization within the assertions here.

The projector identity in the same D.6 passage and the [metric and error statement in D.7](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition) give, for all $q,r\in G$,

$$
\begin{aligned}
d_F([q],[r])&:=\|F(q)-F(r)\|_{\rm RMS}\\
&=\frac{D}{\sqrt6}\sqrt{1-\operatorname{Re}(\bar q r)^2}
=\frac{D}{\sqrt6}\delta([q],[r]).
\end{aligned}
\tag{25}
$$

Here the hypotheses match directly: a member of $G$ is a nonzero rational input of norm one, so its source projector is $P_q=qq^{\mathsf T}$, and its source squared normalized overlap is exactly (5). The twelve references, equal weights, common offset and strictly positive gain are those in (24). The source proves injectivity on all nonzero rational rays; its restriction to norm-one rational inputs therefore identifies exactly the two signs. We use this full numerical table to distinguish labels, without assigning a single table to a label in (2).

Take a closed reporting radius $\varepsilon\geq0$. For any report $z\in\mathbb R^{12}$, define its domain-restricted feasible fits by

$$
\mathcal K_H(z,\varepsilon)=
\{x\in S_H:\|F(x)-z\|_{\rm RMS}\le\varepsilon\}.
\tag{26}
$$

The true state must also be in $S_H$. Universal unique-$C$-label recovery means that for every true $x\in S_H$ and every $z\in\mathbb R^{12}$ with $\|F(x)-z\|_{\rm RMS}\leq\varepsilon$, every member $y\in\mathcal K_H(z,\varepsilon)$ has $\ell_C(y)=\ell_C(x)$. Equivalently, every nonempty set in (26) has exactly one label. This formulation allows arbitrary ambient reports, including reports outside $F(S_H)$ and outside the full feasible projective table image. If (26) is empty, it reports no compatible state; it asserts no recovered label or fit existence. Under the stated true-state/error premise, (26) is nonempty because it contains the true state itself.

## The necessary and sufficient condition for label recovery {#ou-rational-height-decoding}

For $C=M,N'$, universal unique-label recovery holds **if and only if**

$$
2\varepsilon<\frac{D}{\sqrt6}\Delta_C(H).
\tag{27}
$$

To prove sufficiency, if $x,y$ fit one report, the ambient RMS triangle inequality and (25) give

$$
\frac{D}{\sqrt6}\delta(x,y)
\le\|F(x)-z\|_{\rm RMS}+\|z-F(y)\|_{\rm RMS}
\le2\varepsilon.
\tag{28}
$$

Under (27), distinct labels would contradict the defining minimum in (5). Thus all fits have the true label. For necessity, choose a different-label pair $x,y\in S_H$ attaining $\Delta_C(H)$, whose existence was proved after (5), and take the actual ambient midpoint

$$
z_*=\frac{F(x)+F(y)}2.
\tag{29}
$$

Homogeneity of the same RMS norm gives

$$
\|F(x)-z_*\|_{\rm RMS}=\|F(y)-z_*\|_{\rm RMS}
=\frac{D}{2\sqrt6}\Delta_C(H).
\tag{30}
$$

At equality in the reverse of (27), both endpoints are feasible explanations of (29), with different labels. They remain feasible for every larger closed radius. The true endpoint can be either one, so no rule using the report can recover the correct label for all allowed true states and errors. The midpoint need not itself be a table of a pure rational state: allowing it is precisely the arbitrary ambient-report premise. Equations (28)–(30) prove both directions and place equality in the ambiguous regime.

The conclusion is uniqueness of the arithmetic label of every compatible fit. It does not replace that label by an endpoint or assert equality of all compatible endpoints. The table itself identifies antipodal signed states, so signed-endpoint recovery additionally requires the source's sign information. An externally supplied bound on the true height without the same restriction on candidate fits is not the premise of (27).

Define the critical radius (the supremum of the radii satisfying (27)) by

$$
\varepsilon_C^*(H)=\frac{D}{2\sqrt6}\Delta_C(H).
\tag{31}
$$

The radius itself is excluded for closed balls. Combining (7) with (31) gives the explicit certificates

$$
\frac{D}{2\sqrt6}B(H)\le\varepsilon_M^*(H)
\le\varepsilon_{N'}^*(H)\le
\frac{D}{2\sqrt6}B(d_{n(H)}).
\tag{32}
$$

In particular, $\varepsilon<(D/(2\sqrt6))B(H)$ is sufficient for either record. Conversely, $\varepsilon\geq(D/(2\sqrt6))B(d_{n(H)})$ makes universal recovery fail for either record: the pair (14) already gives midpoint ambiguity. Between these certificates the exact decision uses $\Delta_C(H)$, not $B(H)$. At $H=d_n$ the certificates coincide. At $H=1,2$ the exact critical radii are $D/(2\sqrt6)$ and $D/(4\sqrt2)$, respectively. Finally, (11) in (31) proves

$$
\varepsilon_C^*(H)\sim\frac{D}{2\sqrt3\,H}
\qquad(C=M,N',\ H\to\infty\text{ through integers}).
\tag{33}
$$

All of these are deterministic implications in the reporting-error model (24)–(26). The physical preparation, comparator, calibration and independent spectral-sampling premises used to realize (24) retain the separate budget in D.6; the arithmetic proof does not certify that budget or sampling confidence.

## Known native continuation on the exact image {#ou-rational-height-native}

Keep the original dictionary, including its right inverse convention,

$$
\begin{aligned}
u_\sigma&=\frac{1+\sigma_1i+\sigma_2j+\sigma_3k}{2},\\
H_{\sigma,\tau}(q)&=u_\sigma q u_\tau^{-1},
\qquad \sigma,\tau\in\{\pm1\}^3.
\end{aligned}
\tag{34}
$$

Let $\mathcal H=\{\pm1,\pm i,\pm j,\pm k\}\cup
\{(\pm1\pm i\pm j\pm k)/2\}$ be the 24-element signed Hurwitz group. The actual signed native group is

$$
\Gamma=(\mathcal H\times\mathcal H)/\{(1,1),(-1,-1)\},
\tag{35}
$$

of order 288. Its action on either record has faithful projective image $A_4\times A_4$, of order 144 [in the joint-record action, (C79.8)–(C79.10) and (C79.29)–(C79.36)](appendix-a-rational-observer-frames.md#ou-rational-frame-c79-joint-record). These are the original dictionary and groups. For a known word executed chronologically from letter one through letter $m$, accumulate the original factors as

$$
\begin{aligned}
L&=u_{\sigma_m}\cdots u_{\sigma_1},\\
R_W&=u_{\tau_m}\cdots u_{\tau_1},\\
g(q)&=LqR_W^{-1}.
\end{aligned}
\tag{36}
$$

The name $R_W$ distinguishes the right factor from the odd-denominator subgroup $R$ in (2). Both accumulated factors lie in $\mathcal H$. The empty word has $L=R_W=1$. Since $g(-q)=-g(q)$, it acts on $G/\{\pm1\}$. Its exact promised domain is

$$
S_H^g=g(S_H)
=\{[x]\in G/\{\pm1\}:h(L^{-1}xR_W)\le H\}.
\tag{37}
$$

Both inclusions follow from the rational norm-one inverse $g^{-1}(x)=L^{-1}xR_W$: an image point has a preimage satisfying the original height bound, and a point satisfying the bound on the right is the image of that preimage. Thus (37) imposes the original fixed-coordinate height on the preimage. It is independent of the representative sign of $x$. Independent changes of the signs of $L,R_W$, which give the same projective transformation, change that preimage only by a sign and likewise preserve (37).

For $C=M,N'$, the source's descended label map is the bijection

$$
T_{g,C}:G/C\longrightarrow G/C,\qquad
qC\longmapsto(LqR_W^{-1})C.
\tag{38}
$$

Indeed, replacing $q$ by $qc$, $c\in C$, changes the output by the right factor $R_WcR_W^{-1}\in C$, by normality; the inverse word supplies the inverse map. Hence two labels are equal before $g$ exactly when they are equal after $g$. This uses the unchanged native label action, without requiring $S_H$ itself to be invariant.

There is also an exact metric isometry. Since $L,R_W$ have norm one,

$$
\begin{aligned}
\overline{g(q)}g(r)&=R_W\bar q rR_W^{-1},\\
\operatorname{Re}(\overline{g(q)}g(r))&=\operatorname{Re}(\bar q r).
\end{aligned}
\tag{39}
$$

For the real-part identity, conjugation fixes scalar parts: applying it to $a+\bar a=2\operatorname{Re}a$ proves the assertion, since it also commutes with the bar. Thus $\delta(gx,gy)=\delta(x,y)$, and (25) gives the same equality for $d_F$. In the literal numerical table this is the permutation of the same reference labels,

$$
F(gq)_v=F(q)_{L^{-1}vR_W}.
\tag{40}
$$

The reference on the right is identified by its ray. It lies in the same set $V=\mathcal H/\{\pm1\}$ because the Hurwitz units form a group. The inverse factors give the inverse permutation, so (40) preserves RMS errors for arbitrary ambient reports as well as for exact tables.

The map $g:S_H\to S_H^g$ is a bijection preserving both different-label admissibility and distances, by (38)–(39). Therefore the minimum in (5), now taken over the exact image (37), is exactly $\Delta_C(H)$. It is attained by images of minimizing pairs; the explicit pair $g(q_n),g(r_n)$ supplies the same upper certificate whenever $d_n\leq H$. Applying (26)–(30) with **both** true states and candidate fits in $S_H^g$ proves precisely the same necessary and sufficient condition (27), the same equality ambiguity, and the same radii (31)–(33). If desired, (38) then recovers the original label from the output label because the word is known.

In general the image domain cannot be replaced by $S_H$. For instance, the original address 30 has $L=u$, $R_W=u^{-1}$, so sends $1\in S_1$ to $u^2=(-1+i+j+k)/2$, of least coordinate denominator two [as in D.7’s complete twelve-reference composition](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition). This explicitly exhibits failure of invariance. Formula (37), rather than an outer-height estimate or a word-growth law, is the domain used in the continuation theorem.

## The height promise and the readout boundary {#ou-rational-height-limits}

The limits (11), (22)–(23), and (33) concern integer coordinate budgets. The critical radii tend to zero, consistently with the [density of unrestricted $M$- and $N'$-fibers](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-limits). They give no positive unrestricted noise margin. The height bound is an external promise; it establishes no physical height restriction or acquisition mechanism. The uninstantiated clock-to-event bridge retains its existing boundary.

Signed transport and [ordered sewing](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition) still require separate sign resolution, identity readings on zero-length intervals, a bi-invariant chord metric, a uniform defect bound on every subinterval, an exponent greater than one, and a complete real carrier. Finite arithmetic labels do not thereby pass through a real sewing limit, and the sewn endpoint need not be rational. The proved RH and Dirichlet GRH inputs retain their existing arithmetic uses and respective axiom scopes; the height argument (12)–(23) adds no RH premise.

The [finite-resolution octant-mark result](appendix-g-octant-path-clock-readouts.md#ou-octant-finite-resolution) uses a one-dimensional mark denominator and opposite two-pass flags. Its $H^4$ fidelity deficit is a different height and label problem and is not used here. Nor is the domain asserted to be closed under heap operations or extended to a union over unknown words. The result supplies no output-growth, physical-acquisition, full Mother-Law, or global-unification conclusion.
