# M.5 Nyman 投影配平与有理证书 {#sec-appm-nyman-gram-certificates}

本节展开 [@rem-appm-nyman-balanced-rank-one] 的完整投影、速率与有限证书论证。沿用该注记的实 Hilbert 空间、尾向量 $t$、投影 $P_N$ 及 $u_N,\alpha_N,\mu_N$。投影、速率与有理证书的手工推导无需假定 RH 或零点均为单零点。完整跳跃能量的结论在对应段落列出各自的前提。

这条修正作用于实际函数空间，不依赖某组系数是否唯一。它也可直接用已出现的 Gram 矩阵计算。令 $a_N=(1,1/2,\ldots,1/N)^{\top}$，$c_N=(\langle\rho_k,\chi\rangle)_{k\le N}$，$G_N^+$ 为实际实 Gram 矩阵的 Moore–Penrose 逆。由 [@prop-ch34-nyman-beurling-frozen-facts] 第 3 款中的投影公式，有限合成算子 $T_Nz=\sum_kz_k\rho_k$ 满足 $P_N=T_NG_N^+T_N^*$。于是

$$
\begin{aligned}
\alpha_N&=a_N^{\top}G_N^+a_N,&
\mu_N&=a_N^{\top}G_N^+c_N,\\
\widetilde d_N^2
 &=1-c_N^{\top}G_N^+c_N
   +\frac{|a_N^{\top}G_N^+c_N|^2}{a_N^{\top}G_N^+a_N},\\
z_N^{\mathrm{bal}}
 &=G_N^+c_N-\frac{a_N^{\top}G_N^+c_N}{a_N^{\top}G_N^+a_N}G_N^+a_N,\\
a_N^{\top}z_N^{\mathrm{bal}}&=0,&
T_Nz_N^{\mathrm{bal}}&=P_{W_N}\chi.
\end{aligned}
$$

这里 $T_N^*t=a_N$、$T_N^*\chi=c_N$；用 $\alpha_N=\langle t,P_Nt\rangle$ 与 $\mu_N=\langle t,P_N\chi\rangle$ 即得前两式。公式不要求 Gram 可逆；若可逆，可将 $G_N^+$ 换成 $G_N^{-1}$。这是冻结无约束投影公式的手工后续推导。

**最优配平为何保留尖锐速率。** 正交分解先给出

$$
\begin{aligned}
\langle\chi-p_N,t-u_N\rangle&=-\mu_N,&
\|t-u_N\|_2^2&=1-\alpha_N,\\
|\mu_N|^2&\le d_N^2(1-\alpha_N),&
d_N^2\le\widetilde d_N^2&\le\frac{d_N^2}{\alpha_N}\le2d_N^2.
\end{aligned}
$$

前一内积等式由 $\chi\perp t$ 及两个投影恒等式展开，随后用 Cauchy–Schwarz。因而配平保留距离趋零。对 $N_j\ge2$、$N_j\to\infty$，精确增量与分母界进一步给出

$$
\begin{aligned}
(\widetilde d_{N_j}^2-d_{N_j}^2)\log N_j\longrightarrow0
\quad\Longleftrightarrow\quad
\sqrt{\log N_j}\,|a_{N_j}^{\top}G_{N_j}^+c_{N_j}|\longrightarrow0.
\end{aligned}
$$

这个条件充分保证两种缩放平方距离具有同一 $\liminf$，包括无穷情形；所述等价针对沿同一序列的差趋零，而非声称下极限相等就必须满足该条件。关键是：保留有限的尖锐下极限时，对最优投影无须将这个矩估计另列为解析假设。

具体地，令 $\mathcal V=\overline{\bigcup_NV_N}$。嵌套性给出 $\alpha_N\uparrow\alpha_\infty\in[1/2,1]$，且当 $m\ge n$ 时 $\|u_m-u_n\|_2^2=\alpha_m-\alpha_n$。所以 $u_N$ 在 $H$ 中收敛到某个 $u_\infty\in\mathcal V$；$t-u_\infty$ 垂直于每个 $V_N$，故 $u_\infty=P_{\mathcal V}t$，并有 $\|u_\infty-u_N\|_2^2=\alpha_\infty-\alpha_N$。

若 $d_N\to0$，则 $p_N\to\chi$，从而 $\chi\in\mathcal V$、$\langle\chi,u_\infty\rangle=\langle\chi,t\rangle=0$。又因 $u_\infty-u_N\perp V_N$，

$$
\begin{aligned}
\mu_N&=-\langle\chi-p_N,u_\infty-u_N\rangle,\\
|\mu_N|^2&\le d_N^2(\alpha_\infty-\alpha_N),\\
d_N^2\le\widetilde d_N^2
 &\le\frac{\alpha_\infty}{\alpha_N}d_N^2,
\qquad \frac{\alpha_\infty}{\alpha_N}\longrightarrow1.
\end{aligned}
$$

这里不需要 $\alpha_\infty=1$。因而最优距离趋零时，零尾矩约束保留其渐近首项。对任意 $N_j\ge2$、$N_j\to\infty$，实际上无条件有扩展实数恒等式

$$
\liminf_j\widetilde d_{N_j}^2\log N_j
=\liminf_jd_{N_j}^2\log N_j.
$$

若右侧无穷，由 $\widetilde d_N\ge d_N$ 即得；若右侧有限，先取实现有限下极限的子序列，则 $d_{N_j}\to0$，而 $d_N$ 的单调性使全序列 $d_N\to0$。再用上面的渐近因子夹逼，即得两侧下极限相等。这一步独立于冻结定理 [@conj-riemann-hypothesis]。

**用较小空间配平给定试探（手工推导）。** 修正不必计算 $p_N=P_N\chi$，也不必使用全部 $N$ 个方向。取 $1\le K\le N$ 与 $v=\sum_{k\le N}c_k\rho_k\in V_N$，定义

$$
\begin{aligned}
S(v)&=\langle v,t\rangle=\sum_{k\le N}\frac{c_k}{k},&
B_{N,K}v&=v-\frac{S(v)}{\alpha_K}u_K,\\
R(v)&=\|\chi-v\|_2^2.
\end{aligned}
$$

由 $\langle u_K,t\rangle=\alpha_K\ge1/2$，$B_{N,K}v\in W_N$。当 $K=N$ 时，记 $B_N=B_{N,N}$；它是 $V_N$ 到 $W_N$ 的正交投影，且仍有精确恒等式

$$
R(B_Nv)=R(v)
 -\frac{|\mu_N-S(v)|^2}{\alpha_N}
 +\frac{|\mu_N|^2}{\alpha_N}.
$$

一般 $K$ 对应斜投影。令 $e=\chi-v$、$z=e-\langle e,u_K\rangle u_K/\alpha_K$，先取 $w_K=t-u_K$。因为 $z,w_K\perp u_K$、$\langle e,t\rangle=-S(v)$，有

$$
\begin{aligned}
\chi-B_{N,K}v&=z-\frac{\langle z,w_K\rangle}{\alpha_K}u_K,\\
R(B_{N,K}v)&=\|z\|_2^2+\frac{|\langle z,w_K\rangle|^2}{\alpha_K}
 \le\left(1+\frac{\|w_K\|_2^2}{\alpha_K}\right)R(v).
\end{aligned}
$$

由 $\|w_K\|_2^2=1-\alpha_K$，恒有 $R(B_{N,K}v)\le R(v)/\alpha_K\le2R(v)$。若 $\chi\in\mathcal V$，则 $e\in\mathcal V$，在配对中可将 $t$ 换成 $u_\infty=P_{\mathcal V}t$。此时取 $w_K=u_\infty-u_K$，同一证明给出更强的界

$$
R(B_{N,K}v)\le\frac{\alpha_\infty}{\alpha_K}R(v),
\qquad \frac{\alpha_\infty}{\alpha_K}\longrightarrow1\quad(K\to\infty).
$$

设 $N_j\ge2$、$v_j\in V_{N_j}$、$1\le K_j\le N_j$ 且 $K_j\to\infty$。若 $L=\liminf_jR(v_j)\log N_j<\infty$，沿实现下极限的子序列有 $v_j\to\chi$，故 $\chi\in\mathcal V$，无须调用冻结定理 [@conj-riemann-hypothesis]。于是 $\liminf_jR(B_{N_j,K_j}v_j)\log N_j\le L$。不要求 $K_j$ 单调，也不要求 $\log K_j$ 与 $\log N_j$ 可比；例如 $K_j=\max\{1,\lfloor\log\log N_j\rfloor\}$ 即可。该比较保留可达上界，而非任意试探下极限的恒等式：$B_{N,K}(v+a u_K)=B_{N,K}v$。若原上界达到 $C_{\mathrm{Li}}$，下文的 Burnol 下界才另行将平衡序列的缩放误差下极限夹定在该常数；原始尖锐上界仍是条件。

**近似方向与精确有理配平。** 较小空间中的 $u_K=P_Kt$ 也可用 $\widehat u_K\in V_K$ 逼近。设 $0\le\varepsilon_K<\sqrt{\alpha_K}$ 且 $\|\widehat u_K-u_K\|_2\le\varepsilon_K$，定义

$$
\begin{aligned}
\gamma_K&=\langle\widehat u_K,t\rangle,&
D_K&=\alpha_K-\sqrt{\alpha_K}\varepsilon_K>0,\\
\widehat B_{N,K}v&=v-\frac{S(v)}{\gamma_K}\widehat u_K.
\end{aligned}
$$

在 $V_K$ 内与 $t$ 配对等于与 $u_K$ 配对，故 $|\gamma_K-\alpha_K|\le\sqrt{\alpha_K}\varepsilon_K$、$\gamma_K\ge D_K$，且 $S(\widehat B_{N,K}v)=0$。令 $Q_K$ 为到 $u_K^\perp$ 的正交投影，则

$$
\begin{aligned}
\frac{\widehat u_K}{\gamma_K}-\frac{u_K}{\alpha_K}
 &=\frac{Q_K(\widehat u_K-u_K)}{\gamma_K},\\
\|\widehat B_{N,K}v-B_{N,K}v\|_2
 &\le |S(v)|\frac{\varepsilon_K}{\gamma_K}
 \le\sqrt{R(v)}\frac{\varepsilon_K}{\gamma_K},\\
\sqrt{R(\widehat B_{N,K}v)}
 &\le\left(\sqrt{\frac{\alpha_\infty}{\alpha_K}}
        +\frac{\varepsilon_K}{\gamma_K}\right)\sqrt{R(v)}
 \qquad(\chi\in\mathcal V).
\end{aligned}
$$

第二行使用完整上尾误差 $|S(v)|^2\le R(v)$。因 $\alpha_K\ge1/2$，只需 $K_j\to\infty$、$\varepsilon_{K_j}\to0$，就仍有 $\liminf_jR(\widehat B_{N_j,K_j}v_j)\log N_j\le L$；不需要 $\sqrt{\log N_j}\varepsilon_{K_j}\to0$。实际遗漏能量 $\|u_N-u_K\|_2^2=\alpha_N-\alpha_K\le\alpha_\infty-\alpha_K\to0$，但此定性收敛不给出有效的 $K$ 选择或有限误差证书。下述证书取 $K=N$（记 $\widehat B_N=\widehat B_{N,N}$）；较小空间的近似方向可在维数 $K$ 内认证，并用实际 $\gamma_K$ 精确归一化。所有这些比较均为手工推导，未另经 Lean 检查。

**有理 Gram 残差的有限认证。** 上述全空间范数假设可以用有限数据检验，无须计算目标矩 $c_N=T_N^*\chi$。固定 $N\ge1$，简写 $G=G_N$、$a=a_N$。先由倒数断点构造对称有理中点矩阵 $\widehat G$ 及逐项半宽 $E_{kl}=E_{lk}\ge0$。取整数 $M\ge1$ 和已认证的有理对数区间 $L_j,H_j$，令 $p_{jk}=\lfloor j/k\rfloor$，则

$$
\begin{aligned}
J_{kl}(X)&=a_ka_l+\sum_{j=1}^{M-1}
 \left[a_ka_l+\frac{p_{jk}p_{jl}}{j(j+1)}
 -(a_kp_{jl}+a_lp_{jk})X_j\right],\\
J_{kl}(H)&\le G_{kl}\le J_{kl}(L)+\frac1M,
\qquad \delta_G=\max_k\sum_lE_{kl}.
\end{aligned}
$$

