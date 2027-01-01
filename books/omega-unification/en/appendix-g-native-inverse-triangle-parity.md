# Native inverse triangles and an exact four-circuit parity gap

The inverse diagonal letters of the original 64-gate alphabet give opposite
traversals of one regular inverse-Gauss triangle exactly when the integer seed
$n=u+vi\ne0$ satisfies $v^2>2u^2$. On the actual minimal-arc body their
Levi–Civita holonomies are inverse rotations. We prove that their four-circuit
even-minus-odd isotropic gap is $\frac43\sin^4\theta$, give its exact nonwaist
value, and attain the universal absolute bound $4/3$ at the registered waist
seed $i$ under elapsed body arclength time. A single five-rule scalar-division program executes all sixteen
four-sign inputs in their prescribed order and then halts; five is minimal
in the rule class specified below. The finite zero window is an inherited
certificate; the limiting arithmetic statement uses the pinned classical RH
input separately. All new conclusions here are written proofs supported by
the embedded exact calculation, without new Lean verification.

::: {.theorem #thm-ou-native-inverse-triangle-parity title="Native inverse triangles and an exact four-circuit parity gap" status="written-proof" proof="pf-ou-native-inverse-triangle-parity" repository="https://github.com/the-omega-institute/trureturing-books" source="Native inverse triangles and an exact four-circuit parity gap" request="https://github.com/the-omega-institute/trureturing-requests/issues/4676"}
For an integer seed $n=u+vi\ne0$, the inverse diagonal native letters $G_\pm$ defined below trace opposite orientations of one regular inverse-Gauss triangle exactly when $v^2>2u^2$. Put $z=u^2/(v^2+2u^2)$ and $\theta=3\arccos z-\pi$. With the same speed at corresponding reversed arclength positions and one independent isotropic unit tangent carried continuously through all four circuits, the uniform even-minus-odd mean gap is $\delta(u,v)=\frac43\sin^4\theta$. It obeys $0<\delta\le4/3$, attaining $4/3$ exactly at $u=0$ under elapsed body arclength time. For the fixed pair, the sharp absolute bound over laws with equal proper labelled marginals is $\delta$, with equality exactly for the two uniform parity laws in either order. Over arbitrary $A,B\in SO(3)$ the sharp absolute bound is $4/3$, with the spectral and parity-moment equality conditions given in the proof.

At $1+7i$ the finite certified eight-occurrence experiment has gap $1229969906610958240000/928888033126864246803$. Under the frozen arithmetic premises specified below, the growing-height gap is $\delta/3$, giving $1229969906610958240000/2786664099380592740409$ at $1+7i$ and $4/9$ at the waist. The fixed five-rule list below executes every four-sign word in its prescribed order in 12 native steps and then halts at either primitive seed $1+7i$ or $i$. Five rules are minimal among fixed lists of maps $G^s/d$ with integer $d>1$, coordinatewise output-integrality guards alone, and word-dependent positive integer input scales.
:::

::: {.proof #pf-ou-native-inverse-triangle-parity}
The argument below gives the complete written proof, followed by its exact reproducibility calculation.

**1. Signed native vertices and the regularity criterion.** Work in Hamilton
quaternions with $i^2=j^2=k^2=ijk=-1$. Put

$$
h_+=1+i+j+k,\qquad h_-=1-i-j-k,\qquad
G_\pm(Q)=h_\pm Q\bar h_\pm/4.
$$

These are the original diagonal letters labelled by the left/right trigram
pairs $(+++,+++)$ and $(---,---)$, respectively, not additional letters.
Their native guard is divisibility of every numerator coordinate by 4.
Direct multiplication gives

$$
G_+(a,b,c,d)=(a,d,b,c),\quad
G_-(a,b,c,d)=(a,c,d,b),\quad G_-=G_+^{-1},\quad G_\pm^3=I.
$$

Thus every native step is integral, and three positive steps visit, in order,
$n_0=u+vi,n_1=u+vj,n_2=u+vk,n_0$; negative steps reverse this order.
We retain these signed vertices, including negative $u$ or $v$, throughout.

Here is the precise body registration, so that vertex action is not mistaken
for tangent action. Let $S=u^2+v^2$, and register $n_j$ as the outward unit
normal $N_j=n_j/\sqrt S$. On the body write

$$
X=(U,r\omega),\quad U=(1-h)/2,\quad r=(M-1)/2,\quad
N=(-h,M\omega)/\sqrt2,
$$

where $h=x-y,M=x+y,x^2+y^2=1,x,y>0$, and $\omega\in S^2$.
The Gauss inverse is defined exactly on the regular belt
$|N_0|<1/\sqrt2$: set $h=-\sqrt2N_0$,
$M=\sqrt{2-h^2}$, $\omega=N_{\rm vec}/|N_{\rm vec}|$, and
$x=(M+h)/2,y=(M-h)/2$. Join the three normals by their minor great-circle
arcs, then apply this inverse. These are prescribed body paths, with no
assumption that they minimize the body's metric length.

For $v\ne0$, adjacent normal dots are $c=u^2/S\in[0,1)$.
The minor arc is the normalization of
$(1-t)N_j+tN_{j+1}$, $0\le t\le1$. Its real numerator is constant,
and its squared norm is $1-2t(1-t)(1-c)$, minimized at $t=1/2$.
Consequently the largest squared real coordinate on every edge is

$$
\max N_0(t)^2=\frac{2u^2}{v^2+2u^2}.
$$

It is below $1/2$ exactly when $v^2>2u^2$. This is necessary as well as
sufficient for the whole triangle to be regular. At equality an edge midpoint
reaches the belt boundary; when $v^2<2u^2$ regularity fails, even if the vertices
themselves lie in the belt. Equality is impossible for nonzero integer
$(u,v)$, but describes the real-parameter boundary. The zero seed is excluded;
$v=0$ is degenerate and not in the regular belt. The waist $u=0,v\ne0$
is included. The three normals are independent, since their Gram determinant
is $(1-c)^2(1+2c)>0$.

The nonwaist primitive seed $1+7i$ gives cleared normals
$(1,7,0,0)/5,(1,0,7,0)/5,(1,0,0,7)/5$, with squared norm 2.
Their body vertices are the rational points
$(3/5,(1/5)i),(3/5,(1/5)j),(3/5,(1/5)k)$, with
$(x,y)=(3/5,4/5)$. The waist seed $i$ registers at
$X=(1/2,((\sqrt2-1)/2)i)$. Its unit normal is rational although its
book circle coordinates $x=y=1/\sqrt2$ are not rational.

**2. Actual parallel transport and the sharp gap.** For a normal path define
$A=N'N^T-N(N')^T$. The equation $Q'=AQ,Q(0)=I$ preserves the Euclidean
metric, carries the initial normal to $N$, and, for a carried tangent $V$,
gives $V'=-N(N'\cdot V)$. Its tangent derivative is zero, precisely the
Levi–Civita parallel-transport condition on the induced body metric. On a
minor normal arc the exact transport is

