# G.5 Clocked Rectangles and Observer Readouts

Start with the [rectangle formed from two orders of rotation](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-rectangle-flux). The observer can fix the total duration, examine intermediate instructions, or erase the gate addresses. These choices determine which path and spectral differences its readings retain.

## G.5.1 Repeated rectangles at fixed total time {#clock-ou-native-rectangle-fixed-time}

`ARGUED` Can a macroscopic clock retain transport from a shrinking rectangle? Repeat the four-edge circuit $N$ times. Each lap returns to the same input and requires no reset between laps. The logarithmic duration per lap is $-2K\log(\cos a\cos b)$. Fix total time $T>0$ and aspect ratio $r=a/b>0$. For each $N$ there is a unique $b$ giving precisely that total time, since the per-lap reading increases strictly from zero to infinity with $b$. Then

$$
N V_\pm\longrightarrow\frac{T}{K}\frac{2r}{1+r^2}\,k,\qquad
0<2a\sin b,\ 2b\sin a\leq 2ab\leq a^2+b^2
\leq -2\log(\cos a\cos b).
$$

The bound holds for both multiplication orders and follows from $\sin x\leq x$ and $-2\log\cos x\geq x^2$. The limit follows by the quadratic expansions as $a,b$ tend to zero. Among fixed positive finite aspect ratios, the limiting magnitude reaches $T/K$ only at $r=1$. Reversing the circuit changes the sign, and aspect ratios approaching zero give zero as a limit. Thus the full set of limiting vector integrals in this family is the segment from $-(T/K)k$ to $(T/K)k$. A fixed fiber direction reads its projection onto that direction.

At common constant speed $v_0$, a lap takes $2(a+b)/v_0$. If the total duration of $N$ laps is fixed and both sides shrink, the cumulative integral has norm at most $2Nab\leq v_0T\min(a,b)$, so the reading tends to zero in every fiber direction. Both clocks time individual arcs. They respond at different orders to short arc length.

## G.5.2 Scanning prime powers through rectangle transport {#clock-ou-native-rectangle-prime-slopes}

`MODEL` Fix the logarithmic time budget above and multiply the lifted real integral by a calibrated gain $\kappa>0$. For $n_k\ne0$, varying the aspect ratio over $0<r<1$ makes the limiting parameter $s=2Lr/(1+r^2)$ range over $(0,L)$, where $L=\kappa |n_k|T/K$. Use the arithmetic reading $F_\eta(s)=Z^{-1}\sum_\gamma\eta e^{i\gamma s}/(\eta^2+\gamma^2)$ with $Z=Z_\eta(0)$ and $\eta>0$. By [@thm-ou-ch03-imported-rh], every nontrivial zero lies on the critical line. Include every signed zero ordinate $\gamma$ with multiplicity. Conjugate pairing makes the reading real.

`ARGUED` On $s>0$ the Guinand–Weil explicit formula gives the following distributional identity, with $\Lambda$ the von Mangoldt function,

$$
(\eta^2-\partial_s^2)F_\eta(s)=\frac{\eta}{Z}
\left[2\cosh(s/2)-\frac{e^{-s/2}}{1-e^{-2s}}
-\sum_{m\ge2}\frac{\Lambda(m)}{\sqrt m}\,\delta_{\log m}(s)\right].
$$

