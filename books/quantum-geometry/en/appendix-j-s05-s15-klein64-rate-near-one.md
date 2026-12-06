# J.5.15 Retention Tending to One: The Rate of Approach to $19$ and Typical Behaviour under Random Gates {#sec-klein64-rate-near-one}

Sections 4 and 8 of [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant) together prove that as the retention $c\to1^-$, the best lead constant $r_{\mathrm{best}}(c)$ tends to $19$, while at $c=1$ pure states are invariant under $\Theta$, the ratio of the weights never changes, and $r_{\mathrm{best}}(1)=\infty$. This page answers two follow-up questions. First, at what rate does $r_{\mathrm{best}}(c)$ approach $19$? Second, $r_{\mathrm{best}}$ is the constant against an adversary who picks the worst gate sequence; in the model of [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat) the gates are drawn independently and uniformly at each beat, so how large a lead suffices then? The answers. On the lower side there is a logarithmic correction: writing $\varepsilon=1-c$, for $0<\varepsilon\le2^{-10}$ we have $r_{\mathrm{best}}(1-\varepsilon)\ge19-24\,\varepsilon\log_2\tfrac1\varepsilon-53\,\varepsilon$ (Section 1), and at the finitely many listed $\varepsilon$ the constant $53$ can be replaced by $4.575$ (Section 2); the coefficient $24=80\times0.3$ is the derivative of the ratio of the weights with respect to the angle of the top eigenvector, times the amount by which the filling directions push this angle toward the first share at each beat (Section 3). The upper side carries a logarithmic correction as well, with the same coefficient $24$: there is an $\varepsilon_0>0$ such that $r_{\mathrm{best}}(1-\varepsilon)\le19-24\,\varepsilon\log_2\tfrac1\varepsilon+174\,\varepsilon$ for $0<\varepsilon<\varepsilon_0$, so $r_{\mathrm{best}}(1-\varepsilon)=19-24\,\varepsilon\log_2\tfrac1\varepsilon+O(\varepsilon)$; $\varepsilon_0$ has no explicit value, and the upper bound with an explicit range is $19-\tfrac{96}5\,\varepsilon\log_2\tfrac1\varepsilon+138\,\varepsilon$ for $0<\varepsilon\le2^{-12}$ (Section 4). With random gates the picture is entirely different: if the initial state is nearly pure and the share $\gamma_2$ of its top eigenvector on the second share is below $\tfrac12$, the probability that the first share wins tends to $1$ at an exponential rate as $c\to1^-$ (Theorem T, Section 5), so along typical gate sequences a majority suffices, not a factor of $19$; the explicit constants of the theorem, however, give no nontrivial bound at numerically reachable parameters. The lead constant for states of rank at most $k$ is treated in Section 6: for $1\le k\le8$ its limit as $c\to1$ is $\min(5k-1,19)$; the deviation from $5k-1$ is of order $\varepsilon\log\tfrac1\varepsilon$: $r^{(k)}_{\mathrm{best}}(1-\varepsilon)\ge5k-1-2k(k-1)\,\varepsilon\log_2\tfrac1\varepsilon-C_k'\,\varepsilon$ for $k=2,3,4$ and $0<\varepsilon\le2^{-10}$, and $r^{(k)}_{\mathrm{best}}(1-\varepsilon)\le5k-1-c_k\,\varepsilon\log_2\tfrac1\varepsilon+\tilde C_k\,\varepsilon$ for $k=2,3$ and $0<\varepsilon\le2^{-12}$ ($c_2=\tfrac{16}{15}$, $c_3=\tfrac{24}5$), so the coefficient on the upper side has not yet been brought up to $2k(k-1)$.

Evidence. Section 1; the two upper bounds of Section 4 (with numerical constants evaluated in rational arithmetic); the model, the quartic identity, the average drift, the two lemmas and Theorem T of Section 5; and the upper bound, the lower bound for pure states, the invariance of the family, the forward invariance of $\mathfrak T_k'$ (identities also checked by symbolic computation), the limits for ranks two and three, the limits for all $k$, and the lower bound on the rate of approach to $5k-1$ for $k=2,3,4$ and the upper bound for $k=2,3$ (numerical constants checked in interval arithmetic and exact fractions) in Section 6 are manual derivations; Theorem T also uses two literature results (the Azuma–Hoeffding inequality and Doob's maximal inequality), and Corollary T′ is only a proof sketch. Section 2 is a computer-assisted proof, valid only at the listed $\varepsilon$; the lower bounds at fixed $c$ in Section 6 are also a computer-assisted proof (interval arithmetic and outward-rounded rational arithmetic, two programs). Section 3 and the expansion of the critical ratio of the family in Section 6 are interpretation and formal asymptotics, not a proof. The paragraph "The limit of this route" in Section 4 is interpretation, with two numerical statements (`NUM`). Win rates, data collapse, the critical ratios of the family and their fit, the critical ratios of the families for ranks two and three, whether the states behind the lower bounds for low rank are close to optimal, their orbits, one beat on the shapes attaining equality in Lemma 6 of Section 6, and the searches among pure states are numerics only (`NUM`), in Sections 5, 6 and 7. The exact value of the $O(\varepsilon)$ term in $r_{\mathrm{best}}(1-\varepsilon)=19-24\,\varepsilon\log_2\tfrac1\varepsilon+O(\varepsilon)$ is only conjectured (Section 8). The earlier results used are: from J.5, the three vertex frames (pairwise mutually unbiased), "The beat in co-moving coordinates", the eight-dimensional co-moving coordinates in the proof of item 4 of Result 8 (the form with cross-sheet coherence), and item 3 of Result 8; from J.5.13, the five-slot family of Section 1, its beat, its trapping region and its symmetric line, the argument for the lower limit in Section 4, and "The traces of the two shares after one beat" and Theorem U of Section 8. All results start from the J.5 coupling that keeps the gate labels (`MODEL`).

