# P.2 Physical record profiles and fidelity minimizers {#sec-ch38-s01-s02-physical-profiles}

Start with a hand calculation at depth one in the Hann sequential spatial circuit above. The two addresses are $a_0=(\mathrm{false},())$ and $a_1=(\mathrm{true},())$, the input bus is $\mathrm{false}$, and each address has amplitude $1/\sqrt2$; the classical memory $D$ is arbitrary and fixed. After the complete load, the sole router has label $0$ or $1$, respectively. For $0\le q\le1$, use an orthonormal basis $e_*,e_W,e_0,e_1$ of a four-dimensional environment to store one local record:

$$
\begin{aligned}
r_0&=\sqrt q\,e_*+\sqrt{1-q}\,e_0,\\
r_1&=\sqrt q\,e_*+\sqrt{1-q}\,e_1.
\end{aligned}
$$

Each record has norm $1$, and their cross overlap is $q$. Continuing through the original ideal gates gives the two orthogonal output basis vectors $\lvert o_i\rangle=\lvert\operatorname{clean}(1,a_i,D(a_i))\rangle$: since the input bus is false, its XOR with $D(a_i)$ is simply $D(a_i)$. The joint system–environment vector is

$$
\frac{\lvert o_0\rangle\otimes r_0
+\lvert o_1\rangle\otimes r_1}{\sqrt2}.
$$

Ignoring the environment means summing the record outer product attached to each system matrix entry over the environment basis. In the output basis $(o_0,o_1)$, the record overlap matrix $K_{1,q}$, the reduced state, and the coordinates of the ideal vector are

$$
\begin{aligned}
K_{1,q}&=\begin{pmatrix}1&q\\q&1\end{pmatrix},\\
\rho_{\mathrm{out}}&=\frac12 K_{1,q},\\
u&=\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}.
\end{aligned}
$$

The **squared fidelity** with this ideal pure state is $F=u^\dagger\rho_{\mathrm{out}}u$, so

$$
\begin{aligned}
F&=\frac{1+q+q+1}{4}\\
 &=\frac{1+q}{2}.
\end{aligned}
$$

At $q=1/2$, this gives $F=3/4$. The quantity calculated here is the squared fidelity itself; no further square root is taken.

Fix the noise scope precisely. After the actual sequential load $\operatorname{load}(n,n)$ of [@thm-ch38-spatial-qutrit-qram-correctness], apply the same local record coupling once, independently at every actual internal router. Then perform the original bus exchange, spatial transport, fixed classical leaf readout, and inverse of the complete forward circuit. All gates, address slots, the external bus, and spatial rails remain ideal. The preceding ideal reversible Boolean network, the ideal Hann spatial qutrit circuit, and this circuit with a single router hold are three separately specified finite objects. The literature path illustration in [§36.2](ch38-s01-static-qram.md) retains the interpretation given in [@rem-ch38-qram-page-wootters-literature].

To specify the complete output, retain $A_n$, $Q=\{W,0,1\}$, $S_n=\operatorname{State}(n)$, and the circuit operations $\operatorname{load}$, $\operatorname{clean}$, $\operatorname{initialized}$ from Section P.1. Let $n\in\mathbb N$ (including $0$), $N=2^n$, $q\in[0,1]$, and let $D:A_n\to\operatorname{Bool}$ be any fixed classical memory.

Each router's environment coordinates range over $\{*\}\sqcup Q$. For any label $s\in Q$, write the local record vector

$$
r_s=\sqrt q\,e_*+\sqrt{1-q}\,e_s.
$$

For a complex $Q\times Q$ matrix $X$, let $\operatorname{diag}_Q(X)$ retain only the diagonal entries in the $W,0,1$ basis, and let $\mathcal E_q(X)$ be the local marginal matrix obtained by multiplying each $X_{st}$ by $\sum_e r_s(e)\overline{r_t(e)}$. The basis index set for all independent environments is defined recursively by

$$
\begin{aligned}
\mathcal E_0&=\operatorname{Unit},\\
\mathcal E_{n+1}&=(\{*\}\sqcup Q)
\times\mathcal E_n\times\mathcal E_n.
\end{aligned}
$$

Let $I_n$ be the internal router positions of $\operatorname{Tree}(n)$: empty at depth zero, and consisting at each branch of the root router and the two copies of the child positions. Incident and output rails do not belong to $I_n$. For any tree configuration $t$, let $t_v$ be the router label at position $v$. The product record and its overlap in density-matrix orientation are

$$
\begin{aligned}
R_t(e)&=\prod_{v\in I_n}r_{t_v}(e_v),\\
\Omega_q(t,u)&=\sum_{e\in\mathcal E_n}
 R_t(e)\overline{R_u(e)},
\end{aligned}
$$