在各断点区间乘开 $\rho_k\rho_l$ 并积分即得求和项；$x>1$ 的积分为 $a_ka_l$，$0<x<1/M$ 的积分在 $[0,1/M]$ 内，对数系数非正。取区间中点与半宽即有 $|G-\widehat G|\le E$；本段矩阵绝对值及不等式按逐项解释。对称性给出 $\|G-\widehat G\|_{\mathrm{op}}\le\delta_G$。固定 $N$ 时，增大 $M$、细化有限个对数区间可任意缩小半宽。

若有理数 $g>0$ 满足 $\widehat G-(g+\delta_G)I\succeq0$，就有 $G\succeq gI$。该条件可用精确有理 $LDL^{\top}$ 分解认证，严格正的对角枢轴是充分检查。对有理候选 $r$，令 $e=Gr-a$，则

$$
\begin{aligned}
\|T_Nr-u_N\|_2^2&=e^{\top}G^{-1}e\le\mathcal E_N,\\
\mathcal E_N&:=\frac2g\left(
 \|\widehat G r-a\|_{\ell^2}^2+\delta_G^2\|r\|_{\ell^2}^2\right).
\end{aligned}
$$

确实，$u_N=T_NG^{-1}a$；展开合成差后，用 $G^{-1}\preceq g^{-1}I$、$e=(\widehat G r-a)+(G-\widehat G)r$ 及 $(x+y)^2\le2x^2+2y^2$ 即得。有理方程 $\widehat G r=a$ 的精确解可消去近似方程残差，但不能消去包络误差。

**有理预条件的双边能量证书。** 取任意有理 $N\times N$ 矩阵 $C$，先不假设可逆。定义

$$
\begin{aligned}
K&=C^{\top}GC,&\widehat K&=C^{\top}\widehat G C,&F&=|C|^{\top}E|C|,\\
\kappa&=\max_i\sum_j|(\widehat K-I)_{ij}|+\max_i\sum_jF_{ij}<1,\\
\widehat s&=C^{\top}(\widehat G r-a),&d&=|C|^{\top}E|r|,\\
L_C&=\sum_i\max\{|\widehat s_i|-d_i,0\}^2,&U_C&=\sum_i(|\widehat s_i|+d_i)^2,\\
\frac{L_C}{1+\kappa}&\le\|T_Nr-u_N\|_2^2\le\frac{U_C}{1-\kappa}.
\end{aligned}
$$

**证明。** 由 $|K-\widehat K|\le F$ 及对称矩阵的最大绝对行和界，$(1-\kappa)I\preceq K\preceq(1+\kappa)I$。所以 $K$ 正定，$Cz=0$ 必迫使 $z=0$，方阵 $C$ 及 $G$ 因而可逆。令 $s=C^{\top}e$，则 $e^{\top}G^{-1}e=s^{\top}K^{-1}s$；逆序界与 $|s_i-\widehat s_i|\le d_i$ 给出双边结论，全部端点均为有理数。$\square$

即使 $\widehat G r=a$，仍须保留 $U_C=\sum_i d_i^2$。若 $E=0$，则 $L_C=U_C$，只余 $1\pm\kappa$ 的能量因子。大的 $C$ 同时放大 $F$ 与 $d$；$\kappa\ge1$ 时本检验不给出逆或误差上界。

**部分基中的遗漏投影能量。** 全部方向近似正交并非必要。仍取上述有理方阵 $C$，将列分成两个非空块 $I,J$；记 $T_I=T_NC_I$，$u_I$ 为 $t$ 到 $\operatorname{ran}T_I$ 的正交投影。将 $K,\widehat K,F$ 按同样方式分块，并进行下列有理检查，其中 $d_0>0$：

$$
\begin{aligned}
K&=\begin{pmatrix}A&B\\B^{\top}&D\end{pmatrix},\\
\widehat K&=\begin{pmatrix}\widehat A&\widehat B\\\widehat B^{\top}&\widehat D\end{pmatrix},\\
\ell&=1-\max_i\sum_{j\in I}(|(\widehat A-I)_{ij}|+F_{ij})>0,&
\delta_J&=\max_{i\in J}\sum_{j\in J}F_{ij},\\
\widehat D-(d_0+\delta_J)I&\succeq0,&
\beta^2&=\sum_{i\in I,j\in J}(|\widehat B_{ij}|+F_{ij})^2,\\
\sigma&=d_0-\beta^2/\ell>0.
\end{aligned}
$$

这里 $\ell$ 的最大值遍历 $i\in I$，$\beta^2$ 是平方范数的有理上界。于是 $A\succeq\ell I$、$D\succeq d_0I$、$\|B\|_{\mathrm{op}}^2\le\beta^2$，舒尔补 $S=D-B^{\top}A^{-1}B\succeq\sigma I$。配方法推出 $K$ 正定，故又认证了 $C,G$ 可逆，而不要求全矩阵的 $\kappa<1$。令 $h=C^{\top}a=(h_I,h_J)$。对任意有理 $y$，取 $r=C(y,0)$，并令

$$
\begin{aligned}
f&=Ay-h_I,&q&=h_J-B^{\top}A^{-1}h_I,\\
\|T_Nr-u_N\|_2^2
 &=f^{\top}A^{-1}f+q^{\top}S^{-1}q,\\
\|u_N-u_I\|_2^2&=q^{\top}S^{-1}q.
\end{aligned}
$$

**证明。** $u_I=T_IA^{-1}h_I$；$T_Nr-u_I\in\operatorname{ran}T_I$ 与 $u_N-u_I$ 正交，故两项平方误差相加。消去保留块后，$T_NC_J-T_IA^{-1}B$ 的 Gram 阵为 $S$，与 $t$ 的配对向量为 $q$，并与保留块一起张成 $V_N$，所以第二项正是遗漏方向上的投影能量。$\square$

这一分解还给出无需求实际 $A^{-1}$ 的有理上界。定义

$$
\begin{aligned}
\mathcal E_I&=\frac1\ell\sum_{i\in I}
 (|(\widehat A y-h_I)_i|+(F_{II}|y|)_i)^2,\\
\widehat q&=h_J-\widehat B^{\top}y,&d_J&=F_{IJ}^{\top}|y|,\\
\mathcal E_{\mathrm{blk}}&=\mathcal E_I+
 \frac3\sigma\left(\|\widehat q\|_{\ell^2}^2+\|d_J\|_{\ell^2}^2
             +\frac{\beta^2\mathcal E_I}{\ell}\right),\\
\|T_Nr-u_N\|_2^2&\le\mathcal E_{\mathrm{blk}}.
\end{aligned}
$$

确实，$f^{\top}A^{-1}f\le\mathcal E_I$，且 $q=\widehat q+(\widehat B-B)^{\top}y+B^{\top}A^{-1}f$。后三项的平方范数至多 $3(\|\widehat q\|^2+\|d_J\|^2+\beta^2\mathcal E_I/\ell)$，因为 $\|A^{-1}f\|^2\le\mathcal E_I/\ell$；再用 $S^{-1}\preceq\sigma^{-1}I$ 即得。条目误差同时进入 $\ell,\delta_J,\beta^2,\mathcal E_I,d_J$，不能只在保留块计算残差。

在抽象 Gram 算例 $A=D=1$、$B=0$、$h_I=h_J=y=1/2$ 中，保留块残差为零，遗漏能量仍为 $1/4$；它仅说明投影机制，不声称这些数据来自实际 Nyman 基。上述分块条件是充分条件，失败不意味着实际 Gram 奇异。三种认证均为**手工推导，未另经 Lean 核验**；没有给出随维数一致的稳定性、复杂度或原始尖锐试探序列。

若上述任一种有理检查给出 $\mathcal E_N\le\eta_N^2$（全预条件情形取 $\mathcal E_N=U_C/(1-\kappa)$，分块情形取 $\mathcal E_N=\mathcal E_{\mathrm{blk}}$），其中 $0<\eta_N<1/2$ 为有理数，则令 $\widehat u_N=T_Nr$、$\varepsilon_N=\eta_N$ 就满足前述逼近条件，且实际尾矩仍可精确计算：

$$
\gamma_N=a^{\top}r\ge\alpha_N-\eta_N
 \ge\frac12-\eta_N>0.
$$

这里用了 $|\gamma_N-\alpha_N|\le\sqrt{\alpha_N}\eta_N\le\eta_N$。沿用前面的归一化恒等式，可以直接以实际 $\gamma_N$ 替代保守分母 $D_N$；当 $\chi\in\mathcal V$ 时，

$$
\sqrt{R(\widehat B_Nv)}
 \le\left(\sqrt{\frac{\alpha_\infty}{\alpha_N}}
          +\frac{\eta_N}{\gamma_N}\right)\sqrt{R(v)}.
$$

因此，对前述缩放误差下极限有限的试探，沿维数趋于无穷的序列认证 $\mathcal E_{N_j}\to0$ 就足够保留尖锐可达上界，不需要计算 $P_N\chi$。这里没有给出与维数无关的谱隙：$g,\ell,\sigma$ 可能缩小，Gram 包络误差还会被候选系数与换基放大，这些因素均须保留在精度预算中。上述 Gram 残差检验使用有理对数包络；下文对实际零尾基给出无对数的谱隙检验。这些残差与包络公式仍是手工推导，未另经 Lean 核验。

**直接认证归一化尾方向（手工推导）。** 配平只使用 $u_K/\alpha_K$，所以也可直接认证这个方向，而不先逼近未归一化的 $u_K$。在 $1\le K\le N$ 内简记 $T=T_K$、$G=G_K$、$a=a_K$，并令内区间 Gram 矩阵为

$$
H_0=\left[\int_0^1\rho_k(x)\rho_l(x)\,dx\right]_{k,l\le K},
\qquad G=H_0+aa^{\top}.
$$

后一等式精确保留 $(1,\infty)$ 上的公共倒数尾。若 $H_0$ 正定，定义 $x=H_0^{-1}a$、$\nu=a^{\top}x>0$，则

$$
G^{-1}a=\frac{x}{1+\nu},\qquad
\alpha_K=\frac{\nu}{1+\nu},\qquad
w_*:=\frac{u_K}{\alpha_K}=\frac{Tx}{\nu}.
$$

确实，$Gx=(1+\nu)a$，再代入投影公式即可。这也表明 $w_*$ 是 $V_K$ 中尾矩为 $1$ 的唯一最小范数方向：对任意 $a^{\top}b=1$，有 $\|Tb\|_2^2=1+1/\nu+\|Tb-w_*\|_2^2$，因为 $b-x/\nu$ 与 $x$ 在 $H_0$ 内积下正交，且其倒数尾为零。

取有理向量 $r$，只要求实际有理尾矩 $s=a^{\top}r\ne0$；令 $\widehat w=Tr/s$，并任选有理数 $\tau$。写 $e=H_0r-\tau a$，则有精确恒等式

$$
\begin{aligned}
\|\widehat w-w_*\|_2^2
 &=\frac{1}{s^2}\left(e^{\top}H_0^{-1}e
       -\frac{(a^{\top}H_0^{-1}e)^2}{\nu}\right)\\
 &\le\frac{e^{\top}H_0^{-1}e}{s^2}.
\end{aligned}
$$

**证明。** 令 $z=H_0^{-1}e$，则 $r=\tau x+z$、$s=\tau\nu+a^{\top}z$，故 $r/s-x/\nu=(z-(a^{\top}z)x/\nu)/s$。括号内是 $z$ 在 $H_0$ 内积下垂直于 $x$ 的分量。差向量的尾矩为零，因此全空间 Gram 二次型等于内区间二次型；正交分解给出上式。$\square$

这给出完全有理的充分检查。沿用断点包络 $|G-\widehat G|\le E$，令 $\widehat H_0=\widehat G-aa^{\top}$，于是同一个 $E$ 包络内矩阵误差，$\delta_G=\max_i\sum_jE_{ij}$ 也不变。若有理数 $g_0>0$ 满足 $\widehat H_0-(g_0+\delta_G)I\succeq0$（可用精确有理 $LDL^{\top}$ 分解认证），便有 $H_0\succeq g_0I$。定义

$$
\begin{aligned}
U_0&=\sum_i\left(
 |(\widehat H_0r-\tau a)_i|+(E|r|)_i\right)^2,\\
\mathcal D_K&=\frac{U_0}{g_0s^2},&
\|\widehat w-w_*\|_2^2&\le\mathcal D_K.
\end{aligned}
$$

逐项包络先给出 $\|e\|_{\ell^2}^2\le U_0$，再用 $H_0^{-1}\preceq g_0^{-1}I$ 即得。检查不需要计算 $x,\nu$ 或目标矩；$s$ 可以为负。任选 $\tau$ 是因为归一化消去了沿 $x$ 的分量；同时将 $(r,\tau)$ 乘以任意非零有理数，$\widehat w$ 与 $\mathcal D_K$ 都不变。谱隙 $g_0$、系数放大的包络项 $E|r|$ 及实际分母 $s^2$ 仍不可省略。