$$
C(P,N)=I+B+\frac{B^2}{1+P\cdot N},\qquad B=PN^T-NP^T.                 \tag{1}
$$

Indeed it is the rotation in $\operatorname{span}(N,P)$ taking $N$ to
$P$, fixing the perpendicular complement; its generator along that arc is
the one just derived. Thus (1) supplies the actual body transport, rather
than the native conjugation acting on a tangent.

The normal triangle lies on a great two-sphere in its three-dimensional
linear span. The constant perpendicular line is fixed by every factor (1).
On the remaining tangent plane, the holonomy angle is its spherical excess.
For completeness, the two outgoing unit edge tangents at a vertex have dot
$(c-c^2)/(1-c^2)=c/(1+c)$. Hence all interior angles equal
$\alpha=\arccos(c/(1+c))$. Parallel frames along the three edges, compared
with the polygon's tangent, have exterior turns $3(\pi-\alpha)$; subtracting
these from one full turn gives the excess

$$
\theta=3\arccos z-\pi,\qquad z=\frac{u^2}{v^2+2u^2}\in[0,1/4).
$$

This also follows by integrating the unit curvature of that great two-sphere.
Choose the tangent-plane orientation so the positive loop has rotation
$L=R_\theta$. Reversal has $R=L^{-1}$, exactly. Matching the speed at
corresponding reversed arclength positions gives the same circuit duration;
a common positive constant speed suffices. Each four-circuit trial has that
same finite total duration. This is elapsed body arclength time. If one also
uses the reference cost $-K\log c$, $K>0$, the traversals have equal
finite cost for $u\ne0$; that additional cost diverges at the waist
$c=0$, although the body duration stays finite. Sample one physical unit tangent $V$ isotropically,
independently of the signs, and carry it continuously through all circuits.
There is no reset at an intermediate return. For chronological signs $s$,

