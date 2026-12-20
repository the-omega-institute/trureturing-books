# Mixed-coordinate repairs for shared-axis recovery

### Joint repair of the second degree-20 obstruction

Allow the nine mixed source coordinates of \((0,1,5,2,5,7)\) and the sixteen degree-18 mixed source coordinates identified by its dual to vary. Keep the reference mass and the zero- and two-slot source readings fixed. The joint system includes the degree-18 profiles on which the changes lie and the previously certified degree-20 profiles affected by them. The cap projection of a raw row can use only station profiles in the downward closure of its clipped multidegree.

Selected constraints guide the numerical fit, and the resulting changes are stored as rationals. Exact harmonic lifting and the outward trace enclosure then verify every raw row on the ten profiles in the joint system. There are 81,174 rows with clipped degree 18 and 232,365 with clipped degree 20. Their common absolute upper bound is less than \(934/1000\). This assignment includes the first joint repair and continues to satisfy both profiles of that repair. The remaining clipped profiles still require their own constraints in the full system.

### Complete mixed bounds through clipped degree 18

Start with the rational six-station certificate through raw degree 18. Keep its reference mass and its zero- and two-slot source readings. Apply the fifteen saved degree-18 profile repairs and the degree-18 parts of both joint repairs. The replay checks that the joint repairs start from the corresponding rational source coordinates, then lifts the assembled sources by the same harmonic relations. The trace at a station lowers its degree by an even integer. Thus on a row with clipped total degree at most 18, all trace terms can be evaluated using the assembled sources of degree at most 18.

For each even raw degree from 8 through 32, count the mixed rows by Burnside's lemma on the station permutations and on the splits at each station-degree representative. Retain each mixed row whose clipped total degree is at most 18. The independent inventory and the streamed trace evaluation agree on all 3,844,881 rows. The 1,363,970 retained rows of raw degree 32 form the largest shell. Outward-rounded rational trace enclosures give the common absolute upper bound
\[
\frac{2102562482173067}{2251799813685248}<\frac{934}{1000}<1.
\]
Direct rational evaluation agrees with all 478 sampled enclosures. This completes the mixed inequalities for the cutoff at clipped degree 18. Extending the rational assignment to the remaining clipped degrees still requires their own unit bounds.

### One rational assignment for 30 degree-20 profiles

Start from the rational assignment that combines the degree-18 certificate and the accepted degree-20 profiles. The extension changes 30 mixed source coordinates of degree 18 and 29 of degree 20. The two new target profiles are \((0,3,7,2,3,5)\) and \((0,5,7,2,3,3)\). The reference mass and the zero- and two-slot coordinates retain their original values.

A raw mixed row depends only on the downward closure of its clipped station degrees, since a cap trace only lowers station degrees. Check each input coordinate of the extension against the assembled assignment. Recompute the unit bounds on both target profiles and every previously certified profile whose downward closure meets a changed source. The exact unit bounds on these eight profiles comprise 15,544 rows of clipped degree 18 and 249,696 of clipped degree 20. Their common absolute upper bound is less than \(82/100\).

On this assignment, adjust only the degree-20 mixed coordinates of \((0,3,5,2,3,7)\). Exact replay verifies its 51,968 rows with upper bound \(9/10\). The profiles \((0,1,5,0,7,7)\) and \((0,1,7,0,5,7)\) have no degree-20 mixed source directions. Direct rational evaluation on the same assignment verifies their 5,714 and 11,312 rows.

The degree-20 orbit inventory after composition contains 1,377,770 mixed rows across 26 profiles. Together with the 3,844,881 mixed rows of clipped degree at most 18, this assignment satisfies 5,222,651 mixed bounds through raw degree 32. The remaining degree-20 profiles and the higher clipped degrees still require their own unit bounds.

The next extension adds profile \( (2,3,3,2,3,7) \). It moves 53 degree-18 mixed sources and 148 degree-20 mixed sources, with exact replay on all four affected profiles. Their 539,116 rows have common absolute upper bound below \(9/10\). This extension adds 279,972 mixed rows to the degree-20 inventory. The combined count is 1,657,742 mixed rows of clipped degree 20 and 5,502,623 mixed rows overall through raw degree 32.

The next extension adds profile \((2,1,3,2,5,7)\). Independent rational replay reproduces all four exact maxima across the 550,792 affected rows, including 335,916 rows on the new profile. The common assignment now covers 1,993,658 rows of clipped degree 20 and 5,838,539 mixed rows through raw degree 32.

The last joint extension adds \((2,1,5,2,3,7)\) and \((2,1,7,2,3,5)\). Independent rational replay checks 965,332 rows across five affected profiles and reproduces all five maxima. Each new profile contributes 335,916 rows. The resulting common assignment covers all 30 clipped degree-20 profiles and their 2,665,490 mixed rows. Including the clipped degrees at most 18 gives 6,510,371 mixed rows through raw degree 32.

