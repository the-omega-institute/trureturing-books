# I.6 CM 多层消元与带符号 Gamma 比较

[格 Schur 归约](appendix-b-cm-schur-inverses.md#sec-ou-appb-cm-complete-schur)表明，有限格正性与连续 Weil 正性之间还隔着一个逆算子代价。扩大有限空间时，必须同时更新剩余算子。本页给出两层消元的完整恒等式，在 $2048$ 格探测中认证修正后的 $5/8$ Gamma 比较，再用更细的试探排除这个固定分解的全部标量 Gamma 充分证书。随后保留带符号逆响应，只对试解的完整残差使用 Gamma 界，并用细格投影加显式误差矩阵认证实际试解的完整残差上界。一个 $8192$ 格精确见证进一步排除该试解所配的 $335/32$ 连续谱隙；通用残差方法仍需可行的连续下界。保持原区间支撑的 Gamma 插值将这一缺口化为尾下界与完整投影残差的有限矩阵判据，并允许试解的矩近似成立。以下连续论证均为手工推导（`ARGUED`），有限计算不是 Lean 验证。

这里研究长度十的 CM 形式，始终保留完整 Gamma 核、全部 $322$ 个带符号算术项及 $25,625,15625$ 三处原始修正，不假设 RH 或 CM 零点位置。其地位与第 3 章所述、以约 $76\,000$ 行紧凑版及 Brox、Rubinstein 简化为基线的 [RH 与 Dirichlet GRH 验证](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)不同：有限支撑上的新证书并不扩展到一般 Hecke、Dedekind 或 Artin GRH，也不证明零点单重性。

## 下一层逆必须带上 Schur 修正 {#sec-ou-appb-cm-two-level}

沿用完整闭形式 $\mathfrak w$、算子 $\mathcal L$ 及格均值投影 $P_N$。固定 $R=10$，令 $P=P_{256}$、$Q=I-P$、$\iota=\iota_{256}$。记 $D$ 为 $\mathfrak w$ 在 $Q\mathcal H_{10}$ 上的限制所对应的自伴算子，$B=Q\mathcal L\iota$、$M=\iota^*\mathcal L\iota$。本节暂不要求整个 $D$ 正定。

令 $J_1,J_2$ 分别等距嵌入 $P_{512}-P_{256}$ 与 $P_{1024}-P_{512}$ 的细节空间，置

$$
\begin{aligned}
D_1&=J_1^*DJ_1,& C_1&=J_1^*B,\\
D_2&=J_2^*DJ_2,& C_2&=J_2^*B,& F&=J_2^*DJ_1.
\end{aligned}
$$

阶梯函数属于 $\operatorname{Dom}\mathcal L$，故这些有限列的作用均有定义。先假设 $D_1\succ0$，再定义

$$
\begin{aligned}
Z_1&=D_1^{-1}C_1,&S_1&=M-C_1^*D_1^{-1}C_1,\\
E_2&=D_2-FD_1^{-1}F^*,& B_2&=C_2-FZ_1,\\
K_2&=J_2-J_1D_1^{-1}F^*.
\end{aligned}
$$

直接相乘可得 $J_1^*DK_2=0$、$K_2^*DK_2=E_2$、$J_2^*DK_2=E_2$。因此第二层应逆的是 $E_2$。例如，对 $D=\left(\begin{smallmatrix}1&1\\1&2\end{smallmatrix}\right)$、$r=(0,1)$，真实逆代价为 $r^*D^{-1}r=1$；直接使用未经修正的第二块 $2$ 只给出 $1/2$。

若 $E_2\succ0$，置

$$
\begin{aligned}
W_1&=J_1Z_1,&R_1&=B-DW_1,\\
W_2&=W_1+K_2E_2^{-1}B_2,&R_2&=B-DW_2,\\
S_2&=S_1-B_2^*E_2^{-1}B_2.
\end{aligned}
$$

由 $J_1^*R_1=0$、$J_2^*R_1=B_2$ 及上述乘积，得到 $J_1^*R_2=J_2^*R_2=0$，故 $R_2$ 的像落在 $Q_{1024}\mathcal H_{10}$。令 $J_F=(J_1,J_2)$、$H=J_F^*DJ_F$、$C=J_F^*B$，解这两个块的有限线性方程便得

$$
W_2=J_FH^{-1}C,\qquad
S_2=M-C^*H^{-1}C.
$$

这与一次消去 $P_{1024}-P_{256}$ 完全一致。若再有 $D\succeq\delta I$、$\delta>0$，则 $W_2-W_1$ 与 $R_2$ 的 Galerkin 正交性消去交叉项，给出

$$
\begin{aligned}
R_1^*D^{-1}R_1
 &=B_2^*E_2^{-1}B_2+R_2^*D^{-1}R_2,\\
S_\infty&=S_2-R_2^*D^{-1}R_2.
\end{aligned}
$$

平方完成只需闭形式及 $D$ 的有界逆，不要求这个无界算子有有限上界。它也说明：更细的有限逆只是先扣除一部分代价，不能丢掉正交求解残差。

## 保留符号后，有限 $5/8$ 比较成立 {#sec-ou-appb-cm-signed-gamma-probe}

不对原始 $D$ 直接套 Gamma 权，而先消去带符号的有限细节。令 $T=Q_{1024}$、$F_h=T\mathcal L J_F$，并以 $D_h$ 表示完整形式在 $T\mathcal H_{10}$ 上的限制算子。剩余形式对应

$$
E_\infty=D_h-F_hH^{-1}F_h^*.
$$

$F_h$ 的有限列都在 Hilbert 空间中，所以它是有界算子；第二项是有界有限秩扰动，$E_\infty$ 仍对应闭且下有界的形式。单独使用 $D_h^{-1}$ 会漏掉这项修正。

先在 $\Pi=P_{2048}-P_{1024}$ 上检验。把 $\Pi$ 同时用作其像上的投影，定义

$$
\begin{aligned}
F_p&=\Pi\mathcal L J_F,&D_p&=\Pi\mathcal L\Pi,\\
G_p&=\Pi\mathcal G\Pi,&
E_p&=D_p-F_pH^{-1}F_p^*.
\end{aligned}
$$

这些有限压缩全部使用完整 Gamma 核。[完整生成程序、有理包络与验收收据](https://github.com/the-omega-institute/trureturing-books/issues/4122)认证

$$
E_p\succeq\frac58G_p.
$$

具体验收的是联合矩阵

$$
\begin{pmatrix}
H&F_p^*\\ F_p&D_p-\frac58G_p
\end{pmatrix}\succ0.
$$

它同时保证 $H\succ0$，再对 $H$ 平方完成即得所需有限比较，无需构造近似的 Schur 逆。这里的严格正性也只涉及有限探测空间。

有理坐标可避免 Haar 归一化中的平方根。在 $2048$ 格的归一化指标函数基中，分别取长 $8,4,2$ 格、前半为 $+1$ 后半为 $-1$ 的差向量。每层取一对反射位置 $j,j'$，组成 $h_j-\sigma h_{j'}$，$\sigma=\pm1$。反射会改变原差向量的符号，故这正好给出反射本征值 $\sigma$ 的空间。三层分别有 $128,256,512$ 列，共 $896$ 列；记其矩阵为 $U_\sigma$。各列正交且张成 $P_{2048}-P_{256}$ 的对应奇偶空间。

令 $\mathsf T_{2048},\mathsf G_{2048}$ 为完整 Weil 与 Gamma 格压缩，$T_c$ 为这些格坐标中的 $Q_{1024}$ 投影。联合矩阵的有理合同表示为

$$
A_\sigma=U_\sigma^*
 \left(\mathsf T_{2048}-\frac58T_c\mathsf G_{2048}T_c\right)U_\sigma.
$$

程序重新包络全部 $2048$ 条 Toeplitz 系数。指数级数各距离使用 $16$ 至 $20480$ 项，并保留显式几何余项；这不是截去算子的 Gamma 尾。算术部分保留全部 $322$ 个原符号及三处原始修正。系数以分母 $2^{40}$ 取有理近似。若每个 Weil、Gamma 系数的误差分别不超过 $e_c,e_g$，且 $b_i$ 是第 $i$ 列的绝对值和，则奇偶块的核误差不超过

$$
\max_i b_i\sum_jb_j\,e_c
 +\frac58\max_{i\text{ in high}}b_i
              \sum_{j\text{ in high}}b_j\,e_g.
$$

第二项只含最高层的 $512$ 列。这个界来自逐项绝对值和及对称行和，控制任意复系数的线性组合。

数值分解只选择分母 $2^{26}$ 的下三角有理候选 $L_0,Z_0$。验收以整数点积计算因子及逆残差，先用 Cauchy 不等式约束每个点积的绝对部分和，确认 $64$ 位整数不会溢出。把核误差计入 $\varepsilon$ 后，两块都满足

$$
\begin{aligned}
\|A_\sigma-L_0L_0^*\|_2&\le\varepsilon<\frac1{10000},\\
\|I-L_0Z_0\|_2&\le\rho<1,\\
\frac{(1-\rho)^2}{\|Z_0\|_F^2}&>\frac1{1000}.
\end{aligned}
$$

第一行使用对称行和，第二行同时用行和与列和。由 $L_0^{-1}=Z_0(L_0Z_0)^{-1}$，最后一行下界控制 $L_0L_0^*$，严格大于全部误差，故 $A_\sigma\succ0$。这些界是在上述有理坐标中的因子预算，不冒充连续算子的谱隙；数值特征值与数值积分均不参与验收。

## 连续提升的充分条件与标量障碍 {#sec-ou-appb-cm-multilevel-lift}

令 $A_h$ 为完整 Gamma 形式在 $Q_{1024}\mathcal H_{10}$ 上的限制算子。格均值为零的 Robin 界给出 $A_h\succeq\tau_0(\pi\cdot1024/10)I\succ0$，而不是严格 Fourier 截止。要把有限证书提升到完整长度十形式，一个精确的充分条件是

$$
E_\infty\succeq\frac58A_h,\qquad
S_2-\frac85R_2^*A_h^{-1}R_2\succeq0.
$$

这些是连续的充分条件，不是前节有限计算的结论；下文会证明它们在这个固定分解下不可能同时成立。第一条若成立，与 $H\succ0$ 一起，通过有界可逆的块三角变换使 $D$ 严格正定。对 $r\in Q_{1024}\mathcal H_{10}$，平方完成给出

$$
\langle r,E_\infty^{-1}r\rangle
 =\sup_{v\in Q_{1024}\mathcal H_{10}\cap\mathcal Q}
 \left(2\operatorname{Re}\langle v,r\rangle
                       -\langle v,E_\infty v\rangle_{\rm form}\right)
 \le\frac85\langle r,A_h^{-1}r\rangle.
$$

取 $v=E_\infty^{-1}r$ 达到上确界；最后一步只比较闭形式，不要求两个算子对易。对 $D$ 的有限—连续块再次平方完成，得到

$$
R_2^*D^{-1}R_2=R_2^*E_\infty^{-1}R_2,\qquad
S_\infty=S_2-R_2^*E_\infty^{-1}R_2.
$$

因此上述两条连续条件确实足以推出 $S_\infty\succeq0$。反过来，有限探测只检查了 $E_\infty-(5/8)A_h$ 的一部分方向；Gamma 逆的有限变分探测只给逆代价下界。二者都不能提供这里需要的连续下界或逆代价上界。

### 用完整求解残差包住 Gamma 逆代价 {#sec-ou-appb-cm-gamma-residual-upper}

第二条条件需要上界，不能靠增加有限变分测试来补齐。这里可先利用已经成立的 Gamma 正性，把一个试解的完整残差变成可验收的误差矩阵。以下仍是手工推导（`ARGUED`），不假设尚未证明的 $E_\infty\succeq(5/8)A_h$。

先给出可直接使用的有理常数。由 $\pi>25/8$，有 $\pi\cdot1024/10>320$。$\tau_0(c)$ 的每一项随 $c>0$ 严格增加；只取前 $1024$ 个正项就得到

$$
A_h\succeq\tau_0(\pi\cdot1024/10)I\succ15I,
\qquad
\sum_{j=0}^{1023}
 \frac{16\cdot320^2}{(2j+1)((2j+1)^2+4\cdot320^2)}>15.
$$

最后一项是有限有理不等式，可直接通分核验；其余 Gamma 项保持非负。因此下文可用 $\|A_h^{-1}\|\le1/15$，无需 Weil 形式的连续正性。

令 $Z:\mathbb C^{256}\to\operatorname{Dom}A_h$ 为任意线性试解，定义

$$
\begin{aligned}
\mathcal E_Z&=R_2-A_hZ,\\
\mathsf J_Z&=Z^*R_2+R_2^*Z-Z^*A_hZ,\\
\mathsf C&=R_2^*A_h^{-1}R_2.
\end{aligned}
$$

在粗格的正交归一系数坐标中，展开 $\mathcal E_Z^*A_h^{-1}\mathcal E_Z$，使用 $A_h^{-1}A_hZ=Z$，便得精确恒等式及双侧界

$$
\begin{aligned}
\mathsf C&=\mathsf J_Z+
                  \mathcal E_Z^*A_h^{-1}\mathcal E_Z,\\
\mathsf J_Z&\preceq\mathsf C
 \preceq\mathsf J_Z+\frac1{15}\mathcal E_Z^*\mathcal E_Z.
\end{aligned}
$$

所有乘积都有定义：$A_hZ$ 的有限列属于 Hilbert 空间，而 $A_h^{-1}$ 有界；不要求 $R_2$ 的列属于 $\operatorname{Dom}A_h$。这把同一个有限试解的变分下界变成双侧包络，宽度由完整残差的 Gram 矩阵控制。

**怎样计算完整残差？** 取 $m>1024$ 为 $1024$ 的倍数，令 $Z$ 的列为 $P_m-P_{1024}$ 中的阶梯函数。前面的[对数边界作用](appendix-b-cm-schur-inverses.md#sec-ou-appb-cm-complete-schur)已证明这些函数属于 $\operatorname{Dom}\mathcal G$，故属于 $\operatorname{Dom}A_h$，且 $A_hZ=T\mathcal GZ$。令 $U=\iota-W_2$；由 $R_2=T\mathcal L U$，残差可写为

$$
\begin{aligned}
\mathcal E_Z&=T\mathcal K_Z,\\
\mathcal K_Z&=(a_0I+V)U+\mathcal G(U-Z),\\
\mathcal E_Z^*\mathcal E_Z
 &=\mathcal K_Z^*\mathcal K_Z
   -(P_{1024}\mathcal K_Z)^*(P_{1024}\mathcal K_Z).
\end{aligned}
$$

$U-Z$ 的逐边界跳跃直接给出 $\mathcal G(U-Z)$ 的完整对数核表达。先合并相同边界的跳跃，再用已有的奇点模板积分，保留抵消；$V$ 仍含全部 $322$ 个带符号算术项及三处原始修正。$\mathsf J_Z$ 只需要完整的有限格配对，但残差 Gram 必须积分整个区间。即使精确解出有限 Galerkin 方程，$(P_m-P_{1024})\mathcal E_Z=0$ 也不表示 $\mathcal E_Z=0$；用 $\|P_m\mathcal E_Z\|$ 替代其完整范数，会把所需上界变成下界。更细格上的 Gamma 限制下界同样不能直接替换 $15$，因为 $A_h^{-1}$ 仍保留细节与尾部的耦合。

**有限精度的验收条件。** 假设已经包络出矩阵与非负常数，满足

$$
\begin{aligned}
S_2&\succeq\underline S,&
\mathsf J_Z&\preceq\widehat J+\varepsilon_JI,\\
\mathcal E_0^*\mathcal E_0&\preceq\widehat\Gamma,&
\|\mathcal E_0\|&\le b,&
\|\mathcal E_Z-\mathcal E_0\|&\le\varepsilon_E.
\end{aligned}
$$

这里的范数都是从粗格 Euclidean 系数空间到完整 $L^2$ 空间的算子范数。$\varepsilon_E$ 必须覆盖 $H$ 的有限求解误差与连续核近似误差；$\widehat\Gamma$ 必须覆盖完整积分的包络误差，不能只登记格投影残差。对任意系数向量展开平方并用 Cauchy 不等式，有

$$
\begin{aligned}
\mathsf C\preceq\widehat C
 &=\widehat J+\frac1{15}\widehat\Gamma
  +\left(\varepsilon_J+
       \frac{2b\varepsilon_E+\varepsilon_E^2}{15}\right)I,\\
\underline S-\frac85\widehat C\succeq0
 &\quad\Longrightarrow\quad
 S_2-\frac85R_2^*A_h^{-1}R_2\succeq0.
\end{aligned}
$$

这个逆代价包络仍然成立。不过，对这里固定的粗格与保留细节，下面的障碍说明：提高残差积分精度不能使上述两条充分条件同时成立。

### 固定分解为何排除所有标量 Gamma 证书 {#sec-ou-appb-cm-signed-gamma-scalar-obstruction}

有限的 $5/8$ 比较保留了全部算术符号，却只测试了一个细节层。更细的变分试探给出不同的结论：对固定的 $P_{256}/P_{1024}$ 分解，不存在满足下列两式的正标量：

$$
\nexists\theta>0:\qquad
E_\infty\succeq\theta A_h,
\qquad S_2-\theta^{-1}\mathsf C\succeq0.
$$

这仍是书面推导（`ARGUED`），有限部分由[整数输入、有理核包络与精确验收](https://github.com/the-omega-institute/trureturing-books/issues/5765)支撑。核包络重新保留全部 Gamma 能量、$322$ 个带符号算术项及 $25,625,15625$ 三处原始修正。计算中不以浮点特征值或数值积分作验收依据。

**逆代价要求 $\theta>3/4$。** 取验收输入中的粗格向量 $x$，并令 $u=(\iota-W_2)x$。在正交归一格坐标中，取具有同一粗格投影的有理候选 $\widetilde u\in P_{1024}\mathcal H_{10}$。有理因子核验 $\mathsf T_{1024}\succeq\eta I$，故 $H\succeq\eta I$，其中 $\eta=1/100000$。记

$$
\begin{aligned}
e&=(P_{1024}-P_{256})\mathcal L\widetilde u,&
\sigma&=\mathfrak w(\widetilde u),&
d&=\|e\|/\eta,\\
\|\widetilde u-u\|&\le d,&
0&<\sigma-\|e\|^2/\eta
 \le x^*S_2x\le\sigma.
\end{aligned}
$$

这些界来自有限 $H$ 方程的残差及配方，因而覆盖求解误差。再取有理试探 $v\in(P_{4096}-P_{1024})\mathcal H_{10}$。完整格压缩的有理绝对行和上界为 $\beta<128$，故 $\|\mathsf T_{4096}\|\le\beta$；这个界只用于有限压缩，不用于无界连续算子 $\mathcal L$。因为 $v\in P_{4096}$ 且 $\widetilde u-u\in P_{1024}$，Gamma 逆算子的变分公式给出

$$
\begin{aligned}
\ell&=2\operatorname{Re}\langle v,\mathcal L\widetilde u\rangle
        -\mathfrak g(v),\\
x^*\mathsf Cx&\ge\ell-2\beta\|v\|d
 >\frac34\sigma\ge\frac34x^*S_2x>0.
\end{aligned}
$$

精确程序用有理区间验收严格不等式，包含范数上界与全部求解误差。因此第二条充分条件要求 $\theta>3/4$。这里只有逆代价的变分下界，不需要把投影残差误作完整残差的上界，也不需要装配完整残差 Gram。

**带符号 Schur 比较要求 $\theta<7/10$。** 另取有理向量 $y\in(P_{2048}-P_{256})\mathcal H_{10}$，令 $v_0=Q_{1024}y$。对有限细节块 $H$ 配方可知，若第一条充分条件成立，则 $\mathfrak w(y)\ge\theta\mathfrak g(v_0)$。同一精确验收给出

$$
\mathfrak g(v_0)>0,\qquad
\theta\le\frac{\mathfrak w(y)}{\mathfrak g(v_0)}<\frac7{10}.
$$

两条界不相容，排除了这个固定分解的全部正标量 Gamma 充分证书，包括 $\theta=5/8$。有限 $2048$ 格的 $5/8$ 比较仍然有效；新障碍使用了它没有测试的 $4096$ 格方向。它既不证明任一条件单独不可能成立，也不提供完整 Weil 形式的负方向。

### 完整二分格压缩的最小特征值 {#sec-ou-appb-cm-4096-toeplitz}

完整带符号矩阵 $\mathsf T_{4096}$ 严格正定，其最小特征值小于 $1024$ 格上的已证下界。在正交归一格基底中，有

$$
\frac{3079}{10^9}<\lambda_{\min}(\mathsf T_{4096})<\frac{3080}{10^9}.
$$

这是有理验收与书面推导（`ARGUED`）。输入沿用已有的 $4096$ 格系数区间，保留完整 Gamma 核、全部 $322$ 个带符号算术项及三处原始修正。下界覆盖更细格上的所有方向，上界表明 $1024$ 格的下界 $1/100000$ 无法沿用。[原始系数区间](https://github.com/the-omega-institute/trureturing-books/issues/5765) · [有限证书](https://github.com/the-omega-institute/trureturing-books/issues/5835)

令 $d_j$ 为第 $j$ 条对角线的中点整数分子，分母为 $2\cdot10^{40}$。在 $d_0$ 中扣去同一单位下要证明的下界和中点误差的绝对行和上界。若原始区间端点写作单位为 $10^{-40}$ 的整数 $\ell_j,h_j$，行误差的整数预算为 $(h_0-\ell_0)+2\sum_{j>0}(h_j-\ell_j)$。扣除后得到 Toeplitz 矩阵 $T$。证明它严格正定，就给出原区间内各矩阵的下界。

向最近整数舍入，半整数向上取。令 $Q=2^{80}$、$p_0=(Q)$、$r_0=(Qd_0)$。第 $m$ 阶在 $p_{m-1}$ 后补零得到 $\widetilde p$，在 $r_{m-1}$ 后补 $s_m=\sum_{j<m}d_{m-j}(p_{m-1})_j$ 得到 $\widetilde r$。以 $J$ 表示 $m+1$ 个坐标的反序，取

$$
\begin{aligned}
k_m&=\operatorname{round}\left(-\frac{Q s_m}{(r_{m-1})_0}\right),\\
p_m&=\operatorname{round}\bigl(\widetilde p+(k_m/Q)J\widetilde p\bigr),\\
r_m&=\operatorname{round}\bigl(\widetilde r+(k_m/Q)J\widetilde r\bigr).
\end{aligned}
$$

扩展后末项的作用量恰为 $s_m$。反序与每个首要 Toeplitz 子块 $T_{m+1}$ 换位，因此上一阶的最大坐标误差界 $e$ 在舍入前至多乘以 $1+|k_m|/Q$。从 $e=0$ 出发，每阶更新为 $\lceil(1+|k_m|/Q)e\rceil+\lceil(|d_0|+2\sum_{j>0}|d_j|)/2\rceil+1$。第二项覆盖 $p_m$ 各项的舍入，最后一项覆盖作用量各项的舍入。这逐阶把 $T_{m+1}p_m$ 包在 $r_m$ 的误差区间内。

用 $Jp_m/Q$ 补零作为上三角基底的第 $m$ 列，基底的对角线为一。Gram 非对角元可用较早列的绝对和乘以较晚列作用于较早坐标的误差界来控制。验收保留完整带符号矩阵。在原始系数单位下，Gram 每个对角元大于 $0.4589$，每行非对角绝对和小于 $0.001291$。严格对角占优给出正定性。上界则用只从中点扣除 $3080/10^9$ 的矩阵，沿用同一舍入递推，在 $r_m$ 首项非正的第 $4095$ 阶停止。把得到的整数向量直接代入原始系数区间，Rayleigh 商落在 $3.0796736\cdot10^{-6}$ 与 $3.0796739\cdot10^{-6}$ 之间。同一下界也适用于细节子空间 $P_{4096}-P_{256}$。下文的带符号残差判据因此可以用 $H_{4096}\succ0$ 作为有限输入。

将每格二分，完整矩阵仍为 Toeplitz 矩阵，且最小特征值满足

$$
\frac{2118}{10^9}<\lambda_{\min}(\mathsf T_{8192})<\frac{2119}{10^9}.
$$

在 $\Delta=10/8192$ 下重新包围完整 Gamma 核的格积分，再逐项加入全部 $322$ 个带符号算术项，其中三项是原始修正。以 $Q=2^{96}$ 使用同一舍入递推并扣除 $2118/10^9$ 及系数误差后，Gram 对角元大于 $0.3676$，非对角绝对行和小于 $5.31\cdot10^{-7}$。上界递推只扣除 $2119/10^9$，在第 $8191$ 阶停止。把整数向量代入原系数区间，Rayleigh 商严格介于 $2.1182959\cdot10^{-6}$ 和 $2.1182961\cdot10^{-6}$。因此 $H_{8192}\succ0$，且 $4096$ 格的下界已经无法沿用。连续补空间的正性及其逆代价仍需各自检验。 [8192 格有理证书](https://github.com/the-omega-institute/trureturing-books/issues/5860)

这个标量障碍针对将整个逆代价替换为 $\theta^{-1}\mathsf C$ 的充分条件。若先求带符号算子的试解，再只控制它留下的误差，便能保留不同粗格方向的真实响应。下面给出这一替代条件及其完整残差。

### 从原坐标零格均值得到方向性证书 {#sec-ou-appb-cm-zero-means-schur}

取整个 $1024$ 格空间作粗格空间。在 $Q_{1024}\mathcal H_{10}$ 上令 $A=A_h$、$B=A^{-1/2}$、$K=Q_{1024}(a_0I+V)Q_{1024}$。令 $M_0=\iota_{1024}^*\mathcal L\iota_{1024}$ 为完整粗格压缩，$R=Q_{1024}\mathcal L\iota_{1024}$ 为完整粗格耦合。取 $1024$ 的倍数 $m>1024$，令 $\mathcal S=(P_m-P_{1024})\mathcal H_{10}$。$A$ 的正下界保证 $B$ 有界且自伴。将归一化变量正交分解为 $z=v+w$，其中 $v\in B\mathcal S$。由 $B$ 的对称性，$Bw\perp\mathcal S$。$Bw$ 已属于 $Q_{1024}\mathcal H_{10}$，因此在每个细格上的均值均为零。设 $\tau_m=\tau_0(\pi m/10)$，原坐标中的 Gamma 界给出 $\|w\|^2\ge\tau_m\|Bw\|^2$。

若 $\operatorname{Re}\langle u,Ku\rangle\ge-\beta\|u\|^2$ 且 $\tau_m>\beta$，剩余对角形式至少为 $(\tau_m-\beta)\|Bw\|^2$。完整带符号混合项将 $Bw$ 与 $Rx+KBv$ 配对。写 $v=By$，其中 $y\in\mathcal S$，并令 $a=B^2y=A^{-1}y$。若下式对所有 $x\in\mathbb C^{1024}$、$y\in\mathcal S$ 成立，[Lean 的 Schur 判据](lean:D5/S3/HilbertOperators/GammaDirectionalSchur.nonnegative_of_directional_schur_bound) 给出完整归一化形式的非负性。

$$
\langle x,M_0x\rangle+\operatorname{Re}\langle y,a\rangle
+\operatorname{Re}\langle a,Ka\rangle+2\operatorname{Re}\langle a,Rx\rangle
\ \ge\ \frac{\|Rx+Ka\|^2}{\tau_m-\beta}.
$$

若完整归一化形式具有一致正下界 $g$，且 $\rho,\kappa,\gamma$ 分别控制 $R,K,B$ 的范数，三角不等式与二维 Cauchy–Schwarz 不等式表明，当 $(\rho^2+(\kappa\gamma)^2)/(\tau_m-\beta)\le g$ 时，正下界足以支付联合扣除项。Schur 判据保留每个保留方向上的实际带符号残差。验证这里的具体不等式还需要上述 Gamma 算子的实现和完整保留 Gram 矩阵。已有 $\tau_{524288}>27.95$，且 $K\succeq-27.44I$，所以这一分解的分母为正。$2048$ 格逆算子证书使用另一分解，其中提出的 $335/32$ 下界已被有限见证排除。[零格均值的常数](appendix-b-cm-localization.md#sec-ou-appb-cm-complement) · [有理反例](https://github.com/the-omega-institute/trureturing-books/issues/5883)

### 只用 Gamma 界控制带符号试解的残差 {#sec-ou-appb-cm-signed-residual-certificate}

令 $N>256$ 为 $256$ 的倍数，$J_N$ 等距嵌入 $P_N-P_{256}$，$T_N=I-P_N$。重新定义全部保留块，不能沿用较小分解的剩余算子：

$$
\begin{aligned}
H_N&=J_N^*\mathcal L J_N,& C_N&=J_N^*\mathcal L\iota,\\
U_N&=\iota-J_NH_N^{-1}C_N,&
S_N&=M-C_N^*H_N^{-1}C_N,\\
F_N&=T_N\mathcal L J_N,& R_N&=T_N\mathcal L U_N,\\
E_N&=D_N-F_NH_N^{-1}F_N^*.
\end{aligned}
$$

这里假定 $H_N\succ0$，$D_N$ 是完整闭形式限制到 $T_N\mathcal H_{10}$ 后的关联算子；$A_N$ 则是同一空间的 Gamma 形式算子。由于 $J_N$ 的列属于 $\operatorname{Dom}\mathcal L$，$F_N$ 有界，故有限秩修正不改变 $D_N$ 的算子域。

进一步假定已独立证明连续下界 $E_N\succeq\gamma I$，其中 $\gamma>0$。于是 $E_N^{-1}$ 有界。取任意有限列映射 $Z:\mathbb C^{256}\to\operatorname{Dom}E_N$，定义

$$
\begin{aligned}
\mathcal E_Z&=R_N-E_NZ,\\
\mathsf J_Z&=Z^*R_N+R_N^*Z-Z^*E_NZ.
\end{aligned}
$$

展开 $\mathcal E_Z^*E_N^{-1}\mathcal E_Z$，使用 $E_N^{-1}E_NZ=Z$，得到精确恒等式及双侧界：

$$
\begin{aligned}
R_N^*E_N^{-1}R_N
 &=\mathsf J_Z+\mathcal E_Z^*E_N^{-1}\mathcal E_Z,\\
\mathsf J_Z&\preceq R_N^*E_N^{-1}R_N
 \preceq\mathsf J_Z+\gamma^{-1}\mathcal E_Z^*\mathcal E_Z.
\end{aligned}
$$

此处不要求 $R_N$ 的列属于 $\operatorname{Dom}E_N$。若另有闭形式比较 $E_N\succeq\alpha A_N$、$A_N\succeq aI$，其中 $\alpha,a>0$，则可取 $\gamma=\alpha a$，并有更细的余项界 $\mathcal E_Z^*E_N^{-1}\mathcal E_Z\preceq\alpha^{-1}\mathcal E_Z^*A_N^{-1}\mathcal E_Z$；不要求两个算子对易。这种比较只放大残差，带符号的主要逆响应保留在 $\mathsf J_Z$ 中。一般证书只需连续谱隙 $\gamma$，不必先证明相对 Gamma 比较。对有限细节与连续补空间配方，完整形式的粗 Schur 矩阵为 $S_N-R_N^*E_N^{-1}R_N$。因此，在上述两个正性前提下，

$$
S_N-\mathsf J_Z-\gamma^{-1}
                 \mathcal E_Z^*\mathcal E_Z\succeq0
$$

足以推出长度十完整 Weil 形式非负。这个条件性推导没有证明连续谱隙本身。

**一个不对易的手算例子。** 取

$$
\begin{aligned}
A&=\begin{pmatrix}16&0\\0&32\end{pmatrix},&
E&=\begin{pmatrix}8&4\\4&32\end{pmatrix},\\
r&=\begin{pmatrix}0\\4\end{pmatrix},&
z&=\begin{pmatrix}-1/16\\1/8\end{pmatrix},& s&=\frac34.
\end{aligned}
$$

$E$ 与 $A$ 不对易，但 $E\succeq(2/5)A$：差矩阵的首个主子式为 $8/5$，行列式为 $368/25$，均为正。如果直接要求正标量 $\theta>0$ 满足 $E\succeq\theta A$ 及 $s\ge\theta^{-1}r^*A^{-1}r$，前式第一坐标强制 $\theta\le1/2$，后式则因 $r^*A^{-1}r=1/2$ 强制 $\theta\ge2/3$，无解。带符号试解却给出

$$
\begin{aligned}
r^*E^{-1}r&=\frac8{15},&
\mathsf J_z&=\frac{17}{32},&
r-Ez&=\begin{pmatrix}0\\1/4\end{pmatrix},\\
\mathsf J_z+\frac5{32}\|r-Ez\|^2
 &=\frac{277}{512}<\frac34.
\end{aligned}
$$

故方向残差条件确能通过同一个 $s$，即使每个全局标量 Gamma 证书均失败。这是有限维方法对比，不是实际 CM 算子的验收。

**完整残差及其误差量。** 取 $m>N$ 为 $N$ 的倍数，让 $Z$ 的列属于 $P_m-P_N$。这些阶梯函数属于 $\operatorname{Dom}E_N$，且 $D_NZ=T_N\mathcal L Z$。置

$$
\begin{aligned}
V_Z&=U_N-Z+J_NH_N^{-1}F_N^*Z,\\
\mathcal K_Z&=\mathcal L V_Z=(a_0I+V)V_Z+\mathcal G V_Z,\\
\mathcal E_Z&=T_N\mathcal K_Z,\\
\mathcal E_Z^*\mathcal E_Z
 &=\mathcal K_Z^*\mathcal K_Z
   -(P_N\mathcal K_Z)^*(P_N\mathcal K_Z).
\end{aligned}
$$

$V_Z$ 中最后一项不可省略：它正好补回 $F_NH_N^{-1}F_N^*Z$。合并 $V_Z$ 在共享边界处的跳跃后，完整 Gamma 作用仍由 $\Phi(t)=\operatorname{sgn}(t)\log\coth(|t|/4)$ 的跳跃和给出。已有的[完整 Gram 积分分解](appendix-b-cm-schur-inverses.md#sec-ou-appb-cm-complete-integrals)可用于这个新的格空间，但必须按新边界重算，保留全部带符号算术交叉项。这里仅需 $V_Z\in\operatorname{Dom}\mathcal L$，不需 $\operatorname{Dom}\mathcal L^2$。任何有限投影的残差 Gram 都只是完整 Gram 的下界；即使 Galerkin 方程精确成立，仍须控制未投影的残差。

在 $N=2048$ 时，$\pi N/10>640$。Robin 界与逐项有理下界给出

$$
\begin{aligned}
\sum_{j=0}^{2047}
 \frac{16\cdot640^2}{(2j+1)((2j+1)^2+4\cdot640^2)}
 &\ge\frac{8378389490217}{500000000000}>\frac{67}{4},\\
A_{2048}&\succeq\tau_0(\pi\cdot2048/10)I\succ\frac{67}{4}I.
\end{aligned}
$$

第一行可将每项向下取整到 $10^{-12}$ 后相加核对。完整 Gamma 尾仍保留。相对比较 $E_{2048}\succeq(5/8)A_{2048}$ 将推出 $E_{2048}\succeq(335/32)I$，使残差系数可取 $c=32/335$。然而，更细的带符号探针排除了这个谱隙，也就排除了该层级上的相对比较。下面的固定试解矩阵余量不能据此提升为连续正性。

**精确带符号格见证排除谱隙 $10$。** 以下是书面推导与有理证书（`ARGUED`），不是 Lean 验证。取 $n\in\{8192,16384\}$，令 $r=n/2048$。表中来源分别给出 $n$ 个整数 $Y_j$。在正交归一格基 $e_j^{(n)}$ 中置

$$
\begin{aligned}
y&=\sum_{j=0}^{n-1}Y_je_j^{(n)},&
v&=T_{2048}y,& a&=J_{2048}^*y,\\
\sum_{j=8rk}^{8r(k+1)-1}Y_j&=0\quad(0\le k<256),&
s_k&=\sum_{j=rk}^{r(k+1)-1}Y_j\quad(0\le k<2048).
\end{aligned}
$$

粗格约束精确成立，故 $y\in(P_n-P_{256})\mathcal H_{10}$。高格分量的范数为 $\|v\|^2=\sum_jY_j^2-r^{-1}\sum_ks_k^2$。整数运算与完整能量包围给出：

| 格数 $n$ 与完整证书 | $\|v\|^2$ | $\mathfrak w(y)/\|v\|^2$ 的严格包围 |
| --- | --- | --- |
| [$8192$](https://github.com/the-omega-institute/trureturing-books/issues/5883) | $562949943358645/2$ | $(10084/1000,10085/1000)$ |
| [$16384$](https://github.com/the-omega-institute/trureturing-books/issues/5901) | $1125899894983301/4$ | $(9424/1000,9425/1000)$ |

用已经证明的 $H_{2048}\succ0$ 配方，保留整个有限秩修正，得到

$$
\begin{aligned}
\mathfrak w(y)
 &=\langle v,E_{2048}v\rangle
   +\bigl\|H_{2048}^{1/2}
       (a+H_{2048}^{-1}F_{2048}^*v)\bigr\|^2,\\
\frac{\langle v,E_{2048}v\rangle}{\|v\|^2}
 &\le\frac{\mathfrak w(y)}{\|v\|^2}.
\end{aligned}
$$

验算表中包围无需数值逆或特征值。令 $b_d$ 为已有完整 $65536$ 格 Toeplitz 核的二进制有理近似系数，其算子误差小于 $10^{-13}$。令 $q=65536/n$；每 $q$ 格合并，精确压缩后的系数为 $\widehat t_d=q^{-1}\sum_{i,j=0}^{q-1}b_{|qd+i-j|}$。正交压缩不增大误差。以整数相关量 $C_d=\sum_{j=0}^{n-1-d}Y_jY_{j+d}$ 计算

$$
\begin{aligned}
\widehat W&=\widehat t_0C_0+
                   2\sum_{d=1}^{n-1}\widehat t_dC_d,\\
|\mathfrak w(y)-\widehat W|&\le10^{-13}C_0.
\end{aligned}
$$

将 $\widehat W\pm10^{-13}C_0$ 除以表中精确范数，再与各有理端点比较，即得所列严格包围。$16384$ 格验算还用任意精度整数的多项式乘法独立核对全部相关量。核仍含完整 Gamma 尾、全部 $322$ 个带符号算术项与三个本原修正。

$8192$ 格见证排除 $E_{2048}\succeq(335/32)I$，因而也排除 $E_{2048}\succeq(5/8)A_{2048}$。$16384$ 格见证进一步给出 $\mathfrak w(y)/\|v\|^2<19/2<10$，所以把谱隙降为 $10$ 仍不可行。若通过正标量下界 $E_{2048}\succeq\gamma I$ 使用残差证书，则必须有 $\gamma<19/2$，从而 $c=\gamma^{-1}>2/19>1/10$；矩阵余量也须按可行系数重新验算。两个见证的 Weil 能量均为正，没有给出完整形式的负方向，也没有否定通用残差恒等式。连续正性仍需独立证明。

**区间支撑是谱隙条件的一部分。** 对任意 $\gamma>0$，上述平方完成给出精确等价

$$
E_{2048}\succeq\gamma I
\quad\Longleftrightarrow\quad
\mathfrak w(y)\ge\gamma\|T_{2048}y\|^2
\quad(y\in Q_{256}\mathcal H_{10}\cap\mathcal Q).
$$

这里 $\mathcal Q$ 是闭形式的定义域。正向由平方项非负得到；反向对每个 $v\in T_{2048}\mathcal H_{10}\cap\mathcal Q$ 取 $a=-H_{2048}^{-1}F_{2048}^*v$ 即得。因而待证目标是 $\mathcal L-(17/2)Q_{2048}$ 在原区间的 $Q_{256}$ 子空间上非负；保留的低层细节不减去 $17/2$。

**保持支撑的 Gamma 插值。** 可以先在原区间内消去正参考形式的交叉项，再为剩余的带符号耦合付出代价。下面给出完整的条件判据与证明（`ARGUED`），并不宣称实际 CM 矩阵已经满足判据。令 $\mathcal H=Q_{256}\mathcal H_{10}$、$N=2048$、$\gamma=17/2$，在此空间上定义

$$
\begin{aligned}
A&=\mathcal G_{\mathcal H}+a_0I-\gamma Q_N,&
K&=Q_{256}V_{10}Q_{256},\\
\mathcal B&=A+K,&
\mathfrak b(f)&=\mathfrak w(f)-\gamma\|Q_Nf\|^2.
\end{aligned}
$$

这里 $\mathcal G_{\mathcal H}$ 是完整 Gamma 形式在 $\mathcal H$ 上限制后对应的自伴算子；没有使用整轴逆。长度十的算术算子 $V_{10}=V$ 仍保留全部 $322$ 个带符号项及三个本原修正。零格均值的 Robin 界与 $\pi>25/8$ 给出

$$
\begin{aligned}
\mathcal G_{\mathcal H}
 &\succeq\tau_0(\pi\cdot256/10)I\succ\frac{1259}{100}I,\\
\sum_{j=0}^{255}\frac{16\cdot80^2}
 {(2j+1)((2j+1)^2+4\cdot80^2)}
 &>\frac{1259}{100},\\
A&\succ\left(\frac{1259}{100}-\frac{103}{50}-\frac{17}{2}\right)I
 =\frac{203}{100}I\succ2I.
\end{aligned}
$$

第二行是第一行所用的有理下界，其余 Gamma 项均为正；最后一行使用已有的 $a_0>-103/50$。有界自伴移位保留闭性与算子定义域，故 $A^{-1}$ 有界、为正，且 $\|A^{-1}\|<1/2$。这一步不需要完整 CM 形式为正。

取 $m$ 为 $N$ 的倍数，令 $J_m:\mathbb C^{m-256}\to\mathcal H$ 等距嵌入 $(P_m-P_{256})\mathcal H_{10}$，并记 $T=Q_m$。定义矩 Gram 与插值列

$$
\mathsf M=J_m^*A^{-1}J_m,\qquad
Z=A^{-1}J_m\mathsf M^{-1}.
$$

对非零 $c$，有 $c^*\mathsf Mc=\|A^{-1/2}J_mc\|^2>0$，故有限矩阵 $\mathsf M$ 可逆。于是

$$
J_m^*Z=I,\qquad AZ=J_m\mathsf M^{-1},\qquad
TAZ=0,\qquad Z^*AZ=\mathsf M^{-1}.
$$

对形式定义域内的任意 $f\in\mathcal H$，令 $c=J_m^*f$、$h=f-Zc$。由 $J_m^*h=0$ 与 $h\in\mathcal H$ 得 $P_mh=0$。因此 $h$ 仍支撑在 $(0,10)$，并在每个细格上均值为零；同时 $\mathfrak a_A(h,Zc)=\langle h,AZc\rangle=0$。插值列也因此在给定矩的所有向量中最小化 $A$ 能量：其他向量恰多出非负项 $\mathfrak a_A(h)$。完整移位形式变成

$$
\begin{aligned}
C&=\mathsf M^{-1}+Z^*KZ,&R&=TKZ,\\
\mathfrak b(f)&=c^*Cc+2\operatorname{Re}\langle h,Rc\rangle
                  +\mathfrak b(h).
\end{aligned}
$$

$T$ 不可省略：保留空间中的 $KZ$ 分量与 $h$ 正交，不应再次计入尾代价。若另行证明 $\mathfrak b(h)\ge d\|h\|^2$ 对所有 $h\in T\mathcal H\cap\mathcal Q$ 成立，其中 $d>0$，则平方完成给出

$$
\mathfrak b(f)\ge c^*\left(C-\frac{R^*R}{d}\right)c
                    +d\left\|h+\frac{Rc}{d}\right\|^2.
$$

因此 $C-R^*R/d\succeq0$ 足以证明原来的 $E_{2048}\succeq(17/2)I$。上面的精确移位等价仍保留有限秩 Schur 修正；这里没有用未修正的高块替换 $E_{2048}$，也没有假定 $A$ 与任何投影或 $K$ 交换。

**不形成矩逆的试解验收。** 实际验算还可以直接使用近似列。取列属于 $\operatorname{Dom}A$ 的任意 $Y:\mathbb C^{m-256}\to\mathcal H$，只要求 $E=J_m^*Y$ 可逆。例如可证明 $\|E-I\|<1$；无需先把矩调整到精确单位阵。置

$$
C_Y=Y^*\mathcal BY,\qquad R_Y=T\mathcal BY.
$$

对任意 $f$，在证明中取 $c=E^{-1}J_m^*f$、$h=f-Yc$，便有 $P_mh=0$，以及同样的恒等式与平方下界，只需将 $C,R$ 换成 $C_Y,R_Y$。所以验收可以留在试解坐标中：

$$
\begin{aligned}
\|E-I\|&<1,\\
C_Y&\succeq\widehat C-\varepsilon_CI,
&\widehat G&\succeq R_Y^*R_Y,\\
\widehat C-\varepsilon_CI-\frac{\widehat G}{d}&\succeq0.
\end{aligned}
$$

这些有限条件不要求计算 $E^{-1}$ 或精确 Riesz 逆。$E$ 的可逆性确保分解覆盖整个 $\mathcal H$；若遗漏它，试解可能完全漏掉一个负方向。对任意有限矩阵 $\Lambda$，求解残差必须完整保留：

$$
D_Y=AY-J_m\Lambda,\qquad
R_Y=T(D_Y+KY).
$$

若 $Y$ 含细格尾，$TD_Y$ 中还包括 $-\gamma TY$。分别丢掉 Gamma 求解误差或这项移位都会改变判据。应先合并残差，再取 Gram。若 $n$ 是 $m$ 的倍数，则正交分解给出精确关系

$$
R_Y^*R_Y=
 \bigl((P_n-P_m)\mathcal BY\bigr)^*
 \bigl((P_n-P_m)\mathcal BY\bigr)
 +\bigl((I-P_n)\mathcal BY\bigr)^*
  \bigl((I-P_n)\mathcal BY\bigr).
$$

第一项只是下界。对细格阶梯试解，下面的完整对数 Gamma 作用与带符号平移误差估计可以包围第二项；没有其上包围，就不能接受 $\widehat G$。

一个不交换的有理例子使投影和求解误差的作用都可手算。取

$$
A=\begin{pmatrix}4&1&1\\1&5&2\\1&2&12\end{pmatrix},\quad
K=\begin{pmatrix}20&0&1\\0&25&-1\\1&-1&-2\end{pmatrix},\quad
J_m=(e_1,e_2),\quad T=\operatorname{diag}(0,0,1).
$$

$A$ 与 $K$ 及 $T$ 都不交换。$A$ 的顺序主子式为 $4,19,211$，$K+3I$ 的为 $23,644,593$。尾上的 $A$ 为 $12$，故可取 $d=9$。精确插值为

$$
Z=\begin{pmatrix}1&0\\0&1\\-1/12&-1/6\end{pmatrix}.
$$

$C-R^*R/9$ 的顺序主子式为 $15283/648$、$912925/1296$，都为正；若改扣未投影的 $KZ$，第一对角元却为 $-2213/108$。再取 $Z_0=Z+e_3(1/120,-1/100)$，则完整残差第一列的平方范数为 $25/16$，遗漏 Gamma 求解误差会低估为 $529/400$。令

$$
Y=Z_0E,\qquad
E=\begin{pmatrix}1&1/10\\-1/20&1\end{pmatrix}.
$$

此时 $J_m^*Y=E$，$\|E-I\|\le1/10$、$\det E=201/200$，而 $C_Y-R_Y^*R_Y/9$ 的顺序主子式为 $763872371/32400000$、$10243734371461/14400000000$，均为正。它与 $Z_0$ 的矩阵判据恰由合同 $E^*(\cdot)E$ 联系。[精确有理诊断与收据](https://gist.github.com/AlyciaBHZ/77f3a93e63eee6fb92d8b577500a6bdf/c26d9e177fb48e64abf636ea29a42d4e70f1c7ed)还逐项检查完整块恒等式与平方余项。这些运算说明判据如何工作，不是实际 CM 矩阵的验收。

尚缺的连续输入也可以明确列出。若在 $Q_m$ 上证明 $V_{10}\succeq-\nu_m I$，则可取任何满足

$$
0<d\le a_0+\tau_0(\pi m/10)-\gamma-\nu_m
$$

的有理数。已有的绝对算术范数只能提供一个可能很昂贵的选择；改变 Gamma 坐标本身不减小它。更强的带符号尾下界和实际试解的完整 Gram 上包围均未在这里证明。因此原区间的连续 $17/2$ 谱隙仍待解决；上述内容给出保持支撑的验收条件，不是已完成的 CM 正性证明。

不能把这个目标替换成整条实轴上的同样不等式。仅将现有的长度十算术算子

$$
V_{10}=\frac12\sum_n a_n(T_{r_n}+T_{r_n}^*),
\qquad r_n=\log n,
$$

连同 $a_0I$ 与完整 Gamma 形式延拓到 $L^2(\mathbb R)$，记所得辅助形式为 $\widetilde{\mathfrak w}_{10}$。其符号为

$$
\begin{aligned}
\ell(t)&=a_0+\tau_0(t)+\sum_n a_n\cos(tr_n),\\
\tau_0(t)&=2\sum_{j=0}^\infty
 \frac{t^2}{\alpha_j(\alpha_j^2+t^2)},
\qquad \alpha_j=j+\tfrac12.
\end{aligned}
$$

取 $h=5/1024$、$t_*=(370688/5)\pi$、$L=80$，并令

$$
f_*(x)=L^{-1/2}e^{it_*x}\mathbf1_{[0,L]}(x).
$$

它的范数为一，支撑占 $16384$ 个细格。每个 $h$ 格恰含 $181$ 个整周期，故全实轴上宽度 $h$ 与 $8h$ 的格均值投影都精确为零。这不依赖数值均值或近似平面波。

**保留带符号边界修正。** 自相关为 $C(v)=(1-|v|/L)_+e^{it_*v}$。令 $K(v)=1/(2\sinh(v/2))$，完整 Gamma 能量是 $2\int_0^\infty K(v)(1-\operatorname{Re}C(v))\,dv$，从而

$$
\begin{aligned}
\widetilde{\mathfrak w}_{10}(f_*)
 &=\ell(t_*)-\frac1L\sum_n a_nr_n\cos(t_*r_n)+\varepsilon_\Gamma,\\
\varepsilon_\Gamma
 &=\frac2L\int_0^L vK(v)\cos(t_*v)\,dv
     +2\int_L^\infty K(v)\cos(t_*v)\,dv,\\
|\varepsilon_\Gamma|
 &\le\frac2{Lt_*}+2\log\coth(L/4)
 <\frac1{9000000}.
\end{aligned}
$$

第一行用到全部 $r_n<10<L$。第二行的第一个积分中，$g(v)=vK(v)$ 从 $1$ 单调降至 $0$；分部积分给出 $|\int_0^L g(v)\cos(t_*v)\,dv|\le1/t_*$。尾积分由 $\int_L^\infty K(v)\,dv=\log\coth(L/4)$ 控制。因此边界误差包含完整 Gamma 尾。原点附近的自相关亏损为 $O(v)$，与 $K(v)=O(1/v)$ 相乘可积，故该紧支撑测试属于形式定义域。

[精确程序、输入与有理收据](https://gist.github.com/AlyciaBHZ/ec3539108f1a62efe950c8e4c3fbee19/403436f14472491791af66009a6bed95dc40b3aa)保留全部 $322$ 个符号及三个本原修正，认证

$$
\frac{8473}{1000}
 <\widetilde{\mathfrak w}_{10}(f_*)
 <\frac{339}{40}<\frac{17}{2}.
$$

验算以整数端点区间包围对数、$\pi$ 与余弦；Gamma 前 $2048$ 项之外，令 $a=2048+1/2$，完整尾被夹在 $\log(1+t_*^2/a^2)$ 与该值加 $2t_*^2/(a(a^2+t_*^2))$ 之间。最终比较均为精确有理数，连续论证仍为手工推导（`ARGUED`）。

这排除了辅助整轴形式在零粗格均值子空间上的 $17/2$ 下界，即使只要求它覆盖长度八十的紧支撑测试。该测试不支撑在 $(0,10)$ 内；真实长度八十 CM 形式还会增加算术项。它既不反驳原来的长度十谱隙，也不提供真实 CM 形式的负方向。保持原支撑的连续 $17/2$ 下界仍待证明，下面的残差验收依然以它为条件。

**原区间上的完整双载波测试。** 在 $m=524288$ 时，一个可用的连续目标是 $\mathfrak g(h)/2+\langle h,V_{10}h\rangle\ge-121\|h\|^2/40$，对所有 $h\in Q_m\mathcal H_{10}\cap\mathcal Q$ 成立。结合已有的 $\tau_0(\pi m/10)>2795/100$ 与 $a_0>-103/50$，它会给出上述 $d>39/100$。下面仅验收一个明确的 $512$ 维子空间，保留完整 Gamma 核、全部 $322$ 个带符号算术项及三个本原修正；连续核推导仍是手工论证（`ARGUED`）。

令 $\Delta=10/256$、$I_j=(j\Delta,(j+1)\Delta)$，并取

$$
t_p=\frac{m p\pi}{5},\qquad
\psi_{p,j}(x)=\Delta^{-1/2}\mathbf1_{I_j}(x)e^{it_px},
\quad p\in\{1,2\},\quad0\le j<256.
$$

每个细格有 $p$ 个完整周期，每个包络格有 $2048p$ 个完整周期。因此这 $512$ 个函数正交归一，其张成空间 $\mathcal S$ 完全包含在 $Q_m\mathcal H_{10}$ 中。零延拓后的有限个跳跃给出 $O(v)$ 的平移平方差，所以各列都在完整 Gamma 形式定义域内。两个包络的系数可以是任意、彼此独立的复数。

**Gamma 交叉核可直接求和。** 写 $\alpha=\alpha_\ell=\ell+1/2$、$u_\alpha=1-e^{-\alpha\Delta}$、$z_{pq}(\alpha)=((\alpha-it_p)(\alpha-it_q))^{-1}$。记 $G_{\mathcal S}$ 为此基下的 Gamma 形式矩阵，令

$$
E=G_{\mathcal S}-\operatorname{diag}(\tau_0(t_1)I,\tau_0(t_2)I).
$$

每个指数核对形式的贡献为 $2\|f\|^2/\alpha-\iint e^{-\alpha|x-y|}\overline{f(x)}f(y)\,dx\,dy$。利用全部格端点处的载波相位为 $1$，在相同格内分成两个三角形，在不同格上分离两个积分，得到完整的块 Toeplitz 系数：

$$
\begin{aligned}
E_0^{pq}&=\frac2\Delta\operatorname{Re}
             \sum_{\ell=0}^{\infty}u_\alpha z_{pq}(\alpha),\\
E_d^{pq}&=-\frac1\Delta\sum_{\ell=0}^{\infty}
 e^{-\alpha(d-1)\Delta}u_\alpha^2z_{pq}(\alpha)
 \quad(1\le d<256),\\
E_{-d}^{pq}&=\overline{E_d^{qp}}.
\end{aligned}
$$

这里 $d$ 是列格号减行格号；$p\ne q$ 的同格质量项因正交性消失。每个载波块的绝对行和不超过 $4\Delta^{-1}\sum_\ell(\alpha_\ell^2+t_1^2)^{-1}$：同格项贡献至多一半，正负格距的几何级数贡献至多另一半。对两个载波求和，再用递减函数的积分比较，得到

$$
\|E\|\le\frac8\Delta\left(\frac1{t_1^2}+\frac\pi{2t_1}\right)
 <\frac1{1000}.
$$

右侧使用 $t_1>327680$；这些绝对收敛的级数保留了无限 Gamma 尾，并未把它截去。

**算术交叉核同样保留。** 对任意 $p,q$，其矩阵元恰为

$$
V_{ij}^{pq}=\frac1{2\Delta}\sum_n a_n
 \sum_{\varepsilon=\pm1}e^{i\varepsilon t_qr_n}
 \int_{I_i\cap(I_j-\varepsilon r_n)}
                 e^{i(t_q-t_p)x}\,dx.
$$

空交集的积分取零。若 $p\ne q$，端点为 $a,b$ 的积分为 $(e^{i(t_q-t_p)b}-e^{i(t_q-t_p)a})/(i(t_q-t_p))$，绝对值不超过 $2/|t_q-t_p|$。每个带方向的平移至多与两个包络格相交，故行和、列和同时给出

$$
\|V^{12}\|\le\frac{4\sum_n|a_n|}{\Delta(t_2-t_1)}
 <\frac1{32},\qquad \sum_n|a_n|<97.
$$

后一个和是未合并系数的绝对和，不是算子范数。对角载波块 $V^{pp}$ 是 Hermitian Toeplitz 矩阵。令 $s_n=\lfloor r_n/\Delta\rfloor$、$\theta_n=r_n/\Delta-s_n$，其正格距系数为

$$
b_{p,d}=\frac12\sum_n a_ne^{it_pr_n}
 \left((1-\theta_n)\mathbf1_{d=s_n}
                   +\theta_n\mathbf1_{d=s_n+1}\right),
\qquad 1\le d<256.
$$

所有 $r_n>\Delta$，故对角元为零，负格距取共轭。[整数区间程序与完整有理收据](https://gist.github.com/AlyciaBHZ/ba0c99835ccbfcadfc81242433bdc8e2/6863eb9739a8b30d2e0000c6aff89b2eb245a3b8)以 $D=2^{30}$ 将系数取整为 Hermitian 高斯整数矩阵 $Q_p$，并证明 $\|V^{pp}-Q_p/D\|<1/4000000$。任意精度整数矩阵乘法及整数平方根上取整给出 $Q_p^2$ 的绝对行和上界：

| 载波 $p$ | $\max_i\sum_j|(Q_p^2)_{ij}|$ 的上界 |
| --- | ---: |
| $1$ | $113829273726151219082$ |
| $2$ | $108168343730964712525$ |

因为 $Q_p$ 自伴，$\|Q_p/D\|^2\le D^{-2}\max_i\sum_j|(Q_p^2)_{ij}|$。这两个整数上界连同系数误差证明 $\|V^{11}\|,\|V^{22}\|<10$。验收用整数端点包围对数、$\pi$、正弦及余弦；不使用数值特征值或数值积分。

同一程序以 Gamma 的前 $2048$ 个正项和完整递减积分尾证明 $\tau_0(t_1)>2933/100$；$\tau_0(t_2)\ge\tau_0(t_1)$。将两个自伴对角块与完整交叉块合并，得到对每个非零 $h\in\mathcal S$，

$$
\frac{\mathfrak g(h)/2+\langle h,V_{10}h\rangle}{\|h\|^2}
 >\frac{2933}{200}-10-\frac1{2000}-\frac1{32}
 >\frac92>-\frac{121}{40}.
$$

因此最小相邻载波对的任意复包络叠加都不能反驳所提混合下界。其他载波对和任意细格尾向量尚未由此覆盖；全 $Q_{524288}$ 的混合下界、实际试解的完整 Gram 验收及连续 CM 谱隙 $17/2$ 仍待证明。这是原支撑内的有限空间验收，不提供新的 RH、一般 Hecke／Dedekind／Artin GRH 或零点单重性证明。

具体有限精度验收与前面的 Gamma 试解类似。设

$$
\begin{aligned}
S_N&\succeq\underline S,&
\mathsf J_Z&\preceq\widehat J+\varepsilon_JI,\\
\mathcal E_0^*\mathcal E_0&\preceq\widehat\Gamma,&
\|\mathcal E_0\|&\le b,&
\|\mathcal E_Z-\mathcal E_0\|&\le\varepsilon_E.
\end{aligned}
$$

所有范数都从粗格的正交归一系数空间取到完整 $L^2$ 空间。用 $c=\gamma^{-1}$，充分条件是

$$
\underline S-\widehat J-c\widehat\Gamma
 -\bigl(\varepsilon_J+c(2b\varepsilon_E+\varepsilon_E^2)\bigr)I
 \succeq0.
$$

可以直接把有理阶梯候选定义为 $Z$，无需再证明它接近某个理想试解；恒等式对任意这样的 $Z$ 都成立。但 $H_N^{-1}C_N$ 与 $H_N^{-1}F_N^*Z$ 的求解及核积分误差仍须包络。由于 $\mathcal L$ 无界，仅控制 $V_Z$ 的 $L^2$ 误差不够：同一阶梯空间中的误差应由完整作用 Gram $(\mathcal L\iota_m)^*(\mathcal L\iota_m)$ 控制，再加上核近似误差。

**把有理候选的有限残差直接计入。** 不必分别包围两次理想线性求解。固定 $N=2048$、$m=4096$，选有理格坐标矩阵 $X_0$，令 $V_0=\iota_mX_0$ 满足 $P_{256}V_0=\iota$，并置

$$
\begin{aligned}
r&=J_N^*\mathcal L V_0,& Z&=-T_NV_0,\\
V_Z&=V_0-J_NH_N^{-1}r,& K_0&=V_0^*\mathcal L V_0,\\
e_0&=T_N\mathcal L V_0.
\end{aligned}
$$

把 $V_0=\iota+J_Nv-Z$ 代入，得到 $r=C_N+H_Nv-F_N^*Z$，所以这里的 $V_Z$ 正是前述带有限秩修正的试解。展开二次型给出

$$
\begin{aligned}
S_N-\mathsf J_Z&=K_0-r^*H_N^{-1}r,\\
\mathcal E_Z&=e_0-F_NH_N^{-1}r.
\end{aligned}
$$

若认证 $H_N\succeq4I$，则第一行至少为 $K_0-\|r\|^2I/4$。已有的[完整尾作用界](appendix-b-cm-schur-inverses.md#sec-ou-appb-cm-complete-schur)还给出 $\|\mathcal L\iota_{2048}\|<64$：取 Gamma 截尾参数 $J=2048$，有限部分范数小于 $22$；令 $b=2048-1/2$、$\Delta_N=10/2048$，有 $b\Delta_N>9$，尾作用范数的平方小于 $584/405<4$。再加上 $|a_0|<3$、$\|V\|<26$ 即可。因此

$$
\|\mathcal E_Z-e_0\|\le16\|r\|.
$$

这使用的是固定格空间的完整作用界，没有给无界算子 $\mathcal L$ 假设全空间范数。

**从细格投影得到完整 Gram 上界。** 令 $\Delta=10/m$、$n=qm$，其中 $q\ge2$ 为偶数，$h=\Delta/q$，$D=\nabla_mX_0$ 包含零延拓的两个端点跳跃。设 $H(t)=\log\coth(t/4)$、$B=H(\Delta/2)$，并定义

$$
\begin{aligned}
\omega_0&=\omega_m=\tfrac12,&\omega_j&=1\quad(0<j<m),\\
\ell_j&=[B-H(j\Delta)]_++[B-H(10-j\Delta)]_+,\\
\mathsf N_q&=\frac2q\left(1+\frac{1-2/q}{\pi^2}\right)
                 D^*\operatorname{diag}(\omega_j)D,\\
\mathsf F_q&=\frac{2+2B}{\pi^2q^2}
                 D^*\operatorname{diag}(\ell_j)D.
\end{aligned}
$$

这里 $[x]_+=\max(x,0)$，$H(0)=+\infty$ 时相应正部取零。对任意 $\eta>0$，完整 Gamma 投影误差满足

$$
\bigl((I-P_n)\mathcal GV_0\bigr)^*
 \bigl((I-P_n)\mathcal GV_0\bigr)
 \preceq(1+\eta)\mathsf N_q+(1+\eta^{-1})\mathsf F_q.
$$

证明先把每个 $\Phi$ 在距跳跃点 $\Delta/2$ 处拆成近、远两部分。截点都是细格边界，近部的支撑互不相交。在紧邻奇点的一格，$|H'(t)|\le1/t$ 与成对差的方差恒等式，把投影误差平方界为 $h$，因为 $\log t$ 在 $(0,1)$ 上的方差为 $1$。其余近部格用逐格 Poincaré 不等式，单侧总贡献不超过 $h(1-2/q)/\pi^2$；区间端点只有一侧。这给出 $\mathsf N_q$。

远部在每格内的导数由 $w(t)=\mathbf1_{|t|>\Delta/2}/(2\sinh(|t|/2))$ 控制。$w_0(t)=1/(2\sinh(t/2))$ 满足 $w_0''=w_0/4+2w_0^3>0$，故对平移格点求和并作积分比较，有

$$
\operatorname*{ess\,sup}_u\sum_{j\in\mathbb Z}w(u-j\Delta)
 \le\frac{2+2B}{\Delta},\qquad
\int_0^{10}w(u-j\Delta)\,du=\ell_j.
$$

加权 Cauchy 不等式及逐格 Poincaré 不等式于是给出 $\mathsf F_q$；最后用 Young 不等式合并近、远两部。奇点格的常数项被均值投影消掉，误差没有额外的 $\log q$ 因子。这个证明一直使用完整 $\Phi$，没有截去 Gamma 能量。

算术误差也可按细格位置分组。写 $V=\sum_s\beta_sT_{r_s}$，保留全部 $322$ 项的正、负平移；$T_r$ 使用零延拓，$\beta_s$ 带原符号。置

$$
\begin{aligned}
k_s&=\lfloor r_s/h\rfloor,&\theta_s&=r_s/h-k_s,\\
b_s&=|\beta_s|\sqrt{\theta_s(1-\theta_s)},&
c_g&=\sum_{s:\,k_s\equiv g\pmod q}b_s,\\
w_j&=\frac1q\sum_s
 \mathbf1_{\{0\le qj+k_s<n\}}c_{k_s\bmod q}b_s,&
\mathsf A_q&=D^*\operatorname{diag}(w_j)D.
\end{aligned}
$$

一个移位跳跃在细格内留下中心化阶跃，其单位格范数平方为 $\theta_s(1-\theta_s)$。不同余数类占据互相正交的细格集合；类内用加权 Cauchy 不等式，便有 $\|(I-P_n)VV_0x\|^2\le x^*\mathsf A_qx$。绝对值只用于这个误差上界，有限作用及其 Gram 仍保留全部算术符号和三处本原修正。

令

$$
\mathsf G_n=
 \bigl((P_n-P_N)\mathcal LV_0\bigr)^*
 \bigl((P_n-P_N)\mathcal LV_0\bigr).
$$

由于 $P_nV_0=V_0$，标量项在未投影误差中消失。两层正交投影与上述界给出完整、连续的上界

$$
\begin{aligned}
e_0^*e_0\preceq\mathsf G_n
 &+(1+\xi)\bigl((1+\eta)\mathsf N_q
                         +(1+\eta^{-1})\mathsf F_q\bigr)\\
 &+(1+\xi^{-1})\mathsf A_q\qquad(\xi>0).
\end{aligned}
$$

因此有限投影 Gram 的下界方向没有被倒置：显式正误差矩阵补齐了投影之外的全部残差。

**固定试解的残差余量及其限制。** [有理候选、完整程序与验收收据](https://github.com/the-omega-institute/trureturing-books/issues/5836)取 $q=16$、$n=65536$、$\eta=\xi=1$。$X_0$ 的分母为 $2^{40}$，每组 $16$ 行的和精确等于对应粗格坐标的 $4$ 倍。程序认证 $H_{2048}\succeq4I$、$\|r\|<1/250000000$，并用 $B<81/10$、$\pi>25/8$ 及有理区间包围全部误差权重。

Gamma 格系数通过奇异对数的解析积分及光滑余项的 $23$ 次多项式包围重算。全部 $322$ 个有号算术项及 $25,625,15625$ 处的修正重新枚举。卷积使用带有理单位根包围的二进制变换，在 IEEE 二进制双精度就近舍入假设下计入显式前向误差；数值特征值不参与验收。对最终候选矩阵，三角因子及候选逆的残差证明：因子下界大于 $11/10^8$，因子残差小于 $1/(5\cdot10^{10})$，全部核、投影、矩阵运算与有限求解修正的误差小于 $1/(2\cdot10^7)$。前者严格大于后两者之和。因此有完整上包络 $\widehat\Gamma\succeq\mathcal E_Z^*\mathcal E_Z$，满足

$$
S_{2048}-\mathsf J_Z-\frac{32}{335}\widehat\Gamma
 \succeq\frac1{2000000}I.
$$

**较弱谱隙必须配套较小的余量。** 上式配套的连续谱隙已被排除，不能只更换其数值而沿用矩阵结论。对同一有理试解，[完整残差预算与有理方向见证](https://github.com/the-omega-institute/trureturing-books/issues/5917)认证：系数 $2/17$ 可以保留余量 $1/10^8$，却不能保留原来的 $1/2000000$。这仍是手工解析与计算证书（`ARGUED`）。

记程序中的能量、投影 Gram 与投影误差矩阵为 $\widehat K,\widehat G,\widehat T$，相应算子误差为 $\varepsilon_K,\varepsilon_G,\varepsilon_T$，并取有理上界 $d\ge16\|r\|$。先对完整残差范数单独认证

$$
e_0^*e_0\preceq\widehat G+\widehat T
 +(\varepsilon_G+\varepsilon_T)I\preceq\frac94I.
$$

因此可将误差公式中的 $b=4$ 收紧为 $b=3/2$。由 $\|\mathcal E_Z-e_0\|\le d$，新的完整上包络及其余量为

$$
\begin{aligned}
\widehat\Gamma_{3/2}
 &=\widehat G+\widehat T+
   (\varepsilon_G+\varepsilon_T+3d+d^2)I
 \succeq\mathcal E_Z^*\mathcal E_Z,\\
S_{2048}-\mathsf J_Z-\frac2{17}\widehat\Gamma_{3/2}
 &\succeq\frac1{10^8}I.
\end{aligned}
$$

验收仍使用同一完整核与有号算术项，并计入 $S_{2048}-\mathsf J_Z\succeq\widehat K-(\varepsilon_K+\|r\|^2/4)I$ 的误差。最终三角因子下界大于 $3/10^8$，因子残差小于 $1/10^{10}$，其余总误差小于 $1/(4\cdot10^7)$；前者严格大于后两者之和。这证明了新的矩阵不等式。若另行证明连续下界 $E_{2048}\succeq(17/2)I$，前述平方完成便推出长度十完整 Weil 形式的非负性；这里没有证明该连续下界。

**原余量的失败是实际方向障碍。** 取证书中的非零整数粗格向量 $x$，令 $k_x=x^*\widehat Kx/\|x\|^2$、$g_x=x^*\widehat Gx/\|x\|^2$。有理数 $b_x$ 满足 $b_x^2\ge g_x+\varepsilon_G$，故 $\|(P_n-P_N)e_0x\|\le b_x\|x\|$。只用投影 Gram 作下界，再计入完整有限求解修正，可得

$$
\begin{aligned}
\frac{\|\mathcal E_Zx\|^2}{\|x\|^2}
 &\ge g_x-\varepsilon_G-2b_xd,\\
\frac{x^*(S_{2048}-\mathsf J_Z-
                  \frac2{17}\mathcal E_Z^*\mathcal E_Z)x}{\|x\|^2}
 &\le k_x+\varepsilon_K-
       \frac2{17}(g_x-\varepsilon_G-2b_xd)
 <\frac{33}{10^8}<\frac1{2000000}.
\end{aligned}
$$

最后的严格比较全部采用精确有理数。这排除了同一试解在 $2/17$ 系数下的原余量，即使改用更紧的完整 Gram 上界也无法恢复它；它不排除较小正余量或其他试解。

因此，新的条件残差预算已经成立，连续谱隙 $17/2$ 仍需独立论证。长度十完整 Weil 正性、任意支撑的 CM 零点局部化，以及独立于现有 Dirichlet GRH 证明的完整人工证明，仍需各自的论证。

