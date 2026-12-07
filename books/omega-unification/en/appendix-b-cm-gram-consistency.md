# CM Common Completion and Gram Consistency {#sec-ou-appb-cm-gram-consistency}

The [comparison-weight appendix](appendix-b-cm-comparison-weights.md#sec-ou-appb-cm-symmetry-box) obtains box bounds from two complete actions. Retain the same symmetric nonnegative matrix $M$ and $b=M\mathbf1,c=Mv$. This page tests common completion, pairwise and three-coordinate Gram conditions, then complex-phase consistency across all four coordinates. It ends with the defect corrections required by native chord rounding. All combined arguments are manual (`ARGUED`), without Lean verification.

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

Entrywise modulus need not preserve positivity, yet a particular source may still admit a determinant comparison for every phase assignment. The following complete manual argument (`ARGUED`, without Lean verification) reduces that question to positivity of a real symmetric matrix of order three. It uses one exact modulus matrix; the interval version below explains separately how rounded inputs enter.

Let $H$ be a complex Hermitian matrix of order four with nonnegative diagonal; it need not be positive semidefinite. Write

$$
C=|H|=\begin{pmatrix}h_0&a&d&h\\a&h_1&u&w\\d&u&h_2&z\\h&w&z&h_3\end{pmatrix},
$$

and define seven nonnegative scalar weights

$$
\begin{aligned}
A&=h_3adu,& B&=h_2ahw,& C_w&=h_1dhz,& D&=h_0uwz,\\
P&=adwz,& Q_c&=ahuz,& R_c&=dhuw.
\end{aligned}
$$

Choose real allocations $\alpha,\beta$ satisfying

$$
\alpha\ge Q_c,\qquad\beta\ge Q_c,\qquad
(\alpha-Q_c)(\beta-Q_c)\ge Q_c^2,
$$

and form

$$
K=\begin{pmatrix}
A+D-\alpha-R_c&R_c&-(D-\alpha)\\
R_c&B-\beta+C_w-R_c&-C_w\\
-(D-\alpha)&-C_w&C_w+D-\alpha-P
\end{pmatrix}.
$$

If $K\succeq0$, then $\det H\le\det C$. Checking all seven principal minors of $K$ for nonnegativity suffices, including zero and singular cases. This is only a sufficient test for the complete phase comparison; existence of a passing allocation is not claimed.

**Phase loss is network energy.** Diagonal unitary conjugation makes $H_{01},H_{02},H_{03}$ simultaneously real and nonnegative: choose a cancelling unit phase for each nonzero entry, and phase $1$ for a zero entry. This preserves determinants and entrywise moduli. Then write

$$
\begin{aligned}
H_{12}&=u e^{i\theta},&H_{13}&=w e^{i\phi},&H_{23}&=z e^{i\psi},\\
\delta&=\theta+\psi-\phi,&L(t)&=1-\cos t.
\end{aligned}
$$

Phases multiplying zero coefficients are arbitrary. In the determinant, diagonal terms, transpositions and disjoint transpositions are phase independent; each pair of opposite three-cycles contributes a positive cosine term, and each pair of opposite four-cycles a negative one. Subtracting the expansion with all phases zero gives

$$
\begin{aligned}
\det H-\det C&=-2E,\\
E={}&A L(\theta)+B L(\phi)+C_w L(\psi)+D L(\delta)\\
&-P L(\phi-\psi)-Q_c L(\theta+\psi)-R_c L(\phi-\theta).
\end{aligned}
$$

The allocation conditions say precisely that $\bigl(\begin{smallmatrix}\alpha-Q_c&-Q_c\\-Q_c&\beta-Q_c\end{smallmatrix}\bigr)\succeq0$. Its complex quadratic form gives $Q_c|p+q|^2\le\alpha|p|^2+\beta|q|^2$. Take $p=e^{i\phi}(e^{i\delta}-1)$ and $q=e^{i\phi}-1$, then divide by $2$ to obtain

$$
Q_c L(\theta+\psi)\le\alpha L(\delta)+\beta L(\phi).
$$

Put $x=e^{i\theta},y=e^{i\phi},s=e^{i(\phi-\psi)}$ and $v=(x-1,y-1,s-1)^T$. Substitution in the loss identity and expansion of each edge give

$$
\begin{aligned}
2E\ge{}&A|x-1|^2+(B-\beta)|y-1|^2+C_w|y-s|^2\\
&+(D-\alpha)|x-s|^2-P|s-1|^2-R_c|y-x|^2\\
={}&v^*Kv\ge0.
\end{aligned}
$$

This also gives the quantitative reserve $\det C-\det H\ge v^*Kv$. The coefficients $B-\beta,D-\alpha$ may be negative; test the whole network. The complex quadratic form of real symmetric $K$ is the sum of its real quadratic forms on $\Re v,\Im v$.

The seven-minor test needs no invertibility. Necessity follows by restriction to principal subspaces. Conversely, for every $\varepsilon>0$, each leading principal determinant of $K+\varepsilon I$ is a polynomial with nonnegative principal-minor coefficients and leading coefficient $1$, hence is positive. Sylvester's criterion and $\varepsilon\to0$ give $K\succeq0$. For the network energy after fixing the allocation, the test is also necessary: set $(x,y,s)=(e^{i\varepsilon r_1},e^{i\varepsilon r_2},e^{i\varepsilon r_3})$, divide by $\varepsilon^2$ and pass to the limit to recover every $r^TKr$. The initial estimate for $Q_c$ can still lose information.

**A strict extension of fixed allocation.** A simpler sufficient condition is

$$
\begin{aligned}
A&\ge3P/4,&B&\ge5P/4+63Q_c/62,\\
C_w&\ge5P/4+63R_c/62,&D&\ge3P/4+63(Q_c+R_c).
\end{aligned}
$$

Take $\alpha=63Q_c,\beta=63Q_c/62$; the allocation determinant is zero. At equality in all four bounds, put $r_1=(2,0,-1)^T,r_2=(0,2,-1)^T,r_3=(62,1,-63)^T$. Then

$$
K=\frac{3P}{8}r_1r_1^T+\frac{5P}{8}r_2r_2^T+\frac{R_c}{62}r_3r_3^T\succeq0.
$$

Nonnegative excesses in $A,B,C_w,D$ add nonnegative multiples of $e_1e_1^T,e_2e_2^T,(e_2-e_3)(e_2-e_3)^T,(e_1-e_3)(e_1-e_3)^T$, respectively. Thus every instance of the fixed conditions passes the network test.

Containment is strict on the preceding real symmetric $Q$ and $C_0=2|Q^4|$ themselves, retaining both complete actions $b,c$ and $F=7828$. Their weights are

$$
\begin{aligned}
A&=2907569088,&B&=104724230400,\\
C_w&=8026138368,&D&=912356110080,\\
P&=3577620960,&Q_c&=48741336576,&R_c&=5471400960.
\end{aligned}
$$

The third and fourth fixed-condition slacks are $-62171653032/31$ and $-2505729570408$, so both fail. Instead choose $\alpha=\beta=2Q_c$, giving

$$
\frac{K}{864}=\begin{pmatrix}
940173154&6332640&-943140552\\
6332640&11338304&-9289512\\
-943140552&-9289512&948289299
\end{pmatrix}.
$$

All principal minors of this scaled matrix are listed below, indexed by the three coordinates of $v$.

| Principal indices | Principal minor |
| --- | --- |
| $1$ | $940173154$ |
| $2$ | $11338304$ |
| $3$ | $948289299$ |
| $12$ | $10619866703321216$ |
| $13$ | $2042040318414342$ |
| $23$ | $10665697318810752$ |
| $123$ | $14956904233261650554112$ |

All are positive, so every Hermitian phase assignment with these moduli satisfies the determinant comparison. This is the existing four-site illustration, not a high-dimensional native CM carrier. For the real input $R=Q^2$, the native chord algorithm returns exactly twice the modulus of each real dot product, so $U=C_0$ and every defect is zero.

Singular sources can pass too. Take the Gaussian-integer row matrix

$$
R_s=\begin{pmatrix}2&0&2&0\\0&2&0&2\\2&2&0&0\\1&1&1&1\end{pmatrix},
\qquad H_s=2R_sR_s^T.
$$

It is entrywise nonnegative and singular, with weights $(A,B,C_w,D,P,Q_c,R_c)=(0,0,8192,8192,0,0,4096)$. With $\alpha=\beta=0$, the certificate $K=4096(1,1,-2)^T(1,1,-2)$ is singular and positive semidefinite. More generally, on the face $A=B=P=Q_c=0$, the complete phase comparison is equivalent to

$$
C_w\ge R_c,\qquad D\ge R_c,\qquad C_wD\ge R_c(C_w+D).
$$

Here $E=C_wL(\psi)+DL(\delta)-R_cL(\psi-\delta)$, with independent $\psi,\delta$. The complex quadratic form of the chord differences gives sufficiency; two independent small phases give the necessary matrix $\bigl(\begin{smallmatrix}C_w-R_c&R_c\\R_c&D-R_c\end{smallmatrix}\bigr)\succeq0$. The zero source passes as well, without any reciprocal.

**Interval inputs and an envelope no allocation can repair.** If $0\le\ell_{ij}\le C_{ij}\le u_{ij}$ with exact diagonal $h_i$, take

$$
\begin{aligned}
A_-&=h_3\ell_{01}\ell_{02}\ell_{12},&B_-&=h_2\ell_{01}\ell_{03}\ell_{13},\\
(C_w)_-&=h_1\ell_{02}\ell_{03}\ell_{23},&D_-&=h_0\ell_{12}\ell_{13}\ell_{23},\\
P_+&=u_{01}u_{02}u_{13}u_{23},& (Q_c)_+&=u_{01}u_{03}u_{12}u_{23},\\
(R_c)_+&=u_{02}u_{03}u_{12}u_{13}.
\end{aligned}
$$

Every $L$ is nonnegative. Substituting four lower bounds for the positive weights and three upper bounds for the negative weights therefore gives a lower bound for $E$. Apply the same allocation and $K$ test to these bounds. This compares energies, rather than arbitrary entries of $K$. Rational endpoints give a rational certificate.

For normalized native chords $U=\chi/A_{\rm scale}^2$, $A_{\rm scale}\ge1$, the preceding source-faithful estimate gives

$$
C_{ij}\ge\sqrt{25/26}\max(0,U_{ij}-34/(35A_{\rm scale}^2))
\ge\frac{49}{50}\max(0,U_{ij}-1).
$$

Independent lower products can nevertheless be too coarse. For the same zero-defect $C_0$, take $u_{ij}=(C_0)_{ij}$ and off-diagonal $\ell_{ij}=\max(0,49((C_0)_{ij}-1)/50)$. For every choice of $\alpha,\beta$, the resulting matrix $K_{\rm env}$ satisfies

$$
(1,0,1)K_{\rm env}(1,0,1)^T
=A_-+(C_w)_--P_+-(R_c)_+
=-\frac{1355820257611}{2500}<0.
$$

The allocations cancel completely in this direction. Equivalently, set $\phi=\delta=0,\psi=-\theta$: the relaxed energy is this negative number times $L(\theta)$. Thus reallocating cannot repair this independent lower-product envelope; its failure does not mean that the exact source fails. Tighter endpoints can use actual integer squared-modulus defects, or retain correlations between products.

**Retain the six variables of one source.** The same endpoints suffice: constructing $K$ from shared variables avoids the loss from independent product extrema. Fix the nonnegative diagonal $h_i$ and let $c=(a,d,h,u,w,z)$ range over the closed box $0\le\ell_i\le c_i\le u_i$. Fix one pair of real ratios throughout the box,

$$
\lambda\ge1,\qquad\mu\ge1,\qquad(\lambda-1)(\mu-1)\ge1,
$$

and take $\alpha(c)=\lambda Q_c(c),\beta(c)=\mu Q_c(c)$. These satisfy the allocation conditions pointwise, including $Q_c=0$. Each source variable occurs at most once in each weight, so every entry of $K(c)$ is affine in each $c_i$ separately; joint affinity in all six variables is not required.

For $\ell_i<u_i$ take $t_i=(c_i-\ell_i)/(u_i-\ell_i)$; for $\ell_i=u_i$ take $t_i=0$. Both cases give $0\le t_i\le1$ and $c_i=(1-t_i)\ell_i+t_i u_i$. For $\varepsilon\in\{0,1\}^6$, let $c_\varepsilon$ have coordinate $i$ at the lower endpoint when $\varepsilon_i=0$ and the upper endpoint otherwise. Successive affine interpolation gives

$$
\begin{aligned}
K(c)&=\sum_{\varepsilon\in\{0,1\}^6}\omega_\varepsilon K(c_\varepsilon),\\
\omega_\varepsilon&=\prod_{i=1}^6 t_i^{\varepsilon_i}(1-t_i)^{1-\varepsilon_i},
\qquad\omega_\varepsilon\ge0,\qquad\sum_\varepsilon\omega_\varepsilon=1.
\end{aligned}
$$

Zeroth powers in these weights equal $1$. Thus, for any fixed real $m$, $K(c)-mI\succeq0$ throughout the box if and only if all $64$ vertices satisfy it: necessity follows by inclusion of the vertices, and sufficiency by taking each vector's quadratic form in the convex combination. This includes collapsed intervals, zero endpoints and singular PSD matrices. Interpolate the matrix, not its nonlinear determinant or principal minors; arbitrarily changing allocation ratios between vertices also invalidates this identity.

For the same $C_0$, retain the exact diagonal $(92,5932,1910,2242)$. The six endpoints rejected by the independent product envelope are precisely

| Variable | Lower endpoint | Upper endpoint |
| --- | --- | --- |
| $a$ | $5537/50$ | $114$ |
| $d$ | $49/10$ | $6$ |
| $h$ | $7007/50$ | $144$ |
| $u$ | $18571/10$ | $1896$ |
| $w$ | $163611/50$ | $3340$ |
| $z$ | $15337/10$ | $1566$ |

Take $\lambda=\mu=2$ and $m=400000000$. At each vertex compute all seven products from the same source coordinates, then compute $K-mI$. Its three leading principal minors have the following exact minima over all vertices; bit strings follow $(a,d,h,u,w,z)$, with $0$ for a lower endpoint and $1$ for an upper endpoint.

| Principal indices | Minimum | A minimizing vertex |
| --- | --- | --- |
| $1$ | $951411023619871/1250$ | $111000$ |
| $12$ | $203979073058571016886052241681/39062500$ | $000101$ |
| $123$ | $404853072555959331846594362490903520216771/488281250000$ | $000101$ |

These finite rational calculations require only substitution of the listed $64$ endpoint choices and expansion of three determinants; $50^4(K-mI)$ is an integer matrix at every vertex. All three minima are strictly positive, so Sylvester's criterion makes $K-mI$ positive definite at every vertex. Matrix interpolation and the preceding phase-energy identity therefore prove, for every modulus choice in the box and every Hermitian phase assignment,

$$
\det|H|-\det H\ge400000000\bigl(|x-1|^2+|y-1|^2+|s-1|^2\bigr).
$$

This does not require $H\succeq0$ or assert an optimal uniform margin. All six lower endpoints are positive. Hence the determinants are equal exactly when $x=y=s=1$, equivalently when diagonal unitary conjugation takes $H$ to $|H|$: necessity follows from the strict reserve and sufficiency from determinant invariance. Scaling both diagonal and off-diagonal data by $\kappa\ge0$ scales all seven weights, $K$ and the determinant difference by $\kappa^4$, giving margin $400000000\kappa^4$; at $\kappa=0$ the margin is zero and phases are arbitrary.

A conditional Gram consequence follows: if $H\succeq0$ lies in this box, then $|H|\succeq0$. Its order-one principal minors are nonnegative and its order-two minors equal those of $H$. For order three, $\Re(H_{ij}H_{jk}H_{ki})\le|H_{ij}H_{jk}H_{ki}|$ makes each minor dominate its counterpart in $H$; the full determinant is nonnegative by the comparison just proved. Thus all principal minors of $|H|$ are nonnegative, and the preceding $\varepsilon I$ argument includes singular cases. This applies to actual moduli in this source box, does not transfer to arbitrary rounded majorants $U$, and does not assert that every Hermitian matrix in the box is itself PSD.

The identical endpoints therefore give two different outcomes: the independent product relaxation always has the preceding negative direction, whereas every correlated network matrix has the strict reserve above. The surrounding box does not additionally impose $C_0$'s two complete actions on every source; the original example alone retains those actions and $F=7828$. This is a complete manual argument with finite exact arithmetic support, without Lean verification.

**Phase reserves for native first squares.** The preceding rejecting example shows that correlations can be necessary; each source still needs checking. The [fixed-version source and exact certificate](https://github.com/the-omega-institute/trureturing-experiments/tree/055704a6daf5a078e281303fcc4a6f01a1e41718/experiments/cm-eleven-sector/p1217-1232/first-square-phases) retain complete eleven-sector first-square blocks at $p=1217,\ldots,1232$ and sites $0,511$. Choosing any four sectors gives $16\cdot2\binom{11}{4}=10560$ sources. Let $Q_{\rm int}$ be the original Hermitian integer matrix, $D_0=2^{20}$, $Z$ the selected principal block of $Q_{\rm int}^2$, and $H=2Z/D_0^2$. This is the first square.

Write $U_{ij}=\chi(\Re Z_{ij},\Im Z_{ij})$. Fix the diagonal and let the six moduli vary independently over

$$
h_i=2Z_{ii}/D_0^2,\qquad
\frac{49(U_{ij}-1)}{50D_0^2}\le c_{ij}\le\frac{U_{ij}}{D_0^2}.
$$

All lower endpoints are positive. Actual moduli satisfy this enclosure by the direct integer comparisons $49^2(U_{ij}-1)^2\le10000|Z_{ij}|^2\le2500U_{ij}^2$, without approximate radicals. One independent product envelope suffices per source here; correlated vertices need not be enumerated. With $\alpha=\beta=2Q_c$, the network quadratic form for $v=(X,Y,S)^T$ is

$$
\begin{aligned}
v^*Kv={}&A|X|^2+B|Y|^2+C_w|Y-S|^2+D|X-S|^2\\
&-P|S|^2-R_c|Y-X|^2-2Q_c(|Y|^2+|X-S|^2).
\end{aligned}
$$

Replace the four positive weights by lower products and the three negative weights by upper products to obtain $K_{\rm env}$. Every square is nonnegative, so $K(c)\succeq K_{\rm env}$ throughout the box, without assuming jointly attainable product extrema. Integer coordinates are $100Z_{ii},49(U_{ij}-1),50U_{ij}$. All weights have degree four, so $N=S_0K_{\rm env}$ is integral for $S_0=50^4D_0^8$. The certificate expands all seven principal minors of each of the $10560$ matrices $N-(S_0/512)I$: all $73920$ are strictly positive; separate elimination checks all $31680$ positive pivots. Three-variable completion of squares therefore gives $K_{\rm env}\succeq I/512$. The preceding phase identity now proves, for every modulus choice in the box and every Hermitian phase assignment,

$$
\det|H|-\det H\ge\frac{|x-1|^2+|y-1|^2+|s-1|^2}{512}.
$$

Equality holds precisely when $x=y=s=1$, equivalently when diagonal unitary conjugation takes $H$ to $|H|$; positive lower endpoints justify the gauge without division by zero. If additionally $H\succeq0$, the preceding comparison of principal minors at each order also gives $|H|\succeq0$, including singular cases.

The actual complex sources have a strict phase loss. These nonzero integer cycles have arguments $\theta,\phi,\phi-\psi$, respectively, unchanged by gauge and positive normalization:

$$
t_\theta=Z_{01}Z_{12}Z_{20},\quad
t_\phi=Z_{01}Z_{13}Z_{30},\quad
t_s=Z_{01}Z_{13}Z_{32}Z_{20}.
$$

For $t=r+ib\ne0$, put $q(t)=b^2/(r^2+b^2)$, except that negative real values use $q(t)=4$. The identity $2(1-\cos u)-\sin^2u=(1-\cos u)^2\ge0$ gives $|t/|t|-1|^2\ge q(t)$. The three cycles from the same source satisfy

$$
\rho=q(t_\theta)+q(t_\phi)+q(t_s)>1/5000,\qquad
\det|H|-\det H>1/2560000.
$$

The certificate retains the exact rational minimum at $p=1231$, site $0$, sectors $(2,8,9,10)$. All three terms must belong to the same complex matrix; a nonzero imaginary part on one edge is insufficient. This is a complete manual argument with finite exact arithmetic support, without Lean verification. It transfers no positivity to arbitrary rounded majorants, bounds no full native operator norm, and supplies no missing fourth-power entries from scalar samples. Native carrier bounds and the continuous $17/2$ target are unchanged.

The network test also rejects the earlier universal counterexample. The Gram matrix of rows $(1,0),(1,1),(0,1),(-1,1)$ has $\det H=0,\det|H|=-4$, but weights $(A,B,C_w,D,P,Q_c,R_c)=(0,0,0,0,0,1,0)$. Every admissible $\beta\ge1$ makes the middle diagonal entry of $K$ equal to $-\beta<0$. Hence this criterion asserts neither positivity preservation under entrywise modulus nor exact Gram structure for arbitrary rounded majorants. It supplies another source test alongside the rounding corrections below, without changing any carrier bound or the continuous $17/2$ target.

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

For this source and these actions the cross-edge condition is automatic; the weighted triple budget $\tau\le16000000$ still requires a separate certificate. Normalization divides unscaled $\eta,\tau$ by $A^4,A^6$, respectively. It does not turn persistent angular distortion into a one-unit ceiling error.

The condition is nonempty, but coarse envelopes cannot replace actual defects. Take the preceding exact Hermitian witness $Q$ and supply $R=Q^2$ to the actual supplier. It has exactly these complete actions, $F=7828$ and zero defect on every edge. Replacing each of the three actual defects in $\tau$ by $E_{34/35}(U_{ij})$ instead gives

$$
\tau_{\rm envelope}=\frac{1099595323776}{637}>16000000,
\qquad\tau_{\rm actual}=0.
$$

Failure of that coarse upper estimate therefore does not imply failure of the actual budget. Each native consumer still needs its own complete action and actual-defect certificate; this four-site example supplies no new native-block improvement. All added arguments remain manual, without Lean verification.

Finally, **entrywise majorants do not inherit Gram conditions**. The matrix $N$ above is a valid symmetric nonnegative majorant of the zero Hermitian matrix's fourth power, yet violates a pairwise condition. The native integer supplier retains a majorant; usable Gram constraints need a separate rounding-error argument before applying the exact-modulus result. Common symmetric completion certificates remain applicable to the same majorant's actual complete actions, but a norm conclusion still requires the original decomposition, Gamma tails, sign and integer guards, weighted form domain and one complete crossing debit. This advances neither the continuous $17/2$ target nor general Dedekind, Hecke or Artin GRH, zero simplicity, or an independent complete human proof.