### Mass cancellation at a single over-cap station

Suppose a mixed row has a single station above its cap and that station is purely long-axis. Write \(n\) for its raw degree, \(c<n\) for its cap of the same parity, \(k\) for the long-axis degree of the other stations, and \(S\) for the total short-axis degree. With \(r=n\bmod 2\), the retained degrees form \(D=\{r,r+2,\ldots,c\}\). The reference mass coefficient \(\beta\) satisfies
\[
(S+1)\beta=
\left(\prod_{d\in D}\frac{n-d}{n+d+1}\right)
\frac{\prod_{d\in D}(k-d)}
     {(k+n+1)\prod_{d\in D}(k+d+1)}.
\]
For a pure-axis monomial \(x^n\) on the unit sphere, the cap trace retains the harmonic components of degrees in \(D\). The components are zonal about the long axis. Their restrictions to the sphere are the Legendre polynomials in \(x\), orthogonal for uniform measure on \([-1,1]\). The residual therefore has zero integral against \(x^k\) at each \(k\in D\). The common-direction reading gives \(1/(k+n+1)\) for the original monomial after multiplying by \(S+1\). The projected monomials give terms with denominators \(k+d+1\). Clearing these denominators leaves a numerator of degree at most \(|D|\) with the stated roots. The residue at \(k=-n-1\) equals one and fixes the product factor.

Consider a mixed row with only one station above its cap. Suppose that station has degree 15, cap 7 and short-axis exponent zero. Write \(k\) for the total long-axis degree at the other stations and \(S\) for the total short-axis degree. Each Laplacian at the occupied station reduces its long degree by two. The cap trace therefore replaces \(x^{15}\) at that station by
\[
\frac{-900x+11550x^3-36036x^5+32175x^7}{7429}.
\]
The reference mass coefficient is the difference of the common-direction readings before and after projection. Multiply that coefficient by \(S+1\). The result is
\[
\frac{640(k-1)(k-3)(k-5)(k-7)}
     {7429(k+16)(k+2)(k+4)(k+6)(k+8)}.
\]
For these four long-axis degrees, the mixed constraint is independent of the reference mass. Exact replay checks all 256 same-parity degree/cap pairs through raw degree 32. Three degree-20 and one degree-22 fixed-prefix obstruction rows have \(k=5\). The five rows in the degree-22 joint obstruction also have \(k=5\), with raw station degrees 13 and 15 at cap 7.

### A degree-22 obstruction with the degree-18 bounds imposed

Consider the clipped profile \((0,5,5,0,5,7)\) at the saved rational prefix. Fix the zero- and two-slot readings and the mixed sources of degree below 18. The signed five-row certificate has total absolute weight one. Its coefficients on the reference mass and on all degree-20 and degree-22 mixed sources vanish. Among the degree-18 mixed sources, only the two readings of profile \((0,3,5,0,5,5)\) with splits \((0,0,0,0,2,2)\) and \((0,0,2,0,0,2)\) occur. Writing \(x,y\) for their displacements from the saved prefix, the combination evaluates to
\[
\frac{39785305136735683654188422917068330135203}{20376813567557228814163561303111001702400}
-\frac{12293164x+3760640y}{20572839}.
\]

The 118 mixed unit bounds of the degree-18 profile are affine in \(x,y\). All are at raw degree 18 with no cap trace, so their reference mass coefficients vanish. Choose two rows with independent coefficient vectors and invert their two unit intervals to obtain an exact parallelogram. Clip that parallelogram by both half-planes of every row. The resulting rational polygon has seven vertices. The displayed affine function takes its minimum at a vertex, and exact evaluation gives
\[
\frac{495968083946560561566295255903}{280179134084364099655827456000}>1.
\]
The five unit bounds require their signed combination to be at most one. This contradicts the degree-18 polygon even if all mixed sources from degree 18 upward and the reference mass can vary.

### A necessary degree-14 displacement interval

For the same degree-22 target, reopen the selected degree-16 through degree-22 mixed directions. In the resulting thirteen-row signed certificate, the positive weights sum to one and the reference-mass coefficient vanishes. The combination at the saved prefix is greater than one. It has just one residual mixed coefficient of degree at least 14, namely \(3191771021105012500/3151260969397503617\) on the split \((0,0,0,0,2,2)\) of profile \((0,3,3,0,3,5)\).

Nine signed rows lie on the degree-22 target. The other four come from profiles \( (0,3,5,0,5,7) \), \( (0,3,7,0,3,7) \), and \( (0,3,7,0,5,5) \). The displacement condition uses all four profiles.

