# M.6 Spatial Nyman error geometry with 38 energy comparisons {#sec-appm-nyman-spatial-certificates}

[Projection balancing and rational certificates](appendix-m-nyman-gram-certificates.md) retain shared logarithm errors as a sum of segments, but enumerating their signs individually costs exponentially many choices as the cutoff grows. Here we use the actual $K=4$ Nyman basis: the errors lie in three dimensions, while every logarithm generator follows one of finitely many residue directions. Merging these segments and viewing the polytope through its supporting planes reduces every anchor cutoff to at most $38$ energy comparisons.

Everything below is a **manual derivation, not separately checked in Lean**; it uses neither RH, Dirichlet GRH, nor simplicity of zeros. Exactness concerns the entire certified error set, whose worst value need not equal the unknown actual anchor error.

## M.6.1 From shared logarithms to eleven directions

Fix an integer $J\ge2$ and rational numbers $m_j,h_j$ satisfying $h_j\ge0$ and $|\log((j+1)/j)-m_j|\le h_j$ for $1\le j<J$. Retain the preceding zero-tail basis $\psi_k=\rho_k-\rho_1/k$ and write its reciprocal-cell values as

$$
\begin{aligned}
v_j&=\left(\frac{j\bmod2}{2},\frac{j\bmod3}{3},
                    \frac{j\bmod4}{4}\right)^{\top},&
\beta&=\left(\frac12,\frac23,\frac34\right)^{\top},\\
q&=\sum_{j\ge1}v_j\left(\log\frac{j+1}{j}-\frac1{j+1}\right),&
\widehat q&=\sum_{1\le j<J}v_j\left(m_j-\frac1{j+1}\right)
                   +\frac{\beta}{2J}.
\end{aligned}
$$

Since $0\le v_j\le\beta$, the omitted anchor vector lies in $[0,\beta/J]$. After subtracting its midpoint, each retained logarithm error propagates along the whole vector $v_j$, while three coordinate segments enclose the omitted part. Thus

$$
q-\widehat q\in\mathcal Z
 :=\sum_{1\le j<J}[-h_jv_j,h_jv_j]
       +\prod_{k=2}^4\left[-\frac{\beta_k}{2J},
                              \frac{\beta_k}{2J}\right].
$$

The product here is a three-dimensional coordinate box. Define $\lambda_r=\sum_{1\le j<J,\ j\equiv r\pmod{12}}h_j$. Among the residues of period $12$, $r=0$ gives the zero vector; $r=4,8$ follow the second coordinate axis, and $r=6$ follows the third. Each of the remaining eight classes gives a distinct direction. Merging parallel segments gives the exact identity

$$
\mathcal Z=\left\{\sum_{i=1}^{11}a_id_ix_i:
                               -1\le x_i\le1\right\},
$$

where the integer column vectors $d_i$ and nonnegative rational coefficients $a_i$ are listed below.

| $i$ | $d_i^{\top}$ | $a_i$ |
| --- | --- | --- |
| $1$ | $(1,0,0)$ | $1/(4J)$ |
| $2$ | $(0,1,0)$ | $1/(3J)+\lambda_4/3+2\lambda_8/3$ |
| $3$ | $(0,0,1)$ | $3/(8J)+\lambda_6/2$ |
| $4$ | $(6,4,3)$ | $\lambda_1/12$ |
| $5$ | $(0,4,3)$ | $\lambda_2/6$ |
| $6$ | $(2,0,3)$ | $\lambda_3/4$ |
| $7$ | $(6,8,3)$ | $\lambda_5/12$ |
| $8$ | $(6,4,9)$ | $\lambda_7/12$ |
| $9$ | $(2,0,1)$ | $\lambda_9/4$ |
| $10$ | $(0,2,3)$ | $\lambda_{10}/6$ |
| $11$ | $(6,8,9)$ | $\lambda_{11}/12$ |

This identity retains the original error set without taking another coordinate box. The three axial coefficients are strictly positive, so $\mathcal Z$ is always a three-dimensional polytope; the other coefficients may vanish.

**Subtracting the periodic mean leaves a second-order tail width.** The coordinate box above allows every omitted cell to attain each largest residue independently; the actual residues return to their starting values every $12$ steps. Put

$$
\begin{aligned}
\mu&=\frac1{12}\sum_{r=0}^{11}v_r=\frac\beta2=\frac{d_{11}}{24},&
w_j&=\int_0^1\frac{t}{(j+t)^2}\,dt
       =\log\frac{j+1}{j}-\frac1{j+1},\\
s_J&=\sum_{j\ge J}w_j,&
Q_J&=\sum_{j\ge J}v_jw_j.
\end{aligned}
$$

Rational bounds for the common scalar $s_J$ require no evaluation of Euler's constant:

$$
\begin{aligned}
\frac1{2(j+1)(j+2)}&\le w_j\le\frac1{2j(j+1)},\\
\frac1{2(J+1)}&\le s_J\le\frac1{2J},&
\overline s_J&=\frac{2J+1}{4J(J+1)},&
\delta_J&=\frac1{4J(J+1)}.
\end{aligned}
$$

The lower bound uses $(j+t)^2\le(j+1)(j+2)$ and $\int_0^1t\,dt=1/2$. For the upper bound, pair $t$ with $1-t$: since $g(t)=(j+t)^{-2}$ decreases, $\int_0^1(t-1/2)g(t)\,dt\le0$, while $\int_0^1g(t)\,dt=1/[j(j+1)]$. Both bounds telescope, giving the scalar interval's midpoint and half-width.

For coordinates $k=2,3,4$, write

$$
S_{J,k}(m)=\sum_{i=0}^{m-1}(v_{J+i,k}-\mu_k),\qquad
C_{J,k}=\max_{0\le m\le12}|S_{J,k}(m)|.
$$

The zero mean makes $S_{J,k}$ periodic with period $12$. Adding the residues gives the following table, including cutoffs $J$ inside a period.

| $J$ | $C_{J,2}$ | $C_{J,3}$ | $C_{J,4}$ |
| --- | --- | --- | --- |
| Even | $1/4$ | $1/3$ | $1/2$ |
| Odd | $1/4$ | $1/3$ | $3/8$ |

The weights $w_j$ are nonnegative and decrease to zero. One summation by parts gives

$$
\begin{aligned}
Q_{J,k}-\mu_ks_J
 &=\sum_{i\ge0}S_{J,k}(i+1)(w_{J+i}-w_{J+i+1}),\\
|Q_{J,k}-\mu_ks_J|
 &\le C_{J,k}w_J\le r_{J,k}:=\frac{C_{J,k}}{2J(J+1)}.
\end{aligned}
$$

The boundary term is a bounded prefix sum times a weight $w_j$ tending to zero; the nonnegative weight differences sum to $w_J$. This is the first centering underlying the preceding [anchor phase estimate](appendix-m-nyman-gram-certificates.md). Here we retain the common mean direction without using that section's higher-order coordinate estimate from a second centering.

Recenter the anchor and retain the common scalar uncertainty:

$$
\begin{aligned}
\widehat q^{\mathrm{per}}
 &=\sum_{1\le j<J}v_j\left(m_j-\frac1{j+1}\right)
      +\mu\overline s_J,\\
\mathcal Z^{\mathrm{per}}
 &=\sum_{1\le j<J}[-h_jv_j,h_jv_j]
      +[-\delta_J\mu,\delta_J\mu]
      +\prod_{k=2}^4[-r_{J,k},r_{J,k}],\\
q-\widehat q^{\mathrm{per}}&\in\mathcal Z^{\mathrm{per}}.
\end{aligned}
$$

This remains an enclosure: the common scalar, phase remainder, and retained logarithm errors need not vary independently in the actual data. Since $\mu=d_{11}/24$, no direction is added to the table. Replace the three old tail coefficients in $a_1,a_2,a_3$ by $r_{J,2},r_{J,3},r_{J,4}$, respectively, and add $\delta_J/24$ to $a_{11}$; all other logarithm coefficients retain their values. The $76$ chambers and at most $38$ energy comparisons below therefore still apply.

The tail alone now has coordinate half-widths $\mu_k\delta_J+r_{J,k}=O(J^{-2})$. If the retained logarithm intervals also satisfy $h_j\le J^{-3}$, the full new enclosure obeys

$$
\begin{aligned}
|e|&\le\frac1{J^2}\left(\frac{11}{16},\frac{11}{12},
                                    \frac{35}{32}\right)^{\top}
       \quad(e\in\mathcal Z^{\mathrm{per}}),\\
\max_{e\in\mathcal Z^{\mathrm{per}}}e^{\top}\mathsf J_Me
 &\le\frac{23125\,u_M}{9216J^4}\qquad(M\ge4).
\end{aligned}
$$