**只在零尾子空间上认证。** 上述完整内矩阵谱隙可以进一步缩小到配平实际改变的方向。设 $K\ge2$，取列向量构成 $\ker(a^{\top})$ 的一组基的有理矩阵 $Z\in\mathbb Q^{K\times(K-1)}$；因 $a_1=1$，可显式取 $Z_j=e_j-a_je_1$，$2\le j\le K$。令 $b_0=e_1$，只要求受限内矩阵 $A=Z^{\top}H_0Z$ 正定，不要求 $H_0$ 可逆。定义

$$
q=Z^{\top}H_0b_0,\qquad
b_*=b_0-ZA^{-1}q.
$$

于是 $a^{\top}b_*=1$、$Z^{\top}H_0b_*=0$。对任何 $a^{\top}b=1$，写 $b-b_*=Zy$，便有 $\langle Tb_*,T(b-b_*)\rangle=0$：内区间交叉项由驻点方程消去，上尾交叉项由零尾矩消去。因此 $Tb_*$ 是尾矩为 $1$ 的唯一最小范数函数。又因 $\langle u_K,f\rangle=\langle t,f\rangle$ 对每个 $f\in V_K$ 成立，该函数仍是 $w_*=u_K/\alpha_K$，无须完整内矩阵的逆。

对任意上述 $r,s$，令 $h=Z^{\top}H_0r$。由 $r/s-b_*=Zy$ 得 $Ay=h/s$，从而得到精确的全空间误差恒等式

$$
\left\|\frac{Tr}{s}-w_*\right\|_2^2
 =\frac{h^{\top}A^{-1}h}{s^2}.
$$

这里 $Z^{\top}a=0$ 自动消去了残差中的任意 $\tau a$。为在同一个断点包络下认证它，定义有理量

$$
\begin{aligned}
\widehat A&=Z^{\top}\widehat H_0Z,&F_Z&=|Z|^{\top}E|Z|,\\
\delta_Z&=\max_i\sum_j(F_Z)_{ij},\\
\widehat h&=Z^{\top}\widehat H_0r,&d_Z&=|Z|^{\top}E|r|.
\end{aligned}
$$

若有理数 $g_Z>0$ 满足 $\widehat A-(g_Z+\delta_Z)I\succeq0$，精确有理分解便认证 $A\succeq g_ZI$。于是

$$
\begin{aligned}
U_Z&=\sum_i(|\widehat h_i|+(d_Z)_i)^2,&
\mathcal D_K^{\ker}&=\frac{U_Z}{g_Zs^2},\\
\left\|\frac{Tr}{s}-w_*\right\|_2^2&\le\mathcal D_K^{\ker}.
\end{aligned}
$$

证明只需 $|A-\widehat A|\le F_Z$、$|h-\widehat h|\le d_Z$ 和 $A^{-1}\preceq g_Z^{-1}I$。因此后面的配平速率界可将 $\mathcal D_K$ 换成 $\mathcal D_K^{\ker}$；仍须保留换基放大 $|Z|$、候选系数放大 $E|r|$、受限谱隙 $g_Z$ 与实际分母 $s^2$。同时将 $r$ 乘以任意非零有理数不改变方向或误差上界。$K=1$ 时没有零尾方向，所有尾矩非零的候选归一化后都是同一函数，误差直接为零，不使用空矩阵的谱隙或逆。

例如，取抽象 Gram 数据 $a=(1,1/2)^{\top}$、$Z=(-1/2,1)^{\top}$、$H_0=ZZ^{\top}$。完整 $H_0$ 奇异，但 $A=25/16>0$；令 $r=e_1$，则 $s=1$、$h=-5/8$、$b_*=(4/5,2/5)^{\top}$，误差精确为 $1/4$，以 $E=0$、$g_Z=25/16$ 即可认证。这仅说明受限检验可覆盖完整谱隙检验无法覆盖的数据，不声称这些是实际 Nyman 基的内矩阵。以上受约束恒等式和包络界均为**手工推导，未另经 Lean 核验**。

**直接用加权残差认证实际 Nyman 合成。** 对任意自然数 $K$ 和复系数 $d\in\mathbb C^K$，[加权 Gram 下界](lean:D5/S3/Observer/Hilbert/NymanGramLower.synthesis_weighted_gram_lower) 给出

$$
\sum_{k=1}^K |d_k/k|^2
\le (3+\sqrt{2})^2 H_K^2\|T_Kd\|_{L^2((0,\infty),dx)}^2,
\qquad H_K=\sum_{k=1}^K\frac1k .
$$

合成算子为 $T_Kd(x)=\sum_{k=1}^K d_k\{1/(kx)\}$。下文将这条界用于实系数。由 $\sqrt{2}<3/2$ 得 $(3+\sqrt{2})^2=11+6\sqrt{2}<20$，可取有理常数 $20$。

设 $d=r/s-b_*$，其中 $s=a^\top r\ne0$，并取任意有理数 $\tau$。由 $a^\top d=0$ 和 $b_*$ 的约束驻点方程得

$$
\|T_Kd\|_2^2=d^\top H_0d=\frac{d^\top(H_0r-\tau a)}s .
$$

令 $e=H_0r-\tau a$。由于 $r/s$ 和 $b_*$ 的尾矩均为 $1$，对实系数差 $d$ 可用[零尾矩 Gram 下界](lean:D5/S3/Observer/Hilbert/NymanZeroTailJump.zero_tail_weighted_gram_lower)，将上式的 $(3+\sqrt{2})^2$ 换为 $4$。加权柯西–施瓦茨给出 $|d^\top e|\le\|(d_k/k)_k\|_2\|(ke_k)_k\|_2$。代入这一较紧的界，在 $\|T_Kd\|_2>0$ 时约去一份合成范数后平方。合成范数为零时误差界直接成立。由逐项包络 $|H_0-\widehat H_0|\le E$，可取全有理预算

$$
\mathcal D_K^{\mathrm{wt}}=\frac{4H_K^2}{s^2}
\sum_{k=1}^K k^2
\bigl(|(\widehat H_0r)_k-\tau/k|+(E|r|)_k\bigr)^2,
\qquad
\left\|\frac{T_Kr}{s}-w_*\right\|_2^2\le\mathcal D_K^{\mathrm{wt}} .
$$

取 $\tau=K^{-1}\sum_k k(\widehat H_0r)_k$ 可最小化加权中点残差的平方和。这个手工推导适用于实际 Nyman 基，所需输入是矩阵逐项包络、有理候选及其非零尾矩。认证无需换基或另行分解矩阵求谱隙。