with the empty product at depth zero equal to $1$. Write $m(t,u)=\#\{v\in I_n:t_v\ne u_v\}$ for the number of mismatched internal router coordinates.

For $s\in S_n$, let $T(s)$ denote its spatial-tree projection. Put $L_n=\operatorname{load}(n,n)$, and let $P_{n,D}$ perform bus exchange, spatial transport, leaf readout, and the inverse of the complete forward circuit in order, preserving all uninvolved coordinates of the full system at each step. Abbreviate the actual loaded trees and inverse images by

$$
\begin{aligned}
\tau_{a,b}&=T\bigl(L_n(\operatorname{clean}(n,a,b))\bigr),\\
v_s&=P_{n,D}^{-1}(s),\\
w_s&=L_n^{-1}(v_s).
\end{aligned}
$$

For any joint complex amplitudes $\psi:A_n\times\operatorname{Bool}\to\mathbb C$, let $\alpha_\psi=\operatorname{initialized}(n,\psi)$. Define the joint amplitudes $J_\psi$ and reduced system matrix $\rho_{\mathrm{out}}$ on the complete physical basis:

$$
\begin{aligned}
J_\psi(s,e)&=\alpha_\psi(w_s)R_{T(v_s)}(e),\\
\rho_{\mathrm{out}}(s,t)
 &=\Omega_q\bigl(T(v_s),T(v_t)\bigr)\\
 &\quad\cdot\alpha_\psi(w_s)
 \overline{\alpha_\psi(w_t)}.
\end{aligned}
$$

The records attach to the actual router configuration after loading and before the ideal continuation. The next theorem gives their environment partial-trace relationship.