The first line adds retained errors of at most $(J-1)J^{-3}\beta$ to the four tail segments; the second uses $\mathsf J_M\preceq u_MI$ and the sum of the three rational squares. The positive logarithm series still generates the required intervals in finitely many steps. This gives a fourth-order cutoff budget for anchor energy, without constructing or adding hypotheses on an original trial sequence attaining the sharp constant.

**A second centering makes the tail width cubic.** To reduce the anchor energy further, retain the second centering in the [anchor phase estimate](appendix-m-nyman-gram-certificates.md). For $k=2,3,4$, use $S_{J,k}$ above and put

$$
\begin{aligned}
D_{J,k}&=\frac1k\sum_{m=1}^k S_{J,k}(m),&
T_{J,k}(m)&=\sum_{r=1}^m(S_{J,k}(r)-D_{J,k}),\\
E_{J,k}&=\max_{0\le m\le k}|T_{J,k}(m)|.
\end{aligned}
$$

Both centered prefix sums have period $k$ and return to zero at the end of a period. Adding their entries gives the following rational data; the second column is $J\bmod k$.

| $k$ | residue | $D_{J,k}$ | $E_{J,k}$ |
| --- | --- | --- | --- |
| $2$ | $0$ | $-1/8$ | $1/8$ |
| $2$ | $1$ | $1/8$ | $1/8$ |
| $3$ | $0$ | $-2/9$ | $2/9$ |
| $3$ | $1$ | $1/9$ | $1/9$ |
| $3$ | $2$ | $1/9$ | $2/9$ |
| $4$ | $0$ | $-5/16$ | $5/16$ |
| $4$ | $1$ | $1/16$ | $1/4$ |
| $4$ | $2$ | $3/16$ | $1/4$ |
| $4$ | $3$ | $1/16$ | $5/16$ |

The preceding [Lean anchor tail bound](lean:D5/S3/Observer/Hilbert/NymanAnchorTailPhase.actual_anchor_tail_bound) gives $|Q_{J,k}-\mu_ks_J-D_{J,k}w_J|\le E_{J,k}(w_J-w_{J+1})$. The rational enclosure and geometric conclusions that follow remain manual derivations. Put

$$
\begin{aligned}
c_J&=\frac1{2J}-\frac1{12J^2},&
b_J&=\frac1{2J^2}-\frac2{3J^3},\\
\delta_J^{(2)}&=\frac1{120J^4},&
r_{J,k}^{(2)}&=\frac{E_{J,k}}{J^3}+\frac{3|D_{J,k}|}{4J^4}.
\end{aligned}
$$

The preceding digamma remainder bound gives $|s_J-c_J|\le\delta_J^{(2)}$. Truncating $(1+t/J)^{-2}$ after its linear term and integrating gives $|w_J-b_J|\le3/(4J^4)$. Differentiating the kernel $t/(J+t)^2$ in $J$ and integrating gives $0\le w_J-w_{J+1}\le\int_0^1 2t/J^3\,dt=J^{-3}$. Consequently,

$$
\begin{aligned}
D_J&=(D_{J,2},D_{J,3},D_{J,4})^{\top},\\
\widehat q^{(2)}
 &=\sum_{1\le j<J}v_j\left(m_j-\frac1{j+1}\right)
                  +\mu c_J+D_Jb_J,\\
\mathcal Z^{(2)}
 &=\sum_{1\le j<J}[-h_jv_j,h_jv_j]
   +[-\delta_J^{(2)}\mu,\delta_J^{(2)}\mu]
   +\prod_{k=2}^4[-r_{J,k}^{(2)},r_{J,k}^{(2)}],\\
q-\widehat q^{(2)}&\in\mathcal Z^{(2)}.
\end{aligned}
$$

The correction vector $D_Jb_J$ changes only the midpoint, adding no generator direction. The common scalar error still follows $\mu=d_{11}/24$: replace the three axial tail coefficients by $r_{J,k}^{(2)}$ and add $\delta_J^{(2)}/24$ to $a_{11}$. The direction table and the bound of $38$ energy comparisons below therefore still apply.

If the retained logarithm half-widths satisfy $h_j\le J^{-4}$, the whole enclosure has an explicit sixth-order anchor-energy budget:

$$
\begin{aligned}
|e|&\le\frac1{J^3}\left(\frac{173}{240},\frac{127}{120},
                                  \frac{13}{10}\right)^{\top}
                     \quad(e\in\mathcal Z^{(2)}),\\
\max_{e\in\mathcal Z^{(2)}}e^{\top}\mathsf J_Me
 &\le\frac{191789\,u_M}{57600J^6}\qquad(M\ge4).
\end{aligned}
$$

The retained error is at most $\beta/J^3$; the table bounds both $|D_{J,k}|$ and $E_{J,k}$ by $(1/8,2/9,5/16)$. Using $J^{-4}\le J^{-3}$ and adding the coordinate contributions gives the first line. The second uses $\mathsf J_M\preceq u_MI$ and the sum of the three rational squares. The positive logarithm series still reaches the required half-widths in finitely many steps. This budget neither evaluates the actual logarithm error nor constructs an original trial sequence attaining the sharp constant.

**A third centering gives a fourth-order anchor width (manual derivation).** The second centering above retains the mean correction $D_Jb_J$. Retaining the mean of the periodic prefix $T_{J,k}$ reduces the remaining width by one order. Use $S_{J,k},D_{J,k},T_{J,k}$ above and define

$$
\begin{aligned}
F_{J,k}&=\frac1k\sum_{m=1}^k T_{J,k}(m),&
U_{J,k}(m)&=\sum_{r=1}^m(T_{J,k}(r)-F_{J,k}),\\
G_{J,k}&=\max_{0\le m\le k}|U_{J,k}(m)|.
\end{aligned}
$$

Empty sums are zero. The prefix $U_{J,k}$ also has period $k$ and vanishes at the end of a period. Adding their entries gives the following table; the second column is $J\bmod k$.

| $k$ | residue | $F_{J,k}$ | $G_{J,k}$ |
| --- | --- | --- | --- |
| $2$ | $0$ | $-1/16$ | $1/16$ |
| $2$ | $1$ | $1/16$ | $1/16$ |
| $3$ | $0$ | $-1/9$ | $1/9$ |
| $3$ | $1$ | $0$ | $1/9$ |
| $3$ | $2$ | $1/9$ | $1/9$ |
| $4$ | $0$ | $-5/32$ | $5/32$ |
| $4$ | $1$ | $-3/32$ | $1/4$ |
| $4$ | $2$ | $3/32$ | $5/32$ |
| $4$ | $3$ | $5/32$ | $1/4$ |

Put $\Delta w_j=w_j-w_{j+1}$ and define higher differences recursively. For $r=0,1,2,3$, the kernel derivatives and the fundamental theorem of calculus give

$$
\Delta^r w_J=(r+1)!\int_0^1\int_{[0,1]^r}
 \frac{t}{(J+t+u_1+\cdots+u_r)^{r+2}}\,du\,dt\ge0.
$$

For $r=0$, omit the inner integral. All prefixes are bounded, and the weights and their differences tend to zero. The boundary terms in three summations by parts therefore vanish, giving the exact identity and remainder bound

$$
\begin{aligned}
Q_{J,k}-\mu_ks_J
 &=D_{J,k}w_J+F_{J,k}\Delta w_J
       +\sum_{i\ge0}U_{J,k}(i+1)\Delta^3w_{J+i},\\
|Q_{J,k}-\mu_ks_J-D_{J,k}w_J-F_{J,k}\Delta w_J|
 &\le G_{J,k}\Delta^2w_J\le\frac{3G_{J,k}}{J^4}.
\end{aligned}
$$

The first inequality uses $\sum_{i\ge0}\Delta^3w_{J+i}=\Delta^2w_J$; the second uses $6\int_0^1t\,dt=3$. This step and the enclosures below remain manual derivations, not separately checked in Lean.

Retain the preceding rational approximations $c_J=(2J)^{-1}-(12J^2)^{-1}$ and $b_J=(2J^2)^{-1}-2/(3J^3)$, and put $d_J=b_J-b_{J+1}$. Their stated remainder bounds imply

$$
\begin{aligned}
|s_J-c_J|&\le\delta_J^{(3)}:=\frac1{120J^4},\\
|\Delta w_J-d_J|&\le\frac3{4J^4}+\frac3{4(J+1)^4},\\
r_{J,k}^{(3)}&:=\frac{3G_{J,k}+3|D_{J,k}|/4}{J^4}
       +\frac{3|F_{J,k}|}{4}\left(\frac1{J^4}+\frac1{(J+1)^4}\right).
\end{aligned}
$$

Writing $F_J=(F_{J,k})_{k=2}^4$ gives an entirely rational midpoint and error set:

$$
\begin{aligned}
\widehat q^{(3)}
 &=\sum_{1\le j<J}v_j\left(m_j-\frac1{j+1}\right)
                       +\mu c_J+D_Jb_J+F_Jd_J,\\
\mathcal Z^{(3)}
 &=\sum_{1\le j<J}[-h_jv_j,h_jv_j]
       +[-\delta_J^{(3)}\mu,\delta_J^{(3)}\mu]
       +\prod_{k=2}^4[-r_{J,k}^{(3)},r_{J,k}^{(3)}],\\
q-\widehat q^{(3)}&\in\mathcal Z^{(3)}.
\end{aligned}
$$

The deterministic correction $D_Jb_J+F_Jd_J$ changes only the midpoint. The coordinate segments still follow $d_1,d_2,d_3$, and the common scalar error follows $\mu=d_{11}/24$. Replacing the axial tail coefficients by $r_{J,k}^{(3)}$ and adding $\delta_J^{(3)}/24$ to $a_{11}$ therefore preserves the same $38$ energy comparisons. Fourth order describes the asymptotic rate; it need not give a narrower interval at every small cutoff.

Three centerings give an explicit eighth-order anchor-energy budget. If $h_j\le J^{-5}$, the retained logarithm errors have coordinate half-widths at most $\beta/J^4$. Substituting the phase constants above and $(J+1)^{-4}\le J^{-4}$ gives

$$
\begin{aligned}
|e|&\le\frac1{J^4}\left(\frac{421}{480},\frac{481}{360},
                              \frac{571}{320}\right)^{\top}
                      \quad(e\in\mathcal Z^{(3)}),\\
\mathcal E_M^{(3)}
 &:=\max_{e\in\mathcal Z^{(3)}}e^{\top}\mathsf J_Me
 \le\frac{47597101\,u_M}{8294400J^8}\qquad(M\ge4).
\end{aligned}
$$

The coordinate constants are $\beta_k+\mu_k/120+\max_{J\bmod k}(3G_{J,k}+3|D_{J,k}|/4+3|F_{J,k}|/2)$. The energy bound uses $\mathsf J_M\preceq u_MI$ and the sum of their squares. The preceding positive logarithm series still generates the required half-widths in finitely many steps. This budget does not construct an original trial sequence attaining the sharp constant.

**A convergent rational enclosure of the complete periodic tail.** Repeated centering reduces the remainder as $J$ grows. An alternative refines the complete periodic tail at fixed $J$. This construction also permits $J=1$, with no retained logarithms. First express the weight as a positive Laplace integral and set $x=e^{-\tau}$:

$$
\begin{aligned}
w_j&=\int_0^\infty e^{-j\tau}
             \frac{1-(1+\tau)e^{-\tau}}{\tau}\,d\tau
     =\int_0^1x^{j-1}(1-x)K(x)\,dx,\\
K(x)&=\frac{\int_0^1x^s\,ds-x}{1-x},&
K(0)&=0,&K(1)&=\frac12.
\end{aligned}
$$

The first identity follows from $(j+t)^{-2}=\int_0^\infty\tau e^{-(j+t)\tau}\,d\tau$; nonnegativity permits exchanging the integrals. Endpoint values are continuous extensions. For integers $a\ge1,p\ge2$, put

$$
\begin{aligned}
P_p(x)&=\sum_{r=0}^{p-1}x^r,&
T_{a,p}&=\sum_{n\ge0}w_{a+np}
       =\int_0^1\frac{x^{a-1}K(x)}{P_p(x)}\,dx,\\
Q_J&=\sum_{r=0}^{11}v_{J+r}T_{J+r,12}.
\end{aligned}
$$

The factor $1-x$ cancels against $1-x^p$ in the geometric series, leaving finitely many positive scalar coefficients for the periodic tail. Enclose both the logarithmic kernel and the periodic denominator so that every final integral is a rational polynomial moment.

Define the positive rational numbers

$$
\gamma_n=(-1)^{n+1}\int_0^1\binom{s}{n}\,ds\quad(n\ge1),
\qquad
\gamma_1=\frac12,\quad\gamma_2=\frac1{12},\quad
\gamma_3=\frac1{24},\quad\gamma_4=\frac{19}{720}.
$$

For $0<s<1$, the binomial series for $(1-(1-y)^s)/y$ has positive coefficients. Integrating termwise and letting $y\uparrow1$ gives $\sum_{n\ge1}\gamma_n=1$. Thus, for integers $N\ge0$,

$$
\begin{aligned}
\mathcal U_N(x)&=\frac12-\sum_{m=1}^N\gamma_{m+1}(1-x)^m,&
\mathcal R_N&=\frac12-\sum_{m=1}^N\gamma_{m+1},\\
\mathcal L_N(x)&=\mathcal U_N(x)-\mathcal R_N(1-x)^{N+1},\\
0&\le\mathcal L_N(x)\le K(x)\le\mathcal U_N(x)\le\frac12
                   \qquad(0\le x\le1).
\end{aligned}
$$

The exact omitted term is $\sum_{m>N}\gamma_{m+1}(1-x)^m$, bounded by $\mathcal R_N(1-x)^{N+1}$. Also, $\mathcal L_N\ge\mathcal R_N[1-(1-x)^{N+1}]\ge0$. The upper bounds decrease with $N$, and the lower bounds increase with $N$ because $\mathcal L_{N+1}-\mathcal L_N=\mathcal R_{N+1}x(1-x)^{N+1}\ge0$.

For the periodic denominator, take an integer $L\ge0$ and write

$$
\begin{aligned}
z_p(x)&=1-\frac{P_p(x)}p,&0&\le z_p(x)\le\frac{p-1}p,\\
H_{p,L}^-(x)&=\frac1p\sum_{\ell=0}^Lz_p(x)^\ell,&
H_{p,L}^+(x)&=H_{p,L}^-(x)+z_p(x)^{L+1},\\
0&<H_{p,L}^-(x)\le P_p(x)^{-1}\le H_{p,L}^+(x)\le1.
\end{aligned}
$$

The identities $P_pH_{p,L}^-=1-z_p^{L+1}$ and $P_pH_{p,L}^+-1=z_p^{L+1}(P_p-1)$ prove both bounds directly. The lower bounds increase; the difference between consecutive upper bounds is $z_p^{L+1}(P_p-1)/p\ge0$, so they decrease. Consequently,

$$
\begin{aligned}
b_{a,p}^-(N,L)&=\int_0^1x^{a-1}\mathcal L_N(x)H_{p,L}^-(x)\,dx,\\
b_{a,p}^+(N,L)&=\int_0^1x^{a-1}\mathcal U_N(x)H_{p,L}^+(x)\,dx,\\
b_{a,p}^-(N,L)&\le T_{a,p}\le b_{a,p}^+(N,L),\\
b_{a,p}^+(N,L)-b_{a,p}^-(N,L)
&\le\mathcal R_N\frac{(a-1)!(N+1)!}{(a+N+1)!}
       +\frac1{2a}\left(\frac{p-1}p\right)^{L+1}.
\end{aligned}
$$

For the width estimate, bound the difference of products by $\mathcal R_N(1-x)^{N+1}+z_p(x)^{L+1}/2$ and integrate. Every endpoint is rational: the relevant moment of a polynomial $\sum_i c_ix^i$, for example, is $\sum_i c_i/(a+i)$. The intervals are nested as $N,L$ grow and converge to $T_{a,p}$ at fixed $a,p$, since $0\le\mathcal R_N\le1/2$ and both the factorial ratio and geometric term tend to zero. This supplies convergent precision control, without claiming lower bit complexity or superiority to centering at every small parameter choice.

Take $p=12$ and denote the midpoint and half-width of $b_{J+r,12}^\pm(N,L)$ by $\overline t_r,\kappa_r$. Then

$$
\begin{aligned}
\widehat q^{\mathrm{Lap}}
 &=\sum_{1\le j<J}v_j\left(m_j-\frac1{j+1}\right)
                       +\sum_{r=0}^{11}\overline t_rv_{J+r},\\
\mathcal Z^{\mathrm{Lap}}
 &=\sum_{1\le j<J}[-h_jv_j,h_jv_j]
                       +\sum_{r=0}^{11}[-\kappa_rv_{J+r},\kappa_rv_{J+r}],\\
q-\widehat q^{\mathrm{Lap}}&\in\mathcal Z^{\mathrm{Lap}}.
\end{aligned}
$$

The two half-width families belong to the retained logarithms and the periodic tail, respectively, and use separate indices. Every segment now follows a residue direction: after merging parallel segments, all directions belong to $d_2,\ldots,d_{11}$ in the old table, with zero coefficient for $d_1$. The common kernel correlates the actual coefficients; this remains an enclosure, without asserting independent variation.