$$
W_s=M_{s_4}\cdots M_{s_1},\quad M_+=L,M_-=R,\qquad
\mathbb E_V\langle V,W_sV\rangle=\operatorname{tr}(W_s)/3.             \tag{2}
$$

The last identity uses $\mathbb E VV^T=I/3$ in the physical tangent metric.

For two laws $p_+,p_-$ with equal distributions on every proper subset of
the four **labelled positions**, put $C_\pm=\mathbb E_{p_\pm}\prod_j s_j$.
These are route-label marginals; a cumulative tangent state retains its
preceding history and is not asserted to have such a matching marginal.
Expanding the point indicator $2^{-4}\prod_j(1+s_jt_j)$ gives

$$
p_+(t)-p_-(t)=\frac{C_+-C_-}{16}\prod_jt_j,\qquad
\Delta\mu=\frac{C_+-C_-}{48}\operatorname{tr}((L-R)^4).              \tag{3}
$$

The matrix identity follows by distributing the ordered products before
taking their trace, and requires no commutation assumption. Since $L-R$
is zero on the fixed axis and $2\sin\theta\,J$ on its orthogonal plane,
where $J^2=-I$, its fourth-power trace is $32\sin^4\theta$.
Uniform even versus odd words have $C_+=1,C_-=-1$, so their signed gap is

$$
\boxed{\delta(u,v)=\frac43\sin^4\theta
=\frac43\left[1-(3z-4z^3)^2\right]^2.}                            \tag{4}
$$

Here $\cos\theta=3z-4z^3$. On $0\le z<1/4$ it increases from zero
and stays below one, proving $0<\delta\le4/3$, with equality at $4/3$
exactly when $u=0$. For this fixed pair (3) and $|C_+-C_-|\le2$
prove the sharp bound $|\Delta\mu|\le\delta$. Equality requires, and is
achieved by, the two uniform parity laws, in either order: moment difference
2 forces opposite parity supports, and (3)'s point-mass identity then forces
mass $1/8$ at every supported word.

At $1+7i$, $z=1/51$, $\cos\theta=7799/132651$, and

$$
\sin^2\theta=\frac{17535463400}{17596287801},\qquad
\delta(1,7)=\frac{1229969906610958240000}{928888033126864246803}.       \tag{5}
$$

This is strictly positive and strictly below $4/3$.

There is also a sharp universal comparison: for **any** two oriented
three-dimensional tangent rotations $A,B\in SO(3)$, (3)'s parity gap is
$\operatorname{tr}((A-B)^4)/24$, with absolute value at most $4/3$.
Equation (3), with $L,R$ replaced by $A,B$, gives the same universal bound for any two laws with equal
proper labelled marginals. For those arbitrary laws, equality additionally requires the maximal parity-moment difference $|C_+-C_-|=2$.
Indeed $A^TB$ fixes an axis, so $D=A-B$ has rank at most two;
$\|D\|\le2$. Its at most two nonzero eigenvalues satisfy
$|\lambda_j|\le2$, whence
$|\operatorname{tr}D^4|\le|\lambda_1|^4+|\lambda_2|^4\le32$.
The spectral bound is an equality exactly when there are two nonzero eigenvalues, both of
modulus 2, whose fourth powers are the same real number $+16$ or $-16$.
This is a spectral equality criterion, not a claim that every optimizing
pair is inverse. The native waist pair has eigenvalues $0,2i,-2i$ for
$D$, and attains the positive bound: its even mean is 1 and its odd mean
is $-1/3$. For this native pair $LR=RL=I$; the signed readout detects
four-label parity, and makes no claim of noncommuting order sensitivity.
The earlier arbitrary noncommuting loop pair is a separate experiment.

**3. The finite certificate and the limiting arithmetic are different inputs.**
Use the inherited certified window $(1571.8,1580.4]$, with occurrences
1133–1140 counted by analytic multiplicity. In base order $7,11,13,1001$,
its negative-sign bit codes are

