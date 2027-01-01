# Equal-Time Arc-Body Holonomy with Identical Three-Circuit Laws

Two equal-time protocols on the same actual minimal arc body have identical ordered route-label laws on every proper subset of four circuit positions. A certified window of eight consecutive zeta-zero occurrences realizes this equality exactly. The isotropic fourth-circuit means differ by $484/250563$, the largest possible gap with these circuits under equality of the proper marginals. Sampling uniformly through a growing height instead gives equal limiting proper marginals and the limiting gap $484/751689$.

## The two equal-time routes

Use the two actual closed paths from the [registered normal-triangle construction](https://github.com/the-omega-institute/trureturing-books/blob/5ce349b9e075690037ad824ba13e3bb2174f4b55/books/omega-unification/en/appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport). At the rational cleared normals
$$
n_0=(1,7,0,0)/5,\quad n_1=(-1,7,0,0)/5,\quad
n_2=(1,0,7,0)/5,\quad n_3=(1,0,0,7)/5
$$
the routes are the inverse Gauss images of the shortest normal-sphere arcs around $0\to1\to2\to0$ and $0\to1\to3\to0$. The arcs stay in the regular belt. Swapping the last two ambient coordinates fixes the base point and exchanges the two paths by a metric isometry, so giving corresponding legs the same speed profile gives the same circuit duration. If $T=(7,-1,0,0)/5$, $E=(0,0,1,0)$, $G=(0,0,0,1)$, the frame $(T,E,G)$ is orthogonal with squared lengths $(2,1,1)$. In this frame the actual tangent parallel transports, with columns denoting the images of the basis vectors, are
$$
L=\frac1{51}\begin{pmatrix}49&10&0\\-20&49&0\\0&0&51\end{pmatrix},
\qquad
R=\frac1{51}\begin{pmatrix}49&0&10\\0&51&0\\-20&0&49\end{pmatrix}.
$$
Both are orthogonal for the frame metric. Write $M_+=L$, $M_-=R$. A word $s=(s_1,\ldots,s_m)$ gives $W_s=M_{s_m}\cdots M_{s_1}$. Sample the initial physical unit tangent isotropically and read $\langle V,W_sV\rangle$ at the common base point. Its conditional mean given $s$ is $\operatorname{tr}(W_s)/3$, by the isotropic second moment in an orthonormal frame and invariance of trace under change of basis. The same initial tangent is propagated through all circuits. The loop matrices compose the exact [bilateral edge factors](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport) of the registered normal paths. The [fixed-alphabet denominator obstruction](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate) specifies the limit of compiling these exact transports into the original sixty-four Ω-FRACTRAN letters.

## Fourth-order separation {#ou-actual-holonomy-fourth-order}

::: {.theorem #thm-ou-actual-holonomy-fourth-order title="Fourth-order separation of equal-time arc-body transports" status="written-proof" proof="pf-ou-actual-holonomy-fourth-order" repository="https://github.com/the-omega-institute/trureturing-books" source="The fourth-order arc-body separation theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4670"}
Use the two actual loops $L,R$ above. In each trial sample one positive ordinate of a zeta zero by analytic multiplicity. At each of four circuit positions choose $L$ for a positive cosine sign and $R$ for a negative sign, with bases $7,11,13,1001$ in that order. In the second protocol flip the fourth sign. Sample the initial tangent isotropically and independently of the ordinate. Use the same arclength speed profile on the corresponding legs of either loop.

1. On $(1571.8,1580.4]$, the eight zero occurrences give exactly the eight even words in the first protocol and the eight odd words in the second. The two laws agree on every proper subset of the four labelled circuit positions. The difference of the fourth-circuit expected inner products is $484/250563$, the maximum absolute difference over all pairs of route laws with that marginal agreement.
2. With uniform occurrence sampling up to a growing height $H$, the proper marginals in both protocols converge to uniform laws and the fourth-circuit mean difference converges to $484/751689$.
:::

::: {.proof #pf-ou-actual-holonomy-fourth-order}
### From equal marginals to an ordered product

For any two laws on $m$ signs with equal distributions on every proper subset of the labelled positions, let $C^\pm=\mathbb E_\pm\prod_j s_j$. Expansion of the point indicator $\prod_j(1+s_j t_j)/2$ shows that the mass difference at a word $t$ is $2^{-m}(C^+-C^-)\prod_j t_j$. Therefore their expected tangent-transport difference and isotropic mean difference are respectively
$$
\frac{C^+-C^-}{2^m}(L-R)^m,\qquad
\frac{C^+-C^-}{3\cdot2^m}\operatorname{tr}\bigl((L-R)^m\bigr).
$$
Expand in operator order before taking the trace. The measured marginals consist of route labels at the specified positions. A cumulative transported state contains its entire preceding route history.

Put $D=51(L-R)$. Direct multiplication gives $\operatorname{tr}D=0$, $\operatorname{tr}D^2=-792$ and $D^3=-396D$, so $\operatorname{tr}D^4=2\cdot396^2$. In particular the route pair has a nonzero fourth-order trace coefficient. It has zero odd trace coefficients for any odd $m$, while the odd powers of $L-R$ are nonzero matrices. The choice of isotropic readout is essential to that distinction. For uniform even versus odd words of length four, $C^+-C^-=2$, and the mean gap is $484/250563$.

### A four-circuit phase law from one actual zero

For $0<\gamma\le H$ sampled uniformly from the positive ordinate occurrences, put $x=(\gamma\log7,\gamma\log11,\gamma\log13)$ modulo $2\pi$ and $f(t)=\operatorname{sgn}\cos t$. The two deterministic preparations use
$$
s^\pm=(f(x_1),f(x_2),f(x_3),\ \pm f(x_1+x_2+x_3)).
$$
Fix a sign convention at ties on the measure-zero boundaries. The interval certificate gives a strict sign margin throughout the finite window below.

For a nonzero integer vector $k$, unique factorization gives $\lambda=k\cdot(\log7,\log11,\log13)\ne0$. Apply [the frozen fixed-base Landau limit](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Cutoff.lean#L86) at $e^{|\lambda|}>1$, conjugating for negative $\lambda$. It is an $O_k(H)$ bound for the phase sum. [Frozen classical RH](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Zeros/GRH.lean#L18) supplies the critical-line conversion in that theorem. By the [Riemann–von Mangoldt zero-counting formula](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/UnconditionalCanonicalZeroData.lean#L43), $N(H)\sim H\log H/(2\pi)$. This count uses analytic multiplicity, so every normalized nontrivial character tends to zero. Weyl's criterion gives Haar probability on the three-torus. Every triple among $x_1,x_2,x_3,x_1+x_2+x_3$ is also Haar on the three-torus: the coordinate map has determinant of modulus one, with the omitted original coordinate recoverable by subtraction. The sign tests are Riemann integrable with boundaries of measure zero. Consequently every triple of circuit labels tends to three independent fair signs in both preparations.

It remains to compute the full sign moment. The Fourier coefficient of $f$ at a nonzero integer $k$ is
$$
\widehat f(k)=\frac{2\sin(k\pi/2)}{\pi k},\qquad \widehat f(0)=0.
$$
For a shift $\phi$ of the last phase, the four-sign Haar moment is
$$
C(\phi)=\sum_{k\in\mathbb Z}\widehat f(k)^4 e^{ik\phi}
       =\frac{32}{\pi^4}\sum_{\substack{k\ge1\\ k\text{ odd}}}\frac{\cos(k\phi)}{k^4}.
$$
For justification, substitute bounded Fejér approximants for the four sign functions and integrate term by term. Their pointwise convergence away from the null boundaries and the absolutely summable series justify passing to the limit. The identities $\sum_{k\ {\rm odd}>0}k^{-4}=\pi^4/96$ and $\cos(k\pi)=-1$ give $C(0)=1/3$ and $C(\pi)=-1/3$. Thus the limiting deterministic laws have uniform proper marginals and full moments $+1/3,-1/3$. Their fourth-circuit readout gap is one third of the gap for the pure parity laws, namely $484/751689$.

### Eight consecutive zeros realize the maximum gap

Draw uniformly by occurrence from the fixed interval $(1571.8,1580.4]$. With the signs ordered by the bases $7,11,13,1001$, encode a negative sign in position $j+1$ by bit $2^j$ for $0\le j\le3$. The certified values are

| Occurrence | 1133 | 1134 | 1135 | 1136 | 1137 | 1138 | 1139 | 1140 |
| ---------- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| Word code  | 12   | 15   | 5    | 10   | 6    | 3    | 0    | 9    |

FLINT 3.6.0 at 112-bit precision isolates the eight Hardy-$Z$ roots in disjoint real intervals inside the window, and independently counts $N(1571.8)=1132$, $N(1580.4)=1140$. Thus the eight intervals account for all occurrences, including analytic multiplicity. The cosine ball tests put every absolute value above $10^{-3}$. Additive calibration errors of magnitude at most $10^{-3}$ on each of the four decision phases preserve every sign by the 1-Lipschitz bound for cosine.

The eight codes are exactly the even words. Flipping the last sign makes the eight odd words, with the same sampling distribution on the same eight zeros. Removing any position is a bijection from either parity class to all eight three-sign words. Uniform sampling of these eight zeros alone gives exact agreement of all proper marginals. The two full moments are $+1,-1$, and hence the exact gap is $484/250563$. Since every four-sign moment lies in $[-1,1]$, the ordered-product identity above shows that a pair of laws with equal proper marginals cannot give a larger absolute gap on these fixed circuits. Eight equally weighted inputs are minimal for this uniform-three-slot experiment, since every three-slot law has eight nonzero cells. The finite statement concerns the specified bounded window, while the full-height sampling statement has the different moment $1/3$.

:::

## Which single integer phase relations are visible?

Consider in general four phases given by integer linear forms in three independent Haar angles, with rank three and primitive integer relation $a\ne0$. Assume $a_j\ne0$ in all four positions. All three-slot projections are Haar: a character of such a projection would pull back to a relation with a zero coefficient, hence to zero only for the trivial character. In a fixed phase frame $\phi=(\phi_1,\ldots,\phi_4)$, only the modes $ka$, $k\in\mathbb Z$, survive integration.

If any $a_j$ is even, the product of the four sign coefficients is zero for all $k$. Every nonempty proper moment and the full moment vanish, so the sign word is exactly uniform. If all $a_j$ are odd, set $c_j=|a_j|$ and $u=a\cdot\phi$. Even $k$ vanish. For odd $k$, $\sin(kc_j\pi/2)=(-1)^{(c_j-1)/2}\sin(k\pi/2)$. Symmetry of the coefficients under negation now gives the full moment
$$
\frac{(-1)^{\sum_j(c_j-1)/2}}{\prod_j c_j}\,C(u).
$$
The bound $|C(u)|\le1/3$ follows directly from the positive Fourier magnitudes, with equality at $u=0,\pi$ and only there modulo $2\pi$ by the $k=1$ coefficient and equality in the termwise bound. The largest possible absolute moment is thus $1/(3\prod_j c_j)$. It is maximized over full-support primitive relations when all four magnitudes are one. The protocol above uses $a=(1,1,1,-1)$. This classification concerns the specified rank-three phases, the cosine-sign detector and the given exact marginal criterion.

## An oriented probe can already see a three-circuit difference

The exchange isometry enforces the isotropic selection rule. If $J$ exchanges the last two axes then $J(L-R)J^{-1}=-(L-R)$, so $\operatorname{tr}((L-R)^m)=0$ at every odd $m$. This applies to any route laws with equal proper marginals. A mounted probe can detect an odd-order difference.

For instance, use only the prime phases $x_1,x_2$ and compare $(f(x_1),f(x_2),\pm f(x_1+x_2))$. The same Landau limit gives Haar angles as above. Any two slots are independent and fair. The full moments are $\pm1/2$: for $-\pi\le t\le\pi$, integrating $f(y)f(t+y)$ gives $1-2|t|/\pi$, which has sign $f(t)$. Multiplying by $f(t)$ and integrating the resulting absolute triangular profile gives $1/2$. Thus the three-circuit transport difference in expectation is $(L-R)^3/8$. Its isotropic trace is zero. On the fixed unit tangent $E$ the scalar readout difference is $11/14739$, since $D_{EE}=-2$ and $D^3=-396D$.

## Keeping the lower-order match at every finite height

Draw three independent fair signs $\eta_1,\eta_2,\eta_3$, independent of $\gamma$ and the tangent. Multiply the four deterministic choice signs by $(\eta_1,\eta_2,\eta_3,\eta_1\eta_2\eta_3)$, using the same mask law in both protocols. Its own distribution is uniform on the eight sign words with product $+1$, so each proper subset has a uniform law. The product of the mask signs is $+1$. Conditional on each zero all proper marginals are now exactly uniform, and the two full moments are $\pm \kappa_H$, where
$$
\kappa_H=\frac1{N(H)}\sum_{0<\gamma\le H}
 f(\gamma\log 7) f(\gamma\log 11) f(\gamma\log 13) f(\gamma\log 1001).
$$
Thus the same mean difference is $484\,\kappa_H/250563$ at every finite height with $N(H)>0$. The masks specify an observation and preparation protocol. They leave the full sign product on each zero unchanged.

At $H=170$, the same interval calculation isolates the first 64 positive ordinates in disjoint intervals and independently returns $N(0)=0$ and $N(170)=64$. The first isolate is positive, and the upper endpoint of the last isolate is below 170. For the bases $7,11,13,1001$, all 256 cosine magnitude enclosures are above $10^{-3}$. The products consist of 42 positive and 22 negative signs, giving $\kappa_{170}=5/16$ and the exact gap $605/1002252$. The magnitude bounds also protect the finite signs against additive calibration errors to each decision phase of at most $10^{-3}$ radians, by the 1-Lipschitz property of cosine. The analytic equidistribution claim uses growing height and a fixed choice of frequencies. The finite claim uses the counted and isolated window and the explicit shared mask.

<details><summary>Ball-arithmetic replay of the two finite windows</summary>

Compile the following source with FLINT 3.6.0 and link with `-lflint`. It verifies both endpoint counts, pairwise disjoint ordinate enclosures, the four signs for each occurrence, and the printed parity counts.

```c
#include <flint/acb_dirichlet.h>
#include <flint/arb.h>
#include <flint/fmpz.h>
#include <stdio.h>
#include <stdlib.h>

static void require(int condition, const char *message)
{
    if (!condition) {
        fprintf(stderr, "%s\n", message);
        exit(EXIT_FAILURE);
    }
}

static void check_window(slong first, slong count, const char *from, const char *to,
                         const unsigned *expected_words, slong expected_positive)
{
    enum { precision = 112, phase_count = 4 };
    const ulong bases[phase_count] = {7, 11, 13, 1001};
    arb_ptr ordinates = _arb_vec_init(count);
    arb_t logs[phase_count], boundary, value, absolute, margin;
    fmpz_t first_index;
    fmpz_init_set_ui(first_index, (ulong)first);
    arb_init(boundary);
    arb_init(value);
    arb_init(absolute);
    arb_init(margin);
    require(arb_set_str(margin, "0.001", precision) == 0, "invalid margin");
    acb_dirichlet_hardy_z_zeros(ordinates, first_index, count, precision);

    require(arb_set_str(boundary, from, precision) == 0, "invalid lower endpoint");
    acb_dirichlet_zeta_nzeros(value, boundary, precision);
    require(arb_equal_si(value, first - 1), "wrong lower endpoint count");
    require(arb_lt(boundary, ordinates), "first isolate does not follow lower endpoint");

    require(arb_set_str(boundary, to, precision) == 0, "invalid upper endpoint");
    acb_dirichlet_zeta_nzeros(value, boundary, precision);
    require(arb_equal_si(value, first + count - 1), "wrong upper endpoint count");
    require(arb_lt(ordinates + count - 1, boundary), "last isolate exceeds upper endpoint");

    for (int j = 0; j < phase_count; ++j) {
        arb_init(logs[j]);
        arb_log_ui(logs[j], bases[j], precision);
    }
    slong positive = 0;
    unsigned three_bit_cells = 0;
    for (slong n = 0; n < count; ++n) {
        if (n > 0) {
            require(arb_lt(ordinates + n - 1, ordinates + n), "overlapping isolates");
        }
        int parity = 1;
        unsigned word = 0;
        for (int j = 0; j < phase_count; ++j) {
            arb_mul(value, ordinates + n, logs[j], precision);
            arb_cos(value, value, precision);
            arb_abs(absolute, value);
            require(arb_gt(absolute, margin), "uncertain cosine sign at selected margin");
            if (arb_is_negative(value)) {
                word |= 1u << j;
                parity = -parity;
            }
        }
        positive += parity == 1;
        three_bit_cells |= 1u << (word & 7u);
        if (expected_words != NULL) {
            require(word == expected_words[n], "unexpected certified word");
            printf("%ld:%u ", first + n, word);
        }
    }
    if (expected_words != NULL) {
        putchar('\n');
        require(three_bit_cells == 255, "missing proper-marginal cell");
    }
    require(positive == expected_positive, "unexpected parity count");
    printf("(%s,%s]: %ld zeros, %ld positive parity, %ld negative parity; min |cos| > 0.001\n",
           from, to, count, positive, count - positive);

    for (int j = 0; j < phase_count; ++j) {
        arb_clear(logs[j]);
    }
    fmpz_clear(first_index);
    arb_clear(boundary);
    arb_clear(value);
    arb_clear(absolute);
    arb_clear(margin);
    _arb_vec_clear(ordinates, count);
}

int main(void)
{
    const unsigned equal_weight_words[] = {12, 15, 5, 10, 6, 3, 0, 9};
    check_window(1133, 8, "1571.8", "1580.4", equal_weight_words, 8);
    check_window(1, 64, "0", "170", NULL, 42);
    return EXIT_SUCCESS;
}
```

</details>
