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