$$
12,15,5,10,6,3,0,9.
$$

The source certificate uses FLINT 3.6.0, 112-bit interval arithmetic,
endpoint counts 1132 and 1140, disjoint root isolates, and cosine magnitudes
strictly above $10^{-3}$. We use this already certified root data; we
independently replay its finite combinatorics below, without rerunning root
isolation. These eight codes are exactly all even words. Flipping position
four gives all odd words. Deleting any labelled position maps either class
bijectively onto all eight triples; all smaller proper marginals follow.
Uniform occurrence sampling therefore gives (5) exactly for this native
pair, and $4/3$ at the waist. No RH input enters this finite deduction.

For growing height, use the pinned arithmetic inputs as frozen premises:
the fixed-base Landau phase sum is $O_x(H)$, after the source's classical
RH conversion, and the multiplicity count is
$N(H)\sim H\log H/(2\pi)$. For nonzero $k\in\mathbb Z^3$, unique
factorization makes $\lambda=k\cdot(\log7,\log11,\log13)\ne0$.
Apply Landau at $x=e^{|\lambda|}>1$, conjugating if $\lambda<0$, and
divide by $N(H)$. Every nontrivial phase character tends to zero.
Weyl's criterion yields Haar measure for
$(x_1,x_2,x_3)=(\gamma\log7,\gamma\log11,\gamma\log13)\bmod2\pi$.
Each triple among $x_1,x_2,x_3,x_1+x_2+x_3$ is Haar, because its integer
coordinate matrix has determinant $\pm1$. Thus, for
$f(t)=\operatorname{sgn}\cos t$, assigning an arbitrary fixed binary sign in $\{-1,+1\}$ at exact cosine ties, both preparations

$$
(f(x_1),f(x_2),f(x_3),\ \pm f(x_1+x_2+x_3))
$$

have limiting uniform proper labelled marginals. Ties have Haar measure zero.
The Fourier coefficients are $\widehat f(0)=0$ and
$\widehat f(k)=2\sin(k\pi/2)/(\pi k)$. Their fourfold product integral is

$$
C_+=\sum_{k\in\mathbb Z}\widehat f(k)^4
=\frac{32}{\pi^4}\sum_{k>0\text{ odd}}k^{-4}=\frac13,\qquad C_-=-\frac13.
$$

Bounded Fejér approximants justify termwise integration: dominated convergence
handles the null discontinuity boundaries, and $\sum k^{-4}<\infty$
handles the coefficient limit. Consequently the limiting mean gap is

$$
\delta(u,v)/3,\qquad
\frac{1229969906610958240000}{2786664099380592740409}\text{ at }1+7i,
\quad \frac49\text{ at the waist}.                                \tag{6}
$$

The limiting laws are not the finite pure parity laws, and their proper
marginals need not agree exactly at each finite height. RH is used here
solely through the frozen critical-line conversion in the Landau premise;
the geometry, control, finite combinatorics, and Haar moment calculation do
not use it. This note neither reproves nor freshly kernel-checks that premise.

**4. Literal obstruction and a minimal five-rule control.** For the literal
64 fractions, direct coordinate expansion gives 32 signed permutation
matrices and 32 matrices with every entry $\pm1/2$. In the latter case
twice the matrix is the all-ones matrix modulo 2, so its exact integer domain
is $\sum Q_j\equiv0\pmod2$. Every enabled letter preserves
$\sum Q_j^2\equiv\sum Q_j\pmod2$. Hence the entire enabled set is
invariant. An unaugmented fixed-priority list always fires its initial first
enabled letter $G$. All literal letters have order three, because their
unit factors cube to $-1$, so accumulated actions are $I,G,G^2$.
The full 64-letter list always has an enabled integral letter and never
halts. Changing only the initial scalar cannot remove this obstruction.
This is a restriction of coordinate first-divisible execution, not of freely
chosen native words.

Now fix the primitive seed $n_*=1+7i$, or $i$ for waist attainment.
The following is one actual ordered integer quaternion rule list, unchanged
across every input word:

$$
\left[\frac{h_+Q\bar h_+}{8},\quad
       \frac{h_-Q\bar h_-}{12},\quad
       \frac{h_+Q\bar h_+}{20},\quad
       \frac{h_-Q\bar h_-}{28},\quad
       \frac{h_+Q\bar h_+}{44}\right].                            \tag{7}
$$

Thus its maps are $G_+/2,G_-/3,G_+/5,G_-/7,G_+/11$, respectively.
At each step, scan from the beginning and execute the first rule whose
four output coordinates are integral. There are no other step guards.
The restart-from-first scan semantics is borrowed from Omega Math §16.2 [at its fixed revision][semantics]. The numerators here are the bilateral native forms $h_\pm Q\bar h_\pm$ from the 64-gate alphabet; borrowing the scan semantics does not identify those forms with Omega Math's rule numerators.

Encode a four-sign word by merging equal consecutive signs into runs. If
a run has $r$ signs, assign exponent $3r$ to the next matching sign in
the rule sequence $+,-,+,-,+$, taking its leftmost possible unused index.
All unassigned exponents are zero. With $(p_1,\ldots,p_5)=(2,3,5,7,11)$,
start at $Q_0=m n_*$, $m=\prod p_j^{e_j}>0$. These chosen sign tags
are part of the initial integer scale, not an extra run-time test.

Every reachable state is $aG_+^k n_*$ for a positive integer $a$.
The permuted seed is primitive, so rule $j$ passes exactly when $p_j\mid a$.
It divides $a$ by $p_j$, preserving that primitivity. First-match
execution therefore consumes all copies of the earliest remaining prime,
then proceeds to the next. It executes precisely the assigned run lengths,
hence three native steps per input sign in its given order. The sum of the
exponents is 12; afterwards $a=1$, all rules fail, and the output is
$n_*$, since every three-step block is identity. The original mod-4
native guards remain satisfied at every step. The extra scalar divisors
in (7) are external control added to the frozen fractions.

Here is the exact replay for all sixteen inputs at $n_*=1+7i$. Exponents
specify the scale without decimal expansion; the trace records rule indices.
Every row finishes at $n_*$ after 12 steps, with all five guards then false.

| Signs | $(e_1,e_2,e_3,e_4,e_5)$ | First-match rule trace |
| --- | --- | --- |
| ++++ | (12,0,0,0,0) | 111111111111 |
| +++- | (9,3,0,0,0) | 111111111222 |
| ++-+ | (6,3,3,0,0) | 111111222333 |
| ++-- | (6,6,0,0,0) | 111111222222 |
| +-++ | (3,3,6,0,0) | 111222333333 |
| +-+- | (3,3,3,3,0) | 111222333444 |
| +--+ | (3,6,3,0,0) | 111222222333 |
| +--- | (3,9,0,0,0) | 111222222222 |
| -+++ | (0,3,9,0,0) | 222333333333 |
| -++- | (0,3,6,3,0) | 222333333444 |
| -+-+ | (0,3,3,3,3) | 222333444555 |
| -+-- | (0,3,3,6,0) | 222333444444 |
| --++ | (0,6,6,0,0) | 222222333333 |
| --+- | (0,6,3,3,0) | 222222333444 |
| ---+ | (0,9,3,0,0) | 222222222333 |
| ---- | (0,12,0,0,0) | 222222222222 |

To prove minimality, allow any fixed list whose rule maps are exactly
$G^s/d$, $s\in\{+,-\}$, integer $d>1$, and whose sole guards are
coordinatewise output integrality. Permit arbitrary positive integer input
scale depending on the word. Primitivity still makes each guard $d\mid a$,
and the scalar changes to $a/d$. A disabled rule can never become enabled
later, since future scalars divide the present one. Therefore executed rule
indices are nondecreasing, each index forming one consecutive block. The
required words $+-+-$ and $-+-+$ each have four
sign runs, so each requires at least four distinct rule indices in its sign
order. With four or fewer rules, the list would have to have simultaneously
the sign sequences $+,-,+,-$ and $-,+,-,+$, which is impossible.
Thus at least five rules are necessary, and (7) attains the minimum. Because
$v\ne0$, opposite native steps at each visited axis give distinct signed
vertices, so this argument also applies to the exact projected path. This
lower bound concerns this scalar-division class, not more general scheduling
machines.

