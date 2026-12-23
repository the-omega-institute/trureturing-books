# O.2.2.1 Rotational phases and the leading cut-entropy coefficient {#sec-ch39-p2e-rauzy-cut-entropy-phases}

Digitize the exponent-zero Tribonacci Rauzy subtile $U_1=\alpha\mathcal R$ on a square grid. Average the actual cut entropy over uniform translations in a mesh cell. For every fixed grid orientation and every sufficiently small fixed positive Ising coupling, the average entropy in units of $h^{-D_F}$ has two distinct subsequential limits. Both use meshes of the form $h=|\alpha|^{n+1}$. The difference comes from the grid's rotational phase relative to the tile rescaling. The separation follows from a manual derivation and an integer interval certificate.

## How does translation averaging count crossing edges?

Let $\beta>1$ be the real root of $B(X)=X^3-X^2-X-1$ and let $\alpha$ be its upper-half-plane root. Put $r=|\alpha|=\beta^{-1/2}$ and $\phi=\arg\alpha$. Write $|E|$ for planar area. The Rauzy window $\mathcal R$ consists of sums $\sum_{k\ge0}u_k\alpha^k$ with no $111$ in the address and has positive area. Let $\rho>1$ be the positive root of $X^4-2X-1$ and set $D=D_F=2\log\rho/\log\beta$, so $\rho r^D=1$.

The contact cover in O.2.2 gives the following geometric input. Read two legal addresses along exterior contacts between $\mathcal R$ and other Rauzy tiles. Only finitely many nonzero translation seeds can meet $\mathcal R$. Each step contracts by $r$, and at depth $n$ there are $O(\rho^n)$ contact paths, each confining the contact point to a disk of radius $O(r^n)$. This covers $\partial\mathcal R$ and, after applying $\alpha$, gives a cover of the same order for $\partial U_1=\alpha\partial\mathcal R$. Since $\rho<\beta$, the covering area tends to zero. Every actual crossing edge meets $\partial U_1$. Use the cover at scale comparable to the mesh $h$ and enlarge its disks by $h$. Each enlarged disk meets a bounded number of grid edges. Thus the crossing count $m$ is $O(h^{-D})$ uniformly in grid orientation, offset, and assignments of boundary sites.

For fixed orientation $\theta$ and mesh $h$, write the relative offset as $\xi=(\xi_1,\xi_2)\in[0,1)^2$. The sites are $he^{i\theta}(k+\xi_1+i\xi_2)$ for $k\in\mathbb Z[i]$. Put the sites in $U_1$ on one side of the cut. Count each undirected nearest-neighbor edge once using the two positive grid directions. At each $h$ one may use a single even square torus for the whole offset cell, with a guard band wider than one mesh step between $U_1$ and the periodic seams. The planar and torus crossing counts then agree. For fixed $h$, offsets placing a site on the boundary have measure zero.

Let $F_E(z)=|E|-|E\cap(E+z)|=\tfrac12|E\mathbin{\triangle}(E+z)|$. In one positive direction $z$, integrating the crossing indicator over the cell and summing over grid sites integrates $|\mathbf 1_{U_1}(x)-\mathbf 1_{U_1}(x+z)|$ over the plane and divides by the cell area $h^2$. Adding both directions gives

$$
\mathbb E_\xi m(h,\theta,\xi)
=2h^{-2}\bigl[F_{U_1}(he^{i\theta})+F_{U_1}(ihe^{i\theta})\bigr].
$$

Use the geometric normalization $h^D/(2r^D|\mathcal R|)$ throughout and write

$$
X(h,\theta)=\frac{h^D\mathbb E_\xi m(h,\theta,\xi)}{2r^D|\mathcal R|}.
$$

The directional Bell-pair ground state has cut entropy $m\log 2$. Using the same normalization and dividing by the entropy $\log 2$ per crossing gives $X$. Rescaling the tile yields $|U_1|=r^2|\mathcal R|$ and $F_{U_1}(z)=r^2 F_{\mathcal R}(z/\alpha)$.