Writing each address as a length-$n$ Boolean word in actual head-first loading order, let $\ell(a,a')$ be the length of the longest common prefix of $a$ and $a'$, and define the mismatch count and real-valued kernel

$$
\begin{aligned}
d_n(a,a')&=\begin{cases}
0,&a=a',\\
2(n-\ell(a,a'))-1,&a\ne a',
\end{cases}\\
K_{n,q}(a,a')&=\begin{cases}
1,&a=a',\\
q^{2(n-\ell(a,a'))-1},&a\ne a'.
\end{cases}
\end{aligned}
$$

Distinct addresses have $\ell<n$, so their exponent is a positive integer. Equal addresses have the separately specified value $1$, including at $q=0$ and at the unique empty address.

Write $\mathcal C_n=\{\operatorname{clean}(n,a,b):a\in A_n,\ b\in\operatorname{Bool}\}$. Label the ideal output by the input address and bus:

$$
\begin{aligned}
o_{a,b}&=\operatorname{clean}(n,a,b\mathbin{\oplus}D(a)),\\
\lvert\phi_\psi\rangle
 &=\sum_{a\in A_n}\sum_{b\in\operatorname{Bool}}
 \psi(a,b)\lvert o_{a,b}\rangle.
\end{aligned}
$$

Define the address weights, real quadratic form, and squared fidelity by

$$
\begin{aligned}
p_a&=\sum_{b\in\operatorname{Bool}}|\psi(a,b)|^2,\\
E_{n,q}(p)&=\sum_{a\in A_n}\sum_{a'\in A_n}
 p_a p_{a'}K_{n,q}(a,a'),\\
F_{n,q,D}(\psi)
 &=\langle\phi_\psi\rvert\rho_{\mathrm{out}}
 \lvert\phi_\psi\rangle\\
 &=\sum_{s,t\in S_n}\overline{\phi_\psi(s)}
 \rho_{\mathrm{out}}(s,t)\phi_\psi(t).
\end{aligned}
$$

An input $\psi$ is normalized when

$$
\sum_{a\in A_n}\sum_{b\in\operatorname{Bool}}
 |\psi(a,b)|^2=1.
$$

No factorization of $\psi(a,b)$ into separate address and bus amplitudes is required. Finally, define the minimum squared fidelity

$$
\begin{aligned}
f_n(q)&=\frac{1+\displaystyle\sum_{j=0}^{n-1}
 2^j q^{2j+1}}{2^n}\\
 &=2^{-n}\left(1+\sum_{j=1}^{n}
 2^{j-1}q^{2j-1}\right),
\end{aligned}
$$

where both sums are empty at $n=0$, and define the uniform input $h_n$ by $h_n(a,b)=1/\sqrt{2^n}$ when $b=\mathrm{false}$ and $0$ when $b=\mathrm{true}$.

::: {.theorem #thm-ch38-single-hold-router-dephasing title="A Single Router Hold: Dephasing, Complete Output, and Sharp Squared Fidelity" lean="D5/S3/Quantum/Routing/HannRouterDephasing.result"}
For every $n\in\mathbb N$, $q\in[0,1]$, and fixed classical memory $D:A_n\to\operatorname{Bool}$, use the actual load, independent local records, and original ideal continuation specified above. The following hold.

1. For any complex $Q\times Q$ matrix $X$, the local environment partial trace gives the channel

   $$
   \mathcal E_q(X)=qX+(1-q)\operatorname{diag}_Q(X),
   $$

   where $\operatorname{diag}_Q$ retains only the diagonal entries in the $W,0,1$ basis. Entrywise, for every $s,t\in Q$,

   $$
   \begin{aligned}
   &\left(\sum_{e\in\{*\}\sqcup Q}
   r_s(e)\overline{r_t(e)}\right)X_{st}\\
   &\quad=qX_{st}+(1-q)
   \begin{cases}X_{st},&s=t,\\0,&s\ne t.\end{cases}
   \end{aligned}
   $$

   For every $t\in\operatorname{Tree}(n)$, $\Omega_q(t,t)=1$.

2. For all $a,a'\in A_n$ and $b,b'\in\operatorname{Bool}$, the actual loaded trees satisfy

   $$
   \begin{aligned}
   m(\tau_{a,b},\tau_{a',b'})&=d_n(a,a'),\\
   \Omega_q(\tau_{a,b},\tau_{a',b'})&=K_{n,q}(a,a').
   \end{aligned}
   $$

   The right sides are independent of both bus labels; the real number $K_{n,q}$ is naturally embedded in the complex equality.

3. For arbitrary complex amplitudes $\psi$, without requiring normalization, the complete environment partial trace satisfies, for all $s,t\in S_n$,

   $$
   \sum_{e\in\mathcal E_n}
   J_\psi(s,e)\overline{J_\psi(t,e)}
   =\rho_{\mathrm{out}}(s,t).
   $$

   For all $a,a',b,b'$, every clean output matrix entry is

   $$
   \begin{aligned}
   &\rho_{\mathrm{out}}(o_{a,b},o_{a',b'})\\
   &\quad=\psi(a,b)\overline{\psi(a',b')}
   K_{n,q}(a,a').
   \end{aligned}
   $$

   If $s\notin\mathcal C_n$ or $t\notin\mathcal C_n$, then $\rho_{\mathrm{out}}(s,t)=0$. Thus the matrix is supported on the span of the clean output basis vectors.

4. If $\psi$ is normalized, the complete ideal output vector is normalized too, and the squared fidelity is real and satisfies

   $$
   \begin{aligned}
   \sum_{s\in S_n}|\phi_\psi(s)|^2&=1,\\
   F_{n,q,D}(\psi)&=E_{n,q}(p)\\
   &=\sum_{a,a'\in A_n}p_a p_{a'}K_{n,q}(a,a')\\
   &\ge f_n(q).
   \end{aligned}
   $$

5. The input $h_n$ is normalized, and for every address $a$,

   $$
   \begin{aligned}
   h_n(a,\mathrm{false})&=2^{-n/2},\\
   h_n(a,\mathrm{true})&=0,\\
   F_{n,q,D}(h_n)&=f_n(q),\\
   f_0(q)&=1.
   \end{aligned}
   $$

   The amplitude $2^{-n/2}$ is positive and real. This input attains the bound for every $n,q,D$ above.
:::

::: proof
Actual loading correctness identifies the loaded tree projection with $\operatorname{programmed}(n,a,n)$: two distinct addresses sharing a prefix of length $\ell$ disagree at the first differing bit ($0$ versus $1$, giving $1$ mismatch) and then enter disjoint subtrees with $n-\ell-1$ occupied routers each against $W$ in the other configuration, totaling $1+2(n-\ell-1)=2(n-\ell)-1$ mismatches independently of the external bus labels $b,b'$. Multiplying local overlaps ($1$ for equal labels, $q$ for unequal labels) across independent environments yields $\mathcal E_q$, $\Omega_q(t,t)=1$, and $K_{n,q}$.

Keeping environment records fixed under $P_{n,D}$, pulling initialized amplitudes back through inverse permutations, and summing over environments yields the partial trace and all clean and zero output matrix entries; evaluating in $\lvert\phi_\psi\rangle$ and summing over $b,b'$ gives $E_{n,q}(p)$. For the lower bound, induct on depth by splitting address weights into $p_0,p_1$ of masses $s,t$ with $c=q^{2n+1}$: from $E_{n+1,q}(p)=E_{n,q}(p_0)+E_{n,q}(p_1)+2cst$, $f_{n+1}(q)=(f_n(q)+c)/2$, and $f_n(q)\ge c$, the branch bounds exceed the homogeneous target by $\frac{f_n(q)-c}{2}(s-t)^2\ge0$. Finally, every kernel row sums to $2^n f_n(q)$, so $h_n$ attains $f_n(q)$. The full proof is checked by the Lean kernel.
:::

Substitution into the finite sum gives the closed endpoints $f_n(0)=2^{-n}$ and $f_n(1)=1$. For any normalized input, $q=0$ removes only terms between distinct addresses, giving $F=\sum_a p_a^2$, with uniform address weights attaining $2^{-n}$. At $q=1$ every kernel entry is $1$, so $F=(\sum_a p_a)^2=1$. At $n=0$ there are no routers; the empty product and empty sum give $F=1$ for every normalized input and all $q\in[0,1]$. These conclusions concern the single independent router hold and otherwise ideal gates specified in [@thm-ch38-single-hold-router-dephasing], adding a channel result for the finite Hann circuit without covering gate noise, correlated or repeated holds, hardware fault tolerance, or the infinite address ontology and observer-pointer interpretive model.

**Heterogeneous routers: which addresses does the environment distinguish?** The homogeneous hold above assigns the same $q$ to every router. We now vary just this parameter: each actual internal router $v$ has its own $q(v)\in[0,1]$, with one independent record after complete sequential loading, followed by the original ideal continuation. At $q(v)=1$, the local environment retains only its common coordinate and cannot distinguish the router labels. At $q(v)=0$, it distinguishes $W,0,1$ completely. The number of addresses can therefore exceed the number of distinct environment records. To describe this degeneracy, we first identify the physical coordinates being recorded, then group addresses with identical visible labels.

::: {.definition #def-ch38-profile-routers title="Actual internal routers and loaded labels" lean="D5/S3/Quantum/Routing/HannRouterProfiles.Router D5/S3/Quantum/Routing/HannRouterProfiles.routerLabel D5/S3/Quantum/Routing/HannRouterProfiles.snoc D5/S3/Quantum/Routing/HannRouterProfiles.deepest D5/S3/Quantum/Routing/HannRouterProfiles.loadedLabel"}
Retain the head-first addresses $A_0=\{()\}$, $A_{m+1}=\operatorname{Bool}\times A_m$, together with $Q=\{W,0,1\}$, spatial trees $\operatorname{Tree}(m)=Q\times\operatorname{Interior}(m)$ ($\operatorname{Interior}(0)=\operatorname{Unit}$, $\operatorname{Interior}(m+1)=Q\times\operatorname{Tree}(m)\times\operatorname{Tree}(m)$), and the complete system basis space $S_n=Q^n\times Q\times\operatorname{Tree}(n)$. The first tree coordinate is the incident mode; the first interior coordinate is the router.

The internal router positions are

$$
I_0=\varnothing,\qquad
I_{m+1}=\{\mathrm{root}\}\sqcup(\operatorname{Bool}\times I_m),
$$

where false in $(c,v)$ selects the left subtree and true the right; for a tree $t$, $t_v$ denotes the router field at $v$ (incident modes and output rails are excluded from $I_n$).

Let $L_n=\operatorname{load}(n,n)$, and let $T(s)$ project a system configuration $s$ onto its tree. For $a\in A_n$ and any external qutrit bus label $\beta\in Q$, define the actual loaded tree and loaded label by

$$
\begin{aligned}
\tau_{a,\beta}&=T\bigl(L_n(\operatorname{loading}(n,a,\beta,0))\bigr),\\
\lambda_{a,\beta}(v)&=(\tau_{a,\beta})_v.
\end{aligned}
$$

Write $\operatorname{snoc}(m,u,c)$ for appending a final bit $c$ to $u\in A_m$, and $d_m(u)\in I_{m+1}$ for the deepest router reached along prefix $u$.
:::

Actual loading correctness gives $\tau_{a,\beta}=\operatorname{programmed}(n,a,n)$, so $\lambda_{a,\beta}$ is independent of $\beta$; we also write it as $\lambda_a$. These are the tree coordinates after loading. Routers off the programmed path retain their literal $W$ labels and participate in the environment record as well.

::: {.definition #def-ch38-profile-records title="Heterogeneous local records and the physical tensor environment" lean="D5/S3/Quantum/Routing/HannRouterProfiles.Environment D5/S3/Quantum/Routing/HannRouterProfiles.treeRecord D5/S3/Quantum/Routing/HannRouterProfiles.record"}
Given $q:I_n\to[0,1]$, attach to each position $v$ an environment with orthonormal basis $e_*,e_W,e_0,e_1$, and local record

$$
r_{v,s}=\sqrt{q(v)}\,e_*+\sqrt{1-q(v)}\,e_s,
\qquad s\in Q.
$$

The environment basis indices form $\mathcal E_n=(\{*\}\sqcup Q)^{I_n}$. For any $t\in\operatorname{Tree}(n)$ and $a\in A_n$, define the tree and address records by

$$
\begin{aligned}
\mathcal R_t(e)&=\prod_{v\in I_n}r_{v,t_v}(e_v),\\
R_a(e)&=\prod_{v\in I_n}r_{v,\lambda_{a,W}(v)}(e_v).
\end{aligned}
$$

At $n=0$, the environment has a single basis index, and both empty products equal $1$. Local coupling sends router basis vector $\lvert s\rangle$ with a blank environment to $\lvert s\rangle\otimes r_{v,s}$, so independent couplings send a tree basis vector to $\lvert t\rangle\otimes\mathcal R_t$ while preserving the other system coordinates.
:::

::: {.definition #def-ch38-active-profiles title="Realized active profiles and class records" lean="D5/S3/Quantum/Routing/HannRouterProfiles.SameProfile D5/S3/Quantum/Routing/HannRouterProfiles.Separates D5/S3/Quantum/Routing/HannRouterProfiles.Profile D5/S3/Quantum/Routing/HannRouterProfiles.profile D5/S3/Quantum/Routing/HannRouterProfiles.classRecord"}
A position $v$ is active exactly when $q(v)<1$. For any real function $q:I_n\to\mathbb R$, say that $(a,\beta)$ and $(a',\beta')$ share the **same active profile** (written $(a,\beta)\sim_{q}(a',\beta')$) when

$$
\forall v\in I_n,\quad q(v)<1\ \Longrightarrow\
\lambda_{a,\beta}(v)=\lambda_{a',\beta'}(v).
$$

Say that $q$ **separates all addresses** when this condition implies $a=a'$ for every $a,a'\in A_n$ and $\beta,\beta'\in Q$. Write $\pi(a)$ for the restriction of $\lambda_{a,W}$ to active positions, and $C_{n,q}=\pi(A_n)$ for its realized image; label assignments realized by no address are absent from $C_{n,q}$.

In the physical range $q(v)\in[0,1]$, the class record $R_c$ is $R_a$ for any representative satisfying $\pi(a)=c$. Members of one class agree at active positions, while at every remaining position $q(v)=1$ the record is $e_*$, so $R_c$ is independent of the representative.
:::

::: {.theorem #thm-ch38-profile-separation title="Exact separation criterion at the deepest physical routers" lean="D5/S3/Quantum/Routing/HannRouterProfiles.profile_separation_iff"}
For every $m\in\mathbb N$ and every real function $q:I_{m+1}\to\mathbb R$, with no interval restriction,

$$
\begin{aligned}
&\bigl[\forall a,a'\in A_{m+1},\ \forall\beta,\beta'\in Q,\\
&\qquad(a,\beta)\sim_{q}(a',\beta')
\ \Longrightarrow\ a=a'\bigr]\\
&\qquad\Longleftrightarrow\quad
\forall u\in A_m,\ q(d_m(u))<1.
\end{aligned}
$$
:::

::: {.proof #pf-ch38-profile-separation}
Write an arbitrary address as $\operatorname{snoc}(m,u,c)$. At the deepest positions, the actual loaded tree satisfies

$$
\lambda_{\operatorname{snoc}(m,u,c),\beta}(d_m(i))
=\begin{cases}\operatorname{encode}(c),&i=u,\\W,&i\ne u.\end{cases}
$$

The two sibling addresses with prefix $u$ agree at every internal router other than $d_m(u)$. If this deepest position is inactive, those distinct addresses have the same active profile, proving necessity. Conversely, suppose every deepest position is active. Observe $d_m(u)$ under the first address prefix: different prefixes produce an encoded label versus $W$, while equal prefixes leave the encoded labels to distinguish the last bits. Loading labels do not depend on the external bus, so the argument allows arbitrary, possibly different, bus labels. This separation criterion is combinatorial; the square roots and normalization of physical records still use the closed interval assumption. The full proof is checked by the Lean kernel.
:::

::: {.definition #def-ch38-profile-gram-energy title="Complex Gram matrix, class coefficient sums, and energies" lean="D5/S3/Quantum/Routing/HannRouterProfiles.gram D5/S3/Quantum/Routing/HannRouterProfiles.classSum D5/S3/Quantum/Routing/HannRouterProfiles.addressEnergy D5/S3/Quantum/Routing/HannRouterProfiles.classEnergy"}
In the physical range above, define the complex Gram matrix in density-matrix orientation by

$$
G(a,a')=\sum_{e\in\mathcal E_n}R_a(e)\overline{R_{a'}(e)}.
$$

For arbitrary complex (or real) coefficients $z:A_n\to\mathbb C$, define the class coefficient sums by

$$
(\Sigma_qz)_c=\sum_{a:\pi(a)=c}z_a.
$$

For arbitrary real vectors $p:A_n\to\mathbb R$ and $x:C_{n,q}\to\mathbb R$, define the address and class energies by

$$
\begin{aligned}
E_q(p)&=\sum_{a,a'\in A_n}p_ap_{a'}\operatorname{Re}G(a,a'),\\
H_q(x)&=\sum_{e\in\mathcal E_n}
\left|\sum_{c\in C_{n,q}}x_cR_c(e)\right|^2.
\end{aligned}
$$

The energy definitions themselves impose neither nonnegativity nor a total weight of $1$.
:::

::: {.definition #def-ch38-profile-laws title="Probability simplexes, class masses, and deepest activity" lean="D5/S3/Quantum/Routing/HannRouterProfiles.AddressDistribution D5/S3/Quantum/Routing/HannRouterProfiles.ClassDistribution D5/S3/Quantum/Routing/HannRouterProfiles.classMass D5/S3/Quantum/Routing/HannRouterProfiles.inputDistribution D5/S3/Quantum/Routing/HannRouterProfiles.distributionInput D5/S3/Quantum/Routing/HannRouterProfiles.DeepestActive"}
Let $\Delta(A_n)$ and $\Delta(C_{n,q})$ denote the probability simplexes (nonnegative weights summing to $1$), and define the class-mass pushforward map by

$$
(\pi_*p)_c=\sum_{a:\pi(a)=c}p_a.
$$

For arbitrary joint complex amplitudes $\psi:A_n\times\operatorname{Bool}\to\mathbb C$, let $p^\psi_a=\sum_b|\psi(a,b)|^2$. The input is normalized when $\sum_{a,b}|\psi(a,b)|^2=1$, giving an induced address distribution $p^\psi\in\Delta(A_n)$ (no product form between address and bus is required). Conversely, for each $p\in\Delta(A_n)$, define the canonical realizing input

$$
\psi_p(a,b)=\begin{cases}\sqrt{p_a},&b=\mathrm{false},\\0,&b=\mathrm{true},\end{cases}
$$

with nonnegative real square roots.

Say that $q$ satisfies **deepest-layer activity** when $n=0$ (vacuously true) or, at $n=m+1$, when $q(d_m(u))<1$ for every $u\in A_m$.
:::

::: {.definition #def-ch38-profile-output title="Complete output and squared fidelity of the actual hold" lean="D5/S3/Quantum/Routing/HannRouterProfiles.jointOutput D5/S3/Quantum/Routing/HannRouterProfiles.noisyOutput D5/S3/Quantum/Routing/HannRouterProfiles.squaredFidelity"}
Fix any classical memory $D:A_n\to\operatorname{Bool}$. Retain the system-only post-load circuit $P_{n,D}$, and for $s\in S_n$ write

$$
v_s=P_{n,D}^{-1}(s),\qquad w_s=L_n^{-1}(v_s),\qquad
\alpha_\psi=\operatorname{initialized}(n,\psi).
$$

Define the heterogeneous joint amplitudes, complete system density matrix, and squared fidelity by

$$
\begin{aligned}
J^q_\psi(s,e)&=\alpha_\psi(w_s)\mathcal R_{T(v_s)}(e),\\
\rho^q_\psi(s,t)&=\sum_{e\in\mathcal E_n}
J^q_\psi(s,e)\overline{J^q_\psi(t,e)},\\
F^q_D(\psi)&=\sum_{s,t\in S_n}
\overline{\phi_\psi(s)}\rho^q_\psi(s,t)\phi_\psi(t),
\end{aligned}
$$

where $o_{a,b}=\operatorname{clean}(n,a,b\mathbin{\oplus}D(a))$ and $\phi_\psi=\sum_{a,b}\psi(a,b)\lvert o_{a,b}\rangle$ is the original complete ideal output. Sums range over the entire physical system $S_n$ with only the independent router environments traced out; the same finite sums define these quantities for unnormalized amplitudes, while state-fidelity interpretation applies to normalized inputs.
:::

::: {.theorem #thm-ch38-physical-profile-event title="Heterogeneous physical profiles, complex coefficient kernel, and all fidelity minimizers" lean="D5/S3/Quantum/Routing/HannRouterProfiles.physical_profile_event"}
For every $n\in\mathbb N$ and every real router function $q:I_n\to\mathbb R$, assume $0\le q(v)\le1$ at every $v\in I_n$. Fix any classical memory $D:A_n\to\operatorname{Bool}$. With the actual loading, one independent record, and original ideal continuation defined above, all of the following hold.

1. **(P1) Actual loaded records for every bus.** For all $a\in A_n$ and $\beta\in Q$, $\mathcal R_{\tau_{a,\beta}}=R_a$, as functions of the entire environment index.
2. **(P2) Record normalization for every tree.** For all $t\in\operatorname{Tree}(n)$, $\sum_e|\mathcal R_t(e)|^2=1$.
3. **(P3) Classes equal exactly when visible labels agree.** For all $a,a'\in A_n$ and $\beta,\beta'\in Q$,

   $$
   \pi(a)=\pi(a')\ \Longleftrightarrow\
   \forall v\in I_n,\ q(v)<1\Rightarrow
   \lambda_{a,\beta}(v)=\lambda_{a',\beta'}(v).
   $$

4. **(P4) Complex linear independence of class records.** $\{R_c:c\in C_{n,q}\}$ is linearly independent over $\mathbb C$.
5. **(P5) Exact rank.** $\operatorname{rank}_{\mathbb C}G=|C_{n,q}|$.
6. **(P6) Complete kernel for arbitrary complex coefficients.** For every $z:A_n\to\mathbb C$,

   $$
   Gz=0\ \Longleftrightarrow\
   \forall c\in C_{n,q},\ \sum_{a:\pi(a)=c}z_a=0.
   $$

7. **(P7) Full-rank criterion.** $\operatorname{rank}_{\mathbb C}G=2^n$ if and only if $q$ satisfies deepest-layer activity.
8. **(P8) Rank at depth zero.** If $n=0$, then $\operatorname{rank}_{\mathbb C}G=1$.
9. **(P9) Factorization through class masses.** For every $p\in\Delta(A_n)$, $E_q(p)=H_q(\pi_*p)$.
10. **(P10) Pullback of the complete ideal output.** For arbitrary complex amplitudes $\psi$ and every $s\in S_n$, $\phi_\psi(s)=\alpha_\psi(w_s)$, without a normalization assumption.
11. **(P11) Every clean output matrix element.** For arbitrary complex amplitudes $\psi$ and all $a,a'\in A_n$, $b,b'\in\operatorname{Bool}$,

    $$
    \rho^q_\psi(o_{a,b},o_{a',b'})
    =\psi(a,b)\overline{\psi(a',b')}G(a,a').
    $$

12. **(P12) Exact fidelity formula on the complete system.** For arbitrary complex amplitudes $\psi$, $F^q_D(\psi)=E_q(p^\psi)$, with the right side naturally embedded in $\mathbb C$. Normalization is unnecessary for this identity, and the value is real.
13. **(P13) Normalization of both complete vectors.** If $\psi$ is normalized, then

    $$
    \begin{aligned}
    \sum_{s\in S_n}\sum_{e\in\mathcal E_n}|J^q_\psi(s,e)|^2&=1,\\
    \sum_{s\in S_n}|\phi_\psi(s)|^2&=1.
    \end{aligned}
    $$

14. **(P14) Every address law is realizable.** For every $p\in\Delta(A_n)$, $\psi_p$ is normalized, and its induced address distribution is exactly $p$.
15. **(P15) Unique class minimizer and complete minimizing fibers.** There exists $\mu^*\in\Delta(C_{n,q})$ such that $H_q(\mu^*)\le H_q(\nu)$ for every $\nu\in\Delta(C_{n,q})$. Any class law also satisfying this minimum condition equals $\mu^*$. The map $\pi_*:\Delta(A_n)\to\Delta(C_{n,q})$ is surjective. For every $p\in\Delta(A_n)$,

    $$
    \begin{aligned}
    &[\forall r\in\Delta(A_n),\ E_q(p)\le E_q(r)]\\
    &\qquad\Longleftrightarrow\quad \pi_*p=\mu^*.
    \end{aligned}
    $$

    For every normalized joint input $\psi$,

    $$
    \begin{aligned}
    &[\forall\varphi\ \text{normalized},\
    \operatorname{Re}F^q_D(\psi)\le\operatorname{Re}F^q_D(\varphi)]\\
    &\qquad\Longleftrightarrow\quad \pi_*p^\psi=\mu^*.
    \end{aligned}
    $$

    All minimizing address laws form the entire set defined by $p_a\ge0$, $\sum_ap_a=1$, and $\sum_{a:\pi(a)=c}p_a=\mu^*_c$. Neither class weights nor address weights are required to be strictly positive.
:::

::: {.proof #pf-ch38-physical-profile-event}
Actual loading equals the completely programmed tree, giving bus independence in P1 and P3; multiplying nodewise local overlaps ($1$ for equal labels, $q(v)$ for distinct labels) gives P2 and $G(a,a')=\prod_{v:\lambda_a(v)\ne\lambda_{a'}(v)}q(v)$. For each realized class $c$, choosing the environment basis index $e^{(c)}$ with $c$'s label at active nodes and the common coordinate elsewhere yields $R_d(e^{(c)})=\delta_q\mathbf{1}_{d=c}$ with $\delta_q=\prod_{q(v)<1}\sqrt{1-q(v)}>0$, isolating every coefficient and proving P4. Setting $M(e,a)=R_a(e)$ gives $G=M^\dagger M$ since records are real; combining $\sum_a z_a R_a=\sum_c(\Sigma_q z)_c R_c$ with [@thm-ch38-profile-separation] yields P5–P8.

Grouping real address weights by class yields P9; by P4, $H_q(x)>0$ for every nonzero real $x$, so the midpoint identity $H_q(\frac{x+y}{2})=\frac{H_q(x)+H_q(y)}{2}-\frac{H_q(x-y)}{4}$ forces a unique minimizer $\mu^*$ on the compact simplex $\Delta(C_{n,q})$, while concentrating each class's mass on one representative proves surjectivity of $\pi_*$. Pulling initialized amplitudes back through ideal permutations and tracing out environments gives P10–P13, and $\psi_p$ realizes every $p\in\Delta(A_n)$ (P14), reducing minimization over all normalized joint inputs to the fiber $\pi_*p^\psi=\mu^*$ (P15). The full proof is checked by the Lean kernel.
:::

::: {.example #ex-ch38-heterogeneous-profile-fiber title="Depth two: three records and a complete minimizing address fiber"}
Take depth $2$, and name the root, left-child, and right-child routers $r,\ell,h$. Set $q(r)=1$, $q(\ell)=0$, and $q(h)=1$. Write addresses in head-first order as $00,01,10,11$. The actual loaded labels are

$$
\begin{array}{c|ccc}
a&r&\ell&h\\\hline
00&0&0&W\\
01&0&1&W\\
10&1&W&0\\
11&1&W&1
\end{array}
$$

Only the left-child router is active. The root and right-child environments always record $e_*$, so in tensor order $(r,\ell,h)$,

$$
\begin{aligned}
R_{00}&=e_*\otimes e_0\otimes e_*,\\
R_{01}&=e_*\otimes e_1\otimes e_*,\\
R_{10}=R_{11}&=e_*\otimes e_W\otimes e_*.
\end{aligned}
$$

This directly gives three realized classes, $c_0=\{00\}$, $c_1=\{01\}$, and $c_W=\{10,11\}$, with

$$
G=\begin{pmatrix}
1&0&0&0\\0&1&0&0\\0&0&1&1\\0&0&1&1
\end{pmatrix}.
$$

Its rank is $3$, and its complex coefficient kernel is exactly $z_{00}=z_{01}=0$, $z_{10}+z_{11}=0$. The inactive deepest router on the right accounts for the merged sibling addresses. The three class records are orthonormal, so class masses $(x,y,z)$ have energy $H_q=x^2+y^2+z^2$. Under $x+y+z=1$,

$$
x^2+y^2+z^2-\frac13
=\left(x-\frac13\right)^2+
\left(y-\frac13\right)^2+\left(z-\frac13\right)^2.
$$

The unique minimizing class law is $(1/3,1/3,1/3)$, and the minimum squared fidelity is $1/3$. All minimizing address laws are

$$
(p_{00},p_{01},p_{10},p_{11})
=\left(\frac13,\frac13,t,\frac13-t\right),
\qquad 0\le t\le\frac13.
$$

Each endpoint has a zero address weight and belongs in the fiber. The uniform address law has class masses $(1/4,1/4,1/2)$ and energy $3/8>1/3$. For each fixed classical $D$, a normalized joint complex input minimizes fidelity exactly when each of its three class masses is $1/3$. This condition retains all allowed complex phases, allocations within a class, and address–bus entanglement. These values are hand calculations from the displayed actual records, a concrete specialization of [@thm-ch38-physical-profile-event].
:::

::: {.remark #rem-ch38-profile-scope title="Rank, minimizing fibers, and physical scope"}
P6 describes the kernel of the complex Gram matrix acting on address coefficient vectors. It is not a statement about the kernel of a channel acting on density matrices. Likewise, uniqueness in P15 belongs to the class probability law. Every nonnegative address allocation with the optimal class masses remains allowed, and joint inputs may also differ in phase and entanglement. In general, $\mu^*$ is not required to have full support, and no closed formula or algorithm for the minimum at arbitrary heterogeneous rates is supplied. The example shows why uniform address optimality from the homogeneous case cannot be transferred without qualification.

At depth zero there are no routers, only one address and one class. The unit record gives $G=(1)$ and $F=1$ for normalized inputs. If every node has $q(v)=1$, all addresses again lie in a single class, every entry of $G$ equals $1$, and every address law belongs to the minimizing fiber. At positive depth, full rank requires activity of every deepest router, without requiring every ancestor to be active. Here “active” refers specifically to the environment's ability to distinguish labels; it does not mean that the router is programmed in every address branch.

The scope remains a finite set of actual internal routers, fixed classical data, one independent router record after complete sequential loading, and otherwise ideal gates. This does not extend to a noisy continuation, gate noise, correlated records, repeated holds, or hardware fault tolerance. Nor does it provide a new physical proof of the infinite address ontology or observer-pointer interpretive model. The interpretations below retain their own premises.
:::
