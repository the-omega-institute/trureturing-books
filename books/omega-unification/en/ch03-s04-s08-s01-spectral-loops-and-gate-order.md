# Spectral Loops and Native Gate Order

<a id="mirror-minimal-arc-four-marker-loop-phase"></a>

**Can four adjacent fringe measurements put a lower bound on a loop phase?** `MODEL` Add a fourth direction to the [three-marker experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-minimal-arc-clock-compatibility-overlap). In the order $e_1,e_2,-e_1,-e_2$, assign each direction a normalized pure marker $\psi_j$. Each pair of opposite markers is orthogonal. The four adjacent overlaps $g_j=\langle\psi_j,\psi_{j+1}\rangle$, with indices modulo four, have common modulus $v>0$. Use a principal value for the phase $\Phi=\arg\prod_j g_j$ of the four-point Bargmann product. Changing the phase convention of any marker leaves the product invariant.

`ARGUED` Rephase the four markers so that every adjacent overlap is $v e^{i\Phi/4}$. The resulting Gram matrix is circulant. Its Fourier modes have eigenvalues $1\pm2v\cos(\Phi/4)$ and $1\pm2v\sin(\Phi/4)$. Positive semidefiniteness suffices to realize a Gram matrix by four vectors, giving the precise feasible region

$$
 v\le\frac{1}{2\cos(|\Phi|/4)},\qquad |\Phi|\le\pi .
$$

For measured common visibility $v>1/2$, the four fringe contrasts alone yield $|\Phi|\ge4\arccos(1/(2v))$ under the stated calibrations. At zero loop phase the greatest possible $v$ is $1/2$, with a rank-three Gram matrix at equality. Measuring $v=1/\sqrt2$ forces phase $\pi$ modulo $2\pi$. The two-mode markers $\psi_j=(|0\rangle+i^j|1\rangle)/\sqrt2$ achieve it with adjacent-overlap product $-1/4$. This loop quantity uses the coherent readouts of four markers and requires calibrated orthogonality of the two opposite pairs.

<a id="mirror-minimal-arc-rh-spectral-marker-loop"></a>