## Which finite matrix gives the leading crossing count?

Let $K_i$ contain the legal tail sums after a run of $i$ ones, with the tail exponents starting again at zero, for $i=0,1,2$. The sets are nested as $K_2\subseteq K_1\subseteq K_0=\mathcal R$. Splitting by the position of the first zero gives

$$
K_2=\alpha K_0,\qquad K_1=\alpha K_0\cup(1+\alpha^2 K_0),\qquad
K_0=\alpha K_0\cup(1+\alpha^2 K_0)\cup(1+\alpha+\alpha^3 K_0).
$$

The areas of the three pieces of $K_0$ sum to $|K_0|$ because $r^2+r^4+r^6=1$, so their pairwise overlaps have zero area. The subcovers and their groupings by the first digit are also area-disjoint. The relative areas $|K_i|/|\mathcal R|$ are $1,1-\beta^{-3},\beta^{-1}$ in that order.

For a state $s=(i,j,a,b,c)$ put $\delta=a+b\alpha+c\alpha^2$ and define

$$
G_s(w)=\frac{|K_i\cap(K_j+\delta+w)|}{|\mathcal R|},
\qquad d_s(w)=G_s(0)-G_s(w).
$$

Read legal digits $u,v$ and remove the first digit from both sides. A zero resets the corresponding run to zero, and a one increases it by one. A run of two allows only a zero. The carry becomes $(\delta+v-u)/\alpha$. Since $\alpha^{-1}=\alpha^2-\alpha-1$, the new carry triple is $(b-k,c-k,k)$ with $k=a+v-u$. Area scales by $\beta^{-1}=r^2$. Area-disjoint subdivision gives $G_s(w)=\beta^{-1}\sum_{s'}G_{s'}(w/\alpha)$ with all transition multiplicities.