**Sources and the application in G.10.** The original signed letters and mod-4
guards are inherited from [§15.5.3, lines 208–227][gates] and
[G.6.1.1, lines 18–49][orbits]. Native inverse-pair triangle vertex action is
already described in the [Cayley-label appendix, lines 203–211][triangles]
for the round reference model. [G.10, lines 19–46][body] supplies the actual
Gauss registration and normal-arc connection; its [lines 471–493][execution]
locate the registered waist normal $i$, literal execution obstruction and
prior general scalar-tag compiler. [Omega Math §16.2, lines 116–124][semantics]
specifies first-divisible coordinate semantics. The [fourth-order theorem,
lines 20–74][phase] supplies the proper-marginal identity, finite certificate,
and asymptotic phase law. Its earlier loop values $484/250563$ and
$484/751689$ refer to its separate noncommuting pair and are not (5)–(6).

The mathematical consumer is G.10's actual normal-arc transport: substituting
this native inverse pair into the inherited four-label experiment gives
(4)–(6), with regularity and exact execution now specified. Its three layers
are native **vertex** action, scalar-controlled **first-match selection**,
and ambient **metric transport** of a continuing tangent. Rule (7) consumes
an already chosen sign word. Extraction of these signs from zero phases by
the literal frozen machine remains unestablished; no such machine is supplied
here. Nor is the Levi–Civita edge map identified with a fixed native gate.

The asymptotic input locations are the frozen [Landau cutoff theorem,
lines 86–98][landau], [classical RH declaration, line 18][rh], and
[multiplicity-aware Riemann–von Mangoldt source, lines 41–56][rvm]. Their
source statements were read at the specified revisions. Their certified
status is inherited, while the following checks are local exact arithmetic.

**Compact reproducibility calculation.** Run the following Python 3 block
with the standard library. It checks all 64 matrices, all sixteen residue
classes for each, both exact edge-product gaps, every proper labelled
marginal, and every coordinatewise first-match transition for all sixteen
words at both seeds. No floating-point arithmetic is used.