**Can changing the observation delays reverse a loop phase when all four directions carry the same zero spectrum?** `MODEL` Take the two-mode markers $\psi_j=(|0\rangle+i^j|1\rangle)/\sqrt2$ from the [four-direction experiment](#mirror-minimal-arc-four-marker-loop-phase) and add a spectral register. Using the book's [@thm-ou-ch03-imported-rh], retain the first $H\ge1$ conjugate pairs or the full spectrum. The pair at positive ordinate $\gamma_j$ has weight $w_j=2/(1+\gamma_j^2)$, divided equally between the signs and normalized over the retained pairs to give $\mu_H$. In $L^2(\mu_H)$ put $\chi_t(\Gamma)=e^{i\Gamma t}$. The real even transform $M_H(t)=\mathbb E_{\mu_H}\cos(\Gamma t)$ gives $\langle\chi_a,\chi_b\rangle=M_H(b-a)$. Prepare $\psi_j\otimes\chi_{t_j}$ on direction $j$ and use the same cutoff around the loop. The $t_j$ are calibrated delays on the spectral register.

`ARGUED` Put $s=3/20$. The delays $(0,s,0,s)$ give four-point Bargmann product $-M_H(s)^4/4$. Changing the delays to $(0,s,2s,3s)$ gives $-M_H(s)^3M_H(3s)/4$ because the closing delay difference is $-3s$. Both opposite-direction overlaps stay zero. `CERT` Every nonempty prefix and the full spectrum satisfy $M_H(s)<-0.19$ and $M_H(3s)>0.12$. The first product is negative with magnitude above $0.0003258$, and the second is positive with magnitude above $0.0002057$. Their loop phases are $\pi$ and $0$ modulo $2\pi$.

For verification, enclose each of the first $10142$ tabulated positive ordinates within $3\cdot10^{-9}$. Using outward rounding accumulate $Z_n=\sum_{j\le n}w_j$ and the two sums $\sum_{j\le n}w_j\cos(t\gamma_j)$. Dividing for every prefix gives $M_n(s)<-0.20960$ and $M_n(3s)>0.14030$. For longer prefixes and the full spectrum, use the [total spectral mass bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four) $Z_\infty<0.04614$. Enlarge each numerator by $[-R,R]$, where $R=0.04614-\inf Z_{10142}<0.000271$, and divide by $[\inf Z_{10142},0.04614]$. The stated sign bounds follow. The two delay schedules use identical geometric directions and differ in the spectral correlations of their markers. [Odlyzko's table and its accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-minimal-arc-rh-spectral-loop-errors"></a>

**Can the two loops be distinguished when each delay drifts and a small part of the spectrum has asymmetric frequencies?** `MODEL` In the [four-marker zero-spectrum experiment](#mirror-minimal-arc-rh-spectral-marker-loop), let each controlled delay depart from its specified value by at most $0.0005$. Each lag can then be in error by up to $0.001$. Use the spectral law $(1-\eta)\mu_H+\eta\nu$, where $0\le\eta\le0.01$ and $\nu$ is any probability law on real frequencies. Use one common law around each loop, set $s=3/20$, and keep the ideal two-mode direction markers.

`CERT` Every nonempty prefix and the complete spectrum have $M_H<-0.11$ on $[s-0.001,s+0.001]$ and $M_H>0.045$ on $[3s-0.001,3s+0.001]$. Use the table and total mass bound from the preceding experiment, substituting the indicated closed interval for the lag in every cosine. For the first $10142$ prefixes the short-lag upper bound is $-0.12294$ and the long-lag lower bound is $0.05530$. Including all possible omitted mass still gives respective bounds of $-0.11636$ and $0.04911$ for longer prefixes and the full spectrum.

`ARGUED` The contaminated characteristic function lies in the complex disk of radius $\eta$ about $(1-\eta)M_H$. A short lag has modulus at least $l_1=0.0989$ and angular deviation from the negative real axis at most $\alpha=\arcsin(0.01/(0.99\cdot0.11))$. A long lag has modulus at least $l_3=0.03455$ and deviation from the positive real axis at most $\beta=\arcsin(0.01/(0.99\cdot0.045))$. A negative lag conjugates the characteristic function and obeys the same angular bound. Write $G_{\rm alt},G_{\rm stair}$ for the actual four-point products. Four short factors versus three short factors and one long factor give

$$
 \Re G_{\rm alt}\le-\tfrac14 l_1^4\cos(4\alpha)<-2\cdot10^{-5},
 \qquad
 \Re G_{\rm stair}\ge\tfrac14 l_1^3l_3\cos(3\alpha+\beta)>7\cdot10^{-6}.
$$

The sign of the real part therefore distinguishes the two settings even with an absolute estimation error of up to $7\cdot10^{-6}$ throughout these delay and contamination ranges. The phase itself may shift continuously under those errors.

<a id="mirror-minimal-arc-sharp-spectral-staircase"></a>

**How large a positive loop reading can an arbitrary common frequency spectrum produce with the four direction markers calibrated?** `MODEL` Use the markers and recombination from the [four-direction zero-spectrum experiment](#mirror-minimal-arc-rh-spectral-marker-loop). Allow any probability law on real frequencies in the spectral register. At fixed $s>0$ let $m_j=\mathbb E e^{ijs\Gamma}$ and $A=|m_1|$. Alternating delays give $G_{\rm alt}=-A^4/4$, and staircase delays give $G_{\rm stair}=-m_1^3\overline{m_3}/4$. Shifting every frequency by a common constant preserves both products because the signed lags sum to zero. A single frequency gives $-1/4$ in both settings.

`ARGUED` For $A>0$, put $\delta=\arg m_1$ and $X=\cos(s\Gamma-\delta)$. Then $\mathbb EX=A$. The triple-angle formula gives $C=\Re(e^{-3i\delta}m_3)=\mathbb E(4X^3-3X)$, so $\Re G_{\rm stair}=-A^3C/4$. At fixed $A$ the exact attainable interval for $C$ is $[\ell(A),1]$, where

$$
 \ell(A)=
 \begin{cases}
 -1,&0\le A\le1/2,\\
 4A^3-3A,&1/2\le A\le1 .
 \end{cases}
$$

The lower convex envelope of $T_3(x)=4x^3-3x$ on $[-1,1]$ is constant at $-1$ from $-1$ to $1/2$ and agrees with $T_3$ thereafter. Mixing $X=-1,1/2$ attains the minimum for means up to $1/2$. For larger means take $X=A$. Mixing $X=-1/2,1$ attains the maximum at every $A\in[0,1]$. For each selected $X$, assign the phases $\pm\arccos X$ with equal probabilities. This realizes the required moments, and mixing the two extremal preparations gives the full interval. At $A=0$ both loop products vanish.

A positive staircase real part is possible exactly when $0<A<\sqrt3/2$. Thus an alternating reading with $|G_{\rm alt}|\ge9/64$ excludes a positive real part under the staircase delays in this calibration. Over all spectral laws the largest positive real part is $1/16$. On $1/2\le A\le\sqrt3/2$ the objective is $(3A^4-4A^6)/4$ and peaks at $A=1/\sqrt2$. The other intervals give smaller values. Equal masses at frequencies $\pm\pi/(4s)$ attain the bound.

<a id="mirror-minimal-arc-closed-lag-moment-disk"></a>

**Can an additional triangular loop determine whether several lag readings fit one spectrum?** `MODEL` At spacing $s>0$ write $m_j=\mathbb E e^{ijs\Gamma}$. The alternating setting measures $A=|m_1|$. On the spectral register alone, a triangle with times $0,s,2s$ measures the complex product $T=m_1^2\overline{m_2}$. The calibrated four-direction staircase measures $Q=-4G_{\rm stair}=m_1^3\overline{m_3}$. All three readings cancel a common frequency translation. [Direction markers and spectral register](#mirror-minimal-arc-rh-spectral-marker-loop)

`ARGUED` For $0<A<1$, set $b=\overline T/A^2$ and $d=\overline Q/A^3$. These are the second and third moments after rotation of the first moment onto the positive real axis. Define

$$
 u=\frac{b-A^2}{1-A^2},\qquad
 c=A^3+(1-A^2)(2Au-Au^2),\qquad
 R=(1-A^2)(1-|u|^2).
$$

The three observations come from a common frequency law exactly when $|u|\le1$ and $|d-c|\le R$. To obtain the disk, take four delay states $v_0,\dots,v_3$ with Gram superdiagonals $A,b,d$. Project $v_0,v_3$ onto $\operatorname{span}(v_1,v_2)$. The projected inner product is $c$ and both residuals have squared norm $R$. Their inner product $d-c$ yields the stated conditions. Conversely, residuals with that inner product exist throughout the disk. The resulting Gram matrix has a frequency realization. Mapping $v_0,v_1,v_2$ to $v_1,v_2,v_3$ preserves their inner products. Extend this isometry to a unitary on the span of the four vectors. Its spectral decomposition with weights given by the squared components of $v_0$ uses at most four frequencies. [Toeplitz dimension test for finite clock records](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-finite-clock-resolution)

For $A=1/2$ and $b=-1/2$ the disk reduces to the single value $d=-1$, attained by equiprobable phases $\pm\pi/3$. At $b=1/4$ its center is $1/8$ and radius $3/4$. The individually attainable value $d=1$ is inconsistent with this triangular reading. The boundary $A=1$ requires $T=Q=1$, and $A=0$ requires $T=Q=0$. The test decides existence of a frequency law. Frequencies retain their $2\pi/s$ sampling ambiguity.

<a id="mirror-minimal-arc-rh-clock-rank-resolution"></a>

**Can one sampling interval show the loop sign reversal and resolve four linearly independent clock states?** `MODEL` Read the four delay states of the [pure spectral register](#mirror-minimal-arc-rh-spectral-marker-loop) at equal spacing $s$. Calibrate their complex inner products against a common phase reference and put $m_j=M_H(js)$. The sign-symmetric law has real moments. In the [finite clock dimension test](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-finite-clock-resolution) the four-state Gram matrix has unit diagonal and superdiagonals $m_1,m_2,m_3$. Its even and odd subspaces under index reversal give the blocks

$$
 \begin{pmatrix}1\pm m_3&m_1\pm m_2\\m_1\pm m_2&1\pm m_1\end{pmatrix}.
$$

`CERT` Take $s=1/8$. Over all prefixes of at least two zero pairs and the full spectrum, the smallest eigenvalue exceeds $0.01719278$. Its minimum occurs at the three-pair prefix. Enclose each of the first seven positive ordinates within $3\cdot10^{-9}$ and evaluate the two blocks. For $H=2,3,4,5,6$ the approximate minima are $0.020968,0.017193,0.021958,0.022431,0.027106$, each within $10^{-6}$ of the displayed value. At $H=3$ a tighter enclosure is $(0.01719278,0.01719280)$. For every $H\ge7$ the unnormalized Gram matrix sums positive semidefinite contributions from individual pairs. The first seven alone give the uniform lower bound $\lambda_{\min}(G_7)Z_7/0.04614>0.03253$, where $Z_H=\sum_{j\le H}2/(1+\gamma_j^2)$. Retaining only the first pair gives four states of rank two.

Every nonempty prefix and the complete law still satisfy $M_H(s)<-0.18$ and $M_H(3s)>0.07$. Interval summation on each of the tabulated first $10142$ prefixes gives $M_n(s)<-0.19479$ and $M_n(3s)>0.08538$. Enlarging the sums by the remaining mass bound $0.04614-\inf Z_{10142}$ gives bounds of $-0.18857$ and $0.07902$ for all larger prefixes and the complete law. Thus the alternating and staircase delay settings retain opposite loop signs. At the other sign-reversing interval $s=3/20$, the two-pair smallest eigenvalue lies in $(3.768,3.774)\cdot10^{-6}$. Changing to $1/8$ improves the worst gap over $H\ge2$ by a factor exceeding $4500$. [Odlyzko's zero tables](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

Suppose the three calibrated complex lags each have absolute error at most $0.0028$. Holding the diagonal at one and imposing Hermitian symmetry bounds the maximum absolute row sum of the error by $0.0084$. At $s=1/8$, thresholding the smallest reconstructed eigenvalue at $0.0085$ separates stationary markers of dimension at most three from the stated $H\ge2$ preparations. For a comparison preparation of unknown stationarity, measure all six pairwise inner products of the four states independently. The same row-sum bound then applies if each pair meets the stated error tolerance.

<a id="mirror-native-fixed-budget-sharing"></a>

**Which shared labels can be read at a fixed total delay?** `MODEL` Give the two distinguishable probes in the histories $|0,1\rangle$, $|2,2\rangle$ positive delays $s,t$ with $s+t=L=\log2$. Let $p_A,p_{01},p_{02},p_{12},p_I$ be the five partition probabilities (all labels shared, just the indicated pair shared, or all drawn independently). Use the same mixture for every setting, independent draws between partition blocks and unit visibility. With $M$ the centered width-one signed Poisson characteristic function, put $x=M(s)$, $y=M(t)$, $z=M(L)$. The return probability gives the contrast
$$
 C(s,t)=2P(s,t)-1=p_A+z^2p_{01}+y^2p_{02}+x^2p_{12}+zxy\,p_I.
$$
Swapping the two delays gives $C(s,t)-C(t,s)=(y^2-x^2)(p_{02}-p_{12})$. At $s=L/128$ the coefficient lies between $-0.502$ and $-0.466$. Thus errors of at most $\eta$ in each of the two probabilities change the inferred difference of fractions by at most $8.59\eta$ for calibrated spectral coefficients. The common budget refers to the sum of phase delays with equal gains on the two probes. [Two-probe histories and partition contrasts](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-two-delay-prime-four)

`CERT` Four settings recover the complete mixture. Take $s=kL/128$ in the order $k=1,127,4,16$ and let $R$ have rows $(1,y_k^2,x_k^2,x_ky_k)$. Solve $R(\alpha,\beta,\chi,\omega)^\top=(C_k)_k$. Then $p_{02}=\beta$, $p_{12}=\chi$, $p_I=\omega/z$, $p_{01}=(1-\alpha-\beta-\chi-\omega/z)/(1-z^2)$ and $p_A=\alpha-z^2p_{01}$. Four is minimal for fixed scalar probability settings of this mixture. Each gives an affine functional on its four-dimensional simplex, and a nonzero kernel direction through the interior gives indistinguishable preparations.

For a reproducible rank check put $u_k=(y_k^2+x_k^2)/2$, $v_k=x_ky_k$ and $d_1=y_1^2-x_1^2$. The determinant is $-2d_1$ times the oriented two-dimensional determinant of the differences of $(u_4,v_4),(u_{16},v_{16})$ from $(u_1,v_1)$. Evaluate the same oriented area with cyclic choices of the base point and intersect the enclosures. Use interval cosines at the first $10142$ positive ordinates with radius $3\cdot10^{-9}$ and weights $2/(1+\gamma^2)$. Their weight sum $Z_H$ and the upper bound $Z<0.04614$ enclose the absolute omitted numerator by $0.04614-Z_H$. Division by $Z\in[Z_H,0.04614]$ gives $-0.383<z<-0.368$ and $-0.0161<\det R<-0.0037$ for the full spectrum. [Paired heights, normalization and tail bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

<a id="mirror-native-fixed-budget-visibility"></a>

**Can the same total delay calibrate an unknown visibility?** `MODEL` Suppose a common visibility $0<V\le1$ multiplies every contrast, so $C_{\rm obs}=2P_{\rm obs}-1=VC$. Write $q_\pi=Vp_\pi$. Applying the four-setting inversion to the observed contrasts gives $q_{02},q_{12},q_I$ and $\alpha=q_A+z^2q_{01}$. With $K=q_{02}+q_{12}+q_I$, the complete set of compatible visibilities for feasible data is
$$
 V\in[K+\alpha,\ K+\alpha/z^2]\cap(0,1].
$$
Indeed $0\le q_{01}\le\alpha/z^2$, $q_A=\alpha-z^2q_{01}$ and $V=K+\alpha+(1-z^2)q_{01}$. Every such choice gives the same contrast at *every* split of $L$ using the original histories. For example, an all-shared preparation of visibility $z^2$ and a preparation sharing only $01$ at visibility one both give $C_{\rm obs}=z^2$. [Fixed-budget readouts](#mirror-native-fixed-budget-sharing)

`CERT` Keep the source labels and their joint law fixed. At $s=127L/128$, $t=L/128$, switch the addressed histories from $|0,1\rangle,|2,2\rangle$ to $|0,2\rangle,|1,1\rangle$, using the same detector visibility. The phase difference now reads $s\Gamma_0+t\Gamma_2-L\Gamma_1$. The roles of the coefficients for $01$ and $02$ exchange. Subtracting the already measured contrast at this split gives
$$
 C'_{\rm obs}-C_{\rm obs}=(q_{01}-q_{02})\bigl(M(L/128)^2-z^2\bigr).
$$
The preceding interval calculation gives $0.7702<M(L/128)<0.7866$ and $|z|<0.383$, so the coefficient exceeds $0.44$. If each probability has absolute error at most $\eta$, the inferred difference $q_{01}-q_{02}$ has error at most $4\eta/0.44$ with calibrated spectral coefficients. This fifth setting recovers $q_{01}$, then $q_A$, $V=\sum q_\pi$ and $p_\pi=q_\pi/V$. Five settings are minimal for fixed scalar probabilities in this common-visibility model. The feasible $q_\pi$ have a five-dimensional interior and each contrast is linear in them. At $V=0$ every observed probability is $1/2$. A separate unknown visibility for the permuted histories would introduce another parameter.

<a id="mirror-native-unordered-delay-splits"></a>

**How often must the clock split change if the source labels can be addressed in any order?** `MODEL` Keep $L=\log2$ fixed. Count an unordered pair $\{s,t\}$ as one split. Changing the labels addressed by the histories leaves the source law fixed. Write $w=(z^2,y^2,x^2)$ for the three pair coefficients, $h=zxy$ and $\bar w=(w_1+w_2+w_3)/3$. At each split a permutation of the labels permutes only the entries of $w$. Write the visible pair weights as $q_{\rm pair}=S(1,1,1)/3+r$ with $\sum_i r_i=0$. Then all readings at this split consist of the same scalar $\mu=q_A+\bar w S+h q_I$ plus known linear functionals of the same two unknown coordinates in $r$. Consequently all readings at $m$ unordered splits have rank at most $m+2$, even when all six permutations are measured. The interior has dimension four at known positive visibility and five at unknown common visibility. Thus at least two or three distinct splits, respectively, are necessary.

`CERT` Both minima can be attained together with the minimum count of probabilities. For known visibility divide it out and use $q=p$. At $s=L/128$, measure the three cyclic permutations and subtract their mean. This determines $r$ because the cyclic coefficient matrix on the plane $\sum r_i=0$ has determinant $\tfrac12\sum_{i<j}(w_i-w_j)^2>0.208$ (choose the cyclic order giving a circulant matrix). At $s=16L/128$ a single reading suffices. Subtract its now known contribution from $r$ to obtain the second $\mu$. At both splits $p_A=1-S-p_I$ gives
$$
 \mu-1=(\bar w-1)S+(h-1)p_I.
$$
The full-spectrum intervals from the four-setting experiment enclose the determinant of these two rows, in the indicated order, between $-0.155$ and $-0.124$. This recovers every fraction from four probabilities at two unordered splits. For unknown visibility the five-setting construction already uses just the three splits represented by $s/L=1/128,4/128,16/128$. [Four-setting spectral bounds](#mirror-native-fixed-budget-sharing) · [Fifth visibility setting](#mirror-native-fixed-budget-visibility)

<a id="mirror-native-one-two-random-channel"></a>

**Which observations can tell one random hexagram gate from two independent ones?** `MODEL` In the [bilateral instructions of §38.18](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-luders-gate-process-test), draw the two rotors $L,R$ independently and uniformly from $T=\{(1+\sigma_1 i+\sigma_2 j+\sigma_3 k)/2:\sigma_i=\pm1\}$. One instruction implements $U_{L,R}(x)=Lx\bar R$. Give equal priors to one instruction and a composition of two independent instructions. Prepare any input on the four complexified quaternion modes, with any reference. First, use one sampled complete word once and discard its address record.

`ARGUED` Both samplers induce the same channel $\rho\mapsto I_4\operatorname{tr}(\rho)/4$. Let $e_a$ range over $1,i,j,k$. The sixteen $U_{e_a,e_b}$ are an orthonormal matrix basis under $\operatorname{tr}(V^\dagger W)/4$. On a maximally entangled probe the Choi vector of a gate therefore has coordinates $L\otimes R$ in this basis. Independent signs give $\mathbb E[LL^{\mathsf T}]=I_4/4$, and likewise on the right. The Choi state is $I_{16}/16$, giving the completely depolarizing channel. Drawing an independent second gate composes that channel with itself.

If the observer receives the exact compiled rotation, the two distributions have total variation $27/32$. On one side the real part of a two-rotor product is $(1-\sum_i\sigma_i\tau_i)/4$. It takes values $-1/2,0,1/2,1$ with probabilities $1/8,3/8,3/8,1/8$. For the rotation to belong to the original $64$ gates, the two real parts must both be $1/2$ or both be $-1/2$, giving probability $(3/8)^2+(1/8)^2=5/32$. Each specific rotation has probability at most $1/64$ under the two-step sampler since fixing the first instruction and the product determines the second instruction. Total variation thus equals the two-step probability outside the one-step support. If the record identifies rotations differing by an overall sign, both real parts need only have magnitude $1/2$, an event of probability $1/4$. The same argument gives total variation $3/4$. A compiler record, a projective rotation record and a single process measurement thus give different operational meanings to equivalence.

<a id="mirror-native-one-two-fixed-word-two-probes"></a>

**Can two uses of the same hidden word reveal how many instructions it contains?** `MODEL` Use the two preparations from the [one- and two-instruction sampler](#mirror-native-one-two-random-channel). In each trial select a word length and draw one complete word, then apply it separately to two independently prepared four-level maximally entangled probes. Withhold the address record and allow the receiver any joint terminal measurement. Both probes in a trial share the same sampled word.

`ARGUED` The Choi coordinates are $L\otimes R$. Regrouping the two left copies and the two right copies gives the joint output density operator under each hypothesis as $\Sigma_j\otimes\Sigma_j$. Here $\Sigma_j$ is the one-sided average $\mathbb E[|q\otimes q\rangle\langle q\otimes q|]$ for two uses of rotor ray $q$. One instruction gives eight equally likely half-integral rays. Among the $64$ equiprobable ordered one-sided products, each half-integral ray occurs four times and each coordinate ray eight times. Quaternion multiplication and rotational symmetry of the three imaginary axes give the counts. Half the products have real part of magnitude $1/2$ and occupy the eight half-integral rays equally. Eight products have real part of magnitude one, and the remaining twenty-four split equally among the three imaginary axes.

Put $D=(\sum_{i=0}^3|ii\rangle)/2$. Split the symmetric subspace into the span of $D$, the six symmetric off-diagonal directions and the three diagonal directions orthogonal to $D$. Expanding $q\otimes q$ for half-integral rotors, distinct nonconstant sign monomials have zero averaged product. For the coordinate distribution simply average the four projectors onto $|ii\rangle$. This gives the eigenvalue on each direction in the table.

| Subspace | Dimension | One instruction $\Sigma_1$ | Two instructions $\Sigma_2$ |
| --- | ---: | ---: | ---: |
| Span of $D$ | $1$ | $1/4$ | $1/4$ |
| Symmetric off-diagonal | $6$ | $1/8$ | $1/16$ |
| Traceless diagonal | $3$ | $0$ | $1/8$ |

Both hypotheses give zero weight to the antisymmetric subspace. On the support of $\Sigma_1\otimes\Sigma_1$, each of its weights is at least the corresponding weight under $\Sigma_2\otimes\Sigma_2$. The two-instruction probability of staying in the one-instruction support on one side is $5/8$. Thus the trace distance between the complete outputs is $1-(5/8)^2=39/64$. Declare two instructions if either side clicks in its traceless diagonal subspace, and one otherwise. On these two fixed probes with equal priors, the optimal single-trial success is $103/128$, about $80.47\%$. Redrawing a complete word afresh for each probe sends the two inputs independently through the completely depolarizing channel and gives identical outputs again.

<a id="ou-native-balanced-chiral-orders"></a>

**How can a lift sign be tested when every gate carries an arbitrary phase?** `MODEL` In the [four lift comparisons](appendix-a-rational-orthogonal-gates.md#ou-native-lift-compilation-signs), let address $g$ also multiply the amplitude in one chiral spin channel by $e^{i\phi_g}$. With each two-gate amplitude divided by its single-gate reference, the four extra phase factors multiply to $e^{2i(\phi_1+\phi_{14})}$. Taking only $\phi_1=\pi/2$ changes the fourfold product from negative to positive. An experiment can cancel these phases by executing the same three addresses once in each arm, with the same scalar phase at the two occurrences of each address.

`CERT` Use addresses $1,14,33$, each with equal left and right trigrams. The doubled rotor coordinates are $(1,-1,-1,-1),(1,1,-1,-1),(1,-1,1,-1)$, respectively. In chronological order, $(14,1,33)$ gives the same product $U=(1-i-j+k)/2$ on the left and right. The reverse order $(33,1,14)$ gives $-U$ on both sides. Both arms send every quaternion input to $Uq\bar U$, and their relative transport in either chiral spin channel is $-I$. Equal address counts in both arms cancel every $\phi_g$ exactly. Three gates are the shortest such order comparison. For two gates the only change of order swaps $A,B$. Opposite lifts would require $BA=-AB$, giving $BAB^{-1}=-A$, whereas quaternion conjugation preserves the real part and every native trigram $A$ has real part $1/2$.

`ARGUED` With an unpolarized chiral input, let $W$ be the relative $SU(2)$ transport after the common gate phases cancel. The real number $r=\operatorname{tr}(W)/2$ determines the interference signal. If each of the six gate occurrences has rotor angle error at most $\epsilon$ on the unit $S^3$, invariance of distance under multiplication puts $W$ within $6\epsilon$ of $-I$. Thus $r\le-\cos(6\epsilon)$ for $6\epsilon<\pi/2$. Two reference settings a known $\pi/2$ apart give the two fringe quadratures, with complex reading $Z=Ve^{i\delta}r$ and visibility $V>0$. A control with identical transport in its arms gives $Z_0=V_0e^{i\delta_0}$, $V_0>0$. If the offsets are stable across the quadrature exposures and the circular drift between test and control is at most $\eta<\pi/2$, then
$$
\operatorname{Re}(Z\bar Z_0)\le -VV_0\cos(6\epsilon)\cos\eta .
$$
For example, $\epsilon=\pi/36$ and $\eta=\pi/6$ give the upper bound $-3VV_0/4$. The comparison tolerates an unknown common phase origin. If the test and control offsets can drift independently without a bound, shifting the test offset by $\pi$ produces the same reading as reversing the chiral sign.

<a id="mirror-native-cutoff-mixture-collision"></a>

**Can the four fixed-budget probabilities distinguish a change in spectral cutoff from a change in sharing?** `CERT` Use unit visibility and the four delay splits $s=kL/128$ with $L=\log2$ and $k=1,127,4,16$. On retaining the first $n$ signed zero pairs, normalize their weights anew and denote the three cosine means at $s,L-s,L$ by $x,y,z$. Let $B_n$ have a first row of five ones and four contrast rows $(1,z^2,y^2,x^2,zxy)$. For the seven- and eight-pair cutoffs, both matrices have full rank. Nevertheless the seven-pair preparation $p=(1,1,1,1,1)^\top/5$ and the eight-pair preparation $p'=B_8^{-1}B_7p$ give exactly the same four probabilities. In the order (all, $01$, $02$, $12$, independent), the entries of $p'$ lie respectively within $0.00002$ of $0.17775,0.27632,0.24903,0.24903,0.04787$. They are all positive, and the first row gives their exact sum of one. [Fixed-budget partition contrasts](#mirror-native-fixed-budget-sharing)

To reproduce the certificate, give each of the first eight tabulated heights radius $3\cdot10^{-9}$ and weight $2/(1+\gamma^2)$. At each delay divide the weighted cosine sum by the matching partial weight sum. Interval determinant expansion gives $-0.0059570<\det B_7<-0.0059568$ and $-0.010345<\det B_8<-0.010344$. Replacing column $j$ of $B_8$ by $B_7p$ and dividing its determinant by $\det B_8$ encloses each entry of $p'$. For an instrument known to use one of these two cutoffs, add one pure $01$ reference preparation at either original split. Its return probability $(1+z^2)/2$ lies between $0.66381$ and $0.66382$ for seven pairs, and between $0.64608$ and $0.64609$ for eight. A threshold of $0.655$ identifies the cutoff with probability-estimation error at most $0.008$ and lets one select the corresponding inverse. Four-dimensional rank controls recovery after calibration. The exact collision concerns this particular four-reading design. [Tabulated positive ordinates and accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-native-cutoff-swap-calibration"></a>

**Which asymmetry survives an unknown cutoff and unknown visibility?** `MODEL` Keep the same nonempty signed-height prefix, or the full spectrum, and the same positive visibility $V$ across both preparations. Put $s=(\log2)/128$, $t=127s$. From the measured contrasts $2P-1$ form the difference $D$ between the settings $(s,t)$ and $(t,s)$. On the unknown mixture it equals $Vd_n a$, where $a=p_{02}-p_{12}$ and $d_n=M_n(t)^2-M_n(s)^2$. On a second preparation known to share only $02$, the corresponding difference is $D_{\rm ref}=Vd_n$. Thus $D/D_{\rm ref}=a$. The same two clock settings and four probabilities suffice for this directional fraction difference, even when the height prefix and the common visibility are both hidden. [Fixed-budget swap law](#mirror-native-fixed-budget-sharing)

`CERT` The first signed pair gives $-0.079310<d_1<-0.079308$. All prefixes of two or more pairs, and the full spectrum, give $-0.747<d_n<-0.419$. To check the range, enclose each of the first $10142$ tabulated positive ordinates within $3\cdot10^{-9}$. Accumulate both weighted cosine numerators and the common denominator after each pair. The smallest lower endpoint and greatest upper endpoint for $2\le n\le10142$ exceed $-0.746326$ and fall below $-0.419875$, respectively. For every longer prefix use the same omitted-weight allowance $0.04614-\inf Z_{10142}$ in both numerators and a denominator between $\inf Z_{10142}$ and $0.04614$. This encloses $d_n$ between $-0.502$ and $-0.466$. The sign of $D$ therefore already determines the opposite sign of $a$ at every allowed cutoff. [Full-spectrum and tail calibration](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

If every probability estimate has absolute error at most $\eta$, each contrast difference has error at most $4\eta$. For $V|d_n|>4\eta$ the ratio of the measured differences then has absolute error at most $8\eta/(V|d_n|-4\eta)$, using $|a|\le1$. One can use the observed $|\widehat D_{\rm ref}|$ directly as the denominator in the error bound $8\eta/|\widehat D_{\rm ref}|$ whenever it is nonzero. This last certificate uses only the observed reference and the stated probability error.

<a id="mirror-native-adjacent-cutoff-resolution"></a>

**How expensive is it to resolve two adjacent high cutoffs?** `MODEL` Keep the partition probabilities $p_\pi$ fixed. Compare the first $n$ signed height pairs with the first $n+1$, writing $\tau=w_{n+1}/Z_{n+1}$ for the weight of the added pair in the longer prefix. Suppose its ordinate is new. Under a partition $\pi$ with $b_\pi$ independent blocks, the longer-prefix law on triplets having only old heights is exactly $(1-\tau)^{b_\pi}$ times the shorter-prefix law for that partition. The longer law on the old support is therefore pointwise dominated by the shorter law, also after mixing. Its missing mass equals the probability of seeing a new height. The total variation distance of the entire signed triplets is exactly
$$
 \delta=\sum_\pi p_\pi\bigl(1-(1-\tau)^{b_\pi}\bigr),\qquad
 b_A=1,\quad b_{01}=b_{02}=b_{12}=2,\quad b_I=3.
$$
Every fixed-budget phase readout of these triplets changes its click probability by at most $\delta\le 1-(1-\tau)^3$. The bound also follows by coupling without any distinct-height assumption. As $\gamma_{n+1}$ grows, $\tau\to0$, so no fixed positive probability tolerance separates every pair of adjacent cutoffs, even with the partition law known. [Calibration with a bounded choice of cutoffs](#mirror-native-cutoff-mixture-collision)

`CERT` For $m$ independent trials and equal prior probabilities for the two cutoffs, the optimal error with access to the signed triplets is $(1-\delta)^m/2$. Indeed the product longer law is dominated on all-old records, and seeing any new ordinate identifies the longer prefix. Postprocessing into phase readings preserves this lower bound on error. Compare $n=10141$ and $n+1=10142$. Enclosing each tabulated height to $3\cdot10^{-9}$ and normalizing the pair weights $2/(1+\gamma^2)$ gives $4.36120743\cdot10^{-7}<\tau<4.36120744\cdot10^{-7}$. Three independent labels maximize $\delta$. In that case the minimum number of complete triplets for a mean error of at most $5\%$ is $\lceil\log(0.1)/(3\log(1-\tau))\rceil=1{,}759{,}899$. Every three-label phase experiment in this sampling model needs at least this many independent trials for these two cutoffs. [Tabulated heights and precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-native-optimal-two-query-word-length"></a>

**Can a joint choice of the two inputs extract all the information about the hidden word length?** `MODEL` Reuse the [same sampled word twice](#mirror-native-one-two-fixed-word-two-probes) and assign equal priors to the two lengths. The four complexified quaternion modes can be represented by complex two-by-two matrices acted on by $X\mapsto LXR^\dagger$. Vectorization gives a spin-$1/2$ unitary factor on the left and a conjugate spin factor on the right. Write $C$ for the four coordinate quaternion rays and $T$ for the eight half-integral rays.

`ARGUED` On the two left spins from the two uses, select the symmetric three-dimensional subspace and maximally entangle it with a three-dimensional reference. Prepare the right spins and their reference the same way. For two rotors on one side, let $t$ be the real part of their relative rotor. The normalized trace of its symmetric-square representation is $(4t^2-1)/3$. Indeed, its spin eigenvalues are $e^{\pm i\theta}$ with $t=\cos\theta$, so its symmetric-square eigenvalues are $e^{2i\theta},1,e^{-2i\theta}$. A relative rotor between $C$ and $T$ has real part of magnitude $1/2$. The corresponding probe outputs have zero overlap. Their spans are orthogonal, so each side can resolve the coordinate and half-integral classes.

One instruction always gives $(T,T)$. Two instructions put each side in $T$ independently with probability $1/2$, giving $(T,T)$ on just $1/4$ of trials. Declaring one instruction on $(T,T)$ and two otherwise gives equal-prior success $7/8$. This attains the [projective rotation record bound](#mirror-native-one-two-random-channel). The rotation laws have total variation $3/4$, and conditional on a rotation all ordinary channel-query statistics depend only on that rotation. Thus further uses cannot improve on $(1+3/4)/2$. One use gives optimal success $1/2$, and two uses with triplet references recover all available word-length information.

<a id="mirror-native-three-uses-projective-rotation"></a>

**How many uses are needed to identify the entire projective rotation implemented by a hidden word?** `MODEL` In the [shared-word experiment](#mirror-native-one-two-random-channel), allow any rotation generated by the §38.18 instructions. Every use accesses the same ordinary four-mode unitary channel. Overall phase is unobservable. Each side admits twelve quaternion rays, yielding $144$ distinct channels.

`ARGUED` Three parallel uses suffice. Take three spin-$1/2$ factors on one side. The singlet of the first two spins tensored with the third spin supplies a spin-$1/2$ subspace, with normalized trace $t=\Re p$ for a relative rotor $p$. The symmetric cube has dimension four. For spin eigenvalues $e^{\pm i\theta}$ its eigenvalues are $e^{3i\theta},e^{i\theta},e^{-i\theta},e^{-3i\theta}$ and its normalized trace is $2t^3-t$. Prepare a maximally entangled probe on each of these orthogonal subspaces, attach orthogonal reference labels, and coherently superpose the branches with squared amplitudes $1/3,2/3$. The output inner product for two rotor candidates is

$$
 f(t)=\tfrac13 t+\tfrac23(2t^3-t)=\frac{t(4t^2-1)}{3}.
$$

Distinct one-sided Hurwitz rays have relative real part $0$ or $\pm1/2$, precisely the roots of $f$. Apply this preparation on both sides. The overlap for two bilateral candidates is the product of their two one-sided factors, so the $144$ outputs are mutually orthogonal and one joint measurement distinguishes them perfectly.

Two uses cannot achieve this goal. The two-copy representation on one side splits into a one-dimensional antisymmetric block and a three-dimensional symmetric block. Its matrices lie in a linear space of dimension at most $1^2+3^2=10$, giving at most $100$ bilaterally. Known operations and adaptive controls between calls can be dilated to known isometries with all records retained. The final pure state then depends by a fixed linear map on the entries of the unknown tensor $U\otimes U$. The candidate outputs span at most $100$ dimensions, which cannot accommodate $144$ orthogonal states. Three is therefore the minimum number of uses for complete projective-rotation readout.

<a id="mirror-native-estimate-word-reuse"></a>

**If the device sometimes redraws its word, can one measure reuse frequency separately from the word-length mixture?** `MODEL` Use the [two-use triplet probe](#mirror-native-optimal-two-query-word-length). With probability $a$ both calls share one sampled instruction. With probability $b$ they share a two-instruction word. With probability $f=1-a-b$ the calls redraw words independently. The fresh words use the uniform sampler for their respective lengths. Within each new word the two rotor factors of each instruction are independent and uniform. The instructions in a two-instruction word are independent. Conditional on the mechanism, the draws are independent of the input.

`ARGUED` Measure two disjoint events. Let $E$ mean that the two physical spins on at least one side land in the antisymmetric singlet, and $TT$ that both sides click in the triplet Choi subspace for half-integral rotors. A reused word preserves the physical triplet on each side, so $E$ comes solely from the redraw branch. Both calls on that branch are completely depolarizing. On each side the two physical spins and their reference end in $I_{12}/12$, independently across sides. Each side thus lands in its physical triplet with probability $3/4$, giving $\Pr(E)=7f/16$.

In a real rotation basis for the triplet, the four coordinate rotors have diagonal sign matrices spanning the three-dimensional diagonal space. The eight half-integral rotors have nonzero entries on one of two inverse three-cycles. The four sign patterns for either permutation span three dimensions. Their normalized Choi vectors thus span the six-dimensional off-diagonal space. The redraw probability of clicking there on one side is $6/12$. Both the redraw and the reused two-instruction branches give $TT$ with probability $1/4$. A reused single instruction always gives $TT$. The same measurement setting therefore yields

$$
 f=\frac{16}{7}\Pr(E),\qquad
 a=\frac{4\Pr(TT)-1}{3},\qquad b=1-a-f .
$$

The two readouts recover the weights of all three mechanisms. The two possible lengths within the redraw branch give identical outputs here. The information about length comes from correlations retained across calls.

<a id="mirror-native-singlet-redraw-comparison"></a>

**How reliably can a change of rotation be detected when two gate draws may be arbitrarily correlated?** `MODEL` Use the [left and right spins of the complexified four modes](#mirror-native-optimal-two-query-word-length). Two ordinary channel calls supply projective rotations $g,h$ from the group generated by §38.18. The pair may be correlated and its marginals biased. Prepare the left spins across the two slots in a singlet and do the same on the right. Check whether both pairs return to their respective singlets. Flag a change when either leaves its singlet.

`ARGUED` Let $t_L,t_R$ be the real parts of the one-sided relative quaternions, with signs depending on the lifts. A common spin rotation preserves the singlet, so the return amplitude on one side is the relative spin matrix's normalized trace $t$. The conjugate representation on the right gives the same return probability. Conditional on the gate pair the sides are independent, giving flag probability $1-t_L^2t_R^2$. Equal projective rotations have zero false-alarm probability. For unequal rotations at least one side has $|t|=0$ or $1/2$, so detection probability is at least $3/4$. If the population flag probability is $F$ and the actual projective rotations differ with probability $p$, then

$$
 F\le p\le\min(1,4F/3).
$$

The worst-case detection guarantee is optimal with one ordinary call per slot. Any zero-false-alarm test must handle an identity first slot and a second slot differing from identity only by a left half-integral rotor. Purify all auxiliary and intermediate operations and let $\rho$ be the reduced left-spin state just before the second slot. The overlap of the two output purifications before processing is $\operatorname{tr}(\rho U)$, with $U=tI+i\,v\cdot\sigma$ and $t=1/2$, so its modulus is at least $1/2$. A zero-false-alarm test can use only the component orthogonal to the identity output, giving detection probability at most $3/4$. Thus the singlet experiment attains the optimum. A zero population flag probability forces equality of the two implemented projective rotations almost surely. Multiple instruction histories can implement that rotation.

<a id="mirror-native-indistinguishable-redraw-populations"></a>

**If every single-use readout is available, how much narrower can the interval for the change probability become?** In the [singlet comparison](#mirror-native-singlet-redraw-comparison), let $F$ denote the flag probability and $p$ the probability that the projective rotations differ. `ARGUED` For each $F\in[0,1]$ there are realizable full single-use statistics compatible with every $p$ in $[F,\min(1,4F/3)]$.

Fix the first slot to identity and the right side of the second slot to identity as well. Draw the remaining left rotor uniformly from the four coordinate rays $C=\{1,i,j,k\}$ or uniformly from the eight half-integral rays $T$. Both single-use left channels send $\rho$ to $I_2\operatorname{tr}(\rho)/2$. For $C$ this is the average of the four Pauli conjugations. For $T$ it follows from the rotor-coefficient second moment $I_4/4$. With one call per slot these populations thus agree for every input, reference and readout. The coordinate population has equal slots on $1/4$ of trials. The half-integral population always gives different slots. Both flag with probability $3/4$.

For any lower $F$, mix each population with the same identity pair, giving the original population weight $4F/3$. The two mismatch rates become $F$ and $4F/3$. For $F>3/4$, instead mix each with the same always-flagged pair, for example identity against a pure imaginary coordinate rotation on the left. Give the always-flagged pair weight $4F-3$. The mismatch rates become $F$ and $1$. In either case, mixing the two observationally identical populations attains every intervening rate. The construction bounds what single-use data can guarantee in the worst case. Additional device calibrations may constrain a particular population further.

<a id="mirror-native-unbiased-equal-rotation-rate"></a>

**Can the fraction of equal rotations be measured without a prior model for the gate draws?** `MODEL` In each trial draw a possibly correlated pair of projective rotations $g,h$ and hold each fixed for that trial. Independently prepare two copies of the [cross-slot singlet comparison](#mirror-native-singlet-redraw-comparison). Each comparison calls $g,h$ once each and reads singlet return separately on the left and right. Conditional on the pair, the two return bits $S_1,S_2$ on one side are independent with probability $z=t^2\in\{0,1/4,1\}$, and the sides are conditionally independent as well.

`ARGUED` The two one-sided rotor rays agree exactly at $z=1$. On the three allowed values, the indicator equals $(4z^2-z)/3$. Give each side the score

$$
 W=\frac{4S_1S_2-(S_1+S_2)/2}{3}.
$$

Zero, one and two returns score $0,-1/6,1$, respectively. The conditional mean is exactly the indicator that this side agrees. Multiplying the scores gives $Y=W_LW_R$, whose population mean is the probability of equal projective rotations. An individual trial can have a negative score. For $n$ independent identically distributed trials the range is $[-1/6,1]$. Thus $n\ge49\log(2/\delta)/(72\epsilon^2)$ suffices for the sample mean to be within $\epsilon$ of the truth with probability at least $1-\delta$.

Three ordinary queries per trial cannot identify this population parameter in general if access order is selected classically. Fix the right side to identity. Use the [uniform distributions $C,T$](#mirror-native-indistinguishable-redraw-populations), drawing each slot independently conditional on its assigned type. One population chooses $(C,C)$ or $(T,T)$ with equal probability. The other equally chooses $(C,T)$ or $(T,C)$. Their joint law difference is $(C-T)\otimes(C-T)/2$. On every classical branch with at most three calls, at least one slot occurs at most once. Its one-use mean channel agrees for $C$ and $T$, so that branch has zero probability difference. Adaptive classical slot choices preserve this equality after summing the unnormalized branch probabilities. The equality rates are $(1/4+1/8)/2=3/16$ and zero. Four calls suffice for an unbiased estimate, whereas a cap of three calls on every trial prevents universal identification even with arbitrarily many independent trials.

<a id="ou-native-identical-short-state-arcs"></a>

**Can an extra cut on an arbitrarily short state arc reveal a gate lift sign?** `MODEL / CERT` Start the [three-gate forward and reverse orders](#ou-native-balanced-chiral-orders) at $q_0=w+\rho i$, with $w=\sqrt{1-\rho^2}$ and $0<\rho<1/\sqrt2$. For both $(14,1,33)$ and $(33,1,14)$ the signed quaternion states at the gate boundaries are
$$
w+\rho i,\quad w-\rho j,\quad w-\rho i,\quad w+\rho j.
$$
If both instruments traverse the short spherical arcs between these vertices with the same timing, the entire state histories agree pointwise. Every state sample, Hopf projection and parallel transport along this history with a common connection consequently agrees. A separate coherent chiral channel recording the executed gate lifts still gives relative sign $-1$. This gate comparison persists as the state paths shrink with $\rho\downarrow0$.

`ARGUED` Adjacent vertices have overlap $s=1-\rho^2$, and the first and third have overlap $1-2\rho^2$. The corner cosine of the first two legs is $-\rho^2/(2-\rho^2)$, so the angle is obtuse at every positive scale and tends to a right angle. Comparing the direct geometric short arc $q_0q_2$ with the two legs $q_0q_1,q_1q_2$ gives a direct logarithmic clock reading in excess of the two-leg reading by
$$
K\log\frac{(1-\rho^2)^2}{1-2\rho^2}=K\rho^4+O(\rho^6)>0 .
$$
Thus even when both gate orders agree at every cut, exact equality of the direct and broken arc clocks still depends on the actual corner angle.

An instrument executing continuous gate pulses permits a different test within its first pulse. Let each gate conjugate by $u_g(t)=\exp(t\log u_g)$ for $0\le t\le1$, using the short arc to its trigram of positive real part. The first-pulse spatial axes are $(1,-1,-1)/\sqrt3$ and $(-1,1,-1)/\sqrt3$, with common rotation angle $\phi=2\pi t/3$. The axis-angle formula gives a state difference only along $k$, of magnitude $\rho[2\sin\phi/\sqrt3-2(1-\cos\phi)/3]$. It vanishes at both pulse boundaries and peaks at $2\rho/3$ halfway through. One signed $k$ reading there in the common laboratory frame identifies the order at absolute error below $\rho/3$. At equality the midpoint report fits both. Taking $w=4/5,\rho=3/5$ gives corner cosine $-9/41$, clock difference $K\log(256/175)$ and midpoint reading separation $2/5$. This experiment changes the pulse traversed between vertices while preserving every gate endpoint.
