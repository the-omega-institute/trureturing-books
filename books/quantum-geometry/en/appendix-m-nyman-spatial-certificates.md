# M.6 Spatial Nyman error geometry with 38 energy comparisons {#sec-appm-nyman-spatial-certificates}

[Projection balancing and rational certificates](appendix-m-nyman-gram-certificates.md) retain shared logarithm errors as a sum of segments, but enumerating their signs individually costs exponentially many choices as the cutoff grows. Here we use the actual $K=4$ Nyman basis: the errors lie in three dimensions, while every logarithm generator follows one of finitely many residue directions. Merging these segments and viewing the polytope through its supporting planes reduces every anchor cutoff to at most $38$ energy comparisons.

Everything below is a **manual derivation, not separately checked in Lean**; it uses neither RH, external GRH, nor simplicity of zeros. Exactness concerns the entire certified error set, whose worst value need not equal the unknown actual anchor error.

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

::: {.example #ex-appm-nyman-spatial-four-generators title="Two tail enclosures for the same Gram matrix (Manual derivation)"}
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

The box on the right uses the same new midpoint as the new correlated enclosure. Comparison with the previous $7909/2592$ changes both the tail midpoint and the error set; it does not describe an improvement for the old candidate vector at an unchanged midpoint. Every number remains a worst-case enclosure energy, not the actual anchor error.

:::

The three-dimensional geometry removes exponential enumeration of individual logarithm signs from the finite anchor calculation while retaining directions and stopping budgets. In the [rational balancing construction](appendix-m-nyman-gram-certificates.md), it replaces only the anchor term of a finite direction certificate. An original trial sequence attaining the sharp constant, an independent RH proof, and simplicity of zeros each still require their own additional arguments.