**Coupling residue errors through the same kernel (manual derivation).** The interval enclosure permits each residue coefficient to vary separately. At $J=1$, all twelve coefficients instead share one unknown function, so their errors can be coupled without changing the midpoint. Put

$$
\begin{aligned}
B^-&=\mathcal L_NH_{12,L}^-,&
B^+&=\mathcal U_NH_{12,L}^+,\\
B^0&=\frac{B^-+B^+}{2},&
D&=\frac{B^+-B^-}{2},\\
V(x)&=\sum_{r=0}^{11}v_{1+r}x^r,&
q&=\int_0^1V(x)\frac{K(x)}{P_{12}(x)}\,dx,\\
\widehat q^{\mathrm{Lap}}&=\int_0^1V(x)B^0(x)\,dx.
\end{aligned}
$$

The polynomial $D$ is nonnegative. For a partition $\mathcal P$ of $[0,1]$ into intervals $I_1,\ldots,I_m$ with rational endpoints, choose positive rational allocations $t_i$ with $\sum_i t_i=1$ and define

$$
\begin{aligned}
\alpha_i&=\int_{I_i}D(x)\,dx,&
C_i&=\alpha_i\int_{I_i}D(x)V(x)V(x)^{\top}\,dx,\\
C_{\mathcal P}&=\sum_{i=1}^m\frac{C_i}{t_i},&
e&=q-\widehat q^{\mathrm{Lap}},\\
ee^{\top}&\preceq C_{\mathcal P}.
\end{aligned}
$$

To prove the matrix inequality, write $K/P_{12}-B^0=D\xi$ with $|\xi|\le1$, choosing $\xi=0$ wherever $D=0$, and set $e_i=\int_{I_i}VD\xi$. For any real vector $y$, weighted Cauchy gives

$$
\begin{aligned}
(y^{\top}e_i)^2&\le\alpha_i\int_{I_i}D(x)(y^{\top}V(x))^2\,dx
                     =y^{\top}C_iy,\\
(y^{\top}e)^2&\le\sum_i\frac{(y^{\top}e_i)^2}{t_i}
                     \le y^{\top}C_{\mathcal P}y.
\end{aligned}
$$

Thus the same shared error is bounded in every direction. Every $C_i$ and $C_{\mathcal P}$ is rational and positive semidefinite; the integrals are polynomial moments. A panel with zero error width causes no difficulty. For every rational positive semidefinite matrix $W$, taking the trace gives $e^{\top}We\le\operatorname{tr}(WC_{\mathcal P})$. In particular,

$$
\mathcal H_M:=\operatorname{tr}(\mathsf J_MC_{\mathcal P}),\qquad
 e^{\top}\mathsf J_Me\le\mathcal H_M.
$$

After preparing the six distinct entries of $C_{\mathcal P}$, this alternative budget needs one matrix trace for each Gram update. It is an upper bound, not the exact maximum over the shared-error set. Neither a single panel nor arbitrary allocations must improve the interval certificate; retain the smaller certified bound.

A concrete comparison uses $N=L=0$ and the actual $\mathsf J_4$ displayed in [@ex-appm-nyman-spatial-four-generators]. Here

$$
D(x)=\frac{12-2x-x^2-\cdots-x^{11}}{48}.
$$

Split the integral into four panels. The following rational square-root majorants satisfy $\operatorname{tr}(\mathsf J_4C_i)<s_i^2$, as direct polynomial integration shows:

| $i$ | $I_i$ | $s_i$ |
| --- | --- | --- |
| $1$ | $[0,1/4]$ | $90/1000$ |
| $2$ | $[1/4,1/2]$ | $107/1000$ |
| $3$ | $[1/2,3/4]$ | $157/1000$ |
| $4$ | $[3/4,1]$ | $187/1000$ |

Freeze $t_i=s_i/(\sum_j s_j)$, namely $(t_1,t_2,t_3,t_4)=(90,107,157,187)/541$. The interval certificate and the shared-kernel certificate then satisfy

$$
\begin{aligned}
\mathcal H_4
 &<\left(\frac{541}{1000}\right)^2
   =\frac{292681}{1000000}<\frac3{10}\\
 &<\frac{3365097145805036581}{10805126043814502400}
   =\mathcal E_4^{\mathrm{Lap}}.
\end{aligned}
$$

The interval maximum is attained at the vertex exposed by $n=(1,3,-3)$. Both budgets use exactly the same $\widehat q^{\mathrm{Lap}}$ and Gram inverse. The shared-kernel trace itself is approximately $0.29061547$, rounded to eight decimal places. The single-panel trace exceeds $2/5$, and allocating $t_i=1/4$ also gives a larger value than $\mathcal E_4^{\mathrm{Lap}}$: the improvement depends on preserving the local correlations and choosing the allocations. None of these values is the actual anchor error.


**The quartic residue kernel has an exact worst energy (manual derivation).** Begin with the exact worst energy at the first Gram cutoff, then extend it to every cutoff below. For $J=1$, retain the polynomial $D$ above and write

$$
\begin{aligned}
g(x)&=(1-x+x^2)(1-x^2+x^4),&
V(x)&=g(x)Q(x),\\
Q(x)&=\begin{pmatrix}
(1+x^2)(1+x+x^2)/2\\
(1+2x)(1+x)(1+x^2)/3\\
(1+2x+3x^2)(1+x+x^2)/4
\end{pmatrix},\\
\mathcal C_D&=\left\{\int_0^1D(x)V(x)\xi(x)\,dx:
                  \xi:[0,1]\to\mathbb R\text{ measurable},\ |\xi|\le1\right\},&
b_D&=\int_0^1D(x)V(x)\,dx.
\end{aligned}
$$

Both factors of $g$ are at least $3/4$ on $[0,1]$, so $g>0$. Hence the support in any direction $n$ is $\int_0^1Dg|n^{\top}Q|\,dx$: choose $\xi=\operatorname{sgn}(n^{\top}Q)$ to attain it. Its sign changes are governed by a polynomial of degree at most four. For the actual inverse $\mathsf J_4$, an additional positivity removes even this root calculation.

Let $a(x)=(1,x,x^2,x^3,x^4)^{\top}$ and let $U$ be the rational coefficient matrix defined by $Q(x)=Ua(x)$. Direct multiplication gives

$$
C:=U^{\top}\mathsf J_4U
 =\frac19\begin{pmatrix}
18&18&18&6&12\\
18&72&72&78&48\\
18&72&180&150&84\\
6&78&150&146&76\\
12&48&84&76&44
\end{pmatrix}.
$$

Every entry is positive. For $e\in\mathcal C_D$, put $\mu_i=\int_0^1Dg x^i\xi\,dx$ and $\tau_i=\int_0^1Dg x^i\,dx$ for $0\le i\le4$. Then $e=U\mu$, $b_D=U\tau$, and $|\mu_i|\le\tau_i$. Entrywise positivity therefore gives

$$
\begin{aligned}
e^{\top}\mathsf J_4e
 &=\sum_{i,j=0}^4C_{ij}\mu_i\mu_j
 \le\sum_{i,j=0}^4C_{ij}\tau_i\tau_j
 =b_D^{\top}\mathsf J_4b_D,\\
\max_{e\in\mathcal C_D}e^{\top}\mathsf J_4e
 &=b_D^{\top}\mathsf J_4b_D
 =:\mathcal K_D.
\end{aligned}
$$

The choices $\xi\equiv1$ and $\xi\equiv-1$ attain the bound. This proves the maximum over the shared-error set, rather than only a matrix majorant; the true kernel error is one particular member of that set. All five moments and $\mathcal K_D$ are rational for every fixed $N,L$. This first calculation uses the actual $M=4$ inverse; positive semidefiniteness alone does not imply entrywise positivity.

For the preceding $N=L=0$ example, exact integration gives

$$
\begin{aligned}
b_D&=\left(\frac{1670604911}{11174042880},
           \frac{700643407}{4190266080},
           \frac{1224383071}{7449361920}\right)^{\top},\\
\mathcal K_D
 &=\frac{17674711289416249763}{70233319284794265600}
 <\frac{13}{50}<\mathcal H_4<\mathcal E_4^{\mathrm{Lap}}.
\end{aligned}
$$

Here $\mathcal H_4$ uses the four panels and allocations displayed above. The exact shared-set maximum is approximately $0.25165707$, rounded to eight decimal places. This improves the certificate with precisely the same anchor midpoint; it does not evaluate the actual anchor error.

**The same constant signs maximize energy at every Gram cutoff (manual derivation).** Positive semidefinite order controls energies but does not preserve individual off-diagonal entries. To extend the exact identity, put $C_M=U^{\top}\mathsf J_MU$, with indices $0\le i,j\le4$. For integers $4\le s\le M\le t$, define