**完整除数跳跃的算术 Gram 形式。** 对实际半直线合成的复系数 $c\in\mathbb C^K$，在整数 $m\ge1$ 处读出归一化除数跳跃 $J_m(c)=m^{-1}\sum_{1\le i\le K,\ i\mid m}c_i$。其[完整能量恒等式](https://github.com/the-omega-institute/trureturing/issues/36111)是

$$
\sum_{m=1}^{\infty}|J_m(c)|^2
=\frac{\pi^2}{6}\sum_{i,j=1}^{K}
  \frac{\Re(\overline{c_i}c_j)}{\operatorname{lcm}(i,j)^2}.
$$

展开跳跃模平方后，系数对 $(i,j)$ 恰在 $i,j$ 同时整除 $m$ 时出现。写 $m=\operatorname{lcm}(i,j)u$，每个系数对的逆平方级数都收敛，且等于 $\pi^2/(6\operatorname{lcm}(i,j)^2)$。例如 $c=(1,-1)$ 时，偶数处的跳跃抵消，奇数处保留 $1/m$，所以能量为 $\pi^2/8$。令 $b_i=c_i/i$，并令归一化 Gram 矩阵的元素为 $G_{ij}=\gcd(i,j)^2/(ij)$。完整跳跃能量为 $(\pi^2/6)b^*Gb$。对零尾矩系数，[完整跳跃能量界](lean:D5/S3/Observer/Hilbert/NymanZeroTailJump.zero_tail_jump_energy)给出 $\sum_{m\ge1}|J_m(c)|^2\le4\|T_Kc\|_2^2$。无须任何闭包前提，取 $c=(1,-2)$ 就能排除每个 $C\le2$。其尾矩为零，平方合成范数至多为 $47/60$，前十三项跳跃能量之和已严格大于 $47/30$。若单位区间的指示函数属于正整数伸缩函数族的复线性张成在半直线 $L^2$ 中的闭包，则对每个实数 $C<4$，[跳跃能量下界](lean:D5/S3/Observer/Hilbert/NymanZeroTailJumpSharpness.zero_tail_jump_energy_optimal)给出某个截断 $K$ 上的一组有限零尾矩复系数 $c$，满足 $\sum_{m\ge1}|J_m(c)|^2>C\|T_Kc\|_2^2$。在倒数坐标中，令指标 $M\le j<2M$ 的阶梯值为 $(-1)^j$。这段阶梯的平方范数为 $1/(2M)$，内部跳跃的能量比至少为 $4-8/(M+1)$。闭包前提让同一个零尾矩合成逼近整段阶梯，有限跳跃读数的连续性保留严格不等式。将 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) 代入 [Báez-Duarte 定理 1.1](https://arxiv.org/abs/math/0202141v2)，即得所用的闭包性质。这里的尖锐性针对完整跳跃能量，上一段的残差证书还涉及带权系数恢复。结合 $G$ 的最小特征值下界，可以把跳跃能量界转化为半直线合成的谱下界。

**单个素数幂支撑上的下界。** 固定素数 $p$，并设每个非零 $c_i$ 的指标 $i$ 都是 $p$ 的幂。令 $y_a=J_{p^a}(c)$，其中 $y_{-1}=0$。相邻两个整除掩码作差得到 $c_{p^a}/p^a=y_a-y_{a-1}/p$。取到最后一个支撑指数的有限样本，此前移一位补零的向量范数至多为原样本的范数。因而

$$
\sum_{i=1}^K |c_i/i|^2
\le (1+1/p)^2\sum_{m=1}^{\infty}|J_m(c)|^2
\le 5(1+1/p)^2\|T_Kc\|_{L^2((0,\infty),dx)}^2.
$$

Lean 验证了从带权系数平方和到半直线合成范数的[单素数幂支撑下界](lean:D5/S3/Observer/Hilbert/NymanPrimePowerGram.prime_power_weighted_gram_lower)。证明使用 [Balazard 的对偶向量构造](https://arxiv.org/html/1812.04309v1#Thmprop2)所得的完整跳跃能量界。系数控制常数只取决于 $p$。例如 $p=2$ 时可用 $45/4$。若要将此常数用于上面的加权残差证书，实际误差向量 $d=r/s-b_*$ 也必须满足相同的支撑条件。

**整数幂支撑与正半直线合成。** 对任意整数 $p\ge2$，若 $c_n$ 只在 $p$ 的幂上非零，[Lean 下界](lean:D5/S3/Observer/Hilbert/NymanPowerHalfline.power_synthesis_lower)给出 $\|T_Kc\|_2^2\ge\frac{1}{182}\sum_{n=1}^K |c_n|^2/n$。在倒数坐标 $t=1/x$ 中，令 $q=\lfloor p/2\rfloor p^a$。从 $(q/2,q)$ 上的合成值减去其平移值会消去指数至多为 $a$ 的项，差的平方读出高幂尾和的能量。两族窗口各自不交，尾和作差便恢复带权系数。若实际残差 $d=r/s-b_*$ 满足该支撑条件，代入加权柯西–施瓦茨可用对偶权重 $n$。

固定底数后，分数部分自相关给出最优下界所需的余弦符号。
$$A(\lambda)=\int_0^\infty \{t\}\{\lambda t\}\,\frac{dt}{t^2},\qquad S_p(\theta)=A(1)+2\sum_{k\ge1}p^{k/2}A(p^{-k})\cos(k\theta).$$
将下标 $p^a$ 的合成向量乘以 $p^{a/2}$，其 Gram 条目只依赖指数差 $k=|a-b|$，值为 $p^{k/2}A(p^{-k})$。从 $1$ 和 $1/\lambda$ 处分区积分给出 $A(\lambda)\le\lambda(2+\log(1/\lambda))$（$0<\lambda\le1$），保证余弦级数绝对且一致收敛。[分数部分自相关 §§8–9](https://arxiv.org/html/math/0306251v1#S8) 对整数 $q\ge1$，[互易整数自相关界](lean:D5/S3/Observer/Hilbert/NymanAutocorrelationEnclosure.autocorrelation_integer_enclosure)给出 $qA(1/q)\in[C(q),C(q)+5/(24q)]$，其中 $C(q)=(1-\gamma+\log(2\pi)+\log q)/2$，$\gamma$ 是欧拉常数。积分在 $t=q$ 分成两段。前段为 $q-q\log q+\log(q!)$，Stirling 余项至多为 $1/(12q)$。后段在每个细分区间扣除分数部分的均值，余项至多为 $1/(8q)$。两项误差均非负。取 $q=p^k$，便得到宽度为 $5/(24p^{3k/2})$ 的 Gram 矩阵滞后 $k$ 条目区间。
圆周平均把合成能量写成符号与有限三角多项式模平方的配对，而同模系数生成的几何和能把归一化能量集中到任意指定相位。[最优下界因而等于符号的最小值](lean:D5/S3/Observer/Hilbert/NymanPowerSymbol.power_synthesis_sharp)。对所有整数底 $p\ge2$，[唯一最小相位为 $\pi$](lean:D5/S3/Observer/Hilbert/NymanAllBasePhase.power_synthesis_sharp_at_pi_all_bases)。令 $q=p^k$、$r=p^{-1/2}$。[有符号余项界](lean:D5/S3/Observer/Hilbert/NymanAutocorrelationCorrection.autocorrelation_integer_correction)给出 $0\le\pi^2/(72q)-(qA(1/q)-C(q))\le1/(24q^3)$。对余弦系数的修正项精确求和后，相对 $\pi$ 的增益至少为 $(1+\cos\theta)r^3/20$，奇次余项至多抵消 $(1+\cos\theta)r^3/23$，而对数主项的差非负。设 $B=\log(2\pi)-\gamma$，$M=(B-r)/(1+r)-r\log p/(1+r)^2$。[显式区间](lean:D5/S3/Observer/Hilbert/NymanPhaseEnclosure.symbol_pi_closed_enclosure)将最优常数 $S_p(\pi)$ 界定在 $[M-5r^3/(12(1-r^6)),\,M+5r^6/(12(1-r^6))]$。该常数适用于正半直线上的任意有限截断以及支撑在 $p$ 的幂（含 $p^0$）上的复系数，系数能量的权重为 $1/n$。[Toeplitz 截面的最小特征值](https://ee.stanford.edu/~gray/toeplitz.pdf)

**有限素数支撑下的最优跳跃下界。** 固定有限素数集 $S$。设每个非零 $c_i$ 的下标 $i$ 的素因子都在 $S$ 内，因此即使 $S=\varnothing$，下标 $1$ 仍可使用。完整跳跃能量的[最大下界常数](lean:D5/S3/Observer/Hilbert/NymanSmoothJumpSharpness.smooth_jump_lower_optimal)为

$$
\sum_{m\ge1}|J_m(c)|^2\ge C(S)\sum_{i=1}^K|c_i/i|^2,
\qquad C(S)=\frac{\pi^2}{6}\prod_{p\in S}\frac{p-1}{p+1}.
$$

矩阵元 $G_{ij}$ 按 $p\in S$ 分解为 $p^{-|v_p(i)-v_p(j)|}$ 的乘积。单素数几何核的下界相乘，再限制到实际下标，矩阵不等式仍成立。要逼近等号，取遍下标 $i=\prod_{p\in S}p^{a_p}$，其中 $0\le a_p\le L$。在这些下标上设 $b_i=(-1)^{\sum_{p\in S}a_p}$，其余项取零。此时比值 $b^*Gb/\sum_i|b_i|^2$ 按素数分解为乘积。随 $L$ 增大，每个因子趋于 $(p-1)/(p+1)$。空集的乘积为 $1$，只在下标 $1$ 取非零系数即可达到等号。由跳跃能量的比较式可得 $\|T_Kc\|_2^2\ge (C(S)/5)\sum_i|c_i/i|^2$。这个合成范数不等式的最优常数在此仍待确定。

**实际零尾基的有限阶梯证书。** 固定 $K\ge2$。对显式基 $Z_k=e_k-e_1/k$（$2\le k\le K$），其函数 $\psi_k=\rho_k-\rho_1/k$ 在倒数整数区间上恰为常数：

$$
\begin{aligned}
I_j&=(1/(j+1),1/j),&
v_{j,k}&=\frac jk-\left\lfloor\frac jk\right\rfloor
         =\frac{j\bmod k}{k},\\
\psi_k|_{I_j}&=v_{j,k},&
A_M&=\sum_{j=1}^{M-1}\frac{v_jv_j^{\top}}{j(j+1)},\\
A&=\sum_{j=1}^{\infty}\frac{v_jv_j^{\top}}{j(j+1)},&
0\preceq A-A_M&\preceq\frac{\|\beta\|_{\ell^2}^2}{M}I,
\qquad \beta_k=1-1/k.
\end{aligned}
$$

这里 $j\ge1$、整数 $M\ge1$，$v_j,\beta$ 的指标均为 $2\le k\le K$；$A$ 正是 $Z^{\top}H_0Z$。将两个小数部分展开，$1/x$ 项消去，就得到阶梯值；$x>1$ 时所有 $\psi_k$ 为零。每个区间长度为 $1/[j(j+1)]$，且 $0\le v_{j,k}\le\beta_k$，故该级数绝对收敛。遗漏区间上的二次型非负，并由 Cauchy–Schwarz 和 $\sum_{j=M}^{\infty}1/[j(j+1)]=1/M$ 得到上界；同时逐项有 $|(A-A_M)_{kl}|\le\beta_k\beta_l/M$。

谱隙认证甚至有确定的起点。令 $\mathsf V_K$ 的第 $j$ 行为 $v_j^{\top}$，$1\le j\le K-1$。按 $j=K-1,\ldots,2$ 的顺序将第 $j$ 行换成 $v_j^{\top}-v_{j-1}^{\top}-v_1^{\top}$，得到条目 $-\mathbf1_{k\mid j}$；这些行在列 $2,\ldots,K-1$ 上为对角线 $-1$ 的下三角阵，在第 $K$ 列为零。剩下的首行在第 $K$ 列为 $1/K$，所以 $\det\mathsf V_K=1/K$。因此 $A_K$ 已正定，且完全有理的下界为

$$
\begin{aligned}
A_M&\succeq A_K\succeq g_K^{\mathrm{step}}I
\quad(M\ge K),&
g_K^{\mathrm{step}}
 &=\frac{1}{K(K-1)\|\mathsf V_K^{-1}\|_{\mathrm F}^2}>0.
\end{aligned}
$$

确实，$y^{\top}A_Ky\ge\|\mathsf V_Ky\|_{\ell^2}^2/[K(K-1)]$，再用 $\|y\|_{\ell^2}\le\|\mathsf V_K^{-1}\|_{\mathrm F}\|\mathsf V_Ky\|_{\ell^2}$ 即得。也可对某个 $M\ge K$ 直接以有理 $LDL^{\top}$ 分解认证更大的 $g>0$，只需 $A_M-gI\succeq0$；这里无需对数区间或谱隙的包络扣除。例如实际 $K=3$ 的数据为

$$
A_3=\begin{pmatrix}1/8&1/12\\1/12&7/54\end{pmatrix}.
$$

$A_3-I/24$ 的 $LDL^{\top}$ 枢轴恰为 $1/12,1/216$，所以 $g=1/24$ 是实际零尾基的有效谱隙下界。这些值并非抽象替代模型。

**在逆能量中保留遗漏 Gram 正性。** 截断误差的平方无需先用欧氏范数控制。取整数 $M\ge K$、$P\ge1$，以及满足 $A_K\succeq gI$ 的正有理数 $g$。设 $q=Z^{\top}H_0e_1$，有理锚点近似满足逐项界 $|q-\widehat q|\le\beta/P$；下文的锚点级数提供这种包络。定义

$$
\begin{aligned}
B&=\|\beta\|_{\ell^2}^2,& R_M&=A-A_M,&
\theta_M&=\frac{B}{gM},\\
y&=-A_M^{-1}\widehat q,& r&=e_1+Zy,& a^{\top}r&=1,\\
\mathcal F_M&=y^{\top}A_My
 =\widehat q^{\top}A_M^{-1}\widehat q.
\end{aligned}
$$

有限方程与 $\mathcal F_M$ 都可精确用有理数计算。受约束误差恒等式给出更紧的有理证书

$$
\begin{aligned}
\|Tr-w_*\|_2^2&\le\mathcal D_K^{\mathrm{pos}},\\
\mathcal D_K^{\mathrm{pos}}
 &=\frac{2\mathcal F_M\theta_M^2}{1+\theta_M}
   +\frac{2B}{gP^2}.
\end{aligned}
$$

为证明此式，令 $C_M=A_M^{-1/2}R_MA_M^{-1/2}$，则 $0\preceq C_M\preceq\theta_MI$。对 $u\ge0$，函数 $u^2/(1+u)$ 递增，因而有限维谱分解给出

$$
\begin{aligned}
R_MA^{-1}R_M
 &=A_M^{1/2}C_M(I+C_M)^{-1}C_MA_M^{1/2}\\
 &\preceq\frac{\theta_M^2}{1+\theta_M}A_M.
\end{aligned}
$$

这个合同变换不要求 $R_M$ 与 $A_M$ 交换。又有 $q+Ay=(q-\widehat q)+R_My$、$A^{-1}\preceq g^{-1}I$，在 $A^{-1}$ 内积中使用平方和界即可得到证书。锚点舍入项始终保留。

有限矩阵本身还能收紧两个误差项。谱隙只提供统一上界 $1/g$；已经计算的逆矩阵给出另一个完全有理的上界。令

$$
\begin{aligned}
\tau_M&=\Tr(A_M^{-1}),&
u_M&=\min\{1/g,\tau_M\},&
\vartheta_M&=\frac{Bu_M}{M},\\
\mathcal E_M^{\mathrm{tr}}
 &=\frac{2\mathcal F_M\vartheta_M^2}{1+\vartheta_M}
   +\frac{2Bu_M}{P^2}.&&
\end{aligned}
$$

正定矩阵的最大特征值不超过其迹，因此 $A^{-1}\preceq A_M^{-1}\preceq u_MI$。结合 $R_M\preceq(B/M)I$，便有 $C_M\preceq\vartheta_MI$。在同一个逆能量证明中分别使用这两个界，得到 $\|Tr-w_*\|_2^2\le\mathcal E_M^{\mathrm{tr}}\le\mathcal D_K^{\mathrm{pos}}$；后一不等式由 $u_M\le1/g$ 和上述标量函数的单调性推出。这里没有把 $\Tr(A_M^{-1})$ 当作最大特征值的精确值。

固定同一个 $P,\widehat q$ 后，这个更紧的证书仍随 $M\ge K$ 单调不增。确实，$A_{M+1}\succeq A_M$ 使逆矩阵按半正定序递减，故 $\tau_M$、$u_M$ 与 $\mathcal F_M$ 都非负且不增；$\vartheta_M$ 也不增。迹还可逐区间精确更新。令 $\omega_M=1/[M(M+1)]$，对 $A_{M+1}=A_M+\omega_Mv_Mv_M^{\top}$ 的秩一逆公式直接相乘验证并取迹，得

$$
\tau_{M+1}=\tau_M-
\frac{\omega_M\|A_M^{-1}v_M\|_{\ell^2}^2}
 {1+\omega_Mv_M^{\top}A_M^{-1}v_M}.
$$

分母至少为 $1$，所以零留数向量也适用。实际 $K=3$、$g=1/24$ 的下一个截断给出

$$
A_4=\begin{pmatrix}7/48&1/12\\1/12&7/54\end{pmatrix},
\qquad u_4=\tau_4=\frac{714}{31}<24=\frac1g.
$$

有限停止同样有显式保证。给定正有理精度 $\eta$，先选整数 $P\ge1$ 使 $\Delta_{\mathrm{tr}}:=\eta^2-2Bu_K/P^2>0$，再固定一个满足锚点包络的有理 $\widehat q$。因为 $u_M\le u_K$、$\mathcal F_M\le\mathcal F_K$ 及 $x^2/(1+x)\le x^2$，任何满足 $M\ge K$、$M^2\ge2\mathcal F_KB^2u_K^2/\Delta_{\mathrm{tr}}$ 的整数截断都使 $\mathcal E_M^{\mathrm{tr}}\le\eta^2$。这保证逐区间检验必在有限步内停止，包括 $\mathcal F_K=0$ 时从起点就满足容差的情形。单调的是可计算的证书，实际方向误差不必单调；改变锚点时也须重新论证。此处仍为**手工推导，未另经 Lean 核验**。

**用有理对角上界保留锚点误差盒。** 标量项仍会丢失各坐标的误差宽度。固定同一个 $\widehat q$ 和有理半宽向量 $0\le\varepsilon\le\beta/P$，满足 $|q-\widehat q|\le\varepsilon$。记 $n=K-1$、$D_\varepsilon=\operatorname{diag}(\varepsilon)$，并令

$$
\begin{aligned}
S_M&=D_\varepsilon A_M^{-1}D_\varepsilon,\\
d_{M,i}&=(S_M)_{ii}+\sum_{j\ne i}|(S_M)_{ij}|,&
c_M&=\sum_i d_{M,i}.
\end{aligned}
$$

这些量均为有理数。任意有理向量 $d$ 若满足 $\operatorname{diag}(d)\succeq S_M$，便给出整个误差盒上的上界 $\delta^{\top}A_M^{-1}\delta\le\sum_i d_i$（$|\delta|\le\varepsilon$）。确实，可写 $\delta=D_\varepsilon x$、$|x_i|\le1$；零半宽坐标取 $x_i=0$。半正定序保证 $d_i\ge(S_M)_{ii}\ge0$，于是 $x^{\top}S_Mx\le\sum_i d_ix_i^2\le\sum_i d_i$。上述行和构造总是可行，因为

$$
x^{\top}\bigl(\operatorname{diag}(d_M)-S_M\bigr)x
=\sum_{i<j}|(S_M)_{ij}|
 \bigl(x_i-\operatorname{sgn}((S_M)_{ij})x_j\bigr)^2\ge0.
$$

已知逆矩阵后，构造它只需 $O(n^2)$ 次有理运算，无须枚举 $2^n$ 个符号顶点。它是上界，不保证等于盒上最大值；其他经有理半正定检验的对角上界也可参与取最小值。

必须同时保存早先的可行上界。虽然 $S_{M+1}\preceq S_M$，重新计算的 $c_M$ 未必不增：抽象三维例子 $S_0=I_3$、$S_1=I_3-\mathbf1\mathbf1^{\top}/9$ 满足 $0\preceq S_1\preceq S_0$，但行和总量从 $3$ 增至 $10/3$。这不是实际 Nyman 数据。对实际序列定义

$$
\begin{aligned}
h_M&=\min\left\{u_M\|\varepsilon\|_{\ell^2}^2,
                   \min_{K\le L\le M}c_L\right\},\\
\mathcal E_M^{\mathrm{diag}}
 &=\frac{2\mathcal F_M\vartheta_M^2}{1+\vartheta_M}+2h_M.
\end{aligned}
$$

每个旧的 $\operatorname{diag}(d_L)$ 仍支配 $S_M$，因为 $S_M\preceq S_L$；标量矩阵 $u_MI$ 也支配 $A_M^{-1}$。因此 $\delta=q-\widehat q$ 满足 $\delta^{\top}A^{-1}\delta\le\delta^{\top}A_M^{-1}\delta\le h_M$。在原来的逆能量证明中仅替换锚点项，便得到

$$
\begin{aligned}
\|Tr_M-w_*\|_2^2&\le\mathcal E_M^{\mathrm{diag}}
 \le\mathcal E_M^{\mathrm{tr}},\\
\mathcal E_{M+1}^{\mathrm{diag}}&\le\mathcal E_M^{\mathrm{diag}}.
\end{aligned}
$$

这里 $r_M=e_1-ZA_M^{-1}\widehat q$，始终满足 $a^{\top}r_M=1$。第二行由 $h_M$、$\mathcal F_M$ 与 $\vartheta_M$ 都非负且不增得到；保存历史最小值只需逐步更新一个数。令 $h_\infty=\inf_{M\ge K}h_M$，证书趋于 $2h_\infty$，不声称该极限等于实际锚点能量。若 $\Delta_{\mathrm{diag}}:=\eta^2-2h_K>0$，则

$$
M\ge K,\qquad
M^2\ge\frac{2\mathcal F_KB^2u_K^2}{\Delta_{\mathrm{diag}}}
\quad\Longrightarrow\quad
\mathcal E_M^{\mathrm{diag}}\le\eta^2.
$$

证明只用 $h_M\le h_K$ 与截断项至多 $2\mathcal F_KB^2u_K^2/M^2$。原先选择 $2Bu_K/P^2<\eta^2$ 已足以保证严格余量；$\mathcal F_K=0$ 时起点即通过。保证的是有限停止及每步构造上界的有理运算次数，不是整个算法关于精度位长的多项式复杂度。

实际 $K=3,M=4$ 且 $\varepsilon=\beta/P$ 时，$S_4=(31P^2)^{-1}\begin{pmatrix}84&-72\\-72&168\end{pmatrix}$。上述构造给出 $d_4=(156,240)^{\top}/(31P^2)$，故 $c_4=396/(31P^2)<2975/(186P^2)=Bu_4/P^2$；这个二维例子在 $x=(1,-1)^{\top}$ 取等，一般维数未必如此。这些仍是**手工推导，未另经 Lean 核验**。

因 $\theta_M^2/(1+\theta_M)\le\min\{\theta_M^2,\theta_M\}$，遗漏能量相对谱隙小时得到二次界，粗截断时则得到线性界。预算直接使用实际计算的 $\mathcal F_M$；若有理检验给出 $\mathcal F_M\le4$，截断项便至多 $8\theta_M^2/(1+\theta_M)$。比如在一维抽象模型 $A_M=g$、$R_M=g\theta_M$ 中，上述矩阵不等式取等号；这只说明该矩阵估计的锐性，并不声称实际 Nyman 数据取等。配平误差预算可直接取 $\mathcal D_K=\mathcal D_K^{\mathrm{pos}}$。这些仍是**手工推导，未另经 Lean 核验**。

**逐区间更新与单调停止证书。** 这个正性预算允许根据已经算出的能量选择截断位置。固定 $K,g,P$ 及同一个满足上述包络的有理向量 $\widehat q$，随整数 $M\ge K$ 变化，将有限解与归一化系数写为 $y_M=-A_M^{-1}\widehat q$、$r_M=e_1+Zy_M$。每增加一个区间，只给 Gram 矩阵添上一项秩至多一的半正定矩阵。记

$$
\begin{aligned}
\omega_M&=\frac1{M(M+1)},& \mathsf J_M&=A_M^{-1},&
\ell_M&=v_M^{\top}\mathsf J_Mv_M\ge0,\\
A_{M+1}&=A_M+\omega_Mv_Mv_M^{\top},\\
\mathsf J_{M+1}&=\mathsf J_M-
 \frac{\omega_M\mathsf J_Mv_Mv_M^{\top}\mathsf J_M}{1+\omega_M\ell_M},\\
y_{M+1}&=y_M-
 \frac{\omega_M(v_M^{\top}y_M)\mathsf J_Mv_M}{1+\omega_M\ell_M},\\
\mathcal F_{M+1}&=\mathcal F_M-
 \frac{\omega_M(v_M^{\top}y_M)^2}{1+\omega_M\ell_M}.
\end{aligned}
$$

将逆矩阵候选式乘以 $A_{M+1}$ 即得到单位阵；分母至少为 $1$，无需额外的可逆性检验。右乘 $-\widehat q$ 得到解的更新式，再取 $\widehat q$ 的二次型得到能量更新式。因此一次精确有理分解 $A_K$ 后，所有更新只需有理运算，且 $0\le\mathcal F_{M+1}\le\mathcal F_M\le\mathcal F_K$；当 $v_M=0$ 时公式仍成立。令

$$
\begin{aligned}
c_P&=\frac{2B}{gP^2},&
\mathcal U_M&=\frac{2\mathcal F_M\theta_M^2}{1+\theta_M}+c_P,\\
\|Tr_M-w_*\|_2^2&\le\mathcal U_M,&
\mathcal U_{M+1}&\le\mathcal U_M,&
\lim_{M\to\infty}\mathcal U_M&=c_P.
\end{aligned}
$$

误差界就是前面的 $\mathcal D_K^{\mathrm{pos}}$。单调性来自两个非负因子 $\mathcal F_M$ 与 $\theta_M^2/(1+\theta_M)$ 均非增；极限则由 $\mathcal F_M\le\mathcal F_K<\infty$ 与 $\theta_M\to0$ 得到。固定锚点近似是能量递减论证的前提；更换 $\widehat q$ 时必须重新计算证书。

给定有理容差 $\eta>0$，先选整数 $P\ge1$ 使 $c_P<\eta^2$，再用下文的有限包络过程生成并固定 $\widehat q$。从 $M=K$ 开始更新，在 $\mathcal U_M\le\eta^2$ 时停止。这个有理比较必在有限步内成功：记 $\Delta=\eta^2-c_P>0$，则

$$
\begin{aligned}
0\le\mathcal U_M-c_P
 &\le\frac{2\mathcal F_KB^2}{g^2M^2},\\
M\ge K,\qquad
M^2&\ge\frac{2\mathcal F_KB^2}{g^2\Delta}
\quad\Longrightarrow\quad\mathcal U_M\le\eta^2.
\end{aligned}
$$

若 $\mathcal F_K=0$，初始检查已经成功。每个候选始终满足 $a^{\top}r_M=1$，停止时可在配平界中取 $\mathcal D_K=\mathcal U_M$。递减的是可核算的上界；没有断言实际误差单调或等于该上界。这个逐区间算法没有给出关于精度位数的多项式复杂度，后文的按周期求和构造另行处理该问题。更新与停止论证均为**手工推导，未另经 Lean 核验**。

**保留锚点误差盒的方向。** 同一个逐项包络还包含被标量范数界丢弃的方向信息。固定上述 $\widehat q$ 及有理向量 $0\le\varepsilon\le\beta/P$，满足 $|q-\widehat q|\le\varepsilon$；原有包络允许直接取 $\varepsilon=\beta/P$。记 $D_\varepsilon=\operatorname{diag}(\varepsilon_2,\ldots,\varepsilon_K)$，定义

$$
\begin{aligned}
\mathcal E_M^{\mathrm{box}}
 &=\max_{\sigma\in\{-1,1\}^{K-1}}
 (D_\varepsilon\sigma)^{\top}\mathsf J_M(D_\varepsilon\sigma)\\
 &=\max_{|e|\le\varepsilon}e^{\top}\mathsf J_Me,\\
0\le\mathcal E_M^{\mathrm{box}}
 &\le\min\{g^{-1},\operatorname{tr}\mathsf J_M\}
       \|\varepsilon\|_{\ell^2}^2
 \le\frac{B}{gP^2}.
\end{aligned}
$$

第二个等号来自二次型对每个坐标的凸性：固定其余坐标，把该坐标移到两个端点之一，总可使值不减；依次处理全部坐标便到达顶点。零宽坐标也适用。上界来自 $0\prec\mathsf J_M\preceq g^{-1}I$ 及正定矩阵的最大特征值不超过其迹。故有限个有理顶点值给出整个误差盒上的精确最大值；相反顶点同值，只需检查 $2^{K-2}$ 个符号选择。这个数量仍随维数指数增长。

令 $\delta=q-\widehat q$。由 $A^{-1}\preceq\mathsf J_M$ 得 $\delta^{\top}A^{-1}\delta\le\mathcal E_M^{\mathrm{box}}$。在原逆能量论证中只替换锚点项，便得到

$$
\begin{aligned}
\|Tr_M-w_*\|_2^2&\le\mathcal U_M^{\mathrm{box}},\\
\mathcal U_M^{\mathrm{box}}
 &=\frac{2\mathcal F_M\theta_M^2}{1+\theta_M}
   +2\mathcal E_M^{\mathrm{box}}
 \le\mathcal U_M,\\
\mathcal E_{M+1}^{\mathrm{box}}&\le\mathcal E_M^{\mathrm{box}},&
\mathcal U_{M+1}^{\mathrm{box}}&\le\mathcal U_M^{\mathrm{box}}.
\end{aligned}
$$

这里仍用 $\theta_M=B/(gM)$。顶点、误差盒和锚点均固定时，$\mathsf J_{M+1}\preceq\mathsf J_M$ 使每个顶点值非增，故其最大值非增；再结合前面的 $\mathcal F_M$ 与截断因子单调性即得最后一式。又因 $A_M\to A$、逆矩阵一致有界，有限个顶点值的极限给出 $\mathcal E_M^{\mathrm{box}}\downarrow\max_{|e|\le\varepsilon}e^{\top}A^{-1}e$；于是 $\mathcal U_M^{\mathrm{box}}$ 收敛到这个最大值的两倍。精确性针对整个认证误差盒，实际锚点误差可以更小。

有限停止也保留有理预算。若 $\Delta_{\mathrm{box}}=\eta^2-2\mathcal E_K^{\mathrm{box}}>0$，则

$$
M\ge K,\qquad
M^2\ge\frac{2\mathcal F_KB^2}{g^2\Delta_{\mathrm{box}}}
\quad\Longrightarrow\quad
\mathcal U_M^{\mathrm{box}}\le\eta^2.
$$

确实，截断项至多 $2\mathcal F_KB^2/(g^2M^2)$，而锚点项至多 $2\mathcal E_K^{\mathrm{box}}$。原有 $c_P<\eta^2$ 已保证这个严格余量，也可直接检验更宽松的盒条件。$\mathcal F_K=0$ 时初始检查即可成功；所有候选仍精确满足 $a^{\top}r_M=1$。

坐标盒还会丢掉锚点计算本身的相关性：同一个对数误差沿整个向量 $v_j$ 传播，不能在各坐标分别选择符号。为保留这种信息，固定独立于 Gram 截断 $M$ 的锚点截断 $J\ge2$，并取有理数 $m_j,h_j$，满足 $h_j\ge0$ 和 $|\log((j+1)/j)-m_j|\le h_j$。后文的正项级数给出这些区间。记 $n=K-1$、$r=J-1+n$，定义

$$
\begin{aligned}
\widehat q
 &=\sum_{j=1}^{J-1}v_j\left(m_j-\frac1{j+1}\right)
      +\frac\beta{2J},\\
U&=\begin{bmatrix}h_1v_1&\cdots&h_{J-1}v_{J-1}
                   &\operatorname{diag}(\beta/(2J))\end{bmatrix},\\
\mathcal Z&=\{Ux:x\in\mathbb R^r,\ |x|\le\mathbf1\},&
\varepsilon&=|U|\mathbf1.
\end{aligned}
$$

这里 $U\in\mathbb Q^{n\times r}$；$|U|$ 逐项取绝对值。锚点级数的遗漏向量 $Q_J$ 满足 $0\le Q_J\le\beta/J$，所以减去其中点 $\beta/(2J)$ 后，由 $U$ 的最后 $n$ 列包住。每个保留对数的误差由其对应的一列包住，故 $q-\widehat q\in\mathcal Z\subseteq\{e:|e|\le\varepsilon\}$。集合 $\mathcal Z$ 是线段和，称为 zonotope。它保留了这些对数误差的共享方向；没有断言其中每一点都能由实际对数和遗漏尾部实现。若仍需 $\varepsilon\le\beta/P$，先取 $J\ge P$，再使 $h_j\le1/[2P(J-1)]$ 即可，因为 $v_j\le\beta$。

在整个 Gram 更新过程中固定 $J,m_j,h_j,\widehat q,U$。相同的坐标凸性论证现在作用于生成元参数，给出

$$
\begin{aligned}
\mathcal E_M^{\mathrm{corr}}
 &=\max_{\sigma\in\{-1,1\}^r}
       (U\sigma)^{\top}\mathsf J_M(U\sigma)
   =\max_{e\in\mathcal Z}e^{\top}\mathsf J_Me,\\
(q-\widehat q)^{\top}A^{-1}(q-\widehat q)
 &\le\mathcal E_M^{\mathrm{corr}}\le\mathcal E_M^{\mathrm{box}},&
\mathcal E_{M+1}^{\mathrm{corr}}&\le\mathcal E_M^{\mathrm{corr}},\\
\mathcal E_M^{\mathrm{corr}}
 &\downarrow\max_{e\in\mathcal Z}e^{\top}A^{-1}e.
\end{aligned}
$$

确实，正半定二次型对每个生成元参数都是凸函数，其最大值可取在参数盒的符号顶点；$U$ 无需满秩，零列也适用。集合包含关系给出盒比较，逆矩阵序给出每个顶点值的单调性，有限个顶点值与 $A_M^{-1}\to A^{-1}$ 给出极限。故在上述逆能量证书中用 $\mathcal E_M^{\mathrm{corr}}$ 替换锚点项 $\mathcal E_M^{\mathrm{box}}$，保留相应的误差界、单调性与严格余量下的有限停止论证。这些最大值均为有理数，但枚举 $2^r$ 个生成元符号可能比枚举坐标盒顶点更昂贵；此处没有多项式复杂度断言。若改变锚点或逐项截取其中点，须重新构造误差集合。

改进可发生在实际 Nyman 数据上。取 $K=3$、$J=2$；正项级数的一项截断给出 $2/3\le\log2\le25/36$，故取 $m_1=49/72$、$h_1=1/72$，得到

$$
\begin{aligned}
\widehat q&=\begin{pmatrix}31/144\\49/216\end{pmatrix},&
U&=\begin{pmatrix}1/144&1/8&0\\1/216&0&1/6\end{pmatrix},&
\varepsilon&=\begin{pmatrix}19/144\\37/216\end{pmatrix},\\
\mathcal E_4^{\mathrm{corr}}&=\frac{2401}{2976}
 <\frac{7691}{8928}=\mathcal E_4^{\mathrm{box}}.
\end{aligned}
$$

这里的盒使用同一个中点与 $\varepsilon$，且 $\varepsilon\le\beta/3$。代入下文列出的实际 $\mathsf J_4$，共享对数的 $8$ 个生成元符号中，$(1,1,-1)$ 给出最大值；坐标盒的最大值在相反符号处取得，二者相差 $61/1116$。这个严格比较是两个认证误差集合的比较，没有确定未知的实际锚点误差，也不构造达到锐常数的原始试探序列。以上相关包络均为**手工推导，未另经 Lean 核验**。

实际 $K=3,M=4$ 时，由留数阶梯矩阵可精确算得 $\mathsf J_4=\frac1{31}\begin{pmatrix}336&-216\\-216&378\end{pmatrix}$。取 $\varepsilon=(1/2,2/3)^{\top}/P$，最大值在相反符号处取得，给出 $\mathcal E_4^{\mathrm{box}}=396/(31P^2)$，严格小于标量界 $\min\{24,714/31\}B/P^2=2975/(186P^2)$。这里矩阵来自实际 Nyman 基；计算没有把未知的实际锚点误差当作有理数。这些盒上界与停止结论均为**手工推导，未另经 Lean 核验**。

**消去固定误差盒的二倍放大。** 上述极限中的因子 $2$ 来自把两个残差直接作平方和估计。保留 $A=A_M+R_M$ 的分解，可以将锚点误差与遗漏能量分开而不放大。令 $\delta=q-\widehat q$、$z=A^{-1}(\delta+R_My_M)$。直接展开两个非负平方，得

$$
\begin{aligned}
&\delta^{\top}\mathsf J_M\delta+y_M^{\top}R_My_M
 -(\delta+R_My_M)^{\top}A^{-1}(\delta+R_My_M)\\
&\quad=(\delta-A_Mz)^{\top}\mathsf J_M(\delta-A_Mz)
 +(y_M-z)^{\top}R_M(y_M-z)\ge0.
\end{aligned}
$$

这里 $R_M$ 可以奇异，也不要求它与 $A_M$ 交换。受约束误差恒等式与 $q+Ay_M=\delta+R_My_M$ 给出左侧第三项就是实际方向误差。又由 $\mathsf J_M\preceq u_MI$ 及 $R_M\preceq(B/M)I$ 得 $R_M\preceq\vartheta_M A_M$，故

$$
\begin{aligned}
\mathcal S_M^{\mathrm{box}}
 &=\mathcal E_M^{\mathrm{box}}+\vartheta_M\mathcal F_M,&
\mathcal V_M^{\mathrm{box}}
 &=\min\{\mathcal U_M^{\mathrm{box}},\mathcal S_M^{\mathrm{box}}\},\\
\|Tr_M-w_*\|_2^2
 &\le\mathcal V_M^{\mathrm{box}}\le\mathcal U_M^{\mathrm{box}},&
\mathcal V_{M+1}^{\mathrm{box}}&\le\mathcal V_M^{\mathrm{box}},\\
\lim_{M\to\infty}\mathcal V_M^{\mathrm{box}}
 &=\mathcal E_\infty^{\mathrm{box}}
 :=\max_{|e|\le\varepsilon}e^{\top}A^{-1}e.
\end{aligned}
$$

单调性来自 $\mathcal E_M^{\mathrm{box}}$、$\vartheta_M$ 与 $\mathcal F_M$ 均非负且非增。因 $\vartheta_M\to0$、$\mathcal F_M\le\mathcal F_K$，新分支收敛到 $\mathcal E_\infty^{\mathrm{box}}$；与原分支取最小值保留其截断项的二次界，包括零宽误差盒。实际误差则收敛到 $\delta^{\top}A^{-1}\delta$：$y_M\to-A^{-1}\widehat q$，在精确误差恒等式中取极限即可。因此 $\mathcal E_\infty^{\mathrm{box}}$ 是固定盒内允许扰动的精确最坏极限，不是实际锚点误差的下界。

有限停止所需的锚点余量也随之放宽。对任意已算出的 $M_0\ge K$，若有理容差 $\eta>0$ 满足 $\Delta_0:=\eta^2-\mathcal E_{M_0}^{\mathrm{box}}>0$，则

$$
\begin{aligned}
M\ge M_0,\qquad
M&\ge\frac{Bu_{M_0}\mathcal F_{M_0}}{\Delta_0}
\quad\Longrightarrow\quad\mathcal V_M^{\mathrm{box}}\le\eta^2.
\end{aligned}
$$

确实，$\mathcal S_M^{\mathrm{box}}\le\mathcal E_{M_0}^{\mathrm{box}}+Bu_{M_0}\mathcal F_{M_0}/M$。若 $\mathcal F_{M_0}=0$，起点已经成功。只要 $\eta^2>\mathcal E_\infty^{\mathrm{box}}$，总有这样的有限 $M_0$，所以逐区间检验必停止；从 $M_0=K$ 出发的充分精度条件只需 $B/(gP^2)<\eta^2$。锚点与误差盒须全程固定，且每个候选仍精确满足 $a^{\top}r_M=1$。

实际 $K=3$ 的例子可取 $P=16$、$\widehat q=(1/7,1/7)^{\top}$ 与 $\varepsilon=\beta/16$；下文的对数包络取 $J=32,m=3$，用有理数即可验证该锚点包络。上述 $M_0=4$ 的矩阵给出 $\mathcal F_4=282/1519$、$\mathcal E_4^{\mathrm{box}}=99/1984$。取 $\eta=1/4$，新余量为 $25/1984>0$，旧条件 $\eta^2>2\mathcal E_4^{\mathrm{box}}$ 则不成立。新预算为 $M\ge51136/217$，故整数 $M\ge236$ 已保证达到容差；这不是最早停止位置的断言。以上分解、极限与停止结论均为**手工推导，未另经 Lean 核验**。

**按截断位置修正遗漏矩阵。** 固定一对指标 $k,l$，取周期 $p=\operatorname{lcm}(k,l)$，置 $f_j=v_{j,k}v_{j,l}$，令 $\mu$ 为其周期均值。从第一个遗漏单元 $j=M$ 起，定义

$$
\begin{aligned}
S_m&=\sum_{i=0}^{m-1}(f_{M+i}-\mu),&
D_M&=\frac1p\sum_{m=1}^p S_m,\\
E_M&=\max_{0\le m\le p}\left|\sum_{r=1}^m(S_r-D_M)\right|,&
(\widehat R_M)_{kl}&=\frac{\mu}{M}+\frac{D_M}{M(M+1)}.
\end{aligned}
$$

对每个整数 $M\ge1$，[遗漏 Gram 尾项定理](lean:D5/S3/Observer/Hilbert/NymanGramTailPhase.actual_gram_tail_bound) 给出

$$
\left|(R_M)_{kl}-(\widehat R_M)_{kl}\right|
\le e_{kl}:=\frac{2E_M}{M(M+1)(M+2)}.
$$

两次中心化使两个前缀和每隔 $p$ 步复位。对单元质量 $1/[j(j+1)]$ 两次分部求和，误差因子是首次差分的首项 $2/[M(M+1)(M+2)]$。每对指标只需一个周期的数据。

令 $\eta=\max_k\sum_l e_{kl}$。对称误差矩阵的算子范数不超过最大绝对行和，因此 $R_M\preceq\widehat R_M+\eta I$。若有理验证给出 $\widehat R_M+\eta I\preceq\theta A_M$，上文的逆能量证书可用这个 $\theta$ 代入。这一步是书面推导。锚点交叉矩由下文另行包络。

上述**受限谱隙检验**与固定锚点后的更新无须对数。驻点方程中的锚点交叉矩仍须包络：对 $q=Z^{\top}H_0e_1$，逐区间积分给出

$$
\begin{aligned}
q&=\sum_{j=1}^{\infty}v_j
 \left(\log\frac{j+1}{j}-\frac1{j+1}\right),\\
0&\le q-\sum_{j=1}^{M-1}v_j
 \left(\log\frac{j+1}{j}-\frac1{j+1}\right)
 \le\frac\beta M.
\end{aligned}
$$

第二行按逐项解释。记 $Q_{M,k}=\int_0^{1/M}\psi_k\rho_1$，$w_j=\int_0^1 t/(j+t)^2\,dt$。倒数单元 $j$ 上的锚点因子为 $t=\{1/x\}$，所以 $Q_{M,k}=\sum_{j\ge M}v_{j,k}w_j$。沿用上文 $\mu,S_m,D_M,E_M$ 的定义，此处取 $f_j=v_{j,k}$、周期 $p=k$。由 $w_j=\log((j+1)/j)-1/(j+1)$ 可得权重尾和 $H_M-\log M-\gamma$，其中 $H_M$ 为第 $M$ 个调和数，$\gamma$ 为欧拉常数。对整数 $M\ge1$ 和坐标 $2\le k\le K$，两次分部求和给出 Lean 已验证的[锚点余项界](lean:D5/S3/Observer/Hilbert/NymanAnchorTailPhase.actual_anchor_tail_bound)。

$$
\left|Q_{M,k}-\mu(H_M-\log M-\gamma)-D_Mw_M\right|
 \le E_M(w_M-w_{M+1}).
$$

取 $c_M=(2M)^{-1}-(12M^2)^{-1}$ 与 $b_M=(2M^2)^{-1}-2/(3M^3)$ 可得有理区间。[双伽马函数展开及其余项](https://dlmf.nist.gov/5.11#ii.p1)给出 $c_M$ 的误差至多 $1/(120M^4)$。在 $z=t/M$ 时，将 $0\le(1+z)^{-2}-(1-2z)\le3z^2$ 乘以 $t/M^2$ 后积分，得到 $b_M$ 的误差至多 $3/(4M^4)$。由核函数的差得到 $0\le w_M-w_{M+1}\le M^{-3}$。相应的书面估计为

$$
\left|Q_{M,k}-(\mu c_M+D_Mb_M)\right|
 \le \frac{E_M}{M^3}+\frac{\mu/120+3|D_M|/4}{M^4}.
$$

把这个区间与 $[0,\beta_k/M]$ 取交。固定 $k>1$ 时，该遗漏尾项区间的上端点与 $\beta_k/M$ 的比值趋于 $1/4$。有限误差界保留依赖截断位置的常数。将遗漏尾项区间与保留单元的有理区间相加，得到有理中点 $\widehat q$ 和半宽 $\varepsilon$，满足 $|q-\widehat q|\le\varepsilon$。当各半宽至多为 $\beta_k/P$ 时，可将它们用于上面的锚点误差盒，并在逐单元更新 Gram 矩阵时固定中点与误差盒。对候选 $r$ 的实际非零尾矩 $s$，写 $r/s=e_1+Zy$，即 $y_k=r_k/s$。取上述任一 $g$，定义

$$
\begin{aligned}
\widehat z&=\widehat q+A_My,&
d&=\varepsilon+\frac{\beta(\beta^{\top}|y|)}M,\\
\mathcal D_K^{\mathrm{step}}
 &=\frac1g\sum_{k=2}^K(|\widehat z_k|+d_k)^2,&
\left\|\frac{Tr}s-w_*\right\|_2^2&\le\mathcal D_K^{\mathrm{step}}.
\end{aligned}
$$

这是前述精确恒等式的直接应用：$h/s=q+Ay$，而 $|q+Ay-\widehat z|\le d$、$A^{-1}\preceq g^{-1}I$。因此可用实际阶梯值认证谱隙，仅对锚点矩使用对数包络；遗漏区间、候选系数及实际归一化分母仍进入误差预算。下文的受限系数预算也可取 $Q_0=1$、$g_Z=g$，并将 $\mathcal D_K^{\ker}$ 换成 $\mathcal D_K^{\mathrm{step}}$。这些有限矩阵与方向误差公式为**手工推导，未另经 Lean 核验**；没有给出随维数一致的谱隙或尖锐原试探。

**从有限证书到终止的有理构造。** 阶梯矩阵还可用来生成达到指定精度的方向。关键是把截断锚点与零尾基视为同一个 Gram 系统，以控制有限极小向量的能量。固定 $K\ge2$ 和有理数 $0<\eta\le1$，沿用显式基 $Z$、$\beta$ 与 $A_M$，并取满足 $A_K\succeq gI$ 的正有理数 $g$，例如 $g_K^{\mathrm{step}}$。令

$$
\begin{aligned}
B&=\|\beta\|_{\ell^2}^2,& D&=\max\{1,B/g\},\\
P&\ge\max\{1,2D/\eta\},&
M&\ge\max\{K,4D/\eta\},
\qquad P,M\in\mathbb N.
\end{aligned}
$$

先构造有理锚点近似 $\widehat q$，满足逐项的 $0\le\widehat q\le\beta$ 与 $|q-\widehat q|\le\beta/P$。这一步有确定的有限过程：取整数 $J\ge\max\{2,P\}$，把锚点级数中 $j<J$ 的每个对数夹在宽度至多 $1/(PJ)$ 的有理区间内，再加上遗漏区间 $[0,\beta/J]$。所得逐项区间的宽度至多 $2\beta/P$；与 $[0,\beta]$ 相交后取中点即可，因为 $0\le q\le\beta$。其中每个对数区间也可直接用有限有理和生成：对整数 $m\ge1$，

$$
\begin{aligned}
z_j&=\frac1{2j+1},&
\ell_{j,m}&=2\sum_{r=0}^{m-1}\frac{z_j^{2r+1}}{2r+1},\\
0&\le\log\frac{j+1}{j}-\ell_{j,m}
 \le\frac{2z_j^{2m+1}}{(2m+1)(1-z_j^2)}.
\end{aligned}
$$

这是将 $\log((1+z)/(1-z))$ 的正项级数截断，并以几何级数控制余项；$0<z_j\le1/3$ 保证增大 $m$ 必达到所需宽度。所有端点均由有理运算得到。

锚点精度与 Gram 截断必须共同进入能量估计。定义同一截断上的实际矩

$$
\begin{aligned}
q_M&=\int_{1/M}^1\psi(x)\rho_1(x)\,dx,&
h_M&=\int_{1/M}^1\rho_1(x)^2\,dx,\\
\begin{pmatrix}h_M&q_M^{\top}\\q_M&A_M\end{pmatrix}
 &=\int_{1/M}^1
 \begin{pmatrix}\rho_1(x)\\\psi(x)\end{pmatrix}
 \begin{pmatrix}\rho_1(x)&\psi(x)^{\top}\end{pmatrix}dx\succeq0.
\end{aligned}
$$

这里 $\psi=(\psi_2,\ldots,\psi_K)^{\top}$。由 $0\le\rho_1<1$、Schur 补与 $A_M\succeq gI$，有 $q_M^{\top}A_M^{-1}q_M\le h_M\le1$。又因 $|q-q_M|\le\beta/M$、$|q-\widehat q|\le\beta/P$，

$$
\begin{aligned}
\Theta_{P,M}&:=\frac Bg\left(\frac1P+\frac1M\right)^2
 \le\frac{9\eta^2}{16D}\le1,\\
\widehat q^{\top}A_M^{-1}\widehat q
 &\le2q_M^{\top}A_M^{-1}q_M
   +2(\widehat q-q_M)^{\top}A_M^{-1}(\widehat q-q_M)\\
 &\le2+2\Theta_{P,M}\le4.
\end{aligned}
$$

第一行由 $B/g\le D$ 与所选 $P,M$ 得到；第二行是在 $A_M^{-1}$ 内积中使用平方和界。矩误差并未消失，而是通过 $\Theta_{P,M}$ 保留在联合能量中。

现在精确解有限有理方程，定义

$$
\begin{aligned}
y&=-A_M^{-1}\widehat q,& r&=e_1+Zy,& a^{\top}r&=1,\\
f&=q+Ay=(q-\widehat q)+(A-A_M)y,&
\|Tr-w_*\|_2^2&=f^{\top}A^{-1}f.
\end{aligned}
$$

这里 $A_M\succeq gI$ 保证有理方程唯一可解。联合能量给出 $g\|y\|_{\ell^2}^2\le y^{\top}A_My=\widehat q^{\top}A_M^{-1}\widehat q\le4$。受约束误差恒等式和阶梯尾界于是给出

$$
\begin{aligned}
\|Tr-w_*\|_2^2
&\le\frac2g\left(\frac{B^2}{M^2}\|y\|_{\ell^2}^2
                         +\frac B{P^2}\right)\\
&\le\frac{8B^2}{g^2M^2}+\frac{2B}{gP^2}
 \le\eta^2.
\end{aligned}
$$

最后一步由 $B/g\le D$、$D\ge1$ 及上述整数选择推出，两项分别至多 $\eta^2/2$。截断项只含二次逆谱隙 $g^{-2}$，锚点精度项仍为 $2B/(gP^2)$；没有假设舍入后的锚点保持精确 Gram 正性。这给出每个正维数和每个正有理精度上必然终止的方向构造，尾矩精确为 $1$；若指定精度大于 $1$，先以 $\eta=1$ 构造即可。$K=1$ 时直接取 $r=e_1$，误差为零。以下配平界可取 $\mathcal D_K=\eta^2$。这些结论均为**手工推导，未另经 Lean 核验**。


**按精度位数计的有理构造。** 对维数 $K\ge2$ 和整数 $p\ge1$，可以用关于 $K,p$ 多项式数量的位运算，构造尾矩恰为 $1$、方向误差至多 $2^{-p}$ 的有理向量。此前的有限构造逐项累加直到截断，所需截断位置随误差倒数增长。这里利用每个矩阵条目自己的留数周期，把指数长的区间和化成有限差分。

把 $1\le j<2^L$ 分为 $[2^s,2^{s+1})$，其中 $0\le s<L$。设 $b_s=3\cdot 2^s/2$，在每个区间取代 $u^{-2}$ 的有理多项式为

$$
Q_s(u)=\frac1{b_s^2}\sum_{m=0}^{2L+3}(m+1)(1-u/b_s)^m .
$$

对 $u=j+t$、$0\le t\le1$，有 $|1-u/b_s|\le1/3$。利用 $(1-z)^{-2}=\sum_{m\ge0}(m+1)z^m$ 和 $m+1\le2^m$，得逐单元的多项式逼近误差至多 $b_s^{-2}2^{-L}$。矩阵条目在每个单元上的权重是常数留数乘积，锚点条目的权重是留数因子乘 $t$。两类权重在 $[0,1]$ 上可积，且绝对值不超过 $1$。[加权求积误差定理](lean:D5/S3/Observer/Hilbert/NymanDyadicQuadrature.dyadic_weighted_prefix_error) 适用于任意逐单元区间可积、几乎处处绝对值不超过 $1$ 的实权重，给出 $1\le j<2^L$ 上的累计误差上界 $\frac89(1-2^{-L})2^{-L}$。

对遗漏的 $j\ge2^L$，用每个单元的质量 $1/[j(j+1)]$ 作望远镜求和，得到尾项上界 $2^{-L}$。两项相加，仍可取 $\varepsilon=2^{1-L}$ 作为 $\widehat A,\widehat q$ 的逐项误差预算。

每个积分结果都是 $j$ 的有理多项式，次数至多 $D=2L+3$。矩阵条目的留数因子以 $\operatorname{lcm}(k,l)\le K^2$ 为周期，锚点的因子以 $k$ 为周期。在同一留数类内，设 $F(i)$ 是把第 $i$ 个等差数列位置代入所得的多项式，指标从 $0$ 开始。用有限差分 $\Delta F(i)=F(i+1)-F(i)$，可精确计算

$$
\sum_{i=0}^{n-1} F(i)=\sum_{m=0}^{D}\binom{n}{m+1}\Delta^m F(0).
$$

这是牛顿展开逐项求和所得，使用了 $\sum_{i=0}^{n-1}\binom{i}{m}=\binom{n}{m+1}$。只需 $D+1$ 个多项式值，二项式数的位长至多 $(D+1)(L+1)$。对每块的积分多项式，$(3\cdot2^s)^{D+2}(D+2)!$ 是公分母。乘入留数因子后额外分母至多 $K^2$。各块、留数类和条目的数目均为 $K,L$ 的多项式，位置和多项式值的分子分母位长也为多项式。

令 $d=K-1$，由上述加权 Gram 不等式，可取 $g=(20K^4)^{-1}$。因为 $(Zy)_k=y_k$ 对 $k\ge2$ 成立且 $H_K\le K$，有 $A\succeq gI$。选 $L$ 使 $\varepsilon\le 2^{-p}g^2/(5d^2)$，只需 $L=p+O(\log K)$。逐项包络给出 $\|\widehat A-A\|_{\mathrm{op}}\le d\varepsilon\le g/2$ 及 $\|\widehat q-q\|_{\ell^2}\le\sqrt d\,\varepsilon$。于是 $\widehat A\succeq (g/2)I$ 且 $\|\widehat q\|_{\ell^2}\le2\sqrt d$。精确解 $y=-\widehat A^{-1}\widehat q$ 得 $\|y\|_{\ell^2}\le4\sqrt d/g$。对 $r=e_1+Zy$，尾矩仍恰为 $1$，驻点残差恒等式给出

$$
\|Tr-w_*\|_2\le g^{-1/2}\|q+Ay\|_{\ell^2}
\le\varepsilon\sqrt{d/g}\,(1+4d/g)
\le5(d/g)^2\varepsilon\le2^{-p}.
$$

把有理方程乘上公分母后，可用无分数消元求解。中间量是整数子式，位长由 Hadamard 界控制为 $K,L$ 的多项式。合并分块求和与求解成本，即得关于 $K,p$ 的多项式位复杂度。$K=1$ 时直接取 $r=e_1$。这是**书面推导**，适用于有限维尾方向，可在配平误差中取 $\mathcal D_K=2^{-2p}$。达到尖锐常数的原试探序列仍是独立的构造问题。关于按等差数列求和的经典公式和整数消元，可参见 [Báez-Duarte、Balazard、Landreau 与 Saias，第 5 节](https://arxiv.org/html/math/0306251v1#S5)及 [Bareiss](https://doi.org/10.1090/S0025-5718-1968-0226829-0)。

对原有理试探 $v\in V_N$，令 $\widehat Bv=v-S(v)\widehat w$，则其系数仍为有理数且尾矩精确为零。下式中的 $\mathcal D_K$ 可取上述任一适用的方向误差上界。当 $\chi\in\mathcal V$ 时，由三角不等式与 $|S(v)|\le\sqrt{R(v)}$，

$$
\sqrt{R(\widehat Bv)}
\le\left(\sqrt{\frac{\alpha_\infty}{\alpha_K}}
             +\sqrt{\mathcal D_K}\right)\sqrt{R(v)}.
$$

不假设 $\chi\in\mathcal V$ 时，将根号比值换成 $1/\sqrt{\alpha_K}$ 即得无条件界。于是前述有限缩放下极限的试探只需 $K_j\to\infty$ 与 $\mathcal D_{K_j}\to0$，就保留可达尖锐上界；原断点证书直接应用于系数 $c-S(v)r/s$，其中将 $r$ 补零。这是归一化方向的有限误差认证，未另经 Lean 核验，也未构造原始尖锐试探或证明零点单重性。


**从系数条件数到有限截断。** 在维数 $1\le m\le N$ 上应用全预条件检验，取有理数 $0<\eta<1/2$ 且 $U_C/(1-\kappa)\le\eta^2$。它认证 $\|T_mr-u_m\|_2\le\eta$ 以及严格正的有理尾矩 $\gamma=a_m^{\top}r\ge1/2-\eta$。给定有理试探 $v_c\in V_N$，将 $r$ 补零并令 $b=c-S(c)r/\gamma$，则 $S(b)=0$ 精确成立。记 $C_b=1+\|b\|_{\ell^1}$，定义有理预算

$$
\begin{aligned}
\mathcal A_m&=\frac{m\|C\|_{\mathrm F}^2}{1-\kappa},&
\|r\|_{\ell^1}^2&\le\mathcal A_m(1+\eta)^2,\\
\mathcal Q_{N,m}&=2(1+\|c\|_{\ell^1})^2
 +\frac{2S(c)^2\mathcal A_m(1+\eta)^2}{\gamma^2},&
C_b^2&\le\mathcal Q_{N,m}.
\end{aligned}
$$

这里 $\|C\|_{\mathrm F}^2=\sum_{i,k}C_{ik}^2$。令 $y=C^{-1}r$，则 $\|r\|_{\ell^1}^2\le m\|C\|_{\mathrm F}^2\|y\|_{\ell^2}^2$，而 $(1-\kappa)\|y\|_{\ell^2}^2\le\|T_mr\|_2^2\le(\sqrt{\alpha_m}+\eta)^2\le(1+\eta)^2$。

也可从加权 Gram 下界直接取得只依赖维数的系数预算。柯西–施瓦茨给出 $\|r\|_{\ell^1}^2\le(\sum_{k=1}^m k^2)\sum_{k=1}^m|r_k/k|^2$，故在 $\mathcal Q_{N,m}$ 中可取

$$
\mathcal A_m=20H_m^2\,\frac{m(m+1)(2m+1)}6.
$$

两种取法均给出 $\|r\|_{\ell^1}^2\le\mathcal A_m(1+\eta)^2$，可用较小者。这里仍使用已认证的方向误差 $\eta$。再用 $C_b\le1+\|c\|_{\ell^1}+|S(c)|\|r\|_{\ell^1}/\gamma$ 及 $(x+y)^2\le2x^2+2y^2$ 即得截断预算。

归一化尾方向也有只用受限谱隙的系数预算。沿用零尾检验的 $K\ge2$、$Z$、$g_Z$、$r$ 与 $s=a^{\top}r\ne0$，定义

$$
\begin{aligned}
Q_0&=\min\{1,(\widehat H_0)_{11}+E_{11}\},\\
\mathcal Z_1&=\sum_{j=1}^{K-1}\left(\sum_{i=1}^K|Z_{ij}|\right)^2,\\
\mathcal B_K&=2+\frac{4\mathcal Z_1}{g_Z}
                 (Q_0+\mathcal D_K^{\ker}),&
\left\|\frac r s\right\|_{\ell^1}^2&\le\mathcal B_K.
\end{aligned}
$$

这里 $0\le(H_0)_{11}\le Q_0$：断点包络给出第二个上界，而 $0\le\rho_1(x)<1$ 给出 $(H_0)_{11}\le1$。因此也可直接取有理粗界 $Q_0=1$，无须额外的对数包络。为证系数界，令 $y_*=-A^{-1}q$，并写 $r/s=b_*+Zy=e_1+Z(y_*+y)$。内区间上的正交分解与受限谱隙给出

$$
\begin{aligned}
g_Z\|y_*\|_{\ell^2}^2
 &\le y_*^{\top}Ay_*=(H_0)_{11}-b_*^{\top}H_0b_*\le Q_0,\\
g_Z\|y\|_{\ell^2}^2
 &\le y^{\top}Ay
 =\left\|\frac{Tr}{s}-w_*\right\|_2^2\le\mathcal D_K^{\ker}.
\end{aligned}
$$

对任意实向量 $z$，列三角不等式与 Cauchy–Schwarz 给出 $\|Zz\|_{\ell^1}^2\le\mathcal Z_1\|z\|_{\ell^2}^2$。再用 $\|r/s\|_{\ell^1}^2\le2+2\|Z(y_*+y)\|_{\ell^1}^2$ 及平方和界即得预算。显式基 $Z_j=e_j-a_je_1$ 对应 $\mathcal Z_1=\sum_{j=2}^K(1+1/j)^2$，不必采用更粗的 $K\|Z\|_{\mathrm F}^2$。将 $r/s$ 补零并取 $b=c-S(c)r/s$，便有精确的 $S(b)=0$ 及有理上界

$$
C_b^2\le\mathcal Q_{N,K}^{\ker}
 :=2(1+\|c\|_{\ell^1})^2+2S(c)^2\mathcal B_K.
$$

$K=1$ 时直接用 $r/s=e_1$、$\mathcal B_1=1$，不使用空矩阵的谱隙。该预算允许完整内矩阵奇异，且用实际 $s$ 归一化；不要求其为正。

锚点能量在抽象 Gram 模型中不可省略。例如，固定 $a=(1,1/2)^{\top}$、$Z=(-1/2,1)^{\top}$、$F_0=(e_1,Z)$，对任意有理数 $\lambda>0$，用

$$
F_0^{\top}H_0F_0=
\begin{pmatrix}\lambda^2&-\lambda\\-\lambda&1\end{pmatrix}
$$

定义半正定的 $H_0$。此时 $A=1$，而 $r=b_*=e_1+\lambda Z$、$s=1$ 的归一化误差为零，仍有 $\|r\|_{\ell^1}\ge\lambda$。因此固定受限谱隙与零残差本身不能统一控制系数；这里增长的锚点能量恰为 $(H_0)_{11}=\lambda^2$。这不是实际 Nyman 内矩阵的例子；实际基的界 $(H_0)_{11}\le1$ 正是额外使用的信息。这些系数与截断预算同样为**手工推导，未另经 Lean 核验**。

对实际 Nyman 基，也可直接用加权残差给归一化方向估计系数。由约束正交性，
$\|T_Kr/s\|_2^2=\|w_*\|_2^2+\|T_Kr/s-w_*\|_2^2\le2+\mathcal D_K^{\mathrm{wt}}$。
这里 $e_1$ 的尾矩为 $1$，所以最小范数 $\|w_*\|_2^2\le\|T_Ke_1\|_2^2\le2$，因为内区间上的分数部不超过 $1$，且倒数尾的平方积分为 $1$。将加权系数界应用于 $r/s$，可取

$$
\mathcal B_K^{\mathrm{wt}}=20H_K^2\,\frac{K(K+1)(2K+1)}6
   (2+\mathcal D_K^{\mathrm{wt}}),
\qquad
\left\|\frac r s\right\|_{\ell^1}^2\le\mathcal B_K^{\mathrm{wt}} .
$$

相应的截断预算为 $\mathcal Q_{N,K}^{\mathrm{wt}}=2(1+\|c\|_{\ell^1})^2+2S(c)^2\mathcal B_K^{\mathrm{wt}}$。只有实际尾矩 $s$ 非零时才使用这个归一化。

对任意正有理数 $\delta$，在全预条件情形取 $\mathcal Q=\mathcal Q_{N,m}$，在归一化情形取适用的 $\mathcal Q_{N,K}^{\ker}$ 或 $\mathcal Q_{N,K}^{\mathrm{wt}}$，再取整数 $M\ge\max\{1,\mathcal Q/\delta\}$。记 $A_j(b)=1+\sum_{k\le N}b_k\lfloor j/k\rfloor$，原断点证书给出

$$
\begin{aligned}
U_M^{\mathrm{bal}}(b)&=\frac{C_b^2}{M}
       +\sum_{j=1}^{M-1}\frac{A_j(b)^2}{j(j+1)},\\
d_N^2&\le R(b)\le U_M^{\mathrm{bal}}(b),&
0&\le U_M^{\mathrm{bal}}(b)-R(b)\le\frac{\mathcal Q}M\le\delta.
\end{aligned}
$$

归一化尾方向在每个正有理精度上可由上述有限方程直接构造。

因此，先将任意实系数原试探按前面的预算有理化，使平方误差开销为 $o(1/\log N_j)$，再任选 $1\le K_j\le N_j$、$K_j\to\infty$，在维数 $K_j$ 内按上述有限构造取正有理精度 $\eta_j\to0$ 并配平，最后选 $C_{b^{(j)}}^2/M_j=o(1/\log N_j)$，就得到仅含有理运算的零尾证书 $U_j$，满足 $\liminf_jU_j\log N_j\le L$。最终证书不再需要对数区间，也没有额外的原试探尾矩假设；这里给出有限认证与终止的方向构造，达到 $C_{\mathrm{Li}}$ 的原始试探构造仍开放。以上同样是**手工推导，未另经 Lean 核验**。

对全预条件预算取 $m_j=K_j$。归一化方案可直接用 $\mathcal Q_{N_j,K_j}^{\ker}$ 或 $\mathcal Q_{N_j,K_j}^{\mathrm{wt}}$。给定任一适用的上界 $\mathcal Q_j$，取 $\delta_j=1/N_j$、$M_j\ge\max\{1,\mathcal Q_j/\delta_j\}$ 即可控制截断开销。每个预算都使用实际归一化分母与原试探尾矩。

边界上，$N=0$ 时两个空间均为 $\{0\}$，所以 $d_0=\widetilde d_0=1$，不使用分母公式。$N=1$ 时尾矩条件迫使唯一系数为零，故 $W_1=\{0\}$、$\widetilde d_1^2=1$；这与修正式完全一致。