Generate the directed graph from $s_0=(0,0,0,0,0)$, pruning a carry only when the certified lower bound for $|\delta|^2$ exceeds $25$. Any two legal tail sums differ by at most $(1-r)^{-1}<4$. In the recursion for $G_{s_0}(\alpha^n w)$ with $|w|\le1$, the additional shift at depth $j$ is $\alpha^{n-j}w$, of modulus at most $1$. All pruned branches therefore have zero overlap. This also holds at $w=0$. Let $A_{ss'}$ count retained arcs and $e_0^\top$ be the unit row at $s_0$. Subtracting the two recursions yields the exact identity

$$
\frac{F_{\mathcal R}(\alpha^n w)}{|\mathcal R|}
=\beta^{-n}e_0^\top A^n d(w),\qquad |w|\le1.
$$

The certificate enumerates $135$ states and $213$ arcs. Exactly two strongly connected components contain cycles, of sizes $3$ and $14$. The size-$3$ component consists of $(i,i,0,0,0)$ and records identical digits on both sides. Its characteristic polynomial is $B(X)$. In the $14$-state contact component, mark the two states $(0,1,0,2,-1)$ and $(1,0,0,-2,1)$, exchanged by swapping the addresses. Starting at either marked state, the paths to the next visit to the marked set are two length-$3$ returns to that state and one length-$4$ passage to the other. Deleting the marked states leaves an acyclic graph. The certificate traverses these paths with multiplicities. Strong connectivity ensures that the traversal will detect any cycle avoiding the marked states. With $z$ marking path length, the Schur complement eliminating the unmarked states gives

$$
\det(I-zA_{\mathrm{contact}})=(1-2z^3)^2-z^8.
$$

The contact component is primitive because it has closed walks of lengths $3$ and $8$. Swapping the addresses preserves the arcs, so the positive Perron vector takes equal values at the two marked states. The Perron equation there reduces to $1=2\rho^{-3}+\rho^{-4}$. The characteristic polynomial of the full matrix is therefore

$$
p(X)=X^{124} B(X)(X^4-2X-1)(X^4-2X+1).
$$

The eigenvalues $\beta$ and $\rho$ are simple, and every other eigenvalue has modulus strictly less than $\rho$.

For $|w|\le1$, the symmetric difference under translation by $\alpha^n w$ lies in the $r^n$-neighborhood of $\partial\mathcal R$. The boundary cover gives $F_{\mathcal R}(\alpha^n w)=O((\rho/\beta)^n)$ uniformly in $w$. Write $P_\lambda$ for the spectral projector at a simple eigenvalue $\lambda$ of $A$. Taking $n\to\infty$ in the exact recursion gives $e_0^\top P_\beta d(w)=0$. The strict spectral separation now yields

$$
\frac{F_{\mathcal R}(\alpha^n w)}{|\mathcal R|}
=(\rho/\beta)^n\bigl[L(w)+o(1)\bigr],\qquad
L(w)=e_0^\top P_\rho d(w),\qquad |w|\le1.
$$

The error tends to zero uniformly for $|w|\le1$. The projector defines $L(w)$ for every complex $w$, and translation continuity in $L^1$ makes $L$ continuous.

## How can both angles occur at the same radial phase?

Write $h=r^{n+1}t$ with $r\le t\le1$ and let $\psi_n=\theta-(n+1)\phi$. This is the angle of the displacement in the rescaled tile coordinates. Substituting in the area formula and using $r^{D-2}(\rho/\beta)=1$ gives

$$
X(h,\theta)=t^{D-2}\bigl[L(te^{i\psi_n})+L(ite^{i\psi_n})\bigr]+o(1).
$$

Fix $t=1$. The polynomial $B$ has no rational root and is irreducible over $\mathbb Q$. If $\phi/\pi$ were rational, $\alpha^k=\bar\alpha^k$ for some integer $k\ge1$. An automorphism of the splitting field sends $\alpha$ to $\beta$ and must send the distinct root $\bar\alpha$ to a nonreal root. Applying it to the power identity and taking moduli would give $\beta^k=r^k$, a contradiction. Irrational rotation makes each tail of $(\psi_n)$ dense on the circle. For every fixed $\theta$, choose two increasing subsequences of integers along which $\psi_n$ tends to $0$ and $\arg(3+4i)$, respectively. Continuity gives two realized limits.

The two limits lie in the following certified intervals. [Integer interval certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/rauzy-entropy-phases.py)

$$
I_0=[1.12957,1.12966],\qquad I_1=[1.14920,1.14927].
$$

For $Q_\lambda(X)=p(X)/(X-\lambda)$ the certificate computes the signed projector row $e_0^\top Q_\lambda(A)/Q_\lambda(\lambda)$. For each of the four displacements $w=1,i,(3+4i)/5,(-4+3i)/5$, it supplies $v\in\mathbb Z[\alpha]$ and verifies $|v-w|<r^{72}$. To compute $G_s(v)$ it adds $v$ to the initial carry and runs the overlap recursion to depth $160$. There is no additional shift, so it prunes only when the certified lower bound for $|\delta|^2$ exceeds $16$. A zero carry contributes the exact relative area $|K_{\max(i,j)}|/|\mathcal R|$ at its recursion weight. Each surviving nonzero-carry branch at depth $160$ contributes $[0,\beta^{-160}]$, with path multiplicity. The same calculation gives $G_s(0)$. Taking the differences and multiplying by the signed row encloses each $L(v)$.

For $|e|\le r^{70}$ use the exact recursion at depth $70$ and the cancellation of the $\beta$ term. Since $|d_s|\le1$, the certificate gives

$$
\frac{F_{\mathcal R}(e)}{|\mathcal R|}
\le \beta^{-70}\bigl\|e_0^\top A^{70}-\beta^{70} e_0^\top P_\beta\bigr\|_1
<1.76\times10^{-7}.
$$

The first-zero pieces of $K_1$ and $K_2$ use only the contractions $\alpha$ and $\alpha^2$, and their squared contraction ratios sum to at most $1$. Apply the bound directly to $K_0$. For $|e|<r^{72}$, subadditivity of the symmetric difference over the pieces gives the same upper bound for $F_{K_j}(e)/|\mathcal R|$. Shifting the second set in an intersection changes the area by at most half the symmetric difference of that set with its translate, since the two sets have equal area. The certificate checks $\|e_0^\top P_\rho\|_1<44$ and uses the computed norm and displacement bounds to verify a replacement error below $7.73\times10^{-6}$ for each $L(w)$. With the overlap enclosures, this bounds $L(1)+L(i)$ and $L((3+4i)/5)+L((-4+3i)/5)$ in the stated intervals. The calculation uses only the Python 3 standard library and outward-rounded integer arithmetic.

    python3 experiments/quantum-geometry/replay/rauzy-entropy-phases.py

## Which entropy limits separate at fixed positive coupling?

Use the even square tori of O.2.2 with side length at least four sites and one qubit per site. The Hamiltonian is $H(g)=-\sum_v Z_v-g\sum_{\langle uv\rangle}X_uX_v$. Let $S_g$ be the von Neumann cut entropy of its unique ground state, using natural logarithms. The two-term weak-coupling expansion in [Appendix O.2.2](ch39-s05-s08-s02-maximal-entropy.md#ch39-p2e-ising-weak-cut-expansion) gives a uniform bound on the entropy per crossing edge. With $a_g=\tfrac18 g^2\log(1/g)$ there is an $\varepsilon_g\to0$ as $g\downarrow0$ such that all these tori and cuts satisfy

$$
a_g(1-\varepsilon_g)m\le S_g\le a_g(1+\varepsilon_g)m.
$$

The weak-coupling coefficient per crossing edge is $1/8$. The relative error is uniform in the torus side length and the cut. When $m=0$, connectedness makes the cut trivial and its entropy zero. In the same geometric normalization as $X$, put $Y_g(h,\theta)=h^D\mathbb E_\xi S_g/(2r^D|\mathcal R|)$. Then

$$
a_g(1-\varepsilon_g)X(h,\theta)\le Y_g(h,\theta)\le a_g(1+\varepsilon_g)X(h,\theta).
$$

Choose any sufficiently small fixed $g>0$ so that $\varepsilon_g<0.01954/2.27886$. Equivalently,

$$
(1-\varepsilon_g)1.14920>(1+\varepsilon_g)1.12966.
$$

On the two mesh sequences above, $X$ has its two limits and $Y_g$ is bounded. Extract a convergent subsequence of $Y_g$ from each sequence. Its limits lie in $[a_g(1-\varepsilon_g)\inf I_b,\ a_g(1+\varepsilon_g)\sup I_b]$ for $b=0,1$, respectively. These intervals are strictly separated. Thus the translation average has no single leading coefficient at each fixed grid orientation. The coupling stays fixed throughout both subsequence limits, and the same small-coupling condition works at every orientation and on all tori with the stated guard band. On dyadic tori with a fixed positive physical guard, the full scale–angle profile and the first oscillating correction follow from [Appendix O.2.2.2](ch39-s05-s08-s02-s02-rauzy-ising-subleading.md).

Fixing $\xi$ keeps the same **relative** offset at every mesh. The pointwise normalized entropy $h^D S_g/(2r^D|\mathcal R|)$ is uniformly bounded in $\xi,h$. Pair the two extracted mesh subsequences and let $D_j(\xi)$ be the normalized entropy at the high-interval mesh minus that at the low-interval mesh. Its integral tends to the strictly positive difference of the two averaged limits. The reverse Fatou inequality for the uniformly bounded $D_j$ gives $\int\limsup_j D_j(\xi)\,d\xi\ge\limsup_j\int D_j(\xi)\,d\xi>0$. Hence the normalized entropy fails to converge on a positive-measure set of relative offsets. This rules out a common coefficient for all offsets or almost every offset, as well as an almost-everywhere limit allowed to depend on the offset.

## Do the two entropy limits separate at a prescribed grid offset?

Fix the physical orientation $\theta$ of the square grid. At each mesh $h$, the relative offset $\xi(h)\in[0,1)^2$ and the side assigned to each boundary site may be chosen arbitrarily. Use the Ising Hamiltonian above on even square tori with at least four sites per side. To arrange the guard band, choose a fixed physical square aligned with the grid and strictly containing $U_1$. Round its side length in lattice units to an even integer and place the periodic seams within $O(h)$ of its sides. For all sufficiently small $h$, the distance from $U_1$ to the seams exceeds one mesh step, uniformly in the offset. Both endpoints of a bond across a seam lie outside the cut, and every planar bond incident to a site inside or on the boundary of $U_1$ is present on the torus. The crossing count can therefore be computed on the planar grid, and the entropy is that of the actual finite-torus ground state.

Let $H$ be a reference mesh. In coordinates along the grid axes with length unit $H$, the tile is $E_H=H^{-1}e^{-i\theta}U_1$. Write $N_d(B)$ for the closed $d$-neighborhood of a set $B$. Covering the physical boundary by disks at scale $Hd$ and enlarging them by $Hd$ gives $|N_d(\partial E_H)|=O(H^{-D}d^{2-D})$ for $0<d\le2$. For the two positive coordinate directions $e_j$, put $q_j=\mathbf 1_{E_H\mathbin{\triangle}(E_H-e_j)}$ and $B_j=\partial E_H\cup(\partial E_H-e_j)$. A bond counts as a crossing exactly when its endpoints belong to opposite sides. If $q_j(x)=1$, the segment from $x$ to $x+e_j$ meets the boundary, so $\int q_j=O(H^{-D})$.

Take $0<\delta\le1/4$ and allow the mesh to be $h=Hs$ with $1\le s\le1+\delta$. The bond endpoints in these coordinates are $x$ and $x+se_j$. Set $q_j$ to $0$ and $1$ inside $N_{2\delta}(B_j)$ to obtain $q_j^-$ and $q_j^+$, respectively, retaining $q_j$ outside this neighborhood. Fix the smooth nonnegative bump $\eta$ proportional to $\exp[-1/(1-|x|^2)]$ inside the unit disk and zero outside, with integral one. Set $f_j^\pm=q_j^\pm*\eta_\delta$, where $\eta_\delta(x)=\delta^{-2}\eta(x/\delta)$. For any point with $|x-y|\le\delta$ in the convolution, suppose $y$ lies outside the boundary neighborhood. The segments from $y$ to $x$ and from $y+e_j$ to $x+se_j$ have lengths at most $\delta$ and $2\delta$, respectively. Both avoid the tile boundary, so the endpoint labels agree with those used by $q_j(y)$. Inside the neighborhood, the assigned values $0,1$ bound the crossing indicator directly. Integrating shows that $f_j^-(x)$ and $f_j^+(x)$ bound each actual crossing indicator for any assignment of boundary sites. Convolution preserves integrals, so $\int f_j^\pm$ differs from $\int q_j$ by $O(H^{-D}\delta^{2-D})$. Each $q_j^\pm$ has support of area $O(H^{-D})$ contained in a disk of radius $O(H^{-1})$.

Use the Fourier transform with kernel $e^{-2\pi i z\cdot x}$. Poisson summation evaluates the lattice sums that bound the crossing count. For each $f=f_j^\pm$ it gives

$$
\sum_{k\in\mathbb Z^2} f\bigl(s(k+\xi)\bigr)
=s^{-2}\left(\int f+
\sum_{k\ne0}e^{2\pi i k\cdot\xi}\widehat f(k/s)\right).
$$

The offset enters through phase factors of modulus one. The sum of the absolute values at nonzero frequencies, $T(s)=\sum_{j,\pm}\sum_{k\ne0}|\widehat f_j^\pm(k/s)|$, converges uniformly by Fourier decay, so $T$ is continuous in $s$. Varying $s$ sweeps each frequency $k/s$ along a radial line. Let $e=k/|k|$. For $q=q_j^\pm$, integrating $q$ along lines perpendicular to $e$ gives a one-dimensional function with Fourier transform $\widehat q(ve)$. Each line has length at most $O(H^{-1})$ inside the support disk. Cauchy–Schwarz and one-dimensional Plancherel give $\int_{\mathbb R}|\widehat q(ve)|^2\,dv\le C H^{-1}\|q\|_2^2$. Changing variables to $v=|k|/s$ gives the Jacobian $|ds/dv|=s^2/|k|$. Together with $\|q\|_2^2=O(H^{-D})$, this gives $\|\widehat q(k/s)\|_{L^2(ds)}\le C H^{-(D+1)/2}|k|^{-1/2}$. With $|\widehat\eta_\delta(k/s)|\le C_N(1+\delta|k|)^{-N}$, the $L^2$ triangle inequality yields

$$
\|T\|_{L^2([1,1+\delta])}\le C H^{-(D+1)/2}\delta^{-3/2}.
$$

A unit-width annulus of radius about $R$ has $O(R)$ integer points, so the lattice sum is bounded by $\sum_{R\ge1}O(R^{1/2}(1+\delta R)^{-N})=O(\delta^{-3/2})$ for $N>2$.

Set $\delta=H^{(D-1)/8}$ and let $s_H$ be the smallest minimizer of $T$ on $[1,1+\delta]$. The minimum is at most $\delta^{-1/2}\|T\|_2$. At the reference mesh, tiling the plane by translated cells gives $\sum_j\int q_j=\mathbb E_\xi m(H,\theta,\xi)$. At the selected mesh $h=Hs_H$, the Poisson density factor $s_H^{-2}$ combines with $h^D$ to give $H^D s_H^{D-2}$. Since $s_H^{D-2}=1+O(\delta)$ and $H^D\sum_j\int q_j=O(1)$, this factor contributes only $O(\delta)$ to the normalized error. With $X$ as above, the bounds give

$$
\left|\frac{h^D m(h,\theta,\xi)}{2r^D|\mathcal R|}-X(H,\theta)\right|
\le C\bigl(\delta^{2-D}+H^{(D-1)/2}\delta^{-2}\bigr)=o(1).
$$

Both terms vanish since $1<D<2$ and the second equals $H^{(D-1)/4}$. The same $s_H$ works for every relative offset and every boundary assignment, with $h/H=1+O(H^{(D-1)/8})$.

Use the radial parameter $t=1$ and the angles $\psi_0=0$ and $\psi_1=\arg(3+4i)$ from above. For each $b=0,1$, choose $n_{\ell,b}$ successively as the least nonnegative integer $n$ greater than the previous one with $|e^{i(\theta-(n+1)\phi)}-e^{i\psi_b}|<1/\ell$. For the first choice require only $n\ge0$. Irrational rotation guarantees each choice. Set $H_{\ell,b}=r^{n_{\ell,b}+1}$. For each sufficiently small $H_{\ell,b}$, use the minimizer to select $h_{\ell,b}=H_{\ell,b}s_{H_{\ell,b}}$. The reference and adjusted meshes are both selected before specifying any offsets, boundary assignments, or coupling. The normalized actual crossing counts therefore converge along the two adjusted mesh sequences to the corresponding limits of $X(H_{\ell,b},\theta)$, in the certified intervals $I_0=[1.12957,1.12966]$ and $I_1=[1.14920,1.14927]$.

For any fixed $g>0$ satisfying the small-coupling condition above, apply the uniform Ising entropy estimate to each actual cut. The normalized entropy $h^D S_g/(2r^D|\mathcal R|)$ is bounded along both mesh sequences, and every subsequential limit along sequence $b$ belongs to

$$
\bigl[a_g(1-\varepsilon_g)\inf I_b,\ a_g(1+\varepsilon_g)\sup I_b\bigr].
$$

The bands are strictly separated, and each contains at least one subsequential limit. The final extraction of convergent entropy subsequences may depend on the offsets, boundary assignments, tori, and $g$. Thus the actual normalized entropy fails to converge for every fixed orientation, every fixed or mesh-dependent relative offset, and any boundary assignment. On the exact geometric meshes $h=r^{n+1}$, the translation-average and positive-measure conclusions above still apply. Whether the entropy oscillates on those exact meshes at a prescribed offset or for almost every fixed relative offset remains open.