$$
\begin{aligned}
p_i(s,t)&=(C_s)_{ii}-(C_t)_{ii},&
\ell(s,t)&=\min_{i,j}\left\{(C_t)_{ij}
                          -\frac{p_i(s,t)+p_j(s,t)}2\right\},\\
(C_M)_{ij}&\ge\ell(s,t).
\end{aligned}
$$

Indeed, $0\preceq C_M-C_t\preceq C_s-C_t$. For a positive semidefinite matrix $E$, $|E_{ij}|\le\sqrt{E_{ii}E_{jj}}\le(E_{ii}+E_{jj})/2$. Its diagonal entries here are at most $p_i(s,t)$, giving the stated lower bound without assuming entrywise monotonicity.

One more finite matrix covers every larger cutoff. The Gram tail bound in M.6.3 gives $0\preceq A-A_T\preceq(B/T)I$, where $B=181/144$. Set

$$
\begin{aligned}
L_T&=(A_T+(B/T)I)^{-1},&
p_i^{\mathrm{tail}}&=\bigl[U^{\top}(\mathsf J_T-L_T)U\bigr]_{ii},\\
\ell_T^{\mathrm{tail}}
 &=\min_{i,j}\left\{(C_T)_{ij}
                    -\frac{p_i^{\mathrm{tail}}+p_j^{\mathrm{tail}}}2\right\}.
\end{aligned}
$$

For $M\ge T$, $L_T\preceq\mathsf J_M\preceq\mathsf J_T$. Apply the same entry bound to $U^{\top}(\mathsf J_T-\mathsf J_M)U$ to obtain $(C_M)_{ij}\ge\ell_T^{\mathrm{tail}}$. All matrices in the following table are rational: form $A_m=\sum_{1\le j<m}v_jv_j^{\top}/[j(j+1)]$, invert its three-by-three matrix, and evaluate the displayed minima. The last column gives rational lower bounds, not decimal estimates.

| Cutoffs covered | Quantity evaluated | Lower bound |
| --- | --- | --- |
| $M=4$ | $\min_{i,j}(C_4)_{ij}$ | $666/1000$ |
| $M=5$ | $\min_{i,j}(C_5)_{ij}$ | $660/1000$ |
| $M=6$ | $\min_{i,j}(C_6)_{ij}$ | $596/1000$ |
| $M=7$ | $\min_{i,j}(C_7)_{ij}$ | $756/1000$ |
| $8\le M\le12$ | $\ell(8,12)$ | $187/1000$ |
| $12\le M\le24$ | $\ell(12,24)$ | $202/1000$ |
| $24\le M\le48$ | $\ell(24,48)$ | $381/1000$ |
| $48\le M\le96$ | $\ell(48,96)$ | $468/1000$ |
| $96\le M\le192$ | $\ell(96,192)$ | $510/1000$ |
| $M\ge192$ | $\ell_{192}^{\mathrm{tail}}$ | $116/1000$ |

Thus every entry of $C_M$ exceeds $1/10$ for every integer $M\ge4$. Repeating the nonnegative-moment argument gives, for every fixed nonnegative polynomial width $D$,

$$
\mathcal K_{D,M}:=\max_{e\in\mathcal C_D}e^{\top}\mathsf J_Me
                =b_D^{\top}\mathsf J_Mb_D\qquad(M\ge4).
$$

The two constant signs still attain the maximum, including the degenerate case $D=0$. Once $b_D$ is prepared, each Gram update needs one rational quadratic form. For the same $N=L=0$ midpoint above, exact rational substitution gives $19/100<\mathcal K_{D,192}<1/5<1/4<\mathcal K_{D,4}$; the new value is approximately $0.19517067$, rounded to eight decimal places. This decrease concerns the certified shared-error set, not the unknown actual error.

**One fewer normal plane leaves thirty-one energy comparisons.** Delete $d_1^\perp$ from the old arrangement. The other planes restrict to seven distinct lines in that plane: their last two normal coordinates follow $(1,0),(0,1),(4,3),(8,3),(4,9),(2,3),(8,9)$. Seven central lines have $14$ regions. Adding a plane creates as many regions as its restriction arrangement has, so deletion leaves $76-14=62$ regions, or $31$ antipodal pairs. A direct count gives the same result: the new arrangement has $18$ intersection axes, of which $9,6,3$ belong to $2,3,4$ planes, respectively, hence $2+2[9+2\cdot6+3\cdot3]=62$ regions. Apply the next section's normal construction to $d_2,\ldots,d_{11}$ alone to obtain at most $31$ energy values; vanishing coefficients remain allowed. The old $38$-entry table also remains valid, with extra candidates.

**Constant signs maximize four-dimensional error at every cutoff (manual derivation).** Adding the fifth Nyman function makes the error space four-dimensional and increases the residue period from $12$ to $60$. First compute the exact maximum at the first Gram cutoff, then use uniform positivity to cover every later cutoff. To distinguish these matrices from the three-dimensional ones above, define

$$
\begin{aligned}
v_j^{(5)}&=\left(\frac{j\bmod k}{k}\right)_{k=2}^5,&
A_M^{(5)}&=\sum_{j=1}^{M-1}\frac{v_j^{(5)}(v_j^{(5)})^{\top}}{j(j+1)},&
\mathsf J_M^{(5)}&=(A_M^{(5)})^{-1}\quad(M\ge5),\\
V_5(x)&=\sum_{j=1}^{60}v_j^{(5)}x^{j-1},&
S(x)&=P_3(x)P_4(x)P_5(x),&
g_5(x)&=\frac{P_{60}(x)}{S(x)}.
\end{aligned}
$$

Since $P_3,P_4,P_5$ are pairwise coprime and divide $P_{60}$, $g_5$ is a polynomial. Its numerator and denominator are positive on $[0,1]$, so $g_5>0$. Each coordinate satisfies $V_{5,k}=R_kP_{60}/P_k$, where $R_k(x)=\sum_{r=1}^{k-1}rx^{r-1}/k$. After canceling the common factor, the degree is at most eight:

$$
\begin{aligned}
V_5(x)&=g_5(x)U_5a_8(x),&
a_8(x)&=(1,x,\ldots,x^8)^{\top},\\
U_5&=\operatorname{diag}(1/2,1/3,1/4,1/5)
\begin{pmatrix}
1&2&4&5&6&5&4&2&1\\
1&4&7&10&12&11&8&5&2\\
1&4&10&15&18&17&14&8&3\\
1&4&10&19&25&26&20&11&4
\end{pmatrix},\\
\mathsf J_5^{(5)}&=\frac1{18}
\begin{pmatrix}
252&-36&-180&15\\
-36&360&-144&-150\\
-180&-144&720&-390\\
15&-150&-390&625
\end{pmatrix}.
\end{aligned}
$$

Multiplying the last matrix by the defining four-term Gram sum gives the identity matrix. Put $C_5=U_5^{\top}\mathsf J_5^{(5)}U_5$. Its row minima give a finite rational positivity certificate:

$$
\left(\min_{0\le j\le8}(C_5)_{ij}\right)_{i=0}^8
 =\frac1{18}(21,72,108,108,123,81,54,27,21)^{\top}.
$$

In particular, every entry is at least $7/6$, so $V_5(x)^{\top}\mathsf J_5^{(5)}V_5(y)>0$ for every $x,y\in[0,1]$. This uses the actual inverse and its coefficients; positive semidefiniteness alone does not imply it.

Now allow any nonnegative integrable width $D$ and define

$$
\begin{aligned}
\mathcal C_D^{(5)}&=\left\{\int_0^1D(x)V_5(x)\xi(x)\,dx:
                 \xi\text{ measurable},\ |\xi|\le1\right\},&
b_D^{(5)}&=\int_0^1D(x)V_5(x)\,dx,\\
\mu_i&=\int_0^1Dg_5x^i\xi\,dx,&
\tau_i&=\int_0^1Dg_5x^i\,dx\quad(0\le i\le8).
\end{aligned}
$$

As in three dimensions, $e=U_5\mu$, $b_D^{(5)}=U_5\tau$ and $|\mu_i|\le\tau_i$. Hence

$$
e^{\top}\mathsf J_5^{(5)}e
 \le\sum_{i,j=0}^8(C_5)_{ij}\tau_i\tau_j
 =(b_D^{(5)})^{\top}\mathsf J_5^{(5)}b_D^{(5)},\qquad
\max_{e\in\mathcal C_D^{(5)}}e^{\top}\mathsf J_5^{(5)}e
 =(b_D^{(5)})^{\top}\mathsf J_5^{(5)}b_D^{(5)}.
$$

Constant signs $\xi\equiv\pm1$ attain equality. If $D$ is not zero almost everywhere, every summand in the difference is nonnegative, and equality forces $|\mu_0|=\tau_0$. Since $g_5>0$, this forces $\xi$ to have one constant sign almost everywhere for the measure $D(x)\,dx$. Thus the maximizing vectors are exactly $\pm b_D^{(5)}$.