Take a smooth test function $\varphi$ compactly supported inside the positive half-line and substitute $h(z)=\int\varphi(s)e^{izs}\,ds$. The differential operator first cancels the Poisson denominator. The pole terms give $2\cosh(s/2)$, the digamma integral gives $-e^{-s/2}/(1-e^{-2s})$, and the angular-frequency convention places one atom at $\log m$ for every positive prime power. Terms supported at the origin vanish on these tests. [Carneiro & Milinovich, Lemma 2.2](https://www.math.bas.bg/mathmod/Proceedings_CTF/CTF-2023/files_CTF-2023/05-Carneiro-Milinovich.pdf)

Summability of the Poisson weights makes $F_\eta$ continuous. Integrating locally across a prime-power position $s_0=\log m$ gives $F_\eta'(s_0+)-F_\eta'(s_0-)=(\eta/Z)\Lambda(m)/\sqrt m$. The response is smooth between adjacent atoms. An ideal continuous aspect-ratio scan reaches exactly the interior prime powers with $0<\log m<L$. For the derivative with respect to $r$, each jump acquires the factor $2L(1-r^2)/(1+r^2)^2$. When $L\leq\log2$ there is no interior prime-power jump. The resolution of a continuous scan and the noise of repeated measurements require separate observational specifications.

`ARGUED` The available scan range at finite lap count can also be calibrated. Use $q_+$ and put $h=T/(2KN)>0$. The constraint is $\cos a\cos b=e^{-h}$ and the cumulative integral has magnitude $2Na\sin b$. As $a$ runs from zero to $\arccos(e^{-h})$, $b$ decreases to zero. The objective vanishes at both endpoints and has a unique interior maximum satisfying

$$
\tan^2 b=a\tan a,\qquad
a=\sqrt h\,(1+O(h^2)),\quad
b=\sqrt h\,(1-h/6+O(h^2)).
$$

Differentiating the constraint gives $\tan a\,da+\tan b\,db=0$. In the stationarity equation the left side $e^{2h}\cos^2 a-1$ strictly decreases and the right side $a\tan a$ strictly increases, giving a unique crossing. Also $\tan a>a$, so the maximizing shape has $a>b$. Expansion of the stationarity equation and $-\log(\cos a\cos b)=h$ at zero gives the displayed coefficients. For $q_-$ exchange the sides. The optimum aspect ratio at finite lap count tends to one as $h$ shrinks.

The greatest positive lag is therefore $L_N=L[1-h/3+O(h^2)]$, strictly less than $L$. From the degenerate rectangle to the stationary point the continuous scan covers $(0,L_N]$. Every fixed prime power with $\log m<L$ eventually admits interior measurements with finitely many laps. A prime power exactly at the limiting boundary cannot be bracketed on both sides by interior samples to measure its slope jump.

`ARGUED` Three samples inside the available finite-lap range can test the slope jump. Take $0<s-d<s+d<L_N$ and put $W_d(x)=\sinh(\eta(d-|x|))/\eta$ for $|x|\leq d$, extending it by zero. Write $B(y)=2\cosh(y/2)-e^{-y/2}/(1-e^{-2y})$. Local integration of the explicit formula against this window gives

$$
\frac Z\eta\big[F_\eta(s+d)+F_\eta(s-d)-2\cosh(\eta d)F_\eta(s)\big]
+\int_{-d}^{d} W_d(x)B(s+x)\,dx
=\sum_{m\ge2}\frac{\Lambda(m)}{\sqrt m}\,W_d(\log m-s).
$$

On integration by parts the jumps of the window slope at $-d,0,d$ are $1,-2\cosh(\eta d),1$, which yield exactly the three samples. When the window contains no prime-power position the background-corrected statistic vanishes. When the center $s=\log m$ isolates one prime power, it is $(\Lambda(m)/\sqrt m)\sinh(\eta d)/\eta$.

Suppose each real sample has absolute error at most $\delta$, with calibrated gain, $Z$, and background integral. The statistic's error is bounded by $(2Z/\eta)[1+\cosh(\eta d)]\delta$. The error intervals for an empty window and a centered single atom are strictly separated when $\delta<\Lambda(m)\tanh(\eta d/2)/(4Z\sqrt m)$. This is the threshold for this statistic when the three errors may independently take either sign. A finite experiment also requires realizing the prescribed lags for the three samples.

<a id="ou-native-rh-area-cosine-inversion"></a>

**Can a zero-weighted cosine recover the legs of a right triangle?** `MODEL` On the unit Bloch sphere take two short arcs of lengths $0<a,b<\pi/2$ meeting at right angles. Compare the endpoint rays by the §38.18 rule and set $q=2\kappa_{\rm ray}-1=\cos a\cos b$. This is the ray comparison used by the 64-gate readout, with gate addresses $11$ and $2$ furnishing calibrated coordinate references. Let $E$ be the unsigned spherical excess, so the magnitude of the Hopf fiber phase around the closed triangle is $\theta=E/2$. The instrument converts the principal angle $\theta$ to a real delay $s=g\theta$ at known gain $g>0$, then probes it with the selected zeta ordinates. This gain is a separate instrument calibration. For a single positive ordinate $\gamma$, the reading $\cos(\gamma s)$ decreases strictly on $[0,\pi/\gamma]$ and the principal arccosine recovers $s$ there. For nonnegative weights on a finite band $0<\gamma\le H$, each active cosine decreases on $[0,\pi/H]$, so their normalized mean does as well. [Native ray comparison and gate addresses](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-four-clock-branches-native-readouts)

`ARGUED` The right-angle identity $\tan(E/2)=\tan(a/2)\tan(b/2)$ gives $(1+q)\cos E=\cos a+\cos b$. Once the reading determines $E$, the roots of $X^2-(1+q)\cos(E)X+q=0$ give the unordered leg cosines. Reflection and leg exchange preserve the observations.

`CERT` For the centered full-spectrum Poisson preparation of width one, put
$$
 Y(s)=2\sum_{\gamma>0}\frac{\cos(\gamma s)}{1+\gamma^2},\qquad M(s)=Y(s)/Y(0),
$$
counting positive ordinates with multiplicity. Before the first prime-power lag the explicit formula gives $Y''=Y-B$ with $B=2\cosh(s/2)-e^{-s/2}/(1-e^{-2s})$. On $0<s\le0.12$, evaluating an upper bound for the first term and a lower bound for the subtracted term at the right endpoint gives $B<-2.41$. Also $|Y(s)|\le Y(0)<0.04614$, hence $Y''>2.36$. The following enclosures include the full spectral tail.

| $s$ | $Y(s)$ |
|---|---|
| $0.10$ | $(-0.007181,-0.006647)$ |
| $0.12$ | $(-0.008957,-0.008422)$ |
| $0.15$ | $(-0.009882,-0.009348)$ |
| $0.25$ | $(-0.005254,-0.004720)$ |

Enclose each of the $10142$ tabulated heights below $H=10000$ within $3\cdot10^{-9}$, sum the cosine intervals and enlarge each sum by tail radius $2L_H<0.000266610$, including at $s=0$. By convexity, the derivative for $0<s\le0.10$ is at most $[Y(0.12)-Y(0.10)]/0.02<-0.062$. Thus $M$ decreases strictly on $[0,0.10]$, with $-M'>1.34$ in its interior. Given absolute reading error $\epsilon$, compatible values of $E$ on this branch lie in an interval of diameter at most $4\epsilon/(1.34g)$. [Explicit formula for this detector](#clock-ou-native-rectangle-prime-slopes) · [Tail radius used for the finite catalogue](ch03-s04-s09-s01-prime-jump-calibration.md#jump-native-lap-finite-zero-certificate) · [Frozen classical RH declaration](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18) · [Tabulated zero heights and precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [Positive-ordinate tail bound](https://doi.org/10.1090/mcom/3652)

Each of $(0.10,0.15)$ and $(0.15,0.25)$ contains a delay giving $Y=-0.008$. Take $q=1/4,\ g=1$. At this endpoint inner product, varying $\cos b=q/\cos a$ continuously takes $\theta$ from arbitrarily close to zero up to the equal-leg value $\arctan[(1-\sqrt q)/(1+\sqrt q)]=\arctan(1/3)>0.25$. Both delays therefore occur for continuous right triangles on the base sphere with the same endpoint and normalized cosine readings but different unordered leg lengths. Realization on a specified discrete gate orbit requires a separate reachability check.

<a id="ou-native-rh-area-hurwitz-orbit"></a>

**Which right triangles can the 64 gates prepare?** `CERT` From the §38.18 input $p=1$ each address acts by $p\mapsto u_\alpha p\bar u_\beta$, with $u_\alpha=(1+\alpha_1 i+\alpha_2j+\alpha_3 k)/2$ and three independent signs $\alpha_i=\pm1$. One address reaches all $23$ signed Hurwitz units other than $-1$. At Hamming distances $0,1,2,3$ the respective images are $1$, the eight $u_\alpha$, the six imaginary coordinate units and the eight $-u_\alpha$. From a reachable $u_\alpha$ use that same left trigram and the sign-reversed right trigram to obtain $u_\alpha^3=-1$. The Hurwitz units are closed under multiplication, so the Hopf directions $H(p)=pi\bar p$ of all words are exactly $S=\{\pm i,\pm j,\pm k\}$. Their possible central angles are $0,\pi/2,\pi$, giving ray readings $\kappa_{\rm ray}=(1+q)/2$ of $1,1/2,0$. The target $5/8$ in the preceding collision lies $1/8$ from the nearest reading. [Hamming-distance classes in §38.18](https://github.com/the-omega-institute/trureturing-books/blob/20f9753ab890b93f730eaf55e4c30022eba1658d/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)

Register $42=2\cdot3\cdot7$ is $(++-\mid+--)$. Three repetitions visit the spinors $1,(1+i+j+k)/2,(1+i-j+k)/2,1$, with Hopf directions $i,j,k,i$. Joining these three directions by shortest great-circle arcs gives an octant triangle with $E=\pi/2$. Its horizontal lift returns with phase of principal magnitude $\pi/4$. The three gates themselves return to the signed unit $+1$. Starting at $1$, the possible word endpoints over $i$ are $\{1,i,-1,-i\}$, so implementing this horizontal lift requires a separate operation. [Register encoding and quaternion products](https://github.com/the-omega-institute/trureturing-books/blob/20f9753ab890b93f730eaf55e4c30022eba1658d/books/quantum-geometry/viz/taiji-clifford-hopf-hexagram-fractran-sandbox/main.js#L419)

`ARGUED` For a different starting spinor $p$, let $O_p$ act by conjugation and let $T$ be the group of twelve tetrahedral rotations obtained by conjugation with Hurwitz units. The exact orbit of directions is $\{UO_p e:U\in T,\ e\in S\}$, with pairwise angle cosines $e^\mathsf{T}O_p^\mathsf{T}UO_p f$ as $U\in T$, $e,f\in S$ vary. Indeed, composing one address with the inverse of another having the same right factor gives the identity on the right and ranges over the above $23$ units on the left. The same construction isolates right multiplication. The inverse of any address is in the alphabet, obtained by reversing all three signs of both trigrams.

If $p$ is obtained by normalizing a nonzero rational quaternion, all gate words preserve this property and their Hopf directions are rational unit vectors. Write such a direction $(x,y,z)/d$ in least common denominator form. An even $d$ would force all three numerators even by reducing $x^2+y^2+z^2=d^2$ modulo four. Every pairwise dot product thus has odd reduced denominator, excluding $q=1/4$ from each such preparation. Across variable inputs this exclusion has zero uniform separation. From $p=(1+ri)/\sqrt{1+r^2}$ the gate $(+++\mid+++)$ gives a direction with dot product $(1-r^2)/(1+r^2)$ against the original. Rational $r$ tending to $\sqrt{3/5}$ approach the target, and the irrational ratio itself attains $1/4$. This construction realizes the endpoint reading alone.

**Moving the window centers to cancel the leading zero-cutoff bias (written argument, `ARGUED`).** If both neighboring prime-power addresses $\log8=a$ and $\log9=b$ are accessible, the frequency windows can move with the height cutoff. Put $B=b-a$ and take $m=2,4$. The profiles are $F_2(z)=1-|z|$ for $|z|\le1$, $F_4(z)=1-6z^2+6|z|^3$ for $|z|\le1/2$, and $F_4(z)=2(1-|z|)^3$ for $1/2\le|z|\le1$, vanishing outside their support. They are the densities of averages of $m$ independent uniform variables on $[-1,1]$, divided by their peak values $p_m(0)$, with $p_2(0)=1,\ p_4(0)=4/3$. Their real even zero tests are $h_{m,c}(t)=B\operatorname{sinc}^m(Bt/m)\cos(ct)/(\pi p_m(0))$, with $\operatorname{sinc}(x)=\sin(x)/x$ extended continuously at zero. In the angular-frequency convention the Fourier transform is $F_m((u-c)/B)+F_m((u+c)/B)$.

By the [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), every nontrivial zero of $\zeta$ has real part $1/2$. Include all positive ordinates up to and including the cutoff height, with multiplicity. Write $\mathcal B(u)=2\cosh(u/2)-e^{-u/2}/(1-e^{-2u})$. The same explicit formula gives the background-calibrated reading

$$
Y_{m,H}(c)=\int F_m((u-c)/B)\mathcal B(u)\,du
-\frac{2B}{p_m(0)}\sum_{0<\gamma\le H}\operatorname{sinc}^m(B\gamma/m)\cos(c\gamma).
$$

Take centers $c_L=a+k/H,\ c_R=b-k/H$ with $z=k/(BH)\in[0,1/4]$. The positive frequency support contains just the prime powers $8,9$, since its exponential range lies in $[64/9,81/8]$. The full-spectrum reading vector is $M_mw$, where $w=(\log2/\sqrt8,\log3/3)^{\mathsf T}$, both diagonal entries of the matrix are $F_m(z)$ and both off-diagonal entries are $F_m(1-z)$. The symmetric and antisymmetric components are scaled by the sum and difference of the two coefficients. The inverse maximum norm is $G_m=[F_m(z)-F_m(1-z)]^{-1}$, bounded by $2$ and $16/11$ for the two kernels, respectively, and tending to one as $H\to\infty$. Retaining the address labels recovers both masses. Erasing the labels recovers their class under interchange.

Use Landau's fixed-frequency formula $S_u(t)=\sum_{0<\gamma\le t}e^{iu\gamma}=-t\Lambda(e^u)e^{-u/2}/(2\pi)+R_u(t)$, with $R_u(t)=O_u(\log(2t))$ for $u>0$, and apply partial summation with $f(t)=t^{-m}e^{i\kappa t/H}$. Since $|f'|\le mt^{-m-1}+|\kappa|t^{-m}/H$, the remainder $-f(H)R_u(H)-\int_H^\infty f'R_u\,dt=O(H^{-m}\log H)$ is uniform for bounded $\kappa$. The leading term is $-\Lambda(e^u)e^{-u/2}H^{1-m}\int_1^\infty v^{-m}e^{i\kappa v}\,dv/(2\pi)$. [Fixed-frequency formula, Gonek equation (1)](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf#page=1)

Expand $\sin^m v$ as $\sum_j q_j e^{2ijv}$, where $q_j=(-1)^j2^{-m}\binom{m}{m/2+j}$ and $-m/2\le j\le m/2$. The left window uses fixed frequencies $a+2jB/m$ and the right window uses $b+2jB/m$, with modulation $\kappa=k,-k$, respectively. Only the central frequency and the endpoint toward the other address contribute linear terms. Let $Q_m$ have diagonal entries $q_0$ and off-diagonal entries $q_{m/2}$, and put $\Phi_m(k)=\int_1^\infty v^{-m}\cos(kv)\,dv$. Taking the largest remainder constant of the finitely many fixed frequencies gives the vector difference

$$
Y_{m,H}-M_mw=-\frac{m^m H^{1-m}}{\pi p_m(0)B^{m-1}}\,\Phi_m(k)Q_mw+O(H^{-m}\log H).
$$

At fixed centers $k=0$, $\Phi_m(0)=1/(m-1)$ and the eigenvalues of $Q_m$ are $(1/4,3/4)$ and $(7/16,5/16)$, respectively. The maximum coordinate truncation bias for the actual two masses is thus $\Theta(H^{1-m})$. Integration by parts gives $\Phi_2(k)=\cos k-k(\pi/2-\operatorname{Si}(k))$ and $\Phi_4(k)=\cos k/3-k\sin k/6-k^2\Phi_2(k)/6$, with $\operatorname{Si}(k)=\int_0^k\sin v\,dv/v$. Alternating Taylor remainder bounds verify a sign change of $\Phi_2$ in $(0.87547510432583495,0.87547510432583500)$ and of $\Phi_4$ in $(1.14562955559984078,1.14562955559984082)$. Choose an exact root $k_m$ in the corresponding interval for each kernel. The leading truncation bias cancels in both windows, giving reconstruction biases of $O(H^{-2}\log H)$ and $O(H^{-4}\log H)$, respectively. Using approximate roots $k'_H$ for the displacements $k'_H/H$ preserves these bounds when $|k'_H-k_m|=O(\log H/H)$, since $\Phi'_m$ is bounded near the root. When the actual centers are used in the inverse, additional reading errors bounded by $\eta$ contribute at most $G_m\eta$ to the maximum-norm error. The asymptotic constants depend on the fixed bandwidth and frequencies. Accurate window calibration and the realization of the two arithmetic readings through geometric lags belong to the instrument model.

**Keep the left window fixed and shift the midpoint window (hand derivation using the fourth- and sixth-order kernels of [Appendix C.1](appendix-c.md#ou-overlapping-prime-power-windows)).** If the left window is fixed at $a+B/4$, place the right window at $a+B/2+k/H$, with real $H\ge64$ and $0\le k\le\pi/2$. Use the same fixed-frequency prefix $S_u(t)$ as above. The harmonics $a+B(d+2j/m)$ at $d=1/4$ miss both prime-power addresses. At $d=1/2$, only the fourth-order terms $j=\pm1$ hit them, each with coefficient $-1/4$. The fourth-order truncation error is therefore $O(H^{-4}\log H)$ on the left and $B(4/B)^4(w_8+w_9)H^{-3}\Phi_4(k)/(4\pi p_4(0))+O(H^{-4}\log H)$ on the right. Since $(\Phi_4(k)/k^3)'=-\cos(k)/k^4$, the root $k_4$ above is the unique shift parameter in this range that cancels the fourth-order leading term. Both sixth-order windows avoid resonance and have error $O(H^{-6}\log H)$. Put $A=F_m(1/4)$, $B_0=F_m(3/4)$, $x=F_m(1/2+k/(BH))$ and $y=F_m(1/2-k/(BH))$. The response rows are $(A,B_0)$ and $(x,y)$. The determinant $Ay-B_0x\ge(A-B_0)F_m(1/2)>0$ allows recovery of both labeled weights. With errors at most $\eta$ per reading, the sharp maximum-norm noise term is $\eta(A+x)/(Ay-B_0x)$. This decreases with the shift, and as $H\to\infty$ its coefficient tends to $62/11$ at order four and $11240064/1055203$ at order six. For fixed $k>0$, the fixed-midpoint inverse misses the first-order response $F_m'(1/2)(w_8-w_9)k/(BH)$ in the right row, producing an error of order $H^{-1}$ even with the complete spectrum.

Return to the windows shifted inward from both prime-power addresses, with centers $c_L=a+k/H$ and $c_R=b-k/H$. Sharing one shift parameter between the fourth- and sixth-order kernels in this family carries a cost. Use the earlier vector truncation formula for these centers with $m=4,6$, taking the sixth-order profile from [Appendix C.1](appendix-c.md#ou-overlapping-prime-power-windows). The diagonal and off-diagonal entries of $Q_6$ are $20/64$ and $-1/64$. Put $P_m(k)=(m-1)\Phi_m(k)$. The Laplace representation of $v^{-m}$ gives the factor $(t\cos k-k\sin k)/(t^2+k^2)$ in the integral for $\Phi_m$, with weight $t^{m-1}e^{-t}/(m-1)!$. Differentiating the original cosine integral and applying the same representation shows that $P_m$ decreases strictly on $(0,\pi/2)$. At the fourth-power zero, the extra factor $t^2/20$ in the sixth-power integral gives more weight to the positive side of the sign change at $t=k\tan k$. The sixth power therefore cancels its leading term at the larger shift $k_6\approx1.279350431549$, leaving a reconstruction bias of $O(H^{-6}\log H)$. Suppose the two kernels are inverted separately with a single shared $k\in[0,\pi/2]$. Divide each maximum-coordinate truncation error by its own fixed-center leading term. The larger of the two normalized errors is minimized to leading order at $-P_4(k)=P_6(k)$. The unique solution is $k\approx1.214552914886$ and the residual leading fraction is $0.073177717307$. This is the asymptotic value in the absence of measurement noise. Inversion at the actual centers also amplifies per-channel measurement errors by factors $1+6z^2+O(z^3)$ and $1+90z^2/11+O(z^4)$ for the fourth and sixth powers, respectively, where $z=k/(BH)$.

`ARGUED` Could a continuous scan of the entire window tolerate more noise? Translate the suspected position $\log m$ to $0$ and scan $[-a,b]$ with $a,b>0$. Assume the analytic background on the window is known and treat the two homogeneous coefficients left by data outside the window as free. Compare an empty window with a single known slope jump $J=(\eta/Z)\Lambda(m)/\sqrt m>0$ at $0$. The smallest uniform distance between the two classes of local curves is

$$
E=\frac{J}{\eta\bigl[\coth(\eta a/2)+\coth(\eta b/2)\bigr]} .
$$

To construct an extremal difference $f$, assign the values $E,-E,E$ at $-a,0,b$ and solve $f''=\eta^2 f$ on each side. In the outward coordinate $x$ on a side of length $\ell$, the solution is $E\sinh(\eta(x-\ell/2))/\sinh(\eta\ell/2)$. It is monotone and stays within absolute value $E$. Its two pieces give exactly the prescribed derivative jump $J$ at the center. Subtracting this extremizer from any other difference with the same jump gives a homogeneous solution across the center. Reducing the absolute error below $E$ at all three sample positions would force two sign changes in this solution, whereas a nonzero $\alpha e^{\eta x}+\beta e^{-\eta x}$ has at most one zero. The three readings therefore already attain the lower bound for uniform distance.

With independently bounded absolute error $\delta$ per reading, guaranteed discrimination holds precisely for $\delta<E/2$. At equality the midpoint of the two extremal curves is consistent with both models throughout the window. For fixed total width, strict convexity of $\coth$ on the positive half-line gives the greatest noise tolerance at $a=b$. For $a=b=d$ the threshold is $J\tanh(\eta d/2)/(4\eta)$, agreeing with the three-point statistic above. This observation model calibrates the local background. Additional global spectral information can constrain the two free coefficients. A separate experiment reads both quadratures of each phase mean. When the common unknown delay satisfies $t=\log 2+x/16$ with $29/64\le x\le37/64$ and all three readings use the same inclusive cutoff $T\ge8192$ or the full spectrum $T=\infty$, a common orientation-preserving affine detector preserves the sign of the area. The signed area formed by two labelled references and the route reading distinguishes the routes. [Common-delay references and error bound](appendix-a-window-cutoffs-and-path-memory.md#ou-app-labelled-common-delay-area)

`MODEL` Can the first prime power reveal which stages of a four-leg route reuse a draw of a zero ordinate? Suppose each preparation chooses a random partition $\Pi$ of the four positions. Each block independently draws a signed zero ordinate from the same centered Poisson-weighted law above, with all positions in that block reusing its draw. For a nonempty subset $S$, apply an equal delay $s/|S|$ at its positions and read the mean total-phase cosine $R_S(s)$. Conditional on $\Pi$, the characteristic function is $\prod_C F_\eta(|C\cap S|s/|S|)$ over blocks meeting $S$. Sign symmetry makes the reading real. If $S$ is contained in one block, its derivative jumps at $s=\log 2$ by $J=(\eta/Z)\log(2)/\sqrt2$. Otherwise every factor has argument strictly between $0$ and $\log 2$ at the scan point and is smooth nearby. Dividing the slope jump of the mixed reading by $J$ therefore gives the probability that $S$ lies in one block. This uses the explicit formula above. Independent draws in separate blocks are an instrument assumption. Two draws that happen to return the same ordinate still count as separate draws.

`ARGUED` Scanning every subset separately can miss dependence. One preparation chooses the partitions $12|34$ or $1|2|3|4$ with equal probability. Another chooses $12|3|4$ or $1|2|34$ with equal probability. Every subset has the same probability of lying in one block, yet the probabilities that each of the two indicated pairs shares a block internally are $1/2$ and $0$ for the simultaneous event.

An instrument that can redraw zeros independently under the same $\Pi$ and read one subset on each trial can also measure the expected product of the two cosines. It must retain the partition and refresh the draws between trials. For two disjoint pairs of positions, take the first-derivative jump in each delay variable at $\log 2$. Conditional on $\Pi$ the expected product factors, so the two jumps multiply. Dividing by $J^2$ gives the joint probability that each pair shares a block internally. Doing this for the $3$ pairings of four positions recovers the probabilities of all $15$ partitions. For each target partition $\pi$, let $z_\pi$ be the probability that each of its blocks is contained in a block of $\Pi$. Normalization, the single-subset experiments and the two-subset experiments above give all these values. Starting with the coarsest partition, recover the probability of exactly $\pi$ by $p_\pi=z_\pi-\sum_{\tau\text{ strictly coarser than }\pi}p_\tau$. With three calibrated zero heights, reading the prime $11$ and $13$ signals at four ordered positions gives a different inverse problem. Uniform weights identify $14$ directions, while positive nonuniform weights distinguish all $15$ sharing partitions. [Three-height calibration and the fifth-slot obstruction](appendix-a-window-cutoffs-and-path-memory.md#ou-app-three-heights-clock-partitions)

`MODEL` The two preparations above agree on every subset's slope jump at the first prime power. If each stage admits phase reversal, set the four delays to $(t,-t,t,-t)$ and record one cosine of the total phase per preparation. Put $f=F_\eta(t)$. A pair sharing a draw cancels its two opposite delays. Independent draws on the pair give cosine mean $f^2$. For the equal mixture of $12|34$ and $1|2|3|4$ the mean total reading is $(1+f^4)/2$. For the equal mixture of $12|3|4$ and $1|2|34$ it is $f^2$. Their difference is $(1-f^2)^2/2$. Each record uses one preparation, with repetition needed to estimate its expectation.

`CERT` Take centered Poisson width $\eta=1/2$ and $t=1/16$. The combined mass of positive ordinate $j$ and its negative is $[\lambda_1(1/4+\gamma_j^2)]^{-1}$. The tabulated $\widehat\gamma_j$ has absolute error at most $3\times10^{-9}$, and $\lambda_1=1+\gamma_{\rm E}/2-\log(4\pi)/2<0.023096$, with $\gamma_{\rm E}$ Euler's constant. For the combined mass of both signs use the lower bound $w_j=10^{-12}\lfloor10^{12}/[0.023096(1/4+(\widehat\gamma_j+3\times10^{-9})^2)]\rfloor$, rounding down to a multiple of $10^{-12}$. For the first $1500$ entries compute $\sum_j w_j\cos(t\widehat\gamma_j)$, add and subtract the unallocated mass $1-\sum_j w_j$, and include the angular uncertainty of the tabulated ordinates. This gives $|f|<0.032$. The first mean is therefore at least $1/2$, and the second is below $0.001024$. Compare the mean cosine of $160$ independent preparations to the threshold $1/4$, selecting the first model above the threshold. Ideal readings lie in $[-1,1]$. The probability of either kind of misclassification is below $0.01$ because the one-sided Hoeffding bound is at most $\exp[-160(1/4-0.001024)^2/2]$. This sample size assumes calibrated signed delays and ideal cosine readings. [Zero table and stated accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

`ARGUED` Recording a single cosine of the total phase per preparation can recover the full distribution of random partitions of four positions. Allow the four leg delays to follow calibrated ratios $c=(1,s,s^2,s^3)$, with $s>0$ and adjustable common scale $t\ge0$. Preparations are independent, the partition probability vector $p$ is fixed, and each block draws independently from the same known, sign-symmetric discrete zero spectrum. Conditional on the partition $\pi$, the mean of one reading is

$$
G_\pi(t)=\prod_{C\in\pi}F_\eta\!\left(t\sum_{j\in C}c_j\right).
$$

Separate preparations at each delay estimate $\sum_\pi p_\pi G_\pi(t)$. There are delay ratios and $14$ nonzero scales for which these scalar means and the normalization $\sum_\pi p_\pi=1$ uniquely determine all $15$ weights.

Consider the four ordinates actually drawn. Group positions with equal values into an observed partition $\rho$. It can only equal or coarsen the preparation partition $\pi$. Ordering by refinement makes the matrix of conditional probabilities triangular. A diagonal entry is the probability that $|\pi|$ independent draws have distinct values. It is positive whenever the spectrum contains at least four distinct atoms of positive mass. Accidental equality between independent block draws contributes only off the diagonal. Thus the $15$ conditional laws of the four ordinates are linearly independent.

Let $S$ be the countable set of atoms. Two distinct tuples $x,y\in S^4$ project to the same total frequency only if $s$ is a root of the nonzero polynomial $(x-y)\cdot(1,s,s^2,s^3)$. Excluding these at most countably many positive roots makes a single projection injective on all tuples. Their projected laws remain linearly independent. Each projected law is sign-symmetric, so its cosine transform is its characteristic function at every real argument. Uniqueness of characteristic functions makes the functions $G_\pi$ linearly independent on $t\ge0$. Their evaluation rows span the full $15$-dimensional space. Starting with the row of ones at $t=0$, one can select another $14$ rows to obtain an invertible matrix $M$. For fixed settings each scalar mean supplies one linear constraint, so identifying arbitrary weights in the simplex requires at least these $14$ constraints.

If the preparation conditions on a finite height cutoff and retains four distinct atoms, the functions $G_\pi$ are finite cosine sums and hence real analytic. Their evaluation rows span the full space on any open delay interval, from which one can select the required nonzero scales. For the complete countable spectrum the argument on the full ray gives existence of a finite set of settings. Once the matrix is calibrated, absolute errors at most $\delta$ in the means give coordinate errors at most $\|M^{-1}\|_\infty\delta$ under direct linear inversion. The scan range and conditioning must be assessed for the chosen spectrum and instrument. With six slots labelled by three heights, some identifiable directions become weak near uniform sampling. Recording the setting on each trial lets the experimenter allocate calibrations under a fixed displacement budget. [The weakest six-slot signal and the two-word acceptance experiment](appendix-a-window-cutoffs-and-path-memory.md#ou-app-six-position-weight-calibration)

`CERT` Can all delays be specified in advance, with an error bound for the recovered partition probabilities? Keep the centered Poisson width $\eta=1/2$, allow independent control of delay signs, and set $t=1/16$. Assign one integer row $d^\pi$ to each partition $\pi$ of the four positions, ordering positions within a block from smallest to largest. Give singleton blocks the value $0$. If there is just one nonsingleton block, assign its $m$ positions the values $(1,\ldots,1,1-m)$. For two pairs, assign $(1,-1)$ to the block containing the smallest position and $(2,-2)$ to the other. The delays are $t d^\pi$. The all-zero row gives normalization $1$. Each of the other $14$ rows measures one total-phase cosine mean.

For the actual partition $\tau$, sum the integer gains within each block $C$. Put $f_k=F_{1/2}(kt)$. The readout matrix is $M_{\pi\tau}=\prod_{C\in\tau} f_{|\sum_{j\in C}d^\pi_j|}$ and the largest index is $3$. If $p$ is the true partition probability vector, the means form $Mp$. On the full zero spectrum these fixed settings satisfy $\|M^{-1}\|_\infty<180$. With an exactly calibrated $M$, absolute errors at most $\epsilon$ in each mean therefore give absolute errors at most $180\epsilon$ in each recovered probability.

To reproduce the bound, use $f_0=1$ and enclose $f_1,f_2,f_3$ in closed intervals of half-width $0.0236$ around $0.0077,-0.1946,-0.1918$, respectively. Sum the certified lower masses of the first $1500$ ordinates times their phase cosines, allowing the full unallocated mass as error. Let $A$ be the matrix computed at the interval centers. For factors with centers $c_j$ and radii $r_j$ set $\Delta_{\pi\tau}=\prod_j(|c_j|+r_j)-\prod_j|c_j|$, using radius $0$ at index zero. Rational elimination gives $\|A^{-1}\|_\infty<26.72$ and $\||A^{-1}|\Delta\|_\infty<0.8513$, with entrywise absolute values on matrices. The geometric series yields $\|M^{-1}\|_\infty\le\|A^{-1}\|_\infty/(1-\||A^{-1}|\Delta\|_\infty)<180$. These enclosures certify invertibility for the full-spectrum matrix. If the matrix itself is calibrated from measurements, its calibration error must also enter the inversion.

`CERT` If a clock can accumulate phase only in the forward direction, $14$ nonzero settings still recover the $15$ probabilities. Keep the centered Poisson width $\eta=1/2$ and the independent draws across blocks. Each four-digit string below lists the four delay coefficients in stage order, in units of $2/5$. The first six settings place the same delay on each of the six possible pairs of positions.

$$
0022,\ 0202,\ 0220,\ 2002,\ 2020,\ 2200,\quad
2110,\ 2101,\ 0112,\ 1021,\quad
3331,\ 1111,\ 1331,\ 3311 .
$$

Add the normalization row $0000$ and construct the matrix by the block products above. The largest sum of coefficients within a block is $10$. On the full zero spectrum its inverse satisfies $\|M^{-1}\|_\infty<67$. With an exactly calibrated matrix, absolute error at most $\epsilon$ in each mean cosine therefore gives absolute error at most $67\epsilon$ in each recovered partition probability.

For $k=1,\ldots,10$ the values $F_{1/2}(2k/5)$ lie in intervals of half-width $0.000970$ around the following centers in order:

$$
0.111272,\ 0.085979,\ 0.057252,\ -0.389590,\ -0.154115,\ -0.343811,\ -0.127128,\ 0.044310,\ 0.129199,\ 0.239373.
$$

For the first $100000$ tabulated ordinates, multiply each lower mass bound by an enclosure for its phase cosine. The unallocated mass under the same normalization is less than $0.000968$ and is included in the interval bounds. Rational elimination as above gives $\|A^{-1}\|_\infty<52.32$ and $\||A^{-1}|\Delta\|_\infty<0.217$, yielding the stated error factor. The settings use only forward or zero delay, with maximum individual delay $6/5$. [Zero data and stated accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

`CERT` The ten published interval centers also give an estimator that can be used directly. Let $A$ be the matrix at those centers, $M$ the exact full-spectrum matrix and $p$ the partition probability vector. Collect $N$ independent preparations at each nonzero setting, recording ideal total-phase cosines in $[-1,1]$. Let $\widehat m$ contain the empirical means and set the normalization row exactly to $1$. The estimator $\widehat p=A^{-1}\widehat m$ uses only the listed centers and the observations. With probability at least $0.99$, all $15$ coordinates simultaneously satisfy

$$
|\widehat p_i-p_i|\le0.01775+\sqrt{2(298.38)\log(3000)/N}.
$$

For example, $710000$ independent preparations per setting give simultaneous absolute errors below $0.10$. With $4600000$ per setting the bound falls below $0.05$. These are sufficient counts under the specified ideal readout model.

The first term comes from the finite widths of the spectral enclosures. Expand each entry of $A^{-1}M-I$ in the ten errors $h_k$ about the stated centers. Collect like monomials before summing their absolute bounds with $|h_k|\le0.000970$. Every resulting entry is bounded in absolute value by $0.01775$. Occurrences of the same $h_k$ across the matrix refer to the same spectral calibration error. Because $p$ is nonnegative with sum $1$, the entrywise bound controls the bias on every probability vector. The second term covers sampling. In each row of $A^{-1}$, sum the squared coefficients outside the normalization column. The largest such sum is below $298.38$. The weighted Hoeffding inequality for the independent bounded cosines, followed by a union bound for both tails of the $15$ coordinates, gives the displayed guarantee.

`MODEL` If the four-leg delay experiment has an unknown common phase gain $g$, can its partition probabilities and gain both be inferred from the same data? First take the full centered spectrum above. The readout matrix $M(1)$ is invertible at $g=1$, and its entries are continuous in $g$. For any interior probability vector $p$, the exact data $M(1)p$ also equal $M(g)p(g)$ at every gain sufficiently close to $1$, where $p(g)=M(g)^{-1}M(1)p$ stays strictly positive. The normalization row keeps its sum at $1$. Thus these settings alone leave an interval of indistinguishable gains even with exact means.

`CERT` Conditioning on the first four conjugate pairs and renormalizing also gives an explicit change in the partition probabilities. Take positive ordinates $14.134725142,21.022039639,25.010857580,30.424876126$ with error half-width $0.000000003$ each and pair masses proportional to $(1/4+\gamma^2)^{-1}$. Use the same nonnegative delays on this finite preparation. Give each partition probability $1/15$ in $p$. The exact readings at gain $1.00001$ are reproduced at gain $1$ by $p'=M(1)^{-1}M(1.00001)p$. Interval elimination gives $0.06656<p'_j<0.06673$. On row $0022$, changing the gain at fixed $p$ increases the mean cosine by a quantity in $(0.000023,0.000025)$, so $p'\ne p$. [Tabulated ordinates](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

For that same finite preparation, add a reference experiment in which all stages are known to share one ordinate. Write $F(t)=\mathbb E\cos(t\Gamma)$ and suppose its click probability is $q_t=b+h[1-F(gt)]/2$, with $h>0$ and $b,h,g$ constant across reference settings and giving valid probabilities. Use the three delays $t=0,2/5,4/5$. The difference ratio

$$
\frac{q_{4/5}-q_0}{q_{2/5}-q_0}
=\frac{1-F(4g/5)}{1-F(2g/5)}
$$

cancels the dark-count offset and contrast. On $0.999\le g\le1.001$ the denominator $1-F(2g/5)>0.746$, and the derivative of the right side with respect to $g$ lies in $(-8.37,-8.28)$. To reproduce the bounds, divide the gain interval into $1000$ equal parts and apply interval arithmetic to the weighted cosine sum and its derivative on each. Exact reference means identify the gain on this interval. The zero delay and one nonzero delay then give $b,h$ respectively. This calibration requires a reference preparation with known block structure.

`CERT` How accurately can the four-pair preparation be calibrated when both the references and the four-leg readings have errors? Keep the finite preparation and fixed detector above, assume $0<h_0\le h\le1$, and take the unknown gain in $I=[0.999,1.001]$. Suppose every reference and partition-experiment click probability has absolute error at most $\epsilon$. Put $d_*=0.373h_0$ and require $2\epsilon<d_*$. Project the observed difference ratio onto the range of the theoretical ratio over $I$, then invert the monotone function above to obtain $\widehat g$. Then

$$
|\widehat g-g|\le Z=\frac{2\epsilon(1+1.087)}{8.28(d_*-2\epsilon)} .
$$

The reference denominator $q_{2/5}-q_0$ is at least $d_*$. The numerator and denominator each have error at most $2\epsilon$, and the true ratio is below $1.087$. These bounds and the lower bound on the slope magnitude give the result. Set $\widehat b=\widehat q_0$ and project $2(\widehat q_{2/5}-\widehat q_0)/[1-F(2\widehat g/5)]$ onto $[h_0,1]$ to get $\widehat h$. Since $1-F(2g/5)>0.746$ and its gain derivative has magnitude below $1.5$, we have $|\widehat h-h|\le H=(4\epsilon+1.5Z)/0.746$.

For each reported partition-experiment probability $\widehat q_j$, estimate the mean cosine by $1-2(\widehat q_j-\widehat b)/\widehat h$. Keep the normalization row fixed at $1$. Inverting with $M(\widehat g)$ yields

$$
\|\widehat p-p\|_\infty
\le 28.63\left[(4\epsilon+2H)/h_0+15.43Z\right].
$$

On $I$ one has $\|M(g)^{-1}\|_\infty<28.63$ and every entry has gain derivative of magnitude below $15.43$. To reproduce these bounds, split $I$ into $100$ equal subintervals, invert the matrices over each using the preceding ordinate enclosures, and differentiate the block products. Since the true probabilities sum to $1$, matrix drift changes each predicted mean by at most $15.43Z$. The other terms come from removing the dark-count offset and contrast. For example, $h_0=0.8$ and $\epsilon=0.0001$ give gain error below $0.000170$ and error below $0.16$ in every partition probability. If $\epsilon$ is statistical, the conclusion holds on the event that all input errors simultaneously meet the bound.

`MODEL` A finite example fixes the parameters of the prime-power scan. Take one lap, $q_+$, $n=k$, and unit gain. Set the budget so that $\cos a\cos b=9/25$. The rectangle can vary continuously from a vanishing edge to $a=b=2\arctan(1/2)$. The accessible lag includes all positive values up to $2a\sin a=(16/5)\arctan(1/2)>1.48$. At spectral width $\eta=1/2$, the centered Poisson law gives

$$
Z_{1/2}(0)=\frac{\xi'(1)}{\xi(1)}
=1+\frac{\gamma_{\rm E}}2-\frac12\log(4\pi).
$$

Here $\xi(s)=s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)/2$. Evaluating the logarithmic derivative of the paired-zero product at $s=1$ gives the first equality. Substitution of $\zeta(s)=1/(s-1)+\gamma_{\rm E}+O(s-1)$ gives the second.

Set the window half-width to $d=\log(9/8)$. With center $\log(3/2)$ the exponentiated window is $[4/3,27/16]$, containing no prime power. With center $\log2$ it is $[16/9,9/4]$, containing only $2$. Both three-sample windows lie inside the accessible range of this single lap. With calibrated background and $Z$, the per-sample absolute error threshold above is $(\log2)\tanh(d/4)/(4Z\sqrt2)\approx0.15618$. This number refers to the normalized full-zero reading. Realizing it requires preparing the specified arithmetic spectrum and measuring its expectation.

`MODEL` If the spectrum admits independent repeated draws, the tolerance in the preceding example translates into a trial count. At lag $s$ draw an independent $\Gamma$ and record $X=\cos(s\Gamma)$. One can also independently generate a binary $\pm1$ outcome with conditional mean $\cos(s\Gamma)$ given $\Gamma$. In either case $-1\leq X\leq1$ and $\mathbb EX=F_\eta(s)$. Average $M$ readings at each of the six points for the two windows. Hoeffding's inequality and a union bound give

$$
\Pr\!\left(\max_{1\le j\le6}|\widehat F_j-F_j|\geq\epsilon\right)
\leq 12e^{-M\epsilon^2/2}.
$$

With $\epsilon=0.15$ and $M=631$ the right side is below $0.01$. Thus with exact background and spectral normalization, no lag bias, and the stated independent sampling, a total of $3786$ records suffices for all six means to fall within tolerance with probability at least $0.99$. This is a sufficient design bound. Systematic error in preparation or clock calibration would consume part of the same error budget.

**How many zero pairs distinguish the two arcs? (model, hand derivation and interval calculation).** Keep the three-sample prime-$2$ readout and compare one direct arc with two equal orthogonal legs. At the first positive zero ordinate $\gamma_1$, put $a=2\arctan(1/(2\gamma_1))$ and $\Delta=2a-\arccos(\cos^2a)$. Calibrate the nominal lags of the direct and broken routes to $c=\log2$ and $b=c+\Delta$. The actual lag on either route may differ from its center by at most $\tau=0.01$, with the same offset on all three samples of a preparation. Set $h=\Delta-\tau$ and $\eta=1/2$. Use the same fixed background baseline and retain only the three-sample linear contrast.

Suppose the instrument can isolate the conjugate zero pairs indexed by $J$, retaining their original weights and the full normalization $Z=Z_{1/2}(0)$. Its clean contrast is $S_J(s)=\sum_{j\in J}w_j\cos(\gamma_j s)$ up to a common constant, with $w_j=2[\cos(\gamma_jh)-\cosh(\eta h)]/[\eta(\gamma_j^2+\eta^2)]$. Independent errors bounded by $\delta$ on each normalized raw sample allow all contrast errors in $[-N\delta,N\delta]$, where $N=2Z[1+\cosh(\eta h)]/\eta$. The clean response on each lag interval ranges over a compact interval. Their distance divided by $2N$ is the critical raw error, and guaranteed classification requires a strictly smaller error.

At $\delta=0.01$, taking the leading $K$ pairs in height order succeeds exactly for $K=14$ or $K\ge17$. Pair 14 raises the critical value to approximately $0.01240928$. With 15 and 16 pairs it falls to $0.00856389$ and $0.00922455$. Interval arithmetic bounds the responses on the finite prefixes. Beyond the first 2116 pairs the omitted mass of the complete spectrum gives a uniform critical value above $0.01007686$. If distinct indices can be selected freely, three suffice. The unique triple maximizing the critical value is $\{10,13,20\}$, with critical value approximately $0.01306991$. Comparing the adjacent endpoints of the two lag intervals bounds the critical value of every two-pair set below $0.009404$. For triples the endpoint comparison and a bound on the higher indices leave only $10,13,20,27$ as possible indices for a maximizer. Comparing the extrema of the surviving three-term responses on both intervals identifies the optimal triple. [Fixed weights, interval certificates and index selection](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7287659279)

`ARGUED` The same spectral reading can calibrate a clock offset. For nominal lag $s$ and actual lag $s+x$, the full signed Poisson spectrum gives

$$
|F_\eta(s+x)-F_\eta(s)|\leq\sqrt{2(1-F_\eta(x))},\qquad
\left|\frac{F_\eta(s+x)+F_\eta(s-x)}{2}-F_\eta(s)\right|
\leq 1-F_\eta(x).
$$

The first inequality applies Cauchy–Schwarz to the expectation of $e^{is\Gamma}(e^{ix\Gamma}-1)$. The second uses the real cosine response of the paired zeros. Its error is $\mathbb E[\cos(s\Gamma)(\cos(x\Gamma)-1)]$, whose modulus is at most $\mathbb E[1-\cos(x\Gamma)]$. If offsets $+x$ and $-x$ can be imposed with equal probability independently of the ordinate, the symmetrized reading still admits one bounded outcome per draw.

For example, retain the preceding statistical tolerance of $0.15$ and bound systematic bias by $0.006$. Their sum is below the exact threshold for the prime two window. For a one-sided offset it suffices that $1-F_\eta(x)\leq0.000018$. For equiprobable opposite offsets it suffices that $1-F_\eta(x)\leq0.006$. Both conditions measure the same normalized response near the origin and can be checked against the instrument's offset calibration.

**Locating two clock shifts by feedback (model, hand derivation).** If the clock can take two shifts on individual preparations, can population readings recover both shifts and their weights? Let the law of $T$ have at most two atoms on a known interval $[L,L+H]$, with $0<H<d$ and $\eta>0$. At every setting assume the window isolates the same known prime power. Correct the background on each preparation and divide by its known prime-power mass. The instrument reports the exact population reading $O(c)=\mathbb E W_d(T-c)$ of the same law and can select the next center from earlier readings.

First read the left endpoint $L$. Since $f(t)=W_d(t-L)$ decreases strictly on the known interval, $c=f^{-1}(O(L))$ is unique. Read $O(c)$ and put $D=W_d(0)-O(c)$. If $D=0$, all the mass is at $c$. Otherwise the two atoms satisfy $x<c<y$. Let $p$ be the mass at $x$ and $K=\cosh(\eta d)$. The bounds $1\le|f'|\le K$ and the identity $p(f(x)-f(c))=(1-p)(f(c)-f(y))$ place the ratio of $p(c-x)$ and $(1-p)(y-c)$ between $1/K$ and $K$. Hence $D\le K(K+1)\min(c-x,y-c)$. The third center $c'=c+D/[2K(K+1)]$ also lies strictly between the atoms.

Why do these three readings suffice? Put $X=e^{\eta(x-L)},Y=e^{\eta(y-L)},E=e^{\eta d}$ and $U=pX,V=p/X,J=(1-p)Y,Z=(1-p)/Y$. At each of the two interior centers, set $k=e^{\eta(c-L)}$ or $e^{\eta(c'-L)}$. The corresponding $2\eta O$ has the form $Ak+B/k$, where $A=EZ-V/E$ and $B=EU-J/E$. The distinct centers determine $A,B$. The endpoint reading now gives $V-U=(2\eta O(L)-A-B)/(E+1/E)$. As functions of $V$, all of $U,J,Z$ are affine with positive slope. Where all four are positive, the left side of $\sqrt{UV}+\sqrt{JZ}=1$ increases strictly, and the input model guarantees a root. Thus $p=\sqrt{UV},X=\sqrt{U/V},Y=\sqrt{J/Z}$ recover positions and weights.

Two adaptive centers cannot identify every two-atom law. Fix a first reading and choose two disjoint open intervals of possible atom positions whose point responses straddle that reading. The weights can vary continuously to keep the first reading fixed, so the second center is fixed too. Its response is a continuous function of the position pair. On a small circle of such pairs, the difference between responses at opposite ends of a diameter changes sign after half a turn. Somewhere two distinct pairs therefore give the same second reading. If the first point response is constant, take equal weights. This minimum number of readings concerns deterministic feedback from exact population means. [Reconstruction, the two-reading lower bound and noisy center selection](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286493397)

`ARGUED` Take six readings $Y_j=g_kF_k(s_j)+b_k$ at each bandwidth $k=\eta,2\eta$ on the same calibrated grid $s_j=s_0+jd$ ($j=0,\ldots,5$, $0<s_0<s_5<L_N$). Each set has its own unknown positive gain and constant offset. Suppose both satisfy the local Poisson identity with known background $B$ and the same finite nonzero positive source $\mu$ on $[s_2,s_3]$. Center the hat $W_i$ of half-width $d$ at $s_i$, using bandwidth $k$, and put $I_i=\int W_iB$ and $r_i=\int W_i\,d\mu$. The three-point contrast of $F_k$ is $(k/Z_k)(r_i-I_i)$. [Three-point hat integral and background correction](https://github.com/the-omega-institute/trureturing-books/blob/90a828d62e23e2b53cf6f4f97ab65919e39688f1/books/omega-unification/zh/ch03-s04-s07-clocked-rectangles-and-observer-readouts.md)

Write $c_k=2\cosh(kd)$ and $y_i=Y_{i-1}-c_kY_i+Y_{i+1}$. Then $y_i=(2-c_k)b_k+\lambda_k(r_i-I_i)$, with effective gain $\lambda_k=g_kk/Z_k$. The two outer hats vanish on the central cell, including its endpoints. Since $B$ increases, $J=I_4-I_1>0$. With $\tau_i=(I_i-I_1)/J$, the outer contrasts calibrate each set and cancel its offset:

$$
\lambda_k=\frac{y_1-y_4}{J},\qquad
r_i=\frac{y_i-(1-\tau_i)y_1-\tau_i y_4}{\lambda_k}\quad(i=2,3),\qquad
M(\pm k)=\frac{k(r_2+e^{\pm kd}r_3)}{\sinh(kd)}.
$$

Expanding the two inner hats gives $W_2(s)+e^{\pm kd}W_3(s)=\sinh(kd)e^{\pm k(s-s_2)}/k$ throughout the central cell, so $M(\pm k)=\int e^{\pm k(s-s_2)}d\mu(s)$. Put $P_k=M(k)M(-k)$, $D=P_{2\eta}-P_\eta$, $A=\eta d$ and $m=\mu([s_2,s_3])$. Averaging the product integral with its variables exchanged gives $P_k=\iint\cosh(k(s-t))\,d\mu(s)d\mu(t)$. Thus $D$ integrates $h(\eta(s-t))$, where $h(u)=\cosh(2u)-\cosh u$. The positive even-power coefficients give $3u^2/2\le h(u)\le h(A)u^2/A^2$ for $|u|\le A$. Using $\iint(s-t)^2d\mu(s)d\mu(t)=2m^2V$ for the lag variance $V$ under $\mu/m$, and $m^2\le P_\eta\le m^2\cosh A$, gives

$$
\frac{d^2D}{2h(A)P_\eta}\le V\le\frac{\cosh(A)D}{3\eta^2P_\eta}.
$$

In particular, $D=0$ exactly when the source is concentrated at one point.

**The mass range of the common Poisson source.** `ARGUED` Put $x=e^{\eta(s-s_2)}\in[1,R]$ with $R=e^{\eta d}$, move the source measure to the $x$ coordinate, and set $d\nu=x^{-2}d\mu$. The four readings give moments $m_j=\int x^j\,d\nu=M((j-2)\eta)$ for $j=0,1,3,4$. The missing moment $m_2=z$ is the total source mass. The feasible masses form a closed interval consisting of the values of $z$ for which both matrices are positive semidefinite.

$$
\begin{pmatrix}m_0&m_1&z\\m_1&z&m_3\\z&m_3&m_4\end{pmatrix},
\qquad
\begin{pmatrix}
(R+1)m_1-Rm_0-z & (R+1)z-Rm_1-m_3\\
(R+1)z-Rm_1-m_3 & (R+1)m_3-Rz-m_4
\end{pmatrix}.
$$

The first matrix tests squares of quadratics. The second tests squares of linear polynomials multiplied by $(x-1)(R-x)$. These tests suffice because every nonnegative polynomial of degree at most four on the interval has such a sum-of-squares representation. The unique source at the lower endpoint uses at most two support points. The unique source at the upper endpoint is supported on the cell endpoints and at most one interior point. The endpoints can differ even with exact readouts. If the source is known to have at most two support points, the four moments identify it uniquely. [Proof of the mass range, extremizers, and a five-point witness](https://github.com/the-omega-institute/trureturing-books/issues/4447#issuecomment-7284519604)

The readings also test whether the actual source uses only cell endpoints. The quantity $-M(2\eta)+R M(\eta)+M(-\eta)-R M(-2\eta)$ is the integral of the nonnegative polynomial $(x-1)(R-x)(x^2+x+1)$ against $\nu$. It vanishes exactly for endpoint sources, whose weights follow from two independent moment equations.

For equally spaced bandwidths $\eta,\ldots,n\eta$, set $d\nu=x^{-n}d\mu$. Only the middle moment $m_n=z$ is unknown. The two positivity tests extend to $(m_{i+j})_{0\le i,j\le n}$ and $((R+1)m_{i+j+1}-Rm_{i+j}-m_{i+j+2})_{0\le i,j<n}$. Their simultaneous positive semidefiniteness still gives the exact interval of compatible masses. Each endpoint has a unique source. One uses at most $n$ points, and the other uses only the cell endpoints and at most $n-1$ interior points. The former minimizes the mass for even $n$ and maximizes it for odd $n$.

There is also a sharp bound across all possible readings. Set $U=\cosh(\eta d/2)$ and $T_n(\cos\theta)=\cos(n\theta)$. If two positive sources give the same $2n$ moments, their masses $m_+\ge m_->0$ satisfy

$$
\frac{m_+-m_-}{m_++m_-}\le \frac1{C_n(U)},\qquad
C_n(U)=\frac1\pi\int_0^\pi T_n\!\left(\frac{U+1-2\cos\theta}{U-1}\right)d\theta.
$$

In the centered coordinate $u=\cosh(\eta(s-s_2)-\eta d/2)\in[1,U]$, put $P(u)=T_n((U+1-2u)/(U-1))$. Its absolute value is at most one on this interval. Because $1-P/C_n$ has zero constant Chebyshev coefficient, its integral is computable from the centered sums of positive and negative moments. It estimates the mass of any positive source to relative error at most $1/C_n$. Lagrange interpolation at the alternating extrema $P=\pm1$, followed by reflection about the cell center, gives two positive sources with the same $2n$ readings that attain the bound. Their $2n+1$ distinct locations are also the minimum needed for such an ambiguity. For example, at $e^{\eta d}=4$ the largest mass ratios for $n=1,2,3$ are $5/4,113/112,3173/3172$. [Moment interval, extremizers, and exact replay](https://github.com/the-omega-institute/trureturing-books/issues/4447#issuecomment-7286178387)

The calibration coordinates determine how this mass estimator amplifies moment errors. Let $h=(U+3)/(U-1)$ and bound the independent absolute error of each moment by $\varepsilon$. For this linear estimator the maximum additional error is $\varepsilon[T_n(h)/C_n-1]$ for centered moments and $\varepsilon[T_n(h+2)/C_n-1]$ when the same error box applies to the original uncentered moments. The alternating Chebyshev coefficient signs of $1-P/C_n$ give these factors by evaluation at $-1$ and $-U$, respectively. For fixed cell width, the first amplification grows as $\sqrt n$ and the second grows exponentially. [Noise amplification and asymptotic proof](https://github.com/the-omega-institute/trureturing-books/issues/4447#issuecomment-7286232889)

`MODEL` For the normalized full Poisson spectra, the explicit formula above supplies the same prime-power masses $\Lambda(n)/\sqrt n$ at both bandwidths. Take $s_2=\log127$, $s_3=\log128$, $d=\log(128/127)$ and $\eta d=\log2$. After exponentiation, the scan endpoints lie in $(125,126)$ and $(130,131)$, respectively. Of the intervening integers, only $127$ and $128=2^7$ are prime powers. Their masses $a=\log127/\sqrt{127}$ and $b=\log2/\sqrt{128}$ lie at the central endpoints. Only the two cross terms contribute to $D$, giving $2ab\,h(\log2)=7ab/4$. The first three terms of $\log2=2\sum_{n\ge0}3^{-2n-1}/(2n+1)$ and a geometric tail bound give $0.693<\log2<0.694$. With $1/128<d<1/127$ and $\log127=7\log2-d$, this gives $0.0458<D<0.0465$ and $a+b<1/2$.

For effective gains $3/2$ and $7/5$, allow absolute errors of at most $10^{-12}$ in each raw reading. Each contrast error is at most $E=(25/4)10^{-12}$ because $c_k\le17/4$. On this scan $B'>\sinh(s/2)>5$. The outer hats are shifted by $3d$ and each has area at least $d^2$, so $J>15d^3$. The fitted gain therefore changes by at most $2E/J<2\cdot10^{-6}$ and stays above one. Each inner numerator is an interior contrast minus a convex combination of the outer contrasts, so its error is at most $2E$. Since $k/\sinh(kd)<128$, $e^{\pm kd}\le4$, $M(k)<2$ and $M(-k)<1/2$, each recovered moment changes by less than $2E\cdot128\cdot5+4\cdot10^{-6}<5\cdot10^{-6}$. Expanding both products gives $|\widehat D-D|<3\cdot10^{-5}$, so $0.0457<\widehat D<0.0466$. A physical implementation still has to prepare both spectra, reach the six lags, and verify the common source, empty outer hats, affine response and error budget.

**Six-lag mass readout at zero width.** `ARGUED` Use [@thm-ou-ch03-imported-rh] for the critical-line input and let $S_j=\sum_\gamma|\gamma|^{-j}$ count both signs and multiplicity. Both $S_2$ and $S_4$ are finite. The normalized spectrum has $k/Z_k\to1/S_2$, so its zero-width law has probability weights $|\gamma|^{-2}/S_2$. The sum of absolute probability differences from this law at width $k$ is at most $2k^2S_4/S_2$, by $|\gamma|^{-2}-(k^2+\gamma^2)^{-1}\le k^2|\gamma|^{-4}$ and normalization. Thus $F_k$ converges uniformly, and the local explicit formula passes to zero width.

On the same fixed six-lag grid, the zero-width contrast is $y_i=Y_{i-1}-2Y_i+Y_{i+1}$ and the hats are triangles $W_i(s)=(d-|s-s_i|)_+$. Keep the definitions of $I_i,J,\tau_i$. The two inner hats sum to $d$ on the central cell, where the outer hats vanish. Write $D_0=y_1-y_4$ and $A_0=y_2+y_3-(2-\tau_2-\tau_3)y_1-(\tau_2+\tau_3)y_4$. With positive zero-width detector gain $g_0$, the two statistics are $D_0=\lambda_0J$ and $A_0=\lambda_0dm$, where $\lambda_0=g_0/S_2$ and $m$ is the mass of the central source. Hence a single spectrum recovers $m=JA_0/(dD_0)$ from readings with unknown gain and offset.

If each raw reading has absolute error at most $\varepsilon$, then $D_0,A_0$ change by at most $8\varepsilon,12\varepsilon$, respectively. For $8\varepsilon<\lambda_0J$, the mass error is at most

$$
\frac{(12J/d+8m)\varepsilon}{\lambda_0J-8\varepsilon}.
$$

If the instrument provides positive widths, averaging the two centered moments at small $k$ incurs relative mass bias at most $\cosh(kd/2)-1$. On a fixed grid with the effective gain bounded below, the six-lag calibration keeps a bounded error coefficient as $k\to0$. Taking $k=O(\sqrt\varepsilon)$ thus keeps the mass error at $O(\varepsilon)$. [Zero-width proof and error replay](https://github.com/the-omega-institute/trureturing-books/issues/4447#issuecomment-7286378072)

## G.5.3 When is a spectral ordinate drawn again? {#clock-ou-native-rectangle-spectral-memory}

`MODEL` Vary when the arithmetic draw is made in the same rectangle program. Let $s_j$ be the signed lag accumulated over block $j$. A single zero ordinate retained throughout gives the terminal reading $F_\eta(\sum_j s_j)$. One draw shared within each block and refreshed independently between blocks gives $\prod_jF_\eta(s_j)$, since each block accumulates one phase conditional on its ordinate. Both readings use the same normalized positive spectrum.

`ARGUED` Write $c_\eta=\lim_{x\to0}(1-F_\eta(x))/(|x|\log(1/|x|))>0$, as given by the full centered Poisson cusp. For an increasingly fine partition suppose $V=\sum_j|s_j|$ tends to a finite positive value and $\max_j|s_j|\to0$. Discard zero blocks and put $\omega_j=|s_j|/V$. Then

$$
\frac{-\log\!\left(\prod_j F_\eta(s_j)\right)}
 {V\,H(\omega)}\longrightarrow c_\eta,\qquad
H(\omega)=\sum_j\omega_j\log(1/\omega_j).
$$

Indeed, the factors are positive near one, and $-\log F_\eta(x)\sim c_\eta|x|\log(1/|x|)$ has a uniform relative error bound on a shrinking window. Also $\sum_j|s_j|\log(1/|s_j|)=V[H(\omega)-\log V]$ and $H(\omega)\geq\log(1/\max_j\omega_j)\to\infty$. These relations give the limit.

For example, at fixed aspect ratio and fixed total logarithmic time take each of the $N$ laps as an independent block. When the total absolute lag tends to $V_*>0$, the reading is $N^{-c_\eta V_*+o(1)}$. Reversing every other lap in an even-length sequence gives exactly one for a single ordinate retained throughout, while refreshing at each lap still gives this decay. With fixed total time on the constant-speed clock, a fixed aspect ratio gives per-lap lag $O(N^{-2})$. The total logarithmic loss with refresh is then $O(\log N/N)$ and tends to zero. The arithmetic distinction depends on both the clock and the timing of spectral sampling.

`MODEL` With both arms matched in endpoint and accumulated time, can a terminal reading test whether the spectral reference was refreshed along the way? Use the [two native closed words of the Pell family](appendix-a-rational-orthogonal-gates.md), writing $B=(30030,14,33)$ for the broken route and $D=(910,33)$ for the direct route. Each cycle returns to the starting spinor and the normalized time difference is $d_H>0$. One arm executes $B^mD^m$ and the other $D^mB^m$. The arms have relative lags $t=md_H$ and $-t$ before and after the exchange, with exactly equal total clock times. Assume a shared zero ordinate held fixed within each half. At the midpoint redraw it from the same symmetric law with probability $r$ independent of the ordinate. Under ideal cosine detection, let $p$ be the click probability for the first half alone and $p_{\rm e}$ the probability for the complete exchange. The centered spectral characteristic function $F$ is real, giving

$$
p=(1-F(t))/2,\qquad p_{\rm e}=r[1-F(t)^2]/2=2r p(1-p).
$$

Whenever $0<p<1$, these two population rates identify $r$ in this model. A retained ordinate cancels its own phase exactly across the exchange. An independent redraw gives the squared modulus of the characteristic function. The test assumes a shared reference within each half and an instrument with no additional phase drift.

`CERT` Take $H=25,\ m=1805$, so $t=1805\log(1+16/673^2)$. By the critical-line theorem [@thm-ou-ch03-imported-rh], with the centered Poisson preparation of width $1/2$, $|F(t)|<0.0015$. For the first $100000$ tabulated positive ordinates $g$, use half-width $0.000000003$ and lower pair masses $w_g=[0.023096(1/4+(g+0.000000003)^2)]^{-1}$. Take the absolute value of their weighted interval cosine sum and add the entire unallocated mass $1-\sum_gw_g$ to obtain the bound. With a redraw at every midpoint, the probability of missing every click in $10$ independent records is below $0.001$. Holding the same reference throughout gives exactly zero click probability in the ideal instrument.

`MODEL` Can two equal halves distinguish the direction of a general stationary transition at the midpoint? Let $(X,Y)$ be the signed zero ordinates for the two halves, with the same marginal distribution. At every delay $t$ the exchange reads $\mathbb E\cos(t(X-Y))$, invariant under exchanging $X,Y$. In the preceding centered spectrum of width $1/2$, take the first three positive ordinates $g_i$, indexed cyclically. From the mass of each pair that would keep its original value, move $0.06$, split equally between signs, from $\pm g_i$ to the same sign of $\pm g_{i+1}$. Keep all remaining mass at its original value. Each pair has mass exceeding $0.06$, and incoming and outgoing masses agree at every pair. Reversing the cycle gives a second transition with the same marginals. Their entire cosine curves agree for all balanced two-block exchanges.

Both endpoints and total arm times can still be matched in a discriminating experiment. Take $H=25$ and set $s=11200d_H,\ t=10600d_H$. Use the native closed words above to implement successive relative lags $(s,-t,t-s)$ and make an independent centered spectral draw for the third block. Use a second set of independent records for $(t,-s,s-t)$. Both sums of lags vanish, with a common real factor $F(s-t)$ from the third block. For the forward cycle, the mean cosine in the first setting minus that in the second is

$$
0.06F(s-t)\sum_i[\cos(sg_i-tg_{i+1})-\cos(sg_{i+1}-tg_i)] .
$$

The reverse cycle changes its sign. Every diagonal mass contributes equally to the two cosine means and cancels in their difference.

`CERT` For the specified full spectrum and precision, $F(600d_H)>0.43$ and the bracketed terms sum to more than $1.97$. Hence the ideal click probabilities of the settings differ by more than $0.025$. The first bound uses the same table of $100000$ pairs and the entire unallocated mass. The second uses only the first three pairs. Take $7500$ independent records per setting and classify the direction by the sign of the difference of the two click rates. Hoeffding's inequality for the independent bounded readings gives error at most $\exp[-7500(0.025)^2]<0.01$. The two candidate transition directions are specified by construction. An independently refreshed third block is a separately calibratable observation assumption.

For $a,b$ independent records in the two settings, count a tie as an error. In either direction the one-sided Hoeffding bound on the error probability is $\exp[-2(0.025)^2ab/(a+b)]$. With $N=a+b$ fixed, the product $ab$ is largest when the counts differ by at most one. At $N=14736$ the best bound is about $0.01000170$. At $N=14737$ a split of $7368$ and $7369$ gives about $0.00999858$. Thus $14737$ is the smallest total that certifies an error probability below one percent using this inequality and the established lower bound $0.025$ on the probability gap.

Keeping both spectral bounds before rounding reduces the record count. The detector assigns click probability $(1-C)/2$ to a mean cosine $C$. The forward cycle gives the first setting the larger cosine mean and the smaller click probability. The ordering reverses for the reverse cycle. The absolute click-probability gap exceeds $0.06\cdot0.43\cdot1.97/2=0.025413$. Using this margin gives a best bound of about $0.01000147$ at a total of $14261$ and about $0.00999824$ at $7131$ records per setting. Thus the two spectral bounds lower the total needed for this guarantee from $14737$ to $14262$.

`ARGUED` If the viewing axis may turn between two observations of one route, how far must it turn to hide both displacements within tolerance? Use the [native right turn](appendix-a-rational-orthogonal-gates.md) and the [notation for a common Hopf axis](appendix-a-native-gate-calibration-and-clocks.md#ou-native-gate-common-hopf-axis), with initial spinor $q$, junction $y$, and endpoint $z$. Put $v=\operatorname{Im}(\bar q y),\ w=\operatorname{Im}(\bar q z)$, and let $\theta$ be the acute angle between their unoriented real axes. In each reading use the same axis for the initial-state control and the relevant vertex, allowing a projected chord of at most $\epsilon$. If the projective angle between the viewing axes is at most $\delta$, a choice hiding both displacements exists exactly when

$$
\delta+\arcsin\min(1,\epsilon/(2|v|))+\arcsin\min(1,\epsilon/(2|w|))\ \ge\ \theta .
$$

Each reading equals twice the magnitude of the cross product of the corresponding imaginary vector with the viewing axis, so the axes must lie in projective balls of the indicated angular radii. The triangle inequality gives necessity. Choosing the two axes toward each other on a shortest arc joining $[v],[w]$ attains the minimum separation.

In the preceding integer right turn, $\cos\theta=(k-hg)/\sqrt{(1-h^2)(1-g^2)}$. At $\epsilon=0.1$ the minimum viewing-axis change lies between $0.54$ and $0.56$ radians. Equal short legs have $h=k=s,\ g=s^2$, giving $\cos\theta=s/\sqrt{1+s^2}$. At $\epsilon=0$, the viewing-axis change needed to hide both motions completely tends to $\pi/4$ as the leg length tends to zero. At fixed positive precision both displacements enter tolerance for sufficiently short legs.

Gate labels can also carry memory from one draw to the next. Remove a hidden subset of the 64 hexagram gates, shuffle the $R$ remaining gates uniformly and use each once. At each gate prepare a fresh unbiased spin, measure along $i$, transport by the right trigram, and measure along $j$. The sign product $U$ is always positive on 16 gates, always negative on 16 and fair on 32. If the three remaining counts $P,N,Z$ are fixed, then $\mathbb E U_1=(P-N)/R$ for $R>0$, and $\mathbb E[U_1U_2]=((P-N)^2-P-N)/(R(R-1))$ for $R\ge2$. For known $R\ge2$ these two readings recover all three counts. If the counts themselves are drawn from a hidden distribution, the total number $L$ of positive products has probability generating polynomial $G(z)=\mathbb E[z^P((1+z)/2)^Z]$. Given $L$, every ordered word with $L$ positive products is equally likely. Two preparations therefore agree on every future record exactly when they have the same $G$. For example, the fixed counts $(15,15,30)$ have the same future law as an equal mixture of $(16,15,29)$ and $(15,16,29)$. [Fixed counts, hidden mixtures and ordered records](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7281578204)

When both legs have length $h$, equal signs contribute a fair $\pm2h$ and opposite signs contribute zero. After all remaining gates have been used, the transform of the total clock at ordinate $\gamma$ is $G(\cos(2\gamma h))$. An arbitrary hidden mixture requires exactly $d=\min(R,32,2(64-R))$ suitably chosen scalar expectations. Each $G$ contains the factor $F=z^{(R-48)_+}((1+z)/2)^{(R-32)_+}$, and the quotients span the affine space of polynomials of degree at most $d$ that equal one at $1$. Values at $d$ distinct nodes away from $1$ and the zeros of $F$ determine the quotient by interpolation. Fewer readings leave ambiguity among feasible mixtures. At $h=1/256$, for example, the first 32 positive zeta ordinates supply enough nodes for every $R$. If $m=64-R$ lies between 1 and 16, fixing $2m$ distinct positive ordinates gives worst-case inverse error gain $\Theta(h^{-4m})$ for the quotient coefficients in powers of $1-z$, in the maximum norm on both input and output. [Sample count and short-arc gain](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7281799750)

Once a trial ends with signed time $2hK$, what else must be kept? Since $K$ and $L$ have the same parity, saving $\lfloor(L-(R-48)_+)/2\rfloor$ as well preserves the discrimination power of the full record. For $1\le R\le63$ the smallest possible additional alphabet has $\lceil(R-2(R-48)_++1)/2\rceil$ values. It peaks at 25 when 48 gates remain, so five extra bits suffice throughout. For $R=1$, $L=|K|$. When $K=0$, the two opposite-sign records are equally likely. When $|K|=1$, both signs are determined by $K$. The endpoint therefore suffices to reproduce the full record. For $2\le R\le63$, the full endpoint distribution still determines $G$, but a single observed endpoint can lose discrimination power. When one gate has been removed, for example, two feasible preparations have total variation distance about $0.01516$ in the full record and only $0.00005577$ at the endpoint. [Dimension and minimal additional records for all inventories](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7282237203) · [Preparations attaining the total variation bound](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7282134274)

`MODEL` A finite gate table gives an experiment whose batch requirement can be calculated exactly. Measure first along $i$ to obtain the sign $\sigma$, then use the right-trigram spinor $R$ to transport the polarization to $\sigma RiR^{-1}$. The left trigram only labels the address. Among the 64 addresses, $RiR^{-1}$ takes each of the directions $+j,-j,+k,-k$ 16 times. Secretly remove one label from each axis per batch. Their direction signs agree in preparation A and disagree in B, with fair marginals in both. Draw two of the remaining 62 gates uniformly without replacement. Reset the spin to an unbiased state for each gate, measure first along $i$, and use $j,k$ in that order for the second measurements. The observer receives just the four measured signs from each batch. The addresses and directions of both the removed and the drawn gates are hidden. `ARGUED` Let $W$ be the product of the four signs. The two preparations give $\Pr(W=1)=(1\pm1/3782)/2$, and the remaining sign record has the same conditional law given $W$. Repeat the batches independently under the same unknown preparation. For a fixed batch count, the likelihood ratio selects the majority of the $W$ votes, with a fair coin resolving ties. This rule maximizes the smaller of the two success probabilities. An even batch count gives the same success probability as the preceding odd count. Reaching $95\%$ requires at least $38\,698\,805$ batches. At the preceding odd count, two batches earlier, the success probability is only $0.94999999808$. Interval evaluation of the model's binomial law brackets the target success probability at these consecutive odd counts (`CERT`). [Gate removal and the joint law for two transverse axes](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7282456722)

`ARGUED` Each gate has two legs of length $h$, signed by their corresponding measurement outcomes. Set $K=(\sigma_1+\tau_1+\sigma_2+\tau_2)/2$, where $\sigma_r,\tau_r$ are the first and second outcomes for gate $r$. The signed time per batch is $2hK$, and $(-1)^K=W$. Keeping just the endpoint parity therefore preserves the information needed for this test. The frozen classical RH puts the normalized zero at $\rho-1/2=i\gamma$. Use its real ordinate $\gamma$ to calibrate the phase. If the per-batch reading is $\cos(2\gamma hK)$, even endpoints give one of $1,\cos(4\gamma h)$ and odd endpoints give $\cos(2\gamma h)$. Error-free decoding is guaranteed when the absolute error per reading is strictly below half the smallest gap between opposite parities. At the first positive zero with $h=1/128$, this threshold is about $0.01214$ (`CERT`). If the instrument reports only the expected cosine, the two expectations differ by about $7.80\times10^{-8}$. Choosing $h=\pi/(2\gamma)$ makes the cosine equal $W$ in every batch. [Minimum batch count, interval verification and phase resolution](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7282777176)

### Clock resolution and independent cycle labels {#clock-ou-zero-cycle-independence-resolution}

`ARGUED` Assume classical RH for a positive-height zero window. Each original six-prime label determines left and right cycle directions $x=(\ell,j)\in\{-1,1\}^2$. Partition the window into finitely many clock bins $k$, with raw masses $p_k$ and joint masses $p_{xk}$. A designed correlation $-1\le r\le1$ gives the target cycle law $q_x=(1+r\ell j)/4$. To retain the clock-bin marginal and make the two reports independent, the target joint law is $q_xp_k$.

If all cells of positive target mass contain zeros, first draw a clock bin and cycle pair independently from $p_k$ and $q_x$, then draw raw zeros until the first hit of that joint cell. The accepted ordinate keeps its original label and has the exact target joint law. With a known catalogue, the optimal mean number of raw draws is $M=\max_{x,k:q_xp_k>0}q_xp_k/p_{xk}$. Accept a cell with probability $q_xp_k/(Mp_{xk})$ to attain it. For any stopping rule returning a previously read ordinate, the expected count of visited labels in a given cell equals the raw cell mass times the expected number of draws. This bounds the output mass of that cell and proves optimality.

For bins in the range of the finite-window estimate, let $H$ be their minimum height bandwidth. The one-step frequency estimate gives $p_{xk}/p_k=\frac14[1+O(H^{-1}+(\log T)^{-1})]$ uniformly, and hence $M=1+|r|+O(H^{-1}+(\log T)^{-1})$. On the critical line the Cayley phase of $(\rho-1)/\rho$ is $\theta(\gamma)=2\arctan(1/(2\gamma))$ at $\rho=1/2+i\gamma$. Its derivative is $-4/(4\gamma^2+1)$. At $\gamma\asymp T$, a phase bin of width $\delta$ corresponds to height width of order $T^2\delta$. In the stated window range, $T^2\delta/\log\log T\to\infty$ suffices for the bandwidths to tend to infinity. At a common constant angular speed, converting a phase interval to time multiplies its width by a fixed factor. [Finite-window gate frequencies](ch03-s04-s16-individual-gate-word-frequencies.md#ou-poisson-stable-words-in-finite-window) · [The critical-line Cayley criterion](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap)

For an exact Cayley clock, $\theta(\gamma)$ is injective on positive ordinates. The class then equals a function $x=f(\gamma)$ of the reported clock. Write $p_\gamma$ for the raw exact-clock marginal and $p_x$ for the raw cycle marginal. Every retained-label preparation lies on the graph of $f$. The independent target $p_\gamma q_x$ has graph mass $\sum_x p_xq_x$, giving a total variation lower bound $1-\sum_xp_xq_x$. When every positive target class occurs, the bound is attained with cycle marginal $q$. Take $x$ from $q$ and draw $\gamma$ conditionally from $p(\gamma\mid x)$. On the graph its mass $q_xp_\gamma/p_x$ is at least the independent target mass there. For a fixed exact clock marginal, the graph forces the cycle marginal to remain $p_x$. For the sharp-cutoff sample with $p_x=1/4+O(1/\log T)$, this sharp distance is $3/4+O(1/\log T)$.

## G.5.4 Which Hopf direction best separates the paths at instruction boundaries? {#clock-ou-native-padding-hopf-ticks}

`MODEL` Use the equal-leg input $q=e^{iu}e^{ju}$ and let $a=2u\in(0,\pi/2)$. After each instruction, read $h_m(p)=pm\bar p$ for one fixed unit imaginary quaternion $m$. Compare the two-axis word $W=(1,33,1,65)$ with the direct word $D=(1,14)$. Insert any inverse pair $(g,30030/g)$ before, between, or after the two addresses of $D$. Measure the largest Euclidean chord between simultaneous sphere readings, then minimize this value over the padding choices. The result is

$$
\Delta(m)=2\sin a\sqrt{1-\max\{(m\cdot i)^2,(m\cdot e)^2\}},
\qquad e=i\cos a-k\sin a .
$$

For front and middle insertions, reading $3$ is the state following the first gate of $D$. Its relative rotor against the state of $W$ has axis $i$ and spinor angle $a$. For end insertions the two states at reading $2$ are $C_iq,C_kq$, whose relative rotor has axis $\pm e$ and the same spinor angle $a$. A relative rotor about a unit axis $v$ gives Hopf-image chord $2\sin a\sqrt{1-(m\cdot v)^2}$. The middle insertion $(1,33,910,14)$ and the end insertion $(1,14,462,65)$ each match the spinor states of $W$ at every other reading. Both lower bounds from the forced readings are therefore attained in their respective groups. Only $m=\pm j$ is perpendicular to both $i,e$ and attains the maximum separation $2\sin a$.

`CERT` For $q=(4+2i+2j+k)/5$, enumeration of the $192$ insertions gives $190$ distinct words. At $m=i$, the two words $(1,33,910,14)$ and $(1,3003,10,14)$ match the Hopf images of $W$ at every sampled time. At $m=j$, the minimum separation over all candidates is $8/5$. This is the distance between two discrete records measured at the tick of their greatest difference.

`ARGUED` A length-independent test survives arbitrarily many insertions of inverse gates in both programs. Keep the rational input and the $j$ analyzer above. Record a route as a sequence of vertices given by its Hopf images. An insertion of $g,g^{-1}$ adds only an excursion $A,B,A$ at some vertex $A$. Collapse consecutive equal vertices, then traverse the sequence, popping the last vertex whenever an edge immediately retraces its predecessor. The resulting reduced graph path is invariant under an inserted excursion. The same property holds after any fixed grouping of the vertices and reduction of the resulting group sequence.

`CERT` Take every Hopf image in the native orbit, join two images when their squared chord distance is strictly less than $32/125$, and group by connected component. Exact traversal under the gates gives $288$ spinors and $60$ distinct images. The distance graph has $12$ singleton components and $8$ components of six images each. Write $A,B,C,D'$ for four distinct components. The direct route reads $A,B,C$ and the broken route reads $A,B,A,D',C$, reducing to $A,D',C$.

`ARGUED` Hence, for any insertions of inverse pairs into both programs giving the same final instruction count, at least one synchronized Hopf chord is at least $\sqrt{32/125}$. If all distances were strictly smaller, the synchronized vertices would be in the same components and the component records would agree at every tick, contradicting their distinct reduced paths. This lower bound covers nested insertions. Its optimality remains open.

### Do three matching Hopf readings determine transport on a small arc? {#clock-ou-mirrored-right-arcs}

`MODEL` On the round unit $S^3$, take the short great-circle arc from $1$ to $Q=e^{jc}$ with $0<c<\pi/2$. Its midpoint is $M=e^{jc/2}$. Consider two broken routes with respective midpoints
$$
U_\pm=M e^{\pm i\beta},\qquad \cos h=\sqrt{\cos c},\qquad
\cos\beta=\frac{\cos h}{\cos(c/2)},\quad 0<\beta<\pi/2 .
$$
Both legs of each route have length $h$ because the real inner products of $U_\pm$ with the endpoints equal $\cos h$. Since $\cos c=\cos^2h$, the spherical cosine law makes each corner a right angle. The Hopf readout $H(q)=qi\bar q$ gives $H(U_+)=H(M)=H(U_-)$. At fractions $0,1/2,1$ of each route’s own arclength the three projected samples agree point by point. At common speed $v$, both broken routes take time $2h/v$ and the direct route takes $c/v$.

`ARGUED` Use Levi-Civita transport for the round metric. All four vertices lie on the great two-sphere cut out by $\operatorname{span}_{\mathbb R}\{1,j,Mi\}$. The two triangles with the direct route as common edge are reflections with the same area $E$ and opposite orientations. In the spherical half-area formula the absolute determinant of the three unit vertices in that three-dimensional space is $1-\cos^2 h$. The denominator is $1+2\cos h+\cos c=(1+\cos h)^2$, giving $\tan(E/2)=\tan^2(h/2)$. The normal to the great two-sphere is parallel along the loop. The area formula for parallel transport on the unit sphere therefore gives the relative rotation angle of the frames transported along the two broken paths,
$$
2E=4\arctan\!\bigl(\tan^2(h/2)\bigr)=\tfrac12c^2+O(c^4).
$$
The angle is positive at every sufficiently small positive scale.

`MODEL` For the same two routes, how much of this angle comes from the chosen connection? Keep all vertices, arcs and clocks fixed and use the [bi-invariant family](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-invariant-frame-rectangle) $\nabla^\lambda_XY=\lambda[X,Y]$ on left-invariant fields, with $0\le\lambda\le1$. In the principal branch the relative frame rotation angle of the two broken routes is
$$
\Phi_\lambda=4\arcsin b,\qquad
b=\frac{\sin(\lambda h)\sin((1-\lambda)h)}{\cos(c/2)} .
$$
The two flat endpoints of the parameter interval give identical transport on the two routes. Every interior parameter separates them. The angle is largest at the Levi-Civita value $\lambda=1/2$, since twice the sine product equals $\cos((2\lambda-1)h)-\cos h$. At fixed $\lambda$ the angle is $2\lambda(1-\lambda)c^2+O(c^4)$.

`ARGUED` To compute it, write $U_+=e^{hp}$ and $U_+^{-1}Q=e^{hv}$ for the unit imaginary body directions, and put $B=p\times v$. The right corner gives $p\cdot v=0$. The vector part of $Q$ gives $\sin c\,j=\sin h\cos h(p+v)+\sin^2 h B$. With $\perp$ denoting projection perpendicular to $j$, this yields $(p+v)_\perp=-\tan h\,B_\perp$, $B\cdot j=\sin^2 h/\sin c$, and $|B_\perp|=\cos h/\cos(c/2)$. Along a leg with body direction $p$, the parallel equation in left coordinates transports by conjugation with $e^{-\lambda hp}$. On the plus route the product is $T_+=e^{-\lambda hv}e^{-\lambda hp}$. The minus route is its conjugate by $j$, since the reflection takes $U_+$ to $U_-$ and fixes $Q$. Multiplication gives $\operatorname{Re}T_+=\cos^2(\lambda h)$ and $(\operatorname{Im}T_+)_\perp=b e$ with $e=B_\perp/|B_\perp|$. Hence the relative rotor $R=T_-^{-1}T_+$ has real part $1-2b^2$. Here $b\le(1-\cos h)/(2\cos(c/2))<1/\sqrt2$, so $R$ has positive real part and its rotation angle is the one displayed above.

A detector measuring only $\Phi_\lambda$ gives the same answer for $\lambda$ and $1-\lambda$. Suppose it also measures the relative rotation in the labeled initial frame and the first route fixes the sign of $e$. Then quaternion multiplication gives $(\operatorname{Im}R)\cdot e=2b\cos^2(\lambda h)$. For $0<\lambda<1$, one pair of routes at any fixed $0<c<\pi/2$ therefore determines the parameter,
$$
\lambda=\frac1h\arccos\sqrt{\frac{(\operatorname{Im}R)\cdot e}{2\sin(\Phi_\lambda/4)}} .
$$
The angle and the signed component use different information from the same transport experiment.

`ARGUED` How precisely must a labeled frame be read to distinguish the two values giving the same angle? Put $\mu=1-\lambda$, $d=\sin((2\lambda-1)h)$ and $C=\cos h$. In the usual rotation-angle metric on $SO(3)$, the distance between the two candidate relative rotations is
$$
d_{\rm rot}(R_\lambda,R_\mu)=2\arccos|1-4b^2d^2|.
$$
Consequently the first angular error radius at which a common measured frame can fit both is half this distance. The triangle inequality gives necessity, and the midpoint of a shortest rotation arc attains the bound.

Indeed, writing $a_\lambda=\operatorname{Re}T_+=\cos^2(\lambda h)$ and $y_\lambda=(\operatorname{Im}T_+)\cdot j$, the multiplication above gives
$$
y_\lambda=-\frac{C\sin h\sin(2\lambda h)+\sin^2h\sin^2(\lambda h)}{\sin c},\qquad
\operatorname{Im}R_\lambda=2b(a_\lambda e-y_\lambda\,j\times e).
$$
The differences of $a_\lambda$ and $y_\lambda$ from their values at $\mu$ are $-\sin h\,d$ and $-\sqrt{1+C^2}\,d$, respectively. Both candidate rotors have the same real part. Their Euclidean quaternion distance is therefore $2\sqrt2\,b|d|$, giving the displayed rotation distance after accounting for the common sign convention of a rotation lift.

For fixed $0<\lambda<1$, $\lambda\ne1/2$, the rotation distance is $2\lambda(1-\lambda)|2\lambda-1|c^3+O(c^5)$. The difference of the $e$ components alone is only $-2b\sin h\,d=O(c^4)$. The component along $j\times e$ already changes at cubic order. The two components therefore require different measurement precisions to distinguish the complementary parameters.

One extra reading at the midpoint of the first leg resolves the ambiguity. Its unit quaternion is $(1+U_\pm)/\sqrt{2(1+\cos h)}$. Substitution into $H$ gives opposite $j$ components, separated by
$$
\frac{2\sin(c/2)\sin\beta}{1+\cos h}=\tfrac14c^2+O(c^4),
\qquad \sin\beta=\tan(c/2).
$$
The direct route has zero $j$ component at the corresponding quarter of its arclength. Thus the additional sample distinguishes all three paths while the broken routes retain identical original Hopf readings and elapsed times. These arcs, the round metric and the speed law specify a continuous geometric model. Realization of the vertices by a particular program over the 64 gates requires checking its instructions.

`ARGUED` On the equally timed broken routes the quarter and three-quarter samples attain the largest separation available to a detector reading $H$ alone. Start at the outer endpoint $P$ of either leg ($1$ or $Q$) and travel a fraction $t$ of that leg toward the corner. The two possible spinors are $aP+bU_\pm$ with $a=\sin((1-t)h)/\sin h$ and $b=\sin(th)/\sin h$. Substitution into $H$ gives equal $i,k$ components and a difference of magnitude $d(t)=4ab\sin(c/2)\sin\beta$ along $j$. The identity $ab=[\cos((1-2t)h)-\cos h]/(2\sin^2 h)$ gives a unique maximum at $t=1/2$ on each leg. The maximum chord $d_{\max}$ is therefore the quarter-route gap above.

Suppose the detector samples continuously at common elapsed times and may report a point on the unit sphere with angular error up to $\epsilon$ at each instant. The first radius allowing a common report for both broken routes is $\arcsin(d_{\max}/2)=c^2/8+O(c^4)$. At the quarter sample the two ideal readings make an angle $2\arcsin(d_{\max}/2)$, so any common report needs at least half that angle. Conversely, normalize the sum of the two ideal readings at every instant. This gives a continuous common report attaining the stated radius at the quarter sample. The measurement model requires continuity and a pointwise angular error bound.

`ARGUED` A detector that reads the initial forward direction of the Hopf trace can distinguish the reflected paths even after reparameterization. On a unit-speed great-circle arc $q\exp(\ell w)$ with unit imaginary $w$, the tangent to the Hopf image is a conjugate of $[w,i]$. Its speed is the constant $2\sqrt{1-\langle w,i\rangle^2}$. From either outer endpoint $1$ or $Q$ toward the corner, the magnitude of the $i$ component of the unit body tangent is $\cos(c/2)\sin\beta/\sin h=1/\sqrt{2}$. Each broken leg therefore projects at speed $\sqrt{2}$. At $1$ the projected initial unit tangents are $\mp\sin\beta\,j-\cos\beta\,k$, making an angle $2\beta=c+O(c^3)$. An oriented velocity reading detects this first-order difference. A positive change of speed along either trace preserves the direction.

Accumulating only the arclength of the Hopf image gives $2\sqrt{2}\,h$ for either broken route. The direct route has body generator $j$ and projected length $2c$. Expanding $\cos^2 h=\cos c$ at zero gives $h=(c/\sqrt{2})(1+c^2/24+O(c^4))$. The excess of broken over direct projected length is consequently $c^3/12+O(c^5)$. For this family the initial directions of the reflected routes differ at first order, their largest projected position gap is second order, and their excess length over the direct projection is third order.

`ARGUED` The ambiguity has a rank test that also applies to unequal leg lengths. Suppose the initial and final spinors $P,Q$ and the middle Hopf image $H(u)$ are known. Choose any unit lift $u$ of that image. Every possible middle spinor is $x=u\cos\alpha+ui\sin\alpha$. The two spherical distances give the cosine readings
$$
\begin{pmatrix}\cos d(P,x)\\ \cos d(Q,x)\end{pmatrix}
=A\binom{\cos\alpha}{\sin\alpha},\qquad
A=\begin{pmatrix}\langle P,u\rangle&\langle P,ui\rangle\\
\langle Q,u\rangle&\langle Q,ui\rangle\end{pmatrix}.
$$
For compatible exact readings, rank two determines the spinor uniquely. At rank one the remaining line cuts the unit circle in two points or is tangent at one. At rank zero both distances equal $\pi/2$ and the entire fiber is possible. For a specified angular gap $\Delta\in[0,\pi]$, the smallest Euclidean separation of the two cosine records over all pairs with that gap is $2\sigma_{\min}(A)\sin(\Delta/2)$. Their chord has length $2\sin(\Delta/2)$ and can point in any direction in the coefficient plane. Rotating the chosen lift changes the basis of that plane and preserves the singular values.

A reference spinor gives a different measurement of the middle point. Add the cosine of its distance to $P i$, retaining its cosine relative to $P$. If the row for $P$ is $(a,b)$, the row for $Pi$ is $(-b,a)$ by orthogonality of right multiplication by $i$. Together these readings scale every chord on the fiber by $\sqrt{a^2+b^2}$, the length of the projection of $P$ onto its plane. For the reflected routes, $P=1$ and the extra reference is $i$. Its cosine readings at $U_-,M,U_+$ are $-\sin(c/2),0,\sin(c/2)$. The adjacent gap is first order in $c$. The quarter-route Hopf sample above resolves the same alternatives with a second-order gap and uses only the projected path. For the two broken routes alone, the greatest possible difference from one fixed unit reference is $\|U_+-U_-\|=2\tan(c/2)$, attained by $Mi$ because it points along their chord.

### When can one direct arc and two orthogonal legs give exactly the same frame? {#clock-ou-one-right-route-flatness}

`ARGUED` Compare just the plus broken route with the direct arc to $Q$. All real $\lambda$ in the bi-invariant connection family are now admissible. Their endpoints coincide. For the logarithmic clock $\tau(x)=-K\log\cos x$ with $K>0$, their times also coincide, since $\cos c=\cos^2h$. Their parallel transports have rotors $T_\lambda=e^{-\lambda hv}e^{-\lambda hp}$ and $e^{-\lambda cj}$ in the same left frames. The direct rotor has zero component transverse to $j$. The preceding product gives the transverse component of $T_\lambda$ as $e\sin(\lambda h)\sin((1-\lambda)h)/\cos(c/2)$ for real $\lambda$. Equality of the two frame rotations, which identifies opposite rotor signs, therefore requires one sine to vanish. If $\lambda h\in\pi\mathbb Z$, then $T_\lambda=1$. If $(1-\lambda)h\in\pi\mathbb Z$, the two integral-turn signs cancel and $T_\lambda=e^{-hv}e^{-hp}=Q^{-1}$. Consequently the two frame rotations agree precisely when
$$
\{\lambda h,\lambda c\}\subset\pi\mathbb Z
\quad\text{or}\quad
\{(1-\lambda)h,(1-\lambda)c\}\subset\pi\mathbb Z .
$$
When $c/h$ is irrational, the only solutions are the two flat connections, $\lambda=0,1$.

There are explicit tests at arbitrarily small scales. For $0<h<\pi/2$ with $h/\pi$ rational, the ratio $c/h$ is irrational except at $h=\pi/4$. Indeed, if $c/\pi$ were rational, $2\cos c$ would be a sum of two roots of unity and hence an algebraic integer. The relation $\cos(2h)=2\cos c-1$ would then make $\cos(2h)$ an algebraic integer as well. Write $\zeta=e^{2ih}$. Its order exceeds two, and each conjugate of $(\zeta+\zeta^{-1})/2$ is the real part of a primitive root of the same order. All have absolute value strictly less than one. A nonzero algebraic integer has nonzero integer norm, contradicting this product bound. The remaining case $\cos(2h)=0$ gives $h=\pi/4,\ c=\pi/3$ and the exact solutions $\lambda\in12\mathbb Z\cup(1+12\mathbb Z)$. Thus $h_n=\pi/(3\cdot2^n)$, $n\ge0$, gives an explicit family in which a single direct-versus-broken comparison at any one scale tests flatness exactly.

For positive measurement error this inference requires control of the range of $\lambda$. At any of the irrational ratios choose convergents $n/m$ to $c/h$ and set $\lambda=m\pi/h$. The broken rotor equals one, while the direct frame differs from the identity by at most $2\pi|mc/h-n|$, tending to zero for unbounded $m$. The curvature coefficient $|\lambda(1-\lambda)|$ grows without bound along this sequence. The exact test and its finite-precision limitation both use the specified paths, clock and connection family.

Suppose each of the two final frames, transported from the same labeled initial frame, is measured with angular error at most $\epsilon$. How much curvature is compatible with a common reading? Let $d$ be the principal rotation-angle distance between the true final frames in $SO(3)$, in radians. The right spherical triangle on the unit sphere has area $E=2\arctan(\tan^2(h/2))$. For every real parameter,
$$
2\arcsin\frac{|\sin(\lambda h)\sin((1-\lambda)h)|}{\cos(c/2)}
\ \le d\le\ 4|\lambda(1-\lambda)|E .
$$
The imaginary part of the relative rotor gives the lower bound. Left multiplication by the inverse direct transport rotates the plane perpendicular to $j$ and preserves the magnitude of the transverse component computed above. For the upper bound, sweep the opposite side of the triangle by short geodesics from the start, interpolating between the direct and broken transports. On each narrow strip, the angular velocity of transport is the integral of curvature transported back to a common frame along the sweep geodesics. This follows by commuting the covariant derivatives in the two surface parameters and also applies to the connections with torsion here. Since $R^\lambda(X,Y)Z=\lambda(\lambda-1)[[X,Y],Z]$, its infinitesimal rotation per unit area has norm $4|\lambda(1-\lambda)|$. Parallel transport preserves this norm. Integrating first along a geodesic and then over the sweep gives the area bound.

Fix $L$ and take $|\lambda|\le L$. Expanding both bounds gives $d=2|\lambda(1-\lambda)|h^2(1+O_L(h^2))$, uniformly throughout the parameter interval, with zero distance at the flat parameters. If $h(L+1)\le\pi/2$ and $0\le\epsilon\le\pi/2$, a common reading requires $d\le2\epsilon$. Applying $|\sin x|\ge2|x|/\pi$ to both sine factors gives
$$
|\lambda(1-\lambda)|\le
\frac{\pi^2\cos(c/2)\sin\epsilon}{4h^2}.
$$
Thus an angular error of $o(h^2)$ per instrument suffices to force the compatible curvature coefficient to zero as the legs shrink. The observable is the full labeled frame, with endpoint and logarithmic time already matched.

The near coincidences above use an unbounded sequence of parameters. A prior bound $|\lambda|\le L$ gives a computable exclusion threshold even at a fixed, large angle. Take $h=\pi/3$ and $c=\arccos(1/4)$. If each measurement has angular error at most $\epsilon\in[0,\pi/2]$ and the two routes admit a common reading, the transverse component computed above has magnitude at most $\sin\epsilon$. The angles $\lambda h$ and $(1-\lambda)h$ sum to $h$. Their distances to $\pi\mathbb Z$ therefore sum to at least $h$, so at least one absolute sine reaches $\sin(h/2)=1/2$. When $2\cos(c/2)\sin\epsilon<1$, the distance of the other angle to $\pi\mathbb Z$ gives
$$
|\lambda-\ell|\le u=\frac{\arcsin(2\cos(c/2)\sin\epsilon)}{h},
\qquad \ell=a+3m,\quad a\in\{0,1\},\quad m\in\mathbb Z.
$$
At each candidate $\ell$ the direct and broken transports have rotation-angle distance exactly $2\arcsin|\sin(3mc)|$. Moving the parameter from $\lambda$ to $\ell$ changes the direct transport by at most $2c|\lambda-\ell|$ and each of the two leg transports by at most $2h|\lambda-\ell|$. Thus $d$ is Lipschitz in the parameter with constant $K_{\rm rot}=2(c+2h)$.

Set $M=\lfloor(L+1+u)/3\rfloor$ and let $W_M$ be the minimum of $2\arcsin|\sin(3mc)|$ over $1\le m\le M$, with $W_0=+\infty$. If $2\epsilon+K_{\rm rot}u<W_M$, the candidate above must have $m=0$, giving $\min(|\lambda|,|\lambda-1|)\le u$. Integer arithmetic suffices to rank this finite set. For $k\ge1$ write $\sin(kc)=\sqrt{15}\,S_k/2^{k+1}$. Sine addition gives $S_1=S_2=1$ and $S_{k+1}=S_k-4S_{k-1}$ for $k\ge2$. Every $S_k$ is odd, so every candidate angle in the minimum is positive and the squared sines are exact rationals. For example, with $L=100$ and $\epsilon=10^{-3}$ radians, $M=33$. The minimum occurs at $m=27$, with $W_{33}>0.0934$ radians and $2\epsilon+K_{\rm rot}u<0.0124$ radians. A common reading therefore places $\lambda$ within $0.00151$ of one of the flat parameters.

### How many equal arcs can distinguish connections from the total turn alone? {#clock-ou-five-native-torsion-trace}

`ARGUED` For parallel transport around a closed path on the unit round $S^3$, recording the principal angle is equivalent to recording the trace of the frame rotation. Every loop of at most four equal short geodesic arcs gives the same trace for complementary parameters $\lambda$ and $1-\lambda$. Indeed $\nabla^\lambda_XY=\nabla^{1/2}_XY+(2\lambda-1)X\times Y$, where the metric and orientation define the cross product. An orientation-reversing round isometry interchanges the two connections. The vertices of a geodesic triangle lie in a three-dimensional linear subspace through the origin. Reflection in that subspace fixes the three short arcs pointwise, conjugating their transports. For an equilateral quadrilateral write the vertices in cyclic order as $v_0,v_1,v_2,v_3$. If $v_1\ne v_3$, reflection with normal $v_1-v_3$ fixes $v_0,v_2$ and exchanges $v_1,v_3$, since consecutive vertices have equal inner products. It reverses the loop, and an inverse rotation has the same trace. If $v_1=v_3$, retraced arcs cancel in pairs. A two-leg loop also retraces its arc. All short arcs here are unique minimizing geodesics.

Five equal arcs suffice for every complementary pair with $0<\lambda<1$, $\lambda\ne1/2$. In the bilateral rotor convention of *Quantum Geometry* §38.18, execute gate addresses $(2,2,5,5,66)$ from $1$. In coordinates $(1,i,j,k)$ the successive vertices, multiplied by two, are
$$
(2,0,0,0),\ (1,1,-1,1),\ (1,-1,-1,1),\
(0,-2,0,0),\ (1,-1,-1,-1),\ (2,0,0,0).
$$
Consecutive unit vertices have inner product $1/2$, so each leg has length $\pi/3$ and the total logarithmic time is $5K\log2$. Put $t=\tan(\lambda\pi/3)/\sqrt3$. Write $\bar v_r v_{r+1}=(1+w_r)/2$, where the three coordinates of the imaginary quaternion $w_r$ are all $\pm1$. To compose the frame transports in path order, the last leg contributes the leftmost factor. The real part of $(1-tw_4)\cdots(1-tw_0)$ is $P(t)=1-2t^2+20t^3+t^4+12t^5$. Each factor has norm $\sqrt{1+3t^2}$, giving frame-rotation trace $4P(t)^2/(1+3t^2)^5-1$. [Definition of the bilateral rotors and gate addresses](https://github.com/the-omega-institute/trureturing-books/blob/3e45b3cc242f0f2c425424298b18f21aeb958d8f/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)

The complementary parameter gives $t'=(1-t)/(1+3t)$. Set $Q=(1+3t)^5P(t')$. Since $1+3t'^2=4(1+3t^2)/(1+3t)^2$, the traces match exactly when $(32P-Q)(32P+Q)=0$. Expansion gives
$$
32P-Q=128t^2(3t-1)(t-1)^2,\qquad
32P+Q=64(1+t)^3(6t^2-3t+1).
$$
The only solution in $0<t<1$ is $t=1/3$, corresponding to $\lambda=1/2$. For example, the total angles for $\lambda=1/4$ and $3/4$ are about $1.05431$ and $0.92444$ radians. The word closes at the chosen signed initial state, and the reading requires only the total rotation angle.

What information survives if repeated loops yield only a histogram of total angles? Inversion $I(q)=\bar q$ of unit quaternions fixes $1$ and reverses the orientation of $S^3$, carrying the connection at $\lambda$ to that at $1-\lambda$. Every bilateral gate $G_{L,R}(q)=Lq\bar R$ satisfies $IG_{L,R}I=G_{R,L}$. Thus any word distribution invariant under swapping the two sign triples in every address gives the same distribution of total angles for closed loops from $1$ under the two connections. One may first condition on closure and leg lengths, which inversion preserves. The mirror of the five-step example uses $(7,7,13,13,231)$, and the two routes exchange their angle readings between parameters. The symmetry holds at every word length.

`CERT` With route labels retained, we can count exactly how many five-step samples discriminate the two parameters. Starting at $1$, select at each step a distinct signed endpoint with inner product $1/2$ with the present unit vertex. Apply all 64 gates at the vertex, retain distinct successors satisfying the inner-product condition, recurse to depth five and keep sequences returning to $1$. Compare vertices using doubled coordinates. For each loop multiply the five linear quaternion polynomials as above and group by their scalar part $P$. There are $8^5$ routes, of which $1440$ close. The example polynomial accounts for $120$ loops and its mirror $Q/32=1+2t^2+29t^4$ accounts for another $120$. The three remaining scalar parts are $1-6t^2+16t^3+21t^4$ ($120$ loops), $1+2t^2+8t^3+13t^4+8t^5$ ($240$), and $1+6t^2+4t^3+9t^4+12t^5$ ($840$). Substitution gives $(1+3t)^5P(t')=32P(t)$ for each of these three. Thus for a uniformly sampled closed vertex sequence with its label recorded, exactly one sixth of the routes give different angles for every distinct interior complementary pair. Erasing the labels exchanges two classes of weight $1/12$ each and leaves the entire histogram identical.

In one uniformly sampled closed-loop trial, keeping one route bit alongside the angle attains the discrimination available from the full route label. Set $T=1$ on the $120$ routes with the example polynomial $P$ and $T=0$ on all others. The gate word specifies this tag before measurement. Let $A,B$ be the distinct angles of that class under the two connections. Allow the same instrument to turn angle $x$ into any probability law $K_x$, with errors independent of the route and connection given the angle. The difference of the two joint record laws on $T=1$ is $(K_A-K_B)/12$. On $T=0$ it is exactly the negative of this difference, since the untagged distributions agree. The two tags have disjoint support, so the total variation distance of the joint laws is $\operatorname{TV}(K_A,K_B)/6$. Full route labels give the same distance, since the other five sixths of the routes have identical responses. If the tag independently flips with probability $e$, each signed difference is multiplied by $1-2e$ and the total variation is multiplied by $|1-2e|$. With equal priors the optimal one-trial success probability is $(1+\operatorname{TV})/2$.

`MODEL` Take $K_x$ to be the binary response of the [triangular-window zero-spectrum detector described below](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-exposure-shrinking-arc-counts), with click probability $p_x=(1-F(gx))/2$. With a faithful tag, the optimal one-trial success probability exceeds $1/2$ by exactly $|p_A-p_B|/12$. At fixed connection and route, the cusp of the critical-line spectrum gives leading advantage $g|A-B|\log(1/g)/(24\eta Z)$ as the positive gain $g$ tends to zero. The angles use the same physical unit and both parameter values use the same detector preparation.

Draw $N$ closed routes independently with replacement under the same unknown connection. With exact total angles, the preceding bit per route attains the full-route optimal average error $\tfrac12(5/6)^N$. To check for angle coincidences write $D=Q/32$ for the mirror polynomial and $U,V,W$ for the other three in the order listed above. All five are positive for $0<t<1$. For example, $U=(1-3t^2)^2+16t^3+12t^4$ and $P=(1-t^2)^2+20t^3+12t^5$. Subtracting coefficients gives $U<\min(P,D)\le\max(P,D)<V<W$. Indeed $P-U=4t^2(1-t)^2(1+3t)$, $D-U=8t^2(1-t)^2$, $V-P=4t^2(1-t)^3$, $V-D=8t^3(1-t)^2$, and $W-V=4t^2(1-t)^2(1+t)$. The rotor normalization is common to all five. Thus at $t\ne1/3$, observing $A$ or $B$ identifies a sensitive route, and the tag resolves the hypothesis. Every remaining angle has identical probability under both hypotheses. A guess is needed only if all $N$ draws fall in that set.

When a fresh zero ordinate is drawn on each trial under the [independent-preparation model](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-exposure-shrinking-arc-counts), a detector that reports only a click or its absence changes the route labels needed. Fix the two connections and take a sufficiently small positive gain, so $0<p_A,p_B<1$ and $p_A\ne p_B$, by the spectral cusp. The angle for class $U$ exceeds both $A$ and $B$ and also has click probability strictly between zero and one. Three tag values suffice for every trial count. Record $P$, $D$, or a single tag for all other routes. The tag and click determine the likelihood ratio for each sensitive trial, and the ratio on the remaining tag is one. Multiplying these ratios gives the full likelihood ratio.

Every fixed binary function of the route strictly loses discrimination in two trials. Choose one route from each of $P,D,U$. Two must have the same tag. For a click followed by a nonclick, reversing the order of those two routes preserves the compressed record. If one is sensitive and the other insensitive, the two orderings have likelihood ratios on opposite sides of one, since a click and a nonclick favor opposite hypotheses on the sensitive route. If the two routes belong to $P,D$, exchanging them inverts a likelihood ratio different from one. Both orderings have positive probability, so merging them strictly contracts total variation. Three is therefore the smallest fixed tag alphabet retaining full-route optimal two-trial discrimination for this small-gain binary detector.

**Can the routes still be distinguished if a label error depends on the readings in that trial?** In a separate experiment, compare paths with one and two right-angle turns on the [actual boundary in §G.10](appendix-a-arc-body-transport.md#ou-waist-one-two-right-joins). Fix a common oriented frame at each endpoint, the same identified missing reading, and a code that both routes can produce at the quantized detector. Keep two binary readings $C,T$ and the instrument's low- or high-regime label $\widehat B$, where $1$ denotes a positive reading. For an arithmetic negative reference, [@thm-ou-ch03-imported-rh] puts $2^{\rho-1/2}$ on the unit circle. Pairing the zero at the first positive ordinate $\gamma_1$ with its conjugate gives $\cos(\gamma_1\log2)<-0.927$, a sign that can be checked from the [first-zero interval in Appendix A](appendix-a-transfer-spectrum.md). The instrument must be calibrated separately for the true signs of the reference and target.

`MODEL` Routes $X,Y$ share a known negative reference, with negative and positive targets, respectively. Given a false-positive rate $a$ and a false-negative rate $b$, the positive marginals of $(C,T)$ are $(a,a)$ and $(a,1-b)$, respectively. In the low regime $L$, allow mixtures over $0\le a,b\le r,\ |a-b|\le1/4$. Fix $(3/4,3/4)$ in the high regime $H$. In each case allow any joint law with the given marginals. The average label error is the same $e\le\eta$ on both routes and in every regime with positive mass. The probability of a label error in a particular cell may depend on the route and on $(C,T)$.

`ARGUED` For $1/4\le r\le1/2$, the minimum total variation distance between the full three-bit reports is exactly

$$
\min\operatorname{TV}=\max\{0,\,1-2r-(3-4r)\eta\}.
$$

For example, at $r=3/8$, an average label error of $1/12$ leaves a minimum distance of $1/8$. Identical reports first become possible at the closed budget $1/6$.

Set $\delta=1-2r$, $d=3/4-r$, and $c=1-1/(2d)$. Score the true regime $B$ by $\mathbf 1_{\{B=L,T=0\}\cup\{B=H,T=1\}}+cT$. In either regime the lowest mean score for $X$ exceeds the highest for $Y$ by at least $1-1/(4d)$. A label error changes the score by one, so the difference of means can fall by at most $2\eta$. Dividing by the score range $1-c$ gives the lower bound. To attain it, put $J(u,v,z)=(1-u-v+z,v-z,u-z,z)$ in cell order $00,01,10,11$. For $X$, use $J(r,r,0),J(3/4,3/4,1/2)$ in the low and high regimes. For $Y$, use $J(r,1-r,\delta/2),J(3/4,1/4,1/4)$. Set $e=\min\{\eta,\delta/(1+2\delta)\}$ and assign the low regime weight $1-2e$ on each route. For $X$, take the two cells at $T=0$ in the low regime and the two at $T=1$ in the high regime. From each cell move conditional mass $e/2$ to the opposite reported regime. For $Y$, use the opposite values of $T$. The four differences for a reported high label vanish. For a reported low label their vector is $\bigl(\delta-(1+2\delta)e\bigr)(1,-1,1,-1)/2$, which attains the bound. The Gram criterion in *OMEGA MATH* gives the same test for identical reports. The Gram determinant of the two probability columns vanishes exactly when the columns, each with sum one, coincide. [Derivation and rational verification](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7342318778)

### Does the total angle distinguish torsion when every gate step shrinks? {#clock-ou-small-native-latitude-trace}

`ARGUED` The five-step example above has legs of length $\pi/3$. For the same family of connections, an equilateral loop with vertices on one latitude of $S^3$ gives exactly equal total angles at complementary parameters, for any number of legs. A common latitude means that all unit vertices have the same inner product with some unit four-vector $p$. Move $p$ to $1$ by an orientation-preserving round isometry. The vertices become $q_u=a+ru$ for pure imaginary unit quaternions $u$, with $a^2+r^2=1$. Take $r>0$ and common short-geodesic length $0<h<\pi$. Neighbors satisfy $u\cdot v=d=(\cos h-a^2)/r^2$. In the left frames at its ends the leg transport has rotor
$$
T(u,v)=A+B(u-v)+C(u\times v),\qquad
(A,B,C)=\left(\cos(\lambda h),\frac{ar\sin(\lambda h)}{\sin h},\frac{r^2\sin(\lambda h)}{\sin h}\right).
$$
This follows by taking the real and imaginary parts of $\bar q_uq_v$. Choose constants $m,n$ with $m^2+n^2=1$ and $n(A-C(1+d))=2mB$. A homogeneous linear equation in two variables always admits a unit solution. Put $G(u)=m+nu$. Every leg satisfies
$$
T(-u,-v)G(u)=G(v)T(u,v).
$$
The difference between the two sides expands to $\bigl(n(A-C(1+d))-2mB\bigr)(u-v)$, using $(u\times v)u-v(u\times v)=-(1+d)(u-v)$. Multiplying around the loop cancels the intermediate factors $G$. Thus inversion $q_u\mapsto\bar q_u=q_{-u}$ conjugates the total transport. Inversion also interchanges the connections at $\lambda$ and $1-\lambda$, proving equality of the traces and total angles on the original path. This argument uses equal leg lengths. For a full-frame reading, conjugation can still change the rotation axis.

For the 64 gates in §38.18 sufficiently short steps guarantee a common latitude. Each gate acts by two Hurwitz units as $q\mapsto Lq\bar R$. Each side has $24$ units, and changing both signs gives the same action. Every signed vertex orbit of the gate group therefore has at most $288$ points. In one orbit join distinct points whose spherical distance is at most $h$. The group preserves this graph, and any two points in the same connected component are related by a group element preserving the component. If the component has $m$ vertices, their spherical distances from any chosen vertex are at most $(m-1)h$, since a shortest graph path has at most $m-1$ edges. For $0<h<\pi/574$ every point has positive inner product with the chosen vertex, so their sum is nonzero. Its unit direction $p$ is fixed by the component symmetry group, giving the same inner product with every vertex. For any closed equal-leg gate word at such a scale, regardless of its length, the total angle alone cannot distinguish $\lambda$ from $1-\lambda$. The bound $\pi/574$ is sufficient.

For this gate alphabet the imaginary axes of the Hurwitz units improve the uniform step bound to
$$
\delta_* = 1-1/\sqrt2,\qquad h_* = 2\arcsin(\delta_*/2).
$$
For an initial state $q$, let $D_h$ be all elements of the gate group moving $q$ by spherical distance at most $h$, and let $H$ be the subgroup they generate. Every gate path with legs of length at most $h$ stays in $Hq$. If the current point is $kq$ with $k\in H$, the displacement of the next gate $g$ equals that of $k^{-1}gk$ at $q$, so $k^{-1}gk\in D_h$. For $h<h_*$ there is a unit quaternion $p$ fixed by all of $H$, as follows. Every vertex of $Hq$ then has the same inner product with $p$.

Write $g(q)=Lq\bar R$. For $g\in D_h$ one has $|L-qR\bar q|\le\delta=2\sin(h/2)<\delta_*<1/2$. Real parts of Hurwitz units are half-integers, so $L,R$ have equal real parts. Apart from the identity action, their unit imaginary axes are both coordinate directions or both cube diagonals, with imaginary length $b\ge\sqrt3/2$. Denote the right and left unit axes by $r_i,l_i$. The angle between $qr_i\bar q$ and $l_i$ is less than $\alpha=\arcsin(1/3)$, since the chord is at most $\delta/b$ and $2\sin(\alpha/2)=2\delta_*/\sqrt3$. A pairwise angle therefore changes by less than $2\alpha$. For fixed axis types the possible inner products are $0,\pm1$ for coordinate pairs, $\pm1/\sqrt3$ for mixed pairs, and $\pm1,\pm1/3$ for diagonal pairs. Within each type distinct angles differ by at least $2\alpha$. The corresponding right and left axes thus have identical Gram matrices.

If the axes span three dimensions, orientation also matters. Every nonzero scalar triple product of unit axes has magnitude at least $1/\sqrt3$. With zero, one, two, or three diagonals, respectively, the nonzero determinant magnitudes are at least $1,1/\sqrt3,2/3,4/(3\sqrt3)$ by the coordinate signs. Replacing the axes in a triple product one at a time changes it by at most $3(2\delta/\sqrt3)<2/\sqrt3$. Corresponding nonzero determinants therefore have the same sign. The isometry from right to left axes belongs to $SO(3)$, with the orientation free on the orthogonal complement in lower rank. Lift it to a unit quaternion $p$. Then $pR\bar p=L$ simultaneously for all generators. The latitude transport formula now gives equal total angles for complementary parameters on every closed gate path with common leg length $h<h_*$.

`CERT` At the critical step $h=h_*$ itself, a native loop already distinguishes a pair. Put $s=\sqrt2$ and start at the signed state $q=(2+s,-s,s-2,-s)/4$. Execute, in order,
$$
(1,1,70,70,1365,6006,39,2730,858,195).
$$
Apply the six-prime address convention to compute $v_0=q$, $v_{j+1}=L_jv_j\bar R_j$. Every intermediate vertex belongs to $\tfrac14\mathbb Z[\sqrt2]^4$. All ten consecutive inner products equal $(1+2\sqrt2)/4=1-\delta_*^2/2$ exactly, and $v_{10}=q$. Every leg therefore has length $h_*$, and the total logarithmic time is $-10K\log((1+2\sqrt2)/4)$. For each leg put $w_j=\bar v_jv_{j+1}$ and start the transport recursion at $T_0=1$,
$$
T_{j+1}=\left(\cos(\lambda h_*)-\frac{\sin(\lambda h_*)}{\sin h_*}\operatorname{Im}w_j\right)T_j .
$$
At $256$-bit interval precision, $4(\operatorname{Re}T_{10})^2-1$ lies in $(2.87150303,2.87150305)$ at $\lambda=1/4$ and in $(2.87212506,2.87212509)$ at $\lambda=3/4$. The intervals are disjoint. Together with the proof at all steps below $h_*$, this makes $h_*$ the smallest equal leg length at which any closed loop of the 64 gates on the signed unit sphere distinguishes at least one complementary pair by its total rotation angle. Both the allowed routes and the specified observable enter this minimum.

The same word at the critical step distinguishes every distinct interior complementary pair. Put $h=h_*$, $C=\cos h$, and reparametrize $0\le\lambda\le1$ by
$$
z=\frac{\sin(\lambda h)}{\sin(\lambda h)+\sin((1-\lambda)h)},\qquad y=z(1-z).
$$
The denominator is positive and the numerator after differentiation is $h\sin h>0$. Thus $z$ increases strictly from zero to one, and exchanging parameters sends $z$ to $1-z$. The preceding leg rotor can also be written as $(1-(1-C)z-z\operatorname{Im}w_j)/N$, where $N^2=1-2(1-C)y$. Let $P(z)$ be the real part of the product of the ten numerators in the given order of composition. Multiplication along the word in $\mathbb Q(\sqrt2)[z]$ and antisymmetry of $P(z)-P(1-z)$ give
$$
P(z)-P(1-z)=y^2(1-2z)
\left(\frac{-17+12\sqrt2}{8}+\frac{181-128\sqrt2}{8}y+
\frac{-1731+1224\sqrt2}{32}y^2\right).
$$
All three coefficients in parentheses are strictly negative, as follows by squaring the positive quantities being compared. To pass from rotor real parts to principal frame angles, their signs also matter. The total rotor is $1$ at $\lambda=0$, and at $\lambda=1$ the leg product telescopes to $1$. The spherical distance of the product from these endpoint rotors is at most $10\lambda h$ and $10(1-\lambda)h$, respectively. Each factor differs from the corresponding endpoint factor by at most the parameter change times $h$, and multiplication on either side is isometric. Thus the rotor lies within $5h<\pi/2$ of $1$ and has positive real part throughout. The normalizing denominator $N^{10}$ is common. For every $0<\lambda<1$ with $\lambda\ne1/2$ the two principal frame angles differ. The same word attains the smallest distinguishing step for each such pair.

How sensitive is the critical loop near a flat parameter or near the torsion-free parameter? Let $\Theta(\lambda)$ be the principal angle of its frame rotation. For $\xi=\lambda\downarrow0$, put $m_b=\lVert\sum_j\operatorname{Im}(\bar v_jv_{j+1})\rVert/\sin h$ and $m_s=\lVert\sum_j\operatorname{Im}(v_{j+1}\bar v_j)\rVert/\sin h$. Differentiating the leg rotors at zero gives the sum of their body-coordinate axes times $-h$ as the first-order imaginary part of the product. At one the full product telescopes to $1$. Each differentiated term is conjugated by the preceding steps, giving the spatial axes up to a common change of frame at the starting point. Hence
$$
|\Theta(\lambda)-\Theta(1-\lambda)|=k_0\,\xi+O(\xi^2),\qquad k_0=2h|m_b-m_s|.
$$
The two axis-sum norms for the critical word are approximately $3.16920073,3.15533940$, giving $0.00814908<k_0<0.00814910$.

Now take $\xi=|2\lambda-1|\downarrow0$. Write $J(y)$ for the quadratic after $y^2(1-2z)$ above, $N_0=\sqrt{(1+C)/2}$, and $\sigma_0=\operatorname{Re}T_{10}(1/2)$. Using $z'(1/2)=h\cot(h/2)/2$ and the angle conversion $\Theta=2\arccos(\operatorname{Re}T_{10})$ gives
$$
|\Theta(\lambda)-\Theta(1-\lambda)|=k_m\,\xi+O(\xi^3),\qquad
k_m=\frac{h\cot(h/2)|J(1/4)|}{16N_0^{10}\sqrt{1-\sigma_0^2}} .
$$
Here $\sigma_0$ lies in $(0.97068,0.97070)$ and $0.00246814<k_m<0.00246815$. The signed difference is odd about the midpoint, so the remainder starts at cubic order.

`MODEL` For a given parameter pair, preset an angular reference to the prediction of the first connection, and feed the absolute angular mismatch to the comparator. Use the preceding ideal triangular-window detector at fixed gain $g>0$, with one shared signed ordinate per trial and independent preparations across trials. To obtain at least one click with probability at least $1-\alpha$ under the other connection, the required trial count is asymptotic to $2\eta Z\log(1/\alpha)/(gk\,\xi\log(1/\xi))$, with $k=k_0$ or $k_m$. The constant combines the angular sensitivity of the critical word with the full-spectrum cusp obtained using the frozen critical-line result.

At the critical step two individually indistinguishable triangles can be concatenated into a distinguishing measurement. From the same initial state execute address $1$ three times, followed by address $154$ three times. Each address uses left and right Hurwitz units with real part $1/2$, so both units cube to $-1$ and each three-step word acts as the identity on every signed input. At this preparation every triangle edge has length $h_*$. Reflection gives the same total angle for an individual triangle under both connections. When traversing the triangles consecutively, pass the full frame at the common starting point into the second triangle. With the same $z,y,N$, the real part $P_6$ of the product of the six numerators satisfies the shorter identity
$$
P_6(z)-P_6(1-z)=\frac{17-12\sqrt2}{8}\,y^2(1-2z).
$$
It follows by multiplying the six addresses in the same quadratic-field recursion. The normalizing denominator is $N^6$ under both parameters, and the total rotor is within $3h_*<\pi/2$ of $1$, so its real part is positive. Thus the total angle of the concatenation differs for every distinct interior complementary pair. The angle reported separately by each triangle omits the angle between the two rotation axes, which enters the scalar part of their rotor product.

`CERT` Gate count and corner angles can also be checked for this preparation. In the quadratic-field coordinates above, start at $q$, apply the 64 gates, retain distinct successors having inner product $C=(1+2\sqrt2)/4$ with the present point, and continue until no new vertex appears. There are $288$ vertices with four such neighbors each. Enumerate closed routes from the specified start without repeated vertices, counting traversal directions separately. At lengths three, four and five the counts are $4,0,0$. A closed route of length at most five that repeats a vertex splits into two shorter loops. One has at most two steps and identity transport. The remaining loop has at most three steps, and changing basepoint only conjugates its transport. Hence six is the shortest distinguishing word at this step for the given initial state. Throughout the graph, the inner product of the first and third vertices on a non-retracing two-leg route takes only the values $(2+\sqrt2)/4$ and $C$, both different from the right-corner requirement $C^2$. This concatenation measures transport along equal-leg native routes whose corner angles can each be checked from the vertices.

At the critical step, the gate-count and right-corner conclusions for the specified preparation also extend to all signed initial states. If a loop distinguishes complementary connections by total angle, its subgroup $H$ has no common unit fixed point, since otherwise the vertices share a latitude. The triple-product orientation bound in the axis argument remains strict at $h=h_*$. Thus some Gram entry of the paired axes must differ. Only two cube diagonals permit a gap exactly $2\alpha$, with inner product $1/3$ on one side and $-1/3$ on the other. Write the right pair as $r_1,r_2$ and the left pair as $l_1,l_2$, with respective angles $\beta,\gamma$. Let $u_r,v_r$ be the unit directions of the right sum and difference, likewise on the left, and put $O=\operatorname{Ad}_q$. Then
$$
\sum_{i=1}^2 l_i\cdot Or_i
=2\cos(\beta/2)\cos(\gamma/2)\,u_l\cdot Ou_r
 +2\sin(\beta/2)\sin(\gamma/2)\,v_l\cdot Ov_r
\le 2\cos\alpha .
$$
Each individual axis error is at most $\alpha$, forcing equality. Both coefficients are positive. Thus $O$ must take the ordered sum and difference directions to their counterparts, determining $O$ uniquely.

For either specified inner product there are $24$ ordered pairs of cube diagonals. The $24$ proper cube rotations act transitively on them, since only the identity fixes two nonparallel directed axes. Write $q_*$ for the initial state of the ten-step example. Gates $30030$ and $154$ each attain the limiting displacement at $q_*$. Their right axes have inner product $1/3$ and their left axes $-1/3$. Every potentially distinguishing initial state therefore has the form $\pm a q_* \bar b$ or $\pm a\bar q_* \bar b$, where $a,b$ lift independent proper cube rotations. Independent signed coordinate permutations on each side permute the corresponding gate sign triples, and inversion swaps the triples. These operations preserve the gate graph, lengths, and corner angles, with inversion exchanging the two connections. Thus six is also the minimum distinguishing word length at this step across all preparations. In particular, if a loop has even one genuine right corner, its total angles at the critical step still agree for complementary connections. This restriction concerns the total-angle observable. A frame measurement at each vertex also records rotation axes.

There is also a certified gap above $h_*$ for distinguishing words with a right corner. Put
$$
h_0=2\arcsin\!\left(\tfrac12\sqrt{\delta_*^2+1/4096}\right).
$$
For every $h\le h_0$, a closed equal-leg word containing even one genuine right corner gives the same total angle under complementary connections. It remains to prove this for $h_*\le h\le h_0$. Place the starting point $q$ at the right corner, write $\delta=2\sin(h/2)$ and $E=\delta^2-\delta_*^2$. A distinguishing loop still requires a mismatched Gram entry. Indeed $\delta<1/3$, so the scalar matching and triple-product orientation arguments continue to apply. The axis errors are at most $\epsilon=2\arcsin(\delta/\sqrt3)$. By the finite angle table, $2\epsilon$ is less than the smallest gap other than $2\alpha$, namely $\arccos(1/3)$. Thus only the two pairs with inner products $\pm1/3$ can mismatch.

Let $O_*$ align the two sum and difference directions exactly. Since $\beta+\gamma=\pi$, the coefficients of both dot products in the preceding formula are $2\sqrt2/3$. Also $\sum_i l_i\cdot Or_i\ge2\cos\epsilon$. Thus the squared chord errors of $O$ and $O_*$ on the two orthogonal test directions sum to at most $3\sqrt2(\cos\alpha-\cos\epsilon)=2\sqrt2 E$. If their relative rotation angle is $\theta$, this sum is at least $4\sin^2(\theta/2)$, since the squared projections of two orthogonal unit directions on the rotation axis sum to at most one. Choosing the nearer quaternion lift $q_*$ of $O_*$ gives $\lVert q-q_*\rVert\le2^{1/4}\sqrt E$, a distance bound to a critical preparation.

Changing the initial state from $q$ to $q_*$ changes an inner product between the images of two specified gates by at most $2\cdot2^{1/4}\sqrt E$, including the case where one action is the identity. In the $288$-point critical orbit every overlap with the starting vertex other than $C=\cos h_*$ is at least $1-C$ away from $C$, by comparison of the quadratic-field coordinates. Here $2\cdot2^{1/4}\sqrt E+E<0.0375<C-C^2<1-C$ and $\cos h=C-E/2$. Consequently both legs at the corner must have overlap $C$ at $q_*$, using the inverse gate for the incoming leg. The overlap between the two neighbors at $q_*$ must be $1,C$, or $(2+\sqrt2)/4$, each at distance at least $C-C^2$ from $C^2$. At $q$ the right corner requires that overlap to equal $\cos^2 h$, and $|\cos^2 h-C^2|\le E$, contradicting the error bound. This gives a sufficient exclusion interval for right corners. The sharp right-corner threshold remains open here.

Can one direct arc and two orthogonal legs be compared within a distinguishing loop at finite logarithmic time? Start at $q=(4,2,0,4)/6$ and execute $(30030,546,770,77,26,33)$. In order, the signed vertices multiplied by six are
$$
(4,2,0,4),\ (4,4,2,0),\ (0,4,4,2),\ (-2,4,0,4),\
(0,2,-4,4),\ (4,0,-4,2),\ (4,2,0,4).
$$
Every consecutive overlap is $C=2/3$, and the first and third vertices have overlap $4/9=C^2$, so the first two legs form an exact right corner. Replace these two legs by the direct short arc to the third vertex. Both routes reach the same point in time $2K\log(3/2)$ under $\tau(x)=-K\log\cos x$. Appending the same four remaining legs also preserves total elapsed time. The original loop consists of six native steps of length $h=\arccos(2/3)$. Its direct replacement uses the round geodesic structure.

The six-step native loop distinguishes every distinct interior complementary pair by its total rotation angle. Use the same $z,y,N$ with the present $h,C$. The six-factor polynomial recursion gives scalar part $P$ with $P(z)-P(1-z)=16y^2(1-2z)/27$. Its sign also matters since the angle reading discards the sign of a normalized rotor. In the degree-six Bernstein basis $\binom6j z^j(1-z)^{6-j}$, the coefficients of $P$ in order from $j=0$ to $6$ are
$$
1,\quad 2/3,\quad 473/1215,\quad 314/1215,\quad 85/243,\quad 2/3,\quad 1 .
$$
All coefficients are positive and the basis weights sum to one. As a numerical check, the full-loop frame traces at $\lambda=1/4$ and $3/4$ are $1.92312127$ and $1.81514973$, respectively, rounded to eight decimal places. Thus the infimum of distinguishing step lengths for loops containing a right corner lies in $[h_0,\arccos(2/3)]$, with the lower endpoint itself already excluded as a distinguishing step.

With endpoint and time matched at this corner, can the full frame still distinguish the two routes? Let $c=\arccos(4/9)$ be the length of the direct arc. Under the same connection, transporting both frames along the common four-leg suffix preserves their principal rotation-angle distance, since the suffix multiplies both rotations on the left. At $\lambda=1/2$ the Levi-Civita angle equals the spherical triangle area $2\arctan(\tan^2(h/2))=2\arctan(1/5)$, approximately $0.39479112$ radians. Direct rotor multiplication gives a distance in $(0.29305849,0.29305850)$ radians at each of $\lambda=1/4,3/4$. Reflection in the triangle also gives equality of these two distances, even though the total angles of the full six-step loops differ.

At the two flat parameters $\lambda=0,1$ the two frames coincide exactly. They are distinct throughout $0<\lambda<1$ by the earlier direct-versus-right-route criterion, since both $\lambda h$ and $(1-\lambda)h$ lie in $(0,\pi/2)$ and neither belongs to $\pi\mathbb Z$. The meaning of one traversal can also be checked against the instruction alphabet. Applying each of the 64 addresses to the initial state $(4,2,0,4)/6$ yields no single gate with target $(0,4,4,2)/6$. The direct geodesic in this comparison realizes one continuous transport. A single native instruction requires its own reachability check.

If word length is also to be minimized, five steps already suffice at the same $h=\arccos(2/3)$. Starting again at $(4,2,0,4)/6$, execute $(6,77,858,26,6)$. The five successive vertices before closure, multiplied by six, are $(4,2,0,4),(0,4,-2,4),(-2,0,-4,4),(0,4,-4,2),(2,0,-4,4)$, followed by the starting state. Consecutive overlaps are all $2/3$. The overlaps of the preceding and following vertices at the five corners, in order, are $(24,8,32,28,16)/36$, so only the last corner is right. The scalar part of the five rotor numerators satisfies $P(z)-P(1-z)=-4y^2(1-2z)/27$. Its degree-five Bernstein coefficients are $1,2/3,443/810,91/162,2/3,1$, all positive. The total angle therefore distinguishes every distinct interior complementary pair. By the reflection obstruction for at most four steps, five is the minimum count when step length is freely chosen and at least one exact right corner is required. At the fixed critical step $h_*$, the shortest distinguishing word has six steps when all corner angles are allowed. At that step, a closed route containing a right corner has the same total angle under both complementary connections.

`CERT` This preparation also separates the requirement of one right corner from a right turn at every step. Fix the preceding initial state and $h=\arccos(2/3)$. Starting at each reached vertex, enumerate all 64 single-gate successors, keep the distinct signed points of overlap $2/3$, and continue to closure. This component has $96$ vertices and $768$ directed edges. For every directed pair $(x,y)$, retain those neighbors $z$ of $y$ with $x\cdot z=4/9$, exactly the right-turn condition. Each of the $768$ pairs has precisely one successor, and the update $(x,y)\mapsto(y,z)$ partitions them into $192$ directed cycles of period four. A single cycle traverses an equilateral spherical quadrilateral whose vertex Gram matrix is determined by its adjacent overlaps $2/3$ and opposite overlaps $4/9$. If the closing junction must also be right, every closed path repeats its four-step cycle.

`ARGUED` The two complementary connections therefore have the same total rotation angle on every closed route that turns right at every vertex in this component. For one period this follows from the quadrilateral reflection. Repeating the period $k$ times raises its rotation to the $k$th power, whose trace again depends only on the one-period angle. The distinguishing five-step word above uses a right turn at one vertex. Its other four corner angles allow a different concatenation. This classification fixes the signed preparation and the common step length.

`CERT` Passing the frame continuously between two four-step cycles identifies which corners change the reading. From the same initial state execute $(6,210,1155,33)$ and then $(30030,546,26,1430)$. Each block returns to the signed starting point and has four right corners when repeated on its own. In their eight-step concatenation the six within-block corners remain right. At both junctions the overlap between the preceding and following points changes from $4/9$ to $2/9$, giving spherical interior-angle cosine $(2/9-4/9)/(1-4/9)=-2/5$. The total logarithmic time is the sum of the leg times, $8K\log(3/2)$.

The real part of the product of the eight rotor numerators satisfies $P(z)-P(1-z)=100y^2(1-2z)(9+4y)/729$. Its degree-eight Bernstein coefficients are $1,2/3,11/21,86/189,18797/45927,2047/5103,272/567,2/3,1$, giving positive scalar part throughout. Complementary connections have equal total angles on each four-step cycle separately. Their concatenation gives different total angles for every distinct interior complementary pair.

`ARGUED` The triangle at $\lambda=1/2$ also gives a quantitative test of directional observations. Transport the same labelled tetrahedral directions $t_i=(\pm1,\pm1,\pm1)/\sqrt3$ (positive sign product) from the prepared frame along both routes. Let $n$ be the relative rotation axis in the input frame, $\delta$ its principal angle, and $\alpha_i$ the spherical angle between the two final readings of direction $i$. The rotation formula gives $\sin(\alpha_i/2)=\sin(\delta/2)\sqrt{1-(t_i\cdot n)^2}$. For any subset of $k=1,2,3,4$ such directions, the smallest possible ratio of the largest signal $\max_i\sin(\alpha_i/2)$ to $\sin(\delta/2)$ over all rotation axes is, in order,
$$
0,\qquad 1/\sqrt3,\qquad \sqrt{2/3},\qquad \sqrt{2/3}\quad(\delta>0).
$$
One direction can lie on the rotation axis. For a pair, orient the vectors to have nonnegative projections on $n$. The smaller projection is bounded by the norm of their average, at most $\sqrt{2/3}$, with equality on the acute bisector. For three vectors, at least two receive the same sign. Their mutual inner product is $-1/3$, so at least one projects by at most $1/\sqrt3$ onto $n$. A coordinate axis gives absolute projection $1/\sqrt3$ for all four vectors. A fourth direction also removes the axis dependence of the mean reading. Since $\sum_i t_it_i^\mathsf T=4I/3$, the mean of the four $\sin^2(\alpha_i/2)$ is exactly $(2/3)\sin^2(\delta/2)$.

For $\delta=2\arctan(1/5)$ the half-angle sine is $1/\sqrt{26}$. Suppose each direction on each route is read to angular error at most $\epsilon$. The two error caps for a given direction are disjoint when $\alpha_i>2\epsilon$. To guarantee at least one distinguishing reading for every axis, two directions require $\epsilon<\arcsin(1/\sqrt{78})$ and any three require $\epsilon<\arcsin(1/\sqrt{39})$. If the per-direction errors can vary freely, at the threshold and a worst-case axis each pair of caps contains its own spherical midpoint, so both thresholds are sharp. This instrument model requires labelled unit directions read in common endpoint coordinates.

`CERT` For the specified initial quaternion, the signal in each direction can be calculated directly with rational arithmetic. Take the first three vertices of the six-step route, $P=(4,2,0,4)/6$, $B=(4,4,2,0)/6$, and $Q=(0,4,4,2)/6$. The unit vector $N=(1,-2,2,0)/3$ is orthogonal to all three. Along either path on their great two-sphere, $N$ is a constant ambient vector tangent to $S^3$ and hence Levi-Civita parallel. The relative rotation fixes this axis. In left-frame coordinates at $P$, the pure quaternion $P^{-1}N$ has vector part $(-1,8,-4)/9$. In the order $(+++),(+--),(-+-),(--+)$, the four values of $\sin^2(\alpha_i/2)$ are
$$
\frac1{27},\qquad \frac{109}{3159},\qquad \frac{37}{3159},\qquad \frac{61}{3159}.
$$
Each entry also admits a direct check. On a unit sphere the parallel transport of a tangent vector $V$ from $p$ to $q$ along their short arc is $V-(V\cdot q)(p+q)/(1+p\cdot q)$. This fixes the orthogonal complement of the arc plane and sends its initial unit tangent to the final tangent. Applying it to the same direction along $P,Q$ and $P,B,Q$ gives the listed angles. For this known preparation the $(+++)$ reading alone distinguishes the routes at angular error below $\arcsin(1/\sqrt{27})$ per reading. The two routes have the same endpoint and logarithmic elapsed time throughout this comparison.

`ARGUED` How much of the frame can be recovered from the four labelled angles alone? Write $h_s=\sin^2(\alpha_s/2)$, indexed by sign triples $s$ with positive product. Put $S=3\sum_s h_s/8$, which gives $\sin^2(\delta/2)$. If all readings vanish, the relative rotation is the identity. For $0<S\le1$ put $C_s=1-3h_s/(2S)$. For an axis $(x,y,z)$, expanding the angular response gives
$$
C_s=s_xs_y\,xy+s_xs_z\,xz+s_ys_z\,yz.
$$
A signed average over the four labels recovers $A=xy=\tfrac14\sum_s s_xs_y C_s$, and likewise $B=xz$ and $C=yz$. When all three products are nonzero, $x^2=AB/C,\ y^2=AC/B,\ z^2=BC/A$, and the products determine the relative signs. This recovers an unoriented axis. The products in the example above are $-8/81,4/81,-32/81$ in the indicated order.

The equations also test proposed data. Require $h_s\in[0,1]$ and $S\le1$. When all three products are nonzero, realizability is equivalent to $ABC>0$ and $AB/C+AC/B+BC/A=1$. For a single nonzero product such as $A$, require $|A|\le1/2$. Then $z=0$ and the two remaining coordinate squares are the roots of $u^2-u+A^2=0$. Interchanging the roots gives two candidate axis lines, coinciding at a double root. Exactly two nonzero products are inconsistent. When all three vanish and $S>0$, any of the three coordinate axes gives the readings. Sufficiency follows from orthogonality of the four sign patterns, which recovers each $C_s$ from the reconstructed products. A rotation and its inverse give the same four angles. For a half-turn these rotations coincide.

## G.5.5 When does linearization amplify an error? {#clock-ou-native-word-error-transport}

`ARGUED` On two inputs to the same native word, multiplication by the left and right unit rotors preserves the real inner product exactly. Both spherical distance and projective distance after sign identification are therefore preserved. If a new error enters each diagonal instruction in the preceding experiment, the outcome depends on correlations. Let $G_j$ be the intended spatial rotation and execute $\exp(\epsilon[Z_j]_\times)G_j$, where $[z]_\times v=z\times v$. Write $P=G_m\cdots G_1$ for the intended product and $\widehat P$ for the realized product. For fixed word length and bounded perturbations, transport each error direction to the terminal frame by the rest of the program to obtain

$$
\widehat P P^{-1}
=I+\epsilon\left[\sum_{j=1}^m H_jZ_j\right]_\times+O(\epsilon^2),
\qquad H_j=G_m\cdots G_{j+1},\qquad H_m=I.
$$

For independent centered local errors with $\mathbb E|Z_j|^2=1$, the expected squared norm of the vector inside the brackets is $m$. Thus the first-order root-mean-square angular errors are $\sqrt2|\epsilon|$ for the direct two-instruction program and $2|\epsilon|$ for a four-instruction program. For perturbations bounded by one at each step, choosing all $H_jZ_j$ along one common unit vector gives the worst first-order error $m|\epsilon|$. For an even number of steps, opposite pairs of transported directions cancel the entire first-order term. All use the same linearization. Amplification, preservation and cancellation depend on where error enters and how the errors are correlated.

## G.5.6 Transported frames at fixed log time and fixed speed {#clock-ou-native-right-loop-frame-budget}

`MODEL` On the unit round spinor sphere, carry an oriented tangent frame by Levi-Civita transport. Compare a positive acute right route of leg angles $a,b$ with the direct short arc between its endpoints. Read the transported frames as projective spinors in the same calibrated apparatus. The [spherical excess formula](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport) gives the magnitude $\Phi$ of their relative rotation about the triangle's normal, with $k=\tan(a/2)\tan(b/2)=\tan(\Phi/2)$. The root-mean-square difference of the labeled native returns is exactly $k/\sqrt{8(1+k^2)}$. For two shrinking legs it is asymptotic to $ab/(4\sqrt8)$. This measures a frame discrepancy even when the one-leg and two-leg log times agree.

`ARGUED` Close each triangle by the reversed direct arc. Put $T(u)=-K\log\cos u$ with $K>0$. The complete loop costs $L=2[T(a)+T(b)]$ in log time. Each loop satisfies $\Phi<L/(4K)$, and the limiting coefficient is sharp. Indeed with $x=\tan(a/2),y=\tan(b/2)$ one has $2\arctan(xy)<2xy\leq x^2+y^2$, and $T(a)/K=\log[(1+x^2)/(1-x^2)]\geq2x^2$, with the same inequality for $b$. The principal angle of a product of loop rotations is at most the sum of their angles, by the triangle inequality for rotation distance.

`MODEL / ARGUED` At a fixed finite number of returns one can sharpen the linear angle bound. Suppose a total logarithmic time $T>0$ is available for $N\ge1$ right triangles, with freely chosen leg angles and loop normals at the common basepoint. The greatest principal frame angle is
$$
 \min\!\left\{\pi,\ N\arctan\!\left(\sinh\frac{T}{4KN}\right)\right\}.
$$
To maximize a single rotation of cost $L$, put $r=-\log\cos a$ and $s=-\log\cos b$, so $r+s=L/(2K)$. The half-angle identity gives $\tan^2(a/2)=\tanh(r/2)$. The derivative of $\log\tanh(r/2)$ is $1/\sinh r$, which is strictly decreasing. Concavity therefore maximizes $\tan(a/2)\tan(b/2)$ at $r=s$. The resulting angle is $f(L)=2\arctan(\tanh(L/(8K)))=\arctan(\sinh(L/(4K)))$. The derivative $f'(L)=1/(4K\cosh(L/(4K)))$ is also decreasing. Thus the sum of the angles is at most $Nf(T/N)$, attained by equal-cost isosceles triangles with a common oriented normal before the principal angle reaches $\pi$. If $Nf(T/N)>\pi$, vary each triangle's aspect ratio at the same fixed cost. Its angle varies continuously from arbitrarily near zero to $f(T/N)$, so each loop can supply exactly $\pi/N$ about that normal.

In particular the least clock cost for a prescribed principal angle $0<A\le\pi$ is $4KN\operatorname{arsinh}(\tan(A/N))$ when $A<N\pi/2$. For $A\ge N\pi/2$ no finite cost suffices. Put $x=T/(4K)$. For fixed $T$, the maximal aligned angle before reduction to its principal value is $Nf(T/N)=x-x^3/(6N^2)+O(N^{-4})$. The quadratic convergence rate in lap count quantifies the error of the linear small-arc prediction for this optimized geometry.

The earlier single-triangle bound uses the direct-arc cost $U=L/2$ and gives $\arccos(1/\cosh(U/(2K)))=f(L)$. Here it supplies the one-loop input to the optimization over $N$ loops. With rational half-angle controls, exact clock budgets form a countable set, since $e^{-T/(2K)}$ is a product of rational leg cosines. The rational choice $t=1/2$ attains the one-loop maximum at $L=4K\log(5/3)$. [Single-triangle frame angle](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport)

### How closely does a large measured angle constrain each loop clock? {#clock-ou-finite-clock-near-equality}

`MODEL` In the [finite triangle scan](#clock-ou-native-right-loop-frame-budget), write $r_i=-\log\cos a_i$, $s_i=-\log\cos b_i$ for the two legs. The loop costs $L_i=2K(r_i+s_i)$. Put $X=T/(4K)$, $x_i=L_i/(4K)$, $v_i=(r_i-s_i)/2$, and $\mu=X/N$ for $N\ge2$. Thus $\sum_i x_i=X$ and $|v_i|\le x_i$. With $\psi(x)=f(4Kx)=\arctan(\sinh x)$, suppose $S=N\psi(\mu)\le\pi$. If the measured principal angle guarantees $A\ge S-\epsilon$, then the cost and imbalance $(x,v)$ of any one loop obey
$$
 \arccos\frac{\cosh v}{\cosh x}+(N-1)\psi\!\left(\frac{X-x}{N-1}\right)\ge S-\epsilon.
$$
The first term is that loop's spherical excess. The second is the largest angle sum allowed for the other loops by concavity. Both terms are attained together when we keep the prescribed legs, give the other loops equal costs and equal legs, and align the normals. The sum is at most $S\le\pi$. The displayed region is therefore sharp for a measured lower bound, with zero-length legs understood by closure. [Leg clocks and spherical excess](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-rational-lag-rank)

`ARGUED` The same measurement bounds all the deviations by
$$
 \sum_i\left[\frac{(x_i-\mu)^2(x_i+2\mu)}{6\cosh^2 X}
      +\frac{v_i^2}{2\sinh x_i}\right]\le\epsilon ,
$$
where the second summand is zero when $x_i=0$. Since $-\psi''(x)=\sinh(x)/\cosh^2(x)\ge x/\cosh^2 X$ on $[0,X]$, the function $\psi(x)+x^3/(6\cosh^2 X)$ is concave. Its tangent at $\mu$ gives the first term after summation. For the leg term, write $\Phi_i$ for the loop angle. Then $(\cosh v_i-1)/\cosh x_i=\cos\Phi_i-\cos \psi(x_i)\le(\psi(x_i)-\Phi_i)\tanh x_i$. Use $\cosh v_i-1\ge v_i^2/2$ and add both losses, using $A\le\sum_i\Phi_i$.

At small total time with fixed even $N$, choose balanced, aligned loops of alternating cost $x_i=(1\pm c)\mu$ for fixed $0<c<1$. The expansion $\psi(x)=x-x^3/6+O(x^5)$ gives $S-A=Nc^2\mu^3/2+O(N\mu^5)$. Thus $A/S\to1$ can coexist with a fixed fractional error in every loop's time. In fact $N^{-1}\sum_i[(x_i-\mu)/\mu]^2\le 3\cosh^2(X)\epsilon/(N\mu^3)$. The mean squared relative cost error tends to zero if $\epsilon=o(N\mu^3)$ and $X$ stays bounded. Above the principal-angle cap, $S>\pi$, even exact $A=\pi$ allows unequal loop costs. A small unequal perturbation of equal costs keeps $\sum_i \psi(x_i)>\pi$, and varying the leg ratios with aligned normals brings the sum continuously down to $\pi$.

`CERT` For $K=1$, $N=3$, $T=12$ and $\epsilon=0.001$ radian, the sharp endpoints for each loop cost are approximately $3.79225810$ and $4.20811941$. They are obtained by setting $v=0$ in the first inequality and bisecting on each side of $x=1$. If the chosen loop costs exactly $4$, its two leg durations differ by at most $2\operatorname{arcosh}[\cosh(1)\cos(\psi(1)-0.001)]$, approximately $0.09693177$.

The [orientation-loss bound](#clock-ou-finite-loop-orientation-loss) controls the remaining loss from unequal loop normals.

### Reading the prime scan, orientation and signed lift from triangular returns {#clock-ou-calibrated-triangular-returns}

`MODEL / ARGUED` Suppose the instrument sets the delay of the [explicit-formula readout](#clock-ou-native-rectangle-prime-slopes) to $s=gA$, where $g>0$ is calibrated and $A\in[0,\pi]$ is the principal frame angle after $N$ triangular returns. By the frozen classical Riemann hypothesis theorem, the nontrivial zeros used in this readout lie on the critical line. The formula gives a derivative jump at $s=\log m$ of size $\eta\Lambda(m)/(Z\sqrt m)$ for each prime power $m$. Varying the leg ratio at fixed cost reaches every positive angle up to the maximum just computed. Hence the least clock budget per setting for reaching the jump is
$$
 T_m=4KN\operatorname{arsinh}\!\left(\tan\frac{\log m}{gN}\right),
 \qquad \log m\le g\pi,\quad \log m<gN\pi/2 .
$$
To bracket the jump on both sides one needs $\log m<g\pi$ and a budget strictly greater than $T_m$. If $\log m=g\pi$ and $N>2$, the central value can be reached but the upper side is outside the principal-angle range. For a specified half-width $0<d<\log m$, the three settings $\log m-d,\log m,\log m+d$ all fit once the single-setting budget reaches the same expression with $\log m+d$ in place of $\log m$, provided $\log m+d\le g\pi$ and $\log m+d<gN\pi/2$. A measurement of one isolated jump also chooses $d$ small enough to exclude other prime powers. With $s,\eta,Z$ and the smooth background calibrated, the background-corrected three-point statistic separates an isolated atom from an empty window when each measured mean has absolute error strictly below $\Lambda(m)\tanh(\eta d/2)/(4Z\sqrt m)$. Each of the three settings has its own clock budget.

For fixed $g,m$ in the interior, put $x=\log m/g$. Expanding the inverse clock gives $T_m=4Kx+2Kx^3/(3N^2)+O(N^{-4})$. At unit gain, three suitably timed returns can bracket the jump at $\log 23$, while $\log29>\pi$ exceeds the delay range for any number of returns. This last boundary comes from the instrument's principal-angle setting. [Frozen classical RH declaration](https://github.com/the-omega-institute/trureturing/blob/8a5f3e72049ce3567c5f61062104bf531ddaeecd/D5/S3/Zeros/GRH.lean#L18)

<a id="clock-ou-finite-loop-orientation-loss"></a>

`MODEL / ARGUED` The net rotation can also reveal an error in the orientation of the loops. Work below the principal-angle cap, so $U=N\arctan(\sinh(T/(4KN)))\le\pi$. In a common frame let $\beta_j$ be the measured angle of loop $j$, and let $\alpha_j$ be the net angle after the first $j$ loops, with $\alpha_0=0$. Set $\delta_j=\alpha_{j-1}+\beta_j-\alpha_j$. Each $\delta_j$ is nonnegative by the triangle inequality. Their sum is $\sum_j\beta_j-\alpha_N\le U-\alpha_N$. The individual clock and shape losses can therefore use part of the same deficit budget.

When $\alpha_{j-1}>0$, let $u$ denote the oriented rotation axis of the preceding product and $v$ that of the next loop. In the same frame their weighted disagreement is measured exactly by three angles,
$$
 w_j=\sin(\alpha_{j-1}/2)\sin(\beta_j/2)(1-u\cdot v)
     =\cos(\alpha_j/2)-\cos((\alpha_{j-1}+\beta_j)/2).
$$
Put $w_j=0$ at a zero prefix angle. The scalar part of the product of the near-identity quaternion lifts gives the identity, since $\alpha_{j-1}+\beta_j\le U\le\pi$. Writing $x=(\alpha_{j-1}+\beta_j)/2$ gives $w_j=2\sin(x-\delta_j/4)\sin(\delta_j/4)\le(\delta_j/2)\sin(U/2)$. Consequently $2\sum_j w_j\le (U-\alpha_N)\sin(U/2)$. Measuring intermediate net angles locates the loss along the word. The weight becomes small if a loop angle or the preceding net angle is small.

For two equal-cost isosceles loops with the same angle $\phi$ and oriented normals separated by $\psi$, the deficit satisfies $2\phi-\alpha_2\sim\tfrac12\tan(\phi/2)\psi^2$ as $\psi\to0$. This follows by substituting $u\cdot v=\cos\psi$ in the identity. At the rational corner $t=1/2$ the coefficient is $1/8$. Above two loops the normal appearing in $w_j$ is that of the entire preceding product.

`MODEL / ARGUED` How much does it cost for a transported frame to return with the opposite spin lift? Take the initial spin frame as reference and lift each triangular holonomy continuously from a triangle of zero size. A coherent reference branch with controlled relative phase can detect the sign. A continuous record of the rotation path in a fixed frame trivialization also determines it. For a specified unit quaternion $q$, put $D(q)=2\arccos(\operatorname{Re}q)$. This is twice its round distance from $1$ in $SU(2)$. The two lifts of a spatial rotation of principal angle $\alpha$ have distances in these units $\alpha$ and $2\pi-\alpha$. A negative central lift records the nontrivial frame loop over a contractible base loop. A [closed projective path of preparation states](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-projective-clock-sign) has its own lift sign.

With total logarithmic clock budget $T$ charged on complete triangle sides and at most $N\ge1$ freely oriented returns, $q$ is attainable exactly when $D(q)\le N\arctan(\sinh(T/(4KN)))$. Indeed the distance of a product is at most the sum of its individual rotation angles. For $D(q)>0$ in the attainable range, orient $N$ equal isosceles loops about the axis of $q$, each through $D(q)/N$. Choose any axis for $q=-1$. These lifts multiply to $q$, and the empty route reaches $1$. Consequently the least clock cost is $4KN\,\operatorname{arsinh}(\tan(D(q)/N))$ for $0<D(q)<N\pi/2$. Each positive acute triangle has angle strictly less than $\pi/2$.

Thus a spatial frame can return exactly to the identity with signed lift $-1$ in five loops, at a minimum five-loop clock cost of $20K\,\operatorname{arsinh}(\tan(2\pi/5))$. The [four-octant example](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes) reaches the same sign with sides of length $\pi/2$ and infinite logarithmic cost. With arbitrarily many loops the cost decreases towards $8\pi K$, the infimum from the inverse clock formula. The attainability statement uses continuously tunable angles and axes. Using only the [two fixed corner transports](ch02-quaternion-clocks-and-haar-zeros.md#ou-norm17-corner-decoding), no finite word reaches $-1$. Every word with identity spatial rotation reduces to the empty word and lifts to $+1$.

In the continuous control model allow each loop to start again at the common basepoint with its tangent plane and orientation freely chosen. At fixed total log time $t$, the attainable limiting frame rotations for shrinking right triangles are exactly those with principal angle at most $\min(\pi,t/(4K))$. For attainability choose $n$ equal-sided triangles with $4nT(a)=t$. Then $n\Phi\to t/(4K)$ since $\Phi\sim a^2/2$. In a common plane each loop orientation supplies either sign, so the total angles form a mesh of spacing $2\Phi$ on $[-n\Phi,n\Phi]$. Choosing the plane sets the desired rotation axis. Under a fixed physical time and the same constant arc speed, the total traversed length is bounded. If all legs shrink, $\sum\Phi\to0$, since each $\Phi$ is bounded by a constant times the largest leg length times its loop perimeter. This leaves only the identity frame rotation in that limit.

`ARGUED` Repetition tests extend to frame transports about different axes. For two proper rotations $A,B$ let $D(A,B)=\|A-B\|_{\rm F}/8$, the root-mean-square difference of their labeled returns. Repeating each route with its own transport gives $A^k$ or $B^k$. Two and three repetitions satisfy the sharp bound

$$
D(A,B)\leq\varphi\max\{D(A^2,B^2),D(A^3,B^3)\},
\qquad \varphi=(1+\sqrt5)/2.
$$

For the proof put $u_0=\varphi^{-2}$ and $\lambda=2(1-u_0)/(3-2u_0)$. For any two unit complex eigenvalues with phase difference $2x$, set $u=4\cos^2 x$. The exact identity

$$
\lambda u+(1-\lambda)(u-1)^2=u_0+(1-\lambda)(u-u_0)^2
$$

bounds the weighted sum of $\sin^2(2x)$ and $\sin^2(3x)$ below by $u_0\sin^2 x$, after multiplication by $\sin^2 x$. Diagonalize the two rotations separately with orthonormal complex eigenbases $(v_i),(w_j)$ and eigenvalues $\alpha_i,\beta_j$. The squared Frobenius distance at repetition $k$ is $\sum_{ij}|\langle v_i,w_j\rangle|^2|\alpha_i^k-\beta_j^k|^2$. Applying the weighted scalar bound under this sum gives the result even for noncommuting rotations. Taking $A=I$ and $B$ a rotation through $4\pi/5$ realizes equality.

More generally, with any consecutive positive counts $m,m+1$, bi-invariance of $D$ and $A=A^{m+1}A^{-m}$ give $D(A,B)\leq D(A^{m+1},B^{m+1})+D(A^m,B^m)$. Both estimates assume the same frame calibration on the two routes and reproducible composition of their transport maps.

How much does the frame calibration contribute to the repetition test? Suppose each traversal reports only the trace of a proper rotation. At repetition $k$ this determines $\cos(k\theta)$ for the principal angle $0\leq\theta\leq\pi$. For coprime counts $m,n$, the pair of scalar traces leaves exactly $(m-1)(n-1)/2$ unordered pairs of distinct principal angles with identical readings. Each ambiguous pair is

$$
\left\{\pi\left|\frac{j}{m}-\frac{\ell}{n}\right|,\
\pi\left(\frac{j}{m}+\frac{\ell}{n}\right)\right\},
\qquad
1\leq j<m,\quad 1\leq\ell<n,\quad \frac jm+\frac\ell n<1 .
$$

Indeed two matching cosines imply that at each frequency the phases are equal or conjugate. If the same choice works at both frequencies, coprimality fixes the principal angle. For distinct angles the choices must be opposite. Their half-sum and half-difference are then positive integer multiples of $\pi/m$ and $\pi/n$ in one order or the other. This gives the displayed pairs. The fractions cannot be equal or sum to one by coprimality. Their denominators identify the order uniquely, and the involution $(j,\ell)\mapsto(m-j,n-\ell)$ leaves half the choices with sum below one.

One further trace at $m+n$ distinguishes every listed pair. Indeed $\cos((m+n)\theta)=\cos(m\theta)\cos(n\theta)-\sin(m\theta)\sin(n\theta)$. The product of the two sines changes sign between the candidates and is nonzero there. For two and three traversals the only ambiguity is $\theta=\pi/6$ or $5\pi/6$. The fifth traversal separates them. These scalar data determine a principal angle. Reconstructing a spatial rotation axis needs directional observations.

The rational native square reaches the angular rate $1/(4K)$ along a specified axis. Start at the normalized integer vertex $q=B/M$. Use the column swap $C$, then the diagonal word $RC$, then the row swap $R$. These words visit $q,Cq,Rq,q$ and are read at their endpoints along short arcs. The right corner is at $q$. Both adjacent legs have $\cos a=1-1/M$, so one cycle has angular magnitude and clock time

$$
\Phi_M=2\arctan[1/(2M-1)],\qquad
\tau_M=-4K\log(1-1/M).
$$

In the body frame at $q=q(\theta,\theta)$ from the square construction, the row tangent is $j$ and the column tangent is $i\cos(2\theta)+k\sin(2\theta)$. Their unit normal is $i\cos a-k\sin a$ up to sign, since $2\theta=\pi/2-a$. The normal is parallel along the great two-sphere of the loop. Thus repeated loops about this basepoint rotate about the same axis, tending to $i$ in body coordinates as the integer height increases.

At target log time $t>0$ run $m=\lfloor t/\tau_M\rfloor$ cycles. The actual time tends to $t$ and coherent orientation gives a signed angle tending to $t/(4K)$. If orientations are instead sampled independently and uniformly at each return, let $D_m$ be the root-mean-square labeled reading difference from the initial frame. For this sampling law $\mathbb E D_m^2=[1-(\cos\Phi_M)^m]/16\to0$. Indeed the characteristic function of the sum of the signed angles is $(\cos\Phi_M)^m$ at unit argument, and $m\Phi_M^2\to0$. The two orientation procedures have exactly the same word clock at every finite height and cycle count.

<a id="clock-ou-three-exposure-affine-phase"></a>[Can three exposures cancel a phase origin that drifts with time?](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-exposure-affine-phase-calibration).

<a id="clock-ou-tent-cusp-route-sampling"></a>[How many zero-spectrum readings resolve a shrinking arc?](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-exposure-shrinking-arc-counts).

### How do background clicks affect discrimination of two connections? {#clock-ou-rotation-background-clicks}

`MODEL` Fix a null parameter $0<\lambda<1$, $\lambda\ne1/2$. At each known arc scale $c$, fix the order of the mirrored routes and a common oriented, labeled initial frame. Before measurement, preset a reference to the predicted $R_\lambda(c)$. The comparator reads the principal angle of $R_\lambda(c)^{-1}R_{\rm actual}(c)$, the mismatch between the observation and the preset. If the actual connection has parameter $\lambda$, the angular mismatch is zero. At $1-\lambda$ the input is the distance of the full labeled frame from the reference, $\Delta=d_{\rm rot}(R_\lambda,R_{1-\lambda})\sim a c^3$, where $a=2\lambda(1-\lambda)|2\lambda-1|$. This reading needs a directional reference. The unsigned angle between the routes alone is identical at both parameters. Prepare a fresh trial of the [zero-spectrum detector for shrinking arcs](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-exposure-shrinking-arc-counts) each time, at fixed gain $g>0$. The triangular-window cusp on the critical line gives the signal-click probability under the alternative,
$$
p=(1-F(g\Delta))/2\sim\frac{3ga}{2\eta Z}\,c^3\log(1/c).
$$
Allow an independent background click with known probability $q$ on each trial, and record one when either signal or background fires. The two parameter values now give Bernoulli laws with click probabilities $q$ and $r=q+(1-q)p$.

`ARGUED` Give the two parameters equal prior probability. Let $N_\alpha$ be the least number of trials for which the optimal average error is at most a fixed $0<\alpha<1/2$. Put $\rho=\sqrt{qr}+\sqrt{(1-q)(1-r)}$. The affinity of the two laws for $N$ independent trials is $\rho^N$. Bounding the pointwise minimum by the geometric mean and bounding total variation by Cauchy–Schwarz place the optimal average error between $(1-\sqrt{1-\rho^{2N}})/2$ and $\rho^N/2$. Also $2(1-\rho)=(\sqrt r-\sqrt q)^2+(\sqrt{1-r}-\sqrt{1-q})^2$. Rationalizing each difference shows that $1-\rho$ is bounded above and below by positive multiples of $p^2/(q+p)$ uniformly for $0\le q\le q_{\max}<1$. Consequently
$$
N_\alpha=\Theta_{\alpha,q_{\max}}\!\left(\frac{q+p}{p^2}\right).
$$
A background probability of order $p$ or smaller preserves the trial count of order $1/p$. A fixed positive background raises it to order $1/p^2$, or $c^{-6}/\log^2(1/c)$ for these connections. The background probability, fresh preparations and reference frame are conditions on the detector model.

For fixed $0<q<1$ the leading constant is also accessible. Write $z_{1-\alpha}$ for the standard normal quantile at $1-\alpha$. The likelihood-ratio threshold for the observed click fraction expands to $q+(r-q)/2+O_q((r-q)^2)$. If $N(r-q)^2$ tends to a finite positive limit, the centered and standardized binomial counts under both parameters converge to the standard normal law. Monotonicity of the optimal error in $N$ then gives $N_\alpha\sim4q z_{1-\alpha}^2/((1-q)p^2)$. At $q=0$ the optimal average error is exactly $(1-p)^N/2$, giving $N_\alpha\sim\log(1/(2\alpha))/p$.

When background and signal are comparable, the limiting error has a direct count interpretation. If $q/p\to\kappa\ge0$ and $Np\to t<\infty$, the total counts under the two hypotheses converge in total variation to $\operatorname{Pois}(t\kappa)$ and $\operatorname{Pois}(t(\kappa+1))$, respectively. Indeed, both one-trial probabilities $x=q,r$ satisfy $Nx^2\to0$, so the binomial-to-Poisson approximation error vanishes. The count is sufficient, and the limiting optimal average error is half the sum of the pointwise minimum of the two Poisson mass functions. The single-trial affinity also satisfies $1-\rho\sim p(\sqrt{\kappa+1}-\sqrt\kappa)^2/2$.

## G.5.7 What survives when the addresses are erased? {#clock-ou-unlabeled-native-return-histogram}

`ARGUED` Suppose the observer retains only the multiset of all $64$ exact return readings taken once per address. For the four tetrahedral triples $v_i$ form $M_{ij}=v_i^\mathsf{T}O_qv_j$. From the centered values $8b-5$ one obtains the unordered magnitudes of these $16$ entries with a known fourfold repetition. Away from a finite union of exceptional linear sections of the rotation group, the multiset determines the rotation up to independent proper cube rotations on its left and right, and transposition.

Here is a reconstruction. A row or column sums to zero since $\sum_i v_i=0$. Generically the only sets of four distinct magnitudes admitting a signed zero sum are precisely the four rows and four columns. To justify this, write $V$ for the matrix with columns $v_i$. A coefficient array $C$ gives an identity for every rotation precisely when $VCV^\mathsf{T}=0$, since rotations span the real three-by-three matrices. For example, linear combinations of diagonal half-turns and the identity project onto individual coordinate axes, and multiplication by proper signed permutation matrices supplies every matrix unit. The row space of $V$ is the orthogonal complement of the all-ones vector. Therefore the kernel consists of arrays $C_{ij}=u_i+w_j$. If both lists vary, an entry vanishes only at matching values of $u_i$ and $-w_j$. Each list has largest multiplicity at most three, so at most $3\cdot3+1\cdot1=10$ entries vanish. A nonzero identity supported on at most four entries is consequently one complete row or column with a common coefficient. All further four-term cancellations, zeros and equal magnitudes occur on a finite union of proper linear sections. Its complement is dense because the rotation group is connected and the entries are real analytic.

Within each recovered quartet the relative signs are unique up to simultaneous reversal. Two quartets in the same family are disjoint and each row meets every column once. This recovers the square grid up to independent row and column permutations and exchange of the two families. Agreement at its intersections fixes all relative signs up to one overall change. Finally $VV^\mathsf{T}=4I$ gives $O_q=VMV^\mathsf{T}/16$. Permuting the tetrahedron induces orthogonal symmetries on the two sides and exchanging rows and columns transposes the rotation. The remaining overall sign is fixed by the requirement of positive determinant after choosing the two symmetries. Absorbing possible minus signs into them gives proper cube rotations. Conversely every such transformation preserves the unlabeled distribution. These readouts consequently determine a finite class of orientations for a generic state.

Even at exceptional orientations an unlabeled moment detects the cube frames. Let $Z=8b-5$ for a uniform address and $m_4=\mathbb E Z^4$. For a fixed vector $v$ the fourth moment of its scalar product with a uniform sign triple is $3\|v\|^4-2\sum_i v_i^4$. Apply this first with $v=O_qr$, then to the rows of $O_q$, to obtain

$$
m_4=9+4\sum_{ij}(O_q)_{ij}^4\leq21.
$$

Equality means each unit row is supported on a single coordinate. It identifies exactly the proper signed permutation matrices, all of which give the same histogram. Put $D=(21-m_4)/4$. If $D<1/2$, each row's largest squared entry is at least its sum of fourth powers and exceeds $1/2$. The chosen columns are therefore distinct. Recording their signs gives a permutation matrix with signs $P$ satisfying $\|O_q-P\|_{\rm F}^2\leq2D$, by summing the rowwise squared distances. It has positive determinant since an improper orthogonal matrix is at Frobenius distance at least $2$ from a proper one.

The first directional information in this moment near a cube frame enters at fourth order. Take $O_q$ to be a rotation by $\theta$ about a unit axis $n$ relative to such a frame. With $S_4=\sum_i n_i^4$, expansion gives

$$
m_4=21-16\theta^2+(22/3+14S_4)\theta^4+O(\theta^6).
$$

Indeed the diagonal entries are $1-(1-\cos\theta)(1-n_i^2)$ and the off-diagonal fourth powers together contribute $2S_4\theta^4+O(\theta^6)$, pairing transposed entries to cancel odd powers. Thus the fourth moment estimates angular distance to leading order with the same coefficient along every axis. Its inverse angle scale is proportional to the square root of the measured fourth-moment deficit.

There is also a finite inverse at exceptional orientations. Place the sixteen magnitudes with arbitrary signs into a four-by-four array $M$, retaining multiplicities. A candidate is realized by a proper rotation exactly when all of the following tests hold. Its row and column sums vanish, $M^\mathsf{T}M=16I-4\mathbf1\mathbf1^\mathsf{T}$, and $VMV^\mathsf{T}/16$ has positive determinant. Necessity follows from $M=V^\mathsf{T}O_q V$. For sufficiency, $V^\mathsf{T}V/4$ projects onto $\mathbf1^\perp$, on which $M/4$ is an isometry by the Gram condition. Thus $VMV^\mathsf{T}/16$ is orthogonal and reproduces $M$. Testing the finite signed arrangements and identifying cube and transpose symmetries gives all candidate classes for that particular histogram.

At a generic orientation the recovery also has an explicit tolerance. Let $g>0$ be the minimum of the sixteen magnitudes, their pairwise separations and the absolute values of all nonzero signed sums of four distinct entries of the magnitude list. Suppose the recovered magnitudes each have error at most $\varepsilon<g/8$. Their order is preserved. Every true signed quartet has measured sum of magnitude at most $4\varepsilon$, while every incorrect signed combination has magnitude at least $g-4\varepsilon>4\varepsilon$. Hence the same rows, columns and relative signs are recovered. Up to the allowed symmetries, the linear estimate $V\widehat M V^\mathsf{T}/16$ differs from the true matrix by at most $\varepsilon$ in Frobenius norm: $\|\widehat M-M\|_{\rm F}\leq4\varepsilon$ and the operator norm of $V$ is $2$. The combinatorial margin $g$ is required for this generic error guarantee.

## G.5.8 Reading the erased addresses through the paired zeros {#clock-ou-unlabeled-native-spectral-probe}

`MODEL` Use [@thm-ou-ch03-imported-rh] for the critical-line input and take a signed ordinate $\Gamma$ from the [centered full Poisson preparation](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp), independently of the uniformly drawn gate. Use the centered return $Z=8b-5$ as phase gain and record $G_q(t)=\mathbb E\cos(t\Gamma Z)$. This specifies a coupling of the gate readout to the arithmetic reference. From the paired-ordinate cusp with coefficient $A_{\rm P}/2$, averaging the finitely many gate gains gives

$$
\lim_{t\to0}\frac{1-G_q(t)}{|t|\log(1/|t|)}
=\frac{A_{\rm P}}2\,\mathbb E|Z|.
$$

`ARGUED` This coefficient has an exact angular range in which it depends only on the distance from a cube frame. Reduce the frame to the identity by relabeling the sign triples, and let $\theta$ be the relative rotation angle. For $0\leq\theta\leq\arcsin(1/3)$, each $\ell^\mathsf{T}O_qr$ keeps the sign of $\ell\cdot r$ or reaches zero. Indeed the two normalized input vectors have absolute inner product $1$ or $1/3$, and the shortest angular distance to the orthogonal plane is the arcsine of that magnitude. Therefore

$$
\mathbb E|Z|=\tfrac12\operatorname{tr} O_q=\tfrac12+\cos\theta.
$$

The matrix $\mathbb E[\operatorname{sign}(\ell\cdot r)\ell r^\mathsf{T}]$ is scalar by coordinate sign and permutation symmetry. Its trace is $\mathbb E|\ell\cdot r|=3/2$, proving the formula. The radius is sharp for an identity uniform in the rotation axis. Rotate a pair with normalized overlap $1/3$ along the shortest arc to orthogonality and continue slightly farther. Its absolute value now strictly exceeds its original signed linear continuation, while every other term is at least its own continuation. Hence the trace formula fails just beyond that radius on this path. In the interior the leading spectral coefficient gives the angle and is identical for all axes at that angle.

`ARGUED` The full delay trace determines the entire unlabeled histogram in this model. For $0<s<1$ define

$$
I_s(G)=\frac{\int_0^\infty[1-G(t)]\,dt/t^{1+s}}
{\int_0^\infty(1-\cos u)\,du/u^{1+s}}.
$$

The denominator is finite and positive. Nonnegative integration followed by the substitution $u=t|\Gamma Z|$ gives $I_s(G_q)=\mathbb E|\Gamma|^s\,\mathbb E|Z|^s$ by independence, including records with $Z=0$. The arithmetic factor is known from the ordinate preparation. It is positive and finite for $s<1$ by the $O(T\log T)$ zero count and the Poisson weight of order $|\gamma|^{-2}$ in the tail.

Use $s=k/17$ for $k=1,\ldots,16$. The tetrahedral grid gives sixteen equally weighted magnitudes including repetitions. Hence $16 I_{k/17}(G_q)/\mathbb E|\Gamma|^{k/17}$ is the $k$th power sum of the sixteen numbers $|M_{ij}|^{1/17}$. The Newton identities determine their monic polynomial from these sixteen sums, starting with leading coefficient one. Its roots, including multiplicities and zero, recover the magnitudes after taking seventeenth powers. Thus equality of full arithmetic delay traces is equivalent to equality of the unlabeled gate histograms, even at exceptional orientations. The sixteen inputs to the inversion are integrals of the full trace. A finite observation window supplies truncated integrals with a separate error.

`ARGUED` A finite delay window gives quantitative control of this inverse. Let $B_s=\int_0^\infty(1-\cos u)\,du/u^{1+s}$. On $[h,L]$ suppose the error in the measured trace is uniformly at most $\varepsilon$, with $0<h<1<L$. The paired-zero cusp and $|Z|\leq3$ give $1-G_q(t)\leq C t[1+\log(1/t)]$ for sufficiently small positive $t$, uniformly in the gate orientation. Indeed the extra gain term $|Z|\log(1/|Z|)$ is bounded on this gain range with its continuous value at zero. Denote the integral calculated only on the measured interval using those readings by $\widehat I_s$. Then

$$
B_s|\widehat I_s-I_s|\leq
C h^{1-s}\left[\frac{1+\log(1/h)}{1-s}+\frac1{(1-s)^2}\right]
+\frac{\varepsilon h^{-s}}s+\frac{2L^{-s}}s.
$$

The three terms follow by integrating the cusp bound below $h$, the uniform error inside the window and the bound $1-G_q\leq2$ above $L$. For instance, take $h=\varepsilon/\log(1/\varepsilon)$ and $L=1/\varepsilon$ as $\varepsilon\to0$. The errors of all sixteen recovered power sums are then $O(\varepsilon^{1/17}[\log(1/\varepsilon)]^{16/17})$, with constants depending on the calibrated arithmetic preparation. The Newton coefficients are polynomial functions of these bounded sums. If the sixteen transformed gains are distinct, simple-root inversion is locally Lipschitz, with the sensitivity at a root $u_j$ involving $1/|\prod_{i\ne j}(u_j-u_i)|$. Thus a quantitative assignment of individual gains also requires their separation. The integral estimate itself remains applicable when gains coincide.

## G.5.9 Arrival time and proper time along two routes {#clock-ou-proper-time-spacetime-routes}

A spacetime model can also realize exact equality of both arrival time and proper time. Take a static product of time with a round sphere of radius $R$, so that a point clock moving at speed $v$ accumulates $d\tau=dt\sqrt{1-v^2/c^2}$. Let $L=\pi R/2$ be the length of one octant edge and $b=L/c$. Permit piecewise timelike motion and waiting, with no backtracking. For paths of lengths $L$ and $2L$ with common arrival time $T$, equal proper times are attainable exactly when $T>5b/2$. On the broken route the largest possible proper time is $\sqrt{T^2-4b^2}$, attained at constant speed. On the direct route the infimum is $T-b$, approached by waiting and traversing the arc ever closer to light speed. The constant-speed direct route gives a larger proper time than the broken maximum. Varying the direct speed and waiting time fills all intermediate values.

For an exact witness take $T=10b/3$. Traverse the broken route at $3c/5$. On the direct route wait for $9b/4$, then travel at $12c/13$. Both clocks record $8b/3$ and both paths reach the same spacetime event. Their parallel-transported spatial tangents still differ by a quarter turn. A paired zeta clock driven only by the proper-time difference has unit visibility in this example. The static metric, the speed schedules and this choice of clock coupling are physical `MODEL` inputs.

`MODEL` Suppose the experiment also imposes a common speed limit $\beta c$, with $0<\beta<1$. How early can both clocks arrive with equal proper time? Write the two path lengths as light travel times $\ell<h$ and put $k=\beta/(1+\sqrt{1-\beta^2})$. Waiting and piecewise speed changes remain admissible. At a fixed arrival time $T\ge h/\beta$, waiting and travel at maximum speed attain the shorter route's minimum proper time $T-k\ell$, since $\sqrt{1-v^2/c^2}$ lies above the chord joining the endpoints of the admissible interval. Uniform motion on the longer route attains its maximum $\sqrt{T^2-h^2}$. The shorter route fills its interval of attainable readings continuously. Thus equal arrival and equal proper time are feasible exactly when

$$
T\ge\frac{h^2+k^2\ell^2}{2k\ell}.
$$

`ARGUED` Equality is attainable. For octant lengths $h=2\ell$ and speed limit $3c/5$ one has $k=1/3$. The earliest shared arrival time is $37\ell/6$. On the shorter route wait $9\ell/2$ and then travel at $3c/5$. On the longer route travel uniformly at $12c/37$. Both clocks record $35\ell/6$. The speed cap and permission to wait are physical model inputs. A Riemann-zero phase clock coupled to the shared proper time gives equal phases record by record at this threshold.

**Combining complete speed-clock records.** Keep the broken octant route and its normalized speed range $[a,b_*]$, with $0\le a<1<b_*$. A speed response $F$ gives the cumulative record $P_F(t)=\int_0^t F(u(s))\,ds$. With only the speed range imposed, a finite family of continuous responses allows uniformly stable recovery of the registration if and only if the identity function $u$ lies in their linear span together with constants. A representation $u=c_0+\sum_j c_jF_j(u)$ gives a sharp Lipschitz constant after minimizing $\sum_j|c_j|$. If there is no representation, two finite speed distributions have equal clock means and different mean speeds. Smooth registrations built from short cells can then make the full clock records arbitrarily close while keeping a positive gap in the worst-axis position separation. For a uniformly bounded equicontinuous family, the criterion uses the uniform closure of the span. [Clock-span criterion and sharp finite-family constant](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296969548)

Take all responses $F_\beta(u)=\sqrt{1-\beta^2u^2}$ for $0\le\beta\le\beta_*$, with $0<\beta_* b_*<1$. Each finite subfamily fails the span criterion by evenness and analytic uniqueness. The full family has the even powers of $u$ in its closed span, which suffice to approximate $u$ on a nonnegative speed range. Write $\mathcal M(\delta)$ for the largest registration error at uniform clock error at most $\delta$. When $a=0$, the sharp order is $\mathcal M(\delta)=\Theta(1/\log(1/\delta))$. The upper estimate recovers finitely many even moments by analytic continuation and approximates $\sqrt{x}$ on the squared speed interval. The lower estimate uses a modulated Fejér kernel that cancels those moments and leaves a mean speed difference of inverse-order size.

When $a>0$, the sharp logarithmic slope is

$$
 \lim_{\delta\downarrow0}\frac{\log \mathcal M(\delta)}{\log\delta}
 =\frac{\mathrm F(\arcsin(a/b_*),k)}{\mathrm K(k)},\qquad
 k^2=\frac{\beta_*^{-2}-b_*^2}{\beta_*^{-2}-a^2}.
$$

Here $\mathrm F$ and $\mathrm K$ are the incomplete and complete elliptic integrals of the first kind. The quotient is the harmonic measure of the observation segment in a slit disk. The two-constants theorem gives the upper power. Blaschke products with zeros distributed along the segment and a Legendre moment reconstruction give the matching logarithmic slope. Both stability rates also hold for the worst-axis location separation with the direct clock fixed. [Moment modulus and both sharp rates](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297135421)

`MODEL` A proper acceleration limit makes the shared vertex relevant to arrival time. In the same static product spacetime, require both routes to start and finish at rest and constrain each spatial path to the prescribed geodesic arcs. Admissible velocities are continuous, with absolutely continuous momentum on each leg. For $g>0$ the magnitude of proper acceleration is bounded by $g$ almost everywhere, and each leg allows finitely many acceleration switches. Continuous velocity at the broken route’s right-angle corner must vanish. On a leg of length $d$, let $p=\gamma v$ denote momentum per unit rest mass. Along a spatial geodesic $|dp/dt|\le g$, so $p(t)\le g\min(t,T-t)$. Integrating $v=p/\sqrt{1+p^2/c^2}$ gives an upper bound attained by accelerating at $g$ through the first half and decelerating at the same magnitude through the second. Inverting gives the earliest coordinate time $T_{\min}(d)=\sqrt{d^2/c^2+4d/g}$.

`ARGUED` On a round sphere of radius $R$ take two orthogonal legs of equal angular length $\epsilon$. The direct arc has angular length $a_\epsilon=2\arcsin(\sin\epsilon/\sqrt2)$. The broken route must stop at the intermediate vertex, so the ratio of its earliest travel time to the direct route’s is $2T_{\min}(R\epsilon)/T_{\min}(Ra_\epsilon)$. With $R,g,c$ fixed, this ratio tends to $2^{3/4}$ as $\epsilon$ tends to zero. The routes can have identical endpoints while their earliest arrivals retain a relative difference on arbitrarily small scales under this acceleration and endpoint-velocity calibration. Rounding the corner would specify a different spatial trajectory.

**How many speed-clock calibrations are needed?** Fix the broken octant route and the direct reference. At normalized coordinate time $t\in[0,1]$, let $\phi(t)=\int_0^t u(s)\,ds$ register progress along the broken route, with $\phi(1/2)=1/2$ and $\phi(1)=1$. The only bound on the rate is $u\in[a,b_*]$, with $0\le a<1<b_*$. At each of $m$ preselected calibrations $0\le\beta_j\le\beta_*$, read the whole curve $P_{\beta_j}(t)=\int_0^t\sqrt{1-\beta_j^2u(s)^2}\,ds$, where $0<\beta_*b_*<1$. Compare pairs whose curves differ by at most $\delta$ in the uniform norm at each setting.

`ARGUED` If $a=0$, the smallest worst-case registration difference over choices of the $m$ settings, for small positive $\delta$, has order

$$
\Theta\!\left(\max\!\left\{\frac1m,\frac1{\log(e/\delta)}\right\}\right).
$$

The same order holds for the error in worst-axis location separation. The upper bound comes from choosing Chebyshev–Lobatto nodes in $z=(\beta b_*)^2$. At every time prefix, the difference of the two responses is analytic in $|z|<1$. An exponentially accurate Taylor truncation of degree at most $(m-1)/4$ has uniform norm controlled by twice its largest node value, by the trigonometric Bernstein inequality on the evenly spaced node angles. Thus the complete parameter family sees a uniform discrepancy $O(\delta+e^{-cm})$ for some $c>0$. The full-family inverse bound then gives the displayed order. For arbitrary nodes, approximating $\sqrt y$, with $y=(u/b_*)^2$, by the span of $1$ and the responses $\sqrt{1-z_jy}$ has uniform error at least of order $1/m$. Duality and short repeated speed cells turn this gap into arbitrarily close measured curves with different registrations. The full-family lower bound independently gives the other term.

With a fixed positive floor $a>0$, an exponential-in-$m$ lower bound on the same approximation error forces at least order $\log(1/\delta)$ settings to retain any fixed positive logarithmic slope. The Lobatto design with a sufficiently large multiple of $\log(1/\delta)$ settings retains the full-family slope. All lower bounds here concern positive noise. One exact full curve at any nonzero calibration determines the nonnegative rate almost everywhere by differentiation and inversion. [Full-family bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297135421) · [Finite-node proof](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297925667)

`MODEL` A clock that accumulates local travel time imposes a short-scale constraint even with directional dependence. Suppose its local tangent cost $F(v)>0$ for $v\ne0$ depends continuously on position and direction, and $F(tv)=tF(v)$ for $t>0$. In any tangent plane take perpendicular unit vectors $u,v$. As the scale tends to zero, the time along the two equal short legs divided by that along the direct arc tends to $[F(u)+F(v)]/F(u+v)$. Both routes travel continuously according to their local cost. `ARGUED` Every tangent plane contains an oriented orthogonal pair for which this limit is at least $\sqrt2$. Write $e_k$ for directions spaced by $\pi/4$ in the plane and $f_k=F(e_k)$, with indices periodic modulo $8$. The pair centered on $e_k$ gives the ratio $(f_{k-1}+f_{k+1})/(\sqrt2 f_k)$. Summing the numerators and denominators separately gives a ratio of exactly $\sqrt2$, so the travel-time ratio is at least $\sqrt2$ for some direction.

The bound is sharp. In a plane the maximum ratio is exactly $\sqrt2$ if and only if the directional cost has period $\pi/4$, since equality on each cycle requires $2f_k=f_{k-1}+f_{k+1}$. In a three-dimensional tangent space, attaining this optimal upper bound on all planes requires constant cost on the unit sphere. Indeed, any two directions at distance at most $\pi/2$ have a common direction at angle $\pi/4$ from each, and such pairs connect the sphere. Thus even a direction-dependent clock with positive, degree-one homogeneous local cost gives a measurable relative discrepancy if every small equal-leg right turn is required to take the same time as its direct route.

`ARGUED` If the quantity to be identified is a reading on small displacements, the equivalence can select its scaling. Suppose at a point that $T(\varepsilon v)=\varepsilon^p J(v)+o(\varepsilon^p)$, where $p>0$ and $J$ is continuous, strictly positive away from zero and homogeneous of degree $p$. If the readings on the legs add, each denominator in the eight-direction calculation becomes $2^{p/2}J(e_k)$. Over all equal perpendicular legs, the largest absolute deviation of the leading broken-to-direct ratio from $1$ is at least $|2^{1-p/2}-1|$. An isotropic reading attains this bound. Requiring the leading terms to match in every direction therefore forces $p=2$. In a three-dimensional tangent space the common-direction argument further forces $J(v)=K\|v\|^2$, with $K>0$ allowed to depend on the basepoint. This identifies the local leading term. The scale across positions and physical timing along a path still require calibration.

`MODEL` In a three-dimensional tangent space one can hold the direct direction fixed and record only the mean broken-route reading over azimuth. Let $w$ be the unit direct direction. Choose two equal perpendicular legs symmetric about $w$, with uniform azimuth about $w$. Write $f(w)=J(w)$ on the sphere of unit directions and let $Sf(w)$ denote its average on the circle at angle $\pi/4$ from $w$. Equality of the leading mean broken-route and direct readings now requires $2Sf=2^{p/2}f$. The circle average preserves uniform measure on the sphere. Integrating both sides and using $f>0$ still gives $p=2$.

`ARGUED` At this degree the averaged measurements also calibrate directional error. With root-mean-square norm for uniform probability measure and spherical mean $\bar f$,

$$
\|f-\bar f\|_2\le(2+\sqrt2)\|f-Sf\|_2 .
$$

A first-order variation $f(w)=1+\eta w_z$ with $0<|\eta|<1$ attains equality. The circle average multiplies a spherical harmonic of degree $\ell$ by $P_\ell(1/\sqrt2)$. The first three nonconstant multipliers are $1/\sqrt2,1/4,-1/(4\sqrt2)$. From $\ell=4$ on, the absolute value of the Legendre integral is bounded by the azimuthal mean of $[(1+\cos^2\phi)/2]^2$, which is $19/32$. Thus exact agreement of the averaged readings forces constant directional cost, and the inequality controls its root-mean-square variation at finite precision. [Spherical harmonics and the addition formula](https://dlmf.nist.gov/14.30), [Legendre integral representation](https://dlmf.nist.gov/18.10.E5)

**Recovering a registration from a complete carried-clock record.** On the fixed broken octant path take the normalized coordinate fraction $t\in[0,1]$, registration $\phi(t)$, and rate $u=\phi'$. Fix $\phi(0)=0$, $\phi(1/2)=1/2$ and $\phi(1)=1$. Each leg has length $L$, the coordinate duration is $T$, and $c$ is the speed of light. Put $\beta=2L/(Tc)$ and assume the rates lie in a common interval $[a,b_*]\subset(0,1/\beta)$ with $a<1<b_*$. Then $P(t)=\tau(t)/T=\int_0^t F(u(s))\,ds$, with $F(u)=\sqrt{1-\beta^2u^2}$. The exact continuous curve determines $u$ by $F^{-1}(P')$. For two measured clocks write $D=P-P_0$, $\delta=\|D\|_\infty$, and $k=1/[-F'(u_0)]$. Concavity gives a nonnegative remainder $\mathcal R=F(u_0)+F'(u_0)(u-u_0)-F(u)$, so $u-u_0=-k(D'+\mathcal R)$. The integral of the rate difference vanishes on each half. Integration by parts therefore bounds the registration error by $\delta(2\|k\|_\infty+\operatorname{Var} k)$ when the reference rate has bounded variation. At the constant reference $u_0=1$, the sharp registration constant is $2/[-F'(1)]$. [One-sided estimates and the constant-speed sharpness construction](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296670457)

With a common $\alpha$-Hölder bound on the reference rate and $0<\alpha\le1$, the sharp uniform exponent for the reference class is $2\alpha/(1+\alpha)$. Approximate $k$ by a step function on cells of length $h$. The partial integral against $D'$ is bounded by $C[\delta(1+h^{\alpha-1})+h^\alpha\sqrt{\int\mathcal R}]$, since strict concavity controls $\|u-u_0\|_2^2$ by $\int\mathcal R$. The endpoint identity controls $\int\mathcal R$ by the same expression. Taking $h=\delta^{1/(1+\alpha)}$ gives the stated exponent for both registration and worst-axis position separation. Matching the mean proper time on each cell while shifting its mean speed by order $h^{2\alpha}$ attains this order. With only the speed range imposed, pairs of smooth registrations can have cumulative curves uniformly approaching one another while their worst-axis position separations stay apart. [Sharp exponent and common-mean construction](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296581493)

`MODEL` In the tangent space, suppose the observer can hold a unit direction $u$ fixed and select a perpendicular unit direction $v$, and that the two leg readings add. Set $r_0=R>0$ and $r_1=R/\sqrt2$. On these two shells prescribe the positive, reversible reading $T(r_jn)=r_j^2f_j(n)$, where $f_j(n)=1+a_jP_4(n\cdot e_3)$, $e_3$ is a unit direction and $(a_0,a_1)=(1/4,-13/88)$. `ARGUED` The circle-average multipliers above give zero mean over $v$ for the direct-minus-broken reading $T(r_1(u+v))-T(r_1u)-T(r_1v)$ at every fixed $u$. For this profile, averaging at five equally spaced azimuths gives the exact circle mean. `CERT` Now choose a unit direction $e_1\perp e_3$, set $w_\pm=(e_3\pm e_1)/\sqrt2$ and measure the four-direction contrast $C_j=[f_j(e_3)+f_j(e_1)-f_j(w_+)-f_j(w_-)]/2$ at each radius. This gives $(C_0,C_1)=(35/128,-455/2816)$. `ARGUED` A quadratic reading with one positive definite matrix at both scales also gives zero circle means and predicts zero for both contrasts. If each normalized reading has absolute error at most $1/1024$, each contrast has error at most $1/512$, so the prediction intervals for the two readings are disjoint at either radius. [Spherical harmonic addition formula](https://dlmf.nist.gov/14.30)

The timing choice can be made once per directed edge and then used on any concatenation. Give a finite directed acyclic network of equal orthogonal arcs an integer rank increasing along every edge. Suppose the smallest and largest rank jumps are $1$ and $D$. In units of $b=L/c$, assign coordinate time $dA$ and proper time $dS$ on an edge of jump $d$, with $x=A-S>0$. Such an assignment by timelike motion and waiting exists precisely when $Dx<1$ and $2Ax-x^2\ge1$. Indeed, traversing one edge requires $dA-1<dS\le\sqrt{(dA)^2-1}$. The largest jump gives the strict inequality on $x$ and the smallest gives the square inequality. The infimum of the coordinate time per rank is therefore $b(D+1/D)/2$.

For a common construction choose $x=1/(D+1)$, $A=(1+x^2)/(2x)$ and $S=A-x$. On a jump of size $d$, travel at speed $c\,2dx/(1+d^2x^2)$ and spend the rest of the allotted coordinate time waiting. The two times telescope along every directed path. Any paths with the same ends therefore agree in both elapsed readings, including after any common future extension. The case $D=2$ recovers the rational octant schedules in which both routes arrive at $T=10b/3$. This `MODEL` uses a causal ranking and a local clock prescription. Parallel transport of a tangent can still record the choice of path.

Which causal rankings can an observer supply on the six signed coordinate vertices? A static assignment of future directions on the edges that is invariant under every proper octahedral rotation is impossible. For any edge a half turn about its bisector exchanges its ends. Include an observer direction $n$ in the data, with the three absolute components nonzero and distinct. Orient each orthogonal edge by increasing signed projection $n\cdot u$. This gives $24$ possible edge orientations. Orienting by the squared projection $(n\cdot u)^2$ gives $6$. In the signed case the largest and middle absolute components each have a relevant sign, while changing the sign of the smallest exchanges only two opposite, nonadjacent vertices. In the squared case only the ordering of the three magnitudes matters.

These choices have different timing costs in the preceding rank-clock model. For signed projection order the components by decreasing magnitude and orient their axes so they are positive. The chain $-e_1,-e_2,e_3,e_2$ has three edges and its first and last vertices are also adjacent. With integer ranks any such shortcut jumps at least three levels. Ranks $-2,-1,0,0,1,2$ in increasing projection order attain $D=3$. For squared projection, put each opposite pair at one rank. A triangle forces a jump of at least two and the three pair ranks attain $D=2$. With the smallest rank jump equal to one, the respective infima of coordinate time per level are $5b/3$ and $5b/4$. The static rank choice and its clock interpretation are `MODEL` inputs.

Continue with [closed gate words at fixed elapsed time](ch03-s04-s03-native-directions-and-loop-calibration.md#calibration-ou-native-clock-loops).

## Perpendicular boosts, ordered velocity triangles and marked frames {#clock-reunion-boost-comparisons}

<a id="clock-reunion-orthogonal-boost-clock-and-frame"></a>

**Do two perpendicular transformations agree with one direct transformation at a common final velocity?** `MODEL` Give the [rational arc clock rate](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget) its flat $2+1$ dimensional spacetime interpretation with light speed one. Set $\nu=\tanh(\eta/2)$. The velocity is $2\nu/(1+\nu^2)=\tanh\eta$, and the clock rate is $q=(1-\nu^2)/(1+\nu^2)=1/\cosh\eta$. Apply active positive boosts along calibrated laboratory axes $x,y$, with rapidities $\alpha,\beta$ in that order. Compare $L=B_y(\beta)B_x(\alpha)$ with the single standard rotation-free boost $C$ from rest to the same final four-velocity. The endpoint here belongs to velocity space.

`ARGUED` Acting on the rest four-velocity $e_0=(1,0,0)$ gives $Le_0=(g,X,Y)=(\cosh\alpha\cosh\beta,\sinh\alpha,\cosh\alpha\sinh\beta)$. During an equal laboratory interval of subsequent inertial motion the clock rate is $1/g=q_1q_2$ for both preparations. Now mark an oriented axis on the initial rest frame and compare its transport. Write $u=(X,Y)^\mathsf T$. The standard boost has off-diagonal blocks $u^\mathsf T,u$ and spatial block $I+uu^\mathsf T/(1+g)$. Removing the common final velocity gives $C^{-1}L$, which fixes $e_0$. Matrix multiplication gives its spatial action as

$$
\frac{1}{1+p^2}
\begin{pmatrix}1-p^2&-2p\\2p&1-p^2\end{pmatrix},
\qquad p=\tanh(\alpha/2)\tanh(\beta/2).
$$

For $\nu_1=1/2,\nu_2=1/3$ the elementary rates are $3/5,4/5$. The final four-velocity is $(25/12,4/3,5/4)$ and the common rate is $12/25$. In the final rest frame the marked axes have inner product $35/37$ and oriented sine $12/37$. Both the endpoint clock rate and frame transport can therefore be tested on the same observation slice. Comparing proper times accumulated during acceleration or specifying a spacetime reunion requires locations and durations for the boosts. The [bilateral rotor gates of §38.18](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner) provide a separate realization of orthogonal transformations. This example uses the Lorentz group.

<a id="clock-reunion-reunion-ordered-velocity-triangle"></a>

**Can order leave a trace when both clocks actually reunite and their entire elapsed proper times are counted?** `MODEL` Set the speed of light to one. Two clocks start from rest at one event in a flat laboratory. The first moves along $x$ at speed $4/5$ for laboratory duration $h>0$, then along $y$ at speed $3/5$ for another $h$, and stops. The second takes the legs in the opposite order. Velocity changes instantaneously at departure, the corner and arrival, with continuous position. Both clocks reunite at event $(2h,4h/5,3h/5)$ and return to rest. The legs contribute proper times $3h/5,4h/5$. Both clocks read $7h/5$.

`ARGUED` Put an initially $x$-pointing mark on each clock and specify its transport at the turns. For consecutive future unit four-velocities $u,v$, use the boost $H(u,v)$ in their plane that sends $u$ to $v$ and fixes their Lorentz-orthogonal complement. With metric $(+,-,-)$ write $S_w z=z-2\langle w,z\rangle w/\langle w,w\rangle$. Since $\langle u+v,u+v\rangle=2(1+\langle u,v\rangle)$, direct substitution gives $H(u,v)=S_{u+v}S_u$ and $H(v,u)=H(u,v)^{-1}$. Keep the mark fixed during each inertial leg. Put $T=(1,0,0),\ U=(5/3,4/3,0),\ V=(5/4,0,3/4)$. Multiplying the three factors along $T\to U\to V\to T$ sends the initial mark $(0,1,0)$ to $(0,35/37,-12/37)$. Reversing the legs traverses the velocity triangle backwards, giving $(0,35/37,12/37)$ in the common final laboratory frame.

At reunion the two unit marks have angle cosine $1081/1369$ and oriented sine $840/1369$ from the first mark to the second. Departure and arrival events, total proper time, final velocity and the marked directions can all be compared. The first three comparisons agree, and the marks still distinguish the concatenation order. The numerical result uses the stipulated instantaneous boosts and frame transport.

<a id="clock-reunion-orthogonal-boost-inverse"></a>

**Can the endpoint clock and a marked axis recover the rates of the two perpendicular boosts?** In the [common-velocity Lorentz model](#clock-reunion-orthogonal-boost-clock-and-frame) let $q_i=1/\cosh\eta_i$ be the elementary rates of the two finite boosts and $q=q_1q_2$ the final rate. The marked axis gives the magnitude $|\Omega|$ of the residual rotation. Put $p=|\tan(\Omega/2)|$. Allow continuous rapidities in this model.

`ARGUED` Set $S=q_1+q_2$. Using $\tanh^2(\eta_i/2)=(1-q_i)/(1+q_i)$ gives

$$
p^2=\frac{1+q-S}{1+q+S},\qquad
S=(1+q)\cos\Omega,\qquad
q_1,q_2=\frac{S\pm\sqrt{S^2-4q}}{2}.
$$

The two final readings thus give the unordered elementary rates. At fixed $0<q<1$, let $q_1$ run through $[q,1]$ and $q_2=q/q_1$. Their sum ranges over $[2\sqrt q,1+q]$, and every $p$ from zero to $(1-\sqrt q)/(1+\sqrt q)$ is attained. The endpoint $p=0$ allows a zero rapidity. The largest rotation occurs only at equal elementary rates. For example $q=12/25,\cos\Omega=35/37$ imply $S=7/5$, giving rates $3/5,4/5$.

The extremal angle also sets a precision limit. At fixed $q$, raise $\cos\Omega$ by a feasible amount $\varepsilon$ above its minimum $2\sqrt q/(1+q)$. The two elementary rates then differ by exactly $\sqrt{4(1+q)\sqrt q\,\varepsilon+(1+q)^2\varepsilon^2}$. Near equal rates a linear change in the measured cosine can correspond to a square-root change in this separation. Assigning the rates to an ordered pair additionally requires directional labels.

<a id="clock-reunion-two-boost-angle-from-reversal"></a>

**If the axes may be oblique, can the observer separate their angle from the two elementary clock rates?** `MODEL` Keep the [standard final frame](#clock-reunion-orthogonal-boost-clock-and-frame). The first boost is along $x$. Use the same two finite positive rapidities $\alpha,\beta$ and the same noncollinear oriented angle $\phi$ in two experiments. Reverse only the second boost in the second experiment. In each run remove the standard boost to its own final four-velocity and measure the oriented marked-axis angle $\Omega_+,\Omega_-$. Also read the forward final clock rate $1/g_+$. Write $\nu_1=\tanh(\alpha/2),\nu_2=\tanh(\beta/2)$ and set $d+ie=\nu_1\nu_2 e^{i\phi}$.

`ARGUED` In the disk representation of the planar Lorentz group, the boost along direction $\theta$ with half-rapidity parameter $\nu$ has diagonal entries $1/\sqrt{1-\nu^2}$, upper right entry $\nu e^{i\theta}/\sqrt{1-\nu^2}$ and its conjugate below. Multiplying the two boosts gives upper left entry $(1+d+ie)/\sqrt{(1-\nu_1^2)(1-\nu_2^2)}$. When a standard boost is multiplied on the right by a rotation, the argument of the upper left entry is the rotation half-angle and its squared magnitude is $(g_++1)/2$. Reversing the second boost changes both $d,e$ to their negatives. Thus $t_\pm=\tan(\Omega_\pm/2)$ satisfy $t_+=e/(1+d),\ t_-=-e/(1-d)$. Inverting gives

$$
d=\frac{t_++t_-}{t_--t_+},\qquad
e=\frac{-2t_+t_-}{t_+-t_-},\qquad
R=\frac{2((1+d)^2+e^2)}{g_++1}.
$$

Here $R=(1-\nu_1^2)(1-\nu_2^2)$ and $P=d^2+e^2=\nu_1^2\nu_2^2$. The numbers $\nu_1^2,\nu_2^2$ are the two roots of $z^2-(1+P-R)z+P$, and $\phi$ is the argument of $d+ie$. The elementary clock rates are recovered up to order. For $\nu_1=1/2,\nu_2=1/3$ and $(\cos\phi,\sin\phi)=(3/5,4/5)$, the three instrument readings are $t_+=4/33,\ t_-=-4/27,\ g_+=161/60$. For collinear axes both rotations vanish and the single forward clock constrains only the magnitude of the combined signed rapidity.
