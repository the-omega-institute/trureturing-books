# The four-mass-pole threshold in the one-singlet lift {#sec-ou-appa-ch09-projected-cp}

[Frame and derivation of the CP time window](appendix-a-light-spectrum-cp-window.md#sec-ou-appa-ch09-projected-cp)

`ARGUED` **Threshold for four mass poles (hand derivation).** In the same model, fix constant, nonzero $\langle H\rangle$ and $\langle\Phi\rangle$. Apply the canonical dimension cutoff $d$ before substituting these vacuum values. Write the neutral four-flavor mass matrix as $T=U\operatorname{diag}(\sigma_j)U^{\mathsf T}$ by Takagi factorization, with masses ordered as $\sigma_1>\sigma_2>\sigma_3>\sigma_4>0$, and set $r=\sigma_2/\sigma_1$. If $u$ is the heaviest column and $u_{\rm act}$ its active part, the light projection compresses to $I-u_{\rm act}u_{\rm act}^\dagger$ on the active space. Its smallest eigenvalue $p=|u_N|^2$ is the least total light spectral weight of a unit active source. This reading is also the trace of the product of the two rank-one projections onto the heavy and singlet lines. Multiplication gives $\operatorname{tr}(uu^\dagger e_Ne_N^\dagger)=|e_N^\dagger u|^2$. [The same projection trace for rational rays](https://github.com/the-omega-institute/trureturing-books/blob/d32d8e20665bd5f742cd0eebfda392dce0270f95/books/omega-math/en/ch04-heaps-and-lie-triple-curvature.md#L218-L232) [Derivation of the four-pole threshold](https://github.com/the-omega-institute/trureturing-books/issues/2206#issuecomment-7337708415)

For each fixed $0<p_0<1$, the least cutoff allowing four distinct positive masses and arbitrarily small $r$ with $p\ge p_0$ is $d_0$. For $d<3+2K$ the singlet entry $T_{NN}$ vanishes. The heaviest column contributes magnitude $\sigma_1p$ to that entry, while the other three can cancel at most $\sigma_2(1-p)$, giving $r\ge p_0/(1-p_0)$. For $3+2K\le d<4+b$, the forbidden couplings leave the two opposite-charge flavors in an isolated off-diagonal block. Its two singular values both equal the magnitude of that coupling. [Charge counting and block decomposition in Appendix A](appendix-a-light-spectrum-cp-window.md#sec-ou-appa-ch09-projected-cp)

At $d_0$, label the opposite-charge flavor first allowed to couple to the singlet by $1$, choosing either one in a tie. Label the other by $2$ and the remaining flavor by $3$. In the order $(2,1,N,3)$, set $T_{NN}=1$ and the three adjacent couplings to $t^2,t,t$ with $0<t\le1/8$. Set the remaining entries to zero. Write $s=t^2$. Expanding successive leading principal minors gives the characteristic polynomial

$$
P(\lambda)=(\lambda^2-s^2)(\lambda^2-\lambda-s)-s\lambda^2.
$$

The signs of $P$ differ at the endpoints of each interval $(-3s,-2s)$, $(-3s/4,-s/2)$, $(3s/4,s)$, and $(1,2)$. The absolute values of these four roots give distinct positive masses with $r<3s$. The heavy column satisfies $(\sigma_1 I-D_{\rm act})u_{\rm act}=t(1,0,1)^{\mathsf T}u_N$. The active block $D_{\rm act}$ contains only the off-diagonal pair of magnitude $s$. Normalization gives $p\ge(1+2s/(1-s)^2)^{-1}$, tending to one as $t$ decreases. The absolute gaps between the three light masses shrink in this limit. For $A=2,K=1$, dimension five already allows this mass spectrum. The CP probability difference above requires dimension six.

<a id="sec-ou-appa-finite-angular-exchange"></a>

See [Finite angular readings for static exchange](appendix-a-shell-projection.md#sec-ou-appa-finite-angular-exchange).

<a id="sec-ou-appa-hurwitz-angular-grid"></a>

See [Angular coordinates accessible to finite gate words](appendix-a-shell-projection.md#sec-ou-appa-hurwitz-angular-grid).

<a id="sec-ou-appa-finite-angle-calibration"></a>

See [Uncertainty in the angular calibration](appendix-a-shell-projection.md#sec-ou-appa-finite-angle-calibration).

<a id="sec-ou-appa-hurwitz-angular-depth"></a>

See [Gate depth from the squared real part](appendix-a-shell-projection.md#sec-ou-appa-hurwitz-angular-depth).