Use $p=60$ in the preceding Laplace endpoints and take $D=(\mathcal U_NH_{60,L}^+-\mathcal L_NH_{60,L}^-)/2$. The width is then a rational polynomial and the maximum is rational. The actual anchor and the midpoint of these same endpoints satisfy

$$
q^{(5)}=\int_0^1V_5\frac{K}{P_{60}}\,dx,\qquad
\widehat q^{(5)}=\frac12\int_0^1V_5
 (\mathcal U_NH_{60,L}^++\mathcal L_NH_{60,L}^-)\,dx,\qquad
q^{(5)}-\widehat q^{(5)}\in\mathcal C_D^{(5)}.
$$

Already the coarsest choice $N=L=0$ gives an explicit check:

$$
\begin{aligned}
D_0(x)&=\frac{60-2x-\sum_{r=2}^{59}x^r}{240},\\
b_{D_0}^{(5)}&=\frac1{240}\sum_{j=1}^{60}v_j^{(5)}
 \left(\frac{60}{j}-\frac2{j+1}-\sum_{r=2}^{59}\frac1{j+r}\right),\\
\frac{447}{500}&<(b_{D_0}^{(5)})^{\top}\mathsf J_5^{(5)}b_{D_0}^{(5)}
 <\frac{179}{200}.
\end{aligned}
$$

The exact rational value is approximately $0.89474832$, rounded to eight decimal places. This maximum concerns the whole shared set; the true kernel error is one member of it. The following argument gives an exact maximum of the same form at every later cutoff.

**Uniform positivity in four dimensions (manual derivation).** The first-cutoff calculation extends to an exact certificate for every update. Put

$$
\begin{aligned}
C_M^{(5)}&=U_5^{\top}\mathsf J_M^{(5)}U_5,&
B_5&=\sum_{k=2}^5\left(\frac{k-1}{k}\right)^2=\frac{6829}{3600},\\
A^{(5)}&=\sum_{j=1}^{\infty}\frac{v_j^{(5)}(v_j^{(5)})^{\top}}{j(j+1)},&
0&\preceq A^{(5)}-A_T^{(5)}\preceq\frac{B_5}{T}I.
\end{aligned}
$$

The tail bound follows from $\lVert v_j^{(5)}\rVert_2^2\le B_5$ and $\sum_{j\ge T}1/[j(j+1)]=1/T$. The matrix $A_5^{(5)}$ is positive definite because the first four residue vectors are linearly independent; every subsequent addition is positive semidefinite. In the endpoint definitions of $p_i(s,t),\ell(s,t),L_T,\ell_T^{\mathrm{tail}}$ above, substitute $U_5,A_M^{(5)},\mathsf J_M^{(5)},B_5$, respectively, and use indices $0\le i,j\le8$. Denote the resulting bounds by $\ell_5(s,t)$ and $\ell_5^{\mathrm{tail}}(T)$. The same positive semidefinite enclosure proves the entry bounds without assuming that coefficients are monotone in the cutoff.

| Cutoffs covered | Quantity evaluated | Strict lower bound |
| --- | --- | --- |
| $5\le M\le15$ | $\min_{5\le m\le15}\min_{i,j}(C_m^{(5)})_{ij}$ | $1048/1000$ |
| $16\le M\le24$ | $\ell_5(16,24)$ | $435/1000$ |
| $24\le M\le48$ | $\ell_5(24,48)$ | $242/1000$ |
| $48\le M\le96$ | $\ell_5(48,96)$ | $965/1000$ |
| $96\le M\le192$ | $\ell_5(96,192)$ | $982/1000$ |
| $192\le M\le384$ | $\ell_5(192,384)$ | $991/1000$ |
| $M\ge384$ | $\ell_5^{\mathrm{tail}}(384)$ | $551/1000$ |

Each row uses only the defining finite rational Gram sums, four-by-four inverses and nine-by-nine coefficient matrices; the final row inverts $A_{384}^{(5)}+(B_5/384)I$. Thus this finite table covers every integer $M\ge5$ and gives $(C_M^{(5)})_{ij}>1/5$. Since $g_5>0$ and the coordinates of $a_8$ are nonnegative, the actual kernel is strictly positive throughout $[0,1]^2$ as well.

For every fixed nonnegative integrable width $D$, the preceding nonnegative-moment argument and equality conditions therefore hold at every cutoff:

$$
\begin{aligned}
\mathcal K_{D,M}^{(5)}
 &:=\max_{e\in\mathcal C_D^{(5)}}e^{\top}\mathsf J_M^{(5)}e
   =(b_D^{(5)})^{\top}\mathsf J_M^{(5)}b_D^{(5)}\quad(M\ge5),\\
\mathcal K_{D,M}^{(5)}
 &\downarrow(b_D^{(5)})^{\top}(A^{(5)})^{-1}b_D^{(5)}.
\end{aligned}
$$

If $D$ is not zero almost everywhere, the maximizing vectors remain exactly $\pm b_D^{(5)}$; for $D=0$ the set is the zero vector. The same two vectors attain the limit: the inverses converge continuously, so take limits for each fixed error and use constant signs to attain the bound. Once $b_D^{(5)}$ is prepared, each Gram update needs one rational quadratic form. For the same $D_0$ and midpoint, exact substitution gives

$$
\frac7{10}<\mathcal K_{D_0,384}^{(5)}<\frac{701}{1000}
 <\frac{447}{500}<\mathcal K_{D_0,5}^{(5)}.
$$

The new maximum is approximately $0.70016145$, rounded to eight decimal places. Monotonicity keeps the width and midpoint fixed; increasing precision still requires recomputing the midpoint and solve energy. This is a manual exact maximization over the shared-error set, not a measurement of the actual anchor error or an independent RH proof. The $31$- and $38$-comparison tables above still apply only to $K=4$.

## M.6.2 Enumerating every vertex through normal planes

View the polytope using a normal vector $n$ paired with its error vectors. If $d_i^{\top}n\ne0$ for every $i$, its unique support point is

$$
\sigma_i=\operatorname{sgn}(d_i^{\top}n),\qquad
z_\sigma=\sum_{i=1}^{11}\sigma_i a_id_i,\qquad
\max_{e\in\mathcal Z}n^{\top}e
      =\sum_{i=1}^{11}a_i|d_i^{\top}n|.
$$

The signs can therefore change only when a plane $d_i^{\perp}$ is crossed. These planes divide normal space into finitely many open chambers. Each chamber gives a vertex. Conversely, every vertex has an open set of exposing normals, within which all the planes can be avoided, so every vertex occurs. When some $a_i=0$, different chambers may give the same vertex. When all $a_i>0$, chambers and vertices correspond bijectively: changing any generator sign strictly decreases the support value for a normal in the original chamber.

No floating-point angles or guessed feasible signs are needed. The following rational construction gives the complete chamber sign table $\Sigma$.

1. Take the cross product of each pair of distinct directions, remove the common divisor, and make its first nonzero coordinate positive. This gives an unoriented intersection line $\mathbb R\ell$. Put $I(\ell)=\{i:d_i^{\top}\ell=0\}$.
2. In the transverse plane $\ell^\perp$, the boundary rays are $\pm(\ell\times d_i)$ for $i\in I(\ell)$. Choose a nonzero rational vector $p\perp\ell$ and use $(p^{\top}b,(\ell\times p)^{\top}b)$ as planar coordinates. Split into upper and lower half-planes, then sort by determinant signs to obtain the cyclic ray order. For adjacent ray representatives $b,b'$, put $t=b+b'$. There are at least two distinct boundary lines, so the sector angle is strictly below $\pi$ and $t$ lies in its interior.
3. For each of $w=\ell,-\ell$, choose the positive rational number

$$
\epsilon=\min\left(
 \{1\}\cup
 \left\{\frac{|d_k^{\top}w|}{2|d_k^{\top}t|}:
                 k\notin I(\ell),\ d_k^{\top}t\ne0\right\}\right).
$$

The normal $n=w+\epsilon t$ lies on none of the planes. For planes containing the intersection line, the interior position of $t$ determines the sign; for every other plane, the perturbation is at most half the absolute original pairing. Collect and deduplicate the sign vectors of these $n$.

Why does sampling near intersection lines suffice? The three coordinate planes already belong to the arrangement, so the closure of every chamber lies in a closed orthant and is a full-dimensional pointed polyhedral cone. It has at least one extreme ray, lying on the intersection of two independent planes. Near that ray, the chamber corresponds to an open transverse sector, exactly the object sampled above. Every sample lies in an open chamber and every chamber is sampled, proving completeness.

