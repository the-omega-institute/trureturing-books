# CM Common Completion and Gram Consistency {#sec-ou-appb-cm-gram-consistency}

The [comparison-weight appendix](appendix-b-cm-comparison-weights.md#sec-ou-appb-cm-symmetry-box) obtains box bounds from two complete actions. Retain the same symmetric nonnegative matrix $M$ and $b=M\mathbf1,c=Mv$. This page tests common completion, pairwise and three-coordinate Gram conditions, then complex-phase consistency across all four coordinates. Native chord rounding first requires general defect corrections; for these particular actions, retaining the phase losses makes the chord envelope itself sufficient for $F<8081$. All combined arguments are manual (`ARGUED`), without Lean verification.

The established background is the [76,149-line `grh-compact` proof and the Brox and Rubinstein simplifications](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge). Its frozen certified arithmetic scope remains classical RH and Dirichlet GRH. This finite comparison extends that scope to neither general CM nor other higher-degree $L$-functions.

An optimal action vector in the box need not come from one symmetric matrix; a symmetric nonnegative matrix need not be the entrywise modulus of an exact Hermitian fourth power. The following self-contained manual argument (`ARGUED`) exhibits both losses of information. It claims no new native CM supplier or Lean verification.

First retain the common matrix through a finite certificate. On any finite linearly ordered index set, fix $k$ and a nonnegative profile $t$. For upper-triangular variables $x_{ij}=M_{ij}\ge0$, the objective $(Mt)_k$ has coefficients

$$
g_{ii}=\mathbf1_{i=k}t_i,\qquad
g_{ij}=\mathbf1_{i=k}t_j+\mathbf1_{j=k}t_i\quad(i<j).
$$

If real multipliers $\lambda_i,\mu_i$ satisfy

$$
\begin{aligned}
\lambda_i+\mu_i v_i&\ge g_{ii},\\
\lambda_i+\lambda_j+\mu_i v_j+\mu_j v_i&\ge g_{ij}\quad(i<j),
\end{aligned}
$$

then $(Mt)_k\le\sum_i(\lambda_i b_i+\mu_i c_i)$. Substitute $b=M\mathbf1,c=Mv$ on the right: the diagonal coefficient is the first line and the off-diagonal coefficient is the second. Multiply each inequality by $x_{ij}\ge0$ and sum. The multipliers need not be nonnegative. This proves only an upper bound; a feasible edge table with the same objective proves attainment, without assuming LP strong duality.

**Three exact caps for the same actions.** Use indices $0,1,2,3$ and fix

$$
\begin{aligned}
v&=(1,2,3,4),&t&=(0,1,1,0),\\
b&=(356,11282,5378,7292),&c&=(914,31026,15792,20490).
\end{aligned}
$$

The objective is $F=(Mt)_1=M_{11}+M_{12}$. Every common symmetric nonnegative completion has $0\le Mt\le b$, total mass $B=b\cdot t=16660$, and first moment $C=c\cdot t=46818$.

In the box relaxation retaining only $0\le y\le b,\sum y_i=B,\sum v_i y_i=C$, we have $2y_1\le4B-C=19822$. The vector $(0,9911,0,6749)$ satisfies every constraint and attains equality, so the box cap is exactly $9911$.

The common symmetric completion cap is exactly $8481$. Take

$$
\lambda=(0,2,1,0),\qquad\mu=(0,-1/2,-1/4,0).
$$

In edge order $00,01,02,03,11,12,13,22,23,33$, the certificate coefficient slacks are $(0,3/2,3/4,0,0,0,0,1/4,0,0)$ and the dual value is $8481$. The symmetric nonnegative matrix

$$
N=\begin{pmatrix}
170&0&0&186\\
0&5621&2860&2801\\
0&2860&0&2518\\
186&2801&2518&1787
\end{pmatrix}
$$

has $N\mathbf1=b,Nv=c$ and $(Nt)_1=8481$, proving attainment. It also shows why symmetric completion does not guarantee Gram realizability: $N_{22}=0$ but $N_{12}=2860$, violating the pairwise Gram condition $M_{ij}^2\le M_{ii}M_{jj}$.

**The sharp cap with every pairwise Gram condition.** Add all pairwise Gram conditions to the same completion problem. Set $a=M_{01},d=M_{02},z=M_{22}$. The row masses and first moments give the complete parametrization

$$
\begin{aligned}
M_{00}&=170-2a/3-d/3,&M_{03}&=186-a/3-2d/3,\\
M_{11}&=5621-3a/2+3d/4+z/4,&M_{12}&=2860-3d/2-z/2,\\
M_{13}&=2801+a/2+3d/4+z/4,&M_{23}&=2518+d/2-z/2,\\
M_{33}&=1787-a/6-7d/12+z/4.
\end{aligned}
$$

For example, row $2$ gives $2M_{12}+z=5720-3d$, row $1$ gives $2M_{11}+M_{12}=14102-3a$, and row $0$ gives $3M_{03}=558-a-2d$. The remaining entries follow from row masses. The last moment equation follows from $\sum c_i=\sum v_i b_i$; substitution checks all eight equations. Consequently

$$
\begin{aligned}
\Delta&:=8481-F=3a/2+3d/4+z/4\ge0,\\
z&=4\Delta-6a-3d\le4\Delta,\\
M_{23}&=2518-2\Delta+3a+2d\ge2518-2\Delta,\\
M_{33}&=1787+\Delta-5a/3-4d/3\le1787+\Delta.
\end{aligned}
$$

Put $\delta=1585081/4305=1259^2/4305\in(0,1259)$. If $\Delta\ge1259$, then $\Delta\ge\delta$ already. Otherwise $2518-2\Delta>0$, so squaring preserves the inequality, and the $23$ pairwise condition gives

$$
(2518-2\Delta)^2\le M_{23}^2\le zM_{33}
\le4\Delta(1787+\Delta).
$$

Cancelling the quadratic terms yields $6340324\le17220\Delta$, or $\Delta\ge\delta$. Hence

$$
F\le8481-\delta=\frac{34925624}{4305}<8481<9911.
$$

At $a=d=0,z=4\delta$, the cap is attained by

$$
M_*=
\begin{pmatrix}
170&0&0&186\\
0&5621+\delta&2860-2\delta&2801+\delta\\
0&2860-2\delta&4\delta&2518-2\delta\\
186&2801+\delta&2518-2\delta&1787+\delta
\end{pmatrix}.
$$

It is entrywise nonnegative and has the original two actions. In order $01,02,03,12,13,23$, the six slacks $M_{*,ii}M_{*,jj}-M_{*,ij}^2$ are

$$
\left(\frac{876638524}{861},\frac{215571016}{861},
\frac{285668788}{861},\frac{6186369948}{1435},
\frac{587137796}{205},0\right).
$$

Thus $34925624/4305$ is the exact maximum with all pairwise conditions imposed simultaneously, rather than an unattained estimate using one minor.

**Exact Hermitian fourth powers cannot attain equality.** For any Hermitian $Q$, put $A=Q^2$. Then $G=Q^4=A^*A$ is a Gram matrix. Column Cauchy–Schwarz gives $|G_{ij}|^2\le G_{ii}G_{jj}$, with real nonnegative diagonal entries, so the exact entrywise modulus $M=2|Q^4|$ obeys every pairwise condition, including singular cases.

If it attained the cap, then $\Delta=\delta<1259$ and every inequality in the chain would be an equality. Since the rightmost product in $zM_{33}\le4\Delta(1787+\Delta)$ is strictly positive, equality forces $z=4\Delta$, hence $6a+3d=0$. Nonnegativity gives $a=d=0$, so the entire matrix must be $M_*$. Its zero $02$ entry removes every phase-dependent cubic term from the $023$ principal determinant of $G$, while

$$
8\det G_{\{0,2,3\}}=
M_{00}(M_{22}M_{33}-M_{23}^2)-M_{22}M_{03}^2
=-4\delta\,186^2<0.
$$

This contradicts positive semidefiniteness and the nonnegative determinant of a principal Gram submatrix. Every exact Hermitian fourth power with these actions therefore satisfies the strict bound $F<34925624/4305$.

The class is nonempty. For example, the real symmetric matrix and its exact entrywise fourth-power modulus are

$$
Q=\begin{pmatrix}
0&-1&-1&2\\-1&4&4&4\\-1&4&-3&1\\2&4&1&1
\end{pmatrix},\qquad
2|Q^4|=\begin{pmatrix}
92&114&6&144\\114&5932&1896&3340\\
6&1896&1910&1566\\144&3340&1566&2242
\end{pmatrix}.
$$

Direct multiplication gives the stated $b,c$ and $F=7828$. The pairwise argument alone determines neither the exact fourth-power maximum nor an additional numerical gap; three-coordinate conditions give the quantitative improvement below.

**The sharp cap with three-coordinate Gram conditions.** Retain the same symmetric nonnegative completion and both complete actions, now requiring every principal submatrix of order at most three to be positive semidefinite. The following self-contained manual argument (`ARGUED`) gives

$$
F\le C_3:=\frac{17183599048}{2123535},\qquad
\frac{34925624}{4305}-C_3=\frac{2538547456}{121890909}>0.
$$

The cap is attained in the three-coordinate relaxation; every exact $M=2|Q^4|$ with Hermitian $Q$ and these actions satisfies a strict inequality. This still does not identify the optimum in the full Gram class.

Keep $a=M_{01},d=M_{02},\Delta=8481-F$, substituting $z=4\Delta-6a-3d$ in the preceding parametrization. Nonnegativity gives $a,d,\Delta\ge0$, while $M_{00}\ge0$ gives $2a+d\le510$, hence $a+d\le510$. Put $S=M_{22}M_{33}-M_{23}^2$. Direct expansion gives

$$
S=17220\Delta-6340324-(25830+2\Delta/3)a
 -(15433+\Delta/3)d+a(a+d).
$$

The comparison remainder is

$$
17220\Delta-6340324-15433(a+d)-S
=a(10397+2\Delta/3-a-d)+\Delta d/3\ge0,
$$

since the bracket is at least $9887$. Thus $S\ge0$ implies $\Delta\ge\delta>368$. If $\Delta\ge400$, then already $\Delta\ge g:=826101287/2123535<400$; otherwise

$$
15433(a+d)\le17220\Delta-6340324<547676<36\cdot15433,
$$

so $a+d<36$. These bounds follow for every possible counterexample; they do not restrict the original feasible class.

The decisive $123$ principal determinant is

$$
\begin{aligned}
T:=\det M_{\{1,2,3\}}={}&25482420\Delta-9913215444+80166a(a+d)\\
&-(53444\Delta+60445192/3)a-(26722\Delta+60787550/3)d.
\end{aligned}
$$

When $\Delta<400$, the second exact remainder is

$$
\begin{aligned}
&25482420\Delta-9913215444-\frac{110789440}{3}a-\frac{90288638}{3}d-T\\
&\quad=a[80166(36-a-d)+53444(\Delta-368)]+26722(\Delta-368)d\ge0.
\end{aligned}
$$

Consequently $0\le T\le25482420\Delta-9913215444-(110789440/3)a-(90288638/3)d$, giving $\Delta\ge g$, or $F\le C_3$. Both debit coefficients are strictly positive, so equality forces $a=d=0$. Equality is impossible in the case $\Delta\ge400$.

**Attainment in the relaxation.** At $a=d=0,\Delta=g$, the complete parametrization gives

$$
M_\triangle=\begin{pmatrix}
170&0&0&186\\
0&5621+g&2860-2g&2801+g\\
0&2860-2g&4g&2518-2g\\
186&2801+g&2518-2g&1787+g
\end{pmatrix}.
$$

It is entrywise nonnegative, has both original actions and attains $F=C_3$. Its four diagonal entries $170,5621+g,4g,1787+g$ are strictly positive. In order $01,02,03,12,13,23$, all order-two principal determinants are

$$
\left(\frac{433924711748}{424707},\frac{112349775032}{424707},
\frac{142416019916}{424707},\frac{3551664391396}{707845},
\frac{2053953318244}{707845},\frac{50770949120}{141569}\right)>0.
$$

In order $012,013,023,123$, the four order-three principal determinants are

$$
\left(\frac{120756589307464}{141569},\frac{201995011869776}{707845},
\frac{5048906585264}{707845},0\right).
$$

Every principal submatrix of order at most three has all principal minors nonnegative, hence is positive semidefinite, proving sharpness in this relaxation. However, the full determinant is $-122873381284736016/707845<0$, so full Gram realizability does not follow.

**Strictness with complex phases retained.** For Hermitian $Q$, put $H=2Q^4=2(Q^2)^*Q^2$. Then $H$ is a Hermitian positive semidefinite Gram matrix and $M=|H|$. Diagonal entries and order-two principal minors are unchanged. For three distinct indices, the determinant formula is

$$
\begin{aligned}
\det H_{\{i,j,k\}}={}&H_{ii}H_{jj}H_{kk}-H_{ii}|H_{jk}|^2
-H_{jj}|H_{ik}|^2-H_{kk}|H_{ij}|^2\\
&+2\operatorname{Re}(H_{ij}H_{jk}H_{ki})
\le\det M_{\{i,j,k\}}.
\end{aligned}
$$

The last step uses only $\operatorname{Re}u\le|u|$. Thus $M$ satisfies every condition of the three-coordinate relaxation; entrywise absolute value is not asserted to preserve positive semidefiniteness in dimension four.

If $F=C_3$, the equality conditions give $M=M_\triangle$, so $H_{01}=H_{02}=0$, $|H_{03}|=186$, and $0\le\det H_{\{1,2,3\}}\le\det M_{\triangle,\{1,2,3\}}=0$. The order-two principal minor is $\det H_{\{1,2\}}=3551664391396/707845>0$. Expanding along row and column $0$ gives the phase-independent contradiction

$$
\det H=H_{00}\det H_{\{1,2,3\}}-|H_{03}|^2\det H_{\{1,2\}}
=-\frac{122873381284736016}{707845}<0.
$$

Every exact Hermitian fourth power therefore satisfies $F<C_3$; the preceding $F=7828$ example still proves nonemptiness. This does not determine its optimum or turn the attaining three-coordinate relaxation matrix into an exact fourth power. All added arguments are manual, without Lean verification.

## A phase-faithful four-coordinate reserve {#sec-ou-appb-cm-four-coordinate-reserve}

Strict nonattainment of the three-coordinate cap can be made quantitative. Let $H$ be a $4\times4$ complex Hermitian positive semidefinite matrix, put $M_{ij}=|H_{ij}|$, and assume that $M$ has the two complete actions above. The following complete manual proof (`ARGUED`) gives

$$
F<8081=C_3-\frac{23312713}{2123535},\qquad
\frac{23312713}{2123535}>10.
$$

In particular, this applies to $H=2Q^4$ for Hermitian $Q$. It is a sufficient upper bound, with no optimality claim; the preceding exact fourth-power example with $F=7828$ still proves nonemptiness. The two actions belong to the displayed four-site example, rather than a new native CM block supplier.

**The fourth coordinate must fit the other three.** Write

$$
M=\begin{pmatrix}h_0&a&d&h\\a&h_1&u&w\\d&u&h_2&z\\h&w&z&h_3\end{pmatrix},
\qquad T=\det M_{\{1,2,3\}},\quad S_{12}=h_1h_2-u^2.
$$

All entries are nonnegative. Put $B=H_{\{1,2,3\}}$ and $r=(H_{01},H_{02},H_{03})$. The bordered determinant identity $\det H=h_0\det B-r\operatorname{adj}(B)r^*$ uses no inverse and includes singular cases. The three diagonal entries of the adjugate are nonnegative pairwise principal minors of $H$. Discard the first two terms $-a^2\det H_{\{2,3\}}$ and $-d^2\det H_{\{1,3\}}$, retaining $-h^2S_{12}$. The three off-diagonal adjugate entries have moduli at most $wz+uh_3,uz+wh_2,uw+h_1z$, respectively. Bound their paired real terms by the triangle inequality, then use the preceding triple comparison $\det B\le T$ and $h_0\ge0$ to obtain

$$
\begin{aligned}
0\le\det H\le W(M):={}&h_0T-h^2S_{12}
 +2ad(wz+uh_3)\\
&+2ah(uz+wh_2)+2dh(uw+h_1z).
\end{aligned}
$$

This retains complex phases without assuming that $M$ is positive semidefinite. For example, the Gram matrix of the four real rows $(1,0),(1,1),(0,1),(-1,1)$ is positive semidefinite and singular, but its entrywise modulus has determinant $-4$.

**Locate every hypothetical counterexample.** Suppose $F\ge8081$, or $\Delta=8481-F\le400$. Keep the complete action parametrization above and put $s=a+d$. Nonnegativity gives $\Delta\ge0$ and $s\le510$. Pairwise and triple principal minors are nonnegative because they respectively equal or dominate the corresponding minors of $H$. The two exact remainder identities above first give

$$
\Delta\ge\frac{6340324}{17220}>368,\qquad
15433s\le547676<36\cdot15433.
$$

Thus $s<36$, making every term of the triple remainder nonnegative. With $k=25482420,q=9913215444$, it further gives

$$
\begin{aligned}
0\le T&\le k\Delta-q-\frac{110789440}{3}a-\frac{90288638}{3}d,\\
\Delta&\ge q/k=g>389,\qquad
\frac{90288638}{3}s\le k\cdot400-q=279752556<10\cdot\frac{90288638}{3}.
\end{aligned}
$$

Every hypothetical counterexample therefore has $s<10$ and $389<\Delta\le400$. These are consequences, with no restriction added to the original feasible class.

**An integer contradiction.** On this range the complete parametrization gives the following deliberately loose nonnegative bounds:

$$
\begin{gathered}
h_0\le170,\quad179<h\le186,\quad5980\le h_1\le6021,\\
1496\le h_2\le1600,\quad h_3\le2187,\quad
u\le2112,\quad w\le3201,\quad z\le1770,\\
T\le279752556,\qquad
S_{12}\ge5980\cdot1496-2112^2=4485536.
\end{gathered}
$$

Also $ad\le25$ follows from $(a-d)^2\ge0$ and $a+d\le10$. The three cross coefficients satisfy

$$
wz+uh_3\le10284714,\qquad
uz+wh_2\le8859840,\qquad
uw+h_1z\le17417682.
$$

Use the larger of the last two coefficients, applying $a+d\le10$ once, to obtain

$$
\begin{aligned}
W(M)\le{}&170\cdot279752556-179^2\cdot4485536\\
&+50\cdot10284714+3720\cdot17417682
=-30855111716<0.
\end{aligned}
$$

This contradicts $0\le\det H\le W(M)$, proving $\Delta>400$ and $F<8081$. No nonsingularity, real-phase assumption or four-dimensional positivity of the entrywise modulus is used. This proof has no Lean verification. Native chord majorants still need the separate error analysis below; entrywise domination alone does not justify this cap.

## Source-faithful Gram bounds after native chord rounding

The native integer supplier is more structured than an arbitrary entrywise majorant. For a finite Gaussian-integer row matrix $R$, put $Z=RR^*$, $x_{ij}=\max(|\Re Z_{ij}|,|\Im Z_{ij}|)$, $y_{ij}=\min(|\Re Z_{ij}|,|\Im Z_{ij}|)$, and $U_{ij}=\chi(x_{ij},y_{ij})$, where
\[
\chi(x,y)=\begin{cases}2x+\lceil2y/5\rceil&12y\le5x,\\
\lceil(7x+4y)/4\rceil&4y\le3x,\\
\lceil(53x+46y)/35\rceil&\text{otherwise.}\end{cases}
\]
Write $G=2Z$, $C_{ij}=|G_{ij}|$, and $\eta_{ij}=U_{ij}^{2}-C_{ij}^{2}$. The three branch identities for the uncapped chord imply $U_{ij}\ge C_{ij}$, while the diagonal is exact: $\eta_{ii}=0$ and $U_{ii}=C_{ii}$.

Consequently the actual rounded supplier satisfies the deformed pair and triple Gram inequalities
\[
U_{ij}^{2}\le U_{ii}U_{jj}+\eta_{ij},
\qquad
\det U_{\{i,j,k\}}+U_{ii}\eta_{jk}+U_{jj}\eta_{ik}+U_{kk}\eta_{ij}\ge0.
\]
For the second formula, $\det G_{\{i,j,k\}}\ge0$ and $\Re(G_{ij}G_{jk}G_{ki})\le C_{ij}C_{jk}C_{ik}$ first give $\det C_{\{i,j,k\}}\ge0$; subtracting the two determinant expansions gives the displayed correction. No division, nonsingularity or real-phase assumption is used. These are necessary source-faithful inequalities, not a positive-semidefinite claim for $U$.

The angular distortion cannot be replaced by a one-unit ceiling error. Uniformly,
\[
\max(0,U_{ij}-34/35)^2\le(26/25)\,U_{ii}U_{jj},
\quad
0\le\eta_{ij}\le U_{ij}^{2}-{25\over26}\max(0,U_{ij}-34/35)^2.
\]
The factor $26/25$ is sharp: for $A=\bigl(\begin{smallmatrix}1&5-i\\5+i&26\end{smallmatrix}\bigr)$, $A^2=27A$, and $R=sA$ gives $U_{01}^{2}/(U_{00}U_{11})=26/25$ for every positive $5\mid s$.

A triple test can fail even when all undeformed pair tests pass. The Gaussian-integer Hermitian input
\[
R=\begin{pmatrix}-5&1+5i&3+4i\\1-5i&0&-6+2i\\3-4i&-6-2i&-4\end{pmatrix}
\]
produces $U=\bigl(\begin{smallmatrix}152&116&155\\116&132&102\\155&102&162\end{smallmatrix}\bigr)$, with pair slacks $6608,599,10980$, but $\det U=-14292$. Its defects are $\eta_{01},\eta_{02},\eta_{12}=456,245,124$, and the corrected determinant is $110768>0$.

For the retained four-site actions, if the $23$ minor is at least $-\sigma$ with $0\le\sigma\le3364$, and the $123$ determinant is at least $-\tau$, then the same remainder calculation yields
\[
F\le {17183599048\over2123535}+{\tau\over25482420}.
\]
A rounded source may use $\sigma=\eta_{23}$ and $\tau=U_{11}\eta_{23}+U_{22}\eta_{13}+U_{33}\eta_{12}$ when the stated defect bound holds. This publishes an error-stability bridge only; it establishes no native carrier improvement, Lean theorem or new GRH frontier.

## A signed-network test for the same entrywise modulus {#sec-ou-appb-cm-phase-network}

The [phase-network and global-cycle topic](appendix-b-cm-phase-cycles.md#sec-ou-appb-cm-phase-network) retains the complete network proof, correlated source box and native first-square certificate, then tests the boundary of a local-to-global inference. Four-coordinate determinant comparisons require one common source; passing every proper principal block still leaves longer cycle phases unchecked. This page continues with four-coordinate defects after native chord rounding.

## Four-coordinate rounding corrections and an explicit reserve {#sec-ou-appb-cm-four-coordinate-defects}

The pair and triple corrections have not yet joined the fourth coordinate to the same Gram source. The following manual derivation (`ARGUED`) supplies that step and a defect budget preserving $F<8081$. Let $H$ be a four-dimensional complex Hermitian positive semidefinite matrix, $C_{ij}=|H_{ij}|$, and $U$ a symmetric nonnegative matrix satisfying $U_{ii}=H_{ii}$ and $U_{ij}\ge C_{ij}$. Define $\eta_{ij}=U_{ij}^2-C_{ij}^2\ge0$. Keep the preceding coordinate arrangement, now reading $h_0,a,d,h,h_1,u,w,h_2,z,h_3$ as entries of $U$, and put

$$
\begin{aligned}
T&=\det U_{\{1,2,3\}},& S_{12}&=h_1h_2-u^2,\\
\tau&=h_1\eta_{23}+h_2\eta_{13}+h_3\eta_{12},\\
P(U)&=2ad(wz+uh_3)+2ah(uz+wh_2)+2dh(uw+h_1z),\\
W(U)&=h_0T-h^2S_{12}+P(U).
\end{aligned}
$$

The rounded version of the bordered determinant estimate is

$$
\begin{aligned}
0\le\det H
&\le W(U)+h_0\tau+\eta_{03}S_{12}
 -(h^2-\eta_{03})\eta_{12}\\
&\le W(U)+h_0\tau+\eta_{03}S_{12}.
\end{aligned}
$$

No nonnegativity of $S_{12}$ is required here. First apply the preceding bordered identity to the exact moduli, giving $\det H\le h_0\det C_{\{1,2,3\}}-C_{03}^2(h_1h_2-C_{12}^2)+P(C)$. Triple determinant expansion and entrywise domination give

$$
\begin{aligned}
T+\tau-\det C_{\{1,2,3\}}
 &=2(uwz-C_{12}C_{13}C_{23})\ge0,\\
h_1h_2-C_{12}^2&=S_{12}+\eta_{12},\\
C_{03}^2&=h^2-\eta_{03}\ge0,\qquad P(C)\le P(U).
\end{aligned}
$$

Substitution proves the first upper bound; dropping the nonpositive term $-C_{03}^2\eta_{12}$ proves the second. There is no division, so singular sources, zero rows and vanishing diagonals are included. With only nonnegative upper estimates $\bar\tau\ge\tau$ and $e_{03}\ge\eta_{03}$, the safe form is

$$
0\le W(U)+h_0\bar\tau+e_{03}\max(0,S_{12}).
$$

Take the positive part first: when $S_{12}<0$, replacing the defect by a larger number in $\eta_{03}S_{12}$ reverses the required comparison. Multiplying $H,U$ by $\lambda\ge0$ multiplies $\eta$ and $\tau$ by $\lambda^2,\lambda^3$, respectively, and the entire four-coordinate estimate by $\lambda^4$, as required by normalization.

**Actual chord inputs need both corrections.** The [fixed-version integer supplier's final loop](https://github.com/the-omega-institute/trureturing-experiments/blob/7168d7998da80bbfa371b1363a9a5848c68d6084/experiments/cm-eleven-sector/p1185-1200/r296-fourth-power.cpp#L100) uses the preceding three-branch chord. Put $H=2RR^*$ and $U_{ij}=\chi(x_{ij},y_{ij})$. For the Hermitian input

$$
R=\begin{pmatrix}
1&0&0&5-i\\0&1&0&0\\0&0&1&0\\5+i&0&0&26
\end{pmatrix},
$$

the diagonal of $U$ is $(54,2,2,1404)$ and its only nonzero off-diagonal entry is $U_{03}=281$. Direct multiplication gives $\eta_{03}=3145$, $\tau=0$, $S_{12}=4$, $\det H=0$ and $W(U)=-12580$, with $W(U)+\eta_{03}S_{12}=0$. Even for this actual supplier the cross-edge correction cannot be deleted; its coefficient $1$ is necessary in the displayed estimate.

Conversely, orthogonally embed the preceding three-coordinate example by taking

$$
R=\begin{pmatrix}
1&0&0&0\\0&-5&1+5i&3+4i\\
0&1-5i&0&-6+2i\\0&3-4i&-6-2i&-4
\end{pmatrix}.
$$

Now $\eta_{03}=0$, $W(U)=-28584$ and $\tau=125060$, but $W(U)+h_0\tau=221536\ge\det H=4096$. Deleting the triple correction also fails. These are small algorithmic counterexamples, not native CM carriers.

**Preserving the $8081$ cap for the same actions.** Require additionally $U\mathbf1=b$ and $Uv=c$, with the preceding complete four-site data $b,c,v,t$ and $F=(Ut)_1$. One sufficient defect budget, without an optimality claim, is

$$
\tau\le16000000,\qquad\eta_{03}\le2000.
$$

It implies $F<8081$, as the following complete proof shows. Put $\Delta=8481-F$, $a=U_{01}$ and $d=U_{02}$. The complete action parametrization remains

$$
\begin{aligned}
h_0&=170-2a/3-d/3,&h&=186-a/3-2d/3,\\
h_1&=5621+\Delta-3a,&u&=2860-2\Delta+3a,\\
w&=2801+\Delta-a,&h_2&=4\Delta-6a-3d,\\
z&=2518-2\Delta+3a+2d,&h_3&=1787+\Delta-5a/3-4d/3.
\end{aligned}
$$

Nonnegativity gives $\Delta\ge0$ and $2a+d\le510$, hence $a\le255$, $a+d\le510$ and $h_1\ge4856$. Since $\tau\ge h_1\eta_{23}$, we have $\eta_{23}\le16000000/4856<3364$. The deformed pair bound gives $S_{23}:=h_2h_3-z^2\ge-3364$. Retain the same exact remainder:

$$
17220\Delta-6340324-15433(a+d)-S_{23}
=a(10397+2\Delta/3-a-d)+\Delta d/3\ge0.
$$

Consequently $\Delta\ge368$. Suppose for contradiction $F\ge8081$, or $\Delta\le400$. Then

$$
15433(a+d)\le547676+3364<36\cdot15433.
$$

Write $k=25482420$, $q=9913215444$, $c_a=110789440/3$ and $c_d=90288638/3$. The exact triple remainder and deformed principal minor give

$$
\begin{aligned}
k\Delta-q-c_aa-c_dd-T
 &=a[80166(36-a-d)+53444(\Delta-368)]\\
 &\quad+26722(\Delta-368)d\ge0,\\
T&\ge-\tau,\qquad
\Delta\ge(q-\tau)/k>388,\\
c_d(a+d)&\le279752556+\tau\le295752556<10c_d.
\end{aligned}
$$

Every hypothetical counterexample therefore has $a+d<10$ and $388<\Delta\le400$. Throughout that region all entries are nonnegative and

$$
\begin{gathered}
h_0\le170,\quad179<h\le186,\quad5979\le h_1\le6021,\\
1492\le h_2\le1600,\quad h_3\le2187,\quad
2060\le u\le2114,\quad w\le3201,\quad z\le1772,\\
T\le279752556,\quad4451672\le S_{12}\le5390000,\quad ad\le25.
\end{gathered}
$$

In particular, $S_{12}>0$ here. The three cross coefficients are bounded by $10295490,8867608,17436126$, respectively. Use the larger of the last two coefficients together, applying $a+d\le10$ only once, to obtain

$$
\begin{aligned}
W(U)&\le170\cdot279752556-179^2\cdot4451672\\
 &\quad+50\cdot10295490+3720\cdot17436126=-29700924812,\\
W(U)+h_0\tau+\eta_{03}S_{12}
 &\le-29700924812+170\cdot16000000+2000\cdot5390000\\
 &=-16200924812<0.
\end{aligned}
$$

This contradicts the four-coordinate correction inequality, proving $\Delta>400$ and $F<8081$.

**Native normalization and actual defects.** For the normalized supplier $U=\chi/A^2$, $C=2|RR^*|/A^2$ with $A\ge1$, put $\varrho=34/(35A^2)\le34/35$. The preceding source-faithful envelope gives

$$
\eta_{03}\le E_{\varrho}(U_{03}),\qquad
E_{\varrho}(x)=x^2-\frac{25}{26}\max(0,x-\varrho)^2.
$$

This function is nondecreasing separately in $x,\varrho\ge0$: for $x\ge\varrho$ it equals $(x^2+50\varrho x-25\varrho^2)/26$; the other branch is $x^2$, with matching values at the junction. The complete actions give $0\le U_{03}\le186$, hence

$$
\eta_{03}\le E_{34/35}(186)=\frac{1068364}{637}<2000.
$$

For this source and these actions the cross-edge condition is automatic; using this general sufficient test still requires a separate certificate of the weighted triple budget $\tau\le16000000$. Below, the same source's chord envelope and complete actions will prove $F<8081$ directly, without that extra budget. Normalization divides unscaled $\eta,\tau$ by $A^4,A^6$, respectively. It does not turn persistent angular distortion into a one-unit ceiling error.

The condition is nonempty, but coarse envelopes cannot replace actual defects. Take the preceding exact Hermitian witness $Q$ and supply $R=Q^2$ to the actual supplier. It has exactly these complete actions, $F=7828$ and zero defect on every edge. Replacing each of the three actual defects in $\tau$ by $E_{34/35}(U_{ij})$ instead gives

$$
\tau_{\rm envelope}=\frac{1099595323776}{637}>16000000,
\qquad\tau_{\rm actual}=0.
$$

Failure of that coarse upper estimate therefore does not imply failure of the actual budget. The general defect test remains applicable to other actions; these fixed actions allow the stronger argument below. This four-site example supplies no new native-block improvement.

## How complete actions make the chord envelope sufficient {#sec-ou-appb-cm-action-chord-envelope}

A coarse defect budget enlarges each loss separately and can hide constraints on the complete matrix. Here we retain the positive cubic term of the three-coordinate determinant, then compare four-coordinate phase energies. The following self-contained manual derivation (`ARGUED`) proves: if $H$ is a $4\times4$ complex Hermitian positive semidefinite matrix, $U$ is symmetric and entrywise nonnegative, and the preceding complete actions $U\mathbf1=b,Uv=c$ hold together with

$$
U_{ii}=H_{ii},\qquad C_{ij}:=|H_{ij}|\le U_{ij},\qquad
C_{ij}\ge\alpha(U_{ij}-1),\quad\alpha=49/50\quad(i\ne j),
$$

then $F=U_{11}+U_{12}<8081$. Only the lower bounds on edges $03,12,13,23$ are needed. Integrality, nonsingularity and an extra $\tau$ budget are unnecessary; no optimality is claimed.

This covers the preceding normalized native chord source $H=2RR^*/A^2$, $U=\chi/A^2$, $A\ge1$, because its envelope gives

$$
C_{ij}\ge\sqrt{25/26}\max(0,U_{ij}-\varrho),\qquad
\varrho=34/(35A^2)<1,\qquad (49/50)^2<25/26.
$$

When $U_{ij}<1$ the required lower bound holds automatically; otherwise the two constant comparisons imply it. The preceding $R=Q^2$, $F=7828$ witness still proves nonemptiness.

**Localize with one deformed pair minor.** Suppose $F\ge8081$ and put $x=F-8081=400-\Delta\ge0$. Substitute $\Delta=400-x$ in the preceding complete-action parametrization to obtain

$$
\begin{aligned}
h_0&=170-2a/3-d/3,&h&=186-a/3-2d/3,\\
h_1&=6021-x-3a,&h_2&=1600-4x-6a-3d,\\
h_3&=2187-x-5a/3-4d/3,\\
u&=2060+2x+3a,&w&=3201-x-a,\\
z&=1718+2x+3a+2d.
\end{aligned}
$$

Nonnegativity and $\Delta=3a/2+3d/4+h_2/4$ give $x\le400$; $h_0\ge0$ gives $a\le255,d\le510$. Write $\ell_u=\alpha(u-1),\ell_w=\alpha(w-1),\ell_z=\alpha(z-1),\ell_h=\alpha(h-1)$. The actual $23$ minor is nonnegative and $z\ge1718$, so

$$
0\le h_2h_3-C_{23}^2\le R:=h_2h_3-\alpha^2(z-1)^2
\le R_0-16000x-24000a-14900d,\qquad R_0=\frac{1669638311}{2500}.
$$

The final step has the exact nonnegative remainder

$$
\begin{aligned}
&R_0-16000x-24000a-14900d-R\\
={}&a\left(\frac{96310153}{3750}-24000-\frac{3391a}{2500}-\frac{922d}{625}-\frac{2141x}{1875}\right)\\
&+d\left(\frac{28669426}{1875}-14900-\frac{99d}{625}-\frac{1219x}{1875}\right)\\
&+x\left(\frac{10590017}{625}-16000-\frac{99x}{625}\right).
\end{aligned}
$$

All three brackets are strictly positive on the original box. Thus $16000x+24000a+14900d\le R_0$, in particular $x<42,a<28,d<45$. Comparing each linear expression's coefficients with the three budget weights also gives

$$
\begin{gathered}
h_1>5937,\quad h_2>1433,\quad w>3159,\quad u<2144,\quad z<1808,\\
z\ge1718,\quad w\le3201,\quad h_3\le2187,\quad h_0>136,\quad h>146.
\end{gathered}
$$

For example, $4x+6a+3d\le R_0/4000$ gives $h_2>1433$; the last two bounds follow directly from $a<28,d<45$. Consequently

$$
\begin{aligned}
h_2\ell_w-uz&\ge13963843/25>0,\\
h_1\ell_z-uw&\ge156350421/50>0,\\
\ell_w\ell_z-h_3u&\ge648294343/1250>0.
\end{aligned}
$$

**Retain the triple's positive cubic term.** For fixed diagonal, set

$$
T(c_u,c_w,c_z)=h_1h_2h_3-h_1c_z^2-h_2c_w^2-h_3c_u^2+2c_uc_wc_z.
$$

The three-coordinate phase comparison gives $0\le\det H_{123}\le\det C_{123}$. The three positive margins show that throughout the chord box $[\ell_u,u]\times[\ell_w,w]\times[\ell_z,z]$, $T$ increases with $c_u$ and decreases with $c_w,c_z$. Therefore

$$
0\le\det C_{123}\le\widehat T:=T(u,\ell_w,\ell_z)
\le T_0-27000000x-36000000a-30000000d,\qquad
T_0=\frac{1864289398531}{2500}.
$$

The last polynomial bound is directly checkable: every cubic coefficient of $\widehat T$ is negative, and its six positive quadratic terms satisfy

$$
\begin{aligned}
\frac{839619}{625}x^2&\le\frac{839619}{625}\,42x,&
\frac{35115521}{625}ax&\le\frac{35115521}{625}\,42a,\\
\frac{3553043}{125}dx&\le\frac{3553043}{125}\,42d,&
\frac{40635231}{500}a^2&\le\frac{40635231}{500}\,28a,\\
\frac{51099528}{625}ad&\le\frac{51099528}{625}\,45a,&
\frac{596079}{625}d^2&\le\frac{596079}{625}\,45d
\end{aligned}
$$

After paying these bounds, the remaining linear decrease coefficients still exceed $27000000,36000000,30000000$, respectively. Every possible counterexample therefore lies in the closed simplex

$$
\mathcal S=\{x,a,d\ge0:\ 27000000x+36000000a+30000000d\le T_0\}.
$$

**A sufficient phase-loss comparison.** A diagonal unitary change makes the three row-$0$ edges of $H$ nonnegative real numbers; phases on zero edges may be chosen arbitrarily without affecting the matrix. Write their magnitudes as $a_c,d_c,h_c$, the remaining three edges as $u_ce^{i\theta},w_ce^{i\phi},z_ce^{i\psi}$, and put $\delta=\theta+\psi-\phi$, $L(t)=1-\cos t\ge0$. Define nonnegative weights

$$
\begin{aligned}
\mathcal A&=h_3a_cd_cu_c,&\mathcal B&=h_2a_ch_cw_c,\\
\mathcal C&=h_1d_ch_cz_c,&\mathcal D&=h_0u_cw_cz_c,\\
P&=a_cd_cw_cz_c,&Q&=a_ch_cu_cz_c,&J&=d_ch_cu_cw_c.
\end{aligned}
$$

Expanding the determinant over permutations gives the exact identity

$$
\begin{aligned}
\det H-\det C={}&-2[\mathcal A L(\theta)+\mathcal B L(\phi)+\mathcal C L(\psi)+\mathcal D L(\delta)]\\
&+2[P L(\phi-\psi)+Q L(\theta+\psi)+J L(\phi-\theta)].
\end{aligned}
$$

Ordinary and weighted triangle inequalities on the unit circle give

$$
\begin{aligned}
L(\phi-\psi)&\le\tfrac34[L(\theta)+L(\delta)]+\tfrac54[L(\phi)+L(\psi)],\\
L(\theta+\psi)&\le63L(\delta)+\tfrac{63}{62}L(\phi),\\
L(\phi-\theta)&\le63L(\delta)+\tfrac{63}{62}L(\psi).
\end{aligned}
$$

For the first, mix $L(\phi-\psi)\le2[L(\theta)+L(\delta)]$ and $L(\phi-\psi)\le2[L(\phi)+L(\psi)]$ with weights $3/8,5/8$. For the last two, use $\theta+\psi=\delta+\phi$, $\phi-\theta=\psi-\delta$ and apply to the corresponding unit-circle differences

$$
63|p|^2+\frac{63}{62}|r|^2-|p+r|^2=\frac{|62p-r|^2}{62}\ge0.
$$

It follows that the sufficient conditions

$$
\mathcal A\ge\tfrac34P,\quad
\mathcal B\ge\tfrac54P+\tfrac{63}{62}Q,\quad
\mathcal C\ge\tfrac54P+\tfrac{63}{62}J,\quad
\mathcal D\ge\tfrac34P+63(Q+J),
$$

imply $\det H\le\det C$. This does not assert that entrywise modulus preserves positive semidefiniteness.

**A finite rational certificate for these actions.** On $\mathcal S$, define

$$
\begin{aligned}
P_A&=h_3\ell_u-\tfrac34wz,\\
P_B&=\ell_h(h_2\ell_w-\tfrac{63}{62}uz)-\tfrac54dwz,\\
P_C&=\ell_h(h_1\ell_z-\tfrac{63}{62}uw)-\tfrac54awz,\\
P_D&=h_0\ell_u\ell_w\ell_z-63(ahuz+dhuw)-\tfrac34adwz,\\
K_B&=wh_2-\ell_u\ell_z,\qquad K_C=h_1z-\ell_u\ell_w,\\
W_*&=h_0\widehat T-\ell_h^2(h_1h_2-u^2)+2ahK_B+2dhK_C.
\end{aligned}
$$

The following table gives exact rational lower bounds on the entire closed simplex, rather than tests at sample points.

| Polynomial | Degree | Homogeneous coefficients | Lower bound |
| --- | ---: | ---: | ---: |
| $P_A$ | 2 | 10 | $100000$ |
| $P_B$ | 3 | 20 | $3000000$ |
| $P_C$ | 3 | 20 | $400000000$ |
| $P_D$ | 4 | 35 | $20000000000$ |
| $-W_*$ | 4 | 35 | $50000000000$ |
| $K_B$ | 2 | 10 | $1000000$ |
| $K_C$ | 2 | 10 | $4000000$ |

Every row can be recomputed by the same finite rule. Put $s_1=T_0/27000000,s_2=T_0/36000000,s_3=T_0/30000000$, take $b_i\ge0$, $\sum_{i=0}^3b_i=1$, and set $(x,a,d)=(s_1b_1,s_2b_2,s_3b_3)$. For a polynomial $p$ of degree $n$, replace each monomial $c x^i a^j d^k$ by

$$
c s_1^i s_2^j s_3^k b_1^i b_2^j b_3^k
(b_0+b_1+b_2+b_3)^{n-i-j-k},
$$

then expand as $\sum_{|\beta|=n}c_\beta b^\beta$. For the listed lower bound $m$, all $140$ rational coefficients satisfy

$$
c_\beta\ge m\frac{n!}{\beta_0!\beta_1!\beta_2!\beta_3!}.
$$

These are finite exact arithmetic comparisons specified by the explicit low-degree polynomials and substitution rule above. The multinomial theorem gives $p\ge m(\sum b_i)^n=m$. For example, the minimum normalized coefficient of $-W_*$ is exactly $12598987499973/250>50000000000$. This certificate supplies rational arithmetic support for the manual argument, without Lean-kernel verification.

To see how the actual matrix consumes these positivities, multiply $P_A\ge0$ by $a_cd_c$ to obtain the first phase condition. Factoring $a_c$ out of the second condition's difference leaves $h_c(h_2w_c-\tfrac{63}{62}u_cz_c)-\tfrac54d_cw_cz_c$. Since $P_B>0$ and $\ell_h>0$, the factor to be substituted is positive first; applying the chord bounds then gives a lower bound of $P_B$. The third condition follows from $P_C$ in the same way. The fourth follows directly from the product bounds in $P_D$. No division by $a_c,d_c$ occurs, so zero edges are included. Thus $\det H\le\det C$ throughout $\mathcal S$.

Finally apply the preceding bordered determinant identity to the real matrix $C$. The two terms $-a_c^2\det C_{23}$, $-d_c^2\det C_{13}$ are nonpositive; so is $-2a_cd_c(w_cz_c-u_ch_3)$ by the positive margin above. Also $h_1h_2-u^2\ge5937\cdot1433-2144^2>0$, giving

$$
\det C\le h_0\widehat T-\ell_h^2(h_1h_2-u^2)
 +2ahK_B+2dhK_C=W_*.
$$

Here $K_B,K_C>0$ make it safe to replace the remaining products by $ah,dh$. Combining the bounds yields

$$
0\le\det H\le\det C\le W_*\le-50000000000<0,
$$

a contradiction, proving $F<8081$. The phase comparison holds only in the region located by these complete actions and this chord envelope; the earlier counterexample with entrywise-modulus determinant $-4$ remains valid. The general defect corrections remain valid too, but these actions require no extra certificate of $\tau\le16000000$.

Finally, **entrywise majorants do not inherit Gram conditions**. The matrix $N$ above is a valid symmetric nonnegative majorant of the zero Hermitian matrix's fourth power, yet violates a pairwise condition. The native integer supplier retains a majorant; usable Gram constraints need a separate rounding-error argument before applying the exact-modulus result. Common symmetric completion certificates remain applicable to the same majorant's actual complete actions, but a norm conclusion still requires the original decomposition, Gamma tails, sign and integer guards, weighted form domain and one complete crossing debit. This advances neither the continuous $17/2$ target nor general Dedekind, Hecke or Artin GRH, zero simplicity, or an independent complete human proof.