**Notation.** From J.5: $c=1-\eta$; $D_\eta$; $\Theta(R)=R^2/\operatorname{Tr}R^2$; the gates, the signed permutation gates and the half-integer gates; co-moving coordinates, the current row and the dephasing $E_a$ in the vertex frame of row $a$ ("The beat in co-moving coordinates"); the diagonal blocks $A,D$ and the cross-sheet block $B$ of Result 8 (following the sheet swaps, the first share being the block that starts as $A$), and the $Q$ of its item 3 (a signed permutation; item 3 takes one with an even number of minus signs); Section 5 follows J.5 in labelling rows by $a$ and $b$, while the $a,b$ of Sections 1 to 3 and of Section 6 are parameters of the five-slot family. From J.5.13, with the same meaning: $r_{\mathrm{best}}(c)$ and $u_*$; from Section 1, the five-slot family $a,b,g,\delta$, the all-ones matrix $J_4$ and the all-ones vector $\mathbf 1$, $h=a+b$, $d=h-\delta$, the trapping region $\mathfrak T$, the block $W$ with eigenvalues $\lambda_W\ge\lambda_W^-$, unit eigenvector $\upsilon$ and $\varpi=\upsilon_2/\upsilon_1$, the dephased block $W_c$ with larger eigenvalue $\lambda_{W_c}$, and $a_c=a+(1-c)b$; the critical ratio $\varrho_{\mathrm{crit}}(c)$ of the family; from Section 8, $\Lambda,v,\Pi_1,\Pi_2,\gamma_1,\gamma_2,\hat v_1,U,T_1,d_i,\Sigma_2,U_c(c),\varsigma,\vartheta_c,\omega_c,\rho_\perp,P_\perp,\pi_j,r_{\mathrm{pot}}(c),r_{\mathrm{fam}}(c)$; a share wins when the weight of the lighter share tends to zero. Notation introduced here is local to this page and unrelated to letters of the same name in J.5 and J.5.13: $\varepsilon=1-c$ (the $\eta$ of J.5), $L=\log_2\tfrac1\varepsilon$, Euler's constant $\gamma_{\mathrm E}$; in Sections 1 to 3, $\phi,\phi_*,\xi,\xi_0,\xi_{\max},\mathcal X,\tilde z,\lambda_{W_c}^-,q(\phi),\kappa,\kappa_0,r_0,\bar n_1,n_1,x,\bar a_j,j_*,N,\bar\sigma_1,\bar\sigma_2,\bar\sigma,\bar\sigma_0,\beta_*,\Pi,\mathcal C(\varepsilon),y,Z,P,\mu,\mu_*,C_0$ ($\xi_0,\kappa_0,r_0$ always refer to the initial state discussed in that passage: the state of the theorem in Section 1, the state of the theorem and the near-optimal state in the table of Section 2, the critical state in Sections 3 and 7); in Section 4, $c_1,\ell,\hat\rho,\mathfrak q,\mathfrak m_\alpha,\mathfrak h,\mathfrak p,\mathfrak b,\mathfrak t,\underline U_c,\overline U,\mathfrak r,\bar{\mathfrak r},\bar\varepsilon,\nu_0,\mathfrak s,\mathfrak z,\mathfrak q_*,\mathfrak q_{\min},\mathfrak N,\mathfrak h_*,\Psi_\varepsilon,\mathfrak a_0,\mathfrak a_1,\mathfrak a_2,\Omega,\Upsilon,\varepsilon_0$ and $\mathfrak w,\mathfrak o,\mathfrak S,\mathfrak R_1,\mathfrak R_3,\mathfrak d,\mathfrak F,\chi,\mathbf a,\mathbf b,\mathbf u,\mathbf f_i,j_\star,\mathfrak l,B_\perp,\mathfrak e_B,\mathfrak e_D,\mathfrak e_X,\mathfrak u,\mathcal F,\mathfrak y,H,\hat n,\Phi,C,C_\star$ (in this section $r_0$ is the ratio of the weights of the assumed initial state, and a subscript $n$ denotes the value after beat $n$); in Section 5, $t,x,\sigma,\theta_\alpha,F,\lambda_\perp,t_\varepsilon,\hat\Lambda,\hat\Lambda_i,v',z,\iota,\zeta_\varepsilon,\mathcal E,\operatorname{diag}_a,w^{(a)}_i,Q_a^{(\alpha)},Q_a,f_a,\bar f,\tilde f_a,\bar\gamma,s,t_*,n_*,\gamma_{2,n},R_n,\tau_n,\digamma_n,\Delta_n,\Xi_n,\Xi^*,Y_n,\mathcal K,\hat f_k,\mathcal D_k,\mathcal M_m,\Lambda_2$; in Section 6, $k,r^{(k)}_{\mathrm{best}},\Lambda_0,f,P_F,P_{F'},x_0,x_1,x_2,y_i,m_i,V,\mathfrak T_k',\tilde x_i,\tilde x_{\mathrm s},V_3,V_4,\mathcal L,\mathcal B,\mathcal B_h,\mathcal R,S_1,S_2,\psi,\psi_0,\varrho^{(k)}_{\mathrm{crit}},C_k,\mathfrak f,\bar{\mathfrak f},q_k,\mathfrak g_k,C_k',c_k,\tilde C_k,M_k,\mathfrak h_k,\mathfrak s_k,\overline U_k,p_i,p_{(1)},p_{(2)},\hat d_i,\mathfrak v,\Psi_k$ ($c_k$ is defined only for $k=2,3$ and is unrelated to the $c_1$ of Section 4), together with $\kappa,\kappa_0,\mu,\mu_*$ in the meaning of Section 3 (here $\kappa_0$ refers to the initial state of Section 6, and $\mu_*=\tfrac{2k}{5\ln2}$ depends on $k$, equal to the $\mu_*$ of Section 3 for $k=4$); the paragraphs on the rate in Section 6 also use notation of Section 1 such as $\xi_0,\xi_{\max},\beta_*,\mathcal C(\varepsilon)$ (extended to general $k$, and the same as in Section 1 for $k=4$), the $b$ of the five-slot family (written $3b=x_0-h$ in this family), and $\mathfrak t,\underline U_c,\mathfrak b,\bar\varepsilon,\mathfrak r,\bar{\mathfrak r},\mathfrak N$ of Section 4 (with $\mathfrak r,\bar{\mathfrak r},\mathfrak N$ chosen afresh there).

## Lower bound: a logarithmic correction

The argument of Section 4 of J.5.13 only shows that some $c_0$ exists: for each $\varrho<19$, $r_{\mathrm{best}}(c)\ge\varrho$ once $c$ is close enough to $1$, without saying how close. This section turns it into an explicit lower bound with a rate. The idea is still the trapping region of the five-slot family: take an explicit state of the family whose ratio of the weights falls short of $19$ by only $O(\varepsilon\log\tfrac1\varepsilon)$, and prove that with signed permutation gates only it enters $\mathfrak T$ within about $L+\log_2L$ beats; by Section 1 of J.5.13 the first share does not win after that, so $r_{\mathrm{best}}$ is at least the ratio of the weights of this state. The difficulty is that this state hugs a saddle point: its top eigenvector differs from the balanced direction by an angle of only $O(\varepsilon\log\tfrac1\varepsilon)$, while during the roughly $L$ beats before they die out the three filling directions keep pushing this angle toward the first share; the proof has to control the total of this push beat by beat, so that the angle is still on the side of the second share when the filling disappears.

**Theorem (manual derivation).** For $0<\varepsilon\le2^{-10}$,

$$
r_{\mathrm{best}}(1-\varepsilon)\ \ge\ 19-24\,\varepsilon\log_2\frac1\varepsilon-53\,\varepsilon .
$$

The state used lies in the five-slot family with full coherence ($4g^2=(a+4b)\delta$): the angle between the top eigenvector of the block $W$ and the direction $\tfrac12\mathbf 1$ of the first sheet exceeds $\arctan\tfrac12$ by $\xi_0=0.3\,\varepsilon L+O(\varepsilon)$ (the explicit value is under "Initial state and number of beats" below), and the filling eigenvalue is $1-3.71\,\varepsilon$ times the top eigenvalue. With signed permutation gates only, it enters $\mathfrak T$ within $N<L+1.39+\log_2(L+0.53)$ beats.

**The exact beat in eigen-coordinates.** Let $g>0$. Recall that $W=\bigl(\begin{smallmatrix}a+4b&2g\\2g&\delta\end{smallmatrix}\bigr)$ is the block of the state on $\tfrac12\mathbf 1$ in the first sheet and $e_1$ in the second (Section 1 of J.5.13). Normalize by $\lambda_W-\lambda_W^-=1$ (the formulas for one beat are homogeneous, and neither the ratio of the weights nor $\mathfrak T$ is affected by an overall scaling), and write $\upsilon=(\cos\phi,\sin\phi)$, $0<\phi<\tfrac\pi2$, that is, $\tan\phi=\varpi$. Then $W=\upsilon\upsilon^{\!\top}+\lambda_W^-I_2$, and the parameters of the five-slot family are

$$
a+4b=\cos^2\phi+\lambda_W^-,\qquad 2g=\sin\phi\cos\phi,\qquad \delta=\sin^2\phi+\lambda_W^-,\qquad h=\tfrac14\bigl(3a+\cos^2\phi+\lambda_W^-\bigr),
$$

where $a$ is the eigenvalue on the three filling directions (the directions in the first sheet orthogonal to $\mathbf 1$), and full coherence means $\lambda_W^-=0$. Hence

$$
d=\frac{1-5\sin^2\phi}{4}+\frac34\bigl(a-\lambda_W^-\bigr),\qquad 3b=\frac34\bigl(\cos^2\phi+\lambda_W^--a\bigr),\qquad \frac{4h}{\delta}=\frac{3a+\cos^2\phi+\lambda_W^-}{\sin^2\phi+\lambda_W^-}.
$$

The dephasing of Section 1 of J.5.13 (the first-sheet block becomes $(h-cb)I_4+cbJ_4$ and the cross-sheet block is multiplied by $c$) replaces the block by $W_c=cW+\varepsilon\operatorname{diag}(h,\delta)$ and the filling by $a_c=a+\varepsilon b$; squaring does not change eigenvectors and only squares eigenvalues. Encode a $2\times2$ symmetric matrix as the complex number given by the difference of its two diagonal entries plus $i$ times twice its off-diagonal entry; its modulus is the difference of the two eigenvalues, and half its argument is the angle of the top eigenvector. For $W$ this number is $e^{2i\phi}$, and for $W_c$ it is

$$
\tilde z=e^{2i\phi}\bigl(1-\varepsilon\mathcal X\bigr),\qquad \mathcal X=e^{-2i\phi}\bigl(3b+i\sin2\phi\bigr),\qquad \operatorname{Re}\mathcal X=3b\cos2\phi+\sin^22\phi,\qquad \operatorname{Im}\mathcal X=d\sin2\phi ,
$$

with $\operatorname{Tr}W_c=1+2\lambda_W^--3\varepsilon b$ and smaller eigenvalue $\lambda_{W_c}^-=\tfrac12(\operatorname{Tr}W_c-\lvert\tilde z\rvert)$. After one beat the difference of the two eigenvalues is $\lambda_{W_c}^2-(\lambda_{W_c}^-)^2=\lvert\tilde z\rvert\operatorname{Tr}W_c$; normalizing again gives

$$
a'=\frac{a_c^2}{\lvert\tilde z\rvert\operatorname{Tr}W_c},\qquad \lambda_W^{-\prime}=\frac{(\lambda_{W_c}^-)^2}{\lvert\tilde z\rvert\operatorname{Tr}W_c},\qquad \phi'=\phi+\tfrac12\arg(1-\varepsilon\mathcal X)=\phi-\tfrac12\arctan\frac{\varepsilon\,d\sin2\phi}{1-\varepsilon\operatorname{Re}\mathcal X},
$$

the last formula holding when $1-\varepsilon\operatorname{Re}\mathcal X>0$, in which case $\arg$ lies in $(-\tfrac\pi2,\tfrac\pi2)$ and $\phi'$ is unambiguous. These formulas agree term by term with the beat of $(h,b,g,\delta)$ in Section 1 of J.5.13; two independently written programs checked this by symbolic computation, and one of them also compared beat by beat at sixty digits on two thousand random five-slot states. In these coordinates the two conditions for entering $\mathfrak T$ read

$$
\delta-h=-d,\qquad g\ge\lvert b\rvert\iff2\sin\phi\cos\phi\ge\bigl\lvert\cos^2\phi+\lambda_W^--a\bigr\rvert .
$$

Write $\phi_*=\arctan\tfrac12$ (the share of the top eigenvector on the second share is then $\sin^2\phi_*=\tfrac15$) and $\xi=\phi-\phi_*$ ($\xi>0$ means that the share of the top eigenvector on the second share exceeds $\tfrac15$; without filling, the side $\xi>0$ leads to $\mathfrak T$ and the side $\xi<0$ to a win for the first share, see Section 3). With full coherence the ratio of the weights is $(3a+\cos^2\phi)/\sin^2\phi$; writing $a$ as $1-\kappa$, it equals $q(\phi)-3\kappa/\sin^2\phi$ with $q(\phi)=4\csc^2\phi-1$. We have $q(\phi_*)=19$, $q'(\phi_*)=-80$ and $q''(\phi)=8\csc^2\phi\,(2\cot^2\phi+\csc^2\phi)>0$, so $q$ is convex.

**The window.** From here on fix $0<\varepsilon\le2^{-10}$. Say that a state satisfies the window condition if $0\le\xi\le0.05$, $0\le\lambda_W^-\le0.18\,\varepsilon^2$ and $0\le a\le1$. In the window $\sin^2\phi\in[0.2,\,0.2431]$, $\cos^2\phi\in[0.7569,\,0.8]$, $\sin2\phi\le0.86$, $\cos2\phi\in[0.5,\,0.6]$, and by concavity of $\sin$ on $[0,\pi]$, $\sin2\phi\le\tfrac45+\tfrac65\xi$. This gives three basic inequalities:

- $\operatorname{Re}\mathcal X\le\tfrac34(0.8+0.18\,\varepsilon^2)\cdot0.6+0.86^2\le1.0997$: the term $3b\cos2\phi$ is not positive when $b\le0$, and is at most $\tfrac34(\cos^2\phi+\lambda_W^-)\cdot0.6$ when $b>0$.
- $\operatorname{Tr}W_c\ge1-0.6001\,\varepsilon$: $3\varepsilon b\le\tfrac34\varepsilon(0.8+\lambda_W^-)$, and $2\lambda_W^-\ge\tfrac34\varepsilon\lambda_W^-$.
- $\lvert\tilde z\rvert\ge\operatorname{Re}(1-\varepsilon\mathcal X)\ge1-1.0997\,\varepsilon$; in particular $1-\varepsilon\operatorname{Re}\mathcal X>0$, so the formula for $\phi'$ above applies.

**Lemma 1 ($\lambda_W^-$ stays small).** In the window, after one beat $\lambda_W^{-\prime}\le0.172\,\varepsilon^2\le0.18\,\varepsilon^2$. Proof. $W_c\succeq0$, so $\lambda_{W_c}^-\ge0$. $\operatorname{Tr}W_c-\lvert\tilde z\rvert\le2\lambda_W^-+\varepsilon(\operatorname{Re}\mathcal X-3b)$, and $\operatorname{Re}\mathcal X-3b=-2\sin^2\phi\cdot3b+\sin^22\phi\le\tfrac32\sin^2\phi\,(a-\cos^2\phi)+0.7396\le\tfrac32\cdot0.2431\cdot0.2431+0.7396\le0.8283$, so $\lambda_{W_c}^-\le\lambda_W^-+0.41415\,\varepsilon$, and therefore $\lambda_W^{-\prime}\le(0.18\,\varepsilon^2+0.41415\,\varepsilon)^2/\bigl((1-1.0997\,\varepsilon)(1-0.6001\,\varepsilon)\bigr)\le0.172\,\varepsilon^2$.

**Lemma 2 (the angle).** In the window

$$
-\frac3{10}\cdot\frac{1+1.5\,\xi}{1-1.0997\,\varepsilon}\,\varepsilon a\ \le\ \phi'-\phi\ \le\ 0.0233\,\varepsilon .
$$

Proof. $\xi\ge0$ gives $1-5\sin^2\phi\le0$, and $\lambda_W^-\ge0$, so $d\le\tfrac34a$. If $d\le0$ then $\phi'\ge\phi$; if $d>0$, then by $\arctan x\le x$ ($x\ge0$), $\phi-\phi'\le\tfrac12\varepsilon\sin2\phi\cdot\tfrac34a/(1-\varepsilon\operatorname{Re}\mathcal X)$, into which we substitute $\sin2\phi\le\tfrac45(1+1.5\,\xi)$ and the first basic inequality. The angle grows only when $d<0$, and then $-d\le\tfrac14(5\cdot0.2431-1)+\tfrac34\lambda_W^-\le0.0539$, so $\phi'-\phi\le\tfrac12\varepsilon\cdot0.86\cdot0.0539/(1-1.0997\,\varepsilon)\le0.0233\,\varepsilon$.

**Lemma 3 (the filling).** (a) If $a>\tfrac12$, write $x=-\ln a$; then after one beat $x'\ge2x-1.41\,\varepsilon$. (b) For every $a\in[0,1]$, $a'\le(a+0.20001\,\varepsilon)^2/(1-1.6998\,\varepsilon)$. Proof. $x'=2x-2\ln(a_c/a)+\ln\lvert\tilde z\rvert+\ln\operatorname{Tr}W_c$. (a): $a_c/a=1+\varepsilon b/a\le1+\tfrac\varepsilon4\bigl((0.8+0.18\,\varepsilon^2)/\tfrac12-1\bigr)$, so $2\ln(a_c/a)\le0.30001\,\varepsilon$; when $a>\tfrac12$, $3b\le\tfrac34(0.3+0.18\,\varepsilon^2)$, so $\operatorname{Re}\mathcal X\le0.8747$ and $\ln\lvert\tilde z\rvert\ge-0.87535\,\varepsilon$; likewise $\operatorname{Tr}W_c\ge1-0.225\,\varepsilon$ and $\ln\operatorname{Tr}W_c\ge-0.22505\,\varepsilon$. The three terms add up to at most $1.41\,\varepsilon$. (b): $a_c=ca+\varepsilon h\ge0$ and $a_c-a=\varepsilon b\le\tfrac14\varepsilon(0.8+0.18\,\varepsilon^2)\le0.20001\,\varepsilon$; the denominator comes from the last two basic inequalities, $(1-1.0997\,\varepsilon)(1-0.6001\,\varepsilon)\ge1-1.6998\,\varepsilon$.

**Lemma 4 (a criterion for entering $\mathfrak T$).** If a state satisfies the window condition, $4\xi\ge3a$ and $1.8\,\xi\ge\lambda_W^-$, then it lies in $\mathfrak T$. Proof. In the window $\sin2t\ge0.8$ for $t\in[\phi_*,\phi]$, so $5\sin^2\phi-1=5\int_{\phi_*}^{\phi}\sin2t\,dt\ge4\xi$, and hence $\delta-h=-d\ge\xi-\tfrac34a\ge0$. Next, $g\ge\lvert b\rvert$. If $\cos^2\phi+\lambda_W^--a\ge0$, what is needed is $2\sin\phi\cos\phi-\cos^2\phi\ge\lambda_W^--a$: the left side vanishes at $\phi_*$ and its derivative $2\cos2\phi+\sin2\phi$ is at least $1.8$ in the window, so the left side is at least $1.8\,\xi\ge\lambda_W^-$. Otherwise what is needed is $2\sin\phi\cos\phi+\cos^2\phi\ge a-\lambda_W^-$, and in the window the left side is at least $1.55>1\ge a$.

**Initial state and number of beats.** Take $\lambda_W^-=0$ (full coherence), $a_0=1-3.71\,\varepsilon$ and $\phi_0=\phi_*+\xi_0$, that is, in the five-slot family $h=\tfrac14(\cos^2\phi_0+3a_0)$, $b=\tfrac14(\cos^2\phi_0-a_0)$, $g=\tfrac12\sin\phi_0\cos\phi_0$ and $\delta=\sin^2\phi_0$; it is positive semidefinite and $4g^2=(a+4b)\delta$. Write

$$
\bar n_1=\Bigl\lceil\log_2\frac{\ln2}{2.3\,\varepsilon}\Bigr\rceil,\qquad \bar a_0=\tfrac12,\qquad \bar a_{j+1}=\frac{(\bar a_j+0.20001\,\varepsilon)^2}{1-1.6998\,\varepsilon},
$$

let $j_*$ be the least $j$ with $\bar a_j\le0.013\,\varepsilon$ ($\bar a_j$ decreases monotonically to $O(\varepsilon^2)$ and stays at most $0.013\,\varepsilon$ from then on), and let $N=\bar n_1+j_*$. Bound on the number of beats: $\bar a_3$ increases with $\varepsilon$ and equals $0.0040014\ldots$ at $\varepsilon=2^{-10}$, so $\bar a_3\le0.0041$; when $\bar a_j\ge\varepsilon$, $\bar a_{j+1}\le1.4426\,\bar a_j^2$, so $1.4426\,\bar a_{3+l}\le2^{-7.40\cdot2^l}$; once $7.40\cdot2^l>L+0.529$, $\bar a_{3+l}<\varepsilon$ and at the next beat $\bar a\le1.443\,\varepsilon^2\le0.013\,\varepsilon$. Taking the least such $l$, we have $l\le1+\log_2\tfrac{L+0.529}{7.40}$ and $j_*\le3+l+1$, so $j_*\le5+\log_2\tfrac{L+0.529}{7.40}$; together with $\bar n_1<L-0.7304$,

$$
N<L+1.39+\log_2(L+0.53)\le L+1.42+\log_2(L+5.74).
$$

Further write

$$
\bar\sigma_1=1+\log_2\frac1{2.3\,\varepsilon}-\frac{\gamma_{\mathrm E}}{\ln2}+\frac{2.3\,\varepsilon}{\ln2},\qquad \bar\sigma_2=\sum_{j<j_*}\bar a_j+0.013\,\varepsilon N,\qquad \bar\sigma=\bar\sigma_1+\bar\sigma_2,
$$

$$
\beta_*=\frac{0.3\,\varepsilon\bar\sigma}{1-1.0997\,\varepsilon},\qquad \xi_0=\frac{\varepsilon/100+\beta_*(1+1.5\cdot0.0233\,N\varepsilon)}{1-1.5\,\beta_*},\qquad \xi_{\max}=\xi_0+0.0233\,N\varepsilon .
$$

$\xi_0$ is exactly the solution of $\xi_0-\beta_*(1+1.5\,\xi_{\max})=\varepsilon/100$. For $0<\varepsilon\le2^{-10}$, $\xi_{\max}\le0.0033$ (largest at $\varepsilon=2^{-10}$, where it is $0.0032124\ldots$), well inside the $0.05$ required by the window; $\bar\sigma=L+O(1)$, so $\xi_0=0.3\,\varepsilon L+O(\varepsilon)$.

**Induction.** We prove by induction on $n\le N$ that the state after beat $n$ satisfies the window condition and $\xi_n\ge\varepsilon/100$.

- Sum over the first phase. Let $n_1$ be the first $n$ with $a_n\le\tfrac12$. For $n<n_1$, Lemma 3 (a) gives $x_n-1.41\,\varepsilon\ge2^n(x_0-1.41\,\varepsilon)$, and $x_0=-\ln(1-3.71\,\varepsilon)\ge3.71\,\varepsilon$, so $x_n\ge2.3\,\varepsilon2^n$, that is, $a_n\le e^{-2.3\varepsilon2^n}$. Hence $n_1\le\bar n_1$ and $\sum_{n<n_1}a_n\le\sum_{n\ge0}e^{-2.3\varepsilon2^n}\le1+\int_0^\infty e^{-2.3\varepsilon2^t}dt\le\bar\sigma_1$ (the summand decreases in $n$). Last step: the integral equals $\tfrac1{\ln2}\int_{2.3\varepsilon}^\infty e^{-u}u^{-1}du$, and for $0<y\le1$ the alternating series gives $\int_y^\infty e^{-u}u^{-1}du\le-\gamma_{\mathrm E}-\ln y+y$.
- Sum over the second phase. The right side of Lemma 3 (b) increases in $a$, so $a_{n_1+j}\le\bar a_j$ and $\sum_{n_1\le n<N}a_n\le\bar\sigma_2$; altogether $\sum_{n<N}a_n\le\bar\sigma$.
- The angle. By Lemma 2, $\xi_n\le\xi_0+0.0233\,n\varepsilon\le\xi_{\max}$, and $\xi_n\ge\xi_0-\beta_*(1+1.5\,\xi_{\max})=\varepsilon/100$.
- The other two items. Lemma 1 gives $\lambda_{W,n}^-\le0.18\,\varepsilon^2$. $a_n\le1$: in the first phase $x_n>0$; in the second phase, $a\le\tfrac12$ implies $a\le0.26$ at the next beat.
- Entry. $N-n_1\ge j_*$, so $a_N\le\bar a_{N-n_1}\le0.013\,\varepsilon$ and $3a_N\le0.039\,\varepsilon\le4\xi_N$; also $\lambda_{W,N}^-\le0.18\,\varepsilon^2\le1.8\,\xi_N$. By Lemma 4 the state after beat $N$ lies in $\mathfrak T$.

**The ratio.** By Section 1 of J.5.13 the first share does not win after entering $\mathfrak T$, so $r_{\mathrm{best}}(1-\varepsilon)$ is at least the ratio of the weights of the initial state, $r_0=q(\phi_0)-3\cdot3.71\,\varepsilon/\sin^2\phi_0$. $q$ is convex, so $q(\phi_0)\ge19-80\,\xi_0$; and $\sin^2\phi_0\ge\tfrac15$. Therefore

$$
r_0\ \ge\ 19-80\,\xi_0-55.65\,\varepsilon .
$$

**The constant.** Write $\mathcal C(\varepsilon)=(80\,\xi_0+55.65\,\varepsilon)/\varepsilon-24L$; we must show $\mathcal C(\varepsilon)\le53$. Write $\bar\sigma=L+\bar\sigma_0$ and $\Pi=(1+1.5\cdot0.0233\,N\varepsilon)/\bigl((1-1.0997\,\varepsilon)(1-1.5\,\beta_*)\bigr)$. By definition $80\,\xi_0/\varepsilon=0.8/(1-1.5\,\beta_*)+24\,\bar\sigma\,\Pi$, so

$$
\mathcal C(\varepsilon)=55.65+\frac{0.8}{1-1.5\,\beta_*}+24L(\Pi-1)+24\,\bar\sigma_0\,\Pi .
$$

For $0<\varepsilon\le2^{-10}$: $\bar\sigma_0\le-0.2133$ (the upper bounds for $\bar\sigma_1-L$ and for $\sum_{j\le4}\bar a_j$ and the upper bound $0.013\,\varepsilon(L+1.42+\log_2(L+5.74))$ for $0.013\,\varepsilon N$ all increase with $\varepsilon$ and are replaced by their values at $2^{-10}$; the $\bar a_j$ with $5\le j<j_*$ all exceed $0.013\,\varepsilon$ and at least halve at each beat, so their sum is at most $2\bar a_5$, also taken at $2^{-10}$; the total is $-0.21330\ldots$), and $\Pi\ge1$, so the last term is at most $24\cdot(-0.2133)$; $\bar\sigma\le L$ gives $\beta_*\le0.3\,\varepsilon L/(1-1.0997\,\varepsilon)$; after replacing $N$ by the upper bound $L+1.42+\log_2(L+5.74)$, every term in the expansion of $L(\Pi-1)$ is positive and decreases in $L$ on $L\ge10$ (after expanding the two denominators as geometric series, each term is $\varepsilon^p$ with $p\ge1$ times a positive constant and at most $p+1$ factors, each equal to $L$ or to $L+1.42+\log_2(L+5.74)$; for $L\ge10$ the logarithmic derivative of the product of these factors is at most $0.1\,(p+1)\le0.2\,p<p\ln2$), so the maximum is at $L=10$. Altogether $\mathcal C(\varepsilon)\le52.781\le53$. Computed directly, $\mathcal C(\varepsilon)$ is largest at $\varepsilon=2^{-10}$, where it is $52.7157\ldots$, and tends to $51.2189\ldots$ as $\varepsilon\to0$.

$53$ is not the optimal constant: Section 2 lowers it to $4.575$ at finitely many $\varepsilon$, and the formal asymptotics of Section 3 give the constant $C_0=2.1746\ldots$ for the critical ratio of the family. The gap comes from rough estimates in the proof: the deficit of the filling is taken as $3.71\,\varepsilon$ (the optimum is about $2.6083\,\varepsilon$), because Lemma 3 (a) estimates the drag of the filling on $x=-\ln a$ per beat by $1.41\,\varepsilon$, whereas for $a$ near $1$ the true value is $0.3\,\varepsilon$; and there is the margin $\varepsilon/100$ left for the angle. These rough estimates affect only the coefficient of $\varepsilon$, not the $24$.

## Certificates at finitely many retentions

The constant of Section 1 comes from estimates that hold uniformly on the whole interval $0<\varepsilon\le2^{-10}$. For a single $\varepsilon$ one can instead follow the beat of the five-slot family directly in exact rational arithmetic and see whether a specific state enters $\mathfrak T$. The conclusions obtained this way hold only at the listed $\varepsilon$, but the constant is much better.

**Certificates (computer-assisted proof).** For $\varepsilon=2^{-L}$ ($L=4,5,\dots,40$) and for $\varepsilon=10^{-2},10^{-3},10^{-4},10^{-6}$,

$$
r_{\mathrm{best}}(1-\varepsilon)\ \ge\ 19-24\,\varepsilon\log_2\frac1\varepsilon-4.575\,\varepsilon .
$$

The state used lies in the five-slot family with full coherence; its filling eigenvalue is $1-\kappa_0$ times the top eigenvalue, with $\kappa_0=(0.3+\mu_*)\varepsilon$ and $\mu_*=\tfrac8{5\ln2}$, and its angle is $\xi_0=0.3\,\varepsilon Z(\mu_*\varepsilon)+0.03\,\varepsilon$, where $Z(y)=\sum_{n\ge0}e^{-y2^n}$. This shape comes from the formal asymptotics of Section 3, and $0.03\,\varepsilon$ is a margin left for the angle. On $\varepsilon=2^{-L}$ the quantity $(19-r_0)/\varepsilon-24L$ increases monotonically with $L$, with maximum $4.5746228\ldots$ at $\varepsilon=2^{-40}$, so rounding to $4.575$ is conservative; at the four decimal values of $\varepsilon$ it does not exceed $4.575$ either. The same program also checked the state of the theorem of Section 1: at these forty-one values of $\varepsilon$ it enters $\mathfrak T$ before beat $N$, one to four beats early; among them $\varepsilon=2^{-L}$ ($L=4,\dots,9$), $10^{-2}$ and $10^{-3}$ lie outside the range of the theorem ($10^{-3}>2^{-10}$), where they give pointwise lower bounds beyond the theorem. The table shows a selection of $\varepsilon$.

| $\varepsilon$ | Theorem state: entry beat / $N$ | Theorem state: $(19-r_0)/\varepsilon-24L$ | Near-optimal state: entry beat | Near-optimal state: $r_0$ | Near-optimal state: $(19-r_0)/\varepsilon-24L$ |
| --- | --- | --- | --- | --- | --- |
| $2^{-4}$ | $4$ / $8$ | $36.68$ | $7$ | $13.50874822\ldots$ | $-8.1399$ |
| $2^{-7}$ | $8$ / $10$ | $45.79$ | $10$ | $17.70655256\ldots$ | $-2.4387$ |
| $2^{-10}$ | $12$ / $14$ | $49.87$ | $13$ | $18.76310955\ldots$ | $2.5759$ |
| $2^{-20}$ | $23$ / $24$ | $51.22$ | $23$ | $18.99953788\ldots$ | $4.5662$ |
| $2^{-30}$ | $33$ / $35$ | $51.22$ | $34$ | $18.99999932\ldots$ | $4.5747$ |
| $2^{-40}$ | $44$ / $45$ | $51.22$ | $44$ | $18.99999999\ldots$ | $4.5747$ |
| $10^{-3}$ | $12$ / $14$ | $49.85$ | $13$ | $18.75827786\ldots$ | $2.5434$ |

The "entry beat" is the beat at which the interval certificate confirms that the state has landed in $\mathfrak T$; $r_0$ is truncated to eight decimals, and the two columns $(19-r_0)/\varepsilon-24L$ are rounded up to the digits shown (the larger they are, the weaker the lower bound). As $\varepsilon\to0$ the column for the theorem state approaches the limit $51.2189\ldots$ of $\mathcal C(\varepsilon)$ from Section 1.

**Algorithm and dependencies.** For the initial state, $\tan\phi_0$ and $\kappa_0$ are rounded up to rationals (a larger angle and a smaller filling both only lower the ratio), and the ratio of the weights $4h/\delta$ is computed exactly as a rational; the initial state is positive semidefinite and $4g^2=(a+4b)\delta$ holds exactly. The beat of $(h,b,g,\delta)$ from Section 1 of J.5.13 is then iterated in interval arithmetic, with $c=1-\varepsilon$ an exact rational and the interval endpoints rounded outward to a dyadic grid at each beat; the criterion is that $\delta\ge h$ and $g\ge\lvert b\rvert$ hold simultaneously on the whole interval box, followed by the trapping region of Section 1 of J.5.13. Two independently written implementations give the same entry beats and the same first fifteen digits of the ratios. One puts the endpoints on the grid $2^{-600}$, rounds $\tan\phi_0$ to $2^{-200}$, ends with interval widths at most $10^{-162}$, and runs all certificates in under a second. The other uses Python fractions, rounds the initial values to the decimal grid $10^{-70}$, multiplies the four components at each beat by one exact positive rational ($\mathfrak T$ is a cone, so a common positive factor does not change membership) and then rounds the endpoints to the grid $2^{-900}$, ends with widths at most $2\times10^{-255}$, and runs its eighty-two certificates in about three seconds. Each certificate iterates at most $44$ beats. Dependencies: the beat and the trapping region of Section 1 of J.5.13, and the inclusion property of interval arithmetic; the programs implement the algorithm described, and this is not formal verification. With a margin of $0.003\,\varepsilon$ or less, the orbit lingers near the saddle point for thousands of beats, the wrapping effect of naive intervals makes the grid of six hundred bits insufficient, and no certificate was obtained.

## Where the coefficient $24$ comes from

Sections 1 and 2 prove the lower bound but do not explain where the numbers $19$, $24$ and $4.575$ come from. This section first explains how $19$ is made up, then derives the expansion of the critical ratio of the family formally, by first-order perturbation on two time scales. This section is interpretation and formal asymptotics, not a proof; its numerical support is in Section 7.

**$19=4+3\times5$ (interpretation).** As $c\to1$ the critical state has two parts. One is the top eigenvector $\upsilon$ of the block $W$, whose share on the second share is $\sin^2\phi_*=\tfrac15$; on its own it gives a ratio of the weights of the two shares of $\tfrac45/\tfrac15=4$, the balance point for pure states (Section 6). The other is the three filling directions in the first share, with eigenvalue equal to the top eigenvalue: each direction adds to the first share a weight equal to the top eigenvalue, which is $5$ times the weight of the second share, but does not help the first share win. So the ratio of the weights is $4+3\times5=19$. With only $k-1$ filling directions allowed, the same arithmetic gives $5k-1$ (Section 6).

**Drift of the angle (formal derivation).** From the exact beat of Section 1, to first order in $\varepsilon$, $\phi'-\phi=-\tfrac12\varepsilon\,d\sin2\phi+O(\varepsilon^2)$. Near $\phi_*$ with full coherence, $\tfrac12\sin2\phi_*=\tfrac25$ and $d\approx-\xi+\tfrac34a$, so

$$
\xi_{n+1}\approx\Bigl(1+\frac{2\varepsilon}5\Bigr)\xi_n-0.3\,\varepsilon a_n .
$$

Without filling, $\xi=0$ is a saddle point: along $\xi$ the state slowly moves away by a factor $1+\tfrac{2\varepsilon}5$ per beat, on the time scale $\tfrac1\varepsilon$; the side $\xi>0$ leads to $\mathfrak T$ (Lemma 4), and the side $\xi<0$ leads to a win for the first share. When filling is present, it pushes $\xi$ toward the first share by $0.3\,\varepsilon a$ at each beat.

**Lifetime of the filling (formal derivation).** Write the ratio of the filling eigenvalue to the top eigenvalue as $1-\kappa$. To first order, $\kappa_{n+1}=2\kappa_n-0.3\,\varepsilon$: squaring doubles the deficit, and dephasing pulls the filling toward the top eigenvalue by $0.3\,\varepsilon$ at each beat. Taking $\kappa_0=(0.3+\mu)\varepsilon$ gives $\kappa_n=0.3\,\varepsilon+\mu\varepsilon2^n$ and $a_n\approx e^{-\mu\varepsilon2^n}$ (for $\mu\le0$ the filling catches up with the top eigenvalue and the first share wins). The filling disappears after about $\log_2\tfrac1{\mu\varepsilon}\approx L$ beats, far shorter than the time scale $\tfrac1\varepsilon$ of the saddle; during this time the total push on $\xi$ is

$$
\sum_n0.3\,\varepsilon a_n\approx0.3\,\varepsilon Z(\mu\varepsilon),\qquad Z(y)=\sum_{n\ge0}e^{-y2^n}=\log_2\frac1y+\frac12-\frac{\gamma_{\mathrm E}}{\ln2}+P(\log_2y)+O(y),
$$

where $P$ is a function of period $1$ with amplitude $2\lvert\Gamma(2\pi i/\ln2)\rvert/\ln2=1.573\ldots\times10^{-6}$ (the standard Mellin-transform expansion). The critical state must land exactly on the stable direction of the saddle when the filling disappears, that is, $\xi_0\approx0.3\,\varepsilon Z(\mu\varepsilon)$.

**The ratio of the weights (formal derivation).** With full coherence the ratio of the weights is $q(\phi_0)-3\kappa_0/\sin^2\phi_0$; at $(\phi_*,\kappa=0)$ its derivative with respect to $\phi$ is $-80$ and with respect to $\kappa$ is $-15$. Substituting the $\xi_0$ and $\kappa_0$ above,

$$
r(\mu)=19-\varepsilon\bigl(24\,Z(\mu\varepsilon)+4.5+15\mu\bigr)+O\bigl(\varepsilon^2L^2\bigr).
$$

This is where $24$ comes from: $24=80\times0.3$, the derivative of the ratio of the weights with respect to the angle times the push of the filling on the angle per beat, multiplied by the number of beats $Z(\mu\varepsilon)\approx L$ during which the filling is present. Maximizing over $\mu$ gives $\mu_*=\tfrac{24}{15\ln2}=\tfrac8{5\ln2}=2.3083\ldots$ and the formal expansion

$$
\varrho_{\mathrm{crit}}(1-\varepsilon)=19-24\,\varepsilon\log_2\frac1\varepsilon-C_0\,\varepsilon+O\bigl(\varepsilon^2\log^2\tfrac1\varepsilon\bigr),\qquad C_0=\frac{33}2+\frac{24}{\ln2}\Bigl(1-\gamma_{\mathrm E}-\ln\frac8{5\ln2}\Bigr)=2.1746540533\ldots
$$

On top of $C_0$ sits an oscillation of period $\log_2\varepsilon$ whose amplitude, $24$ times that of $P$, is below $3.8\times10^{-5}$. The optimal shape is $\kappa_0\approx(0.3+\mu_*)\varepsilon=2.6083\ldots\varepsilon$, $\xi_0\approx0.3\,\varepsilon Z(\mu_*\varepsilon)$; the near-optimal state of Section 2 is this shape with a further margin of $0.03\,\varepsilon$ for the angle. The margin lowers the ratio by $80\times0.03\,\varepsilon=2.4\,\varepsilon$, so $(19-r_0)/\varepsilon-24L$ there should tend to $C_0+2.4=4.5746540\ldots$; the certificate of Section 2 gives $4.5746228\ldots$ at $\varepsilon=2^{-40}$, a difference of about $3\times10^{-5}$, within the amplitude of the periodic term.

**Second-order terms (formal derivation).** The largest second-order term is $\tfrac12q''(\phi_*)\,\xi_0^2=260\,\xi_0^2\approx23.4\,\varepsilon^2L^2$, which raises the critical ratio; the formal estimate of all terms together is $22.8\,\varepsilon^2L^2$, and the numerical fit gives $22.6$ (Section 7). At $\varepsilon=10^{-3}$ this term divided by $\varepsilon$ is still about $2.2$, so $(19-\varrho_{\mathrm{crit}})/\varepsilon-24L$ converges to $C_0$ very slowly; this is also why the fit by $(1-c)^p$ in Section 9 of J.5.13 could not determine $p$: $19-\varrho_{\mathrm{crit}}$ is not a power law but $\varepsilon\log\tfrac1\varepsilon$.

## The upper side

**Question.** On the lower side, $19-r_{\mathrm{best}}(1-\varepsilon)$ is at most $24\,\varepsilon\log_2\tfrac1\varepsilon+53\,\varepsilon$. Is there a correction of order $\varepsilon\log\tfrac1\varepsilon$ on the upper side as well, that is, a constant $c_1>0$ with $r_{\mathrm{best}}(1-\varepsilon)\le19-c_1\,\varepsilon\log\tfrac1\varepsilon$ for all sufficiently small $\varepsilon$? The upper bounds of Section 8 of J.5.13, namely $19-8\,\varepsilon$ ($0<\varepsilon\le\tfrac1{10}$), $19-9.5\,\varepsilon$ ($\varepsilon\le\tfrac1{40}$) and $19-9.9\,\varepsilon$ ($\varepsilon\le\tfrac1{200}$), come from bounds that look at a single beat and carry no logarithm; the numerics there show that the refined one-beat bound approaches $19-10\,\varepsilon$ as $c\to1$, so one beat cannot reach a logarithmic term (`NUM`). This section follows about $\log_2\tfrac1\varepsilon$ beats, obtains the logarithmic term and shows that its coefficient is again $24$.

**Result (manual derivation; the numerical constants in it are evaluated in rational arithmetic).** There are two statements. The first has an explicit range: let $0<\varepsilon\le2^{-12}$; then

$$
r_{\mathrm{best}}(1-\varepsilon)\ \le\ 19-\tfrac{96}5\,\varepsilon\log_2\frac1\varepsilon+138\,\varepsilon ;
$$

for $\varepsilon\le2^{-16}$ the constant $138$ can be replaced by $132$. Together with Section 1, for $0<\varepsilon\le2^{-12}$,

$$
19-24\,\varepsilon L-53\,\varepsilon\ \le\ r_{\mathrm{best}}(1-\varepsilon)\ \le\ 19-\tfrac{96}5\,\varepsilon L+138\,\varepsilon .
$$

For example, at $\varepsilon=2^{-12}$ one has $18.91674\le r_{\mathrm{best}}(1-\varepsilon)\le18.97745$, while $19-9.9\,\varepsilon$ is $18.99759$. On $\varepsilon\le2^{-12}$ this upper bound is always smaller than $19-9.9\,\varepsilon$, because $\tfrac{96}5L-138\ge92.4$ when $L\ge12$. The second statement gives the coefficient of the logarithmic term, without an explicit range: there is an $\varepsilon_0>0$ such that for $0<\varepsilon<\varepsilon_0$

$$
r_{\mathrm{best}}(1-\varepsilon)\ \le\ 19-24\,\varepsilon\log_2\frac1\varepsilon+174\,\varepsilon .
$$

Together with Section 1,

$$
r_{\mathrm{best}}(1-\varepsilon)=19-24\,\varepsilon\log_2\frac1\varepsilon+O(\varepsilon),\qquad \lim_{\varepsilon\to0^+}\frac{19-r_{\mathrm{best}}(1-\varepsilon)}{\varepsilon\log_2\frac1\varepsilon}=24 .
$$

The $\varepsilon_0$ of the second statement (at most $2^{-12}$) has not been made explicit, and the value the argument gives is extremely small; the upper bound with an explicit range remains the first statement. The two proofs follow in this order.

**Notation and normalization.** We keep $\Lambda,v,\Pi_\alpha,\gamma_\alpha,U,T_1$ of Section 8 of J.5.13, the slot quantities $d_i,\pi_i$ and $\Sigma_2=\sum_{j\in2}d_j^2$. The ratio of the weights, $U$ and $T_1$ do not change when the state is multiplied by a scalar, so in this section the state is normalized by its largest eigenvalue: $\Lambda=1$, $0\le\rho\le I$, hence $T_1=\operatorname{Tr}A\le4$, $U=\operatorname{Tr}D$, $d_i=\rho_{ii}\le1$. One beat in co-moving coordinates reads

$$
\rho'=\hat\rho^{\,2},\qquad \hat\rho=\frac{D_\eta(\rho)}{\ell},\qquad D_\eta(\rho)=c\rho+\varepsilon\operatorname{diag}\rho,\qquad \ell=\lambda_{\max}\bigl(D_\eta(\rho)\bigr),
$$

and after the beat $\Lambda'=1$ again. One has $c\le\ell\le1$: $\ell\ge\langle v,D_\eta(\rho)v\rangle=c+\varepsilon\sum_i\pi_id_i\ge c$, and $\rho\le I$, $\operatorname{diag}\rho\le I$. Write further

$$
\mathfrak q=T_1-3,\qquad \mathfrak m_\alpha=\operatorname{Tr}\bigl(\Pi_\alpha(\rho-\rho^2)\bigr)\ \ (\alpha=1,2),\qquad \mathfrak h(U,\mathfrak q)=2U(1-U)(\mathfrak q-U).
$$

Every slot of the first share has $d_i\ge\mathfrak q$ (the other three are at most $1$), and $\mathfrak q\le1$. The quantity $\mathfrak m_\alpha\ge0$ measures how far share $\alpha$ is from a projection and vanishes when $\rho$ is a projection; $\operatorname{Tr}(\Pi_1\rho^2)=T_1-\mathfrak m_1$ and $\operatorname{Tr}(\Pi_2\rho^2)=U-\mathfrak m_2$. A subscript $n$ denotes the value after beat $n$; $n=0$ is the initial state. Every step below holds for any eight slots split by share, so it does not depend on the gate sequence.

**Step 1: the loss of $U$ in one beat.** Assume $U\le\mathfrak q$.

1. (a) $\sum_i\pi_id_i\ge\mathfrak q(1-U)+\Sigma_2$. On the first share $d_i\ge\mathfrak q$ and $\sum_{i\in1}\pi_i=1-\gamma_2$, so the left side is at least $\mathfrak q+\sum_{j\in2}\pi_j(d_j-\mathfrak q)$. From $\rho\ge vv^{\!\top}$ we get $0\le\pi_j\le d_j$, and $d_j\le U\le\mathfrak q$ makes the coefficient $d_j-\mathfrak q\le0$, so the right side is smallest at $\pi_j=d_j$.
2. (b) Write $\mathfrak p=1-\mathfrak q(1-U)-U^2$, so $0\le\mathfrak p\le1$. If $(1+c)(c-\varepsilon U^2)\ge2c^2U$, then

   $$
   U'\ \le\ \frac{c^2(U-\mathfrak m_2)+(1-c^2)U^2}{(1-\varepsilon\mathfrak p)^2}.
   $$

   Proof. By "the traces of the two shares after one beat" in J.5.13, $U'=\bigl(c^2(U-\mathfrak m_2)+(1-c^2)\Sigma_2\bigr)/\ell^2$, and $\ell\ge c+\varepsilon\sum_i\pi_id_i\ge c+\varepsilon\bigl(\mathfrak q(1-U)+\Sigma_2\bigr)$. After substitution, the derivative of the right side with respect to $\Sigma_2$ has the sign of $(1+c)\bigl(c+\varepsilon\mathfrak q(1-U)-\varepsilon\Sigma_2\bigr)-2c^2(U-\mathfrak m_2)$; since $\Sigma_2\le U^2$, $\mathfrak q(1-U)\ge0$ and $\mathfrak m_2\ge0$, this is at least $(1+c)(c-\varepsilon U^2)-2c^2U\ge0$. So the right side is largest at $\Sigma_2=U^2$, where $c+\varepsilon\bigl(\mathfrak q(1-U)+U^2\bigr)=1-\varepsilon\mathfrak p$.
3. (c) If in addition $\mathfrak h(U,\mathfrak q)\ge\varepsilon U(1-U)$, then

   $$
   U'\ \le\ U-(1-\varepsilon)^2\,\mathfrak m_2-\varepsilon\,\mathfrak h(U,\mathfrak q)+\varepsilon^2U(1-U).
   $$

   Proof. Since $1-U-\mathfrak p=(1-U)(\mathfrak q-U)$, the numerator of (b) minus $U(1-\varepsilon\mathfrak p)^2$ equals $-(1-\varepsilon)^2\mathfrak m_2-\varepsilon\,\mathfrak h+\varepsilon^2U(1-U-\mathfrak p^2)$. Under the stated condition this is not positive, and dividing by $(1-\varepsilon\mathfrak p)^2\le1$ does not increase it.

At $U=\tfrac15$, $\mathfrak q=\tfrac45$ one has $\mathfrak h=\tfrac{24}{125}=0.192$: each beat lowers $U$ by at least about $0.192\,\varepsilon$.

**Step 2: $T_1$ and the impurity of the first share.**

1. (d) $T_1'\ge T_1-\mathfrak m_1-2\varepsilon$. Since $\ell\le1$, $T_1'\ge\operatorname{Tr}\bigl(\Pi_1D_\eta(\rho)^2\bigr)=c^2(T_1-\mathfrak m_1)+(1-c^2)\sum_{i\in1}d_i^2\ge c^2(T_1-\mathfrak m_1)+\tfrac14(1-c^2)T_1^2$. This minus $T_1-\mathfrak m_1-2\varepsilon$ equals $(1-c^2)\bigl(\tfrac14T_1^2-T_1+\mathfrak m_1\bigr)+2\varepsilon\ge-(1-c^2)+2\varepsilon=\varepsilon^2$.
2. (e) $\mathfrak m_1'\le2\,\mathfrak m_1+\tfrac{8\varepsilon}{1-\varepsilon}$. We have $\rho'-\rho'^2=\hat\rho^{\,2}-\hat\rho^{\,4}$, and for $0\le t\le1$, $2(t-t^2)-(t^2-t^4)=t(1-t)^2(2+t)\ge0$, so $\mathfrak m_1'\le2\operatorname{Tr}\bigl(\Pi_1(\hat\rho-\hat\rho^{\,2})\bigr)$. The matrix $\ell(\hat\rho-\rho)=\varepsilon\operatorname{diag}\rho-(\ell-c)\rho$ is a difference of two matrices lying between $0$ and $\varepsilon I$, so its norm is at most $\varepsilon$ and $\lVert\hat\rho-\rho\rVert\le\tfrac\varepsilon{1-\varepsilon}$. For $0\le X,Y\le I$, $(X-X^2)-(Y-Y^2)=\tfrac12\bigl((X-Y)(I-X-Y)+(I-X-Y)(X-Y)\bigr)$ and $\lVert I-X-Y\rVert\le1$, so $\lVert(X-X^2)-(Y-Y^2)\rVert\le\lVert X-Y\rVert$. Finally $\lvert\operatorname{Tr}(\Pi_1Z)\rvert\le4\lVert Z\rVert$.

Write $\mathfrak b=\mathfrak m_{1,0}+\tfrac{8\varepsilon}{1-\varepsilon}$. By (e), $\mathfrak m_{1,n}+\tfrac{8\varepsilon}{1-\varepsilon}\le2^n\mathfrak b$, so $\sum_{j<n}\mathfrak m_{1,j}\le(2^n-1)\,\mathfrak b$; together with (d),

$$
\mathfrak q_n\ \ge\ \mathfrak q_0-(2^n-1)\,\mathfrak b-2\varepsilon n .
$$

The impurity of the first share at most doubles in each beat, so $\mathfrak q$ hardly moves for about $\log_2\tfrac1{\mathfrak b}$ beats; since $\mathfrak b>8\varepsilon$, that is at most about $\log_2\tfrac1\varepsilon$ beats. This is where the logarithm comes from. For example, with $\mathfrak b=16\,\varepsilon$ it takes $L-6$ beats to double up to $\tfrac14$.

**Step 3: the initial impurity.** (f) For $0\le\rho\le I$ with $\lambda_{\max}(D)<1$,

$$
\mathfrak m_1\ \le\ (4-\operatorname{Tr}\rho)+\frac{1+\lambda_{\max}(D)}{1-\lambda_{\max}(D)}\,\mathfrak m_2 .
$$

Proof. Write $\Omega=(I-D)^{-1/2}B^{\!\top}B\,(I-D)^{-1/2}$. The second diagonal block of $\rho-\rho^2\ge0$ gives $B^{\!\top}B\le D-D^2$, so $0\le\Omega\le D$; with $\Upsilon=D-\Omega\ge0$ we get $\mathfrak m_2=\operatorname{Tr}\bigl((I-D)\Upsilon\bigr)\ge\bigl(1-\lambda_{\max}(D)\bigr)\operatorname{Tr}\Upsilon$. The Schur complement of $I-\rho\ge0$ gives $I-A\ge B(I-D)^{-1}B^{\!\top}\ge0$, so $\operatorname{Tr}(I-A)^2\ge\operatorname{Tr}\bigl(B(I-D)^{-1}B^{\!\top}\bigr)^2=\operatorname{Tr}\Omega^2$. Now $\operatorname{Tr}(A-A^2)=(4-T_1)-\operatorname{Tr}(I-A)^2$, $4-T_1=(4-\operatorname{Tr}\rho)+U$ and $\operatorname{Tr}(B^{\!\top}B)=\operatorname{Tr}\bigl((I-D)\Omega\bigr)$, hence

$$
\mathfrak m_1-(4-\operatorname{Tr}\rho)\ \le\ U-\operatorname{Tr}\Omega^2-\operatorname{Tr}\bigl((I-D)\Omega\bigr)=\operatorname{Tr}\Upsilon+\operatorname{Tr}(D\Upsilon)-\operatorname{Tr}\Upsilon^2\ \le\ \bigl(1+\lambda_{\max}(D)\bigr)\operatorname{Tr}\Upsilon .
$$

**Step 4: the threshold.** (g) Write $\mathfrak t=\tfrac{4\varepsilon}{25(2-\varepsilon)}$ and $\underline U_c=\tfrac15-\mathfrak t$. Then $U_c(c)>\underline U_c$: $\varsigma(\tfrac15-\mathfrak t)=\tfrac15+\tfrac54\mathfrak t^2>\tfrac15$, so $\omega_c(\underline U_c)>\tfrac25c+\tfrac1{25}\varepsilon-(1+c)\bigl(\tfrac15-\mathfrak t\bigr)=-\tfrac4{25}\varepsilon+(2-\varepsilon)\,\mathfrak t=0$, and $\omega_c$ is decreasing. By Theorem U, as soon as $U_n<\underline U_c$ at some beat, the first share wins along every later gate sequence.

**Step 5: the balance.** Let $0<\varepsilon\le\bar\varepsilon=2^{-12}$ and write

$$
\mathfrak r=\tfrac{96}5\,\varepsilon L-138\,\varepsilon .
$$

Since $L\ge12$, $\mathfrak r>0$; since $\varepsilon L$ is increasing on $(0,2^{-12}]$, $\mathfrak r\le\bar{\mathfrak r}=\tfrac{96}5\cdot12\cdot2^{-12}=0.05625$. Take an initial state whose ratio of the weights is $r_0>19-\mathfrak r$ and any gate sequence; we show that the first share wins, which gives $r_{\mathrm{best}}(1-\varepsilon)\le19-\mathfrak r$. We may assume $U_0\ge U_c(c)$, since otherwise Theorem U already gives the conclusion. The decimals below are worst-case values at $\bar\varepsilon$ and $\bar{\mathfrak r}$, computed in rational arithmetic and rounded in the safe direction.

*Initial state.* $T_{1,0}=r_0U_0\le4$, so $U_0<4/(19-\mathfrak r)\le\overline U=0.211152$ and $\nu_0=\tfrac{1+U_0}{1-U_0}\le1.535341$; also $\mathfrak q_0=r_0U_0-3>\mathfrak q_*$, where $\mathfrak q_*=(19-\mathfrak r)\,\underline U_c-3\ge0.788379$. Write $\mathfrak s=4-\operatorname{Tr}\rho_0$, which can have either sign. Then $4-\mathfrak s=T_{1,0}+U_0>(20-\mathfrak r)U_0$, and $4-20\,\underline U_c=20\,\mathfrak t$, so

$$
U_0-\underline U_c\ <\ \frac{\mathfrak r\,\underline U_c+20\,\mathfrak t-\mathfrak s}{20-\mathfrak r}.
$$

By (f) and $\lambda_{\max}(D_0)\le U_0$, $\mathfrak m_{1,0}\le\mathfrak s+\nu_0\,\mathfrak m_{2,0}\le\mathfrak z$ with $\mathfrak z=\mathfrak s_++\nu_0\,\mathfrak m_{2,0}$. Moreover

$$
-\frac{\mathfrak s}{20-\mathfrak r}-(1-\varepsilon)^2\,\mathfrak m_{2,0}\ \le\ -\frac{\mathfrak z}{20-\mathfrak r} :
$$

if $\mathfrak s\ge0$ then $\mathfrak z-\mathfrak s=\nu_0\,\mathfrak m_{2,0}$; if $\mathfrak s<0$ then $\mathfrak m_{1,0}\ge0$ gives $\lvert\mathfrak s\rvert\le\nu_0\,\mathfrak m_{2,0}$ and $\mathfrak z-\mathfrak s\le2\nu_0\,\mathfrak m_{2,0}$; either way it suffices that $2\nu_0/(20-\mathfrak r)\le0.154\le(1-\varepsilon)^2$. Here $\mathfrak z$ is an upper bound for the initial impurity of the first share, and the same quantity pushes $U_0$ down; the argument below compares these two effects.

*The region.* Write $\mathfrak q_{\min}=0.534961$. On $\underline U_c\le U\le\overline U$, $\mathfrak q_{\min}\le\mathfrak q\le1$: $U\le\mathfrak q$; the condition of (b) holds; $\mathfrak h\ge0.107>\tfrac14\varepsilon\ge\varepsilon U(1-U)$; $\mathfrak h$ is linear in $\mathfrak q$ with slope $2U(1-U)$ and increasing in $U$, because $\partial_U\mathfrak h=2\bigl((1-2U)(\mathfrak q-U)-U(1-U)\bigr)$ is increasing in $\mathfrak q$, decreasing in $U$, and equals $0.0409\ldots>0$ at $(\overline U,\mathfrak q_{\min})$. So in this region (c) applies, and $U'\le U-\varepsilon\,\mathfrak h+\tfrac14\varepsilon^2<U$.

*Main case: $\mathfrak b\le\tfrac18$.* Take $\mathfrak N=\lfloor\log_2\tfrac1{4\mathfrak b}\rfloor$. Then $2^{\mathfrak N}\mathfrak b\le\tfrac14$, $\mathfrak N\ge-\log_2\mathfrak b-3$, and $1\le\mathfrak N\le L-5$ (because $\mathfrak b>8\varepsilon$). Assume $U_n\ge U_c(c)$ for all $n<\mathfrak N$; otherwise the first share has already won by Theorem U. For $n\le\mathfrak N$, Step 2 gives $\mathfrak q_n\ge\mathfrak q_*-\tfrac14-2\varepsilon(L-5)\ge\mathfrak q_{\min}$ (the function $\varepsilon(L-5)$ is increasing on $(0,2^{-12}]$); by induction on $n$, $(U_n,\mathfrak q_n)$ lies in the region above and $U_{n+1}\le U_n$. Summing (c) over $n<\mathfrak N$ and keeping only the $\mathfrak m_2$ term of $n=0$:

$$
U_{\mathfrak N}\ \le\ U_0-(1-\varepsilon)^2\,\mathfrak m_{2,0}-\varepsilon\sum_{n<\mathfrak N}\mathfrak h(U_n,\mathfrak q_n)+\tfrac14\varepsilon^2\,\mathfrak N .
$$

Write $\mathfrak h_*=\mathfrak h(\underline U_c,\mathfrak q_*)$. Since $\mathfrak h(U_n,\mathfrak q_n)\ge\mathfrak h(\underline U_c,\mathfrak q_n)\ge\mathfrak h_*-\tfrac8{25}\bigl((2^n-1)\,\mathfrak b+2\varepsilon n\bigr)$, we get $\sum_{n<\mathfrak N}\mathfrak h(U_n,\mathfrak q_n)\ge\mathfrak N\,\mathfrak h_*-\tfrac8{25}\bigl(\tfrac14+\varepsilon\,\mathfrak N^2\bigr)$. Using also $-\mathfrak N\le\log_2\mathfrak b+3$, $\mathfrak b\le\mathfrak z+\tfrac{8\varepsilon}{1-\varepsilon}$ and the two inequalities for the initial state:

$$
U_{\mathfrak N}-\underline U_c\ <\ \frac{\mathfrak r\,\underline U_c+20\,\mathfrak t-\mathfrak z}{20-\mathfrak r}+\varepsilon\,\mathfrak h_*\Bigl(\log_2\bigl(\mathfrak z+\tfrac{8\varepsilon}{1-\varepsilon}\bigr)+3\Bigr)+\tfrac2{25}\varepsilon+\varepsilon^2\,\mathfrak N\bigl(\tfrac8{25}\mathfrak N+\tfrac14\bigr).
$$

The right side is decreasing in $\mathfrak z\ge0$: its derivative is at most $-\tfrac1{20}+\tfrac{\mathfrak h_*}{8\ln2}<-\tfrac1{20}+0.035$. A larger initial impurity removes more beats from the logarithm, but it lowers $U_0$ by more. So we may put $\mathfrak z=0$ and obtain $U_{\mathfrak N}-\underline U_c<\Psi_\varepsilon$,

$$
\Psi_\varepsilon=\frac{\mathfrak r\,\underline U_c+20\,\mathfrak t}{20-\mathfrak r}+\varepsilon\,\mathfrak h_*\Bigl(6+\log_2\tfrac1{1-\varepsilon}-L\Bigr)+\tfrac2{25}\varepsilon+\varepsilon^2\,\mathfrak N\bigl(\tfrac8{25}\mathfrak N+\tfrac14\bigr).
$$

*$\Psi_\varepsilon<0$.* Expanding, $\mathfrak h_*=\tfrac{24}{125}-\tfrac{162}{25}\mathfrak t-\tfrac8{125}\mathfrak r+\tfrac{14}{25}\mathfrak t\,\mathfrak r+\mathfrak t^2\bigl(\tfrac{102}5-\tfrac45\mathfrak r\bigr)+\mathfrak t^3(36-2\,\mathfrak r)$, so $\tfrac{24}{125}-6.5\,\mathfrak t-0.064\,\mathfrak r\le\mathfrak h_*<\tfrac{24}{125}$. Use $\underline U_c<\tfrac15$, $\tfrac1{5(20-\mathfrak r)}=\tfrac1{100}+\tfrac{\mathfrak r}{100(20-\mathfrak r)}$, $\mathfrak r\le\tfrac{96}5\varepsilon L$, $\log_2\tfrac1{1-\varepsilon}\le\tfrac{\varepsilon}{(1-\varepsilon)\ln2}$ and $\mathfrak N\le L$. The two terms containing $L$, namely $\tfrac1{100}\cdot\tfrac{96}5L$ and $-\tfrac{24}{125}L$, cancel exactly, and what remains is

$$
\frac{\Psi_\varepsilon}{\varepsilon}\ \le\ -\frac{138}{100}+\mathfrak a_0+\mathfrak a_1\,\varepsilon L+\mathfrak a_2\,\varepsilon L^2 ,
$$

$$
\mathfrak a_0=\frac{16}{5(2-\bar\varepsilon)(20-\bar{\mathfrak r})}+\tfrac{24}{125}\Bigl(6+\frac{\bar\varepsilon}{(1-\bar\varepsilon)\ln2}\Bigr)+\tfrac2{25},\qquad
\mathfrak a_1=\frac{26}{25(2-\bar\varepsilon)}+\tfrac14,\qquad
\mathfrak a_2=\frac{(96/5)^2}{100(20-\bar{\mathfrak r})}+\tfrac8{125}\cdot\tfrac{96}5+\tfrac8{25}.
$$

With the lower bound $0.6931$ for $\ln2$, $\mathfrak a_0\le1.312304$, $\mathfrak a_1\le0.770064$ and $\mathfrak a_2\le1.733640$. The functions $\varepsilon L$ and $\varepsilon L^2$ are increasing on $(0,2^{-12}]$ and equal $\tfrac{12}{4096}$ and $\tfrac{144}{4096}$ at $\bar\varepsilon$. So the right side is at most $-1.38+1.375509<0$, hence $U_{\mathfrak N}<\underline U_c<U_c(c)$ and the first share wins.

*The remaining case: $\mathfrak b>\tfrac18$.* Now $\mathfrak z\ge\mathfrak m_{1,0}>\tfrac18-\tfrac{8\varepsilon}{1-\varepsilon}\ge0.123046$. The point $(U_0,\mathfrak q_0)$ lies in the region above, and (c) gives $U_1\le U_0-(1-\varepsilon)^2\,\mathfrak m_{2,0}+\tfrac14\varepsilon^2$; together with the two inequalities for the initial state,

$$
U_1-\underline U_c\ <\ \frac{\mathfrak r\,\underline U_c+20\,\mathfrak t-\mathfrak z}{20-\mathfrak r}+\tfrac14\varepsilon^2\ <\ 0 ,
$$

because $\tfrac15\bar{\mathfrak r}+\tfrac{16\bar\varepsilon}{5(2-\bar\varepsilon)}+5\bar\varepsilon^2\le0.011641<0.123046$. After one beat the first share already satisfies the condition of Theorem U.

*$\varepsilon\le2^{-16}$.* Replace $\bar\varepsilon$ by $2^{-16}$ and $138$ by $132$; all the conditions above still hold, and the same three constants give a sum of at most $1.319265<1.32$.

**The limit of this route (interpretation).** The ratio of the weights has sensitivity $100$ to $U$: the condition $r_0>19-\mathfrak r$ only pushes $U_0$ below about $\tfrac15+\tfrac{\mathfrak r}{100}$. A loss of $0.192\,\varepsilon$ per beat over about $L$ beats adds up to $\tfrac{96}5\,\varepsilon L$. Equality in (a) and (c) is attained to first order: when the components of the top eigenvector in the two shares both lie along vectors of the vertex frame of the current beat and the other three directions of the first share have eigenvalues close to the top eigenvalue (short of it by a relative amount much larger than $\varepsilon$), one beat gives $(U'-U)/\varepsilon=-0.192$ (`NUM`). So the route "loss per beat times number of beats" cannot give a coefficient larger than $\tfrac{96}5$. The family of Section 3 loses $0.3\,\varepsilon\times\sin2\phi_*=0.24\,\varepsilon$ per beat: there the component of the top eigenvector in the second share lies along $e_1$, a vector of the axis frame, and its component in the first share lies along $\mathbf 1$, whose squared inner products with the four vectors of the axis frame are all $\tfrac14$. The former kind of state loses less per beat but does not survive the stage after the filling has disappeared (`NUM`: its second share loses under every gate sequence tried). The proof below turns this into an argument: if the second share is not to lose, the state is forced into the latter shape.

**Proof of the coefficient $24$.** The idea: if the second share is not to lose, some beat forces the shape of the family of Section 3 (the component of the top eigenvector in the second share lies along a vector of some vertex frame, and its component in the first share, once normalized, has all components $\pm\tfrac12$ in that frame), and that shape loses at least about $0.24\,\varepsilon$ per beat in each of the three vertex frames. First, since $U$ cannot drop much, the deficits add up to little; a beat with small deficit then fixes the shape; and since the blocks barely move, that shape carries over to every beat with the filling present. Below, $C$ denotes an absolute constant that may differ from place to place, and $C_\star$ is a fixed one among them; $\lVert\cdot\rVert$ is the operator norm; the diagonal entries $d_i$, $\pi_i$ are taken in the eight slots of the current beat, and $v$ may be any unit top eigenvector.

Write $\mathfrak w=U\sum_i\pi_id_i-\Sigma_2$, $\mathfrak w_+=\max(\mathfrak w,0)$ and $\mathfrak w_-=\max(-\mathfrak w,0)$.

1. (h) One beat: $U'\le U-c^2\,\mathfrak m_2-2c\varepsilon\,\mathfrak w_++\tfrac{2\varepsilon}c\,\mathfrak w_-+\tfrac{\varepsilon^2}{c^2}\Sigma_2$. Proof. Write $\mathfrak o=\sum_i\pi_id_i\in[0,1]$. $U'$ is at most $c^2(U-\mathfrak m_2)+(1-c^2)\Sigma_2$ divided by $(c+\varepsilon\mathfrak o)^2$, and the numerator minus $U(c+\varepsilon\mathfrak o)^2$ equals $-c^2\mathfrak m_2-2c\varepsilon\,\mathfrak w+\varepsilon^2(\Sigma_2-U\mathfrak o^2)$ (using $1-c^2=2c\varepsilon+\varepsilon^2$). Split it into the part $-c^2\mathfrak m_2-2c\varepsilon\,\mathfrak w_+$, which is at most zero, and a part that is at most $2c\varepsilon\,\mathfrak w_-+\varepsilon^2\Sigma_2$; since $(c+\varepsilon\mathfrak o)^2\in[c^2,1]$, dividing the former by it does not increase it, and the latter is multiplied by at most $c^{-2}$.
2. (i) Three deficits. Write $\mathfrak S=\sum_{i\in1}(\hat v_1)_i^4\ge\tfrac14$ (where $\hat v_1$ is $\Pi_1v$ normalized),

   $$
   \mathfrak R_1=U\gamma_1^2\bigl(\mathfrak S-\tfrac14\bigr),\qquad \mathfrak R_3=(1-U)\bigl(U^2-\Sigma_2\bigr),\qquad \mathfrak d=\mathfrak R_1+\tfrac12U(U-\gamma_2)^2+\mathfrak R_3 .
   $$

   All three terms are nonnegative. If $U\le\tfrac14$, then $\mathfrak w\ge\mathfrak d-\tfrac12\bigl(U-\tfrac15\bigr)_+$. Proof. $d_i\ge\pi_i$ gives $\sum_i\pi_id_i\ge\gamma_1^2\mathfrak S+\sum_{j\in2}\pi_j^2$. Write $\mathfrak F(x)=U\bigl(\tfrac14(1-\sum_jx_j)^2+\sum_jx_j^2\bigr)$ (with $x$ on the four slots of the second share); expanding directly gives the identity

   $$
   U\Bigl(\gamma_1^2\mathfrak S+\sum_{j\in2}\pi_j^2\Bigr)-\Sigma_2=\tfrac14U(1-U)(1-5U)+\mathfrak R_1+\bigl(\mathfrak F(\pi)-\mathfrak F(d)\bigr)+\mathfrak R_3 .
   $$

   $\mathfrak F$ is a convex quadratic: its quadratic part is $U\bigl(\tfrac14(\sum_j(\pi_j-d_j))^2+\sum_j(\pi_j-d_j)^2\bigr)\ge\tfrac12U(U-\gamma_2)^2$; the coefficients of its linear part satisfy $\partial_{x_j}\mathfrak F(d)=U\bigl(2d_j-\tfrac12(1-U)\bigr)\le\tfrac12U(5U-1)$, and $\pi_j-d_j\le0$, so $\mathfrak F(\pi)-\mathfrak F(d)\ge\tfrac12U(U-\gamma_2)^2-\tfrac12U(5U-1)_+(U-\gamma_2)$. For $U\le\tfrac14$, $\tfrac14U(1-U)(1-5U)\ge-\tfrac{15}{64}\bigl(U-\tfrac15\bigr)_+$ and $\tfrac12U(5U-1)_+(U-\gamma_2)\le\tfrac{10}{64}\bigl(U-\tfrac15\bigr)_+$.
3. (j) The blocks barely move. $\lVert\rho'-\rho^2\rVert\le4\varepsilon$: the norm of $D_\eta(\rho)-\rho=\varepsilon(\operatorname{diag}\rho-\rho)$ is at most $\varepsilon$, so $\lVert D_\eta(\rho)^2-\rho^2\rVert\le2\varepsilon$, and $\lVert\rho'-D_\eta(\rho)^2\rVert=1-\ell^2\le2\varepsilon$. The three blocks of $\rho^2$ are $A$, $B$, $D$ minus the corresponding blocks of $\rho-\rho^2$; the diagonal blocks of $\rho-\rho^2\ge0$ have norms at most $\mathfrak m_1$, $\mathfrak m_2$, and its off-diagonal block has norm at most $\sqrt{\mathfrak m_1\mathfrak m_2}$. Hence $\lVert D'-D\rVert\le\mathfrak m_2+4\varepsilon$ and $\lVert B'-B\rVert\le\sqrt{\mathfrak m_1\mathfrak m_2}+4\varepsilon$.
4. (k) The shape at a beat with small deficit. Let $0.19\le U\le\tfrac14$ and $\mathfrak d\le\chi\le10^{-4}$. Then the vertex frame of the current beat contains a vector $\mathbf b$, and there is a vector $\mathbf a$ all of whose components in this frame are $\pm\tfrac12$, such that

   $$
   \bigl\lVert D-U\,\mathbf b\mathbf b^{\!\top}\bigr\rVert\le C\sqrt\chi,\qquad \bigl\lVert B-\sqrt{U(1-U)}\,\mathbf a\mathbf b^{\!\top}\bigr\rVert\le C\chi^{1/4}.
   $$

   Proof. Let $j_\star$ be the slot of the second share with the largest $d_j$, let $\mathbf b$ be the frame vector of this slot, and $\mathfrak l=U-d_{j_\star}$. $\mathfrak R_3=2(1-U)\sum_{j<k}d_jd_k\ge2(1-U)\tfrac U4\,\mathfrak l$, so $\mathfrak l\le C\chi$; $\lvert D_{j_\star j}\rvert\le\sqrt{d_{j_\star}d_j}$, hence $\lVert D-U\mathbf b\mathbf b^{\!\top}\rVert\le2\,\mathfrak l+\sqrt{U\mathfrak l}$. $\tfrac12U(U-\gamma_2)^2\le\chi$ gives $0\le U-\gamma_2\le C\sqrt\chi$. Write $B=\mathbf u\,\mathbf b^{\!\top}+B_\perp$ with $\mathbf u=B\mathbf b$ and $B_\perp\mathbf b=0$; from $B^{\!\top}B\le D-D^2$, $\lVert B_\perp\rVert^2\le\mathfrak l$ and $\lVert\mathbf u\rVert^2\le d_{j_\star}(1-d_{j_\star})\le U(1-U)$. The second-share component of the eigenvalue equation $\rho v=v$ is $B^{\!\top}\Pi_1v=(I-D)\Pi_2v$; taking the inner product with $\mathbf b$, choosing the sign of $v$ so that $v_{j_\star}\ge0$, and using $v_{j_\star}^2\ge\gamma_2-\mathfrak l$ and $\lvert v_j\rvert\le\sqrt{d_j}$, we get $\sqrt{\gamma_1}\,\langle\mathbf u,\hat v_1\rangle\ge(1-U)\sqrt{\gamma_2-\mathfrak l}-\sqrt U\,\mathfrak l$. Dividing by $\sqrt{\gamma_1}$ and using $\gamma_2\ge U-C\sqrt\chi$ and $\gamma_1\le1-U+C\sqrt\chi$ gives $\langle\mathbf u,\hat v_1\rangle\ge\sqrt{U(1-U)}\,(1-C\sqrt\chi)$, and with $\lVert\mathbf u\rVert\le\sqrt{U(1-U)}$ this gives $\lVert\mathbf u-\sqrt{U(1-U)}\,\hat v_1\rVert^2\le C\sqrt\chi$, that is, $\lVert\mathbf u-\sqrt{U(1-U)}\,\hat v_1\rVert\le C\chi^{1/4}$; this is where the exponent $\tfrac14$ comes from: the error of the inner product is already of order $\sqrt\chi$, and passing to a distance takes one more square root. Finally $\mathfrak S-\tfrac14=\sum_{i\in1}\bigl((\hat v_1)_i^2-\tfrac14\bigr)^2\le C\chi$, so the vector $\mathbf a$ obtained by replacing each component of $\hat v_1$ by $\pm\tfrac12$ with the same sign satisfies $\lVert\hat v_1-\mathbf a\rVert\le C\sqrt\chi$.
5. (l) The first share. Let $\lVert D-\tfrac15\mathbf b\mathbf b^{\!\top}\rVert\le\mathfrak e_D\le\tfrac1{20}$ and $\lVert B-\tfrac25\mathbf a\mathbf b^{\!\top}\rVert\le\mathfrak e_B\le1$, with $\mathbf a$, $\mathbf b$ unit vectors. Then $\bigl\lVert I-A-\tfrac15\mathbf a\mathbf a^{\!\top}\bigr\rVert\le\bigl(\tfrac{19}5-T_1\bigr)_++C(\mathfrak e_B+\mathfrak e_D)$. Proof. $\tfrac25\mathbf a\mathbf b^{\!\top}\bigl(I-\tfrac15\mathbf b\mathbf b^{\!\top}\bigr)^{-1}\tfrac25\mathbf b\mathbf a^{\!\top}=\tfrac15\mathbf a\mathbf a^{\!\top}$, so $\lVert B(I-D)^{-1}B^{\!\top}-\tfrac15\mathbf a\mathbf a^{\!\top}\rVert\le C(\mathfrak e_B+\mathfrak e_D)$; the Schur complement $I-A\ge B(I-D)^{-1}B^{\!\top}$ gives $I-A-\tfrac15\mathbf a\mathbf a^{\!\top}\ge-C(\mathfrak e_B+\mathfrak e_D)I$, and its trace is $\tfrac{19}5-T_1$. A symmetric $4\times4$ matrix whose eigenvalues are all at least $-C(\mathfrak e_B+\mathfrak e_D)$ has largest eigenvalue at most its trace plus $3C(\mathfrak e_B+\mathfrak e_D)$, so its norm is at most $(\tfrac{19}5-T_1)_++C(\mathfrak e_B+\mathfrak e_D)$.
6. (m) The quantity $\mathfrak w$ of this shape in every frame. Let $\lvert U-\tfrac15\rvert\le\mathfrak u\le\tfrac1{20}$, $\lVert I-A-\tfrac15\mathbf a\mathbf a^{\!\top}\rVert\le\mathfrak e_X\le\tfrac12$ and $\lVert D-\tfrac15\mathbf b\mathbf b^{\!\top}\rVert\le\mathfrak e_D\le\tfrac1{20}$, where $\mathbf b$ is a vector of some vertex frame $\mathcal F$ and all components of $\mathbf a$ in $\mathcal F$ are $\pm\tfrac12$. Then whichever of the three vertex frames the current beat uses and whichever top eigenvector $v$ is taken,

   $$
   \mathfrak w\ \ge\ \tfrac3{25}-\tfrac14\mathfrak e_X-C(\mathfrak u+\mathfrak e_D).
   $$

   Proof. $\sum_i\pi_id_i\ge\gamma_1\min_{i\in1}d_i+\sum_{j\in2}\pi_jd_j$, on the first share $d_i\ge1-\tfrac15\langle \mathbf f_i,\mathbf a\rangle^2-\mathfrak e_X$ (the $\mathbf f_i$ being the vectors of the frame of the current beat), $\gamma_2\le U$, and in each situation below the right-hand side decreases in $\gamma_2$. The three vertex frames are pairwise mutually unbiased, and a vector all of whose components in one frame are $\pm\tfrac12$ is a vector of one of the other two frames or its negative. So only three situations occur. The current beat uses $\mathcal F$: $\langle \mathbf f_i,\mathbf a\rangle^2=\tfrac14$ and $d_i\ge\tfrac{19}{20}-\mathfrak e_X$; the diagonal entries of the second share concentrate on the slot of $\mathbf b$, and $\pi_j\le d_j$ makes the part of $v$ on the second share concentrate on that slot too, $\sum_{j\in2}\pi_jd_j\ge\tfrac15\gamma_2-C\mathfrak e_D$, $\Sigma_2\le U^2$; the main term is $\tfrac{19}{20}U-\tfrac74U^2$. The current beat uses the frame that has $\pm\mathbf a$ as a vector: $d_i\ge\tfrac45-\mathfrak e_X$, and the four diagonal entries of the second share all lie in $\tfrac1{20}\pm\mathfrak e_D$, $\Sigma_2\le4\bigl(\tfrac1{20}+\mathfrak e_D\bigr)^2$; the main term is $\tfrac45U-\tfrac34U^2-\tfrac1{100}$. The current beat uses the third frame: $d_i\ge\tfrac{19}{20}-\mathfrak e_X$, the second share as before; the main term is $\tfrac{19}{20}U-\tfrac9{10}U^2-\tfrac1{100}$. At $U=\tfrac15$ the three main terms are $\tfrac3{25}$, $\tfrac3{25}$, $\tfrac{18}{125}$; the coefficient of $\mathfrak e_X$ is $U\gamma_1\le\tfrac14$.

*The balance.* Let $0<\mathfrak r\le24\,\varepsilon L$, and suppose there are an initial state whose ratio of the weights is $r_0>19-\mathfrak r$ and a gate sequence along which the first share does not win. By Theorem U and (g), $U_n\ge U_c(c)>\underline U_c$ for every $n$. We show that $\mathfrak r>24\,\varepsilon L-174\,\varepsilon$ once $\varepsilon$ is small enough. The inequalities for the initial state in "Step 5" remain valid (they only use that $\mathfrak r$ is small).

- *The first beat.* $U_0\le\mathfrak q_0$, and by (a), $\mathfrak w\ge U(1-U)(\mathfrak q-U)\ge0$; (h) gives $U_1\le U_0-c^2\mathfrak m_{2,0}+\tfrac18\varepsilon^2$. Together with the two inequalities for the initial state and $U_1>\underline U_c$, this gives $\mathfrak z<\tfrac15\mathfrak r+20\,\mathfrak t+3\varepsilon^2\le C\varepsilon L$. Hence $\lvert\mathfrak s\rvert$, $\mathfrak m_{1,0}$, $\mathfrak m_{2,0}$, $\mathfrak b$, $\lvert U_0-\tfrac15\rvert$ and $\lvert T_{1,0}-\tfrac{19}5\rvert$ are all at most $C\varepsilon L$.
- *$U$ stays near $\tfrac15$.* Take $0<\mathfrak y\le\tfrac1{10}$ and $H=\lfloor\mathfrak y/\varepsilon\rfloor$. By (h) and (i), whenever $U_n\le\tfrac14$,

  $$
  c^2\,\mathfrak m_{2,n}+2c\varepsilon\,\mathfrak d_n\ \le\ U_n-U_{n+1}+2\varepsilon\bigl(U_n-\tfrac15\bigr)_++\tfrac18\varepsilon^2 .
  $$

  In particular $\bigl(U_{n+1}-\tfrac15\bigr)_+\le(1+2\varepsilon)\bigl(U_n-\tfrac15\bigr)_++\tfrac18\varepsilon^2$, and induction over $n\le H$ gives $\lvert U_n-\tfrac15\rvert\le C\varepsilon L$. Summing the display over $n<H$: $\sum_{n<H}\mathfrak m_{2,n}\le C_\star\varepsilon L$ and $\sum_{n<H}\mathfrak d_n\le C_\star L$.
- *A beat with small deficit.* Take $\chi\le10^{-4}$ and assume $H>C_\star L/\chi$. Then there is an $\hat n<H$ with $\mathfrak d_{\hat n}\le\chi$ (the deficits of $H$ beats add up to at most $C_\star L$ while $H\chi>C_\star L$, so they cannot all exceed $\chi$); (k) provides $\mathbf b$ and $\mathbf a$ in the frame $\mathcal F$ of that beat. By (j), for $0\le n\le H$, $\lVert D_n-D_{\hat n}\rVert\le\sum_{j<H}(\mathfrak m_{2,j}+4\varepsilon)\le C_\star\varepsilon L+4\,\mathfrak y$ and $\lVert B_n-B_{\hat n}\rVert\le\bigl(\sum_{j<H}\mathfrak m_{1,j}\bigr)^{1/2}\bigl(\sum_{j<H}\mathfrak m_{2,j}\bigr)^{1/2}+4\,\mathfrak y\le C\sqrt{\varepsilon L}+4\,\mathfrak y$; here $\sum_{j<H}\mathfrak m_{1,j}\le4+2\,\mathfrak y$ comes from (d). So for $0\le n\le H$,

  $$
  \bigl\lVert D_n-\tfrac15\mathbf b\mathbf b^{\!\top}\bigr\rVert+\bigl\lVert B_n-\tfrac25\mathbf a\mathbf b^{\!\top}\bigr\rVert\ \le\ \Phi,\qquad \Phi=C\bigl(\chi^{1/4}+\mathfrak y+\sqrt{\varepsilon L}\bigr).
  $$

- *The beats with the filling present.* $\mathfrak b\le C\varepsilon L<\tfrac1{10}$; take $\mathfrak N=\lfloor\log_2\tfrac1{5\mathfrak b}\rfloor$ (not the $\mathfrak N$ of Step 5), so that $1\le\mathfrak N<L\le H$ ($\mathfrak b>8\varepsilon$; $H>C_\star L/\chi$, and we may assume $C_\star\ge1$), $2^{\mathfrak N}\mathfrak b\le\tfrac15$ and $\mathfrak N\ge-\log_2\mathfrak b-\log_25-1$. For $n\le\mathfrak N$, Step 2 gives $\tfrac{19}5-T_{1,n}\le2^n\mathfrak b+C\varepsilon L$, (l) gives $\lVert I-A_n-\tfrac15\mathbf a\mathbf a^{\!\top}\rVert\le2^n\mathfrak b+C(\Phi+\varepsilon L)$, and (m) gives

  $$
  \mathfrak w_n\ \ge\ \tfrac3{25}-\tfrac14\,2^n\mathfrak b-C\Phi\qquad(n<\mathfrak N),
  $$

  whichever frame the adversary uses at this beat ($\varepsilon L\le\Phi$). The right-hand side is positive when $\Phi$ is small.
- *Summation.* Sum (h) over $n<\mathfrak N$, keeping only the $\mathfrak m_2$ term of $n=0$ and using $\sum_{n<\mathfrak N}2^n\mathfrak b\le\tfrac15$:

  $$
  U_{\mathfrak N}\ \le\ U_0-c^2\,\mathfrak m_{2,0}-2c\varepsilon\Bigl(\bigl(\tfrac3{25}-C\Phi\bigr)\mathfrak N-\tfrac1{20}\Bigr)+\tfrac18\varepsilon^2L .
  $$

  As in "Step 5": substitute $-\mathfrak N\le\log_2\bigl(\mathfrak z+\tfrac{8\varepsilon}{1-\varepsilon}\bigr)+\log_25+1$ and the two inequalities for the initial state; the right-hand side decreases in $\mathfrak z$ ($-\tfrac1{20}+\tfrac{0.24}{8\ln2}<0$), so take $\mathfrak z=0$; then use $U_{\mathfrak N}>\underline U_c$:

  $$
  \frac{\mathfrak r}{5(20-\mathfrak r)}\ >\ \tfrac6{25}\,\varepsilon L-\Bigl(\tfrac6{25}\bigl(4+\log_25\bigr)+\tfrac1{10}+\tfrac2{25}\Bigr)\varepsilon-C\Phi\,\varepsilon L-C\varepsilon^2L .
  $$

  The number in the bracket is less than $1.698$. Multiplying by $5(20-\mathfrak r)=100-5\,\mathfrak r\ge100-120\,\varepsilon L$: $\mathfrak r>24\,\varepsilon L-169.8\,\varepsilon-C\Phi\,\varepsilon L-C\varepsilon^2L^2$.
- *Parameters.* Take $\mathfrak y=(\varepsilon L)^{1/5}$ and $\chi=2C_\star\mathfrak y^4$. Then $C_\star L/\chi=\mathfrak y/(2\varepsilon)<H$ and $\Phi\le C(\varepsilon L)^{1/5}$, so $C\Phi\,\varepsilon L+C\varepsilon^2L^2\le C\varepsilon\cdot\varepsilon^{1/5}L^{6/5}$, which is less than $4\,\varepsilon$ once $\varepsilon$ is small enough; the requirements used above, "$C\varepsilon L$ small", "$\Phi$ small", "$\chi\le10^{-4}$" and "$\mathfrak y\le\tfrac1{10}$", hold as well. Hence $\mathfrak r>24\,\varepsilon L-174\,\varepsilon$. Taking $\mathfrak r=24\,\varepsilon L-174\,\varepsilon$, which lies in $(0,24\,\varepsilon L]$ for small $\varepsilon$, gives a contradiction; so a share whose ratio of the weights exceeds $19-24\,\varepsilon L+174\,\varepsilon$ wins along every gate sequence. $\varepsilon_0$ is small because $(\varepsilon L)^{1/5}$ has to be smaller than an absolute constant.

## Typical behaviour under random gates

$r_{\mathrm{best}}$ is a constant that must work for every gate sequence: an adversary may pick the worst gate sequence, for instance signed permutation gates throughout, and then a lead of nearly $19$ is needed even as $c\to1$. In the model of J.5 the gates are drawn independently and uniformly from the $64$ at each beat. This section shows that with random gates and a nearly pure initial state the picture is entirely different: the majority share almost always wins. The intuition is this. The worst sequence keeps the same row current, so the pushes of the filling directions all point the same way at every beat; with random gates the three rows take turns, and after averaging over the three rows the drift of the share $\gamma_2$ of the top eigenvector on the second share reduces to a quantity that depends only on $\gamma_2$, which pushes $\gamma_2<\tfrac12$ toward $0$.

**The model (manual derivation, from J.5).** In co-moving coordinates, one beat of an eight-dimensional state with cross-sheet coherence is $\rho\mapsto\Theta(E_a(\rho))$, where $E_a$ dephases in the basis "two sheets × the vertex frame of row $a$" (this is the $\mathbb E_a$ of the proof of item 4 of Result 8 in J.5: the single-sheet $E_a$ on the two diagonal blocks, and multiplication by $c$ on the cross-sheet block): $E_a(\rho)=c\rho+\varepsilon\operatorname{diag}_a\rho$, with $\operatorname{diag}_a\rho$ the diagonal part of $\rho$ in this basis. The current row $a_n$ is a Markov chain on the three rows: it stays with probability $\tfrac12$ and moves to each of the other two with probability $\tfrac14$; the first share is always the initial $A$. With signed permutation gates only, the current row is always the axis row. Write $w^{(a)}_1,\dots,w^{(a)}_4$ for the vertex frame of row $a$, $\pi_j$ for the squares of the coordinates of the top eigenvector $v$ on the eight current slots (the notation of Section 8 of J.5.13, here using all eight slots), $Q_a^{(\alpha)}=\sum_{j\in\alpha}\pi_j^2$ ($\alpha=1,2$ being the two shares) and $Q_a=Q_a^{(1)}+Q_a^{(2)}$.

**Quartic identity averaged over the three rows (manual derivation).** For every vector $x$ in four dimensions,

$$
\frac13\sum_{a}\sum_{i=1}^4\bigl\langle w^{(a)}_i,x\bigr\rangle^4=\frac12\lVert x\rVert^4 .
$$

Proof. The axis frame gives $\sum_ix_i^4$. The two half-integer frames together are the eight half-integer lines $\tfrac12(\pm1,\pm1,\pm1,\pm1)$ (up to sign); averaging over the sixteen sign vectors $s$, the mean of $(\sum_is_ix_i)^4$ is $3\lVert x\rVert^4-2\sum_ix_i^4$, so the sum over the eight lines is $\tfrac12\bigl(3\lVert x\rVert^4-2\sum_ix_i^4\bigr)$. Together this is $\tfrac32\lVert x\rVert^4$. A single row does not satisfy it: at $x=e_1$ the three rows give $1,\tfrac14,\tfrac14$.

**Average drift (manual derivation).** Let $\rho=vv^{\!\top}$ be pure. To first order in $\varepsilon$, the top eigenvector of $E_a(\rho)$ is $v+\tfrac\varepsilon cP_\perp\operatorname{diag}_a(\rho)v$, whose $j$-th coordinate is $v_j\bigl(1+\tfrac\varepsilon c(\pi_j-Q_a)\bigr)$, so after one beat $\gamma_2$ becomes $\gamma_2+\varepsilon f_a(v)+O(\varepsilon^2)$ with

$$
f_a(v)=2\bigl(Q_a^{(2)}-\gamma_2Q_a\bigr).
$$

Applying the quartic identity to $\Pi_\alpha v$ (viewed as a vector in four dimensions) gives $\tfrac13\sum_aQ_a^{(\alpha)}=\tfrac12\gamma_\alpha^2$, so the drift averaged over the three rows depends only on $\gamma_2$:

$$
\bar f(\gamma_2)=\frac13\sum_af_a=\gamma_2(1-\gamma_2)(2\gamma_2-1),\qquad \bar f'\in\bigl[-1,\tfrac12\bigr],\qquad \max_{[0,1]}\lvert\bar f\rvert=\frac{\sqrt3}{18}.
$$

In the slow time $t=\varepsilon n$, the solution $\bar\gamma(t)$ of the averaged equation $\dot\gamma=\bar f(\gamma)$ satisfies $\tfrac{d}{dt}\ln\frac{(1-2\bar\gamma)^2}{\bar\gamma(1-\bar\gamma)}=1$: for $\gamma_2<\tfrac12$, $\bar\gamma$ flows monotonically to $0$, for $\gamma_2>\tfrac12$ to $1$, and $\tfrac12$ is an unstable equilibrium. The $\pi_j$ are measured in the frame of the current row, and the frame changes at every beat, so there is no closed ordinary differential equation on the eight slots; after averaging over the three rows only $\gamma_2$ closes.

**Theorem T (manual derivation; uses two literature results).** Let $0<\varepsilon\le\tfrac1{20}$, let the gates be drawn independently and uniformly at each beat, and let the initial current row be arbitrary. Let the initial state $\rho_0$ (normalized by $\operatorname{Tr}\rho_0=1$) satisfy $\lambda_\perp=1-\Lambda\le2\varepsilon^2$ (pure states do), and let $\gamma_2$ be the share of its top eigenvector on the second share.

- (a) If $\gamma_2\le\tfrac1{10}$, the first share wins along every gate sequence.
- (b) If $\tfrac1{10}<\gamma_2<\tfrac12$, write $s=\tfrac12-\gamma_2$ and $t_*=\ln\dfrac{64\gamma_2(1-\gamma_2)}{9(1-2\gamma_2)^2}\le2\ln\dfrac2{3s}$ (the slow time the averaged equation takes to flow from $\gamma_2$ to $\tfrac1{10}$). If $\varepsilon\le s/\bigl(800(t_*+1)\bigr)$, then

  $$
  \Pr(\text{the first share wins})\ \ge\ 1-2\exp\Bigl(-\frac{s^2}{1720\,\varepsilon(t_*+1)}\Bigr).
  $$

With the two shares swapped: for $\gamma_2>\tfrac12$ the second share wins with the same probability.

**Lemma 1 (one beat, manual derivation).** Let $0<\varepsilon\le\tfrac1{20}$, $\lambda_\perp\le2\varepsilon^2$, and let the current row be arbitrary. Write $t_\varepsilon=(\varepsilon+c\lambda_\perp)/(c(1-\lambda_\perp))$; at $\lambda_\perp=2\varepsilon^2$, $t_\varepsilon/\varepsilon$ increases with $\varepsilon$ and equals $1.15842\ldots$ at $\varepsilon=\tfrac1{20}$, so always $t_\varepsilon\le1.159\,\varepsilon$. Then after one beat:

1. $\lambda_\perp'\le t_\varepsilon^2\le1.342\,\varepsilon^2\le2\varepsilon^2$, and the top eigenvalue is simple;
2. the top eigenvector $v'$ after the beat (with sign chosen so that $\langle v',v\rangle\ge0$) satisfies $\lVert v'-v\rVert\le0.562\,\varepsilon$;
3. $\lvert\gamma_2(v')-\gamma_2(v)-\varepsilon f_a(v)\rvert\le1.49\,\varepsilon^2$.

Proof. Write $\rho=\Lambda vv^{\!\top}+\rho_\perp$ with $\rho_\perp\succeq0$, $\rho_\perp v=0$ and $\operatorname{Tr}\rho_\perp=\lambda_\perp$; $E_a(\rho)=c\Lambda vv^{\!\top}+\mathcal E$ with $\mathcal E=c\rho_\perp+\varepsilon\operatorname{diag}_a\rho$ and $\lVert\mathcal E\rVert\le c\lambda_\perp+\varepsilon$. Write the eigenvalues of $E_a(\rho)$ as $\hat\Lambda=\hat\Lambda_1\ge\hat\Lambda_2\ge\dots$. Item 1: $\hat\Lambda\ge\langle v,E_a(\rho)v\rangle\ge c(1-\lambda_\perp)$; $\operatorname{Tr}E_a(\rho)=1$, so the other eigenvalues add up to at most $\varepsilon+c\lambda_\perp$. After squaring, $\lambda_\perp'=\sum_{i\ge2}\hat\Lambda_i^2/\sum_i\hat\Lambda_i^2\le(\sum_{i\ge2}\hat\Lambda_i)^2/\hat\Lambda^2\le t_\varepsilon^2$. $\hat\Lambda\ge0.945$ and each other eigenvalue is at most $0.055$, so the top eigenvalue is simple. Item 2: write $v'=\iota v+z$ with $z\perp v$ and $\iota=\sqrt{1-\lVert z\rVert^2}\ge0$. Projecting $E_a(\rho)v'=\hat\Lambda v'$ onto $v^\perp$ gives $z=P_\perp\mathcal Ev'/\hat\Lambda$. $\rho_\perp v=0$ gives $P_\perp\mathcal Ev=\varepsilon P_\perp\operatorname{diag}_a(\rho)v$, whose norm is $\varepsilon$ times the standard deviation of the diagonal entries $\rho_{jj}\in[0,1]$ under the weights $\pi_j$, hence at most $\varepsilon/2$. So $\hat\Lambda\lVert z\rVert\le\varepsilon/2+\lVert\mathcal E\rVert\lVert z\rVert$, that is,

$$
\lVert z\rVert\le\zeta_\varepsilon=\frac{\varepsilon/2}{c(1-\lambda_\perp)-c\lambda_\perp-\varepsilon}\le0.5615\,\varepsilon ,\qquad \lVert v'-v\rVert=\sqrt{2-2\iota}\le0.562\,\varepsilon .
$$

Item 3: by $\iota^2=1-\lVert z\rVert^2$,

$$
\gamma_2(v')-\gamma_2(v)=\frac{2\iota^2}{\hat\Lambda}\bigl\langle\Pi_2v,P_\perp\mathcal Ev\bigr\rangle+\frac{2\iota}{\hat\Lambda}\bigl\langle P_\perp\Pi_2v,\mathcal Ez\bigr\rangle+\bigl(\langle z,\Pi_2z\rangle-\gamma_2\lVert z\rVert^2\bigr).
$$

In the first term, $\langle\Pi_2v,P_\perp\operatorname{diag}_a(\rho)v\rangle=\sum_{j\in2}\pi_j\rho_{jj}-\gamma_2\sum_j\pi_j\rho_{jj}$; substituting $\rho_{jj}=\Lambda\pi_j+(\rho_\perp)_{jj}$, it differs from $\Lambda(Q_a^{(2)}-\gamma_2Q_a)$ by a difference of two nonnegative quantities, each at most $\lambda_\perp$. Also $Q_a^{(2)}-\gamma_2Q_a=\gamma_1Q_a^{(2)}-\gamma_2Q_a^{(1)}$ with $Q_a^{(\alpha)}\in[\tfrac14\gamma_\alpha^2,\gamma_\alpha^2]$, so $\lvert Q_a^{(2)}-\gamma_2Q_a\rvert\le\max(\gamma_1\gamma_2^2,\gamma_1^2\gamma_2)\le\tfrac4{27}$; $\hat\Lambda\in[c\Lambda,1]$ gives $\iota^2\Lambda/\hat\Lambda-1\in[-(\zeta_\varepsilon^2+\lambda_\perp),\ \varepsilon/c]$. The second term is at most $(c\lambda_\perp+\varepsilon)\zeta_\varepsilon/\hat\Lambda$ ($\lVert P_\perp\Pi_2v\rVert=\sqrt{\gamma_1\gamma_2}\le\tfrac12$), and the third at most $\zeta_\varepsilon^2$. Altogether

$$
\bigl\lvert\gamma_2(v')-\gamma_2(v)-\varepsilon f_a(v)\bigr\rvert\le\frac8{27}\cdot\frac{\varepsilon^2}c+\frac{2\varepsilon\lambda_\perp}{c(1-\lambda_\perp)}+\zeta_\varepsilon^2+\frac{(c\lambda_\perp+\varepsilon)\zeta_\varepsilon}{c(1-\lambda_\perp)} .
$$

At $\lambda_\perp=2\varepsilon^2$ the right side divided by $\varepsilon^2$ increases with $\varepsilon$ and equals $1.4891\ldots$ at $\varepsilon=\tfrac1{20}$, so it is at most $1.49\,\varepsilon^2$; as $\varepsilon\to0$ it tends to $\tfrac8{27}+\tfrac14+\tfrac12\approx1.046$.

**Lemma 2 (manual derivation).** Write $\tilde f_a=f_a-\bar f(\gamma_2)$. Then $\sum_a\tilde f_a=0$ (the quartic identity),

$$
\lvert\tilde f_a\rvert\le\tfrac12\gamma_2(1-\gamma_2)\max(1+\gamma_2,\,2-\gamma_2)\le\frac1{3\sqrt3}<0.1925,
$$

and for a fixed row, $\tilde f_a$ is $5$-Lipschitz as a function of $v$. Proof. Write $Q_a^{(\alpha)}=\gamma_\alpha^2(\tfrac12+\theta_\alpha)$ with $\theta_\alpha\in[-\tfrac14,\tfrac12]$; then $\tilde f_a=2\gamma_1\gamma_2(\gamma_2\theta_2-\gamma_1\theta_1)$, which gives the first bound. The partial derivatives of $f_a$ with respect to $\pi_j$ are $2\bigl(2\pi_j(1-\gamma_2)-Q_a\bigr)\in[-2,1]$ on the slots of the second share and $-4\gamma_2\pi_j$ on the slots of the first share, all of absolute value at most $2$; $\lVert\Delta\pi\rVert_1\le\lVert\Delta(vv^{\!\top})\rVert_1\le2\lVert\Delta v\rVert$, $\lvert\Delta\gamma_2\rvert\le\lVert\Delta v\rVert$ and $\lvert\bar f'\rvert\le1$, for a total of $4+1=5$.

**Proof of Theorem T.**

- Staying close to pure. By induction with item 1 of Lemma 1, $\lambda_{\perp,n}\le2\varepsilon^2$ along every gate sequence; the top eigenvalue stays simple, $v_n$ is unique up to sign, and $\gamma_2$ and $f_a$ depend only on the squares of the coordinates of $v$.
- Decomposing one beat. Write $\gamma_{2,n}$ for the share after beat $n$, $a_{n+1}$ for the row current at beat $n+1$, and $a_0$ for the initial current row of the theorem. By Lemmas 1 and 2, $\gamma_{2,n+1}=\gamma_{2,n}+\varepsilon\bar f(\gamma_{2,n})+\varepsilon\tilde f_{a_{n+1}}(v_n)+R_n$ with $\lvert R_n\rvert\le1.49\,\varepsilon^2$ and $\lVert v_{n+1}-v_n\rVert\le0.562\,\varepsilon$.
- Poisson equation and martingale. The transition operator $\mathcal KF(a)=\tfrac14F(a)+\tfrac14\sum_bF(b)$ acts on functions on the three rows with zero sum exactly as multiplication by $\tfrac14$, so $\hat f_k=\tfrac43\tilde f_{\cdot}(v_k)$ satisfies $\hat f_k-\mathcal K\hat f_k=\tilde f_{\cdot}(v_k)$. $v_k$ depends only on $a_1,\dots,a_k$, and given the past, $a_{k+1}$ is distributed as $\mathcal K(a_k,\cdot)$, so $\mathcal D_{k+1}=\hat f_k(a_{k+1})-\mathcal K\hat f_k(a_k)$ is a martingale difference, and

  $$
  \sum_{k=0}^{m-1}\tilde f_{a_{k+1}}(v_k)=\mathcal M_m+\tfrac13\tilde f_{a_0}(v_0)-\tfrac13\tilde f_{a_m}(v_{m-1})+\tfrac13\sum_{k=1}^{m-1}\bigl(\tilde f_{a_k}(v_k)-\tilde f_{a_k}(v_{k-1})\bigr),\qquad \mathcal M_m=\sum_{k<m}\mathcal D_{k+1}.
  $$

  The boundary terms are at most $\tfrac23\cdot0.393=0.262$, and the Lipschitz term is at most $\tfrac53\cdot0.562\,\varepsilon$ per beat; the martingale increment lies in the predictable interval $[\min_b\hat f_k(b)-\mathcal K\hat f_k(a_k),\ \max_b\hat f_k(b)-\mathcal K\hat f_k(a_k)]$ of length at most $\tfrac43\cdot2\cdot0.393=1.048$. Here $0.393$ is a loose upper bound for the $\tfrac1{3\sqrt3}$ of Lemma 2; the constants have not been optimized.
- Comparison with the averaged equation. Write $\bar\gamma_n=\bar\gamma(\varepsilon n)$; it satisfies $\bar\gamma_{n+1}=\bar\gamma_n+\varepsilon\bar f(\bar\gamma_n)+\tau_n$, with local Euler error $\lvert\tau_n\rvert\le\tfrac12\varepsilon^2\sup\lvert\bar f\bar f'\rvert\le\tfrac{\sqrt3}{36}\varepsilon^2<0.0482\,\varepsilon^2$. Write $\digamma_n=\gamma_{2,n}-\bar\gamma_n$, $\Delta_n=\varepsilon\tilde f_{a_{n+1}}(v_n)+R_n-\tau_n$, $\Xi_n=\sum_{k<n}\Delta_k$, $\Xi^*=\max_{n\le n_*}\lvert\Xi_n\rvert$ and $Y_n=\digamma_n-\Xi_n$. By the mean value theorem $\digamma_{n+1}=(1+\varepsilon\bar f'_n)\digamma_n+\Delta_n$, where $\bar f'_n\in[-1,\tfrac12]$ is the value of $\bar f'$ somewhere between $\gamma_{2,n}$ and $\bar\gamma_n$; hence $Y_{n+1}=(1+\varepsilon\bar f'_n)Y_n+\varepsilon\bar f'_n\Xi_n$. Using $0<1+\varepsilon\bar f'_n\le1+\tfrac\varepsilon2$ and $\lvert\bar f'_n\rvert\le1$, $\lvert Y_{n+1}\rvert\le(1+\tfrac\varepsilon2)\lvert Y_n\rvert+\varepsilon\Xi^*$ with $Y_0=0$, so (discrete Grönwall inequality) $\lvert \digamma_n\rvert\le\Xi^*\bigl(2e^{\varepsilon n/2}-1\bigr)$.
- Number of beats and the deterministic part. Let $n_*=\lceil t_*/\varepsilon\rceil$. $\bar\gamma$ decreases and $\bar\gamma(t_*)=\tfrac1{10}$, so $\bar\gamma_{n_*}\le\tfrac1{10}$. $e^{t_*}=64(\tfrac14-s^2)/(36s^2)\le\tfrac4{9s^2}$, so $2e^{\varepsilon n_*/2}-1\le\tfrac4{3s}e^{\varepsilon/2}\le\tfrac{1.367}s$ (here $\varepsilon\le\tfrac s{800}$). The deterministic part (boundary terms, remainders, Euler errors and the Lipschitz term) is at most $0.262\,\varepsilon+(1.49+0.0482+\tfrac53\cdot0.562)\varepsilon^2n_*\le14.2\,\varepsilon(t_*+1)$, which by $\varepsilon\le s/(800(t_*+1))$ is at most $0.01775\,s$.
- The random part. By the Azuma–Hoeffding inequality (Hoeffding's lemma for the predictable intervals) and Doob's maximal inequality (Literature result, not formalized in this book: W. Hoeffding, *Probability inequalities for sums of bounded random variables*, J. Amer. Statist. Assoc. 58 (1963), [10.1080/01621459.1963.10500830](https://doi.org/10.1080/01621459.1963.10500830); K. Azuma, *Weighted sums of certain dependent random variables*, Tôhoku Math. J. 19 (1967), [10.2748/tmj/1178243286](https://doi.org/10.2748/tmj/1178243286); R. Durrett, *Probability: Theory and Examples*, 5th ed. (2019), [10.1017/9781108591034](https://doi.org/10.1017/9781108591034), chapter on martingales, section on Doob's inequality), $\Pr\bigl(\max_{m\le n_*}\lvert\mathcal M_m\rvert\ge y\bigr)\le2\exp\bigl(-2y^2/(1.048^2n_*)\bigr)$. Taking $y=0.01825\,s/\varepsilon$ and using $\varepsilon^2n_*\le\varepsilon(t_*+1)$, the exponent is at least $s^2/(1649\,\varepsilon(t_*+1))$, and a fortiori at least the $s^2/(1720\,\varepsilon(t_*+1))$ of the theorem.
- Conclusion. Outside the event above, $\Xi^*\le0.01775\,s+0.01825\,s=0.036\,s$, so $\lvert \digamma_{n_*}\rvert\le0.036\cdot1.367<0.0493$ and $\gamma_{2,n_*}\le0.15$. $\operatorname{Tr}D\le\Lambda\gamma_2+\lambda_\perp$ gives $U\le\gamma_2+\lambda_\perp/(1-\lambda_\perp)$, so $U_{n_*}\le0.15+0.005/0.995<0.156$. On the other hand $\omega_c(0.16)=0.203196\,c-0.119196$, which is positive for $c>0.58661$; by definition $\omega_c(U)>0$ is equivalent to $\vartheta_c(U)<1$ (multiply out $\vartheta_c(U)<1$), which by Theorem U of Section 8 of J.5.13 is in turn equivalent to $U<U_c(c)$, so $U_c(c)>0.16$ (here $c\ge0.95$). By Theorem U the first share then wins along every gate sequence. (a) needs no probability: for $\gamma_2\le\tfrac1{10}$, $U_0\le0.1+0.005/0.995<0.1055<U_c(c)$.

**Corollary T′ (proof sketch).** Fix an initial state whose top eigenvalue is simple and whose top eigenvector has share $\tfrac12-s$ on the second share, below $\tfrac12$. Then the probability that the first share wins tends to $1$ as $c\to1^-$. Sketch: write $\Lambda_2$ for the second largest eigenvalue. Along every gate sequence, $\Lambda_2/\Lambda$ after one beat is at most $(\Lambda_2/\Lambda+\varepsilon/c)^2$ (the top eigenvalue of $E_a(\rho)$ is at least $c\Lambda$, and by Weyl's inequality the second largest is at most $c\Lambda_2+\varepsilon\Lambda$); once it falls below a constant, switch to $\lambda_\perp'\le\bigl((\varepsilon+c\lambda_\perp)/(c(1-\lambda_\perp))\bigr)^2$, valid for every state (the proof of item 1 of Lemma 1 does not use $\lambda_\perp\le2\varepsilon^2$), which converges quadratically to a fixed point below $2\varepsilon^2$, so $\lambda_\perp\le2\varepsilon^2$ within $O(\log\frac1{1-\Lambda_2/\Lambda})+O(\log\log\tfrac1\varepsilon)$ beats. Meanwhile the top eigenvector moves by at most $(\varepsilon/2)/(c(1-\Lambda_2/\Lambda)-\varepsilon)$ per beat, the total displacement tends to zero as $\varepsilon\to0$, and the share stays below $\tfrac12-\tfrac s2$; from this deterministic beat on, with an arbitrary current row, apply Theorem T (with $s$ replaced by $\tfrac s2$), using the Markov property. Explicit constants are not written out.

**The bound is vacuous at numerically reachable parameters.** Theorem T is a qualitative result: the probability tends to $1$ as $c\to1^-$, at an exponential rate, and the width of the transition band scales as $s\gtrsim\sqrt{\varepsilon t_*}$. Its explicit constants are far off: the bound $1-2\exp(\cdot)$ is positive only when $\varepsilon(t_*+1)<s^2/(1720\ln2)$. The table gives the $\varepsilon$ required by the condition of the theorem and by the bound (four significant digits). At the six parameter pairs $c=0.99,\ 0.999$ with $\gamma_2=0.40,\ 0.45,\ 0.48$ (close to the values in the win-rate table below), the condition fails in every case; plugging into the formula anyway, the bound lies between $-1$ and $-0.997$ and says nothing. Numerically, however (`NUM`), in the win-rate table of the next paragraph, at $c=0.99$ the first share wins all $400$ games for both shapes at $\gamma_2=0.40$ and for random shapes at $\gamma_2=0.46$, far better than these constants.

| $\gamma_2$ | Condition of the theorem: $\varepsilon\le$ | Bound positive: $\varepsilon<$ | Bound at least $0.9$: $\varepsilon\le$ |
| --- | --- | --- | --- |
| $0.2$ | $1.744\times10^{-4}$ | $3.510\times10^{-5}$ | $8.121\times10^{-6}$ |
| $0.3$ | $7.731\times10^{-5}$ | $1.038\times10^{-5}$ | $2.401\times10^{-6}$ |
| $0.4$ | $2.630\times10^{-5}$ | $1.765\times10^{-6}$ | $4.083\times10^{-7}$ |
| $0.45$ | $1.013\times10^{-5}$ | $3.398\times10^{-7}$ | $7.863\times10^{-8}$ |
| $0.48$ | $3.121\times10^{-6}$ | $4.188\times10^{-8}$ | $9.690\times10^{-9}$ |

**Win rates and data collapse (`NUM`).** Pure initial states, $400$ games per cell, standard error at most $0.025$, with individual cells about one and a half standard errors away from the average over many games (in the cell $c=0.9$, five-slot, $\gamma_2=0.40$, the same program run for another $5000$ games gives the first share a fraction of $0.933$, against $0.9525$ in the table); the winner is decided only by the certificate of Theorem U (the first share wins when $\operatorname{Tr}D<U_c\cdot\langle x,\rho x\rangle$, where $x$ is the numerical top eigenvector and the Rayleigh quotient is a lower bound for $\Lambda$, so the decision is conservative; the second share wins by the same criterion with the shares swapped), in double precision. Every game starts from the axis row. The cap is $2\times10^6$ beats, the longest game took about $2.1\times10^4$ beats, and no game was left undecided. "Random" means a uniform direction on $S^3$ for each share, redrawn for every game; "five-slot" means the five-slot pure state $(\sqrt{\gamma_1}\,\tfrac12\mathbf 1,\ \sqrt{\gamma_2}\,e_1)$. The table gives the fraction of games won by the first share.

| $c$, shape | $\gamma_2=0.40$ | $0.46$ | $0.48$ | $0.49$ | $0.50$ | $0.51$ | $0.52$ | $0.56$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $0.5$, random | $0.9675$ | $0.8375$ | $0.7075$ | $0.5875$ | $0.5125$ | $0.37$ | $0.2825$ | $0.095$ |
| $0.9$, random | $1$ | $0.97$ | $0.85$ | $0.7175$ | $0.51$ | $0.2675$ | $0.13$ | $0.01$ |
| $0.9$, five-slot | $0.9525$ | $0.65$ | $0.55$ | $0.5075$ | $0.4625$ | $0.385$ | $0.3725$ | $0.14$ |
| $0.99$, random | $1$ | $1$ | $0.99$ | $0.9325$ | $0.51$ | $0.07$ | $0.005$ | $0$ |
| $0.99$, five-slot | $1$ | $0.98$ | $0.82$ | $0.64$ | $0.52$ | $0.265$ | $0.13$ | $0.0025$ |
| $0.999$, random | $1$ | $1$ | $1$ | $0.9975$ | $0.515$ | $0$ | $0$ | $0$ |
| $0.999$, five-slot | $1$ | $1$ | $1$ | $0.9575$ | $0.5125$ | $0.0525$ | $0.0025$ | $0$ |

As $c\to1$ the curve becomes a step at $\gamma_2=\tfrac12$, and the width of the transition band is proportional to $\sqrt\varepsilon$: taking $\gamma_2=\tfrac12-0.1\sqrt\varepsilon$ and $\tfrac12-0.05\sqrt\varepsilon$, the win rates at $c=0.99,\ 0.999,\ 0.9999$ are nearly equal, namely $0.9225,\ 0.9325,\ 0.9125$ and $0.79,\ 0.8225,\ 0.7875$ for random shapes, and $0.6875,\ 0.70,\ 0.715$ and $0.59,\ 0.57,\ 0.585$ for the five-slot shape. The transition band of the five-slot shape is about two to three times wider: the axis row and the half-integer rows push it in opposite directions with the largest amplitude, so the fluctuations are larger (interpretation). A second, independently written program, which applies the sixty-four actual gates in the original coordinates, obtains consistent win rates and collapse at $c=0.99,\ 0.999$.

**At $\gamma_2=\tfrac12$.** The sheet-swap-symmetric pure states $v=(x,Qx)/\sqrt2$, with $Q$ a signed permutation with an even number of minus signs, never produce a winner along any gate sequence (item 3 of Result 8 in J.5; for this class of states see [J.5.14](appendix-j-s05-s14-klein64-swap-symmetric-class.md#sec-klein64-swap-symmetric-class)), so part (b) of Theorem T cannot be extended to $\gamma_2=\tfrac12$. Numerically (`NUM`): at sixty digits over sixty beats, even-sign $Q$ give $\lvert\operatorname{Tr}A-\operatorname{Tr}D\rvert\le8\times10^{-62}$, while odd-sign $Q$ give about $1.6\times10^{-3}$; in double precision such states are "decided" by rounding after about $\tfrac{68}\varepsilon$ beats on average (about $676$ beats at $c=0.9$ and about $6807$ beats at $c=0.99$), so floating-point certificates cannot be trusted on exactly symmetric states. General pure states with $\gamma_2=\tfrac12$ have win rates near $\tfrac12$: for six fixed random shapes with $1000$ games each, the rates lie between $0.427$ and $0.565$ at $c=0.9$ and between $0.497$ and $0.516$ at $c=0.999$. Linearization gives a heuristic explanation: $\gamma_2-\tfrac12$ amplifies a fluctuation of order $\sqrt\varepsilon$ by $e^{t/2}$, so the win rate is $\tfrac12+O(\sqrt\varepsilon/\sigma)$, where $\sigma$ is a shape-dependent fluctuation strength and $\sigma\to0$ for shapes near the symmetric class; this is not proved.

## States of low rank

Section 5 shows that with random gates a majority suffices. Under the worst gate sequence, pure states and states of rank at most three also need a lead much smaller than $19$: the three $5$'s in $19$ come from the three filling directions (Section 3), and a state of rank at most $k$ has room for only $k-1$ of them. Write $r^{(k)}_{\mathrm{best}}(c)$ for the infimum of the $r$ such that for every initial state of rank at most $k$ whose ratio of the weights exceeds $r$, the first share wins along every gate sequence; $k=1$ is the pure case, and $k=8$ gives $r_{\mathrm{best}}(c)$. This section first gives the upper bound, pure states and the families for ranks two and three, then proves the limits and the lower bounds at fixed $c$, and finally treats the rate of approach to $5k-1$: explicit lower bounds for $k=2,3,4$, explicit upper bounds for $k=2,3$, and the formal asymptotics of the critical ratio of the family.

**Upper bound (manual derivation, a corollary of Theorem U).** Normalizing by $\operatorname{Tr}\rho=1$, a state of rank at most $k$ has $\Lambda\ge1/k$, so $U=\operatorname{Tr}D/\Lambda\le k\operatorname{Tr}D=k/(1+r)$, where $r$ is the ratio of the weights. So $r>k/U_c(c)-1$ implies $U<U_c(c)$, and by Theorem U of Section 8 of J.5.13 the first share wins:

$$
r^{(k)}_{\mathrm{best}}(c)\le\frac k{U_c(c)}-1 ,
$$

and the right side tends to $5k-1$ as $c\to1^-$: $4$ for pure states, $9$ for rank two, $14$ for rank three. For $k\le4$ this is exactly the limit of $r^{(k)}_{\mathrm{best}}$, while for $k\ge5$ the limit is $19$ ("All $k$" below). More generally, if the top eigenvalue of the initial state is $\Lambda_0$, then $r>1/(U_c(c)\Lambda_0)-1$ suffices. Compared with Section 8 of J.5.13: from rank five on, this bound is worse than the $r_{\mathrm{pot}}(c)$ there for every $c$, since $r_{\mathrm{pot}}(c)\le4/U_c(c)<5/U_c(c)-1$; for rank four it is below $r_{\mathrm{pot}}(c)$ at all fourteen points from $c=0.05$ to $0.999$ (`NUM`, for example about $19.870$ against $20.0754$ at $c=0.9$), but still above the refined bound there ($16.7222$ at $c=0.9$).

**Pure states (manual derivation).** The five-slot pure state $v=(\sqrt{\gamma_1}\,\tfrac12\mathbf 1,\ \sqrt{\gamma_2}\,e_1)$ is the member of the five-slot family with $a=0$, $h=b=\gamma_1/4$, $\delta=\gamma_2$ and $g=\tfrac12\sqrt{\gamma_1\gamma_2}$, and its ratio of the weights is $\gamma_1/\gamma_2$; both $\delta\ge h$ and $g\ge\lvert b\rvert$ are equivalent to $\gamma_1/\gamma_2\le4$. So five-slot pure states with ratio of the weights at most $4$ lie in $\mathfrak T$, the first share does not win with signed permutation gates only (Section 1 of J.5.13), and $r^{(1)}_{\mathrm{best}}(c)\ge4$. With the upper bound, $4\le r^{(1)}_{\mathrm{best}}(c)\le1/U_c(c)-1$ for every $0<c<1$, so $\lim_{c\to1^-}r^{(1)}_{\mathrm{best}}(c)=4$. When the ratio of the weights is exactly $4$ this is the pure state with equal amplitudes on five slots; with signed permutation gates only, the current row is always the axis row, and the beat commutes with the permutations of the five slots, so the game is a perpetual draw. With random gates this symmetry is broken by the half-integer gates: here $\gamma_2=\tfrac15$, and by Theorem T ($s=0.3$) the probability that the first share wins tends to $1$ as $c\to1^-$.

**The families for ranks two and three (manual derivation).** In the construction of Section 4 of J.5.13, replace the three filling directions by $k-1$. Inside the first share take a projection $P_F$ of rank $k-1$ with constant diagonal and orthogonal to $\mathbf 1$ ($k=2$: $ff^{\!\top}$ with $f=\tfrac12(1,1,-1,-1)$; $k=3$: add the projection onto the direction $\tfrac12(1,-1,1,-1)$), let $P_{F'}=I_4-\tfrac14J_4-P_F$, and consider

$$
A=x_1P_F+x_2P_{F'}+\tfrac14x_0J_4,\qquad B=g\,\mathbf 1e_1^{\!\top},\qquad D=\delta\,e_1e_1^{\!\top}.
$$

With signed permutation gates only, this family is invariant (manual derivation, also checked by symbolic computation): writing $h=\tfrac14\bigl((k-1)x_1+(4-k)x_2+x_0\bigr)$ and $y_i=cx_i+(1-c)h$, one beat (unnormalized) is $x_1'=y_1^2$, $x_2'=y_2^2$, $x_0'=y_0^2+4c^2g^2$, $g'=cg(y_0+\delta)$, $\delta'=\delta^2+4c^2g^2$. Here $x_1,x_2,x_0$ are the eigenvalues of $A$ on $P_F$, $P_{F'}$ and $\tfrac12\mathbf 1$, and $h$ is the diagonal entry of $A$; in co-moving coordinates all $32$ signed permutation gates give the same beat (dephasing in the axis frame, then squaring), so $P_F$ need not be symmetric under permutations. The trapping region is $\mathfrak T_k'=\{x_1\le x_0,\ x_2\le x_0,\ \delta\ge h,\ 3g^2\ge V\}$ with $V=\tfrac14\sum_im_i(x_i-h)^2$ and $(m_1,m_2,m_0)=(k-1,4-k,1)$; in the five-slot family ($x_1=x_2$) it reduces to $\mathfrak T$ together with $b\ge0$. All four conditions are homogeneous (of degree one or two), so normalization does not affect membership.

**$\mathfrak T_k'$ is forward invariant (manual derivation, identities also checked by symbolic computation).** Let $k=2,3$ and $0\le c\le1$, and let the state lie in $\mathfrak T_k'$ (together with $x_i\ge0$, $g\ge0$ and positive semidefiniteness $4g^2\le x_0\delta$). With signed permutation gates only, after one beat it is still in $\mathfrak T_k'$. So a state that enters $\mathfrak T_k'$ has $\delta\ge h$ forever after, its ratio of the weights $4h/\delta$ is at most $4$, the weight of the second share is at least $\tfrac15$, and the first share does not win. The margin $3g'^2-V'$ of the fourth condition is identically zero at $c=0$; for $c>0$ it vanishes exactly on the states of the five-slot family with $g=b$ and either $\delta=h$ or $b=0$: the former is the symmetric line of Section 1 of J.5.13, on which the pure state with equal amplitudes on five slots is one point; for the latter, $A$ is a multiple of $I_4$ and there is no cross-sheet coherence.

Proof. The first three conditions: $0\le y_i\le y_0$ gives $x_i'\le x_0'$, and $\delta'-h'=\delta^2-h^2+c^2(3g^2-V)\ge0$. The fourth condition takes eight steps. Write $\tilde x_i=x_i-h$: weighted by the multiplicities $m_i/4$ it has mean zero and variance $V$; also write $V_3=\tfrac14\sum_im_i\tilde x_i^3$ and $V_4=\tfrac14\sum_im_i\tilde x_i^4$. Then $y_i=h+c\tilde x_i$; $x_1,x_2\le x_0$ gives $\tilde x_0\ge0$, and $x_i\ge0$ gives $\tilde x_i\ge-h$. (1) After one beat $h'=\tfrac14\sum_im_iy_i^2+c^2g^2$, where $\tfrac14\sum_im_iy_i^2=h^2+c^2V$. Treating the extra $4c^2g^2$ in $x_0'$ separately,

$$
V'=4c^2h^2V+4c^3hV_3+c^4(V_4-V^2)+2c^2g^2\bigl(y_0^2-h^2-c^2V\bigr)+3c^4g^4 ,
$$

where the first three terms are the weighted variance of the $y_i^2$. (2) Subtracting this from $3g'^2=3c^2g^2(y_0+\delta)^2$,

$$
3g'^2-V'=c^2\bigl(\mathcal L(g^2)-\mathcal R\bigr),\qquad \mathcal L(g^2)=g^2\bigl(\mathcal B+c^2V-3c^2g^2\bigr),
$$

where $\mathcal B=y_0^2+6y_0\delta+3\delta^2+2h^2+c^2V$ and $\mathcal R=4h^2V+4chV_3+c^2(V_4-V^2)$. So it suffices to prove $\mathcal L(g^2)\ge\mathcal R$. (3) $\mathcal L$ is a concave quadratic in $g^2$ and $\mathcal R$ does not involve $g$; in $\mathfrak T_k'$, $g^2$ lies in the interval $[\tfrac V3,\ \tfrac14x_0\delta]$ (the lower end is the fourth condition, the upper end positive semidefiniteness), so only the two endpoints need checking. (4) The lower endpoint $g^2=\tfrac V3$: $\mathcal L(\tfrac V3)=\tfrac V3\mathcal B$. Since $y_0\ge0$, $\mathcal B$ increases in $\delta\ge0$, while $\mathcal R$ does not involve $\delta$, so by $\delta\ge h$ it suffices to take $\delta=h$; write $\mathcal B_h=12h^2+8ch\tilde x_0+c^2\tilde x_0^2+c^2V$ for the value of $\mathcal B$ there, and then

$$
\tfrac V3\,\mathcal B_h-\mathcal R=4ch\,S_1+c^2S_2,\qquad S_1=\tfrac23\tilde x_0V-V_3,\qquad S_2=\tfrac13\tilde x_0^2V+\tfrac43V^2-V_4 .
$$

(5) The distribution of $\tilde x$ puts weight $\tfrac14$ on $\tilde x_0$, and the remaining $\tfrac34$ is a two-point distribution taking $\tilde x_1$ with probability $\tfrac{k-1}3$ and $\tilde x_2$ with probability $\tfrac{4-k}3$; its mean is $-\tfrac13\tilde x_0$, and the product of the two probabilities is $\tfrac29$ for both $k=2$ and $k=3$. Its second, third and fourth central moments are $\tfrac29(x_1-x_2)^2$, $\tfrac2{27}(-1)^k(x_1-x_2)^3$ and $\tfrac2{27}(x_1-x_2)^4$; for example $V=\tfrac13\tilde x_0^2+\tfrac16(x_1-x_2)^2$. Let $\tilde x_{\mathrm s}$ be the one of $\tilde x_1,\tilde x_2$ with multiplicity $1$ ($\tilde x_1$ for $k=2$, $\tilde x_2$ for $k=3$); mean zero gives $(-1)^k(x_1-x_2)=\tfrac12(3\tilde x_{\mathrm s}+\tilde x_0)$. Expanding $V,V_3,V_4$ in this way and substituting gives $S_1=\tfrac1{12}(x_1-x_2)^2(3\tilde x_0-\tilde x_{\mathrm s})$ and $S_2=\tfrac1{24}(x_1-x_2)^2(3\tilde x_0-\tilde x_{\mathrm s})(\tilde x_0+\tilde x_{\mathrm s})$, which combine to

$$
4ch\,S_1+c^2S_2=\frac c3\,(x_1-x_2)^2\,(3\tilde x_0-\tilde x_{\mathrm s})\Bigl(h+\frac c8\,(\tilde x_0+\tilde x_{\mathrm s})\Bigr).
$$

(6) The signs of the two factors: $\tilde x_{\mathrm s}\le\tilde x_0$ gives $3\tilde x_0-\tilde x_{\mathrm s}\ge2\tilde x_0\ge0$; $\tilde x_0\ge0$ and $\tilde x_{\mathrm s}\ge-h$ give $h+\tfrac c8(\tilde x_0+\tilde x_{\mathrm s})\ge(1-\tfrac c8)h\ge0$. So at the lower endpoint $\mathcal L(\tfrac V3)\ge\mathcal R$. (7) The upper endpoint $g^2=\tfrac14x_0\delta$:

$$
\mathcal L\bigl(\tfrac14x_0\delta\bigr)-\mathcal L\bigl(\tfrac V3\bigr)=\Bigl(\frac{x_0\delta}4-\frac V3\Bigr)\Bigl(\mathcal B-\frac34c^2x_0\delta\Bigr),
$$

where the first factor is nonnegative (the interval is nonempty), and so is the second, because $y_0=cx_0+(1-c)h\ge cx_0$ and hence $\tfrac34c^2x_0\delta\le6cx_0\delta\le6y_0\delta\le\mathcal B$. So $\mathcal L(\tfrac14x_0\delta)\ge\mathcal L(\tfrac V3)\ge\mathcal R$. (8) $V=0$, that is, all $x_i$ equal $h$: then $\mathcal R=0$, the lower end of the interval is $0$ and $\mathcal L(0)=0$; none of the steps above divides by $V$ or $\tilde x_0$, so they hold unchanged. Where each condition is used: $\delta\ge h$ only in (4); $x_1,x_2\le x_0$ in $\tilde x_0\ge0$ and in the first factor of (6); $x_i\ge0$ in the second factor of (6); $3g^2\ge V$ and $4g^2\le x_0\delta$ are the two ends of the interval in (3). Equality: for $c>0$, $\mathcal L$ is strictly concave and the second factor in (7) is positive, so a zero margin requires $g^2=\tfrac V3$; if $V>0$, the $x_i$ are not all equal, so $h>0$ and $\tilde x_0>0$ (otherwise every $\tilde x_i\le0$ with weighted mean zero, which forces them all to vanish); then the increase in (4) is strict and both factors in (6) are positive, so it also requires $\delta=h$ and $x_1=x_2$; if $V=0$ it requires $g=0$. These are the two kinds of states named above.

Example ($k=2$): $x_1=4$, $x_2=1$, $x_0=6$, $\delta=4$, $g=2$, $c=\tfrac12$. Then $h=3$, $(\tilde x_1,\tilde x_2,\tilde x_0)=(1,-2,3)$, $V=\tfrac92$, $V_3=3$, $V_4=\tfrac{57}2$; all four conditions hold, and $g^2=4$ lies in the interval $[\tfrac32,6]$. By definition $S_1=6$ and $S_2=12$, so $4ch\,S_1+c^2S_2=36+3=39$; the product formula of (5) (with $\tilde x_{\mathrm s}=\tilde x_1=1$) gives $\tfrac16\cdot9\cdot8\cdot\bigl(3+\tfrac1{16}\cdot4\bigr)=39$. After one beat $(x_1',x_2',x_0',g',\delta')=(\tfrac{49}4,4,\tfrac{97}4,\tfrac{17}2,20)$, $h'=\tfrac{89}8$, $V'=\tfrac{4401}{64}$, $3g'^2=\tfrac{867}4$, and the margin $3g'^2-V'=\tfrac{9471}{64}$ equals the $c^2\bigl(\mathcal L(4)-\mathcal R\bigr)=\tfrac14\bigl(774-\tfrac{2913}{16}\bigr)$ of (2).

**$\lim_{c\to1^-}r^{(k)}_{\mathrm{best}}(c)=5k-1$ for $k=2,3$ (manual derivation).** The upper bound is the $k/U_c(c)-1$ above. The lower limit follows the three steps of Section 4 of J.5.13. Take $x_2=0$, a pure block ($4g^2=x_0\delta$), $x_0/\delta=\psi<4$ and $x_1=(1-\kappa_0)(x_0+\delta)$ with $0<\kappa_0<1$. This is a state with eigenvalues $x_1$ (of multiplicity $k-1$), $x_0+\delta$ and $0$, of rank exactly $k$; its ratio of the weights is $\bigl((k-1)x_1+x_0\bigr)/\delta=(k-1)(1-\kappa_0)(\psi+1)+\psi$. Step one: at $c=1$ a beat is $x_1'=x_1^2$, $x_2'=x_2^2$ and the square of the block; $x_2$ stays zero, the pure block only grows without changing shape, and $x_1/(x_0+\delta)$ tends to zero like $(1-\kappa_0)^{2^n}$. The limiting shape $x_1=x_2=0$, $x_0/\delta=\psi$ satisfies all four inequalities strictly: $x_1=x_2=0<x_0$; $\delta>h=\tfrac14x_0$ is exactly $\psi<4$; $V=3h^2$, while $3g^2=3h\delta>3h^2$. So at $c=1$ the image after some finite number $n$ of beats lies in the open set given by the four strict inequalities. Step two uses the unnormalized polynomial recursion: its $n$-fold composite is a polynomial in $c$ and the initial state, and the four conditions are homogeneous, so normalization does not affect membership, while $x_i\ge0$, $g\ge0$ and positive semidefiniteness are preserved by the beat automatically (it maps states to states, and $g'=cg(y_0+\delta)$ keeps the sign of $g$); hence there is a $c_0<1$ such that for $c\in(c_0,1)$ the same initial state lands in $\mathfrak T_k'$ at beat $n$, the first share does not win by forward invariance, and $r^{(k)}_{\mathrm{best}}(c)\ge(k-1)(1-\kappa_0)(\psi+1)+\psi$ (the definition uses a strict "exceeds"). This step only gives the existence of $c_0$, not its value. Step three: letting $\kappa_0\to0$ and $\psi\to4$, the ratio tends to $5(k-1)+4=5k-1$, so $\liminf_{c\to1^-}r^{(k)}_{\mathrm{best}}(c)\ge5k-1$; with the upper bound this gives the limit. Instances at fixed $c$ are in the table below.

**All $k$ (manual derivation, relying on Sections 4 and 8 of J.5.13).** For $1\le k\le8$, $\lim_{c\to1^-}r^{(k)}_{\mathrm{best}}(c)=\min(5k-1,19)$. The states of rank at most $k$ grow with $k$, so $r^{(k)}_{\mathrm{best}}$ is nondecreasing in $k$, and $r^{(8)}_{\mathrm{best}}=r_{\mathrm{best}}$. The state that gives $\liminf r_{\mathrm{best}}\ge19$ in Section 4 of J.5.13 has eigenvalues $a$ (threefold), $\lambda+\delta$ and $0$, so its rank is $4$, and the argument there gives $\liminf_{c\to1^-}r^{(4)}_{\mathrm{best}}(c)\ge19$; hence for $4\le k\le8$, $19\le\liminf r^{(4)}_{\mathrm{best}}\le\liminf r^{(k)}_{\mathrm{best}}\le\limsup r^{(k)}_{\mathrm{best}}\le\limsup r_{\mathrm{best}}=19$ (Section 8 of J.5.13). The case $k=1$ is the paragraph on pure states, and $k=2,3$ the previous paragraph.

**Lower bounds at fixed $c$ (computer-assisted proof: two independently written programs, not a formal verification).** Each row of the table is an initial state of rank exactly $k$ of the kind in the paragraph on the limit above, with $\delta=1$ and with $x_0/\delta$ and $\kappa_0$ the decimals in the table (exact values). Iterating the true beat in interval arithmetic at $60$ digits of precision, normalizing by $x_0+\delta$ at each beat, the four inequalities of $\mathfrak T_k'$ and the conditions for a state hold simultaneously on the whole interval at the beat listed, so by forward invariance $r^{(k)}_{\mathrm{best}}(c)$ is at least the ratio of the weights of this state; the lower bound is that ratio truncated to four decimals. A second program uses exact rationals: the beat involves $g$ only through $g^2$, so the irrational $g$ of the initial state never appears; the beat is nondecreasing in each quantity, so the lower and upper ends are iterated separately, each beat is normalized by one rational number (with $g^2$ divided by its square), and the lower ends are rounded down and the upper ends up to multiples of $2^{-256}$. It reaches the same conclusion at the beats listed, and each listed beat is the first at which its check passes.

| $k$ | $c$ | $x_0/\delta$ | $\kappa_0$ | lower bound | beat of entry into $\mathfrak T_k'$ |
| --- | --- | --- | --- | --- | --- |
| $2$ | $0.5$ | $2.885874939$ | $0.529159036$ | $4.7155$ | $16$ |
| $2$ | $0.9$ | $3.423962939$ | $0.111301965$ | $7.3555$ | $10$ |
| $2$ | $0.99$ | $3.879571334$ | $0.0124078989$ | $8.6985$ | $12$ |
| $2$ | $0.999$ | $3.981124803$ | $0.00122203318$ | $8.9561$ | $15$ |
| $3$ | $0.5$ | $2.483381768$ | $0.640852455$ | $4.9854$ | $17$ |
| $3$ | $0.9$ | $3.078560460$ | $0.164550881$ | $9.8934$ | $10$ |
| $3$ | $0.99$ | $3.783399802$ | $0.0188274191$ | $13.1700$ | $11$ |
| $3$ | $0.999$ | $3.964488395$ | $0.00183721719$ | $13.8752$ | $14$ |

The states in the table are those with the largest ratio of the weights entering $\mathfrak T_k'$ that a floating-point search of this family (a grid plus local refinement) found; whether they come close to the supremum over the family has only floating-point support (`NUM`).

**The rate of approach to $5k-1$: lower bound (manual derivation; identities also checked by symbolic computation, numerical constants checked in interval arithmetic and exact fractions).** For $k\in\{2,3,4\}$ and $0<\varepsilon\le2^{-10}$,

$$
r^{(k)}_{\mathrm{best}}(1-\varepsilon)\ \ge\ 5k-1-2k(k-1)\,\varepsilon\log_2\frac1\varepsilon-C_k'\,\varepsilon,\qquad C_2'=16,\quad C_3'=33,\quad C_4'=53 .
$$

The state used is of the kind in the paragraph on the limit above, of rank exactly $k$ (for $k=4$ take $P_F=I_4-\tfrac14J_4$ and $P_{F'}=0$; there is no $x_2$, the family is the five-slot family, and $x_1$ is its $a$): $x_2=0$, a pure block, $x_0/\delta=\cot^2\phi_0$ with $\phi_0=\phi_*+\xi_0$, and $x_1=(1-\kappa_0)(x_0+\delta)$, where $\kappa_0=3.11\,\varepsilon,\ 3.41\,\varepsilon,\ 3.71\,\varepsilon$ ($k=2,3,4$) and $\xi_0=\tfrac{k-1}{10}\,\varepsilon L+O(\varepsilon)$ has the explicit value given under "Initial state and number of beats" below. With signed permutation gates only, it enters $\mathfrak T_k'$ within $N<L+1.39+\log_2(L+0.53)$ beats. The coefficient $2k(k-1)=20k\times\tfrac{k-1}{10}$ is the derivative of the ratio of the weights with respect to the angle, times the amount by which the $k-1$ filling directions push the angle toward the first share at each beat. For $k=4$ this is the theorem of Section 1: the same state, and the same constant $53$.

The proof records only what differs from Section 1; steps that hold verbatim are cited as "as in Section 1". The rank $k$ enters in two places only. One is the total filling $\mathfrak f=(k-1)x_1+(4-k)x_2$ (for $k=4$ it is the $3a$ of Section 1): in Lemma 2 it gives the push $\tfrac1{10}\,\varepsilon\mathfrak f$ on the angle per beat; $x_2$ starts at zero and is pushed by dephasing to at most $\tfrac12\varepsilon^2$ per beat (Lemma 3 (c)), leaving only a negligible term in the constant. The other is $3b:=x_0-h$ (in the five-slot family this is its $3b$), which enters the dephasing and makes the drag in Lemma 3 (a) depend on $k$.

**The beat in eigen-coordinates (uniform in $k=2,3,4$).** Let $g>0$. Normalize by $\lambda_W-\lambda_W^-=1$ as in Section 1 (a beat is homogeneous of degree two, and neither the ratio of the weights nor the four conditions of $\mathfrak T_k'$ change under multiplication by a positive number), and write the block as $W=\bigl(\begin{smallmatrix}x_0&2g\\2g&\delta\end{smallmatrix}\bigr)=\upsilon\upsilon^{\!\top}+\lambda_W^-I_2$ with $\upsilon=(\cos\phi,\sin\phi)$:

$$
x_0=\cos^2\phi+\lambda_W^-,\qquad 2g=\sin\phi\cos\phi,\qquad \delta=\sin^2\phi+\lambda_W^-,\qquad 4h=x_0+\mathfrak f,\qquad 3b=\tfrac34x_0-\tfrac14\mathfrak f,\qquad d=\frac{1-5\sin^2\phi}4+\frac{\mathfrak f}4-\frac34\lambda_W^- .
$$

Dephasing is $W_c=cW+\varepsilon\operatorname{diag}(h,\delta)$ together with $y_i=x_i+\varepsilon(h-x_i)$; the formulas of Section 1 from $\tilde z$ to $\phi'$ hold verbatim (the $3b$ in $\mathcal X$ and in $\operatorname{Tr}W_c$ is the $3b$ here, and $a,a_c$ become $x_1,y_1$), with in addition $x_2'=y_2^2/(\lvert\tilde z\rvert\operatorname{Tr}W_c)$. Two independently written programs checked these formulas against the beat of the family above by symbolic computation; one of them also compared them with the true $8\times8$ beat at twelve random points, with differences at most $4\times10^{-51}$. The ratio of the weights is $4h/\delta=(x_0+\mathfrak f)/\delta$. In these coordinates $\mathfrak T_k'$ reads $d\le0$, $x_1,x_2\le x_0$ and $3g^2\ge V$, the last of which expands, by $V=\tfrac14\sum_im_ix_i^2-h^2$, as

$$
16\,(3g^2-V)=12\sin^2\phi\cos^2\phi-3x_0^2+2x_0\mathfrak f+\mathfrak f^2-4\bigl((k-1)x_1^2+(4-k)x_2^2\bigr).
$$

**The window and the three basic inequalities.** Fix $k$ and $0<\varepsilon\le2^{-10}$. The window condition consists of the three conditions of Section 1 (with $a$ replaced by $x_1$), plus $0\le x_2\le\tfrac12\varepsilon^2$ when $k\le3$. In the window $\mathfrak f\le3$, so the trigonometric facts and the three basic inequalities of Section 1 hold as they stand: the first uses only $3b\le\tfrac34x_0$, which follows from $\mathfrak f\ge0$. For $k\le3$, $3b$ is always positive: $\mathfrak f\le k-1+\varepsilon^2$ and $x_0\ge0.7569$, so $3b\ge0.06$; $3b<0$ occurs only for $k=4$.

**Lemmas 1 and 2.** The conclusion $\lambda_W^{-\prime}\le0.172\,\varepsilon^2$ of Lemma 1 and its proof are as in Section 1; the branch $3b<0$ there serves only $k=4$ and uses $-2\sin^2\phi\cdot3b=\tfrac12\sin^2\phi\,(\mathfrak f-3x_0)\le1.5\cdot0.2431^2$ (which needs only $\mathfrak f\le3$). In Lemma 2 the left end becomes the total filling:

$$
-\frac1{10}\cdot\frac{1+1.5\,\xi}{1-1.0997\,\varepsilon}\,\varepsilon\,\mathfrak f\ \le\ \phi'-\phi\ \le\ 0.0233\,\varepsilon ,
$$

with the proof of Section 1, starting from $d\le\tfrac14\mathfrak f$; for $k=4$ the left end is that of Lemma 2 in Section 1.

**Lemma 3 (the filling).** (a) If $x_1>\tfrac12$, then after one beat $-\ln x_1'\ge-2\ln x_1-\mathfrak g_k\,\varepsilon$, with $\mathfrak g_2=0.81$, $\mathfrak g_3=1.11$, $\mathfrak g_4=1.41$. (b) For every $x_1\in[0,1]$, $x_1'\le(x_1+0.20001\,\varepsilon)^2/(1-1.6998\,\varepsilon)$. (c) If $k\le3$ and $x_1\le1$, then $x_2\le\tfrac12\varepsilon^2$ is kept after one beat. Proof. (a) Use the identity of Section 1, $-\ln x_1'=-2\ln x_1-2\ln(y_1/x_1)+\ln\lvert\tilde z\rvert+\ln\operatorname{Tr}W_c$. First term: $(h-x_1)/x_1=\frac{x_0+(4-k)x_2}{4x_1}-\frac{5-k}4$, which by $x_1>\tfrac12$ and the window is at most $\tfrac12\bigl(0.8+0.18\,\varepsilon^2+(4-k)\tfrac12\varepsilon^2\bigr)-\tfrac{5-k}4$, that is, $-0.35$, $-0.10$, $0.15$ plus terms of order $\varepsilon^2$; by $\ln(1+y)\le y$, $-2\ln(y_1/x_1)$ is at least $-2\varepsilon$ times this upper bound, and for $k\le3$ this lower bound is positive: dephasing helps the filling decay. The other two terms: $\mathfrak f\ge(k-1)x_1>\tfrac{k-1}2$, so $3b\le\tfrac34(0.8+0.18\,\varepsilon^2)-\tfrac{k-1}8$, that is, $0.475$, $0.35$, $0.225$ plus terms of order $\varepsilon^2$; hence $\operatorname{Re}\mathcal X$ is at most $0.6$ times this upper bound plus $0.7396$, and $\operatorname{Tr}W_c$ is at least $1$ minus $\varepsilon$ times this upper bound; then use $\ln(1-y)\ge-y/(1-y)$. The sum of the three bounds divided by $\varepsilon$ is largest at $\varepsilon=2^{-10}$, where its exact rational values are $0.80084\ldots$, $1.10060\ldots$, $1.40039\ldots$. (b) As in Section 1: $y_1-x_1=\varepsilon(h-x_1)\le\tfrac\varepsilon4\bigl(x_0+(4-k)x_2\bigr)\le\tfrac\varepsilon4(0.8+0.18\,\varepsilon^2+\varepsilon^2)\le0.20001\,\varepsilon$. (c) $y_2\le x_2+\varepsilon h$, and $h\le\tfrac14\bigl(0.8+0.18\,\varepsilon^2+(k-1)+(4-k)\tfrac12\varepsilon^2\bigr)$, that is, $h\le0.45001$ ($k=2$) and $h\le0.70001$ ($k=3$); so $x_2'\le\varepsilon^2(\tfrac12\varepsilon+h)^2/(1-1.6998\,\varepsilon)$, and $(\tfrac12\varepsilon+h)^2/(1-1.6998\,\varepsilon)$ increases with $\varepsilon$ and equals $0.2032\ldots$, $0.4914\ldots$ at $2^{-10}$, at most $\tfrac12$.

**Lemma 4 (a criterion for entering $\mathfrak T_k'$).** If a state satisfies the window condition, $\mathfrak f\le4\xi$, $\lambda_W^-\le1.8\,\xi$ and $x_1,x_2\le0.37$, then it lies in $\mathfrak T_k'$. Proof. $d\le0$ as in Section 1: $d\le-\xi+\tfrac14\mathfrak f-\tfrac34\lambda_W^-\le0$. $x_i\le0.37\le\tfrac12x_0$, so $x_i\le x_0$. The fourth condition: $(k-1)x_1^2+(4-k)x_2^2\le\max_ix_i\cdot\mathfrak f\le\tfrac12x_0\mathfrak f$, so in the expansion above $2x_0\mathfrak f$ minus the last term is nonnegative, and $\mathfrak f^2\ge0$; hence $16\,(3g^2-V)\ge12\sin^2\phi\cos^2\phi-3x_0^2=3(2\sin\phi\cos\phi-x_0)(2\sin\phi\cos\phi+x_0)$; Lemma 4 of Section 1 shows $2\sin\phi\cos\phi-\cos^2\phi\ge1.8\,\xi$, so $2\sin\phi\cos\phi-x_0\ge1.8\,\xi-\lambda_W^-\ge0$. The conditions for a state, $x_i\ge0$, $g>0$ and $4g^2\le x_0\delta$, hold automatically in these coordinates. For $k=4$, $\mathfrak T_4'=\mathfrak T\cap\{b\ge0\}$ and $V=3b^2$ in the five-slot family: here $g\ge\lvert b\rvert$ follows at once from $3g^2\ge V$, without the two cases of Section 1.

**Initial state and number of beats.** Take $\lambda_W^-=0$, $x_2=0$, $x_1=1-\kappa_0$ and $\phi_0=\phi_*+\xi_0$ with $\kappa_0=(\mathfrak g_k+2.3)\,\varepsilon$; this is the state described above. The block contributes one nonzero eigenvalue, $x_1>0$ contributes $k-1$, and the rest are zero, so the rank is exactly $k$. The ratio of the weights is $r_0=q_k(\phi_0)-(k-1)\kappa_0/\sin^2\phi_0$ with $q_k(\phi)=k\csc^2\phi-1$ (for $k=4$ the $q$ of Section 1). The quantities $\bar n_1$, $\bar a_j$, $j_*$, $N$, $\bar\sigma_1$, $\bar\sigma_2$, $\bar\sigma$ do not depend on $k$; their definitions and the bound $N<L+1.39+\log_2(L+0.53)$ on the number of beats are as in Section 1. What depends on $k$ is

$$
\bar{\mathfrak f}=(k-1)\,\bar\sigma+(4-k)\tfrac12N\varepsilon^2,\qquad \beta_*=\frac{0.1\,\varepsilon\bar{\mathfrak f}}{1-1.0997\,\varepsilon},
$$

and $\xi_0$ and $\xi_{\max}$ are given by the formulas of Section 1 with this $\beta_*$; for $k=4$, $\bar{\mathfrak f}=3\bar\sigma$, word for word as in Section 1. For $0<\varepsilon\le2^{-10}$, $\xi_{\max}\le0.0014,\ 0.0024,\ 0.0033$ ($k=2,3,4$, each largest at $2^{-10}$), well inside the $\tfrac1{20}$ of the window.

**Induction and the ratio.** Induct on $n\le N$ with the steps of Section 1: in the first phase, Lemma 3 (a) gives $-\ln x_{1,n}-\mathfrak g_k\varepsilon\ge2^n\bigl(-\ln x_{1,0}-\mathfrak g_k\varepsilon\bigr)\ge2.3\,\varepsilon2^n$ (as $-\ln(1-\kappa_0)\ge\kappa_0$), so the bounds on $n_1$ and on the sum over the first phase are unchanged; the second phase uses Lemma 3 (b); for $k\le3$, $x_{2,n}\le\tfrac12\varepsilon^2$ by Lemma 3 (c), so $\sum_{n<N}\mathfrak f_n\le\bar{\mathfrak f}$; summing Lemma 2 beat by beat, $\varepsilon/100=\xi_0-\beta_*(1+1.5\,\xi_{\max})\le\xi_n\le\xi_{\max}$. At beat $N$: $x_{1,N}\le0.013\,\varepsilon$, $\mathfrak f_N\le(k-1)\cdot0.013\,\varepsilon+(4-k)\tfrac12\varepsilon^2\le0.04\,\varepsilon\le4\,\xi_N$ and $\lambda^-_{W,N}\le0.18\,\varepsilon^2\le1.8\,\xi_N$, so by Lemma 4 the state lies in $\mathfrak T_k'$. By forward invariance (for $k=4$, by $\mathfrak T_4'\subset\mathfrak T$ and Section 1 of J.5.13) the first share does not win thereafter, so $r^{(k)}_{\mathrm{best}}(1-\varepsilon)\ge r_0$. $q_k$ is convex with $q_k(\phi_*)=5k-1$ and $q_k'(\phi_*)=-20k$, and $\sin^2\phi_0\ge\tfrac15$, so

$$
r_0\ \ge\ 5k-1-20k\,\xi_0-5(k-1)\,\kappa_0 .
$$

**The constant.** Write $\mathcal C(\varepsilon)=\bigl(20k\,\xi_0+5(k-1)\kappa_0\bigr)/\varepsilon-2k(k-1)L$, with $\Pi$ as in Section 1. By definition $20k\,\xi_0/\varepsilon=0.2k/(1-1.5\,\beta_*)+2k\,\bar{\mathfrak f}\,\Pi$; together with $\bar\sigma=L+\bar\sigma_0$,

$$
\mathcal C(\varepsilon)=\frac{5(k-1)\kappa_0}\varepsilon+\frac{0.2k}{1-1.5\,\beta_*}+2k(k-1)\bigl(L(\Pi-1)+\bar\sigma_0\,\Pi\bigr)+k(4-k)\,N\varepsilon^2\,\Pi .
$$

The upper estimate is as in Section 1: $\bar\sigma_0\le-0.2132$; $\bar\sigma\le L$ and the upper bound on $N$ give upper bounds on $\beta_*$, $\Pi$ and $N\varepsilon^2\Pi$ that increase with $\varepsilon$; and the upper bound on $L(\Pi-1)$ decreases in $L$ on $L\ge10$. So $\mathcal C(\varepsilon)$ is at most the value at $L=10$ with these upper bounds inserted, namely $15.2199$, $32.6866$, $52.7782$ (rounded up), and we take $C_2'=16$, $C_3'=33$, $C_4'=53$. Computed directly from the definition, $\mathcal C(\varepsilon)$ is largest at $\varepsilon=2^{-10}$, where it is $15.2144\ldots$, $32.6629\ldots$, $52.7157\ldots$, and it tends to $15.0781\ldots$, $32.0844\ldots$, $51.2189\ldots$ as $\varepsilon\to0$. For $k=4$ the proof differs from that of Section 1 in three places: Lemma 4 enters $\mathfrak T_4'$ through $3g^2\ge V$; in the constant, $N$ is replaced directly by the upper bound $L+1.39+\log_2(L+0.53)$, which Section 1 relaxes to $L+1.42+\log_2(L+5.74)$; and the bound on $\bar\sigma_0$ is taken as $-0.2132$, against $-0.2133$ in Section 1. The estimate of the supremum is therefore $52.7782$, against $52.781$ in Section 1, both rounding up to $53$. The constants $C_k'$ are not meant to be optimal, and the gap has the same sources as in Section 1: the main part is $5(k-1)\kappa_0/\varepsilon$ ($15.55$, $34.1$, $55.65$), because Lemma 3 (a) estimates the drag roughly by $\mathfrak g_k\varepsilon$, whereas for $x_1$ near $1$ the true drag is $\tfrac{k-1}{10}\,\varepsilon$; and there is the margin $\varepsilon/100$ left for the angle. These affect only the coefficient of $\varepsilon$, not the $2k(k-1)$.

**The rate of approach to $5k-1$: upper bound (manual derivation; numerical constants checked in exact fractions).** For $k\in\{2,3\}$ and $0<\varepsilon\le2^{-12}$,

$$
r^{(k)}_{\mathrm{best}}(1-\varepsilon)\ \le\ 5k-1-c_k\,\varepsilon\log_2\frac1\varepsilon+\tilde C_k\,\varepsilon,\qquad c_2=\tfrac{16}{15},\quad \tilde C_2=\tfrac{23}2,\qquad c_3=\tfrac{24}5,\quad \tilde C_3=40 .
$$

Since $\tilde C_k<12\,c_k\le c_kL$ ($\tfrac{23}2<\tfrac{64}5$, $40<\tfrac{288}5$), the right side is below $5k-1$ on the whole range: in particular $r^{(k)}_{\mathrm{best}}(1-\varepsilon)<5k-1$ for $0<\varepsilon\le2^{-12}$, whereas the upper bound $k/U_c(c)-1$ above always exceeds $5k-1$. The proof keeps the normalization $\Lambda=1$, $0\le\rho\le I$ of Section 4 and its $U,T_1,\gamma_\alpha,\pi_i,d_i,\Sigma_2,\mathfrak m_\alpha,\mathfrak w$. The rank is used only once, on the initial state (Lemma 5); every later estimate per beat holds for an arbitrary state, whatever the gate sequence. The steps (d)(e)(g)(h) of Section 4 and Theorem U of J.5.13, cited directly, are proved using only $0\le\rho\le I$, $\rho v=v$ and the form of a beat, not the rank and not a trace close to $4$ (the $T_1\le4$ at the start of Section 4 is only a remark and is never used). The estimate of the loss per beat has to change: (a) of Section 4 uses $d_i\ge T_1-3$, that is, three fillings filling three of the four slots of the first share; for rank at most three, $T_1$ is about $k-\tfrac15<3$, (a) fails, and Lemma 6 below takes its place.

**Lemma 5 (the rank condition).** If $0\le\rho\le I$ and $\operatorname{rank}\rho\le k$, then $\operatorname{Tr}\rho\le k$ and $\mathfrak m_1+\mathfrak m_2=\operatorname{Tr}(\rho-\rho^2)\le\mathfrak s_k:=k-\operatorname{Tr}\rho$. Proof. There are at most $k$ nonzero eigenvalues, all in $(0,1]$; each contributes to $\operatorname{Tr}(\rho-\rho^2)$ itself times one minus itself, which is at most one minus itself, and at most $k$ terms "one minus an eigenvalue" add up to at most $k-\operatorname{Tr}\rho$. It replaces (f) of Section 4: $\mathfrak s_k\ge0$, and neither $\nu_0$ nor the case $\mathfrak s<0$ is needed.

**Lemma 6 (the loss in one beat; replaces (a) of Section 4).** Let $0\le\rho\le I$, $\rho v=v$, $\lVert v\rVert=1$, let the eight slots be any orthonormal basis split by shares, and let $M_2=\tfrac13$, $M_3=\tfrac12$. If $k=2$, $T_1\ge\tfrac53$ and $U\le\tfrac25$, or $k=3$, $3-T_1\le\sqrt3\,U$ and $U\le\tfrac12$, then $\sum_i\pi_id_i\ge(1-U)^2M_k+\Sigma_2$. Consequently $\mathfrak w\ge U(1-U)^2M_k-(1-U)\Sigma_2\ge\tfrac12\mathfrak h_k(U)$ (using $\Sigma_2\le U\max_jd_j\le U^2$), where $\mathfrak h_k(U)=\mathfrak h\bigl(U,(1-U)M_k\bigr)$ with the function $\mathfrak h$ of Section 4:

$$
\mathfrak h_2(U)=\tfrac23\,U(1-U)(1-4U),\qquad \mathfrak h_3(U)=U(1-U)(1-3U),\qquad \mathfrak h_2(\tfrac15)=\tfrac8{375},\qquad \mathfrak h_3(\tfrac15)=\tfrac8{125} .
$$

Proof ($\pi_i,d_i$ are taken in the given eight slots).

1. $\rho\ge vv^{\!\top}$ gives $d_i\ge\pi_i$ and $\rho\le I$ gives $d_i\le1$; so $\gamma_2\le U$ and $\gamma_1=1-\gamma_2\ge1-U>0$.
2. The first share. For $i\in1$ write $p_i=\pi_i/\gamma_1$ (summing to $1$) and $\hat d_i=d_i-\pi_i\in[0,1]$, with $\sum_{i\in1}\hat d_i=T_1-\gamma_1$; then $\sum_{i\in1}\pi_id_i=\gamma_1\bigl(\gamma_1\sum_ip_i^2+\sum_ip_i\hat d_i\bigr)$. For $k=2$: write $p_{(1)}=\min_ip_i$. Then $\sum_ip_i\hat d_i\ge p_{(1)}(T_1-\gamma_1)$, and by Cauchy's inequality $\sum_ip_i^2\ge p_{(1)}^2+\tfrac13(1-p_{(1)})^2$, so the bracket is at least $\tfrac13\gamma_1+p_{(1)}\bigl(T_1-\tfrac53\gamma_1\bigr)+\tfrac43\gamma_1p_{(1)}^2\ge\tfrac13\gamma_1$ (as $T_1\ge\tfrac53\ge\tfrac53\gamma_1$), that is, $\sum_{i\in1}\pi_id_i\ge\tfrac13\gamma_1^2$. For $k=3$: $T_1-\gamma_1\ge2-\tfrac{\sqrt3}2>1$ (as $U\le\tfrac12$ and $\gamma_1\le1$). Let $p_{(1)}\le p_{(2)}$ be the two smallest $p_i$ and $\mathfrak v=\min(T_1-\gamma_1,2)-1\in(0,1]$. Under $0\le\hat d_i\le1$ with a fixed sum, the linear function $\sum_ip_i\hat d_i$ is minimized by filling the slots with the smallest $p$ first, so it is at least $p_{(1)}+\mathfrak v\,p_{(2)}$; also $\sum_ip_i^2\ge p_{(1)}^2+p_{(2)}^2+\tfrac12(1-p_{(1)}-p_{(2)})^2$. This lower bound for the bracket minus its value at $p_{(1)}=0$ is $p_{(1)}\bigl(1-\gamma_1(1-p_{(2)})\bigr)+\tfrac32\gamma_1p_{(1)}^2\ge0$; at $p_{(1)}=0$ it is $\tfrac12\gamma_1+p_{(2)}(\mathfrak v-\gamma_1)+\tfrac32\gamma_1p_{(2)}^2$, whose minimum over $p_{(2)}\ge0$ is at least $\tfrac12\gamma_1-(\gamma_1-\mathfrak v)_+^2/(6\gamma_1)$. And $(\gamma_1-\mathfrak v)_+=(3-T_1-2\gamma_2)_+$ (an identity when $T_1-\gamma_1\le2$; otherwise both sides vanish), so $\sum_{i\in1}\pi_id_i\ge\tfrac12\gamma_1^2-\tfrac16(3-T_1-2\gamma_2)_+^2$.
3. The tangent. $\gamma_1^2=(1-U)^2+2(1-U)(U-\gamma_2)+(U-\gamma_2)^2$. For $k=2$ drop $\tfrac13(U-\gamma_2)^2\ge0$. For $k=3$: if $3-T_1-2\gamma_2>0$, then $0<3-T_1-2\gamma_2\le\sqrt3\,U-2\gamma_2\le\sqrt3\,(U-\gamma_2)$ (using $\gamma_2\ge0$ and $\sqrt3\le2$), so $\tfrac16(3-T_1-2\gamma_2)_+^2\le\tfrac12(U-\gamma_2)^2$, which is cancelled by the same term in the expansion of $\tfrac12\gamma_1^2$. In both cases $\sum_{i\in1}\pi_id_i\ge(1-U)^2M_k+2M_k(1-U)(U-\gamma_2)$.
4. The second share. $U-\gamma_2=\sum_{j\in2}(d_j-\pi_j)$, so $\sum_i\pi_id_i\ge(1-U)^2M_k+\sum_{j\in2}\bigl(2M_k(1-U)d_j-\pi_j\bigl(2M_k(1-U)-d_j\bigr)\bigr)$. Since $d_j\le U\le2M_k(1-U)$ ($U\le\tfrac25$ for $k=2$, $U\le\tfrac12$ for $k=3$), the coefficient of $\pi_j$ is not positive, and $\pi_j\le d_j$, so each term is at least $d_j^2$ and the sum is at least $\Sigma_2$.

Equality is attained. For $k=2$: $v=\bigl(\sqrt{(1-U)/3}\,(1,1,1,0),\ \sqrt U\,e_1\bigr)$, and $\rho$ is $vv^{\!\top}$ plus a filling along the fourth slot of the first share with eigenvalue close to $1$; for $k=3$: $v=\bigl(\sqrt{(1-U)/2}\,(1,1,0,0),\ \sqrt U\,e_1\bigr)$, with the filling on the last two slots of the first share. Then $\sum_i\pi_id_i=(1-U)^2M_k+U^2$. So $M_k=\tfrac1{5-k}$ is the best constant along this route, and what it counts is this: the top eigenvector avoids the $k-1$ slots occupied by the filling and must squeeze into at least $5-k$ slots of the first share; the threshold on $T_1$ ($\tfrac53$; $3-\sqrt3\,U$) guarantees that the filling really occupies those $k-1$ slots (`NUM`: without this condition, the search finds counterexamples). The shape of the family, by contrast, spreads the top eigenvector evenly over the four slots of the first share with the whole filling on top, and loses much more per beat. Numerically (`NUM`), one beat on the shapes attaining equality gives $(U-U')/\varepsilon=0.02133$ and $0.06400$, exactly $\mathfrak h_k(\tfrac15)$; the shape of the family gives $0.0792$ and $0.1584$. So the small coefficient of Lemma 6 is not a crude estimate; reaching $2k(k-1)$ requires an argument across many beats, as in "Proof of the coefficient $24$" of Section 4.

**The balance.** Fix $k\in\{2,3\}$ and $0<\varepsilon\le\bar\varepsilon=2^{-12}$, and let $c_k=25k\,\mathfrak h_k(\tfrac15)$. In this paragraph write $\mathfrak r=c_k\varepsilon L-\tilde C_k\varepsilon$ (not the $\mathfrak r$ of Section 4); $\tilde C_k<12\,c_k\le c_kL$ and $\varepsilon L$ is increasing on $(0,2^{-12}]$, so $0<\mathfrak r\le\bar{\mathfrak r}=12\,c_k\bar\varepsilon$. Take an initial state of rank at most $k$ whose ratio of the weights is $r_0>5k-1-\mathfrak r$, and any gate sequence. If $U_n<U_c(c)$ at some beat, Theorem U shows that the first share wins; below we assume $U_n\ge U_c(c)$ for all $n$ and derive a contradiction, which gives $r^{(k)}_{\mathrm{best}}(1-\varepsilon)\le5k-1-\mathfrak r$. $\mathfrak t$ and $\underline U_c<U_c(c)$ are those of (g) in Section 4. The decimals below are worst-case values at $\bar\varepsilon$ and $\bar{\mathfrak r}$, computed in exact fractions and rounded in the safe direction.

1. *Initial state.* $\operatorname{Tr}\rho_0=(1+r_0)U_0>(5k-\mathfrak r)U_0$, and by Lemma 5, $\operatorname{Tr}\rho_0=k-\mathfrak s_k$ with $\mathfrak s_k\ge0$. So $U_0<\overline U_k:=k/(5k-\mathfrak r)\le0.2002$, and

   $$
   U_0-\underline U_c\ <\ \frac{\mathfrak r/5-\mathfrak s_k}{5k-\mathfrak r}+\mathfrak t .
   $$

   Also $T_{1,0}=r_0U_0>(5k-1-\mathfrak r)\,\underline U_c$ (as $U_0\ge U_c(c)>\underline U_c$). This is the only step that uses the rank, together with $\mathfrak m_{1,0}\le\mathfrak s_k$ from Lemma 5.
2. *Large $\mathfrak s_k$.* If $\mathfrak s_k\ge\tfrac18-\tfrac{8\varepsilon}{1-\varepsilon}$, the right side above is negative: $\tfrac15\bar{\mathfrak r}$ plus $5k$ times $\mathfrak t$ at $\bar\varepsilon$ is $0.00083$ ($k=2$) and $0.00311$ ($k=3$), less than $\tfrac18-\tfrac{8\bar\varepsilon}{1-\bar\varepsilon}=0.12304\ldots$. Then $U_0<\underline U_c$, a contradiction. So $\mathfrak b=\mathfrak m_{1,0}+\tfrac{8\varepsilon}{1-\varepsilon}\le\mathfrak s_k+\tfrac{8\varepsilon}{1-\varepsilon}<\tfrac18$. In this paragraph take $\mathfrak N=\lfloor\log_2\tfrac1{8\mathfrak b}\rfloor\ge0$ (not the $\mathfrak N$ of Section 4); then $2^{\mathfrak N}\mathfrak b\le\tfrac18$, $\mathfrak N\ge-\log_2\mathfrak b-4$, and $\mathfrak N\le L-6$ (since $\mathfrak b>8\varepsilon$).
3. *$T_1$ stays above the threshold.* By (d)(e) of Section 4 (the same inequality as the lower bound for $\mathfrak q_n$ there), for $n\le\mathfrak N$, $T_{1,n}\ge T_{1,0}-(2^n-1)\mathfrak b-2\varepsilon n>(5k-1-\bar{\mathfrak r})\,\underline U_c-\tfrac18-2\varepsilon(L-6)$. The right side is smallest at $\bar\varepsilon$, where it is $1.67126\ldots\ge\tfrac53$ ($k=2$) and $2.66898\ldots>3-\sqrt3\,\underline U_c$ ($k=3$, the latter being $2.65362\ldots$). For $k=2$ the margin is only about $0.0046$; the range $\varepsilon\le2^{-12}$ is fixed by this margin and by the choice $2^{\mathfrak N}\mathfrak b\le\tfrac18$.
4. *The loss in each beat.* Induct on $n<\mathfrak N$, assuming $U_n\le U_0$. Then $0.19<\underline U_c<U_n<\overline U_k$, and together with step 3 the hypotheses of Lemma 6 hold (for $k=3$, $3-T_{1,n}<\sqrt3\,\underline U_c<\sqrt3\,U_n$), whichever frame this beat uses and whichever top eigenvector $v$ is taken; so $\mathfrak w_n\ge\tfrac12\mathfrak h_k(U_n)\ge\tfrac12\mathfrak h_k(\overline U_k)>0$, since $\mathfrak h_k$ decreases on $[0.19,\overline U_k]$ (the real roots of $\mathfrak h_k'$ are $0.116\ldots$, $0.717\ldots$ and $0.150\ldots$, $0.738\ldots$, none in this interval, and $\mathfrak h_k'$ is negative at $0.19$). In (h) of Section 4, $\mathfrak w_-=0$ and $\Sigma_2\le U^2$, so

   $$
   U_{n+1}\ \le\ U_n-c^2\,\mathfrak m_{2,n}-c\varepsilon\,\mathfrak h_k(\overline U_k)+\frac{\varepsilon^2}{c^2}\,U_n^2\ <\ U_n ,
   $$

   the last step being $c\varepsilon\,\mathfrak h_k(\overline U_k)>\varepsilon^2\,\overline U_k^2/c^2$.
5. *Summing.* Dropping the $\mathfrak m_2$ terms and using $\mathfrak N\le L$: $U_{\mathfrak N}\le U_0-c\varepsilon\,\mathfrak N\,\mathfrak h_k(\overline U_k)+\varepsilon^2L\,\overline U_k^2/c^2$. Substituting step 1 and $\mathfrak N\ge-\log_2\bigl(\mathfrak s_k+\tfrac{8\varepsilon}{1-\varepsilon}\bigr)-4$, the derivative of the right side with respect to $\mathfrak s_k$ is at most $-\tfrac1{5k}+\mathfrak h_k(\overline U_k)/(8\ln2)$; the latter term is $0.00384\ldots$ and $0.01153\ldots$, far below $\tfrac1{5k}$. A larger initial impurity removes more beats from the logarithm, but it lowers $U_0$ by more, so $\mathfrak s_k=0$ is the worst case, and $U_{\mathfrak N}-\underline U_c<\Psi_k$ with

   $$
   \Psi_k=\frac{\mathfrak r}{5(5k-\mathfrak r)}+\mathfrak t-c\varepsilon\,\mathfrak h_k(\overline U_k)\bigl(L-7+\log_2(1-\varepsilon)\bigr)+\frac{\varepsilon^2L\,\overline U_k^2}{c^2} .
   $$

6. *$\Psi_k<0$.* Use $\frac1{5(5k-\mathfrak r)}=\frac1{25k}+\frac{\mathfrak r}{25k(5k-\mathfrak r)}$, $\mathfrak r\le c_k\varepsilon L$, $\overline U_k-\tfrac15=\frac{\mathfrak r}{5(5k-\mathfrak r)}$, $\mathfrak h_k(\overline U_k)\ge\mathfrak h_k(\tfrac15)-(\overline U_k-\tfrac15)\max\lvert\mathfrak h_k'\rvert$ (the maximum taken over $[\tfrac15,\overline U_k]$, at most $0.347$ and $0.2409$), $c\le1$, $c\varepsilon=\varepsilon-\varepsilon^2$ and $-\log_2(1-\varepsilon)\le\frac\varepsilon{(1-\varepsilon)\ln2}$. The two terms containing $L$, $\frac{c_kL}{25k}$ and $-\mathfrak h_k(\tfrac15)L$, cancel exactly; this is where $c_k=25k\,\mathfrak h_k(\tfrac15)$ comes from. What remains is

   $$
   \frac{\Psi_k}\varepsilon\ \le\ -\frac{\tilde C_k}{25k}+7\,\mathfrak h_k(\tfrac15)+\frac4{25(2-\varepsilon)}+\varepsilon L\,\mathfrak h_k(\tfrac15)+\frac{c_k^2\,\varepsilon L^2}{25k(5k-\bar{\mathfrak r})}+\frac{\mathfrak h_k(\tfrac15)\,\varepsilon}{(1-\varepsilon)\ln2}+\frac{c_k\,\varepsilon L^2\max\lvert\mathfrak h_k'\rvert}{5(5k-\bar{\mathfrak r})}+\frac{\varepsilon L\,\overline U_k^2}{c^2} .
   $$

   Apart from the first, every term on the right is largest at $\bar\varepsilon$ and $\bar{\mathfrak r}$ ($\varepsilon L$ and $\varepsilon L^2$ increase on $(0,2^{-12}]$). The right side is negative exactly when $\tilde C_k$ exceeds $25k$ times the sum of the other terms; that product is at most $11.49354$ ($k=2$) and $39.72003$ ($k=3$), so we take $\tilde C_2=\tfrac{23}2$ and $\tilde C_3=40$. Hence $U_{\mathfrak N}<\underline U_c<U_c(c)$, contradicting the assumption. The main part of $\tilde C_k$ is $25k\cdot7\,\mathfrak h_k(\tfrac15)$ ($7.46\ldots$ and $33.6$): $7$ is the number of beats removed from the logarithm, because the initial impurity is at least $8\varepsilon$ and $T_1$ allows only $2^{\mathfrak N}\mathfrak b\le\tfrac18$ before dropping below the threshold; next comes $25k\,\mathfrak t/\varepsilon$, about $2k$, which accounts for $\underline U_c$ lying below $\tfrac15$.

**The two together.** For $k=2,3$, $c_k\le\liminf_{\varepsilon\to0^+}\frac{5k-1-r^{(k)}_{\mathrm{best}}(1-\varepsilon)}{\varepsilon L}\le\limsup_{\varepsilon\to0^+}\frac{5k-1-r^{(k)}_{\mathrm{best}}(1-\varepsilon)}{\varepsilon L}\le2k(k-1)$, that is, the logarithmic correction is really there, with coefficient between $\tfrac{16}{15}$ and $4$ ($k=2$) and between $\tfrac{24}5$ and $12$ ($k=3$), its exact value unproved; for $k=4$, by $r^{(4)}_{\mathrm{best}}\le r_{\mathrm{best}}$, the upper bound of Section 4 and the lower bound above, both sides are $24$.

**The critical ratio of this family (formal asymptotics, not a proof).** The coefficient $2k(k-1)$ on the lower side is proved by the lower bound above, whose state lies in this family; the expansion of the critical ratio of this family and the value of the constant $C_k$ still rest on formal asymptotics only. Following the two time scales of Section 3, we expand the critical state of this family formally; the notation follows Section 3 ($\kappa$, $\mu$, $\mu_*$, $Z$, $P$), except that the coordinate is $\psi=x_0/\delta$ instead of the angle $\phi$ ($\psi=\cot^2\phi$ when the block is pure, and $\psi=4$ corresponds to $\phi_*$), and $1-\kappa$ is the ratio of the filling eigenvalue $x_1$ to the eigenvalue $x_0+\delta$ of the block. To first order in $\varepsilon$ a beat is

$$
\psi'-\psi=\frac\varepsilon2\,\psi\Bigl((k-1)(1-\kappa)+\frac{\psi-4}{\psi+1}\Bigr),\qquad \kappa'=2\kappa-\frac{k-1}{10}\,\varepsilon ,
$$

where the second formula uses the coefficient at $\psi=4$, $\kappa\to0$ (for $k=4$ it is the $0.3\,\varepsilon$ of Section 3). Derivation: dephasing turns the block $\bigl(\begin{smallmatrix}x_0&2g\\2g&\delta\end{smallmatrix}\bigr)$ into $\bigl(\begin{smallmatrix}y_0&2cg\\2cg&\delta\end{smallmatrix}\bigr)$, which is then squared, so for a pure block $\psi'=(y_0^2+c^2x_0\delta)/(\delta^2+c^2x_0\delta)$; the determinant of the squared block is the square of the determinant after dephasing, so the block stays pure up to $O(\varepsilon^2)$; and $x_1'=y_1^2$. Take $\kappa_0=\bigl(\tfrac{k-1}{10}+\mu\bigr)\varepsilon$; then $1-\kappa_n\approx e^{-\mu\varepsilon2^n}$, at each beat the filling pushes $\psi$ toward the first share by $\tfrac\varepsilon2\psi(k-1)(1-\kappa_n)\approx2(k-1)\varepsilon(1-\kappa_n)$, and the total is $2(k-1)\varepsilon Z(\mu\varepsilon)$. Once the filling has gone, $\psi=4$ is an unstable fixed point, $\psi-4$ being multiplied by $1+\tfrac{2\varepsilon}5$ at each beat, as at the saddle of Section 3; the critical state stops exactly on it, so $\psi_0\approx4-2(k-1)\varepsilon Z(\mu\varepsilon)$. The ratio of the weights $(k-1)(1-\kappa_0)(\psi_0+1)+\psi_0$ has derivative $k$ with respect to $\psi_0$ and $-5(k-1)$ with respect to $\kappa_0$, so it is about $5k-1-\varepsilon\bigl(2k(k-1)Z(\mu\varepsilon)+\tfrac12(k-1)^2+5(k-1)\mu\bigr)$. Maximizing over $\mu$ gives $\mu_*=\tfrac{2k}{5\ln2}$; writing $\varrho^{(k)}_{\mathrm{crit}}$ for the critical ratio of this family (the boundary between "does not win" decided by $\mathfrak T_k'$ and "wins" decided by the $u_*$ of J.5.13), we obtain the formal expansion

$$
\varrho^{(k)}_{\mathrm{crit}}(1-\varepsilon)\approx5k-1-2k(k-1)\,\varepsilon\log_2\frac1\varepsilon-C_k\,\varepsilon,\qquad C_k=\frac{(k-1)^2}2+k(k-1)+\frac{2k(k-1)}{\ln2}\Bigl(1-\gamma_{\mathrm E}-\ln\frac{2k}{5\ln2}\Bigr),
$$

with $C_2=4.1124\ldots$ and $C_3=5.8177\ldots$, and the optimal $\kappa_0$ is about $\bigl(\tfrac{k-1}{10}+\mu_*\bigr)\varepsilon$, that is, $1.2541\ldots\varepsilon$ and $1.9312\ldots\varepsilon$; on top of $C_k$ sits an oscillation whose amplitude is $2k(k-1)$ times that of $P$. For $k=4$, $2k(k-1)=24$, and $\mu_*$ and $C_4$ coincide term by term with the $\mu_*$ and $C_0$ of Section 3 ($\tfrac{(k-1)^2}2+k(k-1)=\tfrac{33}2$): the derivative $80$ with respect to the angle times the push $0.3\,\varepsilon$ per beat in Section 3 becomes here the derivative $k$ with respect to $\psi$ times the push $2(k-1)\varepsilon$ per beat. Numerically (`NUM`, extended-precision floating point, bisection in $x_0/\delta$ and golden-section search in $\kappa_0$, with the winning side decided by $u_*$ or by the cutoff "the filling has gone and $x_0/\delta>6$"), $(5k-1-\varrho^{(k)}_{\mathrm{crit}})/\varepsilon-2k(k-1)L$ at $\varepsilon=10^{-4},\ 10^{-5},\ 10^{-6}$ is $4.0859,\ 4.1081,\ 4.1118$ for $k=2$ and $5.6941,\ 5.7977,\ 5.8148$ for $k=3$, all approaching $C_k$ from below; run with $k=4$, the same program reproduces every digit of the critical ratios in the rows $c=0.9999$ and $c=0.99999$ of the table in Section 7. An independently written program (long double, deciding the winning side by $u<u_*$ alone without a cutoff, with successive parabolic interpolation in $\kappa_0$) recomputed all six values and the two rows for $k=4$, agreeing to the digits shown. The optimal $\kappa_0/\varepsilon$ is about $1.254$ for $k=2$ at $\varepsilon=10^{-5}$ and about $1.931$ for $k=3$ at $\varepsilon=10^{-6}$ (the optimum is flat, and the fourth digit is not determined). The proved constants $C_k'$ ($16$, $33$, $53$) are well above the formal values $C_k$ ($4.1124\ldots$, $5.8177\ldots$, $C_0=2.1746\ldots$): the proof does not aim at optimal constants, and the sources of the gap are given under "The constant" above. Along the orbits of the states behind the lower bound above (`NUM`, the true beat at sixty digits): for $k=2,3,4$ and seven values of $\varepsilon$ ($2^{-30}\le\varepsilon\le2^{-10}$) they all enter $\mathfrak T_k'$ one or two beats before $N$, and the minimum of $\xi_n/\varepsilon$ is $0.18$, $0.36$, $0.57$, far above the $\tfrac1{100}$ used in the proof; at $\varepsilon=2^{-10},\ 2^{-13},\ 10^{-4}$, keeping $\kappa_0$ and pushing $\xi_0$ to $10^{-6}\varepsilon$ below its critical value makes the orbit switch to a win of the first share, which measures the ratio of the weights of these states as about $7.2\,\varepsilon$, $22\,\varepsilon$, $46\,\varepsilon$ below the critical ratio for the same $\kappa_0$.

**Searches among pure states (`NUM`).** No pure state with ratio of the weights above $4$ for which the first share does not win was found: $c=0.3,\ 0.5,\ 0.7,\ 0.9$, $\gamma_2\in[U_c(c),\tfrac15)$; five-slot pure states with $\gamma_2=0.19999,\ 0.1999$ and $\tfrac12(U_c+\tfrac15)$, with row sequences given by all words of length at most $8$ followed by one fixed row ($19683$ sequences); $300$ random pure states each, with words of length at most $6$; $200$ vertex pairs; hill climbs starting from the five-slot shape plus noise, twenty chains of sixty steps for each $c$; a cap of $2\times10^5$ beats. Every sequence was decided as a win for the first share by the certificate of Theorem U. The slowest case is the five-slot pure state itself: at ratio of the weights $4.00025$ the four values of $c$ need $16,\ 24,\ 50,\ 157$ beats in turn. This covers only short words followed by a fixed row and small-scale hill climbing.

## Numerics (`NUM`)

- Values of the critical ratio of the family as $c\to1$ (defined in Section 1 of J.5.13; the values for $c\le0.999$ are in Section 9 of J.5.13). Full coherence, signed permutation gates only, the exact beat iterated in eigen-coordinates; a win for the first share is decided by the criterion $u_*$ proved in J.5.13, and entry into $\mathfrak T$ counts for the other side; for each $\kappa_0$, $\xi_0$ is bisected to $10^{-18}$, and the maximum over $\kappa_0$ is found by a grid plus successive parabolic interpolation, in extended precision, with at most $\tfrac{3000}\varepsilon$ beats per orbit, a few orbits remaining undecided at the cap. A second program iterates the beat of $(h,b,g,\delta)$ directly with a golden-section search over $\kappa_0$, and agrees with the critical ratios of the program above to twelve digits at $c=0.99,\ 0.998,\ 0.999,\ 0.9999$ (the value for $c=0.9999$ is in the table below; the values for the other three $c$, converted to $(19-\varrho_{\mathrm{crit}})/\varepsilon-24L$, are in the next paragraph).

  | $c$ | $\varrho_{\mathrm{crit}}$ | $(19-\varrho_{\mathrm{crit}})/\varepsilon-24L$ | $\kappa_0/\varepsilon$ | $\xi_0/\varepsilon$ |
  | --- | --- | --- | --- | --- |
  | $0.9995$ | $18.867855729838$ | $1.109717$ | $2.60088$ | $2.83167$ |
  | $0.9998$ | $18.940694118917$ | $1.624308$ | $2.60501$ | $3.22619$ |
  | $0.9999$ | $18.967924772245$ | $1.847180$ | $2.60654$ | $3.52540$ |
  | $0.99995$ | $18.982755620242$ | $1.982498$ | $2.60737$ | $3.82496$ |
  | $0.99998$ | $18.992465744219$ | $2.081418$ | $2.60789$ | $4.22125$ |
  | $0.99999$ | $18.995992473110$ | $2.121318$ | $2.60809$ | $4.52114$ |

  At the seven values of $c$ in Section 9 of J.5.13 ($0.9,\ 0.95,\ 0.98,\ 0.99,\ 0.995,\ 0.998,\ 0.999$), $(19-\varrho_{\mathrm{crit}})/\varepsilon-24L$ is $-8.797527,\ -8.786958,\ -6.509463,\ -4.346175,\ -2.412114,\ -0.504282,\ 0.462686$ in turn, and $\kappa_0/\varepsilon$ rises from $2.13211$ to $2.59483$; both increase monotonically, consistent with the limits $C_0$ of Section 3 and $0.3+\mu_*=2.6083\ldots$. At $\varepsilon=10^{-5}$ the formal value $0.3\,Z(\mu_*\varepsilon)$ of $\xi_0/\varepsilon$ is $4.5211$, in agreement with the table.
- Fit. Using the seven points with $\varepsilon\le10^{-3}$, $(19-\varrho_{\mathrm{crit}})/\varepsilon-24L$ is fitted as a constant minus terms in $\varepsilon L^2$, $\varepsilon L$ and $\varepsilon$: with a free constant the constant term is $2.17470679$, about $6\times10^{-5}$ from $C_0=2.1746540\ldots$, of the same order as the amplitude of the periodic term, so the first-order model misses no term of order $O(\varepsilon)$; with the constant fixed to $C_0$ the coefficient of $\varepsilon L^2$ is $22.604$, and with a free constant it is $22.67$. The coefficient of the $\varepsilon L$ term is not small either (about $55$ in absolute value), so convergence is very slow.
- Without full coherence the critical ratio is smaller: with $4g^2$ at $0.999,\ 0.99,\ 0.9$ times its full value, all nine computed combinations at $c=0.9,\ 0.95,\ 0.99,\ 0.999$ fall below the fully coherent value, for example $18.74857$ against $18.76035$ at $c=0.999$ with factor $0.999$. These are numerics at these points only.
- Along the orbits of the theorem of Section 1 ($\varepsilon=2^{-12},\ 2^{-20},\ 2^{-30}$): in the first phase $\lambda_W^-/\varepsilon^2$ is about $0.12$, and on entry into $\mathfrak T$ it drops to about $0.040$, both within the $0.18$ of Lemma 1.
- The model of Section 5: applying the sixty-four actual gates (built by quaternion multiplication) directly in the original coordinates, twenty sequences of thirty beats each, compared entry by entry with dephasing in co-moving coordinates in "two sheets × the vertex frame of the current row", the largest difference is $9\times10^{-15}$; enumerating all $64\times64$ pairs of gates, the row transition probabilities are $\tfrac12$ to stay and $\tfrac14$ to each of the other two rows.
- The constants of Lemma 1 in Section 5 are loose: for $\varepsilon=0.05,\ 0.02,\ 0.005$, twenty thousand states each (some at the bound $\lambda_\perp=2\varepsilon^2$), followed by hill climbing, the maxima of $\lambda_\perp'/t_\varepsilon^2$, $\lvert R\rvert/\varepsilon^2$ and $\lVert v'-v\rVert/\varepsilon$ are $0.280$, $0.252$ and $0.321$, against bounds of $1$, $1.49$ and $0.562$. The bound $\tfrac1{3\sqrt3}$ of Lemma 2 is attained by sampling plus hill climbing.

## What is not yet proved

- The $O(\varepsilon)$ term and an explicit range. What is proved is $-53\,\varepsilon\le r_{\mathrm{best}}(1-\varepsilon)-19+24\,\varepsilon\log_2\tfrac1\varepsilon\le174\,\varepsilon$ for $0<\varepsilon<\varepsilon_0$ (Sections 1 and 4), where $\varepsilon_0$ has no explicit value; in the upper bound with an explicit range the coefficient of the logarithmic term is $\tfrac{96}5$, and the coefficient $24$ has not been obtained on an explicit range. The state of Section 1 lies in the five-slot family and uses only signed permutation gates, so the same lower bound holds for the critical ratio $\varrho_{\mathrm{crit}}(1-\varepsilon)$ of the family, and $\varrho_{\mathrm{crit}}\le r_{\mathrm{best}}$ by definition; hence $0\le r_{\mathrm{best}}(1-\varepsilon)-\varrho_{\mathrm{crit}}(1-\varepsilon)\le227\,\varepsilon$ for $0<\varepsilon<\varepsilon_0$, and for $0<\varepsilon\le2^{-12}$ this difference is at most $\tfrac{24}5\,\varepsilon\log_2\tfrac1\varepsilon+191\,\varepsilon$ (manual derivation). The exact value of the $O(\varepsilon)$ term is only conjectured: $r_{\mathrm{best}}(1-\varepsilon)=19-24\,\varepsilon\log_2\tfrac1\varepsilon-C_0\,\varepsilon+o(\varepsilon)$, which follows from the conjecture $r_{\mathrm{best}}=\varrho_{\mathrm{crit}}$ of Section 10 of J.5.13 together with the formal asymptotics of Section 3.
- $C_0$. The expansion $19-24\,\varepsilon L-C_0\,\varepsilon+O(\varepsilon^2L^2)$ of the critical ratio of the family, the closed form of $C_0$ and the second-order coefficient rest only on formal asymptotics and numerics; "the critical ratio is largest with full coherence" holds only at the computed points. The certificates of Section 2 give only the lower half, and only at the listed $\varepsilon$.
- The constants of Theorem T. The explicit bound is vacuous at numerically reachable parameters such as $c\le0.999$; improving the constants until they mean something at parameters like $c=0.99$ has not been done. Corollary T′ has no explicit constants.
- General initial states. That the win rate of general shapes with $\gamma_2=\tfrac12$ tends to $\tfrac12$ rests only on numerics and a heuristic argument; a proof lacks a martingale central limit theorem under the multi-beat evolution of the shape, and an argument by which Theorem T takes over after the escape from the $O(\sqrt\varepsilon)$ neighbourhood. The only shapes known to give a perpetual draw at $\gamma_2=\tfrac12$ are the sheet-swap-symmetric class; there is no complete classification. Initial states with a repeated top eigenvalue are not discussed.
- States of low rank. Conjecture: $r^{(1)}_{\mathrm{best}}(c)=4$ for every $0<c<1$, that is, for pure states with $\gamma_2<\tfrac15$ the first share wins along every gate sequence; Theorem U covers only the case $\gamma_2<U_c(c)$, and the searches of Section 6 found no counterexample. At the values of $c$ in the table of Section 6, $r^{(2)}_{\mathrm{best}}(c)$ and $r^{(3)}_{\mathrm{best}}(c)$ are only known to lie between the lower bounds in that table and $k/U_c(c)-1$; for $2^{-12}<1-c<1$, $r^{(k)}_{\mathrm{best}}(c)<5k-1$ is not proved for $k=2,3$. For $k=2,3$ the coefficient of the logarithmic term on the upper side is not proved: what is proved is $c_k$ ($\tfrac{16}{15}$, $\tfrac{24}5$), while the lower bound and the formal asymptotics of the family give $2k(k-1)$ ($4$, $12$). The obstacle lies in the beats where the filling is present: in the first of these beats the top eigenvalue and the filling eigenvalues differ only by an amount of order $\varepsilon$, the top eigenvector can rotate within this nearly degenerate eigenspace, and the two steps of "Proof of the coefficient $24$" in Section 4 that control its shape on the first share do not give the bounds needed when the rank is below four: the bound of (l) is of order $4-k$ and does not force the first share close to $I-\tfrac15\mathbf a\mathbf a^{\!\top}$, and the hypothesis $\mathfrak e_X\le\tfrac12$ of (m) fails. Lemma 6 is already optimal within one beat, so what is missing is an estimate along the orbit: that on these beats the shape of the top eigenvector on the first share stays near its shape at the beat with small deficit; (h)(i)(j)(k) do not depend on the rank and can be used as they stand.