For these eleven directions, pairwise cross products give exactly the following $23$ unoriented intersection lines. The second column lists every plane containing that line, making the coincidences directly checkable.

| $\ell^{\top}$ | $I(\ell)$ |
| --- | --- |
| $(0,0,1)$ | $\{1,2\}$ |
| $(0,1,0)$ | $\{1,3,6,9\}$ |
| $(0,3,-8)$ | $\{1,7\}$ |
| $(0,3,-4)$ | $\{1,4,5\}$ |
| $(0,3,-2)$ | $\{1,10\}$ |
| $(0,9,-8)$ | $\{1,11\}$ |
| $(0,9,-4)$ | $\{1,8\}$ |
| $(1,-3,2)$ | $\{4,10,11\}$ |
| $(1,0,-2)$ | $\{2,4,7,9\}$ |
| $(1,0,0)$ | $\{2,3,5,10\}$ |
| $(1,3,-2)$ | $\{8,9,10\}$ |
| $(2,-3,0)$ | $\{3,4,8\}$ |
| $(2,-3,4)$ | $\{5,7\}$ |
| $(2,3,-4)$ | $\{5,9,11\}$ |
| $(3,-3,-2)$ | $\{4,6\}$ |
| $(3,-3,2)$ | $\{7,10\}$ |
| $(3,0,-2)$ | $\{2,6,8,11\}$ |
| $(3,3,-2)$ | $\{6,10\}$ |
| $(4,-3,0)$ | $\{3,7,11\}$ |
| $(4,3,-4)$ | $\{5,8\}$ |
| $(5,-3,-2)$ | $\{7,8\}$ |
| $(6,-3,-4)$ | $\{6,7\}$ |
| $(6,3,-4)$ | $\{5,6\}$ |

There are $13$ lines contained in two planes, $6$ in three planes, and $4$ in four planes. When planes are added one at a time, each distinct line cut out on the new plane by earlier planes adds two chambers. A final intersection line contained in $m_\ell=|I(\ell)|$ planes is counted $m_\ell-1$ times. Hence

$$
|\Sigma|=2+2\sum_\ell(m_\ell-1)
        =2+2(13+2\cdot6+3\cdot4)=76.
$$

This is the exact chamber count for the fixed direction arrangement. Once $\Sigma$ has been generated, changing $J$ changes only the coefficients $a_i$. If all nonaxial coefficients are positive as well, the polytope has exactly $76$ vertices; otherwise its vertex count cannot increase.

## M.6.3 Thirty-eight energies and finite stopping

Let $W$ be any rational symmetric positive semidefinite matrix. A convex quadratic form attains a maximum at a vertex of a polytope. Since $z_{-\sigma}=-z_\sigma$, only the $38$ representatives in $\Sigma_+=\{\sigma\in\Sigma:\sigma_1=1\}$ are needed:

$$
\max_{e\in\mathcal Z}e^{\top}We
       =\max_{\sigma\in\Sigma_+}z_\sigma^{\top}Wz_\sigma.
$$

Zero coefficients, coincident vertices, and singular $W$ do not affect the identity. Grouping modulo $12$ takes $O(J)$ rational arithmetic operations. Once the fixed sign table and vertices are prepared, each change of $W$ requires at most $38$ rational energy comparisons. This counts arithmetic operations, without giving a bound in the input bit length.

For application to the actual Gram inverse from the preceding section, put

$$
\begin{aligned}
A_M&=\sum_{1\le j<M}\frac{v_jv_j^{\top}}{j(j+1)},&
A&=\sum_{j\ge1}\frac{v_jv_j^{\top}}{j(j+1)},&
\mathsf J_M&=A_M^{-1},\\
\mathcal E_M^{\mathrm{sp}}
 &:=\max_{\sigma\in\Sigma_+}
                     z_\sigma^{\top}\mathsf J_Mz_\sigma,&
\varepsilon&:=\sum_{i=1}^{11}a_i|d_i|.
\end{aligned}
$$

Here $M\ge4$. The first three residue rows have determinant $1/4$, so $A_4$ is positive definite. Keeping $J,m_j,h_j,\widehat q,\mathcal Z$ fixed, inverse order and limits of finitely many terms give

$$
\begin{aligned}
(q-\widehat q)^{\top}A^{-1}(q-\widehat q)
 &\le\mathcal E_M^{\mathrm{sp}}
 \le\max_{|e|\le\varepsilon}e^{\top}\mathsf J_Me,\\
\mathcal E_{M+1}^{\mathrm{sp}}
 &\le\mathcal E_M^{\mathrm{sp}},&
\mathcal E_M^{\mathrm{sp}}
 &\downarrow\mathcal E_\infty^{\mathrm{sp}}
 :=\max_{e\in\mathcal Z}e^{\top}A^{-1}e.
\end{aligned}
$$

The finite-stopping budget also carries over directly. Take a rational $g>0$ with $A_4\succeq gI$ and define

$$
\begin{aligned}
B&=\|\beta\|_{\ell^2}^2=\frac{181}{144},&
u_M&=\min\{1/g,\operatorname{tr}\mathsf J_M\},\\
\mathcal F_M&=\widehat q^{\top}\mathsf J_M\widehat q,&
\vartheta_M&=\frac{Bu_M}{M},&
\mathcal S_M^{\mathrm{sp}}
 &=\mathcal E_M^{\mathrm{sp}}+\vartheta_M\mathcal F_M .
\end{aligned}
$$

Let $\mathsf B=[e_k^{(4)}-e_1^{(4)}/k]_{k=2}^4$, $r_M=e_1^{(4)}-\mathsf B\mathsf J_M\widehat q$, and $a=(1,1/2,1/3,1/4)^{\top}$. Then $a^{\top}r_M=1$. The preceding energy splitting bounds anchor error and omitted Gram energy separately, so the normalized direction of minimum norm $w_*$ satisfies

$$
\|T_4r_M-w_*\|_2^2\le\mathcal S_M^{\mathrm{sp}},
\qquad
\mathcal S_M^{\mathrm{sp}}\downarrow
                     \mathcal E_\infty^{\mathrm{sp}}.
$$

Indeed, $0\preceq A-A_M\preceq(B/M)I\preceq\vartheta_MA_M$, so the two terms from the splitting are bounded by $\mathcal E_M^{\mathrm{sp}}$ and $\vartheta_M\mathcal F_M$. All three quantities $\mathcal E_M^{\mathrm{sp}},u_M,\mathcal F_M$ are nonincreasing, while $u_M\le1/g$ and $\vartheta_M\to0$, giving monotonicity and the limit.

If a rational tolerance $\eta>0$ and some $M_0\ge4$ satisfy $\Delta_0:=\eta^2-\mathcal E_{M_0}^{\mathrm{sp}}>0$, then every integer cutoff satisfying the following bounds passes:

$$
M\ge M_0,\qquad
M\ge\frac{Bu_{M_0}\mathcal F_{M_0}}{\Delta_0}
\quad\Longrightarrow\quad
\mathcal S_M^{\mathrm{sp}}\le\eta^2.
$$

Whenever $\eta^2>\mathcal E_\infty^{\mathrm{sp}}$, such a finite $M_0$ exists. It is the computable certificate that stops; the actual error need not decrease at each step. Changing the anchor or its error set requires recomputing the certificate.

The periodic-mean enclosure uses the same proof: keep $J,m_j,h_j,\widehat q^{\mathrm{per}},\mathcal Z^{\mathrm{per}}$ fixed, generate $z_\sigma$ with its new coefficients, and recompute $\mathcal F_M$. This gives $\mathcal E_M^{\mathrm{per}}$ and $\mathcal S_M^{\mathrm{per}}$ with the same monotonicity and stopping bound under a strict margin. In particular, if $h_j\le J^{-3}$ and

$$
J^4>\frac{23125\,u_4}{9216\eta^2},
$$

then $M_0=4$ already has a positive anchor margin, and the finite Gram-cutoff budget above ensures stopping. The anchor has changed, so the old $\mathcal F_M$ cannot be reused.

The twice-centered enclosure works in the same way: fix $\widehat q^{(2)},\mathcal Z^{(2)}$, define $\mathcal E_M^{(2)},\mathcal S_M^{(2)}$ from its coefficients, and recompute $\mathcal F_M$. If $h_j\le J^{-4}$ and

$$
J^6>\frac{191789\,u_4}{57600\eta^2},
$$

then $M_0=4$ has a strictly positive margin, so the monotonicity and finite-stopping budget above apply. Changing the anchor precision requires restarting this argument with the new fixed data.

For three centerings, fix $\widehat q^{(3)},\mathcal Z^{(3)}$ and recompute $\mathcal F_M$ with the new midpoint. The same argument gives monotonicity and the finite-stopping bound for $\mathcal S_M^{(3)}=\mathcal E_M^{(3)}+\vartheta_M\mathcal F_M$. If $h_j\le J^{-5}$ and

