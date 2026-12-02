# Fresh Calls for Equal-Time Holonomy Readout

`MODEL / ARGUED` [G.12's population readout](appendix-a-actual-normal-frame-dynamics.md#ou-body-holonomy-ternary-readout) transfers the curvature separation of actual equal-time routes into the TFT cubic channel. Here we determine the number of fresh ordinary calls needed to distinguish the same pair. The budget has order $\Theta(a_T^{-6}\eta^{-4})$, with an exact asymptotic constant when the two alternatives are calibrated. The proof uses an exact common simulator for the actual channels under the existing population separation condition $e_T=o(a_T^3\eta^2)$.

## The fixed pair and the call-budget theorem {#ou-body-holonomy-call-theorem}

Use G.12's actual one- and two-join routes and their common direct return, with $X=1$ and $M=Y=1/10$. At each scale $\eta$ fix the two registered alternatives $G_1,G_2$. Choose known orthogonal unit vectors $v,w$ with $n=v\times w=L^{-1}d/\|L^{-1}d\|$. Fix an admissible $\lambda>0$ and set $y_0=v,z_0=w$ in the forward composite $XY^{-1}(S_jZ)$: use left slot coefficients $x=\lambda w$, $y=\lambda v$, $z=\lambda w$, keeping all right phases at $\pi/2$. These phases are common to both alternatives. Put

$$
c_T=\frac{\lambda^3a_T^3}{8},\qquad b_j=w\times G_j^{\mathsf T}w,\qquad
\Delta_T=c_T\|b_2-b_1\|,\qquad u=\frac{b_2-b_1}{\|b_2-b_1\|}.
$$

Each call independently redraws the zeros and offsets in the three slots and applies one already constructed composite. The hidden route $j\in\{1,2\}$ stays the same across calls. Each composite is constructed in the order $Z,S_j,Y^{-1},X$, using one forward spin call. The existing arithmetic access premise supplies $Y^{-1}$, and the observer's interface is the composite channel. In a registered basis $e_i$, $(G_j^{\mathsf T}w)_i=\langle w,G_je_i\rangle$, so forward coefficient readouts calibrate $b_j$ without inverse transport calls. A budget $n$ allows arbitrary ancillas, entanglement across calls, adaptive operations and stopping rules using at most $n$ calls. Calibrating the alternative parameters and identifying the hidden route are separate experiments. The sharp constant below treats calibration as supplied data, with its cost outside the call budget.

**Theorem (manual derivation within the model).** As $T\to\infty$ and $\eta\downarrow0$ with $e_T=o(a_T^3\eta^2)$, one has $\Delta_T=\Theta(a_T^3\eta^2)$. The actual channel pair has an exact common simulator whose independent hidden signs have means $\mp\Delta_T/(2s_T)$, where $s_T\to1$. It gives a finite-sample upper bound on the success probability of every allowed policy.

With $b_1,b_2$ calibrated, let $p_n$ denote optimal equal-prior success and $\Phi_{\rm N}$ the standard normal distribution function. Then

$$
p_n\longrightarrow
\begin{cases}
1/2,&n\Delta_T^2\to0,\\
\Phi_{\rm N}(\sqrt\tau/2),&n\Delta_T^2\to\tau\in(0,\infty),\\
1,&n\Delta_T^2\to\infty.
\end{cases}
$$

For fixed $0<\delta<1/2$, the minimum budget giving equal-prior average error at most $\delta$ satisfies

$$
n_{\min}(T,\eta,\delta)\sim
\frac{4[\Phi_{\rm N}^{-1}(1-\delta)]^2}{\Delta_T^2}.
$$

The fixed geometric input axis $n$ and output analyzer $v$ already attain the same budget order without calibrating $u$. The optimal constant is attained with input axis $u$ and the pair's mean midpoint known to $o(\Delta_T)$. Here $\Delta_T$ is the forward construction's gap, with no numerical identification with the conjugated-third-slot norm gap. All conclusions retain G.12's ideal registered transport and full readout timing premises. The budget counts ordinary calls to independently redrawn composites, each constructed with one forward spin access. It does not count full physical elapsed time or compare resources with direct route or raw spin observations.

## The rank-one difference from actual geometry {#ou-body-holonomy-call-scale}

**Proof.** The connection coefficients in actual Riemannian normal coordinates are $O(\eta)$ and each loop has length $O(\eta)$. Integrating along the loop gives $G_j-I=O(\eta^2)$. Orthogonality gives

$$
G_j+G_j^{\mathsf T}-2I=-(G_j-I)^{\mathsf T}(G_j-I)=O(\eta^4).
$$

Thus $\langle w,G_jv\rangle=A_{v,w}(G_j)+O(\eta^4)$. Since $(v\times w)\cdot(w\times G_j^{\mathsf T}w)=-v\cdot G_j^{\mathsf T}w$, G.12's curvature expansion gives the known constant $k=XMY/(2\|L^{-1}d\|)>0$ and

$$
\begin{aligned}
n\cdot(b_2-b_1)&=-\langle w,(G_2-G_1)v\rangle,\\
|n\cdot(b_2-b_1)|&=k\eta^2+o(\eta^2),\qquad
\|b_2-b_1\|=O(\eta^2).
\end{aligned}
$$

This supplies the norm lower bound and the order of $\Delta_T$. The identities $[w]_\times[v]_\times^{\mathsf T}=-vw^{\mathsf T}$ and $-w^{\mathsf T}G_j[w]_\times=b_j^{\mathsf T}$ give $R_{G_j}=\lambda^3vb_j^{\mathsf T}/8$. Write $\Phi_j=\overline\Phi_{T,G_j}$ for the actual two-qubit mean channels and $\mathcal D_4=\mathcal D\otimes\mathcal D$. G.12's uniform formula becomes

$$
\Phi_j=\mathcal D_4+c_T(\mathscr L_{v b_j^{\mathsf T}}\otimes\mathcal D)+\mathcal E_j,
\qquad
\sup_{A,\omega}\|(\mathcal E_j\otimes\operatorname{id}_A)(\omega)\|_1\le Ce_T.
$$

Here $\mathscr L_R(I_2)=0$ and $\mathscr L_R(\sigma(r))=\sigma(Rr)$, and the supremum is over finite-dimensional ancillas and input states. The required condition is therefore $e_T=o(\Delta_T)$.

## An exact common simulator for the actual channels {#ou-body-holonomy-call-simulator}

Set $\mathcal M=(\Phi_1+\Phi_2)/2$ and $\mathcal B=(\Phi_2-\Phi_1)/\Delta_T$. For the four-dimensional input define the normalized Choi matrix $J(\mathcal F)=(\mathcal F\otimes\operatorname{id})(|\Omega_4\rangle\langle\Omega_4|)$, where $|\Omega_4\rangle=\frac12\sum_{r=1}^4|r\rangle|r\rangle$, with output first. Then $J(\mathcal D_4)=I_{16}/16$. The leading difference acts on an arbitrary input operator $Z$ as

$$
(\mathscr L_{v u^{\mathsf T}}\otimes\mathcal D)(Z)
=\frac{\sigma(v)\otimes I_R}{4}
\operatorname{Tr}[(\sigma(u)\otimes I_R)Z].
$$

Apply the uniform remainder bound to the maximally entangled state and use operator norm bounded by trace norm. This gives

$$
\begin{aligned}
J(\mathcal B)&=\frac{(\sigma(v)\otimes I_R)\otimes(\sigma(u)\otimes I_R)^{\mathsf T}}{16}
+O(e_T/\Delta_T),\\
\|J(\mathcal B)\|_{\rm op}&=1/16+o(1),\qquad
J(\mathcal M)=I_{16}/16+o(1).
\end{aligned}
$$

The tensor factors in the first matrix are Hermitian unitaries. For sufficiently small scales define

$$
s_T=\min\left(1,\frac{\lambda_{\min}(J(\mathcal M))}{\|J(\mathcal B)\|_{\rm op}}\right)>0,
\qquad \mathcal Q_\pm=\mathcal M\pm s_T\mathcal B.
$$

It follows that $s_T\to1$ and $J(\mathcal Q_\pm)\ge0$. The map $\mathcal M$ is trace preserving and $\mathcal B$ has zero output trace, so both $\mathcal Q_\pm$ are completely positive trace-preserving channels. Put $q_T=\Delta_T/(2s_T)<1$, $h_1=-1$, $h_2=1$. The following identities are exact,

$$
\Phi_j=\frac{1+h_jq_T}{2}\mathcal Q_+
+\frac{1-h_jq_T}{2}\mathcal Q_-.
$$

Substitute this simulation into each call of any policy. Conditional on the $n$ independent signs, all later quantum operations, measurement records and the final state are produced by the same channel independent of $j$. Pad a stopped policy with unused signs. Trace-distance contraction and binary discrimination give

$$
p_n\le\frac12\left[1+\operatorname{TV}\left(\operatorname{Bin}\left(n,\frac{1-q_T}{2}\right),
\operatorname{Bin}\left(n,\frac{1+q_T}{2}\right)\right)\right].
$$

Conditional on the positive-sign count, the sequence is uniform under both alternatives, giving the binomial expression. This bound is exact for every finite $(T,\eta,n)$ satisfying the displayed positivity conditions, with no requirement that $ne_T\to0$ at any budget $n$. The finite-sample conclusion is an upper bound. Recovering the simulator sign from one actual call would require an additional seizing property. Common simulation and adaptive data processing use the environment-parametrized channel method of [Wilde, Berta, Hirche and Kaur, §VII.2, equations (239)–(249) and Figure 4](https://arxiv.org/html/1808.01498#S7.SS2).

## Calibrated readout and the normal limit {#ou-body-holonomy-call-power}

On every call prepare $(I_2+\sigma(u))/2$ on the left and any fixed state on the right, then measure $\sigma(v)\otimes I_R$. The actual independent output signs have means

$$
m_j=c_T b_j\cdot u+O(e_T)\to0,\qquad
m_2-m_1=\Delta_T+O(e_T)=\Delta_T(1+o(1)).
$$

The optimal count test for binomial parameters $(1+m_j)/2$ therefore gives a lower bound on $p_n$. Calibrated $b_j$ predict the midpoint $c_T(b_1+b_2)\cdot u/2$ to error $O(e_T)=o(\Delta_T)$. Using that midpoint as the sample-mean threshold attains the limits below.

To handle both bounds, consider a general pair of sign laws with means $m\pm d/2$, where $m\to0$, $d\to0$ and $d>0$. For one sign $b\in\{-1,1\}$ the log likelihood ratio is

$$
\log\frac{1+(m+d/2)b}{1+(m-d/2)b}
=\frac{d(b-m)}{1-m^2}+O(d^3).
$$

The remainder is uniform for $|m|\le1/2$ and sufficiently small $d$. If $nd^2\to\tau\in(0,\infty)$, then $nd^3\to0$. The central limit theorem for independent bounded signs gives limits $N(-\tau/2,\tau)$ and $N(\tau/2,\tau)$ for the total log likelihood ratio. Both conditional errors at threshold zero tend to $1-\Phi_{\rm N}(\sqrt\tau/2)$. The same argument gives this limit for the midpoint threshold, since an $o(d)$ midpoint error vanishes after standardization. This applies [Chapter 15's Bernoulli proof for repeated ordinary calls](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias) with a moving midpoint.

If $nd^2\to0$, the single-sign $\chi^2$ divergence is $d^2/[1-(m-d/2)^2]$, and the product divergence is $(1+\chi^2)^n-1\to0$. Hence optimal success tends to $1/2$, including bounded $n$. The simulator signs have mean gap $2q_T=\Delta_T/s_T\sim\Delta_T$, and the actual readout has mean gap $\Delta_T(1+o(1))$. The two binomial bounds give the zero and finite positive $n\Delta_T^2$ limits.

If $n\Delta_T^2\to\infty$, fix any $A>0$ and use only the first $\lfloor A/\Delta_T^2\rfloor$ actual readouts. Their success tends to $\Phi_{\rm N}(\sqrt A/2)$. Let $A\to\infty$ to obtain success tending to one. Finally put $C_\delta=4[\Phi_{\rm N}^{-1}(1-\delta)]^2$ and apply the finite positive limit at budgets $\lfloor(C_\delta\pm\varepsilon)/\Delta_T^2\rfloor$, where $0<\varepsilon<C_\delta$. The smaller budget cannot reach the target, and fixed readout reaches it at the larger budget. Monotonicity of optimal success in the budget and $\varepsilon\downarrow0$ give the stated minimum-budget asymptotic.

For $\delta\ge1/2$, zero calls suffice. For $\delta=0$, at every finite scale where the simulator exists with $q_T<1$, every finite sign sequence has positive probability under both alternatives. Their total variation is strictly below one, so no finite budget suffices. The normal curve and constant describe the joint asymptotic limit. The two binomial bounds give finite-sample guarantees.

## The fixed geometric analyzer attains the same order {#ou-body-holonomy-call-fixed-axis}

Use the known input axis $n=v\times w$ and keep the output measurement along $v$. Put $g_T=c_Tk\eta^2=\Theta(\Delta_T)$. The transverse projection proved above and the one-join estimate $A_{v,w}(G_1)=o(\eta^2)$ give actual means

$$
\mu_1=-c_T\langle w,G_1v\rangle+O(e_T)=o(g_T),\qquad
|\mu_2|=g_T+o(g_T).
$$

Choose the two-join route when the absolute sample mean exceeds $g_T/2$, and the one-join route otherwise. At sufficiently small scales $|\mu_1|\le g_T/4$ and $|\mu_2|\ge3g_T/4$. Hoeffding's sign bound makes either conditional error at most $2\exp(-ng_T^2/32)$, so $O(\Delta_T^{-2})$ calls suffice for fixed $\delta>0$. The common simulator gives the universal $\Omega(\Delta_T^{-2})$ lower bound. This test uses the known geometric magnitude without calibrating the pair's midpoint or $u$.

The step specific to this readout is the Choi-positive exact common simulator for G.12's actual equal-time channels, which yields the adaptive converse under the population separation condition. Environment-parametrized simulation, the Bernoulli normal limit and Chapter 15's budget bracketing supply the established methods. With zero counting giving $a_T\asymp1/\log T$, the call order is $(\log T)^6\eta^{-4}$. The physical cost of constructing the composite and the full operation schedule remain governed by G.12's interface premises.