```python
from fractions import Fraction as F
from itertools import product, combinations

def mul(a, b):
    w,x,y,z = a; v,i,j,k = b
    return (w*v-x*i-y*j-z*k, w*i+x*v+y*k-z*j,
            w*j-x*k+y*v+z*i, w*k+x*j-y*i+z*v)
def bar(a): return (a[0], -a[1], -a[2], -a[3])
def native(a, b, q):
    return tuple(F(t, 4) for t in mul(mul(a, q), bar(b)))
def integral(q): return all(F(t).denominator == 1 for t in q)
def gp(q, s):
    a,b,c,d = q
    return (a,d,b,c) if s == 1 else (a,c,d,b)

hs = [(1,)+s for s in product((-1,1), repeat=3)]
types = [0, 0]
for a,b in product(hs, repeat=2):
    cols = [native(a,b,tuple(int(i == j) for i in range(4)))
            for j in range(4)]
    whole = all(integral(col) for col in cols)
    types[int(not whole)] += 1
    assert whole or all(abs(t) == F(1,2) for col in cols for t in col)
    for q in product((0,1), repeat=4):
        y = native(a,b,q)
        assert integral(y) == (whole or sum(q) % 2 == 0)
        assert native(a,b,native(a,b,y)) == q
assert types == [32,32]
hp, hm = (1,1,1,1), (1,-1,-1,-1)
for q in product((-1,0,1), repeat=4):
    assert native(hp,hp,q) == gp(q,1)
    assert native(hm,hm,q) == gp(q,-1)

def mm(A, B):
    return [[sum(a*b for a,b in zip(row,col)) for col in zip(*B)]
            for row in A]
def edge(p, n):
    s = sum(t*t for t in n)
    c = F(sum(a*b for a,b in zip(p,n)), s)
    B = [[F(p[i]*n[j]-n[i]*p[j], s) for j in range(4)]
         for i in range(4)]
    B2 = mm(B,B)
    return [[F(i == j)+B[i][j]+B2[i][j]/(1+c) for j in range(4)]
            for i in range(4)]
gaps = []
for u,v in [(1,7), (0,1)]:
    n = [(u,v,0,0), (u,0,v,0), (u,0,0,v)]
    A = mm(edge(n[0],n[2]), mm(edge(n[2],n[1]), edge(n[1],n[0])))
    AT = list(zip(*A))
    D = [[a-b for a,b in zip(r,s)] for r,s in zip(A,AT)]
    D2 = mm(D,D); D4 = mm(D2,D2)
    gap = sum(D4[i][i] for i in range(4))/24
    z = F(u*u, v*v+2*u*u)
    assert gap == F(4,3)*(1-(3*z-4*z**3)**2)**2
    gaps.append(gap)
assert gaps == [F(1229969906610958240000,928888033126864246803), F(4,3)]

codes = [12,15,5,10,6,3,0,9]
assert sorted(codes) == [w for w in range(16) if bin(w).count('1') % 2 == 0]
for k in range(4):
    for sub in combinations(range(4), k):
        for cell in product((0,1), repeat=k):
            counts = [sum(tuple((w >> j) & 1 for j in sub) == cell
                          for w in words) for words in (codes,[w^8 for w in codes])]
            assert counts == [8//(2**k)]*2

ps = [2,3,5,7,11]; ss = [1,-1,1,-1,1]
for signs in product((1,-1), repeat=4):
    es = [0]*5; j = 0
    for s in signs:
        while ss[j] != s: j += 1
        es[j] += 3
    m = 1
    for p,e in zip(ps,es): m *= p**e
    want = [s for s in signs for _ in range(3)]
    for seed in [(1,7,0,0), (0,1,0,0)]:
        q = tuple(m*x for x in seed); ray = seed
        fired = []; trace = []
        for step in range(13):
            enabled = [(j,native(h,h,q)) for j,(p,s) in enumerate(zip(ps,ss))
                       for h in [hp if s == 1 else hm]
                       if integral(tuple(t/p for t in native(h,h,q)))]
            if not enabled: break
            j,g = enabled[0]
            q = tuple(int(t/ps[j]) for t in g)
            fired.append(ss[j]); trace.append(j+1)
            assert step < 12
            ray = gp(ray,want[step])
            scale = next(F(qi,ri) for qi,ri in zip(q,ray) if ri)
            assert scale > 0 and scale.denominator == 1
            assert q == tuple(scale*x for x in ray)
        assert fired == want and q == seed and step == 12
    print(''.join('+' if s == 1 else '-' for s in signs), tuple(es),
          ''.join(map(str,trace)), 'HALT')
print('PASS: 64 native gates; 15 proper subsets; 32 exact 12-step replays.')
print('finite gaps:', *gaps, '; limiting gaps:', *(g/3 for g in gaps))
```
:::

[gates]: https://github.com/the-omega-institute/trureturing-books/blob/348c89cf0efc9c59940525ed307302b27ef2a31b/books/omega-unification/en/ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#L208-L227
[orbits]: https://github.com/the-omega-institute/trureturing-books/blob/348c89cf0efc9c59940525ed307302b27ef2a31b/books/omega-unification/en/appendix-a-native-integer-guard-orbits.md#L18-L49
[triangles]: https://github.com/the-omega-institute/trureturing-books/blob/348c89cf0efc9c59940525ed307302b27ef2a31b/books/omega-unification/en/appendix-a-cayley-label-information.md#L203-L211
[body]: https://github.com/the-omega-institute/trureturing-books/blob/348c89cf0efc9c59940525ed307302b27ef2a31b/books/omega-unification/en/appendix-a-arc-body-transport.md#L19-L46
[execution]: https://github.com/the-omega-institute/trureturing-books/blob/348c89cf0efc9c59940525ed307302b27ef2a31b/books/omega-unification/en/appendix-a-arc-body-transport.md#L471-L493
[semantics]: https://github.com/the-omega-institute/trureturing-books/blob/31ca62e13aefed1802c1fb0e38df5f2dd981b10d/books/omega-math/en/ch16-omega-fractran-and-nonabelian-stack.md#L116-L124
[phase]: https://github.com/the-omega-institute/trureturing-books/blob/b789ac1f07af7f177485475b341acda7f2cdb09d/books/omega-unification/en/appendix-g-actual-holonomy-phase-relations.md#L20-L74
[landau]: https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Cutoff.lean#L86-L98
[rh]: https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Zeros/GRH.lean#L18
[rvm]: https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/UnconditionalCanonicalZeroData.lean#L41-L56