$$
J^8>\frac{47597101\,u_4}{8294400\eta^2},
$$

then $M_0=4$ already has a strictly positive anchor margin, and the Gram-cutoff budget above ensures stopping. Increasing the anchor precision requires restarting with the new fixed data.

The complete periodic-tail construction uses the same stopping argument: fix $J,N,L$, the retained logarithm intervals, and $\widehat q^{\mathrm{Lap}},\mathcal Z^{\mathrm{Lap}}$; define $\mathcal E_M^{\mathrm{Lap}}$ using at most $31$ entries and recompute $\mathcal F_M$ with the new midpoint. In particular, take $J=1$, with no retained logarithm error. Put

$$
D_{N,L}=\frac{\mathcal R_N}{N+2}+\frac12\left(\frac{11}{12}\right)^{L+1}.
$$

Every periodic-coefficient interval has width at most $D_{N,L}$. Since $\sum_{r=0}^{11}v_{1+r}=6\beta$, each error satisfies $|e|\le3\beta D_{N,L}$, giving

$$
\mathcal E_4^{\mathrm{Lap}}\le\frac{181}{16}u_4D_{N,L}^2.
$$

For any fixed positive rational tolerance $\eta$, increase $N,L$ until the right side is strictly below $\eta^2$. This supplies a positive margin at $M_0=4$; then fix that anchor and use the existing Gram-cutoff budget to ensure finite stopping. Anchor precision now converges at a fixed cell cutoff. Comparing this scheme with centering changes both the midpoint and the error set, so the old solve energy cannot be reused, and enclosure energy is not the actual error.

For the shared-kernel alternative at $J=1$, also freeze the rational partition and positive allocations. Since $C_{\mathcal P}\succeq0$ is fixed, inverse order makes $\mathcal H_M$ nonincreasing, and it converges to $\operatorname{tr}(A^{-1}C_{\mathcal P})$. Define

$$
\begin{aligned}
\mathcal E_M^{\mathrm{shared}}
 &:=\min\{\mathcal E_M^{\mathrm{Lap}},\mathcal H_M\},&
\mathcal S_M^{\mathrm{shared}}
 &:=\mathcal E_M^{\mathrm{shared}}+\vartheta_M\mathcal F_M,\\
\mathcal E_M^{\mathrm{shared}}
 &\downarrow\min\{\mathcal E_\infty^{\mathrm{Lap}},
                    \operatorname{tr}(A^{-1}C_{\mathcal P})\},&
\mathcal S_M^{\mathrm{shared}}
 &\downarrow\mathcal E_\infty^{\mathrm{shared}}.
\end{aligned}
$$

Here $\mathcal E_\infty^{\mathrm{shared}}$ denotes the minimum in the preceding line. Both energy bounds control the same actual anchor error, so the energy splitting and finite-stopping argument apply with $\mathcal E_M^{\mathrm{shared}}$ in place of $\mathcal E_M^{\mathrm{sp}}$. Use the same formula for the Gram cutoff with $\Delta_0=\eta^2-\mathcal E_{M_0}^{\mathrm{shared}}>0$. The limiting value is a certified upper bound, not necessarily the actual energy or the exact shared-error maximum. The original precision guarantee still applies because the minimum cannot exceed $\mathcal E_M^{\mathrm{Lap}}$. Altering $N,L$ changes the midpoint and requires recomputing $\mathcal F_M$; changing the partition or allocations also requires fixing the new data before invoking monotonicity.


For the same fixed $D$, the exact maximum $\mathcal K_{D,M}$ is no greater than either previous budget: the interval enclosure contains $\mathcal C_D$, and the panel matrix bound applies to every member of $\mathcal C_D$. Replace the fixed first-cutoff cap by the current maximum and define

$$
\begin{aligned}
\mathcal E_M^{\mathrm{pos}}
 &:=\mathcal K_{D,M},&
\mathcal S_M^{\mathrm{pos}}
 &:=\mathcal E_M^{\mathrm{pos}}+\vartheta_M\mathcal F_M,\\
\mathcal S_M^{\mathrm{pos}}
 &\downarrow b_D^{\top}A^{-1}b_D.
\end{aligned}
$$

With the anchor fixed, inverse order makes $\mathcal K_{D,M}$ nonincreasing, and $A_M\to A$ gives its stated limit. Use the same finite-stopping formula with $\Delta_0=\eta^2-\mathcal E_{M_0}^{\mathrm{pos}}>0$. The limiting anchor term is the exact maximum over $\mathcal C_D$ in the $A^{-1}$ energy; it need not be the actual error. As $N,L\to\infty$, $\int_0^1D\,dx\to0$, so the five nonnegative moments and $\mathcal K_D$ tend to zero, eventually providing a positive anchor margin for every positive tolerance. After changing precision, recompute the midpoint and $\mathcal F_M$, then fix the data before using the stopping formula.


::: {.example #ex-appm-nyman-spatial-four-generators title="Tail enclosures for the same Gram matrix (Manual derivation)"}
Take $J=2$, $m_1=49/72$, and $h_1=1/72$. The positive logarithm series gives $2/3\le\log2\le25/36$, validating these parameters. Only the three tail coordinate segments and one logarithm segment are nonzero, giving exactly $14$ geometric vertices, or $7$ antipodal pairs. The actual matrix and maximum are

$$
\begin{aligned}
\mathsf J_4&=
 \begin{pmatrix}
14&-2&-28/3\\
-2&20&-44/3\\
-28/3&-44/3&248/9
\end{pmatrix},&
\varepsilon&=\left(\frac{19}{144},\frac{37}{216},
                                  \frac{55}{288}\right)^{\top},\\
z_*&=\left(\frac{19}{144},\frac{37}{216},
                                 -\frac{53}{288}\right)^{\top},&
\mathcal E_4^{\mathrm{sp}}
 &=z_*^{\top}\mathsf J_4z_*=\frac{7909}{2592}
   <\frac{18517}{5832}
    =\max_{|e|\le\varepsilon}e^{\top}\mathsf J_4e .
\end{aligned}
$$

Their difference is $2887/23328$. This compares two certified sets using the same anchor midpoint; it does not determine the actual logarithm error. The general table remains correct, but deduplication leaves only $7$ energy values to compare here.

With the same $J=2,m_1,h_1$, the periodic-mean construction instead uses the tail midpoint $\mu\overline s_2=5\mu/24$. It has five nonzero generating segments, $22$ vertices, and $11$ antipodal pairs. Exact arithmetic gives

$$
\begin{aligned}
\widehat q^{\mathrm{per}}
 &=\left(\frac{41}{288},\frac7{54},\frac{71}{576}\right)^{\top},&
\varepsilon^{\mathrm{per}}
 &=\left(\frac{11}{288},\frac5{108},\frac{35}{576}\right)^{\top},\\
 z_*^{\mathrm{per}}
 &=\left(\frac5{288},\frac1{54},-\frac{31}{576}\right)^{\top},&
\mathcal E_4^{\mathrm{per}}
 &=\frac{157}{1152}<\frac{13241}{46656}
   =\max_{|e|\le\varepsilon^{\mathrm{per}}}e^{\top}\mathsf J_4e.
\end{aligned}
$$

The same data in the twice-centered formula give

$$
\begin{aligned}
\widehat q^{(2)}
 &=\left(\frac{41}{288},\frac{61}{432},\frac5{36}\right)^{\top},&
\varepsilon^{(2)}
 &=\left(\frac{329}{11520},\frac{653}{17280},
                          \frac{1007}{23040}\right)^{\top},\\
\mathcal E_4^{(2)}
 &=\frac{8761987}{66355200}
   <\frac{23895217}{149299200}
    =\max_{|e|\le\varepsilon^{(2)}}e^{\top}\mathsf J_4e.
\end{aligned}
$$

One maximizing point is $z=(-163/5760,-647/17280,847/23040)^{\top}$. The coordinate box on the right uses the same midpoint as $\mathcal Z^{(2)}$; their difference is $3344597/119439360$. This example substitutes the actual half-width directly.

Each correlated-enclosure versus box comparison uses the same midpoint. Comparing different tail schemes changes both the tail midpoint and the error set, so it does not describe an improvement for the old candidate vector at an unchanged midpoint. Every number remains a worst-case enclosure energy, not the actual anchor error.

:::

The three-dimensional geometry removes exponential enumeration of individual logarithm signs from the finite anchor calculation while retaining directions and stopping budgets. In the [rational balancing construction](appendix-m-nyman-gram-certificates.md), it replaces only the anchor term of a finite direction certificate. An original trial sequence attaining the sharp constant, an independent RH proof, and simplicity of zeros each still require their own additional arguments.