Let \(t\) be the displacement of that coordinate, with the other lower inputs fixed. Every station degree of this profile is below its cap, so the 52 mixed rows that clip to it have raw degree 14. Intersecting their rational unit intervals gives
\[
-\frac{478307422227504795751}{2140110542926459699200}\le t\le
\frac{39056205695489745259}{194555503902405427200}.
\]
Both endpoints come from the row with split \((0,0,0,0,3,3)\), with signs \(-1\) and \(+1\), respectively. The thirteen-row combination further requires
\[
t\le -\frac{105850513999273546508473617842611025033}{695493813674442512333672903658700800000}.
\]
At this upper endpoint each of the thirteen signed rows equals one, because their positive weighted average is one. The remaining affected profiles and target rows still impose their own unit bounds.

### A twenty-nine-row obstruction with all mixed sources free

Include the full target, its degree-14 source profile, and the three collateral profiles. The 26-row combination on the resulting 15,570-row trial leaves two mixed coefficients at degree 12. Their shared profile is \((0,3,3,0,3,3)\). Its 15 raw rows give a rational polygon with six vertices. At the saved reference mass the minimum of the combination on this polygon is greater than \(1.00232866\).

Add two supporting inequalities of the polygon with the signs that cancel both degree-12 coefficients. The resulting combination still has a nonzero reference-mass coefficient. The zero-slot raw row \(((4,1,1,0,1,1),(0,0,0,0,0,0))\) has mass coefficient \(64/11025\). Add its signed multiple to cancel the mass term and normalize the total absolute weight to one. Independent rational replay, aggregating the projected rows before harmonic substitution, gives
\[
\frac{213699272609450324707690128682136228313050056450170046833}{213213898520292348446738633624267413479654146097702502400}>1.
\]
All mixed source coefficients vanish exactly. Thus the unit bounds of these 29 rows contradict the saved zero- and two-slot source values even when the mixed sources and reference mass vary freely.

### The combined thirty-six-row obstruction

A separate 14-row certificate from the larger affected-profile system is already mass-free. It leaves the same two degree-12 coordinates. On their six-vertex polygon, the maximum of the two mass-free affine combinations attains its minimum where their values agree on a supporting edge. The resulting convex mixture and the signed supporting row cancel both slopes. After combining coincident rows and normalizing the absolute weights, independent aggregate-first replay gives the lower bound
\[
\frac{452959586289161879421926837549557638926753817531827198692563380694977739}{451159914753923873355065079099920405750010872959012644581723434148429824}>1.
\]

The reference-mass and mixed coefficients vanish. Both mass-free bounds depend on the same 36 zero-slot and 39 two-slot coordinates, with the same sign on each coordinate. With the other inputs fixed, the 36-row bound requires a maximum-norm displacement of at least \(9.1068242\times 10^{-5}\) in these coordinates.

### A mass-free obstruction after moving the low-order data

A common rational displacement satisfies the twenty-nine- and thirty-six-row inequalities and gives a uniform bound below \(0.721\) on all 100,270 raw zero- and two-slot readings. With those low-order data, test the eight clipped profiles supporting the thirty-six-row certificate and its two low mixed profiles. The 17,004 mixed bounds admit a new sixteen-row obstruction. Independent aggregate-first replay gives the lower bound \(1.01000085942088\ldots\) at the displaced input and cancels both the reference mass and all mixed coordinates. The resulting functional has 20 zero-slot and 22 two-slot coefficients.

The third inequality has value \(1.01347334209253\ldots\) at the original data. For the three mass-free inequalities by themselves the minimum maximum-norm displacement is
\[
\frac{60988319946899841968507288923311289049397}{157027140113102274955849138704970885520949248}.
\]
The third inequality gives the lower bound by its one-norm. Assign the opposing sign on each of its coordinates, and use the common opposing sign of the first two inequalities on the other coordinates. This attains the bound and satisfies all three inequalities. The full raw unit system still imposes the other constraints.

### Four low-order inequalities and their exact displacement

At the assignment satisfying the first three inequalities, a normalized combination of 16 signed rows from the eight mixed profiles has value $1.000465253009\ldots$. Its mass and mixed coefficients vanish exactly. The resulting fourth inequality has 20 zero-slot and 22 two-slot coefficients and has value $b_4=1.013856834275\ldots$ at the original assignment. With coefficient vector $a_4$, every displacement satisfying that inequality has maximum norm at least $(b_4-1)/\lVert a_4\rVert_1$.

Rescale the certified three-inequality direction until the fourth value equals one. The change saturates the dual norm bound, the three earlier values are below one, and the 26 normalized observations and 17 planar equations are preserved. The exact minimum for the four inequalities with the low-order system is
\[
\frac{6673523962530852010993904648796101019805}{16483128924423648269019247246626457301024768}.
\]
The 100,270 original low-order rows have uniform absolute bound $0.955783782348\ldots$, obtained by applying the triangle inequality to the original and displaced readings.

A displacement with slack in the fourth inequality has the uniform low-order bound $0.966122408364\ldots$. On that input, exact replay checks a rational mixed assignment over 31 directions. All 17,004 rows of the eight local profiles have absolute values at most $0.999901$. The full earlier mixed prefix requires a separate compatibility check.
